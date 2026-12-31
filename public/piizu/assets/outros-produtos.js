/* Quadro "Já conhece as nossas outras linhas de atuação?", no fim de cada página.
   Uso na página: <section class="op" id="outros-produtos" data-pagina="grama"></section>
   Cada página mostra todos os produtos da lista, menos o dela (data-pagina = id).
   Página nova no ar: acrescentar UMA linha aqui, com duas fotos em img/outros/
   (nome-768x576.webp para o computador e nome-480x600.webp, em pé, para o celular), e
   aumentar o ?v= deste arquivo nas páginas. Nunca pôr produto cuja página não está no ar.
   Fotos vizinhas não podem ter a mesma cor dominante. A ordem da lista já cuida disso em
   todas as páginas: grama nunca ao lado de áreas molhadas nem do Playkap (verde), e Liftkap
   nunca ao lado de áreas molhadas (cinza). Ao mudar a ordem, conferir cada página. */
(function(){
'use strict';
var PRODUTOS = [
  {id:'tapetes', url:'/piizu/',           foto:'tapetes', alt:'Tapete personalizado vinho com o logo da DentalUni na recepção', nome:'Tapetes e Capachos personalizados', texto:'Com a sua marca, para o seu negócio e condomínio.', botao:'Conheça os Tapetes'},
  {id:'grama',   url:'/grama-sintetica/', foto:'grama',   alt:'Grama sintética em volta da piscina',                            nome:'Grama sintética Kapazi',             texto:'Para quintais, piscinas, áreas kids, campo e quadra.', botao:'Conheça as gramas'},
  {id:'piso-vinilico', url:'/piso-vinilico/', foto:'piso-vinilico', alt:'Quarto claro com piso vinílico cara de madeira', nome:'Piso vinílico Kapazi', texto:'Para casas, escritórios, clínicas e comércios.', botao:'Conheça o vinílico'},
  {id:'liftkap', url:'/capa-de-elevador/', foto:'liftkap-v3', alt:'Cabine de elevador com a capa Liftkap grafite nas paredes',      nome:'Capa de elevador Liftkap Kapazi',   texto:'Para condomínios, hospitais, clínicas e prédios corporativos.', botao:'Conheça a Liftkap'},
  {id:'linha-home', url:'/linha-home/',   foto:'catalogo', alt:'Capacho colorido na porta de uma casa', nome:'Linha Home Kapazi', texto:'Tapetes, Passadeiras e toalhas de mesa para a sua casa.', botao:'Conheça a Linha Home'},
  {id:'playkap', url:'/playkap/',         foto:'playkap-v3', alt:'Amarelinha colorida de mãos e pés no piso Playkap verde', nome:'Piso modular Playkap Kapazi',        texto:'Para playgrounds, áreas kids e pátios de escolas e condomínios.', botao:'Conheça o Playkap'},
  {id:'fitas-seguranca', url:'/fitas-e-seguranca/', foto:'fitas-seguranca', alt:'Caminho de piso tátil amarelo sobre piso escuro', nome:'Fitas e segurança Kapazi', texto:'Fitas de demarcação, antiderrapantes e placas sinalizadoras.', botao:'Conheça a linha'},
  {id:'area-molhada', url:'/pisos-areas-molhadas/', foto:'area-molhada-v2', alt:'Piso vazado cinza no entorno de uma piscina', nome:'Pisos para piscinas, saunas e demais áreas molhadas', texto:'Para entorno de piscina, vestiário, sauna e banheiro.', botao:'Conheça os pisos'},
  {id:'estrados-lixeiras', url:'/estrados-pallets-lixeiras/', foto:'estrados-lixeiras', alt:'Lixeiras com pedal em amarelo, azul, vermelho e verde', nome:'Lixeiras, containers, estrados e pallets', texto:'Para condomínios, comércios, cozinhas e depósitos.', botao:'Conheça a linha'}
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
/* quem veio do Instagram continua com a mensagem própria do WhatsApp na página seguinte */
var insta = /[?&]utm_source=instagram(&|$)/i.test(location.search) && !/[?&](gclid|gbraid|wbraid)=/i.test(location.search);
q.setAttribute('aria-label', 'Nossas outras linhas de atuação');
q.innerHTML = '<div class="wrap"><h2>Já conhece as nossas <em>outras linhas de atuação?</em></h2><p class="op-s"><span class="op-n">pii-zü Pisos:</span> seu piso em nossas mãos</p><div class="op-l">' +
  PRODUTOS.filter(function(p){ return p.id !== q.getAttribute('data-pagina'); }).map(function(p){
    var f = '/piizu/assets/img/outros/' + p.foto;
    return '<a class="op-c" href="' + p.url + (insta ? '?utm_source=instagram' : '') + '">' +
      '<div class="op-f"><picture><source media="(max-width:999px)" srcset="' + f + '-480x600.webp"><img src="' + f + '-768x576.webp" alt="' + p.alt + '" width="768" height="576" loading="lazy"></picture></div>' +
      '<div class="op-t"><b>' + p.nome + '</b><span>' + p.texto + '</span><i>' + p.botao + '</i></div></a>';
  }).join('') + '</div></div>';
var lista = q.querySelector('.op-l');
lista.style.setProperty('--op-col', Math.ceil(lista.children.length / 2));
})();
