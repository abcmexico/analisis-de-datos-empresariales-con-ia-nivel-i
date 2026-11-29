# Statistics App: guía para principiantes

Esta guía se puede seguir aunque nunca hayas trabajado con R. Cada ficha explica cuándo usar la herramienta, cómo practicar con datos inventados y qué debería salir. Si un nombre como `dplyr` no te resulta familiar, piensa en él como un conjunto de funciones para una tarea. No necesitas instalar todos los paquetes de la guía.

1. Abre los [casos prácticos y prompts de instalación](casos-practicos-statistics-app.md) y elige un número. Usa el **prompt A** para lo esencial o el **B** para incluir las opciones del caso.
2. Lee la ficha del mismo número y ejecuta el ejemplo una vez verificada la instalación. Los ejemplos se ejecutan en el entorno de tu proyecto, no en la biblioteca del MCP.
3. Contrasta la salida con el resultado escrito y con la [galería de resultados esperados](../assets/resultados-practicas-statistics-app.svg). Si no coincide, verifica el dato antes de usarlo en una decisión.

No se necesitan credenciales, cuentas de terceros ni datos reales para seguir las fichas. Los resultados son controles de práctica; no certifican una instalación en tu equipo.

## Índice

- [01. Importar Excel y CSV](#practica-01)
- [02. Limpiar y seleccionar con dplyr](#practica-02)
- [03. Datos faltantes y duplicados](#practica-03)
- [04. Pivotar y separar columnas](#practica-04)
- [05. Fechas, turnos y series](#practica-05)
- [06. Limpiar textos y SKU](#practica-06)
- [07. Factores y niveles de prioridad](#practica-07)
- [08. Estadística descriptiva por grupo](#practica-08)
- [09. Barras, histogramas y cajas](#practica-09)
- [10. Mapas de calor por turno y hora](#practica-10)
- [11. Anotaciones, barras de error y lollipop](#practica-11)
- [12. Animar datos temporales](#practica-12)
- [13. Prueba t pareada](#practica-13)
- [14. ANOVA: comparar tres grupos](#practica-14)
- [15. Chi-cuadrado y tablas de atributos](#practica-15)
- [16. Regresión lineal simple y múltiple](#practica-16)
- [17. Regresión logística y confusión](#practica-17)
- [18. Graficar ubicaciones con sf](#practica-18)
- [19. Tablas ejecutivas con gt](#practica-19)
- [20. App local y filtros con Shiny](#practica-20)
- [21. Dashboard App: reportes y tableros](#practica-21)
- [22. Apoyo con IA: sesión aislada y revisión](#practica-22)

<a name="practica-01"></a>

## 01. Importar Excel y CSV

**Cuándo usarlo.** Un archivo CSV es una tabla de texto; un Excel puede contener varias hojas. Importar significa leer esos datos en R, no cambiarlos. Empieza por contar filas y localizar celdas vacías.

**Cómo practicar.** Abre el CSV de práctica, o guárdalo como Excel desde tu hoja de cálculo y usa el lector correspondiente. La tercera fila no tiene valor: es NA, no cero. [Descargar el CSV de práctica](../ejemplos/importacion-principiantes.csv). Si ejecutas el ejemplo desde otra carpeta, cambia la ruta del archivo.

```r
d <- readr::read_csv('ejemplos/importacion-principiantes.csv', show_col_types = FALSE)
c(filas = nrow(d), validos = sum(!is.na(d$valor)), total = sum(d$valor, na.rm = TRUE))
```

**Comprueba.** 3 filas; 2 valores válidos; suma 30.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-01) · [Ver la galería; panel 01](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-02"></a>

## 02. Limpiar y seleccionar con dplyr

**Cuándo usarlo.** Filtrar quita filas de la vista de trabajo; seleccionar elige columnas. mutate permite agregar o transformar una columna. Guarda cada resultado en un objeto nuevo para no perder el original.

**Cómo practicar.** Conserva las ventas de 80 o más y marca sus estados. 50 queda fuera; 80 sí entra.

```r
d <- data.frame(venta = c(50,80,120), estado = c('p','c','c'))
a <- dplyr::filter(d, venta >= 80)
a <- dplyr::mutate(a, estado = ifelse(estado == 'c', 'cerrado', 'pendiente'))
print(dplyr::select(a, venta, estado)); sum(a$venta)
```

**Comprueba.** 2 filas; suma de las ventas filtradas: 200.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-02) · [Ver la galería; panel 02](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-03"></a>

## 03. Datos faltantes y duplicados

**Cuándo usarlo.** Un faltante no equivale a cero. Dos filas iguales son candidatas a una revisión, pero dos compras legítimas pueden tener la misma cantidad.

**Cómo practicar.** Cuenta los faltantes antes de limpiar. Marca copias exactas con el ID y valídalas antes de borrar algo.

```r
d <- data.frame(id = c(1,2,3,2), cantidad = c(5,8,NA,8))
c(faltantes = sum(is.na(d$cantidad)), duplicados = sum(duplicated(d)))
```

**Comprueba.** 1 faltante y 1 duplicado exacto identificados.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-03) · [Ver la galería; panel 03](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-04"></a>

## 04. Pivotar y separar columnas

**Cuándo usarlo.** Una tabla ancha tiene una columna por mes. Una tabla larga tiene una fila por sucursal y mes. La forma larga suele facilitar filtros, gráficas y comparaciones.

**Cómo practicar.** Identifica la combinación que distingue una fila. Si hay más de una fila por sucursal y mes, resuelve esa duplicación antes de volver al formato ancho.

```r
d <- data.frame(sucursal = c('NOR-01','SUR-02'), Ene = c(80,90), Feb = c(95,100))
l <- tidyr::pivot_longer(d, c(Ene,Feb), names_to = 'mes', values_to = 'ventas')
a <- tidyr::pivot_wider(l, names_from = mes, values_from = ventas)
c(largo = nrow(l), ancho = nrow(a))
```

**Comprueba.** 4 filas en largo y 2 filas al regresar a ancho.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-04) · [Ver la galería; panel 04](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-05"></a>

## 05. Fechas, turnos y series

**Cuándo usarlo.** Una fecha leída como texto puede ordenarse mal. Convierte el campo en fecha antes de dibujar una tendencia. Si incluye hora, confirma la zona horaria con el área de origen.

**Cómo practicar.** Ordena tres días consecutivos y comprueba el dato del último. No rellenes con cero un día no registrado.

```r
d <- data.frame(fecha = lubridate::ymd(c('2026-01-01','2026-01-02','2026-01-03')), piezas = c(80,95,110))
print(ggplot2::ggplot(d, ggplot2::aes(fecha, piezas)) + ggplot2::geom_line() + ggplot2::geom_point())
```

**Comprueba.** 3 días en orden; último valor 110 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-05) · [Ver la galería; panel 05](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-06"></a>

## 06. Limpiar textos y SKU

**Cuándo usarlo.** Un código puede parecer distinto por espacios o mayúsculas. Crea una columna normalizada y conserva la original para poder rastrear el dato.

**Cómo practicar.** Limpia los espacios y unifica a mayúsculas; compara los códigos antes de contar productos.

```r
original <- c(' sku-01 ', 'SKU-01', 'sku-02')
normal <- stringr::str_to_upper(stringr::str_squish(original))
print(data.frame(original, normal)); length(unique(normal))
```

**Comprueba.** 3 registros con 2 SKU distintos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-06) · [Ver la galería; panel 06](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-07"></a>

## 07. Factores y niveles de prioridad

**Cuándo usarlo.** Una categoría ordenada sigue un criterio de negocio. En prioridades, Crítica debe aparecer antes de Alta aunque el orden alfabético diga otra cosa.

**Cómo practicar.** Fija el orden y revisa las etiquetas del gráfico, sin alterar el número de tickets.

```r
d <- data.frame(prioridad = c('Normal','Crítica','Alta'), tickets = c(5,2,3))
d$prioridad <- forcats::fct_relevel(d$prioridad, 'Crítica','Alta','Normal')
print(ggplot2::ggplot(d, ggplot2::aes(prioridad, tickets)) + ggplot2::geom_col())
sum(d$tickets)
```

**Comprueba.** Orden Crítica → Alta → Normal; total 10 tickets.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-07) · [Ver la galería; panel 07](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-08"></a>

## 08. Estadística descriptiva por grupo

**Cuándo usarlo.** Un promedio sin el número de observaciones puede engañar. Reporta cuántos valores entraron al cálculo y cuántos faltaron en cada grupo.

**Cómo practicar.** Agrupa A y B, cuenta válidos y compara media y mediana. No sustituyas el faltante de B por cero.

```r
d <- data.frame(turno = rep(c('A','B'), each = 3), valor = c(10,20,30,5,15,NA))
dplyr::summarise(dplyr::group_by(d, turno), validos = sum(!is.na(valor)), faltantes = sum(is.na(valor)), media = mean(valor, na.rm = TRUE), mediana = median(valor, na.rm = TRUE))
```

**Comprueba.** Medias A=20 y B=10; válidos 3 y 2.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-08) · [Ver la galería; panel 08](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-09"></a>

## 09. Barras, histogramas y cajas

**Cuándo usarlo.** Usa barras para comparar grupos, un histograma para ver la distribución de una medición y una caja para comparar dispersión y mediana. Una barra de totales y un histograma no responden la misma pregunta.

**Cómo practicar.** Grafica tres totales por turno. Para histograma y caja usa mediciones individuales, no tres totales ya agregados.

```r
d <- data.frame(turno = c('A','B','C'), piezas = c(80,100,120))
print(ggplot2::ggplot(d, ggplot2::aes(turno, piezas)) + ggplot2::geom_col())
c(total = sum(d$piezas), mayor = max(d$piezas))
```

**Comprueba.** Barras suman 300 y el turno mayor tiene 120 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-09) · [Ver la galería; panel 09](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-10"></a>

## 10. Mapas de calor por turno y hora

**Cuándo usarlo.** En un mapa de calor, cada celda representa una combinación de dos categorías. El color ayuda a ver el patrón; el número permite comprobarlo.

**Cómo practicar.** Construye la tabla turno por hora y añade etiqueta a cada celda, indicando que la unidad es porcentaje.

```r
d <- expand.grid(hora = factor(1:3), turno = c('Mañana','Tarde'))
d$tasa <- c(2,3,2,4,9,5)
p <- ggplot2::ggplot(d, ggplot2::aes(hora, turno, fill = tasa))
print(p + ggplot2::geom_tile() + ggplot2::geom_text(ggplot2::aes(label = paste0(tasa, '%'))))
```

**Comprueba.** 6 celdas; máximo 9% en Tarde, segunda hora.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-10) · [Ver la galería; panel 10](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-11"></a>

## 11. Anotaciones, barras de error y lollipop

**Cuándo usarlo.** Las barras de error muestran un intervalo, pero no dicen por sí solas qué tipo de intervalo es. Una anotación señala un dato; una meta es un valor de comparación, no otro dato observado.

**Cómo practicar.** Dibuja la media de la línea A con el intervalo dado y una línea horizontal para la meta. Nombra el intervalo como ilustrativo.

```r
d <- data.frame(linea = 'A', media = 30, inf = 28, sup = 32)
print(ggplot2::ggplot(d, ggplot2::aes(linea, media)) + ggplot2::geom_point() + ggplot2::geom_errorbar(ggplot2::aes(ymin = inf, ymax = sup), width = 0.15) + ggplot2::geom_hline(yintercept = 25))
```

**Comprueba.** A=30 min; intervalo [28,32]; meta 25.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-11) · [Ver la galería; panel 11](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-12"></a>

## 12. Animar datos temporales

**Cuándo usarlo.** La animación puede mostrar el cambio a lo largo del tiempo. Incluye una vista estática: puede ser más fácil de leer o compartir.

**Cómo practicar.** Usa tres fechas y una escala constante. Renderiza un GIF local si ya instalaste los paquetes y verifica los extremos con la tabla.

```r
d <- data.frame(dia = 1:3, piezas = c(80,95,110))
p <- ggplot2::ggplot(d, ggplot2::aes(dia, piezas)) + ggplot2::geom_point() + gganimate::transition_time(dia)
anim <- gganimate::animate(p, renderer = gganimate::gifski_renderer())
gganimate::anim_save('produccion-ejemplo.gif', animation = anim)
```

**Comprueba.** Primer fotograma 80; último 110 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-12) · [Ver la galería; panel 12](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-13"></a>

## 13. Prueba t pareada

**Cuándo usarlo.** Usa una prueba pareada cuando las dos mediciones pertenecen a la misma pieza, línea o persona. Comparas diferencias dentro de cada par, no listas desconectadas.

**Cómo practicar.** El orden de antes y después define el signo. Comprueba la diferencia manual antes de interpretar el valor p.

```r
antes <- c(12,14,13,15); despues <- c(10,13,10,13)
print(mean(antes - despues)); stats::t.test(antes, despues, paired = TRUE)
```

**Comprueba.** 4 pares; reducción media 2 minutos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-13) · [Ver la galería; panel 13](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-14"></a>

## 14. ANOVA: comparar tres grupos

**Cuándo usarlo.** ANOVA compara medias de varios grupos. El resultado global no identifica qué pares difieren. Antes de generalizar, revisa el diseño, la independencia y los residuos.

**Cómo practicar.** Calcula medias de tres grupos ficticios. Usa el ajuste para aprender a leer la salida, no para afirmar un efecto en planta.

```r
d <- data.frame(grupo = factor(rep(c('A','B','C'), each = 3)), tiempo = c(8,9,10,10,11,12,13,14,15))
print(aggregate(tiempo ~ grupo, d, mean)); summary(stats::aov(tiempo ~ grupo, data = d))
```

**Comprueba.** Medias A=9, B=11, C=14; 3 grupos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-14) · [Ver la galería; panel 14](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-15"></a>

## 15. Chi-cuadrado y tablas de atributos

**Cuándo usarlo.** Chi-cuadrado compara recuentos observados contra los esperados si dos categorías fueran independientes. La prueba usa recuentos, no porcentajes ya calculados.

**Cómo practicar.** Arma una tabla por grupo y respuesta. Revisa esperados; si son pequeños, considera Fisher cuando corresponda.

```r
x <- matrix(c(12,8,8,12), nrow = 2, byrow = TRUE)
a <- stats::chisq.test(x); print(a$expected); print(sum(x))
```

**Comprueba.** 40 observaciones; 10 esperadas por celda bajo independencia.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-15) · [Ver la galería; panel 15](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-16"></a>

## 16. Regresión lineal simple y múltiple

**Cuándo usarlo.** La pendiente de una regresión lineal expresa cuánto cambia la respuesta estimada por unidad de la variable explicativa. Un ajuste perfecto en pocos datos ficticios no prueba capacidad predictiva.

**Cómo practicar.** Ajusta recta y comprueba coeficientes y pronóstico; x=5 queda fuera del intervalo de práctica y sirve solo como comprobación matemática.

```r
d <- data.frame(x = 1:4, y = c(5,8,11,14))
m <- stats::lm(y ~ x, data = d); print(coef(m)); predict(m, newdata = data.frame(x = 5))
```

**Comprueba.** Pendiente 3; pronóstico y=17 para x=5.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-16) · [Ver la galería; panel 16](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-17"></a>

## 17. Regresión logística y confusión

**Cuándo usarlo.** El logit estima probabilidades de un evento de dos resultados: por ejemplo, hubo defecto o no. Un coeficiente no es directamente un cambio de probabilidad. El modelo describe esta muestra; no demuestra causa ni rendimiento futuro.

**Cómo practicar.** Usa eventos y no eventos por grupo. Si deseas clasificar casos, separa datos de evaluación antes de decidir un umbral.

```r
d <- data.frame(grupo = c('A','B'), eventos = c(1,3), no_eventos = c(3,1))
m <- stats::glm(cbind(eventos, no_eventos) ~ grupo, family = stats::binomial(), data = d)
stats::predict(m, type = 'response')
```

**Comprueba.** A=25% y B=75% en este ejemplo.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-17) · [Ver la galería; panel 17](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-18"></a>

## 18. Graficar ubicaciones con sf

**Cuándo usarlo.** Un punto del mapa necesita coordenadas y un sistema de referencia. Longitud y latitud no son metros. El tipo de proyección importa cuando se quiere medir una distancia.

**Cómo practicar.** Grafica tres coordenadas ficticias. No envíes direcciones reales ni confundas el mapa con una ruta de transporte.

```r
d <- data.frame(lon = c(-99.1,-99.2,-99.3), lat = c(19.4,19.5,19.45))
puntos <- sf::st_as_sf(d, coords = c('lon','lat'), crs = 4326)
print(ggplot2::ggplot() + ggplot2::geom_sf(data = puntos)); nrow(puntos)
```

**Comprueba.** 3 puntos en la figura; CRS documentado.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-18) · [Ver la galería; panel 18](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-19"></a>

## 19. Tablas ejecutivas con gt

**Cuándo usarlo.** Una tabla ejecutiva debe hacer visible la unidad, el periodo y la comparación importante. Dar formato a una tasa no cambia su denominador ni su valor.

**Cómo practicar.** Muestra avances como porcentajes y guarda un HTML local. Si aplicas color, conserva las cifras legibles sin él.

```r
d <- data.frame(etapa = c('A','B','C'), avance = c(0.8,0.9,1))
t <- gt::fmt_percent(gt::gt(d), columns = avance, decimals = 0)
gt::gtsave(t, 'tabla-avance.html')
```

**Comprueba.** 3 filas; último valor 100%.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-19) · [Ver la galería; panel 19](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-20"></a>

## 20. App local y filtros con Shiny

**Cuándo usarlo.** Una app interactiva vuelve a calcular cuando cambias una selección. Prueba cada filtro contra un dato conocido antes de confiar en él. La práctica es local, no una publicación.

**Cómo practicar.** Con los datos A=80 y B=120, construye un selector y verifica B manualmente. Cierra el servidor local al finalizar la prueba.

```r
d <- c(A = 80, B = 120)
ui <- shiny::fluidPage(shiny::selectInput('turno', 'Turno', c('A','B')), shiny::textOutput('total'))
server <- function(input, output, session) {
  output$total <- shiny::renderText(unname(d[input$turno]))
}
shiny::runApp(shiny::shinyApp(ui, server), host = '127.0.0.1')
```

**Comprueba.** Al seleccionar B: 120; sin publicar.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-20) · [Ver la galería; panel 20](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-21"></a>

## 21. Dashboard App: reportes y tableros

**Cuándo usarlo.** Un reporte reproducible reúne el texto, los datos y el cálculo que los genera. La aplicación que renderiza se comprueba aparte de los paquetes de R usados por el documento.

**Cómo practicar.** Guarda el ejemplo como prueba-tablero.qmd, renderiza a HTML en una carpeta de práctica y abre el resultado. No publiques el archivo.

````markdown
---
title: 'Prueba de reporte'
format: html
---

```{r}
30 + 45
```
````

**Comprueba.** HTML renderizado con total 75.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-21) · [Ver la galería; panel 21](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-22"></a>

## 22. Apoyo con IA: sesión aislada y revisión

**Cuándo usarlo.** Una ayuda de IA puede sugerir código; sigue siendo necesario revisar los datos, los permisos y el resultado. La prueba de este caso comprueba la disponibilidad local del paquete, no una conexión a un proveedor.

**Cómo practicar.** Carga el paquete en el entorno aprobado. Evalúa la idea en un cálculo sintético por separado; no abras chat con proveedores, no actives credenciales ni uses archivos reales.

```r
stopifnot(requireNamespace('chattr', quietly = TRUE))
print(utils::packageVersion('chattr'))
stopifnot(sum(c(10,20)) == 30)
```

**Comprueba.** chattr carga; 0 solicitudes externas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-22) · [Ver la galería; panel 22](../assets/resultados-practicas-statistics-app.svg)
