# AEVUM

AEVUM est un monorepo full-stack pour un MVP de passeport digital horloger.

Le dépôt contient deux applications distinctes:

- `backend/`: API NestJS avec Prisma, PostgreSQL et signature ECDSA côté serveur
- `frontend/`: interface Next.js App Router destinée à consommer l’API et exposer les parcours utilisateur

## Vue d’ensemble

Le cœur métier actuellement implémenté se situe côté backend autour de la création de sessions de vérification courtes:

- validation de l’existence d’un `Asset`
- génération d’un nonce aléatoire
- signature ECDSA du nonce
- expiration à 30 secondes
- persistance d’une `Session` en base
- retour d’une `verifyUrl`

Le frontend est encore au stade starter et n’est pas encore connecté à l’API.

## Structure du repo

```text
.
├── backend/   # API NestJS + Prisma + PostgreSQL
├── frontend/  # App Next.js 16 + React 19
├── docs/      # Roadmap, backlog et checks d’audit
└── AGENTS.md  # Conventions de travail pour agents IA
```

## Architecture rapide

### Backend

Entrées et modules principaux:

- `backend/src/app.module.ts`
- `backend/src/session/`
- `backend/src/crypto/`
- `backend/prisma/`

Flux principal actuellement actif:

- `POST /session`
- `backend/src/session/session.controller.ts`
- `backend/src/session/session.service.ts`
- `backend/src/crypto/crypto.service.ts`
- `backend/prisma/schema.prisma`

Le schéma Prisma définit déjà les modèles métier suivants:

- `Asset`
- `Session`
- `Event`
- `Transfer`

### Frontend

Entrées actuelles:

- `frontend/app/layout.tsx`
- `frontend/app/page.tsx`

Le frontend sert aujourd’hui de base d’intégration pour les futurs écrans:

- démarrage de session QR
- page de vérification
- certificat digital
- timeline lifecycle
- transfert simple

## État actuel du projet

### Présent

- Backend NestJS opérationnel
- Connexion Prisma vers PostgreSQL
- Signature ECDSA serveur
- Création de session avec nonce + signature + expiration
- Schéma métier initial pour `Asset`, `Session`, `Event`, `Transfer`

### Partiel

- Domaine `asset` exposé côté routes mais encore scaffoldé côté service
- Documentation d’audit et de roadmap disponible dans `docs/`

### Non implémenté à ce stade

- Vérification serveur complète anti-replay
- UI de QR dynamique côté frontend
- Page `/verify/[id]`
- Gestion fonctionnelle des `Event` et `Transfer`
- Intégration frontend-backend de bout en bout

## Prérequis

- Node.js 20+
- npm
- PostgreSQL
- Variables d’environnement pour le backend

## Démarrage rapide

Ouvrir deux terminaux à la racine du repo.

### Terminal 1 — Backend

```bash
cd /Users/julien.castro/WebstormProjects/aevum/backend
npm install
npm run start:dev
```

Variables minimales attendues côté backend:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DBNAME
ECDSA_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
ECDSA_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----..."
PORT=3001
```

Note importante: le backend écoute sur `process.env.PORT ?? 3000`. Comme Next.js utilise aussi `3000` par défaut, il est recommandé de lancer le backend sur `3001` en local.

### Terminal 2 — Frontend

```bash
cd /Users/julien.castro/WebstormProjects/aevum/frontend
npm install
npm run dev
```

Variable recommandée côté frontend:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

## Scripts utiles

### Backend

```bash
cd backend
npm run start:dev
npm run build
npm run lint
npm run test
npm run test:e2e
npm run test:cov
```

### Frontend

```bash
cd frontend
npm run dev
npm run build
npm run lint
```

## Développement local

Pour tester rapidement l’API backend, un fichier de requêtes HTTP est disponible:

- `backend/test.http`

Point d’entrée métier à lire en priorité:

- `backend/src/session/session.service.ts`
- `backend/src/crypto/crypto.service.ts`
- `backend/prisma/schema.prisma`

## Documentation par application

- `backend/README.md`
- `frontend/README.md`

## Références internes utiles

- `docs/roadmap.md`
- `docs/todo.md`
- `docs/checks.md`
- `AGENTS.md`

## Convention pratique pour ce monorepo

- Installer les dépendances séparément dans `backend/` et `frontend/`
- Garder la logique métier côté backend; le frontend reste une couche d’orchestration et d’affichage
- Modifier d’abord `backend/prisma/schema.prisma` avant d’adapter services et contrôleurs si le modèle métier évolue
- Conserver des contrôleurs fins et des services responsables de l’orchestration

