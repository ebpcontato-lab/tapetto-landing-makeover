import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/rubberkap/index.html', 'utf8');
const visible = html.slice(html.indexOf('<body>'), html.indexOf('<script>', html.indexOf('<body>')));

describe('Rubberkap page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('saves quotes under products and segments the server accepts', () => {
    const [, product] = html.match(/product:'([\w-]+)'/)!;
    expect(product).toBe('piso-rubberkap');
    expect(Object.keys(PRODUCTS)).toContain(product);
    const map = html.match(/var SOLUCAO = \{([^}]+)\}/)![1];
    for (const [, id] of map.matchAll(/:'(\w+)'/g)) expect(Object.keys(SOLUTIONS)).toContain(id);
  });

  it('says it can be personalized and shows no price', () => {
    expect(visible).toMatch(/personaliz/i);
    expect(visible).not.toContain('R$');
  });

  it('is live and linked from the other pages', () => {
    expect(html).not.toContain('noindex');
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain('https://piizu.com.br/rubberkap/');
    expect(readFileSync('public/piizu/assets/outros-produtos.js', 'utf8')).toContain("url:'/rubberkap/'");
    expect(readFileSync('public/carpetes/index.html', 'utf8')).toContain('<a href="/rubberkap/">');
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'(](img\/[\w./-]+\.webp)["')]/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(20);
    for (const f of files) expect(existsSync(`public/rubberkap/${f}`), f).toBe(true);
  });
});
