$ErrorActionPreference = 'Stop'
$sourceRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) {
  $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT'
}
$mcpRoot = Join-Path $chatgptRoot 'MCP\mcp-r-local'
$inputDir = Join-Path $mcpRoot 'entrada'

Write-Host 'MCP R Local - instalador para Windows' -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'No se encontró Node.js. Instala Node.js LTS y vuelve a ejecutar este script.' }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'No se encontró npm. Reinstala Node.js LTS y vuelve a ejecutar este script.' }
$rscriptCommand = Get-Command Rscript -ErrorAction SilentlyContinue
if ($null -ne $rscriptCommand) {
  $rscriptPath = $rscriptCommand.Source
  Write-Host "Rscript disponible en PATH: $rscriptPath" -ForegroundColor Green
} else {
  $rRoots = @(
    (Join-Path ([Environment]::GetFolderPath('ProgramFiles')) 'R'),
    (Join-Path \${env:ProgramFiles(x86)} 'R')
  ) | Where-Object { -not [string]::IsNullOrWhiteSpace($_) -and (Test-Path -LiteralPath $_) }
  $rscriptCandidates = foreach ($rRoot in $rRoots) {
    Get-ChildItem -LiteralPath $rRoot -Filter Rscript.exe -File -Recurse -ErrorAction SilentlyContinue
  }
  $rscript = $rscriptCandidates | Where-Object { $_.FullName -match '\\bin\\x64\\Rscript\.exe

if (-not ([IO.Path]::GetFullPath($sourceRoot).TrimEnd('\') -ieq [IO.Path]::GetFullPath($mcpRoot).TrimEnd('\'))) {
  New-Item -ItemType Directory -Path $mcpRoot -Force | Out-Null
  $excluded = @('node_modules', 'entrada', 'codex-mcp-r-local.toml')
  Get-ChildItem -LiteralPath $sourceRoot -Force | Where-Object { $excluded -notcontains $_.Name } | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $mcpRoot -Recurse -Force
  }
  Write-Host "MCP instalado en: $mcpRoot" -ForegroundColor Green
}
New-Item -ItemType Directory -Path $inputDir -Force | Out-Null
Write-Host 'Instalando dependencias del servidor...' -ForegroundColor Yellow
Push-Location $mcpRoot
npm install --omit=dev
Pop-Location

$config = Join-Path $mcpRoot 'codex-mcp-r-local.toml'
$server = Join-Path $mcpRoot 'server.js'
$serverToml = $server.Replace('\', '/')
$inputToml = $inputDir.Replace('\', '/')
$rscriptToml = $rscriptPath.Replace('\', '/')
$text = @"
# Copia esta sección a tu configuración local de Codex.
[mcp_servers.mcp-r-local]
command = "node"
args = ["$serverToml"]
env = { MCP_R_LOCAL_INPUT = "$inputToml", RSCRIPT = "$rscriptToml" }
"@
Set-Content -LiteralPath $config -Value $text -Encoding utf8
Write-Host "Entrada creada en: $inputDir" -ForegroundColor Green
Write-Host "Servidor instalado en: $mcpRoot" -ForegroundColor Green
Write-Host "Configuración generada en: $config" -ForegroundColor Green
Write-Host 'Siguiente paso: copia la sección del archivo TOML a tu configuración local de Codex y reinicia Codex.' -ForegroundColor Green
 } | Select-Object -First 1
  if ($null -eq $rscript) { $rscript = $rscriptCandidates | Select-Object -First 1 }
  if ($null -eq $rscript) { throw 'No se encontró Rscript. Instala R 4.6.1 o una versión compatible y vuelve a ejecutar este script.' }
  $rscriptPath = $rscript.FullName
  Write-Host "Rscript detectado fuera de PATH: $rscriptPath" -ForegroundColor Green
}

New-Item -ItemType Directory -Path $inputDir -Force | Out-Null
Write-Host 'Instalando dependencias del servidor...' -ForegroundColor Yellow
Push-Location $mcpRoot
npm install --omit=dev
Pop-Location

$config = Join-Path $mcpRoot 'codex-mcp-r-local.toml'
$server = Join-Path $mcpRoot 'server.js'
$text = @"
# Copia esta sección a tu configuración local de Codex.
[mcp_servers.mcp-r-local]
command = "node"
args = ["$server"]
env = { MCP_R_LOCAL_INPUT = "$inputDir" }
"@
Set-Content -LiteralPath $config -Value $text -Encoding utf8
Write-Host "Entrada creada en: $inputDir" -ForegroundColor Green
Write-Host "Configuración generada en: $config" -ForegroundColor Green
Write-Host 'Siguiente paso: copia la sección del archivo TOML a tu configuración local de Codex y reinicia Codex.' -ForegroundColor Green


