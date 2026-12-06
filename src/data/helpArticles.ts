import { HEART_REGEN_MS, MAX_HEARTS } from '../state/config';
import PLAN_CONFIG from '../../lib/plans.json';

/**
 * Help Center articles. English text is the key; the Uzbek text comes from the interface
 * dictionary (src/i18n/uz). Numbers that come from configuration (hearts, plans) are parameters,
 * so the help can never disagree with the app. Staff can replace or add articles from the admin
 * dashboard; those come from the server and are merged by id.
 */
export type HelpTopic = 'lessons' | 'streaks' | 'hearts' | 'voice' | 'tutor' | 'account' | 'friends' | 'battles' | 'plans' | 'support';
export type Para = string | { text: string; params: Record<string, string | number> };
export interface HelpArticle {
  id: string;
  topic: HelpTopic;
  q: string;
  a: Para[];
  link?: { to: string; label: string };
  /** Extra search words in both languages (what students type: "tezlik", "jon", "IPhO"…). */
  keywords?: string;
}

export const HELP_TOPICS: { id: HelpTopic; label: string }[] = [
  { id: 'lessons', label: 'Daily lessons' },
  { id: 'streaks', label: 'Streaks' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'voice', label: 'Piko’s voice' },
  { id: 'tutor', label: 'Tutor and solver' },
  { id: 'account', label: 'Account and privacy' },
  { id: 'friends', label: 'Friends and chat' },
  { id: 'battles', label: 'Battles' },
  { id: 'plans', label: 'Plans' },
  { id: 'support', label: 'Reports and suggestions' },
];

const P = PLAN_CONFIG.plans;

