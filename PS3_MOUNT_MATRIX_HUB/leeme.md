Qué hace:
PS3_MOUNT_MATRIX_HUB es un centro de comando e indexación de rutas de montaje directo de juegos e ISOs diseñado para webMAN MOD en consolas PlayStation 3 con HEN o CFW. Permite organizar bibliotecas distribuidas en servidores de red local (ps3netsrv en PC/NAS - net0, net1, net2), discos USB externos (`dev_usb000` a `dev_usb007`) y el almacenamiento interno (`dev_hdd0`). Genera URLs de montaje estructuradas, permite probar enlaces con comprobador de estado webMAN MOD, ofrece filtros por categoría (PS3, PS2, PSX, PSP, DVD/BD) y cuenta con un generador de matriz de comandos para ejecución ágil desde celulares, tablets, PCs o el mismo navegador de la PS3.

Cómo se usa:
1. Ingrese la dirección IP de su consola PS3 y el puerto de webMAN MOD (por defecto: 80).
2. Configure la IP del servidor ps3netsrv o el punto de montaje local/USB.
3. Agregue o seleccione carpetas e ISOs desde la matriz preconfigurada o cree accesos directos personalizados indicando la ruta exacta (ej: `/net0/PS3ISO/Juego.iso` o `/dev_usb000/GAMES/BLES00000`).
4. Presione "Montar en PS3" para enviar la instrucción HTTP directa `/mount.ps3/RUTA`.
5. Si lo desea, utilice las funciones de automontaje rápido, desmontaje seguro o guarde su biblioteca actual en el almacenamiento local del navegador (`localStorage`).

Precauciones:
- No requiere backend ni instalación de dependencias externas. Es un único archivo HTML+CSS+JS 100% autocontenido.
- Para evitar sobrecargas de RAM en el navegador web nativo del XMB de PS3, se utiliza un diseño ligero con menús colapsables e hilos de ejecución mínimos.
- Asegúrese de tener activado webMAN MOD y el servicio ps3netsrv corriendo en su PC/NAS si utiliza montajes por red (`net0`/`net1`).