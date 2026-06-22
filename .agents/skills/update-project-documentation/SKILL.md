---
name: update-project-documentation
description: Use esta skill para atualizar AGENTS.md, docs/knowledge-base ou skills locais deste frontend Mapa de Plantio quando arquitetura, comandos, configuracao, contratos REST, regras de dominio, riscos ou workflows mudarem. Nao use para documentacao generica sem evidencia no codigo.
---

# Objetivo

Manter documentacao duravel alinhada ao codigo real.

# Quando utilizar

Use apos mudancas em rotas, services, hooks, interfaces, dominio, configuracao, validacao, seguranca, build ou skills.

# Quando nao utilizar

Nao use para copiar README generico, colar grandes trechos de codigo ou documentar artefatos gerados.

# Contexto obrigatorio

- Leia `AGENTS.md`.
- Leia `docs/knowledge-base/README.md`.
- Leia documentos diretamente afetados.
- Confirme fatos em codigo/config antes de documentar.

# Procedimento

1. Separe fatos observados, inferencias, recomendacoes e riscos.
2. Para cada afirmacao importante, inclua evidencias com caminhos relativos.
3. Use `> Inferência:` quando a conclusao vier de padrao observado sem decisao explicita.
4. Use `> Não confirmado:` quando faltar evidencia no repositorio.
5. Nao copie segredos; nunca reproduza o valor da chave de API.
6. Atualize `AGENTS.md` somente com regras operacionais que valem para quase toda tarefa.
7. Atualize skills apenas quando o workflow operacional mudar.

# Validacao

- Verifique se todos os links relativos existem.
- Verifique se comandos documentados existem em `package.json`.
- Procure contradicoes entre docs e codigo.
- Rode `npm run lint` se tambem houver mudanca de codigo; para docs-only, registre que nao havia linter Markdown configurado.

# Criterios de conclusao

- Docs citam evidencias.
- Nao ha documentacao vazia ou generica.
- Informacoes nao confirmadas estao marcadas.
- Nenhuma funcionalidade de produto foi alterada.

# Referencias

- `AGENTS.md`
- `docs/knowledge-base/README.md`
- `docs/knowledge-base/risks-and-open-questions.md`
- `package.json`
- `src/services/`
- `src/Routes/index.tsx`
