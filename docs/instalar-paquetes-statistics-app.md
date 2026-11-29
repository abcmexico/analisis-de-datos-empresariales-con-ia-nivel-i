# Statistics App: prompts para elegir e instalar paquetes de R

**Usa esta guía antes de pedir el análisis.** Los paquetes se instalan en R, dentro del proyecto. No son módulos de RStudio ni se agregan al instalador del MCP.

## Encuentra tu caso por área

| Si trabajas en… | Busca estos casos |
| --- | --- |
| Producción y planeación | 02 reportes por turno · 15 maximizar margen · 16 minimizar costo · 17 programación por metas · 18 balanceo |
| Ingeniería industrial, procesos y proyectos | 18 balanceo · 21 colas · 22 Six Sigma · 23 MSA · 24 flujos · 29 DOE · 32 ruta crítica |
| Logística, almacén y cadena de suministro | 09 inventarios · 10 pronóstico · 19 transporte · 20 rutas · 21 colas |
| Calidad y mejora continua | 05 distribuciones · 06 hipótesis · 08 datos discretos · 22 Six Sigma · 23 metrología · 28 categóricos · 29 DOE |
| Mantenimiento y confiabilidad | 11 vida útil · 05 Weibull · 21 simulación |
| Comercial, atención y sucursales | 01 compras de clientes · 10 demanda · 26 logit · 31 SLA |
| Compras, finanzas y administración | 03 auditoría · 07 finanzas · 30 proveedores · 31 SLA · 33 formación · 35 escenarios |
| Seguridad y medio ambiente | 34 tasas e indicadores · 08 atributos · 27 actualización bayesiana |
| Datos y tecnología | 12 archivos grandes · 14 descriptiva · 25 predicción · 26 logit · 27 Bayes |
| Cualquier área: visualización o primera revisión | 04 gráficas · 14 descriptiva · 05 distribuciones · 06 hipótesis |

Usa `Ctrl+F` con el número de caso o la palabra de tu problema. Para un caso nuevo, usa el prompt **Si aún no sabes cuál elegir** al final.

## Cómo usar los prompts

1. Abre tu proyecto en Codex local para Windows. Copia el **prompt común** y añade el **prompt del caso**, incluidos sus paquetes base y opcionales. Elige un caso, no todos.
2. Codex te mostrará qué ya tienes, qué falta y qué instalará. Cuando el plan sea correcto, responde: **“Sí, instala solo los paquetes base que falten en este proyecto y ejecuta la prueba. No instales opcionales.”**
3. No des por terminada la instalación hasta que la prueba se ejecute con datos ficticios. Que un paquete aparezca instalado no demuestra que se pueda cargar ni que produzca el resultado.

### Prompt común: instalar y comprobar sin afectar otros proyectos

> Estoy en Windows y uso Statistics App. Trabaja desde Codex local, en este proyecto: [ruta]. Identifica el R que realmente ejecuta Codex y muestra su versión y biblioteca activa. Si también uso RStudio, confirma que abre el mismo proyecto y usa la biblioteca correcta. Utiliza el entorno `renv` del proyecto si existe; si no existe, dime cómo inicializarlo de forma aislada y solicita mi autorización antes de hacerlo. No toques la biblioteca global ni el entorno instalado del MCP. Consulta la disponibilidad para mi versión de R en CRAN o en el espejo aprobado y prefiere binarios compatibles con Windows. Reutiliza lo que ya funcione. Instala solo los paquetes base del prompt que falten y sus dependencias obligatorias después de mostrarme el plan y recibir mi “sí”. No instales opcionales sin que los elija. Si falta un binario, se requiere Rtools, hay un conflicto de versión o falta acceso a la red, detente y explícame qué autorizar; no cambies de fuente ni actualices R por tu cuenta. Desde una sesión nueva del mismo proyecto, verifica la carga y versión de cada paquete pedido, corre la prueba ficticia indicada y guarda un script de prueba. Si el entorno usa `renv`, registra las dependencias verificadas en `renv.lock` sin actualizar paquetes ajenos al caso. Devuelve una tabla con paquete, versión, instalado/reutilizado/bloqueado, evidencia de la prueba y siguiente paso. No uses datos reales, no toques archivos originales y no inventes pruebas ejecutadas.

