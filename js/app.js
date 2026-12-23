(() => {
  'use strict';
  const S = window.SITE || {};
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)');
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

  // ---------- Dados do js/config.js ----------
  const preenchido = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));
  const mostrar = (chave, valor) => $$(`[data-se="${chave}"]`).forEach((e) => { e.hidden = !preenchido(valor); });
  const itens = (lista, textos) => lista.replaceChildren(...textos.map((t) => {
    const li = document.createElement('li');
    li.textContent = t;
    return li;
  }));

  if (S.whatsapp) {
    $$('[data-wa]').forEach((a) => {
      a.href = `https://wa.me/${S.whatsapp}${new URL(a.href).search}`;
    });
  }

  mostrar('endereco', S.endereco);
  mostrar('horario', S.horario);
  mostrar('mapa', S.mapa);
  if (S.endereco) document.getElementById('endereco').textContent = S.endereco;
  if (S.mapa) document.getElementById('abrir-mapa').href = S.mapa;
  if (preenchido(S.horario)) itens(document.getElementById('horario'), S.horario);

  const criar = (tag, texto, classe) => {
    const el = document.createElement(tag);
    if (texto) el.textContent = texto;
    if (classe) el.className = classe;
    return el;
  };
  const link = (href, texto) => {
    const el = criar('a', texto);
    el.href = href;
    el.target = '_blank';
    el.rel = 'noopener';
    return el;
  };

  if (Array.isArray(S.lojas)) {
    const frase = (lista) => { const t = lista.join(', '); return t.charAt(0).toUpperCase() + t.slice(1); };
    const montarLoja = (loja) => {
      const li = criar('li', '', loja.foto ? 'loja loja--foto' : 'loja');
      if (loja.foto) {
        const img = criar('img', '', 'loja__foto');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 960;
        img.height = 640;
        img.alt = `Entrada da loja ${loja.nome}`;
        img.src = `img/${loja.foto}`;
        li.append(img);
      }
      const texto = criar('div', '', 'loja__texto');
      texto.append(criar('h3', loja.nome));
      const local = [loja.andar, loja.box && `Box ${loja.box}`].filter(Boolean).join(', ');
      if (local) texto.append(criar('p', local, 'loja__local'));
      if (loja.frase) texto.append(criar('p', loja.frase));
      const vende = loja.vende || [];
      const corte = vende.length > 6 ? 4 : vende.length;
      if (vende.length) texto.append(criar('p', frase(vende.slice(0, corte))));
      if (vende.length > corte) {
        const mais = criar('details', '', 'loja__mais');
        mais.append(criar('summary', `Ver mais ${vende.length - corte} itens`), criar('p', frase(vende.slice(corte))));
        texto.append(mais);
      }
      const contatos = criar('p', '', 'loja__links');
      if (loja.instagram) contatos.append(link(loja.instagram, 'Instagram'));
      if (loja.whatsapp) contatos.append(link(`https://wa.me/${loja.whatsapp}`, 'WhatsApp'));
      [...contatos.children].forEach((el) => {
        el.className = 'botao botao--pequeno botao--contorno';
        el.setAttribute('aria-label', `${el.textContent} da loja ${loja.nome}`);
      });
      if (contatos.children.length) texto.append(contatos);
      li.append(texto);
      return li;
    };
    const lojas = S.lojas.map((dado) => (typeof dado === 'string' ? { nome: dado } : dado));
    const lista = document.getElementById('lista-lojas');
    const outras = document.getElementById('lista-outras');
    lista.replaceChildren(...lojas.filter((l) => l.foto).map(montarLoja));
    outras.replaceChildren(...lojas.filter((l) => !l.foto).map(montarLoja));
    lista.hidden = !lista.children.length;
    outras.parentElement.hidden = !outras.children.length;
    document.getElementById('titulo-outras').hidden = lista.hidden; // sem vitrine, "também" não faz sentido
    lista.closest('section').hidden = !S.lojas.length;
    $$('a[href="#lojas"]').forEach((el) => { el.hidden = !S.lojas.length; });
  }

  const gelae = S.gelae || {};
  const situacao = gelae.situacao === 'aberto' ? 'aberto' : 'em-breve';
  $$('[data-gelae]').forEach((e) => { e.hidden = e.dataset.gelae !== situacao; });
  if (gelae.instagram) $$('[data-gelae-insta]').forEach((a) => { a.href = gelae.instagram; });
  if (gelae.whatsapp) {
    $$('[data-gelae-whats]').forEach((a) => { a.href = `https://wa.me/${gelae.whatsapp}`; a.hidden = false; });
  }

  // ---------- Cardápio ----------
  const cardapio = gelae.cardapio || {};
  const comPreco = cardapio.mostrarPrecos !== false;
  const reais = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace('.', ','));
  const preco = (v) => {
    if (!comPreco || typeof v !== 'number') return [];
    const el = criar('span', '', 'preco');
    el.append(criar('small', 'R$'), ` ${reais(v)}`);
    return [el];
  };
  const desenhar = (id, classe, caixa) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('class', classe);
    svg.setAttribute('viewBox', caixa);
    svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `#p-${id}`);
    svg.append(use);
    return svg;
  };
  const copo = (sabor) => {
    const svg = desenhar('shake', 'copo', '124 34 172 452');
    svg.style.setProperty('--cor', sabor.cor || '');
    svg.style.setProperty('--calda', sabor.calda || sabor.cor || '');
    return svg;
  };
  const emLista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l[l.length - 1]}`);
  const gota = (sabor) => {
    const el = criar('span', '', 'gota');
    el.style.setProperty('--cor', sabor.cor || '');
    el.style.setProperty('--calda', sabor.calda || sabor.cor || '');
    return el;
  };
  if (preenchido(cardapio.itens)) {
    document.getElementById('cardapio-itens').replaceChildren(...cardapio.itens.map((item) => {
      const li = criar('li', '', 'item');
      if (item.desenho && document.getElementById(`p-${item.desenho}`)) {
        const nicho = criar('div', '', 'item__nicho');
        nicho.append(desenhar(item.desenho, 'item__arte', '80 50 240 446'));
        li.append(nicho);
      }
      const nome = criar('h3', item.nome);
      if (item.tamanho) nome.append(' ', criar('span', item.tamanho));
      const dl = criar('dl');
      Object.entries(item.detalhes || {}).forEach(([titulo, opcoes]) => {
        const linha = criar('div');
        linha.append(criar('dt', titulo), criar('dd', emLista(opcoes)));
        dl.append(linha);
      });
      const linhaNome = criar('div', '', 'item__nome');
      linhaNome.append(nome, ...preco(item.preco));
      const texto = criar('div', '', 'item__texto');
      texto.append(linhaNome, dl);
      li.append(texto);
      return li;
    }));
  }
  const shake = cardapio.milkshake || {};
  const saboresShake = shake.sabores || [];
  if (preenchido(shake.tamanhos)) {
    document.getElementById('shake-tamanhos').replaceChildren(...shake.tamanhos.map((t, i) => {
      const li = criar('li');
      // copos de vitrine: só para mostrar cores diferentes; todo sabor vale para todo tamanho
      const sabor = saboresShake[[2, 4, 0][i % 3]] || saboresShake[0];
      if (sabor) li.append(copo(sabor));
      li.append(criar('span', t.nome, 'shakes__tamanho'), ...preco(t.preco));
      return li;
    }));
  }
  if (saboresShake.length) {
    document.getElementById('shake-sabores').replaceChildren(...saboresShake.map((sabor) => {
      const li = criar('li');
      li.append(copo(sabor), sabor.nome);
      return li;
    }));
    document.getElementById('opcoes-shake').replaceChildren(...saboresShake.map((sabor, i) => {
      const rotulo = criar('label');
      const opcao = criar('input');
      opcao.type = 'radio';
      opcao.name = 'shake';
      opcao.value = sabor.nome;
      opcao.checked = i === 0;
      rotulo.append(opcao, gota(sabor), sabor.nome);
      return rotulo;
    }));
  }

  // Foto preenchida entra no lugar do desenho.
  Object.entries(S.fotos || {}).forEach(([chave, foto]) => {
    if (!foto.arquivo) return;
    $$(`[data-foto="${chave}"]`).forEach((lugar) => {
      const img = document.createElement('img');
      img.className = 'foto__img';
      img.alt = foto.descricao || '';
      img.decoding = 'async';
      if (chave !== 'fachada') img.loading = 'lazy';
      img.src = `img/${foto.arquivo}`;
      const quadro = document.createElement('picture');
      if (foto.celular) {
        const vertical = document.createElement('source');
        vertical.media = '(max-width: 47.99rem)';
        vertical.srcset = `img/${foto.celular}`;
        quadro.append(vertical);
      }
      quadro.append(img);
      const legenda = lugar.querySelector('figcaption');
      if (legenda) legenda.remove(); // "Projeto da loja" sai quando entra a foto de verdade
      const atual = lugar.querySelector('svg, img');
      // Nos eventos o desenho continua guardando o tamanho do espaço.
      if (atual && lugar.matches('.foto--eventos')) atual.style.visibility = 'hidden';
      else if (atual) atual.remove();
      lugar.prepend(quadro);
      lugar.hidden = false;
    });
  });

  // ---------- Menu do celular: fecha ao escolher, ao tocar fora ou com Esc ----------
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (e) => {
    if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });

  // ---------- Entrada única ----------
  const entradas = $$('[data-surge]');
  if (!menosMovimento.matches && 'IntersectionObserver' in window) {
    const olheiro = new IntersectionObserver((vistos) => {
      vistos.forEach((i) => {
        if (!i.isIntersecting) return;
        i.target.classList.add('visivel');
        olheiro.unobserve(i.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    entradas.forEach((e) => olheiro.observe(e));
  } else {
    entradas.forEach((e) => e.classList.add('visivel'));
  }

  // ---------- Barra do celular: aparece quando o botão da abertura sai da tela ----------
  const barra = document.querySelector('.barra');
  const botaoAbertura = document.querySelector('.abertura__acoes .botao');
  if ('IntersectionObserver' in window) {
    barra.classList.add('guardada'); // começa escondida, para não piscar ao abrir
    new IntersectionObserver(([i]) => barra.classList.toggle('guardada', i.isIntersecting)).observe(botaoAbertura);
  }

  // ---------- A serra que vira calda ----------
  // Só lê a posição da seção: a rolagem continua livre, e voltar desfaz a calda.
  const passagem = document.getElementById('passagem');
  if (!menosMovimento.matches) {
    let ultimo = -1;
    let agendado = false;
    const acompanhar = () => {
      agendado = false;
      const r = passagem.getBoundingClientRect();
      const alto = window.innerHeight;
      // 0 quando a seção chega a 75% da tela, 1 quando o fim dela encosta embaixo.
      const p = Math.min(1, Math.max(0, (alto * 0.75 - r.top) / (r.height - alto * 0.25)));
      if (p === ultimo) return; // fora da passagem não há nada a redesenhar
      ultimo = p;
      const trecho = (de, ate, forca = 1) => Math.min(1, Math.max(0, (p - de) / (ate - de))) ** forca;
      const por = (nome, v) => passagem.style.setProperty(nome, v.toFixed(4));
      por('--linha', trecho(0.1, 0.28));
      por('--volume', trecho(0.24, 0.31));
      por('--clara', trecho(0.28, 0.8, 1.1));
      por('--fundo', trecho(0.4, 0.5));
      por('--funda', trecho(0.42, 0.88, 1.1));
      por('--cone', trecho(0.42, 0.74, 0.8));
      por('--texto', trecho(0.76, 0.88));
    };
    const pedir = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(acompanhar);
    };
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir, { passive: true });
    acompanhar();
  }

  // ---------- Monte o seu Gelaê ----------
  const monte = document.getElementById('monte');
  const montagem = monte.querySelector('.monte__desenho');
  const escolhido = document.getElementById('escolhido');
  const valor = (nome) => monte.querySelector(`input[name="${nome}"]:checked`).value;
  const SABORES = { baunilha: 'de baunilha', chocolate: 'de chocolate', misto: 'mista' };
  const MARCAS = ['Ovomaltine', 'Ninho', 'Oreo']; // nomes próprios continuam com maiúscula
  const DUPLAS = { cb: 'chocolate e baunilha', cm: 'chocolate e misto', bm: 'baunilha e misto' };
  const montar = (comMovimento) => {
    const tipo = valor('tipo');
    const sabor = valor('sabor');
    const dupla = valor('dupla');
    const nomeShake = valor('shake');
    Object.assign(monte.dataset, { tipo, sabor, dupla });
    const cores = saboresShake.find((s) => s.nome === nomeShake);
    if (cores && cores.cor) {
      monte.style.setProperty('--shake-cor', cores.cor);
      monte.style.setProperty('--shake-calda', cores.calda || cores.cor);
    }
    escolhido.textContent = {
      casquinha: `Casquinha ${SABORES[sabor]}`,
      cestinha: `Cestinha de ${DUPLAS[dupla]}`,
      milkshake: `Milk-shake de ${MARCAS.includes(nomeShake) ? nomeShake : nomeShake.toLowerCase()}`
    }[tipo];
    if (!comMovimento || menosMovimento.matches) return;
    montagem.classList.remove('troca');
    void montagem.getBoundingClientRect();
    montagem.classList.add('troca');
  };
  monte.addEventListener('change', () => montar(true));
  montar(false);
})();
