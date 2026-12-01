# Delacruz Kids · v3 — Cierre de diseño

Frontend estático: abrir index.html a través de un servidor HTTP. Las fotografías del catálogo y el logo se incluyen en assets/. No requiere librerías externas. El HTML de demostración independiente se entrega aparte.

## Alcance
- Catálogo de 10 productos y 20 fotografías del briefing de María del 1/12/2026.
- Filtros de colección y color; selector de talla 1–2 a 9–10; inicial obligatoria A–Z; previsualización, foto de bordado y detalle del cuello.
- Selección independiente y compra consecutiva de parejas; bolsa y cálculo de promoción y envío; checkout simulado con resumen por prenda.
- Marca: logo del briefing inicial; el archivo de la actualización de colores de las 18:23 no pudo descargarse. Sustituir assets/logo.webp por el definitivo.
- Portada editorial con las fotos originales (pendiente de fotografía lifestyle aprobada, si se quiere usar).
- Bordado digital orientativo; validar letra, posición, tamaño y color con el taller.
- Promoción por cada pareja completa: confirmar para pedidos de 3 o más unidades. No se muestra precio anterior ni se promete entrega antes de Navidad sin confirmar.

## Antes de vender
- Backend de catálogo/stock, precios y promociones validados en servidor; pedidos persistentes; pasarela de pago y webhooks firmados e idempotentes; correo de confirmación al cliente y pedidos@bydelacruz.es; seguimiento y panel de administración protegido.
- Confirmar titular, datos fiscales, plazos, medidas, políticas y consentimiento si se añade analítica no esencial; no se recaban datos en la simulación. El sitio no está publicado y no tiene pasarela real.

## Pruebas
Chromium, vista de escritorio y móvil emulada: 10 fichas, filtros por género y color, iniciales y tallas distintas, recomendación a juego, 1 prenda 39,80 € y 2 prendas 59,90 €, resumen de checkout, sin errores JavaScript detectados en el HTML independiente. No se ha probado un pago real.
