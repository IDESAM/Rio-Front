# Risks and Open Questions

## Inconsistencias encontradas

- `README.md` e template padrao do Vite e nao descreve o produto.
- `src/services/api.service.ts` usa base URL hard-coded e chave de API client-side.
- `src/components/http/index.tsx` usa `process.env.REACT_APP_API_URL`, padrao nao alinhado a Vite, e nao foi encontrado em uso.
- `jszip` e `@xmldom/xmldom` sao importados diretamente, mas aparecem como dependencias transitivas no lockfile, nao diretas em `package.json`.
- `src/index.css` contem diretivas Tailwind antigas (`@tailwind base/components/utilities`) e tambem `@import "tailwindcss"`.
- `SomaDeDados` recebe area calculada em hectares, mas rotulo exibe `M²`.
- `README.md` nao documenta comandos reais do produto nem API local.

Evidencias:

- `README.md`
- `src/services/api.service.ts`
- `src/components/http/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`
- `src/components/ProcessaDados/index.tsx`
- `package.json`
- `package-lock.json`
- `src/index.css`
- `src/utils/certificadoSaf.ts`
- `src/components/SomaDeDados/SomaDeDados.tsx`

## Divida tecnica observada

- Nao ha testes automatizados.
- `npm run lint` passa com warnings de hooks/React Refresh.
- Existem componentes aparentemente nao usados.
- Ha mocks exportados em arquivos de interfaces.
- Alguns fluxos usam `alert`, `confirm`, `console.log` e `console.error` como observabilidade/feedback.
- Existem respostas hibridas/legadas de certificado tratadas em `src/utils/certificadoSaf.ts`.

Evidencias:

- `package.json`
- `eslint.config.js`
- `src/components/UploadExcel/UploadExcel.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`
- `src/interfaces/user.interface.ts`
- `src/interfaces/plantio.interface.ts`
- `src/interfaces/comunidade.interface.ts`
- `src/interfaces/proprietario.interface.ts`
- `src/utils/certificadoSaf.ts`

## Riscos

- Chave de API no bundle frontend pode ser extraida por qualquer usuario do navegador.
- Token em `localStorage` aumenta impacto de XSS.
- Ausencia de testes aumenta risco de regressao em mapa publico e fluxo de importacao.
- Dependencias transitivas importadas diretamente podem quebrar com mudancas de lock/dependencia.
- Contrato backend nao documentado formalmente aumenta risco ao alterar payloads.
- Logs de payload de certificado podem expor dados sensiveis no console.

Evidencias:

- `src/services/api.service.ts`
- `src/context/authContext.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/hooks/certificados/useCreateCertificado.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`
- `src/components/ProcessaDados/index.tsx`

## Documentacao possivelmente desatualizada

- `README.md` nao foi atualizado para o produto.
- Comentario de producao em `api.service.ts` nao prova ambiente atual.
- Comentarios em `src/utils/certificadoSaf.ts` indicam fallback temporario para API legada.

Evidencias:

- `README.md`
- `src/services/api.service.ts`
- `src/utils/certificadoSaf.ts`

## Decisoes arquiteturais inferidas

> Inferência: o padrao preferido de dados e `service -> hook -> page/component`, observado em clientes, SAFs, certificados, comunidades, proprietarios e plantios. Nao foi encontrada uma decisao arquitetural explicita.

> Inferência: certificados passaram a ser o agregado principal do fluxo de importacao, enquanto `PlantioService` permanece para fluxo paralelo/legado. Nao foi encontrada uma decisao arquitetural explicita.

## Perguntas que exigem confirmacao humana

1. Qual e o contrato oficial da API backend e onde ele deve ser versionado?
2. A chave `x-api-key` deve continuar no frontend ou migrar para variavel/servidor seguro?
3. `src/components/http/index.tsx` ainda deve existir?
4. `UploadExcel`, `ProcessarKML`, `KMZUploader` e forms CRUD genericos sao prototipos, legado ou funcionalidades futuras?
5. O mapa deve exibir area em hectares ou metros quadrados no card de totais?
6. Qual ferramenta de testes deve ser adotada?
7. Existe pipeline CI/CD fora deste repositorio?
