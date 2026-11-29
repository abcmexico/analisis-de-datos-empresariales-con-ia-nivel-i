# Ejemplo MCP — Clínicas de belleza

Este paquete contiene un archivo de ventas y prompts reutilizables para apoyar decisiones de negocio de una cadena de clínicas de belleza.

## Caso de negocio

El dueño de una cadena de clínicas de belleza necesita entender el desempeño de sus sucursales, identificar oportunidades de crecimiento y decidir dónde concentrar su atención. Primero quiere conocer el desempeño YTD de sus clínicas, productos y servicios. Después necesita validar la calidad del reporte antes de utilizarlo. Finalmente quiere evaluar si debe cerrar exactamente tres clínicas o si existe una alternativa mejor para optimizar toda la red.

Los prompts están redactados para trabajar como si el usuario fuera el dueño y el caso fuera real. La nota sobre datos simulados aparece únicamente en la sección técnica de este README; no forma parte de las instrucciones de decisión de los prompts.

## Archivo de datos

URL raw para cargar directamente desde el MCP:

```text
https://raw.githubusercontent.com/abcmexico/analisis-de-datos-empresariales-con-ia/main/ejemplos/clinicas-de-belleza/2026%20-%20Ventas%20de%20cl%C3%ADnicas%20de%20belleza.xlsx
```

También está disponible la versión CSV con el mismo nombre base:

```text
https://raw.githubusercontent.com/abcmexico/analisis-de-datos-empresariales-con-ia/main/ejemplos/clinicas-de-belleza/2026%20-%20Ventas%20de%20cl%C3%ADnicas%20de%20belleza.csv
```

## Prompts

- `Prompt 1 - Analisis YTD sucursales.md`: análisis YTD de sucursales, productos y servicios.
- `Prompt 2 - Analisis del HTML.md`: revisión ejecutiva y control de calidad del HTML.
- `Prompt 3 - Cierre de 3 clinicas.md`: evaluación del cierre de exactamente tres clínicas.
- `Prompt 4 - Optimización de la red.md`: evaluación abierta de alternativas para mantener, intervenir, reubicar o cerrar clínicas.

## Cómo utilizar los prompts

1. Ejecuta el Prompt 1 con el Excel para generar el primer reporte ejecutivo HTML.
2. Entrega el HTML y, cuando sea posible, el Excel al Prompt 2 para verificar cifras, conclusiones y visualizaciones.
3. Si la decisión del dueño es cerrar exactamente tres clínicas, utiliza el Prompt 3.
4. Si el dueño quiere comparar todas las alternativas antes de decidir, utiliza el Prompt 4.
5. En los prompts de decisión, valida los supuestos de costos, capacidad, migración de pacientes, margen y ubicación antes de tomar una decisión real.
- `Prompt 3 - Cierre de 3 clinicas.md`: evaluación del cierre de exactamente tres clínicas.
- `Prompt 4 - Optimizacion de la red.md`: evaluación abierta de alternativas para optimizar la red.

## Naturaleza de los datos

Los datos son simulados y se utilizan únicamente para demos, promoción y pruebas del flujo analítico. No representan una empresa real ni deben utilizarse para decisiones operativas reales sin sustituirlos por información validada.

## Rama

Todos los archivos de este ejemplo se publican en la rama `main` del repositorio `abcmexico/analisis-de-datos-empresariales-con-ia`.
