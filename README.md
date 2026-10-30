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
│   ├── i18n/                # idiomas: detecção automática + textos (locales/en, pt, es, fr, de, it)
│   ├── data/                # estrutura: quiz (pontuação), pilares, preços, depoimentos
│   ├── context/             # estado do funil (respostas, plano, order bump...)
│   └── lib/                 # lógica do plano, tracking, helpers
├── tailwind.config.js       # paleta pastel e animações
└── vercel.json              # build + rewrite SPA
```

**Textos: `src/i18n/locales/`. Preços e pontuação do quiz: `src/data/`. Fotos/vídeos: `public/`.**

## Idiomas (tradução automática)
O site detecta o idioma do celular/navegador e mostra em **EN, PT, ES, FR, DE ou IT** (padrão: inglês).
A visitante também pode trocar pelo seletor 🌐 no topo — a escolha fica salva no aparelho.
Para forçar um idioma num anúncio: `?lang=pt`, `?lang=es`, etc.
Todos os textos ficam em `src/i18n/locales/` — um arquivo por idioma, com as mesmas chaves.
O inglês (`en.ts`) é a base; o TypeScript acusa erro se faltar algum texto em outro idioma.

## Fotos e vídeos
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
