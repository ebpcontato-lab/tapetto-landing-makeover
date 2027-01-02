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

// Same messages as the ads: the WhatsApp assistant recognizes them word for word.
const AD_MESSAGES = [
  'Quero um tapete liso da linha profissional para o meu comércio',
  'Quero a grama sintética do vídeo para o meu espaço',
];

describe('WhatsApp messages say which page the client came from', () => {
  it.each(Object.entries(PAGES))('%s', (folder, origin) => {
    const html = readFileSync(`public/${folder}/index.html`, 'utf8');
    const links = [...html.matchAll(/href="(https:\/\/(?:wa\.me|api\.whatsapp\.com)[^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const text = new URL(link).searchParams.get('text') ?? '';
      if (!AD_MESSAGES.includes(text)) expect(text).toContain(origin);
    }
    expect(html).not.toContain('Quero um orçamento pelo site');
  });

  it('keeps the ad messages untouched', () => {
    expect(readFileSync('public/piizu/index.html', 'utf8')).toContain(encodeURIComponent(AD_MESSAGES[0]));
    expect(readFileSync('public/grama-sintetica/index.html', 'utf8')).toContain(encodeURIComponent(AD_MESSAGES[1]));
  });
});
