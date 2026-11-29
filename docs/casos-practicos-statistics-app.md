# Casos prácticos de Statistics App

Estos 22 casos usan ejemplos originales y datos ficticios para practicar la instalación, validar paquetes y entender qué resultados buscar. Los resultados numéricos son criterios de referencia, no pruebas ejecutadas en tu computadora.

Elige un caso y copia **uno** de sus dos prompts. No instales todo el catálogo. Ningún caso requiere otro MCP. Quarto, cuando aplica, se comprueba por separado de sus paquetes R. Lee también [la guía general de instalación de paquetes](instalar-paquetes-statistics-app.md).

## Resultados de referencia

![Galería con 22 resultados de ejemplo, uno por caso, con cifras ficticias](../assets/resultados-practicas-statistics-app.svg)

Los paneles son una guía visual original de salidas esperadas, no ejecuciones en tu computadora.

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

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-01) · [Imagen del resultado esperado, panel 01](../assets/resultados-practicas-statistics-app.svg) · [CSV de práctica](../ejemplos/importacion-principiantes.csv).

**Base:** readxl, readr. **Opcionales:** janitor.

**Resultado esperado (panel 01):** 3 filas; 2 valores válidos; suma 30.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para importar excel y csv: readxl, readr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Lee un XLSX sintético con readxl::read_excel() y el CSV equivalente con readr::read_csv(). Usa tres filas y valores 10, 20 y NA. Verifica filas, tipos y que un faltante no se convierta en cero.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para importar excel y csv: base (readxl, readr) más opcionales (janitor). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Lee un XLSX sintético con readxl::read_excel() y el CSV equivalente con readr::read_csv(). Usa tres filas y valores 10, 20 y NA. Verifica filas, tipos y que un faltante no se convierta en cero. Prueba janitor::clean_names() sobre dos columnas con espacios.

<a name="practica-02"></a>
## 02. Limpiar y seleccionar con dplyr

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-02) · [Imagen del resultado esperado, panel 02](../assets/resultados-practicas-statistics-app.svg).

**Base:** dplyr. **Opcionales:** janitor, tidyr.

**Resultado esperado (panel 02):** 2 filas; suma de las ventas filtradas: 200.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para limpiar y seleccionar con dplyr: dplyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Con ventas 50, 80, 120, conserva las de al menos 80 con dplyr::filter() y recodifica un campo de estado con mutate(). Conserva el original.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para limpiar y seleccionar con dplyr: base (dplyr) más opcionales (janitor, tidyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Con ventas 50, 80, 120, conserva las de al menos 80 con dplyr::filter() y recodifica un campo de estado con mutate(). Conserva el original. Normaliza encabezados con janitor y separa campos mediante tidyr.

<a name="practica-03"></a>
## 03. Datos faltantes y duplicados

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-03) · [Imagen del resultado esperado, panel 03](../assets/resultados-practicas-statistics-app.svg).

**Base:** dplyr, tidyr. **Opcionales:** naniar.

**Resultado esperado (panel 03):** 1 faltante y 1 duplicado exacto identificados.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para datos faltantes y duplicados: dplyr, tidyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa cuatro registros; uno sin cantidad y otro repetido exacto. Distingue faltantes de ceros y duplicados exactos de eventos legítimos. No imputes automáticamente.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para datos faltantes y duplicados: base (dplyr, tidyr) más opcionales (naniar). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa cuatro registros; uno sin cantidad y otro repetido exacto. Distingue faltantes de ceros y duplicados exactos de eventos legítimos. No imputes automáticamente. Genera un gráfico de faltantes con naniar::vis_miss().

<a name="practica-04"></a>
## 04. Pivotar y separar columnas

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-04) · [Imagen del resultado esperado, panel 04](../assets/resultados-practicas-statistics-app.svg).

**Base:** tidyr. **Opcionales:** dplyr.

**Resultado esperado (panel 04):** 4 filas en largo y 2 filas al regresar a ancho.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para pivotar y separar columnas: tidyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte dos sucursales con columnas Ene y Feb mediante tidyr::pivot_longer(), y vuelve con pivot_wider(). Si existe código NOR-01, sepáralo con una función tidyr adecuada. Verifica claves antes de pivotar.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para pivotar y separar columnas: base (tidyr) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte dos sucursales con columnas Ene y Feb mediante tidyr::pivot_longer(), y vuelve con pivot_wider(). Si existe código NOR-01, sepáralo con una función tidyr adecuada. Verifica claves antes de pivotar. Usa dplyr para validar duplicados de sucursal-mes antes de pivotar.

