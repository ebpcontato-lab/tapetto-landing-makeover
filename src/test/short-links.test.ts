import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: async () => new Response("app") },
}));

import server from "../server";

const get = (path: string) => server.fetch(new Request(`https://piizu.com.br${path}`), {}, {});

describe("short links", () => {
  it.each([
    ["/tapetes", "/piizu/"],
    ["/tapetes/", "/piizu/"],
    ["/Tapetes/?utm_source=whatsapp", "/piizu/?utm_source=whatsapp"],
  ])("%s opens the Tapetes page", async (path, location) => {
    const response = await get(path);
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe(location);
  });

  it.each(["/", "/piizu/", "/tapetes/outra", "/api/public/quotes"])(
    "%s is left alone",
    async (path) => {
      expect(await (await get(path)).text()).toBe("app");
    },
  );
});
