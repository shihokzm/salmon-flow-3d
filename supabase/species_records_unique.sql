-- Lets the species import upsert: one row per station and species.
-- Run once in the Supabase SQL editor. If it says the constraint already exists, that is fine.
alter table public.species_records
  add constraint species_records_station_species_key unique (station_number, species);
