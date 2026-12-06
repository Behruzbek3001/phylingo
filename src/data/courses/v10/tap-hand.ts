import type { ArrowScene, GraphSpec, Question } from '../../../types';
import type { QPack } from '../../../i18n/content/pack';
import type { LessonBank } from '../v8/bank';

/**
 * v10: hand-written tap-to-answer questions: pick the right graph, and tap the arrow that shows a
 * force on a diagram. Each is added to the lesson it belongs to.
 */

type Lang = { p: string; e: string; h: string };
const line = (pts: [number, number][]): GraphSpec['series'] => [{ points: pts }];
const curve = (f: (x: number) => number, x0 = 0, x1 = 10, n = 21): [number, number][] => Array.from({ length: n }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / (n - 1);
  return [+x.toFixed(3), +f(x).toFixed(3)];
});

interface GraphItem {
  lesson: string;
  axes: { en: [string, string]; uz: [string, string] };
  graphs: { series: GraphSpec['series']; yMin?: number; yMax?: number }[];
  answer: number;
  en: Lang;
  uz: Lang;
}
interface ArrowItem {
  lesson: string;
  scene: ArrowScene;
  arrows: number[];
  answer: number;
  en: Lang;
  uz: Lang;
}

const GRAPHS: GraphItem[] = [
  {
    lesson: 'm-speed',
    axes: { en: ['time (s)', 'distance (m)'], uz: ['vaqt (s)', 'masofa (m)'] },
    graphs: [{ series: line([[0, 0], [10, 50]]) }, { series: line([[0, 20], [10, 20]]) }, { series: line(curve((x) => 0.5 * x * x)) }, { series: line([[0, 50], [10, 0]]) }],
    answer: 0,
    en: { p: 'Which distance–time graph shows an object moving at a constant speed?', e: 'Constant speed means equal distances in equal times: a straight, sloping line. A flat line is at rest; a curve that gets steeper is speeding up.', h: 'Look for a constant gradient.' },
    uz: { p: 'Qaysi masofa–vaqt grafigi oʻzgarmas tezlikda harakatlanayotgan jismni koʻrsatadi?', e: 'Oʻzgarmas tezlik teng vaqtlarda teng masofalarni bildiradi: toʻgʻri, qiya chiziq. Tekis chiziq — tinch holat; tiklashib boruvchi egri chiziq — tezlanish.', h: 'Oʻzgarmas qiyalikni qidiring.' },
  },
  {
    lesson: 'm-vt-graphs',
    axes: { en: ['time (s)', 'velocity (m/s)'], uz: ['vaqt (s)', 'tezlik (m/s)'] },
    graphs: [{ series: line([[0, 12], [10, 12]]) }, { series: line([[0, 0], [10, 20]]) }, { series: line(curve((x) => 20 * (1 - Math.exp(-x / 2)))) }, { series: line([[0, 20], [10, 0]]) }],
    answer: 1,
    en: { p: 'Which velocity–time graph shows constant acceleration from rest?', e: 'Starting from rest means v = 0 at t = 0; constant acceleration means a straight line, because the gradient of a v–t graph is the acceleration.', h: 'Starts at zero, constant gradient.' },
    uz: { p: 'Qaysi tezlik–vaqt grafigi tinch holatdan oʻzgarmas tezlanishni koʻrsatadi?', e: 'Tinch holatdan boshlash t = 0 da v = 0 ni bildiradi; oʻzgarmas tezlanish toʻgʻri chiziqni bildiradi, chunki v–t grafigining qiyaligi tezlanishdir.', h: 'Noldan boshlanadi, qiyalik oʻzgarmas.' },
  },
  {
    lesson: 's-hooke',
    axes: { en: ['extension (cm)', 'force (N)'], uz: ['choʻzilish (cm)', 'kuch (N)'] },
    graphs: [{ series: line(curve((x) => 0.6 * x * x)) }, { series: line([[0, 5], [10, 25]]) }, { series: line([[0, 0], [10, 20]]) }, { series: line([[0, 10], [10, 10]]) }],
    answer: 2,
    en: { p: 'Which force–extension graph shows a spring obeying Hooke’s law?', e: 'F = k x: force is directly proportional to extension, so the graph is a straight line through the origin. Its gradient is the spring constant.', h: 'Proportional: straight and through (0, 0).' },
    uz: { p: 'Qaysi kuch–choʻzilish grafigi Guk qonuniga boʻysunadigan prujinani koʻrsatadi?', e: 'F = k x: kuch choʻzilishga toʻgʻri proporsional, shuning uchun grafik koordinata boshidan oʻtuvchi toʻgʻri chiziq. Uning qiyaligi — prujina bikrligi.', h: 'Proporsional: toʻgʻri va (0, 0) dan oʻtadi.' },
  },
  {
    lesson: 'e-ohm',
    axes: { en: ['potential difference (V)', 'current (A)'], uz: ['kuchlanish (V)', 'tok (A)'] },
    graphs: [{ series: line(curve((x) => 2 * Math.sqrt(x))) }, { series: line([[0, 0], [10, 5]]) }, { series: line(curve((x) => (x < 6 ? 0 : (x - 6) * 1.5))) }, { series: line([[0, 3], [10, 3]]) }],
    answer: 1,
    en: { p: 'Which current–potential difference graph is for a resistor at constant temperature?', e: 'An ohmic resistor obeys V = I R with R constant, so I is proportional to V: a straight line through the origin. A filament lamp curves; a diode only conducts above a threshold.', h: 'Constant resistance: straight through (0, 0).' },
    uz: { p: 'Qaysi tok–kuchlanish grafigi oʻzgarmas haroratdagi rezistorniki?', e: 'Om qonuniga boʻysunuvchi rezistor R oʻzgarmas holda V = I R ga boʻysunadi, shuning uchun I V ga proporsional: koordinata boshidan oʻtuvchi toʻgʻri chiziq. Choʻgʻlanma lampa egri chiziq beradi; diod faqat ostonadan yuqorida tok oʻtkazadi.', h: 'Oʻzgarmas qarshilik: (0, 0) dan oʻtuvchi toʻgʻri chiziq.' },
  },
  {
    lesson: 'w-shm',
    axes: { en: ['time (s)', 'displacement (cm)'], uz: ['vaqt (s)', 'siljish (cm)'] },
    graphs: [{ series: line([[0, -8], [10, 8]]) }, { series: line(curve((x) => 8 * Math.exp(-x / 3))) }, { series: line(curve((x) => 8 * Math.sin((2 * Math.PI * x) / 4), 0, 10, 61)), yMin: -10 }, { series: line([[0, 6], [10, 6]]) }],
    answer: 2,
    en: { p: 'Which displacement–time graph shows simple harmonic motion?', e: 'In SHM the object swings either side of equilibrium with a constant period: a sine-shaped graph.', h: 'Back and forth, repeating.' },
    uz: { p: 'Qaysi siljish–vaqt grafigi oddiy garmonik tebranishni koʻrsatadi?', e: 'OGT da jism muvozanat holatining ikki tomoniga oʻzgarmas davr bilan tebranadi: sinusoida shaklidagi grafik.', h: 'Oldinga-orqaga, takrorlanuvchi.' },
  },
  {
    lesson: 'a-half-life',
    axes: { en: ['time (days)', 'activity (Bq)'], uz: ['vaqt (kun)', 'aktivlik (Bq)'] },
    graphs: [{ series: line([[0, 800], [10, 0]]) }, { series: line(curve((x) => 800 * 0.5 ** (x / 2))) }, { series: line(curve((x) => 80 * x)) }, { series: line([[0, 400], [10, 400]]) }],
    answer: 1,
    en: { p: 'Which graph shows how the activity of a radioactive sample changes?', e: 'Activity halves every half-life: an exponential decay curve that falls steeply at first and never quite reaches zero.', h: 'Halves in equal times.' },
    uz: { p: 'Qaysi grafik radioaktiv namuna aktivligi qanday oʻzgarishini koʻrsatadi?', e: 'Aktivlik har yarim yemirilish davrida ikki baravar kamayadi: avval tik tushadigan va hech qachon nolga yetmaydigan eksponensial yemirilish egri chizigʻi.', h: 'Teng vaqtlarda ikki baravar kamayadi.' },
  },
  {
    lesson: 'm-freefall',
    axes: { en: ['time (s)', 'velocity (m/s), up positive'], uz: ['vaqt (s)', 'tezlik (m/s), yuqori musbat'] },
    graphs: [{ series: line([[0, 0], [3, 29.4]]) }, { series: line([[0, 0], [3, -29.4]]), yMin: -30 }, { series: line([[0, -10], [3, -10]]), yMin: -30 }, { series: line(curve((x) => -4 * x * x, 0, 3)), yMin: -40 }],
    answer: 1,
    en: { p: 'A ball is dropped from rest (no air resistance). With up as positive, which velocity–time graph is right?', e: 'It starts at 0 and gains 9.8 m/s of downward velocity every second: a straight line sloping down with gradient −9.8 m/s².', h: 'Starts at zero, constant negative gradient.' },
    uz: { p: 'Toʻp tinch holatdan tashlab yuboriladi (havo qarshiligisiz). Yuqorini musbat deb olsak, qaysi tezlik–vaqt grafigi toʻgʻri?', e: 'U 0 dan boshlab har sekundda 9.8 m/s pastga tezlik oladi: qiyaligi −9.8 m/s² boʻlgan pastga qiya toʻgʻri chiziq.', h: 'Noldan boshlanadi, oʻzgarmas manfiy qiyalik.' },
  },
  {
    lesson: 'a-boyle',
    axes: { en: ['volume (cm³)', 'pressure (kPa)'], uz: ['hajm (cm³)', 'bosim (kPa)'] },
    graphs: [{ series: line([[1, 20], [10, 200]]) }, { series: line([[1, 200], [10, 20]]) }, { series: line([[1, 100], [10, 100]]) }, { series: line(curve((x) => 200 / x, 1, 10)) }],
    answer: 3,
    en: { p: 'Which graph shows Boyle’s law for a gas at constant temperature?', e: 'p V = constant, so p ∝ 1/V: halving the volume doubles the pressure. That is a curve that falls steeply, then levels off.', h: 'p V stays the same.' },
    uz: { p: 'Qaysi grafik oʻzgarmas haroratdagi gaz uchun Boyl qonunini koʻrsatadi?', e: 'p V = oʻzgarmas, demak p ∝ 1/V: hajmni ikki baravar kamaytirish bosimni ikki baravar oshiradi. Bu avval tik tushib, keyin tekislanadigan egri chiziq.', h: 'p V oʻzgarmay qoladi.' },
  },
];

