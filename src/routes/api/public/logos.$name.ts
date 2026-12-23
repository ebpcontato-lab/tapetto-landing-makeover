import { createFileRoute } from "@tanstack/react-router";
import { LOGO_BUCKET, logoContentType } from "@/lib/logo-file";

export const Route = createFileRoute("/api/public/logos/$name")({
  server: {
    handlers: {
      // Opens a logo for whoever has its link. Never indexed, cached or run as a page.
      GET: async ({ params }) => {
        const headers = {
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex, nofollow",
        };
        const contentType = logoContentType(params.name);
        const url = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
        const file =
          contentType && url
            ? await fetch(`${url}/storage/v1/object/public/${LOGO_BUCKET}/${params.name}`).catch(
                () => null,
              )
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
