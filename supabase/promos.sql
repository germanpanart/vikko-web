-- Heladería Vikko: promoción del día
-- Pegar en Supabase > SQL Editor > New query y tocar "Run". Se puede correr más de una vez.

create table if not exists public.promos (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  day        date not null default (now() at time zone 'America/Argentina/Buenos_Aires')::date,
  title      text not null,
  descr      text,
  price      integer not null default 0,
  old_price  integer,
  icon       text,
  items      jsonb not null default '[]'::jsonb, -- productos que incluye: [{id, q}]; {id:"envio", p} es el precio con envío
  active     boolean not null default true
);

alter table public.promos add column if not exists items jsonb not null default '[]'::jsonb;

-- El día lo pone la base (hora de Argentina): la promo vence sola a las 00 h.
create or replace function public.promos_set_day() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.day := (now() at time zone 'America/Argentina/Buenos_Aires')::date;
  return new;
end $$;
drop trigger if exists promos_set_day on public.promos;
create trigger promos_set_day before insert on public.promos
  for each row execute function public.promos_set_day();

alter table public.promos enable row level security;
revoke all on public.promos from anon, authenticated;
grant select on public.promos to anon, authenticated;
grant insert, update, delete on public.promos to authenticated;

-- Clientes: solo ven la promo activa de hoy.
drop policy if exists "clientes ven la promo de hoy" on public.promos;
create policy "clientes ven la promo de hoy" on public.promos
  for select to anon
  using (active and day = (now() at time zone 'America/Argentina/Buenos_Aires')::date);

-- Caja: maneja todo.
drop policy if exists "caja maneja promos" on public.promos;
create policy "caja maneja promos" on public.promos
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());
