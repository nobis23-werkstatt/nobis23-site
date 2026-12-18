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
import { ABO_TILGER_FAQS } from "../seo/meta";
import {
  FINTECH_PWA_LINKS,
  GUMROAD_LIVE,
  PARTNER_OFFERS,
  SHOWCASE_MODE,
  buildMonetizedUrl,
  isPlaceholderUrl,
} from "../config/monetization.config";

interface LeakPreset {
  id: string;
  group: "Streaming" | "Mobilfunk" | "Software" | "Strom/Internet";
  label: string;
  typicalMonthlyEur: number;
  optimizedMonthlyEur: number;
  leverHint: string;
  defaultSelected: boolean;
}

const ABO_PRESETS: LeakPreset[] = [
  {
    id: "streaming-video",
    group: "Streaming",
    label: "Parallel-Streaming (Netflix, Sport, Prime, Disney+)",
    typicalMonthlyEur: 38,
    optimizedMonthlyEur: 13,
    leverHint: "Monats-Rotation statt 4 Dauer-Abos parallel",
    defaultSelected: true,
  },
  {
    id: "streaming-audio",
    group: "Streaming",
    label: "Musik-, Hörbuch- & Gaming-Pässe",
    typicalMonthlyEur: 24,
    optimizedMonthlyEur: 11,
    leverHint: "Duo-/Family-Bündelung & Karteileichen streichen",
    defaultSelected: false,
  },
  {
    id: "mobile-contract",
    group: "Mobilfunk",
    label: "Mobilfunk-Altvertrag (inkl. abbezahltem Smartphone)",
    typicalMonthlyEur: 45,
    optimizedMonthlyEur: 12,
    leverHint: "Günstigeren Tarif im selben Netz prüfen",
    defaultSelected: true,
  },
  {
    id: "software-cloud",
    group: "Software",
    label: "Software, Cloud-Speicher & KI-Abos (SaaS)",
    typicalMonthlyEur: 49,
    optimizedMonthlyEur: 19,
    leverHint: "Doppelte KI-/Design-Tools konsolidieren",
    defaultSelected: true,
  },
  {
    id: "strom-tarif",
    group: "Strom/Internet",
    label: "Strom-Grundversorgung / ungeprüfter Alt-Tarif",
    typicalMonthlyEur: 115,
    optimizedMonthlyEur: 82,
    leverHint: "Tarife vergleichen",
    defaultSelected: true,
  },
  {
    id: "internet-fiber",
    group: "Strom/Internet",
    label: "DSL / Kabel / Glasfaser + Miet-Router-Aufschlag",
    typicalMonthlyEur: 54,
    optimizedMonthlyEur: 37,
    leverHint: "Vertrag prüfen, eigener Router",
    defaultSelected: false,
  },
];

function formatEur(val: number): string {
  return val.toLocaleString("de-DE", { maximumFractionDigits: 0 }) + " €";
}

