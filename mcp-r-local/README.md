# MCP R Local

Conecta Codex Desktop con R y RStudio para analizar archivos de forma reproducible.

Puedes pedir análisis descriptivos, hipótesis, regresiones, distribuciones, correlaciones, DOE, gráficas, dashboards y reportes. El agente utiliza las herramientas del MCP y puede instalar paquetes R adicionales cuando los necesite.

## Qué debes saber antes de comenzar

Hay tres piezas:

- **Codex Desktop:** la aplicación donde escribes lo que necesitas.
- **MCP R Local:** el conector que permite a Codex usar R y RStudio.
- **R y RStudio Desktop:** las herramientas que ejecutan y muestran el análisis.

La instalación final queda en:

C:\Users\TU_USUARIO\OneDrive\Documentos\ChatGPT\MCP\mcp-r-local

Si tu OneDrive usa la carpeta en inglés, será:

C:\Users\TU_USUARIO\OneDrive\Documents\ChatGPT\MCP\mcp-r-local

Cada MCP tiene su propia carpeta dentro de ChatGPT\MCP. La carpeta de trabajo donde descargues el repositorio debe estar fuera de ChatGPT\MCP.

El instalador comprueba si falta npm install y lo ejecuta automáticamente. No necesitas instalar las dependencias de Node manualmente.

## Requisitos

- Windows 10 u 11 de 64 bits.
- Codex Desktop.
- Node.js LTS, que incluye node y npm.
- R para Windows.
- RStudio Desktop si quieres ver el código ejecutándose en la consola.
- Internet durante la instalación.
- Git es recomendable. Si no lo tienes, puedes usar el ZIP del repositorio.

No necesitas abrir PowerShell como administrador.

## Instalación nueva desde GitHub

Sigue los pasos en orden. Copia cada bloque completo.

### 1. Abre una PowerShell nueva

Presiona Win + R, escribe powershell y presiona Enter.

Una ventana nueva evita que se utilicen rutas antiguas de otra instalación.

### 2. Crea una carpeta temporal de trabajo

Esta carpeta solo contiene una copia del código descargado. No es la instalación final.

~~~powershell
$ErrorActionPreference = 'Stop'
$descargas = (New-Object -ComObject Shell.Application).Namespace('shell:Downloads').Self.Path
if ([string]::IsNullOrWhiteSpace($descargas)) { $descargas = Join-Path $env:USERPROFILE 'Downloads' }
$marca = Get-Date -Format 'yyyyMMdd-HHmmss'
$fuente = Join-Path $descargas ("mcp-r-local-source-{0}" -f $marca)
New-Item -ItemType Directory -Path $fuente -Force | Out-Null
Set-Location -LiteralPath $fuente
Write-Host "Carpeta de trabajo: $fuente" -ForegroundColor Green
~~~

Debes ver una ruta dentro de Downloads o Descargas.

### 3. Descarga el repositorio oficial

~~~powershell
git clone https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git .\repo
Set-Location -LiteralPath (Join-Path $fuente 'repo\mcp-r-local')
if (-not (Test-Path -LiteralPath '.\Instalar.ps1')) { throw 'No se encontró Instalar.ps1.' }
Write-Host "Paquete encontrado: $((Get-Location).Path)" -ForegroundColor Green
~~~

Si aparece que la carpeta de destino ya existe, no mezcles clones. Cierra esa PowerShell, abre otra y repite el paso 2: el nombre con fecha creará una carpeta nueva.

Si no tienes Git, descarga [el ZIP de la rama main](https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i/archive/refs/heads/main.zip), descomprímelo fuera de ChatGPT\MCP y abre PowerShell dentro de la carpeta mcp-r-local.

### 4. Comprueba Node y R

~~~powershell
node --version
npm --version
Rscript --version
~~~

Si Rscript --version muestra que no se reconoce el comando, no detengas todavía la instalación. Instalar.ps1 busca Rscript.exe en las rutas estándar de R, actualiza el PATH de la sesión y, cuando es posible, el PATH del usuario.

Si R no está instalado, el instalador se detendrá con un mensaje claro. Instala R para Windows, abre una PowerShell nueva y vuelve a ejecutar este paso.

### 5. Ejecuta el instalador

Desde la carpeta mcp-r-local:

~~~powershell
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
~~~

El instalador:

1. Comprueba Node, npm y R.
2. Busca Rscript aunque todavía no esté en el PATH.
3. Crea ChatGPT\MCP\mcp-r-local.
4. Ejecuta npm install para las dependencias del servidor.
5. Crea entrada, salidas, R-library y runtime.
6. Instala los paquetes R base en la biblioteca privada del MCP.
7. Genera codex-mcp-r-local.toml con las rutas correctas.

Si ya existe una instalación, el instalador se detiene y pregunta si deseas crear un respaldo. Escribe exactamente:

~~~text
RESPALDAR
~~~

Solo continúa si quieres reemplazar esa instalación conservando su copia de seguridad. Si no estás seguro, escribe cualquier otra cosa para detener el proceso.

### 6. Conecta el MCP con Codex

El instalador generó un archivo con la configuración correcta. Ábrelo:

~~~powershell
$chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT'
if (-not (Test-Path -LiteralPath $chatgptRoot)) { $chatgptRoot = Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT' }
$instalacion = Join-Path $chatgptRoot 'MCP\mcp-r-local'
notepad (Join-Path $instalacion 'codex-mcp-r-local.toml')
~~~

Copia únicamente el bloque que comienza con [mcp_servers.mcp-r-local].

Ahora abre la configuración local de Codex:

~~~powershell
notepad (Join-Path $env:USERPROFILE '.codex\config.toml')
~~~

Pega el bloque al final, guarda con Ctrl + S y cierra el Bloc de notas.

No borres otros MCP y no pegues dos veces [mcp_servers.mcp-r-local].

### 7. Reinicia Codex y comprueba la instalación

Ejecuta primero el diagnóstico local:

~~~powershell
Set-Location -LiteralPath $instalacion
.\doctor.ps1 -CheckOnly
~~~

Después:

1. Cierra Codex Desktop por completo.
2. Vuelve a abrir Codex.
3. Abre una conversación nueva.
4. Escribe:

~~~text
Usa exclusivamente el servidor MCP llamado mcp-r-local.
Ejecuta mcp_r_local_health_check y dime si la instalación está lista.
~~~

Continúa solo si el diagnóstico es correcto y Codex reconoce el servidor.

### Comprobar versiones de R, RStudio, Quarto y Julia

En una conversación nueva, pide:

~~~text
Usa exclusivamente el servidor MCP mcp-r-local.
Ejecuta r_environment_health_check.
Muestra las versiones instaladas y las versiones estables oficiales de R, RStudio Desktop, Quarto y Julia; indica si hay actualizaciones disponibles.
No instales ni actualices programas.
~~~

La herramienta detecta las versiones instaladas, consulta las fuentes oficiales por Internet y compara las versiones. Solo informa; no instala ni actualiza nada. Si una fuente oficial no responde, mostrará el error para ese producto y marcará el diagnóstico como incompleto.

**No confundas el nombre del servidor con el nombre de la herramienta:**

- Servidor MCP: `mcp-r-local`
- Herramienta: `r_environment_health_check`

No pidas el servidor `r`; ese no es el nombre configurado por este paquete. Para comprobar que instalaste la versión que incluye la herramienta, ejecuta primero `mcp_r_local_health_check`: debe informar `release: 0.7.0`. Si la herramienta no aparece o el health check informa una versión anterior, sigue la sección [Actualizar el MCP desde PowerShell](#actualizar-el-mcp-desde-powershell). No reinicies Codex para hacer aparecer una herramienta que falta y no interpretes su ausencia como “no hay sesiones R”.

## Primera prueba con RStudio visible

Esta prueba confirma que Codex puede usar RStudio mediante el MCP.

### 1. Copia un CSV a entrada

Copia tu archivo CSV a:

ChatGPT\MCP\mcp-r-local\entrada

Para que el ejemplo sea sencillo, nómbralo data.csv. También puedes copiarlo con PowerShell:

~~~powershell
Copy-Item -LiteralPath 'C:\RUTA\DE\TU\archivo.csv' -Destination (Join-Path $instalacion 'entrada\data.csv') -Force
~~~

Sustituye C:\RUTA\DE\TU\archivo.csv por la ruta real de tu archivo.

### 2. Comprueba RStudio

En una conversación nueva pide:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta primero mcp_r_local_health_check y después rstudio_health_check.
No uses Rscript, shell ni cálculos manuales para sustituir las herramientas MCP.
~~~

Si RStudio está cerrado, pide:

~~~text
Usa rstudio_start_visible_session para abrir una sesión administrada y visible.
~~~

Si existe una sesión visible u oculta sin el puente administrado, el MCP no la cerrará silenciosamente. Primero informará qué detectó y pedirá confirmación. Después de revisar el mensaje, confirma que puede cerrar esa sesión y abrir una nueva sesión administrada.

### 3. Revisa y analiza el archivo

~~~text
Usa listar_entradas e inspeccionar_csv para revisar el archivo sin modificarlo.
Después usa analizar_rstudio para calcular filas y la suma de la primera columna, y guarda el resultado en output_dir/aceptacion.csv.
Devuelve el resultado completo del MCP.
~~~

Una ejecución visible correcta debe demostrar:

- mode: rstudio_visible
- history_verified: true
- original_integrity: verified

Durante la aceptación no ejecutes primero el análisis con Rscript, desde una consola manual de RStudio o mediante comandos locales para compararlo después. El análisis debe realizarse mediante las herramientas MCP.

La guía completa está en [Validación de aceptación](docs/validacion-aceptacion.md).

## Paquetes R y libertad de análisis

El instalador prepara una biblioteca privada en R-library. La instalación base incluye paquetes para datos, limpieza, hipótesis, regresiones, distribuciones, correlaciones, DOE, visualización, dashboards, reportes y diagnósticos bayesianos.

Si el agente necesita otro paquete, debe usar la herramienta instalar_paquetes_r. Esto no modifica la biblioteca global de R.

### Capacidad oficial de CRAN: mcp

El paquete [mcp en CRAN](https://cran.r-project.org/web/packages/mcp/index.html) añade regresión bayesiana con múltiples puntos de cambio. Puede modelar cambios en medias, varianzas y autocorrelación, además de ofrecer incertidumbre posterior, intervalos predictivos, pruebas de hipótesis, contrastes y comparación PSIS-LOO.

El paquete mcp no es el servidor mcp-r-local. El servidor proporciona la orquestación, la ejecución visible en RStudio, el control de archivos originales y la validación; CRAN proporciona el método estadístico.

La [documentación oficial de Posit para mcptools](https://posit-dev.github.io/mcptools/) describe sus dos usos: R como servidor MCP, con sesiones interactivas mediante mcp_session(), y R como cliente MCP mediante mcp_tools(). Este contexto se conserva para futuras integraciones R, pero no sustituye el puente visible de RStudio administrado por este MCP.

Para usarlo se necesita JAGS y la interfaz rjags. Por eso esta capacidad se comprueba por separado: la ausencia de JAGS no debe romper la instalación base del MCP.

### Contexto oficial de mcptools

El paquete [mcptools en CRAN](https://cran.r-project.org/web/packages/mcptools/index.html) implementa servidores y clientes del Model Context Protocol escritos en R. Puede ejecutar herramientas dentro de sesiones R interactivas y conectar R con aplicaciones compatibles con MCP.

Este MCP está implementado en Node.js porque necesita administrar RStudio Desktop, sesiones visibles, copias temporales, hashes y respaldos. mcptools es una capacidad de integración adicional, no un sustituto del servidor actual. Se puede instalar si se necesita crear o consumir servidores MCP desde R.

### Preparar las capacidades CRAN avanzadas

Después de instalar y conectar mcp-r-local con Codex:

1. Comprueba el estado sin modificar nada:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_cran_health_check y dime si están disponibles mcp, rjags, JAGS y mcptools.
No instales nada todavía.
~~~

2. Si el resultado indica que falta JAGS, instálalo desde la [fuente oficial de JAGS para Windows](https://sourceforge.net/projects/mcmc-jags/files/JAGS/4.x/Windows/). Reinicia la PowerShell o Codex si Windows no reconoce la nueva instalación.

3. Pide al MCP que prepare el perfil estadístico:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_install_cran_capabilities con profile=mcp.
Primero informa los paquetes, la biblioteca privada y los requisitos. No instales nada hasta que confirme.
~~~

4. Después de revisar la respuesta, confirma:

~~~text
Confirmo la instalación del perfil CRAN mcp en la biblioteca privada del MCP.
~~~

5. Comprueba nuevamente:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_cran_health_check y confirma que el perfil cran_mcp_change_points está listo.
~~~

Para instalar también la integración R de mcptools, usa profile=mcptools. Para ambos perfiles usa profile=all. La herramienta requiere confirmación y nunca modifica los datos originales ni la biblioteca global de R.

La aceptación del perfil mcp debe incluir un modelo de puntos de cambio, su resumen, diagnóstico de convergencia, predicción o intervalo posterior, una gráfica y la verificación de integridad del archivo de entrada.

## Actualizar el MCP desde PowerShell

PowerShell es la forma recomendada de actualizar mcp-r-local. Funciona aunque Codex todavía esté conectado a una versión antigua que no tenga la herramienta de actualización.

### 1. Descarga el actualizador oficial

Abre PowerShell y copia el bloque completo. Descargará una copia nueva del repositorio dentro de Descargas, separada de la instalación:

~~~powershell
$ErrorActionPreference = 'Stop'
$descargas = (New-Object -ComObject Shell.Application).Namespace('shell:Downloads').Self.Path
if ([string]::IsNullOrWhiteSpace($descargas)) { $descargas = Join-Path $env:USERPROFILE 'Downloads' }
$marca = Get-Date -Format 'yyyyMMdd-HHmmss'
$fuente = Join-Path $descargas ("mcp-r-local-update-{0}" -f $marca)
New-Item -ItemType Directory -Path $fuente -Force | Out-Null
Set-Location -LiteralPath $fuente
git clone --depth 1 https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git .\repo
$actualizador = Join-Path $fuente 'repo\mcp-r-local\actualizar.ps1'
if (-not (Test-Path -LiteralPath $actualizador)) { throw 'No se encontró el actualizador de GitHub.' }
~~~

Si no tienes Git, descarga el ZIP de [la rama main](https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i/archive/refs/heads/main.zip), descomprímelo fuera de ChatGPT\MCP y define $actualizador con la ruta a mcp-r-local\actualizar.ps1.


IMPORTANTE: ejecuta el actualizar.ps1 de esta copia recién descargada, ubicada en Downloads dentro de repo\mcp-r-local. No ejecutes ChatGPT\MCP\mcp-r-local\actualizar.ps1: puede ser antiguo y la versión actual lo rechaza.
### 2. Indica la instalación que quieres actualizar

Normalmente estará en una de estas carpetas:

~~~powershell
$opciones = @(
  (Join-Path $env:USERPROFILE 'OneDrive\Documentos\ChatGPT\MCP\mcp-r-local'),
  (Join-Path $env:USERPROFILE 'OneDrive\Documents\ChatGPT\MCP\mcp-r-local'),
  (Join-Path $env:USERPROFILE 'Documents\ChatGPT\MCP\mcp-r-local')
)
$instalacion = $opciones | Where-Object { Test-Path -LiteralPath (Join-Path $_ 'server.js') } | Select-Object -First 1
if (-not $instalacion) { throw 'No se encontró la instalación. Comprueba su ubicación antes de continuar.' }
Write-Host "Instalación detectada: $instalacion" -ForegroundColor Yellow
~~~

Comprueba que la ruta mostrada sea la instalación que quieres actualizar.

### 3. Revisa el respaldo y confirma

Ejecuta:

~~~powershell
& $actualizador -RepositoryUrl 'https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git' -TargetRoot $instalacion
~~~

Ejecuta el comando en la ventana de PowerShell que abriste. El actualizador mostrará el repositorio, la instalación y la ruta del respaldo. Comprueba esas rutas y escribe ACTUALIZAR cuando lo solicite. Si cancelas, no actualizará los archivos.

Usa siempre el actualizar.ps1 de la copia recién descargada; nunca el de la instalación destino. El script comprueba que coincide por SHA-256 con la revisión descargada, registra el commit, verifica el respaldo, conserva entrada, salidas, R-library y runtime, instala dependencias Node y los paquetes R base faltantes, ejecuta node --check y doctor.ps1 -CheckOnly, y guarda un registro en runtime. Los perfiles CRAN opcionales mcp/rjags y mcptools se diagnostican por separado y no bloquean la actualización base.

Si la actualización se inicia desde el MCP, Codex solicita una ventana de PowerShell visible. Si no la ves, no asumas que terminó o falló: comprueba el estado y el registro como se indica en el paso 4.

### 4. Comprueba el resultado y carga la versión nueva

Espera a que PowerShell termine. En la misma ventana, comprueba el estado y las pruebas con este bloque:

~~~powershell
$estado = Get-Content -LiteralPath (Join-Path $instalacion 'runtime\update-state.json') -Raw | ConvertFrom-Json
$estado | Format-List stage, ok, source_commit, updater_script_path, backup_root, backup_verified, backup_file_count, backup_total_bytes, rstudio_was_running, rstudio_pids, log_file, powershell_pid
if ($estado.source_commit.Length -ne 40 -or $estado.source_commit -match '[^0-9a-f]') { throw 'No se verificó el commit fuente de GitHub.' }
if ($estado.updater_script_path.StartsWith($instalacion, [StringComparison]::OrdinalIgnoreCase)) { throw 'Se ejecutó el actualizador de la instalación antigua; no aceptes el resultado.' }
if ($estado.stage -ne 'mcp_reload_required' -or -not $estado.ok -or -not $estado.backup_verified -or $estado.backup_file_count -le 0) {
  throw 'La actualización no quedó verificada. Conserva el respaldo y el registro; no la repitas.'
}
if (-not (Test-Path -LiteralPath $estado.backup_root -PathType Container)) {
  throw 'No se encuentra el respaldo informado.'
}
if (-not (Test-Path -LiteralPath $estado.log_file -PathType Leaf)) {
  throw 'No se encuentra el registro de la actualización.'
}
Write-Host 'Actualización, respaldo y registro verificados.' -ForegroundColor Green
~~~

El mensaje de éxito solo es válido si se cumplen todas esas comprobaciones. Si algo falla, conserva PowerShell, el respaldo y `log_file`; no repitas la actualización hasta revisar el error.

Después de una actualización correcta:

1. Recarga o reinicia únicamente el servidor MCP `mcp-r-local` desde Codex, si tu versión de Codex ofrece esa opción. No cierres toda la aplicación como primer paso.
2. El actualizador comprueba si RStudio o `rsession` siguen abiertos y lo indica en el resultado y en `runtime/update-state.json`. Reinicia RStudio solo si el mensaje dice que estaba abierto; si estaba cerrado, no lo abras ni lo reinicies.
3. En una conversación nueva pide:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_health_check y mcp_r_local_cran_health_check.
Confirma la versión cargada y el estado de las capacidades CRAN.
~~~

Conserva el respaldo hasta comprobar que el MCP funciona.

### Actualización iniciada desde Codex

Antes de pedir confirmación, el agente debe comprobar si la herramienta `mcp_r_local_update_from_github` aparece en la lista de herramientas de esta sesión.

- **Si está disponible y acepta `backup_path`:** informa la instalación y la ruta exacta del respaldo; espera la confirmación; después invoca la herramienta pasando esa misma ruta como `backup_path`. Una herramienta antigua que no acepta `backup_path` se considera no disponible para una actualización segura; usa el procedimiento PowerShell recién descargado. La respuesta inicial solo significa “iniciada”. Si existe `mcp_r_local_update_status`, consúltala hasta que devuelva `complete: true` o `failed: true`; si no, informa que revisarás `runtime/update-state.json`, el respaldo y el registro desde PowerShell, sin declarar éxito antes de verificarlos. No declares éxito basándote solo en “started”.
- **Si no está disponible:** no pidas confirmación para esa herramienta, no afirmes que actualizaste y no recomiendes reiniciar Codex para hacerla aparecer. Informa que no se creó respaldo ni se modificaron archivos y ofrece el procedimiento oficial anterior. Para ejecutarlo, informa destino y respaldo y solicita confirmación específica. Usa `actualizar.ps1`; no improvises comandos de copia.
- La confirmación para el actualizador MCP no autoriza por sí misma ejecutar PowerShell. Si se cambia de método, informa la acción y el respaldo de PowerShell y solicita confirmación para ese método antes de iniciarlo.
- Después de actualizar correctamente desde PowerShell, recarga únicamente el servidor MCP `mcp-r-local` si Codex ofrece esa opción. Reinicia Codex completo solo si no puedes recargar el servidor por separado. Reinicia RStudio únicamente si el actualizador informó que estaba abierto; si lo detectó cerrado, no hace falta reiniciarlo.

Puedes usar este prompt para que el agente siga ese orden:

~~~text
Usa exclusivamente el servidor MCP mcp-r-local, instalado en ChatGPT\\MCP\\mcp-r-local.

Primero comprueba si mcp_r_local_update_from_github está disponible en esta sesión y acepta el parámetro backup_path.
Si está disponible y acepta backup_path, informa la instalación y la ruta exacta del respaldo, espera mi confirmación y después ejecútalo con el repositorio:
https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git
Pasa la ruta exacta informada como backup_path. Después consulta mcp_r_local_update_status hasta que devuelva complete=true o failed=true. Si esa herramienta no está disponible en la versión instalada, comprueba el estado y el registro desde PowerShell. La respuesta “started” no demuestra que terminó.

Si no está disponible, no reinicies Codex ni afirmes que actualizaste algo. Indica que no se creó respaldo ni se modificaron archivos y muestra el procedimiento oficial por PowerShell. Antes de ejecutar PowerShell, informa la instalación y el respaldo que creará y solicita una confirmación específica para ese método. Descarga una copia nueva del repositorio y ejecuta el actualizar.ps1 de esa copia; nunca uses el script dentro de la instalación. No sustituyas el flujo por comandos manuales de copia o npm. Si PowerShell se inicia desde una consola abierta por mí, el progreso debe verse en esa consola. Si se ejecuta mediante una herramienta de shell que no muestra una ventana, dilo con claridad y valida runtime/update-state.json, el respaldo y el registro antes de declarar éxito.
~~~

## Recuperar una versión anterior

Si una actualización presenta problemas, conserva el respaldo. En Codex pide:

~~~text
Usa exclusivamente el servidor MCP llamado mcp-r-local.
Ejecuta mcp_r_local_recover con el respaldo creado durante la última actualización.
Primero informa qué reemplazarás y solicita mi confirmación. No recuperes nada todavía.
~~~

Revisa la ruta y responde:

~~~text
Confirmo la recuperación.
~~~

Al terminar, recarga únicamente el servidor MCP `mcp-r-local` si Codex ofrece esa opción. Reinicia Codex completo solo si no puedes recargar ese servidor por separado. Reinicia RStudio únicamente si estaba abierto durante la recuperación y vas a usar el puente visible. No borres el respaldo hasta validar la recuperación.

## Solución de problemas

- **Rscript no se reconoce:** es normal que la comprobación previa falle si R no está en el PATH. Ejecuta Instalar.ps1; busca R en las rutas estándar y usa la ruta encontrada en la configuración. Si tampoco encuentra R, instala R para Windows, abre una PowerShell nueva y repite.
- **npm no se reconoce:** instala Node.js LTS, abre una PowerShell nueva y repite la instalación.
- **git clone dice que la carpeta ya existe:** no mezcles clones ni uses una carpeta de trabajo anterior. Repite el paso 2 para crear una carpeta con fecha.
- **Codex no muestra el MCP:** revisa %USERPROFILE%\.codex\config.toml, conserva un solo bloque [mcp_servers.mcp-r-local] y reinicia Codex.
- **La herramienta de actualización no aparece o no acepta `backup_path`:** no reinicies Codex para intentar hacer aparecer la herramienta. Usa el procedimiento PowerShell con una copia recién descargada; recarga el servidor MCP únicamente después de completar y verificar la actualización.
- **RStudio está abierto sin puente:** ejecuta primero rstudio_health_check. Si el MCP solicita confirmación, guarda tu trabajo y confirma solo después de revisar el proceso detectado.
- **La actualización informa failed:** no repitas automáticamente. Conserva el respaldo y revisa runtime/update-state.json y el mensaje completo.
- **Un análisis visible vence el tiempo:** no lo repitas automáticamente. Revisa la carpeta de salida y el log indicado por el MCP.
- **La fuente está dentro de ChatGPT\MCP:** detente. Usa Downloads u otra carpeta temporal fuera de la instalación.

## Seguridad

- Los archivos originales permanecen en entrada y se verifican antes y después del análisis.
- Los análisis trabajan sobre copias temporales.
- Los resultados se escriben en salidas.
- La biblioteca de paquetes es privada para este MCP.
- Cerrar sesiones de RStudio, actualizar archivos y recuperar respaldos requiere confirmación.
- No incluyas credenciales, datos personales ni información confidencial en GitHub.
