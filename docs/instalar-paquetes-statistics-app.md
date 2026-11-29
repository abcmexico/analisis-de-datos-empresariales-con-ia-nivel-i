# Statistics App: prompts para elegir e instalar paquetes de R

**Usa esta guía antes de pedir el análisis.** Los paquetes se instalan en R, dentro del proyecto. No son módulos de RStudio ni se agregan al instalador del MCP.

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

## Si aún no sabes cuál elegir

> Ayúdame a elegir un entorno para [decisión o tarea]. Mi archivo es [Excel o CSV], cada fila representa [ticket, pieza, turno u otro] y necesito entregar [resultado]. Recomienda una de las categorías de esta guía, con el menor número de paquetes. Separa lo que R ya trae, lo indispensable y lo opcional, y dame el prompt de instalación con una prueba y su resultado esperado. Todavía no instales nada.

**Empieza por un conjunto pequeño.** Para el primer caso Excel → tabla de producción → gráfica, elige **02**. Agrega **04** si necesitas más visualizaciones y **05**, **06** u **08** solo cuando la pregunta requiera estadística o control de calidad.

Fuentes: [CRAN: paquetes disponibles](https://cran.r-project.org/web/packages/available_packages_by_name.html), [entornos de proyectos con renv](https://rstudio.github.io/renv/), [distribuciones incluidas en R](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/Distributions.html), [fitdistrplus](https://cran.r-project.org/web/packages/fitdistrplus/index.html), [qcc](https://cran.r-project.org/web/packages/qcc/index.html) y [ggplot2](https://cran.r-project.org/web/packages/ggplot2/index.html).

[Volver a la guía de inicio](guia-de-inicio.md) · [Prompts para hacer el análisis](prompts-de-uso.md)

**Ernesto MC Flores**
