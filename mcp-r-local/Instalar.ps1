$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) {
  $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT'
}
$inputDir = Join-Path $chatgptRoot 'mcp-r-local\entrada'

Write-Host 'MCP R Local - instalador para Windows' -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'No se encontró Node.js. Instala Node.js LTS y vuelve a ejecutar este script.' }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'No se encontró npm. Reinstala Node.js LTS y vuelve a ejecutar este script.' }
if (-not (Get-Command Rscript -ErrorAction SilentlyContinue)) { throw 'No se encontró Rscript. Instala R 4.6.1 o una versión compatible y vuelve a ejecutar este script.' }

New-Item -ItemType Directory -Path $inputDir -Force | Out-Null
Write-Host 'Instalando dependencias del servidor...' -ForegroundColor Yellow
Push-Location $root
npm install --omit=dev
Pop-Location

$config = Join-Path $root 'codex-mcp-r-local.toml'
$server = Join-Path $root 'server.js'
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
