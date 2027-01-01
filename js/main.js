// ===== DICIONÁRIO DE IDIOMAS =====
const translations = {
  pt: {
    pageTitle: 'Jeferson Maeda | Conserto de Celulares — Android e iPhone',
    metaDesc: 'Troca de tela e peças para Android e iPhone. Mão de obra ¥4.000 + valor da peça. Peça original ou alternativa. Atendimento com agendamento. Fala comigo no WhatsApp.',
    logoSub: 'Conserto de celulares',
    waGeneral: 'Olá Jeferson! Preciso de um orçamento.',
    waHero: 'Olá Jeferson! Trincou a tela do meu celular. Meu modelo é ',
    waCard: 'Olá Jeferson! Meu modelo é  e preciso trocar ',
    waFinal: 'Olá Jeferson! Quero um orçamento. Meu modelo é ',
    waQuote: 'Olá Jeferson! Quero um orçamento.\n\n📱 Modelo: {modelo}\n🛠️ Preciso trocar: {servico}\n🔧 Peça: {peca}\n\nPode me passar o valor total?',
    floatWaAria: 'Falar no WhatsApp',
    heroEyebrow: '📱 Android &amp; iPhone • Todos os modelos',
    heroTitle: 'Trincou a tela?<br><span class="hl">Calma, tem solução!</span>',
    heroLead: 'Troco a tela e as peças do seu celular pra você não precisar trocar de aparelho. É só me falar o modelo que eu confirmo a peça e o valor total com você.',
    heroWaBtn: 'Chamar no WhatsApp',
    heroQuoteBtn: 'Pedir orçamento ↓',
    chip1: '✓ Atendimento <b>com agendamento</b>',
    chip2: '✓ Peça <b>original ou alternativa</b>',
    chip3: '✓ <b>Todos</b> os modelos',
    priceChipT: '+ peça',
    badgeBroken: '💥 Tela <b>trincada</b>',
    badgeFixed: '✅ Tela <b>nova!</b>',
    phoneAria: 'Celular com a tela trincada. Toque no botão trocar a tela para ver a tela nova.',
    statusBroken: '⚠️ Tela quebrada',
    statusFixed: '✓ Tela nova — problema resolvido!',
    fixBtnToFixed: '🔧 Trocar a tela',
    fixBtnToBroken: '💥 Ver trincada de novo',
    fixBtnFixing: '🔧 Trocando a tela...',
    fixBtnBreaking: '💥 Trincando de novo...',
    fixHintInitial: 'Sua tela está assim? Toque no botão 👆',
    fixHintFixed: 'Viu? É assim que eu deixo seu celular 👇',
    fixHintFixing: 'Trocando... aguarde ✨',
    mqScreen: '📱 Tela', mqBattery: '🔋 Bateria', mqPort: '🔌 Conector de carga', mqButtons: '🔘 Botões',
    mqCamera: '📷 Câmera', mqBack: '🛠️ Tampa traseira', mqAndroid: '🤖 Android', mqIphone: '🍎 iPhone',
    servicesEyebrow: 'O que eu troco',
    servicesTitle: 'Arrumo o que o seu celular <span class="hl">precisar</span>',
    servicesSub: 'Não achou o seu problema aqui? Sem problema — me chama no WhatsApp que a gente vê juntos.',
    svc1Title: 'Troca de tela', svc1Desc: 'Tela trincada, quebrada, sem imagem ou com manchas. Recupere a aparência do seu aparelho.',
    svc2Title: 'Bateria', svc2Desc: 'Bateria descarregando rápido, inchada ou viciada. Troca rápida pra você voltar à rotina.',
    svc3Title: 'Conector de carga', svc3Desc: 'Celular que não carrega, carrega só mexendo no cabo ou não reconhece o carregador.',
    svc4Title: 'Botões', svc4Desc: 'Botão liga/desliga, volume ou botão principal travados, moles ou sem responder.',
    svc5Title: 'Câmera', svc5Desc: 'Câmera trincada, borrada, tremendo ou que parou de funcionar.',
    svc6Title: 'Tampa e outras peças', svc6Desc: 'Tampa/vidro traseiro quebrado e outras peças do aparelho. Pergunta que eu te falo se consigo.',
    svcCtaTitle: 'Seu caso não está na lista?',
    svcCtaDesc: 'Manda uma mensagem com o modelo do seu celular e o que aconteceu. Eu te respondo com a peça certa e o valor total.',
    svcCtaBtn: 'Falar comigo agora',
    artTitle: 'Calma, <span class="hl">tem solução!</span>',
    artSub: 'Não precisa trocar de celular. Consulte a disponibilidade da peça para o seu aparelho.',
    art1: '🔍 Consulte seu modelo', art2: '💴 ¥4.000 + peça', art3: '📲 Diversos modelos', art4: '💬 Fale conosco!',
    priceEyebrow: 'Preço claro, sem surpresa',
    priceTitle: 'Quanto custa <span class="hl">o conserto?</span>',
    priceYenSub: 'de mão de obra + valor da peça',
    priceSub: 'O valor total é a minha mão de obra somada à peça escolhida. O preço da peça varia conforme o modelo — confirmo com você antes de qualquer coisa.',
    opt1Tag: 'Qualidade máxima',
    opt1Title: 'Peça original',
    opt1Desc: 'A peça indicada pelo fabricante para o seu modelo, com as características originais do aparelho.',
    opt1Li1: 'Indicada para quem quer o aparelho como novo',
    opt1Li2: 'Visual e funcionamento fiéis ao original',
    opt1Li3: 'Valor varia conforme o modelo',
    opt2Tag: 'Custo-benefício',
    opt2Title: 'Peça alternativa',
    opt2Desc: 'A opção mais econômica, com ótimo custo-benefício para deixar seu celular funcionando de novo.',
    opt2Li1: 'Mais em conta, ideal para economizar',
    opt2Li2: 'Ótima para o dia a dia',
    opt2Li3: 'Você escolhe conforme o seu orçamento',
    priceNote: '💡 <b>Resumindo:</b> ¥4.000 de mão de obra + a peça (original ou alternativa). Me fala o modelo no WhatsApp que eu já te passo o total.',
    stepsTitle: 'Como funciona <span class="hl">é simples</span>',
    step1Title: 'Chama no WhatsApp', step1Desc: 'Me fala o modelo do celular e o que aconteceu com ele.',
    step2Title: 'Confirmo a peça', step2Desc: 'Verifico a disponibilidade e você escolhe: original ou alternativa.',
    step3Title: 'Valor total na hora', step3Desc: '¥4.000 de mão de obra + valor da peça. Sem surpresa depois.',
    step4Title: 'Agenda a troca', step4Desc: 'Combinamos o melhor horário — atendimento com agendamento.',
    quoteEyebrow: 'Peça seu orçamento',
    quoteTitle: 'Qual é o modelo do <span class="hl">seu celular?</span>',
    quoteSub: 'Atendo Android e iPhone, todos os modelos. Preenche aqui e a mensagem já vai pronta pro meu WhatsApp.',
    labelModel: 'Modelo do celular',
    placeholderModel: 'Ex.: iPhone 11, Galaxy A54, Redmi Note 12...',
    labelService: 'O que precisa trocar?',
    svcOpt1: 'Tela', svcOpt2: 'Bateria', svcOpt3: 'Conector de carga', svcOpt4: 'Botão liga/desliga ou volume',
    svcOpt5: 'Câmera', svcOpt6: 'Tampa / vidro traseiro', svcOpt7: 'Não sei / outro problema',
    labelPart: 'Tipo de peça',
    partOpt1: 'Não sei ainda — quero sua indicação', partOpt2: 'Peça original', partOpt3: 'Peça alternativa (mais econômica)',
    submitQuote: 'Enviar e pedir orçamento',
    examplesLabel: 'Exemplos:',
    faqTitle: 'Perguntas <span class="hl">frequentes</span>',
    faq1Q: 'Quanto vou pagar no total?',
    faq1A: '¥4.000 de mão de obra + o valor da peça. A peça pode ser original ou alternativa (mais econômica), e o valor varia conforme o modelo. Eu confirmo o total com você no WhatsApp antes de trocar qualquer coisa.',
    faq2Q: 'Você arruma Android também?',
    faq2A: 'Sim! Atendo Android e iPhone, de todos os modelos. É só me falar o modelo exato do seu aparelho.',
    faq3Q: 'Preciso agendar?',
    faq3A: 'Sim, o atendimento é com agendamento. Chama no WhatsApp, combinamos a peça e marcamos o melhor horário pra você.',
    faq4Q: 'Qual a diferença entre peça original e alternativa?',
    faq4A: 'A original é a peça indicada pelo fabricante, fiel às características do aparelho. A alternativa é a opção mais econômica, com ótimo custo-benefício para o dia a dia. Quem escolhe é você, conforme o seu orçamento.',
    faq5Q: 'Não sei o modelo do meu celular. E agora?',
    faq5A: 'Sem problema! Nas configurações do aparelho, em “Sobre o telefone”, aparece o modelo. Se não achar, manda uma foto do celular no WhatsApp que a gente identifica juntos.',
    faq6Q: 'Não achei meu problema no site. Você resolve?',
    faq6A: 'Provavelmente sim! Trabalho com troca de tela, bateria, conector de carga, botões, câmera, tampa traseira e outras peças. Se não estiver na lista, é só falar comigo.',
    finalEyebrow: 'Pronto para resolver?',
    finalTitle: 'Envie o modelo do seu<br><span class="hl">celular agora</span>',
    finalSub: 'Consulte a disponibilidade da peça e o valor total do seu orçamento — leva menos de 1 minuto.',
    finalBtn: '💬 Fale comigo no WhatsApp',
    footerText: '© <span id="year"></span> <b style="color:var(--text)">Jeferson Maeda</b> • Conserto de celulares • Atendimento com agendamento'
  },
  en: {
    pageTitle: 'Jeferson Maeda | Phone Repair — Android & iPhone',
    metaDesc: 'Screen and part replacement for Android and iPhone. Labor ¥4.000 + cost of the part. Original or alternative part. Service by appointment. Message me on WhatsApp.',
    logoSub: 'Phone repair',
    waGeneral: 'Hi Jeferson! I need a repair quote.',
    waHero: 'Hi Jeferson! My phone screen is cracked. My model is ',
    waCard: 'Hi Jeferson! My model is  and I need to replace ',
    waFinal: 'Hi Jeferson! I\'d like a quote. My model is ',
    waQuote: 'Hi Jeferson! I\'d like a quote.\n\n📱 Model: {modelo}\n🛠️ Needs replacing: {servico}\n🔧 Part: {peca}\n\nCould you tell me the total price?',
    floatWaAria: 'Chat on WhatsApp',
    heroEyebrow: '📱 Android &amp; iPhone • All models',
    heroTitle: 'Cracked your screen?<br><span class="hl">Stay calm — it\'s fixable!</span>',
    heroLead: 'I replace your phone\'s screen and parts so you don\'t have to buy a new device. Just tell me the model and I\'ll confirm the part and the total price with you.',
    heroWaBtn: 'Chat on WhatsApp',
    heroQuoteBtn: 'Get a quote ↓',
    chip1: '✓ Service <b>by appointment</b>',
    chip2: '✓ <b>Original or alternative</b> part',
    chip3: '✓ <b>All</b> models',
    priceChipT: '+ part',
    badgeBroken: '💥 Screen <b>cracked</b>',
    badgeFixed: '✅ Screen <b>like new!</b>',
    phoneAria: 'Phone with a cracked screen. Tap the replace screen button to see the new screen.',
    statusBroken: '⚠️ Broken screen',
    statusFixed: '✓ New screen — problem solved!',
    fixBtnToFixed: '🔧 Replace the screen',
    fixBtnToBroken: '💥 Show cracked again',
    fixBtnFixing: '🔧 Replacing the screen...',
    fixBtnBreaking: '💥 Cracking it again...',
    fixHintInitial: 'Is your screen like this? Tap the button 👆',
    fixHintFixed: 'See? That\'s how I leave your phone 👇',
    fixHintFixing: 'Replacing... hold on ✨',
    mqScreen: '📱 Screen', mqBattery: '🔋 Battery', mqPort: '🔌 Charging port', mqButtons: '🔘 Buttons',
    mqCamera: '📷 Camera', mqBack: '🛠️ Back cover', mqAndroid: '🤖 Android', mqIphone: '🍎 iPhone',
    servicesEyebrow: 'What I replace',
    servicesTitle: 'I fix whatever your phone <span class="hl">needs</span>',
    servicesSub: 'Didn\'t find your issue here? No problem — message me on WhatsApp and we\'ll figure it out together.',
    svc1Title: 'Screen replacement', svc1Desc: 'Cracked, broken screen, no image or with spots. Restore the look of your phone.',
    svc2Title: 'Battery', svc2Desc: 'Battery draining fast, swollen or worn out. Quick replacement to get you back to your routine.',
    svc3Title: 'Charging port', svc3Desc: 'Phone won\'t charge, only charges when you wiggle the cable, or doesn\'t recognize the charger.',
    svc4Title: 'Buttons', svc4Desc: 'Power, volume or home button stuck, loose or not responding.',
    svc5Title: 'Camera', svc5Desc: 'Cracked, blurry, shaky camera or one that stopped working.',
    svc6Title: 'Back cover & other parts', svc6Desc: 'Cracked back cover/glass and other phone parts. Just ask and I\'ll tell you if I can fix it.',
    svcCtaTitle: 'Your case isn\'t listed?',
    svcCtaDesc: 'Send me a message with your phone model and what happened. I\'ll reply with the right part and the total price.',
    svcCtaBtn: 'Message me now',
    artTitle: 'Stay calm, <span class="hl">there\'s a fix!</span>',
    artSub: 'No need to buy a new phone. Check part availability for your device.',
    art1: '🔍 Check your model', art2: '💴 ¥4.000 + part', art3: '📲 Many models', art4: '💬 Talk to us!',
    priceEyebrow: 'Clear price, no surprises',
    priceTitle: 'How much does <span class="hl">the repair cost?</span>',
    priceYenSub: 'labor + cost of the part',
    priceSub: 'The total price is my labor plus the chosen part. The part price varies by model — I confirm everything with you before starting.',
    opt1Tag: 'Top quality',
    opt1Title: 'Original part',
    opt1Desc: 'The part specified by the manufacturer for your model, with the phone\'s original characteristics.',
    opt1Li1: 'Ideal if you want your phone like new',
    opt1Li2: 'Looks and works just like the original',
    opt1Li3: 'Price varies by model',
    opt2Tag: 'Best value',
    opt2Title: 'Alternative part',
    opt2Desc: 'The more affordable option, great value to get your phone working again.',
    opt2Li1: 'Cheaper, ideal to save money',
    opt2Li2: 'Great for everyday use',
    opt2Li3: 'You choose according to your budget',
    priceNote: '💡 <b>In short:</b> ¥4.000 labor + the part (original or alternative). Tell me your model on WhatsApp and I\'ll send you the total.',
    stepsTitle: 'How it works <span class="hl">— it\'s simple</span>',
    step1Title: 'Message on WhatsApp', step1Desc: 'Tell me your phone model and what happened to it.',
    step2Title: 'I confirm the part', step2Desc: 'I check availability and you choose: original or alternative.',
    step3Title: 'Total price right away', step3Desc: '¥4.000 labor + cost of the part. No surprises later.',
    step4Title: 'Book the repair', step4Desc: 'We pick the best time — service by appointment.',
    quoteEyebrow: 'Get your quote',
    quoteTitle: 'What\'s your <span class="hl">phone model?</span>',
    quoteSub: 'I repair Android and iPhone, all models. Fill this in and the message is ready for my WhatsApp.',
    labelModel: 'Phone model',
    placeholderModel: 'E.g.: iPhone 11, Galaxy A54, Redmi Note 12...',
    labelService: 'What needs to be replaced?',
    svcOpt1: 'Screen', svcOpt2: 'Battery', svcOpt3: 'Charging port', svcOpt4: 'Power or volume button',
    svcOpt5: 'Camera', svcOpt6: 'Back cover / glass', svcOpt7: 'Not sure / another issue',
    labelPart: 'Part type',
    partOpt1: 'Not sure yet — I\'d like your recommendation', partOpt2: 'Original part', partOpt3: 'Alternative part (cheaper)',
    submitQuote: 'Send and request a quote',
    examplesLabel: 'Examples:',
    faqTitle: 'Frequently asked <span class="hl">questions</span>',
    faq1Q: 'How much will I pay in total?',
    faq1A: '¥4.000 labor + the cost of the part. The part can be original or alternative (cheaper), and the price varies by model. I confirm the total with you on WhatsApp before replacing anything.',
    faq2Q: 'Do you fix Android too?',
    faq2A: 'Yes! I repair Android and iPhone, all models. Just tell me the exact model of your phone.',
    faq3Q: 'Do I need an appointment?',
    faq3A: 'Yes, service is by appointment. Message me on WhatsApp, we\'ll confirm the part and book the best time for you.',
    faq4Q: 'What\'s the difference between original and alternative parts?',
    faq4A: 'The original is the part specified by the manufacturer, faithful to the phone\'s characteristics. The alternative part is the cheaper option, great value for everyday use. You choose according to your budget.',
    faq5Q: 'I don\'t know my phone model. What now?',
    faq5A: 'No problem! In the phone\'s settings, under "About phone", you\'ll find the model. If you can\'t find it, send a photo of the phone on WhatsApp and we\'ll figure it out together.',
    faq6Q: 'I didn\'t find my issue on the site. Can you fix it?',
    faq6A: 'Probably yes! I work with screen, battery, charging port, buttons, camera, back cover and other parts. If it\'s not listed, just talk to me.',
    finalEyebrow: 'Ready to fix it?',
    finalTitle: 'Send your phone model<br><span class="hl">right now</span>',
    finalSub: 'Check part availability and get your total quote — takes less than a minute.',
    finalBtn: '💬 Message me on WhatsApp',
    footerText: '© <span id="year"></span> <b style="color:var(--text)">Jeferson Maeda</b> • Phone repair • By appointment'
  },
  ja: {
    pageTitle: 'Jeferson Maeda | スマホ修理 — Android・iPhone',
    metaDesc: 'Android・iPhoneの画面交換や部品交換。工賃 ¥4.000 ＋ 部品代。純正部品・互換部品から選択可能。完全予約制。WhatsAppでお気軽にご連絡ください。',
    logoSub: 'スマホ修理',
    waGeneral: 'こんにちは、Jefersonさん！修理の見積もりをお願いします。',
    waHero: 'こんにちは、Jefersonさん！スマホの画面がヒビ割れました。機種は ',
    waCard: 'こんにちは、Jefersonさん！機種は  で、交換したいのは ',
    waFinal: 'こんにちは、Jefersonさん！見積もりをお願いします。機種は ',
    waQuote: 'こんにちは、Jefersonさん！見積もりをお願いします。\n\n📱 機種: {modelo}\n🛠️ 交換したい部品: {servico}\n🔧 部品の種類: {peca}\n\n合計金額を教えていただけますか？',
    floatWaAria: 'WhatsAppで連絡する',
    heroEyebrow: '📱 Android・iPhone • 全機種対応',
    heroTitle: '画面がヒビ割れた？<br><span class="hl">大丈夫、直せます！</span>',
    heroLead: 'スマホの画面や部品を交換して、本体を買い替えずに済むようにします。機種名を教えていただければ、部品と合計金額を確認します。',
    heroWaBtn: 'WhatsAppで相談',
    heroQuoteBtn: '見積もりを依頼 ↓',
    chip1: '✓ <b>完全予約制</b>での対応',
    chip2: '✓ <b>純正品・互換品</b>から選択',
    chip3: '✓ <b>全機種</b>対応',
    priceChipT: '+ 部品代',
    badgeBroken: '💥 画面 <b>ヒビ割れ</b>',
    badgeFixed: '✅ 画面 <b>新品同様！</b>',
    phoneAria: '画面がヒビ割れたスマホ。画面交換ボタンを押すと新しい画面になります。',
    statusBroken: '⚠️ 画面が割れています',
    statusFixed: '✓ 新しい画面 — 解決しました！',
    fixBtnToFixed: '🔧 画面を交換する',
    fixBtnToBroken: '💥 もう一度ヒビを見る',
    fixBtnFixing: '🔧 画面を交換中...',
    fixBtnBreaking: '💥 ヒビを戻しています...',
    fixHintInitial: '画面がこんな状態ですか？ボタンを押してみてください 👆',
    fixHintFixed: 'どうでしょう？これが修理後のスマホです 👇',
    fixHintFixing: '交換中です...お待ちください ✨',
    mqScreen: '📱 画面', mqBattery: '🔋 バッテリー', mqPort: '🔌 充電ポート', mqButtons: '🔘 ボタン',
    mqCamera: '📷 カメラ', mqBack: '🛠️ リアカバー', mqAndroid: '🤖 Android', mqIphone: '🍎 iPhone',
    servicesEyebrow: '交換できるもの',
    servicesTitle: 'スマホの <span class="hl">困った</span> を直します',
    servicesSub: 'ここにない症状でも大丈夫 — WhatsAppでお気軽にご相談ください。',
    svc1Title: '画面交換', svc1Desc: 'ヒビ割れ、破損、映像が出ない、シミなどの画面を交換。スマホを本来の見た目に戻します。',
    svc2Title: 'バッテリー交換', svc2Desc: 'すぐ減る、膨らんでいる、劣化しているバッテリーを交換。すぐに普段の生活に戻れます。',
    svc3Title: '充電ポート交換', svc3Desc: '充電できない、ケーブルを動かすと充電できる、充電器を認識しない。',
    svc4Title: 'ボタン交換', svc4Desc: '電源ボタン、音量ボタン、ホームボタンが固い、ぐらぐらする、反応しない。',
    svc5Title: 'カメラ交換', svc5Desc: 'カメラのヒビ、ピンぼけ、ぶれ、動作しない。',
    svc6Title: 'リアカバー・その他の部品', svc6Desc: '割れたリアカバーやガラス、その他の部品。対応できるかお気軽にご相談ください。',
    svcCtaTitle: 'リストにない症状ですか？',
    svcCtaDesc: '機種と症状をメッセージで送ってください。合う部品と合計金額をお伝えします。',
    svcCtaBtn: '今すぐ相談する',
    artTitle: '大丈夫、<span class="hl">直せます！</span>',
    artSub: '本体を買い替える必要はありません。お使いの機種の部品在庫をご確認ください。',
    art1: '🔍 機種を確認', art2: '💴 ¥4.000 + 部品代', art3: '📲 多くの機種に対応', art4: '💬 お問い合わせ！',
    priceEyebrow: '明朗価格、追加料金なし',
    priceTitle: '修理の料金は <span class="hl">いくら？</span>',
    priceYenSub: '工賃 + 部品代',
    priceSub: '合計金額は工賃とお選びの部品代の合計です。部品代は機種によって異なります。作業前に必ずご確認します。',
    opt1Tag: '最高品質',
    opt1Title: '純正部品',
    opt1Desc: 'メーカー指定の、お使いの機種用の純正部品。本体本来の性能を保ちます。',
    opt1Li1: '新品同様の状態を求める方に',
    opt1Li2: '見た目も動作も純正どおり',
    opt1Li3: '価格は機種により異なります',
    opt2Tag: 'コスパ重視',
    opt2Title: '互換部品',
    opt2Desc: 'よりお手頃な選択肢。スマホをまた使えるようにするコスパの良い部品です。',
    opt2Li1: 'より安価で節約したい方に',
    opt2Li2: '普段使いに最適',
    opt2Li3: 'ご予算に合わせて選べます',
    priceNote: '💡 <b>まとめ：</b>工賃 ¥4.000 ＋ 部品代（純正または互換）。WhatsAppで機種を教えていただければ合計金額をお伝えします。',
    stepsTitle: 'ご依頼の流れは <span class="hl">かんたん</span>',
    step1Title: 'WhatsAppで連絡', step1Desc: 'スマホの機種と症状を教えてください。',
    step2Title: '部品を確認', step2Desc: '在庫を確認し、純正か互換かを選んでいただきます。',
    step3Title: '合計金額をすぐにご案内', step3Desc: '工賃 ¥4.000 ＋ 部品代。後から追加料金なし。',
    step4Title: '日時を予約', step4Desc: 'ご都合の良い日時を決めましょう（完全予約制）。',
    quoteEyebrow: 'お見積もり依頼',
    quoteTitle: 'お使いのスマホの <span class="hl">機種は？</span>',
    quoteSub: 'AndroidもiPhoneも全機種対応。ここに入力すると、WhatsAppに送るメッセージが自動で作られます。',
    labelModel: 'スマホの機種',
    placeholderModel: '例：iPhone 11、Galaxy A54、Redmi Note 12...',
    labelService: '交換したい部品は？',
    svcOpt1: '画面', svcOpt2: 'バッテリー', svcOpt3: '充電ポート', svcOpt4: '電源・音量ボタン',
    svcOpt5: 'カメラ', svcOpt6: 'リアカバー・ガラス', svcOpt7: 'わからない・その他の症状',
    labelPart: '部品の種類',
    partOpt1: 'まだわからない — おすすめを教えてください', partOpt2: '純正部品', partOpt3: '互換部品（よりお手頃）',
    submitQuote: '送信して見積もりを依頼',
    examplesLabel: '例：',
    faqTitle: '<span class="hl">よくある</span>質問',
    faq1Q: '合計いくらかかりますか？',
    faq1A: '工賃 ¥4.000 ＋ 部品代です。部品は純正または互換（よりお手頃）から選べ、価格は機種により異なります。交換前にWhatsAppで合計金額を必ずご確認します。',
    faq2Q: 'Androidも修理できますか？',
    faq2A: 'はい！AndroidもiPhoneも全機種対応しています。お使いの機種名を教えてください。',
    faq3Q: '予約は必要ですか？',
    faq3A: 'はい、完全予約制です。WhatsAppでご連絡いただき、部品を確認してからご都合の良い日時を決めます。',
    faq4Q: '純正部品と互換部品の違いは？',
    faq4A: '純正品はメーカー指定の部品で、本体本来の性能を保ちます。互換品はよりお手頃で、普段使いにコスパの良い選択肢です。ご予算に合わせてお選びいただけます。',
    faq5Q: '自分のスマホの機種がわかりません。どうすれば？',
    faq5A: '大丈夫です！設定の「端末情報」に機種名が表示されます。見つからなければ、WhatsAppでスマホの写真を送ってください。一緒に確認します。',
    faq6Q: 'サイトにない症状でも直せますか？',
    faq6A: 'おそらく大丈夫です！画面、バッテリー、充電ポート、ボタン、カメラ、リアカバーなどの交換に対応しています。リストになければお気軽にご相談ください。',
    finalEyebrow: 'そろそろ直しませんか？',
    finalTitle: '今すぐスマホの機種を<br><span class="hl">送ってください</span>',
    finalSub: '部品の在庫と合計金額を確認できます。1分もかかりません。',
    finalBtn: '💬 WhatsAppで相談する',
    footerText: '© <span id="year"></span> <b style="color:var(--text)">Jeferson Maeda</b> • スマホ修理 • 完全予約制'
  },
  fil: {
    pageTitle: 'Jeferson Maeda | Pag-aayos ng Phone — Android at iPhone',
    metaDesc: 'Pagpapalit ng screen at piyesa para sa Android at iPhone. Labor ¥4.000 + halaga ng piyesa. Orihinal o alternatibong piyesa. By appointment. Mag-message sa WhatsApp.',
    logoSub: 'Pag-aayos ng phone',
    waGeneral: 'Kumusta Jeferson! Kailangan ko po ng quote para sa pagpapagawa.',
    waHero: 'Kumusta Jeferson! Nabiyak ang screen ng phone ko. Model ko ay ',
    waCard: 'Kumusta Jeferson! Model ko ay  at kailangan kong palitan ang ',
    waFinal: 'Kumusta Jeferson! Gusto ko po ng quote. Model ko ay ',
    waQuote: 'Kumusta Jeferson! Gusto ko po ng quote.\n\n📱 Model: {modelo}\n🛠️ Kailangang palitan: {servico}\n🔧 Piyesa: {peca}\n\nMaaari po bang malaman ang kabuuang halaga?',
    floatWaAria: 'Mag-message sa WhatsApp',
    heroEyebrow: '📱 Android at iPhone • Lahat ng modelo',
    heroTitle: 'Nabiyak ang screen?<br><span class="hl">Huwag mag-alala, may solusyon!</span>',
    heroLead: 'Pinapalitan ko ang screen at mga piyesa ng phone mo para hindi ka na kailangang bumili ng bagong unit. Sabihin mo lang ang model at kukumpirmahin ko ang piyesa at kabuuang halaga.',
    heroWaBtn: 'Mag-message sa WhatsApp',
    heroQuoteBtn: 'Humingi ng quote ↓',
    chip1: '✓ Serbisyo <b>by appointment</b>',
    chip2: '✓ Piyesa na <b>orihinal o alternatibo</b>',
    chip3: '✓ <b>Lahat</b> ng modelo',
    priceChipT: '+ piyesa',
    badgeBroken: '💥 Screen na <b>nabiyak</b>',
    badgeFixed: '✅ Bagong <b>screen!</b>',
    phoneAria: 'Phone na may nabiyak na screen. Pindutin ang button na palitan ang screen para makita ang bagong screen.',
    statusBroken: '⚠️ Sira ang screen',
    statusFixed: '✓ Bagong screen — ayos na!',
    fixBtnToFixed: '🔧 Palitan ang screen',
    fixBtnToBroken: '💥 Tingnan ulit ang basag',
    fixBtnFixing: '🔧 Pinapalitan ang screen...',
    fixBtnBreaking: '💥 Binabalik ang basag...',
    fixHintInitial: 'Ganito ba ang screen mo? Pindutin ang button 👆',
    fixHintFixed: 'Nakita mo? Ganito ko inaayos ang phone mo 👇',
    fixHintFixing: 'Pinapalitan... maghintay lang ✨',
    mqScreen: '📱 Screen', mqBattery: '🔋 Baterya', mqPort: '🔌 Charging port', mqButtons: '🔘 Mga button',
    mqCamera: '📷 Camera', mqBack: '🛠️ Back cover', mqAndroid: '🤖 Android', mqIphone: '🍎 iPhone',
    servicesEyebrow: 'Ang pinapalitan ko',
    servicesTitle: 'Inaayos ko ang <span class="hl">kailangan</span> ng phone mo',
    servicesSub: 'Wala sa listahan ang problema mo? Walang problema — mag-message sa WhatsApp at sabay nating tingnan.',
    svc1Title: 'Pagpalit ng screen', svc1Desc: 'Nabiyak, basag, walang display o may mantsa ang screen. Ibalik ang maayos na itsura ng phone mo.',
    svc2Title: 'Baterya', svc2Desc: 'Mabilis malowbat, umbok o pudpod na ang baterya. Mabilis na palit para makabalik ka agad sa araw-araw.',
    svc3Title: 'Charging port', svc3Desc: 'Ayaw mag-charge, nagcha-charge lang kapag ginagalaw ang cable, o ayaw makakilala ng charger.',
    svc4Title: 'Mga button', svc4Desc: 'Power, volume o home button na stuck, maluwag o walang response.',
    svc5Title: 'Camera', svc5Desc: 'Basag, malabo, nanginginig o bigla na lang hindi gumagana ang camera.',
    svc6Title: 'Back cover at ibang piyesa', svc6Desc: 'Basag na back cover/glass at iba pang piyesa ng phone. Magtanong lang at sasabihin ko kung kaya ko.',
    svcCtaTitle: 'Wala sa listahan ang problema mo?',
    svcCtaDesc: 'Magpadala ng mensahe kasama ang model ng phone mo at kung ano ang nangyari. Sasagutin kita ng tamang piyesa at kabuuang halaga.',
    svcCtaBtn: 'Message mo ako ngayon',
    artTitle: 'Huwag mag-alala, <span class="hl">may solusyon!</span>',
    artSub: 'Hindi mo kailangang bumili ng bagong phone. Itanong ang availability ng piyesa para sa unit mo.',
    art1: '🔍 I-check ang model mo', art2: '💴 ¥4.000 + piyesa', art3: '📲 Maraming modelo', art4: '💬 Kausapin kami!',
    priceEyebrow: 'Malinaw na presyo, walang sorpresa',
    priceTitle: 'Magkano ang <span class="hl">pagpapagawa?</span>',
    priceYenSub: 'labor + halaga ng piyesa',
    priceSub: 'Ang kabuuang halaga ay ang labor ko kasama ang napiling piyesa. Nag-iiba ang presyo ng piyesa depende sa model — ikukumpirma ko sa iyo bago ang lahat.',
    opt1Tag: 'Pinakamataas na kalidad',
    opt1Title: 'Orihinal na piyesa',
    opt1Desc: 'Ang piyesang itinakda ng manufacturer para sa model mo, na may orihinal na katangian ng phone.',
    opt1Li1: 'Para sa gustong maging parang bago ang phone',
    opt1Li2: 'Itsura at paggana na tulad ng orihinal',
    opt1Li3: 'Nag-iiba ang presyo depende sa model',
    opt2Tag: 'Sulit',
    opt2Title: 'Alternatibong piyesa',
    opt2Desc: 'Ang mas murang option, sulit para mapagana ulit ang phone mo.',
    opt2Li1: 'Mas mura, para makatipid',
    opt2Li2: 'Maganda para sa araw-araw',
    opt2Li3: 'Ikaw ang pipili ayon sa budget mo',
    priceNote: '💡 <b>Sa madaling salita:</b> ¥4.000 na labor + ang piyesa (orihinal o alternatibo). Sabihin mo ang model sa WhatsApp at ibibigay ko ang kabuuan.',
    stepsTitle: 'Paano ito gumagana <span class="hl">— simple lang</span>',
    step1Title: 'Mag-message sa WhatsApp', step1Desc: 'Sabihin mo ang model ng phone at kung ano ang nangyari.',
    step2Title: 'Kukumpirmahin ko ang piyesa', step2Desc: 'Titingnan ko kung available at pipili ka: orihinal o alternatibo.',
    step3Title: 'Kabuuang halaga agad', step3Desc: '¥4.000 na labor + halaga ng piyesa. Walang sorpresa sa huli.',
    step4Title: 'I-book ang pagpapalit', step4Desc: 'Magkasundo tayo sa pinakamagandang oras — by appointment.',
    quoteEyebrow: 'Humingi ng quote',
    quoteTitle: 'Ano ang <span class="hl">model ng phone mo?</span>',
    quoteSub: 'Android at iPhone, lahat ng modelo. Punan ito at ready na ang mensahe para sa WhatsApp ko.',
    labelModel: 'Model ng phone',
    placeholderModel: 'Hal.: iPhone 11, Galaxy A54, Redmi Note 12...',
    labelService: 'Ano ang kailangang palitan?',
    svcOpt1: 'Screen', svcOpt2: 'Baterya', svcOpt3: 'Charging port', svcOpt4: 'Power o volume button',
    svcOpt5: 'Camera', svcOpt6: 'Back cover / salamin sa likod', svcOpt7: 'Hindi pa sure / ibang problema',
    labelPart: 'Uri ng piyesa',
    partOpt1: 'Hindi pa sure — gusto ko ng rekomendasyon mo', partOpt2: 'Orihinal na piyesa', partOpt3: 'Alternatibong piyesa (mas mura)',
    submitQuote: 'Ipadala at humingi ng quote',
    examplesLabel: 'Mga halimbawa:',
    faqTitle: 'Mga <span class="hl">madalas itanong</span>',
    faq1Q: 'Magkano ang babayaran ko sa kabuuan?',
    faq1A: '¥4.000 na labor + halaga ng piyesa. Ang piyesa ay maaaring orihinal o alternatibo (mas mura), at nag-iiba ang presyo depende sa model. Ikukumpirma ko sa iyo ang kabuuan sa WhatsApp bago palitan ang anuman.',
    faq2Q: 'Nag-aayos ka rin ba ng Android?',
    faq2A: 'Oo! Android at iPhone, lahat ng modelo ang inaayos ko. Sabihin mo lang ang eksaktong model ng phone mo.',
    faq3Q: 'Kailangan ba ng appointment?',
    faq3A: 'Oo, by appointment ang serbisyo. Mag-message sa WhatsApp, pagkakasunduan natin ang piyesa at itatakda ang pinakamagandang oras para sa iyo.',
    faq4Q: 'Ano ang pagkakaiba ng orihinal at alternatibong piyesa?',
    faq4A: 'Ang orihinal ay ang itinakda ng manufacturer, tugma sa orihinal na katangian ng phone. Ang alternatibo ay mas murang option, sulit para sa araw-araw. Ikaw ang pipili ayon sa budget mo.',
    faq5Q: 'Hindi ko alam ang model ng phone ko. Paano?',
    faq5A: 'Walang problema! Sa settings ng phone, sa "About phone", makikita ang model. Kung hindi mo makita, magpadala ng picture ng phone sa WhatsApp at sabay nating tukuyin.',
    faq6Q: 'Wala sa site ang problema ko. Kaya mo bang ayusin?',
    faq6A: 'Malamang oo! Gumagawa ako ng screen, baterya, charging port, button, camera, back cover at iba pang piyesa. Kung wala sa listahan, kausapin mo lang ako.',
    finalEyebrow: 'Handa ka na bang ayusin?',
    finalTitle: 'Ipadala na ang model ng<br><span class="hl">phone mo ngayon</span>',
    finalSub: 'Itanong ang availability ng piyesa at ang kabuuang quote — wala pang 1 minuto.',
    finalBtn: '💬 Message mo ako sa WhatsApp',
    footerText: '© <span id="year"></span> <b style="color:var(--text)">Jeferson Maeda</b> • Pag-aayos ng phone • By appointment'
  }
};

