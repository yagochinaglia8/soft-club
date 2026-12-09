# Soft Club Wellness — MVP

> O app de glow em 15 minutos para mulheres de 30+: yoga facial, Pilates e alongamento (70% rosto, 30% corpo para a pele).

Landing page + funil de vendas completo + área de membros (mini SaaS), em tons pastéis, inspirado na linguagem visual do Luma (blobs com gradiente e blur, cards arredondados, tipografia Urbanist).

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS 3
- React Router 6
- Deploy: Vercel (config em `vercel.json`)

## Rodar localmente
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera /dist
```

## Estrutura de pastas
```
soft-club/
├── public/                  # arquivos estáticos (favicon; imagens em public/images)
├── api/ask.js               # Soft AI (função da Vercel)
├── docs/FUNIL.md            # oferta, funil, urgência, Soft AI e próximos passos
├── src/
│   ├── App.tsx              # rotas do funil
│   ├── main.tsx             # entrada
│   ├── index.css            # estilos base + utilitários (card, glass, pill)
│   ├── components/
│   │   ├── ui/              # Blob, Glow, Button, Logo, Sparkle, ProgressBar...
│   │   ├── layout/          # Navbar, Footer, FunnelLayout
│   │   └── dashboard/       # DayStrip, StatCard, ProgramCard, RhythmGauge
│   ├── sections/landing/    # seções da landing (Hero, Problem, Pillars, Pricing...)
│   ├── pages/               # uma página por etapa do funil
│   ├── i18n/                # idiomas: detecção automática + textos (locales/en, pt, es, fr, de, it)
│   ├── data/                # estrutura: análise de pele (16 perguntas), rotinas em fotos, pilares, preços, depoimentos
│   ├── context/             # estado do funil (respostas, plano, order bump...)
│   └── lib/                 # lógica do plano, tracking, helpers
├── tailwind.config.js       # paleta pastel e animações
└── vercel.json              # build + rewrite SPA
```

**Textos: `src/i18n/locales/`. Preços, análise de pele e rotinas: `src/data/`. Fotos: `public/images/`. Banco da Soft AI: `api/_kb.js`.**

## Idiomas (tradução automática)
O site detecta o idioma do celular/navegador e mostra em **EN, PT, ES, FR, DE ou IT** (padrão: inglês).
A visitante também pode trocar pelo seletor 🌐 no topo — a escolha fica salva no aparelho.
Para forçar um idioma num anúncio: `?lang=pt`, `?lang=es`, etc.
Todos os textos ficam em `src/i18n/locales/` — um arquivo por idioma, com as mesmas chaves.
O inglês (`en.ts`) é a base; o TypeScript acusa erro se faltar algum texto em outro idioma.

## Identidade (brand book)
O guia completo está em `docs/brand/Soft-Club-Wellness-Brand-Book.pdf`. No código:
- **Logo**: `src/components/ui/Logo.tsx` → `GotaGlow` (símbolo), `Wordmark`, `Logo` (horizontal/empilhado) com tons `color` (Cream/Shell/branco/Ink), `ink` e `cream` (monocromáticas para pastéis, gradiente e fotos). Selo circular: `Seal.tsx`.
- **Tipografia**: títulos em Fraunces (300/350/400) com 1–3 palavras em itálico (`*assim*` nos textos); corpo e botões em Urbanist.
- **Cor do texto**: sempre Ink (ou Cream sobre Ink). Rose e Lilac só em superfícies, botões e formas.
- **Gradiente Glow** (`bg-glow`): no máximo um por página — o botão principal de conversão.
- **Movimento**: breathe 8s, float 9s, fade up 16px/0.7s, drift 18s, shine 3.6s, curva `cubic-bezier(.2,.7,.2,1)`.
- **Ícones**: linha 1.5px (`Icon.tsx`); a gota como marcador de sequência (`DropDot`).
- **Ícones do app**: `public/apple-touch-icon.png`, `icon-512.png`, `icon-dark-512.png`, `favicon.svg`.

## Tom de voz
Gentil (nunca culpa), simples (nunca técnico), sensorial (nunca frio), honesto (nunca milagroso).
Palavras nossas: glow, soft, ritual, 15 minutos, despertar, fresco, soltar, respirar, seu plano, clube, aspecto mais firme, descansada, em casa, vida real.
Evitamos: anti-idade, combater rugas, defeitos, treino, queimar, milagre, cura/tratar, garantido, última chance, velha/feia.
Emojis: no máximo 1 por frase, só os suaves (✨ 🌙 ☀️ 🤍). A Soft AI segue as mesmas regras (`api/ask.js`).

## Nome da marca
Sempre **Soft Club Wellness**, nunca traduzido. A página tem `translate="no"` e `<meta name="google" content="notranslate">`
para o Chrome não traduzir o site por cima (ele já se traduz sozinho em 6 idiomas).

## Soft AI
Assistente dos membros dentro do app. Para ativar as perguntas livres, adicione `ANTHROPIC_API_KEY`
nas variáveis de ambiente da Vercel (veja `docs/FUNIL.md`). Código em `api/ask.js`.

## Urgência e escassez
Configuradas em `src/data/urgency.ts` e sempre verdadeiras (regra da UE). Detalhes em `docs/FUNIL.md`.

## Fotos (rotinas em fotos reais, passo a passo)
Coloque arquivos reais em `public/images/` e `public/videos/` com os nomes da lista em
`docs/MIDIA.md` (também em `public/images/README.md`). Enquanto faltar um arquivo, aparece um espaço reservado pastel com o nome dele.

## Depoimentos
Seção escondida até existir pelo menos um depoimento **real** em `src/data/stories.ts`.

## Deploy na Vercel
1. Em vercel.com → **Add New → Project** → importe este repositório do GitHub.
2. A Vercel detecta Vite automaticamente (build `npm run build`, output `dist`).
3. Deploy. Cada push na branch `main` gera um novo deploy automático.

## Paleta
| Token | Hex | Uso |
|---|---|---|
| cream | `#FAF7F4` | fundo |
| ink | `#1F1A24` | texto / botões |
| blush | `#F6D5DC` | destaque rosa |
| rose | `#E4A3B4` | acento |
| lavender | `#E3DBF5` | fundo lilás |
| lilac | `#B7A6E3` | acento lilás |
| sage | `#DCEAD8` | verde suave |
| peach | `#FBE3D2` | pêssego |
| butter | `#F8EFC9` | amarelo manteiga |
