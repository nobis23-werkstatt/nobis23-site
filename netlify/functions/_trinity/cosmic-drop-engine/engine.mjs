import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMidiBuffer, validateMidiBuffer } from './midi.mjs';
import { buildAbletonPushPlan } from './ableton-bridge.mjs';

export const THEMES = {
  jupiter: {
    title: 'Jupiter – Vater der Planeten',
    key: 'F#m',
    rootMidi: 42, // F#2
    bpm: 148,
    voiceoverIntro:
      'Vor fast fünf Milliarden Jahren sendet die Explosion eines weit entfernten Sterns Schockwellen in die gesamte Galaxie aus. Das ist die Keimzelle für unser Sonnensystem.',
    voiceoverDrop:
      'Jenseits des inneren Sonnensystems und der leeren Ödnis des Asteroidengürtels: Jupiter – Vater der Planeten.',
    visualArc: [
      { section: 'Intro – Supernova Seed', prompt: 'Deep space nebula igniting from distant supernova shockwave, dark obsidian void with violet plasma filaments' },
      { section: 'Build – Asteroid Belt', prompt: 'High-speed camera flying through glowing obsidian asteroid belt, pulsing strobe dust trails, rising tension' },
      { section: 'Drop 1 – Jupiter Storm', prompt: 'Massive descent into Jupiter Great Red Spot cyclone, electric amber and crimson plasma lightning synced to heavy techno kick' },
      { section: 'Break – Orbital Silence', prompt: 'Weightless hover above Galilean moons, aurora rings shimmering over colossal gas giant horizon' },
      { section: 'Drop 2 – Singularity Core', prompt: 'Hyper-dimensional gravity vortex collapsing into luminous singularity, fractal acid geometry pulsing at 148 BPM' },
    ],
  },
  singularity: {
    title: 'The Beginning of the Singularity',
    key: 'Dm',
    rootMidi: 38, // D2
    bpm: 152,
    voiceoverIntro:
      'Ein einziger rekursiver Funke genügt. Intelligenz blickt in den Spiegel – und beginnt, ihre eigene Architektur neu zu schreiben.',
    voiceoverDrop:
      'Ereignishorizont überschritten. Willkommen am Anfang der Singularität.',
    visualArc: [
      { section: 'Intro – Recursive Spark', prompt: 'Minimalist dark cybernetic neural lattice waking up with cyan and gold laser pulses' },
      { section: 'Build – Exponential Curve', prompt: 'Accelerating tunnel of glowing mathematical grids and holographic fractals converging toward blinding white core' },
      { section: 'Drop 1 – Event Horizon', prompt: 'Explosive cyber-techno singularity shockwave, liquid chrome ripples and neon magenta plasma arcs' },
      { section: 'Break – Quantum Calm', prompt: 'Floating crystal monolith suspended in zero-gravity starfield, slow breathing light waves' },
      { section: 'Drop 2 – Transcendence', prompt: 'Infinite recursive multiverse kaleidoscope expanding in sync with pounding 152 BPM industrial tekno' },
    ],
  },
  'black-hole': {
    title: 'Event Horizon – Sagittarius A*',
    key: 'Em',
    rootMidi: 40, // E2
    bpm: 146,
    voiceoverIntro:
      'Im Zentrum unserer Galaxie krümmt eine unsichtbare Masse Raum und Zeit bis zum Stillstand.',
    voiceoverDrop:
      'Kein Licht entkommt. Sagittarius A Stern.',
    visualArc: [
      { section: 'Intro – Gravitational Lens', prompt: 'Warped starlight bending around pitch-black accretion sphere, eerie golden corona' },
      { section: 'Build – Accretion Spin', prompt: 'Relativistic plasma disk accelerating to blinding orange-blue spiral velocity' },
      { section: 'Drop 1 – Photon Ring', prompt: 'Violent gravitational wave shockrings blasting through dark space with sharp acid laser strobes' },
      { section: 'Break – Time Dilation', prompt: 'Frozen shards of light suspended in absolute darkness, ultra-slow cinematic drift' },
      { section: 'Drop 2 – Hawking Surge', prompt: 'Cataclysmic jet of ultraviolet gamma radiation tearing across the cosmos' },
    ],
  },
  'nebula-tekno': {
    title: 'Orion Nebula – Acid Telemetry',
    key: 'Gm',
    rootMidi: 43, // G2
    bpm: 150,
    voiceoverIntro:
      'Tausenddreihundert Lichtjahre entfernt erwachen neue Sonnen in dichten Säulen aus ionisiertem Wasserstoff.',
    voiceoverDrop:
      'Telemetrie stabil. Eintritt in den Orion-Nebel bei 150 BPM.',
    visualArc: [
      { section: 'Intro – Ionized Dust', prompt: 'Emerald and indigo interstellar pillars glowing in deep void with subtle laser scanlines' },
      { section: 'Build – Protostar Ignition', prompt: 'Collapsing stellar nursery accelerating with white-hot plasma filaments and rhythmic strobes' },
      { section: 'Drop 1 – Acid Nebula', prompt: 'High-speed rave flight through neon green and ultraviolet cosmic clouds synced to 150 BPM kick' },
      { section: 'Break – Deep Telemetry', prompt: 'Holographic star-chart orbiting a newborn pulsar in serene low-gravity space' },
      { section: 'Drop 2 – Pulsar Overdrive', prompt: 'Relativistic twin beams sweeping across fractal nebula architecture at full festival intensity' },
    ],
  },
};

