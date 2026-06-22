# Security

## Autenticacao

Login:

- Envia email/senha para `/usuarios/login`.
- Espera token JWT na resposta.
- Decodifica o payload no browser com `atob`.
- Armazena usuario/token no `AuthContext` e em `localStorage`.

Evidencias:

- `src/services/User.service.ts`
- `src/pages/Login/index.tsx`
- `src/context/authContext.tsx`
- `src/interfaces/user.interface.ts`

## Autorizacao

Rotas privadas sao protegidas apenas pela existencia de `user` no contexto.

Evidencias:

- `src/context/routes.tsx`
- `src/Routes/index.tsx`

> Não confirmado: nao ha validacao no frontend para permissoes (`permissoes`) alem de armazenar o campo no usuario.

## Dados sensiveis e segredos

Risco observado: `src/services/api.service.ts` contem um header `x-api-key` com valor real hard-coded no bundle do frontend.

Regra para manutencao:

- Nao copiar esse valor para docs, issues, logs ou testes.
- Tratar a chave como potencialmente exposta, pois codigo frontend e distribuido ao navegador.

Evidencias:

- `src/services/api.service.ts`

## Armazenamento no browser

O usuario completo, incluindo token, e salvo em `localStorage` sob a chave `user`.

Evidencias:

- `src/context/authContext.tsx`

Risco: `localStorage` e acessivel por JavaScript no navegador. Um XSS poderia acessar o token.

## Validacao de entrada

Validacoes observadas:

- Login exige usuario e senha preenchidos.
- QR Code valida URL com `new URL()`.
- Form de cliente usa `zod` para nome minimo de 2 caracteres.
- Form de SAF valida latitude/longitude e aceita virgula/ponto.
- Form de certificado rejeita decimais negativos ou invalidos para tCO2/area.
- KML verifica arquivo vazio, erro de parse e ausencia de geometria.

Evidencias:

- `src/pages/Login/index.tsx`
- `src/pages/QrCodePage.tsx`
- `src/components/FormAtualizaCliente/FormAtualizaCliente.tsx`
- `src/components/Forms/FormAtualizaSaf/FormAtualizaSaf.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/components/ProcessaDados/index.tsx`

## Superficies de ataque observadas

- Inputs de planilha Excel, KML e KMZ lidos no browser.
- URLs de imagens persistidas para SAFs/plantios.
- Popups Leaflet com conteudo de propriedades KML.
- Logs de payloads de certificado no console.
- Token em `localStorage`.

Evidencias:

- `src/components/ExcelUploader/index.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`
- `src/components/MapaKML/index.tsx`
- `src/pages/SAFs.tsx`
- `src/pages/Plantios.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/context/authContext.tsx`

## Gestao de segredos

> Não confirmado: nao ha processo documentado de secrets management. Nao foram encontrados `.env.example`, CI/CD ou documentacao de variaveis sensiveis.
