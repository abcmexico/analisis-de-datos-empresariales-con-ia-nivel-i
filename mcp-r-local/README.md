# Instalación de MCP R Local

## Qué instala

Este paquete instala un servidor MCP local llamado `mcp-r-local`. El servidor funciona por `stdio`, por lo que Codex inicia y detiene el proceso automáticamente. No necesitas abrir una consola ni iniciar el servidor manualmente.

Incluye dos herramientas:

- `resumen_csv`: lee `data.csv` y devuelve filas, encabezados, suma y mediana.
- `prueba_r`: ejecuta Rscript y devuelve versión de R, filas, suma y mediana.

## Instrucciones para el agente

### Propósito actual

Este MCP es una herramienta de verificación local y reproducible. En la versión actual no es un motor de análisis general: solo expone `resumen_csv` y `prueba_r`.

### Protocolo obligatorio

Cuando el usuario pida validar el MCP o comprobar un archivo:

1. Invoca `resumen_csv` sin argumentos. La herramienta usa el `data.csv` de la carpeta configurada por `MCP_R_LOCAL_INPUT`.
2. Invoca `prueba_r` sin argumentos. La herramienta ejecuta Rscript sobre el mismo archivo.
3. Reporta la salida de ambas llamadas, incluyendo filas, encabezados, suma, mediana y versión de R.
4. Compara las filas, suma y mediana obtenidas por ambas herramientas. Si no coinciden, informa la discrepancia y no la corrijas con un cálculo del chat.
5. Si una llamada devuelve error, conserva el mensaje completo y diagnostica el entorno antes de afirmar que el MCP funciona.
6. No sustituyas una llamada MCP por un cálculo propio o una respuesta inventada.

### Integridad y seguridad

- Las herramientas actuales leen el archivo; no deben modificar, eliminar ni sobrescribir el original.
- Usa la carpeta de entrada configurada. No inventes rutas ni pases una carpeta fuera del espacio autorizado.
- No incluyas credenciales, datos personales no autorizados ni archivos confidenciales.
- Para un análisis futuro, trabaja sobre una copia y guarda resultados derivados en una carpeta de salida separada.
- Si el usuario solicita filtros, agrupaciones, gráficas, modelos, joins o un análisis R arbitrario, explica que la versión actual todavía no expone esas operaciones. No afirmes que fueron ejecutadas.

### Capacidad de cada herramienta

| Herramienta | Úsala para | No la uses para |
| --- | --- | --- |
| `resumen_csv` | Confirmar lectura de `data.csv`, encabezados, filas, suma y mediana de la primera columna numérica. | Analizar todas las columnas, crear gráficas o interpretar un caso de negocio completo. |
| `prueba_r` | Confirmar que Node puede iniciar Rscript y que R lee el mismo CSV. | Ejecutar código R arbitrario, escribir archivos o modificar datos. |

## Requisitos

- Windows x64.
- Node.js LTS.
- R 4.6.1 o una versión compatible. El instalador detecta `Rscript.exe` en las rutas estándar aunque no esté en PATH.
- Codex local.

## Instalación recomendada mediante clonación

La siguiente opción puede clonar el repositorio en una carpeta de trabajo. Al ejecutar el instalador, el MCP se copia a la carpeta de instalación del usuario:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local`

Cada MCP debe tener su propia subcarpeta dentro de `ChatGPT\MCP`.

### 1. Abre PowerShell

Puedes hacerlo de cualquiera de estas formas:

- Presiona `Win + X` y después `A` para abrir PowerShell o Terminal como administrador. Para esta instalación normalmente no necesitas permisos de administrador.
- Presiona `Win + R`, escribe `powershell` y presiona `Enter`.
- Abre la carpeta donde quieres instalar el MCP, haz clic derecho en un espacio vacío y selecciona **Abrir en Terminal**.

### 2. Elige una carpeta de trabajo para el clon

El clon es solo la fuente de instalación. No lo coloques dentro de `ChatGPT\MCP`; el instalador copiará cada MCP a su carpeta final.

Copia y pega este bloque completo en PowerShell:

```powershell
$descargas = (New-Object -ComObject Shell.Application).Namespace('shell:Downloads').Self.Path
if ([string]::IsNullOrWhiteSpace($descargas)) { $descargas = Join-Path $env:USERPROFILE 'Downloads' }
$fuente = Join-Path $descargas 'mcp-r-local-source'
New-Item -ItemType Directory -Path $fuente -Force | Out-Null
Set-Location $fuente
Write-Host "Carpeta de Descargas detectada: $descargas"
Write-Host "Carpeta de trabajo: $fuente"
```

Puedes usar otra carpeta si lo prefieres. La instalación final se creará automáticamente en:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local`

Si tu OneDrive usa `Documents`, el instalador usará esa variante.

### 3. Clona el repositorio localmente

Si tienes Git instalado, copia y pega:

```powershell
git clone https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia.git
Set-Location .\analisis-de-datos-empresariales-con-ia\mcp-r-local
```

Si la carpeta ya existe porque descargaste el ZIP, usa:

```powershell
Set-Location (Join-Path $fuente 'analisis-de-datos-empresariales-con-ia\mcp-r-local')
```

El instalador copiará el MCP desde esta carpeta de trabajo a `ChatGPT\MCP\mcp-r-local`.

### 4. Comprueba los requisitos

```powershell
git --version
node --version
npm --version
```

