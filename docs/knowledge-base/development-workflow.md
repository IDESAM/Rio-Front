# Development Workflow

## Pre-requisitos

- Node.js e npm compativeis com Vite 6 e TypeScript 5.6.
- Dependencias instaladas com npm.
- API backend disponivel conforme `src/services/api.service.ts`.

Evidencias:

- `package.json`
- `package-lock.json`
- `src/services/api.service.ts`

## Instalacao

Execute na raiz do repositorio:

```powershell
npm install
```

Se `npm` nao estiver no PATH desta shell:

```powershell
& 'C:\Program Files\nodejs\npm.cmd' install
```

Evidencias:

- `package.json`
- `package-lock.json`

## Execucao local

```powershell
npm run dev
```

O Vite serve a SPA localmente. A API usada pelo cliente Axios esta hard-coded como local no arquivo de service.

Evidencias:

- `package.json`
- `vite.config.ts`
- `src/services/api.service.ts`

> Não confirmado: porta e processo exatos do backend local nao estao documentados neste repositorio alem da base URL no frontend.

## Comandos uteis

Todos na raiz do repositorio:

| Comando | Finalidade | Evidencia |
| --- | --- | --- |
| `npm run dev` | Servidor de desenvolvimento Vite | `package.json` |
| `npm run build` | TypeScript build + Vite production build | `package.json` |
| `npm run lint` | ESLint no repositorio | `package.json`, `eslint.config.js` |
| `npm run preview` | Preview do build Vite | `package.json` |

Nao ha script `test`.

## Fluxo recomendado para mudancas

1. Leia `AGENTS.md`.
2. Consulte o indice desta Knowledge Base.
3. Identifique se a tarefa toca rota, service, hook, interface, utils ou UI.
4. Confirme endpoints e payloads em `src/services/` e `src/interfaces/`.
5. Siga o padrao existente: interface -> service -> hook -> page/component.
6. Atualize documentacao se mudar arquitetura, dominio, comandos, configuracao ou validacao.
7. Rode `npm run lint`; rode `npm run build` quando imports, TypeScript, Vite ou rotas forem tocados.

Evidencias:

- `AGENTS.md`
- `src/services/`
- `src/hooks/`
- `src/pages/`
- `src/components/`
- `package.json`

## Checklist para novas funcionalidades

- Confirmar rota publica/privada em `src/Routes/index.tsx`.
- Reusar ou criar interface em `src/interfaces/`.
- Concentrar API em `src/services/`.
- Criar hook em `src/hooks/` quando houver estado async, loading, erro ou refetch.
- Reusar normalizadores em `src/utils/funcoes.ts` e adapters em `src/utils/certificadoSaf.ts`.
- Manter UI consistente com Tailwind/CSS Modules existentes.
- Validar com `npm run lint` e, se aplicavel, `npm run build`.
- Atualizar Knowledge Base e skill relevante.

## Checklist para correcoes de bugs

- Reproduzir ou localizar o fluxo pela rota/pagina.
- Verificar se o bug esta no componente, hook, service, adapter ou contrato backend.
- Evitar alterar regra de dominio sem evidencia em codigo ou API.
- Procurar componentes legados/nao usados antes de editar.
- Adicionar ou ajustar validacao apenas onde a regra ja pertence.
- Documentar comportamento nao confirmado como `Não confirmado`.

## Checklist para revisao de codigo

- As chamadas REST continuam em `src/services/`?
- Interfaces e payloads foram atualizados juntos?
- Erros passam por helpers de `src/utils/errors.ts` quando apropriado?
- Rotas privadas continuam protegidas por `PrivateRoute`?
- Dados sensiveis nao foram adicionados a logs/docs?
- A mudanca foi validada com comandos reais?

## Branches e commits

> Não confirmado: nao foram encontrados padroes de branch, commit ou PR em README, docs ou CI.
