# Seis prompts de verificación y validación en Windows

**Guía para usuarios del piloto · Análisis de datos empresariales con Inteligencia Artificial**

Usa una conversación de **Codex local en Windows**. Copia un prompt a la vez. Usa únicamente una carpeta de pruebas y datos ficticios o aprobados. Los prompts no instalan nada por su cuenta, no cambian la configuración de otros MCP y no publican archivos. Si falta algo, pide el paso exacto para instalarlo o corregirlo y conserva el mensaje de error. El piloto comienza con Excel y CSV; la conexión al ERP por API queda para otra fase.

## 1. Statistics App: verificar la instalación

> Verifica si RStudio Desktop está instalado en este Windows. Busca una entrada de aplicación instalada o un ejecutable existente en una ubicación de instalación; no supongas que falta solo porque no está en PATH. Informa la evidencia y la versión si puedes comprobarla. Por separado, confirma que puedes ejecutar R desde esta sesión de Codex mediante `Rscript --version` o el ejecutable aprobado por el consultor. Distingue entre “instalado”, “Codex puede ejecutarlo” y “no pude comprobarlo”. No instales ni cambies nada.

## 2. Dashboard App: verificar la instalación

> Desde Codex local, localiza Quarto y ejecuta `quarto --version`. Si el comando no se encuentra, comprueba si el programa está instalado pero no se puede invocar desde esta sesión. Dame versión y evidencia, o el error exacto. No instales ni edites PATH.

## 3. Prospectiva App: verificar la instalación

> Desde Codex local, localiza Julia y ejecuta `julia --version`. Si no aparece desde esta sesión, comprueba si hay una instalación registrada o un ejecutable en la carpeta aprobada. Indica qué encontraste y si se pudo ejecutar; no confundas “no encontrado en PATH” con “no instalado”. No instales paquetes ni cambies configuración.

## 4. MCP: validar la instalación y una llamada real

> En esta sesión nueva de Codex, invoca la herramienta `prueba_r` del servidor `mcp-r-local`. No sustituyas la llamada por PowerShell ni por un cálculo escrito. Muestra la llamada de herramienta y el resultado real. El criterio es suma **55** y mediana **5.5**. Si no puedes llamar a la herramienta o el resultado no coincide, marca la prueba como fallida e indica el error exacto sin exponer datos privados. Repetiré esta prueba después de reiniciar Windows.

## 5. Dashboard App: validar que genera un resultado

> En una carpeta desechable dentro del proyecto, crea un `.qmd` mínimo sin código ni dependencias nuevas, con el título “Prueba Dashboard” y una tabla ficticia con 2, 5 y 11 unidades. Ejecuta `quarto render prueba-dashboard.qmd --to html` desde esa carpeta. Comprueba que se creó el HTML local y que incluye el título y los tres valores. Dime dónde abrirlo y si terminó correctamente. No publiques ni reemplaces archivos existentes. Esta prueba valida el render básico, no un motor de cálculo ni un dashboard interactivo.

## 6. Prospectiva App: validar que ejecuta el cálculo

> Crea un script nuevo `prueba-prospectiva.jl` en la carpeta de prueba. Usa Julia sin paquetes externos para calcular 100 unidades a $20 y a $22. Ejecuta realmente el script desde Codex local con `julia --startup-file=no prueba-prospectiva.jl`. Muestra la salida: base **2,000**, alternativo **2,200** y diferencia **200**. No simules el resultado. Si no corre, comparte el error y no instales nada.

Si una prueba falla, comparte el mensaje exacto con tu consultor, sin incluir contraseñas, rutas personales ni archivos del cliente. Estas instrucciones no certifican la instalación en tu equipo.
