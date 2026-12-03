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

1. Comprueba si `mcp_r_local_update_from_github` está registrada y acepta el parámetro `backup_path`. Si no existe o no acepta ese parámetro, trátala como una herramienta antigua: no pidas confirmación para ella y no reinicies Codex para intentar habilitarla.
2. Si el MCP está listo para actualizar, informa la instalación y la ruta exacta del respaldo; espera confirmación; pasa esa misma ruta como `backup_path`.
3. Si la herramienta no está disponible, informa que no se creó respaldo ni se modificaron archivos. Explica que cambiar al método PowerShell requiere una confirmación específica.
4. Desde una PowerShell abierta por la persona, descarga el repositorio oficial a una carpeta temporal y ejecuta el `actualizar.ps1` de esa copia recién descargada. Nunca ejecutes el script dentro de `ChatGPT\\MCP\\mcp-r-local`.
5. Antes de iniciar PowerShell, informa destino y ruta del respaldo, y espera una confirmación explícita para ese método. No sustituyas el actualizador por comandos de copia o `npm`.
6. Comprueba en el estado que `source_commit` sea un SHA de 40 caracteres y que `updater_script_path` apunte al clon temporal, fuera de la instalación.
7. Comprueba que el respaldo exista y que `backup_verified=true`; rutas de archivos/directorios y tamaños deben coincidir, y archivos críticos deben pasar comparación SHA-256.
8. Comprueba que los paquetes R base que enumera `paquetes-base-r.txt` estén instalados en `R-library`. El actualizador instala solo los que faltan. La ausencia de los perfiles opcionales CRAN `mcp/rjags` o `mcptools` no debe bloquear la actualización base.
9. Comprueba que `node --check server.js` y `doctor.ps1 -CheckOnly` terminen con código 0 y aparezcan en el registro persistente. La falta de un paquete base debe marcar el intento como fallido, mantener el respaldo y explicar qué dependencia no pudo prepararse.
10. Si la herramienta MCP responde `started`, no lo trates como finalizado. Consulta `mcp_r_local_update_status` hasta que devuelva `complete=true` o `failed=true`. Si la herramienta de estado no existe, revisa `runtime/update-state.json`, el respaldo y el archivo `log_file` desde PowerShell.
11. Solo acepta éxito con `ok=true`, `stage=mcp_reload_required`, `backup_verified=true`, respaldo existente y registro presente. Si algo falla, conserva respaldo y registro y no repitas automáticamente.
12. Comprueba la detección de RStudio: si `rstudio.exe` o `rsession` estaba abierto, el estado debe indicarlo y recomendar reiniciar RStudio; si estaba cerrado, no debe pedirse ni iniciarse.
13. Si PowerShell se abrió desde una consola de la persona, confirma que el progreso se ve en esa ventana. Si se ejecutó desde una herramienta de shell oculta, declara esa limitación y usa estado, respaldo y registro como evidencia; no digas que se abrió una ventana visible.
14. Al finalizar, recarga únicamente el servidor MCP `mcp-r-local` si Codex ofrece esa opción. Reinicia Codex completo solo si no existe recarga individual. Reinicia RStudio solo si el estado confirma que ya estaba abierto y vas a usar el puente visible.
15. Usa `mcp_r_local_recover` únicamente después de informar qué reemplazará y recibir confirmación explícita.

Una confirmación para el método MCP no autoriza automáticamente PowerShell. Si se cambia de método, solicita confirmación específica para PowerShell.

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
