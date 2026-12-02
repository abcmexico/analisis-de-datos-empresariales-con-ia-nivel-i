# Pruebas del MCP R Local

La aceptación debe comenzar en el repositorio publicado en GitHub, no en una
carpeta preparada por desarrollo.

## Pruebas mínimas

1. Clonar desde GitHub en una carpeta temporal fuera de ChatGPT.
2. Ejecutar `Instalar.ps1`.
3. Ejecutar `doctor.ps1 -CheckOnly`.
4. Configurar Codex y reiniciarlo.
5. Invocar `mcp_r_local_health_check`.
6. Invocar `rstudio_health_check`.
7. Si RStudio está cerrado, invocar `rstudio_start_visible_session`.
8. Si existe una sesión visible sin puente, solicitar confirmación y abrir una sesión administrada nueva.
9. Ejecutar `listar_entradas` e `inspeccionar_csv`.
10. Instalar paquetes exclusivamente mediante `instalar_paquetes_r`.
11. Ejecutar `analizar_rstudio` y verificar la consola visible.
12. Usar `listar_salidas` y `leer_salida`.
13. Confirmar que el hash del original no cambió.
14. Probar actualización y recuperación desde GitHub.

Los comandos analíticos no deben ejecutarse manualmente con Rscript o desde una
consola de RStudio para después intentar reproducirlos mediante el MCP. La
instalación y el diagnóstico local son el único bootstrap permitido.
