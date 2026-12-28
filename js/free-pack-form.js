/* Free-Pack Netlify-Form: progressive enhancement, Honeypot bleibt serverseitig. */
(function () {
  var form = document.getElementById("free-pack-form");
  if (!form) return;
  var msg = document.getElementById("free-pack-msg");
  var submitBtn = form.querySelector('button[type="submit"]');
  var locale = (document.documentElement.lang || "de").toLowerCase().indexOf("en") === 0 ? "en" : "de";
  var thanks = locale === "en" ? "/en/dsp-danke" : "/dsp-danke";
  var copy = locale === "en"
    ? {
        sending: "Sending…",
        error: "Please enter a valid email and confirm the privacy note.",
        fail: "Signup failed. Please try again in a moment."
      }
    : {
        sending: "Wird gesendet…",
        error: "Bitte eine gültige E-Mail eintragen und den Datenschutzhinweis bestätigen.",
        fail: "Anmeldung fehlgeschlagen. Bitte versuche es gleich noch einmal."
      };

  function setMsg(text, isError) {
    if (!msg) return;
    msg.textContent = text;
    msg.classList.toggle("is-error", !!isError);
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = !!busy;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var email = String(data.get("email") || "").trim();
    var privacy = data.get("privacy");
    var honey = String(data.get("bot-field") || "").trim();
    if (honey) {
      window.location.href = thanks;
      return;
    }
    if (!email || email.indexOf("@") < 1 || !privacy) {
      setMsg(copy.error, true);
      setBusy(false);
      return;
    }
    setMsg(copy.sending, false);
    setBusy(true);
    var body = new URLSearchParams();
    data.forEach(function (value, key) {
      body.append(key, String(value));
    });
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    }).then(function (res) {
      if (!res.ok) throw new Error("form-post");
      return fetch("/.netlify/functions/free-pack-lead", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      }).catch(function () {
        return null;
      });
    }).then(function () {
      window.location.href = thanks;
    }).catch(function () {
      setMsg(copy.fail, true);
      setBusy(false);
    });
  });
})();