<a name="practica-05"></a>
## 05. Fechas, turnos y series

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-05) · [Imagen del resultado esperado, panel 05](../assets/resultados-practicas-statistics-app.svg).

**Base:** lubridate, ggplot2. **Opcionales:** dplyr.

**Resultado esperado (panel 05):** 3 días en orden; último valor 110 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para fechas, turnos y series: lubridate, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte las fechas ISO usando lubridate::ymd() y grafica 80, 95 y 110 piezas en tres días consecutivos con ggplot2. Define zona horaria si importas fecha y hora, sin inferirla.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para fechas, turnos y series: base (lubridate, ggplot2) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte las fechas ISO usando lubridate::ymd() y grafica 80, 95 y 110 piezas en tres días consecutivos con ggplot2. Define zona horaria si importas fecha y hora, sin inferirla. Usa dplyr para resumir por día y verificar cada punto.

<a name="practica-06"></a>
## 06. Limpiar textos y SKU

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-06) · [Imagen del resultado esperado, panel 06](../assets/resultados-practicas-statistics-app.svg).

**Base:** stringr. **Opcionales:** dplyr.

**Resultado esperado (panel 06):** 3 registros con 2 SKU distintos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para limpiar textos y sku: stringr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Aplica stringr::str_squish() y str_to_upper() a los códigos ficticios “ sku-01 ”, “SKU-01” y “sku-02”. Retén original y normalizado.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para limpiar textos y sku: base (stringr) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Aplica stringr::str_squish() y str_to_upper() a los códigos ficticios “ sku-01 ”, “SKU-01” y “sku-02”. Retén original y normalizado. Cuenta SKU con dplyr::count() sin mezclar variantes sin justificar.

<a name="practica-07"></a>
## 07. Factores y niveles de prioridad

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-07) · [Imagen del resultado esperado, panel 07](../assets/resultados-practicas-statistics-app.svg).

**Base:** forcats, ggplot2. **Opcionales:** dplyr.

**Resultado esperado (panel 07):** Orden Crítica → Alta → Normal; total 10 tickets.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para factores y niveles de prioridad: forcats, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa forcats::fct_relevel() para mostrar Crítica, Alta, Normal en ese orden. Grafica 2, 3 y 5 tickets. Distingue el orden semántico del orden alfabético.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para factores y niveles de prioridad: base (forcats, ggplot2) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa forcats::fct_relevel() para mostrar Crítica, Alta, Normal en ese orden. Grafica 2, 3 y 5 tickets. Distingue el orden semántico del orden alfabético. Usa dplyr para comprobar que reordenar no alteró los recuentos.

<a name="practica-08"></a>
## 08. Estadística descriptiva por grupo

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-08) · [Imagen del resultado esperado, panel 08](../assets/resultados-practicas-statistics-app.svg).

**Base:** dplyr. **Opcionales:** skimr, ggplot2.

**Resultado esperado (panel 08):** Medias A=20 y B=10; válidos 3 y 2.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para estadística descriptiva por grupo: dplyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Resume A=(10,20,30), B=(5,15,NA) con dplyr::group_by()/summarise() y stats. Declara cuántos valores válidos y faltantes hay.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para estadística descriptiva por grupo: base (dplyr) más opcionales (skimr, ggplot2). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Resume A=(10,20,30), B=(5,15,NA) con dplyr::group_by()/summarise() y stats. Declara cuántos valores válidos y faltantes hay. Genera perfil con skimr y un gráfico por grupo con ggplot2.

<a name="practica-09"></a>
## 09. Barras, histogramas y cajas

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-09) · [Imagen del resultado esperado, panel 09](../assets/resultados-practicas-statistics-app.svg).

**Base:** ggplot2. **Opcionales:** patchwork, scales.

**Resultado esperado (panel 09):** Barras suman 300 y el turno mayor tiene 120 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para barras, histogramas y cajas: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Grafica barras de producción por turno 80, 100, 120; construye otra tabla de mediciones sintéticas para histograma y caja. Usa geom_col() para totales y muestra denominador/unidades en cada visual.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para barras, histogramas y cajas: base (ggplot2) más opcionales (patchwork, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Grafica barras de producción por turno 80, 100, 120; construye otra tabla de mediciones sintéticas para histograma y caja. Usa geom_col() para totales y muestra denominador/unidades en cada visual. Junta los tres gráficos con patchwork y verifica etiquetas con scales.

<a name="practica-10"></a>
## 10. Mapas de calor por turno y hora

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-10) · [Imagen del resultado esperado, panel 10](../assets/resultados-practicas-statistics-app.svg).

