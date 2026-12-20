/**
 * ZENTRALE MONETARISIERUNGS- & PARTNER-KONFIGURATION (nobis23.com)
 * -----------------------------------------------------------------
 * Alle Stripe-/Gumroad-Checkout-URLs, B2B-Buchungslinks, PWA-Ziele,
 * Affiliate-Partner-Slots, Cashback-Hinweise und UTM-Tracking-Parameter
 * werden ausschließlich in dieser Datei gepflegt.
 *
 * Tipp für Produktion (Netlify Dashboard -> Site configuration -> Environment variables):
 * Hinterlege die VITE_*-Variablen aus `.env.example` oder ersetze die
 * `https://...PLACEHOLDER_...`-Fallbacks direkt unten.
 */

function readEnv(key: string, fallback: string): string {
  // 1. Vite / Browser / Build-Time import.meta.env
  if (typeof import.meta !== "undefined" && import.meta.env && key in import.meta.env) {
    const val = (import.meta.env as Record<string, string | undefined>)[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  // 2. Node SSR process.env
  if (typeof process !== "undefined" && process.env && process.env[key]) {
    const val = process.env[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  return fallback;
}

function readBoolEnv(key: string, fallback: boolean): boolean {
  const raw = readEnv(key, "");
  if (!raw) return fallback;
  const normalized = raw.toLowerCase();
  if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
  if (normalized === "false" || normalized === "0" || normalized === "no") return false;
  return fallback;
}

/**
 * ZENTRALES PORTFOLIO- & SHOWCASE-FEATURE-FLAG
 * - `true` (Default): Rechtssicherer, nicht-kommerzieller Portfolio- & Showcase-Modus
 *   (keine Preise, keine USt.-/Kauf-Angaben, keine Checkout- oder Affiliate-Links).
 * - `false` (`VITE_SHOWCASE_MODE=false`): Voller Monetarisierungs-Modus aktiv.
 */
export const SHOWCASE_MODE: boolean = readBoolEnv("VITE_SHOWCASE_MODE", false);

/**
 * GUMROAD-SHOP-SCHALTER (15 Kitchen-Bücher, 4 Spar-Bundles & freigegebene Gumroad-Downloads)
 * - `true` (Default): Alle 15 Kitchen-Bücher, 4 Bundles und echte Gumroad-Produkte sind aktiv kaufbar.
 * - `false` (`VITE_GUMROAD_LIVE=false`): Kauf-Verweise auf der Startseite ausgeblendet.
 */
export const GUMROAD_LIVE: boolean = readBoolEnv("VITE_GUMROAD_LIVE", true);

export const GUMROAD_SHOP_URL = "https://nobis23.gumroad.com";
export const GUMROAD_SUBSCRIBE_URL = "https://nobis23.gumroad.com/subscribe";

export function isPlaceholderUrl(url: string): boolean {
  return !url || /PLACEHOLDER_|partner\.example\.com/i.test(url);
}

export interface KitchenBookBundle {
  id: string;
  title: string;
  subtitle: string;
  booksCountLabel: string;
  savingsBadge: string;
  price: string;
  listValue: string;
  featured?: boolean;
  gumroadUrl: string;
}

export const KITCHEN_BOOK_BUNDLES: KitchenBookBundle[] = [
  {
    id: "complete-kitchen-vault",
    title: "The Complete Kitchen Vault",
    subtitle: "Alle 15 PDF-Rezeptbücher (Studio, Mix, Master, DAW, Python & KI)",
    booksCountLabel: "15 PDFs",
    savingsBadge: "−59 % · Komplett",
    price: "99 €",
    listValue: "242,99 €",
    featured: true,
    gumroadUrl: "https://nobis23.gumroad.com/l/complete-kitchen-vault",
  },
  {
    id: "mix-master-kitchen-bundle",
    title: "Finish, Mix & Master Bundle",
    subtitle: "Finish, Arrangement, Mix, Mastering & Release",
    booksCountLabel: "5 PDFs",
    savingsBadge: "−39 %",
    price: "49 €",
    listValue: "80 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mix-master-kitchen-bundle",
  },
  {
    id: "synth-daw-kitchen-bundle",
    title: "Synth & DAW Studio Bundle",
    subtitle: "Sound Design, Ableton Live 12, REAPER, Linux & Producer",
    booksCountLabel: "5 PDFs",
    savingsBadge: "−42 %",
    price: "45 €",
    listValue: "77 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/synth-daw-kitchen-bundle",
  },
  {
    id: "ai-script-kitchen-bundle",
    title: "AI, Script & Terminal Bundle",
    subtitle: "Mother of God, Python-Skripte, 60 Prompts & Suno",
    booksCountLabel: "4 PDFs",
    savingsBadge: "−43 %",
    price: "39 €",
    listValue: "69 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/ai-script-kitchen-bundle",
  },
];

export interface FeaturedKitchenBook {
  id: string;
  title: string;
  badge: string;
  price: string;
  gumroadUrl: string;
}

export const FEATURED_KITCHEN_BOOKS: FeaturedKitchenBook[] = [
  {
    id: "finish-kitchen",
    title: "The Finish Kitchen",
    badge: "★ Einstieg · 17 S.",
    price: "10 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/finish-kitchen",
  },
  {
    id: "mix-kitchen",
    title: "The Mix Kitchen",
    badge: "★ Mix-Retter",
    price: "19 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mix-kitchen",
  },
  {
    id: "ableton-kitchen",
    title: "The Ableton Kitchen",
    badge: "★ Live 12 Praxis",
    price: "17 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/ableton-kitchen",
  },
  {
    id: "mastering-kitchen",
    title: "The Mastering Kitchen",
    badge: "★ LUFS & Master",
    price: "19 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mastering-kitchen",
  },
];

export { HOLON_URL, KYBALION_URL, isExternalLabUrl } from "./labs.config";

export interface TrackingParams {
  utmSource: string;
  utmMedium: string;
  defaultCampaign: string;
  partnerSubId: string;
}

export const TRACKING_CONFIG: TrackingParams = {
  utmSource: readEnv("VITE_UTM_SOURCE", "nobis23.com"),
  utmMedium: readEnv("VITE_UTM_MEDIUM", "werkstatt_hub"),
  defaultCampaign: readEnv("VITE_UTM_DEFAULT_CAMPAIGN", "nobis23_2026"),
  partnerSubId: readEnv("VITE_AFFILIATE_SUBID", "n23_werkstatt"),
};

export type UseCaseTag = "Lead-Gen" | "Daten-Pipeline" | "KI-Agenten";

export interface MicroFlowTierConfig {
  id: "workflow-audit" | "microflow-setup" | "custom-agent-system";
  stepCode: string;
  name: string;
  tagline: string;
  priceLabel: string;
  billingNote: string;
  turnaround: string;
  featured?: boolean;
  ctaLabel: string;
  checkoutOrBookingUrl: string;
  recommendedTags: UseCaseTag[];
  deliverables: string[];
  showcaseBadge: string;
  showcaseFocus: string;
  showcaseStack: string;
  showcaseDeliverables: string[];
}

export interface DigitalVaultProduct {
  id:
    | "singularity-trinity-studio"
    | "nobis23-dsp-suite"
    | "acid-170-rack"
    | "modular-agent-blueprint"
    | "shift23-vst-bundle"
    | "frequenzlabor-2";
  code: string;
  title: string;
  subtitle: string;
  priceBadge: string;
  licenseNote: string;
  categoryBadge: string;
  checkoutUrl: string;
  ctaLabel: string;
  audioPreviewSrc?: string;
  audioPreviewLabel?: string;
  secondaryAudioPreviewSrc?: string;
  features: string[];
  showcaseStatusBadge: string;
  showcaseFooterNote: string;
  showcaseFeatures: string[];
}

export type PartnerCategory = "energy-internet" | "mobile-stream" | "refinance-credit" | "cashback-account";

export interface PartnerOfferConfig {
  id: string;
  category: PartnerCategory;
  badge: string;
  partnerName: string;
  headline: string;
  description: string;
  highlightMetric: string;
  cashbackNotice: string;
  ctaLabel: string;
  affiliateUrl: string;
}

/* ============================================================================
 * 1. B2B HIGH-TICKET: MICROFLOW SUITE & CUSTOM AI WORKFLOWS
 * ============================================================================ */
export const MICROFLOW_CONTACT = {
  inquiryEmail: readEnv("VITE_B2B_INQUIRY_EMAIL", "mintpaul93@gmail.com"),
  calendarFallbackUrl: readEnv(
    "VITE_B2B_CALENDAR_URL",
    "https://cal.com/nobis23/PLACEHOLDER_STRATEGY_CALL"
  ),
};

export const MICROFLOW_USE_CASE_TAGS: {
  tag: UseCaseTag;
  shortDesc: string;
}[] = [
  {
    tag: "Lead-Gen",
    shortDesc: "Qualifizierung, Enrichment, Outbound-Trigger & CRM-Übergabe",
  },
  {
    tag: "Daten-Pipeline",
    shortDesc: "PII-sichere ETL-Strecken, Shop-/FinOps-CSVs & Echtzeit-Dashboards",
  },
  {
    tag: "KI-Agenten",
    shortDesc: "Autonome Multi-Agenten-Workflows mit Qualitäts-Gate & Prompt-Caching",
  },
];

export const MICROFLOW_TIERS: MicroFlowTierConfig[] = [
  {
    id: "workflow-audit",
    stepCode: "TIER 01 // AUDIT",
    name: "Workflow-Audit",
    tagline: "Technische Engpass-Diagnose & ROI-Blueprint in 72 Stunden",
    priceLabel: "490 €",
    billingNote: "Einmalig zzgl. USt. · 100 % anrechenbar auf Setup",
    turnaround: "Lieferzeit: 3 Werktage",
    ctaLabel: "Audit direkt buchen",
    // HIER ECHTEN STRIPE-CHECKOUT- ODER CAL.COM-PAID-LINK EINTRAGEN:
    checkoutOrBookingUrl: readEnv(
      "VITE_STRIPE_MICROFLOW_AUDIT_URL",
      "https://buy.stripe.com/PLACEHOLDER_MICROFLOW_AUDIT"
    ),
    recommendedTags: ["Lead-Gen", "Daten-Pipeline"],
    deliverables: [
      "90-Minuten Architektur- & Prozess-Röntgen deiner aktuellen Tools",
      "Konkrete Einspar- & Automatisierungs-Rechnung (Zeit + API/SaaS-Kosten)",
      "Abgabefertiger System-Bauplan mit klaren Meilensteinen",
      "Volle Anrechnung des Audit-Preises bei Buchung innerhalb von 30 Tagen",
    ],
    showcaseBadge: "BLUEPRINT 01 // SYSTEM-DIAGNOSE",
    showcaseFocus: "Prozess-Röntgen & Engpass-Architektur",
    showcaseStack: "Stack: Graph-Analyse · Token-Telemetrie · Schnittstellen-Map",
    showcaseDeliverables: [
      "Strukturiertes Architektur- & Prozess-Röntgen bestehender Tool-Landschaften",
      "Messbare Engpass- & Latenz-Bilanzierung über API- und Daten-Strecken",
      "Modularer Ziel-Bauplan mit klaren Schnittstellen- und Sicherheits-Grenzen",
      "Risikofreie Machbarkeits-Bewertung vor jeder produktiven Code-Änderung",
    ],
  },
  {
    id: "microflow-setup",
    stepCode: "TIER 02 // FESTPREIS",
    name: "MicroFlow Setup",
    tagline: "Schlüsselfertige Implementierung eines produktiven Kern-Workflows",
    priceLabel: "1.950 €",
    billingNote: "Garantierter Festpreis zzgl. USt. · kein Abo-Zwang",
    turnaround: "Go-Live in 7–10 Werktagen",
    featured: true,
    ctaLabel: "MicroFlow Setup anfragen",
    // HIER ECHTEN STRIPE-CHECKOUT- ODER DEPOSIT-LINK EINTRAGEN:
    checkoutOrBookingUrl: readEnv(
      "VITE_STRIPE_MICROFLOW_SETUP_URL",
      "https://buy.stripe.com/PLACEHOLDER_MICROFLOW_SETUP"
    ),
    recommendedTags: ["Lead-Gen", "Daten-Pipeline", "KI-Agenten"],
    deliverables: [
      "End-to-End Umsetzung eines definierten Use-Cases (Lead-Gen, Pipeline oder Agent)",
      "Deterministische Fehlerbehandlung, Logging & Alerting ohne Dritt-Lock-in",
      "Prompt-Cache-Härtung für bis zu 85 % geringere laufende LLM-Token-Kosten",
      "Dokumentation, Team-Einweisung & 30 Tage Stabilitäts-Garantie",
    ],
    showcaseBadge: "BLUEPRINT 02 // WORKFLOW-KERN",
    showcaseFocus: "Deterministische End-to-End Pipeline",
    showcaseStack: "Stack: TypeScript · Edge Workers · Prompt-Cache FinOps",
    showcaseDeliverables: [
      "End-to-End Referenz-Architektur für Lead-Gen-, ETL- oder Agenten-Pipelines",
      "Deterministische Fehlerbehandlung, strukturiertes Logging & Schema-Validierung",
      "Byte-stabile Prompt-Cache-Härtung für bis zu 85 % geringeren Token-Verbrauch",
      "Saubere Trennung von Datenebene, Geschäftslogik und externen Adaptern",
    ],
  },
  {
    id: "custom-agent-system",
    stepCode: "TIER 03 // CUSTOM SYSTEM",
    name: "Custom Agent-System",
    tagline: "Maßgeschneiderte Multi-Agenten-Infrastruktur & eigene MCP-Server",
    priceLabel: "ab 4.800 €",
    billingNote: "Projekt-Festpreis nach Scope · dedizierte Architektur",
    turnaround: "Sprint-Auslieferung in 2–4 Wochen",
    ctaLabel: "Architektur-Call sichern",
    // HIER ECHTEN BUCHUNGS- / DISCOVERY-CALL-LINK EINTRAGEN:
    checkoutOrBookingUrl: readEnv(
      "VITE_MICROFLOW_CUSTOM_BOOKING_URL",
      "https://cal.com/nobis23/PLACEHOLDER_CUSTOM_AGENT_SYSTEM"
    ),
    recommendedTags: ["KI-Agenten", "Daten-Pipeline"],
    deliverables: [
      "Mehrstufige Agenten-Orchestrierung mit deterministischem Qualitäts- & Sicherheits-Veto",
      "Eigene MCP-Tools, Datenbank-/ERP-Anbindung & Least-Privilege-Allowlists",
      "On-Premise, Cloudflare Edge oder eigene VPC — volle Code-Hoheit",
      "Persönlicher Architektur-Support & optionale SLA-Wartung",
    ],
    showcaseBadge: "BLUEPRINT 03 // MULTI-AGENTEN",
    showcaseFocus: "Autonome Orchestrierung & MCP-Infrastruktur",
    showcaseStack: "Stack: Multi-Agenten · Custom MCP · Least-Privilege Gate",
    showcaseDeliverables: [
      "Mehrstufige Agenten-Orchestrierung mit deterministischem Qualitäts- & Sicherheits-Veto",
      "Eigene MCP-Server, Datenbank-Anbindung & strikte Least-Privilege-Allowlists",
      "Lauffähig lokal, auf Cloudflare Edge oder in isolierten Cloud-Umgebungen",
      "Reproduzierbare Audit-Trails und automatisierte Selbsttests pro Modul",
    ],
  },
];

/* ============================================================================
 * 2. DIGITAL VAULT: SOFORT-DOWNLOADS (GUMROAD / STRIPE)
 * ============================================================================ */
export const DIGITAL_VAULT_PRODUCTS: DigitalVaultProduct[] = [
  {
    id: "singularity-trinity-studio",
    code: "VAULT // LIVE-SUITE-00",
    title: "Singularity Trinity Studio — Browser Audio, MIDI-ZIP & 16:9 Visualizer",
    subtitle:
      "Die komplette 0-Euro-Install Web-Suite für 170-BPM-Cosmic-Drops: 6 Ableton-MIDI-Tracks + Suno-Prompt als 1-Klick-ZIP, reaktiver 16:9 Live-Visualizer und SI-Arena Release-Gate.",
    priceBadge: "ab 9 €",
    licenseNote: "Kostenlos im Browser testen · Lifetime-Lizenzschlüssel (Studio 9 € · Profi 15 €)",
    categoryBadge: "WEB-STUDIO · LIVE AUF NOBIS23.COM",
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_TRINITY_STUDIO_URL",
      "https://nobis23.gumroad.com/l/trinity-studio"
    ),
    ctaLabel: "Studio Lifetime (9 €)",
    features: [
      "Direkt im Browser auf nobis23.com/trinity-studio startbar — null Installation, 100 % WebAudio & Canvas",
      "Studio Lifetime (9 €): 10 Sound-Presets, 6-Track Ableton MIDI-ZIP, Full WAV & 16:9 Video-Export",
      "Profi Lifetime (15 €): Alle 15 Sounds, unbegrenzte SI-Arena-Runden, CSV-Export & Auto-ZIP",
      "Sofortige Freischaltung direkt im Studio über deinen Gumroad-Lizenzschlüssel (/api/license/verify)",
    ],
    showcaseStatusBadge: "Live Web-Suite",
    showcaseFooterNote: "Direkt im Browser auf nobis23.com/trinity-studio testbar",
    showcaseFeatures: [
      "COSMIC-DROP Engine: 6 Ableton-MIDI-Spuren (Kick, 303 Acid, Arp, Rolling Bass, Psy Bass, Pad) + ZIP",
      "Live-Soundscape World: 16:9 Audio-reaktiver Visualizer + Genie-4 Timeline-Export",
      "SI-Arena: Deterministisches Release-Gate mit Invarianten-Veto & Brier-Kalibrierung",
      "Zero-Dependency Architektur — 100 % Browser-Audio & -Video",
    ],
  },
  {
    id: "nobis23-dsp-suite",
    code: "VAULT // VST3-DSP-04",
    title: "NOBIS23 DSP Suite — 4 Mixing & Mastering VST3s (Windows)",
    subtitle:
      "Vier spezialisierte C++20-VST3-Werkzeuge für 162–170-BPM-Club-Druck: GRAVITY (60-Hz-Fundament & x.25-Rolle), VORTEX (Warehouse-Rumble & DROP-KILL), FRACTURE (963/28-Whip-Snap & 3+1-Mutator) und MONOLITH (−7,0-LUFS-Master mit Sub Shield).",
    priceBadge: "ab 99 € / 249 €",
    licenseNote: "Sofort-Download (Windows x64 VST3) · Kein Abo · Kein iLok · Einzeln ab 99 € oder Suite 249 €",
    categoryBadge: "VST3 DSP SUITE · WINDOWS X64",
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_DSP_SUITE_URL",
      "https://nobis23.gumroad.com/l/nobis23-dsp-suite"
    ),
    ctaLabel: "Complete Suite (249 €)",
    features: [
      "GRAVITY (99 €) & VORTEX (99 €): 60-Hz-Sub-Fundament mit x.25-Rolle-Ducker + gestimmter Beton-Rumble mit < 60 ms DROP-KILL",
      "FRACTURE (99 €) & MONOLITH (149 €): 963/28-Peitschen-Sättigung + −7,0-LUFS-Club-Master mit Sub Shield & Gain-Match A/B",
      "Unter 20 Parameter pro Plugin (sofort Push-2-ready), 4×/8× ADAA, statisch gelinkte Obsidian-Glass-UI",
      "Complete Suite für 249 € (statt 446 €, −44 %) oder als Low-End/Space Duo (199 € / 149 €) auf Gumroad",
    ],
    showcaseStatusBadge: "4× VST3 Suite",
    showcaseFooterNote: "Alle 4 DSP-Plugins & Screenshots auf /plugins",
    showcaseFeatures: [
      "GRAVITY & VORTEX: 60-Hz-Fundament mit Bezier-Ducker + gestimmter Warehouse-Rumble mit DROP-KILL",
      "FRACTURE & MONOLITH: 3-Band-ADAA-Sättigung + −7,0-LUFS Linear-Phase-Master mit Sub Shield",
      "Unter 20 Parameter pro Plugin, 100 % offline ohne Kopierschutz/iLok (Windows x64 VST3)",
      "Einzeln, als Duo oder im 4er-Komplettpaket auf /plugins",
    ],
  },
  {
    id: "acid-170-rack",
    code: "VAULT // AUDIO-01",
    title: "170 BPM Acid & Offbeat Bassline Rack (Ableton Live)",
    subtitle:
      "Phasenstabiles Ableton-Live-12-Instrument- & Effekt-Rack für rollende 170-BPM-Offbeat-Bässe, bissige 303-Lines und DnB-Reese-Druck.",
    priceBadge: "29 €",
    licenseNote: "Sofort-Download (.adg + 24-Bit WAV Stems) · 100 % Royalty-Free",
    categoryBadge: "ABLETON LIVE 12 · AUDIO PREVIEW",
    // HIER ECHTEN GUMROAD- ODER STRIPE-CHECKOUT-LINK EINTRAGEN:
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_ACID_RACK_URL",
      "https://nobis23.gumroad.com/l/PLACEHOLDER_170_BPM_ACID_RACK"
    ),
    ctaLabel: "Sofort-Download sichern",
    audioPreviewSrc: "/audio/shift23/kombi_Kick_FetteKick_Walze.mp3",
    audioPreviewLabel: "170 BPM Kick + Offbeat Bassline Preview",
    secondaryAudioPreviewSrc: "/audio/shift23/preset_AcidMorgenlicht.mp3",
    features: [
      "8 kalibrierte Performance-Makros: WALZE, ACID CUTOFF, RESONANCE BITE, SUB MONO, ROAR, PUMP, DRIVE & NIGHT REVERB",
      "100 % Stock-Devices (Ableton Live 12 Suite/Standard kompatibel — null Dritt-Plugins nötig)",
      "Mono-geprüfter Subbass unter 110 Hz + Phasen-Rotation gegen Kick-Auslöschung",
      "Bonus: 16 MIDI-Patterns (h-Moll / d-Moll) & 12 One-Shot WAVs aus „Die Rache der Fraktale“",
    ],
    showcaseStatusBadge: "Hörprobe",
    showcaseFooterNote: "Nicht-kommerzieller Studio-Einblick · Live-Hörprobe oben direkt abspielbar",
    showcaseFeatures: [
      "8 kalibrierte Performance-Makros: WALZE, ACID CUTOFF, RESONANCE BITE, SUB MONO, ROAR, PUMP, DRIVE & NIGHT REVERB",
      "100 % native Ableton-Live-12-Signalkette ohne externe Drittanbieter-Abhängigkeiten",
      "Mono-geprüfter Subbass unter 110 Hz + Phasen-Rotation gegen Kick-Auslöschung",
      "Entstanden aus den Studio-Sessions zu „Die Rache der Fraktale“ (h-Moll / 170 BPM)",
    ],
  },
  {
    id: "modular-agent-blueprint",
    code: "VAULT // DEV-02",
    title: "Modular Agent Ruleset & Skill Blueprint",
    subtitle:
      "Das produktive Regel-, Prompt-Cache- und Skill-System für Entwickler, Solo-Founder und KI-Power-User (Claude Code, Antigravity & Cursor).",
    priceBadge: "39 €",
    licenseNote: "Sofort-Download (ZIP · Markdown, JSON Schemas & Zero-Dep CLI-Skripte)",
    categoryBadge: "Arbeiten mit KI-Agenten",
    // HIER ECHTEN GUMROAD- ODER STRIPE-CHECKOUT-LINK EINTRAGEN:
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_AGENT_BLUEPRINT_URL",
      "https://nobis23.gumroad.com/l/nobis23-modular-agent-blueprint"
    ),
    ctaLabel: "Blueprint freischalten",
    features: [
      "Gleichbleibende Regeln, damit der Prompt-Cache öfter trifft",
      "10 modulare SKILL.md-Vorlagen inkl. Invarianten-Block, Selbsttest & Sicherheits-Allowlist",
      "Syzygos-Qualitäts-Gate: strukturierte Gegenprüfung vor jedem produktiven Commit",
      "Lebenslange Updates + kommerzielle Nutzung in eigenen Kunden- & Team-Repositories",
    ],
    showcaseStatusBadge: "Für Entwickler",
    showcaseFooterNote: "Architektur-Dokumentation aus der Werkstatt · Kein Verkaufsangebot",
    showcaseFeatures: [
      "Gleichbleibende Regeln, damit der Prompt-Cache öfter trifft",
      "Modulare SKILL.md-Architektur inkl. Invarianten-Block, Selbsttest & Sicherheits-Allowlist",
      "Deterministisches Qualitäts-Gate zur strukturierten Gegenprüfung vor jedem Commit",
      "Zero-Dependency CLI-Werkzeuge für saubere, nachvollziehbare Entwickler-Workflows",
    ],
  },
  {
    id: "shift23-vst-bundle",
    code: "VAULT // VST3-03",
    title: "SHIFT23 & SHIFT23 FX — VST3 Synth & FX Bundle (Windows)",
    subtitle:
      "Eigener C++20/JUCE Acid- & Hybrid-Tekno-Synthesizer mit Dioden-Ladder, 4 Makros (WALZE, ACID, ROAR, NACHT) und 108 Presets plus SHIFT23 FX für Riser, Downlifter & Impacts.",
    priceBadge: "29 €",
    licenseNote: "Sofort-Download (Windows x64 VST3 + 108 Presets) · 100 % Royalty-Free",
    categoryBadge: "VST3 PLUGINS · WINDOWS X64",
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_SHIFT23_VST_URL",
      "https://nobis23.gumroad.com/l/shift23-vst3-bundle"
    ),
    ctaLabel: "VST3-Bundle sichern",
    audioPreviewSrc: "/audio/shift23/preset_AcidMorgenlicht.mp3",
    audioPreviewLabel: "SHIFT23 Acid-Preset Preview",
    secondaryAudioPreviewSrc: "/audio/shift23/kombi_Kick_FetteKick_Walze.mp3",
    features: [
      "SHIFT23 VST3: 4-Pol-Dioden-Ladder (ZDF), 7 Wavetables, 8-stimmig Mono/Poly + 108 Presets",
      "SHIFT23 FX VST3: Dedizierte Riser, Downlifter & Impacts für 160–180 BPM Drops",
      "Getestet in Ableton Live 12 & REAPER (Windows 64-Bit, ohne Kopierschutz/iLok)",
      "Inkl. Offline-Installationsanleitung & zukünftiger Preset-Updates",
    ],
    showcaseStatusBadge: "In Gumroad-Freigabe",
    showcaseFooterNote: "Kompiliertes Release-Bundle bereit · Gumroad-Freischaltung folgt",
    showcaseFeatures: [
      "SHIFT23 VST3: 4-Pol-Dioden-Ladder (ZDF), 7 Wavetables, 8-stimmig Mono/Poly + 108 Presets",
      "SHIFT23 FX VST3: Dedizierte Riser, Downlifter & Impacts für 160–180 BPM Drops",
      "Getestet in Ableton Live 12 & REAPER (Windows 64-Bit, ohne Kopierschutz/iLok)",
      "Alle Hörproben & Screenshots auf /plugins",
    ],
  },
  {
    id: "frequenzlabor-2",
    code: "VAULT // AUDIO-04",
    title: "Frequenz-Labor 2.0 — 17 Hi-Res Psychoakustik-Master (240 Min.)",
    subtitle:
      "240 Minuten reine 64-Bit-Float-Synthese für Fokus, Deep Work, Entspannung & Schlaf (40 Hz Gamma ASSR, 0,1 Hz Vagal-Resonanz, Alpha/Theta, Deep Sleep) inkl. Evidenz-Dossier.",
    priceBadge: "24 €",
    licenseNote: "Sofort-Download (Hi-Res Lossless Audio + Evidenz-Tracklist PDF) · Kein Medizinprodukt",
    categoryBadge: "PSYCHOAKUSTIK · 24-BIT HI-RES",
    checkoutUrl: readEnv(
      "VITE_CHECKOUT_FREQUENZLABOR_URL",
      "https://nobis23.gumroad.com/l/frequenzlabor-2"
    ),
    ctaLabel: "Hi-Res Sammlung sichern",
    features: [
      "17 eigenständige Master-Tracks (240 Minuten gesamt) aus reiner Float64-Synthese",
      "Strikte Evidenz-Klassifizierung (Stufe A bis D) mit transparenten Quellenangaben",
      "Mastering auf −1,5 dBTP Ceiling, Raised-Cosine-Fades & 1-LSB TPDF-Dither",
      "100 % offline nutzbar ohne Abo, ohne Streaming-Kompression & ohne Werbung",
    ],
    showcaseStatusBadge: "In Gumroad-Freigabe",
    showcaseFooterNote: "17 Master-Dateien fertig gemastert · Gumroad-Freischaltung folgt",
    showcaseFeatures: [
      "17 eigenständige Master-Tracks (240 Minuten gesamt) aus reiner Float64-Synthese",
      "Strikte Evidenz-Klassifizierung (Stufe A bis D) mit transparenten Quellenangaben",
      "Mastering auf −1,5 dBTP Ceiling, Raised-Cosine-Fades & 1-LSB TPDF-Dither",
      "100 % offline nutzbar ohne Abo & ohne Streaming-Kompression",
    ],
  },
];

