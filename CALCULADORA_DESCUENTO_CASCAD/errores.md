# Errores detectados en CALCULADORA_DESCUENTO_CASCAD

- **Auditado por:** Worker 4 (2026-11-27 20:00:59 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #3 (gemini-3.5-flash)

1. El script dentro de `CALCULADORA_DESCUENTO_CASCAD/index.html` está truncado e incompleto en la línea 363 (`function remov`). No contiene la lógica de cálculo ni el cierre del tag `<script>` o `</body></html>`, por lo que la aplicación no funciona y arroja error sintáctico al cargarse.
