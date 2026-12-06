
/** v7: a lesson starts with its opening (picture, Piko, prediction). Click through it when it appears. */
async function passOpening(page, timeout = 30000) {
  const start = page.locator('[data-opening-start]');
  await page.waitForSelector('[data-opening-start], .lesson-body, .lesson-shell, .daily-limit, .completion', { timeout });
  if (await start.count()) await start.click();
}
/* Shared helpers for the end-to-end scripts: they answer questions through the real UI using the
 * dev build's answer hooks (window.__phylingo and data-answer / data-num attributes). */

/** Answers the question currently shown in the lesson player. */
async function answerCurrent(page, correct = true) {
  const prompt = (await page.locator('.question-prompt').textContent()).trim();
  // v8: several questions share a prompt ("Complete the sentence."), so prefer the current lesson's
  // question and, for fill questions, the one whose sentence is on screen.
  const lessonId = (new URL(page.url()).pathname.match(/\/lesson\/([^/?#]+)/) || [])[1] || null;
  const body = (await page.locator('.lesson-body').innerText().catch(() => '')).replace(/\s+/g, ' ');
  const q = await page.evaluate(([p, lid, text]) => {
    const own = lid ? window.__phylingo.lessons.filter((l) => l.id === lid).flatMap((l) => l.questions) : [];
    const all = [...own, ...window.__phylingo.lessons.flatMap((l) => l.questions), ...window.__phylingo.units.flatMap((u) => u.challenge || [])];
    // Subscripts and superscripts are typeset on screen (x_cm shows as x with a small cm), so compare without markup too.
    const flat = (s) => s.replace(/[_^{}]/g, '').replace(/\s+/g, '');
    let same = all.filter((x) => x.prompt === p);
    if (!same.length) same = all.filter((x) => flat(x.prompt) === flat(p));
    const words = (s) => s.replace(/\*\*/g, '').split('___')[0].replace(/[_^{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 25);
    return same.find((x) => x.type !== 'fill' || text.includes(words(x.sentence))) || same[0] || null;
  }, [prompt, lessonId, body]);
  if (!q) throw new Error('question not found: ' + prompt);
  const step = page.locator('.lesson-body');
  switch (q.type) {
    case 'mcq': case 'formula': case 'graph': {
      const want = q.options[correct ? q.answer : (q.answer + 1) % q.options.length];
      const btns = step.locator('.choices .choice');
      for (let i = 0; i < (await btns.count()); i++) if ((await btns.nth(i).locator('span').nth(1).textContent()).replace(/\s+/g, '') === want.replace(/[_^{}]/g, '').replace(/\s+/g, '')) { await btns.nth(i).click(); break; }
      break;
    }
    case 'tiles': {
      // v10: tap the tiles in order (the bank shows each tile's text in data-tile).
      const want = correct ? q.tiles : [...q.tiles].reverse();
      for (const tile of want) await step.locator(`.tile-bank .tile:not(.used)[data-tile="${tile.replace(/"/g, '\\"')}"]`).first().click();
      break;
    }
    case 'pickgraph':
      await step.locator(`.pick-graph[data-graph="${correct ? q.answer : (q.answer + 1) % q.graphs.length}"]`).click();
      break;
    case 'arrow':
      await step.locator(`.force-arrow[data-arrow="${correct ? q.answer : (q.answer + 1) % q.arrows.length}"]`).click();
      break;
    case 'spot':
      await step.locator('.spot-line').nth(correct ? q.answer : (q.answer + 1) % q.lines.length).click();
      break;
    case 'truefalse':
      // True is always the first button, False the second (in any interface language).
      await step.locator('.choice').nth((correct ? q.answer : !q.answer) ? 0 : 1).click();
      break;
    case 'fill': case 'numeric':
      await step.locator('.number-input').fill(String(correct ? q.answer : q.answer * 3 + 7));
      break;
    case 'order': {
      const order = correct ? q.items : [...q.items].reverse();
      // Formulas are typeset on screen: x_initial shows as x with a subscript, so match the visible text.
      const visible = (t) => t.replace(/_\{([^}]*)\}/g, '$1').replace(/_/g, '').replace(/\^(-?\d+)/g, '$1');
      for (const item of order) await step.locator('.match-item', { hasText: visible(item) }).first().click();
      break;
    }
    case 'match': {
      const lefts = step.locator('.match-grid > div').nth(0).locator('.choice');
      const rights = step.locator('.match-grid > div').nth(1).locator('.choice');
      for (let i = 0; i < q.pairs.length; i++) {
        await lefts.nth(i).click();
        const target = q.pairs[correct ? i : (i + 1) % q.pairs.length].right;
        const squash = (t) => t.replace(/\s+/g, '');
        // Prefer an exact match, so a target such as "20 N" never lands on "120 N".
        const texts = [];
        for (let j = 0; j < (await rights.count()); j++) texts.push(squash(await rights.nth(j).textContent()));
        let k = texts.findIndex((t) => t === squash(target));
        if (k < 0) k = texts.findIndex((t) => t.endsWith(squash(target)));
        if (k >= 0) await rights.nth(k).click();
      }
      break;
    }
  }
  // The footer button is "Check" while a question is open (any interface language).
  const btn = page.locator('.lesson-footer .footer-btn');
  if (await btn.isDisabled()) throw new Error(`Check disabled for ${q.id} (${q.type})`);
  await btn.click();
  // The footer button ignores taps for half a second after Check (anti double-tap), like a person would wait.
  await page.waitForTimeout(520);
  return q;
}

/** Plays whatever session is open (lesson, practice, unit) to its completion screen. */
async function playSession(page, { wrongOn = [] } = {}) {
  await passOpening(page);
  await page.waitForSelector('.lesson-body');
  const types = new Set();
  let qn = 0;
  for (let guard = 0; guard < 200; guard++) {
    // v10: a full-screen celebration comes first; a tap skips it.
    if (await page.locator('[data-celebrate]').count()) {
      await page.locator('[data-celebrate]').click();
      continue;
    }
    if (await page.locator('.completion').count()) return types;
    if ((await page.locator('.question-prompt').count()) && !(await page.locator('.feedback').count())) {
      const retry = await page.locator('.badge', { hasText: 'Second chance' }).count();
      const q = await answerCurrent(page, retry ? true : !wrongOn.includes(qn));
      types.add(q.type);
      qn++;
    }
    await page.locator('.footer-btn').click();
    await page.waitForTimeout(60);
  }
  throw new Error('session did not finish');
}

/** Answers every unanswered lab question card on screen using the dev data attributes. */
async function answerLabQuestions(page, wrongFirst = false) {
  // Re-scan after every answer: some screens replace an answered card (project design tasks).
  let answered = 0;
  for (let guard = 0; guard < 40; guard++) {
    const cards = page.locator('.lab-question');
    let card = null;
    for (let i = 0; i < (await cards.count()); i++) {
      if (!(await cards.nth(i).locator('.lab-feedback').count())) {
        card = cards.nth(i);
        break;
      }
    }
    if (!card) break;
    const wrong = wrongFirst && answered === 0;
    const answer = await card.getAttribute('data-answer');
    const num = await card.getAttribute('data-num');
    if (num !== null) await card.locator('.number-input').fill(wrong ? String(Number(num) * 5 + 3) : num);
    else {
      const choices = card.locator('.choice');
      let clicked = false;
      for (let j = 0; j < (await choices.count()); j++) {
        const text = (await choices.nth(j).locator(':scope > span').last().textContent()).trim();
        if ((text === answer) !== wrong) {
          await choices.nth(j).click();
          clicked = true;
          break;
        }
      }
      if (!clicked) throw new Error('no option matched: ' + answer);
    }
    await card.getByRole('button', { name: 'Check' }).click();
    answered++;
    await page.waitForTimeout(80);
  }
  return answered;
}

module.exports = {
  passOpening, answerCurrent, playSession, answerLabQuestions };
