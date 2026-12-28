const GUMROAD_STARTER_KIT = "https://nobis23.gumroad.com/l/vohtsmt";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseBody(event) {
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";
  const type = String(event.headers?.["content-type"] || event.headers?.["Content-Type"] || "");
  if (type.includes("application/json")) {
    try {
      return JSON.parse(raw || "{}");
    } catch {
      return {};
    }
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { Allow: "POST", "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ok: false, error: "method" }),
    };
  }

  const data = parseBody(event);
  if (String(data["bot-field"] || "").trim()) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ok: true, ignored: true }),
    };
  }

  const email = String(data.email || "").trim();
  const privacy = String(data.privacy || "");
  if (!EMAIL_RE.test(email) || (privacy !== "yes" && privacy !== "on" && privacy !== "true")) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ok: false, error: "invalid" }),
    };
  }

  const locale = String(data.locale || "de") === "en" ? "en" : "de";
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      ok: true,
      thanks: locale === "en" ? "/en/dsp-danke" : "/dsp-danke",
      gumroad: GUMROAD_STARTER_KIT,
    }),
  };
}
