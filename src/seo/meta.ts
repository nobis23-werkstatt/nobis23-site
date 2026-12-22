import { PLAY_STORE_APPS, PLAY_STORE_APPS_EN, PLAY_STORE_DEVELOPER_URL } from "../config/apps.config";
import { GUMROAD_LIVE, SHOWCASE_MODE } from "../config/monetization.config";
import {
  AI_PORTALS_FEATURE,
  AI_PORTALS_FEATURE_EN,
  GITHUB_PROFILE_PAUL_URL,
  GITHUB_PROFILE_WERKSTATT_URL,
  GITHUB_REPOS,
  GITHUB_REPOS_EN,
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

export const ABO_TILGER_FAQS_EN: FaqEntry[] = [
  {
    question: "How do I calculate my true annual subscription cost?",
    answer:
      "Add up every recurring monthly contract across streaming, mobile plans, cloud/SaaS software, power, and internet, then multiply by 12. In the Subscription Leak Calculator you select common contract buckets in one click and add smaller forgotten subscriptions with the slider.",
  },
  {
    question: "Which recurring contracts usually hide the biggest annual savings?",
    answer:
      "The biggest levers are usually unreviewed legacy electricity and internet plans, mobile contracts where the phone was paid off long ago, and four or five overlapping streaming or AI subscriptions running in parallel.",
  },
  {
    question: "Are my numbers stored or sent to a server?",
    answer:
      "No. No account and no bank login required. Every calculation runs strictly locally inside your browser — zero financial data ever leaves your device.",
  },
];

export const OFFENSIV_TILGER_FAQS_EN: FaqEntry[] = [
  {
    question: "What is the difference between the Avalanche and Snowball payoff methods?",
    answer:
      "With the Avalanche method, every extra monthly euro goes toward the loan with the highest interest rate first (lowest total interest paid). With the Snowball method, you wipe out the smallest balance first so your first loan disappears as quickly as possible.",
  },
  {
    question: "Which debt payoff strategy saves more interest?",
    answer:
      "Mathematically, the Avalanche method always saves the most interest because expensive overdrafts and credit cards get cleared first. As soon as one loan hits zero, its old minimum payment automatically rolls into the next loan.",
  },
  {
    question: "How much difference does an extra monthly payment actually make?",
    answer:
      "Even 50 to 150 € per month in extra principal — for example freed up from trimmed subscriptions — often cuts years off the total payoff timeline and saves hundreds or thousands in interest, as shown live on the payoff curve.",
  },
];

export const AI_STUDIO_FAQS_EN: FaqEntry[] = [
  {
    question: "Why put an llms.txt file on my website?",
    answer:
      "An llms.txt file in your web root gives AI answer engines like ChatGPT Search, Claude, Perplexity, and Gemini a clean, structured Markdown map of your key pages, facts, and citation rules — instead of forcing crawlers to guess through nested UI markup.",
  },
  {
    question: "Why combine llms.txt with AGENTS.md and read-only allowlists?",
    answer:
      "Modern software projects have two AI surfaces: externally, llms.txt, Schema.org JSON-LD, and robots.txt control how AI search engines cite your work. Internally, AGENTS.md, prompt-cache hygiene, and read-only allowlists (.claude/settings.json) keep coding agents fast, cheap, and safe inside your repo.",
  },
  {
    question: "Is my project data or pasted source snippet uploaded anywhere?",
    answer:
      "No. The configurator, the Paste & Check X-ray inspector, and the ZIP generator all run 100% locally in your browser. Nothing is transmitted to any server.",
  },
];

export function getAboTilgerFaqs(locale: "de" | "en"): FaqEntry[] {
  return locale === "en" ? ABO_TILGER_FAQS_EN : ABO_TILGER_FAQS;
}

export function getOffensivTilgerFaqs(locale: "de" | "en"): FaqEntry[] {
  return locale === "en" ? OFFENSIV_TILGER_FAQS_EN : OFFENSIV_TILGER_FAQS;
}

export function getAiStudioFaqs(locale: "de" | "en"): FaqEntry[] {
  return locale === "en" ? AI_STUDIO_FAQS_EN : AI_STUDIO_FAQS;
}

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
    "https://ai.lounge.ai/@nobis23",
    "https://www.linkedin.com/in/paul-feichtinger/",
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
  url: "https://nobis23.com/ueber",
  worksFor: { "@id": "https://nobis23.com/#organization" },
  sameAs: [
    "https://ai.lounge.ai/@nobis23",
    "https://www.linkedin.com/in/paul-feichtinger/",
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

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "Was ist NOBIS23 und wie funktioniert es?",
    answer:
      "NOBIS23 ist die abo-freie Indie-Software-Werkstatt von Paul Feichtinger aus Tirol: Vier lokale Werkbänke (AI & Code, Browser-Rechner & Apps, Sound & VST3, Praxis-Bücher) laufen ohne Konto, ohne Tracking und ohne Pflicht-Abo — gratis startbar im Browser oder als Einmalzahlung ab 9 € via Gumroad.",
  },
  {
    question: "Für wen ist die NOBIS23 Werkstatt gedacht?",
    answer:
      "Die Werkstatt richtet sich an Musikproduzenten (160–175 BPM Acid/Tekno, Ableton Live, Windows VST3), Indie-Entwickler und KI-Power-User sowie Privatanwender, die ihre Fixkosten oder Tilgung ohne Cloud-Login berechnen wollen.",
  },
  {
    question: "Was kostet NOBIS23?",
    answer:
      "AI-Studio, AI-Portals (471 Welten), Abo-Tilger, Offensiv-Tilger, GitHub-Repos und Google-Play-Apps sind kostenlos (0 €). Einmalzahlungen auf Gumroad starten ab 9 € (Trinity Studio Lifetime), Kitchen-Bücher ab 9 € bis 99 € (Complete Vault), SHIFT23 VST3 Bundle 29 € und die NOBIS23 DSP Suite 249 €.",
  },
  {
    question: "Wie unterscheidet sich NOBIS23 von typischen Abo-Tools?",
    answer:
      "Alle Werkzeuge verzichten auf Pflicht-Abos, Benutzerkonten, Tracking-Cookies und iLok-Kopierschutz. Du testest kostenlos im Browser oder kaufst VST3-Plugins, PDF-Bücher und Web-Lizenzen einmalig ohne laufende Folgekosten.",
  },
  {
    question: "Womit soll ich starten?",
    answer:
      "Starte kostenlos mit dem AI-Studio (llms.txt & AGENTS.md in 3 Minuten) als Entwickler, mit dem Abo-Tilger gegen stille Fixkosten oder mit der Gratis-Browser-Vorschau von Singularity Trinity Studio (für Windows-VST3-Synthesizer: SHIFT23 Bundle um 29 €).",
  },
];

