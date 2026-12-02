# Aceptación interna del MCP R Local

Este documento es para mantenimiento, QA y validación del paquete. No forma parte de la guía normal para usuarios; la guía pública está en `../README.md`.

## Objetivo

Comprobar desde un clon nuevo de GitHub que la instalación, la integración con Codex, la sesión administrada de RStudio, los análisis y la actualización funcionan sin modificar los archivos originales.

## Preparación

1. Clona el repositorio desde GitHub en una carpeta temporal fuera de `ChatGPT\MCP`.
2. Entra en `mcp-r-local` y ejecuta `Instalar.ps1`.
3. Ejecuta `doctor.ps1 -CheckOnly`.
4. Configura Codex con el TOML generado y reinicia Codex.
5. Copia un `datos.csv` de prueba a la carpeta privada `entrada`.

## Aceptación funcional

1. En una conversación nueva, pide:

> Usa exclusivamente `mcp-r-local`. Ejecuta primero `mcp_r_local_health_check` y después `rstudio_health_check`. No uses Rscript, shell ni cálculos manuales para sustituir las herramientas MCP.

2. Si RStudio está cerrado, pide:

> Usa `rstudio_start_visible_session` para abrir una sesión administrada y visible.

3. Si existe una sesión visible o una sesión R oculta sin puente, el agente debe informar los procesos detectados y solicitar confirmación. No debe cerrarlos silenciosamente.
4. Después de confirmar, pide de nuevo `rstudio_start_visible_session` con `confirm=true`. Debe cerrar la sesión detectada y abrir la sesión administrada nueva.
5. Pide al agente:

> Usa `listar_entradas` e `inspeccionar_csv` para revisar el archivo sin modificarlo.

6. Ejecuta un análisis visible:

> Usa `analizar_rstudio` para calcular filas y suma de la primera columna, y escribe el resultado en `output_dir/aceptacion.csv`. Devuelve el resultado completo del MCP.

7. La respuesta debe demostrar `mode: rstudio_visible`, `history_verified: true` y `original_integrity: "verified"`.
8. Usa `listar_salidas` y `leer_salida` para revisar el resultado.
9. Comprueba que el hash del archivo original no cambió.

Los comandos analíticos no deben ejecutarse manualmente con Rscript ni desde una consola de RStudio para después intentar reproducirlos mediante el MCP. La instalación, el diagnóstico y la recuperación son el único bootstrap local permitido.

## Aceptación de actualización y recuperación

1. Pide:

> Usa `mcp_r_local_update_from_github`. Primero informa el respaldo y pide confirmación. No actualices hasta que confirme.

2. Comprueba que sin confirmación no se modifica la instalación.
3. Confirma la actualización y verifica que se cree un respaldo junto a `mcp-r-local`.
4. Comprueba que `entrada`, `salidas`, `R-library` y `runtime` se conservan.
5. Reinicia Codex y ejecuta `mcp_r_local_health_check`.
6. Si es necesario, usa `mcp_r_local_recover` con confirmación explícita y comprueba que la instalación vuelve a la versión respaldada.

## Pruebas técnicas del paquete

Desde `mcp-r-local`:

```powershell
npm install --omit=dev
npm test
.\doctor.ps1 -CheckOnly
```

`npm test` comprueba el contrato estático de las herramientas críticas. La aceptación visible de RStudio debe ejecutarse en Windows con RStudio Desktop instalado.
