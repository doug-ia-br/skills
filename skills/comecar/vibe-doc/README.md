<p align="center">
  <img src="../../../docs/assets/skills/vibe-doc.webp" alt="Animação da skill vibe-doc" width="100%">
</p>

# Vibe Doc

<p>
  <img alt="Etapa" src="https://img.shields.io/badge/etapa-Come%C3%A7ar-E38B3D">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-1F1F1F">
  <img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F">
</p>

Você abre a IA com uma ideia. Ela constrói outra coisa. O problema quase nunca é o modelo, é o briefing. Um PRD é pra um dev que faz perguntas. Um Vibe Doc é pra uma IA que assume. Esta skill faz a IA assumir certo.

## Quando usar

- Vai começar um produto com IA e ainda não escreveu nada.
- O projeto já existe, mas o agente vive inventando coisa que você não pediu.
- Mudou o código hoje e os docs ficaram pra trás.
- Quer um DESIGN.md no padrão aberto do Google.

## Como ela trabalha

1. Lê o que já existe no projeto, pra não perguntar o que o código responde.
2. Te entrevista em blocos curtos: problema, pessoas, dados, fluxos, métricas.
3. Escreve os arquivos e monta o DESIGN.md com tokens de verdade.
4. Depois, no modo atualizar, mexe só no que mudou.

## O que você recebe

`AGENTS.md` (o que o agente lê primeiro), `DESIGN.md` e a pasta `docs/` com contexto, personas, estrutura de dados, fluxos, métricas, integrações e decisões. Nove arquivos que o agente lê antes de escrever uma linha.

## Peça assim

- "Cria o Vibe Doc desse projeto"
- "Atualiza o Vibe Doc com o que mudei hoje"
- "Revisa o Vibe Doc"
- "Migra meu Vibe Doc antigo"

## Instalar só esta

```bash
npx skills add doug-ia-br/skills --skill vibe-doc
```

Ou todas de uma vez com `npx skills add doug-ia-br/skills`. No Claude Code, também dá pelo plugin: veja o [README principal](../../../README.md#instalar).

## Combina com

- [`sabatina`](../../comecar/sabatina/README.md), antes, pra chegar na entrevista com as decisões fechadas.
- [`do-mvp-ao-deploy`](../../construir/do-mvp-ao-deploy/README.md), depois, pra transformar o briefing em fatias que vão ao ar.

O guia completo, com os cinco exemplos (app B2C, ferramenta interna, marketplace, automação e gerador de páginas), está em [docs/vibe-doc.md](../../../docs/vibe-doc.md). O método explicado com calma: [doug.ia.br/vibedoc](https://doug.ia.br/vibedoc).

---

As instruções completas que o agente segue estão no [SKILL.md](SKILL.md). Achou um jeito melhor? Abre uma issue. Catálogo com todas as skills: [doug.ia.br/skills](https://doug.ia.br/skills).
