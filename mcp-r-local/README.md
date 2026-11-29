# Instalación de MCP R Local

## Qué instala

Este paquete instala un servidor MCP local llamado `mcp-r-local`. El servidor funciona por `stdio`, por lo que Codex inicia y detiene el proceso automáticamente. No necesitas abrir una consola ni iniciar el servidor manualmente.

Incluye dos herramientas:

- `resumen_csv`: lee `data.csv` y devuelve filas, encabezados, suma y mediana.
- `prueba_r`: ejecuta Rscript y devuelve versión de R, filas, suma y mediana.

## Requisitos

- Windows x64.
- Node.js LTS.
- R 4.6.1 o una versión compatible con `Rscript` disponible en PATH.
- Codex local.

## Instalación recomendada mediante clonación

La siguiente opción crea la carpeta del MCP dentro de la carpeta `ChatGPT` del usuario, normalmente:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\mcp-r-local`

### 1. Abre PowerShell

Puedes hacerlo de cualquiera de estas formas:

- Presiona `Win + X` y después `A` para abrir PowerShell o Terminal como administrador. Para esta instalación normalmente no necesitas permisos de administrador.
- Presiona `Win + R`, escribe `powershell` y presiona `Enter`.
- Abre la carpeta donde quieres instalar el MCP, haz clic derecho en un espacio vacío y selecciona **Abrir en Terminal**.

### 2. Encuentra o crea la carpeta ChatGPT

Copia y pega este bloque completo en PowerShell:

```powershell
$chatgpt = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgpt)) {
  $chatgpt = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT'
}
New-Item -ItemType Directory -Path $chatgpt -Force | Out-Null
Set-Location $chatgpt
Write-Host "Carpeta de ChatGPT: $chatgpt"
```

El bloque prueba primero la ruta en español `Documentos` y después la ruta en inglés `Documents`.

### 3. Clona el repositorio localmente

Si tienes Git instalado, copia y pega:

```powershell
git clone https://github.com/abcmexico/mcp-analisis-de-datos.git
Set-Location .\mcp-analisis-de-datos\mcp-r-local
```

Si la carpeta ya existe porque descargaste el ZIP, usa:

```powershell
Set-Location (Join-Path $chatgpt 'mcp-analisis-de-datos\mcp-r-local')
```

No ejecutes el servidor directamente desde la página de GitHub. Debe existir como carpeta local.

### 4. Comprueba los requisitos

```powershell
node --version
npm --version
Rscript --version
```

Si alguno de esos comandos no funciona, instala Node.js LTS o R y vuelve a abrir PowerShell.

### 5. Ejecuta el instalador

Si Windows bloquea el archivo, consulta a TI antes de cambiar las protecciones. Después copia y pega:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
```

El instalador comprobará Node.js, npm y Rscript, instalará las dependencias y creará la carpeta privada:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\mcp-r-local\entrada`

### 6. Configura Codex

Copia la sección generada en `codex-mcp-r-local.toml` a la configuración local de Codex. No reemplaces otras configuraciones MCP existentes.

La configuración apunta al `server.js` que acabas de clonar y a la carpeta privada de entrada. Después reinicia Codex.

## Verificación

1. Copia el archivo de prueba incluido en el paquete a la carpeta de entrada. Desde la carpeta `mcp-r-local`, copia y pega:

```powershell
Copy-Item .\datos.csv (Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT\mcp-r-local\entrada\data.csv') -Force
```

Si tu OneDrive usa la carpeta `Documents`, cambia `Documentos` por `Documents`.

El archivo debe quedar como:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\mcp-r-local\entrada\data.csv`

2. En una conversación nueva de Codex pide:

> Invoca `resumen_csv` del servidor `mcp-r-local` sin argumentos y muéstrame filas, suma y mediana.

3. Después pide:

> Invoca `prueba_r` del servidor `mcp-r-local` sin argumentos y muéstrame la versión de R, filas, suma y mediana.

4. La herramienta debe aparecer como llamada MCP. Si el resultado esperado no coincide, no sustituyas la llamada con un cálculo del chat.

## Uso con el ejemplo de clínicas

Los prompts y archivos de ventas están en `../ejemplos/clinicas-de-belleza`. Para cargar el Excel o CSV del ejemplo, utiliza la URL raw indicada en su README. La herramienta `resumen_csv` sirve para validar la lectura de un CSV local; el análisis ejecutivo se ejecuta con los prompts y el flujo de R definido para el proyecto.

## Solución de problemas

- **No se encuentra Node.js:** instala Node.js LTS y abre una nueva PowerShell.
- **No se encuentra Rscript:** agrega la carpeta `bin` de R al PATH o configura la ruta completa en el campo `command`/entorno de la configuración.
- **Codex no muestra el servidor:** confirma que copiaste la sección TOML, que la ruta usa barras `/` o una ruta válida de Windows y que reiniciaste Codex.
- **No se encuentra data.csv:** verifica que el archivo esté en la carpeta de entrada exacta y que se llame `data.csv`.
- **La herramienta devuelve error:** conserva el mensaje completo y verifica primero `node --version`, `npm --version` y `Rscript --version`.

## Seguridad

Usa únicamente archivos autorizados. La carpeta de entrada es local y privada. No incluyas credenciales, datos personales ni información confidencial en el repositorio o en los archivos de prueba.
