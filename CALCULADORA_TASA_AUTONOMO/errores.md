# Errores detectados en CALCULADORA_TASA_AUTONOMO

- **Auditado por:** Worker 4 (2026-11-27 04:31:01 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #1 (gemini-3.5-flash)

1. Violación de la regla de moneda y localización de Argentina (Regla 1):
   - En `index.html`, las etiquetas de los formularios muestran euros (`(€)` en lugar de `$ / ARS`).
   - Los valores por defecto de la interfaz en los resultados muestran el símbolo de euro (`€0.00`).
   - En el código JavaScript, el formateador de moneda utiliza el locale de España y la moneda euro (`new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })`). Debe cambiarse a pesos argentinos con formato argentino (`es-AR` y `ARS` / `$`).
