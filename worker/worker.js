// Login und Lernstand für den Latein-Trainer.
// POST /login  {name, passwort}  -> {token}
// GET  /stand  (Authorization: Bearer <token>) -> Lernstand
// PUT  /stand  (Authorization: Bearer <token>) <- Lernstand
// Secrets: PASSWORT, ADMIN_PASSWORT, SIGN_KEY. Variablen: NUTZER, ADMIN.
// Admin darf den Stand von NUTZER nur lesen.
const ERLAUBT = ["https://koray-altan.github.io"];
const MAX = 300000;               // Bytes
const GUELTIG = 365 * 24 * 3600;  // Sekunden, solange bleibt man angemeldet
const MAX_FEHLER = 10;            // Fehlversuche je IP in 15 Minuten

const enc = new TextEncoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function sha(s) { return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
function gleich(a, b) {           // Vergleich ohne Zeitunterschied
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}
async function signiere(env, text) {
  const k = await crypto.subtle.importKey("raw", enc.encode(env.SIGN_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}
async function pruefeToken(env, req) {
  const t = (req.headers.get("Authorization") || "").replace(/^Bearer /, "");
  const [daten, sig] = t.split(".");
  if (!daten || !sig) return null;
  if (!gleich(enc.encode(await signiere(env, daten)), enc.encode(sig))) return null;
  const p = JSON.parse(atob(daten.replace(/-/g, "+").replace(/_/g, "/")));
  return p.exp > Date.now() / 1000 ? p : null;
}

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": ERLAUBT.includes(origin) ? origin : ERLAUBT[0],
    "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin",
  };
}
const antwort = (h, body, status = 200) =>
  new Response(typeof body === "string" ? body : JSON.stringify(body),
    { status, headers: { ...h, "Content-Type": "application/json", "Cache-Control": "no-store" } });

export default {
  async fetch(req, env) {
    const h = cors(req.headers.get("Origin") || "");
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    const pfad = new URL(req.url).pathname;

    if (!env.PASSWORT || !env.ADMIN_PASSWORT || !env.SIGN_KEY) return antwort(h, { fehler: "Server noch nicht eingerichtet." }, 503);

    if (pfad === "/login" && req.method === "POST") {
      const ip = req.headers.get("CF-Connecting-IP") || "?";
      const fk = "fehler:" + ip;
      const fehler = parseInt(await env.FORTSCHRITT.get(fk) || "0");
      if (fehler >= MAX_FEHLER) return antwort(h, { fehler: "Zu viele Versuche. Bitte 15 Minuten warten." }, 429);
      let b; try { b = await req.json(); } catch { return antwort(h, { fehler: "Ungültig" }, 400); }
      const name = String(b.name || "").trim().toLowerCase();
      const rolle = name === env.NUTZER ? "schueler" : name === env.ADMIN ? "admin" : null;
      const soll = rolle === "admin" ? env.ADMIN_PASSWORT : env.PASSWORT;
      const pwOk = gleich(await sha(String(b.passwort || "")), await sha(soll));
      if (!rolle || !pwOk) {
        await env.FORTSCHRITT.put(fk, String(fehler + 1), { expirationTtl: 900 });
        return antwort(h, { fehler: "Name oder Passwort falsch." }, 401);
      }
      const daten = b64(enc.encode(JSON.stringify({ u: name, r: rolle, exp: Math.floor(Date.now() / 1000) + GUELTIG })));
      return antwort(h, { token: daten + "." + await signiere(env, daten), name, rolle });
    }

    if (pfad === "/stand") {
      const t = await pruefeToken(env, req).catch(() => null);
      if (!t) return antwort(h, { fehler: "Bitte neu anmelden." }, 401);
      const k = "stand:" + env.NUTZER;   // Schüler und Admin sehen denselben Stand
      if (req.method === "GET") return antwort(h, (await env.FORTSCHRITT.get(k)) || "null");
      if (req.method === "PUT") {
        if (t.r === "admin") return antwort(h, { fehler: "Admin darf nur ansehen." }, 403);
        const text = await req.text();
        if (text.length > MAX) return antwort(h, { fehler: "zu groß" }, 413);
        try { JSON.parse(text); } catch { return antwort(h, { fehler: "kein JSON" }, 400); }
        await env.FORTSCHRITT.put(k, text);
        return antwort(h, { ok: true });
      }
    }
    return antwort(h, { fehler: "nicht gefunden" }, 404);
  },
};
