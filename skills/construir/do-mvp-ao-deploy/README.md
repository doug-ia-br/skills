<p align="center">
  <img src="../../../docs/assets/skills/do-mvp-ao-deploy.webp" alt="Animação da skill do-mvp-ao-deploy" width="100%">
</p>

# Do MVP ao deploy

<p>
  <img alt="Etapa" src="https://img.shields.io/badge/etapa-Construir-E38B3D">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-1F1F1F">
  <img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F">
</p>

Produto que não está no ar não ensina nada. O erro mais comum de quem constrói com IA é pedir o app inteiro de uma vez, ganhar mil linhas que quase funcionam e nunca publicar. Esta skill transforma o MVP numa fila de fatias pequenas, cada uma indo ao ar inteira.

## Quando usar

- Você tem a ideia ou o Vibe Doc e pergunta "por onde eu começo?".
- O agente está tentando fazer tudo de uma vez.
- O projeto está parado no "quase pronto" e nunca foi ao ar.

## Como ela trabalha

1. Descobre onde vai rodar, qual é a uma ação que prova que o produto vale e quanto tempo você tem.
2. Começa pela fatia zero: o esqueleto no ar, numa URL pública, antes de qualquer funcionalidade.
3. Corta o resto em fatias verticais: tela, lógica e dado juntos, cada uma cabendo numa sessão.
4. Põe a medição junto da fatia da ação principal, não no fim.

## O que você recebe

Um plano em `docs/plano.md` com a tabela de fatias, o teste de pronto de cada uma e o prompt pronto pra entregar ao agente, fatia por fatia.

## Peça assim

- "Por onde eu começo a construir?"
- "Monta o plano de construção"
- "Quebra esse MVP em partes"

## Instalar só esta

```bash
npx skills add doug-ia-br/skills --skill do-mvp-ao-deploy
```

Ou todas de uma vez com `npx skills add doug-ia-br/skills`. No Claude Code, também dá pelo plugin: veja o [README principal](../../../README.md#instalar).

## Combina com

- [`vibe-doc`](../../comecar/vibe-doc/README.md), antes, pra o agente saber o que está construindo.
- [`checklist-de-lancamento`](../../lancar/checklist-de-lancamento/README.md), antes da primeira pessoa de fora usar.

---

As instruções completas que o agente segue estão no [SKILL.md](SKILL.md). Achou um jeito melhor? Abre uma issue. Catálogo com todas as skills: [doug.ia.br/skills](https://doug.ia.br/skills).
