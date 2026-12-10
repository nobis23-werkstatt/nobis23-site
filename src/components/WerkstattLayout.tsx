import React, { useEffect, useState } from "react";
import { LabLink } from "./LabLink";
import { Menu, X, Radio, ArrowUpRight } from "lucide-react";
import type { RouteKey } from "../seo/meta";
import {
  GUMROAD_LIVE,
  GUMROAD_SHOP_URL,
  HOLON_URL,
  KYBALION_URL,
  SHOWCASE_MODE,
} from "../config/monetization.config";

interface TickerEntry {
  tag: string;
  tone: "acid" | "cyan" | "magenta";
  label: string;
  href: string;
}

const TICKER_ITEMS: TickerEntry[] = [
  {
    tag: "PLAY STORE",
    tone: "acid",
    label: 'Wonder Engine & AetherGlas – Klang & Kunst jetzt live bei Google Play (werbefrei & offline)',
    href: "/#android-apps",
  },
  {
    tag: "RELEASE",
    tone: "acid",
    label: 'NOBIS23 — "Die Rache der Fraktale" (170 BPM Acid / Offbeat Engine aktiv)',
    href: "/#sound-lab",
  },
  {
    tag: "RECHNER",
    tone: "cyan",
    label: "Abo-Tilger & Offensiv-Tilger: zwei Rechner fürs eigene Geld",
    href: "/abo-tilger",
  },
  {
    tag: SHOWCASE_MODE ? "LABS" : "B2B AI",
    tone: "acid",
    label: SHOWCASE_MODE
      ? "HOLON und KYBALION: zwei Experimente zum Ausprobieren"
      : "MicroFlow Suite: Freie Implementierungs-Slots für Agenten- & Daten-Pipelines",
    href: "/#b2b-ai",
  },
  {
    tag: GUMROAD_LIVE ? "SHOP LIVE" : "VAULT",
    tone: "magenta",
    label: GUMROAD_LIVE
      ? "Alle 15 Kitchen-Bücher (Mix, Mastering, Ableton, Suno & KI) ab 9 € als PDF auf Gumroad"
      : "170 BPM Acid & Offbeat Bassline Rack (Ableton Live 12) + Modular Agent Blueprint",
    href: GUMROAD_LIVE ? "/kitchen-buecher" : "/#digital-vault",
  },
  {
    tag: "CATALOG",
    tone: "cyan",
    label: "MentalShift23 & Widerspruch23 — auf SoundCloud und Spotify",
    href: "https://soundcloud.com/nobis23",
  },
];

interface WerkstattLayoutProps {
  activeRoute: RouteKey;
  children: React.ReactNode;
}

type SectionId = "fintech" | "b2b-ai" | "sound-lab" | "visual-lab";

