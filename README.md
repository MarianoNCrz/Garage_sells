# Venta de garage

Página simple, sin instalación ni dependencias. Netlify publica la carpeta `sitio/`.

- `sitio/articulos.js`: artículos, precios, contactos de WhatsApp y zona. Es lo único que se toca en el día a día.
- `sitio/fotos/<artículo>/`: las fotos de cada artículo, numeradas.
- `pendientes/`: fotos listas de cosas que todavía no tienen precio. No se publican en la página.

## Sumar un artículo
1. Crear `sitio/fotos/nombre-del-articulo/` con las fotos en JPG (el HEIC del iPhone no se ve en los navegadores).
2. Copiar un bloque en `sitio/articulos.js` y cambiar los datos.
3. Subir el cambio: Netlify actualiza la página solo.

## Marcar como vendido
Cambiar `estado: "disponible"` por `"reservado"` o `"vendido"`. Lo vendido pasa al final.
