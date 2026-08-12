# MonCV — Créateur de CV & Lettres de motivation

Application web permettant de créer un CV et une lettre de motivation avec choix de modèle, choix de couleur, aperçu en temps réel, export PDF/Word, et un assistant IA intégré.

## Structure du projet

```
cv-builder/
  frontend/   → Application React (Vite) — FONCTIONNELLE, à lancer immédiatement
  backend/    → Scaffold Express + IA (Claude) + schéma Prisma — à configurer avec vos clés
```

## État du projet (important, lisez ceci en premier)

- **Le frontend est entièrement fonctionnel** : édition du CV et de la lettre, choix de template/couleur, aperçu en direct, photo de profil optionnelle, export PDF et export Word. Il tourne sans backend.
- **Le backend est un scaffold prêt à l'emploi** pour l'assistant IA (chat d'aide + génération rapide de CV). Il fonctionne dès que vous y ajoutez une clé API Anthropic. Sans backend lancé, tout le reste de l'application (édition, templates, export PDF/Word) continue de fonctionner normalement — seul le bouton assistant IA affichera un message d'erreur explicite.
- **La base de données (Prisma/PostgreSQL)** est un schéma prêt à activer mais non branché : il n'y a pas encore de comptes utilisateurs ni de sauvegarde cloud des CV. Le CV en cours d'édition vit dans le navigateur (mémoire de la page) tant que vous ne rechargez pas.

## Démarrage rapide

### 1. Frontend (obligatoire)

```bash
cd frontend
npm install
npm run dev
```

Ouvrez http://localhost:5173 — l'application est utilisable immédiatement.

### 2. Backend (optionnel, pour activer l'assistant IA)

```bash
cd backend
npm install
cp .env.example .env
# Ouvrez .env et renseignez ANTHROPIC_API_KEY avec votre clé (console.anthropic.com)
npm run dev
```

Le backend démarre sur http://localhost:4000. Le frontend le contacte automatiquement (variable `VITE_API_URL` dans `frontend/.env.example`, par défaut `http://localhost:4000`).

## Ce qu'il reste à faire pour une mise en production réelle

1. **Comptes utilisateurs** : brancher Prisma + PostgreSQL (`backend/prisma/schema.prisma` déjà prêt) et une librairie d'authentification (ex. NextAuth, Passport, ou Clerk).
2. **Sauvegarde cloud des CV** : une fois les comptes en place, persister les CV/lettres en base au lieu de les garder uniquement en mémoire navigateur.
3. **Stockage des photos** : actuellement les photos sont encodées en base64 côté navigateur ; pour la prod, prévoir un stockage S3/Cloudflare R2.
4. **Déploiement** : frontend sur Vercel/Netlify, backend sur Railway/Render, base de données PostgreSQL managée.
5. **Sécurité** : limiter les appels à l'API IA (rate limiting), valider les entrées utilisateur côté backend.

## Pistes d'amélioration possibles

- Ajouter d'autres templates de CV
- Drag & drop pour réordonner les sections du CV
- Historique des versions d'un même CV
- Mode sombre
- Multilingue (actuellement en français)

Ce projet vous appartient : n'hésitez pas à le modifier, l'étendre, ou me redemander de l'aide pour une fonctionnalité précise.
