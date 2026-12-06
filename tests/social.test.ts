import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS modules shared with the Vercel function
import { handle, signSession, playerId } from '../lib/leaderboard.mjs';
// @ts-expect-error plain JS module
import { pairStreak, usernameProblem, imageType, pickBattleQuestions, userDay, nextUserMidnight, sharedDay, SOCIAL } from '../lib/social.mjs';
// @ts-expect-error plain JS helper
import { fakeRedis } from '../scripts/fake-redis.mjs';
import BANK from '../lib/battle-bank.json';

const NOW = Date.parse('2026-11-19T07:00:00Z'); // Thursday 12:00 in Tashkent
type Body = Record<string, any>;

function server(env: Record<string, string> = {}) {
  const redis = fakeRedis('social-token');
  const clock = { t: NOW };
  const secret = require('node:crypto').createHash('sha256').update(`phylingo-session:${redis.token}`).digest('hex');
  const tokens: Record<string, string> = {};
  const as = (name: string) => (tokens[name] ??= signSession(secret, playerId(name), NOW));
  const call = async (who: string | null, method: string, route: string, body?: unknown) => {
    const url = `https://phylingo.test/api?route=${route}`;
    const res = await handle(
      new Request(url, { method, headers: { 'Content-Type': 'application/json', ...(who ? { Authorization: `Bearer ${as(who)}` } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) }),
      { DAILY_LESSON_LIMITS: 'on', ...env },
      { redis, now: () => clock.t },
    );
    const type = res.headers.get('content-type') || '';
    return { status: res.status, body: (type.includes('json') ? await res.json() : null) as Body, res };
  };
  const uid = (name: string) => playerId(name);
  return { redis, clock, call, uid };
}

describe('usernames', () => {
  it('validates names', () => {
    expect(usernameProblem('ab')).toBe('too-short');
    expect(usernameProblem('1abc')).toBe('start-letter');
    expect(usernameProblem('ali bek')).toBe('characters');
    expect(usernameProblem('ali..bek')).toBe('dots');
    expect(usernameProblem('Piko')).toBe('reserved');
    expect(usernameProblem('Ali_Bek.2')).toBeNull();
  });

  it('checks availability case-insensitively and lets only one of two students claim a name', async () => {
    const s = server();
    expect((await s.call(null, 'GET', 'username/check&name=Newton')).body.status).toBe('available');
    // Two students ask for the same name at the same moment.
    const [a, b] = await Promise.all([s.call('alice', 'POST', 'profile', { username: 'Newton' }), s.call('bob', 'POST', 'profile', { username: 'newton' })]);
    expect([a.status, b.status].sort()).toEqual([200, 409]);
    const winner = a.status === 200 ? 'alice' : 'bob';
    expect((await s.call(winner, 'GET', 'username/check&name=NEWTON')).body.status).toBe('yours');
    expect((await s.call(null, 'GET', 'username/check&name=NEWTON')).body.status).toBe('taken');
    expect((await s.call(null, 'GET', 'username/check&name=x')).body).toEqual({ status: 'invalid', reason: 'too-short' });
  });

  it('frees the old name when a student renames', async () => {
    const s = server();
    await s.call('alice', 'POST', 'profile', { username: 'Faraday' });
    await s.call('alice', 'POST', 'profile', { username: 'Maxwell' });
    expect((await s.call(null, 'GET', 'username/check&name=faraday')).body.status).toBe('available');
    expect((await s.call('bob', 'POST', 'profile', { username: 'faraday' })).status).toBe(200);
  });

  it('keeps display name, avatar and preferences and reports a complete profile', async () => {
    const s = server();
    const r = await s.call('alice', 'POST', 'profile', { username: 'Curie', displayName: '  Maria  <b>S.</b> ', avatarId: 'space-astronaut', prefs: { language: 'uz' } });
    expect(r.body.profile).toMatchObject({ username: 'Curie', displayName: 'Maria bS./b', avatar: { id: 'space-astronaut' }, complete: true, prefs: { language: 'uz' } });
    expect((await s.call('alice', 'POST', 'profile', { avatarId: '../../etc' })).status).toBe(400);
  });
});

describe('avatars', () => {
  const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(100)]);
  it('recognises pictures by their bytes, not by the name the browser sends', () => {
    expect(imageType(png)).toBe('image/png');
    expect(imageType(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>'))).toBeNull();
  });
  it('accepts a PNG, refuses SVG and oversized files, serves and removes the picture', async () => {
    const s = server();
    const up = await s.call('alice', 'POST', 'avatar', { image: `data:image/png;base64,${png.toString('base64')}` });
    expect(up.status).toBe(200);
    const svg = await s.call('alice', 'POST', 'avatar', { image: `data:image/png;base64,${Buffer.from('<svg onload=alert(1)>').toString('base64')}` });
    expect(svg.status).toBe(415);
    const big = await s.call('alice', 'POST', 'avatar', { image: `data:image/png;base64,${Buffer.concat([png, Buffer.alloc(SOCIAL.avatarMaxBytes)]).toString('base64')}` });
    expect(big.status).toBe(413);
    const got = await s.call(null, 'GET', `avatar&u=${s.uid('alice')}`);
    expect(got.res.headers.get('content-type')).toBe('image/png');
    expect(got.res.headers.get('x-content-type-options')).toBe('nosniff');
    const del = await s.call('alice', 'DELETE', 'avatar');
    expect(del.body.profile.avatar).toEqual({ id: 'fx-orbital-navigator-piko' });
  });
});

describe('daily lesson limits', () => {
  it('uses the student time zone for the learning day', () => {
    const t = Date.parse('2026-11-19T20:30:00Z');
    expect(userDay(t, 'Asia/Tashkent')).toBe('2026-11-20');
    expect(userDay(t, 'America/New_York')).toBe('2026-11-19');
    expect(new Date(nextUserMidnight(t, 'Asia/Tashkent')).toISOString()).toBe('2026-11-20T19:00:00.000Z');
  });

  it('one curriculum lesson per learning day on every plan; refresh and a second device get the same lesson', async () => {
    const s = server();
    const paid = (who: string, plan: string) => s.redis.pipeline([['SET', `ent:${s.uid(who)}`, JSON.stringify({ plan, status: 'active', periodEnd: NOW + 30 * 86_400_000 })]]);
    await paid('bob', 'pro');
    for (const who of ['alice', 'bob']) {
      const start = (id: string) => s.call(who, 'POST', 'daily/start', { lessonId: id, timezone: 'Asia/Tashkent' });
      expect((await start('s-moments')).body).toMatchObject({ ok: true, reserved: 's-moments' });
      expect((await start('s-moments')).body.ok).toBe(true);
      const other = await start('m-velocity');
      expect(other.status).toBe(429);
      expect(other.body.error).toMatchObject({ code: 'daily-lesson-reserved', reserved: 's-moments', done: false, nextDayAt: Date.parse('2026-11-19T19:00:00Z') });
    }
  });

  it('two tabs racing for different lessons: exactly one wins', async () => {
    const s = server();
    const r = await Promise.all(['a1', 'a2', 'a3'].map((id) => s.call('alice', 'POST', 'daily/start', { lessonId: id, timezone: 'UTC' })));
    expect(r.filter((x) => x.status === 200).length).toBe(1);
  });

  it('a time-zone edit cannot open an extra day; the next learning day opens exactly one new slot', async () => {
    const s = server();
    await s.call('alice', 'POST', 'daily/start', { lessonId: 'l1', timezone: 'Asia/Tashkent' });
    // Jumping to a zone where it is already tomorrow does not help.
    expect((await s.call('alice', 'POST', 'daily/start', { lessonId: 'l2', timezone: 'Pacific/Kiritimati' })).status).toBe(429);
    s.clock.t = Date.parse('2026-11-19T19:00:01Z');
    expect((await s.call('alice', 'POST', 'daily/start', { lessonId: 'l2', timezone: 'Asia/Tashkent' })).body.ok).toBe(true);
    expect((await s.call('alice', 'POST', 'daily/start', { lessonId: 'l3', timezone: 'Asia/Tashkent' })).status).toBe(429);
  });

  it('completion: counted once, a retry returns the original result, review never counts', async () => {
    const s = server();
    await s.call('alice', 'POST', 'daily/start', { lessonId: 'l1', timezone: 'UTC' });
    const a = await s.call('alice', 'POST', 'daily/complete', { lessonId: 'l1', timezone: 'UTC' });
    expect(a.body).toMatchObject({ counted: true, lessonId: 'l1', day: '2026-11-19' });
    s.clock.t += 5000;
    const b = await s.call('alice', 'POST', 'daily/complete', { lessonId: 'l1', timezone: 'UTC' });
    expect(b.body).toMatchObject({ counted: true, at: a.body.at, repeated: true });
    // Reviewing the finished lesson opens freely and never counts.
    expect((await s.call('alice', 'POST', 'daily/start', { lessonId: 'l1', timezone: 'UTC' })).body).toMatchObject({ ok: true, review: true });
    // Another lesson finished in a second tab (started earlier) does not count today.
    expect((await s.call('alice', 'POST', 'daily/complete', { lessonId: 'l9', timezone: 'UTC' })).body).toMatchObject({ counted: false, reason: 'another-lesson-today' });
  });

  it('a lesson started yesterday and finished today is today’s lesson', async () => {
    const s = server();
    await s.call('alice', 'POST', 'daily/start', { lessonId: 'l1', timezone: 'UTC' });
    s.clock.t += 86_400_000;
    expect((await s.call('alice', 'POST', 'daily/complete', { lessonId: 'l1', timezone: 'UTC' })).body).toMatchObject({ counted: true, day: '2026-11-20' });
    expect((await s.call('alice', 'POST', 'daily/start', { lessonId: 'l2', timezone: 'UTC' })).status).toBe(429);
  });

});

describe('friends', () => {
  const setup = async () => {
    const s = server();
    await s.call('alice', 'POST', 'profile', { username: 'Alice', avatarId: 'piko-happy' });
    await s.call('bob', 'POST', 'profile', { username: 'Bob', avatarId: 'animal-owl' });
    return s;
  };

  it('a shared link shows the inviter and needs an explicit accept; repeats, self-invites, revoked and expired links are handled', async () => {
    const s = await setup();
    const { token } = (await s.call('alice', 'POST', 'invite')).body;
    const seen = await s.call(null, 'GET', `invite&token=${token}`);
    expect(seen.body).toMatchObject({ status: 'valid', inviter: { username: 'Alice' } });
    expect(JSON.stringify(seen.body)).not.toMatch(/@|email/i);
    expect((await s.call('alice', 'GET', `invite&token=${token}`)).body.status).toBe('self');
    expect((await s.call('alice', 'POST', 'invite/accept', { token })).status).toBe(410);
    expect((await s.call('bob', 'POST', 'invite/accept', { token })).body.status).toBe('friends');
    // A second tap.
    expect((await s.call('bob', 'POST', 'invite/accept', { token })).body.status).toBe('already-friends');
    const list = (await s.call('alice', 'GET', 'friends')).body;
    expect(list.friends.map((f: Body) => f.username)).toEqual(['Bob']);

    const second = (await s.call('alice', 'POST', 'invite')).body.token;
    await s.call('alice', 'DELETE', 'invite', { token: second });
    expect((await s.call('carol', 'GET', `invite&token=${second}`)).body.status).toBe('revoked');
    const third = (await s.call('alice', 'POST', 'invite')).body.token;
    s.clock.t = NOW + 8 * 86_400_000;
    expect((await s.call('carol', 'GET', `invite&token=${third}`)).body.status).toBe('expired');
    expect((await s.call('carol', 'POST', 'invite/accept', { token: third })).status).toBe(410);
  });

  it('v7: a named invite ("Invite Bob") works once and the inviter sees pending, accepted, completed and expired', async () => {
    const s = await setup();
    await s.call('carol', 'POST', 'profile', { username: 'Carol', avatarId: 'piko-happy' });
    const named = (await s.call('alice', 'POST', 'invite', { name: '  Bob <script>  ' })).body;
    expect(named.name).toBe('Bob script');
    expect(named.expiresAt).toBe(NOW + 7 * 86_400_000);
    let inv = (await s.call('alice', 'GET', 'invites')).body.invites;
    expect(inv[0]).toMatchObject({ name: 'Bob script', status: 'pending', expiresAt: NOW + 7 * 86_400_000 });
    expect((await s.call('bob', 'POST', 'invite/accept', { token: named.token })).body.status).toBe('friends');
    inv = (await s.call('alice', 'GET', 'invites')).body.invites;
    expect(inv[0]).toMatchObject({ status: 'accepted', friend: { username: 'Bob' } });
    // Personal: nobody else can use it.
    expect((await s.call('carol', 'GET', `invite&token=${named.token}`)).body.status).toBe('used');
    expect((await s.call('carol', 'POST', 'invite/accept', { token: named.token })).status).toBe(410);
    // The friend finishes a daily lesson: completed.
    await s.call('bob', 'POST', 'daily/complete', { lessonId: 'f-intro' });
    expect((await s.call('alice', 'GET', 'invites')).body.invites[0].status).toBe('completed');
    // Another one runs out.
    await s.call('alice', 'POST', 'invite', { name: 'Dilnoza' });
    s.clock.t = NOW + 8 * 86_400_000;
    inv = (await s.call('alice', 'GET', 'invites')).body.invites;
    expect(inv.map((x: Body) => `${x.name}:${x.status}`)).toEqual(['Dilnoza:expired', 'Bob script:completed']);
    // Only the inviter sees their invitations.
    expect((await s.call('bob', 'GET', 'invites')).body.invites).toEqual([]);
  });

  it('v8: follow by username (one way), lists with counts, follow back, unfollow', async () => {
    const s = await setup();
    expect((await s.call('alice', 'POST', 'follow', { username: '@Bob' })).body).toMatchObject({ following: true, profile: { username: 'Bob' } });
    expect((await s.call('alice', 'POST', 'follow', { username: 'alice' })).status).toBe(400);
    let bob = (await s.call('bob', 'GET', 'follows')).body;
    expect(bob.counts).toEqual({ following: 0, followers: 1 });
    expect(bob.followers[0]).toMatchObject({ username: 'Alice', followedBack: false });
    await s.call('bob', 'POST', 'follow', { uid: s.uid('alice') });
    bob = (await s.call('bob', 'GET', 'follows')).body;
    expect(bob.followers[0].followedBack).toBe(true);
    await s.call('alice', 'POST', 'unfollow', { uid: s.uid('bob') });
    expect((await s.call('bob', 'GET', 'follows')).body.counts).toEqual({ following: 1, followers: 0 });
  });

  it('v8 public profiles: anyone signed in can view a discoverable student; hidden ones only by friends; blocked never', async () => {
    const s = await setup();
    await s.call('bob', 'POST', 'follow', { uid: s.uid('alice') });
    const v = await s.call('bob', 'GET', 'profile/public&u=alice');
    expect(v.status).toBe(200);
    expect(v.body.profile.username).toBe('Alice');
    expect(v.body.counts.followers).toBe(1);
    expect(v.body.relation).toMatchObject({ me: false, following: true, friend: false });
    expect((await s.call('bob', 'GET', 'profile/public&u=nobody')).status).toBe(404);
    await s.call('carol', 'POST', 'profile', { username: 'Carol', avatarId: 'piko-happy', discoverable: false });
    expect((await s.call('bob', 'GET', 'profile/public&u=carol')).status).toBe(404);
    await s.call('alice', 'POST', 'friends/block', { uid: s.uid('bob') });
    expect((await s.call('bob', 'GET', 'profile/public&u=alice')).status).toBe(404);
  });

  it('v8 group chat: 3+ friends chat together; outsiders cannot read; members can leave', async () => {
    const s = await setup();
    await s.call('carol', 'POST', 'profile', { username: 'Carol', avatarId: 'piko-happy' });
    await s.call('dave', 'POST', 'profile', { username: 'Dave', avatarId: 'piko-happy' });
    for (const who of ['bob', 'carol']) {
      await s.call(who, 'POST', 'friends/request', { username: 'alice' });
      await s.call('alice', 'POST', 'friends/request', { username: who });
    }
    expect((await s.call('alice', 'POST', 'groups', { name: 'Physics squad', members: [s.uid('bob')] })).status).toBe(400);
    expect((await s.call('alice', 'POST', 'groups', { name: 'Physics squad', members: [s.uid('bob'), s.uid('dave')] })).status).toBe(403);
    const made = await s.call('alice', 'POST', 'groups', { name: 'Physics squad', members: [s.uid('bob'), s.uid('carol')] });
    expect(made.status).toBe(200);
    const id = made.body.group.id;
    await s.call('alice', 'POST', 'group/send', { id, text: 'Hi both!', clientId: 'aaaaaaaa1' });
    await s.call('bob', 'POST', 'group/send', { id, text: 'Hello!', clientId: 'bbbbbbbb1' });
    const carolList = await s.call('carol', 'GET', 'groups');
    expect(carolList.body.groups[0].unread).toBe(2);
    const read = await s.call('carol', 'GET', `group&id=${id}`);
    expect(read.body.messages.map((m: Body) => m.text)).toEqual(['Hi both!', 'Hello!']);
    expect(read.body.group.members).toHaveLength(3);
    expect((await s.call('carol', 'GET', 'groups')).body.groups[0].unread).toBe(0);
    expect((await s.call('dave', 'GET', `group&id=${id}`)).status).toBe(403);
    expect((await s.call('dave', 'POST', 'group/send', { id, text: 'let me in', clientId: 'dddddddd1' })).status).toBe(403);
    await s.call('bob', 'POST', 'group/leave', { id });
    expect((await s.call('bob', 'GET', `group&id=${id}`)).status).toBe(403);
    expect((await s.call('alice', 'GET', `group&id=${id}`)).body.group.members).toHaveLength(2);
  });

  it('username requests respect discoverability and blocking', async () => {
    const s = await setup();
    expect((await s.call('bob', 'POST', 'friends/request', { username: '@alice' })).body.status).toBe('requested');
    expect((await s.call('alice', 'GET', 'friends')).body.incoming.map((p: Body) => p.username)).toEqual(['Bob']);
    // Alice asking Bob back makes them friends at once.
    expect((await s.call('alice', 'POST', 'friends/request', { username: 'bob' })).body.status).toBe('friends');
    await s.call('alice', 'POST', 'friends/block', { uid: s.uid('bob') });
    expect((await s.call('alice', 'GET', 'friends')).body.friends).toEqual([]);
    expect((await s.call('bob', 'POST', 'friends/request', { username: 'alice' })).status).toBe(404);
    await s.call('carol', 'POST', 'profile', { username: 'Carol', avatarId: 'piko-happy', discoverable: false });
    expect((await s.call('bob', 'POST', 'friends/request', { username: 'carol' })).status).toBe(404);
  });

  it('friend streak: only days on which BOTH completed their goal, once each, never touching personal streaks', () => {
    const today = '2026-11-19';
    expect(pairStreak(['2026-11-17', '2026-11-18', today], ['2026-11-17', '2026-11-18'], null, today)).toEqual({ days: 2, meToday: true, friendToday: false });
    expect(pairStreak(['2026-11-17', '2026-11-18', today], ['2026-11-17', '2026-11-18', today], null, today).days).toBe(3);
    // A missed shared day breaks it; days before the friendship do not count.
    expect(pairStreak(['2026-11-16', '2026-11-18', today], ['2026-11-16', '2026-11-18', today], null, today).days).toBe(2);
    expect(pairStreak(['2026-11-17', '2026-11-18', today], ['2026-11-17', '2026-11-18', today], '2026-11-18', today).days).toBe(2);
  });

  it('a shared streak day through the API, and nudges once a day', async () => {
    const s = await setup();
    const { token } = (await s.call('alice', 'POST', 'invite')).body;
    await s.call('bob', 'POST', 'invite/accept', { token });
    await s.call('alice', 'POST', 'daily/complete', { lessonId: 'f-intro' });
    let f = (await s.call('alice', 'GET', 'friends')).body.friends[0];
    expect(f.streak).toEqual({ days: 0, meToday: true, friendToday: false });
    await s.call('bob', 'POST', 'daily/complete', { lessonId: 'f-intro' });
    f = (await s.call('alice', 'GET', 'friends')).body.friends[0];
    expect(f.streak).toEqual({ days: 1, meToday: true, friendToday: true });
    expect(sharedDay(NOW)).toBe('2026-11-19');
    expect((await s.call('alice', 'POST', 'friends/nudge', { uid: s.uid('bob') })).status).toBe(200);
    expect((await s.call('alice', 'POST', 'friends/nudge', { uid: s.uid('bob') })).status).toBe(429);
    expect((await s.call('bob', 'GET', 'friends')).body.nudges[0].from.username).toBe('Alice');
  });
});

describe('friendly battles', () => {
  const answerKey = new Map(BANK.questions.map((q: Body) => [q.id, q]));
  const right = (id: string) => (answerKey.get(id) as Body).a;
  const wrong = (id: string) => {
    const q = answerKey.get(id) as Body;
    return q.t === 'bool' ? !q.a : (q.a + 1) % q.n;
  };

  it('picks the same five questions for both players from the chosen topic', () => {
    const qs = pickBattleQuestions('waves', 'medium', 'R1:1');
    expect(qs).toHaveLength(5);
    expect(new Set(qs).size).toBe(5);
    expect(qs.every((id: string) => (answerKey.get(id) as Body).c === 'waves')).toBe(true);
    expect(pickBattleQuestions('waves', 'medium', 'R1:1')).toEqual(qs);
  });

  it('room → join → ready → five answers marked on the server → result → rematch', async () => {
    const s = server();
    const room = (await s.call('alice', 'POST', 'battle/room', { topic: 'mechanics', level: 'medium' })).body.room;
    expect((await s.call('alice', 'GET', `battle/state&room=${room}`)).body.status).toBe('waiting');
    expect((await s.call('bob', 'POST', 'battle/join', { room })).body.status).toBe('lobby');
    expect((await s.call('carol', 'POST', 'battle/join', { room })).status).toBe(409);
    await s.call('alice', 'POST', 'battle/ready', { room });
    let st = (await s.call('bob', 'POST', 'battle/ready', { room })).body;
    expect(st.status).toBe('playing');
    expect(st.questions).toHaveLength(5);
    // Answers are not sent to the players before both have answered.
    expect(st.reveal.every((x: unknown) => x === null)).toBe(true);
    const qs: string[] = st.questions;
    // Alice gets all five right; Bob misses the first.
    st = (await s.call('alice', 'POST', 'battle/answer', { room, q: 0, answer: right(qs[0]) })).body;
    expect(st.my[0]).toEqual({ answer: right(qs[0]), correct: null });
    expect(st.players.find((p: Body) => p.uid === s.uid('alice')).score).toBe(0);
    // A repeated tap with a different answer is ignored.
    await s.call('alice', 'POST', 'battle/answer', { room, q: 0, answer: wrong(qs[0]) });
    st = (await s.call('bob', 'POST', 'battle/answer', { room, q: 0, answer: wrong(qs[0]) })).body;
    expect(st.reveal[0]).toEqual(right(qs[0]));
    expect(st.my[0].correct).toBe(false);
    for (let i = 1; i < 5; i++) {
      await s.call('alice', 'POST', 'battle/answer', { room, q: i, answer: right(qs[i]) });
      st = (await s.call('bob', 'POST', 'battle/answer', { room, q: i, answer: right(qs[i]) })).body;
    }
    expect(st.status).toBe('finished');
    expect(st.result).toBe('lost');
    const a = (await s.call('alice', 'GET', `battle/state&room=${room}`)).body;
    expect(a.result).toBe('won');
    expect(a.players.map((p: Body) => p.score).sort()).toEqual([4, 5]);
    // Both press Rematch: one new room for both.
    const [r1, r2] = await Promise.all([s.call('alice', 'POST', 'battle/rematch', { room }), s.call('bob', 'POST', 'battle/rematch', { room })]);
    expect(r1.body.room).toBe(r2.body.room);
    expect((await s.call('bob', 'POST', 'battle/join', { room: r1.body.room })).body.status).toBe('lobby');
  });

  it('equal scores are a draw; a player gone too long ends the round as abandoned; old rooms expire', async () => {
    const s = server();
    const room = (await s.call('alice', 'POST', 'battle/room', { topic: 'mixed', level: 'easy' })).body.room;
    await s.call('bob', 'POST', 'battle/join', { room });
    await s.call('alice', 'POST', 'battle/ready', { room });
    const qs: string[] = (await s.call('bob', 'POST', 'battle/ready', { room })).body.questions;
    for (let i = 0; i < 5; i++) {
      await s.call('alice', 'POST', 'battle/answer', { room, q: i, answer: right(qs[i]) });
      await s.call('bob', 'POST', 'battle/answer', { room, q: i, answer: right(qs[i]) });
    }
    expect((await s.call('alice', 'GET', `battle/state&room=${room}`)).body.result).toBe('draw');

    const r2 = (await s.call('alice', 'POST', 'battle/room', {})).body.room;
    await s.call('bob', 'POST', 'battle/join', { room: r2 });
    await s.call('alice', 'POST', 'battle/ready', { room: r2 });
    await s.call('bob', 'POST', 'battle/ready', { room: r2 });
    // Bob's connection drops: shown as reconnecting, then as left.
    s.clock.t += 30_000;
    let st = (await s.call('alice', 'GET', `battle/state&room=${r2}`)).body;
    expect(st.status).toBe('playing');
    expect(st.players.find((p: Body) => p.uid === s.uid('bob')).connected).toBe(false);
    // Bob comes back in time and carries on.
    st = (await s.call('bob', 'GET', `battle/state&room=${r2}`)).body;
    expect(st.players.find((p: Body) => p.uid === s.uid('bob')).connected).toBe(true);
    s.clock.t += 100_000;
    await s.call('alice', 'GET', `battle/state&room=${r2}`);
    s.clock.t += 0;
    st = (await s.call('alice', 'GET', `battle/state&room=${r2}`)).body;
    expect(['abandoned', 'finished']).toContain(st.status);

    const r3 = (await s.call('alice', 'POST', 'battle/room', {})).body.room;
    s.clock.t += SOCIAL.roomWaitMs + 1;
    expect((await s.call('alice', 'GET', `battle/state&room=${r3}`)).body.status).toBe('expired');
    expect((await s.call('bob', 'POST', 'battle/join', { room: r3 })).status).toBe(410);
  });
});

describe('Piko voice route', () => {
  // @ts-expect-error plain JS module
  const load = () => import('../lib/voice.mjs');
  const call = async (env: Record<string, string>, path: string, fetchImpl: typeof fetch, redis = fakeRedis()) => {
    const res = await handle(new Request(`https://phylingo.test/api?route=${path}`), env, { redis, fetch: fetchImpl, now: () => NOW });
    return res;
  };
  const never = (async () => {
    throw new Error('must not call ElevenLabs');
  }) as unknown as typeof fetch;

  it('stays off without a key, a voice or an enabled language, and never calls the provider', async () => {
    expect(await (await call({}, 'voice/health', never)).json()).toEqual({ languages: [] });
    expect((await call({ ELEVENLABS_API_KEY: 'k', ELEVENLABS_VOICE_ID_EN: 'abcdefghij12' }, 'voice&lang=en&text=Hi', never)).status).toBe(503);
    const env = { ELEVENLABS_API_KEY: 'k', ELEVENLABS_VOICE_ID_EN: 'abcdefghij12', ELEVENLABS_ENABLED_LANGS: 'en' };
    expect(await (await call(env, 'voice/health', never)).json()).toEqual({ languages: ['en'] });
    expect((await call(env, 'voice&lang=uz&text=Salom', never)).status).toBe(503);
  });

  it('refuses text that is not lesson text, generates a line once and then serves it from the cache', async () => {
    const { speakableText } = await load();
    expect(speakableText('Write to me at a@b.com')).toBeNull();
    expect(speakableText('x'.repeat(700))).toBeNull();
    const env = { ELEVENLABS_API_KEY: 'secret-key', ELEVENLABS_VOICE_ID_EN: 'abcdefghij12', ELEVENLABS_ENABLED_LANGS: 'en' };
    let calls = 0;
    let sentKey = '';
    const fake = (async (_url: string, init: RequestInit) => {
      calls++;
      sentKey = (init.headers as Record<string, string>)['xi-api-key'];
      return new Response(new Uint8Array([0xff, 0xfb, 1, 2, 3]), { status: 200 });
    }) as unknown as typeof fetch;
    const redis = fakeRedis();
    const text = encodeURIComponent('Δx equals minus 40 metres.');
    const a = await call(env, `voice&lang=en&v=1&text=${text}`, fake, redis);
    expect(a.status).toBe(200);
    expect(a.headers.get('content-type')).toBe('audio/mpeg');
    expect(a.headers.get('cache-control')).toContain('immutable');
    const b = await call(env, `voice&lang=en&v=1&text=${text}`, fake, redis);
    expect(b.status).toBe(200);
    expect(calls).toBe(1);
    expect(sentKey).toBe('secret-key');
  });

  it('stops at the daily character limit', async () => {
    const env = { ELEVENLABS_API_KEY: 'k', ELEVENLABS_VOICE_ID_EN: 'abcdefghij12', ELEVENLABS_ENABLED_LANGS: 'en', ELEVENLABS_DAILY_CHAR_LIMIT: '10' };
    const ok = (async () => new Response(new Uint8Array([1]), { status: 200 })) as unknown as typeof fetch;
    expect((await call(env, `voice&lang=en&text=${encodeURIComponent('A long line of text')}`, ok)).status).toBe(429);
  });
});

describe('private chat between friends', () => {
  const friends = async () => {
    const s = server();
    await s.call('alice', 'POST', 'profile', { username: 'Alice', avatarId: 'piko-happy' });
    await s.call('bob', 'POST', 'profile', { username: 'Bob', avatarId: 'animal-owl' });
    const { token } = (await s.call('alice', 'POST', 'invite')).body;
    await s.call('bob', 'POST', 'invite/accept', { token });
    return s;
  };
  it('friends send and read messages; a retry is stored once; unread counts clear on opening', async () => {
    const s = await friends();
    const sent = await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'Hi Bob! Ready for the battle?', clientId: 'c-aaa111' });
    expect(sent.status).toBe(200);
    // The same message again after a dropped connection.
    const again = await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'Hi Bob! Ready for the battle?', clientId: 'c-aaa111' });
    expect(again.body.duplicate).toBe(true);
    expect((await s.call('bob', 'GET', 'chat/unread')).body).toMatchObject({ total: 1 });
    const thread = await s.call('bob', 'GET', `chat&with=${s.uid('alice')}`);
    expect(thread.body.messages.map((m: Body) => m.text)).toEqual(['Hi Bob! Ready for the battle?']);
    expect((await s.call('bob', 'GET', 'chat/unread')).body.total).toBe(0);
    // Only newer messages when polling with "after".
    await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), text: 'Yes!', clientId: 'c-bbb222' });
    const newer = await s.call('alice', 'GET', `chat&with=${s.uid('bob')}&afterId=${sent.body.message.id}`);
    expect(newer.body.messages.map((m: Body) => m.text)).toEqual(['Yes!']);
  });
  it('strangers and blocked users cannot send, read or poll', async () => {
    const s = await friends();
    expect((await s.call('carol', 'POST', 'chat', { with: s.uid('bob'), text: 'hello', clientId: 'c-ccc333' })).status).toBe(403);
    expect((await s.call('carol', 'GET', `chat&with=${s.uid('alice')}`)).status).toBe(403);
    await s.call('bob', 'POST', 'friends/block', { uid: s.uid('alice') });
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'hello?', clientId: 'c-ddd444' })).status).toBe(403);
    expect((await s.call('alice', 'GET', `chat&with=${s.uid('bob')}`)).status).toBe(403);
  });
  it('rejects empty and oversized messages and strips control characters', async () => {
    const s = await friends();
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: '   ', clientId: 'c-eee555' })).status).toBe(400);
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'x'.repeat(1001), clientId: 'c-fff666' })).status).toBe(413);
    const ok = await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'a\u0007b', clientId: 'c-ggg777' });
    expect(ok.body.message.text).toBe('ab');
  });
});

