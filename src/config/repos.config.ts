export type RepoCategory = "worlds-audio" | "ai-agents" | "web-tools";

export interface GitHubRepoItem {
  id: string;
  name: string;
  repoSlug: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  category: RepoCategory;
  categoryBadge: string;
  accentTone: "acid" | "cyan" | "magenta";
  language: string;
  summary: string;
  highlights: string[];
}

export const GITHUB_PROFILE_PAUL_URL = "https://github.com/paul1064";
export const GITHUB_PROFILE_WERKSTATT_URL = "https://github.com/nobis23-werkstatt";

export const AI_PORTALS_FEATURE = {
  id: "ai-portals",
  name: "AI-Portals — 471 Welten im Browser",
  repoSlug: "paul1064/ai-portals",
  repoUrl: "https://github.com/paul1064/ai-portals",
  liveUrl: "https://paul1064.github.io/ai-portals/",
  mode2dUrl: "https://paul1064.github.io/ai-portals/?pkm=1",
  detailPath: "/portal-gun",
  heroImage: "/img/spiel/ai-portals-lantern.jpg",
  secondaryImage: "/img/spiel/spiel-5.jpg",
  subtitle:
    "Endloser Echtzeit-Flug durch 471 prozedural im Browser generierte 3D-Welten — komplett ohne externe 3D-Modelle, ohne Sounddateien, ohne Anmeldung und ohne Tracking.",
  highlights: [
    "Direkt im Browser steuern: Tippen oder Klicken öffnet das nächste Portal genau dort, wo du hinwillst (PC & Smartphone)",
    "Sechs Wahlstufen (Zufall, Irdisch, Fremd, Bizarr, Favorit, Zurück), goldene Kerne & 60-Sekunden-Rennen",
    "Neu integriert: eigenständiger 2D-Top-Down-Kreaturen-Modus (?pkm=1) mit 24 prozeduralen Wesen & rundenbasierten Kämpfen",
    "Zwei Welten laufen gleichzeitig im Speicher — nahtloser Übergang durch das Portal ohne Schnitt oder Ladebildschirm",
  ],
  dimensions: [
    {
      code: "AT-078",
      name: "Lantern Night",
      url: "https://paul1064.github.io/ai-portals/?dim=AT-078",
    },
    {
      code: "RV-493",
      name: "Glider Country",
      url: "https://paul1064.github.io/ai-portals/?dim=RV-493",
    },
    {
      code: "FF-175",
      name: "Volcano Plume",
      url: "https://paul1064.github.io/ai-portals/?dim=FF-175",
    },
  ],
  licenseNote:
    "Kostenlos & Open Source · Nicht-kommerzielle Weiterentwicklung von Ethan Mollicks Portals (emollick/ai-portals) unter CC BY-NC-SA 4.0.",
} as const;

