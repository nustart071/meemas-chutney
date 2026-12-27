// Checks each order with Cloudflare Turnstile, then passes it to the private Google Form.
const LIMITS = { name: 100, email: 200, phone: 40, area: 100, foundUs: 40, notes: 1000, order: 500 };
const REQUIRED = ['name', 'email', 'area', 'order'];

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
    const reply = (status, error) => Response.json(error ? { ok: false, error } : { ok: true }, { status, headers });

    if (request.headers.get('Origin') !== env.ALLOWED_ORIGIN) return reply(403, 'origin');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return reply(405, 'method');

    let data;
    try {
      const text = await request.text();
      if (text.length > 10000) return reply(413, 'size');
      data = JSON.parse(text);
    } catch {
      return reply(400, 'json');
    }

    const order = {};
    for (const [key, max] of Object.entries(LIMITS)) {
      const value = data?.[key] ?? '';
      if (typeof value !== 'string' || value.length > max) return reply(400, 'fields');
      order[key] = value.trim();
    }
    if (REQUIRED.some((key) => !order[key]) || !/^\S+@\S+$/.test(order.email)) return reply(400, 'fields');
    if (typeof data.token !== 'string' || !data.token || data.token.length > 2048) return reply(403, 'check');

    try {
      const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: data.token,
          remoteip: request.headers.get('CF-Connecting-IP') ?? '',
        }),
      });
      const result = await check.json();
      if (!result.success || result.hostname !== new URL(env.ALLOWED_ORIGIN).hostname) return reply(403, 'check');

      const form = JSON.parse(env.ORDER_FORM);
      const body = new URLSearchParams();
      for (const [key, value] of Object.entries(order)) {
        // A leading ' stops a spreadsheet from running customer text as a formula.
        body.append(form.fields[key], /^[=+\-@]/.test(value) && key !== 'phone' ? `'${value}` : value);
      }
      const saved = await fetch(form.action, { method: 'POST', body });
      if (!saved.ok) throw new Error(`Google Form replied ${saved.status}`);
      return reply(200);
    } catch (error) {
      console.error('Order not saved:', error.message);
      return reply(502, 'save');
    }
  },
};
