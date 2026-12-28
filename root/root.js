/* ROOT · New Renaissance 2k27
   Clientseitiges Root-Note-Instrument. Kein Tracking, kein Server-Upload. */
(function () {
  var canvas = document.getElementById("root-canvas");
  var statusEl = document.getElementById("root-status");
  var noteLabel = document.getElementById("root-note-label");
  var hzLabel = document.getElementById("root-hz-label");
  var keysEl = document.getElementById("root-keys");
  var armBtn = document.getElementById("root-arm");
  var pulseBtn = document.getElementById("root-pulse");
  var fifthBtn = document.getElementById("root-fifth");
  var gainEl = document.getElementById("root-gain");
  var meter = document.getElementById("root-meter");
  var langBtn = document.getElementById("root-lang");

  var NOTES = [
    { id: "F1", hz: 43.65 },
    { id: "G1", hz: 49.0 },
    { id: "A1", hz: 55.0 },
    { id: "H1", hz: 61.74 },
    { id: "C2", hz: 65.41 },
    { id: "D2", hz: 73.42 },
    { id: "E2", hz: 82.41 },
    { id: "F2", hz: 87.31 }
  ];

  var locale = "de";
  try {
    var params = new URLSearchParams(location.search);
    if (params.get("lang") === "en") locale = "en";
  } catch (e) {}

  var copy = {
    de: {
      idle: "Noch stumm. Ein Tipp startet Audio und 162-BPM-Puls.",
      live: "Instrument läuft. Tippe eine Root-Note.",
      arm: "Instrument starten",
      armed: "Instrument läuft",
      pulseOn: "Puls an",
      pulseOff: "Puls aus",
      lang: "EN"
    },
    en: {
      idle: "Still muted. One tap starts audio and the 162 BPM pulse.",
      live: "Instrument is live. Tap a root note.",
      arm: "Start instrument",
      armed: "Instrument live",
      pulseOn: "Pulse on",
      pulseOff: "Pulse off",
      lang: "DE"
    }
  };

  var ctx = null;
  var master = null;
  var analyser = null;
  var osc = null;
  var fifth = null;
  var oscGain = null;
  var fifthGain = null;
  var current = NOTES[3];
  var armed = false;
  var pulseOn = false;
  var fifthOn = false;
  var pulseTimer = 0;
  var raf = 0;

  function t(key) {
    return copy[locale][key];
  }

  function applyLocale() {
    document.documentElement.lang = locale;
    document.querySelectorAll("[data-de]").forEach(function (el) {
      el.textContent = locale === "en" ? el.getAttribute("data-en") : el.getAttribute("data-de");
    });
    if (langBtn) langBtn.textContent = t("lang");
    if (pulseBtn) pulseBtn.textContent = pulseOn ? t("pulseOn") : t("pulseOff");
    if (armBtn) armBtn.textContent = armed ? t("armed") : t("arm");
    if (statusEl) statusEl.textContent = armed ? t("live") : t("idle");
  }

  function setNote(note) {
    current = note;
    if (noteLabel) noteLabel.textContent = note.id;
    if (hzLabel) hzLabel.textContent = note.hz.toFixed(2);
    if (keysEl) {
      Array.prototype.forEach.call(keysEl.querySelectorAll("button"), function (btn) {
        btn.setAttribute("aria-pressed", String(btn.dataset.note === note.id));
      });
    }
    if (!armed || !osc) return;
    var now = ctx.currentTime;
    osc.frequency.cancelScheduledValues(now);
    osc.frequency.setTargetAtTime(note.hz, now, 0.03);
    if (fifth) {
      fifth.frequency.cancelScheduledValues(now);
      fifth.frequency.setTargetAtTime(note.hz * 1.5, now, 0.03);
    }
  }

  function ensureAudio() {
    if (ctx) return ctx.resume();
    var AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    osc = ctx.createOscillator();
    fifth = ctx.createOscillator();
    oscGain = ctx.createGain();
    fifthGain = ctx.createGain();
    var filter = ctx.createBiquadFilter();
    osc.type = "sine";
    fifth.type = "triangle";
    osc.frequency.value = current.hz;
    fifth.frequency.value = current.hz * 1.5;
    oscGain.gain.value = 0.0001;
    fifthGain.gain.value = 0.0001;
    filter.type = "lowpass";
    filter.frequency.value = 420;
    osc.connect(oscGain);
    fifth.connect(fifthGain);
    oscGain.connect(filter);
    fifthGain.connect(filter);
    filter.connect(master);
    master.connect(analyser);
    analyser.connect(ctx.destination);
    osc.start();
    fifth.start();
    setGain();
    return ctx.resume();
  }

  function setGain() {
    if (!master || !gainEl) return;
    master.gain.setTargetAtTime(Number(gainEl.value) / 100 * 0.7, ctx.currentTime, 0.03);
  }

  function arm() {
    return ensureAudio().then(function () {
      armed = true;
      var now = ctx.currentTime;
      oscGain.gain.cancelScheduledValues(now);
      oscGain.gain.setTargetAtTime(0.85, now, 0.04);
      if (armBtn) armBtn.textContent = t("armed");
      if (statusEl) statusEl.textContent = t("live");
      if (!raf) draw();
    });
  }

  function triggerPulse() {
    if (!armed || !pulseOn || !ctx) return;
    var now = ctx.currentTime;
    oscGain.gain.cancelScheduledValues(now);
    oscGain.gain.setValueAtTime(0.18, now);
    oscGain.gain.exponentialRampToValueAtTime(0.95, now + 0.02);
    oscGain.gain.exponentialRampToValueAtTime(0.22, now + 0.18);
  }

  function draw() {
    if (!canvas) return;
    var c = canvas.getContext("2d");
    var dpr = window.devicePixelRatio || 1;
    var w = (canvas.width = Math.floor(window.innerWidth * dpr));
    var h = (canvas.height = Math.floor(window.innerHeight * dpr));
    c.clearRect(0, 0, w, h);
    var cx = w * 0.5;
    var cy = h * 0.42;
    var time = performance.now() / 1000;
    var peak = 0.08;
    if (analyser && armed) {
      var data = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(data);
      for (var i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i] / 128 - 1));
    }
    if (meter) meter.style.width = Math.min(100, Math.round(peak * 140)) + "%";

    for (var ring = 0; ring < 7; ring++) {
      var radius = (80 + ring * 46 + peak * 90 + Math.sin(time * 1.4 + ring) * 8) * dpr;
      c.beginPath();
      c.strokeStyle = ring % 2 ? "rgba(0,240,255,.18)" : "rgba(204,255,0,.2)";
      c.lineWidth = 1.4 * dpr;
      c.arc(cx, cy, radius, 0, Math.PI * 2);
      c.stroke();
    }

    if (analyser && armed) {
      var wave = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(wave);
      c.beginPath();
      c.strokeStyle = "rgba(204,255,0,.85)";
      c.lineWidth = 2 * dpr;
      for (var x = 0; x < wave.length; x++) {
        var px = (x / (wave.length - 1)) * w;
        var py = cy + (wave[x] / 128 - 1) * h * 0.16;
        if (x === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    }
    raf = window.requestAnimationFrame(draw);
  }

  NOTES.forEach(function (note) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "root-key";
    btn.dataset.note = note.id;
    btn.textContent = note.id;
    btn.setAttribute("aria-pressed", String(note.id === current.id));
    btn.addEventListener("click", function () {
      arm().then(function () { setNote(note); });
    });
    keysEl.appendChild(btn);
  });

  if (armBtn) armBtn.addEventListener("click", function () { arm(); });
  if (gainEl) gainEl.addEventListener("input", function () { if (armed) setGain(); });
  if (pulseBtn) {
    pulseBtn.addEventListener("click", function () {
      arm().then(function () {
        pulseOn = !pulseOn;
        pulseBtn.setAttribute("aria-pressed", String(pulseOn));
        pulseBtn.textContent = pulseOn ? t("pulseOn") : t("pulseOff");
        window.clearInterval(pulseTimer);
        if (pulseOn) {
          triggerPulse();
          pulseTimer = window.setInterval(triggerPulse, Math.round(60000 / 162));
        }
      });
    });
  }
  if (fifthBtn) {
    fifthBtn.addEventListener("click", function () {
      arm().then(function () {
        fifthOn = !fifthOn;
        fifthBtn.setAttribute("aria-pressed", String(fifthOn));
        var now = ctx.currentTime;
        fifthGain.gain.cancelScheduledValues(now);
        fifthGain.gain.setTargetAtTime(fifthOn ? 0.18 : 0.0001, now, 0.04);
      });
    });
  }
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      locale = locale === "de" ? "en" : "de";
      applyLocale();
    });
  }

  setNote(current);
  applyLocale();
  draw();
})();
