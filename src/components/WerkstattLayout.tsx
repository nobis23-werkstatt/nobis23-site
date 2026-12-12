import React, { useEffect, useState } from "react";
import { Menu, X, Radio, ArrowUpRight } from "lucide-react";
import type { RouteKey } from "../seo/meta";
import {
  GUMROAD_LIVE,
  GUMROAD_SHOP_URL,
  MICROFLOW_CONTACT,
  SHOWCASE_MODE,
} from "../config/monetization.config";
import {
  AI_PORTALS_FEATURE,
  GITHUB_PROFILE_PAUL_URL,
} from "../config/repos.config";

interface TickerEntry {
  tag: string;
  tone: "acid" | "cyan" | "magenta";
  label: string;
  href: string;
}

const TICKER_ITEMS: TickerEntry[] = [
  {
    tag: "AI-PORTALS",
    tone: "acid",
    label: "471 prozedurale 3D-Welten + 2D-Modus (?pkm=1) kostenlos direkt im Browser spielen",
    href: AI_PORTALS_FEATURE.liveUrl,
  },
  {
    tag: "PLAY STORE",
    tone: "cyan",
    label: "Wonder Engine & AetherGlas – Klang & Kunst jetzt live bei Google Play (werbefrei & offline)",
    href: "/#android-apps",
  },
  {
    tag: GUMROAD_LIVE ? "SHOP LIVE" : "VAULT",
    tone: "magenta",
    label: GUMROAD_LIVE
      ? "Alle 10 Kitchen-Bücher (Mix, Mastering, Ableton, Prompts & KI) ab 10 € als PDF auf Gumroad"
      : "170 BPM Acid & Offbeat Bassline Rack (Ableton Live 12) + Modular Agent Blueprint",
    href: GUMROAD_LIVE ? "/kitchen-buecher" : "/#digital-vault",
  },
  {
    tag: "RECHNER",
    tone: "cyan",
    label: "Abo-Tilger & Offensiv-Tilger: jährliche Fixkosten & Schulden-Tilgung im Browser prüfen",
    href: "/abo-tilger",
  },
  {
    tag: "170 BPM",
    tone: "acid",
    label: 'NOBIS23 — "Die Rache der Fraktale" & SHIFT23 VST3 Synthesizer im Sound-Lab anhören',
    href: "/#sound-lab",
  },
  {
    tag: "OPEN SOURCE",
    tone: "cyan",
    label: "5D Triad Forge, Multie CLI, Ableton 303 Studio & weitere GitHub-Repos quelloffen",
    href: "/#code",
  },
];

interface WerkstattLayoutProps {
  activeRoute: RouteKey;
  children: React.ReactNode;
}

type NavId =
  | "code"
  | "fintech"
  | "android-apps"
  | "sound-lab"
  | "plugins"
  | "anomalien"
  | "visual-lab";

