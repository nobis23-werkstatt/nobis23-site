import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, Disc3, ExternalLink, Sliders } from "lucide-react";
import { localizePath, useLocale } from "../i18n/locale";

interface LabTrack {
  id: string;
  artist: string;
  title: string;
  bpm: string;
  keyDe: string;
  keyEn: string;
  styleDe: string;
  styleEn: string;
  duration: string;
  mode: "synth170" | "mp3";
  audioSrc?: string;
  externalUrl: string;
}

const LAB_TRACKS: LabTrack[] = [
  {
    id: "rache-der-fraktale",
    artist: "NOBIS23",
    title: "Die Rache der Fraktale (Live 170 Acid Engine)",
    bpm: "170 BPM",
    keyDe: "h-Moll",
    keyEn: "B minor",
    styleDe: "Acid Techno / Offbeat Bass",
    styleEn: "Acid Techno / Offbeat Bass",
    duration: "LIVE LOOP",
    mode: "synth170",
    externalUrl: "https://soundcloud.com/nobis23/fraktalrache",
  },
  {
    id: "fractals-in-the-sky",
    artist: "NOBIS23 · Mind Shift",
    title: "Fractals In The Sky",
    bpm: "165 BPM",
    keyDe: "d-Moll",
    keyEn: "D minor",
    styleDe: "Hypnotic Acid / Spoken Fraktal",
    styleEn: "Hypnotic Acid / Spoken Fractal",
    duration: "6:18",
    mode: "mp3",
    audioSrc: "/audio/songs/fractals-in-the-sky.mp3",
    externalUrl: "https://soundcloud.com/nobis23",
  },
  {
    id: "humanoids-next-lvl",
    artist: "NOBIS23",
    title: "Humanoids Next LvL",
    bpm: "164 BPM",
    keyDe: "h-Moll",
    keyEn: "B minor",
    styleDe: "Driving Tekno / Heartbeat Sub",
    styleEn: "Driving Tekno / Heartbeat Sub",
    duration: "6:09",
    mode: "mp3",
    audioSrc: "/audio/songs/humanoids-next-lvl.mp3",
    externalUrl: "https://soundcloud.com/nobis23",
  },
  {
    id: "enlightenment",
    artist: "MentalShift23",
    title: "Enlightenment (Sub-Octave 303)",
    bpm: "163 BPM",
    keyDe: "h-Moll",
    keyEn: "B minor",
    styleDe: "Deep Acid / DnB-Edge",
    styleEn: "Deep Acid / DnB-Edge",
    duration: "6:11",
    mode: "mp3",
    audioSrc: "/audio/songs/enlightenment.mp3",
    externalUrl: "https://soundcloud.com/mentalshift23",
  },
  {
    id: "die-stille-danach",
    artist: "MentalShift23 · NOBIS23",
    title: "Die Stille danach",
    bpm: "162 BPM",
    keyDe: "d-Moll",
    keyEn: "D minor",
    styleDe: "Atmospheric Melodic Tekno",
    styleEn: "Atmospheric Melodic Tekno",
    duration: "6:25",
    mode: "mp3",
    audioSrc: "/audio/songs/die-stille-danach.mp3",
    externalUrl: "https://soundcloud.com/mentalshift23",
  },
];

const ONE_SHOT_PADS = [
  {
    id: "acid",
    labelDe: "303 · Acid Morgenlicht",
    labelEn: "303 · Acid Dawn Lead",
    src: "/audio/shift23/preset_AcidMorgenlicht.mp3",
  },
  {
    id: "walze",
    labelDe: "Kick + Offbeat Walze",
    labelEn: "Kick + Rolling Offbeat Bass",
    src: "/audio/shift23/kombi_Kick_FetteKick_Walze.mp3",
  },
  {
    id: "roar",
    labelDe: "Reese / Roar Bass",
    labelEn: "Reese / Roar Bass",
    src: "/audio/shift23/roar.mp3",
  },
  {
    id: "riser",
    labelDe: "FX · Riser + Impact",
    labelEn: "FX · Riser + Impact",
    src: "/audio/fx/fx_riser_mit_impact.mp3",
  },
];

