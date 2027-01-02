import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('public/conheca/index.html', 'utf8');
const folds = [...html.matchAll(/<section class="ln[^>]*id="([\w-]+)"[\s\S]*?<a href="([^"]+)"/g)].map((m) => ({ id: m[1], url: m[2] }));

describe('Presentation page (all product lines)', () => {
  it('has one fold per product line, in the same order as the shared board', () => {
    const board = readFileSync('public/piizu/assets/outros-produtos.js', 'utf8');
    const urls = [...board.matchAll(/\{id:'[\w-]+',\s*url:'([^']+)'/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(10);
    expect(folds.map((f) => f.url)).toEqual(urls);
    for (const url of urls) expect(existsSync(`public${url}index.html`), url).toBe(true);
  });

  it('has one sample at the top for each fold', () => {
    const samples = [...html.match(/<ul class="am">([\s\S]*?)<\/ul>/)![1].matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]);
    expect(samples).toEqual(folds.map((f) => f.id));
  });

  it('carries the shared tags and only references images that exist', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
    for (const [, src] of html.matchAll(/<img src="([^"]+)"/g)) {
      const file = src.startsWith('/') ? `public${src}` : `public/conheca/${src}`;
      expect(existsSync(file), file).toBe(true);
    }
  });

  it('shows no price', () => {
    expect(html).not.toContain('R$');
  });
});
