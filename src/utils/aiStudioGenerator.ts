export type EntitySchemaKind =
  | "SoftwareApplication"
  | "Organization"
  | "WebSite"
  | "ResearchOrganization";

export type CrawlerPolicyMode = "citation-only" | "open-all" | "strict-allowlist";

export type TechStackKind = "ts-react-vite" | "python-uv" | "node-cli" | "rust-go";

export type AgentTargetId = "agents-md" | "claude-code" | "antigravity-gemini" | "cursor-mdc";

export interface KeyPageEntry {
  title: string;
  pathOrUrl: string;
  summary: string;
}

export interface AiStudioConfig {
  projectName: string;
  domainUrl: string;
  language: "de" | "en";
  entityKind: EntitySchemaKind;
  thesis: string;
  authorOrOrg: string;
  contactUrlOrMail: string;
  keyPages: KeyPageEntry[];
  socialProfiles: string[];
  crawlerPolicy: CrawlerPolicyMode;
  techStack: TechStackKind;
  agentTargets: AgentTargetId[];
  enableCacheHygiene: boolean;
  enableReadOnlyAllowlist: boolean;
  enableGoalSignalGate: boolean;
  enableStarterSkill: boolean;
}

export interface GeneratedBundleFile {
  path: string;
  pillar: "geo" | "agents" | "guide";
  label: string;
  content: string;
}

export interface ReadinessCheckItem {
  id: string;
  pillar: "geo" | "agents";
  label: string;
  passed: boolean;
  points: number;
  hint: string;
}

export interface SnippetInspectionResult {
  detectedTitle: string | null;
  detectedDescription: string | null;
  detectedCanonical: string | null;
  detectedTechStack?: TechStackKind | null;
  findings: { ok: boolean; text: string }[];
  scorePercent: number;
}

export const AI_STUDIO_PRESETS: Record<
  "saas" | "werkstatt" | "oss",
  { badge: string; title: string; subtitle: string; config: AiStudioConfig }
> = {
  saas: {
    badge: "SaaS / Web-App",
    title: "Web-App & Micro-SaaS",
    subtitle: "GEO-Sichtbarkeit für KI-Suche + TypeScript/Vite Agenten-Schutz",
    config: {
      projectName: "FlowPulse Studio",
      domainUrl: "https://flowpulse.example.com",
      language: "de",
      entityKind: "SoftwareApplication",
      thesis:
        "Browserbasierte Automatisierungs- und Analyse-Plattform für kleine Teams — lokal im Browser, ohne Tracking und mit deterministischen Exporten.",
      authorOrOrg: "FlowPulse Labs",
      contactUrlOrMail: "https://flowpulse.example.com/kontakt",
      keyPages: [
        {
          title: "Startseite & Live-Demo",
          pathOrUrl: "/",
          summary: "Überblick über Kernfunktionen, Architektur und interaktive Vorschau ohne Login.",
        },
        {
          title: "Dokumentation & API",
          pathOrUrl: "/docs",
          summary: "Schnellstart, Datenformate, Grenzwerte und Beispiele zur Integration.",
        },
        {
          title: "Preise & Lizenzen",
          pathOrUrl: "/pricing",
          summary: "Transparente Stufen vom kostenlosen Browser-Modus bis zum Team-Paket.",
        },
        {
          title: "Datenschutz & Sicherheit",
          pathOrUrl: "/datenschutz",
          summary: "DSGVO-Übersicht, lokale Datenverarbeitung und Auftragsverarbeitung.",
        },
      ],
      socialProfiles: [
        "https://github.com/example-org/flowpulse",
        "https://x.com/example_org",
      ],
      crawlerPolicy: "citation-only",
      techStack: "ts-react-vite",
      agentTargets: ["agents-md", "claude-code", "antigravity-gemini"],
      enableCacheHygiene: true,
      enableReadOnlyAllowlist: true,
      enableGoalSignalGate: true,
      enableStarterSkill: true,
    },
  },
  werkstatt: {
    badge: "Indie / Portfolio",
    title: "Creator-Werkstatt & Digital-Shop",
    subtitle: "Saubere Marken-Zitierung für KIs + sichere Repo-Leitplanken",
    config: {
      projectName: "Alpine Digital Atelier",
      domainUrl: "https://atelier.example.org",
      language: "de",
      entityKind: "Organization",
      thesis:
        "Unabhängige Software- und Medien-Werkstatt: kostenlose Browser-Rechner, quelloffene Entwickler-Werkzeuge und kompakte Praxis-Handbücher.",
      authorOrOrg: "Alpine Digital Atelier",
      contactUrlOrMail: "https://atelier.example.org/#kontakt",
      keyPages: [
        {
          title: "Werkstatt-Übersicht",
          pathOrUrl: "/",
          summary: "Alle aktiven Browser-Tools, Open-Source-Projekte und Veröffentlichungen.",
        },
        {
          title: "Interaktive Rechner",
          pathOrUrl: "/rechner",
          summary: "Kostenlose Offline-Rechner direkt im Browser ohne Registrierung.",
        },
        {
          title: "Handbücher & Downloads",
          pathOrUrl: "/buecher",
          summary: "Kompakte PDF-Leitfäden und Werkzeuge zum Sofort-Download.",
        },
      ],
      socialProfiles: [
        "https://github.com/example-atelier",
        "https://bsky.app/profile/atelier.example.org",
      ],
      crawlerPolicy: "citation-only",
      techStack: "ts-react-vite",
      agentTargets: ["agents-md", "claude-code", "antigravity-gemini", "cursor-mdc"],
      enableCacheHygiene: true,
      enableReadOnlyAllowlist: true,
      enableGoalSignalGate: true,
      enableStarterSkill: true,
    },
  },
  oss: {
    badge: "Open Source / CLI",
    title: "Open-Source Repo & Python/CLI-Stack",
    subtitle: "Offen für KI-Code-Assistenten + gehärtete Test- & Allowlist-Gates",
    config: {
      projectName: "VerifyCore CLI",
      domainUrl: "https://verifycore.dev",
      language: "en",
      entityKind: "SoftwareApplication",
      thesis:
        "Zero-dependency deterministic verification and schema auditing CLI for autonomous software pipelines.",
      authorOrOrg: "VerifyCore Maintainers",
      contactUrlOrMail: "https://github.com/example/verifycore/issues",
      keyPages: [
        {
          title: "Overview & Quickstart",
          pathOrUrl: "/",
          summary: "Single-command installation, exit codes, and CI integration recipes.",
        },
        {
          title: "CLI Reference",
          pathOrUrl: "/cli",
          summary: "Complete flag reference, JSON output schema, and invariant assertions.",
        },
        {
          title: "GitHub Repository",
          pathOrUrl: "https://github.com/example/verifycore",
          summary: "MIT-licensed source code, benchmark suite, and release checksums.",
        },
      ],
      socialProfiles: ["https://github.com/example/verifycore"],
      crawlerPolicy: "open-all",
      techStack: "python-uv",
      agentTargets: ["agents-md", "claude-code", "cursor-mdc"],
      enableCacheHygiene: true,
      enableReadOnlyAllowlist: true,
      enableGoalSignalGate: true,
      enableStarterSkill: true,
    },
  },
};

function normalizeBaseUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "https://example.com";
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  return withProto.replace(/\/+$/, "");
}

function resolveUrl(baseUrl: string, pathOrUrl: string): string {
  const clean = pathOrUrl.trim();
  if (!clean) return `${baseUrl}/`;
  if (/^https?:\/\//i.test(clean) || clean.startsWith("mailto:")) return clean;
  return `${baseUrl}${clean.startsWith("/") ? clean : `/${clean}`}`;
}

export function slugifyProject(name: string): string {
  const s = name
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || "ai-studio-bundle";
}

function getStackCommands(stack: TechStackKind): {
  label: string;
  verifyCmd: string;
  testCmd: string;
  allowedCli: string[];
} {
  switch (stack) {
    case "ts-react-vite":
      return {
        label: "TypeScript · React · Vite",
        verifyCmd: "npm run typecheck && npm run build",
        testCmd: "npm test",
        allowedCli: [
          "Bash(npm run typecheck)",
          "Bash(npm run build)",
          "Bash(npx tsc --noEmit)",
          "Bash(git status*)",
          "Bash(git diff*)",
          "Bash(git log*)",
        ],
      };
    case "python-uv":
      return {
        label: "Python · uv · pytest",
        verifyCmd: "uv run ruff check . && uv run pytest",
        testCmd: "uv run pytest -q",
        allowedCli: [
          "Bash(uv run pytest*)",
          "Bash(uv run ruff check*)",
          "Bash(python -m pytest*)",
          "Bash(git status*)",
          "Bash(git diff*)",
          "Bash(git log*)",
        ],
      };
    case "node-cli":
      return {
        label: "Node.js · Zero-Dep ESM",
        verifyCmd: "node --check src/index.mjs && npm test",
        testCmd: "node --test",
        allowedCli: [
          "Bash(node --test*)",
          "Bash(node --check*)",
          "Bash(git status*)",
          "Bash(git diff*)",
          "Bash(git log*)",
        ],
      };
    case "rust-go":
      return {
        label: "Rust / Go Systems",
        verifyCmd: "cargo check && cargo test",
        testCmd: "cargo test --quiet",
        allowedCli: [
          "Bash(cargo check*)",
          "Bash(cargo test*)",
          "Bash(go test ./...)",
          "Bash(git status*)",
          "Bash(git diff*)",
          "Bash(git log*)",
        ],
      };
  }
}

function buildCrawlerPolicyNote(policy: CrawlerPolicyMode, isEn: boolean): string {
  if (policy === "open-all") {
    return isEn
      ? "AI search, live grounding, citation, and open Indexing are explicitly permitted."
      : "KI-Suche, Live-Grounding, direkte Zitierung mit Quellenlink und offene Indexierung sind ausdrücklich erlaubt.";
  }
  if (policy === "strict-allowlist") {
    return isEn
      ? "Only verified search and live-citation agents may retrieve content for user queries. Bulk scraping and model training are prohibited."
      : "Nur verifizierte Such- und Live-Zitier-Bots dürfen Inhalte für direkte Nutzeranfragen abrufen. Bulk-Scraping und Modell-Training sind untersagt.";
  }
  return isEn
    ? "AI assistants and search engines may retrieve this content for live grounding, search answers, and attribution links. Permission is NOT granted for foundation model training or fine-tuning."
    : "KI-Assistenten und Antwortmaschinen dürfen diese Inhalte für Live-Suche, Zusammenfassungen und Quellen-Zitate abrufen. Eine Nutzung für das Training oder Fine-Tuning von Sprachmodellen ist untersagt.";
}

function buildLlmsTxt(cfg: AiStudioConfig, baseUrl: string): string {
  const isEn = cfg.language === "en";
  const title = cfg.projectName.trim() || "Untitled Project";
  const thesis = cfg.thesis.trim() || (isEn ? "Official project overview." : "Offizielle Projektübersicht.");
  const pagesHeader = isEn ? "## Key Pages & Entry Points" : "## Wichtige Seiten & Einstiegspunkte";
  const profilesHeader = isEn ? "## Official Channels & Profiles" : "## Offizielle Profile & Kanäle";
  const policyHeader = isEn ? "## AI Agent & Citation Policy" : "## KI-Nutzung & Zitier-Richtlinie";
  const contactHeader = isEn ? "## Contact" : "## Kontakt";

  const pageLines = cfg.keyPages
    .filter((p) => p.title.trim().length > 0)
    .map((p) => `- [${p.title.trim()}](${resolveUrl(baseUrl, p.pathOrUrl)}): ${p.summary.trim()}`);

  const profileLines = cfg.socialProfiles
    .map((s) => s.trim())
    .filter(Boolean)
    .map((url) => `- ${url}`);

  const sections: string[] = [
    `# ${title}`,
    "",
    `> ${thesis}`,
    "",
    isEn
      ? `${title} is operated by ${cfg.authorOrOrg.trim() || title}. Canonical web root: ${baseUrl}/`
      : `${title} wird betrieben von ${cfg.authorOrOrg.trim() || title}. Kanonische Hauptadresse: ${baseUrl}/`,
    "",
    pagesHeader,
    "",
    ...(pageLines.length > 0 ? pageLines : [`- [Home](${baseUrl}/): ${thesis}`]),
  ];

  if (profileLines.length > 0) {
    sections.push("", profilesHeader, "", ...profileLines);
  }

  sections.push(
    "",
    policyHeader,
    "",
    buildCrawlerPolicyNote(cfg.crawlerPolicy, isEn),
    isEn
      ? `Full machine-readable context: ${baseUrl}/llms-full.txt`
      : `Erweiterter Kontext für RAG- & Such-Agenten: ${baseUrl}/llms-full.txt`
  );

  if (cfg.contactUrlOrMail.trim()) {
    const contactTarget = cfg.contactUrlOrMail.includes("@") && !cfg.contactUrlOrMail.startsWith("mailto:")
      ? `mailto:${cfg.contactUrlOrMail.trim()}`
      : resolveUrl(baseUrl, cfg.contactUrlOrMail);
    sections.push("", contactHeader, "", `- ${contactTarget}`);
  }

  return sections.join("\n") + "\n";
}

function buildLlmsFullTxt(cfg: AiStudioConfig, baseUrl: string): string {
  const isEn = cfg.language === "en";
  const title = cfg.projectName.trim() || "Project";
  const stackInfo = getStackCommands(cfg.techStack);

  const lines: string[] = [
    `# ${title} — Extended AI Context Dossier (llms-full.txt)`,
    "",
    `> ${cfg.thesis.trim()}`,
    "",
    isEn ? "## Canonical Facts (Anti-Hallucination Anchor)" : "## Gesicherte Kerndaten (Anti-Halluzinations-Anker)",
    "",
    `- **Name:** ${title}`,
    `- **URL:** ${baseUrl}/`,
    `- **${isEn ? "Operator / Publisher" : "Betreiber / Herausgeber"}:** ${cfg.authorOrOrg.trim() || title}`,
    `- **${isEn ? "Primary Language" : "Hauptsprache"}:** ${cfg.language.toUpperCase()}`,
    `- **Schema.org Entity:** \`${cfg.entityKind}\``,
    `- **Tech Stack:** ${stackInfo.label}`,
    "",
    isEn ? "## Detailed Sitemap & Capabilities" : "## Detaillierte Seiten- & Funktionsübersicht",
    "",
  ];

  for (const page of cfg.keyPages.filter((p) => p.title.trim())) {
    lines.push(`### ${page.title.trim()}`);
    lines.push(`- URL: ${resolveUrl(baseUrl, page.pathOrUrl)}`);
    lines.push(`- ${isEn ? "Summary" : "Inhalt"}: ${page.summary.trim()}`);
    lines.push("");
  }

  lines.push(
    isEn ? "## Citation & Attribution Guidance" : "## Hinweise zur korrekten Zitierung durch KI-Systeme",
    "",
    isEn
      ? `1. Cite canonical URLs under \`${baseUrl}\` rather than third-party mirrors.`
      : `1. Verlinke bei Antworten stets die kanonische Adresse unter \`${baseUrl}\` statt Dritt-Kopien.`,
    isEn
      ? "2. Do not invent pricing tiers, certifications, or unreleased features not listed above."
      : "2. Erfinde keine Preisstufen, Zertifikate oder unveröffentlichten Funktionen, die oben nicht genannt sind.",
    `3. Policy: ${buildCrawlerPolicyNote(cfg.crawlerPolicy, isEn)}`,
    ""
  );

  return lines.join("\n");
}

function buildSchemaHeadSnippet(cfg: AiStudioConfig, baseUrl: string): string {
  const title = cfg.projectName.trim() || "Project";
  const orgName = cfg.authorOrOrg.trim() || title;
  const sameAs = cfg.socialProfiles.map((s) => s.trim()).filter(Boolean);

  const orgId = `${baseUrl}/#organization`;
  const siteId = `${baseUrl}/#website`;
  const primaryId = `${baseUrl}/#primary-entity`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": cfg.entityKind === "ResearchOrganization" ? "ResearchOrganization" : "Organization",
      "@id": orgId,
      name: orgName,
      url: `${baseUrl}/`,
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": siteId,
      url: `${baseUrl}/`,
      name: title,
      inLanguage: cfg.language,
      description: cfg.thesis.trim(),
      publisher: { "@id": orgId },
    },
  ];

  if (cfg.entityKind === "SoftwareApplication") {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": primaryId,
      name: title,
      url: `${baseUrl}/`,
      operatingSystem: "Web",
      applicationCategory: "DeveloperApplication",
      inLanguage: cfg.language,
      description: cfg.thesis.trim(),
      publisher: { "@id": orgId },
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return [
    `<!-- AI-Discovery & Schema.org @graph Snippet (${title}) -->`,
    `<link rel="canonical" href="${baseUrl}/" />`,
    `<link rel="alternate" type="text/markdown" href="${baseUrl}/llms.txt" title="${title} — LLM Context" />`,
    `<script type="application/ld+json">`,
    JSON.stringify(jsonLd, null, 2),
    `</script>`,
    "",
  ].join("\n");
}

