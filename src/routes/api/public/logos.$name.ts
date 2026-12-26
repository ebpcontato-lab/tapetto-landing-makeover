import { createFileRoute } from "@tanstack/react-router";
import { LOGO_BUCKET, logoContentType, logoStorage } from "@/lib/logo-file";

export const Route = createFileRoute("/api/public/logos/$name")({
  server: {
    handlers: {
      // Opens a logo for whoever has its link, up to 90 days (migration 0004).
      // Never indexed, cached or run as a page.
      GET: async ({ params }) => {
        const headers = {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        };
        const contentType = logoContentType(params.name);
        const storage = logoStorage();
        const file =
          contentType && storage
            ? await fetch(`${storage.url}/authenticated/${LOGO_BUCKET}/${params.name}`, {
                headers: storage.headers,
              }).catch(() => null)
            : null;
        if (!contentType || !file?.ok)
          return new Response("Arquivo não encontrado.", {
            status: 404,
            headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
          });
        return new Response(file.body, {
          headers: {
            ...headers,
            "Content-Type": contentType,
            "Content-Disposition": `${contentType === "application/pdf" ? "attachment" : "inline"}; filename="logo-${params.name}"`,
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});
