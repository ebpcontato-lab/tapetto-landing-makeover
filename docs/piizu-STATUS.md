# pii-zü — registro único das conversas (Fotos × Landing page)

Toda conversa que mexer no site ou nas fotos da pii-zü segue estas regras:

1. **Antes de começar:** `git pull` no `main` e ler este arquivo.
2. **Depois de cada mudança:** commit + push na hora (nada fica parado só na máquina).
3. **Registrar aqui** o que foi feito e o que ficou pendente, com data.
4. Fotos: a conversa **Fotos** trata e organiza; a conversa **Landing page** decide onde cada foto entra. Nenhuma das duas troca foto do site sem registrar aqui.
5. Pacote estático (ZIP): sempre gerado a partir do `main` atualizado, com o próximo número (c6, c7…).

## Situação em 10/11/2026

### Conversa Fotos
- Pasta do Drive "FOTOS SITE PII-ZU": 103 repetidas foram para a lixeira (98 que já estavam no site/biblioteca + 5 repetidas entre si). Ficaram 285.
- 267 fotos da landing page tratadas (luz, contraste, cor, nitidez), mesmos nomes e tamanhos — commit `f5aa142`.
- 49 fotos novas tratadas, formato 4:5 (1080×1350, WebP): `public/piizu/assets/biblioteca/tratadas/piizu-T01…T49.webp`.
- **10/11:** as 49 entraram na Galeria (depois das 12 que já estavam), como `assets/img/galeria/tratada-T01…T49.webp` (864×1080), com números nº 230 a nº 278.
  - Página de escolha (antes/depois): https://claude.ai/artifact/9NDPcrHCCU88h9ed9sz3fR
