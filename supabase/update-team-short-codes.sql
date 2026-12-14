begin;

with normalized_teams as (
  select
    id,
    name,
    coalesce(nullif(regexp_replace(upper(name), '[^A-Z0-9]', '', 'g'), ''), 'TEAM') as letters
  from public.teams
),
team_prefixes as (
  select
    id,
    letters,
    count(*) over (partition by left(letters, 3)) as prefix3_count,
    count(*) over (partition by left(letters, 4)) as prefix4_count,
    row_number() over (partition by left(letters, 4) order by name, id) as prefix4_order
  from normalized_teams
),
team_codes as (
  select
    id,
    case
      when prefix3_count = 1 then left(letters, 3)
      when prefix4_count = 1 then left(letters, 4)
      else left(letters, 4) || '-' || prefix4_order::text
    end as short
  from team_prefixes
)
update public.teams as teams
set short = team_codes.short
from team_codes
where teams.id = team_codes.id
  and teams.short is distinct from team_codes.short;

commit;
