import { GUMROAD_LIVE, SHOWCASE_MODE } from "../config/monetization.config";

export type RouteKey = "/" | "/abo-tilger" | "/offensiv-tilger";

export interface RouteSeoMeta {
  route: RouteKey;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

export const ROUTE_SEO: Record<RouteKey, RouteSeoMeta> = {
  "/": {
    route: "/",
    title: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | Kitchen-Bücher, Rechner, 170 BPM Tekno & Apps"
        : "NOBIS23 Werkstatt | Rechner, Labs, Musik & Bilder"
      : "NOBIS23 Werkstatt | FinTech Apps, MicroFlow AI, 170 BPM Acid Lab & Visuals",
    description: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "Die Werkstatt von NOBIS23: 15 PDF-Rezeptbücher für Mix, Mastering, Ableton & KI auf Gumroad, kostenlose Finanz-Rechner (Abo-Tilger & Offensiv-Tilger), Android-Apps, 170-BPM-Acid-Tekno und Artworks."
        : "Die Werkstatt von NOBIS23: kostenlose Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren (HOLON und KYBALION), Musik mit 170 BPM und Bilder. Alles direkt im Browser, ohne Anmeldung."
      : "NOBIS23 Werkstatt — Digital-Atelier für FinTech-Tools (Abo-Tilger & Offensiv-Tilger), B2B KI-Automatisierung (MicroFlow Suite), 170 BPM Acid Techno / DnB & Ableton Racks sowie Anime-Visuals.",
    canonical: "https://nobis23.com/",
    ogTitle: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "NOBIS23 Werkstatt | Kitchen-Bücher, Rechner, 170 BPM Tekno & Apps"
        : "NOBIS23 Werkstatt | Rechner, Labs, Musik & Bilder"
      : "NOBIS23 Werkstatt | Digital-Atelier für FinTech, AI Workflows & 170 BPM Acid Lab",
    ogDescription: SHOWCASE_MODE
      ? GUMROAD_LIVE
        ? "15 Kitchen-Bücher auf Gumroad, kostenlose Finanz-Rechner im Browser, Android-Apps, Musik mit 170 BPM und Bilder."
        : "Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren, Musik mit 170 BPM und Bilder. Kostenlos und ohne Anmeldung."
      : "Vier Werkstatt-Sektoren unter einem Dach: FinTech PWAs (/abo-tilger & /offensiv-tilger), MicroFlow B2B AI-Automation, Sound & Ableton Lab (NOBIS23 / Mind Shift / MentalShift23) und Visual Lab.",
    ogImage: "https://nobis23.com/og-image.png",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://nobis23.com/#website",
          url: "https://nobis23.com/",
          name: "NOBIS23 Werkstatt",
          inLanguage: "de",
          description: SHOWCASE_MODE
            ? "Werkstatt aus Tirol: Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren, Musik mit 170 BPM und Bilder."
            : "Digital-Atelier für FinTech PWAs, MicroFlow B2B AI-Workflows, 170 BPM Acid Techno / DnB, Ableton Racks und Cyber-Anime Visuals.",
        },
        {
          "@type": "Organization",
          "@id": "https://nobis23.com/#organization",
          name: "NOBIS23 Werkstatt",
          url: "https://nobis23.com/",
          logo: "https://nobis23.com/apple-touch-icon.png",
          sameAs: [
            "https://open.spotify.com/artist/7at12xzRatvgeR29oi60it",
            "https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3",
            "https://soundcloud.com/nobis23",
            "https://soundcloud.com/mentalshift23",
            "https://nobis23.gumroad.com",
          ],
        },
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
    title: "Abo-Tilger & Abo-Leck-Rechner | Jährliche Fixkosten senken | NOBIS23 Werkstatt",
    description:
      "Interaktiver Abo-Leck-Rechner: Entdecke versteckte Fixkosten bei Streaming, Mobilfunk, Software sowie Strom & Internet, berechne deine Jahres-Ersparnis sofort und rechne im Financial Freedom Cockpit weiter.",
    canonical: "https://nobis23.com/abo-tilger",
    ogTitle: "Abo-Tilger | Beispielrechner für Abo-Kosten",
    ogDescription:
      "Ein Rechenbeispiel: Was kosten Streaming, Handy, Software und Strom im Jahr? Direkt im Browser, ohne Anmeldung.",
    ogImage: "https://nobis23.com/og-image.png",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "NOBIS23 Abo-Tilger",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: "https://nobis23.com/abo-tilger",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      description:
        "Kostenloser Beispielrechner für Abo-Kosten.",
    },
  },
  "/offensiv-tilger": {
    route: "/offensiv-tilger",
    title: "Offensiv-Tilger | Schneeball- vs. Lawinen-Prinzip Simulation | NOBIS23 Werkstatt",
    description:
      "Interaktive Tilgungs-Simulation: Vergleiche Schneeball- und Lawinen-Prinzip visuell in Echtzeit, sieh, wie viele Monate und wie viel Zinsen der Unterschied ausmacht.",
    canonical: "https://nobis23.com/offensiv-tilger",
    ogTitle: "Offensiv-Tilger | Visuelle Tilgungs-Simulation (Schneeball vs. Lawine)",
    ogDescription:
      "Simuliere Sondertilgungen, Zinslast und Monate bis zur vollständigen Schuldenfreiheit im direkten Methoden-Vergleich.",
    ogImage: "https://nobis23.com/og-image.png",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "NOBIS23 Offensiv-Tilger",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: "https://nobis23.com/offensiv-tilger",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      description:
        "Vergleich von Schneeball- und Lawinen-Methode beim Abzahlen von Schulden.",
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
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="NOBIS23 Werkstatt">`,
    `<meta property="og:locale" content="de_AT">`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}">`,
    `<meta property="og:title" content="${escapeAttr(meta.ogTitle)}">`,
    `<meta property="og:description" content="${escapeAttr(meta.ogDescription)}">`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(meta.ogTitle)}">`,
    `<meta name="twitter:description" content="${escapeAttr(meta.ogDescription)}">`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}">`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`,
  ].join("\n  ");
}