describe('help, suggestions, reports and the staff dashboard', () => {
  const setup = async () => {
    const s = server({ ADMIN_PLAYER_IDS: playerId('owner') });
    await s.call('alice', 'POST', 'profile', { username: 'Alice', avatarId: 'piko-happy' });
    await s.call('bob', 'POST', 'profile', { username: 'Bob', avatarId: 'animal-owl' });
    const { token } = (await s.call('alice', 'POST', 'invite')).body;
    await s.call('bob', 'POST', 'invite/accept', { token });
    return s;
  };
  it('a student gets two references and sees only their own statuses', async () => {
    const s = await setup();
    const rep = await s.call('alice', 'POST', 'support/report', { type: 'physics', title: 'Wrong sign', details: 'The answer should be −40 m', item: { kind: 'question', id: 'm-disp-q2', label: 'Displacement' } });
    const sug = await s.call('alice', 'POST', 'support/suggestion', { category: 'labs', title: 'A lens lab', details: 'Please add one' });
    expect(rep.body.ticket.ref).toMatch(/^R-[0-9A-F]{8}$/);
    expect(sug.body.ticket.ref).toMatch(/^S-[0-9A-F]{8}$/);
    const mine = (await s.call('alice', 'GET', 'support/mine')).body.tickets;
    expect(mine.map((t: Body) => t.status)).toEqual(['new', 'new']);
    expect(JSON.stringify(mine)).not.toMatch(/notes/);
    expect((await s.call('bob', 'GET', 'support/mine')).body.tickets).toEqual([]);
  });
  it('a message report carries only that message, and only from a conversation the reporter is in', async () => {
    const s = await setup();
    await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), text: 'first, harmless', clientId: 'c-1aaaaa' });
    const bad = (await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), text: 'the reported one', clientId: 'c-2bbbbb' })).body.message;
    const r = await s.call('alice', 'POST', 'support/report', { type: 'message', details: 'rude', item: { with: s.uid('bob'), id: bad.id } });
    expect(r.status).toBe(200);
    const ticket = (await s.call('owner', 'GET', `admin/ticket&ref=${r.body.ticket.ref}`)).body.ticket;
    expect(ticket.item).toMatchObject({ kind: 'message', text: 'the reported one', from: s.uid('bob') });
    expect(JSON.stringify(ticket)).not.toMatch(/harmless/);
    expect((await s.call('carol', 'POST', 'support/report', { type: 'message', item: { with: s.uid('bob'), id: bad.id } })).status).toBe(404);
  });
  it('ordinary accounts cannot read tickets or call staff operations; staff triage with an audit trail', async () => {
    const s = await setup();
    const ref = (await s.call('alice', 'POST', 'support/report', { type: 'broken', title: 'Button', details: 'x' })).body.ticket.ref;
    for (const [m, r, b] of [['GET', 'admin/tickets'], ['GET', `admin/ticket&ref=${ref}`], ['POST', 'admin/ticket', { ref, action: 'status', status: 'resolved', reason: 'x' }], ['GET', 'admin/overview'], ['POST', 'admin/roles', { uid: s.uid('bob'), role: 'admin', reason: 'me' }]] as [string, string, unknown][])
      expect((await s.call('bob', m, r, b)).status).toBe(403);
    expect((await s.call('bob', 'GET', 'admin/me')).body.role).toBeNull();
    // The owner (admin by configuration) makes Bob a moderator.
    expect((await s.call('owner', 'POST', 'admin/roles', { uid: s.uid('bob'), role: 'moderator' })).status).toBe(400);
    expect((await s.call('owner', 'POST', 'admin/roles', { uid: s.uid('bob'), role: 'moderator', reason: 'helps with reports' })).status).toBe(200);
    // A moderator triages but cannot change configuration.
    await s.call('bob', 'POST', 'admin/ticket', { ref, action: 'assign', to: 'me' });
    await s.call('bob', 'POST', 'admin/ticket', { ref, action: 'note', text: 'Reproduced on Safari.' });
    await s.call('bob', 'POST', 'admin/ticket', { ref, action: 'reply', text: 'Thanks — fixed in the next update.' });
    expect((await s.call('bob', 'POST', 'admin/ticket', { ref, action: 'status', status: 'resolved', reason: 'fixed' })).status).toBe(200);
    expect((await s.call('bob', 'POST', 'admin/help', { articles: [], reason: 'x' })).status).toBe(403);
    const mine = (await s.call('alice', 'GET', 'support/mine')).body.tickets[0];
    expect(mine).toMatchObject({ status: 'resolved', updates: [{ text: 'Thanks — fixed in the next update.' }] });
    expect(JSON.stringify(mine)).not.toMatch(/Safari/);
    const auditLog = (await s.call('owner', 'GET', 'admin/audit')).body.entries.map((e: Body) => e.action);
    expect(auditLog).toEqual(expect.arrayContaining(['role.moderator', 'ticket.assign', 'ticket.note', 'ticket.reply', 'ticket.status']));
  });
  it('overview counts and lesson diagnostics come from real records', async () => {
    const s = await setup();
    await s.call('alice', 'POST', 'daily/start', { lessonId: 'f-intro', timezone: 'UTC' });
    await s.call('alice', 'POST', 'daily/complete', { lessonId: 'f-intro', timezone: 'UTC' });
    const o = (await s.call('owner', 'GET', 'admin/overview')).body;
    expect(o).toMatchObject({ students: 2, dailyLessonsCompleted: 1, reports: 0 });
    const d = (await s.call('owner', 'GET', `admin/diagnostics&uid=${s.uid('alice')}`)).body;
    expect(d.events.map((e: Body) => `${e.type}:${e.outcome}`)).toEqual(['lesson.complete:counted', 'lesson.reserve:reserved']);
    expect(d.events[0].id).toMatch(/^[0-9a-f]{10}$/);
  });
  it('v7: overview splits totals by kind and says when it was read; staff names are readable; diagnostics carry the ticket and range', async () => {
    const s = await setup();
    await s.call('owner', 'POST', 'profile', { username: 'Staff_Ann', displayName: 'Ann', avatarId: 'piko-happy' });
    const ref = (await s.call('alice', 'POST', 'support/report', { type: 'broken', title: 'Button', details: 'x' })).body.ticket.ref;
    await s.call('alice', 'POST', 'support/suggestion', { category: 'labs', title: 'Lens lab', details: 'please' });
    const o = (await s.call('owner', 'GET', 'admin/overview')).body;
    expect(o.byKind).toEqual({ report: { new: 1 }, suggestion: { new: 1 } });
    expect(o.generatedAt).toBe(s.clock.t);
    await s.call('owner', 'POST', 'admin/ticket', { ref, action: 'assign', to: 'me' });
    const t = (await s.call('owner', 'POST', 'admin/ticket', { ref, action: 'note', text: 'Looking' })).body.ticket;
    expect(t.assigneeName).toBe('Ann (@Staff_Ann)');
    expect(t.notes[0].byName).toBe('Ann (@Staff_Ann)');
    expect((await s.call('owner', 'GET', 'admin/tickets')).body.tickets[0].assigneeName).toBe('Ann (@Staff_Ann)');
    await s.call('alice', 'POST', 'daily/start', { lessonId: 'f-intro', timezone: 'UTC' });
    const now = s.clock.t;
    const d = (await s.call('owner', 'GET', `admin/diagnostics&uid=${s.uid('alice')}&ticket=${ref}&reason=check&from=${now - 1000}&to=${now + 1000}`)).body;
    expect(d).toMatchObject({ ticket: ref, from: now - 1000, to: now + 1000, totalEvents: 1 });
    expect(d.events).toHaveLength(1);
    const none = (await s.call('owner', 'GET', `admin/diagnostics&uid=${s.uid('alice')}&reason=check&from=${now + 5000}`)).body;
    expect(none).toMatchObject({ events: [], totalEvents: 1 });
    const audit = (await s.call('owner', 'GET', 'admin/audit')).body.entries.filter((e: Body) => e.action === 'diagnostics.view').pop();
    expect(audit.reason).toContain(`ticket ${ref}`);
  });
  it('v7: a Help edit in one language keeps the other language untouched', async () => {
    const s = await setup();
    const r = await s.call('owner', 'POST', 'admin/help', { reason: 'clearer', articles: [{ id: 'hearts', en: { q: 'How do hearts work?', a: 'New text.' } }, { id: 'empty', en: { q: '', a: '' } }] });
    expect(r.status).toBe(200);
    expect(r.body.articles).toEqual([{ id: 'hearts', en: { q: 'How do hearts work?', a: 'New text.' }, link: '' }]);
    expect((await s.call(null, 'GET', 'support/help')).body.articles[0].uz).toBeUndefined();
  });
});

