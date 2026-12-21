import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { generateCosmicDrop, listThemes, THEMES } from './_trinity/cosmic-drop-engine/engine.mjs';
import { buildAbletonMidiPackZip } from './_trinity/cosmic-drop-engine/zip-pack.mjs';
import { writeWorldTimeline } from './_trinity/live-soundscape-world/director.mjs';
import { buildGenie4SdkPlan } from './_trinity/live-soundscape-world/genie-runner.mjs';
import {
  loadLedger,
  saveLedger,
  runArenaRound,
  settleRound,
  summarizeCalibration,
  exportRoundsToCsv,
} from './_trinity/si-arena/si-engine.mjs';

const FN_DIR = path.dirname(fileURLToPath(import.meta.url));
const SEED_LEDGER_PATH = path.join(FN_DIR, '_trinity', 'si-arena', 'ledger.json');
const OUTPUT_ROOT = path.join(os.tmpdir(), 'trinity-output');
const LEDGER_PATH = path.join(os.tmpdir(), 'trinity-ledger.json');

const ALLOWED_MIDI_FILES = new Set([
  '01_kick_perc.mid',
  '02_acid_303.mid',
  '03_cosmic_arp.mid',
  '04_deep_rolling_bass.mid',
  '05_psy_triple_bass.mid',
  '06_space_pad_chords.mid',
]);

const DEFAULT_STUDIO_URL = 'https://nobis23.gumroad.com/l/trinity-studio';
const DEFAULT_PROFI_URL = 'https://nobis23.gumroad.com/l/trinity-profi';
const DEFAULT_STUDIO_PRODUCT_ID = 'o_p7hbrgupPCd-JFMRSi4Q==';
const DEFAULT_PROFI_PRODUCT_ID = 'OgrbVqU_7hde61Gjgon40Q==';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Robots-Tag': 'noindex, nofollow',
};

