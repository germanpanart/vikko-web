# Heladería Vikko

Web de pedidos (clientes) y caja (personal), estática, con base de datos en Supabase.

- `public/index.html`: carta y pedido del cliente. Guarda el pedido en Supabase y abre WhatsApp con el mensaje y el aviso de transferencia.
- `public/caja.html`: caja con login (Supabase Auth). Pedidos en tiempo real, venta de mostrador y cierre del día.
- `public/catalog.js`: productos, precios y sabores (lo usan las dos páginas).
- `public/carta.js`: aplica sobre `catalog.js` lo que se edita en la caja (precios, agotados, sabores nuevos, horario).
- `public/show.js` y `show.css`: efectos de la página de clientes (portada con stickers, vaso con los sabores). Un sabor nuevo sin color propio usa el de su familia.
- `public/config.js`: URL y clave **publishable** de Supabase (son públicas; nunca poner la secret key).
- `supabase/schema.sql`: tabla `orders`, permisos (RLS) y tiempo real. Se corre una vez en el SQL Editor.
- `supabase/promos.sql` y `supabase/carta.sql`: promo del día; carta editable y teléfono del cliente. Correr `carta.sql` antes de publicar la web que la usa.

Publicación: Cloudflare Workers sirve la carpeta `public` de la rama `main` (ver `wrangler.jsonc`), sin paso de build; encabezados en `public/_headers`. `netlify.toml` queda para la dirección anterior.

Para dar acceso a la caja a otra persona: crear su usuario en Supabase > Authentication > Users y correr
`insert into public.staff (email) values ('su@email.com');` en el SQL Editor.
