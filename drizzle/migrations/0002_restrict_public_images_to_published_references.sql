DROP POLICY IF EXISTS "Anyone reads site images" ON storage.objects;
CREATE POLICY "Visitors read published website pictures" ON storage.objects FOR SELECT TO anon, authenticated USING (
 bucket_id = 'site-images' AND (
 EXISTS (SELECT 1 FROM public.site_content c CROSS JOIN LATERAL jsonb_each_text(CASE WHEN jsonb_typeof(c.value) = 'object' THEN c.value ELSE '{}'::jsonb END) AS image(slot, path) WHERE c.key = 'images' AND image.path = '/api/public/img/' || storage.objects.name)
 OR EXISTS (SELECT 1 FROM public.blog_posts p WHERE p.published AND (p.cover_image = '/api/public/img/' || storage.objects.name OR '/api/public/img/' || storage.objects.name = ANY(p.gallery_images)))
 )
);