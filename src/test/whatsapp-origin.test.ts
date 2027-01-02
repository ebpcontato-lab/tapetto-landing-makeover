import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const PAGES: Record<string, string> = {
  piizu: 'página de tapetes',
  'grama-sintetica': 'página de grama sintética',
  playkap: 'página do Playkap',
  'capa-de-elevador': 'página da capa de elevador Liftkap',
  'pisos-areas-molhadas': 'página de pisos de área molhada',
  'piso-vinilico': 'página de piso vinílico',
  'estrados-pallets-lixeiras': 'página de estrados, pallets e lixeiras',
  'linha-home': 'página da Linha Home',
  'pisos-emborrachados': 'página de pisos emborrachados',
  rubberkap: 'página do Rubberkap',
  carpetes: 'página de carpetes',
  'fitas-e-seguranca': 'página de fitas e segurança',
  conheca: 'página de apresentação',
  catalogo: 'Catálogo Linha Home',
  site: 'página principal',
  condominios: 'página de condomínios',
  'site/areas-molhadas': 'página de áreas molhadas',
};

// Same sentence as the ads, after the page name: the WhatsApp assistant recognizes it word for word.
const AD_MESSAGES = [
  'Quero um tapete liso da linha profissional para o meu comércio',
  'Quero a grama sintética do vídeo para o meu espaço',
];

const CHANNEL_PAGES = Object.keys(PAGES).filter((folder) => !['conheca', 'catalogo', 'site', 'condominios', 'site/areas-molhadas'].includes(folder));

function linkTexts(folder: string) {
  const html = readFileSync(`public/${folder}/index.html`, 'utf8');
  return [...html.matchAll(/href="(https:\/\/(?:wa\.me|api\.whatsapp\.com)[^"]*)"/g)]
    .map((m) => new URL(m[1].replace(/&amp;/g, '&')).searchParams.get('text'));
}

describe('WhatsApp messages say which page the client came from', () => {
  it.each(Object.entries(PAGES))('%s', (folder, origin) => {
    const html = readFileSync(`public/${folder}/index.html`, 'utf8');
    const links = [...html.matchAll(/href="(https:\/\/(?:wa\.me|api\.whatsapp\.com)[^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const text = new URL(link).searchParams.get('text') ?? '';
      expect(text).toContain(origin);
    }
    expect(html).not.toContain('Quero um orçamento pelo site');
  });

  it('keeps the ad sentence untouched after the page name', () => {
    expect(linkTexts('piizu')).toContain(`Olá! Estou vindo da página de tapetes da pii-zü Pisos. ${AD_MESSAGES[0]}`);
    expect(linkTexts('grama-sintetica')).toContain(`Olá! Estou vindo da página de grama sintética da pii-zü Pisos. ${AD_MESSAGES[1]}`);
  });

  it.each(['gclid=x', 'gbraid=x', 'canal=google', 'utm_source=instagram&gclid=x'])('recognizes Google visitors on every page: ?%s', (query) => {
    const location = { search: `?${query}` };
    for (const folder of CHANNEL_PAGES) {
      const html = readFileSync(`public/${folder}/index.html`, 'utf8');
      const code = html.match(/var DO_INSTAGRAM = .*\n(?:\/\*.*\*\/\n)?var CANAL = .*/)![0];
      expect(new Function('location', `${code}; return CANAL;`)(location), folder).toBe('Google');
      expect(new Function('location', `${code}; return CANAL;`)({ search: '' }), folder).toBe('');
      expect(new Function('location', `${code}; return CANAL;`)({ search: '?utm_source=instagram' }), folder).toBe('Instagram');
    }
  });
});
