# Soft Club — MVP

> Age softly. Live fully. Membership de bem-estar para mulheres 30–55+.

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
├── docs/FUNIL.md            # mapa do funil, métricas e próximos passos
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
│   ├── data/                # CONTEÚDO editável: quiz, pilares, preços, FAQ
│   ├── context/             # estado do funil (respostas, plano, order bump...)
│   └── lib/                 # lógica do plano, tracking, helpers
├── tailwind.config.js       # paleta pastel e animações
└── vercel.json              # build + rewrite SPA
```

**Para mudar textos, preços, perguntas do quiz ou pilares, edite só a pasta `src/data/`.**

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