## Casos de uso

### 01. Compras de clientes en sucursales

**Paquetes base:** `readxl` (Excel), `readr` (CSV), `dplyr` (agrupar tickets) y `lubridate` (fechas). Instala solo el lector del formato elegido.  
**Opcionales:** `arules` para canastas con dos o más artículos por ticket. Comprueba compatibilidad con la versión de R antes de agregarlo.

> Quiero analizar compras de clientes por sucursal. Prepara los paquetes base indicados arriba para [Excel o CSV]. Crea un ejemplo con dos tickets: el primero tiene partidas de $50 y $30; el segundo, una de $20. Carga el archivo, agrupa primero por ticket y valida ventas de $100, dos tickets y ticket promedio de $50. Si elijo canastas, prueba que se cuenta la presencia de cada producto por ticket, no cada renglón repetido.

### 02. Reportes de producción por turno

**Paquetes base:** `dplyr`, `tidyr`, `ggplot2` y un lector según el archivo: `readxl` o `readr`.  
**Opcionales:** `writexl` para entregar Excel; `lubridate` si hay turnos que cruzan medianoche; `knitr` si luego se renderizan tablas desde Dashboard App.

> Prepara los paquetes base para mis reportes de producción en [Excel o CSV]. Con datos ficticios de dos turnos (100 y 200 piezas producidas, 90 y 190 buenas), genera tabla por turno y una gráfica. Comprueba 300 producidas, 280 buenas y 93.33% de calidad global, sin promediar los porcentajes de los turnos. Si pido OEE, confirma antes los datos de tiempo y ciclo ideal.

### 03. Auditorías de compras

**Paquetes base:** `readxl`, `dplyr`, `validate`.  
**Opcionales:** `writexl` para exportar excepciones; `stringdist` solo para sugerir coincidencias de nombres que verificará una persona.

> Prepara los paquetes base para comparar orden, recepción y factura. Crea tres hojas ficticias con cuatro órdenes: dos cuadran, una factura aparece duplicada y otra no tiene recepción. Detecta ambos casos sin multiplicar montos al unir tablas; muestra el número de registros antes y después de unir. Marca excepciones para revisión, no fraude.

### 04. Gráficas: tipos, fuentes, paletas y formatos

**Paquetes base:** `ggplot2` para barras, líneas, dispersión y mapas de calor; `scales` para porcentajes, moneda y fechas.  
**Opcionales:** `viridisLite` si se necesitan paletas perceptuales específicas; `patchwork` para paneles; `ragg` para PNG; `svglite` para SVG; `plotly` para interacción; `corrplot` si se quiere una matriz de correlación dedicada. Elige solo las extensiones que usarás.

> Instala los paquetes base faltantes para ampliar mis gráficas. En una carpeta de prueba genera barras por sucursal, línea semanal, dispersión, mapa de calor y una matriz de correlación con datos sintéticos. Aplica una fuente instalada con acentos y una paleta legible; si selecciono exportación, comprueba que se abre el archivo. Para la matriz, muestra el número de pares válidos y no interpretes correlación como causalidad.

### 05. Distribuciones: Normal, Poisson y otras

**Paquetes base:** `stats` ya viene con R; instala `fitdistrplus` para ajustar distribuciones y comparar diagnósticos.  
**Opcionales:** `MASS` para un modelo binomial negativo cuando haya conteos con sobredispersión; verifica primero si ya está disponible. No lo agregues si el ajuste básico resuelve el caso.

> Verifica `stats` e instala `fitdistrplus` si falta. Con semilla fija, genera por separado mediciones normales y conteos Poisson sin cambiar la exposición; ajusta cada familia a su conjunto, devuelve media o lambda estimada y una gráfica de diagnóstico. Indica cómo extenderías a Gamma o Weibull para valores positivos. Si las exposiciones difieren, usa un modelo de tasas con el ajuste correspondiente; no fuerces un Poisson simple. No declares que los datos son normales solo porque una prueba no rechazó.

