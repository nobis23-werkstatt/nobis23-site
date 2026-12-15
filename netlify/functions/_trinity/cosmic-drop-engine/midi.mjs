// Zero-dependency Standard MIDI File (SMF Format 0) writer & validator
// Produces Ableton-ready .mid files with verified note-off balance and bar lengths.

function encodeVarLen(value) {
  let v = Math.max(0, Math.floor(value));
  const bytes = [v & 0x7f];
  v >>= 7;
  while (v > 0) {
    bytes.unshift((v & 0x7f) | 0x80);
    v >>= 7;
  }
  return bytes;
}

function uint32BE(n) {
  return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
}

function uint16BE(n) {
  return [(n >>> 8) & 0xff, n & 0xff];
}

/**
 * Build a Standard MIDI File Buffer (Format 0, single track).
 * @param {object} opts
 * @param {number} opts.bpm
 * @param {number} opts.ppq - pulses per quarter note (default 480)
 * @param {string} opts.trackName
 * @param {Array<{pitch:number, startBeat:number, durationBeats:number, velocity:number, channel?:number}>} opts.notes
 * @param {number} opts.totalBars
 */
export function buildMidiBuffer({ bpm = 148, ppq = 480, trackName = 'Cosmic Track', notes = [], totalBars = 8 }) {
  const events = [];

  // Track Name meta event (0xFF 0x03)
  const nameBytes = Array.from(Buffer.from(trackName, 'utf8'));
  events.push({ tick: 0, order: 0, bytes: [0xff, 0x03, ...encodeVarLen(nameBytes.length), ...nameBytes] });

  // Tempo meta event (0xFF 0x51 0x03 tt tt tt)
  const mpq = Math.round(60_000_000 / bpm);
  events.push({
    tick: 0,
    order: 1,
    bytes: [0xff, 0x51, 0x03, (mpq >>> 16) & 0xff, (mpq >>> 8) & 0xff, mpq & 0xff],
  });

  // Time Signature 4/4 (0xFF 0x58 0x04 04 02 18 08)
  events.push({ tick: 0, order: 2, bytes: [0xff, 0x58, 0x04, 4, 2, 24, 8] });

  const totalTicks = Math.round(totalBars * 4 * ppq);

  for (const note of notes) {
    const ch = (note.channel ?? 0) & 0x0f;
    const pitch = Math.max(0, Math.min(127, Math.round(note.pitch)));
    const vel = Math.max(1, Math.min(127, Math.round(note.velocity ?? 100)));
    const startTick = Math.max(0, Math.round(note.startBeat * ppq));
    const endTick = Math.min(totalTicks, Math.max(startTick + 1, Math.round((note.startBeat + note.durationBeats) * ppq)));

    events.push({ tick: startTick, order: 20, bytes: [0x90 | ch, pitch, vel] });
    events.push({ tick: endTick, order: 10, bytes: [0x80 | ch, pitch, 0] });
  }

  // Sort by tick, Note-Off before Note-On at same tick (except legato overlap handled naturally)
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);

  const trackData = [];
  let lastTick = 0;
  for (const ev of events) {
    const delta = Math.max(0, ev.tick - lastTick);
    trackData.push(...encodeVarLen(delta), ...ev.bytes);
    lastTick = ev.tick;
  }

  // End of Track meta event at exact bar boundary
  const endDelta = Math.max(0, totalTicks - lastTick);
  trackData.push(...encodeVarLen(endDelta), 0xff, 0x2f, 0x00);

  const header = [
    0x4d, 0x54, 0x68, 0x64, // MThd
    ...uint32BE(6),
    ...uint16BE(0), // Format 0
    ...uint16BE(1), // 1 track
    ...uint16BE(ppq),
  ];

  const trackChunk = [
    0x4d, 0x54, 0x72, 0x6b, // MTrk
    ...uint32BE(trackData.length),
    ...trackData,
  ];

  return Buffer.from([...header, ...trackChunk]);
}

/**
 * Parse and validate a generated .mid buffer (note-off balance, pitch range, header, bar length).
 */
