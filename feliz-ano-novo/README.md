# 🎁 Feliz Ano Novo 2027 — presente + biscoito da sorte

Página de Ano Novo para enviar às turmas e pessoas queridas: um presente chacoalhando → "Feliz Ano Novo!" → biscoito da sorte → uma mensagem positiva (entre 5) → fogos de artifício.

No rodapé, a divulgação: **"Trincou a tela do celular neste Ano Novo?"** com link para [jefmaeda.github.io](https://jefmaeda.github.io/).

## Fluxo

1. Aparece um presente chacoalhando — *"Toque para abrir"*
2. Abriu: **"Feliz Ano Novo!"** (com o nome de quem recebeu, se o link for personalizado) + fogos
3. Surge o biscoitinho — *"Toque para quebrar o biscoitinho"*
4. Quebrou: papelzinho com **uma** das 5 mensagens + fogos e confetes
5. Botões: **Compartilhar no WhatsApp** (link limpo + assinatura), **Copiar frase** e **Soltar fogos de novo**

## Como cada pessoa recebe a mensagem

- **Link genérico** (`index.html`): sorteia uma das 5 frases **uma única vez** e guarda no aparelho (localStorage). A pessoa nunca vê outra frase; se fechar e abrir de novo, é a mesma.
- **Link personalizado** (`?para=Nome&m=3`): mostra *"Nome, Feliz Ano Novo!"* e a mensagem escolhida pelo gerador. O `m` vai de 1 a 5.
- O botão **Compartilhar** sempre usa o **link limpo** (sem nome e sem `m`), para quem receber abrir a própria página e sortear a própria frase. A assinatura `— Jeferson Maeda` vai no texto compartilhado.

## Gerador de links (`gerador.html`)

Página de uso pessoal (tem `noindex`). Você digita o nome da pessoa e ele devolve:

- o link pronto (`?para=...&m=...`);
- uma sugestão de mensagem para colar no WhatsApp;
- a fila roda sozinha **1 → 2 → 3 → 4 → 5 → 1…** a cada link gerado (dá para escolher uma mensagem fixa também);
- histórico dos últimos 8 links gerados (para não repetir pessoa).

## Estrutura

```text
feliz-ano-novo/
  index.html        → página do presente (só marcação)
  gerador.html      → gerador de links (uso pessoal)
  css/styles.css    → estilos da página
  css/gerador.css   → estilos do gerador
  js/messages.js    → as 5 mensagens (edite aqui para trocar/acrescentar)
  js/fireworks.js   → fogos + confetes em canvas (sem bibliotecas)
  js/main.js        → fluxo, sorteio, personalização e compartilhar
  js/gerador.js     → lógica do gerador de links
  img/favicon.svg   → ícone da aba
  img/og.png        → imagem de prévia em links (WhatsApp/redes)
```

## Publicar

O endereço previsto é `https://jefmaeda.github.io/feliz-ano-novo/`. Basta copiar esta pasta para o repositório do GitHub Pages (site `jefmaeda.github.io`) e enviar. Os endereços usados nos textos (link público e imagem de prévia) já apontam para lá.

## Ideias futuras

- Se for enviar antes da meia-noite, dá para acrescentar uma contagem regressiva na abertura.
