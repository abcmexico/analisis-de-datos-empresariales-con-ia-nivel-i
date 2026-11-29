# Análisis de datos empresariales con Inteligencia Artificial - Nivel I

Convierte datos empresariales en preguntas, análisis y visualizaciones reproducibles para apoyar decisiones.

Acompaño a equipos de operaciones a convertir sus datos en decisiones que puedan explicar y repetir.

- **Statistics App:** analizar resultados y distinguir cambios reales de la variación habitual.
- **Dashboard App:** dar seguimiento a indicadores y comunicar hallazgos.
- **Prospectiva App:** comparar escenarios antes de decidir qué cambiar.

La implementación es guiada. En una primera sesión revisamos qué decisión quieres tomar y elegimos un caso para tu equipo. El instalador del piloto se entrega por separado a los participantes.

[Paquete instalable de MCP R Local](mcp-r-local/README.md) · [Guía y archivos para el usuario](docs/guia-de-inicio.md) · [Catálogo de paquetes de Statistics App](docs/instalar-paquetes-statistics-app.md)

[Guía para principiantes](docs/guia-principiantes-statistics-app.md) · [22 casos prácticos con prompts e imágenes](docs/casos-practicos-statistics-app.md)

## Propuesta de capacitación e implementación guiada

**Análisis de datos e IA aplicada a decisiones de manufactura y operaciones**  
**Propuesta base para revisión** · Elaborada por **Ernesto MC Flores**  
**Modalidad sugerida:** taller remoto en vivo · **Duración propuesta:** 12 horas efectivas · **Fechas, cupo e inversión:** por acordar.

### 1. Resumen ejecutivo

El equipo de operaciones necesita convertir reportes de Excel o CSV en resultados que pueda verificar y repetir. Propongo un taller aplicado para personal de producción, calidad, planeación y áreas de soporte. El equipo trabajará un caso de principio a fin: preparará los datos, comprobará un indicador, presentará el hallazgo y comparará dos escenarios antes de recomendar una decisión.

**Propuesta de valor.** Quien hoy recibe un archivo, arma una gráfica y depende de otra persona para repetirla aprenderá a convertir ese trabajo en un flujo documentado. El equipo se llevará un proyecto de práctica, un tablero local, una comparación de escenarios y un método para validar las cifras antes de usarlas. Para llevarlo a un caso real, necesitamos un archivo autorizado, una decisión concreta y a la persona que conoce el dato.

**Diferenciador.** La prueba no consiste en que Codex produzca una respuesta convincente. Primero acordamos una cifra de control, luego revisamos cómo se obtiene y al final cada participante repite el ejercicio con otro archivo. El instructor evalúa la evidencia y la interpretación. La persona responsable del proceso decide si el resultado es apto para el trabajo real.

***El equipo no solo obtiene una gráfica: puede reconstruir la cifra, explicar qué significa y defender la decisión.***

### 2. Entendimiento de la necesidad

| Componente | Situación de partida por validar |
| --- | --- |
| Capacidad actual | Los equipos suelen tener reportes y hojas de cálculo con datos de piezas, turnos, tiempos y costos. Hay que confirmar qué información tiene el cliente y con qué frecuencia se actualiza. |
| Brecha | No siempre queda claro qué filtros se aplicaron, cómo se trató un registro incompleto o qué denominador produjo un indicador. Así, dos personas pueden llegar a cifras distintas desde el mismo archivo. |
| Consecuencia | Se invierte tiempo en conciliar reportes y se vuelve difícil sostener una recomendación de capacidad, calidad o mezcla de producción. |
| Condición para avanzar | Acordar una pregunta, una fuente autorizada, una definición de indicador y una cifra verificada por el dueño del proceso. |

**Caso propuesto:** comparar calidad por turno y evaluar una mezcla de producción cuando baja la capacidad. Si la prioridad es logística, compras o finanzas, se conservarán los mismos criterios de verificación y se acordará un caso equivalente. En la entrevista inicial se confirmará qué hace hoy el equipo, dónde se atora y qué nivel de autonomía necesita.

### 3. Ficha técnica

| Parámetro | Propuesta |
| --- | --- |
| Curso | Análisis de datos e IA aplicada a decisiones de manufactura y operaciones |
| Público | Supervisores, analistas, ingenieros de procesos, calidad, planeación y responsables de reportes. No se requiere programar; sí manejar filtros y tablas básicas en Excel. |
| Modalidad | Remota en vivo, con práctica individual. Presencial sujeto a coordinación de sede y equipo. |
| Duración y estructura | **12 horas efectivas**, 4 módulos de 3 horas. Los descansos se programan fuera del tiempo efectivo. La instalación previa se coordina aparte. |
| Cupo | Se recomienda comenzar con **4 a 6 participantes** para revisar evidencias individuales; cupo final por acordar. |
| Instructor | Ernesto MC Flores |
| Evidencia de salida | Proyecto de práctica reproducible, reporte local, tabla de escenarios y ejercicio final evaluado. |