**Base:** ggplot2. **Opcionales:** tidyr, scales.

**Resultado esperado (panel 10):** 6 celdas; máximo 9% en Tarde, segunda hora.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para mapas de calor por turno y hora: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Haz un mapa turno×hora de 2×3 con ggplot2::geom_tile(). Usa tasas ficticias Mañana=(2,3,2)% y Tarde=(4,9,5)%; muestra números además del color. ggplot2 es nuestra implementación.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para mapas de calor por turno y hora: base (ggplot2) más opcionales (tidyr, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Haz un mapa turno×hora de 2×3 con ggplot2::geom_tile(). Usa tasas ficticias Mañana=(2,3,2)% y Tarde=(4,9,5)%; muestra números además del color. ggplot2 es nuestra implementación. Explicita celdas ausentes con tidyr y usa etiquetas porcentuales de scales.

<a name="practica-11"></a>
## 11. Anotaciones, barras de error y lollipop

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-11) · [Imagen del resultado esperado, panel 11](../assets/resultados-practicas-statistics-app.svg).

**Base:** ggplot2. **Opcionales:** ggrepel, scales.

**Resultado esperado (panel 11):** A=30 min; intervalo [28,32]; meta 25.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para anotaciones, barras de error y lollipop: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Dibuja una comparación de ciclos: media ficticia Línea A=30 minutos con intervalo explícito 28–32. Anota la meta en 25, identifica qué representa el intervalo y crea una vista lollipop para ranking.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para anotaciones, barras de error y lollipop: base (ggplot2) más opcionales (ggrepel, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Dibuja una comparación de ciclos: media ficticia Línea A=30 minutos con intervalo explícito 28–32. Anota la meta en 25, identifica qué representa el intervalo y crea una vista lollipop para ranking. Evita colisiones con ggrepel y formatea etiquetas con scales.

<a name="practica-12"></a>
## 12. Animar datos temporales

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-12) · [Imagen del resultado esperado, panel 12](../assets/resultados-practicas-statistics-app.svg).

**Base:** ggplot2, gganimate, gifski. **Opcionales:** scales.

**Resultado esperado (panel 12):** Primer fotograma 80; último 110 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para animar datos temporales: ggplot2, gganimate, gifski. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta una animación GIF local con producción de 80, 95 y 110 piezas en tres fechas, usando gganimate::transition_time() y su renderizador GIF. Verifica primer y último fotograma, y genera una vista estática accesible.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para animar datos temporales: base (ggplot2, gganimate, gifski) más opcionales (scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta una animación GIF local con producción de 80, 95 y 110 piezas en tres fechas, usando gganimate::transition_time() y su renderizador GIF. Verifica primer y último fotograma, y genera una vista estática accesible. Usa scales para unidades legibles y comprueba que no cambian entre cuadros.

<a name="practica-13"></a>
## 13. Prueba t pareada

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-13) · [Imagen del resultado esperado, panel 13](../assets/resultados-practicas-statistics-app.svg).

**Base:** stats (incluido en R). **Opcionales:** broom, effectsize.

**Resultado esperado (panel 13):** 4 pares; reducción media 2 minutos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para prueba t pareada: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta t.test(antes, despues, paired=TRUE) para cuatro pares: antes 12, 14, 13, 15; después 10, 13, 10, 13. Verifica el signo y que hay cuatro pares; no generalices desde esta muestra ficticia.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para prueba t pareada: base (stats (incluido en R)) más opcionales (broom, effectsize). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta t.test(antes, despues, paired=TRUE) para cuatro pares: antes 12, 14, 13, 15; después 10, 13, 10, 13. Verifica el signo y que hay cuatro pares; no generalices desde esta muestra ficticia. Tabula el resultado con broom y reporta un tamaño de efecto apropiado con effectsize.

<a name="practica-14"></a>
## 14. ANOVA: comparar tres grupos

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-14) · [Imagen del resultado esperado, panel 14](../assets/resultados-practicas-statistics-app.svg).

**Base:** stats (incluido en R). **Opcionales:** broom, emmeans.

