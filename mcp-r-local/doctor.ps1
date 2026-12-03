param(
  [switch]$CheckOnly
)

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$inputDir = Join-Path $root 'entrada'
$outputDir = Join-Path $root 'salidas'
$libraryDir = Join-Path $root 'R-library'
$runtimeDir = Join-Path $root 'runtime'
$configPath = Join-Path $env:USERPROFILE '.codex\config.toml'
$checks = New-Object System.Collections.Generic.List[object]

function Add-Check([string]$Name, [bool]$Ok, [string]$Details, [string]$NextAction = '') {
  $checks.Add([pscustomobject]@{
      Check = $Name
      Ok = $Ok
      Details = $Details
      NextAction = $NextAction
    })
}

$node = Get-Command node -ErrorAction SilentlyContinue
Add-Check 'Node.js' ($null -ne $node) ($(if ($node) { & $node.Source --version 2>&1 | Out-String } else { 'No encontrado' }).Trim()) 'Instala Node.js LTS y abre una nueva PowerShell.'
$npm = Get-Command npm -ErrorAction SilentlyContinue
Add-Check 'npm' ($null -ne $npm) ($(if ($npm) { & $npm.Source --version 2>&1 | Out-String } else { 'No encontrado' }).Trim()) 'Reinstala Node.js LTS si npm no aparece.'
$rscript = Get-Command Rscript -ErrorAction SilentlyContinue
Add-Check 'Rscript' ($null -ne $rscript) ($(if ($rscript) { & $rscript.Source --version 2>&1 | Out-String } else { 'No encontrado en PATH' }).Trim()) 'Ejecuta Instalar.ps1 para buscar Rscript en las rutas estándar.'
Add-Check 'server.js' (Test-Path -LiteralPath (Join-Path $root 'server.js')) $root 'Vuelve a clonar el repositorio autorizado.'
Add-Check 'package.json' (Test-Path -LiteralPath (Join-Path $root 'package.json')) $root 'Vuelve a clonar el repositorio autorizado.'
Add-Check 'node_modules' (Test-Path -LiteralPath (Join-Path $root 'node_modules')) (Join-Path $root 'node_modules') 'Ejecuta npm install --omit=dev desde la carpeta del MCP.'
Add-Check 'entrada' (Test-Path -LiteralPath $inputDir) $inputDir 'Ejecuta Instalar.ps1.'
Add-Check 'salidas' (Test-Path -LiteralPath $outputDir) $outputDir 'Ejecuta Instalar.ps1.'
Add-Check 'R-library' (Test-Path -LiteralPath $libraryDir) $libraryDir 'Ejecuta Instalar.ps1 para instalar la biblioteca privada.'
Add-Check 'runtime' (Test-Path -LiteralPath $runtimeDir) $runtimeDir 'Ejecuta Instalar.ps1.'
Add-Check 'RStudio bridge' (Test-Path -LiteralPath (Join-Path $root 'rstudio_bridge.R')) (Join-Path $root 'rstudio_bridge.R') 'Actualiza el paquete desde GitHub.'
Add-Check 'Codex config' (Test-Path -LiteralPath $configPath) $configPath 'Abre el archivo generado y pega el bloque en la configuración de Codex.'

if ($null -ne $rscript -and (Test-Path -LiteralPath (Join-Path $root 'paquetes-base-r.txt'))) {
  $packageNames = @(Get-Content -LiteralPath (Join-Path $root 'paquetes-base-r.txt') |
    Where-Object { $_ -and $_ -notmatch '^\s*#' } |
    ForEach-Object { $_.Trim() } |
    Where-Object { $_ })
  $packageScript = "args <- commandArgs(trailingOnly=TRUE); missing <- args[!vapply(args, requireNamespace, logical(1), quietly=TRUE)]; if (length(missing) > 0) { cat(paste(missing, collapse='\n')); quit(status=2) }"
  $previousRLibs = $env:R_LIBS_USER
  $env:R_LIBS_USER = $libraryDir
  try {
    $missing = (& $rscript.Source --vanilla -e $packageScript $packageNames 2>&1 | Out-String).Trim()
    $packageExitCode = $LASTEXITCODE
  } finally {
    $env:R_LIBS_USER = $previousRLibs
  }
  Add-Check 'Paquetes R base' ($packageExitCode -eq 0) ($(if ($packageExitCode -eq 0) { 'Todos disponibles' } else { $missing })) 'Ejecuta Instalar.ps1 para completar paquetes.'
}


Write-Host 'Capacidades CRAN avanzadas (informativo)' -ForegroundColor Cyan
if ($null -ne $rscript) {
  $cranScript = "args <- commandArgs(trailingOnly=TRUE); ok <- vapply(args, function(pkg) tryCatch(requireNamespace(pkg, quietly=TRUE), error=function(e) FALSE), logical(1)); cat(paste(paste(args, as.character(ok), sep='='), collapse='|'))"
  $previousRLibs = $env:R_LIBS_USER
  $env:R_LIBS_USER = $libraryDir
  try {
    $cranStatus = (& $rscript.Source --vanilla -e $cranScript mcp rjags coda posterior loo bayesplot tidybayes mcptools 2>&1 | Out-String).Trim()
    if ([string]::IsNullOrWhiteSpace($cranStatus)) {
      Write-Warning 'No fue posible consultar las capacidades CRAN.'
    } else {
      Write-Host ("CRAN: {0}" -f $cranStatus) -ForegroundColor DarkGray
      if ($cranStatus -notmatch 'mcp=TRUE') { Write-Warning 'La capacidad CRAN mcp todavía no está lista; revisa JAGS y usa mcp_r_local_install_cran_capabilities.' }
      if ($cranStatus -notmatch 'mcptools=TRUE') { Write-Host 'mcptools no está instalado; es opcional para servidores MCP escritos en R.' -ForegroundColor DarkGray }
    }
  } finally {
    $env:R_LIBS_USER = $previousRLibs
  }
} else {
  Write-Warning 'No se pudieron revisar las capacidades CRAN porque Rscript no está disponible.'
}

$checks | Format-Table -AutoSize
$failed = @($checks | Where-Object { -not $_.Ok })
if ($failed.Count -eq 0) {
  Write-Host 'Diagnóstico correcto: instalación preparada.' -ForegroundColor Green
  exit 0
}
Write-Host ("Diagnóstico incompleto: {0} comprobación(es) requieren atención." -f $failed.Count) -ForegroundColor Yellow
exit 1
