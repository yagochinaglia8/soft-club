/**
 * Soft AI knowledge base (files starting with "_" in /api are not routes on Vercel).
 *
 * Each entry: id, topic, keywords (lowercase, several languages, no accents needed),
 * q (the question in English) and a: { en, pt } (the approved answer).
 * The best matching entries are added to Soft AI's instructions on every question,
 * so its answers stay accurate and on brand. Without an API key, the best entry is
 * returned directly (in Portuguese for "pt", in English for the other languages).
 *
 * How to add knowledge: copy an entry, give it a new id, add keywords people would
 * really type (in every language you sell in) and write a short, honest answer.
 * Brand rules: gentle, simple, no dashes, no promises of results, no medical advice.
 * See docs/SOFT-AI-KB.md.
 */
export const KB = [
  /* ---------- Face yoga ---------- */
  {
    id: "face-yoga-what",
    topic: "face yoga",
    keywords: ["face yoga", "yoga facial", "yoga do rosto", "yoga du visage", "gesichtsyoga", "yoga facciale", "exercicio facial", "exercises face", "o que e yoga facial"],
    q: "What is face yoga and how does it help?",
    a: {
      en: "Face yoga is a set of gentle movements for the muscles under your skin. Done regularly, it helps your face look firmer and more lifted and it releases tension in the jaw and forehead. In the app every movement is shown in a real photo with a short timer.",
      pt: "A yoga facial é um conjunto de movimentos suaves para os músculos que ficam sob a pele. Feita com regularidade, ajuda o rosto a parecer mais firme e levantado e solta a tensão da mandíbula e da testa. No app cada movimento aparece numa foto real com um timer curto.",
    },
  },
  {
    id: "face-yoga-how-often",
    topic: "face yoga",
    keywords: ["how often", "quantas vezes", "frequencia", "todo dia", "every day", "cada dia", "jeden tag", "ogni giorno", "tous les jours", "how many times"],
    q: "How often should I do face yoga?",
    a: {
      en: "A little every day works better than a lot once a week. 5 minutes a day, 5 days a week, is a lovely rhythm. Your plan already spreads it for you.",
      pt: "Um pouco todo dia funciona melhor do que muito uma vez por semana. 5 minutos por dia, 5 dias por semana, é um ritmo lindo. O seu plano já distribui isso para você.",
    },
  },
  {
    id: "face-yoga-lines",
    topic: "face yoga",
    keywords: ["lines", "linhas", "rugas", "wrinkles", "rides", "falten", "rughe", "arrugas", "marcas", "expression lines", "linhas de expressao"],
    q: "Can face yoga make lines disappear?",
    a: {
      en: "We don’t promise to erase anything, and we’re honest about it. What many women notice is a softer, more rested look, because tense muscles let go and circulation improves. Combined with sleep, water and sun protection, it’s a beautiful daily habit.",
      pt: "A gente não promete apagar nada, e é sincera sobre isso. O que muitas mulheres percebem é um aspecto mais suave e descansado, porque os músculos tensos relaxam e a circulação melhora. Junto com sono, água e protetor solar, é um hábito diário lindo.",
    },
  },
  {
    id: "face-yoga-skincare-order",
    topic: "face yoga",
    keywords: ["cream", "creme", "serum", "oil", "oleo", "huile", "ol", "olio", "aceite", "before or after", "antes ou depois", "skincare", "hidratante", "moisturizer"],
    q: "Should I do the routines before or after skincare?",
    a: {
      en: "Do them on clean skin with a little serum, oil or moisturiser, so your fingers glide without pulling. Then finish your routine as usual, with sunscreen in the morning.",
      pt: "Faça com a pele limpa e um pouco de sérum, óleo ou hidratante, para os dedos deslizarem sem puxar. Depois termine a sua rotina normalmente, com protetor solar de manhã.",
    },
  },
  /* ---------- Lymphatic massage ---------- */
  {
    id: "massage-puffy",
    topic: "lymphatic massage",
    keywords: ["puffy", "inchado", "inchaco", "inchada", "gonfle", "geschwollen", "gonfio", "hinchada", "depuff", "desinchar", "olheira", "eye bags", "bolsas"],
    q: "How can I reduce morning puffiness?",
    a: {
      en: "Start with the 4 minute depuff massage: always sweep from the centre of your face out to your ears and then down your neck. A glass of water, a cool rinse and a little more sleep help too. Gentle hands, no pressing.",
      pt: "Comece pela massagem de 4 minutos para desinchar: deslize sempre do centro do rosto para as orelhas e depois desça pelo pescoço. Um copo de água, um enxágue fresco e um pouco mais de sono também ajudam. Mãos leves, sem apertar.",
    },
  },
  {
    id: "massage-what",
    topic: "lymphatic massage",
    keywords: ["lymphatic", "linfatica", "drenagem", "drainage", "lymph", "linfatico", "drenaje", "drenaggio", "massage", "massagem", "masaje", "massaggio"],
    q: "What is lymphatic face massage?",
    a: {
      en: "It’s a very light massage that follows the direction your body naturally drains fluid: from the face towards the ears and down the neck. It helps your face look less puffy and more awake. Light pressure is the secret.",
      pt: "É uma massagem bem leve que segue o caminho natural de drenagem do corpo: do rosto para as orelhas e pescoço abaixo. Ajuda o rosto a parecer menos inchado e mais desperto. O segredo é a pressão leve.",
    },
  },
  {
    id: "massage-tools",
    topic: "lymphatic massage",
    keywords: ["gua sha", "roller", "rolo", "jade", "quartz", "quartzo", "tool", "ferramenta", "acessorio", "equipment", "equipamento"],
    q: "Do I need a gua sha or roller?",
    a: {
      en: "No. Every routine is made for your hands. If you already love your gua sha or roller, you can use it with the same direction and the same light pressure.",
      pt: "Não. Todas as rotinas são feitas para as suas mãos. Se você já ama o seu gua sha ou rolo, pode usar seguindo a mesma direção e a mesma pressão leve.",
    },
  },
  /* ---------- Pilates ---------- */
  {
    id: "pilates-why",
    topic: "pilates",
    keywords: ["pilates", "why pilates", "por que pilates", "pourquoi pilates", "warum pilates", "perche pilates", "porque pilates", "corpo", "body"],
    q: "Why is there Pilates in a skin app?",
    a: {
      en: "Because your skin reflects your body. Gentle Pilates improves circulation and posture, so your skin looks fresher and your neck and jawline more defined. That’s why about 30% of your plan is body work.",
      pt: "Porque a sua pele reflete o seu corpo. O Pilates suave melhora a circulação e a postura, e a pele fica com aspecto mais fresco e o pescoço e a mandíbula mais definidos. Por isso cerca de 30% do seu plano é de corpo.",
    },
  },
  {
    id: "pilates-beginner",
    topic: "pilates",
    keywords: ["beginner", "iniciante", "nunca fiz", "never done", "debutante", "anfangerin", "principiante", "first time", "primeira vez", "dificil", "hard"],
    q: "I’ve never done Pilates. Can I follow?",
    a: {
      en: "Yes. Every body routine is made for beginners, on a mat, at home, with no equipment. Each step has a photo, so you can check your position and go at your own pace.",
      pt: "Pode sim. Todas as rotinas de corpo são para iniciantes, no tapete, em casa, sem equipamento. Cada passo tem uma foto, para você conferir a posição e ir no seu ritmo.",
    },
  },
  {
    id: "pilates-mat",
    topic: "pilates",
    keywords: ["mat", "tapete", "esterilla", "tapis", "matte", "tappetino", "chao", "floor", "material"],
    q: "What do I need for the body routines?",
    a: {
      en: "Just a mat or a soft rug and comfortable clothes. A cushion under your head is welcome. That’s all.",
      pt: "Só um tapete ou um lugar macio e uma roupa confortável. Uma almofada sob a cabeça é bem-vinda. Só isso.",
    },
  },
  /* ---------- Stretching and tension ---------- */
  {
    id: "stretch-jaw",
    topic: "stretching",
    keywords: ["jaw", "mandibula", "maxilar", "clench", "apertar", "bruxismo", "machoire", "kiefer", "mascella", "mandibula tensa", "dentes"],
    q: "My jaw is always tense. What can I do?",
    a: {
      en: "Start your day with the 2 minute jaw release: lips closed, teeth apart, tongue resting on the roof of your mouth. Small slow circles on the jaw joints and long exhales help a lot. If you have pain or clicking, check with a dentist or doctor.",
      pt: "Comece o dia com os 2 minutos de alívio da mandíbula: lábios fechados, dentes separados, língua apoiada no céu da boca. Círculos pequenos e lentos na articulação e expirações longas ajudam muito. Se sentir dor ou estalos, procure um dentista ou médico.",
    },
  },
  {
    id: "stretch-neck",
    topic: "stretching",
    keywords: ["neck", "pescoco", "nuca", "cou", "nuque", "nacken", "hals", "collo", "cuello", "stiff", "duro", "travado", "tech neck", "celular", "phone"],
    q: "My neck is stiff from the phone. Can it show on my face?",
    a: {
      en: "Yes, looking down for hours pulls your neck forward and tenses your jaw. The neck and jaw release and the chest opener help you stand taller. Try lifting your phone to eye level too.",
      pt: "Pode sim, olhar para baixo por horas puxa o pescoço para frente e tensiona a mandíbula. O alívio de pescoço e mandíbula e a abertura do peito ajudam você a ficar mais alta. Tente também levantar o celular até a altura dos olhos.",
    },
  },
  {
    id: "stretch-forehead",
    topic: "stretching",
    keywords: ["forehead", "testa", "frown", "franzir", "front", "stirn", "fronte", "frente", "11", "entre as sobrancelhas"],
    q: "How can I relax my forehead?",
    a: {
      en: "Slide your fingers from the centre of your forehead out to your temples, slowly, 10 times. Then close your eyes and soften your brows on a long exhale. It’s in your morning face routine.",
      pt: "Deslize os dedos do centro da testa até as têmporas, devagar, 10 vezes. Depois feche os olhos e solte as sobrancelhas numa expiração longa. Isso está na sua rotina facial da manhã.",
    },
  },
  /* ---------- Sleep ---------- */
  {
    id: "sleep-skin",
    topic: "sleep",
    keywords: ["sleep", "sono", "dormir", "insomnia", "insonia", "sommeil", "schlaf", "sonno", "sueno", "night", "noite", "cansada", "tired"],
    q: "Does sleep really change my skin?",
    a: {
      en: "Yes. Your skin does most of its repair work while you sleep, so short nights often show as a tired, puffy look. The evening wind down helps you fall asleep sooner: lights low, phone away, legs up the wall and slow breathing.",
      pt: "Muda sim. A pele faz a maior parte da reparação enquanto você dorme, por isso noites curtas costumam aparecer como cara cansada e inchada. O ritual da noite ajuda a pegar no sono mais cedo: luz baixa, celular longe, pernas na parede e respiração lenta.",
    },
  },
  {
    id: "sleep-breath",
    topic: "sleep",
    keywords: ["breath", "respiracao", "respirar", "breathing", "478", "4 7 8", "respiration", "atmung", "respiro", "respiracion", "anxiety", "ansiedade"],
    q: "What is the 4 7 8 breath?",
    a: {
      en: "Breathe in through your nose for 4, hold for 7 and breathe out slowly through your mouth for 8. Repeat 4 times. It calms the body before sleep. If you feel dizzy, go back to normal breathing.",
      pt: "Inspire pelo nariz contando 4, segure por 7 e solte devagar pela boca contando 8. Repita 4 vezes. Acalma o corpo antes de dormir. Se sentir tontura, volte a respirar normalmente.",
    },
  },
  {
    id: "sleep-position",
    topic: "sleep",
    keywords: ["pillow", "travesseiro", "silk", "seda", "fronha", "position", "posicao", "side", "lado", "barriga para baixo"],
    q: "Does my sleeping position matter?",
    a: {
      en: "Sleeping on your back with your head slightly raised can mean a less puffy face in the morning. A soft pillowcase is kind to your skin too. Comfort comes first, so do what lets you sleep well.",
      pt: "Dormir de barriga para cima com a cabeça um pouco elevada pode deixar o rosto menos inchado de manhã. Uma fronha macia também é gentil com a pele. O conforto vem primeiro, então faça o que te deixa dormir bem.",
    },
  },
  /* ---------- Hydration and food ---------- */
  {
    id: "water",
    topic: "hydration",
    keywords: ["water", "agua", "hydration", "hidratacao", "drink", "beber", "eau", "wasser", "acqua", "glasses", "copos", "litros", "liters"],
    q: "How much water should I drink for my skin?",
    a: {
      en: "There’s no magic number, but most women feel better with 6 to 8 glasses a day, more if it’s hot or you move a lot. A simple trick: a glass when you wake up and one with every meal.",
      pt: "Não existe número mágico, mas a maioria das mulheres se sente melhor com 6 a 8 copos por dia, mais se estiver calor ou se você se movimenta muito. Um truque simples: um copo ao acordar e um em cada refeição.",
    },
  },
  {
    id: "food-glow",
    topic: "food",
    keywords: ["food", "comida", "alimentacao", "diet", "dieta", "eat", "comer", "sugar", "acucar", "nourriture", "ernahrung", "cibo", "alimentacion"],
    q: "What should I eat for glowing skin?",
    a: {
      en: "No diets here. Simple habits help: colourful vegetables and fruit, a good fat like olive oil or nuts, enough protein and water. Less sugar and alcohol often shows as a fresher face. If you have health needs, talk to a nutritionist.",
      pt: "Aqui não tem dieta. Hábitos simples ajudam: verduras e frutas coloridas, uma gordura boa como azeite ou castanhas, proteína e água suficientes. Menos açúcar e álcool costuma aparecer como um rosto mais fresco. Se tiver necessidades de saúde, fale com um nutricionista.",
    },
  },
  {
    id: "salt-alcohol",
    topic: "food",
    keywords: ["salt", "sal", "alcohol", "alcool", "wine", "vinho", "sel", "salz", "sale", "vino", "night out", "festa"],
    q: "Why do I wake up puffy after salty food or wine?",
    a: {
      en: "Salt and alcohol make your body hold more water, and it often shows around the eyes the next morning. Drink an extra glass of water and start the day with the depuff massage. No guilt, just a little care.",
      pt: "Sal e álcool fazem o corpo reter mais água, e isso costuma aparecer ao redor dos olhos na manhã seguinte. Beba um copo de água a mais e comece o dia com a massagem para desinchar. Sem culpa, só um pouco de cuidado.",
    },
  },
  /* ---------- Skincare basics ---------- */
  {
    id: "sunscreen",
    topic: "skincare",
    keywords: ["sunscreen", "protetor", "spf", "sun", "sol", "fps", "solaire", "sonnenschutz", "solare", "protector"],
    q: "Do I really need sunscreen every day?",
    a: {
      en: "Yes, it’s the kindest thing you can do for your skin every morning, even on cloudy days. Choose one you enjoy using, so you actually use it.",
      pt: "Sim, é o carinho mais importante que você pode dar para a sua pele toda manhã, mesmo em dias nublados. Escolha um que você goste de usar, para usar de verdade.",
    },
  },
  {
    id: "skincare-simple",
    topic: "skincare",
    keywords: ["routine", "rotina", "products", "produtos", "skincare", "what to buy", "o que comprar", "basic", "basico", "steps", "passos"],
    q: "What is a simple skincare routine?",
    a: {
      en: "Morning: gentle cleanser, moisturiser, sunscreen. Evening: cleanse and moisturise. That’s enough for most women. Your Soft Club routines help those products work better from the inside out.",
      pt: "De manhã: limpeza suave, hidratante e protetor solar. À noite: limpeza e hidratante. Isso basta para a maioria das mulheres. As rotinas do Soft Club ajudam esses produtos a funcionarem melhor de dentro para fora.",
    },
  },
  {
    id: "sensitive-skin",
    topic: "skincare",
    keywords: ["sensitive", "sensivel", "red", "vermelha", "rosacea", "irritation", "irritacao", "sensible", "empfindlich", "sensibile", "acne", "espinha"],
    q: "I have sensitive skin. Can I do the massage?",
    a: {
      en: "Usually yes, with very light pressure and a little oil or moisturiser so nothing pulls. Skip any area that is irritated or broken. If you have rosacea, acne or a skin condition, check with your dermatologist first.",
      pt: "Normalmente sim, com pressão bem leve e um pouco de óleo ou hidratante para nada puxar. Pule qualquer área irritada ou machucada. Se você tem rosácea, acne ou alguma condição de pele, fale antes com o seu dermatologista.",
    },
  },
  /* ---------- How the platform works ---------- */
  {
    id: "app-photos",
    topic: "platform",
    keywords: ["video", "videos", "photo", "foto", "fotos", "how routines work", "como funciona a rotina", "player", "timer", "passo a passo", "step by step"],
    q: "Are the routines videos?",
    a: {
      en: "No, every routine is real photos, step by step. Each step shows one movement, a short text and a gentle timer. Tap next when you’re ready, or pause any time.",
      pt: "Não, todas as rotinas são fotos reais, passo a passo. Cada passo mostra um movimento, um texto curto e um timer suave. Toque em próximo quando estiver pronta, ou pause quando quiser.",
    },
  },
  {
    id: "app-install",
    topic: "platform",
    keywords: ["install", "instalar", "app store", "play store", "download", "baixar", "home screen", "tela inicial", "iphone", "android", "installer", "installieren", "installare"],
    q: "How do I install the app?",
    a: {
      en: "On iPhone, open the site in Safari, tap Share and choose Add to Home Screen. On Android, open it in Chrome, tap the menu and choose Install app. It then opens like any app, no store needed.",
      pt: "No iPhone, abra o site no Safari, toque em Compartilhar e escolha Adicionar à Tela de Início. No Android, abra no Chrome, toque no menu e escolha Instalar app. Depois ele abre como qualquer app, sem precisar de loja.",
    },
  },
  {
    id: "app-plan",
    topic: "platform",
    keywords: ["plan", "plano", "glow plan", "personal", "pessoal", "change plan", "mudar plano", "analise", "analysis", "quiz"],
    q: "How is my Glow Plan made?",
    a: {
      en: "From your 16 answers in the skin analysis: your skin, sleep, stress, screen time and how much time you have. About 70% is face routines and 30% body routines that help your skin. It updates every week as you go.",
      pt: "A partir das suas 16 respostas na análise de pele: pele, sono, estresse, tempo de tela e quanto tempo você tem. Cerca de 70% são rotinas de rosto e 30% de corpo que ajudam a pele. Ele se atualiza toda semana conforme você avança.",
    },
  },
  {
    id: "app-glow-score",
    topic: "platform",
    keywords: ["glow score", "score", "pontuacao", "nota", "points", "pontos", "progress", "progresso"],
    q: "What is the glow score?",
    a: {
      en: "It’s a wellbeing indicator built from your answers and the days you show up. It grows a little with every active day to keep you motivated. It isn’t a medical measure.",
      pt: "É um indicador de bem-estar feito a partir das suas respostas e dos dias em que você aparece. Ele cresce um pouco a cada dia ativo para te manter motivada. Não é uma medida médica.",
    },
  },
  {
    id: "app-missed-days",
    topic: "platform",
    keywords: ["missed", "skipped", "pulei", "falhei", "parei", "stopped", "streak", "sequencia", "voltar", "come back", "lazy", "preguica"],
    q: "I skipped a few days. What now?",
    a: {
      en: "Your skin doesn’t keep score. Just open today’s plan and do one routine, even 5 minutes. Tomorrow is a new day too 🤍",
      pt: "A sua pele não fica contando. Só abra o plano de hoje e faça uma rotina, nem que sejam 5 minutos. Amanhã é um novo dia também 🤍",
    },
  },
  {
    id: "app-time",
    topic: "platform",
    keywords: ["10 minutes", "10 minutos", "short on time", "sem tempo", "no time", "busy", "ocupada", "pouco tempo", "quick", "rapido"],
    q: "I only have 10 minutes today.",
    a: {
      en: "Do your 5 minute face routine and the 5 minute neck and jaw release. Pilates can wait until tomorrow, your skin still gets its glow today.",
      pt: "Faça a rotina facial de 5 minutos e o alívio de pescoço e mandíbula de 5 minutos. O Pilates pode esperar até amanhã, a sua pele ganha o glow dela hoje mesmo.",
    },
  },
  {
    id: "app-results",
    topic: "platform",
    keywords: ["results", "resultado", "resultados", "when", "quando", "how long", "quanto tempo", "resultats", "ergebnisse", "risultati", "funciona", "works"],
    q: "When will I see results?",
    a: {
      en: "Every woman has her own pace. Usually you first notice a less tense face, then lighter mornings. What makes the difference is your 15 minutes every day, not doing a lot at once.",
      pt: "Cada mulher tem o seu ritmo. Normalmente você nota primeiro o rosto menos tenso, depois manhãs mais leves. O que faz a diferença são os seus 15 minutos todo dia, não fazer muito de uma vez.",
    },
  },
  /* ---------- Plans and billing ---------- */
  {
    id: "billing-trial",
    topic: "billing",
    keywords: ["trial", "teste", "7", "refund", "reembolso", "devolucao", "money back", "garantia", "essai", "rembourse", "erstattung", "rimborso", "prueba"],
    q: "How do the first month and the refund work?",
    a: {
      en: "Your first month costs €7 with full access. From the second month it’s €19 a month, cancel anytime. If you don’t love it, send one email to hello@softclub.co within the first 3 days and you get 100% back.",
      pt: "O seu primeiro mês custa €7, com acesso completo. A partir do segundo mês são €19 por mês, e você cancela quando quiser. Se não amar, mande um e-mail para hello@softclub.co nos 3 primeiros dias e recebe 100% de volta.",
    },
  },
  {
    id: "billing-plans",
    topic: "billing",
    keywords: ["price", "preco", "monthly", "mensal", "lifetime", "vitalicio", "plans", "planos", "cost", "custa", "prix", "preis", "prezzo", "precio", "assinatura", "subscription"],
    q: "What plans are there?",
    a: {
      en: "The first month is €7. After that you can stay on Monthly at €19 a month, cancel anytime, or switch to Lifetime access at €97, paid once and yours forever with no subscription.",
      pt: "O primeiro mês é €7. Depois você fica no Mensal por €19 ao mês, cancele quando quiser, ou passa para o Acesso vitalício por €97, pago uma vez e seu para sempre, sem assinatura.",
    },
  },
  {
    id: "billing-cancel",
    topic: "billing",
    keywords: ["cancel", "cancelar", "unsubscribe", "stop paying", "parar de pagar", "annuler", "kundigen", "disdire", "cancelacion"],
    q: "How do I cancel?",
    a: {
      en: "In two clicks from your account, no emails or calls. Lifetime access is a single payment, so there is nothing to cancel. For any problem, write to hello@softclub.co.",
      pt: "Em dois cliques na sua conta, sem e-mails nem ligações. O acesso vitalício é um pagamento único, então não há nada para cancelar. Para qualquer problema, escreva para hello@softclub.co.",
    },
  },
  {
    id: "billing-extras",
    topic: "billing",
    keywords: ["sculpt", "face map", "mapa", "pdf", "bonus", "bonus", "extra", "upsell", "comprar mais"],
    q: "What are Pilates Sculpt 21 and the Glow Face Map?",
    a: {
      en: "Pilates Sculpt 21 is a 21 day program of Pilates and face yoga together, €19 once. The 30 Day Glow Face Map is a printable PDF with one face routine per day, €9. Both are optional extras.",
      pt: "O Pilates Sculpt 21 é um programa de 21 dias com Pilates e yoga facial juntos, €19 uma vez. O Mapa Facial Glow de 30 Dias é um PDF para imprimir com uma rotina facial por dia, €9. Os dois são extras opcionais.",
    },
  },
  {
    id: "account-login",
    topic: "billing",
    keywords: ["login", "password", "senha", "acesso", "access", "account", "conta", "email", "connexion", "anmelden", "accesso"],
    q: "I can’t log in.",
    a: {
      en: "Check your inbox and spam for the login link we sent. If it still doesn’t work, write to hello@softclub.co and we’ll help you quickly.",
      pt: "Procure na caixa de entrada e no spam o link de acesso que enviamos. Se ainda não funcionar, escreva para hello@softclub.co e a gente te ajuda rapidinho.",
    },
  },
  /* ---------- Safety ---------- */
  {
    id: "safety-botox",
    topic: "safety",
    keywords: ["botox", "filler", "preenchimento", "procedure", "procedimento", "laser", "peeling", "harmonizacao", "toxina", "acido hialuronico"],
    q: "Can I do the routines after Botox or fillers?",
    a: {
      en: "Please check with the professional who did your treatment first. Usually they ask you to avoid massaging the area for a while. You can keep the body and sleep routines in the meantime.",
      pt: "Confirme antes com o profissional que fez o seu procedimento. Normalmente pedem para evitar massagear a área por um tempo. Enquanto isso você pode seguir com as rotinas de corpo e de sono.",
    },
  },
  {
    id: "safety-pregnancy",
    topic: "safety",
    keywords: ["pregnant", "gravida", "gestante", "pregnancy", "gravidez", "postpartum", "pos parto", "enceinte", "schwanger", "incinta", "embarazada"],
    q: "Can I follow the plan while pregnant?",
    a: {
      en: "Gentle face routines are usually fine, but please check with your doctor or midwife before any body routine. Your wellbeing comes first.",
      pt: "As rotinas faciais suaves costumam ser tranquilas, mas fale com o seu médico ou obstetra antes de qualquer rotina de corpo. O seu bem-estar vem primeiro.",
    },
  },
  {
    id: "safety-pain",
    topic: "safety",
    keywords: ["pain", "dor", "hurts", "doi", "injury", "lesao", "douleur", "schmerz", "dolore", "dolor", "headache", "dor de cabeca", "tontura", "dizzy"],
    q: "It hurts when I do a movement.",
    a: {
      en: "Stop that movement. Nothing in Soft Club Wellness should hurt. Try a smaller range or skip it, and if the pain stays, check with a doctor or physiotherapist.",
      pt: "Pare esse movimento. Nada no Soft Club Wellness deveria doer. Tente uma amplitude menor ou pule, e se a dor continuar, procure um médico ou fisioterapeuta.",
    },
  },
  {
    id: "safety-medical",
    topic: "safety",
    keywords: ["medical", "medico", "doctor", "doenca", "condition", "condicao", "medication", "remedio", "medicamento", "diagnosis", "diagnostico", "tratamento", "treatment"],
    q: "Is Soft Club Wellness a medical program?",
    a: {
      en: "No, it’s a wellbeing and lifestyle program. Soft AI shares wellbeing tips, not medical advice. For any health question, your doctor or dermatologist is the right person.",
      pt: "Não, é um programa de bem-estar e estilo de vida. A Soft AI dá dicas de bem-estar, não orientação médica. Para qualquer questão de saúde, o seu médico ou dermatologista é a pessoa certa.",
    },
  },
  /* ---------- Products and ingredients ---------- */
  {
    id: "retinol",
    topic: "products",
    keywords: ["retinol", "retinoid", "retinoide", "retinal", "tretinoin", "tretinoina", "vitamin a", "vitamina a"],
    q: "What does retinol do?",
    a: {
      en: "Retinol is a form of vitamin A that helps skin renew itself, so texture, fine lines and dark spots look softer over time. Start slowly: 2 nights a week, a pea sized amount, at night only, then sunscreen every morning. It can sting or peel at first. Avoid it if you are pregnant or breastfeeding, and ask your dermatologist if your skin is very sensitive.",
      pt: "O retinol é uma forma de vitamina A que ajuda a pele a se renovar, e com o tempo a textura, as linhas finas e as manchas ficam mais suaves. Comece devagar: 2 noites por semana, uma quantidade do tamanho de uma ervilha, só à noite, e protetor solar toda manhã. No começo pode arder ou descamar. Evite se estiver grávida ou amamentando, e fale com o seu dermatologista se a pele for muito sensível.",
    },
  },
  {
    id: "vitamin-c",
    topic: "products",
    keywords: ["vitamin c", "vitamina c", "ascorbic", "ascorbico", "antioxidant", "antioxidante", "vit c", "vitamine c"],
    q: "What is vitamin C for?",
    a: {
      en: "Vitamin C is an antioxidant that helps protect skin from daily stress like sun and pollution and gives a brighter, more even look. Use it in the morning before your moisturiser and sunscreen. Keep it closed and away from light, because it oxidises.",
      pt: "A vitamina C é um antioxidante que ajuda a proteger a pele do estresse do dia, como sol e poluição, e deixa o tom mais iluminado e uniforme. Use de manhã, antes do hidratante e do protetor solar. Guarde bem fechada e longe da luz, porque ela oxida.",
    },
  },
  {
    id: "niacinamide",
    topic: "products",
    keywords: ["niacinamide", "niacinamida", "vitamin b3", "vitamina b3", "pores", "poros", "vitamin c or niacinamide", "vitamina c ou niacinamida"],
    q: "Vitamin C or niacinamide?",
    a: {
      en: "Both are lovely and can live in the same routine. Vitamin C is best in the morning for brightness and protection. Niacinamide is gentle, helps balance oil, the look of pores and redness, and works morning or night. If your skin is sensitive, start with niacinamide.",
      pt: "As duas são ótimas e podem estar na mesma rotina. A vitamina C funciona melhor de manhã, para luminosidade e proteção. A niacinamida é gentil, ajuda a equilibrar a oleosidade, o aspecto dos poros e a vermelhidão, e pode ser usada de manhã ou à noite. Se a sua pele é sensível, comece pela niacinamida.",
    },
  },
  {
    id: "hyaluronic",
    topic: "products",
    keywords: ["hyaluronic", "hialuronico", "acido hialuronico", "hyaluronique", "hyaluron", "ialuronico", "hydration serum", "serum hidratante"],
    q: "What is hyaluronic acid for?",
    a: {
      en: "Hyaluronic acid holds water in the skin, so it looks plumper and fresher. Apply it on slightly damp skin and seal it with a moisturiser, especially in dry air. It suits almost every skin type.",
      pt: "O ácido hialurônico segura água na pele, e ela fica com aspecto mais cheio e fresco. Aplique com a pele levemente úmida e finalize com um hidratante, principalmente em ambientes secos. Combina com quase todos os tipos de pele.",
    },
  },
  {
    id: "ceramides",
    topic: "products",
    keywords: ["ceramide", "ceramida", "barrier", "barreira", "repair", "reparar", "tight", "repuxando"],
    q: "What are ceramides?",
    a: {
      en: "Ceramides are part of your skin’s natural barrier. Creams with ceramides help skin hold water and feel less tight, which is lovely for dry or sensitive skin and after too many active products.",
      pt: "As ceramidas fazem parte da barreira natural da pele. Cremes com ceramidas ajudam a pele a segurar água e a repuxar menos, o que é ótimo para pele seca ou sensível e depois de usar muitos ativos.",
    },
  },
  {
    id: "acids",
    topic: "products",
    keywords: ["aha", "bha", "glycolic", "glicolico", "salicylic", "salicilico", "exfoliant", "esfoliante", "peeling", "acid", "acido", "lactic", "latico"],
    q: "Should I use exfoliating acids?",
    a: {
      en: "Gentle exfoliating acids can help with dullness and texture. AHAs (like lactic or glycolic) work on the surface, BHA (salicylic) goes into pores and suits oily skin. Once or twice a week is enough to start, not on the same night as retinol, and always sunscreen the next day.",
      pt: "Ácidos esfoliantes suaves ajudam com a pele opaca e a textura. Os AHAs (como lático ou glicólico) agem na superfície, o BHA (salicílico) entra nos poros e combina com pele oleosa. Uma ou duas vezes por semana basta para começar, nunca na mesma noite do retinol, e sempre protetor solar no dia seguinte.",
    },
  },
  {
    id: "peptides",
    topic: "products",
    keywords: ["peptide", "peptideo", "peptides", "firming cream", "creme firmador", "anti aging cream", "creme anti idade"],
    q: "Do peptide creams work?",
    a: {
      en: "Peptides are gentle ingredients that can help skin feel firmer and smoother, and they are easy to combine with other products. They work best as part of a simple routine with sunscreen, sleep and your face routines, not as a miracle on their own.",
      pt: "Os peptídeos são ingredientes gentis que podem ajudar a pele a parecer mais firme e lisa, e combinam facilmente com outros produtos. Funcionam melhor dentro de uma rotina simples com protetor solar, sono e as suas rotinas faciais, não como milagre sozinhos.",
    },
  },
  {
    id: "spf-types",
    topic: "products",
    keywords: ["mineral", "chemical", "quimico", "fisico", "spf 30", "spf 50", "fps 30", "fps 50", "which sunscreen", "qual protetor", "reapply", "reaplicar"],
    q: "Which sunscreen should I choose?",
    a: {
      en: "The best sunscreen is the one you enjoy using every day. Choose broad spectrum SPF 30 or 50. Mineral filters suit sensitive skin; light fluid textures suit oily skin. Use about two fingers for face and neck and reapply when you spend time outside.",
      pt: "O melhor protetor solar é o que você gosta de usar todo dia. Escolha amplo espectro, FPS 30 ou 50. Filtros minerais combinam com pele sensível; texturas leves e fluidas combinam com pele oleosa. Use cerca de dois dedos para rosto e pescoço e reaplique quando ficar ao ar livre.",
    },
  },
  {
    id: "product-order",
    topic: "products",
    keywords: ["order", "ordem", "layering", "camadas", "which first", "qual primeiro", "sequence", "sequencia"],
    q: "In which order do I apply my products?",
    a: {
      en: "From thinnest to thickest: cleanser, toner or essence, serum, eye cream, moisturiser, and sunscreen as the last step in the morning. At night, skip sunscreen and use your treatment (like retinol) before the moisturiser.",
      pt: "Do mais leve para o mais denso: limpeza, tônico ou essência, sérum, creme dos olhos, hidratante, e protetor solar como último passo de manhã. À noite, sem protetor, e o tratamento (como retinol) antes do hidratante.",
    },
  },
  /* ---------- Skin types and concerns ---------- */
  {
    id: "dry-skin",
    topic: "skin",
    keywords: ["dry skin", "pele seca", "dry", "seca", "flaky", "descamando", "peau seche", "trockene haut", "pelle secca", "piel seca"],
    q: "How do I care for dry skin?",
    a: {
      en: "Use a gentle cream cleanser, a hydrating serum on damp skin and a richer moisturiser with ceramides. Avoid very hot water. Facial oil works well during the face routines. Drink water through the day and use sunscreen every morning.",
      pt: "Use uma limpeza suave em creme, um sérum hidratante na pele úmida e um hidratante mais nutritivo com ceramidas. Evite água muito quente. Um óleo facial funciona bem durante as rotinas de rosto. Beba água ao longo do dia e use protetor toda manhã.",
    },
  },
  {
    id: "oily-skin",
    topic: "skin",
    keywords: ["oily skin", "pele oleosa", "oily", "oleosa", "shiny", "brilho", "greasy", "peau grasse", "fettige haut", "pelle grassa", "piel grasa", "acne"],
    q: "My skin is oily. What should I do?",
    a: {
      en: "Oily skin still needs moisture. Use a gentle gel cleanser, a light moisturiser and a fluid sunscreen. Niacinamide can help balance shine, and a BHA once or twice a week helps pores. Don’t over cleanse: it can make skin produce more oil.",
      pt: "Pele oleosa também precisa de hidratação. Use uma limpeza suave em gel, um hidratante leve e um protetor fluido. A niacinamida ajuda a equilibrar o brilho, e um BHA uma ou duas vezes por semana ajuda os poros. Não lave demais: isso pode fazer a pele produzir mais óleo.",
    },
  },
  {
    id: "combo-skin",
    topic: "skin",
    keywords: ["combination", "mista", "combo", "t zone", "zona t", "mixte", "mischhaut", "mista"],
    q: "How do I care for combination skin?",
    a: {
      en: "Treat zones gently: a light moisturiser everywhere, a little extra cream on dry cheeks, and keep the T zone light. Niacinamide suits most combination skin. Use oil only during the massage, in a thin layer.",
      pt: "Cuide por zonas, com delicadeza: um hidratante leve no rosto todo, um pouco mais de creme nas bochechas secas, e a zona T mais leve. A niacinamida combina com a maioria das peles mistas. Use óleo só na massagem, numa camada fina.",
    },
  },
  {
    id: "mature-skin",
    topic: "skin",
    keywords: ["mature", "madura", "menopause", "menopausa", "50", "60", "aging", "envelhecimento", "flacidez", "sagging"],
    q: "What changes for skin after 50?",
    a: {
      en: "Skin often gets drier and thinner and loses some firmness as hormones change. Richer creams, gentle cleansing, daily sunscreen and steady face routines help a lot. Be patient with actives like retinol and start slowly. Your doctor can help if you notice big changes.",
      pt: "Com as mudanças hormonais, a pele costuma ficar mais seca, mais fina e perde um pouco de firmeza. Cremes mais nutritivos, limpeza suave, protetor diário e rotinas faciais constantes ajudam muito. Tenha paciência com ativos como o retinol e comece devagar. O seu médico pode ajudar se notar mudanças grandes.",
    },
  },
  {
    id: "dark-circles",
    topic: "skin",
    keywords: ["dark circles", "olheira", "olheiras", "cernes", "augenringe", "occhiaie", "ojeras", "under eye", "baixo dos olhos"],
    q: "What helps dark circles?",
    a: {
      en: "Sleep, less salt at night and the Bright eyes routine help when circles come from tiredness or puffiness. A cool compress in the morning feels lovely. Some circles are genetic or come from pigment, and those change less, so be kind to yourself.",
      pt: "Sono, menos sal à noite e a rotina Olhar descansado ajudam quando a olheira vem do cansaço ou do inchaço. Uma compressa fria de manhã é uma delícia. Algumas olheiras são genéticas ou de pigmento, e essas mudam menos, então seja gentil com você.",
    },
  },
  {
    id: "dull-skin",
    topic: "skin",
    keywords: ["dull", "opaca", "sem brilho", "glow", "radiance", "luminosidade", "terne", "fahl", "spenta", "apagada"],
    q: "My skin looks dull. What can I do?",
    a: {
      en: "Dull skin usually loves circulation, hydration and gentle exfoliation. Do your morning face routine and lymphatic massage, drink water, add vitamin C in the morning and a gentle exfoliant once a week. Sleep shows up here too.",
      pt: "A pele opaca costuma amar circulação, hidratação e esfoliação suave. Faça a rotina facial da manhã e a massagem linfática, beba água, use vitamina C de manhã e um esfoliante suave uma vez por semana. O sono também aparece aqui.",
    },
  },
  {
    id: "routine-puffy-eyes",
    topic: "routine",
    keywords: ["which routine", "qual rotina", "best routine", "melhor rotina", "puffy eyes", "olhos inchados"],
    q: "Which routine is best for puffy eyes?",
    a: {
      en: "Start with Depuff drainage (4 minutes), then Bright eyes. Always gentle pressure, from the centre of the face out to the ears and down the neck. A glass of water and sleeping with your head slightly raised help too.",
      pt: "Comece pela Drenagem para desinchar (4 minutos) e depois o Olhar descansado. Sempre com pressão leve, do centro do rosto para as orelhas e descendo pelo pescoço. Um copo de água e dormir com a cabeça um pouco elevada também ajudam.",
    },
  },
  /* ---------- Stress, sleep and feelings ---------- */
  {
    id: "stressed",
    topic: "calm",
    keywords: ["stress", "stressed", "estressada", "estresse", "stressee", "gestresst", "stressata", "estresada", "tense", "tensa", "long day", "dia longo", "dia dificil", "hard day"],
    q: "I’m very stressed today",
    a: {
      en: "I’m sorry today feels heavy 🤍 Let’s take one minute together: drop your shoulders, unclench your jaw, and breathe in for 4, out for 6, five times. Then, if you can, do the 5 minute neck and jaw release. You don’t need to fix everything today, just this moment.",
      pt: "Sinto muito que o dia esteja pesado 🤍 Vamos tirar um minuto juntas: solte os ombros, relaxe a mandíbula e respire inspirando em 4 e soltando em 6, cinco vezes. Depois, se der, faça os 5 minutos de alívio de pescoço e mandíbula. Você não precisa resolver tudo hoje, só este momento.",
    },
  },
  {
    id: "anxious",
    topic: "calm",
    keywords: ["anxious", "ansiosa", "ansiedade", "anxiety", "panic", "panico", "nervous", "nervosa", "worried", "preocupada", "angoisse", "angst", "ansia", "ansiedad"],
    q: "I feel anxious",
    a: {
      en: "Thank you for telling me. Try this: name 5 things you can see, 4 you can touch, 3 you can hear. Then breathe slowly with a longer exhale. Movement helps too, even a short stretch. If anxiety stays with you most days, talking to a doctor or therapist can really help, you deserve that support.",
      pt: "Obrigada por me contar. Tente assim: diga 5 coisas que você vê, 4 que você pode tocar, 3 que você ouve. Depois respire devagar, soltando o ar por mais tempo. Movimento também ajuda, mesmo um alongamento curto. Se a ansiedade aparece na maioria dos dias, conversar com um médico ou psicólogo pode ajudar muito, você merece esse apoio.",
    },
  },
  {
    id: "cant-sleep",
    topic: "calm",
    keywords: ["can't sleep", "cant sleep", "nao consigo dormir", "insomnia", "insonia", "awake", "acordada", "sem sono", "ne dors pas", "nicht schlafen", "non riesco a dormire", "no puedo dormir"],
    q: "I can’t sleep",
    a: {
      en: "Let’s make it softer. Put your phone face down away from you, dim the light, and try legs up the wall for 3 minutes. Then the 4 7 8 breath: in for 4, hold 7, out for 8, four times. If you’re still awake after 20 minutes, get up for a calm activity and come back when sleepy. If it happens often, talk to your doctor.",
      pt: "Vamos deixar mais leve. Vire o celular para baixo e deixe longe, diminua a luz e fique 3 minutos com as pernas na parede. Depois a respiração 4 7 8: inspire em 4, segure 7, solte em 8, quatro vezes. Se depois de 20 minutos continuar acordada, levante para algo calmo e volte quando sentir sono. Se acontece com frequência, fale com o seu médico.",
    },
  },
  {
    id: "breathing",
    topic: "calm",
    keywords: ["breathing exercise", "exercicio de respiracao", "teach me to breathe", "me ensina a respirar", "box breathing", "respiracao quadrada", "calm down", "acalmar"],
    q: "Teach me a breathing exercise",
    a: {
      en: "Box breathing: breathe in for 4, hold for 4, breathe out for 4, hold for 4. Repeat 4 rounds, shoulders soft, jaw loose. If holding feels uncomfortable, simply breathe in for 4 and out for 6.",
      pt: "Respiração quadrada: inspire em 4, segure 4, solte em 4, segure 4. Repita 4 vezes, ombros soltos, mandíbula relaxada. Se segurar o ar ficar desconfortável, só inspire em 4 e solte em 6.",
    },
  },
  {
    id: "self-esteem",
    topic: "calm",
    keywords: ["don't like", "nao gosto", "ugly", "feia", "old", "velha", "mirror", "espelho", "self esteem", "autoestima", "insecure", "insegura", "hate my face", "odeio meu rosto"],
    q: "I don’t like what I see in the mirror",
    a: {
      en: "That feeling is so common, and it doesn’t mean something is wrong with you 🤍 Your face carries your life, your laughs and your tired days. Today, try looking for one thing you like, even small. Then give your face 5 minutes of care. Change is gentle and it comes with care, not with criticism.",
      pt: "Esse sentimento é muito comum e não quer dizer que tem algo errado com você 🤍 O seu rosto carrega a sua vida, as suas risadas e os seus dias cansados. Hoje, tente encontrar uma coisa que você gosta, mesmo pequena. Depois dê 5 minutos de cuidado ao seu rosto. A mudança é gentil e vem com cuidado, não com crítica.",
    },
  },
  {
    id: "overwhelmed",
    topic: "calm",
    keywords: ["overwhelmed", "sobrecarregada", "exhausted", "exausta", "burnout", "cansada demais", "no time for me", "sem tempo para mim", "tired of everything", "cansada de tudo"],
    q: "I feel overwhelmed",
    a: {
      en: "When everything feels like too much, make the next step tiny. Today, just 5 minutes: the morning face routine or a slow stretch. That counts. Rest is part of care too. If this heaviness lasts or grows, please reach out to someone you trust or a professional.",
      pt: "Quando tudo parece demais, deixe o próximo passo bem pequeno. Hoje, só 5 minutos: a rotina facial da manhã ou um alongamento lento. Isso conta. Descansar também é cuidado. Se esse peso continuar ou aumentar, procure alguém de confiança ou um profissional.",
    },
  },
  {
    id: "crisis",
    topic: "safety",
    keywords: ["hurt myself", "me machucar", "suicide", "suicidio", "kill myself", "me matar", "end my life", "acabar com a minha vida", "not worth living", "nao vale a pena viver", "self harm", "automutilacao"],
    q: "I’m thinking about hurting myself",
    a: {
      en: "I’m really glad you told me, and I’m sorry you’re feeling this much pain. You deserve support right now from a real person. Please contact your local emergency number (112 in Europe) or a crisis line in your country, or reach out to someone you trust and tell them how you feel. You don’t have to go through this alone.",
      pt: "Fico muito feliz que você me contou, e sinto muito que esteja sentindo tanta dor. Você merece apoio agora, de uma pessoa de verdade. Ligue para o número de emergência do seu país (112 na Europa) ou para uma linha de apoio emocional (no Brasil, o CVV atende pelo 188, a qualquer hora), ou fale com alguém de confiança sobre como você está. Você não precisa passar por isso sozinha.",
    },
  },
  /* ---------- App features ---------- */
  {
    id: "medals-leagues",
    topic: "platform",
    keywords: ["medal", "medalha", "medalhas", "league", "liga", "ligas", "level", "nivel", "points", "pontos", "ranking"],
    q: "How do medals and leagues work?",
    a: {
      en: "You earn points for routines, full plan days, check ins, streaks and day photos. Points raise your level, from Seed to Soft Icon, a journey of many months. Leagues, from Bronze to Diamond, follow your points this month, so a new month is a fresh start. Medals mark special moments, like your first week in a row.",
      pt: "Você ganha pontos com rotinas, dias de plano completos, check ins, sequências e fotos do dia. Os pontos sobem o seu nível, de Semente a Soft Icon, uma jornada de muitos meses. As ligas, de Bronze a Diamante, seguem os seus pontos do mês, então cada mês é um recomeço. As medalhas marcam momentos especiais, como a primeira semana seguida.",
    },
  },
  {
    id: "day-photo",
    topic: "platform",
    keywords: ["photo", "foto", "story", "stories", "instagram", "share", "compartilhar", "tag", "gallery", "galeria"],
    q: "How does the day photo work?",
    a: {
      en: "When you finish a program day, tap Take my photo. The app adds your day tag (like 02/21) and the words soft club, in Stories size. Save it to your gallery or share it to Instagram Stories. Your photos stay on your phone and also appear in your profile.",
      pt: "Quando terminar um dia de programa, toque em Tirar minha foto. O app coloca a tag do dia (como 02/21) e o nome soft club, no tamanho dos Stories. Salve na galeria ou compartilhe nos Stories do Instagram. As fotos ficam no seu celular e aparecem também no seu perfil.",
    },
  },
  {
    id: "notifications",
    topic: "platform",
    keywords: ["notification", "notificacao", "notificacoes", "reminder", "lembrete", "alert", "aviso"],
    q: "How do I turn on reminders?",
    a: {
      en: "Tap your profile picture, open Settings and turn on Reminders, then choose the time. For the best experience, install the app on your home screen first. You’ll also find all updates in the bell at the top.",
      pt: "Toque na sua foto de perfil, abra Configurações e ative os Lembretes, depois escolha o horário. Para funcionar melhor, instale o app na tela inicial antes. Você também encontra todas as novidades no sininho lá em cima.",
    },
  },
  {
    id: "language",
    topic: "platform",
    keywords: ["language", "idioma", "lingua", "english", "portugues", "spanish", "espanhol", "change language", "mudar idioma"],
    q: "How do I change the language?",
    a: {
      en: "Tap your profile picture, open Settings and choose your language. The whole app changes right away: English, Português, Español, Français, Deutsch or Italiano.",
      pt: "Toque na sua foto de perfil, abra Configurações e escolha o idioma. O app inteiro muda na hora: English, Português, Español, Français, Deutsch ou Italiano.",
    },
  },
];

/* ---------- Retrieval (simple keyword scoring, no dependencies) ---------- */
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Returns the best entries for a question, highest score first. */
export function searchKB(question, limit = 4) {
  const q = ` ${norm(question)} `;
  if (q.trim().length < 2) return [];
  const words = new Set(q.trim().split(" ").filter((w) => w.length > 3));
  return KB.map((e) => {
    let score = 0;
    for (const k of e.keywords) {
      const kn = norm(k);
      if (kn && q.includes(` ${kn} `)) score += kn.includes(" ") ? 4 : 3;
      else if (kn.length > 4 && q.includes(kn)) score += 2;
    }
    for (const w of norm(e.q).split(" ")) if (w.length > 3 && words.has(w)) score += 1;
    return { e, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}

/** The knowledge block added to the system prompt. */
export function kbContext(entries) {
  if (!entries.length) return "";
  return (
    "\n\nKNOWLEDGE BASE (approved facts, use them and stay consistent; translate to the member's language):\n" +
    entries.map((e) => `- [${e.topic}] Q: ${e.q}\n  A: ${e.a.en}`).join("\n")
  );
}
