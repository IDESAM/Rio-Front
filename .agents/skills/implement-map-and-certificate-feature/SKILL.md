---
name: implement-map-and-certificate-feature
description: Use esta skill ao implementar ou corrigir funcionalidades do mapa publico, certificados, SAFs, imagens por ano, totais de compensacao, busca por codigo/cliente ou fluxo de importacao de planilha para certificado no frontend Mapa de Plantio. Nao use para CRUD simples que nao toca certificados/mapa.
---

# Objetivo

Alterar mapa/certificados seguindo os contratos e adapters existentes.

# Quando utilizar

Use para tarefas em `/`, `Mapa`, `InfoSafMapa`, `SectionDetalhesCliente`, `FormPlantio`, `ExcelUploader`, `certificado.service`, `useCertificados` ou `certificadoSaf.ts`.

# Quando nao utilizar

Nao use para telas privadas independentes como QR Code ou edicao simples de cliente, salvo se a mudanca afetar certificado.

# Contexto obrigatorio

- Leia `AGENTS.md`.
- Leia `docs/knowledge-base/architecture.md`.
- Leia `docs/knowledge-base/domain-and-business-rules.md`.
- Leia os arquivos diretamente envolvidos.

# Procedimento

1. Classifique a mudanca:
   - exibicao publica: `src/pages/Mapa.tsx`, `src/components/MapaSAFs/`, `src/components/InfoSafMapa/`, `src/components/SectionDetalhesCliente/`;
   - transformacao/adaptacao: `src/utils/certificadoSaf.ts`, `src/utils/funcoes.ts`;
   - API: `src/services/certificado.service.ts`, `src/hooks/certificados/`;
   - importacao/cadastro: `src/components/ExcelUploader/`, `src/pages/RegistrarPlantios/`, `src/components/Forms/FormPlantio/`.
2. Preserve suporte aos formatos `safs`, `certificadoSafs` e fallback legado quando mexer em certificados.
3. Nao duplique normalizacao de codigo/cliente; use helpers existentes.
4. Nao exponha o valor da chave de API de `api.service.ts`.
5. Se alterar payload de certificado, atualize interfaces e services juntos.
6. Se alterar regra de dominio, registre evidencia na Knowledge Base.

# Validacao

- Rode `npm run lint`.
- Rode `npm run build` se tocar tipos, imports ou Vite.
- Verifique manualmente o fluxo afetado:
  - mapa carrega sem quebrar;
  - filtro por codigo/cliente continua coerente;
  - imagens por ano continuam agrupadas;
  - importacao respeita conflitos de cliente/ano/codigo.

# Criterios de conclusao

- Contratos TypeScript, services e hooks estao consistentes.
- Regras de duplicidade/conflito foram preservadas ou documentadas.
- Docs foram atualizadas quando comportamento duravel mudou.

# Referencias

- `src/pages/Mapa.tsx`
- `src/utils/certificadoSaf.ts`
- `src/services/certificado.service.ts`
- `src/hooks/certificados/useCertificados.ts`
- `src/components/Forms/FormPlantio/FormPlantio.tsx`
- `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`
- `docs/knowledge-base/domain-and-business-rules.md`
