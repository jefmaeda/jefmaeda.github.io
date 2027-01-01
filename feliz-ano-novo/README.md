<div align="center">

# 🎁 Feliz Ano Novo 2027

**Um presente interativo de Ano Novo:** abra o presente, quebre o biscoito da sorte e receba uma mensagem especial — com fogos de artifício e confetes. Dá para personalizar com o nome da pessoa e mandar pelo WhatsApp.

[![Página no ar](https://img.shields.io/badge/🎁_Página_no_ar-jefmaeda.github.io/feliz--ano--novo-ffb703?style=for-the-badge)](https://jefmaeda.github.io/feliz-ano-novo/)
[![HTML CSS JS puro](https://img.shields.io/badge/HTML_•_CSS_•_JS-sem_bibliotecas-ff4d7d?style=for-the-badge)](#-estrutura)
[![Gerador de links](https://img.shields.io/badge/🔗_Gerador_de_links-gerador.html-7b61ff?style=for-the-badge)](https://jefmaeda.github.io/feliz-ano-novo/gerador.html)

<img src="img/og.png" width="640" alt="Feliz Ano Novo! Tem um presente pra você">

</div>

---

## ✨ Como funciona

<div align="center">

| 1. O presente | 2. Feliz Ano Novo! | 3. O biscoitinho | 4. A mensagem da sorte |
|:---:|:---:|:---:|:---:|
| <img src="img/capturas/01-presente.png" width="180" alt="Presente chacoalhando com a frase Toque para abrir"> | <img src="img/capturas/02-feliz-ano-novo.png" width="180" alt="Feliz Ano Novo! com fogos de artifício"> | <img src="img/capturas/03-biscoito.png" width="180" alt="Biscoito da sorte com a frase Toque para quebrar o biscoitinho"> | <img src="img/capturas/04-mensagem.png" width="180" alt="Papelzinho com a mensagem da sorte e os botões Mande para o seu amigo no WhatsApp e Copiar frase"> |
| Chacoalha até alguém tocar — *"Toque para abrir"* | Abriu: **Feliz Ano Novo!** (com o nome, se o link for personalizado) e fogos | Surge o biscoito — *"Toque para quebrar o biscoitinho"* | Quebrou: papelzinho com a frase, botões para mandar o presente e "Soltar fogos de novo" |

</div>

1. **O presente** aparece chacoalhando na sua vez, com a frase *"Toque para abrir"*.
2. Ao tocar, o presente abre com fogos e aparece **"Feliz Ano Novo!"** — com o nome de quem recebeu, quando o link é personalizado.
3. Logo depois surge o **biscoitinho da sorte**, balançando — *"Toque para quebrar o biscoitinho"*.
4. Ao quebrar, as duas metades se separam, o biscoito some e entra um **papelzinho** com **uma** das 5 mensagens, junto de **fogos e confetes**.
5. No papelzinho ficam os botões: **Mande para o seu amigo no WhatsApp**, **Copiar frase** e **Soltar fogos de novo**.

> 🖥️ Também fica bonito no computador:
>
> <img src="img/capturas/05-desktop.png" width="620" alt="Versão desktop da página com a mensagem da sorte e os botões">

---

## 💬 O convite para compartilhar

O botão **Mande para o seu amigo no WhatsApp** abre o WhatsApp com esta mensagem já pronta (a frase é a que a pessoa tirou):

```text
✨ Toquei o biscoito da sorte e saiu isto:
"<frase da pessoa>"

Agora é a sua vez — abra seu presente de Ano Novo 👇
https://jefmaeda.github.io/feliz-ano-novo/

E depois repassa pra alguém que você ama 💛
— Jeferson Maeda
```

- O convite é leve de propósito: **não é corrente**, não pede para mandar para X pessoas e não tem tom de propaganda.
- O link vai sempre **limpo** (`https://jefmaeda.github.io/feliz-ano-novo/`) — sem nome e sem número de mensagem — para quem receber abrir a própria página e tirar a própria sorte.
- No WhatsApp, o link mostra a prévia com a imagem [`img/og.png`](img/og.png).
- O botão **Copiar frase** copia só a frase + assinatura, sem link:

```text
"<frase da pessoa>"

Feliz Ano Novo! — Jeferson Maeda
```

---

## 🍀 Cada pessoa, uma sorte

| | Link genérico | Link personalizado |
|---|---|---|
| Endereço | `https://jefmaeda.github.io/feliz-ano-novo/` | `...?para=Maria&m=3` |
| Saudação | **Feliz Ano Novo!** | **Maria, Feliz Ano Novo!** |
| Mensagem | Sorteia uma das 5 **uma única vez** e guarda no aparelho (`localStorage`) — nunca troca | A do número `m` (1 a 5), escolhida no gerador |
| Se abrir de novo | Mesma frase de sempre | Mesma frase de sempre |

- O nome vindo no link é tratado como **texto puro** (sem HTML), com limite de 40 caracteres.
- Não existe servidor nem banco de dados: tudo roda no navegador de quem abre.

---

## 🔗 Gerador de links — `gerador.html`

Página de uso pessoal (tem `noindex, nofollow`) para gerar os links personalizados. Você digita o nome da pessoa (ou da turma) e ela devolve:

- o **link pronto** (`?para=...&m=...`) com botão de copiar;
- uma **sugestão de mensagem** para colar no WhatsApp, já com o link;
- a **fila automática** que roda **1 → 2 → 3 → 4 → 5 → 1…** a cada link gerado (também dá para escolher uma mensagem fixa);
- o **histórico** dos últimos 8 links gerados;
- o botão **Abrir para testar**, que abre a página como a pessoa vai ver.

O progresso da fila e o histórico ficam guardados no navegador de quem usa o gerador (`localStorage`).

---

## 🗂️ Estrutura

```text
feliz-ano-novo/
  index.html              → página do presente (só marcação)
  gerador.html            → gerador de links (uso pessoal, noindex)
  css/styles.css          → estilos da página
  css/gerador.css         → estilos do gerador
  js/messages.js          → as 5 mensagens (edite aqui para trocar/acrescentar)
  js/fireworks.js         → fogos + confetes em canvas, feito à mão
  js/main.js              → fluxo, sorteio, personalização, compartilhar e copiar
  js/gerador.js           → lógica do gerador de links
  img/favicon.svg         → ícone da aba
  img/og.png              → imagem de prévia em links (1200×630)
  img/capturas/           → capturas usadas neste README
  README.md               → este arquivo
```

**Sem bibliotecas nem frameworks:** HTML, CSS e JavaScript puros. Sem `<style>`/`<script>` inline e sem handlers inline (`onclick` etc.) — tudo separado em arquivos próprios.

---

## 🚀 Publicar

O site mora no repositório **[jefmaeda/jefmaeda.github.io](https://github.com/jefmaeda/jefmaeda.github.io)**, branch `main`, dentro da pasta `feliz-ano-novo/`. O GitHub Pages publica direto da raiz do repositório.

```bash
git clone https://github.com/jefmaeda/jefmaeda.github.io.git
cd jefmaeda.github.io
# copie a pasta feliz-ano-novo/ para a raiz do repositório
git add feliz-ano-novo
git commit -m "Atualiza Feliz Ano Novo"
git push origin main
```

Em cerca de 1 minuto o GitHub Pages reconstrói e a página fica no ar em:

- 🎁 **Página:** https://jefmaeda.github.io/feliz-ano-novo/
- 🔗 **Gerador:** https://jefmaeda.github.io/feliz-ano-novo/gerador.html

Os endereços de compartilhar e a imagem de prévia já apontam para lá — não precisa mudar nada ao publicar.

---

## ♿ Detalhes técnicos

- **Responsivo:** testado de 360×640 (celular pequeno) até desktop 1280×800, sem rolagem sobrando.
- **Acessibilidade:** botões com `aria-label`, foco visível, e `prefers-reduced-motion` desliga as animações e os fogos (o fluxo continua funcionando).
- **Fontes:** Fraunces (títulos) e DM Sans (texto), via Google Fonts, com fontes do sistema como reserva.
- **Fogos e confetes:** canvas 2D escrito à mão (`js/fireworks.js`), sem imagens nem bibliotecas.
- **Testado** de ponta a ponta em Chrome real: fluxo completo, link personalizado, persistência da frase, compartilhar com link limpo, copiar, gerador e XSS no nome.

---

<div align="center">

### 🎉 Feliz 2027!

Feito por **Jeferson Maeda** — [jefmaeda.github.io](https://jefmaeda.github.io/)

</div>
