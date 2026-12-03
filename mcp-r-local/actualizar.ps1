param(
  [Parameter(Mandatory = $true)][string]$RepositoryUrl,
  [Parameter(Mandatory = $true)][string]$TargetRoot,
  [switch]$ConfirmUpdate
)

$ErrorActionPreference = 'Stop'
if (-not $ConfirmUpdate) {
  Write-Host 'Actualizador de MCP R Local desde GitHub' -ForegroundColor Cyan
  Write-Host "Repositorio: $RepositoryUrl" -ForegroundColor DarkGray
  Write-Host "Instalación que se actualizará: $TargetRoot" -ForegroundColor Yellow
  $plannedBackup = "$TargetRoot-backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
  Write-Host "Respaldo que se creará: $plannedBackup" -ForegroundColor Yellow
  Write-Host 'Se conservarán entrada, salidas, R-library y runtime.' -ForegroundColor DarkGray
  $answer = Read-Host "Escribe ACTUALIZAR para continuar"
  if ($answer -cne 'ACTUALIZAR') { throw 'Actualización cancelada. No se modificó la instalación.' }
}

$allowed = @(
  'https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git',
  'https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia.git'
)
$normalized = $RepositoryUrl.TrimEnd('/')
if ($allowed -notcontains $normalized) {
  throw "Repositorio no autorizado. Usa: $($allowed -join ', ')"
}
if (-not (Test-Path -LiteralPath $TargetRoot -PathType Container)) { throw "No existe la instalación: $TargetRoot" }
$TargetRoot = [IO.Path]::GetFullPath($TargetRoot).TrimEnd('\')
if (-not (Test-Path -LiteralPath (Join-Path $TargetRoot 'server.js'))) { throw "La carpeta no parece una instalación de mcp-r-local: $TargetRoot" }

$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$parent = Split-Path -Parent $TargetRoot
$backup = "$TargetRoot-backup-$timestamp"
$temp = Join-Path ([IO.Path]::GetTempPath()) ("mcp-r-local-update-" + [guid]::NewGuid().ToString('N'))
$repoRoot = Join-Path $temp 'repo'
$stateDir = Join-Path $TargetRoot 'runtime'
$stateFile = Join-Path $stateDir 'update-state.json'

function Write-State([string]$Stage, [bool]$Ok, [string]$Message) {
  New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
  [pscustomobject]@{
    ok = $Ok
    stage = $Stage
    message = $Message
    repository = $normalized
    target_root = $TargetRoot
    backup_root = $backup
    updated_at = (Get-Date).ToString('o')
  } | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $stateFile -Encoding utf8
}

try {
  New-Item -ItemType Directory -Path $temp -Force | Out-Null
  Write-State 'preflight' $true 'Inicio de actualización.'
  & git clone --depth 1 $normalized $repoRoot
  if ($LASTEXITCODE -ne 0) { throw "git clone terminó con código $LASTEXITCODE" }
  $source = Join-Path $repoRoot 'mcp-r-local'
  if (-not (Test-Path -LiteralPath (Join-Path $source 'server.js'))) { throw "No se encontró mcp-r-local en el repositorio." }
  Write-State 'source_downloaded' $true 'Revisión descargada.'
  Copy-Item -LiteralPath $TargetRoot -Destination $backup -Recurse -Force
  if (-not (Test-Path -LiteralPath (Join-Path $backup 'server.js'))) { throw "El respaldo no se pudo verificar: $backup" }
  Write-State 'backup_created' $true "Respaldo creado en $backup."
  $excluded = @('entrada', 'salidas', 'R-library', 'runtime', 'node_modules', '.git', 'codex-mcp-r-local.toml')
  Get-ChildItem -LiteralPath $source -Force | Where-Object { $excluded -notcontains $_.Name } | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $TargetRoot -Recurse -Force
  }
  Write-State 'copy_started' $true 'Archivos de código y configuración actualizados.'
  Write-State 'setup_started' $true 'Instalando dependencias y ejecutando el diagnóstico.'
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
  }
  $npmExitCode = 0
  Push-Location $TargetRoot
  try {
    & npm install --omit=dev --no-audit --no-fund
    $npmExitCode = $LASTEXITCODE
  } finally {
    Pop-Location
    $env:NODE_OPTIONS = $previousNodeOptions
  }
  if ($npmExitCode -ne 0) { throw "npm install terminó con código $npmExitCode" }
  & (Join-Path $TargetRoot 'doctor.ps1') -CheckOnly
  if ($LASTEXITCODE -ne 0) { throw 'El diagnóstico posterior a la actualización no fue correcto.' }
  Write-State 'check_passed' $true 'Actualización y diagnóstico correctos.'
  $rstudioProcesses = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue)
  if ($rstudioProcesses.Count -gt 0) {
    $reloadMessage = 'Actualización correcta. Recarga el servidor mcp-r-local desde Codex. RStudio está abierto; reinícialo antes de usar el puente actualizado.'
  } else {
    $reloadMessage = 'Actualización correcta. Recarga el servidor mcp-r-local desde Codex. RStudio está cerrado; no necesitas reiniciarlo.'
  }
  Write-State 'mcp_reload_required' $true $reloadMessage
  Write-Output ("$reloadMessage Respaldo: $backup")
  if ($rstudioProcesses.Count -gt 0) { Write-Output ("RStudio detectado en ejecución: " + (($rstudioProcesses | Select-Object -ExpandProperty Id) -join ', ')) }
  else { Write-Output 'RStudio detectado cerrado; no se requiere reinicio.' }
} catch {
  Write-State 'failed' $false $_.Exception.Message
  throw
} finally {
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
