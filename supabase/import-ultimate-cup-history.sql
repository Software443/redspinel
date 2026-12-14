-- -- Import the 2022-2024 Ultimate Cup results from the supplied match record.
-- -- Run schema.sql first. This script is safe to rerun and does not replace existing records.
-- begin;
-- create temporary table historical_fixture_import (
--   year integer not null,
--   match_date date not null,
--   stage text not null,
--   venue text not null,
--   home_team text not null,
--   home_score integer not null,
--   home_penalties integer,
--   away_penalties integer,
--   away_score integer not null,
--   away_team text not null,
--   home_notes text,
--   away_notes text
-- ) on commit drop;
-- insert into historical_fixture_import values
-- -- 2022: Yumaco Football Field
-- (2022, '2022-10-06', 'Round of 16', 'Yumaco Football Field', 'Montana FA', 0, null, null, 3, 'FC Dunoma',
--  'Yellow cards: Al-Kaseem, Adams Jr., Bashiru, Afayi', 'Goals: Muhammad Nuhu, Ogasha, Muhammad Sani; Yellow cards: Jibrin Abubakar, Muhammad Nuhu'),
-- (2022, '2022-10-07', 'Round of 16', 'Yumaco Football Field', 'Bakaka FC', 0, 4, 5, 0, 'Doctors Academy Junior',
--  'Yellow cards: Ali Sanchez', 'Yellow cards: Aminu Benzema, ABK Mai Bamma'),
-- (2022, '2022-10-08', 'Round of 16', 'Yumaco Football Field', 'Bukan Sidi United', 1, null, null, 0, 'Lagwada FC',
--  'Goals: T.G; Yellow cards: Solomon Yellow, T.G', 'Yellow cards: Muhammad, Ibrahim Isa'),
-- (2022, '2022-10-09', 'Round of 16', 'Yumaco Football Field', 'Nasara Estate FC', 3, null, null, 2, 'Golden Boys FC',
--  'Goals: Gindau, Sheriff, Abdulkarim; Yellow cards: Silas, Othman, Ashraf', 'Goals: Maizikiri, Big Man; Yellow cards: Big Man, Muhammad Nuhu'),
-- (2022, '2022-10-10', 'Round of 16', 'Yumaco Football Field', 'Baban Saleh FC', 0, null, null, 3, 'S Makada FC',
--  null, 'Walk-over victory'),
-- (2022, '2022-10-11', 'Round of 16', 'Yumaco Football Field', 'Shooting Stars FC', 1, null, null, 2, 'Future Legends FC',
--  'Goals: Shaibu Ali; Yellow cards: Mustapha dan Malam', 'Goals: Mustafa Musty, Patrick Pato; Yellow cards: Mustafa Musty, Bitrus Bitex, Emmanuel Iyimoga'),
-- (2022, '2022-10-12', 'Round of 16', 'Yumaco Football Field', 'Giwa FC', 0, null, null, 1, 'Bright Stars FC',
--  'Yellow cards: Muktar, MY2, Ashraf, Tony, Payi; Red card: Payi', 'Goals: Masud Payet'),
-- (2022, '2022-10-13', 'Round of 16', 'Yumaco Football Field', 'Greater Tomorrow Feeders', 1, null, null, 0, 'Dunama Stars',
--  'Goals: Sadanu Umar', 'Yellow cards: Muhammad Mairafi'),
-- (2022, '2022-10-14', 'Quarter-finals', 'Yumaco Football Field', 'FC Dunoma', 2, null, null, 0, 'Doctors Academy Junior',
--  'Goals: Nura Abdullahi, Sulaiman; Yellow cards: Muhammad Nuhu, Nura Abdullahi, Abas Wasa', 'Yellow cards: Aminu Benzema, Isa OTK'),
-- (2022, '2022-10-15', 'Quarter-finals', 'Yumaco Football Field', 'Bukan Sidi United', 1, null, null, 0, 'Nasara Estate FC',
--  'Goals: Ukashat; Yellow cards: Adada, Jinaidu, Ukashat', 'Yellow cards: Gindau'),
-- (2022, '2022-10-16', 'Quarter-finals', 'Yumaco Football Field', 'S Makada FC', 1, 8, 7, 1, 'Greater Tomorrow Feeders',
--  'Goals: Ahmed', 'Goals: Ibrahim; Yellow cards: Idris'),
-- (2022, '2022-10-17', 'Quarter-finals', 'Yumaco Football Field', 'Bright Stars FC', 0, null, null, 1, 'Future Legends FC',
--  'Yellow cards: Muhammad Marcelo, Yahaya Moyi, Abdulkarim Marcelo, Abba Dangambo; Red card: Yahaya Moyi', 'Goals: Mike; Yellow cards: Akonye, Asheki, Mike'),
-- (2022, '2022-10-18', 'Semi-finals', 'Yumaco Football Field', 'FC Dunoma', 2, null, null, 1, 'Bukan Sidi United',
--  'Goals: Nura Abdullahi, Nura Abdullahi', 'Goals: T.G'),
-- (2022, '2022-10-19', 'Semi-finals', 'Yumaco Football Field', 'S Makada FC', 0, null, null, 1, 'Future Legends FC',
--  'Yellow cards: Yusuf Milito', 'Goals: Akonye; Yellow cards: Abdullahi S. Kaka'),
-- (2022, '2022-10-21', 'Final', 'Yumaco Football Field', 'FC Dunoma', 0, null, null, 1, 'Future Legends FC',
--  null, 'Goals: Abdul Ibrahim; Yellow cards: Silas Abashi, Benjamin Nathy'),
-- -- 2023
-- (2023, '2023-11-10', 'Round of 16', 'Yumaco Football Field', 'Greater Tomorrow Academy', 0, 4, 2, 0, 'Lafia Success FC', null, null),
-- (2023, '2023-11-13', 'Round of 16', 'Yumaco Football Field', 'FC Midis', 0, null, null, 1, 'Golden Boys FC',
--  null, 'Goals: Malanta'),
-- (2023, '2023-11-14', 'Round of 16', 'Yumaco Football Field', 'Greater Tomorrow Feeders', 1, 2, 4, 1, 'Bukan Sidi Stars',
--  'Goals: Ataka', 'Goals: Ukashat'),
-- (2023, '2023-11-15', 'Round of 16', 'Yumaco Football Field', 'Kwandare United', 1, null, null, 0, 'Bakaka FC',
--  'Goals: Ali Ode', null),
-- (2023, '2023-11-16', 'Round of 16', 'Yumaco Football Field', 'S Makada FC', 1, null, null, 4, 'Greater Tomorrow FC',
--  'Goals: Yusuf', 'Goals: Saminu Yarima, Mohammed Sarki, Munir, Ismail Kana'),
-- (2023, '2023-11-17', 'Round of 16', 'Yumaco Football Field', 'Future Legends FC', 1, null, null, 2, 'Doctors Academy Junior',
--  'Goals not specified in source document', 'Goals not specified in source document'),
-- (2023, '2023-11-20', 'Round of 16', 'Yumaco Football Field', 'JMan Academy', 1, 3, 5, 1, 'Maria Assumpta FC',
--  'Goals: Abdul Adamu; Red card: Ali Muhammed', 'Goals: Given'),
-- (2023, '2023-11-21', 'Round of 16', 'Yumaco Football Field', 'FC Dunoma', 1, 5, 4, 1, 'Bukan Sidi United',
--  'Goals: M. Sani', 'Goals: Miracle Mimi'),
-- (2023, '2023-11-22', 'Quarter-finals', 'Yumaco Football Field', 'Kwandare United', 1, 4, 2, 1, 'Golden Boys FC',
--  'Goals: Ali Galadima', 'Goals: A. Yahaya'),
-- (2023, '2023-11-23', 'Quarter-finals', 'Yumaco Football Field', 'Bukan Sidi Stars', 1, 5, 4, 1, 'Greater Tomorrow Academy',
--  'Goals: Ukashat', 'Goals: Own Goal'),
-- (2023, '2023-11-24', 'Quarter-finals', 'Yumaco Football Field', 'Greater Tomorrow FC', 2, null, null, 0, 'Doctors Academy Junior',
--  'Goals: Munir, Ibrahim Yakubu', null),
-- (2023, '2023-11-27', 'Quarter-finals', 'Yumaco Football Field', 'Maria Assumpta FC', 0, 2, 4, 0, 'FC Dunoma', null, null),
-- (2023, '2023-11-28', 'Semi-finals', 'Lafia City Stadium', 'Kwandare United', 3, null, null, 0, 'Bukan Sidi Stars',
--  'Goals: Rufai Aliyu, Jaja, Abdullahi Bako', null),
-- (2023, '2023-11-29', 'Semi-finals', 'Lafia City Stadium', 'Greater Tomorrow FC', 4, null, null, 2, 'FC Dunoma',
--  'Goals: Mohammed Sarki, H. Alakija, Umar Baffa, Ubaidu Abdullahi', 'Goals: Hassan, Hassan'),
-- (2023, '2023-12-03', 'Final', 'Lafia City Stadium', 'Kwandare United', 2, null, null, 3, 'Greater Tomorrow FC',
--  'Goals: Abdulrasheed Aliyu, Own Goal', 'Goals: Ibrahim Adamu, H. Alakija, Ibrahim Adamu'),
-- -- 2024
-- (2024, '2024-11-01', 'Round of 16', 'Yumaco Football Field', 'Bukan Sidi Stars', 1, null, null, 0, 'GRA Sundowns',
--  'Goals: Ukashat Ibrahim', null),
-- (2024, '2024-11-04', 'Round of 16', 'Yumaco Football Field', 'JMan Academy', 0, 4, 1, 0, 'Greater Tomorrow Feeders', null, null),
-- (2024, '2024-11-05', 'Round of 16', 'Yumaco Football Field', 'Shooting Stars FC', 2, null, null, 1, 'FC Dunoma',
--  'Goals: Daddy, Kasimu Inuwa', 'Goals: Muhammad Maitalo'),
-- (2024, '2024-11-06', 'Round of 16', 'Yumaco Football Field', 'Future Legends FC', 0, 4, 1, 0, 'Maria Assumpta FC', null, null),
-- (2024, '2024-11-07', 'Round of 16', 'Yumaco Football Field', 'Rising Stars FC', 0, 4, 1, 0, 'FC Easy Planners', null, null),
-- (2024, '2024-11-08', 'Round of 16', 'Yumaco Football Field', 'Greater Tomorrow FC', 0, 5, 4, 0, 'Bakin Rijiya FC', null, null),
-- (2024, '2024-11-11', 'Round of 16', 'Yumaco Football Field', 'Nasara Estate FC', 0, null, null, 1, 'Dubagari FC',
--  null, 'Goals: Yusuf Ibrahim'),
-- (2024, '2024-11-12', 'Round of 16', 'Yumaco Football Field', 'Rere Lions FC', 2, null, null, 0, 'De Exito FC',
--  'Goals: Usman Yusuf, Bashir', null),
-- (2024, '2024-11-13', 'Quarter-finals', 'Yumaco Football Field', 'Bukan Sidi Stars', 1, 2, 4, 1, 'JMan Academy',
--  'Goals: Shamsuddeen', 'Goals: Muhammed Amaku'),
-- (2024, '2024-11-14', 'Quarter-finals', 'Yumaco Football Field', 'Shooting Stars FC', 0, 1, 3, 0, 'Future Legends FC', null, null),
-- (2024, '2024-11-15', 'Quarter-finals', 'Yumaco Football Field', 'Rising Stars FC', 0, null, null, 1, 'Greater Tomorrow FC',
--  null, 'Goals: Audu Olonya'),
-- (2024, '2024-11-18', 'Quarter-finals', 'Yumaco Football Field', 'Dubagari FC', 0, 4, 2, 0, 'Rere Lions FC', null, null),
-- (2024, '2024-11-20', 'Semi-finals', 'Yumaco Football Field', 'JMan Academy', 0, 4, 3, 0, 'Future Legends FC', null, null),
-- (2024, '2024-11-21', 'Semi-finals', 'Yumaco Football Field', 'Greater Tomorrow FC', 0, 8, 7, 0, 'Dubagari FC', null, null),
-- (2024, '2024-12-10', 'Final', 'Lafia City Stadium', 'JMan Academy', 1, 2, 4, 1, 'Greater Tomorrow FC',
--  'Goals: Muhammed Amaku', 'Goals: Salim Yusuf; Yellow cards: Mohammed Goma, Mohammed Goma; Red card: Mohammed Goma');
-- insert into seasons (year)
-- select distinct year from historical_fixture_import
-- on conflict (year) do nothing;
-- insert into teams (name, short)
-- select team_name, upper(left(regexp_replace(team_name, '[^A-Za-z0-9]', '', 'g'), 3))
-- from (
--   select home_team as team_name from historical_fixture_import
--   union
--   select away_team from historical_fixture_import
-- ) as historical_teams
-- on conflict (name) do nothing;
-- insert into registrations (season_id, team_id)
-- select distinct s.id, t.id
-- from historical_fixture_import h
-- join seasons s on s.year = h.year
-- join teams t on t.name in (h.home_team, h.away_team)
-- on conflict (season_id, team_id) do nothing;
-- insert into fixtures (
--   season_id, home_id, away_id, kickoff, venue, stage,
--   home_score, away_score, home_penalties, away_penalties,
--   home_notes, away_notes, status
-- )
-- select s.id, home.id, away.id, h.match_date + time '15:00', h.venue, h.stage,
--        h.home_score, h.away_score, h.home_penalties, h.away_penalties,
--        h.home_notes, h.away_notes, 'completed'
-- from historical_fixture_import h
-- join seasons s on s.year = h.year
-- join teams home on home.name = h.home_team
-- join teams away on away.name = h.away_team
-- where not exists (
--   select 1 from fixtures f
--   where f.season_id = s.id
--     and f.home_id = home.id
--     and f.away_id = away.id
--     and f.kickoff::date = h.match_date
-- );
-- commit;
-- ============================================================
-- ULTIMATE CUP HISTORICAL RESULTS IMPORT: 2022–2024
-- Run schema.sql first.
-- Safe to rerun: existing seasons, teams, registrations,
-- and fixtures will not be duplicated.
-- ============================================================
begin;
-- ------------------------------------------------------------
-- 1. Temporary staging table
-- ------------------------------------------------------------
create temporary table historical_fixture_import (
  year integer not null,
  match_date date not null,
  stage text not null,
  venue text not null,
  home_team text not null,
  home_score integer not null,
  home_penalties integer,
  away_penalties integer,
  away_score integer not null,
  away_team text not null,
  home_notes text,
  away_notes text
) on commit drop;
-- ------------------------------------------------------------
-- 2. Historical match data
-- ------------------------------------------------------------
insert into historical_fixture_import
values -- =========================
  -- 2022
  -- =========================
  (
    2022,
    '2022-10-06',
    'Round of 16',
    'Yumaco Football Field',
    'Montana FA',
    0,
    null,
    null,
    3,
    'FC Dunoma',
    'Yellow cards: Al-Kaseem, Adams Jr., Bashiru, Afayi',
    'Goals: Muhammad Nuhu, Ogasha, Muhammad Sani; Yellow cards: Jibrin Abubakar, Muhammad Nuhu'
  ),
  (
    2022,
    '2022-10-07',
    'Round of 16',
    'Yumaco Football Field',
    'Bakaka FC',
    0,
    4,
    5,
    0,
    'Doctors Academy Junior',
    'Yellow cards: Ali Sanchez',
    'Yellow cards: Aminu Benzema, ABK Mai Bamma'
  ),
  (
    2022,
    '2022-10-08',
    'Round of 16',
    'Yumaco Football Field',
    'Bukan Sidi United',
    1,
    null,
    null,
    0,
    'Lagwada FC',
    'Goals: T.G; Yellow cards: Solomon Yellow, T.G',
    'Yellow cards: Muhammad, Ibrahim Isa'
  ),
  (
    2022,
    '2022-10-09',
    'Round of 16',
    'Yumaco Football Field',
    'Nasara Estate FC',
    3,
    null,
    null,
    2,
    'Golden Boys FC',
    'Goals: Gindau, Sheriff, Abdulkarim; Yellow cards: Silas, Othman, Ashraf',
    'Goals: Maizikiri, Big Man; Yellow cards: Big Man, Muhammad Nuhu'
  ),
  (
    2022,
    '2022-10-10',
    'Round of 16',
    'Yumaco Football Field',
    'Baban Saleh FC',
    0,
    null,
    null,
    3,
    'S Makada FC',
    null,
    'Walk-over victory'
  ),
  (
    2022,
    '2022-10-11',
    'Round of 16',
    'Yumaco Football Field',
    'Shooting Stars FC',
    1,
    null,
    null,
    2,
    'Future Legends FC',
    'Goals: Shaibu Ali; Yellow cards: Mustapha dan Malam',
    'Goals: Mustafa Musty, Patrick Pato; Yellow cards: Mustafa Musty, Bitrus Bitex, Emmanuel Iyimoga'
  ),
  (
    2022,
    '2022-10-12',
    'Round of 16',
    'Yumaco Football Field',
    'Giwa FC',
    0,
    null,
    null,
    1,
    'Bright Stars FC',
    'Yellow cards: Muktar, MY2, Ashraf, Tony, Payi; Red card: Payi',
    'Goals: Masud Payet'
  ),
  (
    2022,
    '2022-10-13',
    'Round of 16',
    'Yumaco Football Field',
    'Greater Tomorrow Feeders',
    1,
    null,
    null,
    0,
    'Dunama Stars',
    'Goals: Sadanu Umar',
    'Yellow cards: Muhammad Mairafi'
  ),
  (
    2022,
    '2022-10-14',
    'Quarter-finals',
    'Yumaco Football Field',
    'FC Dunoma',
    2,
    null,
    null,
    0,
    'Doctors Academy Junior',
    'Goals: Nura Abdullahi, Sulaiman; Yellow cards: Muhammad Nuhu, Nura Abdullahi, Abas Wasa',
    'Yellow cards: Aminu Benzema, Isa OTK'
  ),
  (
    2022,
    '2022-10-15',
    'Quarter-finals',
    'Yumaco Football Field',
    'Bukan Sidi United',
    1,
    null,
    null,
    0,
    'Nasara Estate FC',
    'Goals: Ukashat; Yellow cards: Adada, Jinaidu, Ukashat',
    'Yellow cards: Gindau'
  ),
  (
    2022,
    '2022-10-16',
    'Quarter-finals',
    'Yumaco Football Field',
    'S Makada FC',
    1,
    8,
    7,
    1,
    'Greater Tomorrow Feeders',
    'Goals: Ahmed',
    'Goals: Ibrahim; Yellow cards: Idris'
  ),
  (
    2022,
    '2022-10-17',
    'Quarter-finals',
    'Yumaco Football Field',
    'Bright Stars FC',
    0,
    null,
    null,
    1,
    'Future Legends FC',
    'Yellow cards: Muhammad Marcelo, Yahaya Moyi, Abdulkarim Marcelo, Abba Dangambo; Red card: Yahaya Moyi',
    'Goals: Mike; Yellow cards: Akonye, Asheki, Mike'
  ),
  (
    2022,
    '2022-10-18',
    'Semi-finals',
    'Yumaco Football Field',
    'FC Dunoma',
    2,
    null,
    null,
    1,
    'Bukan Sidi United',
    'Goals: Nura Abdullahi, Nura Abdullahi',
    'Goals: T.G'
  ),
  (
    2022,
    '2022-10-19',
    'Semi-finals',
    'Yumaco Football Field',
    'S Makada FC',
    0,
    null,
    null,
    1,
    'Future Legends FC',
    'Yellow cards: Yusuf Milito',
    'Goals: Akonye; Yellow cards: Abdullahi S. Kaka'
  ),
  (
    2022,
    '2022-10-21',
    'Final',
    'Yumaco Football Field',
    'FC Dunoma',
    0,
    null,
    null,
    1,
    'Future Legends FC',
    null,
    'Goals: Abdul Ibrahim; Yellow cards: Silas Abashi, Benjamin Nathy'
  ),
  -- =========================
  -- 2023
  -- =========================
  (
    2023,
    '2023-11-10',
    'Round of 16',
    'Yumaco Football Field',
    'Greater Tomorrow Academy',
    0,
    4,
    2,
    0,
    'Lafia Success FC',
    null,
    null
  ),
  (
    2023,
    '2023-11-13',
    'Round of 16',
    'Yumaco Football Field',
    'FC Midis',
    0,
    null,
    null,
    1,
    'Golden Boys FC',
    null,
    'Goals: Malanta'
  ),
  (
    2023,
    '2023-11-14',
    'Round of 16',
    'Yumaco Football Field',
    'Greater Tomorrow Feeders',
    1,
    2,
    4,
    1,
    'Bukan Sidi Stars',
    'Goals: Ataka',
    'Goals: Ukashat'
  ),
  (
    2023,
    '2023-11-15',
    'Round of 16',
    'Yumaco Football Field',
    'Kwandare United',
    1,
    null,
    null,
    0,
    'Bakaka FC',
    'Goals: Ali Ode',
    null
  ),
  (
    2023,
    '2023-11-16',
    'Round of 16',
    'Yumaco Football Field',
    'S Makada FC',
    1,
    null,
    null,
    4,
    'Greater Tomorrow FC',
    'Goals: Yusuf',
    'Goals: Saminu Yarima, Mohammed Sarki, Munir, Ismail Kana'
  ),
  (
    2023,
    '2023-11-17',
    'Round of 16',
    'Yumaco Football Field',
    'Future Legends FC',
    1,
    null,
    null,
    2,
    'Doctors Academy Junior',
    'Goals not specified in source document',
    'Goals not specified in source document'
  ),
  (
    2023,
    '2023-11-20',
    'Round of 16',
    'Yumaco Football Field',
    'JMan Academy',
    1,
    3,
    5,
    1,
    'Maria Assumpta FC',
    'Goals: Abdul Adamu; Red card: Ali Muhammed',
    'Goals: Given'
  ),
  (
    2023,
    '2023-11-21',
    'Round of 16',
    'Yumaco Football Field',
    'FC Dunoma',
    1,
    5,
    4,
    1,
    'Bukan Sidi United',
    'Goals: M. Sani',
    'Goals: Miracle Mimi'
  ),
  (
    2023,
    '2023-11-22',
    'Quarter-finals',
    'Yumaco Football Field',
    'Kwandare United',
    1,
    4,
    2,
    1,
    'Golden Boys FC',
    'Goals: Ali Galadima',
    'Goals: A. Yahaya'
  ),
  (
    2023,
    '2023-11-23',
    'Quarter-finals',
    'Yumaco Football Field',
    'Bukan Sidi Stars',
    1,
    5,
    4,
    1,
    'Greater Tomorrow Academy',
    'Goals: Ukashat',
    'Goals: Own Goal'
  ),
  (
    2023,
    '2023-11-24',
    'Quarter-finals',
    'Yumaco Football Field',
    'Greater Tomorrow FC',
    2,
    null,
    null,
    0,
    'Doctors Academy Junior',
    'Goals: Munir, Ibrahim Yakubu',
    null
  ),
  (
    2023,
    '2023-11-27',
    'Quarter-finals',
    'Yumaco Football Field',
    'Maria Assumpta FC',
    0,
    2,
    4,
    0,
    'FC Dunoma',
    null,
    null
  ),
  (
    2023,
    '2023-11-28',
    'Semi-finals',
    'Lafia City Stadium',
    'Kwandare United',
    3,
    null,
    null,
    0,
    'Bukan Sidi Stars',
    'Goals: Rufai Aliyu, Jaja, Abdullahi Bako',
    null
  ),
  (
    2023,
    '2023-11-29',
    'Semi-finals',
    'Lafia City Stadium',
    'Greater Tomorrow FC',
    4,
    null,
    null,
    2,
    'FC Dunoma',
    'Goals: Mohammed Sarki, H. Alakija, Umar Baffa, Ubaidu Abdullahi',
    'Goals: Hassan, Hassan'
  ),
  (
    2023,
    '2023-12-03',
    'Final',
    'Lafia City Stadium',
    'Kwandare United',
    2,
    null,
    null,
    3,
    'Greater Tomorrow FC',
    'Goals: Abdulrasheed Aliyu, Own Goal',
    'Goals: Ibrahim Adamu, H. Alakija, Ibrahim Adamu'
  ),
  -- =========================
  -- 2024
  -- =========================
  (
    2024,
    '2024-11-01',
    'Round of 16',
    'Yumaco Football Field',
    'Bukan Sidi Stars',
    1,
    null,
    null,
    0,
    'GRA Sundowns',
    'Goals: Ukashat Ibrahim',
    null
  ),
  (
    2024,
    '2024-11-04',
    'Round of 16',
    'Yumaco Football Field',
    'JMan Academy',
    0,
    4,
    1,
    0,
    'Greater Tomorrow Feeders',
    null,
    null
  ),
  (
    2024,
    '2024-11-05',
    'Round of 16',
    'Yumaco Football Field',
    'Shooting Stars FC',
    2,
    null,
    null,
    1,
    'FC Dunoma',
    'Goals: Daddy, Kasimu Inuwa',
    'Goals: Muhammad Maitalo'
  ),
  (
    2024,
    '2024-11-06',
    'Round of 16',
    'Yumaco Football Field',
    'Future Legends FC',
    0,
    4,
    1,
    0,
    'Maria Assumpta FC',
    null,
    null
  ),
  (
    2024,
    '2024-11-07',
    'Round of 16',
    'Yumaco Football Field',
    'Rising Stars FC',
    0,
    4,
    1,
    0,
    'FC Easy Planners',
    null,
    null
  ),
  (
    2024,
    '2024-11-08',
    'Round of 16',
    'Yumaco Football Field',
    'Greater Tomorrow FC',
    0,
    5,
    4,
    0,
    'Bakin Rijiya FC',
    null,
    null
  ),
  (
    2024,
    '2024-11-11',
    'Round of 16',
    'Yumaco Football Field',
    'Nasara Estate FC',
    0,
    null,
    null,
    1,
    'Dubagari FC',
    null,
    'Goals: Yusuf Ibrahim'
  ),
  (
    2024,
    '2024-11-12',
    'Round of 16',
    'Yumaco Football Field',
    'Rere Lions FC',
    2,
    null,
    null,
    0,
    'De Exito FC',
    'Goals: Usman Yusuf, Bashir',
    null
  ),
  (
    2024,
    '2024-11-13',
    'Quarter-finals',
    'Yumaco Football Field',
    'Bukan Sidi Stars',
    1,
    2,
    4,
    1,
    'JMan Academy',
    'Goals: Shamsuddeen',
    'Goals: Muhammed Amaku'
  ),
  (
    2024,
    '2024-11-14',
    'Quarter-finals',
    'Yumaco Football Field',
    'Shooting Stars FC',
    0,
    1,
    3,
    0,
    'Future Legends FC',
    null,
    null
  ),
  (
    2024,
    '2024-11-15',
    'Quarter-finals',
    'Yumaco Football Field',
    'Rising Stars FC',
    0,
    null,
    null,
    1,
    'Greater Tomorrow FC',
    null,
    'Goals: Audu Olonya'
  ),
  (
    2024,
    '2024-11-18',
    'Quarter-finals',
    'Yumaco Football Field',
    'Dubagari FC',
    0,
    4,
    2,
    0,
    'Rere Lions FC',
    null,
    null
  ),
  (
    2024,
    '2024-11-20',
    'Semi-finals',
    'Yumaco Football Field',
    'JMan Academy',
    0,
    4,
    3,
    0,
    'Future Legends FC',
    null,
    null
  ),
  (
    2024,
    '2024-11-21',
    'Semi-finals',
    'Yumaco Football Field',
    'Greater Tomorrow FC',
    0,
    8,
    7,
    0,
    'Dubagari FC',
    null,
    null
  ),
  (
    2024,
    '2024-12-10',
    'Final',
    'Lafia City Stadium',
    'JMan Academy',
    1,
    2,
    4,
    1,
    'Greater Tomorrow FC',
    'Goals: Muhammed Amaku',
    'Goals: Salim Yusuf; Yellow cards: Mohammed Goma, Mohammed Goma; Red card: Mohammed Goma'
  );
