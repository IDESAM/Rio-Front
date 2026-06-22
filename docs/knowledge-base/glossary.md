# Glossary

| Termo | Significado observado | Evidencias |
| --- | --- | --- |
| SAF | Sistema Agroflorestal/area georreferenciada com identificacao, latitude, longitude e imagens. | `src/interfaces/SAF.interface.ts`, `src/components/MapaSAFs/MapaSAFs.tsx` |
| Certificado | Registro com codigo, ano, cliente e distribuicoes por SAF para compensacao. | `src/interfaces/certificado.interface.ts`, `src/services/certificado.service.ts` |
| CertificadoSaf | Distribuicao de um certificado vinculada a uma SAF, comunidade, proprietario e totais. | `src/interfaces/certificado.interface.ts`, `src/utils/certificadoSaf.ts` |
| Cliente | Entidade consultada no mapa e vinculada a certificados. | `src/interfaces/cliente.interface.ts`, `src/components/SectionClientes/SectionClientes.tsx` |
| Comunidade | Local/comunidade associada ao certificado/SAF. | `src/interfaces/comunidade.interface.ts`, `src/components/Parts/ComunidadePart/index.tsx` |
| Proprietario | Proprietario ou responsavel vinculado a plantio/certificado/SAF. | `src/interfaces/proprietario.interface.ts`, `src/components/Parts/ProdutorPart/index.tsx` |
| Plantio | Entidade de cadastro com cliente, SAF, comunidade, proprietario, ano, carbono, arvores e area. | `src/interfaces/plantio.interface.ts`, `src/services/PlantioService.ts` |
| tCO2 / tCO2Compensadas | Toneladas de CO2 compensadas. | `src/interfaces/certificado.interface.ts`, `src/components/SomaDeDados/SomaDeDados.tsx` |
| AreaM2 | Area em metros quadrados; em totais do mapa e convertida para hectares. | `src/interfaces/certificado.interface.ts`, `src/utils/certificadoSaf.ts` |
| Codigo do certificado | Codigo usado para busca publica e verificacao de existencia. | `src/pages/Mapa.tsx`, `src/services/certificado.service.ts` |
| Imagem da SAF | URL de imagem com ano opcional; pode chegar tambem como string em formato legado. | `src/interfaces/SAF.interface.ts`, `src/utils/certificadoSaf.ts` |
| FormPlantio | Fluxo de confirmacao/cadastro de certificado derivado de planilha. | `src/components/Forms/FormPlantio/FormPlantio.tsx` |
| PrivateRoute | Guarda de rota que redireciona usuario nao autenticado para `/`. | `src/context/routes.tsx` |
