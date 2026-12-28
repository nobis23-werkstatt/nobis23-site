/* NOBIS23 — Bilingual Language Router & Switcher (EN + DE)
   - Bot-safe browser language auto-routing for international visitors on DE pages
   - Zero cookies, zero third-party requests, zero passive tracking
   - sessionStorage ("n23_lang") is written ONLY when the user explicitly selects a language
   - Preserves ?utm_* query parameters and #hash anchors across switches and redirects */
(function () {
  var STORAGE_KEY = "n23_lang";
  var BOT_RE =
    /\b(bot|crawl|spider|slurp|googleother|google-inspectiontool|storebot-google|adsbot|mediapartners|apis-google|lighthouse|chrome-lighthouse|prerender|facebookexternalhit|whatsapp|gtmetrix|pingdom)\b/i;

  var loc = window.location;
  var pathname = loc.pathname || "/";
  var isEnPath = pathname === "/en" || pathname.indexOf("/en/") === 0;

  function getSavedLang() {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function toEnPath(p) {
    if (p === "/en" || p.indexOf("/en/") === 0) return p;
    if (p === "/" || p === "/index.html") return "/en/";
    var clean = p.replace(/\/index\.html$/, "").replace(/\.html$/, "");
    if (clean.indexOf("/kitchen-buecher/") === 0) return "/en/kitchen-buecher";
    // /shop has no English counterpart; keep the German hub reachable.
    if (clean === "/shop") return "/shop";
    if (clean === "/root" || clean === "/root/") return "/root";
    return "/en" + (clean.charAt(0) === "/" ? clean : "/" + clean);
  }

  function toDePath(p) {
    if (p === "/en" || p === "/en/" || p === "/en/index.html") return "/";
    if (p.indexOf("/en/") === 0) {
      var rest = p.slice(3).replace(/\/index\.html$/, "").replace(/\.html$/, "");
      return rest || "/";
    }
    return p;
  }

  // 1. Honor explicit ?lang=en or ?lang=de query override if present
  try {
    var params = new URLSearchParams(loc.search);
    var forced = params.get("lang");
    if (forced === "de" || forced === "en") {
      saveLang(forced);
    }
  } catch (e) {}

  // 2. If user navigated from an /en/ page on the same origin to a DE page, remember explicit DE choice
  if (!isEnPath && document.referrer) {
    try {
      var ref = new URL(document.referrer);
      if (ref.origin === loc.origin && (ref.pathname === "/en" || ref.pathname.indexOf("/en/") === 0)) {
        saveLang("de");
      }
    } catch (e) {}
  }

  // 3. Auto-route non-German human browsers landing on DE pages to /en/...
  var saved = getSavedLang();
  var ua = (navigator && navigator.userAgent) || "";
  var isBot = BOT_RE.test(ua);

  // Skip auto-routing on already-bilingual Android app legal pages (privacy-*, terms-*) or 404
  var isAppLegal = /^\/(privacy|terms)-[a-z0-9-]+(\.html)?$/i.test(pathname);
  var is404 = /^\/404(\.html)?$/i.test(pathname);

  if (!isEnPath && !isAppLegal && !is404 && !isBot && saved !== "de") {
    var langs = (navigator && navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [(navigator && navigator.language) || ""];
    var primary = String(langs[0] || "").trim();
    var prefersGerman = /^de\b/i.test(primary);

    if ((saved === "en" || (primary && !prefersGerman))) {
      var target = toEnPath(pathname) + (loc.search || "") + (loc.hash || "");
      if (target !== pathname + (loc.search || "") + (loc.hash || "")) {
        loc.replace(target);
        return;
      }
    }
  }

  // 4. Enhance header language switcher links: record explicit choice + preserve live query & hash
  function bindSwitchers() {
    var links = document.querySelectorAll("a[data-set-lang]");
    for (var i = 0; i < links.length; i++) {
      (function (link) {
        if (link.dataset.langBound === "1") return;
        link.dataset.langBound = "1";
        link.addEventListener("click", function () {
          var targetLang = link.getAttribute("data-set-lang");
          if (targetLang === "de" || targetLang === "en") {
            saveLang(targetLang);
          }
          // Preserve current search params (e.g. utm_*) and current in-page hash if link has none
          try {
            var rawHref = link.getAttribute("href") || "/";
            var u = new URL(rawHref, loc.origin);
            if (u.origin === loc.origin) {
              if (loc.search && !u.search) u.search = loc.search;
              if (loc.hash && !u.hash) u.hash = loc.hash;
              link.href = u.pathname + u.search + u.hash;
            }
          } catch (e) {}
        });
      })(links[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindSwitchers);
  } else {
    bindSwitchers();
  }
})();
