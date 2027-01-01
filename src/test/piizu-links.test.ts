import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Commented-out buttons (products whose page is not live yet) do not count.
const html = readFileSync('public/links/index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const buttons = html.match(/<ul class="bts">([\s\S]*?)<\/ul>/)![1];
const hrefs = [...buttons.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);

describe('Instagram links page', () => {
  it('carries the shared Google tag, Meta Pixel and WhatsApp click conversion', () => {
    expect(html).toContain("gtag('config','AW-17662893947')");
    expect(html).toContain("fbq('init', '1688511512871069')");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
  });

  it('keeps the Instagram origin on every button', () => {
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      if (href.startsWith('https://wa.me/')) {
        expect(decodeURIComponent(href)).toContain('Vim pelo Instagram da pii-zü');
      } else {
        const url = new URL(href, 'https://piizu.com.br');
        expect(url.searchParams.get('utm_source')).toBe('instagram');
        const target = `public${url.pathname}index.html`;
        expect(existsSync(target), target).toBe(true);
        if (url.hash) expect(readFileSync(target, 'utf8')).toContain(`id="${url.hash.slice(1)}"`);
      }
    }
  });

  it('shows the same prices as the page each button opens', () => {
    const cards = [...buttons.matchAll(/href="(\/[^"?]+)[^"#]*#([\w-]+)"[\s\S]*?<\/li>/g)]
      .filter(([card]) => card.includes('R$'));
    expect(cards.length).toBe(4);
    for (const [card, path, id] of cards) {
      const price = card.match(/R\$&nbsp;[\d.,]+/)![0].replace('&nbsp;', ' ');
      const section = readFileSync(`public${path}index.html`, 'utf8').split(`id="${id}"`)[1].split('</section>')[0].replaceAll('&nbsp;', ' ');
      const prices = section.match(/R\$ [\d.,]*\d/g);
      expect(prices, `${id}: ${price}`).toContain(price);
    }
  });

  it('has one button per product line with a live page', () => {
    const paths = hrefs.filter((h) => h.startsWith('/')).map((h) => h.split('?')[0]);
    for (const path of ['/piizu/', '/grama-sintetica/', '/playkap/', '/piso-vinilico/', '/capa-de-elevador/', '/linha-home/', '/pisos-areas-molhadas/', '/fitas-e-seguranca/', '/carpetes/', '/pisos-emborrachados/', '/rubberkap/', '/estrados-pallets-lixeiras/']) {
      expect(paths, path).toContain(path);
    }
  });

  it('opens and closes the list with a WhatsApp button, each with its own message', () => {
    const wa = hrefs.filter((h) => h.startsWith('https://wa.me/'));
    expect(wa).toHaveLength(2);
    expect(decodeURIComponent(wa[0])).toContain('Olá! Vim pelo Instagram da pii-zü e quero conversar com vocês.');
    expect(decodeURIComponent(wa[1])).toContain('Olá! Vim pelo Instagram da pii-zü e quero um orçamento.');
    expect(hrefs[0]).toBe(wa[0]);
    expect(hrefs.at(-1)).toBe(wa[1]);
  });

  it('hands the WhatsApp catalog origin to every page it opens', () => {
    expect(html).toContain('utm_source=(facebook|whatsapp)');
    for (const href of hrefs.filter((h) => h.startsWith('/'))) {
      const page = readFileSync(`public${href.split('?')[0]}index.html`, 'utf8');
      expect(page, href).toContain("utm_source=whatsapp(&|$)");
      expect(page, href).toContain("'catálogo do WhatsApp'");
    }
  });

  it('only references images that exist', () => {
    for (const [, src] of html.matchAll(/<img src="([^"]+)"/g)) {
      const file = src.startsWith('/') ? `public${src}` : `public/links/${src}`;
      expect(existsSync(file), file).toBe(true);
    }
  });
});
