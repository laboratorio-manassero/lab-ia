Qué hace:
PS3_POWER_CURFEW_PLANNER permite establecer horarios límite ("toque de queda") o duraciones máximas de juego por sesión en consolas PlayStation 3 con HEN / CFW y webMAN MOD. A diferencia de un apagador abrupto, este planificador administra una secuencia preventiva escalonada mediante notificaciones emergentes (OSD) en la pantalla de la consola (a los 15 minutos, 5 minutos para guardar partida y 1 minuto restante). Llegado el límite, desmonta el juego virtual en ejecución si está activado para resguardar los datos guardados y ejecuta el apagado seguro de la consola a través de los comandos web integrados de webMAN MOD.

Cómo se usa:
1. Verificá que la PS3 esté encendida con HEN activo y webMAN MOD cargado en la misma red local (WiFi o cable de red) que el dispositivo donde abrís este panel (PC, notebook o celular), o abrilo directamente en el navegador de la consola.
2. Ingresá la dirección IP de tu PS3 (ejemplo: 192.168.1.45 o dejá 'localhost' si lo abrís desde la misma consola) y el puerto de webMAN MOD (por defecto 80).
3. Seleccioná el modo de planificación:
   - "Toque de Queda (Hora)": Definís una hora exacta de apagado (ej. 23:30).
   - "Límite por Duración": Indicás la cantidad de minutos continuos permitidos para jugar (ej. 60 o 90 minutos).
4. Configurá las opciones de avisos en pantalla (15 min, 5 min y 1 min antes) y la opción de desmontar el juego antes de apagar para proteger los datos de guardado.
5. Presioná "Iniciar Planificador". La herramienta mantendrá el contador en tiempo real y enviará los avisos correspondientes al televisor.
6. Podés usar "Test OSD" en cualquier momento para comprobar la conexión sin apagar nada, o pulsar "+15 Min Extra" si necesitás prolongar la sesión de forma controlada.

Precauciones:
- webMAN MOD debe tener habilitado su servidor web integrado (por defecto en el puerto 80).
- La utilidad utiliza peticiones HTTP no bloqueantes mediante fetch con modo `no-cors`, lo cual asegura compatibilidad total entre distintos navegadores locales, celulares y el navegador de PS3 sin problemas de CORS.
- Ningún comando modifica archivos de sistema (dev_blind o flash). Todo el ciclo se basa en los endpoints nativos y seguros de webMAN MOD (`/popup.ps3`, `/mount.ps3/unmount` y `/shutdown.ps3`).
- Al abrir la herramienta directamente en el navegador interno de PS3, se sugiere cerrar ventanas adicionales y no sobrecargar el navegador para preservar la memoria RAM libre del sistema XMB, asegurando un rendimiento estable entre distintas sesiones de juego.