export const WerkstattLayout: React.FC<WerkstattLayoutProps> = ({ activeRoute, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isFintechSubroute = activeRoute === "/abo-tilger" || activeRoute === "/offensiv-tilger";
  const [activeSection, setActiveSection] = useState<SectionId | null>(
    isFintechSubroute ? "fintech" : null
  );

  useEffect(() => {
    if (isFintechSubroute) {
      setActiveSection("fintech");
      return;
    }
    if (typeof window === "undefined") return;

    const sectionIds: SectionId[] = ["fintech", "b2b-ai", "sound-lab", "visual-lab"];

    const syncFromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (raw === "digital-vault") {
        setActiveSection("sound-lab");
      } else if ((sectionIds as string[]).includes(raw)) {
        setActiveSection(raw as SectionId);
      }
    };

    const onScroll = () => {
      const triggerY = window.scrollY + 180;
      let current: SectionId | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      if (current) {
        setActiveSection(current);
      } else if (window.scrollY < 160 && !window.location.hash) {
        setActiveSection(null);
      }
    };

    syncFromHash();
    onScroll();

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeRoute, isFintechSubroute]);

  const navItems: {
    id: SectionId;
    num: string;
    title: string;
    numTone: "acid" | "cyan";
    href: string;
  }[] = [
    {
      id: "fintech",
      num: "01",
      title: "RECHNER",
      numTone: "acid",
      href: activeRoute === "/" ? "#fintech" : "/#fintech",
    },
    {
      id: "b2b-ai",
      num: "02",
      title: SHOWCASE_MODE ? "LABS" : "B2B AI",
      numTone: "cyan",
      href: activeRoute === "/" ? "#b2b-ai" : "/#b2b-ai",
    },
    {
      id: "sound-lab",
      num: "03",
      title: "MUSIK",
      numTone: "acid",
      href: activeRoute === "/" ? "#sound-lab" : "/#sound-lab",
    },
    {
      id: "visual-lab",
      num: "04",
      title: "BILDER",
      numTone: "cyan",
      href: activeRoute === "/" ? "#visual-lab" : "/#visual-lab",
    },
  ];

  const renderTickerSet = (keyPrefix: string) =>
    TICKER_ITEMS.map((item, idx) => {
      const isExternal = item.href.startsWith("http");
      return (
        <a
          key={`${keyPrefix}-${idx}`}
          href={item.href}
          className="ticker-item"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          <span className={`ticker-tag ${item.tone === "cyan" ? "" : item.tone}`}>{item.tag}</span>
          <span>{item.label}</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      );
    });

  return (
    <>
      <a className="skip-link" href="#main">
        Zum Hauptinhalt springen
      </a>

      {/* Globaler Werkstatt-Status / Aktuelle Releases Ticker */}
      <div className="status-ticker" role="region" aria-label="Werkstatt-Status und aktuelle Releases">
        <div className="status-ticker-inner">
          <div className="status-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <Radio size={13} aria-hidden="true" />
            <span>WERKSTATT LIVE</span>
          </div>
          <div className="ticker-viewport">
            <div className="ticker-track">
              {renderTickerSet("a")}
              {renderTickerSet("b")}
            </div>
          </div>
        </div>
      </div>

      {/* Hauptnavigation */}
      <nav className="w-nav" aria-label="Hauptnavigation">
        <div className="w-wrap w-nav-bar">
          <div className="w-nav-left">
            <a href="/" className="w-brand whitespace-nowrap shrink-0" aria-label="NOBIS23 Werkstatt Startseite">
              <span className="w-brand-mark shrink-0" aria-hidden="true" />
              <span>NOBIS23</span>
              <span className="w-brand-sub">WERKSTATT</span>
            </a>
          </div>

          <ul id="w-nav-menu" className={`w-nav-dock ${mobileOpen ? "open" : ""}`}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`w-nav-link whitespace-nowrap shrink-0 ${isActive ? "active" : ""}`}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                  >
                    <span className={`w-nav-num ${item.numTone}`}>{item.num}</span>
                    <span className="w-nav-label">{item.title}</span>
                  </a>
                </li>
              );
            })}
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href={
                  SHOWCASE_MODE
                    ? activeRoute === "/"
                      ? "#architektur-log"
                      : "/#architektur-log"
                    : activeRoute === "/"
                      ? "#b2b-ai"
                      : "/#b2b-ai"
                }
                className="w-nav-cta whitespace-nowrap shrink-0"
                onClick={() => {
                  setActiveSection("b2b-ai");
                  setMobileOpen(false);
                }}
              >
                <span>{SHOWCASE_MODE ? "Kontakt" : "Projekt anfragen"}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>

          <div className="w-nav-right">
            <a
              href={
                SHOWCASE_MODE
                  ? activeRoute === "/"
                    ? "#architektur-log"
                    : "/#architektur-log"
                  : activeRoute === "/"
                    ? "#b2b-ai"
                    : "/#b2b-ai"
              }
              className="w-nav-cta w-nav-desktop-cta whitespace-nowrap shrink-0"
              onClick={() => setActiveSection("b2b-ai")}
            >
              <span>{SHOWCASE_MODE ? "Kontakt" : "Projekt anfragen"}</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              className="w-mobile-btn"
              aria-expanded={mobileOpen}
              aria-controls="w-nav-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              <span>{mobileOpen ? "Schließen" : "Menü"}</span>
            </button>
          </div>
        </div>
      </nav>

      <main id="main">{children}</main>

      {/* Footer */}
      <footer className="w-footer">
        <div className="w-wrap">
          <div className="w-footer-grid">
            <div>
              <div className="w-brand" style={{ marginBottom: 10 }}>
                <span className="w-brand-mark" aria-hidden="true" />
                <span>NOBIS23</span>
                <span className="w-brand-sub">WERKSTATT</span>
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", maxWidth: 320 }}>
                {SHOWCASE_MODE
                  ? "Werkstatt aus Tirol: Rechner fürs eigene Geld, zwei Experimente zum Ausprobieren, Musik mit 170 BPM und Bilder."
                  : "Digital-Atelier aus Tirol für präzise FinTech-Werkzeuge, autonome B2B-KI-Pipelines, 170-BPM-Synthese (NOBIS23 / MentalShift23 / Widerspruch23) und Cyber-Visuals."}
              </p>
              <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)", marginTop: 14 }}>
                Gemacht in Tirol
              </div>
            </div>

            <div className="w-footer-col">
              <h3>{SHOWCASE_MODE ? "Rechner, Apps & Labs" : "[01–02] FinTech & AI"}</h3>
              <ul>
                <li><a href="/abo-tilger">Abo-Tilger</a></li>
                <li><a href="/offensiv-tilger">Offensiv-Tilger</a></li>
                <li><a href="/#android-apps">Android-Apps (Paul Solutions)</a></li>
                {SHOWCASE_MODE ? (
                  <>
                    <li>
                      <LabLink soonLabel="HOLON · kommt bald" href={HOLON_URL}
                      >
                        HOLON Lernreise
                      </LabLink>
                    </li>
                    <li>
                      <LabLink soonLabel="KYBALION · kommt bald" href={KYBALION_URL}
                      >
                        KYBALION
                      </LabLink>
                    </li>
                    <li><a href="/#architektur-log">KI-Werkbank</a></li>
                  </>
                ) : (
                  <>
                    <li><a href="/#b2b-ai">MicroFlow B2B Suite</a></li>
                    <li><a href="/#digital-vault">Digital Vault Blueprints</a></li>
                    <li><a href="https://wonder-engine.paul-live.workers.dev/" target="_blank" rel="noopener noreferrer">Wonder Engine</a></li>
                  </>
                )}
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>{GUMROAD_LIVE ? "Musik, Bücher & Bilder" : "Musik & Bilder"}</h3>
              <ul>
                <li><a href="/kitchen-buecher">Die 15 Kitchen-Bücher (Shop)</a></li>
                {GUMROAD_LIVE && (
                  <li>
                    <a href={GUMROAD_SHOP_URL} target="_blank" rel="noopener noreferrer">
                      Gumroad-Shop (Sofort-Downloads)
                    </a>
                  </li>
                )}
                <li><a href="/#sound-lab">170 BPM Acid &amp; Ableton Lab</a></li>
                <li><a href="/plugins">SHIFT23 &amp; SHIFT23 FX (VST3)</a></li>
                <li><a href="/#visual-lab">Visual Lab Anime-Galerie</a></li>
                <li><a href="/anomalien">Feldlabor Anomalien</a></li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>Kanäle &amp; Rechtliches</h3>
              <ul>
                <li><a href="https://soundcloud.com/nobis23" target="_blank" rel="noopener noreferrer">SoundCloud (NOBIS23)</a></li>
                <li><a href="https://soundcloud.com/mentalshift23" target="_blank" rel="noopener noreferrer">SoundCloud (MentalShift23)</a></li>
                <li><a href="https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3" target="_blank" rel="noopener noreferrer">Spotify (MentalShift23)</a></li>
                <li><a href="https://open.spotify.com/artist/7at12xzRatvgeR29oi60it" target="_blank" rel="noopener noreferrer">Spotify (Widerspruch23)</a></li>
                <li><a href="/impressum">Impressum</a></li>
                <li><a href="/datenschutz">Datenschutz</a></li>
              </ul>
            </div>
          </div>

          <div
            className="font-mono"
            style={{
              marginTop: 36,
              paddingTop: 18,
              borderTop: "1px solid var(--line)",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              fontSize: "0.72rem",
              color: "var(--dim)",
            }}
          >
            <span>© 2026 NOBIS23 Werkstatt</span>
            <span>
              {!SHOWCASE_MODE
                ? "OFFENLEGUNG: PARTNER- & CHECKOUT-LINKS SIND TRANSPARENT GEKENNZEICHNET"
                : GUMROAD_LIVE
                  ? "VERKAUF DER KITCHEN-BÜCHER ÜBER GUMROAD (MERCHANT OF RECORD)"
                  : "Privates Portfolio · kein Verkaufsangebot"}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
