-- Point property_images.r2_key to Cloudflare R2 object keys (served via VITE_R2_PUBLIC_BASE_URL)
UPDATE public.property_images
SET r2_key = ltrim(r2_key, '/')
WHERE r2_key LIKE '/properties/layouts/%';
