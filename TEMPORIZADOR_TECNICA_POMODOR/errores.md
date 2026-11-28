# Errores detectados en TEMPORIZADOR_TECNICA_POMODOR

- **Auditado por:** Worker 4 (2026-11-28 08:01:05 UTC)
- **Región/Moneda:** Argentina (es-AR / ARS)
- **Motor:** Llave #3 (gemini-3.5-flash)

1. Error de lógica en la interfaz (`switchMode` en JS): Al seleccionar "Descanso Corto" o "Descanso Largo", la función busca coincidencias usando solo la primera palabra (`split(' ')[0]`, es decir, "descanso"). Como ambos botones de descanso contienen la palabra "descanso", se activan y marcan ambos con la clase `.active` al mismo tiempo. Se debe corregir la comparación de botones para que coincida el texto completo o usar atributos `data-mode`.
2. Idioma y localización: El botón de agregar tareas utiliza el texto en inglés `+ Add` en lugar de español (`+ Agregar` o `+ Añadir`), rompiendo la consistencia del idioma local (es-AR).