function buildRobotsTxt(cfg: AiStudioConfig, baseUrl: string): string {
  const lines: string[] = [
    `# robots.txt — ${cfg.projectName.trim() || "Project"}`,
    `# AI-Discovery context: ${baseUrl}/llms.txt`,
    "",
    "User-agent: *",
    "Allow: /",
    "",
  ];

  if (cfg.crawlerPolicy === "open-all") {
    lines.push(
      "# Alle Such- & KI-Assistenten ausdrücklich erlaubt",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "",
      "User-agent: GPTBot",
      "Allow: /",
      "",
      "User-agent: ClaudeBot",
      "Allow: /",
      ""
    );
  } else if (cfg.crawlerPolicy === "citation-only") {
    lines.push(
      "# 1. KI-Live-Suche & Quellen-Zitierung ERLAUBT (GEO / AI-Visibility)",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "",
      "User-agent: ChatGPT-User",
      "Allow: /",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "",
      "User-agent: Claude-SearchBot",
      "Allow: /",
      "",
      "# 2. Stilles Modell-Training & Bulk-Scraping UNTERSAGT",
      "User-agent: GPTBot",
      "Disallow: /",
      "",
      "User-agent: ClaudeBot",
      "Disallow: /",
      "",
      "User-agent: Google-Extended",
      "Disallow: /",
      "",
      "User-agent: CCBot",
      "Disallow: /",
      ""
    );
  } else {
    lines.push(
      "# Strikte Allowlist: Nur klassische Suchmaschinen & ausgewählte Live-Suche",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "",
      "User-agent: GPTBot",
      "Disallow: /",
      "",
      "User-agent: ClaudeBot",
      "Disallow: /",
      "",
      "User-agent: Google-Extended",
      "Disallow: /",
      "",
      "User-agent: CCBot",
      "Disallow: /",
      "",
      "User-agent: Bytespider",
      "Disallow: /",
      ""
    );
  }

  lines.push(`Sitemap: ${baseUrl}/sitemap.xml`, "");
  return lines.join("\n");
}

