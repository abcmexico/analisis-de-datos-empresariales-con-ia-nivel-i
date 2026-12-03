param(
  [Parameter(Mandatory = $true)][string]$RepositoryUrl,
  [Parameter(Mandatory = $true)][string]$TargetRoot,
  [Parameter(Mandatory = $true)][string]$BackupRoot
)

$ErrorActionPreference = 'Stop'
$allowed = @(
  'https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git',
  'https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia.git'
)
$normalized = $RepositoryUrl.TrimEnd('/')
if ($allowed -notcontains $normalized) { throw "Repositorio no autorizado: $normalized" }
$TargetRoot = [IO.Path]::GetFullPath($TargetRoot).TrimEnd('\')
$BackupRoot = [IO.Path]::GetFullPath($BackupRoot)
$temp = Join-Path ([IO.Path]::GetTempPath()) ("mcp-r-local-bootstrap-" + [guid]::NewGuid().ToString('N'))
$repoRoot = Join-Path $temp 'repo'
$stateFile = Join-Path $TargetRoot 'runtime\update-state.json'

try {
  New-Item -ItemType Directory -Path $temp -Force | Out-Null
  Write-Host "Descargando el actualizador oficial de: $normalized" -ForegroundColor Cyan
  & git clone --depth 1 $normalized $repoRoot
  if ($LASTEXITCODE -ne 0) { throw "git clone terminó con código $LASTEXITCODE" }

  $updater = Join-Path $repoRoot 'mcp-r-local\actualizar.ps1'
  if (-not (Test-Path -LiteralPath $updater -PathType Leaf)) {
    throw 'El repositorio recién descargado no contiene mcp-r-local\actualizar.ps1.'
  }
  Write-Host "Ejecutando actualizador recién descargado: $updater" -ForegroundColor DarkGray
  & $updater -RepositoryUrl $normalized -TargetRoot $TargetRoot -BackupRoot $BackupRoot -ConfirmUpdate

  $json = [IO.File]::ReadAllText($stateFile).TrimStart([char]0xFEFF)
  $state = $json | ConvertFrom-Json
  if (-not $state.ok -or $state.stage -ne 'mcp_reload_required' -or -not $state.backup_verified) {
    throw 'El actualizador oficial no confirmó el estado final y la verificación del respaldo.'
  }
  Write-Host "Actualización verificada. Respaldo: $($state.backup_root)" -ForegroundColor Green
} catch {
  try {
    $previous = $null
    if (Test-Path -LiteralPath $stateFile -PathType Leaf) {
      $previous = ([IO.File]::ReadAllText($stateFile).TrimStart([char]0xFEFF)) | ConvertFrom-Json
    }
    $sourceCommit = $null
    $backupVerified = $false
    $backupFileCount = 0
    $backupTotalBytes = 0
    $rstudioWasRunning = $false
    $rstudioPids = @()
    $logFile = $null
    if ($previous) {
      $sourceCommit = $previous.source_commit
      $backupVerified = [bool]$previous.backup_verified
      $backupFileCount = $previous.backup_file_count
      $backupTotalBytes = $previous.backup_total_bytes
      $rstudioWasRunning = $previous.rstudio_was_running
      $rstudioPids = $previous.rstudio_pids
      $logFile = $previous.log_file
    }
    $state = [pscustomobject]@{
      ok = $false
      stage = 'failed'
      message = $_.Exception.Message
      repository = $normalized
      source_commit = $sourceCommit
      target_root = $TargetRoot
      backup_root = $BackupRoot
      backup_verified = $backupVerified
      backup_file_count = $backupFileCount
      backup_total_bytes = $backupTotalBytes
      rstudio_was_running = $rstudioWasRunning
      rstudio_pids = @($rstudioPids)
      log_file = $logFile
      powershell_pid = $PID
      updated_at = (Get-Date).ToString('o')
    }
    $json = $state | ConvertTo-Json -Depth 6
    New-Item -ItemType Directory -Path (Split-Path -Parent $stateFile) -Force | Out-Null
    [IO.File]::WriteAllText($stateFile, $json, [System.Text.UTF8Encoding]::new($false))
  } catch {}
  throw
} finally {
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
