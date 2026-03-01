# Synapce — Next.js

Prototype Next.js (App Router) pour le flux Synapce Tumor Board.

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- App Router (`src/app`)

## Routes

- `/` : Landing
- `/selection` : sélection patient
- `/orchestration/[patientId]` : simulation orchestration + focus sous-agent

## Lancer en local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
npm run start
```

## Données

Les données patients de démonstration sont dans `src/data/patients.ts`.
