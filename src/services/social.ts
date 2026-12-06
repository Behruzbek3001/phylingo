/**
 * The app side of the v5 server routes (lib/social.mjs): public profile and @username, avatar
 * upload, friends, invite links, friend streaks and friendly battles. All of it needs a signed-in
 * student and the server's database; `socialAvailable()` says whether both are there.
 */
import { call, checkLive, liveToken } from './liveApi';

export interface PublicProfile {
  uid: string;
  username: string | null;
  displayName: string | null;
  avatar: { id?: string; url?: string } | null;
  /** v8: Founder/Team (from the server) and earned badges. */
  badges?: string[];
}
export interface MyServerProfile extends PublicProfile {
  discoverable: boolean;
  battleInvites: boolean;
  tz: string | null;
  complete: boolean;
  prefs: Record<string, unknown> | null;
}
export type UsernameStatus = 'available' | 'taken' | 'invalid' | 'yours';
export interface FriendStreak {
  days: number;
  meToday: boolean;
  friendToday: boolean;
}
export interface Friend extends PublicProfile {
  streak: FriendStreak;
}
export interface FriendsData {
  friends: Friend[];
  incoming: PublicProfile[];
  outgoing: PublicProfile[];
  nudges: { from: PublicProfile; day: string; at: number }[];
  battleInvites: { room: string; from: PublicProfile; at: number }[];
  today: string;
  nextDayAt: number;
}
export type InviteStatus = 'valid' | 'expired' | 'revoked' | 'self' | 'already-friends' | 'not-found' | 'unavailable' | 'used';

/** Signed in and the server has its database. Never throws. */
export async function socialAvailable(): Promise<'ready' | 'signed-out' | 'unavailable'> {
  if ((await checkLive()) !== 'ready') return 'unavailable';
  return liveToken() ? 'ready' : 'signed-out';
}

export const fetchMyProfile = () => call<{ profile: MyServerProfile }>('GET', 'profile/me').then((r) => r.profile);
export const saveProfile = (p: Partial<{ username: string; displayName: string; avatarId: string; timezone: string; discoverable: boolean; battleInvites: boolean; prefs: unknown; badges: string[] }>) =>
  call<{ profile: MyServerProfile }>('POST', 'profile', p).then((r) => r.profile);
export const checkUsername = (name: string) => call<{ status: UsernameStatus; reason?: string }>('GET', `username/check?name=${encodeURIComponent(name)}`, undefined, !!liveToken());
export const uploadAvatar = (dataUrl: string) => call<{ avatar: { url: string } }>('POST', 'avatar', { image: dataUrl });
export const removeAvatar = () => call<{ profile: MyServerProfile }>('DELETE', 'avatar');

export const fetchFriends = () => call<FriendsData>('GET', 'friends');
export const createInvite = (name?: string) => call<{ token: string; expiresAt: number; name: string }>('POST', 'invite', name ? { name } : {});
export type SentInvite = { token: string; name: string; createdAt: number | null; expiresAt: number; status: 'pending' | 'accepted' | 'completed' | 'expired' | 'revoked'; friend?: PublicProfile; acceptedAt: number | null; uses: number };
export const listInvites = () => call<{ invites: SentInvite[] }>('GET', 'invites');
export const revokeInvite = (token: string) => call<{ revoked: boolean }>('DELETE', 'invite', { token });
export const readInvite = (token: string) => call<{ status: InviteStatus; inviter?: PublicProfile; expiresAt?: number }>('GET', `invite?token=${encodeURIComponent(token)}`, undefined, !!liveToken());
export const acceptInvite = (token: string) => call<{ status: 'friends' | 'already-friends'; friend: PublicProfile }>('POST', 'invite/accept', { token });
export const requestFriend = (username: string) => call<{ status: 'requested' | 'friends' | 'already-friends'; friend: PublicProfile }>('POST', 'friends/request', { username });
export const respondFriend = (uid: string, accept: boolean) => call<{ status: string }>('POST', 'friends/respond', { uid, accept });
export const removeFriend = (uid: string) => call('POST', 'friends/remove', { uid });
export const blockFriend = (uid: string) => call('POST', 'friends/block', { uid });
export const nudgeFriend = (uid: string) => call('POST', 'friends/nudge', { uid });

