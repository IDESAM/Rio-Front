---
name: run-project-validation
description: Use esta skill para validar alteracoes no frontend Mapa de Plantio com os comandos reais do projeto: lint, build quando aplicavel, verificacao de links/documentacao e revisao de artefatos gerados. Acione ao concluir mudancas, antes de entregar, ou ao diagnosticar falhas de validacao.
---

# Objetivo

Executar validacoes compativeis com este repositorio e relatar resultados sem alterar codigo de produto para mascarar documentacao.

# Quando utilizar

Use ao finalizar qualquer mudanca de codigo, docs ou skills; ao investigar CI local; ou quando o usuario pedir validacao.

# Quando nao utilizar

Nao use para instalar novas ferramentas de teste ou lint sem pedido explicito.

# Contexto obrigatorio

- Leia `package.json`.
- Leia `eslint.config.js` quando o lint falhar.
- Leia `docs/knowledge-base/testing-strategy.md`.

# Procedimento

1. Confirme a raiz do projeto.
2. Rode lint:
   ```powershell
   npm run lint
   ```
   Se `npm` nao estiver no PATH:
   ```powershell
   & 'C:\Program Files\nodejs\npm.cmd' run lint
   ```
3. Rode build quando a mudanca tocar TypeScript, imports, rotas, assets, Vite ou contratos de tipos:
   ```powershell
   npm run build
   ```
4. Para mudancas de Markdown/skills, verifique links relativos e caminhos citados.
5. Confirme que `node_modules`, `dist`, logs e build info nao foram editados manualmente.
6. Revise o diff final com `git -c safe.directory=C:/Users/MATEUS/Desktop/Work/MapaDePlantio/front diff --stat` e `git -c safe.directory=C:/Users/MATEUS/Desktop/Work/MapaDePlantio/front diff`.

# Validacao

- `npm run lint` deve concluir sem erros. Warnings existentes devem ser relatados.
- `npm run build` deve concluir quando executado; se omitido, registrar motivo.
- Links/caminhos de docs devem existir.

# Criterios de conclusao

- Comandos executados e resultados foram registrados.
- Falhas foram ligadas a arquivos/linhas relevantes.
- Nenhum artefato gerado foi tratado como codigo mantido.

# Referencias

- `package.json`
- `eslint.config.js`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `docs/knowledge-base/testing-strategy.md`
- `docs/knowledge-base/risks-and-open-questions.md`