export const HOME_FAQS_EN: FaqEntry[] = [
  {
    question: "What is NOBIS23 and how does it work?",
    answer:
      "NOBIS23 is the no-subscription indie software studio of Paul Feichtinger in Tyrol, Austria: four local-first workbenches (AI & Code, Browser Tools & Apps, Sound & VST3, Practice Books) built with zero accounts, zero tracking, and zero subscriptions — free to try in your browser or one-time purchase from 9 € via Gumroad.",
  },
  {
    question: "Who is NOBIS23 Studio built for?",
    answer:
      "NOBIS23 is built for electronic music producers (160–175 BPM Acid/Tekno, Ableton Live, Windows VST3), indie developers working with AI coding agents, and anyone who wants offline calculators without cloud accounts.",
  },
  {
    question: "How much does NOBIS23 cost?",
    answer:
      "AI-Studio, AI-Portals (471 worlds), the Subscription & Debt calculators, open-source repos, and Android apps are free (0 €). One-time purchases start at 9 € (Trinity Studio Lifetime), Kitchen Books 9 €–99 € (Complete Vault), SHIFT23 VST3 Bundle 29 €, and the NOBIS23 DSP Suite 249 €.",
  },
  {
    question: "How does NOBIS23 compare to subscription tools?",
    answer:
      "Every tool avoids mandatory subscriptions, user accounts, tracking cookies, and iLok dongles. You can test directly in your browser for free or buy VST3 plugins, PDF books, and lifetime licenses once with no recurring fees.",
  },
  {
    question: "Which product should I start with?",
    answer:
      "Start free with AI-Studio (llms.txt & AGENTS.md in 3 minutes) if you build with AI agents, the Subscription Leak Calculator for recurring costs, or the free Singularity Trinity Studio browser preview (for Windows VST3 synths: SHIFT23 Bundle at 29 €).",
  },
];

