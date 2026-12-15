---
name: degrau-mais-baixo
description: Antes de construir com IA, testa se o problema se resolve com algo mais simples, subindo uma escada de degraus (não fazer, processo, planilha, formulário, automação sem IA, IA pontual, agente) e parando no primeiro que resolve. Use quando a pessoa quer "colocar IA" ou "fazer um agente" para alguma coisa, quando um projeto de IA está caro ou instável, ou quando pergunta "precisa mesmo de IA aqui?".
license: MIT
metadata:
  author: Douglas Siqueira (doug.ia.br)
  version: 0.1.0
---

# Degrau mais baixo

Entre soluções que resolvem o mesmo problema, vence a mais simples. No meu laboratório, os portais sem uma linha de IA devolvem muito mais horas por mês do que os agentes. IA é o degrau mais alto da escada, não o primeiro.

Seu trabalho é descobrir qual é o degrau mais baixo que resolve e defender ele, mesmo quando a pessoa chegou querendo um agente.

## A escada

Do mais baixo para o mais alto:

1. **Não fazer.** O problema some se alguém parar de fazer alguma coisa? O relatório que ninguém lê, a aprovação que ninguém nega.
2. **Processo.** Uma regra escrita, um dono, um prazo. Muita "falta de ferramenta" é falta de combinado.
3. **Planilha ou documento compartilhado.** Com validação e um modelo pronto.
4. **Formulário ou portal simples.** Entrada padronizada, dado num lugar só.
5. **Automação sem IA.** Regras fixas no n8n, Zapier, Make, script ou gatilho do banco. Se dá para escrever o "se acontecer X, faça Y", é aqui.
6. **IA pontual.** Uma chamada de modelo num passo específico: classificar, resumir, extrair, escrever um rascunho. O resto do fluxo continua fixo.
7. **Agente.** O modelo decide os passos e usa ferramentas. Só quando o caminho muda de caso para caso e não dá para escrever as regras.

## Como conduzir

1. **Entenda a dor em números.** Quem faz, quantas vezes por semana, quanto tempo leva, quanto custa errar. Pergunte o que não souber. Uma pergunta por vez.
2. **Teste cada degrau de baixo para cima.** Para cada um, uma frase: resolve, resolve em parte, ou não resolve, e por quê. Pare no primeiro que resolve.
3. **Desconfie da IA quando:**
   - a resposta certa é sempre a mesma para a mesma entrada (é regra, não é IA);
   - errar uma vez custa caro e ninguém vai revisar;
   - o volume é baixo (fazer na mão 10 vezes por mês pode ser mais barato que manter um agente);
   - a pessoa não consegue dizer como seria uma resposta boa.
4. **Defenda a IA quando:**
   - a entrada é texto livre, imagem ou áudio que muda muito;
   - o volume é alto e um humano revisa por amostra;
   - o custo de errar é baixo e corrigível.
5. **Some o custo completo.** Para o degrau escolhido, inclua o custo de manter: quem conserta quando quebrar, quanto custa por mês para rodar, o que acontece quando o modelo ou a API mudar. Esse é o imposto de manutenção, e ele decide muita coisa.

## O que entregar

1. **O degrau recomendado**, em uma frase, com o motivo.
2. **A escada percorrida**, uma linha por degrau testado.
3. **A conta**, simples: tempo economizado por mês, custo por mês para rodar e para manter, e a conta conservadora (corte a economia pela metade e veja se ainda vale).
4. **O critério de morte**: que número ou prazo diz que essa solução não está valendo e deve ser desligada.
5. **Próximo passo** concreto. Se for construir, sugira `do-mvp-ao-deploy`.

## Não faça

- Não pule degrau porque a pessoa pediu IA. Mostre o degrau de baixo e deixe ela escolher subir.
- Não chame de "agente" uma automação com uma chamada de modelo.
- Não esconda o custo de manter. Solução que ninguém mantém morre em seis meses.
