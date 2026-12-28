# NOBIS23 Werkstatt — `nobis23-site`

Quellcode der Website [https://nobis23.com](https://nobis23.com) (Englisch: [https://nobis23.com/en/](https://nobis23.com/en/)).

Die Site ist das öffentliche Schaufenster der NOBIS23 Werkstatt: VST3-Plugins, Kitchen-Bücher, Browser-Tools, Open-Source-Projekte, Android-Apps und Tekno-Releases. Inhalt und Navigation sind zweisprachig (Deutsch unter `/`, Englisch unter `/en/`).

## Tech-Stack und Architektur

| Schicht | Umsetzung |
|---|---|
| UI | React 19, TypeScript, Vite 6 |
| React-Routen | `/`, `/abo-tilger`, `/offensiv-tilger`, `/ai-studio` plus die englischen Pendants unter `/en/` |
| SSR / Prerender | `src/ssr/prerender-entry.tsx` rendert die vier React-Routen serverseitig; Client hydriert vorhandenes Markup |
| Statische Seiten | HTML im Repo-Root und unter `en/` (u. a. Plugins, Bücher, Preise, FAQ, Rechtstexte, Trinity Studio) |
| Build-Abschluss | `scripts/finalize-build.mjs` kopiert Assets, schreibt prerenderte HTML-Dateien nach `dist/` und prüft auf `PLACEHOLDER_`-Links |
| Server | Netlify Functions unter `netlify/functions/` (`trinity-api.mjs`, Pfad `/api/*`) |
| Hosting | Netlify (`netlify.toml`: Build `npm run build`, Publish `dist`, Node 22) |

SEO und KI-Auffindbarkeit liegen als Dateien im Root: `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-en.txt`, `llms-full.txt`, `anomalien.xml`, `manifest.webmanifest`. React-Seiten erhalten Title, Description, Canonical, hreflang, Open Graph und JSON-LD aus `src/seo/meta.ts`.

Sprachwahl im Browser steuert `js/lang-router.js`. Ausgehende Gumroad-Links können `utm_*`-Parameter aus der aktuellen URL übernehmen (`js/utm-passthrough.js`).

Vite-`publicDir` ist `false`. Statische Ordner und Dateien gelangen erst über `scripts/finalize-build.mjs` nach `dist/`.

## Verzeichnisstruktur

```
.
├── index.html                 # React-Einstieg Startseite
├── abo-tilger/                # React-Einstieg Abo-Tilger
├── offensiv-tilger/           # React-Einstieg Offensiv-Tilger
├── ai-studio/                 # React-Einstieg AI-Studio
├── *.html                     # Statische DE-Seiten (plugins, kitchen-buecher, preise, …)
├── en/                        # Statische EN-Seiten
├── src/                       # React/TypeScript (pages, components, config, seo, ssr, i18n)
├── scripts/
│   ├── finalize-build.mjs     # Prerender, Asset-Kopie, Placeholder-Check
│   └── verify-ux-revenue.mjs  # Zusätzliche Assertions gegen dist/ (kein npm-Skript)
├── netlify/functions/         # trinity-api.mjs und _trinity/
├── css/, js/, fonts/, img/, audio/, video/
├── llms.txt, llms-en.txt, llms-full.txt
├── sitemap.xml, robots.txt, manifest.webmanifest
├── netlify.toml, _headers, _redirects
├── .env.example
├── docs/testkreis/            # Interne Unterlagen (auf Netlify per _redirects gesperrt)
└── WERKSTATT-BERICHT.md       # Historischer Laufbericht vom 08.12.2026
```

`WERKSTATT-BERICHT.md` beschreibt den damaligen Stand (statisches Publish ohne Build). Maßgeblich für den aktuellen Build sind `package.json`, `vite.config.ts` und `netlify.toml`.

## Lokale Entwicklung

Voraussetzung: Node.js 22 (wie in `netlify.toml`).

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Vite liefert die React-Einstiege und die Clean-URLs der statischen Seiten. Netlify Functions (`/api/*`) gehören zum Deploy; der Vite-Dev-Server startet sie nicht.

### npm-Skripte (`package.json`)

| Skript | Befehl |
|---|---|
| `npm run dev` | `vite` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build:client` | `vite build` |
| `npm run build:ssr` | `vite build --ssr src/ssr/prerender-entry.tsx --outDir dist-ssr` |
| `npm run build` | Typecheck, Client-Build, SSR-Build, dann `node scripts/finalize-build.mjs` |
| `npm run preview` | `vite preview --port 4173` |

`npm run build` schreibt das auslieferbare Ergebnis nach `dist/`. `scripts/finalize-build.mjs` bricht ab, wenn in gerendertem HTML noch `PLACEHOLDER_` in `href` oder `src` steht.

Optional nach einem erfolgreichen Build:

```bash
node scripts/verify-ux-revenue.mjs
```

### Environment-Variablen

Vorlage: `.env.example`. Werte gehören nach `.env.local` oder ins Netlify-Dashboard. Keine Secrets ins Repository committen (`.env`, `.env.local` und `.env.*.local` sind in `.gitignore`).

In `.env.example` stehen:

- Schalter: `VITE_SHOWCASE_MODE`, `VITE_GUMROAD_LIVE`, `VITE_PLAY_STORE_LIVE`
- Lab-URLs: `VITE_HOLON_URL`, `VITE_KYBALION_URL`, `VITE_FINANCIAL_FREEDOM_URL`
- UTM / Affiliate: `VITE_UTM_SOURCE`, `VITE_UTM_MEDIUM`, `VITE_UTM_DEFAULT_CAMPAIGN`, `VITE_AFFILIATE_SUBID`
- B2B: `VITE_B2B_INQUIRY_EMAIL`, `VITE_B2B_CALENDAR_URL`, `VITE_STRIPE_MICROFLOW_AUDIT_URL`, `VITE_STRIPE_MICROFLOW_SETUP_URL`, `VITE_MICROFLOW_CUSTOM_BOOKING_URL`
- Checkout: `VITE_CHECKOUT_ACID_RACK_URL`, `VITE_CHECKOUT_AGENT_BLUEPRINT_URL`, `VITE_CHECKOUT_SHIFT23_VST_URL`, `VITE_CHECKOUT_FREQUENZLABOR_URL`
- PWA: `VITE_ABO_TILGER_PWA_URL`, `VITE_OFFENSIV_TILGER_PWA_URL`
- Affiliate-Slots: `VITE_AFFILIATE_ENERGY_URL`, `VITE_AFFILIATE_MOBILE_URL`, `VITE_AFFILIATE_REFINANCE_URL`, `VITE_AFFILIATE_ACCOUNT_URL`

Zusätzlich liest der Code Variablen, die in `.env.example` fehlen: `VITE_LABS_LIVE`, `VITE_APP_*_LIVE`, `VITE_CHECKOUT_TRINITY_STUDIO_URL`, `VITE_CHECKOUT_DSP_SUITE_URL`. Die Function `trinity-api.mjs` nutzt u. a. `PUBLIC_BASE_URL`, `GUMROAD_URL_STUDIO`, `GUMROAD_URL_PROFI`, `GUMROAD_PRODUCT_ID_STUDIO`, `GUMROAD_PRODUCT_ID_PROFI` und `OWNER_LICENSE_KEY`.

## Deployment

Netlify baut laut `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "22"

[functions]
  directory = "netlify/functions"
  node_bundler = "esbuild"
  included_files = ["netlify/functions/_trinity/**"]
```

`_headers` setzt Sicherheitsheader (CSP, HSTS, Frame-Optionen), Cache-Regeln für Assets und `X-Robots-Tag: noindex` für `/docs/*` sowie `/*.md`.

`_redirects` enthält u. a.:

- 404 für `/docs/*`, `/WERKSTATT-BERICHT.md`, `/meta-chart` und `/meta-chart.html`
- 301 von `nobis23-werkstatt.netlify.app` auf `https://nobis23.com`
- 301 von `studio.nobis23.com` auf `/trinity-studio`
- Kurz-URLs und Sprachaliasse (z. B. `/pricing` → `/preise`, `/about` → `/ueber`, `/en/preise` → `/en/pricing`, `/en/ueber` → `/en/about`)
- `/dokumente` → `/kitchen-buecher`, Clean-URL-Rewrites für `/shop` und `/kitchen-buecher/<slug>`
- Landingpage `/dsp` bzw. `/en/dsp` für DSP-A/B-Player und Free-Pack-Formular (Netlify Forms)
- ROOT-Microsite unter `/root`; Host-Rewrites für `root.nobis23.com` (Domain-Alias und TLS in Netlify nötig)
- 302 auf Gumroad (`/subscribe`, `/gumroad`) und auf das Triad-Repo (`/triad`)

`README.md` wird von `finalize-build.mjs` nicht nach `dist/` kopiert und erscheint damit nicht auf der Live-Site.

## Repo-Hygiene

- Änderungen laufen über einen Pull Request gegen `main`. Direktes Mergen ohne Review ist nicht vorgesehen.
- Die GitHub-Beschreibung des Repositories lautet derzeit „Website nobis23.com (Netlify, statisch, kein Build)“. Im Repo gilt der Build über `npm run build` und Publish von `dist`.
- Interne Dateien (`docs/`, `WERKSTATT-BERICHT.md`) bleiben im Git, werden auf der Domain aber per `_redirects` mit 404 beantwortet.
