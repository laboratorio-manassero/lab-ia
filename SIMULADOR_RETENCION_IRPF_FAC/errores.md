# Errores detectados en SIMULADOR_RETENCION_IRPF_FAC

- **Auditado por:** Worker 4 (2026-11-28 05:16:04 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #1 (gemini-3.5-flash)

1. Incumplimiento de la regla de moneda y formato numérico argentino: La utilidad utiliza Euros (€) por defecto en las etiquetas (`Base Imponible (€)`, `Gastos / Costes Asociados (€)`), en los valores de resultado hardcodeados y en el script JS (`formatCurrency` usa `es-ES` y concatena `' €'`). Se debe modificar para utilizar pesos argentinos ($ / ARS), adaptar el formato a `es-AR` (ej. `$ 1.000,00`) y adecuar la terminología o valores por defecto al contexto financiero de Argentina.
