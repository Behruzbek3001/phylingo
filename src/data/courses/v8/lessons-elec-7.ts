import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 7 (unit “Magnetism and Induction”): charged particles in magnetic fields, magnetic flux. */

// ─────────────────────────────── Charged Particles in Magnetic Fields ───────────────────────────────

const pfQs = bank('e-particle-field', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A charged particle moves at right angles to a uniform magnetic field. What path does it follow?', o: ['A circle, because the force is always at right angles to its velocity', 'A straight line', 'A parabola', 'A spiral inwards to the centre'], e: 'A force perpendicular to the motion changes the direction but not the speed — exactly what is needed for circular motion.', h: 'Force always at 90° to velocity.' },
    uz: { p: 'Zaryadlangan zarra bir jinsli magnit maydonga perpendikulyar harakatlanadi. U qanday yoʻl boʻylab harakatlanadi?', o: ['Aylana, chunki kuch doim uning tezligiga perpendikulyar', 'Toʻgʻri chiziq', 'Parabola', 'Markazga qarab ichkariga spiral'], e: 'Harakatga perpendikulyar kuch tezlik kattaligini emas, yoʻnalishini oʻzgartiradi — aylanma harakat uchun aynan shu kerak.', h: 'Kuch doim tezlikka 90° da.' },
  },
  // 2
  {
    t: 'num', a: 3.2e-15, u: 'N', d: 2,
    en: { p: 'An electron moves at 2.0 × 10⁷ m/s at right angles to a field of 1.0 × 10⁻³ T. What force acts on it? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = B Q v', '= 1.0 × 10⁻³ × 1.6 × 10⁻¹⁹ × 2.0 × 10⁷', '= 3.2 × 10⁻¹⁵ N'], e: 'The force depends on the charge, the speed and the field strength.', h: 'F = BQv.' },
    uz: { p: 'Elektron 1.0 × 10⁻³ T maydonga perpendikulyar ravishda 2.0 × 10⁷ m/s tezlikda harakatlanadi. Unga qanday kuch taʼsir qiladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = B Q v', '= 1.0 × 10⁻³ × 1.6 × 10⁻¹⁹ × 2.0 × 10⁷', '= 3.2 × 10⁻¹⁵ N'], e: 'Kuch zaryad, tezlik va maydon kuchiga bogʻliq.', h: 'F = BQv.' },
  },
  // 3
  {
    t: 'num', a: 0.114, u: 'm', d: 3, tol: 0.02,
    en: { p: 'What is the radius of that electron’s circular path? (m = 9.1 × 10⁻³¹ kg, v = 2.0 × 10⁷ m/s, B = 1.0 × 10⁻³ T)', s: ['r = m v / (B Q)', '= 9.1 × 10⁻³¹ × 2.0 × 10⁷ / (1.0 × 10⁻³ × 1.6 × 10⁻¹⁹)', '≈ 0.114 m'], e: 'The magnetic force provides the centripetal force: BQv = mv²/r, so r = mv/(BQ).', h: 'Set BQv equal to mv²/r.' },
    uz: { p: 'Oʻsha elektron aylana yoʻlining radiusi qancha? (m = 9.1 × 10⁻³¹ kg, v = 2.0 × 10⁷ m/s, B = 1.0 × 10⁻³ T)', s: ['r = m v / (B Q)', '= 9.1 × 10⁻³¹ × 2.0 × 10⁷ / (1.0 × 10⁻³ × 1.6 × 10⁻¹⁹)', '≈ 0.114 m'], e: 'Magnit kuch markazga intilma kuchni taʼminlaydi: BQv = mv²/r, demak r = mv/(BQ).', h: 'BQv ni mv²/r ga tenglang.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A magnetic field cannot change the speed of a charged particle, only its direction.', e: 'True. The force is always at right angles to the motion, so it does no work on the particle.', h: 'Perpendicular force does no work.' },
    uz: { p: 'Magnit maydon zaryadlangan zarraning tezlik kattaligini oʻzgartira olmaydi, faqat yoʻnalishini.', e: 'Toʻgʻri. Kuch doim harakatga perpendikulyar, shuning uchun u zarra ustida ish bajarmaydi.', h: 'Perpendikulyar kuch ish bajarmaydi.' },
  },
  // 5
  {
    t: 'num', a: 0.0209, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A proton (m = 1.67 × 10⁻²⁷ kg) moves at 1.0 × 10⁶ m/s at right angles to a 0.50 T field. What is the radius of its path? (e = 1.6 × 10⁻¹⁹ C)', s: ['r = m v / (B Q)', '= 1.67 × 10⁻²⁷ × 1.0 × 10⁶ / (0.50 × 1.6 × 10⁻¹⁹)', '≈ 0.0209 m'], e: 'About 2 cm — much tighter than the electron’s circle, because the field is far stronger.', h: 'r = mv / (BQ).' },
    uz: { p: 'Proton (m = 1.67 × 10⁻²⁷ kg) 0.50 T maydonga perpendikulyar ravishda 1.0 × 10⁶ m/s tezlikda harakatlanadi. Uning yoʻli radiusi qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['r = m v / (B Q)', '= 1.67 × 10⁻²⁷ × 1.0 × 10⁶ / (0.50 × 1.6 × 10⁻¹⁹)', '≈ 0.0209 m'], e: 'Taxminan 2 sm — elektron aylanasidan ancha tor, chunki maydon ancha kuchli.', h: 'r = mv / (BQ).' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A particle’s speed is doubled in the same field. What happens to the radius of its circle?', o: ['It doubles', 'It halves', 'It stays the same', 'It quadruples'], e: 'r = mv / (BQ), so r ∝ v. Faster particles are harder to turn.', h: 'r ∝ v.' },
    uz: { p: 'Zarraning tezligi bir xil maydonda ikki baravar oshiriladi. Uning aylanasi radiusiga nima boʻladi?', o: ['U ikki baravar ortadi', 'U ikki baravar kamayadi', 'U oʻzgarmaydi', 'U toʻrt baravar ortadi'], e: 'r = mv / (BQ), demak r ∝ v. Tezroq zarralarni burish qiyinroq.', h: 'r ∝ v.' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Match each change with its effect on the radius of a charged particle’s circle.', pairs: [['Doubling the speed', 'radius doubles'], ['Doubling the field strength', 'radius halves'], ['Doubling the mass', 'radius doubles too'], ['Doubling the charge', 'radius is halved as well']], e: 'All follow from r = mv / (BQ).', h: 'r = mv / (BQ).' },
    uz: { p: 'Har bir oʻzgarishni zaryadlangan zarra aylanasi radiusiga taʼsiri bilan moslang.', pairs: [['Tezlikni ikki baravar oshirish', 'radius ikki baravar ortadi'], ['Maydon kuchini ikki baravar oshirish', 'radius ikki baravar kamayadi'], ['Massani ikki baravar oshirish', 'radius ham ikki baravar ortadi'], ['Zaryadni ikki baravar oshirish', 'radius ham ikki baravar kamayadi']], e: 'Hammasi r = mv / (BQ) dan kelib chiqadi.', h: 'r = mv / (BQ).' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A charged particle moves exactly parallel to a magnetic field. What force acts on it?', o: ['No force at all', 'A force along its motion', 'A force making it circle', 'A force stopping it'], e: 'F = BQv sin θ, and θ = 0, so F = 0. The particle carries straight on.', h: 'sin 0° = 0.' },
    uz: { p: 'Zaryadlangan zarra magnit maydonga aynan parallel harakatlanadi. Unga qanday kuch taʼsir qiladi?', o: ['Umuman kuch taʼsir qilmaydi', 'Harakati boʻylab kuch', 'Uni aylantiradigan kuch', 'Uni toʻxtatadigan kuch'], e: 'F = BQv sin θ va θ = 0, demak F = 0. Zarra toʻgʻri davom etadi.', h: 'sin 0° = 0.' },
  },
  // 9
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses an electron circling in a magnetic field. Which line is wrong?', lines: ['The magnetic force is always perpendicular to its velocity', 'This force provides the centripetal force: BQv = mv²/r', 'The force does work on the electron, so it speeds up as it circles', 'The radius is r = mv / (BQ)'], e: 'A force perpendicular to the motion does NO work, so the electron’s speed — and kinetic energy — stay constant.', h: 'Does a perpendicular force do work?' },
    uz: { p: 'Oʻquvchi magnit maydonda aylanayotgan elektronni tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Magnit kuch doim uning tezligiga perpendikulyar', 'Bu kuch markazga intilma kuchni taʼminlaydi: BQv = mv²/r', 'Kuch elektron ustida ish bajaradi, shuning uchun u aylanayotib tezlashadi', 'Radius r = mv / (BQ)'], e: 'Harakatga perpendikulyar kuch ISH BAJARMAYDI, shuning uchun elektronning tezligi — va kinetik energiyasi — oʻzgarmas qoladi.', h: 'Perpendikulyar kuch ish bajaradimi?' },
  },
  // 10
  {
    t: 'num', a: 3.57e-8, u: 's', d: 3, tol: 0.02,
    en: { p: 'How long does the electron (m = 9.1 × 10⁻³¹ kg) take to go once round its circle in a 1.0 × 10⁻³ T field? (T = 2πm / (BQ))', s: ['T = 2π m / (B Q)', '= 2π × 9.1 × 10⁻³¹ / (1.0 × 10⁻³ × 1.6 × 10⁻¹⁹)', '≈ 3.57 × 10⁻⁸ s'], e: 'Remarkably, the period does not depend on the speed: faster electrons move in bigger circles and take the same time.', h: 'The speed cancels out.' },
    uz: { p: 'Elektron (m = 9.1 × 10⁻³¹ kg) 1.0 × 10⁻³ T maydonda oʻz aylanasini bir marta aylanib chiqishiga qancha vaqt ketadi? (T = 2πm / (BQ))', s: ['T = 2π m / (B Q)', '= 2π × 9.1 × 10⁻³¹ / (1.0 × 10⁻³ × 1.6 × 10⁻¹⁹)', '≈ 3.57 × 10⁻⁸ s'], e: 'Ajablanarlisi, davr tezlikka bogʻliq emas: tezroq elektronlar kattaroq aylanalarda harakatlanadi va bir xil vaqt sarflaydi.', h: 'Tezlik qisqarib ketadi.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a mass spectrometer, ions of the same charge and speed enter a magnetic field. Two isotopes of carbon, ¹²C and ¹⁴C, are present. Which follows the larger circle?', o: ['¹⁴C, because the heavier ion has a larger radius', '¹²C, because it is lighter', 'Both follow the same circle', 'Neither is deflected'], e: 'r = mv/(BQ): with the same v, B and Q, the radius is proportional to mass, so the isotopes land in different places.', h: 'r ∝ m.' },
    uz: { p: 'Mass-spektrometrda bir xil zaryad va tezlikdagi ionlar magnit maydonga kiradi. Uglerodning ikki izotopi, ¹²C va ¹⁴C, mavjud. Qaysi biri kattaroq aylana boʻylab harakatlanadi?', o: ['¹⁴C, chunki ogʻirroq ionning radiusi kattaroq', '¹²C, chunki u yengilroq', 'Ikkalasi bir xil aylana boʻylab', 'Hech biri ogʻmaydi'], e: 'r = mv/(BQ): bir xil v, B va Q da radius massaga proporsional, shuning uchun izotoplar turli joylarga tushadi.', h: 'r ∝ m.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of a simple mass spectrometer in order.', items: ['Atoms are ionised', 'The ions are accelerated by an electric field', 'Ions of one speed are selected', 'A magnetic field bends them into circles', 'A detector records where each mass lands'], e: 'Each mass follows a different radius, so the detector separates isotopes and identifies substances.', h: 'Ionise, accelerate, select, bend, detect.' },
    uz: { p: 'Oddiy mass-spektrometr bosqichlarini tartiblang.', items: ['Atomlar ionlashtiriladi', 'Ionlar elektr maydon bilan tezlashtiriladi', 'Bir xil tezlikdagi ionlar tanlanadi', 'Magnit maydon ularni aylanalarga egadi', 'Detektor har bir massa qayerga tushishini qayd etadi'], e: 'Har bir massa turli radius boʻylab harakatlanadi, shuning uchun detektor izotoplarni ajratadi va moddalarni aniqlaydi.', h: 'Ionlash, tezlashtirish, tanlash, egish, aniqlash.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Doubling the speed of a charged particle in a magnetic field multiplies the force on it by ___.', e: 'F = BQv, so the force is proportional to the speed: doubling v doubles F, a factor of 2.', h: 'F ∝ v.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Magnit maydondagi zaryadlangan zarraning tezligini ikki baravar oshirish unga taʼsir qiluvchi kuchni ___ ga koʻpaytiradi.', e: 'F = BQv, demak kuch tezlikka proporsional: v ni ikki baravar oshirish F ni ikki baravar oshiradi, koʻpaytuvchi 2.', h: 'F ∝ v.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What causes the aurora (northern and southern lights)?', o: ['Charged particles from the Sun are guided by the Earth’s magnetic field towards the poles, where they make the upper atmosphere glow', 'Sunlight reflecting off polar ice', 'Lightning near the poles', 'The Moon’s reflection'], e: 'The particles spiral along the field lines, which crowd together near the magnetic poles, so the glow appears at high latitudes.', h: 'Charged particles follow field lines.' },
    uz: { p: 'Qutb yogʻdusiga (shimoliy va janubiy yogʻdu) nima sabab boʻladi?', o: ['Quyoshdan kelgan zaryadlangan zarralarni Yer magnit maydoni qutblarga yoʻnaltiradi, u yerda ular yuqori atmosferani yorituvchi qiladi', 'Quyosh nurining qutb muzidan qaytishi', 'Qutblar yaqinidagi chaqmoq', 'Oyning aksi'], e: 'Zarralar qutblar yaqinida zichlashadigan maydon chiziqlari boʻylab spiral boʻlib harakatlanadi, shuning uchun yogʻdu yuqori kengliklarda paydo boʻladi.', h: 'Zaryadlangan zarralar maydon chiziqlariga ergashadi.' },
  },
  // 15
  {
    t: 'num', a: 15.2, u: 'MHz', d: 3, tol: 0.02,
    en: { p: 'In a cyclotron, a proton circles in a 1.0 T field. What is its frequency of rotation, in megahertz? (f = BQ / (2πm), m = 1.67 × 10⁻²⁷ kg)', s: ['f = B Q / (2π m)', '= 1.0 × 1.6 × 10⁻¹⁹ / (2π × 1.67 × 10⁻²⁷) ≈ 1.52 × 10⁷ Hz', '≈ 15.2 MHz'], e: 'Because this frequency does not depend on speed, a fixed-frequency alternating voltage can give the proton a kick on every half turn.', h: 'f = 1/T.' },
    uz: { p: 'Siklotronda proton 1.0 T maydonda aylanadi. Uning aylanish chastotasi megagersda qancha? (f = BQ / (2πm), m = 1.67 × 10⁻²⁷ kg)', s: ['f = B Q / (2π m)', '= 1.0 × 1.6 × 10⁻¹⁹ / (2π × 1.67 × 10⁻²⁷) ≈ 1.52 × 10⁷ Hz', '≈ 15.2 MHz'], e: 'Bu chastota tezlikka bogʻliq boʻlmagani uchun oʻzgarmas chastotali oʻzgaruvchan kuchlanish protonga har yarim aylanishda turtki bera oladi.', h: 'f = 1/T.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A proton and an electron with the same speed in the same field curve in opposite directions.', e: 'True. Their charges have opposite signs, so the forces are opposite. The electron, being far lighter, also curves in a much smaller circle.', h: 'Opposite charges.' },
    uz: { p: 'Bir xil maydonda bir xil tezlikdagi proton va elektron qarama-qarshi tomonlarga egiladi.', e: 'Toʻgʻri. Ularning zaryadlari qarama-qarshi ishorali, shuning uchun kuchlar qarama-qarshi. Ancha yengil boʻlgan elektron ham ancha kichikroq aylana boʻylab egiladi.', h: 'Qarama-qarshi zaryadlar.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a particle detector, a track curves into a tighter and tighter spiral. What does this show?', o: ['The particle is losing speed (energy) as it travels, so its radius r = mv/(BQ) keeps shrinking', 'The field is getting weaker', 'The particle is gaining charge', 'The particle is speeding up'], e: 'Collisions with the detector material slow the particle down, so it spirals inwards.', h: 'Smaller v → smaller r.' },
    uz: { p: 'Zarralar detektorida iz tobora torayib boradigan spiralga egiladi. Bu nimani koʻrsatadi?', o: ['Zarra harakatlanayotib tezlik (energiya) yoʻqotmoqda, shuning uchun uning radiusi r = mv/(BQ) kichrayib boradi', 'Maydon kuchsizlanmoqda', 'Zarra zaryad olmoqda', 'Zarra tezlashmoqda'], e: 'Detektor materiali bilan toʻqnashuvlar zarrani sekinlashtiradi, shuning uchun u ichkariga spiral boʻlib kiradi.', h: 'Kichikroq v → kichikroq r.' },
  },
  // 18
  {
    t: 'num', a: 1.6e-14, u: 'N', d: 2,
    en: { p: 'An alpha particle (charge 3.2 × 10⁻¹⁹ C) moves at 5.0 × 10⁵ m/s at right angles to a 0.10 T field. What force acts on it?', s: ['F = B Q v', '= 0.10 × 3.2 × 10⁻¹⁹ × 5.0 × 10⁵', '= 1.6 × 10⁻¹⁴ N'], e: 'An alpha particle carries twice the electron’s charge, so it feels twice the force at the same speed.', h: 'F = BQv.' },
    uz: { p: 'Alfa-zarra (zaryadi 3.2 × 10⁻¹⁹ C) 0.10 T maydonga perpendikulyar ravishda 5.0 × 10⁵ m/s tezlikda harakatlanadi. Unga qanday kuch taʼsir qiladi?', s: ['F = B Q v', '= 0.10 × 3.2 × 10⁻¹⁹ × 5.0 × 10⁵', '= 1.6 × 10⁻¹⁴ N'], e: 'Alfa-zarra elektron zaryadidan ikki baravar koʻp zaryad tashiydi, shuning uchun bir xil tezlikda ikki baravar kuch sezadi.', h: 'F = BQv.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which hand rule gives the direction of the force on a positive charge moving in a magnetic field?', o: ['Fleming’s left-hand rule, with the second finger along the direction of motion of the positive charge', 'The right-hand grip rule', 'Fleming’s right-hand rule', 'No rule applies'], e: 'A moving positive charge is like a current. For an electron, point the second finger opposite to its motion.', h: 'A moving charge is a current.' },
    uz: { p: 'Magnit maydonda harakatlanayotgan musbat zaryadga taʼsir qiluvchi kuch yoʻnalishini qaysi qoʻl qoidasi beradi?', o: ['Fleming chap qoʻl qoidasi, oʻrta barmoq musbat zaryad harakati yoʻnalishi boʻylab', 'Oʻng qoʻl gʻaltak qoidasi', 'Fleming oʻng qoʻl qoidasi', 'Hech qanday qoida qoʻllanilmaydi'], e: 'Harakatlanayotgan musbat zaryad tokka oʻxshaydi. Elektron uchun oʻrta barmoqni uning harakatiga teskari yoʻnaltiring.', h: 'Harakatlanayotgan zaryad — tok.' },
  },
  // 20
  {
    t: 'num', a: 1.77e11, u: 'C/kg', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: in a fine-beam tube, electrons accelerated through 200 V move in a circle of radius 0.050 m in a 9.5 × 10⁻⁴ T field. Using e/m = 2V / (B²r²), what is the electron’s charge-to-mass ratio?', s: ['e/m = 2V / (B² r²)', '= 400 / ((9.5 × 10⁻⁴)² × 0.050²) = 400 / 2.26 × 10⁻⁹', '≈ 1.77 × 10¹¹ C/kg'], e: 'Very close to the accepted 1.76 × 10¹¹ C/kg — the measurement J. J. Thomson pioneered.', h: 'Substitute carefully; square B and r.' },
    uz: { p: 'Amaliy: ingichka dastali trubkada 200 V orqali tezlashtirilgan elektronlar 9.5 × 10⁻⁴ T maydonda radiusi 0.050 m boʻlgan aylana boʻylab harakatlanadi. e/m = 2V / (B²r²) dan foydalanib, elektronning zaryad-massa nisbati qancha?', s: ['e/m = 2V / (B² r²)', '= 400 / ((9.5 × 10⁻⁴)² × 0.050²) = 400 / 2.26 × 10⁻⁹', '≈ 1.77 × 10¹¹ C/kg'], e: 'Qabul qilingan 1.76 × 10¹¹ C/kg ga juda yaqin — J. J. Tomson boshlab bergan oʻlchash.', h: 'Ehtiyotkorlik bilan qoʻying; B va r ni kvadratga oshiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: how should you measure the beam’s diameter to avoid parallax error?', o: ['Line up the beam with its reflection in a mirror behind the scale, or use a scale fixed inside the tube', 'Look at the beam from an angle', 'Estimate it by eye from across the room', 'Measure it with the lights on so the beam is fainter'], e: 'Viewing straight on — confirmed by a mirror or an internal scale — ensures you read the true position of each side of the circle.', h: 'View straight on.' },
    uz: { p: 'Amaliy: parallaks xatosidan qochish uchun dasta diametrini qanday oʻlchash kerak?', o: ['Dastani shkala ortidagi koʻzgudagi aksi bilan bir chiziqqa keltirish yoki trubka ichiga mahkamlangan shkaladan foydalanish', 'Dastaga burchak ostida qarash', 'Xonaning narigi tomonidan koʻz bilan chamalash', 'Dasta xiraroq boʻlishi uchun chiroqlar yoniq holda oʻlchash'], e: 'Toʻgʻridan qarash — koʻzgu yoki ichki shkala bilan tasdiqlangan — aylananing har bir tomonining haqiqiy oʻrnini oʻqishni taʼminlaydi.', h: 'Toʻgʻridan qarang.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A magnetic field exerts a force on a moving charge but not on a stationary one.', e: 'True. F = BQv: with v = 0 there is no magnetic force.', h: 'F = BQv.' },
    uz: { p: 'Magnit maydon harakatlanayotgan zaryadga kuch bilan taʼsir qiladi, lekin qoʻzgʻalmas zaryadga taʼsir qilmaydi.', e: 'Toʻgʻri. F = BQv: v = 0 boʻlganda magnit kuch yoʻq.', h: 'F = BQv.' },
  },
  // 23
  {
    t: 'num', a: 0.057, u: 'm', d: 3, tol: 0.02,
    en: { p: 'The electron that moved in a 0.114 m circle in a 1.0 × 10⁻³ T field now enters a 2.0 × 10⁻³ T field at the same speed. What is its new radius?', s: ['r ∝ 1/B', 'r = 0.114 / 2', '≈ 0.057 m'], e: 'A stronger field bends the particle more sharply.', h: 'r = mv / (BQ).' },
    uz: { p: '1.0 × 10⁻³ T maydonda 0.114 m aylana boʻylab harakatlangan elektron endi bir xil tezlikda 2.0 × 10⁻³ T maydonga kiradi. Uning yangi radiusi qancha?', s: ['r ∝ 1/B', 'r = 0.114 / 2', '≈ 0.057 m'], e: 'Kuchliroq maydon zarrani keskinroq egadi.', h: 'r = mv / (BQ).' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do old cathode-ray TVs and some particle accelerators use magnetic fields?', o: ['To steer beams of charged particles to exactly where they are wanted', 'To speed the particles up', 'To create the particles', 'To cool the particles'], e: 'Coils around the tube bent the electron beam to sweep across the screen. Accelerators use magnets to bend beams round a ring.', h: 'Magnets steer, they don’t speed up.' },
    uz: { p: 'Nima uchun eski kineskopli televizorlar va baʼzi zarralar tezlatgichlari magnit maydonlardan foydalanadi?', o: ['Zaryadlangan zarralar dastalarini aynan kerakli joyga yoʻnaltirish uchun', 'Zarralarni tezlashtirish uchun', 'Zarralarni yaratish uchun', 'Zarralarni sovutish uchun'], e: 'Trubka atrofidagi gʻaltaklar ekran boʻylab yurish uchun elektron dastasini egardi. Tezlatgichlar dastalarni halqa boʻylab egish uchun magnitlardan foydalanadi.', h: 'Magnitlar yoʻnaltiradi, tezlashtirmaydi.' },
  },
  // 25
  {
    t: 'num', a: 2, u: '', d: 2,
    en: { p: 'An alpha particle has twice the charge and about four times the mass of a proton. At the same speed in the same field, how many times larger is its radius?', s: ['r = mv / (BQ) ∝ m / Q', 'Ratio = 4 / 2', '= 2'], e: 'Its extra mass outweighs its extra charge, so it curves less tightly.', h: 'Compare m / Q.' },
    uz: { p: 'Alfa-zarraning zaryadi protonnikidan ikki baravar, massasi esa taxminan toʻrt baravar katta. Bir xil maydonda bir xil tezlikda uning radiusi necha baravar katta?', s: ['r = mv / (BQ) ∝ m / Q', 'Nisbat = 4 / 2', '= 2'], e: 'Uning qoʻshimcha massasi qoʻshimcha zaryadidan ustun keladi, shuning uchun u kamroq keskin egiladi.', h: 'm / Q ni solishtiring.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A charged particle moving in a circle in a magnetic field gradually gains kinetic energy from the field.', e: 'False. The force is perpendicular to the motion, so no work is done and the kinetic energy stays constant.', h: 'No work, no energy change.' },
    uz: { p: 'Magnit maydonda aylana boʻylab harakatlanayotgan zaryadlangan zarra asta-sekin maydondan kinetik energiya oladi.', e: 'Notoʻgʻri. Kuch harakatga perpendikulyar, shuning uchun ish bajarilmaydi va kinetik energiya oʻzgarmas qoladi.', h: 'Ish yoʻq — energiya oʻzgarishi yoʻq.' },
  },
]);

