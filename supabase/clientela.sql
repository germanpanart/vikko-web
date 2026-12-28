-- Heladería Vikko: descuentos, tarjeta de kilos y clientes que no volvieron
-- Pegar en Supabase > SQL Editor > New query y tocar "Run". Se puede correr más de una vez.
-- No borra ni cambia pedidos. Al correrlo no aparece nada en la página: cada cosa se publica desde la caja (pestaña Promos).
-- Las condiciones (porcentaje, fechas, topes) viven en la tabla "ajustes", con las claves cli|primera, cli|tarjeta, cli|vuelve y cli|repetir.

-- 1) Datos nuevos
alter table public.orders add column if not exists promos boolean;            -- el cliente aceptó recibir promos con este pedido
alter table public.orders add column if not exists aviso text;                -- lo que la caja tiene que revisar. Lo escribe solo la base

create table if not exists public.clientes (
  tel       text primary key check (tel ~ '^\d{10}$'),  -- característica + número, sin 0 ni 15
  nombre    text check (length(nombre) <= 80),
  acepta    boolean not null default false,             -- quiere recibir promos por WhatsApp
  acepta_en timestamptz,
  escrito   date,                                       -- último día en que la caja le mandó una promo
  kg_extra  numeric not null default 0 check (kg_extra >= 0),  -- kilos comprados en el mostrador
  premios   integer not null default 0 check (premios >= 0)    -- regalos entregados en el mostrador
);
alter table public.clientes enable row level security;
revoke all on public.clientes from anon, authenticated;
grant select, insert, update, delete on public.clientes to authenticated;
drop policy if exists "caja maneja clientes" on public.clientes;
create policy "caja maneja clientes" on public.clientes
  for all to authenticated using (public.is_staff()) with check (public.is_staff());

-- 2) Piezas internas (nadie las puede llamar desde afuera)
-- Teléfono en 10 dígitos, igual que waNum() de la caja. null si no se reconoce.
create or replace function public.vk_tel(t text) returns text
language plpgsql immutable set search_path = '' as $$
declare d text := regexp_replace(regexp_replace(regexp_replace(coalesce(t, ''), '\D', '', 'g'), '^(00)?54', ''), '^0', '');
begin
  if length(d) = 11 and left(d, 1) = '9' then d := substr(d, 2); end if;
  if length(d) = 12 then
    d := regexp_replace(regexp_replace(regexp_replace(d, '^(11)15(\d{8})$', '\1\2'), '^(\d{3})15(\d{7})$', '\1\2'), '^(\d{4})15(\d{6})$', '\1\2');
  end if;
  if length(d) = 10 and left(d, 2) = '15' then d := '11' || substr(d, 3); end if;
  if length(d) = 8 then d := '11' || d; end if;
  return case when length(d) = 10 then d end;
end $$;
create index if not exists orders_tel_idx on public.orders (public.vk_tel(phone));

create or replace function public.vk_hoy() returns date
language sql stable set search_path = '' as $$ select (now() at time zone 'America/Argentina/Buenos_Aires')::date $$;

create or replace function public.vk_items(j jsonb) returns setof jsonb
language sql immutable set search_path = '' as $$
  select x from jsonb_array_elements(case when jsonb_typeof(j) = 'array' then j else '[]'::jsonb end) x where jsonb_typeof(x) = 'object'
$$;

