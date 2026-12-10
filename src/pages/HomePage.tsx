import React, { useState } from "react";
import { LabLink } from "../components/LabLink";
import {
  TrendingDown,
  Cpu,
  Headphones,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
} from "lucide-react";
import { WerkstattLayout } from "../components/WerkstattLayout";
import { SoundAbletonLab } from "../components/SoundAbletonLab";
import { VisualLabGallery } from "../components/VisualLabGallery";
import { MicroFlowOfferCard } from "../components/MicroFlowOfferCard";
import { AiLabsShowcaseGrid } from "../components/AiLabsShowcaseGrid";
import { FINANCIAL_FREEDOM_URL } from "../config/labs.config";
import { DigitalVaultGrid } from "../components/DigitalVaultGrid";
import { PlayStoreAppsSection } from "../components/PlayStoreAppsSection";
import {
  GUMROAD_LIVE,
  HOLON_URL,
  KYBALION_URL,
  PARTNER_OFFERS,
  SHOWCASE_MODE,
  buildMonetizedUrl,
} from "../config/monetization.config";

interface HomePageProps {
  b2bSectionSlot?: React.ReactNode;
  digitalVaultSlot?: React.ReactNode;
  refinanceHref?: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  b2bSectionSlot,
  digitalVaultSlot,
  refinanceHref,
}) => {
  const defaultRefinanceSlot = PARTNER_OFFERS.find((o) => o.category === "refinance-credit");
  const resolvedRefinanceHref =
    refinanceHref ||
    (defaultRefinanceSlot
      ? buildMonetizedUrl(defaultRefinanceSlot.affiliateUrl, {
          campaign: "home_fintech_module",
          content: "refinance_cta",
        })
      : "/abo-tilger#wechsel-slots");
  // Interactive mini-states right inside the 4 Main-Viewport Modules
  const [fintechTab, setFintechTab] = useState<"abo" | "tilger">("abo");
  const [aiPreviewUseCase, setAiPreviewUseCase] = useState<"leadgen" | "pipeline" | "agents">("agents");
  const [labPreviewTab, setLabPreviewTab] = useState<"holon" | "kybalion" | "agentic">("holon");

  const aiPreviewCopy = {
    leadgen: {
      title: "Autonome Lead-Qualifizierung & CRM-Sync",
      metric: "−78 % manuelle Vorarbeit · < 90 Sek. Reaktionszeit",
    },
    pipeline: {
      title: "Deterministische ETL- & Reporting-Pipeline",
      metric: "PII-bereinigt · 0 € Dritt-SaaS-Lock-in · 24/7 Monitoring",
    },
    agents: {
      title: "Multi-Agenten-System mit Syzygos-Prüfgate",
      metric: "Prompt-Cache-optimiert (−85 % API-Kosten) · Audit-Trail",
    },
  }[aiPreviewUseCase];

  const labPreviewCopy = {
    holon: {
      title: "HOLON — Lernreise in sieben Stufen",
      metric: "Von der Zelle bis zum großen Ganzen",
      ctaLabel: "Starten →",
      href: HOLON_URL,
    },
    kybalion: {
      title: "KYBALION — Sieben alte Gesetze in Bewegung und Klang",
      metric: "Zum Anschauen, Anfassen und Anhören",
      ctaLabel: "Öffnen →",
      href: KYBALION_URL,
    },
    agentic: {
      title: "KI-Werkbank — wie ich mit KI-Agenten arbeite",
      metric: "Notizen aus der Praxis",
      ctaLabel: "Lesen →",
      href: "#architektur-log",
    },
  }[labPreviewTab];

  return (
    <WerkstattLayout activeRoute="/">
      {/* HAUPT-VIEWPORT: WERKSTATT COCKPIT + 4 INTERAKTIVE MODULE */}
      <section className="hub-viewport" aria-labelledby="hub-main-heading">
        <div className="w-wrap">
          <div className="hub-header">
            <div>
              <div className="kicker-line">
                <span>Die Werkstatt von NOBIS23</span>
              </div>
              <h1 id="hub-main-heading" className="hub-title">
                NOBIS23 <span className="accent-acid">WERKSTATT</span> — CODE,{" "}
                <span className="accent-cyan">CASHFLOW</span>{" "}
                <span className="whitespace-nowrap">&amp;{"\u00A0"}TEKNO</span>
              </h1>
              <p className="hub-lead">
                {SHOWCASE_MODE
                  ? GUMROAD_LIVE
                    ? "Hier baue ich Werkzeuge, Musik und Bücher aus einem Guss: kostenlose Rechner fürs eigene Geld, Android-Apps, 170-BPM-Acid/Tekno im Browser, meine 15 Kitchen-Rezeptbücher auf Gumroad und dunkle Anime-Artworks."
                    : "Hier baue ich Dinge, die du direkt im Browser ausprobieren kannst: Rechner fürs eigene Geld, zwei Experimente zum Lernen und Hören (HOLON und KYBALION), dazu meine Musik und Bilder. Alles kostenlos und ohne Anmeldung."
                  : "Präzisions-Software gegen stille Fixkosten, schlüsselfertige B2B-KI-Automatisierung (MicroFlow Suite), kompromisslose 170-BPM-Acid-/DnB-Synthese und kuratierte Cyber-Visuals — gebaut unter einem Dach."}
              </p>
              <div className="hub-cta">
                {GUMROAD_LIVE && (
                  <a href="/kitchen-buecher" className="btn-acid">
                    15 Kitchen-Bücher (ab 9 €) <ArrowRight size={14} />
                  </a>
                )}
                <a href="#fintech" className={GUMROAD_LIVE ? "btn-cyan" : "btn-acid"}>
                  Rechner &amp; Apps {!GUMROAD_LIVE && <ArrowRight size={14} />}
                </a>
                <a href="#sound-lab" className="btn-outline">Musik hören</a>
                <a href="#b2b-ai" className="btn-outline">Labs ansehen</a>
              </div>
            </div>

            <div className="hub-rings" aria-hidden="true" />
          </div>

          {/* 4 INTERAKTIVE WERKSTATT-MODULE DIREKT IM HAUPT-VIEWPORT */}
          <div className="module-matrix">
            {/* [01] FINTECH & APPS */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--acid)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">[01] Rechner</span>
                  <span className="mod-status">
                    <TrendingDown size={13} style={{ verticalAlign: "-2px" }} /> Geld im Blick
                  </span>
                </div>
                <h2 className="mod-heading">Abo-Tilger &amp; Offensiv-Tilger</h2>
                <p className="mod-desc">
                  {SHOWCASE_MODE
                    ? "Zwei kostenlose Rechner im Browser: Der eine zeigt, was deine Abos im Jahr kosten. Der andere rechnet aus, wie du Schulden schneller loswirst."
                    : "Stille Abo-Lecks stoppen und Kredite mathematisch schneller tilgen — inklusive direkter Wechsel- & Refinanzierungs-Hebel."}
                </p>

                <div className="mod-console" style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                    <button
                      type="button"
                      className={`btn-ghost ${fintechTab === "abo" ? "active" : ""}`}
                      onClick={() => setFintechTab("abo")}
                    >
                      Abos
                    </button>
                    <button
                      type="button"
                      className={`btn-ghost ${fintechTab === "tilger" ? "active" : ""}`}
                      onClick={() => setFintechTab("tilger")}
                    >
                      Schulden
                    </button>
                  </div>

                  {fintechTab === "abo" ? (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div>
                        <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--muted)" }}>
                          Streaming, Handy, Strom und Co.
                        </div>
                        <div className="font-mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--acid)" }}>
                          Was kosten deine Abos im Jahr?
                        </div>
                      </div>
                      <a href="/abo-tilger" className="btn-outline whitespace-nowrap shrink-0" style={{ padding: "8px 12px" }}>
                        Berechnen →
                      </a>
                    </div>
                  ) : (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div>
                        <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--muted)" }}>
                          Zwei Tilgungs-Wege im Vergleich
                        </div>
                        <div className="font-mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--cyan)" }}>
                          Welcher Weg ist schneller schuldenfrei?
                        </div>
                      </div>
                      <a href="/offensiv-tilger" className="btn-outline whitespace-nowrap shrink-0" style={{ padding: "8px 12px" }}>
                        Simulieren →
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="mod-actions">
                <a href="/abo-tilger" className="btn-acid">
                  Abo-Tilger starten <ArrowRight size={14} />
                </a>
                <a href="/offensiv-tilger" className="btn-cyan">
                  Offensiv-Tilger
                </a>
                {!SHOWCASE_MODE && (
                  <a
                    href={resolvedRefinanceHref}
                    target={resolvedRefinanceHref.startsWith("http") ? "_blank" : undefined}
                    rel={resolvedRefinanceHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="btn-ghost"
                  >
                    Refinanzierungs-Check *
                  </a>
                )}
              </div>
            </article>

            {/* [02] AI & LABS (SHOWCASE) / B2B AUTOMATION & AI */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--cyan)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">
                    {SHOWCASE_MODE ? "[02] Labs" : "[02] B2B AUTOMATION & AI"}
                  </span>
                  <span className="mod-status">
                    <Cpu size={13} style={{ verticalAlign: "-2px" }} />{" "}
                    {SHOWCASE_MODE ? "Zum Ausprobieren" : "MICROFLOW SUITE"}
                  </span>
                </div>
                <h2 className="mod-heading">
                  {SHOWCASE_MODE
                    ? "HOLON, KYBALION & KI-Notizen"
                    : "MicroFlow Suite & Custom AI Agents"}
                </h2>
                <p className="mod-desc">
                  {SHOWCASE_MODE
                    ? "Zwei Experimente, die man anfassen kann: eine Lernreise in sieben Stufen und sieben alte Gesetze in Bewegung und Klang. Dazu Notizen, wie ich mit KI-Agenten arbeite."
                    : "Produktionsreife KI-Agenten-Workflows, Daten-Pipelines und automatisierte Backoffice-Prozesse zum klaren Festpreis statt endloser Beratung."}
                </p>

                {SHOWCASE_MODE ? (
                  <div className="mod-console" style={{ marginTop: 14 }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                      {(
                        [
                          ["holon", "HOLON"],
                          ["kybalion", "KYBALION"],
                          ["agentic", "KI-Werkbank"],
                        ] as const
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={`btn-ghost ${labPreviewTab === key ? "active" : ""}`}
                          onClick={() => setLabPreviewTab(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div>
                        <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text)" }}>
                          {labPreviewCopy.title}
                        </div>
                        <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--cyan)", marginTop: 4 }}>
                          {labPreviewCopy.metric}
                        </div>
                      </div>
                      <LabLink href={labPreviewCopy.href}
                        className="btn-outline whitespace-nowrap shrink-0"
                        style={{ padding: "8px 12px" }}
                      >
                        {labPreviewCopy.ctaLabel}
                      </LabLink>
                    </div>
                  </div>
                ) : (
                  <div className="mod-console" style={{ marginTop: 14 }}>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                      {(
                        [
                          ["agents", "KI-Agenten"],
                          ["leadgen", "Lead-Gen"],
                          ["pipeline", "Daten-Pipeline"],
                        ] as const
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={`btn-ghost ${aiPreviewUseCase === key ? "active" : ""}`}
                          onClick={() => setAiPreviewUseCase(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                      <div>
                        <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text)" }}>
                          {aiPreviewCopy.title}
                        </div>
                        <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--cyan)", marginTop: 4 }}>
                          {aiPreviewCopy.metric}
                        </div>
                      </div>
                      <a
                        href="#microflow-direkt-anfrage"
                        className="btn-outline whitespace-nowrap shrink-0"
                        style={{ padding: "8px 12px" }}
                      >
                        Anfragen →
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mod-actions">
                {SHOWCASE_MODE ? (
                  <>
                    <a href="#b2b-ai" className="btn-acid">
                      <span>Alle Labs ansehen</span>
                      <ArrowRight size={14} />
                    </a>
                    <LabLink soonLabel="HOLON · kommt bald" href={HOLON_URL}
                      className="btn-cyan"
                    >
                      HOLON
                    </LabLink>
                    <LabLink soonLabel="KYBALION · kommt bald" href={KYBALION_URL}
                      className="btn-outline"
                    >
                      KYBALION
                    </LabLink>
                  </>
                ) : (
                  <>
                    <a href="#b2b-ai" className="btn-acid">
                      <span>MicroFlow Pakete &amp; Anfrage</span>
                      <ArrowRight size={14} />
                    </a>
                    <a href="#digital-vault" className="btn-outline">
                      Agent Blueprints
                    </a>
                  </>
                )}
              </div>
            </article>

            {/* [03] SOUND & ABLETON LAB */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--magenta)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">[03] Musik</span>
                  <span className="mod-status">
                    <Headphones size={13} style={{ verticalAlign: "-2px" }} /> 170 BPM ACID / DNB
                  </span>
                </div>
                <h2 className="mod-heading">NOBIS23 · MentalShift23 · Widerspruch23</h2>
                <p className="mod-desc">
                  Meine Musik direkt im Browser anhören: Acid und Tekno mit 170 BPM. Dazu mein
                  eigenes Plugin SHIFT23 und Material für Ableton.
                </p>

                <div className="mod-console" style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--magenta)" }}>
                        Aktueller Track
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                        NOBIS23 — „Die Rache der Fraktale“ · 170 BPM h-Moll
                      </div>
                    </div>
                    <span className="badge-chip magenta">303 LIVE</span>
                  </div>
                </div>
              </div>

              <div className="mod-actions">
                <a href="#sound-lab" className="btn-acid">
                  <span>{SHOWCASE_MODE ? "Musik anhören" : "Player & Ableton Vault öffnen"}</span>
                  <ArrowRight size={14} />
                </a>
                {(GUMROAD_LIVE || !SHOWCASE_MODE) && (
                  <a href="/kitchen-buecher" className="btn-cyan">
                    15 Kitchen-Bücher
                  </a>
                )}
                <a href="/plugins" className="btn-outline">
                  SHIFT23 VST3
                </a>
              </div>
            </article>

            {/* [04] VISUAL LAB */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--amber)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">[04] Bilder</span>
                  <span className="mod-status">
                    <Sparkles size={13} style={{ verticalAlign: "-2px" }} /> Anime &amp; Artworks
                  </span>
                </div>
                <h2 className="mod-heading">Anime-Bilder &amp; Artworks</h2>
                <p className="mod-desc">
                  Dunkle Anime-Bilder, Cover für meine Tracks und Neon-Welten. Zum Durchklicken
                  in der Galerie.
                </p>

                <div
                  className="mod-console"
                  style={{
                    marginTop: 14,
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 8,
                  }}
                >
                  {[
                    "/img/visual-lab/anime-fractal-revenge.svg",
                    "/img/visual-lab/anime-tokyo-subbass.svg",
                    "/img/visual-lab/anime-neural-operator.svg",
                    "/img/visual-lab/anime-shrine-170bpm.svg",
                  ].map((src, i) => (
                    <a
                      key={src}
                      href="#visual-lab"
                      style={{
                        display: "block",
                        borderRadius: 4,
                        overflow: "hidden",
                        border: "1px solid var(--line-strong)",
                        aspectRatio: "1 / 1",
                      }}
                    >
                      <img
                        src={src}
                        alt={`Visual Lab Vorschau 0${i + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mod-actions">
                <a href="#visual-lab" className="btn-acid">
                  Galerie öffnen <ArrowRight size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SEKTOR [01] DEEP DIVE: FINTECH & APPS */}
      <section id="fintech" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">Rechner fürs eigene Geld</div>
              <h2 className="w-section-title">Mehr Geld übrig am Monatsende</h2>
              <p className="w-section-sub">
                Zwei Rechner ohne Anmeldung: Im Abo-Tilger findest du heraus, wo dein Geld jeden Monat
                hingeht. Im Offensiv-Tilger siehst du, wie du mit dem Gesparten Schulden schneller abbaust.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="/abo-tilger" className="btn-acid">
                Zum Abo-Leck-Rechner →
              </a>
              <a href="/offensiv-tilger" className="btn-cyan">
                Zur Tilgungs-Simulation →
              </a>
            </div>
          </div>

          <div className="grid-2">
            <div className="w-card featured">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge-chip acid">Abo-Tilger</span>
                <ShieldCheck size={18} color="var(--acid)" />
              </div>
              <h3 className="font-display" style={{ fontSize: "1.9rem" }}>
                Abo-Tilger: Was kosten deine Abos im Jahr?
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
                Wähle deine Verträge aus: Streaming, Handy, Software und
                Strom/Internet. Der Rechner zählt zusammen, was das im Jahr kostet, und zeigt,
                wo sich ein Wechsel lohnen kann.
              </p>
              <ul className="check-list">
                <li><span className="check-bullet">[+]</span><span>Zeigt sofort, was du im Monat, im Jahr und in fünf Jahren sparst</span></li>
                <li><span className="check-bullet">[+]</span><span>Rechnet nur in deinem Browser, ohne Konto</span></li>
                <li><span className="check-bullet">[+]</span><span>Direkter Übergang ins Financial Freedom Cockpit</span></li>
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/abo-tilger" className="btn-acid">
                  Abo-Leck jetzt berechnen <ArrowRight size={14} />
                </a>
                {!SHOWCASE_MODE && (
                  <a href="/abo-tilger#wechsel-slots" className="btn-outline">
                    Tarif- &amp; Wechsel-Check
                  </a>
                )}
              </div>
            </div>

            <div className="w-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge-chip cyan">Offensiv-Tilger</span>
                <Zap size={18} color="var(--cyan)" />
              </div>
              <h3 className="font-display" style={{ fontSize: "1.9rem" }}>
                Offensiv-Tilger: Schulden schneller loswerden
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
                Zuerst den kleinsten Kredit abzahlen oder den mit dem höchsten Zins? Der Rechner zeigt
                beide Wege als Kurve. Du stellst ein, wie viel du im Monat zusätzlich zahlen kannst.
              </p>
              <ul className="check-list">
                <li><span className="check-bullet">[+]</span><span>Zeigt Restschuld, Zinsen und Dauer als Kurve</span></li>
                <li><span className="check-bullet">[+]</span><span>Passt zu dem, was du im Abo-Tilger sparst</span></li>
                <li><span className="check-bullet">[+]</span><span>Nahtloser Absprung ins Financial Freedom Cockpit</span></li>
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href="/offensiv-tilger" className="btn-cyan">
                  Tilgungs-Simulation öffnen <ArrowRight size={14} />
                </a>
                {!SHOWCASE_MODE && (
                  <a href="/offensiv-tilger#umschuldung" className="btn-outline">
                    Refinanzierungs-Hebel prüfen
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="w-card" style={{ marginTop: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div style={{ maxWidth: 760 }}>
                <span className="badge-chip acid">Financial Freedom</span>
                <h3 className="font-display" style={{ fontSize: "1.55rem", marginTop: 8 }}>
                  Financial Freedom Cockpit: alles auf einen Blick
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 6 }}>
                  Ein eigener Rechner für Abos, Schulden und Sparbeträge.
                  Alles wird lokal im Browser berechnet — ohne Login.
                </p>
              </div>
              <LabLink soonLabel="Cockpit · kommt bald" href={FINANCIAL_FREEDOM_URL} className="btn-acid">
                Cockpit öffnen <ArrowRight size={14} />
              </LabLink>
            </div>
          </div>

          <PlayStoreAppsSection />
        </div>
      </section>

      {/* SEKTOR [02] DEEP DIVE: AI & INTERAKTIVE LABS (SHOWCASE) / B2B AUTOMATION & AI */}
      <section id="b2b-ai" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">
                {SHOWCASE_MODE
                  ? "Labs zum Ausprobieren"
                  : "[02] B2B AUTOMATION & AI // MICROFLOW SUITE"}
              </div>
              <h2 className="w-section-title">
                {SHOWCASE_MODE
                  ? "Zwei Experimente und ein Blick in die KI-Werkbank"
                  : "Autonome Workflows & KI-Systeme mit ROI-Fokus"}
              </h2>
              <p className="w-section-sub">
                {SHOWCASE_MODE
                  ? "Zwei Experimente zum Anfassen und meine Notizen zur Arbeit mit KI-Agenten. Alles läuft direkt im Browser."
                  : "Keine fragilen No-Code-Spielereien: Wir bauen deterministische Daten-Pipelines, Prompt-Cache-gehärtete KI-Agenten und saubere API-Brücken mit klaren Abnahme-Kriterien."}
              </p>
            </div>
            <span className="badge-chip acid">
              <Layers size={13} />{" "}
              {SHOWCASE_MODE ? "Kostenlos · direkt im Browser" : "FESTPREIS-STUFEN & DIREKT-BUCHUNG"}
            </span>
          </div>

          {b2bSectionSlot ?? (SHOWCASE_MODE ? <AiLabsShowcaseGrid /> : <MicroFlowOfferCard />)}
        </div>
      </section>

      {/* SEKTOR [03] DEEP DIVE: SOUND & ABLETON LAB + DIGITAL VAULT */}
      <section id="sound-lab" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">{GUMROAD_LIVE ? "Musik & Kitchen-Shop" : "Musik"}</div>
              <h2 className="w-section-title">
                {GUMROAD_LIVE ? "170 BPM Sound-Lab & Kitchen-Bücher" : "Meine Musik zum Anhören"}
              </h2>
              <p className="w-section-sub">
                {SHOWCASE_MODE
                  ? GUMROAD_LIVE
                    ? "Aktuelle Tracks von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser anhören — daneben meine 15 PDF-Rezeptbücher auf Gumroad und Hörproben aus meinen Ableton-Racks."
                    : "Aktuelle Tracks von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser anhören. Dazu Hörproben aus meinen Ableton-Racks."
                  : "Höre aktuelle Produktionen von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser vor und lade dir die produktionsfertigen Ableton-Racks und Entwickler-Blueprints ohne Umwege herunter."}
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {(GUMROAD_LIVE || !SHOWCASE_MODE) && (
                <a href="/kitchen-buecher" className="btn-acid">Alle 15 Kitchen-Bücher (ab 9 €) →</a>
              )}
              <a href="/plugins" className="btn-outline">SHIFT23 VST3 Details →</a>
            </div>
          </div>

          <div id="digital-vault">
            <SoundAbletonLab vaultSlot={digitalVaultSlot ?? <DigitalVaultGrid />} />
          </div>
        </div>
      </section>

      {/* SEKTOR [04] DEEP DIVE: VISUAL LAB */}
      <section id="visual-lab" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">Bilder</div>
              <h2 className="w-section-title">Bilder aus der Werkstatt</h2>
              <p className="w-section-sub">
                Bilder zwischen Anime, Fraktalen und dunkler Club-Stimmung. Viele davon sind Cover
                für meine Tracks.
              </p>
            </div>
            <a href="/anomalien" className="btn-outline">
              Zum Feldlabor Anomalien →
            </a>
          </div>

          <VisualLabGallery />
        </div>
      </section>
    </WerkstattLayout>
  );
};
