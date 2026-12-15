---
name: auditoria-de-tokens
description: Analisa como o agente de código está gastando tokens no projeto e na sessão e propõe cortes concretos, sem perder qualidade. Olha arquivos de instrução inchados, contexto que entra sem precisar, arquivos gigantes lidos inteiros, ferramentas e MCPs ligados à toa, sessões longas sem compactar e modelo caro em tarefa simples. Use quando a pessoa reclama de custo, de limite batendo cedo, de sessão lenta ou de agente "esquecendo" coisas, ou pede "por que estou gastando tanto?".
license: MIT
metadata:
  author: Douglas Siqueira (doug.ia.br)
  version: 0.1.0
---

# Auditoria de tokens

Token caro não é só conta alta. Contexto cheio de lixo deixa o agente pior: ele esquece a instrução importante no meio de mil linhas que não importam. Seu trabalho é achar o que está entrando no contexto sem pagar o próprio custo e tirar.

Mais contexto do certo ajuda. Mais contexto do errado atrapalha e cobra.

## O que olhar

Investigue no projeto e na sessão atual. Meça quando der (contagem de linhas, tamanho de arquivo, número de ferramentas). Se existir uma ferramenta de uso instalada, como `ccusage` para o Claude Code, use os números dela.

### Instruções que entram em toda sessão
- `CLAUDE.md`, `AGENTS.md`, `.cursor/rules`, `GEMINI.md` e afins. Tudo que está ali entra em toda conversa.
- Sinais de inchaço: mais de 200 linhas, histórico de decisões antigas, tutorial colado, regras repetidas, instrução que vale só para uma pasta.
- Corte: deixe no arquivo raiz só o que vale sempre. Mova o resto para arquivos que o agente lê sob demanda (`docs/`, regras por pasta, skills).

### Ferramentas e MCPs
- Cada MCP ligado coloca a descrição das ferramentas no contexto. Liste os ligados e pergunte quais a pessoa usou na última semana.
- Corte: desligue por projeto o que não se usa ali.

### Leitura de arquivos
- Arquivos gigantes lidos inteiros (lockfiles, dumps, JSON de dados, logs, build). Confira se o `.gitignore` e o arquivo de ignorar do agente excluem pastas como `node_modules`, `dist`, `.next`, `coverage`.
- Corte: peça leitura por trecho, por busca, ou resumo.

### Sessão
- Sessão que vai de uma tarefa para outra sem limpar. Contexto da tarefa anterior pesa na próxima.
- Corte: uma sessão por tarefa. Ao trocar de assunto, limpe ou compacte. Antes de compactar, peça um resumo do estado para não perder o fio.

### Modelo
- Modelo mais caro fazendo tarefa simples (renomear, formatar, buscar, escrever teste óbvio).
- Corte: modelo mais barato ou esforço menor para tarefas mecânicas, e o mais forte só para planejar e para problema difícil.

### Saída
- Agente explicando demais, repetindo o código inteiro para mudar uma linha.
- Corte: uma instrução curta no arquivo de regras pedindo respostas diretas e edição por trecho.

## O que entregar

1. **Onde está indo o gasto**, em até 5 linhas, do maior para o menor, com o número que você mediu ou a estimativa marcada como estimativa.
2. **Cortes**, numa tabela:

| Corte | Economia esperada | Risco para a qualidade | Como fazer |
|---|---|---|---|

3. **O primeiro corte para fazer hoje**, o de maior economia com menor risco.

Aplique os cortes só com o ok da pessoa. Arquivo de instrução é dela.

## Não faça

- Não apague instrução sem mover para outro lugar. Instrução que some vira bug depois.
- Não recomende modelo mais barato para planejamento ou para código crítico.
- Não prometa porcentagem de economia que você não mediu.
