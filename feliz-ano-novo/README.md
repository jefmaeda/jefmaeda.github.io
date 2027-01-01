<div align="center">

# 🎁 Feliz Ano Novo 2027

**Um presente interativo de Ano Novo:** abra o presente, quebre o biscoito da sorte e receba uma mensagem especial — com fogos de artifício e confetes. Dá para personalizar com o nome da pessoa e mandar pelo WhatsApp. **Em português e inglês**, com botão de bandeiras para trocar na hora.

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

## 🇧🇷 🇺🇸 Português e English

A página inteira fala **português e inglês**, com um botão de bandeiras no canto superior direito (🇧🇷 PT / 🇺🇸 EN). A troca é na hora e não perde o passo: se a pessoa já quebrou o biscoito, a mesma frase aparece traduzida.

| Em português | In English |
|:---:|:---:|
| <img src="img/capturas/01-presente.png" width="220" alt="Presente com a frase Toque para abrir"> | <img src="img/capturas/06-en-presente.png" width="220" alt="Presente em inglês: There's a gift for you — Tap to open"> |
| *Toque para abrir* | *Tap to open* |
| <img src="img/capturas/04-mensagem.png" width="220" alt="Mensagem da sorte em português com os botões Mande para o seu amigo no WhatsApp e Copiar frase"> | <img src="img/capturas/07-en-mensagem.png" width="220" alt="Fortune em inglês com os botões Send it to a friend on WhatsApp e Copy message"> |
| *Copiar frase* • *Soltar fogos de novo* | *Copy message* • *Launch fireworks again* |

**Qual idioma abre primeiro?**

1. Se o link tiver `?lang=en` ou `?lang=pt` (é o que o gerador coloca nos links de quem vai receber), é esse que vale — e fica guardado no aparelho.
2. Senão, vale a escolha que a pessoa já fez no botão de bandeiras (guardada no aparelho em `feliz-ano-novo:idioma`).
3. Senão, vale o **idioma do aparelho**: celular em português abre em português; qualquer outro idioma (inglês, filipino, etc.) abre em inglês.

- As **5 mensagens** existem nas duas línguas em [`js/messages.js`](js/messages.js) (`window.MENSAGENS.pt` e `window.MENSAGENS.en`). O número do link (`m=1..5`) vale para as duas: `m=3` é a 3ª mensagem em português e a 3ª em inglês.
- O botão de compartilhar e o de copiar seguem o idioma que está na tela. O link continua **limpo** (sem `lang=`), para quem receber abrir no idioma do próprio aparelho.
- No gerador de links dá para escolher **Automático / Português / English**: em English o link sai com `&lang=en` e a sugestão de mensagem também vai em inglês.

```text
✨ I cracked my fortune cookie and this came out:
"<fortune>"

Now it's your turn — open your New Year gift 👇
https://jefmaeda.github.io/feliz-ano-novo/

Then pass it on to someone you love 💛
— Jeferson Maeda
```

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
- O link vai sempre **limpo** (`https://jefmaeda.github.io/feliz-ano-novo/`) — sem nome, sem número de mensagem e sem idioma — para quem receber abrir a própria página e tirar a própria sorte.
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
| Endereço | `https://jefmaeda.github.io/feliz-ano-novo/` | `...?para=Maria&m=3` (e `&lang=en` se quiser forçar o idioma) |
| Saudação | **Feliz Ano Novo!** | **Maria, Feliz Ano Novo!** |
| Mensagem | Sorteia uma das 5 **uma única vez** e guarda no aparelho (`localStorage`) — nunca troca | A do número `m` (1 a 5), escolhida no gerador |
| Se abrir de novo | Mesma frase de sempre | Mesma frase de sempre |

- O nome vindo no link é tratado como **texto puro** (sem HTML), com limite de 40 caracteres.
- O idioma segue a mesma lógica: `?lang=` no link → escolha do botão de bandeiras → idioma do aparelho.
- Não existe servidor nem banco de dados: tudo roda no navegador de quem abre.

---

## 🔗 Gerador de links — `gerador.html`

Página de uso pessoal (tem `noindex, nofollow`) para gerar os links personalizados. Você digita o nome da pessoa (ou da turma) e ela devolve:

- o **link pronto** (`?para=...&m=...` e, se escolher, `&lang=pt` ou `&lang=en`) com botão de copiar;
- uma **sugestão de mensagem** para colar no WhatsApp, já com o link — em português ou em inglês, conforme o idioma escolhido para a página de quem vai receber;
- a **fila automática** que roda **1 → 2 → 3 → 4 → 5 → 1…** a cada link gerado (também dá para escolher uma mensagem fixa);
- o **histórico** dos últimos 8 links gerados (com o idioma de cada um);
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
  js/messages.js          → as 5 mensagens em português e inglês (edite aqui para trocar/acrescentar)
  js/idiomas.js           → textos da interface nas duas línguas + detecção do idioma
  js/fireworks.js         → fogos + confetes em canvas, feito à mão
  js/main.js              → fluxo, sorteio, personalização, idioma, compartilhar e copiar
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

- **Responsivo:** testado de 320×568 a desktop 1280×800, sem rolagem sobrando e sem sobreposição com o botão de idioma.
- **Bilíngue:** português e inglês na mesma página, com troca instantânea pelas bandeiras; o `?lang=` sobrepõe o idioma do aparelho e a escolha fica guardada.
- **Acessibilidade:** botões com `aria-label` traduzido, `aria-pressed` nas bandeiras, `lang` do documento atualizado, foco visível, e `prefers-reduced-motion` desliga as animações e os fogos (o fluxo continua funcionando).
- **Fontes:** Fraunces (títulos) e DM Sans (texto), via Google Fonts, com fontes do sistema como reserva.
- **Fogos e confetes:** canvas 2D escrito à mão (`js/fireworks.js`), sem imagens nem bibliotecas.
- **Testado** de ponta a ponta em Chrome real (53 verificações automáticas): fluxo completo em PT e EN, detecção pelo idioma do aparelho, `?lang=`, bandeiras, persistência, link personalizado, compartilhar com link limpo nas duas línguas, copiar, gerador e XSS no nome.

---

<div align="center">

### 🎉 Feliz 2027!

Feito por **Jeferson Maeda** — [jefmaeda.github.io](https://jefmaeda.github.io/)

</div>
