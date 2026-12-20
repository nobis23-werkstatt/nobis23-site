import React, { useEffect, useMemo, useState } from "react";
import { LabLink } from "../components/LabLink";
import {
  ArrowUpRight,
  Flame,
  Snowflake,
  TrendingDown,
  PlusCircle,
  RotateCcw,
} from "lucide-react";
import { WerkstattLayout } from "../components/WerkstattLayout";
import { PartnerOfferSlot } from "../components/PartnerOfferSlot";
import { getOffensivTilgerFaqs } from "../seo/meta";
import { FINTECH_PWA_LINKS, buildMonetizedUrl } from "../config/monetization.config";
import { localizePath, useLocale } from "../i18n/locale";

interface DebtItem {
  id: string;
  name: string;
  nameEn: string;
  balance: number;
  apr: number;
  minPayment: number;
}

const DEFAULT_DEBTS: DebtItem[] = [
  {
    id: "dispo",
    name: "Giro-Dispo / Kreditkarte",
    nameEn: "Checking Overdraft / Credit Card",
    balance: 2100,
    apr: 13.9,
    minPayment: 65,
  },
  {
    id: "konsum",
    name: "Elektronik-Ratenkauf",
    nameEn: "Electronics Installment Plan",
    balance: 950,
    apr: 6.5,
    minPayment: 45,
  },
  {
    id: "ratenkredit",
    name: "Raten- / KFZ-Kredit",
    nameEn: "Personal / Auto Loan",
    balance: 7800,
    apr: 8.4,
    minPayment: 175,
  },
];

interface SimulationResult {
  months: number;
  totalInterest: number;
  firstPayoffMonth: number;
  balancesByMonth: number[];
}

function simulatePayoff(
  debts: DebtItem[],
  extraMonthly: number,
  strategy: "avalanche" | "snowball" | "minimum"
): SimulationResult {
  const clones = debts.map((d) => ({ ...d, remaining: Math.max(0, d.balance) }));
  const initialTotal = clones.reduce((s, d) => s + d.remaining, 0);
  const balancesByMonth: number[] = [initialTotal];

  if (initialTotal <= 0) {
    return { months: 0, totalInterest: 0, firstPayoffMonth: 0, balancesByMonth };
  }

  let totalInterest = 0;
  let months = 0;
  let firstPayoffMonth = 0;
  const maxMonths = 180;

  while (months < maxMonths) {
    const active = clones.filter((d) => d.remaining > 0.01);
    if (active.length === 0) break;

    months += 1;

    for (const d of active) {
      const monthlyRate = d.apr / 100 / 12;
      const interest = d.remaining * monthlyRate;
      d.remaining += interest;
      totalInterest += interest;
    }

    let extraPool = strategy === "minimum" ? 0 : extraMonthly;

    for (const d of clones) {
      if (d.remaining <= 0.01) {
        if (strategy !== "minimum") {
          extraPool += d.minPayment;
        }
        continue;
      }
      const pay = Math.min(d.remaining, d.minPayment);
      d.remaining -= pay;
      if (d.remaining <= 0.01 && d.minPayment > pay && strategy !== "minimum") {
        extraPool += d.minPayment - pay;
      }
    }

    if (extraPool > 0 && strategy !== "minimum") {
      const ordered = clones
        .filter((d) => d.remaining > 0.01)
        .sort((a, b) =>
          strategy === "avalanche"
            ? b.apr - a.apr || a.remaining - b.remaining
            : a.remaining - b.remaining || b.apr - a.apr
        );

      for (const target of ordered) {
        if (extraPool <= 0) break;
        const pay = Math.min(target.remaining, extraPool);
        target.remaining -= pay;
        extraPool -= pay;
      }
    }

    if (firstPayoffMonth === 0 && clones.some((d) => d.balance > 0 && d.remaining <= 0.01)) {
      firstPayoffMonth = months;
    }

    const totalRemaining = clones.reduce((s, d) => s + Math.max(0, d.remaining), 0);
    balancesByMonth.push(Math.round(totalRemaining));

    if (totalRemaining <= 0.5) break;
  }

  return {
    months,
    totalInterest: Math.round(totalInterest),
    firstPayoffMonth: firstPayoffMonth || months,
    balancesByMonth,
  };
}

function formatEur(n: number, locale: "de" | "en"): string {
  return Math.round(n).toLocaleString(locale === "en" ? "en-US" : "de-DE") + " €";
}

