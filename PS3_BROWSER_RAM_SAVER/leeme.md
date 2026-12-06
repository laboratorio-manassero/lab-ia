Qué hace: PS3_BROWSER_RAM_SAVER es un panel de control ultra-liviano y modular para webMAN MOD en consolas PlayStation 3 con HEN / CFW. Diseñado especialmente para ejecutarse sin saturar la limitada memoria RAM del navegador nativo de PS3 (NetFront) o como panel remoto desde un celular o PC en la misma red local. Permite desmontar discos, chequear temperaturas, reiniciar VSH, apagar la consola y enviar avisos OSD en pantalla, con la capacidad de deshabilitar módulos no utilizados para reducir al mínimo el consumo de recursos.

Cómo se usa:
1. Copiá la carpeta `PS3_BROWSER_RAM_SAVER` en un pendrive USB (ej. `/dev_usb000/PS3_BROWSER_RAM_SAVER/index.html`), cargala en tu servidor local o abrila desde el navegador de tu PS3, celular o computadora dentro de la misma red local WiFi/Ethernet.
2. Ingresá la dirección IP de tu PS3 con webMAN MOD en el campo "IP PS3" (si la abrís desde el propio navegador de la PS3, podés usar `127.0.0.1`) y hacé clic en "Guardar IP".
3. Tocá "Probar Conexión" para verificar que el servidor webMAN MOD esté activo y respondiendo.
4. En la pestaña "Ajustes RAM" podés habilitar o deshabilitar módulos (Discos, Sistema, OSD). Al presionar "Aplicar y Limpiar RAM del Navegador", se depuran los registros temporales y se deshabilitan las pestañas inactivas para liberar memoria en el navegador.
5. Accedé a las pestañas disponibles para realizar acciones inmediatas (montar/desmontar, ver temperaturas de CPU/RSX, emitir notificaciones emergentes en pantalla o reiniciar la consola).

Precauciones:
- Esta herramienta opera pura y exclusivamente a través de solicitudes HTTP estándar a la API de webMAN MOD. No toca ni modifica áreas críticas como `dev_flash` ni `dev_blind`.
- Al utilizarse dentro del navegador de la consola PS3, se aconseja mantener deshabilitados los módulos que no se precisen para evitar cierres imprevistos por falta de memoria RAM en el navegador.