interface SoundAbletonLabProps {
  vaultSlot?: React.ReactNode;
}

export const SoundAbletonLab: React.FC<SoundAbletonLabProps> = ({ vaultSlot }) => {
  const locale = useLocale();
  const isEn = locale === "en";
  const lp = (p: string) => localizePath(p, locale);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [cutoffHz, setCutoffHz] = useState(920);
  const [resonance, setResonance] = useState(11);
  const [spotifyUnlocked, setSpotifyUnlocked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const cutoffRef = useRef(cutoffHz);
  const resRef = useRef(resonance);

  useEffect(() => {
    cutoffRef.current = cutoffHz;
  }, [cutoffHz]);

  useEffect(() => {
    resRef.current = resonance;
  }, [resonance]);

  const stopSynth = () => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const stopAll = () => {
    stopSynth();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const start170AcidEngine = () => {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const stepMs = (60 / 170 / 4) * 1000;
    const notesHz = [
      61.74, 61.74, 123.47, 61.74,
      73.42, 92.5, 123.47, 110.0,
      61.74, 146.83, 123.47, 92.5,
      130.81, 123.47, 92.5, 73.42,
    ];
    let step = 0;

    stopSynth();
    synthTimerRef.current = window.setInterval(() => {
      const now = ctx.currentTime;

      if (step % 4 === 0 || step === 10) {
        const kickOsc = ctx.createOscillator();
        const kickGain = ctx.createGain();
        kickOsc.type = "sine";
        kickOsc.frequency.setValueAtTime(148, now);
        kickOsc.frequency.exponentialRampToValueAtTime(43, now + 0.11);
        kickGain.gain.setValueAtTime(step === 10 ? 0.24 : 0.42, now);
        kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        kickOsc.connect(kickGain).connect(ctx.destination);
        kickOsc.start(now);
        kickOsc.stop(now + 0.19);
      }

      if (step % 4 === 2) {
        const bufSize = Math.floor(ctx.sampleRate * 0.045);
        const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 6800;
        const hGain = ctx.createGain();
        hGain.gain.setValueAtTime(0.11, now);
        hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        noise.connect(hp).connect(hGain).connect(ctx.destination);
        noise.start(now);
      }

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      const accent = step % 3 === 0 ? 1.55 : 1.0;

      osc.type = step % 2 === 0 ? "sawtooth" : "square";
      osc.frequency.setValueAtTime(notesHz[step % notesHz.length], now);

      filter.type = "lowpass";
      filter.Q.setValueAtTime(resRef.current, now);
      filter.frequency.setValueAtTime(cutoffRef.current * accent, now);
      filter.frequency.exponentialRampToValueAtTime(160, now + 0.085);

      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);

      setProgress(((step % 16) / 15) * 100);
      step = (step + 1) % 16;
    }, stepMs);
  };

  const toggleTrack = (track: LabTrack) => {
    if (activeId === track.id && isPlaying) {
      stopAll();
      return;
    }

    stopAll();
    setActiveId(track.id);

    if (track.mode === "synth170") {
      start170AcidEngine();
      setIsPlaying(true);
      return;
    }

    if (audioRef.current && track.audioSrc) {
      if (audioRef.current.src !== window.location.origin + track.audioSrc) {
        audioRef.current.src = track.audioSrc;
      }
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const triggerOneShot = (id: string, src: string) => {
    stopAll();
    setActiveId(id);
    if (audioRef.current) {
      audioRef.current.src = src;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>, track: LabTrack) => {
    if (track.mode !== "mp3" || activeId !== track.id || !audioRef.current || !audioRef.current.duration) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audioRef.current.currentTime = ratio * audioRef.current.duration;
  };

  return (
    <div>
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (el && el.duration) {
            setProgress((el.currentTime / el.duration) * 100);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setProgress(0);
        }}
      />

      <div style={{ display: "grid", gap: 24 }}>
        <div className="player-shell">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div className="kicker-line">
                <Disc3 size={14} />
                <span>NOBIS23 · WIDERSPRUCH23 · MENTALSHIFT23</span>
              </div>
              <h3 className="font-display" style={{ fontSize: "1.65rem", marginTop: 4 }}>
                {isEn
                  ? "Acid, Tekno & Drum and Bass at 162–170 BPM"
                  : "Acid, Tekno und Drum and Bass mit 170 BPM"}
              </h3>
            </div>
            <span className="badge-chip acid">
              <Volume2 size={12} /> {isEn ? "100% Own Synthesis" : "Alles selbst gemacht"}
            </span>
          </div>

          <div className="grid-2" style={{ alignItems: "start", gap: 20 }}>
            <div>
              {/* 12" Vinyl & Digital Milestone: OMEGA // ALPHA */}
              <div
                style={{
                  background: "var(--panel)",
                  border: "1px solid var(--magenta)",
                  borderRadius: "var(--radius-sm)",
                  padding: "14px",
                  marginBottom: 14,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  flexWrap: "wrap",
                }}
              >
                <img
                  src="/img/covers/omega-alpha-vinyl-cover.jpg"
                  alt={
                    isEn
                      ? "NOBIS23 - OMEGA // ALPHA 12-inch vinyl cover"
                      : "NOBIS23 - OMEGA // ALPHA 12-Zoll-Vinyl Cover"
                  }
                  width={84}
                  height={84}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 8,
                    objectFit: "cover",
                    flexShrink: 0,
                    border: "1px solid var(--line)",
                  }}
                />
                <div style={{ flex: "1 1 240px", minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flexWrap: "wrap",
                      marginBottom: 6,
                    }}
                  >
                    <span className="badge-chip magenta">
                      {isEn
                        ? '12" VINYL (DEC 21, 2026) · DIGITAL (JAN 7, 2027)'
                        : "12-ZOLL-VINYL (21.12.2026) · DIGITAL (07.01.2027)"}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--text)" }}>
                    NOBIS23 — OMEGA // ALPHA
                  </div>
                  <div
                    className="font-mono"
                    style={{ fontSize: "0.71rem", color: "var(--muted)", marginTop: 2 }}
                  >
                    {isEn
                      ? "4 Tracks · 30:04 min · 162 BPM · Vinyl via SoundCloud × elasticStage (Dec 21) · Digital on Spotify, Apple Music & more (Jan 7, 2027)"
                      : "4 Tracks · 30:04 Min · 162 BPM · Vinyl via SoundCloud × elasticStage (21.12.) · Digital auf Spotify, Apple Music & Co. (07.01.2027)"}
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--text)",
                      marginTop: 8,
                      display: "grid",
                      gap: 3,
                    }}
                  >
                    <div>
                      <span style={{ color: "var(--magenta)", fontWeight: 700 }}>
                        {isEn ? "Side A (15:35):" : "Seite A (15:35):"}
                      </span>{" "}
                      Birth (8:47) · Die Stille davor (6:48)
                    </div>
                    <div>
                      <span style={{ color: "var(--cyan)", fontWeight: 700 }}>
                        {isEn ? "Side B (14:29):" : "Seite B (14:29):"}
                      </span>{" "}
                      Silent Crying Angels (8:47) · Kleine Seele (5:42)
                    </div>
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 14,
                      flexWrap: "wrap",
                      marginTop: 10,
                    }}
                  >
                    <a
                      href="https://soundcloud.com/nobis23/birth-melancholic-mental-tekno"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono"
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--magenta)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      Birth (SoundCloud) <ExternalLink size={11} aria-hidden="true" />
                    </a>
                    <a
                      href="https://soundcloud.com/nobis23/silent-crying-angels"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono"
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--cyan)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      Silent Crying Angels (SoundCloud) <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* New Release Highlight: Fragile Giants */}
              <div
                style={{
                  background: "var(--panel)",
                  border: "1px solid var(--acid)",
                  borderRadius: "var(--radius-sm)",
                  padding: "10px 14px",
                  marginBottom: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text)" }}>
                  <span style={{ color: "var(--acid)", fontWeight: 700 }}>
                    {isEn ? "OUT NOW (DEC 11, 2026):" : "NEU (11.12.2026):"}
                  </span>{" "}
                  NOBIS23 — Fragile Giants{" "}
                  <span style={{ color: "var(--muted)" }}>(Single · 6:50 · Techno)</span>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                  <a
                    href="https://open.spotify.com/track/6isShqL93rLVC0LOSAoqJN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--acid)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    Spotify <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href="https://music.apple.com/at/album/fragile-giants/6834343172"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--cyan)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    Apple Music <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Live 303 Macro Strip */}
              <div
                style={{
                  background: "var(--panel)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                  padding: "12px 14px",
                  marginBottom: 16,
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.7rem",
                    color: "var(--acid)",
                    marginBottom: 8,
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Sliders size={12} />{" "}
                    {isEn
                      ? "LIVE 303 FILTER (FOR TRACK 01: DIE RACHE DER FRAKTALE)"
                      : "LIVE 303-FILTER (FÜR TRACK 01: DIE RACHE DER FRAKTALE)"}
                  </span>
                  <span>
                    {cutoffHz} HZ · Q {resonance}
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  <label style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    Cutoff ({cutoffHz} Hz)
                    <input
                      type="range"
                      className="range-input"
                      min={260}
                      max={2800}
                      step={20}
                      value={cutoffHz}
                      onChange={(e) => setCutoffHz(Number(e.target.value))}
                    />
                  </label>
                  <label style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    Resonance ({resonance})
                    <input
                      type="range"
                      className="range-input"
                      min={2}
                      max={22}
                      step={1}
                      value={resonance}
                      onChange={(e) => setResonance(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Right column inside player: Tracklist, One-Shots & Spotify Gate */}
            <div>
              <div>
                {LAB_TRACKS.map((track, idx) => {
                  const active = activeId === track.id && isPlaying;
                  const trackKey = isEn ? track.keyEn : track.keyDe;
                  const trackStyle = isEn ? track.styleEn : track.styleDe;
                  return (
                    <div key={track.id} className={`track-row ${active ? "active" : ""}`}>
                      <button
                        type="button"
                        className="play-circle"
                        aria-label={
                          isEn
                            ? `${active ? "Pause" : "Play"} ${track.title}`
                            : `${track.title} ${active ? "pausieren" : "abspielen"}`
                        }
                        onClick={() => toggleTrack(track)}
                      >
                        {active ? <Pause size={16} /> : <Play size={16} />}
                      </button>

                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                          <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--dim)" }}>
                            0{idx + 1}
                          </span>
                          <strong style={{ fontSize: "0.96rem" }}>{track.title}</strong>
                        </div>
                        <div
                          className="font-mono"
                          style={{ fontSize: "0.71rem", color: "var(--muted)", marginTop: 2 }}
                        >
                          {track.artist} · {track.bpm} · {trackKey} · {trackStyle}
                        </div>
                        {activeId === track.id && (
                          <div
                            className="progress-rail"
                            role="progressbar"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(progress)}
                            onClick={(e) => handleSeek(e, track)}
                          >
                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                          </div>
                        )}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-end",
                          gap: 6,
                        }}
                      >
                        <span
                          className="font-mono"
                          style={{
                            fontSize: "0.7rem",
                            color: active ? "var(--acid)" : "var(--dim)",
                          }}
                        >
                          {track.duration}
                        </span>
                        <a
                          href={track.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono"
                          style={{
                            fontSize: "0.66rem",
                            color: "var(--cyan)",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          SC <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* One-Shot Synth & FX Pads */}
              <div style={{ marginTop: 18 }}>
                <div
                  className="font-mono"
                  style={{ fontSize: "0.7rem", color: "var(--muted)", marginBottom: 8 }}
                >
                  SHIFT23 &amp; FX RACK ONE-SHOT TRIGGERS:
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: 8,
                  }}
                >
                  {ONE_SHOT_PADS.map((pad) => {
                    const padActive = activeId === pad.id && isPlaying;
                    return (
                      <button
                        key={pad.id}
                        type="button"
                        className={`btn-ghost ${padActive ? "active" : ""}`}
                        style={{
                          justifyContent: "flex-start",
                          whiteSpace: "normal",
                          textAlign: "left",
                        }}
                        onClick={() => triggerOneShot(pad.id, pad.src)}
                      >
                        <span>{padActive ? "❚❚" : "▶"}</span>
                        <span>{isEn ? pad.labelEn : pad.labelDe}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Two-Click Privacy Spotify Gate */}
              <div
                style={{
                  marginTop: 18,
                  padding: 14,
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-sm)",
                  background: "#050608",
                }}
              >
                {!spotifyUnlocked ? (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text)" }}>
                        SPOTIFY EP STREAM: MENTALSHIFT23 — FREI WIE DAS MORGENLICHT
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "var(--dim)" }}>
                        {isEn
                          ? "Loads from open.spotify.com only on click · sends your IP address and browser headers to Spotify."
                          : "Lädt erst beim Klick von open.spotify.com · dabei gehen deine IP-Adresse und Browser-Angaben an Spotify."}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setSpotifyUnlocked(true)}
                    >
                      {isEn ? "Load Spotify player" : "Spotify-Player hier laden"}
                    </button>
                  </div>
                ) : (
                  <iframe
                    title="Spotify Player: MentalShift23 – Frei wie das Morgenlicht"
                    src="https://open.spotify.com/embed/album/29pcqq0WX0p4ekHx7AtFwo?theme=0"
                    width="100%"
                    height="152"
                    style={{ border: 0, borderRadius: 8 }}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Full-width Digital Vault & Immediate Downloads */}
        <div>
          {vaultSlot ? (
            vaultSlot
          ) : (
            <div className="w-card featured">
              <span className="badge-chip acid">ABLETON LIVE 12 · RACKS &amp; VST3 SUITE</span>
              <h3 className="font-display" style={{ fontSize: "1.9rem" }}>
                {isEn
                  ? "Studio Racks, NOBIS23 DSP Suite & SHIFT23"
                  : "Werkstatt Racks, VST3 & Studio-Rezepte"}
              </h3>
              <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>
                {isEn
                  ? "Built in the exact same sessions as 'Die Rache der Fraktale' and 'Yuga I': phase-locked 170 BPM offbeat basslines, NOBIS23 DSP Suite, SHIFT23 VST3, and 15 concise Kitchen recipe books."
                  : "Direkt aus denselben Sessions wie „Die Rache der Fraktale“ und „Yuga I“: phasenstabile 170-BPM-Offbeat-Basslines, Acid-Makro-Racks, SHIFT23 VST3 und 15 kompakte Kitchen-Handbücher (inkl. 4 Spar-Bundles)."}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                <a href={lp("/plugins")} className="btn-acid">
                  {isEn ? "Explore 6 VST3 Plugins →" : "SHIFT23 & DSP Suite ansehen →"}
                </a>
                <a href={lp("/kitchen-buecher")} className="btn-outline">
                  {isEn ? "15 Kitchen Books & Bundles →" : "15 Kitchen-Bücher & Bundles →"}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
