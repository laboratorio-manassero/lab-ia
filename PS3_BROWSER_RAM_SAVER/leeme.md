Qué hace: PS3_BROWSER_RAM_SAVER es un panel de control ultra-liviano y gestor modular para webMAN MOD optimizado para el navegador interno de la PS3 (NetFront) o para control remoto desde celular/PC. Permite ejecutar comandos de control de consola (desmontar discos, consultar temperaturas, reiniciar VSH, apagar y notificaciones OSD) pudiendo activar o desactivar módulos dinámicamente para reducir la carga en pantalla y evitar cuelgues por falta de memoria RAM (OutOfMemory).

Cómo se usa:
1. Copiá la carpeta `PS3_BROWSER_RAM_SAVER` a un pendrive USB (ej. `dev_usb000`), a tu servidor web local o abrila directamente desde el navegador de la PS3, celular o PC en la misma red local.
2. Ingresá la dirección IP de tu PS3 con webMAN MOD en el campo "IP PS3" (usá `127.0.0.1` si la abrís directo en la consola) y tocá "Guardar IP".
3. Pulsá "Probar Conexión" para comprobar que webMAN MOD esté activo y responda en el puerto 80.
4. En la pestaña "Ajustes RAM" podés habilitar o deshabilitar módulos según tus necesidades (Discos, Sistema, OSD). El botón "Aplicar y Limpiar RAM del Navegador" fuerza la recolección de basura del motor JavaScript y limpia el historial de salida.
5. Utilizá los botones de comandos rápidos para gestionar ISOs, temperaturas o apagar/reiniciar la consola sin sobrecargar el XMB.

Precauciones:
- Esta herramienta NO modifica archivos de sistema ni toca particiones críticas (`dev_flash` o `dev_blind`). Es 100% segura.
- Si usás la herramienta directamente en la PS3, mantené desactivados los módulos que no uses para conservar la memoria RAM del navegador NetFront.