### 06. Pruebas de hipótesis y tamaño del efecto

**Paquetes base:** `stats` incluido (t de Welch, pruebas pareadas, Wilcoxon, Fisher y proporciones); `broom` para ordenar resultados.  
**Opcionales:** `effectsize` para medidas de magnitud y `pwr` para planeación cuando haya un efecto mínimo y supuestos definidos.

> Prepara `stats` y los paquetes base de hipótesis. En un ejemplo ficticio de antes/después, conserva el ID para que la prueba sea pareada y reporta diferencia, intervalo y valor p cuando aplique. Verifica que el número de pares sea el correcto y que el cambio medio coincida con el promedio de las diferencias. Pregunta por el cambio mínimo de interés antes de interpretar el resultado.

### 07. Finanzas: gastos, costos, ingresos y margen

**Paquetes base:** `readxl`, `dplyr`, `lubridate`, `scales`.  
**Opcionales:** `writexl` para exportación; `fable` solo para pronóstico con suficiente histórico, como en el entorno 10.

> Prepara los paquetes base para conciliar ingresos, costos y gastos por mes y centro de costo. Prueba con ingresos de $1,000, costos directos de $600 y gastos de $150. Verifica margen bruto de $400 y resultado después de esos gastos de $250. Conserva moneda, signos y criterio de fecha; no mezcles cifras presupuestadas con reales.

### 08. Calidad: unidades defectuosas, defectos y datos discretos

**Paquetes base:** `qcc` para cartas de control de atributos y `stats` incluido para intervalos/modelos básicos.  
**Opcionales:** `ggplot2` si se necesita un Pareto personalizado. `binom` si se requieren métodos específicos de intervalos binomiales y no basta la alternativa base.

> Instala `qcc` y prueba una carta p con tamaños de muestra distintos para unidades defectuosas; verifica que la proporción global sea unidades defectuosas divididas por unidades inspeccionadas. Prepara otro ejemplo de defectos por unidad con oportunidad variable y prueba una carta u. Distingue unidades defectuosas de número de defectos. No uses límites de control como límites de especificación.

### 09. Inventarios, rotación y quiebres

**Paquetes base:** `dplyr`, `lubridate` y `readxl` o `readr`.  
**Opcionales:** `ggplot2` para rotación y quiebres por semana; `ABCanalysis` solo si aporta frente a calcular el acumulado con `dplyr`.

> Prepara los paquetes base para analizar entradas, salidas y saldo. Con saldo inicial 20, entrada 15 y salida 18, verifica saldo final 17. Prueba también un SKU sin movimientos y no confundas ausencia de registros con cero inventario.

### 10. Demanda y pronósticos

**Paquetes base:** `tsibble`, `fable` y `fabletools`; `stats` ya está disponible.  
**Opcionales:** `feasts` para diagnóstico de series, si lo necesito.

> Instala los paquetes de pronóstico y crea una serie mensual ficticia con fechas ordenadas. Reserva los tres últimos periodos y compara un modelo con un pronóstico ingenuo. Verifica que todas las fechas evaluadas sean posteriores a las de entrenamiento y muéstrame una métrica calculada solo en la reserva.

### 11. Mantenimiento, confiabilidad y vida útil

**Paquetes base:** `survival` (verifica si ya está disponible); `fitdistrplus` si necesito un ajuste paramétrico con censura.  
**Opcionales:** `ggplot2` para visualización personalizada.

> Prepara el entorno de confiabilidad y prueba un ejemplo con fallas y equipos que siguen operando al cierre. Valida que esos equipos no cuentan como fallas, que la curva comienza en uno y que no aumenta. No combines horas, ciclos y días sin convertir y documentar.

### 12. Grandes volúmenes y consultas locales

**Paquetes base:** `DBI` y `duckdb`.  
**Opcionales:** `data.table` para procesamiento en memoria si conviene. Deja integraciones ERP/API fuera de esta fase.

