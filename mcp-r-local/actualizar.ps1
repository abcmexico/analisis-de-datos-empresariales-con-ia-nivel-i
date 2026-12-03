param(
  [Parameter(Mandatory = $true)][string]$RepositoryUrl,
  [Parameter(Mandatory = $true)][string]$TargetRoot,
  [switch]$ConfirmUpdate
)

$ErrorActionPreference = 'Stop'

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
$updaterPath = [IO.Path]::GetFullPath($MyInvocation.MyCommand.Path)
if ($updaterPath.StartsWith($TargetRoot + '\', [StringComparison]::OrdinalIgnoreCase)) {
  throw "No ejecutes el actualizador antiguo desde la instalación. Descarga el repositorio oficial en una carpeta temporal y ejecuta allí mcp-r-local\actualizar.ps1."
}

$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$parent = Split-Path -Parent $TargetRoot
$backup = "$TargetRoot-backup-$timestamp"
if (Test-Path -LiteralPath $backup) { throw "El respaldo ya existe y no se sobrescribirá: $backup" }
if (-not $ConfirmUpdate) {
  Write-Host 'Actualizador de MCP R Local desde GitHub' -ForegroundColor Cyan
  Write-Host "Repositorio: $normalized" -ForegroundColor DarkGray
  Write-Host "Instalación que se actualizará: $TargetRoot" -ForegroundColor Yellow
  Write-Host "Respaldo que se creará: $backup" -ForegroundColor Yellow
  Write-Host 'Se conservarán entrada, salidas, R-library y runtime.' -ForegroundColor DarkGray
  $answer = Read-Host "Escribe ACTUALIZAR para continuar"
  if ($answer -cne 'ACTUALIZAR') { throw 'Actualización cancelada. No se modificó la instalación.' }
}
$temp = Join-Path ([IO.Path]::GetTempPath()) ("mcp-r-local-update-" + [guid]::NewGuid().ToString('N'))
$repoRoot = Join-Path $temp 'repo'
$stateDir = Join-Path $TargetRoot 'runtime'
$stateFile = Join-Path $stateDir 'update-state.json'
$logFile = Join-Path $stateDir ("update-$(Get-Date -Format 'yyyyMMdd-HHmmss').log")
$backupVerified = $false
$backupFileCount = 0
$backupTotalBytes = [long]0
$rstudioWasRunning = $false
$rstudioProcessIds = @()
$transcriptStarted = $false
$sourceCommit = $null

function Write-State([string]$Stage, [bool]$Ok, [string]$Message) {
  New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
  [pscustomobject]@{
    ok = $Ok
    stage = $Stage
    message = $Message
    repository = $normalized
    source_commit = $sourceCommit
    updater_script_path = $updaterPath
    target_root = $TargetRoot
    backup_root = $backup
    backup_verified = $backupVerified
    backup_file_count = $backupFileCount
    backup_total_bytes = $backupTotalBytes
    rstudio_was_running = $rstudioWasRunning
    rstudio_pids = @($rstudioProcessIds)
    log_file = $logFile
    powershell_pid = $PID
    updated_at = (Get-Date).ToString('o')
  } | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $stateFile -Encoding utf8
}

function Get-TreeManifest([string]$Root) {
  $base = [IO.Path]::GetFullPath($Root).TrimEnd('\') + '\'
  $items = @()
  $items += @(Get-ChildItem -LiteralPath $Root -Directory -Recurse -Force | ForEach-Object {
    [pscustomobject]@{
      type = 'directory'
      relative_path = $_.FullName.Substring($base.Length)
      length = [long]0
    }
  })
  $items += @(Get-ChildItem -LiteralPath $Root -File -Recurse -Force | ForEach-Object {
    [pscustomobject]@{
      type = 'file'
      relative_path = $_.FullName.Substring($base.Length)
      length = [long]$_.Length
    }
  })
  @($items | Sort-Object type, relative_path)
}

try {
  New-Item -ItemType Directory -Path $temp -Force | Out-Null
  Write-State 'preflight' $true 'Inicio de actualización.'
  & git clone --depth 1 $normalized $repoRoot
  if ($LASTEXITCODE -ne 0) { throw "git clone terminó con código $LASTEXITCODE" }
  $sourceCommit = (& git -C $repoRoot rev-parse HEAD 2>&1 | Out-String).Trim()
  if ($LASTEXITCODE -ne 0 -or $sourceCommit -notmatch '^[0-9a-f]{40}
  if (-not (Test-Path -LiteralPath (Join-Path $source 'server.js'))) { throw "No se encontró mcp-r-local en el repositorio." }
  Write-State 'source_downloaded' $true 'Revisión descargada.'
  $targetManifest = @(Get-TreeManifest $TargetRoot)
  Copy-Item -LiteralPath $TargetRoot -Destination $backup -Recurse -Force
  if (-not (Test-Path -LiteralPath (Join-Path $backup 'server.js'))) { throw "El respaldo no se pudo verificar: $backup" }
  $backupManifest = @(Get-TreeManifest $backup)
  $targetEntries = @($targetManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $backupEntries = @($backupManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $manifestDiff = @(Compare-Object -ReferenceObject $targetEntries -DifferenceObject $backupEntries)
  if ($manifestDiff.Count -gt 0) { throw "El respaldo no coincide con la instalación (rutas o tamaños). No continúes; respaldo: $backup" }
  foreach ($criticalFile in @('server.js', 'package.json', 'package-lock.json', 'doctor.ps1', 'actualizar.ps1')) {
    $sourceFile = Join-Path $TargetRoot $criticalFile
    $backupFile = Join-Path $backup $criticalFile
    if ((Test-Path -LiteralPath $sourceFile) -and ((Get-FileHash -LiteralPath $sourceFile -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $backupFile -Algorithm SHA256).Hash)) {
      throw "La verificación SHA-256 del respaldo falló para $criticalFile. Respaldo: $backup"
    }
  }
  $backupVerified = $true
  $backupFiles = @($backupManifest | Where-Object { $_.type -eq 'file' })
  $backupFileCount = $backupFiles.Count
  $backupTotalBytes = [long](($backupFiles | Measure-Object -Property length -Sum).Sum)
  Write-State 'backup_created' $true "Respaldo verificado: $backupFileCount archivos, $backupTotalBytes bytes."
  New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
  Start-Transcript -LiteralPath $logFile -Force | Out-Null
  $transcriptStarted = $true
  Write-Host "Registro de actualización: $logFile" -ForegroundColor Cyan
  Write-Host "Respaldo verificado: $backup ($backupFileCount archivos; $backupTotalBytes bytes)" -ForegroundColor Green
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
  $basePackagesFile = Join-Path $TargetRoot 'paquetes-base-r.txt'
  if (-not (Test-Path -LiteralPath $basePackagesFile)) { throw 'No se encontró paquetes-base-r.txt; no se puede verificar la biblioteca R privada.' }
  $basePackages = @(Get-Content -LiteralPath $basePackagesFile |
    Where-Object { $_ -and $_ -notmatch '^\s*#' } |
    ForEach-Object { $_.Trim() } |
    Where-Object { $_ })
  $rscriptPath = $env:RSCRIPT
  if ([string]::IsNullOrWhiteSpace($rscriptPath) -or -not (Test-Path -LiteralPath $rscriptPath -PathType Leaf)) {
    $rscriptCommand = Get-Command Rscript -ErrorAction SilentlyContinue
    if ($null -ne $rscriptCommand) {
      $rscriptPath = $rscriptCommand.Source
    } else {
      $rRoots = @()
      $programFiles = [Environment]::GetFolderPath('ProgramFiles')
      if (-not [string]::IsNullOrWhiteSpace($programFiles)) { $rRoots += Join-Path $programFiles 'R' }
      $programFilesX86 = ${env:ProgramFiles(x86)}
      if (-not [string]::IsNullOrWhiteSpace($programFilesX86)) { $rRoots += Join-Path $programFilesX86 'R' }
      $rscriptCandidates = @(
        foreach ($rRoot in ($rRoots | Where-Object { Test-Path -LiteralPath $_ })) {
          Get-ChildItem -LiteralPath $rRoot -Filter Rscript.exe -File -Recurse -ErrorAction SilentlyContinue
        }
      )
      $rscript = $rscriptCandidates | Where-Object { $_.FullName -match '\\bin\\x64\\Rscript\.exe
  if ($LASTEXITCODE -ne 0) { throw 'El diagnóstico posterior a la actualización no fue correcto.' }
  Write-State 'check_passed' $true 'Actualización y diagnóstico correctos.'
  $rstudioProcesses = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue)
  $rstudioWasRunning = ($rstudioProcesses.Count -gt 0)
  $rstudioProcessIds = @($rstudioProcesses | Select-Object -ExpandProperty Id)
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
  if ($transcriptStarted) { Stop-Transcript | Out-Null }
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
) { throw 'No se pudo verificar el commit descargado desde GitHub.' }
  $source = Join-Path $repoRoot 'mcp-r-local'
  if (-not (Test-Path -LiteralPath (Join-Path $source 'server.js'))) { throw "No se encontró mcp-r-local en el repositorio." }
  Write-State 'source_downloaded' $true 'Revisión descargada.'
  $targetManifest = @(Get-TreeManifest $TargetRoot)
  Copy-Item -LiteralPath $TargetRoot -Destination $backup -Recurse -Force
  if (-not (Test-Path -LiteralPath (Join-Path $backup 'server.js'))) { throw "El respaldo no se pudo verificar: $backup" }
  $backupManifest = @(Get-TreeManifest $backup)
  $targetEntries = @($targetManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $backupEntries = @($backupManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $manifestDiff = @(Compare-Object -ReferenceObject $targetEntries -DifferenceObject $backupEntries)
  if ($manifestDiff.Count -gt 0) { throw "El respaldo no coincide con la instalación (rutas o tamaños). No continúes; respaldo: $backup" }
  foreach ($criticalFile in @('server.js', 'package.json', 'package-lock.json', 'doctor.ps1', 'actualizar.ps1')) {
    $sourceFile = Join-Path $TargetRoot $criticalFile
    $backupFile = Join-Path $backup $criticalFile
    if ((Test-Path -LiteralPath $sourceFile) -and ((Get-FileHash -LiteralPath $sourceFile -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $backupFile -Algorithm SHA256).Hash)) {
      throw "La verificación SHA-256 del respaldo falló para $criticalFile. Respaldo: $backup"
    }
  }
  $backupVerified = $true
  $backupFiles = @($backupManifest | Where-Object { $_.type -eq 'file' })
  $backupFileCount = $backupFiles.Count
  $backupTotalBytes = [long](($backupFiles | Measure-Object -Property length -Sum).Sum)
  Write-State 'backup_created' $true "Respaldo verificado: $backupFileCount archivos, $backupTotalBytes bytes."
  New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
  Start-Transcript -LiteralPath $logFile -Force | Out-Null
  $transcriptStarted = $true
  Write-Host "Registro de actualización: $logFile" -ForegroundColor Cyan
  Write-Host "Respaldo verificado: $backup ($backupFileCount archivos; $backupTotalBytes bytes)" -ForegroundColor Green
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
  & node --check (Join-Path $TargetRoot 'server.js')
  if ($LASTEXITCODE -ne 0) { throw 'node --check server.js terminó con error.' }
  & (Join-Path $TargetRoot 'doctor.ps1') -CheckOnly
  if ($LASTEXITCODE -ne 0) { throw 'El diagnóstico posterior a la actualización no fue correcto.' }
  Write-State 'check_passed' $true 'Actualización y diagnóstico correctos.'
  $rstudioProcesses = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue)
  $rstudioWasRunning = ($rstudioProcesses.Count -gt 0)
  $rstudioProcessIds = @($rstudioProcesses | Select-Object -ExpandProperty Id)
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
  if ($transcriptStarted) { Stop-Transcript | Out-Null }
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
 } | Select-Object -First 1
      if ($null -eq $rscript) { $rscript = $rscriptCandidates | Select-Object -First 1 }
      if ($null -eq $rscript) { throw 'No se encontró Rscript; no se puede actualizar la biblioteca privada del MCP.' }
      $rscriptPath = $rscript.FullName
    }
  }
  $rscriptDirectory = Split-Path -Parent $rscriptPath
  if ($env:Path -notlike "*$rscriptDirectory*") { $env:Path = "$rscriptDirectory;$env:Path" }
  $rLibrary = Join-Path $TargetRoot 'R-library'
  New-Item -ItemType Directory -Path $rLibrary -Force | Out-Null
  $rPackageInstallScript = "args <- commandArgs(trailingOnly=TRUE); lib <- Sys.getenv('R_LIBS_USER'); dir.create(lib, recursive=TRUE, showWarnings=FALSE); missing <- args[!vapply(args, requireNamespace, logical(1), quietly=TRUE)]; if (length(missing) > 0) install.packages(missing, lib=lib, repos='https://cloud.r-project.org', dependencies=NA); missing_after <- args[!vapply(args, requireNamespace, logical(1), quietly=TRUE)]; if (length(missing_after) > 0) { cat(paste(missing_after, collapse='\\n')); quit(status=2) }"
  $previousRLibs = $env:R_LIBS_USER
  $env:R_LIBS_USER = $rLibrary
  try {
    Write-Host "Comprobando e instalando solo paquetes R base faltantes en: $rLibrary" -ForegroundColor Yellow
    & $rscriptPath --vanilla -e $rPackageInstallScript $basePackages
    $rPackageExitCode = $LASTEXITCODE
  } finally {
    $env:R_LIBS_USER = $previousRLibs
  }
  if ($rPackageExitCode -ne 0) { throw "No se pudieron preparar los paquetes R base (código $rPackageExitCode). Se conservan la instalación y el respaldo." }
  Write-Host 'Los perfiles CRAN opcionales mcp/rjags y mcptools se diagnostican por separado y no bloquean la actualización base.' -ForegroundColor DarkGray
  & node --check (Join-Path $TargetRoot 'server.js')
  if ($LASTEXITCODE -ne 0) { throw 'node --check server.js terminó con error.' }
  & (Join-Path $TargetRoot 'doctor.ps1') -CheckOnly
  if ($LASTEXITCODE -ne 0) { throw 'El diagnóstico posterior a la actualización no fue correcto.' }
  Write-State 'check_passed' $true 'Actualización y diagnóstico correctos.'
  $rstudioProcesses = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue)
  $rstudioWasRunning = ($rstudioProcesses.Count -gt 0)
  $rstudioProcessIds = @($rstudioProcesses | Select-Object -ExpandProperty Id)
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
  if ($transcriptStarted) { Stop-Transcript | Out-Null }
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
) { throw 'No se pudo verificar el commit descargado desde GitHub.' }
  $source = Join-Path $repoRoot 'mcp-r-local'
  if (-not (Test-Path -LiteralPath (Join-Path $source 'server.js'))) { throw "No se encontró mcp-r-local en el repositorio." }
  Write-State 'source_downloaded' $true 'Revisión descargada.'
  $targetManifest = @(Get-TreeManifest $TargetRoot)
  Copy-Item -LiteralPath $TargetRoot -Destination $backup -Recurse -Force
  if (-not (Test-Path -LiteralPath (Join-Path $backup 'server.js'))) { throw "El respaldo no se pudo verificar: $backup" }
  $backupManifest = @(Get-TreeManifest $backup)
  $targetEntries = @($targetManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $backupEntries = @($backupManifest | ForEach-Object { "{0}|{1}|{2}" -f $_.type, $_.relative_path, $_.length })
  $manifestDiff = @(Compare-Object -ReferenceObject $targetEntries -DifferenceObject $backupEntries)
  if ($manifestDiff.Count -gt 0) { throw "El respaldo no coincide con la instalación (rutas o tamaños). No continúes; respaldo: $backup" }
  foreach ($criticalFile in @('server.js', 'package.json', 'package-lock.json', 'doctor.ps1', 'actualizar.ps1')) {
    $sourceFile = Join-Path $TargetRoot $criticalFile
    $backupFile = Join-Path $backup $criticalFile
    if ((Test-Path -LiteralPath $sourceFile) -and ((Get-FileHash -LiteralPath $sourceFile -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $backupFile -Algorithm SHA256).Hash)) {
      throw "La verificación SHA-256 del respaldo falló para $criticalFile. Respaldo: $backup"
    }
  }
  $backupVerified = $true
  $backupFiles = @($backupManifest | Where-Object { $_.type -eq 'file' })
  $backupFileCount = $backupFiles.Count
  $backupTotalBytes = [long](($backupFiles | Measure-Object -Property length -Sum).Sum)
  Write-State 'backup_created' $true "Respaldo verificado: $backupFileCount archivos, $backupTotalBytes bytes."
  New-Item -ItemType Directory -Path $stateDir -Force | Out-Null
  Start-Transcript -LiteralPath $logFile -Force | Out-Null
  $transcriptStarted = $true
  Write-Host "Registro de actualización: $logFile" -ForegroundColor Cyan
  Write-Host "Respaldo verificado: $backup ($backupFileCount archivos; $backupTotalBytes bytes)" -ForegroundColor Green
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
  & node --check (Join-Path $TargetRoot 'server.js')
  if ($LASTEXITCODE -ne 0) { throw 'node --check server.js terminó con error.' }
  & (Join-Path $TargetRoot 'doctor.ps1') -CheckOnly
  if ($LASTEXITCODE -ne 0) { throw 'El diagnóstico posterior a la actualización no fue correcto.' }
  Write-State 'check_passed' $true 'Actualización y diagnóstico correctos.'
  $rstudioProcesses = @(Get-Process -Name rstudio,rsession -ErrorAction SilentlyContinue)
  $rstudioWasRunning = ($rstudioProcesses.Count -gt 0)
  $rstudioProcessIds = @($rstudioProcesses | Select-Object -ExpandProperty Id)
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
  if ($transcriptStarted) { Stop-Transcript | Out-Null }
  if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
