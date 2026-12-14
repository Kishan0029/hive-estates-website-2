-- 1. Update Khanapur 1 (#0106) dimensions
UPDATE public.properties
SET dimensions = '30*40, 30*50'
WHERE listing_number = '#0106'
   OR slug = 'hive-estates-khanapur-1-na-plots';

-- 2. Update Nanawadi (#0105) nearby landmark to Woodys Restaurant
UPDATE public.properties
SET nearby_landmarks = 'Woodys Restaurant'
WHERE listing_number = '#0105'
   OR slug = 'hive-estates-nanawadi-plots';

-- 3. Remove survey_number from all properties
UPDATE public.properties
SET survey_number = NULL
WHERE survey_number IS NOT NULL;
