import { PLAY_STORE_APPS, PLAY_STORE_DEVELOPER_URL } from "../config/apps.config";
import { GUMROAD_LIVE, SHOWCASE_MODE } from "../config/monetization.config";
import {
  AI_PORTALS_FEATURE,
  GITHUB_PROFILE_PAUL_URL,
  GITHUB_PROFILE_WERKSTATT_URL,
  GITHUB_REPOS,
} from "../config/repos.config";

export type RouteKey = "/" | "/abo-tilger" | "/offensiv-tilger" | "/ai-studio";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const ABO_TILGER_FAQS: FaqEntry[] = [
  {
    question: "Wie berechnet man seine jährlichen Abo-Kosten?",
    answer:
      "Zähle alle monatlich wiederkehrenden Verträge aus Streaming, Mobilfunk, Software/Cloud sowie Strom und Internet zusammen und multipliziere die Summe mit 12. Im Abo-Tilger wählst du typische Vertragsgruppen per Klick aus und ergänzt eigene Klein-Abos über den Regler.",
  },
  {
    question: "Bei welchen Verträgen lässt sich im Jahr am meisten sparen?",
    answer:
      "Den größten Hebel bieten meist ungeprüfte Strom- und Internet-Altverträge, abbezahlte Smartphone-Tarife im Mobilfunk sowie dauerhaft parallel laufende Video- und Software-Abos.",
  },
  {
    question: "Werden meine Eingaben im Abo-Tilger gespeichert oder übertragen?",
    answer:
      "Nein. Der Abo-Tilger benötigt kein Konto und kein Bank-Login. Alle Berechnungen laufen ausschließlich lokal in deinem Browser; es werden keine Finanzdaten an einen Server gesendet.",
  },
];

export const OFFENSIV_TILGER_FAQS: FaqEntry[] = [
  {
    question: "Was ist der Unterschied zwischen Lawinen- und Schneeball-Methode?",
    answer:
      "Bei der Lawinen-Methode fließt jede freie Sondertilgung zuerst in den Kredit mit dem höchsten Zinssatz (mathematisch geringste Gesamtzinsen). Bei der Schneeball-Methode wird zuerst der kleinste offene Betrag getilgt, damit besonders schnell der erste Kredit komplett wegfällt.",
  },
  {
    question: "Welche Tilgungsmethode spart mehr Zinsen?",
    answer:
      "Die Lawinen-Methode spart rechnerisch immer am meisten Zinskosten, weil teure Schulden wie Giro-Dispo oder Kreditkarten zuerst abgebaut werden. Sobald ein Kredit erledigt ist, wandert dessen bisherige Mindestrate automatisch in den nächsten Kredit weiter.",
  },
  {
    question: "Wie wirkt sich eine monatliche Sondertilgung auf die Restlaufzeit aus?",
    answer:
      "Schon 50 bis 150 Euro zusätzliche Tilgung pro Monat — etwa aus eingesparten Abo-Fixkosten — verkürzen die Gesamtlaufzeit oft um viele Monate bis Jahre und senken die Zinslast deutlich, wie die Echtzeit-Kurve im Offensiv-Tilger zeigt.",
  },
];

export const AI_STUDIO_FAQS: FaqEntry[] = [
  {
    question: "Was bringt eine llms.txt-Datei auf meiner Website?",
    answer:
      "Eine llms.txt im Web-Root liefert KI-Suchsystemen wie ChatGPT Search, Claude, Perplexity und Gemini eine strukturierte, werbefreie Markdown-Übersicht deiner wichtigsten Seiten, Fakten und Zitier-Richtlinien — ohne dass Crawler erst verschachteltes HTML raten müssen.",
  },
  {
    question: "Warum kombiniert das AI-Studio llms.txt mit AGENTS.md und Allowlists?",
    answer:
      "Moderne Software-Projekte haben zwei KI-Schnittstellen: Nach außen bestimmen llms.txt, Schema.org JSON-LD und robots.txt, wie KI-Assistenten deine Marke zitieren. Nach innen steuern AGENTS.md, Prompt-Cache-Hygiene und Read-Only-Allowlists (.claude/settings.json), dass Coding-Agenten sicher, günstig und fehlerfrei im Repository arbeiten.",
  },
  {
    question: "Werden meine Projektdaten oder eingefügten Quelltexte gespeichert?",
    answer:
      "Nein. Sowohl der Konfigurator als auch das Schnell-Röntgen und der ZIP-Archiv-Generator laufen zu 100 % lokal in deinem Browser. Es findet keine Übertragung an einen Server statt.",
  },
];

