# MCP R Local

Conecta Codex Desktop con R y RStudio para analizar tus archivos. Puedes pedir análisis descriptivos, hipótesis, regresiones, distribuciones, correlaciones, DOE, gráficas, dashboards y reportes.

El MCP trabaja sobre copias temporales y conserva los archivos originales sin modificarlos.

## Antes de empezar

- **MCP:** una conexión que permite a Codex usar herramientas locales.
- **Codex:** el cliente que conversa contigo y llama las herramientas.
- **R:** el lenguaje que realiza los análisis.
- **RStudio:** la aplicación donde puedes ver el código ejecutándose en la consola.
- **PowerShell:** la ventana de Windows donde copiarás los comandos de instalación.

La instalación final quedará en:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local`

Cada MCP debe tener su propia carpeta dentro de `ChatGPT\MCP`.

## Requisitos

- Windows 10 u 11 de 64 bits.
- Codex Desktop o un cliente local compatible con MCP.
- Node.js LTS.
- R 4.6.1 o una versión compatible.
- RStudio Desktop para ejecutar análisis visibles.
- Conexión a Internet durante la instalación.
- Git es opcional si prefieres descargar un ZIP.

## Instalación paso a paso

### Paso 1. Abre PowerShell

Presiona `Win + R`, escribe `powershell` y presiona `Enter`. No necesitas abrir PowerShell como administrador.

### Paso 2. Crea una carpeta temporal en Descargas

```powershell
$ErrorActionPreference = 'Stop'
$descargas = (New-Object -ComObject Shell.Application).Namespace('shell:Downloads').Self.Path
if ([string]::IsNullOrWhiteSpace($descargas)) { $descargas = Join-Path $env:USERPROFILE 'Downloads' }
$marca = Get-Date -Format 'yyyyMMdd-HHmmss'
$fuente = Join-Path $descargas ("mcp-r-local-source-{0}" -f $marca)
New-Item -ItemType Directory -Path $fuente -Force | Out-Null
Set-Location -LiteralPath $fuente
Write-Host "Carpeta de trabajo: $fuente" -ForegroundColor Green
```

Debes ver una ruta dentro de `Downloads` o `Descargas`.

### Paso 3. Descarga el MCP desde GitHub

Usa exactamente este repositorio:

`https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git`

```powershell
git clone https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git .\repo
Set-Location -LiteralPath (Join-Path $fuente 'repo\mcp-r-local')
if (-not (Test-Path -LiteralPath '.\Instalar.ps1')) { throw 'No se encontró Instalar.ps1 en el paquete.' }
Write-Host "Paquete encontrado: $((Get-Location).Path)" -ForegroundColor Green
```

Si no tienes Git, descarga el ZIP desde [GitHub](https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i/archive/refs/heads/main.zip), descomprímelo y abre PowerShell dentro de la carpeta `mcp-r-local`.

### Paso 4. Comprueba los requisitos

```powershell
node --version
npm --version
Rscript --version
```

Si `Rscript` no se reconoce pero R está instalado, no reinstales R todavía. El instalador buscará `Rscript.exe` en las rutas estándar y actualizará el PATH cuando sea posible.

### Paso 5. Ejecuta el instalador

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
```

El instalador creará la carpeta final, instalará las dependencias, preparará la biblioteca privada de R y generará el archivo de configuración para Codex.

Si la carpeta final ya existe, el instalador debe detenerse y pedir una decisión explícita de respaldo. No continúes si no sabes qué versión estás usando.

### Paso 6. Conecta el MCP con Codex

Abre el archivo generado:

```powershell
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) { $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT' }
$instalacion = Join-Path $chatgptRoot 'MCP\mcp-r-local'
notepad (Join-Path $instalacion 'codex-mcp-r-local.toml')
```

Copia el bloque completo que empieza en `[mcp_servers.mcp-r-local]`.

Después abre la configuración de Codex:

