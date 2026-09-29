# Funil de vendas — Soft Club

```
Anúncio (Meta) → Landing (/) → Quiz (/quiz) → Captura de e-mail → Plano personalizado (/plan)
   → Oferta (/offer) → Checkout + Order bump (/checkout) → Upsell anual (/upgrade)
   → Boas-vindas (/welcome) → Área de membros (/app)
```

| Etapa | Rota | Objetivo | Evento |
|---|---|---|---|
| Landing | `/` | Gerar desejo e levar ao quiz | — |
| Quiz (7 perguntas) | `/quiz` | Micro-compromisso + segmentação | `quiz_start` |
| Captura | `/quiz` (último passo) | Lead (nome + e-mail) | `lead`, `quiz_complete` |
| Plano | `/plan` | Personalização: Soft Score + 3 pilares | `view_offer` |
| Oferta | `/offer` | Tripwire €7 (7 dias) → escolha mensal/anual | `initiate_checkout` |
| Checkout | `/checkout` | Pagamento + order bump (Face Ritual Guide €9) | `purchase` |
| Upsell | `/upgrade` | Mensal → anual (só aparece para quem escolheu mensal) | `upsell_accept` / `upsell_decline` |
| Boas-vindas | `/welcome` | Onboarding | — |
| App | `/app` | Retenção (MRR) | — |

## Oferta (valores em `src/data/plans.ts`)
- **Entrada low ticket:** 7-Day Soft Reset — €7
- **Recorrência:** Mensal €19 · Anual €149 (−35%)
- **Order bump:** Face Ritual Guide — €9
- **Upsell:** troca para anual

## Para colocar no ar de verdade
1. **Pagamento:** criar produtos na Stripe (assinatura com trial pago de 7 dias) e trocar o `handleSubmit` de `src/pages/Checkout.tsx` por redirecionamento a um Payment Link / Checkout Session. Variáveis já previstas em `.env.example`.
2. **Tracking:** plugar Meta Pixel / GA4 em `src/lib/analytics.ts` — todas as etapas já chamam `track()`.
3. **E-mail:** enviar o lead (nome/e-mail/respostas) para a ferramenta de e-mail (ex.: Klaviyo, MailerLite) no fim do quiz.
4. **Área de membros:** auth + banco (ex.: Supabase) para salvar progresso real.
5. **Legal (Europa):** páginas de Termos, Privacidade e banner de cookies (GDPR).
6. **Depoimentos:** adicionar apenas depoimentos reais dos primeiros membros.
