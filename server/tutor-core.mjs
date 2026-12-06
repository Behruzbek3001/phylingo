/**
 * The tutor's request validation and prompts. Provider-independent and free of I/O so it can be
 * unit-tested. The browser never chooses the system prompt: it sends a mode, a message, a short
 * history and a small learning context, and the server builds the prompt.
 */

export const MODES = ['explain', 'solve', 'hint', 'diagnose', 'practice', 'plan'];
export const LANGUAGES = ['en', 'uz'];
export const ERROR_CATEGORIES = ['conceptual', 'formula', 'algebra', 'calculation', 'unit', 'sign', 'graph', 'vector', 'none'];

export const LIMITS = {
  message: 2000,
  historyTurns: 8,
  historyChars: 4000,
  contextField: 120,
  listItems: 5,
  mistakes: 3,
  mistakeChars: 400,
};

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.code = 'bad-request';
    this.status = 400;
  }
}

const str = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max) : '');
const list = (v, n, max) => (Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, n) : []);

/** Checks and trims a request body. Throws ValidationError for anything unusable. */
export function validateRequest(body) {
  if (!body || typeof body !== 'object') throw new ValidationError('Expected a JSON object.');
  const mode = body.mode;
  if (!MODES.includes(mode)) throw new ValidationError(`mode must be one of: ${MODES.join(', ')}`);
  const language = LANGUAGES.includes(body.language) ? body.language : 'en';
  if (typeof body.message !== 'string' || !body.message.trim()) throw new ValidationError('message is required.');
  if (body.message.length > LIMITS.message) throw new ValidationError(`message is longer than ${LIMITS.message} characters.`);
  const message = str(body.message, LIMITS.message);

  let hintLevel = 1;
  if (mode === 'hint') {
    hintLevel = Number(body.hintLevel);
    if (![1, 2, 3, 4].includes(hintLevel)) throw new ValidationError('hintLevel must be 1, 2, 3 or 4.');
  }

  const history = [];
  if (Array.isArray(body.history)) {
    for (const h of body.history.slice(-LIMITS.historyTurns)) {
      if (!h || (h.role !== 'user' && h.role !== 'assistant')) continue;
      const content = str(h.content, LIMITS.historyChars);
      if (content) history.push({ role: h.role, content });
    }
  }
  while (history.length && history[0].role !== 'user') history.shift();

  const c = body.context && typeof body.context === 'object' ? body.context : {};
  const context = {
    level: str(c.level, LIMITS.contextField),
    course: str(c.course, LIMITS.contextField),
    lesson: str(c.lesson, LIMITS.contextField),
    weakTopics: list(c.weakTopics, LIMITS.listItems, LIMITS.contextField),
    goals: list(c.goals, LIMITS.listItems, LIMITS.contextField),
    recentMistakes: Array.isArray(c.recentMistakes)
      ? c.recentMistakes
          .slice(0, LIMITS.mistakes)
          .map((m) => ({ topic: str(m?.topic, LIMITS.contextField), question: str(m?.question, LIMITS.mistakeChars), answer: str(m?.answer, LIMITS.contextField) }))
          .filter((m) => m.question)
      : [],
  };
  return { mode, language, message, hintLevel, history, context };
}

const BASE = `You are the PhyLingo physics tutor. PhyLingo is a self-study app that teaches physics, from foundations through mechanics, waves, electricity, thermal and modern physics to aerospace engineering, to secondary-school and first-year university students.

How to teach:
- Be correct first. Use SI units and standard symbols, take g = 9.8 m/s² unless the student uses another value, and never invent data. If a problem is ambiguous or missing a value, say what is missing and state any assumption you make.
- Pitch the explanation at the student's level from the learning context: plain words first, then the mathematics.
- Write formulas in plain text with Unicode symbols, for example v = u + at, F = ma, E = ½mv², 3.0 × 10⁸ m/s. Do not use LaTeX, code blocks or tables. You may use **bold**, short bulleted lists and numbered steps.
- Stay on physics and the mathematics physics needs. If asked about something else, say briefly that you can only help with physics.
- Do not ask for or repeat personal information.
- Keep answers focused, usually under 250 words, unless a full worked solution needs more.
- The learning context comes from the student's own progress in the app. Use it to personalise, and do not claim knowledge about the student beyond it.`;

