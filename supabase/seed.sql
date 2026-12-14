-- OPTIONAL sample data (fictional). Run after schema.sql, once.
insert into teams(name,short,color,stadium) values
('Northside United','NOR','#E31E32','Northside Stadium'),('Summit FC','SUM','#64748B','Summit Ground'),
('Lakeside Wanderers','LAK','#14A38B','Lakeside Park'),('Southpark Albion','SOU','#9B6BD6','Southpark Arena'),
('Westbridge City','WES','#E5484D','Westbridge Stadium'),('Riverside FC','RIV','#2F8FE5','Riverside Field'),
('Oakwood Athletic','OAK','#2E9E6B','Oakwood Park') on conflict do nothing;
insert into players(team_id,name) select t.id, t.short||' Player '||n from teams t, generate_series(1,3) n;
insert into seasons(year) values (2024),(2025),(2026) on conflict do nothing;
insert into registrations select s.id,t.id from seasons s, teams t on conflict do nothing;
insert into fixtures(season_id,home_id,away_id,kickoff,status,home_score,away_score)
select s.id,h.id,a.id, make_timestamptz(s.year,3,1,15,0,0)+((abs(hashtext(h.id::text||a.id::text))%30)::text||' days')::interval, 'completed',
  abs(hashtext(h.name||a.name||s.year))%4, abs(hashtext(a.name||h.name||s.year))%3
from seasons s, teams h, teams a where h.id<a.id and s.year<2026;
insert into fixtures(season_id,home_id,away_id,kickoff,status,home_score,away_score)
select s.id,h.id,a.id, make_timestamptz(s.year,3,1,15,0,0)+((abs(hashtext(h.id::text||a.id::text))%30)::text||' days')::interval,
  case when abs(hashtext(h.id::text||a.id::text))%4=0 then 'scheduled' else 'completed' end,
  case when abs(hashtext(h.id::text||a.id::text))%4=0 then null else abs(hashtext(h.name||a.name))%4 end,
  case when abs(hashtext(h.id::text||a.id::text))%4=0 then null else abs(hashtext(a.name||h.name))%3 end
from seasons s, teams h, teams a where h.id<a.id and s.year=2026;
insert into events(fixture_id,player_id,team_id,minute)
select f.id,(select p.id from players p where p.team_id=f.home_id order by p.id offset g%3 limit 1),f.home_id,5+g*13
from fixtures f, generate_series(1,6) g where f.status='completed' and g<=f.home_score;
insert into events(fixture_id,player_id,team_id,minute)
select f.id,(select p.id from players p where p.team_id=f.away_id order by p.id offset g%3 limit 1),f.away_id,9+g*15
from fixtures f, generate_series(1,6) g where f.status='completed' and g<=f.away_score;
