import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/fitas-e-seguranca/index.html', 'utf8');

describe('Safety tapes page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
    expect(html).toContain('piizuAds(window.__PIIZU_ADS.form');
  });

  it('saves quotes under a product and segment the server accepts', () => {
    const [, solution, product] = html.match(/solution:'(\w+)', material:'per', product:'([\w-]+)'/)!;
    expect(Object.keys(PRODUCTS)).toContain(product);
    expect(Object.keys(SOLUTIONS)).toContain(solution);
  });

  it('shows no prices and never the word "compra"', () => {
    const page = html.slice(html.indexOf('<body>'), html.indexOf('<footer'));
    expect(page).not.toMatch(/R\$|sem juros|% de desconto|compra/i);
  });

  it('only references images that exist, and every photo belongs to a model', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.webp)["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(25);
    for (const f of files) expect(existsSync(`public/fitas-e-seguranca/${f}`), f).toBe(true);
    for (const [section] of html.matchAll(/<section class="sg[\s\S]*?<\/section>/g)) {
      const models = [...section.matchAll(/data-foto="(\d+)"/g)].map((m) => Number(m[1]));
      const photos = [...section.matchAll(/data-b="(\d+)"/g)].map((m) => Number(m[1]));
      models.forEach((photo, model) => expect(photos[photo]).toBe(model));
    }
  });

  it('keeps nothing from the page it was built from', () => {
    const page = html.slice(html.indexOf('<body>'), html.indexOf('<section class="op"')) + html.slice(html.indexOf('</footer>'));
    expect(page).not.toMatch(/linha home|passadeira|toalha|corte\(|fMed/i);
  });
});
