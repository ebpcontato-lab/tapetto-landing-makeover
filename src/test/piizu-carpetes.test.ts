import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/carpetes/index.html', 'utf8');

describe('Carpet page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
  });

  it('saves quotes under a product and segments the server accepts', () => {
    expect(html).toContain("product:'carpete'");
    expect(Object.keys(PRODUCTS)).toContain('carpete');
    const map = html.match(/var SOLUCAO = \{([^}]+)\}/)![1];
    for (const [, id] of map.matchAll(/:'(\w+)'/g)) expect(Object.keys(SOLUTIONS)).toContain(id);
  });

  it('offers only the three colours of the Kapazi price list', () => {
    expect([...html.matchAll(/data-cor="([^"]+)"/g)].map((m) => m[1])).toEqual(['azul', 'bege', 'preto']);
    for (const c of ['Azul', 'Bege', 'Preto']) expect(html).toContain(`<option>${c}</option>`);
  });

  it('only references images and videos that exist', () => {
    const files = new Set([...html.matchAll(/["']((?:img|video)\/[\w./-]+\.(?:webp|mp4))["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(12);
    for (const f of files) expect(existsSync(`public/carpetes/${f}`), f).toBe(true);
    expect(existsSync('public/carpetes/video/duo-opera-perto-v1/lista.m3u8')).toBe(true);
  });

  it('offers an installation quote, without calling it free', () => {
    for (const o of ['Quero com instalação', 'Quero só o carpete']) expect(html).toContain(`<option>${o}</option>`);
    expect(html).not.toMatch(/instala(ção|dor)\s+(gratuit|gr[áa]tis)/i);
  });

  it('shows no price and nothing from the vinyl page it was built from', () => {
    expect(html).not.toMatch(/R\$|Ecokap|Strongkap|New Click|visita técnica/);
  });
});
