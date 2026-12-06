/**
 * Serverless entry point for platforms with fetch-style handlers (for example Vercel's
 * `export function POST(request)` or Netlify Functions 2.0's `export default (request) => …`).
 * Set ANTHROPIC_API_KEY and TUTOR_ALLOWED_ORIGINS in the platform's environment settings.
 *
 * Rate limits are per instance here; serverless platforms start many instances, so also set a
 * spending limit with the model provider.
 */
import { createTutorHandler } from '../handler.mjs';

const handle = createTutorHandler(process.env);
const clientId = (request) => (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';

export const GET = (request) => handle(request, { clientId: clientId(request) });
export const POST = GET;
export const OPTIONS = GET;
export default GET;
