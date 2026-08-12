# Frontend — MonCV

Application React (Vite) de création de CV et lettre de motivation.

## Installation

```bash
npm install
```

## Lancer en développement

```bash
npm run dev
```

Ouvrez http://localhost:5173

## Build de production

```bash
npm run build
npm run preview
```

## Variables d'environnement

Copiez `.env.example` en `.env` si vous voulez pointer vers un backend IA à une adresse différente de `http://localhost:4000` :

```bash
cp .env.example .env
```

## Fonctionnalités

- Éditeur de CV : informations personnelles, photo optionnelle, expériences, formations, compétences, langues
- 3 templates (Moderne, Classique, Créatif) + 6 thèmes de couleur
- Aperçu en temps réel au format A4
- Export PDF et export Word (.docx)
- Éditeur de lettre de motivation avec les mêmes options de mise en forme
- Assistant IA (nécessite le backend, voir `../backend/README.md`)

## Structure

```
src/
  components/
    editor/       → formulaires (infos, expériences, formations, compétences, langues, photo)
    templates/     → les 3 modèles de rendu du CV + le template de lettre
    Preview.jsx    → cadre d'aperçu A4
    ExportButtons.jsx
    AIAssistant.jsx
  store/
    useAppStore.js → état global (Zustand)
  utils/
    exportPdf.js
    exportWordCv.js
    exportWordLetter.js
  data/
    defaultData.js → thèmes, templates, données par défaut
```
