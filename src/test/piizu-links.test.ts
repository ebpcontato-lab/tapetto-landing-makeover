import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('public/links/index.html', 'utf8');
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

  it('only references images that exist', () => {
    for (const [, src] of html.matchAll(/<img src="([^"]+)"/g)) {
      const file = src.startsWith('/') ? `public${src}` : `public/links/${src}`;
      expect(existsSync(file), file).toBe(true);
    }
  });
});
