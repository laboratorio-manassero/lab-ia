Qué hace: PS3_BROWSER_RAM_SAVER es un gestor modular y panel de control de consumo ultra-bajo diseñado específicamente para el navegador de internet interno de la PS3 (NetFront) y compatible con control remoto desde celulares o PC. Su objetivo principal es evitar que el navegador se quede sin memoria RAM y sufra cierres inesperados (OutOfMemory) o congelamientos al interactuar con webMAN MOD. Permite habilitar o deshabilitar módulos (Control de Discos, Comandos de Sistema, Notificaciones OSD) dinámicamente para que los elementos inactivos no consuman recursos en la consola.

Cómo se usa:
1. Copiá la carpeta `PS3_BROWSER_RAM_SAVER` a tu almacenamiento USB, servidor web local o accedé a ella directamente desde el navegador de tu PS3, celular o PC conectada a la misma red local.
2. Ingresá la dirección IP de tu PS3 con webMAN MOD en el campo "IP PS3" (por defecto 127.0.0.1 si se abre dentro de la misma consola) y hacé clic en "Guardar IP". Usá el botón "Probar Conexión" para verificar que webMAN MOD responda.
3. Entrá a la pestaña "Ajustes RAM" y activá o desactivá los módulos según lo que vayas a utilizar. Usá el botón "Aplicar y Limpiar RAM del Navegador" para optimizar la sesión actual, limpiar registros y liberar memoria DOM innecesaria.
4. Navegá entre las pestañas activas para montar/desmontar discos, inspeccionar temperaturas, reiniciar la consola o enviar notificaciones emergentes a la pantalla de la PS3.

Precauciones:
- No modifica archivos del sistema ni toca `dev_flash` o `dev_blind`. Es totalmente seguro y opera mediante peticiones HTTP estándar hacia la API web de webMAN MOD.
- Diseñado con estilo visual oscuro nativo, sin fuentes externas ni frameworks pesados para garantizar una renderización rápida, estable y fluida en la PS3 sin saturar la RAM del sistema ni del XMB.