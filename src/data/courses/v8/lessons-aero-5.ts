import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 5 (unit “Orbits”): Kepler’s laws, weighing planets, geostationary orbit. */

// ─────────────────────────────── Kepler’s Laws ───────────────────────────────

const kQs = bank('x-kepler-laws', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does Kepler’s first law say about the orbits of the planets?', o: ['Each orbit is an ellipse, with the Sun at one focus', 'Each orbit is a perfect circle centred on the Sun', 'Each orbit is a circle centred on the Earth', 'The planets move in straight lines'], e: 'Most planetary orbits are only slightly stretched, so they look almost circular.', h: 'A stretched circle.' },
    uz: { p: 'Keplerning birinchi qonuni sayyoralar orbitalari haqida nima deydi?', o: ['Har bir orbita ellips boʻlib, Quyosh uning bitta fokusida joylashgan', 'Har bir orbita markazi Quyoshda boʻlgan mukammal aylana', 'Har bir orbita markazi Yerda boʻlgan aylana', 'Sayyoralar toʻgʻri chiziqlar boʻylab harakatlanadi'], e: 'Aksariyat sayyora orbitalari ozgina choʻzilgan, shuning uchun ular deyarli aylana boʻlib koʻrinadi.', h: 'Choʻzilgan aylana.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does Kepler’s second law say?', o: ['The line from the Sun to a planet sweeps out equal areas in equal times', 'A planet travels equal distances in equal times', 'A planet’s speed never changes', 'All planets take the same time to orbit'], e: 'So a planet must move faster when it is close to the Sun and slower when it is far away.', h: 'Equal areas.' },
    uz: { p: 'Keplerning ikkinchi qonuni nima deydi?', o: ['Quyoshdan sayyoragacha boʻlgan chiziq teng vaqtlarda teng yuzalarni chizadi', 'Sayyora teng vaqtlarda teng masofalarni bosib oʻtadi', 'Sayyora tezligi hech qachon oʻzgarmaydi', 'Barcha sayyoralar bir xil vaqtda aylanib chiqadi'], e: 'Demak sayyora Quyoshga yaqin boʻlganda tezroq, uzoqda esa sekinroq harakatlanishi kerak.', h: 'Teng yuzalar.' },
  },
  // 3
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A planet moves fastest at perihelion, its closest point to the Sun.', e: 'True. Close to the Sun the radius line is short, so the planet must move further along its path to sweep the same area.', h: 'Equal areas, shorter radius.' },
    uz: { p: 'Sayyora Quyoshga eng yaqin nuqtasi — perigeliyda eng tez harakatlanadi.', e: 'Toʻgʻri. Quyoshga yaqinda radius chizigʻi qisqa, shuning uchun bir xil yuzani chizish uchun sayyora oʻz yoʻli boʻylab koʻproq yurishi kerak.', h: 'Teng yuzalar, qisqaroq radius.' },
  },
  // 4
  {
    t: 'num', a: 1.874, u: 'years', d: 2, tol: 0.02,
    en: { p: 'Mars orbits at a = 1.52 AU. Using Kepler’s third law in the form T² = a³ (T in years, a in AU), find its orbital period.', s: ['T² = a³ = 1.52³ ≈ 3.51', 'T = √3.51', '≈ 1.87 years'], e: 'A Martian year is nearly twice as long as ours.', h: 'Cube a, then take the square root.' },
    uz: { u: 'yil', p: 'Mars a = 1.52 a.b. masofada aylanadi. Keplerning uchinchi qonunini T² = a³ koʻrinishida (T yillarda, a a.b. da) qoʻllab, uning aylanish davrini toping.', s: ['T² = a³ = 1.52³ ≈ 3.51', 'T = √3.51', '≈ 1.87 yil'], e: 'Mars yili biznikidan qariyb ikki baravar uzun.', h: 'a ni kubga oshiring, soʻng kvadrat ildizini oling.' },
  },
  // 5
  {
    t: 'num', a: 5.2, u: 'AU', d: 3, tol: 0.02,
    en: { p: 'Jupiter takes 11.86 years to orbit the Sun. How far is it from the Sun, in AU? (a = T^(2/3))', s: ['a³ = T² = 11.86² ≈ 140.7', 'a = ∛140.7', '≈ 5.2 AU'], e: 'Kepler’s law lets you find a planet’s distance just by timing its orbit.', h: 'Square T, then take the cube root.' },
    uz: { p: 'Yupiter Quyosh atrofini 11.86 yilda aylanib chiqadi. U Quyoshdan necha a.b. uzoqlikda? (a = T^(2/3))', s: ['a³ = T² = 11.86² ≈ 140.7', 'a = ∛140.7', '≈ 5.2 a.b.'], e: 'Kepler qonuni sayyora masofasini faqat orbitasini vaqtlab topish imkonini beradi.', h: 'T ni kvadratga oshiring, soʻng kub ildiz oling.' },
  },
  // 6
  {
    t: 'num', a: 29.7, u: 'years', d: 2, tol: 0.02,
    en: { p: 'Saturn orbits at a = 9.58 AU. What is its orbital period? (T² = a³)', s: ['T² = 9.58³ ≈ 879', 'T = √879', '≈ 29.7 years'], e: 'Saturn moves only about 12° across the sky each year.', h: 'T = a^(3/2).' },
    uz: { u: 'yil', p: 'Saturn a = 9.58 a.b. masofada aylanadi. Uning aylanish davri qancha? (T² = a³)', s: ['T² = 9.58³ ≈ 879', 'T = √879', '≈ 29.7 yil'], e: 'Saturn osmonda har yili atigi taxminan 12° siljiydi.', h: 'T = a^(3/2).' },
  },
  // 7
  {
    t: 'num', a: 29.3, u: 'km/s', d: 3, tol: 0.02,
    en: { p: 'Earth moves at 30.3 km/s at perihelion (0.983 AU). How fast does it move at aphelion (1.017 AU)? (r_p v_p = r_a v_a)', s: ['v_a = v_p r_p / r_a', '= 30.3 × 0.983 / 1.017', '≈ 29.3 km/s'], e: 'Earth is fastest in early January, when it is closest to the Sun.', h: 'Equal areas means r × v is the same.' },
    uz: { p: 'Yer perigeliyda (0.983 a.b.) 30.3 km/s tezlikda harakatlanadi. Afeliyda (1.017 a.b.) u qanchalik tez harakatlanadi? (r_p v_p = r_a v_a)', s: ['v_a = v_p r_p / r_a', '= 30.3 × 0.983 / 1.017', '≈ 29.3 km/s'], e: 'Yer Quyoshga eng yaqin boʻlgan yanvar boshida eng tez harakatlanadi.', h: 'Teng yuzalar r × v bir xil ekanini bildiradi.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each idea with its statement.', pairs: [['First law', 'orbits are ellipses with the Sun at one focus'], ['Second law', 'equal areas are swept in equal times'], ['Third law', 'T² is proportional to a³'], ['Semi-major axis', 'half the longest diameter of the ellipse']], e: 'Kepler found these rules from careful observations of Mars made by Tycho Brahe.', h: 'Shape, speed, period, size.' },
    uz: { p: 'Har bir gʻoyani uning taʼrifi bilan moslang.', pairs: [['Birinchi qonun', 'orbitalar ellips, Quyosh bitta fokusda'], ['Ikkinchi qonun', 'teng vaqtlarda teng yuzalar chiziladi'], ['Uchinchi qonun', 'T² a³ ga proporsional'], ['Katta yarim oʻq', 'ellips eng uzun diametrining yarmi']], e: 'Kepler bu qoidalarni Tixo Brage Marsni sinchkovlik bilan kuzatgan maʼlumotlardan topgan.', h: 'Shakl, tezlik, davr, oʻlcham.' },
  },
  // 9
  {
    t: 'num', a: 0.017, u: '', d: 2, tol: 0.03,
    en: { p: 'Earth’s distance from the Sun ranges from 0.983 AU to 1.017 AU. What is the eccentricity of its orbit? (e = (r_a − r_p) / (r_a + r_p))', s: ['e = (1.017 − 0.983) / (1.017 + 0.983)', '= 0.034 / 2.000', '= 0.017'], e: 'Close to zero: Earth’s orbit is very nearly a circle.', h: 'Difference over sum.' },
    uz: { p: 'Yerning Quyoshgacha masofasi 0.983 a.b. dan 1.017 a.b. gacha oʻzgaradi. Uning orbitasi ekssentrisiteti qancha? (e = (r_a − r_p) / (r_a + r_p))', s: ['e = (1.017 − 0.983) / (1.017 + 0.983)', '= 0.034 / 2.000', '= 0.017'], e: 'Nolga yaqin: Yer orbitasi deyarli aylana.', h: 'Farqni yigʻindiga boʻling.' },
  },
  // 10
  {
    t: 'num', a: 75.1, u: 'years', d: 2, tol: 0.02,
    en: { p: 'Halley’s Comet has a semi-major axis of 17.8 AU. What is its period? (T² = a³)', s: ['T² = 17.8³ ≈ 5640', 'T = √5640', '≈ 75.1 years'], e: 'It was last seen in 1986 and returns in 2061.', h: 'T = a^(3/2).' },
    uz: { u: 'yil', p: 'Galley kometasining katta yarim oʻqi 17.8 a.b. Uning davri qancha? (T² = a³)', s: ['T² = 17.8³ ≈ 5640', 'T = √5640', '≈ 75.1 yil'], e: 'U oxirgi marta 1986 yilda koʻrilgan va 2061 yilda qaytadi.', h: 'T = a^(3/2).' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 2,
    en: { p: 'A student summarises Kepler’s laws. Which line is wrong?', lines: ['Planets move in ellipses', 'The Sun sits at the centre of each ellipse', 'A planet moves faster when it is nearer the Sun', 'Planets further out take longer to orbit'], e: 'The Sun is at one FOCUS of the ellipse, not its centre. The other focus is empty.', h: 'Centre or focus?' },
    uz: { p: 'Oʻquvchi Kepler qonunlarini umumlashtiradi. Qaysi qator notoʻgʻri?', lines: ['Sayyoralar ellipslar boʻylab harakatlanadi', 'Quyosh har bir ellipsning markazida joylashgan', 'Sayyora Quyoshga yaqinroq boʻlganda tezroq harakatlanadi', 'Uzoqroqdagi sayyoralar aylanib chiqishga koʻproq vaqt sarflaydi'], e: 'Quyosh ellipsning markazida emas, bitta FOKUSIDA joylashgan. Ikkinchi fokus boʻsh.', h: 'Markazmi yoki fokusmi?' },
  },
  // 12
  {
    t: 'order', d: 1,
    en: { p: 'Put these planets in order from shortest year to longest.', items: ['Mercury (0.24 years)', 'Venus (0.62 years)', 'Earth (1 year)', 'Mars (1.88 years)'], e: 'Further from the Sun means a longer path and a slower speed, so a much longer year.', h: 'Closest to the Sun first.' },
    uz: { p: 'Bu sayyoralarni eng qisqa yildan eng uzunigacha tartiblang.', items: ['Merkuriy (0.24 yil)', 'Venera (0.62 yil)', 'Yer (1 yil)', 'Mars (1.88 yil)'], e: 'Quyoshdan uzoqroq boʻlish uzunroq yoʻl va sekinroq tezlikni, demak ancha uzun yilni bildiradi.', h: 'Quyoshga eng yaqini birinchi.' },
  },
  // 13
  {
    t: 'fill', a: 8, u: 'years', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An asteroid with a semi-major axis of 4 AU has an orbital period of ___ years.', e: 'T² = 4³ = 64, so T = 8 years.', h: 'T² = a³.' },
    uz: { u: 'yil', p: 'Gapni toʻldiring.', sen: 'Katta yarim oʻqi 4 a.b. boʻlgan asteroidning aylanish davri ___ yil.', e: 'T² = 4³ = 64, demak T = 8 yil.', h: 'T² = a³.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Who explained why Kepler’s laws work, and how?', o: ['Isaac Newton, by showing they follow from an inverse-square law of gravity', 'Galileo, by dropping balls from a tower', 'Einstein, by measuring the speed of light', 'Copernicus, by counting the planets'], e: 'Newton’s law of gravitation turned Kepler’s observed patterns into consequences of one simple law.', h: 'Universal gravitation.' },
    uz: { p: 'Kepler qonunlari nima uchun ishlashini kim va qanday tushuntirgan?', o: ['Isaak Nyuton, ular gravitatsiyaning teskari kvadrat qonunidan kelib chiqishini koʻrsatib', 'Galiley, minoradan sharlar tashlab', 'Eynshteyn, yorugʻlik tezligini oʻlchab', 'Kopernik, sayyoralarni sanab'], e: 'Nyutonning butun olam tortishish qonuni Kepler kuzatgan qonuniyatlarni bitta oddiy qonun natijasiga aylantirdi.', h: 'Butun olam tortishishi.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Kepler’s third law also works for moons orbiting a planet, but with a different constant.', e: 'True. T² ∝ a³ holds for any bodies orbiting the same central mass; the constant depends on that mass.', h: 'Same law, different centre.' },
    uz: { p: 'Keplerning uchinchi qonuni sayyora atrofida aylanadigan yoʻldoshlar uchun ham ishlaydi, lekin boshqa doimiy bilan.', e: 'Toʻgʻri. T² ∝ a³ bir xil markaziy massa atrofida aylanadigan har qanday jismlar uchun oʻrinli; doimiy esa shu massaga bogʻliq.', h: 'Qonun bir xil, markaz boshqa.' },
  },
  // 16
  {
    t: 'num', a: 59.3, u: '', d: 3, tol: 0.02,
    en: { p: 'Halley’s Comet ranges from 0.59 AU to 35.0 AU from the Sun. How many times faster is it at perihelion than at aphelion? (r_p v_p = r_a v_a)', s: ['v_p / v_a = r_a / r_p', '= 35.0 / 0.59', '≈ 59.3'], e: 'It crawls in the outer solar system and whips round the Sun in just a few months.', h: 'Speed ratio = inverse distance ratio.' },
    uz: { p: 'Galley kometasining Quyoshgacha masofasi 0.59 a.b. dan 35.0 a.b. gacha. U perigeliyda afeliydagidan necha baravar tez? (r_p v_p = r_a v_a)', s: ['v_p / v_a = r_a / r_p', '= 35.0 / 0.59', '≈ 59.3'], e: 'U Quyosh tizimining tashqi qismida sudralib yuradi va Quyosh atrofidan bir necha oyda chaqmoqdek aylanib oʻtadi.', h: 'Tezliklar nisbati = masofalar nisbatining teskarisi.' },
  },
  // 17
  {
    t: 'num', a: 0.967, u: '', d: 2, tol: 0.02,
    en: { p: 'What is the eccentricity of Halley’s orbit (0.59 AU to 35.0 AU)?', s: ['e = (35.0 − 0.59) / (35.0 + 0.59)', '= 34.41 / 35.59', '≈ 0.967'], e: 'Close to 1: a very long, thin ellipse.', h: 'e = (r_a − r_p) / (r_a + r_p).' },
    uz: { p: 'Galley orbitasining (0.59 a.b. dan 35.0 a.b. gacha) ekssentrisiteti qancha?', s: ['e = (35.0 − 0.59) / (35.0 + 0.59)', '= 34.41 / 35.59', '≈ 0.967'], e: '1 ga yaqin: juda uzun, ingichka ellips.', h: 'e = (r_a − r_p) / (r_a + r_p).' },
  },
  // 18
  {
    t: 'num', a: 17.8, u: 'AU', d: 1, tol: 0.02,
    en: { p: 'Find the semi-major axis of Halley’s orbit from its closest (0.59 AU) and furthest (35.0 AU) distances.', s: ['a = (r_p + r_a) / 2', '= (0.59 + 35.0) / 2', '≈ 17.8 AU'], e: 'The semi-major axis is the average of the nearest and furthest distances.', h: 'Average the two distances.' },
    uz: { p: 'Galley orbitasining katta yarim oʻqini uning eng yaqin (0.59 a.b.) va eng uzoq (35.0 a.b.) masofalaridan toping.', s: ['a = (r_p + r_a) / 2', '= (0.59 + 35.0) / 2', '≈ 17.8 a.b.'], e: 'Katta yarim oʻq eng yaqin va eng uzoq masofalarning oʻrtachasi.', h: 'Ikki masofani oʻrtachalang.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why were Kepler’s laws such an important step in science?', o: ['They were the first accurate description of planetary motion, and they led Newton to universal gravitation', 'They proved the Earth is flat', 'They showed planets move in perfect circles', 'They explained the seasons on Earth'], e: 'They replaced centuries of complicated circle-upon-circle models with three simple rules.', h: 'From description to explanation.' },
    uz: { p: 'Nima uchun Kepler qonunlari fanda shunchalik muhim qadam boʻldi?', o: ['Ular sayyoralar harakatining birinchi aniq tavsifi boʻldi va Nyutonni butun olam tortishishiga olib keldi', 'Ular Yer yassi ekanini isbotladi', 'Ular sayyoralar mukammal aylanalar boʻylab harakatlanishini koʻrsatdi', 'Ular Yerdagi fasllarni tushuntirdi'], e: 'Ular asrlar davomidagi aylana ustiga aylana qoʻyilgan murakkab modellarni uchta oddiy qoida bilan almashtirdi.', h: 'Tavsifdan tushuntirishga.' },
  },
  // 20
  {
    t: 'num', a: 22.6, u: 's', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in the orbit lab, a satellite at radius 2.0 units takes 8.0 s per orbit. Use T ∝ r^(3/2) to predict its period at 4.0 units.', s: ['T₂ = T₁ (r₂ / r₁)^(3/2)', '= 8.0 × 2^(3/2) = 8.0 × 2.83', '≈ 22.6 s'], e: 'Run the lab at 4.0 units and compare: your measurement tests Kepler’s third law directly.', h: 'Doubling r multiplies T by 2.83.' },
    uz: { p: 'Amaliy: orbita laboratoriyasida 2.0 birlik radiusdagi yoʻldosh bir aylanishga 8.0 s sarflaydi. T ∝ r^(3/2) dan foydalanib, 4.0 birlikdagi davrini bashorat qiling.', s: ['T₂ = T₁ (r₂ / r₁)^(3/2)', '= 8.0 × 2^(3/2) = 8.0 × 2.83', '≈ 22.6 s'], e: 'Laboratoriyani 4.0 birlikda ishga tushirib solishtiring: oʻlchovingiz Keplerning uchinchi qonunini bevosita sinaydi.', h: 'r ni ikki baravar oshirish T ni 2.83 ga koʻpaytiradi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: which graph of your orbit-lab data should be a straight line through the origin if Kepler’s third law holds?', o: ['T² against r³', 'T against r', 'r against T', 'T² against r'], e: 'If T² = k r³, plotting T² against r³ gives a straight line whose gradient is k.', h: 'Plot the quantities that are proportional.' },
    uz: { p: 'Amaliy: Keplerning uchinchi qonuni bajarilsa, orbita laboratoriyasi maʼlumotlarining qaysi grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq boʻlishi kerak?', o: ['T² ning r³ ga bogʻliqligi', 'T ning r ga bogʻliqligi', 'r ning T ga bogʻliqligi', 'T² ning r ga bogʻliqligi'], e: 'Agar T² = k r³ boʻlsa, T² ni r³ ga qarab chizish qiyaligi k boʻlgan toʻgʻri chiziq beradi.', h: 'Proporsional kattaliklarni chizing.' },
  },
  // 22
  {
    t: 'num', a: 1.006, u: '', d: 2, tol: 0.02,
    en: { p: 'Check Kepler’s third law for Mars: T = 1.88 years, a = 1.52 AU. What is T² / a³?', s: ['T² = 1.88² ≈ 3.534', 'a³ = 1.52³ ≈ 3.512', 'T² / a³ ≈ 1.006'], e: 'Equal to 1 within rounding — just as it is for Earth in these units.', h: 'Square T, cube a, then divide.' },
    uz: { p: 'Keplerning uchinchi qonunini Mars uchun tekshiring: T = 1.88 yil, a = 1.52 a.b. T² / a³ qancha?', s: ['T² = 1.88² ≈ 3.534', 'a³ = 1.52³ ≈ 3.512', 'T² / a³ ≈ 1.006'], e: 'Yaxlitlash aniqligida 1 ga teng — bu birliklarda Yer uchun ham xuddi shunday.', h: 'T ni kvadratga, a ni kubga oshirib boʻling.' },
  },
  // 23
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A planet moves at a constant speed around its elliptical orbit.', e: 'False. By the second law it speeds up near the Sun and slows down far from it.', h: 'Equal areas, not equal distances.' },
    uz: { p: 'Sayyora oʻzining elliptik orbitasi boʻylab oʻzgarmas tezlikda harakatlanadi.', e: 'Notoʻgʻri. Ikkinchi qonunga koʻra u Quyosh yaqinida tezlashadi va undan uzoqda sekinlashadi.', h: 'Teng masofalar emas, teng yuzalar.' },
  },
  // 24
  {
    t: 'num', a: 2.62e6, u: 'km', d: 2, tol: 0.02,
    en: { p: 'At perihelion Earth moves at 30.3 km/s. How far does it travel in one day (86 400 s)?', s: ['d = v t', '= 30.3 × 86 400', '≈ 2.62 × 10⁶ km'], e: 'About two and a half million kilometres every day.', h: 'Distance = speed × time.' },
    uz: { p: 'Perigeliyda Yer 30.3 km/s tezlikda harakatlanadi. U bir kunda (86 400 s) qancha masofa bosadi?', s: ['d = v t', '= 30.3 × 86 400', '≈ 2.62 × 10⁶ km'], e: 'Har kuni taxminan ikki yarim million kilometr.', h: 'Masofa = tezlik × vaqt.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A planet’s elliptical orbit has two foci. The Sun is at one. What is at the other?', o: ['Nothing — it is an empty point in space', 'Another star', 'The planet’s moon', 'A second Sun that cannot be seen'], e: 'The second focus is a purely geometric point of the ellipse.', h: 'Geometry, not an object.' },
    uz: { p: 'Sayyoraning elliptik orbitasida ikkita fokus bor. Quyosh birida. Ikkinchisida nima bor?', o: ['Hech narsa — bu fazodagi boʻsh nuqta', 'Boshqa yulduz', 'Sayyoraning yoʻldoshi', 'Koʻrinmaydigan ikkinchi Quyosh'], e: 'Ikkinchi fokus ellipsning sof geometrik nuqtasi.', h: 'Jism emas, geometriya.' },
  },
  // 26
  {
    t: 'num', a: 2.28e11, u: 'm', d: 1, tol: 0.02,
    en: { p: '1 AU = 1.5 × 10¹¹ m. What is the semi-major axis of Mars’s orbit (1.52 AU) in metres?', s: ['a = 1.52 × 1.5 × 10¹¹', '≈ 2.28 × 10¹¹ m'], e: 'The astronomical unit keeps solar-system numbers small and easy to compare.', h: 'Multiply by 1.5 × 10¹¹.' },
    uz: { p: '1 a.b. = 1.5 × 10¹¹ m. Mars orbitasining katta yarim oʻqi (1.52 a.b.) necha metr?', s: ['a = 1.52 × 1.5 × 10¹¹', '≈ 2.28 × 10¹¹ m'], e: 'Astronomik birlik Quyosh tizimi sonlarini kichik va solishtirish oson qilib saqlaydi.', h: '1.5 × 10¹¹ ga koʻpaytiring.' },
  },
]);

