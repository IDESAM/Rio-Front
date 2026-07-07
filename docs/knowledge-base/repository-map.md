# Repository Map

| Caminho | Responsabilidade | Tipo de conteudo | Principais dependencias | Regras especiais | Entradas importantes |
| --- | --- | --- | --- | --- | --- |
| `src/main.tsx` | Montar React no DOM | Entrypoint | `react-dom/client`, `App` | Deve continuar apontando para `#root` em `index.html` | `src/App.tsx` |
| `src/App.tsx` | Delegar para rotas | Componente raiz | `src/Routes` | Mantem a aplicacao fina | `src/Routes/index.tsx` |
| `src/Routes/` | Declarar rotas publicas e privadas | Navegacao | `react-router-dom`, context auth, pages | Rotas privadas ficam sob `PrivateRoute` | `src/Routes/index.tsx` |
| `src/context/` | Estado de auth e guardas de rota | Context/route guard | `localStorage`, `Navigate`, `Outlet` | Usuario em `localStorage` e suficiente para liberar rota privada | `authContext.tsx`, `routes.tsx` |
| `src/pages/` | Telas de rota | Pages React | Hooks, components, services | Nao concentrar contrato de API aqui | `Mapa.tsx`, `RegistrarPlantios/RegistrarPlantiosScreen.tsx`, `Login/index.tsx`, `Home/index.tsx` |
| `src/components/` | UI reutilizavel e fluxos compostos | Components | Hooks, interfaces, utils, Leaflet, Swiper, forms | Alguns componentes existem sem uso atual; confirmar imports antes de alterar | `Forms/FormPlantio/FormPlantio.tsx`, `MapaSAFs/MapaSAFs.tsx`, `ExcelUploader/index.tsx` |
| `src/components/Parts/` | Subfluxos do cadastro de certificado | Components de workflow | Hooks de cliente/SAF/comunidade/proprietario | Informam IDs existentes/criados ao `FormPlantio` | `ClientePart`, `SAFPart`, `ComunidadePart`, `ProdutorPart` |
| `src/services/` | Clientes REST por recurso | API clients | `axios`, `api.service.ts`, interfaces | Manter endpoints centralizados aqui | `api.service.ts`, `certificado.service.ts`, `ClienteService.ts`, `SafService.ts` |
| `src/hooks/` | Estado async e operacoes de dominio | React hooks | Services, utils de erro | Padrao de retorno inclui dados, loading, erro e refetch/reset quando necessario | `useCertificados.ts`, `useSafs.ts`, `useClientes.ts` |
| `src/interfaces/` | Contratos TypeScript do frontend | Types/interfaces | Nenhuma dependencia pesada | Atualizar junto de services e adapters | `certificado.interface.ts`, `SAF.interface.ts`, `plantioBack.interface.ts` |
| `src/utils/` | Normalizacao, adaptadores e helpers | Funcoes utilitarias | Interfaces, Leaflet | `certificadoSaf.ts` adapta respostas atuais/legadas | `certificadoSaf.ts`, `funcoes.ts`, `errors.ts`, `leafletIcon.ts` |
| `src/styles/` | Estilos de pagina | SCSS Module | Sass | Usado pelo mapa | `Mapa.module.scss` |
| `src/assets/` | Imagens estaticas | Assets | Vite asset pipeline | Nao documentar binarios como codigo | `src/assets/img/*` |
| `public/` | Assets publicos | Static files | Vite | Mantido como asset publico | `public/vite.svg` |
| `docs/knowledge-base/` | Documentacao duravel do projeto | Markdown | Codigo e configs do repo | Atualizar quando arquitetura/regras mudarem | `README.md` |
| `.agents/skills/` | Skills locais para Codex | Markdown procedural | AGENTS e Knowledge Base | Uma pasta por skill em kebab-case | `project-onboarding/SKILL.md` |

## Arquivos de configuracao

| Caminho | Funcao | Observacoes |
| --- | --- | --- |
| `package.json` | Scripts e dependencias | Sem script `test`; scripts atuais: `dev`, `build`, `lint`, `preview`. |
| `package-lock.json` | Lockfile npm | Confirma dependencias transitivas como `jszip` e `@xmldom/xmldom`. |
| `vite.config.ts` | Config Vite | Usa React plugin, Tailwind plugin e `assetsInclude` para PNG. |
| `eslint.config.js` | Config ESLint flat | Ignora `dist`; aplica regras JS, TypeScript, React Hooks e React Refresh. |
| `tsconfig.json` | Config TypeScript raiz | Inclui `src` e `src/types`; `strict` e `noEmit`. |
| `tsconfig.app.json` | Config app | Usada para app com bundler mode; `strict`, `noUnused*`, `noUncheckedSideEffectImports`. |
| `tsconfig.node.json` | Config Node/Vite | Inclui `src/**/*`; tambem usa bundler mode. |
| `.gitignore` | Ignorados | Ignora logs, `node_modules`, `dist`, `dist-ssr`, `*.local`, editores. |

Evidencias:

- `package.json`
- `package-lock.json`
- `vite.config.ts`
- `eslint.config.js`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `.gitignore`
