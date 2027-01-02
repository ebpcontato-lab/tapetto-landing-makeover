#!/usr/bin/env python3
"""Rodapé padrão das páginas da pii-zü. Mudou um texto ou entrou uma página: editar aqui e rodar
   python3 scripts/rodape.py
Ele troca o <footer> de cada página. O estilo fica em public/piizu/assets/rodape.css (subir VERSAO ao mudar)."""
import pathlib, re, sys

VERSAO = 1
RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'public'
MARCA = '/piizu/assets/img/marca/'
# pasta: (logo, cor do destaque, frase da página, aviso final, nome no rodapé das outras)
PAGINAS = {
    'piizu': ('piizu-pisos-horizontal-vinil-cobre-claro.webp', '#CC4E00', 'Sua marca conversa melhor com a pii-zü Pisos',
              'Fora da promoção, valores sob consulta, conforme medida, material e arte. Algumas imagens são ilustrativas.', 'Tapetes e Capachos personalizados'),
    'grama-sintetica': ('piizu-pisos-horizontal-grama-claro.webp', '#4C9A2A', 'Seja você o vizinho da grama verde',
              'Preços por m² no Pix, no rolo fechado. O vídeo do rolo e as fotos com o aviso “Imagem ilustrativa” são ilustrativos.', 'Grama sintética'),
    'playkap': ('piizu-pisos-horizontal-rosa-colorido-claro.webp', '#8E5BC4', 'Placas modulares com 10 anos de garantia',
              'Fotos de instalações com piso modular Kapazi.', 'Piso modular Playkap'),
    'rubberkap': ('piizu-pisos-horizontal-rubberkap-azul-claro.webp', '#7F95F0', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas dos pisos Kapazi, exceto as marcadas como fotos reais.', 'Piso de borracha Rubberkap'),
    'capa-de-elevador': ('piizu-pisos-horizontal-laranja-claro.svg', '#F07A28', 'A proteção do seu elevador de serviço em nossas mãos',
              'Fotos de capas de elevador Kapazi.', 'Capa de elevador Liftkap'),
    'pisos-areas-molhadas': ('piizu-pisos-horizontal-azul-skap-claro.svg', '#3F86F0', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas.', 'Pisos para áreas molhadas'),
    'piso-vinilico': ('piizu-pisos-horizontal-claro.svg', '#C58F3F', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas dos pisos Kapazi, exceto as marcadas como fotos reais.', 'Piso vinílico'),
    'carpetes': ('piizu-pisos-horizontal-bege-claro.webp', '#CDC2B0', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas, exceto as marcadas como reais.', 'Carpetes Kapazi'),
    'pisos-emborrachados': ('piizu-pisos-horizontal-petroleo-claro.svg', '#3FA3AD', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas, exceto as marcadas como fotos reais.', 'Pisos emborrachados'),
    'linha-home': ('piizu-pisos-horizontal-claro.svg', '#C2476F', 'pii-zü Pisos, cuidando também da sua casa',
              'Imagens ilustrativas do catálogo Kapazi 2026.', 'Linha Home Kapazi'),
    'fitas-e-seguranca': ('piizu-pisos-horizontal-claro.svg', '#FFC20E', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas dos produtos Kapazi.', 'Fitas e segurança'),
    'estrados-pallets-lixeiras': ('piizu-pisos-horizontal-claro.svg', '#A8653A', 'Aqui cuidamos melhor do seu piso',
              'Imagens ilustrativas.', 'Lixeiras, containers, estrados e pallets'),
    'conheca': ('piizu-pisos-horizontal-vinil-cobre-claro.webp', '#CC4E00', 'Aqui cuidamos melhor do seu piso',
              'Algumas imagens são ilustrativas.', 'Conheça a pii-zü Pisos'),
}
SEM_LINK = {'conheca'}  # página de apresentação: as outras ainda não apontam para ela
SEM_KAPAZI = {'estrados-pallets-lixeiras'}  # linha de outro fornecedor: sem logo nem credencial da Kapazi
SELO = ('<svg viewBox="0 0 24 33" aria-hidden="true"><path d="M6.2 17.5 3.6 31.5l3.5-2.1 2.5 3 2.4-12.8zM17.8 17.5l2.6 14-3.5-2.1-2.5 3L12 19.6z" fill="#CC4E00"/>'
        '<circle cx="12" cy="12" r="11.2" fill="#CC4E00"/><circle cx="12" cy="12" r="7.9" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".7"/>'
        '<path d="M8.3 12.3l2.5 2.5 4.9-5.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>')
INSTA = ('<svg class="rdp-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/>'
         '<circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor"/></svg>')

def nw(t): return t.replace('pii-zü Pisos', '<span class="nw">pii-zü Pisos</span>') if 'pii-zü Pisos' in t else t.replace('pii-zü', '<span class="nw">pii-zü</span>')

def rodape(pasta, whats):
    logo, cor, frase, aviso, _ = PAGINAS[pasta]
    kapazi = pasta not in SEM_KAPAZI
    links = [f'<li><a href="/{p}/">{v[4]}</a></li>' for p, v in PAGINAS.items() if p != pasta and p not in SEM_LINK] + (['<li><a href="/catalogo/">Catálogo Kapazi Linha Home</a></li>'] if pasta == 'linha-home' else [])
    marca = f'<img src="{MARCA}{logo}" alt="pii-zü Pisos" width="321" height="100" loading="lazy">'
    if kapazi: marca += f'<img src="{MARCA}kapazi-cooperkap-rj-grafite.png" alt="Kapazi, Cooperkap RJ" width="400" height="186" loading="lazy">'
    selo = f'\n        <p class="rdp-s">{SELO}<span>Distribuidor autorizado e licenciado<br>Indústria Kapazi · Cooperkap RJ</span></p>' if kapazi else ''
    nl = '\n          '
    return f'''<footer class="rdp" style="--rdp:{cor}">
  <!-- gerado por scripts/rodape.py: não editar aqui -->
  <div class="rdp-w">
    <div class="rdp-c">
      <div class="rdp-m">
        <div class="rdp-l">{marca}</div>{selo}
        <p class="rdp-f">{nw(frase)}</p>
        <p class="rdp-f">Soluções para pisos</p>
        <p class="rdp-r">{nw('pii-zü Pisos')}: referência em entregas, bom atendimento, pontualidade e produtos com matéria-prima de excelência{' Kapazi' if kapazi else ''}.</p>
      </div>
        <ul>
          <li><a href="{whats}" target="_blank" rel="noopener">WhatsApp (21) 99814-6495</a></li>
          <li><a href="mailto:comercial@piizu.com.br">comercial@piizu.com.br</a></li>
          <li>{INSTA}<a href="https://www.instagram.com/piizu_pisos/" target="_blank" rel="noopener">Instagram @piizu_pisos</a></li>
          <li><a href="https://maps.app.goo.gl/jkLHsukCuMakfaU7A" target="_blank" rel="noopener">Nosso perfil no Google</a></li>
          <li>Freguesia, Jacarepaguá, Rio de Janeiro</li>
          <li>CNPJ 50.639.581/0001-84</li>
          <li>Entregamos no seu endereço, não temos retirada.</li>
        </ul>
        <ul>
          {nl.join(links)}
        </ul>
    </div>
    <div class="rdp-b">
      <span>© 2026 {nw('pii-zü')}. Todos os direitos reservados. <a href="{'' if pasta == 'piizu' else '/piizu/'}privacidade.html">Política de privacidade</a> · <a href="#" id="ckPrefs">Preferências de cookies</a></span>
      <span>{aviso}</span>
    </div>
  </div>
</footer>'''

def main():
    for pasta in PAGINAS:
        arq = RAIZ / pasta / 'index.html'
        s = arq.read_text(encoding='utf-8')
        m = list(re.finditer(r'<footer.*?</footer>', s, re.S))
        if len(m) != 1: sys.exit(f'{pasta}: esperava 1 rodapé, achei {len(m)}')
        whats = re.search(r'href="(https://wa\.me/[^"]+)"', m[0].group(0)).group(1)  # a mensagem de cada página não muda
        s = s[:m[0].start()] + rodape(pasta, whats) + s[m[0].end():]
        s = re.sub(r'<link rel="stylesheet" href="/piizu/assets/rodape\.css[^>]*>\n', '', s)
        i = s.index('</head>')
        s = s[:i] + f'<link rel="stylesheet" href="/piizu/assets/rodape.css?v={VERSAO}">\n' + s[i:]
        arq.write_text(s, encoding='utf-8')
        print('ok', pasta)

if __name__ == '__main__': main()