- Acervo completo numerado A001–A268 (todas tratadas) para o Seu Zecones marcar o que sai: https://claude.ai/artifact/49uVgjAkrPh82AAV8ZK9NK
- **10/11:** foto nº 145 (Birutt@o, `portfolio-124.webp`) retirada do site — tinha a marca de outra empresa ("Alovisi Tapetes") no tapete.
- Pacote estático mais recente: `piizu-site-2026-11-10-c8.zip`.
- **10/11 (noite):** as fotos da pasta "FOTOS SITE PII-ZU" entraram no site. Folha numerada da pasta (nº 1–285): https://claude.ai/artifact/5J2HCTQfv6Nj9Rr6JdmdqT
  - 69 já estavam no site (iguais ou a mesma foto em outro ângulo) e ficaram de fora. Em 2 delas a foto da pasta era mais nítida e substituiu a do site: `tratada-T23.webp` (AMZ Tropical) e `tratada-T29.webp` (Maxi Farma).
  - 194 novas, tratadas no mesmo padrão (4:5, 864×1080, foto inteira com fundo desfocado), em `assets/img/galeria/tratada-F###.webp` (### = número da folha). Números no site: nº 279 a nº 472.
  - 160 Tapetes/Capachos foram para a Galeria e para "Compare os modelos", cada uma no seu material: Vinil Gold 52, Vinil A/T 4, Cleankap 85, Waterkap 7, Duo 6. 6 Capachos com aparência de fibra de coco (folha nº 5, 90, 117, 118, 119, 268) entraram só na Galeria, sem modelo.
  - 34 de outros produtos ficaram guardadas no `<template id="todasFotos">` com o setor certo (piso-piscina 28, capa-elevador 4, piso-rubberkap 2). Não aparecem na página porque hoje ela não tem seção desses produtos.
  - **10/11 (23h):** novo grupo em "Compare os modelos" (mesma dobra): **Áreas Molhadas ou Úmidas — Pisos vazados**, com W-Kap (10 fotos), Acquakap (4), S-Kap (8) e H-Kap (6), item novo na lista de linhas e 4 opções novas no formulário. Espaços da seção apertados no computador para caber na dobra (1536×864 e maiores).
  - Não entraram: 4 fotos HDR de 6–7 MB (folha nº 213–216), grandes demais para o conector do Drive, e 18 fotos com menos de 65 KB (resolução baixa).

## Situação em 11/11/2026

### Conversa Landing page
- **Espaço Cleankap ("Compare os modelos") completado com as fotos da pasta "FOTOS SITE PII-ZU":** as 69 fotos da pasta que já estavam no site (repetidas, ficaram de fora em 10/11) só apareciam na Galeria e nas Soluções, em nenhum modelo. Conferidas uma a uma: **33 são Cleankap** e entraram no Cleankap (de 87 para 120 fotos), sem arquivo novo, usando as fotos que já estavam no site:
  - folha nº 21, 25, 27/121, 31, 38, 43, 46, 47, 60/184, 63, 70, 73, 75, 76, 78, 82, 95, 96, 127, 132, 137, 139, 142, 158, 159, 160, 177, 181, 187, 209, 212, 219, 220 → `tratada-T04, T05, T08, T09, T12, T13, T14, T17, T21, T22, T24, T25, T26, T28, T30, T31, T34, T35, T37, T38, T39, T42, T43, T48, T49` e `portfolio-002, 007, 010, 025, 070, 113, 120, 161`.
  - Ficaram fora do Cleankap as repetidas de vinil (nº 6, 18, 26, 40, 41, 52, 57, 64, 66, 67, 74, 88, 110, 134, 135, 145, 164, 173, 196, 197, 199, 200, 207), fibra de coco (257, 261), capa de elevador (192, 193, 203, 205), piso laminado (2) e 4 com textura duvidosa (9 Share, 143 Garden Center, 172 t:me, 186 CCAA).
- As 22 fotos da pasta sem miniatura (4 HDR de 6–7 MB e 18 com menos de 65 KB) continuam fora do site; não deu para conferir se alguma é Cleankap.

### Conversa Fotos (11/11)
- Fotos **nº 2** (Super Essências, `tapete-super-essencias.webp`) e **nº 3** (Hipermais Bem-Vindo, `tapete-hipermais-bem-vindo.webp`) retiradas do site, de todos os lugares (Galeria, quadro do topo, Soluções e Cleankap), a pedido do Seu Zecones. Arquivos mantidos no repositório.
- **Logo novo "pii-zü PISOS"** (balão laranja + palavra pii-zü PISOS) aplicado no site: topo, rodapé, ícone da aba (favicon), ícone do celular e imagem de compartilhamento (WhatsApp/Facebook). Arquivos em `assets/img/marca/piizu-pisos-*.svg` e `piizu-balao-laranja.svg`; cópias em PNG em `assets/biblioteca/logos/`. Os logos antigos (`piizu-grafite-prata-cobre.svg`, `piizu-horizontal-*`) não são mais usados na página. **Daqui pra frente, usar só o logo novo.**
- **Topo (11/11):** texto "Nosso grande diferencial Além de ser KAPAZI? … Distribuidor Autorizado Ind. Kapazi RJ." foi para **baixo da foto** do topo; o botão "Quero uma solução assim!" ficou logo abaixo de "Seu Personalizado produzido nas linhas Superiores…". Foto do topo um pouco menor no computador para tudo caber na primeira tela.
- **Topo reorganizado (11/11, padrão landing page):** título → "Nosso diferencial: direto da Indústria Kapazi, você recebe exatamente o que comprou." + 2 itens (✔ só linhas superiores Gold e A/T; ✖ não usamos Vinil Silver: custa menos, mas dura bem menos) → botão "Quero uma solução assim!" → estrelas Kapazi + "Pode confiar: aqui é pii-zü Pisos, Distribuidor Autorizado Ind. Kapazi RJ." O texto que estava embaixo da foto saiu (foi resumido nesses itens); foto do topo voltou ao tamanho normal. Aviso de cookies menor no celular.

- **Exclusão do acervo (11/11, noite):** Seu Zecones marcou na página do acervo A001–A268 as fotos 6, 23, 24, 28, 31, 35, 38, 40, 65, 128, 151, 167, 170, 171. Foram para a lixeira do Drive e saíram do site (Galeria, Compare, quadro do topo). Correspondência: A006=folha 6 (T01), A023=folha 27 (T07), A024=folha 28 (F028), A028=folha 32 (F032), A031=folha 35 (F035), A035=folha 39 (F039), A038=folha 42 (F042), A040=folha 44 (F044), A065=folha 70 (T21), A128=folha 135 (T33), A151=folha 159 (T38), A167=folha 176 (F176), A170=folha 180 (F180), A171=folha 181 (T42). **Atenção:** a página do acervo (A001–A268, https://claude.ai/artifact/49uVgjAkrPh82AAV8ZK9NK) e a folha numerada (1–285, https://claude.ai/artifact/5J2HCTQfv6Nj9Rr6JdmdqT) têm numerações diferentes — A-número ≠ número da folha ≠ nº no site.

- **12/11:** "a mais bem aprovada" → "a mais bem **avaliada** no ReclameAqui e no Google". Quadro de fotos do topo no maior tamanho possível: setas agora ficam **por cima da foto**; no computador a coluna da foto ficou mais larga e a foto ocupa a altura da primeira tela (1366×768: 437→649 px de altura); no celular a foto ocupa a largura toda (342×428 em 390 px).

- **12/11 — LANDING ENXUTA PARA TRÁFEGO PAGO** (pedido do Seu Zecones). Antes, a versão completa e todo o conteúdo foram guardados como **"projeto site pii-zü"**: `modelos/projeto-site-piizu/` (index.html + CONTEUDO.md com todos os textos e lista de fotos) e branch `projeto-site-piizu`. O que mudou na página:
  - menu do topo escondido (só logo, Kapazi, selo e botão Orçamento);
  - faixa de autoridade virou 3 números curtos (48+ anos · Nº 1 da América Latina · Com a sua marca);
  - "Nossas Soluções" virou "Escolha pelo tipo de entrada" com 2 opções + "Na dúvida? A gente indica"; **Áreas Molhadas saiu** de Compare os modelos (fica para página própria);
  - seção "Soluções orientadas e guiadas" escondida (`#projetos hidden`, o HTML ficou para o script);
  - Galeria com as **20** melhores fotos (antes 199); números das fotos **desligados** (`FOTO_NUM=false`);
  - Dúvidas: 5 curtas (logo, escorrega, limpeza, prazo, preço);
  - Orçamento: "Como funciona" em 3 passos; formulário com Nome, WhatsApp, Para onde é e Mensagem (opcional). Linha, Bairro e Quando precisa continuam no HTML, escondidos, para não quebrar o envio; a mensagem do WhatsApp agora leva "Para onde é" e não leva mais a "Solução" da seção escondida;
  - sem numeração "01 / 02 /…"; título e descrição do Google/WhatsApp agora falam de **Tapetes e Capachos** (sem grama/piscina). Regra: manter sempre **"Tapete e Capacho"** nos textos (Capacho é muito buscado).
  - Página: ~1.200 → ~470 palavras.

- **12/11 (noite):** diferencial do topo reescrito: "Nosso diferencial: linhas Alto Padrão e Premium, direto da Indústria Kapazi. Aqui seu Tapete ou Capacho dura muito mais." ✔ Produzimos só em Vinil Gold (médio tráfego) e Vinil A/T (alto tráfego). ✖ Muitos fornecedores usam o Vinil Silver: custa menos, mas dura bem menos.

- **13/11 — fotos reduzidas (conversa Landing page):** completada a redução da landing enxuta.
  - Quadro do topo: de 165 para as **mesmas 20 fotos da Galeria** (lê `#galTr`, não mais o `<template>`).
  - "Ver fotos" de Compare os modelos, conferido foto a foto pelo material: **Vinil Gold 12** (de 47), **Vinil A/T 6**, **Cleankap 12** (de 110), **Waterkap 3** (de 7), **Duo 6** (de 8).
  - Correções de material: F130 (Cleankap) saiu do Waterkap; F178 (quadriculado = Waterkap) saiu do Duo e foi para o Waterkap; F037 (listrado), F053 (placa de borracha) e F163 (trançado marrom) saíram do Waterkap por não serem claramente Waterkap; F217 (arte de catálogo com texto) saiu do Cleankap; F228 (estampado liso) e F222 (imagem de computador) fora do Vinil Gold.
  - Os arquivos e o `<template id="todasFotos">` continuam no projeto.

- **13/11 (tarde) — conversa Landing page, a pedido do Seu Zecones:**
  - Bordas: Flex = "Todos os modelos, exceto fibra de coco", com novo texto (supermercados, farmácias, idosos, carrinhos, alto tráfego); Rebaixada = "borda de 3 cm… Médio e Alto tráfego"; Unik = "Para varandas e entradas" (sem sacadas; Cleankap não tem mais Unik); nota: todos os Tapetes e Capachos têm costado antiderrapante. Fotos das bordas com **lupa** (abrem ampliadas).
  - **Pendente:** fotos do **catálogo** Kapazi de cada borda ao lado da foto real — os PDFs de bordas não estão no repositório.
  - Dúvida nova 07 "Quais tipos de borda?" (Quanto custa passou a 08).
  - "Dupla Função" no estilo do "Linha Vinil" + frase: Dupla Função (Cleankap, Waterkap, Duo) tem vida útil muito maior que o vinil.
  - Topo: "… (alto tráfego). Tapetes produzidos com matéria-prima virgem."
  - Como funciona, passo 3: "Todo processo de produção é feito na Indústria Kapazi e entregamos pronto para uso."
  - **Selo sempre com o texto "Distribuidor autorizado Indústria Kapazi"** (topo, rodapé e orçamento); no celular o selo + texto fica numa faixa abaixo dos logos no topo. Faixa com os 3 logos (pii-zü cobre, Kapazi Cooperkap, selo) também na seção de orçamento.

- **13/11 (noite) — tag do Google Ads em todas as páginas:** /site, /site/areas-molhadas, /condominios, /grama-sintetica e /piizu/privacidade.html estavam sem a tag do Google (AW-17662893947) e sem o Pixel da Meta — o Google Ads acusou "site sem tag". Agora todas têm o mesmo bloco do /piizu; nas que têm WhatsApp/formulário, a conversão Contato e o Lead disparam no clique do WhatsApp e no botão do formulário. **Regra: toda página nova leva esse bloco** (ver AGENTS.md).

- **13/11 (noite) — Google (busca):** criado `public/sitemap.xml` (landing /piizu/index.html e privacidade) e `Sitemap:` no robots.txt; redirecionamento de piizu.com.br/ para a landing passou a ser **301 (permanente)**. As prévias (/site, /condominios, /grama-sintetica, /site/areas-molhadas) seguem com noindex — ao publicar de verdade, tirar o noindex e incluir no sitemap. Pendente com o Seu Zecones: verificar o domínio no Google Search Console e enviar o sitemap.

### Pendências
- [ ] Seu Zecones enviar a lista de fotos do acervo para excluir (lixeira do Drive).
- [ ] Desligar os números nas fotos (`FOTO_NUM=false`) quando terminar a escolha.
- [ ] Pergunta frequente sobre bordas, quando chegar o arquivo de bordas.

## Projeto site completo pii-zü (iniciado 12/11/2026)
- Modelo no canvas Design: https://claude.ai/artifact/DiFCmM9AwmEGNU53XqBoeY ("projeto site pii-zü — modelo")
- 3 telas: Home (6 categorias: Tapetes e Capachos, Grama Sintética, Carpetes, Piso Vinílico, Áreas Molhadas, Quadras Poliesportivas), Landing Grama Sintética (tráfego pago, sem menu) e modelo de página de categoria (Áreas Molhadas).
- Visual: mesmo da landing (grafite #202328, cobre, laranja #BF561C, Fraunces + Inter, logo "pii-zü PISOS").
- Faltando: fotos de carpete, mais fotos reais de grama e piso vinílico; textos S-Kap/H-Kap (fichas técnicas); grama 20 mm x 30 mm (uso indicado); se a pii-zü instala a grama.
- 12/11: incluída a Capa de Elevador Liftkap (7ª categoria) e a seção "Para condomínios residenciais" na Home — condomínios residenciais são público foco do site.
- 13/11: criada a Landing Condomínios (síndicos e administradoras, tráfego pago, sem menu): kit completo por área, destaque Liftkap, por que a pii-zü, como funciona, dúvidas e formulário com checklist de itens. Home linka para ela.
- 13/11 — regras comerciais confirmadas pelo Seu Zecones (usar em todo o site):
  - Visita técnica com especialista, sem custo.
  - Emitimos nota fiscal.
  - Pagamento à vista com desconto de 5% a 7%.
  - Prazo: itens personalizados (medidas + logotipo) até 15 dias úteis; demais (grama, pisos para área molhada/úmida, laminados Bus/Liso/Moeda/Colmeia, fitas antiderrapantes e de demarcação etc.) até 5 dias úteis.
  - Grama Sintética: a pii-zü faz a instalação. Alturas: 12 mm decorativa; 20 e 30 mm recreativa (jardim, quintal, entorno de piscina); 50 mm campo de futebol profissional e esportes.
  - Áreas molhadas (W-Kap, Acquakap, S-Kap, H-Kap): entorno de piscinas, saunas, vestiários de academias e clubes, banheiros infantis de escolas e creches, indústrias. Textos S-Kap/H-Kap tirados das fichas técnicas.
  - Próximo: Seu Zecones vai montar um NOVO ACERVO com as melhores fotos (inclusive carpete) e pedir para atualizar todos os projetos com ele. Hoje não há nenhuma foto de carpete no repo nem no Drive.
- A landing de Tapetes e Capachos atual segue como está; o site novo não mexe nela.

- 13/11 — Fichas técnicas Kapazi lidas (pastas do Drive enviadas pelo Seu Zecones) e resumidas em `modelos/projeto-site-piizu/FICHAS-TECNICAS.md`. Usar esse arquivo como fonte dos textos técnicos de todos os projetos. Já aplicado no modelo do site (Áreas Molhadas, Grama, Home, Condomínios). Atenção: W-Kap é rolo de 1,20 x 10 m (4 mm) e Acquakap é o modular 30 x 30 cm. Ficha do Laminado Colmeia não veio.
- 13/11 — Regra do Seu Zecones: no site, só o essencial de cada ficha (o que é + onde usar, 1 linha). Nada de medidas, cores, rolos ou garantia nos cards. O FICHAS-TECNICAS.md fica como consulta interna.
- 13/11 — Correções do Seu Zecones: W-Kap é só em placas modulares (todas as cores), não rolo. Laminado Colmeia: sem ficha, mesma composição, rolo nas mesmas dimensões. Vinil Silver/Light/Pintado/Vulcanizado: fora dos personalizados, mas citar no site como venda por rolo. Wind Banner saiu de linha.
- 13/11 (conversa Landing) — Landing: novas dúvidas 04 "Tem garantia?" (até 12 meses; Gold em tráfego médio, A/T em alto tráfego) e 05 "Serve para piscina e área molhada?" (piscinas, saunas, vestiários, banheiros, lavanderias — W-Kap e S-Kap); Cleankap ganhou "fica rente ao chão e não enrosca na porta". Dúvidas agora são 7. ZIP c17.
- 13/11 — Páginas novas no ar como PRÉVIA (noindex, sem tags de anúncio, formulário abre o WhatsApp): piizu.com.br/site/ (Home), /site/areas-molhadas/, /grama-sintetica/ e /condominios/. Arquivos em public/site, public/grama-sintetica, public/condominios; imagens em public/novas/img. A raiz piizu.com.br continua na landing de Tapetes e Capachos (anúncios). Canvas de design segue como referência.
- 13/11 — REGRA do Seu Zecones para o NOVO ACERVO de fotos (Drive): usar SÓ no site e nas landings novas (Grama, Condomínios, Áreas Molhadas etc.), escolhendo as de melhor qualidade. NÃO colocar na landing de Tapetes e Capachos (/piizu): para ela, ele vai escolher as fotos uma a uma.
- 13/11 — "Matéria-prima virgem" adicionado (Vinil Gold e A/T): landing /piizu (hero, mesma linha, dobra conferida), /site e /condominios, e canvas. Fonte da Kapazi pendente (Seu Zecones vai pedir). Tapete Urban retirado do portfólio. ZIP c18.

## 13/11/2026 — Landing Tapetes e Capachos enriquecida (c19)
- Novo bloco aberto "Escolha a borda" (#bordas) em #materiais: Flex (Vinil Gold, Vinil A/T obrigatória, Cleankap, Duo), Rebaixada (Vinil Gold), Unik (Cleankap, Duo), Sem borda (Vinil Gold, Cleankap, Duo). Vulcanizada fora (Vinil Vulcanizado não é usado em personalizados).
- Foto aérea da fábrica Kapazi (assets/img/fabrica-kapazi.webp) na faixa #autoridade; também no site (/site e /condominios, /novas/img/fabrica-kapazi.webp).
- Novas fotos no "Compare os modelos": Vinil Gold (Unique Residence, redondo), Cleankap (Upper, Royal, Prospère, Pesca&Cia, Bom Tom), Duo (entrada). 4 delas também na galeria.
- Dobra conferida (desktop e celular), sem erro de JS. ZIP piizu-site-2026-11-13-c19.zip.
- Correção do Seu Zecones (13/11): Borda Unik somente no Tapete Duo (foto trocada para o Duo). Borda Vulcanizada entra para Vinil Gold e Vinil A/T (foto: vinil açougue supermercado). Flex sem a nota "obrigatória". Grade de bordas agora com 5 cards (3+2 no computador, 2 por linha no celular). ZIP c20.
- Correção 2 (13/11, 12h24): Rebaixada e Vulcanizada = todos os Vinil, exceto Silver. Flex = Vinil, Cleankap, Duo e Waterkap Elite. Nova borda Pintada = Vinil e Cleankap. Nota: no Vinil e no Cleankap dá para combinar duas bordas no mesmo Tapete ou Capacho. Waterkap no Compare ganhou "Nova linha Waterkap Elite, mais encorpada, com borda Flex". 6 cards (3x2). ZIP c21.
- Correção 3 (13/11, 12h29): Sem borda disponível em todos os modelos (não é o indicado, fica a critério do cliente). ZIP c22.

## 13/11/2026 13h20 — c24
- Waterkap, Waterkap Elite e Duo em negrito cobre (igual Vinil e Cleankap) na linha "Retém a sujeira e a água".
- Novo quadro "Waterkap Elite" (tag Novo) no Compare, com 4 fotos (Drive WATERKAP, arquivos 190284/288/291/293-1600-auto: preto, grafite, marrom, hall). Dupla Função agora "4 opções".
- Fotos com ênfase na borda Flex (Drive "Cleankap com borda flex"): CDL Paverama (azul), SIR, D'Rosi, A4 Promaq, Catedral — no Cleankap do Compare e na galeria; card Flex do catálogo de bordas com a borda azul da CDL.
- Vulcanizada com o texto do PDF "Bordas - Vinil" (vinil recortado e preenchido com outra cor, como quebra-cabeça).
- Quadros de fotos (Ver fotos e galeria) mostram a pontinha da próxima foto também no computador.
- PDFs "Bordas - Vinil/Cleankap/Duo" (12 MB) não baixam pelo conector (limite 10 MB): fotos de Rebaixada/Vulcanizada/Pintada pendentes.

## 13/11/2026 13h40 — c25
- Fotos ruins de borda Flex (CDL, SIR, D'Rosi, A4, Catedral) retiradas. Cards de borda agora com Tapete inteiro: Flex = Ralpha Posto (vinil, flex cinza), Rebaixada = Almeida (vinil azul), Pintada = Influ Church (borda dourada), Unik = Duo cinza no piso. Fontes: Drive pasta Vinil (16c5s…) e Duo (1d8pS…).
- Compare: Vinil Gold + Automar e Cléo Modas; Cleankap + Satélite (flex), Morana, Rio da Vida; Duo + ambientado, provador, elevador. Tudo com Tapete inteiro, sem corte.
- Waterkap Elite: texto pela Tabela 08/10 (o mais robusto da linha; mais denso, pesado e resistente; preto, grafite e marrom; borda Flex). Fotos do Elite ainda a confirmar (vieram da pasta WATERKAP, 190xxx-1600-auto).
- Computador: sem pontinha da próxima foto, setas menores (30px). Celular: primeiro quadro (topo) agora mostra a pontinha da próxima foto e passa com toque nela.
- 13h49: Borda do açougue = Rebaixada (card Rebaixada usa a foto do açougue). Vulcanizada sem foto até receber prints dos PDFs Bordas (12 MB, conector limita 10 MB; navegador do app não pôde ser ligado nesta conversa). ZIP c26.

## 13/11/2026 — Galeria: +98 fotos fortes da pasta "FOTOS SITE PII-ZU"
- Adicionadas 98 fotos tratada-F (tapetes cheios, coloridos, com logo/fachada) ao #galTr, depois das 27 fotos de destaque. Galeria/quadro do topo agora com 141 fotos.
- Ficaram de fora só closes de textura, amostras, capachos de catálogo genéricos e fotos fracas.
- 13/11 (2): removidas de todo o site (galeria + abas de materiais) as 12 fotos que o cliente mandou excluir (2,3,7,8,9,11,13,17,19,25,26,27 da folha de 28) e a cópia F233 do Home Sweet Home. Frase "Nossos Tapetes e Capachos personalizados no Rio de Janeiro e por todo Brasil" subiu para baixo do quadro do topo; seção #galeria escondida (fica só no DOM como fonte do quadro); link do menu aponta para #fotos.
- 13/11 (3): Compare os modelos ganhou "Capachos de Fibra de Coco" (6 fotos) e "Outras soluções" (Capa Liftkap 7 fotos; Pisos para Playground e Áreas Kids 12 fotos), com opções no formulário. Números nas fotos LIGADOS de novo (FOTO_NUM=true) até o cliente definir as fotos; fotos sem número receberam nº 473–504. Foto 10 excluída (confirmado). Foto 170 (portfolio-158) não aparece no site hoje. Pendente: as 4 fotos pesadas da pasta (nº 213–216) — cliente vai mandar depois.
- 13/11 (4): DECISÃO DO CLIENTE — a landing piizu.com.br fica só para Tapetes e Capachos (Vinil Gold, Vinil A/T, Cleankap, Duo, Waterkap clássico, Waterkap Elite e Fibra de Coco). Saíram "Outras soluções" (Liftkap e playground) e as opções de áreas molhadas, Liftkap e playground do formulário; entrou a opção Waterkap Elite no formulário. Pisos para áreas molhadas, Playkap, Liftkap e gramas vão para as próximas páginas.
- 13/11 (5): dúvida 05 trocada — sai "piscina e área molhada" (W-Kap/S-Kap); entra "E em dia de chuva, com o piso molhado?" destacando os Dupla Função (Cleankap, Waterkap, Waterkap Elite, Duo).
- 13/11 (6): 25 fotos tiradas do quadro do topo pela posição no contador (9,16,32,46,60,61,65,68,75,76,77,80,81,86,89,90,91,99,105,107,108,117,120,122,135 de 138) → 113 fotos. Quadro: toque/clique abre a foto ampliada com zoom (toque amplia, pinça com dois dedos, arrastar); selo "nº" escondido no quadro (o número é o do contador). Frase do quadro em faixa laranja, negrito, maior. Botão "Voltar ao topo" só aparece depois do quadro.
- 13/11 (7): slogan "pii-zü Pisos cuidando melhor do seu piso" (2ª dobra e rodapé); "Soluções para Pisos" → "pii-zü Pisos" no prazo de entrega e na mensagem de confirmação.
- 13/11 (8): quadro -2 fotos (posições 39 e 57: tratada-F217 Cleankap várias cores, tratada-F109 Canaã Automóveis) → 111.
- 13/11 (9): bloco "Monte o seu Tapete ou Capacho" (1 cor · 2 borda · 3 logo e medidas → orçamento em minutos). Cores por linha: Cleankap 26 cores recortadas das cartelas Kapazi (Drive "Cores do cleankap", 2024) em assets/img/cores/; Vinil A/T 5 cores (ficha técnica); Vinil Gold sob consulta (ficha); Waterkap cartela (foto F015); Elite preto/grafite/marrom; Duo preto/cinza; Coco natural. Bordas agora selecionáveis; resumo preenche Linha e Detalhes do formulário.
- 13/11 (10): slogan → "pii-zü Pisos: cuidamos melhor do seu piso".
- 13/11 (11): cliente mandou 20 imagens. Aplicado na landing: cartela Vinil (27 cores, recortes reais) no Vinil Gold e texturas reais no Vinil A/T; Branco no Cleankap (27 cores); foto das amostras na aba Waterkap Elite + 2 fotos de amostras Elite em Compare os modelos; passadeira Waterkap grafite em Compare os modelos. Vinílicos, Liftkap e demais itens guardados em modelos/projeto-site-piizu/acervo-2026-11-13/ para o site completo.
- 13/11 (12): PDF "Bordas - Duo" (Flex, Unik, Sem borda) conferido; texto da Unik ajustado ao PDF. Vulcanizada continua sem foto (está no PDF "Bordas - Vinil").
- 13/11 (13): foto da borda Vulcanizada tirada do PDF "Bordas - Vinil" (cliente mandou pelo chat) — catálogo de bordas completo, todas com foto.
- 13/11 (14): Tapete Duo na cartela = modelo único cinza listrado (tom varia), sem logo. Pendentes do cliente: 4 fotos pesadas (213–216), confirmar Cleankap Salmão/Púrpura, foto do Duo que vai mandar; rodapé "Soluções para Pisos" mantido.
- 13/11 (15): 7 imagens do Tapete Antifadiga guardadas no acervo do site completo (não entram na landing de Tapetes e Capachos, que ficou só com as 7 linhas definidas).
- 13/11 (16): bloco "Tapete Antifadiga Kapazi" em #materiais (depois do Monte o seu Tapete): texto, ficha técnica (ET1CAD012), 7 fotos com zoom e botão de orçamento; opção "Tapete Antifadiga" no formulário. Fotos em assets/img/antifadiga/.
- 13/11 (17): Reels Conectado (vídeo 65 s) guardado no acervo do site completo, aguardando decisão de entrar na landing.
- 14/11: Antifadiga virou aba em "Compare os modelos" (7 fotos no quadro de fotos, como as outras linhas); no bloco do Antifadiga as fotos soltas saíram e entrou o botão "Ver fotos do Antifadiga (7)", que abre o quadro com zoom.
- 14/11 (2) página mais leve: cartela de cores, bordas e Antifadiga (ficha+fotos) viraram blocos recolhidos que abrem ao tocar; faixa "Monte o seu Tapete" virou 1 frase; dúvidas de 8 para 6 (saíram "Quais tipos de borda?" e "Como eu limpo?"); texto "Produzimos somente nas linhas Vinil Gold e A/T… Vinil Silver" saiu do topo e foi para "Escolha pelo tipo de entrada" como nota "Por que só Vinil Gold e Vinil A/T?". Quadro do topo (111 fotos) fica para o cliente escolher amanhã pelos números.
- 14/11 (3): frase "Pode confiar, somos Distribuidor Autorizado Ind. Kapazi - RJ." saiu do topo e foi para a 2ª dobra, logo abaixo do slogan "pii-zü Pisos: cuidamos melhor do seu piso", com selo de verificado.
- 14/11 (4): "Escolha pelo tipo de entrada": parágrafo longo + lista de 3 itens (repetiam os cartões de Compare os modelos) viraram 1 frase; "fica rente ao chão e não enrosca na porta" foi para o cartão do Cleankap (com "27 cores" no lugar de "Mais de 16 cores"). Título da seção mantido.
- 14/11 (5): "Distribuidor autorizado Indústria Kapazi" no cabeçalho mais forte (negrito, cor escura, letra maior) e medalha maior; na frase "Pode confiar" a medalha agora é a completa (com as fitas), igual à do cabeçalho.
- 14/11 (6): topo no celular enxuto — sai a pílula "Rio de Janeiro ✈ todo o Brasil" (a faixa laranja do quadro já diz), título 24px, textos e botão mais compactos; a foto do quadro já aparece na 1ª tela (iPhone 13: começa em 414 de 664 px). Computador sem mudança.
- 14/11 (7): formulário ganhou o aviso "📎 Tem logo ou fotos?" (mandar logo, foto da fachada ou modelo de Tapete pelo WhatsApp que abre ao enviar); a mensagem do WhatsApp termina com "Vou mandar aqui o logo e/ou fotos da entrada."; a confirmação pede o envio do logo e das fotos. Sem campo de anexo no formulário (decisão do cliente).
- 14/11 (8): estrelas do topo: "Kapazi, mais bem avaliada no ReclameAqui e Google." — no celular fica numa linha só ao lado das estrelas (fonte se ajusta à largura da tela).
- 14/11 (9): Tapete Conectado (corporativo) na LP: aba "Tapete Conectado (corporativo)" em Compare os modelos (10 fotos), bloco recolhido com texto/ficha (cores, instalação, sob medida) + "Ver fotos (11)" e botão de orçamento; 5 cores na cartela (recortes do folder); opção no formulário. Fotos em assets/img/conectado/.
- 14/11 (10): ficha técnica Conectado (ET1CAD012:002, 25/10/2024) aplicada: material, 14 mm, 6 cores (Cinza Cristal, Cinza Ônix, Preto, Azul, Vermelho, Marrom), sobre piso ou embutido, garantia 2 anos, piso nivelado e limpeza. Cinza Ônix sem amostra de foto (cor aproximada).
- 14/11 (11): frase de "Escolha pelo tipo de entrada" → "Sujeira de sólidos (Linha Vinil) ou sujeira e água (Dupla Função, que dura bem mais)…".
- 14/11 (12): título dos clientes → "Quem já recepciona os clientes com Tapetes e Capachos pii-zü:" (cliente escreveu "DECEPCIONA", entendido como "recepciona").
- 14/11 (13): título da nota → "Por que só fabricamos no Vinil Gold e Vinil A/T?".
- 14/11 (14): bordas com fotos em close, só a borda (como a Vulcanizada): Flex, Rebaixada e Sem borda tiradas do PDF "Bordas - Vinil"; Unik do PDF "Bordas - Duo". Cards maiores (3 colunas no computador, foto quadrada no celular). Pintada continua com foto do tapete inteiro: falta o PDF "Bordas - Cleankap" pelo chat.
- 14/11 (15): texto da borda Rebaixada atualizado pelo cliente (aprox. 3 cm, evita tropeços, aumenta a vida útil).
- 14/11 (16): texto da borda Flex termina em "carrinhos de compras e Médio / Alto Tráfego de pessoas."
- 14/11 (17): texto da borda Pintada (3 cm, efeito moldura).
- 14/11 (18): textos das bordas Flex, Pintada, Unik ("Somente no modelo Tapete Duo") e Sem borda atualizados pelo cliente.
- 14/11 (19): folder do Conectado com o logo pii-zü no lugar do Cooperkap (regra do cliente: material gráfico com logo Kapazi/Cooperkap → perguntar se inclui ou troca pelo pii-zü).
- 14/11 (20): selo do cabeçalho, orçamento e rodapé → "Distribuidor Autorizado Indústria Kapazi - RJ".
- 14/11 (21): fotos do Conectado em ordem alternada: tapete inteiro em destaque, depois close, e assim por diante (aba e "Ver fotos").
- 14/11 (22): dúvida "Tem garantia?" → até 24 meses direto da Indústria Kapazi, a depender do modelo; modelo tem que combinar com o fluxo (tráfego médio / alto tráfego).
- 14/11 (23): dúvidas trocadas pelas 6 do cliente (material/tempo, escorrega/tropeços, sob medida + visita técnica, logotipo fiel, limpeza, prazo+custo) + "Quantos meses de garantia?" mantida = 7. Aproveitados: Dupla Função na 1, bordas antitropeço na 2, "você aprova a arte" na 4, 15 dias úteis/Rio e Brasil/sem compromisso na 6. Saíram: logotipo (antiga 1), chuva (4), prazo (5), quanto custa (6) — conteúdo absorvido nas novas.
- 14/11 (24): conferidas fichas Dupla Função: Cleankap = superfície 100% poliamida (nylon), base PVC; Waterkap = 70–78% borracha + polipropileno; Duo = fibras de polipropileno, base PVC; Waterkap Elite sem ficha no Drive. Dúvidas 1 e 2 corrigidas (nylon só no Cleankap; base "borracha ou PVC, conforme o modelo").
- 14/11 (25): dúvida 6 "do material e do tipo de borda"; "Pode confiar, somos Distribuidor Autorizado Indústria Kapazi - RJ." (sem abreviar).
- 14/11 (26): excluídas 33 fotos: nº 476, 310, 392, 325, 421, 427 (491 já não estava) e posições 15,28,30,32,33,34,40,44,45,54,55,57,60,66,76,77,80,83,84,85,87,88,89,94,99,105,111 de 111 — do site inteiro (quadro e abas). Quadro agora 83.
- 14/11 (27): quadro reordenado: 19 fotos de tapete vermelho/rosa espalhadas a cada ~4 fotos (posições 1,5,10,14,18,23,27,32,36,40,45,49,53,58,62,67,71,75,80); demais na ordem anterior.
- 14/11 (28): Search Console acusou "Erro de redirecionamento": piizu.com.br/piizu/index.html redireciona para /piizu/ (Cloudflare). Corrigido: canonical, og:url, sitemap e o 301 da raiz agora apontam para https://piizu.com.br/piizu/ (privacidade → /piizu/privacidade). Cliente reenviou sitemap.xml (lido OK) — ficaram 2 sitemaps errados na lista (/piizu/index.html e confirme., /piizu.com.br/sitemap.xml), inofensivos.
- 17/11: criativo de vídeo Meta Ads (30 s) corrigido — título cortado no Feed; versões 9x16 e 4x5 em modelos/criativos-meta-ads.

## 23/12/2026 — Promoção de Verão (aguardando ok do cliente para publicar)
- Faixa abaixo do cabeçalho e seção #promocao depois do topo: 5 medidas com preço, condições e frete grátis. Para encerrar a promoção, apagar a faixa .promo-fx e a seção #promocao.
- "maior fábrica" → "maior fabricante de Tapetes personalizados da América Latina"; prazo de personalizados 15 → 10 dias úteis após layout e sinal; "fabricamos/produzimos" → "trabalhamos/oferecemos".
- /api/public/quotes: sem as variáveis SUPABASE_* no Cloudflare o pedido não era registrado (503); agora usa os valores públicos embutidos na publicação.
- Botão e mensagem do WhatsApp e tags do Google/Meta não mudaram.

## 23/12/2026 — Reestruturação da landing com base no curso (em prévia, aguardando ok do cliente)
- Publicado às 8h37 (hora do Rio): Promoção de Verão. A reestruturação abaixo é uma publicação separada.
- Nova ordem: topo, clientes, promoção, como funciona, autoridade, modelos, dúvidas, orçamento.
- Topo com título sobre o produto e botão direto para o WhatsApp (mesmo link e mesma mensagem do botão verde).
- Medidas da promoção clicáveis: levam ao formulário com a medida anotada na mensagem.
- Fotos dos modelos logo abaixo de "Compare os modelos"; números internos das fotos desligados (FOTO_NUM=false).
- Dúvidas novas: preço/pagamento e frete. Rodapé com CNPJ, bairro e Instagram; Facebook volta depois de 29/12, quando o nome do perfil for corrigido.
- Foto do Hipermais saiu do site a pedido do cliente; Restaurante Barroco e Fort Academia também foram recusadas. A primeira do quadro é a da DentalUni, e a segunda a da T-Car limpa. São as duas finalistas; para inverter, trocar a ordem das duas primeiras em `#galTr` e o `preload`.
- Carrossel do topo reduzido de 82 para 24 fotos, uma por cliente, com as fotos novas do cliente (`cli-*.webp`). As que saíram estão em `docs/piizu-fotos-guardadas.md`; nenhum arquivo foi apagado.
- Fontes em woff2 no próprio site: a fonte dos títulos dava erro 404 no ar.

## 23/12/2026: Página da grama
- `/grama-sintetica/` refeita no padrão visual da página de tapetes: topo com carrossel de 16 fotos, espessuras e preços, onde usar, como funciona, confiança, dúvidas, orçamento e rodapé. Sem `noindex` e no sitemap a partir da publicação.
- Preços: os mesmos do anúncio no ar (Pix, por m², rolo de 50 m²): 12 mm R$ 42,90; 20 mm R$ 56,90; 30 mm R$ 85,90. A de 50 mm (rolo fechado de 120 m²) tem card próprio, a pedido do cliente: fibrilada R$ 76,90 e monofilamento R$ 89,90 (era R$ 90,90 na arte dele de 08/12; mudou em 24/12, a pedido do cliente).
- Credencial padrão, a pedido do cliente (23/12): "Distribuidor autorizado e licenciado, Indústria Kapazi, Cooperkap RJ". Nunca "licenciado Kapazi".
- Saíram do rascunho: "instalação inclusa", "todo o Brasil", "5% a 7%" e as artes de anúncio usadas como foto.
- Botão do WhatsApp com mensagem própria da grama; formulário grava o pedido com a espessura escolhida. Mesmas tags e conversões da página de tapetes, que não mudou.
- Frete da grama (cliente, 23/12): grátis para Rio e Grande Rio a partir de 1 rolo; menos que isso, ou outras regiões, calculado pelo CEP.
- Selos em `img/selos/` (Origem, Licenciado Cooperkap RJ com CNPJ, 12 meses, 5 anos na de 50 mm, Produção Sustentável), todos com a fita do selo de Origem. Slogans para residência distribuídos pela página.
- Faixa abaixo da foto do topo 20% menor e inteira na primeira tela do notebook; "Pode confiar" com 100% de garantia de matéria-prima Kapazi (pedidos do cliente para a página de tapetes, aplicados aqui também).
- Vídeos da Kapazi (cliente, 23/12): o das espessuras 12, 20 e 30 mm fica abaixo dos preços (`video/grama-espessuras*`, cortado aos 54,9 s, antes da tela preta com o Instagram da Kapazi). O segundo, sobre o prejuízo da grama barata, fica antes das dúvidas (`video/grama-qualidade*`, cortado aos 75,6 s, antes da tela do CapCut), com o botão do WhatsApp logo abaixo.
- Quem chega com `?utm_source=instagram` leva mensagem própria no WhatsApp, como na página de tapetes.
- A confirmar com o cliente: preço para menos de 50 m², parcelamento, valores de instalação e data final da campanha.
- 23/12: publicada com o ok do cliente, sem `noindex` e com a página no `sitemap.xml`.

## 23/12/2026: fotos eliminadas saem de "Escolha pelo tipo de entrada"
- Essa parte usa a lista `COMPARA`, separada do carrossel do topo. Saíram dela as fotos que o cliente eliminou nas rodadas; Vinil Gold usa seis fotos aprovadas.
- Fibra de Coco mostra só o texto e o botão de orçamento até chegar uma foto nova.

## 23/12/2026 — Monte o seu Tapete (autoatendimento)
- Os blocos "Escolha a cor", "Escolha a borda" e "Sua escolha" viraram um autoatendimento em tela cheia, um passo por tela (pedido do Seu Zecones, como nos totens de fast food): Tapete, cor, borda, medida, logo ou texto, dados e resumo. Sem pagamento. Arquivos: `assets/montador.js` e `assets/montador.css`; as cores continuam na lista `CORES` do `index.html`.
- Bordas por linha conforme o catálogo; até duas no Vinil e no Cleankap. "Cortesia" só na borda pintada e na rebaixada, só no Vinil Gold. O preço só aparece nas medidas da Promoção de Verão, em Vinil Gold, com logo ou texto e sem outra borda. Um teste confere se os preços são iguais aos da seção `#promocao`.
- O envio é o mesmo do formulário (`window.piizuEnvia`): registra o pedido, conta a mesma conversão e abre o WhatsApp. A mensagem começa com "Olá! Montei o meu Tapete na página de tapetes da pii-zü Pisos e quero um orçamento."
- Logo (JPG, PNG, WEBP ou PDF, até 5 MB) vai para `/api/public/logos`, com nome aleatório, em espaço privado, sem lista e fora dos buscadores; a mensagem leva o link, que abre por 90 dias. **Depende da migração `0004_quote_logos_bucket` no Lovable Cloud.** Até lá, ou se o envio falhar, a mensagem diz "vou anexar aqui na conversa".
- Aviso por e-mail: falta `LOVABLE_API_KEY` no Cloudflare e um domínio de envio verificado (hoje o código aponta para `notify.tapetto.com`, que não foi verificado).
- No topo, "Monte o seu próprio pedido" abre o autoatendimento e "Pedir orçamento no WhatsApp" continua logo abaixo, com a mesma mensagem.

## 23/12/2026: selos, slogans e textos (prévia, aguarda ok do Zeca)
- Quatro selos com a fita do selo de Origem (`public/piizu/assets/img/marca/selo-*.webp`) em "cuidamos melhor do seu piso"; três deles no topo, só em janelas com 860 px ou mais de altura. O de 12 meses leva asterisco (Waterkap Clássico e Antifadiga: 3 meses).
- Slogans oficiais nas seções; "Seu piso em nossas mãos" em faixa própria antes do formulário.
- Faixa da foto do topo menor; foto e faixa cabem inteiras na primeira tela.
- "Como funciona" e "Pode confiar" com os textos pedidos.
- Saem dos modelos as fotos Cibely e Pesca e Cia (sugestão, ele ainda não confirmou).

## 23/12/2026: "Ver medidas e preços" mostra o botão da promoção
- Seção `#promocao` mais compacta: título, medidas, condições e o botão cabem na mesma tela de notebook. No celular e em janelas com menos de 560 px de altura, o botão fica logo abaixo das medidas. No celular, "Voltar ao topo" virou só a seta, para não cobrir o botão.
- Logo da Cabeludo Embalagens na faixa de clientes.
- Prazo dos itens personalizados (decisão do cliente, 23/12): "aproximadamente 10 dias úteis", não mais "até". Vale em Tapetes, /site e /condominios; grama não muda.
- Topo e textos falam da entrada de "loja, condomínio, escola ou escritório" (ou "negócio ou condomínio"), não mais só de "sua entrada" (cliente, 23/12).
- "Escolha pelo tipo de acesso": a página usa "acesso" no lugar de "entrada". Exceções: slogan, "Tapete gasto na entrada?" e título/descrição do Google (cliente, 23/12).
- Frase do topo: "com a sua logo, para o acesso à sua loja, condomínio, escola ou escritório." (cliente deixou a escolha com a gente, 23/12, 15h55).
- Promoção: "Borda pintada e borda rebaixada, cortesia da casa. Criação de layout grátis." Logos: "Quem já confia e recepciona com Tapetes e Capachos pii-zü Pisos:" (cliente, 23/12, 16h).
- Quatro frases do anúncio Tapete Verão Toldo na página (cliente, 23/12, 16h13): papelão ou saco de pano (.pv-ch, acima da promoção), "Traga a sua marca para a pii-zü Pisos" (abaixo do botão), "(borda protegida)" e "não temos loja".
- **23/12:** vídeo da Kapazi (`assets/video/kapazi/`) em `#video`, logo abaixo da promoção, ok do Zeca. Só baixa no toque. O Safari usa `lista.m3u8` (HLS), porque o Cloudflare não entrega MP4 em partes.
- Quem entra por /piizu/?utm_source=instagram (link da bio) leva mensagem própria nos 3 links de WhatsApp; no formulário e no montador entra "Vim pelo Instagram da pii-zü." antes do pedido e "Origem: Instagram" no registro. Quem vem do Google (gclid) e os demais: mensagem de sempre.
- Garantia nas dúvidas: Tapete da promoção e todos os Tapetes de Vinil (Gold e Alto Tráfego) têm 12 meses (cliente, 23/12, 16h25). Os 24 meses são do Conectado.

## 23/12/2026: Página do Playkap
- `/playkap/` nova, no padrão da página da grama, sem `noindex` e no `sitemap.xml`. Publicada em 24/12 com o ok do cliente, para o Google começar a ler; textos por público e fotos ainda vão mudar. Nenhuma outra página leva a ela por enquanto.
- "Vamos colorir de novo.": a pessoa pinta uma quadra, um playground ou uma área kids com as 17 cores; a escolha vai na mensagem do WhatsApp e no formulário. Frase do cliente, ainda não aprovada como lema.
- Cores: as 17 da tabela Cooperkap de 11/2026. A ficha técnica antiga mostra 20 (com verde-neon, azul-royal, abóbora e gold, sem azul-petróleo). Tons aproximados; o azul-petróleo não aparece na ficha e foi estimado.
- Dados da ficha técnica: placa 30 x 30 cm, 11 por m², polipropileno 100% virgem, anti-UV, garantia de 10 anos, laudos. A espessura fica fora da página: a ficha diz 13 mm e a tabela, 12 mm.
- Sem preço. Frete e prazo aparecem como "no orçamento" até o cliente definir.
- Fotos da pasta PLAYKAP do Drive, sem pessoas nem nome de escola. Selo de 10 anos feito com a mesma fita dos outros.
- 25/12 (publicado com o ok do cliente): faixa vermelha e faixa das fotos com "piso modular Playkap Kapazi"; sempre "quadra poliesportiva", nunca só "quadra"; os quatro cartões de `#usos` viraram quadros com várias fotos (`FOTOS_USOS`), cada foto baixada só quando a pessoa passa. 55 fotos escolhidas pelo cliente, 16 no topo. O cartão de escolas diz "várias brincadeiras no mesmo piso". As fotos são de obras de distribuidores: não dar a entender que a instalação é nossa.
- 25/12, 23h50 (publicado com o ok do cliente): segunda revisão dos textos; abertura com playground; faixa com as 17 cores; fotos de `#usos` em 2 x 2; fotos oficiais do site da Kapazi (`placa-*.webp`, `playground-abertura`, `quadra-antes-depois` e outras). Desnível: "aceita pequenas irregularidades", sem medida. "A solução..." e "colorir o mundo..." sempre com reticências, também em /piizu.
- 26/12 (publicado com o ok do cliente): página em dobras no computador, cada parte cabe numa tela (a partir de 1061 px de largura e 540 px de altura; classe `.db` e variável `--dob`); nomes dos ambientes com letras coloridas. Desde 25/12, 23h55, hospitais e clínicas não entram nesta página (são público dos tapetes).
- 26/12, 1h (publicado com o ok do cliente): página mais curta (partes curtas juntas numa tela, menos espaço vazio), "Placas modulares de fácil encaixe", "Você envia", "Como funciona:", "Quadras poliesportivas" em duas cores e "Voltar ao topo" com texto.
- 26/12, 1h30 (pedido do cliente): letras coloridas em "queremos colorir o mundo...", nas chamadas com "colorir" e em "vida, cor e diversão" (classe `.cor-le`); selo de 10 anos em azul-anil só no Playkap (`garantia-10-anos-azul.webp`).
- 26/12 (liberado pelo cliente): vídeo das placas em quadra poliesportiva ao lado das fotos do encaixe (`video/playkap-quadra-musica-v1`, mp4 e HLS para Safari). Mesmo player da grama: celular só toca no toque, com som; computador começa mudo. Ao trocar o vídeo, usar nome de arquivo novo.
- 26/12 (liberado pelo cliente): vídeo do playground ao lado das fotos de uso (`video/playkap-playground-v1`), mesmo player. Um som por vez: ligar um cala o outro. No computador fica à esquerda, ao lado de Playgrounds. Fotos vizinhas nunca abrem com a mesma cor dominante.
- 26/12 (pedido do cliente): vídeo da escola ao lado de "Escolas e creches" (`video/playkap-escola-v3`), mesmo player.
- 26/12 (liberado pelo cliente): quadra e playground agora com o encaixe real das placas (`playkap-quadra-encaixe-v1` e `playkap-playground-encaixe-v1`). Os anteriores (`playkap-quadra-musica-v1` e `playkap-playground-v1`) ficam guardados em `video/`, para voltar se ele preferir.
- 26/12, noite (aprovados pelo cliente): vídeos novos do playground (`playkap-playground-v3`, 28 s, 4 fotos) e da escola (`playkap-escola-v4`, 32 s, 5 fotos), com logo rosa, selo azul e sem voz. Os anteriores (`playkap-playground-encaixe-v1` e `playkap-escola-v3`) ficam guardados em `video/`.
- 26/12, noite (pedido do cliente): vídeo novo da quadra poliesportiva (`playkap-quadra-v3`, 30 s, 4 quadras, final verde, chamada "Sua quadra de volta ao jogo."). O anterior (`playkap-quadra-encaixe-v1`) fica guardado em `video/`.
- 26/12 (pedido do cliente): casas de festas como público, junto de escolas e creches; instalação em média de 48 horas, sem citar a Kapazi; instalação não inclusa no orçamento do produto; sem a parcela mínima de R$ 100 (só vale para tapete). Pagamento só do Playkap: Pix ou em até 6x sem juros no cartão.

- **24/12/2026 — Logo com textura** (escolha do Zeca em 24/12, 0h17): na página de tapetes a parte cobre do logo tem a trama do vinil tingida no cobre da marca (`piizu-pisos-horizontal-vinil-cobre.webp`); na página da grama, a textura da grama de 50 mm (`piizu-pisos-horizontal-grama.webp`). Topo, orçamento e rodapé. Letras do balão em branco para dar leitura. O vinil laranja fica para outras situações. Ícone da aba e imagem de compartilhamento não mudaram. O logo liso `piizu-pisos-horizontal-cobre.svg` continua no repositório.

- 24/12 — `/grama-sintetica/`: quadro "Desconto progressivo no Pix" (8% a partir de 2 rolos, 15% a partir de 5, 20% a partir de 8; para rolo fechado de 12, 20, 30 e 50 mm), abaixo dos preços, e "Grama nacional da Indústria Kapazi" no lugar de "Grama original". 12 mm só decoração e paisagismo; 20 e 30 mm para área recreativa. No cartão, "a partir de 3x sem juros", sem parcela mínima (os R$ 100 são só da promoção de tapetes).

- 24/12 (publicado com o ok do cliente) — `/grama-sintetica/`: carrossel do topo de 16 para 52 fotos, com botões por projeto (Piscina, Parquinho, Quintal, Frente e jardim, Paisagismo e decoração, De perto). O campo `p` de `FOTOS_GRAMA` diz o projeto; sem `p`, a foto só aparece em "Todas". A ampliação segue o botão escolhido. Só a foto da vez e as vizinhas são baixadas. Saíram as que o cliente eliminou (tobogãs, pisantes, escorregador amarelo, condomínio com balanço). As `decoracao-*` parecem imagens de catálogo: não chamar de obra nossa. "Onde a grama fica bem" ganhou Paisagismo e decoração.

- 24/12 (publicado com o ok do cliente) — `/grama-sintetica/`: textos novos. Chamada do topo com o vizinho; "mais conforto" no lugar de "mais macia"; "Ambientes com grama sintética"; "É simples solicitar seu orçamento", com botão; prazo sempre "aproximadamente 5 dias úteis". A página oferece a visita técnica, sem dizer que é grátis (decisão do cliente: quem quiser saber, pergunta). O orçamento segue "sem compromisso". Campo e quadra saiu dos ambientes e ganhou a seção `#esportiva`: novas fotos entram como `<img>` dentro de `.esp-f`. Vídeo de qualidade com texto dos dois lados no computador.

- 24/12 (publicado a pedido do cliente) — `/grama-sintetica/`: a 50 mm passa a ser sempre "grama profissional", para atividades esportivas em campo e quadra. Saiu a frase que indicava a 20 e a 30 mm para bater bola. Monofilamento de R$ 90,90 para R$ 89,90. Vídeo das espessuras também com texto dos dois lados. Visita técnica "com um dos nossos consultores técnicos" (frase padrão, não usar "especialistas").

- 24/12 (publicado a pedido do cliente) — `/grama-sintetica/`: carrossel de 52 para 47 fotos. Saíram a parede com quadros, a frente com palmeiras, o balanço colorido, o quarto com quadros e a piscina com cerca branca. `grama-campo-profissional.webp` é a antiga `grama-campo-society.webp` sem a casinha amarela do fundo. Novo texto no vídeo das espessuras.

## 24/12/2026 — modelos em cartões grandes (publicado com ok do Zeca às 3h45)

- `#materiais`: "Escolha pelo tipo de acesso" e "Compare os modelos" viraram uma dobra só, com foto grande, pouco texto e "Quero este"; Dupla Função em destaque, depois Vinil Gold e A/T, depois Fibra de Coco, Conectado e Antifadiga (lista `COMPARA`).
- Faixa "Seu piso em nossas mãos" bem mais fina; "Pode confiar" e dúvidas mais compactas no computador.
- Visita técnica "com um dos nossos consultores técnicos", sem dizer que é grátis.

## 24/12/2026 (2) — fotos dos modelos e fichas técnicas (pedido do Zeca às 4h02)

- Saíram das fotos dos modelos (arquivos continuam no repositório): Cleankap Bom Tom, amarelinha (é Rubberkap), Contabilidade Paulista (também do carrossel) e Sicoob; Waterkap cartela de cores; Elite 2 fotos de amostras; Duo provador, entrada, F003 (repetida), F141 e F188; Antifadiga folder e arte.
- Waterkap abre com o grafite; Fibra de Coco ganhou a MG Brasil com corte diagonal.
- Faixas repetidas do Conectado e do Antifadiga deram lugar à "Ficha técnica" dos 9 modelos (lista `FICHAS`).
- Ficha técnica com linhas de espessura normal; resposta do Vinil: "alguns fornecedores" no lugar de "muitos" (Zeca, 4h06).
- Cartões dos modelos (Zeca, 4h13 a 4h15): foto maior, parte branca menor, setinhas dos dois lados, dedo no celular e "Clique para ampliar e ver as N fotos".
- Cleankap com 11 fotos (Zeca, 4h10): entraram DentalUni, BHS, T-Car, Conquista, Fabuloso e Leal; saiu o Liderança, que é vinil (segue no carrossel). A confirmar com ele: Vasto, Ótica Aura, Yassu e Casa Prata.
- Guardar cartela Waterkap e amostras Elite para um espaço próprio de cores.

- 24/12 (publicado a pedido do cliente) — `/grama-sintetica/`: frete grátis para Rio e Grande Rio passa a valer a partir do 2º rolo fechado (era 1 rolo). Com 1 rolo ou rolo aberto, um dos consultores técnicos informa o frete, pelo CEP. Fora do Grande Rio, calculado pelo CEP.
- 24/12, 18h35 (publicado com ok do cliente, 18h30) — `/piizu/`: frete grátis com pedido mínimo de R$ 200 até 15 km; outras regiões do Rio e Grande Rio, pedido mínimo a partir de R$ 300 (consulte seu CEP); Região Serrana, dos Lagos e Sul Fluminense por transportadora. 7% no Pix só pagando 100% à vista.
- 24/12, 19h (publicado a pedido do cliente, 18h56) — `/piizu/`, `/site/` e `/condominios/`: "maior fabricante" → "a maior fábrica de Tapetes personalizados da América Latina" (frase padrão nova, inclusive na descrição do Google).

- 24/12, 23h30 (publicado com ok do cliente, 23h24) — `/grama-sintetica/`: seção `#grama-no-rolo` entre o topo e os preços, com o vídeo do anúncio "Grama no rolo" (4x5, 35 s). Começa mudo quando aparece na tela e tem o botão "Ligar o som". O botão do WhatsApp usa a mensagem pronta do anúncio. O vídeo mostra os preços: se a tabela mudar, trocar os dois juntos. O vídeo de qualidade subiu para logo depois dos ambientes.
- 24/12, 22h45 (publicado com ok do cliente, 22h41) — `/piizu/`: Promoção de Verão com cartaz (sol girando, toldo vermelho e preto trocando sozinhos); nova dobra `#tapete-liso` logo abaixo (vídeo mudo com botão de som, 23 cores, 13 dimensões, WhatsApp com mensagem própria); logos dos clientes desceram para depois do Tapete liso. Os preços do liso aparecem no HTML e no vídeo: trocar os dois juntos.

- 24/12, 23h50 (publicado com ok do cliente, 23h36) — `/grama-sintetica/`: no vídeo da promoção, a cena "Terraço" virou "Área de lazer". O arquivo mudou de nome (`grama-area-de-lazer`) para o navegador não tocar o antigo guardado; a cada troca de vídeo, usar um nome novo.

- 25/12 (publicado) — `/grama-sintetica/`: vídeo da promoção sem a casinha amarela na cena Futebol, como o cliente já tinha pedido para a foto do campo (`grama-promocao-v3`).

- 25/12 (publicado com ok do cliente) — `/grama-sintetica/`: vídeo final da promoção (`grama-promocao-v7`, 39 s), com capa nova. No celular fica a capa com o play grande "Dê o play." e o vídeo só começa no toque, com som; no computador começa sozinho e mudo, com "Ligar o som" em destaque. Textos: "Eficiência no sistema de drenagem" e "proporcionando eficiência na drenagem".

## 25/12/2026: carrossel do topo com todas as fotos (publicado com ok do cliente)
- O carrossel da primeira dobra usa todas as fotos da lista `COMPARA`, na ordem de `TOPO`, com os modelos misturados. Foto que sai de `COMPARA` sai também do topo; foto nova fora de `TOPO` vai para o fim. Toyota entrou em Tapetes Vinil Gold (a legenda diz só "vinil") e pet shop em Cleankap.
- Só baixa a foto da vez e as vizinhas. Sem contador. Foto que não é 4:5 aparece inteira, sobre ela mesma desfocada; imagem de anúncio leva a etiqueta "Imagem ilustrativa".
- Saíram a dobra "Tapetes personalizados" e a galeria escondida (`galTr`), que só servia de lista.
- 101 fotos escolhidas pelo cliente. Em cada modelo, Tapete inteiro primeiro e fotos de perto por último.
- Vídeo da Indústria com texto dos dois lados (48 anos), "Como funciona" novo, selos com fita nas pontas e sem fita no centro, faixa "O seu Tapete está gasto..." e igreja nos textos.
- Montador: aviso "Falta o seu logo!" até a migração `0004` ser aplicada; tirar depois do teste no ar.

- 25/12 (publicado com ok do cliente) — `/grama-sintetica/`: "nacional" passa a valer só para 12, 20 e 30 mm, em dois textos e no vídeo da promoção (`grama-promocao-v8`: cena do futebol e tela final).

- 25/12 (NÃO publicado, em prévia, espera ok do cliente) — `/pisos-area-molhada/`: página nova dos pisos S-Kap, W-Kap, H-Kap e Acquakap, montada a partir da página do Playkap. Cada modelo tem link próprio (`#s-kap`, `#w-kap`, `#h-kap`, `#acquakap`), carrossel, paleta em trama real e WhatsApp com o nome e a cor. Em aberto, e por isso fora do texto: garantia do S-Kap e do H-Kap, espessura do Acquakap, origem e preços. O nome do produto `piso-piscina` no formulário de `/piizu/` deixou de citar só o W-Kap.
- 25/12 (publicado a pedido do cliente): quadro Duo começa pela foto do Rio Business Center e vai dos Tapetes maiores para os menores; fotos de perto no fim. Depois, a pedido dele: banca de jornal em 2º, passadeiras grandes em sequência, pequenas e elevadores no fim.
- 25/12 (publicado a pedido do cliente): `/grama-sintetica/` e `/playkap/` com o mesmo modelo de selos dos Tapetes, 2 com fita nas pontas (Origem e Licenciado) e os do centro sem fita (`*-sem-fita.webp`). O topo passou de 3 para 4 selos. Na grama, embaixo, continua também o de 5 anos (50 mm).

- 25/12 (publicado com ok do cliente) — `/grama-sintetica/`: cards das espessuras em degraus (classe `pv-deg`; tirar a classe volta ao original), mostruário 12/20/30 mm no fim de "De perto", foto do shopping só em "Todas", selo de 5 anos no topo, com as legendas "Grama 12, 20 e 30 mm" e "Grama 50 mm", ampulheta com cifrão em "seu investimento dura mais" e textos ditados pelo cliente.

- 25/12 (publicado com ok do cliente) — `/grama-sintetica/`: 9 fotos oficiais do site da Kapazi (K7, K8, K10 a K16), com "Foto: Kapazi" na descrição. Antes e depois do jardim numa imagem só no carrossel; antes e depois da quadra e duas da 50 mm na seção de campo e quadra, que agora ampliam ao toque.

- 25/12 (publicado a pedido do cliente) — hospitais e clínicas entram como público em `/piizu/`, `/grama-sintetica/`, `/playkap/` e `/site/`: topo, usos, dúvidas e descrição do Google. Opção "Hospital ou clínica" em "Para onde é" nos três formulários e no montador; o cadastro (CHECK da coluna `place`) só aceita os quatro lugares antigos, então ela é gravada como "Empresa ou comércio" e o nome certo vai na mensagem do WhatsApp e nos detalhes. Toda página nova deve citar hospitais e clínicas onde lista públicos.

- 25/12 (publicado a pedido do cliente) — termo de quem atende: sempre "um dos nossos consultores técnicos" (nunca "especialistas", "nosso consultor" ou "nossos consultores" sem "técnicos"). Trocado em `/piizu/`, `/grama-sintetica/`, `/condominios/` e `/site/`. O título de `/piizu/` "guiada e orientada por nossos consultores técnicos" ficou como estava.

- 25/12 (publicado a pedido do cliente) — slogan "pii-zü Pisos e Kapazi, a solução..." sempre com reticências, em todas as páginas. Trocado em `/piizu/` (seção do orçamento).

- 26/12 (publicado com o ok do cliente) — slogan "pii-zü Pisos: aqui cuidamos melhor do seu piso" em `/piizu/`. Regra: sem o "aqui" quando ficar na mesma tela de outra frase com "Aqui na pii-zü Pisos" (caso de `/playkap/`).

- 26/12 (publicado com ok do cliente) — `/grama-sintetica/`: frete novo em toda a página (topo, entrega, dúvidas, descrição do Google): grátis até 15 km a partir de 10 m²; demais bairros do Rio a partir de R$ 3.000; Grande Rio a partir de R$ 5.000. Saiu o "2º rolo fechado".

- 26/12 (publicado com o ok do cliente) — ampulheta com cifrão (`.gr-tempo`) em cima de "seu investimento dura mais" em `/piizu/`, igual a `/grama-sintetica/`. Regra: vale para todas as páginas, atuais e novas, que tiverem esse slogan.

- 26/12 (publicado com o ok do cliente) — `/grama-sintetica/`: carrossel abre com a piscina de muro de pedra e o parquinho com amarelinha; "por muito mais anos" no topo; "Solicite conosco o orçamento da grama para o seu projeto, sem compromisso."; 50 mm "vendida somente em rolo fechado"; "Se preferir, também orçamos a instalação."; slogan com "aqui"; fotos de uso em 2 x 2 e textos no padrão do Playkap; link do Playkap no rodapé.

- 26/12 (publicado com o ok do cliente) — `/grama-sintetica/`: no computador, a primeira dobra cabe inteira (foto, frase, botão e selos) e as fotos de uso, o vídeo e as fotos de campo seguem a altura da tela, para não cortar assunto no meio. Celular e textos sem mudança.

- 26/12 (publicado com o ok do cliente) — `/grama-sintetica/`: teste de verde (classe `verde` na tag `<html>`; tirando a classe, volta ao cobre; botões, credencial e ampulheta seguem no cobre); página cerca de 13% mais curta no computador; campo e quadra com texto em cima e fotos grandes; selos da abertura na linha da faixa; "gramas Kapazi" na faixa; "Entregamos em", "Você envia", "o vizinho também aprecia".

- 26/12 (publicado a pedido do cliente) — "você envia" / "envie" no lugar de "você manda" / "mande" em `/piizu/` (e montador, `?v=7`), `/condominios/`, `/site/` e `/site/areas-molhadas/`. As mensagens prontas do WhatsApp não mudaram ("Vou mandar aqui o logo...").

- 26/12 (publicado a pedido do cliente) — `/piizu/`: sai a foto da Mercearia Recanto Verde (`sel-214`) da página toda; São Romão, Callai Hotel e Toyota aparecem sem corte no quadro Vinil Gold (`inteira:1` na lista `COMPARA`). Ficam 100 fotos.

- 26/12 (publicado a pedido do cliente) — `/grama-sintetica/`: botões de orçamento, ampulheta e a palavra "grama" dos títulos em verde (classe `botoes-verdes` na tag `<html>`: tirando só ela, os botões voltam ao cobre); "Seu quintal" e "o parque" em destaque na abertura; campo e quadra com texto e antes e depois na mesma tela de notebook.

- 26/12 (publicado a pedido do cliente) — `/playkap/`: logo da pii-zü Pisos em rosa (`marca/piizu-pisos-horizontal-vinil-rosa.webp`) no topo, no orçamento e no rodapé. Para voltar ao cobre: `piizu-pisos-horizontal-cobre.svg`.

- 26/12 (publicado a pedido do cliente) — `/playkap/`: no logo rosa, cada letra de "PISOS" ganhou uma cor (`marca/piizu-pisos-horizontal-rosa-colorido.webp`). Versão anterior, com "PISOS" em preto: `marca/piizu-pisos-horizontal-vinil-rosa.webp`.

- 26/12 (publicado a pedido do cliente) — prévia dos links no WhatsApp: só o logotipo da pii-zü Pisos em fundo escuro, sem foto, a mesma imagem em `/piizu/`, `/grama-sintetica/`, `/playkap/` e em toda página nova: `/piizu/assets/img/marca/previa-logo-1200x630.jpg`. O cliente não quer foto de produto na prévia. Ao trocar a imagem, usar nome de arquivo novo, porque o WhatsApp guarda a prévia antiga. Título de `/piizu/`: "Tapetes e Capachos personalizados no Rio de Janeiro | pii-zü Pisos".

- 26/12 (publicado a pedido do cliente) — endereço `piizu.com.br/tapetes/` abre a página de Tapetes. É um encaminhamento temporário (302) para `/piizu/`, em `src/server.ts` (`SHORT_LINKS`), que mantém o que vier depois do "?". O `/piizu/` não mudou: anúncios e Yaya apontam para ele e é o único no Google.

- 26/12 (publicado a pedido do cliente) — título da prévia no WhatsApp (só `og:title`) vira convite em cada página: "Conheça nossa página de gramas sintéticas", "... de Tapetes personalizados", "... do Playkap para quadras e playgrounds". O `<title>`, que o Google usa, não muda. Toda página nova segue o modelo.

- 26/12 (publicado em 29/12) — `/piso-vinilico/`: página nova dos pisos vinílicos para revestir ambientes (não é o Tapete de vinil), com Ecokap, Strongkap, New Click, Toque Natural, manta e personalizado. Dados e cores do catálogo Kapazi 2026 (páginas 71 a 84); instalação, limpeza e fotos de ambientes do site kapazi.com, todas com "Imagem ilustrativa". Sem preço, prazo nem frete. Cada modelo tem link próprio (`#ecokap`, `#strongkap`, `#new-click`, `#toque-natural`, `#manta`, `#personalizado`).
- 29/12 12h (publicado a pedido do cliente) — `/piso-vinilico/`, segunda rodada: chamada do alto com "Até 10 anos de garantia" e o prazo de cada modelo logo abaixo (10 anos só no Ecokap e no Personalizado, em uso residencial); padrão atual das páginas, com cor própria nas variáveis `--cor`, `--cor2`, `--areia`, `--lar` e `--lar2` (`.cor`): frejó (#85591C), escolhida pelo cliente, e rodapé #22262A; dois vídeos e a quinta cor do New Click vindos do site kapazi.com; três fotos reais de uma academia (instalação de um colega, que libera o uso; nunca dizer que a obra é nossa); tabela comparativa; opção "só o piso" ou "com instalador" no texto e no formulário, sem valor nem região. Cartão em `outros-produtos.js` (`?v=15`) e link nos rodapés das outras páginas já neste ramo, publicados junto com a página. Inclui `/piizu/`, já com o PR 150. Rodapé por `scripts/rodape.py` e setinhas por `setas.css`, no padrão de 29/12.
- 26/12 (publicado a pedido do cliente) — `/grama-sintetica/`: a de 50 mm deixa de se chamar "grama profissional" (clientes entendiam que as outras eram inferiores) e passa a "grama para esportes"; "profissional" só em "futebol profissional". O formulário manda "50 mm, para esportes, campo ou quadra de futebol".

- 26/12 (publicado a pedido do cliente) — quadro "Conheça nossos outros produtos", com foto e link, no fim de `/grama-sintetica/` e `/playkap/`, depois do orçamento. A lista é uma só, em `public/piizu/assets/outros-produtos.js`: cada página mostra os outros produtos, menos o dela. Página nova no ar: uma linha na lista, duas fotos em `assets/img/outros/` e `?v=` novo nas páginas. Em `/piizu/` está pronto num PR em rascunho, para publicar depois de 30/12 (teste do Google).

- 26/12 (publicado com o ok do cliente) — `/grama-sintetica/`: instalação da grama de 50 mm explicada na parte de esportes e nas dúvidas (areia e borracha granulada, profissional habilitado; sem dizer se está no preço).

- 26/12 (publicado a pedido do cliente) — `/playkap/`: rosa (`--rosa`) na faixa do topo, em destaques de títulos, números, passos e slogans do rodapé; o cobre segue nos botões e na credencial. "Vamos colorir de novo?" numa faixa rosa junto de Escolas e Casas de festas e, no desenho, com Playground e Área kids; com a quadra poliesportiva a chamada é "Sua quadra de volta ao jogo."

- 26/12 (publicado a pedido do cliente) — `/playkap/`: etiqueta "The Game" junto de "Sua quadra de volta ao jogo."

- 25/12 (montagem) — `/capa-de-elevador/`: página nova da Liftkap, com o visual do Playkap. Preços pela capacidade aparecem no topo, na tabela e nos dados do produto para o Google (JSON-LD): trocar os três juntos. Mudança, obra e "Com a Liftkap" são imagens da Kapazi (capa cinza) passadas para grafite. Preços abertos confirmados pelo cliente. Fixação, seção `#fixacao`: pitons de ventosa presos na parede (sem furar), ilhoses da capa encaixados neles e ímãs que ajudam a manter a capa colada no inox. Instalação gratuita no Rio e Grande Rio.
- 26/12 (publicado com o ok do cliente) — `/capa-de-elevador/` no ar, no sitemap, no rodapé e no quadro "Conheça nossos outros produtos" (`outros-produtos.js?v=2`), com a mensagem pronta "Estou vindo da página da capa de elevador Liftkap...". Última rodada: fotos da obra, da trama e dos ilhoses no tom grafite; ficha para medir o elevador em PDF (`ficha-para-medir-o-elevador-piizu.pdf`, versão nossa, com as mesmas letras do formulário 2026 da Kapazi, que traz o @ deles); instalação gratuita no Rio e Grande Rio e hospitais confirmados pelo cliente.

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: carrossel do topo com 17 fotos, abrindo com a cabine de canto; foto do dia a dia com a luz mais clara; destaque do acabamento em viés; colocação primeiro na parte da fixação; "produzida somente sob medida, mas você pode solicitar seu orçamento informando o número de passageiros" no topo, nos preços e nas dúvidas. Quadro de outros produtos: foto nova da Liftkap (`outros-produtos.js?v=3`).

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: fala com todo prédio que usa capa, não só condomínio ("elevador de serviço do seu prédio" e uma linha de públicos no topo; opções novas em "Para onde é", gravadas como "Empresa ou comércio" e com o nome certo nos detalhes).

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: a primeira faixa passa a "até 8 passageiros" (nunca "de 4", duplo sentido), também na mensagem do WhatsApp.

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: pagamento sem parcela mínima, "Como funciona" só com o número de passageiros, sem "treinado pelos engenheiros", parte da borda com fundo claro e lupas, teto da foto "Dia a dia" mais escuro, textos de piso trocados por elevador. Quadro de outros produtos: cartão do Playkap com playground (`?v=5`).

- 26/12, 21h30 (publicado a pedido do cliente) — `/grama-sintetica/`: título da abertura termina em "por muitos anos" (era "por muito mais anos").

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: saiu em definitivo a foto do canto da cabine; carrossel com 16.

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: o cliente informa o número de passageiros e o CEP; fora do Rio e Grande Rio, o solicitante envia as dimensões de cada lado, medidas por um profissional, pelo síndico ou pelo responsável do prédio (página e ficha).

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: slogan "A proteção do seu elevador de serviço em nossas mãos".

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: a página e a ficha não sugerem mais quem mede o elevador; quem faz o contato decide.

- 26/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: vídeo da Liftkap (`video/liftkap-v10`) logo abaixo do topo, vídeo à esquerda e texto à direita; mostra o preço de até 8 passageiros, trocar junto com a tabela. Dúvidas: "pontiagudos e cortantes".

- 27/12 (publicado a pedido do cliente) — slogan "Aqui seu Tapete ou Capacho dura muito mais." em `/piizu/` (faltava o "Aqui"); `/site/` já estava assim.

- 27/12, 11h (publicado a pedido do cliente) — `/grama-sintetica/`: frete grátis e visita técnica saem do texto da abertura e dão lugar a benefícios da grama (verde o ano todo, sem poda, fibras macias, antiderrapante, proteção UV). Seguem iguais em "Entrega e instalação", nas dúvidas e no orçamento.

- 27/12, 11h (publicado com ok do cliente) — `/piizu/`: Promoção de Verão com 100x60 (R$ 222) e 100x80 (R$ 296), na seção e no "Monte o seu Tapete". As duas listas precisam ser iguais (há teste).

- 27/12, 11h30 (publicado com ok do cliente) — `/piizu/#tapete-liso`: entra 100x60 por R$ 149,90; são 14 dimensões. O vídeo segue com as 13 de antes.

- 27/12 (publicado a pedido do cliente) — termo único "a maior fábrica de tapetes personalizados da América Latina" (nunca "maior fabricante"). Trocado na legenda da foto da indústria em `/capa-de-elevador/`; as outras páginas já estavam certas.
- 27/12 (NÃO publicado, em prévia, espera ok do cliente) — `/pisos-area-molhada/`: página alinhada ao padrão das outras (credencial "Distribuidor autorizado e licenciado Kapazi, Cooperkap RJ", "maior fábrica", mensagens "Estou vindo da página de pisos de área molhada...", fotos sempre à esquerda, menos espaço vazio, primeira tela fechada no computador, quadro "Conheça nossos outros produtos"). Os quatro pisos são de PVC: a página não os chama de emborrachados, só explica isso nas dúvidas. Garantia de 1 ano também no H-Kap (ficha, tabela e site da Kapazi concordam); a do S-Kap continua "informada no orçamento" (3 meses na ficha e na tabela, 1 ano no site). O cartão desta página já está em `outros-produtos.js` (`?v=6`) e entra nas outras páginas na mesma publicação. A página passa a ser editada direto no HTML (o montar.py antigo não vale mais).
- 27/12 (NO AR) — pisos de áreas molhadas: o endereço oficial passou a ser `/pisos-areas-molhadas/` (pedido do cliente). O antigo `/pisos-area-molhada/` encaminha com 301 em `src/server.ts`. As mensagens do WhatsApp continuam com "pisos de área molhada".

- 27/12, 23h50 (publicado a pedido do cliente) — `/grama-sintetica/`: desconto progressivo no Pix passa a 3% de 2 a 4 rolos fechados e 5% a partir de 5, em todas as espessuras (saem 8%, 15% e 20%).

- 28/12, 0h (publicado a pedido do cliente) — `/grama-sintetica/`: desconto progressivo no Pix, números finais: 5% com 3 e 4 rolos fechados e 10% a partir de 5, em todas as espessuras. Substitui a linha anterior.

- 28/12, 0h05 (publicado a pedido do cliente) — `/grama-sintetica/`: tabela final do desconto no Pix, por rolo fechado, em todas as espessuras: 3 e 4 rolos, 5%; 5 a 7, 8%; 8 a 10, 12%; 11 ou mais, 15%. Substitui as anteriores.

- 28/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: texto do viés em cima da imagem da borda; na imagem do tecido, "Repare na lupa: trama transpirável" ("ajuda a", sem prometer eliminar). A imagem da borda é uma capa grande montada da foto do mostruário, sem o ilhós, marcada como ilustrativa.

- 28/12 (publicado a pedido do cliente) — quadro "Conheça nossos outros produtos" com as fotos e nomes aprovados em 27/12 para a faixa "Conheça também" dos orçamentos ("Pisos para piscinas, saunas e demais áreas molhadas"), mais o Catálogo Kapazi Linha Home. No computador os 5 cartões ficam numa linha só; até 999 px, um embaixo do outro. A ordem da lista evita grama ao lado de áreas molhadas em todas as páginas. Rodapés e `/catalogo/` com links para todas as páginas. `/piizu/` só depois de 30/12. Título, a pedido do cliente: "Já conhece as nossas outras linhas de atuação?", com o slogan "Soluções para pisos" embaixo.

- 28/12 (publicado a pedido do cliente) — `/capa-de-elevador/`: mais grafite (faixa do topo, slogan sob as fotos, números, "Como funciona" e selo de 12 meses próprio). Para voltar: tirar a classe `grafitao` da tag html.

- 28/12 (publicado a pedido do cliente) — quadro "Já conhece as nossas outras linhas de atuação?": o slogan embaixo do título passa a ser "Seu piso em nossas mãos", sozinho na linha. No rodapé de grama, Playkap e áreas molhadas fica só "Soluções para pisos", para não repetir. `/piizu/` recebe o mesmo depois de 30/12.
- 28/12 (publicado, escolha do cliente) — `/capa-de-elevador/`: logo da pii-zü em laranja com letras grafite no topo, no orçamento, no rodapé, na ficha em PDF e na imagem do link compartilhado. As outras páginas não mudam.
- 28/12 (publicado, escolha do cliente) — `/capa-de-elevador/`: no carrossel do topo, a cabine inteira de 9 pessoas e o visor do andar entram no lugar da amostra com ilhós e da trama de perto (capa passada para grafite).
- 28/12 (publicado, pedido do cliente) — `/capa-de-elevador/`: nas quatro fotos de botoeira e cabine em que a câmera deixou a capa cinza, só a capa passa para o grafite real das outras fotos (arquivos com final `-grafite`).
- 28/12 (publicado, pedido do cliente) — `/capa-de-elevador/`: ordem nova das 16 fotos do topo, para as parecidas não ficarem perto uma da outra. Nenhuma saiu.

- 28/12, 1h10 (publicado a pedido do cliente) — quadro "Já conhece as nossas outras linhas de atuação?": o slogan embaixo do título passa a ser "pii-zü Pisos: seu piso em nossas mãos", numa linha só, também no celular. `/piizu/` recebe o mesmo depois de 30/12.
- 28/12 (publicado, pedido do cliente) — `/capa-de-elevador/`: a cabine com corrimão e a de teto escuro também passam para o grafite real, só na capa.

- 28/12, 1h20 (publicado a pedido do cliente) — `/grama-sintetica/` e `/playkap/`, no orçamento, embaixo do slogan: "Traga você também o seu projeto para a pii-zü Pisos e Kapazi". `/piizu/` (depois de 30/12): a faixa antes do orçamento fica só com "pii-zü Pisos: seu piso em nossas mãos", sem "a solução...".

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: azul de piscina na faixa do topo, no slogan sob a foto, nos números de cada piso, em "Como funciona" e no selo de 12 meses. Para desfazer: tirar a classe `azulada` da tag html (o selo antigo é `garantia-12-meses-sem-fita.webp`). A logo não mudou.

- 28/12 (decisão do cliente, 1h39) — desconto à vista no Pix passa de 7% para 5% em todos os produtos; a grama continua com a tabela por rolo. Trocado em `/condominios/` e `/site/areas-molhadas/` ("À vista no Pix, com 5% de desconto."). Em `/piizu/` (condições da promoção e dúvida "quanto custa") só depois de 30/12.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: entra o quinto piso, o Deck Modular Kapazi (`#deck-modular`), sem preço. Placa de 30 x 30 cm, 20 mm, kit de 11 = 1 m², marrom e cinza, 1 ano. Material pelo catálogo 2026 e pela tabela: polipropileno (o site da Kapazi diz PVC). É importado: não usar selo de Origem nem "produção nacional" para ele.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: vídeo do Acquakap fechando o entorno da piscina, no alto do bloco `#acquakap` (`video/acquakap-v1`, 7 s, sem som; HLS para o Safari e MP4 para os outros). Legenda obrigatória: "Foto real. Plaquinhas em animação." Vídeo novo = nome de arquivo novo.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: cor da página e logo no azul do S-Kap (`--azul:#0A57C8`; `piizu-pisos-horizontal-azul-skap.svg` no topo, orçamento e rodapé; `garantia-12-meses-azul-skap.webp`). A opção B, azul do H-Kap, fica de reserva (valores no comentário do CSS). Piscina e sauna sempre juntas nos textos. Deck Modular: usos em áreas molhadas e em áreas secas e externas; marrom e cinza seguem o catálogo Kapazi 2026, e as fotos no tom caramelo do site saíram do carrossel (arquivos mantidos).

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: botões de orçamento no azul do S-Kap; foto do Acquakap na escada com a cor corrigida para o azul real (`acquakap-azul-escada-v2.webp`); vídeo da montagem com as placas azuis (`video/acquakap-azul-v2`). Como o piso da foto original é escuro, a legenda diz "Foto real. Cor azul e montagem simuladas.".

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: dois vídeos novos sem som, no alto de cada bloco: `#s-kap` (`video/skap-rolo-v1`, o rolo azul se abre em volta da piscina) e `#deck-modular` (`video/deck-piscina-varanda-v1`, placas fecham a piscina e depois a varanda). São simulações sobre foto e a legenda diz isso. O mesmo script de vídeo serve aos três (`.vq`).

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: os vídeos do Acquakap (`video/acquakap-encaixe-v3`) e do Deck Modular (`video/deck-encaixe-v2`) agora começam com o encaixe de perto, peça na peça, e depois mostram a piscina (e a varanda, no deck). Peças em 3D feitas pelas fotos da Kapazi; legenda "Simulação. Imagens ilustrativas."

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: piscinas variadas. S-Kap (`video/skap-rolo-v2`) e Acquakap (`video/acquakap-encaixe-v4`) em piscinas novas, e as fotos de piscina deixaram de se repetir entre o carrossel do topo e os dos modelos. Regra: cada vídeo ou arte com a sua própria piscina.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: um vídeo por piso. S-Kap (`video/skap-trama-v3`), W-Kap (`video/wkap-trama-v1`, novo) e H-Kap (`video/hkap-trama-v1`, novo) abrem com a trama de perto, na mesma câmera, e depois o rolo no seu ambiente (duas piscinas e um vestiário). Acquakap (`video/acquakap-encaixe-v5`) mostra os pinos entrando nas argolas. Legenda "Simulação" em todos. O Deck Modular espera a Kapazi confirmar o modelo de encaixe.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: vídeo do Acquakap refeito (`video/acquakap-encaixe-v6`), com a placa mais alta e os pinos à mostra em toda a borda, conforme a foto do kit da Kapazi (10 mm no site da loja).

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: os carrosséis ficam só com fotos do piso instalado; recortes, peças e embalagens foram para a seção nova "O produto de perto" (`#de-perto`). Botões de cor embaixo dos vídeos: S-Kap (bege e cinza), W-Kap (cinza) e H-Kap (bege). A primeira foto de cada quadro não repete a cor do vídeo de cima no S-Kap nem no Acquakap.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: Deck Modular passa a mostrar só o modelo atual, com garras em volta (confirmado pela Kapazi, o da placa cinza). Saíram da página as imagens do modelo com argolas (`deck-*-catalogo`, `trama-deck-*-catalogo`); os arquivos continuam na pasta. Foto do jardim no marrom desse modelo (`deck-marrom-jardim-v2`, imagem ilustrativa). H-Kap ganhou o vídeo em cinza.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: vídeo novo do Deck Modular (`video/deck-garras-v3`), com o encaixe atual, de garras em volta: piscina em cinza e varanda em marrom. O anterior, com argolas (`deck-encaixe-v2`), não é mais usado.
- 28/12 (publicado a pedido do cliente) — `/playkap/`: convites dos vídeos ("Veja...") em balão rosa com letra branca, "Dê o play." amarelo e mão acenando por 4 s quando aparecem (parada com animações desligadas); botão "Pedir orçamento no WhatsApp" da primeira dobra em amarelo #FFC20E com letra escura. Textos, links e medição iguais.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: público de cozinhas de restaurantes, cozinhas industriais e indústrias de alimentos e bebidas. Entrou no título e no texto da primeira dobra, na seção nova `#cozinhas`, nas dúvidas (07) e no formulário. Fonte: páginas do W-Kap, H-Kap, S-Kap e Acquakap em kapazi.com, que citam cozinhas industriais. Fotos da Kapazi, marcadas como ilustrativas.

- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: revisão completa. "Qual é o piso" com os 4 vazados numa linha e deck marrom e grafite embaixo; cozinhas com H-Kap e S-Kap em preto e botão preto; cada piso com uma dobra para o vídeo e outra para fotos e cores; tarja `.mc-m` com o nome do modelo em cada foto; 14 fotos na primeira dobra. Vídeos novos: `skap-trama-v4`, `skap-bege-v2`, `skap-cinza-v2`, `wkap-trama-v2`, `wkap-cinza-v2`, `acquakap-encaixe-v7` (bege), `deck-piscina-v1`, `deck-varanda-v1`. As fotos `hkap-preto-cozinha`, `skap-preto-industria` e `hkap-preto-industria` são montagens sobre fotos da Kapazi, marcadas como ilustrativas.
- 28/12 noite (publicado a pedido do cliente) — `/playkap/`: "The Game" em azul-petróleo #12596B (ele vai comparar com marinho, roxo, verde-bandeira e laranja); estrela simples ao lado de "cano alto"; quadras abrem na azul e amarela e fecham na laranja; playground abre na foto do quadriculado; dedo apontando para o vídeo (classe .cha-m); "Encaixou, ficou pronto" com 3 fotos de obra (.pk-ob); no computador, dúvidas à esquerda e formulário à direita (.duo) e outras linhas + rodapé na mesma tela. Em telas com até 820 px de altura somem o parágrafo "líder em alguns segmentos" do orçamento e o textinho dos cartões.
- 28/12 22h55 (publicado a pedido do cliente) — `/playkap/`: faixa com o dedo na dobra das escolas, com "Vamos colorir de novo?" ao lado (.fx-2; no celular o texto novo está no vídeo do playground); "A matéria-prima"; "Investimento e instalação" (o cliente não quer "compra/comprar" nos textos); "The Game" em roxo #54277A.
- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: segunda rodada. "Qual piso atende melhor o seu projeto?" com rolo, espessura, pedido mínimo, área do kit e quadradinhos de cor em cada piso; Acquakap com a placa inteira (teste); cozinhas com peso, limpeza e pedido mínimo; convite "Clique na cor e veja o piso mudar" e as 4 cores em vídeo nos quatro vazados; vídeos novos (H-Kap com o vestiário todo coberto, Acquakap com a placa maleável, deck com as peças mais juntas); dúvidas e orçamento lado a lado em faixa azul e rodapé escuro, no modelo da página dos estrados.
- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: terceira rodada. "Pisos emborrachados" (nome comercial liberado pelo cliente; matéria-prima segue PVC), primeira dobra com menos lugares, S-Kap = principal para piscina ("ciclo da água"), H-Kap = principal para cozinha, vestiário e sauna, W-Kap = mais leve; faixa de 1,20 m em azul mais intenso; "Escolha a cor do seu ..."; deck "madeira e cimento"; "Fácil de aplicar, fácil de retirar para higienização" com 4 fotos de rolo. Também saiu a palavra "compra" dos textos (regra do cliente de 28/12).
- 28/12 23h30 (publicado a pedido do cliente) — `/playkap/`: um dedo pulsando para cada vídeo, no celular e no computador; textos "Veja no vídeo as placas se encaixando e alguns resultados em playgrounds / escolas e áreas kids / quadras poliesportivas".
- 28/12 23h30 (publicado a pedido do cliente) — `/playkap/`: um dedo pulsando para cada vídeo, no celular e no computador; textos "Veja no vídeo as placas se encaixando e alguns resultados em playgrounds / escolas e áreas kids / quadras poliesportivas". Também saiu a palavra "compra" dos textos (regra do cliente de 28/12).
- 28/12 23h45 (publicado a pedido do cliente) — `/playkap/`: "The Game" em verde-bandeira #167A48 (teste; antes roxo #54277A).
- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: no S-Kap, "a água segue o curso" no lugar de "ciclo da água".
- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: quarta rodada. Segunda dobra com "Aplicável em" e "Indicado para"; "Mantas de 1,20 m de largura" com os comprimentos; cartões do deck sem as 2 cores e com foto maior; "Na cozinha industrial e na indústria alimentícia"; nome das cores fora das peças; deck "grafite" em toda a página.
- 28/12 23h58 (publicado a pedido do cliente) — `/playkap/`: "The Game" em roxo #54277A, DECIDIDO pelo cliente.
- 28/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: "Mantas em rolo de 1,20 m de largura" e slogan "Acquakap: o piso que se encaixa no seu espaço.", com o mesmo destaque do slogan do H-Kap.
- 29/12 0h20 (publicado a pedido do cliente) — `/playkap/`: no computador, as dobras do playground e das escolas no formato da dobra da quadra (vídeo à esquerda, faixa do dedo na largura exata das fotos, .us-fx); rodapé em preto #22262A, igual aos estrados, com logo claro novo (piizu-pisos-horizontal-rosa-colorido-claro.webp).
- 29/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: dobra nova "Mantas em rolo: é só desenrolar" (`#em-rolo`) com 8 fotos de S-Kap, H-Kap e W-Kap, quatro delas do Google Fotos do cliente, e W-Kap azul ao lado da banheira no carrossel do W-Kap.

- 29/12, 0h40 (publicado a pedido do cliente) — `/grama-sintetica/`: dobra final (dúvidas e orçamento) em verde grama intenso, lado a lado no computador, e rodapé escuro #22262A, no modelo de `/pisos-areas-molhadas/`. Logo da grama com letras claras para fundo escuro: `piizu-pisos-horizontal-grama-claro.webp`.

- 29/12 0h30 (publicado a pedido do cliente) — `/playkap/`: rodapé no roxo do THE GAME, #54277A, no lugar do preto.
- 29/12 (publicado, pedido do cliente) — `/capa-de-elevador/`: final da página em grafite, a cor da capa: dúvidas e orçamento lado a lado no computador, e rodapé escuro (#22262A) com a logo laranja e letras claras, no modelo de `/pisos-areas-molhadas/`.
- 29/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: dúvidas e orçamento no azul intenso #0A57C8; rodapé escuro #22262A, igual em todas as páginas (o azul no rodapé, PR 186, foi desfeito).
- 29/12 0h40 (publicado a pedido do cliente) — `/playkap/`: dúvidas e orçamento no roxo do THE GAME (#54277A, `.duo-f`) e rodapé escuro (#22262A); substitui o rodapé roxo.
- 29/12 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: título do deck "Não basta ser bonito: segurança em primeiro lugar", com "O visual da madeira e do cimento, com a segurança que o seu espaço molhado ou úmido deve ter." embaixo.
- 29/12 9h (publicado a pedido do cliente) — `/piizu/`: quadro "Já conhece as nossas outras linhas de atuação?", links das outras páginas no rodapé, 5% no Pix e final em laranja (`#CC4E00`, dúvidas e orçamento lado a lado) com rodapé escuro (`#22262A`), no modelo de `/pisos-areas-molhadas/`. Logo clara do rodapé: `piizu-pisos-horizontal-vinil-cobre-claro.webp`.
- 29/12 9h30 (publicado a pedido do cliente) — `/piizu/`: Vinil Gold abre com Del Paine, Stemac, Toyota e Callai Hotel; Rio Tejo por último e a foto da Construtora JL fora da página. Vinil A/T: DalPet, Cabeludo, Cantinho do Churrasco, passadeira vermelha e, por último, a verde.
- 29/12 9h50 (publicado a pedido do cliente) — rodapé padrão nas seis páginas de produto, gerado por `scripts/rodape.py` (estilo em `public/piizu/assets/rodape.css`), com "pii-zü Pisos: referência em entregas, bom atendimento, pontualidade e produtos com matéria-prima de excelência Kapazi." Em `/estrados-pallets-lixeiras/`, sem Kapazi. Nunca editar o rodapé direto na página.
- 29/12 10h (publicado a pedido do cliente) — setinhas das fotos iguais nas seis páginas: círculo branco de 44 px, uma de cada lado, no meio da foto, só no computador; o celular fica como estava (`public/piizu/assets/setas.css`). Não estilizar seta dentro da página. Toda mudança que serve para todas as páginas vai para todas.
- 29/12 12h30 (publicado a pedido do cliente) — botão "Voltar ao topo" igual nas sete páginas, sempre com as palavras, também no celular (`public/piizu/assets/topo.css`); os estrados ganharam o botão.

- 29/12 12h20 (publicado a pedido do cliente) — `/piso-vinilico/`: chamada do alto "Piso vinílico com a assinatura Kapazi." no lugar de "Piso vinílico Kapazi, Kapazi assina embaixo."; "Até 10 anos de garantia" segue igual.
- 29/12 13h10 (publicado a pedido do cliente) — `/piso-vinilico/`: vídeo novo do New Click (`video/newclick-encaixe-v1`): encaixe de perto, sala fechando e poucos móveis entrando. Simulação em 3D, cor Freijó.
- 29/12 14h (publicado a pedido do cliente) — `/piso-vinilico/`: vídeo novo da manta (`video/manta-piso-gasto-v1`): rolo de 2 m se abre sobre uma cerâmica gasta, três faixas cobrem a sala e entram poucos móveis. Simulação em 3D, cor Olmo.
- 29/12 15h (publicado a pedido do cliente) — `/piso-vinilico/`: vídeos coloridos: placa no Personalizado (`video/placa-colorida-v1`: Aquarela, Floral, Renda) e régua no Strongkap (`video/regua-colorida-v1`: Zurique, Vernonia, Marrakech). Simulações em 3D.
- 29/12 23h49 (publicado a pedido do cliente) — /piizu/: logo da Hummm! Pizzas no carrossel dos clientes (`assets/img/clientes/cliente-hummm-pizzas.webp`), primeiro da lista.
- 30/12 00h03 (publicado a pedido do cliente) — /piizu/: logo da Hummm! Pizzas trocado para as cores do tapete entregue, fundo preto com desenho amarelo e língua e PIZZAS em vermelho (`cliente-hummm-pizzas-preto.webp`).
- 30/12 00h49 (correção pedida pelo cliente) — /piizu/: a foto do Residencial La Défense não é Cleankap; saiu do quadro Cleankap e ficou só no carrossel do topo, sem nome de modelo (lista SO_TOPO), até o modelo ser confirmado.
- 30/12 09h34 (publicado a pedido do cliente) — /piizu/: foto do tapete da Hummm! Pizzas no carrossel do topo (8ª) e no quadro Tapetes Vinil Gold (7ª), `galeria/cli-hummm-pizzas.webp`, cortada para não mostrar o rosto de quem está na loja.
- 30/12 12h40 (publicado a pedido do cliente) — tapetes: "Tempo de vida útil" nas fichas da linha Dupla Função (Cleankap 6 anos ou mais; Waterkap, Waterkap Elite e Duo 4 anos ou mais) e "tempo de vida útil" no lugar de "dura" em /piizu/, /site/ e /condominios/. O slogan "seu investimento dura mais" ficou.

- 30/12 (publicado a pedido do cliente) — `/grama-sintetica/`: etiqueta "Foto real" em cada foto de verdade e "Imagem ilustrativa" nas de catálogo ou montadas (galeria, ambientes e esportes); "Vídeo ilustrativo" no vídeo do rolo; aviso do rodapé diz quais são (texto em `scripts/rodape.py`). Foto nova que não for real leva `il:true`.

- 30/12 (publicado a pedido do cliente) — `/grama-sintetica/`: a etiqueta das fotos de verdade passa a "Fotos reais", no plural, para não parecer que só aquela é real. As ilustrativas seguem iguais.
- 30/12 22h14 (publicado a pedido do cliente) — /piizu/ reorganizada: faixa e 2ª dobra (#dupla-funcao) com o vídeo do Cleankap v13 (trocar em data-video) e os modelos Dupla Função; #promocao agora junta a Promoção de Verão e o Tapete liso (#tapete-liso, vídeo v5 SEM LOGOTIPO) lado a lado; fotos do topo na ordem T-Car, BHS, Royal, Del Paine, Menegotti e DalPet; Rio Tejo (elevador) fora do topo (FORA_TOPO); aviso das outras linhas embaixo dos botões; vida útil do Cleankap "aproximadamente 6 anos".
- 30/12 23h03 (publicado a pedido do cliente) — /piizu/: topo só com as 7 primeiras fotos de TOPO (TOPO_MAX = 7; 999 volta todas); aviso das outras linhas com a setinha antes do convite; promoções acompanham a altura da tela do notebook; título "com o seu logotipo ou liso, sem logotipo".
- 30/12 23h09 (publicado a pedido do cliente) — /piizu/: logos do Colégio Niterói e da Lavish Concept na faixa de clientes.
- 30/12 23h30 (publicado a pedido do cliente) — /piizu/: as 23 cores no meio das duas promoções (.pr-k); "Como funciona:" (também em /condominios/); "com buracos e ainda causa risco do cliente tropeçar"; vídeo do Tapete liso v7 (aprovado).
- 30/12 23h47 (publicado a pedido do cliente) — /piizu/: convite "Somos muito além do tapete" em cápsula com borda cobre (.alem); logos dos clientes com o mesmo peso (arquivos -2, faixa mais alta), Art-Pão em grafite; topo com as 32 fotos escolhidas (TOPO_MAX = 32).
- 30/12 23h52 (publicado a pedido do cliente) — /piizu/: logo atual do Colégio Niterói (do site oficial), fundo branco.
- 31/12 00h54 (publicado, vídeo aprovado pelo cliente) — /piizu/#dupla-funcao: vídeo do Cleankap v19 no lugar do v13; texto ao lado igual ao do vídeo (3 vezes mais tempo de vida útil que o vinil; menos limpeza no hall; acesso de condomínios, hotéis...); a dobra cabe na tela do notebook.
- 31/12 01h01 (publicado a pedido do cliente) — /links/ (botões da bio): página no ar pela primeira vez, com um botão colorido e foto para cada linha com página, catálogo e WhatsApp geral. `?utm_source=facebook` troca a origem para Facebook.
- 31/12 01h06 (temporário) — /arquivos-31-12/: vídeos do liso v7 e do Cleankap v19 e as capas, só para o notebook baixar e publicar nas redes. Sem link em nenhuma página. Remover depois da publicação.
- 31/12 01h24 — /arquivos-31-12/ (temporária) retirada do ar: vídeos já publicados no Instagram e no Facebook.
- 31/12 08h56 (temporário) — /arquivos-31-12/: versões 4x5 do liso v7 e do Cleankap v19, para o feed do Facebook. Sem link em nenhuma página. Remover depois da publicação.
- 31/12 09h04 — /arquivos-31-12/ (temporária, vídeos 4x5) retirada do ar.
- 31/12 12h28 (publicado, aprovado pelo cliente) — /links/: botão verde no alto, "Fale com a gente agora / Conversa rápida pelo WhatsApp", com a mensagem "Olá! Vim pelo Instagram da pii-zü e quero conversar com vocês."
- 31/12 12h40 (publicado a pedido do cliente) — /links/: nova ordem (Dupla Função, Verão, liso, grama, Playkap, áreas molhadas, vinílico, elevador, estrados, Linha Home), sem o botão do catálogo (a Linha Home já leva a ele); cores do liso, áreas molhadas e estrados trocadas para vizinhos não se parecerem.
- 31/12 13h26 (publicado a pedido do cliente) — o cartão de estrados passa a se chamar "Lixeiras, containers, estrados e pallets" no quadro das outras linhas, nos rodapés, no /catalogo/ e em /links/. Endereço, foto e título da própria página iguais.
- 31/12 13h40 (publicado a pedido do cliente) — /estrados-pallets-lixeiras/: a página também passa a se chamar "Lixeiras, containers, estrados e pallets" (título, Google, prévia do link) e a seção vira "Containers de lixo". Endereço e mensagem do WhatsApp iguais.
- 31/12 (publicado, aprovado pelo cliente) — /fitas-e-seguranca/: página nova de fitas de demarcação e antiderrapantes, placas sinalizadoras (piso tátil) e Firekap, sem preço. Ligada nos rodapés, no quadro das outras linhas (?v=18), no /catalogo/, em /links/ e no sitemap.
- 31/12 (publicado a pedido do cliente) — /fitas-e-seguranca/: oferece também o orçamento de instalação das fitas e do piso tátil.
- 31/12 14h07 (publicado a pedido do cliente) — quadro das outras linhas em duas filas no computador, em todas as páginas (com número ímpar, a fila de baixo fica no centro); selo verde "Produção Sustentável" em /pisos-areas-molhadas/, /linha-home/ e /fitas-e-seguranca/.
- 31/12 (publicado a pedido do cliente) — /fitas-e-seguranca/: o piso tátil pode ser colado com cola de contato ou cola bicomponente para PVC.
- 31/12 14h28 (publicado a pedido do cliente) — quadro das outras linhas, em todas as páginas: nome maior na cor da linha, frase curta, botão colorido "Conhecer ..." com seta e a frase "Cada linha tem a sua própria página"; no celular, dois cartões por fila.
- 31/12 (publicado a pedido do cliente) — /fitas-e-seguranca/: carrossel de 8 fotos de chão real na primeira dobra (3 antiderrapante, 3 piso tátil, 2 demarcação), com o nome do produto na foto levando à parte dele na página.
- 31/12 (publicado a pedido do cliente) — `/carpetes/`: página nova do carpete Duo Ópera, com a mesma sala em três cores, vídeo real, ficha técnica e orçamento com instalação; ligada a rodapés, quadro das outras linhas, /links/, catálogo e sitemap.
- 31/12 (publicado a pedido do cliente) — /fitas-e-seguranca/ organizada: na primeira dobra, as 31 fotos do produto em uso, agrupadas (antiderrapante, demarcação, piso tátil), com três botões que pulam para o grupo; nas dobras de cada um, só os rolos e as placas; a mesma ordem no menu e no formulário.
- 31/12 (publicado a pedido do cliente) — /fitas-e-seguranca/: primeira dobra com 9 fotos em uso (3 de cada produto, na ordem), sem os três botões; as outras 22 na dobra nova "Fotos do produto em uso", depois da área do extintor.
- 31/12 15h17 (publicado a pedido do cliente) — piso vinílico e carpetes sempre juntos, o vinílico primeiro: /links/, quadro das outras linhas em todas as páginas e rodapés.
- 31/12 15h30 (publicado a pedido do cliente) — `/pisos-emborrachados/`: página nova (Liso, Moeda, Bus, Colmeia e Terra), com fotos da indústria junto de cada modelo e um carrossel só de instalações reais; ligada a rodapés, quadro das outras linhas, /links/, catálogo e sitemap.
- 31/12 15h40 (publicado a pedido do cliente) — /piizu/: carrossel de logos dos clientes maior; Cabeludo, Balbino's, Vadico e Hummm! em cartões mais largos; mais folga em Atos, Rede JB e CasaFruti; "Embalagens" do Cabeludo mais legível.
- 31/12 15h46 (publicado a pedido do cliente) — ordem nova das linhas em /links/ e no quadro das outras linhas (lixeiras por último; vinílico e carpetes na mesma fila); /piizu/: "Consultoria gratuita de contenção de sólidos e líquidos" no lugar de "Projetos de contenção...", no alto e ao lado do vídeo do Cleankap.
- 31/12 (publicado a pedido do cliente) — `/rubberkap/`: página nova do piso de borracha Rubberkap (Azul Brasil), com a parte de personalização, as seis cores e um carrossel só de fotos reais; ligada a rodapés, quadro das outras linhas, /links/, catálogo e sitemap.
- 31/12 16h15 (publicado a pedido do cliente) — /rubberkap/: página separada por espaço (playground e áreas kids, academia e CrossFit, instalação), 36 fotos reais escolhidas por ele, rostos desfocados, antes/durante/depois; imagens mais leves.
- 31/12 16h45 (publicado a pedido do cliente) — /rubberkap/: foto do pilates reenquadrada, com a cabeça da moça inteira; no celular, setas nos lados da foto, longe do rosto.
- 31/12 21h35 (publicado a pedido do cliente) — /piizu/#dupla-funcao: vídeo do Cleankap v25 (39 s) no lugar do v19, com a capa nova; ao lado, a linha "Muito mais que tapete" com links para vinílicos, carpetes e elevador.
- 31/12 21h44 (publicado a pedido do cliente) — /piizu/: descrição da foto do Waterkap Elite diz "trama chevron".
- 01/01 00h11 (publicado a pedido do cliente) — /piizu/#dupla-funcao: vídeo do Cleankap v32 (47 s) no lugar do v25, com a capa nova e o texto ao lado igual ao do vídeo.
- 01/01 00h21 (publicado a pedido do cliente) — /piizu/, fichas da Dupla Função: tempo de vida útil comparado ao tradicional vinil (PVC), 3 vezes mais no Cleankap e no Waterkap Elite, 2 vezes mais no Waterkap e no Duo (saíram os anos).
- 01/01 01h28 (publicado a pedido do cliente) — /piizu/#dupla-funcao: vídeo do Cleankap v33 no lugar do v32; ao lado, "tapete adequado na matéria-prima e nas dimensões, para shopping centers, condomínios, escolas e hospitais".
- 01/01 01h48 (publicado a pedido do cliente) — /piizu/#dupla-funcao: vídeo do Cleankap v35 no lugar do v33 ("mercados" e "alto tráfego"), com a capa nova e o texto ao lado igual.
- 01/01 11h22 (publicado a pedido do cliente) — /links/?utm_source=whatsapp (item do catálogo do WhatsApp): mensagens "Vim pelo catálogo do WhatsApp"; as 12 páginas de destino e o quadro das outras linhas levam a mesma origem. Instagram, Facebook e visita direta sem mudança; Tapete liso e Grama no Rolo seguem com a frase do anúncio.
- 01/01 (publicado a pedido do cliente) — `/pisos-areas-molhadas/`: garantia de 1 ano também no S-Kap (bloco do modelo, legendas dos selos de 12 meses e dúvida 12).

- 01/01/2027 (publicado a pedido do cliente) — `/piizu/`: logo do Colégio Niterói com prata no lugar do branco, como no Tapete entregue.
