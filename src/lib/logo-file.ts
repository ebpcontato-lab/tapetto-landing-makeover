// Rules for the customer logos sent through "Monte o seu Tapete" (public/piizu/assets/montador.js).
export const LOGO_BUCKET = "quote-logos";
export const LOGO_MAX_BYTES = 5 * 1024 * 1024;

const TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  pdf: "application/pdf",
} as const;
export type LogoExtension = keyof typeof TYPES;

const startsWith = (bytes: Uint8Array, signature: string, offset = 0) =>
  [...signature].every((char, index) => bytes[offset + index] === char.charCodeAt(0));

/** Identifies the file by its content; the type declared by the browser is not trusted. */
export function detectLogo(
  bytes: Uint8Array,
): { extension: LogoExtension; contentType: string } | null {
  let extension: LogoExtension | null = null;
  if (startsWith(bytes, "\x89PNG\r\n\x1a\n")) extension = "png";
  else if (startsWith(bytes, "\xff\xd8\xff")) extension = "jpg";
  else if (startsWith(bytes, "RIFF") && startsWith(bytes, "WEBP", 8)) extension = "webp";
  else if (startsWith(bytes, "%PDF-")) extension = "pdf";
  return extension && { extension, contentType: TYPES[extension] };
}

const NAME =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(png|jpg|webp|pdf)$/;

/** Content type of a valid logo name, or null for anything this site did not generate. */
export function logoContentType(name: string): string | null {
  const extension = NAME.exec(name)?.[1] as LogoExtension | undefined;
  return extension ? TYPES[extension] : null;
}

/** Public values of the site's storage and the visitor's headers for it, or null if missing. */
export function logoStorage(): { url: string; headers: Record<string, string> } | null {
  const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const key =
    process.env["SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;
  return {
    url: `${url}/storage/v1/object`,
    headers: { apikey: key, ...(key.startsWith("sb_") ? {} : { Authorization: `Bearer ${key}` }) },
  };
}

/** Reads a request body, giving up as soon as it passes the limit. */
export async function readLimited(
  body: ReadableStream<Uint8Array> | null,
  limit: number,
): Promise<Uint8Array | null> {
  if (!body) return new Uint8Array();
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}
