# AGENTS.md — nobis23-site

## Projektüberblick

Quellcode von [https://nobis23.com](https://nobis23.com). Stack: React 19, TypeScript, Vite 6 mit SSR/Prerender, statische DE/EN-HTML-Seiten, Netlify Functions, Node 22.

Glossar, Verzeichnisstruktur, Environment-Variablen und Deployment stehen in [`README.md`](README.md). Diese Datei wiederholt den Stack nicht.

## Tracker

GitHub Issues und Pull Requests: [`nobis23-werkstatt/nobis23-site`](https://github.com/nobis23-werkstatt/nobis23-site).

Standard-Triage-Labels:

- `bug` — Fehler oder Regression
- `enhancement` — neue Funktion oder Verbesserung
- `seo-content` — SEO, AEO, Texte, Meta, Sitemap, `llms.txt`
- `build-ci` — Build, Typecheck, CI, Netlify-Build
- `needs-triage` — noch nicht eingeordnet

## Build und Prüfung

Verbindlich vor Abschluss einer Änderung:

```bash
npm ci
npm run build
node scripts/verify-ux-revenue.mjs
```

`npm run build` umfasst Typecheck, Client-Build, SSR-Build und `scripts/finalize-build.mjs`. Das Ergebnis liegt in `dist/`. `AGENTS.md` und `.github/` gehören nicht nach `dist/`.

CI: `.github/workflows/build.yml` führt dieselben drei Kommandos bei Push und Pull Request auf `main` aus.

## Git-Guardrails

- Änderungen immer per Pull Request gegen `main`.
- Kein Force-Push auf `main`.
- Kein Merge ohne explizites Go von Paul.
- Keine Secrets committen (keine `.env`-Dateien, Keys, Tokens oder Zugangsdaten).
