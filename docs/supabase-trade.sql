-- MIGRATION 2026-12-19 (run once on the already-created table):
-- the Trade price currency is dragon eggs, not souls (see the Codex
-- beginner guide: "On the server, the currency is dragon eggs.").
-- The table was empty when this was written, so the rename is lossless.
-- Idempotent: does nothing if the column is already named price_eggs.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'listings'
      and column_name = 'price_souls'
  ) then
    alter table public.listings rename column price_souls to price_eggs;
  end if;
end $$;

-- Trade listings for the Minewind site (Supabase project minewind-site).
-- Run once in the Supabase dashboard SQL editor. Safe to re-run.
-- Security model: public read of active unexpired listings; only the owner
-- (Discord account via Supabase Auth) can insert/update/delete their rows;
-- max 10 active listings per user enforced by trigger.

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  seller_name text not null check (char_length(seller_name) between 1 and 64),
  essence_index int not null check (essence_index >= 0),
  essence_level int not null check (essence_level between 1 and 5),
  price_eggs int not null check (price_eggs > 0),
  status text not null default 'active' check (status in ('active', 'sold', 'removed')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null check (expires_at > created_at)
);

create index if not exists listings_public_idx
  on public.listings (expires_at) where status = 'active';
create index if not exists listings_user_idx
  on public.listings (user_id, created_at desc);

alter table public.listings enable row level security;

drop policy if exists "listings public read" on public.listings;
create policy "listings public read"
  on public.listings for select
  to anon, authenticated
  using (
    (status = 'active' and expires_at > now())
    or auth.uid() = user_id
  );

drop policy if exists "listings insert own" on public.listings;
create policy "listings insert own"
  on public.listings for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and status = 'active'
    and expires_at > now()
    and expires_at <= now() + interval '7 days 5 minutes'
  );

drop policy if exists "listings update own" on public.listings;
create policy "listings update own"
  on public.listings for update
  to authenticated
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and status = 'active'
    and expires_at > now()
    and expires_at <= now() + interval '7 days 5 minutes'
  );

drop policy if exists "listings delete own" on public.listings;
create policy "listings delete own"
  on public.listings for delete
  to authenticated
  using (auth.uid() = user_id);

-- Anti-spam: at most 10 active, unexpired listings per user.
create or replace function public.check_listing_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (
    select count(*) from public.listings
    where user_id = new.user_id
      and status = 'active'
      and expires_at > now()
  ) >= 10 then
    raise exception 'Listing limit reached: maximum 10 active listings';
  end if;
  return new;
end;
$$;

drop trigger if exists listings_limit on public.listings;
create trigger listings_limit
  before insert on public.listings
  for each row execute function public.check_listing_limit();

-- Listing identity fields are immutable; only expiry/status may change
-- (the site only extends duration). Price changes = remove + republish.
create or replace function public.protect_listing_fields()
returns trigger
language plpgsql
as $$
begin
  if new.user_id <> old.user_id
     or new.seller_name <> old.seller_name
     or new.essence_index <> old.essence_index
     or new.essence_level <> old.essence_level
     or new.price_eggs <> old.price_eggs
     or new.created_at <> old.created_at then
    raise exception 'Listing fields are immutable; remove and republish instead';
  end if;
  return new;
end;
$$;

drop trigger if exists listings_protect on public.listings;
create trigger listings_protect
  before update on public.listings
  for each row execute function public.protect_listing_fields();

-- Table privileges (RLS alone is not enough — lesson from user_data).
revoke all on public.listings from anon, authenticated;
grant select on public.listings to anon, authenticated;
grant insert, update, delete on public.listings to authenticated;

-- Verification (run after the block above):
-- select policyname, cmd, roles from pg_policies where tablename = 'listings';
-- select grantee, privilege_type from information_schema.role_table_grants
--   where table_name = 'listings' order by grantee, privilege_type;
-- select relrowsecurity from pg_class where relname = 'listings';
