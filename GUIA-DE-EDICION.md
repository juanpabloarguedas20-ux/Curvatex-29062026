# Guía rápida de edición - Curvatex

Esta entrega es un sitio estático para abrir y editar en Dreamweaver. No necesita instalación, compilación ni servidor especial.

## Archivos principales

- `index.html`: página principal.
- `assets/css/styles.css`: estilos visuales del sitio.
- `assets/js/main.js`: menú móvil, carrusel y enlace central de WhatsApp.
- `assets/img/`: imágenes reemplazables extraídas del PDF.
- `catalogo/index.html`: ruta base del catálogo.
- `blog/index.html`: ruta base del blog.
- `gracias.html`: página posterior al envío del formulario.
- `productos/`: rutas reservadas para futuras landings de producto.
- `legal/`: páginas base para términos, privacidad y libro de reclamaciones.

## Cambios frecuentes

- WhatsApp principal: editar `WHATSAPP_URL` en `assets/js/main.js`.
- WhatsApp del catálogo: editar `WHATSAPP_PHONE` en `assets/js/main.js`.
- QR de asesores: reemplazar `assets/img/qr-asesores-whatsapp.png` por una imagen con el mismo nombre.
- Banners o fotos: reemplazar los archivos correspondientes en `assets/img/`.
- Sección fabricantes: reemplazar `assets/img/seccion-fabricantes.png`; el botón `Ver catálogo` sigue siendo editable en `index.html`.
- Fondo de más vendidos: reemplazar `assets/img/fondo-mas-vendidos.jpg`.
- Productos del carrusel: editar cada bloque `<article class="product-card">` en `index.html`.
- Enlaces de productos: cambiar el `href` del botón, de la imagen y de cada talla dentro de su tarjeta.
- Productos del catálogo: editar cada bloque `<article class="catalog-product">` en `catalogo/index.html`.
- Anclas del catálogo: usar los `id` de cada producto, por ejemplo `catalogo/index.html#body-efecto-lipo-tira-ancha`.
- Mensaje por talla: cada talla usa `data-product` y `data-size`; el texto final se arma en `assets/js/main.js`.
- Formulario: actualmente envía a `gracias.html`; si luego se conecta a un CRM o correo, cambiar el atributo `action` del formulario en `index.html`.

## Recomendación de estructura

Mantener HTML, CSS, JS e imágenes separados ayuda a seguir trabajando por etapas: primero home, luego catálogo, blog y después landings por producto. Para GitHub Pages, subir completa la carpeta `curvatex-sitio` y usar `index.html` como entrada principal.
