-- CurateAI: add remaining default categories introduced by the Home page spec
-- (Audio, Other) without touching the original seed migration.

insert into public.categories (name, color)
values
  ('Audio', '#F97316'),
  ('Other', '#71717A')
on conflict (name) do nothing;
