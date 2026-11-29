# Prompts de trabajo para usuarios

Ejemplos para trabajar con archivos Excel o CSV aprobados, hacer un análisis y comprobar el resultado. Para empezar, consulta la [guía de inicio](guia-de-inicio.md).

**¿Te faltan paquetes de Statistics App?** Primero usa los [prompts para elegir, instalar y probar paquetes de R](instalar-paquetes-statistics-app.md). Esta página es para hacer el análisis una vez preparado el proyecto.

## Cómo usar los prompts

Copia la regla común y después un prompt. Sustituye los valores entre corchetes. Si una palabra no te queda clara, pídele a Codex que te la explique con tu ejemplo. Los paquetes de abajo son candidatos, no una lista obligatoria ni una instalación ejecutada.

> **Regla común:** Trabajo en Windows con Codex local. Usa solo [carpeta del proyecto] y [archivo aprobado]. No cambies el original. Si falta una columna, unidad o supuesto importante, pregúntame. Si falta software o un paquete, muéstrame qué falta, para qué sirve y de dónde se obtiene; espera mi autorización antes de instalar. No uses credenciales, ni publiques ni subas archivos. Al terminar, dime qué ejecutaste realmente, dónde guardaste el resultado y una comprobación que yo pueda repetir. Si no pudiste ejecutar un paso, dilo.

## Statistics App

R ejecuta los cálculos y usa los paquetes. RStudio es el editor. Podemos comprobar que los paquetes del proyecto funcionan tanto en RStudio, si se usa, como desde Codex.

**R00 · Preparar paquetes por aplicación**
> Revisa [proyecto] y prepara solo los paquetes que faltan para [gráficas / Excel / estadística / control de proceso]. Confirma qué R ve Codex y qué R usa RStudio si está instalado. Dime si ya hay un entorno `renv`. Propón el conjunto mínimo desde CRAN, Bioconductor oficial si aplica, o una fuente aprobada. No actualices mi biblioteca global. Tras mi autorización, instala en el proyecto y prueba que cada paquete carga con un caso ficticio. Guarda o actualiza `renv.lock` si usamos renv y reporta las versiones.

**R01 · Mejorar gráficas: fuentes, paleta y exportación**
> Mejora esta gráfica de producción con una fuente legible disponible en Windows, colores distinguibles sin depender solo del color y unidades en los ejes. Usa `ggplot2` si aporta y solo propone paquetes adicionales de tipografía o paleta si hacen falta. Guarda PNG y SVG en [salidas], sin cambiar los datos; comprueba que leyenda y acentos se ven bien en ambos.

**R02 · Elegir y construir gráficos**
> Con [archivo], crea una gráfica de barras por línea, una de tendencia por día, un mapa de calor turno × hora y una matriz de correlación para variables cuantitativas pertinentes. En cada una indica qué pregunta responde y qué denominador usa. Para la correlación, muestra cuántas observaciones hay por par y no la interpretes como causa. Usa `ggplot2` o funciones disponibles; propone dependencias solo si hacen falta.

**R03 · Distribuciones**
> Evalúa si [variable] es compatible con Normal, Poisson u otra distribución razonable según el dato. Revisa si son medidas continuas, conteos o tasas; para conteos con distinta exposición, considera ese tiempo o volumen, y explica si hay sobredispersión. Usa gráficos de diagnóstico, compara ajustes apropiados y explica qué no permite concluir una prueba por sí sola. Empieza con `stats`.

**R04 · Pruebas de hipótesis**
> Quiero saber si [cambio] mejoró [métrica] por al menos [umbral útil]. Antes de elegir una prueba, pregunta si las muestras son independientes o pareadas, de qué unidades vienen y cómo fueron tomadas. Define la comparación, informa diferencia, intervalo de confianza, valor p si corresponde y relevancia operativa. Muestra qué pasa si alguna suposición no se sostiene.

**R05 · Excel y limpieza**
> Lee una copia de [archivo Excel] en [hoja]; propón `readxl` y `dplyr` si hacen falta. Identifica columnas, unidades, faltantes, fechas y duplicados; muestra filas de ejemplo solo con datos autorizados. Separa correcciones seguras de decisiones que debo tomar y entrega un CSV limpio aparte con conteo de filas antes y después.

**R06 · Calidad, SPC y capacidad**
> Con [mediciones ordenadas por tiempo], primero determina si son individuales, por subgrupo o atributos; elige una gráfica de control compatible y explica por qué. Identifica señales que debo investigar en planta. No confundas límites de control con especificaciones ni calcules capacidad como evidencia concluyente si el proceso no está estable. Propón `qcc` solo si mejora el flujo.

**R07 · OEE y Pareto de pérdidas**
> Calcula disponibilidad, rendimiento, calidad y OEE por turno con un ejemplo ficticio. Antes, confirma tiempo planificado, tiempo operativo, ciclo ideal y unidades buenas y totales. Identifica denominadores inválidos y no ocultes un indicador incoherente. Entrega un Pareto de minutos perdidos sin contar la misma pérdida dos veces. Verifica una fila a mano conmigo.

**R08 · Pronóstico y validación**
> Pronostica [demanda semanal] para [horizonte]. Deja el tramo final para evaluarlo en orden temporal; compara contra un pronóstico ingenuo y reporta un error e incertidumbre comprensibles. Propón paquetes de series solo si son necesarios. Explica cuándo sería peor usar la predicción que la regla actual.

