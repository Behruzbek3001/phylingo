import type { ExperimentTrial, McqQuestion, Question } from '../types';

export interface Column {
  key: string;
  label: string;
  unit: string;
  digits?: number;
  /** Custom cell text, e.g. to show "TIR" instead of a sentinel value. */
  format?: (v: number) => string;
}

export type LabCategory = 'Motion' | 'Forces' | 'Energy and Momentum' | 'Statics and Rotation' | 'Oscillations and Waves' | 'Electricity' | 'Optics' | 'Fluids and Heat' | 'Atoms and Nuclei' | 'Gravitation and Space';

export interface ExperimentDef {
  id: string;
  title: string;
  tagline: string;
  category: LabCategory;
  difficulty: 1 | 2 | 3;
  minutes: number;
  color: string;
  icon: string;
  /** Added in v2 (shown as "New" in the catalog). */
  isNew?: boolean;
  objective: string;
  intro: string[];
  formulas: { expr: string; meaning: string }[];
  assumptions: string[];
  instructions: { change: string; observe: string; record: string; compare: string; conclude: string };
  hypothesis: Pick<McqQuestion, 'prompt' | 'options' | 'answer' | 'explanation'>;
  columns: Column[];
  /** Independent variable: at least three different values must be recorded. */
  vary: { key: string; label: string };
  /** Dependent variable plotted against it in the analysis. */
  measure: { key: string; label: string };
  minTrials: number;
  /** Extra condition a trial must meet to count, with the reason shown when it does not. */
  trialRule?: { test: (v: Record<string, number>) => boolean; message: string };
  /** Questions built from the student's own recorded data. */
  analysis: (trials: ExperimentTrial[]) => Question[];
  conclusion: Pick<McqQuestion, 'prompt' | 'options' | 'answer' | 'explanation'>;
  assessment: Question[];
  relatedLessons: string[];
  tryThis: string[];
  /** “Where is this used?” — one or two sentences on real-world uses. */
  uses: string;
  /** v7: an extension study for Plus or Pro (checked against the server's entitlement). Core labs have none. */
  tier?: 'plus' | 'pro';
  /** v7: the lessons this extension deepens. */
  extensionOf?: string[];
}