> Prepara un entorno para analizar CSV grandes localmente. Crea dos archivos sintéticos, ejecuta una consulta de agrupación con DuckDB y verifica el mismo total con R base. No conectes un ERP ni uses bases o credenciales reales.

### 13. Diseño de experimentos y mejora de procesos

**Paquetes base:** `DoE.base` y `stats` incluido.  
**Opcionales:** `FrF2` solo para diseños factoriales de dos niveles cuando se necesiten sus funciones.

> Prepara el entorno de experimentos. Crea un factorial ficticio 2×2 con dos réplicas y verifica ocho corridas y balance de niveles. Guarda el orden propuesto y muestra qué efectos serían estimables. No cambies parámetros de producción.

## Planeación, ingeniería industrial, estadística y otras áreas

En los casos **14 a 35**, el bloque citado es un prompt completo de instalación y validación. La línea de paquetes opcionales se consulta aparte: agrégalos solo si los necesitas.

### 14. Estadística descriptiva y exploratoria

**Paquetes base / incluidos en R:** dplyr, skimr, ggplot2.  
**Opcionales:** janitor para tablas de frecuencia.

> Prepara Statistics App para **estadística descriptiva y exploratoria** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, skimr, ggplot2**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con valores 10, 20, 30 y un dato faltante, calcula n válido 3, n faltante 1, media 20 y mediana 20. Genera histograma y diagrama de caja usando datos ficticios más amplios; informa unidad, denominador, rango e IQR. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 15. Planeación de producción: maximizar margen

**Paquetes base / incluidos en R:** lpSolve.  
**Opcionales:** ompr, ompr.roi y ROI.plugin.glpk solo para ampliar modelos lineales enteros tras validar disponibilidad.

> Prepara Statistics App para **planeación de producción: maximizar margen** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **lpSolve**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Define variables, objetivo y restricciones. Maximiza 40x + 30y con x+y≤10, x≤6 y ambas enteras no negativas. El óptimo esperado es x=6, y=4, margen 360. Confirma el estado del solucionador y vuelve a calcular cada restricción. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 16. Planeación de producción: minimizar costo

**Paquetes base / incluidos en R:** lpSolve.  
**Opcionales:** dplyr para preparar varias líneas, SKU y semanas.

> Prepara Statistics App para **planeación de producción: minimizar costo** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **lpSolve**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Minimiza 4x+7y, con demanda x+y≥10 y capacidad x≤6, ambas variables no negativas enteras. Verifica x=6, y=4, costo 52. Prueba también una demanda que exceda todas las capacidades y reporta que es infactible sin inventar un plan. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 17. Investigación de operaciones: programación por metas

**Paquetes base / incluidos en R:** lpSolve.  
**Opcionales:** ompr y un solucionador local compatible para modelos grandes.

> Prepara Statistics App para **investigación de operaciones: programación por metas** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **lpSolve**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Modela dos metas en conflicto, nivel de servicio y horas extra. Introduce desviaciones explícitas y aclara unidades y prioridades. Prueba un caso con meta de 100 unidades y capacidad 90: debe mostrar al menos 10 unidades de déficit, no violar la capacidad. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 18. Ingeniería industrial: balanceo y tiempos estándar

**Paquetes base / incluidos en R:** dplyr, igraph, lpSolve.  
**Opcionales:** ggplot2 para visualizar carga por estación.

> Prepara Statistics App para **ingeniería industrial: balanceo y tiempos estándar** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, igraph, lpSolve**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Modela tareas secuenciales de 2, 3 y 4 min con ciclo máximo de 5 min. Confirma que dos estaciones bastan con tareas 2+3 y 4, y verifica precedencias. Si no obtienes un plan factible, informa el bloqueo en vez de modificar el ciclo. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 19. Logística: transporte y asignación de embarques

**Paquetes base / incluidos en R:** lpSolve.  
**Opcionales:** dplyr y ggplot2 para tablas y visualización.

