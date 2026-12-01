# Delacruz Kids · Colección de Navidad

Demo pública: https://jbustoscasta.github.io/delacruz/

Frontend estático HTML/CSS/JavaScript, servido por GitHub Pages desde main. Sin dependencias ni recursos externos en tiempo de ejecución.

## Diseño

- Portada editorial estática con la foto aprobada de las dos niñas y su conejo de peluche. Logo transparente, texto y llamada a la acción como capas HTML accesibles; la foto no se ha regenerado ni se recorta. Sustituye el antiguo slider de campañas.
- Cabecera responsive: composición de foto y texto en escritorio y orden vertical en móvil, conservando el encuadre completo de la fotografía.
- Fotografías originales del catálogo sin sustituciones. Fondos publicitarios generados por separado y fotos originales montadas sobre ellos. Los PNG maestros se verificaron píxel por píxel antes de su optimización web.
- Debajo de la portada, carrusel de las diez prendas ya diseñadas, con las imágenes y máscaras recuperadas de coverflow-v6.html. Navegación horizontal desde la primera prenda a la izquierda, botones, teclado, arrastre y selección por modelo. Abre la ficha de personalización existente. Swiper 11.2.10 se aloja localmente con su licencia MIT; no depende de un CDN en tiempo de ejecución. Los recursos de la antigua campaña quedan conservados, sin aparecer en portada.
- Tipografía Noto Serif Display alojada localmente, con licencia incluida. Paleta burdeos, salvia y marfil, catálogo de cuatro columnas en escritorio y dos en móvil, navegación y fichas adaptadas a pantallas pequeñas.

## Funciones

Diez modelos, filtros por colección y color, tallas de 1–2 a 9–10, inicial A–Z, previsualización, bordado de referencia y detalle ampliado. Personalización independiente de las parejas, bolsa persistente y checkout simulado. 34,90 € por unidad, 59,90 € por pareja completa; envío gratis desde 49 € tras promociones. Los precios y las condiciones deben validarse antes de vender.

El bordado digital es orientativo. No representa una nueva fotografía del producto. El logotipo corporativo se ha sustituido por el archivo facilitado el 1/12/2026, sin fondo. Se incluye el PNG transparente y una copia WebP sin pérdida para web. Los logos de las etiquetas en las fotografías de prendas permanecen intactos, porque forman parte del producto fotografiado.

## Validación de esta actualización

Sintaxis JavaScript, estructura HTML, referencias de archivos, IDs únicos y enlaces internos comprobados. Verificación programática del carrusel (navegación, pausa, teclado y fallo de imágenes) y del flujo de catálogo, filtros, tallas e iniciales obligatorias, personalización independiente, bolsa, promoción, envío y resumen. Revisión visual y funcional en navegador de escritorio y maquetación de 390 px: marca y banners, búsqueda, favoritos persistentes, miniaturas, foto ampliada, tallas e iniciales independientes, promoción y bolsa. Sin errores de aplicación observados. Las pruebas móviles son de maquetación en navegador, no una prueba física en iPhone.

## Antes de vender

Esta web sigue siendo una demostración: no cobra ni crea pedidos reales. Falta integrar catálogo y stock de servidor, pagos, webhooks y pedidos persistentes, correos y administración. Validar datos fiscales, medidas, plazos y textos legales antes del lanzamiento comercial. No introducir datos reales en el checkout de prueba.

## Actualización de marca y presentación

Logo transparente original en cabecera, pie y banners. Búsqueda sin distinción de acentos por modelo, color, cuello o tejido; filtros combinables, estados vacíos y restablecimiento. Favoritos locales con acceso desde la cabecera. Galería con miniaturas, zoom de fotografía en diálogo nativo y ayuda de talla sin medidas inventadas. Acciones de compra visibles al desplazarse, resumen de selección, foco contenido e inactividad del fondo de los diálogos. Las páginas experimentales del repositorio conservan su interacción y solo reciben la actualización del logotipo. Implementación propia; se consultaron patrones de galería de Shopify Dawn como referencia, sin copiar su código.

## Portada con las dos niñas

Foto de origen: «Hermanas y su conejo de peluche.png», facilitada como creación del otro chat. Se utiliza una copia WebP optimizada del mismo encuadre; no se modifican las niñas, sus rostros ni sus prendas. Texto: «El estilo empieza aquí. Sudaderas con alma de sastrería. Cuellos especiales y su inicial bordada.» Logo PNG/WebP transparente como elemento independiente.

Verificado en navegador: cabecera en escritorio y composición de 390 px, ausencia de desbordamiento de página, carrusel de diez prendas, navegación siguiente y acceso a la ficha del modelo correcto. La tienda y su checkout continúan en modo de demostración.
