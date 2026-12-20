import React, { useRef, useState } from "react";
import {
  Play,
  Pause,
  ShoppingBag,
  Check,
  Terminal,
  Volume2,
  ArrowUpRight,
  Layers,
  Sliders,
} from "lucide-react";
import {
  GUMROAD_LIVE,
  GUMROAD_SHOP_URL,
  GUMROAD_SUBSCRIBE_URL,
  SHOWCASE_MODE,
  buildMonetizedUrl,
  getDigitalVaultProducts,
  getFeaturedKitchenBooks,
  isPlaceholderUrl,
  type DigitalVaultProduct,
} from "../config/monetization.config";
import { localizePath, useLocale } from "../i18n/locale";

export const DigitalVaultGrid: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);

  const products = getDigitalVaultProducts(locale);
  const featuredBooks = getFeaturedKitchenBooks(locale);

  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePreview = (src: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingSrc === src && !audio.paused) {
      audio.pause();
      setPlayingSrc(null);
      return;
    }

    audio.pause();
    audio.src = src;
    audio
      .play()
      .then(() => setPlayingSrc(src))
      .catch(() => setPlayingSrc(null));
  };

  const renderPreviewControls = (product: DigitalVaultProduct) => {
    if (product.audioPreviewSrc) {
      const primaryActive = playingSrc === product.audioPreviewSrc;
      const secondaryActive =
        product.secondaryAudioPreviewSrc && playingSrc === product.secondaryAudioPreviewSrc;

      return (
        <div
          style={{
            background: "#06080c",
            border: "1px solid var(--line-strong)",
            borderRadius: "var(--radius-sm)",
            padding: "11px 13px",
            display: "grid",
            gap: 8,
          }}
        >
          <div
            className="font-mono"
            style={{
              fontSize: "0.69rem",
              color: "var(--acid)",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Volume2 size={13} />
            <span>
              {isEn
                ? "INSTANT AUDIO PREVIEW STRAIGHT FROM THE RACK / SYNTH:"
                : "SOFORT-HÖRPROBE DIREKT AUS DEM ABLETON RACK:"}
            </span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              type="button"
              className={primaryActive ? "btn-acid" : "btn-outline"}
              style={{ padding: "8px 12px", fontSize: "0.73rem" }}
              onClick={() => togglePreview(product.audioPreviewSrc!)}
            >
              {primaryActive ? <Pause size={13} /> : <Play size={13} />}
              <span>
                {primaryActive ? "Stop Preview" : product.audioPreviewLabel || "Audio Preview"}
              </span>
            </button>
            {product.secondaryAudioPreviewSrc && (
              <button
                type="button"
                className={secondaryActive ? "btn-cyan" : "btn-ghost"}
                onClick={() => togglePreview(product.secondaryAudioPreviewSrc!)}
              >
                {secondaryActive ? <Pause size={12} /> : <Play size={12} />}
                <span>303 Acid Lead Stem</span>
              </button>
            )}
          </div>
        </div>
      );
    }

    if (product.id === "singularity-trinity-studio") {
      return (
        <div
          className="font-mono"
          style={{
            background: "#06080c",
            border: "1px solid var(--line-strong)",
            borderRadius: "var(--radius-sm)",
            padding: "11px 13px",
            fontSize: "0.71rem",
            color: "var(--cyan)",
            lineHeight: 1.55,
          }}
        >
          <div
            style={{
              color: "var(--acid)",
              marginBottom: 4,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Play size={12} />{" "}
            {isEn
              ? "LIVE WEB SUITE IN BROWSER (0 € START · ZERO INSTALL):"
              : "LIVE WEB-SUITE IM BROWSER (0 € START · KEIN INSTALL):"}
          </div>
          <div>
            {isEn
              ? "• 6-Track Ableton MIDI ZIP + Suno prompt in 1 click"
              : "• 6-Track Ableton MIDI-ZIP + Suno-Prompt in 1 Klick"}
          </div>
          <div>
            {isEn
              ? "• 16:9 audio-reactive visualizer + full WAV export"
              : "• 16:9 Audio-reaktiver Visualizer + Full-WAV-Export"}
          </div>
          <div>
            {isEn
              ? "• Studio Lifetime (9 €) · Pro Lifetime (15 €) · One-time payment"
              : "• Studio Lifetime (9 €) · Profi Lifetime (15 €) · Einmalzahlung"}
          </div>
        </div>
      );
    }

    if (product.id === "nobis23-dsp-suite") {
      return (
        <div
          className="font-mono"
          style={{
            background: "#06080c",
            border: "1px solid var(--line-strong)",
            borderRadius: "var(--radius-sm)",
            padding: "11px 13px",
            fontSize: "0.71rem",
            color: "var(--cyan)",
            lineHeight: 1.55,
          }}
        >
          <div
            style={{
              color: "var(--acid)",
              marginBottom: 4,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Sliders size={12} />{" "}
            {isEn
              ? "C++20 DSP ARCHITECTURE (4× / 8× ADAA · ZERO DRM):"
              : "C++20 DSP-ARCHITEKTUR (4× / 8× ADAA · OHNE ILOK):"}
          </div>
          <div>• GRAVITY (60 Hz + x.25 Roll) · VORTEX (Rumble + DROP-KILL)</div>
          <div>• FRACTURE (963/28 Whip-Snap) · MONOLITH (−7.0 LUFS + Sub Shield)</div>
          <div>
            {isEn
              ? "• Complete Suite 249 € (−44%) · Duos 199 € / 149 € · Singles 99 € / 149 €"
              : "• Complete Suite 249 € (−44 %) · Duos 199 € / 149 € · Einzeln 99 € / 149 €"}
          </div>
        </div>
      );
    }

    if (product.id === "frequenzlabor-2") {
      return (
        <div
          className="font-mono"
          style={{
            background: "#06080c",
            border: "1px solid var(--line-strong)",
            borderRadius: "var(--radius-sm)",
            padding: "11px 13px",
            fontSize: "0.71rem",
            color: "var(--cyan)",
            lineHeight: 1.55,
          }}
        >
          <div
            style={{
              color: "var(--acid)",
              marginBottom: 4,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Volume2 size={12} />{" "}
            {isEn
              ? "PSYCHOACOUSTICS SPECIFICATION (24-BIT HI-RES):"
              : "PSYCHOAKUSTIK-SPEZIFIKATION (24-BIT HI-RES):"}
          </div>
          <div>
            {isEn
              ? "• 17 master tracks · 240 min total runtime · Float64 synthesis"
              : "• 17 Master-Tracks · 240 Min. Gesamtlaufzeit · Float64-Synthese"}
          </div>
          <div>
            {isEn
              ? "• 40 Hz Gamma ASSR · 0.1 Hz Vagal Pacing · Alpha/Theta · Deep Sleep"
              : "• 40 Hz Gamma ASSR · 0,1 Hz Vagal-Resonanz · Alpha/Theta · Deep Sleep"}
          </div>
          <div>
            {isEn
              ? "• −1.5 dBTP ceiling · Includes Evidence Dossier (PDF) · 100% Offline"
              : "• −1,5 dBTP Ceiling · Inkl. Evidenz-Dossier (PDF) · 100 % Offline"}
          </div>
        </div>
      );
    }

    return (
      <div
        className="font-mono"
        style={{
          background: "#06080c",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius-sm)",
          padding: "11px 13px",
          fontSize: "0.71rem",
          color: "var(--cyan)",
          lineHeight: 1.55,
        }}
      >
        <div
          style={{
            color: "var(--muted)",
            marginBottom: 4,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Terminal size={12} />{" "}
          {isEn ? "PACKAGE STRUCTURE (EXCERPT):" : "ARCHITEKTUR-STRUKTUR (AUSZUG):"}
        </div>
        <div>
          {isEn
            ? "├─ rules/GLOBAL_CACHE_HYGIENE.md (Byte-stable prefixes)"
            : "├─ rules/GLOBAL_CACHE_HYGIENE.md (Byte-stabile Prefixes)"}
        </div>
        <div>
          {isEn
            ? "├─ skills/*/SKILL.md (Invariant-checked blueprints)"
            : "├─ skills/*/SKILL.md (Invarianten-geprüfte Blueprints)"}
        </div>
        <div>└─ gates/quality-audit.mjs &amp; permission-allowlist.json</div>
      </div>
    );
  };

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <audio ref={audioRef} preload="none" onEnded={() => setPlayingSrc(null)} />

      {GUMROAD_LIVE && (
        <article className="w-card featured" style={{ gap: 13 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <span className="badge-chip acid">
              {isEn
                ? "GUMROAD STORE LIVE · 15 PDF BOOKS & 4 BUNDLES (GERMAN EDITIONS)"
                : "GUMROAD SHOP LIVE · 15 PDF-BÜCHER & 4 BUNDLES"}
            </span>
            <span
              className="font-mono"
              style={{
                padding: "5px 11px",
                borderRadius: 6,
                background: "var(--acid)",
                color: "#050608",
                fontWeight: 700,
                fontSize: "0.88rem",
              }}
            >
              {isEn ? "from 9 € · Bundles −59%" : "ab 9 € · Bundles −59 %"}
            </span>
          </div>

          <div>
            <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
              {isEn
                ? "KITCHEN SERIES // 15 PDFS · 4 VALUE BUNDLES · GERMAN LANGUAGE · NO SUBSCRIPTION"
                : "KITCHEN-SERIE // 15 PDFS · 4 SPAR-BUNDLES · DEUTSCH · KEIN ABO"}
            </div>
            <h3 className="font-display" style={{ fontSize: "1.7rem", marginTop: 2 }}>
              {isEn
                ? "15 Kitchen Recipe Books & 4 Bundles: Mix, Mastering, Ableton & AI"
                : "Die 15 Kitchen-Bücher & 4 Bundles: Mix, Mastering, Ableton & KI"}
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "0.89rem", marginTop: 5 }}>
              {isEn
                ? "Recipes instead of fluff: one page per chapter, 10 to 30 minutes per studio or terminal session. Instant PDF download via Gumroad (note: the PDF books themselves are currently in German)."
                : "Rezepte statt Theorie: jedes Kapitel eine Seite, jedes Rezept in 10 bis 30 Minuten im Studio oder Terminal umgesetzt. Sofort-Download als PDF über Gumroad."}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 8,
            }}
          >
            {featuredBooks.map((book) => (
              <a
                key={book.id}
                href={book.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px",
                  background: "#06080c",
                  border: "1px solid var(--line-strong)",
                  borderRadius: "var(--radius-sm)",
                  textDecoration: "none",
                  color: "var(--text)",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.84rem" }}>{book.title}</div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.66rem", color: "var(--muted)", marginTop: 2 }}
                  >
                    {book.badge}
                  </div>
                </div>
                <span
                  className="font-mono"
                  style={{
                    color: "var(--acid)",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {book.price} →
                </span>
              </a>
            ))}
          </div>

          <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)", lineHeight: 1.5 }}>
            {isEn
              ? "Pricing note: Checkout and delivery are handled by Gumroad as Merchant of Record. Listed prices are excluding VAT/sales tax; applicable local tax is calculated at Gumroad checkout."
              : "Hinweis zu den Preisen: Verkauf und Bezahlung laufen über Gumroad („Merchant of Record“). Preise verstehen sich ohne USt.; die USt. deines Landes kommt an der Gumroad-Kasse dazu."}
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              paddingTop: 10,
              borderTop: "1px solid var(--line)",
            }}
          >
            <a href={lp("/kitchen-buecher")} className="btn-acid">
              <ShoppingBag size={14} />
              <span>{isEn ? "All 15 Books & 4 Bundles →" : "Alle 15 Bücher & 4 Bundles →"}</span>
            </a>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a
                href={GUMROAD_SUBSCRIBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <span>{isEn ? "Subscribe to updates" : "Updates abonnieren"}</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={GUMROAD_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <span>{isEn ? "Gumroad Store" : "Gumroad-Shop"}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </article>
      )}

      <div className="grid-2">
        {products.map((product, index) => {
          const productBuyable = !SHOWCASE_MODE && !isPlaceholderUrl(product.checkoutUrl);
          const checkoutHref = buildMonetizedUrl(product.checkoutUrl, {
            campaign: "digital_vault",
            content: product.id,
          });
          const featureItems = productBuyable ? product.features : product.showcaseFeatures;

          return (
            <article
              key={product.id}
              className={`w-card ${!GUMROAD_LIVE && index === 0 ? "featured" : ""}`}
              style={{ gap: 13 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <span className={`badge-chip ${index <= 1 ? "acid" : "cyan"}`}>
                  {product.categoryBadge}
                </span>
                {!productBuyable ? (
                  <span className="badge-chip">
                    <Layers size={11} />
                    <span>{product.showcaseStatusBadge}</span>
                  </span>
                ) : (
                  <span
                    className="font-mono"
                    style={{
                      padding: "5px 11px",
                      borderRadius: 6,
                      background: "var(--acid)",
                      color: "#050608",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                    }}
                  >
                    {product.priceBadge}
                  </span>
                )}
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                  {!productBuyable
                    ? isEn
                      ? `Preview ${index + 1}`
                      : `Einblick ${index + 1}`
                    : product.code}
                </div>
                <h3 className="font-display" style={{ fontSize: "1.6rem", marginTop: 2 }}>
                  {product.title}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.89rem", marginTop: 5 }}>
                  {product.subtitle}
                </p>
              </div>

              {renderPreviewControls(product)}

              <ul className="check-list" style={{ fontSize: "0.86rem" }}>
                {featureItems.map((feat) => (
                  <li key={feat}>
                    <Check size={14} color="var(--acid)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                  paddingTop: 10,
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="font-mono" style={{ fontSize: "0.69rem", color: "var(--muted)" }}>
                  {!productBuyable ? product.showcaseFooterNote : product.licenseNote}
                </span>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {product.id === "singularity-trinity-studio" && (
                    <>
                      <a href={lp("/trinity-studio")} className="btn-cyan">
                        <Play size={13} />
                        <span>{isEn ? "Open Trinity Studio →" : "Trinity Studio öffnen →"}</span>
                      </a>
                      {productBuyable && (
                        <a
                          href={buildMonetizedUrl("https://nobis23.gumroad.com/l/trinity-profi", {
                            campaign: "digital_vault",
                            content: "singularity-trinity-profi",
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline"
                        >
                          <ShoppingBag size={13} />
                          <span>{isEn ? "Pro Lifetime (15 €)" : "Profi Lifetime (15 €)"}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </>
                  )}
                  {product.id === "nobis23-dsp-suite" && (
                    <a href={lp("/plugins") + "#nobis23-dsp"} className="btn-cyan">
                      <span>
                        {isEn ? "All 4 DSP Plugins & Specs →" : "Alle 4 DSP-Plugins & Specs →"}
                      </span>
                    </a>
                  )}
                  {product.id === "modular-agent-blueprint" && (
                    <>
                      <a href={lp("/ai-studio")} className="btn-cyan">
                        <Terminal size={13} />
                        <span>{isEn ? "Open free AI-Studio →" : "Kostenloses AI-Studio öffnen →"}</span>
                      </a>
                      <a href={lp("/kodex")} className="btn-outline">
                        <span>{isEn ? "Read Agent Codex →" : "Agenten-Kodex lesen →"}</span>
                      </a>
                    </>
                  )}
                  {product.id === "shift23-vst-bundle" && (
                    <a href={lp("/plugins")} className="btn-cyan">
                      <span>
                        {isEn ? "21 Audio Demos & Screenshots →" : "Alle Hörproben & Screenshots →"}
                      </span>
                    </a>
                  )}
                  {product.id === "frequenzlabor-2" && (
                    <a href={lp("/anomalien")} className="btn-outline">
                      <span>{isEn ? "Audio Lab & Anomalies →" : "Hörlabor & Anomalien →"}</span>
                    </a>
                  )}
                  {productBuyable && (
                    <a
                      href={checkoutHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-acid"
                    >
                      <ShoppingBag size={14} />
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