/* ============================================================================
 * 3. FINTECH PWAs & REFINANZIERUNGS- / AFFILIATE-SLOTS
 * ============================================================================ */
export const FINTECH_PWA_LINKS = {
  // HIER DIE LIVE-URLS DEINER BEIDEN FINTECH-PWAs EINTRAGEN:
  aboTilgerPwaUrl: readEnv(
    "VITE_ABO_TILGER_PWA_URL",
    "https://financial-freedom.nobis23.com/"
  ),
  offensivTilgerPwaUrl: readEnv(
    "VITE_OFFENSIV_TILGER_PWA_URL",
    "https://financial-freedom.nobis23.com/"
  ),
};

export const AFFILIATE_DISCLOSURE =
  "Transparenz-Hinweis: Mit * markierte Wechsel- und Refinanzierungs-Slots sind Partner-Links. Bei erfolgreichem Abschluss erhält die Werkstatt ggf. eine Provision — für dich bleibt der Tarif identisch oder enthält sogar zusätzliches Start-/Cashback-Guthaben.";

export const PARTNER_OFFERS: PartnerOfferConfig[] = [
  {
    id: "slot-energy-fiber",
    category: "energy-internet",
    badge: "WECHSEL-HEBEL #1 · STROM & INTERNET *",
    partnerName: "Öko-Strom & Glasfaser Tarif-Radar",
    headline: "Grundversorger-Aufschlag & Alt-Router-Verträge in 5 Min. kappen",
    description:
      "Automatischer Altvertrags-Kündigungsservice inklusive Preisgarantie und Neukunden-Sofortbonus.",
    highlightMetric: "Ø 340 € – 520 € Ersparnis / Jahr",
    cashbackNotice: "Cashback-Hinweis: Bis zu 150 € Sofortbonus + 35 € Wechsel-Prämie nach Lieferstart.",
    ctaLabel: "Strom- & Internet-Tarif prüfen *",
    // HIER ECHTEN AFFILIATE-LINK (z. B. Check24 / Verivox / Durchblicker / Tarifcheck) EINTRAGEN:
    affiliateUrl: readEnv(
      "VITE_AFFILIATE_ENERGY_URL",
      "https://partner.example.com/PLACEHOLDER_ENERGY_INTERNET_SWITCH"
    ),
  },
  {
    id: "slot-mobile-sim",
    category: "mobile-stream",
    badge: "WECHSEL-HEBEL #2 · MOBILFUNK & DATEN *",
    partnerName: "5G Allnet-SIM Optimierer",
    headline: "Überteuerte 45-€-Mobilfunkverträge auf schlanke 9,99-€-Tarife senken",
    description:
      "Gleiches Netz, volle Rufnummern-Mitnahme und monatlich kündbare Optionen ohne versteckte Datenautomatik.",
    highlightMetric: "Bis zu 420 € Ersparnis / Jahr",
    cashbackNotice: "Cashback-Hinweis: Bis zu 50 € Wechselbonus bei Rufnummern-Mitnahme inklusive.",
    ctaLabel: "5G-Tarif-Vergleich öffnen *",
    // HIER ECHTEN MOBILFUNK-AFFILIATE-LINK EINTRAGEN:
    affiliateUrl: readEnv(
      "VITE_AFFILIATE_MOBILE_URL",
      "https://partner.example.com/PLACEHOLDER_MOBILE_5G_SWITCH"
    ),
  },
  {
    id: "slot-refinance-credit",
    category: "refinance-credit",
    badge: "REFINANZIERUNG · UMSCHULDUNG *",
    partnerName: "Zins-Senker & Kredit-Bündelung",
    headline: "Teuren Dispo (12–14 %) & Einzelkredite in eine schlanke Rate umschulden",
    description:
      "SCHUFA-neutraler Konditionsvergleich: Senke deinen Effektivzins und nutze die Differenz direkt als Tilgungs-Turbo.",
    highlightMetric: "Ø 3,2 % niedrigerer Effektivzins p.a.",
    cashbackNotice: "Vorteils-Hinweis: 100 % kostenlose Sondertilgungs-Optionen im Filter vorausgewählt.",
    ctaLabel: "Umschuldungs-Zins berechnen *",
    // HIER ECHTEN KREDIT-/UMSCHULDUNGS-AFFILIATE-LINK (z. B. Smava / Finanzcheck) EINTRAGEN:
    affiliateUrl: readEnv(
      "VITE_AFFILIATE_REFINANCE_URL",
      "https://partner.example.com/PLACEHOLDER_CREDIT_REFINANCE"
    ),
  },
  {
    id: "slot-cashback-vault",
    category: "cashback-account",
    badge: "TILGUNGS-KONTO · TAGESGELD & CASHBACK *",
    partnerName: "Separates Rücklagen- & Tilgungskonto",
    headline: "Freigewordene Abo-Euros automatisch vom Girokonto isolieren",
    description:
      "Kostenloses Unterkonto mit Dauerauftrag am Gehaltstag, damit deine Abo-Ersparnis zu 100 % in Tilgung oder Rücklage fließt.",
    highlightMetric: "0 € Kontoführung + Zins & Karten-Cashback",
    cashbackNotice: "Cashback-Hinweis: Startprämie nach Kontoeröffnung + laufendes Karten-Cashback.",
    ctaLabel: "Tilgungskonto ansehen *",
    // HIER ECHTEN KONTO-/DEPOT-AFFILIATE-LINK EINTRAGEN:
    affiliateUrl: readEnv(
      "VITE_AFFILIATE_ACCOUNT_URL",
      "https://partner.example.com/PLACEHOLDER_CASHBACK_ACCOUNT"
    ),
  },
];

