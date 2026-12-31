import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/pisos-emborrachados/index.html', 'utf8');
const visible = html.slice(html.indexOf('<body>'), html.indexOf('<script>', html.indexOf('<body>')));
const MODELS = [['liso', 'Liso'], ['moeda', 'Moeda'], ['bus', 'Bus'], ['colmeia', 'Colmeia'], ['terra', 'Terra']];

describe('Rubber flooring page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('saves quotes under products and segments the server accepts', () => {
    const [, product] = html.match(/product:'([\w-]+)'/)!;
    expect(Object.keys(PRODUCTS)).toContain(product);
    const map = html.match(/var SOLUCAO = \{([^}]+)\}/)![1];
    for (const [, id] of map.matchAll(/:'(\w+)'/g)) expect(Object.keys(SOLUTIONS)).toContain(id);
  });

  it('gives each model its own section and an option in the form', () => {
    for (const [id, name] of MODELS) {
      expect(html).toContain(`id="${id}" data-modelo="${name}"`);
      expect(html).toContain(`<option>${name}</option>`);
    }
  });

  it('leaves Rubberkap out: it gets a page of its own', () => {
    expect(html.slice(0, html.indexOf('id="outros-produtos"'))).not.toMatch(/rubberkap/i);
  });

  it('is live and linked from the other pages', () => {
    expect(html).not.toContain('noindex');
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain('https://piizu.com.br/pisos-emborrachados/');
    expect(readFileSync('public/piizu/assets/outros-produtos.js', 'utf8')).toContain("url:'/pisos-emborrachados/'");
    expect(readFileSync('public/carpetes/index.html', 'utf8')).toContain('<a href="/pisos-emborrachados/">');
  });

  it('shows no price', () => {
    expect(visible).not.toContain('R$');
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.webp)["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(40);
    for (const f of files) expect(existsSync(`public/pisos-emborrachados/${f}`), f).toBe(true);
  });

  it('keeps nothing from the vinyl page it was built from', () => {
    expect(html).not.toMatch(/Ecokap|Strongkap|New Click|piso-vinilico-/);
  });
});