### 4. Objetivos y competencias

**Objetivo general:** al finalizar, cada participante procesará un archivo autorizado de Excel o CSV, verificará un indicador contra un cálculo independiente, generará un reporte y recomendará una acción entre dos escenarios sujetos a restricciones.

El participante demostrará que puede:

- Preparar el proyecto y comprobar las herramientas y paquetes que necesita para su caso.
- Identificar tipos de datos, filas faltantes o duplicadas, unidades y reglas de negocio sin modificar el archivo original.
- Elegir una gráfica útil, mostrar la fórmula y el denominador de un indicador y señalar qué no se puede concluir.
- Comparar escenarios contra un objetivo y detectar cuándo una restricción impide cumplirlo.
- Repetir el flujo con un archivo nuevo y dejar evidencia suficiente para que otra persona lo revise.

### 5. Arquitectura modular y distribución de tiempos

| Módulo | Tema y actividad | Evidencia | Horas |
| --- | --- | --- | ---: |
| 1. Preparación y calidad del dato | Abrir un proyecto ya verificado, importar Excel/CSV, reconocer errores, confirmar unidades y definir el indicador. Aislar los paquetes del proyecto. | Archivo original intacto, bitácora de cambios y prueba de lectura. | 3 |
| 2. Statistics App | Calcular producción y calidad por turno, agrupar resultados y construir una gráfica que responda a una pregunta operativa. | Script o flujo documentado, tabla y gráfica comprobadas a mano. | 3 |
| 3. Dashboard App | Convertir el análisis en un tablero HTML local, probar el filtro de turno y contrastar la cifra mostrada con la tabla original. | Tablero que abre, con título, fecha de corte, indicador y filtro verificado. | 3 |
| 4. Prospectiva App y evaluación | Comparar dos planes bajo una restricción de capacidad. Correr un nuevo archivo sin que el instructor opere el equipo. | Tabla de escenarios, recomendación justificada y rúbrica individual. | 3 |
| | **Total efectivo** | | **12** |

La progresión es intencional: primero confiar en el dato, después explicar el indicador, luego comunicarlo y finalmente usarlo para comparar alternativas.

### 6. Metodología de impartición

**Trabajo guiado y práctica individual.** Antes del taller se realiza una entrevista de alcance y se verifica el entorno en los equipos participantes. Durante cada módulo, el instructor muestra un ejemplo corto; el participante ejecuta el suyo, compara la salida con una cifra de control y corrige cualquier diferencia. Se registra qué hizo la herramienta y qué decisión sigue siendo humana.

**Caso de práctica.** Un turno reporta 100 piezas, 90 buenas; otro, 200 piezas, 190 buenas. La calidad total es **280 ÷ 300 = 93.33%**, no el promedio simple de ambos porcentajes. El equipo reproduce ese total en el tablero. Después usa una hoja de escenarios con márgenes ficticios de 40 y 30 por unidad y un máximo de 6 unidades del primer producto: con capacidad total de 10, compara una mezcla de 6 y 4 con el plan para una capacidad de 8, mezcla de 6 y 2. Explica el efecto en el margen y qué pasaría si se exige una producción mínima de 10 cuando la capacidad es 8.

### 7. Productos, evidencias y transferencia

| Producto | Qué se entrega y para qué | Validación |
| --- | --- | --- |
| Proyecto de práctica | Carpeta con datos ficticios, instrucciones, paquetes acordados y scripts o prompts de referencia. Permite repetir el flujo. | El instructor comprueba que puede volver a ejecutarse. |
| Análisis y tablero | Tabla de indicadores, gráfica y tablero local con los filtros acordados. Sirven para revisar la cifra por turno. | El participante contrasta los totales con el cálculo de control. |
| Tabla de escenarios | Objetivo, restricciones, resultados y recomendación en una página breve. | El instructor revisa que no se recomiende un plan que viole las restricciones. |
| Evidencia individual | Ejercicio con un archivo nuevo, resultado obtenido y rúbrica con retroalimentación. | Se comparte al responsable designado según el acuerdo con el cliente. |

Estos productos demuestran aprendizaje y reproducibilidad en el piloto. No equivalen a un tablero institucional publicado, un modelo productivo ni una aprobación de cambios en planta.

### 8. Evaluación y transferencia al puesto

