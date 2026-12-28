/* NOBIS23 DSP A/B-Player
   Quelle: vorhandene Repo-Loops unter /audio/. Optional können später
   /audio/dsp/dry.mp3 und /audio/dsp/wet.mp3 eingehängt werden.
   Umschalten erfolgt über Gain-Crossfades, damit keine Knackser entstehen. */
(function () {
  var root = document.getElementById("dsp-ab-player");
  if (!root) return;

  var playBtn = document.getElementById("dsp-play");
  var dryBtn = document.getElementById("dsp-ab-dry");
  var wetBtn = document.getElementById("dsp-ab-wet");
  var wave = document.getElementById("dsp-wave");
  var meter = document.getElementById("dsp-meter-fill");
  var statusEl = document.getElementById("dsp-status");
  var sourceEl = document.getElementById("dsp-source");
  var locale = (document.documentElement.lang || "de").toLowerCase().indexOf("en") === 0 ? "en" : "de";

  var copy = locale === "en"
    ? {
        idle: "Press play, then switch Dry / DSP.",
        loading: "Loading audio…",
        playingDry: "Playing dry loop.",
        playingWet: "Playing DSP-processed loop.",
        paused: "Paused.",
        missing: "Audio file missing. Check /audio/ in the repo.",
        filePair: "Using dedicated dry/wet files from /audio/dsp/.",
        repoLoop: "Using the existing Acid loop from /audio/shift23/ with live DSP processing."
      }
    : {
        idle: "Play drücken, dann Vorher / DSP umschalten.",
        loading: "Audio wird geladen…",
        playingDry: "Vorher-Loop läuft.",
        playingWet: "DSP-bearbeiteter Loop läuft.",
        paused: "Pausiert.",
        missing: "Audiodatei fehlt. Bitte /audio/ im Repo prüfen.",
        filePair: "Eigene Dry/Wet-Dateien aus /audio/dsp/ aktiv.",
        repoLoop: "Vorhandener Acid-Loop aus /audio/shift23/, DSP-Seite in Echtzeit."
      };

  var FALLBACK_SRC = "/audio/shift23/preset_AcidMorgenlicht.mp3";
  var OPTIONAL_DRY = "/audio/dsp/dry.mp3";
  var OPTIONAL_WET = "/audio/dsp/wet.mp3";

  var ctx = null;
  var dryGain = null;
  var wetGain = null;
  var analyser = null;
  var master = null;
  var dryBuffer = null;
  var wetBuffer = null;
  var dryNode = null;
  var wetNode = null;
  var startedAt = 0;
  var offset = 0;
  var playing = false;
  var mode = "dry";
  var raf = 0;
  var usingFilePair = false;

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function ensureContext() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    dryGain = ctx.createGain();
    wetGain = ctx.createGain();
    master = ctx.createGain();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    dryGain.gain.value = 1;
    wetGain.gain.value = 0;
    master.gain.value = 0.9;
    dryGain.connect(master);
    wetGain.connect(master);
    master.connect(analyser);
    analyser.connect(ctx.destination);
    return ctx;
  }

  function makeDspChain(context, input) {
    var hp = context.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 28;
    hp.Q.value = 0.7;

    var sub = context.createBiquadFilter();
    sub.type = "lowshelf";
    sub.frequency.value = 62;
    sub.gain.value = 3.4;

    var mud = context.createBiquadFilter();
    mud.type = "peaking";
    mud.frequency.value = 240;
    mud.Q.value = 0.9;
    mud.gain.value = -2.2;

    var crack = context.createBiquadFilter();
    crack.type = "peaking";
    crack.frequency.value = 2800;
    crack.Q.value = 0.8;
    crack.gain.value = 2.1;

    var shaper = context.createWaveShaper();
    var curve = new Float32Array(1024);
    for (var i = 0; i < curve.length; i++) {
      var x = (i / (curve.length - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * 1.55);
    }
    shaper.curve = curve;
    shaper.oversample = "2x";

    var comp = context.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 8;
    comp.ratio.value = 3.4;
    comp.attack.value = 0.006;
    comp.release.value = 0.12;

    input.connect(hp);
    hp.connect(sub);
    sub.connect(mud);
    mud.connect(crack);
    crack.connect(shaper);
    shaper.connect(comp);
    return comp;
  }

  function decode(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error("missing " + url);
      return res.arrayBuffer();
    }).then(function (buf) {
      ensureContext();
      return ctx.decodeAudioData(buf.slice(0));
    });
  }

  function loadBuffers() {
    setStatus(copy.loading);
    return Promise.all([decode(OPTIONAL_DRY), decode(OPTIONAL_WET)]).then(function (pair) {
      usingFilePair = true;
      dryBuffer = pair[0];
      wetBuffer = pair[1];
      if (sourceEl) sourceEl.textContent = copy.filePair;
    }).catch(function () {
      usingFilePair = false;
      return decode(FALLBACK_SRC).then(function (buf) {
        dryBuffer = buf;
        wetBuffer = buf;
        if (sourceEl) sourceEl.textContent = copy.repoLoop;
      });
    }).catch(function () {
      setStatus(copy.missing);
      throw new Error("audio-missing");
    });
  }

  function stopNodes() {
    [dryNode, wetNode].forEach(function (node) {
      if (!node) return;
      try { node.stop(); } catch (e) {}
      try { node.disconnect(); } catch (e2) {}
    });
    dryNode = null;
    wetNode = null;
  }

  function startNodes(when, startOffset) {
    stopNodes();
    dryNode = ctx.createBufferSource();
    wetNode = ctx.createBufferSource();
    dryNode.buffer = dryBuffer;
    wetNode.buffer = wetBuffer;
    dryNode.loop = true;
    wetNode.loop = true;
    dryNode.connect(dryGain);
    if (usingFilePair) {
      wetNode.connect(wetGain);
    } else {
      var chainIn = ctx.createGain();
      wetNode.connect(chainIn);
      makeDspChain(ctx, chainIn).connect(wetGain);
    }
    var safeOffset = startOffset % dryBuffer.duration;
    dryNode.start(when, safeOffset);
    wetNode.start(when, usingFilePair ? (startOffset % wetBuffer.duration) : safeOffset);
  }

  function currentOffset() {
    if (!playing || !ctx) return offset;
    return offset + (ctx.currentTime - startedAt);
  }

  function applyMode(next, immediate) {
    mode = next;
    if (dryBtn) dryBtn.setAttribute("aria-pressed", String(mode === "dry"));
    if (wetBtn) wetBtn.setAttribute("aria-pressed", String(mode === "wet"));
    if (!ctx || !dryGain || !wetGain) return;
    var now = ctx.currentTime;
    var fade = immediate ? 0.01 : 0.045;
    dryGain.gain.cancelScheduledValues(now);
    wetGain.gain.cancelScheduledValues(now);
    dryGain.gain.setTargetAtTime(mode === "dry" ? 1 : 0, now, fade);
    wetGain.gain.setTargetAtTime(mode === "wet" ? 1 : 0, now, fade);
    if (playing) setStatus(mode === "dry" ? copy.playingDry : copy.playingWet);
  }

  function draw() {
    if (!analyser || !wave) return;
    var canvas = wave;
    var c = canvas.getContext("2d");
    var w = canvas.width = canvas.clientWidth * (window.devicePixelRatio || 1);
    var h = canvas.height = canvas.clientHeight * (window.devicePixelRatio || 1);
    var data = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(data);
    c.clearRect(0, 0, w, h);
    c.strokeStyle = mode === "wet" ? "#ccff00" : "#00f0ff";
    c.lineWidth = 2 * (window.devicePixelRatio || 1);
    c.beginPath();
    var peak = 0;
    for (var i = 0; i < data.length; i++) {
      var v = data[i] / 128 - 1;
      peak = Math.max(peak, Math.abs(v));
      var x = (i / (data.length - 1)) * w;
      var y = (0.5 + v * 0.42) * h;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    if (meter) meter.style.width = Math.min(100, Math.round(peak * 140)) + "%";
    raf = window.requestAnimationFrame(draw);
  }

  function play() {
    ensureContext();
    var resume = ctx.state === "suspended" ? ctx.resume() : Promise.resolve();
    return resume.then(function () {
      return dryBuffer ? null : loadBuffers();
    }).then(function () {
      startNodes(ctx.currentTime + 0.02, offset);
      startedAt = ctx.currentTime;
      playing = true;
      if (playBtn) playBtn.textContent = locale === "en" ? "Pause" : "Pause";
      applyMode(mode, true);
      if (!raf) draw();
    }).catch(function () {});
  }

  function pause() {
    if (!playing) return;
    offset = currentOffset();
    stopNodes();
    playing = false;
    if (playBtn) playBtn.textContent = locale === "en" ? "Play" : "Play";
    setStatus(copy.paused);
    if (meter) meter.style.width = "0%";
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (playing) pause();
      else play();
    });
  }
  if (dryBtn) dryBtn.addEventListener("click", function () { applyMode("dry"); });
  if (wetBtn) wetBtn.addEventListener("click", function () { applyMode("wet"); });

  applyMode("dry", true);
  setStatus(copy.idle);
})();
