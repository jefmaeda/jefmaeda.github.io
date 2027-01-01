// Feliz Ano Novo 2027 — presente → biscoito da sorte → mensagem
// Link personalizado: ?para=Nome&m=1..5   (m define a mensagem; sem m, sorteia uma vez e guarda no aparelho)
(function () {
  'use strict';

  const MENSAGENS = window.MENSAGENS || [];
  const LINK_PUBLICO = 'https://jefmaeda.github.io/feliz-ano-novo/';
  const ASSINATURA = 'Feliz Ano Novo! — Jeferson Maeda';
  const CHAVE_FRASE = 'feliz-ano-novo:frase';
  const MAX_NOME = 40;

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

  if (!btnPresente || !passoPresente || !passoFesta || !MENSAGENS.length) return;

  // ---------- parâmetros do link (?para=Nome&m=3) ----------
  const params = new URLSearchParams(window.location.search);
  const nome = limparNome(params.get('para'));
  const parametroM = Number(params.get('m'));
  const indiceFrase = escolherFrase(parametroM);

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
    if (Number.isInteger(m) && m >= 1 && m <= MENSAGENS.length) {
      gravarStorage(CHAVE_FRASE, m - 1);
      return m - 1;
    }
    // 2) aparelho já tem uma frase guardada — nunca troca
    const bruto = lerStorage(CHAVE_FRASE);
    if (bruto !== null && bruto !== '') {
      const salvo = Number(bruto);
      if (Number.isInteger(salvo) && salvo >= 0 && salvo < MENSAGENS.length) return salvo;
    }
    // 3) primeira visita: sorteia uma vez e guarda
    const sorteado = sorteioInteiro(MENSAGENS.length);
    gravarStorage(CHAVE_FRASE, sorteado);
    return sorteado;
  }

  // ---------- personalização pelo nome ----------
  if (nome) {
    document.title = nome + ', Feliz Ano Novo! 🎁';
    paraNome.textContent = 'Para ' + nome + ' ✨';
    paraNome.hidden = false;
    tituloFesta.textContent = nome + ', Feliz Ano Novo!';
    tituloFesta.classList.add('feliz--com-nome');
  } else {
    tituloFesta.textContent = 'Feliz Ano Novo!';
  }

  // ---------- textos de compartilhar / copiar ----------
  function textoCompartilhar() {
    // link limpo de propósito: quem receber abre a própria página, sem nome de ninguém
    return '✨ Toquei o biscoito da sorte e saiu isto:\n' +
      '"' + MENSAGENS[indiceFrase] + '"\n\n' +
      'Agora é a sua vez — abra seu presente de Ano Novo 👇\n' +
      LINK_PUBLICO + '\n\n' +
      'E depois repassa pra alguém que você ama 💛\n' +
      '— Jeferson Maeda';
  }

  function textoCopiar() {
    return '"' + MENSAGENS[indiceFrase] + '"\n\n' + ASSINATURA;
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
  criarEstrelas();

  // ---------- passo 1: presente ----------
  let abrindo = false;
  btnPresente.addEventListener('click', function () {
    if (abrindo) return;
    abrindo = true;
    btnPresente.classList.add('abrindo');
    btnPresente.disabled = true;
    dicaPresente.textContent = 'Abrindo…';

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

  let quebrado = false;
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
    fraseEl.textContent = MENSAGENS[indiceFrase];
    btnCompartilhar.href = 'https://wa.me/?text=' + encodeURIComponent(textoCompartilhar());
    resultado.hidden = false;
    if (window.FX) window.FX.festa(2200);
  }

  btnFogos.addEventListener('click', function () {
    if (window.FX) window.FX.festa(2600);
  });

  let timerCopiar = null;
  btnCopiar.addEventListener('click', function () {
    copiarTexto(textoCopiar()).then(function (ok) {
      const rotulo = btnCopiar.querySelector('.btn__texto');
      if (!rotulo) return;
      rotulo.textContent = ok ? 'Copiado! ✓' : 'Não deu — tente de novo';
      btnCopiar.classList.toggle('copiado', ok);
      window.clearTimeout(timerCopiar);
      timerCopiar = window.setTimeout(function () {
        rotulo.textContent = 'Copiar frase';
        btnCopiar.classList.remove('copiado');
      }, 2000);
    });
  });
})();