// informações de cada idioma (para <html lang> e para a data)
const langMeta = {
  pt: { html: 'pt-BR', locale: 'pt-BR' },
  en: { html: 'en', locale: 'en-US' },
  ja: { html: 'ja', locale: 'ja-JP' },
  fil: { html: 'fil', locale: 'fil-PH' }
};
let currentLang = 'pt';
let renderPhoneUI = null; // preenchida mais abaixo pelo celular animado

// ===== TROCA DE IDIOMA =====
function setLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  currentLang = lang;
  const dict = translations[lang];

  // textos marcados com data-i18n
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const chave = el.dataset.i18n;
    if (dict[chave] !== undefined) el.innerHTML = dict[chave];
  });

  // placeholders de inputs (ex.: campo do modelo)
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    const chave = el.dataset.i18nPlaceholder;
    if (dict[chave] !== undefined) el.placeholder = dict[chave];
  });

  // aria-label (acessibilidade)
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    const chave = el.dataset.i18nAria;
    if (dict[chave] !== undefined) el.setAttribute('aria-label', dict[chave]);
  });

  // links do WhatsApp com mensagem pronta no idioma
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    const chave = a.dataset.wa;
    if (dict[chave] !== undefined) a.href = 'https://wa.me/818069556388?text=' + encodeURIComponent(dict[chave]);
  });

  // título da aba e descrição para o Google/redes
  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', dict.pageTitle);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', dict.metaDesc);

  document.documentElement.lang = langMeta[lang].html; // avisa o navegador o idioma da página

  // acende o botão do idioma ativo lá no topo
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    const ativo = btn.dataset.lang === lang;
    btn.classList.toggle('active', ativo);
    btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  });

  // partes geradas pelo JavaScript
  const ano = document.getElementById('year');
  if (ano) ano.textContent = new Date().getFullYear();
  if (typeof updatePhoneClock === 'function') updatePhoneClock();
  if (typeof renderPhoneUI === 'function') renderPhoneUI();
}
// clique nos botões do seletor: troca e guarda a escolha
document.querySelectorAll('.lang-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    setLanguage(btn.dataset.lang);
    localStorage.setItem('jm-lang', btn.dataset.lang);
  });
});

