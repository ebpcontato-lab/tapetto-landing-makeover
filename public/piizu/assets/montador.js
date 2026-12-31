/* Monte o seu Tapete: autoatendimento, um passo por tela, sem pagamento (23/12/2026).
   As cores vêm da lista CORES e o envio usa window.piizuEnvia, os dois na página. */
(function(){
  'use strict';
  var IMG = 'assets/img/';
  var LINHAS = [
    {id:'vinil-gold', txt:'Tráfego médio. Personalizado com o seu logo.', foto:'galeria/cli-boomway.webp'},
    {id:'vinil-at', txt:'Alto tráfego, para acessos de grande circulação.', foto:'galeria/tratada-F010.webp'},
    {id:'cleankap', txt:'Retém sujeira e água. Personalizado com o seu logo.', foto:'galeria/cli-condominio-royal.webp'},
    {id:'waterkap', txt:'Retém sujeira e água. Sem logo.', foto:'galeria/waterkap-passadeira-grafite.webp', semLogo:true},
    {id:'elite', txt:'Retém sujeira e água. O mais robusto da linha Waterkap. Sem logo.', foto:'galeria/elite-marrom-entrada.webp', semLogo:true},
    {id:'duo', txt:'Retém sujeira e água. Cinza com listras, sem logo.', foto:'galeria/duo-elevador.webp', semLogo:true},
    {id:'conectado', txt:'Réguas de alumínio com carpete, para ambiente corporativo.', foto:'conectado/conectado-porta-vidro.webp', semLogo:true},
    {id:'coco', txt:'Fibra natural, com o seu logo ou texto.', cor:'#b08a55'}
  ];
  var NAO_SEI = {id:'', nome:'Quero uma indicação', linha:'Quero uma indicação', cores:null};
  var VINIL = ['vinil-gold','vinil-at',''];
  /* "em" = linhas que aceitam a borda, conforme o catálogo Kapazi */
  var BORDAS = [
    {n:'Borda pintada', f:'borda-pintada', t:'Pintura de 3 cm na borda, com efeito moldura.', em:VINIL.concat('cleankap'), cortesia:true},
    {n:'Borda rebaixada', f:'borda-rebaixada', t:'Rebaixo de cerca de 3 cm no próprio vinil. Ajuda a evitar tropeços.', em:VINIL, cortesia:true},
    {n:'Borda Flex', f:'borda-flex', t:'Rampinha de PVC, para carrinhos, idosos e muito movimento.', em:VINIL.concat('cleankap','waterkap','elite','duo','conectado')},
    {n:'Borda vulcanizada', f:'borda-vulcanizada', t:'Vinil recortado e preenchido com outra cor.', em:VINIL},
    {n:'Borda Unik', f:'borda-unik', t:'Base de PVC lisa em volta do carpete.', em:['duo']},
    {n:'Sem borda', f:'borda-sem-borda', t:'Corte reto, com a mesma espessura em todo o Tapete.', em:VINIL.concat('cleankap','waterkap','elite','duo','conectado','coco'), so:true}
  ];
  var INDICA = 'Quero uma indicação';
  /* mesmas medidas e preços da seção Promoção de Verão */
  var PROMO = {'60x40':89, '80x40':118, '80x60':178, '100x60':222, '120x60':267, '100x80':296, '140x80':415};
  var LOCAIS = [
    ['Comércio ou empresa','Empresa ou comércio','come'], ['Condomínio','Condomínio','cond'],
    /* o cadastro só aceita os quatro lugares antigos: o nome certo vai na mensagem e nos detalhes */
    ['Hospital ou clínica','Empresa ou comércio','come'],
    ['Casa ou apartamento','Minha casa ou apartamento','resi'], ['Escola ou creche','Creche ou escola','esco']
  ];
  var TIPOS = ['image/png','image/jpeg','image/webp','application/pdf'], LIMITE = 5 * 1024 * 1024;

  var S = {linha:null, cor:'', bordas:[], medida:'', larg:'', comp:'', qtd:1, logo:null, logoDepois:false, liso:false, texto:'', nome:'', fone:'', bairro:'', local:null, obs:''};
  var passo = 'linha', prof = 0, editando = false, enviando = false, envio = {id:null, chave:null, logo:null, link:''}, urlLogo = '', espera = null, foco = null;

  function h(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function info(id){ return LINHAS.filter(function(l){ return l.id === id; })[0] || {}; }
  function cartela(id){ return CORES.filter(function(c){ return c.id === id; })[0]; }
  function podeLogo(){ return !S.linha || !info(S.linha.id).semLogo; }
  function bordasDe(){ var id = S.linha ? S.linha.id : ''; return BORDAS.filter(function(b){ return b.em.indexOf(id) !== -1; }); }
  function combina(){ var id = S.linha ? S.linha.id : ''; return VINIL.indexOf(id) !== -1 || id === 'cleankap'; }
  function passos(){
    var p = ['linha','cor'];
    if(bordasDe().length > 1) p.push('borda');
    p.push('medida');
    if(podeLogo()) p.push('arte');
    return p.concat('dados','resumo');
  }
  function reais(v){ return 'R$ ' + v; }
  /* O preço anunciado vale para Vinil Gold com a marca do cliente; borda pintada e
     rebaixada são cortesia. Qualquer outra borda ou Tapete liso vai para orçamento. */
  function preco(med){
    if(!S.linha || S.linha.id !== 'vinil-gold' || S.liso) return 0;
    var ok = S.bordas.every(function(n){ return n === 'Borda pintada' || n === 'Borda rebaixada'; });
    return ok ? PROMO[med] || 0 : 0;
  }
  function medida(){
    if(S.medida) return S.medida === INDICA ? 'Quero ajuda para medir' : S.medida + ' cm';
    return S.larg && S.comp ? S.larg + 'x' + S.comp + ' cm' : '';
  }
  function chaveMedida(){ return S.medida || S.larg + 'x' + S.comp; }
  function arte(){
    var t = [];
    if(S.logo) t.push('Logo: ' + S.logo.name);
    else if(S.logoDepois) t.push('Logo pelo WhatsApp');
    if(S.texto.trim()) t.push('Texto: ' + S.texto.trim());
    return S.liso ? 'Liso, sem logo e sem texto' : t.join(' · ');
  }

  /* ---------- telas ---------- */
  var raiz, corpo, pe, resumoPe, btOk;
  function cria(){
    raiz = document.createElement('div');
    raiz.className = 'mtd'; raiz.hidden = true;
    raiz.setAttribute('role','dialog'); raiz.setAttribute('aria-modal','true'); raiz.setAttribute('aria-label','Monte o seu próprio pedido');
    raiz.innerHTML = '<div class="mtd-cx"><div class="mtd-top"><div class="mtd-nav"><button type="button" data-a="volta">‹ Voltar</button><span aria-live="polite"></span><button type="button" data-a="fecha">Fechar</button></div><div class="mtd-bar"><i></i></div></div><div class="mtd-corpo"></div><div class="mtd-pe"><p></p><button type="button" class="mtd-ok" data-a="ok"></button></div></div>';
    document.body.appendChild(raiz);
    corpo = raiz.querySelector('.mtd-corpo'); pe = raiz.querySelector('.mtd-pe');
    resumoPe = pe.querySelector('p'); btOk = pe.querySelector('.mtd-ok');
    raiz.addEventListener('click', clique);
    raiz.addEventListener('input', digita);
    raiz.addEventListener('change', function(e){ if(e.target.type === 'file') escolheArquivo(e.target.files[0]); });
    raiz.addEventListener('keydown', teclas);
  }
  function titulo(t, s){ return '<h2 tabindex="-1">' + t + '</h2>' + (s ? '<p class="mtd-sub">' + s + '</p>' : ''); }
  function on(x){ return x ? ' on" aria-pressed="true' : '" aria-pressed="false'; }
  var TELA = {
    linha: function(){
      return titulo('Qual Tapete ou Capacho você quer?', 'Toque em uma opção.') + '<div class="mtd-g">' +
        LINHAS.map(function(l){
          var c = cartela(l.id);
          return '<button type="button" class="mtd-c' + on(S.linha && S.linha.id === l.id) + '" data-linha="' + l.id + '">' +
            (l.foto ? '<img src="' + IMG + l.foto + '" alt="" loading="lazy">' : '<span class="mtd-sf" style="background:' + l.cor + '"></span>') +
            '<b>' + h(c.nome) + '</b><small>' + h(l.txt) + '</small></button>';
        }).join('') +
        '<button type="button" class="mtd-c txt' + on(S.linha === NAO_SEI) + '" data-linha=""><b>Não sei, quero uma indicação</b><small>A gente indica o ideal para o seu acesso: condomínio, escola, comércio, escritório, igreja, hospital ou clínica.</small></button></div>';
    },
    cor: function(){
      var c = S.linha === NAO_SEI ? cartela('vinil-gold') : S.linha;
      var nota = S.linha === NAO_SEI ? 'Cores do Vinil Gold, como referência.' : c.nota;
      return titulo('Qual é a cor do fundo?', 'Pode variar um pouco de tela para tela.') +
        (c.foto ? '<img class="mtd-ft" src="' + c.foto + '" alt="Cartela de cores ' + h(c.nome) + '">' : '') +
        (c.cores.length ? '<div class="mtd-cs">' + c.cores.map(function(x){
          return '<button type="button" class="mtd-cor' + on(S.cor === x.n) + '" data-cor="' + h(x.n) + '"><span class="sw" style="' + (x.img ? 'background-image:url(' + x.img + ')' : 'background-color:' + x.hex) + '"></span>' + h(x.n) + '</button>';
        }).join('') + '</div>' : '<label class="mtd-l">De qual cor você gostou?<input type="text" data-c="cor" maxlength="60" value="' + h(S.cor) + '" placeholder="Ex.: azul"></label>') +
        '<p class="mtd-nt">' + h(nota) + '</p>';
    },
    borda: function(){
      var gold = S.linha && S.linha.id === 'vinil-gold';
      return titulo('Qual borda você prefere?', combina() ? 'Toque para escolher. Dá para combinar duas.' : 'Toque para escolher.') + '<div class="mtd-g">' +
        bordasDe().map(function(b){
          return '<div class="mtd-w"><button type="button" class="mtd-c' + on(S.bordas.indexOf(b.n) !== -1) + '" data-borda="' + h(b.n) + '"><img src="' + IMG + 'bordas/' + b.f + '.webp" alt="" loading="lazy"><b>' + h(b.n) + '</b><small>' + h(b.t) + '</small>' +
            (gold && b.cortesia ? '<em>Cortesia na Promoção de Verão</em>' : '') + '</button>' +
            '<button type="button" class="mtd-z" data-zoom="' + b.f + '" aria-label="Ampliar a foto: ' + h(b.n) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8.5v5M8.5 11h5"/></svg></button></div>';
        }).join('') +
        '<button type="button" class="mtd-c txt' + on(S.bordas[0] === INDICA) + '" data-borda="' + INDICA + '"><b>Não sei, quero uma indicação</b></button></div><p class="mtd-av" role="status"></p>';
    },
    medida: function(){
      return titulo('Qual é a medida?', 'Toque em uma medida ou digite a sua.') + '<div class="mtd-ms">' +
        Object.keys(PROMO).map(function(m){
          var p = preco(m);
          return '<button type="button" class="mtd-m' + on(S.medida === m) + '" data-medida="' + m + '"><b>' + m + ' cm</b>' + (p ? '<span>' + reais(p) + '</span>' : '') + '</button>';
        }).join('') +
        '<button type="button" class="mtd-m' + on(S.medida === INDICA) + '" data-medida="' + INDICA + '"><b>Não sei</b><span>Quero ajuda para medir</span></button></div>' +
        '<h3>Outra medida, em centímetros</h3><div class="mtd-2"><label class="mtd-l">Largura<input type="text" inputmode="numeric" data-c="larg" maxlength="5" value="' + h(S.larg) + '" placeholder="120"></label><label class="mtd-l">Comprimento<input type="text" inputmode="numeric" data-c="comp" maxlength="5" value="' + h(S.comp) + '" placeholder="80"></label></div><p class="mtd-av" role="status"></p>' +
        '<h3>Quantos Tapetes iguais?</h3><div class="mtd-q"><button type="button" data-q="-1" aria-label="Menos um">−</button><output aria-live="polite">' + S.qtd + '</output><button type="button" data-q="1" aria-label="Mais um">+</button></div>';
    },
    arte: function(){
      return titulo('O que vai escrito no Tapete?', 'Anexe o seu logo, escreva um texto, ou os dois.') +
        '<label class="mtd-up">' + (urlLogo ? '<img src="' + urlLogo + '" alt="">' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4m0 0L7 9m5-5l5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>') +
        '<span>' + (S.logo ? 'Logo escolhido. Toque para trocar.<small>' + h(S.logo.name) + '</small>' : 'Anexar o meu logo<small>Foto ou arquivo: JPG, PNG, WEBP ou PDF, até 5 MB</small>') + '</span><input type="file" accept="' + TIPOS.join(',') + '"></label><p class="mtd-av" role="status"></p>' +
        '<h3>Texto do Tapete</h3><textarea data-c="texto" aria-label="Texto do Tapete" maxlength="300" placeholder="Ex.: Padaria do João, Bem-vindo">' + h(S.texto) + '</textarea>' +
        '<h3>Ou escolha</h3><div class="mtd-ch"><button type="button" class="' + on(S.logoDepois) + '" data-arte="depois">Envio o logo pelo WhatsApp</button><button type="button" class="' + on(S.liso) + '" data-arte="liso">Quero liso, sem logo</button></div>';
    },
    dados: function(){
      return titulo('Para quem é o orçamento?', 'O bairro ajuda a calcular o frete.') +
        '<label class="mtd-l">Nome<input type="text" data-c="nome" autocomplete="name" maxlength="100" value="' + h(S.nome) + '"></label>' +
        '<label class="mtd-l">WhatsApp<input type="tel" data-c="fone" autocomplete="tel" maxlength="40" value="' + h(S.fone) + '" placeholder="(21) 90000-0000"></label>' +
        '<label class="mtd-l">Bairro e cidade<input type="text" data-c="bairro" maxlength="120" value="' + h(S.bairro) + '" placeholder="Tijuca, Rio de Janeiro"></label>' +
        '<h3>Para onde é o Tapete?</h3><div class="mtd-ch">' + LOCAIS.map(function(l, i){ return '<button type="button" class="' + on(S.local === i) + '" data-local="' + i + '">' + l[0] + '</button>'; }).join('') + '</div>' +
        '<h3>Quer contar mais alguma coisa?</h3><textarea data-c="obs" aria-label="Observação" maxlength="500" placeholder="Opcional">' + h(S.obs) + '</textarea>';
    },
    resumo: function(){
      var L = [['linha','Tapete',S.linha && S.linha.nome],['cor','Cor do fundo',S.cor],['borda','Borda',S.bordas.join(' + ')],['medida','Medida',medida() ? medida() + (S.qtd > 1 ? ' · ' + S.qtd + ' unidades' : '') : ''],['arte','Logo ou texto',arte()],['dados','Seus dados',[S.nome, S.fone, S.bairro].map(function(x){ return x.trim(); }).filter(Boolean).join(' · ')]];
      var ps = passos(), p = preco(chaveMedida());
      return titulo('Confira o seu Tapete', 'Está tudo certo? É só enviar. Você não paga nada agora.') +
        (mandaLogo() ? '<p class="mtd-lg"><b>Falta o seu logo!</b> O site não envia o arquivo. Depois de enviar o pedido, anexe o logo na conversa do WhatsApp.</p>' : '') + '<ul class="mtd-rs">' +
        L.filter(function(l){ return ps.indexOf(l[0]) !== -1; }).map(function(l){ return '<li><div><span>' + l[1] + '</span><b>' + h(l[2] || 'A combinar') + '</b></div><button type="button" data-troca="' + l[0] + '" aria-label="Trocar: ' + l[1] + '">Trocar</button></li>'; }).join('') + '</ul>' +
        (p ? '<div class="mtd-pr"><b>' + reais(p) + (S.qtd > 1 ? ' cada' : '') + '</b><br>Preço da Promoção de Verão, com o layout grátis. Frete conforme o bairro.</div>' : '<div class="mtd-pr">O valor vem no seu orçamento, pelo WhatsApp.</div>') +
        '<p class="mtd-nt">Ao enviar, o WhatsApp abre com o seu pedido pronto: é só tocar em enviar por lá.</p><p class="mtd-av" role="status"></p>';
    },
    fim: function(){
      return titulo('Pedido pronto!', 'Abrimos o WhatsApp com o resumo do seu Tapete. Toque em enviar por lá para a gente receber.') +
        (envio.link || !mandaLogo() ? '' : '<p class="mtd-lg"><b>Falta o seu logo!</b> Anexe o arquivo na conversa do WhatsApp.</p>') +
        '<p class="mtd-nt">O WhatsApp não abriu? Use o botão abaixo.</p>';
    }
  };
  function desenha(sobe){
    var ps = passos(), i = ps.indexOf(passo), fim = passo === 'fim';
    var y = corpo.scrollTop;
    corpo.innerHTML = TELA[passo]();
    corpo.scrollTop = sobe ? 0 : y;
    raiz.querySelector('.mtd-nav span').textContent = fim ? '' : 'Passo ' + (i + 1) + ' de ' + ps.length;
    raiz.querySelector('.mtd-bar i').style.width = (fim ? 100 : (i + 1) / ps.length * 100) + '%';
    raiz.querySelector('[data-a="volta"]').style.visibility = i === 0 || fim ? 'hidden' : '';
    rodape();
    if(sobe) corpo.querySelector('h2').focus({preventScroll:true});
  }
  function rodape(){
    var t = [];
    if(passo !== 'resumo' && passo !== 'fim'){
      if(S.linha) t.push(S.linha === NAO_SEI ? 'Linha a indicar' : S.linha.nome);
      if(S.cor) t.push(S.cor);
      if(S.bordas.length) t.push(S.bordas[0] === INDICA ? 'borda a indicar' : S.bordas.join(' + '));
      if(medida() && passo !== 'medida') t.push(medida());
    }
    resumoPe.textContent = t.join(' · ');
    var pula = {linha:!S.linha, cor:!S.cor, borda:!S.bordas.length, medida:!medida(), arte:!arte()}[passo];
    btOk.hidden = passo === 'linha' && !S.linha;
    btOk.textContent = passo === 'resumo' ? 'Enviar pelo WhatsApp' : passo === 'fim' ? 'Abrir o WhatsApp' : editando ? 'Salvar' : pula ? 'Pular' : 'Continuar';
    pe.style.display = btOk.hidden && !t.length ? 'none' : '';
  }

  /* ---------- navegação (o botão Voltar do celular também volta um passo) ---------- */
  function vai(p){ passo = p; prof++; history.pushState({mtd:p, prof:prof}, ''); desenha(true); }
  function avanca(){
    clearTimeout(espera); espera = null;
    if(editando){ editando = false; vai('resumo'); return; }
    var ps = passos(); vai(ps[Math.min(ps.indexOf(passo) + 1, ps.length - 1)]);
  }
  /* mostra a escolha marcada por um instante e passa sozinho para a próxima tela */
  function logo(){ clearTimeout(espera); espera = setTimeout(avanca, 260); }
  function volta(){
    clearTimeout(espera); espera = null;
    if(prof > 1){ history.back(); return; }
    var ps = passos(), i = ps.indexOf(passo);
    if(i > 0){ passo = ps[i - 1]; history.replaceState({mtd:passo, prof:prof}, ''); desenha(true); }
  }
  function abre(){
    if(!raiz) cria();
    foco = document.activeElement;
    raiz.hidden = false; document.body.style.overflow = 'hidden';
    if(passo === 'fim') passo = 'resumo';
    prof = 0; editando = false; vai(passo);
  }
  function esconde(){
    clearTimeout(espera); espera = null;
    raiz.hidden = true; document.body.style.overflow = ''; prof = 0;
    if(foco) foco.focus({preventScroll:true});
  }
  function fecha(){ if(enviando) return; var n = prof; esconde(); if(n) history.go(-n); }
  addEventListener('popstate', function(e){
    if(!raiz || raiz.hidden) return;
    if(enviando){ history.pushState({mtd:passo, prof:prof}, ''); return; }
    var st = e.state;
    if(st && st.mtd){ clearTimeout(espera); editando = false; prof = st.prof; passo = passos().indexOf(st.mtd) === -1 ? 'linha' : st.mtd; desenha(true); }
    else esconde();
  });
  function teclas(e){
    var lb = document.getElementById('lb');
    if(lb && !lb.hidden) return;
    if(e.key === 'Escape'){ fecha(); return; }
    if(e.key !== 'Tab') return;
    var f = [].filter.call(raiz.querySelectorAll('button,input,textarea'), function(x){ return x.offsetParent && !x.disabled && x.style.visibility !== 'hidden'; });
    var a = f[0], z = f[f.length - 1];
    if(e.shiftKey && (document.activeElement === a || !f.includes(document.activeElement))){ e.preventDefault(); z.focus(); }
    else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); }
  }

  /* ---------- escolhas ---------- */
  function aviso(t){ var a = corpo.querySelector('.mtd-av'); if(a){ a.textContent = t; if(t) a.scrollIntoView({block:'nearest'}); } }
  function clique(e){
    var b = e.target.closest('button');
    if(!b){ return; }
    if(enviando) return;
    var d = b.dataset;
    if(d.a === 'volta') return volta();
    if(d.a === 'fecha') return fecha();
    if(d.a === 'ok') return passo === 'resumo' ? envia() : passo === 'fim' ? abreWhats() : confere();
    if(d.zoom){
      var bs = bordasDe();
      window.piizuLb(bs.map(function(x){ return {src:IMG + 'bordas/' + x.f + '.webp', alt:x.n}; }), bs.findIndex(function(x){ return x.f === d.zoom; }));
      return;
    }
    if(d.linha !== undefined){
      var nova = d.linha ? cartela(d.linha) : NAO_SEI;
      if(nova !== S.linha){
        S.linha = nova; editando = false;
        /* a cor e a borda só continuam se existirem na linha nova */
        var cs = nova === NAO_SEI ? cartela('vinil-gold').cores : nova.cores;
        if(!cs.some(function(c){ return c.n === S.cor; })) S.cor = cs.length === 1 ? cs[0].n : '';
        var bd = bordasDe().map(function(x){ return x.n; });
        S.bordas = bd.length === 1 ? bd : S.bordas.filter(function(n){ return n === INDICA || bd.indexOf(n) !== -1; }).slice(0, combina() ? 2 : 1);
      }
      desenha(); return logo();
    }
    if(d.cor !== undefined){ S.cor = d.cor; desenha(); return logo(); }
    if(d.borda){ return escolheBorda(d.borda); }
    if(d.medida){ S.medida = d.medida; S.larg = S.comp = ''; desenha(); return; }
    if(d.q){ S.qtd = Math.max(1, Math.min(999, S.qtd + +d.q)); corpo.querySelector('output').textContent = S.qtd; return; }
    if(d.arte){
      if(d.arte === 'liso'){ S.liso = !S.liso; if(S.liso){ S.logoDepois = false; tiraLogo(); S.texto = ''; } }
      else { S.logoDepois = !S.logoDepois; if(S.logoDepois){ S.liso = false; tiraLogo(); } }
      return desenha();
    }
    if(d.local){ S.local = S.local === +d.local ? null : +d.local; return desenha(); }
    if(d.troca){ editando = true; return vai(d.troca); }
  }
  function escolheBorda(n){
    var i = S.bordas.indexOf(n), sozinha = n === INDICA || n === 'Sem borda' || !combina();
    if(i !== -1){ S.bordas.splice(i, 1); return desenha(); }
    if(sozinha) S.bordas = [n];
    else {
      var par = S.bordas.filter(function(x){ return x !== INDICA && x !== 'Sem borda'; });
      if(par.length === 2){ aviso('Dá para combinar até duas bordas. Toque em uma já escolhida para tirar.'); return; }
      S.bordas = par.concat(n);
    }
    desenha();
    if(sozinha) logo();
  }
  function digita(e){
    var c = e.target.dataset.c; if(!c) return;
    if(c === 'larg' || c === 'comp'){
      e.target.value = e.target.value.replace(/\D/g, '');
      if(S.medida){ S.medida = ''; [].forEach.call(corpo.querySelectorAll('.mtd-m'), function(b){ b.classList.remove('on'); b.setAttribute('aria-pressed','false'); }); }
    }
    S[c] = e.target.value;
    if(c === 'texto' && S.liso && S.texto.trim()){ S.liso = false; var l = corpo.querySelector('[data-arte="liso"]'); l.classList.remove('on'); l.setAttribute('aria-pressed','false'); }
    if(c === 'larg' || c === 'comp') aviso(S.larg && S.comp ? 'Seu Tapete: ' + metros(S.larg) + ' de largura por ' + metros(S.comp) + ' de comprimento.' : '');
    rodape();
  }
  function metros(cm){ return (+cm / 100).toFixed(2).replace('.', ',') + ' m'; }
  function confere(){
    if(passo === 'medida' && !S.medida && !!S.larg !== !!S.comp) return aviso('Falta ' + (S.larg ? 'o comprimento' : 'a largura') + '.');
    if(passo === 'medida' && !S.medida && S.larg && (+S.larg < 10 || +S.comp < 10)) return aviso('Confira a medida: ela é em centímetros. 1 metro = 100.');
    avanca();
  }
  function tiraLogo(){ S.logo = null; if(urlLogo) URL.revokeObjectURL(urlLogo); urlLogo = ''; }
  function escolheArquivo(f){
    if(!f) return;
    var ruim = TIPOS.indexOf(f.type) === -1 ? 'Esse tipo de arquivo não vai por aqui.' : f.size > LIMITE ? 'Esse arquivo passa de 5 MB.' : '';
    tiraLogo(); S.liso = false; S.logoDepois = !!ruim;
    if(!ruim){ S.logo = f; if(f.type !== 'application/pdf') urlLogo = URL.createObjectURL(f); }
    desenha();
    if(ruim) aviso(ruim + ' Sem problema: já marcamos para você enviar pelo WhatsApp.');
  }

  /* ---------- envio ---------- */
  async function sobeLogo(){
    if(!S.logo) return '';
    if(envio.logo === S.logo && envio.link) return envio.link;
    envio.logo = S.logo; envio.link = '';
    var ctrl = new AbortController(), t = setTimeout(function(){ ctrl.abort(); }, 25000);
    try{
      var r = await fetch('/api/public/logos', {method:'POST', headers:{'Content-Type':S.logo.type}, body:S.logo, signal:ctrl.signal});
      var j = r.ok ? await r.json() : null;
      if(j && j.path) envio.link = new URL(j.path, location.origin).href;
    }catch(_){ /* sem link: a mensagem avisa que o logo vai na conversa */ }
    clearTimeout(t);
    return envio.link;
  }
  /* o cliente tem um logo para mandar, escolhido aqui ou prometido para depois */
  function mandaLogo(){ return podeLogo() && !S.liso && !!(S.logo || S.logoDepois); }
  function itens(link){
    var p = preco(chaveMedida()), L = [['Tapete', S.linha ? S.linha.nome : 'a combinar'], ['Cor do fundo', S.cor || 'a combinar']];
    L.push(['Borda', S.bordas.join(' + ') || 'a combinar'], ['Medida', medida() || 'a combinar'], ['Quantidade', S.qtd]);
    if(p) L.push(['Preço da Promoção de Verão', reais(p) + (S.qtd > 1 ? ' cada' : '')]);
    if(podeLogo()){
      if(S.liso) L.push(['Logo', 'liso, sem logo e sem texto']);
      else {
        L.push(['Logo', link || (S.logo || S.logoDepois ? 'vou anexar aqui na conversa' : 'não anexei')]);
        if(S.texto.trim()) L.push(['Texto do Tapete', S.texto.trim()]);
      }
    }
    if(S.obs.trim()) L.push(['Observação', S.obs.trim()]);
    return L;
  }
  var whats = '';
  function abreWhats(){ if(!window.open(whats, '_blank')) location.href = whats; }
  async function envia(){
    var chave = JSON.stringify([S, S.logo && [S.logo.name, S.logo.size, S.logo.lastModified]]);
    if(chave !== envio.chave){ envio.chave = chave; envio.id = crypto.randomUUID(); }
    enviando = true; btOk.disabled = true; btOk.textContent = 'Preparando…';
    var local = S.local === null ? null : LOCAIS[S.local];
    var r = await window.piizuEnvia({
      id: envio.id,
      prepara: async function(){
        var link = await sobeLogo(), L = itens(link), D = [];
        if(S.nome.trim()) D.push(['Nome', S.nome.trim()]);
        if(S.fone.trim()) D.push(['WhatsApp', S.fone.trim()]);
        if(S.bairro.trim()) D.push(['Bairro', S.bairro.trim()]);
        if(local) D.push(['Para onde é', local[0]]);
        var txt = function(X){ return X.map(function(x){ return x[0] + ': ' + x[1]; }).join('\n'); };
        return {
          msg: 'Olá! Montei o meu Tapete na página de tapetes da pii-zü Pisos e quero um orçamento.\n\n' + txt(L.concat(D)),
          payload: {name:S.nome.trim(), phone:S.fone.trim(), city:S.bairro.trim(), place:local ? local[1] : 'Empresa ou comércio', timeframe:'Sem data definida',
            details:('Montado no site.\n' + (local ? 'Para onde é: ' + local[0] + '.\n' : 'Local não informado.\n') + txt(L)).slice(0, 2000), solution:local ? local[2] : 'come', material:'per', product:'tapete'}
        };
      }
    });
    whats = r.waUrl;
    enviando = false; btOk.disabled = false; passo = 'fim'; desenha(true);
  }

  document.addEventListener('click', function(e){ if(e.target.closest && e.target.closest('[data-montar]')){ e.preventDefault(); abre(); } });
})();
