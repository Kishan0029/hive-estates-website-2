-- Update Hive Estates Khanapur 1 (#0106) coordinates and address to Hattar Gunji, Khanapur (591302)
UPDATE public.properties
SET
  city = 'Khanapur, Belagavi',
  address_line = 'Hattar Gunji, Khanapur 1 (Near Royal Colony)',
  latitude = 15.6652,
  longitude = 74.5127
WHERE listing_number = '#0106'
   OR slug = 'hive-estates-khanapur-1-na-plots';
