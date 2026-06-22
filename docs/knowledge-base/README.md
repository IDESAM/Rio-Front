# Knowledge Base - Mapa de Plantio Frontend

## Objetivo

Esta base documenta o estado observado do frontend em React/Vite para que desenvolvedores e agentes de IA entendam o sistema, localizem modulos, executem validacoes e facam mudancas compativeis com a arquitetura atual.

## Publico-alvo

- Desenvolvedores que vao manter o frontend.
- Agentes de IA que precisam alterar codigo sem reabrir todo o repositorio.
- Revisores que precisam entender os fluxos de mapa, certificados e cadastro.

## Como navegar

1. Leia [project-overview.md](project-overview.md) para o escopo.
2. Leia [architecture.md](architecture.md) para os fluxos e limites.
3. Use [repository-map.md](repository-map.md) para localizar arquivos.
4. Consulte documentos especificos conforme a tarefa.

## Fontes utilizadas

- `README.md`
- `package.json`, `package-lock.json`
- `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`
- `src/Routes/index.tsx`
- `src/context/authContext.tsx`, `src/context/routes.tsx`
- `src/services/*.ts`
- `src/hooks/**`
- `src/pages/**`
- `src/components/**`
- `src/interfaces/**`
- `src/utils/**`

## Ultima analise

- Data: 2026-06-22
- Escopo: frontend em `C:\Users\MATEUS\Desktop\Work\MapaDePlantio\front`

## Limitacoes conhecidas

> Não confirmado: o contrato completo do backend nao esta neste repositorio. Os endpoints foram inferidos a partir dos services do frontend.

> Não confirmado: ambientes de deploy, variaveis de producao e pipeline CI/CD nao foram encontrados em arquivos do repositorio.

> Não confirmado: nao foram encontrados testes automatizados nem script `test`.

## Documentos

- [project-overview.md](project-overview.md)
- [architecture.md](architecture.md)
- [repository-map.md](repository-map.md)
- [domain-and-business-rules.md](domain-and-business-rules.md)
- [development-workflow.md](development-workflow.md)
- [testing-strategy.md](testing-strategy.md)
- [configuration-and-environments.md](configuration-and-environments.md)
- [integrations.md](integrations.md)
- [operations-and-observability.md](operations-and-observability.md)
- [security.md](security.md)
- [glossary.md](glossary.md)
- [risks-and-open-questions.md](risks-and-open-questions.md)
