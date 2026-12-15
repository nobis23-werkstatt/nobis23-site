import fs from 'node:fs';
import path from 'node:path';

/**
 * Sovereign Integral (SI-Arena) evaluator + Brier calibration engine.
 * Zero external dependencies.
 */

export function evaluateVariant(variant) {
  const name = String(variant.name || 'Unnamed Variant').trim();
  const pitch = String(variant.pitch || '').trim();
  const signal = String(variant.successSignal || '').trim();
  const killRisk = String(variant.killRisk || '').trim();
  const invariantOk = variant.invariantOk !== false;
  const complexity = Math.max(1, Math.min(10, Number(variant.complexity ?? 5)));
  const impact = Math.max(1, Math.min(10, Number(variant.impact ?? 7)));

  const critiques = [];
  if (!invariantOk) {
    critiques.push('VETO: Hartes Invarianten-Kriterium verletzt (Sicherheit/Wahrheit/Regression).');
  }
  if (signal.length < 8) {
    critiques.push('Syzygos-Warnung: Erfolgssignal ist zu vage – Goodhart-Drift-Risiko.');
  }
  if (killRisk.length < 8) {
    critiques.push('Syzygos-Warnung: Kein ehrliches Kill-Risiko benannt (Echo-Kammer-Risiko).');
  }
  if (complexity >= 8 && impact <= 6) {
    critiques.push('Netto-Hebel < 1: Hohe Komplexität bei moderatem Impact.');
  }

  // Deterministic composite score (0..100)
  const signalBonus = signal.length >= 8 ? 15 : 0;
  const riskBonus = killRisk.length >= 8 ? 15 : 0;
  const leverScore = Math.max(0, Math.min(70, impact * 8 - complexity * 1.8));
  const rawScore = Math.round(leverScore + signalBonus + riskBonus);
  const score = invariantOk ? Math.max(0, Math.min(100, rawScore)) : 0;

  return {
    name,
    pitch,
    successSignal: signal,
    killRisk,
    invariantOk,
    complexity,
    impact,
    score,
    vetoed: !invariantOk,
    critiques: critiques.length ? critiques : ['Syzygos-Check bestanden: klares Signal, ehrliches Risiko, positiver Hebel.'],
  };
}

