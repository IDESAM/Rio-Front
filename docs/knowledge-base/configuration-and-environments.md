# Configuration and Environments

## Ambientes identificados

Fatos observados:

- O frontend e configurado como projeto Vite.
- A base URL ativa da API esta hard-coded para `http://localhost:3333/api`.
- Existe comentario com URL de producao em `src/services/api.service.ts`, mas nao e o valor ativo.
- Nao ha `.env.example` ou arquivo `.env` versionado.
- Ha um cliente HTTP alternativo em `src/components/http/index.tsx` que espera `process.env.REACT_APP_API_URL`.

Evidencias:

- `vite.config.ts`
- `src/services/api.service.ts`
- `src/components/http/index.tsx`
- `.gitignore`

## Variaveis de ambiente

Nao foi encontrada variavel Vite (`VITE_*`) em uso ativo.

`src/components/http/index.tsx` espera `REACT_APP_API_URL`, mas:

- esse padrao pertence a Create React App, nao Vite;
- o arquivo nao foi encontrado sendo importado por outros arquivos;
- nao existe `.env.example` documentando a variavel.

Evidencias:

- `src/components/http/index.tsx`
- Resultado de busca por `REACT_APP_API_URL` e `VITE_`.

> Inferência: `src/components/http/index.tsx` parece legado ou nao utilizado. Nao foi encontrada uma decisao arquitetural explicita.

## Configuracao de API

O cliente Axios principal define:

- `baseURL` local;
- `Content-Type: application/json`;
- header `x-api-key` com valor real no codigo.

O valor da chave nao deve ser copiado para documentacao, logs ou exemplos.

Evidencias:

- `src/services/api.service.ts`
- `src/services/*.ts`

## Configuracao de build e lint

- Vite usa `@vitejs/plugin-react` e `@tailwindcss/vite`.
- Vite inclui PNGs via `assetsInclude`.
- ESLint ignora `dist`.
- TypeScript esta em `strict`, com `noUnusedLocals`, `noUnusedParameters` e `noFallthroughCasesInSwitch`.

Evidencias:

- `vite.config.ts`
- `eslint.config.js`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`

## Configuracao local

Passos observados/recomendados:

1. Instalar dependencias com `npm install`.
2. Garantir backend local acessivel em `http://localhost:3333/api`, se a base URL ativa nao for alterada.
3. Rodar `npm run dev`.

> Não confirmado: processo, repositorio, porta e autenticacao do backend nao estao documentados neste frontend.

## Arquivos gerados/local-only

Arquivos/diretorios ignorados ou tratados como artefatos:

- `node_modules`
- `dist`
- `dist-ssr`
- `*.log`
- `*.local`
- diretorios de editor

Evidencias:

- `.gitignore`

Observacao: existe `tsconfig.tsbuildinfo` na raiz, com aparencia de artefato gerado.

Evidencias:

- `tsconfig.tsbuildinfo`
- `tsconfig.app.json`
- `tsconfig.node.json`

## Diferencas entre ambientes

> Não confirmado: nao ha documentacao confiavel de dev/staging/producao neste repositorio. O unico indicio de producao e um comentario em `src/services/api.service.ts`.
