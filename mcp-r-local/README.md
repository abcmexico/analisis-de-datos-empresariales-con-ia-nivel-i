# Instalación de MCP R Local

## Qué instala

Este paquete instala un servidor MCP local llamado `mcp-r-local`. El servidor funciona por `stdio`, por lo que Codex inicia y detiene el proceso automáticamente. No necesitas abrir una consola ni iniciar el servidor manualmente.

Incluye herramientas de diagnóstico, análisis y resultados:

- `listar_entradas`, `inspeccionar_csv`: descubrir y revisar datos.
- `instalar_paquetes_r`: ampliar capacidades de R en la biblioteca persistente del MCP.
- `analizar_r`: ejecutar análisis R avanzado sobre copias temporales.
- `listar_salidas`, `leer_salida`: revisar resultados generados.
- `resumen_csv`, `prueba_r`: comprobaciones de lectura y conexión con R.

## Instrucciones para el agente

### Propósito

Este MCP permite análisis R avanzados sobre copias temporales de los archivos autorizados. Los originales permanecen fuera del espacio de escritura del análisis. El agente puede instalar paquetes CRAN en la biblioteca persistente del MCP y reutilizarlos en análisis posteriores.

### Flujo recomendado

1. Usa `listar_entradas` para conocer los archivos disponibles.
2. Usa `inspeccionar_csv` para revisar columnas, tipos, faltantes y una muestra sin modificar la entrada.
3. Si falta una capacidad, usa `instalar_paquetes_r` con los paquetes CRAN necesarios. La instalación queda en `R-library` y no afecta la instalación global de R.
4. Ejecuta `analizar_r` con el código R del análisis. El agente puede usar `input_dir`, `input_files`, `data` y `output_dir`. El MCP copia las entradas a un espacio temporal y guarda resultados en `salidas`.
5. Usa `listar_salidas` y `leer_salida` para revisar resultados de texto y tablas.
6. Usa `resumen_csv` y `prueba_r` como comprobaciones de salud o para contrastar cifras, no como sustitutos del análisis avanzado.

### Libertad de análisis

`analizar_r` permite estadística descriptiva e inferencial, limpieza, transformaciones, joins entre archivos copiados, visualizaciones, modelos, tablas, reportes y cualquier otro análisis R compatible con los paquetes instalados.

Para conservar los originales:

- usa rutas relativas mediante `input_dir` e `input_files`;
- escribe archivos derivados únicamente dentro de `output_dir`;
- no uses rutas absolutas;
- no uses `file.remove`, `file.rename`, `file.copy`, `system`, `system2`, `shell`, `setwd`, `download.file`, `source` ni `install.packages` dentro de `analizar_r`;
- instala paquetes con `instalar_paquetes_r`;
- reporta cualquier discrepancia o error, sin sustituir la salida del MCP con un cálculo del chat.

Durante el análisis R recibe únicamente la copia temporal y las variables de trabajo; no recibe la ruta original configurada por el MCP. El MCP verifica el hash de cada entrada antes y después del análisis. Si detecta un cambio, marca el análisis como fallido.

### Herramientas disponibles

| Herramienta | Uso |
| --- | --- |
| `listar_entradas` | Lista archivos disponibles en la entrada autorizada. |
| `inspeccionar_csv` | Revisa estructura, tipos aproximados, faltantes y muestra de un CSV. |
| `instalar_paquetes_r` | Instala y conserva paquetes CRAN en `R-library`. |
| `analizar_r` | Ejecuta análisis R avanzado sobre copias temporales y devuelve la carpeta de resultados. |
| `listar_salidas` | Lista los resultados generados. |
| `leer_salida` | Lee archivos de texto generados dentro de `salidas`. |
| `resumen_csv` | Calcula suma y mediana de la primera columna numérica para una comprobación rápida. |
| `prueba_r` | Verifica que Node puede iniciar Rscript y leer el CSV. |

### Paquetes iniciales

El instalador lee `paquetes-base-r.txt` e instala los paquetes en la biblioteca persistente `R-library`. La lista cubre:

- Datos y preparación: `tidyverse`, `data.table`, `readxl`, `openxlsx`, `writexl`, `jsonlite`, `janitor`, `lubridate`, `tidymodels`.
- Hipótesis e inferencia: `rstatix`, `infer`, `effectsize`, `emmeans`, `multcomp`, `coin`, `pwr`, `DescTools`, `psych`.
- Regresiones y modelos: `car`, `lmtest`, `sandwich`, `glmnet`, `lme4`, `nlme`, `performance`, `parameters`, `forecast`, `tsibble`, `fable`, `feasts`.
- Distribuciones: `fitdistrplus`, `actuar`, `extraDistr`, `SuppDists`, `distributional`.
- Correlaciones: `corrr`, `Hmisc`, `ggcorrplot`, `corrplot`.
- DOE: `DoE.base`, `FrF2`, `rsm`, `AlgDesign`, `agricolae`.
- Gráficas, paletas y mapas: `ggplot2`, `lattice`, `scales`, `viridis`, `RColorBrewer`, `colorspace`, `paletteer`, `ggsci`, `ggrepel`, `patchwork`, `cowplot`, `ggtext`, `plotly`, `highcharter`, `echarts4r`, `ggiraph`, `ggraph`, `networkD3`, `leaflet`, `sf`.
- Dashboards interactivos: `shiny`, `shinydashboard`, `shinydashboardPlus`, `bslib`, `flexdashboard`, `shinyWidgets`, `DT`, `reactable`, `crosstalk`, `htmlwidgets`.
- Fuentes y tipografías: `showtext`, `sysfonts`, `systemfonts`, `ragg`, `fontawesome`.
- Tablas y reportes: `gt`, `flextable`, `officer`, `knitr`, `rmarkdown`.

La instalación inicial puede tardar y requiere conexión a CRAN. Los paquetes se reutilizan en ejecuciones posteriores. Si hace falta otro paquete CRAN, el agente debe usar `instalar_paquetes_r`; no debe ejecutar `install.packages` dentro de `analizar_r`.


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

### 6. Conecta el MCP con Codex

Este paso le dice a Codex dónde está el MCP. No tienes que iniciar el servidor manualmente.

Un archivo **TOML** es solamente un archivo de texto con instrucciones de configuración. Haz lo siguiente:

1. Abre el archivo que el instalador acaba de crear. Copia y pega este bloque en PowerShell:

```powershell
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\\Documentos\\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) {
  $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\\Documents\\ChatGPT'
}
notepad (Join-Path $chatgptRoot 'MCP\\mcp-r-local\\codex-mcp-r-local.toml')
```

2. Se abrirá el Bloc de notas. Copia desde la línea:

```text
[mcp_servers.mcp-r-local]
```

hasta la última línea del archivo. No copies explicaciones adicionales.

3. Abre la configuración de Codex con este comando:

```powershell
notepad (Join-Path $env:USERPROFILE '.codex\\config.toml')
```

4. En la ventana de configuración, ve al final del archivo y pega el bloque copiado. No borres la configuración de otros MCP. Si Windows pregunta si quieres crear el archivo, selecciona **Sí**.

5. Guarda el archivo con **Ctrl + S**, cierra el Bloc de notas y reinicia Codex: ciérralo por completo y vuelve a abrirlo.

Si ya existe un bloque llamado `[mcp_servers.mcp-r-local]`, reemplaza ese bloque por el nuevo. No lo pegues dos veces.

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