export function validateMidiBuffer(buf, expectedBars = null) {
  const errors = [];
  if (buf.length < 22 || buf.subarray(0, 4).toString('ascii') !== 'MThd') {
    return { valid: false, errors: ['Invalid MThd header'] };
  }
  const ppq = buf.readUInt16BE(12);
  if (buf.subarray(14, 18).toString('ascii') !== 'MTrk') {
    return { valid: false, errors: ['Missing MTrk chunk'] };
  }
  const trackLen = buf.readUInt32BE(18);
  let offset = 22;
  const end = Math.min(buf.length, 22 + trackLen);

  let tick = 0;
  let noteOns = 0;
  let noteOffs = 0;
  let minPitch = 127;
  let maxPitch = 0;
  let hasEot = false;
  let duplicateSimultaneous = 0;
  const seenAtTick = new Set();
  let lastNoteTick = -1;

  while (offset < end) {
    let delta = 0;
    let byte = 0;
    let vlqCount = 0;
    do {
      if (offset >= end) {
        errors.push('Truncated VLQ delta time');
        break;
      }
      byte = buf[offset++];
      delta = (delta << 7) | (byte & 0x7f);
      vlqCount++;
      if (vlqCount > 4) {
        errors.push('VLQ delta exceeds 4 bytes');
        break;
      }
    } while (byte & 0x80 && offset < end);
    if (errors.length) break;
    tick += delta;
    if (tick !== lastNoteTick) {
      seenAtTick.clear();
      lastNoteTick = tick;
    }

    if (offset >= end) {
      errors.push('Truncated MIDI event status');
      break;
    }
    const status = buf[offset++];
    if (status === 0xff) {
      if (offset >= end) {
        errors.push('Truncated meta event');
        break;
      }
      const metaType = buf[offset++];
      let len = 0;
      let lb = 0;
      let metaVlq = 0;
      do {
        if (offset >= end) {
          errors.push('Truncated meta length');
          break;
        }
        lb = buf[offset++];
        len = (len << 7) | (lb & 0x7f);
        metaVlq++;
        if (metaVlq > 4) {
          errors.push('Meta length VLQ exceeds 4 bytes');
          break;
        }
      } while (lb & 0x80 && offset < end);
      if (errors.length) break;
      if (metaType === 0x2f) hasEot = true;
      offset += len;
    } else if ((status & 0xf0) === 0x90) {
      if (offset + 1 >= end) {
        errors.push('Truncated Note-On event');
        break;
      }
      const ch = status & 0x0f;
      const pitch = buf[offset++];
      const vel = buf[offset++];
      if (vel > 0) {
        const key = `${ch}:${pitch}`;
        if (seenAtTick.has(key)) duplicateSimultaneous++;
        seenAtTick.add(key);
        noteOns++;
        if (pitch < minPitch) minPitch = pitch;
        if (pitch > maxPitch) maxPitch = pitch;
      } else {
        noteOffs++;
      }
    } else if ((status & 0xf0) === 0x80) {
      if (offset + 1 >= end) {
        errors.push('Truncated Note-Off event');
        break;
      }
      offset += 2;
      noteOffs++;
    } else {
      errors.push(`Unexpected MIDI status byte: 0x${status.toString(16)}`);
      break;
    }
  }

  if (!hasEot) errors.push('Missing End-of-Track meta event');
  if (noteOns !== noteOffs) errors.push(`Unbalanced Note-On (${noteOns}) vs Note-Off (${noteOffs})`);
  if (duplicateSimultaneous > 0) errors.push(`Found ${duplicateSimultaneous} duplicate simultaneous notes`);
  const bars = tick / (4 * ppq);
  if (expectedBars !== null && Math.abs(bars - expectedBars) > 0.001) {
    errors.push(`Expected ${expectedBars} bars, got ${bars}`);
  }

  return {
    valid: errors.length === 0,
    ppq,
    noteOns,
    noteOffs,
    duplicateSimultaneous,
    bars,
    pitchRange: noteOns > 0 ? [minPitch, maxPitch] : null,
    errors,
  };
}
