# Statistics App: guía para principiantes

Esta guía se puede seguir aunque nunca hayas trabajado con R. Cada ficha explica cuándo usar la herramienta, cómo practicar con datos inventados y qué debería salir. Si un nombre como `dplyr` no te resulta familiar, piensa en él como un conjunto de funciones para una tarea. No necesitas instalar todos los paquetes de la guía.

1. Abre los [casos prácticos y prompts de instalación](casos-practicos-statistics-app.md) y elige un número. Usa el **prompt A** para lo esencial o el **B** para incluir las opciones del caso.
2. Lee la ficha del mismo número y, una vez verificada la instalación, copia el **Prompt para Codex** que aparece debajo de **Cómo practicar**. No necesitas escribir código. Abre en Codex la carpeta de tu proyecto y usa solo archivos ficticios. Si falta un paquete, vuelve al prompt de instalación; no autorices cambios a la biblioteca del MCP.
3. Contrasta la salida con el resultado escrito y con la [galería de resultados esperados](../assets/resultados-practicas-statistics-app.svg). Si no coincide, verifica el dato antes de usarlo en una decisión.

No se necesitan credenciales, cuentas de terceros ni datos reales para seguir las fichas. Los resultados son controles de práctica; no certifican una instalación en tu equipo.

## Índice

