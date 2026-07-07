# Operations and Observability

## Build e preview

Comandos operacionais existentes:

```powershell
npm run build
npm run preview
```

`build` executa `tsc -b && vite build`. `preview` executa `vite preview`.

Evidencias:

- `package.json`
- `vite.config.ts`

## Desenvolvimento local

```powershell
npm run dev
```

Evidencias:

- `package.json`

> Não confirmado: scripts de deploy, ambiente de hospedagem, URLs publicas reais e pipeline CI/CD nao foram encontrados.

## Health checks

Nao ha health check implementado no frontend.

> Não confirmado: health checks podem existir no backend ou infraestrutura externa.

## Logs

Logs observados no codigo:

- `console.error` para erros de cadastro, atualizacao e parse.
- `console.log` para payload/resposta de certificado em alguns fluxos.
- `alert` e `confirm` para feedback/confirmacao de UI.

Evidencias:

- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/hooks/certificados/useCreateCertificado.tsx`
- `src/pages/SAFs.tsx`
- `src/pages/Plantios.tsx`
- `src/components/ProcessaDados/index.tsx`
- `src/components/KMZUploader/KMZUploader.tsx`

Risco: logs de payload podem expor dados de cliente/certificado no navegador durante operacao.

## Metricas e tracing

Nao foram encontrados SDKs, exporters ou chamadas explicitas de metricas/tracing.

Evidencias:

- `package.json`
- busca por observabilidade no codigo.

## Tratamento de erros

Padrao reutilizavel:

- `getErrorMessage` le `response.data.message` ou `message`.
- `getErrorStatus` le status HTTP.
- `toError` normaliza erro desconhecido para `Error`.

Evidencias:

- `src/utils/errors.ts`
- `src/services/ClienteService.ts`
- `src/services/certificado.service.ts`
- `src/hooks/clientes/useClientes.ts`
- `src/hooks/certificados/useCertificados.ts`

## Troubleshooting

### `npm` nao reconhecido

Nesta shell, `npm run lint` falhou porque `npm` nao estava no PATH. Usar caminho completo funcionou:

```powershell
& 'C:\Program Files\nodejs\npm.cmd' run lint
```

### API nao responde

Verificar:

- base URL em `src/services/api.service.ts`;
- backend local em `http://localhost:3333/api`;
- header de API configurado no cliente.

Nao copiar a chave em logs/documentos.

### Mapa sem marcadores

Verificar:

- resposta de `/certificados`;
- formato `safs` ou `certificadoSafs`;
- coordenadas numericas nao zeradas;
- filtros de codigo/cliente.

Evidencias:

- `src/pages/Mapa.tsx`
- `src/utils/certificadoSaf.ts`
- `src/components/MapaSAFs/MapaSAFs.tsx`

### Importacao de planilha nao cria certificado

Verificar:

- cabecalhos esperados por `IPlantioCompleto`;
- normalizacao em `RegistrarPlantioScreen`;
- criacao/verificacao de cliente, SAF, comunidade e proprietario;
- erro exibido por `StatusDoPlantio`.

Evidencias:

- `src/components/ExcelUploader/index.tsx`
- `src/interfaces/plantioCompleto.interface.ts`
- `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/components/StatusDoPlantio/index.tsx`
