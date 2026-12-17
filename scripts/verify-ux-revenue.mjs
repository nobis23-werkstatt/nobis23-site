import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "..", "dist");

const indexHtml = readFileSync(resolve(distDir, "index.html"), "utf8");
const pluginsHtml = readFileSync(resolve(distDir, "plugins.html"), "utf8");
const trinityHtml = readFileSync(resolve(distDir, "trinity-studio.html"), "utf8");
const aboHtml = readFileSync(resolve(distDir, "abo-tilger.html"), "utf8");

// 1. Above-the-fold shop highlights on / with 4 direct Gumroad offers
assert.ok(indexHtml.includes('id="shop-highlights"'), "Missing #shop-highlights on /");
assert.ok(
  indexHtml.indexOf('id="shop-highlights"') < indexHtml.indexOf('class="module-matrix"'),
  "#shop-highlights must appear above .module-matrix"
);
for (const slug of [
  "nobis23.gumroad.com/l/trinity-studio",
  "nobis23.gumroad.com/l/shift23-vst3-bundle",
  "nobis23.gumroad.com/l/complete-kitchen-vault",
  "nobis23.gumroad.com/l/nobis23-modular-agent-blueprint",
]) {
  assert.ok(indexHtml.includes(slug), `Missing Gumroad checkout link in index.html: ${slug}`);
}

// 2. Header CTA points to Shop (ab 9 €)
assert.ok(indexHtml.includes("Shop (ab 9 €)"), "Header CTA should display Shop (ab 9 €)");

// 3. Copy-paste bug fixed: GLOBAL_CACHE_HYGIENE.md appears exactly once (only on DEV-02)
const devSnippetCount = (indexHtml.match(/GLOBAL_CACHE_HYGIENE\.md/g) || []).length;
assert.equal(
  devSnippetCount,
  1,
  `Expected GLOBAL_CACHE_HYGIENE.md exactly once in index.html, found ${devSnippetCount}`
);
assert.ok(
  indexHtml.includes("LIVE WEB-SUITE IM BROWSER"),
  "Missing dedicated preview box for Singularity Trinity Studio"
);
assert.ok(
  indexHtml.includes("PSYCHOAKUSTIK-SPEZIFIKATION"),
  "Missing dedicated preview box for Frequenz-Labor 2.0"
);

// 4. /plugins pricing ambiguity resolved
assert.ok(
  pluginsHtml.includes("SHIFT23 + SHIFT23 FX + 108 Presets für einmalig 29 €"),
  "Missing above-the-fold bundle clarity box on /plugins"
);
assert.ok(
  pluginsHtml.includes("Im 29-€-Bundle enthalten"),
  "Missing unambiguous bundle badge on SHIFT23 FX section"
);

// 5. /trinity-studio has back-link to nobis23.com
assert.ok(
  trinityHtml.includes('href="/"') && trinityHtml.includes("nobis23.com"),
  "Missing back-link to nobis23.com in /trinity-studio"
);

// 6. /abo-tilger does not render a dead #wechsel-slots link when no partner offers are live
assert.ok(
  !aboHtml.includes('href="#wechsel-slots"'),
  "Dead #wechsel-slots anchor still present in /abo-tilger"
);

console.log("[verify-ux-revenue] ALL 6 UX & REVENUE ASSERTIONS PASSED.");
