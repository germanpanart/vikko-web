-- Heladería Vikko: el cliente puede ver en qué paso está SU pedido
-- Pegar en Supabase > SQL Editor > New query y tocar "Run". Se puede correr más de una vez.
-- No cambia pedidos ni permisos existentes. Mientras no se corra, la web funciona igual pero sin el seguimiento.

-- Devuelve solo el estado y si está cobrado, y solo a quien tiene el id del pedido (lo genera
-- el celular del cliente y no se puede adivinar). Nunca devuelve nombre, teléfono ni dirección.
create or replace function public.estado_pedido(p_id uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('status', status, 'paid', paid)
  from public.orders
  where id = p_id and created_at > now() - interval '24 hours';
$$;
revoke all on function public.estado_pedido(uuid) from public;
grant execute on function public.estado_pedido(uuid) to anon, authenticated;