// descobre o idioma: escolha salva > idioma do aparelho > inglês
function pickLanguage() {
  const salvo = localStorage.getItem('jm-lang');
  if (salvo && translations[salvo]) return salvo;

  const preferidos = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];

  for (let i = 0; i < preferidos.length; i++) {
    const cod = preferidos[i].toLowerCase();
    if (cod.startsWith('pt')) return 'pt';
    if (cod.startsWith('ja')) return 'ja';
    if (cod.startsWith('fil') || cod.startsWith('tl')) return 'fil';
    if (cod.startsWith('en')) return 'en';
  }
  return 'en';
}

// duplica o marquee para loop contínuo
const track = document.getElementById('marqueeTrack');
track.innerHTML += track.innerHTML;

// faixa rolante: pausa enquanto segura o dedo (no PC, o hover já pausa)
const marquee = document.querySelector('.marquee');
if (marquee) {
  const pause = () => marquee.classList.add('paused');
  const resume = () => marquee.classList.remove('paused');
  marquee.addEventListener('pointerdown', pause);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => marquee.addEventListener(ev, resume));
}

// barra de progresso "bateria": enche conforme a rolagem
(function () {
  const widget = document.getElementById('batteryWidget');
  const batteryFill = document.getElementById('batteryFill');
  const batteryPct = document.getElementById('batteryPct');
  const batteryBolt = document.getElementById('batteryBolt');
  const stage = document.getElementById('sideStage');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!widget || !batteryFill || !batteryPct) return;
  let ticking = false;

  const mobileStage = document.getElementById('mobileListenStage');

  // lateral esquerda do desktop: o fio estica junto com a bateria
  function updateSide(p) {
    if (!stage) return;
    if (reducedMotion) {
      // sem animação: fone já plugado e tela acesa o tempo todo
      stage.style.setProperty('--p', '1');
      stage.classList.add('plugged');
      return;
    }
    stage.style.setProperty('--p', p.toFixed(4));
    stage.classList.toggle('plugged', p >= 0.985);
  }

  // no celular, animação curta e local: completa enquanto o trecho passa pela tela
  function updateMobileSide() {
    if (!mobileStage) return;
    if (reducedMotion) {
      mobileStage.style.setProperty('--mobile-travel', Math.max(0, mobileStage.getBoundingClientRect().width - 178) + 'px');
      mobileStage.style.setProperty('--mobile-p', '1');
      mobileStage.classList.add('plugged');
      return;
    }
    const rect = mobileStage.getBoundingClientRect();
    const start = window.innerHeight * 0.68;
    const p = Math.min(1, Math.max(0, (start - rect.top) / 240));
    mobileStage.style.setProperty('--mobile-travel', Math.max(0, rect.width - 178) + 'px');
    mobileStage.style.setProperty('--mobile-p', p.toFixed(4));
    mobileStage.classList.toggle('plugged', p >= 0.985);
  }

  function update() {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    {
      const pct = Math.round(p * 100);
      widget.classList.toggle('show', window.scrollY > 40);
      batteryFill.style.transform = 'scaleX(' + p + ')';
      batteryFill.style.background = pct >= 100 ? '#25d366' : pct >= 60 ? '#38c6ff' : pct >= 25 ? '#ffb020' : '#ff5a5a';
      batteryPct.textContent = pct + '%';
      if (batteryBolt) batteryBolt.textContent = pct >= 100 ? '✅' : '⚡';
    }
    updateSide(p);
    updateMobileSide();
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

// ano automático
document.getElementById('year').textContent = new Date().getFullYear();
function updatePhoneClock() {
  const agora = new Date();
  const locale = (langMeta[currentLang] || langMeta.pt).locale;

  const hora = agora.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit'
  });

  const data = agora.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  document.getElementById('phoneTime').textContent = hora;
  document.getElementById('phoneDate').textContent = data;
}

