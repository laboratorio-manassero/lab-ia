Qué hace:
PS3 Crash Diagnostic Logger es una utilidad ligera de auditoría y diagnóstico para PlayStation 3 con HEN + webMAN MOD. Permite a los usuarios y técnicos registrar, categorizar y analizar congelamientos (freezes), pantallas negras, apagados repentinos con pitidos (bleeps/overheat) y fallos en la activación de HEN. Además, consulta en tiempo real las temperaturas y estado del sistema mediante comandos HTTP de webMAN MOD y proporciona estimaciones de reparación/mantenimiento en pesos argentinos (ARS).

Cómo se usa:
1. Abra la utilidad desde el navegador del celular, PC o desde la propia PS3 (accediendo al archivo index.html o vía servidor local/webMAN).
2. En la barra superior, configure la dirección IP de su consola PS3 con webMAN MOD activo (ej. 192.168.1.15) y presione "Guardar IP".
3. Haga clic en "Consultar webMAN" para verificar las temperaturas de RSX/CPU o enviar comandos directos a webMAN MOD (como verificar estado, reiniciar o activar abanicos al 100%).
4. Para registrar un cuelgue: llene el formulario indicando el juego/aplicación, tipo de incidente (Freeze, Pantalla Negra, Apagado con Pitidos, Fallo de HEN), síntomas previos (artefactos visuales, audio en bucle, etc.), horas de sesión previa y temperatura estimada o detectada.
5. Presione "+ Guardar Registro". El incidente se guardará en la memoria local (localStorage) y recalculará las estadísticas de estabilidad y frecuencia de fallos.
6. Puede exportar el registro completo en formato JSON para respaldar los datos o presionar "Generar Diagnóstico Formateado" para copiar un informe listo para enviar a un servicio técnico.

Precauciones:
- La aplicación no modifica la memoria interna de la consola ni interactúa con dev_blind ni flash. Todo el diagnóstico se procesa localmente en el navegador.
- Si webMAN MOD no responde a los comandos HTTP, verifique que la consola y el dispositivo estén en la misma red local (Wi-Fi/Ethernet) y que el servidor web de webMAN (puerto 80) esté activo.