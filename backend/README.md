# AEVUM Backend

Backend API du MVP AEVUM (passeport digital horloger), construit avec NestJS, Prisma et PostgreSQL.

## Vue d'ensemble

Le backend orchestre aujourd'hui deux zones fonctionnelles:

- `asset`: endpoints CRUD scaffoldes (placeholder, non relies a la base).
- `session`: creation d'une session QR courte avec nonce signe ECDSA et expiration a 30 secondes.

Le coeur metier actif est la creation de session (`POST /session`), avec verification de l'existence d'un `Asset` avant emission.

## Stack technique

- Node.js + TypeScript
- NestJS 11
- Prisma 7 + `@prisma/adapter-pg`
- PostgreSQL
- Crypto natif Node (`crypto`) pour ECDSA

## Architecture rapide

- Entree module: `src/app.module.ts`
- Flux session: `src/session/session.controller.ts` -> `src/session/session.service.ts`
- Signature ECDSA: `src/crypto/crypto.service.ts`
- Acces DB: `prisma/prisma.service.ts` + `prisma/schema.prisma`

Modeles Prisma disponibles: `Asset`, `Session`, `Event`, `Transfer`.

## Prerequis

- Node.js 20+
- PostgreSQL accessible localement ou distant
- Variables d'environnement configurees

## Installation

```bash
cd backend
npm install
```

## Variables d'environnement

Le projet lit les variables via `@nestjs/config` et `dotenv`.

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DBNAME
ECDSA_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
ECDSA_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----..."
PORT=3001
```

Notes:

- `ECDSA_PRIVATE_KEY` et `ECDSA_PUBLIC_KEY` sont obligatoires au demarrage (`src/crypto/crypto.service.ts`).
- `PORT` est optionnel, fallback `3000` (`src/main.ts`).
- Si le frontend tourne en local sur `3000`, definir `PORT=3001` pour eviter le conflit.

## Lancer le projet

```bash
cd backend
npm run start:dev
```

Build et execution production:

```bash
cd backend
npm run build
npm run start:prod
```

## Scripts utiles

```bash
cd backend
npm run lint
npm run test
npm run test:e2e
npm run test:cov
```

## Endpoints actuellement exposes

- `POST /session` cree une session de verification (`assetId` requis)
- `POST /asset`, `GET /asset`, `GET /asset/:id`, `PATCH /asset/:id`, `DELETE /asset/:id` (service placeholder)

Exemples de requetes manuelles: `test.http`.

## Etat actuel du scope MVP

- Present: generation nonce + signature ECDSA + expiration 30s en session.
- Partiel: domaine Prisma complet (`Event`, `Transfer`) mais routes/services non implementes.
- Manquant: endpoint de verification session anti-replay, integration frontend avec l'API, parcours certificat complet.

## Reperes pour contribuer

- Commencer par `src/session/session.service.ts` pour le flux principal.
- Appliquer les changements de schema dans `prisma/schema.prisma` avant adaptation service/controller.
- Garder les controllers fins et la logique dans les services.