export const xKeplerLaws: Lesson = {
  id: 'x-kepler-laws',
  title: 'Kepler’s Laws',
  tagline: 'Three rules that describe every orbit',
  level: 2,
  hook: 'Johannes Kepler spent eight years trying to fit Mars into circles. When he finally tried an ellipse, everything clicked — and he found three rules that still guide every spacecraft today.',
  teaser: 'Next time: how to weigh a planet using a stopwatch and its moon.',
  concepts: [
    { heading: 'Ellipses', body: '**First law:** every planet moves in an **ellipse** with the Sun at one **focus**. The **semi-major axis a** is half the longest diameter; the **eccentricity** e shows how stretched the ellipse is (0 for a circle).' },
    { heading: 'Equal areas', body: '**Second law:** the line from the Sun to a planet sweeps out **equal areas in equal times**. So a planet moves **fastest at perihelion** and slowest at aphelion: **r_p v_p = r_a v_a**.' },
    { heading: 'Periods and distances', body: '**Third law:** **T² ∝ a³**. In years and astronomical units (AU), **T² = a³** for anything orbiting the Sun. Timing an orbit reveals its size.' },
    { heading: 'Why they work', body: 'Newton showed that all three laws follow from an **inverse-square** law of gravity. They apply to moons and satellites too, with a constant that depends on the central mass.' },
  ],
  formulas: [
    {
      name: 'Kepler’s third law (Sun, in years and AU)',
      expr: 'T² = a³',
      vars: [
        { sym: 'T', meaning: 'orbital period', unit: 'years' },
        { sym: 'a', meaning: 'semi-major axis', unit: 'AU' },
      ],
      note: '1 AU = 1.5 × 10¹¹ m. Second law: r_p v_p = r_a v_a. Eccentricity e = (r_a − r_p) / (r_a + r_p).',
    },
  ],
  visual: { kind: 'kepler', caption: 'Raise the orbit and watch the period grow faster than the radius: T² ∝ r³.' },
  worked: {
    title: 'The year on Mars',
    steps: ['Mars: a = 1.52 AU', 'T² = a³ = 1.52³ ≈ 3.51', 'T = √3.51 ≈ 1.87 years', 'Close to the measured 687 Earth days'],
  },
  objectives: ['State Kepler’s three laws and describe an elliptical orbit', 'Use r_p v_p = r_a v_a and the eccentricity', 'Apply T² = a³ in years and AU, and test it with data'],
  realWorld: 'Astronomers discovered Neptune in 1846 because Uranus was not following Kepler’s rules exactly: the pull of an unseen planet was tugging it.',
  questions: kQs.questions,
  review: ['First law: ellipses with the Sun at one focus.', 'Second law: equal areas in equal times; fastest at perihelion.', 'Third law: T² = a³ (years, AU).', 'Newton’s inverse-square gravity explains all three.'],
};

