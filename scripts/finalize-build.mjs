import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = resolve(rootDir, "dist");
const distEnDir = resolve(distDir, "en");
const ssrEntryUrl = pathToFileURL(resolve(rootDir, "dist-ssr/prerender-entry.js")).href;

const STATIC_DIRS = ["audio", "css", "en", "fonts", "img", "js", "kitchen-buecher", "root", "video"];
const STATIC_FILES = [
  "_headers",
  "_redirects",
  "404.html",
  "anomalien.html",
  "anomalien.xml",
  "apple-touch-icon.png",
  "arena.html",
  "datenschutz.html",
  "f3b8c2a91d4e47a6b05c7e2d9a1f6b38.txt",
  "faq.html",
  "favicon-32.png",
  "favicon.ico",
  "favicon.svg",
  "google2f92cfe64588b2b1.html",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "impressum.html",
  "kitchen-buecher.html",
  "kodex.html",
  "llms.txt",
  "llms-en.txt",
  "llms-full.txt",
  "manifest.webmanifest",
  "og-image.png",
  "og-image-en.png",
  "plugins.html",
  "shop.html",
  "dsp.html",
  "dsp-danke.html",
  "portal-gun.html",
  "preise.html",
  "privacy-aetherglas.html",
  "privacy-agyhq.html",
  "privacy-kesselmass.html",
  "privacy-oracle2035.html",
  "privacy-orbitpuls.html",
  "privacy-taktwerk.html",
  "privacy-wonder-engine.html",
  "robots.txt",
  "sitemap.xml",
  "terms-agyhq.html",
  "terms-oracle2035.html",
  "trinity-studio.html",
  "ueber.html",
  "visualizer.html",
];

function collectHtmlFiles(dir, prefix = "") {
  const results = [];
  if (!existsSync(dir)) return results;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(join(dir, entry.name), rel));
    } else if (entry.name.endsWith(".html")) {
      results.push({ abs: join(dir, entry.name), rel });
    }
  }
  return results;
}

async function run() {
  const { renderRoute, ROUTES_TO_PRERENDER } = await import(ssrEntryUrl);

  // Copy static directories first (including root `en/*.html` static pages)
  for (const dir of STATIC_DIRS) {
    const src = join(rootDir, dir);
    if (existsSync(src)) {
      cpSync(src, join(distDir, dir), { recursive: true });
    }
  }

  mkdirSync(distEnDir, { recursive: true });

  for (const route of ROUTES_TO_PRERENDER) {
    const cleanSlug = route.replace(/^\//, "");
    const relHtml = route === "/" ? "index.html" : `${cleanSlug}/index.html`;
    const sourcePath = join(distDir, relHtml);
    if (!existsSync(sourcePath)) continue;

    const rawTemplate = readFileSync(sourcePath, "utf8");

    // 1. Pre-render German route
    const deRendered = renderRoute(route, "de");
    let deHtml = rawTemplate
      .replace("<!--SEO_HEAD-->", deRendered.headHtml)
      .replace('<div id="root"></div>', `<div id="root">${deRendered.appHtml}</div>`);

    // 2. Pre-render English route (/en/ and /en/<slug>)
    const enRendered = renderRoute(route, "en");
    let enHtml = rawTemplate
      .replace('<html lang="de">', '<html lang="en">')
      .replace("<!--SEO_HEAD-->", enRendered.headHtml)
      .replace('<div id="root"></div>', `<div id="root">${enRendered.appHtml}</div>`);

    if (route === "/") {
      writeFileSync(sourcePath, deHtml, "utf8");
      writeFileSync(join(distEnDir, "index.html"), enHtml, "utf8");
    } else {
      // Write flat <slug>.html and en/<slug>.html and remove <slug>/index.html directory so Netlify serves
      // /<slug> and /en/<slug> directly with HTTP 200 OK (matching canonical & sitemap) instead of 301 -> /<slug>/
      const flatTargetPath = join(distDir, `${cleanSlug}.html`);
      writeFileSync(flatTargetPath, deHtml, "utf8");
      writeFileSync(join(distEnDir, `${cleanSlug}.html`), enHtml, "utf8");
      rmSync(join(distDir, cleanSlug), { recursive: true, force: true });
    }
  }

  for (const file of STATIC_FILES) {
    const src = join(rootDir, file);
    if (existsSync(src)) {
      cpSync(src, join(distDir, file));
    }
  }

  // Also preserve any additional privacy-*.html or terms-*.html automatically
  for (const entry of readdirSync(rootDir)) {
    if (/^(privacy|terms)-.*\.html$/i.test(entry)) {
      cpSync(join(rootDir, entry), join(distDir, entry));
    }
  }

  const bookDir = join(rootDir, "kitchen-buecher");
  if (existsSync(bookDir)) {
    cpSync(bookDir, join(distDir, "kitchen-buecher"), { recursive: true });
  }

  rmSync(resolve(rootDir, "dist-ssr"), { recursive: true, force: true });

  // Build hygiene gate: fail if any rendered HTML (in dist/ or dist/en/) leaks PLACEHOLDER_ in href/src
  const placeholderRe = /(?:href|src)\s*=\s*["'][^"']*PLACEHOLDER_[^"']*["']/gi;
  const leaks = [];
  for (const { abs, rel } of collectHtmlFiles(distDir)) {
    const html = readFileSync(abs, "utf8");
    const matches = html.match(placeholderRe);
    if (matches) {
      leaks.push(`${rel}: ${matches.join(", ")}`);
    }
  }
  if (leaks.length > 0) {
    throw new Error(`Placeholder URL leak detected in dist HTML:\n  - ${leaks.join("\n  - ")}`);
  }

  console.log(
    `[finalize-build] Pre-rendered ${ROUTES_TO_PRERENDER.length} DE + ${ROUTES_TO_PRERENDER.length} EN routes, copied static assets & passed placeholder-link check.`
  );
}

run().catch((err) => {
  console.error("[finalize-build] Failed:", err);
  process.exit(1);
});
