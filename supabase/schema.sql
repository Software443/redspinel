-- Redspinel schema: public read, authenticated-only write (RLS)
create table if not exists teams (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  short text not null,
  color text not null default '#E31E32',
  stadium text
);
create table if not exists players (
  id bigint generated always as identity primary key,
  team_id uuid not null references teams(id) on delete cascade,
  name text not null
);
create table if not exists seasons (
  id bigint generated always as identity primary key,
  year int not null unique
);
create table if not exists registrations (
  season_id bigint not null references seasons(id) on delete cascade,
  team_id uuid not null references teams(id) on delete cascade,
  total_points numeric not null default 0,
  primary key (season_id, team_id)
);
alter table registrations add column if not exists total_points numeric not null default 0;
alter table registrations alter column total_points type numeric using total_points::numeric;
create table if not exists fixtures (
  id bigint generated always as identity primary key,
  season_id bigint not null references seasons(id) on delete cascade,
  home_id uuid not null references teams(id),
  away_id uuid not null references teams(id),
  kickoff timestamptz not null,
  venue text,
  stage text,
  home_penalties int,
  away_penalties int,
  home_notes text,
  away_notes text,
  status text not null default 'scheduled' check (status in ('scheduled', 'completed')),
  home_score int,
  away_score int,
  check (home_id <> away_id)
);
alter table fixtures add column if not exists stage text;
alter table fixtures add column if not exists home_penalties int;
alter table fixtures add column if not exists away_penalties int;
alter table fixtures add column if not exists home_notes text;
alter table fixtures add column if not exists away_notes text;
create table if not exists events (
  id bigint generated always as identity primary key,
  fixture_id bigint not null references fixtures(id) on delete cascade,
  player_id bigint not null references players(id) on delete cascade,
  team_id uuid not null references teams(id),
  minute int,
  event_type text not null default 'goal' check (event_type in ('goal','yellow_card','red_card')),
  card_count int not null default 1 check (card_count in (1, 2))
);
alter table events add column if not exists event_type text not null default 'goal';
alter table events add column if not exists card_count int not null default 1;
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
do $$
declare p text;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'admins'
  loop
    execute format('drop policy %I on public.admins', p);
  end loop;
end $$;
create policy "admins can read own membership" on public.admins
  for select to authenticated using (user_id = auth.uid());
grant select on public.admins to authenticated;
do $$
declare
  t text;
  p text;
begin
  foreach t in array array['teams', 'players', 'seasons', 'registrations', 'fixtures', 'events']
  loop
    execute format('alter table public.%I enable row level security', t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = t
    loop
      execute format('drop policy %I on public.%I', p, t);
    end loop;
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format(
      'create policy "admin write" on public.%I for all to authenticated using (exists (select 1 from public.admins where user_id = auth.uid())) with check (exists (select 1 from public.admins where user_id = auth.uid()))',
      t
    );
  end loop;
end $$;
notify pgrst,
'reload schema';