export const xKeplerLawsUz: LessonPack = {
  c: [
    ['Ellipslar', '**Birinchi qonun:** har bir sayyora Quyosh bitta **fokusida** joylashgan **ellips** boʻylab harakatlanadi. **Katta yarim oʻq a** — eng uzun diametrning yarmi; **ekssentrisitet** e ellips qanchalik choʻzilganini koʻrsatadi (aylana uchun 0).'],
    ['Teng yuzalar', '**Ikkinchi qonun:** Quyoshdan sayyoragacha chiziq **teng vaqtlarda teng yuzalar** chizadi. Demak sayyora **perigeliyda eng tez**, afeliyda eng sekin harakatlanadi: **r_p v_p = r_a v_a**.'],
    ['Davrlar va masofalar', '**Uchinchi qonun:** **T² ∝ a³**. Yillar va astronomik birliklarda (a.b.) Quyosh atrofida aylanadigan har qanday jism uchun **T² = a³**. Orbitani vaqtlash uning oʻlchamini ochib beradi.'],
    ['Ular nima uchun ishlaydi', 'Nyuton uchala qonun ham gravitatsiyaning **teskari kvadrat** qonunidan kelib chiqishini koʻrsatdi. Ular yoʻldoshlar va sunʼiy yoʻldoshlarga ham qoʻllanadi, faqat doimiysi markaziy massaga bogʻliq.'],
  ],
  f: [{ n: 'Keplerning uchinchi qonuni (Quyosh, yillar va a.b. da)', v: ['aylanish davri', 'katta yarim oʻq'], note: '1 a.b. = 1.5 × 10¹¹ m. Ikkinchi qonun: r_p v_p = r_a v_a. Ekssentrisitet e = (r_a − r_p) / (r_a + r_p).' }],
  cap: 'Orbitani koʻtaring va davr radiusdan tezroq oʻsishini kuzating: T² ∝ r³.',
  w: { t: 'Marsdagi yil', s: ['Mars: a = 1.52 a.b.', 'T² = a³ = 1.52³ ≈ 3.51', 'T = √3.51 ≈ 1.87 yil', 'Oʻlchangan 687 Yer kuniga yaqin'] },
  obj: ['Keplerning uch qonunini aytish va elliptik orbitani tasvirlash', 'r_p v_p = r_a v_a va ekssentrisitetdan foydalanish', 'Yillar va a.b. da T² = a³ ni qoʻllash va uni maʼlumotlar bilan sinash'],
  rw: 'Astronomlar Neptunni 1846 yilda kashf etgan, chunki Uran Kepler qoidalariga aniq boʻysunmayotgan edi: uni koʻrinmas sayyoraning tortishishi chalgʻitayotgan edi.',
  r: ['Birinchi qonun: Quyosh bitta fokusda boʻlgan ellipslar.', 'Ikkinchi qonun: teng vaqtlarda teng yuzalar; perigeliyda eng tez.', 'Uchinchi qonun: T² = a³ (yillar, a.b.).', 'Nyutonning teskari kvadrat gravitatsiyasi uchalasini tushuntiradi.'],
  hk: 'Iogann Kepler Marsni aylanalarga moslashtirishga sakkiz yil sarfladi. Nihoyat ellipsni sinab koʻrganida hammasi oʻz joyiga tushdi — va u bugun ham har bir kosmik kemani yoʻnaltiradigan uchta qoidani topdi.',
  tz: 'Keyingi safar: sekundomer va yoʻldosh yordamida sayyorani qanday tortish mumkin.',
  q: kQs.uz,
};

// ─────────────────────────────── Weighing Planets ───────────────────────────────

