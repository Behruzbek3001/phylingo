import type { ContentPack } from '../pack';
import { foundations } from './foundations';
import { mechanics1 } from './mechanics1';
import { mechanics2 } from './mechanics2';
import { statics1 } from './statics1';
import { statics2 } from './statics2';
import { waves1 } from './waves1';
import { waves2 } from './waves2';
import { electricity } from './electricity';
import { advanced1 } from './advanced1';
import { advanced2 } from './advanced2';
import { aerospace } from './aerospace';
import { extra3a } from './extra3a';
import { extra3b } from './extra3b';
import { questions } from './questions';
import { projects } from './projects';
import { experiments1 } from './experiments1';
import { experiments2 } from './experiments2';
import { experimentsV4a } from './experiments-v4a';
import { experimentsV4b } from './experiments-v4b';
import { experimentsV4c } from './experiments-v4c';
import { experimentsV7 } from './experiments-v7';
import { formulas } from './formulas';
import { v4Foundations, v4FoundationsQuestions } from './v4-foundations';
import { v4MechanicsA, v4MechanicsAQuestions } from './v4-mechanics-a';
import { v4MechanicsB } from './v4-mechanics-b';
import { v4MechanicsC, v4MechanicsCQuestions } from './v4-mechanics-c';
import { v4MechanicsD, v4MechanicsDQuestions } from './v4-mechanics-d';
import { v4MechanicsE } from './v4-mechanics-e';
import { v4MechanicsF, v4MechanicsFQuestions } from './v4-mechanics-f';
import { v4Statics, v4StaticsQuestions } from './v4-statics';
import { v4Waves, v4WavesQuestions } from './v4-waves';
import { v4Electricity, v4ElectricityQuestions } from './v4-electricity';
import { v4Advanced, v4AdvancedQuestions } from './v4-advanced';
import { v4Aerospace, v4AerospaceQuestions } from './v4-aerospace';

import { NEW_V8_LESSONS, V8_BANKS, V8_CHALLENGES } from '../../../data/courses/v8';
import { TAP_UZ } from '../../../data/tapQuestions';
import '../../../data/curriculum';
import { V9_CHALLENGES } from '../../../data/courses/v9';

const v8Lessons = (lessons: ContentPack['lessons']): ContentPack['lessons'] => {
  const out = { ...lessons };
  for (const n of NEW_V8_LESSONS) out[n.lesson.id] = n.uz;
  for (const b of V8_BANKS) if (out[b.lessonId]) out[b.lessonId] = { ...out[b.lessonId], q: { ...out[b.lessonId].q, ...b.uz } };
  // v10: the tap-to-answer questions made from each lesson's formulas.
  for (const [id, qs] of Object.entries(TAP_UZ)) if (out[id]) out[id] = { ...out[id], q: { ...out[id].q, ...qs } };
  return out;
};

/** Uzbek learning content. Loaded on demand as its own chunk. */
export const UZ_CONTENT: ContentPack = {
  lessons: v8Lessons({ ...foundations, ...mechanics1, ...mechanics2, ...statics1, ...statics2, ...waves1, ...waves2, ...electricity, ...advanced1, ...advanced2, ...aerospace, ...extra3a, ...extra3b, ...v4Foundations, ...v4MechanicsA, ...v4MechanicsB, ...v4MechanicsC, ...v4MechanicsD, ...v4MechanicsE, ...v4MechanicsF, ...v4Statics, ...v4Waves, ...v4Electricity, ...v4Advanced, ...v4Aerospace }),
  questions: { ...questions, ...v4FoundationsQuestions, ...v4MechanicsAQuestions, ...v4MechanicsCQuestions, ...v4MechanicsDQuestions, ...v4MechanicsFQuestions, ...v4StaticsQuestions, ...v4WavesQuestions, ...v4ElectricityQuestions, ...v4AdvancedQuestions, ...v4AerospaceQuestions, ...Object.fromEntries([...V8_CHALLENGES, ...V9_CHALLENGES].map((c) => [c.question.id, c.uz])) },
  experiments: { ...experiments1, ...experiments2, ...experimentsV4a, ...experimentsV4b, ...experimentsV4c, ...experimentsV7 },
  formulas,
  projects,
};