-- ------------------------------------------------------------
-- 3. Insert seasons
-- Uses WHERE NOT EXISTS instead of ON CONFLICT
-- ------------------------------------------------------------
insert into seasons (year)
select distinct h.year
from historical_fixture_import h
where not exists (
    select 1
    from seasons s
    where s.year = h.year
  );
-- ------------------------------------------------------------
-- 4. Insert teams with initial name-based short codes
-- ------------------------------------------------------------
insert into teams (name, short)
select team_name,
  upper(left(regexp_replace(team_name, '[^A-Za-z0-9]', '', 'g'), 3))
from (
    select distinct home_team as team_name
    from historical_fixture_import
    union
    select distinct away_team as team_name
    from historical_fixture_import
  ) as historical_teams
where not exists (
    select 1
    from teams t
    where t.name = historical_teams.team_name
  );
-- ------------------------------------------------------------
-- 5. Register each team for its season
-- ------------------------------------------------------------
insert into registrations (season_id, team_id)
select distinct s.id,
  t.id
from historical_fixture_import h
  join seasons s on s.year = h.year
  join teams t on t.name in (h.home_team, h.away_team)
where not exists (
    select 1
    from registrations r
    where r.season_id = s.id
      and r.team_id = t.id
  );
-- ------------------------------------------------------------
-- 6. Insert fixtures
-- ------------------------------------------------------------
INSERT INTO public.fixtures (
    year,
    round,
    date,
    venue,
    home_team_id,
    away_team_id,
    status,
    home_score,
    away_score,
    stage,
    home_penalties,
    away_penalties,
    home_notes,
    away_notes,
    season_id
  )
SELECT h.year,
  COALESCE(NULLIF(h.stage, ''), 'Historical'),
  h.match_date,
  COALESCE(h.venue, 'Unknown'),
  ht.id,
  at.id,
  'completed',
  h.home_score,
  h.away_score,
  h.stage,
  h.home_penalties,
  h.away_penalties,
  h.home_notes,
  h.away_notes,
  s.id
FROM historical_fixture_import h
  JOIN public.teams ht ON ht.name = h.home_team
  JOIN public.teams at ON at.name = h.away_team
  JOIN public.seasons s ON s.year = h.year
WHERE NOT EXISTS (
    SELECT 1
    FROM public.fixtures f
    WHERE f.year = h.year
      AND f.date = h.match_date
      AND f.home_team_id = ht.id
      AND f.away_team_id = at.id
  );
-- ------------------------------------------------------------
-- 7. Commit everything
-- ------------------------------------------------------------
commit;
-- ============================================================
-- OPTIONAL: Verify the import
-- ============================================================
select s.year,
  count(*) as fixtures_imported
from fixtures f
  join seasons s on s.id = f.season_id
where s.year between 2022 and 2024
group by s.year
order by s.year;