/* ============================================================================
 * 4. URL-BUILDER MIT AUTOMATISCHEM TRACKING
 * ============================================================================ */
export function buildMonetizedUrl(
  baseUrl: string,
  options?: {
    campaign?: string;
    content?: string;
    extraParams?: Record<string, string>;
  }
): string {
  if (!baseUrl || baseUrl.startsWith("mailto:") || baseUrl.startsWith("#") || baseUrl.startsWith("/")) {
    return baseUrl;
  }
  // Portfolio-Modus: keine Kampagnen- oder Partner-Kennungen an Links hängen.
  if (SHOWCASE_MODE) {
    return baseUrl;
  }

  try {
    const url = new URL(baseUrl);
    url.searchParams.set("utm_source", TRACKING_CONFIG.utmSource);
    url.searchParams.set("utm_medium", TRACKING_CONFIG.utmMedium);
    url.searchParams.set("utm_campaign", options?.campaign || TRACKING_CONFIG.defaultCampaign);
    if (options?.content) {
      url.searchParams.set("utm_content", options.content);
    }
    url.searchParams.set("subid", TRACKING_CONFIG.partnerSubId);

    if (options?.extraParams) {
      for (const [k, v] of Object.entries(options.extraParams)) {
        if (v) url.searchParams.set(k, v);
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/* ============================================================================
 * 5. ENGLISH LOCALIZATION DATA & GETTERS (EN + DE)
 * ============================================================================ */
export const KITCHEN_BOOK_BUNDLES_EN: KitchenBookBundle[] = [
  {
    id: "complete-kitchen-vault",
    title: "The Complete Kitchen Vault",
    subtitle: "All 15 PDF recipe books (Studio, Mix, Master, DAW, Python & AI · German editions)",
    booksCountLabel: "15 PDFs (DE)",
    savingsBadge: "−59% · Complete",
    price: "99 €",
    listValue: "242.99 €",
    featured: true,
    gumroadUrl: "https://nobis23.gumroad.com/l/complete-kitchen-vault",
  },
  {
    id: "mix-master-kitchen-bundle",
    title: "Finish, Mix & Master Bundle",
    subtitle: "Finish, Arrangement, Mix, Mastering & Release (German PDFs)",
    booksCountLabel: "5 PDFs (DE)",
    savingsBadge: "−39%",
    price: "49 €",
    listValue: "80 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mix-master-kitchen-bundle",
  },
  {
    id: "synth-daw-kitchen-bundle",
    title: "Synth & DAW Studio Bundle",
    subtitle: "Sound Design, Ableton Live 12, REAPER, Linux & Producer (German PDFs)",
    booksCountLabel: "5 PDFs (DE)",
    savingsBadge: "−42%",
    price: "45 €",
    listValue: "77 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/synth-daw-kitchen-bundle",
  },
  {
    id: "ai-script-kitchen-bundle",
    title: "AI, Script & Terminal Bundle",
    subtitle: "Mother of God, Python Scripts, 60 Prompts & Suno (German PDFs)",
    booksCountLabel: "4 PDFs (DE)",
    savingsBadge: "−43%",
    price: "39 €",
    listValue: "69 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/ai-script-kitchen-bundle",
  },
];

export const FEATURED_KITCHEN_BOOKS_EN: FeaturedKitchenBook[] = [
  {
    id: "finish-kitchen",
    title: "The Finish Kitchen",
    badge: "★ Best Starter · 17 pp. (DE)",
    price: "10 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/finish-kitchen",
  },
  {
    id: "mix-kitchen",
    title: "The Mix Kitchen",
    badge: "★ Mix Rescue (DE)",
    price: "19 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mix-kitchen",
  },
  {
    id: "ableton-kitchen",
    title: "The Ableton Kitchen",
    badge: "★ Live 12 Practice (DE)",
    price: "17 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/ableton-kitchen",
  },
  {
    id: "mastering-kitchen",
    title: "The Mastering Kitchen",
    badge: "★ LUFS & Master (DE)",
    price: "19 €",
    gumroadUrl: "https://nobis23.gumroad.com/l/mastering-kitchen",
  },
];

export const MICROFLOW_USE_CASE_TAGS_EN: {
  tag: UseCaseTag;
  label: string;
  shortDesc: string;
}[] = [
  {
    tag: "Lead-Gen",
    label: "Lead-Gen",
    shortDesc: "Qualification, enrichment, outbound triggers & clean CRM handoff",
  },
  {
    tag: "Daten-Pipeline",
    label: "Data-Pipeline",
    shortDesc: "PII-safe ETL pipelines, shop/FinOps CSV analysis & live metrics",
  },
  {
    tag: "KI-Agenten",
    label: "AI-Agents",
    shortDesc: "Multi-agent workflows with hard verification gates & prompt caching",
  },
];

export const MICROFLOW_TIERS_EN: MicroFlowTierConfig[] = [
  {
    ...MICROFLOW_TIERS[0],
    stepCode: "TIER 01 // AUDIT",
    name: "Workflow Audit",
    tagline: "Technical bottleneck diagnosis & ROI blueprint within 72 hours",
    priceLabel: "490 €",
    billingNote: "One-time excl. VAT · 100% credited toward setup",
    turnaround: "Delivery: 3 business days",
    ctaLabel: "Book workflow audit",
    deliverables: [
      "90-minute architecture & process X-ray of your current tool stack",
      "Concrete time, API, and SaaS cost-savings calculation",
      "Ready-to-build system blueprint with clear milestones",
      "100% of the audit fee credited if you book a setup within 30 days",
    ],
    showcaseBadge: "BLUEPRINT 01 // SYSTEM DIAGNOSIS",
    showcaseFocus: "Process X-Ray & Bottleneck Architecture",
    showcaseStack: "Stack: Graph Analysis · Token Telemetry · Interface Map",
    showcaseDeliverables: [
      "Structured architecture & process X-ray of existing tool stacks",
      "Measurable bottleneck & latency accounting across APIs and data flows",
      "Modular target blueprint with clean interface and security boundaries",
      "Risk-free feasibility check before touching production code",
    ],
  },
  {
    ...MICROFLOW_TIERS[1],
    stepCode: "TIER 02 // FIXED PRICE",
    name: "MicroFlow Setup",
    tagline: "Turnkey implementation of one production core workflow",
    priceLabel: "1,950 €",
    billingNote: "Fixed price excl. VAT · no mandatory retainer",
    turnaround: "Go-live in 7–10 business days",
    ctaLabel: "Request MicroFlow Setup",
    deliverables: [
      "End-to-end build of one defined workflow (Lead-Gen, Data Pipeline, or Agent)",
      "Deterministic error handling, logging & alerting with zero vendor lock-in",
      "Prompt-cache hardening to cut ongoing LLM token costs by up to 85%",
      "Documentation, team walkthrough & 30-day stability guarantee",
    ],
    showcaseBadge: "BLUEPRINT 02 // CORE WORKFLOW",
    showcaseFocus: "Deterministic End-to-End Pipeline",
    showcaseStack: "Stack: TypeScript · Edge Workers · Prompt-Cache FinOps",
    showcaseDeliverables: [
      "End-to-end reference architecture for lead-gen, ETL, or agent pipelines",
      "Deterministic error handling, structured logging & schema validation",
      "Byte-stable prompt-cache setup cutting token spend by up to 85%",
      "Clean separation between data layer, business logic, and external adapters",
    ],
  },
  {
    ...MICROFLOW_TIERS[2],
    stepCode: "TIER 03 // CUSTOM SYSTEM",
    name: "Custom Agent System",
    tagline: "Tailored multi-agent infrastructure & custom MCP servers",
    priceLabel: "from 4,800 €",
    billingNote: "Fixed project quote by scope · dedicated architecture",
    turnaround: "Sprint delivery in 2–4 weeks",
    ctaLabel: "Book architecture call",
    deliverables: [
      "Multi-stage agent orchestration with deterministic quality & safety vetoes",
      "Custom MCP tools, database/ERP connectors & least-privilege allowlists",
      "Runs on-prem, Cloudflare Edge, or your own VPC — full code ownership",
      "Direct architecture support & optional SLA maintenance",
    ],
    showcaseBadge: "BLUEPRINT 03 // MULTI-AGENT",
    showcaseFocus: "Autonomous Orchestration & MCP Infrastructure",
    showcaseStack: "Stack: Multi-Agent · Custom MCP · Least-Privilege Gate",
    showcaseDeliverables: [
      "Multi-stage agent orchestration with deterministic quality & safety vetoes",
      "Custom MCP servers, database integration & strict least-privilege allowlists",
      "Runs locally, on Cloudflare Edge, or inside isolated cloud environments",
      "Reproducible audit trails and automated self-tests per module",
    ],
  },
];

export const DIGITAL_VAULT_PRODUCTS_EN: DigitalVaultProduct[] = [
  {
    ...DIGITAL_VAULT_PRODUCTS[0],
    title: "Singularity Trinity Studio — Browser Audio, MIDI-ZIP & 16:9 Visualizer",
    subtitle:
      "Zero-install browser suite for 170 BPM cosmic drops: 6-track Ableton MIDI ZIP + Suno prompt in one click, audio-reactive 16:9 live visualizer, and SI-Arena release gate.",
    priceBadge: "from 9 €",
    licenseNote: "Try free in your browser · Lifetime license key (Studio 9 € · Pro 15 €)",
    categoryBadge: "WEB STUDIO · LIVE ON NOBIS23.COM",
    ctaLabel: "Studio Lifetime (9 €)",
    features: [
      "Runs straight in your browser at nobis23.com/en/trinity-studio — zero install, 100% WebAudio & Canvas",
      "Studio Lifetime (9 €): 10 sound presets, 6-track Ableton MIDI ZIP, full WAV & clean 16:9 video export",
      "Pro Lifetime (15 €): All 15 sounds, unlimited SI-Arena test rounds, CSV export & auto MIDI ZIP",
      "Instant unlock right inside the studio with your Gumroad license key (/api/license/verify)",
    ],
    showcaseStatusBadge: "Live Web Suite",
    showcaseFooterNote: "Try it right in your browser at nobis23.com/en/trinity-studio",
    showcaseFeatures: [
      "COSMIC-DROP Engine: 6 Ableton MIDI tracks (Kick, 303 Acid, Arp, Rolling Bass, Psy Bass, Pad) + ZIP",
      "Live-Soundscape World: 16:9 audio-reactive visualizer + Genie-4 timeline export",
      "SI-Arena: Deterministic release gate with invariant vetoes & Brier calibration",
      "Zero-dependency architecture — 100% browser audio & video",
    ],
  },
  {
    ...DIGITAL_VAULT_PRODUCTS[1],
    title: "NOBIS23 DSP Suite — 4 Underground Tekno Mixing & Mastering VST3s",
    subtitle:
      "Four focused C++20 Windows VST3 processors built for 162–170 BPM club weight: GRAVITY (60 Hz sub anchor & x.25 roll ducker), VORTEX (tuned warehouse rumble & DROP-KILL), FRACTURE (963/28 whip-snap & 3+1 mutator), and MONOLITH (−7.0 LUFS club master with Sub Shield).",
    priceBadge: "from 99 € / 249 €",
    licenseNote: "Instant Download (Windows x64 VST3) · No subscription · No iLok · Singles from 99 € or Complete Suite 249 €",
    categoryBadge: "VST3 DSP SUITE · WINDOWS X64",
    ctaLabel: "Get Complete Suite (249 €)",
    features: [
      "GRAVITY (99 €) & VORTEX (99 €): 60 Hz kick/sub anchor with x.25 roll ducking + tuned concrete rumble with < 60 ms DROP-KILL",
      "FRACTURE (99 €) & MONOLITH (149 €): 963/28 ms whip-snap saturation + −7.0 LUFS linear-phase master with Sub Shield & Gain-Match A/B",
      "Under 20 parameters per plugin (Push-2-ready out of the box), 4×/8× ADAA, statically linked Obsidian Glass UI",
      "Complete Suite for 249 € (save 197 € / −44% off 446 €) or Low-End / Space Duos (199 € / 149 €) on Gumroad",
    ],
    showcaseStatusBadge: "4× VST3 Suite",
    showcaseFooterNote: "All 4 DSP plugins & full specs at /en/plugins",
    showcaseFeatures: [
      "GRAVITY & VORTEX: 60 Hz foundation with Bezier ducker + tuned warehouse rumble with DROP-KILL",
      "FRACTURE & MONOLITH: 3-band ADAA saturation + −7.0 LUFS linear-phase club master with Sub Shield",
      "Under 20 parameters per plugin, 100% offline with zero DRM or iLok (Windows x64 VST3)",
      "Available individually, as Duos, or as the Complete 4-plugin Suite",
    ],
  },
  {
    ...DIGITAL_VAULT_PRODUCTS[2],
    title: "170 BPM Acid & Offbeat Bassline Rack (Ableton Live)",
    subtitle:
      "Phase-locked Ableton Live 12 Instrument & Effect Rack for rolling 170 BPM offbeat basslines, biting 303 lines, and DnB Reese weight.",
    priceBadge: "29 €",
    licenseNote: "Instant Download (.adg + 24-bit WAV stems) · 100% royalty-free",
    categoryBadge: "ABLETON LIVE 12 · AUDIO PREVIEW",
    ctaLabel: "Get Instant Download",
    audioPreviewLabel: "170 BPM Kick + Offbeat Bass Preview",
    features: [
      "8 calibrated performance macros: WALZE, ACID CUTOFF, RESONANCE BITE, SUB MONO, ROAR, PUMP, DRIVE & NIGHT REVERB",
      "100% stock Ableton Live 12 Suite/Standard devices — zero third-party plugins needed",
      "Mono-verified sub below 110 Hz + phase alignment to prevent kick cancellation",
      "Bonus: 16 MIDI patterns (B minor / D minor) & 12 one-shot WAVs from 'Die Rache der Fraktale'",
    ],
    showcaseStatusBadge: "Audio Preview",
    showcaseFooterNote: "Studio preview · Listen to the raw rack audio right above",
    showcaseFeatures: [
      "8 calibrated performance macros: WALZE, ACID CUTOFF, RESONANCE BITE, SUB MONO, ROAR, PUMP, DRIVE & NIGHT REVERB",
      "100% native Ableton Live 12 signal chain with zero third-party dependencies",
      "Mono-verified sub below 110 Hz + phase alignment against kick cancellation",
      "Built directly in the studio sessions for 'Die Rache der Fraktale' (B minor / 170 BPM)",
    ],
  },
  {
    ...DIGITAL_VAULT_PRODUCTS[3],
    title: "Modular Agent Ruleset & Skill Blueprint",
    subtitle:
      "Production ruleset, prompt-cache hygiene, and modular SKILL.md blueprint for developers, solo founders, and heavy AI agent users (Claude Code, Antigravity & Cursor).",
    priceBadge: "39 €",
    licenseNote: "Instant Download (ZIP · Markdown, JSON Schemas & zero-dep CLI scripts)",
    categoryBadge: "AGENTIC ENGINEERING",
    ctaLabel: "Get Blueprint (39 €)",
    features: [
      "Byte-stable static prompt prefixes that keep prompt-cache hit rates high",
      "10 modular SKILL.md templates with invariant blocks, self-tests & least-privilege allowlists",
      "Syzygos quality gate: structured counter-check before every production commit",
      "Lifetime updates + commercial use across your own client and team repositories",
    ],
    showcaseStatusBadge: "For Developers",
    showcaseFooterNote: "Studio architecture blueprint",
    showcaseFeatures: [
      "Byte-stable static prompt prefixes for reliable prompt-cache hits",
      "Modular SKILL.md setup with invariant blocks, self-tests & safety allowlists",
      "Deterministic verification gate before every production commit",
      "Zero-dependency CLI scripts for clean, auditable agent workflows",
    ],
  },
  {
    ...DIGITAL_VAULT_PRODUCTS[4],
    title: "SHIFT23 & SHIFT23 FX — VST3 Synth & FX Bundle (Windows)",
    subtitle:
      "Custom C++20/JUCE Acid & Hybrid Tekno synthesizer with a 4-pole diode ladder filter, 4 macros (WALZE, ACID, ROAR, NACHT), and 108 presets — bundled with SHIFT23 FX for tempo-locked risers, downlifters & impacts.",
    priceBadge: "29 €",
    licenseNote: "Instant Download (Windows x64 VST3 + 108 presets) · 100% royalty-free",
    categoryBadge: "VST3 PLUGINS · WINDOWS X64",
    ctaLabel: "Get VST3 Bundle (29 €)",
    audioPreviewLabel: "SHIFT23 Acid Preset Preview",
    features: [
      "SHIFT23 VST3: 4-pole ZDF diode ladder, 7 wavetables, up to 16 voices mono/poly + 108 presets",
      "SHIFT23 FX VST3: Dedicated bar-locked risers, downlifters & impacts for 160–180 BPM drops",
      "Tested in Ableton Live 12 & REAPER (Windows 64-bit, zero DRM / no iLok)",
      "Includes offline setup guide & future preset updates",
    ],
    showcaseStatusBadge: " Gumroad Review",
    showcaseFooterNote: "All 21 audio previews & screenshots at /en/plugins",
    showcaseFeatures: [
      "SHIFT23 VST3: 4-pole ZDF diode ladder, 7 wavetables, mono/poly + 108 presets",
      "SHIFT23 FX VST3: Bar-locked risers, downlifters & impacts for 160–180 BPM drops",
      "Tested in Ableton Live 12 & REAPER (Windows 64-bit, zero DRM / no iLok)",
      "All audio demos & UI screenshots at /en/plugins",
    ],
  },
  {
    ...DIGITAL_VAULT_PRODUCTS[5],
    title: "Frequenz-Labor 2.0 — 17 Hi-Res Psychoacoustic Masters (240 Min.)",
    subtitle:
      "240 minutes of pure 64-bit float synthesis for focus, deep work, decompression & sleep (40 Hz gamma ASSR, 0.1 Hz vagal pacing, alpha/theta, deep sleep) plus evidence dossier.",
    priceBadge: "24 €",
    licenseNote: "Instant Download (192 kHz / 24-bit FLAC + Evidence Dossier PDF) · Non-medical audio",
    categoryBadge: "PSYCHOACOUSTICS · 24-BIT HI-RES",
    ctaLabel: "Get Hi-Res Collection (24 €)",
    features: [
      "17 standalone master tracks (240 minutes total) rendered from pure Float64 synthesis",
      "Strict evidence grading (Tier A to D) with transparent scientific citations",
      "Mastered to −1.5 dBTP ceiling, raised-cosine fades & 1-LSB TPDF dither",
      "100% offline playback — no subscription, no streaming compression, no ads",
    ],
    showcaseStatusBadge: "Hi-Res Masters",
    showcaseFooterNote: "17 lossless masters rendered in 64-bit float",
    showcaseFeatures: [
      "17 standalone master tracks (240 minutes total) rendered from pure Float64 synthesis",
      "Strict evidence grading (Tier A to D) with transparent source citations",
      "Mastered to −1.5 dBTP ceiling, raised-cosine fades & 1-LSB TPDF dither",
      "100% offline playback without subscription or streaming artifacts",
    ],
  },
];

export const AFFILIATE_DISCLOSURE_EN =
  "Transparency note: Switching and refinancing slots marked with * are partner links. If you sign up, the studio may receive a commission — your tariff stays identical or includes extra welcome/cashback credit.";

export function getKitchenBookBundles(locale: "de" | "en"): KitchenBookBundle[] {
  return locale === "en" ? KITCHEN_BOOK_BUNDLES_EN : KITCHEN_BOOK_BUNDLES;
}

export function getFeaturedKitchenBooks(locale: "de" | "en"): FeaturedKitchenBook[] {
  return locale === "en" ? FEATURED_KITCHEN_BOOKS_EN : FEATURED_KITCHEN_BOOKS;
}

export function getMicroflowUseCaseTags(locale: "de" | "en") {
  if (locale === "en") return MICROFLOW_USE_CASE_TAGS_EN;
  return MICROFLOW_USE_CASE_TAGS.map((t) => ({ ...t, label: t.tag }));
}

export function getMicroflowTiers(locale: "de" | "en"): MicroFlowTierConfig[] {
  return locale === "en" ? MICROFLOW_TIERS_EN : MICROFLOW_TIERS;
}

export function getDigitalVaultProducts(locale: "de" | "en"): DigitalVaultProduct[] {
  return locale === "en" ? DIGITAL_VAULT_PRODUCTS_EN : DIGITAL_VAULT_PRODUCTS;
}

export function getAffiliateDisclosure(locale: "de" | "en"): string {
  return locale === "en" ? AFFILIATE_DISCLOSURE_EN : AFFILIATE_DISCLOSURE;
}
