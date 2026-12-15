import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Live-Soundscape World Director
 * Compiles a COSMIC-DROP manifest (or Ableton locators + BPM) into:
 *  1) Genie-4 Live World session plan (world_setup + mid-session steering cues)
 *  2) Gemini Omni 1.2 Flash beat-synced 16:9 clip storyboard
 */
export function compileWorldTimeline(manifest) {
  if (!manifest || !Array.isArray(manifest.locators) || manifest.locators.length === 0) {
    throw new Error('Manifest must include non-empty locators array.');
  }

  const bpm = Number(manifest.bpm || 148);
  const beatMs = Number(((60 / bpm) * 1000).toFixed(2));
  const locators = manifest.locators;

  const first = locators[0];
  const genie4 = {
    model: 'models/genie-4',
    stream: { aspectRatio: '16:9', fps: 24, audioSampleRateHz: 48000 },
    world_setup: {
      prompt: `${first.prompt}. Cinematic 16:9 sci-fi cosmos, responsive to ${bpm} BPM pulse.`,
    },
    steeringCues: locators.slice(1).map((loc, idx) => ({
      cueId: idx + 1,
      section: loc.name,
      triggerAtBar: loc.startBar,
      triggerAtSec: loc.startSec,
      triggerAtMs: Math.round(loc.startSec * 1000),
      energy: loc.energy,
      cameraMotion: loc.energy >= 0.9 ? 'high-velocity-forward-surge' : loc.energy >= 0.6 ? 'accelerating-orbit' : 'slow-zero-g-drift',
      steeringPrompt: `${loc.prompt} (energy=${loc.energy}, ${bpm} BPM)`,
    })),
  };

  const omniClips = locators.map((loc, idx) => ({
    clipIndex: idx + 1,
    model: 'gemini-omni-1.2-flash',
    section: loc.name,
    startSec: loc.startSec,
    durationSec: loc.durationSec,
    // Recommend 8-second beat-locked chunks for clean Omni clip generation
    recommendedChunkSec: Math.min(8, Number(((60 / bpm) * 16).toFixed(2))),
    prompt: `${loc.prompt}. Ultra-crisp 16:9 cosmic rave visual, rhythmic lighting locked to ${bpm} BPM.`,
  }));

  return {
    director: 'Live-Soundscape World Director v2.0',
    theme: manifest.theme || 'custom',
    sourceTitle: manifest.title || 'Untitled Session',
    key: manifest.key || 'F#m',
    scale: manifest.scale || 'phrygian',
    rootMidi: Number(manifest.rootMidi || 42),
    bpm,
    beatMs,
    patterns: manifest.patterns || null,
    totalDurationSec: Number(locators.reduce((sum, l) => sum + l.durationSec, 0).toFixed(2)),
    genie4,
    omniClips,
  };
}

export function writeWorldTimeline(manifestPath, outPath) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const timeline = compileWorldTimeline(manifest);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(timeline, null, 2), 'utf8');
  return timeline;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const manifestPath = process.argv[2];
  if (!manifestPath) {
    console.error('Usage: node director.mjs <path/to/cosmic-drop.json> [out.json]');
    process.exit(1);
  }
  const outPath = process.argv[3] || path.join(path.dirname(manifestPath), 'world-timeline.json');
  const timeline = writeWorldTimeline(manifestPath, outPath);
  console.log(`Compiled Live-Soundscape timeline for "${timeline.sourceTitle}" (${timeline.bpm} BPM, ${timeline.genie4.steeringCues.length} steering cues)`);
  console.log(`Output: ${outPath}`);
}