> Prepara Statistics App para **logística: transporte y asignación de embarques** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **lpSolve**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Usa costos unitarios [[1,5],[4,1]], capacidades 10 y 10 y demandas 10 y 10. Comprueba que el costo mínimo es 20 enviando por la diagonal. Informa unidades y no supongas que un modelo origen–destino resuelve rutas de vehículos con muchas paradas. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 20. Logística: redes, rutas y distancias

**Paquetes base / incluidos en R:** igraph.  
**Opcionales:** sf solo para geometría y un CRS apropiado; las distancias reales requieren datos de red aprobados.

> Prepara Statistics App para **logística: redes, rutas y distancias** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **igraph**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con red ficticia A–B=3, B–C=4 y A–C=10, comprueba camino A–B–C de 7. Reporta si hay nodos inaccesibles. Distingue distancia de red de distancia recta y no envíes direcciones a servicios externos. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 21. Logística y operaciones: simulación de colas

**Paquetes base / incluidos en R:** simmer.  
**Opcionales:** ggplot2 para visualización.

> Prepara Statistics App para **logística y operaciones: simulación de colas** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **simmer**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Simula dos arribos en tiempos 0 y 1 con servicio de 3 minutos y un servidor FIFO. Verifica que el segundo espera 2 minutos. Escala después con réplicas, semilla y escenarios; reporta tiempos de espera y utilización sin confundir simulación con resultados reales. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 22. Six Sigma: DMAIC, Pareto y capacidad

**Paquetes base / incluidos en R:** SixSigma, qcc.  
**Opcionales:** ggplot2 para una presentación de resultados; enlaza medición MSA y DOE si aplican.

> Prepara Statistics App para **six sigma: dmaic, pareto y capacidad** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **SixSigma, qcc**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Ordena causas ficticias 6, 3 y 1 y verifica 60% de la primera. Genera carta de control y calcula capacidad solo con un proceso estable y especificaciones definidas; para datos no normales explica el enfoque. Si calculas DPMO, valida cuántas oportunidades existen por unidad. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 23. Metrología: análisis del sistema de medición (MSA)

**Paquetes base / incluidos en R:** SixSigma.  
**Opcionales:** lme4 si corresponde un modelo de efectos mixtos y se justifica.

> Prepara Statistics App para **metrología: análisis del sistema de medición (msa)** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **SixSigma**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Prepara un estudio cruzado ficticio con piezas, dos operadores y dos réplicas. Valida que cada combinación tenga dos mediciones, distingue repetibilidad y reproducibilidad y documenta si reportas % de variación del estudio o % de tolerancia. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 24. Procesos: flujos, tiempos y cuellos de botella

**Paquetes base / incluidos en R:** dplyr, DiagrammeR.  
**Opcionales:** bupaR y processmapR si tienes bitácora con ID, actividad y marcas de tiempo.

> Prepara Statistics App para **procesos: flujos, tiempos y cuellos de botella** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, DiagrammeR**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con tres casos ficticios, dibuja el flujo y comprueba que no se unen eventos de expedientes distintos. En un caso con inicio 09:00 y fin 09:30 verifica 30 minutos de ciclo. Declara por separado espera y proceso; no inventes eventos faltantes. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 25. Modelos predictivos: regresión continua

**Paquetes base / incluidos en R:** dplyr, rsample, yardstick.  
**Opcionales:** ranger para comparar un bosque aleatorio con el modelo base; stats ya trae lm.

> Prepara Statistics App para **modelos predictivos: regresión continua** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, rsample, yardstick**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Predice tiempo de ciclo. Compara media de entrenamiento, regresión lineal y, si lo autorizo, ranger. Evalúa MAE/RMSE en la misma reserva; si hay fechas o lotes, divide por tiempo o grupo para que el modelo no vea sus respuestas de prueba. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 26. Logit: probabilidad de defecto, atraso o devolución

**Paquetes base / incluidos en R:** broom, rsample, pROC.  
**Opcionales:** brglm2 si detectas separación; stats ya incluye glm con familia binomial.