export const eParticleField: Lesson = {
  id: 'e-particle-field',
  title: 'Charged Particles in Magnetic Fields',
  tagline: 'Bending beams into circles',
  level: 3,
  hook: 'High above the poles, the sky glows green and red as particles from the Sun crash into the air. Why do they arrive at the poles and not over the equator?',
  teaser: 'Next time: magnetic flux — counting field lines through a coil.',
  concepts: [
    { heading: 'Force on a moving charge', body: 'A charge Q moving at speed v across a magnetic field B feels **F = BQv sin θ**, at right angles to both the field and the motion (Fleming’s left-hand rule, treating a positive charge as a current). A charge at rest, or moving along the field, feels no force.' },
    { heading: 'Circular motion', body: 'Because the force is always perpendicular to the velocity, it does **no work**: the speed is constant and the particle moves in a **circle**. Setting BQv = mv²/r gives **r = mv / (BQ)**.' },
    { heading: 'Period and frequency', body: 'The time for one circle, **T = 2πm / (BQ)**, does not depend on speed. This is the principle of the **cyclotron**, which accelerates particles with a fixed-frequency voltage.' },
    { heading: 'Uses and nature', body: '**Mass spectrometers** separate isotopes because heavier ions follow bigger circles. Magnets steer beams in **accelerators** and old TV tubes. The Earth’s field guides solar particles to the poles, creating the **aurora**.' },
  ],
  formulas: [
    {
      name: 'Radius of a charged particle’s path',
      expr: 'r = m v / (B Q)',
      vars: [
        { sym: 'r', meaning: 'radius of the circle', unit: 'm' },
        { sym: 'm', meaning: 'mass of the particle', unit: 'kg' },
        { sym: 'v', meaning: 'speed', unit: 'm/s' },
        { sym: 'B', meaning: 'magnetic flux density', unit: 'T' },
        { sym: 'Q', meaning: 'charge', unit: 'C' },
      ],
      note: 'Force F = BQv; period T = 2πm / (BQ).',
    },
  ],
  visual: { kind: 'magnetic-field', caption: 'Magnetic field lines. A charged particle crossing them is pushed sideways; moving along them, it feels no force — which is why particles spiral along the Earth’s field to the poles.' },
  worked: {
    title: 'An electron beam',
    steps: ['v = 2.0 × 10⁷ m/s, B = 1.0 × 10⁻³ T', 'F = BQv = 3.2 × 10⁻¹⁵ N', 'r = mv / (BQ) = 9.1 × 10⁻³¹ × 2.0 × 10⁷ / (1.6 × 10⁻²²) ≈ 0.114 m', 'Period T = 2πm / (BQ) ≈ 3.6 × 10⁻⁸ s, whatever the speed'],
  },
  objectives: ['Use F = BQv for a charge moving in a magnetic field', 'Derive and use r = mv / (BQ) for circular motion', 'Explain mass spectrometers, cyclotrons and the aurora'],
  realWorld: 'Hospitals use cyclotrons to make short-lived radioactive tracers for PET scans, accelerating protons in circles inside powerful magnets.',
  questions: pfQs.questions,
  review: ['F = BQv, perpendicular to the motion.', 'No work is done: speed constant, path a circle.', 'r = mv / (BQ); T = 2πm / (BQ).', 'Uses: mass spectrometers, cyclotrons; nature: the aurora.'],
};

