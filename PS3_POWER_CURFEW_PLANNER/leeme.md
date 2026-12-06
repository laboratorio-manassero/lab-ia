Qué hace: PS3_POWER_CURFEW_PLANNER permite fijar un horario límite o una duración máxima de juego para consolas PS3 con HEN o CFW y webMAN MOD. Supervisa la sesión en tiempo real y emite avisos OSD escalonados en la pantalla del televisor (a los 15 minutos, 5 minutos para guardar partida y 1 minuto restante). Al finalizar el tiempo estipulado, desmonta el juego virtual en ejecución (si está habilitado) y apaga la consola de forma segura.

Cómo se usa:
1. Asegurate de que la PS3 esté encendida con HEN activo y webMAN MOD cargado en la misma red local (o abrí la utilidad directamente desde el navegador de la PS3).
2. Ingresá la IP local de tu PS3 (ejemplo: 192.168.1.45 o 'localhost' si navegás desde la misma consola) y el puerto de webMAN MOD (por defecto 80).
3. Podés probar la comunicación tocando en "Test OSD" para ver si aparece el cartel emergente en el televisor.
4. Seleccioná el modo: "Toque de Queda (Hora)" fijando la hora exacta, o "Límite por Duración" indicando la cantidad de minutos permitidos.
5. Presioná "Iniciar Planificador". La cuenta regresiva comenzará de inmediato.
6. Si necesitás dar más tiempo, tocá "+15 Min Extra", o bien "Cancelar / Frenar Alerta" para detener el proceso.

Precauciones:
- Requiere tener activo el servidor web de webMAN MOD en la consola.
- Utiliza peticiones asíncronas no bloqueantes con modo `no-cors` para no congelar ni trabar el navegador de la PS3 ni el celular/PC.
- No modifica archivos de sistema, ni dev_blind ni flash; solo utiliza las llamadas seguras estándar de webMAN MOD (`/popup.ps3`, `/mount.ps3/unmount` y `/shutdown.ps3`).