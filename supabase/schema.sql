-- Heladería Vikko: base de pedidos
-- Pegar todo en Supabase > SQL Editor > New query y tocar "Run".
-- Antes, cambiá TU_EMAIL@ejemplo.com (al final) por el email con el que vas a entrar a la caja.
-- Se puede correr más de una vez sin romper nada.

-- 1) Tabla de pedidos (un registro por pedido)
create table if not exists public.orders (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  day        date not null default (now() at time zone 'America/Argentina/Buenos_Aires')::date,
  code       text,                       -- VK-XXXX del mensaje de WhatsApp
  origin     text not null default 'Web',-- Web, WhatsApp o Mostrador
  name       text,
  delivery   text,
  address    text,
  note       text,
  pay        text,
  items      jsonb not null default '[]'::jsonb, -- [{q, n, d, sub}]
  total      integer not null default 0,
  status     text not null default 'Pendiente',
  paid       boolean not null default false
);
create index if not exists orders_day_idx on public.orders (day);

-- La fecha y la hora las pone siempre la base (hora de Argentina), no el celular.
create or replace function public.orders_set_day() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.created_at := now();
  new.day := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
  return new;
end $$;
drop trigger if exists orders_set_day on public.orders;
create trigger orders_set_day before insert on public.orders
  for each row execute function public.orders_set_day();

-- 2) Personal autorizado a usar la caja (por email)
create table if not exists public.staff (email text primary key);

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.staff
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated;

-- 3) Permisos (RLS): clientes solo pueden CREAR pedidos web; la caja ve y edita todo
alter table public.orders enable row level security;
alter table public.staff  enable row level security;

revoke all on public.orders from anon, authenticated;
revoke all on public.staff  from anon, authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update, delete on public.orders to authenticated;

drop policy if exists "clientes crean pedidos web" on public.orders;
create policy "clientes crean pedidos web" on public.orders
  for insert to anon
  with check (
    origin = 'Web' and status = 'Pendiente' and paid = false
    and jsonb_typeof(items) = 'array'
    and jsonb_array_length(items) between 1 and 60
    and total between 0 and 10000000
    and coalesce(length(name), 0)    <= 80
    and coalesce(length(address), 0) <= 200
    and coalesce(length(note), 0)    <= 300
    and coalesce(length(code), 0)    <= 20
  );

drop policy if exists "caja ve y edita todo" on public.orders;
create policy "caja ve y edita todo" on public.orders
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- 4) Tiempo real: la caja se entera al instante de cada pedido nuevo
do $$ begin
  alter publication supabase_realtime add table public.orders;
exception when duplicate_object then null;
end $$;

-- 5) Tu email de la caja (cambialo antes de correr)
insert into public.staff (email) values ('TU_EMAIL@ejemplo.com')
  on conflict do nothing;
