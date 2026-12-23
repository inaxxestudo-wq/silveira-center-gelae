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

  if (Array.isArray(S.lojas)) {
    const lista = document.getElementById('lista-lojas');
    itens(lista, S.lojas);
    lista.closest('section').hidden = !S.lojas.length;
    $$('a[href="#lojas"]').forEach((a) => { a.hidden = !S.lojas.length; });
  }

  const gelae = S.gelae || {};
  const situacao = gelae.situacao === 'aberto' ? 'aberto' : 'em-breve';
  $$('[data-gelae]').forEach((e) => { e.hidden = e.dataset.gelae !== situacao; });
  if (gelae.instagram) $$('[data-gelae-insta]').forEach((a) => { a.href = gelae.instagram; });
  if (gelae.whatsapp) {
    $$('[data-gelae-whats]').forEach((a) => { a.href = `https://wa.me/${gelae.whatsapp}`; a.hidden = false; });
  }
  const shakes = (gelae.cardapio && gelae.cardapio.milkshakes) || [];
  if (shakes.length) document.getElementById('nota-shake').textContent = `Sabores: ${shakes.join(', ')}.`;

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
      const desenho = lugar.querySelector('svg');
      if (desenho) {
        // Na abertura e nos eventos o desenho continua guardando o tamanho do espaço.
        if (lugar.matches('.foto--abertura, .foto--eventos')) desenho.style.visibility = 'hidden';
        else desenho.remove();
      }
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
  const TIPOS = { casquinha: 'Casquinha', cestinha: 'Cestinha' };
  const SABORES = { baunilha: 'de baunilha', chocolate: 'de chocolate', misto: 'mista' };
  const montar = (comMovimento) => {
    const tipo = valor('tipo');
    const sabor = valor('sabor');
    monte.dataset.tipo = tipo;
    monte.dataset.sabor = sabor;
    escolhido.textContent = tipo === 'milkshake' ? 'Milkshake' : `${TIPOS[tipo]} ${SABORES[sabor]}`;
    if (!comMovimento || menosMovimento.matches) return;
    montagem.classList.remove('troca');
    void montagem.getBoundingClientRect();
    montagem.classList.add('troca');
  };
  monte.addEventListener('change', () => montar(true));
  montar(false);
})();
