// Cloudflare Worker — relais sécurisé du formulaire de contact vers Discord.
// Le webhook Discord est stocké dans le secret DISCORD_WEBHOOK_URL (jamais dans le dépôt).

const MAX_BODY_BYTES = 8000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Limite simple par isolate (protection de base contre le spam).
const hits = new Map();

function corsHeaders(origin, allowed) {
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

export default {
  async fetch(request, env) {
    const allowed = String(
      env.ALLOWED_ORIGINS || "https://btmpierre.me,http://127.0.0.1:5173"
    )
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, allowed);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return json({ error: "method_not_allowed" }, 405, cors);
    }
    if (!allowed.includes(origin)) {
      return json({ error: "forbidden_origin" }, 403, cors);
    }

    const length = Number(request.headers.get("Content-Length") || 0);
    if (length > MAX_BODY_BYTES) {
      return json({ error: "payload_too_large" }, 413, cors);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ error: "invalid_json" }, 400, cors);
    }

    const name = String(data?.name || "").trim();
    const email = String(data?.email || "").trim();
    const message = String(data?.message || "").trim();
    const honeypot = String(data?.website || "").trim();

    // Honeypot rempli : on répond OK sans rien envoyer.
    if (honeypot) return json({ ok: true }, 200, cors);

    if (!name || name.length > 80) {
      return json({ error: "invalid_name" }, 400, cors);
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return json({ error: "invalid_email" }, 400, cors);
    }
    if (message.length < 10 || message.length > 3000) {
      return json({ error: "invalid_message" }, 400, cors);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) {
      return json({ error: "rate_limited" }, 429, cors);
    }

    const webhook = env.DISCORD_WEBHOOK_URL;
    if (!webhook) {
      return json({ error: "not_configured" }, 500, cors);
    }

    const payload = {
      username: "Portfolio — Contact",
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: "Nouveau message depuis le portfolio",
          color: 0x8957e5,
          fields: [
            { name: "Nom", value: name.slice(0, 80), inline: true },
            { name: "Email", value: email.slice(0, 160), inline: true },
            { name: "Message", value: message.slice(0, 3000) },
          ],
          footer: { text: "btmpierre.me" },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    let res;
    try {
      res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      return json({ error: "delivery_failed" }, 502, cors);
    }

    if (!res.ok) {
      return json({ error: "delivery_failed" }, 502, cors);
    }
    return json({ ok: true }, 200, cors);
  },
};
