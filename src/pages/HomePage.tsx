import React from "react";
import { LabLink } from "../components/LabLink";
import {
  TrendingDown,
  Headphones,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Layers,
  Gamepad2,
} from "lucide-react";
import { WerkstattLayout } from "../components/WerkstattLayout";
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
  GUMROAD_LIVE,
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

  const liveAppsCount = PLAY_STORE_APPS.filter((a) => a.live).length;

  return (
    <WerkstattLayout activeRoute="/">
      {/* HAUPT-VIEWPORT: KLARER ÜBERBLICK & 4 SÄULEN DER WERKSTATT */}
      <section className="hub-viewport" aria-labelledby="hub-main-heading">
        <div className="w-wrap">
          <div className="hub-header">
            <div>
              <div className="kicker-line">
                <span>Die Werkstatt von NOBIS23 · Paul Feichtinger · Tirol</span>
              </div>
              <h1 id="hub-main-heading" className="hub-title">
                NOBIS23 <span className="accent-acid">WERKSTATT</span> — CODE,{" "}
                <span className="accent-cyan">CASHFLOW</span>{" "}
                <span className="whitespace-nowrap">&amp;{"\u00A0"}TEKNO</span>
              </h1>
              <p className="hub-lead">
                Spielbare 3D- und 2D-Welten im Browser (<strong>AI-Portals</strong> &amp;{" "}
                <strong>5D Triad Forge</strong>), meine Open-Source-Repos auf GitHub, kostenlose
                Finanz-Rechner, werbefreie Android-Apps bei Google Play, 170-BPM-Acid-Tekno und alle{" "}
                <strong>10 Kitchen-Rezeptbücher</strong> als PDF.
              </p>
              <div className="hub-cta">
                <a
                  href={AI_PORTALS_FEATURE.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-acid"
                >
                  <span>AI-Portals spielen (471 Welten)</span>
                  <ArrowUpRight size={15} />
                </a>
                {GUMROAD_LIVE && (
                  <a href="/kitchen-buecher" className="btn-cyan">
                    <span>10 Kitchen-Bücher (ab 10 €)</span>
                    <ArrowRight size={14} />
                  </a>
                )}
                <a href="#code" className="btn-outline">
                  GitHub-Repos ({GITHUB_REPOS.length + 1})
                </a>
                <a href="#fintech" className="btn-outline">
                  Rechner &amp; Apps
                </a>
                <a href="#sound-lab" className="btn-outline">
                  170 BPM Musik
                </a>
              </div>
            </div>

            <div className="hub-rings" aria-hidden="true" />
          </div>

          {/* 4 KLARE, VEREINFACHTE WERKSTATT-KARTEN OHNE TOTE PLATZHALTER */}
          <div className="module-matrix">
            {/* [01] PORTALS & GITHUB REPOS */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--acid)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">Portals &amp; GitHub</span>
                  <span className="mod-status">
                    <Gamepad2 size={13} style={{ verticalAlign: "-2px" }} /> {GITHUB_REPOS.length + 1} Open-Source-Projekte
                  </span>
                </div>
                <h2 className="mod-heading">AI-Portals (471 Welten) &amp; Code</h2>
                <p className="mod-desc">
                  Endloser Flug durch 471 prozedurale 3D-Welten im Browser samt neuem 2D-Modus
                  (?pkm=1) — dazu 5D Triad Forge, Multie CLI, Ableton 303 Studio und weitere
                  quelloffene GitHub-Repos.
                </p>

                <div className="mod-console" style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--acid)" }}>
                        HAUPTPROJEKT · PAUL1064.GITHUB.IO/AI-PORTALS
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                        471 3D-Dimensionen + 2D-Kreaturen-Welt direkt im Browser
                      </div>
                    </div>
                    <span className="badge-chip acid">LIVE</span>
                  </div>
                </div>
              </div>

              <div className="mod-actions">
                <a
                  href={AI_PORTALS_FEATURE.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-acid"
                >
                  <span>AI-Portals starten</span>
                  <ArrowUpRight size={14} />
                </a>
                <a href="#code" className="btn-cyan">
                  Alle GitHub-Repos ↓
                </a>
                <a
                  href={AI_PORTALS_FEATURE.mode2dUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  2D-Modus
                </a>
              </div>
            </article>

            {/* [02] RECHNER & ANDROID APPS */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--cyan)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">Rechner &amp; Apps</span>
                  <span className="mod-status">
                    <TrendingDown size={13} style={{ verticalAlign: "-2px" }} /> {liveAppsCount}× Google Play Live
                  </span>
                </div>
                <h2 className="mod-heading">Finanz-Rechner &amp; Android-Apps</h2>
                <p className="mod-desc">
                  Zwei kostenlose Browser-Rechner gegen stille Abo-Kosten und teure Kreditzinsen —
                  plus werbefreie Offline-Apps wie Wonder Engine und AetherGlas direkt bei Google
                  Play.
                </p>

                <div className="mod-console" style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--cyan)" }}>
                        OHNE LOGIN · 0 TRACKING
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                        Abo-Tilger · Offensiv-Tilger · Wonder Engine · AetherGlas
                      </div>
                    </div>
                    <span className="badge-chip cyan">0 €</span>
                  </div>
                </div>
              </div>

              <div className="mod-actions">
                <a href="/abo-tilger" className="btn-acid">
                  <span>Abo-Tilger</span>
                  <ArrowRight size={14} />
                </a>
                <a href="/offensiv-tilger" className="btn-cyan">
                  Offensiv-Tilger
                </a>
                <a href="#android-apps" className="btn-outline">
                  Android-Apps ↓
                </a>
              </div>
            </article>

            {/* [03] MUSIK & VST3 PLUGINS */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--magenta)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">Musik &amp; VST3</span>
                  <span className="mod-status">
                    <Headphones size={13} style={{ verticalAlign: "-2px" }} /> 170 BPM ACID / TEKNO
                  </span>
                </div>
                <h2 className="mod-heading">NOBIS23 · MentalShift23 · SHIFT23</h2>
                <p className="mod-desc">
                  170-BPM-Acid- und Hybrid-Tekno direkt im Browser vorhören, das neue Album
                  Silent Rave (5 Tracks · 37:20 · 12&quot;-Vinyl 21.12.2026 · Digital 07.01.2027), Releases auf Spotify &amp;
                  SoundCloud sowie meine eigenen VST3-Plugins SHIFT23 und SHIFT23 FX mit 108 Presets.
                </p>

                <div className="mod-console" style={{ marginTop: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--magenta)" }}>
                        12-ZOLL-VINYL &amp; DIGITAL · LIVE 303-FILTER IM BROWSER
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                        NOBIS23 — Silent Rave (Vinyl 21.12. · Digital 07.01.2027)
                      </div>
                      <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--muted)", marginTop: 2 }}>
                        5 Tracks · 37:20 · inkl. „Die Rache der Fraktale“ · 162/170 BPM h-Moll
                      </div>
                    </div>
                    <span className="badge-chip magenta">12&quot; VINYL</span>
                  </div>
                </div>
              </div>

              <div className="mod-actions">
                <a href="#sound-lab" className="btn-acid">
                  <span>Player starten</span>
                  <ArrowRight size={14} />
                </a>
                <a href="/plugins" className="btn-cyan">
                  SHIFT23 VST3
                </a>
                {!SHOWCASE_MODE && (
                  <a href={resolvedRefinanceHref} className="btn-ghost">
                    Vault
                  </a>
                )}
              </div>
            </article>

            {/* [04] KITCHEN-BÜCHER, ANOMALIEN & ARTWORKS */}
            <article
              className="w-module-card"
              style={{ "--module-accent": "var(--amber)" } as React.CSSProperties}
            >
              <div>
                <div className="mod-top">
                  <span className="mod-index">Bücher &amp; Wissen</span>
                  <span className="mod-status">
                    <BookOpen size={13} style={{ verticalAlign: "-2px" }} /> 10 PDFs · 6 Dossiers
                  </span>
                </div>
                <h2 className="mod-heading">10 Kitchen-Bücher, Anomalien &amp; Bilder</h2>
                <p className="mod-desc">
                  10 kompakte PDF-Rezeptbücher auf Deutsch für Mix, Mastering, Ableton, Prompts &amp;
                  KI-Workflows (ab 10 € auf Gumroad), 6 Anomalien-Dossiers mit Hörlabor und
                  Cyber-Anime-Artworks.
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
                        alt={`Visual Lab Artwork Vorschau 0${i + 1}`}
                        width={160}
                        height={160}
                        loading="lazy"
                        decoding="async"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mod-actions">
                <a href="/kitchen-buecher" className="btn-acid">
                  <span>10 Kitchen-Bücher →</span>
                </a>
                <a href="/anomalien" className="btn-cyan">
                  Anomalien-Archiv
                </a>
                <a href="#visual-lab" className="btn-outline">
                  Artworks ↓
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SEKTOR [CODE]: AI-PORTALS & GITHUB REPOSITORIES (#code / #github) */}
      <GitHubReposSection />

      {/* SEKTOR [RECHNER & APPS]: FINTECH & GOOGLE PLAY APPS */}
      <section id="fintech" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">Rechner fürs eigene Geld &amp; Android-Apps</div>
              <h2 className="w-section-title">Mehr Geld übrig am Monatsende</h2>
              <p className="w-section-sub">
                Zwei kostenlose Rechner ohne Anmeldung: Im Abo-Tilger siehst du sofort, was laufende
                Verträge im Jahr kosten. Im Offensiv-Tilger simulierst du, wie du Schulden schneller
                abbaust.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="/abo-tilger" className="btn-acid">
                Zum Abo-Tilger →
              </a>
              <a href="/offensiv-tilger" className="btn-cyan">
                Zum Offensiv-Tilger →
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
                Wähle deine Verträge aus Streaming, Handy, Software und Strom/Internet. Der Rechner
                zählt zusammen, was das im Jahr und über fünf Jahre ausmacht.
              </p>
              <ul className="check-list">
                <li><span className="check-bullet">[+]</span><span>Zeigt Ersparnis pro Monat, pro Jahr und auf 5 Jahre</span></li>
                <li><span className="check-bullet">[+]</span><span>Rechnet 100 % lokal in deinem Browser ohne Konto</span></li>
                <li><span className="check-bullet">[+]</span><span>1-Klick-Übergabe des Sparbetrags in den Offensiv-Tilger</span></li>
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
                Zuerst den kleinsten Kredit abzahlen (Schneeball) oder den mit dem höchsten Zins
                (Lawine)? Vergleiche beide Wege live als Restschuld-Kurve.
              </p>
              <ul className="check-list">
                <li><span className="check-bullet">[+]</span><span>Zeigt Restschuld, gesparte Zinsen und Monate als Kurve</span></li>
                <li><span className="check-bullet">[+]</span><span>Übernimmt auf Wunsch direkt die Ersparnis aus dem Abo-Tilger</span></li>
                <li><span className="check-bullet">[+]</span><span>Eigene Kredite, Zinssätze und Sondertilgung frei einstellbar</span></li>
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
                  Financial Freedom Cockpit &amp; Personal Cashflow Engine
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 6 }}>
                  Für die laufende Monatsplanung gibt es zusätzlich meine quelloffene{" "}
                  <a
                    href="https://paul1064.github.io/pce-neon/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--acid)", textDecoration: "underline" }}
                  >
                    Personal Cashflow Engine (Offline-PWA)
                  </a>
                  ; das kombinierte Financial Freedom Cockpit folgt auf eigener Subdomain.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a
                  href="https://paul1064.github.io/pce-neon/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyan"
                >
                  <span>Cashflow-PWA öffnen</span>
                  <ArrowUpRight size={14} />
                </a>
                <LabLink soonLabel="Cockpit · kommt bald" href={FINANCIAL_FREEDOM_URL} className="btn-outline">
                  Cockpit öffnen <ArrowRight size={14} />
                </LabLink>
              </div>
            </div>
          </div>

          <PlayStoreAppsSection />
        </div>
      </section>

      {/* SEKTOR [MUSIK & SHOP]: SOUND & ABLETON LAB + KITCHEN-BÜCHER */}
      <section id="sound-lab" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">{GUMROAD_LIVE ? "170 BPM Musik & Kitchen-Shop" : "Musik"}</div>
              <h2 className="w-section-title">
                {GUMROAD_LIVE ? "170 BPM Sound-Lab & Kitchen-Bücher" : "Meine Musik zum Anhören"}
              </h2>
              <p className="w-section-sub">
                {SHOWCASE_MODE
                  ? GUMROAD_LIVE
                    ? "Aktuelle Tracks von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser anhören — daneben meine 10 PDF-Rezeptbücher auf Gumroad und Hörproben aus SHIFT23 & meinen Ableton-Racks."
                    : "Aktuelle Tracks von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser anhören. Dazu Hörproben aus meinen Ableton-Racks."
                  : "Höre aktuelle Produktionen von NOBIS23, MentalShift23 und Widerspruch23 direkt im Browser vor und lade dir die produktionsfertigen Ableton-Racks und Entwickler-Blueprints ohne Umwege herunter."}
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {(GUMROAD_LIVE || !SHOWCASE_MODE) && (
                <a href="/kitchen-buecher" className="btn-acid">Alle 10 Kitchen-Bücher (ab 10 €) →</a>
              )}
              <a href="/plugins" className="btn-cyan">SHIFT23 &amp; SHIFT23 FX VST3 →</a>
            </div>
          </div>

          <div id="digital-vault">
            <SoundAbletonLab vaultSlot={digitalVaultSlot ?? <DigitalVaultGrid />} />
          </div>
        </div>
      </section>

      {/* SEKTOR [BILDER & LABS]: VISUAL LAB + EXPERIMENTE & KONTAKT */}
      <section id="visual-lab" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">Bilder &amp; Feldlabor</div>
              <h2 className="w-section-title">Artworks aus der Werkstatt</h2>
              <p className="w-section-sub">
                Dunkle Cyber-Anime-Motive, Fraktal-Studien und Track-Cover — daneben das
                Anomalien-Archiv mit sechs dokumentierten Dossiers und interaktivem WebAudio-Hörlabor.
              </p>
            </div>
            <a href="/anomalien" className="btn-cyan">
              Zum Feldlabor Anomalien (6 Akten) →
            </a>
          </div>

          <VisualLabGallery />
        </div>
      </section>

      {/* SEKTOR [LABS & KI-WERKBANK] */}
      <section id="b2b-ai" className="w-section">
        <div className="w-wrap">
          <div className="w-section-head">
            <div>
              <div className="kicker-line">
                {SHOWCASE_MODE
                  ? "Geplante Labs & KI-Werkbank"
                  : "[02] B2B AUTOMATION & AI // MICROFLOW SUITE"}
              </div>
              <h2 className="w-section-title">
                {SHOWCASE_MODE
                  ? "Ausblick: HOLON, KYBALION & KI-Werkbank"
                  : "Autonome Workflows & KI-Systeme mit ROI-Fokus"}
              </h2>
              <p className="w-section-sub">
                {SHOWCASE_MODE
                  ? "Zwei kommende Lern- und Klang-Experimente auf eigenen Subdomains sowie Notizen und direkter Kontakt zu meiner Arbeit mit KI-Agenten."
                  : "Keine fragilen No-Code-Spielereien: Wir bauen deterministische Daten-Pipelines, Prompt-Cache-gehärtete KI-Agenten und saubere API-Brücken mit klaren Abnahme-Kriterien."}
              </p>
            </div>
            <span className="badge-chip acid">
              <Layers size={13} />{" "}
              {SHOWCASE_MODE ? "Direkt im Browser · ohne Tracking" : "FESTPREIS-STUFEN & DIREKT-BUCHUNG"}
            </span>
          </div>

          {b2bSectionSlot ?? (SHOWCASE_MODE ? <AiLabsShowcaseGrid /> : <MicroFlowOfferCard />)}
        </div>
      </section>
    </WerkstattLayout>
  );
};
