/**
 * ZENTRALE KONFIGURATION FÜR DIE ANDROID-APPS IM GOOGLE PLAY STORE (Paul Solutions)
 * ---------------------------------------------------------------------------------
 * Sobald die erste App im Google Play Store genehmigt ist:
 * - Entweder für alle Apps gleichzeitig `VITE_PLAY_STORE_LIVE=true` setzen (bzw. unten
 *   den Fallback von `PLAY_STORE_LIVE` auf `true` stellen),
 * - oder einzelne bereits freigegebene Apps gezielt mit `live: true` (bzw. per
 *   `VITE_APP_<KEY>_LIVE=true`) scharfschalten.
 */

function readAppEnv(key: string, fallback: string): string {
  if (typeof import.meta !== "undefined" && import.meta.env && key in import.meta.env) {
    const val = (import.meta.env as Record<string, string | undefined>)[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  if (typeof process !== "undefined" && process.env && process.env[key]) {
    const val = process.env[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  return fallback;
}

function readAppBoolEnv(key: string, fallback: boolean): boolean {
  const raw = readAppEnv(key, "").toLowerCase();
  if (raw === "true" || raw === "1" || raw === "yes") return true;
  if (raw === "false" || raw === "0" || raw === "no") return false;
  return fallback;
}

/**
 * Globaler Hauptschalter für alle Google-Play-Store-Links.
 * Standard aktuell: `false` („Im Google-Play-Review · kommt bald“).
 * Nach der ersten App-Genehmigung auf `true` schalten (`VITE_PLAY_STORE_LIVE=true`).
 */
export const PLAY_STORE_LIVE: boolean = readAppBoolEnv("VITE_PLAY_STORE_LIVE", false);

export interface PlayStoreAppItem {
  id: "aetherglas" | "taktwerk" | "orbitpuls" | "kesselmass" | "wonder-engine" | "oracle2035" | "agyhq";
  name: string;
  packageId: string;
  category: string;
  accentTone: "acid" | "cyan" | "magenta";
  tagline: string;
  highlights: string[];
  privacyPath: string;
  termsPath?: string;
  playStoreUrl: string;
  live: boolean;
}

function playUrl(packageId: string): string {
  return `https://play.google.com/store/apps/details?id=${packageId}`;
}

export const PLAY_STORE_DEVELOPER_URL =
  "https://play.google.com/store/apps/dev?id=6373276693450772912";

export const PLAY_STORE_APPS: PlayStoreAppItem[] = [
  {
    id: "wonder-engine",
    name: "Wonder Engine",
    packageId: "dev.paul1064.wonderengine",
    category: "Wissen & Audio-Lab",
    accentTone: "acid",
    tagline: "Sechs Wissens-Säulen, Alchemie-Simulator, Fokus-Kompass und Psychoakustik-Labor.",
    highlights: ["Vollständig lokal auf dem Gerät", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-wonder-engine",
    playStoreUrl: playUrl("dev.paul1064.wonderengine"),
    live: readAppBoolEnv("VITE_APP_WONDERENGINE_LIVE", true),
  },
  {
    id: "aetherglas",
    name: "AetherGlas",
    packageId: "dev.paul1064.aetherglas",
    category: "Kymatik & Klangkunst",
    accentTone: "cyan",
    tagline: "Echte 2D-Chladni-Wellenphysik, kosmische Sternenharfe, 4K-Kunst- & 24-Bit-WAV-Export.",
    highlights: ["100 % offline · null Berechtigungen", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-aetherglas",
    playStoreUrl: playUrl("dev.paul1064.aetherglas"),
    live: readAppBoolEnv("VITE_APP_AETHERGLAS_LIVE", true),
  },
  {
    id: "taktwerk",
    name: "TaktWerk",
    packageId: "dev.paul1064.taktwerk",
    category: "Studio & Timing",
    accentTone: "acid",
    tagline: "Offline-Rechner für BPM, Delay-, LFO- & Reverb-Zeiten, Noten/Frequenzen und Samples.",
    highlights: ["100 % offline · null Berechtigungen", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-taktwerk",
    playStoreUrl: playUrl("dev.paul1064.taktwerk"),
    live: readAppBoolEnv("VITE_APP_TAKTWERK_LIVE", PLAY_STORE_LIVE),
  },
  {
    id: "orbitpuls",
    name: "OrbitPuls",
    packageId: "dev.paul1064.orbitpuls",
    category: "Rhythmus & MIDI",
    accentTone: "magenta",
    tagline: "Euklidischer Polyrhythmus-Generator mit Direkt-Synthese und Standard-MIDI-Export (.mid).",
    highlights: ["100 % offline · .mid-Datei-Export", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-orbitpuls",
    playStoreUrl: playUrl("dev.paul1064.orbitpuls"),
    live: readAppBoolEnv("VITE_APP_ORBITPULS_LIVE", PLAY_STORE_LIVE),
  },
  {
    id: "kesselmass",
    name: "KesselMaß",
    packageId: "dev.paul1064.kesselmass",
    category: "Alltag & Küche",
    accentTone: "cyan",
    tagline: "Rezepte, Portions-Umrechnung und Einkaufslisten komplett lokal auf deinem Smartphone.",
    highlights: ["100 % offline · JSON-Backup & Teilen", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-kesselmass",
    playStoreUrl: playUrl("dev.paul1064.kesselmass"),
    live: readAppBoolEnv("VITE_APP_KESSELMASS_LIVE", PLAY_STORE_LIVE),
  },
  {
    id: "oracle2035",
    name: "ORACLE 2035",
    packageId: "dev.paul1064.oracle2035",
    category: "3D-Wissensbank & Szenarien",
    accentTone: "cyan",
    tagline: "Zustandsraum- & Cashflow-Modellierung, 3D-Referenzprofile und lokaler SHA-256-Tresor.",
    highlights: ["Offline-fähig + optionale Fachdaten-Suche", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-oracle2035",
    termsPath: "/terms-oracle2035",
    playStoreUrl: playUrl("dev.paul1064.oracle2035"),
    live: readAppBoolEnv("VITE_APP_ORACLE2035_LIVE", PLAY_STORE_LIVE),
  },
  {
    id: "agyhq",
    name: "agyHQ",
    packageId: "dev.paul1064.agyhq",
    category: "Dev & Lokale Bridge",
    accentTone: "magenta",
    tagline: "Mobile Konsole & Sicherheits-Auditor für deine selbst gehostete WLAN-/Tailscale-Bridge.",
    highlights: ["Nur eigenes Netz · null Entwickler-Server", "Kein Konto, keine Werbung, kein Tracking"],
    privacyPath: "/privacy-agyhq",
    termsPath: "/terms-agyhq",
    playStoreUrl: playUrl("dev.paul1064.agyhq"),
    live: readAppBoolEnv("VITE_APP_AGYHQ_LIVE", PLAY_STORE_LIVE),
  },
];

export const ANY_PLAY_STORE_APP_LIVE: boolean = PLAY_STORE_APPS.some((app) => app.live);

export const PLAY_STORE_APPS_EN: PlayStoreAppItem[] = [
  {
    ...PLAY_STORE_APPS[0],
    category: "Knowledge & Audio Lab",
    tagline: "Six knowledge pillars, alchemy simulator, focus compass, and psychoacoustics lab.",
    highlights: ["Runs completely locally on device", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[1],
    category: "Cymatics & Sound Art",
    tagline: "Real 2D Chladni wave physics, cosmic Star Harp, 4K PNG & 24-bit WAV export.",
    highlights: ["100% offline · zero permissions", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[2],
    category: "Studio & Timing",
    tagline: "Offline calculator for BPM, delay, LFO & reverb times, note frequencies, and samples.",
    highlights: ["100% offline · zero permissions", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[3],
    category: "Rhythm & MIDI",
    tagline: "Euclidean polyrhythm generator with built-in synthesis and standard MIDI (.mid) export.",
    highlights: ["100% offline · .mid file export", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[4],
    category: "Everyday & Kitchen",
    tagline: "Recipes, portion scaling, and grocery lists kept strictly local on your phone.",
    highlights: ["100% offline · JSON backup & share", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[5],
    category: "3D Knowledge & Scenarios",
    tagline: "State-space & cashflow modeling, 3D reference profiles, and local SHA-256 vault.",
    highlights: ["Offline-ready + optional research lookup", "No account, no ads, no tracking"],
  },
  {
    ...PLAY_STORE_APPS[6],
    category: "Dev & Local Bridge",
    tagline: "Mobile console & security auditor for your self-hosted LAN / Tailscale bridge.",
    highlights: ["Your own network only · zero vendor servers", "No account, no ads, no tracking"],
  },
];

export function getPlayStoreApps(locale: "de" | "en"): PlayStoreAppItem[] {
  return locale === "en" ? PLAY_STORE_APPS_EN : PLAY_STORE_APPS;
}
