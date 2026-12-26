-- Customer logos sent through "Monte o seu Tapete". The bucket is private. Visitors can add
-- a file and open one whose full random name they already have, for 90 days. Listing and
-- signing links stay blocked, because the read policy only accepts a direct download.
-- Limits here match src/lib/logo-file.ts.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('quote-logos', 'quote-logos', false, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp', 'application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;
--> statement-breakpoint
CREATE POLICY "Visitors can add quote logos only" ON storage.objects
  FOR INSERT TO anon
  WITH CHECK (
    bucket_id = 'quote-logos'
    AND name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(png|jpg|webp|pdf)$'
  );
--> statement-breakpoint
CREATE POLICY "Visitors can open a quote logo by name for 90 days" ON storage.objects
  FOR SELECT TO anon
  USING (
    bucket_id = 'quote-logos'
    AND created_at > now() - interval '90 days'
    AND storage.allow_only_operation('storage.object.get_authenticated')
  );