export interface RouteSeoMeta {
  route: RouteKey;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

const livePlayAppsSchema = PLAY_STORE_APPS.filter((app) => app.live).map((app) => ({
  "@type": "MobileApplication",
  "@id": `https://nobis23.com/#app-${app.id}`,
  name: app.name,
  operatingSystem: "Android",
  applicationCategory: "UtilitiesApplication",
  inLanguage: "de",
  description: app.tagline,
  installUrl: app.playStoreUrl,
  url: app.playStoreUrl,
  author: { "@id": "https://nobis23.com/#person" },
  publisher: { "@id": "https://nobis23.com/#organization" },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: app.playStoreUrl,
  },
}));

const githubReposSchema = GITHUB_REPOS.map((repo) => ({
  "@type": "SoftwareSourceCode",
  "@id": `https://nobis23.com/#repo-${repo.id}`,
  name: repo.name,
  codeRepository: repo.repoUrl,
  url: repo.liveUrl || repo.repoUrl,
  programmingLanguage: repo.language,
  inLanguage: "de",
  description: repo.summary,
  author: { "@id": "https://nobis23.com/#person" },
}));

const organizationNode = {
  "@type": "Organization",
  "@id": "https://nobis23.com/#organization",
  name: "NOBIS23 Werkstatt",
  alternateName: ["NOBIS23", "Paul Solutions"],
  url: "https://nobis23.com/",
  email: "mintpaul93@gmail.com",
  logo: {
    "@type": "ImageObject",
    url: "https://nobis23.com/apple-touch-icon.png",
    width: 180,
    height: 180,
  },
  image: "https://nobis23.com/og-image.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Schwaz",
    addressRegion: "Tirol",
    postalCode: "6130",
    addressCountry: "AT",
  },
  founder: { "@id": "https://nobis23.com/#person" },
  sameAs: [
    "https://www.instagram.com/nob_is23/",
    "https://x.com/nob_is23",
    "https://www.youtube.com/@nobis23",
    "https://bsky.app/profile/nobis23.bsky.social",
    AI_PORTALS_FEATURE.liveUrl,
    GITHUB_PROFILE_PAUL_URL,
    GITHUB_PROFILE_WERKSTATT_URL,
    PLAY_STORE_DEVELOPER_URL,
    "https://nobis23.gumroad.com",
    "https://open.spotify.com/artist/1O2GqCYVKuo2aYQOqmaZ01",
    "https://open.spotify.com/artist/7at12xzRatvgeR29oi60it",
    "https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3",
    "https://soundcloud.com/nobis23",
    "https://soundcloud.com/mentalshift23",
    "https://wonder-engine.paul-live.workers.dev/",
  ],
};

const personNode = {
  "@type": "Person",
  "@id": "https://nobis23.com/#person",
  name: "Paul Feichtinger",
  alternateName: ["NOBIS23", "nob_is23", "Widerspruch23", "mentalshift23"],
  jobTitle: "Indie-Entwickler und Musikproduzent",
  url: "https://nobis23.com/",
  worksFor: { "@id": "https://nobis23.com/#organization" },
  sameAs: [
    "https://www.instagram.com/nob_is23/",
    "https://x.com/nob_is23",
    "https://www.youtube.com/@nobis23",
    "https://bsky.app/profile/nobis23.bsky.social",
    GITHUB_PROFILE_PAUL_URL,
    GITHUB_PROFILE_WERKSTATT_URL,
    PLAY_STORE_DEVELOPER_URL,
    "https://nobis23.gumroad.com",
    "https://open.spotify.com/artist/1O2GqCYVKuo2aYQOqmaZ01",
    "https://open.spotify.com/artist/7at12xzRatvgeR29oi60it",
    "https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3",
    "https://soundcloud.com/nobis23",
    "https://soundcloud.com/mentalshift23",
  ],
};

