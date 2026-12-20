/* NOBIS23 — UTM-Passthrough für ausgehende Gumroad-Links.
   Liest utm_* aus der aufgerufenen URL und hängt sie an jeden Link auf gumroad.com.
   Rein clientseitig: keine Cookies, kein localStorage, kein Drittanbieter-Request. */
(function () {
  var KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var q;
  try {
    q = new URLSearchParams(window.location.search);
  } catch (e) {
    return;
  }
  var pass = {
    utm_source: "nobis23.com",
    utm_medium: "site",
    utm_campaign: (window.location.pathname || "/").replace(/[^\w/-]+/g, "").replace(/\//g, "_") || "home"
  };
  for (var i = 0; i < KEYS.length; i++) {
    var v = q.get(KEYS[i]);
    if (v) pass[KEYS[i]] = v;
  }

  function apply(link) {
    try {
      var u = new URL(link.getAttribute("href"), window.location.href);
      if (!/(^|\.)gumroad\.com$/i.test(u.hostname)) return;
      Object.keys(pass).forEach(function (k) {
        if (!u.searchParams.get(k) || q.get(k)) u.searchParams.set(k, pass[k]);
      });
      link.href = u.toString();
    } catch (e) {}
  }

  function scan() {
    var links = document.querySelectorAll('a[href*="gumroad.com"]');
    for (var j = 0; j < links.length; j++) apply(links[j]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scan);
  } else {
    scan();
  }

  /* React-Seiten rendern Links teils erst nach dem ersten Durchlauf: beim Klick nachziehen. */
  document.addEventListener(
    "click",
    function (ev) {
      var t = ev.target;
      var a = t && t.closest ? t.closest('a[href*="gumroad.com"]') : null;
      if (a) apply(a);
    },
    true
  );
})();