Puedes comprobar `Rscript --version` antes de instalar. Si no se reconoce pero R ya está instalado, no detengas el proceso ni reinstales R automáticamente: `Instalar.ps1` lo busca en las ubicaciones estándar, verifica su versión y corrige el PATH.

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

Si R está instalado pero `Rscript` no se reconoce, no necesitas reinstalarlo. `Instalar.ps1` busca `Rscript.exe` en las rutas estándar de R, incluyendo una ruta similar a:

```text
C:\Program Files\R\R-4.6.1\bin\x64
```

Cuando lo encuentra, verifica `Rscript --version`, agrega su carpeta `bin` al PATH de la sesión y, si tiene permisos, al PATH del usuario, y guarda además la ruta absoluta en la variable `RSCRIPT` de la configuración generada. Cierra y vuelve a abrir PowerShell para que el PATH actualizado esté disponible en nuevas sesiones. Si quieres comprobarlo manualmente antes de instalar, puedes usar:

```powershell
$env:Path += ';C:\Program Files\R\R-4.6.1\bin\x64'
Rscript --version
```

Si la versión instalada no es `R-4.6.1`, sustituye ese segmento por el nombre real de la carpeta instalada.
#### Codex local no está disponible

El MCP requiere un cliente local compatible con MCP. Instala o habilita Codex local desde el canal autorizado por tu organización. Después reinicia Codex para que lea la configuración del servidor.

Cuando Node.js y npm funcionen y R esté instalado, ejecuta `Instalar.ps1`. Si `Rscript` no está en PATH pero R se encuentra en una ruta estándar, el instalador lo detectará.

### 5. Ejecuta el instalador

Si Windows bloquea el archivo, consulta a TI antes de cambiar las protecciones. Después copia y pega:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
```

El instalador comprobará Node.js y npm, detectará Rscript en PATH o en la instalación estándar de R, verificará su versión y corregirá el PATH cuando sea posible, copiará el MCP a `ChatGPT\MCP\mcp-r-local`, ejecutará `npm install --omit=dev` —reutiliza lo ya instalado y completa lo que falte— y creará la carpeta privada:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local\entrada`

### 6. Configura Codex

Copia la sección generada en `codex-mcp-r-local.toml` a la configuración local de Codex. No reemplaces otras configuraciones MCP existentes.

La configuración apunta al `server.js` de la copia instalada en `ChatGPT\MCP\mcp-r-local` y a la carpeta privada de entrada. Después reinicia Codex.

## Verificación

1. Copia el archivo de prueba incluido en el paquete a la carpeta de entrada. Desde la carpeta `mcp-r-local`, copia y pega:

```powershell
Copy-Item .\datos.csv (Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT\MCP\mcp-r-local\entrada\data.csv') -Force
```

Si tu OneDrive usa la carpeta `Documents`, cambia `Documentos` por `Documents`.

El archivo debe quedar como:

`C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local\entrada\data.csv`

2. En una conversación nueva de Codex pide:

> Invoca `resumen_csv` del servidor `mcp-r-local` sin argumentos y muéstrame filas, suma y mediana.

3. Después pide:

> Invoca `prueba_r` del servidor `mcp-r-local` sin argumentos y muéstrame la versión de R, filas, suma y mediana.

4. La herramienta debe aparecer como llamada MCP. Si el resultado esperado no coincide, no sustituyas la llamada con un cálculo del chat.

## Uso con el ejemplo de clínicas

Los prompts y archivos de ventas están en `../ejemplos/clinicas-de-belleza`. Para cargar el Excel o CSV del ejemplo, utiliza la URL raw indicada en su README. La herramienta `resumen_csv` sirve para validar la lectura de un CSV local; el análisis ejecutivo se ejecuta con los prompts y el flujo de R definido para el proyecto.

## Solución de problemas
El instalador no elimina clones ni directorios de intentos anteriores. Si todavía existe `ChatGPT\analisis-de-datos-empresariales-con-ia`, es una copia histórica; elimínala manualmente después de confirmar que no contiene archivos propios.


- **No se encuentra Node.js:** instala Node.js LTS y abre una nueva PowerShell.
- **No se encuentra Rscript:** `Instalar.ps1` busca la instalación estándar, verifica `Rscript --version`, agrega su carpeta al PATH cuando es posible y escribe `RSCRIPT` con la ruta absoluta. Si R está en otra carpeta, agrégala al PATH o ajusta `RSCRIPT` en el TOML.
- **Codex no muestra el servidor:** confirma que copiaste la sección TOML, que la ruta usa barras `/` o una ruta válida de Windows y que reiniciaste Codex.
- **No se encuentra data.csv:** verifica que el archivo esté en la carpeta de entrada exacta y que se llame `data.csv`.
- **La fuente está dentro de ChatGPT:** mueve el clon a una carpeta como `Downloads\mcp-r-local-source` y vuelve a ejecutar `Instalar.ps1`. El instalador rechaza fuentes colocadas dentro de `ChatGPT` para evitar copias anidadas.
- **Aparece el directorio antiguo:** el instalador no lo crea en una ejecución nueva; corresponde a un clon anterior. Elimina solo esa carpeta histórica si no contiene archivos propios.
- **La herramienta devuelve error:** conserva el mensaje completo y verifica primero `node --version`, `npm --version` y `Rscript --version`.

## Seguridad

Usa únicamente archivos autorizados. La carpeta de entrada es local y privada. No incluyas credenciales, datos personales ni información confidencial en el repositorio o en los archivos de prueba.







