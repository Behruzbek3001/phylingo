/** Only a path inside PhyLingo may be a destination after sign-in (never another site). */
export function safeNext(raw: string | null): string | null {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\') || raw.startsWith('/account')) return null;
  return /^\/[A-Za-z0-9\-._~/?=&%#:+]*$/.test(raw) ? raw : null;
}

/** "/account?next=/help/reports" for a sign-in link that comes back to where the student was. */
export const signInPath = (next: string) => `/account?next=${encodeURIComponent(next)}`;
