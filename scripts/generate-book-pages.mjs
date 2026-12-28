import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(readFileSync(resolve(rootDir, "src/data/kitchen-catalog.json"), "utf8"));
const outDir = resolve(rootDir, "kitchen-buecher");
mkdirSync(outDir, { recursive: true });

const booksById = Object.fromEntries(catalog.books.map((book) => [book.id, book]));

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function nav(activeBooks = true) {
  return `<a class="skip-link" href="#main">Zum Hauptinhalt springen</a>
<nav class="w-nav w-nav-4sec" aria-label="Hauptnavigation">
  <div class="w-wrap w-nav-bar">
    <div class="w-nav-left">
      <a class="w-brand" href="/" aria-label="NOBIS23 Werkstatt Startseite">
        <span class="w-brand-mark" aria-hidden="true"></span>
        <span>NOBIS23</span>
        <span class="w-brand-sub">WERKSTATT</span>
      </a>
    </div>
    <ul id="nav-menu" class="w-nav-dock">
      <li><a class="w-nav-link" href="/#code">01 AI &amp; Code</a></li>
      <li><a class="w-nav-link" href="/ai-studio">AI-Studio</a></li>
      <li><a class="w-nav-link" href="/abo-tilger">02 Tools &amp; Apps</a></li>
      <li><a class="w-nav-link" href="/#sound-lab">03 Sound &amp; VST3</a></li>
      <li><a class="w-nav-link" href="/dsp">DSP &amp; Free-Pack</a></li>
      <li><a class="w-nav-link${activeBooks ? " active" : ""}" href="/kitchen-buecher"${activeBooks ? ' aria-current="page"' : ""}>04 Bücher &amp; Bundles</a></li>
      <li class="w-nav-mobile-cta"><a class="btn cyan" href="https://paul1064.github.io/ai-portals/" target="_blank" rel="noopener">AI-Portals (471 Welten) ↗</a></li>
      <li class="w-nav-mobile-cta"><a class="w-nav-cta" href="/kitchen-buecher">15 Kitchen-Bücher &amp; Bundles →</a></li>
    </ul>
    <div class="w-nav-right">
      <div class="w-lang-switch" role="group" aria-label="Sprache wechseln">
        <a class="w-lang-opt" href="/en/kitchen-buecher" lang="en" hreflang="en" data-set-lang="en">EN</a>
        <a class="w-lang-opt active" href="/kitchen-buecher" lang="de" hreflang="de" data-set-lang="de">DE</a>
      </div>
      <a class="w-nav-cta w-nav-desktop-cta" href="/kitchen-buecher"><span>Kitchen-Bücher</span><span aria-hidden="true">→</span></a>
      <button aria-controls="nav-menu" aria-expanded="false" class="w-mobile-btn" id="nav-toggle" type="button">Menü ☰</button>
    </div>
  </div>
</nav>`;
}

function footer() {
  return `<div class="spectrum"></div>
<footer class="w-footer">
  <div class="w-wrap">
    <div class="w-footer-grid">
      <div>
        <a href="/" class="w-brand" style="margin-bottom:10px">
          <span class="w-brand-mark" aria-hidden="true"></span>
          <span>NOBIS23</span>
          <span class="w-brand-sub">WERKSTATT</span>
        </a>
        <p style="color:var(--muted);font-size:.88rem;max-width:320px">Werkstatt aus Tirol: spielbare 3D-Welten &amp; Open-Source-Code auf GitHub, kostenlose Finanz-Rechner, werbefreie Android-Apps, 170-BPM-Tekno und die 15 Kitchen-Bücher.</p>
        <div class="mono" style="font-size:.72rem;color:var(--dim);margin-top:14px;text-transform:none;letter-spacing:0">Paul Feichtinger · Tirol, Österreich · <a href="mailto:mintpaul93@gmail.com" style="color:var(--muted)">mintpaul93@gmail.com</a></div>
      </div>
      <div class="w-footer-col">
        <h3>Shop &amp; Wissen</h3>
        <ul>
          <li><a href="/kitchen-buecher">15 Kitchen-Bücher &amp; 4 Bundles</a></li>
          <li><a href="/kodex">Agenten-Kodex</a></li>
          <li><a href="/dsp">DSP Suite &amp; Free-Pack</a></li>
          <li><a href="/plugins">VST3-Plugins</a></li>
          <li><a href="/anomalien">Anomalien</a></li>
        </ul>
      </div>
      <div class="w-footer-col">
        <h3>Recht</h3>
        <ul>
          <li><a href="/impressum">Impressum</a></li>
          <li><a href="/datenschutz">Datenschutz</a></li>
        </ul>
      </div>
    </div>
    <div class="w-footer-bottom">
      <span>© 2026 NOBIS23 Werkstatt · Paul Feichtinger</span>
      <span>VERKAUF DER KITCHEN-BÜCHER ÜBER GUMROAD (MERCHANT OF RECORD)</span>
    </div>
  </div>
</footer>
<script>
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
if (navToggle && navMenu) {
  const closeNav = () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "Menü ☰";
  };
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "Schließen ✕" : "Menü ☰";
  });
  navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) { closeNav(); navToggle.focus(); }
  });
}
</script>
<script src="/js/utm-passthrough.js" defer></script>`;
}