export const inviteUrl = (token: string) => `${location.origin}/invite/${token}`;
export const battleUrl = (room: string) => `${location.origin}/battle/room/${room}`;

// ───────────────────────── battles ─────────────────────────

export type BattleStatus = 'waiting' | 'lobby' | 'playing' | 'finished' | 'abandoned' | 'expired';
export interface BattlePlayer extends PublicProfile {
  host: boolean;
  ready: boolean;
  connected: boolean;
  answered: number;
  score: number;
}
export interface BattleState {
  id: string;
  status: BattleStatus;
  topic: string;
  level: 'easy' | 'medium' | 'hard';
  me: string;
  players: BattlePlayer[];
  startedAt: number | null;
  endsAt: number | null;
  /** When an unstarted room closes. */
  expiresAt?: number | null;
  secondsPerQuestion: number;
  questions: string[];
  my: ({ answer: number | boolean; correct: boolean | null } | null)[];
  reveal: (number | boolean | null)[];
  leftBy: string | null;
  result: 'won' | 'lost' | 'draw' | null;
  rematch: string | null;
  spectator?: boolean;
}
export const createRoom = (topic: string, level: string) => call<{ room: string }>('POST', 'battle/room', { topic, level });
export const roomState = (room: string) => call<BattleState>('GET', `battle/state?room=${encodeURIComponent(room)}`);
export const joinRoom = (room: string) => call<BattleState>('POST', 'battle/join', { room });
export const configRoom = (room: string, topic: string, level: string) => call<BattleState>('POST', 'battle/config', { room, topic, level });
export const setReady = (room: string, ready = true) => call<BattleState>('POST', 'battle/ready', { room, ready });
export const answerRoom = (room: string, q: number, answer: number | boolean) => call<BattleState>('POST', 'battle/answer', { room, q, answer });
export const inviteToRoom = (room: string, uid: string) => call('POST', 'battle/invite', { room, uid });
export const rematchRoom = (room: string) => call<{ room: string }>('POST', 'battle/rematch', { room });

/** Copies text, or opens the device share sheet when there is one. Returns what happened. */
export async function shareLink(url: string, title: string): Promise<'shared' | 'copied' | 'failed'> {
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ title, url });
      return 'shared';
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return 'failed';
  }
  try {
    await navigator.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'failed';
  }
}

// ───────────────────────── chat (v6) ─────────────────────────

/** v9: a file sent in a conversation (a picture, a voice message, a document). */
export interface ChatFile {
  id: string;
  name: string;
  type: string;
  kind: 'image' | 'audio' | 'file';
  size: number;
  /** Seconds, for voice messages. */
  duration?: number;
  /** Only on a message still being sent: the file as a data URL. */
  local?: string;
}
export interface ChatMessage {
  id: string;
  cid: string;
  from: string;
  text: string;
  at: number;
  file?: ChatFile;
  /** v9: the message this one answers. */
  replyTo?: { id: string; from: string; text: string; kind?: ChatFile['kind']; name?: string };
  /** v9: forwarded from another conversation; `from` is who wrote it first. */
  fwd?: { from: string };
  /** v9: a group notice ("renamed the group"). */
  sys?: { type: 'rename' | 'photo' | 'photo-removed' | 'add' | 'leave'; name?: string; who?: string[] };
}
/** Where a forwarded message comes from. */
export type ForwardSource = { from: 'chat'; with: string; msgId: string } | { from: 'group'; id: string; msgId: string };
/** What a send carries besides its text. */
export interface SendExtra {
  file?: { data: string; name: string; duration?: number };
  replyTo?: string;
  forward?: ForwardSource;
}
export const chatSend = (withUid: string, text: string, clientId: string, extra: SendExtra = {}) =>
  call<{ message: ChatMessage | null; duplicate?: boolean }>('POST', 'chat', { with: withUid, text, clientId, ...extra });
