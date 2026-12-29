# Heladería Vikko

Web de pedidos (clientes) y caja (personal), estática, con base de datos en Supabase.

- `public/index.html`: carta y pedido del cliente. Guarda el pedido en Supabase y abre WhatsApp con el mensaje y el aviso de transferencia.
- `public/caja.html`: caja con login (Supabase Auth). Pedidos en tiempo real, venta de mostrador y cierre del día.
- `public/catalog.js`: productos, precios y sabores (lo usan las dos páginas).
- `public/carta.js`: aplica sobre `catalog.js` lo que se edita en la caja (precios, agotados, sabores nuevos, horario).
- `public/show.js` y `show.css`: efectos de la página de clientes (portada con stickers, vaso con los sabores). Un sabor nuevo sin color propio usa el de su familia.
- `public/modo.js`: decide si el celular usa el modo liviano (copa en foto, sin vidrio ni animaciones continuas). Se fuerza con `?liviano` o `?completo`.
- `public/seguimiento.js` y `flujo.css`: seguimiento del pedido y pedido en tres pasos (clientes).
- `public/tablero.js` y `tablero.css`: tablero de pedidos y estructura de la caja. Los minutos de demora se cambian arriba de `tablero.js`.
- `public/precios.js`: la caja compara cada pedido web con la carta y marca "Revisar" si un precio no coincide.
- `public/ui.js` y `colores.js`: íconos y colores de sabores que comparten las dos páginas.
- `public/muestra.js`: `/?muestra` y `/caja?muestra` se recorren con datos de ejemplo, sin tocar la base.
- `public/config.js`: URL y clave **publishable** de Supabase (son públicas; nunca poner la secret key).
- `supabase/schema.sql`: tabla `orders`, permisos (RLS) y tiempo real. Se corre una vez en el SQL Editor.
- `supabase/promos.sql` y `supabase/carta.sql`: promo del día; carta editable y teléfono del cliente. Correr `carta.sql` antes de publicar la web que la usa.
- `supabase/seguimiento.sql`: deja que cada cliente vea el estado de su propio pedido. Sin correrlo, la web anda igual pero no muestra el seguimiento.
- `supabase/limites.sql`: freno a pedidos falsos (topes por teléfono, por rato y por día, arriba del archivo). Sin correrlo, la web anda igual pero sin freno.

Publicación: Cloudflare Workers sirve la carpeta `public` de la rama `main` (ver `wrangler.jsonc`), sin paso de build; encabezados en `public/_headers`. `netlify.toml` queda para la dirección anterior.

Para dar acceso a la caja a otra persona: crear su usuario en Supabase > Authentication > Users y correr
`insert into public.staff (email) values ('su@email.com');` en el SQL Editor.
