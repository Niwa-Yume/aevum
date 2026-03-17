# AGENTS.md

## Scope and Current State
- Monorepo with two apps: `backend/` (NestJS + Prisma + PostgreSQL) and `frontend/` (Next.js App Router).
- Backend contains active domain logic (`session`, `crypto`, `prisma`); `asset` is still scaffolded placeholder CRUD.
- Frontend is starter template only (`frontend/app/page.tsx`), no API integration yet.

## Architecture (Read This First)
- Entry wiring: `backend/src/app.module.ts` imports `AssetModule`, `SessionModule`, `CryptoModule`, `ConfigModule.forRoot({ isGlobal: true })`.
- Data access boundary: `backend/prisma/prisma.service.ts` extends `PrismaClient` with `PrismaPg` adapter and `DATABASE_URL`.
- Security boundary: `backend/src/crypto/crypto.service.ts` signs/verifies nonces using ECDSA keys from env (`ECDSA_PRIVATE_KEY`, `ECDSA_PUBLIC_KEY`).
- Main business flow is `POST /session`: `backend/src/session/session.controller.ts` -> `session.service.ts`.
- Session flow in `session.service.ts`: validate `Asset` exists -> generate nonce -> sign nonce -> set 30s expiry -> persist `Session` -> return `verifyUrl`.
- Persistence model is in `backend/prisma/schema.prisma` (`Asset`, `Session`, `Event`, `Transfer`, `EventType`).

## Developer Workflows
- Install per app: run package manager separately in `backend/` and `frontend/` (each has its own `package.json`).
- Backend dev server: `npm run start:dev` in `backend/`.
- Frontend dev server: `npm run dev` in `frontend/`.
- Backend tests: `npm run test`, `npm run test:e2e`, `npm run test:cov` in `backend/`.
- Useful manual API checks live in `backend/test.http` (asset/session requests).
- Prisma config is `backend/prisma.config.ts`; schema/migrations path are explicit (`prisma/schema.prisma`, `prisma/migrations`).

## Project-Specific Conventions
- Keep backend modules thin: controller delegates to service; service owns orchestration (see `session/*`).
- Reuse infra services via DI modules (`PrismaModule` is global; `CryptoModule` exports `CryptoService`).
- Environment is mandatory for crypto startup: missing ECDSA keys throws at service construction.
- Current verify URL is hardcoded (`http://localhost:3000/verify/:id`) in `session.service.ts`; preserve or centralize carefully.
- Existing tests are still Nest starter tests (`app.controller.spec.ts`, `test/app.e2e-spec.ts`); adjust when replacing starter routes.

## Integration Notes
- Backend currently listens on `process.env.PORT ?? 3000` (`backend/src/main.ts`), which conflicts with Next.js default 3000.
- `Session.assetId` must reference existing `Asset.id`; session creation throws `NotFoundException` if missing.
- Domain intent (watch lifecycle + ownership history) is encoded in Prisma models/comments; align new endpoints with `Event`/`Transfer` relationships.

## High-Value Starting Points for New Work
- For auth/QR work: read `backend/src/session/session.service.ts` + `backend/src/crypto/crypto.service.ts` first.
- For data model changes: update `backend/prisma/schema.prisma` first, then adapt services/controllers.
- For frontend-backend integration: design API calls around `POST /session` response shape (`sessionId`, `verifyUrl`, `expiresAt`).

