/**
 * Sign in / sign up with Google or Apple.
 *
 * Both providers are OAuth identity providers: the first sign-in creates the account, later ones
 * sign back in, so "sign in" and "sign up" share one flow.
 *
 * What this gives today: a verified-by-provider identity (name, e-mail, picture) and a separate
 * learning profile per account on this device, and (Google only) a place in the live league, whose
 * server verifies the Google ID token itself (lib/leaderboard.mjs). What it does NOT give: cloud
 * sync of progress. In the browser the token is only decoded, never trusted for anything else.
 *
 * Configuration (build-time env vars, see .env.example):
 *   VITE_GOOGLE_CLIENT_ID      Google Identity Services OAuth client ID
 *   VITE_APPLE_CLIENT_ID       Apple "Services ID"
 *   VITE_APPLE_REDIRECT_URI    A redirect URI registered for that Services ID
 */

export type AuthProviderId = 'google' | 'apple' | 'password';

export interface Account {
  provider: AuthProviderId;
  /** Stable id from the provider (the token's `sub`). */
  sub: string;
  name: string;
  email?: string;
  picture?: string;
  signedInAt: string;
  /** v8: the sign-in round this session belongs to (see SESSION_EPOCH). */
  epoch?: number;
}

export const SESSION_KEY = 'phylingo:session';
/**
 * v8: bumping this signs every student out once, so they sign in again (and can add a password).
 * Only the session is removed: each account's progress stays saved on the device under its own key,
 * and server data is untouched, so signing back in restores everything.
 */
export const SESSION_EPOCH = 2;
export const SIGNED_OUT_NOTICE_KEY = 'phylingo:signed-out-notice';

const env = import.meta.env as Record<string, string | undefined>;
export const AUTH_CONFIG = {
  googleClientId: env.VITE_GOOGLE_CLIENT_ID || '',
  appleClientId: env.VITE_APPLE_CLIENT_ID || '',
  appleRedirectUri: env.VITE_APPLE_REDIRECT_URI || '',
};

export type Availability = { available: true } | { available: false; reason: 'not-configured' | 'needs-web-origin' };

/** OAuth providers only work on a registered https (or localhost) origin — never from a file opened on disk. */
export function providerAvailability(p: AuthProviderId): Availability {
  if (typeof location !== 'undefined' && location.protocol === 'file:') return { available: false, reason: 'needs-web-origin' };
  const configured = p === 'google' ? !!AUTH_CONFIG.googleClientId : !!AUTH_CONFIG.appleClientId && !!AUTH_CONFIG.appleRedirectUri;
  return configured ? { available: true } : { available: false, reason: 'not-configured' };
}

export function getSession(): Account | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const a = JSON.parse(raw) as Account;
    const valid = a && typeof a.sub === 'string' && (a.provider === 'google' || a.provider === 'apple' || a.provider === 'password');
    if (valid && a.epoch !== SESSION_EPOCH) {
      localStorage.removeItem(SESSION_KEY);
      localStorage.setItem(SIGNED_OUT_NOTICE_KEY, '1');
      return null;
    }
    return valid ? a : null;
  } catch {
    return null;
  }
}

export const accountId = (a: Pick<Account, 'provider' | 'sub'>) => `${a.provider}:${a.sub}`;

/** Decodes the payload of a JWT. This does not verify the signature — that is a server's job. */
export function decodeJwtPayload(token: string): Record<string, unknown> {
  const part = token.split('.')[1];
  if (!part) throw new Error('Malformed identity token');
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function accountFromGoogleCredential(credential: string): Account {
  const p = decodeJwtPayload(credential);
  if (typeof p.sub !== 'string') throw new Error('Google did not return an account id');
  return {
    provider: 'google',
    sub: p.sub,
    name: String(p.given_name || p.name || 'Learner'),
    email: typeof p.email === 'string' ? p.email : undefined,
    picture: typeof p.picture === 'string' ? p.picture : undefined,
    signedInAt: new Date().toISOString(),
  };
}

export function accountFromAppleResponse(res: { authorization?: { id_token?: string }; user?: { name?: { firstName?: string; lastName?: string }; email?: string } }): Account {
  const token = res.authorization?.id_token;
  if (!token) throw new Error('Apple did not return an identity token');
  const p = decodeJwtPayload(token);
  if (typeof p.sub !== 'string') throw new Error('Apple did not return an account id');
  // Apple only sends the name on the very first authorisation.
  const first = res.user?.name?.firstName;
  return {
    provider: 'apple',
    sub: p.sub,
    name: first || 'Learner',
    email: res.user?.email || (typeof p.email === 'string' ? p.email : undefined),
    signedInAt: new Date().toISOString(),
  };
}

const loaded: Record<string, Promise<void>> = {};
function loadScript(src: string): Promise<void> {
  return (loaded[src] ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      delete loaded[src];
      reject(new Error('Could not reach the sign-in service. Check your connection.'));
    };
    document.head.appendChild(el);
  }));
}

