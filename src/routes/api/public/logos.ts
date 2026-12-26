import { createFileRoute } from "@tanstack/react-router";
import { LOGO_BUCKET, LOGO_MAX_BYTES, detectLogo, logoStorage, readLimited } from "@/lib/logo-file";

// Best-effort per-instance abuse protection, as in quotes.ts.
const uploadWindows = new Map<string, { count: number; expires: number }>();

export const Route = createFileRoute("/api/public/logos")({
  server: {
    handlers: {
      // Stores one customer logo under a random name and answers with its link on this site.
      POST: async ({ request }) => {
        const headers = { "Cache-Control": "no-store" };
        const fail = (error: string, status: number) =>
          Response.json({ error }, { status, headers });
        const origin = request.headers.get("origin");
        if (!origin || origin !== new URL(request.url).origin)
          return fail("Solicitação não autorizada.", 403);

        const now = Date.now();
        for (const [key, value] of uploadWindows)
          if (value.expires <= now) uploadWindows.delete(key);
        const caller = request.headers.get("cf-connecting-ip") || "local";
        const window = uploadWindows.get(caller) || { count: 0, expires: now + 60000 };
        if (window.count >= 5 || uploadWindows.size >= 10000)
          return fail("Aguarde um minuto antes de enviar outro arquivo.", 429);
        window.count += 1;
        uploadWindows.set(caller, window);

        const bytes = await readLimited(request.body, LOGO_MAX_BYTES);
        if (!bytes) return fail("O arquivo passa de 5 MB.", 413);
        const logo = detectLogo(bytes);
        if (!logo) return fail("Envie o logo em JPG, PNG, WEBP ou PDF.", 415);

        // Same public values as quotes.ts; no privileged credentials.
        const storage = logoStorage();
        if (!storage) return fail("Não foi possível guardar o arquivo.", 503);
        const name = `${crypto.randomUUID()}.${logo.extension}`;
        const stored = await fetch(`${storage.url}/${LOGO_BUCKET}/${name}`, {
          method: "POST",
          headers: { ...storage.headers, "Content-Type": logo.contentType },
          body: bytes as BodyInit,
        }).catch(() => null);
        if (!stored?.ok) {
          console.error("Logo upload failed:", stored?.status ?? "network");
          return fail("Não foi possível guardar o arquivo.", 503);
        }
        return Response.json({ path: `/api/public/logos/${name}` }, { status: 201, headers });
      },
    },
  },
});