const ARROWS: ArrowItem[] = [
  {
    lesson: 'm-mass-weight',
    scene: { object: 'block', surface: 'floor' },
    arrows: [90, 270, 0, 180],
    answer: 1,
    en: { p: 'A block rests on the floor. Which arrow shows its weight?', e: 'Weight is the pull of gravity on the block: always straight down, towards the centre of the Earth.', h: 'Gravity pulls down.' },
    uz: { p: 'Blok polda turibdi. Qaysi strelka uning ogʻirligini koʻrsatadi?', e: 'Ogʻirlik — tortishishning blokka taʼsiri: har doim toʻgʻri pastga, Yer markazi tomon.', h: 'Tortishish pastga tortadi.' },
  },
  {
    lesson: 'm-normal',
    scene: { object: 'block', surface: 'floor' },
    arrows: [0, 90, 270, 180],
    answer: 1,
    en: { p: 'A block rests on the floor. Which arrow shows the normal reaction from the floor?', e: 'A surface pushes at 90° to itself; the floor is horizontal, so the normal reaction points straight up.', h: 'At 90° to the surface.' },
    uz: { p: 'Blok polda turibdi. Qaysi strelka poldan normal reaksiyani koʻrsatadi?', e: 'Sirt oʻziga 90° da itaradi; pol gorizontal, shuning uchun normal reaksiya toʻgʻri yuqoriga yoʻnalgan.', h: 'Sirtga 90° da.' },
  },
  {
    lesson: 'm-friction',
    scene: { object: 'block', surface: 'floor', motion: 0 },
    arrows: [0, 90, 180, 270],
    answer: 2,
    en: { p: 'A block slides to the right along the floor. Which arrow shows the friction on it?', e: 'Friction opposes the sliding, so it acts along the surface, opposite to the motion: to the left.', h: 'Opposite to the motion.' },
    uz: { p: 'Blok pol boʻylab oʻngga sirpanadi. Qaysi strelka unga taʼsir qiluvchi ishqalanishni koʻrsatadi?', e: 'Ishqalanish sirpanishga qarshilik qiladi, shuning uchun u sirt boʻylab harakatga qarama-qarshi taʼsir qiladi: chapga.', h: 'Harakatga qarama-qarshi.' },
  },
  {
    lesson: 'm-incline',
    scene: { object: 'block', surface: 'incline', slope: 30 },
    arrows: [90, 120, 30, 270],
    answer: 1,
    en: { p: 'A block rests on a slope. Which arrow shows the normal reaction from the slope?', e: 'The normal reaction is perpendicular to the slope, not vertical: it is tilted by the slope’s angle.', h: 'At 90° to the slope, not to the ground.' },
    uz: { p: 'Blok qiyalikda turibdi. Qaysi strelka qiyalikdan normal reaksiyani koʻrsatadi?', e: 'Normal reaksiya vertikal emas, qiyalikka perpendikulyar: u qiyalik burchagiga ogʻgan.', h: 'Yerga emas, qiyalikka 90° da.' },
  },
  {
    lesson: 's-slope-rest',
    scene: { object: 'block', surface: 'incline', slope: 30 },
    arrows: [210, 30, 120, 270],
    answer: 1,
    en: { p: 'A block stays at rest on a rough slope. Which arrow shows the friction holding it?', e: 'Without friction the block would slide down the slope, so friction acts up the slope, along the surface.', h: 'It stops it sliding down.' },
    uz: { p: 'Blok gʻadir-budir qiyalikda tinch turibdi. Qaysi strelka uni ushlab turgan ishqalanishni koʻrsatadi?', e: 'Ishqalanishsiz blok qiyalikdan pastga sirpanardi, shuning uchun ishqalanish sirt boʻylab qiyalikdan yuqoriga taʼsir qiladi.', h: 'U pastga sirpanishni toʻxtatadi.' },
  },
  {
    lesson: 'm-tension',
    scene: { object: 'ball', surface: 'string' },
    arrows: [90, 270, 0, 180],
    answer: 0,
    en: { p: 'A ball hangs at rest on a string. Which arrow shows the tension on the ball?', e: 'A string can only pull, along its own length: from the ball towards the support, straight up.', h: 'Strings pull along themselves.' },
    uz: { p: 'Toʻp ipda tinch osilib turibdi. Qaysi strelka toʻpga taʼsir qiluvchi taranglikni koʻrsatadi?', e: 'Ip faqat oʻz uzunligi boʻylab tortadi: toʻpdan tayanch tomon, toʻgʻri yuqoriga.', h: 'Iplar oʻzi boʻylab tortadi.' },
  },
  {
    lesson: 'm-drag',
    scene: { object: 'car', surface: 'floor', motion: 0 },
    arrows: [0, 180, 90, 270],
    answer: 1,
    en: { p: 'A car drives to the right. Which arrow shows the air resistance on it?', e: 'Air resistance (drag) always opposes the motion through the air: to the left.', h: 'Against the motion.' },
    uz: { p: 'Avtomobil oʻngga harakatlanadi. Qaysi strelka unga taʼsir qiluvchi havo qarshiligini koʻrsatadi?', e: 'Havo qarshiligi har doim havodagi harakatga qarshi taʼsir qiladi: chapga.', h: 'Harakatga qarshi.' },
  },
  {
    lesson: 'm-centripetal-force',
    scene: { object: 'ball', surface: 'none', motion: 90 },
    arrows: [0, 90, 180, 270],
    answer: 2,
    en: { p: 'A ball moves upwards at this moment, going round a circle whose centre is to its left. Which arrow shows the resultant (centripetal) force?', e: 'For circular motion the resultant force points to the centre of the circle, at 90° to the velocity: here, to the left.', h: 'Towards the centre.' },
    uz: { p: 'Toʻp shu lahzada yuqoriga harakatlanib, markazi chap tomonda boʻlgan aylana boʻylab aylanmoqda. Qaysi strelka natijaviy (markazga intilma) kuchni koʻrsatadi?', e: 'Aylana boʻylab harakatda natijaviy kuch aylana markaziga, tezlikka 90° da yoʻnalgan: bu yerda chapga.', h: 'Markaz tomon.' },
  },
  {
    lesson: 'e-field-direction',
    scene: { object: 'charge', surface: 'none', mark: '+' },
    arrows: [180, 0, 90, 270],
    answer: 1,
    en: { p: 'A positive charge sits in an electric field that points to the right. Which arrow shows the force on it?', e: 'The field direction is defined as the force on a positive charge, so the force is to the right.', h: 'Positive charges follow the field.' },
    uz: { p: 'Musbat zaryad oʻngga yoʻnalgan elektr maydonida turibdi. Qaysi strelka unga taʼsir qiluvchi kuchni koʻrsatadi?', e: 'Maydon yoʻnalishi musbat zaryadga taʼsir qiluvchi kuch sifatida aniqlanadi, shuning uchun kuch oʻngga.', h: 'Musbat zaryadlar maydon boʻylab ketadi.' },
  },
  {
    lesson: 'e-field',
    scene: { object: 'charge', surface: 'none', mark: '−' },
    arrows: [0, 90, 180, 270],
    answer: 2,
    en: { p: 'An electron sits in an electric field that points to the right. Which arrow shows the force on it?', e: 'An electron is negative, so the force on it is opposite to the field: to the left.', h: 'Negative: against the field.' },
    uz: { p: 'Elektron oʻngga yoʻnalgan elektr maydonida turibdi. Qaysi strelka unga taʼsir qiluvchi kuchni koʻrsatadi?', e: 'Elektron manfiy, shuning uchun unga taʼsir qiluvchi kuch maydonga qarama-qarshi: chapga.', h: 'Manfiy: maydonga qarshi.' },
  },
  {
    lesson: 'x-lift',
    scene: { object: 'plane', surface: 'none', motion: 0 },
    arrows: [0, 90, 180, 270],
    answer: 1,
    en: { p: 'An aircraft flies level to the right. Which arrow shows the lift on it?', e: 'Lift acts at 90° to the airflow over the wings; in level flight it points up and balances the weight.', h: 'It holds the plane up.' },
    uz: { p: 'Samolyot oʻngga gorizontal uchmoqda. Qaysi strelka unga taʼsir qiluvchi koʻtarish kuchini koʻrsatadi?', e: 'Koʻtarish kuchi qanotlar ustidagi havo oqimiga 90° da taʼsir qiladi; gorizontal parvozda u yuqoriga yoʻnalib, ogʻirlikni muvozanatlaydi.', h: 'U samolyotni ushlab turadi.' },
  },
  {
    lesson: 'x-drag',
    scene: { object: 'plane', surface: 'none', motion: 0 },
    arrows: [90, 0, 270, 180],
    answer: 3,
    en: { p: 'An aircraft flies level to the right. Which arrow shows the drag on it?', e: 'Drag opposes the aircraft’s motion through the air, so it points backwards, to the left. Thrust must balance it.', h: 'Against the motion.' },
    uz: { p: 'Samolyot oʻngga gorizontal uchmoqda. Qaysi strelka unga taʼsir qiluvchi qarshilik kuchini koʻrsatadi?', e: 'Qarshilik samolyotning havodagi harakatiga qarshi taʼsir qiladi, shuning uchun u orqaga, chapga yoʻnalgan. Tortish kuchi uni muvozanatlashi kerak.', h: 'Harakatga qarshi.' },
  },
];

