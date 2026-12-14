-- Removes ALL data (including the sample data from seed.sql) so you can start with your real cup.
-- Run once in the Supabase SQL Editor. Does not touch admin accounts.
truncate table events, fixtures, registrations, players, seasons, teams restart identity;
