<p align="center">
  <img src="../../../docs/assets/skills/sabatina.webp" alt="Animação da skill sabatina" width="100%">
</p>

# Sabatina

<p>
  <img alt="Etapa" src="https://img.shields.io/badge/etapa-Come%C3%A7ar-E38B3D">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-1F1F1F">
  <img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F">
</p>

A maioria dos projetos com IA não quebra no código. Quebra numa decisão que ninguém tomou e o agente tomou sozinho. A sabatina acha essas decisões e faz você tomar cada uma, antes da primeira linha de código.

## Quando usar

- O plano ainda está na sua cabeça.
- Você quer que alguém aponte o que você não pensou.
- Um pedido grande está vago demais pro agente executar sem chutar.

## Como ela trabalha

1. Lê o projeto antes, e nunca pergunta o que o repositório já responde.
2. Faz uma pergunta por vez, curta, sobre uma decisão só.
3. Toda pergunta vem com a resposta que ela daria. Você pode só dizer "isso" e seguir.
4. Desce cada galho até o fim e insiste no critério de morte: que número diz que é hora de parar.

## O que você recebe

A lista de decisões fechadas, uma linha cada, o que ficou em aberto e por que importa, e o próximo passo. Se você pedir, ela grava tudo em `docs/decisoes.md`.

## Peça assim

- "Me sabatina sobre essa ideia"
- "Vê se eu pensei em tudo"
- "Me faz perguntas sobre esse plano"

## Instalar só esta

```bash
npx skills add doug-ia-br/skills --skill sabatina
```

Ou todas de uma vez com `npx skills add doug-ia-br/skills`. No Claude Code, também dá pelo plugin: veja o [README principal](../../../README.md#instalar).

## Combina com

- [`degrau-mais-baixo`](../../comecar/degrau-mais-baixo/README.md), se a dúvida é se precisa mesmo de IA.
- [`vibe-doc`](../../comecar/vibe-doc/README.md), logo depois, usando as decisões como ponto de partida.

---

As instruções completas que o agente segue estão no [SKILL.md](SKILL.md). Achou um jeito melhor? Abre uma issue. Catálogo com todas as skills: [doug.ia.br/skills](https://doug.ia.br/skills).
