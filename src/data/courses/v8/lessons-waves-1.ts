import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 1 (unit “Oscillations”): energy in simple harmonic motion, damping, resonance. */

// ─────────────────────────────── Energy in SHM ───────────────────────────────

const shmEnergyQs = bank('w-shm-energy', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A mass oscillates on a horizontal spring. Where is its kinetic energy greatest?', o: ['At the equilibrium position, in the middle', 'At the ends of the oscillation', 'Everywhere equally', 'Nowhere: it is always zero'], e: 'The mass moves fastest as it passes through equilibrium, so its kinetic energy peaks there; at the ends it stops momentarily.', h: 'Where is it moving fastest?' },
    uz: { p: 'Massa gorizontal prujinada tebranmoqda. Uning kinetik energiyasi qayerda eng katta?', o: ['Muvozanat holatida, oʻrtada', 'Tebranish chekkalarida', 'Hamma joyda teng', 'Hech qayerda: u doim nol'], e: 'Massa muvozanat holatidan oʻtayotganda eng tez harakatlanadi, shuning uchun kinetik energiyasi u yerda eng katta; chekkalarda u bir lahzaga toʻxtaydi.', h: 'U qayerda eng tez harakatlanadi?' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Where is the elastic potential energy of an oscillating spring greatest?', o: ['At the ends, where the stretch or squash is largest', 'At the equilibrium position', 'Halfway between the middle and the end', 'It is constant'], e: 'Elastic energy is ½kx², largest where x is largest: at the turning points.', h: 'E = ½kx².' },
    uz: { p: 'Tebranayotgan prujinaning elastik potensial energiyasi qayerda eng katta?', o: ['Chekkalarda, choʻzilish yoki siqilish eng katta boʻlgan joyda', 'Muvozanat holatida', 'Oʻrta va chekka orasining yarmida', 'U oʻzgarmas'], e: 'Elastik energiya ½kx², x eng katta boʻlgan joyda — burilish nuqtalarida eng katta.', h: 'E = ½kx².' },
  },
  // 3
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In an undamped oscillation, the total energy (kinetic plus potential) stays constant.', e: 'True. Energy swaps back and forth between kinetic and potential, but with no friction the total does not change.', h: 'Energy is conserved.' },
    uz: { p: 'Soʻnmaydigan tebranishda umumiy energiya (kinetik va potensial) oʻzgarmas qoladi.', e: 'Toʻgʻri. Energiya kinetik va potensial orasida u yoqqa-bu yoqqa almashinadi, lekin ishqalanish boʻlmasa, yigʻindi oʻzgarmaydi.', h: 'Energiya saqlanadi.' },
  },
  // 4
  {
    t: 'num', a: 0.25, u: 'J', d: 2,
    en: { p: 'A mass on a spring with k = 50 N/m oscillates with an amplitude of 0.10 m. What is its total energy?', s: ['E = ½ k A²', '= ½ × 50 × 0.10²', '= 0.25 J'], e: 'At the end of each swing all the energy is elastic, ½kA², and that is the total for the whole motion.', h: 'At the turning point, all the energy is elastic.' },
    uz: { p: 'k = 50 N/m prujinadagi massa 0.10 m amplituda bilan tebranadi. Uning umumiy energiyasi qancha?', s: ['E = ½ k A²', '= ½ × 50 × 0.10²', '= 0.25 J'], e: 'Har bir tebranish chekkasida butun energiya elastik, ½kA², va bu butun harakat uchun yigʻindi.', h: 'Burilish nuqtasida butun energiya elastik.' },
  },
  // 5
  {
    t: 'num', a: 1, u: 'm/s', d: 2,
    en: { p: 'That oscillator (total energy 0.25 J) has a mass of 0.50 kg. What is its maximum speed?', s: ['At equilibrium all the energy is kinetic: ½ m v² = 0.25', 'v² = 2 × 0.25 / 0.50 = 1.0', 'v = 1 m/s'], e: 'Energy conservation links the amplitude at the ends to the speed in the middle.', h: 'All kinetic at the centre.' },
    uz: { p: 'Oʻsha ossillyatorning (umumiy energiyasi 0.25 J) massasi 0.50 kg. Uning eng katta tezligi qancha?', s: ['Muvozanatda butun energiya kinetik: ½ m v² = 0.25', 'v² = 2 × 0.25 / 0.50 = 1.0', 'v = 1 m/s'], e: 'Energiya saqlanishi chekkalardagi amplitudani oʻrtadagi tezlik bilan bogʻlaydi.', h: 'Markazda hammasi kinetik.' },
  },
  // 6
  {
    t: 'num', a: 0.16, u: 'J', d: 3, tol: 0.02,
    en: { p: 'The same oscillator (k = 50 N/m, A = 0.10 m) is 0.06 m from equilibrium. What is its kinetic energy there?', s: ['Elastic energy = ½ × 50 × 0.06² = 0.09 J', 'KE = total − elastic = 0.25 − 0.09', 'KE = 0.16 J'], e: 'Partway out, the energy is shared between kinetic and elastic, always adding to 0.25 J.', h: 'Subtract the elastic energy at that point from the total.' },
    uz: { p: 'Oʻsha ossillyator (k = 50 N/m, A = 0.10 m) muvozanatdan 0.06 m uzoqlikda. U yerda uning kinetik energiyasi qancha?', s: ['Elastik energiya = ½ × 50 × 0.06² = 0.09 J', 'KE = umumiy − elastik = 0.25 − 0.09', 'KE = 0.16 J'], e: 'Yarim yoʻlda energiya kinetik va elastik orasida boʻlinadi, yigʻindisi doim 0.25 J.', h: 'Oʻsha nuqtadagi elastik energiyani umumiydan ayiring.' },
  },
  // 7
  {
    t: 'num', a: 0.8, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'With KE = 0.16 J at x = 0.06 m, how fast is the 0.50 kg mass moving there?', s: ['½ m v² = 0.16', 'v² = 2 × 0.16 / 0.50 = 0.64', 'v = 0.8 m/s'], e: 'Slower than the 1.0 m/s it reaches at equilibrium, as expected.', h: 'Rearrange ½ m v² for v.' },
    uz: { p: 'x = 0.06 m da KE = 0.16 J boʻlsa, 0.50 kg massa u yerda qanday tezlikda harakatlanmoqda?', s: ['½ m v² = 0.16', 'v² = 2 × 0.16 / 0.50 = 0.64', 'v = 0.8 m/s'], e: 'Kutilganidek, muvozanatda erishadigan 1.0 m/s dan sekinroq.', h: '½ m v² dan v ni ifodalang.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the amplitude of a mass–spring oscillator quadruples its total energy.', e: 'True. E = ½kA², so doubling A multiplies E by 4 — while the period stays the same.', h: 'Energy ∝ A².' },
    uz: { p: 'Massa–prujina ossillyatori amplitudasini ikki baravar oshirish uning umumiy energiyasini toʻrt baravar oshiradi.', e: 'Toʻgʻri. E = ½kA², shuning uchun A ni ikki baravar oshirish E ni 4 ga koʻpaytiradi — davr esa oʻzgarmaydi.', h: 'Energiya ∝ A².' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'A pendulum swings. Match each position with the energy it has most of.', pairs: [['Highest point of the swing', 'gravitational potential energy'], ['Lowest point', 'kinetic energy'], ['Halfway down', 'a mix of both'], ['Anywhere (undamped)', 'the same total energy']], e: 'A pendulum trades gravitational potential energy for kinetic energy and back, keeping the total fixed if there is no friction.', h: 'Height or speed?' },
    uz: { p: 'Mayatnik tebranmoqda. Har bir holatni eng koʻp boʻlgan energiya bilan moslang.', pairs: [['Tebranishning eng yuqori nuqtasi', 'gravitatsion potensial energiya'], ['Eng past nuqta', 'kinetik energiya'], ['Yarim yoʻlda pastga', 'ikkalasining aralashmasi'], ['Istalgan joyda (soʻnmaydigan)', 'bir xil umumiy energiya']], e: 'Mayatnik gravitatsion potensial energiyani kinetik energiyaga va qaytadan almashtiradi, ishqalanish boʻlmasa, yigʻindini oʻzgarmas saqlaydi.', h: 'Balandlikmi yoki tezlikmi?' },
  },
  // 10
  {
    t: 'num', a: 0.99, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'A pendulum bob is released from 5.0 cm above its lowest point. How fast is it moving at the bottom? (g = 9.8 N/kg)', s: ['mgh = ½ m v², so v = √(2gh)', 'v = √(2 × 9.8 × 0.050) = √0.98', 'v ≈ 0.99 m/s'], e: 'The mass cancels: any bob released from 5 cm reaches about 1 m/s at the bottom.', h: 'Potential energy at the top becomes kinetic energy at the bottom.' },
    uz: { p: 'Mayatnik yuki eng past nuqtasidan 5.0 sm yuqoridan qoʻyib yuboriladi. U pastda qanday tezlikda harakatlanadi? (g = 9.8 N/kg)', s: ['mgh = ½ m v², demak v = √(2gh)', 'v = √(2 × 9.8 × 0.050) = √0.98', 'v ≈ 0.99 m/s'], e: 'Massa qisqaradi: 5 sm dan qoʻyib yuborilgan har qanday yuk pastda taxminan 1 m/s ga yetadi.', h: 'Tepadagi potensial energiya pastda kinetik energiyaga aylanadi.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'A mass on a spring is pulled down and released. Put the energy changes in order for the first half-oscillation.', items: ['At release: all elastic potential energy, no kinetic energy', 'Moving up: elastic energy turns into kinetic energy', 'At equilibrium: kinetic energy at its maximum', 'Moving on: kinetic energy turns back into potential energy', 'At the top: momentarily at rest, all potential energy again'], e: 'The cycle repeats, with energy passing back and forth twice per oscillation.', h: 'Start where it is held still.' },
    uz: { p: 'Prujinadagi massa pastga tortilib, qoʻyib yuboriladi. Birinchi yarim tebranishdagi energiya oʻzgarishlarini tartiblang.', items: ['Qoʻyib yuborilganda: hammasi elastik potensial energiya, kinetik energiya yoʻq', 'Yuqoriga harakatlanib: elastik energiya kinetik energiyaga aylanadi', 'Muvozanatda: kinetik energiya eng katta', 'Davom etib: kinetik energiya yana potensial energiyaga aylanadi', 'Tepada: bir lahza tinch, yana hammasi potensial energiya'], e: 'Sikl takrorlanadi, energiya har bir tebranishda ikki marta u yoqqa-bu yoqqa oʻtadi.', h: 'U qimirlamay ushlab turilgan joydan boshlang.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a spring oscillator with k = 80 N/m and amplitude 0.05 m. Which line is wrong?', lines: ['Total energy = ½ × 80 × 0.05² = 0.10 J', 'At the turning points the speed is zero', 'At equilibrium the elastic energy is 0.10 J', 'At equilibrium the kinetic energy is 0.10 J'], e: 'At equilibrium x = 0, so the elastic energy is zero and all 0.10 J is kinetic.', h: 'What is x at equilibrium?' },
    uz: { p: 'Oʻquvchi k = 80 N/m va amplitudasi 0.05 m boʻlgan prujinali ossillyatorni tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Umumiy energiya = ½ × 80 × 0.05² = 0.10 J', 'Burilish nuqtalarida tezlik nol', 'Muvozanatda elastik energiya 0.10 J', 'Muvozanatda kinetik energiya 0.10 J'], e: 'Muvozanatda x = 0, shuning uchun elastik energiya nol va butun 0.10 J kinetik.', h: 'Muvozanatda x qancha?' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does a graph of kinetic energy against time look like for a mass on a spring?', o: ['It rises and falls twice in each oscillation, never going below zero', 'It is a straight horizontal line', 'It is a single hump per oscillation that goes negative', 'It grows steadily'], e: 'KE peaks each time the mass passes the centre — twice per oscillation — and is zero at each turning point.', h: 'How many times per cycle does the mass pass the centre?' },
    uz: { p: 'Prujinadagi massa uchun kinetik energiyaning vaqtga bogʻliqlik grafigi qanday koʻrinadi?', o: ['U har bir tebranishda ikki marta koʻtarilib-tushadi, hech qachon noldan pastga tushmaydi', 'U toʻgʻri gorizontal chiziq', 'U har bir tebranishda manfiy boʻladigan bitta doʻnglik', 'U bir tekis ortadi'], e: 'KE massa markazdan har oʻtganda — har tebranishda ikki marta — choʻqqiga chiqadi va har bir burilish nuqtasida nol boʻladi.', h: 'Massa har siklda markazdan necha marta oʻtadi?' },
  },
  // 14
  {
    t: 'fill', a: 4, d: 1,
    en: { p: 'Complete the sentence.', sen: 'If the amplitude of an oscillation is doubled, its total energy is multiplied by ___.', e: 'Energy is proportional to amplitude squared, so doubling A gives 2² = 4 times the energy.', h: 'Square the factor.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar tebranish amplitudasi ikki baravar oshirilsa, uning umumiy energiyasi ___ ga koʻpayadi.', e: 'Energiya amplituda kvadratiga proporsional, shuning uchun A ni ikki baravar oshirish 2² = 4 baravar energiya beradi.', h: 'Koʻpaytuvchini kvadratga oshiring.' },
  },
  // 15
  {
    t: 'num', a: 0.04, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A 0.20 kg mass on a spring (k = 125 N/m) passes through equilibrium at 1.0 m/s. What is the amplitude?', s: ['½ k A² = ½ m v_max²', 'A² = m v² / k = 0.20 × 1.0² / 125 = 0.0016', 'A = 0.04 m'], e: 'The kinetic energy at the centre equals the elastic energy at the end.', h: 'Set ½kA² equal to ½mv².' },
    uz: { p: 'Prujinadagi (k = 125 N/m) 0.20 kg massa muvozanatdan 1.0 m/s tezlikda oʻtadi. Amplituda qancha?', s: ['½ k A² = ½ m v_max²', 'A² = m v² / k = 0.20 × 1.0² / 125 = 0.0016', 'A = 0.04 m'], e: 'Markazdagi kinetik energiya chekkadagi elastik energiyaga teng.', h: '½kA² ni ½mv² ga tenglang.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For a vertical mass–spring system, why can we still treat the motion with ½kx² measured from the equilibrium position?', o: ['Gravity just shifts the equilibrium point; about that point the motion is the same SHM', 'Gravity disappears for oscillations', 'The spring has no weight', 'Vertical springs do not oscillate'], e: 'The weight stretches the spring to a new equilibrium; measured from there, the restoring force is still −kx and the energy analysis works the same way.', h: 'What does the weight do to the spring at rest?' },
    uz: { p: 'Vertikal massa–prujina tizimi uchun nima uchun harakatni muvozanat holatidan oʻlchangan ½kx² bilan koʻrib chiqish mumkin?', o: ['Gravitatsiya shunchaki muvozanat nuqtasini siljitadi; shu nuqta atrofida harakat oʻsha garmonik tebranish', 'Tebranishlar uchun gravitatsiya yoʻqoladi', 'Prujinaning ogʻirligi yoʻq', 'Vertikal prujinalar tebranmaydi'], e: 'Ogʻirlik prujinani yangi muvozanatgacha choʻzadi; u yerdan oʻlchanganda tiklovchi kuch hali ham −kx va energiya tahlili xuddi shunday ishlaydi.', h: 'Ogʻirlik tinch turgan prujinaga nima qiladi?' },
  },
  // 17
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A pendulum with a heavier bob, released from the same height, has the same total energy.', e: 'False. The total energy mgh is proportional to the mass, so a heavier bob has more energy — though its speed at the bottom is the same.', h: 'E = mgh.' },
    uz: { p: 'Bir xil balandlikdan qoʻyib yuborilgan ogʻirroq yukli mayatnikning umumiy energiyasi bir xil.', e: 'Notoʻgʻri. Umumiy energiya mgh massaga proporsional, shuning uchun ogʻirroq yuk koʻproq energiyaga ega — garchi uning pastdagi tezligi bir xil boʻlsa ham.', h: 'E = mgh.' },
  },
  // 18
  {
    t: 'num', a: 0.098, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A 0.20 kg pendulum bob is released from 5.0 cm above its lowest point. What is its total energy? (g = 9.8 N/kg)', s: ['E = m g h', '= 0.20 × 9.8 × 0.050', '= 0.098 J'], e: 'At the bottom, all 0.098 J is kinetic.', h: 'Gravitational potential energy at the release point.' },
    uz: { p: '0.20 kg mayatnik yuki eng past nuqtasidan 5.0 sm yuqoridan qoʻyib yuboriladi. Uning umumiy energiyasi qancha? (g = 9.8 N/kg)', s: ['E = m g h', '= 0.20 × 9.8 × 0.050', '= 0.098 J'], e: 'Pastda butun 0.098 J kinetik.', h: 'Qoʻyib yuborilgan nuqtadagi gravitatsion potensial energiya.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'At what displacement from equilibrium are the kinetic and potential energies of a mass–spring oscillator equal?', o: ['x = A / √2 ≈ 0.71 A', 'x = A / 2', 'x = A', 'x = 0'], e: 'Equal shares means ½kx² = ½ × ½kA², so x² = A²/2 and x = A/√2.', h: 'Potential energy is half the total there.' },
    uz: { p: 'Massa–prujina ossillyatorining kinetik va potensial energiyalari muvozanatdan qanday siljishda teng?', o: ['x = A / √2 ≈ 0.71 A', 'x = A / 2', 'x = A', 'x = 0'], e: 'Teng ulushlar ½kx² = ½ × ½kA² ni bildiradi, demak x² = A²/2 va x = A/√2.', h: 'U yerda potensial energiya umumiyning yarmi.' },
  },
  // 20
  {
    t: 'num', a: 0.5, u: 'J', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a glider on an air track is attached between two springs, with a combined k = 100 N/m. You pull it 10 cm from equilibrium and release it. What total energy do you predict?', s: ['E = ½ k A²', '= ½ × 100 × 0.10²', '= 0.5 J'], e: 'A light gate at the centre can measure the maximum speed; with the glider’s mass, ½mv² should come close to 0.5 J if losses are small.', h: 'Energy stored at the start.' },
    uz: { p: 'Amaliy: havo yostiqli yoʻldagi aravacha umumiy k = 100 N/m boʻlgan ikki prujina orasiga biriktirilgan. Uni muvozanatdan 10 sm tortib, qoʻyib yuborasiz. Qanday umumiy energiyani bashorat qilasiz?', s: ['E = ½ k A²', '= ½ × 100 × 0.10²', '= 0.5 J'], e: 'Markazdagi yorugʻlik darvozasi eng katta tezlikni oʻlchay oladi; aravacha massasi bilan ½mv² yoʻqotishlar kichik boʻlsa, 0.5 J ga yaqin boʻlishi kerak.', h: 'Boshida toʻplangan energiya.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: for the 0.5 J glider (mass 1.0 kg), the light gate shows a maximum speed of 0.95 m/s instead of the predicted 1.0 m/s. What does this tell you?', o: ['About 10% of the energy has been lost to friction and air resistance by the time it reaches the gate', 'Energy has been created', 'The springs got stiffer', 'The glider got lighter'], e: '½ × 1.0 × 0.95² ≈ 0.45 J, about 90% of 0.5 J. The rest has been transferred to the surroundings as heat — the start of damping.', h: 'Compare ½mv² with 0.5 J.' },
    uz: { p: 'Amaliy: 0.5 J li aravacha (massasi 1.0 kg) uchun yorugʻlik darvozasi bashorat qilingan 1.0 m/s oʻrniga 0.95 m/s eng katta tezlikni koʻrsatadi. Bu nimani bildiradi?', o: ['Darvozaga yetguncha energiyaning taxminan 10% i ishqalanish va havo qarshiligiga yoʻqolgan', 'Energiya yaratilgan', 'Prujinalar qattiqlashgan', 'Aravacha yengillashgan'], e: '½ × 1.0 × 0.95² ≈ 0.45 J, 0.5 J ning taxminan 90% i. Qolgani atrofga issiqlik sifatida uzatilgan — soʻnishning boshlanishi.', h: '½mv² ni 0.5 J bilan solishtiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The period of a mass–spring oscillator does not depend on how much energy it has.', e: 'True. T = 2π√(m/k) involves neither amplitude nor energy: a big swing and a small swing take the same time.', h: 'Look at T = 2π√(m/k).' },
    uz: { p: 'Massa–prujina ossillyatorining davri uning qancha energiyaga ega ekaniga bogʻliq emas.', e: 'Toʻgʻri. T = 2π√(m/k) da amplituda ham, energiya ham yoʻq: katta tebranish ham, kichigi ham bir xil vaqt oladi.', h: 'T = 2π√(m/k) ga qarang.' },
  },
  // 23
  {
    t: 'num', a: 2, u: 'm/s', d: 2,
    en: { p: 'A spring oscillator stores 0.40 J at its turning points and has a mass of 0.20 kg. What is its maximum speed?', s: ['½ m v² = 0.40', 'v² = 2 × 0.40 / 0.20 = 4.0', 'v = 2 m/s'], e: 'All of the energy at the ends becomes kinetic at the centre.', h: 'All kinetic at equilibrium.' },
    uz: { p: 'Prujinali ossillyator burilish nuqtalarida 0.40 J toʻplaydi va massasi 0.20 kg. Uning eng katta tezligi qancha?', s: ['½ m v² = 0.40', 'v² = 2 × 0.40 / 0.20 = 4.0', 'v = 2 m/s'], e: 'Chekkalardagi butun energiya markazda kinetik energiyaga aylanadi.', h: 'Muvozanatda hammasi kinetik.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A child on a swing is at the highest point. What is the child’s speed there?', o: ['Zero, for an instant', 'The maximum speed', 'Half the maximum speed', 'It depends on the child’s mass'], e: 'At the turning point the swing reverses, so it is momentarily at rest — all its energy is potential.', h: 'What happens at a turning point?' },
    uz: { p: 'Argʻimchoqdagi bola eng yuqori nuqtada. U yerda bolaning tezligi qancha?', o: ['Bir lahzaga nol', 'Eng katta tezlik', 'Eng katta tezlikning yarmi', 'Bola massasiga bogʻliq'], e: 'Burilish nuqtasida argʻimchoq orqaga qaytadi, shuning uchun u bir lahzaga tinch — butun energiyasi potensial.', h: 'Burilish nuqtasida nima boʻladi?' },
  },
  // 25
  {
    t: 'num', a: 9, u: '', d: 2,
    en: { p: 'An oscillator’s amplitude is tripled. By what factor does its maximum kinetic energy change?', s: ['Max KE = total energy = ½kA²', 'Factor = 3²', '= 9'], e: 'Its maximum speed only triples, but the energy goes up ninefold.', h: 'Energy ∝ A².' },
    uz: { p: 'Ossillyator amplitudasi uch baravar oshiriladi. Uning eng katta kinetik energiyasi qanday koʻpaytuvchiga oʻzgaradi?', s: ['Eng katta KE = umumiy energiya = ½kA²', 'Koʻpaytuvchi = 3²', '= 9'], e: 'Uning eng katta tezligi faqat uch baravar ortadi, energiya esa toʻqqiz baravar.', h: 'Energiya ∝ A².' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a real oscillator with some friction, what happens to the total energy over time?', o: ['It decreases, transferred to the surroundings as heat', 'It increases', 'It stays exactly the same', 'It turns into mass'], e: 'Friction and air resistance remove energy each cycle, so the amplitude shrinks: the oscillation is damped.', h: 'Where does the energy go?' },
    uz: { p: 'Biroz ishqalanishi boʻlgan haqiqiy ossillyatorda umumiy energiyaga vaqt oʻtishi bilan nima boʻladi?', o: ['U kamayadi, atrofga issiqlik sifatida uzatiladi', 'U ortadi', 'U aynan bir xil qoladi', 'U massaga aylanadi'], e: 'Ishqalanish va havo qarshiligi har siklda energiyani olib ketadi, shuning uchun amplituda kichrayadi: tebranish soʻnadi.', h: 'Energiya qayerga ketadi?' },
  },
]);

