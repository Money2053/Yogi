const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#101b2b"><title>Yogi AI</title>
<style>
:root{color-scheme:dark;font-family:Inter,system-ui,-apple-system,sans-serif;background:#101b2b;color:#edf2f7}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 10%,#24445a 0,transparent 35%),#101b2b}
main{width:min(720px,100%);padding:clamp(24px,5vw,48px);border:1px solid #355064;border-radius:24px;background:#17283a;box-shadow:0 24px 80px #0005}
.mark{font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#9fc6b8}h1{font-size:clamp(38px,8vw,64px);margin:14px 0 8px}p{line-height:1.7;color:#c5d2dc}.status{display:inline-flex;gap:8px;align-items:center;margin-top:22px;padding:9px 13px;border-radius:99px;background:#203d3b;color:#b8e4d3;font-size:13px}.dot{width:8px;height:8px;border-radius:50%;background:#76d6a8}
small{display:block;margin-top:28px;color:#8da2b3}
</style></head>
<body><main><div class="mark">your multilingual ai companion</div><h1>Yogi</h1><p>A thoughtful, professional and friendly AI assistant. We are preparing the first release with support for English, Swedish, Kannada and Hindi.</p><div class="status"><span class="dot"></span>Foundation deployed · AI model integration coming next</div><small>Yogi AI · Milestone 1</small></main></body></html>`;
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === "/api/health") return Response.json({ ok: true, service: "yogi-api", milestone: 1, model: "not-configured" }, { headers: { "Cache-Control": "no-store" } });
  if (url.pathname === "/api/chat" && request.method === "POST") return Response.json({ error: "The AI model is not connected yet. This endpoint will be enabled after inference hosting is configured." }, { status: 503 });
  if (url.pathname === "/" || url.pathname === "/index.html") return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  return new Response("Not found", { status: 404 });
 }
};