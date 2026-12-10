import React from "react";
import { Smartphone, Check, ArrowUpRight, Clock } from "lucide-react";
import {
  ANY_PLAY_STORE_APP_LIVE,
  PLAY_STORE_APPS,
  PLAY_STORE_DEVELOPER_URL,
} from "../config/apps.config";

export const PlayStoreAppsSection: React.FC = () => {
  const liveCount = PLAY_STORE_APPS.filter((a) => a.live).length;
  return (
    <div id="android-apps" style={{ marginTop: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <div className="kicker-line">
            <Smartphone size={14} />
            <span>Android-Apps · Paul Solutions</span>
          </div>
          <h3 className="font-display" style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)", marginTop: 4 }}>
            Apps für Studio, Alltag &amp; KI-Werkbank
          </h3>
          <p style={{ color: "var(--muted)", fontSize: "0.92rem", maxWidth: 720, marginTop: 4 }}>
            Alle {PLAY_STORE_APPS.length} Android-Apps laufen ohne Benutzerkonto, ohne Werbung und ohne Tracking.{" "}
            {ANY_PLAY_STORE_APP_LIVE
              ? `${liveCount} davon sind bereits direkt über Google Play verfügbar — die weiteren folgen laufend nach Freigabe.`
              : "Aktuell in der Google-Play-Prüfung — die Download-Links schalten wir direkt nach der Freigabe frei."}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span className={`badge-chip ${ANY_PLAY_STORE_APP_LIVE ? "acid" : "cyan"}`}>
            {ANY_PLAY_STORE_APP_LIVE ? `${liveCount}× Google Play Live` : "Google Play · Freigabe läuft"}
          </span>
          {ANY_PLAY_STORE_APP_LIVE && (
            <a
              href={PLAY_STORE_DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ padding: "7px 12px", fontSize: "0.74rem" }}
            >
              <span>Entwickler-Profil</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>

      <div className="grid-3">
        {PLAY_STORE_APPS.map((app) => (
          <article
            key={app.id}
            className={`w-card ${app.live ? "featured" : ""}`}
            style={{ justifyContent: "space-between", gap: 12 }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <span className={`badge-chip ${app.accentTone}`}>{app.category}</span>
                <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--dim)" }}>
                  ANDROID
                </span>
              </div>

              <h4 className="font-display" style={{ fontSize: "1.65rem", marginTop: 10 }}>
                {app.name}
              </h4>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginTop: 4 }}>{app.tagline}</p>

              <ul className="check-list" style={{ marginTop: 12, fontSize: "0.83rem" }}>
                {app.highlights.map((item) => (
                  <li key={item}>
                    <Check size={14} color="var(--acid)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                paddingTop: 10,
                borderTop: "1px solid var(--line)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                <a href={app.privacyPath} style={{ color: "var(--muted)" }}>
                  Datenschutz
                </a>
                {app.termsPath && (
                  <>
                    {" · "}
                    <a href={app.termsPath} style={{ color: "var(--muted)" }}>
                      AGB
                    </a>
                  </>
                )}
              </div>

              {app.live ? (
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-acid"
                  style={{ padding: "8px 12px", fontSize: "0.75rem" }}
                >
                  <span>Google Play</span>
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span
                  className="btn-outline is-soon"
                  aria-disabled="true"
                  style={{ padding: "7px 11px", fontSize: "0.72rem", display: "inline-flex", alignItems: "center", gap: 5 }}
                >
                  <Clock size={12} />
                  <span>Bald im Play Store</span>
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
