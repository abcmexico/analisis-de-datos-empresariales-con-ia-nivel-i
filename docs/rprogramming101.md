# Casos de Statistics App inspirados en R Programming 101

Selección temática de tutoriales públicos de [R Programming 101](https://www.youtube.com/@RProgramming101). Los enlaces identifican los videos de referencia; no es una revisión de todas las publicaciones ni una transcripción. Los ejemplos, paquetes seleccionados y resultados numéricos son **adaptaciones originales con datos ficticios**; un paquete complementario listado aquí no se atribuye al video salvo que su descripción pública lo confirme. Los resultados indicados son criterios de aceptación, no evidencia de que tu instalación ya funciona.

Elige un caso y copia **uno** de sus dos prompts. No instales todo el catálogo. Ningún caso requiere otro MCP. Quarto, cuando aplica, se comprueba por separado de sus paquetes R. Lee también [la guía general de instalación de paquetes](instalar-paquetes-statistics-app.md).

## Resultados de referencia

![Galería con 22 resultados de ejemplo, uno por caso, con cifras ficticias](../assets/rprogramming101-resultados.svg)

Los paneles son una guía visual original de salidas esperadas, no capturas del canal ni ejecuciones en tu computadora.

## Índice

- [01. Importar Excel y CSV](#r101-01)
- [02. Limpiar y seleccionar con dplyr](#r101-02)
- [03. Datos faltantes y duplicados](#r101-03)
- [04. Pivotar y separar columnas](#r101-04)
- [05. Fechas, turnos y series](#r101-05)
- [06. Limpiar textos y SKU](#r101-06)
- [07. Factores y niveles de prioridad](#r101-07)
- [08. Estadística descriptiva por grupo](#r101-08)
- [09. Barras, histogramas y cajas](#r101-09)
- [10. Mapas de calor por turno y hora](#r101-10)
- [11. Anotaciones, barras de error y lollipop](#r101-11)
- [12. Animar datos temporales](#r101-12)
- [13. Prueba t pareada](#r101-13)
- [14. ANOVA: comparar tres grupos](#r101-14)
- [15. Chi-cuadrado y tablas de atributos](#r101-15)
- [16. Regresión lineal simple y múltiple](#r101-16)
- [17. Regresión logística y confusión](#r101-17)
- [18. Graficar ubicaciones con sf](#r101-18)
- [19. Tablas ejecutivas con gt](#r101-19)
- [20. App local y filtros con Shiny](#r101-20)
- [21. Dashboard App: reportes y tableros](#r101-21)
- [22. Apoyo con IA: sesión aislada y revisión](#r101-22)

<a name="r101-01"></a>
## 01. Importar Excel y CSV

**Videos de referencia:** [Importar Excel y gestionar faltantes](https://www.youtube.com/watch?v=UYJysvFfG-I) · [importar datos e instalar paquetes](https://www.youtube.com/watch?v=e8B9YU_M5FM).

**Base:** readxl, readr. **Opcionales:** janitor.

**Resultado esperado (panel 01):** 3 filas; 2 valores válidos; suma 30.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para importar excel y csv: readxl, readr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Lee un XLSX sintético con readxl::read_excel() y el CSV equivalente con readr::read_csv(). Usa tres filas y valores 10, 20 y NA. Verifica filas, tipos y que un faltante no se convierta en cero.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para importar excel y csv: base (readxl, readr) más opcionales (janitor). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Lee un XLSX sintético con readxl::read_excel() y el CSV equivalente con readr::read_csv(). Usa tres filas y valores 10, 20 y NA. Verifica filas, tipos y que un faltante no se convierta en cero. Prueba janitor::clean_names() sobre dos columnas con espacios.

<a name="r101-02"></a>
## 02. Limpiar y seleccionar con dplyr

**Videos de referencia:** [Limpiar con dplyr](https://www.youtube.com/watch?v=uoqFm1Jyyvw) · [seleccionar y filtrar](https://www.youtube.com/watch?v=nRtp7wSEtJA) · [renombrar](https://www.youtube.com/watch?v=q_ax_aG6ZdQ) · [recodificar](https://www.youtube.com/watch?v=KQuPsYHG1TI) · [filtros](https://www.youtube.com/watch?v=pU10ghMvAuM).

**Base:** dplyr. **Opcionales:** janitor, tidyr.

**Resultado esperado (panel 02):** 2 filas; suma de las ventas filtradas: 200.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para limpiar y seleccionar con dplyr: dplyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Con ventas 50, 80, 120, conserva las de al menos 80 con dplyr::filter() y recodifica un campo de estado con mutate(). Conserva el original.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para limpiar y seleccionar con dplyr: base (dplyr) más opcionales (janitor, tidyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Con ventas 50, 80, 120, conserva las de al menos 80 con dplyr::filter() y recodifica un campo de estado con mutate(). Conserva el original. Normaliza encabezados con janitor y separa campos mediante tidyr.

<a name="r101-03"></a>
## 03. Datos faltantes y duplicados

**Videos de referencia:** [Limpieza y datos faltantes](https://www.youtube.com/watch?v=sV5lwAJ7vnQ) · [control de NA al importar](https://www.youtube.com/watch?v=UYJysvFfG-I).

**Base:** dplyr, tidyr. **Opcionales:** naniar.

**Resultado esperado (panel 03):** 1 faltante y 1 duplicado exacto identificados.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para datos faltantes y duplicados: dplyr, tidyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa cuatro registros; uno sin cantidad y otro repetido exacto. Distingue faltantes de ceros y duplicados exactos de eventos legítimos. No imputes automáticamente.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para datos faltantes y duplicados: base (dplyr, tidyr) más opcionales (naniar). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa cuatro registros; uno sin cantidad y otro repetido exacto. Distingue faltantes de ceros y duplicados exactos de eventos legítimos. No imputes automáticamente. Genera un gráfico de faltantes con naniar::vis_miss().

<a name="r101-04"></a>
## 04. Pivotar y separar columnas

**Videos de referencia:** [Pivotar a largo](https://www.youtube.com/watch?v=odXz0_y4tjg) · [pivotar a ancho](https://www.youtube.com/watch?v=xOipLOxGrzU) · [separar y unir columnas](https://www.youtube.com/watch?v=WfvBXMkm3as).

**Base:** tidyr. **Opcionales:** dplyr.

**Resultado esperado (panel 04):** 4 filas en largo y 2 filas al regresar a ancho.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para pivotar y separar columnas: tidyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte dos sucursales con columnas Ene y Feb mediante tidyr::pivot_longer(), y vuelve con pivot_wider(). Si existe código NOR-01, sepáralo con una función tidyr adecuada. Verifica claves antes de pivotar.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para pivotar y separar columnas: base (tidyr) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte dos sucursales con columnas Ene y Feb mediante tidyr::pivot_longer(), y vuelve con pivot_wider(). Si existe código NOR-01, sepáralo con una función tidyr adecuada. Verifica claves antes de pivotar. Usa dplyr para validar duplicados de sucursal-mes antes de pivotar.

<a name="r101-05"></a>
## 05. Fechas, turnos y series

**Videos de referencia:** [Fechas con lubridate](https://www.youtube.com/watch?v=g4JF_Ew8qEc) · [gráfica temporal](https://www.youtube.com/watch?v=hPnMOn7EWH8) · [gráficas de líneas](https://www.youtube.com/watch?v=UhQyzOwQmOI).

**Base:** lubridate, ggplot2. **Opcionales:** dplyr.

**Resultado esperado (panel 05):** 3 días en orden; último valor 110 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para fechas, turnos y series: lubridate, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte las fechas ISO usando lubridate::ymd() y grafica 80, 95 y 110 piezas en tres días consecutivos con ggplot2. Define zona horaria si importas fecha y hora, sin inferirla.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para fechas, turnos y series: base (lubridate, ggplot2) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Convierte las fechas ISO usando lubridate::ymd() y grafica 80, 95 y 110 piezas en tres días consecutivos con ggplot2. Define zona horaria si importas fecha y hora, sin inferirla. Usa dplyr para resumir por día y verificar cada punto.

<a name="r101-06"></a>
## 06. Limpiar textos y SKU

**Videos de referencia:** [Manipular texto con stringr](https://www.youtube.com/watch?v=nn_m3aBPDoI).

**Base:** stringr. **Opcionales:** dplyr.

**Resultado esperado (panel 06):** 3 registros con 2 SKU distintos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para limpiar textos y sku: stringr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Aplica stringr::str_squish() y str_to_upper() a los códigos ficticios “ sku-01 ”, “SKU-01” y “sku-02”. Retén original y normalizado.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para limpiar textos y sku: base (stringr) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Aplica stringr::str_squish() y str_to_upper() a los códigos ficticios “ sku-01 ”, “SKU-01” y “sku-02”. Retén original y normalizado. Cuenta SKU con dplyr::count() sin mezclar variantes sin justificar.

<a name="r101-07"></a>
## 07. Factores y niveles de prioridad

**Videos de referencia:** [Manipular categorías](https://www.youtube.com/watch?v=AClIvVfqspY) · [ordenar niveles con forcats](https://www.youtube.com/watch?v=26US5GD_6-s).

**Base:** forcats, ggplot2. **Opcionales:** dplyr.

**Resultado esperado (panel 07):** Orden Crítica → Alta → Normal; total 10 tickets.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para factores y niveles de prioridad: forcats, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa forcats::fct_relevel() para mostrar Crítica, Alta, Normal en ese orden. Grafica 2, 3 y 5 tickets. Distingue el orden semántico del orden alfabético.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para factores y niveles de prioridad: base (forcats, ggplot2) más opcionales (dplyr). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa forcats::fct_relevel() para mostrar Crítica, Alta, Normal en ese orden. Grafica 2, 3 y 5 tickets. Distingue el orden semántico del orden alfabético. Usa dplyr para comprobar que reordenar no alteró los recuentos.

<a name="r101-08"></a>
## 08. Estadística descriptiva por grupo

**Videos de referencia:** [Describir y resumir](https://www.youtube.com/watch?v=M5LDAE8mGKo) · [agrupar y resumir](https://www.youtube.com/watch?v=XoApM8QrPl8) · [curso introductorio](https://www.youtube.com/watch?v=eR-XRSKsuR4).

**Base:** dplyr. **Opcionales:** skimr, ggplot2.

**Resultado esperado (panel 08):** Medias A=20 y B=10; válidos 3 y 2.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para estadística descriptiva por grupo: dplyr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Resume A=(10,20,30), B=(5,15,NA) con dplyr::group_by()/summarise() y stats. Declara cuántos valores válidos y faltantes hay.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para estadística descriptiva por grupo: base (dplyr) más opcionales (skimr, ggplot2). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Resume A=(10,20,30), B=(5,15,NA) con dplyr::group_by()/summarise() y stats. Declara cuántos valores válidos y faltantes hay. Genera perfil con skimr y un gráfico por grupo con ggplot2.

<a name="r101-09"></a>
## 09. Barras, histogramas y cajas

**Videos de referencia:** [Visualización con ggplot2](https://www.youtube.com/watch?v=c242yTnsPLw) · [curso introductorio](https://www.youtube.com/watch?v=eR-XRSKsuR4).

**Base:** ggplot2. **Opcionales:** patchwork, scales.

**Resultado esperado (panel 09):** Barras suman 300 y el turno mayor tiene 120 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para barras, histogramas y cajas: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Grafica barras de producción por turno 80, 100, 120; construye otra tabla de mediciones sintéticas para histograma y caja. Usa geom_col() para totales y muestra denominador/unidades en cada visual.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para barras, histogramas y cajas: base (ggplot2) más opcionales (patchwork, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Grafica barras de producción por turno 80, 100, 120; construye otra tabla de mediciones sintéticas para histograma y caja. Usa geom_col() para totales y muestra denominador/unidades en cada visual. Junta los tres gráficos con patchwork y verifica etiquetas con scales.

<a name="r101-10"></a>
## 10. Mapas de calor por turno y hora

**Videos de referencia:** [Mapas de calor con R](https://www.youtube.com/watch?v=MTLNrlenx1Q).

**Base:** ggplot2. **Opcionales:** tidyr, scales.

**Resultado esperado (panel 10):** 6 celdas; máximo 9% en Tarde, segunda hora.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para mapas de calor por turno y hora: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Haz un mapa turno×hora de 2×3 con ggplot2::geom_tile(). Usa tasas ficticias Mañana=(2,3,2)% y Tarde=(4,9,5)%; muestra números además del color. ggplot2 es nuestra implementación.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para mapas de calor por turno y hora: base (ggplot2) más opcionales (tidyr, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Haz un mapa turno×hora de 2×3 con ggplot2::geom_tile(). Usa tasas ficticias Mañana=(2,3,2)% y Tarde=(4,9,5)%; muestra números además del color. ggplot2 es nuestra implementación. Explicita celdas ausentes con tidyr y usa etiquetas porcentuales de scales.

<a name="r101-11"></a>
## 11. Anotaciones, barras de error y lollipop

**Videos de referencia:** [Anotar gráficos](https://www.youtube.com/watch?v=zJWihFdHwI8) · [barras de error](https://www.youtube.com/watch?v=PC9fmlQAA0s) · [gráfico lollipop](https://www.youtube.com/watch?v=XbeYUzsdlgw).

**Base:** ggplot2. **Opcionales:** ggrepel, scales.

**Resultado esperado (panel 11):** A=30 min; intervalo [28,32]; meta 25.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para anotaciones, barras de error y lollipop: ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Dibuja una comparación de ciclos: media ficticia Línea A=30 minutos con intervalo explícito 28–32. Anota la meta en 25, identifica qué representa el intervalo y crea una vista lollipop para ranking.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para anotaciones, barras de error y lollipop: base (ggplot2) más opcionales (ggrepel, scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Dibuja una comparación de ciclos: media ficticia Línea A=30 minutos con intervalo explícito 28–32. Anota la meta en 25, identifica qué representa el intervalo y crea una vista lollipop para ranking. Evita colisiones con ggrepel y formatea etiquetas con scales.

<a name="r101-12"></a>
## 12. Animar datos temporales

**Videos de referencia:** [Animar gráficos con gganimate](https://www.youtube.com/watch?v=HiDR3Twoz-s).

**Base:** ggplot2, gganimate, gifski. **Opcionales:** scales.

**Resultado esperado (panel 12):** Primer fotograma 80; último 110 piezas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para animar datos temporales: ggplot2, gganimate, gifski. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta una animación GIF local con producción de 80, 95 y 110 piezas en tres fechas, usando gganimate::transition_time() y su renderizador GIF. Verifica primer y último fotograma, y genera una vista estática accesible.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para animar datos temporales: base (ggplot2, gganimate, gifski) más opcionales (scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta una animación GIF local con producción de 80, 95 y 110 piezas en tres fechas, usando gganimate::transition_time() y su renderizador GIF. Verifica primer y último fotograma, y genera una vista estática accesible. Usa scales para unidades legibles y comprueba que no cambian entre cuadros.

<a name="r101-13"></a>
## 13. Prueba t pareada

**Videos de referencia:** [Prueba t con R](https://www.youtube.com/watch?v=x1RFWHV2VUU) · [curso introductorio](https://www.youtube.com/watch?v=eR-XRSKsuR4).

**Base:** stats (incluido en R). **Opcionales:** broom, effectsize.

**Resultado esperado (panel 13):** 4 pares; reducción media 2 minutos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para prueba t pareada: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta t.test(antes, despues, paired=TRUE) para cuatro pares: antes 12, 14, 13, 15; después 10, 13, 10, 13. Verifica el signo y que hay cuatro pares; no generalices desde esta muestra ficticia.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para prueba t pareada: base (stats (incluido en R)) más opcionales (broom, effectsize). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ejecuta t.test(antes, despues, paired=TRUE) para cuatro pares: antes 12, 14, 13, 15; después 10, 13, 10, 13. Verifica el signo y que hay cuatro pares; no generalices desde esta muestra ficticia. Tabula el resultado con broom y reporta un tamaño de efecto apropiado con effectsize.

<a name="r101-14"></a>
## 14. ANOVA: comparar tres grupos

**Videos de referencia:** [ANOVA con R](https://www.youtube.com/watch?v=0EA5aPQpqYY) · [curso introductorio](https://www.youtube.com/watch?v=eR-XRSKsuR4).

**Base:** stats (incluido en R). **Opcionales:** broom, emmeans.

**Resultado esperado (panel 14):** Medias A=9, B=11, C=14; 3 grupos.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para anova: comparar tres grupos: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa tiempos ficticios A=(8,9,10), B=(10,11,12), C=(13,14,15). Ajusta stats::aov(), revisa residuos e informa que el test global no identifica por sí solo los pares distintos.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para anova: comparar tres grupos: base (stats (incluido en R)) más opcionales (broom, emmeans). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Usa tiempos ficticios A=(8,9,10), B=(10,11,12), C=(13,14,15). Ajusta stats::aov(), revisa residuos e informa que el test global no identifica por sí solo los pares distintos. Presenta la tabla con broom y, si procede, contrastes ajustados con emmeans.

<a name="r101-15"></a>
## 15. Chi-cuadrado y tablas de atributos

**Videos de referencia:** [Chi-cuadrado con R](https://www.youtube.com/watch?v=cJRPZ8HD-zI) · [curso introductorio](https://www.youtube.com/watch?v=eR-XRSKsuR4).

**Base:** stats (incluido en R). **Opcionales:** broom, effectsize.

**Resultado esperado (panel 15):** 40 observaciones; 10 esperadas por celda bajo independencia.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para chi-cuadrado y tablas de atributos: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla ficticia A=(12 sí,8 no), B=(8 sí,12 no). Comprueba recuentos esperados todos de 10 y ejecuta chisq.test(); si aplicas o no corrección de continuidad, documéntalo. Usa Fisher cuando sea apropiado.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para chi-cuadrado y tablas de atributos: base (stats (incluido en R)) más opcionales (broom, effectsize). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla ficticia A=(12 sí,8 no), B=(8 sí,12 no). Comprueba recuentos esperados todos de 10 y ejecuta chisq.test(); si aplicas o no corrección de continuidad, documéntalo. Usa Fisher cuando sea apropiado. Tabula con broom y reporta V de Cramér con effectsize.

<a name="r101-16"></a>
## 16. Regresión lineal simple y múltiple

**Videos de referencia:** [Regresión lineal](https://www.youtube.com/watch?v=-mGXnm0fHtI) · [regresión simple](https://www.youtube.com/watch?v=FDIR60avpaY).

**Base:** stats (incluido en R), ggplot2. **Opcionales:** broom, rsample.

**Resultado esperado (panel 16):** Pendiente 3; pronóstico y=17 para x=5.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para regresión lineal simple y múltiple: stats (incluido en R), ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Para x=1,2,3,4 y y=5,8,11,14, usa stats::lm() como prueba de humo; predice x=5. Después agrega una planta ficticia como variable categórica y explica supuestos; no uses el ajuste perfecto como prueba de validez.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para regresión lineal simple y múltiple: base (stats (incluido en R), ggplot2) más opcionales (broom, rsample). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Para x=1,2,3,4 y y=5,8,11,14, usa stats::lm() como prueba de humo; predice x=5. Después agrega una planta ficticia como variable categórica y explica supuestos; no uses el ajuste perfecto como prueba de validez. Usa broom para resumir el modelo y rsample para evaluar una muestra aparte en un ejemplo mayor.

<a name="r101-17"></a>
## 17. Regresión logística y confusión

**Videos de referencia:** [Logit básico](https://www.youtube.com/watch?v=BKcFmlmaF-E) · [variables de confusión](https://www.youtube.com/watch?v=CuhhxhvYsts).

**Base:** stats (incluido en R). **Opcionales:** broom, pROC.

**Resultado esperado (panel 17):** A=25% y B=75% en este ejemplo.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para regresión logística y confusión: stats (incluido en R). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ajusta glm(...,family=binomial()) a dos grupos: A 1 evento de 4; B 3 de 4. Verifica probabilidades 0.25 y 0.75 para la prueba sintética; no interpretes como efectos causales ni como evaluación predictiva.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para regresión logística y confusión: base (stats (incluido en R)) más opcionales (broom, pROC). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Ajusta glm(...,family=binomial()) a dos grupos: A 1 evento de 4; B 3 de 4. Verifica probabilidades 0.25 y 0.75 para la prueba sintética; no interpretes como efectos causales ni como evaluación predictiva. Usa broom y genera ROC con pROC solo en un conjunto de prueba adicional con ambos resultados.

<a name="r101-18"></a>
## 18. Graficar ubicaciones con sf

**Videos de referencia:** [Mapas con sf](https://www.youtube.com/watch?v=F0ZRYo4SUb8) · [cartografía en R](https://www.youtube.com/watch?v=ya3sKYebqiQ).

**Base:** sf, ggplot2. **Opcionales:** scales.

**Resultado esperado (panel 18):** 3 puntos en la figura; CRS documentado.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para graficar ubicaciones con sf: sf, ggplot2. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea tres puntos sintéticos usando sf::st_as_sf() y un CRS explícito. Dibuja con geom_sf(). No uses ni geocodifiques domicilios reales. Una distancia plana requiere la proyección adecuada.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para graficar ubicaciones con sf: base (sf, ggplot2) más opcionales (scales). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea tres puntos sintéticos usando sf::st_as_sf() y un CRS explícito. Dibuja con geom_sf(). No uses ni geocodifiques domicilios reales. Una distancia plana requiere la proyección adecuada. Usa scales para etiquetas de unidades; comprueba sistema de referencia.

<a name="r101-19"></a>
## 19. Tablas ejecutivas con gt

**Videos de referencia:** [Tablas con gtExtras](https://www.youtube.com/watch?v=rcv_W4ZxNHs) · [más ejemplos con gtExtras](https://www.youtube.com/watch?v=ZSs7IThn1-s).

**Base:** gt, gtExtras. **Opcionales:** DT.

**Resultado esperado (panel 19):** 3 filas; último valor 100%.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para tablas ejecutivas con gt: gt, gtExtras. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla HTML local de avances 80%, 90%, 100% con gt, y usa gtExtras para destacar el intervalo sin cambiar cifras. Comprueba los valores en el HTML local.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para tablas ejecutivas con gt: base (gt, gtExtras) más opcionales (DT). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea una tabla HTML local de avances 80%, 90%, 100% con gt, y usa gtExtras para destacar el intervalo sin cambiar cifras. Comprueba los valores en el HTML local. Con DT, prueba búsqueda local sin servidor y verifica que filtra una fila esperada.

<a name="r101-20"></a>
## 20. App local y filtros con Shiny

**Videos de referencia:** [Introducción a Shiny](https://www.youtube.com/watch?v=pI2-UakjCKM).

**Base:** shiny. **Opcionales:** DT, ggplot2.

**Resultado esperado (panel 20):** Al seleccionar B: 120; sin publicar.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para app local y filtros con shiny: shiny. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea y ejecuta una app local en 127.0.0.1 con filtro de turno: A=80, B=120. Comprueba que seleccionar B muestra 120. Usa solo datos sintéticos, no abras la red ni despliegues la app.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para app local y filtros con shiny: base (shiny) más opcionales (DT, ggplot2). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Crea y ejecuta una app local en 127.0.0.1 con filtro de turno: A=80, B=120. Comprueba que seleccionar B muestra 120. Usa solo datos sintéticos, no abras la red ni despliegues la app. Agrega una gráfica con ggplot2 y una tabla con DT; valida que ambos reflejan B.

<a name="r101-21"></a>
## 21. Dashboard App: reportes y tableros

**Videos de referencia:** [Introducción a Quarto](https://www.youtube.com/watch?v=oYV1a9sWhgM) · [tableros con Quarto](https://www.youtube.com/watch?v=Dd3mNzq6tXI).

**Base:** knitr, rmarkdown. **Opcionales:** ggplot2, DT.

**Resultado esperado (panel 21):** HTML renderizado con total 75.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para dashboard app: reportes y tableros: knitr, rmarkdown. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Verifica que la aplicación Quarto ya está disponible y renderiza localmente un HTML que sume 30+45 usando un bloque R. La CLI de Quarto se comprueba aparte y no se instala con renv. No publiques ni instales motor PDF automáticamente.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para dashboard app: reportes y tableros: base (knitr, rmarkdown) más opcionales (ggplot2, DT). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Verifica que la aplicación Quarto ya está disponible y renderiza localmente un HTML que sume 30+45 usando un bloque R. La CLI de Quarto se comprueba aparte y no se instala con renv. No publiques ni instales motor PDF automáticamente. Incluye una gráfica ggplot2 y un filtro o buscador local de DT cuando aplique.

<a name="r101-22"></a>
## 22. Apoyo con IA: sesión aislada y revisión

**Videos de referencia:** [IA desde el editor RStudio mediante chattr](https://www.youtube.com/watch?v=dxBR191Vc8A).

**Base:** chattr. **Opcionales:** testthat.

**Resultado esperado (panel 22):** chattr carga; 0 solicitudes externas.

**Prompt A · paquetes base**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara solo el conjunto base para apoyo con ia: sesión aislada y revisión: chattr. Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Instala y comprueba localmente que chattr carga. No configures un proveedor, no leas credenciales y no hagas solicitudes externas. Valida un script sintético por separado; el piloto no depende de chattr.

**Prompt B · paquetes base + opcionales**

> Abre en Windows mi proyecto de R [ruta]. Lee su versión de R y confirma si usa renv. Prepara el conjunto completo para apoyo con ia: sesión aislada y revisión: base (chattr) más opcionales (testthat). Si una función viene con R, verifícala; no reinstales paquetes incluidos. Solo usa CRAN o el espejo aprobado y versiones compatibles, preferentemente binarios Windows. Muestra qué falta y para qué; instala los faltantes solo después de mi «sí», en la biblioteca renv del proyecto con renv::install(), nunca en la global ni en la del MCP. Si no existe renv, pide autorización por separado para prepararlo. No actualices R ni otros paquetes, no cambies permisos y no uses datos reales. Registra versiones y el resultado observado, comprueba cada carga en una sesión nueva y actualiza el lockfile del proyecto solo después de validar. Instala y comprueba localmente que chattr carga. No configures un proveedor, no leas credenciales y no hagas solicitudes externas. Valida un script sintético por separado; el piloto no depende de chattr. Con testthat verifica tres aserciones sobre la función de ejemplo; no actives la IA.

