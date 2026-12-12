-- 1. Audit & update existing Shivneri Enclave (#0104)
UPDATE public.properties
SET
  dimensions = '30x40 ft',
  facing_direction = 'Multiple',
  rera_approved = false,
  nearby_landmarks = 'Garden Court Restaurant, Rakaskop Reservoir Road, Sulaga'
WHERE id = 'd463b81e-fe84-4b16-a821-2523055bec33'
   OR slug = 'shivneri-enclave-na-plots-on-rakaskop-road';

-- Also ensure rera_approved = false for all existing plot layouts
UPDATE public.properties
SET rera_approved = false
WHERE property_type IN ('plot', 'farmland');

-- 2. Insert new Nanawadi property: Hive Crest Nanawadi (#0105)
WITH nanawadi AS (
  INSERT INTO public.properties (
    listing_number,
    title,
    slug,
    property_type,
    listing_type,
    price,
    price_on_request,
    status,
    city,
    address_line,
    currency,
    layout_name,
    na_status,
    rera_approved,
    premium,
    featured,
    electricity,
    drainage,
    water_connection,
    vastu_compliant,
    road_width,
    approvals,
    latitude,
    longitude,
    amenities,
    description
  ) VALUES (
    '#0105',
    'Hive Crest Nanawadi Residential Plots',
    'hive-crest-nanawadi-residential-plots',
    'plot',
    'sale',
    0,
    true,
    'active',
    'Belagavi',
    'Nanawadi',
    'INR',
    'Hive Crest Nanawadi',
    'Non-NA',
    false,
    false,
    true,
    true,
    true,
    false,
    true,
    30,
    'Panchayat Uttara',
    15.8472385,
    74.4648915,
    '["30 ft Road", "RCC Gutters", "Electric Poles", "Panchayat Uttara"]'::jsonb,
    'Hive Crest Nanawadi offers well-located residential plots in Nanawadi, Belagavi with Panchayat Uttara documentation. The layout features a wide 30 ft approach road, RCC drainage gutters, and installed electric poles in a peaceful, green residential neighborhood.'
  )
  ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    address_line = EXCLUDED.address_line,
    na_status = EXCLUDED.na_status,
    rera_approved = EXCLUDED.rera_approved,
    electricity = EXCLUDED.electricity,
    drainage = EXCLUDED.drainage,
    road_width = EXCLUDED.road_width,
    approvals = EXCLUDED.approvals,
    latitude = EXCLUDED.latitude,
    longitude = EXCLUDED.longitude,
    amenities = EXCLUDED.amenities,
    description = EXCLUDED.description
  RETURNING id
)
INSERT INTO public.property_images (property_id, r2_key, is_cover, sort_order, alt_text)
SELECT id, '/properties/layouts/hive-crest-nanawadi-1.jpg', true, 0, 'Hive Crest Nanawadi Plot & Approach Road' FROM nanawadi
UNION ALL
SELECT id, '/properties/layouts/hive-crest-nanawadi-2.jpg', false, 1, 'Hive Crest Nanawadi Open Plot View' FROM nanawadi
UNION ALL
SELECT id, '/properties/layouts/hive-crest-nanawadi-3.jpg', false, 2, 'Hive Crest Nanawadi Roadside View' FROM nanawadi
UNION ALL
SELECT id, '/properties/layouts/hive-crest-nanawadi-4.jpg', false, 3, 'Hive Crest Nanawadi 30 ft Road & Electric Poles' FROM nanawadi;

-- 3. Insert new Khanapur property: Hive Estates Khanapur NA Plots (#0106)
INSERT INTO public.properties (
  listing_number,
  title,
  slug,
  property_type,
  listing_type,
  price,
  price_on_request,
  status,
  city,
  address_line,
  currency,
  area_sqft,
  dimensions,
  layout_name,
  facing_direction,
  na_status,
  rera_approved,
  premium,
  featured,
  electricity,
  drainage,
  water_connection,
  vastu_compliant,
  approvals,
  survey_number,
  nearby_landmarks,
  latitude,
  longitude,
  amenities,
  description
) VALUES (
  '#0106',
  'Hive Estates Khanapur NA Plots',
  'hive-estates-khanapur-na-plots',
  'plot',
  'sale',
  0,
  true,
  'active',
  'Belagavi',
  'Khanapur Road, Near Royal Colony',
  'INR',
  1200,
  'Multiple (1200–1500 sq.ft)',
  'Hive Estates',
  'Multiple',
  'NA & KJP Approved',
  false,
  true,
  true,
  true,
  true,
  true,
  true,
  'NA & KJP Approved Layout',
  NULL,
  'Royal Colony',
  15.8587829,
  74.4410440,
  '["NA & KJP Approved", "Electricity", "Water Connection", "Drainage", "Multiple Facing Options"]'::jsonb,
  'Hive Estates presents NA & KJP approved residential plots near Royal Colony on the Khanapur Road corridor. Available in multiple plot sizes ranging from 1200 to 1500 sq.ft with multiple facing options, complete with electricity, water connection, and drainage infrastructure.'
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  address_line = EXCLUDED.address_line,
  area_sqft = EXCLUDED.area_sqft,
  dimensions = EXCLUDED.dimensions,
  layout_name = EXCLUDED.layout_name,
  facing_direction = EXCLUDED.facing_direction,
  na_status = EXCLUDED.na_status,
  rera_approved = EXCLUDED.rera_approved,
  electricity = EXCLUDED.electricity,
  drainage = EXCLUDED.drainage,
  water_connection = EXCLUDED.water_connection,
  approvals = EXCLUDED.approvals,
  survey_number = EXCLUDED.survey_number,
  nearby_landmarks = EXCLUDED.nearby_landmarks,
  latitude = EXCLUDED.latitude,
  longitude = EXCLUDED.longitude,
  amenities = EXCLUDED.amenities,
  description = EXCLUDED.description;
