import React, { useEffect, useMemo, useRef, useState } from "react";
import { LabLink } from "../components/LabLink";
import {
  CheckSquare,
  Square,
  Smartphone,
  Tv,
  Cpu,
  Zap,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WerkstattLayout } from "../components/WerkstattLayout";
import { PartnerOfferSlot } from "../components/PartnerOfferSlot";
import { getAboTilgerFaqs } from "../seo/meta";
import {
  FINTECH_PWA_LINKS,
  GUMROAD_LIVE,
  PARTNER_OFFERS,
  SHOWCASE_MODE,
  buildMonetizedUrl,
  isPlaceholderUrl,
} from "../config/monetization.config";
import { localizePath, useLocale } from "../i18n/locale";

interface LeakPreset {
  id: string;
  group: "Streaming" | "Mobilfunk" | "Software" | "Strom/Internet";
  groupEn: string;
  label: string;
  labelEn: string;
  typicalMonthlyEur: number;
  optimizedMonthlyEur: number;
  leverHint: string;
  leverHintEn: string;
  defaultSelected: boolean;
}

const ABO_PRESETS: LeakPreset[] = [
  {
    id: "streaming-video",
    group: "Streaming",
    groupEn: "Streaming",
    label: "Parallel-Streaming (Netflix, Sport, Prime, Disney+)",
    labelEn: "Parallel video streaming (Netflix, Sports, Prime, Disney+)",
    typicalMonthlyEur: 38,
    optimizedMonthlyEur: 13,
    leverHint: "Monats-Rotation statt 4 Dauer-Abos parallel",
    leverHintEn: "Rotate one service per month instead of running 4 in parallel",
    defaultSelected: true,
  },
  {
    id: "streaming-audio",
    group: "Streaming",
    groupEn: "Streaming",
    label: "Musik-, Hörbuch- & Gaming-Pässe",
    labelEn: "Music, audiobook & gaming passes",
    typicalMonthlyEur: 24,
    optimizedMonthlyEur: 11,
    leverHint: "Duo-/Family-Bündelung & Karteileichen streichen",
    leverHintEn: "Use Duo/Family plans & cut unused idle passes",
    defaultSelected: false,
  },
  {
    id: "mobile-contract",
    group: "Mobilfunk",
    groupEn: "Mobile",
    label: "Mobilfunk-Altvertrag (inkl. abbezahltem Smartphone)",
    labelEn: "Legacy mobile plan (with an already paid-off phone)",
    typicalMonthlyEur: 45,
    optimizedMonthlyEur: 12,
    leverHint: "Günstigeren Tarif im selben Netz prüfen",
    leverHintEn: "Switch to a lean SIM-only tariff on the same network",
    defaultSelected: true,
  },
  {
    id: "software-cloud",
    group: "Software",
    groupEn: "Software",
    label: "Software, Cloud-Speicher & KI-Abos (SaaS)",
    labelEn: "Software, cloud storage & AI subscriptions (SaaS)",
    typicalMonthlyEur: 49,
    optimizedMonthlyEur: 19,
    leverHint: "Doppelte KI-/Design-Tools konsolidieren",
    leverHintEn: "Consolidate overlapping AI, cloud, and design tools",
    defaultSelected: true,
  },
  {
    id: "strom-tarif",
    group: "Strom/Internet",
    groupEn: "Power/Internet",
    label: "Strom-Grundversorgung / ungeprüfter Alt-Tarif",
    labelEn: "Default utility power tariff / unreviewed legacy rate",
    typicalMonthlyEur: 115,
    optimizedMonthlyEur: 82,
    leverHint: "Tarife vergleichen",
    leverHintEn: "Compare annual kWh rates & switching bonuses",
    defaultSelected: true,
  },
  {
    id: "internet-fiber",
    group: "Strom/Internet",
    groupEn: "Power/Internet",
    label: "DSL / Kabel / Glasfaser + Miet-Router-Aufschlag",
    labelEn: "DSL / Cable / Fiber + monthly rental router fee",
    typicalMonthlyEur: 54,
    optimizedMonthlyEur: 37,
    leverHint: "Vertrag prüfen, eigener Router",
    leverHintEn: "Review speed tier & use your own router",
    defaultSelected: false,
  },
];

function formatEur(val: number, locale: "de" | "en"): string {
  return (
    val.toLocaleString(locale === "en" ? "en-US" : "de-DE", { maximumFractionDigits: 0 }) + " €"
  );
}

