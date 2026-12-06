import type { Question } from '../../../types';
import type { QPack } from '../../../i18n/content/pack';

/**
 * v8: unit-challenge questions for units added in v8. Each is anchored to a lesson (it goes to
 * whichever unit holds that lesson) and carries its Uzbek translation alongside.
 */
export interface V8Challenge {
  lessonId: string;
  question: Question;
  uz: QPack;
}

export const V8_CHALLENGES: V8Challenge[] = [
  {
    lessonId: 's-stress',
    question: {
      id: 'ch-s6-spot',
      type: 'spot',
      prompt: 'A student finds the stress in a steel wire of cross-sectional area 2.0 mm² holding a 400 N load. Which line is wrong?',
      lines: ['Stress = force ÷ cross-sectional area', 'Area = 2.0 mm² = 2.0 × 10⁻⁶ m²', 'Stress = 400 × 2.0 × 10⁻⁶ = 8.0 × 10⁻⁴ Pa', 'The stress is very large because the wire is so thin'],
      answer: 2,
      explanation: 'Divide, do not multiply: 400 / (2.0 × 10⁻⁶) = 2.0 × 10⁸ Pa. A thin wire carrying a big load has a huge stress, as line 4 says.',
      hint: 'Stress = F / A.',
    },
    uz: {
      p: 'Oʻquvchi 400 N yukni ushlab turgan, koʻndalang kesim yuzasi 2.0 mm² boʻlgan poʻlat simdagi kuchlanishni topadi. Qaysi qator notoʻgʻri?',
      lines: ['Kuchlanish = kuch ÷ koʻndalang kesim yuzasi', 'Yuza = 2.0 mm² = 2.0 × 10⁻⁶ m²', 'Kuchlanish = 400 × 2.0 × 10⁻⁶ = 8.0 × 10⁻⁴ Pa', 'Sim juda ingichka boʻlgani uchun kuchlanish juda katta'],
      e: 'Koʻpaytirish emas, boʻlish kerak: 400 / (2.0 × 10⁻⁶) = 2.0 × 10⁸ Pa. 4-qatorda aytilganidek, katta yuk koʻtarayotgan ingichka simda kuchlanish ulkan.',
      h: 'Kuchlanish = F / A.',
    },
  },
];
