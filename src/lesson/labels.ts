import type { ErrorClass } from '../types';

export const ERROR_CLASS_LABEL: Record<ErrorClass, string> = {
  conceptual: 'Concept',
  formula: 'Formula choice',
  algebra: 'Method / algebra',
  calculation: 'Calculation',
  unit: 'Units',
  sign: 'Sign / direction',
  graph: 'Graph reading',
  substitution: 'Substitution',
  vector: 'Vectors',
  unclassified: 'Needs review',
};

/** What to do about each kind of mistake. */
export const ERROR_CLASS_ADVICE: Record<ErrorClass, string> = {
  conceptual: 'Re-read the explanation, then explain the idea in your own words before retrying.',
  formula: 'List what you know and what you need; pick the formula that links exactly those quantities.',
  algebra: 'Write every rearrangement step on its own line and check it by substituting numbers.',
  calculation: 'The method was right. Redo the arithmetic slowly and estimate the size of the answer first.',
  unit: 'Convert every quantity to SI units before substituting, and write the units in each line.',
  sign: 'Choose a positive direction at the start and keep signs attached to every quantity.',
  graph: 'Read the axis labels first, then decide whether you need a value, a slope or an area.',
  substitution: 'Check each number against the symbol it replaces, including what the symbol is measured from.',
  vector: 'Draw the vectors tip-to-tail. Direction matters as much as size.',
  unclassified: 'Compare your working with the solution line by line to find where they part.',
};