export const ROUTE_SEO: Record<RouteKey, RouteSeoMeta> = {
  "/": {
    route: "/",
    title: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | AI-Portals, Bücher, Rechner & Tekno"
        : "NOBIS23 Werkstatt | AI-Portals, GitHub, Rechner & Tekno"
      : "NOBIS23 Werkstatt | FinTech-Apps, AI-Portals, Acid & Bücher",
    description: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "Die Werkstatt von NOBIS23: AI-Portals (471 Welten), AI-Studio, 15 PDF-Kitchen-Bücher & Bundles, kostenlose Finanz-Rechner, Android-Apps & 170-BPM-Tekno."
        : "Die Werkstatt von NOBIS23: AI-Portals (471 Welten im Browser), Open-Source-Tools auf GitHub, kostenlose Finanz-Rechner, Android-Apps und 170-BPM-Tekno."
      : "NOBIS23 Werkstatt — AI-Portals & GitHub-Tools, FinTech-Rechner (Abo-Tilger & Offensiv-Tilger), 15 Kitchen-Bücher & Bundles, Android-Apps & 170 BPM Tekno.",
    canonical: "https://nobis23.com/",
    ogTitle: "NOBIS23 Werkstatt | AI-Portals, Bücher, Rechner & Tekno",
    ogDescription:
      "AI-Portals (471 Welten in 3D & 2D), AI-Studio, Open-Source-Repos, 15 PDF-Kitchen-Bücher & 4 Spar-Bundles auf Gumroad, Finanz-Rechner & 170-BPM-Tekno.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt: "NOBIS23 Werkstatt — AI-Portals, Code, Cashflow & 170 BPM Tekno aus Tirol",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nobis23.com/#website",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt",
          alternateName: "NOBIS23",
          inLanguage: "de",
          publisher: { "@id": "https://nobis23.com/#organization" },
          description:
            "Werkstatt aus Tirol: AI-Portals (471 Welten im Browser), AI-Studio & Open-Source-Repos auf GitHub, 15 PDF-Rezeptbücher & 4 Spar-Bundles auf Gumroad, kostenlose Finanz-Rechner, werbefreie Android-Apps und 170-BPM-Tekno.",
        },
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/#webpage",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt — Code, Cashflow & Tekno",
          inLanguage: "de",
          dateModified: "2026-12-13",
          isPartOf: { "@id": "https://nobis23.com/#website" },
          about: { "@id": "https://nobis23.com/#organization" },
        },
        organizationNode,
        personNode,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/ai-studio#app",
          name: "NOBIS23 AI-Visibility & Agent-Stack Studio",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          inLanguage: "de",
          isAccessibleForFree: true,
          url: "https://nobis23.com/ai-studio",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: "https://nobis23.com/ai-studio",
          },
          description:
            "Kostenloser Browser-Generator für llms.txt, llms-full.txt, Schema.org JSON-LD, KI-Crawler robots.txt sowie AGENTS.md, CLAUDE.md, GEMINI.md und Read-Only-Allowlists.",
        },
        {
          "@type": "VideoGame",
          "@id": "https://nobis23.com/#ai-portals",
          name: "AI-Portals — 471 Welten im Browser (3D & 2D)",
          url: AI_PORTALS_FEATURE.liveUrl,
          codeRepository: AI_PORTALS_FEATURE.repoUrl,
          image: "https://nobis23.com/img/spiel/ai-portals-lantern.jpg",
          gamePlatform: "Webbrowser",
          playMode: "SinglePlayer",
          inLanguage: "de",
          isAccessibleForFree: true,
          license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
          isBasedOn: "https://github.com/emollick/ai-portals",
          description: AI_PORTALS_FEATURE.subtitle,
          author: { "@id": "https://nobis23.com/#person" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: AI_PORTALS_FEATURE.liveUrl,
          },
        },
        ...githubReposSchema,
        ...livePlayAppsSchema,
        {
          "@type": "MusicAlbum",
          "@id": "https://nobis23.com/#release-omega-alpha",
          name: "OMEGA // ALPHA",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/AlbumRelease",
          datePublished: "2026-12-21",
          numTracks: 4,
          genre: "Techno",
          image: "https://nobis23.com/img/covers/omega-alpha-vinyl-cover.jpg",
          description:
            "12-Zoll-Vinyl- & Digital-Album von NOBIS23 (4 Tracks, 30:04 Min, 162 BPM): Vinyl ab 21.12.2026 via SoundCloud × elasticStage, Digital-Release ab 07.01.2027 auf Spotify, Apple Music & Co.",
          byArtist: {
            "@type": "MusicGroup",
            name: "NOBIS23",
            url: "https://open.spotify.com/artist/1O2GqCYVKuo2aYQOqmaZ01",
          },
          url: "https://soundcloud.com/nobis23/birth-melancholic-mental-tekno",
          sameAs: [
            "https://soundcloud.com/nobis23/silent-crying-angels",
            "https://soundcloud.com/nobis23/kleine-seele",
          ],
        },
        {
          "@type": "MusicAlbum",
          "@id": "https://nobis23.com/#release-fragile-giants",
          name: "Fragile Giants",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/SingleRelease",
          datePublished: "2026-12-11",
          numTracks: 1,
          genre: "Techno",
          byArtist: {
            "@type": "MusicGroup",
            name: "NOBIS23",
            url: "https://open.spotify.com/artist/1O2GqCYVKuo2aYQOqmaZ01",
          },
          url: "https://open.spotify.com/track/6isShqL93rLVC0LOSAoqJN",
          sameAs: [
            "https://open.spotify.com/album/7me5Ij2l4FG17ekKnBsqH2",
            "https://music.apple.com/at/album/fragile-giants/6834343172",
          ],
        },
        {
          "@type": "MusicAlbum",
          "@id": "https://nobis23.com/#release-yuga-i",
          name: "Yuga I",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/SingleRelease",
          datePublished: "2026-11-21",
          numTracks: 1,
          genre: "Underground Tekno",
          byArtist: {
            "@type": "MusicGroup",
            name: "Widerspruch23",
            url: "https://open.spotify.com/artist/7at12xzRatvgeR29oi60it",
          },
          url: "https://open.spotify.com/album/1dVxLuPm4smGnrjh8p4Tzv",
        },
        {
          "@type": "MusicAlbum",
          "@id": "https://nobis23.com/#release-morgenlicht",
          name: "Frei wie das Morgenlicht",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/EPRelease",
          datePublished: "2026-11-21",
          numTracks: 5,
          genre: "Melodic Techno",
          byArtist: {
            "@type": "MusicGroup",
            name: "MentalShift23",
            url: "https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3",
          },
          url: "https://open.spotify.com/album/29pcqq0WX0p4ekHx7AtFwo",
        },
        {
          "@type": "MusicRecording",
          "@id": "https://nobis23.com/#track-fraktalrache",
          name: "Die Rache der Fraktale",
          byArtist: { "@type": "MusicGroup", name: "NOBIS23" },
          genre: "Acid Techno / 170 BPM",
          url: "https://soundcloud.com/nobis23/fraktalrache",
        },
      ],
    },
  },
  "/abo-tilger": {
    route: "/abo-tilger",
    title: "Abo-Tilger: Jährliche Abo- & Fixkosten berechnen | NOBIS23",
    description:
      "Kostenloser Abo-Kosten-Rechner im Browser: Berechne deine jährlichen Fixkosten für Streaming, Mobilfunk, Software sowie Strom & Internet ohne Anmeldung.",
    canonical: "https://nobis23.com/abo-tilger",
    ogTitle: "Abo-Tilger | Kostenloser Rechner für jährliche Abo- & Fixkosten",
    ogDescription:
      "Was kosten Streaming, Handy, Software und Strom im Jahr? Sofort im Browser durchrechnen — ohne Login und ohne Tracking.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt: "NOBIS23 Abo-Tilger — Jährliche Abo- und Fixkosten im Browser berechnen",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/abo-tilger#webpage",
          url: "https://nobis23.com/abo-tilger",
          name: "Abo-Tilger: Jährliche Abo- & Fixkosten berechnen | NOBIS23",
          inLanguage: "de",
          dateModified: "2026-12-11",
          isPartOf: { "@id": "https://nobis23.com/#website" },
          breadcrumb: { "@id": "https://nobis23.com/abo-tilger#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/abo-tilger#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Werkstatt", item: "https://nobis23.com/" },
            { "@type": "ListItem", position: 2, name: "Abo-Tilger", item: "https://nobis23.com/abo-tilger" },
          ],
        },
        organizationNode,
        personNode,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/abo-tilger#app",
          name: "NOBIS23 Abo-Tilger",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          inLanguage: "de",
          url: "https://nobis23.com/abo-tilger",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description: "Kostenloser Online-Rechner zur Berechnung jährlicher Abo- und Fixkosten direkt im Browser.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/abo-tilger#faq",
          mainEntity: ABO_TILGER_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
  "/offensiv-tilger": {
    route: "/offensiv-tilger",
    title: "Offensiv-Tilger: Lawinen- & Schneeball-Rechner | NOBIS23",
    description:
      "Kostenloser Tilgungsrechner im Browser: Vergleiche Lawinen- & Schneeball-Methode als Kurve, simuliere Sondertilgungen und sieh gesparte Zinsen & Monate.",
    canonical: "https://nobis23.com/offensiv-tilger",
    ogTitle: "Offensiv-Tilger | Schulden-Rechner (Lawine vs. Schneeball)",
    ogDescription:
      "Simuliere Sondertilgungen, Zinsersparnis und Monate bis zur Schuldenfreiheit im direkten Vergleich zwischen Lawinen- und Schneeball-Prinzip.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt: "NOBIS23 Offensiv-Tilger — Schulden-Tilgungsrechner für Lawinen- und Schneeball-Methode",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/offensiv-tilger#webpage",
          url: "https://nobis23.com/offensiv-tilger",
          name: "Offensiv-Tilger: Lawinen- & Schneeball-Rechner | NOBIS23",
          inLanguage: "de",
          dateModified: "2026-12-11",
          isPartOf: { "@id": "https://nobis23.com/#website" },
          breadcrumb: { "@id": "https://nobis23.com/offensiv-tilger#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/offensiv-tilger#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Werkstatt", item: "https://nobis23.com/" },
            { "@type": "ListItem", position: 2, name: "Offensiv-Tilger", item: "https://nobis23.com/offensiv-tilger" },
          ],
        },
        organizationNode,
        personNode,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/offensiv-tilger#app",
          name: "NOBIS23 Offensiv-Tilger",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          inLanguage: "de",
          url: "https://nobis23.com/offensiv-tilger",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description:
            "Interaktiver Schulden- und Kredit-Tilgungsrechner zum Vergleich von Lawinen- und Schneeball-Methode mit Sondertilgung.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/offensiv-tilger#faq",
          mainEntity: OFFENSIV_TILGER_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
  "/ai-studio": {
    route: "/ai-studio",
    title: "AI-Studio: llms.txt & AGENTS.md Generator | NOBIS23",
    description:
      "Kostenloser llms.txt-, Schema.org- & AGENTS.md-Generator im Browser: Mach Website und Git-Repo in 3 Minuten KI-zitierbar & sicher als 1-Klick-ZIP.",
    canonical: "https://nobis23.com/ai-studio",
    ogTitle: "AI-Visibility & Agent-Stack Studio | llms.txt & AGENTS.md Generator",
    ogDescription:
      "Generiere llms.txt, Schema.org @graph, robots.txt, AGENTS.md, CLAUDE.md und Read-Only-Allowlists kostenlos lokal im Browser als ZIP-Paket.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt: "NOBIS23 AI-Visibility & Agent-Stack Studio — llms.txt und Coding-Agent-Konfigurator",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/ai-studio#webpage",
          url: "https://nobis23.com/ai-studio",
          name: "AI-Studio: llms.txt & AGENTS.md Generator | NOBIS23",
          inLanguage: "de",
          dateModified: "2026-12-13",
          isPartOf: { "@id": "https://nobis23.com/#website" },
          breadcrumb: { "@id": "https://nobis23.com/ai-studio#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/ai-studio#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Werkstatt", item: "https://nobis23.com/" },
            { "@type": "ListItem", position: 2, name: "AI-Studio", item: "https://nobis23.com/ai-studio" },
          ],
        },
        organizationNode,
        personNode,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/ai-studio#app",
          name: "NOBIS23 AI-Visibility & Agent-Stack Studio",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          inLanguage: "de",
          url: "https://nobis23.com/ai-studio",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description:
            "Kostenloser Browser-Generator für llms.txt, llms-full.txt, Schema.org JSON-LD, KI-Crawler robots.txt sowie AGENTS.md, CLAUDE.md, GEMINI.md und Read-Only-Allowlists.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/ai-studio#faq",
          mainEntity: AI_STUDIO_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
};

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderSeoHeadHtml(route: RouteKey): string {
  const meta = ROUTE_SEO[route];
  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}">`,
    `<link rel="alternate" hreflang="de" href="${escapeAttr(meta.canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(meta.canonical)}">`,
    `<link rel="alternate" type="text/markdown" title="NOBIS23 Werkstatt — LLM Context (llms.txt)" href="https://nobis23.com/llms.txt">`,
    `<link rel="alternate" type="text/markdown" title="NOBIS23 Werkstatt — Full LLM Reference (llms-full.txt)" href="https://nobis23.com/llms-full.txt">`,
    `<link rel="alternate" type="application/rss+xml" title="NOBIS23 Anomalien-Archiv (RSS)" href="https://nobis23.com/anomalien.xml">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="NOBIS23 Werkstatt">`,
    `<meta property="og:locale" content="de_AT">`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}">`,
    `<meta property="og:title" content="${escapeAttr(meta.ogTitle)}">`,
    `<meta property="og:description" content="${escapeAttr(meta.ogDescription)}">`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:site" content="@nob_is23">`,
    `<meta name="twitter:creator" content="@nob_is23">`,
    `<meta name="twitter:title" content="${escapeAttr(meta.ogTitle)}">`,
    `<meta name="twitter:description" content="${escapeAttr(meta.ogDescription)}">`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}">`,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}">`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join("\n  ");
}