const wpQs = bank('x-weighing-planets', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How do astronomers find the mass of a planet?', o: ['They measure the radius and period of a moon or spacecraft orbiting it and use Newton’s law of gravity', 'They weigh it on a giant balance', 'They measure only its diameter', 'They judge it from its colour'], e: 'Gravity provides the centripetal force: GMm / r² = m(2π / T)² r, which can be solved for M.', h: 'An orbit reveals the mass at its centre.' },
    uz: { p: 'Astronomlar sayyora massasini qanday topadi?', o: ['Uning atrofida aylanadigan yoʻldosh yoki kosmik kemaning orbita radiusi va davrini oʻlchab, Nyutonning tortishish qonunidan foydalanadi', 'Uni ulkan tarozida tortadi', 'Faqat uning diametrini oʻlchaydi', 'Uni rangiga qarab baholaydi'], e: 'Gravitatsiya markazga intilma kuchni taʼminlaydi: GMm / r² = m(2π / T)² r, buni M ga nisbatan yechish mumkin.', h: 'Orbita markazidagi massani ochib beradi.' },
  },
  // 2
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'To find a planet’s mass from its moon’s orbit, you need to know the mass of the moon.', e: 'False. The moon’s mass cancels from both sides of GMm / r² = m(2π / T)² r. Only r and T are needed.', h: 'Look for m on both sides.' },
    uz: { p: 'Sayyora massasini yoʻldoshi orbitasidan topish uchun yoʻldosh massasini bilish kerak.', e: 'Notoʻgʻri. Yoʻldosh massasi GMm / r² = m(2π / T)² r ning ikkala tomonidan qisqarib ketadi. Faqat r va T kerak.', h: 'Ikkala tomonda m ni qidiring.' },
  },
  // 3
  {
    t: 'num', a: 6.02e24, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'The Moon orbits at r = 3.84 × 10⁸ m with T = 2.36 × 10⁶ s (27.3 days). Find the mass of the Earth. (M = 4π² r³ / (G T²), G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (3.84 × 10⁸)³ / (6.67 × 10⁻¹¹ × (2.36 × 10⁶)²)', '≈ 6.02 × 10²⁴ kg'], e: 'Six million billion billion kilograms — found with a stopwatch and a ruler for the sky.', h: 'Cube r and square T first.' },
    uz: { p: 'Oy r = 3.84 × 10⁸ m da T = 2.36 × 10⁶ s (27.3 kun) davr bilan aylanadi. Yer massasini toping. (M = 4π² r³ / (G T²), G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (3.84 × 10⁸)³ / (6.67 × 10⁻¹¹ × (2.36 × 10⁶)²)', '≈ 6.02 × 10²⁴ kg'], e: 'Olti million milliard milliard kilogramm — sekundomer va osmon uchun chizgʻich bilan topilgan.', h: 'Avval r ni kubga, T ni kvadratga oshiring.' },
  },
  // 4
  {
    t: 'num', a: 2.0e30, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'Earth orbits the Sun at r = 1.5 × 10¹¹ m with T = 3.156 × 10⁷ s. Find the mass of the Sun. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (1.5 × 10¹¹)³ / (6.67 × 10⁻¹¹ × (3.156 × 10⁷)²)', '≈ 2.0 × 10³⁰ kg'], e: 'The Sun holds over 99.8% of all the mass in the solar system.', h: 'The same formula with Earth as the “moon”.' },
    uz: { p: 'Yer Quyosh atrofida r = 1.5 × 10¹¹ m da T = 3.156 × 10⁷ s davr bilan aylanadi. Quyosh massasini toping. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (1.5 × 10¹¹)³ / (6.67 × 10⁻¹¹ × (3.156 × 10⁷)²)', '≈ 2.0 × 10³⁰ kg'], e: 'Quyosh Quyosh tizimidagi butun massaning 99.8% idan koʻprogʻini oʻzida saqlaydi.', h: 'Yerni “yoʻldosh” sifatida olib, xuddi shu formula.' },
  },
  // 5
  {
    t: 'num', a: 1.9e27, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'Jupiter’s moon Io orbits at r = 4.22 × 10⁸ m with T = 1.53 × 10⁵ s. Find Jupiter’s mass. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (4.22 × 10⁸)³ / (6.67 × 10⁻¹¹ × (1.53 × 10⁵)²)', '≈ 1.9 × 10²⁷ kg'], e: 'More than twice the mass of all the other planets put together.', h: 'Same method, Io’s orbit.' },
    uz: { p: 'Yupiterning yoʻldoshi Io r = 4.22 × 10⁸ m da T = 1.53 × 10⁵ s davr bilan aylanadi. Yupiter massasini toping. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (4.22 × 10⁸)³ / (6.67 × 10⁻¹¹ × (1.53 × 10⁵)²)', '≈ 1.9 × 10²⁷ kg'], e: 'Qolgan barcha sayyoralar massasini birga qoʻshgandan ikki baravardan koʻp.', h: 'Xuddi shu usul, Io orbitasi.' },
  },
  // 6
  {
    t: 'num', a: 6.44e23, u: 'kg', d: 3, tol: 0.03,
    en: { p: 'Mars’s moon Phobos orbits at r = 9.38 × 10⁶ m with T = 2.754 × 10⁴ s. Find the mass of Mars. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (9.38 × 10⁶)³ / (6.67 × 10⁻¹¹ × (2.754 × 10⁴)²)', '≈ 6.44 × 10²³ kg'], e: 'About a tenth of Earth’s mass.', h: 'Cube 9.38 × 10⁶ carefully.' },
    uz: { p: 'Marsning yoʻldoshi Fobos r = 9.38 × 10⁶ m da T = 2.754 × 10⁴ s davr bilan aylanadi. Mars massasini toping. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (9.38 × 10⁶)³ / (6.67 × 10⁻¹¹ × (2.754 × 10⁴)²)', '≈ 6.44 × 10²³ kg'], e: 'Yer massasining taxminan oʻndan biri.', h: '9.38 × 10⁶ ni ehtiyotkorlik bilan kubga oshiring.' },
  },
  // 7
  {
    t: 'num', a: 333333, u: '', d: 2, tol: 0.02,
    en: { p: 'How many times more massive is the Sun (2.0 × 10³⁰ kg) than the Earth (6.0 × 10²⁴ kg)?', s: ['ratio = 2.0 × 10³⁰ / 6.0 × 10²⁴', '≈ 3.33 × 10⁵'], e: 'A third of a million Earths would balance the Sun.', h: 'Divide the masses.' },
    uz: { p: 'Quyosh (2.0 × 10³⁰ kg) Yerdan (6.0 × 10²⁴ kg) necha baravar massivroq?', s: ['nisbat = 2.0 × 10³⁰ / 6.0 × 10²⁴', '≈ 3.33 × 10⁵'], e: 'Quyoshni muvozanatlash uchun uch yuz ming Yerdan koʻproq kerak.', h: 'Massalarni boʻling.' },
  },
  // 8
  {
    t: 'num', a: 5540, u: 'kg/m³', d: 3, tol: 0.02,
    en: { p: 'Earth has mass 6.0 × 10²⁴ kg and radius 6.37 × 10⁶ m. What is its average density? (V = 4/3 π R³)', s: ['V = 4/3 × π × (6.37 × 10⁶)³ ≈ 1.083 × 10²¹ m³', 'ρ = M / V = 6.0 × 10²⁴ / 1.083 × 10²¹', '≈ 5540 kg/m³'], e: 'About twice the density of surface rocks — evidence for a dense iron core.', h: 'Find the volume, then ρ = M / V.' },
    uz: { p: 'Yerning massasi 6.0 × 10²⁴ kg, radiusi 6.37 × 10⁶ m. Uning oʻrtacha zichligi qancha? (V = 4/3 π R³)', s: ['V = 4/3 × π × (6.37 × 10⁶)³ ≈ 1.083 × 10²¹ m³', 'ρ = M / V = 6.0 × 10²⁴ / 1.083 × 10²¹', '≈ 5540 kg/m³'], e: 'Sirtdagi togʻ jinslari zichligidan taxminan ikki baravar koʻp — zich temir yadro borligining dalili.', h: 'Hajmni toping, soʻng ρ = M / V.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Earth’s average density (about 5500 kg/m³) is roughly twice that of the rocks at its surface. What does this suggest?', o: ['Material deep inside, such as an iron core, must be much denser than surface rock', 'The Earth is hollow', 'The surface rocks have been weighed wrongly', 'The Earth is mostly water'], e: 'Seismic waves later confirmed a dense iron–nickel core.', h: 'Where is the extra mass?' },
    uz: { p: 'Yerning oʻrtacha zichligi (taxminan 5500 kg/m³) uning sirtidagi togʻ jinslarinikidan taxminan ikki baravar koʻp. Bu nimani bildiradi?', o: ['Ichkaridagi modda, masalan temir yadro, sirtdagi jinslardan ancha zichroq boʻlishi kerak', 'Yer ichi boʻsh', 'Sirtdagi jinslar notoʻgʻri tortilgan', 'Yer asosan suvdan iborat'], e: 'Keyinchalik seysmik toʻlqinlar zich temir–nikel yadroni tasdiqladi.', h: 'Qoʻshimcha massa qayerda?' },
  },
  // 10
  {
    t: 'num', a: 9.86, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'Using M = 6.0 × 10²⁴ kg and R = 6.37 × 10⁶ m, find the gravitational field strength at Earth’s surface. (g = GM / R², G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['g = G M / R²', '= 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ / (6.37 × 10⁶)²', '≈ 9.86 m/s²'], e: 'Close to the measured 9.81 m/s² — the orbit of the Moon predicts the weight of an apple.', h: 'g = GM / R².' },
    uz: { p: 'M = 6.0 × 10²⁴ kg va R = 6.37 × 10⁶ m dan foydalanib, Yer sirtidagi gravitatsion maydon kuchlanganligini toping. (g = GM / R², G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['g = G M / R²', '= 6.67 × 10⁻¹¹ × 6.0 × 10²⁴ / (6.37 × 10⁶)²', '≈ 9.86 m/s²'], e: 'Oʻlchangan 9.81 m/s² ga yaqin — Oy orbitasi olmaning ogʻirligini bashorat qiladi.', h: 'g = GM / R².' },
  },
  // 11
  {
    t: 'num', a: 92, u: 'min', d: 3, tol: 0.02,
    en: { p: 'The ISS orbits at r = 6.77 × 10⁶ m around the Earth (GM = 4.0 × 10¹⁴ m³/s²). What is its period in minutes? (T = 2π √(r³ / GM))', s: ['T = 2π √((6.77 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 5534 s', '≈ 92 min'], e: 'The crew see about sixteen sunrises every day.', h: 'Rearrange the same equation for T.' },
    uz: { p: 'XKS Yer atrofida (GM = 4.0 × 10¹⁴ m³/s²) r = 6.77 × 10⁶ m da aylanadi. Uning davri necha daqiqa? (T = 2π √(r³ / GM))', s: ['T = 2π √((6.77 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 5534 s', '≈ 92 min'], e: 'Ekipaj har kuni taxminan oʻn oltita quyosh chiqishini koʻradi.', h: 'Xuddi shu tenglamani T ga nisbatan yeching.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each symbol in M = 4π² r³ / (G T²) with its meaning.', pairs: [['G', 'the universal gravitational constant'], ['r', 'the orbit radius, measured centre to centre'], ['T', 'the time for one complete orbit'], ['M', 'the mass of the central body']], e: 'Measure r and T for any orbiting object, and M follows.', h: 'Constant, distance, time, mass.' },
    uz: { p: 'M = 4π² r³ / (G T²) dagi har bir belgini uning maʼnosi bilan moslang.', pairs: [['G', 'butun olam tortishish doimiysi'], ['r', 'markazdan markazgacha oʻlchangan orbita radiusi'], ['T', 'bitta toʻliq aylanish vaqti'], ['M', 'markaziy jismning massasi']], e: 'Har qanday aylanayotgan jism uchun r va T ni oʻlchang, M kelib chiqadi.', h: 'Doimiy, masofa, vaqt, massa.' },
  },
  // 13
  {
    t: 'order', d: 1,
    en: { p: 'Put these in order from least massive to most massive.', items: ['The planet Mars', 'The Earth', 'Jupiter', 'The Sun'], e: 'Each was weighed by timing something that orbits it.', h: 'Compare the powers of ten.' },
    uz: { p: 'Bularni eng kam massalidan eng koʻp massalisigacha tartiblang.', items: ['Mars sayyorasi', 'Yer', 'Yupiter', 'Quyosh'], e: 'Ularning har biri atrofida aylanadigan narsani vaqtlab “tortilgan”.', h: 'Oʻnning darajalarini solishtiring.' },
  },
  // 14
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains how to weigh a planet. Which line is wrong?', lines: ['Gravity supplies the centripetal force for the orbit', 'So GMm / r² = m(2π / T)² r', 'The mass of the orbiting moon cancels out', 'So this method also gives us the mass of the moon'], e: 'Because m cancels, the method tells us nothing about the orbiting body’s own mass — only the central mass M.', h: 'If m cancels, can we find it?' },
    uz: { p: 'Oʻquvchi sayyorani qanday tortishni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Gravitatsiya orbita uchun markazga intilma kuchni taʼminlaydi', 'Demak GMm / r² = m(2π / T)² r', 'Aylanayotgan yoʻldosh massasi qisqarib ketadi', 'Shuning uchun bu usul bizga yoʻldosh massasini ham beradi'], e: 'm qisqargani uchun usul aylanayotgan jismning oʻz massasi haqida hech narsa aytmaydi — faqat markaziy massa M ni.', h: 'Agar m qisqarsa, uni topa olamizmi?' },
  },
  // 15
  {
    t: 'fill', a: 2.83, u: '', d: 2, tol: 0.02,
    en: { p: 'Complete the sentence.', sen: 'If a moon’s orbit radius doubles around the same planet, its period grows by a factor of about ___.', e: 'T ∝ r^(3/2), so the factor is 2^(3/2) ≈ 2.83.', h: '2 to the power 1.5.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar yoʻldosh orbita radiusi xuddi shu sayyora atrofida ikki baravar oshsa, uning davri taxminan ___ baravar ortadi.', e: 'T ∝ r^(3/2), demak koeffitsiyent 2^(3/2) ≈ 2.83 ga teng.', h: '2 ning 1.5 darajasi.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In 1798 Henry Cavendish measured G in his laboratory, an experiment often called “weighing the Earth”.', e: 'True. Once G was known, Earth’s mass could be calculated from g and its radius.', h: 'G was the missing number.' },
    uz: { p: '1798 yilda Genri Kavendish laboratoriyasida G ni oʻlchagan, bu tajriba koʻpincha “Yerni tortish” deb ataladi.', e: 'Toʻgʻri. G maʼlum boʻlgach, Yer massasini g va uning radiusidan hisoblash mumkin boʻldi.', h: 'G yetishmayotgan son edi.' },
  },
  // 17
  {
    t: 'num', a: 5.92e25, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'A newly found moon orbits a planet at r = 1.0 × 10⁸ m with T = 1.0 × 10⁵ s. What is the planet’s mass? (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × 10²⁴ / (6.67 × 10⁻¹¹ × 10¹⁰)', '≈ 5.92 × 10²⁵ kg'], e: 'About ten times Earth’s mass — similar to Uranus or Neptune.', h: 'Powers of ten make this one easy.' },
    uz: { p: 'Yangi topilgan yoʻldosh sayyora atrofida r = 1.0 × 10⁸ m da T = 1.0 × 10⁵ s davr bilan aylanadi. Sayyora massasi qancha? (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × 10²⁴ / (6.67 × 10⁻¹¹ × 10¹⁰)', '≈ 5.92 × 10²⁵ kg'], e: 'Yer massasidan taxminan oʻn baravar koʻp — Uran yoki Neptunga oʻxshash.', h: 'Oʻnning darajalari buni osonlashtiradi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the orbit radius measured from the centre of the planet, not from its surface?', o: ['A spherical planet attracts as if all its mass were concentrated at its centre', 'The surface is hard to see', 'It makes the numbers smaller', 'Gravity only acts at the centre'], e: 'Newton proved this “shell theorem”, which makes orbit calculations simple.', h: 'Where does gravity seem to come from?' },
    uz: { p: 'Nima uchun orbita radiusi sayyora sirtidan emas, markazidan oʻlchanadi?', o: ['Shar shaklidagi sayyora butun massasi markazida jamlangandek tortadi', 'Sirtni koʻrish qiyin', 'Bu sonlarni kichikroq qiladi', 'Gravitatsiya faqat markazda taʼsir qiladi'], e: 'Nyuton bu “qobiq teoremasi”ni isbotlagan, u orbita hisoblarini osonlashtiradi.', h: 'Gravitatsiya qayerdan kelayotgandek tuyuladi?' },
  },
  // 19
  {
    t: 'num', a: 1022, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'What is the Moon’s orbital speed? (r = 3.84 × 10⁸ m, T = 2.36 × 10⁶ s, v = 2πr / T)', s: ['v = 2π r / T', '= 2π × 3.84 × 10⁸ / 2.36 × 10⁶', '≈ 1022 m/s'], e: 'About 1 km/s — slow compared with satellites, because the Moon is so far away.', h: 'Circumference divided by period.' },
    uz: { p: 'Oyning orbital tezligi qancha? (r = 3.84 × 10⁸ m, T = 2.36 × 10⁶ s, v = 2πr / T)', s: ['v = 2π r / T', '= 2π × 3.84 × 10⁸ / 2.36 × 10⁶', '≈ 1022 m/s'], e: 'Taxminan 1 km/s — sunʼiy yoʻldoshlarga nisbatan sekin, chunki Oy juda uzoqda.', h: 'Aylana uzunligini davrga boʻling.' },
  },
  // 20
  {
    t: 'num', a: 6.04e24, u: 'kg', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in the orbit lab, a probe orbits a planet at r = 7.0 × 10⁶ m with a measured period of 5800 s. Find the planet’s mass. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (7.0 × 10⁶)³ / (6.67 × 10⁻¹¹ × 5800²)', '≈ 6.04 × 10²⁴ kg'], e: 'An Earth-mass planet — your lab measurement “weighs” the planet.', h: 'Same formula with your measured values.' },
    uz: { p: 'Amaliy: orbita laboratoriyasida zond sayyora atrofida r = 7.0 × 10⁶ m da oʻlchangan 5800 s davr bilan aylanadi. Sayyora massasini toping. (G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['M = 4π² r³ / (G T²)', '= 39.48 × (7.0 × 10⁶)³ / (6.67 × 10⁻¹¹ × 5800²)', '≈ 6.04 × 10²⁴ kg'], e: 'Yer massasidagi sayyora — laboratoriya oʻlchovingiz sayyorani “tortadi”.', h: 'Oʻlchangan qiymatlaringiz bilan xuddi shu formula.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why is it better to time 10 orbits and divide by 10 than to time just one?', o: ['The timing error is spread over 10 orbits, so the uncertainty in one period is ten times smaller', 'It makes the orbit faster', 'It changes the radius', 'Only the tenth orbit is accurate'], e: 'Because T is squared in the formula, a small timing error matters a lot.', h: 'Spread the reaction-time error.' },
    uz: { p: 'Amaliy: nima uchun bitta emas, 10 ta aylanishni vaqtlab, 10 ga boʻlish yaxshiroq?', o: ['Vaqt oʻlchash xatosi 10 ta aylanishga taqsimlanadi, shuning uchun bitta davrdagi noaniqlik oʻn baravar kichik', 'Bu orbitani tezlashtiradi', 'Bu radiusni oʻzgartiradi', 'Faqat oʻninchi aylanish aniq'], e: 'Formulada T kvadratga oshirilgani uchun kichik vaqt xatosi katta ahamiyatga ega.', h: 'Reaksiya vaqti xatosini taqsimlang.' },
  },
  // 22
  {
    t: 'num', a: 4.0e14, u: 'm³/s²', d: 1, tol: 0.02,
    en: { p: 'Calculate GM for the Earth. (G = 6.67 × 10⁻¹¹ N m²/kg², M = 6.0 × 10²⁴ kg)', s: ['GM = 6.67 × 10⁻¹¹ × 6.0 × 10²⁴', '≈ 4.0 × 10¹⁴ m³/s²'], e: 'Mission planners use GM directly, because it is known far more precisely than G or M separately.', h: 'Multiply G by M.' },
    uz: { p: 'Yer uchun GM ni hisoblang. (G = 6.67 × 10⁻¹¹ N m²/kg², M = 6.0 × 10²⁴ kg)', s: ['GM = 6.67 × 10⁻¹¹ × 6.0 × 10²⁴', '≈ 4.0 × 10¹⁴ m³/s²'], e: 'Missiya rejalashtiruvchilari GM dan bevosita foydalanadi, chunki u G yoki M ni alohida olgandan ancha aniq maʼlum.', h: 'G ni M ga koʻpaytiring.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Stars at the edges of galaxies orbit faster than the visible matter can explain — evidence for unseen “dark matter”.', e: 'True. Applying the same orbit-weighing idea to galaxies reveals far more mass than we can see.', h: 'Weighing galaxies.' },
    uz: { p: 'Galaktikalar chetidagi yulduzlar koʻrinadigan modda tushuntira oladiganidan tezroq aylanadi — bu koʻrinmas “qorongʻi materiya”ning dalili.', e: 'Toʻgʻri. Xuddi shu orbita orqali tortish gʻoyasini galaktikalarga qoʻllash biz koʻra oladiganimizdan ancha koʻp massani ochib beradi.', h: 'Galaktikalarni tortish.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How can you find the mass of a planet that has no moons, such as Venus?', o: ['Send a spacecraft past it or into orbit and track how its path bends', 'It cannot be done at all', 'Measure its colour through a telescope', 'Wait for it to grow a moon'], e: 'Tiny changes in a spacecraft’s radio signal reveal how strongly the planet pulls on it.', h: 'Make your own moon.' },
    uz: { p: 'Venera kabi yoʻldoshi yoʻq sayyoraning massasini qanday topish mumkin?', o: ['Uning yonidan oʻtadigan yoki orbitasiga chiqadigan kosmik kema yuborib, uning yoʻli qanday egilishini kuzatish', 'Buni umuman qilib boʻlmaydi', 'Uning rangini teleskop orqali oʻlchash', 'Unda yoʻldosh paydo boʻlishini kutish'], e: 'Kosmik kema radio signalidagi kichik oʻzgarishlar sayyora uni qanchalik kuchli tortayotganini ochib beradi.', h: 'Oʻzingizning yoʻldoshingizni yarating.' },
  },
  // 25
  {
    t: 'num', a: 3.71, u: 'N', d: 2, tol: 0.02,
    en: { p: 'Mars has M = 6.4 × 10²³ kg and R = 3.39 × 10⁶ m. What does a 1.0 kg mass weigh on Mars? (W = GMm / R², G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['W = G M m / R²', '= 6.67 × 10⁻¹¹ × 6.4 × 10²³ × 1.0 / (3.39 × 10⁶)²', '≈ 3.71 N'], e: 'About 38% of its weight on Earth.', h: 'g on Mars times 1 kg.' },
    uz: { p: 'Marsning M = 6.4 × 10²³ kg, R = 3.39 × 10⁶ m. 1.0 kg massa Marsda qancha ogʻirlikka ega? (W = GMm / R², G = 6.67 × 10⁻¹¹ N m²/kg²)', s: ['W = G M m / R²', '= 6.67 × 10⁻¹¹ × 6.4 × 10²³ × 1.0 / (3.39 × 10⁶)²', '≈ 3.71 N'], e: 'Yerdagi ogʻirligining taxminan 38% i.', h: 'Marsdagi g ni 1 kg ga koʻpaytiring.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a satellite’s orbital period not depend on the satellite’s own mass?', o: ['Both the gravitational force and the centripetal force needed are proportional to its mass, so the mass cancels', 'Heavy satellites always orbit higher', 'Satellites have no mass in space', 'The period depends only on the satellite’s shape'], e: 'A spanner and a space station at the same height orbit side by side.', h: 'm on both sides.' },
    uz: { p: 'Nima uchun sunʼiy yoʻldoshning aylanish davri uning oʻz massasiga bogʻliq emas?', o: ['Tortishish kuchi ham, kerakli markazga intilma kuch ham uning massasiga proporsional, shuning uchun massa qisqarib ketadi', 'Ogʻir yoʻldoshlar doimo balandroqda aylanadi', 'Koinotda yoʻldoshlarning massasi yoʻq', 'Davr faqat yoʻldosh shakliga bogʻliq'], e: 'Bir xil balandlikdagi gayka kaliti va kosmik stansiya yonma-yon aylanadi.', h: 'Ikkala tomonda m.' },
  },
]);

