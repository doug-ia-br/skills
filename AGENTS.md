# AGENTS.md

Repositório de Agent Skills do doug.ia.br, em português do Brasil.

- Cada skill fica em `skills/<fase>/<nome>/SKILL.md`. Fases: `comecar`, `construir`, `lancar`, `operar`.
- O `name` do cabeçalho é igual ao nome da pasta, minúsculo com hífen. A `description` diz o que a skill faz e quando usar, com as frases que a pessoa diria.
- Toda skill tem `metadata.version` e `license: MIT`.
- Skill nova ou renomeada entra também em `.claude-plugin/plugin.json`.
- Escrita: frases curtas, exemplos concretos, sem travessão (—), sem jargão corporativo.
- Antes de abrir pull request: `node scripts/check.mjs`.
