# Checks AEVUM — Audit et Revue

## Securite

### Signature ECDSA et verification serveur
But
Verifier que la creation session et la verification utilisent bien la signature serveur et ne reposent pas uniquement sur le frontend.

Commandes/Actions
```bash
cd backend
grep -R "generateNonce\|sign(\|verify(" -n src
```
Relire `backend/src/crypto/crypto.service.ts` et `backend/src/session/session.service.ts`.

Emplacement code
`backend/src/crypto/crypto.service.ts`, `backend/src/session/session.service.ts`.

Resultat attendu
La verification est declenchee cote serveur dans un endpoint dedie; creation seule ne suffit pas.

### Anti-replay et expiration des sessions
But
Confirmer que `Session.used` et `expiresAt` sont effectivement appliques en verification.

Commandes/Actions
```bash
cd backend
grep -R "used\|expiresAt" -n src prisma
```
Executer un test manuel: verifier la meme session deux fois et une session expiree.

Emplacement code
`backend/prisma/schema.prisma`, `backend/src/session/`.

Resultat attendu
1ere verification valide, 2e verification rejetee (replay), session expiree rejetee.

### Gestion des secrets et configuration
But
S'assurer que les cles ECDSA et la DB sont configurees explicitement.

Commandes/Actions
```bash
cd backend
ls -la .env* | cat
grep -R "ECDSA_PRIVATE_KEY\|ECDSA_PUBLIC_KEY\|DATABASE_URL" -n src prisma.config.ts
```

Emplacement code
`backend/src/crypto/crypto.service.ts`, `backend/prisma.config.ts`.

Resultat attendu
Variables obligatoires documentees; actuellement `.env.example` est Non trouve et doit etre cree.

## Qualite/Tests

### Couverture des parcours metier
But
Verifier que les tests couvrent asset/session/verify plutot que le starter `Hello World`.

Commandes/Actions
```bash
cd backend
npm run test
npm run test:e2e
```
Relire `backend/src/app.controller.spec.ts` et `backend/test/app.e2e-spec.ts`.

Emplacement code
`backend/src/*.spec.ts`, `backend/test/`.

Resultat attendu
Tests metier presents; etat actuel: tests majoritairement starter, a remplacer.

### Validation des DTO et erreurs API
But
Verifier la robustesse des entrees JSON et des messages d'erreur.

Commandes/Actions
```bash
cd backend
grep -R "ValidationPipe\|class-validator\|class-transformer" -n src
```
Tester payload invalides sur `/asset` et `/session` via `backend/test.http`.

Emplacement code
`backend/src/main.ts`, `backend/src/asset/dto/`, `backend/src/session/dto/`.

Resultat attendu
Validation globale activee et erreurs HTTP coherentes; a ce stade: A confirmer.

### Conventions lint/format
But
Confirmer la coherence TypeScript, ESLint et Prettier sur les deux apps.

Commandes/Actions
```bash
cd backend
npm run lint
cd ../frontend
npm run lint
```

Emplacement code
`backend/eslint.config.mjs`, `backend/.prettierrc`, `frontend/eslint.config.mjs`.

Resultat attendu
Aucune erreur bloquante de lint sur les fichiers modifies.

## Performance

### Verification rapide du endpoint de verify
But
Mesurer la latence brute de la verification pour detecter les regressions evidentes.

Commandes/Actions
Executer 20 requetes de verification successives en local (script simple ou client HTTP) et mesurer p95.

Emplacement code
`backend/src/session/`, couche Prisma `backend/prisma/prisma.service.ts`.

Resultat attendu
Verification stable et courte (objectif pratique local: pas de derive visible entre debut et fin de serie).

### Index et contraintes sur modeles critiques
But
Verifier que les champs frequemment filtres sont indexes ou contraints.

Commandes/Actions
```bash
cd backend
cat prisma/schema.prisma
cat prisma/migrations/20260221113608_init/migration.sql
```

Emplacement code
`backend/prisma/schema.prisma`, `backend/prisma/migrations/`.

Resultat attendu
`Asset.serial` unique et `Session.nonce` unique existants; indexes supplementaires sur `assetId`/dates a evaluer.

### Charge frontend QR dynamique
But
Confirmer que le refresh 30s ne provoque pas de fuite memoire ou requetes inutiles.

Commandes/Actions
A confirmer apres implementation frontend: profiler l'onglet Performance/Network pendant 3 minutes sur la page QR.

Emplacement code
`frontend/app/` (composant QR a creer).

Resultat attendu
Une seule boucle de rafraichissement active, cleanup correct au unmount.

## DX/Build

### Installation et demarrage local
But
Verifier qu'un nouveau dev peut lancer backend et frontend rapidement.

Commandes/Actions
```bash
cd backend
npm install
npm run start:dev
```
```bash
cd frontend
npm install
npm run dev
```

Emplacement code
`backend/package.json`, `frontend/package.json`.

Resultat attendu
Les deux apps demarrent; ports et URL d'API explicites dans la documentation projet.

### Compatibilite des ports et CORS
But
Valider la communication frontend-backend en local.

Commandes/Actions
Verifier le port backend configure dans `backend/src/main.ts` puis tester un appel frontend vers `POST /session`.

Emplacement code
`backend/src/main.ts`, `frontend/app/`.

Resultat attendu
Pas d'erreur CORS et pas de conflit de port.

### Revue arborescence et routes exposees
But
Verifier que les routes implementees correspondent au scope MVP attendu.

Commandes/Actions
```bash
cd backend
grep -R "@Controller\|@Post\|@Get\|@Patch\|@Delete" -n src
```
```bash
cd frontend
find app -maxdepth 3 -type f | sort
```

Emplacement code
`backend/src/`, `frontend/app/`.

Resultat attendu
Etat actuel observable: routes backend `asset` (placeholder) et `session` (creation), pas de route verify dediee, frontend encore template.