export const wShmEnergy: Lesson = {
  id: 'w-shm-energy',
  title: 'Energy in Simple Harmonic Motion',
  tagline: 'Kinetic and potential energy swapping places',
  level: 2,
  hook: 'A child on a swing stops for an instant at the top, then races through the bottom. The energy never disappears — it just keeps changing form. How?',
  teaser: 'Next time: why real oscillations die away.',
  concepts: [
    { heading: 'Two kinds of energy', body: 'An oscillator constantly swaps **kinetic energy** (from its speed) with **potential energy** (elastic in a spring, gravitational in a pendulum). At the **turning points** it is momentarily at rest and all the energy is potential; at **equilibrium** it moves fastest and all the energy is kinetic.' },
    { heading: 'The total stays fixed', body: 'With no friction, the **total energy is constant**. For a mass on a spring it equals the elastic energy at the ends: **E = ½ k A²**. At any displacement x, **KE = ½k(A² − x²)**.' },
    { heading: 'Amplitude and energy', body: 'Because E ∝ A², **doubling the amplitude quadruples the energy**, while the period stays the same. The maximum speed follows from **½ m v_max² = ½ k A²**.' },
    { heading: 'Pendulums too', body: 'A pendulum released from height h has energy **mgh**, all kinetic at the bottom: **v = √(2gh)**, whatever its mass. In real oscillators friction slowly removes energy — damping.' },
  ],
  formulas: [
    {
      name: 'Energy of a mass–spring oscillator',
      expr: 'E = ½ k A²',
      vars: [
        { sym: 'E', meaning: 'total energy of the oscillation', unit: 'J' },
        { sym: 'k', meaning: 'spring constant', unit: 'N/m' },
        { sym: 'A', meaning: 'amplitude', unit: 'm' },
      ],
      note: 'At displacement x: potential ½kx², kinetic ½k(A² − x²). Constant only without damping.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'oscillate' }, caption: 'Pull the mass and let it go: energy flows from the stretched spring into motion and back, twice in every oscillation.' },
  worked: {
    title: 'A spring oscillator',
    steps: ['k = 50 N/m, A = 0.10 m, m = 0.50 kg', 'Total energy: E = ½ × 50 × 0.10² = 0.25 J', 'Maximum speed: ½ × 0.50 × v² = 0.25, so v = 1.0 m/s', 'At x = 0.06 m: elastic 0.09 J, kinetic 0.16 J, speed 0.8 m/s'],
  },
  objectives: ['Describe how kinetic and potential energy change during an oscillation', 'Calculate total energy with E = ½kA² and maximum speed from energy conservation', 'Explain why energy depends on amplitude squared'],
  realWorld: 'Grandfather clocks top up their pendulum’s energy with a tiny push each swing, replacing exactly what friction removes so the amplitude stays constant.',
  questions: shmEnergyQs.questions,
  review: ['Turning points: all potential; equilibrium: all kinetic.', 'Total energy E = ½kA², constant without friction.', 'Energy ∝ amplitude²; the period does not depend on energy.', 'Pendulum: v_max = √(2gh).'],
};

export const wShmEnergyUz: LessonPack = {
  c: [
    ['Ikki xil energiya', 'Ossillyator doimo **kinetik energiya**ni (tezligidan) **potensial energiya** bilan (prujinada elastik, mayatnikda gravitatsion) almashtiradi. **Burilish nuqtalarida** u bir lahzaga tinch va butun energiya potensial; **muvozanatda** u eng tez harakatlanadi va butun energiya kinetik.'],
    ['Yigʻindi oʻzgarmas', 'Ishqalanish boʻlmasa, **umumiy energiya oʻzgarmas**. Prujinadagi massa uchun u chekkalardagi elastik energiyaga teng: **E = ½ k A²**. Istalgan x siljishda **KE = ½k(A² − x²)**.'],
    ['Amplituda va energiya', 'E ∝ A² boʻlgani uchun **amplitudani ikki baravar oshirish energiyani toʻrt baravar oshiradi**, davr esa oʻzgarmaydi. Eng katta tezlik **½ m v_max² = ½ k A²** dan kelib chiqadi.'],
    ['Mayatniklar ham', 'h balandlikdan qoʻyib yuborilgan mayatnikning energiyasi **mgh**, pastda hammasi kinetik: massasidan qatʼi nazar **v = √(2gh)**. Haqiqiy ossillyatorlarda ishqalanish energiyani asta-sekin olib ketadi — soʻnish.'],
  ],
  f: [{ n: 'Massa–prujina ossillyatorining energiyasi', v: ['tebranishning umumiy energiyasi', 'prujina bikrligi', 'amplituda'], note: 'x siljishda: potensial ½kx², kinetik ½k(A² − x²). Faqat soʻnish boʻlmaganda oʻzgarmas.' }],
  cap: 'Massani tortib qoʻyib yuboring: energiya choʻzilgan prujinadan harakatga va qaytadan oʻtadi — har bir tebranishda ikki marta.',
  w: { t: 'Prujinali ossillyator', s: ['k = 50 N/m, A = 0.10 m, m = 0.50 kg', 'Umumiy energiya: E = ½ × 50 × 0.10² = 0.25 J', 'Eng katta tezlik: ½ × 0.50 × v² = 0.25, demak v = 1.0 m/s', 'x = 0.06 m da: elastik 0.09 J, kinetik 0.16 J, tezlik 0.8 m/s'] },
  obj: ['Tebranish davomida kinetik va potensial energiya qanday oʻzgarishini tavsiflash', 'Umumiy energiyani E = ½kA² bilan va eng katta tezlikni energiya saqlanishidan hisoblash', 'Nima uchun energiya amplituda kvadratiga bogʻliqligini tushuntirish'],
  rw: 'Katta devor soatlari mayatnik energiyasini har tebranishda mitti turtki bilan toʻldiradi, ishqalanish olib ketganini aniq qoplab, amplitudani oʻzgarmas saqlaydi.',
  r: ['Burilish nuqtalari: hammasi potensial; muvozanat: hammasi kinetik.', 'Umumiy energiya E = ½kA², ishqalanishsiz oʻzgarmas.', 'Energiya ∝ amplituda²; davr energiyaga bogʻliq emas.', 'Mayatnik: v_max = √(2gh).'],
  hk: 'Argʻimchoqdagi bola tepada bir lahzaga toʻxtaydi, soʻng pastdan yelib oʻtadi. Energiya hech qachon yoʻqolmaydi — u faqat shaklini oʻzgartirib turadi. Qanday qilib?',
  tz: 'Keyingi safar: nima uchun haqiqiy tebranishlar soʻnadi.',
  q: shmEnergyQs.uz,
};

// ─────────────────────────────── Damping ───────────────────────────────

const dampQs = bank('w-damping', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is damping?', o: ['The loss of energy from an oscillation, which makes its amplitude decrease', 'An increase in the frequency', 'Water getting into a spring', 'The force that starts an oscillation'], e: 'Friction and air resistance transfer energy to the surroundings, so each swing is a little smaller than the last.', h: 'Why do swings slowly stop?' },
    uz: { p: 'Soʻnish nima?', o: ['Tebranishdan energiya yoʻqolishi, bu uning amplitudasini kamaytiradi', 'Chastotaning ortishi', 'Prujinaga suv kirishi', 'Tebranishni boshlaydigan kuch'], e: 'Ishqalanish va havo qarshiligi energiyani atrofga uzatadi, shuning uchun har bir tebranish oldingisidan biroz kichikroq.', h: 'Nima uchun argʻimchoqlar asta-sekin toʻxtaydi?' },
  },
  // 2
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Damping reduces the amplitude of an oscillation but, for light damping, hardly changes its period.', e: 'True. Lightly damped oscillations shrink in size but keep almost the same rhythm — which is why a slowing pendulum still keeps time.', h: 'Does a fading swing slow its rhythm?' },
    uz: { p: 'Soʻnish tebranish amplitudasini kamaytiradi, lekin kuchsiz soʻnishda uning davrini deyarli oʻzgartirmaydi.', e: 'Toʻgʻri. Kuchsiz soʻnayotgan tebranishlar kichrayadi, lekin deyarli bir xil maromni saqlaydi — shuning uchun sekinlashayotgan mayatnik ham vaqtni toʻgʻri koʻrsatadi.', h: 'Soʻnayotgan argʻimchoq maromini sekinlashtiradimi?' },
  },
  // 3
  {
    t: 'match', d: 2,
    en: { p: 'Match each type of damping with what happens after the system is displaced and released.', pairs: [['Light damping', 'many oscillations with slowly shrinking amplitude'], ['Heavy damping', 'returns slowly to equilibrium without oscillating'], ['Critical damping', 'returns to equilibrium in the shortest time without oscillating'], ['No damping', 'oscillates forever with the same amplitude']], e: 'Critical damping is the dividing line between oscillating and creeping back: it settles fastest.', h: 'Does it overshoot, and how quickly does it settle?' },
    uz: { p: 'Har bir soʻnish turini tizim siljitilib, qoʻyib yuborilgandan keyin nima boʻlishi bilan moslang.', pairs: [['Kuchsiz soʻnish', 'amplitudasi asta-sekin kichrayadigan koʻp tebranishlar'], ['Kuchli soʻnish', 'tebranmasdan sekin muvozanatga qaytadi'], ['Kritik soʻnish', 'tebranmasdan eng qisqa vaqtda muvozanatga qaytadi'], ['Soʻnishsiz', 'bir xil amplituda bilan abadiy tebranadi']], e: 'Kritik soʻnish tebranish va sekin qaytish orasidagi chegara: u eng tez tinchlanadi.', h: 'U oshib ketadimi va qanchalik tez tinchlanadi?' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Car suspension uses springs and shock absorbers. What type of damping do the shock absorbers aim for?', o: ['Close to critical damping, so the car settles quickly after a bump without bouncing', 'No damping, so the ride is bouncy', 'Very heavy damping, so the springs barely move', 'Light damping, so the car bounces many times'], e: 'Near-critical damping stops the car bouncing up and down after each bump while still letting the springs absorb the shock.', h: 'You want no bouncing, but a quick return.' },
    uz: { p: 'Mashina osmasi prujinalar va amortizatorlardan foydalanadi. Amortizatorlar qaysi turdagi soʻnishga intiladi?', o: ['Kritikka yaqin soʻnishga, shunda mashina chuqurdan keyin sakramasdan tez tinchlanadi', 'Soʻnishsizlikka, shunda yurish sakrovchi boʻladi', 'Juda kuchli soʻnishga, shunda prujinalar deyarli qimirlamaydi', 'Kuchsiz soʻnishga, shunda mashina koʻp marta sakraydi'], e: 'Kritikka yaqin soʻnish prujinalarga zarbani yutishga imkon bergan holda mashinaning har bir chuqurdan keyin yuqori-pastga sakrashini toʻxtatadi.', h: 'Sakrash kerak emas, lekin tez qaytish kerak.' },
  },
  // 5
  {
    t: 'num', a: 0.25, u: '', d: 2,
    en: { p: 'A damped pendulum’s amplitude falls from 10 cm to 5 cm. What fraction of its energy remains?', s: ['E ∝ A²', 'E₂ / E₁ = (5 / 10)²', '= 0.25'], e: 'Halving the amplitude leaves only a quarter of the energy: three-quarters has been transferred to the surroundings.', h: 'Energy goes as amplitude squared.' },
    uz: { p: 'Soʻnayotgan mayatnik amplitudasi 10 sm dan 5 sm gacha kamayadi. Uning energiyasining qancha qismi qoladi?', s: ['E ∝ A²', 'E₂ / E₁ = (5 / 10)²', '= 0.25'], e: 'Amplitudani yarmiga kamaytirish energiyaning faqat choragini qoldiradi: toʻrtdan uch qismi atrofga uzatilgan.', h: 'Energiya amplituda kvadratiga mos.' },
  },
  // 6
  {
    t: 'num', a: 0.64, u: '', d: 2,
    en: { p: 'An oscillation’s amplitude drops to 80% of its starting value. What fraction of its energy remains?', s: ['E₂ / E₁ = (A₂ / A₁)²', '= 0.80²', '= 0.64'], e: '64% of the energy remains; 36% has been lost to damping.', h: 'Square the amplitude ratio.' },
    uz: { p: 'Tebranish amplitudasi boshlangʻich qiymatining 80% igacha kamayadi. Uning energiyasining qancha qismi qoladi?', s: ['E₂ / E₁ = (A₂ / A₁)²', '= 0.80²', '= 0.64'], e: 'Energiyaning 64% i qoladi; 36% i soʻnishga yoʻqolgan.', h: 'Amplitudalar nisbatini kvadratga oshiring.' },
  },
  // 7
  {
    t: 'num', a: 7.29, u: 'cm', d: 3, tol: 0.02,
    en: { p: 'A pendulum starts with an amplitude of 10 cm and loses 10% of its amplitude every swing. What is its amplitude after 3 swings?', s: ['Each swing multiplies the amplitude by 0.9', 'A = 10 × 0.9³ = 10 × 0.729', 'A = 7.29 cm'], e: 'Damping often removes the same fraction each cycle, giving an exponential decay rather than a straight-line drop.', h: 'Multiply by 0.9 three times.' },
    uz: { p: 'Mayatnik 10 sm amplituda bilan boshlaydi va har tebranishda amplitudasining 10% ini yoʻqotadi. 3 tebranishdan keyin uning amplitudasi qancha?', s: ['Har bir tebranish amplitudani 0.9 ga koʻpaytiradi', 'A = 10 × 0.9³ = 10 × 0.729', 'A = 7.29 sm'], e: 'Soʻnish koʻpincha har siklda bir xil ulushni olib ketadi, bu toʻgʻri chiziqli kamayish emas, eksponensial soʻnish beradi.', h: 'Uch marta 0.9 ga koʻpaytiring.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What shape is the graph of amplitude against time for a lightly damped oscillator?', o: ['A curve that falls quickly at first, then more and more slowly (exponential decay)', 'A straight line falling to zero', 'A horizontal line', 'A line that rises'], e: 'Each cycle loses a fixed fraction, so big amplitudes lose a lot and small ones lose little: an exponential curve.', h: 'A fixed fraction each cycle.' },
    uz: { p: 'Kuchsiz soʻnuvchi ossillyator uchun amplitudaning vaqtga bogʻliqlik grafigi qanday shaklda?', o: ['Avval tez, soʻng tobora sekinroq tushadigan egri chiziq (eksponensial soʻnish)', 'Nolgacha tushadigan toʻgʻri chiziq', 'Gorizontal chiziq', 'Koʻtariladigan chiziq'], e: 'Har bir sikl belgilangan ulushni yoʻqotadi, shuning uchun katta amplitudalar koʻp, kichiklari oz yoʻqotadi: eksponensial egri chiziq.', h: 'Har siklda belgilangan ulush.' },
  },
  // 9
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A heavily damped system returns to equilibrium faster than a critically damped one.', e: 'False. Heavy damping slows the return; it creeps back. Critical damping gives the fastest return without overshooting.', h: 'Think of a door closer that is far too stiff.' },
    uz: { p: 'Kuchli soʻnuvchi tizim muvozanatga kritik soʻnuvchidan tezroq qaytadi.', e: 'Notoʻgʻri. Kuchli soʻnish qaytishni sekinlashtiradi; u sekin siljib qaytadi. Kritik soʻnish oshib ketmasdan eng tez qaytishni beradi.', h: 'Haddan tashqari qattiq eshik yopgichni oʻylang.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where does the energy of a damped pendulum go?', o: ['It is transferred to the surrounding air and the pivot, as heat', 'It is destroyed', 'It is stored in the string', 'It turns into extra mass'], e: 'Air resistance and friction at the pivot do work against the motion, warming the surroundings very slightly.', h: 'Energy is conserved — so where is it?' },
    uz: { p: 'Soʻnayotgan mayatnik energiyasi qayerga ketadi?', o: ['U atrofdagi havo va osilish nuqtasiga issiqlik sifatida uzatiladi', 'U yoʻq boʻladi', 'U ipda toʻplanadi', 'U qoʻshimcha massaga aylanadi'], e: 'Havo qarshiligi va osilish nuqtasidagi ishqalanish harakatga qarshi ish bajaradi va atrofni juda ozgina isitadi.', h: 'Energiya saqlanadi — unda u qayerda?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put these damping levels in order, from the system that oscillates most to the one that returns slowest.', items: ['No damping', 'Light damping', 'Critical damping', 'Heavy damping'], e: 'More damping means fewer oscillations; past critical damping, more damping just makes the return slower.', h: 'From most oscillation to slowest creep.' },
    uz: { p: 'Bu soʻnish darajalarini eng koʻp tebranadigan tizimdan eng sekin qaytadiganigacha tartiblang.', items: ['Soʻnishsiz', 'Kuchsiz soʻnish', 'Kritik soʻnish', 'Kuchli soʻnish'], e: 'Koʻproq soʻnish kamroq tebranishni bildiradi; kritik soʻnishdan keyin koʻproq soʻnish faqat qaytishni sekinlashtiradi.', h: 'Eng koʻp tebranishdan eng sekin siljishgacha.' },
  },
  // 12
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student describes a lightly damped mass on a spring. Which line is wrong?', lines: ['The amplitude decreases with each oscillation', 'Energy is transferred to the surroundings', 'The period stays almost the same', 'Since the amplitude halves, the energy also halves'], e: 'Energy is proportional to amplitude squared: halving the amplitude leaves a QUARTER of the energy.', h: 'E ∝ A².' },
    uz: { p: 'Oʻquvchi prujinadagi kuchsiz soʻnayotgan massani tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Amplituda har bir tebranishda kamayadi', 'Energiya atrofga uzatiladi', 'Davr deyarli bir xil qoladi', 'Amplituda ikki baravar kamaygani uchun energiya ham ikki baravar kamayadi'], e: 'Energiya amplituda kvadratiga proporsional: amplitudani yarmiga kamaytirish energiyaning CHORAGINI qoldiradi.', h: 'E ∝ A².' },
  },
  // 13
  {
    t: 'fill', a: 25, u: '%', d: 2,
    en: { p: 'Complete the sentence.', sen: 'When damping halves the amplitude of an oscillation, ___ % of its original energy remains.', e: 'Energy goes as amplitude squared: (½)² = ¼, so 25% of the energy remains.', h: 'Square ½.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Soʻnish tebranish amplitudasini yarmiga kamaytirganda, uning boshlangʻich energiyasining ___ % i qoladi.', e: 'Energiya amplituda kvadratiga mos: (½)² = ¼, demak energiyaning 25% i qoladi.', h: '½ ni kvadratga oshiring.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do some buildings in earthquake zones contain huge dampers, such as large weights on hydraulic pistons?', o: ['To absorb the energy of the building’s sway, reducing its amplitude', 'To make the building heavier for no reason', 'To increase the sway', 'To lower the building’s natural frequency to zero'], e: 'Dampers convert the energy of swaying into heat, so oscillations die away quickly instead of building up.', h: 'What does damping do to amplitude?' },
    uz: { p: 'Nima uchun zilzila hududlaridagi baʼzi binolarda gidravlik porshenlardagi katta yuklar kabi ulkan soʻndirgichlar bor?', o: ['Binoning chayqalish energiyasini yutib, uning amplitudasini kamaytirish uchun', 'Binoni hech qanday sababsiz ogʻirlashtirish uchun', 'Chayqalishni oshirish uchun', 'Binoning xususiy chastotasini nolga tushirish uchun'], e: 'Soʻndirgichlar chayqalish energiyasini issiqlikka aylantiradi, shuning uchun tebranishlar kuchayish oʻrniga tez soʻnadi.', h: 'Soʻnish amplitudaga nima qiladi?' },
  },
  // 15
  {
    t: 'num', a: 0.5, u: 'cm', d: 2,
    en: { p: 'A damped oscillation has an amplitude of 8.0 cm and halves every 5 seconds. What is its amplitude after 20 seconds?', s: ['20 s = 4 halvings', 'A = 8.0 × (½)⁴ = 8.0 / 16', 'A = 0.5 cm'], e: 'A constant “half-life” for the amplitude is the sign of exponential decay, just like radioactive decay.', h: 'Count the halvings.' },
    uz: { p: 'Soʻnayotgan tebranish amplitudasi 8.0 sm va har 5 soniyada ikki baravar kamayadi. 20 soniyadan keyin uning amplitudasi qancha?', s: ['20 s = 4 marta yarimlanish', 'A = 8.0 × (½)⁴ = 8.0 / 16', 'A = 0.5 sm'], e: 'Amplitudaning oʻzgarmas “yarim yemirilish davri” — eksponensial soʻnish belgisi, xuddi radioaktiv yemirilish kabi.', h: 'Yarimlanishlarni sanang.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'The needle of an old electrical meter swings back and forth before settling on a reading. What change would make it settle fastest without overshooting?', o: ['Increase the damping to critical', 'Remove all damping', 'Make the damping very heavy', 'Make the needle longer'], e: 'Critical damping brings the needle to the reading in the shortest time without wobbling past it.', h: 'Fastest settling without overshoot.' },
    uz: { p: 'Eski elektr oʻlchov asbobining strelkasi koʻrsatkichda toʻxtashidan oldin u yoqqa-bu yoqqa tebranadi. Qanday oʻzgarish uni oshib ketmasdan eng tez toʻxtatadi?', o: ['Soʻnishni kritikgacha oshirish', 'Barcha soʻnishni olib tashlash', 'Soʻnishni juda kuchli qilish', 'Strelkani uzunroq qilish'], e: 'Kritik soʻnish strelkani tebranib oʻtib ketmasdan eng qisqa vaqtda koʻrsatkichga keltiradi.', h: 'Oshib ketmasdan eng tez toʻxtash.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A pendulum swinging in water is more heavily damped than the same pendulum swinging in air.', e: 'True. Water exerts a much larger drag force, so the pendulum loses energy far faster.', h: 'Which fluid resists motion more?' },
    uz: { p: 'Suvda tebranayotgan mayatnik havoda tebranayotgan xuddi shunday mayatnikdan kuchliroq soʻnadi.', e: 'Toʻgʻri. Suv ancha katta qarshilik kuchi bilan taʼsir etadi, shuning uchun mayatnik energiyani ancha tezroq yoʻqotadi.', h: 'Qaysi muhit harakatga koʻproq qarshilik koʻrsatadi?' },
  },
  // 18
  {
    t: 'num', a: 36, u: '%', d: 2,
    en: { p: 'A swing’s amplitude falls by 20% over one minute. What percentage of its energy has been lost?', s: ['Remaining amplitude: 0.80 of the original', 'Remaining energy: 0.80² = 0.64', 'Energy lost = 1 − 0.64 = 0.36, i.e. 36%'], e: 'A modest-looking 20% fall in amplitude costs over a third of the energy.', h: 'Energy remaining = (amplitude ratio)².' },
    uz: { p: 'Argʻimchoq amplitudasi bir daqiqada 20% ga kamayadi. Uning energiyasining necha foizi yoʻqolgan?', s: ['Qolgan amplituda: boshlangʻichning 0.80 qismi', 'Qolgan energiya: 0.80² = 0.64', 'Yoʻqolgan energiya = 1 − 0.64 = 0.36, yaʼni 36%'], e: 'Amplitudaning oddiy koʻringan 20% kamayishi energiyaning uchdan biridan koʻprogʻiga tushadi.', h: 'Qolgan energiya = (amplitudalar nisbati)².' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is designed to have heavy or critical damping?', o: ['An automatic door closer', 'A playground swing', 'A guitar string', 'A tuning fork'], e: 'A door closer should shut the door smoothly without slamming or bouncing — the job of strong damping. Instruments need light damping so they ring.', h: 'Which one should not bounce back and forth?' },
    uz: { p: 'Quyidagilardan qaysi biri kuchli yoki kritik soʻnishga ega qilib loyihalangan?', o: ['Avtomatik eshik yopgich', 'Bolalar maydonchasidagi argʻimchoq', 'Gitara simi', 'Kamerton'], e: 'Eshik yopgich eshikni urilmasdan yoki sakramasdan silliq yopishi kerak — kuchli soʻnish vazifasi. Cholgʻu asboblariga esa jaranglashi uchun kuchsiz soʻnish kerak.', h: 'Qaysi biri u yoqqa-bu yoqqa sakramasligi kerak?' },
  },
  // 20
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do musical instruments such as bells and tuning forks have very light damping?', o: ['So they keep vibrating, and keep sounding, for a long time', 'So they do not make any sound', 'So their pitch rises over time', 'So they stop vibrating at once'], e: 'Light damping lets the vibration last, so the note rings on. A bell that was heavily damped would just “clunk”.', h: 'What do you want from a bell?' },
    uz: { p: 'Nima uchun qoʻngʻiroqlar va kamertonlar kabi cholgʻu asboblari juda kuchsiz soʻnishga ega?', o: ['Ular uzoq vaqt tebranib, ovoz chiqarib turishi uchun', 'Ular umuman ovoz chiqarmasligi uchun', 'Ularning tovush balandligi vaqt oʻtishi bilan ortishi uchun', 'Ular darhol tebranishdan toʻxtashi uchun'], e: 'Kuchsiz soʻnish tebranishni uzoq davom ettiradi, shuning uchun nota jaranglab turadi. Kuchli soʻnadigan qoʻngʻiroq shunchaki “tiq” etardi.', h: 'Qoʻngʻiroqdan nima kutasiz?' },
  },
  // 21
  {
    t: 'num', a: 8.2, u: 'cm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you film a pendulum and read its amplitude every 5 swings: 20, 16, 12.8 and 10.2 cm. Each set of 5 swings multiplies the amplitude by the same factor. Predict the next reading.', s: ['Factor per 5 swings = 16 / 20 = 0.80', 'Next = 10.2 × 0.80', '≈ 8.2 cm'], e: 'A constant factor per interval confirms exponential decay. Filming against a scale and stepping frame by frame makes the turning points easy to read.', h: 'Find the constant factor.' },
    uz: { p: 'Amaliy: mayatnikni videoga olib, uning amplitudasini har 5 tebranishda oʻqiysiz: 20, 16, 12.8 va 10.2 sm. Har 5 tebranish amplitudani bir xil koʻpaytuvchiga koʻpaytiradi. Keyingi koʻrsatkichni bashorat qiling.', s: ['Har 5 tebranishdagi koʻpaytuvchi = 16 / 20 = 0.80', 'Keyingisi = 10.2 × 0.80', '≈ 8.2 sm'], e: 'Har oraliqda oʻzgarmas koʻpaytuvchi eksponensial soʻnishni tasdiqlaydi. Shkala fonida videoga olib, kadrma-kadr koʻrish burilish nuqtalarini oson oʻqish imkonini beradi.', h: 'Oʻzgarmas koʻpaytuvchini toping.' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you attach a large card to the bob of your pendulum and repeat the amplitude readings. What do you expect?', o: ['The amplitude falls much faster, because the card increases air resistance', 'The amplitude stays the same for longer', 'The period halves', 'The pendulum stops swinging at once'], e: 'A larger area means more drag and more energy lost each swing — heavier damping. Comparing with and without the card shows damping directly.', h: 'What does the card change?' },
    uz: { p: 'Amaliy: mayatnik yukiga katta karton yopishtirib, amplituda oʻlchashlarini takrorlaysiz. Nima kutasiz?', o: ['Amplituda ancha tezroq kamayadi, chunki karton havo qarshiligini oshiradi', 'Amplituda uzoqroq bir xil qoladi', 'Davr ikki baravar kamayadi', 'Mayatnik darhol tebranishdan toʻxtaydi'], e: 'Kattaroq yuza koʻproq qarshilik va har tebranishda koʻproq energiya yoʻqotish — kuchliroq soʻnishni bildiradi. Karton bilan va kartonsiz solishtirish soʻnishni bevosita koʻrsatadi.', h: 'Karton nimani oʻzgartiradi?' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Without anything to replace the lost energy, every real oscillation eventually stops.', e: 'True. Some damping is always present, so a pendulum or spring left alone always comes to rest in the end.', h: 'Have you ever seen a swing keep going forever on its own?' },
    uz: { p: 'Yoʻqolgan energiyani qoplaydigan hech narsa boʻlmasa, har qanday haqiqiy tebranish oxir-oqibat toʻxtaydi.', e: 'Toʻgʻri. Biroz soʻnish doim mavjud, shuning uchun oʻz holiga qoʻyilgan mayatnik yoki prujina oxirida doim tinchlanadi.', h: 'Argʻimchoqning oʻz-oʻzidan abadiy tebranganini koʻrganmisiz?' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car’s shock absorbers wear out, so its damping becomes light. What will passengers notice?', o: ['The car keeps bouncing up and down after going over a bump', 'The car rides much more smoothly', 'The car cannot move at all', 'The car becomes lighter'], e: 'With light damping, the springs oscillate for several cycles after each bump — a bouncy, uncomfortable ride.', h: 'Light damping means many oscillations.' },
    uz: { p: 'Mashina amortizatorlari yeyilib, soʻnish kuchsiz boʻlib qoladi. Yoʻlovchilar nimani sezadi?', o: ['Mashina chuqurdan oʻtgandan keyin yuqori-pastga sakrashda davom etadi', 'Mashina ancha silliqroq yuradi', 'Mashina umuman harakatlana olmaydi', 'Mashina yengillashadi'], e: 'Kuchsiz soʻnishda prujinalar har bir chuqurdan keyin bir necha sikl tebranadi — sakrovchi, noqulay yurish.', h: 'Kuchsiz soʻnish — koʻp tebranish.' },
  },
  // 25
  {
    t: 'num', a: 2, u: 'cm', d: 2,
    en: { p: 'A spring oscillator’s amplitude halves every 4 cycles. It starts at 16 cm. What is its amplitude after 12 cycles?', s: ['12 cycles = 3 halvings', 'A = 16 × (½)³ = 16 / 8', 'A = 2 cm'], e: 'Three halvings divide the amplitude by eight.', h: 'Count the halvings.' },
    uz: { p: 'Prujinali ossillyator amplitudasi har 4 siklda ikki baravar kamayadi. U 16 sm dan boshlaydi. 12 sikldan keyin uning amplitudasi qancha?', s: ['12 sikl = 3 marta yarimlanish', 'A = 16 × (½)³ = 16 / 8', 'A = 2 sm'], e: 'Uch marta yarimlanish amplitudani sakkizga boʻladi.', h: 'Yarimlanishlarni sanang.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How can a clock keep its pendulum swinging with a constant amplitude despite damping?', o: ['A mechanism gives the pendulum a small push every swing, replacing the energy lost', 'It removes all air from the clock case', 'It makes the pendulum heavier each day', 'It is impossible'], e: 'The escapement delivers a tiny, well-timed push each swing from a falling weight or a spring — exactly balancing the damping.', h: 'Replace what is lost.' },
    uz: { p: 'Soat soʻnishga qaramay mayatnigini oʻzgarmas amplituda bilan qanday tebrantirib turadi?', o: ['Mexanizm har tebranishda mayatnikka kichik turtki berib, yoʻqolgan energiyani qoplaydi', 'Soat qutisidan barcha havoni chiqarib tashlaydi', 'Har kuni mayatnikni ogʻirroq qiladi', 'Bu mumkin emas'], e: 'Langar mexanizmi tushayotgan yuk yoki prujinadan har tebranishda mitti, oʻz vaqtidagi turtki beradi — soʻnishni aniq muvozanatlaydi.', h: 'Yoʻqolganini qoplang.' },
  },
]);

export const wDamping: Lesson = {
  id: 'w-damping',
  title: 'Damping',
  tagline: 'Why every real oscillation fades away',
  level: 2,
  hook: 'Push a swing once and walk away. Each swing is a little smaller than the last until it stops. Where does the energy go — and how do car suspensions use this?',
  teaser: 'Next time: what happens when you keep pushing in time.',
  concepts: [
    { heading: 'Losing energy', body: '**Damping** is the transfer of energy out of an oscillation by friction, air resistance or other resistive forces. The energy goes to the surroundings as heat, so the **amplitude decreases** with time.' },
    { heading: 'Amplitude and energy', body: 'Since energy ∝ amplitude², **halving the amplitude leaves a quarter of the energy**. Often each cycle loses the same fraction, so the amplitude falls in an **exponential decay**. Light damping barely changes the **period**.' },
    { heading: 'Light, critical, heavy', body: '**Light** damping: many oscillations of shrinking size. **Critical** damping: back to equilibrium in the **shortest time without overshooting**. **Heavy** damping: no oscillation, but a slow creep back.' },
    { heading: 'Using damping', body: 'Car shock absorbers and door closers aim for near-**critical** damping; buildings in earthquake zones use dampers to soak up sway. Bells, strings and tuning forks need **light** damping so they ring on.' },
  ],
  formulas: [
    {
      name: 'Energy and amplitude',
      expr: 'E₂ / E₁ = (A₂ / A₁)²',
      vars: [
        { sym: 'E₁, E₂', meaning: 'energy of the oscillation before and after', unit: 'J' },
        { sym: 'A₁, A₂', meaning: 'amplitude before and after', unit: 'm' },
      ],
      note: 'Follows from E ∝ A². Useful for finding how much energy damping has removed.',
    },
  ],
  visual: { kind: 'pendulum', caption: 'Change the length and the release angle. In a real pendulum each swing would be slightly smaller than the last as air resistance and friction take energy away.' },
  worked: {
    title: 'A fading swing',
    steps: ['A swing’s amplitude drops from 1.0 m to 0.80 m', 'Energy fraction remaining: 0.80² = 0.64', 'Energy lost: 36%, transferred to the air and the chains as heat', 'The period hardly changes, because the damping is light'],
  },
  objectives: ['Explain damping as the transfer of energy out of an oscillation', 'Use E ∝ A² to find energy lost as the amplitude falls', 'Compare light, critical and heavy damping and their uses'],
  realWorld: 'Taipei 101 has a 660-tonne steel ball hung near its top as a tuned damper, absorbing the energy of the tower’s sway in typhoons and earthquakes.',
  questions: dampQs.questions,
  review: ['Damping transfers energy out of an oscillation.', 'Energy ∝ amplitude²: half the amplitude, a quarter of the energy.', 'Light: many cycles; critical: fastest without overshoot; heavy: slow creep.', 'Choose the damping to suit the job.'],
};

export const wDampingUz: LessonPack = {
  c: [
    ['Energiya yoʻqotish', '**Soʻnish** — ishqalanish, havo qarshiligi yoki boshqa qarshilik kuchlari tufayli energiyaning tebranishdan chiqib ketishi. Energiya atrofga issiqlik sifatida ketadi, shuning uchun **amplituda vaqt oʻtishi bilan kamayadi**.'],
    ['Amplituda va energiya', 'Energiya ∝ amplituda² boʻlgani uchun **amplitudani yarmiga kamaytirish energiyaning choragini qoldiradi**. Koʻpincha har bir sikl bir xil ulushni yoʻqotadi, shuning uchun amplituda **eksponensial soʻnish** bilan kamayadi. Kuchsiz soʻnish **davrni** deyarli oʻzgartirmaydi.'],
    ['Kuchsiz, kritik, kuchli', '**Kuchsiz** soʻnish: kichrayib boruvchi koʻp tebranishlar. **Kritik** soʻnish: muvozanatga **oshib ketmasdan eng qisqa vaqtda** qaytish. **Kuchli** soʻnish: tebranishsiz, lekin sekin siljib qaytish.'],
    ['Soʻnishdan foydalanish', 'Mashina amortizatorlari va eshik yopgichlar **kritik**ka yaqin soʻnishga intiladi; zilzila hududlaridagi binolar chayqalishni yutish uchun soʻndirgichlardan foydalanadi. Qoʻngʻiroqlar, simlar va kamertonlarga jaranglab turishi uchun **kuchsiz** soʻnish kerak.'],
  ],
  f: [{ n: 'Energiya va amplituda', v: ['tebranishning oldingi va keyingi energiyasi', 'oldingi va keyingi amplituda'], note: 'E ∝ A² dan kelib chiqadi. Soʻnish qancha energiyani olib ketganini topish uchun foydali.' }],
  cap: 'Uzunlik va qoʻyib yuborish burchagini oʻzgartiring. Haqiqiy mayatnikda havo qarshiligi va ishqalanish energiyani olib ketgani uchun har bir tebranish oldingisidan biroz kichikroq boʻlardi.',
  w: { t: 'Soʻnayotgan argʻimchoq', s: ['Argʻimchoq amplitudasi 1.0 m dan 0.80 m gacha kamayadi', 'Qolgan energiya ulushi: 0.80² = 0.64', 'Yoʻqolgan energiya: 36%, havoga va zanjirlarga issiqlik sifatida uzatilgan', 'Davr deyarli oʻzgarmaydi, chunki soʻnish kuchsiz'] },
  obj: ['Soʻnishni energiyaning tebranishdan chiqib ketishi sifatida tushuntirish', 'Amplituda kamayganda yoʻqolgan energiyani topish uchun E ∝ A² dan foydalanish', 'Kuchsiz, kritik va kuchli soʻnishni va ularning qoʻllanilishini solishtirish'],
  rw: 'Taypey 101 osmonoʻpar binosi tepasiga yaqin joyda sozlangan soʻndirgich sifatida 660 tonnalik poʻlat shar osilgan, u tayfun va zilzilalarda minora chayqalishi energiyasini yutadi.',
  r: ['Soʻnish energiyani tebranishdan olib chiqadi.', 'Energiya ∝ amplituda²: yarim amplituda — chorak energiya.', 'Kuchsiz: koʻp sikl; kritik: oshib ketmasdan eng tez; kuchli: sekin siljish.', 'Soʻnishni ishga moslab tanlang.'],
  hk: 'Argʻimchoqni bir marta itaring va keting. Har bir tebranish oldingisidan biroz kichikroq boʻlib, oxiri toʻxtaydi. Energiya qayerga ketadi — va mashina osmalari bundan qanday foydalanadi?',
  tz: 'Keyingi safar: vaqtida itarib tursangiz nima boʻladi.',
  q: dampQs.uz,
};

// ─────────────────────────────── Resonance ───────────────────────────────

const resQs = bank('w-resonance', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is resonance?', o: ['A large increase in amplitude when a system is driven at its natural frequency', 'The sound made by any vibrating object', 'The loss of energy in an oscillation', 'A change in the period of a pendulum'], e: 'When the driving frequency matches the natural frequency, each push adds energy in step with the motion, and the amplitude builds up.', h: 'Pushing a swing at just the right moments.' },
    uz: { p: 'Rezonans nima?', o: ['Tizim oʻzining xususiy chastotasida majburlanganda amplitudaning keskin ortishi', 'Har qanday tebranayotgan jism chiqaradigan tovush', 'Tebranishdagi energiya yoʻqotilishi', 'Mayatnik davrining oʻzgarishi'], e: 'Majburlovchi chastota xususiy chastotaga mos kelganda har bir turtki harakat bilan hamohang energiya qoʻshadi va amplituda ortib boradi.', h: 'Argʻimchoqni aynan kerakli paytlarda itarish.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the natural frequency of an oscillator?', o: ['The frequency at which it oscillates when displaced and left alone', 'The frequency of the force pushing it', 'Always 1 Hz', 'The frequency of mains electricity'], e: 'Every oscillator has its own natural frequency, set by things like its mass and stiffness, or its length for a pendulum.', h: 'Leave it alone and see how fast it swings.' },
    uz: { p: 'Ossillyatorning xususiy chastotasi nima?', o: ['U siljitilib, oʻz holiga qoʻyilganda tebranadigan chastota', 'Uni itarayotgan kuchning chastotasi', 'Doim 1 Hz', 'Elektr tarmogʻining chastotasi'], e: 'Har bir ossillyatorning oʻz xususiy chastotasi bor, u massa va bikrlik yoki mayatnik uchun uzunlik kabi narsalar bilan belgilanadi.', h: 'Uni oʻz holiga qoʻying va qanchalik tez tebranishini koʻring.' },
  },
  // 3
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In forced oscillations, the system vibrates at the frequency of the driving force, not its own natural frequency.', e: 'True. Once settled, a driven system follows the driver’s frequency. Its amplitude is largest when that frequency equals its natural frequency.', h: 'Who sets the rhythm in forced oscillation?' },
    uz: { p: 'Majburiy tebranishlarda tizim oʻzining xususiy chastotasida emas, majburlovchi kuch chastotasida tebranadi.', e: 'Toʻgʻri. Barqarorlashgach, majburlangan tizim majburlovchining chastotasiga ergashadi. Uning amplitudasi bu chastota xususiy chastotaga teng boʻlganda eng katta.', h: 'Majburiy tebranishda maromni kim belgilaydi?' },
  },
  // 4
  {
    t: 'num', a: 0.4, u: 'Hz', d: 1,
    en: { p: 'A swing has a natural period of 2.5 s. How often should you push it to make the swings build up (in pushes per second)?', s: ['Push once per natural swing', 'f = 1 / T = 1 / 2.5', 'f = 0.4 Hz'], e: 'Pushing at the swing’s natural frequency adds energy in step every time: resonance.', h: 'f = 1 / T.' },
    uz: { p: 'Argʻimchoqning xususiy davri 2.5 s. Tebranishlar kuchayishi uchun uni qanchalik tez-tez itarish kerak (soniyasiga itarishlar)?', s: ['Har bir xususiy tebranishga bir marta itaring', 'f = 1 / T = 1 / 2.5', 'f = 0.4 Hz'], e: 'Argʻimchoqni uning xususiy chastotasida itarish har safar hamohang energiya qoʻshadi: rezonans.', h: 'f = 1 / T.' },
  },
  // 5
  {
    t: 'num', a: 3.18, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'A 0.10 kg mass hangs on a spring with k = 40 N/m. What is its natural frequency?', s: ['f₀ = (1 / 2π) √(k / m)', '= (1 / 6.283) × √(40 / 0.10) = 20 / 6.283', 'f₀ ≈ 3.18 Hz'], e: 'Driving the system at about 3.2 Hz would make it resonate.', h: 'f₀ = 1 / T with T = 2π√(m/k).' },
    uz: { p: '0.10 kg massa k = 40 N/m prujinaga osilgan. Uning xususiy chastotasi qancha?', s: ['f₀ = (1 / 2π) √(k / m)', '= (1 / 6.283) × √(40 / 0.10) = 20 / 6.283', 'f₀ ≈ 3.18 Hz'], e: 'Tizimni taxminan 3.2 Hz da majburlash uni rezonansga keltiradi.', h: 'T = 2π√(m/k) bilan f₀ = 1 / T.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On a graph of amplitude against driving frequency, what shape appears for a lightly damped system?', o: ['A sharp peak at the natural frequency', 'A straight horizontal line', 'A line that rises steadily for ever', 'A dip to zero at the natural frequency'], e: 'The amplitude is small far from the natural frequency and rises to a sharp peak at it: the resonance curve.', h: 'Where is the amplitude biggest?' },
    uz: { p: 'Kuchsiz soʻnuvchi tizim uchun amplitudaning majburlovchi chastotaga bogʻliqlik grafigida qanday shakl paydo boʻladi?', o: ['Xususiy chastotada keskin choʻqqi', 'Toʻgʻri gorizontal chiziq', 'Abadiy bir tekis koʻtariladigan chiziq', 'Xususiy chastotada nolgacha botiq'], e: 'Xususiy chastotadan uzoqda amplituda kichik va unda keskin choʻqqigacha koʻtariladi: rezonans egri chizigʻi.', h: 'Amplituda qayerda eng katta?' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does increasing the damping change the resonance curve?', o: ['The peak becomes lower and broader', 'The peak becomes taller and sharper', 'The peak moves to a much higher frequency', 'Nothing changes'], e: 'Damping removes energy, limiting the maximum amplitude and spreading the response over a wider range of frequencies.', h: 'More energy lost each cycle.' },
    uz: { p: 'Soʻnishni oshirish rezonans egri chizigʻini qanday oʻzgartiradi?', o: ['Choʻqqi pastroq va kengroq boʻladi', 'Choʻqqi balandroq va keskinroq boʻladi', 'Choʻqqi ancha yuqori chastotaga siljiydi', 'Hech narsa oʻzgarmaydi'], e: 'Soʻnish energiyani olib ketadi, eng katta amplitudani cheklaydi va javobni kengroq chastotalar oraligʻiga yoyadi.', h: 'Har siklda koʻproq energiya yoʻqoladi.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each example with whether resonance is useful or a problem there.', pairs: [['Tuning a radio to a station', 'useful'], ['A bridge swaying with marching soldiers', 'a problem'], ['A microwave oven heating food', 'useful (again)'], ['A washing machine shaking at one spin speed', 'a problem (again)']], e: 'Resonance is exploited when we want a big response at one frequency, and avoided where large vibrations could cause damage.', h: 'Is a big vibration wanted?' },
    uz: { p: 'Har bir misolni u yerda rezonans foydalimi yoki muammomi ekani bilan moslang.', pairs: [['Radioni stansiyaga sozlash', 'foydali'], ['Qadam tashlab ketayotgan askarlar bilan chayqalayotgan koʻprik', 'muammo'], ['Ovqatni isitayotgan mikrotoʻlqinli pech', 'foydali (yana)'], ['Bitta aylanish tezligida silkinadigan kir yuvish mashinasi', 'muammo (yana)']], e: 'Bitta chastotada katta javob kerak boʻlganda rezonansdan foydalaniladi, katta tebranishlar zarar yetkazishi mumkin boʻlgan joyda esa undan qochiladi.', h: 'Katta tebranish kerakmi?' },
  },
  // 9
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Driving an oscillator at twice its natural frequency produces the largest amplitude.', e: 'False. The largest amplitude occurs when the driving frequency equals the natural frequency; at twice it, the pushes are out of step much of the time.', h: 'Where is the peak?' },
    uz: { p: 'Ossillyatorni xususiy chastotasining ikki baravarida majburlash eng katta amplitudani beradi.', e: 'Notoʻgʻri. Eng katta amplituda majburlovchi chastota xususiy chastotaga teng boʻlganda roʻy beradi; ikki baravarida turtkilar koʻp vaqt hamohang emas.', h: 'Choʻqqi qayerda?' },
  },
  // 10
  {
    t: 'num', a: 1, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'A pendulum 0.25 m long is driven by a small oscillating force. At roughly what frequency will it resonate? (g = 9.8 N/kg)', s: ['T = 2π √(L / g) = 2π √(0.25 / 9.8) = 6.283 × 0.160 = 1.00 s', 'f = 1 / T', 'f ≈ 1 Hz'], e: 'A quarter-metre pendulum swings about once a second, so driving it at 1 Hz builds up big swings.', h: 'Find the natural period first.' },
    uz: { p: 'Uzunligi 0.25 m boʻlgan mayatnik kichik tebranuvchi kuch bilan majburlanadi. U taxminan qanday chastotada rezonansga tushadi? (g = 9.8 N/kg)', s: ['T = 2π √(L / g) = 2π √(0.25 / 9.8) = 6.283 × 0.160 = 1.00 s', 'f = 1 / T', 'f ≈ 1 Hz'], e: 'Chorak metrli mayatnik taxminan soniyada bir marta tebranadi, shuning uchun uni 1 Hz da majburlash katta tebranishlarni kuchaytiradi.', h: 'Avval xususiy davrni toping.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a resonance experiment with a vibration generator in order.', items: ['Attach the mass–spring system to the vibration generator', 'Set a low driving frequency and record the amplitude', 'Increase the frequency in small steps, recording the amplitude each time', 'Take extra readings close to the peak', 'Plot amplitude against frequency and read off the resonant frequency'], e: 'Small steps near the peak locate it precisely.', h: 'Set up, sweep the frequency, refine, plot.' },
    uz: { p: 'Tebranish generatori bilan rezonans tajribasi bosqichlarini tartiblang.', items: ['Massa–prujina tizimini tebranish generatoriga ulash', 'Past majburlovchi chastotani oʻrnatib, amplitudani yozish', 'Chastotani kichik qadamlar bilan oshirib, har safar amplitudani yozish', 'Choʻqqiga yaqin joyda qoʻshimcha oʻlchashlar olish', 'Amplitudani chastotaga qarab chizib, rezonans chastotasini oʻqish'], e: 'Choʻqqi yaqinidagi kichik qadamlar uni aniq topadi.', h: 'Yigʻing, chastotani oʻzgartiring, aniqlang, chizing.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains why a singer can shatter a wine glass. Which line is wrong?', lines: ['The glass has a natural frequency at which it vibrates', 'The singer holds a note at exactly that frequency', 'The note must be extremely loud, because resonance cannot happen with quiet sounds', 'Energy builds up each cycle until the vibration is too large for the glass'], e: 'Resonance builds up energy cycle by cycle, so even a modest sound at the right frequency can produce large vibrations — loudness helps, but matching the frequency is the key.', h: 'What is essential for resonance?' },
    uz: { p: 'Oʻquvchi xonanda qanday qilib vino qadahini sindira olishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Qadahning u tebranadigan xususiy chastotasi bor', 'Xonanda aynan shu chastotadagi notani ushlab turadi', 'Nota juda baland boʻlishi kerak, chunki past tovushlar bilan rezonans boʻlmaydi', 'Energiya har siklda ortib, tebranish qadah uchun juda katta boʻlguncha yigʻiladi'], e: 'Rezonans energiyani sikldan siklga yigʻadi, shuning uchun toʻgʻri chastotadagi oʻrtacha tovush ham katta tebranishlar hosil qila oladi — balandlik yordam beradi, lekin asosiysi chastotani moslash.', h: 'Rezonans uchun nima zarur?' },
  },
  // 13
  {
    t: 'fill', a: 2, u: 'Hz', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A system with a natural period of 0.50 s resonates when driven at ___ Hz.', e: 'f₀ = 1 / T = 1 / 0.50 = 2 Hz.', h: 'f = 1 / T.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Xususiy davri 0.50 s boʻlgan tizim ___ Hz da majburlanganda rezonansga tushadi.', e: 'f₀ = 1 / T = 1 / 0.50 = 2 Hz.', h: 'f = 1 / T.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Soldiers are traditionally ordered to break step when crossing a bridge. Why?', o: ['Marching in step could drive the bridge at its natural frequency and build up dangerous oscillations', 'Marching makes soldiers heavier', 'Bridges cannot carry soldiers', 'It is only a tradition with no physics reason'], e: 'Regular footsteps are a periodic driving force. If their frequency matched the bridge’s natural frequency, resonance could make it sway violently.', h: 'Regular pushes at one frequency.' },
    uz: { p: 'Anʼanaga koʻra askarlarga koʻprikdan oʻtayotganda qadamni buzish buyuriladi. Nima uchun?', o: ['Bir maromda qadam tashlash koʻprikni uning xususiy chastotasida majburlab, xavfli tebranishlarni kuchaytirishi mumkin', 'Qadam tashlash askarlarni ogʻirlashtiradi', 'Koʻpriklar askarlarni koʻtara olmaydi', 'Bu fizik sababsiz shunchaki anʼana'], e: 'Muntazam qadamlar — davriy majburlovchi kuch. Agar ularning chastotasi koʻprikning xususiy chastotasiga mos kelsa, rezonans uni kuchli chayqatishi mumkin.', h: 'Bitta chastotadagi muntazam turtkilar.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A radio receiver selects one station by making its circuit resonate at that station’s frequency.', e: 'True. The tuning circuit has an adjustable natural frequency; the station that matches it produces a large response, while others produce very little.', h: 'Tuning = matching frequencies.' },
    uz: { p: 'Radio qabul qilgich bitta stansiyani oʻz zanjirini oʻsha stansiya chastotasida rezonansga keltirib tanlaydi.', e: 'Toʻgʻri. Sozlash zanjirining xususiy chastotasi sozlanadi; unga mos keladigan stansiya katta javob beradi, boshqalari esa juda oz.', h: 'Sozlash = chastotalarni moslash.' },
  },
  // 16
  {
    t: 'num', a: 2, u: '', d: 3,
    en: { p: 'A mass on a spring resonates at 3.0 Hz. If the mass is replaced by one four times heavier, by what factor does the resonant frequency fall?', s: ['f₀ ∝ 1 / √m', 'Factor = √4', '= 2 (the frequency halves, to 1.5 Hz)'], e: 'A heavier mass oscillates more slowly, so the resonance moves to a lower frequency.', h: 'f₀ = (1 / 2π) √(k / m).' },
    uz: { p: 'Prujinadagi massa 3.0 Hz da rezonansga tushadi. Agar massa toʻrt baravar ogʻirrogʻi bilan almashtirilsa, rezonans chastotasi necha marta kamayadi?', s: ['f₀ ∝ 1 / √m', 'Koʻpaytuvchi = √4', '= 2 (chastota ikki baravar kamayib, 1.5 Hz boʻladi)'], e: 'Ogʻirroq massa sekinroq tebranadi, shuning uchun rezonans pastroq chastotaga siljiydi.', h: 'f₀ = (1 / 2π) √(k / m).' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A washing machine shakes violently at one particular spin speed, then runs smoothly at higher speeds. Why?', o: ['At that speed the drum drives the machine at its natural frequency, causing resonance', 'The motor is faulty only at that speed', 'The clothes become heavier at that speed', 'The water boils at that speed'], e: 'As the spin speeds up, it passes through the machine’s natural frequency; there the vibration builds up, and above it the response drops again.', h: 'Passing through a resonance.' },
    uz: { p: 'Kir yuvish mashinasi bitta muayyan aylanish tezligida kuchli silkinadi, soʻng yuqoriroq tezliklarda silliq ishlaydi. Nima uchun?', o: ['Oʻsha tezlikda baraban mashinani uning xususiy chastotasida majburlab, rezonans keltirib chiqaradi', 'Motor faqat oʻsha tezlikda nosoz', 'Kiyimlar oʻsha tezlikda ogʻirlashadi', 'Suv oʻsha tezlikda qaynaydi'], e: 'Aylanish tezlashar ekan, u mashinaning xususiy chastotasidan oʻtadi; u yerda tebranish kuchayadi, undan yuqorida esa javob yana pasayadi.', h: 'Rezonansdan oʻtish.' },
  },
  // 18
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'At resonance, the driving force supplies energy at the same rate as damping removes it, so the amplitude settles at its maximum value.', e: 'True. The amplitude grows until the energy lost per cycle to damping equals the energy added per cycle; with less damping that happens at a larger amplitude.', h: 'Why does the amplitude stop growing?' },
    uz: { p: 'Rezonansda majburlovchi kuch energiyani soʻnish olib ketayotgan tezlikda beradi, shuning uchun amplituda eng katta qiymatida barqarorlashadi.', e: 'Toʻgʻri. Amplituda har siklda soʻnishga yoʻqoladigan energiya har siklda qoʻshiladigan energiyaga tenglashguncha ortadi; soʻnish kamroq boʻlsa, bu kattaroq amplitudada roʻy beradi.', h: 'Nima uchun amplituda oʻsishdan toʻxtaydi?' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Engineers find that a footbridge has a natural frequency of 1.8 Hz, close to people’s walking pace. What is the best fix?', o: ['Add dampers and/or stiffen the bridge to move its natural frequency away from walking frequencies', 'Ban people from the bridge', 'Make the bridge more flexible', 'Paint the bridge'], e: 'Dampers reduce the resonant amplitude; stiffening raises the natural frequency out of the range that footsteps can drive.', h: 'Reduce the peak or move it.' },
    uz: { p: 'Muhandislar piyodalar koʻprigining xususiy chastotasi 1.8 Hz ekanini aniqlaydi, bu odamlarning yurish tezligiga yaqin. Eng yaxshi tuzatish qaysi?', o: ['Soʻndirgichlar qoʻshish va/yoki koʻprikni qattiqroq qilib, xususiy chastotasini yurish chastotalaridan uzoqlashtirish', 'Odamlarga koʻprikdan oʻtishni taqiqlash', 'Koʻprikni egiluvchanroq qilish', 'Koʻprikni boʻyash'], e: 'Soʻndirgichlar rezonans amplitudasini kamaytiradi; qattiqlashtirish xususiy chastotani qadamlar majburlay oladigan oraliqdan chiqaradi.', h: 'Choʻqqini kamaytiring yoki siljiting.' },
  },
  // 20
  {
    t: 'num', a: 3.2, u: 'Hz', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you drive a mass–spring system (k = 40 N/m, m = 0.10 kg) with a vibration generator and find the amplitude peaks at 3.2 Hz. What natural frequency does theory predict, to 2 significant figures?', s: ['f₀ = (1 / 2π) √(k / m) = (1 / 6.283) × 20', 'f₀ = 3.18 Hz', 'To 2 significant figures: 3.2 Hz'], e: 'Your measured peak matches the prediction, confirming that resonance occurs at the natural frequency.', h: 'f₀ = (1 / 2π) √(k / m).' },
    uz: { p: 'Amaliy: massa–prujina tizimini (k = 40 N/m, m = 0.10 kg) tebranish generatori bilan majburlaysiz va amplituda 3.2 Hz da choʻqqiga chiqishini topasiz. Nazariya qanday xususiy chastotani 2 ta qiymatli raqamgacha bashorat qiladi?', s: ['f₀ = (1 / 2π) √(k / m) = (1 / 6.283) × 20', 'f₀ = 3.18 Hz', '2 ta qiymatli raqamgacha: 3.2 Hz'], e: 'Oʻlchangan choʻqqingiz bashoratga mos keladi, bu rezonans xususiy chastotada roʻy berishini tasdiqlaydi.', h: 'f₀ = (1 / 2π) √(k / m).' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you add a card to the mass so it moves through more air, and repeat the frequency sweep. How does your resonance curve change?', o: ['The peak is lower and wider, at almost the same frequency', 'The peak is higher and narrower', 'The peak moves to twice the frequency', 'There is no peak at all'], e: 'More air resistance means more damping: the maximum amplitude falls and the response spreads out, but the resonant frequency barely moves.', h: 'What does extra damping do to the curve?' },
    uz: { p: 'Amaliy: massaga karton yopishtirasiz, shunda u koʻproq havodan oʻtadi, va chastota boʻyicha oʻlchashni takrorlaysiz. Rezonans egri chizigʻingiz qanday oʻzgaradi?', o: ['Choʻqqi deyarli bir xil chastotada pastroq va kengroq boʻladi', 'Choʻqqi balandroq va torroq boʻladi', 'Choʻqqi ikki baravar chastotaga siljiydi', 'Umuman choʻqqi boʻlmaydi'], e: 'Koʻproq havo qarshiligi koʻproq soʻnishni bildiradi: eng katta amplituda kamayadi va javob yoyiladi, lekin rezonans chastotasi deyarli siljimaydi.', h: 'Qoʻshimcha soʻnish egri chiziqqa nima qiladi?' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why does pushing a child on a swing work best when you push once each swing, just as it starts moving away from you?', o: ['The pushes are in time with the swing’s natural motion, so each one adds energy', 'It makes the child lighter', 'It changes the length of the swing', 'Any timing works equally well'], e: 'Pushing in step with the natural frequency is resonance: energy is added every cycle.', h: 'Timing matters.' },
    uz: { p: 'Nima uchun argʻimchoqdagi bolani har tebranishda bir marta, u sizdan uzoqlasha boshlagan paytda itarish eng yaxshi ishlaydi?', o: ['Turtkilar argʻimchoqning tabiiy harakati bilan hamohang, shuning uchun har biri energiya qoʻshadi', 'Bu bolani yengillashtiradi', 'Bu argʻimchoq uzunligini oʻzgartiradi', 'Istalgan vaqtda itarish bir xil ishlaydi'], e: 'Xususiy chastota bilan hamohang itarish — rezonans: har siklda energiya qoʻshiladi.', h: 'Vaqt muhim.' },
  },
  // 23
  {
    t: 'num', a: 6.36, u: 'Hz', d: 3, tol: 0.02,
    en: { p: 'The 0.10 kg mass on the 40 N/m spring is replaced by a 0.025 kg mass. What is the new natural frequency?', s: ['f₀ = (1 / 2π) √(40 / 0.025)', '= (1 / 6.283) × √1600 = 40 / 6.283', 'f₀ ≈ 6.36 Hz'], e: 'A quarter of the mass doubles the natural frequency.', h: 'f₀ = (1 / 2π) √(k / m).' },
    uz: { p: '40 N/m prujinadagi 0.10 kg massa 0.025 kg massa bilan almashtiriladi. Yangi xususiy chastota qancha?', s: ['f₀ = (1 / 2π) √(40 / 0.025)', '= (1 / 6.283) × √1600 = 40 / 6.283', 'f₀ ≈ 6.36 Hz'], e: 'Massaning choragi xususiy chastotani ikki baravar oshiradi.', h: 'f₀ = (1 / 2π) √(k / m).' },
  },
  // 24
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Resonance is always harmful and engineers always try to avoid it.', e: 'False. Musical instruments, radio tuning, microwave ovens and MRI scanners all use resonance on purpose.', h: 'Think of a guitar body or a radio.' },
    uz: { p: 'Rezonans doim zararli va muhandislar doim undan qochishga harakat qiladi.', e: 'Notoʻgʻri. Cholgʻu asboblari, radio sozlash, mikrotoʻlqinli pechlar va MRT skanerlari rezonansdan ataylab foydalanadi.', h: 'Gitara korpusi yoki radioni oʻylang.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A system is driven at a frequency far below its natural frequency. How does it respond?', o: ['It follows the driver with a small amplitude, roughly in step', 'It resonates with a huge amplitude', 'It stops completely', 'It oscillates at its natural frequency forever'], e: 'Far from resonance, the driver and the system are poorly matched, so only a small, steady oscillation results.', h: 'Far from the peak.' },
    uz: { p: 'Tizim oʻzining xususiy chastotasidan ancha past chastotada majburlanadi. U qanday javob beradi?', o: ['U majburlovchiga kichik amplituda bilan, taxminan hamohang ergashadi', 'U ulkan amplituda bilan rezonansga tushadi', 'U butunlay toʻxtaydi', 'U abadiy xususiy chastotasida tebranadi'], e: 'Rezonansdan uzoqda majburlovchi va tizim yomon mos keladi, shuning uchun faqat kichik, barqaror tebranish hosil boʻladi.', h: 'Choʻqqidan uzoqda.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Opera singers, bridges and wine glasses aside, which everyday object depends on the resonance of an air column to make its sound?', o: ['A bottle you blow across the top of', 'A light bulb', 'A brick', 'A pencil'], e: 'Blowing across the bottle drives the air inside at its natural frequency, producing a loud note — the same physics as a flute or organ pipe.', h: 'Air vibrating inside something.' },
    uz: { p: 'Opera xonandalari, koʻpriklar va vino qadahlaridan tashqari, qaysi kundalik buyum tovush chiqarish uchun havo ustuni rezonansiga tayanadi?', o: ['Ogʻziga puflanadigan shisha', 'Lampochka', 'Gʻisht', 'Qalam'], e: 'Shisha ogʻziga puflash ichidagi havoni uning xususiy chastotasida majburlaydi va baland nota hosil qiladi — fleyta yoki organ trubasi bilan bir xil fizika.', h: 'Biror narsa ichida tebranayotgan havo.' },
  },
]);

