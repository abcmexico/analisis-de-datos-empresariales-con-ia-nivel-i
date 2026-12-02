$ErrorActionPreference = 'Stop'
$sourceRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) {
  $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT'
}
$mcpRoot = Join-Path $chatgptRoot 'MCP\mcp-r-local'
$inputDir = Join-Path $mcpRoot 'entrada'
$outputDir = Join-Path $mcpRoot 'salidas'
$rLibrary = Join-Path $mcpRoot 'R-library'
$runtimeDir = Join-Path $mcpRoot 'runtime'
$rstudioRuntimeDir = Join-Path $runtimeDir 'rstudio'

function FullPath([string]$value) {
  return [IO.Path]::GetFullPath($value).TrimEnd('\')
}
$sourceFull = FullPath $sourceRoot
$chatgptFull = FullPath $chatgptRoot
$mcpFull = FullPath $mcpRoot
if ($sourceFull -ne $mcpFull -and $sourceFull.StartsWith($chatgptFull + '\', [StringComparison]::OrdinalIgnoreCase)) {
  throw 'La carpeta fuente no puede estar dentro de ChatGPT. Usa una carpeta temporal como Downloads\mcp-r-local-source.'
}

Write-Host 'MCP R Local - instalador para Windows' -ForegroundColor Cyan
Write-Host "Fuente: $sourceFull" -ForegroundColor DarkGray
Write-Host "Destino: $mcpFull" -ForegroundColor DarkGray
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'No se encontró Node.js. Instala Node.js LTS y vuelve a ejecutar este script.' }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'No se encontró npm. Reinstala Node.js LTS y vuelve a ejecutar este script.' }

$rscriptCommand = Get-Command Rscript -ErrorAction SilentlyContinue
if ($null -ne $rscriptCommand) {
  $rscriptPath = $rscriptCommand.Source
  Write-Host "Rscript disponible en PATH: $rscriptPath" -ForegroundColor Green
} else {
  $rRoots = @()
  $programFiles = [Environment]::GetFolderPath('ProgramFiles')
  if (-not [string]::IsNullOrWhiteSpace($programFiles)) { $rRoots += Join-Path $programFiles 'R' }
  $programFilesX86 = ${env:ProgramFiles(x86)}
  if (-not [string]::IsNullOrWhiteSpace($programFilesX86)) { $rRoots += Join-Path $programFilesX86 'R' }
  $rRoots = @($rRoots | Where-Object { Test-Path -LiteralPath $_ })
  $rscriptCandidates = @(
    foreach ($rRoot in $rRoots) {
      Get-ChildItem -LiteralPath $rRoot -Filter Rscript.exe -File -Recurse -ErrorAction SilentlyContinue
    }
  )
  $rscript = $rscriptCandidates | Where-Object { $_.FullName -match '\\bin\\x64\\Rscript\.exe$' } | Select-Object -First 1
  if ($null -eq $rscript) { $rscript = $rscriptCandidates | Select-Object -First 1 }
  if ($null -eq $rscript) { throw 'No se encontró Rscript. Instala R 4.6.1 o agrega su carpeta bin al PATH y vuelve a ejecutar este script.' }
  $rscriptPath = $rscript.FullName
  Write-Host "Rscript detectado fuera de PATH: $rscriptPath" -ForegroundColor Green
}

$rscriptDirectory = Split-Path -Parent $rscriptPath
$sessionPathParts = @($env:Path -split ';' | Where-Object { $_ })
if ($sessionPathParts -notcontains $rscriptDirectory) {
  $env:Path = "$rscriptDirectory;$env:Path"
  Write-Host "PATH de esta sesión actualizado con: $rscriptDirectory" -ForegroundColor Green
}
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
$userPathParts = @($userPath -split ';' | Where-Object { $_ })
if ($userPathParts -notcontains $rscriptDirectory) {
  try {
    $newUserPath = (($userPathParts + $rscriptDirectory) -join ';').Trim(';')
    [Environment]::SetEnvironmentVariable('Path', $newUserPath, 'User')
    Write-Host "PATH de usuario actualizado con: $rscriptDirectory" -ForegroundColor Green
  } catch {
    Write-Warning "No se pudo actualizar el PATH permanente; se usará la ruta explícita del TOML. $($_.Exception.Message)"
  }
}
& $rscriptPath --version
if ($LASTEXITCODE -ne 0) { throw 'Rscript fue localizado, pero no pudo ejecutar --version.' }
if ($sourceFull -ne $mcpFull -and (Test-Path -LiteralPath $mcpRoot)) {
  Write-Host "Ya existe la instalación: $mcpRoot" -ForegroundColor Yellow
  $respuesta = Read-Host "Escribe RESPALDAR para crear una copia y continuar"
  if ($respuesta -ne 'RESPALDAR') {
    throw 'La instalación existente no se modificó. Usa actualizar.ps1 o vuelve a ejecutar cuando estés listo.'
  }
  $backup = "{0}-backup-{1}" -f $mcpRoot, (Get-Date -Format 'yyyyMMdd-HHmmss')
  Copy-Item -LiteralPath $mcpRoot -Destination $backup -Recurse -Force
  if (-not (Test-Path -LiteralPath (Join-Path $backup 'server.js'))) {
    throw "No se pudo verificar el respaldo: $backup"
  }
  Write-Host "Respaldo creado en: $backup" -ForegroundColor Yellow
}
New-Item -ItemType Directory -Path $mcpRoot -Force | Out-Null
if ($sourceFull -ne $mcpFull) {
  $excluded = @('node_modules', 'entrada', 'codex-mcp-r-local.toml', '.git')
  Get-ChildItem -LiteralPath $sourceRoot -Force | Where-Object { $excluded -notcontains $_.Name } | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $mcpRoot -Recurse -Force
  }
  Write-Host "MCP copiado a: $mcpRoot" -ForegroundColor Green
}

