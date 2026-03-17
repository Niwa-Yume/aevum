# Backlog AEVUM

## P0 — Bloquants

### Intitule
Session verify cote serveur absente

But
Completer le flux MVP QR dynamique en ajoutant la verification serveur (signature, expiration, anti-replay) actuellement manquante.

Acceptation
- Endpoint de verification expose et documente.
- Verification ECDSA executee via `CryptoService.verify`.
- Session refusee si `expiresAt < now`.
- Session refusee si `used = true`, puis marquee `used = true` en succes.
- Reponse explicite pour les statuts valide/expire/replay/invalide.

Dependances
`backend/src/session/session.controller.ts`, `backend/src/session/session.service.ts`, `backend/src/crypto/crypto.service.ts`, `backend/prisma/schema.prisma`.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/src/session/`, `backend/src/crypto/`, `backend/prisma/`.

### Intitule
CRUD Asset reel non implemente

But
Remplacer les placeholders de `AssetService` par des operations Prisma sur `Asset`.

Acceptation
- `POST /asset`, `GET /asset`, `GET /asset/:id`, `PATCH /asset/:id`, `DELETE /asset/:id` executent des requetes DB reelles.
- Contrainte `serial` unique geree (erreur lisible).
- `backend/test.http` devient executable sans mock manuel.

Dependances
`backend/src/asset/asset.service.ts`, `backend/src/asset/asset.controller.ts`, `backend/prisma/prisma.service.ts`, `backend/prisma/schema.prisma`.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/src/asset/`, `backend/prisma/`, `backend/test.http`.

### Intitule
Frontend MVP inexistant (template Next.js)

But
Construire une UI minimale qui consomme l'API backend pour Session, Verify et Certificat.

Acceptation
- `frontend/app/page.tsx` n'est plus un starter template.
- Ecran de creation session avec appel `POST /session`.
- Affichage QR + countdown + rafraichissement ~30s.
- Page de verification (`/verify/...`) branchee sur endpoint backend.

Dependances
Verification backend disponible, resolution du port/CORS, definition URL API frontend.

Effort (S/M/L)
L

Fichiers/Dirs impliques
`frontend/app/`, `frontend/package.json`, `backend/src/main.ts`.

### Intitule
Tests metier manquants

But
Remplacer les tests Nest starter (`Hello World`) par des tests de domaine asset/session/verify.

Acceptation
- Les specs `app.controller.spec.ts` et `test/app.e2e-spec.ts` ne sont plus centrees sur `/`.
- Cas verify valides/expirés/replay couverts.
- `npm run test` et `npm run test:e2e` verts avec assertions metier.

Dependances
Endpoints metier finalises.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/src/**/*.spec.ts`, `backend/test/`, `backend/package.json`.

## P1 — Importants

### Intitule
Module Event (lifecycle) non expose

But
Activer le modele `Event` deja defini dans Prisma pour historiser maintenance/reparation/certification.

Acceptation
- Endpoints de creation et listing d'evenements par asset disponibles.
- Validation des types enum `EventType` appliquee.
- Les evenements apparaissent dans la vue certificat agregée.

Dependances
CRUD Asset reel, endpoint certificat.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/prisma/schema.prisma`, `backend/src/event/` (a creer), `backend/src/app.module.ts`.

### Intitule
Module Transfer non expose

But
Implanter le transfert de propriete simple defini par le modele `Transfer`.

Acceptation
- Endpoint de creation transfer disponible.
- Historique des transferts par asset consultable.
- Proprietaire courant de l'asset coherent apres transfert.

Dependances
CRUD Asset reel, strategie d'update ownerId.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/prisma/schema.prisma`, `backend/src/transfer/` (a creer), `backend/src/asset/`.

### Intitule
Certificat numerique agrege absent

But
Exposer un endpoint qui consolide `Asset + Event + Transfer + preuve hash`.

Acceptation
- Endpoint lecture certificat disponible par `assetId`.
- Donnees agregees completees et ordonnees chronologiquement.
- Consommable directement par le frontend sans composition complexe.

Dependances
Modules Event/Transfer actifs, service hash mock.

Effort (S/M/L)
M

Fichiers/Dirs impliques
`backend/src/certificate/` (a creer), `backend/prisma/`.

### Intitule
Conflit port local et CORS a traiter

But
Eviter collision `backend:3000` et `frontend:3000`, puis autoriser appels cross-origin.

Acceptation
- Port backend explicite (ex: 3001) ou variable `.env` documentee.
- CORS configure dans bootstrap Nest.
- Appels frontend->backend fonctionnent en dev.

Dependances
Definition d'environnement local.

Effort (S/M/L)
S

Fichiers/Dirs impliques
`backend/src/main.ts`, `frontend/.env.local` (a creer), `docs/`.

## P2 — Ameliorations

### Intitule
Mock hash on-chain non implemente

But
Ajouter une preuve cryptographique simulant un ancrage blockchain sans dependance externe.

Acceptation
- Snapshot certificat hashe (sha256) de facon deterministe.
- Hash persiste avec horodatage.
- Endpoint de verification/recalcul disponible.

Dependances
Certificat numerique agrege.

Effort (S/M/L)
S

Fichiers/Dirs impliques
`backend/src/certificate/`, `backend/src/crypto/`, `backend/prisma/schema.prisma`.

### Intitule
Purge sessions expirees

But
Limiter l'accumulation de sessions non utiles et faciliter l'exploitation.

Acceptation
- Job simple de purge ou endpoint admin interne.
- Suppression des sessions expirees selon politique documentee.
- Logs de purge exploitables.

Dependances
Gestion verify + expiration finalisee.

Effort (S/M/L)
S

Fichiers/Dirs impliques
`backend/src/session/`, `backend/src/app.module.ts`.

### Intitule
Contrat d'environnement et onboarding

But
Reduire le temps d'installation d'un apprenti dev.

Acceptation
- `.env.example` backend et frontend crees (Non trouve actuellement).
- Variables critiques documentees (`DATABASE_URL`, `ECDSA_PRIVATE_KEY`, `ECDSA_PUBLIC_KEY`, URL API frontend).
- Procedure locale reproductible en moins de 15 minutes.

Dependances
Aucune.

Effort (S/M/L)
S

Fichiers/Dirs impliques
`backend/.env.example` (a creer), `frontend/.env.example` (a creer), `backend/README.md`, `frontend/README.md`.