export const eParticleFieldUz: LessonPack = {
  c: [
    ['Harakatlanayotgan zaryadga kuch', 'Magnit maydon B ni v tezlikda kesib oʻtayotgan Q zaryad maydonga ham, harakatga ham perpendikulyar **F = BQv sin θ** kuchni sezadi (Fleming chap qoʻl qoidasi, musbat zaryadni tok deb olib). Tinch turgan yoki maydon boʻylab harakatlanayotgan zaryad kuch sezmaydi.'],
    ['Aylanma harakat', 'Kuch doim tezlikka perpendikulyar boʻlgani uchun u **ish bajarmaydi**: tezlik kattaligi oʻzgarmas va zarra **aylana** boʻylab harakatlanadi. BQv = mv²/r deb olsak, **r = mv / (BQ)** chiqadi.'],
    ['Davr va chastota', 'Bir aylanish vaqti **T = 2πm / (BQ)** tezlikka bogʻliq emas. Bu zarralarni oʻzgarmas chastotali kuchlanish bilan tezlashtiradigan **siklotron** prinsipi.'],
    ['Qoʻllanilishi va tabiat', '**Mass-spektrometrlar** izotoplarni ajratadi, chunki ogʻirroq ionlar kattaroq aylanalar boʻylab harakatlanadi. Magnitlar **tezlatgichlar** va eski TV trubkalarida dastalarni yoʻnaltiradi. Yer maydoni Quyosh zarralarini qutblarga yoʻnaltirib, **qutb yogʻdusini** hosil qiladi.'],
  ],
  f: [{ n: 'Zaryadlangan zarra yoʻlining radiusi', v: ['aylana radiusi', 'zarra massasi', 'tezlik', 'magnit induksiya', 'zaryad'], note: 'Kuch F = BQv; davr T = 2πm / (BQ).' }],
  cap: 'Magnit maydon chiziqlari. Ularni kesib oʻtayotgan zaryadlangan zarra yonga itariladi; ular boʻylab harakatlanganda kuch sezmaydi — shuning uchun zarralar Yer maydoni boʻylab qutblarga spiral boʻlib boradi.',
  w: { t: 'Elektron dastasi', s: ['v = 2.0 × 10⁷ m/s, B = 1.0 × 10⁻³ T', 'F = BQv = 3.2 × 10⁻¹⁵ N', 'r = mv / (BQ) = 9.1 × 10⁻³¹ × 2.0 × 10⁷ / (1.6 × 10⁻²²) ≈ 0.114 m', 'Davr T = 2πm / (BQ) ≈ 3.6 × 10⁻⁸ s, tezlik qanday boʻlmasin'] },
  obj: ['Magnit maydonda harakatlanayotgan zaryad uchun F = BQv dan foydalanish', 'Aylanma harakat uchun r = mv / (BQ) ni keltirib chiqarish va undan foydalanish', 'Mass-spektrometrlar, siklotronlar va qutb yogʻdusini tushuntirish'],
  rw: 'Kasalxonalar PET tekshiruvlari uchun qisqa yashovchi radioaktiv indikatorlar tayyorlashda siklotronlardan foydalanadi, ular protonlarni kuchli magnitlar ichida aylanalar boʻylab tezlashtiradi.',
  r: ['F = BQv, harakatga perpendikulyar.', 'Ish bajarilmaydi: tezlik oʻzgarmas, yoʻl — aylana.', 'r = mv / (BQ); T = 2πm / (BQ).', 'Qoʻllanilishi: mass-spektrometrlar, siklotronlar; tabiatda: qutb yogʻdusi.'],
  hk: 'Qutblar ustida osmon Quyoshdan kelgan zarralar havoga urilganda yashil va qizil rangda yorishadi. Nima uchun ular ekvator ustiga emas, qutblarga yetib keladi?',
  tz: 'Keyingi safar: magnit oqim — gʻaltak orqali maydon chiziqlarini sanash.',
  q: pfQs.uz,
};

