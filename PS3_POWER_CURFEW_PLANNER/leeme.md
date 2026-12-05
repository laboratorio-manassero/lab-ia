Qué hace:
PS3_POWER_CURFEW_PLANNER permite establecer límites de horario ("toque de queda" o curfew) y topes máximos de tiempo por sesión de juego en PlayStation 3 con HEN / CFW y webMAN MOD. A diferencia de un simple apagador de cuenta regresiva, este planificador ejecuta una secuencia preventiva escalonada enviando notificaciones emergentes (OSD) al televisor (por ejemplo: "Atención: Quedan 15 minutos de sesión", "Atención: Guarde su partida, 5 min restantes", "1 minuto restante"), desmonta el juego virtual en ejecución si está activado para proteger datos guardados y finalmente envía la orden de apagado seguro por HTTP a webMAN MOD.

Cómo se usa:
1. Asegurate de tener tu PS3 encendida con HEN activo y webMAN MOD cargado en la misma red WiFi o cableada que el dispositivo donde abrís esta app (o ejecutala directamente desde el explorador web de la PS3).
2. Ingresá la dirección IP de tu PS3 (por ejemplo 192.168.1.45 o dejá 'localhost' si la corrés dentro del navegador de la consola) y el puerto (por defecto 80).
3. Elegí el modo de planificador:
   - "Toque de Queda (Hora)": Indicás una hora exacta (ej. 23:30) tras la cual la consola debe apagarse.
   - "Límite por Duración": Indicás una duración en minutos de juego continuos (ej. 60 o 90 minutos).
4. Configurá las alertas OSD previas (15 min, 5 min y 1 min antes de apagar) y si deseás desmontar el juego antes de apagar para preservar el savegame.
5. Presioná "Iniciar Planificador". La herramienta mantendrá una supervisión liviana, emitirá los mensajes OSD en la pantalla de la PS3 y cuando expire el plazo ejecutará el apagado ordenado.
6. Podés pulsar "Test OSD" para comprobar la comunicación enviando un aviso de prueba a la pantalla sin apagar nada, o usar "+15 Min Extra" si necesitás tiempo adicional.

Precauciones:
- webMAN MOD debe tener activado su servidor web integrado (puerto por defecto 80).
- La utilidad utiliza peticiones HTTP no bloqueantes mediante `fetch(..., { mode: 'no-cors' })`, lo cual asegura compatibilidad total entre distintos navegadores locales, celulares y el navegador de PS3 sin problemas de CORS.
- Ningún comando modifica archivos de sistema (dev_blind o flash). Todo el ciclo se basa en los endpoints nativos y seguros de webMAN MOD (`/popup.ps3`, `/mount.ps3/unmount` y `/shutdown.ps3`).
- Al abrirla directamente en el navegador de PS3, se recomienda deshabilitar el guardado de historial y cookies para maximizar la memoria RAM disponible del XMB.