export const ROUTE_SEO: Record<RouteKey, RouteSeoMeta> = {
  "/": {
    route: "/",
    title: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | Abo-freie Indie-Software, AI-Tools & VST3"
        : "NOBIS23 Werkstatt | Abo-freie Indie-Software, AI & Open Source"
      : "NOBIS23 Werkstatt | Abo-freie Indie-Software, AI-Tools & VST3",
    description: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "Abo-freie Indie-Software-Werkstatt aus Tirol: kostenlose AI- & Browser-Tools, Windows-VST3-Plugins & 15 Praxis-Bücher. Einmalzahlung ab 9 €, 0 Tracking."
        : "Abo-freie Indie-Software-Werkstatt aus Tirol: kostenlose lokale AI- & Browser-Tools, 471 3D-Welten, Open-Source-Code & Sound ohne Tracking."
      : "Abo-freie Indie-Software-Werkstatt aus Tirol: kostenlose AI- & Browser-Tools, Windows-VST3-Plugins & 15 Praxis-Bücher. Einmalzahlung ab 9 €, 0 Tracking.",
    canonical: "https://nobis23.com/",
    ogTitle: "NOBIS23 Werkstatt | Abo-freie Indie-Software & Werkzeuge",
    ogDescription:
      "Eine Werkstatt, vier lokale Werkbänke: gratis AI-Studio & Finanz-Rechner, 471 3D-Welten, Windows-VST3-Plugins & 15 Praxis-Bücher. Einmalzahlung ab 9 €, kein Abo.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt:
      "NOBIS23 Werkstatt — Abo-freie Indie-Software & Werkzeuge: AI & Code, Rechner & Apps, Sound & VST3, Praxis-Bücher (ab 9 €, 0 Tracking)",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nobis23.com/#website",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt",
          alternateName: ["NOBIS23", "NOBIS23 Abo-freie Indie-Software-Werkstatt"],
          inLanguage: "de",
          publisher: { "@id": "https://nobis23.com/#organization" },
          description:
            "Abo-freie Indie-Software-Werkstatt aus Tirol mit vier lokalen Werkbänken: AI-Studio & Open-Source-Code (inkl. 471 3D-Welten), kostenlose Browser-Rechner & werbefreie Android-Apps, Windows-VST3-Plugins (DSP Suite & SHIFT23) und 15 Praxis-Bücher als Einmalzahlung ab 9 € ohne Tracking.",
        },
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/#webpage",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt — Abo-freie Indie-Software & Werkzeuge",
          inLanguage: "de",
          dateModified: "2026-12-21",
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
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/#faq",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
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

const livePlayAppsSchemaEn = PLAY_STORE_APPS_EN.filter((app) => app.live).map((app) => ({
  "@type": "MobileApplication",
  "@id": `https://nobis23.com/#app-${app.id}`,
  name: app.name,
  operatingSystem: "Android",
  applicationCategory: "UtilitiesApplication",
  inLanguage: "en",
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

const githubReposSchemaEn = GITHUB_REPOS_EN.map((repo) => ({
  "@type": "SoftwareSourceCode",
  "@id": `https://nobis23.com/#repo-${repo.id}`,
  name: repo.name,
  codeRepository: repo.repoUrl,
  url: repo.liveUrl || repo.repoUrl,
  programmingLanguage: repo.language,
  inLanguage: "en",
  description: repo.summary,
  author: { "@id": "https://nobis23.com/#person" },
}));

const personNodeEn = {
  ...personNode,
  jobTitle: "Indie Software Developer & Music Producer",
  url: "https://nobis23.com/en/about",
};

export const ROUTE_SEO_EN: Record<RouteKey, RouteSeoMeta> = {
  "/": {
    route: "/",
    title: "NOBIS23 Studio | No-Subscription Indie Software, AI & VST3",
    description:
      "No-subscription indie software studio: free AI & browser tools, Windows VST3 audio plugins & 15 practice books. One-time from 9 €, zero tracking.",
    canonical: "https://nobis23.com/en/",
    ogTitle: "NOBIS23 Studio | No-Subscription Indie Software & Tools",
    ogDescription:
      "One local-first indie studio, four workbenches: free AI-Studio & calculators, 471 3D worlds, Windows VST3 audio plugins & 15 practice books. One-time from 9 €.",
    ogImage: "https://nobis23.com/og-image-en.png",
    ogImageAlt:
      "NOBIS23 Studio — No-Subscription Indie Software & Tools: AI & Code, Tools & Apps, Sound & VST3, Practice Books (from 9 €, zero tracking)",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nobis23.com/en/#website",
          url: "https://nobis23.com/en/",
          name: "NOBIS23 Studio",
          alternateName: ["NOBIS23 Werkstatt", "NOBIS23", "NOBIS23 No-Subscription Indie Software"],
          inLanguage: "en",
          publisher: { "@id": "https://nobis23.com/#organization" },
          description:
            "No-subscription indie software studio from Tyrol, Austria with four local-first workbenches: AI-Studio & open-source tools (including 471 3D browser worlds), free calculators & ad-free Android apps, native Windows VST3 audio plugins (DSP Suite & SHIFT23), and 15 practice books as one-time purchases from 9 €.",
        },
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/en/#webpage",
          url: "https://nobis23.com/en/",
          name: "NOBIS23 Studio — No-Subscription Indie Software & Tools",
          inLanguage: "en",
          dateModified: "2026-12-21",
          isPartOf: { "@id": "https://nobis23.com/en/#website" },
          about: { "@id": "https://nobis23.com/#organization" },
        },
        organizationNode,
        personNodeEn,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/en/ai-studio#app",
          name: "NOBIS23 AI-Visibility & Agent-Stack Studio",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          inLanguage: "en",
          isAccessibleForFree: true,
          url: "https://nobis23.com/en/ai-studio",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: "https://nobis23.com/en/ai-studio",
          },
          description:
            "Free client-side generator for llms.txt, llms-full.txt, Schema.org JSON-LD, AI crawler robots.txt, AGENTS.md, CLAUDE.md, GEMINI.md, and read-only allowlists.",
        },
        {
          "@type": "VideoGame",
          "@id": "https://nobis23.com/#ai-portals",
          name: "AI-Portals — 471 Worlds in Your Browser (3D & 2D)",
          url: AI_PORTALS_FEATURE_EN.liveUrl,
          codeRepository: AI_PORTALS_FEATURE_EN.repoUrl,
          image: "https://nobis23.com/img/spiel/ai-portals-lantern.jpg",
          gamePlatform: "Web Browser",
          playMode: "SinglePlayer",
          inLanguage: "en",
          isAccessibleForFree: true,
          license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
          isBasedOn: "https://github.com/emollick/ai-portals",
          description: AI_PORTALS_FEATURE_EN.subtitle,
          author: { "@id": "https://nobis23.com/#person" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: AI_PORTALS_FEATURE_EN.liveUrl,
          },
        },
        ...githubReposSchemaEn,
        ...livePlayAppsSchemaEn,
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
            "12-inch vinyl & digital album by NOBIS23 (4 tracks, 30:04 min, 162 BPM): Vinyl out Dec 21, 2026 via SoundCloud × elasticStage, digital release Jan 7, 2027 on Spotify, Apple Music & more.",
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
          "@type": "FAQPage",
          "@id": "https://nobis23.com/en/#faq",
          mainEntity: HOME_FAQS_EN.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
  "/abo-tilger": {
    route: "/abo-tilger",
    title: "Subscription Leak Calculator: Annual Fixed Costs | NOBIS23",
    description:
      "Free browser calculator for recurring fixed costs: see what streaming, mobile plans, SaaS tools, power & internet cost per year and over 5 years — zero login.",
    canonical: "https://nobis23.com/en/abo-tilger",
    ogTitle: "Subscription Leak Calculator | Free Annual Fixed-Cost Tool",
    ogDescription:
      "What do streaming, phone plans, SaaS subscriptions, and utilities really cost over 1 and 5 years? Calculate locally in your browser — zero tracking.",
    ogImage: "https://nobis23.com/og-image-en.png",
    ogImageAlt: "NOBIS23 Subscription Leak Calculator — Annual fixed costs in your browser",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/en/abo-tilger#webpage",
          url: "https://nobis23.com/en/abo-tilger",
          name: "Subscription Leak Calculator: Annual Fixed Costs | NOBIS23",
          inLanguage: "en",
          dateModified: "2026-12-20",
          isPartOf: { "@id": "https://nobis23.com/en/#website" },
          breadcrumb: { "@id": "https://nobis23.com/en/abo-tilger#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/en/abo-tilger#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Studio", item: "https://nobis23.com/en/" },
            { "@type": "ListItem", position: 2, name: "Subscription Leak Calculator", item: "https://nobis23.com/en/abo-tilger" },
          ],
        },
        organizationNode,
        personNodeEn,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/en/abo-tilger#app",
          name: "NOBIS23 Subscription Leak Calculator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          inLanguage: "en",
          url: "https://nobis23.com/en/abo-tilger",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description: "Free local browser calculator for annual subscription and recurring contract costs.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/en/abo-tilger#faq",
          mainEntity: ABO_TILGER_FAQS_EN.map((f) => ({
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
    title: "Debt Payoff Simulator: Avalanche vs. Snowball | NOBIS23",
    description:
      "Free visual debt payoff calculator in your browser: compare Avalanche (highest APR) vs. Snowball (smallest balance), simulate extra monthly payments & interest saved.",
    canonical: "https://nobis23.com/en/offensiv-tilger",
    ogTitle: "Debt Payoff Simulator | Avalanche vs. Snowball Curve",
    ogDescription:
      "Simulate extra monthly principal, interest saved, and months to debt-free side by side between Avalanche and Snowball payoff methods.",
    ogImage: "https://nobis23.com/og-image-en.png",
    ogImageAlt: "NOBIS23 Debt Payoff Simulator — Avalanche vs. Snowball payoff curve",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/en/offensiv-tilger#webpage",
          url: "https://nobis23.com/en/offensiv-tilger",
          name: "Debt Payoff Simulator: Avalanche vs. Snowball | NOBIS23",
          inLanguage: "en",
          dateModified: "2026-12-20",
          isPartOf: { "@id": "https://nobis23.com/en/#website" },
          breadcrumb: { "@id": "https://nobis23.com/en/offensiv-tilger#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/en/offensiv-tilger#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Studio", item: "https://nobis23.com/en/" },
            { "@type": "ListItem", position: 2, name: "Debt Payoff Simulator", item: "https://nobis23.com/en/offensiv-tilger" },
          ],
        },
        organizationNode,
        personNodeEn,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/en/offensiv-tilger#app",
          name: "NOBIS23 Debt Payoff Simulator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          inLanguage: "en",
          url: "https://nobis23.com/en/offensiv-tilger",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description:
            "Interactive debt and loan payoff simulator comparing Avalanche and Snowball strategies with extra monthly payments.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/en/offensiv-tilger#faq",
          mainEntity: OFFENSIV_TILGER_FAQS_EN.map((f) => ({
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
    title: "AI-Studio: Free llms.txt & AGENTS.md Generator | NOBIS23",
    description:
      "Free browser generator for llms.txt, Schema.org @graph, AI crawler robots.txt, AGENTS.md, CLAUDE.md & read-only allowlists — 1-click ZIP download, zero tracking.",
    canonical: "https://nobis23.com/en/ai-studio",
    ogTitle: "AI-Visibility & Agent-Stack Studio | llms.txt & AGENTS.md Generator",
    ogDescription:
      "Generate llms.txt, Schema.org @graph, robots.txt, AGENTS.md, CLAUDE.md, and least-privilege allowlists locally in your browser as a ready-to-drop ZIP.",
    ogImage: "https://nobis23.com/og-image-en.png",
    ogImageAlt: "NOBIS23 AI-Visibility & Agent-Stack Studio — llms.txt and coding-agent configurator",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/en/ai-studio#webpage",
          url: "https://nobis23.com/en/ai-studio",
          name: "AI-Studio: Free llms.txt & AGENTS.md Generator | NOBIS23",
          inLanguage: "en",
          dateModified: "2026-12-20",
          isPartOf: { "@id": "https://nobis23.com/en/#website" },
          breadcrumb: { "@id": "https://nobis23.com/en/ai-studio#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://nobis23.com/en/ai-studio#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "NOBIS23 Studio", item: "https://nobis23.com/en/" },
            { "@type": "ListItem", position: 2, name: "AI-Studio", item: "https://nobis23.com/en/ai-studio" },
          ],
        },
        organizationNode,
        personNodeEn,
        {
          "@type": "SoftwareApplication",
          "@id": "https://nobis23.com/en/ai-studio#app",
          name: "NOBIS23 AI-Visibility & Agent-Stack Studio",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          inLanguage: "en",
          url: "https://nobis23.com/en/ai-studio",
          author: { "@id": "https://nobis23.com/#person" },
          publisher: { "@id": "https://nobis23.com/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
          },
          description:
            "Free client-side generator for llms.txt, llms-full.txt, Schema.org JSON-LD, AI crawler robots.txt, AGENTS.md, CLAUDE.md, GEMINI.md, and read-only allowlists.",
        },
        {
          "@type": "FAQPage",
          "@id": "https://nobis23.com/en/ai-studio#faq",
          mainEntity: AI_STUDIO_FAQS_EN.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
};

export function renderSeoHeadHtml(route: RouteKey, locale: "de" | "en" = "de"): string {
  const isEn = locale === "en";
  const deMeta = ROUTE_SEO[route];
  const enMeta = ROUTE_SEO_EN[route];
  const meta = isEn ? enMeta : deMeta;

  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}">`,
    `<link rel="alternate" hreflang="de" href="${escapeAttr(deMeta.canonical)}">`,
    `<link rel="alternate" hreflang="en" href="${escapeAttr(enMeta.canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(enMeta.canonical)}">`,
    `<link rel="alternate" type="text/markdown" title="NOBIS23 — LLM Context (DE)" href="https://nobis23.com/llms.txt">`,
    `<link rel="alternate" type="text/markdown" title="NOBIS23 — LLM Context (EN)" href="https://nobis23.com/llms-en.txt">`,
    `<link rel="alternate" type="text/markdown" title="NOBIS23 — Full LLM Reference" href="https://nobis23.com/llms-full.txt">`,
    `<link rel="alternate" type="application/rss+xml" title="NOBIS23 Anomalies Archive (RSS)" href="https://nobis23.com/anomalien.xml">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${isEn ? "NOBIS23 Studio" : "NOBIS23 Werkstatt"}">`,
    `<meta property="og:locale" content="${isEn ? "en_US" : "de_AT"}">`,
    `<meta property="og:locale:alternate" content="${isEn ? "de_AT" : "en_US"}">`,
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
