import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/piso-vinilico/index.html', 'utf8');
const MODELS = [['ecokap', 'Ecokap'], ['strongkap', 'Strongkap'], ['new-click', 'New Click'], ['toque-natural', 'Toque Natural'], ['manta', 'Manta'], ['personalizado', 'Personalizado']];

describe('Vinyl flooring page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('saves quotes under products and segments the server accepts', () => {
    const products = [...html.matchAll(/'(piso-vinilico-[\w-]+)'/g)].map((m) => m[1]);
    expect(new Set(products).size).toBe(3);
    for (const p of products) expect(Object.keys(PRODUCTS)).toContain(p);
    const map = html.match(/var SOLUCAO = \{([^}]+)\}/)![1];
    for (const [, id] of map.matchAll(/:'(\w+)'/g)) expect(Object.keys(SOLUTIONS)).toContain(id);
  });

  it('gives each model its own link and an option in the form', () => {
    for (const [id, name] of MODELS) {
      expect(html).toContain(`id="${id}" data-modelo="${name}"`);
      expect(html).toContain(`<option>${name}</option>`);
    }
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.webp)["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(100);
    for (const f of files) expect(existsSync(`public/piso-vinilico/${f}`), f).toBe(true);
  });

  it('only references videos that exist', () => {
    const files = new Set([...html.matchAll(/["'](video\/[\w./-]+\.(?:mp4|webp|m3u8))["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(1);
    for (const f of files) expect(existsSync(`public/piso-vinilico/${f}`), f).toBe(true);
  });

  it('asks whether the client wants an installer, without calling it free', () => {
    for (const o of ['Quero com instalador', 'Quero só o piso']) expect(html).toContain(`<option>${o}</option>`);
    expect(html).not.toMatch(/instala(ção|dor)\s+(gratuit|gr[áa]tis)/i);
  });

  it('keeps nothing from the wet-area page it was built from', () => {
    expect(html).not.toMatch(/S-Kap|W-Kap|H-Kap|Acquakap|pisos-area-molhada/);
  });
});
