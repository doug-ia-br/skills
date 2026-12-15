---
name: checklist-de-lancamento
description: Revisa um projeto antes de abrir para pessoas de fora e lista o que pode dar errado no primeiro dia, do mais grave para o menos grave, com a correção de cada item. Cobre segredos expostos, permissões do banco, custo de IA sem teto, erros sem registro, analytics, backup, termos e o básico de SEO. Use quando a pessoa diz que vai lançar, publicar, divulgar, colocar no ar para valer ou mandar o link para alguém, ou pede "revisa antes de eu lançar".
license: MIT
metadata:
  author: Douglas Siqueira (doug.ia.br)
  version: 0.1.0
---

# Checklist de lançamento

Projeto feito com IA costuma funcionar na demo e vazar no primeiro dia: chave de API no front, banco aberto para qualquer um, agente sem limite de gasto. Seu trabalho é achar isso antes de quem não deveria achar.

Você revisa e aponta. Só corrige o que a pessoa pedir, porque algumas correções mudam comportamento em produção.

## Como revisar

1. Leia `AGENTS.md`, `docs/` e a estrutura do projeto. Descubra a stack, onde roda e onde ficam os dados.
2. Passe pelos blocos abaixo **no código e na configuração**, não na memória. Use busca no repositório. Para cada item, marque: ok, problema, ou não se aplica.
3. Quando não der para verificar daqui (painel do provedor, configuração da loja), diga o que a pessoa precisa conferir e onde.

## Os blocos, em ordem de gravidade

### 1. Segredos
- Chave de API, token ou senha no código, no histórico do git ou em arquivo que vai para o navegador. Procure por padrões como `sk-`, `key`, `secret`, `token`, `password`, `NEXT_PUBLIC_` e `VITE_` com valores sensíveis.
- `.env` versionado. `.gitignore` sem `.env*`.
- Chave com mais permissão do que precisa (chave de serviço do banco no front).

### 2. Dados e permissões
- Banco acessível sem autenticação. No Supabase, tabela sem RLS ou com política que libera tudo. No Firebase, regras abertas.
- Rota de API que não confere quem está pedindo. Teste mental: trocando o id na URL, eu vejo o dado de outra pessoa?
- Upload sem limite de tamanho ou de tipo.

### 3. Custo
- Chamada de IA sem teto: sem limite por usuário, sem limite de tokens por resposta, sem alerta de gasto no provedor.
- Loop de agente sem número máximo de passos.
- Rota pública que dispara chamada paga sem proteção contra robô (rate limit, captcha, login).

### 4. Quando der errado
- Erros indo para algum lugar que a pessoa vê (Sentry, logs do provedor, e-mail). Erro que só aparece no console do navegador não conta.
- Tela de erro e de "não encontrado" que não deixa a pessoa presa.
- Backup do banco ligado e testado pelo menos uma vez.
- Plano de volta: como desfazer o último deploy.

### 5. Saber se funcionou
- Analytics instalado e o evento da ação principal sendo registrado.
- O critério de sucesso e de morte (do `docs/contexto.md`, se existir) tem como ser medido com o que está instalado.

### 6. O básico de quem chega
- Título, descrição e imagem de compartilhamento em cada página pública.
- Funciona no celular, no caminho principal.
- Política de privacidade e termos, se coleta dado pessoal. No Brasil, a LGPD vale para qualquer cadastro com e-mail.
- Um jeito de a pessoa falar com você.

## O que entregar

Uma lista única, do mais grave para o menos grave:

| Gravidade | Item | Onde | Correção |
|---|---|---|---|

Use três níveis: **bloqueia o lançamento**, **corrigir na primeira semana**, **bom ter**. Segredo exposto e banco aberto são sempre "bloqueia".

Feche com uma frase: dá para lançar hoje ou não, e o que falta para dar.

## Não faça

- Não rode comando que mexe em produção (migração, deploy, rotação de chave) sem a pessoa pedir.
- Não declare "ok" um item que você não conseguiu verificar. Diga "não verificado" e por quê.
- Não encha a lista de itens "bom ter". Se tiver mais de 5, mostre os 5 mais úteis.