export const fetchChatFile = (id: string) => call<{ file: { id: string; type: string; name: string; size: number; data: string } }>('GET', `chat/file?id=${encodeURIComponent(id)}`).then((r) => r.file);
/** Largest file that can be sent (bytes). */
export const FILE_MAX = 300_000;
export const chatRead = (withUid: string, afterId?: string) =>
  call<{ with: PublicProfile; messages: ChatMessage[] }>('GET', `chat?with=${encodeURIComponent(withUid)}${afterId ? `&afterId=${encodeURIComponent(afterId)}` : ''}`);
export const chatUnread = () => call<{ unread: Record<string, number>; total: number }>('GET', 'chat/unread');
export const newClientId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

// v8: followers and following (one-way)
export type FollowProfile = PublicProfile & { followedBack?: boolean };
export const followUser = (by: { username?: string; uid?: string }) => call<{ following: boolean; profile?: PublicProfile }>('POST', 'follow', by);
export const unfollowUser = (uid: string) => call<{ following: boolean }>('POST', 'unfollow', { uid });
export const listFollows = () => call<{ following: FollowProfile[]; followers: FollowProfile[]; counts: { following: number; followers: number } }>('GET', 'follows');

// ───────── v8 group chats ─────────
export interface GroupSummary {
  id: string;
  name: string;
  owner: string;
  members: PublicProfile[];
  unread?: number;
  /** v9: the group's picture, its invite link token, and (for the owner) requests to join. */
  photo?: string | null;
  link?: string | null;
  requests?: PublicProfile[];
}
export const listGroups = () => call<{ groups: GroupSummary[] }>('GET', 'groups').then((r) => r.groups);
export const createGroup = (name: string, members: string[]) => call<{ group: { id: string } }>('POST', 'groups', { name, members }).then((r) => r.group);
export const groupRead = (id: string, afterId?: string) => call<{ group: GroupSummary; messages: ChatMessage[] }>('GET', `group?id=${encodeURIComponent(id)}${afterId ? `&afterId=${encodeURIComponent(afterId)}` : ''}`);
export const groupSend = (id: string, text: string, clientId: string, extra: SendExtra = {}) => call<{ message: ChatMessage | null }>('POST', 'group/send', { id, text, clientId, ...extra });
export const leaveGroup = (id: string) => call<{ left: boolean }>('POST', 'group/leave', { id });
// v9 group settings
export const renameGroup = (id: string, name: string) => call<{ group: { id: string; name: string } }>('POST', 'group/rename', { id, name });
export const setGroupPhoto = (id: string, image: string | null) => call<{ photo: string | null }>('POST', 'group/photo', { id, image });
export const addGroupMembers = (id: string, members: string[]) => call<{ members: number }>('POST', 'group/add', { id, members });
export const makeGroupLink = (id: string) => call<{ link: string }>('POST', 'group/link', { id });
export const removeGroupLink = (id: string) => call<{ link: null }>('DELETE', 'group/link', { id });
export const groupLinkUrl = (token: string) => `${location.origin}/join/${token}`;
export type GroupPreview = { status: 'invalid' } | { status: 'open' | 'requested' | 'member' | 'full'; group: { id: string; name: string; photo: string | null; size: number; owner: PublicProfile } };
export const previewGroup = (token: string) => call<GroupPreview>('GET', `group/preview?token=${encodeURIComponent(token)}`);
export const requestJoinGroup = (token: string) => call<{ status: 'requested' | 'member'; id: string }>('POST', 'group/join', { token });
export const respondJoinGroup = (id: string, uid: string, accept: boolean) => call<{ status: string }>('POST', 'group/respond', { id, uid, accept });

// ───────── v8 public profiles ─────────
export interface PublicProfileView {
  profile: PublicProfile;
  counts: { following: number; followers: number };
  year: { id: string; xp: number; rank: number | null };
  relation: { me: boolean; friend: boolean; following: boolean; followsYou: boolean };
}
export const fetchPublicProfile = (username: string) => call<PublicProfileView>('GET', `profile/public?u=${encodeURIComponent(username)}`);