```powershell
notepad (Join-Path $env:USERPROFILE '.codex\config.toml')
```

Pega el bloque al final, guarda con `Ctrl + S` y cierra el Bloc de notas.

Reglas importantes:

- No borres otros MCP.
- No pegues dos veces `[mcp_servers.mcp-r-local]`.
- Reinicia Codex después de guardar.

### Paso 7. Ejecuta el diagnóstico

```powershell
Set-Location -LiteralPath $instalacion
.\doctor.ps1 -CheckOnly
```

Continúa solo si las comprobaciones importantes aparecen como correctas. Si algo falla, conserva el mensaje completo y corrige ese punto antes de probar un análisis.

## Primer uso

Puedes copiar tus propios archivos a `entrada`. Para probar rápidamente con el ejemplo incluido, ejecuta desde la carpeta clonada `mcp-r-local`:

```powershell
Copy-Item -LiteralPath '.\datos.csv' -Destination (Join-Path $instalacion 'entrada\data.csv') -Force
```

Abre una conversación nueva y escribe:

> Usa exclusivamente `mcp-r-local`. Ejecuta primero `mcp_r_local_health_check` y después `rstudio_health_check`. Usa las herramientas MCP para revisar y analizar mis archivos.

Si RStudio está cerrado, el agente puede abrir una sesión administrada con `rstudio_start_visible_session`.

Si detecta una sesión visible u oculta sin el puente administrado, primero te informará qué proceso encontró y solicitará confirmación. Solo después de que confirmes podrá cerrar esa sesión y abrir una nueva sesión administrada.

Para un análisis visible puedes pedir:

> Usa `listar_entradas` e `inspeccionar_csv` para revisar el archivo. Después usa `analizar_rstudio` para realizar el análisis solicitado y guarda los resultados en `output_dir`.

El MCP debe realizar el análisis mediante sus herramientas. No ejecutes primero el análisis manualmente con Rscript o desde RStudio para después intentar reproducirlo.

## Paquetes R

El instalador prepara una biblioteca privada dentro de `R-library`. Si el agente necesita otro paquete, debe usar `instalar_paquetes_r`. No se modificará la instalación global de R.

## Primera actualización desde una versión antigua

Si Codex dice que no existe `mcp_r_local_update_from_github`, tu instalación es anterior y todavía no conoce esa herramienta. Reiniciar Codex no basta porque sigue cargando el mismo archivo antiguo.

Haz este procedimiento una sola vez desde GitHub:

```powershell
$ErrorActionPreference = 'Stop'
$descargas = (New-Object -ComObject Shell.Application).Namespace('shell:Downloads').Self.Path
if ([string]::IsNullOrWhiteSpace($descargas)) { $descargas = Join-Path $env:USERPROFILE 'Downloads' }
$marca = Get-Date -Format 'yyyyMMdd-HHmmss'
$fuente = Join-Path $descargas ("mcp-r-local-bootstrap-{0}" -f $marca)
New-Item -ItemType Directory -Path $fuente -Force | Out-Null
Set-Location -LiteralPath $fuente
git clone https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git .\repo
Set-Location -LiteralPath (Join-Path $fuente 'repo\mcp-r-local')
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
```

Cuando el instalador detecte la instalación existente, escribe:

```text
RESPALDAR
```

El instalador creará un respaldo y copiará la versión actual desde GitHub. Después abre el archivo TOML generado, reemplaza el bloque antiguo de `mcp-r-local` en `%USERPROFILE%\\.codex\\config.toml`, guarda y reinicia Codex.

No reinicies RStudio durante este arranque. En una conversación nueva pide:

> Usa exclusivamente `mcp-r-local`. Ejecuta `mcp_r_local_health_check` y confirma que está cargada la versión nueva.

Cuando la herramienta `mcp_r_local_update_from_github` aparezca, las siguientes actualizaciones se harán automáticamente desde el MCP, como en FreeCAD.

