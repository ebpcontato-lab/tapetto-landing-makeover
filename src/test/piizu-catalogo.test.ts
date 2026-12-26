import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('public/catalogo/index.html', 'utf8');

describe('Catalog page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('has an image for every page before the contact page', () => {
    const total = Number(html.match(/TOTAL = (\d+)/)![1]);
    for (let n = 1; n < total; n++) {
      const f = `public/catalogo/p/p${String(n).padStart(3, '0')}.webp`;
      expect(existsSync(f), f).toBe(true);
    }
  });

  it('shows only our own contacts', () => {
    expect(html).not.toMatch(/kapazi\.com|2106-0900|heyzine|qrco\.de/);
    expect(html).toContain('https://www.instagram.com/piizu_pisos/');
  });

  it('identifies the catalog in every WhatsApp message', () => {
    const links = [...html.matchAll(/https:\/\/wa\.me\/[^"]+/g)].map((m) => decodeURIComponent(m[0]));
    expect(links.length).toBe(3);
    for (const l of links) expect(l).toContain('Vim pelo Catálogo Linha Home da pii-zü Pisos');
  });

  it('is open to search, with a text list that opens catalog pages', () => {
    expect(html).not.toContain('noindex');
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain('<loc>https://piizu.com.br/catalogo/</loc>');
    const pages = [...html.matchAll(/href="#pagina-(\d+)"/g)].map((m) => Number(m[1]));
    expect(pages.length).toBeGreaterThan(50);
    for (const n of pages) expect(n).toBeLessThan(100);
    expect(html).not.toMatch(/silver/i);
  });

  it('always offers a labelled way back to the Tapetes page', () => {
    expect(html.match(/class="sair" href="\/piizu\/#catalogo"/g)).toHaveLength(2);
    expect(readFileSync('public/piizu/index.html', 'utf8')).toContain('id="catalogo"');
  });

  it('is linked from the Tapetes page', () => {
    expect(readFileSync('public/piizu/index.html', 'utf8')).toContain('href="/catalogo/"');
  });
});
