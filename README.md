# Phil's Dashboard

A responsive personal app launcher built with Next.js 16 and designed for GitHub Pages static export.

## Current features

- lightweight fake username/password gate for one admin user
- responsive app-launcher home and mobile navigation drawer
- reusable dashboard shell for future apps
- light, dark, and system themes
- quiz library inside one top-level Quiz app
- integrated **Manex A** and **SGS** quizzes with chapter selection, immediate correction, and explanations
- locally saved active sessions, submitted answers, completed chapters, and best scores
- resume actions on the launcher, quiz library, and chapter cards
- theme and local-data settings
- persistent client-side session until logout
- GitHub Pages deployment workflow

## Important limitation

This project uses a **fake gate**, not real security.

- credentials are not stored as plain text in the UI code
- access is checked in the browser against obfuscated hashes
- a determined user can still reverse-engineer or bypass it

If you later want real protection, move to **server-side auth** on a platform like Vercel with a backend.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm test
npm run build
```

## GitHub Pages deployment

This repo is configured for static export with the correct production base path for:

- `https://mauricepinceouverte.github.io/phil-webapp/`

The workflow in `.github/workflows/deploy-pages.yml` will:

1. install dependencies
2. run tests
3. build the Next.js static export
4. deploy the `out/` directory to GitHub Pages