export const xWeighingPlanets: Lesson = {
  id: 'x-weighing-planets',
  title: 'Weighing Planets',
  tagline: 'Finding a world’s mass from an orbit',
  level: 3,
  hook: 'No scale could ever weigh the Earth. Yet you can find its mass with a pencil, a calculator and the fact that the Moon takes 27.3 days to go round.',
  teaser: 'Next time: the special orbit where satellites seem to hang still in the sky.',
  concepts: [
    { heading: 'Gravity holds the orbit', body: 'For a moon in a circular orbit, gravity supplies the centripetal force: **GMm / r² = m(2π / T)² r**. The moon’s mass **m cancels**, so only the orbit radius r and period T are needed.' },
    { heading: 'The mass formula', body: 'Rearranging gives **M = 4π² r³ / (G T²)**. Timing the Moon gives Earth’s mass, timing Earth gives the Sun’s, and timing Io gives Jupiter’s. The radius is measured **centre to centre**.' },
    { heading: 'What masses reveal', body: 'Mass and radius give **density**: Earth’s 5500 kg/m³ points to an iron core. Mass also gives the surface gravity **g = GM / R²**, and lets us predict the period of any satellite.' },
    { heading: 'Beyond moons', body: 'Planets without moons are weighed with **spacecraft**. Applied to whole galaxies, the same idea reveals unseen **dark matter**. G itself was first measured by **Cavendish** in 1798.' },
  ],
  formulas: [
    {
      name: 'Mass from an orbit',
      expr: 'M = 4π² r³ / (G T²)',
      vars: [
        { sym: 'M', meaning: 'mass of the central body', unit: 'kg' },
        { sym: 'r', meaning: 'orbit radius (centre to centre)', unit: 'm' },
        { sym: 'G', meaning: 'gravitational constant, 6.67 × 10⁻¹¹', unit: 'N m²/kg²' },
        { sym: 'T', meaning: 'orbital period', unit: 's' },
      ],
      note: 'From GMm / r² = m(2π / T)² r. The orbiting mass cancels. Surface gravity g = GM / R².',
    },
  ],
  visual: { kind: 'orbit', caption: 'The satellite falls around the planet. Change the planet’s mass and the orbit at the same radius needs a different speed and period — so the period reveals the mass.' },
  worked: {
    title: 'Weighing the Earth with the Moon',
    steps: ['r = 3.84 × 10⁸ m, T = 27.3 days = 2.36 × 10⁶ s', 'M = 4π² r³ / (G T²)', '= 39.48 × 5.66 × 10²⁵ / (6.67 × 10⁻¹¹ × 5.57 × 10¹²)', 'M ≈ 6.0 × 10²⁴ kg'],
  },
  objectives: ['Derive M = 4π² r³ / (GT²) from gravity and circular motion', 'Find the masses of Earth, the Sun and other planets from orbital data', 'Use masses to find densities, surface gravity and satellite periods'],
  realWorld: 'Astronomers found that the centre of our galaxy holds a black hole of about four million solar masses by timing stars racing round it in orbits only decades long.',
  questions: wpQs.questions,
  review: ['GMm / r² = m(2π / T)² r; the orbiting mass cancels.', 'M = 4π² r³ / (GT²), with r centre to centre.', 'Mass and radius give density and g = GM / R².', 'Spacecraft weigh moonless planets; galaxies reveal dark matter.'],
};

export const xWeighingPlanetsUz: LessonPack = {
  c: [
    ['Gravitatsiya orbitani ushlab turadi', 'Aylana orbitadagi yoʻldosh uchun markazga intilma kuchni gravitatsiya taʼminlaydi: **GMm / r² = m(2π / T)² r**. Yoʻldosh massasi **m qisqarib ketadi**, shuning uchun faqat orbita radiusi r va davri T kerak.'],
    ['Massa formulasi', 'Ifodalab chiqsak **M = 4π² r³ / (G T²)** hosil boʻladi. Oyni vaqtlash Yer massasini, Yerni vaqtlash Quyoshnikini, Io ni vaqtlash esa Yupiternikini beradi. Radius **markazdan markazgacha** oʻlchanadi.'],
    ['Massalar nimani ochib beradi', 'Massa va radius **zichlikni** beradi: Yerning 5500 kg/m³ zichligi temir yadroga ishora qiladi. Massa, shuningdek, sirtdagi gravitatsiya **g = GM / R²** ni beradi va har qanday yoʻldosh davrini bashorat qilish imkonini beradi.'],
    ['Yoʻldoshlardan tashqari', 'Yoʻldoshi yoʻq sayyoralar **kosmik kemalar** yordamida tortiladi. Xuddi shu gʻoya butun galaktikalarga qoʻllanganda koʻrinmas **qorongʻi materiyani** ochib beradi. G ning oʻzini birinchi marta 1798 yilda **Kavendish** oʻlchagan.'],
  ],
  f: [{ n: 'Orbitadan massa', v: ['markaziy jism massasi', 'orbita radiusi (markazdan markazgacha)', 'gravitatsion doimiy, 6.67 × 10⁻¹¹', 'aylanish davri'], note: 'GMm / r² = m(2π / T)² r dan. Aylanayotgan massa qisqarib ketadi. Sirtdagi gravitatsiya g = GM / R².' }],
  cap: 'Yoʻldosh sayyora atrofida “tushib” aylanadi. Sayyora massasini oʻzgartiring — xuddi shu radiusdagi orbita boshqa tezlik va davrni talab qiladi, demak davr massani ochib beradi.',
  w: { t: 'Yerni Oy yordamida tortish', s: ['r = 3.84 × 10⁸ m, T = 27.3 kun = 2.36 × 10⁶ s', 'M = 4π² r³ / (G T²)', '= 39.48 × 5.66 × 10²⁵ / (6.67 × 10⁻¹¹ × 5.57 × 10¹²)', 'M ≈ 6.0 × 10²⁴ kg'] },
  obj: ['M = 4π² r³ / (GT²) ni gravitatsiya va aylanma harakatdan keltirib chiqarish', 'Orbital maʼlumotlardan Yer, Quyosh va boshqa sayyoralar massasini topish', 'Massalardan zichlik, sirtdagi gravitatsiya va yoʻldosh davrlarini topish'],
  rw: 'Astronomlar Galaktikamiz markazida taxminan toʻrt million Quyosh massasiga ega qora tuynuk borligini uning atrofida atigi oʻn yilliklarda aylanib chiqadigan yulduzlarni vaqtlab aniqlagan.',
  r: ['GMm / r² = m(2π / T)² r; aylanayotgan massa qisqaradi.', 'M = 4π² r³ / (GT²), r markazdan markazgacha.', 'Massa va radius zichlik va g = GM / R² ni beradi.', 'Kosmik kemalar yoʻldoshsiz sayyoralarni tortadi; galaktikalar qorongʻi materiyani ochib beradi.'],
  hk: 'Hech qanday tarozi Yerni hech qachon tortolmasdi. Lekin uning massasini qalam, kalkulyator va Oy bir aylanishga 27.3 kun sarflashi faktidan foydalanib topish mumkin.',
  tz: 'Keyingi safar: yoʻldoshlar osmonda qotib turgandek koʻrinadigan maxsus orbita.',
  q: wpQs.uz,
};