// ─────────────────────────────── Magnetic Flux and Flux Linkage ───────────────────────────────

const fluxQs = bank('e-flux', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the magnetic flux through a coil measure?', o: ['How much magnetic field passes through the area of the coil', 'The current in the coil', 'The resistance of the coil', 'The temperature of the coil'], e: 'You can picture flux as the number of field lines passing through the coil: Φ = BA when the field is at right angles to the coil.', h: 'Field lines through an area.' },
    uz: { p: 'Gʻaltak orqali magnit oqim nimani oʻlchaydi?', o: ['Gʻaltak yuzasi orqali qancha magnit maydon oʻtishini', 'Gʻaltakdagi tokni', 'Gʻaltak qarshiligini', 'Gʻaltak haroratini'], e: 'Oqimni gʻaltak orqali oʻtadigan maydon chiziqlari soni deb tasavvur qilish mumkin: maydon gʻaltakka perpendikulyar boʻlganda Φ = BA.', h: 'Yuza orqali maydon chiziqlari.' },
  },
  // 2
  {
    t: 'num', a: 0.02, u: 'Wb', d: 1,
    en: { p: 'A coil of area 0.050 m² is at right angles to a 0.40 T field. What is the flux through it?', s: ['Φ = B A', '= 0.40 × 0.050', '= 0.02 Wb'], e: 'Flux is measured in webers (Wb); 1 Wb = 1 T m².', h: 'Φ = BA.' },
    uz: { p: 'Yuzasi 0.050 m² boʻlgan gʻaltak 0.40 T maydonga perpendikulyar. U orqali oqim qancha?', s: ['Φ = B A', '= 0.40 × 0.050', '= 0.02 Wb'], e: 'Oqim veberlarda (Wb) oʻlchanadi; 1 Wb = 1 T m².', h: 'Φ = BA.' },
  },
  // 3
  {
    t: 'num', a: 0.01, u: 'Wb', d: 2,
    en: { p: 'The same coil is turned so the field makes 60° with the normal to the coil. What is the flux now? (Φ = BA cos θ)', s: ['Φ = B A cos θ', '= 0.40 × 0.050 × cos 60°', '= 0.01 Wb'], e: 'Tilting the coil reduces the effective area that the field passes through.', h: 'cos 60° = 0.5.' },
    uz: { p: 'Oʻsha gʻaltak maydon gʻaltak normaliga 60° burchak hosil qiladigan qilib buriladi. Endi oqim qancha? (Φ = BA cos θ)', s: ['Φ = B A cos θ', '= 0.40 × 0.050 × cos 60°', '= 0.01 Wb'], e: 'Gʻaltakni qiyalatish maydon oʻtadigan samarali yuzani kamaytiradi.', h: 'cos 60° = 0.5.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'When the plane of a coil is parallel to the magnetic field, the flux through it is zero.', e: 'True. The field lines skim along the coil without passing through it: θ = 90° from the normal, and cos 90° = 0.', h: 'No lines pass through.' },
    uz: { p: 'Gʻaltak tekisligi magnit maydonga parallel boʻlganda u orqali oqim nolga teng.', e: 'Toʻgʻri. Maydon chiziqlari gʻaltak orqali oʻtmasdan uning boʻylab sirpanadi: normalga θ = 90° va cos 90° = 0.', h: 'Hech qanday chiziq oʻtmaydi.' },
  },
  // 5
  {
    t: 'num', a: 2, u: 'Wb-turns', d: 2,
    en: { p: 'That 0.020 Wb flux passes through a coil of 100 turns. What is the flux linkage?', s: ['Flux linkage = N Φ', '= 100 × 0.020', '= 2 Wb-turns'], e: 'Each turn is linked by the same flux, so the total linkage is N times the flux.', h: 'Flux linkage = NΦ.' },
    uz: { u: 'Wb·oʻram', p: 'Oʻsha 0.020 Wb oqim 100 oʻramli gʻaltak orqali oʻtadi. Oqim ilashuvi qancha?', s: ['Oqim ilashuvi = N Φ', '= 100 × 0.020', '= 2 Wb·oʻram'], e: 'Har bir oʻram bir xil oqim bilan ilashgan, shuning uchun umumiy ilashuv oqimdan N baravar katta.', h: 'Oqim ilashuvi = NΦ.' },
  },
  // 6
  {
    t: 'num', a: 20, u: 'V', d: 2,
    en: { p: 'The coil is pulled out of the field so its flux linkage falls from 2.0 Wb-turns to zero in 0.10 s. What average emf is induced?', s: ['ε = Δ(NΦ) / Δt', '= 2.0 / 0.10', '= 20 V'], e: 'Faraday’s law: the induced emf equals the rate of change of flux linkage.', h: 'Change in linkage ÷ time.' },
    uz: { p: 'Gʻaltak maydondan tortib chiqariladi, shunda uning oqim ilashuvi 0.10 s da 2.0 Wb·oʻramdan nolgacha kamayadi. Qanday oʻrtacha EYK induksiyalanadi?', s: ['ε = Δ(NΦ) / Δt', '= 2.0 / 0.10', '= 20 V'], e: 'Faradey qonuni: induksiyalangan EYK oqim ilashuvining oʻzgarish tezligiga teng.', h: 'Ilashuv oʻzgarishi ÷ vaqt.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is one weber equal to?', o: ['One tesla metre squared (1 T m²)', 'One tesla per metre', 'One volt per ampere', 'One coulomb per second'], e: 'Flux = field × area, so its unit is T × m².', h: 'Φ = BA.' },
    uz: { p: 'Bir veber nimaga teng?', o: ['Bir tesla kvadrat metr (1 T m²)', 'Bir tesla boʻlinmasi metr', 'Bir volt boʻlinmasi amper', 'Bir kulon boʻlinmasi soniya'], e: 'Oqim = maydon × yuza, demak uning birligi T × m².', h: 'Φ = BA.' },
  },
  // 8
  {
    t: 'num', a: 5e-5, u: 'Wb', d: 2,
    en: { p: 'The Earth’s field has a vertical component of about 5.0 × 10⁻⁵ T. What flux passes through a horizontal loop of area 1.0 m²?', s: ['Φ = B A', '= 5.0 × 10⁻⁵ × 1.0', '= 5.0 × 10⁻⁵ Wb'], e: 'A tiny flux — which is why generators use strong magnets, not the Earth’s field.', h: 'Φ = BA.' },
    uz: { p: 'Yer maydonining vertikal tashkil etuvchisi taxminan 5.0 × 10⁻⁵ T. Yuzasi 1.0 m² boʻlgan gorizontal halqa orqali qanday oqim oʻtadi?', s: ['Φ = B A', '= 5.0 × 10⁻⁵ × 1.0', '= 5.0 × 10⁻⁵ Wb'], e: 'Juda kichik oqim — shuning uchun generatorlar Yer maydonidan emas, kuchli magnitlardan foydalanadi.', h: 'Φ = BA.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with its definition or formula.', pairs: [['Magnetic flux', 'Φ = BA cos θ'], ['Flux linkage', 'NΦ'], ['Induced emf (Faraday)', 'rate of change of flux linkage'], ['Weber', 'unit of flux, 1 T m²']], e: 'Flux describes field through a loop; linkage counts all the turns; emf depends on how fast the linkage changes.', h: 'Flux, linkage, emf, unit.' },
    uz: { p: 'Har bir kattalikni uning taʼrifi yoki formulasi bilan moslang.', pairs: [['Magnit oqim', 'Φ = BA cos θ'], ['Oqim ilashuvi', 'NΦ'], ['Induksiyalangan EYK (Faradey)', 'oqim ilashuvining oʻzgarish tezligi'], ['Veber', 'oqim birligi, 1 T m²']], e: 'Oqim halqa orqali maydonni tasvirlaydi; ilashuv barcha oʻramlarni hisobga oladi; EYK ilashuv qanchalik tez oʻzgarishiga bogʻliq.', h: 'Oqim, ilashuv, EYK, birlik.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the flux through a coil (area 0.020 m²) whose plane is parallel to a 0.50 T field. Which line is wrong?', lines: ['The flux depends on B, A and the angle', 'The field lines run along the plane of the coil', 'So Φ = BA = 0.50 × 0.020 = 0.010 Wb, the maximum', 'Turning the coil through 90° would change the flux'], e: 'With the plane parallel to the field, no field lines pass through the coil: Φ = 0. The maximum, 0.010 Wb, occurs when the plane is at right angles to the field.', h: 'Do any lines pass through?' },
    uz: { p: 'Oʻquvchi tekisligi 0.50 T maydonga parallel boʻlgan gʻaltak (yuzasi 0.020 m²) orqali oqimni topadi. Qaysi qator notoʻgʻri?', lines: ['Oqim B, A va burchakka bogʻliq', 'Maydon chiziqlari gʻaltak tekisligi boʻylab oʻtadi', 'Demak Φ = BA = 0.50 × 0.020 = 0.010 Wb, eng katta qiymat', 'Gʻaltakni 90° ga burish oqimni oʻzgartiradi'], e: 'Tekislik maydonga parallel boʻlganda gʻaltak orqali birorta ham maydon chizigʻi oʻtmaydi: Φ = 0. Eng katta qiymat 0.010 Wb tekislik maydonga perpendikulyar boʻlganda boʻladi.', h: 'Biror chiziq oʻtadimi?' },
  },
  // 11
  {
    t: 'num', a: 0.00628, u: 'Wb', d: 2, tol: 0.02,
    en: { p: 'A circular coil of radius 0.10 m is at right angles to a 0.20 T field. What is the flux through it?', s: ['A = π r² = π × 0.10² ≈ 0.0314 m²', 'Φ = B A = 0.20 × 0.0314', '≈ 0.00628 Wb'], e: 'Work out the area of the loop first.', h: 'A = πr².' },
    uz: { p: 'Radiusi 0.10 m boʻlgan aylana gʻaltak 0.20 T maydonga perpendikulyar. U orqali oqim qancha?', s: ['A = π r² = π × 0.10² ≈ 0.0314 m²', 'Φ = B A = 0.20 × 0.0314', '≈ 0.00628 Wb'], e: 'Avval halqa yuzasini hisoblang.', h: 'A = πr².' },
  },
  // 12
  {
    t: 'num', a: 0.2, u: 'T', d: 2,
    en: { p: 'A flux of 0.0060 Wb passes at right angles through an area of 0.030 m². What is the flux density?', s: ['B = Φ / A', '= 0.0060 / 0.030', '= 0.2 T'], e: 'That is why B is also called “magnetic flux density”: flux per unit area.', h: 'B = Φ / A.' },
    uz: { p: '0.0060 Wb oqim 0.030 m² yuzadan perpendikulyar oʻtadi. Magnit induksiya qancha?', s: ['B = Φ / A', '= 0.0060 / 0.030', '= 0.2 T'], e: 'Shuning uchun B “magnit oqim zichligi” deb ham ataladi: yuza birligiga toʻgʻri keladigan oqim.', h: 'B = Φ / A.' },
  },
  // 13
  {
    t: 'fill', a: 0.03, u: 'Wb', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A field of 0.30 T passing at right angles through 0.10 m² gives a flux of ___ Wb.', e: 'Φ = BA = 0.30 × 0.10 = 0.03 Wb.', h: 'Φ = BA.' },
    uz: { p: 'Gapni toʻldiring.', sen: '0.10 m² dan perpendikulyar oʻtayotgan 0.30 T maydon ___ Wb oqim beradi.', e: 'Φ = BA = 0.30 × 0.10 = 0.03 Wb.', h: 'Φ = BA.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these will NOT change the flux through a coil in a steady field?', o: ['Sliding the coil sideways within a perfectly uniform field without turning it', 'Rotating the coil', 'Changing the strength of the field', 'Squashing the coil to a smaller area'], e: 'In a uniform field, moving the coil without turning it keeps B, A and θ the same, so the flux — and the induced emf — stay zero.', h: 'Does B, A or θ change?' },
    uz: { p: 'Quyidagilardan qaysi biri barqaror maydondagi gʻaltak orqali oqimni OʻZGARTIRMAYDI?', o: ['Gʻaltakni burmasdan mutlaqo bir jinsli maydon ichida yonga surish', 'Gʻaltakni aylantirish', 'Maydon kuchini oʻzgartirish', 'Gʻaltakni kichikroq yuzaga siqish'], e: 'Bir jinsli maydonda gʻaltakni burmasdan siljitish B, A va θ ni oʻzgarmas saqlaydi, shuning uchun oqim oʻzgarmaydi va induksiyalangan EYK nolga teng qoladi.', h: 'B, A yoki θ oʻzgaradimi?' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A coil rotates steadily in a uniform field. At which position is the induced emf largest?', o: ['When the plane of the coil is parallel to the field and the flux through it is zero, because the flux is changing fastest then', 'When the flux is largest', 'When the coil is stationary', 'The emf is the same at all positions'], e: 'The emf depends on the RATE of change of flux, not the flux itself. Flux is changing fastest as it passes through zero.', h: 'Rate of change, not size.' },
    uz: { p: 'Gʻaltak bir jinsli maydonda bir tekis aylanadi. Qaysi holatda induksiyalangan EYK eng katta?', o: ['Gʻaltak tekisligi maydonga parallel va u orqali oqim nolga teng boʻlganda, chunki shunda oqim eng tez oʻzgaradi', 'Oqim eng katta boʻlganda', 'Gʻaltak qoʻzgʻalmas boʻlganda', 'EYK barcha holatlarda bir xil'], e: 'EYK oqimning oʻziga emas, uning oʻzgarish TEZLIGIGA bogʻliq. Oqim noldan oʻtayotganda eng tez oʻzgaradi.', h: 'Kattalik emas, oʻzgarish tezligi.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the number of turns on a coil doubles the flux linkage and the induced emf for the same change of field.', e: 'True. Each turn has the same emf induced in it, and the turns add in series.', h: 'Flux linkage = NΦ.' },
    uz: { p: 'Gʻaltakdagi oʻramlar sonini ikki baravar oshirish maydonning bir xil oʻzgarishida oqim ilashuvini va induksiyalangan EYK ni ikki baravar oshiradi.', e: 'Toʻgʻri. Har bir oʻramda bir xil EYK induksiyalanadi va oʻramlar ketma-ket qoʻshiladi.', h: 'Oqim ilashuvi = NΦ.' },
  },
  // 17
  {
    t: 'num', a: 0.015, u: 'Wb', d: 2,
    en: { p: 'The field through a 0.050 m² coil falls from 0.40 T to 0.10 T. By how much does the flux change?', s: ['ΔΦ = ΔB × A', '= (0.40 − 0.10) × 0.050', '= 0.015 Wb'], e: 'Any change in B, A or angle changes the flux.', h: 'Change in B × area.' },
    uz: { p: '0.050 m² gʻaltak orqali maydon 0.40 T dan 0.10 T gacha kamayadi. Oqim qanchaga oʻzgaradi?', s: ['ΔΦ = ΔB × A', '= (0.40 − 0.10) × 0.050', '= 0.015 Wb'], e: 'B, A yoki burchakning har qanday oʻzgarishi oqimni oʻzgartiradi.', h: 'B ning oʻzgarishi × yuza.' },
  },
  // 18
  {
    t: 'num', a: 10, u: 'V', d: 3,
    en: { p: 'That 0.015 Wb change happens in 0.030 s in a 20-turn coil. What average emf is induced?', s: ['ε = N ΔΦ / Δt', '= 20 × 0.015 / 0.030', '= 10 V'], e: 'More turns or a faster change would give a larger emf.', h: 'ε = N ΔΦ / Δt.' },
    uz: { p: 'Oʻsha 0.015 Wb oʻzgarish 20 oʻramli gʻaltakda 0.030 s da sodir boʻladi. Qanday oʻrtacha EYK induksiyalanadi?', s: ['ε = N ΔΦ / Δt', '= 20 × 0.015 / 0.030', '= 10 V'], e: 'Koʻproq oʻram yoki tezroq oʻzgarish kattaroq EYK berardi.', h: 'ε = N ΔΦ / Δt.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a transformer use flux linkage?', o: ['An alternating current in the primary makes a changing flux in the iron core, which links the secondary coil and induces an emf in it', 'Current flows directly from one coil to the other', 'The core stores charge', 'The flux stays constant'], e: 'The same changing flux passes through both coils, so the emf per turn is the same in each — giving V_s / V_p = N_s / N_p.', h: 'Shared changing flux.' },
    uz: { p: 'Transformator oqim ilashuvidan qanday foydalanadi?', o: ['Birlamchi gʻaltakdagi oʻzgaruvchan tok temir oʻzakda oʻzgaruvchan oqim hosil qiladi, u ikkilamchi gʻaltak bilan ilashib, unda EYK induksiyalaydi', 'Tok bir gʻaltakdan ikkinchisiga bevosita oqadi', 'Oʻzak zaryad saqlaydi', 'Oqim oʻzgarmas qoladi'], e: 'Xuddi shu oʻzgaruvchan oqim ikkala gʻaltakdan oʻtadi, shuning uchun har bir oʻramdagi EYK ikkalasida bir xil — bu V_s / V_p = N_s / N_p ni beradi.', h: 'Umumiy oʻzgaruvchan oqim.' },
  },
  // 20
  {
    t: 'num', a: 0.6, u: 'V', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a 200-turn search coil of area 4.0 × 10⁻⁴ m² is pulled out of a 0.30 T field in 0.040 s, and a data logger records the emf. What average emf should it show?', s: ['Change in flux linkage = N B A = 200 × 0.30 × 4.0 × 10⁻⁴ = 0.024 Wb-turns', 'ε = 0.024 / 0.040', '= 0.6 V'], e: 'A short pulse like this is easy to miss with a meter; a data logger captures it.', h: 'Linkage change ÷ time.' },
    uz: { p: 'Amaliy: yuzasi 4.0 × 10⁻⁴ m² boʻlgan 200 oʻramli qidiruv gʻaltagi 0.30 T maydondan 0.040 s da tortib chiqariladi va maʼlumot yozgich EYK ni qayd etadi. U qanday oʻrtacha EYK koʻrsatishi kerak?', s: ['Oqim ilashuvi oʻzgarishi = N B A = 200 × 0.30 × 4.0 × 10⁻⁴ = 0.024 Wb·oʻram', 'ε = 0.024 / 0.040', '= 0.6 V'], e: 'Bunday qisqa impulsni oʻlchagich bilan oʻtkazib yuborish oson; maʼlumot yozgich uni qayd etadi.', h: 'Ilashuv oʻzgarishi ÷ vaqt.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: the data logger plots emf against time for the pull-out. What does the area under this graph represent?', o: ['The total change in flux linkage, NΔΦ — which does not depend on how fast the coil was pulled out', 'The resistance of the coil', 'The speed of the coil', 'The energy of the magnet'], e: 'Since ε = Δ(NΦ)/Δt, adding up ε × Δt gives Δ(NΦ). Pulling faster gives a taller, narrower pulse with the same area.', h: 'ε × time = change in linkage.' },
    uz: { p: 'Amaliy: maʼlumot yozgich tortib chiqarish uchun EYK ning vaqtga bogʻliqlik grafigini chizadi. Bu grafik ostidagi yuza nimani ifodalaydi?', o: ['Oqim ilashuvining umumiy oʻzgarishi NΔΦ ni — u gʻaltak qanchalik tez tortib chiqarilganiga bogʻliq emas', 'Gʻaltak qarshiligini', 'Gʻaltak tezligini', 'Magnit energiyasini'], e: 'ε = Δ(NΦ)/Δt boʻlgani uchun ε × Δt larni qoʻshish Δ(NΦ) ni beradi. Tezroq tortish bir xil yuzali balandroq, torroq impuls beradi.', h: 'ε × vaqt = ilashuv oʻzgarishi.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'There can be a large flux through a coil while the induced emf is zero.', e: 'True. A steady flux, however large, induces nothing; only a CHANGING flux induces an emf.', h: 'Steady flux, no emf.' },
    uz: { p: 'Induksiyalangan EYK nolga teng boʻlganda gʻaltak orqali katta oqim boʻlishi mumkin.', e: 'Toʻgʻri. Barqaror oqim, qanchalik katta boʻlmasin, hech narsa induksiyalamaydi; faqat OʻZGARUVCHAN oqim EYK induksiyalaydi.', h: 'Barqaror oqim — EYK yoʻq.' },
  },
  // 23
  {
    t: 'num', a: 60, u: '°', d: 2,
    en: { p: 'At what angle between the field and the normal to a coil is the flux half its maximum value?', s: ['Φ = BA cos θ = ½ BA', 'cos θ = 0.5', 'θ = 60°'], e: 'Tilting the coil by 60° from face-on halves the flux.', h: 'cos θ = 0.5.' },
    uz: { p: 'Maydon va gʻaltak normali orasidagi qanday burchakda oqim eng katta qiymatining yarmiga teng?', s: ['Φ = BA cos θ = ½ BA', 'cos θ = 0.5', 'θ = 60°'], e: 'Gʻaltakni toʻgʻri holatdan 60° ga qiyalatish oqimni ikki baravar kamaytiradi.', h: 'cos θ = 0.5.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a phone be placed flat and centred on a wireless charging pad?', o: ['The coils must line up so that as much of the pad’s changing flux as possible links the phone’s coil', 'The phone must touch metal contacts', 'The pad heats the phone directly', 'Phones only charge when horizontal for safety'], e: 'Misaligned coils share less flux, so less emf is induced and charging is slow or stops.', h: 'Maximise flux linkage.' },
    uz: { p: 'Nima uchun telefon simsiz zaryadlash panelida yassi va markazda qoʻyilishi kerak?', o: ['Panelning oʻzgaruvchan oqimidan iloji boricha koʻprogʻi telefon gʻaltagi bilan ilashishi uchun gʻaltaklar bir chiziqda boʻlishi kerak', 'Telefon metall kontaktlarga tegishi kerak', 'Panel telefonni bevosita isitadi', 'Telefonlar xavfsizlik uchun faqat gorizontal holda zaryadlanadi'], e: 'Mos kelmagan gʻaltaklar kamroq oqimni boʻlishadi, shuning uchun kamroq EYK induksiyalanadi va zaryadlash sekin yoki toʻxtaydi.', h: 'Oqim ilashuvini maksimal qiling.' },
  },
  // 25
  {
    t: 'num', a: 0.06, u: 'Wb-turns', d: 2,
    en: { p: 'What is the maximum flux linkage of a 500-turn coil of area 4.0 × 10⁻⁴ m² in a 0.30 T field?', s: ['NΦ = N B A', '= 500 × 0.30 × 4.0 × 10⁻⁴', '= 0.06 Wb-turns'], e: 'The maximum occurs when the coil faces the field directly.', h: 'Linkage = NBA.' },
    uz: { u: 'Wb·oʻram', p: '0.30 T maydondagi yuzasi 4.0 × 10⁻⁴ m² boʻlgan 500 oʻramli gʻaltakning maksimal oqim ilashuvi qancha?', s: ['NΦ = N B A', '= 500 × 0.30 × 4.0 × 10⁻⁴', '= 0.06 Wb·oʻram'], e: 'Maksimal qiymat gʻaltak maydonga toʻgʻridan-toʻgʻri qaraganda boʻladi.', h: 'Ilashuv = NBA.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Magnetic flux is measured in teslas.', e: 'False. Flux is measured in webers (Wb). The tesla is the unit of flux density B, which is flux per square metre.', h: 'Flux versus flux density.' },
    uz: { p: 'Magnit oqim teslalarda oʻlchanadi.', e: 'Notoʻgʻri. Oqim veberlarda (Wb) oʻlchanadi. Tesla — magnit induksiya B ning birligi, yaʼni kvadrat metrga toʻgʻri keladigan oqim.', h: 'Oqim va oqim zichligi.' },
  },
]);

export const eFlux: Lesson = {
  id: 'e-flux',
  title: 'Magnetic Flux and Flux Linkage',
  tagline: 'Counting the field through a coil',
  level: 3,
  hook: 'Hold a phone over a wireless charger and it starts charging — but slide it off-centre and it stops, though nothing has been unplugged. What is the charger really passing to the phone?',
  teaser: 'You have finished the Electricity course. Look back at how charges, currents and fields connect — from static sparks to the national grid.',
  concepts: [
    { heading: 'Magnetic flux', body: 'Flux measures how much magnetic field passes through an area: **Φ = BA cos θ**, where θ is the angle between the field and the **normal** to the area. Face-on (θ = 0) gives the maximum **BA**; edge-on gives **zero**. Unit: the **weber**, 1 Wb = 1 T m².' },
    { heading: 'Flux linkage', body: 'A coil of N turns has **flux linkage NΦ**: each turn is linked by the same flux. B is also called **flux density**, B = Φ / A.' },
    { heading: 'Faraday’s law', body: 'An emf is induced when the flux linkage **changes**: **ε = Δ(NΦ) / Δt**. Changing B, A or the angle all work. A steady flux, however large, induces nothing; a rotating coil has its largest emf when the flux through it passes through zero.' },
    { heading: 'Flux at work', body: '**Transformers** share a changing flux between two coils. **Wireless chargers** need the coils lined up for maximum linkage. A **search coil** and data logger measure fields: the area under the ε–t graph is the change in linkage.' },
  ],
  formulas: [
    {
      name: 'Magnetic flux',
      expr: 'Φ = B A cos θ',
      vars: [
        { sym: 'Φ', meaning: 'magnetic flux', unit: 'Wb' },
        { sym: 'B', meaning: 'magnetic flux density', unit: 'T' },
        { sym: 'A', meaning: 'area of the coil', unit: 'm²' },
        { sym: 'θ', meaning: 'angle between the field and the normal to the coil', unit: '°' },
      ],
      note: 'Flux linkage = NΦ. Induced emf ε = Δ(NΦ) / Δt.',
    },
  ],
  visual: { kind: 'generator', caption: 'A coil rotating in a field. As it turns, the flux through it rises and falls; the emf is greatest when the flux is changing fastest.' },
  worked: {
    title: 'Pulling a coil out of a field',
    steps: ['B = 0.40 T, A = 0.050 m², face-on: Φ = 0.020 Wb', '100 turns: flux linkage NΦ = 2.0 Wb-turns', 'Pulled out in 0.10 s: ε = 2.0 / 0.10 = 20 V', 'Tilted at 60° instead: Φ = 0.020 × cos 60° = 0.010 Wb'],
  },
  objectives: ['Define magnetic flux and flux linkage and use Φ = BA cos θ', 'Use Faraday’s law ε = Δ(NΦ)/Δt', 'Explain the role of flux linkage in generators, transformers and wireless charging'],
  realWorld: 'Electric toothbrushes, phones and even some electric buses charge without plugs: a changing flux from a coil in the charger links a coil in the device and induces the charging current.',
  questions: fluxQs.questions,
  review: ['Φ = BA cos θ, in webers.', 'Flux linkage = NΦ.', 'ε = Δ(NΦ)/Δt: only a changing flux induces an emf.', 'Transformers and wireless chargers depend on flux linkage.'],
};

export const eFluxUz: LessonPack = {
  c: [
    ['Magnit oqim', 'Oqim yuza orqali qancha magnit maydon oʻtishini oʻlchaydi: **Φ = BA cos θ**, bunda θ — maydon va yuza **normali** orasidagi burchak. Toʻgʻridan (θ = 0) eng katta **BA** ni beradi; yon tomondan — **nol**. Birligi: **veber**, 1 Wb = 1 T m².'],
    ['Oqim ilashuvi', 'N oʻramli gʻaltakning **oqim ilashuvi NΦ**: har bir oʻram bir xil oqim bilan ilashgan. B **oqim zichligi** deb ham ataladi, B = Φ / A.'],
    ['Faradey qonuni', 'Oqim ilashuvi **oʻzgarganda** EYK induksiyalanadi: **ε = Δ(NΦ) / Δt**. B, A yoki burchakni oʻzgartirish — hammasi ishlaydi. Barqaror oqim, qanchalik katta boʻlmasin, hech narsa induksiyalamaydi; aylanayotgan gʻaltakda EYK u orqali oqim noldan oʻtayotganda eng katta.'],
    ['Amaldagi oqim', '**Transformatorlar** oʻzgaruvchan oqimni ikki gʻaltak orasida boʻlishadi. **Simsiz zaryadlagichlar** maksimal ilashuv uchun gʻaltaklarning bir chiziqda boʻlishini talab qiladi. **Qidiruv gʻaltagi** va maʼlumot yozgich maydonlarni oʻlchaydi: ε–t grafigi ostidagi yuza ilashuv oʻzgarishiga teng.'],
  ],
  f: [{ n: 'Magnit oqim', v: ['magnit oqim', 'magnit induksiya', 'gʻaltak yuzasi', 'maydon va gʻaltak normali orasidagi burchak'], note: 'Oqim ilashuvi = NΦ. Induksiyalangan EYK ε = Δ(NΦ) / Δt.' }],
  cap: 'Maydonda aylanayotgan gʻaltak. U burilgan sari u orqali oqim oshadi va kamayadi; EYK oqim eng tez oʻzgarayotganda eng katta.',
  w: { t: 'Gʻaltakni maydondan tortib chiqarish', s: ['B = 0.40 T, A = 0.050 m², toʻgʻridan: Φ = 0.020 Wb', '100 oʻram: oqim ilashuvi NΦ = 2.0 Wb·oʻram', '0.10 s da tortib chiqarildi: ε = 2.0 / 0.10 = 20 V', 'Buning oʻrniga 60° ga qiyalatilgan: Φ = 0.020 × cos 60° = 0.010 Wb'] },
  obj: ['Magnit oqim va oqim ilashuvini taʼriflash hamda Φ = BA cos θ dan foydalanish', 'Faradey qonuni ε = Δ(NΦ)/Δt dan foydalanish', 'Generatorlar, transformatorlar va simsiz zaryadlashda oqim ilashuvining rolini tushuntirish'],
  rw: 'Elektr tish choʻtkalari, telefonlar va hatto baʼzi elektr avtobuslari vilkasiz zaryadlanadi: zaryadlagichdagi gʻaltakdan chiqqan oʻzgaruvchan oqim qurilmadagi gʻaltak bilan ilashib, zaryadlash tokini induksiyalaydi.',
  r: ['Φ = BA cos θ, veberlarda.', 'Oqim ilashuvi = NΦ.', 'ε = Δ(NΦ)/Δt: faqat oʻzgaruvchan oqim EYK induksiyalaydi.', 'Transformatorlar va simsiz zaryadlagichlar oqim ilashuviga tayanadi.'],
  hk: 'Telefonni simsiz zaryadlagich ustida ushlang — u zaryadlana boshlaydi; lekin uni markazdan siljiting — hech narsa uzilmagan boʻlsa ham, u toʻxtaydi. Zaryadlagich telefonga aslida nimani uzatmoqda?',
  tz: 'Siz Elektr kursini tugatdingiz. Zaryadlar, toklar va maydonlar qanday bogʻlanishiga — statik uchqunlardan milliy tarmoqqacha — orqaga nazar tashlang.',
  q: fluxQs.uz,
};

export const NEW_ELEC_7 = [
  { unitId: 'electricity-u5', lesson: eParticleField, uz: eParticleFieldUz, title: 'Magnit maydondagi zaryadlangan zarralar', tagline: 'Dastalarni aylanalarga egish', prediction: { en: 'An electron flies across a magnetic field. Do you think it speeds up, slows down, or keeps its speed while changing direction?', uz: 'Elektron magnit maydon boʻylab uchib oʻtadi. Sizningcha, u tezlashadimi, sekinlashadimi yoki yoʻnalishini oʻzgartirib, tezligini saqlaydimi?' } },
  { unitId: 'electricity-u5', lesson: eFlux, uz: eFluxUz, title: 'Magnit oqim va oqim ilashuvi', tagline: 'Gʻaltak orqali maydonni sanash', prediction: { en: 'A phone stops charging when you slide it off-centre on a wireless charger. What do you think has changed between the two coils?', uz: 'Telefonni simsiz zaryadlagichda markazdan siljitganingizda u zaryadlanishni toʻxtatadi. Sizningcha, ikki gʻaltak orasida nima oʻzgardi?' } },
];
