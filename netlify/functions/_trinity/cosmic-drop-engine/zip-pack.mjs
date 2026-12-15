// Zero-dependency PKZIP (Store mode, CRC-32) builder for 6-track Ableton MIDI packs.
import fs from 'node:fs';
import path from 'node:path';

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}

export function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * Build a valid standard PKZIP buffer from [{ name: string, data: Buffer }].
 * Uses method 0 (Store) so every OS / Ableton / Explorer unpacks it natively with zero deps.
 */
export function buildZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(String(entry.name).replace(/\\/g, '/'), 'utf8');
    const dataBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data);
    const crc = crc32(dataBuf);
    const size = dataBuf.length;

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // Local file header signature
    localHeader.writeUInt16LE(20, 4);         // Version needed (2.0)
    localHeader.writeUInt16LE(0x0800, 6);     // UTF-8 filename flag
    localHeader.writeUInt16LE(0, 8);          // Compression: 0 (store)
    localHeader.writeUInt16LE(0, 10);         // Mod time
    localHeader.writeUInt16LE(0, 12);         // Mod date
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(size, 18);      // Compressed size
    localHeader.writeUInt32LE(size, 22);      // Uncompressed size
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);         // Extra field length

    localParts.push(localHeader, nameBuf, dataBuf);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0); // Central directory signature
    centralHeader.writeUInt16LE(20, 4);         // Version made by
    centralHeader.writeUInt16LE(20, 6);         // Version needed
    centralHeader.writeUInt16LE(0x0800, 8);     // UTF-8 flag
    centralHeader.writeUInt16LE(0, 10);         // Compression: 0 (store)
    centralHeader.writeUInt16LE(0, 12);         // Mod time
    centralHeader.writeUInt16LE(0, 14);         // Mod date
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(size, 20);
    centralHeader.writeUInt32LE(size, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);         // Extra length
    centralHeader.writeUInt16LE(0, 32);         // Comment length
    centralHeader.writeUInt16LE(0, 34);         // Disk start
    centralHeader.writeUInt16LE(0, 36);         // Internal attrs
    centralHeader.writeUInt32LE(0, 38);         // External attrs
    centralHeader.writeUInt32LE(offset, 42);    // Local header offset

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + dataBuf.length;
  }

  const centralSize = centralParts.reduce((s, b) => s + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);        // End of central directory signature
  eocd.writeUInt16LE(0, 4);                 // Disk number
  eocd.writeUInt16LE(0, 6);                 // Start disk
  eocd.writeUInt16LE(entries.length, 8);    // Entries on this disk
  eocd.writeUInt16LE(entries.length, 10);   // Total entries
  eocd.writeUInt32LE(centralSize, 12);      // Central dir size
  eocd.writeUInt32LE(offset, 16);           // Central dir offset
  eocd.writeUInt16LE(0, 20);                // Comment length

  return Buffer.concat([...localParts, ...centralParts, eocd]);
}

export function buildAbletonMidiPackZip(outputDir, manifest, midiFiles) {
  const slug = String(manifest?.theme || 'trinity').replace(/[^a-z0-9_-]/gi, '-').toLowerCase();
  const folder = `nobis23-${slug}-ableton-pack`;
  const entries = [];

  for (const file of midiFiles) {
    const full = path.join(outputDir, file);
    if (fs.existsSync(full)) {
      entries.push({ name: `${folder}/midi/${file}`, data: fs.readFileSync(full) });
    }
  }

  const sunoText = [
    `SINGULARITY TRINITY STUDIO — ABLETON & SUNO PACK`,
    `Track: ${manifest?.title || slug}`,
    `BPM: ${manifest?.bpm || 148} | Tonart: ${manifest?.key || 'F#m'} (${manifest?.scale || 'phrygian'})`,
    `Quelle: nobis23.com`,
    ``,
    `=== SUNO PROMPT ===`,
    manifest?.sunoPrompt || '',
    ``,
    `=== ABLETON LIVE QUICK-IMPORT (30 SEKUNDEN) ===`,
    `1. ZIP entpacken und den Ordner "midi/" direkt in die Ableton-Browser-Seitenleiste ziehen.`,
    `2. Tempo in Ableton auf ${manifest?.bpm || 148} BPM stellen.`,
    `3. Alle 6 .mid-Dateien per Drag & Drop auf separate MIDI-Spuren ziehen (Headroom: -6 dBFS).`,
  ].join('\r\n');

  entries.push({ name: `${folder}/ABLETON_README_&_SUNO.txt`, data: Buffer.from(sunoText, 'utf8') });
  if (manifest) {
    entries.push({ name: `${folder}/track-manifest.json`, data: Buffer.from(JSON.stringify(manifest, null, 2), 'utf8') });
  }

  return {
    filename: `${folder}.zip`,
    buffer: buildZipBuffer(entries),
    fileCount: entries.length,
  };
}
