import React from "react";
import { LabLink } from "./LabLink";
import { Check, Compass, Sparkles, Cpu, Send } from "lucide-react";
import { HOLON_URL, KYBALION_URL, isExternalLabUrl } from "../config/labs.config";
import { MICROFLOW_CONTACT } from "../config/monetization.config";
import { localizePath, useLocale } from "../i18n/locale";

interface LabCardItem {
  id: string;
  badge: string;
  badgeTone: "acid" | "cyan" | "magenta";
  title: string;
  subtitle: string;
  highlightBoxTitle: string;
  highlightBoxMeta: string;
  featured?: boolean;
  bullets: string[];
  ctaLabel: string;
  href: string;
}

const LAB_CARDS_DE: LabCardItem[] = [
  {
    id: "holon",
    badge: "Lernreise",
    badgeTone: "acid",
    title: "HOLON",
    subtitle: "Eine Lernreise in sieben Stufen: von der einzelnen Zelle bis zum großen Ganzen.",
    highlightBoxTitle: "Sieben Stufen, eine Idee",
    highlightBoxMeta: "Zelle · Skala · Dichte · Organisation · 33. Impuls · Kohärenz · Prüfung",
    featured: true,
    bullets: [
      "Zeigt Schritt für Schritt, wie aus kleinen Teilen ein Ganzes wird",
      "Regler zum Selberdrehen statt starrer Schaubilder",
      "Läuft im Browser, ohne Anmeldung und ohne Tracking, auch am Handy",
    ],
    ctaLabel: "LERNREISE STARTEN →",
    href: HOLON_URL,
  },
  {
    id: "kybalion",
    badge: "Bewegung & Klang",
    badgeTone: "cyan",
    title: "KYBALION",
    subtitle: "Die sieben Gesetze aus dem Kybalion, einem Buch von 1908, zum Anschauen und Anhören.",
    highlightBoxTitle: "Sieben Gesetze in Bewegung und Klang",
    highlightBoxMeta: "Geist · Entsprechung · Schwingung · Polarität · Rhythmus · Kausalität · Geschlecht",
    bullets: [
      "Jedes Gesetz ist ein kleines Experiment zum Anfassen",
      "Was sich bewegt, klingt auch: Bild und Ton hängen zusammen",
      "Der Klang ist ausgeschaltet, bis du ihn einschaltest",
    ],
    ctaLabel: "EXPERIMENT ÖFFNEN →",
    href: KYBALION_URL,
  },
  {
    id: "agentic-systems",
    badge: "KI-Werkbank",
    badgeTone: "magenta",
    title: "KI-WERKBANK",
    subtitle: "Wie ich mehrere KI-Agenten zusammenarbeiten lasse und was ich dabei gelernt habe.",
    highlightBoxTitle: "Notizen aus der Praxis",
    highlightBoxMeta: "Agenten · eigene Werkzeuge · Arbeiten am eigenen Rechner",
    bullets: [
      "Mehrere Agenten prüfen sich gegenseitig, bevor etwas rausgeht",
      "Eigene Werkzeuge für die Agenten, die nur dürfen, was sie brauchen",
      "Tricks, die Kosten sparen, und Abläufe auf der eigenen Grafikkarte",
    ],
    ctaLabel: "AI-STUDIO ÖFFNEN →",
    href: "/ai-studio",
  },
];

const LAB_CARDS_EN: LabCardItem[] = [
  {
    id: "holon",
    badge: "Interactive Journey",
    badgeTone: "acid",
    title: "HOLON",
    subtitle: "A seven-stage interactive journey: from a single cell up to emergent whole systems.",
    highlightBoxTitle: "Seven stages, one principle",
    highlightBoxMeta: "Cell · Scale · Density · Organization · 33rd Impulse · Coherence · Test",
    featured: true,
    bullets: [
      "Shows step by step how small parts organize into larger systems",
      "Live sliders you dial yourself instead of static diagrams",
      "Runs right in your browser with no login and zero tracking, desktop or mobile",
    ],
    ctaLabel: "START JOURNEY →",
    href: HOLON_URL,
  },
  {
    id: "kybalion",
    badge: "Motion & Sound",
    badgeTone: "cyan",
    title: "KYBALION",
    subtitle: "The seven principles from the 1908 Kybalion turned into interactive visuals and sound.",
    highlightBoxTitle: "Seven principles in motion and sound",
    highlightBoxMeta: "Mind · Correspondence · Vibration · Polarity · Rhythm · Cause · Gender",
    bullets: [
      "Each principle is a hands-on browser experiment",
      "Every visual motion drives real-time sound synthesis",
      "Audio stays muted until you actively turn it on",
    ],
    ctaLabel: "OPEN EXPERIMENT →",
    href: KYBALION_URL,
  },
  {
    id: "agentic-systems",
    badge: "AI Workbench",
    badgeTone: "magenta",
    title: "AI WORKBENCH",
    subtitle: "How I run multiple coding agents together and what actually holds up in daily practice.",
    highlightBoxTitle: "Field notes from daily builds",
    highlightBoxMeta: "Agents · custom MCP tools · local-first workflows",
    bullets: [
      "Independent counter-checks before any commit ships",
      "Least-privilege tools that only allow what an agent actually needs",
      "Prompt-cache rules that cut token burn + local GPU pipelines",
    ],
    ctaLabel: "OPEN AI-STUDIO →",
    href: "/en/ai-studio",
  },
];

