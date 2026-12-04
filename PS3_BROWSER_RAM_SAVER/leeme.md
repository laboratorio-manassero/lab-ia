Qué hace: PS3_BROWSER_RAM_SAVER es un gestor modular de consumo ultra-bajo diseñado específicamente para el navegador de internet interno de la PS3 (o desde un teléfono/PC). Su objetivo principal es evitar que el navegador Web de la PS3 se quede sin RAM y sufra cierres inesperados (OutOfMemory) o congelamientos al enviar comandos a webMAN MOD. Permite habilitar o deshabilitar módulos (Control de Temperatura/Cooler, Gestión de Discos/Juegos, Comandos de Sistema, Notificaciones OSD) de forma dinámica: el código y elementos de los módulos desactivados no ocupan memoria innecesaria en el navegador, maximizando la fluidez en la consola.

Cómo se usa:
1. Copiá la carpeta `PS3_BROWSER_RAM_SAVER` o su archivo `index.html` dentro de tu servidor web local, almacenamiento USB o dirígete a él desde el navegador de tu PS3 / PC / Smartphone.
2. Ingresá la dirección IP de tu consola PS3 con webMAN MOD en el campo "IP PS3" y hacé clic en "Guardar IP" (por defecto usará la IP actual si se ejecuta localmente o la última guardada en localStorage). Hacé clic en "Probar Conexión" para verificar la respuesta HTTP de la consola.
3. Entrá al panel de "Ajustes RAM".
4. Activá ÚNICAMENTE los módulos que vayas a usar en tu sesión (por ejemplo, activá solo "Control de Discos" si vas a montar juegos). Hacé clic en "Aplicar y Limpiar RAM del Navegador".
5. Los módulos desactivados no consumirán recursos ni ejecutarán procesos innecesarios en el navegador de la PS3.

Precauciones:
- No requiere permisos ni modificaciones en dev_flash o dev_blind. Es 100% seguro y se comunica mediante solicitudes HTTP estándar dirigidas a webMAN MOD (puerto 80).
- Diseñado con interfaz en modo oscuro de alto contraste y fuentes estándar para asegurar una renderización rápida sin cargar fuentes externas o librerías pesadas en NetFront (navegador PS3).