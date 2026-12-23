import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/playkap/index.html', 'utf8');

describe('Playkap page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('saves quotes under a product and segment the server accepts', () => {
    const [, solution, product] = html.match(/solution:'(\w+)', material:'per', product:'([\w-]+)'/)!;
    expect(Object.keys(PRODUCTS)).toContain(product);
    expect(Object.keys(SOLUTIONS)).toContain(solution);
  });

  it('announces as many colors as the palette offers', () => {
    const palette = html.match(/var CORES = \{([\s\S]*?)\n\};/)![1];
    const total = palette.match(/'#[0-9A-F]{6}'/g)!.length;
    expect(html).toContain(`em ${total} cores. <u>`);
    expect(html).toContain(`são ${total} para combinar`);
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.(?:webp|jpg))["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(15);
    for (const f of files) expect(existsSync(`public/playkap/${f}`), f).toBe(true);
  });
});