export const GITHUB_REPOS: GitHubRepoItem[] = [
  {
    id: "si-algo",
    name: "5D Triad Forge v4.0 Ultra",
    repoSlug: "nobis23-werkstatt/si-algo",
    repoUrl: "https://github.com/nobis23-werkstatt/si-algo",
    liveUrl: "https://nobis23-werkstatt.github.io/si-algo/",
    liveLabel: "3D-Studio starten",
    category: "worlds-audio",
    categoryBadge: "3D-Welten & 180 BPM",
    accentTone: "acid",
    language: "JavaScript · WebGL · WebAudio",
    summary:
      "Interaktives Browser-Studio mit 16 spielbaren 3D-Welten synchronisiert auf 180 BPM in h-Moll, WebAudio Acid-303-Synth und A* Infinite Escape Room.",
    highlights: [
      "1-Spur- & 4-Spur-MIDI-Export direkt für Ableton Live",
      "Mathematisch sackgassenfreier Escape Room (Binary-Min-Heap A*)",
    ],
  },
  {
    id: "multie",
    name: "Multie v1.0 — Multi-CLI Orchester",
    repoSlug: "nobis23-werkstatt/multie",
    repoUrl: "https://github.com/nobis23-werkstatt/multie",
    liveUrl: "https://nobis23-werkstatt.github.io/multie/",
    liveLabel: "Werkbank öffnen",
    category: "ai-agents",
    categoryBadge: "Multi-KI · CLI",
    accentTone: "cyan",
    language: "Node.js · PowerShell 7",
    summary:
      "Lokales Zero-Dependency-Orchester für Claude, Grok und Antigravity: Entwurf, Syzygos-Gegenkritik und unabhängige Prüfung ohne fremde Cloud-Logins.",
    highlights: [
      "4-Stufen-Debatte & Parallel-Blitz im eigenen Terminal",
      "Jaccard-Kollusions-Wächter gegen KI-Echo-Kammern",
    ],
  },
  {
    id: "ableton-release-studio",
    name: "Ableton 303 MIDI & −9 LUFS Studio",
    repoSlug: "paul1064/ableton-release-studio",
    repoUrl: "https://github.com/paul1064/ableton-release-studio",
    liveUrl: "https://paul1064.github.io/ableton-release-studio/",
    liveLabel: "303 & LUFS Tool",
    category: "worlds-audio",
    categoryBadge: "Ableton · Audio-DSP",
    accentTone: "magenta",
    language: "JavaScript · WebAudio · MCP",
    summary:
      "Zero-Dep Ableton Live 12 MIDI-Generator & Prüfer (SMF0 480 TPB), −9 LUFS Mastering-Blueprint-Rechner und 24-Bit/192-kHz WAV-Labor im Browser.",
    highlights: [
      "Erzeugt & prüft echte 303-Acid-Lines mit Legato-Slides",
      "Headroom- & Limiter-Kalkulator für Club- und Streaming-Master",
    ],
  },
  {
    id: "creator-growth-mcp",
    name: "Creator Growth & Shop CSV Studio",
    repoSlug: "paul1064/creator-growth-mcp",
    repoUrl: "https://github.com/paul1064/creator-growth-mcp",
    liveUrl: "https://paul1064.github.io/creator-growth-mcp/",
    liveLabel: "Studio öffnen",
    category: "web-tools",
    categoryBadge: "Creator · Analytics",
    accentTone: "acid",
    language: "JavaScript · MCP App",
    summary:
      "0–100 Post- & Thread-Auditor, PII-freier Multi-Währungs-CSV-Analyst für Gumroad/Stripe-Exporte und Gebühren-Simulator komplett lokal im Browser.",
    highlights: [
      "Automatischer PII-Strip zum Schutz von Käuferdaten",
      "Strikte Währungstrennung ohne externe Abhängigkeiten",
    ],
  },
  {
    id: "pce-neon",
    name: "Personal Cashflow Engine (PCE)",
    repoSlug: "paul1064/pce-neon",
    repoUrl: "https://github.com/paul1064/pce-neon",
    liveUrl: "https://paul1064.github.io/pce-neon/",
    liveLabel: "PWA öffnen",
    category: "web-tools",
    categoryBadge: "FinTech · Offline-PWA",
    accentTone: "cyan",
    language: "TypeScript · React PWA",
    summary:
      "Lokale Offline-PWA für persönliche Cashflow-Übersicht und Budget-Steuerung — läuft vollständig im eigenen Browser ohne Konto oder Server-Zwang.",
    highlights: [
      "Installierbar als Desktop- & Mobile-PWA",
      "100 % lokale Datenhaltung im Browser",
    ],
  },
  {
    id: "wasserhaerte-oesterreich",
    name: "Wasserhärte Österreich (°dH-Atlas)",
    repoSlug: "paul1064/wasserhaerte-oesterreich",
    repoUrl: "https://github.com/paul1064/wasserhaerte-oesterreich",
    liveUrl: "https://paul1064.github.io/wasserhaerte-oesterreich/",
    liveLabel: "°dH nachschlagen",
    category: "web-tools",
    categoryBadge: "Alltag · Österreich",
    accentTone: "cyan",
    language: "Python · Static HTML",
    summary:
      "Nachschlagewerk der offiziellen Wasserhärte-Werte (°dH) nach Gemeinde und Bezirk in Österreich — mit Quellenangaben sowie Dosier- & Geräte-Tipps.",
    highlights: [
      "Schnelle Ortssuche von Tirol bis Wien ohne Werbe-Banner",
      "Praxistipps für Geschirrspüler, Kaffeemaschine & Waschmittel",
    ],
  },
  {
    id: "oracle-playtest-gate",
    name: "Oracle Playtest Gate",
    repoSlug: "paul1064/oracle-playtest-gate",
    repoUrl: "https://github.com/paul1064/oracle-playtest-gate",
    category: "ai-agents",
    categoryBadge: "QA · A*-Orakel",
    accentTone: "magenta",
    language: "JavaScript · Node.js",
    summary:
      "Automatisches Fresh-Eyes UX-Playtest-Gate für Web-Apps kombiniert mit einem 710k-Nodes/s BFS/A*-Zustandsraum-Explorer gegen tote Links und UI-Sackgassen.",
    highlights: [
      "Deckt fehlende Klick-Affordances & Tastaturfallen auf",
      "Zero-Dependency CLI & CI-Prüfgate",
    ],
  },
  {
    id: "agent-cache-guard",
    name: "Agent Cache Guard",
    repoSlug: "paul1064/agent-cache-guard",
    repoUrl: "https://github.com/paul1064/agent-cache-guard",
    category: "ai-agents",
    categoryBadge: "LLM FinOps · Security",
    accentTone: "acid",
    language: "JavaScript · MCP",
    summary:
      "Prompt-Cache-Linter gegen teure Präfix-Brüche, Read-Only Allowlist-Generator aus Sitzungs-Logs und SHA-256 Audit-Kette für KI-Agenten.",
    highlights: [
      "Prüft Breakpoints, TTL-Reihenfolge & System-Prompt-Stabilität",
      "Trennt lesende sicher von schreibenden Tool-Aufrufen",
    ],
  },
  {
    id: "agent-workflow-skills",
    name: "Agent Workflow Skills",
    repoSlug: "paul1064/agent-workflow-skills",
    repoUrl: "https://github.com/paul1064/agent-workflow-skills",
    category: "ai-agents",
    categoryBadge: "Agentic Coding",
    accentTone: "cyan",
    language: "JavaScript · Markdown",
    summary:
      "Modulare Sammlung praxiserprobter Agent-Skills mit klaren Erfolgssignalen, Orakel-Suche und Invarianten-Checks für reproduzierbare Software-Entwicklung.",
    highlights: [
      "Kompakte Workflows mit messbarer Gegenprobe im Echtsystem",
      "Direkt einsetzbar für lokale Coding-Agenten",
    ],
  },
  {
    id: "aetheros",
    name: "AetherOS — Agentic Linux Stack",
    repoSlug: "paul1064/AetherOS",
    repoUrl: "https://github.com/paul1064/AetherOS",
    category: "ai-agents",
    categoryBadge: "Linux · Local AI",
    accentTone: "magenta",
    language: "Python · systemd · Linux",
    summary:
      "Local-First Linux-Architektur auf Basis von systemd, Ollama, Podman, Hyprland, SQLite, ChromaDB und Btrfs-Snapshots für lokale KI-Agenten.",
    highlights: [
      "Kapselung über Rootless-Container & Btrfs-Rollbacks",
      "100 % lokal ohne Cloud-Abhängigkeit betreibbar",
    ],
  },
  {
    id: "focus-flow",
    name: "Focus Flow — Minimaler Fokus-Timer",
    repoSlug: "paul1064/focus-flow",
    repoUrl: "https://github.com/paul1064/focus-flow",
    liveUrl: "https://paul1064.github.io/focus-flow/",
    liveLabel: "Timer starten",
    category: "web-tools",
    categoryBadge: "Fokus · Browser-Tool",
    accentTone: "acid",
    language: "JavaScript · HTML",
    summary:
      "Ablenkungsfreier Fokus- & Arbeits-Timer direkt im Browser — ohne Konto, ohne Werbung und ohne Tracking für tiefe Produktions-Blöcke.",
    highlights: [
      "Sofort startklar auf Desktop und Smartphone",
      "100 % lokal im Browser ohne externe Abhängigkeiten",
    ],
  },
];

