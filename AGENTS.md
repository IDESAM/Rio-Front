# Project instructions

## Project overview

This repository is the React + TypeScript + Vite frontend for "Mapa de Plantio". It exposes a public map/certificate experience and private screens for registering and managing clients, SAFs, communities, proprietors, plantings, and certificates.

For durable context, start with [docs/knowledge-base/README.md](docs/knowledge-base/README.md).

## Repository map

- `src/main.tsx`, `src/App.tsx`, `src/Routes/index.tsx`: application entrypoint and route tree.
- `src/pages/`: route-level screens.
- `src/components/`: reusable UI and workflow components.
- `src/services/`: Axios REST clients for backend resources.
- `src/hooks/`: stateful hooks that wrap services and expose loading/error state.
- `src/interfaces/`: TypeScript shapes used by UI, hooks, and services.
- `src/utils/`: normalization, certificate/SAF mapping, Leaflet setup, and error helpers.
- `src/assets/`, `public/`: static assets.
- `dist/`, `node_modules/`, log files, and TypeScript build info are generated or local artifacts; do not edit them manually.

## Source-of-truth files

- Runtime scripts and dependencies: `package.json`, `package-lock.json`.
- Build/lint/compiler config: `vite.config.ts`, `eslint.config.js`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
- Routes and access boundaries: `src/Routes/index.tsx`, `src/context/authContext.tsx`, `src/context/routes.tsx`.
- Backend endpoints and payload shapes: `src/services/*.ts`, `src/interfaces/*.ts`.
- Main registration workflow: `src/pages/RegistrarPlantios/RegistrarPlantiosScreen.tsx`, `src/components/Forms/FormPlantio/FormPlantio.tsx`.
- Public map/certificate workflow: `src/pages/Mapa.tsx`, `src/utils/certificadoSaf.ts`.

## Setup and execution

Run commands from the repository root: `C:\Users\MATEUS\Desktop\Work\MapaDePlantio\front`.

- Install dependencies: `npm install`.
- Start local dev server: `npm run dev`.
- Preview production build: `npm run preview`.

If `npm` is not on PATH in the current shell, use the installed Windows command path, for example `& 'C:\Program Files\nodejs\npm.cmd' run lint`.

## Build, lint and test commands

- Lint: `npm run lint`.
- Build: `npm run build`.
- Tests: no `test` script or test files were found in this repository.

Before finishing code changes, run `npm run lint` at minimum. Run `npm run build` when TypeScript, Vite config, imports, routes, or production assets are touched. Document any skipped validation and why.

## Architecture boundaries

- Keep backend communication behind `src/services/`; UI components should not create ad hoc Axios clients.
- Keep route protection in `src/context/routes.tsx` and authentication state in `src/context/authContext.tsx`.
- Prefer the existing `service -> hook -> page/component` pattern for data access and mutations.
- Preserve public routes (`/`, `/QRCode`, `/login`) and private routes wrapped by `PrivateRoute` unless the task explicitly changes navigation.
- Treat `src/utils/certificadoSaf.ts` as the adapter for current and legacy certificate/SAF response shapes.

## Engineering conventions

- Use TypeScript and React function components.
- Use existing interfaces in `src/interfaces/` before adding new shapes.
- Reuse `getErrorMessage`, `getErrorStatus`, and `toError` from `src/utils/errors.ts`.
- Normalize domain names/codes with helpers in `src/utils/funcoes.ts` and `src/utils/certificadoSaf.ts`.
- Keep styles consistent with the current mix of Tailwind utility classes, CSS Modules SCSS, and the few existing inline-style screens.
- Do not add broad abstractions unless they match an existing repeated pattern.

## Testing expectations

There is no automated test harness configured. For behavior changes, add focused tests only after introducing an appropriate test tool and script deliberately. Until then, validate with `npm run lint`, `npm run build` when relevant, and manual workflow notes.

## Security and data-handling rules

- Do not copy real secrets into documentation, tests, or commits.
- `src/services/api.service.ts` currently contains a client-side API key and a hard-coded local API base URL; do not duplicate the key value.
- Authentication state is stored in `localStorage` under `user`; avoid adding more sensitive data to browser storage.
- Do not log full payloads containing sensitive customer or certificate data unless the task explicitly addresses observability.

## Documentation requirements

- Update the Knowledge Base when changing architecture, routes, service contracts, domain rules, configuration, or validation workflow.
- Mark unverified backend behavior as `Não confirmado`.
- Use relative links and cite repository paths as evidence for important claims.

## Definition of done

- The requested change is implemented or the documentation-only task is complete.
- Existing architecture boundaries were respected.
- Relevant docs and skills were updated when durable knowledge changed.
- `npm run lint` was run, or a concrete reason for skipping it is recorded.
- Generated artifacts and dependency folders were not edited manually.

## Forbidden or discouraged changes

- Do not modify `node_modules/`, `dist/`, generated build info, or log files manually.
- Do not replace the service/hook/page flow with direct API calls in screens.
- Do not treat the Vite template README as authoritative project documentation.
- Do not expose the existing API key value in new docs or examples.
- Do not add product functionality or refactor production code during documentation-only tasks.
