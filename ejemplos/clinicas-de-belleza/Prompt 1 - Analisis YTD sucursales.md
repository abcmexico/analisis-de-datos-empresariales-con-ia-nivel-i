# Prompt 1 — Análisis YTD de clínicas de belleza

## Caso de negocio

Eres el dueño de una cadena de clínicas de belleza. Necesitas entender el desempeño de tus sucursales, productos y servicios para identificar dónde estás creciendo, qué clínicas requieren atención y qué oportunidades pueden mejorar los ingresos. Esperas un análisis ejecutivo que puedas utilizar para tomar decisiones de negocio.

Usando el MCP de RStudio, carga el archivo de datos desde esta URL pública de GitHub:

`https://github.com/abcmexico/mcp-analisis-de-datos/blob/main/ejemplos/clinicas-de-belleza/2026%20-%20Ventas%20de%20cl%C3%ADnicas%20de%20belleza.xlsx`

Si el enlace no puede ser leído directamente, utiliza la URL raw equivalente:

`https://raw.githubusercontent.com/abcmexico/mcp-analisis-de-datos/main/ejemplos/clinicas-de-belleza/2026%20-%20Ventas%20de%20cl%C3%ADnicas%20de%20belleza.xlsx`

Carga la información en una variable y analiza el desempeño YTD de las sucursales.

Ejecuta todo el análisis mediante RStudio MCP. El código debe aparecer visiblemente en la consola de RStudio usando `rstudioapi::sendToConsole(..., execute = TRUE, echo = TRUE)`. Muestra inicio, progreso, advertencias, errores y finalización.

Genera un reporte ejecutivo HTML, claro y orientado a decisiones de negocio.

## Gráfica principal

Usa una gráfica lollipop horizontal con los meses en el eje Y. Muestra las ventas reales de cada mes y una misma línea central que represente el promedio mensual YTD. Indica qué meses estuvieron arriba o abajo del promedio y por cuánto.

Después selecciona únicamente las gráficas que ayuden a explicar los datos disponibles. Analiza:

- Qué sucursales venden más.
- Qué sucursales están creciendo.
- Qué sucursal necesita atención.
- Qué productos o servicios tienen mejor desempeño.
- Qué productos o servicios están creciendo.
- Qué tendencias, diferencias, concentraciones o relaciones importantes existen.

No uses una plantilla fija ni incluyas gráficas técnicas que no aporten. Usa gráficas de comparación, tendencia, distribución, correlación, concentración u otras solamente cuando ayuden a tomar una decisión. Usa una gráfica de burbujas únicamente si explica una relación relevante.

## Resumen ejecutivo

Debajo de las gráficas incluye:

- Sucursal con mayor venta acumulada YTD.
- Sucursal con mayor crecimiento.
- Sucursal que necesita mayor atención.
- Producto o servicio más vendido.
- Producto o servicio con mayor crecimiento.
- Promedio mensual YTD.
- Meses arriba y abajo del promedio.
- Principales oportunidades y riesgos.
- Recomendaciones concretas para el dueño.

Adapta las unidades a los datos disponibles, como pesos, piezas, servicios o pacientes.

Antes de entregar el HTML verifica datos, totales, periodo YTD, escalas, etiquetas, leyendas y renderizado. Asegúrate de que no haya gráficas truncadas, franjas blancas ni elementos ocultos. Entrega el HTML terminado y un enlace descargable verificable.

## Resultado esperado

Consulta o descarga el [reporte ejecutivo HTML del Prompt 1](./Prompt%201%20-%20Analisis%20YTD%20sucursales/Prompt%201%20-%20Analisis%20YTD%20sucursales%20-%20Resultado.html), junto con las visualizaciones incluidas en la misma carpeta.
