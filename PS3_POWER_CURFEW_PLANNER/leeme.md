Qué hace: PS3_POWER_CURFEW_PLANNER permite establecer horarios límite ("toque de queda") o duraciones máximas de juego por sesión en consolas PlayStation 3 con HEN / CFW y webMAN MOD. Administra una secuencia preventiva escalonada mediante notificaciones emergentes (OSD) en la pantalla (a los 15 minutos, 5 minutos para guardar partida y 1 minuto restante). Al cumplirse el tiempo, desmonta el juego virtual en ejecución si está activado y ejecuta el apagado seguro de la consola.
Cómo se usa: 
1. Verificá que la PS3 esté encendida con HEN activo y webMAN MOD cargado en la misma red local, o abrí la aplicación directamente en el navegador de la consola.
2. Ingresá la dirección IP de tu PS3 (ejemplo: 192.168.1.45 o dejá 'localhost' si navegás desde la consola) y el puerto de webMAN MOD (por defecto 80).
3. Seleccioná el modo de planificación: "Toque de Queda (Hora)" o "Límite por Duración" en minutos.
4. Configurá las opciones de avisos en pantalla y la opción de desmontar el juego antes de apagar.
5. Presioná "Iniciar Planificador" para comenzar la cuenta regresiva en tiempo real.
6. Podés usar "Test OSD" para verificar la comunicación, "+15 Min Extra" para extender el tiempo, o "Cancelar / Frenar Alerta" si necesitás detener el temporizador.
Precauciones: 
- webMAN MOD debe tener habilitado su servidor web integrado en el puerto configurado.
- Utiliza peticiones HTTP no bloqueantes mediante `fetch` con modo `no-cors` para garantizar compatibilidad total sin problemas de CORS ni trabas en el navegador.
- Ningún comando modifica archivos del sistema operativo (dev_blind o flash); todo opera mediante los comandos seguros y nativos de webMAN MOD (`/popup.ps3`, `/mount.ps3/unmount` y `/shutdown.ps3`).