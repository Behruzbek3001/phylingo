import { core } from './uz/core';
import { lab } from './uz/lab';
import { pages } from './uz/pages';
import { titles } from './uz/titles';
import { content } from './uz/content';
import { dynamic } from './uz/dynamic';
import { v3a } from './uz/v3a';
import { v3b } from './uz/v3b';
import { v3c } from './uz/v3c';
import { live } from './uz/live';
import { v4 } from './uz/v4';
import { v4b } from './uz/v4b';
import { lab4 } from './uz/lab4';
import { lab4b } from './uz/lab4b';
import { lab4c } from './uz/lab4c';
import { piko } from './uz/piko';
import { v4titles } from './uz/v4titles';
import { v5 } from './uz/v5';
import { v6 } from './uz/v6';
import { olympiad } from './uz/olympiad';
import { v7 } from './uz/v7';
import { v9 } from './uz/v9';
import { v10 } from './uz/v10';
import { NEW_V8_LESSONS } from '../data/courses/v8';

/**
 * Uzbek (Latin script) translations, keyed by the English source string.
 * Formulas, variable symbols and SI unit symbols are deliberately never translated.
 * Coverage is enforced by tests/i18n.test.ts.
 */
// v3 dictionaries go first so the earlier, established translations win on any overlap.
/** v8 new lessons carry their own Uzbek title, tagline, opening question, hook and teaser. */
const v8Lessons: Record<string, string> = Object.fromEntries(
  NEW_V8_LESSONS.flatMap((n) => [
    [n.lesson.title, n.title],
    [n.lesson.tagline, n.tagline],
    [n.prediction.en, n.prediction.uz],
    ...(n.lesson.hook && n.uz.hk ? [[n.lesson.hook, n.uz.hk]] : []),
    ...(n.lesson.teaser && n.uz.tz ? [[n.lesson.teaser, n.uz.tz]] : []),
  ]),
);

export const UZ: Record<string, string> = { ...v8Lessons, ...v10, ...v9, ...v7, ...olympiad, ...v6, ...v5, ...lab4, ...lab4b, ...lab4c, ...piko, ...v4titles, ...v4b, ...v4, ...live, ...v3a, ...v3b, ...v3c, ...dynamic, ...core, ...lab, ...pages, ...titles, ...content };
