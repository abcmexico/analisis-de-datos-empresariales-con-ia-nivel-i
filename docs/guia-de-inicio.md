# Guía de inicio del usuario

Esta guía acompaña la implementación de **Análisis de datos empresariales con Inteligencia Artificial**. Convierte datos empresariales en preguntas, análisis y visualizaciones reproducibles para apoyar decisiones. La primera fase trabaja con Excel y CSV. La conexión al ERP no forma parte del piloto.

1. **Prepara tu primer caso.** Elige un archivo ficticio o aprobado y una pregunta que puedas comprobar. No compartas archivos reales ni credenciales en GitHub.
2. **Instala el paquete del piloto.** Descarga y sigue la [guía de instalación de MCP R Local](../mcp-r-local/README.md). El instalador comprueba Node.js, npm y Rscript, prepara las dependencias y genera la configuración para Codex. Conserva las protecciones de Windows y utiliza solo archivos autorizados.
3. **Comprueba tu instalación.** Abre Codex local en Windows y copia uno a uno los [seis prompts de verificación y validación](prompts-de-validacion.md). La prueba MCP cuenta solo si se ejecuta la herramienta y devuelve el resultado esperado. Dashboard App y Prospectiva App se comprueban por separado.
4. **Prueba con un CSV ficticio.** Abre [`prueba.csv`](../ejemplos/prueba.csv) y pulsa **Download raw file** para descargarlo. Guarda una copia con el nombre `datos.csv` en la carpeta de entrada que quedó configurada al instalar el MCP, no en la carpeta del proyecto. No cambies el encabezado `valor`. Si ya existe un `datos.csv` en esa carpeta, no lo sobrescribas: pide a tu consultor que te ayude a preparar la prueba.

   **Prompt para Codex:** «Invoca `resumen_csv` del servidor `mcp-r-local` sin argumentos. Muéstrame el número de filas, la suma y la mediana que devolvió la herramienta. Si no puedes invocarla, dime qué error aparece. No sustituyas la llamada con un cálculo en el chat».

   **Resultado esperado con este ejemplo:** 4 filas, suma 32 y mediana 8. Si ves 10 filas, suma 55 y mediana 5.5, comprueba si se leyó el CSV incluido en el ZIP en lugar de esta muestra.


5. **Prepara los paquetes de Statistics App.** Elige tu caso en [Instalar paquetes de R](instalar-paquetes-statistics-app.md). Aprueba solo los paquetes que falten y comprueba la instalación con el ejemplo de la guía. Después elige un [prompt de trabajo](prompts-de-uso.md) para hacer el análisis.
6. **Si algo falla.** Anota qué paso seguiste y el mensaje exacto, sin incluir datos sensibles. [Pide apoyo a Ernesto MC Flores](../README.md#contacto).

La ejecución local no garantiza que todo permanezca en la computadora. Usa en Codex únicamente datos y resultados autorizados para ese entorno.