interface GoogleId {
  initialize(o: { client_id: string; callback: (r: { credential: string }) => void; ux_mode?: string; auto_select?: boolean }): void;
  renderButton(el: HTMLElement, o: Record<string, unknown>): void;
  disableAutoSelect(): void;
}
interface AppleAuth {
  init(o: { clientId: string; scope: string; redirectURI: string; usePopup: boolean }): void;
  signIn(): Promise<Parameters<typeof accountFromAppleResponse>[0]>;
  renderButton?(): void;
}
declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
    AppleID?: { auth: AppleAuth };
  }
}

/**
 * Renders Google's own sign-in button into `el` (required by Google's branding rules) and
 * calls back with the account once the student has chosen one.
 */
export async function mountGoogleButton(el: HTMLElement, opts: { text: 'signin_with' | 'signup_with' | 'continue_with'; theme: 'outline' | 'filled_black'; locale: string }, onAccount: (a: Account, credential?: string) => void, onError: (e: Error) => void) {
  try {
    await loadScript('https://accounts.google.com/gsi/client');
    const gid = window.google?.accounts.id;
    if (!gid) throw new Error('Google sign-in failed to load.');
    gid.initialize({
      client_id: AUTH_CONFIG.googleClientId,
      callback: (r) => {
        try {
          // The raw credential goes along so the live league's server can verify it.
          onAccount(accountFromGoogleCredential(r.credential), r.credential);
        } catch (e) {
          onError(e as Error);
        }
      },
    });
    el.innerHTML = '';
    gid.renderButton(el, { type: 'standard', theme: opts.theme, size: 'large', shape: 'pill', text: opts.text, logo_alignment: 'left', width: Math.min(360, el.clientWidth || 320), locale: opts.locale });
  } catch (e) {
    onError(e as Error);
  }
}

/**
 * Renders Apple's own "Sign in with Apple" button into `el` (required by Apple's guidelines) and
 * reports the account through the events Apple's script dispatches after the pop-up closes.
 * Returns a cleanup function.
 */
export async function mountAppleButton(el: HTMLElement, opts: { type: 'sign-in' | 'sign-up' | 'continue'; dark: boolean; locale: string }, onAccount: (a: Account) => void, onError: (e: Error) => void): Promise<() => void> {
  const onSuccess = (e: Event) => {
    try {
      onAccount(accountFromAppleResponse((e as CustomEvent).detail));
    } catch (err) {
      onError(err as Error);
    }
  };
  const onFailure = (e: Event) => {
    const code = (e as CustomEvent).detail?.error;
    if (code !== 'popup_closed_by_user') onError(new Error(`Apple sign-in was not completed${code ? ` (${code})` : ''}.`));
  };
  try {
    const lang = opts.locale === 'uz' ? 'en_US' : 'en_US'; // Apple's button is not localised into Uzbek.
    await loadScript(`https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/${lang}/appleid.auth.js`);
    const apple = window.AppleID?.auth;
    if (!apple) throw new Error('Apple sign-in failed to load.');
    el.id = 'appleid-signin';
    el.dataset.mode = 'center-align';
    el.dataset.type = opts.type;
    el.dataset.color = opts.dark ? 'white' : 'black';
    el.dataset.border = 'false';
    el.dataset.borderRadius = '50';
    el.dataset.height = '44';
    apple.init({ clientId: AUTH_CONFIG.appleClientId, scope: 'name email', redirectURI: AUTH_CONFIG.appleRedirectUri, usePopup: true });
    apple.renderButton?.();
    document.addEventListener('AppleIDSignInOnSuccess', onSuccess);
    document.addEventListener('AppleIDSignInOnFailure', onFailure);
  } catch (e) {
    onError(e as Error);
  }
  return () => {
    document.removeEventListener('AppleIDSignInOnSuccess', onSuccess);
    document.removeEventListener('AppleIDSignInOnFailure', onFailure);
  };
}

export function persistSession(a: Account) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ ...a, epoch: SESSION_EPOCH }));
  localStorage.removeItem(SIGNED_OUT_NOTICE_KEY);
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    window.google?.accounts.id.disableAutoSelect();
  } catch {
    /* ignore */
  }
}

/** v8: how a sign-in method is named on screen. */
export const providerName = (p: AuthProviderId) => (p === 'google' ? 'Google' : p === 'apple' ? 'Apple' : 'PhyLingo account');
