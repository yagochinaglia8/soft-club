# Funil de vendas — Soft Club Wellness

```
Anúncio (Meta) → Landing (/) [pop up aos 30 s] → Análise de pele (/analysis, 16 perguntas + timer 20 min)
   → Captura de e-mail → Resultado (/result) → Oferta (/offer) → Checkout + order bump PDF (/checkout)
   → Upsell vitalício (/upgrade)
   → Boas-vindas (/welcome) → App (/app) → Upsells dentro do app
```

## O que é o produto (como aparece no site)
App com rotinas curtas em **fotos reais, passo a passo** (sem vídeo), 15 min/dia, em casa, instalável no iPhone e Android:
- **70% rosto**: yoga facial + drenagem linfática facial
- **30% corpo para a pele**: Pilates e alongamento (circulação, postura do pescoço e mandíbula, menos tensão, sono melhor)
- Extras: Sono da Beleza e Comida Glow
- Plano pessoal pela análise de pele, glow score, check in diário, **Soft AI** (assistente com banco de dados, ver `docs/SOFT-AI-KB.md`)

## Oferta (valores em `src/data/plans.ts`)
| Item | Preço | Observação |
|---|---|---|
| Teste Glow de 3 Dias | €7 | Reembolso de 100% se não amar nos 3 primeiros dias |
| Mensal | €19/mês | Começa no 4º dia |
| Acesso vitalício | €97 uma vez | Opção na oferta e upsell logo após a compra |
| Order bump: Mapa Facial Glow de 30 Dias (PDF) | €9 (€5 enquanto o timer de 20 min roda) | No checkout |
| 3 bônus em PDF (Desinchar em 7 Manhãs, Pescoço e Mandíbula, Lista de Compras) | grátis enquanto o timer roda | Precisam existir de verdade |
| Pilates Sculpt 21 (dentro do app) | €19 único | Upsell para quem já é membro |
| Mapa Facial (dentro do app) | €9 | Aparece se não comprou no checkout |

## Urgência e escassez (`src/data/urgency.ts`) — SEMPRE VERDADEIRAS
Na União Europeia, contagem regressiva falsa ou "só restam X vagas" falso é proibido
(Diretiva de Práticas Comerciais Desleais). Por isso tudo aqui é real:
- **Preço de fundadora** termina em `FOUNDING_ENDS`. A contagem some sozinha depois da data.
  → Nessa data, aumente os preços em `plans.ts` (ou mude a data).
- **Vagas de fundadora**: `FOUNDING_SPOTS.left` — deixe `null` até ter o número real.
- **Timer de 20 min** (barra roxa e rosa no topo do funil): começa quando ela abre a análise. Enquanto roda, os 3 bônus estão inclusos e o PDF custa €5; quando zera, os bônus saem e o PDF volta a €9 de verdade.
- **Pop up de saída** na análise (mouse saindo pelo topo, botão voltar do celular ou clique na logo).

## Soft AI (assistente dos membros)
- Perguntas sugeridas respondem na hora (textos em `src/i18n/locales/*.ts` → `ai.suggestions`).
- Perguntas livres vão para `api/ask.js` (função da Vercel) que usa o Claude.
- **Para ativar**: Vercel → Projeto → Settings → Environment Variables → `ANTHROPIC_API_KEY` (chave em console.anthropic.com). Depois, faça um Redeploy.
- Custo baixo (modelo Haiku), cobrado por uso na conta da Anthropic.

| Etapa | Rota | Evento |
|---|---|---|
| Análise de pele | `/analysis` | `quiz_start`, `quiz_complete`, `lead` |
| Resultado / Oferta | `/result`, `/offer` | `view_offer`, `initiate_checkout` |
| Checkout | `/checkout` | `purchase` |
| Upsell vitalício | `/upgrade` | `upsell_accept` / `upsell_decline` |
| Upsells no app | `/app` | `view_offer`, `purchase` |

## Para vender de verdade
1. **Stripe**: produto de assinatura com teste pago de 3 dias (€7) + preço do PDF; trocar o `handleSubmit` do checkout por uma Checkout Session.
2. **Reembolso de 3 dias**: processo manual pelo painel da Stripe (ou automação) quando chegar o e-mail.
3. **Tracking**: Meta Pixel / GA4 em `src/lib/analytics.ts` (todas as etapas já chamam `track()`).
4. **E-mail**: enviar o lead e o Glow Plan para a ferramenta de e-mail no fim da análise.
5. **Legal (UE)**: Termos, Privacidade, cookies (GDPR) e política de reembolso.
6. **Depoimentos**: só reais, em `src/data/stories.ts`.