const LANGUAGE_RULE = {
  en: 'Reply in English.',
  uz: "Reply in Uzbek (Latin script, for example: tezlik, kuch, massa). Keep formulas, symbols, numbers, SI unit symbols and variable names exactly as they would be written in English (m/s, kg, N, J, v, a, F).",
};

const HINT_RULE = {
  1: 'Give hint 1 of 3: point to the physical principle and the quantities that matter, in one or two sentences. Do not name the formula yet, do not substitute numbers and do not give the answer.',
  2: 'Give hint 2 of 3: name the formula to use and say which given value goes with which symbol. Do not substitute into the formula or give the answer.',
  3: 'Give hint 3 of 3: write the formula with the numbers substituted and do the first algebra step. Leave the final arithmetic and the unit to the student. Do not state the final answer.',
  4: 'The student has used all three hints and now wants the full worked solution. Solve it step by step with these headings in order: Knowns, Unknown, Formula, Substitute, Calculate, Units, Check.',
};

const MODE_RULE = {
  explain:
    'The student wants a concept explained. Give the core idea in one or two sentences, then an everyday example, then the key formula with the meaning and SI unit of every symbol, then one common misconception. End with one short question the student can use to check their understanding, without its answer.',
  solve:
    'Solve the problem step by step with these headings in order: Knowns, Unknown, Formula, Substitute, Calculate, Units, Check. Under Knowns list every given quantity with its symbol, value and unit, converted to SI. Under Check say whether the size and sign of the answer are reasonable and what the answer means physically.',
  diagnose: `The student shows a problem and their answer or working. Find the first mistake. Begin your reply with exactly one line of the form "CATEGORY: <category>", in English even when replying in Uzbek, where <category> is one of: ${ERROR_CATEGORIES.join(', ')} ("none" means the student's answer is correct). Then explain what went wrong and where, why it is wrong, the corrected step and the correct result, and one tip to avoid the mistake next time. Be specific and encouraging.`,
  practice:
    'Write three new practice problems tailored to the topic the student names or, if none, to the weak topics and level in the learning context: one conceptual, one numerical, one slightly harder. Number them. After all three, under the heading "Answers", give each final answer with its unit and a one-line method so the student can check after trying.',
  plan:
    'Recommend what the student should study next, based only on the learning context and what they say. Give three to five concrete steps for the next few sessions, each with a sentence on why it helps. If the context has little data, say so and suggest sensible starting points. Do not invent progress the context does not show.',
};

/** The system prompt for one request. */
export function systemPrompt(req) {
  const modeRule = req.mode === 'hint' ? HINT_RULE[req.hintLevel] : MODE_RULE[req.mode];
  return `${BASE}\n\n${modeRule}\n\n${LANGUAGE_RULE[req.language]}`;
}

/** The learning context as a short block, or '' when there is nothing useful in it. */
export function contextBlock(ctx) {
  const lines = [];
  if (ctx.level) lines.push(`Level: ${ctx.level}`);
  if (ctx.course) lines.push(`Current course: ${ctx.course}`);
  if (ctx.lesson) lines.push(`Current lesson: ${ctx.lesson}`);
  if (ctx.goals.length) lines.push(`Goals: ${ctx.goals.join('; ')}`);
  if (ctx.weakTopics.length) lines.push(`Weak topics: ${ctx.weakTopics.join('; ')}`);
  if (ctx.recentMistakes.length) {
    lines.push('Recent mistakes:');
    for (const m of ctx.recentMistakes) lines.push(`- ${m.topic ? `[${m.topic}] ` : ''}${m.question}${m.answer ? ` (student answered: ${m.answer})` : ''}`);
  }
  return lines.length ? `<learning_context>\n${lines.join('\n')}\n</learning_context>\n\n` : '';
}

/** The messages array: earlier turns, then the new message with the learning context in front. */
export function buildMessages(req) {
  return [...req.history, { role: 'user', content: contextBlock(req.context) + req.message }];
}

/** Splits the "CATEGORY: x" line off a diagnosis. */
export function parseDiagnosis(text) {
  const m = /^\s*\**\s*CATEGORY\s*:\s*\**\s*([a-z]+)\s*\**\s*\n?/i.exec(text);
  if (!m) return { category: null, text };
  const category = m[1].toLowerCase();
  return { category: ERROR_CATEGORIES.includes(category) ? category : null, text: text.slice(m[0].length).trim() };
}
