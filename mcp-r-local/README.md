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

## Instalación

1. Descarga o clona esta carpeta completa. No ejecutes el servidor desde GitHub; descarga el paquete o usa una copia local.
2. Abre PowerShell en la carpeta `mcp-r-local`.
3. Si Windows bloquea el archivo, consulta a TI antes de cambiar las protecciones.
4. Ejecuta:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\Instalar.ps1
```

5. El instalador comprobará Node.js, npm y Rscript, instalará las dependencias y creará la carpeta privada:

`C:\Users\TU_USUARIO\mcp-r-local\entrada`

6. Copia la sección generada en `codex-mcp-r-local.toml` a la configuración local de Codex. No reemplaces otras configuraciones MCP existentes.
7. Reinicia Codex.

## Verificación

1. Descarga el archivo de prueba `datos.csv` desde el repositorio y guárdalo como:

`C:\Users\TU_USUARIO\mcp-r-local\entrada\data.csv`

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