function head({ title, description, canonical, image, imageAlt, jsonLd }) {
  return `<!DOCTYPE html>
<html lang="de" data-kaufen="an">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script src="/js/lang-router.js"></script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${esc(canonical)}">
<link rel="alternate" hreflang="de" href="${esc(canonical)}">
<link rel="alternate" hreflang="x-default" href="${esc(canonical)}">
<link rel="preload" href="/fonts/Anton-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/Archivo-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/SpaceMono-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#050608">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="product">
<meta property="og:site_name" content="NOBIS23 Werkstatt">
<meta property="og:locale" content="de_AT">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="https://nobis23.com${esc(image)}">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@nob_is23">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="https://nobis23.com${esc(image)}">
<meta name="twitter:image:alt" content="${esc(imageAlt)}">
<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
</script>
</head>`;
}

function relatedBooks(ids, currentId) {
  return ids
    .filter((id) => id !== currentId && booksById[id])
    .slice(0, 4)
    .map((id) => {
      const book = booksById[id];
      return `<a class="book" href="/kitchen-buecher/${book.id}"><img src="${book.cover}" alt="Cover ${esc(book.title)}" width="${book.coverW}" height="${book.coverH}" loading="lazy" decoding="async"><div class="b"><h3 class="bt">${esc(book.title)}</h3><p>${esc(book.summary)}</p><div class="row"><span class="price">${esc(book.priceLabel)}</span><span class="tag live">Details →</span></div></div></a>`;
    })
    .join("");
}

function bookPage(book) {
  const canonical = `https://nobis23.com/kitchen-buecher/${book.id}`;
  const title = `${book.title} (PDF, ${book.priceLabel}) | NOBIS23 Kitchen-Bücher`;
  const description = `${book.title}: ${book.summary}. Deutschsprachiges PDF-Rezeptbuch${book.pages ? `, ${book.pages} Seiten` : ""}, ${book.priceLabel}, Sofort-Download, kein Abo.`;
  const related = catalog.books.filter((item) => item.cats.some((cat) => book.cats.includes(cat))).map((item) => item.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: "de",
        isPartOf: { "@id": "https://nobis23.com/#website" },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "NOBIS23 Werkstatt", item: "https://nobis23.com/" },
          { "@type": "ListItem", position: 2, name: "Kitchen-Bücher", item: "https://nobis23.com/kitchen-buecher" },
          { "@type": "ListItem", position: 3, name: book.title, item: canonical },
        ],
      },
      {
        "@type": ["Book", "Product"],
        "@id": `${canonical}#book`,
        name: book.title,
        description: book.summary,
        image: `https://nobis23.com${book.cover}`,
        url: canonical,
        inLanguage: "de",
        bookFormat: "https://schema.org/EBook",
        ...(book.pages ? { numberOfPages: book.pages } : {}),
        author: { "@type": "Person", name: "Paul Feichtinger" },
        publisher: { "@type": "Organization", name: "NOBIS23 Werkstatt" },
        offers: {
          "@type": "Offer",
          price: book.price,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: book.gumroad,
        },
      },
    ],
  };

  return `${head({ title, description, canonical, image: book.cover, imageAlt: `Cover ${book.title}`, jsonLd })}
<body>
${nav(true)}
<main id="main">
<section>
  <div class="wrap book-detail">
    <p class="crumbs"><a href="/">NOBIS23 Werkstatt</a> / <a href="/kitchen-buecher">Kitchen-Bücher</a> / ${esc(book.title)}</p>
    <div class="book-detail-grid">
      <img class="book-detail-cover" src="${book.cover}" alt="Cover ${esc(book.title)}" width="${book.coverW}" height="${book.coverH}" decoding="async">
      <div>
        <div class="mono kicker">PDF-Rezeptbuch · Deutsch · kein Abo</div>
        <h1>${esc(book.title)}</h1>
        <p class="lead">${esc(book.summary)}. ${esc(book.audience)}</p>
        <ul class="book-facts">
          <li>Ein Kapitel pro Seite, jedes Rezept in 10 bis 30 Minuten umsetzbar</li>
          ${book.pages ? `<li>${book.pages} Seiten als PDF</li>` : "<li>Sofort-Download als PDF</li>"}
          <li>Einmalzahlung ${esc(book.priceLabel)} ohne USt., Kauf über Gumroad</li>
        </ul>
        <div class="cta">
          <a class="btn solid" data-kauf href="${book.gumroad}" target="_blank" rel="noopener">Bei Gumroad kaufen (${esc(book.priceLabel)}) →</a>
          <a class="btn" href="/kitchen-buecher">Alle Bücher &amp; Bundles →</a>
        </div>
        <p class="ust-hinweis">Preise ohne Umsatzsteuer. Die USt. deines Landes kommt an der Gumroad-Kasse dazu. Gumroad ist Merchant of Record.</p>
      </div>
    </div>
    <h2 class="mono subhead">Passt dazu</h2>
    <div class="grid">${relatedBooks(related, book.id)}</div>
  </div>
</section>
</main>
${footer()}
</body>
</html>
`;
}

