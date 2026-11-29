# Funil de vendas — Soft Club Wellness

```
Anúncio (Meta) → Landing (/) → Quiz (/quiz) → Captura de e-mail → Resultado (/plan)
   → Oferta (/offer) → Checkout + order bump PDF (/checkout) → Upsell anual (/upgrade)
   → Boas-vindas (/welcome) → App (/app) → Upsells dentro do app
```

## O que é o produto (como aparece no site)
App com rotinas curtas em vídeo, 15 min/dia, em casa:
- **70% rosto**: yoga facial + drenagem linfática facial
- **30% corpo para a pele**: Pilates e alongamento (circulação, postura do pescoço e mandíbula, menos tensão, sono melhor)
- Extras: Sono da Beleza e Comida Glow
- Plano pessoal pelo quiz, glow score, **Soft AI** (assistente 24h)

## Oferta (valores em `src/data/plans.ts`)
| Item | Preço | Observação |
|---|---|---|
| Teste Glow de 3 Dias | €7 | Reembolso de 100% se não amar nos 3 primeiros dias |
| Mensal | €19/mês | Começa no 4º dia |
| Anual | €149/ano | Upsell logo após a compra |
| Order bump: Mapa Facial Glow de 30 Dias (PDF) | €9 (€5 para quem terminou o quiz há menos de 15 min) | No checkout |
| Pilates Sculpt 21 (dentro do app) | €19 único | Upsell para quem já é membro |
| Mapa Facial (dentro do app) | €9 | Aparece se não comprou no checkout |

## Urgência e escassez (`src/data/urgency.ts`) — SEMPRE VERDADEIRAS
Na União Europeia, contagem regressiva falsa ou "só restam X vagas" falso é proibido
(Diretiva de Práticas Comerciais Desleais). Por isso tudo aqui é real:
- **Preço de fundadora** termina em `FOUNDING_ENDS`. A contagem some sozinha depois da data.
  → Nessa data, aumente os preços em `plans.ts` (ou mude a data).
- **Vagas de fundadora**: `FOUNDING_SPOTS.left` — deixe `null` até ter o número real.
- **Bônus do quiz**: quem termina o quiz paga o PDF por €5 durante 15 min; depois volta a €9 de verdade.

## Soft AI (assistente dos membros)
- Perguntas sugeridas respondem na hora (textos em `src/i18n/locales/*.ts` → `ai.suggestions`).
- Perguntas livres vão para `api/ask.js` (função da Vercel) que usa o Claude.
- **Para ativar**: Vercel → Projeto → Settings → Environment Variables → `ANTHROPIC_API_KEY` (chave em console.anthropic.com). Depois, faça um Redeploy.
- Custo baixo (modelo Haiku), cobrado por uso na conta da Anthropic.

| Etapa | Rota | Evento |
|---|---|---|
| Quiz | `/quiz` | `quiz_start`, `quiz_complete`, `lead` |
| Resultado / Oferta | `/plan`, `/offer` | `view_offer`, `initiate_checkout` |
| Checkout | `/checkout` | `purchase` |
| Upsell anual | `/upgrade` | `upsell_accept` / `upsell_decline` |
| Upsells no app | `/app` | `view_offer`, `purchase` |

## Para vender de verdade
1. **Stripe**: produto de assinatura com teste pago de 3 dias (€7) + preço do PDF; trocar o `handleSubmit` do checkout por uma Checkout Session.
2. **Reembolso de 3 dias**: processo manual pelo painel da Stripe (ou automação) quando chegar o e-mail.
3. **Tracking**: Meta Pixel / GA4 em `src/lib/analytics.ts` (todas as etapas já chamam `track()`).
4. **E-mail**: enviar o lead e o Glow Plan para a ferramenta de e-mail no fim do quiz.
5. **Legal (UE)**: Termos, Privacidade, cookies (GDPR) e política de reembolso.
6. **Depoimentos**: só reais, em `src/data/stories.ts`.
