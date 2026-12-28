-- Heladería Vikko: freno a pedidos falsos en la web
-- Pegar en Supabase > SQL Editor > New query y tocar "Run". Se puede correr más de una vez.
-- No borra ni cambia pedidos. Solo mira los pedidos nuevos que entran por la web: la caja nunca se frena.
-- Si un pedido real queda afuera, al cliente le aparece el botón para mandarlo por WhatsApp.

create or replace function public.orders_limite() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  por_telefono constant int := 5;    -- pedidos con el mismo teléfono en 30 minutos
  por_rato     constant int := 30;   -- pedidos de toda la web en 10 minutos
  por_dia      constant int := 500;  -- pedidos de toda la web en el día
  hoy date := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
  t text := right(regexp_replace(coalesce(new.phone, ''), '\D', '', 'g'), 8);
begin
  if new.origin <> 'Web' then return new; end if;
  -- Un reintento de un pedido que ya entró no cuenta: sigue de largo y la base responde que está repetido
  if exists (select 1 from public.orders where id = new.id) then return new; end if;
  if length(new.items::text) > 20000 or length(new.delivery) > 200 or length(new.pay) > 60 then
    raise exception 'Pedido demasiado largo' using errcode = 'check_violation';
  end if;
  -- PT429 hace que la web reciba "demasiados pedidos"
  if (select count(*) from public.orders where origin = 'Web' and day = hoy) >= por_dia
    or (select count(*) from public.orders where origin = 'Web' and day >= hoy - 1 and created_at > now() - interval '10 minutes') >= por_rato
    or (length(t) = 8 and (select count(*) from public.orders where origin = 'Web' and day >= hoy - 1 and created_at > now() - interval '30 minutes'
        and right(regexp_replace(coalesce(phone, ''), '\D', '', 'g'), 8) = t) >= por_telefono) then
    raise exception 'Demasiados pedidos seguidos' using errcode = 'PT429';
  end if;
  return new;
end $$;
revoke all on function public.orders_limite() from public, anon, authenticated;
drop trigger if exists a_orders_limite on public.orders;
create trigger a_orders_limite before insert on public.orders for each row execute function public.orders_limite();
