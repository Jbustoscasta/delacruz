# Delacruz Kids · Administración y comercio

La rama admin-catalogo contiene la landing, el panel y el servidor Node.js/Express con SQLite persistente. GitHub Pages solo sirve la demo estática: para acceso privado, pagos, pedidos y ventas, desplegar el servidor Node en hosting compatible con HTTPS y volumen persistente. No fusionar con producción hasta las pruebas.

## Instalación
1. Descargar la rama, instalar Node 22.13+ actualizado y ejecutar npm install.
2. Ejecutar npm run password en terminal privado. Configurar ADMIN_EMAIL y ADMIN_PASSWORD_HASH con el hash generado. No introducir contraseñas ni claves en GitHub. Una cuenta administrativa por instalación; sin recuperación por email ni roles múltiples.
3. Configurar PUBLIC_ORIGIN (URL HTTPS), DATA_DIR (volumen privado persistente), PORT. Para localhost únicamente, LOCAL_DEV=true y PUBLIC_ORIGIN=http://localhost:8080. Node no carga .env automáticamente: utilizar variables de entorno o node --env-file=.env server/app.mjs.
4. Mantener ENABLE_PAYMENTS=false hasta revisar todo. Entrar en /admin.html; tienda en /. Hacer copias consistentes de SQLite y uploads, y probar restauración. No copiar datos de clientes a GitHub.
5. Una instancia de servidor con SQLite; revisar proxy y límites de acceso si se escala.

## Pagos
Stripe Checkout alojado. Configurar claves de prueba STRIPE_SECRET_KEY y STRIPE_WEBHOOK_SECRET y un endpoint de webhook en /api/stripe/webhook. Suscribir checkout.session.completed, checkout.session.async_payment_succeeded, checkout.session.async_payment_failed y checkout.session.expired. Revisar aviso legal, privacidad, precios e impuestos, condiciones de devolución y plazos de entrega antes de establecer LEGAL_READY=true y ENABLE_PAYMENTS=true. Probar en Stripe test mode antes de claves reales. Configurar recibos en Stripe si se desean; no hay correo transaccional propio.

El servidor recalcula importes a partir del catálogo persistido y valida talla, inicial, precio final, país y cantidades. No recibe tarjeta. El pedido se marca pagado por webhook firmado, no por una URL de retorno. Peticiones repetidas usan idempotencia. La pantalla de retorno confirma solo si consta el pago.

## Administración
- Catálogo: alta/edición/duplicado/borrado, fotos WebP, orden, visibilidad, perchero, tallas, bordado, parejas, precios, promoción y envíos.
- Borradores locales; publicación por API privada y versión de catálogo, sin tokens GitHub. Datos en SQLite; fotos en volumen persistente. Los productos ocultos no se incluyen en el catálogo público; fotos previamente publicadas no son secretas.
- Pedidos: últimos 1000, búsqueda, filtros, datos de entrega e inicial por prenda, estados de preparación/envío/entrega, seguimiento, notas y CSV. Cancelar NO devuelve dinero: gestionar y verificar el reembolso en Stripe. No hay sincronización automática de reembolsos, facturación fiscal ni envío de emails de seguimiento.
- Ventas: cobros registrados no cancelados, pedidos pagados, ticket medio, modelos más vendidos y evolución diaria. No son contabilidad ni beneficio neto.
- Stock manual: no se descuenta automáticamente, no hay reservas ni sincronización entre pedidos. Pedidos simultáneos pueden superar disponibilidad; confirmar manualmente.

## Seguridad y pruebas pendientes
Sesión de 8 horas en cookie HttpOnly, SameSite=Strict, Secure en HTTPS, hash scrypt, control de origen, límites de acceso y credenciales solo servidor. Revisar configuración del proxy, retención y protección RGPD, copias, permisos, dependencias y políticas de seguridad antes de lanzar. Estadísticas y pedidos no se publican en el repositorio. 
Ejecutar npm test. Pendiente instalación de dependencias y pruebas E2E reales con servidor, autenticación, persistencia, navegador y Stripe test mode. No desplegado ni cobros activados.