/** Builds the banks: one per lesson, ids `<lesson>-tap-g1`, `<lesson>-tap-a1`, … */
function build(): LessonBank[] {
  const by = new Map<string, LessonBank>();
  const get = (lessonId: string) => by.get(lessonId) ?? by.set(lessonId, { lessonId, questions: [], uz: {} }).get(lessonId)!;
  for (const g of GRAPHS) {
    const b = get(g.lesson);
    const id = `${g.lesson}-tap-g${b.questions.filter((q) => q.type === 'pickgraph').length + 1}`;
    const q: Question = {
      id,
      type: 'pickgraph',
      graphs: g.graphs.map((x) => ({ xLabel: g.axes.en[0], yLabel: g.axes.en[1], series: x.series, ...(x.yMin !== undefined ? { yMin: x.yMin } : {}), ...(x.yMax !== undefined ? { yMax: x.yMax } : {}) })),
      answer: g.answer,
      prompt: g.en.p,
      explanation: g.en.e,
      hint: g.en.h,
      difficulty: 1,
    };
    b.questions.push(q);
    b.uz[id] = { p: g.uz.p, e: g.uz.e, h: g.uz.h, gs: g.graphs.map(() => [g.axes.uz[0], g.axes.uz[1]]) } satisfies QPack;
  }
  for (const a of ARROWS) {
    const b = get(a.lesson);
    const id = `${a.lesson}-tap-a${b.questions.filter((q) => q.type === 'arrow').length + 1}`;
    b.questions.push({ id, type: 'arrow', scene: a.scene, arrows: a.arrows, answer: a.answer, prompt: a.en.p, explanation: a.en.e, hint: a.en.h, difficulty: 1 });
    b.uz[id] = { p: a.uz.p, e: a.uz.e, h: a.uz.h };
  }
  return [...by.values()];
}

export const TAP_HAND_BANKS: LessonBank[] = build();
