import React, { useEffect, useState } from "react";
import { LabLink } from "../components/LabLink";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Layers,
  Sparkles,
  BookOpen,
  Compass,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { WerkstattLayout, type SectorNavId } from "../components/WerkstattLayout";
import { LottiePulseBadge } from "../components/LottiePulseBadge";
import { LumeDepthStage } from "../components/LumeDepthStage";
import { GitHubReposSection } from "../components/GitHubReposSection";
import { SoundAbletonLab } from "../components/SoundAbletonLab";
import { VisualLabGallery } from "../components/VisualLabGallery";
import { MicroFlowOfferCard } from "../components/MicroFlowOfferCard";
import { AiLabsShowcaseGrid } from "../components/AiLabsShowcaseGrid";
import { FINANCIAL_FREEDOM_URL } from "../config/labs.config";
import { DigitalVaultGrid } from "../components/DigitalVaultGrid";
import { PlayStoreAppsSection } from "../components/PlayStoreAppsSection";
import { AI_PORTALS_FEATURE, GITHUB_REPOS } from "../config/repos.config";
import { PLAY_STORE_APPS } from "../config/apps.config";
import {
  FEATURED_KITCHEN_BOOKS,
  GUMROAD_LIVE,
  GUMROAD_SUBSCRIBE_URL,
  KITCHEN_BOOK_BUNDLES,
  SHOWCASE_MODE,
  buildMonetizedUrl,
} from "../config/monetization.config";

interface HomePageProps {
  b2bSectionSlot?: React.ReactNode;
  digitalVaultSlot?: React.ReactNode;
  refinanceHref?: string;
}

type SectorFilter = "all" | SectorNavId;