create or replace function public.vk_num(j jsonb) returns numeric
language sql immutable set search_path = '' as $$ select case when jsonb_typeof(j) = 'number' then (j #>> '{}')::numeric else 0 end $$;

-- Kilos que suma un pedido: solo los potes de 1 kg, 1/2 y 1/4
create or replace function public.vk_kilos(j jsonb) returns numeric
language sql immutable set search_path = '' as $$
  select coalesce(sum(least(greatest(public.vk_num(i -> 'q'), 0), 50) * case i ->> 'n' when '1 kg' then 1 when '1/2 kg' then 0.5 when '1/4 kg' then 0.25 else 0 end), 0)
  from public.vk_items(j) i
$$;

create or replace function public.vk_usa(j jsonb, que text) returns boolean
language sql immutable set search_path = '' as $$ select j @> jsonb_build_array(jsonb_build_object('b', que)) $$;

create or replace function public.vk_cfg(que text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select value from public.ajustes where key = 'cli|' || que and value ->> 'on' = 'true'
$$;

-- Tarjeta de un teléfono: kilos entregados y cobrados desde que se publicó, y regalos que le quedan
create or replace function public.vk_tarjeta(p_tel text) returns jsonb
language sql stable security definer set search_path = '' as $$
  with c as (select value v from public.ajustes where key = 'cli|tarjeta'),
  o as (select o.* from public.orders o, c where public.vk_tel(o.phone) = p_tel and o.created_at >= (c.v ->> 'desde')::timestamptz),
  k as (select coalesce((select kg_extra from public.clientes where tel = p_tel), 0)
             + coalesce((select sum(public.vk_kilos(items)) from o where paid and status = 'Entregado'), 0) kg,
               coalesce((select premios from public.clientes where tel = p_tel), 0)
             + (select count(*) from o where status <> 'Cancelado' and public.vk_usa(items, 'premio')) usados)
  select jsonb_build_object('kg', k.kg, 'libres', greatest(floor(k.kg / greatest((c.v ->> 'meta')::numeric, 1)) - k.usados, 0)) from k, c
$$;

-- Por qué no corresponde un beneficio, o null si corresponde. Sin teléfono o sin importe, esas partes no se miran.
create or replace function public.vk_mal(p_que text, p_tel text, p_base numeric) returns text
language plpgsql stable security definer set search_path = '' as $$
declare c jsonb := public.vk_cfg(p_que); e date;
begin
  if c is null then return 'apagado'; end if;
  if p_que = 'primera' then
    if (c ->> 'hasta')::date < public.vk_hoy() then return 'termino'; end if;
    if (select count(*) from public.orders where created_at >= (c ->> 'desde')::timestamptz and status <> 'Cancelado' and public.vk_usa(items, 'primera')) >= (c ->> 'tope')::int then return 'tope'; end if;
    if p_base < (c ->> 'min')::numeric then return 'min'; end if;
    if p_tel is not null and exists (select 1 from public.orders where public.vk_tel(phone) = p_tel and status <> 'Cancelado') then return 'ya'; end if;
  elsif p_que = 'vuelve' then
    if p_tel is null then return null; end if;
    select escrito into e from public.clientes where tel = p_tel;
    if e is null or e < public.vk_hoy() - (c ->> 'dias')::int then return 'no'; end if;
    if exists (select 1 from public.orders where public.vk_tel(phone) = p_tel and day >= e and status <> 'Cancelado' and public.vk_usa(items, 'vuelve')) then return 'ya'; end if;
  elsif p_que = 'premio' then return 'apagado';
  end if;
  return null;
end $$;

-- 3) Lo que puede preguntar la página
-- ¿Corresponde este beneficio? Se pregunta antes de mostrar los datos de pago.
create or replace function public.revisar_beneficio(p_que text, p_tel text default null, p_base numeric default null) returns text
language plpgsql stable security definer set search_path = '' as $$
declare t text := public.vk_tel(p_tel);
begin
  if p_que = 'premio' then
    if public.vk_cfg('tarjeta') is null then return 'apagado'; end if;
    return case when (public.vk_tarjeta(t) ->> 'libres')::int > 0 then null else 'no' end;
  elsif p_que in ('primera', 'vuelve') then return public.vk_mal(p_que, t, p_base);
  end if;
  return 'apagado';
end $$;

-- Kilos del cliente. Hace falta el id de un pedido suyo ya entregado y cobrado (lo guarda su celular y no se
-- puede adivinar), así nadie ve la tarjeta de otro poniendo su teléfono.
create or replace function public.mi_tarjeta(p_ids uuid[]) returns jsonb
language sql stable security definer set search_path = '' as $$
  select public.vk_tarjeta(public.vk_tel(phone)) from public.orders
  where id = any (p_ids[1:10]) and paid and status = 'Entregado' and public.vk_tel(phone) is not null and public.vk_cfg('tarjeta') is not null
  order by created_at desc limit 1
$$;

-- 4) Lo que ve la caja: un renglón por teléfono, y cuántas veces se usó cada descuento
create or replace function public.clientes_resumen() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_staff() then raise exception 'Sin permiso de caja'; end if;
  return (
    with o as (select *, public.vk_tel(phone) t from public.orders where status <> 'Cancelado' and phone is not null),
    i as (select o.t, x ->> 'n' n, x ->> 'd' d from o, public.vk_items(o.items) x where o.t is not null and not x ? 'b' and x ->> 'n' not like 'PROMO%'),
    su as (select t, mode() within group (order by n) n from i group by t),
    gu as (select i.t, mode() within group (order by s) s from i, unnest(string_to_array(i.d, ', ')) s where i.n ~ 'kg$' and s <> '' group by i.t),
    g as (select t, count(*) pedidos, max(day) ultimo, (array_agg(name order by created_at desc))[1] nombre, (array_agg(phone order by created_at desc))[1] phone from o where t is not null group by t)
    select jsonb_build_object(
      'usos', jsonb_build_object('primera', (select count(*) from o where public.vk_usa(items, 'primera')
        and created_at >= coalesce((select (value ->> 'desde')::timestamptz from public.ajustes where key = 'cli|primera'), now()))),
      'clientes', coalesce(jsonb_agg(jsonb_build_object('tel', tel, 'nombre', coalesce(g.nombre, c.nombre), 'phone', coalesce(g.phone, c.tel),
        'pedidos', coalesce(g.pedidos, 0), 'ultimo', g.ultimo, 'suele', su.n, 'gusto', gu.s, 'acepta', coalesce(c.acepta, false), 'escrito', c.escrito,
        'kg_extra', coalesce(c.kg_extra, 0), 'premios', coalesce(c.premios, 0), 'tarjeta', public.vk_tarjeta(tel))), '[]'::jsonb))
    from (select t tel from g union select cl.tel from public.clientes cl) todos
    left join g on g.t = tel left join public.clientes c using (tel) left join su on su.t = tel left join gu on gu.t = tel);