// ─────────────────────────────── Geostationary Orbit ───────────────────────────────

const geoQs = bank('x-geostationary', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a geostationary orbit?', o: ['A circular orbit above the equator with a period of one day, so the satellite stays above the same point on the ground', 'Any orbit that passes over both poles', 'An orbit just above the atmosphere', 'An orbit around the Moon'], e: 'The satellite turns with the Earth, so from the ground it seems to hang still in the sky.', h: 'It keeps pace with the turning Earth.' },
    uz: { p: 'Geostatsionar orbita nima?', o: ['Ekvator ustidagi, davri bir sutka boʻlgan aylana orbita, shunda yoʻldosh yerdagi bir nuqta ustida qoladi', 'Ikkala qutb ustidan oʻtadigan har qanday orbita', 'Atmosferadan biroz yuqoridagi orbita', 'Oy atrofidagi orbita'], e: 'Yoʻldosh Yer bilan birga aylanadi, shuning uchun yerdan u osmonda qotib turgandek koʻrinadi.', h: 'U aylanayotgan Yer bilan bir maromda yuradi.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A geostationary satellite must orbit directly above the equator.', e: 'True. An orbit tilted to the equator would carry the satellite north and south each day, so it would not stay fixed in the sky.', h: 'Think about an inclined orbit.' },
    uz: { p: 'Geostatsionar yoʻldosh aynan ekvator ustida aylanishi kerak.', e: 'Toʻgʻri. Ekvatorga ogʻgan orbita yoʻldoshni har kuni shimol va janubga olib borardi, shuning uchun u osmonda qotib turmasdi.', h: 'Ogʻgan orbita haqida oʻylang.' },
  },
  // 3
  {
    t: 'num', a: 4.22e7, u: 'm', d: 3, tol: 0.02,
    en: { p: 'Find the radius of geostationary orbit, using T = 86 164 s and GM = 3.99 × 10¹⁴ m³/s². (r = ∛(GM T² / 4π²))', s: ['r³ = GM T² / 4π² = 3.99 × 10¹⁴ × 86 164² / 39.48', '≈ 7.50 × 10²² m³', 'r ≈ 4.22 × 10⁷ m'], e: 'About 42 200 km from the centre of the Earth.', h: 'Rearrange T = 2π√(r³ / GM).' },
    uz: { p: 'T = 86 164 s va GM = 3.99 × 10¹⁴ m³/s² dan foydalanib, geostatsionar orbita radiusini toping. (r = ∛(GM T² / 4π²))', s: ['r³ = GM T² / 4π² = 3.99 × 10¹⁴ × 86 164² / 39.48', '≈ 7.50 × 10²² m³', 'r ≈ 4.22 × 10⁷ m'], e: 'Yer markazidan taxminan 42 200 km.', h: 'T = 2π√(r³ / GM) ni ifodalang.' },
  },
  // 4
  {
    t: 'num', a: 3.58e7, u: 'm', d: 2, tol: 0.02,
    en: { p: 'How high above the Earth’s surface is geostationary orbit? (r = 4.22 × 10⁷ m, Earth’s radius = 6.37 × 10⁶ m)', s: ['h = r − R', '= 4.22 × 10⁷ − 6.37 × 10⁶', '≈ 3.58 × 10⁷ m'], e: 'About 35 800 km up — nearly a tenth of the way to the Moon.', h: 'Subtract the Earth’s radius.' },
    uz: { p: 'Geostatsionar orbita Yer sirtidan qanchalik balandda? (r = 4.22 × 10⁷ m, Yer radiusi = 6.37 × 10⁶ m)', s: ['h = r − R', '= 4.22 × 10⁷ − 6.37 × 10⁶', '≈ 3.58 × 10⁷ m'], e: 'Taxminan 35 800 km yuqorida — Oygacha boʻlgan yoʻlning qariyb oʻndan biri.', h: 'Yer radiusini ayiring.' },
  },
  // 5
  {
    t: 'num', a: 3074, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'What is the orbital speed of a geostationary satellite? (v = 2πr / T, r = 4.22 × 10⁷ m, T = 86 164 s)', s: ['v = 2π r / T', '= 2π × 4.22 × 10⁷ / 86 164', '≈ 3074 m/s'], e: 'About 3 km/s — much slower than the 7.7 km/s of the ISS, because gravity is weaker so far out.', h: 'Circumference divided by period.' },
    uz: { p: 'Geostatsionar yoʻldoshning orbital tezligi qancha? (v = 2πr / T, r = 4.22 × 10⁷ m, T = 86 164 s)', s: ['v = 2π r / T', '= 2π × 4.22 × 10⁷ / 86 164', '≈ 3074 m/s'], e: 'Taxminan 3 km/s — XKS ning 7.7 km/s tezligidan ancha sekin, chunki bunday uzoqlikda gravitatsiya kuchsizroq.', h: 'Aylana uzunligini davrga boʻling.' },
  },
  // 6
  {
    t: 'num', a: 0.239, u: 's', d: 2, tol: 0.02,
    en: { p: 'A signal travels from the ground up to a geostationary satellite (3.58 × 10⁷ m) and straight back down. How long does this take? (c = 3.0 × 10⁸ m/s)', s: ['distance = 2 × 3.58 × 10⁷ = 7.16 × 10⁷ m', 't = d / c = 7.16 × 10⁷ / 3.0 × 10⁸', '≈ 0.239 s'], e: 'Nearly a quarter of a second — long enough to notice on a satellite phone call.', h: 'Up and down at the speed of light.' },
    uz: { p: 'Signal yerdan geostatsionar yoʻldoshgacha (3.58 × 10⁷ m) yuqoriga va toʻgʻri pastga qaytadi. Bu qancha vaqt oladi? (c = 3.0 × 10⁸ m/s)', s: ['masofa = 2 × 3.58 × 10⁷ = 7.16 × 10⁷ m', 't = d / c = 7.16 × 10⁷ / 3.0 × 10⁸', '≈ 0.239 s'], e: 'Qariyb chorak soniya — sunʼiy yoʻldosh orqali telefon suhbatida sezish uchun yetarli.', h: 'Yorugʻlik tezligida yuqoriga va pastga.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do satellite-TV dishes on houses never need to move?', o: ['The geostationary satellite always stays at the same point in the sky', 'The dish can receive signals from any direction', 'The satellite follows the dish', 'TV signals bend around the Earth'], e: 'A fixed dish pointed once at the right spot keeps receiving for years.', h: 'The satellite does not move across the sky.' },
    uz: { p: 'Nima uchun uylardagi sunʼiy yoʻldosh TV antennalari hech qachon burilishi shart emas?', o: ['Geostatsionar yoʻldosh doimo osmonning bir nuqtasida qoladi', 'Antenna istalgan yoʻnalishdan signal qabul qila oladi', 'Yoʻldosh antennani kuzatib boradi', 'TV signallari Yer atrofida egiladi'], e: 'Bir marta toʻgʻri nuqtaga qaratilgan qoʻzgʻalmas antenna yillab signal qabul qiladi.', h: 'Yoʻldosh osmon boʻylab harakatlanmaydi.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'About how many geostationary satellites, evenly spaced, are needed to cover almost the whole Earth?', o: ['About three, spaced 120° apart, covering all but the polar regions', 'Just one', 'About a hundred', 'None — they cannot see the Earth'], e: 'Arthur C. Clarke pointed this out in 1945, long before the first satellite was launched.', h: 'Each sees a large part of one hemisphere.' },
    uz: { p: 'Deyarli butun Yerni qamrab olish uchun teng oraliqda joylashgan taxminan nechta geostatsionar yoʻldosh kerak?', o: ['Taxminan uchta, bir-biridan 120° oraliqda, qutb hududlaridan tashqari hammasini qamrab oladi', 'Faqat bitta', 'Taxminan yuzta', 'Hech qancha — ular Yerni koʻra olmaydi'], e: 'Artur Klark buni 1945 yilda, birinchi sunʼiy yoʻldosh uchirilishidan ancha oldin koʻrsatib bergan.', h: 'Har biri bitta yarimsharning katta qismini koʻradi.' },
  },
  // 9
  {
    t: 'num', a: 2.65e8, u: 'm', d: 2, tol: 0.02,
    en: { p: 'What is the length of the geostationary “ring” around the Earth? (r = 4.22 × 10⁷ m)', s: ['C = 2π r', '= 2π × 4.22 × 10⁷', '≈ 2.65 × 10⁸ m'], e: 'Over a quarter of a million kilometres — yet all geostationary satellites must share this one ring.', h: 'Circumference of a circle.' },
    uz: { p: 'Yer atrofidagi geostatsionar “halqa” uzunligi qancha? (r = 4.22 × 10⁷ m)', s: ['C = 2π r', '= 2π × 4.22 × 10⁷', '≈ 2.65 × 10⁸ m'], e: 'Chorak million kilometrdan koʻproq — lekin barcha geostatsionar yoʻldoshlar shu bitta halqani boʻlishishi kerak.', h: 'Aylana uzunligi.' },
  },
  // 10
  {
    t: 'num', a: 73.6, u: 'km', d: 2, tol: 0.02,
    en: { p: 'Satellites in the geostationary ring are often spaced 0.1° apart. How far apart is that, along a ring of length 2.65 × 10⁸ m?', s: ['d = 2.65 × 10⁸ × 0.1 / 360', '≈ 73 600 m', '≈ 73.6 km'], e: 'Close enough that slots are shared out by international agreement.', h: 'Fraction of the full circle.' },
    uz: { p: 'Geostatsionar halqadagi yoʻldoshlar koʻpincha bir-biridan 0.1° oraliqda joylashadi. Uzunligi 2.65 × 10⁸ m boʻlgan halqa boʻylab bu qancha masofa?', s: ['d = 2.65 × 10⁸ × 0.1 / 360', '≈ 73 600 m', '≈ 73.6 km'], e: 'Shunchalik yaqinki, joylar xalqaro kelishuv asosida taqsimlanadi.', h: 'Toʻliq aylananing ulushi.' },
  },
  // 11
  {
    t: 'match', d: 2,
    en: { p: 'Match each orbit with its description.', pairs: [['Low Earth orbit', 'about 400 km up, with a period of about 90 minutes'], ['Medium Earth orbit', 'about 20 000 km up, used by navigation satellites'], ['Geostationary orbit', 'about 35 800 km up, with a period of one day'], ['Polar orbit', 'passes over both poles while the Earth turns beneath it']], e: 'Each orbit suits a different job: close-up views, navigation, fixed communications or global mapping.', h: 'Low, middle, fixed, pole to pole.' },
    uz: { p: 'Har bir orbitani uning tavsifi bilan moslang.', pairs: [['Past Yer orbitasi', 'taxminan 400 km yuqorida, davri taxminan 90 daqiqa'], ['Oʻrta Yer orbitasi', 'taxminan 20 000 km yuqorida, navigatsiya yoʻldoshlari ishlatadi'], ['Geostatsionar orbita', 'taxminan 35 800 km yuqorida, davri bir sutka'], ['Qutbiy orbita', 'Yer ostida aylanayotganda ikkala qutb ustidan oʻtadi']], e: 'Har bir orbita boshqa vazifaga mos: yaqindan kuzatish, navigatsiya, qoʻzgʻalmas aloqa yoki global xaritalash.', h: 'Past, oʻrta, qoʻzgʻalmas, qutbdan qutbga.' },
  },
  // 12
  {
    t: 'order', d: 1,
    en: { p: 'Put these from lowest orbit to highest.', items: ['The International Space Station', 'Navigation (GPS) satellites', 'Geostationary satellites', 'The Moon'], e: 'From about 400 km to 20 000 km, 35 800 km and 384 000 km.', h: 'Closest to Earth first.' },
    uz: { p: 'Bularni eng past orbitadan eng yuqorisigacha tartiblang.', items: ['Xalqaro kosmik stansiya', 'Navigatsiya (GPS) yoʻldoshlari', 'Geostatsionar yoʻldoshlar', 'Oy'], e: 'Taxminan 400 km dan 20 000 km, 35 800 km va 384 000 km gacha.', h: 'Yerga eng yaqini birinchi.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes a geostationary satellite. Which line is wrong?', lines: ['A geostationary satellite orbits once per day', 'It must orbit above the equator', 'It hovers still because there is no gravity up there', 'It moves round in the same direction as the Earth turns'], e: 'Gravity at that height is about 0.22 m/s² — it is what keeps the satellite in orbit. The satellite moves at 3 km/s; it only LOOKS still from the turning Earth.', h: 'Is there gravity at 35 800 km?' },
    uz: { p: 'Oʻquvchi geostatsionar yoʻldoshni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Geostatsionar yoʻldosh sutkada bir marta aylanadi', 'U ekvator ustida aylanishi kerak', 'U u yerda gravitatsiya yoʻqligi uchun qotib turadi', 'U Yer aylanayotgan yoʻnalishda aylanadi'], e: 'U balandlikdagi gravitatsiya taxminan 0.22 m/s² — aynan u yoʻldoshni orbitada ushlab turadi. Yoʻldosh 3 km/s tezlikda harakatlanadi; u faqat aylanayotgan Yerdan qotib turgandek KOʻRINADI.', h: '35 800 km da gravitatsiya bormi?' },
  },
  // 14
  {
    t: 'fill', a: 24, u: 'h', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A geostationary satellite has an orbital period of about ___ hours.', e: 'Strictly 23 h 56 min — one turn of the Earth relative to the stars.', h: 'One day.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Geostatsionar yoʻldoshning aylanish davri taxminan ___ soat.', e: 'Aniqrogʻi 23 soat 56 daqiqa — Yerning yulduzlarga nisbatan bir marta aylanishi.', h: 'Bir sutka.' },
  },
  // 15
  {
    t: 'num', a: 0.223, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'Gravity falls with the square of distance from the Earth’s centre. What is g at geostationary radius? (g = 9.8 × (6.37 × 10⁶ / 4.22 × 10⁷)²)', s: ['ratio = 6.37 × 10⁶ / 4.22 × 10⁷ ≈ 0.151', 'g = 9.8 × 0.151²', '≈ 0.223 m/s²'], e: 'Weak, but exactly enough to keep the satellite moving in its circle.', h: 'Square the ratio of radii.' },
    uz: { p: 'Gravitatsiya Yer markazigacha boʻlgan masofa kvadratiga teskari kamayadi. Geostatsionar radiusda g qancha? (g = 9.8 × (6.37 × 10⁶ / 4.22 × 10⁷)²)', s: ['nisbat = 6.37 × 10⁶ / 4.22 × 10⁷ ≈ 0.151', 'g = 9.8 × 0.151²', '≈ 0.223 m/s²'], e: 'Kuchsiz, lekin yoʻldoshni aylanasida harakatlantirish uchun aynan yetarli.', h: 'Radiuslar nisbatini kvadratga oshiring.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'At geostationary height, the pull of gravity is only about 2% of its value at the Earth’s surface.', e: 'True: 0.223 / 9.8 ≈ 0.023. The satellite is in free fall around the Earth, not “beyond” gravity.', h: '0.223 compared with 9.8.' },
    uz: { p: 'Geostatsionar balandlikda tortishish kuchi Yer sirtidagi qiymatining atigi taxminan 2% ini tashkil qiladi.', e: 'Toʻgʻri: 0.223 / 9.8 ≈ 0.023. Yoʻldosh gravitatsiyadan “tashqarida” emas, Yer atrofida erkin tushishda.', h: '0.223 ni 9.8 bilan solishtiring.' },
  },
  // 17
  {
    t: 'num', a: 0.224, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'Check the orbit: what centripetal acceleration does a satellite need at 3074 m/s on a radius of 4.22 × 10⁷ m? (a = v² / r)', s: ['a = v² / r', '= 3074² / 4.22 × 10⁷', '≈ 0.224 m/s²'], e: 'It matches the gravitational field there: gravity provides exactly the centripetal acceleration needed.', h: 'v² / r.' },
    uz: { p: 'Orbitani tekshiring: 4.22 × 10⁷ m radiusda 3074 m/s tezlikdagi yoʻldoshga qanday markazga intilma tezlanish kerak? (a = v² / r)', s: ['a = v² / r', '= 3074² / 4.22 × 10⁷', '≈ 0.224 m/s²'], e: 'U yerdagi gravitatsion maydonga mos keladi: gravitatsiya aynan kerakli markazga intilma tezlanishni beradi.', h: 'v² / r.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What are the main drawbacks of geostationary orbit?', o: ['Signals are delayed, the satellites are far away, and they see the polar regions poorly', 'The satellites move too fast to track', 'The orbit is inside the atmosphere', 'Satellites there fall back to Earth within a week'], e: 'For high latitudes and fast internet, constellations in lower orbits are often used instead.', h: 'Distance has costs.' },
    uz: { p: 'Geostatsionar orbitaning asosiy kamchiliklari qanday?', o: ['Signallar kechikadi, yoʻldoshlar uzoqda va ular qutb hududlarini yomon koʻradi', 'Yoʻldoshlar kuzatish uchun juda tez harakatlanadi', 'Orbita atmosfera ichida', 'U yerdagi yoʻldoshlar bir hafta ichida Yerga qulab tushadi'], e: 'Yuqori kengliklar va tez internet uchun buning oʻrniga koʻpincha pastroq orbitalardagi turkumlar ishlatiladi.', h: 'Masofaning oʻz narxi bor.' },
  },
  // 19
  {
    t: 'num', a: 0.477, u: 's', d: 2, tol: 0.02,
    en: { p: 'In a telephone call through a geostationary satellite, your words go up and down (0.239 s), and the reply comes up and down too. What is the total delay before you hear the reply begin?', s: ['delay = 2 × 0.239', '≈ 0.477 s'], e: 'Almost half a second — why people on satellite calls often talk over each other.', h: 'Two up-and-down trips.' },
    uz: { p: 'Geostatsionar yoʻldosh orqali telefon suhbatida soʻzlaringiz yuqoriga va pastga boradi (0.239 s), javob ham yuqoriga va pastga qaytadi. Javob boshlanishini eshitguningizcha umumiy kechikish qancha?', s: ['kechikish = 2 × 0.239', '≈ 0.477 s'], e: 'Qariyb yarim soniya — shuning uchun sunʼiy yoʻldosh orqali gaplashayotgan odamlar koʻpincha bir-birining gapini boʻladi.', h: 'Ikkita yuqoriga-pastga safar.' },
  },
  // 20
  {
    t: 'num', a: 4.22e7, u: 'm', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in the orbit lab a satellite at r = 1.0 × 10⁷ m has a measured period of 9950 s. Use T ∝ r^(3/2) to predict the radius for T = 86 164 s.', s: ['r₂ = r₁ (T₂ / T₁)^(2/3)', '= 1.0 × 10⁷ × (86 164 / 9950)^(2/3) = 1.0 × 10⁷ × 4.22', '≈ 4.22 × 10⁷ m'], e: 'Your lab measurement at one radius predicts geostationary orbit without needing G or M.', h: 'Invert the 3/2 power.' },
    uz: { p: 'Amaliy: orbita laboratoriyasida r = 1.0 × 10⁷ m dagi yoʻldoshning oʻlchangan davri 9950 s. T ∝ r^(3/2) dan foydalanib, T = 86 164 s uchun radiusni bashorat qiling.', s: ['r₂ = r₁ (T₂ / T₁)^(2/3)', '= 1.0 × 10⁷ × (86 164 / 9950)^(2/3) = 1.0 × 10⁷ × 4.22', '≈ 4.22 × 10⁷ m'], e: 'Bitta radiusdagi laboratoriya oʻlchovingiz G yoki M ga ehtiyojsiz geostatsionar orbitani bashorat qiladi.', h: '3/2 darajani teskarisiga aylantiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is the period used for geostationary orbit 23 h 56 min rather than exactly 24 h?', o: ['That is how long the Earth takes to turn once relative to the stars, which the satellite must match', 'Satellites run slightly fast', 'It allows for the speed of radio signals', 'The 24 h day is only used in summer'], e: 'The 24 h solar day is a little longer because the Earth also moves along its orbit around the Sun.', h: 'Sidereal versus solar day.' },
    uz: { p: 'Amaliy: nima uchun geostatsionar orbita uchun aynan 24 soat emas, 23 soat 56 daqiqa davr ishlatiladi?', o: ['Yer yulduzlarga nisbatan bir marta aylanishi uchun shuncha vaqt ketadi va yoʻldosh aynan shunga mos kelishi kerak', 'Yoʻldoshlar biroz tez ishlaydi', 'Bu radio signallar tezligini hisobga oladi', '24 soatlik sutka faqat yozda ishlatiladi'], e: '24 soatlik quyosh sutkasi biroz uzunroq, chunki Yer Quyosh atrofidagi orbitasi boʻylab ham harakatlanadi.', h: 'Yulduz sutkasi va quyosh sutkasi.' },
  },
  // 22
  {
    t: 'num', a: 86164, u: 's', d: 1,
    en: { p: 'How many seconds are there in 23 h 56 min 4 s?', s: ['23 × 3600 = 82 800 s; 56 × 60 = 3360 s', 'total = 82 800 + 3360 + 4', '= 86 164 s'], e: 'This sidereal day is the true rotation period of the Earth.', h: 'Convert hours and minutes to seconds.' },
    uz: { p: '23 soat 56 daqiqa 4 soniyada necha soniya bor?', s: ['23 × 3600 = 82 800 s; 56 × 60 = 3360 s', 'jami = 82 800 + 3360 + 4', '= 86 164 s'], e: 'Bu yulduz sutkasi Yerning haqiqiy aylanish davri.', h: 'Soat va daqiqalarni soniyaga aylantiring.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The writer Arthur C. Clarke proposed using geostationary satellites for worldwide communication in 1945.', e: 'True. The geostationary ring is sometimes called the “Clarke orbit” in his honour.', h: 'An idea ahead of its time.' },
    uz: { p: 'Yozuvchi Artur Klark 1945 yilda butun dunyo boʻylab aloqa uchun geostatsionar yoʻldoshlardan foydalanishni taklif qilgan.', e: 'Toʻgʻri. Uning sharafiga geostatsionar halqa baʼzan “Klark orbitasi” deb ataladi.', h: 'Oʻz zamonasidan oldingi gʻoya.' },
  },
  // 24
  {
    t: 'num', a: 672, u: 'N', d: 2, tol: 0.02,
    en: { p: 'What gravitational force acts on a 3000 kg satellite in geostationary orbit, where g = 0.224 m/s²?', s: ['F = m g', '= 3000 × 0.224', '≈ 672 N'], e: 'This force is the centripetal force that bends the satellite’s path into a circle.', h: 'Weight = mg.' },
    uz: { p: 'g = 0.224 m/s² boʻlgan geostatsionar orbitadagi 3000 kg li yoʻldoshga qanday tortishish kuchi taʼsir qiladi?', s: ['F = m g', '= 3000 × 0.224', '≈ 672 N'], e: 'Bu kuch yoʻldosh yoʻlini aylanaga egadigan markazga intilma kuchdir.', h: 'Ogʻirlik = mg.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'At the end of its life, a geostationary satellite uses its last fuel to move a few hundred kilometres higher, into a “graveyard orbit”. Why?', o: ['To free its valuable slot and avoid collisions with working satellites', 'To fall back to Earth faster', 'To take better photographs', 'To save fuel for later'], e: 'Bringing it down would take far more fuel than raising it slightly.', h: 'Clearing the ring.' },
    uz: { p: 'Xizmat muddati oxirida geostatsionar yoʻldosh oxirgi yoqilgʻisi bilan bir necha yuz kilometr yuqoriga — “qabriston orbitasi”ga koʻtariladi. Nima uchun?', o: ['Qimmatli joyini boʻshatish va ishlayotgan yoʻldoshlar bilan toʻqnashuvdan qochish uchun', 'Yerga tezroq qaytib tushish uchun', 'Yaxshiroq suratga olish uchun', 'Yoqilgʻini keyinga tejash uchun'], e: 'Uni pastga tushirish biroz koʻtarishdan ancha koʻp yoqilgʻi talab qilardi.', h: 'Halqani tozalash.' },
  },
  // 26
  {
    t: 'num', a: 2.66e7, u: 'm', d: 3, tol: 0.02,
    en: { p: 'If the Earth spun twice as fast (a 12-hour day), what would the radius of “geostationary” orbit be? (r ∝ T^(2/3), present r = 4.22 × 10⁷ m)', s: ['r₂ = r₁ × (1/2)^(2/3)', '= 4.22 × 10⁷ × 0.630', '≈ 2.66 × 10⁷ m'], e: 'A faster-spinning planet would have its stationary orbit much closer in.', h: 'Halve T, then use the 2/3 power.' },
    uz: { p: 'Agar Yer ikki baravar tez aylansa (12 soatlik sutka), “geostatsionar” orbita radiusi qancha boʻlardi? (r ∝ T^(2/3), hozirgi r = 4.22 × 10⁷ m)', s: ['r₂ = r₁ × (1/2)^(2/3)', '= 4.22 × 10⁷ × 0.630', '≈ 2.66 × 10⁷ m'], e: 'Tezroq aylanadigan sayyoraning qoʻzgʻalmas orbitasi ancha yaqinroqda boʻlardi.', h: 'T ni ikkiga boʻling, soʻng 2/3 darajadan foydalaning.' },
  },
]);

