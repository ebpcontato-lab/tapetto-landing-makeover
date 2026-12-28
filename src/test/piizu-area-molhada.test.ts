import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/pisos-areas-molhadas/index.html', 'utf8');

describe('Wet-area flooring page', () => {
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

  it('gives each model its own link and an option in the form', () => {
    for (const [id, name] of [['s-kap', 'S-Kap'], ['w-kap', 'W-Kap'], ['h-kap', 'H-Kap'], ['acquakap', 'Acquakap']]) {
      expect(html).toContain(`id="${id}" data-modelo="${name}"`);
      expect(html).toContain(`<option>${name}</option>`);
    }
  });

  it('sends the audiences the database does not list inside the details', () => {
    expect(html).toContain('<option>Hospital ou clínica</option>');
    expect(html).toContain('<option>Restaurante ou cozinha industrial</option>');
    expect(html).toContain('<option>Indústria de alimentos ou bebidas</option>');
    expect(html).toContain("place:(/^(Hospital|Hotel|Restaurante|Indústria)/.test(g('fFase')) ? 'Empresa ou comércio' : g('fFase'))");
    expect(html).toContain("Local: ' + g('fFase')");
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.(?:webp|jpg))["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(30);
    for (const f of files) expect(existsSync(`public/pisos-areas-molhadas/${f}`), f).toBe(true);
  });
});
