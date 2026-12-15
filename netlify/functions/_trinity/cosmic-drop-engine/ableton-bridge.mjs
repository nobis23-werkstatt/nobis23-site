/**
 * AbletonMCP & NOBIS23-Studio Safety-Checked Push Plan Generator.
 * Translates a COSMIC-DROP manifest into a deterministic, ear-safe dry-run plan of
 * AbletonMCP commands (never overwrites original .als, enforces -6 dBFS headroom,
 * master <= 0 dB, max +6 dB single gain step).
 */

export const SAFETY_LIMITS = Object.freeze({
  maxMasterDb: 0.0,
  maxHeadroomDbfs: -6.0,
  maxSingleGainStepDb: 6.0,
});

// In Ableton Live's normalized 0..1 fader scale, 0.85 = 0.0 dB unity; 0.70 ≈ -6.0 dB headroom.
export const ABLETON_UNITY_VOLUME = 0.85;
export const ABLETON_SAFE_MASTER_VOLUME = 0.70;

export function auditSafetyInvariants(manifest) {
  const errors = [];
  const safety = manifest?.safety;
  if (!safety || typeof safety !== 'object') {
    errors.push('Missing safety block in manifest.');
    return { ok: false, errors };
  }

  const masterDb = Number(safety.masterCeilingDb);
  const headroomDbfs = Number(safety.targetHeadroomDbfs);
  const maxGainStepDb = Number(safety.maxSingleGainStepDb);

  if (!Number.isFinite(masterDb)) {
    errors.push('masterCeilingDb must be a finite number');
  } else if (masterDb > SAFETY_LIMITS.maxMasterDb) {
    errors.push(`masterCeilingDb (${masterDb}) exceeds ${SAFETY_LIMITS.maxMasterDb} dB`);
  }

  if (!Number.isFinite(headroomDbfs)) {
    errors.push('targetHeadroomDbfs must be a finite number');
  } else if (headroomDbfs > SAFETY_LIMITS.maxHeadroomDbfs) {
    errors.push(`targetHeadroomDbfs (${headroomDbfs}) exceeds ${SAFETY_LIMITS.maxHeadroomDbfs} dBFS`);
  }

  if (!Number.isFinite(maxGainStepDb)) {
    errors.push('maxSingleGainStepDb must be a finite number');
  } else if (maxGainStepDb > SAFETY_LIMITS.maxSingleGainStepDb) {
    errors.push(`maxSingleGainStepDb (${maxGainStepDb}) exceeds +${SAFETY_LIMITS.maxSingleGainStepDb} dB`);
  }

  const bpm = Number(manifest.bpm);
  if (!Number.isFinite(bpm) || bpm < 60 || bpm > 220) {
    errors.push(`BPM out of safe studio range (60..220): ${manifest.bpm}`);
  }
  return { ok: errors.length === 0, errors };
}

export function buildAbletonPushPlan(manifest) {
  const audit = auditSafetyInvariants(manifest);
  if (!audit.ok) {
    throw new Error(`Ableton safety audit failed: ${audit.errors.join('; ')}`);
  }

  const safeSlug = String(manifest.theme || 'cosmic').replace(/[^a-z0-9-_]/gi, '_');
  const targetAlsName = `${safeSlug}_${manifest.bpm}bpm_v01_mcclaude.als`;

  const commands = [
    {
      tool: 'AbletonMCP.get_session_info',
      args: {},
      note: 'Read existing track_count into $baseTrackIndex before appending new tracks',
    },
    { tool: 'AbletonMCP.set_tempo', args: { tempo: manifest.bpm } },
    { tool: 'AbletonMCP.set_time_signature', args: { numerator: 4, denominator: 4 } },
    {
      tool: 'AbletonMCP.set_master_volume',
      args: { volume: ABLETON_SAFE_MASTER_VOLUME },
      note: 'Safe -6 dBFS headroom ceiling (0.70 normalized; 0.85 = 0 dB unity)',
    },
    { tool: 'AbletonMCP.create_midi_track', args: { index: -1 }, label: '01 Kick & Perc' },
    { tool: 'AbletonMCP.set_track_name', args: { track_index: '$baseTrackIndex+0', name: '01 Kick & Perc' } },
    { tool: 'AbletonMCP.set_track_volume', args: { track_index: '$baseTrackIndex+0', volume: 0.72 } },
    {
      tool: 'AbletonMCP.create_clip',
      args: { track_index: '$baseTrackIndex+0', clip_index: 0, length: 32 },
      sourceMidiFile: manifest.midiFiles?.kick || null,
    },
    { tool: 'AbletonMCP.create_midi_track', args: { index: -1 }, label: '02 Acid 303' },
    { tool: 'AbletonMCP.set_track_name', args: { track_index: '$baseTrackIndex+1', name: '02 Acid 303' } },
    { tool: 'AbletonMCP.set_track_volume', args: { track_index: '$baseTrackIndex+1', volume: 0.68 } },
    {
      tool: 'AbletonMCP.create_clip',
      args: { track_index: '$baseTrackIndex+1', clip_index: 0, length: 32 },
      sourceMidiFile: manifest.midiFiles?.acid || null,
    },
    { tool: 'AbletonMCP.create_midi_track', args: { index: -1 }, label: '03 Cosmic Arp' },
    { tool: 'AbletonMCP.set_track_name', args: { track_index: '$baseTrackIndex+2', name: '03 Cosmic Arp' } },
    { tool: 'AbletonMCP.set_track_volume', args: { track_index: '$baseTrackIndex+2', volume: 0.64 } },
    {
      tool: 'AbletonMCP.create_clip',
      args: { track_index: '$baseTrackIndex+2', clip_index: 0, length: 32 },
      sourceMidiFile: manifest.midiFiles?.arp || null,
    },
  ];

  // Add arrangement locators from manifest
  for (const loc of manifest.locators || []) {
    commands.push({
      tool: 'AbletonMCP.create_locator',
      args: { time: (loc.startBar - 1) * 4, name: loc.name },
    });
  }

  // Note: AbletonMCP.save_set overwrites the existing file and takes no path arg,
  // so we never emit save_set in automated plans — user saves via GUI Save-As under suggestedSaveName.

  // Final audit hook matching nobis23-studio/studio_audit_tekno_formel.json schema ({ track: string })
  commands.push({
    tool: 'nobis23-studio.studio_audit_tekno_formel',
    args: { track: safeSlug },
  });

  return {
    bridge: 'AbletonMCP + NOBIS23-Studio Bridge v2.0',
    dryRunOnly: true,
    neverOverwriteOriginalAls: true,
    suggestedSaveName: targetAlsName,
    safetyAudit: audit,
    midiFiles: manifest.midiFiles,
    sunoPrompt: manifest.sunoPrompt,
    commandCount: commands.length,
    commands,
  };
}
