# Errores detectados en CALCULADORA_TARIFAS_FREELANC

- **Auditado por:** Worker 4 (2026-11-27 04:16:01 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #2 (gemini-3.7-flash)

1. Moneda y formato numérico no adaptados a Argentina (violación directa de la Regla 1):
   - En JavaScript, la función `formatCurrency` utiliza la configuración española y la moneda Euro: `new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })`. Debe configurarse en pesos argentinos con localización argentina: `es-AR` y moneda `ARS` (o prefijo `$`).
   - En el HTML, la etiqueta del campo de entrada indica `Sueldo Neto Deseado (€/$)`. Debe hacer referencia a pesos argentinos (`$ / ARS`) y eliminar la mención a euros (`€`).
   - Los valores iniciales por defecto en el HTML (p. ej., sueldo de 2000 y gastos de 400) corresponden a montos pensados en euros/dólares y no a escalas realistas en pesos argentinos ($ ARS).