- **Diagnóstica:** ejercicio breve de lectura de una tabla y cálculo de un indicador. Sirve para ajustar el ritmo y detectar qué apoyo requiere el grupo.
- **Formativa:** comprobación al cierre de los módulos 1 a 3. El participante muestra el archivo de entrada, la operación aplicada y el dato de control; corrige cualquier discrepancia.
- **Final:** ejercicio individual con un archivo equivalente no usado en la demostración. Ponderación propuesta: calidad y trazabilidad del dato **25%**, cálculo y verificación **30%**, presentación e interpretación **20%**, escenario y decisión **25%**. Criterio de logro propuesto: **80/100**, con el cálculo principal correcto y sin vulnerar el manejo de datos.
- **Transferencia:** se propone que cada participante repita el flujo con un archivo aprobado de su puesto en los **10 días hábiles siguientes**. El dueño del proceso confirma el resultado. Si se requiere una sesión de seguimiento con el instructor, se acuerda en el alcance y se calendariza por separado.

### 9. Impacto esperado

| Cambio observable | Línea base y evidencia | Indicador | Responsable y momento |
| --- | --- | --- | --- |
| Menos tiempo para rehacer el mismo reporte | Cronometrar el flujo actual y repetir una tarea equivalente con el nuevo flujo. Guardar tiempos y archivos de salida. | Minutos por reporte, con los mismos criterios de revisión. | Usuario clave y jefe de área; antes y durante el piloto. |
| Menos discrepancias en indicadores | Comparar el reporte con un cálculo validado sobre el mismo archivo. Registrar diferencias, filtros y correcciones. | Indicadores que coinciden / indicadores revisados; diferencia por indicador. | Dueño del dato; durante la validación. |
| Mayor autonomía del equipo | Comparar el ejercicio diagnóstico con la repetición individual de cierre. | Participantes que completan el flujo sin intervención del instructor / evaluados. | Instructor y responsable del cliente; al cierre. |
| Decisiones de planeación mejor sustentadas | Revisar una recomendación anterior, si existe, y el nuevo comparativo de escenarios. | Alternativas documentadas con objetivo, restricciones y razón de selección. | Planeación o dueño del proceso; al revisar el primer caso de trabajo. |

Las metas se fijan con el cliente después de medir la línea base. No se promete un ahorro ni una mejora de OEE sin evidencia.

### 10. Materiales y recursos

**Proporciono:** guía del participante, archivos ficticios, ejemplo resuelto, prompts de instalación y análisis, plantilla de tablero, ejercicio de escenarios y rúbrica. En el repositorio quedan disponibles la [guía de inicio](docs/guia-de-inicio.md) y el [catálogo de paquetes](docs/instalar-paquetes-statistics-app.md).

**Proporciona el cliente:** equipos, conexión para la sesión y las descargas aprobadas, acceso a las herramientas y un archivo de ejemplo autorizado si se personaliza el caso. El instalador del piloto se entrega a los participantes autorizados por separado. La guía de usuario no sustituye las pruebas de compatibilidad del equipo.

### 11. Requerimientos para la empresa cliente

| Requerimiento | Responsable | Estado para esta propuesta |
| --- | --- | --- |
| Un equipo Windows x64 por participante, Codex local y permiso para usar e instalar software aprobado. | Cliente / TI | Por confirmar y comprobar en cada equipo. |
| Salida a repositorios de paquetes aprobados, o alternativa autorizada por TI. | TI | Por confirmar antes de la preparación. |
| Acceso a Excel/CSV de práctica, diccionario mínimo de columnas y responsable del dato. | Dueño del proceso | Recomendado; si no se autoriza un archivo real, se usa el caso ficticio. |
| Tiempo protegido para las cuatro sesiones y, si aplica, sala con proyección. | Coordinación del cliente | Por confirmar al acordar la modalidad y el calendario. |
| Autorización sobre lo que puede leer o procesar la IA, sin incluir credenciales ni datos personales no aprobados. | Seguridad / dueño del dato | Requerida antes de usar información real. La ejecución local no implica que todo quede aislado del asistente. |

### 12. Alcance, exclusiones y condiciones

**Incluye:** entrevista de arranque, revisión previa del entorno, capacitación de 12 horas, un caso aplicado con Excel o CSV, materiales, ejercicio individual y retroalimentación. La preparación del entorno se coordina antes de las sesiones y se delimita por número de equipos.

**No incluye:** conexión a ERP/API, publicación de tableros, nube o servidores, integración con otras áreas, automatización en producción, licencias, desarrollo a medida, transferencia del código interno ni soporte indefinido. No se ofrece certificación, constancia o acreditación por defecto. Cualquier extensión, inversión o viático se cotiza por separado.

**Condiciones:** se verifica el piloto en Windows antes de habilitar un grupo de clientes. Si un equipo no tiene permiso o un componente no arranca, no se desactivan protecciones: se reporta a TI y se acuerda otra fecha de validación.

### 13. Roles y responsabilidades

