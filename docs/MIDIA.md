# Fotos do Soft Club Wellness: lista de produção

A proposta agora é **foto real, passo a passo** (sem vídeo curto). Coloque os arquivos **reais** em
`public/images/` com **exatamente estes nomes**. Enquanto um arquivo não existir, o site mostra um espaço
reservado em tom pastel com o nome e o formato do arquivo, para ficar fácil saber o que fotografar.

**Direção de arte (brand book, "Luz da manhã, pele de verdade"):** ela precisa pensar *"essa poderia ser eu"*.
- **Elenco:** mulheres reais de 30 a 55+, diversas em tom de pele e tipo de corpo. Linhas de expressão aparecem.
- **Luz:** natural, lateral, de janela. Manhã ou golden hour. Nada de flash.
- **Cenário:** casa real e bonita: sala, quarto, banheiro claro, tapete, linho, plantas, cerâmica.
- **Figurino:** malhas em cream, areia, rosa seco, lavanda, sálvia. Sem logos.
- **Tratamento:** quente, contraste baixo, pele com textura. Retoque mínimo.
- **Evite:** modelos muito jovens, estúdio branco frio, academia, filtro "pele de porcelana", antes e depois agressivo.

## 1. Fotos das rotinas (o produto)
Cada rotina tem de 4 a 5 passos. **Uma foto por passo**, mesma mulher, mesmo cenário, mesma luz, câmera parada.
Formato **4:5, 1080×1350**. O texto de cada passo está em `src/i18n/locales/*.ts` → `routines`.

| Rotina | Arquivos |
|---|---|
| Despertar do rosto | `routines/face-wake-1.jpg` … `face-wake-4.jpg` (também usadas na landing e na oferta) |
| Bochechas e mandíbula | `routines/face-lift-1.jpg` … `face-lift-4.jpg` |
| Olhar descansado | `routines/eyes-1.jpg` … `eyes-4.jpg` |
| Drenagem para desinchar | `routines/depuff-1.jpg` … `depuff-4.jpg` |
| Alívio de pescoço e mandíbula | `routines/neck-1.jpg` … `neck-4.jpg` |
| Pilates suave para o centro | `routines/pilates-core-1.jpg` … `pilates-core-5.jpg` |
| Abrir peito e ombros | `routines/stretch-open-1.jpg` … `stretch-open-4.jpg` |
| Desacelerar à noite | `routines/sleep-wind-1.jpg` … `sleep-wind-4.jpg` |

Para criar rotinas novas: `src/data/routines.ts` (id, segundos por passo) + textos nos 6 idiomas.

## 2. Depoimentos (carrossel infinito acima de "O app")
- Arquivos: `testimonials/1.jpg` … `testimonials/8.jpg`, formato **4:5, 1080×1350**
  (print de mensagem, foto da cliente com frase, etc.).
- Para mudar a quantidade ou os nomes: `src/data/testimonials.ts`.
- **Só depoimentos reais e com autorização** (lei europeia e brand book).

## 3. Landing e funil
| Arquivo | Onde aparece | Formato |
|---|---|---|
| `hero.jpg` | Topo da página (substitui o vídeo) | 4:5, 1080×1350 |
| `popup-banner.jpg` | Banner do pop up que abre aos 30 s | 16:9, 1200×675 |
| `member-1.jpg` … `member-4.jpg` | Rostinhos ao lado do botão | 1:1, 200×200 |
| `step-1.jpg` … `step-3.jpg` | Como funciona | 4:3, 1200×900 |
| `pillar-*.jpg` (face, massage, pilates, stretch, sleep, nourish) | Rotinas | 4:3, 1200×900 |
| `gallery-1.jpg` … `gallery-5.jpg` | Galeria | ver placeholder |
| `founder.jpg` | Manifesto | 4:5, 1200×1500 |
| `cta.jpg` | Último bloco | 16:9, 2000×1125 |
| `upsell-sculpt.jpg`, `upsell-map.jpg` | Ofertas dentro do app | 4:3 |

Dicas: JPG qualidade ~80 (fotos < 400 KB). Bancos de imagem para começar: Pexels, Unsplash (verificar licença).
