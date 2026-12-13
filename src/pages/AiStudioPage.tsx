import React, { useMemo, useState } from "react";
import {
  Bot,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileCode2,
  Globe,
  Plus,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { WerkstattLayout } from "../components/WerkstattLayout";
import {
  GUMROAD_LIVE,
  GUMROAD_SUBSCRIBE_URL,
} from "../config/monetization.config";
import { AI_STUDIO_FAQS } from "../seo/meta";
import {
  AI_STUDIO_PRESETS,
  computeReadinessChecks,
  generateAiStudioBundle,
  inspectRawSnippet,
  slugifyProject,
  type AgentTargetId,
  type AiStudioConfig,
  type CrawlerPolicyMode,
  type EntitySchemaKind,
  type TechStackKind,
} from "../utils/aiStudioGenerator";
import { triggerZipDownload } from "../utils/zipBuilder";

type StudioTab = "geo" | "agents" | "inspector";

const AGENT_TARGET_OPTIONS: {
  id: AgentTargetId;
  title: string;
  fileHint: string;
  desc: string;
}[] = [
  {
    id: "agents-md",
    title: "AGENTS.md (Universal)",
    fileHint: "AGENTS.md",
    desc: "Offener Standard für Codex, Cursor, Windsurf, Aider & GitHub Agents",
  },
  {
    id: "claude-code",
    title: "Claude Code",
    fileHint: "CLAUDE.md",
    desc: "Projekt-Gedächtnis mit statischem Prompt-Cache-Vorspann",
  },
  {
    id: "antigravity-gemini",
    title: "Google Antigravity / Gemini",
    fileHint: "GEMINI.md",
    desc: "Workspace-Invarianten & Build-Gates für Antigravity und Gemini CLI",
  },
  {
    id: "cursor-mdc",
    title: "Cursor Rules (.mdc)",
    fileHint: ".cursor/rules/project-core.mdc",
    desc: "Always-Apply Frontmatter-Regel für Cursor IDE",
  },
];

const CRAWLER_POLICIES: {
  id: CrawlerPolicyMode;
  badge: string;
  title: string;
  desc: string;
}[] = [
  {
    id: "citation-only",
    badge: "Empfohlen",
    title: "KI-Suche & Zitate erlauben · Modell-Training sperren",
    desc: "Erlaubt OAI-SearchBot, ChatGPT-User & PerplexityBot für Live-Antworten mit Link — blockt GPTBot, ClaudeBot & CCBot fürs Training.",
  },
  {
    id: "open-all",
    badge: "Open Source",
    title: "Komplett offen für alle KI-Assistenten & Training",
    desc: "Ideal für quelloffene Bibliotheken und Docs, die tief im Basiswissen künftiger Modelle verankert sein sollen.",
  },
  {
    id: "strict-allowlist",
    badge: "Strikt",
    title: "Strikte Allowlist (nur ausgewählte Live-Such-Bots)",
    desc: "Blockiert zusätzliche Scraper wie Bytespider, Google-Extended und CCBot explizit in der robots.txt.",
  },
];

export const AiStudioPage: React.FC = () => {
  const [activePreset, setActivePreset] = useState<"saas" | "werkstatt" | "oss">("saas");
  const [config, setConfig] = useState<AiStudioConfig>(AI_STUDIO_PRESETS.saas.config);
  const [activeTab, setActiveTab] = useState<StudioTab>("geo");
  const [selectedFilePath, setSelectedFilePath] = useState<string>("public/llms.txt");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [zipDownloaded, setZipDownloaded] = useState<boolean>(false);

  // Schnell-Röntgen Input
  const [rawSnippet, setRawSnippet] = useState<string>("");

  const files = useMemo(() => generateAiStudioBundle(config), [config]);
  const readiness = useMemo(() => computeReadinessChecks(config), [config]);
  const inspection = useMemo(() => inspectRawSnippet(rawSnippet), [rawSnippet]);

  const activeFile =
    files.find((f) => f.path === selectedFilePath) ?? files[0];

  const loadPreset = (key: "saas" | "werkstatt" | "oss") => {
    setActivePreset(key);
    // Deep copy mutable arrays so edits don't mutate preset constants
    const src = AI_STUDIO_PRESETS[key].config;
    setConfig({
      ...src,
      keyPages: src.keyPages.map((p) => ({ ...p })),
      socialProfiles: [...src.socialProfiles],
      agentTargets: [...src.agentTargets],
    });
  };

  const toggleAgentTarget = (id: AgentTargetId) => {
    setConfig((prev) => {
      const exists = prev.agentTargets.includes(id);
      const next = exists
        ? prev.agentTargets.filter((t) => t !== id)
        : [...prev.agentTargets, id];
      return { ...prev, agentTargets: next };
    });
  };

  const updateKeyPage = (
    idx: number,
    field: "title" | "pathOrUrl" | "summary",
    val: string
  ) => {
    setConfig((prev) => {
      const copy = prev.keyPages.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      );
      return { ...prev, keyPages: copy };
    });
  };

  const addKeyPage = () => {
    setConfig((prev) => ({
      ...prev,
      keyPages: [
        ...prev.keyPages,
        {
          title: "Neue Unterseite",
          pathOrUrl: "/feature",
          summary: "Kurze, faktenbasierte Beschreibung für KI-Antwortmaschinen.",
        },
      ],
    }));
  };

  const removeKeyPage = (idx: number) => {
    setConfig((prev) => ({
      ...prev,
      keyPages: prev.keyPages.filter((_, i) => i !== idx),
    }));
  };

  const handleCopyFile = async (content: string, path: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(content);
        setCopiedPath(path);
        setTimeout(() => setCopiedPath(null), 1800);
      } catch {
        // Fallback silent
      }
    }
  };

  const handleDownloadZip = () => {
    const slug = slugifyProject(config.projectName);
    triggerZipDownload(
      `${slug}-ai-stack.zip`,
      files.map((f) => ({ path: f.path, content: f.content }))
    );
    setZipDownloaded(true);
    setTimeout(() => setZipDownloaded(false), 2600);
  };

  const applyInspectedMetadata = () => {
    setConfig((prev) => ({
      ...prev,
      projectName: inspection.detectedTitle || prev.projectName,
      thesis: inspection.detectedDescription || prev.thesis,
      domainUrl: inspection.detectedCanonical || prev.domainUrl,
      techStack: inspection.detectedTechStack || prev.techStack,
    }));
    setActiveTab("geo");
  };

  return (
    <WerkstattLayout activeRoute="/ai-studio">
      <section className="w-section" style={{ borderTop: 0, paddingTop: 26 }}>
        <div className="w-wrap">
          {/* Kompakte Breadcrumb- & Tool-Switcher-Zeile */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)" }}>
              <a href="/" style={{ color: "var(--muted)" }}>
                ← NOBIS23 Werkstatt
              </a>{" "}
              / 01 · AI &amp; Code / <span style={{ color: "var(--text)" }}>AI-Studio</span>
            </div>
            <div
              style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
              role="navigation"
              aria-label="Werkstatt-Tools wechseln"
            >
              <a href="/ai-studio" aria-current="page" className="btn-ghost active">
                AI-Studio
              </a>
              <a href="/abo-tilger" className="btn-ghost">
                Abo-Tilger
              </a>
              <a href="/offensiv-tilger" className="btn-ghost">
                Offensiv-Tilger
              </a>
            </div>
          </div>

          {/* Kompakte Studio-Kopfzeile + Inline-Vorlagenwahl (hebt das Tool direkt Above-the-Fold) */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <div>
              <h1 className="w-section-title" style={{ marginTop: 0 }}>
                AI-Visibility &amp; <span style={{ color: "var(--acid)" }}>Agent-Stack</span> Studio
              </h1>
              <p className="w-section-sub" style={{ marginTop: 6, maxWidth: 680 }}>
                Außen zitierbar für KI-Suche (<code>llms.txt</code>, Schema.org <code>@graph</code>,{" "}
                <code>robots.txt</code>) — innen gehärtet für Coding-Agenten (<code>AGENTS.md</code>
                , Prompt-Cache &amp; Read-Only-Allowlist).
              </p>
            </div>

            <button type="button" className="btn-acid" onClick={handleDownloadZip}>
              <Download size={15} />
              <span>
                {zipDownloaded
                  ? "ZIP heruntergeladen!"
                  : `Komplettpaket laden (${files.length} Dateien .zip)`}
              </span>
            </button>
          </div>

          {/* Schlanke Inline-Vorlagenleiste statt hoher 3-Karten-Reihe */}
          <div
            className="sector-switcher-bar"
            style={{ marginBottom: 18 }}
            role="group"
            aria-label="Startvorlage wählen"
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span
                className="font-mono"
                style={{ fontSize: "0.69rem", color: "var(--dim)", padding: "0 6px" }}
              >
                VORLAGE:
              </span>
              {(["saas", "werkstatt", "oss"] as const).map((key) => {
                const p = AI_STUDIO_PRESETS[key];
                const isSelected = activePreset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`btn-ghost ${isSelected ? "active" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => loadPreset(key)}
                  >
                    {isSelected && <Check size={13} color="var(--acid)" />}
                    <span>{p.title}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--dim)", paddingRight: 6 }}>
              100 % lokal im Browser · 0 Tracking
            </span>
          </div>

          {/* Haupt-Grid: Links Konfigurator, Rechts Score + Live-Datei-Vorschau */}
          <div className="calc-grid">
            {/* LINKE SPALTE: KONFIGURATOR & RÖNTGEN */}
            <div className="w-card">
              {/* 3 Modus-Reiter */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--line)",
                }}
                role="tablist"
                aria-label="Konfigurations-Bereiche"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "geo"}
                  className={activeTab === "geo" ? "btn-acid" : "btn-outline"}
                  style={{
                    padding: "8px 14px",
                    fontSize: "0.74rem",
                    color: activeTab === "geo" ? "#050608" : undefined,
                  }}
                  onClick={() => setActiveTab("geo")}
                >
                  <Globe size={14} />
                  <span>1 · KI-Sichtbarkeit (llms.txt &amp; SEO)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "agents"}
                  className={activeTab === "agents" ? "btn-acid" : "btn-outline"}
                  style={{
                    padding: "8px 14px",
                    fontSize: "0.74rem",
                    color: activeTab === "agents" ? "#050608" : undefined,
                  }}
                  onClick={() => setActiveTab("agents")}
                >
                  <Bot size={14} />
                  <span>2 · Agent-Stack &amp; Allowlist</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "inspector"}
                  className={activeTab === "inspector" ? "btn-acid" : "btn-outline"}
                  style={{
                    padding: "8px 14px",
                    fontSize: "0.74rem",
                    color: activeTab === "inspector" ? "#050608" : undefined,
                  }}
                  onClick={() => setActiveTab("inspector")}
                >
                  <SearchCheck size={14} />
                  <span>3 · Schnell-Röntgen (Paste &amp; Check)</span>
                </button>
              </div>

              {/* TAB 1: GEO / LLMS.TXT / SCHEMA */}
              {activeTab === "geo" && (
                <div style={{ display: "grid", gap: 16 }}>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-proj-name"
                        className="font-mono"
                        style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                      >
                        Projekt- oder Markenname
                      </label>
                      <input
                        id="ai-proj-name"
                        type="text"
                        className="input-field"
                        value={config.projectName}
                        onChange={(e) => setConfig({ ...config, projectName: e.target.value })}
                        placeholder="z. B. Meine Web-App"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ai-domain-url"
                        className="font-mono"
                        style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                      >
                        Kanonische Haupt-Domain (HTTPS)
                      </label>
                      <input
                        id="ai-domain-url"
                        type="url"
                        className="input-field"
                        value={config.domainUrl}
                        onChange={(e) => setConfig({ ...config, domainUrl: e.target.value })}
                        placeholder="https://mein-projekt.at"
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-org-name"
                        className="font-mono"
                        style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                      >
                        Herausgeber / Firma / Autor
                      </label>
                      <input
                        id="ai-org-name"
                        type="text"
                        className="input-field"
                        value={config.authorOrOrg}
                        onChange={(e) => setConfig({ ...config, authorOrOrg: e.target.value })}
                        placeholder="Name oder Unternehmen"
                      />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div>
                        <label
                          htmlFor="ai-entity-kind"
                          className="font-mono"
                          style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                        >
                          Schema.org Typ
                        </label>
                        <select
                          id="ai-entity-kind"
                          className="input-field"
                          value={config.entityKind}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              entityKind: e.target.value as EntitySchemaKind,
                            })
                          }
                        >
                          <option value="SoftwareApplication">Software / App</option>
                          <option value="Organization">Unternehmen / Marke</option>
                          <option value="WebSite">Website / Magazin</option>
                          <option value="ResearchOrganization">Forschung / Lab</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="ai-lang"
                          className="font-mono"
                          style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                        >
                          Sprache
                        </label>
                        <select
                          id="ai-lang"
                          className="input-field"
                          value={config.language}
                          onChange={(e) =>
                            setConfig({
                              ...config,
                              language: e.target.value as "de" | "en",
                            })
                          }
                        >
                          <option value="de">Deutsch (DE)</option>
                          <option value="en">English (EN)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-thesis"
                      className="font-mono"
                      style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                    >
                      Positionierungs-These (1–2 klare Sätze für den Blockquote in llms.txt &amp; JSON-LD)
                    </label>
                    <textarea
                      id="ai-thesis"
                      className="input-field"
                      rows={3}
                      value={config.thesis}
                      onChange={(e) => setConfig({ ...config, thesis: e.target.value })}
                      placeholder="Was macht dein Projekt konkret, für wen, und was unterscheidet es?"
                    />
                  </div>

                  {/* Wichtigste Unterseiten */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 8,
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--acid)" }}>
                        Wichtige Routen &amp; Einstiegspunkte ({config.keyPages.length})
                      </span>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={addKeyPage}
                      >
                        <Plus size={13} />
                        <span>Route hinzufügen</span>
                      </button>
                    </div>

                    <div style={{ display: "grid", gap: 10 }}>
                      {config.keyPages.map((page, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: "#07090d",
                            border: "1px solid var(--line)",
                            borderRadius: "var(--radius-sm)",
                            padding: "10px 12px",
                            display: "grid",
                            gap: 8,
                          }}
                        >
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8 }}>
                            <input
                              type="text"
                              className="input-field"
                              aria-label={`Seitentitel ${idx + 1}`}
                              value={page.title}
                              onChange={(e) => updateKeyPage(idx, "title", e.target.value)}
                              placeholder="Titel (z. B. Dokumentation)"
                            />
                            <input
                              type="text"
                              className="input-field"
                              aria-label={`Pfad oder URL ${idx + 1}`}
                              value={page.pathOrUrl}
                              onChange={(e) => updateKeyPage(idx, "pathOrUrl", e.target.value)}
                              placeholder="/docs"
                            />
                            <button
                              type="button"
                              className="btn-ghost"
                              aria-label={`Route ${idx + 1} entfernen`}
                              onClick={() => removeKeyPage(idx)}
                              disabled={config.keyPages.length <= 1}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <input
                            type="text"
                            className="input-field"
                            aria-label={`Kurzbeschreibung ${idx + 1}`}
                            value={page.summary}
                            onChange={(e) => updateKeyPage(idx, "summary", e.target.value)}
                            placeholder="Kurze Inhaltsangabe für KI-Antworten"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Social / sameAs & Kontakt */}
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-socials"
                        className="font-mono"
                        style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                      >
                        Offizielle Profile / GitHub (1 URL pro Zeile für Schema.org sameAs)
                      </label>
                      <textarea
                        id="ai-socials"
                        className="input-field"
                        rows={3}
                        value={config.socialProfiles.join("\n")}
                        onChange={(e) =>
                          setConfig({
                            ...config,
                            socialProfiles: e.target.value.split(/\r?\n/),
                          })
                        }
                        placeholder="https://github.com/dein-profil"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ai-contact"
                        className="font-mono"
                        style={{ display: "block", fontSize: "0.72rem", color: "var(--muted)", marginBottom: 5 }}
                      >
                        Kontakt-URL oder öffentliche E-Mail
                      </label>
                      <input
                        id="ai-contact"
                        type="text"
                        className="input-field"
                        value={config.contactUrlOrMail}
                        onChange={(e) =>
                          setConfig({ ...config, contactUrlOrMail: e.target.value })
                        }
                        placeholder="https://mein-projekt.at/kontakt"
                      />
                      <p
                        className="font-mono"
                        style={{ fontSize: "0.68rem", color: "var(--dim)", marginTop: 6 }}
                      >
                        Datenschutz-Hinweis: Niemals private Wohnadressen oder sensible Daten Dritter eintragen.
                      </p>
                    </div>
                  </div>

                  {/* KI-Crawler Policy */}
                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.74rem", color: "var(--cyan)", marginBottom: 8 }}
                    >
                      KI-Crawler-Strategie (steuert robots.txt &amp; llms.txt Policy)
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {CRAWLER_POLICIES.map((pol) => {
                        const active = config.crawlerPolicy === pol.id;
                        return (
                          <button
                            key={pol.id}
                            type="button"
                            className={`abo-item-btn ${active ? "selected" : ""}`}
                            aria-pressed={active}
                            onClick={() => setConfig({ ...config, crawlerPolicy: pol.id })}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                                alignItems: "center",
                              }}
                            >
                              <span className={`badge-chip ${active ? "acid" : ""}`}>
                                {pol.badge}
                              </span>
                              {active ? (
                                <CheckSquare size={16} color="var(--acid)" />
                              ) : (
                                <Square size={16} color="var(--dim)" />
                              )}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{pol.title}</div>
                            <div style={{ fontSize: "0.77rem", color: "var(--muted)" }}>
                              {pol.desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: CODING-AGENT-STACK & ALLOWLIST */}
              {activeTab === "agents" && (
                <div style={{ display: "grid", gap: 16 }}>
                  <div>
                    <label
                      htmlFor="ai-tech-stack"
                      className="font-mono"
                      style={{ display: "block", fontSize: "0.74rem", color: "var(--cyan)", marginBottom: 6 }}
                    >
                      Primärer Tech-Stack (steuert Prüf-Befehle &amp; CLI-Allowlist)
                    </label>
                    <select
                      id="ai-tech-stack"
                      className="input-field"
                      value={config.techStack}
                      onChange={(e) =>
                        setConfig({ ...config, techStack: e.target.value as TechStackKind })
                      }
                    >
                      <option value="ts-react-vite">TypeScript · React · Vite (npm run typecheck &amp;&amp; build)</option>
                      <option value="python-uv">Python · uv · pytest &amp; ruff</option>
                      <option value="node-cli">Node.js · Zero-Dependency ESM &amp; node --test</option>
                      <option value="rust-go">Rust / Go Systems (cargo check &amp; test)</option>
                    </select>
                  </div>

                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.74rem", color: "var(--acid)", marginBottom: 8 }}
                    >
                      Ziel-Agenten &amp; IDE-Regelwerke auswählen
                    </div>
                    <div className="abo-toggle-grid">
                      {AGENT_TARGET_OPTIONS.map((opt) => {
                        const selected = config.agentTargets.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={`abo-item-btn ${selected ? "selected" : ""}`}
                            aria-pressed={selected}
                            onClick={() => toggleAgentTarget(opt.id)}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                                alignItems: "center",
                              }}
                            >
                              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--cyan)" }}>
                                {opt.fileHint}
                              </span>
                              {selected ? (
                                <CheckSquare size={16} color="var(--acid)" />
                              ) : (
                                <Square size={16} color="var(--dim)" />
                              )}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{opt.title}</div>
                            <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>{opt.desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.74rem", color: "var(--cyan)", marginBottom: 8 }}
                    >
                      Sicherheits-, Kosten- &amp; Qualitäts-Module
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {[
                        {
                          key: "enableCacheHygiene" as const,
                          badge: "Token-Sparer",
                          title: "Byte-stabile Prompt-Cache-Hygiene",
                          desc: "Verhindert Zeitstempel, UUIDs und mutierende System-Prompts — erhöht die Cache-Hit-Rate um 40–85 %.",
                        },
                        {
                          key: "enableReadOnlyAllowlist" as const,
                          badge: "Security",
                          title: "Least-Privilege Allowlist (.claude/settings.json)",
                          desc: "Erlaubt Lese-/Testbefehle ohne Rückfrage-Spam, sperrt aber .env-Zugriffe, rm -rf und git push --force hart.",
                        },
                        {
                          key: "enableGoalSignalGate" as const,
                          badge: "Qualitäts-Gate",
                          title: "Goal-Signal-Check & Produktions-Schutz",
                          desc: "Erzwingt Exit-Code-0-Gegenprobe vor jedem Abschluss und verbietet eigenmächtige Live-Deploys.",
                        },
                        {
                          key: "enableStarterSkill" as const,
                          badge: "SKILL.md",
                          title: "Modularer Projekt-Verifikations-Skill",
                          desc: "Legt einen fertigen skills/<projekt>-verify/SKILL.md Blueprint samt Invarianten-Block ins Paket.",
                        },
                      ].map((mod) => {
                        const active = config[mod.key];
                        return (
                          <button
                            key={mod.key}
                            type="button"
                            className={`abo-item-btn ${active ? "selected" : ""}`}
                            aria-pressed={active}
                            onClick={() => setConfig({ ...config, [mod.key]: !active })}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                                alignItems: "center",
                              }}
                            >
                              <span className={`badge-chip ${active ? "acid" : "cyan"}`}>
                                {mod.badge}
                              </span>
                              {active ? (
                                <CheckSquare size={16} color="var(--acid)" />
                              ) : (
                                <Square size={16} color="var(--dim)" />
                              )}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{mod.title}</div>
                            <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>{mod.desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: SCHNELL-RÖNTGEN (PASTE & CHECK) */}
              {activeTab === "inspector" && (
                <div style={{ display: "grid", gap: 14 }}>
                  <div>
                    <label
                      htmlFor="ai-raw-snippet"
                      className="font-mono"
                      style={{ display: "block", fontSize: "0.74rem", color: "var(--acid)", marginBottom: 6 }}
                    >
                      Bestehenden HTML-&lt;head&gt;, llms.txt, CLAUDE.md, settings.json oder package.json zum Prüfen einfügen:
                    </label>
                    <textarea
                      id="ai-raw-snippet"
                      className="input-field font-mono"
                      style={{ fontSize: "0.78rem" }}
                      rows={8}
                      value={rawSnippet}
                      onChange={(e) => setRawSnippet(e.target.value)}
                      placeholder={`Beispiel: Füge hier den <head>...</head>-Quelltext deiner Website oder deine bisherige CLAUDE.md / llms.txt ein...`}
                    />
                  </div>

                  {inspection.findings.length > 0 ? (
                    <div
                      style={{
                        background: "#07090d",
                        border: "1px solid var(--line-strong)",
                        borderRadius: "var(--radius-sm)",
                        padding: 14,
                        display: "grid",
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 8,
                        }}
                      >
                        <span className="badge-chip cyan">
                          Schnell-Diagnose: {inspection.scorePercent} % bestanden
                        </span>
                        {(inspection.detectedTitle ||
                          inspection.detectedDescription ||
                          inspection.detectedCanonical) && (
                          <button
                            type="button"
                            className="btn-acid"
                            style={{ padding: "6px 12px", fontSize: "0.72rem" }}
                            onClick={applyInspectedMetadata}
                          >
                            <span>Erkannte Daten in Generator übernehmen →</span>
                          </button>
                        )}
                      </div>

                      <ul className="check-list" style={{ fontSize: "0.84rem" }}>
                        {inspection.findings.map((f, i) => (
                          <li key={i}>
                            {f.ok ? (
                              <Check
                                size={15}
                                color="var(--acid)"
                                style={{ flexShrink: 0, marginTop: 3 }}
                              />
                            ) : (
                              <AlertTriangle
                                size={15}
                                color="var(--amber)"
                                style={{ flexShrink: 0, marginTop: 3 }}
                              />
                            )}
                            <span style={{ color: f.ok ? "var(--text)" : "var(--amber)" }}>
                              {f.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div
                      className="font-mono"
                      style={{
                        padding: 14,
                        background: "#07090d",
                        border: "1px solid var(--line)",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "0.75rem",
                        color: "var(--muted)",
                      }}
                    >
                      Prüft 100 % offline im Browser auf: Canonical-Tag,{" "}
                      <code>&lt;link rel=&quot;alternate&quot; href=&quot;/llms.txt&quot;&gt;</code>,
                      verknüpften Schema.org <code>@graph</code>, volatile Prompt-Cache-Brecher und
                      unsichere CLI-Wildcards (<code>Bash(*)</code>).
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* RECHTE SPALTE: READINESS-SCORE + LIVE DATEI-BAUM & ZIP-EXPORT */}
            <aside className="w-card featured" aria-live="polite">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <span className="badge-chip acid">
                  <Sparkles size={12} /> AI-Readiness &amp; Safety Score
                </span>
                <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--cyan)" }}>
                  {files.length} Dateien bereit
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    fontSize: "clamp(2.6rem, 4.5vw, 3.6rem)",
                    lineHeight: 0.95,
                    color: readiness.score >= 85 ? "var(--acid)" : "var(--cyan)",
                  }}
                >
                  {readiness.score} / 100
                </div>
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--muted)" }}>
                  GEO: <strong style={{ color: "var(--acid)" }}>{readiness.geoScore}/50</strong> ·
                  Agents: <strong style={{ color: "var(--cyan)" }}>{readiness.agentScore}/50</strong>
                </div>
              </div>

              {/* Fortschrittsbalken */}
              <div className="progress-rail" aria-hidden="true" style={{ marginTop: 0 }}>
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min(100, readiness.score)}%` }}
                />
              </div>

              {/* Kompakte Checkliste */}
              <ul className="check-list" style={{ fontSize: "0.8rem", gap: 6 }}>
                {readiness.checks.map((chk) => (
                  <li key={chk.id}>
                    <span
                      className="check-bullet"
                      style={{ color: chk.passed ? "var(--acid)" : "var(--amber)" }}
                    >
                      {chk.passed ? "[+]" : "[!]"}
                    </span>
                    <span style={{ color: chk.passed ? "var(--text)" : "var(--muted)" }}>
                      {chk.passed ? chk.label : chk.hint}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Interaktive Datei-Auswahl */}
              <div
                style={{
                  borderTop: "1px solid var(--line)",
                  paddingTop: 12,
                  display: "grid",
                  gap: 10,
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Terminal size={13} color="var(--cyan)" />
                  <span>LIVE-PAKET-VORSCHAU (DATEI ANKLICKEN):</span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {files.map((f) => {
                    const isSelected = activeFile.path === f.path;
                    return (
                      <button
                        key={f.path}
                        type="button"
                        className={isSelected ? "btn-cyan" : "btn-ghost"}
                        style={{ padding: "5px 10px", fontSize: "0.69rem", textTransform: "none" }}
                        onClick={() => setSelectedFilePath(f.path)}
                      >
                        <FileCode2 size={12} />
                        <span>{f.path}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Aktive Datei-Ansicht */}
                <div
                  style={{
                    background: "#05070b",
                    border: "1px solid var(--line-strong)",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 12px",
                      background: "#090c13",
                      borderBottom: "1px solid var(--line)",
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono"
                        style={{ fontSize: "0.73rem", fontWeight: 700, color: "var(--acid)" }}
                      >
                        {activeFile.path}
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                        {activeFile.label}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => handleCopyFile(activeFile.content, activeFile.path)}
                    >
                      {copiedPath === activeFile.path ? (
                        <>
                          <Check size={13} color="var(--acid)" />
                          <span>Kopiert</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Kopieren</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre
                    className="font-mono"
                    style={{
                      padding: "12px",
                      fontSize: "0.71rem",
                      lineHeight: 1.5,
                      color: "#d9e2ef",
                      maxHeight: 330,
                      overflow: "auto",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {activeFile.content}
                  </pre>
                </div>
              </div>

              {/* 1-Klick ZIP Export Button */}
              <button
                type="button"
                className="btn-acid"
                style={{ width: "100%" }}
                onClick={handleDownloadZip}
              >
                <Download size={15} />
                <span>
                  {zipDownloaded
                    ? "ZIP-Archiv erstellt!"
                    : `${slugifyProject(config.projectName)}-ai-stack.zip herunterladen`}
                </span>
              </button>

              <p
                className="font-mono"
                style={{
                  fontSize: "0.68rem",
                  color: "var(--dim)",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <ShieldCheck size={13} color="var(--acid)" style={{ flexShrink: 0 }} />
                <span>
                  100 % Client-Side: Deine Projektdaten und eingefügten Snippets verlassen niemals
                  deinen Browser.
                </span>
              </p>
            </aside>
          </div>

          {/* Tasteful Conversion-Brücke zum passenden AI/Script/Terminal-Bundle & Subscribe */}
          {GUMROAD_LIVE && (
            <div
              className={`w-card${zipDownloaded ? " featured" : ""}`}
              style={{
                marginTop: 28,
                gap: 14,
                borderColor: zipDownloaded ? "var(--acid-line)" : undefined,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <div className="kicker-line">
                  {zipDownloaded
                    ? "ZIP-Stack bereit · Vertiefende Praxis-Rezepte zum Setup"
                    : "Praxisbücher & Werkstatt-Drops zum Agent-Stack"}
                </div>
                <span className="badge-chip acid">−43 % Spar-Bundle · PDF Sofort-Download</span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                <div>
                  <h2 className="font-display" style={{ fontSize: "1.45rem", marginBottom: 6 }}>
                    AI, Script &amp; Terminal Bundle (4 Bücher · 39 € statt 69 €)
                  </h2>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                    Eine Seite pro Rezept ohne Fülltext: <strong>The Prompt Kitchen</strong>,{" "}
                    <strong>The Script Kitchen</strong> (Python &amp; CLI),{" "}
                    <strong>The God-Mode Kitchen</strong> (Hotkeys &amp; Power-Workflows) und{" "}
                    <strong>The Linux Studio Kitchen</strong> — oder alle 15 Bücher im{" "}
                    <a
                      href="/kitchen-buecher"
                      style={{ color: "var(--acid)", textDecoration: "underline" }}
                    >
                      Complete Kitchen Vault (99 € statt 242,99 €)
                    </a>
                    .
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    justifyContent: "flex-start",
                  }}
                >
                  <a
                    href="https://nobis23.gumroad.com/l/ai-script-kitchen-bundle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-acid"
                  >
                    <span>AI &amp; Terminal Bundle (39 €) ↗</span>
                  </a>
                  <a
                    href={GUMROAD_SUBSCRIBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <span>Werkstatt-Drops per Mail (0 €) ↗</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Sichtbare FAQ passend zum FAQPage JSON-LD */}
          <div className="w-card" style={{ marginTop: 28, gap: 12 }}>
            <div className="kicker-line">Häufige Fragen zu llms.txt, GEO &amp; Agent-Stacks</div>
            <h2 className="font-display" style={{ fontSize: "1.65rem" }}>
              Warum Websites und Repos heute zwei KI-Schnittstellen brauchen
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {AI_STUDIO_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  style={{
                    background: "#07090d",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                    padding: "12px 14px",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "var(--text)",
                    }}
                  >
                    {faq.question}
                  </summary>
                  <p
                    style={{
                      color: "var(--muted)",
                      fontSize: "0.88rem",
                      marginTop: 8,
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </WerkstattLayout>
  );
};