if (-not (Test-Path -LiteralPath (Join-Path $mcpRoot 'package.json'))) {
  throw "No se encontró package.json en la carpeta del MCP: $mcpRoot"
}
New-Item -ItemType Directory -Path $inputDir, $outputDir, $rLibrary, $runtimeDir, $rstudioRuntimeDir, (Join-Path $rstudioRuntimeDir 'requests') -Force | Out-Null
Write-Host 'Instalando dependencias del servidor...' -ForegroundColor Yellow
$previousNodeOptions = $env:NODE_OPTIONS
$useSystemCa = $false
try {
  & node --use-system-ca --version *> $null
  $useSystemCa = ($LASTEXITCODE -eq 0)
} catch {
  $useSystemCa = $false
}
if ($useSystemCa -and ($previousNodeOptions -notmatch '--use-system-ca')) {
  if ([string]::IsNullOrWhiteSpace($previousNodeOptions)) {
    $env:NODE_OPTIONS = '--use-system-ca'
  } else {
    $env:NODE_OPTIONS = "$previousNodeOptions --use-system-ca"
  }
  Write-Host 'Node usará el almacén de certificados del sistema para npm; la verificación TLS permanece activa.' -ForegroundColor DarkGray
}
$npmExitCode = 0
Push-Location $mcpRoot
try {
  & npm install --omit=dev --no-audit --no-fund
  $npmExitCode = $LASTEXITCODE
} finally {
  Pop-Location
  $env:NODE_OPTIONS = $previousNodeOptions
}
if ($npmExitCode -ne 0) { throw "npm install terminó con código $npmExitCode" }

$basePackagesFile = Join-Path $mcpRoot 'paquetes-base-r.txt'
if (Test-Path -LiteralPath $basePackagesFile) {
  $rPackages = @(Get-Content -LiteralPath $basePackagesFile | Where-Object { $_ -and $_ -notmatch '^\s*#' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
  if ($rPackages.Count -gt 0) {
    New-Item -ItemType Directory -Path $rLibrary -Force | Out-Null
    Write-Host "Instalando paquetes R base en: $rLibrary" -ForegroundColor Yellow
    $rPackageScript = "args <- commandArgs(trailingOnly=TRUE); lib <- Sys.getenv('R_LIBS_USER'); dir.create(lib, recursive=TRUE, showWarnings=FALSE); missing <- args[!vapply(args, requireNamespace, logical(1), quietly=TRUE)]; if (length(missing) > 0) install.packages(missing, lib=lib, repos='https://cloud.r-project.org', dependencies=NA)"
    $previousRLibs = $env:R_LIBS_USER
    $env:R_LIBS_USER = $rLibrary
    try {
      & $rscriptPath --vanilla -e $rPackageScript $rPackages
      if ($LASTEXITCODE -ne 0) { throw "La instalación de paquetes R terminó con código $LASTEXITCODE" }
    } finally {
      $env:R_LIBS_USER = $previousRLibs
    }
  }
}

$config = Join-Path $mcpRoot 'codex-mcp-r-local.toml'
$server = Join-Path $mcpRoot 'server.js'
$serverToml = $server.Replace('\', '/')
$inputToml = $inputDir.Replace('\', '/')
$outputToml = $outputDir.Replace('\', '/')
$libraryToml = $rLibrary.Replace('\', '/')
$runtimeToml = $runtimeDir.Replace('\', '/')
$rscriptToml = $rscriptPath.Replace('\', '/')
$text = @"
# Copia esta sección a tu configuración local de Codex.
[mcp_servers.mcp-r-local]
command = "node"
args = ["$serverToml"]
env = { MCP_R_LOCAL_INPUT = "$inputToml", MCP_R_LOCAL_OUTPUT = "$outputToml", MCP_R_LOCAL_R_LIBRARY = "$libraryToml", MCP_R_LOCAL_RUNTIME = "$runtimeToml", RSCRIPT = "$rscriptToml" }
"@
Set-Content -LiteralPath $config -Value $text -Encoding utf8
Write-Host "Entrada preparada en: $inputDir" -ForegroundColor Green
Write-Host "Resultados en: $outputDir" -ForegroundColor Green
Write-Host "Biblioteca R persistente en: $rLibrary" -ForegroundColor Green
Write-Host "Runtime y puente RStudio en: $runtimeDir" -ForegroundColor Green
Write-Host "Servidor instalado en: $mcpRoot" -ForegroundColor Green
Write-Host "Configuración generada en: $config" -ForegroundColor Green
Write-Host 'Siguiente paso: copia la sección del archivo TOML a tu configuración local de Codex y reinicia Codex.' -ForegroundColor Green


