-- Add Bungalow & Apartment specification columns to public.properties
ALTER TABLE public.properties
  ADD COLUMN IF NOT EXISTS car_parking integer,
  ADD COLUMN IF NOT EXISTS bike_parking integer,
  ADD COLUMN IF NOT EXISTS floors text,
  ADD COLUMN IF NOT EXISTS carpet_area_sqft integer,
  ADD COLUMN IF NOT EXISTS balconies integer,
  ADD COLUMN IF NOT EXISTS floor_number text,
  ADD COLUMN IF NOT EXISTS building_type text,
  ADD COLUMN IF NOT EXISTS total_floors integer;
