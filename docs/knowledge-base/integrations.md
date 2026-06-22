# Integrations

## Backend REST API

O frontend consome uma API REST com Axios.

Recursos observados:

- `/usuarios/login`
- `/clientes`
- `/clientes/buscar`
- `/comunidades`
- `/comunidades/verificar/:nome`
- `/proprietarios`
- `/proprietarios/verificar/:nome`
- `/safs`
- `/safs/verificar/:identificacao`
- `/safs/:id/imagens`
- `/plantios`
- `/plantios/verificar`
- `/certificados`
- `/certificados/codigo/:codigo`
- `/certificados/existe`
- `/certificados/:id/safs`

Evidencias:

- `src/services/User.service.ts`
- `src/services/ClienteService.ts`
- `src/services/ComunidadeService.ts`
- `src/services/ProprietarioService.ts`
- `src/services/SafService.ts`
- `src/services/PlantioService.ts`
- `src/services/certificado.service.ts`
- `src/services/api.service.ts`

> Não confirmado: contratos formais, timeouts, retries, paginacao, versionamento e codigos de erro da API nao estao documentados neste frontend.

## Autenticacao com backend

Login envia email/senha para `/usuarios/login`, espera um token JWT, decodifica payload com `atob` e monta `IUser`.

Evidencias:

- `src/services/User.service.ts`
- `src/interfaces/user.interface.ts`
- `src/pages/Login/index.tsx`

> Não confirmado: expiracao, refresh token e revogacao nao aparecem no frontend.

## OpenStreetMap e Leaflet

O mapa usa Leaflet/React Leaflet com tiles do OpenStreetMap.

Evidencias:

- `src/components/MapaSAFs/MapaSAFs.tsx`
- `src/components/MapaKML/index.tsx`
- `src/utils/leafletIcon.ts`
- `package.json`

Tratamento observado:

- `MapaSAFs` usa centro/bounds fixos e marcadores para SAFs validas.
- `leafletIcon.ts` configura icone padrao para marcadores do Leaflet.

## Planilhas Excel

Existem dois componentes:

- `ExcelUploader`: usado no fluxo de registrar plantios/certificados; le primeira aba via `xlsx` e usa a primeira linha como cabecalho.
- `UploadExcel`: componente de preview com `exceljs`, nao encontrado em rotas/imports atuais.

Evidencias:

- `src/components/ExcelUploader/index.tsx`
- `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`
- `src/components/UploadExcel/UploadExcel.tsx`
- `package.json`

## KML/KMZ

Componentes auxiliares processam KML/KMZ:

- `ProcessarKML` usa `@xmldom/xmldom` e `@mapbox/togeojson`.
- `KMZUploader` usa `jszip` e `xml2js`.
- `MapaKML` renderiza GeoJSON em Leaflet.

Evidencias:

- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`
- `src/components/MapaKML/index.tsx`
- `package-lock.json`

Observacao: `jszip` e `@xmldom/xmldom` aparecem no lockfile como dependencias transitivas, mas nao como dependencias diretas no `package.json`.

## QR Code

A pagina `/QRCode` gera QR Code em canvas para uma URL validada com `new URL()` e permite baixar PNG.

Evidencias:

- `src/pages/QrCodePage.tsx`
- `package.json`

## Carrosseis de imagem

Swiper e usado para imagens de certificado/SAF no mapa publico e detalhes.

Evidencias:

- `src/components/InfoSafMapa/InfoSafMapa.tsx`
- `src/components/SectionDetalhesCliente/SectionDetalhesCliente.tsx`
- `package.json`

## Tratamento de falhas

Padroes observados:

- Services retornam dados ou relancam erros.
- Hooks convertem mensagens com `getErrorMessage`/`toError` em alguns fluxos.
- Algumas telas usam `alert`, `confirm`, `console.error` e mensagens inline.
- Nao ha retries/timeouts configurados no Axios principal.

Evidencias:

- `src/utils/errors.ts`
- `src/services/*.ts`
- `src/hooks/**`
- `src/pages/SAFs.tsx`
- `src/pages/Plantios.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
