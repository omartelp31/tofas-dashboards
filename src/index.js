const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    const { pathname } = new URL(request.url);

    if (pathname === "/" && request.method === "GET") {
      return json({
        ok: true,
        service: "tofas-worker",
        endpoint: "/api/tofas",
      });
    }

    if (pathname === "/api/tofas" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const rawInput = typeof body.input === "string" ? body.input.trim() : "";

      if (!rawInput) {
        return json({ ok: false, error: "أدخل بيانات Tofas أولًا." }, 400);
      }

      // هنا ضع منطق Tofas بعد فك/تجهيز الكود، أو مرّر الطلب لخدمة خارجية
      return json({
        ok: true,
        received: rawInput,
        status: "ready_for_tofas_logic",
      });
    }

    return json({ error: "Not found" }, 404);
  },
};
