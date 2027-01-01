// Feliz Ano Novo 2027 — presente → biscoito da sorte → mensagem (português e inglês)
// Idioma: ?lang=pt|en → escolha guardada no aparelho → idioma do navegador
//         (aparelho em português abre em português; qualquer outro idioma abre em inglês)
// Link personalizado: ?para=Nome&m=1..5   (m define a mensagem; sem m, sorteia uma vez e guarda no aparelho)
(function () {
  'use strict';

  const IDIOMAS = window.TEXTOS || {};
  const MENSAGENS = window.MENSAGENS || {};
  const LINK_PUBLICO = 'https://jefmaeda.github.io/feliz-ano-novo/';
  const CHAVE_FRASE = 'feliz-ano-novo:frase';
  const MAX_NOME = 40;
  const TOTAL_FRASES = (MENSAGENS.pt && MENSAGENS.pt.length) || 0;

  const passoPresente = document.getElementById('passoPresente');
  const passoFesta = document.getElementById('passoFesta');
  const btnPresente = document.getElementById('btnPresente');
  const dicaPresente = document.getElementById('dicaPresente');
  const paraNome = document.getElementById('paraNome');
  const tituloFesta = document.getElementById('tituloFesta');
  const biscoitoArea = document.getElementById('biscoitoArea');
  const btnBiscoito = document.getElementById('btnBiscoito');
  const dicaBiscoito = document.getElementById('dicaBiscoito');
  const resultado = document.getElementById('resultado');
  const fraseEl = document.getElementById('frase');
  const btnCompartilhar = document.getElementById('btnCompartilhar');
  const btnCopiar = document.getElementById('btnCopiar');
  const btnFogos = document.getElementById('btnFogos');
  const estrelas = document.getElementById('estrelas');
  const botoesIdioma = document.querySelectorAll('.idioma');

  if (!btnPresente || !passoPresente || !passoFesta || !IDIOMAS.pt || !IDIOMAS.en || !TOTAL_FRASES) return;

  // ---------- parâmetros do link (?para=Nome&m=3&lang=en) ----------
  const params = new URLSearchParams(window.location.search);
  const nome = limparNome(params.get('para'));
  let idioma = (window.IDIOMA && window.IDIOMA.detectar(params)) || 'pt';
  if (!IDIOMAS[idioma] || !MENSAGENS[idioma]) idioma = 'pt';
  const indiceFrase = escolherFrase(Number(params.get('m')));

  function textos() { return IDIOMAS[idioma]; }
  function frases() { return MENSAGENS[idioma]; }

  function limparNome(valor) {
    if (typeof valor !== 'string') return '';
    return valor
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_NOME);
  }

  function lerStorage(chave) {
    try { return window.localStorage.getItem(chave); } catch (erro) { return null; }
  }
  function gravarStorage(chave, valor) {
    try { window.localStorage.setItem(chave, String(valor)); } catch (erro) { /* modo privado etc. */ }
  }

  function sorteioInteiro(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const numeros = new Uint32Array(1);
      const limite = Math.floor(0xffffffff / max) * max;
      do { window.crypto.getRandomValues(numeros); } while (numeros[0] >= limite);
      return numeros[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function escolherFrase(m) {
    // 1) link do gerador com mensagem definida (?m=2) — vale sempre e fica guardada
    if (Number.isInteger(m) && m >= 1 && m <= TOTAL_FRASES) {
      gravarStorage(CHAVE_FRASE, m - 1);
      return m - 1;
    }
    // 2) aparelho já tem uma frase guardada — nunca troca
    const bruto = lerStorage(CHAVE_FRASE);
    if (bruto !== null && bruto !== '') {
      const salvo = Number(bruto);
      if (Number.isInteger(salvo) && salvo >= 0 && salvo < TOTAL_FRASES) return salvo;
    }
    // 3) primeira visita: sorteia uma vez e guarda
    const sorteado = sorteioInteiro(TOTAL_FRASES);
    gravarStorage(CHAVE_FRASE, sorteado);
    return sorteado;
  }

  // ---------- textos de compartilhar / copiar ----------
  function textoCompartilhar() {
    // link limpo de propósito: quem receber abre a própria página, sem nome de ninguém
    const t = textos();
    return t.parte1 + '\n' +
      '"' + frases()[indiceFrase] + '"\n\n' +
      t.parte2 + '\n' +
      LINK_PUBLICO + '\n\n' +
      t.parte3 + '\n' +
      '— Jeferson Maeda';
  }

  function textoCopiar() {
    return '"' + frases()[indiceFrase] + '"\n\n' + textos().assinatura;
  }

  function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(
        function () { return true; },
        function () { return copiaAntiga(texto); }
      );
    }
    return Promise.resolve(copiaAntiga(texto));
  }

  function copiaAntiga(texto) {
    try {
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (erro) {
      return false;
    }
  }

  // ---------- estrelas do céu ----------
  function criarEstrelas() {
    if (!estrelas) return;
    const total = 78;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < total; i++) {
      const estrela = document.createElement('i');
      estrela.className = 'estrela';
      estrela.style.left = (Math.random() * 100).toFixed(2) + '%';
      estrela.style.top = (Math.pow(Math.random(), 1.25) * 82).toFixed(2) + '%';
      const tamanho = (Math.random() * 1.8 + 1).toFixed(2);
      estrela.style.width = tamanho + 'px';
      estrela.style.height = tamanho + 'px';
      estrela.style.setProperty('--dur', (2.2 + Math.random() * 3.4).toFixed(2) + 's');
      estrela.style.setProperty('--atraso', (-Math.random() * 5).toFixed(2) + 's');
      frag.appendChild(estrela);
    }
    estrelas.appendChild(frag);
  }

  // ---------- idioma: aplica os textos e o estado atual ----------
  let abrindo = false;
  let quebrado = false;
  let timerCopiar = null;

  function atualizarCabecalho() {
    const t = textos();
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
    document.title = nome ? nome + ', ' + t.abaComNome : t.aba;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.descricao);
    const ogTitulo = document.querySelector('meta[property="og:title"]');
    if (ogTitulo) ogTitulo.setAttribute('content', t.ogTitulo);
    const ogDescricao = document.querySelector('meta[property="og:description"]');
    if (ogDescricao) ogDescricao.setAttribute('content', t.ogDescricao);
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', idioma === 'pt' ? 'pt_BR' : 'en_US');
  }

  function aplicarIdioma() {
    const t = textos();

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const chave = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(t, chave)) el.textContent = t[chave];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const chave = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(t, chave)) el.setAttribute('aria-label', t[chave]);
    });

    atualizarCabecalho();

    // saudação do presente e do "Feliz Ano Novo!"
    paraNome.textContent = nome ? t.para + ' ' + nome + ' ✨' : '';
    paraNome.hidden = !nome;
    tituloFesta.textContent = nome ? nome + ', ' + t.feliz : t.feliz;
    tituloFesta.classList.toggle('feliz--com-nome', !!nome);

    // dicas que dependem do passo atual
    if (!abrindo) dicaPresente.textContent = t.toqueAbrir;
    if (!quebrado) dicaBiscoito.textContent = t.toqueBiscoito;

    // papelzinho e botões
    fraseEl.textContent = frases()[indiceFrase];
    btnCompartilhar.href = 'https://wa.me/?text=' + encodeURIComponent(textoCompartilhar());
    const rotuloCopiar = btnCopiar.querySelector('.btn__texto');
    if (rotuloCopiar) rotuloCopiar.textContent = t.copiar;
    btnCopiar.classList.remove('copiado');
    window.clearTimeout(timerCopiar);

    // bandeirinhas
    Array.prototype.forEach.call(botoesIdioma, function (botao) {
      botao.setAttribute('aria-pressed', botao.getAttribute('data-idioma') === idioma ? 'true' : 'false');
    });

    document.documentElement.classList.remove('i18n-pendente');
  }

  Array.prototype.forEach.call(botoesIdioma, function (botao) {
    botao.addEventListener('click', function () {
      const escolhido = botao.getAttribute('data-idioma');
      if (!escolhido || escolhido === idioma || !IDIOMAS[escolhido] || !MENSAGENS[escolhido]) return;
      idioma = escolhido;
      if (window.IDIOMA) window.IDIOMA.salvar(idioma);
      aplicarIdioma();
    });
  });

  // ---------- passo 1: presente ----------
  btnPresente.addEventListener('click', function () {
    if (abrindo) return;
    abrindo = true;
    btnPresente.classList.add('abrindo');
    btnPresente.disabled = true;
    dicaPresente.textContent = textos().abrindo;

    const r = btnPresente.getBoundingClientRect();
    if (window.FX) window.FX.explodirEm(r.left + r.width / 2, r.top + r.height / 2);

    window.setTimeout(function () {
      passoPresente.hidden = true;
      passoPresente.classList.remove('ativo');
      passoFesta.hidden = false;
      window.requestAnimationFrame(function () { passoFesta.classList.add('ativo'); });
      if (window.FX) window.FX.festa(1500);
      window.setTimeout(mostrarBiscoito, 850);
    }, 520);
  });

  // ---------- passo 2: biscoito ----------
  function mostrarBiscoito() {
    biscoitoArea.hidden = false;
    window.requestAnimationFrame(function () { biscoitoArea.classList.add('ativo'); });
  }

  btnBiscoito.addEventListener('click', function () {
    if (quebrado) return;
    quebrado = true;
    btnBiscoito.classList.add('quebrado');
    btnBiscoito.disabled = true;
    dicaBiscoito.textContent = '';

    const r = btnBiscoito.getBoundingClientRect();
    if (window.FX) window.FX.explodirEm(r.left + r.width / 2, r.top + r.height * 0.55);

    window.setTimeout(function () { biscoitoArea.classList.add('saindo'); }, 420);
    window.setTimeout(function () {
      biscoitoArea.hidden = true;
      mostrarResultado();
    }, 780);
  });

  // ---------- passo 3: mensagem da sorte ----------
  function mostrarResultado() {
    fraseEl.textContent = frases()[indiceFrase];
    btnCompartilhar.href = 'https://wa.me/?text=' + encodeURIComponent(textoCompartilhar());
    resultado.hidden = false;
    if (window.FX) window.FX.festa(2200);
  }

  btnFogos.addEventListener('click', function () {
    if (window.FX) window.FX.festa(2600);
  });

  btnCopiar.addEventListener('click', function () {
    copiarTexto(textoCopiar()).then(function (ok) {
      const rotulo = btnCopiar.querySelector('.btn__texto');
      if (!rotulo) return;
      const t = textos();
      rotulo.textContent = ok ? t.copiado : t.copiarErro;
      btnCopiar.classList.toggle('copiado', ok);
      window.clearTimeout(timerCopiar);
      timerCopiar = window.setTimeout(function () {
        rotulo.textContent = textos().copiar;
        btnCopiar.classList.remove('copiado');
      }, 2000);
    });
  });

  // ---------- início ----------
  criarEstrelas();
  aplicarIdioma();
})();