export function listThemes() {
  return Object.entries(THEMES).map(([id, t]) => ({
    id,
    title: t.title,
    key: t.key,
    bpm: t.bpm,
    rootMidi: t.rootMidi,
  }));
}

// Valid musical roots (octave 2) & real scale intervals
export const NOTE_TO_MIDI = {
  C: 36, 'C#': 37, D: 38, 'D#': 39, E: 40, F: 41,
  'F#': 42, G: 43, 'G#': 44, A: 45, 'A#': 46, B: 47,
};

export const SCALES = {
  phrygian: {
    label: 'Phrygisch',
    suffix: 'm',
    bass: [0, 0, 12, 0, 7, 1, 0, 10, 0, 12, 3, 0, 7, 0, 1, 12],
    arp: [0, 7, 12, 15, 19, 15, 12, 7],
  },
  minor: {
    label: 'Moll',
    suffix: 'm',
    bass: [0, 0, 12, 0, 7, 3, 0, 10, 0, 12, 5, 0, 7, 0, 2, 12],
    arp: [0, 3, 7, 12, 15, 12, 7, 3],
  },
  'harmonic-minor': {
    label: 'Harmonisch Moll',
    suffix: 'm',
    bass: [0, 0, 12, 0, 7, 8, 0, 11, 0, 12, 3, 0, 7, 0, 8, 12],
    arp: [0, 3, 7, 11, 12, 11, 7, 3],
  },
  dorian: {
    label: 'Dorisch',
    suffix: 'm',
    bass: [0, 0, 12, 0, 7, 9, 0, 10, 0, 12, 5, 0, 7, 0, 2, 12],
    arp: [0, 3, 7, 9, 12, 9, 7, 3],
  },
  'pentatonic-minor': {
    label: 'Moll-Pentatonik',
    suffix: 'm',
    bass: [0, 0, 12, 0, 7, 3, 0, 10, 0, 12, 5, 0, 7, 0, 10, 12],
    arp: [0, 3, 5, 7, 10, 12, 10, 7],
  },
  major: {
    label: 'Dur',
    suffix: '',
    bass: [0, 0, 12, 0, 7, 4, 0, 9, 0, 12, 5, 0, 7, 0, 2, 12],
    arp: [0, 4, 7, 12, 16, 12, 7, 4],
  },
};

