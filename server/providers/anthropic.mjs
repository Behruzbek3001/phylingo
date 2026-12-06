/**
 * Anthropic (Claude) provider for the PhyLingo tutor.
 *
 * The API key is read by the SDK from the server environment (ANTHROPIC_API_KEY, or
 * ANTHROPIC_AUTH_TOKEN). It never leaves this process and is never sent to the browser.
 */
import Anthropic from '@anthropic-ai/sdk';

export const DEFAULT_MODEL = 'claude-opus-5-5';

/** Errors the handler turns into HTTP responses. `code` is what the browser sees. */
export class ProviderError extends Error {
  constructor(code, status, message, retryAfter) {
    super(message);
    this.code = code;
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

/**
 * @param {Record<string, string | undefined>} env
 * @param {{ client?: Anthropic }} [deps] a client can be injected for tests
 */
export function createAnthropicProvider(env, deps = {}) {
  const model = env.TUTOR_MODEL || DEFAULT_MODEL;
  const effort = env.TUTOR_EFFORT || 'medium';
  const maxTokens = Number(env.TUTOR_MAX_TOKENS) || 16000;
  const timeout = Number(env.TUTOR_TIMEOUT_MS) || 90_000;
  // Server-side refusal fallbacks: if the main model declines, the API retries on a fallback model
  // inside the same call. Set TUTOR_FALLBACKS=off to disable.
  const fallbacks = (env.TUTOR_FALLBACKS || 'default') !== 'off';
  const configured = Boolean(deps.client || env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN);

  let client = deps.client;
  const getClient = () =>
    (client ??= new Anthropic({
      timeout,
      maxRetries: 1,
      ...(env.ANTHROPIC_API_KEY ? { apiKey: env.ANTHROPIC_API_KEY } : {}),
      ...(env.ANTHROPIC_AUTH_TOKEN ? { authToken: env.ANTHROPIC_AUTH_TOKEN } : {}),
      // TUTOR_BASE_URL wins over a machine-wide ANTHROPIC_BASE_URL (an env file never overrides a
      // variable that is already set), so the mock-model test always reaches the mock.
      ...(env.TUTOR_BASE_URL || env.ANTHROPIC_BASE_URL ? { baseURL: env.TUTOR_BASE_URL || env.ANTHROPIC_BASE_URL } : {}),
    }));

  return {
    name: 'anthropic',
    model,
    configured,
    /**
     * @param {{ system: string, messages: Anthropic.Beta.BetaMessageParam[] }} req
     * @returns {Promise<{ text: string, truncated: boolean, model: string }>}
     */
    async complete({ system, messages }) {
      if (!configured) throw new ProviderError('not-configured', 503, 'The tutor has no API key configured on the server.');
      let response;
      try {
        response = await getClient().beta.messages.create({
          model,
          max_tokens: maxTokens,
          system,
          messages,
          output_config: { effort },
          ...(fallbacks ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } : {}),
        });
      } catch (err) {
        throw mapError(err);
      }
      if (response.stop_reason === 'refusal') {
        throw new ProviderError('refused', 422, 'The model declined to answer this request.');
      }
      const text = response.content
        .filter((b) => b.type === 'text')
        .map((b) => b.text)
        .join('')
        .trim();
      if (!text) throw new ProviderError('empty', 502, 'The model returned no text.');
      return { text, truncated: response.stop_reason === 'max_tokens', model: response.model };
    },
  };
}

/** Most specific first; details stay in the server log, the browser gets a stable code. */
function mapError(err) {
  if (err instanceof Anthropic.RateLimitError) {
    const ra = Number(err.headers?.get?.('retry-after'));
    return new ProviderError('rate-limited', 429, 'The tutor is busy. Try again shortly.', Number.isFinite(ra) ? ra : 20);
  }
  if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
    console.error('[tutor] provider rejected the server credentials:', err.message);
    return new ProviderError('upstream-auth', 502, 'The tutor server is not set up correctly.');
  }
  if (err instanceof Anthropic.BadRequestError || err instanceof Anthropic.NotFoundError) {
    console.error('[tutor] provider rejected the request:', err.message);
    return new ProviderError('upstream-rejected', 502, 'The tutor could not process this request.');
  }
  if (err instanceof Anthropic.APIConnectionTimeoutError) {
    return new ProviderError('timeout', 504, 'The tutor took too long to answer.');
  }
  if (err instanceof Anthropic.APIConnectionError) {
    console.error('[tutor] cannot reach the provider:', err.message);
    return new ProviderError('upstream-unreachable', 502, 'The tutor cannot reach the AI service.');
  }
  if (err instanceof Anthropic.APIError) {
    console.error('[tutor] provider error', err.status, err.message);
    return new ProviderError('upstream-error', 502, 'The AI service had a problem. Try again.');
  }
  console.error('[tutor] unexpected error', err);
  return new ProviderError('server-error', 500, 'Unexpected tutor server error.');
}
