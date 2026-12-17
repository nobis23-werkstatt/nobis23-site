import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles, Mail } from "lucide-react";
import type { RouteKey } from "../seo/meta";
import {
  GUMROAD_LIVE,
  GUMROAD_SHOP_URL,
  GUMROAD_SUBSCRIBE_URL,
  MICROFLOW_CONTACT,
} from "../config/monetization.config";
import {
  AI_PORTALS_FEATURE,
  GITHUB_PROFILE_PAUL_URL,
} from "../config/repos.config";

interface WerkstattLayoutProps {
  activeRoute: RouteKey;
  children: React.ReactNode;
}

export type SectorNavId = "ai-code" | "tools" | "sound" | "books";

export const WerkstattLayout: React.FC<WerkstattLayoutProps> = ({ activeRoute, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isToolsSubroute = activeRoute === "/abo-tilger" || activeRoute === "/offensiv-tilger";
  const isAiCodeSubroute = activeRoute === "/ai-studio";

  const [activeNav, setActiveNav] = useState<SectorNavId | null>(
    isToolsSubroute ? "tools" : isAiCodeSubroute ? "ai-code" : null
  );

  useEffect(() => {
    if (isToolsSubroute) {
      setActiveNav("tools");
      return;
    }
    if (isAiCodeSubroute) {
      setActiveNav("ai-code");
      return;
    }
    if (typeof window === "undefined") return;

    const mapHashToSector = (raw: string): SectorNavId | null => {
      if (raw === "code" || raw === "github" || raw === "b2b-ai" || raw === "architektur-log") {
        return "ai-code";
      }
      if (raw === "fintech" || raw === "android-apps") {
        return "tools";
      }
      if (raw === "sound-lab" || raw === "digital-vault") {
        return "sound";
      }
      if (raw === "visual-lab" || raw === "archiv") {
        return "books";
      }
      return null;
    };

    const syncFromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      const mapped = mapHashToSector(raw);
      if (mapped) setActiveNav(mapped);
    };

    const onScroll = () => {
      const triggerY = window.scrollY + 180;
      const anchors: { id: string; sector: SectorNavId }[] = [
        { id: "code", sector: "ai-code" },
        { id: "fintech", sector: "tools" },
        { id: "sound-lab", sector: "sound" },
        { id: "visual-lab", sector: "books" },
      ];
      let current: SectorNavId | null = null;
      for (const a of anchors) {
        const el = document.getElementById(a.id);
        if (el && el.offsetParent !== null && el.offsetTop <= triggerY) {
          current = a.sector;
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
  }, [activeRoute, isToolsSubroute, isAiCodeSubroute]);

  const navItems: {
    id: SectorNavId;
    num: string;
    title: string;
    href: string;
  }[] = [
    {
      id: "ai-code",
      num: "01",
      title: "AI & Code",
      href: activeRoute === "/" ? "#code" : "/#code",
    },
    {
      id: "tools",
      num: "02",
      title: "Browser-Tools",
      href: activeRoute === "/" ? "#fintech" : "/abo-tilger",
    },
    {
      id: "sound",
      num: "03",
      title: "Sound & VST3",
      href: activeRoute === "/" ? "#sound-lab" : "/#sound-lab",
    },
    {
      id: "books",
      num: "04",
      title: "Bücher & Archiv",
      href: activeRoute === "/" ? "#visual-lab" : "/kitchen-buecher",
    },
  ];

  const contactHref = `mailto:${MICROFLOW_CONTACT.inquiryEmail}`;
  const headerCtaHref = GUMROAD_LIVE
    ? activeRoute === "/"
      ? "#shop-highlights"
      : "/kitchen-buecher"
    : activeRoute === "/ai-studio"
      ? "/kitchen-buecher"
      : "/ai-studio";
  const headerCtaLabel = GUMROAD_LIVE
    ? "Shop (ab 9 €)"
    : activeRoute === "/ai-studio"
      ? "Kitchen-Bücher"
      : "AI-Studio";

  return (
    <>
      <a className="skip-link" href="#main">
        Zum Hauptinhalt springen
      </a>

      {/* Ruhige, fokussierte Studio-Navigation mit 4 klaren Sektoren */}
      <nav className="w-nav" aria-label="Hauptnavigation">
        <div className="w-wrap w-nav-bar">
          <div className="w-nav-left">
            <a
              href="/"
              className="w-brand whitespace-nowrap shrink-0"
              aria-label="NOBIS23 Werkstatt Startseite"
            >
              <span className="w-brand-dot shrink-0" aria-hidden="true" />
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
                    onClick={(e) => {
                      setActiveNav(item.id);
                      setMobileOpen(false);
                      if (activeRoute === "/" && item.href.startsWith("#")) {
                        e.preventDefault();
                        const hash = item.href.slice(1);
                        window.history.replaceState(null, "", item.href);
                        window.dispatchEvent(
                          new CustomEvent("n23:navigate-sector", {
                            detail: { sector: item.id, hash },
                          })
                        );
                      }
                    }}
                  >
                    <span className="w-nav-num">{item.num}</span>
                    <span className="w-nav-label">{item.title}</span>
                  </a>
                </li>
              );
            })}
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href="/ai-studio"
                className="w-nav-cta whitespace-nowrap shrink-0"
                onClick={() => setMobileOpen(false)}
              >
                <Sparkles size={13} />
                <span>AI-Studio (llms.txt &amp; Agents)</span>
              </a>
            </li>
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href="/kitchen-buecher"
                className="btn-outline"
                style={{ width: "100%" }}
                onClick={() => setMobileOpen(false)}
              >
                <span>15 Kitchen-Bücher &amp; Bundles</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>

          <div className="w-nav-right">
            <a
              href={headerCtaHref}
              className="w-nav-cta w-nav-desktop-cta whitespace-nowrap shrink-0"
            >
              <span>{headerCtaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              className="w-mobile-btn"
              aria-expanded={mobileOpen}
              aria-controls="w-nav-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={15} /> : <Menu size={15} />}
              <span>{mobileOpen ? "Schließen" : "Menü"}</span>
            </button>
          </div>
        </div>
      </nav>

      <main id="main">{children}</main>

      {/* Ruhige Werkstatt-Dispatch / Gumroad-Subscribe-Leiste (0 Dritt-Skripte bis zum Klick) */}
      <section
        aria-label="Werkstatt-Updates per E-Mail"
        style={{
          borderTop: "1px solid var(--line)",
          background: "rgba(14, 17, 23, 0.72)",
          padding: "26px 0",
        }}
      >
        <div
          className="w-wrap"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px 24px",
          }}
        >
          <div style={{ maxWidth: 680 }}>
            <div className="font-mono" style={{ fontSize: "0.69rem", color: "var(--acid)", letterSpacing: "0.06em" }}>
              00 // WERKSTATT-DISPATCH · 0 SPAM · KEIN TRACKING
            </div>
            <div className="font-display" style={{ fontSize: "1.12rem", marginTop: 4 }}>
              Neue Browser-Tools, Open-Source-Releases, 170-BPM-Vinyl &amp; Bücher direkt ins Postfach
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: 3 }}>
              Kurze E-Mail nur wenn etwas Echtes fertig ist — Versand &amp; 1-Klick-Abmeldung über Gumroad.
            </p>
          </div>
          <a
            href={GUMROAD_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Mail size={14} />
            <span>Updates abonnieren</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Ruhiger, übersichtlicher 4-Sektoren-Footer */}
      <footer className="w-footer">
        <div className="w-wrap">
          <div className="w-footer-grid">
            <div>
              <a href="/" className="w-brand" style={{ marginBottom: 12 }}>
                <span className="w-brand-dot" aria-hidden="true" />
                <span>NOBIS23</span>
                <span className="w-brand-sub">WERKSTATT</span>
              </a>
              <p style={{ color: "var(--muted)", fontSize: "0.87rem", maxWidth: 310, lineHeight: 1.6 }}>
                Unabhängige Software- und Sound-Werkstatt aus Tirol: KI-Entwicklerwerkzeuge,
                spielbare 3D-Welten, Offline-Rechner, 170-BPM-Tekno und Praxis-Bücher.
              </p>
              <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)", marginTop: 16 }}>
                Paul Feichtinger · Tirol, AT ·{" "}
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
                <a
                  href="https://x.com/nob_is23"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  X (@nob_is23)
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.instagram.com/nob_is23/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  Instagram
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.youtube.com/@nobis23"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  YouTube
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://bsky.app/profile/nobis23.bsky.social"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  Bluesky
                </a>
              </div>
            </div>

            <div className="w-footer-col">
              <h3>01 · AI &amp; Code</h3>
              <ul>
                <li>
                  <a href="/ai-studio">AI-Studio (llms.txt &amp; AGENTS.md)</a>
                </li>
                <li>
                  <a href={AI_PORTALS_FEATURE.liveUrl} target="_blank" rel="noopener noreferrer">
                    AI-Portals 3D (471 Welten) <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                  </a>
                </li>
                <li>
                  <a href={AI_PORTALS_FEATURE.mode2dUrl} target="_blank" rel="noopener noreferrer">
                    AI-Portals 2D (?pkm=1)
                  </a>
                </li>
                <li>
                  <a href="/portal-gun">AI-Portals Details &amp; Video</a>
                </li>
                <li>
                  <a href="/#code">Alle GitHub-Repositories</a>
                </li>
                <li>
                  <a href={GITHUB_PROFILE_PAUL_URL} target="_blank" rel="me noopener noreferrer">
                    GitHub (@paul1064)
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>02 · Tools &amp; Sound</h3>
              <ul>
                <li><a href="/abo-tilger">Abo-Tilger Rechner</a></li>
                <li><a href="/offensiv-tilger">Offensiv-Tilger Rechner</a></li>
                <li>
                  <a href="https://paul1064.github.io/pce-neon/" target="_blank" rel="noopener noreferrer">
                    Personal Cashflow PWA
                  </a>
                </li>
                <li><a href="/#android-apps">Android-Apps (Google Play)</a></li>
                <li><a href="/#sound-lab">170 BPM Sound-Lab</a></li>
                <li><a href="/plugins">SHIFT23 &amp; SHIFT23 FX (VST3)</a></li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>04 · Bücher &amp; Rechtliches</h3>
              <ul>
                <li><a href="/kitchen-buecher">15 Kitchen-Bücher &amp; Bundles</a></li>
                {GUMROAD_LIVE && (
                  <li>
                    <a href={GUMROAD_SHOP_URL} target="_blank" rel="noopener noreferrer">
                      Gumroad-Shop <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                    </a>
                  </li>
                )}
                <li>
                  <a href={GUMROAD_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
                    E-Mail-Updates abonnieren <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                  </a>
                </li>
                <li><a href="/anomalien">Feldlabor Anomalien (6 Akten)</a></li>
                <li><a href="/llms.txt">llms.txt (KI-Übersicht)</a></li>
                <li><a href="/impressum">Impressum</a></li>
                <li><a href="/datenschutz">Datenschutz (0 Cookies)</a></li>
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
              fontSize: "0.71rem",
              color: "var(--dim)",
            }}
          >
            <span>© {new Date().getFullYear()} NOBIS23 Werkstatt · Paul Feichtinger</span>
            <span>0 Tracking-Cookies · Lokale Browser-Ausführung · Tirol</span>
          </div>
        </div>
      </footer>
    </>
  );
};
