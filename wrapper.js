export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true, hasAdmin: Boolean(env.ADMIN), hasKV: Boolean(env.KV), kvType: typeof env.KV }), { headers: { "content-type": "application/json" } });
    }
    try {
      const mod = await import("./_worker.js");
      return await mod.default.fetch(request, env, ctx);
    } catch (e) {
      return new Response("Worker error:\n" + (e && e.stack ? e.stack : String(e)), {
        status: 500,
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
  }
};
