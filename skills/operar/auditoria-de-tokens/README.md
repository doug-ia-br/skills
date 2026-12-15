<p align="center">
  <img src="../../../docs/assets/skills/auditoria-de-tokens.webp" alt="Animação da skill auditoria-de-tokens" width="100%">
</p>

# Auditoria de tokens

<p>
  <img alt="Etapa" src="https://img.shields.io/badge/etapa-Operar-E38B3D">
  <img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-1F1F1F">
  <img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F">
</p>

Token caro não é só conta alta. Contexto cheio de lixo deixa o agente pior: ele esquece a instrução importante no meio de mil linhas que não importam. Esta skill acha o que entra no contexto sem pagar o próprio custo e tira.

## Quando usar

- A conta subiu ou o limite está batendo cedo.
- A sessão ficou lenta ou o agente começou a "esquecer" coisa.
- Bateu a pergunta: por que estou gastando tanto?

## Como ela trabalha

1. Mede o que dá: tamanho dos arquivos de instrução, MCPs ligados, arquivos gigantes lidos inteiros. Usa o `ccusage` se estiver instalado.
2. Olha instruções, ferramentas, leitura de arquivos, sessão, modelo e tamanho das respostas.
3. Pra cada corte, mostra a economia esperada e o risco pra qualidade.
4. Só aplica com o seu ok, e nunca apaga instrução sem mover pra outro lugar.

## O que você recebe

Onde está indo o gasto, do maior pro menor, uma tabela de cortes com economia, risco e como fazer, e o primeiro corte pra fazer hoje.

## Peça assim

- "Por que estou gastando tanto?"
- "Audita meu uso de tokens"
- "Meu agente está esquecendo as coisas"

## Instalar só esta

```bash
npx skills add doug-ia-br/skills --skill auditoria-de-tokens
```

Ou todas de uma vez com `npx skills add doug-ia-br/skills`. No Claude Code, também dá pelo plugin: veja o [README principal](../../../README.md#instalar).

## Combina com

- [`checklist-de-lancamento`](../../lancar/checklist-de-lancamento/README.md), que confere se a IA tem teto de gasto antes de lançar.

O guia completo de economia de tokens: [doug.ia.br/economia-de-tokens](https://doug.ia.br/economia-de-tokens).

---

As instruções completas que o agente segue estão no [SKILL.md](SKILL.md). Achou um jeito melhor? Abre uma issue. Catálogo com todas as skills: [doug.ia.br/skills](https://doug.ia.br/skills).
