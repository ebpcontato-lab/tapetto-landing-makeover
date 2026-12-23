-- Customer logos sent through "Monte o seu Tapete". Visitors can only add files: there is
-- no SELECT policy, so nobody can list the bucket. Reading needs the full random name.
-- Limits here match src/lib/logo-file.ts.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('quote-logos', 'quote-logos', true, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp', 'application/pdf'])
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
