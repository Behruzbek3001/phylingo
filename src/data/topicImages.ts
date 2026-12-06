/**
 * One real-world photograph per course, shown where a lesson opens so the student sees where this
 * physics happens. All are from Wikimedia Commons; licence and author were read from each file's
 * page on 24 November 2026 and are shown under the photo. Images are re-encoded (16:9 crop,
 * 1200 px and 600 px WebP) in public/images/topics/ — "cropped and resized" is part of the credit,
 * as the CC licences require changes to be indicated.
 *
 * AI illustrations (kind 'ai-illustration') were generated for PhyLingo with the owner's approval
 * and are labelled "AI illustration" on the credits page. Learner-facing pictures carry no credit
 * strip; every credit is listed on /credits.
 */
export interface TopicImage {
  id: string;
  courseId: string;
  /** Units this picture belongs to; without it, the course's default picture. */
  unitIds?: string[];
  src: string;
  small: string;
  /** English alt text (Uzbek comes from the interface dictionary). */
  alt: string;
  /** Where in the world this physics happens (shown as the caption). */
  caption: string;
  author: string;
  licence: string;
  licenceUrl: string | null;
  /** Where the original lives; null for illustrations made for PhyLingo. */
  sourceUrl: string | null;
  kind: 'photo' | 'ai-illustration' | 'diagram';
  /** IPhO papers this picture belongs to. */
  paperIds?: string[];
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const TOPIC_IMAGES: TopicImage[] = [
  {
    id: 'foundations-ramp',
    courseId: 'foundations',
    unitIds: ['foundations-u1'],
    src: '/images/openings/foundations-u1.webp',
    small: '/images/openings/foundations-u1-600.webp',
    alt: 'A student in safety glasses holds a small ball at the top of a wooden ramp, with a stopwatch and an open notebook on the bench',
    caption: 'Test an idea by measuring it — more than once.',
    author: 'PhyLingo',
    licence: 'Made for PhyLingo',
    licenceUrl: null,
    sourceUrl: null,
    kind: 'ai-illustration',
  },
  {
    id: 'electricity-balloon',
    courseId: 'electricity',
    unitIds: ['electricity-u1'],
    src: '/images/openings/electricity-u1.webp',
    small: '/images/openings/electricity-u1-600.webp',
    alt: 'A pink balloon held just above a person’s head, with strands of hair rising up towards it',
    caption: 'Rubbing moves charge from one object to another.',
    author: 'PhyLingo',
    licence: 'Made for PhyLingo',
    licenceUrl: null,
    sourceUrl: null,
    kind: 'ai-illustration',
  },
  {
    id: 'foundations',
    courseId: 'foundations',
    src: '/images/topics/foundations.webp',
    small: '/images/topics/foundations-600.webp',
    alt: 'A digital caliper with its jaws closed on a small metal part, reading 11.58 mm',
    caption: 'Every measurement starts with a scale and an uncertainty.',
    author: 'Jacek Halicki',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: commons('2020_Suwmiarka_cyfrowa.jpg'),
    kind: 'photo',
  },
  {
    id: 'mechanics',
    courseId: 'mechanics',
    src: '/images/topics/mechanics.webp',
    small: '/images/topics/mechanics-600.webp',
    alt: 'A green roller-coaster track with two vertical loops against a pale sky',
    caption: 'A loop is speed, height and force working together.',
    author: 'ThrillZing',
    licence: 'CC BY 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
    sourceUrl: commons('A_Laser_train_in_the_first_vertical_loop_at_Dorney_Park,_July_2001_-_ThrillZing.jpg'),
    kind: 'photo',
  },
  {
    id: 'statics',
    courseId: 'statics',
    src: '/images/topics/statics.webp',
    small: '/images/topics/statics-600.webp',
    alt: 'The Millau Viaduct, a cable-stayed bridge on tall piers, crossing a green valley above the village of Creissels',
    caption: 'Every pier and cable of a bridge is a balance of forces and moments.',
    author: 'Stefan Krause, Germany',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: commons('Creissels_et_Viaduct_de_Millau.jpg'),
    kind: 'photo',
  },
  {
    id: 'waves-prism',
    courseId: 'waves',
    unitIds: ['waves-u4'],
    src: '/images/topics/waves.webp',
    small: '/images/topics/waves-600.webp',
    alt: 'Bands of red, yellow and green light spread across a wall after sunlight passed through a glass prism',
    caption: 'Glass bends each colour by a different amount.',
    author: 'Pittigrilli',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: commons('Light_spectrum_on_a_wall_caused_by_sunlight_going_through_prism_and_then_through_handmade_glass.jpg'),
    kind: 'photo',
  },
  {
    id: 'electricity',
    courseId: 'electricity',
    src: '/images/topics/electricity.webp',
    small: '/images/topics/electricity-600.webp',
    alt: 'A lightning bolt striking down over the New York skyline on a grey evening',
    caption: 'Lightning is a current of tens of thousands of amperes.',
    author: 'Hermann Luyken',
    licence: 'CC BY-SA 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: commons('2008.06.07.202332_Lightning_Empire_State_NYC.jpg'),
    kind: 'photo',
  },
  {
    id: 'advanced-balloons',
    courseId: 'advanced',
    unitIds: ['advanced-u4', 'advanced-u7'],
    src: '/images/topics/advanced.webp',
    small: '/images/topics/advanced-600.webp',
    alt: 'Three colourful hot-air balloons rising into a clear blue sky',
    caption: 'Warm air is less dense, so the balloon rises.',
    author: 'Keith Pomakis',
    licence: 'CC BY-SA 2.5',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    sourceUrl: commons('Balloons_at_the_Gatineau_Hot_Air_Balloon_Festival.jpg'),
    kind: 'photo',
  },
  {
    id: 'aerospace-iss',
    courseId: 'aerospace',
    unitIds: ['aerospace-u2', 'aerospace-u4'],
    src: '/images/topics/aerospace.webp',
    small: '/images/topics/aerospace-600.webp',
    alt: 'The International Space Station with its long solar panels, above the blue Earth',
    caption: 'The station is always falling — and always missing the Earth.',
    author: 'NASA / Crew of STS-132',
    licence: 'Public domain',
    licenceUrl: null,
    sourceUrl: commons('International_Space_Station_after_undocking_of_STS-132.jpg'),
    kind: 'photo',
  },
  {
    id: 'waves-ripple',
    courseId: 'waves',
    src: '/images/topics/ripple.webp',
    small: '/images/topics/ripple-600.webp',
    alt: 'Circular ripples spreading from two sources in a ripple tank and overlapping between them',
    caption: 'Find both sources, then trace where their ripples meet.',
    author: 'Armedblowfish',
    licence: 'BSD',
    licenceUrl: 'https://opensource.org/licenses/bsd-license.php',
    sourceUrl: commons('Two-point-interference-ripple-tank.JPG'),
    kind: 'photo',
  },
  {
    id: 'advanced-tea',
    courseId: 'advanced',
    src: '/images/topics/teaman.webp',
    small: '/images/topics/teaman-600.webp',
    alt: 'Hot tea being poured from a white teapot into a small cup held outdoors on a cool day',
    caption: 'Which objects exchange energy, and what sets the final temperature?',
    author: 'Shixart1985',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: commons('A_man_dressed_in_a_dark_coat_and_black_hat_pours_tea_from_a_white_teapot_into_a_cup_on_a_balcony.jpg'),
    kind: 'photo',
  },
  {
    // v11: the Rocket Propulsion unit had the wind-tunnel photo, which has nothing to do with thrust.
    id: 'aerospace-launch',
    courseId: 'aerospace',
    unitIds: ['aerospace-u1'],
    src: '/images/topics/rocket.webp',
    small: '/images/topics/rocket-600.webp',
    alt: 'A Falcon 9 rocket climbing on a bright flame, above white clouds of steam at the launch pad by the sea',
    caption: 'The rocket pushes gas down; the gas pushes the rocket up.',
    author: 'NASA / Bill Ingalls (photo NHQ201805220019)',
    licence: 'Public domain',
    licenceUrl: null,
    sourceUrl: commons('GRACE-FO_Launch_(NHQ201805220019).jpg'),
    kind: 'photo',
  },
  {
    id: 'aerospace-tunnel',
    courseId: 'aerospace',
    src: '/images/topics/tunnel.webp',
    small: '/images/topics/tunnel-600.webp',
    alt: 'A full-scale light aircraft model in a large NASA wind tunnel, with wool tufts on the wing to show the airflow',
    caption: 'Tufts on the wing show which way the air is flowing.',
    author: 'NASA Langley Research Center (photo L-81-7333)',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0',
    sourceUrl: commons('Cave-of-the-winds_NASA_L-81-7333.jpg'),
    kind: 'photo',
  },
  {
    id: 'ipho-lhc',
    courseId: 'ipho',
    paperIds: ['ipho2016-t3'],
    src: '/images/topics/lhc.webp',
    small: '/images/topics/lhc-600.webp',
    alt: 'The Large Hadron Collider tunnel at CERN, with the long blue cryostats of the dipole magnets along the wall',
    caption: 'Superconducting dipole magnets bend the proton beams around the ring.',
    author: 'alpinethread',
    licence: 'CC BY-SA 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    sourceUrl: commons('LHC_dipole_magnets.jpg'),
    kind: 'photo',
  },
];

/** A unit's own picture if it has one, otherwise the course's default picture. */
export const topicImage = (courseId: string | undefined, unitId?: string) =>
  TOPIC_IMAGES.find((x) => x.courseId === courseId && !!unitId && x.unitIds?.includes(unitId)) ?? TOPIC_IMAGES.find((x) => x.courseId === courseId && !x.unitIds && !x.paperIds);
export const paperImage = (paperId: string) => TOPIC_IMAGES.find((x) => x.paperIds?.includes(paperId));