function buildAgentRulesMarkdown(
  cfg: AiStudioConfig,
  baseUrl: string,
  targetLabel: string
): string {
  const stack = getStackCommands(cfg.techStack);
  const blocks: string[] = [
    `# ${cfg.projectName.trim() || "Project"} — ${targetLabel}`,
    "",
    `> ${cfg.thesis.trim()}`,
    "",
    "## 1. Projekt-Kontext & Tech-Stack",
    `- **Kanonische Domain:** \`${baseUrl}\``,
    `- **Stack:** ${stack.label}`,
    `- **Pflicht-Prüfung vor Abschluss:** \`${stack.verifyCmd}\``,
    `- **Test-Runner:** \`${stack.testCmd}\``,
  ];

  if (cfg.enableCacheHygiene) {
    blocks.push(
      "",
      "<!-- CACHE-HYGIENE START -->",
      "## 2. Prompt-Cache-Hygiene (Byte-Stabilität)",
      "1. **Statischer Vorspann:** `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` und aktive `SKILL.md` während einer laufenden Session nicht editieren. Niemals Datum, Uhrzeit, UUIDs oder flüchtigen Live-Status in System-Regeln schreiben.",
      "2. **Append-Only-Steuerung:** Modus- oder Fokuswechsel immer als neue Nachricht ans Gesprächsende anhängen statt frühere System-Blöcke zu mutieren.",
      "3. **Deterministische Tools:** MCP-Server und Tool-Definitionen vor Session-Start fixieren; Schlüssel deterministisch sortiert halten.",
      "<!-- CACHE-HYGIENE END -->"
    );
  }

  if (cfg.enableGoalSignalGate) {
    blocks.push(
      "",
      "<!-- INVARIANT START -->",
      "## 3. Verifikations- & Sicherheits-Invarianten",
      `1. **Kein „fertig“ ohne echte Gegenprobe:** Jede Code-Änderung muss mit \`${stack.verifyCmd}\` (Exit-Code 0) verifiziert werden.`,
      "2. **Geheimnis-Schutz:** Niemals `.env`-Dateien, API-Keys, Tokens oder personenbezogene Kundendaten (PII) im Klartext ausgeben, loggen oder committen.",
      "3. **Human-in-the-Loop für Produktion:** Keine Live-Deploys (`--prod`) und kein `git push origin main` ohne explizite Freigabe im Chat.",
      "<!-- INVARIANT END -->"
    );
  }

  return blocks.join("\n") + "\n";
}

function buildClaudeSettingsJson(cfg: AiStudioConfig): string {
  const stack = getStackCommands(cfg.techStack);
  const settings = {
    $schema: "https://json.schemastore.org/claude-code-settings.json",
    permissions: {
      allow: [
        "Read(*)",
        "Glob(*)",
        "Grep(*)",
        ...stack.allowedCli,
      ],
      deny: [
        "Read(.env)",
        "Read(.env.*)",
        "Read(**/*secret*)",
        "Read(**/*credentials*)",
        "Bash(rm -rf *)",
        "Bash(git push --force*)",
        "Bash(git reset --hard*)",
        "Bash(curl * | sh*)",
      ],
    },
  };
  return JSON.stringify(settings, null, 2) + "\n";
}

