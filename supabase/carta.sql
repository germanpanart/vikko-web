-- Heladería Vikko: carta editable desde la caja (precios, agotados, horario) y teléfono del cliente
-- Pegar en Supabase > SQL Editor > New query y tocar "Run" ANTES de publicar la web nueva.
-- Se puede correr más de una vez. No borra ni cambia pedidos.

-- Teléfono del cliente en cada pedido
alter table public.orders add column if not exists phone text check (length(phone) <= 30);

-- Ajustes de la carta (las claves están explicadas en public/carta.js)
create table if not exists public.ajustes (
  key        text primary key check (length(key) <= 120),
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.ajustes enable row level security;
revoke all on public.ajustes from anon, authenticated;
grant select on public.ajustes to anon, authenticated;
grant insert, update, delete on public.ajustes to authenticated;

-- Clientes: solo leen la carta.
drop policy if exists "todos leen la carta" on public.ajustes;
create policy "todos leen la carta" on public.ajustes
  for select to anon, authenticated using (true);

-- Caja: la maneja.
drop policy if exists "caja maneja la carta" on public.ajustes;
create policy "caja maneja la carta" on public.ajustes
  for all to authenticated
  using (public.is_staff())
  with check (public.is_staff());