export const WerkstattLayout: React.FC<WerkstattLayoutProps> = ({ activeRoute, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isFintechSubroute = activeRoute === "/abo-tilger" || activeRoute === "/offensiv-tilger";
  const [activeNav, setActiveNav] = useState<NavId | null>(
    isFintechSubroute ? "fintech" : null
  );

  useEffect(() => {
    if (isFintechSubroute) {
      setActiveNav("fintech");
      return;
    }
    if (typeof window === "undefined") return;

    const trackedIds: NavId[] = [
      "code",
      "fintech",
      "android-apps",
      "sound-lab",
      "visual-lab",
    ];

    const syncFromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (raw === "github") {
        setActiveNav("code");
      } else if (raw === "digital-vault") {
        setActiveNav("sound-lab");
      } else if (raw === "b2b-ai" || raw === "architektur-log") {
        setActiveNav("visual-lab");
      } else if ((trackedIds as string[]).includes(raw)) {
        setActiveNav(raw as NavId);
      }
    };

    const onScroll = () => {
      const triggerY = window.scrollY + 190;
      let current: NavId | null = null;
      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      if (current) {
        setActiveNav(current);
      } else if (window.scrollY < 160 && !window.location.hash) {
        setActiveNav(null);
      }
    };

    syncFromHash();
    onScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeRoute, isFintechSubroute]);

  const navItems: {
    id: NavId;
    title: string;
    href: string;
  }[] = [
    {
      id: "code",
      title: "Portals & Code",
      href: activeRoute === "/" ? "#code" : "/#code",
    },
    {
      id: "fintech",
      title: "Rechner",
      href: activeRoute === "/" ? "#fintech" : "/abo-tilger",
    },
    {
      id: "android-apps",
      title: "Apps",
      href: activeRoute === "/" ? "#android-apps" : "/#android-apps",
    },
    {
      id: "sound-lab",
      title: "Musik",
      href: activeRoute === "/" ? "#sound-lab" : "/#sound-lab",
    },
    {
      id: "plugins",
      title: "Plugins",
      href: "/plugins",
    },
    {
      id: "anomalien",
      title: "Anomalien",
      href: "/anomalien",
    },
    {
      id: "visual-lab",
      title: "Bilder & Labs",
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

  const contactHref = `mailto:${MICROFLOW_CONTACT.inquiryEmail}`;

  return (
    <>
      <a className="skip-link" href="#main">
        Zum Hauptinhalt springen
      </a>

      {/* Globaler Werkstatt-Status / Aktuelle Highlights Ticker */}
      <div className="status-ticker" role="region" aria-label="Werkstatt-Status und Direktlinks">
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

      {/* Einheitliche Hauptnavigation: Alle Bereiche direkt erreichbar */}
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
              const isActive = activeNav === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`w-nav-link whitespace-nowrap shrink-0 ${isActive ? "active" : ""}`}
                    onClick={() => {
                      setActiveNav(item.id);
                      setMobileOpen(false);
                    }}
                  >
                    <span className="w-nav-label">{item.title}</span>
                  </a>
                </li>
              );
            })}
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href={AI_PORTALS_FEATURE.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan"
                style={{ width: "100%" }}
                onClick={() => setMobileOpen(false)}
              >
                <span>AI-Portals (471 Welten)</span>
                <ArrowUpRight size={14} />
              </a>
            </li>
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href="/kitchen-buecher"
                className="w-nav-cta whitespace-nowrap shrink-0"
                onClick={() => setMobileOpen(false)}
              >
                <span>10 Kitchen-Bücher (Shop)</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>

          <div className="w-nav-right">
            <a
              href="/kitchen-buecher"
              className="w-nav-cta w-nav-desktop-cta whitespace-nowrap shrink-0"
            >
              <span>Kitchen-Bücher</span>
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

      {/* Einheitlicher Werkstatt-Footer */}
      <footer className="w-footer">
        <div className="w-wrap">
          <div className="w-footer-grid">
            <div>
              <a href="/" className="w-brand" style={{ marginBottom: 10 }}>
                <span className="w-brand-mark" aria-hidden="true" />
                <span>NOBIS23</span>
                <span className="w-brand-sub">WERKSTATT</span>
              </a>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", maxWidth: 320 }}>
                Werkstatt aus Tirol: spielbare 3D-Welten &amp; Open-Source-Code auf GitHub,
                kostenlose Finanz-Rechner, werbefreie Android-Apps, 170-BPM-Tekno und die 10
                Kitchen-Bücher.
              </p>
              <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)", marginTop: 14 }}>
                Paul Feichtinger · Tirol, Österreich ·{" "}
                <a href={contactHref} style={{ color: "var(--muted)" }}>
                  {MICROFLOW_CONTACT.inquiryEmail}
                </a>
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--dim)",
                  marginTop: 8,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 10px",
                }}
              >
                <a href="https://www.instagram.com/nob_is23/" target="_blank" rel="me noopener noreferrer" style={{ color: "var(--muted)" }}>
                  Instagram (@nob_is23)
                </a>
                <span aria-hidden="true">·</span>
                <a href="https://x.com/nob_is23" target="_blank" rel="me noopener noreferrer" style={{ color: "var(--muted)" }}>
                  X (@nob_is23)
                </a>
                <span aria-hidden="true">·</span>
                <a href="https://www.youtube.com/@nobis23" target="_blank" rel="me noopener noreferrer" style={{ color: "var(--muted)" }}>
                  YouTube
                </a>
                <span aria-hidden="true">·</span>
                <a href="https://bsky.app/profile/nobis23.bsky.social" target="_blank" rel="me noopener noreferrer" style={{ color: "var(--muted)" }}>
                  Bluesky
                </a>
              </div>
            </div>

            <div className="w-footer-col">
              <h3>Portals &amp; GitHub</h3>
              <ul>
                <li>
                  <a href={AI_PORTALS_FEATURE.liveUrl} target="_blank" rel="noopener noreferrer">
                    AI-Portals (471 Welten 3D)
                  </a>
                </li>
                <li>
                  <a href={AI_PORTALS_FEATURE.mode2dUrl} target="_blank" rel="noopener noreferrer">
                    AI-Portals 2D (?pkm=1)
                  </a>
                </li>
                <li><a href="/portal-gun">AI-Portals Details &amp; Video</a></li>
                <li><a href="/#code">Alle Open-Source-Repos</a></li>
                <li>
                  <a href={GITHUB_PROFILE_PAUL_URL} target="_blank" rel="me noopener noreferrer">
                    GitHub (@paul1064)
                  </a>
                </li>
                <li>
                  <a href="https://nobis23-werkstatt.github.io/si-algo/" target="_blank" rel="noopener noreferrer">
                    5D Triad Forge v4.0
                  </a>
                </li>
                <li>
                  <a href="https://nobis23-werkstatt.github.io/multie/" target="_blank" rel="noopener noreferrer">
                    Multie CLI-Orchester
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>Shop, Rechner &amp; Apps</h3>
              <ul>
                <li><a href="/kitchen-buecher">Die 10 Kitchen-Bücher (ab 10 €)</a></li>
                {GUMROAD_LIVE && (
                  <li>
                    <a href={GUMROAD_SHOP_URL} target="_blank" rel="noopener noreferrer">
                      Gumroad-Shop (PDF-Downloads)
                    </a>
                  </li>
                )}
                <li><a href="/abo-tilger">Abo-Tilger (Fixkosten-Rechner)</a></li>
                <li><a href="/offensiv-tilger">Offensiv-Tilger (Schulden-Rechner)</a></li>
                <li><a href="/#android-apps">Android-Apps (Google Play)</a></li>
                <li>
                  <a href="https://wonder-engine.paul-live.workers.dev/" target="_blank" rel="noopener noreferrer">
                    Wonder Engine Web-PWA
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>Musik, Wissen &amp; Recht</h3>
              <ul>
                <li><a href="/#sound-lab">170 BPM Acid &amp; Sound-Lab</a></li>
                <li><a href="/plugins">SHIFT23 &amp; SHIFT23 FX (VST3)</a></li>
                <li><a href="/anomalien">Feldlabor Anomalien (6 Akten)</a></li>
                <li><a href="/#visual-lab">Anime-Bilder &amp; Labs</a></li>
                <li><a href="https://soundcloud.com/nobis23" target="_blank" rel="me noopener noreferrer">SoundCloud (NOBIS23)</a></li>
                <li><a href="https://www.youtube.com/@nobis23" target="_blank" rel="me noopener noreferrer">YouTube (@nobis23)</a></li>
                <li><a href="https://open.spotify.com/artist/1O2GqCYVKuo2aYQOqmaZ01" target="_blank" rel="me noopener noreferrer">Spotify (NOBIS23)</a></li>
                <li><a href="https://open.spotify.com/artist/7at12xzRatvgeR29oi60it" target="_blank" rel="me noopener noreferrer">Spotify (Widerspruch23)</a></li>
                <li><a href="https://open.spotify.com/artist/6Wg761ae2Igsz1vbnQx4g3" target="_blank" rel="me noopener noreferrer">Spotify (MentalShift23)</a></li>
                <li><a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a></li>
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
            <span>© 2026 NOBIS23 Werkstatt · Paul Feichtinger</span>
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