## Actualizar el MCP desde Codex

La forma recomendada es pedir la actualización directamente al agente. No necesitas volver a clonar el repositorio ni copiar carpetas manualmente.

En una conversación nueva de Codex, copia este bloque completo:

```text
Usa exclusivamente el servidor MCP llamado `mcp-r-local`, correspondiente al paquete local `mcp-r-local` instalado en `ChatGPT\\MCP\\mcp-r-local`. No uses otro MCP de análisis R.

Ejecuta la herramienta `mcp_r_local_update_from_github` con esta URL:
https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git

Antes de iniciar, informa qué respaldo crearás y solicita mi confirmación. No actualices nada todavía. Avísame cuando deba reiniciar Codex y RStudio.
```

El MCP descargará la revisión en una carpeta temporal, creará y verificará el respaldo, conservará tus archivos de entrada, resultados, paquetes y runtime, y ejecutará el diagnóstico posterior.

Cuando el agente muestre el respaldo y pida confirmación, responde:

> Confirmo la actualización.

Codex puede permanecer abierto mientras se descarga y copia la nueva revisión. Cuando el agente indique que terminó:

1. Cierra Codex por completo.
2. Vuelve a abrir Codex.
3. Si usarás RStudio visible, reinicia también RStudio.
4. En una conversación nueva pide:

> Ejecuta `mcp_r_local_health_check` y dime si `mcp-r-local` está listo.

Conserva el respaldo hasta comprobar que la nueva versión funciona.

## Recuperar una versión anterior

Si la actualización presenta problemas, conserva el respaldo y pide:

```text
Usa exclusivamente el servidor MCP llamado `mcp-r-local`. Ejecuta `mcp_r_local_recover` con el respaldo creado durante la última actualización. Primero informa qué reemplazarás y solicita mi confirmación. No recuperes nada todavía.
```

Después de revisar la información, responde:

> Confirmo la recuperación.

Cuando termine, reinicia Codex y, si usarás RStudio visible, reinícialo también.

El MCP no actualizará ni recuperará una versión sin confirmación explícita.

## Solución de problemas

- **No se encuentra `Rscript`:** vuelve a ejecutar `Instalar.ps1`; busca R en las rutas estándar y guarda la ruta encontrada en la configuración.
- **npm muestra un error de certificado:** el instalador intenta usar el almacén de certificados del sistema de Node sin desactivar TLS. Si tu Node es antiguo, actualízalo a Node.js LTS.
- **Codex no muestra el MCP:** comprueba que copiaste el bloque correcto, que no está duplicado y que reiniciaste Codex.
- **No aparece `mcp_r_local_update_from_github`:** tu instalación es anterior y todavía no conoce esa herramienta. Haz una actualización de arranque desde GitHub: clona una copia nueva fuera de `ChatGPT\MCP`, ejecuta `Instalar.ps1`, escribe `RESPALDAR` cuando detecte la instalación existente, reemplaza el bloque antiguo de `mcp-r-local` en la configuración de Codex y reinicia Codex. Después debe aparecer la herramienta.
- **La carpeta final ya existe:** detente. Usa la actualización o crea un respaldo explícito; no mezcles dos clones.
- **RStudio está abierto sin puente:** ejecuta primero `rstudio_health_check` y espera la solicitud de confirmación del MCP.
- **Un análisis visible vence el tiempo:** no lo repitas automáticamente. Revisa la carpeta de salida y los logs.

## Seguridad

- Los originales permanecen en `entrada` y se verifican antes y después.
- Los análisis trabajan sobre copias temporales.
- Los resultados se escriben en `salidas`.
- Las operaciones que pueden cerrar procesos o actualizar archivos requieren confirmación.
- No incluyas credenciales, datos personales ni información confidencial en GitHub.

Para la aceptación técnica interna, consulta [tests/README.md](tests/README.md).