export const wResonance: Lesson = {
  id: 'w-resonance',
  title: 'Resonance and Forced Oscillations',
  tagline: 'Push in time, and small pushes build huge swings',
  level: 2,
  hook: 'A singer holds one note and a wine glass shatters. A gentle wind sets a huge bridge twisting. How can small forces cause such large vibrations?',
  teaser: 'Next time: reading the graphs of simple harmonic motion.',
  concepts: [
    { heading: 'Natural and driving frequencies', body: 'Left alone, an oscillator vibrates at its **natural frequency** f₀ — for a mass on a spring **f₀ = (1/2π)√(k/m)**. A periodic **driving force** makes it oscillate at the **driving frequency** instead: a **forced oscillation**.' },
    { heading: 'Resonance', body: 'When the driving frequency **equals the natural frequency**, every push arrives in step with the motion and adds energy. The amplitude builds up to a large value: **resonance**. It stops growing when damping removes energy as fast as the driver supplies it.' },
    { heading: 'The resonance curve', body: 'A graph of amplitude against driving frequency has a **peak at f₀**. **More damping** makes the peak **lower and broader**; very light damping gives a tall, sharp peak.' },
    { heading: 'Useful or dangerous', body: 'Resonance is used in **musical instruments, radio tuning, microwave ovens and MRI**. It is avoided in **bridges, buildings and machines**, by adding dampers or shifting the natural frequency away from likely driving frequencies.' },
  ],
  formulas: [
    {
      name: 'Natural frequency of a mass on a spring',
      expr: 'f₀ = (1 / 2π) √(k / m)',
      vars: [
        { sym: 'f₀', meaning: 'natural (resonant) frequency', unit: 'Hz' },
        { sym: 'k', meaning: 'spring constant', unit: 'N/m' },
        { sym: 'm', meaning: 'oscillating mass', unit: 'kg' },
      ],
      note: 'The inverse of T = 2π√(m/k). Driving at this frequency produces resonance.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'oscillate' }, caption: 'Change the mass and stiffness and watch the natural period change. Driving the spring at exactly this rhythm would build up a huge amplitude.' },
  worked: {
    title: 'Finding where a spring will resonate',
    steps: ['m = 0.10 kg, k = 40 N/m', 'f₀ = (1 / 2π) √(40 / 0.10) = 20 / 6.283 ≈ 3.2 Hz', 'Drive it at 3.2 Hz: large amplitude; at 1 Hz or 6 Hz: small amplitude', 'Adding damping would lower and widen the peak at 3.2 Hz'],
  },
  objectives: ['Distinguish natural frequency, driving frequency and forced oscillation', 'Explain resonance and calculate the resonant frequency of a mass–spring system', 'Describe the effect of damping on resonance and examples where resonance is used or avoided'],
  realWorld: 'London’s Millennium Bridge swayed alarmingly on its opening day as walkers fell into step with its natural frequency; it was closed and fitted with 91 dampers.',
  questions: resQs.questions,
  review: ['Forced oscillations follow the driving frequency.', 'Resonance: driving at the natural frequency gives a large amplitude.', 'f₀ = (1/2π)√(k/m) for a mass on a spring.', 'More damping: a lower, broader resonance peak.'],
};

export const wResonanceUz: LessonPack = {
  c: [
    ['Xususiy va majburlovchi chastotalar', 'Oʻz holiga qoʻyilgan ossillyator **xususiy chastotasi** f₀ da tebranadi — prujinadagi massa uchun **f₀ = (1/2π)√(k/m)**. Davriy **majburlovchi kuch** esa uni **majburlovchi chastotada** tebrantiradi: **majburiy tebranish**.'],
    ['Rezonans', 'Majburlovchi chastota **xususiy chastotaga teng** boʻlganda har bir turtki harakat bilan hamohang keladi va energiya qoʻshadi. Amplituda katta qiymatgacha ortadi: **rezonans**. Soʻnish energiyani majburlovchi berayotgan tezlikda olib ketganda u oʻsishdan toʻxtaydi.'],
    ['Rezonans egri chizigʻi', 'Amplitudaning majburlovchi chastotaga bogʻliqlik grafigida **f₀ da choʻqqi** bor. **Koʻproq soʻnish** choʻqqini **pastroq va kengroq** qiladi; juda kuchsiz soʻnish baland, keskin choʻqqi beradi.'],
    ['Foydali yoki xavfli', 'Rezonans **cholgʻu asboblari, radio sozlash, mikrotoʻlqinli pechlar va MRT** da ishlatiladi. **Koʻpriklar, binolar va mashinalarda** esa undan soʻndirgichlar qoʻshib yoki xususiy chastotani ehtimoliy majburlovchi chastotalardan uzoqlashtirib qochiladi.'],
  ],
  f: [{ n: 'Prujinadagi massaning xususiy chastotasi', v: ['xususiy (rezonans) chastota', 'prujina bikrligi', 'tebranayotgan massa'], note: 'T = 2π√(m/k) ning teskarisi. Shu chastotada majburlash rezonans hosil qiladi.' }],
  cap: 'Massa va bikrlikni oʻzgartiring va xususiy davr oʻzgarishini kuzating. Prujinani aynan shu maromda majburlash ulkan amplitudani kuchaytirardi.',
  w: { t: 'Prujina qayerda rezonansga tushishini topish', s: ['m = 0.10 kg, k = 40 N/m', 'f₀ = (1 / 2π) √(40 / 0.10) = 20 / 6.283 ≈ 3.2 Hz', 'Uni 3.2 Hz da majburlang: katta amplituda; 1 Hz yoki 6 Hz da: kichik amplituda', 'Soʻnish qoʻshish 3.2 Hz dagi choʻqqini pasaytirib, kengaytirardi'] },
  obj: ['Xususiy chastota, majburlovchi chastota va majburiy tebranishni farqlash', 'Rezonansni tushuntirish va massa–prujina tizimining rezonans chastotasini hisoblash', 'Soʻnishning rezonansga taʼsirini va rezonansdan foydalaniladigan yoki qochiladigan misollarni tavsiflash'],
  rw: 'Londondagi Ming yillik koʻprigi ochilish kuni piyodalar uning xususiy chastotasiga moslashib qadam tashlagani uchun xavotirli chayqaldi; u yopilib, 91 ta soʻndirgich bilan jihozlandi.',
  r: ['Majburiy tebranishlar majburlovchi chastotaga ergashadi.', 'Rezonans: xususiy chastotada majburlash katta amplituda beradi.', 'Prujinadagi massa uchun f₀ = (1/2π)√(k/m).', 'Koʻproq soʻnish: pastroq, kengroq rezonans choʻqqisi.'],
  hk: 'Xonanda bitta notani choʻzadi va vino qadahi sinib ketadi. Yengil shamol ulkan koʻprikni buraydi. Qanday qilib kichik kuchlar shunchalik katta tebranishlarga sabab boʻla oladi?',
  tz: 'Keyingi safar: garmonik tebranish grafiklarini oʻqish.',
  q: resQs.uz,
};

export const NEW_WAVES_1 = [
  { unitId: 'waves-u3', lesson: wShmEnergy, uz: wShmEnergyUz, title: 'Garmonik tebranishda energiya', tagline: 'Oʻrin almashayotgan kinetik va potensial energiya', prediction: { en: 'A swing stops for an instant at the top of each swing. At that moment, has its energy disappeared?', uz: 'Argʻimchoq har bir tebranish tepasida bir lahzaga toʻxtaydi. Oʻsha paytda uning energiyasi yoʻqolganmi?' } },
  { unitId: 'waves-u3', lesson: wDamping, uz: wDampingUz, title: 'Soʻnish', tagline: 'Nima uchun har qanday haqiqiy tebranish soʻnadi', prediction: { en: 'A swing’s amplitude halves. What fraction of its energy do you think is left: a half, a quarter, or something else?', uz: 'Argʻimchoq amplitudasi yarmiga kamayadi. Sizningcha, uning energiyasining qancha qismi qoladi: yarmi, choragi yoki boshqa narsa?' } },
  { unitId: 'waves-u3', lesson: wResonance, uz: wResonanceUz, title: 'Rezonans va majburiy tebranishlar', tagline: 'Vaqtida itaring — kichik turtkilar ulkan tebranishlarni hosil qiladi', prediction: { en: 'Can a singer really shatter a glass just by singing? What would the note need to have in common with the glass?', uz: 'Xonanda haqiqatan ham faqat kuylab qadahni sindira oladimi? Nota qadah bilan qanday umumiylikka ega boʻlishi kerak?' } },
];