> Prepara Statistics App para **logit: probabilidad de defecto, atraso o devolución** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **broom, rsample, pROC**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con datos sintéticos y ambas clases, ajusta un logit, elige umbral sin mirar la reserva final y calcula matriz de confusión y AUC fuera de muestra. Comprueba probabilidades entre 0 y 1. Diferencia odds ratio de cambio de probabilidad y evita inferencias causales. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 27. Bayes: actualizar la tasa de defecto o devolución

**Paquetes base / incluidos en R:** ggplot2; stats ya incluye dbeta y qbeta.  
**Opcionales:** rstanarm solo si necesitas regresión bayesiana y tras verificar binarios y recursos; BayesFactor para comparar modelos apropiados, no es necesario para la actualización Beta.

> Prepara Statistics App para **bayes: actualizar la tasa de defecto o devolución** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **ggplot2; stats ya incluye dbeta y qbeta**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Usa un ejemplo Beta(2,18), 3 eventos en 20 inspecciones y confirma posterior Beta(5,35) con media 12.5%. Prueba un prior alternativo y compara intervalos creíbles. No instales Stan para este ejemplo. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 28. Datos categóricos e hipótesis de independencia

**Paquetes base / incluidos en R:** broom; stats ya incluye chisq.test, fisher.test y prop.test.  
**Opcionales:** effectsize para magnitud de asociación.

> Prepara Statistics App para **datos categóricos e hipótesis de independencia** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **broom; stats ya incluye chisq.test, fisher.test y prop.test**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con tabla ficticia 2×2, muestra totales y recuentos esperados. Si las celdas son escasas usa una prueba apropiada como Fisher. Reporta magnitud e incertidumbre y no trates observaciones repetidas de una misma unidad como independientes. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 29. Ingeniería de producto: DOE y comparación de tratamientos

**Paquetes base / incluidos en R:** DoE.base, emmeans.  
**Opcionales:** rsm para superficie de respuesta cuando el diseño lo permita.

> Prepara Statistics App para **ingeniería de producto: doe y comparación de tratamientos** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **DoE.base, emmeans**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Prepara un factorial ficticio 2×2 con dos réplicas; verifica ocho corridas, balance y plan de aleatorización/bloques. Ajusta efecto de factores e interacción si aplica. No cambies ajustes reales de máquina. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 30. Compras y proveedores: costo total, servicio y riesgo

**Paquetes base / incluidos en R:** dplyr, lubridate, readxl.  
**Opcionales:** ggplot2 para scorecard, lpSolve solo si hay que asignar volumen con restricciones.

> Prepara Statistics App para **compras y proveedores: costo total, servicio y riesgo** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, lubridate, readxl**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Compara dos proveedores ficticios con precio más flete y cumplimiento en entregas. Verifica costo total de 10 piezas a 8 más 15 de flete = 95. Mantén moneda, cantidades y tipo de servicio comparables; documenta pesos si hay un puntaje. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 31. Servicio al cliente y áreas administrativas: SLA

**Paquetes base / incluidos en R:** dplyr, lubridate, ggplot2.  
**Opcionales:** DiagrammeR para mostrar flujo o simmer para colas.

> Prepara Statistics App para **servicio al cliente y áreas administrativas: sla** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, lubridate, ggplot2**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Calcula tiempos de respuesta de tres casos ficticios, 10, 20 y 40 minutos, y cumplimiento de un SLA de 30: 2/3. Distingue horas hábiles de naturales, abiertos de cerrados y valores faltantes. No uses datos personales. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 32. Proyectos e ingeniería: dependencias y ruta crítica

**Paquetes base / incluidos en R:** igraph, dplyr.  
**Opcionales:** ggplot2 para Gantt; stats para Monte Carlo básico sin paquete adicional.

> Prepara Statistics App para **proyectos e ingeniería: dependencias y ruta crítica** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **igraph, dplyr**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Prueba una red ficticia donde A dura 2 y después se hacen B y C en paralelo, de 4 y 3. Confirma ruta crítica A→B y plazo de 6. Verifica que no haya ciclos; separa la ruta crítica de restricciones de disponibilidad de personas. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 33. Recursos humanos: capacidad, formación y horas

