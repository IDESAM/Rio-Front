# Project Overview

## Problema resolvido

O frontend apresenta um mapa publico de SAFs e certificados de compensacao, permite filtrar por codigo de certificado ou cliente, e fornece telas privadas para cadastrar/consultar dados usados nesses certificados.

Evidencias:

- `src/pages/Mapa.tsx`
- `src/components/MapaSAFs/MapaSAFs.tsx`
- `src/components/SectionDetalhesCliente/SectionDetalhesCliente.tsx`
- `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`

## Publico ou consumidor

Fatos observados:

- A rota publica `/` atende usuarios que consultam dados por certificado ou cliente.
- A area privada atende usuarios autenticados que acessam cadastro de plantios, clientes, SAFs, comunidades, proprietarios e plantios.

Evidencias:

- `src/Routes/index.tsx`
- `src/pages/Mapa.tsx`
- `src/pages/Home/index.tsx`
- `src/context/routes.tsx`

> Inferência: o publico externo inclui clientes/interessados em certificados de compensacao, pois a tela publica solicita o codigo informado no certificado. Nao foi encontrada uma decisao arquitetural explicita.

## Funcionalidades observadas

- Login via API e armazenamento do usuario no `localStorage`.
- Mapa Leaflet com marcadores de SAFs, imagens por ano e totais agregados.
- Consulta publica por codigo de certificado ou nome de cliente.
- Geracao de QR Code para URL informada.
- Upload de planilha Excel para transformar linhas em certificados a confirmar.
- Criacao/verificacao de clientes, SAFs, comunidades, proprietarios e certificados durante o fluxo de importacao.
- Listagem/edicao de clientes, SAFs e plantios.
- Gerenciamento de imagens em SAFs e plantios.
- Componentes auxiliares para KML/KMZ existem, mas nao foram encontrados ligados a rotas atuais.

Evidencias:

- `src/pages/Login/index.tsx`
- `src/context/authContext.tsx`
- `src/pages/Mapa.tsx`
- `src/pages/QrCodePage.tsx`
- `src/components/ExcelUploader/index.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/pages/Clientes.tsx`
- `src/pages/SAFs.tsx`
- `src/pages/Plantios.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`

## Stack

- React 18, React DOM, TypeScript, Vite.
- React Router DOM v7.
- Axios para API REST.
- Leaflet e React Leaflet para mapa.
- Tailwind via `@tailwindcss/vite`, CSS Modules SCSS e estilos inline pontuais.
- `xlsx` e `exceljs` para planilhas.
- `@mapbox/togeojson`, `xml2js` e dependencias transitivas para KML/KMZ.
- `qrcode.react` para QR Code.
- `react-hook-form`, `zod` e `@hookform/resolvers` em formularios especificos.
- Swiper para carrosseis de imagens.

Evidencias:

- `package.json`
- `vite.config.ts`
- `src/index.css`
- `src/components/MapaSAFs/MapaSAFs.tsx`
- `src/components/ExcelUploader/index.tsx`
- `src/components/UploadExcel/UploadExcel.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/pages/QrCodePage.tsx`
- `src/components/SectionDetalhesCliente/SectionDetalhesCliente.tsx`

## Contexto de execucao

O projeto e uma SPA Vite. O ponto de entrada renderiza `App`, que renderiza `Rotas`, e a arvore de rotas fica dentro de `AuthProvider`.

Evidencias:

- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/Routes/index.tsx`

## Estado aparente do projeto

Fatos observados:

- `README.md` ainda e o template padrao do Vite e nao descreve o produto.
- Existem scripts `dev`, `build`, `lint` e `preview`.
- Nao ha script `test`.
- Nao foram encontrados arquivos de teste.
- `npm run lint` concluiu com exit 0, mas reportou 9 warnings ja existentes.
- Ha componentes nao referenciados por rotas ou imports atuais.

Evidencias:

- `README.md`
- `package.json`
- `eslint.config.js`
- `src/components/UploadExcel/UploadExcel.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`

## Escopo confirmado

- Frontend web.
- Consumo de API REST.
- Autenticacao apenas no cliente, com protecao de rotas por presenca de usuario no contexto.
- Dominio de certificados, SAFs, clientes, comunidades, proprietarios e plantios.

## Escopo nao confirmado

> Não confirmado: implementacao backend, persistencia real, regras de autorizacao por permissao, deploy de producao e contratos formais de API.
