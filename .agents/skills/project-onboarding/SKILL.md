---
name: project-onboarding
description: Use esta skill para iniciar qualquer tarefa neste frontend Mapa de Plantio, especialmente ao localizar modulos, entender rotas, services, hooks, fluxo de certificados/mapa, validacoes e convencoes antes de editar codigo. Nao use para tarefas triviais de uma unica linha ja totalmente localizadas.
---

# Objetivo

Construir contexto suficiente sem ler o repositorio inteiro indiscriminadamente.

# Quando utilizar

Use antes de implementar feature, corrigir bug, revisar codigo, alterar API client, mudar rotas, tocar no mapa publico ou mexer no fluxo de importacao/certificados.

# Quando nao utilizar

Nao use para responder perguntas simples ja resolvidas por um arquivo especifico indicado pelo usuario.

# Contexto obrigatorio

- Leia `AGENTS.md`.
- Leia `docs/knowledge-base/README.md`.
- Escolha os documentos da Knowledge Base relevantes para a tarefa.
- Confirme comandos em `package.json`.

# Procedimento

1. Identifique a area da tarefa:
   - rotas/auth: `src/Routes/index.tsx`, `src/context/`;
   - API/dados: `src/services/`, `src/hooks/`, `src/interfaces/`;
   - mapa/certificados: `src/pages/Mapa.tsx`, `src/utils/certificadoSaf.ts`, `src/components/InfoSafMapa/`;
   - importacao: `src/pages/RegistrarPlantios/`, `src/components/ExcelUploader/`, `src/components/Forms/FormPlantio/`;
   - UI local: componente/pagina indicada.
2. Leia somente os arquivos da area e seus imports diretos importantes.
3. Diferencie fatos observados, inferencias e informacoes nao confirmadas.
4. Antes de editar codigo, resuma o contexto relevante em poucas linhas.
5. Siga o padrao `interface -> service -> hook -> page/component` quando houver acesso a dados.

# Validacao

- Verifique em `package.json` quais comandos existem.
- Para mudancas de codigo, rode `npm run lint`.
- Rode `npm run build` quando TypeScript, imports, rotas ou Vite forem tocados.

# Criterios de conclusao

- Modulos envolvidos foram identificados.
- Arquivos fonte de verdade foram consultados.
- Lacunas foram marcadas como `Não confirmado`.
- A tarefa pode seguir sem varrer pastas geradas ou dependencias.

# Referencias

- `AGENTS.md`
- `docs/knowledge-base/README.md`
- `docs/knowledge-base/architecture.md`
- `docs/knowledge-base/repository-map.md`
- `docs/knowledge-base/domain-and-business-rules.md`
