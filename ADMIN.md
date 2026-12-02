# Administración Delacruz Kids

La rama `admin-catalogo` incluye `admin.html`, `assets/admin.js`, `assets/catalog-data.js` y la integración del catálogo con la landing, el perchero, la ficha, los filtros y la cesta. Los diez productos originales se mantienen.

## Probar sin publicar

Descarga esta rama como ZIP, descomprime y abre `admin.html` en un servidor local (por ejemplo, `python3 -m http.server 8000` desde la carpeta y visita `http://localhost:8000/admin.html`). Los borradores se conservan en IndexedDB del navegador. La tienda solo consume el catálogo publicado, no los borradores. Exporta una copia JSON antes de cambiar de dispositivo.

## Publicar

Tras revisar la rama, intégrala en `main` y verifica la publicación de GitHub Pages. El panel quedará en `/delacruz/admin.html`. No se añade enlace visible en la tienda. Para publicar, usa un token de acceso de GitHub de grano fino limitado al repositorio `Jbustoscasta/delacruz`, con permiso Contents de lectura/escritura y caducidad breve. No se guarda el token en el código ni en IndexedDB. El panel es una interfaz pública: la autorización real de escritura depende de GitHub, no de ocultar la URL. Antes de usar tokens, revisa el código y sirve el panel por HTTPS. Las fotos y los datos de catálogo publicados, incluidos productos ocultos, son públicos en el repositorio; no incluyas información confidencial. El panel crea un commit con las imágenes y el catálogo, y no fuerza la referencia de la rama. Evita editar desde varios dispositivos a la vez: no hay fusión de borradores concurrentes.

## Alcance

Alta, edición, duplicado, borrado, orden, visibilidad, perchero, precio, fotos WebP, color y posición orientativa del bordado, talla y disponibilidad, parejas y configuración de envíos/promoción. Los nuevos productos empiezan ocultos. La disponibilidad limita las cantidades de la cesta demo por talla, pero no descuenta inventario global ni reserva unidades entre clientes. La promoción de pareja aplica un precio máximo configurado por cada dos unidades, empezando por las de mayor precio; nunca encarece la compra. No se procesan pedidos ni pagos reales. Antes del lanzamiento comercial, conectar autenticación de equipo (si se necesita acceso privado al panel), checkout seguro, pedidos e inventario en servidor, y revisar las condiciones de compra.

## Verificación

Sintaxis JavaScript comprobada y cinco casos de precio/promoción verificados: una prenda, dos originales, precios mixtos, prendas por debajo del precio promocional y promoción desactivada. Pendiente prueba integral en navegador y publicación real autorizada.
