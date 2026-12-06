/**
 * A small Node server for the tutor API (no framework). Run it next to the static app:
 *
 *   cd server
 *   npm install
 *   copy .env.example to .env and put your key in it, then:
 *   npm start                      (= node --env-file=.env tutor-server.mjs)
 *
 * Then build or run the app with VITE_TUTOR_ENDPOINT=http://<this host>:<PORT>/tutor.
 * Behind a reverse proxy set TUTOR_TRUST_PROXY=1 so rate limits use X-Forwarded-For.
 */
import http from 'node:http';
import { createTutorHandler } from './handler.mjs';

const port = Number(process.env.PORT) || 8787;
const handle = createTutorHandler(process.env);

const server = http.createServer(async (req, res) => {
  try {
    const chunks = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > 64 * 1024) {
        res.writeHead(413, { 'Content-Type': 'application/json' }).end('{"error":{"code":"too-large","message":"The request is too large."}}');
        return;
      }
      chunks.push(c);
    }
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
    const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
    const request = new Request(`http://${req.headers.host ?? 'localhost'}${req.url}`, { method: req.method, headers, body: hasBody ? Buffer.concat(chunks) : undefined });
    const forwarded = process.env.TUTOR_TRUST_PROXY === '1' ? String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() : '';
    const response = await handle(request, { clientId: forwarded || req.socket.remoteAddress || 'unknown' });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (err) {
    console.error('[tutor] request failed', err);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end('{"error":{"code":"server-error","message":"Unexpected tutor server error."}}');
  }
});

server.listen(port, () => {
  const configured = Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
  console.log(`PhyLingo tutor API on http://localhost:${port}  (POST /tutor, GET /health)`);
  if (!configured) console.warn('No ANTHROPIC_API_KEY set: /health reports configured=false and questions get a 503.');
});
