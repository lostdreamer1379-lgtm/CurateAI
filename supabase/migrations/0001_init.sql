-- CurateAI: initial schema
-- Two tables: categories, tools. No auth yet (architecture is auth-ready — see note below).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null unique,
  color      text not null default '#8B5CF6',
  created_at timestamptz not null default now()
);

comment on table public.categories is 'Folders that group saved AI tools.';

-- ---------------------------------------------------------------------------
-- tools
-- ---------------------------------------------------------------------------
create table if not exists public.tools (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  url         text not null,
  favicon     text,
  description text,
  category_id uuid references public.categories (id) on delete set null,
  notes       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.tools is 'Individual AI tools saved into the vault.';

create index if not exists tools_category_id_idx on public.tools (category_id);
create index if not exists tools_created_at_idx on public.tools (created_at desc);
-- Simple trigram-free search across title/url/notes via ILIKE; upgrade to
-- pg_trgm + GIN index if the vault grows large.
create index if not exists tools_title_idx on public.tools using btree (title);

-- Keep updated_at current on every row change.
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists tools_set_updated_at on public.tools;
create trigger tools_set_updated_at
  before update on public.tools
  for each row
  execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- CurateAI currently ships single-user / no-auth for simplicity, but RLS is
-- enabled from day one so adding Supabase Auth later is a policy change only,
-- not a schema migration. Today's policies allow the anon key full access.
alter table public.categories enable row level security;
alter table public.tools enable row level security;

create policy "categories are readable by anyone"
  on public.categories for select
  using (true);

create policy "categories are writable by anyone"
  on public.categories for insert
  with check (true);

create policy "categories are updatable by anyone"
  on public.categories for update
  using (true);

create policy "categories are deletable by anyone"
  on public.categories for delete
  using (true);

create policy "tools are readable by anyone"
  on public.tools for select
  using (true);

create policy "tools are writable by anyone"
  on public.tools for insert
  with check (true);

create policy "tools are updatable by anyone"
  on public.tools for update
  using (true);

create policy "tools are deletable by anyone"
  on public.tools for delete
  using (true);

-- ---------------------------------------------------------------------------
-- Seed data: default categories so the Library never opens fully empty
-- ---------------------------------------------------------------------------
insert into public.categories (name, color)
values
  ('Coding', '#8B5CF6'),
  ('Design', '#EC4899'),
  ('Writing', '#F97316'),
  ('Video', '#EAB308'),
  ('Image', '#22C55E'),
  ('Agents', '#14B8A6'),
  ('Research', '#3B82F6'),
  ('Automation', '#6366F1'),
  ('Productivity', '#A855F7')
on conflict (name) do nothing;
