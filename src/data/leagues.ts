import { hashString, mulberry32 } from '../utils/random';
import { weekProgressFraction } from '../utils/date';

export interface League {
  name: string;
  color: string;
}

/** Leagues climb from the subatomic to the cosmic. */
export const LEAGUES: League[] = [
  { name: 'Quark', color: '#a16207' },
  { name: 'Electron', color: '#0e7490' },
  { name: 'Proton', color: '#b91c1c' },
  { name: 'Atom', color: '#7c3aed' },
  { name: 'Molecule', color: '#15803d' },
  { name: 'Planet', color: '#1d4ed8' },
  { name: 'Star', color: '#ca8a04' },
  { name: 'Nebula', color: '#be185d' },
  { name: 'Galaxy', color: '#334155' },
];

export const GROUP_SIZE = 20;
export const PROMOTE_TOP = 5;
export const DEMOTE_BOTTOM = 4;

const FIRST = ['Amara', 'Leo', 'Sofia', 'Kenji', 'Zara', 'Mateo', 'Aisha', 'Noah', 'Priya', 'Lucas', 'Elif', 'Omar', 'Mei', 'Jonas', 'Ines', 'Tariq', 'Hana', 'Felix', 'Nadia', 'Ravi', 'Chloe', 'Diego', 'Yara', 'Arjun', 'Lena', 'Kofi', 'Sara', 'Ivan', 'Aiko', 'Malik', 'Freya', 'Bilal', 'Rosa', 'Emre', 'Nia', 'Tomas'];
const LAST = ['K.', 'M.', 'S.', 'T.', 'R.', 'A.', 'B.', 'N.', 'L.', 'D.', 'H.', 'O.', 'P.', 'V.', 'Y.', 'Z.'];
const GLYPHS = ['λ', 'Ω', 'π', 'Δ', 'μ', 'Σ', 'φ', 'θ', 'ψ', 'ε', 'ρ', 'ω'];
const COLORS = ['#0f766e', '#2563eb', '#b45309', '#7c3aed', '#db2777', '#ca8a04', '#15803d', '#dc2626', '#0891b2'];

export interface Rival {
  id: string;
  name: string;
  glyph: string;
  color: string;
  weeklyXp: number;
  totalXp: number;
  streak: number;
  lessons: number;
  isYou?: boolean;
}

/**
 * Sample learners for the league table. They are generated deterministically from the week id
 * so the table is stable across reloads. A cloud backend would replace this with real users.
 */
export function generateRivals(weekId: string, league: number, fraction = weekProgressFraction()): Rival[] {
  const rand = mulberry32(hashString(`${weekId}:${league}`));
  const rivals: Rival[] = [];
  const used = new Set<string>();
  for (let i = 0; i < GROUP_SIZE - 1; i++) {
    let name = '';
    do {
      name = `${FIRST[Math.floor(rand() * FIRST.length)]} ${LAST[Math.floor(rand() * LAST.length)]}`;
    } while (used.has(name));
    used.add(name);
    // Activity varies: some learners barely play, some grind.
    const intensity = rand() ** 1.6;
    // Scaled to v2 XP values (a lesson earns 20–35 XP).
    const weeklyTarget = Math.round((70 + league * 40) * (0.2 + intensity * 4));
    // Each learner progresses through the week along their own curve.
    const curve = 0.7 + rand() * 0.8;
    const weeklyXp = Math.round(weeklyTarget * Math.min(1, fraction ** curve));
    const totalXp = Math.round(weeklyTarget * (4 + rand() * 40) + league * 300);
    rivals.push({
      id: `rival-${i}`,
      name,
      glyph: GLYPHS[Math.floor(rand() * GLYPHS.length)],
      color: COLORS[Math.floor(rand() * COLORS.length)],
      weeklyXp,
      totalXp,
      streak: Math.floor(rand() * rand() * 120),
      lessons: Math.min(41, Math.round(totalXp / 30)),
    });
  }
  return rivals;
}
