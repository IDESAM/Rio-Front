# Architecture

## Estilo arquitetural observado

O projeto segue uma SPA React/Vite com separacao pragmatica em rotas, paginas, componentes, hooks, services, interfaces e utils.

Evidencias:

- `src/main.tsx`
- `src/App.tsx`
- `src/Routes/index.tsx`
- `src/pages/`
- `src/components/`
- `src/hooks/`
- `src/services/`
- `src/interfaces/`
- `src/utils/`

> Inferência: a arquitetura preferida para acesso a dados e `service -> hook -> page/component`, porque os services centralizam endpoints e os hooks encapsulam loading/error/refetch. Nao foi encontrada uma decisao arquitetural explicita.

## Componentes principais

- Entrada: `src/main.tsx` monta React em `#root`.
- Aplicacao: `src/App.tsx` delega para `src/Routes/index.tsx`.
- Rotas: `src/Routes/index.tsx` declara rotas publicas e privadas.
- Auth: `src/context/authContext.tsx` guarda usuario em estado e `localStorage`; `src/context/routes.tsx` protege rotas privadas.
- API: `src/services/api.service.ts` cria cliente Axios base; services de dominio usam esse cliente.
- Estado de dados: hooks em `src/hooks/**` chamam services e expõem loading/error.
- Dominio: interfaces em `src/interfaces/**` e adaptadores em `src/utils/certificadoSaf.ts`.
- UI: paginas em `src/pages/**` compoem componentes de `src/components/**`.

Evidencias:

- `src/context/authContext.tsx`
- `src/context/routes.tsx`
- `src/services/api.service.ts`
- `src/services/ClienteService.ts`
- `src/hooks/clientes/useClientes.ts`
- `src/pages/Clientes.tsx`

## Rotas e limites de acesso

Rotas publicas:

- `/`: mapa publico.
- `/QRCode`: gerador de QR Code.
- `/login`: login.

Rotas privadas sob `PrivateRoute`:

- `/home`
- `/registrarPlantio`
- `/ClientesScreen`
- `/ComunidadesScreen`
- `/ProprietariosScreen`
- `/SAFsScreen`
- `/Plantios`

Evidencias:

- `src/Routes/index.tsx`
- `src/context/routes.tsx`

## Fluxo principal: mapa publico

1. `Mapa` carrega certificados via `useCertificados` e clientes via `useClientes`.
2. Certificados sao enriquecidos com dados atuais de cliente, incluindo `imagem`, e depois filtrados por codigo ou cliente.
3. `extrairSafsDoCertificado` aceita formatos atuais (`safs`, `certificadoSafs`) e formato legado (`saf` direto).
4. `certificadoSafParaSafMapa` converte distribuicoes para marcadores de mapa, ignorando coordenadas ausentes ou zeradas.
5. `MapaSAFs` renderiza Leaflet/OpenStreetMap e dispara callback ao clicar em SAF.
6. `InfoSafMapa` exibe imagens agrupadas por ano e resumo da SAF selecionada.

Evidencias:

- `src/pages/Mapa.tsx`
- `src/hooks/certificados/useCertificados.ts`
- `src/hooks/clientes/useClientes.ts`
- `src/utils/certificadoSaf.ts`
- `src/components/MapaSAFs/MapaSAFs.tsx`
- `src/components/InfoSafMapa/InfoSafMapa.tsx`

## Fluxo principal: importacao/cadastro de certificados

1. `ExcelUploader` le a primeira planilha e monta objetos conforme cabecalhos.
2. `RegistrarPlantioScreen` converte cada linha `IPlantioCompleto` em `ICertificado`.
3. `FormPlantio` normaliza codigo, cliente, comunidade, proprietario e SAF.
4. Partes do formulario verificam/criam cliente, SAF, comunidade e proprietario.
5. Quando todos os IDs existem, `FormPlantio` verifica se o par codigo + SAF ja existe.
6. Se o certificado com codigo ja existe, a SAF e anexada se cliente/ano nao conflitarem.
7. Caso contrario, um novo certificado e criado.

Evidencias:

- `src/components/ExcelUploader/index.tsx`
- `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/components/Parts/ClientePart/index.tsx`
- `src/components/Parts/SAFPart/index.tsx`
- `src/components/Parts/ComunidadePart/index.tsx`
- `src/components/Parts/ProdutorPart/index.tsx`
- `src/services/certificado.service.ts`

## Mermaid

Diagrama derivado dos arquivos citados acima:

```mermaid
flowchart TD
  A["src/main.tsx"] --> B["src/App.tsx"]
  B --> C["src/Routes/index.tsx"]
  C --> D["Public: /, /QRCode, /login"]
  C --> E["PrivateRoute"]
  E --> F["Private pages"]
  F --> G["Hooks in src/hooks"]
  D --> G
  G --> H["Services in src/services"]
  H --> I["Axios client in api.service.ts"]
  I --> J["Backend REST API"]
```

Evidencias do diagrama:

- `src/main.tsx`
- `src/App.tsx`
- `src/Routes/index.tsx`
- `src/context/routes.tsx`
- `src/hooks/**`
- `src/services/api.service.ts`

## Dependencias entre modulos

- Pages importam componentes e hooks.
- Hooks importam services e interfaces.
- Services importam `api.service.ts`, interfaces e helpers de erro.
- Utils nao devem depender de paginas.
- Components de workflow podem usar hooks diretamente quando controlam cadastro/verificacao.

Evidencias:

- `src/pages/Mapa.tsx`
- `src/pages/SAFs.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/hooks/certificados/useCertificados.ts`
- `src/services/certificado.service.ts`

## Pontos de extensao

- Novo recurso REST: adicionar interface em `src/interfaces/`, service em `src/services/`, hook em `src/hooks/` e integrar em pagina/componente.
- Nova rota privada: declarar em `src/Routes/index.tsx` dentro de `PrivateRoute` e adicionar navegacao em `src/pages/Home/index.tsx`, se aplicavel.
- Novo dado de certificado/SAF: avaliar `src/interfaces/certificado.interface.ts` e `src/utils/certificadoSaf.ts`.
- Novo fluxo de importacao: preservar a separacao entre parser (`ExcelUploader`) e confirmacao/persistencia (`FormPlantio`).

## Limites arquiteturais

- Nao criar chamadas diretas de Axios em paginas se o recurso ja possui ou deveria possuir service.
- Nao duplicar normalizacao de nomes/codigos fora dos utils existentes.
- Nao misturar contrato legado e atual de certificados em componentes; usar `src/utils/certificadoSaf.ts`.
- Nao tratar componentes nao referenciados como fluxo principal sem verificar imports/rotas.