export const AboTilgerPage: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);
  const faqs = getAboTilgerFaqs(locale);

  const [selectedIds, setSelectedIds] = useState<string[]>(
    ABO_PRESETS.filter((p) => p.defaultSelected).map((p) => p.id)
  );
  const [customExtraLeakMonthly, setCustomExtraLeakMonthly] = useState<number>(0);
  const annualRef = useRef<HTMLDivElement | null>(null);
  const cockpitRef = useRef<HTMLElement | null>(null);
  const [displayAnnual, setDisplayAnnual] = useState<number | null>(null);
  const prevAnnualRef = useRef<number | null>(null);

  const toggleAbo = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const metrics = useMemo(() => {
    const activeItems = ABO_PRESETS.filter((p) => selectedIds.includes(p.id));
    const currentMonthly =
      activeItems.reduce((sum, item) => sum + item.typicalMonthlyEur, 0) + customExtraLeakMonthly;
    const optimizedMonthly = activeItems.reduce((sum, item) => sum + item.optimizedMonthlyEur, 0);
    const monthlySavings = Math.max(0, currentMonthly - optimizedMonthly);
    const annualSavings = monthlySavings * 12;
    const fiveYearCompound = Math.round(monthlySavings * 68.0);

    return {
      activeCount: activeItems.length,
      currentMonthly,
      optimizedMonthly,
      monthlySavings,
      annualSavings,
      fiveYearCompound,
    };
  }, [selectedIds, customExtraLeakMonthly]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const target = metrics.annualSavings;
    if (prevAnnualRef.current === null) {
      prevAnnualRef.current = target;
      setDisplayAnnual(target);
      return;
    }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      prevAnnualRef.current = target;
      setDisplayAnnual(target);
      return;
    }

    const state = { val: prevAnnualRef.current };
    prevAnnualRef.current = target;
    let cancelled = false;

    import("animejs")
      .then(({ animate }) => {
        if (cancelled) return;
        animate(state, {
          val: target,
          duration: 420,
          ease: "outExpo",
          onUpdate: () => {
            if (!cancelled) setDisplayAnnual(Math.round(state.val));
          },
        });
        if (cockpitRef.current) {
          animate(cockpitRef.current, {
            scale: [1, 1.015, 1],
            duration: 280,
            ease: "outQuad",
          });
        }
      })
      .catch(() => {
        if (!cancelled) setDisplayAnnual(target);
      });

    return () => {
      cancelled = true;
    };
  }, [metrics.annualSavings]);

  const pwaHref = buildMonetizedUrl(FINTECH_PWA_LINKS.aboTilgerPwaUrl, {
    campaign: "abo_tilger_route",
    content: "hero_cockpit_cta",
  });

  const groupIcon = (group: LeakPreset["group"]) => {
    switch (group) {
      case "Streaming":
        return <Tv size={14} color="var(--magenta)" />;
      case "Mobilfunk":
        return <Smartphone size={14} color="var(--cyan)" />;
      case "Software":
        return <Cpu size={14} color="var(--acid)" />;
      case "Strom/Internet":
        return <Zap size={14} color="var(--amber)" />;
    }
  };

  return (
    <WerkstattLayout activeRoute="/abo-tilger">
      <section className="w-section" style={{ borderTop: 0, paddingTop: 26 }}>
        <div className="w-wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--dim)" }}>
              <a href={lp("/")} style={{ color: "var(--muted)" }}>
                {isEn ? "← NOBIS23 Studio" : "← NOBIS23 Werkstatt"}
              </a>{" "}
              / {isEn ? "02 · Browser Tools" : "02 · Browser-Tools"} /{" "}
              <span style={{ color: "var(--text)" }}>
                {isEn ? "Subscription Calculator" : "Abo-Tilger"}
              </span>
            </div>
            <div
              style={{ display: "flex", gap: 6, flexWrap: "wrap" }}
              role="navigation"
              aria-label={isEn ? "Switch browser tool" : "Rechner wechseln"}
            >
              <a href={lp("/ai-studio")} className="btn-ghost">
                AI-Studio
              </a>
              <a href={lp("/abo-tilger")} aria-current="page" className="btn-ghost active">
                {isEn ? "Subscription Leak" : "Abo-Tilger"}
              </a>
              <a href={lp("/offensiv-tilger")} className="btn-ghost">
                {isEn ? "Debt Payoff" : "Offensiv-Tilger"}
              </a>
            </div>
          </div>

          <div className="w-section-head" style={{ marginBottom: 20 }}>
            <div>
              <h1 className="w-section-title" style={{ marginTop: 0 }}>
                {isEn
                  ? "Subscription Leak Calculator: What do recurring plans really cost per year?"
                  : "Abo-Tilger: Was kosten laufende Verträge im Jahr?"}
              </h1>
              <p className="w-section-sub" style={{ marginTop: 6 }}>
                {isEn
                  ? "Check your active recurring contracts across streaming, mobile, software, and power/internet. See your realistic monthly, annual, and 5-year savings right away."
                  : "Markiere deine Verträge aus Streaming, Mobilfunk, Software und Strom/Internet. Du siehst sofort dein Einsparpotenzial pro Monat, Jahr und über 5 Jahre."}
              </p>
            </div>
            <LabLink
              soonLabel={
                isEn
                  ? "Financial Freedom Cockpit · coming soon"
                  : "Financial Freedom Cockpit · kommt bald"
              }
              href={pwaHref}
              className="btn-outline"
            >
              <span>Financial Freedom Cockpit</span>
              <ArrowUpRight size={14} />
            </LabLink>
          </div>

          <div className="calc-grid">
            <div className="w-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <span className="badge-chip acid">
                  {isEn
                    ? "Step 1 · Select your subscriptions & recurring plans"
                    : "Schritt 1 · Wähle deine Abos und Verträge"}
                </span>
                <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                  {isEn
                    ? `${metrics.activeCount} categories active`
                    : `${metrics.activeCount} Bereiche gewählt`}
                </span>
              </div>

              <div className="abo-toggle-grid">
                {ABO_PRESETS.map((preset) => {
                  const selected = selectedIds.includes(preset.id);
                  const diff = preset.typicalMonthlyEur - preset.optimizedMonthlyEur;

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      className={`abo-item-btn ${selected ? "selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => toggleAbo(preset.id)}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          width: "100%",
                          alignItems: "center",
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: "0.69rem",
                            color: "var(--muted)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          {groupIcon(preset.group)}
                          {isEn ? preset.groupEn : preset.group}
                        </span>
                        {selected ? (
                          <CheckSquare size={16} color="var(--acid)" />
                        ) : (
                          <Square size={16} color="var(--dim)" />
                        )}
                      </div>

                      <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text)" }}>
                        {isEn ? preset.labelEn : preset.label}
                      </div>

                      <div style={{ fontSize: "0.77rem", color: "var(--muted)" }}>
                        {isEn ? preset.leverHintEn : preset.leverHint}
                      </div>

                      <div
                        className="font-mono"
                        style={{
                          marginTop: 4,
                          paddingTop: 6,
                          borderTop: "1px solid var(--line)",
                          width: "100%",
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "0.72rem",
                        }}
                      >
                        <span style={{ color: "var(--dim)" }}>
                          {isEn
                            ? `Now: ~${preset.typicalMonthlyEur} €/mo`
                            : `Ist: ~${preset.typicalMonthlyEur} €/M`}
                        </span>
                        <span
                          style={{ color: selected ? "var(--acid)" : "var(--muted)", fontWeight: 700 }}
                        >
                          {isEn ? `Leak: −${diff} €/mo` : `Leck: −${diff} €/M`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 6,
                  padding: "14px 16px",
                  background: "#07090d",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.84rem",
                    marginBottom: 6,
                  }}
                >
                  <span>
                    {isEn
                      ? "Other small forgotten subscriptions (gym, apps, boxes, magazines)"
                      : "Sonstige vergessene Klein-Abos (Fitness, Apps, Boxen, Zeitschriften)"}
                  </span>
                  <strong className="font-mono" style={{ color: "var(--acid)" }}>
                    {customExtraLeakMonthly} € / {isEn ? "month" : "Monat"}
                  </strong>
                </div>
                <input
                  type="range"
                  className="range-input"
                  min={0}
                  max={120}
                  step={5}
                  value={customExtraLeakMonthly}
                  onChange={(e) => setCustomExtraLeakMonthly(Number(e.target.value))}
                />
              </div>
            </div>

            <aside ref={cockpitRef} className="w-card featured" aria-live="polite">
              <span className="badge-chip acid">
                <Sparkles size={12} /> {isEn ? "Sample Projection" : "Beispielrechnung"}
              </span>

              <div>
                <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                  {isEn ? "Potential annual cash freed up:" : "So viel könnte im Jahr übrig bleiben:"}
                </div>
                <div
                  ref={annualRef}
                  className="font-display"
                  style={{
                    fontSize: "clamp(2.8rem, 5vw, 4rem)",
                    lineHeight: 0.95,
                    color: "var(--acid)",
                    marginTop: 6,
                  }}
                >
                  {formatEur(displayAnnual ?? metrics.annualSavings, locale)} /{" "}
                  {isEn ? "YEAR" : "JAHR"}
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: "0.82rem", color: "var(--text)", marginTop: 6 }}
                >
                  {isEn ? (
                    <>
                      = <strong>{formatEur(metrics.monthlySavings, locale)}</strong> per month once
                      trimmed
                    </>
                  ) : (
                    <>
                      = <strong>{formatEur(metrics.monthlySavings, locale)}</strong> im Monat,
                      sobald die Verträge umgestellt sind
                    </>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  padding: "14px",
                  background: "#07090d",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                    {isEn ? "Current spend" : "Kosten im Beispiel"}
                  </div>
                  <div className="font-mono" style={{ fontSize: "1rem", fontWeight: 700 }}>
                    {formatEur(metrics.currentMonthly, locale)} / {isEn ? "mo" : "M"}
                  </div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                    {isEn ? "Optimized spend" : "Das könntest du zahlen"}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "1rem", fontWeight: 700, color: "var(--cyan)" }}
                  >
                    {formatEur(metrics.optimizedMonthly, locale)} / {isEn ? "mo" : "M"}
                  </div>
                </div>
                <div style={{ gridColumn: "1 / -1", paddingTop: 8, borderTop: "1px solid var(--line)" }}>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                    {isEn
                      ? "Over 5 years (compounded at 5% p.a.)"
                      : "In fünf Jahren (mit 5 % Zinsen gerechnet)"}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--acid)" }}
                  >
                    +{formatEur(metrics.fiveYearCompound, locale)}{" "}
                    {isEn ? "kept in your pocket" : "mehr auf dem Konto"}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                <LabLink
                  soonLabel={
                    isEn
                      ? "Financial Freedom Cockpit · coming soon"
                      : "Financial Freedom Cockpit · kommt bald"
                  }
                  href={pwaHref}
                  className="btn-acid"
                >
                  <span>
                    {isEn
                      ? "Open Financial Freedom Cockpit"
                      : "Financial Freedom Cockpit öffnen (eigener Rechner)"}
                  </span>
                  <ArrowUpRight size={15} />
                </LabLink>

                <a
                  href={`${lp("/offensiv-tilger")}#extra=${metrics.monthlySavings}`}
                  className="btn-cyan"
                >
                  <span>
                    {isEn
                      ? `Send ${formatEur(metrics.monthlySavings, locale)}/mo to Debt Simulator`
                      : `${formatEur(metrics.monthlySavings, locale)}/Monat in den Schulden-Rechner mitnehmen`}
                  </span>
                  <ArrowRight size={15} />
                </a>

                {!SHOWCASE_MODE &&
                  PARTNER_OFFERS.some(
                    (o) =>
                      ["energy-internet", "mobile-stream", "cashback-account"].includes(o.category) &&
                      !isPlaceholderUrl(o.affiliateUrl)
                  ) && (
                    <a href="#wechsel-slots" className="btn-outline">
                      {isEn
                        ? "View switching bonuses below ↓"
                        : "Passende Wechsel-Boni unten abrufen ↓"}
                    </a>
                  )}

                {GUMROAD_LIVE && !SHOWCASE_MODE && (
                  <a href={isEn ? lp("/kitchen-buecher") : "/shop"} className="btn-outline">
                    <span>
                      {isEn
                        ? "Studio Store: books, plugins & studio tools (from 9 €) →"
                        : "Werkstatt-Shop: Bücher, Plugins & Studio (ab 9 €) →"}
                    </span>
                  </a>
                )}
              </div>

              <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                {isEn
                  ? "No bank login. Everything runs locally in your browser. Numbers are illustrative benchmarks or your own inputs — not financial advice."
                  : "Kein Bank-Login. Gerechnet wird nur in deinem Browser. Alle Zahlen sind Beispielwerte oder deine eigenen Eingaben. Das ist keine Finanz- oder Schuldnerberatung."}
              </p>
            </aside>
          </div>

          <PartnerOfferSlot
            categories={["energy-internet", "mobile-stream", "cashback-account"]}
            campaign="abo_tilger_slots"
            title={
              isEn
                ? "Direct Switching Slots with Welcome Bonus & Cashback"
                : "Direkte Wechsel-Slots mit Sofortbonus & Cashback"
            }
            subtitle={
              isEn
                ? "Tackle the biggest recurring levers (power/internet & mobile) in minutes and park the monthly difference in a dedicated savings or payoff sub-account."
                : "Setze die größten Hebel (Strom/Internet & Mobilfunk) in wenigen Minuten um und parke die Differenz auf einem dedizierten Rücklagen-/Tilgungskonto."
            }
          />

          <div className="w-card" style={{ marginTop: 28, gap: 12 }}>
            <div className="kicker-line">
              {isEn ? "Frequently Asked Questions" : "Häufige Fragen zum Abo-Tilger"}
            </div>
            <h2 className="font-display" style={{ fontSize: "1.65rem" }}>
              {isEn
                ? "Understanding Fixed Costs & Subscription Leaks"
                : "Fixkosten & Abo-Lecks verstehen"}
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  style={{
                    background: "#07090d",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                    padding: "12px 14px",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "var(--text)",
                    }}
                  >
                    {faq.question}
                  </summary>
                  <p
                    style={{
                      color: "var(--muted)",
                      fontSize: "0.88rem",
                      marginTop: 8,
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </WerkstattLayout>
  );
};