export const AI_PORTALS_FEATURE_EN = {
  ...AI_PORTALS_FEATURE,
  name: "AI-Portals — 471 Worlds in Your Browser",
  detailPath: "/en/portal-gun",
  subtitle:
    "Continuous real-time flight through 471 procedural 3D worlds generated live in your browser — zero external 3D models, zero audio files, no login, and no tracking.",
  highlights: [
    "Steer directly in the browser: click or tap to open the next portal right where you want to fly (desktop & mobile)",
    "Six portal modes (Random, Earthly, Alien, Bizarre, Favorite, Back), golden cores & 60-second time trials",
    "Built-in standalone 2D top-down creature mode (?pkm=1) with 24 procedural creatures & turn-based battles",
    "Two worlds run in memory side by side — fly straight through the portal with zero cuts or loading screens",
  ],
  licenseNote:
    "Free & open source · Non-commercial adaptation of Ethan Mollick's Portals (emollick/ai-portals) under CC BY-NC-SA 4.0.",
} as const;

export const GITHUB_REPOS_EN: GitHubRepoItem[] = [
  {
    id: "si-algo",
    name: "5D Triad Forge v4.0 Ultra",
    repoSlug: "nobis23-werkstatt/si-algo",
    repoUrl: "https://github.com/nobis23-werkstatt/si-algo",
    liveUrl: "https://nobis23-werkstatt.github.io/si-algo/",
    liveLabel: "Launch 3D Studio",
    category: "worlds-audio",
    categoryBadge: "3D Worlds & 180 BPM",
    accentTone: "acid",
    language: "JavaScript · WebGL · WebAudio",
    summary:
      "Interactive browser studio with 16 playable 3D worlds locked to 180 BPM in B minor, a WebAudio 303 acid synth, and an A* infinite escape room.",
    highlights: [
      "1-track & 4-track MIDI export ready for Ableton Live",
      "Dead-end-free escape room verified via binary min-heap A*",
    ],
  },
  {
    id: "multie",
    name: "Multie v1.0 — Multi-CLI Orchestra",
    repoSlug: "nobis23-werkstatt/multie",
    repoUrl: "https://github.com/nobis23-werkstatt/multie",
    liveUrl: "https://nobis23-werkstatt.github.io/multie/",
    liveLabel: "Open Workbench",
    category: "ai-agents",
    categoryBadge: "Multi-AI · CLI",
    accentTone: "cyan",
    language: "Node.js · PowerShell 7",
    summary:
      "Local zero-dependency CLI orchestrator for Claude, Grok, and Antigravity: draft, Syzygos counter-critique, and independent verification without extra cloud logins.",
    highlights: [
      "4-stage debate & parallel blitz right in your terminal",
      "Jaccard collusion guard against AI echo chambers",
    ],
  },
  {
    id: "ableton-release-studio",
    name: "Ableton 303 MIDI & −9 LUFS Studio",
    repoSlug: "paul1064/ableton-release-studio",
    repoUrl: "https://github.com/paul1064/ableton-release-studio",
    liveUrl: "https://paul1064.github.io/ableton-release-studio/",
    liveLabel: "Open 303 & LUFS Tool",
    category: "worlds-audio",
    categoryBadge: "Ableton · Audio DSP",
    accentTone: "magenta",
    language: "JavaScript · WebAudio · MCP",
    summary:
      "Zero-dep Ableton Live 12 MIDI generator & validator (SMF0 480 TPB), −9 LUFS mastering headroom calculator, and 24-bit/192 kHz WAV lab in the browser.",
    highlights: [
      "Generates & validates authentic 303 acid lines with legato slides",
      "Headroom & limiter calculator for club and streaming masters",
    ],
  },
  {
    id: "creator-growth-mcp",
    name: "Creator Growth & Shop CSV Studio",
    repoSlug: "paul1064/creator-growth-mcp",
    repoUrl: "https://github.com/paul1064/creator-growth-mcp",
    liveUrl: "https://paul1064.github.io/creator-growth-mcp/",
    liveLabel: "Open Studio",
    category: "web-tools",
    categoryBadge: "Creator · Analytics",
    accentTone: "acid",
    language: "JavaScript · MCP App",
    summary:
      "0–100 post & thread auditor, PII-stripping multi-currency CSV analyzer for Gumroad/Stripe exports, and fee simulator — 100% local in your browser.",
    highlights: [
      "Automatic PII stripping to keep buyer data private",
      "Strict currency separation with zero external dependencies",
    ],
  },
  {
    id: "pce-neon",
    name: "Personal Cashflow Engine (PCE)",
    repoSlug: "paul1064/pce-neon",
    repoUrl: "https://github.com/paul1064/pce-neon",
    liveUrl: "https://paul1064.github.io/pce-neon/",
    liveLabel: "Open PWA",
    category: "web-tools",
    categoryBadge: "FinTech · Offline PWA",
    accentTone: "cyan",
    language: "TypeScript · React PWA",
    summary:
      "Local offline PWA for personal cashflow tracking and monthly budgeting — runs entirely in your browser with no account or backend required.",
    highlights: [
      "Installable on desktop and mobile as a PWA",
      "100% local browser storage",
    ],
  },
  {
    id: "wasserhaerte-oesterreich",
    name: "Austria Water Hardness Atlas (°dH)",
    repoSlug: "paul1064/wasserhaerte-oesterreich",
    repoUrl: "https://github.com/paul1064/wasserhaerte-oesterreich",
    liveUrl: "https://paul1064.github.io/wasserhaerte-oesterreich/",
    liveLabel: "Look up °dH",
    category: "web-tools",
    categoryBadge: "Utility · Austria",
    accentTone: "cyan",
    language: "Python · Static HTML",
    summary:
      "Directory of official Austrian water hardness values (°dH) by municipality and district — including utility sources and appliance dosing notes.",
    highlights: [
      "Instant municipality lookup from Tyrol to Vienna without ad banners",
      "Practical dosing settings for dishwashers, espresso machines & laundry",
    ],
  },
  {
    id: "oracle-playtest-gate",
    name: "Oracle Playtest Gate",
    repoSlug: "paul1064/oracle-playtest-gate",
    repoUrl: "https://github.com/paul1064/oracle-playtest-gate",
    category: "ai-agents",
    categoryBadge: "QA · A* Oracle",
    accentTone: "magenta",
    language: "JavaScript · Node.js",
    summary:
      "Automated fresh-eyes UX playtest linter paired with a 710k nodes/s BFS/A* state-space explorer to catch dead links and UI dead ends.",
    highlights: [
      "Catches missing click affordances & keyboard layout traps",
      "Zero-dependency CLI & CI verification gate",
    ],
  },
  {
    id: "agent-cache-guard",
    name: "Agent Cache Guard",
    repoSlug: "paul1064/agent-cache-guard",
    repoUrl: "https://github.com/paul1064/agent-cache-guard",
    category: "ai-agents",
    categoryBadge: "LLM FinOps · Security",
    accentTone: "acid",
    language: "JavaScript · MCP",
    summary:
      "Prompt-cache linter against costly prefix breaks, read-only allowlist generator from session logs, and SHA-256 audit chain for coding agents.",
    highlights: [
      "Checks cache breakpoints, TTL ordering & system prompt stability",
      "Cleanly separates read-only tools from write operations",
    ],
  },
  {
    id: "agent-workflow-skills",
    name: "Agent Workflow Skills",
    repoSlug: "paul1064/agent-workflow-skills",
    repoUrl: "https://github.com/paul1064/agent-workflow-skills",
    category: "ai-agents",
    categoryBadge: "Agentic Coding",
    accentTone: "cyan",
    language: "JavaScript · Markdown",
    summary:
      "Modular collection of field-tested agent skills with measurable goal signals, oracle state search, and invariant checks for repeatable engineering.",
    highlights: [
      "Compact workflows backed by real-system verification",
      "Drop-in ready for local coding agents",
    ],
  },
  {
    id: "aetheros",
    name: "AetherOS — Agentic Linux Stack",
    repoSlug: "paul1064/AetherOS",
    repoUrl: "https://github.com/paul1064/AetherOS",
    category: "ai-agents",
    categoryBadge: "Linux · Local AI",
    accentTone: "magenta",
    language: "Python · systemd · Linux",
    summary:
      "Local-first Linux architecture built on systemd, Ollama, Podman, Hyprland, SQLite, ChromaDB, and Btrfs snapshots for local AI agents.",
    highlights: [
      "Isolated via rootless containers & Btrfs instant rollbacks",
      "Runs 100% locally without cloud dependencies",
    ],
  },
  {
    id: "focus-flow",
    name: "Focus Flow — Minimal Focus Timer",
    repoSlug: "paul1064/focus-flow",
    repoUrl: "https://github.com/paul1064/focus-flow",
    liveUrl: "https://paul1064.github.io/focus-flow/",
    liveLabel: "Start Timer",
    category: "web-tools",
    categoryBadge: "Focus · Browser Tool",
    accentTone: "acid",
    language: "JavaScript · HTML",
    summary:
      "Distraction-free focus and deep-work timer right in your browser — no account, no ads, and no tracking.",
    highlights: [
      "Ready immediately on desktop and mobile",
      "100% local in the browser with zero external dependencies",
    ],
  },
];

export function getAiPortalsFeature(locale: "de" | "en") {
  return locale === "en" ? AI_PORTALS_FEATURE_EN : AI_PORTALS_FEATURE;
}

export function getGithubRepos(locale: "de" | "en"): GitHubRepoItem[] {
  return locale === "en" ? GITHUB_REPOS_EN : GITHUB_REPOS;
}

