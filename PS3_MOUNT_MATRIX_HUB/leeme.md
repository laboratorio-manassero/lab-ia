Qué hace:
PS3 Mount Matrix Hub es una herramienta web liviana y modular para gestionar y ejecutar montajes de juegos y contenidos en PlayStation 3 con HEN y webMAN MOD. Permite centralizar en una matriz interactiva rutas locales (/dev_hdd0, /dev_usb000, /dev_usb001) y conexiones de red ps3netsrv (/net0, /net1, /net2). Genera y envía comandos directos a webMAN MOD mediante peticiones HTTP asíncronas no bloqueantes, facilitando el cambio rápido de imágenes ISO o carpetas sin saturar la memoria RAM del navegador de la consola.

Cómo se usa:
1. Configuración de IP:
   - En la sección "Configuración de Consola", ingresá la dirección IP local de tu PS3 (por ejemplo, 192.168.1.45) y el puerto de webMAN MOD (por defecto 80). Si abrís la herramienta directamente en el navegador de la PS3, podés usar "127.0.0.1" o "localhost".
   - Presioná "Guardar IP" para mantener los datos guardados en el navegador y "Probar Conexión" para verificar que webMAN MOD responda.

2. Matriz de Montajes:
   - La tabla incluye accesos rápidos preconfigurados para rutas típicas de PS3 (PS3ISO, PSXISO, BLES/BLUS en disco interno, USB y ps3netsrv).
   - Presioná el botón "Montar" en la fila deseada para enviar el comando /mount.ps3/<ruta> a la consola.
   - Podés agregar nuevas entradas personalizadas usando el formulario "Agregar a la Matriz", especificando etiqueta, medio (HDD, USB, Red) y ruta exacta. Las entradas se guardan en el almacenamiento local del navegador (localStorage).
   - Si deseás volver a la lista original, presioná "Restaurar Defectos".

3. Acciones del Sistema:
   - Podés desmontar el juego actual con "Desmontar Actual", forzar un refresco de la lista de juegos con "Actualizar Juegos (XML)", inspeccionar la temperatura de CPU/RSX o reiniciar y apagar la consola cuando termines de jugar.

4. Módulos y Rendimiento:
   - En la barra superior podés activar o desactivar paneles (Configuración, Acciones Rápidas, Agregar Rutas, Registro) para dejar la interfaz minimalista y consumir el mínimo indispensable de memoria en la PS3.

Precauciones:
- Requiere tener PS3 HEN activado y el plugin webMAN MOD cargado en memoria antes de lanzar peticiones.
- No apagues ni reinicies la consola mientras se esté copiando, instalando paquetes o escribiendo contenido en el disco rígido o almacenamiento USB.
- Esta herramienta no modifica archivos de la memoria flash (dev_blind) ni altera configuraciones críticas del sistema operativo; únicamente despacha solicitudes HTTP convencionales a la API web de webMAN MOD.
- Si usás rutas de red (ps3netsrv), asegurate de que el servidor en PC o NAS esté encendido y en la misma red local para evitar demoras en las peticiones de montaje.