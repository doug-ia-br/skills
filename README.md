<p align="center">
  <b>Doug Skills</b><br>
  O jeito que eu coloco produto no ar com IA, empacotado em skills que o seu agente roda.
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-E38B3D"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compat%C3%ADvel-1F1F1F"></a>
  <img alt="Idioma" src="https://img.shields.io/badge/idioma-PT--BR-1F1F1F">
</p>

---

Funcionam no Claude Code, Codex, Cursor, Antigravity, Copilot e em qualquer agente compatível com Agent Skills. Grátis e abertas. Testadas no meu laboratório, que você acompanha em [doug.ia.br](https://doug.ia.br).

## Instalar

Todas de uma vez, no projeto:

```bash
npx skills add doug-ia-br/skills
```

Só uma:

```bash
npx skills add doug-ia-br/skills --skill vibe-doc
```

Para todos os projetos, some `-g`. Para atualizar depois: `npx skills update`.

**Claude Code, como plugin:**

```
/plugin marketplace add doug-ia-br/skills
/plugin install doug-skills@doug-ia-br
```

## As skills

Organizadas pela jornada de quem coloca produto no ar.

### Começar

| Skill | O que faz | Peça assim |
|---|---|---|
| [`vibe-doc`](skills/comecar/vibe-doc/SKILL.md) | Entrevista você e escreve o briefing que a IA lê antes de construir: AGENTS.md, DESIGN.md e a pasta docs. [Guia completo](docs/vibe-doc.md) | "Cria o Vibe Doc desse projeto" |
| [`sabatina`](skills/comecar/sabatina/SKILL.md) | Te interroga sobre o plano, uma pergunta por vez, com a resposta recomendada, até fechar todas as decisões | "Me sabatina sobre essa ideia" |
| [`degrau-mais-baixo`](skills/comecar/degrau-mais-baixo/SKILL.md) | Testa se dá pra resolver sem IA antes de usar IA, e faz a conta de manter | "Precisa mesmo de IA aqui?" |

### Construir

| Skill | O que faz | Peça assim |
|---|---|---|
| [`do-mvp-ao-deploy`](skills/construir/do-mvp-ao-deploy/SKILL.md) | Quebra o MVP em fatias pequenas que vão ao ar uma de cada vez, com o prompt pronto de cada fatia | "Por onde eu começo a construir?" |

### Lançar

| Skill | O que faz | Peça assim |
|---|---|---|
| [`checklist-de-lancamento`](skills/lancar/checklist-de-lancamento/SKILL.md) | Revisa segredos, permissões do banco, custo de IA, erros, analytics e LGPD antes de abrir pra gente de fora | "Revisa antes de eu lançar" |

### Operar

| Skill | O que faz | Peça assim |
|---|---|---|
| [`auditoria-de-tokens`](skills/operar/auditoria-de-tokens/SKILL.md) | Mostra onde o agente está queimando tokens e o que cortar sem perder qualidade | "Por que estou gastando tanto?" |

## Um caminho sugerido

1. `degrau-mais-baixo` pra ter certeza de que vale construir.
2. `sabatina` pra fechar as decisões.
3. `vibe-doc` pra escrever o briefing.
4. `do-mvp-ao-deploy` pra construir em fatias.
5. `checklist-de-lancamento` antes de mandar o link.
6. `auditoria-de-tokens` quando a conta ou o limite começarem a incomodar.

Quer aprender o caminho inteiro com calma? As [trilhas grátis do doug.ia.br](https://doug.ia.br/trilhas) cobrem Claude Code, Codex, Cursor, Antigravity e n8n.

## Contribuir

Achou um jeito melhor de perguntar ou uma regra que o agente ignora? Abra uma issue ou um pull request. Antes, rode:

```bash
node scripts/check.mjs
```

Ele confere o cabeçalho de cada `SKILL.md` e se o plugin lista todas as skills. O mesmo teste roda em todo pull request.

O que mudou em cada versão está no [CHANGELOG](CHANGELOG.md). As novidades também saem toda segunda no [Doug Drops](https://doug.ia.br/dougdrops).

## Licença

MIT. Use, adapte e distribua. Se for compartilhar, um link pra cá ajuda muito.
