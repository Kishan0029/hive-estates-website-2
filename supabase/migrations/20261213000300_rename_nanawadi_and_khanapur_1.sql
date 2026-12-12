-- 1. Rename Nanawadi (#0105) from "Hive Crest Nanawadi" to "Hive Estates Nanawadi" and point to refined branded images
UPDATE public.properties
SET
  title = 'Hive Estates Nanawadi Residential Plots',
  slug = 'hive-estates-nanawadi-plots',
  layout_name = 'Hive Estates Nanawadi',
  address_line = 'Nanawadi',
  description = 'Hive Estates Nanawadi offers well-located residential plots in Nanawadi, Belagavi with Panchayat Uttara documentation. The layout features a wide 30 ft approach road, RCC drainage gutters, and installed electric poles in a peaceful, green residential neighborhood.'
WHERE listing_number = '#0105';

UPDATE public.property_images
SET r2_key = replace(r2_key, 'hive-crest-nanawadi-', 'hive-estates-nanawadi-')
WHERE r2_key LIKE 'properties/layouts/hive-crest-nanawadi-%';

-- 2. Rename Khanapur (#0106) to "Hive Estates Khanapur 1"
UPDATE public.properties
SET
  title = 'Hive Estates Khanapur 1 NA Plots',
  slug = 'hive-estates-khanapur-1-na-plots',
  layout_name = 'Hive Estates Khanapur 1',
  address_line = 'Khanapur 1, Near Royal Colony',
  description = 'Hive Estates Khanapur 1 presents NA & KJP approved residential plots near Royal Colony on the Khanapur Road corridor. Available in multiple plot sizes ranging from 1200 to 1500 sq.ft with multiple facing options, complete with electricity, water connection, and drainage infrastructure.'
WHERE listing_number = '#0106';