export const AiLabsShowcaseGrid: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);
  const cards = isEn ? LAB_CARDS_EN : LAB_CARDS_DE;

  const exchangeMailHref = `mailto:${MICROFLOW_CONTACT.inquiryEmail}?subject=${encodeURIComponent(
    isEn ? "[NOBIS23 Studio] Note on AI & Labs" : "[NOBIS23 Werkstatt] Fachlicher Austausch zu AI & Labs"
  )}`;

  return (
    <div>
      <div className="grid-3">
        {cards.map((lab, idx) => {
          const external = isExternalLabUrl(lab.href);
          const icon =
            idx === 0 ? (
              <Compass size={15} color="var(--acid)" />
            ) : idx === 1 ? (
              <Sparkles size={15} color="var(--cyan)" />
            ) : (
              <Cpu size={15} color="var(--magenta)" />
            );

          return (
            <article
              key={lab.id}
              className={`w-card ${lab.featured ? "featured" : ""}`}
              style={{ justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span className={`badge-chip ${lab.badgeTone}`}>{lab.badge}</span>
                  <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--muted)" }}>
                    {external ? (isEn ? "In Browser" : "Im Browser") : isEn ? "Notes" : "Notizen"}
                  </span>
                </div>

                <h3 className="font-display" style={{ fontSize: "2rem", marginTop: 12 }}>
                  {lab.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", marginTop: 6 }}>
                  {lab.subtitle}
                </p>

                <div
                  style={{
                    margin: "16px 0",
                    padding: "12px 14px",
                    background: "#07090d",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--text)",
                    }}
                  >
                    {icon}
                    <span>{lab.highlightBoxTitle}</span>
                  </div>
                  <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--cyan)", marginTop: 5 }}>
                    {lab.highlightBoxMeta}
                  </div>
                </div>

                <ul className="check-list">
                  {lab.bullets.map((item) => (
                    <li key={item}>
                      <Check size={15} color="var(--acid)" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: 20 }}>
                <LabLink
                  href={lab.href}
                  className={idx === 0 ? "btn-acid" : idx === 1 ? "btn-cyan" : "btn-outline"}
                  style={{ width: "100%" }}
                >
                  <span>{lab.ctaLabel}</span>
                </LabLink>
              </div>
            </article>
          );
        })}
      </div>

      <div
        id="architektur-log"
        className="w-card"
        style={{
          marginTop: 22,
          background: "linear-gradient(180deg, #0b0e15 0%, #07090d 100%)",
          borderColor: "var(--line-strong)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ maxWidth: 760 }}>
            <div className="kicker-line">
              {isEn ? "Notes from the AI Workbench" : "Notizen aus der KI-Werkbank"}
            </div>
            <h3 className="font-display" style={{ fontSize: "1.55rem", marginTop: 4 }}>
              {isEn ? "How I work with AI agents" : "Wie ich mit KI-Agenten arbeite"}
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: 6 }}>
              {isEn
                ? "I test practical ways to keep AI coding agents reliable: verification steps against hallucinated output, small focused CLI tools, and workflows that run locally on my own machine."
                : "Ich probiere aus, wie man KI-Agenten so arbeiten lässt, dass das Ergebnis verlässlich ist: mit Prüfschritten gegen erfundene Antworten, eigenen kleinen Werkzeugen und Abläufen, die auf dem eigenen Rechner laufen."}
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={lp("/ai-studio")} className="btn-cyan">
              <span>AI-Studio (llms.txt &amp; Agents) →</span>
            </a>
            <a
              href="https://wonder-engine.paul-live.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <span>{isEn ? "Open Wonder Engine →" : "Wonder Engine öffnen →"}</span>
            </a>
            <a href={exchangeMailHref} className="btn-acid">
              <Send size={14} />
              <span>{isEn ? "Email me" : "Schreib mir"}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