**R09 · Experimentos**
> Diseña una prueba pequeña para comparar [factores] sobre [respuesta] sin detener la operación. Pregunta por límites, réplicas, lotes y qué sí podemos aleatorizar. Entrega una matriz y un plan de análisis que distinga asociación de evidencia causal. No cambies un parámetro real de la operación.

## Dashboard App

**Q00 · Preparar el entorno de reportes**
> Comprueba desde Codex si `quarto check` funciona y qué motor necesita [archivo .qmd]. Para código R revisa si están disponibles `knitr` y `rmarkdown` cuando corresponda; para Julia identifica el motor configurado y qué prepara el primer render. Indica qué requiere instalación o red y espera autorización. Después de aprobar, renderiza un HTML mínimo y dime dónde se abre.

**Q01 · Dashboard interactivo sin servidor**
> Crea un tablero HTML local con datos ficticios, tarjetas de producción y OEE, tendencia y un filtro de turno que funcione en el navegador sin Shiny. Prueba que el filtro afecta a los elementos previstos y compara “todos” y un turno contra sus totales manuales. Si no puedes verificar la interacción, dime cómo la pruebo. No publiques.

**Q02 · Tablero con recálculo**
> Necesito que el usuario cambie [supuesto] y recalcule [resultado]. Dime primero si basta una interacción en el navegador. Si solo se logra con ejecución en un servidor R, propón Shiny y explica qué tendría que estar disponible. No habilites un servicio ni abras puertos. Valida localmente con un caso conocido si lo autorizo.

**Q03 · Reporte semanal repetible**
> Crea un reporte con parámetros de semana y planta, basado en [fuente aprobada], con resumen ejecutivo, gráfica de tendencia, hallazgo y decisión pendiente. Renderiza dos combinaciones de prueba y comprueba que no se mezclan datos entre plantas. Conserva el `.qmd` y guarda cada salida con nombre distinto.

**Q04 · Word y PDF**
> Genera primero HTML. Para [Word o PDF] dime qué cambia y qué dependencia específica necesitarías si falta. Revisa títulos, tablas, acentos y páginas recortadas. Mantén el mismo dato y corte en todos los formatos. No instales el motor de PDF sin mi autorización.

**Q05 · Plantilla y control de calidad**
> Prepara una plantilla de reporte con portada, fecha de corte, definiciones de indicadores, fuentes y limitaciones. Señala y detén la entrega si un dato obligatorio falta. Verifica que no aparecen rutas personales ni detalles de prueba en el documento que verá el cliente.

**Q06 · Entrega offline**
> Verifica si puedo abrir este HTML en otra PC sin conexión. Identifica qué recursos, imágenes o bibliotecas deben viajar con él. Advierte si incluye datos subyacentes que el destinatario podría extraer del HTML. Prepara una salida local con datos ficticios y no publiques nada.

## Prospectiva App

**J00 · Preparar paquetes y reproducibilidad**
> Comprueba desde Codex qué Julia encuentra y ejecuta un cálculo simple sin paquetes nuevos. Para [aplicación], indica si basta la biblioteca estándar. Solo si es necesario, propón paquetes del registro aprobado y espera permiso para instalarlos. Usa un entorno del proyecto con `Project.toml` y `Manifest.toml`; anota la versión de Julia y verifica que se pueda repetir en otra PC.

**J01 · Escenarios base, favorable y adverso**
> Compara tres escenarios para [decisión]. Usa [volumen, precio, merma y costo] y confirma unidades y supuestos antes de calcular. Entrega una tabla con impacto vs. base y comprueba una fila a mano. No uses paquetes extra si el cálculo es directo.

**J02 · Sensibilidad y punto de equilibrio**
> Define el rango de [costo, volumen o merma] y explica de dónde salen sus límites. Muestra qué supuesto cambia la recomendación y en qué punto. Guarda datos y script, y prueba un extremo factible y otro fuera de rango.

**J03 · Simulación Monte Carlo**
> Estima la probabilidad de superar [tope de costo o plazo] con entradas ficticias. Explica por qué elegiste las distribuciones y si las entradas se relacionan. Usa semilla fija y reporta percentiles y una comprobación con un caso sin incertidumbre. Propón `Distributions.jl` solo si hace falta y no presentes los rangos como garantía.

**J04 · Optimización con restricciones**
> Evalúa cómo asignar [personal, turnos o capacidad] para minimizar [costo] respetando [demanda, horas y reglas]. Confirma qué nunca se puede violar. Resuelve primero un caso pequeño comprobable y explica cómo detectas un problema sin solución. Propón JuMP y un solucionador aprobado si se justifica. No implementes cambios en la operación.

**J05 · Simulación de colas y cuellos de botella**
> Compara [dos configuraciones] para fila, tiempo de espera, utilización y producción. Documenta llegadas, tiempos y duración de la simulación; prueba un caso casi sin cola y otro saturado. Separa lo que predice el modelo de lo que falta medir en piso.

**J06 · Cálculo repetible para Quarto**
> Genera una tabla de escenarios en un CSV nuevo para que Quarto la lea. Registra fecha, unidades y supuestos. Repite el cálculo con las mismas entradas y comprueba que los números coinciden. Empieza intercambiando CSV; solo incrusta código Julia en el `.qmd` si aporta al cliente.
