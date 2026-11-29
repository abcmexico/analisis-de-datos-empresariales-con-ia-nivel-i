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
git clone https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia.git
Set-Location .\analisis-de-datos-empresariales-con-ia\mcp-r-local
```

Si la carpeta ya existe porque descargaste el ZIP, usa:

```powershell
Set-Location (Join-Path $chatgpt 'analisis-de-datos-empresariales-con-ia\mcp-r-local')
```

No ejecutes el servidor directamente desde la página de GitHub. Debe existir como carpeta local.

### 4. Comprueba los requisitos

```powershell
git --version
node --version
npm --version
Rscript --version
```

Si alguno de los comandos no funciona, instala el componente correspondiente siguiendo estas instrucciones.

#### Git no está instalado

Git solo es necesario si vas a clonar el repositorio. Descarga **Git for Windows** desde:

<https://git-scm.com/download/win>

Durante la instalación puedes conservar las opciones predeterminadas. Después cierra y vuelve a abrir PowerShell, y comprueba:

```powershell
git --version
```

Si descargaste el ZIP en lugar de clonar el repositorio, Git no es necesario para continuar.

#### Node.js o npm no están instalados

1. Abre <https://nodejs.org/en/download>.
2. Descarga la versión **LTS para Windows**.
3. Ejecuta el instalador con las opciones predeterminadas.
4. Cierra y vuelve a abrir PowerShell.
5. Comprueba:

```powershell
node --version
npm --version
```

#### R o Rscript no están instalados

1. Abre <https://cran.r-project.org/bin/windows/base/>.
2. Descarga el instalador de R para Windows.
3. Instálalo con las opciones predeterminadas.
4. Cierra y vuelve a abrir PowerShell.
5. Comprueba:

```powershell
Rscript --version
```

Si R está instalado pero `Rscript` no se reconoce, agrega al PATH la carpeta `bin` de R. La ruta suele ser similar a:

```text
C:\Program Files\R\R-4.6.1\bin\x64
```

Para agregarla temporalmente durante la sesión actual de PowerShell:

```powershell
$env:Path += ';C:\Program Files\R\R-4.6.1\bin\x64'
Rscript --version
```

Si la versión instalada no es `R-4.6.1`, sustituye ese segmento por el nombre real de la carpeta instalada. Para dejarlo permanente, solicita apoyo a TI o utiliza la configuración de **Variables de entorno** de Windows.

#### Codex local no está disponible

El MCP requiere un cliente local compatible con MCP. Instala o habilita Codex local desde el canal autorizado por tu organización. Después reinicia Codex para que lea la configuración del servidor.

Cuando todos los comandos funcionen, vuelve a ejecutar `Instalar.ps1`.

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
