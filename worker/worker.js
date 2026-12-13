// Speichert den Lernstand je Schüler-Code in Cloudflare KV.
// GET /p/<code> liefert den Stand, PUT /p/<code> speichert ihn.
const ERLAUBT = ["https://koray-altan.github.io"];
const MAX = 300000; // Bytes

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": ERLAUBT.includes(origin) ? origin : ERLAUBT[0],
    "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

export default {
  async fetch(req, env) {
    const h = cors(req.headers.get("Origin") || "");
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    const m = new URL(req.url).pathname.match(/^\/p\/([a-z0-9]{12,32})$/);
    if (!m) return new Response("nicht gefunden", { status: 404, headers: h });
    const k = "p:" + m[1];
    if (req.method === "GET") {
      const v = await env.FORTSCHRITT.get(k);
      return new Response(v || "null", { headers: { ...h, "Content-Type": "application/json", "Cache-Control": "no-store" } });
    }
    if (req.method === "PUT") {
      const text = await req.text();
      if (text.length > MAX) return new Response("zu groß", { status: 413, headers: h });
      try { JSON.parse(text); } catch { return new Response("kein JSON", { status: 400, headers: h }); }
      await env.FORTSCHRITT.put(k, text);
      return new Response("ok", { headers: h });
    }
    return new Response("Methode nicht erlaubt", { status: 405, headers: h });
  },
};
