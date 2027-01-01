// Gerador de links personalizados (?para=Nome&m=1..5&lang=pt|en) — página de uso pessoal.
// A fila de mensagens fica guardada no navegador e roda 1 → 2 → 3 → 4 → 5 → 1…
(function () {
  'use strict';

  const MENSAGENS = (window.MENSAGENS && window.MENSAGENS.pt) || [];
  const BASE = 'https://jefmaeda.github.io/feliz-ano-novo/';
  const CHAVE_FILA = 'feliz-ano-novo:gerador-proximo';
  const CHAVE_HIST = 'feliz-ano-novo:gerador-historico';
  const MAX_HIST = 8;

  const nomeInput = document.getElementById('nome');
  const msgSelect = document.getElementById('msg');
  const idiomaSelect = document.getElementById('idioma');
  const btnGerar = document.getElementById('btnGerar');
  const dicaErro = document.getElementById('dicaErro');
  const resultado = document.getElementById('resultado');
  const resumo = document.getElementById('resumo');
  const linkGerado = document.getElementById('linkGerado');
  const msgSugerida = document.getElementById('msgSugerida');
  const btnCopiarLink = document.getElementById('btnCopiarLink');
  const btnCopiarMsg = document.getElementById('btnCopiarMsg');
  const btnTestar = document.getElementById('btnTestar');
  const listaMensagens = document.getElementById('listaMensagens');
  const statusFila = document.getElementById('statusFila');
  const btnReiniciar = document.getElementById('btnReiniciar');
  const historicoEl = document.getElementById('historico');
  const historicoVazio = document.getElementById('historicoVazio');

  if (!nomeInput || !msgSelect || !idiomaSelect || !btnGerar || !MENSAGENS.length) return;

  // ---------- armazenamento local ----------
  function ler(chave) {
    try { return window.localStorage.getItem(chave); } catch (erro) { return null; }
  }
  function salvar(chave, valor) {
    try { window.localStorage.setItem(chave, String(valor)); } catch (erro) { /* modo privado etc. */ }
  }

  let proximo = Number(ler(CHAVE_FILA));
  if (!Number.isInteger(proximo) || proximo < 0 || proximo >= MENSAGENS.length) proximo = 0;

  function carregarHistorico() {
    try {
      const dados = JSON.parse(ler(CHAVE_HIST) || '[]');
      if (!Array.isArray(dados)) return [];
      return dados
        .filter(function (item) { return item && typeof item.nome === 'string' && typeof item.link === 'string'; })
        .slice(0, MAX_HIST);
    } catch (erro) {
      return [];
    }
  }
  let historico = carregarHistorico();

  // ---------- cópia para a área de transferência ----------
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

  function copiar(texto, botao) {
    const rotulo = botao.dataset.rotulo || botao.textContent;
    botao.dataset.rotulo = rotulo;
    const mostrar = function (ok) {
      botao.textContent = ok ? 'Copiado ✓' : 'Não deu — tente de novo';
      botao.classList.toggle('copiado', ok);
      window.clearTimeout(Number(botao.dataset.timer || 0));
      botao.dataset.timer = String(window.setTimeout(function () {
        botao.textContent = rotulo;
        botao.classList.remove('copiado');
      }, 1700));
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(
        function () { mostrar(true); },
        function () { mostrar(copiaAntiga(texto)); }
      );
    } else {
      mostrar(copiaAntiga(texto));
    }
  }

  // ---------- fila de mensagens ----------
  function montarListaMensagens() {
    listaMensagens.textContent = '';
    MENSAGENS.forEach(function (frase) {
      const li = document.createElement('li');
      li.textContent = frase;
      listaMensagens.appendChild(li);
    });
  }

  function montarSelect() {
    msgSelect.textContent = '';
    const auto = document.createElement('option');
    auto.value = 'auto';
    msgSelect.appendChild(auto);
    MENSAGENS.forEach(function (frase, i) {
      const op = document.createElement('option');
      op.value = String(i + 1);
      const curta = frase.length > 48 ? frase.slice(0, 48).trim() + '…' : frase;
      op.textContent = 'Fixa ' + (i + 1) + ' — "' + curta + '"';
      msgSelect.appendChild(op);
    });
  }

  function atualizarFila() {
    const total = MENSAGENS.length;
    const auto = msgSelect.querySelector('option[value="auto"]');
    if (auto) auto.textContent = 'Automática — próxima: ' + (proximo + 1) + 'ª de ' + total;
    statusFila.textContent = 'Próxima mensagem automática: ' + (proximo + 1) + 'ª de ' + total;
    Array.prototype.forEach.call(listaMensagens.children, function (li, i) {
      li.classList.toggle('proxima', i === proximo);
      const marca = li.querySelector('.marca');
      if (i === proximo) {
        if (!marca) {
          const span = document.createElement('span');
          span.className = 'marca';
          span.textContent = 'próxima';
          li.appendChild(span);
        }
      } else if (marca) {
        marca.remove();
      }
    });
  }

  // ---------- histórico ----------
  function renderHistorico() {
    historicoEl.textContent = '';
    historicoVazio.hidden = historico.length > 0;
    historico.forEach(function (item) {
      const li = document.createElement('li');
      const info = document.createElement('div');
      info.className = 'info';
      const nome = document.createElement('strong');
      nome.textContent = item.nome;
      const meta = document.createElement('span');
      meta.className = 'meta';
      meta.textContent = 'Mensagem ' + item.n + ' de ' + MENSAGENS.length + rotuloIdioma(item.idioma);
      info.appendChild(nome);
      info.appendChild(meta);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-copiar';
      btn.textContent = 'Copiar link';
      btn.dataset.rotulo = 'Copiar link';
      btn.addEventListener('click', function () { copiar(item.link, btn); });

      li.appendChild(info);
      li.appendChild(btn);
      historicoEl.appendChild(li);
    });
  }

  // ---------- idioma do link ----------
  function rotuloIdioma(valor) {
    if (valor === 'en') return ' • English';
    if (valor === 'pt') return ' • Português';
    return '';
  }

  // ---------- gerar link ----------
  function gerar() {
    const nome = nomeInput.value.replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!nome) {
      dicaErro.hidden = false;
      nomeInput.focus();
      return;
    }
    dicaErro.hidden = true;

    let indice;
    if (msgSelect.value === 'auto') {
      indice = proximo;
      proximo = (proximo + 1) % MENSAGENS.length;
      salvar(CHAVE_FILA, proximo);
      atualizarFila();
    } else {
      indice = Number(msgSelect.value) - 1;
    }
    if (!(indice >= 0 && indice < MENSAGENS.length)) indice = 0;

    const idioma = idiomaSelect.value === 'en' ? 'en' : idiomaSelect.value === 'pt' ? 'pt' : 'auto';
    let link = BASE + '?para=' + encodeURIComponent(nome) + '&m=' + (indice + 1);
    if (idioma !== 'auto') link += '&lang=' + idioma;
    const texto = idioma === 'en'
      ? '🎁 ' + nome + ', there is a New Year gift waiting for you!\n\nJust tap here: ' + link
      : '🎁 ' + nome + ', tem um presente de Ano Novo esperando por você!\n\nÉ só tocar aqui: ' + link;

    resumo.textContent = 'Para ' + nome + ' • mensagem ' + (indice + 1) + ' de ' + MENSAGENS.length + rotuloIdioma(idioma);
    linkGerado.value = link;
    msgSugerida.value = texto;
    btnTestar.href = link;
    resultado.hidden = false;
    resultado.classList.remove('apareceu');
    void resultado.offsetWidth; // reinicia a animação de entrada
    resultado.classList.add('apareceu');

    historico.unshift({ nome: nome, n: indice + 1, idioma: idioma, link: link });
    historico = historico.slice(0, MAX_HIST);
    salvar(CHAVE_HIST, JSON.stringify(historico));
    renderHistorico();

    nomeInput.focus();
    nomeInput.select();
  }

  // ---------- eventos ----------
  btnGerar.addEventListener('click', gerar);
  nomeInput.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
      evento.preventDefault();
      gerar();
    }
  });
  nomeInput.addEventListener('input', function () { dicaErro.hidden = true; });

  btnCopiarLink.addEventListener('click', function () { copiar(linkGerado.value, btnCopiarLink); });
  btnCopiarMsg.addEventListener('click', function () { copiar(msgSugerida.value, btnCopiarMsg); });

  btnReiniciar.addEventListener('click', function () {
    proximo = 0;
    salvar(CHAVE_FILA, proximo);
    atualizarFila();
  });

  // ---------- início ----------
  montarListaMensagens();
  montarSelect();
  atualizarFila();
  renderHistorico();
})();