export const xGeostationary: Lesson = {
  id: 'x-geostationary',
  title: 'Geostationary Orbit',
  tagline: 'Satellites that hang still in the sky',
  level: 2,
  hook: 'Look at the satellite dishes on a street: they all point at the same empty patch of sky, and never move. Up there, 35 800 km away, a satellite is racing at 3 km/s — and keeping perfect pace with the turning Earth.',
  teaser: 'Next time: life in low Earth orbit, and the thin air that slowly drags satellites down.',
  concepts: [
    { heading: 'Keeping pace with the Earth', body: 'A **geostationary** satellite orbits above the **equator**, in the same direction as the Earth turns, with a period of one **sidereal day** (23 h 56 min). From the ground it seems to stay still.' },
    { heading: 'Only one radius works', body: 'From T = 2π√(r³ / GM), the period fixes the radius: **r = ∛(GMT² / 4π²) ≈ 42 200 km**, or about **35 800 km** above the surface. The orbital speed there is about **3.07 km/s**.' },
    { heading: 'Uses', body: 'Fixed dishes can point at it for years, so it is ideal for **TV, communications and weather** satellites. About **three** satellites can cover nearly all the Earth except the poles.' },
    { heading: 'Limits', body: 'Signals take about **0.24 s** up and down, the polar regions are poorly covered, and the single ring is crowded. Old satellites are moved to a **graveyard orbit**.' },
  ],
  formulas: [
    {
      name: 'Radius for a given period',
      expr: 'r = ∛(G M T² / 4π²)',
      vars: [
        { sym: 'r', meaning: 'orbit radius (from Earth’s centre)', unit: 'm' },
        { sym: 'G M', meaning: 'Earth’s gravitational parameter, 3.99 × 10¹⁴', unit: 'm³/s²' },
        { sym: 'T', meaning: 'orbital period (86 164 s for geostationary)', unit: 's' },
      ],
      note: 'Height above the surface h = r − 6.37 × 10⁶ m. Orbital speed v = 2πr / T.',
    },
  ],
  visual: { kind: 'orbit', caption: 'Raise the orbit until its period matches one turn of the Earth: the satellite then keeps pace with the ground beneath it.' },
  worked: {
    title: 'Finding geostationary height',
    steps: ['T = 86 164 s, GM = 3.99 × 10¹⁴ m³/s²', 'r³ = GMT² / 4π² ≈ 7.50 × 10²² m³, so r ≈ 4.22 × 10⁷ m', 'h = r − R = 4.22 × 10⁷ − 6.37 × 10⁶ ≈ 3.58 × 10⁷ m', 'Speed v = 2πr / T ≈ 3074 m/s'],
  },
  objectives: ['Explain the conditions for a geostationary orbit', 'Calculate its radius, height and speed from the period', 'Describe its uses and drawbacks, including signal delay'],
  realWorld: 'Weather images on the news showing whole hemispheres of swirling clouds come from geostationary satellites, which photograph the same view every few minutes.',
  questions: geoQs.questions,
  review: ['Above the equator, period one sidereal day, same direction as Earth’s spin.', 'r = ∛(GMT² / 4π²) ≈ 42 200 km; height ≈ 35 800 km; v ≈ 3.07 km/s.', 'Fixed dishes; three satellites cover most of the Earth.', 'Signal delay ≈ 0.24 s up and down; crowded ring; graveyard orbits.'],
};

