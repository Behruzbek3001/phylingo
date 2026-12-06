/*
 * A stand-in for the model provider's Messages API, for testing the tutor end to end without a key.
 * It answers by mode (it reads the system prompt the tutor server built) with fixed text.
 *   node scripts/mock-model-api.mjs [port=8799]
 */
import http from 'node:http';
const port = Number(process.argv[2] || 8799);
http.createServer(async (req, res) => {
  let raw = ''; for await (const c of req) raw += c;
  const body = JSON.parse(raw || '{}');
  const sys = String(body.system || '');
  let text = 'Inertia is the tendency of an object to keep doing what it is doing.\n\n- Example: passengers lurch forward when a bus brakes.\n- Formula: **F = ma**';
  if (/hint 1 of 3/.test(sys)) text = 'Think about which quantity stays constant while the car speeds up.';
  if (/hint 2 of 3/.test(sys)) text = 'Use **v = u + at**: u is the starting speed, a the acceleration, t the time.';
  if (/CATEGORY:/.test(sys)) text = 'CATEGORY: unit\nYou used km/h directly. Convert 36 km/h to 10 m/s first.';
  if (/Uzbek/.test(sys) && !/CATEGORY/.test(sys)) text = 'Inersiya — jismning o‘z holatini saqlash xossasi. **F = ma**';
  console.log('MOCK', body.model, JSON.stringify(body.output_config), body.messages.at(-1).content.slice(0, 120).replace(/\n/g, ' | '));
  res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ id: 'msg_x', type: 'message', role: 'assistant', model: body.model, content: [{ type: 'text', text }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } }));
}).listen(port, () => console.log('mock upstream on', port));