updatePhoneClock();
setInterval(updatePhoneClock, 1000);

// botões de exemplo preenchem o campo modelo
document.querySelectorAll('[data-modelo]').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById('modelo');
    input.value = btn.dataset.modelo;
    input.focus();
    document.getElementById('orcamento').scrollIntoView({behavior:'smooth'});
  });
});

// celular animado: botão alterna tela trincada <-> tela nova (sem autoplay)
(function () {
  const phone = document.getElementById('phone');
  const btn = document.getElementById('fixBtn');
  const badge = document.getElementById('phoneBadge');
  const status = document.getElementById('phoneStatus');
  const hint = document.getElementById('fixHint');
  if (!phone || !btn) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let fixed = false;        // a tela está mostrando o vidro novo agora
  let settled = false;      // estado "final" (selo, status e dica)
  let busy = null;          // 'fixing' | 'breaking' | null (durante a animação)

  // texto do idioma ativo (com português como reserva)
  function t(chave) {
    const dict = translations[currentLang] || translations.pt;
    return dict[chave] || translations.pt[chave] || '';
  }

  // redesenha tudo de acordo com o estado + idioma atual
  function render() {
    phone.classList.toggle('is-fixed', fixed);
    btn.disabled = busy !== null;
    btn.setAttribute('aria-pressed', String(settled));
    btn.textContent = busy === 'fixing' ? t('fixBtnFixing')
      : busy === 'breaking' ? t('fixBtnBreaking')
      : settled ? t('fixBtnToBroken') : t('fixBtnToFixed');
    badge.innerHTML = settled ? t('badgeFixed') : t('badgeBroken');
    status.textContent = settled ? t('statusFixed') : t('statusBroken');
    status.className = 'status ' + (settled ? 'fixed' : 'broken');
    hint.textContent = busy === 'fixing' ? t('fixHintFixing')
      : settled ? t('fixHintFixed') : t('fixHintInitial');
  }

  renderPhoneUI = render; // o setLanguage chama isso ao trocar de idioma
  render();

  btn.addEventListener('click', () => {
    if (busy) return;
    if (reduced) {
      fixed = !fixed;
      settled = fixed;
      phone.classList.remove('fixing');
      render();
      return;
    }
    if (!fixed) {
      busy = 'fixing';
      phone.classList.add('fixing');
      render();
      setTimeout(() => { fixed = true; render(); }, 300);
      setTimeout(() => {
        busy = null;
        settled = true;
        phone.classList.remove('fixing');
        render();
      }, 1600);
    } else {
      busy = 'breaking';
      fixed = false;
      render();
      setTimeout(() => {
        busy = null;
        settled = false;
        render();
      }, 900);
    }
  });
})();

// orçamento -> WhatsApp com mensagem pronta no idioma do visitante
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const dict = translations[currentLang] || translations.pt;
  const modelo = document.getElementById('modelo').value.trim();
  const servico = document.getElementById('servico').value;
  const peca = document.getElementById('peca').value;
  const msg = (dict.waQuote || translations.pt.waQuote)
    .replace('{modelo}', modelo)
    .replace('{servico}', servico)
    .replace('{peca}', peca);
  window.open('https://wa.me/818069556388?text=' + encodeURIComponent(msg), '_blank');
});

// ===== INICIALIZAÇÃO: aplica o idioma (salvo > aparelho > inglês) =====
setLanguage(pickLanguage());