export const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'unlock',
    topic: 'lessons',
    q: 'How many lessons can I do in a day?',
    a: [
      'There is no daily limit: when you finish a lesson, the next one in the course opens straight away. Lessons unlock in order inside each course.',
      'Hearts are the only limit. A wrong answer in a lesson costs a heart; at zero hearts, new lessons wait until a heart comes back (one every 4 hours) or you earn one in practice.',
      'Reviewing finished lessons, mistake practice, labs, Olympiad practice, the tutor, chat and battles are always open, even at zero hearts.',
    ],
    link: { to: '/settings#learning-time', label: 'Learning time and reminders' },
    keywords: 'daily limit locked tomorrow kunlik dars qulf ertaga vaqt mintaqasi time zone',
  },
  {
    id: 'course-switch',
    topic: 'lessons',
    q: 'What happens if I switch course?',
    a: [
      'You can browse any course on Home without changing anything. Choosing “Make this my course” changes the course your next daily lesson comes from. If you already started or finished today’s lesson, the change applies from tomorrow.',
    ],
    link: { to: '/', label: 'Open Home' },
    keywords: 'course change kurs almashtirish',
  },
  {
    id: 'streak',
    topic: 'streaks',
    q: 'What counts toward my streak?',
    a: [
      'Finishing at least one curriculum lesson a day — the idea, the problems, the lab and the recap — keeps your personal streak. You can do as many lessons as your hearts allow.',
      'Reviewing finished lessons, practice, labs, Olympiad problems and battles are always open, but they do not add streak days.',
      'A streak freeze protects one missed day automatically. A protected day keeps your streak alive but is shown as frozen, not as a learning day. You earn a freeze every 7 streak days (up to 2).',
    ],
    link: { to: '/', label: 'Start today’s lesson' },
    keywords: 'streak flame fire freeze seriya olov muzlatish',
  },
  {
    id: 'friend-streak',
    topic: 'streaks',
    q: 'Why is our friend streak still pending?',
    a: [
      'A friend streak day counts only when BOTH of you finish your own daily lesson. “You’re done · waiting for your friend” means one of you still has to.',
      'The shared day ends at midnight in Tashkent for both friends, so you always agree which day counts. Your friend missing a day never breaks your personal streak.',
    ],
    link: { to: '/friends', label: 'See friend streaks' },
    keywords: 'shared streak friend doʻstlik seriyasi umumiy',
  },
  {
    id: 'hearts',
    topic: 'hearts',
    q: 'How do hearts work?',
    a: [
      { text: 'You have up to {max} hearts. A wrong answer in a lesson costs one — only once per answer. One heart comes back every {h} hours, and finishing a practice session gives one back straight away.', params: { max: MAX_HEARTS, h: HEART_REGEN_MS / 3_600_000 } },
      'Practice, reviews, unit challenges and experiments never cost hearts, and practice stays open at zero hearts. Your place in a lesson is always kept.',
      'Hearts refill by the server’s clock, so changing the time on your device does not speed them up or slow them down. Tap the heart in the top bar to see when the next one arrives.',
    ],
    link: { to: '/practice', label: 'Practice to earn a heart' },
    keywords: 'hearts lives jon yurak qalb refill',
  },
  {
    id: 'voice',
    topic: 'voice',
    q: 'How do I change Piko’s voice settings?',
    a: [
      'Settings → Piko’s voice. Choose Off, Tap to listen (a speaker button on each card) or Guided (Piko reads introductions, explains mistakes and offers one hint when you seem stuck). You can change the speed and preview the voice there.',
      'Everything Piko says is always shown as text too.',
    ],
    link: { to: '/settings#voice', label: 'Piko’s voice settings' },
    keywords: 'audio sound narration ovoz tovush oʻqib berish volume',
  },
  {
    id: 'voice-quality',
    topic: 'voice',
    q: 'Why does Piko sound different sometimes?',
    a: [
      'Where PhyLingo’s voice service is set up for your language, Piko uses it. Otherwise your device’s own voice reads the same words, so the sound depends on your phone or computer. Audio stops when you leave the page or change language.',
    ],
    link: { to: '/settings#voice', label: 'Piko’s voice settings' },
    keywords: 'robot voice device ovoz qurilma',
  },
  {
    id: 'tutor-fallback',
    topic: 'tutor',
    q: 'What does the tutor do when the AI is unavailable?',
    a: [
      'Calculations such as F = ma, kinematics, energy and Ohm’s law are solved by PhyLingo’s own physics solver, which works without AI and is labelled “PhyLingo solver · not AI”. It states the units it assumed and asks when something is missing.',
      'For explanations, the tutor uses AI when it is available. If it is not, Piko answers from PhyLingo’s lessons and formulas. Solver answers and failed AI requests never use up your daily AI requests.',
    ],
    link: { to: '/tutor', label: 'Open the tutor' },
    keywords: 'AI offline solver calculator yechuvchi sunʼiy intellekt ustoz',
  },
  {
    id: 'account',
    topic: 'account',
    q: 'Do I need an account?',
    a: [
      'No. Lessons work without signing in, and your progress is saved on this device. Signing in with Google lets you keep a public profile, add friends, chat, battle and join the live league, and keeps your daily lesson in step across devices.',
    ],
    link: { to: '/account', label: 'Account' },
    keywords: 'sign in login google hisob kirish',
  },
  {
    id: 'privacy',
    topic: 'account',
    q: 'Who can see my information?',
    a: [
      'Other students see only your @username, display name, avatar and friend-streak status. Private messages can be read only by you and your friend; a moderator sees a message only if one of you reports it. You can hide yourself from username search and from battle invitations in Settings.',
    ],
    link: { to: '/settings#friends', label: 'Privacy: who can find you and invite you to battles' },
    keywords: 'privacy data maxfiylik maʼlumot',
  },
  {
    id: 'friend-link',
    topic: 'friends',
    q: 'How do I add a friend by link?',
    a: ['Open Friends → Add friend → Copy invite link, and send it any way you like. Your friend opens it, sees your name and avatar, and taps Accept.', 'Links work for 7 days. You need to be signed in to send or accept one.'],
    link: { to: '/friends', label: 'Open Friends' },
    keywords: 'invite link taklif havola friend doʻst',
  },
  {
    id: 'chat',
    topic: 'friends',
    q: 'How does chat with friends work?',
    a: [
      'Open Friends and tap Message on a friend’s card. You can only message accepted friends. A message that could not be sent says “Not sent” with a Retry button; what you were typing is kept if you leave the chat.',
      'To report a message, tap the flag beside it. To stop someone messaging you, open More and choose Block: the friendship ends and neither of you can message the other.',
    ],
    link: { to: '/friends', label: 'Open Friends' },
    keywords: 'message chat xabar yozishma block bloklash',
  },
  {
    id: 'battle-disconnect',
    topic: 'battles',
    q: 'What happens if a battle disconnects?',
    a: [
      'Your answers are saved on the server as you give them. If your connection drops, reopen the battle within about a minute and a half and carry on; your friend sees “Reconnecting…”.',
      'If a player is gone longer, the battle ends as “left the battle” and no result is recorded. Unstarted rooms close after 15 minutes.',
    ],
    link: { to: '/friends', label: 'Invite to battle' },
    keywords: 'battle duel bellashuv uzildi',
  },
  {
    id: 'plans',
    topic: 'plans',
    q: 'What are Photon, Orbit and Pulsar?',
    a: [
      { text: 'PhyLingo’s plans: {free}, {plus} and {pro}. Every plan has one new curriculum lesson a day, review, friends, chat and the physics solver. Paid plans add more AI tutor requests ({a1}, {a2} and {a3} a day), the full laboratory and more detailed progress and battle history.', params: { free: P.free.name, plus: P.plus.name, pro: P.pro.name, a1: P.free.aiRequestsPerDay, a2: P.plus.aiRequestsPerDay, a3: P.pro.aiRequestsPerDay } },
      'Paid plans are not on sale yet. Until they are, nothing is charged and nothing you have is taken away.',
    ],
    link: { to: '/plans', label: 'Compare plans' },
    keywords: 'plan price subscription tarif narx obuna photon orbit pulsar',
  },
  {
    id: 'certificate',
    topic: 'plans',
    q: 'How do I earn this certificate?',
    a: [
      'Open the certificate in Profile → Certificates and achievements: each one lists exactly what it asks for and how far you have got.',
      'Course certificates need every lesson, every unit challenge and 80% or more in the course final. They are PhyLingo awards, not school or university qualifications.',
    ],
    link: { to: '/certificates', label: 'Certificates and achievements' },
    keywords: 'certificate sertifikat',
  },
  {
    id: 'report',
    topic: 'support',
    q: 'How do I report a problem?',
    a: [
      'Use Report a problem here, or the flag next to a tutor answer, a question, a profile or a chat message. You get a reference such as R-1A2B3C4D and can follow its status under My reports. Moderators’ internal notes stay private; their reply to you appears there.',
    ],
    link: { to: '/help/reports', label: 'My reports' },
    keywords: 'report bug wrong error shikoyat xato muammo',
  },
  {
    id: 'suggest',
    topic: 'support',
    q: 'How do I suggest an idea?',
    a: ['Open Suggestions, pick a category — lessons, avatars, labs, accessibility or something else — and describe your idea. You get a reference and can see when it is looked at.'],
    link: { to: '/help/suggest', label: 'Suggestions' },
    keywords: 'idea suggestion feature gʻoya taklif',
  },
];
