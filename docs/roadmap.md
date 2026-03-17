# Roadmap MVP AEVUM — 30 jours

## Semaine 1

### Jour 1 : Audit technique et cadrage du MVP
Objectif : figer le périmètre MVP à partir de l'existant réel (backend Nest actif, frontend template).
Livrables : note d'audit technique, liste des gaps (QR dynamique, verify, anti-replay, lifecycle, transfer, mock on-chain).
Critères de sortie : écarts validés, backlog initial priorisé P0/P1/P2 prêt.

### Jour 2 : Stabilisation module Session (contrat API)
Objectif : formaliser la route de création de session existante `POST /session` et son contrat.
Livrables : DTO/response contractés, documentation d'API alignée avec `backend/src/session/session.service.ts`.
Critères de sortie : réponse contient `sessionId`, `verifyUrl`, `expiresAt` de manière stable.

### Jour 3 : Implémentation route de vérification serveur
Objectif : ajouter un endpoint de vérification (ex: `POST /session/verify` ou `GET /verify/:id`) côté backend.
Livrables : contrôleur + service de vérification, lecture session par id/nonce, vérification ECDSA via `CryptoService.verify`.
Critères de sortie : une session valide retourne succès de vérification avec statut explicite.

### Jour 4 : Anti-replay et gestion d'expiration
Objectif : rendre effectif le champ `Session.used` déjà présent dans `prisma/schema.prisma`.
Livrables : logique atomique de marquage `used=true`, refus des sessions expirées ou déjà utilisées.
Critères de sortie : 3 cas couverts (valide, expirée, rejouée) avec codes HTTP cohérents.

### Jour 5 : Tests unitaires Session/Crypto
Objectif : remplacer les tests starter par des tests métier ciblés.
Livrables : specs unitaires pour génération nonce, signature, verify, règles d'expiration/anti-replay.
Critères de sortie : `npm run test` vert sur les cas métier critiques.

### Jour 6 : Tests e2e du flux QR backend
Objectif : valider le flux complet création session -> vérification.
Livrables : scénario e2e (success + expired + replay), fixtures DB minimales.
Critères de sortie : `npm run test:e2e` couvre le flux principal sans dépendre de "Hello World".

### Jour 7 : Nettoyage architecture backend
Objectif : corriger les incohérences de wiring et préparer l'extension du domaine.
Livrables : correction import dupliqué `SessionModule` dans `backend/src/app.module.ts`, conventions de modules documentées.
Critères de sortie : bootstrap propre, module graph clair, aucune route fantôme.

## Semaine 2

### Jour 8 : Implémentation CRUD Asset réel
Objectif : remplacer le placeholder `asset.service.ts` par opérations Prisma.
Livrables : create/list/get/update/delete branchés DB, gestion des erreurs de contraintes (`serial` unique).
Critères de sortie : `backend/test.http` exécutable de bout en bout pour Asset.

### Jour 9 : Validation DTO et erreurs API
Objectif : fiabiliser les entrées API (types, champs requis, messages utiles).
Livrables : validation pipe globale, DTO annotés, erreurs normalisées.
Critères de sortie : payload invalide rejeté proprement, contrat d'erreur stable.

### Jour 10 : Implémentation Event (lifecycle)
Objectif : activer le modèle `Event` déjà défini dans Prisma.
Livrables : module/controller/service Event, création et listing par `assetId`.
Critères de sortie : historique lifecycle consultable via API.

### Jour 11 : Implémentation Transfer simple
Objectif : activer le modèle `Transfer` pour suivi de propriété.
Livrables : endpoint de transfert (fromOwner, toOwner, note), update de l'owner courant de l'Asset.
Critères de sortie : un transfert crée une trace + reflète la propriété actuelle.

### Jour 12 : Certificat numérique backend
Objectif : exposer une vue agrégée certificat (asset + events + transfers).
Livrables : endpoint de lecture certificat, assemblage des relations Prisma.
Critères de sortie : une requête retourne un document complet exploitable par le frontend.

### Jour 13 : Mock hash on-chain
Objectif : ajouter un mécanisme de preuve simulée sans blockchain réelle.
Livrables : service de hash (`sha256`) sur snapshot certificat, persistance de la preuve mock.
Critères de sortie : hash déterministe recalculable, stocké et vérifiable.

### Jour 14 : Durcissement DB et migrations
Objectif : renforcer contraintes/index nécessaires aux requêtes MVP.
Livrables : migration Prisma (indexes par `assetId`, dates), stratégie minimale de purge sessions expirées.
Critères de sortie : migration appliquée sans régression, requêtes clés indexées.

