/**
 * Zero-Dependency PKZIP Builder (Store Method 0 + IEEE CRC-32 + UTF-8 Flag)
 * Works identically in modern browsers and Node.js SSR/CLI without external packages.
 */

export interface ZipEntryInput {
  path: string;
  content: string | Uint8Array;
}

const CRC32_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeUint16LE(buf: Uint8Array, offset: number, val: number): void {
  buf[offset] = val & 0xff;
  buf[offset + 1] = (val >>> 8) & 0xff;
}

function writeUint32LE(buf: Uint8Array, offset: number, val: number): void {
  buf[offset] = val & 0xff;
  buf[offset + 1] = (val >>> 8) & 0xff;
  buf[offset + 2] = (val >>> 16) & 0xff;
  buf[offset + 3] = (val >>> 24) & 0xff;
}

export function buildZipArchive(entries: ZipEntryInput[]): Uint8Array {
  const encoder = new TextEncoder();
  // Fixed deterministic MS-DOS timestamp (2026-01-01 12:00:00) for byte-reproducible archives
  const dosTime = (12 << 11) | (0 << 5) | 0;
  const dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;

  interface PreparedEntry {
    nameBytes: Uint8Array;
    dataBytes: Uint8Array;
    crc: number;
    localHeaderOffset: number;
  }

  const prepared: PreparedEntry[] = [];
  let localSectionSize = 0;
  let centralDirSize = 0;

  for (const item of entries) {
    const cleanPath = item.path.replace(/^\/+/, "").replace(/\\/g, "/");
    const nameBytes = encoder.encode(cleanPath);
    const dataBytes =
      typeof item.content === "string" ? encoder.encode(item.content) : item.content;
    const crc = crc32(dataBytes);

    prepared.push({
      nameBytes,
      dataBytes,
      crc,
      localHeaderOffset: localSectionSize,
    });

    localSectionSize += 30 + nameBytes.length + dataBytes.length;
    centralDirSize += 46 + nameBytes.length;
  }

  const totalSize = localSectionSize + centralDirSize + 22;
  const out = new Uint8Array(totalSize);
  let pos = 0;

  // 1. Local file headers + payloads
  for (const entry of prepared) {
    writeUint32LE(out, pos, 0x04034b50); // Local file header signature
    writeUint16LE(out, pos + 4, 20); // Version needed to extract (2.0)
    writeUint16LE(out, pos + 6, 0x0800); // General purpose bit flag: UTF-8 filenames
    writeUint16LE(out, pos + 8, 0); // Compression method: 0 (Store)
    writeUint16LE(out, pos + 10, dosTime);
    writeUint16LE(out, pos + 12, dosDate);
    writeUint32LE(out, pos + 14, entry.crc);
    writeUint32LE(out, pos + 18, entry.dataBytes.length);
    writeUint32LE(out, pos + 22, entry.dataBytes.length);
    writeUint16LE(out, pos + 26, entry.nameBytes.length);
    writeUint16LE(out, pos + 28, 0); // Extra field length
    pos += 30;

    out.set(entry.nameBytes, pos);
    pos += entry.nameBytes.length;

    out.set(entry.dataBytes, pos);
    pos += entry.dataBytes.length;
  }

  const centralDirOffset = pos;

  // 2. Central directory headers
  for (const entry of prepared) {
    writeUint32LE(out, pos, 0x02014b50); // Central directory file header signature
    writeUint16LE(out, pos + 4, 20); // Version made by
    writeUint16LE(out, pos + 6, 20); // Version needed to extract
    writeUint16LE(out, pos + 8, 0x0800); // UTF-8 flag
    writeUint16LE(out, pos + 10, 0); // Store
    writeUint16LE(out, pos + 12, dosTime);
    writeUint16LE(out, pos + 14, dosDate);
    writeUint32LE(out, pos + 16, entry.crc);
    writeUint32LE(out, pos + 20, entry.dataBytes.length);
    writeUint32LE(out, pos + 24, entry.dataBytes.length);
    writeUint16LE(out, pos + 28, entry.nameBytes.length);
    writeUint16LE(out, pos + 30, 0); // Extra length
    writeUint16LE(out, pos + 32, 0); // File comment length
    writeUint16LE(out, pos + 34, 0); // Disk number start
    writeUint16LE(out, pos + 36, 0); // Internal file attributes
    writeUint32LE(out, pos + 38, 0); // External file attributes
    writeUint32LE(out, pos + 42, entry.localHeaderOffset);
    pos += 46;

    out.set(entry.nameBytes, pos);
    pos += entry.nameBytes.length;
  }

  // 3. End of Central Directory (EOCD)
  writeUint32LE(out, pos, 0x06054b50);
  writeUint16LE(out, pos + 4, 0); // Number of this disk
  writeUint16LE(out, pos + 6, 0); // Disk where central directory starts
  writeUint16LE(out, pos + 8, prepared.length);
  writeUint16LE(out, pos + 10, prepared.length);
  writeUint32LE(out, pos + 12, centralDirSize);
  writeUint32LE(out, pos + 16, centralDirOffset);
  writeUint16LE(out, pos + 20, 0); // Comment length

  return out;
}

export function triggerZipDownload(filename: string, entries: ZipEntryInput[]): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const bytes = buildZipArchive(entries);
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/zip" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".zip") ? filename : `${filename}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
