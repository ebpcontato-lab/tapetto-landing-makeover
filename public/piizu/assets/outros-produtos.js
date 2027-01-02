/* Quadro "Já conhece as nossas outras linhas de atuação?", no fim de cada página.
   Uso na página: <section class="op" id="outros-produtos" data-pagina="grama"></section>
   Cada página mostra todos os produtos da lista, menos o dela (data-pagina = id).
   Página nova no ar: acrescentar UMA linha aqui, com duas fotos em img/outros/
   (nome-768x576.webp para o computador e nome-480x600.webp, em pé, para o celular), e
   aumentar o ?v= deste arquivo nas páginas. Nunca pôr produto cuja página não está no ar.
   texto = frase curta que desperta curiosidade (só no computador); botao = verbo e o nome do
   produto; cor = a cor da linha (tx: a cor da letra, se a branca não servir).
   ORDEM ditada (31/12 15h41): tapetes, grama, Playkap, Rubberkap, áreas molhadas, piso vinílico e carpetes, elevador, Linha Home,
   emborrachados, fitas e, sempre por último, lixeiras. */
(function(){
'use strict';
var PRODUTOS = [
  {id:'tapetes', url:'/piizu/',           foto:'tapetes', alt:'Tapete personalizado vinho com o logo da DentalUni na recepção', nome:'Tapetes e Capachos personalizados', texto:'Já imaginou o seu logotipo na porta do seu negócio?', botao:'Conhecer os Tapetes', cor:'#C24A00'},
  {id:'grama',   url:'/grama-sintetica/', foto:'grama',   alt:'Grama sintética em volta da piscina',                            nome:'Grama sintética Kapazi',             texto:'Verde o ano inteiro, do quintal ao campo.', botao:'Conhecer as gramas', cor:'#1F7A2E'},
  {id:'playkap', url:'/playkap/',         foto:'playkap-v3', alt:'Amarelinha colorida de mãos e pés no piso Playkap verde', nome:'Piso modular Playkap Kapazi',        texto:'O piso colorido que se encaixa e convida para brincar.', botao:'Conhecer o Playkap', cor:'#54277A'},
  {id:'rubberkap', url:'/rubberkap/', foto:'rubberkap-v2', alt:'Playground de condomínio com brinquedos de madeira sobre piso de borracha Rubberkap escuro com pontos coloridos', nome:'Piso de borracha Rubberkap Kapazi', texto:'Playground, escola ou academia: já imaginou com o seu tema?', botao:'Conhecer o Rubberkap', cor:'#25348C'},
  {id:'area-molhada', url:'/pisos-areas-molhadas/', foto:'area-molhada-v2', alt:'Piso vazado cinza no entorno de uma piscina', nome:'Pisos para piscinas, saunas e demais áreas molhadas', texto:'A água passa pelo piso e a caminhada continua firme.', botao:'Conhecer os pisos', cor:'#0A57C8'},
  {id:'piso-vinilico', url:'/piso-vinilico/', foto:'piso-vinilico', alt:'Quarto claro com piso vinílico cara de madeira', nome:'Piso vinílico Kapazi', texto:'Parece madeira, mas é vinílico. Veja de perto.', botao:'Conhecer o piso vinílico', cor:'#85591C'},
  {id:'carpetes', url:'/carpetes/', foto:'carpetes', alt:'Sala de espera com carpete bege e poltronas laranja', nome:'Carpetes alto padrão Kapazi', texto:'A mesma sala em três cores. Qual combina com a sua?', botao:'Conhecer os carpetes', cor:'#6A5D4D'},
  {id:'liftkap', url:'/capa-de-elevador/', foto:'liftkap-v3', alt:'Cabine de elevador com a capa Liftkap grafite nas paredes',      nome:'Capa de elevador Liftkap Kapazi',   texto:'O que protege as paredes do seu elevador de serviço?', botao:'Conhecer a Liftkap', cor:'#3A3D42'},
  {id:'linha-home', url:'/linha-home/',   foto:'catalogo', alt:'Capacho colorido na porta de uma casa', nome:'Linha Home Kapazi', texto:'Um detalhe para cada canto da sua casa.', botao:'Conhecer a Linha Home', cor:'#7D1D3F'},
  {id:'emborrachados', url:'/pisos-emborrachados/', foto:'emborrachados-v2', alt:'Academia com piso emborrachado preto instalado, com relevo de moedas', nome:'Pisos emborrachados Kapazi', texto:'Academia, oficina ou rampa: qual deles é o do seu espaço?', botao:'Conhecer os emborrachados', cor:'#0E5A63'},
  {id:'fitas-seguranca', url:'/fitas-e-seguranca/', foto:'fitas-seguranca', alt:'Caminho de piso tátil amarelo sobre piso escuro', nome:'Fitas e segurança Kapazi', texto:'Fitas e placas que sinalizam e trazem segurança ao piso.', botao:'Conhecer as fitas', cor:'#FFC20E', tx:'#1F1813'},
  {id:'estrados-lixeiras', url:'/estrados-pallets-lixeiras/', foto:'estrados-lixeiras', alt:'Lixeiras com pedal em amarelo, azul, vermelho e verde', nome:'Lixeiras, containers, estrados e pallets', texto:'Cada coisa no seu lugar, do escritório ao depósito.', botao:'Conhecer as lixeiras', cor:'#17181A'}
];
var q = document.getElementById('outros-produtos');
if(!q) return;
/* opcional, por página: data-ordem="id,id" põe esses primeiro, nessa ordem (os outros seguem
   depois). A foto de cada produto
   é uma só, a mesma em todas as páginas (Zeca 31/12) */
var ordem = (q.getAttribute('data-ordem') || '').split(',').filter(Boolean);
if(ordem.length){
  var pos = function(p){ var i = ordem.indexOf(p.id); return i < 0 ? ordem.length + PRODUTOS.indexOf(p) : i; };
  PRODUTOS = PRODUTOS.map(function(p){ return [pos(p), p]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(x){ return x[1]; });
}
/* piso vinílico e carpetes sempre juntos e na mesma fila, no celular (dois por fila) e no
   computador (duas filas): enquanto a conta não der, o produto seguinte sobe para antes dos dois */
PRODUTOS = PRODUTOS.filter(function(p){ return p.id !== q.getAttribute('data-pagina'); });
var v = PRODUTOS.map(function(p){ return p.id; }).indexOf('piso-vinilico');
if(v >= 0 && PRODUTOS[v + 1] && PRODUTOS[v + 1].id === 'carpetes'){
  while((v % 2 || v + 1 === Math.ceil(PRODUTOS.length / 2)) && PRODUTOS[v + 2]) PRODUTOS.splice(v++, 0, PRODUTOS.splice(v + 1, 1)[0]);
}
/* quem veio do Instagram, do catálogo do WhatsApp ou do anúncio do Google continua com a mensagem própria na página seguinte */
var google = /[?&]((gclid|gbraid|wbraid)=|canal=google(&|$))/i.test(location.search);
var canal = /[?&](gclid|gbraid|wbraid)=/i.test(location.search) ? null : /[?&]utm_source=(instagram|whatsapp)(&|$)/i.exec(location.search);
q.setAttribute('aria-label', 'Nossas outras linhas de atuação');
q.innerHTML = '<div class="wrap"><h2>Já conhece as nossas <em>outras linhas de atuação?</em></h2><p class="op-s"><span class="op-n">pii-zü Pisos:</span> seu piso em nossas mãos</p><p class="op-p">Cada linha tem a sua própria página, com fotos e modelos. Escolha uma e entre.</p><div class="op-l">' +
  PRODUTOS.map(function(p){
    var f = '/piizu/assets/img/outros/' + p.foto;
    return '<a class="op-c" style="--op-cor:' + p.cor + (p.tx ? ';--op-tx:' + p.tx + ';--op-nome:' + p.tx : '') + '" href="' + p.url + (canal ? '?utm_source=' + canal[1].toLowerCase() : google ? '?canal=google' : '') + '">' +
      '<div class="op-f"><picture><source media="(max-width:999px)" srcset="' + f + '-480x600.webp"><img src="' + f + '-768x576.webp" alt="' + p.alt + '" width="768" height="576" loading="lazy"></picture></div>' +
      '<div class="op-t"><b>' + p.nome + '</b><span>' + p.texto + '</span><i>' + p.botao + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></i></div></a>';
  }).join('') + '</div></div>';
var lista = q.querySelector('.op-l');
lista.style.setProperty('--op-col', Math.ceil(lista.children.length / 2));
})();