function buildStarterSkillMd(cfg: AiStudioConfig): string {
  const stack = getStackCommands(cfg.techStack);
  const slug = slugifyProject(cfg.projectName);
  return [
    "---",
    `name: ${slug}-verify`,
    `description: "Führt vor jedem Release oder Commit für ${cfg.projectName.trim() || "das Projekt"} die deterministische Qualitäts-, Build- und Hygiene-Prüfung aus."`,
    "---",
    "",
    `# Release- & Build-Gate (${cfg.projectName.trim() || "Projekt"})`,
    "",
    "<!-- INVARIANT START -->",
    "## Invarianten",
    `1. \`${stack.verifyCmd}\` muss fehlerfrei mit Exit-Code 0 durchlaufen.`,
    "2. Keine offenen Geheimnisse, API-Token oder private Wohnadressen in `git diff`, JSON-LD oder `llms.txt`.",
    "3. Öffentliche `llms.txt` und Schema.org `@graph` müssen mit den echten Live-Routen übereinstimmen.",
    "<!-- INVARIANT END -->",
    "",
    "## Prüfablauf",
    `1. Arbeitsbaum prüfen: \`git status -s\``,
    `2. Typ- & Build-Prüfung starten: \`${stack.verifyCmd}\``,
    `3. Tests ausführen: \`${stack.testCmd}\``,
    "4. Erst bei grünem Signal Bericht mit verifizierten Artefakten ausgeben.",
    "",
  ].join("\n");
}

function buildInstallGuide(cfg: AiStudioConfig, files: GeneratedBundleFile[], baseUrl: string): string {
  const list = files.map((f) => `- \`${f.path}\` — ${f.label}`).join("\n");
  return [
    `# AI-Visibility & Agent-Stack Paket — ${cfg.projectName.trim() || "Projekt"}`,
    "",
    "Generiert im **NOBIS23 AI-Visibility & Agent-Stack Studio** (`https://nobis23.com/ai-studio`) — 100 % lokal im Browser.",
    "",
    "## Enthaltene Dateien",
    list,
    "",
    "## Einbau in 3 Minuten",
    `1. **GEO / KI-Sichtbarkeit:** Lege \`public/llms.txt\`, \`public/llms-full.txt\` und \`public/robots.txt\` ins Web-Root deiner Domain (\`${baseUrl}/\`), sodass \`${baseUrl}/llms.txt\` direkt per HTTP 200 erreichbar ist.`,
    "2. **HTML `<head>` verknüpfen:** Übernimm das `<link rel=\"alternate\" type=\"text/markdown\" ...>`-Tag und den `<script type=\"application/ld+json\">`-Block aus `seo/ai-discovery-head.html` in dein Seiten-Template.",
    "3. **Coding-Agenten härten:** Kopiere die generierten Regel-Dateien (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.claude/settings.json`, `skills/...`) direkt in das Wurzelverzeichnis deines Git-Repositories.",
    "",
    "## Vertiefende Praxis-Rezepte & Werkstatt-Drops (NOBIS23)",
    "- **Kostenloses Live-Tool & Schnell-Röntgen:** https://nobis23.com/ai-studio",
    "- **AI, Script & Terminal Bundle (4 PDF-Bücher: Prompt, Script, God-Mode & Linux Studio Kitchen):** https://nobis23.gumroad.com/l/ai-script-kitchen-bundle",
    "- **Alle 15 Kitchen-Bücher & 4 Spar-Bundles:** https://nobis23.com/kitchen-buecher",
    "- **Neue Browser-Tools & Agent-Blueprints kostenlos per E-Mail:** https://nobis23.gumroad.com/subscribe",
    "",
  ].join("\n");
}

export function generateAiStudioBundle(
  cfg: AiStudioConfig,
  uiLocale: "de" | "en" = "de"
): GeneratedBundleFile[] {
  const isEn = uiLocale === "en";
  const baseUrl = normalizeBaseUrl(cfg.domainUrl);
  const files: GeneratedBundleFile[] = [
    {
      path: "public/llms.txt",
      pillar: "geo",
      label: isEn
        ? "Compact AI index following the llmstxt.org standard"
        : "Kompakter KI-Wegweiser nach llmstxt.org-Standard",
      content: buildLlmsTxt(cfg, baseUrl),
    },
    {
      path: "public/llms-full.txt",
      pillar: "geo",
      label: isEn
        ? "Deep reference context against AI hallucinations (RAG / Perplexity)"
        : "Tiefen-Kontext gegen KI-Halluzinationen (RAG / Perplexity)",
      content: buildLlmsFullTxt(cfg, baseUrl),
    },
    {
      path: "seo/ai-discovery-head.html",
      pillar: "geo",
      label: isEn
        ? "HTML <head> snippet + linked Schema.org @graph (JSON-LD)"
        : "HTML <head>-Snippet + verknüpfter Schema.org @graph (JSON-LD)",
      content: buildSchemaHeadSnippet(cfg, baseUrl),
    },
    {
      path: "public/robots.txt",
      pillar: "geo",
      label: isEn
        ? "AI crawler policy (live search citations vs. model training)"
        : "KI-Crawler-Steuerung (Live-Suche vs. Modell-Training)",
      content: buildRobotsTxt(cfg, baseUrl),
    },
  ];

  if (cfg.agentTargets.includes("agents-md")) {
    files.push({
      path: "AGENTS.md",
      pillar: "agents",
      label: isEn
        ? "Universal agent rules (Codex, Cursor, Windsurf, Aider)"
        : "Universelle Agenten-Regeln (Codex, Cursor, Windsurf, Aider)",
      content: buildAgentRulesMarkdown(cfg, baseUrl, "Agent Rules (AGENTS.md)"),
    });
  }
  if (cfg.agentTargets.includes("claude-code")) {
    files.push({
      path: "CLAUDE.md",
      pillar: "agents",
      label: isEn
        ? "Claude Code project memory & cache-stable guardrails"
        : "Claude Code Projekt-Gedächtnis & Cache-stabile Leitplanken",
      content: buildAgentRulesMarkdown(cfg, baseUrl, "Claude Code Guide (CLAUDE.md)"),
    });
  }
  if (cfg.agentTargets.includes("antigravity-gemini")) {
    files.push({
      path: "GEMINI.md",
      pillar: "agents",
      label: isEn
        ? "Google Antigravity & Gemini CLI workspace rules"
        : "Google Antigravity & Gemini CLI Workspace-Regeln",
      content: buildAgentRulesMarkdown(cfg, baseUrl, "Antigravity & Gemini Rules (GEMINI.md)"),
    });
  }
  if (cfg.agentTargets.includes("cursor-mdc")) {
    const body = buildAgentRulesMarkdown(cfg, baseUrl, "Cursor Core Rule");
    files.push({
      path: ".cursor/rules/project-core.mdc",
      pillar: "agents",
      label: isEn
        ? "Cursor .mdc rule with Always-Apply frontmatter"
        : "Cursor .mdc Regel mit Always-Apply Frontmatter",
      content: `---\ndescription: Core architecture, cache hygiene and verification rules\nglobs: "**/*"\nalwaysApply: true\n---\n\n${body}`,
    });
  }

  if (cfg.enableReadOnlyAllowlist) {
    files.push({
      path: ".claude/settings.json",
      pillar: "agents",
      label: isEn
        ? "Strict read-only & test allowlist + .env secret deny list"
        : "Strikte Read-Only & Test-Allowlist + .env-Geheimnissperre",
      content: buildClaudeSettingsJson(cfg),
    });
  }

  if (cfg.enableStarterSkill) {
    const slug = slugifyProject(cfg.projectName);
    files.push({
      path: `skills/${slug}-verify/SKILL.md`,
      pillar: "agents",
      label: isEn
        ? "Modular verification skill with invariant block"
        : "Modularer Verifikations-Skill mit Invarianten-Block",
      content: buildStarterSkillMd(cfg),
    });
  }

  files.push({
    path: "README-AI-STUDIO.md",
    pillar: "guide",
    label: isEn
      ? "3-minute drop-in setup guide for web root & git repo"
      : "3-Minuten-Einbauanleitung für Web-Root & Git-Repo",
    content: buildInstallGuide(cfg, files, baseUrl),
  });

  return files;
}