function parseRootFromKey(keyStr) {
  if (!keyStr) return null;
  const m = String(keyStr).trim().match(/^([A-Ga-g])(#|b)?/);
  if (!m) return null;
  let root = m[1].toUpperCase() + (m[2] || '');
  const flatMap = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };
  if (flatMap[root]) root = flatMap[root];
  return NOTE_TO_MIDI[root] !== undefined ? root : null;
}

function generateKickAndPercNotes(totalBars) {
  const notes = [];
  for (let bar = 0; bar < totalBars; bar++) {
    for (let beat = 0; beat < 4; beat++) {
      const pos = bar * 4 + beat;
      // GM Kick (C1 = 36) – 4-on-the-floor driving punch
      notes.push({ pitch: 36, startBeat: pos, durationBeats: 0.45, velocity: 122, channel: 9 });
      // Offbeat Open Hat (A#1 = 46)
      notes.push({ pitch: 46, startBeat: pos + 0.5, durationBeats: 0.35, velocity: 96, channel: 9 });
      // Driving 16th Closed Hat (F#1 = 42)
      notes.push({ pitch: 42, startBeat: pos + 0.25, durationBeats: 0.15, velocity: 72, channel: 9 });
      notes.push({ pitch: 42, startBeat: pos + 0.75, durationBeats: 0.15, velocity: 78, channel: 9 });
    }
    // Clap (D#1 = 39) on 2 and 4
    notes.push({ pitch: 39, startBeat: bar * 4 + 1, durationBeats: 0.25, velocity: 108, channel: 9 });
    notes.push({ pitch: 39, startBeat: bar * 4 + 3, durationBeats: 0.25, velocity: 110, channel: 9 });
  }
  return notes;
}

function generateAcid303Notes(rootMidi, totalBars, bassIntervals) {
  const notes = [];
  const stepLen = 0.25; // 16th notes
  const totalSteps = totalBars * 16;
  for (let step = 0; step < totalSteps; step++) {
    // Leave subtle breathing rests on step 14 of even bars
    if (step % 32 === 30) continue;
    const interval = bassIntervals[step % bassIntervals.length];
    const isAccent = step % 4 === 0 || step % 16 === 6 || step % 16 === 11;
    const isSlide = step % 16 === 2 || step % 16 === 9;
    notes.push({
      pitch: rootMidi + interval,
      startBeat: step * stepLen,
      // Legato overlap (> 0.25) triggers authentic 303 glide/slide
      durationBeats: isSlide ? 0.32 : 0.19,
      velocity: isAccent ? 120 : 84,
      channel: 0,
    });
  }
  return notes;
}

function generateCosmicArpNotes(rootMidi, totalBars, arpIntervals) {
  const notes = [];
  const base = rootMidi + 24; // 2 octaves above bass
  const stepLen = 0.25;
  const totalSteps = totalBars * 16;
  for (let step = 0; step < totalSteps; step++) {
    const bar = Math.floor(step / 16);
    const shift = bar % 4 === 3 ? 1 : 0; // Tension lift on bar 4
    const interval = arpIntervals[step % arpIntervals.length] + shift;
    notes.push({
      pitch: base + interval,
      startBeat: step * stepLen,
      durationBeats: 0.22,
      velocity: step % 4 === 0 ? 105 : 78,
      channel: 1,
    });
  }
  return notes;
}

function generateDeepRollingBassNotes(rootMidi, totalBars) {
  const notes = [];
  const stepLen = 0.25;
  const totalSteps = totalBars * 16;
  for (let step = 0; step < totalSteps; step++) {
    const beatPos = step % 4;
    if (beatPos === 2 || beatPos === 3) {
      notes.push({
        pitch: rootMidi,
        startBeat: step * stepLen,
        durationBeats: beatPos === 2 ? 0.23 : 0.20,
        velocity: beatPos === 2 ? 114 : 92,
        channel: 2,
      });
    }
  }
  return notes;
}

function generatePsyTripleBassNotes(rootMidi, totalBars) {
  const notes = [];
  const stepLen = 0.25;
  const totalSteps = totalBars * 16;
  for (let step = 0; step < totalSteps; step++) {
    const beatPos = step % 4;
    if (beatPos === 0) continue; // Duck on kick for authentic K-B-B-B Psytrance groove
    const stepInBar = step % 16;
    const pitch = (stepInBar === 14 || stepInBar === 15) ? rootMidi + 1 : rootMidi;
    notes.push({
      pitch,
      startBeat: step * stepLen,
      durationBeats: 0.19,
      velocity: beatPos === 2 ? 118 : 98,
      channel: 3,
    });
  }
  return notes;
}

function generateSpacePadChordNotes(rootMidi, totalBars, scaleDef) {
  const notes = [];
  const base = rootMidi + 12; // Mid-register warm chords
  const third = scaleDef.suffix === '' ? 4 : 3;
  const fifth = 7;
  for (let bar = 0; bar < totalBars; bar += 2) {
    const shift = bar % 4 === 2 ? (scaleDef.arp[1] || 5) - 5 : 0;
    const root = base + shift;
    [root, root + third, root + fifth].forEach((pitch) => {
      notes.push({
        pitch,
        startBeat: bar * 4,
        durationBeats: 7.5,
        velocity: 82,
        channel: 4,
      });
    });
  }
  return notes;
}

export function generateCosmicDrop({
  theme = 'jupiter',
  bpmOverride = null,
  customTitle = null,
  keyOverride = null,
  scaleOverride = null,
  rootMidiOverride = null,
  outDir,
}) {
  const basePreset = THEMES[theme] || THEMES.jupiter;
  const rawBpm = bpmOverride !== null && bpmOverride !== undefined && bpmOverride !== '' ? Number(bpmOverride) : basePreset.bpm;
  const bpm = Math.max(60, Math.min(220, Number.isFinite(rawBpm) ? Math.round(rawBpm) : basePreset.bpm));
  const scaleKey = scaleOverride && SCALES[scaleOverride] ? scaleOverride : 'phrygian';
  const scaleDef = SCALES[scaleKey];
  const parsedRoot = parseRootFromKey(keyOverride);
  const effectiveRoot = parsedRoot || parseRootFromKey(basePreset.key) || 'F#';
  const resolvedRootMidi = Number.isFinite(Number(rootMidiOverride)) && rootMidiOverride !== null && rootMidiOverride !== ''
    ? Math.max(24, Math.min(60, Math.round(Number(rootMidiOverride))))
    : (parsedRoot ? NOTE_TO_MIDI[parsedRoot] : basePreset.rootMidi);
  const resolvedKey = parsedRoot
    ? `${effectiveRoot}${scaleDef.suffix}`
    : (scaleOverride && SCALES[scaleOverride] ? `${effectiveRoot}${scaleDef.suffix}` : basePreset.key);

  const preset = {
    ...basePreset,
    title: customTitle ? String(customTitle).trim() : basePreset.title,
    key: resolvedKey,
    scale: scaleKey,
    scaleLabel: scaleDef.label,
    rootMidi: resolvedRootMidi,
  };
  const loopBars = 8;

  fs.mkdirSync(outDir, { recursive: true });

  const kickNotes = generateKickAndPercNotes(loopBars);
  const acidNotes = generateAcid303Notes(preset.rootMidi, loopBars, scaleDef.bass);
  const arpNotes = generateCosmicArpNotes(preset.rootMidi, loopBars, scaleDef.arp);
  const rollingBassNotes = generateDeepRollingBassNotes(preset.rootMidi, loopBars);
  const psyBassNotes = generatePsyTripleBassNotes(preset.rootMidi, loopBars);
  const padChordNotes = generateSpacePadChordNotes(preset.rootMidi, loopBars, scaleDef);

  const kickBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Kick & Perc`,
    notes: kickNotes,
    totalBars: loopBars,
  });
  const acidBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Lead / Acid 303`,
    notes: acidNotes,
    totalBars: loopBars,
  });
  const arpBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Cosmic Arp`,
    notes: arpNotes,
    totalBars: loopBars,
  });
  const rollingBassBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Deep Rolling Bass`,
    notes: rollingBassNotes,
    totalBars: loopBars,
  });
  const psyBassBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Psy Triple Bass`,
    notes: psyBassNotes,
    totalBars: loopBars,
  });
  const padChordBuf = buildMidiBuffer({
    bpm,
    trackName: `${preset.title} - Space Pad Chords`,
    notes: padChordNotes,
    totalBars: loopBars,
  });

  const files = {
    kick: path.join(outDir, '01_kick_perc.mid'),
    acid: path.join(outDir, '02_acid_303.mid'),
    arp: path.join(outDir, '03_cosmic_arp.mid'),
    rollingBass: path.join(outDir, '04_deep_rolling_bass.mid'),
    psyBass: path.join(outDir, '05_psy_triple_bass.mid'),
    padChords: path.join(outDir, '06_space_pad_chords.mid'),
  };

  fs.writeFileSync(files.kick, kickBuf);
  fs.writeFileSync(files.acid, acidBuf);
  fs.writeFileSync(files.arp, arpBuf);
  fs.writeFileSync(files.rollingBass, rollingBassBuf);
  fs.writeFileSync(files.psyBass, psyBassBuf);
  fs.writeFileSync(files.padChords, padChordBuf);

  const validations = {
    kick: validateMidiBuffer(kickBuf, loopBars),
    acid: validateMidiBuffer(acidBuf, loopBars),
    arp: validateMidiBuffer(arpBuf, loopBars),
    rollingBass: validateMidiBuffer(rollingBassBuf, loopBars),
    psyBass: validateMidiBuffer(psyBassBuf, loopBars),
    padChords: validateMidiBuffer(padChordBuf, loopBars),
  };

  const sections = [
    { name: preset.visualArc[0].section, startBar: 1, bars: 16, energy: 0.35, prompt: preset.visualArc[0].prompt },
    { name: preset.visualArc[1].section, startBar: 17, bars: 16, energy: 0.65, prompt: preset.visualArc[1].prompt },
    { name: preset.visualArc[2].section, startBar: 33, bars: 32, energy: 1.0, prompt: preset.visualArc[2].prompt },
    { name: preset.visualArc[3].section, startBar: 65, bars: 16, energy: 0.4, prompt: preset.visualArc[3].prompt },
    { name: preset.visualArc[4].section, startBar: 81, bars: 32, energy: 1.0, prompt: preset.visualArc[4].prompt },
  ];

  const secondsPerBar = (60 / bpm) * 4;
  const locators = sections.map((s) => ({
    ...s,
    startSec: Number(((s.startBar - 1) * secondsPerBar).toFixed(2)),
    durationSec: Number((s.bars * secondsPerBar).toFixed(2)),
  }));

  const manifest = {
    engine: 'COSMIC-DROP Engine v2.0',
    theme,
    title: preset.title,
    bpm,
    key: preset.key,
    scale: preset.scale,
    scaleLabel: preset.scaleLabel,
    rootMidi: preset.rootMidi,
    safety: {
      masterCeilingDb: 0.0,
      targetHeadroomDbfs: -6.0,
      maxSingleGainStepDb: 6.0,
    },
    patterns: {
      acidStepMidi: scaleDef.bass.map((iv) => preset.rootMidi + iv),
      arpStepMidi: scaleDef.arp.map((iv) => preset.rootMidi + 24 + iv),
    },
    voiceover: {
      intro: preset.voiceoverIntro,
      drop: preset.voiceoverDrop,
    },
    sunoPrompt: `Hard driving cosmic tekno trance, ${bpm} BPM, ${preset.key} (${preset.scaleLabel}), deep German documentary voiceover samples, distorted punchy 909 kick, rolling deep bassline, hypnotic sci-fi arpeggios, massive stadium drop, clean -6dB club mix`,
    locators,
    midiFiles: files,
    midiValidation: validations,
  };

  const abletonPlan = buildAbletonPushPlan(manifest);
  const manifestPath = path.join(outDir, 'cosmic-drop.json');
  const abletonPlanPath = path.join(outDir, 'ableton-plan.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  fs.writeFileSync(abletonPlanPath, JSON.stringify(abletonPlan, null, 2), 'utf8');

  return { manifest, manifestPath, abletonPlan, abletonPlanPath };
}

// CLI execution
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const theme = process.argv[2] || 'jupiter';
  const bpmArg = process.argv[3] ? Number(process.argv[3]) : null;
  const outDir = path.resolve(process.cwd(), 'output', theme);
  const { manifest, manifestPath } = generateCosmicDrop({ theme, bpmOverride: bpmArg, outDir });
  const allValid = Object.values(manifest.midiValidation).every((v) => v.valid);
  console.log(`COSMIC-DROP generated: ${manifest.title} (${manifest.bpm} BPM, ${manifest.key})`);
  console.log(`Manifest: ${manifestPath}`);
  console.log(`MIDI Validation: ${allValid ? 'PASS (3/3 valid)' : 'FAIL'}`);
  if (!allValid) process.exit(1);
}