| Casos 01 a 11 | Casos 12 a 22 |
| --- | --- |
| [01. Importar Excel y CSV](#practica-01) | [12. Animar datos temporales](#practica-12) |
| [02. Limpiar y seleccionar con dplyr](#practica-02) | [13. Prueba t pareada](#practica-13) |
| [03. Datos faltantes y duplicados](#practica-03) | [14. ANOVA: comparar tres grupos](#practica-14) |
| [04. Pivotar y separar columnas](#practica-04) | [15. Chi-cuadrado y tablas de atributos](#practica-15) |
| [05. Fechas, turnos y series](#practica-05) | [16. Regresión lineal simple y múltiple](#practica-16) |
| [06. Limpiar textos y SKU](#practica-06) | [17. Regresión logística y confusión](#practica-17) |
| [07. Factores y niveles de prioridad](#practica-07) | [18. Graficar ubicaciones con sf](#practica-18) |
| [08. Estadística descriptiva por grupo](#practica-08) | [19. Tablas ejecutivas con gt](#practica-19) |
| [09. Barras, histogramas y cajas](#practica-09) | [20. App local y filtros con Shiny](#practica-20) |
| [10. Mapas de calor por turno y hora](#practica-10) | [21. Dashboard App: reportes y tableros](#practica-21) |
| [11. Anotaciones, barras de error y lollipop](#practica-11) | [22. Apoyo con IA: sesión aislada y revisión](#practica-22) |

<a name="practica-01"></a>

## 01. Importar Excel y CSV

**Cuándo usarlo.** Un archivo CSV es una tabla de texto; un Excel puede contener varias hojas. Importar significa leer esos datos en R, no cambiarlos. Empieza por contar filas y localizar celdas vacías.

**Cómo practicar.** Abre el CSV de práctica, o guárdalo como Excel desde tu hoja de cálculo y usa el lector correspondiente. La tercera fila no tiene valor: es NA, no cero. [Descargar el CSV de práctica](../ejemplos/importacion-principiantes.csv). Descárgalo en la carpeta de tu proyecto antes de pegar el prompt.

**Prompt para Codex**

```text
En mi proyecto, abre el archivo importacion-principiantes.csv que descargué. Si te doy una copia en
Excel, abre esa en su lugar. Lee el archivo con el lector correspondiente, sin modificarlo. Dime
cuántas filas hay, cuántos valores están completos, cuántos faltan y cuánto suman los valores
completos. No conviertas la celda vacía en cero.
```

**Comprueba.** 3 filas; 2 valores válidos; suma 30.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-01) · [Ver la galería; panel 01](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-02"></a>

## 02. Limpiar y seleccionar con dplyr

**Cuándo usarlo.** Filtrar quita filas de la vista de trabajo; seleccionar elige columnas. mutate permite agregar o transformar una columna. Guarda cada resultado en un objeto nuevo para no perder el original.

**Cómo practicar.** Conserva las ventas de 80 o más y marca sus estados. 50 queda fuera; 80 sí entra.

**Prompt para Codex**

```text
Crea una tabla ficticia con ventas de 50, 80 y 120. Marca la primera pendiente y las otras dos
cerradas. Filtra las de al menos 80, muestra solo venta y estado, cuenta las filas y suma las
ventas. Conserva la tabla original.
```

**Comprueba.** 2 filas; suma de las ventas filtradas: 200.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-02) · [Ver la galería; panel 02](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-03"></a>

## 03. Datos faltantes y duplicados

**Cuándo usarlo.** Un faltante no equivale a cero. Dos filas iguales son candidatas a una revisión, pero dos compras legítimas pueden tener la misma cantidad.

**Cómo practicar.** Cuenta los faltantes antes de limpiar. Marca copias exactas con el ID y valídalas antes de borrar algo.

**Prompt para Codex**

```text
Crea cuatro registros de práctica: ID 1 con cantidad 5, ID 2 con 8, ID 3 sin cantidad y otra copia
exacta del ID 2 con 8. Señala el faltante y la fila repetida por separado. No borres ni rellenes
nada. Explícame la diferencia entre un faltante y un cero.
```

**Comprueba.** 1 faltante y 1 duplicado exacto identificados.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-03) · [Ver la galería; panel 03](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-04"></a>

## 04. Pivotar y separar columnas

**Cuándo usarlo.** Una tabla ancha tiene una columna por mes. Una tabla larga tiene una fila por sucursal y mes. La forma larga suele facilitar filtros, gráficas y comparaciones.

**Cómo practicar.** Identifica la combinación que distingue una fila. Si hay más de una fila por sucursal y mes, resuelve esa duplicación antes de volver al formato ancho.

**Prompt para Codex**

```text
Crea dos filas de ventas: Norte, enero 80 y febrero 95; Sur, enero 90 y febrero 100. Transforma la
tabla para que cada fila represente una sucursal y un mes. Comprueba que no se repita esa
combinación, vuelve al formato original y muestra ambos conteos de filas.
```

**Comprueba.** 4 filas en largo y 2 filas al regresar a ancho.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-04) · [Ver la galería; panel 04](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-05"></a>

## 05. Fechas, turnos y series

**Cuándo usarlo.** Una fecha leída como texto puede ordenarse mal. Convierte el campo en fecha antes de dibujar una tendencia. Si incluye hora, confirma la zona horaria con el área de origen.

**Cómo practicar.** Ordena tres días consecutivos y comprueba el dato del último. No rellenes con cero un día no registrado.

**Prompt para Codex**

```text
Crea tres registros ficticios con fechas del 1 al 3 de enero de 2026 y 80, 95 y 110 piezas. Trata
las fechas como fechas, ordénalas y genera una gráfica de línea con puntos. Identifica el último
valor y explica qué harías si faltara un día.
```

**Comprueba.** 3 días en orden; último valor 110 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-05) · [Ver la galería; panel 05](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-06"></a>

## 06. Limpiar textos y SKU

**Cuándo usarlo.** Un código puede parecer distinto por espacios o mayúsculas. Crea una columna normalizada y conserva la original para poder rastrear el dato.

**Cómo practicar.** Limpia los espacios y unifica a mayúsculas; compara los códigos antes de contar productos.

**Prompt para Codex**

```text
Normaliza estos SKU ficticios sin modificar su columna original: « sku-01 », «SKU-01» y «sku-02».
Quita espacios sobrantes, pasa los códigos a mayúsculas y muestra la comparación junto con el número
de códigos distintos.
```

**Comprueba.** 3 registros con 2 SKU distintos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-06) · [Ver la galería; panel 06](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-07"></a>

## 07. Factores y niveles de prioridad

**Cuándo usarlo.** Una categoría ordenada sigue un criterio de negocio. En prioridades, Crítica debe aparecer antes de Alta aunque el orden alfabético diga otra cosa.

**Cómo practicar.** Fija el orden y revisa las etiquetas del gráfico, sin alterar el número de tickets.

**Prompt para Codex**

```text
Genera una gráfica de barras con 2 tickets de prioridad Crítica, 3 de Alta y 5 de Normal. Ordena las
barras en ese orden aunque los datos lleguen revueltos. Muestra conteos, etiquetas y total, sin
depender solo del color.
```

**Comprueba.** Orden Crítica → Alta → Normal; total 10 tickets.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-07) · [Ver la galería; panel 07](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-08"></a>

## 08. Estadística descriptiva por grupo

**Cuándo usarlo.** Un promedio sin el número de observaciones puede engañar. Reporta cuántos valores entraron al cálculo y cuántos faltaron en cada grupo.

**Cómo practicar.** Agrupa A y B, cuenta válidos y compara media y mediana. No sustituyas el faltante de B por cero.

**Prompt para Codex**

```text
Resume por turno estos datos ficticios: A tiene 10, 20 y 30; B tiene 5, 15 y un valor faltante.
Muestra cuántos valores son válidos, cuántos faltan, la media y la mediana de cada turno. No
reemplaces el faltante por cero.
```

**Comprueba.** Medias A=20 y B=10; válidos 3 y 2.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-08) · [Ver la galería; panel 08](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-09"></a>

## 09. Barras, histogramas y cajas

**Cuándo usarlo.** Usa barras para comparar grupos, un histograma para ver la distribución de una medición y una caja para comparar dispersión y mediana. Una barra de totales y un histograma no responden la misma pregunta.

**Cómo practicar.** Grafica tres totales por turno. Para histograma y caja usa mediciones individuales, no tres totales ya agregados.

**Prompt para Codex**

```text
Haz una gráfica de barras con 80, 100 y 120 piezas en los turnos A, B y C. Verifica el total y el
turno mayor. Para comparar, inventa mediciones individuales y crea un histograma y una gráfica de
caja. Explícame qué pregunta responde cada gráfico.
```

**Comprueba.** Barras suman 300 y el turno mayor tiene 120 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-09) · [Ver la galería; panel 09](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-10"></a>

## 10. Mapas de calor por turno y hora

**Cuándo usarlo.** En un mapa de calor, cada celda representa una combinación de dos categorías. El color ayuda a ver el patrón; el número permite comprobarlo.

**Cómo practicar.** Construye la tabla turno por hora y añade etiqueta a cada celda, indicando que la unidad es porcentaje.

**Prompt para Codex**

```text
Crea un mapa de calor con tres horas por turno. Usa tasas de 2%, 3% y 2% para Mañana y 4%, 9% y 5%
para Tarde. Escribe el porcentaje en cada celda, además del color, y confirma qué turno y hora
tienen la tasa mayor.
```

**Comprueba.** 6 celdas; máximo 9% en Tarde, segunda hora.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-10) · [Ver la galería; panel 10](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-11"></a>

## 11. Anotaciones, barras de error y lollipop

**Cuándo usarlo.** Las barras de error muestran un intervalo, pero no dicen por sí solas qué tipo de intervalo es. Una anotación señala un dato; una meta es un valor de comparación, no otro dato observado.

**Cómo practicar.** Dibuja la media de la línea A con el intervalo dado y una línea horizontal para la meta. Nombra el intervalo como ilustrativo.

**Prompt para Codex**

```text
Grafica el tiempo medio ficticio de la línea A: 30 minutos, con intervalo ilustrativo de 28 a 32 y
meta de 25. Anota la meta y distingue el dato observado del intervalo. Para practicar lollipop,
agrega dos líneas ficticias y ordénalas por tiempo sin cambiar el dato de A.
```

**Comprueba.** A=30 min; intervalo [28,32]; meta 25.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-11) · [Ver la galería; panel 11](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-12"></a>

## 12. Animar datos temporales

**Cuándo usarlo.** La animación puede mostrar el cambio a lo largo del tiempo. Incluye una vista estática: puede ser más fácil de leer o compartir.

**Cómo practicar.** Usa tres fechas y una escala constante. Renderiza un GIF local si ya instalaste los paquetes y verifica los extremos con la tabla.

**Prompt para Codex**

```text
Genera una animación GIF de práctica con 80, 95 y 110 piezas en tres momentos. Mantén fija la escala
y guarda también una vista estática. Comprueba qué valores muestran el primer y último fotograma. Si
no puedes generar el GIF, muestra la vista estática y explica el bloqueo.
```

**Comprueba.** Primer fotograma 80; último 110 piezas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-12) · [Ver la galería; panel 12](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-13"></a>

## 13. Prueba t pareada

**Cuándo usarlo.** Usa una prueba pareada cuando las dos mediciones pertenecen a la misma pieza, línea o persona. Comparas diferencias dentro de cada par, no listas desconectadas.

**Cómo practicar.** El orden de antes y después define el signo. Comprueba la diferencia manual antes de interpretar el valor p.

**Prompt para Codex**

```text
Compara los tiempos de cuatro piezas antes y después: antes 12, 14, 13 y 15; después 10, 13, 10 y
13. Mantén los pares, calcula antes menos después y ejecuta la prueba t pareada. Dime el tamaño de
la muestra, el cambio promedio y qué no podemos concluir a partir de este ejemplo.
```

**Comprueba.** 4 pares; reducción media 2 minutos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-13) · [Ver la galería; panel 13](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-14"></a>

## 14. ANOVA: comparar tres grupos

**Cuándo usarlo.** ANOVA compara medias de varios grupos. El resultado global no identifica qué pares difieren. Antes de generalizar, revisa el diseño, la independencia y los residuos.

**Cómo practicar.** Calcula medias de tres grupos ficticios. Usa el ajuste para aprender a leer la salida, no para afirmar un efecto en planta.

**Prompt para Codex**

```text
Compara estos tiempos ficticios: A = 8, 9 y 10; B = 10, 11 y 12; C = 13, 14 y 15. Calcula las
medias, ejecuta ANOVA y revisa los residuos como ejercicio. Explícame por qué el resultado global no
señala por sí solo qué pares son distintos.
```

**Comprueba.** Medias A=9, B=11, C=14; 3 grupos.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-14) · [Ver la galería; panel 14](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-15"></a>

## 15. Chi-cuadrado y tablas de atributos

**Cuándo usarlo.** Chi-cuadrado compara recuentos observados contra los esperados si dos categorías fueran independientes. La prueba usa recuentos, no porcentajes ya calculados.

**Cómo practicar.** Arma una tabla por grupo y respuesta. Revisa esperados; si son pequeños, considera Fisher cuando corresponda.

**Prompt para Codex**

```text
Crea una tabla ficticia: grupo A, 12 sí y 8 no; grupo B, 8 sí y 12 no. Muestra los recuentos
observados y esperados bajo independencia. Ejecuta chi-cuadrado, indica si aplicaste corrección de
continuidad y explica brevemente cuándo considerarías Fisher.
```

**Comprueba.** 40 observaciones; 10 esperadas por celda bajo independencia.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-15) · [Ver la galería; panel 15](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-16"></a>

## 16. Regresión lineal simple y múltiple

**Cuándo usarlo.** La pendiente de una regresión lineal expresa cuánto cambia la respuesta estimada por unidad de la variable explicativa. Un ajuste perfecto en pocos datos ficticios no prueba capacidad predictiva.

**Cómo practicar.** Ajusta recta y comprueba coeficientes y pronóstico; x=5 queda fuera del intervalo de práctica y sirve solo como comprobación matemática.

**Prompt para Codex**

```text
Ajusta una recta a estos datos ficticios: X = 1, 2, 3 y 4; Y = 5, 8, 11 y 14. Muestra la pendiente,
la predicción para X = 5 y por qué es una extrapolación. Después, explica qué dato adicional
necesitarías para incluir la planta como segunda variable.
```

**Comprueba.** Pendiente 3; pronóstico y=17 para x=5.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-16) · [Ver la galería; panel 16](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-17"></a>

## 17. Regresión logística y confusión

**Cuándo usarlo.** El logit estima probabilidades de un evento de dos resultados: por ejemplo, hubo defecto o no. Un coeficiente no es directamente un cambio de probabilidad. El modelo describe esta muestra; no demuestra causa ni rendimiento futuro.

**Cómo practicar.** Usa eventos y no eventos por grupo. Si deseas clasificar casos, separa datos de evaluación antes de decidir un umbral.

**Prompt para Codex**

```text
Estima con una regresión logística la probabilidad de defecto en estos datos ficticios: grupo A, 1
de 4; grupo B, 3 de 4. Muestra las probabilidades estimadas. Explica por qué este ajuste no
demuestra causa ni sirve por sí solo para medir qué tan bien clasificará casos nuevos.
```

**Comprueba.** A=25% y B=75% en este ejemplo.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-17) · [Ver la galería; panel 17](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-18"></a>

## 18. Graficar ubicaciones con sf

**Cuándo usarlo.** Un punto del mapa necesita coordenadas y un sistema de referencia. Longitud y latitud no son metros. El tipo de proyección importa cuando se quiere medir una distancia.

**Cómo practicar.** Grafica tres coordenadas ficticias. No envíes direcciones reales ni confundas el mapa con una ruta de transporte.

**Prompt para Codex**

```text
Dibuja tres puntos ficticios con estas parejas de longitud y latitud: −99.1 y 19.4; −99.2 y 19.5;
−99.3 y 19.45. Declara el sistema de coordenadas que usaste y verifica que aparezcan los tres
puntos. No busques domicilios ni calcules distancias en metros directamente a partir de los grados.
```

**Comprueba.** 3 puntos en la figura; CRS documentado.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-18) · [Ver la galería; panel 18](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-19"></a>

## 19. Tablas ejecutivas con gt

**Cuándo usarlo.** Una tabla ejecutiva debe hacer visible la unidad, el periodo y la comparación importante. Dar formato a una tasa no cambia su denominador ni su valor.

**Cómo practicar.** Muestra avances como porcentajes y guarda un HTML local. Si aplicas color, conserva las cifras legibles sin él.

**Prompt para Codex**

```text
Crea una tabla ejecutiva con tres etapas: A al 80%, B al 90% y C al 100%. Guárdala como HTML local.
Verifica que abra, tenga tres filas y que el formato de porcentaje no cambie las cifras. Si usas
color, conserva los números visibles.
```

**Comprueba.** 3 filas; último valor 100%.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-19) · [Ver la galería; panel 19](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-20"></a>

## 20. App local y filtros con Shiny

**Cuándo usarlo.** Una app interactiva vuelve a calcular cuando cambias una selección. Prueba cada filtro contra un dato conocido antes de confiar en él. La práctica es local, no una publicación.

**Cómo practicar.** Con los datos A=80 y B=120, construye un selector y verifica B manualmente. Cierra el servidor local al finalizar la prueba.

**Prompt para Codex**

```text
Crea una app de práctica con un selector de turno: A tiene 80 piezas y B tiene 120. Ejecútala solo
localmente, verifica que elegir B muestre 120 y dime cómo detenerla. No publiques ni habilites
acceso desde la red. Si no puedes probar el selector, dilo.
```

**Comprueba.** Al seleccionar B: 120; sin publicar.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-20) · [Ver la galería; panel 20](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-21"></a>

## 21. Dashboard App: reportes y tableros

**Cuándo usarlo.** Un reporte reproducible reúne el texto, los datos y el cálculo que los genera. La aplicación que renderiza se comprueba aparte de los paquetes de R usados por el documento.

**Cómo practicar.** Guarda el ejemplo como prueba-tablero.qmd, renderiza a HTML en una carpeta de práctica y abre el resultado. No publiques el archivo.

**Prompt para Codex**

```text
Crea un reporte de práctica con Dashboard App en una carpeta del proyecto. Debe sumar 30 y 45 al
generarse, no llevar el total escrito a mano. Renderiza a HTML, confirma que el reporte abre y dime
dónde encontrar el total. No publiques nada.
```

**Comprueba.** HTML renderizado con total 75.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-21) · [Ver la galería; panel 21](../assets/resultados-practicas-statistics-app.svg)

<a name="practica-22"></a>

## 22. Apoyo con IA: sesión aislada y revisión

**Cuándo usarlo.** Una ayuda de IA puede sugerir código; sigue siendo necesario revisar los datos, los permisos y el resultado. La prueba de este caso comprueba la disponibilidad local del paquete, no una conexión a un proveedor.

**Cómo practicar.** Carga el paquete en el entorno aprobado. Evalúa la idea en un cálculo sintético por separado; no abras chat con proveedores, no actives credenciales ni uses archivos reales.

**Prompt para Codex**

```text
En este proyecto de práctica, comprueba si chattr está instalado y si puede cargar localmente.
Muestra la versión si la encuentras. No configures un proveedor, no busques credenciales ni hagas
solicitudes externas. Por separado, verifica que un cálculo ficticio de 10 más 20 dé 30.
```

**Comprueba.** chattr carga; 0 solicitudes externas.

[Ir a los prompts de este caso](casos-practicos-statistics-app.md#practica-22) · [Ver la galería; panel 22](../assets/resultados-practicas-statistics-app.svg)