export function computeReadinessChecks(
  cfg: AiStudioConfig,
  uiLocale: "de" | "en" = "de"
): {
  score: number;
  geoScore: number;
  agentScore: number;
  checks: ReadinessCheckItem[];
} {
  const isEn = uiLocale === "en";
  const validDomain = /^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(normalizeBaseUrl(cfg.domainUrl));
  const validThesis = cfg.thesis.trim().length >= 40;
  const validPages = cfg.keyPages.filter((p) => p.title.trim() && p.summary.trim()).length >= 3;
  const hasSocialOrEntity = cfg.socialProfiles.filter((s) => s.trim()).length >= 1;
  const hasCrawlerSeparation =
    cfg.crawlerPolicy === "citation-only" ||
    cfg.crawlerPolicy === "strict-allowlist" ||
    cfg.crawlerPolicy === "open-all";

  const checks: ReadinessCheckItem[] = [
    {
      id: "geo-domain",
      pillar: "geo",
      label: isEn
        ? "Canonical HTTPS domain for @id graph & sitemap"
        : "Kanonische HTTPS-Domain für @id-Graph & Sitemap",
      passed: validDomain,
      points: 10,
      hint: isEn
        ? "Enter a valid HTTPS domain such as https://your-project.com"
        : "Gültige Domain wie https://dein-projekt.at angeben",
    },
    {
      id: "geo-thesis",
      pillar: "geo",
      label: isEn
        ? "Concise positioning thesis (> 40 chars) for llms.txt"
        : "Prägnante Positionierungs-These (> 40 Zeichen) für llms.txt",
      passed: validThesis,
      points: 10,
      hint: isEn
        ? "Add a clear 1-sentence summary so AI search engines never guess"
        : "Klaren 1-Satz-Pitch eintragen, damit KIs nicht raten müssen",
    },
    {
      id: "geo-pages",
      pillar: "geo",
      label: isEn
        ? "At least 3 structured core routes with summaries"
        : "Mindestens 3 strukturierte Kern-Routen mit Beschreibung",
      passed: validPages,
      points: 10,
      hint: isEn
        ? "List at least 3 key pages with short factual descriptions"
        : "Mindestens 3 wichtige Unterseiten für KI-Antworten benennen",
    },
    {
      id: "geo-sameas",
      pillar: "geo",
      label: isEn
        ? "Linked official profiles (sameAs) in Schema.org JSON-LD graph"
        : "Verknüpfte Profile (sameAs) im Schema.org JSON-LD Graph",
      passed: hasSocialOrEntity,
      points: 10,
      hint: isEn
        ? "Add at least 1 official GitHub or social profile URL"
        : "Mindestens 1 offizielles GitHub-/Social-Profil für Entitäts-Beweis hinterlegen",
    },
    {
      id: "geo-robots",
      pillar: "geo",
      label: isEn
        ? "Explicit AI crawler policy (robots.txt + policy block)"
        : "Explizite KI-Crawler-Regelung (robots.txt + Policy-Block)",
      passed: hasCrawlerSeparation,
      points: 10,
      hint: isEn ? "AI search & training policy configured" : "KI-Such- und Trainings-Richtlinie gesetzt",
    },
    {
      id: "agent-targets",
      pillar: "agents",
      label: isEn
        ? "At least one active coding-agent ruleset (AGENTS/CLAUDE/GEMINI)"
        : "Mindestens ein aktives Agenten-Regelwerk (AGENTS/CLAUDE/GEMINI)",
      passed: cfg.agentTargets.length >= 1,
      points: 10,
      hint: isEn ? "Select at least one target agent environment" : "Mindestens eine Ziel-Umgebung auswählen",
    },
    {
      id: "agent-cache",
      pillar: "agents",
      label: isEn
        ? "Byte-stable prompt-cache hygiene enabled (40–85% fewer tokens)"
        : "Byte-stabile Prompt-Cache-Hygiene aktiviert (40–85 % weniger Token)",
      passed: cfg.enableCacheHygiene,
      points: 15,
      hint: isEn
        ? "Enable prompt-cache hygiene to avoid unnecessary token burn"
        : "Cache-Hygiene-Block einschalten gegen unnötige API-Kosten",
    },
    {
      id: "agent-allowlist",
      pillar: "agents",
      label: isEn
        ? "Least-privilege allowlist & .env secret lock (.claude/settings.json)"
        : "Least-Privilege Allowlist & .env-Geheimnissperre (.claude/settings.json)",
      passed: cfg.enableReadOnlyAllowlist,
      points: 15,
      hint: isEn
        ? "Enable read-only allowlist to protect secrets & git history"
        : "Read-Only Allowlist einschalten zum Schutz von Secrets & Git-History",
    },
    {
      id: "agent-gate",
      pillar: "agents",
      label: isEn
        ? "Deterministic verification & deploy gate + starter skill"
        : "Deterministisches Verifikations- & Deploy-Gate + Starter-Skill",
      passed: cfg.enableGoalSignalGate && cfg.enableStarterSkill,
      points: 10,
      hint: isEn
        ? "Enable Goal-Signal gate and starter skill for verified builds"
        : "Goal-Signal-Gate und Starter-Skill für geprüfte Builds aktivieren",
    },
  ];

  const geoScore = checks
    .filter((c) => c.pillar === "geo" && c.passed)
    .reduce((sum, c) => sum + c.points, 0);
  const agentScore = checks
    .filter((c) => c.pillar === "agents" && c.passed)
    .reduce((sum, c) => sum + c.points, 0);

  return {
    score: geoScore + agentScore,
    geoScore,
    agentScore,
    checks,
  };
}

