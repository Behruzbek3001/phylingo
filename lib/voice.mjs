/**
 * Piko's voice through ElevenLabs, on the server only: the API key never reaches the browser.
 *
 *   GET /api/voice/health                     which languages have a voice ready
 *   GET /api/voice?lang=en&v=<version>&text=… one line of authored PhyLingo text as MP3
 *
 * Configuration (Vercel environment variables; nothing is generated until they are set):
 *   ELEVENLABS_API_KEY                the key (mark it Sensitive)
 *   ELEVENLABS_VOICE_ID_EN / _UZ      a voice per language (designed from the brief in docs)
 *   ELEVENLABS_ENABLED_LANGS          e.g. "en" — a language is used only after its pronunciation
 *                                     pilot passed (numbers, units, formulas, native sentences)
 *   ELEVENLABS_MODEL                  optional, default eleven_multilingual_v2
 *   ELEVENLABS_DAILY_CHAR_LIMIT       optional spending guard, default 20 000 new characters a day
 *
 * Only authored lesson text is accepted (the app never sends names or a student's answers). Each
 * line is generated once: the response is cached by the CDN for a year (the URL holds language,
 * voice and content version), and in Redis when a database is connected. If anything is missing
 * — key, voice, quota — the route says so and the app keeps everything as text.
 */
import { createHash } from 'node:crypto';

const MAX_CHARS = 600;
const sha = (s) => createHash('sha256').update(s).digest('hex');
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export function voiceConfig(env) {
  const langs = String(env.ELEVENLABS_ENABLED_LANGS || '')
    .split(',')
    .map((s) => s.trim())
    .filter((l) => l === 'en' || l === 'uz');
  const voices = { en: env.ELEVENLABS_VOICE_ID_EN || '', uz: env.ELEVENLABS_VOICE_ID_UZ || '' };
  const ready = env.ELEVENLABS_API_KEY ? langs.filter((l) => /^[A-Za-z0-9]{10,40}$/.test(voices[l])) : [];
  return { ready, voices, model: env.ELEVENLABS_MODEL || 'eleven_multilingual_v2', dailyChars: Number(env.ELEVENLABS_DAILY_CHAR_LIMIT) || 20_000 };
}

/** Text the voice may read: printable, short, and free of anything that looks like contact details. */
export function speakableText(text) {
  if (typeof text !== 'string') return null;
  const t = text.normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!t || t.length > MAX_CHARS) return null;
  if (/[\u0000-\u001f<>]/.test(t)) return null;
  if (/@|https?:|www\./i.test(t)) return null;
  return t;
}

/**
 * @param {{ env: Record<string,string>, redis: any, fetch: typeof fetch, now: number, ip: string }} ctx
 */
export async function handleVoiceRoute(route, request, url, ctx) {
  if (route !== 'voice' && route !== 'voice/health') return null;
  const cfg = voiceConfig(ctx.env);
  if (route === 'voice/health') return json(200, { languages: cfg.ready });
  if (request.method !== 'GET') return json(405, { error: { code: 'method', message: 'Use GET.' } });
  const lang = url.searchParams.get('lang');
  if (!cfg.ready.includes(lang)) return json(503, { error: { code: 'voice-off', message: 'Piko’s voice is not available for this language yet.' } });
  const text = speakableText(url.searchParams.get('text'));
  if (!text) return json(400, { error: { code: 'bad-text', message: 'This text cannot be read aloud.' } });
  const voice = cfg.voices[lang];
  // v8b: new settings (no style, steadier voice) — a new cache, so earlier clips with stray syllables are never replayed.
  const key = `voice:v8b:${sha(`${lang}|${voice}|${cfg.model}|${text}`)}`;
  const audio = (buf) =>
    new Response(buf, {
      status: 200,
      headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable', 'X-Content-Type-Options': 'nosniff' },
    });

  if (ctx.redis) {
    try {
      const [hit] = await ctx.redis.pipeline([['GET', key]]);
      if (hit) return audio(Buffer.from(hit, 'base64'));
    } catch {
      /* no cache: generate */
    }
  }

  // Spending guard: new characters per day, across everyone.
  const day = new Date(ctx.now).toISOString().slice(0, 10);
  if (ctx.redis) {
    try {
      const [used] = await ctx.redis.pipeline([['INCRBY', `voice:chars:${day}`, String(text.length)], ['EXPIRE', `voice:chars:${day}`, '172800']]);
      if (Number(used) > cfg.dailyChars) return json(429, { error: { code: 'voice-quota', message: 'Piko’s voice has reached today’s limit. The text is all still here.' } });
    } catch {
      /* without a database the CDN cache is the only protection */
    }
  }

  let res;
  try {
    res = await ctx.fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: { 'xi-api-key': ctx.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      // Style exaggeration above 0 makes multilingual models invent sounds before short lines
      // ("istebers…"); a steadier, style-free voice reads exactly the text. The 2.5 models also take the language.
      body: JSON.stringify({ text, model_id: cfg.model, ...(/v2_5|flash|turbo|v3/.test(cfg.model) ? { language_code: lang } : {}), voice_settings: { stability: 0.7, similarity_boost: 0.75, style: 0, use_speaker_boost: true } }),
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    return json(502, { error: { code: 'voice-unreachable', message: 'Piko’s voice could not be reached.' } });
  }
  if (!res.ok) return json(res.status === 429 || res.status === 401 ? 503 : 502, { error: { code: 'voice-failed', message: 'Piko’s voice is not available right now.' } });
  const buf = Buffer.from(await res.arrayBuffer());
  if (ctx.redis && buf.length < 600_000) {
    try {
      await ctx.redis.pipeline([['SET', key, buf.toString('base64')], ['EXPIRE', key, String(400 * 86_400)]]);
    } catch {
      /* cache is optional */
    }
  }
  return audio(buf);
}
