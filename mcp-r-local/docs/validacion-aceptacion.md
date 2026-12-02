# Validación de aceptación del MCP R Local

Este documento es interno para QA y mantenimiento. La guía pública para usuarios está en `../README.md`.

## Regla principal

La aceptación comienza en la revisión publicada en GitHub y sigue el mismo camino que una persona nueva. No se acepta como evidencia únicamente una prueba desde el checkout del desarrollador.

## Preparación desde GitHub

1. Usa una PowerShell nueva.
2. Clona `https://github.com/abcmexico/analisis-de-datos-empresariales-con-ia-nivel-i.git` en una carpeta temporal de Descargas.
3. Entra en `mcp-r-local`.
4. Ejecuta `Instalar.ps1`.
5. Ejecuta `doctor.ps1 -CheckOnly`.
6. Configura Codex y reinícialo.

## Prueba funcional

1. Copia un archivo de prueba a la carpeta privada `entrada`.
2. En una conversación nueva pide:

> Usa exclusivamente `mcp-r-local`. Ejecuta primero `mcp_r_local_health_check` y después `rstudio_health_check`. No uses Rscript, shell ni cálculos manuales para sustituir las herramientas MCP.

3. Comprueba que el diagnóstico distinga instalación, configuración, runtime e integración RStudio.
4. Si RStudio está cerrado, pide `rstudio_start_visible_session`.
5. Si existe una sesión visible u oculta sin puente, la herramienta debe informar el proceso y solicitar confirmación.
6. Después de confirmar, pide de nuevo la herramienta con `confirm=true`. Debe cerrar la sesión autorizada y abrir una sesión administrada.
7. Usa `listar_entradas` e `inspeccionar_csv`.
8. Usa `analizar_rstudio` para un análisis solicitado por el usuario.
9. Comprueba que el código apareció en la consola visible, que `history_verified` sea `true` y que `original_integrity` sea `verified`.
10. Usa `listar_salidas` y `leer_salida`.
11. Comprueba que el hash del original no cambió.

Los análisis no deben ejecutarse primero de forma manual para después reproducirlos mediante el MCP. La shell queda limitada a instalación, diagnóstico y recuperación.

## Actualización y recuperación

1. Pide `mcp_r_local_update_from_github` sin confirmación. Debe explicar la actualización y no modificar nada.
2. Confirma la actualización.
3. Comprueba el respaldo, la etapa informada y la conservación de `entrada`, `salidas`, `R-library` y `runtime`.
4. Comprueba que el diagnóstico posterior sea correcto y que indique reiniciar Codex.
5. Reinicia Codex y repite `mcp_r_local_health_check`.
6. Usa `mcp_r_local_recover` únicamente con confirmación explícita.

## Evidencia mínima

- Repositorio y commit probados.
- Sistema operativo y versiones de Node, npm, R y RStudio.
- Resultado de `doctor.ps1 -CheckOnly`.
- Resultado de `mcp_r_local_health_check` y `rstudio_health_check`.
- Ruta del respaldo.
- Resultado del análisis visible.
- Confirmación de integridad del original.
- Logs y errores encontrados.