**Paquetes base / incluidos en R:** dplyr, lubridate, ggplot2.  
**Opcionales:** writexl si se entrega una tabla agregada.

> Prepara Statistics App para **recursos humanos: capacidad, formación y horas** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, lubridate, ggplot2**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con datos ficticios agregados por equipo, verifica 30 h de formación / 10 participantes = 3 h por persona. Evita evaluar o recomendar decisiones sobre individuos; no uses nombres ni variables sensibles y explica los denominadores. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 34. Seguridad y medio ambiente: tasas e indicadores

**Paquetes base / incluidos en R:** dplyr, ggplot2; stats ya incluye poisson.test.  
**Opcionales:** qcc si necesitas cartas compatibles con la oportunidad de exposición.

> Prepara Statistics App para **seguridad y medio ambiente: tasas e indicadores** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, ggplot2; stats ya incluye poisson.test**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Con datos sintéticos calcula 2 incidentes en 10,000 horas: 20 por 100,000 h. Comprueba que el multiplicador y las horas se mantengan iguales entre periodos. No uses el ejemplo para afirmar cumplimiento normativo. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

### 35. Finanzas y escenarios: sensibilidad y Monte Carlo

**Paquetes base / incluidos en R:** dplyr, ggplot2; stats alcanza para simular variables comunes.  
**Opcionales:** sensitivity para un estudio avanzado si se necesita.

> Prepara Statistics App para **finanzas y escenarios: sensibilidad y monte carlo** en mi proyecto de Windows. Comprueba qué ya está instalado; de la lista **dplyr, ggplot2; stats alcanza para simular variables comunes**, instala solo lo que falte desde CRAN en el entorno `renv` del proyecto, después de mostrarme el plan y recibir mi “sí”. No instales opcionales, no modifiques la biblioteca global ni la del MCP. Si falta el entorno del proyecto o un binario compatible, dime qué necesitas antes de cambiar nada. Carga y prueba los paquetes en una sesión nueva. **Prueba con datos ficticios:** Compara margen bajo escenarios de precio, costo y volumen. Verifica que 100 unidades a precio 20 y costo unitario 12 den margen 800 antes de costos fijos. Si simulas, registra semilla y relaciones entre variables; comprueba primero el caso sin incertidumbre. Devuelve versiones, evidencia de ejecución y el resultado esperado vs. el observado.

## Si aún no sabes cuál elegir

> Ayúdame a elegir un entorno para [decisión o tarea]. Mi archivo es [Excel o CSV], cada fila representa [ticket, pieza, turno u otro] y necesito entregar [resultado]. Recomienda una de las categorías de esta guía, con el menor número de paquetes. Separa lo que R ya trae, lo indispensable y lo opcional, y dame el prompt de instalación con una prueba y su resultado esperado. Todavía no instales nada.

**Empieza por un conjunto pequeño.** Para el primer caso Excel → tabla de producción → gráfica, elige **02**. Agrega **04** si necesitas más visualizaciones y **05**, **06** u **08** solo cuando la pregunta requiera estadística o control de calidad.

Fuentes: [CRAN: paquetes disponibles](https://cran.r-project.org/web/packages/available_packages_by_name.html), [entornos de proyectos con renv](https://rstudio.github.io/renv/), [distribuciones incluidas en R](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Distributions.html), [fitdistrplus](https://cran.r-project.org/web/packages/fitdistrplus/index.html), [qcc](https://cran.r-project.org/web/packages/qcc/index.html); [optimización e investigación de operaciones](https://cran.r-project.org/web/views/Optimization.html), [SixSigma](https://cran.r-project.org/web/packages/SixSigma/index.html), [simulación con simmer](https://cran.r-project.org/web/packages/simmer/index.html) y [ggplot2](https://cran.r-project.org/web/packages/ggplot2/index.html).

[Volver a la guía de inicio](guia-de-inicio.md) · [Prompts para hacer el análisis](prompts-de-uso.md)

**Ernesto MC Flores**