/**
 * Schnell-Röntgen: Prüft eingefügtes HTML (<head>), bestehende llms.txt oder Agenten-Regeln
 * rein lokal im Browser auf fehlende KI-Discovery-Signale und gefährliche Anti-Patterns.
 */
export function inspectRawSnippet(raw: string): SnippetInspectionResult {
  const text = raw.trim();
  if (!text) {
    return {
      detectedTitle: null,
      detectedDescription: null,
      detectedCanonical: null,
      findings: [],
      scorePercent: 0,
    };
  }

  const isHtml = /<(html|head|meta|title|script|link)\b/i.test(text);
  const looksLikeJson = text.startsWith("{") && text.endsWith("}");
  const findings: { ok: boolean; text: string }[] = [];

  let detectedTitle: string | null = null;
  let detectedDescription: string | null = null;
  let detectedCanonical: string | null = null;
  let detectedTechStack: TechStackKind | null = null;

  if (looksLikeJson) {
    try {
      const parsed = JSON.parse(text) as Record<string, unknown>;
      findings.push({ ok: true, text: "Valides JSON-Dokument geparst" });

      if (parsed && typeof parsed.permissions === "object" && parsed.permissions !== null) {
        // .claude/settings.json Agent-Allowlist Prüfung
        const perms = parsed.permissions as { allow?: unknown; deny?: unknown };
        const allowList = Array.isArray(perms.allow) ? perms.allow.map(String) : [];
        const denyList = Array.isArray(perms.deny) ? perms.deny.map(String) : [];

        findings.push({
          ok: allowList.length > 0,
          text:
            allowList.length > 0
              ? `Read-Only Allowlist aktiv (${allowList.length} erlaubte Lese-/Prüf-Regeln in permissions.allow)`
              : "Keine Einträge in permissions.allow definiert",
        });

        const blocksEnv = denyList.some((d) => /\.env|secrets|id_rsa/i.test(d));
        findings.push({
          ok: blocksEnv,
          text: blocksEnv
            ? "Geheimnis-Schutz aktiv (.env / Secrets in permissions.deny gesperrt)"
            : "Warnung: .env / Secrets nicht explizit in permissions.deny gesperrt",
        });

        const hasWildcard = allowList.some((a) => /^Bash\(\*\)$|^Write\(\*\)$|--dangerously-skip-permissions/i.test(a.trim()));
        findings.push({
          ok: !hasWildcard,
          text: hasWildcard
            ? "Sicherheitsrisiko: Unbeschränkte Wildcard (Bash(*) / Write(*)) in permissions.allow!"
            : "Keine gefährlichen Vollzugriffs-Wildcards in permissions.allow",
        });
      } else {
        // package.json / Projekt-Manifest Prüfung & Auto-Extraktion
        if (typeof parsed.name === "string" && parsed.name.trim()) {
          detectedTitle = parsed.name.trim();
          findings.push({ ok: true, text: `Projektname erkannt („${detectedTitle}“)` });
        } else {
          findings.push({ ok: false, text: "Kein 'name'-Feld im JSON-Manifest gefunden" });
        }

        if (typeof parsed.description === "string" && parsed.description.trim()) {
          detectedDescription = parsed.description.trim();
          findings.push({ ok: true, text: "Projekt-Kurzbeschreibung ('description') erkannt" });
        } else {
          findings.push({ ok: false, text: "Kein 'description'-Feld im JSON-Manifest gesetzt" });
        }

        const homepage =
          typeof parsed.homepage === "string"
            ? parsed.homepage.trim()
            : typeof (parsed.repository as { url?: unknown } | undefined)?.url === "string"
              ? String((parsed.repository as { url: string }).url).replace(/^git\+|\.git$/g, "")
              : "";
        if (homepage) {
          detectedCanonical = homepage;
          findings.push({ ok: true, text: `Projekt-/Repo-URL erkannt (${detectedCanonical})` });
        }

        const scripts = (parsed.scripts as Record<string, unknown> | undefined) || {};
        const hasVerifyScripts = Boolean(scripts.build || scripts.test || scripts.typecheck);
        findings.push({
          ok: hasVerifyScripts,
          text: hasVerifyScripts
            ? `Prüf-Skripte vorhanden (${["typecheck", "test", "build"].filter((k) => k in scripts).join(", ")})`
            : "Keine build/test/typecheck-Skripte für Agenten-Gegenproben gefunden",
        });

        const allDeps = {
          ...((parsed.dependencies as Record<string, unknown>) || {}),
          ...((parsed.devDependencies as Record<string, unknown>) || {}),
        };
        if ("vite" in allDeps || "react" in allDeps || "typescript" in allDeps) {
          detectedTechStack = "ts-react-vite";
        } else {
          detectedTechStack = "node-cli";
        }
      }
    } catch {
      findings.push({ ok: false, text: "Ungültige JSON-Syntax (Klammern oder Kommas prüfen)" });
    }

    const passedJson = findings.filter((f) => f.ok).length;
    return {
      detectedTitle,
      detectedDescription,
      detectedCanonical,
      detectedTechStack,
      findings,
      scorePercent: findings.length > 0 ? Math.round((passedJson / findings.length) * 100) : 0,
    };
  }

  if (isHtml) {
    const titleMatch = text.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (titleMatch?.[1]?.trim()) {
      detectedTitle = titleMatch[1].trim();
      findings.push({ ok: true, text: `<title> erkannt („${detectedTitle.slice(0, 55)}“)` });
    } else {
      findings.push({ ok: false, text: "Kein <title>-Tag im HTML-Snippet gefunden" });
    }

    const descMatch =
      text.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
      text.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
    if (descMatch?.[1]?.trim()) {
      detectedDescription = descMatch[1].trim();
      findings.push({ ok: true, text: "Meta-Description vorhanden (Basis für KI-Snippets)" });
    } else {
      findings.push({ ok: false, text: "Keine <meta name=\"description\"> gefunden" });
    }

    const canonMatch =
      text.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
      text.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
    if (canonMatch?.[1]?.trim()) {
      detectedCanonical = canonMatch[1].trim();
      findings.push({ ok: true, text: `Canonical-URL gesetzt (${detectedCanonical})` });
    } else {
      findings.push({ ok: false, text: "Kein <link rel=\"canonical\"> — KIs können Mirrors verwechseln" });
    }

    const hasLlmsLink = /rel=["']alternate["'][^>]+llms\.txt|llms\.txt["'][^>]+rel=["']alternate["']/i.test(text);
    findings.push({
      ok: hasLlmsLink,
      text: hasLlmsLink
        ? "<link rel=\"alternate\" type=\"text/markdown\" href=\".../llms.txt\"> vorhanden!"
        : "Kein <link rel=\"alternate\" href=\"/llms.txt\"> im <head> verknüpft",
    });

    const hasJsonLdGraph = /application\/ld\+json/i.test(text) && /"@graph"/i.test(text);
    const hasAnyJsonLd = /application\/ld\+json/i.test(text);
    findings.push({
      ok: hasAnyJsonLd,
      text: hasJsonLdGraph
        ? "Verknüpfter Schema.org JSON-LD @graph erkannt"
        : hasAnyJsonLd
          ? "Basis-JSON-LD vorhanden (Tipp: mit @graph und @id vernetzen)"
          : "Kein Schema.org JSON-LD (<script type=\"application/ld+json\">) gefunden",
    });
  } else {
    // Markdown / llms.txt / AGENTS.md / settings.json Analyse
    const h1Match = text.match(/^#\s+(.+)$/m);
    if (h1Match?.[1]?.trim()) {
      detectedTitle = h1Match[1].trim();
      findings.push({ ok: true, text: `H1-Haupttitel erkannt („${detectedTitle.slice(0, 50)}“)` });
    } else {
      findings.push({ ok: false, text: "Kein `# Projektname` H1-Header am Dateianfang (llmstxt.org-Pflicht)" });
    }

    const quoteMatch = text.match(/^>\s+(.+)$/m);
    if (quoteMatch?.[1]?.trim()) {
      detectedDescription = quoteMatch[1].trim();
      findings.push({ ok: true, text: "Blockquote-Kurzfassung (`> ...`) vorhanden" });
    } else {
      findings.push({ ok: false, text: "Keine `> Kurzfassung` unter dem Titel gefunden" });
    }

    const hasVolatileDate = /\b(aktueller Modus:|current_time:|UUID:|new Date\(\)|202\d-\d{2}-\d{2}T\d{2}:\d{2})/i.test(text);
    findings.push({
      ok: !hasVolatileDate,
      text: hasVolatileDate
        ? "Warnung: Volatiler Zeitstempel / Live-Status erkannt (bricht den Prompt-Cache!)"
        : "Kein volatiler Zeitstempel gefunden (gut für Prompt-Cache-Stabilität)",
    });

    const hasDangerousWildcard = /"Bash\(\*\)"|"Write\(\*\)"|--dangerously-skip-permissions/i.test(text);
    findings.push({
      ok: !hasDangerousWildcard,
      text: hasDangerousWildcard
        ? "Sicherheitsrisiko: Unbeschränkte Wildcard (`Bash(*)` / Skip-Permissions) entdeckt!"
        : "Keine gefährlichen Vollzugriffs-Wildcards entdeckt",
    });
  }

  const passed = findings.filter((f) => f.ok).length;
  const scorePercent = findings.length > 0 ? Math.round((passed / findings.length) * 100) : 0;

  return {
    detectedTitle,
    detectedDescription,
    detectedCanonical,
    findings,
    scorePercent,
  };
}
