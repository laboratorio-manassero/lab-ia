Qué hace: PS3_REMOTE_CONTENT_EXPLORER es un explorador dinámico y visual de rutas de almacenamiento para consola PS3 con HEN y webMAN MOD. Permite navegar visualmente entre distintas unidades de almacenamiento (Disco Interno `dev_hdd0` o puertos USB `dev_usb000` al `dev_usb007`) y subdirectorios de juegos (`PS3ISO`, `PS2ISO`, `PSXISO`, `PSPISO`, `GAMES`, `packages`), filtrar por nombre y ejecutar comandos de montaje/lanzamiento directo hacia webMAN MOD sin saturar la memoria RAM de la consola.

Cómo se usa:
1. Abrí esta aplicación web desde el navegador de tu PS3, celular, tablet o PC conectada a la misma red WiFi/Ethernet que la consola.
2. En la barra superior, configurá la dirección IP de tu PS3 (por defecto `127.0.0.1` si se abre desde la misma PS3, o la IP local de la consola como `192.168.1.15` si se abre desde el celular/PC).
3. Seleccioná el volumen de origen (`dev_hdd0` o `dev_usb000`) y la carpeta de categoría (`PS3ISO`, `PS2ISO`, `PSXISO`, etc.).
4. Si tenés juegos o imágenes ISO cargadas, elegí el archivo o tipeá el nombre exacto de la ISO/Directorio para generar al instante el enlace de montaje de webMAN MOD.
5. Hacé clic en "Montar / Lanzar Juego" para enviar la instrucción HTTP GET `/mount.ps3/<ruta>` a webMAN MOD y cargar la ISO automáticamente en el XMB.

Precauciones:
- La aplicación no modifica ni borra archivos del sistema de la consola; solo genera peticiones de montaje mediante webMAN MOD.
- Diseñado con HTML/CSS/JS puro ultraliviano sin animaciones pesadas para no consumir memoria del sistema en el navegador del XMB de la PS3.
- No utiliza dependencias ni requiere servidores Node.js, Python o backend externo.