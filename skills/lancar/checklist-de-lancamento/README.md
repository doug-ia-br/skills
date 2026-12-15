<p align="center">
  <img src="../../../docs/assets/skills/checklist-de-lancamento.webp" alt="Animação da skill checklist-de-lancamento" width="100%">
</p>

# Checklist de lançamento

<p>
  <img alt="Etapa" src="https://img.shields.io/badge/etapa-Lan%C3%A7ar-E38B3D">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-1F1F1F">
  <img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F">
</p>

Projeto feito com IA costuma funcionar na demo e vazar no primeiro dia: chave de API no front, banco aberto pra qualquer um, agente sem limite de gasto. Esta skill acha isso antes de quem não deveria achar.

## Quando usar

- Você vai lançar, divulgar ou mandar o link pra alguém.
- Quer uma revisão antes de abrir pra gente de fora.

## Como ela trabalha

1. Lê o projeto e descobre a stack, onde roda e onde ficam os dados.
2. Confere no código e na configuração, não na memória: segredos, permissões do banco, custo de IA, erros, analytics e o básico de quem chega.
3. O que não dá pra verificar daqui vira instrução de onde você confere.
4. Só aponta. Corrige apenas o que você pedir.

## O que você recebe

Uma lista única, do mais grave pro menos grave, em três níveis: bloqueia o lançamento, corrigir na primeira semana e bom ter. Com onde está cada problema, a correção e uma frase final: dá pra lançar hoje ou não.

## Peça assim

- "Revisa antes de eu lançar"
- "Posso mandar o link?"
- "O que pode dar errado no primeiro dia?"

## Instalar só esta

```bash
npx skills add doug-ia-br/skills --skill checklist-de-lancamento
```

Ou todas de uma vez com `npx skills add doug-ia-br/skills`. No Claude Code, também dá pelo plugin: veja o [README principal](../../../README.md#instalar).

## Combina com

- [`do-mvp-ao-deploy`](../../construir/do-mvp-ao-deploy/README.md), que chama essa revisão antes da primeira pessoa real.
- [`auditoria-de-tokens`](../../operar/auditoria-de-tokens/README.md), quando a conta de IA começar a chegar.

---

As instruções completas que o agente segue estão no [SKILL.md](SKILL.md). Achou um jeito melhor? Abre uma issue. Catálogo com todas as skills: [doug.ia.br/skills](https://doug.ia.br/skills).
