import { readFileSync, existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRODUCTS, SOLUTIONS } from '../lib/quote-schema';

const html = readFileSync('public/capa-de-elevador/index.html', 'utf8');

describe('Elevator cover (Liftkap) page', () => {
  it('carries the shared Google tag and Meta Pixel', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('saves quotes under a product and segment the server accepts', () => {
    const [, solution, product] = html.match(/solution:'(\w+)', material:'per', product:'([\w-]+)'/)!;
    expect(product).toBe('capa-elevador');
    expect(Object.keys(PRODUCTS)).toContain(product);
    expect(Object.keys(SOLUTIONS)).toContain(solution);
  });

  it('shows the same price range on the page and in the Google product data', () => {
    const prices = [...html.matchAll(/passageiros<\/span><b class="fr">R\$ ([\d.]+)</g)].map((m) => Number(m[1].replace('.', '')));
    const { offers } = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)![1]);
    expect(prices.length).toBe(offers.offerCount);
    expect(Math.min(...prices)).toBe(Number(offers.lowPrice));
    expect(Math.max(...prices)).toBe(Number(offers.highPrice));
  });

  it('never says "de 4" (double meaning the client asked to avoid)', () => {
    expect(html.replace(/%20/g, ' ')).not.toMatch(/\bde 4\b/);
  });

  it('keeps out copy inherited from the floor pages', () => {
    expect(html).not.toMatch(/parcela mínima|treinado pelos engenheiros|fotos da cabine|seu piso/i);
  });

  it('only references images that exist', () => {
    const files = new Set([...html.matchAll(/["'](img\/[\w./-]+\.(?:webp|jpg))["']/g)].map((m) => m[1]));
    expect(files.size).toBeGreaterThan(15);
    expect(html).toContain('href="ficha-para-medir-o-elevador-piizu.pdf"');
    expect(existsSync('public/capa-de-elevador/ficha-para-medir-o-elevador-piizu.pdf')).toBe(true);
    for (const f of files) expect(existsSync(`public/capa-de-elevador/${f}`), f).toBe(true);
  });
});