export const xGeostationaryUz: LessonPack = {
  c: [
    ['Yer bilan bir maromda', '**Geostatsionar** yoʻldosh **ekvator** ustida, Yer aylanayotgan yoʻnalishda, bitta **yulduz sutkasi** (23 soat 56 daqiqa) davr bilan aylanadi. Yerdan u qotib turgandek koʻrinadi.'],
    ['Faqat bitta radius mos keladi', 'T = 2π√(r³ / GM) dan davr radiusni belgilaydi: **r = ∛(GMT² / 4π²) ≈ 42 200 km**, yaʼni sirtdan taxminan **35 800 km** yuqorida. U yerda orbital tezlik taxminan **3.07 km/s**.'],
    ['Qoʻllanishi', 'Qoʻzgʻalmas antennalar unga yillab qaratilishi mumkin, shuning uchun u **TV, aloqa va ob-havo** yoʻldoshlari uchun ideal. Taxminan **uchta** yoʻldosh qutblardan tashqari deyarli butun Yerni qamrab oladi.'],
    ['Cheklovlar', 'Signallar yuqoriga va pastga taxminan **0.24 s** ketadi, qutb hududlari yomon qamraladi va yagona halqa tiqilinch. Eski yoʻldoshlar **qabriston orbitasiga** olib chiqiladi.'],
  ],
  f: [{ n: 'Berilgan davr uchun radius', v: ['orbita radiusi (Yer markazidan)', 'Yerning gravitatsion parametri, 3.99 × 10¹⁴', 'aylanish davri (geostatsionar uchun 86 164 s)'], note: 'Sirtdan balandlik h = r − 6.37 × 10⁶ m. Orbital tezlik v = 2πr / T.' }],
  cap: 'Orbitani uning davri Yerning bir marta aylanishiga teng boʻlguncha koʻtaring: shunda yoʻldosh ostidagi yer bilan bir maromda yuradi.',
  w: { t: 'Geostatsionar balandlikni topish', s: ['T = 86 164 s, GM = 3.99 × 10¹⁴ m³/s²', 'r³ = GMT² / 4π² ≈ 7.50 × 10²² m³, demak r ≈ 4.22 × 10⁷ m', 'h = r − R = 4.22 × 10⁷ − 6.37 × 10⁶ ≈ 3.58 × 10⁷ m', 'Tezlik v = 2πr / T ≈ 3074 m/s'] },
  obj: ['Geostatsionar orbita shartlarini tushuntirish', 'Davrdan uning radiusi, balandligi va tezligini hisoblash', 'Uning qoʻllanishi va kamchiliklarini, jumladan signal kechikishini tasvirlash'],
  rw: 'Yangiliklarda butun yarimsharlardagi aylanayotgan bulutlarni koʻrsatadigan ob-havo tasvirlari bir xil manzarani har bir necha daqiqada suratga oladigan geostatsionar yoʻldoshlardan keladi.',
  r: ['Ekvator ustida, davri bir yulduz sutkasi, Yer aylanishi bilan bir yoʻnalishda.', 'r = ∛(GMT² / 4π²) ≈ 42 200 km; balandlik ≈ 35 800 km; v ≈ 3.07 km/s.', 'Qoʻzgʻalmas antennalar; uchta yoʻldosh Yerning koʻp qismini qamraydi.', 'Signal kechikishi yuqoriga va pastga ≈ 0.24 s; tiqilinch halqa; qabriston orbitalari.'],
  hk: 'Koʻchadagi sunʼiy yoʻldosh antennalariga qarang: ularning hammasi osmonning bir xil boʻsh qismiga qaragan va hech qachon qimirlamaydi. U yerda, 35 800 km uzoqlikda, yoʻldosh 3 km/s tezlikda chopmoqda — va aylanayotgan Yer bilan mukammal bir maromda yurmoqda.',
  tz: 'Keyingi safar: past Yer orbitasidagi hayot va yoʻldoshlarni asta-sekin pastga tortadigan siyrak havo.',
  q: geoQs.uz,
};

export const NEW_AERO_5 = [
  { unitId: 'aerospace-u2', lesson: xKeplerLaws, uz: xKeplerLawsUz, title: 'Kepler qonunlari', tagline: 'Har bir orbitani tasvirlaydigan uchta qoida', prediction: { en: 'Do you think the Earth moves at the same speed all the way round its orbit, or faster at some times of year?', uz: 'Sizningcha, Yer orbitasi boʻylab doimo bir xil tezlikda harakatlanadimi yoki yilning baʼzi paytlarida tezroqmi?' } },
  { unitId: 'aerospace-u2', lesson: xWeighingPlanets, uz: xWeighingPlanetsUz, title: 'Sayyoralarni tortish', tagline: 'Orbitadan dunyo massasini topish', prediction: { en: 'No scale is big enough to weigh the Earth. How do you think scientists found its mass?', uz: 'Yerni tortish uchun yetarlicha katta tarozi yoʻq. Sizningcha, olimlar uning massasini qanday topgan?' } },
  { unitId: 'aerospace-u2', lesson: xGeostationary, uz: xGeostationaryUz, title: 'Geostatsionar orbita', tagline: 'Osmonda qotib turadigan yoʻldoshlar', prediction: { en: 'Satellite-TV dishes never move. Do you think the satellite they point at is standing still in space?', uz: 'Sunʼiy yoʻldosh TV antennalari hech qachon qimirlamaydi. Sizningcha, ular qaragan yoʻldosh koinotda qimirlamay turibdimi?' } },
];