describe('v9 chat: files, voice messages, replies and forwards; group links, requests and settings', () => {
  // A 1×1 PNG and a few bytes labelled as a voice recording.
  const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  const VOICE = `data:audio/webm;codecs=opus;base64,${Buffer.from('fake opus voice clip').toString('base64')}`;
  const setupFriends = async (names: string[]) => {
    const s = server();
    for (const n of names) await s.call(n, 'POST', 'profile', { username: n[0].toUpperCase() + n.slice(1), avatarId: 'piko-happy' });
    for (const n of names.slice(1)) {
      const { token } = (await s.call('alice', 'POST', 'invite')).body;
      await s.call(n, 'POST', 'invite/accept', { token });
    }
    return s;
  };

  it('sends a picture and a voice message that only the two friends can open', async () => {
    const s = await setupFriends(['alice', 'bob', 'carol']);
    const pic = await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'My graph', clientId: 'c-file01', file: { data: PNG, name: 'graph.png' } });
    expect(pic.status).toBe(200);
    expect(pic.body.message.file).toMatchObject({ kind: 'image', type: 'image/png', name: 'graph.png' });
    const voice = await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), clientId: 'c-voice1', file: { data: VOICE, name: 'voice.webm', duration: 4 } });
    expect(voice.body.message).toMatchObject({ text: '', file: { kind: 'audio', duration: 4 } });
    const got = await s.call('bob', 'GET', `chat/file&id=${pic.body.message.file.id}`);
    expect(got.body.file.data.length).toBeGreaterThan(10);
    expect((await s.call('carol', 'GET', `chat/file&id=${pic.body.message.file.id}`)).status).toBe(403);
    // Not a real picture, a type that is not allowed, and a file that is too large.
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), clientId: 'c-bad001', file: { data: 'data:image/png;base64,AAAA', name: 'x.png' } })).status).toBe(415);
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), clientId: 'c-bad002', file: { data: 'data:application/x-msdownload;base64,TVo=', name: 'x.exe' } })).status).toBe(415);
    const big = `data:text/plain;base64,${Buffer.alloc(310_000, 65).toString('base64')}`;
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), clientId: 'c-bad003', file: { data: big, name: 'big.txt' } })).status).toBe(413);
    // A failed send does not use up its client id: the same id can be sent again.
    expect((await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), clientId: 'c-bad001', text: 'ok now' })).status).toBe(200);
  });

  it('replies quote the original; forwards copy a message (and its file) to another chat or group', async () => {
    const s = await setupFriends(['alice', 'bob', 'carol']);
    const q = await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), text: 'What is the unit of force?', clientId: 'c-q00001' });
    const r = await s.call('alice', 'POST', 'chat', { with: s.uid('bob'), text: 'The newton.', clientId: 'c-r00001', replyTo: q.body.message.id });
    expect(r.body.message.replyTo).toMatchObject({ id: q.body.message.id, from: s.uid('bob'), text: 'What is the unit of force?' });
    const pic = await s.call('bob', 'POST', 'chat', { with: s.uid('alice'), clientId: 'c-p00001', file: { data: PNG, name: 'fbd.png' } });
    const fwd = await s.call('alice', 'POST', 'chat', { with: s.uid('carol'), clientId: 'c-f00001', forward: { from: 'chat', with: s.uid('bob'), msgId: pic.body.message.id } });
    expect(fwd.body.message).toMatchObject({ fwd: { from: s.uid('bob') }, file: { id: pic.body.message.file.id } });
    // Carol can now open the forwarded picture.
    expect((await s.call('carol', 'GET', `chat/file&id=${pic.body.message.file.id}`)).status).toBe(200);
    // Nobody can forward from a conversation they are not in.
    expect((await s.call('carol', 'POST', 'chat', { with: s.uid('alice'), clientId: 'c-f00002', forward: { from: 'chat', with: s.uid('bob'), msgId: q.body.message.id } })).status).toBe(404);
    const g = await s.call('alice', 'POST', 'groups', { name: 'Lab partners', members: [s.uid('bob'), s.uid('carol')] });
    const gf = await s.call('alice', 'POST', 'group/send', { id: g.body.group.id, clientId: 'c-g00001', forward: { from: 'chat', with: s.uid('bob'), msgId: q.body.message.id } });
    expect(gf.body.message).toMatchObject({ text: 'What is the unit of force?', fwd: { from: s.uid('bob') } });
  });

  it('group settings: rename, photo, add friends; invite link, join request, accept; leave', async () => {
    const s = await setupFriends(['alice', 'bob', 'carol', 'dave']);
    await s.call('erin', 'POST', 'profile', { username: 'Erin', avatarId: 'piko-happy' });
    const id = (await s.call('alice', 'POST', 'groups', { name: 'Squad', members: [s.uid('bob'), s.uid('carol')] })).body.group.id;
    expect((await s.call('bob', 'POST', 'group/rename', { id, name: 'Physics Squad' })).status).toBe(200);
    expect((await s.call('carol', 'POST', 'group/photo', { id, image: PNG })).body.photo).toMatch(/\/api\/group\/photo\?id=/);
    const photo = await s.call(null, 'GET', `group/photo&id=${id}`);
    expect(photo.status).toBe(200);
    // Alice adds her friend Dave.
    expect((await s.call('alice', 'POST', 'group/add', { id, members: [s.uid('dave')] })).body.members).toBe(4);
    // Only the owner makes the link; Erin (not a friend of anyone) opens it and asks to join.
    expect((await s.call('bob', 'POST', 'group/link', { id })).status).toBe(403);
    const link = (await s.call('alice', 'POST', 'group/link', { id })).body.link;
    expect((await s.call('erin', 'GET', `group/preview&token=${link}`)).body).toMatchObject({ status: 'open', group: { name: 'Physics Squad', size: 4 } });
    expect((await s.call('erin', 'POST', 'group/join', { token: link })).body.status).toBe('requested');
    expect((await s.call('erin', 'GET', `group&id=${id}`)).status).toBe(403);
    const view = await s.call('alice', 'GET', `group&id=${id}`);
    expect(view.body.group.requests.map((p: Body) => p.username)).toEqual(['Erin']);
    expect((await s.call('bob', 'GET', `group&id=${id}`)).body.group.requests).toBeUndefined();
    expect((await s.call('bob', 'POST', 'group/respond', { id, uid: s.uid('erin'), accept: true })).status).toBe(403);
    expect((await s.call('alice', 'POST', 'group/respond', { id, uid: s.uid('erin'), accept: true })).body.status).toBe('accepted');
    expect((await s.call('erin', 'GET', `group&id=${id}`)).body.group.members).toHaveLength(5);
    // A reset link stops the old one working.
    await s.call('alice', 'POST', 'group/link', { id });
    expect((await s.call('dave', 'GET', `group/preview&token=${link}`)).body.status).toBe('invalid');
    // Notices record what happened, and leaving is announced too.
    await s.call('erin', 'POST', 'group/leave', { id });
    const msgs = (await s.call('alice', 'GET', `group&id=${id}`)).body.messages.map((m: Body) => m.sys?.type);
    expect(msgs).toEqual(['rename', 'photo', 'add', 'add', 'leave']);
  });
});