**Resultado esperado (panel 14):** Medias A=9, B=11, C=14; 3 grupos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para anova: comparar tres grupos: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa tiempos ficticios A=(8,9,10), B=(10,11,12), C=(13,14,15). Ajusta stats::aov(), revisa residuos e informa que el test global no identifica por sí solo los pares distintos.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para anova: comparar tres grupos: base (stats (incluido en R)) más opcionales (broom, emmeans). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa tiempos ficticios A=(8,9,10), B=(10,11,12), C=(13,14,15). Ajusta stats::aov(), revisa residuos e informa que el test global no identifica por sí solo los pares distintos. Presenta la tabla con broom y, si procede, contrastes ajustados con emmeans.

<a name="practica-15"></a>
## 15. Chi-cuadrado y tablas de atributos

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-15) · [Imagen del resultado esperado, panel 15](../assets/resultados-practicas-statistics-app.svg).

**Base:** stats (incluido en R). **Opcionales:** broom, effectsize.

**Resultado esperado (panel 15):** 40 observaciones; 10 esperadas por celda bajo independencia.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para chi-cuadrado y tablas de atributos: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla ficticia A=(12 sí,8 no), B=(8 sí,12 no). Comprueba recuentos esperados todos de 10 y ejecuta chisq.test(); si aplicas o no corrección de continuidad, documéntalo. Usa Fisher cuando sea apropiado.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para chi-cuadrado y tablas de atributos: base (stats (incluido en R)) más opcionales (broom, effectsize). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla ficticia A=(12 sí,8 no), B=(8 sí,12 no). Comprueba recuentos esperados todos de 10 y ejecuta chisq.test(); si aplicas o no corrección de continuidad, documéntalo. Usa Fisher cuando sea apropiado. Tabula con broom y reporta V de Cramér con effectsize.

<a name="practica-16"></a>
## 16. Regresión lineal simple y múltiple

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-16) · [Imagen del resultado esperado, panel 16](../assets/resultados-practicas-statistics-app.svg).

**Base:** stats (incluido en R), ggplot2. **Opcionales:** broom, rsample.

**Resultado esperado (panel 16):** Pendiente 3; pronóstico y=17 para x=5.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para regresión lineal simple y múltiple: stats (incluido en R), ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Para x=1,2,3,4 y y=5,8,11,14, usa stats::lm() como prueba de humo; predice x=5. Después agrega una planta ficticia como variable categórica y explica supuestos; no uses el ajuste perfecto como prueba de validez.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para regresión lineal simple y múltiple: base (stats (incluido en R), ggplot2) más opcionales (broom, rsample). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Para x=1,2,3,4 y y=5,8,11,14, usa stats::lm() como prueba de humo; predice x=5. Después agrega una planta ficticia como variable categórica y explica supuestos; no uses el ajuste perfecto como prueba de validez. Usa broom para resumir el modelo y rsample para evaluar una muestra aparte en un ejemplo mayor.

<a name="practica-17"></a>
## 17. Regresión logística y confusión

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-17) · [Imagen del resultado esperado, panel 17](../assets/resultados-practicas-statistics-app.svg).

**Base:** stats (incluido en R). **Opcionales:** broom, pROC.

**Resultado esperado (panel 17):** A=25% y B=75% en este ejemplo.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para regresión logística y confusión: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ajusta glm(...,family=binomial()) a dos grupos: A 1 evento de 4; B 3 de 4. Verifica probabilidades 0.25 y 0.75 para la prueba sintética; no interpretes como efectos causales ni como evaluación predictiva.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para regresión logística y confusión: base (stats (incluido en R)) más opcionales (broom, pROC). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ajusta glm(...,family=binomial()) a dos grupos: A 1 evento de 4; B 3 de 4. Verifica probabilidades 0.25 y 0.75 para la prueba sintética; no interpretes como efectos causales ni como evaluación predictiva. Usa broom y genera ROC con pROC solo en un conjunto de prueba adicional con ambos resultados.

<a name="practica-18"></a>
## 18. Graficar ubicaciones con sf

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-18) · [Imagen del resultado esperado, panel 18](../assets/resultados-practicas-statistics-app.svg).

**Base:** sf, ggplot2. **Opcionales:** scales.

