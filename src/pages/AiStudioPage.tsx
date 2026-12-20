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
import { GUMROAD_LIVE, GUMROAD_SUBSCRIBE_URL } from "../config/monetization.config";
import { getAiStudioFaqs } from "../seo/meta";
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
import { localizePath, useLocale } from "../i18n/locale";

type StudioTab = "geo" | "agents" | "inspector";

export const AiStudioPage: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);
  const faqs = getAiStudioFaqs(locale);

  const defaultPresetKey: "saas" | "werkstatt" | "oss" = isEn ? "oss" : "saas";
  const [activePreset, setActivePreset] = useState<"saas" | "werkstatt" | "oss">(defaultPresetKey);
  const [config, setConfig] = useState<AiStudioConfig>(AI_STUDIO_PRESETS[defaultPresetKey].config);
  const [activeTab, setActiveTab] = useState<StudioTab>("geo");
  const [selectedFilePath, setSelectedFilePath] = useState<string>("public/llms.txt");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [zipDownloaded, setZipDownloaded] = useState<boolean>(false);
  const [rawSnippet, setRawSnippet] = useState<string>("");

  const agentTargetOptions: {
    id: AgentTargetId;
    title: string;
    fileHint: string;
    desc: string;
  }[] = [
    {
      id: "agents-md",
      title: "AGENTS.md (Universal)",
      fileHint: "AGENTS.md",
      desc: isEn
        ? "Open standard for Codex, Cursor, Windsurf, Aider & GitHub Agents"
        : "Offener Standard für Codex, Cursor, Windsurf, Aider & GitHub Agents",
    },
    {
      id: "claude-code",
      title: "Claude Code",
      fileHint: "CLAUDE.md",
      desc: isEn
        ? "Project memory with a byte-stable prompt-cache prefix"
        : "Projekt-Gedächtnis mit statischem Prompt-Cache-Vorspann",
    },
    {
      id: "antigravity-gemini",
      title: "Google Antigravity / Gemini",
      fileHint: "GEMINI.md",
      desc: isEn
        ? "Workspace invariants & build gates for Antigravity and Gemini CLI"
        : "Workspace-Invarianten & Build-Gates für Antigravity und Gemini CLI",
    },
    {
      id: "cursor-mdc",
      title: "Cursor Rules (.mdc)",
      fileHint: ".cursor/rules/project-core.mdc",
      desc: isEn
        ? "Always-Apply frontmatter rule for Cursor IDE"
        : "Always-Apply Frontmatter-Regel für Cursor IDE",
    },
  ];

  const crawlerPolicies: {
    id: CrawlerPolicyMode;
    badge: string;
    title: string;
    desc: string;
  }[] = [
    {
      id: "citation-only",
      badge: isEn ? "Recommended" : "Empfohlen",
      title: isEn
        ? "Allow AI Search & Citations · Block Model Training"
        : "KI-Suche & Zitate erlauben · Modell-Training sperren",
      desc: isEn
        ? "Allows OAI-SearchBot, ChatGPT-User & PerplexityBot for live cited answers — blocks GPTBot, ClaudeBot & CCBot for training."
        : "Erlaubt OAI-SearchBot, ChatGPT-User & PerplexityBot für Live-Antworten mit Link — blockt GPTBot, ClaudeBot & CCBot fürs Training.",
    },
    {
      id: "open-all",
      badge: "Open Source",
      title: isEn
        ? "Fully Open to All AI Assistants & Model Training"
        : "Komplett offen für alle KI-Assistenten & Training",
      desc: isEn
        ? "Best for open-source libraries and docs you want anchored inside future base models."
        : "Ideal für quelloffene Bibliotheken und Docs, die tief im Basiswissen künftiger Modelle verankert sein sollen.",
    },
    {
      id: "strict-allowlist",
      badge: isEn ? "Strict" : "Strikt",
      title: isEn
        ? "Strict Allowlist (Selected Live Search Bots Only)"
        : "Strikte Allowlist (nur ausgewählte Live-Such-Bots)",
      desc: isEn
        ? "Explicitly blocks additional scrapers like Bytespider, Google-Extended, and CCBot in robots.txt."
        : "Blockiert zusätzliche Scraper wie Bytespider, Google-Extended und CCBot explizit in der robots.txt.",
    },
  ];

  const presetTitles: Record<"saas" | "werkstatt" | "oss", string> = isEn
    ? {
        saas: "Web App & Micro-SaaS",
        werkstatt: "Creator Studio & Digital Store",
        oss: "Open-Source Repo & CLI Stack",
      }
    : {
        saas: AI_STUDIO_PRESETS.saas.title,
        werkstatt: AI_STUDIO_PRESETS.werkstatt.title,
        oss: AI_STUDIO_PRESETS.oss.title,
      };

  const files = useMemo(() => generateAiStudioBundle(config, locale), [config, locale]);
  const readiness = useMemo(() => computeReadinessChecks(config, locale), [config, locale]);
  const inspection = useMemo(() => inspectRawSnippet(rawSnippet), [rawSnippet]);

  const activeFile = files.find((f) => f.path === selectedFilePath) ?? files[0];

  const loadPreset = (key: "saas" | "werkstatt" | "oss") => {
    setActivePreset(key);
    const src = AI_STUDIO_PRESETS[key].config;
    setConfig({
      ...src,
      language: isEn ? "en" : src.language,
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
        isEn
          ? {
              title: "New Subpage",
              pathOrUrl: "/feature",
              summary: "Short factual summary for AI answer engines.",
            }
          : {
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
      } catch {}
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
              <a href={lp("/")} style={{ color: "var(--muted)" }}>
                {isEn ? "← NOBIS23 Studio" : "← NOBIS23 Werkstatt"}
              </a>{" "}
              / 01 · AI &amp; Code / <span style={{ color: "var(--text)" }}>AI-Studio</span>
            </div>
            <div
              style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
              role="navigation"
              aria-label={isEn ? "Switch studio tool" : "Werkstatt-Tools wechseln"}
            >
              <a href={lp("/ai-studio")} aria-current="page" className="btn-ghost active">
                AI-Studio
              </a>
              <a href={lp("/abo-tilger")} className="btn-ghost">
                {isEn ? "Subscription Leak" : "Abo-Tilger"}
              </a>
              <a href={lp("/offensiv-tilger")} className="btn-ghost">
                {isEn ? "Debt Payoff" : "Offensiv-Tilger"}
              </a>
            </div>
          </div>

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
                {isEn ? (
                  <>
                    Citable externally for AI search (<code>llms.txt</code>, Schema.org{" "}
                    <code>@graph</code>, <code>robots.txt</code>) — hardened internally for coding
                    agents (<code>AGENTS.md</code>, prompt-cache rules &amp; read-only allowlist).
                  </>
                ) : (
                  <>
                    Außen zitierbar für KI-Suche (<code>llms.txt</code>, Schema.org{" "}
                    <code>@graph</code>, <code>robots.txt</code>) — innen gehärtet für
                    Coding-Agenten (<code>AGENTS.md</code>, Prompt-Cache &amp; Read-Only-Allowlist).
                  </>
                )}
              </p>
            </div>

            <button type="button" className="btn-acid" onClick={handleDownloadZip}>
              <Download size={15} />
              <span>
                {zipDownloaded
                  ? isEn
                    ? "ZIP downloaded"
                    : "ZIP heruntergeladen!"
                  : isEn
                    ? `Download full bundle (${files.length} files .zip)`
                    : `Komplettpaket laden (${files.length} Dateien .zip)`}
              </span>
            </button>
          </div>

          <div
            className="sector-switcher-bar"
            style={{ marginBottom: 18 }}
            role="group"
            aria-label={isEn ? "Select starter template" : "Startvorlage wählen"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span
                className="font-mono"
                style={{ fontSize: "0.69rem", color: "var(--dim)", padding: "0 6px" }}
              >
                {isEn ? "PRESET:" : "VORLAGE:"}
              </span>
              {(["saas", "werkstatt", "oss"] as const).map((key) => {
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
                    <span>{presetTitles[key]}</span>
                  </button>
                );
              })}
            </div>
            <span
              className="font-mono"
              style={{ fontSize: "0.7rem", color: "var(--dim)", paddingRight: 6 }}
            >
              {isEn ? "100% local in browser · 0 tracking" : "100 % lokal im Browser · 0 Tracking"}
            </span>
          </div>

          <div className="calc-grid">
            <div className="w-card">
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--line)",
                }}
                role="tablist"
                aria-label={isEn ? "Configuration sections" : "Konfigurations-Bereiche"}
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
                  <span>
                    {isEn
                      ? "1 · AI Visibility (llms.txt & SEO)"
                      : "1 · KI-Sichtbarkeit (llms.txt & SEO)"}
                  </span>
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
                  <span>
                    {isEn
                      ? "3 · Quick X-Ray (Paste & Check)"
                      : "3 · Schnell-Röntgen (Paste & Check)"}
                  </span>
                </button>
              </div>

              {activeTab === "geo" && (
                <div style={{ display: "grid", gap: 16 }}>
                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-proj-name"
                        className="font-mono"
                        style={{
                          display: "block",
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          marginBottom: 5,
                        }}
                      >
                        {isEn ? "Project or Brand Name" : "Projekt- oder Markenname"}
                      </label>
                      <input
                        id="ai-proj-name"
                        type="text"
                        className="input-field"
                        value={config.projectName}
                        onChange={(e) => setConfig({ ...config, projectName: e.target.value })}
                        placeholder={isEn ? "e.g. My Web App" : "z. B. Meine Web-App"}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ai-domain-url"
                        className="font-mono"
                        style={{
                          display: "block",
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          marginBottom: 5,
                        }}
                      >
                        {isEn ? "Canonical Primary Domain (HTTPS)" : "Kanonische Haupt-Domain (HTTPS)"}
                      </label>
                      <input
                        id="ai-domain-url"
                        type="url"
                        className="input-field"
                        value={config.domainUrl}
                        onChange={(e) => setConfig({ ...config, domainUrl: e.target.value })}
                        placeholder={
                          isEn ? "https://my-project.dev" : "https://mein-projekt.at"
                        }
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-org-name"
                        className="font-mono"
                        style={{
                          display: "block",
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          marginBottom: 5,
                        }}
                      >
                        {isEn ? "Publisher / Company / Author" : "Herausgeber / Firma / Autor"}
                      </label>
                      <input
                        id="ai-org-name"
                        type="text"
                        className="input-field"
                        value={config.authorOrOrg}
                        onChange={(e) => setConfig({ ...config, authorOrOrg: e.target.value })}
                        placeholder={isEn ? "Name or organization" : "Name oder Unternehmen"}
                      />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div>
                        <label
                          htmlFor="ai-entity-kind"
                          className="font-mono"
                          style={{
                            display: "block",
                            fontSize: "0.72rem",
                            color: "var(--muted)",
                            marginBottom: 5,
                          }}
                        >
                          {isEn ? "Schema.org Type" : "Schema.org Typ"}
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
                          <option value="Organization">
                            {isEn ? "Company / Brand" : "Unternehmen / Marke"}
                          </option>
                          <option value="WebSite">
                            {isEn ? "Website / Publication" : "Website / Magazin"}
                          </option>
                          <option value="ResearchOrganization">
                            {isEn ? "Research / Lab" : "Forschung / Lab"}
                          </option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="ai-lang"
                          className="font-mono"
                          style={{
                            display: "block",
                            fontSize: "0.72rem",
                            color: "var(--muted)",
                            marginBottom: 5,
                          }}
                        >
                          {isEn ? "Output Language" : "Sprache"}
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
                          <option value="en">English (EN)</option>
                          <option value="de">Deutsch (DE)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-thesis"
                      className="font-mono"
                      style={{
                        display: "block",
                        fontSize: "0.72rem",
                        color: "var(--muted)",
                        marginBottom: 5,
                      }}
                    >
                      {isEn
                        ? "Positioning Thesis (1–2 clear sentences for llms.txt blockquote & JSON-LD)"
                        : "Positionierungs-These (1–2 klare Sätze für den Blockquote in llms.txt & JSON-LD)"}
                    </label>
                    <textarea
                      id="ai-thesis"
                      className="input-field"
                      rows={3}
                      value={config.thesis}
                      onChange={(e) => setConfig({ ...config, thesis: e.target.value })}
                      placeholder={
                        isEn
                          ? "What does your project actually do, who is it for, and what makes it distinct?"
                          : "Was macht dein Projekt konkret, für wen, und was unterscheidet es?"
                      }
                    />
                  </div>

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
                        {isEn
                          ? `Key Routes & Entry Points (${config.keyPages.length})`
                          : `Wichtige Routen & Einstiegspunkte (${config.keyPages.length})`}
                      </span>
                      <button type="button" className="btn-ghost" onClick={addKeyPage}>
                        <Plus size={13} />
                        <span>{isEn ? "Add route" : "Route hinzufügen"}</span>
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
                              aria-label={isEn ? `Page title ${idx + 1}` : `Seitentitel ${idx + 1}`}
                              value={page.title}
                              onChange={(e) => updateKeyPage(idx, "title", e.target.value)}
                              placeholder={isEn ? "Title (e.g. Documentation)" : "Titel (z. B. Dokumentation)"}
                            />
                            <input
                              type="text"
                              className="input-field"
                              aria-label={isEn ? `Path or URL ${idx + 1}` : `Pfad oder URL ${idx + 1}`}
                              value={page.pathOrUrl}
                              onChange={(e) => updateKeyPage(idx, "pathOrUrl", e.target.value)}
                              placeholder="/docs"
                            />
                            <button
                              type="button"
                              className="btn-ghost"
                              aria-label={
                                isEn ? `Remove route ${idx + 1}` : `Route ${idx + 1} entfernen`
                              }
                              onClick={() => removeKeyPage(idx)}
                              disabled={config.keyPages.length <= 1}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <input
                            type="text"
                            className="input-field"
                            aria-label={
                              isEn ? `Short summary ${idx + 1}` : `Kurzbeschreibung ${idx + 1}`
                            }
                            value={page.summary}
                            onChange={(e) => updateKeyPage(idx, "summary", e.target.value)}
                            placeholder={
                              isEn
                                ? "Short factual summary for AI search answers"
                                : "Kurze Inhaltsangabe für KI-Antworten"
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: 14 }}>
                    <div>
                      <label
                        htmlFor="ai-socials"
                        className="font-mono"
                        style={{
                          display: "block",
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          marginBottom: 5,
                        }}
                      >
                        {isEn
                          ? "Official Profiles / GitHub (1 URL per line for Schema.org sameAs)"
                          : "Offizielle Profile / GitHub (1 URL pro Zeile für Schema.org sameAs)"}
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
                        placeholder="https://github.com/your-org"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ai-contact"
                        className="font-mono"
                        style={{
                          display: "block",
                          fontSize: "0.72rem",
                          color: "var(--muted)",
                          marginBottom: 5,
                        }}
                      >
                        {isEn ? "Contact URL or Public Email" : "Kontakt-URL oder öffentliche E-Mail"}
                      </label>
                      <input
                        id="ai-contact"
                        type="text"
                        className="input-field"
                        value={config.contactUrlOrMail}
                        onChange={(e) =>
                          setConfig({ ...config, contactUrlOrMail: e.target.value })
                        }
                        placeholder={
                          isEn ? "https://my-project.dev/contact" : "https://mein-projekt.at/kontakt"
                        }
                      />
                      <p
                        className="font-mono"
                        style={{ fontSize: "0.68rem", color: "var(--dim)", marginTop: 6 }}
                      >
                        {isEn
                          ? "Privacy note: Never enter private home addresses or sensitive third-party data."
                          : "Datenschutz-Hinweis: Niemals private Wohnadressen oder sensible Daten Dritter eintragen."}
                      </p>
                    </div>
                  </div>

                  <div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.74rem", color: "var(--cyan)", marginBottom: 8 }}
                    >
                      {isEn
                        ? "AI Crawler Policy (controls robots.txt & llms.txt policy)"
                        : "KI-Crawler-Strategie (steuert robots.txt & llms.txt Policy)"}
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {crawlerPolicies.map((pol) => {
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

              {activeTab === "agents" && (
                <div style={{ display: "grid", gap: 16 }}>
                  <div>
                    <label
                      htmlFor="ai-tech-stack"
                      className="font-mono"
                      style={{
                        display: "block",
                        fontSize: "0.74rem",
                        color: "var(--cyan)",
                        marginBottom: 6,
                      }}
                    >
                      {isEn
                        ? "Primary Tech Stack (controls verification commands & CLI allowlist)"
                        : "Primärer Tech-Stack (steuert Prüf-Befehle & CLI-Allowlist)"}
                    </label>
                    <select
                      id="ai-tech-stack"
                      className="input-field"
                      value={config.techStack}
                      onChange={(e) =>
                        setConfig({ ...config, techStack: e.target.value as TechStackKind })
                      }
                    >
                      <option value="ts-react-vite">
                        TypeScript · React · Vite (npm run typecheck &amp;&amp; build)
                      </option>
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
                      {isEn
                        ? "Select Target Coding Agents & IDE Rulesets"
                        : "Ziel-Agenten & IDE-Regelwerke auswählen"}
                    </div>
                    <div className="abo-toggle-grid">
                      {agentTargetOptions.map((opt) => {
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
                      {isEn
                        ? "Safety, Cost & Quality Modules"
                        : "Sicherheits-, Kosten- & Qualitäts-Module"}
                    </div>
                    <div style={{ display: "grid", gap: 8 }}>
                      {[
                        {
                          key: "enableCacheHygiene" as const,
                          badge: isEn ? "Token Saver" : "Token-Sparer",
                          title: isEn
                            ? "Byte-Stable Prompt-Cache Hygiene"
                            : "Byte-stabile Prompt-Cache-Hygiene",
                          desc: isEn
                            ? "Blocks timestamps, UUIDs, and mutating system prompts — raises cache hit rates by 40–85%."
                            : "Verhindert Zeitstempel, UUIDs und mutierende System-Prompts — erhöht die Cache-Hit-Rate um 40–85 %.",
                        },
                        {
                          key: "enableReadOnlyAllowlist" as const,
                          badge: "Security",
                          title: "Least-Privilege Allowlist (.claude/settings.json)",
                          desc: isEn
                            ? "Permits safe read/test commands without prompt fatigue while hard-blocking .env reads, rm -rf, and git push --force."
                            : "Erlaubt Lese-/Testbefehle ohne Rückfrage-Spam, sperrt aber .env-Zugriffe, rm -rf und git push --force hart.",
                        },
                        {
                          key: "enableGoalSignalGate" as const,
                          badge: isEn ? "Quality Gate" : "Qualitäts-Gate",
                          title: isEn
                            ? "Goal-Signal Check & Production Guard"
                            : "Goal-Signal-Check & Produktions-Schutz",
                          desc: isEn
                            ? "Requires an exit-code-0 check before completion and forbids autonomous production deploys."
                            : "Erzwingt Exit-Code-0-Gegenprobe vor jedem Abschluss und verbietet eigenmächtige Live-Deploys.",
                        },
                        {
                          key: "enableStarterSkill" as const,
                          badge: "SKILL.md",
                          title: isEn
                            ? "Modular Project Verification Skill"
                            : "Modularer Projekt-Verifikations-Skill",
                          desc: isEn
                            ? "Adds a ready-to-use skills/<project>-verify/SKILL.md blueprint with an invariant block."
                            : "Legt einen fertigen skills/<projekt>-verify/SKILL.md Blueprint samt Invarianten-Block ins Paket.",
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
                            <div style={{ fontSize: "0.76rem", color: "var(--muted)" }}>
                              {mod.desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "inspector" && (
                <div style={{ display: "grid", gap: 14 }}>
                  <div>
                    <label
                      htmlFor="ai-raw-snippet"
                      className="font-mono"
                      style={{
                        display: "block",
                        fontSize: "0.74rem",
                        color: "var(--acid)",
                        marginBottom: 6,
                      }}
                    >
                      {isEn
                        ? "Paste an existing HTML <head>, llms.txt, CLAUDE.md, settings.json, or package.json to inspect:"
                        : "Bestehenden HTML-<head>, llms.txt, CLAUDE.md, settings.json oder package.json zum Prüfen einfügen:"}
                    </label>
                    <textarea
                      id="ai-raw-snippet"
                      className="input-field font-mono"
                      style={{ fontSize: "0.78rem" }}
                      rows={8}
                      value={rawSnippet}
                      onChange={(e) => setRawSnippet(e.target.value)}
                      placeholder={
                        isEn
                          ? "Example: Paste your site's <head>...</head> markup or your current CLAUDE.md / llms.txt / package.json here…"
                          : "Beispiel: Füge hier den <head>...</head>-Quelltext deiner Website oder deine bisherige CLAUDE.md / llms.txt ein..."
                      }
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
                          {isEn
                            ? `Quick Diagnosis: ${inspection.scorePercent}% passed`
                            : `Schnell-Diagnose: ${inspection.scorePercent} % bestanden`}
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
                            <span>
                              {isEn
                                ? "Import detected fields into generator →"
                                : "Erkannte Daten in Generator übernehmen →"}
                            </span>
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
                      {isEn ? (
                        <>
                          Checks 100% offline in your browser for: canonical tag,{" "}
                          <code>&lt;link rel=&quot;alternate&quot; href=&quot;/llms.txt&quot;&gt;</code>
                          , linked Schema.org <code>@graph</code>, volatile prompt-cache breakers,
                          and unsafe CLI wildcards (<code>Bash(*)</code>).
                        </>
                      ) : (
                        <>
                          Prüft 100 % offline im Browser auf: Canonical-Tag,{" "}
                          <code>&lt;link rel=&quot;alternate&quot; href=&quot;/llms.txt&quot;&gt;</code>
                          , verknüpften Schema.org <code>@graph</code>, volatile Prompt-Cache-Brecher
                          und unsichere CLI-Wildcards (<code>Bash(*)</code>).
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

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
                  {isEn ? `${files.length} files ready` : `${files.length} Dateien bereit`}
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

              <div className="progress-rail" aria-hidden="true" style={{ marginTop: 0 }}>
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min(100, readiness.score)}%` }}
                />
              </div>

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
                  <span>
                    {isEn
                      ? "LIVE PACKAGE PREVIEW (CLICK ANY FILE):"
                      : "LIVE-PAKET-VORSCHAU (DATEI ANKLICKEN):"}
                  </span>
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
                          <span>{isEn ? "Copied" : "Kopiert"}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>{isEn ? "Copy" : "Kopieren"}</span>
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

              <button
                type="button"
                className="btn-acid"
                style={{ width: "100%" }}
                onClick={handleDownloadZip}
              >
                <Download size={15} />
                <span>
                  {zipDownloaded
                    ? isEn
                      ? "ZIP archive created"
                      : "ZIP-Archiv erstellt!"
                    : isEn
                      ? `Download ${slugifyProject(config.projectName)}-ai-stack.zip`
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
                  {isEn
                    ? "100% client-side: your project metadata and pasted snippets never leave your browser."
                    : "100 % Client-Side: Deine Projektdaten und eingefügten Snippets verlassen niemals deinen Browser."}
                </span>
              </p>
            </aside>
          </div>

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
                    ? isEn
                      ? "ZIP Stack Ready · Go Deeper with the Production Agent Blueprint"
                      : "ZIP-Stack bereit · Vertiefende Praxis-Rezepte zum Setup"
                    : isEn
                      ? "Agent Blueprint & Studio Drops"
                      : "Praxisbücher & Werkstatt-Drops zum Agent-Stack"}
                </div>
                <span className="badge-chip acid">
                  {isEn ? "Instant ZIP / PDF Download" : "−43 % Spar-Bundle · PDF Sofort-Download"}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: 16,
                  alignItems: "center",
                }}
              >
                {isEn ? (
                  <div>
                    <h2 className="font-display" style={{ fontSize: "1.45rem", marginBottom: 6 }}>
                      Modular Agent Ruleset &amp; Skill Blueprint (39 €)
                    </h2>
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: "0.9rem",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      10 field-tested <code>SKILL.md</code> templates, byte-stable prompt-cache
                      hygiene rules, least-privilege allowlists, and a zero-dependency verification
                      CLI for Claude Code, Cursor, and Antigravity — or explore our{" "}
                      <a
                        href={lp("/kodex")}
                        style={{ color: "var(--acid)", textDecoration: "underline" }}
                      >
                        32 Agent Codex Rules
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <div>
                    <h2 className="font-display" style={{ fontSize: "1.45rem", marginBottom: 6 }}>
                      AI, Script &amp; Terminal Bundle (4 Bücher · 39 € statt 69 €)
                    </h2>
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: "0.9rem",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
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
                )}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    justifyContent: "flex-start",
                  }}
                >
                  <a
                    href={
                      isEn
                        ? "https://nobis23.gumroad.com/l/nobis23-modular-agent-blueprint"
                        : "https://nobis23.gumroad.com/l/ai-script-kitchen-bundle"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-acid"
                  >
                    <span>
                      {isEn
                        ? "Modular Agent Blueprint (39 €) ↗"
                        : "AI & Terminal Bundle (39 €) ↗"}
                    </span>
                  </a>
                  <a href={isEn ? lp("/kitchen-buecher") : "/shop"} className="btn-outline">
                    <span>{isEn ? "All books & bundles →" : "Alle Produkte im Shop →"}</span>
                  </a>
                  <a
                    href={GUMROAD_SUBSCRIBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <span>
                      {isEn ? "Studio drops via email (0 €) ↗" : "Werkstatt-Drops per Mail (0 €) ↗"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="w-card" style={{ marginTop: 28, gap: 12 }}>
            <div className="kicker-line">
              {isEn
                ? "Frequently Asked Questions on llms.txt, GEO & Agent Stacks"
                : "Häufige Fragen zu llms.txt, GEO & Agent-Stacks"}
            </div>
            <h2 className="font-display" style={{ fontSize: "1.65rem" }}>
              {isEn
                ? "Why Modern Websites and Repos Need Two AI Interfaces"
                : "Warum Websites und Repos heute zwei KI-Schnittstellen brauchen"}
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map((faq) => (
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
