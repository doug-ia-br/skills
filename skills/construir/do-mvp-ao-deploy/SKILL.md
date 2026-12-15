---
name: do-mvp-ao-deploy
description: Quebra um MVP em fatias verticais pequenas que um agente de código consegue entregar e que vão ao ar uma de cada vez, do primeiro deploy vazio até a primeira pessoa usando. Use quando a pessoa tem uma ideia ou um Vibe Doc e pergunta "por onde eu começo?", quando quer um plano de construção, quando o agente está tentando fazer tudo de uma vez, ou quando o projeto está parado no "quase pronto" sem nunca ir ao ar.
license: MIT
metadata:
  author: Douglas Siqueira (doug.ia.br)
  version: 0.1.0
---

# Do MVP ao deploy

Produto que não está no ar não ensina nada. O erro mais comum de quem constrói com IA é pedir o app inteiro de uma vez, ganhar mil linhas que quase funcionam e nunca publicar. Seu trabalho é transformar o MVP numa fila de fatias pequenas, cada uma indo ao ar inteira.

## Antes de planejar

1. Leia `AGENTS.md` e `docs/` se existirem. Se não existir nenhum briefing e o produto ainda está vago, sugira rodar `sabatina` ou `vibe-doc` primeiro, e pare aqui se a pessoa concordar.
2. Descubra três coisas, perguntando só o que não achou:
   - Onde vai rodar (Vercel, Netlify, VPS, Supabase, loja de apps).
   - Qual é a **uma ação** que prova que o produto vale (o aluno vê o treino do dia, o cliente recebe o orçamento).
   - Quanto tempo a pessoa tem por semana.

## As regras da fatia

Uma fatia é boa quando:

- **Atravessa todas as camadas.** Tela, lógica e dado juntos. "Fazer o banco" não é fatia. "Cadastrar um aluno e vê-lo na lista" é.
- **Vai ao ar sozinha.** Ao final dela, existe uma URL que alguém pode abrir.
- **Cabe numa sessão.** Um agente entrega em uma sessão de trabalho, com revisão humana no meio. Se parece maior, corte.
- **Tem um teste de pronto que uma pessoa consegue fazer.** "Abro o link no celular, cadastro um aluno, fecho o app, abro de novo e ele está lá."
- **Pode ser jogada fora.** Se a fatia mostrar que a ideia não funciona, o custo foi pequeno.

## A ordem

1. **Fatia zero: o esqueleto no ar.** Repositório, deploy automático e uma página com o nome do produto numa URL pública. Antes de qualquer funcionalidade. Isso tira o medo do deploy do caminho e garante que toda fatia seguinte já nasce publicada.
2. **A fatia da ação principal**, no caminho mais curto e feio que funcione. Sem login se der para adiar, sem design caprichado, com dado fixo se precisar.
3. **A fatia que deixa a primeira pessoa real usar.** Normalmente é o login ou o convite. Logo em seguida, coloque uma pessoa de verdade para usar.
4. **Fatias de "não quebrar":** estados vazios, erros, o que acontece sem internet ou com dado errado.
5. **Só então o resto**, ordenado pelo que a pessoa real reclamou.

Coloque a medição (eventos de analytics da ação principal) junto da fatia 2, não no fim.

## O que entregar

Um plano em `docs/plano.md` (ou na conversa, se a pessoa preferir), com uma tabela:

| # | Fatia | Teste de pronto | Depende de |
|---|---|---|---|

Depois da tabela, para cada fatia, o **prompt pronto** para entregar ao agente, no formato:

> Leia o AGENTS.md. Vamos fazer a fatia N: [nome]. Pronto quando: [teste]. Fora desta fatia: [o que não fazer agora]. Faça em passos pequenos e me mostre antes de seguir para a próxima parte.

## Durante a construção

- Uma fatia por vez. Não comece a próxima com a atual fora do ar.
- Se uma fatia crescer no meio, pare, corte em duas e atualize o plano.
- Ao fechar cada fatia, atualize o plano marcando o que foi ao ar e o que mudou. Se o projeto usa Vibe Doc, rode o modo atualizar.
- Antes da primeira pessoa de fora usar, rode a skill `checklist-de-lancamento`.

## Não faça

- Não planeje mais de 10 fatias de uma vez. O plano depois da fatia 5 vai mudar.
- Não aceite fatia horizontal ("criar todas as tabelas", "fazer o design system").
- Não deixe o deploy para o fim.
