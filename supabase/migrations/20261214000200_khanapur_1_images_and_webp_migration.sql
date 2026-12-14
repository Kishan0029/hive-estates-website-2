-- 1. Convert all existing layout image keys in property_images to .webp
UPDATE public.property_images
SET r2_key = regexp_replace(r2_key, '\.(jpe?g|png)$', '.webp', 'i')
WHERE r2_key LIKE 'properties/layouts/%';

-- 2. Add all 14 WebP images for Hive Estates Khanapur 1 (#0106) with 01 (entrance arch) as cover
WITH khanapur AS (
  SELECT id FROM public.properties
  WHERE listing_number = '#0106' OR slug = 'hive-estates-khanapur-1-na-plots'
  LIMIT 1
),
cleared AS (
  DELETE FROM public.property_images
  WHERE property_id IN (SELECT id FROM khanapur)
)
INSERT INTO public.property_images (property_id, r2_key, is_cover, sort_order, alt_text)
SELECT
  k.id,
  'properties/layouts/hive-estates-khanapur-1-' || lpad(n::text, 2, '0') || '.webp',
  (n = 1),
  n - 1,
  CASE WHEN n = 1
    THEN 'Hive Estates Khanapur 1 Entrance Arch'
    ELSE 'Hive Estates Khanapur 1 Layout View ' || n::text
  END
FROM khanapur k, generate_series(1, 14) AS n;
