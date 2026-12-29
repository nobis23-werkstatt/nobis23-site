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
import { WerkstattLayout, type SectorNavId } from "../components/WerkstattLayout";
import { StartupFameBadge } from "../components/StartupFameBadge";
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
import { AI_PORTALS_FEATURE, GITHUB_PROFILE_PAUL_URL, GITHUB_REPOS } from "../config/repos.config";
import { PLAY_STORE_APPS, PLAY_STORE_DEVELOPER_URL } from "../config/apps.config";
import {
  GUMROAD_LIVE,
  GUMROAD_SUBSCRIBE_URL,
  SHOWCASE_MODE,
  buildMonetizedUrl,
  getFeaturedKitchenBooks,
  getKitchenBookBundles,
} from "../config/monetization.config";
import { localizePath, useLocale } from "../i18n/locale";
import { HOME_FAQS, HOME_FAQS_EN } from "../seo/meta";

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
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);

  const [activeSector, setActiveSector] = useState<SectorFilter>("all");
  const liveAppsCount = PLAY_STORE_APPS.filter((a) => a.live).length;
  const bundles = getKitchenBookBundles(locale);
  const featuredBooks = getFeaturedKitchenBooks(locale);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mapHashToSector = (raw: string): SectorNavId | null => {
      if (raw === "code" || raw === "github" || raw === "b2b-ai" || raw === "architektur-log")
        return "ai-code";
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
      {/* STUDIO HERO & 4-SECTOR COMMAND HUB */}
      <section className="hub-viewport" aria-labelledby="hub-main-heading">
        <div className="w-wrap">
          <div className="hub-header">
            <div className="hero-entrance">
              <div
                className="kicker-line"
                style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <LottiePulseBadge size={18} />
                <span>
                  {isEn
                    ? "00 // NOBIS23 Studio · No-Subscription Indie Software · Tyrol, Austria"
                    : "00 // NOBIS23 Werkstatt · Abo-freie Indie-Software · Tirol"}
                </span>
              </div>
              <h1 id="hub-main-heading" className="hub-title">
                {isEn ? (
                  <>
                    No-Subscription <span className="accent-acid">Indie Software</span> &amp; Tools
                    with Zero Tracking.
                  </>
                ) : (
                  <>
                    Abo-freie <span className="accent-acid">Indie-Software</span> &amp; Werkzeuge
                    ohne Tracking.
                  </>
                )}
              </h1>
              <p className="hub-lead">
                {isEn
                  ? "One independent studio, four local-first workbenches: free AI & browser tools (llms.txt, calculators, 471 3D worlds), native Windows x64 VST3 audio plugins (zero iLok), and 15 practice books — start free, one-time payment from 9 €, never a subscription."
                  : "Eine unabhängige Werkstatt, vier lokale Werkbänke: kostenlose AI- & Browser-Tools (llms.txt, Rechner, 471 3D-Welten), native Windows-VST3-Plugins (ohne iLok) und 15 Praxis-Bücher — gratis startbar, Einmalzahlung ab 9 € statt Abo."}
              </p>
              <p
                className="font-mono"
                style={{
                  fontSize: "0.78rem",
                  color: "var(--muted)",
                  margin: "10px 0 0",
                  lineHeight: 1.55,
                  maxWidth: 640,
                }}
              >
                {isEn ? (
                  <>
                    <strong style={{ color: "var(--text)" }}>Built for:</strong> Devs using AI
                    coding agents · 160–175 BPM producers (Windows x64 VST3 &amp; Ableton) ·
                    Households cutting fixed costs · B2B teams (from 490 €).
                  </>
                ) : (
                  <>
                    <strong style={{ color: "var(--text)" }}>Für wen?</strong> Entwickler mit
                    Coding-Agenten · 160–175-BPM-Producer (Windows x64 VST3 &amp; Ableton) ·
                    Privathaushalte gegen Fixkosten · B2B-Teams (ab 490 €).
                  </>
                )}
              </p>
              <div className="hub-cta">
                {GUMROAD_LIVE && !SHOWCASE_MODE ? (
                  <>
                    <a href={lp("/ai-studio")} className="btn-acid">
                      <Sparkles size={15} />
                      <span>{isEn ? "Open AI-Studio free" : "AI-Studio gratis öffnen"}</span>
                      <ArrowRight size={14} />
                    </a>
                    <a href="#shop-highlights" className="btn-outline">
                      <ShoppingBag size={14} />
                      <span>
                        {isEn ? "Direct downloads (from 9 €)" : "Direkt-Downloads (ab 9 €)"}
                      </span>
                    </a>
                    <a href={isEn ? "/en/pricing" : "/preise"} className="btn-ghost">
                      <span>{isEn ? "Pricing →" : "Preise ansehen →"}</span>
                    </a>
                  </>
                ) : (
                  <>
                    <a href={lp("/ai-studio")} className="btn-acid">
                      <Sparkles size={15} />
                      <span>
                        {isEn
                          ? "Open AI-Studio (llms.txt & Agents)"
                          : "AI-Studio öffnen (llms.txt & Agents)"}
                      </span>
                      <ArrowRight size={14} />
                    </a>
                    <a
                      href={AI_PORTALS_FEATURE.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>
                        {isEn
                          ? "Play AI-Portals 3D (471 Worlds)"
                          : "AI-Portals 3D spielen (471 Welten)"}
                      </span>
                      <ArrowUpRight size={14} />
                    </a>
                  </>
                )}
              </div>

              {/* Verifiable Shipped Proof Strip */}
              <div
                className="proof-strip"
                role="region"
                aria-label={isEn ? "Verifiable shipped proof" : "Belegbare Referenzen"}
              >
                <a
                  href={GITHUB_PROFILE_PAUL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-pill"
                >
                  <strong>29</strong>
                  <span>{isEn ? "GitHub Repos ↗" : "GitHub-Repos ↗"}</span>
                </a>
                <a
                  href={PLAY_STORE_DEVELOPER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-pill"
                >
                  <strong>{liveAppsCount}</strong>
                  <span>{isEn ? "Google Play Apps ↗" : "Google-Play-Apps ↗"}</span>
                </a>
                <a
                  href="https://soundcloud.com/nobis23/wir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-pill"
                >
                  <strong>{isEn ? "20.4k+" : "20.4k+"}</strong>
                  <span>SoundCloud ↗</span>
                </a>
                <a href={isEn ? "/en/pricing" : "/preise"} className="proof-pill proof-pill-acid">
                  <strong>0 €</strong>
                  <span>{isEn ? "Subs · from 9 € →" : "Abo · ab 9 € →"}</span>
                </a>
              </div>
              <StartupFameBadge className="startup-fame-badge-hero" />
            </div>

            {/* Right: Teenage-Engineering-inspired clickable sector index */}
            <LumeDepthStage>
              <div
                className="studio-index-card"
                role="navigation"
                aria-label={isEn ? "Sector quick jump" : "Sektoren-Direktwahl"}
              >
                <div className="studio-index-head">
                  <span>{isEn ? "Studio Index" : "Werkstatt-Index"}</span>
                  <span>{isEn ? "4 Sectors · 0 Tracking" : "4 Sektoren · 0 Tracking"}</span>
                </div>
                <button
                  type="button"
                  className={`studio-index-row ${activeSector === "ai-code" ? "active" : ""}`}
                  onClick={() => selectSector("ai-code")}
                >
                  <span className="studio-index-num">01</span>
                  <span className="studio-index-title">AI &amp; Open-Source Code</span>
                  <span className="studio-index-meta">
                    AI-Studio · {GITHUB_REPOS.length + 1} Repos
                  </span>
                </button>
                <button
                  type="button"
                  className={`studio-index-row ${activeSector === "tools" ? "active" : ""}`}
                  onClick={() => selectSector("tools")}
                >
                  <span className="studio-index-num">02</span>
                  <span className="studio-index-title">
                    {isEn ? "Browser Calculators & Apps" : "Browser-Rechner & Apps"}
                  </span>
                  <span className="studio-index-meta">
                    {isEn ? `2 Tools · ${liveAppsCount}× Play` : `2 Rechner · ${liveAppsCount}× Play`}
                  </span>
                </button>
                <button
                  type="button"
                  className={`studio-index-row ${activeSector === "sound" ? "active" : ""}`}
                  onClick={() => selectSector("sound")}
                >
                  <span className="studio-index-num">03</span>
                  <span className="studio-index-title">170 BPM Sound &amp; VST3</span>
                  <span className="studio-index-meta">DSP Suite · SHIFT23</span>
                </button>
                <button
                  type="button"
                  className={`studio-index-row ${activeSector === "books" ? "active" : ""}`}
                  onClick={() => selectSector("books")}
                >
                  <span className="studio-index-num">04</span>
                  <span className="studio-index-title">
                    {isEn ? "Kitchen Books & Archive" : "Kitchen-Bücher & Archiv"}
                  </span>
                  <span className="studio-index-meta">15 PDFs · 4 Bundles</span>
                </button>
                <div className="studio-index-foot">
                  {isEn
                    ? "Local-First · No Account · No iLok · No Subscription"
                    : "Lokal · Kein Konto · Kein iLok · Kein Abo"}
                </div>
              </div>
            </LumeDepthStage>
          </div>

          {/* ABOVE-THE-FOLD SHOP HIGHLIGHTS (1-CLICK TO GUMROAD CHECKOUT) */}
          {GUMROAD_LIVE && !SHOWCASE_MODE && (
            <div
              id="shop-highlights"
              className="shop-strip"
              role="region"
              aria-label={
                isEn ? "Instant downloads & studio tools" : "Direkt erhältliche Downloads & Tools"
              }
            >
              <div className="shop-strip-head">
                <div className="kicker-line">
                  <ShoppingBag size={13} />
                  <span>
                    {isEn
                      ? "Instant Download · One-time payment, no subscription · via Gumroad"
                      : "Sofort-Download · Einmalzahlung, kein Abo · direkt über Gumroad"}
                  </span>
                </div>
                <a href={isEn ? "/en/kitchen-buecher" : "/shop"} className="font-mono shop-strip-all-link">
                  {isEn
                    ? "All books & bundles →"
                    : "Alle Produkte im Shop ansehen →"}
                </a>
              </div>
              <p
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--dim)",
                  margin: "0 0 8px",
                  lineHeight: 1.5,
                }}
              >
                {isEn
                  ? "System note: VST3 plugins are Windows x64 only (no macOS/Linux, zero iLok). Try browser tools free first — checkout & buyer protection via Gumroad."
                  : "System-Hinweis: VST3-Plugins laufen nur auf Windows x64 (kein macOS/Linux, kein iLok). Browser-Tools erst gratis testen — Kaufabwicklung & Käuferschutz via Gumroad."}
              </p>
              <p
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--muted)",
                  margin: "0 0 12px",
                  lineHeight: 1.5,
                }}
              >
                {isEn ? (
                  <>
                    <strong>Paul Feichtinger</strong> · 6130 Schwaz, Tyrol ·{" "}
                    <a href="mailto:mintpaul93@gmail.com" style={{ color: "var(--acid)" }}>
                      mintpaul93@gmail.com
                    </a>{" "}
                    ·{" "}
                    <a href="/en/about" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      About
                    </a>{" "}
                    ·{" "}
                    <a href="/en/faq" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      FAQ
                    </a>{" "}
                    ·{" "}
                    <a href="/en/impressum" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      Imprint
                    </a>{" "}
                    ·{" "}
                    <a href="/en/datenschutz" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      Privacy
                    </a>
                  </>
                ) : (
                  <>
                    <strong>Paul Feichtinger</strong> · 6130 Schwaz, Tirol ·{" "}
                    <a href="mailto:mintpaul93@gmail.com" style={{ color: "var(--acid)" }}>
                      mintpaul93@gmail.com
                    </a>{" "}
                    ·{" "}
                    <a href="/ueber" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      Über NOBIS23
                    </a>{" "}
                    ·{" "}
                    <a href="/faq" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      FAQ
                    </a>{" "}
                    ·{" "}
                    <a href="/impressum" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      Impressum
                    </a>{" "}
                    ·{" "}
                    <a href="/datenschutz" style={{ color: "var(--text)", textDecoration: "underline" }}>
                      Datenschutz
                    </a>
                  </>
                )}
              </p>

              <div className="shop-strip-grid">
                <article className="shop-mini-card featured">
                  <div className="shop-mini-top">
                    <span className="badge-chip acid">
                      {isEn ? "Web Suite · Browser" : "Einstieg · Browser"}
                    </span>
                    <span className="shop-mini-price">{isEn ? "from 9 €" : "ab 9 €"}</span>
                  </div>
                  <h2 className="shop-mini-title">Singularity Trinity Studio</h2>
                  <p className="shop-mini-desc">
                    {isEn
                      ? "6-track Ableton MIDI ZIP, Suno prompt & 16:9 live visualizer. Try free right in your browser, unlock Lifetime once."
                      : "6-Track Ableton MIDI-ZIP, Suno-Prompt & 16:9 Live-Visualizer. Erst gratis im Browser testen, dann Lifetime freischalten."}
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl("https://nobis23.gumroad.com/l/trinity-studio", {
                        campaign: "hero_shop_strip",
                        content: "trinity-studio",
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>Lifetime (9 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href={lp("/trinity-studio")} className="btn-ghost">
                      {isEn ? "Try free →" : "Gratis testen →"}
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip cyan">6× VST3 · Win</span>
                    <span className="shop-mini-price">29 € / 249 €</span>
                  </div>
                  <h2 className="shop-mini-title">
                    {isEn ? "SHIFT23 & NOBIS23 DSP Suite" : "SHIFT23 & NOBIS23 DSP Suite"}
                  </h2>
                  <p className="shop-mini-desc">
                    {isEn
                      ? "SHIFT23 Synth + FX Bundle (29 €, 108 presets) & the 4-plugin NOBIS23 DSP Suite (GRAVITY, VORTEX, FRACTURE, MONOLITH · 249 €). Zero iLok."
                      : "SHIFT23 Synth + FX Bundle (29 €, 108 Presets) & die 4-Plugin NOBIS23 DSP Suite (GRAVITY, VORTEX, FRACTURE, MONOLITH · 249 €). Kein iLok."}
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
                      <span>{isEn ? "SHIFT23 (29 €)" : "SHIFT23 (29 €)"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href={lp("/plugins")} className="btn-ghost">
                      {isEn ? "DSP Suite & 21 demos →" : "DSP Suite & 21 Demos →"}
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip acid">
                      {isEn ? "15 PDFs · −59%" : "15 PDFs · −59 %"}
                    </span>
                    <span className="shop-mini-price">
                      {isEn ? "9 € / 99 €" : "9 € / 99 €"}
                    </span>
                  </div>
                  <h2 className="shop-mini-title">
                    {isEn ? "Kitchen Books & Vault" : "Kitchen-Bücher & Vault"}
                  </h2>
                  <p className="shop-mini-desc">
                    {isEn
                      ? "1 page per recipe for Mix, Mastering, Ableton & AI (German PDF editions). Singles from 9 € or all 15 in the Complete Vault (99 €)."
                      : "1 Seite pro Rezept für Mix, Mastering, Ableton & KI. Einstieg ab 9 € oder alle 15 PDFs im Complete Vault (99 €)."}
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl(
                        "https://nobis23.gumroad.com/l/complete-kitchen-vault",
                        {
                          campaign: "hero_shop_strip",
                          content: "complete-kitchen-vault",
                        }
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>Vault (99 €)</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href={lp("/kitchen-buecher")} className="btn-ghost">
                      {isEn ? "Free sample →" : "Leseprobe →"}
                    </a>
                  </div>
                </article>

                <article className="shop-mini-card">
                  <div className="shop-mini-top">
                    <span className="badge-chip">{isEn ? "AI Agents · Dev" : "KI-Agenten · Dev"}</span>
                    <span className="shop-mini-price">39 €</span>
                  </div>
                  <h2 className="shop-mini-title">Modular Agent Blueprint</h2>
                  <p className="shop-mini-desc">
                    {isEn
                      ? "Prompt-cache hygiene rules, 10 verified SKILL.md modules & quality gates for Claude Code, Cursor & Antigravity."
                      : "Prompt-Cache-Regeln, 10 geprüfte SKILL.md-Vorlagen & Qualitäts-Gates für Claude Code, Cursor & Antigravity."}
                  </p>
                  <div className="shop-mini-actions">
                    <a
                      href={buildMonetizedUrl(
                        "https://nobis23.gumroad.com/l/nobis23-modular-agent-blueprint",
                        {
                          campaign: "hero_shop_strip",
                          content: "modular-agent-blueprint",
                        }
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <span>{isEn ? "Get Blueprint (39 €)" : "Sichern (39 €)"}</span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a href={lp("/kodex")} className="btn-ghost">
                      {isEn ? "Read Codex →" : "Kodex lesen →"}
                    </a>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* INTERACTIVE 4-SECTOR FILTER BAR */}
          <div
            className="sector-switcher-bar"
            role="region"
            aria-label={isEn ? "Filter view by sector" : "Ansicht nach Bereich filtern"}
          >
            <div
              className="sector-tabs"
              role="tablist"
              aria-label={isEn ? "Studio sectors" : "Werkstatt-Sektoren"}
            >
              {(
                [
                  ["all", "00", isEn ? "All Highlights" : "Alle Highlights"],
                  ["ai-code", "01", "AI & Code"],
                  ["tools", "02", isEn ? "Browser Tools & Apps" : "Browser-Tools & Apps"],
                  ["sound", "03", "Sound & VST3"],
                  ["books", "04", isEn ? "Books & Archive" : "Bücher & Archiv"],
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
            <span
              className="font-mono"
              style={{ fontSize: "0.7rem", color: "var(--dim)", paddingRight: 6 }}
            >
              {activeSector === "all"
                ? isEn
                  ? "Overview of all 4 sectors"
                  : "Übersicht aller 4 Bereiche"
                : isEn
                  ? "Focused sector view · click 00 to show everything"
                  : "Fokus-Ansicht aktiv · Klick auf 00 zeigt wieder alles"}
            </span>
          </div>

          {/* 4 CALM BENTO CARDS */}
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
                  <span className="mod-status">
                    {isEn
                      ? `${GITHUB_REPOS.length + 1} Open-Source Projects`
                      : `${GITHUB_REPOS.length + 1} Open-Source-Projekte`}
                  </span>
                </div>
                <h2 className="mod-heading">AI-Studio, AI-Portals &amp; GitHub</h2>
                <p className="mod-desc">
                  {isEn ? (
                    <>
                      Generator for <code>llms.txt</code> &amp; <code>AGENTS.md</code> instead of
                      writing configs by hand — plus 471 browser 3D worlds and open-source agent
                      tools.
                    </>
                  ) : (
                    <>
                      Generator für <code>llms.txt</code> &amp; <code>AGENTS.md</code> statt
                      Dateien von Hand zu pflegen — plus 471 Browser-3D-Welten und quelloffene
                      Agenten-Tools.
                    </>
                  )}
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href={lp("/ai-studio")} className="mod-link-row">
                      <span>AI-Visibility &amp; Agent-Stack Studio</span>
                      <span className="mod-link-tag">
                        {isEn ? "NEW · ZIP GENERATOR →" : "NEU · ZIP-GENERATOR →"}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={AI_PORTALS_FEATURE.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mod-link-row"
                    >
                      <span>
                        {isEn
                          ? "AI-Portals (471 3D Worlds + 2D Mode)"
                          : "AI-Portals (471 3D-Welten + 2D-Modus)"}
                      </span>
                      <span className="mod-link-tag">BROWSER 3D ↗</span>
                    </a>
                  </li>
                  <li>
                    <a href="#code" className="mod-link-row">
                      <span>
                        {isEn
                          ? "5D Triad Forge, Multie CLI & more repos"
                          : "5D Triad Forge, Multie CLI & weitere Repos"}
                      </span>
                      <span className="mod-link-tag">GITHUB ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href={lp("/ai-studio")} className="btn-outline">
                  <span>{isEn ? "Launch AI-Studio" : "AI-Studio starten"}</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("ai-code")}
                >
                  {isEn ? "Filter AI & Code" : "Nur AI & Code filtern"}
                </button>
              </div>
            </article>

            {/* [02] BROWSER TOOLS & APPS */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    {isEn ? "02 · BROWSER TOOLS & APPS" : "02 · BROWSER-TOOLS & APPS"}
                  </span>
                  <span className="mod-status">0 € · {liveAppsCount}× Google Play</span>
                </div>
                <h2 className="mod-heading">
                  {isEn ? "Cashflow Calculators & Android Apps" : "Finanz-Rechner & Android-Apps"}
                </h2>
                <p className="mod-desc">
                  {isEn
                    ? "Local browser calculators instead of messy spreadsheets or bank-login apps — spot subscription leaks, simulate debt payoff, plus ad-free offline Android apps."
                    : "Lokale Browser-Rechner statt Excel-Tabellen oder Cloud-Konten mit Bank-Login — Fixkosten-Lecks aufdecken, Tilgung planen plus werbefreie Android-Apps."}
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href={lp("/abo-tilger")} className="mod-link-row">
                      <span>
                        {isEn
                          ? "Subscription Leak Calculator: Annual fixed costs"
                          : "Abo-Tilger: Jährliche Fixkosten-Lecks finden"}
                      </span>
                      <span className="mod-link-tag">{isEn ? "CALCULATOR →" : "RECHNER →"}</span>
                    </a>
                  </li>
                  <li>
                    <a href={lp("/offensiv-tilger")} className="mod-link-row">
                      <span>
                        {isEn
                          ? "Debt Payoff Simulator: Snowball vs. Avalanche"
                          : "Offensiv-Tilger: Schneeball vs. Zins-Lawine"}
                      </span>
                      <span className="mod-link-tag">SIMULATION →</span>
                    </a>
                  </li>
                  <li>
                    <a href="#android-apps" className="mod-link-row">
                      <span>
                        {isEn
                          ? "Wonder Engine & AetherGlas on Google Play"
                          : "Wonder Engine & AetherGlas bei Google Play"}
                      </span>
                      <span className="mod-link-tag">ANDROID ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href={lp("/abo-tilger")} className="btn-outline">
                  <span>{isEn ? "Open Calculator" : "Zum Abo-Tilger"}</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("tools")}
                >
                  {isEn ? "Filter Tools & Apps" : "Nur Tools & Apps filtern"}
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
                  <span className="mod-status">170 BPM · 6× VST3 · 12&quot; VINYL</span>
                </div>
                <h2 className="mod-heading">
                  {isEn
                    ? "170 BPM Tekno, DSP Suite & SHIFT23"
                    : "170 BPM Acid-Tekno, DSP Suite & SHIFT23"}
                </h2>
                <p className="mod-desc">
                  {isEn ? (
                    <>
                      One-time Windows x64 VST3 plugins instead of monthly plugin subscriptions and
                      iLok dongles: <strong>NOBIS23 DSP Suite</strong>, <strong>SHIFT23 + FX</strong>
                      , and 12&quot; vinyl album <em>OMEGA // ALPHA</em>.
                    </>
                  ) : (
                    <>
                      Einmalzahlung für Windows-x64-VST3s statt monatlicher Plugin-Abos und
                      iLok-Dongles: <strong>NOBIS23 DSP Suite</strong>, <strong>SHIFT23 + FX</strong>{" "}
                      und das Vinyl-Album <em>OMEGA // ALPHA</em>.
                    </>
                  )}
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href={lp("/plugins") + "#nobis23-dsp"} className="mod-link-row">
                      <span>NOBIS23 DSP Suite (GRAVITY · VORTEX · FRACTURE · MONOLITH)</span>
                      <span className="mod-link-tag">4× VST3 →</span>
                    </a>
                  </li>
                  <li>
                    <a href={lp("/plugins")} className="mod-link-row">
                      <span>SHIFT23 &amp; SHIFT23 FX Synthesizer (108 Presets)</span>
                      <span className="mod-link-tag">29 € BUNDLE →</span>
                    </a>
                  </li>
                  <li>
                    <a href="#sound-lab" className="mod-link-row">
                      <span>NOBIS23 — OMEGA // ALPHA (4 Tracks · 12&quot; Vinyl)</span>
                      <span className="mod-link-tag">WEB PLAYER ↓</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href={lp("/plugins")} className="btn-outline">
                  <span>{isEn ? "Explore 6 VST3 Plugins" : "Sound & 6 VST3-Plugins"}</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("sound")}
                >
                  {isEn ? "Filter Sound & VST3" : "Nur Sound & VST3 filtern"}
                </button>
              </div>
            </article>

            {/* [04] BOOKS & ARCHIVE */}
            <article className="w-module-card">
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    <span className="mod-index-dot" aria-hidden="true" />
                    {isEn ? "04 · BOOKS & ARCHIVE" : "04 · BÜCHER & ARCHIV"}
                  </span>
                  <span className="mod-status">15 PDFs · 4 Bundles</span>
                </div>
                <h2 className="mod-heading">
                  {isEn ? "15 Kitchen Books & Field Lab" : "15 Kitchen-Bücher & Feldlabor"}
                </h2>
                <p className="mod-desc">
                  {isEn
                    ? "One-page German PDF recipe books instead of 300-page theory or endless YouTube tutorials — for Mix, Mastering, Ableton & AI workflows, plus 6 anomaly dossiers."
                    : "1-Seite-pro-Rezept statt 300-Seiten-Theorie oder endloser YouTube-Suche — 15 kompakte PDF-Praxisbücher & 4 Spar-Bundles plus 6 Anomalien-Dossiers."}
                </p>

                <ul className="mod-link-list">
                  <li>
                    <a href={lp("/kitchen-buecher")} className="mod-link-row">
                      <span>
                        {isEn
                          ? "All 15 Kitchen Books & 4 Value Bundles (DE PDFs)"
                          : "Alle 15 Kitchen-Bücher & 4 Spar-Bundles"}
                      </span>
                      <span className="mod-link-tag">{isEn ? "UP TO −59% →" : "BIS −59 % →"}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={GUMROAD_SUBSCRIBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mod-link-row"
                    >
                      <span>
                        {isEn
                          ? "Studio updates & new releases by email"
                          : "Werkstatt-Updates & neue Releases per E-Mail"}
                      </span>
                      <span className="mod-link-tag">SUBSCRIBE ↗</span>
                    </a>
                  </li>
                  <li>
                    <a href={lp("/anomalien")} className="mod-link-row">
                      <span>
                        {isEn
                          ? "Anomalies Field Lab (6 Dossiers + WebAudio)"
                          : "Feldlabor Anomalien (6 Akten + WebAudio)"}
                      </span>
                      <span className="mod-link-tag">DOSSIERS →</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mod-actions">
                <a href={lp("/kitchen-buecher")} className="btn-outline">
                  <span>{isEn ? "Books & Bundles" : "Bücher & Bundles"}</span>
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActiveSector("books")}
                >
                  {isEn ? "Filter Books & Archive" : "Nur Bücher & Archiv filtern"}
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================================================
       * SECTOR 01: AI & OPEN-SOURCE CODE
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
                      ? isEn
                        ? "01B · Experiments & AI Workbench"
                        : "01B · Experimente & KI-Werkbank"
                      : isEn
                        ? "01B · Automation & AI Systems"
                        : "01B · Automation & KI-Systeme"}
                  </span>
                </div>
                <h2 className="w-section-title">
                  {SHOWCASE_MODE
                    ? isEn
                      ? "HOLON, KYBALION & AI Workbench"
                      : "HOLON, KYBALION & KI-Werkbank"
                    : isEn
                      ? "Autonomous Workflows & AI Agent Systems"
                      : "Autonome Workflows & KI-Systeme"}
                </h2>
                <p className="w-section-sub">
                  {SHOWCASE_MODE
                    ? isEn
                      ? "Interactive learning and audio-visual browser experiments alongside field notes from building with local AI agents."
                      : "Interaktive Lern- und Klang-Experimente im Browser sowie Praxis-Notizen aus meiner Arbeit mit lokalen KI-Agenten."
                    : isEn
                      ? "Deterministic data pipelines, prompt-cache-hardened coding agents, and clean API integrations. Fixed-scope pricing: Workflow Audit 490 € · MicroFlow Setup 1,950 € · Custom Agent System from 4,800 € (excl. VAT)."
                      : "Deterministische Daten-Pipelines, Prompt-Cache-gehärtete KI-Agenten und saubere API-Brücken. Festpreis-Stufen: Workflow-Audit 490 € · MicroFlow Setup 1.950 € · Custom Agent-System ab 4.800 € (zzgl. USt.)."}
                </p>
              </div>
              <span className="badge-chip">
                <Layers size={12} />{" "}
                {SHOWCASE_MODE
                  ? isEn
                    ? "In Browser · 0 Tracking"
                    : "Im Browser · 0 Tracking"
                  : isEn
                    ? "Fixed-Scope Tiers"
                    : "Festpreis-Stufen"}
              </span>
            </div>

            {b2bSectionSlot ?? (SHOWCASE_MODE ? <AiLabsShowcaseGrid /> : <MicroFlowOfferCard />)}
          </div>
        </section>
      </div>

      {/* ========================================================================
       * SECTOR 02: BROWSER TOOLS & ANDROID APPS
       * ======================================================================== */}
      <div style={{ display: showTools ? undefined : "none" }}>
        <section id="fintech" className="w-section">
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">
                  {isEn
                    ? "02 · Free Browser Calculators & Android Apps"
                    : "02 · Kostenlose Browser-Rechner & Android-Apps"}
                </div>
                <h2 className="w-section-title">
                  {isEn
                    ? "Trim Recurring Costs & Plan Debt Payoff"
                    : "Fixkosten senken & Tilgung planen"}
                </h2>
                <p className="w-section-sub">
                  {isEn
                    ? "Two local browser calculators with zero sign-up: spot annual fixed-cost leaks in the Subscription Calculator and compare Snowball vs. Avalanche payoff curves."
                    : "Zwei lokale Rechner ohne Anmeldung: Im Abo-Tilger deckst du jährliche Fixkosten auf, im Offensiv-Tilger vergleichst du Schneeball- und Zins-Lawinen-Tilgung."}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={lp("/abo-tilger")} className="btn-acid">
                  <span>{isEn ? "Open Subscription Calculator" : "Abo-Tilger öffnen"}</span>
                  <ArrowRight size={14} />
                </a>
                <a href={lp("/offensiv-tilger")} className="btn-outline">
                  <span>{isEn ? "Debt Payoff Simulator →" : "Offensiv-Tilger →"}</span>
                </a>
              </div>
            </div>

            <div className="grid-2">
              <div className="w-card featured">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge-chip acid">
                    {isEn ? "02A · Subscription Calculator" : "02A · Abo-Tilger"}
                  </span>
                  <ShieldCheck size={17} color="var(--acid)" />
                </div>
                <h3 className="font-display" style={{ fontSize: "1.35rem" }}>
                  {isEn
                    ? "Subscription Leak Calculator: What do recurring plans cost over 5 years?"
                    : "Abo-Tilger: Was kosten laufende Verträge auf 5 Jahre?"}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.91rem" }}>
                  {isEn
                    ? "Toggle streaming, mobile plans, SaaS tools, power, and internet. See your monthly, annual, and 5-year savings potential in real time."
                    : "Wähle Streaming, Mobilfunk, SaaS-Abos und Strom/Internet. Der Rechner summiert das Einsparpotenzial pro Monat, Jahr und über 5 Jahre."}
                </p>
                <ul className="check-list">
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "Live monthly, annual, and 5-year compounded projection"
                        : "Monats-, Jahres- und 5-Jahres-Hochrechnung in Echtzeit"}
                    </span>
                  </li>
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "100% local in your browser — no account, zero tracking"
                        : "100 % lokal im Browser ohne Konto oder Tracking"}
                    </span>
                  </li>
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "1-click handoff of monthly savings straight into the Debt Simulator"
                        : "1-Klick-Übergabe des Sparbetrags in den Offensiv-Tilger"}
                    </span>
                  </li>
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a href={lp("/abo-tilger")} className="btn-outline">
                    <span>{isEn ? "Calculate subscription leaks" : "Abo-Leck berechnen"}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>

              <div className="w-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="badge-chip">
                    {isEn ? "02B · Debt Payoff Simulator" : "02B · Offensiv-Tilger"}
                  </span>
                  <Zap size={17} color="var(--muted)" />
                </div>
                <h3 className="font-display" style={{ fontSize: "1.35rem" }}>
                  {isEn
                    ? "Debt Payoff Simulator: Snowball vs. Interest Avalanche"
                    : "Offensiv-Tilger: Schneeball vs. Zins-Lawine"}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.91rem" }}>
                  {isEn
                    ? "Pay off the smallest balance first or knock out the highest APR? Compare both strategies live on a remaining-balance curve with extra principal."
                    : "Zuerst den kleinsten Kredit tilgen oder den höchsten Zinssatz? Vergleiche beide Strategien live als Restschuld-Kurve inklusive Sondertilgung."}
                </p>
                <ul className="check-list">
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "Remaining balance, saved interest, and saved months on one live chart"
                        : "Restschuld, gesparte Zinsen und Monate als Vergleichskurve"}
                    </span>
                  </li>
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "Directly imports your monthly savings from the Subscription Calculator"
                        : "Übernimmt optional direkt die Ersparnis aus dem Abo-Tilger"}
                    </span>
                  </li>
                  <li>
                    <span className="check-bullet">+</span>
                    <span>
                      {isEn
                        ? "Customize loan balances, APRs, minimum payments, and extra monthly cash"
                        : "Beliebige Kredite, Zinssätze und Zusatzraten kombinierbar"}
                    </span>
                  </li>
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a href={lp("/offensiv-tilger")} className="btn-outline">
                    <span>{isEn ? "Open payoff simulator" : "Tilgungs-Simulation öffnen"}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <div className="w-card" style={{ marginTop: 18, padding: "18px 22px" }}>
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
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span className="badge-chip">{isEn ? "Offline PWA" : "Offline-PWA"}</span>
                    <span className="font-display" style={{ fontSize: "1.05rem" }}>
                      Personal Cashflow Engine &amp; Financial Freedom Cockpit
                    </span>
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginTop: 6 }}>
                    {isEn ? (
                      <>
                        For ongoing monthly budgeting, my open-source{" "}
                        <a
                          href="https://paul1064.github.io/pce-neon/"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--text)", textDecoration: "underline" }}
                        >
                          Personal Cashflow Engine
                        </a>{" "}
                        is ready in your browser; the combined Cockpit follows on its own subdomain.
                      </>
                    ) : (
                      <>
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
                      </>
                    )}
                  </p>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <a
                    href="https://paul1064.github.io/pce-neon/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <span>{isEn ? "Cashflow PWA" : "Cashflow-PWA"}</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <LabLink
                    soonLabel={isEn ? "Cockpit · soon" : "Cockpit · bald"}
                    href={FINANCIAL_FREEDOM_URL}
                    className="btn-ghost"
                  >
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
       * SECTOR 03: 170 BPM SOUND & VST3
       * ======================================================================== */}
      <div style={{ display: showSound ? undefined : "none" }}>
        <section id="sound-lab" className="w-section w-section-deferred">
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">
                  {isEn
                    ? "03 · 170 BPM Acid Tekno, 12\" Vinyl & 6 Custom VST3 Plugins"
                    : "03 · 170 BPM Acid-Tekno, Vinyl, DSP Suite & Ableton-Racks"}
                </div>
                <h2 className="w-section-title">
                  {isEn
                    ? "Sound-Lab, NOBIS23 DSP Suite & SHIFT23"
                    : "Sound-Lab, NOBIS23 DSP Suite & SHIFT23"}
                </h2>
                <p className="w-section-sub">
                  {isEn
                    ? "Listen to releases by NOBIS23, MentalShift23, and Widerspruch23 right in your browser — paired with a live 303 acid filter, 6 native Windows VST3 plugins, and studio tools."
                    : "Produktionen von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser vorhören — samt Live-303-Synthesizer, 6 eigenen VST3-Plugins und Studio-Blueprints."}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={lp("/dsp")} className="btn-outline">
                  <span>
                    {isEn ? "Hear DSP Suite & free pack →" : "DSP Suite hören & Free-Pack →"}
                  </span>
                </a>
                <a href="/root" className="btn-ghost">
                  <span>{isEn ? "ROOT · New Renaissance 2k27 →" : "ROOT · New Renaissance 2k27 →"}</span>
                </a>
                <a href={lp("/plugins")} className="btn-ghost">
                  <span>
                    {isEn
                      ? "NOBIS23 DSP Suite & SHIFT23 (6 VST3s) →"
                      : "DSP Suite & SHIFT23 (6 VST3s) →"}
                  </span>
                </a>
                {(GUMROAD_LIVE || !SHOWCASE_MODE) && (
                  <a href={lp("/kitchen-buecher")} className="btn-ghost">
                    <span>
                      {isEn ? "15 Kitchen Books & Bundles →" : "15 Kitchen-Bücher & Bundles →"}
                    </span>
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
       * SECTOR 04: KITCHEN BOOKS, ANOMALIES & ARTWORKS
       * ======================================================================== */}
      <div style={{ display: showBooks ? undefined : "none" }}>
        <section id="visual-lab" className="w-section w-section-deferred">
          <div id="archiv" />
          <div className="w-wrap">
            <div className="w-section-head">
              <div>
                <div className="kicker-line">
                  <BookOpen size={13} />
                  <span>
                    {isEn
                      ? "04 · Recipe Books, Bundles, Anomalies Field Lab & Visuals"
                      : "04 · Praxis-Bücher, Bundles, Feldlabor & Visuals"}
                  </span>
                </div>
                <h2 className="w-section-title">
                  {isEn
                    ? "15 Kitchen Books, 4 Bundles & Anomalies Lab"
                    : "15 Kitchen-Bücher, 4 Bundles & Anomalien"}
                </h2>
                <p className="w-section-sub">
                  {isEn
                    ? "Concise German-language PDF recipe books & value bundles for studio production and AI workflows, six anomaly dossiers with a live WebAudio hearing lab, and vector visual studies."
                    : "Kompakte PDF-Rezeptbücher & Spar-Pakete auf Deutsch für Studio & KI-Alltag, sechs interaktive Anomalien-Dossiers mit WebAudio-Hörlabor und Vektor-Studien."}
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={lp("/kitchen-buecher")} className="btn-acid">
                  <span>
                    {isEn ? "Browse 15 Books & 4 Bundles →" : "15 Bücher & 4 Bundles ansehen →"}
                  </span>
                </a>
                <a
                  href={GUMROAD_SUBSCRIBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <span>{isEn ? "Subscribe to updates ↗" : "Updates abonnieren ↗"}</span>
                </a>
                <a href={lp("/anomalien")} className="btn-ghost">
                  <span>{isEn ? "Anomalies (6 Dossiers) →" : "Anomalien (6 Akten) →"}</span>
                </a>
              </div>
            </div>

            {/* Compact Book & Bundle summary in Sector 04 */}
            <div className="w-card featured" style={{ marginBottom: 24 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div>
                  <span className="badge-chip acid">
                    {isEn
                      ? "PDF Series (DE) · 4 Value Bundles · No Subscription"
                      : "PDF-Reihe · 4 Spar-Bundles · Kein Abo"}
                  </span>
                  <h3 className="font-display" style={{ fontSize: "1.3rem", marginTop: 8 }}>
                    {isEn
                      ? "15 Kitchen Recipe Books & 4 Value Bundles (up to 59% off · German PDFs)"
                      : "15 Kitchen-Rezeptbücher & 4 Spar-Pakete (bis zu 59 % günstiger)"}
                  </h3>
                  <p
                    style={{
                      color: "var(--muted)",
                      fontSize: "0.9rem",
                      marginTop: 4,
                      maxWidth: 680,
                    }}
                  >
                    {isEn
                      ? "Mix, Mastering, Ableton Live 12, Synthesizers, Python, Terminal, and AI Agents — one page per recipe, built for immediate studio or CLI action (currently published in German, with an English sample recipe on the books page)."
                      : "Mix, Mastering, Ableton Live, Synthesizer, Python, Terminal und KI-Agenten — 1 Seite pro Rezept, direkt im Studio oder Terminal umsetzbar."}
                  </p>
                </div>
                <a href={lp("/kitchen-buecher")} className="btn-outline">
                  <span>
                    {isEn ? "All Bundles & Free Sample →" : "Alle Bundles & Leseprobe →"}
                  </span>
                </a>
              </div>

              {GUMROAD_LIVE && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                    gap: 10,
                    marginTop: 6,
                  }}
                >
                  {bundles.map((bundle) => (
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
                        background: bundle.featured
                          ? "rgba(204, 255, 0, 0.05)"
                          : "rgba(255, 255, 255, 0.025)",
                        border: bundle.featured
                          ? "1px solid rgba(204, 255, 0, 0.35)"
                          : "1px solid var(--line)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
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
                      <div
                        className="font-mono"
                        style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}
                      >
                        <span style={{ fontSize: "0.86rem", fontWeight: 700, color: "var(--acid)" }}>
                          {bundle.price}
                        </span>
                        <span
                          style={{
                            fontSize: "0.68rem",
                            color: "var(--dim)",
                            textDecoration: "line-through",
                          }}
                        >
                          {bundle.listValue}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 10,
                  marginTop: 6,
                }}
              >
                {featuredBooks.map((book) => (
                  <a
                    key={book.id}
                    href={lp("/kitchen-buecher")}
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
                      <div
                        className="font-mono"
                        style={{ fontSize: "0.66rem", color: "var(--dim)", marginTop: 2 }}
                      >
                        {book.badge}
                      </div>
                    </div>
                    <span
                      className="font-mono"
                      style={{ fontSize: "0.75rem", color: "var(--acid)", whiteSpace: "nowrap" }}
                    >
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

      {/* ========================================================================
       * BUYER QUESTIONS / FAQ, PRICING & IDENTITY (ALWAYS VISIBLE FOR AEO)
       * ======================================================================== */}
      <section id="faq" className="w-section w-section-deferred" aria-labelledby="home-faq-heading">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">
                {isEn
                  ? "05 · Clear Answers, Pricing & Studio Identity"
                  : "05 · Klare Antworten, Preise & Werkstatt-Identität"}
              </div>
              <h2 id="home-faq-heading" className="w-section-title">
                {isEn
                  ? "Frequently Asked Questions about NOBIS23"
                  : "Häufige Fragen zur NOBIS23 Werkstatt"}
              </h2>
              <p className="w-section-sub">
                {isEn
                  ? "Short, factual answers on how NOBIS23 works, who it is built for, what everything costs, and who stands behind it."
                  : "Kurze, direkte Antworten dazu, wie die NOBIS23 Werkstatt funktioniert, für wen sie gedacht ist, was es kostet und wer dahintersteht."}
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={isEn ? "/en/pricing" : "/pricing"} className="btn-acid">
                <span>{isEn ? "Pricing & Free Tier" : "Preise & Gratis-Stufe"}</span>
                <ArrowRight size={14} />
              </a>
              <a href={lp("/faq")} className="btn-outline">
                <span>{isEn ? "Full FAQ & Comparison" : "FAQ & Vergleich"}</span>
                <ArrowRight size={14} />
              </a>
              <a href={isEn ? "/en/about" : "/about"} className="btn-ghost">
                <span>{isEn ? "About Paul Feichtinger" : "Über uns / About"}</span>
              </a>
            </div>
          </div>

          <div className="grid-2">
            {(isEn ? HOME_FAQS_EN : HOME_FAQS).map((item) => (
              <article key={item.question} className="w-card">
                <h3 className="font-display" style={{ fontSize: "1.18rem", lineHeight: 1.3 }}>
                  {item.question}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.65 }}>
                  {item.answer}
                </p>
              </article>
            ))}
          </div>

          <div
            className="w-card"
            style={{
              marginTop: 18,
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px 20px",
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <strong style={{ fontSize: "0.95rem" }}>
                {isEn
                  ? "About NOBIS23 Studio & Contact"
                  : "Über NOBIS23 Werkstatt & Kontakt"}
              </strong>
              <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: 4 }}>
                {isEn ? (
                  <>
                    Run by <strong>Paul Feichtinger</strong> · Schlinglberg 10, 6130 Schwaz, Tyrol,
                    Austria ·{" "}
                    <a href="mailto:mintpaul93@gmail.com" style={{ color: "var(--acid)" }}>
                      mintpaul93@gmail.com
                    </a>{" "}
                    · Public proof: 29 public GitHub repos (6 stars, 1 fork),{" "}
                    {liveAppsCount} live ad-free apps on Google Play, verified{" "}
                    <a
                      href="https://ai.lounge.ai/@nobis23"
                      target="_blank"
                      rel="me noopener noreferrer"
                      style={{ color: "var(--text)", textDecoration: "underline" }}
                    >
                      AI Lounge
                    </a>{" "}
                    &amp;{" "}
                    <a
                      href="https://www.linkedin.com/in/paul-feichtinger/"
                      target="_blank"
                      rel="me noopener noreferrer"
                      style={{ color: "var(--text)", textDecoration: "underline" }}
                    >
                      LinkedIn
                    </a>
                    .
                  </>
                ) : (
                  <>
                    Betrieben von <strong>Paul Feichtinger</strong> · Schlinglberg 10, 6130 Schwaz,
                    Tirol, Österreich ·{" "}
                    <a href="mailto:mintpaul93@gmail.com" style={{ color: "var(--acid)" }}>
                      mintpaul93@gmail.com
                    </a>{" "}
                    · Nachweisbar: 29 öffentliche GitHub-Repos (6 Stars, 1 Fork),{" "}
                    {liveAppsCount} werbefreie Apps bei Google Play, verifiziert auf{" "}
                    <a
                      href="https://ai.lounge.ai/@nobis23"
                      target="_blank"
                      rel="me noopener noreferrer"
                      style={{ color: "var(--text)", textDecoration: "underline" }}
                    >
                      AI Lounge
                    </a>{" "}
                    &amp;{" "}
                    <a
                      href="https://www.linkedin.com/in/paul-feichtinger/"
                      target="_blank"
                      rel="me noopener noreferrer"
                      style={{ color: "var(--text)", textDecoration: "underline" }}
                    >
                      LinkedIn
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: "0.86rem" }}>
              <a href={isEn ? "/en/about" : "/about"} style={{ color: "var(--text)" }}>
                {isEn ? "About" : "Über uns"}
              </a>
              <a href={lp("/impressum")} style={{ color: "var(--text)" }}>
                {isEn ? "Imprint" : "Impressum"}
              </a>
              <a href={lp("/datenschutz")} style={{ color: "var(--text)" }}>
                {isEn ? "Privacy" : "Datenschutz"}
              </a>
            </div>
          </div>
        </div>
      </section>
    </WerkstattLayout>
  );
};
