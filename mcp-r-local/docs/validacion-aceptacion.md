# Validación de aceptación del MCP R Local

Este documento es interno para QA y mantenimiento. La guía pública para usuarios está en [README.md](../README.md).

## Regla principal

La aceptación comienza en la revisión publicada en GitHub y sigue el mismo camino que una persona nueva. No se acepta como evidencia únicamente una prueba desde el checkout del desarrollador.

## Preparación desde GitHub

1. Usa una PowerShell nueva.
2. Clona el repositorio en una carpeta temporal de Descargas.
3. Entra en mcp-r-local.
4. Ejecuta Instalar.ps1.
5. Ejecuta doctor.ps1 -CheckOnly.
6. Configura Codex y reinícialo.
7. Conserva el clon temporal fuera de ChatGPT\MCP y no lo uses como instalación final.

## Prueba funcional de instalación y RStudio

1. Copia un archivo CSV de prueba a la carpeta privada entrada.
2. En una conversación nueva pide:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta primero mcp_r_local_health_check y después rstudio_health_check.
No uses Rscript, shell ni cálculos manuales para sustituir las herramientas MCP.
~~~

3. Comprueba que el diagnóstico distinga instalación, configuración, runtime, capacidades CRAN e integración RStudio.
4. Si RStudio está cerrado, pide rstudio_start_visible_session.
5. Si existe una sesión visible u oculta sin puente, la herramienta debe informar el proceso y solicitar confirmación.
6. Después de confirmar, pide de nuevo la herramienta con confirm=true. Debe cerrar la sesión autorizada y abrir una sesión administrada.
7. Usa listar_entradas e inspeccionar_csv.
8. Usa analizar_rstudio para un análisis solicitado por el usuario.
9. Comprueba que el código apareció en la consola visible, que history_verified sea true y que original_integrity sea verified.
10. Usa listar_salidas y leer_salida.
11. Comprueba que el hash del original no cambió.

Los análisis no deben ejecutarse primero de forma manual para después reproducirlos mediante el MCP. La shell queda limitada a instalación, diagnóstico y recuperación.

## Prueba de capacidades CRAN

### Diagnóstico sin cambios

Pide:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_cran_health_check y devuelve el resultado completo.
No instales paquetes todavía.
~~~

Debe reportar dos perfiles:

- cran_mcp_change_points: paquete mcp, rjags, dependencias bayesianas y JAGS.
- cran_mcptools: paquete mcptools para servidores y clientes MCP escritos en R.

### Preparación con confirmación

1. Si falta JAGS, el diagnóstico debe indicar la URL oficial y no intentar instalar rjags.
2. Pide al agente:

~~~text
Usa exclusivamente mcp-r-local.
Ejecuta mcp_r_local_install_cran_capabilities con profile=mcp.
Primero informa los paquetes, la biblioteca privada y los requisitos. No instales nada hasta que confirme.
~~~

3. Comprueba que la primera respuesta tenga requires_confirmation=true y no instale paquetes.
4. Confirma explícitamente.
5. Comprueba que la instalación use la biblioteca privada R-library.
6. Ejecuta de nuevo mcp_r_local_cran_health_check y confirma que cran_mcp_change_points.ready sea true.

### Análisis visible de puntos de cambio

Con un CSV de prueba que tenga una variable de respuesta y una variable ordenada de tiempo, pide al agente que:

1. Use analizar_rstudio.
2. Verifique primero que el perfil CRAN mcp está listo.
3. Ejecute un modelo de múltiples segmentos con mcp.
4. Genere resumen, diagnósticos de convergencia, intervalos posteriores, predicciones y una gráfica.
5. Escriba todos los resultados únicamente en output_dir.
6. Devuelva mode=rstudio_visible, history_verified=true y original_integrity=verified.

El código de análisis no debe usar rutas absolutas ni operaciones de archivos, sistema o instalación de paquetes. La herramienta debe enviar el código a la consola visible de RStudio y verificarlo en el historial.

Para mcptools, la aceptación mínima es instalar el perfil con confirmación y demostrar que cran_mcptools.ready sea true. No es necesario usar mcptools para los análisis estadísticos de mcp-r-local, porque el servidor principal está implementado en Node.js.

## Actualización y recuperación

1. Antes de pedir confirmación, comprueba si mcp_r_local_update_from_github está registrada en la sesión.
2. Si está disponible, presenta destino y ruta exacta del respaldo; espera la confirmación y pasa esa misma ruta como backup_path.
3. Si no está disponible, no pidas confirmación para esa herramienta ni sugieras reiniciar Codex. Informa que no hubo cambios y muestra el procedimiento PowerShell del README.
4. El procedimiento PowerShell debe descargar el repositorio actual en una carpeta temporal y ejecutar el actualizar.ps1 de esa copia. Nunca debe ejecutar el script dentro de ChatGPT\MCP\mcp-r-local.
5. Para cambiar a PowerShell, informa instalación y respaldo y pide confirmación específica para iniciar ese método.
6. Comprueba que el script ejecutado coincida por SHA-256 con el script descargado de GitHub y que el commit fuente quede registrado.
7. Comprueba que el respaldo exista y que `backup_verified=true`; rutas de archivos/directorios y tamaños deben coincidir, y archivos críticos deben pasar comparación SHA-256.
8. Comprueba que falten cero paquetes R base de paquetes-base-r.txt tras instalar solo los faltantes en R-library. La falta de mcp/rjags o mcptools se reporta por separado y no bloquea la actualización base.
9. Comprueba que `node --check server.js` y `doctor.ps1 -CheckOnly` terminen con código 0 y aparezcan en el registro persistente.
10. Si la herramienta MCP responde `started`, no lo trates como finalizado. Consulta `mcp_r_local_update_status` hasta que `complete=true` o `failed=true`. En modo PowerShell, revisa directamente `runtime/update-state.json` y el archivo `log_file`.
9. Solo acepta éxito con `ok=true`, `stage=mcp_reload_required`, respaldo existente y verificado, y registro presente. Ante cualquier otro estado, conserva archivos y no repitas la actualización.
10. Comprueba la detección condicional de RStudio: si `rstudio.exe` o `rsession` estaba abierto, se pide reiniciarlo; si estaba cerrado, no debe pedirse ni iniciarse.
11. Si la actualización se ejecuta desde una PowerShell abierta por el usuario, confirma que el progreso se ve en esa ventana. Si se lanza desde el MCP y no aparece ventana, no afirmes que fue visible; usa el estado y el registro para comprobar el proceso.
12. Recarga únicamente el servidor MCP `mcp-r-local` si Codex ofrece esa opción. Reinicia Codex completo solo si no existe recarga individual. Después ejecuta los health checks. Usa `mcp_r_local_recover` únicamente con confirmación explícita.

Una confirmación para el método MCP no autoriza automáticamente el método PowerShell. Si se requiere cambiar de método, solicita confirmación específica para la acción PowerShell.

## Evidencia mínima

- Repositorio, rama y commit probados.
- Sistema operativo y versiones de Node, npm, R, RStudio y JAGS cuando aplique.
- Resultado de doctor.ps1 -CheckOnly.
- Resultado de mcp_r_local_health_check y rstudio_health_check.
- Resultado de mcp_r_local_cran_health_check.
- Evidencia de confirmación antes de instalar perfiles.
- Ruta del respaldo.
- Resultado del análisis visible.
- Diagnósticos y gráfica del modelo de puntos de cambio.
- Confirmación de integridad del original.
- Logs y errores encontrados.
