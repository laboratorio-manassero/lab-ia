# Errores detectados en CALCULADORA_ROAS_MARGEN

- **Auditado por:** Worker 4 (2026-11-26 19:01:00 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #1 (gemini-3.7-flash)

1. Moneda no adaptada a Argentina: La aplicación utiliza euros (€) en todas las etiquetas de entrada (`label`), prefijos visuales (`span`), y en la salida de resultados (`profitVal` muestra `€`). Al no ser un conversor de divisas explícito, debe utilizar pesos argentinos ($ / ARS).
2. Formato numérico incorrecto: El formateo de la ganancia o beneficio neto usa punto para decimales (`profit.toFixed(2) + ' €'`) en vez de la localización numérica argentina (`es-AR`), donde se debe usar punto para miles y coma para decimales (ej. `$ 15.000,50`).
3. Localización / terminología: Corregir términos como "Costes" por "Costos" y "Beneficio Neto" por "Ganancia Neta" para un uso más natural en Argentina.
