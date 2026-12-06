/**
 * The public support address, from one configuration value (VITE_SUPPORT_EMAIL at build time).
 * It is shown only when it is a complete address; until the owner confirms it, the Help Center
 * offers in-app reports instead. The address grants no privileges: staff roles come only from the
 * server's ADMIN_PLAYER_IDS / MODERATOR_PLAYER_IDS.
 */
const raw = (import.meta.env.VITE_SUPPORT_EMAIL as string | undefined)?.trim() ?? '';
export const SUPPORT_EMAIL: string | null = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(raw) ? raw : null;
