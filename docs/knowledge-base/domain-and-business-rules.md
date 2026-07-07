# Domain and Business Rules

## Entidades observadas

- Cliente: `id`, `nome`, `email`, `telefone`, `imagem`.
- SAF: `id`, `identificacao`, `latitude`, `longitude`, `imagens` com `url` e ano opcional.
- Comunidade: `id`, `nome`.
- Proprietario: `id`, `nome`, `telefone`, `email`.
- Plantio: cliente, SAF, comunidade, proprietario, ano de compensacao, tCO2, arvores, area e imagens.
- Certificado: codigo, ano, totais, cliente, distribuicoes por SAF, comunidade e proprietario.

Evidencias:

- `src/interfaces/cliente.interface.ts`
- `src/interfaces/SAF.interface.ts`
- `src/interfaces/comunidade.interface.ts`
- `src/interfaces/proprietario.interface.ts`
- `src/interfaces/plantio.interface.ts`
- `src/interfaces/plantioBack.interface.ts`
- `src/interfaces/certificado.interface.ts`

## Normalizacao

Regra observada: nomes/codigos de dominio sao normalizados removendo acentos, aplicando `trim()` e convertendo para maiusculas em fluxos de cadastro/verificacao.

Evidencias:

- `src/utils/funcoes.ts`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/hooks/Safs/useCriarSaf.ts`
- `src/hooks/comunidade/useCriarComunidade.ts`
- `src/hooks/proprietario/useCriarProprietario.ts`

Regra observada: nome de cliente para agrupamento no mapa remove texto entre parenteses, remove acentos/caracteres nao alfanumericos e usa maiusculas.

Evidencias:

- `src/utils/funcoes.ts`
- `src/pages/Mapa.tsx`
- `src/components/SectionClientes/SectionClientes.tsx`
- `src/components/SectionDetalhesCliente/SectionDetalhesCliente.tsx`

## Cadastro de cliente

- O fluxo busca clientes por nome.
- Cliente existente e reconhecido por comparacao exata case-insensitive do nome retornado pela API.
- Se nao houver cliente exato, a UI permite cadastrar cliente com `nome`.
- Clientes semelhantes podem ser exibidos, mas nao substituem o match exato.

Evidencias:

- `src/components/Parts/ClientePart/index.tsx`
- `src/hooks/clientes/useClientesPorNome.ts`
- `src/hooks/clientes/useCreateCliente.ts`
- `src/services/ClienteService.ts`

## Cadastro de SAF

- SAF e verificada por identificacao normalizada.
- Ao criar SAF, latitude e longitude da linha/certificado sao convertidas com `Number`.
- Imagens de SAF sao objetos `{ url, ano? }`.
- Ao adicionar imagem de SAF pela tela de SAFs, o ano deve ser inteiro.

Evidencias:

- `src/components/Parts/SAFPart/index.tsx`
- `src/hooks/Safs/useCriarSaf.ts`
- `src/services/SafService.ts`
- `src/pages/SAFs.tsx`
- `src/interfaces/SAF.interface.ts`

## Cadastro de comunidade e proprietario

- Comunidade e proprietario sao verificados por nome normalizado.
- Se nao existirem, a UI permite criar o registro.
- Proprietario e enviado ao backend com nome em maiusculas e `trim`.

Evidencias:

- `src/components/Parts/ComunidadePart/index.tsx`
- `src/components/Parts/ProdutorPart/index.tsx`
- `src/hooks/comunidade/useCriarComunidade.ts`
- `src/hooks/proprietario/useCriarProprietario.ts`
- `src/services/ComunidadeService.ts`
- `src/services/ProprietarioService.ts`

## Certificados e distribuicoes por SAF

- A existencia de certificado e verificada pelo par `codigo` + `saf`.
- Se o par ja existe, o fluxo considera a verificacao concluida e nao persiste novamente.
- Se o codigo ja existe, mas o par codigo + SAF nao existe, a SAF pode ser anexada ao certificado existente.
- Antes de anexar SAF a certificado existente, o frontend rejeita conflito de cliente ou ano.
- Se o codigo nao existe, o frontend cria um novo certificado com a primeira distribuicao de SAF.
- Decimais de tCO2 e area sao normalizados para string decimal com ate duas casas; valores negativos ou invalidos geram erro.

Evidencias:

- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/services/certificado.service.ts`
- `src/interfaces/certificado.interface.ts`
- `src/hooks/certificados/useCertificados.ts`

## Mapa e totais

- O mapa publico e montado a partir de certificados.
- Certificados podem conter distribuicoes em `safs`, `certificadoSafs` ou formato legado com `saf` direto.
- SAFs sem coordenada valida, ou com latitude/longitude zero, nao viram marcadores.
- Valores sentinela de ausencia de dado, como `SEM SAF`, `SEM COMUNIDADE`, `SEM PROPRIETARIO`, `SEM PRODUTOR` e `SEM RESPONSAVEL`, sao tratados como ausencia de relacao e nao devem remover o cliente da lista publica; `SEM SAF` nao gera marcador no mapa.
- Clientes da lista publica sao agrupados por nome normalizado vindo dos certificados e podem ser exibidos mesmo quando `cliente.id` nao vier na resposta.
- A imagem exibida para cliente no mapa deve priorizar o cadastro atual de `/clientes`, quando houver correspondencia por `id` ou nome normalizado, para refletir atualizacoes de logo feitas na tela de clientes.
- Totais somam arvores, tCO2 e area; area do certificado/SAF e convertida de m2 para hectares em `calcularTotaisCertificadoSafs`.
- Imagens podem chegar como string legada ou objeto com `url`; o adapter converte para array de imagens.

Evidencias:

- `src/pages/Mapa.tsx`
- `src/utils/certificadoSaf.ts`
- `src/components/SectionClientes/SectionClientes.tsx`
- `src/components/MapaSAFs/MapaSAFs.tsx`
- `src/components/SomaDeDados/SomaDeDados.tsx`
- `src/components/SectionDetalhesCliente/SectionDetalhesCliente.tsx`

## Plantios simples

- `PlantioService` ainda expõe CRUD de `/plantios`.
- Existe regra de duplicidade por cliente, SAF, comunidade, proprietario e ano em `verificarPlantioExistente`.
- Existe verificacao remota em `/plantios/verificar`.
- A tela `Plantios` lista, ordena por ano desc/SAF/cliente, exclui plantio e gerencia imagens.

Evidencias:

- `src/services/PlantioService.ts`
- `src/hooks/plantio/usecriaPlantio.ts`
- `src/utils/verificaPlantioExiste.ts`
- `src/pages/Plantios.tsx`

> Inferência: o fluxo novo de importacao parece ter migrado para certificados, enquanto `/plantios` permanece para listagem/gerenciamento legado ou paralelo. Nao foi encontrada uma decisao arquitetural explicita.

## Autorizacao

Regra observada: rotas privadas dependem somente da existencia de `user` no `AuthContext`. As permissoes do token sao armazenadas no usuario, mas nao foram encontradas regras de tela por permissao.

Evidencias:

- `src/context/authContext.tsx`
- `src/context/routes.tsx`
- `src/interfaces/user.interface.ts`

> Não confirmado: autorizacao real por perfil/permissao pode existir no backend, mas nao e comprovada neste frontend.
