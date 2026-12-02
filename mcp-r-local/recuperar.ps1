param(
  [Parameter(Mandatory = $true)][string]$TargetRoot,
  [Parameter(Mandatory = $true)][string]$BackupRoot,
  [switch]$ConfirmRecovery
)

$ErrorActionPreference = 'Stop'
if (-not $ConfirmRecovery) { throw 'La recuperación requiere confirmación explícita.' }
if (-not (Test-Path -LiteralPath $TargetRoot)) { throw "No existe la instalación: $TargetRoot" }
if (-not (Test-Path -LiteralPath (Join-Path $BackupRoot 'server.js'))) { throw "El respaldo no es válido: $BackupRoot" }

$targetFull = [IO.Path]::GetFullPath($TargetRoot).TrimEnd('')
$backupFull = [IO.Path]::GetFullPath($BackupRoot).TrimEnd('')
$parent = [IO.Path]::GetFullPath((Split-Path -Parent $TargetRoot)).TrimEnd('')
if ([IO.Path]::GetDirectoryName($backupFull) -ne $parent -or
    [IO.Path]::GetFileName($backupFull) -notlike 'mcp-r-local-backup-*') {
  throw 'El respaldo debe estar junto a la instalación y tener el nombre mcp-r-local-backup-*.'
}

$currentBackup = "$TargetRoot-recovery-backup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
Copy-Item -LiteralPath $TargetRoot -Destination $currentBackup -Recurse -Force
Get-ChildItem -LiteralPath $BackupRoot -Force | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $TargetRoot -Recurse -Force
}
if (-not (Test-Path -LiteralPath (Join-Path $TargetRoot 'server.js'))) {
  throw 'La recuperación no se pudo verificar.'
}
Write-Output ("Recuperación completada. Respaldo del estado reemplazado: $currentBackup. Reinicia Codex.")
