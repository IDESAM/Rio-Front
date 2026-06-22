# Testing Strategy

## Ferramentas encontradas

- ESLint com regras de JavaScript, TypeScript, React Hooks e React Refresh.
- TypeScript em modo `strict`.
- Vite build via script `build`.

Evidencias:

- `eslint.config.js`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `package.json`

## Testes automatizados

Nao foram encontrados:

- script `test` em `package.json`;
- arquivos `*.test.*`, `*.spec.*` ou diretorios `__tests__`;
- dependencias diretas de runner de teste.

Evidencias:

- `package.json`
- Resultado de busca por arquivos de teste no repositorio.

## Validacao observada

Comando executado em 2026-06-22:

```powershell
& 'C:\Program Files\nodejs\npm.cmd' run lint
```

Resultado: exit 0, com 9 warnings ja existentes.

Warnings observados:

- Dependencias ausentes em hooks nos componentes `ClientePart`, `ComunidadePart`, `ProdutorPart` e `SAFPart`.
- `AuthContext` exportado no mesmo arquivo de componente/provider, gerando warning de React Refresh.

Evidencias:

- `src/components/Parts/ClientePart/index.tsx`
- `src/components/Parts/ComunidadePart/index.tsx`
- `src/components/Parts/ProdutorPart/index.tsx`
- `src/components/Parts/SAFPart/index.tsx`
- `src/context/authContext.tsx`
- `eslint.config.js`

## Cobertura observavel

Nao ha cobertura automatizada observavel. A confianca atual vem de lint, type checking via build e validacao manual dos fluxos.

> Não confirmado: pode haver testes em outro repositorio ou pipeline externo, mas nao foram encontrados aqui.

## Como escrever novos testes alinhados ao projeto

Recomendacao:

- Introduzir primeiro um script `test` em `package.json` e dependencias adequadas.
- Priorizar testes de utils puros: `src/utils/certificadoSaf.ts`, `src/utils/funcoes.ts`, `src/utils/errors.ts`.
- Depois cobrir hooks/services com mocks de Axios.
- Para fluxos de UI, cobrir `Mapa`, `FormPlantio`, `SectionDetalhesCliente` e partes de cadastro com React Testing Library.

Recomendacao baseada em risco:

- `src/utils/certificadoSaf.ts` adapta respostas atuais e legadas; regressao ali afeta mapa publico.
- `src/components/Forms/FormPlantio/FormPlantio.tsx` concentra regras de certificado e conflitos.
- `src/services/api.service.ts` centraliza configuracao sensivel de API.

## Validacoes antes de concluir mudancas

- Sempre: `npm run lint`.
- Quando TypeScript/imports/rotas/build forem tocados: `npm run build`.
- Quando apenas Markdown/skills forem tocados: validar links/caminhos e, se disponivel, linter de Markdown. Nenhum linter de Markdown foi encontrado neste projeto.

Evidencias:

- `package.json`
- `eslint.config.js`
- `tsconfig*.json`
