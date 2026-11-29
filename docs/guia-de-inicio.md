# Guía de inicio del usuario

Esta guía acompaña la implementación de **MCP - Análisis de Datos**. La primera fase trabaja con Excel y CSV. La conexión al ERP no forma parte del piloto.

1. **Prepara tu primer caso.** Elige un archivo ficticio o aprobado y una pregunta que puedas comprobar. No compartas archivos reales ni credenciales en GitHub.
2. **Recibe el paquete del piloto.** Si tu consultor ya te entregó el instalador, usa la guía incluida con ese paquete y conserva las protecciones de Windows. Puedes consultar el [archivo de inicio incluido en el ZIP](../piloto/INICIO-0.2.1.txt) y su [CSV ficticio](../piloto/datos.csv), con los valores del 1 al 10 (suma 55 y mediana 5.5). La descarga del instalador no está publicada; la validación del piloto en Windows sigue pendiente.
3. **Comprueba tu instalación.** Abre Codex local en Windows y copia uno a uno los [seis prompts de verificación y validación](prompts-de-validacion.md). La prueba MCP cuenta solo si se ejecuta la herramienta y devuelve el resultado esperado. Dashboard App y Prospectiva App se comprueban por separado.
4. **Prueba con un CSV ficticio.** Guarda [este archivo de ejemplo](../ejemplos/prueba.csv) en la carpeta aprobada para el proyecto. Pide a Codex que invoque `resumen_csv` del MCP sobre la columna `valor`, usando la ubicación relativa al área de datos configurada para el piloto. No sustituyas la llamada con una cuenta en el chat. Debe mostrar **4 filas**, **suma 32** y **mediana 8**.
5. **Prepara los paquetes de Statistics App.** Elige tu caso en [Instalar paquetes de R](instalar-paquetes-statistics-app.md). Aprueba solo los paquetes que falten y comprueba la instalación con el ejemplo de la guía. Después elige un [prompt de trabajo](prompts-de-uso.md) para hacer el análisis.
6. **Si algo falla.** Anota qué paso seguiste y el mensaje exacto, sin incluir datos sensibles. [Pide apoyo a Ernesto MC Flores](../README.md#contacto).

La ejecución local no garantiza que todo permanezca en la computadora. Usa en Codex únicamente datos y resultados autorizados para ese entorno.
