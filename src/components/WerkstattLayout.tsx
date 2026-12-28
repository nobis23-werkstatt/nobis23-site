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
import { getLanguagePairPaths, localizePath, useLocale } from "../i18n/locale";
import { StartupFameBadge } from "./StartupFameBadge";

interface WerkstattLayoutProps {
  activeRoute: RouteKey;
  children: React.ReactNode;
}

export type SectorNavId = "ai-code" | "tools" | "sound" | "books";

export const WerkstattLayout: React.FC<WerkstattLayoutProps> = ({ activeRoute, children }) => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);
  const langPair = getLanguagePairPaths(activeRoute);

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

    const anchors: { id: string; sector: SectorNavId }[] = [
      { id: "code", sector: "ai-code" },
      { id: "fintech", sector: "tools" },
      { id: "sound-lab", sector: "sound" },
      { id: "visual-lab", sector: "books" },
    ];
    const idToSector = new Map(anchors.map((a) => [a.id, a.sector]));
    const visibleSectors = new Set<SectorNavId>();

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const sector = idToSector.get(entry.target.id);
            if (!sector) continue;
            if (entry.isIntersecting) visibleSectors.add(sector);
            else visibleSectors.delete(sector);
          }
          const topVisible = anchors.find((a) => visibleSectors.has(a.sector))?.sector ?? null;
          if (topVisible) {
            setActiveNav(topVisible);
          } else if (window.scrollY < 160 && !window.location.hash) {
            setActiveNav(null);
          }
        },
        { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
      );
      for (const a of anchors) {
        const el = document.getElementById(a.id);
        if (el) observer.observe(el);
      }
    }

    syncFromHash();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer?.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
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
      href: activeRoute === "/" ? "#code" : lp("/#code"),
    },
    {
      id: "tools",
      num: "02",
      title: isEn ? "Browser Tools" : "Browser-Tools",
      href: activeRoute === "/" ? "#fintech" : lp("/abo-tilger"),
    },
    {
      id: "sound",
      num: "03",
      title: "Sound & VST3",
      href: activeRoute === "/" ? "#sound-lab" : lp("/#sound-lab"),
    },
    {
      id: "books",
      num: "04",
      title: isEn ? "Books & Archive" : "Bücher & Archiv",
      href: lp("/kitchen-buecher"),
    },
  ];

  const contactHref = `mailto:${MICROFLOW_CONTACT.inquiryEmail}`;
  const headerCtaHref = GUMROAD_LIVE
    ? activeRoute === "/"
      ? "#shop-highlights"
      : isEn
        ? lp("/kitchen-buecher")
        : "/shop"
    : activeRoute === "/ai-studio"
      ? isEn
        ? lp("/kitchen-buecher")
        : "/shop"
      : lp("/ai-studio");
  const headerCtaLabel = GUMROAD_LIVE
    ? isEn
      ? "Shop (from 9 €)"
      : "Shop (ab 9 €)"
    : activeRoute === "/ai-studio"
      ? isEn
        ? "Kitchen Books"
        : "Kitchen-Bücher"
      : "AI-Studio";

  return (
    <>
      <a className="skip-link" href="#main">
        {isEn ? "Skip to main content" : "Zum Hauptinhalt springen"}
      </a>

      {/* Calm, focused 4-sector studio navigation with visible EN | DE language switcher */}
      <nav className="w-nav" aria-label={isEn ? "Primary" : "Hauptnavigation"}>
        <div className="w-wrap w-nav-bar">
          <div className="w-nav-left">
            <a
              href={lp("/")}
              className="w-brand whitespace-nowrap shrink-0"
              aria-label={isEn ? "NOBIS23 Studio Home" : "NOBIS23 Werkstatt Startseite"}
            >
              <img
                src="/favicon.svg"
                alt=""
                width={24}
                height={24}
                className="w-brand-mark shrink-0"
                aria-hidden="true"
              />
              <span>NOBIS23</span>
              <span className="w-brand-sub">{isEn ? "STUDIO" : "WERKSTATT"}</span>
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
            <li className="shrink-0">
              <a
                href={lp("/dsp")}
                className="w-nav-link whitespace-nowrap shrink-0"
                onClick={() => setMobileOpen(false)}
              >
                <span className="w-nav-label">{isEn ? "DSP & Free Pack" : "DSP & Free-Pack"}</span>
              </a>
            </li>
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href={lp("/ai-studio")}
                className="w-nav-cta whitespace-nowrap shrink-0"
                onClick={() => setMobileOpen(false)}
              >
                <Sparkles size={13} />
                <span>AI-Studio (llms.txt &amp; Agents)</span>
              </a>
            </li>
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href={lp("/plugins")}
                className="btn-outline"
                style={{ width: "100%" }}
                onClick={() => setMobileOpen(false)}
              >
                <span>{isEn ? "NOBIS23 DSP Suite & SHIFT23" : "NOBIS23 DSP Suite & SHIFT23"}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li className="w-nav-mobile-cta shrink-0">
              <a
                href={lp("/kitchen-buecher")}
                className="btn-outline"
                style={{ width: "100%" }}
                onClick={() => setMobileOpen(false)}
              >
                <span>{isEn ? "15 Kitchen Books & Bundles" : "15 Kitchen-Bücher & Bundles"}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>

          <div className="w-nav-right">
            <div
              className="w-lang-switch"
              role="group"
              aria-label={isEn ? "Switch language" : "Sprache wechseln"}
            >
              <a
                href={langPair.en}
                lang="en"
                hrefLang="en"
                data-set-lang="en"
                aria-current={isEn ? "page" : undefined}
                className={`w-lang-opt ${isEn ? "active" : ""}`}
              >
                EN
              </a>
              <a
                href={langPair.de}
                lang="de"
                hrefLang="de"
                data-set-lang="de"
                aria-current={!isEn ? "page" : undefined}
                className={`w-lang-opt ${!isEn ? "active" : ""}`}
              >
                DE
              </a>
            </div>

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
              <span>{mobileOpen ? (isEn ? "Close" : "Schließen") : isEn ? "Menu" : "Menü"}</span>
            </button>
          </div>
        </div>
      </nav>

      <main id="main">{children}</main>

      {/* Calm studio dispatch / Gumroad subscribe strip (0 third-party scripts until click) */}
      <section
        aria-label={isEn ? "Studio email updates" : "Werkstatt-Updates per E-Mail"}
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
              {isEn
                ? "00 // STUDIO DISPATCH · 0 SPAM · ZERO TRACKING"
                : "00 // WERKSTATT-DISPATCH · 0 SPAM · KEIN TRACKING"}
            </div>
            <div className="font-display" style={{ fontSize: "1.12rem", marginTop: 4 }}>
              {isEn
                ? "New browser tools, open-source drops, 170 BPM vinyl & VST3 releases straight to your inbox"
                : "Neue Browser-Tools, Open-Source-Releases, 170-BPM-Vinyl & Bücher direkt ins Postfach"}
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: 3 }}>
              {isEn
                ? "A short email only when something real ships — delivery & 1-click unsubscribe via Gumroad."
                : "Kurze E-Mail nur wenn etwas Echtes fertig ist — Versand & 1-Klick-Abmeldung über Gumroad."}
            </p>
          </div>
          <a
            href={GUMROAD_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Mail size={14} />
            <span>{isEn ? "Subscribe to updates" : "Updates abonnieren"}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* Calm, structured 4-sector footer */}
      <footer className="w-footer">
        <div className="w-wrap">
          <div className="w-footer-grid">
            <div>
              <a href={lp("/")} className="w-brand" style={{ marginBottom: 12 }}>
                <span className="w-brand-dot" aria-hidden="true" />
                <span>NOBIS23</span>
                <span className="w-brand-sub">{isEn ? "STUDIO" : "WERKSTATT"}</span>
              </a>
              <p style={{ color: "var(--muted)", fontSize: "0.87rem", maxWidth: 310, lineHeight: 1.6 }}>
                {isEn
                  ? "Independent software and sound studio in Tyrol, Austria: AI developer tools, playable 3D worlds, offline calculators, 170 BPM Tekno, VST3 plugins, and practical recipe books."
                  : "Unabhängige Software- und Sound-Werkstatt aus Tirol: KI-Entwicklerwerkzeuge, spielbare 3D-Welten, Offline-Rechner, 170-BPM-Tekno und Praxis-Bücher."}
              </p>
              <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)", marginTop: 16 }}>
                Paul Feichtinger · {isEn ? "Tyrol, Austria" : "Tirol, AT"} ·{" "}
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
                  href="https://ai.lounge.ai/@nobis23"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  AI Lounge
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.linkedin.com/in/paul-feichtinger/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  style={{ color: "var(--muted)" }}
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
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
              <StartupFameBadge className="startup-fame-badge-footer" />
            </div>

            <div className="w-footer-col">
              <h3>01 · AI &amp; Code</h3>
              <ul>
                <li>
                  <a href={lp("/ai-studio")}>AI-Studio (llms.txt &amp; AGENTS.md)</a>
                </li>
                <li>
                  <a href={AI_PORTALS_FEATURE.liveUrl} target="_blank" rel="noopener noreferrer">
                    {isEn ? "AI-Portals 3D (471 Worlds)" : "AI-Portals 3D (471 Welten)"}{" "}
                    <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                  </a>
                </li>
                <li>
                  <a href={AI_PORTALS_FEATURE.mode2dUrl} target="_blank" rel="noopener noreferrer">
                    AI-Portals 2D (?pkm=1)
                  </a>
                </li>
                <li>
                  <a href={lp("/portal-gun")}>
                    {isEn ? "AI-Portals Details & Video" : "AI-Portals Details & Video"}
                  </a>
                </li>
                <li>
                  <a href={lp("/#code")}>
                    {isEn ? "All GitHub Repositories" : "Alle GitHub-Repositories"}
                  </a>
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
                <li>
                  <a href={lp("/abo-tilger")}>
                    {isEn ? "Subscription Leak Calculator" : "Abo-Tilger Rechner"}
                  </a>
                </li>
                <li>
                  <a href={lp("/offensiv-tilger")}>
                    {isEn ? "Debt Payoff Simulator" : "Offensiv-Tilger Rechner"}
                  </a>
                </li>
                <li>
                  <a href="https://paul1064.github.io/pce-neon/" target="_blank" rel="noopener noreferrer">
                    Personal Cashflow PWA
                  </a>
                </li>
                <li>
                  <a href={lp("/#android-apps")}>
                    {isEn ? "Android Apps (Google Play)" : "Android-Apps (Google Play)"}
                  </a>
                </li>
                <li>
                  <a href={lp("/#sound-lab")}>170 BPM Sound-Lab</a>
                </li>
                <li>
                  <a href={lp("/dsp")}>
                    {isEn ? "DSP Suite listen & free pack" : "DSP Suite hören & Free-Pack"}
                  </a>
                </li>
                <li>
                  <a href={lp("/plugins")}>
                    {isEn ? "NOBIS23 DSP Suite & SHIFT23 (VST3)" : "SHIFT23 & SHIFT23 FX (VST3)"}
                  </a>
                </li>
              </ul>
            </div>

            <div className="w-footer-col">
              <h3>{isEn ? "04 · Books & Legal" : "04 · Bücher & Rechtliches"}</h3>
              <ul>
                <li>
                  <a href={isEn ? lp("/kitchen-buecher") : "/shop"}>
                    {isEn ? "Kitchen books & bundles" : "Shop: alle Produkte"}
                  </a>
                </li>
                <li>
                  <a href={lp("/kitchen-buecher")}>
                    {isEn ? "15 Kitchen Books & Bundles" : "15 Kitchen-Bücher & Bundles"}
                  </a>
                </li>
                {GUMROAD_LIVE && (
                  <li>
                    <a href={GUMROAD_SHOP_URL} target="_blank" rel="noopener noreferrer">
                      {isEn ? "Gumroad Store" : "Gumroad-Shop"}{" "}
                      <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                    </a>
                  </li>
                )}
                <li>
                  <a href={GUMROAD_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
                    {isEn ? "Subscribe to email updates" : "E-Mail-Updates abonnieren"}{" "}
                    <ArrowUpRight size={11} style={{ verticalAlign: "-1px" }} />
                  </a>
                </li>
                <li>
                  <a href={lp("/anomalien")}>
                    {isEn ? "Anomalies Field Lab (6 Dossiers)" : "Feldlabor Anomalien (6 Akten)"}
                  </a>
                </li>
                <li>
                  <a href={isEn ? "/en/pricing" : "/pricing"}>
                    {isEn ? "Pricing & Free Tier" : "Preise & Gratis-Stufe"}
                  </a>
                </li>
                <li>
                  <a href={lp("/faq")}>
                    {isEn ? "FAQ & Comparison" : "FAQ & Vergleich"}
                  </a>
                </li>
                <li>
                  <a href={isEn ? "/en/about" : "/about"}>
                    {isEn ? "About Paul Feichtinger / NOBIS23" : "Über uns / Paul Feichtinger"}
                  </a>
                </li>
                <li>
                  <a href={isEn ? "/llms-en.txt" : "/llms.txt"}>
                    {isEn ? "llms-en.txt (AI Context)" : "llms.txt (KI-Übersicht)"}
                  </a>
                </li>
                <li>
                  <a href={lp("/impressum")}>{isEn ? "Legal Notice / Imprint" : "Impressum"}</a>
                </li>
                <li>
                  <a href={lp("/datenschutz")}>
                    {isEn ? "Privacy Policy (0 Cookies)" : "Datenschutz (0 Cookies)"}
                  </a>
                </li>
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
            <span>
              {isEn
                ? "0 Tracking Cookies · Local Browser Execution · Tyrol, Austria"
                : "0 Tracking-Cookies · Lokale Browser-Ausführung · Tirol"}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
