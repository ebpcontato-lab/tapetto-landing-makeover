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
    expect(links.length).toBe(2);
    for (const l of links) expect(l).toContain('Vim pelo Catálogo Linha Home da pii-zü Pisos');
  });

  it('is linked from the Tapetes page', () => {
    expect(readFileSync('public/piizu/index.html', 'utf8')).toContain('href="/catalogo/"');
  });
});
