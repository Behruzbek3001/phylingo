import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS module
import { withAllowance } from '../api/index.js';

const req = (ip: string) => new Request('https://x/api/tutor', { method: 'POST', headers: { 'x-forwarded-for': ip } });
const ok = () => Promise.resolve(new Response('{"text":"AI answer"}', { status: 200 }));
const outage = () => Promise.resolve(new Response('{"error":{"code":"unavailable"}}', { status: 503 }));

describe('AI allowance (Photon · Free: 3 a day)', () => {
  it('counts only answers the AI actually gave: outages and failures cost nothing', async () => {
    const now = Date.UTC(2026, 10, 23, 8);
    for (let i = 0; i < 10; i++) expect((await withAllowance(req('10.0.0.1'), {}, now, outage)).status).toBe(503);
    const statuses = [];
    for (let i = 0; i < 4; i++) statuses.push((await withAllowance(req('10.0.0.1'), {}, now, ok)).status);
    expect(statuses).toEqual([200, 200, 200, 429]);
  });
  it('reports what is left', async () => {
    const r = await withAllowance(req('10.0.0.2'), {}, Date.UTC(2026, 10, 23, 8), ok);
    expect(r.headers.get('X-AI-Remaining')).toBe('2');
  });
});