export const OffensivTilgerPage: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);
  const faqs = getOffensivTilgerFaqs(locale);

  const [debts, setDebts] = useState<DebtItem[]>(DEFAULT_DEBTS);
  const [extraMonthly, setExtraMonthly] = useState<number>(150);
  const [highlightMode, setHighlightMode] = useState<"avalanche" | "snowball">("avalanche");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const extraParam = Number(params.get("extra"));
    if (!Number.isNaN(extraParam) && extraParam >= 10 && extraParam <= 1500) {
      setExtraMonthly(Math.round(extraParam));
    }
  }, []);

  const sim = useMemo(() => {
    const baseline = simulatePayoff(debts, 0, "minimum");
    const avalanche = simulatePayoff(debts, extraMonthly, "avalanche");
    const snowball = simulatePayoff(debts, extraMonthly, "snowball");
    const totalDebt = debts.reduce((s, d) => s + d.balance, 0);

    return { baseline, avalanche, snowball, totalDebt };
  }, [debts, extraMonthly]);

  const activeSim = highlightMode === "avalanche" ? sim.avalanche : sim.snowball;
  const activeSimOpen =
    (activeSim.balancesByMonth[activeSim.balancesByMonth.length - 1] ?? 0) > 0.5;
  const savedInterestVsMin = Math.max(0, sim.baseline.totalInterest - activeSim.totalInterest);
  const savedMonthsVsMin = Math.max(0, sim.baseline.months - activeSim.months);

  const updateDebtField = (id: string, field: "balance" | "apr" | "minPayment", value: number) => {
    setDebts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: Math.max(0, value) } : d))
    );
  };

  const chartData = useMemo(() => {
    const maxLen = Math.max(
      sim.baseline.balancesByMonth.length,
      sim.avalanche.balancesByMonth.length,
      sim.snowball.balancesByMonth.length,
      2
    );
    const maxVal = Math.max(sim.totalDebt, 1);
    const width = 680;
    const height = 230;
    const padX = 18;
    const padY = 18;

    const toPoints = (arr: number[]) =>
      arr
        .map((v, idx) => {
          const x = padX + (idx / (maxLen - 1)) * (width - padX * 2);
          const y = height - padY - (v / maxVal) * (height - padY * 2);
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");

    return {
      width,
      height,
      maxMonths: maxLen - 1,
      baselinePts: toPoints(sim.baseline.balancesByMonth),
      avalanchePts: toPoints(sim.avalanche.balancesByMonth),
      snowballPts: toPoints(sim.snowball.balancesByMonth),
    };
  }, [sim]);

  const pwaHref = buildMonetizedUrl(FINTECH_PWA_LINKS.offensivTilgerPwaUrl, {
    campaign: "offensiv_tilger_route",
    content: highlightMode,
  });

  return (
    <WerkstattLayout activeRoute="/offensiv-tilger">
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
                {isEn ? "Debt Payoff Simulator" : "Offensiv-Tilger"}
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
              <a href={lp("/abo-tilger")} className="btn-ghost">
                {isEn ? "Subscription Leak" : "Abo-Tilger"}
              </a>
              <a href={lp("/offensiv-tilger")} aria-current="page" className="btn-ghost active">
                {isEn ? "Debt Payoff" : "Offensiv-Tilger"}
              </a>
            </div>
          </div>

          <div className="w-section-head" style={{ marginBottom: 20 }}>
            <div>
              <h1 className="w-section-title" style={{ marginTop: 0 }}>
                {isEn
                  ? "Debt Payoff Simulator: Snowball vs. Interest Avalanche"
                  : "Offensiv-Tilger: Schneeball vs. Zins-Lawine"}
              </h1>
              <p className="w-section-sub" style={{ marginTop: 6 }}>
                {isEn
                  ? "Compare both payoff paths live on a remaining-balance curve: Avalanche (highest APR first) vs. Snowball (smallest balance first)."
                  : "Vergleiche zwei Tilgungswege live als Restschuld-Kurve: Lawine (höchster Zinssatz zuerst) oder Schneeball (kleinster Kredit zuerst)."}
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
            <div style={{ display: "grid", gap: 18 }}>
              <div className="w-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className={highlightMode === "avalanche" ? "btn-acid" : "btn-ghost"}
                      onClick={() => setHighlightMode("avalanche")}
                    >
                      <Flame size={14} />
                      <span>
                        {isEn ? "Avalanche: highest APR first" : "Lawine: höchster Zins zuerst"}
                      </span>
                    </button>
                    <button
                      type="button"
                      className={highlightMode === "snowball" ? "btn-cyan" : "btn-ghost"}
                      onClick={() => setHighlightMode("snowball")}
                    >
                      <Snowflake size={14} />
                      <span>
                        {isEn
                          ? "Snowball: smallest loan first"
                          : "Schneeball: kleinster Kredit zuerst"}
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setDebts(DEFAULT_DEBTS);
                      setExtraMonthly(150);
                    }}
                  >
                    <RotateCcw size={13} /> Reset
                  </button>
                </div>

                <div
                  style={{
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
                      alignItems: "center",
                      marginBottom: 6,
                    }}
                  >
                    <span style={{ fontSize: "0.88rem" }}>
                      {isEn
                        ? "Extra monthly principal payment:"
                        : "Das zahle ich im Monat zusätzlich:"}
                    </span>
                    <strong className="font-mono" style={{ fontSize: "1.05rem", color: "var(--acid)" }}>
                      +{extraMonthly} € / {isEn ? "month" : "Monat"}
                    </strong>
                  </div>
                  <input
                    type="range"
                    className="range-input"
                    min={25}
                    max={800}
                    step={25}
                    value={extraMonthly}
                    onChange={(e) => setExtraMonthly(Number(e.target.value))}
                  />
                  <div
                    className="font-mono"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.68rem",
                      color: "var(--dim)",
                      marginTop: 4,
                    }}
                  >
                    <span>{isEn ? "25 €/mo" : "25 €/M"}</span>
                    <span>
                      {isEn
                        ? "Tip: Feed in what you freed up in the Subscription Calculator."
                        : "Tipp: Nimm das, was du im Abo-Tilger sparst."}
                    </span>
                    <span>{isEn ? "800 €/mo" : "800 €/M"}</span>
                  </div>
                </div>

                {/* Visual Remaining Balance Curve */}
                <div
                  style={{
                    background: "#05070b",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                    padding: "14px",
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: 10,
                      fontSize: "0.7rem",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ color: "var(--muted)" }}>
                      {isEn ? "BALANCE PAYDOWN" : "RESTSCHULD-ABBAU"} (
                      {formatEur(sim.totalDebt, locale)} → 0 €)
                    </span>
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                      <span style={{ color: "var(--acid)" }}>
                        ━ {isEn ? `Avalanche (${sim.avalanche.months} mo)` : `Lawine (${sim.avalanche.months} Mon.)`}
                      </span>
                      <span style={{ color: "var(--cyan)" }}>
                        ━ {isEn ? `Snowball (${sim.snowball.months} mo)` : `Schneeball (${sim.snowball.months} Mon.)`}
                      </span>
                      <span style={{ color: "var(--dim)" }}>
                        ┄ {isEn ? `Minimums only (${sim.baseline.months} mo)` : `Nur Mindestrate (${sim.baseline.months} Mon.)`}
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox={`0 0 ${chartData.width} ${chartData.height}`}
                    width="100%"
                    height="220"
                    role="img"
                    aria-label={
                      isEn
                        ? "Remaining balance curve comparing minimum payments, Snowball, and Avalanche"
                        : "Restschuld-Verlauf im Vergleich zwischen Mindestrate, Schneeball und Lawine"
                    }
                  >
                    <line x1="18" y1="212" x2="662" y2="212" stroke="#1f2633" strokeWidth="1" />
                    <line
                      x1="18"
                      y1="115"
                      x2="662"
                      y2="115"
                      stroke="#1f2633"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <line
                      x1="18"
                      y1="18"
                      x2="662"
                      y2="18"
                      stroke="#1f2633"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />

                    <polyline
                      fill="none"
                      stroke="#64748b"
                      strokeWidth="2"
                      strokeDasharray="6 5"
                      points={chartData.baselinePts}
                    />
                    <polyline
                      fill="none"
                      stroke="#00f0ff"
                      strokeWidth={highlightMode === "snowball" ? "3.6" : "2"}
                      opacity={highlightMode === "snowball" ? 1 : 0.65}
                      points={chartData.snowballPts}
                    />
                    <polyline
                      fill="none"
                      stroke="#ccff00"
                      strokeWidth={highlightMode === "avalanche" ? "3.6" : "2"}
                      opacity={highlightMode === "avalanche" ? 1 : 0.65}
                      points={chartData.avalanchePts}
                    />
                  </svg>
                </div>

                {/* Editable Loans Table */}
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.71rem",
                      color: "var(--muted)",
                      marginBottom: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <PlusCircle size={13} color="var(--acid)" />
                    <span>
                      {isEn ? "Enter your own loans & balances:" : "Trag hier deine eigenen Kredite ein:"}
                    </span>
                  </div>
                  <div style={{ display: "grid", gap: 10 }}>
                    {debts.map((d) => (
                      <div key={d.id} className="debt-row-grid">
                        <div style={{ fontSize: "0.85rem", fontWeight: 700 }}>
                          {isEn ? d.nameEn : d.name}
                        </div>
                        <label style={{ fontSize: "0.7rem", color: "var(--dim)" }}>
                          {isEn ? "Balance (€)" : "Restschuld (€)"}
                          <input
                            type="number"
                            className="input-field"
                            style={{ padding: "6px 8px", marginTop: 2 }}
                            value={d.balance}
                            min={0}
                            step={100}
                            onChange={(e) => updateDebtField(d.id, "balance", Number(e.target.value))}
                          />
                        </label>
                        <label style={{ fontSize: "0.7rem", color: "var(--dim)" }}>
                          {isEn ? "APR (% p.a.)" : "Zins (% p.a.)"}
                          <input
                            type="number"
                            className="input-field"
                            style={{ padding: "6px 8px", marginTop: 2 }}
                            value={d.apr}
                            min={0}
                            max={30}
                            step={0.1}
                            onChange={(e) => updateDebtField(d.id, "apr", Number(e.target.value))}
                          />
                        </label>
                        <label style={{ fontSize: "0.7rem", color: "var(--dim)" }}>
                          {isEn ? "Min. Rate (€)" : "Mindestrate (€)"}
                          <input
                            type="number"
                            className="input-field"
                            style={{ padding: "6px 8px", marginTop: 2 }}
                            value={d.minPayment}
                            min={10}
                            step={5}
                            onChange={(e) =>
                              updateDebtField(d.id, "minPayment", Number(e.target.value))
                            }
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <aside className="w-card featured" aria-live="polite">
              <span className="badge-chip acid">
                <TrendingDown size={13} />{" "}
                {isEn
                  ? `RESULT · ${highlightMode === "avalanche" ? "AVALANCHE METHOD" : "SNOWBALL METHOD"}`
                  : `ERGEBNIS · ${highlightMode === "avalanche" ? "LAWINEN-PRINZIP" : "SCHNEEBALL-PRINZIP"}`}
              </span>

              <div>
                <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
                  {isEn ? "Debt-free in:" : "Schuldenfrei in:"}
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: "clamp(2.6rem, 4.8vw, 3.8rem)",
                    lineHeight: 0.95,
                    color: highlightMode === "avalanche" ? "var(--acid)" : "var(--cyan)",
                    marginTop: 6,
                  }}
                >
                  {activeSimOpen
                    ? isEn
                      ? "OVER 180 MONTHS"
                      : "MEHR ALS 180 MONATEN"
                    : isEn
                      ? `${activeSim.months} MONTHS`
                      : `${activeSim.months} MONATEN`}
                </div>
                {activeSimOpen && (
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.8rem", color: "var(--text)", marginTop: 6 }}
                  >
                    {isEn
                      ? "With these numbers, a balance remains after 180 months. The monthly payment does not cover accrued interest fast enough."
                      : "Mit diesen Werten ist nach 180 Monaten noch Restschuld übrig. Die Rate reicht nicht, um den Kredit in dieser Zeit abzuzahlen."}
                  </div>
                )}
                <div
                  className="font-mono"
                  style={{ fontSize: "0.8rem", color: "var(--text)", marginTop: 6 }}
                >
                  {isEn ? (
                    <>
                      <strong>{savedMonthsVsMin} months faster</strong> &amp;{" "}
                      <strong style={{ color: "var(--acid)" }}>
                        {formatEur(savedInterestVsMin, locale)} interest saved
                      </strong>{" "}
                      vs. minimum payments
                    </>
                  ) : (
                    <>
                      <strong>{savedMonthsVsMin} Monate schneller</strong> &amp;{" "}
                      <strong style={{ color: "var(--acid)" }}>
                        {formatEur(savedInterestVsMin, locale)} Zinsen gespart
                      </strong>{" "}
                      ggü. Mindestraten
                    </>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  padding: 13,
                  background: "#07090d",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <div style={{ borderRight: "1px solid var(--line)", paddingRight: 8 }}>
                  <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--acid)" }}>
                    {isEn ? "Avalanche (lowest total interest)" : "Lawine (spart am meisten Zinsen)"}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: 4 }}
                  >
                    {formatEur(sim.avalanche.totalInterest, locale)} {isEn ? "interest" : "Zinsen"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
                    {isEn
                      ? `1st loan cleared: month ${sim.avalanche.firstPayoffMonth}`
                      : `1. Kredit weg: Monat ${sim.avalanche.firstPayoffMonth}`}
                  </div>
                </div>

                <div style={{ paddingLeft: 4 }}>
                  <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--cyan)" }}>
                    {isEn ? "Snowball (fastest first win)" : "Schneeball (erster Erfolg am schnellsten)"}
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: 4 }}
                  >
                    {formatEur(sim.snowball.totalInterest, locale)} {isEn ? "interest" : "Zinsen"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
                    {isEn
                      ? `1st loan cleared: month ${sim.snowball.firstPayoffMonth}`
                      : `1. Kredit weg: Monat ${sim.snowball.firstPayoffMonth}`}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: "0.86rem", color: "var(--muted)" }}>
                {sim.avalanche.totalInterest <= sim.snowball.totalInterest ? (
                  isEn ? (
                    <span>
                      <strong style={{ color: "var(--text)" }}>Bottom line:</strong>{" "}
                      <strong style={{ color: "var(--acid)" }}>Avalanche</strong> saves an extra{" "}
                      <strong>
                        {formatEur(sim.snowball.totalInterest - sim.avalanche.totalInterest, locale)}
                      </strong>{" "}
                      in interest, while <strong style={{ color: "var(--cyan)" }}>Snowball</strong>{" "}
                      wipes out your first loan by month{" "}
                      <strong>{sim.snowball.firstPayoffMonth}</strong>.
                    </span>
                  ) : (
                    <span>
                      <strong style={{ color: "var(--text)" }}>Kurz gesagt:</strong> Das{" "}
                      <strong style={{ color: "var(--acid)" }}>Lawinen-Prinzip</strong> spart dir
                      zusätzlich{" "}
                      <strong>
                        {formatEur(sim.snowball.totalInterest - sim.avalanche.totalInterest, locale)}
                      </strong>{" "}
                      an Zinskosten, während der{" "}
                      <strong style={{ color: "var(--cyan)" }}>Schneeball</strong> bereits in Monat{" "}
                      <strong>{sim.snowball.firstPayoffMonth}</strong> den ersten Kredit abbezahlt
                      hat.
                    </span>
                  )
                ) : (
                  <span>
                    {isEn
                      ? "Both strategies reach zero in the exact same time with these balances."
                      : "Beide Strategien führen gleich schnell ans Ziel — rechne mit deiner Lieblingsmethode im Financial Freedom Cockpit weiter."}
                  </span>
                )}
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
                <a href={lp("/abo-tilger")} className="btn-outline">
                  {isEn ? "Back to Subscription Calculator →" : "Zum Abo-Tilger →"}
                </a>
              </div>

              <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                {isEn
                  ? "Calculated strictly in your browser. Numbers are illustrative benchmarks or your own inputs — not financial or debt counseling."
                  : "Gerechnet wird nur in deinem Browser. Alle Zahlen sind Beispielwerte oder deine eigenen Eingaben. Das ist keine Finanz- oder Schuldnerberatung."}
              </p>
            </aside>
          </div>

          <div id="umschuldung">
            <PartnerOfferSlot
              categories={["refinance-credit", "cashback-account"]}
              campaign="offensiv_tilger_slots"
              title={
                isEn
                  ? "Refinancing & Rate Levers to Speed Up Payoff"
                  : "Umschuldungs- & Zins-Hebel zur Beschleunigung"
              }
              subtitle={
                isEn
                  ? "Cut double-digit overdraft APRs via consolidation and automate your monthly payoff boost through a dedicated sub-account."
                  : "Senke zweistellige Dispo- oder Altkredit-Zinsen per Umschuldung und automatisiere deinen monatlichen Tilgungs-Turbo über ein separates Unterkonto."
              }
            />
          </div>

          <div className="w-card" style={{ marginTop: 28, gap: 12 }}>
            <div className="kicker-line">
              {isEn ? "Frequently Asked Questions" : "Häufige Fragen zum Offensiv-Tilger"}
            </div>
            <h2 className="font-display" style={{ fontSize: "1.65rem" }}>
              {isEn
                ? "Avalanche vs. Snowball Method Explained"
                : "Lawinen- vs. Schneeball-Methode kurz erklärt"}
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
