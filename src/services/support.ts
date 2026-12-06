/**
 * The app side of lib/support.mjs: reports and suggestions from students (each gets a reference
 * such as R-1A2B3C4D and a status the student can follow), the Help Center's editable articles,
 * and the staff dashboard. Every staff call is checked again on the server.
 */
import { call } from './liveApi';

export type ReportType = 'physics' | 'broken' | 'translation' | 'narration' | 'tutor' | 'question' | 'user' | 'message';
export type SuggestionCategory = 'lessons' | 'avatars' | 'labs' | 'accessibility' | 'other';
export type TicketStatus = 'new' | 'triaged' | 'in-progress' | 'resolved' | 'declined';
export interface ReportItem {
  kind: string;
  id: string;
  label?: string;
  text?: string;
  /** For a chat message: the other student in the conversation. */
  with?: string;
}
export interface StudentTicket {
  ref: string;
  kind: 'report' | 'suggestion';
  type?: ReportType;
  category?: SuggestionCategory;
  title: string;
  status: TicketStatus;
  createdAt: number;
  updates: { at: number; text: string; status?: TicketStatus }[];
}
export interface StaffTicket extends StudentTicket {
  uid: string;
  details: string;
  urgency: number;
  assignee: string | null;
  /** v7: the assignee's readable name ("Dilnoza (@dilnoza_staff)"). */
  assigneeName?: string | null;
  item?: ReportItem & { from?: string; at?: number };
  notes: { at: number; by: string; byName?: string; text: string }[];
  lang: 'en' | 'uz';
}

export const sendReport = (r: { type: ReportType; title?: string; details: string; item?: ReportItem; lang: string }) => call<{ ticket: StudentTicket }>('POST', 'support/report', r).then((x) => x.ticket);
export const sendSuggestion = (s: { category: SuggestionCategory; title: string; details: string; lang: string }) => call<{ ticket: StudentTicket }>('POST', 'support/suggestion', s).then((x) => x.ticket);
export const myTickets = () => call<{ tickets: StudentTicket[] }>('GET', 'support/mine').then((x) => x.tickets);
export const helpOverrides = () => call<{ articles: unknown }>('GET', 'support/help', undefined, false).then((x) => x.articles);

// ── staff ──
export type Role = 'admin' | 'moderator' | null;
export const adminMe = () => call<{ role: Role; uid: string }>('GET', 'admin/me');
export interface Overview {
  from: number;
  to: number;
  students: number;
  newStudents: number;
  dailyLessonsCompleted: number;
  reports: number;
  suggestions: number;
  byStatus: Record<string, number>;
  byKind?: { report: Record<string, number>; suggestion: Record<string, number> };
  generatedAt?: number;
}
export interface BillingCheck {
  provider?: 'payme' | 'stripe' | 'other' | null;
  payme?: { configured: boolean; mode: 'test' | 'live'; vars: { name: string; status: string }[]; prices: Record<string, { monthly?: string }> | null; endpoint: string };
  configured: boolean;
  mode: 'test' | 'live' | null;
  vars: { name: string; status: string }[];
  stripe: null | { key: string; prices: { plan: string; status: string; amount?: number; currency?: string }[]; checkout?: string };
}
/** v9: which payment settings are set and valid (administrators only; never shows values). */
export const adminBilling = () => call<BillingCheck>('GET', 'admin/billing');
export interface AdminUser {
  uid: string;
  username: string | null;
  displayName: string | null;
  joinedAt: number;
  lastSeen: number | null;
  blocked: boolean;
  block: { reason: string; by: string; at: number } | null;
  role: 'admin' | 'moderator' | null;
}
/** v9: students with an account (staff), newest first; q searches names; filter 'blocked' | 'active'. */
export const adminUsers = (opts: { q?: string; page?: number; filter?: string } = {}) =>
  call<{ users: AdminUser[]; total: number; page: number; size: number; blockedCount: number; activeLast15min: number }>(
    'GET',
    `admin/users?page=${opts.page ?? 0}${opts.q ? `&q=${encodeURIComponent(opts.q)}` : ''}${opts.filter ? `&filter=${opts.filter}` : ''}`,
  );
/** v9: block or unblock a student (administrators; a reason is required to block). */
export const adminBlockUser = (uid: string, block: boolean, reason: string) => call<{ uid: string; blocked: boolean }>('POST', 'admin/user/block', { uid, block, reason });
export const adminOverview = (from?: number, to?: number) => call<Overview>('GET', `admin/overview${from ? `?from=${from}&to=${to ?? Date.now()}` : ''}`);
export const adminTickets = (kind: 'report' | 'suggestion') => call<{ tickets: StaffTicket[] }>('GET', `admin/tickets?kind=${kind}`).then((x) => x.tickets);
export const adminTicket = (ref: string) => call<{ ticket: StaffTicket }>('GET', `admin/ticket?ref=${encodeURIComponent(ref)}`).then((x) => x.ticket);
/** assign: {to: 'me' | null}; note/reply: {text}; status: {status, reason} (the reason goes to the audit log). */
export const adminTicketAction = (ref: string, action: 'assign' | 'note' | 'status' | 'reply', fields: Record<string, unknown>) =>
  call<{ ticket: StaffTicket }>('POST', 'admin/ticket', { ref, action, ...fields }).then((x) => x.ticket);
export const adminSaveHelp = (articles: unknown, reason: string) => call('POST', 'admin/help', { articles, reason });
/** Roles granted in the dashboard. Roles set in the server configuration (ADMIN_PLAYER_IDS) are not listed and cannot be removed here. */
export const adminRoles = () => call<{ roles: Record<string, 'admin' | 'moderator'> }>('GET', 'admin/roles').then((x) => x.roles);
export const adminSetRole = (uid: string, role: 'admin' | 'moderator' | 'none', reason: string) => call('POST', 'admin/roles', { uid, role, reason });
export const adminAudit = () => call<{ entries: { at: number; actor: string; action: string; target?: string; reason?: string }[] }>('GET', 'admin/audit');
export interface Diagnostics {
  uid: string;
  events: { at: number; type: string; [k: string]: unknown }[];
  friendStreakDays: string[];
  friends: number;
  note: string;
  ticket?: string | null;
  from?: number | null;
  to?: number | null;
  totalEvents?: number;
}
export interface DiagQuery {
  uid: string;
  reason: string;
  ticket?: string;
  from?: number;
  to?: number;
}
export const adminDiagnostics = (q: DiagQuery) =>
  call<Diagnostics>(
    'GET',
    `admin/diagnostics?uid=${encodeURIComponent(q.uid)}&reason=${encodeURIComponent(q.reason)}${q.ticket ? `&ticket=${encodeURIComponent(q.ticket)}` : ''}${q.from ? `&from=${q.from}` : ''}${q.to ? `&to=${q.to}` : ''}`,
  );
