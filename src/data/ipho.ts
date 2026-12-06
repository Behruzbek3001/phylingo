import type { OlyTopic } from './olympiad';

/**
 * Real International Physics Olympiad papers (v6). Everything here was checked against the
 * official sources on 23 November 2026:
 *   - the IPhO archive, www.ipho-new.org/documentations → "Past IPhO problems and solutions" →
 *     "IPhO 2016 (Switzerland)" (download 671: answer sheets T1, E1, E2; solution/marking schemes
 *     T2, T3; general instructions with the exam dates and totals);
 *   - the host's page, science.olympiad.ch/en/ipho2016 (11–17 July 2016, University of Zurich).
 * Titles, dates, points and the part structure are copied from those documents. The 2016 archive
 * does not contain the problem statements, so PhyLingo does not reproduce or paraphrase them.
 *
 * Add further years the same way: verified entries only, with their sources.
 */
export interface IphoPart {
  id: string;
  points: number;
}
export interface IphoSection {
  id: string;
  title: string;
  points: number;
  parts: IphoPart[];
}
export interface IphoPaper {
  id: string;
  year: number;
  edition: number;
  host: string;
  exam: 'theory' | 'experimental';
  code: string;
  title: string;
  /** Exam date (ISO). */
  date: string;
  points: number;
  topics: OlyTopic[];
  sections: IphoSection[];
}
export interface IphoSource {
  label: string;
  url: string;
  note: string;
}

const P = (id: string, points: number): IphoPart => ({ id, points });

export const IPHO_SOURCES: Record<number, { archive: IphoSource; host: IphoSource; contents: string; statementsInArchive: boolean }> = {
  2016: {
    archive: {
      label: 'IPhO archive: IPhO 2016 (Switzerland)',
      url: 'https://www.ipho-new.org/download/671/',
      note: 'Official IPhO archive (ipho-new.org → Documentations → Past IPhO problems and solutions)',
    },
    host: {
      label: 'IPhO 2016 organisers (Swiss Science Olympiad)',
      url: 'https://science.olympiad.ch/en/ipho2016',
      note: '47th IPhO, University of Zurich, 11–17 July 2016',
    },
    contents: 'Answer sheets for T1, E1 and E2; official solutions and marking schemes for T2 and T3; general instructions.',
    statementsInArchive: false,
  },
};

export const IPHO_PAPERS: IphoPaper[] = [
  {
    id: 'ipho2016-e1',
    year: 2016,
    edition: 47,
    host: 'Zürich, Switzerland',
    exam: 'experimental',
    code: 'E1',
    title: 'Electrical conductivity in two dimensions',
    date: '2016-07-12',
    points: 10,
    topics: ['em'],
    sections: [
      { id: 'A', title: 'Four-point-probe (4PP) measurements', points: 1.2, parts: [P('A.1', 0.6), P('A.2', 0.2), P('A.3', 0.4)] },
      { id: 'B', title: 'Sheet resistivity', points: 0.3, parts: [P('B.1', 0.3)] },
      { id: 'C', title: 'Measurements for different sample dimensions', points: 3.2, parts: [P('C.1', 3), P('C.2', 0.2)] },
      { id: 'D', title: 'Geometrical correction factor', points: 1.9, parts: [P('D.1', 1.0), P('D.2', 0.9)] },
      {
        id: 'E',
        title: 'The silicon wafer and the van der Pauw-method',
        points: 3.4,
        parts: [P('E.1', 0.4), P('E.2', 0.4), P('E.3', 0.2), P('E.4', 0.1), P('E.5', 0.6), P('E.6', 0.6), P('E.7', 0.5), P('E.8', 0.4), P('E.9', 0.1), P('E.10', 0.1)],
      },
    ],
  },
  {
    id: 'ipho2016-e2',
    year: 2016,
    edition: 47,
    host: 'Zürich, Switzerland',
    exam: 'experimental',
    code: 'E2',
    title: 'Jumping Beads',
    date: '2016-07-12',
    points: 10,
    topics: ['mechanics', 'thermo'],
    sections: [
      { id: 'A', title: 'Critical excitation amplitude', points: 3.3, parts: [P('A.1', 1.2), P('A.2', 1.1), P('A.3', 1.0)] },
      { id: 'B', title: 'Calibration', points: 3.2, parts: [P('B.1', 0.5), P('B.2', 0.8), P('B.3', 1.0), P('B.4', 0.8), P('B.5', 0.1)] },
      { id: 'C', title: 'Critical exponent', points: 3.5, parts: [P('C.1', 1.1), P('C.2', 1.0), P('C.3', 1.4)] },
    ],
  },
  {
    id: 'ipho2016-t1',
    year: 2016,
    edition: 47,
    host: 'Zürich, Switzerland',
    exam: 'theory',
    code: 'T1',
    title: 'Two Problems in Mechanics',
    date: '2016-07-14',
    points: 10,
    topics: ['mechanics'],
    sections: [
      { id: 'A', title: 'The Hidden Disk', points: 3.5, parts: [P('A.1', 0.8), P('A.2', 0.5), P('A.3', 0.4), P('A.4', 0.7), P('A.5', 1.1)] },
      { id: 'B', title: 'Rotating Space Station', points: 6.5, parts: [P('B.1', 0.5), P('B.2', 0.2), P('B.3', 0.6), P('B.4', 0.8), P('B.5', 0.3), P('B.6', 1.1), P('B.7', 1.3), P('B.8', 1.7)] },
    ],
  },
  {
    id: 'ipho2016-t2',
    year: 2016,
    edition: 47,
    host: 'Zürich, Switzerland',
    exam: 'theory',
    code: 'T2',
    title: 'Nonlinear Dynamics in Electric Circuits',
    date: '2016-07-14',
    points: 10,
    topics: ['em'],
    sections: [
      { id: 'A', title: 'Stationary states and instabilities', points: 3, parts: [P('A.1', 0.4), P('A.2', 1), P('A.3', 0.6), P('A.4', 1)] },
      { id: 'B', title: 'Bistable non-linear elements in physics and engineering: radio transmitter', points: 5, parts: [P('B.1', 1.8), P('B.2', 1.9), P('B.3', 0.7), P('B.4', 0.6)] },
      { id: 'C', title: 'Bistable non-linear elements in biology: neuristor', points: 2, parts: [P('C.1', 1.2), P('C.2', 0.6), P('C.3', 0.2)] },
    ],
  },
  {
    id: 'ipho2016-t3',
    year: 2016,
    edition: 47,
    host: 'Zürich, Switzerland',
    exam: 'theory',
    code: 'T3',
    title: 'Large Hadron Collider',
    date: '2016-07-14',
    points: 10,
    topics: ['modern', 'em'],
    sections: [
      { id: 'A', title: 'LHC Accelerator', points: 6, parts: [P('A.1', 0.7), P('A.2', 0.8), P('A.3', 1.0), P('A.4', 1.0), P('A.5', 1.0), P('A.6', 1.5)] },
      { id: 'B', title: 'Particle identification', points: 4, parts: [P('B.1', 0.8), P('B.2', 0.7), P('B.3', 1.7), P('B.4', 0.8)] },
    ],
  },
];

export const getIphoPaper = (id: string) => IPHO_PAPERS.find((p) => p.id === id);
export const iphoParts = (p: IphoPaper) => p.sections.flatMap((s) => s.parts);
