# Marketplace Engine — Reportes v1.0

Motor de reportes para analizar ventas y catálogo de un marketplace, modularizado y optimizado para escalar desde datos diarios hasta decenas/cientos de miles de ventas.

## Preguntas que responde el reporte
* **Clientes recurrentes:** ¿Qué clientes han realizado compras recurrentes en el historial analizado?
* **Producto estrella por ciudad:** ¿Cuál es el producto más vendido/frecuente en cada ciudad?
* **Combo regalo:** ¿Qué par de productos del catálogo suma exactamente el valor objetivo (o cumple con el criterio de combinación)?
* **Primer cliente único:** ¿Cuál es el primer cliente en el historial que aparece exactamente una vez?
* **Mejor ventana / semana:** ¿Cuál es el período de `k` días con mayor acumulado de ventas?

## Cómo ejecutarlo

Desde la raíz del proyecto con Node.js:

* **Con datos del Día 1:**
  ```bash
  node src/week-1/reporte2-d3.js