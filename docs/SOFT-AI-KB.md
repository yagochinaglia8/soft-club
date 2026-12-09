# Soft AI: banco de dados (knowledge base)

Arquivo: `api/_kb.js` (o "_" faz a Vercel não tratar o arquivo como rota).

## Como funciona
1. A cliente pergunta algo na aba **Soft AI** do app.
2. `api/ask.js` procura no banco as 4 entradas mais parecidas com a pergunta (palavras chave em 6 idiomas).
3. Essas respostas aprovadas entram nas instruções da IA, que responde no idioma da cliente, no tom da marca.
4. **Sem `ANTHROPIC_API_KEY`**: a Soft AI responde direto com a melhor entrada do banco
   (em português para PT, em inglês para os outros idiomas). Com a chave, responde em todos os idiomas.

## O que já tem (38 entradas)
Yoga facial · drenagem linfática · Pilates · alongamento e tensão (mandíbula, pescoço, testa) · sono e respiração ·
água e alimentação · skincare básico e pele sensível · como a plataforma funciona (fotos passo a passo, instalar o app,
Glow Plan, glow score, dias pulados, pouco tempo, resultados) · planos e cobrança (teste, mensal, vitalício, cancelar,
extras, login) · segurança (botox, gravidez, dor, não é programa médico).

## Como adicionar conhecimento
Copie uma entrada e troque:
```js
{
  id: "nome-unico",
  topic: "tema",
  keywords: ["palavras", "que ela digitaria", "em varios idiomas", "sem acento"],
  q: "Pergunta em inglês",
  a: { en: "Resposta curta em inglês.", pt: "Resposta curta em português." },
}
```
Regras: 2 a 4 frases, tom gentil e simples, **sem travessões**, sem prometer resultado, sem orientação médica.
Mudou preço ou plano? Atualize também `billing-plans` e o prompt em `api/ask.js`.