function bundlePage(bundle) {
  const canonical = `https://nobis23.com/kitchen-buecher/${bundle.id}`;
  const title = `${bundle.title} (${bundle.priceLabel}) | NOBIS23 Kitchen-Bücher`;
  const description = `${bundle.title}: ${bundle.summary}. ${bundle.priceLabel}, PDF-Sofort-Download, kein Abo.`;
  const included = bundle.includes.map((id) => booksById[id]).filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: "de",
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "NOBIS23 Werkstatt", item: "https://nobis23.com/" },
          { "@type": "ListItem", position: 2, name: "Kitchen-Bücher", item: "https://nobis23.com/kitchen-buecher" },
          { "@type": "ListItem", position: 3, name: bundle.title, item: canonical },
        ],
      },
      {
        "@type": "Product",
        "@id": `${canonical}#product`,
        name: bundle.title,
        description: bundle.summary,
        image: `https://nobis23.com${bundle.cover}`,
        url: canonical,
        brand: { "@type": "Brand", name: "NOBIS23" },
        offers: {
          "@type": "Offer",
          price: bundle.price,
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: bundle.gumroad,
        },
      },
    ],
  };

  const list = included
    .map((book) => `<li><a href="/kitchen-buecher/${book.id}">${esc(book.title)}</a> · ${esc(book.priceLabel)}</li>`)
    .join("");

  return `${head({ title, description, canonical, image: bundle.cover, imageAlt: `Cover ${bundle.title}`, jsonLd })}
<body>
${nav(true)}
<main id="main">
<section>
  <div class="wrap book-detail">
    <p class="crumbs"><a href="/">NOBIS23 Werkstatt</a> / <a href="/kitchen-buecher">Kitchen-Bücher</a> / ${esc(bundle.title)}</p>
    <div class="book-detail-grid">
      <img class="book-detail-cover" src="${bundle.cover}" alt="Cover ${esc(bundle.title)}" width="1200" height="1200" decoding="async">
      <div>
        <div class="mono kicker">Spar-Bundle · PDF · Deutsch · kein Abo</div>
        <h1>${esc(bundle.title)}</h1>
        <p class="lead">${esc(bundle.summary)}. ${esc(bundle.audience)}</p>
        <ul class="book-facts">${list}</ul>
        <div class="cta">
          <a class="btn solid" data-kauf href="${bundle.gumroad}" target="_blank" rel="noopener">Bundle bei Gumroad sichern (${esc(bundle.priceLabel)}) →</a>
          <a class="btn" href="/kitchen-buecher">Alle Bücher &amp; Bundles →</a>
        </div>
        <p class="ust-hinweis">Preise ohne Umsatzsteuer. Die USt. deines Landes kommt an der Gumroad-Kasse dazu. Gumroad ist Merchant of Record.</p>
      </div>
    </div>
  </div>
</section>
</main>
${footer()}
</body>
</html>
`;
}

for (const book of catalog.books) {
  writeFileSync(resolve(outDir, `${book.id}.html`), bookPage(book), "utf8");
}
for (const bundle of catalog.bundles) {
  writeFileSync(resolve(outDir, `${bundle.id}.html`), bundlePage(bundle), "utf8");
}

console.log(`Generated ${catalog.books.length} book pages and ${catalog.bundles.length} bundle pages.`);
