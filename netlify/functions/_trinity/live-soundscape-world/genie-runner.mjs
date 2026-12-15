import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Genie-4 & Gemini Omni 1.2 Flash Offline Dry-Run Validator & Plan Exporter.
 * Pure local validation — makes zero outbound network calls.
 */

export function validateWorldTimeline(timeline) {
  const errors = [];
  if (!timeline || typeof timeline !== 'object') {
    return { valid: false, errors: ['Timeline must be an object.'] };
  }
  if (!Number.isFinite(timeline.bpm) || timeline.bpm < 60 || timeline.bpm > 220) {
    errors.push(`Invalid BPM: ${timeline.bpm}`);
  }
  if (timeline.genie4?.model !== 'models/genie-4') {
    errors.push(`Expected genie4.model === 'models/genie-4', got ${timeline.genie4?.model}`);
  }
  if (!timeline.genie4?.world_setup?.prompt) {
    errors.push('Missing genie4.world_setup.prompt');
  }
  const cues = timeline.genie4?.steeringCues;
  if (!Array.isArray(cues) || cues.length === 0) {
    errors.push('genie4.steeringCues must be a non-empty array');
  } else {
    let prevMs = -1;
    for (const cue of cues) {
      if (!Number.isFinite(cue.triggerAtMs) || cue.triggerAtMs <= prevMs) {
        errors.push(`Non-monotonic steering cue timestamp at cueId=${cue.cueId}: ${cue.triggerAtMs}`);
      }
      prevMs = cue.triggerAtMs;
    }
  }
  if (!Array.isArray(timeline.omniClips) || timeline.omniClips.length === 0) {
    errors.push('omniClips must be a non-empty array');
  }
  return { valid: errors.length === 0, errors };
}

export function buildGenie4SdkPlan(timeline) {
  const check = validateWorldTimeline(timeline);
  if (!check.valid) {
    throw new Error(`Invalid world timeline: ${check.errors.join('; ')}`);
  }
  return {
    mode: 'DRY_RUN_SDK_PLAN',
    offlineOnly: true,
    model: timeline.genie4.model,
    stream: timeline.genie4.stream,
    worldSetup: timeline.genie4.world_setup,
    scheduledSteeringFrames: timeline.genie4.steeringCues.map((c) => ({
      cueId: c.cueId,
      section: c.section,
      triggerAtBar: c.triggerAtBar,
      delayMs: c.triggerAtMs,
      prompt: c.steeringPrompt,
      cameraMotionHint: c.cameraMotion,
    })),
    omniRenderQueue: timeline.omniClips.map((clip) => ({
      model: clip.model,
      aspectRatio: '16:9',
      durationSec: clip.recommendedChunkSec,
      prompt: clip.prompt,
    })),
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const timelinePath = process.argv[2];
  if (!timelinePath) {
    console.error('Usage: node genie-runner.mjs <path/to/world-timeline.json>');
    process.exit(1);
  }
  const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf8'));
  const plan = buildGenie4SdkPlan(timeline);
  console.log(`Genie-4 Dry-Run Plan OK: ${plan.scheduledSteeringFrames.length} steering cues, ${plan.omniRenderQueue.length} Omni clips`);
}