end $$;

-- 5) Al entrar un pedido de la web, la base comprueba los descuentos y regalos.
-- Nunca lo rechaza, para no perder una venta: si algo no corresponde, la caja lo ve marcado antes de prepararlo.
create or replace function public.orders_beneficio() returns trigger
language plpgsql security definer set search_path = '' as $$
declare i jsonb; b text; m text; base numeric; n int := 0; mal text[] := '{}'; t text := public.vk_tel(new.phone);
begin
  new.aviso := null;
  if new.origin <> 'Web' then return new; end if;
  begin
    select coalesce(sum(public.vk_num(x -> 'sub')), 0) into base from public.vk_items(new.items) x where public.vk_num(x -> 'sub') > 0 and x ->> 'n' not like 'PROMO%';
    for i in select * from public.vk_items(new.items) loop
      b := i ->> 'b';
      if b is null and public.vk_num(i -> 'sub') >= 0 then continue; end if;
      n := n + case when b = 'premio' then 0 else 1 end;
      if b = 'premio' then
        m := case when t is null then 'no' else public.revisar_beneficio('premio', new.phone) end;
        if m is not null or public.vk_num(i -> 'q') <> 1 then mal := mal || 'El regalo de la tarjeta no le corresponde.'::text; end if;
      elsif b in ('primera', 'vuelve') then
        m := case when t is null then 'no' else public.vk_mal(b, t, base) end;
        if m is not null then mal := mal || case when b = 'primera' then 'No le corresponde el descuento del primer pedido.' else 'No le corresponde el descuento por volver.' end;
        elsif -public.vk_num(i -> 'sub') > base * (public.vk_cfg(b) ->> 'valor')::numeric / 100 + 1 then mal := mal || 'El descuento es mayor al publicado.'::text; end if;
      else mal := mal || 'Tiene un descuento que no salió de la caja.'::text;
      end if;
    end loop;
    if n > 1 then mal := mal || 'Tiene más de un descuento.'::text; end if;
    if new.total <> (select coalesce(sum(public.vk_num(x -> 'sub')), 0) from public.vk_items(new.items) x) then mal := mal || 'El total no coincide con los productos.'::text; end if;
    new.aviso := nullif(array_to_string(mal, ' '), '');
  exception when others then new.aviso := 'No se pudo comprobar el descuento. Revisá el total.';
  end;
  return new;
end $$;
drop trigger if exists orders_beneficio on public.orders;
create trigger orders_beneficio before insert on public.orders for each row execute function public.orders_beneficio();

-- Quien marcó la casilla queda anotado para recibir promos
create or replace function public.orders_acepta() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.origin = 'Web' and new.promos and public.vk_tel(new.phone) is not null then
    insert into public.clientes (tel, nombre, acepta, acepta_en) values (public.vk_tel(new.phone), left(new.name, 80), true, now())
    on conflict (tel) do update set acepta = true, acepta_en = now(), nombre = excluded.nombre;
  end if;
  return null;
exception when others then return null;
end $$;
drop trigger if exists orders_acepta on public.orders;
create trigger orders_acepta after insert on public.orders for each row execute function public.orders_acepta();

-- 6) Permisos: por defecto nadie, y después solo lo necesario
revoke all on function public.vk_cfg(text), public.vk_tarjeta(text), public.vk_mal(text, text, numeric), public.orders_beneficio(), public.orders_acepta(),
  public.clientes_resumen(), public.revisar_beneficio(text, text, numeric), public.mi_tarjeta(uuid[]) from public, anon, authenticated;
grant execute on function public.revisar_beneficio(text, text, numeric), public.mi_tarjeta(uuid[]) to anon, authenticated;
grant execute on function public.clientes_resumen() to authenticated;
