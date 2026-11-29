# Statistics App: prompts para elegir e instalar paquetes de R

**Usa esta guía antes de pedir el análisis.** Los paquetes se instalan en R, dentro del proyecto. No son módulos de RStudio ni se agregan al instalador del MCP.

**Más casos:** [22 ejercicios con prompts y resultados visuales](casos-practicos-statistics-app.md) · [Guía para principiantes](guia-principiantes-statistics-app.md).

## Encuentra tu caso por área

| Si trabajas en… | Busca estos casos |
| --- | --- |
| Producción y planeación | [02. Reportes de producción por turno](#caso-02) · [15. Planeación de producción: maximizar margen](#caso-15) · [16. Planeación de producción: minimizar costo](#caso-16) · [17. Investigación de operaciones: programación por metas](#caso-17) · [18. Ingeniería industrial: balanceo y tiempos estándar](#caso-18) |
| Ingeniería industrial, procesos y proyectos | [18. Ingeniería industrial: balanceo y tiempos estándar](#caso-18) · [21. Logística y operaciones: simulación de colas](#caso-21) · [22. Six Sigma: DMAIC, Pareto y capacidad](#caso-22) · [23. Metrología: análisis del sistema de medición (MSA)](#caso-23) · [24. Procesos: flujos, tiempos y cuellos de botella](#caso-24) · [29. Ingeniería de producto: DOE y comparación de tratamientos](#caso-29) · [32. Proyectos e ingeniería: dependencias y ruta crítica](#caso-32) |
| Logística, almacén y cadena de suministro | [09. Inventarios, rotación y quiebres](#caso-09) · [10. Demanda y pronósticos](#caso-10) · [19. Logística: transporte y asignación de embarques](#caso-19) · [20. Logística: redes, rutas y distancias](#caso-20) · [21. Logística y operaciones: simulación de colas](#caso-21) |
| Calidad y mejora continua | [05. Distribuciones: Normal, Poisson y otras](#caso-05) · [06. Pruebas de hipótesis y tamaño del efecto](#caso-06) · [08. Calidad: unidades defectuosas, defectos y datos discretos](#caso-08) · [22. Six Sigma: DMAIC, Pareto y capacidad](#caso-22) · [23. Metrología: análisis del sistema de medición (MSA)](#caso-23) · [28. Datos categóricos e hipótesis de independencia](#caso-28) · [29. Ingeniería de producto: DOE y comparación de tratamientos](#caso-29) |
| Mantenimiento y confiabilidad | [11. Mantenimiento, confiabilidad y vida útil](#caso-11) · [05. Distribuciones: Normal, Poisson y otras](#caso-05) · [21. Logística y operaciones: simulación de colas](#caso-21) |
| Comercial, atención y sucursales | [01. Compras de clientes en sucursales](#caso-01) · [10. Demanda y pronósticos](#caso-10) · [26. Logit: probabilidad de defecto, atraso o devolución](#caso-26) · [31. Servicio al cliente y áreas administrativas: SLA](#caso-31) |
| Compras, finanzas y administración | [03. Auditorías de compras](#caso-03) · [07. Finanzas: gastos, costos, ingresos y margen](#caso-07) · [30. Compras y proveedores: costo total, servicio y riesgo](#caso-30) · [31. Servicio al cliente y áreas administrativas: SLA](#caso-31) · [33. Recursos humanos: capacidad, formación y horas](#caso-33) · [35. Finanzas y escenarios: sensibilidad y Monte Carlo](#caso-35) |
| Seguridad y medio ambiente | [34. Seguridad y medio ambiente: tasas e indicadores](#caso-34) · [08. Calidad: unidades defectuosas, defectos y datos discretos](#caso-08) · [27. Bayes: actualizar la tasa de defecto o devolución](#caso-27) |
| Datos y tecnología | [12. Grandes volúmenes y consultas locales](#caso-12) · [14. Estadística descriptiva y exploratoria](#caso-14) · [25. Modelos predictivos: regresión continua](#caso-25) · [26. Logit: probabilidad de defecto, atraso o devolución](#caso-26) · [27. Bayes: actualizar la tasa de defecto o devolución](#caso-27) |
| Cualquier área: visualización o primera revisión | [04. Gráficas: tipos, fuentes, paletas y formatos](#caso-04) · [14. Estadística descriptiva y exploratoria](#caso-14) · [05. Distribuciones: Normal, Poisson y otras](#caso-05) · [06. Pruebas de hipótesis y tamaño del efecto](#caso-06) |

Usa `Ctrl+F` con el número de caso o la palabra de tu problema. Para un caso nuevo, usa el prompt **Si aún no sabes cuál elegir** al final.

## Cómo usar los prompts

1. Abre tu proyecto en Codex local para Windows. En cada caso elige y copia **un solo prompt**: A (base) o B (base y opcionales).
2. Cambia `[ruta]` por la carpeta del proyecto. Codex revisará lo que ya tienes y te mostrará qué agregará. Confirma el plan de la opción que elegiste.
3. La instalación termina cuando el ejemplo se ejecuta y el resultado coincide. Si un paquete adicional no es compatible con tu R, debe quedar como bloqueado, no como instalado.

### Prompt común: instalar y comprobar sin afectar otros proyectos

> Estoy en Windows y uso Statistics App. Trabaja desde Codex local, en este proyecto: [ruta]. Identifica el R que realmente ejecuta Codex y muestra su versión y biblioteca activa. Si también uso RStudio, confirma que abre el mismo proyecto y usa la biblioteca correcta. Utiliza el entorno `renv` del proyecto si existe; si no existe, dime cómo inicializarlo de forma aislada y solicita mi autorización antes de hacerlo. No toques la biblioteca global ni el entorno instalado del MCP. Consulta la disponibilidad para mi versión de R en CRAN o en el espejo aprobado y prefiere binarios compatibles con Windows. Reutiliza lo que ya funcione. Instala los paquetes faltantes de la opción elegida y sus dependencias obligatorias solo después de mostrar el plan y recibir mi “sí”. Si falta un binario, se requiere Rtools, hay un conflicto de versión o falta acceso a la red, detente y explícame qué autorizar; no cambies de fuente ni actualices R por tu cuenta. Desde una sesión nueva del mismo proyecto, verifica la carga y versión de cada paquete pedido, corre la prueba ficticia indicada y guarda un script de prueba. Si el entorno usa `renv`, registra las dependencias verificadas en `renv.lock` sin actualizar paquetes ajenos al caso. Devuelve una tabla con paquete, versión, instalado/reutilizado/bloqueado, evidencia de la prueba y siguiente paso. No uses datos reales, no toques archivos originales y no inventes pruebas ejecutadas.

## Casos de uso

<a name="caso-01"></a>

### 01. Compras de clientes en sucursales

**Paquetes base:** `readxl` (Excel), `readr` (CSV), `dplyr` (agrupar tickets) y `lubridate` (fechas). Instala solo el lector del formato elegido.  
**Opcionales:** `arules` para canastas con dos o más artículos por ticket. Comprueba compatibilidad con la versión de R antes de agregarlo.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `readxl` (Excel), `readr` (CSV), `dplyr` (agrupar tickets) y `lubridate` (fechas). Instala solo el lector del formato elegido. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Quiero analizar compras de clientes por sucursal. Prepara los paquetes base indicados arriba para [Excel o CSV]. Crea un ejemplo con dos tickets: el primero tiene partidas de $50 y $30; el segundo, una de $20. Carga el archivo, agrupa primero por ticket y valida ventas de $100, dos tickets y ticket promedio de $50. Si elijo canastas, prueba que se cuenta la presencia de cada producto por ticket, no cada renglón repetido.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `readxl` (Excel), `readr` (CSV), `dplyr` (agrupar tickets) y `lubridate` (fechas). Instala solo el lector del formato elegido. **Opcionales:** `arules` para canastas con dos o más artículos por ticket. Comprueba compatibilidad con la versión de R antes de agregarlo. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Quiero analizar compras de clientes por sucursal. Prepara los paquetes de este plan indicados arriba para [Excel o CSV]. Crea un ejemplo con dos tickets: el primero tiene partidas de $50 y $30; el segundo, una de $20. Carga el archivo, agrupa primero por ticket y valida ventas de $100, dos tickets y ticket promedio de $50. Si elijo canastas, prueba que se cuenta la presencia de cada producto por ticket, no cada renglón repetido.

<a name="caso-02"></a>

### 02. Reportes de producción por turno

**Paquetes base:** `dplyr`, `tidyr`, `ggplot2` y un lector según el archivo: `readxl` o `readr`.  
**Opcionales:** `writexl` para entregar Excel; `lubridate` si hay turnos que cruzan medianoche; `knitr` si luego se renderizan tablas desde Dashboard App.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `dplyr`, `tidyr`, `ggplot2` y un lector según el archivo: `readxl` o `readr`. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara los paquetes base para mis reportes de producción en [Excel o CSV]. Con datos ficticios de dos turnos (100 y 200 piezas producidas, 90 y 190 buenas), genera tabla por turno y una gráfica. Comprueba 300 producidas, 280 buenas y 93.33% de calidad global, sin promediar los porcentajes de los turnos. Si pido OEE, confirma antes los datos de tiempo y ciclo ideal.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `dplyr`, `tidyr`, `ggplot2` y un lector según el archivo: `readxl` o `readr`. **Opcionales:** `writexl` para entregar Excel; `lubridate` si hay turnos que cruzan medianoche; `knitr` si luego se renderizan tablas desde Dashboard App. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara los paquetes de este plan para mis reportes de producción en [Excel o CSV]. Con datos ficticios de dos turnos (100 y 200 piezas producidas, 90 y 190 buenas), genera tabla por turno y una gráfica. Comprueba 300 producidas, 280 buenas y 93.33% de calidad global, sin promediar los porcentajes de los turnos. Si pido OEE, confirma antes los datos de tiempo y ciclo ideal.

<a name="caso-03"></a>

### 03. Auditorías de compras

**Paquetes base:** `readxl`, `dplyr`, `validate`.  
**Opcionales:** `writexl` para exportar excepciones; `stringdist` solo para sugerir coincidencias de nombres que verificará una persona.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `readxl`, `dplyr`, `validate`. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara los paquetes base para comparar orden, recepción y factura. Crea tres hojas ficticias con cuatro órdenes: dos cuadran, una factura aparece duplicada y otra no tiene recepción. Detecta ambos casos sin multiplicar montos al unir tablas; muestra el número de registros antes y después de unir. Marca excepciones para revisión, no fraude.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `readxl`, `dplyr`, `validate`. **Opcionales:** `writexl` para exportar excepciones; `stringdist` solo para sugerir coincidencias de nombres que verificará una persona. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara los paquetes de este plan para comparar orden, recepción y factura. Crea tres hojas ficticias con cuatro órdenes: dos cuadran, una factura aparece duplicada y otra no tiene recepción. Detecta ambos casos sin multiplicar montos al unir tablas; muestra el número de registros antes y después de unir. Marca excepciones para revisión, no fraude.

<a name="caso-04"></a>

### 04. Gráficas: tipos, fuentes, paletas y formatos

**Paquetes base:** `ggplot2` para barras, líneas, dispersión y mapas de calor; `scales` para porcentajes, moneda y fechas.  
**Opcionales:** `viridisLite` si se necesitan paletas perceptuales específicas; `patchwork` para paneles; `ragg` para PNG; `svglite` para SVG; `plotly` para interacción; `corrplot` si se quiere una matriz de correlación dedicada. Elige solo las extensiones que usarás.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `ggplot2` para barras, líneas, dispersión y mapas de calor; `scales` para porcentajes, moneda y fechas. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Instala los paquetes base faltantes para ampliar mis gráficas. En una carpeta de prueba genera barras por sucursal, línea semanal, dispersión, mapa de calor y una matriz de correlación con datos sintéticos. Aplica una fuente instalada con acentos y una paleta legible; si selecciono exportación, comprueba que se abre el archivo. Para la matriz, muestra el número de pares válidos y no interpretes correlación como causalidad.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `ggplot2` para barras, líneas, dispersión y mapas de calor; `scales` para porcentajes, moneda y fechas. **Opcionales:** `viridisLite` si se necesitan paletas perceptuales específicas; `patchwork` para paneles; `ragg` para PNG; `svglite` para SVG; `plotly` para interacción; `corrplot` si se quiere una matriz de correlación dedicada. Elige solo las extensiones que usarás. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Instala los paquetes de este plan faltantes para ampliar mis gráficas. En una carpeta de prueba genera barras por sucursal, línea semanal, dispersión, mapa de calor y una matriz de correlación con datos sintéticos. Aplica una fuente instalada con acentos y una paleta legible; si selecciono exportación, comprueba que se abre el archivo. Para la matriz, muestra el número de pares válidos y no interpretes correlación como causalidad.

<a name="caso-05"></a>

### 05. Distribuciones: Normal, Poisson y otras

**Paquetes base:** `stats` ya viene con R; instala `fitdistrplus` para ajustar distribuciones y comparar diagnósticos.  
**Opcionales:** `MASS` para un modelo binomial negativo cuando haya conteos con sobredispersión; verifica primero si ya está disponible. No lo agregues si el ajuste básico resuelve el caso.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `stats` ya viene con R; instala `fitdistrplus` para ajustar distribuciones y comparar diagnósticos. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Verifica `stats` e instala `fitdistrplus` si falta. Con semilla fija, genera por separado mediciones normales y conteos Poisson sin cambiar la exposición; ajusta cada familia a su conjunto, devuelve media o lambda estimada y una gráfica de diagnóstico. Indica cómo extenderías a Gamma o Weibull para valores positivos. Si las exposiciones difieren, usa un modelo de tasas con el ajuste correspondiente; no fuerces un Poisson simple. No declares que los datos son normales solo porque una prueba no rechazó.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `stats` ya viene con R; instala `fitdistrplus` para ajustar distribuciones y comparar diagnósticos. **Opcionales:** `MASS` para un modelo binomial negativo cuando haya conteos con sobredispersión; verifica primero si ya está disponible. No lo agregues si el ajuste básico resuelve el caso. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Verifica `stats` e instala `fitdistrplus` si falta. Con semilla fija, genera por separado mediciones normales y conteos Poisson sin cambiar la exposición; ajusta cada familia a su conjunto, devuelve media o lambda estimada y una gráfica de diagnóstico. Indica cómo extenderías a Gamma o Weibull para valores positivos. Si las exposiciones difieren, usa un modelo de tasas con el ajuste correspondiente; no fuerces un Poisson simple. No declares que los datos son normales solo porque una prueba no rechazó.

<a name="caso-06"></a>

### 06. Pruebas de hipótesis y tamaño del efecto

**Paquetes base:** `stats` incluido (t de Welch, pruebas pareadas, Wilcoxon, Fisher y proporciones); `broom` para ordenar resultados.  
**Opcionales:** `effectsize` para medidas de magnitud y `pwr` para planeación cuando haya un efecto mínimo y supuestos definidos.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `stats` incluido (t de Welch, pruebas pareadas, Wilcoxon, Fisher y proporciones); `broom` para ordenar resultados. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara `stats` y los paquetes base de hipótesis. En un ejemplo ficticio de antes/después, conserva el ID para que la prueba sea pareada y reporta diferencia, intervalo y valor p cuando aplique. Verifica que el número de pares sea el correcto y que el cambio medio coincida con el promedio de las diferencias. Pregunta por el cambio mínimo de interés antes de interpretar el resultado.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `stats` incluido (t de Welch, pruebas pareadas, Wilcoxon, Fisher y proporciones); `broom` para ordenar resultados. **Opcionales:** `effectsize` para medidas de magnitud y `pwr` para planeación cuando haya un efecto mínimo y supuestos definidos. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara `stats` y los paquetes de este plan de hipótesis. En un ejemplo ficticio de antes/después, conserva el ID para que la prueba sea pareada y reporta diferencia, intervalo y valor p cuando aplique. Verifica que el número de pares sea el correcto y que el cambio medio coincida con el promedio de las diferencias. Pregunta por el cambio mínimo de interés antes de interpretar el resultado.

<a name="caso-07"></a>

### 07. Finanzas: gastos, costos, ingresos y margen

**Paquetes base:** `readxl`, `dplyr`, `lubridate`, `scales`.  
**Opcionales:** `writexl` para exportación; `fable` solo para pronóstico con suficiente histórico, como en el entorno 10.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `readxl`, `dplyr`, `lubridate`, `scales`. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara los paquetes base para conciliar ingresos, costos y gastos por mes y centro de costo. Prueba con ingresos de $1,000, costos directos de $600 y gastos de $150. Verifica margen bruto de $400 y resultado después de esos gastos de $250. Conserva moneda, signos y criterio de fecha; no mezcles cifras presupuestadas con reales.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `readxl`, `dplyr`, `lubridate`, `scales`. **Opcionales:** `writexl` para exportación; `fable` solo para pronóstico con suficiente histórico, como en el entorno 10. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara los paquetes de este plan para conciliar ingresos, costos y gastos por mes y centro de costo. Prueba con ingresos de $1,000, costos directos de $600 y gastos de $150. Verifica margen bruto de $400 y resultado después de esos gastos de $250. Conserva moneda, signos y criterio de fecha; no mezcles cifras presupuestadas con reales.

<a name="caso-08"></a>

### 08. Calidad: unidades defectuosas, defectos y datos discretos

**Paquetes base:** `qcc` para cartas de control de atributos y `stats` incluido para intervalos/modelos básicos.  
**Opcionales:** `ggplot2` si se necesita un Pareto personalizado. `binom` si se requieren métodos específicos de intervalos binomiales y no basta la alternativa base.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `qcc` para cartas de control de atributos y `stats` incluido para intervalos/modelos básicos. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Instala `qcc` y prueba una carta p con tamaños de muestra distintos para unidades defectuosas; verifica que la proporción global sea unidades defectuosas divididas por unidades inspeccionadas. Prepara otro ejemplo de defectos por unidad con oportunidad variable y prueba una carta u. Distingue unidades defectuosas de número de defectos. No uses límites de control como límites de especificación.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `qcc` para cartas de control de atributos y `stats` incluido para intervalos/modelos básicos. **Opcionales:** `ggplot2` si se necesita un Pareto personalizado. `binom` si se requieren métodos específicos de intervalos binomiales y no basta la alternativa base. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Instala `qcc` y prueba una carta p con tamaños de muestra distintos para unidades defectuosas; verifica que la proporción global sea unidades defectuosas divididas por unidades inspeccionadas. Prepara otro ejemplo de defectos por unidad con oportunidad variable y prueba una carta u. Distingue unidades defectuosas de número de defectos. No uses límites de control como límites de especificación.

<a name="caso-09"></a>

### 09. Inventarios, rotación y quiebres

**Paquetes base:** `dplyr`, `lubridate` y `readxl` o `readr`.  
**Opcionales:** `ggplot2` para rotación y quiebres por semana; `ABCanalysis` solo si aporta frente a calcular el acumulado con `dplyr`.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `dplyr`, `lubridate` y `readxl` o `readr`. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara los paquetes base para analizar entradas, salidas y saldo. Con saldo inicial 20, entrada 15 y salida 18, verifica saldo final 17. Prueba también un SKU sin movimientos y no confundas ausencia de registros con cero inventario.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `dplyr`, `lubridate` y `readxl` o `readr`. **Opcionales:** `ggplot2` para rotación y quiebres por semana; `ABCanalysis` solo si aporta frente a calcular el acumulado con `dplyr`. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara los paquetes de este plan para analizar entradas, salidas y saldo. Con saldo inicial 20, entrada 15 y salida 18, verifica saldo final 17. Prueba también un SKU sin movimientos y no confundas ausencia de registros con cero inventario.

<a name="caso-10"></a>

### 10. Demanda y pronósticos

**Paquetes base:** `tsibble`, `fable` y `fabletools`; `stats` ya está disponible.  
**Opcionales:** `feasts` para diagnóstico de series, si lo necesito.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `tsibble`, `fable` y `fabletools`; `stats` ya está disponible. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Instala los paquetes de pronóstico y crea una serie mensual ficticia con fechas ordenadas. Reserva los tres últimos periodos y compara un modelo con un pronóstico ingenuo. Verifica que todas las fechas evaluadas sean posteriores a las de entrenamiento y muéstrame una métrica calculada solo en la reserva.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `tsibble`, `fable` y `fabletools`; `stats` ya está disponible. **Opcionales:** `feasts` para diagnóstico de series, si lo necesito. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Instala los paquetes de pronóstico y crea una serie mensual ficticia con fechas ordenadas. Reserva los tres últimos periodos y compara un modelo con un pronóstico ingenuo. Verifica que todas las fechas evaluadas sean posteriores a las de entrenamiento y muéstrame una métrica calculada solo en la reserva.

<a name="caso-11"></a>

### 11. Mantenimiento, confiabilidad y vida útil

**Paquetes base:** `survival` (verifica si ya está disponible); `fitdistrplus` si necesito un ajuste paramétrico con censura.  
**Opcionales:** `ggplot2` para visualización personalizada.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `survival` (verifica si ya está disponible); `fitdistrplus` si necesito un ajuste paramétrico con censura. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara el entorno de confiabilidad y prueba un ejemplo con fallas y equipos que siguen operando al cierre. Valida que esos equipos no cuentan como fallas, que la curva comienza en uno y que no aumenta. No combines horas, ciclos y días sin convertir y documentar.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `survival` (verifica si ya está disponible); `fitdistrplus` si necesito un ajuste paramétrico con censura. **Opcionales:** `ggplot2` para visualización personalizada. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara el entorno de confiabilidad y prueba un ejemplo con fallas y equipos que siguen operando al cierre. Valida que esos equipos no cuentan como fallas, que la curva comienza en uno y que no aumenta. No combines horas, ciclos y días sin convertir y documentar.

<a name="caso-12"></a>

### 12. Grandes volúmenes y consultas locales

**Paquetes base:** `DBI` y `duckdb`.  
**Opcionales:** `data.table` para procesamiento en memoria si conviene. Deja integraciones ERP/API fuera de esta fase.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `DBI` y `duckdb`. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara un entorno para analizar CSV grandes localmente. Crea dos archivos sintéticos, ejecuta una consulta de agrupación con DuckDB y verifica el mismo total con R base. No conectes un ERP ni uses bases o credenciales reales.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `DBI` y `duckdb`. **Opcionales:** `data.table` para procesamiento en memoria si conviene. Deja integraciones ERP/API fuera de esta fase. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara un entorno para analizar CSV grandes localmente. Crea dos archivos sintéticos, ejecuta una consulta de agrupación con DuckDB y verifica el mismo total con R base. No conectes un ERP ni uses bases o credenciales reales.

<a name="caso-13"></a>

### 13. Diseño de experimentos y mejora de procesos

**Paquetes base:** `DoE.base` y `stats` incluido.  
**Opcionales:** `FrF2` solo para diseños factoriales de dos niveles cuando se necesiten sus funciones.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: `DoE.base` y `stats` incluido. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara el entorno de experimentos. Crea un factorial ficticio 2×2 con dos réplicas y verifica ocho corridas y balance de niveles. Guarda el orden propuesto y muestra qué efectos serían estimables. No cambies parámetros de producción.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** `DoE.base` y `stats` incluido. **Opcionales:** `FrF2` solo para diseños factoriales de dos niveles cuando se necesiten sus funciones. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara el entorno de experimentos. Crea un factorial ficticio 2×2 con dos réplicas y verifica ocho corridas y balance de niveles. Guarda el orden propuesto y muestra qué efectos serían estimables. No cambies parámetros de producción.

## Planeación, ingeniería industrial, estadística y otras áreas

<a name="caso-14"></a>

### 14. Estadística descriptiva y exploratoria

**Paquetes base:** dplyr, skimr, ggplot2.  
**Opcionales:** janitor para tablas de frecuencia.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, skimr, ggplot2. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con valores 10, 20, 30 y un dato faltante, calcula n válido 3, n faltante 1, media 20 y mediana 20. Genera histograma y diagrama de caja usando datos ficticios más amplios; informa unidad, denominador, rango e IQR.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, skimr, ggplot2. **Opcionales:** janitor para tablas de frecuencia. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con valores 10, 20, 30 y un dato faltante, calcula n válido 3, n faltante 1, media 20 y mediana 20. Genera histograma y diagrama de caja usando datos ficticios más amplios; informa unidad, denominador, rango e IQR.

<a name="caso-15"></a>

### 15. Planeación de producción: maximizar margen

**Paquetes base:** lpSolve.  
**Opcionales:** ompr, ompr.roi y ROI.plugin.glpk solo para ampliar modelos lineales enteros tras validar disponibilidad.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: lpSolve. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Define variables, objetivo y restricciones. Maximiza 40x + 30y con x+y≤10, x≤6 y ambas enteras no negativas. El óptimo esperado es x=6, y=4, margen 360. Confirma el estado del solucionador y vuelve a calcular cada restricción.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** lpSolve. **Opcionales:** ompr, ompr.roi y ROI.plugin.glpk solo para ampliar modelos lineales enteros tras validar disponibilidad. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Define variables, objetivo y restricciones. Maximiza 40x + 30y con x+y≤10, x≤6 y ambas enteras no negativas. El óptimo esperado es x=6, y=4, margen 360. Confirma el estado del solucionador y vuelve a calcular cada restricción.

<a name="caso-16"></a>

### 16. Planeación de producción: minimizar costo

**Paquetes base:** lpSolve.  
**Opcionales:** dplyr para preparar varias líneas, SKU y semanas.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: lpSolve. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Minimiza 4x+7y, con demanda x+y≥10 y capacidades x≤6 e y≤10, ambas variables no negativas enteras. Verifica x=6, y=4, costo 52. Con demanda 17 (capacidad total 16), confirma infactibilidad y no devuelvas un plan. Con lpSolve, los estados esperados son 0 para el caso de demanda 10 y 2 para el infactible.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** lpSolve. **Opcionales:** dplyr para preparar varias líneas, SKU y semanas. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Minimiza 4x+7y, con demanda x+y≥10 y capacidades x≤6 e y≤10, ambas variables no negativas enteras. Verifica x=6, y=4, costo 52. Con demanda 17 (capacidad total 16), confirma infactibilidad y no devuelvas un plan. Con lpSolve, los estados esperados son 0 para el caso de demanda 10 y 2 para el infactible.

<a name="caso-17"></a>

### 17. Investigación de operaciones: programación por metas

**Paquetes base:** lpSolve.  
**Opcionales:** ompr y un solucionador local compatible para modelos grandes.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: lpSolve. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Modela dos metas en conflicto, nivel de servicio y horas extra. Introduce desviaciones explícitas y aclara unidades y prioridades. Prueba un caso con meta de 100 unidades y capacidad 90: debe mostrar al menos 10 unidades de déficit, no violar la capacidad.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** lpSolve. **Opcionales:** ompr y un solucionador local compatible para modelos grandes. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Modela dos metas en conflicto, nivel de servicio y horas extra. Introduce desviaciones explícitas y aclara unidades y prioridades. Prueba un caso con meta de 100 unidades y capacidad 90: debe mostrar al menos 10 unidades de déficit, no violar la capacidad.

<a name="caso-18"></a>

### 18. Ingeniería industrial: balanceo y tiempos estándar

**Paquetes base:** dplyr, igraph, lpSolve.  
**Opcionales:** ggplot2 para visualizar carga por estación.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, igraph, lpSolve. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Modela tareas secuenciales de 2, 3 y 4 min con ciclo máximo de 5 min. Confirma que dos estaciones bastan con tareas 2+3 y 4, y verifica precedencias. Si no obtienes un plan factible, informa el bloqueo en vez de modificar el ciclo.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, igraph, lpSolve. **Opcionales:** ggplot2 para visualizar carga por estación. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Modela tareas secuenciales de 2, 3 y 4 min con ciclo máximo de 5 min. Confirma que dos estaciones bastan con tareas 2+3 y 4, y verifica precedencias. Si no obtienes un plan factible, informa el bloqueo en vez de modificar el ciclo.

<a name="caso-19"></a>

### 19. Logística: transporte y asignación de embarques

**Paquetes base:** lpSolve.  
**Opcionales:** dplyr y ggplot2 para tablas y visualización.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: lpSolve. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Usa costos unitarios [[1,5],[4,1]], capacidades 10 y 10 y demandas 10 y 10. Comprueba que el costo mínimo es 20 enviando por la diagonal. Informa unidades y no supongas que un modelo origen–destino resuelve rutas de vehículos con muchas paradas.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** lpSolve. **Opcionales:** dplyr y ggplot2 para tablas y visualización. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Usa costos unitarios [[1,5],[4,1]], capacidades 10 y 10 y demandas 10 y 10. Comprueba que el costo mínimo es 20 enviando por la diagonal. Informa unidades y no supongas que un modelo origen–destino resuelve rutas de vehículos con muchas paradas.

<a name="caso-20"></a>

### 20. Logística: redes, rutas y distancias

**Paquetes base:** igraph.  
**Opcionales:** sf solo para geometría y un CRS apropiado; las distancias reales requieren datos de red aprobados.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: igraph. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con red ficticia A–B=3, B–C=4 y A–C=10, comprueba camino A–B–C de 7. Reporta si hay nodos inaccesibles. Distingue distancia de red de distancia recta y no envíes direcciones a servicios externos.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** igraph. **Opcionales:** sf solo para geometría y un CRS apropiado; las distancias reales requieren datos de red aprobados. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con red ficticia A–B=3, B–C=4 y A–C=10, comprueba camino A–B–C de 7. Reporta si hay nodos inaccesibles. Distingue distancia de red de distancia recta y no envíes direcciones a servicios externos.

<a name="caso-21"></a>

### 21. Logística y operaciones: simulación de colas

**Paquetes base:** simmer.  
**Opcionales:** ggplot2 para visualización.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: simmer. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Simula dos arribos en tiempos 0 y 1 con servicio de 3 minutos y un servidor FIFO. Verifica que el segundo espera 2 minutos. Escala después con réplicas, semilla y escenarios; reporta tiempos de espera y utilización sin confundir simulación con resultados reales.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** simmer. **Opcionales:** ggplot2 para visualización. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Simula dos arribos en tiempos 0 y 1 con servicio de 3 minutos y un servidor FIFO. Verifica que el segundo espera 2 minutos. Escala después con réplicas, semilla y escenarios; reporta tiempos de espera y utilización sin confundir simulación con resultados reales.

<a name="caso-22"></a>

### 22. Six Sigma: DMAIC, Pareto y capacidad

**Paquetes base:** SixSigma, qcc.  
**Opcionales:** ggplot2 para una presentación de resultados; enlaza medición MSA y DOE si aplican.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: SixSigma, qcc. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Ordena causas ficticias 6, 3 y 1 y verifica 60% de la primera. Genera carta de control y calcula capacidad solo con un proceso estable y especificaciones definidas; para datos no normales explica el enfoque. Si calculas DPMO, valida cuántas oportunidades existen por unidad.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** SixSigma, qcc. **Opcionales:** ggplot2 para una presentación de resultados; enlaza medición MSA y DOE si aplican. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Ordena causas ficticias 6, 3 y 1 y verifica 60% de la primera. Genera carta de control y calcula capacidad solo con un proceso estable y especificaciones definidas; para datos no normales explica el enfoque. Si calculas DPMO, valida cuántas oportunidades existen por unidad.

<a name="caso-23"></a>

### 23. Metrología: análisis del sistema de medición (MSA)

**Paquetes base:** SixSigma.  
**Opcionales:** lme4 si corresponde un modelo de efectos mixtos y se justifica.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: SixSigma. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara un estudio cruzado ficticio con piezas, dos operadores y dos réplicas. Valida que cada combinación tenga dos mediciones, distingue repetibilidad y reproducibilidad y documenta si reportas % de variación del estudio o % de tolerancia.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** SixSigma. **Opcionales:** lme4 si corresponde un modelo de efectos mixtos y se justifica. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara un estudio cruzado ficticio con piezas, dos operadores y dos réplicas. Valida que cada combinación tenga dos mediciones, distingue repetibilidad y reproducibilidad y documenta si reportas % de variación del estudio o % de tolerancia.

<a name="caso-24"></a>

### 24. Procesos: flujos, tiempos y cuellos de botella

**Paquetes base:** dplyr, DiagrammeR.  
**Opcionales:** bupaR y processmapR si tienes bitácora con ID, actividad y marcas de tiempo.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, DiagrammeR. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con tres casos ficticios, dibuja el flujo y comprueba que no se unen eventos de expedientes distintos. En un caso con inicio 09:00 y fin 09:30 verifica 30 minutos de ciclo. Declara por separado espera y proceso; no inventes eventos faltantes.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, DiagrammeR. **Opcionales:** bupaR y processmapR si tienes bitácora con ID, actividad y marcas de tiempo. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con tres casos ficticios, dibuja el flujo y comprueba que no se unen eventos de expedientes distintos. En un caso con inicio 09:00 y fin 09:30 verifica 30 minutos de ciclo. Declara por separado espera y proceso; no inventes eventos faltantes.

<a name="caso-25"></a>

### 25. Modelos predictivos: regresión continua

**Paquetes base:** dplyr, rsample, yardstick.  
**Opcionales:** ranger para comparar un bosque aleatorio con el modelo base; stats ya trae lm.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, rsample, yardstick. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Predice tiempo de ciclo. Compara media de entrenamiento, regresión lineal y, si lo autorizo, ranger. Evalúa MAE/RMSE en la misma reserva; si hay fechas o lotes, divide por tiempo o grupo para que el modelo no vea sus respuestas de prueba.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, rsample, yardstick. **Opcionales:** ranger para comparar un bosque aleatorio con el modelo base; stats ya trae lm. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Predice tiempo de ciclo. Compara media de entrenamiento, regresión lineal y, si lo autorizo, ranger. Evalúa MAE/RMSE en la misma reserva; si hay fechas o lotes, divide por tiempo o grupo para que el modelo no vea sus respuestas de prueba.

<a name="caso-26"></a>

### 26. Logit: probabilidad de defecto, atraso o devolución

**Paquetes base:** broom, rsample, pROC.  
**Opcionales:** brglm2 si detectas separación; stats ya incluye glm con familia binomial.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: broom, rsample, pROC. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con datos sintéticos y ambas clases, ajusta un logit, elige umbral sin mirar la reserva final y calcula matriz de confusión y AUC fuera de muestra. Comprueba probabilidades entre 0 y 1. Diferencia odds ratio de cambio de probabilidad y evita inferencias causales.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** broom, rsample, pROC. **Opcionales:** brglm2 si detectas separación; stats ya incluye glm con familia binomial. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con datos sintéticos y ambas clases, ajusta un logit, elige umbral sin mirar la reserva final y calcula matriz de confusión y AUC fuera de muestra. Comprueba probabilidades entre 0 y 1. Diferencia odds ratio de cambio de probabilidad y evita inferencias causales.

<a name="caso-27"></a>

### 27. Bayes: actualizar la tasa de defecto o devolución

**Paquetes base:** ggplot2; stats ya incluye dbeta y qbeta.  
**Opcionales:** rstanarm solo si necesitas regresión bayesiana y tras verificar binarios y recursos; BayesFactor para comparar modelos apropiados, no es necesario para la actualización Beta.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: ggplot2; stats ya incluye dbeta y qbeta. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Usa un ejemplo Beta(2,18), 3 eventos en 20 inspecciones y confirma posterior Beta(5,35) con media 12.5%. Prueba un prior alternativo y compara intervalos creíbles. No instales Stan para este ejemplo.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** ggplot2; stats ya incluye dbeta y qbeta. **Opcionales:** rstanarm solo si necesitas regresión bayesiana y tras verificar binarios y recursos; BayesFactor para comparar modelos apropiados, no es necesario para la actualización Beta. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Usa un ejemplo Beta(2,18), 3 eventos en 20 inspecciones y confirma posterior Beta(5,35) con media 12.5%. Prueba un prior alternativo y compara intervalos creíbles. No instales Stan para este ejemplo.

<a name="caso-28"></a>

### 28. Datos categóricos e hipótesis de independencia

**Paquetes base:** broom; stats ya incluye chisq.test, fisher.test y prop.test.  
**Opcionales:** effectsize para magnitud de asociación.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: broom; stats ya incluye chisq.test, fisher.test y prop.test. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con tabla ficticia 2×2, muestra totales y recuentos esperados. Si las celdas son escasas usa una prueba apropiada como Fisher. Reporta magnitud e incertidumbre y no trates observaciones repetidas de una misma unidad como independientes.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** broom; stats ya incluye chisq.test, fisher.test y prop.test. **Opcionales:** effectsize para magnitud de asociación. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con tabla ficticia 2×2, muestra totales y recuentos esperados. Si las celdas son escasas usa una prueba apropiada como Fisher. Reporta magnitud e incertidumbre y no trates observaciones repetidas de una misma unidad como independientes.

<a name="caso-29"></a>

### 29. Ingeniería de producto: DOE y comparación de tratamientos

**Paquetes base:** DoE.base, emmeans.  
**Opcionales:** rsm para superficie de respuesta cuando el diseño lo permita.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: DoE.base, emmeans. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prepara un factorial ficticio 2×2 con dos réplicas; verifica ocho corridas, balance y plan de aleatorización/bloques. Ajusta efecto de factores e interacción si aplica. No cambies ajustes reales de máquina.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** DoE.base, emmeans. **Opcionales:** rsm para superficie de respuesta cuando el diseño lo permita. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prepara un factorial ficticio 2×2 con dos réplicas; verifica ocho corridas, balance y plan de aleatorización/bloques. Ajusta efecto de factores e interacción si aplica. No cambies ajustes reales de máquina.

<a name="caso-30"></a>

### 30. Compras y proveedores: costo total, servicio y riesgo

**Paquetes base:** dplyr, lubridate, readxl.  
**Opcionales:** ggplot2 para scorecard, lpSolve solo si hay que asignar volumen con restricciones.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, lubridate, readxl. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Compara dos proveedores ficticios con precio más flete y cumplimiento en entregas. Verifica costo total de 10 piezas a 8 más 15 de flete = 95. Mantén moneda, cantidades y tipo de servicio comparables; documenta pesos si hay un puntaje.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, lubridate, readxl. **Opcionales:** ggplot2 para scorecard, lpSolve solo si hay que asignar volumen con restricciones. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Compara dos proveedores ficticios con precio más flete y cumplimiento en entregas. Verifica costo total de 10 piezas a 8 más 15 de flete = 95. Mantén moneda, cantidades y tipo de servicio comparables; documenta pesos si hay un puntaje.

<a name="caso-31"></a>

### 31. Servicio al cliente y áreas administrativas: SLA

**Paquetes base:** dplyr, lubridate, ggplot2.  
**Opcionales:** DiagrammeR para mostrar flujo o simmer para colas.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, lubridate, ggplot2. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Calcula tiempos de respuesta de tres casos ficticios, 10, 20 y 40 minutos, y cumplimiento de un SLA de 30: 2/3. Distingue horas hábiles de naturales, abiertos de cerrados y valores faltantes. No uses datos personales.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, lubridate, ggplot2. **Opcionales:** DiagrammeR para mostrar flujo o simmer para colas. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Calcula tiempos de respuesta de tres casos ficticios, 10, 20 y 40 minutos, y cumplimiento de un SLA de 30: 2/3. Distingue horas hábiles de naturales, abiertos de cerrados y valores faltantes. No uses datos personales.

<a name="caso-32"></a>

### 32. Proyectos e ingeniería: dependencias y ruta crítica

**Paquetes base:** igraph, dplyr.  
**Opcionales:** ggplot2 para Gantt; stats para Monte Carlo básico sin paquete adicional.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: igraph, dplyr. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Prueba una red ficticia donde A dura 2 y después se hacen B y C en paralelo, de 4 y 3. Confirma ruta crítica A→B y plazo de 6. Verifica que no haya ciclos; separa la ruta crítica de restricciones de disponibilidad de personas.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** igraph, dplyr. **Opcionales:** ggplot2 para Gantt; stats para Monte Carlo básico sin paquete adicional. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Prueba una red ficticia donde A dura 2 y después se hacen B y C en paralelo, de 4 y 3. Confirma ruta crítica A→B y plazo de 6. Verifica que no haya ciclos; separa la ruta crítica de restricciones de disponibilidad de personas.

<a name="caso-33"></a>

### 33. Recursos humanos: capacidad, formación y horas

**Paquetes base:** dplyr, lubridate, ggplot2.  
**Opcionales:** writexl si se entrega una tabla agregada.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, lubridate, ggplot2. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con datos ficticios agregados por equipo, verifica 30 h de formación / 10 participantes = 3 h por persona. Evita evaluar o recomendar decisiones sobre individuos; no uses nombres ni variables sensibles y explica los denominadores.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, lubridate, ggplot2. **Opcionales:** writexl si se entrega una tabla agregada. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con datos ficticios agregados por equipo, verifica 30 h de formación / 10 participantes = 3 h por persona. Evita evaluar o recomendar decisiones sobre individuos; no uses nombres ni variables sensibles y explica los denominadores.

<a name="caso-34"></a>

### 34. Seguridad y medio ambiente: tasas e indicadores

**Paquetes base:** dplyr, ggplot2; stats ya incluye poisson.test.  
**Opcionales:** qcc si necesitas cartas compatibles con la oportunidad de exposición.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, ggplot2; stats ya incluye poisson.test. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Con datos sintéticos calcula 2 incidentes en 10,000 horas: 20 por 100,000 h. Comprueba que el multiplicador y las horas se mantengan iguales entre periodos. No uses el ejemplo para afirmar cumplimiento normativo.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, ggplot2; stats ya incluye poisson.test. **Opcionales:** qcc si necesitas cartas compatibles con la oportunidad de exposición. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Con datos sintéticos calcula 2 incidentes en 10,000 horas: 20 por 100,000 h. Comprueba que el multiplicador y las horas se mantengan iguales entre periodos. No uses el ejemplo para afirmar cumplimiento normativo.

<a name="caso-35"></a>

### 35. Finanzas y escenarios: sensibilidad y Monte Carlo

**Paquetes base:** dplyr, ggplot2; stats alcanza para simular variables comunes.  
**Opcionales:** sensitivity para un estudio avanzado si se necesita.

**Prompt A · Instalar paquetes base**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Paquetes base: dplyr, ggplot2; stats alcanza para simular variables comunes. Instala solo los base faltantes y dependencias obligatorias. No instales opcionales; reutiliza componentes incluidos en R. Abre una sesión nueva, verifica versiones y ejecuta la prueba ficticia de este caso. Reporta resultado observado vs. esperado. Compara margen bajo escenarios de precio, costo y volumen. Verifica que 100 unidades a precio 20 y costo unitario 12 den margen 800 antes de costos fijos. Si simulas, registra semilla y relaciones entre variables; comprueba primero el caso sin incertidumbre.

**Prompt B · Instalar paquetes base y opcionales**

> En Codex local para Windows, usa el proyecto [ruta]. Identifica la versión de R; muestra qué ya está instalado y qué falta. Espera mi «sí» antes de instalar desde CRAN en el entorno `renv` del proyecto. No cambies la biblioteca global ni la del MCP. Si falta acceso, un binario compatible o `renv`, resume el bloqueo y pide autorización antes de cambiar nada. Instala los base y opcionales de este caso que falten. **Base:** dplyr, ggplot2; stats alcanza para simular variables comunes. **Opcionales:** sensitivity para un estudio avanzado si se necesita. Si se ofrecen alternativas excluyentes o un paquete depende del formato de archivo o del método, identifica la elección en el plan antes de instalar. Si algún opcional se bloquea, distingue qué sí funciona; no lo sustituyas sin avisar. Además de la prueba principal, ejecuta un ejemplo mínimo de cada opcional instalado y describe su salida. Compara margen bajo escenarios de precio, costo y volumen. Verifica que 100 unidades a precio 20 y costo unitario 12 den margen 800 antes de costos fijos. Si simulas, registra semilla y relaciones entre variables; comprueba primero el caso sin incertidumbre.

## Si aún no sabes cuál elegir

> Ayúdame a elegir un entorno para [decisión o tarea]. Mi archivo es [Excel o CSV], cada fila representa [ticket, pieza, turno u otro] y necesito entregar [resultado]. Recomienda una de las categorías de esta guía, con el menor número de paquetes. Separa lo que R ya trae, lo indispensable y lo opcional, y dame el prompt de instalación con una prueba y su resultado esperado. Todavía no instales nada.

**Empieza por un conjunto pequeño.** Para el primer caso Excel → tabla de producción → gráfica, elige **02**. Agrega **04** si necesitas más visualizaciones y **05**, **06** u **08** solo cuando la pregunta requiera estadística o control de calidad.

Fuentes: [CRAN: paquetes disponibles](https://cran.r-project.org/web/packages/available_packages_by_name.html), [entornos de proyectos con renv](https://rstudio.github.io/renv/), [distribuciones incluidas en R](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Distributions.html), [fitdistrplus](https://cran.r-project.org/web/packages/fitdistrplus/index.html), [qcc](https://cran.r-project.org/web/packages/qcc/index.html); [optimización e investigación de operaciones](https://cran.r-project.org/web/views/Optimization.html), [SixSigma](https://cran.r-project.org/web/packages/SixSigma/index.html), [simulación con simmer](https://cran.r-project.org/web/packages/simmer/index.html) y [ggplot2](https://cran.r-project.org/web/packages/ggplot2/index.html).

[Volver a la guía de inicio](guia-de-inicio.md) · [Prompts para hacer el análisis](prompts-de-uso.md)

**Ernesto MC Flores**