export const AboTilgerPage: React.FC = () => {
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
    // 5-year compounded effect at 5% p.a. (or saved loan interest)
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

  // Smooth Anime.js v5 tween for Abo-Tilger savings counter & subtle pulse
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
              <a href="/" style={{ color: "var(--muted)" }}>← NOBIS23 Werkstatt</a> / 02 · Browser-Tools / <span style={{ color: "var(--text)" }}>Abo-Tilger</span>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }} role="navigation" aria-label="Rechner wechseln">
              <a href="/ai-studio" className="btn-ghost">
                AI-Studio
              </a>
              <a href="/abo-tilger" aria-current="page" className="btn-ghost active">
                Abo-Tilger
              </a>
              <a href="/offensiv-tilger" className="btn-ghost">
                Offensiv-Tilger
              </a>
            </div>
          </div>

          <div className="w-section-head" style={{ marginBottom: 20 }}>
            <div>
              <h1 className="w-section-title" style={{ marginTop: 0 }}>Abo-Tilger: Was kosten laufende Verträge im Jahr?</h1>
              <p className="w-section-sub" style={{ marginTop: 6 }}>
                Markiere deine Verträge aus Streaming, Mobilfunk, Software und Strom/Internet. Du
                siehst sofort dein Einsparpotenzial pro Monat, Jahr und über 5 Jahre.
              </p>
            </div>
            <LabLink soonLabel="Financial Freedom Cockpit · kommt bald" href={pwaHref}
              className="btn-outline"
            >
              <span>Financial Freedom Cockpit</span>
              <ArrowUpRight size={14} />
            </LabLink>
          </div>

          {/* Interaktiver Abo-Leck-Rechner */}
          <div className="calc-grid">
            <div className="w-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className="badge-chip acid">Schritt 1 · Wähle deine Abos und Verträge</span>
                <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                  {metrics.activeCount} Bereiche gewählt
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
                      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                        <span className="font-mono" style={{ fontSize: "0.69rem", color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                          {groupIcon(preset.group)}
                          {preset.group}
                        </span>
                        {selected ? (
                          <CheckSquare size={16} color="var(--acid)" />
                        ) : (
                          <Square size={16} color="var(--dim)" />
                        )}
                      </div>

                      <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text)" }}>
                        {preset.label}
                      </div>

                      <div style={{ fontSize: "0.77rem", color: "var(--muted)" }}>{preset.leverHint}</div>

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
                        <span style={{ color: "var(--dim)" }}>Ist: ~{preset.typicalMonthlyEur} €/M</span>
                        <span style={{ color: selected ? "var(--acid)" : "var(--muted)", fontWeight: 700 }}>
                          Leck: −{diff} €/M
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Individueller Feinregler */}
              <div
                style={{
                  marginTop: 6,
                  padding: "14px 16px",
                  background: "#07090d",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", marginBottom: 6 }}>
                  <span>Sonstige vergessene Klein-Abos (Fitness, Apps, Boxen, Zeitschriften)</span>
                  <strong className="font-mono" style={{ color: "var(--acid)" }}>
                    {customExtraLeakMonthly} € / Monat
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

            {/* Live Ergebnis-Board + PWA CTA */}
            <aside ref={cockpitRef} className="w-card featured" aria-live="polite">
              <span className="badge-chip acid">
                <Sparkles size={12} /> Beispielrechnung
              </span>

              <div>
                <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                  So viel könnte im Jahr übrig bleiben:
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
                  {formatEur(displayAnnual ?? metrics.annualSavings)} / JAHR
                </div>
                <div className="font-mono" style={{ fontSize: "0.82rem", color: "var(--text)", marginTop: 6 }}>
                  = <strong>{formatEur(metrics.monthlySavings)}</strong> im Monat, sobald die Verträge umgestellt sind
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
                    Kosten im Beispiel
                  </div>
                  <div className="font-mono" style={{ fontSize: "1rem", fontWeight: 700 }}>
                    {formatEur(metrics.currentMonthly)} / M
                  </div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                    Das könntest du zahlen
                  </div>
                  <div className="font-mono" style={{ fontSize: "1rem", fontWeight: 700, color: "var(--cyan)" }}>
                    {formatEur(metrics.optimizedMonthly)} / M
                  </div>
                </div>
                <div style={{ gridColumn: "1 / -1", paddingTop: 8, borderTop: "1px solid var(--line)" }}>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                    In fünf Jahren (mit 5 % Zinsen gerechnet)
                  </div>
                  <div className="font-mono" style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--acid)" }}>
                    +{formatEur(metrics.fiveYearCompound)} mehr auf dem Konto
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                <LabLink soonLabel="Financial Freedom Cockpit · kommt bald" href={pwaHref}
                  className="btn-acid"
                >
                  <span>Financial Freedom Cockpit öffnen (eigener Rechner)</span>
                  <ArrowUpRight size={15} />
                </LabLink>

                <a
                  href={`/offensiv-tilger#extra=${metrics.monthlySavings}`}
                  className="btn-cyan"
                >
                  <span>{formatEur(metrics.monthlySavings)}/Monat in den Schulden-Rechner mitnehmen</span>
                  <ArrowRight size={15} />
                </a>

                {!SHOWCASE_MODE &&
                  PARTNER_OFFERS.some(
                    (o) =>
                      ["energy-internet", "mobile-stream", "cashback-account"].includes(o.category) &&
                      !isPlaceholderUrl(o.affiliateUrl)
                  ) && (
                    <a href="#wechsel-slots" className="btn-outline">
                      Passende Wechsel-Boni unten abrufen ↓
                    </a>
                  )}

                {GUMROAD_LIVE && !SHOWCASE_MODE && (
                  <a href="/kitchen-buecher" className="btn-outline">
                    <span>Werkstatt-Shop: Praxis-Bücher ohne Abo (ab 9 €) →</span>
                  </a>
                )}
              </div>

              <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                Kein Bank-Login. Gerechnet wird nur in deinem Browser. Alle Zahlen sind Beispielwerte oder deine eigenen Eingaben. Das ist keine Finanz- oder Schuldnerberatung.
              </p>
            </aside>
          </div>

          {/* Konfigurierbare Wechsel- & Refinanzierungs-Slots aus monetization.config.ts */}
          <PartnerOfferSlot
            categories={["energy-internet", "mobile-stream", "cashback-account"]}
            campaign="abo_tilger_slots"
            title="Direkte Wechsel-Slots mit Sofortbonus & Cashback"
            subtitle="Setze die größten Hebel (Strom/Internet & Mobilfunk) in wenigen Minuten um und parke die Differenz auf einem dedizierten Rücklagen-/Tilgungskonto."
          />

          {/* Sichtbare FAQ passend zum FAQPage JSON-LD */}
          <div className="w-card" style={{ marginTop: 28, gap: 12 }}>
            <div className="kicker-line">Häufige Fragen zum Abo-Tilger</div>
            <h2 className="font-display" style={{ fontSize: "1.65rem" }}>
              Fixkosten &amp; Abo-Lecks verstehen
            </h2>
            <div style={{ display: "grid", gap: 10 }}>
              {ABO_TILGER_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  style={{
                    background: "#07090d",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                    padding: "12px 14px",
                  }}
                >
                  <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: "0.92rem", color: "var(--text)" }}>
                    {faq.question}
                  </summary>
                  <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginTop: 8, lineHeight: 1.6 }}>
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
