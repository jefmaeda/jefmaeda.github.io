// Textos da interface em português e inglês + detecção do idioma.
// Ordem: ?lang= no link → escolha guardada no aparelho → idioma do navegador
// (só aparelho em português abre em português; qualquer outro idioma abre em inglês).
(function () {
  'use strict';

  var CHAVE = 'feliz-ano-novo:idioma';

  window.TEXTOS = {
    pt: {
      aba: 'Feliz Ano Novo! 🎁 Tem um presente pra você',
      abaComNome: 'Feliz Ano Novo! 🎁',
      descricao: 'Toque para abrir o presente, quebre o biscoito da sorte e receba uma mensagem especial de Ano Novo. Feliz 2027!',
      ogTitulo: 'Feliz Ano Novo! 🎁 Tem um presente pra você',
      ogDescricao: 'Abra o presente, quebre o biscoito da sorte e descubra sua mensagem de Ano Novo.',
      presenteTitulo: 'Tem um presente pra você',
      para: 'Para',
      abrirPresente: 'Abrir o presente',
      toqueAbrir: 'Toque para abrir',
      abrindo: 'Abrindo…',
      feliz: 'Feliz Ano Novo!',
      quebrarBiscoito: 'Quebrar o biscoitinho da sorte',
      toqueBiscoito: 'Toque para quebrar o biscoitinho',
      rotuloMensagem: 'Sua mensagem da sorte',
      compartilhar: 'Mande para o seu amigo no WhatsApp',
      copiar: 'Copiar frase',
      copiado: 'Copiado! ✓',
      copiarErro: 'Não deu — tente de novo',
      fogos: '🎆 Soltar fogos de novo',
      rodapeTexto: '📱 Trincou a tela do celular neste Ano Novo?',
      rodapeLink: 'Conhecer o Jeferson Maeda',
      assinatura: 'Feliz Ano Novo! — Jeferson Maeda',
      parte1: '✨ Toquei o biscoito da sorte e saiu isto:',
      parte2: 'Agora é a sua vez — abra seu presente de Ano Novo 👇',
      parte3: 'E depois repassa pra alguém que você ama 💛'
    },
    en: {
      aba: "Happy New Year! 🎁 There's a gift for you",
      abaComNome: 'Happy New Year! 🎁',
      descricao: 'Tap to open the gift, crack the fortune cookie and get a special New Year message. Happy 2027!',
      ogTitulo: "Happy New Year! 🎁 There's a gift for you",
      ogDescricao: 'Open the gift, crack the fortune cookie and discover your New Year message.',
      presenteTitulo: "There's a gift for you",
      para: 'For',
      abrirPresente: 'Open the gift',
      toqueAbrir: 'Tap to open',
      abrindo: 'Opening…',
      feliz: 'Happy New Year!',
      quebrarBiscoito: 'Crack the fortune cookie',
      toqueBiscoito: 'Tap to crack the cookie',
      rotuloMensagem: 'Your fortune',
      compartilhar: 'Send it to a friend on WhatsApp',
      copiar: 'Copy message',
      copiado: 'Copied! ✓',
      copiarErro: "Didn't work — try again",
      fogos: '🎆 Launch fireworks again',
      rodapeTexto: '📱 Cracked your phone screen this New Year?',
      rodapeLink: 'Meet Jeferson Maeda',
      assinatura: 'Happy New Year! — Jeferson Maeda',
      parte1: '✨ I cracked my fortune cookie and this came out:',
      parte2: "Now it's your turn — open your New Year gift 👇",
      parte3: 'Then pass it on to someone you love 💛'
    }
  };

  function normalizar(valor) {
    if (typeof valor !== 'string') return null;
    var v = valor.toLowerCase();
    if (v.indexOf('pt') === 0) return 'pt';
    if (v.indexOf('en') === 0) return 'en';
    return null;
  }

  function ler() {
    try { return window.localStorage.getItem(CHAVE); } catch (erro) { return null; }
  }

  function salvar(idioma) {
    try { window.localStorage.setItem(CHAVE, idioma); } catch (erro) { /* modo privado etc. */ }
  }

  window.IDIOMA = {
    normalizar: normalizar,
    salvar: salvar,
    detectar: function (params) {
      var daUrl = params ? normalizar(params.get('lang')) : null;
      if (daUrl) { salvar(daUrl); return daUrl; }
      var salvo = normalizar(ler());
      if (salvo) return salvo;
      var navegador = (navigator.languages && navigator.languages[0]) || navigator.language || 'pt';
      return String(navegador).toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
    }
  };

  // Esconde o conteúdo por um instante até o main.js aplicar o idioma certo (evita piscar em português).
  document.documentElement.classList.add('i18n-pendente');
})();
