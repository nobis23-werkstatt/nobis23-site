import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  ExternalLink,
  Gamepad2,
  Sparkles,
} from "lucide-react";
import {
  AI_PORTALS_FEATURE,
  GITHUB_PROFILE_PAUL_URL,
  GITHUB_REPOS,
  type RepoCategory,
} from "../config/repos.config";

type RepoFilter = "all" | RepoCategory;

const INITIAL_VISIBLE_REPOS = 3;

export const GitHubReposSection: React.FC = () => {
  const [filter, setFilter] = useState<RepoFilter>("all");
  const [expanded, setExpanded] = useState(false);

  const counts = {
    all: GITHUB_REPOS.length,
    "worlds-audio": GITHUB_REPOS.filter((r) => r.category === "worlds-audio").length,
    "ai-agents": GITHUB_REPOS.filter((r) => r.category === "ai-agents").length,
    "web-tools": GITHUB_REPOS.filter((r) => r.category === "web-tools").length,
  };

  let matchingIndex = 0;

  return (
    <section id="code" className="w-section" aria-labelledby="github-section-heading">
      <div id="github" />
      <div className="w-wrap">
        <div className="w-section-head">
          <div>
            <div className="kicker-line">
              <Code2 size={13} />
              <span>01 · AI-Tools, 3D-Welten &amp; Open-Source Repositories</span>
            </div>
            <h2 id="github-section-heading" className="w-section-title">
              AI-Studio, AI-Portals &amp; GitHub-Projekte
            </h2>
            <p className="w-section-sub">
              Browser-Werkzeuge für KI-Sichtbarkeit &amp; Coding-Agenten, 471 prozedurale
              3D-Welten und quelloffene Studio- &amp; CLI-Tools.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="/ai-studio" className="btn-acid">
              <Sparkles size={14} />
              <span>AI-Studio öffnen</span>
              <ArrowRight size={14} />
            </a>
            <a
              href={GITHUB_PROFILE_PAUL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <span>GitHub @paul1064</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* SPOTLIGHT 1: AI-STUDIO KOMPAKT-BANNER */}
        <article
          className="w-card featured"
          style={{
            padding: "20px 24px",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div style={{ maxWidth: 720 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="badge-chip acid">NEUES BROWSER-TOOL</span>
                <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--dim)" }}>
                  nobis23.com/ai-studio · 1-Klick-ZIP
                </span>
              </div>
              <h3 className="font-display" style={{ fontSize: "1.3rem", marginTop: 8 }}>
                AI-Visibility &amp; Agent-Stack Studio
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 4 }}>
                Generiert in 3 Minuten <code>llms.txt</code>, Schema.org <code>@graph</code>,{" "}
                <code>AGENTS.md</code>, Prompt-Cache-Regeln und eine strikte Read-Only-Allowlist
                (<code>.claude/settings.json</code>) als fertiges Projekt-ZIP.
              </p>
            </div>
            <a href="/ai-studio" className="btn-outline">
              <span>Konfigurator starten</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </article>

        {/* SPOTLIGHT 2: AI-PORTALS (paul1064.github.io/ai-portals/) */}
        <article
          className="w-card"
          style={{
            padding: "24px",
            marginBottom: 26,
          }}
        >
          <div className="grid-2" style={{ alignItems: "center", gap: 24 }}>
            <div style={{ display: "grid", gap: 10 }}>
              <a
                href={AI_PORTALS_FEATURE.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AI-Portals jetzt im Browser öffnen (471 Welten)"
                style={{
                  display: "block",
                  position: "relative",
                  borderRadius: "var(--radius)",
                  overflow: "hidden",
                  border: "1px solid var(--line-strong)",
                  background: "#040507",
                }}
              >
                <img
                  src={AI_PORTALS_FEATURE.heroImage}
                  alt="AI-Portals: Leuchtende Laternen-Pagode bei Nacht mit Feuerwerk und offenem Dimensions-Portal am Fluss"
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "auto",
                    aspectRatio: "1200 / 630",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <span
                  className="badge-chip acid"
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "rgba(7, 8, 11, 0.88)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <Gamepad2 size={12} /> 471 3D-Welten Live
                </span>
              </a>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  flexWrap: "wrap",
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.68rem",
                    color: "var(--dim)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    marginRight: 4,
                  }}
                >
                  <Compass size={12} /> Direkt-Sprung:
                </span>
                {AI_PORTALS_FEATURE.dimensions.map((dim) => (
                  <a
                    key={dim.code}
                    href={dim.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{ padding: "4px 9px", fontSize: "0.7rem" }}
                  >
                    <span style={{ color: "var(--acid)" }}>{dim.code}</span>
                    <span>{dim.name}</span>
                    <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="badge-chip">Three.js · WebGL</span>
                <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                  paul1064.github.io/ai-portals
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: "1.65rem" }}>
                {AI_PORTALS_FEATURE.name}
              </h3>

              <p style={{ color: "var(--muted)", fontSize: "0.92rem" }}>
                {AI_PORTALS_FEATURE.subtitle}
              </p>

              <ul className="check-list">
                {AI_PORTALS_FEATURE.highlights.slice(0, 3).map((item) => (
                  <li key={item}>
                    <Check size={14} color="var(--acid)" style={{ flexShrink: 0, marginTop: 4 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                <a
                  href={AI_PORTALS_FEATURE.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-acid"
                >
                  <span>3D-Flug starten</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={AI_PORTALS_FEATURE.mode2dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>2D-Modus (?pkm=1)</span>
                  <ArrowUpRight size={13} />
                </a>
                <a href={AI_PORTALS_FEATURE.detailPath} className="btn-ghost">
                  <span>Details &amp; Repo →</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* FILTER-LEISTE FÜR WEITERE GITHUB-REPOS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div
            style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
            role="group"
            aria-label="GitHub-Projekte nach Bereich filtern"
          >
            {(
              [
                ["all", `Top-Auswahl & Alle (${counts.all})`],
                ["ai-agents", `KI & Agenten (${counts["ai-agents"]})`],
                ["worlds-audio", `3D & Audio (${counts["worlds-audio"]})`],
                ["web-tools", `Web-Tools (${counts["web-tools"]})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`btn-ghost ${filter === key ? "active" : ""}`}
                aria-pressed={filter === key}
                onClick={() => {
                  setFilter(key);
                  if (key !== "all") setExpanded(true);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--dim)" }}>
            Quelloffen · Ohne Tracking
          </span>
        </div>

        {/* REPOSITORY-KARTEN (alle im SSR-DOM vorhanden für vollständige SEO-Indexierung, visuell auf Top 3 reduziert bis ausgeklappt) */}
        <div className="grid-3">
          {GITHUB_REPOS.map((repo) => {
            const matchesCategory = filter === "all" || repo.category === filter;
            let showCard = false;
            if (matchesCategory) {
              if (expanded || filter !== "all" || matchingIndex < INITIAL_VISIBLE_REPOS) {
                showCard = true;
              }
              matchingIndex++;
            }
            return (
              <article
                key={repo.id}
                className="w-card"
                style={{
                  justifyContent: "space-between",
                  display: showCard ? undefined : "none",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                    }}
                  >
                    <span className="badge-chip">{repo.categoryBadge}</span>
                    <span className="font-mono" style={{ fontSize: "0.65rem", color: "var(--dim)" }}>
                      {repo.language}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: "1.22rem", marginTop: 10 }}>
                    {repo.name}
                  </h3>

                  <p style={{ color: "var(--muted)", fontSize: "0.87rem", marginTop: 6 }}>
                    {repo.summary}
                  </p>

                  <ul className="check-list" style={{ marginTop: 12, fontSize: "0.82rem" }}>
                    {repo.highlights.slice(0, 2).map((item) => (
                      <li key={item}>
                        <Check size={13} color="var(--acid)" style={{ flexShrink: 0, marginTop: 4 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: "1px solid var(--line)",
                    display: "flex",
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                      style={{ padding: "7px 12px", fontSize: "0.76rem", flex: "1 1 auto" }}
                    >
                      <span>{repo.liveLabel || "Live öffnen"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{
                      padding: "7px 12px",
                      fontSize: "0.75rem",
                      flex: repo.liveUrl ? "0 0 auto" : "1 1 auto",
                    }}
                  >
                    <span>Code</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {filter === "all" && GITHUB_REPOS.length > INITIAL_VISIBLE_REPOS && (
          <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? (
                <>
                  <ChevronUp size={15} />
                  <span>Weniger Repositories anzeigen</span>
                </>
              ) : (
                <>
                  <ChevronDown size={15} />
                  <span>
                    Alle {GITHUB_REPOS.length} GitHub-Repositories anzeigen (+
                    {GITHUB_REPOS.length - INITIAL_VISIBLE_REPOS})
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
