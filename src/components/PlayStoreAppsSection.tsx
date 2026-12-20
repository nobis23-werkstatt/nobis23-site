import React, { useState } from "react";
import { Smartphone, Check, ArrowUpRight, Clock, ChevronDown, ChevronUp } from "lucide-react";
import {
  ANY_PLAY_STORE_APP_LIVE,
  PLAY_STORE_DEVELOPER_URL,
  getPlayStoreApps,
} from "../config/apps.config";
import { useLocale } from "../i18n/locale";

export const PlayStoreAppsSection: React.FC = () => {
  const locale = useLocale();
  const isEn = locale === "en";
  const apps = getPlayStoreApps(locale);

  const liveApps = apps.filter((a) => a.live);
  const upcomingCount = apps.length - liveApps.length;
  const [showUpcoming, setShowUpcoming] = useState(liveApps.length === 0);

  return (
    <div id="android-apps" style={{ marginTop: 32 }}>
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
            <Smartphone size={13} />
            <span>
              {isEn ? "02C · Android Apps · Ad-Free & Offline" : "02C · Android-Apps · Werbefrei & Offline"}
            </span>
          </div>
          <h3 className="font-display" style={{ fontSize: "1.45rem", marginTop: 6 }}>
            {isEn ? "Android Apps on Google Play" : "Android-Apps bei Google Play"}
          </h3>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", maxWidth: 680, marginTop: 4 }}>
            {isEn ? "No user account, no ads, and zero tracking. " : "Ohne Benutzerkonto, ohne Werbung und ohne Tracking. "}
            {ANY_PLAY_STORE_APP_LIVE
              ? isEn
                ? `${liveApps.length} apps are live right now on Google Play.`
                : `${liveApps.length} Apps sind direkt bei Google Play live verfügbar.`
              : isEn
                ? "Currently in Google Play review."
                : "Aktuell in der Google-Play-Freigabe."}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {upcomingCount > 0 && liveApps.length > 0 && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setShowUpcoming((prev) => !prev)}
            >
              {showUpcoming ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              <span>
                {showUpcoming
                  ? isEn
                    ? "Hide upcoming apps"
                    : "Geplante Apps ausblenden"
                  : isEn
                    ? `Show in review (${upcomingCount})`
                    : `In Prüfung (${upcomingCount}) einblenden`}
              </span>
            </button>
          )}
          {ANY_PLAY_STORE_APP_LIVE && (
            <a
              href={PLAY_STORE_DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ padding: "7px 12px", fontSize: "0.76rem" }}
            >
              <span>{isEn ? "Google Play Profile" : "Google Play Profil"}</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>

      {/* Keep all app cards in SSR DOM for Google Play privacy crawlers */}
      <div className="grid-3">
        {apps.map((app) => {
          const visible = app.live || showUpcoming;
          return (
            <article
              key={app.id}
              className={`w-card ${app.live ? "featured" : ""}`}
              style={{
                justifyContent: "space-between",
                gap: 12,
                display: visible ? undefined : "none",
              }}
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
                  <span className={`badge-chip ${app.live ? "acid" : ""}`}>{app.category}</span>
                  <span className="font-mono" style={{ fontSize: "0.65rem", color: "var(--dim)" }}>
                    {app.live ? "PLAY STORE LIVE" : isEn ? "IN REVIEW" : "IN PRÜFUNG"}
                  </span>
                </div>

                <h4 className="font-display" style={{ fontSize: "1.25rem", marginTop: 10 }}>
                  {app.name}
                </h4>
                <p style={{ color: "var(--muted)", fontSize: "0.87rem", marginTop: 4 }}>
                  {app.tagline}
                </p>

                <ul className="check-list" style={{ marginTop: 10, fontSize: "0.82rem" }}>
                  {app.highlights.slice(0, 2).map((item) => (
                    <li key={item}>
                      <Check size={13} color="var(--acid)" style={{ flexShrink: 0, marginTop: 4 }} />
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
                    {isEn ? "Privacy" : "Datenschutz"}
                  </a>
                  {app.termsPath && (
                    <>
                      {" · "}
                      <a href={app.termsPath} style={{ color: "var(--muted)" }}>
                        {isEn ? "Terms" : "AGB"}
                      </a>
                    </>
                  )}
                </div>

                {app.live ? (
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ padding: "7px 12px", fontSize: "0.76rem" }}
                  >
                    <span>Google Play</span>
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span
                    className="btn-ghost"
                    aria-disabled="true"
                    style={{ padding: "6px 10px", fontSize: "0.72rem", cursor: "default" }}
                  >
                    <Clock size={12} />
                    <span>{isEn ? "Coming soon" : "Bald verfügbar"}</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