function jsonResponse(code, data) {
  return new Response(JSON.stringify(data, null, 2), {
    status: code,
    headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function sanitizeSlug(raw) {
  const cleaned = String(raw || 'jupiter')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'jupiter';
}

function getLedgerFile() {
  if (!fs.existsSync(LEDGER_PATH) && fs.existsSync(SEED_LEDGER_PATH)) {
    fs.copyFileSync(SEED_LEDGER_PATH, LEDGER_PATH);
  }
  return LEDGER_PATH;
}

function ensureThemeGenerated(themeRaw) {
  const slug = sanitizeSlug(themeRaw);
  const outDir = path.join(OUTPUT_ROOT, slug);
  const manifestPath = path.join(outDir, 'cosmic-drop.json');
  const timelinePath = path.join(outDir, 'world-timeline.json');
  const abletonPath = path.join(outDir, 'ableton-plan.json');

  if (!fs.existsSync(manifestPath) || !fs.existsSync(timelinePath) || !fs.existsSync(abletonPath)) {
    const presetKey = THEMES[slug] ? slug : 'jupiter';
    const { manifest, abletonPlan } = generateCosmicDrop({ theme: presetKey, outDir });
    const timeline = writeWorldTimeline(manifestPath, timelinePath);
    const geniePlan = buildGenie4SdkPlan(timeline);
    return { slug, manifest, abletonPlan, timeline, geniePlan };
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const abletonPlan = JSON.parse(fs.readFileSync(abletonPath, 'utf8'));
  const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf8'));
  const geniePlan = buildGenie4SdkPlan(timeline);
  return { slug, manifest, abletonPlan, timeline, geniePlan };
}

function getPublicConfig() {
  const studioId = process.env.GUMROAD_PRODUCT_ID_STUDIO || DEFAULT_STUDIO_PRODUCT_ID;
  const profiId = process.env.GUMROAD_PRODUCT_ID_PROFI || DEFAULT_PROFI_PRODUCT_ID;
  return {
    production: true,
    publicBaseUrl: process.env.PUBLIC_BASE_URL || 'https://nobis23.com',
    gumroadStudioUrl: process.env.GUMROAD_URL_STUDIO || DEFAULT_STUDIO_URL,
    gumroadProfiUrl: process.env.GUMROAD_URL_PROFI || DEFAULT_PROFI_URL,
    gumroadLive: Boolean(studioId || profiId),
  };
}

async function readJsonBody(req) {
  const text = await req.text();
  if (!text) return {};
  return JSON.parse(text);
}

export default async function handler(req) {
  try {
    const url = new URL(req.url);
    const p = url.pathname;
    const method = req.method.toUpperCase();

    if (method === 'GET' && p === '/api/health') {
      return jsonResponse(200, { ok: true, service: 'singularity-trinity-hub', version: '2.1.0', runtime: 'netlify' });
    }

    if (method === 'GET' && p === '/api/config') {
      return jsonResponse(200, getPublicConfig());
    }

    if (method === 'GET' && p === '/api/themes') {
      const generated = fs.existsSync(OUTPUT_ROOT)
        ? fs.readdirSync(OUTPUT_ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
        : [];
      return jsonResponse(200, { presets: listThemes(), generated });
    }

    if (method === 'POST' && p === '/api/generate') {
      const body = await readJsonBody(req);
      const theme = sanitizeSlug(body.theme || 'jupiter');
      const outDir = path.join(OUTPUT_ROOT, theme);
      const { manifest, manifestPath, abletonPlan } = generateCosmicDrop({
        theme: THEMES[theme] ? theme : 'jupiter',
        bpmOverride: body.bpm ?? null,
        customTitle: body.customTitle ?? null,
        keyOverride: body.key ?? null,
        scaleOverride: body.scale ?? null,
        rootMidiOverride: body.rootMidi ?? null,
        outDir,
      });
      const timelinePath = path.join(outDir, 'world-timeline.json');
      const timeline = writeWorldTimeline(manifestPath, timelinePath);
      const geniePlan = buildGenie4SdkPlan(timeline);
      return jsonResponse(201, { slug: theme, manifest, abletonPlan, timeline, geniePlan });
    }

    if (method === 'GET' && p === '/api/timeline') {
      const slug = sanitizeSlug(url.searchParams.get('theme') || 'jupiter');
      const data = ensureThemeGenerated(slug);
      return jsonResponse(200, data.timeline);
    }

    if (method === 'GET' && p.startsWith('/api/ableton-plan/')) {
      const slug = sanitizeSlug(decodeURIComponent(p.slice('/api/ableton-plan/'.length)));
      const data = ensureThemeGenerated(slug);
      return jsonResponse(200, data.abletonPlan);
    }

    if (method === 'GET' && p.startsWith('/api/midi/')) {
      const parts = p.slice('/api/midi/'.length).split('/');
      if (parts.length !== 2) return jsonResponse(400, { error: 'Expected /api/midi/:theme/:file' });
      const slug = sanitizeSlug(decodeURIComponent(parts[0]));
      const fileName = decodeURIComponent(parts[1]);
      if (!ALLOWED_MIDI_FILES.has(fileName)) {
        return jsonResponse(400, { error: 'Invalid MIDI file requested' });
      }
      ensureThemeGenerated(slug);
      const target = path.join(OUTPUT_ROOT, slug, fileName);
      if (!fs.existsSync(target)) return jsonResponse(404, { error: 'MIDI file not found' });
      const buf = fs.readFileSync(target);
      return new Response(buf, {
        status: 200,
        headers: {
          ...SECURITY_HEADERS,
          'Content-Type': 'audio/midi',
          'Content-Disposition': `attachment; filename="${slug}_${fileName}"`,
        },
      });
    }

    if (method === 'GET' && p === '/api/midi-pack.zip') {
      const slug = sanitizeSlug(url.searchParams.get('theme') || 'jupiter');
      let data = ensureThemeGenerated(slug);
      const outDir = path.join(OUTPUT_ROOT, slug);
      const allPresent = [...ALLOWED_MIDI_FILES].every((f) => fs.existsSync(path.join(outDir, f)));
      if (!allPresent) {
        const presetKey = THEMES[slug] ? slug : 'jupiter';
        const { manifest, manifestPath, abletonPlan } = generateCosmicDrop({
          theme: presetKey,
          bpmOverride: data.manifest?.bpm ?? null,
          keyOverride: data.manifest?.key ?? null,
          scaleOverride: data.manifest?.scale ?? null,
          outDir,
        });
        writeWorldTimeline(manifestPath, path.join(outDir, 'world-timeline.json'));
        data = { ...data, manifest, abletonPlan };
      }
      const zip = buildAbletonMidiPackZip(outDir, data.manifest, [...ALLOWED_MIDI_FILES]);
      return new Response(zip.buffer, {
        status: 200,
        headers: {
          ...SECURITY_HEADERS,
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${zip.filename}"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    if (method === 'POST' && p === '/api/license/verify') {
      const body = await readJsonBody(req);
      const key = String(body.licenseKey || '').trim().toUpperCase();
      if (!key) return jsonResponse(400, { ok: false, error: 'Bitte einen Lizenzschlüssel eingeben.' });

      const ownerKey = String(process.env.OWNER_LICENSE_KEY || '').trim().toUpperCase();
      if (ownerKey && key === ownerKey) {
        return jsonResponse(200, { ok: true, tier: 'pro', label: 'Profi Lifetime (Owner Key)' });
      }

      const gumroadIds = [
        {
          tier: 'pro',
          id: process.env.GUMROAD_PRODUCT_ID_PROFI || DEFAULT_PROFI_PRODUCT_ID,
          label: 'Profi Lifetime (Gumroad verifiziert)',
        },
        {
          tier: 'studio',
          id: process.env.GUMROAD_PRODUCT_ID_STUDIO || DEFAULT_STUDIO_PRODUCT_ID,
          label: 'Studio Lifetime (Gumroad verifiziert)',
        },
      ].filter((g) => g.id);

      for (const g of gumroadIds) {
        try {
          const resp = await fetch('https://api.gumroad.com/v2/licenses/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ product_id: g.id, license_key: key }),
          });
          const data = await resp.json();
          if (data && data.success && !data.purchase?.refunded && !data.purchase?.chargebacked) {
            return jsonResponse(200, { ok: true, tier: g.tier, label: g.label });
          }
        } catch {}
      }

      return jsonResponse(401, {
        ok: false,
        error: 'Lizenzschlüssel nicht erkannt. Bitte prüfe deinen Gumroad-Key aus der Kaufbestätigung.',
      });
    }

    if (method === 'POST' && p === '/api/bridge/drop-to-arena') {
      const body = await readJsonBody(req);
      const slug = sanitizeSlug(body.theme || 'jupiter');
      const { manifest } = ensureThemeGenerated(slug);
      const ledgerFile = getLedgerFile();
      const ledger = loadLedger(ledgerFile);
      const round = runArenaRound({
        topic: `Release Gate: ${manifest.title} (${manifest.bpm} BPM, ${manifest.key})`,
        edgeClass: 'music-ops',
        forecastP: Number(body.forecastP ?? 0.78),
        variants: [
          {
            name: `${manifest.title} — Clean -6 dBFS Tekno-Formel Club Mix`,
            pitch: `4-on-the-floor 909 kick + 303 Acid slides + Genie-4 16:9 visual sync at ${manifest.bpm} BPM`,
            successSignal: 'MIDI 3/3 valid, Tekno-Formel Audit >= 85, Master <= 0 dB & -6 dBFS Headroom',
            killRisk: '303 slide resonance could mask vocal documentary sample in Drop 1',
            impact: 9,
            complexity: 4,
            invariantOk: true,
          },
          {
            name: `${manifest.title} — Unclipped Overdrive Rush (+4 dB Master)`,
            pitch: 'Skip headroom check and push limiter for instant loudness',
            successSignal: 'Maximum LUFS on phone speakers',
            killRisk: 'Clips club PA, fails Tekno-Formel safety invariant, ear fatigue',
            impact: 6,
            complexity: 2,
            invariantOk: false,
          },
        ],
      });
      ledger.rounds.unshift(round);
      saveLedger(ledgerFile, ledger);
      return jsonResponse(201, { round, calibration: summarizeCalibration(ledger.rounds) });
    }

    if (method === 'GET' && (p === '/api/arena/state' || p === '/api/state')) {
      const ledger = loadLedger(getLedgerFile());
      return jsonResponse(200, {
        rounds: ledger.rounds,
        calibration: summarizeCalibration(ledger.rounds),
      });
    }

    if (method === 'GET' && (p === '/api/arena/export.csv' || p === '/api/export.csv')) {
      const ledger = loadLedger(getLedgerFile());
      const csv = exportRoundsToCsv(ledger.rounds);
      return new Response(csv, {
        status: 200,
        headers: {
          ...SECURITY_HEADERS,
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="si-arena-ledger.csv"',
        },
      });
    }

    if (method === 'POST' && (p === '/api/arena/rounds' || p === '/api/rounds')) {
      const body = await readJsonBody(req);
      const ledgerFile = getLedgerFile();
      const ledger = loadLedger(ledgerFile);
      const round = runArenaRound(body);
      ledger.rounds.unshift(round);
      saveLedger(ledgerFile, ledger);
      return jsonResponse(201, { round, calibration: summarizeCalibration(ledger.rounds) });
    }

    if (method === 'POST' && (p === '/api/arena/settle' || p === '/api/settle')) {
      const body = await readJsonBody(req);
      const ledgerFile = getLedgerFile();
      const ledger = loadLedger(ledgerFile);
      const idx = ledger.rounds.findIndex((r) => r.id === body.id);
      if (idx === -1) return jsonResponse(404, { error: 'Round not found' });
      ledger.rounds[idx] = settleRound(ledger.rounds[idx], Boolean(body.outcome));
      saveLedger(ledgerFile, ledger);
      return jsonResponse(200, { round: ledger.rounds[idx], calibration: summarizeCalibration(ledger.rounds) });
    }

    if (method === 'DELETE' && (p.startsWith('/api/arena/rounds/') || p.startsWith('/api/rounds/'))) {
      const prefix = p.startsWith('/api/arena/rounds/') ? '/api/arena/rounds/' : '/api/rounds/';
      const id = decodeURIComponent(p.slice(prefix.length));
      const ledgerFile = getLedgerFile();
      const ledger = loadLedger(ledgerFile);
      const before = ledger.rounds.length;
      ledger.rounds = ledger.rounds.filter((r) => r.id !== id);
      if (ledger.rounds.length === before) return jsonResponse(404, { error: 'Round not found' });
      saveLedger(ledgerFile, ledger);
      return jsonResponse(200, { deleted: id, calibration: summarizeCalibration(ledger.rounds) });
    }

    return jsonResponse(404, { error: 'Not found' });
  } catch (err) {
    return jsonResponse(400, { error: err?.message || String(err) });
  }
}

export const config = {
  path: '/api/*',
};