| Parte | Responsabilidad |
| --- | --- |
| Ernesto MC Flores | Diagnóstico, diseño del taller, práctica guiada, verificación técnica acordada, evaluación y retroalimentación. |
| Coordinación del cliente | Confirmar alcance, participantes y calendario, proteger el tiempo de práctica y nombrar al responsable de validar el caso. |
| TI o seguridad del cliente | Aprobar software, fuentes, carpetas y uso de datos; resolver restricciones del equipo según sus políticas. |
| Dueño del proceso y del dato | Definir el indicador, validar una cifra de control y aprobar el uso de archivos reales. |
| Participantes | Ejecutar las pruebas, conservar el original y mostrar la evidencia de que pueden repetir el flujo. |

### 14. Supuestos, pendientes, límites y aprobaciones

| Tipo | Registro | Quién lo cierra |
| --- | --- | --- |
| Supuesto | La primera aplicación usará Excel o CSV con estructura estable; no se presupone acceso al ERP. | Dueño del proceso y consultor. |
| Pendiente técnico | Validar la versión piloto en Windows y repetir la prueba en un segundo equipo antes del despliegue al cliente. | Consultor. |
| Pendiente de alcance | Confirmar caso prioritario, presencial/remoto, número de equipos, fechas, inversión y seguimiento. | Cliente y consultor. |
| Límite | La salida no modifica los archivos originales ni toma decisiones en planta. | Participantes y responsable de área. |
| Aprobación requerida | Uso de archivos reales, herramientas, conexión de red y cualquier intervención del equipo de TI. | Dueño del dato y TI. |

### 15. Referencias y control de fuentes

| Fuente | Para qué se usa y cómo se verifica |
| --- | --- |
| [Guía del piloto](docs/guia-de-inicio.md) | Instrucciones del usuario y criterios de prueba. Se registra versión, equipo y resultado; no se declara compatibilidad sin prueba. |
| [CRAN](https://cran.r-project.org/) y [renv](https://rstudio.github.io/renv/) | Identificar dependencias y registrar versiones del proyecto. Se usa la fuente aprobada por TI. |
| [Documentación de Quarto](https://quarto.org/docs/) y [Julia](https://docs.julialang.org/) | Comprobar qué funciones y dependencias requiere cada ejercicio. Se distingue lo documentado de lo verificado en cada equipo. |
| Archivo y definiciones del cliente | El dueño del dato aprueba versión, fecha de corte, unidades y denominadores antes de usar resultados para decidir. |

Las referencias explican cómo funciona la herramienta; no sustituyen la validación en el entorno del cliente. Se distingue entre requisito de la empresa, buena práctica e hipótesis de trabajo.

### 16. Jornada y cronograma

| Momento | Actividades y salida | Duración |
| --- | --- | --- |
| Antes del taller | Entrevista de alcance, selección del caso y verificación técnica de cada equipo. Se confirma si usaremos datos ficticios o autorizados. | Por calendarizar, fuera de las 12 horas. |
| Jornada 1 | Calidad del dato y primer análisis. Se verifica una cifra con el grupo. | Módulos 1 y 2: **6 h efectivas**. |
| Jornada 2 | Tablero, escenarios y repetición individual con un archivo nuevo. Se entrega retroalimentación. | Módulos 3 y 4: **6 h efectivas**. |
| Después del taller | Repetición en el puesto y revisión interna del primer resultado. Seguimiento del consultor solo si se acuerda. | Dentro de 10 días hábiles como referencia propuesta. |

Las dos jornadas pueden dividirse en cuatro sesiones de tres horas. Los descansos se acordarán con el cliente y no se descuentan de las 12 horas efectivas.

### 17. Revisión, aprobación y control de calidad

Antes de programar, cliente y consultor confirman por escrito el caso, modalidad, cupo, módulos, duración, fechas, entregables e inversión. El responsable del dato aprueba el archivo y su uso, y TI confirma el entorno. Si falta una de esas definiciones, se conserva abierta y no se presenta como aprobada.

Antes de entregar, reviso que los archivos abran, que la suma de horas coincida, que el script no sobrescriba la entrada y que el tablero y los escenarios reproduzcan las cifras de control. El cierre distingue tres resultados: **entorno verificado**, **participante evaluado** y **flujo aceptado por el dueño del proceso**. Un resultado pendiente se registra con responsable y siguiente paso.

**Siguiente paso:** en la primera sesión revisamos tu reporte actual, elegimos el indicador que el equipo necesita reproducir y acordamos qué evidencia te permitiría aceptar el piloto.

## Contacto

- **Correo:** [eflores@ernesto-mc-flores.com](mailto:eflores@ernesto-mc-flores.com)
- **LinkedIn:** [Ernesto MC Flores](https://www.linkedin.com/in/netoflores/)
- **Celular:** [+52 (56) 5626-7615](tel:+525656267615)
- **[Agenda una sesión gratuita 1:1](https://api.leadconnectorhq.com/widget/bookings/ernesto-mc-flores-inteligente)**

**Ernesto MC Flores**