**Resultado esperado (panel 18):** 3 puntos en la figura; CRS documentado.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para graficar ubicaciones con sf: sf, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea tres puntos sintéticos usando sf::st_as_sf() y un CRS explícito. Dibuja con geom_sf(). No uses ni geocodifiques domicilios reales. Una distancia plana requiere la proyección adecuada.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para graficar ubicaciones con sf: base (sf, ggplot2) más opcionales (scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea tres puntos sintéticos usando sf::st_as_sf() y un CRS explícito. Dibuja con geom_sf(). No uses ni geocodifiques domicilios reales. Una distancia plana requiere la proyección adecuada. Usa scales para etiquetas de unidades; comprueba sistema de referencia.

<a name="practica-19"></a>
## 19. Tablas ejecutivas con gt

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-19) · [Imagen del resultado esperado, panel 19](../assets/resultados-practicas-statistics-app.svg).

**Base:** gt, gtExtras. **Opcionales:** DT.

**Resultado esperado (panel 19):** 3 filas; último valor 100%.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para tablas ejecutivas con gt: gt, gtExtras. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla HTML local de avances 80%, 90%, 100% con gt, y usa gtExtras para destacar el intervalo sin cambiar cifras. Comprueba los valores en el HTML local.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para tablas ejecutivas con gt: base (gt, gtExtras) más opcionales (DT). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla HTML local de avances 80%, 90%, 100% con gt, y usa gtExtras para destacar el intervalo sin cambiar cifras. Comprueba los valores en el HTML local. Con DT, prueba búsqueda local sin servidor y verifica que filtra una fila esperada.

<a name="practica-20"></a>
## 20. App local y filtros con Shiny

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-20) · [Imagen del resultado esperado, panel 20](../assets/resultados-practicas-statistics-app.svg).

**Base:** shiny. **Opcionales:** DT, ggplot2.

**Resultado esperado (panel 20):** Al seleccionar B: 120; sin publicar.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para app local y filtros con shiny: shiny. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea y ejecuta una app local en 127.0.0.1 con filtro de turno: A=80, B=120. Comprueba que seleccionar B muestra 120. Usa solo datos sintéticos, no abras la red ni despliegues la app.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para app local y filtros con shiny: base (shiny) más opcionales (DT, ggplot2). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea y ejecuta una app local en 127.0.0.1 con filtro de turno: A=80, B=120. Comprueba que seleccionar B muestra 120. Usa solo datos sintéticos, no abras la red ni despliegues la app. Agrega una gráfica con ggplot2 y una tabla con DT; valida que ambos reflejan B.

<a name="practica-21"></a>
## 21. Dashboard App: reportes y tableros

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-21) · [Imagen del resultado esperado, panel 21](../assets/resultados-practicas-statistics-app.svg).

**Base:** knitr, rmarkdown. **Opcionales:** ggplot2, DT.

**Resultado esperado (panel 21):** HTML renderizado con total 75.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para dashboard app: reportes y tableros: knitr, rmarkdown. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Verifica que la aplicación Quarto ya está disponible y renderiza localmente un HTML que sume 30+45 usando un bloque R. La CLI de Quarto se comprueba aparte y no se instala con renv. No publiques ni instales motor PDF automáticamente.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para dashboard app: reportes y tableros: base (knitr, rmarkdown) más opcionales (ggplot2, DT). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Verifica que la aplicación Quarto ya está disponible y renderiza localmente un HTML que sume 30+45 usando un bloque R. La CLI de Quarto se comprueba aparte y no se instala con renv. No publiques ni instales motor PDF automáticamente. Incluye una gráfica ggplot2 y un filtro o buscador local de DT cuando aplique.

<a name="practica-22"></a>
## 22. Apoyo con IA: sesión aislada y revisión

**Archivos de referencia:** [Explicación y ejercicio para principiantes](guia-principiantes-statistics-app.md#practica-22) · [Imagen del resultado esperado, panel 22](../assets/resultados-practicas-statistics-app.svg).

**Base:** chattr. **Opcionales:** testthat.

**Resultado esperado (panel 22):** chattr carga; 0 solicitudes externas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para apoyo con ia: sesión aislada y revisión: chattr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Instala y comprueba localmente que chattr carga. No configures un proveedor, no leas credenciales y no hagas solicitudes externas. Valida un script sintético por separado; el piloto no depende de chattr.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para apoyo con ia: sesión aislada y revisión: base (chattr) más opcionales (testthat). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Instala y comprueba localmente que chattr carga. No configures un proveedor, no leas credenciales y no hagas solicitudes externas. Valida un script sintético por separado; el piloto no depende de chattr. Con testthat verifica tres aserciones sobre la función de ejemplo; no actives la IA.

