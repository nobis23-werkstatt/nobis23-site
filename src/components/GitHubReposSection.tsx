import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  ExternalLink,
  Gamepad2,
  Layers,
} from "lucide-react";
import {
  AI_PORTALS_FEATURE,
  GITHUB_PROFILE_PAUL_URL,
  GITHUB_PROFILE_WERKSTATT_URL,
  GITHUB_REPOS,
  type RepoCategory,
} from "../config/repos.config";

type RepoFilter = "all" | RepoCategory;

export const GitHubReposSection: React.FC = () => {
  const [filter, setFilter] = useState<RepoFilter>("all");

  const counts = {
    all: GITHUB_REPOS.length,
    "worlds-audio": GITHUB_REPOS.filter((r) => r.category === "worlds-audio").length,
    "ai-agents": GITHUB_REPOS.filter((r) => r.category === "ai-agents").length,
    "web-tools": GITHUB_REPOS.filter((r) => r.category === "web-tools").length,
  };

  return (
    <section id="code" className="w-section" aria-labelledby="github-section-heading">
      <div id="github" />
      <div className="w-wrap">
        <div className="w-section-head">
          <div>
            <div className="kicker-line">
              <Code2 size={14} />
              <span>Open Source · GitHub Pages &amp; Repositories</span>
            </div>
            <h2 id="github-section-heading" className="w-section-title">
              AI-Portals &amp; meine GitHub-Projekte
            </h2>
            <p className="w-section-sub">
              Direkt im Browser spielbare 3D- und 2D-Welten, Studio-Werkzeuge für Ableton Live,
              Offline-PWAs und lokale KI-Agenten-Tools — kostenlos, quelloffen und ohne Anmeldung.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              href={AI_PORTALS_FEATURE.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-acid"
            >
              <span>AI-Portals starten</span>
              <ArrowUpRight size={14} />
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
            <a
              href={GITHUB_PROFILE_WERKSTATT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <span>@nobis23-werkstatt</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* #1 HAUPT-HIGHLIGHT: AI-PORTALS (paul1064.github.io/ai-portals/) */}
        <article
          className="w-card featured"
          style={{
            padding: "26px",
            marginBottom: 26,
            background:
              "linear-gradient(180deg, rgba(19, 25, 36, 0.96) 0%, rgba(9, 12, 18, 0.99) 100%)",
          }}
        >
          <div className="grid-2" style={{ alignItems: "center", gap: 26 }}>
            {/* Links: Visuelle Welt-Vorschau + Direkt-Dimensionen */}
            <div style={{ display: "grid", gap: 12 }}>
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
                  border: "1px solid rgba(204, 255, 0, 0.45)",
                  background: "#040507",
                  boxShadow: "0 14px 36px rgba(0, 0, 0, 0.5)",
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
                    background: "rgba(5, 6, 8, 0.86)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <Gamepad2 size={13} /> HAUPTPROJEKT · 471 WELTEN LIVE
                </span>
              </a>

              <div
                style={{
                  background: "#07090d",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                  padding: "12px 14px",
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.69rem",
                    color: "var(--cyan)",
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Compass size={13} />
                  <span>DIREKT IN EINE DIMENSION SPRINGEN:</span>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {AI_PORTALS_FEATURE.dimensions.map((dim) => (
                    <a
                      key={dim.code}
                      href={dim.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                      style={{ padding: "6px 10px", fontSize: "0.71rem" }}
                    >
                      <span style={{ color: "var(--acid)" }}>{dim.code}</span>
                      <span>· {dim.name}</span>
                      <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Rechts: Beschreibung, 3D + 2D Launch & Repo */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span className="badge-chip acid">paul1064.github.io/ai-portals</span>
                <span className="badge-chip cyan">Three.js · 3D &amp; 2D</span>
              </div>

              <h3 className="font-display" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)", lineHeight: 1 }}>
                {AI_PORTALS_FEATURE.name}
              </h3>

              <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                {AI_PORTALS_FEATURE.subtitle}
              </p>

              <ul className="check-list">
                {AI_PORTALS_FEATURE.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} color="var(--acid)" style={{ flexShrink: 0, marginTop: 3 }} />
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
                  <span>3D-Flug starten (471 Welten)</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={AI_PORTALS_FEATURE.mode2dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyan"
                >
                  <span>2D-Kreaturen-Modus (?pkm=1)</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={AI_PORTALS_FEATURE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={14} />
                </a>
                <a href={AI_PORTALS_FEATURE.detailPath} className="btn-ghost">
                  <span>Alle Details &amp; Video →</span>
                </a>
              </div>

              <p className="font-mono" style={{ fontSize: "0.69rem", color: "var(--dim)", lineHeight: 1.5 }}>
                {AI_PORTALS_FEATURE.licenseNote}
              </p>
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
            marginBottom: 18,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} role="group" aria-label="GitHub-Projekte nach Bereich filtern">
            {(
              [
                ["all", `Alle weiteren Repos (${counts.all})`],
                ["worlds-audio", `3D-Welten & Audio (${counts["worlds-audio"]})`],
                ["ai-agents", `KI & Agenten-Tools (${counts["ai-agents"]})`],
                ["web-tools", `Web-Apps & Alltag (${counts["web-tools"]})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`btn-ghost ${filter === key ? "active" : ""}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <span className="font-mono" style={{ fontSize: "0.71rem", color: "var(--dim)", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Layers size={13} color="var(--acid)" />
            <span>Zero-Tracking · Quelloffen auf GitHub</span>
          </span>
        </div>

        {/* REPOSITORY-KARTEN (alle im SSR-DOM vorhanden für vollständige SEO-Indexierung) */}
        <div className="grid-3">
          {GITHUB_REPOS.map((repo) => {
            const visible = filter === "all" || repo.category === filter;
            return (
              <article
                key={repo.id}
                className="w-card"
                style={{
                  justifyContent: "space-between",
                  display: visible ? undefined : "none",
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
                    <span className={`badge-chip ${repo.accentTone}`}>{repo.categoryBadge}</span>
                    <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                      {repo.liveUrl ? "LIVE WEB + REPO" : "GITHUB REPO"}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: "1.6rem", marginTop: 10, lineHeight: 1.05 }}>
                    {repo.name}
                  </h3>
                  <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--cyan)", marginTop: 4 }}>
                    {repo.repoSlug} · {repo.language}
                  </div>

                  <p style={{ color: "var(--muted)", fontSize: "0.89rem", marginTop: 8 }}>
                    {repo.summary}
                  </p>

                  <ul className="check-list" style={{ marginTop: 12, fontSize: "0.83rem" }}>
                    {repo.highlights.map((item) => (
                      <li key={item}>
                        <Check size={14} color="var(--acid)" style={{ flexShrink: 0, marginTop: 3 }} />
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
                      className="btn-acid"
                      style={{ padding: "8px 12px", fontSize: "0.73rem", flex: "1 1 auto" }}
                    >
                      <span>{repo.liveLabel || "Live öffnen"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: "8px 12px", fontSize: "0.73rem", flex: repo.liveUrl ? "0 0 auto" : "1 1 auto" }}
                  >
                    <span>GitHub Code</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
