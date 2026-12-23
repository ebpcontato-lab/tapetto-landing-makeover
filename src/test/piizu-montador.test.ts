import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const html = readFileSync("public/piizu/index.html", "utf8");
const js = readFileSync("public/piizu/assets/montador.js", "utf8");

describe('piizu "Monte o seu Tapete"', () => {
  it("uses exactly the sizes and prices published in the summer promotion", () => {
    const published = [
      ...html.matchAll(/data-promo="Promoção de Verão: Tapete (\d+x\d+) cm \(R\$ (\d+)\)"/g),
    ].map((m) => [m[1], Number(m[2])]);
    const promo = Function(`return (${js.match(/var PROMO = (\{.*?\});/)?.[1]})`)() as Record<
      string,
      number
    >;
    expect(published.length).toBeGreaterThan(0);
    expect(Object.entries(promo)).toEqual(published);
  });

  it("never offers the Flex border as a courtesy", () => {
    const flex = js.split("\n").find((line) => line.includes("n:'Borda Flex'"));
    expect(flex).toBeDefined();
    expect(flex).not.toContain("cortesia");
  });

  it("offers only rug lines that have a color chart in the page", () => {
    const ids = [...js.matchAll(/\{id:'([a-z-]+)', txt:/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(html).toMatch(new RegExp(`\\{id:'${id}', nome:'[^']+', linha:`));
  });
});
