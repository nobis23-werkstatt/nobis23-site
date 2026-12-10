import { PLAY_STORE_APPS, PLAY_STORE_DEVELOPER_URL } from "../config/apps.config";
import { GUMROAD_LIVE, SHOWCASE_MODE } from "../config/monetization.config";

export type RouteKey = "/" | "/abo-tilger" | "/offensiv-tilger";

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

export const ROUTE_SEO: Record<RouteKey, RouteSeoMeta> = {
  "/": {
    route: "/",
    title: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | Kitchen-Bücher, Finanz-Rechner, 170 BPM Tekno & Apps"
        : "NOBIS23 Werkstatt | Rechner, Labs, Musik & Bilder"
      : "NOBIS23 Werkstatt | FinTech Apps, MicroFlow AI, 170 BPM Acid Lab & Visuals",
    description: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "Die Werkstatt von NOBIS23: 15 PDF-Rezeptbücher für Mix, Mastering, Ableton & KI auf Gumroad, kostenlose Finanz-Rechner (Abo-Tilger & Offensiv-Tilger), Android-Apps bei Google Play und 170-BPM-Acid-Tekno."
        : "Die Werkstatt von NOBIS23: kostenlose Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren (HOLON und KYBALION), Musik mit 170 BPM und Bilder. Alles direkt im Browser, ohne Anmeldung."
      : "NOBIS23 Werkstatt — Digital-Atelier für FinTech-Tools (Abo-Tilger & Offensiv-Tilger), B2B KI-Automatisierung (MicroFlow Suite), 170 BPM Acid Techno / DnB & Ableton Racks sowie Anime-Visuals.",
    canonical: "https://nobis23.com/",
    ogTitle: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | Kitchen-Bücher, Finanz-Rechner, 170 BPM Tekno & Apps"
        : "NOBIS23 Werkstatt | Rechner, Labs, Musik & Bilder"
      : "NOBIS23 Werkstatt | Digital-Atelier für FinTech, AI Workflows & 170 BPM Acid Lab",
    ogDescription: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "15 Kitchen-Bücher auf Gumroad, kostenlose Finanz-Rechner im Browser, werbefreie Android-Apps bei Google Play, 170-BPM-Tekno und Artworks."
        : "Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren, Musik mit 170 BPM und Bilder. Kostenlos und ohne Anmeldung."
      : "Vier Werkstatt-Sektoren unter einem Dach: FinTech PWAs (/abo-tilger & /offensiv-tilger), MicroFlow B2B AI-Automation, Sound & Ableton Lab (NOBIS23 / Mind Shift / MentalShift23) und Visual Lab.",
    ogImage: "https://nobis23.com/og-image.png",
    ogImageAlt: "NOBIS23 Werkstatt — Code, Cashflow & 170 BPM Tekno aus Tirol",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nobis23.com/#website",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt",
          inLanguage: "de",
          publisher: { "@id": "https://nobis23.com/#organization" },
          description: SHOWCASE_MODE
            ? GUMROAD_LIVE
              ? "Werkstatt aus Tirol: 15 PDF-Rezeptbücher auf Gumroad, kostenlose Finanz-Rechner, werbefreie Android-Apps, 170-BPM-Tekno und Bilder."
              : "Werkstatt aus Tirol: Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren, Musik mit 170 BPM und Bilder."
            : "Digital-Atelier für FinTech PWAs, MicroFlow B2B AI-Workflows, 170 BPM Acid Techno / DnB, Ableton Racks und Cyber-Anime Visuals.",
        },
        {
          "@type": "WebPage",
          "@id": "https://nobis23.com/#webpage",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt — Code, Cashflow & Tekno",
          inLanguage: "de",
          dateModified: "2026-12-10",
          isPartOf: { "@id": "https://nobis23.com/#website" },
          about: { "@id": "https://nobis23.com/#organization" },
        },
        {
          "@type": "Organization",
          "@id": "https://nobis23.com/#organization",
          name: "NOBIS23 Werkstatt",
          alternateName: ["NOBIS23", "Paul Solutions"],
          url: "https://nobis23.com/",
          logo: "https://nobis23.com/apple-touch-icon.png",
          founder: { "@id": "https://nobis23.com/#person" },
          sameAs: [
            "https://open.spotify.com/artist/7at12xzRatvgeR29oi60it",
            "https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3",
            "https://soundcloud.com/nobis23",
            "https://soundcloud.com/mentalshift23",
            "https://nobis23.gumroad.com",
            PLAY_STORE_DEVELOPER_URL,
            "https://github.com/paul1064",
            "https://github.com/nobis23-werkstatt",
          ],
        },
        {
          "@type": "Person",
          "@id": "https://nobis23.com/#person",
          name: "Paul Feichtinger",
          alternateName: ["NOBIS23", "Widerspruch23", "mentalshift23"],
          url: "https://nobis23.com/",
        },
        ...livePlayAppsSchema,
        {
          "@type": "MusicRecording",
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
    title: "Abo-Tilger: Jährliche Abo-Kosten & Fixkosten berechnen | NOBIS23 Werkstatt",
    description:
      "Kostenloser Abo-Kosten-Rechner im Browser: Berechne deine jährlichen Fixkosten für Streaming, Mobilfunk, Software sowie Strom & Internet ohne Anmeldung und sieh dein Einsparpotenzial sofort.",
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
          name: "Abo-Tilger: Jährliche Abo-Kosten & Fixkosten berechnen | NOBIS23 Werkstatt",
          inLanguage: "de",
          dateModified: "2026-12-10",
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
    title: "Offensiv-Tilger: Schulden-Tilgungsrechner (Lawine vs. Schneeball) | NOBIS23",
    description:
      "Kostenloser Tilgungsrechner im Browser: Vergleiche Lawinen- und Schneeball-Methode visuell als Kurve, simuliere monatliche Sondertilgungen und sieh gesparte Zinsen & Monate bis zur Schuldenfreiheit.",
    canonical: "https://nobis23.com/offensiv-tilger",
    ogTitle: "Offensiv-Tilger | Schulden-Tilgungsrechner (Lawine vs. Schneeball)",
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
          name: "Offensiv-Tilger: Schulden-Tilgungsrechner (Lawine vs. Schneeball) | NOBIS23",
          inLanguage: "de",
          dateModified: "2026-12-10",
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
    `<meta name="twitter:title" content="${escapeAttr(meta.ogTitle)}">`,
    `<meta name="twitter:description" content="${escapeAttr(meta.ogDescription)}">`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}">`,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}">`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join("\n  ");
}