export const HomePage: React.FC<HomePageProps> = ({
  b2bSectionSlot,
  digitalVaultSlot,
}) => {
  const [activeSector, setActiveSector] = useState<SectorFilter>("all");
  const liveAppsCount = PLAY_STORE_APPS.filter((a) => a.live).length;

  // Sync URL hash & sticky-navbar sector clicks (#code, #fintech, #sound-lab, #visual-lab)
  // even when a single-sector filter has hidden the target section via display:none
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mapHashToSector = (raw: string): SectorNavId | null => {
      if (raw === "code" || raw === "github" || raw === "b2b-ai" || raw === "architektur-log") return "ai-code";
      if (raw === "fintech" || raw === "android-apps") return "tools";
      if (raw === "sound-lab" || raw === "digital-vault") return "sound";
      if (raw === "visual-lab" || raw === "archiv") return "books";
      return null;
    };

    const scrollToAnchorAfterCommit = (hash: string) => {
      if (!hash) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    };

    const ensureSectorVisibleForHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      const targetSector = mapHashToSector(raw);
      if (!targetSector) return;
      setActiveSector((prev) => (prev === "all" || prev === targetSector ? prev : targetSector));
      scrollToAnchorAfterCommit(raw);
    };

    const onNavSectorEvent = (ev: Event) => {
      const detail = (ev as CustomEvent<{ sector: SectorNavId; hash: string }>).detail;
      if (!detail) return;
      setActiveSector((prev) => (prev === "all" || prev === detail.sector ? prev : detail.sector));
      scrollToAnchorAfterCommit(detail.hash);
    };

    ensureSectorVisibleForHash();
    window.addEventListener("hashchange", ensureSectorVisibleForHash);
    window.addEventListener("n23:navigate-sector", onNavSectorEvent);
    return () => {
      window.removeEventListener("hashchange", ensureSectorVisibleForHash);
      window.removeEventListener("n23:navigate-sector", onNavSectorEvent);
    };
  }, []);

  const showAiCode = activeSector === "all" || activeSector === "ai-code";
  const showTools = activeSector === "all" || activeSector === "tools";
  const showSound = activeSector === "all" || activeSector === "sound";
  const showBooks = activeSector === "all" || activeSector === "books";

  const selectSector = (sector: SectorFilter) => {
    setActiveSector((prev) => (prev === sector && sector !== "all" ? "all" : sector));
  };

  return (
    <WerkstattLayout activeRoute="/">
      {/* STUDIO HERO & 4-SEKTOREN-KOMMANDOZENTRALE */}
      <section className="hub-viewport" aria-labelledby="hub-main-heading">
        <div className="w-wrap">
          <div className="hub-header">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="kicker-line" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <LottiePulseBadge size={18} />
                <span>00 // NOBIS23 Werkstatt · Paul Feichtinger · Tirol</span>
              </div>
              <h1 id="hub-main-heading" className="hub-title">
                Software, <span className="accent-acid">KI-Werkzeuge</span> &amp; 170-BPM-Sound aus
                einer Werkstatt.
              </h1>
              <p className="hub-lead">
                Kostenlose Browser-Tools ohne Tracking, spielbare 3D-Welten &amp; Open-Source-Code,
                werbefreie Android-Apps, eigene VST3-Synthesizer und 15 kompakte Praxis-Bücher.
              </p>
              <div className="hub-cta">
                {GUMROAD_LIVE && !SHOWCASE_MODE ? (
                  <>
                    <a href="#shop-highlights" className="btn-acid">
                      <ShoppingBag size={15} />
                      <span>Direkt-Downloads &amp; Shop (ab 9 €)</span>
                      <ArrowRight size={14} />
                    </a>
                    <a href="/ai-studio" className="btn-outline">
                      <Sparkles size={14} />
                      <span>AI-Studio gratis öffnen</span>
                    </a>
                  </>
                ) : (
                  <>
                    <a href="/ai-studio" className="btn-acid">
                      <Sparkles size={15} />
                      <span>AI-Studio öffnen (llms.txt &amp; Agents)</span>
                      <ArrowRight size={14} />
                    </a>
                    <a
                      href={AI_PORTALS_FEATURE.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>AI-Portals 3D spielen (471 Welten)</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </>
                )}
              </div>
            </motion.div>

            {/* Rechts: Teenage-Engineering-inspiriertes Sektor-Verzeichnis (klickbar, Lume 3D Depth) */}
            <LumeDepthStage>
            <div className="studio-index-card" role="navigation" aria-label="Sektoren-Direktwahl">
              <div className="studio-index-head">
                <span>Werkstatt-Index</span>
                <span>4 Sektoren · 0 Tracking</span>
              </div>
              <button
                type="button"
                className={`studio-index-row ${activeSector === "ai-code" ? "active" : ""}`}
                onClick={() => selectSector("ai-code")}
              >
                <span className="studio-index-num">01</span>
                <span className="studio-index-title">AI &amp; Open-Source Code</span>
                <span className="studio-index-meta">AI-Studio · {GITHUB_REPOS.length + 1} Repos</span>
              </button>
              <button
                type="button"
                className={`studio-index-row ${activeSector === "tools" ? "active" : ""}`}
                onClick={() => selectSector("tools")}
              >
                <span className="studio-index-num">02</span>
                <span className="studio-index-title">Browser-Rechner &amp; Apps</span>
                <span className="studio-index-meta">2 Rechner · {liveAppsCount}× Play</span>
              </button>
              <button
                type="button"
                className={`studio-index-row ${activeSector === "sound" ? "active" : ""}`}
                onClick={() => selectSector("sound")}
              >
                <span className="studio-index-num">03</span>
                <span className="studio-index-title">170 BPM Sound &amp; VST3</span>
                <span className="studio-index-meta">OMEGA // ALPHA · SHIFT23</span>
              </button>
              <button
                type="button"
                className={`studio-index-row ${activeSector === "books" ? "active" : ""}`}
                onClick={() => selectSector("books")}
              >
                <span className="studio-index-num">04</span>
                <span className="studio-index-title">Kitchen-Bücher &amp; Archiv</span>
                <span className="studio-index-meta">15 PDFs · 4 Bundles</span>
              </button>
            </div>
            </LumeDepthStage>
          </div>

          {/* DIREKT ERHÄLTLICH · ABOVE-THE-FOLD SHOP-HIGHLIGHTS (1-KLICK ZUM CHECKOUT) */}
          {GUMROAD_LIVE && !SHOWCASE_MODE && (
            <div id="shop-highlights" className="shop-strip" role="region" aria-label="Direkt erhältliche Downloads & Tools">
              <div className="shop-strip-head">
                <div className="kicker-line">
                  <ShoppingBag size={13} />
                  <span>Sofort-Download · Einmalzahlung, kein Abo · direkt über Gumroad</span>
                </div>
                <a href="/kitchen-buecher" className="font-mono shop-strip-all-link">
                  Alle 15 Bücher &amp; 4 Bundles ansehen →
                </a>
              </div>

              <div className="shop-strip-grid">
                <article className="shop-mini-card featured">
                  <div className="shop-mini-top">
                    <span className="badge-chip acid">Einstieg · Browser</span>
                    <span className="shop-mini-price">ab 9 €</span>
                  </div>
                  <h2 className="shop-mini-title">Singularity Trinity Studio</h2>
                  <p className="shop-mini-desc">
                    6-Track Ableton MIDI-ZIP, Suno-Prompt &amp; 16:9 Live-Visualizer. Erst gratis im Browser testen, dann Lifetime freischalten.
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl("https://nobis23.gumroad.com/l/trinity-studio", {
                        campaign: "hero_shop_strip",
                        content: "trinity-studio",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-acid"
                    >
                      <span>Lifetime (9 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href="/trinity-studio" className="btn-ghost">
                      Gratis testen →
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip cyan">2× VST3 · Win x64</span>
                    <span className="shop-mini-price">29 €</span>
                  </div>
                  <h2 className="shop-mini-title">SHIFT23 + SHIFT23 FX Bundle</h2>
                  <p className="shop-mini-desc">
                    Beide Plugins zusammen (1× zahlen, kein iLok): Acid/Tekno-Synth mit 108 Presets + Riser/Impact-Instrument.
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl("https://nobis23.gumroad.com/l/shift23-vst3-bundle", {
                        campaign: "hero_shop_strip",
                        content: "shift23-vst3-bundle",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>Bundle (29 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href="/plugins" className="btn-ghost">
                      21 Hörproben →
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip acid">15 PDFs · −59 %</span>
                    <span className="shop-mini-price">ab 10 € / 99 €</span>
                  </div>
                  <h2 className="shop-mini-title">Kitchen-Bücher &amp; Vault</h2>
                  <p className="shop-mini-desc">
                    1 Seite pro Rezept für Mix, Mastering, Ableton &amp; KI. Einstieg ab 10 € oder alle 15 PDFs im Complete Vault (99 €).
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl("https://nobis23.gumroad.com/l/complete-kitchen-vault", {
                        campaign: "hero_shop_strip",
                        content: "complete-kitchen-vault",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>Vault (99 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href="/kitchen-buecher" className="btn-ghost">
                      Leseprobe →
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip">KI-Agenten · Dev</span>
                    <span className="shop-mini-price">39 €</span>
                  </div>
                  <h2 className="shop-mini-title">Modular Agent Blueprint</h2>
                  <p className="shop-mini-desc">
                    Prompt-Cache-Regeln, 10 geprüfte SKILL.md-Vorlagen &amp; Qualitäts-Gates für Claude Code, Cursor &amp; Antigravity.
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl("https://nobis23.gumroad.com/l/nobis23-modular-agent-blueprint", {
                        campaign: "hero_shop_strip",
                        content: "modular-agent-blueprint",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>Sichern (39 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href="/kodex" className="btn-ghost">
                      Kodex lesen →
                    </a>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* INTERAKTIVER 4-SEKTOREN-FILTER GEGEN DIE ENDLOS-SCROLLWAND */}
          <div className="sector-switcher-bar" role="region" aria-label="Ansicht nach Bereich filtern">
            <div className="sector-tabs" role="tablist" aria-label="Werkstatt-Sektoren">
              {(
                [
                  ["all", "00", "Alle Highlights"],
                  ["ai-code", "01", "AI & Code"],
                  ["tools", "02", "Browser-Tools & Apps"],
                  ["sound", "03", "Sound & VST3"],
                  ["books", "04", "Bücher & Archiv"],
                ] as const
              ).map(([id, num, label]) => {
                const selected = activeSector === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`sector-tab-btn ${selected ? "active" : ""}`}
                    onClick={() => setActiveSector(id)}
                  >
                    <span className="sector-tab-num">{num}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--dim)", paddingRight: 6 }}>
              {activeSector === "all"
                ? "Übersicht aller 4 Bereiche"
                : "Fokus-Ansicht aktiv · Klick auf 00 zeigt wieder alles"}
            </span>
          </div>

          {/* 4 RUHIGE, ÜBERSICHTLICHE BENTO-KARTEN (in der Gesamtübersicht sichtbar) */}
          <div
            className="module-matrix"
            style={{ display: activeSector === "all" ? undefined : "none" }}
          >
            {/* [01] AI & CODE */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    01 · AI &amp; CODE
                  </span>
                  <span className="mod-status">{GITHUB_REPOS.length + 1} Open-Source-Projekte</span>
                </div>
                <h2 className="mod-heading">AI-Studio, AI-Portals &amp; GitHub</h2>
                <p className="mod-desc">
                  Generator für <code>llms.txt</code> &amp; <code>AGENTS.md</code>, 471 prozedurale
                  3D-Welten direkt im Browser und quelloffene Agenten- &amp; Audio-Tools.
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href="/ai-studio" className="mod-link-row">
                      <span>AI-Visibility &amp; Agent-Stack Studio</span>
                      <span className="mod-link-tag">NEU · ZIP-GENERATOR →</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={AI_PORTALS_FEATURE.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mod-link-row"
                    >
                      <span>AI-Portals (471 3D-Welten + 2D-Modus)</span>
                      <span className="mod-link-tag">BROWSER 3D ↗</span>
                    </a>
                  </li>
                  <li>
                    <a href="#code" className="mod-link-row">
                      <span>5D Triad Forge, Multie CLI &amp; weitere Repos</span>
                      <span className="mod-link-tag">GITHUB ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href="/ai-studio" className="btn-outline">
                  <span>AI-Studio starten</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("ai-code")}
                >
                  Nur AI &amp; Code filtern
                </button>
              </div>
            </article>

            {/* [02] BROWSER-TOOLS & APPS */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    02 · BROWSER-TOOLS &amp; APPS
                  </span>
                  <span className="mod-status">0 € · {liveAppsCount}× Google Play</span>
                </div>
                <h2 className="mod-heading">Finanz-Rechner &amp; Android-Apps</h2>
                <p className="mod-desc">
                  Lokale Browser-Rechner gegen stille Fixkosten und teure Kreditzinsen — plus
                  werbefreie Offline-Apps ohne Benutzerkonto.
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href="/abo-tilger" className="mod-link-row">
                      <span>Abo-Tilger: Jährliche Fixkosten-Lecks finden</span>
                      <span className="mod-link-tag">RECHNER →</span>
                    </a>
                  </li>
                  <li>
                    <a href="/offensiv-tilger" className="mod-link-row">
                      <span>Offensiv-Tilger: Schneeball vs. Zins-Lawine</span>
                      <span className="mod-link-tag">SIMULATION →</span>
                    </a>
                  </li>
                  <li>
                    <a href="#android-apps" className="mod-link-row">
                      <span>Wonder Engine &amp; AetherGlas bei Google Play</span>
                      <span className="mod-link-tag">ANDROID ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href="/abo-tilger" className="btn-outline">
                  <span>Zum Abo-Tilger</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("tools")}
                >
                  Nur Tools &amp; Apps filtern
                </button>
              </div>
            </article>

            {/* [03] SOUND & VST3 */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    03 · SOUND &amp; VST3
                  </span>
                  <span className="mod-status">170 BPM · 12&quot; VINYL</span>
                </div>
                <h2 className="mod-heading">170 BPM Acid-Tekno &amp; SHIFT23</h2>
                <p className="mod-desc">
                  Tracks aus dem neuen Vinyl-Album <em>OMEGA // ALPHA</em> direkt im Browser vorhören,
                  dazu meine eigenen VST3-Plugins SHIFT23 &amp; SHIFT23 FX.
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href="#sound-lab" className="mod-link-row">
                      <span>NOBIS23 — OMEGA // ALPHA (4 Tracks · 12&quot;-Vinyl)</span>
                      <span className="mod-link-tag">WEB-PLAYER ↓</span>
                    </a>
                  </li>
                  <li>
                    <a href="/plugins" className="mod-link-row">
                      <span>SHIFT23 &amp; SHIFT23 FX Synthesizer (108 Presets)</span>
                      <span className="mod-link-tag">VST3 →</span>
                    </a>
                  </li>
                  <li>
                    <a href="#digital-vault" className="mod-link-row">
                      <span>Ableton Live 12 Racks &amp; 303-Hörproben</span>
                      <span className="mod-link-tag">STUDIO ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href="#sound-lab" className="btn-outline">
                  <span>Sound-Lab öffnen</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("sound")}
                >
                  Nur Sound &amp; VST3 filtern
                </button>
              </div>
            </article>

            {/* [04] BÜCHER & ARCHIV */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    04 · BÜCHER &amp; ARCHIV
                  </span>
                  <span className="mod-status">15 PDFs · 4 Bundles</span>
                </div>
                <h2 className="mod-heading">15 Kitchen-Bücher &amp; Feldlabor</h2>
                <p className="mod-desc">
                  Kompakte deutschsprachige PDF-Rezeptbücher &amp; Spar-Bundles für Mix, Mastering,
                  Ableton &amp; KI-Workflows sowie 6 Anomalien-Dossiers mit Hörlabor.
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href="/kitchen-buecher" className="mod-link-row">
                      <span>Alle 15 Kitchen-Bücher &amp; 4 Spar-Bundles</span>
                      <span className="mod-link-tag">BIS −59 % →</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={GUMROAD_SUBSCRIBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mod-link-row"
                    >
                      <span>Werkstatt-Updates &amp; neue Releases per E-Mail</span>
                      <span className="mod-link-tag">SUBSCRIBE ↗</span>
                    </a>
                  </li>
                  <li>
                    <a href="/anomalien" className="mod-link-row">
                      <span>Feldlabor Anomalien (6 Akten + WebAudio)</span>
                      <span className="mod-link-tag">DOSSIERS →</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href="/kitchen-buecher" className="btn-outline">
                  <span>Bücher &amp; Bundles</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("books")}
                >
                  Nur Bücher &amp; Archiv filtern
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================================================
       * SEKTOR 01: AI & OPEN-SOURCE CODE
       * ======================================================================== */}
      <div style={{ display: showAiCode ? undefined : "none" }}>
        <GitHubReposSection />

        <section id="b2b-ai" className="w-section">
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">
                  <Compass size={13} />
                  <span>
                    {SHOWCASE_MODE
                      ? "01B · Experimente & KI-Werkbank"
                      : "01B · Automation & KI-Systeme"}
                  </span>
                </div>
                <h2 className="w-section-title">
                  {SHOWCASE_MODE
                    ? "HOLON, KYBALION & KI-Werkbank"
                    : "Autonome Workflows & KI-Systeme"}
                </h2>
                <p className="w-section-sub">
                  {SHOWCASE_MODE
                    ? "Interaktive Lern- und Klang-Experimente im Browser sowie Praxis-Notizen aus meiner Arbeit mit lokalen KI-Agenten."
                    : "Deterministische Daten-Pipelines, Prompt-Cache-gehärtete KI-Agenten und saubere API-Brücken."}
                </p>
              </div>
              <span className="badge-chip">
                <Layers size={12} />{" "}
                {SHOWCASE_MODE ? "Im Browser · 0 Tracking" : "Festpreis-Stufen"}
              </span>
            </div>

            {b2bSectionSlot ?? (SHOWCASE_MODE ? <AiLabsShowcaseGrid /> : <MicroFlowOfferCard />)}
          </div>
        </section>
      </div>

      {/* ========================================================================
       * SEKTOR 02: BROWSER-TOOLS & ANDROID-APPS
       * ======================================================================== */}
      <div style={{ display: showTools ? undefined : "none" }}>
        <section id="fintech" className="w-section">
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">02 · Kostenlose Browser-Rechner &amp; Android-Apps</div>
                <h2 className="w-section-title">Fixkosten senken &amp; Tilgung planen</h2>
                <p className="w-section-sub">
                  Zwei lokale Rechner ohne Anmeldung: Im Abo-Tilger deckst du jährliche Fixkosten
                  auf, im Offensiv-Tilger vergleichst du Schneeball- und Zins-Lawinen-Tilgung.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/abo-tilger" className="btn-acid">
                  <span>Abo-Tilger öffnen</span>
                  <ArrowRight size={14} />
                </a>
                <a href="/offensiv-tilger" className="btn-outline">
                  <span>Offensiv-Tilger →</span>
                </a>
              </div>
            </div>

            <div className="grid-2">
              <div className="w-card featured">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge-chip acid">02A · Abo-Tilger</span>
                  <ShieldCheck size={17} color="var(--acid)" />
                </div>
                <h3 className="font-display" style={{ fontSize: "1.35rem" }}>
                  Abo-Tilger: Was kosten laufende Verträge auf 5 Jahre?
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.91rem" }}>
                  Wähle Streaming, Mobilfunk, SaaS-Abos und Strom/Internet. Der Rechner summiert das
                  Einsparpotenzial pro Monat, Jahr und über 5 Jahre.
                </p>
                <ul className="check-list">
                  <li><span className="check-bullet">+</span><span>Monats-, Jahres- und 5-Jahres-Hochrechnung in Echtzeit</span></li>
                  <li><span className="check-bullet">+</span><span>100 % lokal im Browser ohne Konto oder Tracking</span></li>
                  <li><span className="check-bullet">+</span><span>1-Klick-Übergabe des Sparbetrags in den Offensiv-Tilger</span></li>
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a href="/abo-tilger" className="btn-outline">
                    <span>Abo-Leck berechnen</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>

              <div className="w-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge-chip">02B · Offensiv-Tilger</span>
                  <Zap size={17} color="var(--muted)" />
                </div>
                <h3 className="font-display" style={{ fontSize: "1.35rem" }}>
                  Offensiv-Tilger: Schneeball vs. Zins-Lawine
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.91rem" }}>
                  Zuerst den kleinsten Kredit tilgen oder den höchsten Zinssatz? Vergleiche beide
                  Strategien live als Restschuld-Kurve inklusive Sondertilgung.
                </p>
                <ul className="check-list">
                  <li><span className="check-bullet">+</span><span>Restschuld, gesparte Zinsen und Monate als Vergleichskurve</span></li>
                  <li><span className="check-bullet">+</span><span>Übernimmt optional direkt die Ersparnis aus dem Abo-Tilger</span></li>
                  <li><span className="check-bullet">+</span><span>Beliebige Kredite, Zinssätze und Zusatzraten kombinierbar</span></li>
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a href="/offensiv-tilger" className="btn-outline">
                    <span>Tilgungs-Simulation öffnen</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="w-card" style={{ marginTop: 18, padding: "18px 22px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                <div style={{ maxWidth: 720 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span className="badge-chip">Offline-PWA</span>
                    <span className="font-display" style={{ fontSize: "1.05rem" }}>
                      Personal Cashflow Engine &amp; Financial Freedom Cockpit
                    </span>
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginTop: 6 }}>
                    Für die laufende Monatsplanung steht meine quelloffene{" "}
                    <a
                      href="https://paul1064.github.io/pce-neon/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--text)", textDecoration: "underline" }}
                    >
                      Personal Cashflow Engine
                    </a>{" "}
                    bereit; das kombinierte Cockpit folgt auf eigener Subdomain.
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <a
                    href="https://paul1064.github.io/pce-neon/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <span>Cashflow-PWA</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <LabLink soonLabel="Cockpit · bald" href={FINANCIAL_FREEDOM_URL} className="btn-ghost">
                    Cockpit
                  </LabLink>
                </div>
              </div>
            </div>

            <PlayStoreAppsSection />
          </div>
        </section>
      </div>

      {/* ========================================================================
       * SEKTOR 03: 170 BPM SOUND & VST3
       * ======================================================================== */}
      <div style={{ display: showSound ? undefined : "none" }}>
        <section id="sound-lab" className="w-section">
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">03 · 170 BPM Acid-Tekno, Vinyl &amp; Ableton-Racks</div>
                <h2 className="w-section-title">Sound-Lab &amp; SHIFT23 Synthesizer</h2>
                <p className="w-section-sub">
                  Produktionen von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser
                  vorhören — samt Live-303-Synthesizer, VST3-Plugins und Studio-Blueprints.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/plugins" className="btn-outline">
                  <span>SHIFT23 &amp; SHIFT23 FX (VST3) →</span>
                </a>
                {(GUMROAD_LIVE || !SHOWCASE_MODE) && (
                  <a href="/kitchen-buecher" className="btn-ghost">
                    <span>15 Kitchen-Bücher &amp; Bundles →</span>
                  </a>
                )}
              </div>
            </div>

            <div id="digital-vault">
              <SoundAbletonLab vaultSlot={digitalVaultSlot ?? <DigitalVaultGrid />} />
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================================
       * SEKTOR 04: KITCHEN-BÜCHER, ANOMALIEN & ARTWORKS
       * ======================================================================== */}
      <div style={{ display: showBooks ? undefined : "none" }}>
        <section id="visual-lab" className="w-section">
          <div id="archiv" />
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">
                  <BookOpen size={13} />
                  <span>04 · Praxis-Bücher, Bundles, Feldlabor &amp; Visuals</span>
                </div>
                <h2 className="w-section-title">15 Kitchen-Bücher, 4 Bundles &amp; Anomalien</h2>
                <p className="w-section-sub">
                  Kompakte PDF-Rezeptbücher &amp; Spar-Pakete auf Deutsch für Studio &amp; KI-Alltag,
                  sechs interaktive Anomalien-Dossiers mit WebAudio-Hörlabor und Vektor-Studien.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/kitchen-buecher" className="btn-acid">
                  <span>15 Bücher &amp; 4 Bundles ansehen →</span>
                </a>
                <a
                  href={GUMROAD_SUBSCRIBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>Updates abonnieren ↗</span>
                </a>
                <a href="/anomalien" className="btn-ghost">
                  <span>Anomalien (6 Akten) →</span>
                </a>
              </div>
            </div>

            {/* Kompakte Buch- & Bundle-Übersicht direkt in Sektor 04 */}
            <div className="w-card featured" style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <span className="badge-chip acid">PDF-Reihe · 4 Spar-Bundles · Kein Abo</span>
                  <h3 className="font-display" style={{ fontSize: "1.3rem", marginTop: 8 }}>
                    15 Kitchen-Rezeptbücher &amp; 4 Spar-Pakete (bis zu 59 % günstiger)
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 4, maxWidth: 680 }}>
                    Mix, Mastering, Ableton Live, Synthesizer, Python, Terminal und KI-Agenten — 1
                    Seite pro Rezept, direkt im Studio oder Terminal umsetzbar.
                  </p>
                </div>
                <a href="/kitchen-buecher" className="btn-outline">
                  <span>Alle Bundles &amp; Leseprobe →</span>
                </a>
              </div>

              {GUMROAD_LIVE && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10, marginTop: 6 }}>
                  {KITCHEN_BOOK_BUNDLES.map((bundle) => (
                    <a
                      key={bundle.id}
                      href={bundle.gumroadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 8,
                        padding: "13px 14px",
                        background: bundle.featured ? "rgba(204, 255, 0, 0.05)" : "rgba(255, 255, 255, 0.025)",
                        border: bundle.featured ? "1px solid rgba(204, 255, 0, 0.35)" : "1px solid var(--line)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--acid)" }}>
                          {bundle.booksCountLabel} · {bundle.savingsBadge}
                        </span>
                        <ArrowUpRight size={13} color="var(--muted)" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{bundle.title}</div>
                        <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 2 }}>
                          {bundle.subtitle}
                        </div>
                      </div>
                      <div className="font-mono" style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}>
                        <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--acid)" }}>
                          {bundle.price}
                        </span>
                        <span style={{ fontSize: "0.68rem", color: "var(--dim)", textDecoration: "line-through" }}>
                          {bundle.listValue}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10, marginTop: 6 }}>
                {FEATURED_KITCHEN_BOOKS.map((book) => (
                  <a
                    key={book.id}
                    href="/kitchen-buecher"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                      padding: "11px 13px",
                      background: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid var(--line)",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.86rem" }}>{book.title}</div>
                      <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)", marginTop: 2 }}>
                        {book.badge}
                      </div>
                    </div>
                    <span className="font-mono" style={{ fontSize: "0.75rem", color: "var(--acid)", whiteSpace: "nowrap" }}>
                      {book.price}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <VisualLabGallery />
          </div>
        </section>
      </div>
    </WerkstattLayout>
  );
};
