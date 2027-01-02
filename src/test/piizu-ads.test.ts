import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync('public/piizu/index.html', 'utf8');

describe('piizu Google Ads tag (AW-17662893947)', () => {
  it('loads the Google tag for the configured account exactly once', () => {
    expect((html.match(/googletagmanager\.com\/gtag\/js\?id=AW-17662893947/g) || []).length).toBe(1);
    expect((html.match(/gtag\('config','AW-17662893947'\)/g) || []).length).toBe(1);
  });

  it('denies ad consent by default in regions that require consent', () => {
    expect(html).toContain("gtag('consent','default'");
    expect(html).toContain("region:['EEA','UK','CH']");
    expect(html).toContain("ad_storage:'denied'");
  });

  it('fires a conversion on form submission and WhatsApp clicks only', () => {
    expect((html.match(/piizuAds\(window\.__PIIZU_ADS\.form, \{transaction_id: submissionId\}\);/g) || []).length).toBe(1);
    expect(html).not.toContain('__PIIZU_ADS.cta');
    expect(html).toContain('function gtag_report_conversion(url)');
    expect(html).toContain("'send_to': 'AW-17662893947/QosPCM6d27sdEPu-qeZB'");
    expect(html).toContain('gtag_report_conversion(); piizuLead();');
    expect(html).toContain('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
  });

  it('shows a regional cookie banner with a privacy policy and reopen link', () => {
    expect(html).toContain('id="cookieBanner"');
    expect(html).toContain('href="privacidade.html"');
    expect(html).toContain('id="ckPrefs"');
    expect(html).toContain('piizu-cookie-consent-v1');
  });

  it('links a privacy policy page naming the data and recipients', () => {
    const policy = readFileSync('public/piizu/privacidade.html', 'utf8');
    expect(policy).toContain('Google Ads');
    expect(policy).toContain('comercial@piizu.com.br');
    expect(policy).not.toMatch(/tapetto/i);
    expect(policy).toContain('Preferências de cookies');
  });

  it('keeps the default WhatsApp message in the HTML and swaps it only for Instagram, WhatsApp catalog and Google visitors', () => {
    const padrao = encodeURIComponent('Olá! Estou vindo da página de tapetes da pii-zü Pisos e tenho interesse em um tapete.').replace('!', '%21');
    expect(html.split(`href="https://wa.me/5521998146495?text=${padrao}"`).length - 1).toBe(4);
    expect((html.match(/if\(DO_INSTAGRAM\)/g) || []).length).toBe(1);
    expect((html.match(/if\(CANAL\)/g) || []).length).toBe(3);
    expect(html).toContain('(gclid|gbraid|wbraid)');
  });
});