## Semaine 3

### Jour 15 : Bootstrap frontend fonctionnel
Objectif : remplacer `frontend/app/page.tsx` template par dashboard minimal.
Livrables : layout simple avec navigation Asset, Session, Verify, Certificat.
Critères de sortie : parcours utilisateur MVP visible en local.

### Jour 16 : Intégration création de session depuis UI
Objectif : appeler `POST /session` depuis Next.js et afficher QR/URL.
Livrables : formulaire de sélection asset + appel API + rendu QR (lib dédiée).
Critères de sortie : QR généré avec expiration affichée et timer visible.

### Jour 17 : QR dynamique 30 secondes
Objectif : rafraîchir automatiquement la session/QR toutes les ~30s.
Livrables : composant frontend avec intervalle de refresh et état d'expiration.
Critères de sortie : QR se régénère sans rechargement manuel.

### Jour 18 : Page `/verify` côté frontend
Objectif : implémenter l'écran de vérification consommant le backend.
Livrables : page `frontend/app/verify/[id]/page.tsx` (ou équivalent) + appel endpoint verify.
Critères de sortie : statuts clairs affichés (valide, expiré, déjà utilisé, invalide).

### Jour 19 : Vues lifecycle et transferts
Objectif : afficher timeline `Event` et historique `Transfer` dans UI.
Livrables : composants liste/chronologie branchés aux endpoints.
Critères de sortie : certificat visuel lisible pour un asset complet.

### Jour 20 : UI transfert simple
Objectif : permettre initiation d'un transfert depuis le dashboard.
Livrables : formulaire transfert + confirmation d'état après succès.
Critères de sortie : transfert visible immédiatement dans historique et owner courant.

### Jour 21 : UI certificat et preuve mock
Objectif : exposer hash mock on-chain sur la page certificat.
Livrables : bloc "preuve" avec hash, date, bouton de recalc local.
Critères de sortie : utilisateur peut comparer hash affiché et hash recalculé.

## Semaine 4

### Jour 22 : Sécurisation configuration et secrets
Objectif : normaliser la gestion env manquante (`.env.example` non trouvé actuellement).
Livrables : `backend/.env.example`, `frontend/.env.example`, doc de variables obligatoires.
Critères de sortie : démarrage local possible sans deviner les variables.

### Jour 23 : Gestion CORS et ports local
Objectif : traiter le conflit potentiel port 3000 entre backend et frontend.
Livrables : ports explicités (`backend` 3001 par exemple), CORS configuré dans `backend/src/main.ts`.
Critères de sortie : frontend consomme backend en local sans erreur CORS.

### Jour 24 : Qualité statique et conventions
Objectif : homogénéiser lint/format sur les deux apps.
Livrables : scripts de vérification centralisés, corrections ESLint/Prettier prioritaires.
Critères de sortie : `npm run lint` passe dans `backend/` et `frontend/`.

### Jour 25 : Observabilité minimale
Objectif : rendre le debug opérationnel sur les flux sensibles (session/verify).
Livrables : logs structures (creation session, verify, refus replay/expiry), correlation par sessionId.
Critères de sortie : incident reproductible traçable en moins de 5 minutes.

### Jour 26 : Campagne de tests de non-régression
Objectif : stabiliser le MVP avant recette.
Livrables : batterie unit/e2e mise à jour pour Asset, Session, Event, Transfer, Certificat.
Critères de sortie : couverture des parcours critiques validée automatiquement.

### Jour 27 : Optimisation perfs des endpoints clés
Objectif : vérifier latence et coût des lectures certificat/verify.
Livrables : mesures simples (temps réponse), optimisations Prisma ciblées.
Critères de sortie : verify rapide et stable, pas de requêtes inutilement coûteuses.

### Jour 28 : Recette fonctionnelle apprenti dev
Objectif : valider le parcours complet selon le One-Pager.
Livrables : scénario de recette pas à pas (création asset -> QR -> verify -> event -> transfer -> certificat).
Critères de sortie : parcours exécutable sans intervention Tech Lead.

### Jour 29 : Correctifs finaux et dette courte
Objectif : corriger les défauts bloquants observés en recette.
Livrables : patchs ciblés, mise à jour des tests associés.
Critères de sortie : aucun bug P0 ouvert sur le périmètre MVP.

### Jour 30 : Gel MVP et handover
Objectif : finaliser une base livrable et transmissible.
Livrables : documentation technique finale, backlog post-MVP priorisé, guide run/debug.
Critères de sortie : un apprenti peut lancer, tester et expliquer l'architecture sans assistance.