export function runArenaRound({ id, topic, edgeClass = 'general', forecastP = 0.7, variants = [] }) {
  const rawP = forecastP === null || forecastP === '' || typeof forecastP === 'boolean' ? NaN : Number(forecastP);
  if (!Number.isFinite(rawP)) {
    throw new Error(`forecastP must be a finite number, got: ${forecastP}`);
  }
  const evaluated = variants.map(evaluateVariant).sort((a, b) => b.score - a.score);
  const eligible = evaluated.filter((v) => !v.vetoed);
  const winner = eligible[0] || null;
  const p = Math.max(0.01, Math.min(0.99, rawP));

  // Echo-Chamber / Collusion Detector (from si-algo)
  const warnings = [];
  if (evaluated.length >= 2) {
    const uniqueRisks = new Set(evaluated.map((v) => v.killRisk.toLowerCase()).filter(Boolean));
    if (uniqueRisks.size <= 1) {
      warnings.push('ECHO_CHAMBER_WARNING: Varianten teilen identisches oder leeres Kill-Risiko.');
    }
    const nonVetoedScores = eligible.map((v) => v.score);
    if (nonVetoedScores.length >= 2 && Math.max(...nonVetoedScores) - Math.min(...nonVetoedScores) <= 2) {
      warnings.push('LOW_CONTRAST_WARNING: Kandidaten trennen <= 2 Punkte – stärkere Differenzierung empfohlen.');
    }
  }

  return {
    id: id || `round-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    topic: String(topic || 'Untitled Arena Round').trim(),
    edgeClass: String(edgeClass || 'general').trim(),
    forecastP: Number(p.toFixed(3)),
    variants: evaluated,
    winner: winner ? winner.name : null,
    warnings,
    status: winner ? 'OPEN' : 'ALL_VETOED',
    outcome: null,
    brierScore: null,
    brierDelta: null,
  };
}

export function settleRound(round, outcome) {
  const p = round?.forecastP;
  if (typeof p !== 'number' || !Number.isFinite(p)) {
    throw new Error(`Cannot settle round with non-finite forecastP: ${p}`);
  }
  const y = outcome ? 1 : 0;
  const brier = Number(((p - y) ** 2).toFixed(4));
  const baselineBrier = 0.25; // p = 0.5 coin-flip reference
  const delta = Number((baselineBrier - brier).toFixed(4)); // positive = better than baseline
  return {
    ...round,
    status: 'SETTLED',
    outcome: y,
    settledAt: new Date().toISOString(),
    brierScore: brier,
    brierDelta: delta,
  };
}

export function summarizeCalibration(rounds) {
  const settled = rounds.filter((r) => r.status === 'SETTLED' && typeof r.brierScore === 'number');
  if (settled.length === 0) {
    return {
      settledCount: 0,
      meanBrier: null,
      meanDelta: null,
      hitRate: null,
      overconfidenceGap: null,
      verdict: 'INSUFFICIENT_DATA',
      byEdgeClass: {},
    };
  }

  const meanBrier = Number((settled.reduce((s, r) => s + r.brierScore, 0) / settled.length).toFixed(4));
  const meanDelta = Number((settled.reduce((s, r) => s + r.brierDelta, 0) / settled.length).toFixed(4));
  const meanForecast = settled.reduce((s, r) => s + r.forecastP, 0) / settled.length;
  const meanOutcome = settled.reduce((s, r) => s + r.outcome, 0) / settled.length;
  const hitRate = Number((meanOutcome * 100).toFixed(1));
  const overconfidenceGap = Number((meanForecast - meanOutcome).toFixed(4));

  let verdict = 'SHARPEN';
  if (meanBrier <= 0.18 && meanDelta > 0.05) verdict = 'KEEP';
  else if (meanBrier >= 0.28 || meanDelta < -0.02) verdict = 'REVERT';

  const byEdgeClass = {};
  for (const r of settled) {
    const key = r.edgeClass || 'general';
    if (!byEdgeClass[key]) byEdgeClass[key] = [];
    byEdgeClass[key].push(r);
  }
  const classStats = {};
  for (const [k, list] of Object.entries(byEdgeClass)) {
    const mb = Number((list.reduce((s, r) => s + r.brierScore, 0) / list.length).toFixed(4));
    const md = Number((list.reduce((s, r) => s + r.brierDelta, 0) / list.length).toFixed(4));
    const cv = mb <= 0.18 && md > 0.05 ? 'KEEP' : mb >= 0.28 || md < -0.02 ? 'REVERT' : 'SHARPEN';
    classStats[k] = { count: list.length, meanBrier: mb, meanDelta: md, verdict: cv };
  }

  return {
    settledCount: settled.length,
    meanBrier,
    meanDelta,
    hitRate,
    overconfidenceGap,
    verdict,
    byEdgeClass: classStats,
  };
}

export function exportRoundsToCsv(rounds) {
  const header = ['id', 'createdAt', 'topic', 'edgeClass', 'status', 'winner', 'forecastP', 'outcome', 'brierScore', 'brierDelta'];
  const esc = (v) => {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [header.join(',')];
  for (const r of rounds) {
    lines.push(header.map((col) => esc(r[col])).join(','));
  }
  return lines.join('\n') + '\n';
}

export function loadLedger(ledgerPath) {
  if (!fs.existsSync(ledgerPath)) return { rounds: [] };
  return JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
}

export function saveLedger(ledgerPath, data) {
  fs.mkdirSync(path.dirname(ledgerPath), { recursive: true });
  fs.writeFileSync(ledgerPath, JSON.stringify(data, null, 2), 'utf8');
}
