import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Friendly addresses for the static landings. 302 (not 301) so browsers do not
// memorize it, and only one address holds the content for Google.
const SHORT_LINKS: Record<string, string> = { "/tapetes": "/piizu/" };

// Pages that changed address for good. The rest of the path is kept, so images
// asked for by an already open page still load.
const MOVED_PAGES: Record<string, string> = { "/pisos-area-molhada": "/pisos-areas-molhadas" };

function movedPageRedirect(url: URL): Response | undefined {
  const [, from, rest] = url.pathname.match(/^(\/[^/]+)(\/.*)?$/) ?? [];
  const to = from && MOVED_PAGES[from.toLowerCase()];
  if (!to) return undefined;
  return new Response(null, { status: 301, headers: { location: to + (rest ?? "/") + url.search } });
}

function shortLinkRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  const moved = movedPageRedirect(url);
  if (moved) return moved;
  const target = SHORT_LINKS[url.pathname.toLowerCase().replace(/\/+$/, "")];
  if (!target) return undefined;
  // Keep the query string: ad and campaign tags (gclid, utm_*) must survive.
  return new Response(null, { status: 302, headers: { location: target + url.search } });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const shortLink = shortLinkRedirect(request);
      if (shortLink) return shortLink;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
