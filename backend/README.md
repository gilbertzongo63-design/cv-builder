# Backend — Scaffold Express + IA

## Installation

```bash
npm install
cp .env.example .env
```

Éditez `.env` et renseignez :
- `ANTHROPIC_API_KEY` : votre clé API Anthropic (https://console.anthropic.com/)
- `PORT` : port du serveur (4000 par défaut)
- `DATABASE_URL` : uniquement nécessaire si vous activez Prisma (voir plus bas)

## Lancer le serveur

```bash
npm run dev
```

Le serveur démarre sur http://localhost:4000. Vérifiez qu'il fonctionne :

```bash
curl http://localhost:4000/health
# {"status":"ok"}
```

## Routes disponibles

### POST /api/ai/chat
Assistant conversationnel d'aide sur l'application.

```json
{ "message": "Comment j'ajoute une photo ?", "history": [] }
```

### POST /api/ai/quick-generate
Génère un contenu de CV (résumé, expériences, formation, compétences) pour un domaine donné.

```json
{ "domain": "Comptabilité" }
```

Retourne un JSON directement compatible avec le modèle de données du frontend (voir `frontend/src/store/useAppStore.js`, fonction `applyGeneratedCV`).

## Activer la base de données (Prisma)

Le schéma est prêt dans `prisma/schema.prisma` mais Prisma n'est pas encore installé pour garder ce scaffold léger.

```bash
npm install prisma @prisma/client
npx prisma generate
npx prisma migrate dev --name init
```

Nécessite une base PostgreSQL réelle accessible via `DATABASE_URL` dans `.env`.

## Sécurité à ajouter avant mise en production

- Authentification des utilisateurs avant d'exposer les routes IA (éviter les abus de votre clé API)
- Rate limiting (ex: `express-rate-limit`)
- Validation stricte des entrées (ex: `zod`)
