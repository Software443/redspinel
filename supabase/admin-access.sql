begin;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
do $$
declare
  policy_name text;
begin
  for policy_name in
    select policyname from pg_policies where schemaname = 'public' and tablename = 'admins'
  loop
    execute format('drop policy %I on public.admins', policy_name);
  end loop;
end $$;
create policy "admins can read own membership" on public.admins
  for select to authenticated using (user_id = auth.uid());
grant select on public.admins to authenticated;

do $$
declare
  table_name text;
  policy_name text;
begin
  foreach table_name in array array['teams', 'players', 'seasons', 'registrations', 'fixtures', 'events']
  loop
    execute format('alter table public.%I enable row level security', table_name);
    for policy_name in
      select policyname from pg_policies where schemaname = 'public' and tablename = table_name
    loop
      execute format('drop policy %I on public.%I', policy_name, table_name);
    end loop;
    execute format('create policy "public read" on public.%I for select using (true)', table_name);
    execute format(
      'create policy "admin write" on public.%I for all to authenticated using (exists (select 1 from public.admins where user_id = auth.uid())) with check (exists (select 1 from public.admins where user_id = auth.uid()))',
      table_name
    );
  end loop;
end $$;

commit;
