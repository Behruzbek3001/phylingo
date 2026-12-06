import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 7 (unit “Relativity and Modern Models”): relativistic energy, quarks and leptons, antimatter. */

// ─────────────────────────────── Relativistic Energy ───────────────────────────────

const reQs = bank('a-relativistic-energy', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does E = γmc² describe?', o: ['The total energy of a moving object; at rest γ = 1, giving the rest energy mc²', 'Only the kinetic energy of an object', 'The energy of a beam of light', 'The gravitational potential energy of a mass'], e: 'Total energy = rest energy + kinetic energy. The Lorentz factor γ grows as the speed approaches c.', h: 'Rest energy times γ.' },
    uz: { p: 'E = γmc² nimani tasvirlaydi?', o: ['Harakatlanayotgan jismning toʻliq energiyasini; tinch holatda γ = 1 boʻlib, tinchlikdagi energiya mc² ni beradi', 'Faqat jismning kinetik energiyasini', 'Yorugʻlik dastasining energiyasini', 'Massaning gravitatsion potensial energiyasini'], e: 'Toʻliq energiya = tinchlikdagi energiya + kinetik energiya. Lorens faktori γ tezlik c ga yaqinlashgan sari oʻsadi.', h: 'Tinchlikdagi energiya γ ga koʻpaytirilgan.' },
  },
  // 2
  {
    t: 'num', a: 9.0e16, u: 'J', d: 1, tol: 0.02,
    en: { p: 'What is the rest energy of 1.0 kg of matter? (c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 1.0 × (3.0 × 10⁸)²', '= 9.0 × 10¹⁶ J'], e: 'Roughly what a large power station produces in three years.', h: 'E₀ = mc².' },
    uz: { p: '1.0 kg moddaning tinchlikdagi energiyasi qancha? (c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 1.0 × (3.0 × 10⁸)²', '= 9.0 × 10¹⁶ J'], e: 'Taxminan katta elektr stansiyasi uch yilda ishlab chiqaradigan energiya.', h: 'E₀ = mc².' },
  },
  // 3
  {
    t: 'num', a: 8.2e-14, u: 'J', d: 2, tol: 0.02,
    en: { p: 'What is the rest energy of an electron? (m = 9.11 × 10⁻³¹ kg, c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 9.11 × 10⁻³¹ × (3.0 × 10⁸)²', '≈ 8.20 × 10⁻¹⁴ J'], e: 'Tiny in joules, so particle physicists use MeV instead.', h: 'E₀ = mc².' },
    uz: { p: 'Elektronning tinchlikdagi energiyasi qancha? (m = 9.11 × 10⁻³¹ kg, c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 9.11 × 10⁻³¹ × (3.0 × 10⁸)²', '≈ 8.20 × 10⁻¹⁴ J'], e: 'Joullarda juda kichik, shuning uchun zarralar fiziklari buning oʻrniga MeV dan foydalanadi.', h: 'E₀ = mc².' },
  },
  // 4
  {
    t: 'num', a: 0.512, u: 'MeV', d: 2, tol: 0.02,
    en: { p: 'Convert the electron’s rest energy of 8.20 × 10⁻¹⁴ J into MeV. (1 MeV = 1.6 × 10⁻¹³ J)', s: ['E = 8.20 × 10⁻¹⁴ / 1.6 × 10⁻¹³', '≈ 0.512 MeV'], e: 'The accepted value is 0.511 MeV — a number every particle physicist knows.', h: 'Divide by 1.6 × 10⁻¹³.' },
    uz: { p: 'Elektronning 8.20 × 10⁻¹⁴ J tinchlikdagi energiyasini MeV ga aylantiring. (1 MeV = 1.6 × 10⁻¹³ J)', s: ['E = 8.20 × 10⁻¹⁴ / 1.6 × 10⁻¹³', '≈ 0.512 MeV'], e: 'Qabul qilingan qiymat 0.511 MeV — buni har bir zarralar fizigi biladi.', h: '1.6 × 10⁻¹³ ga boʻling.' },
  },
  // 5
  {
    t: 'num', a: 1.25, u: '', d: 2,
    en: { p: 'Find the Lorentz factor γ for a speed of 0.6c. (γ = 1 / √(1 − v²/c²))', s: ['γ = 1 / √(1 − 0.6²)', '= 1 / √0.64', '= 1.25'], e: 'At 60% of light speed, the total energy is already 25% more than the rest energy.', h: 'Square 0.6 first.' },
    uz: { p: '0.6c tezlik uchun Lorens faktori γ ni toping. (γ = 1 / √(1 − v²/c²))', s: ['γ = 1 / √(1 − 0.6²)', '= 1 / √0.64', '= 1.25'], e: 'Yorugʻlik tezligining 60% ida toʻliq energiya tinchlikdagi energiyadan allaqachon 25% koʻp.', h: 'Avval 0.6 ni kvadratga oshiring.' },
  },
  // 6
  {
    t: 'num', a: 1.667, u: '', d: 2, tol: 0.01,
    en: { p: 'Find γ for a speed of 0.8c.', s: ['γ = 1 / √(1 − 0.8²)', '= 1 / √0.36 = 1 / 0.6', '≈ 1.67'], e: 'From 0.6c to 0.8c, γ rises from 1.25 to about 1.67 — it climbs ever faster near c.', h: '1 − 0.64 = 0.36.' },
    uz: { p: '0.8c tezlik uchun γ ni toping.', s: ['γ = 1 / √(1 − 0.8²)', '= 1 / √0.36 = 1 / 0.6', '≈ 1.67'], e: '0.6c dan 0.8c gacha γ 1.25 dan taxminan 1.67 gacha oʻsadi — c yaqinida u tobora tezroq koʻtariladi.', h: '1 − 0.64 = 0.36.' },
  },
  // 7
  {
    t: 'num', a: 0.341, u: 'MeV', d: 3, tol: 0.02,
    en: { p: 'An electron (rest energy 0.511 MeV) moves at 0.8c, where γ = 1.667. What is its kinetic energy?', s: ['Eₖ = (γ − 1) m c²', '= (1.667 − 1) × 0.511', '≈ 0.341 MeV'], e: 'Kinetic energy is the total energy minus the rest energy.', h: 'Eₖ = (γ − 1)mc².' },
    uz: { p: 'Elektron (tinchlikdagi energiyasi 0.511 MeV) 0.8c tezlikda harakatlanadi, bunda γ = 1.667. Uning kinetik energiyasi qancha?', s: ['Eₖ = (γ − 1) m c²', '= (1.667 − 1) × 0.511', '≈ 0.341 MeV'], e: 'Kinetik energiya — toʻliq energiyadan tinchlikdagi energiya ayirilgani.', h: 'Eₖ = (γ − 1)mc².' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'As an object’s speed approaches c, γ grows without limit, so reaching c would need infinite energy.', e: 'True. This is why nothing with mass can be accelerated to the speed of light.', h: 'What happens to γ near c?' },
    uz: { p: 'Jism tezligi c ga yaqinlashgan sari γ chegarasiz oʻsadi, shuning uchun c ga yetish uchun cheksiz energiya kerak boʻlardi.', e: 'Toʻgʻri. Shuning uchun massaga ega hech narsani yorugʻlik tezligigacha tezlatib boʻlmaydi.', h: 'c yaqinida γ bilan nima boʻladi?' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why can no spacecraft ever reach the speed of light?', o: ['Its energy would have to become infinite', 'It would melt from the speed', 'Air resistance in space is too great', 'Gravity from the Sun pulls it back'], e: 'Each extra joule increases γ, but the speed only creeps closer to c, never reaching it.', h: 'Think about E = γmc².' },
    uz: { p: 'Nima uchun hech bir kosmik kema hech qachon yorugʻlik tezligiga yeta olmaydi?', o: ['Uning energiyasi cheksiz boʻlishi kerak boʻlardi', 'U tezlikdan erib ketardi', 'Koinotda havo qarshiligi juda katta', 'Quyosh gravitatsiyasi uni orqaga tortadi'], e: 'Har bir qoʻshimcha joul γ ni oshiradi, lekin tezlik faqat c ga sekin yaqinlashadi va hech qachon unga yetmaydi.', h: 'E = γmc² haqida oʻylang.' },
  },
  // 10
  {
    t: 'num', a: 0.32, u: '', d: 3,
    en: { p: 'Using the everyday formula ½mv² at v = 0.8c, what fraction of mc² would the kinetic energy be?', s: ['½ m v² = ½ m (0.8c)²', '= 0.5 × 0.64 m c²', '= 0.32 m c²'], e: 'The true value at 0.8c is (γ − 1)mc² ≈ 0.667mc², about twice as much.', h: 'Square 0.8, then halve.' },
    uz: { p: 'Odatiy ½mv² formulasidan foydalanib, v = 0.8c da kinetik energiya mc² ning qancha ulushi boʻlardi?', s: ['½ m v² = ½ m (0.8c)²', '= 0.5 × 0.64 m c²', '= 0.32 m c²'], e: '0.8c dagi haqiqiy qiymat (γ − 1)mc² ≈ 0.667mc², taxminan ikki baravar koʻp.', h: '0.8 ni kvadratga oshiring, soʻng yarmini oling.' },
  },
  // 11
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'At 0.8c, the true kinetic energy is about twice what ½mv² predicts.', e: 'True: 0.667mc² against 0.32mc². At high speeds Newton’s formula badly underestimates the energy needed.', h: 'Compare 0.667 with 0.32.' },
    uz: { p: '0.8c da haqiqiy kinetik energiya ½mv² bashorat qilganidan taxminan ikki baravar koʻp.', e: 'Toʻgʻri: 0.667mc² ga qarshi 0.32mc². Katta tezliklarda Nyuton formulasi kerakli energiyani juda kam baholaydi.', h: '0.667 ni 0.32 bilan solishtiring.' },
  },
  // 12
  {
    t: 'num', a: 1.5e-10, u: 'J', d: 2, tol: 0.02,
    en: { p: 'What is the rest energy of a proton? (m = 1.67 × 10⁻²⁷ kg, c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 1.67 × 10⁻²⁷ × (3.0 × 10⁸)²', '≈ 1.50 × 10⁻¹⁰ J'], e: 'This is about 938 MeV — nearly 2000 times the electron’s rest energy.', h: 'E₀ = mc².' },
    uz: { p: 'Protonning tinchlikdagi energiyasi qancha? (m = 1.67 × 10⁻²⁷ kg, c = 3.0 × 10⁸ m/s)', s: ['E₀ = m c²', '= 1.67 × 10⁻²⁷ × (3.0 × 10⁸)²', '≈ 1.50 × 10⁻¹⁰ J'], e: 'Bu taxminan 938 MeV — elektronning tinchlikdagi energiyasidan qariyb 2000 baravar koʻp.', h: 'E₀ = mc².' },
  },
  // 13
  {
    t: 'num', a: 6930, u: '', d: 3, tol: 0.02,
    en: { p: 'Protons in the Large Hadron Collider reach a total energy of 6.5 TeV (6.5 × 10⁶ MeV). Their rest energy is 938 MeV. What is γ?', s: ['γ = E / (m c²)', '= 6.5 × 10⁶ / 938', '≈ 6930'], e: 'Their speed is 0.99999999c — yet the energy keeps rising enormously.', h: 'Total energy divided by rest energy.' },
    uz: { p: 'Katta adron kollayderidagi protonlar 6.5 TeV (6.5 × 10⁶ MeV) toʻliq energiyaga yetadi. Ularning tinchlikdagi energiyasi 938 MeV. γ qancha?', s: ['γ = E / (m c²)', '= 6.5 × 10⁶ / 938', '≈ 6930'], e: 'Ularning tezligi 0.99999999c — lekin energiya ulkan darajada oʻsishda davom etadi.', h: 'Toʻliq energiyani tinchlikdagi energiyaga boʻling.' },
  },
  // 14
  {
    t: 'num', a: 2.96, u: '', d: 3, tol: 0.02,
    en: { p: 'An electron is accelerated from rest through 1.0 MV, gaining 1.0 MeV. What is its γ? (rest energy 0.511 MeV)', s: ['Eₖ = 1.0 MeV', 'γ = 1 + Eₖ / (m c²) = 1 + 1.0 / 0.511', '≈ 2.96'], e: 'A modest voltage makes an electron strongly relativistic because its rest energy is so small.', h: 'γ = 1 + Eₖ / mc².' },
    uz: { p: 'Elektron tinch holatdan 1.0 MV orqali tezlatilib, 1.0 MeV oladi. Uning γ si qancha? (tinchlikdagi energiya 0.511 MeV)', s: ['Eₖ = 1.0 MeV', 'γ = 1 + Eₖ / (m c²) = 1 + 1.0 / 0.511', '≈ 2.96'], e: 'Elektronning tinchlikdagi energiyasi juda kichik boʻlgani uchun oʻrtacha kuchlanish ham uni kuchli relyativistik qiladi.', h: 'γ = 1 + Eₖ / mc².' },
  },
  // 15
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with its meaning.', pairs: [['Rest energy', 'the energy a mass has when still, mc²'], ['Total energy', 'rest energy multiplied by γ'], ['Kinetic energy', 'total energy minus rest energy'], ['Lorentz factor γ', 'grows from 1 towards infinity as v approaches c']], e: 'These three energies and γ are all you need for relativistic energy problems.', h: 'Still, total, extra, factor.' },
    uz: { p: 'Har bir kattalikni uning maʼnosi bilan moslang.', pairs: [['Tinchlikdagi energiya', 'massaning tinch holatdagi energiyasi, mc²'], ['Toʻliq energiya', 'γ ga koʻpaytirilgan tinchlikdagi energiya'], ['Kinetik energiya', 'toʻliq energiyadan tinchlikdagi energiya ayirilgani'], ['Lorens faktori γ', 'v c ga yaqinlashgan sari 1 dan cheksizlikka oʻsadi']], e: 'Relyativistik energiya masalalari uchun shu uchta energiya va γ yetarli.', h: 'Tinch, toʻliq, qoʻshimcha, faktor.' },
  },
  // 16
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains relativistic energy. Which line is wrong?', lines: ['At low speeds γ is almost exactly 1', 'Then (γ − 1)mc² is very close to ½mv²', 'At high speeds γ grows without limit', 'So a large enough force can push an object past c'], e: 'No finite force or energy can push a mass to c, let alone past it: the energy needed grows without limit.', h: 'What would it cost to reach c?' },
    uz: { p: 'Oʻquvchi relyativistik energiyani tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Kichik tezliklarda γ deyarli aynan 1 ga teng', 'Unda (γ − 1)mc² ½mv² ga juda yaqin', 'Katta tezliklarda γ chegarasiz oʻsadi', 'Demak yetarlicha katta kuch jismni c dan oshirib yubora oladi'], e: 'Hech qanday chekli kuch yoki energiya massani c gacha ham, undan oshirib ham itara olmaydi: kerakli energiya chegarasiz oʻsadi.', h: 'c ga yetish qanchaga tushardi?' },
  },
  // 17
  {
    t: 'num', a: 4.2e9, u: 'kg/s', d: 2, tol: 0.02,
    en: { p: 'The Sun radiates 3.8 × 10²⁶ W. How much mass does it lose each second? (c = 3.0 × 10⁸ m/s)', s: ['Δm = P / c²', '= 3.8 × 10²⁶ / 9.0 × 10¹⁶', '≈ 4.2 × 10⁹ kg/s'], e: 'Over four million tonnes every second — yet the Sun is so massive it will shine for billions of years more.', h: 'Δm = E / c² each second.' },
    uz: { p: 'Quyosh 3.8 × 10²⁶ W nurlantiradi. U har soniyada qancha massa yoʻqotadi? (c = 3.0 × 10⁸ m/s)', s: ['Δm = P / c²', '= 3.8 × 10²⁶ / 9.0 × 10¹⁶', '≈ 4.2 × 10⁹ kg/s'], e: 'Har soniyada toʻrt million tonnadan ortiq — lekin Quyosh shunchalik massivki, u yana milliardlab yillar nur sochadi.', h: 'Har soniyada Δm = E / c².' },
  },
  // 18
  {
    t: 'fill', a: 1, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'For an object at rest, the Lorentz factor γ = ___.', e: 'With v = 0, γ = 1 / √1 = 1, so E = mc²: the total energy is just the rest energy.', h: 'Put v = 0 into γ.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Tinch turgan jism uchun Lorens faktori γ = ___.', e: 'v = 0 da γ = 1 / √1 = 1, demak E = mc²: toʻliq energiya shunchaki tinchlikdagi energiya.', h: 'γ ga v = 0 ni qoʻying.' },
  },
  // 19
  {
    t: 'num', a: 7.09, u: '', d: 3, tol: 0.02,
    en: { p: 'Find γ for a speed of 0.99c.', s: ['γ = 1 / √(1 − 0.99²)', '= 1 / √0.0199', '≈ 7.09'], e: 'Going from 0.8c to 0.99c raises γ more than four times.', h: '0.99² = 0.9801.' },
    uz: { p: '0.99c tezlik uchun γ ni toping.', s: ['γ = 1 / √(1 − 0.99²)', '= 1 / √0.0199', '≈ 7.09'], e: '0.8c dan 0.99c ga oʻtish γ ni toʻrt baravardan koʻproq oshiradi.', h: '0.99² = 0.9801.' },
  },
  // 20
  {
    t: 'num', a: 1.0098, u: '', d: 3, practical: true, tol: 0.002,
    en: { p: 'Practical: the electron gun in a school cathode-ray tube accelerates electrons through 5.0 kV, giving each 5.0 keV. Find γ. (rest energy 511 keV)', s: ['γ = 1 + Eₖ / (m c²)', '= 1 + 5.0 / 511', '≈ 1.0098'], e: 'Less than 1% above 1, so in the classroom the electrons are only very slightly relativistic.', h: 'Keep everything in keV.' },
    uz: { p: 'Amaliy: maktabdagi elektron-nur naychasining elektron toʻpi elektronlarni 5.0 kV orqali tezlatib, har biriga 5.0 keV beradi. γ ni toping. (tinchlikdagi energiya 511 keV)', s: ['γ = 1 + Eₖ / (m c²)', '= 1 + 5.0 / 511', '≈ 1.0098'], e: '1 dan 1% kamroq ortiq, demak sinfxonada elektronlar juda oz darajada relyativistik.', h: 'Hammasini keV da qoldiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why does the simple formula ½mv² = eV still give a good electron speed for that 5.0 kV gun?', o: ['γ is within 1% of 1, so relativistic corrections are tiny', 'Electrons have no mass', 'The voltage is too high for relativity to matter', 'Relativity only applies to light'], e: 'Relativity always applies, but at low γ its predictions match Newton’s to within the accuracy of the experiment.', h: 'How far is γ from 1?' },
    uz: { p: 'Amaliy: nima uchun oddiy ½mv² = eV formulasi 5.0 kV toʻp uchun elektron tezligini baribir yaxshi beradi?', o: ['γ 1 dan 1% ichida farq qiladi, shuning uchun relyativistik tuzatishlar juda kichik', 'Elektronlarning massasi yoʻq', 'Kuchlanish nisbiylik ahamiyatli boʻlishi uchun juda yuqori', 'Nisbiylik faqat yorugʻlikka tegishli'], e: 'Nisbiylik doimo amal qiladi, lekin γ kichik boʻlganda uning bashoratlari tajriba aniqligi doirasida Nyutonnikiga mos keladi.', h: 'γ 1 dan qanchalik uzoq?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'E = mc² tells us that mass is a very concentrated form of energy.', e: 'True. A tiny mass corresponds to a huge energy because c² is so large.', h: 'c² is enormous.' },
    uz: { p: 'E = mc² massa energiyaning juda zichlashgan shakli ekanini aytadi.', e: 'Toʻgʻri. c² juda katta boʻlgani uchun kichik massa ulkan energiyaga mos keladi.', h: 'c² juda katta.' },
  },
  // 23
  {
    t: 'num', a: 2.25e16, u: 'J', d: 3, tol: 0.02,
    en: { p: 'How much kinetic energy would a 1.0 kg probe need to travel at 0.6c (γ = 1.25)?', s: ['Eₖ = (γ − 1) m c²', '= 0.25 × 1.0 × 9.0 × 10¹⁶', '= 2.25 × 10¹⁶ J'], e: 'About a quarter of a kilogram’s rest energy — far beyond any rocket today.', h: 'Use (γ − 1)mc².' },
    uz: { p: '1.0 kg zond 0.6c (γ = 1.25) tezlikda harakatlanishi uchun qancha kinetik energiya kerak boʻlardi?', s: ['Eₖ = (γ − 1) m c²', '= 0.25 × 1.0 × 9.0 × 10¹⁶', '= 2.25 × 10¹⁶ J'], e: 'Bir kilogramm tinchlikdagi energiyasining taxminan chorak qismi — bugungi har qanday raketa imkoniyatidan ancha yuqori.', h: '(γ − 1)mc² dan foydalaning.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a particle accelerator, protons already move at 0.999c. What does extra energy mostly do?', o: ['It raises γ and the momentum, while the speed hardly changes', 'It pushes the speed past c', 'It is lost as sound', 'It lowers the rest mass of the protons'], e: 'Near c, energy and momentum keep climbing; the speed approaches c ever more slowly.', h: 'The speed cannot change much.' },
    uz: { p: 'Zarralar tezlatgichida protonlar allaqachon 0.999c da harakatlanadi. Qoʻshimcha energiya asosan nima qiladi?', o: ['U γ va impulsni oshiradi, tezlik esa deyarli oʻzgarmaydi', 'U tezlikni c dan oshirib yuboradi', 'U tovush sifatida yoʻqoladi', 'U protonlarning tinchlikdagi massasini kamaytiradi'], e: 'c yaqinida energiya va impuls oʻsishda davom etadi; tezlik esa c ga tobora sekinroq yaqinlashadi.', h: 'Tezlik koʻp oʻzgara olmaydi.' },
  },
  // 25
  {
    t: 'num', a: 2.6e8, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'At what speed is γ = 2? (v = c √(1 − 1/γ²), c = 3.0 × 10⁸ m/s)', s: ['v = c √(1 − 1/γ²)', '= 3.0 × 10⁸ × √0.75', '≈ 2.6 × 10⁸ m/s'], e: 'At about 87% of the speed of light, the total energy is twice the rest energy.', h: '1 − 1/4 = 0.75.' },
    uz: { p: 'Qanday tezlikda γ = 2 boʻladi? (v = c √(1 − 1/γ²), c = 3.0 × 10⁸ m/s)', s: ['v = c √(1 − 1/γ²)', '= 3.0 × 10⁸ × √0.75', '≈ 2.6 × 10⁸ m/s'], e: 'Yorugʻlik tezligining taxminan 87% ida toʻliq energiya tinchlikdagi energiyadan ikki baravar koʻp.', h: '1 − 1/4 = 0.75.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which observation supports E = γmc² rather than Newton’s ½mv²?', o: ['Electrons in accelerators need far more energy to approach c than ½mv² predicts', 'Apples fall at 9.8 m/s²', 'Pendulums swing with a fixed period', 'Cars use more fuel at higher speeds'], e: 'Accelerator experiments match relativity to high precision; Newton’s formula would let electrons exceed c.', h: 'Very fast particles.' },
    uz: { p: 'Qaysi kuzatish Nyutonning ½mv² formulasini emas, E = γmc² ni tasdiqlaydi?', o: ['Tezlatgichlardagi elektronlar c ga yaqinlashish uchun ½mv² bashorat qilganidan ancha koʻp energiya talab qiladi', 'Olmalar 9.8 m/s² bilan tushadi', 'Mayatniklar oʻzgarmas davr bilan tebranadi', 'Avtomobillar katta tezlikda koʻproq yoqilgʻi sarflaydi'], e: 'Tezlatgich tajribalari nisbiylikka yuqori aniqlikda mos keladi; Nyuton formulasi esa elektronlarga c dan oshishga imkon berardi.', h: 'Juda tez zarralar.' },
  },
]);

export const aRelativisticEnergy: Lesson = {
  id: 'a-relativistic-energy',
  title: 'Relativistic Energy',
  tagline: 'Why nothing with mass reaches the speed of light',
  level: 3,
  hook: 'Push an electron through a million volts and it reaches 94% of light speed. Push it through ten million volts — ten times the energy — and it only creeps up to 99.9%. Where does all that energy go?',
  teaser: 'Next time: what protons and neutrons are made of.',
  concepts: [
    { heading: 'Rest energy', body: 'Even a mass at rest has energy: **E₀ = mc²**. Because c² is huge, a tiny mass holds a vast energy. An electron’s rest energy is **0.511 MeV**; a proton’s is **938 MeV**.' },
    { heading: 'Total and kinetic energy', body: 'A moving object has total energy **E = γmc²**, where **γ = 1 / √(1 − v²/c²)**. Its kinetic energy is the extra: **Eₖ = (γ − 1)mc²**. At low speeds this is almost exactly ½mv².' },
    { heading: 'The light-speed limit', body: 'As v approaches c, **γ grows without limit**, so the energy needed to go faster grows without limit too. No object with mass can reach c; extra energy mostly raises γ while the speed barely changes.' },
    { heading: 'Evidence', body: '**Particle accelerators** confirm these formulas daily: electrons and protons need far more energy than ½mv² predicts. The Sun turns over **4 million tonnes** of mass into energy every second.' },
  ],
  formulas: [
    {
      name: 'Relativistic total energy',
      expr: 'E = γ m c²',
      vars: [
        { sym: 'E', meaning: 'total energy', unit: 'J' },
        { sym: 'γ', meaning: 'Lorentz factor, 1 / √(1 − v²/c²)', unit: '—' },
        { sym: 'm', meaning: 'rest mass', unit: 'kg' },
        { sym: 'c', meaning: 'speed of light', unit: 'm/s' },
      ],
      note: 'Rest energy E₀ = mc²; kinetic energy Eₖ = (γ − 1)mc². 1 MeV = 1.6 × 10⁻¹³ J.',
    },
  ],
  visual: { kind: 'time-dilation', caption: 'Push the speed towards c and watch γ climb. The same γ that slows moving clocks also multiplies the energy: E = γmc².' },
  worked: {
    title: 'An electron at 0.8c',
    steps: ['γ = 1 / √(1 − 0.8²) = 1 / 0.6 ≈ 1.667', 'Total energy E = γmc² = 1.667 × 0.511 ≈ 0.852 MeV', 'Kinetic energy Eₖ = (γ − 1)mc² = 0.667 × 0.511', 'Eₖ ≈ 0.341 MeV, about twice what ½mv² predicts'],
  },
  objectives: ['Use E₀ = mc² and E = γmc² to find rest and total energy', 'Calculate kinetic energy as (γ − 1)mc² and compare it with ½mv²', 'Explain why no massive object can reach the speed of light'],
  realWorld: 'The Large Hadron Collider gives each proton about 7000 times its rest energy, yet the protons travel only 3 m/s slower than light.',
  questions: reQs.questions,
  review: ['Rest energy E₀ = mc²; total energy E = γmc².', 'Eₖ = (γ − 1)mc²; close to ½mv² at low speed.', 'γ → ∞ as v → c: no mass can reach c.', 'Accelerators and the Sun confirm mass–energy equivalence.'],
};

export const aRelativisticEnergyUz: LessonPack = {
  c: [
    ['Tinchlikdagi energiya', 'Tinch turgan massa ham energiyaga ega: **E₀ = mc²**. c² juda katta boʻlgani uchun kichik massa ulkan energiya saqlaydi. Elektronning tinchlikdagi energiyasi **0.511 MeV**; protonniki esa **938 MeV**.'],
    ['Toʻliq va kinetik energiya', 'Harakatlanayotgan jism **E = γmc²** toʻliq energiyaga ega, bu yerda **γ = 1 / √(1 − v²/c²)**. Uning kinetik energiyasi — ortiqcha qismi: **Eₖ = (γ − 1)mc²**. Kichik tezliklarda u deyarli aynan ½mv² ga teng.'],
    ['Yorugʻlik tezligi chegarasi', 'v c ga yaqinlashgan sari **γ chegarasiz oʻsadi**, shuning uchun tezroq harakatlanish uchun kerakli energiya ham chegarasiz oʻsadi. Massaga ega hech bir jism c ga yeta olmaydi; qoʻshimcha energiya asosan γ ni oshiradi, tezlik esa deyarli oʻzgarmaydi.'],
    ['Dalillar', '**Zarralar tezlatgichlari** bu formulalarni har kuni tasdiqlaydi: elektronlar va protonlarga ½mv² bashorat qilganidan ancha koʻp energiya kerak. Quyosh har soniyada **4 million tonna** massani energiyaga aylantiradi.'],
  ],
  f: [{ n: 'Relyativistik toʻliq energiya', v: ['toʻliq energiya', 'Lorens faktori, 1 / √(1 − v²/c²)', 'tinchlikdagi massa', 'yorugʻlik tezligi'], note: 'Tinchlikdagi energiya E₀ = mc²; kinetik energiya Eₖ = (γ − 1)mc². 1 MeV = 1.6 × 10⁻¹³ J.' }],
  cap: 'Tezlikni c ga qarab oshiring va γ koʻtarilishini kuzating. Harakatlanayotgan soatlarni sekinlashtiradigan oʻsha γ energiyani ham koʻpaytiradi: E = γmc².',
  w: { t: '0.8c dagi elektron', s: ['γ = 1 / √(1 − 0.8²) = 1 / 0.6 ≈ 1.667', 'Toʻliq energiya E = γmc² = 1.667 × 0.511 ≈ 0.852 MeV', 'Kinetik energiya Eₖ = (γ − 1)mc² = 0.667 × 0.511', 'Eₖ ≈ 0.341 MeV, ½mv² bashorat qilganidan taxminan ikki baravar koʻp'] },
  obj: ['Tinchlikdagi va toʻliq energiyani topish uchun E₀ = mc² va E = γmc² dan foydalanish', 'Kinetik energiyani (γ − 1)mc² sifatida hisoblash va uni ½mv² bilan solishtirish', 'Nima uchun massaga ega hech bir jism yorugʻlik tezligiga yeta olmasligini tushuntirish'],
  rw: 'Katta adron kollayderi har bir protonga uning tinchlikdagi energiyasidan taxminan 7000 baravar koʻp energiya beradi, lekin protonlar yorugʻlikdan atigi 3 m/s sekinroq harakatlanadi.',
  r: ['Tinchlikdagi energiya E₀ = mc²; toʻliq energiya E = γmc².', 'Eₖ = (γ − 1)mc²; kichik tezlikda ½mv² ga yaqin.', 'v → c da γ → ∞: hech bir massa c ga yeta olmaydi.', 'Tezlatgichlar va Quyosh massa–energiya ekvivalentligini tasdiqlaydi.'],
  hk: 'Elektronni million volt orqali itaring — u yorugʻlik tezligining 94% iga yetadi. Uni oʻn million volt orqali itaring — oʻn baravar koʻp energiya — u bor-yoʻgʻi 99.9% gacha sekin koʻtariladi. Bu energiyaning hammasi qayerga ketadi?',
  tz: 'Keyingi safar: protonlar va neytronlar nimadan tuzilgan.',
  q: reQs.uz,
};

// ─────────────────────────────── Quarks and Leptons ───────────────────────────────

const ptQs = bank('a-particles', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What are protons and neutrons made of?', o: ['Three quarks each', 'Electrons and positrons', 'Photons bound together', 'Nothing smaller: they are fundamental'], e: 'A proton is up–up–down (uud); a neutron is up–down–down (udd).', h: 'Three smaller particles.' },
    uz: { p: 'Protonlar va neytronlar nimadan tuzilgan?', o: ['Har biri uchta kvarkdan', 'Elektronlar va pozitronlardan', 'Bir-biriga bogʻlangan fotonlardan', 'Kichikroq hech narsadan: ular fundamental'], e: 'Proton — yuqori–yuqori–quyi (uud); neytron — yuqori–quyi–quyi (udd).', h: 'Uchta kichikroq zarra.' },
  },
  // 2
  {
    t: 'num', a: 1, u: 'e', d: 2,
    en: { p: 'An up quark has charge +2/3 e and a down quark −1/3 e. What is the charge of a proton (uud)?', s: ['Q = 2/3 + 2/3 − 1/3', '= 3/3', '= 1 e'], e: 'The fractional charges add to exactly +1, the charge of a proton.', h: 'Add the three quark charges.' },
    uz: { p: 'Yuqori kvarkning zaryadi +2/3 e, quyi kvarkniki −1/3 e. Protonning (uud) zaryadi qancha?', s: ['Q = 2/3 + 2/3 − 1/3', '= 3/3', '= 1 e'], e: 'Kasr zaryadlar yigʻindisi aynan +1 ga, yaʼni proton zaryadiga teng.', h: 'Uchta kvark zaryadini qoʻshing.' },
  },
  // 3
  {
    t: 'num', a: 0, u: 'e', d: 2,
    en: { p: 'What is the charge of a neutron (udd)?', s: ['Q = 2/3 − 1/3 − 1/3', '= 0 e'], e: 'The charges cancel exactly, so the neutron is neutral.', h: 'One up, two down.' },
    uz: { p: 'Neytronning (udd) zaryadi qancha?', s: ['Q = 2/3 − 1/3 − 1/3', '= 0 e'], e: 'Zaryadlar bir-birini aynan yoʻqotadi, shuning uchun neytron neytral.', h: 'Bitta yuqori, ikkita quyi.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a lepton?', o: ['A fundamental particle that does not feel the strong force, such as the electron or the neutrino', 'A particle made of three quarks', 'A heavy atomic nucleus', 'A particle of light'], e: 'Leptons are not made of anything smaller, as far as we know.', h: 'The electron’s family.' },
    uz: { p: 'Lepton nima?', o: ['Elektron yoki neytrino kabi kuchli oʻzaro taʼsirni sezmaydigan fundamental zarra', 'Uchta kvarkdan tuzilgan zarra', 'Ogʻir atom yadrosi', 'Yorugʻlik zarrasi'], e: 'Bizga maʼlum boʻlishicha, leptonlar kichikroq hech narsadan tuzilmagan.', h: 'Elektronning oilasi.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each particle with its description.', pairs: [['Up quark', 'charge +2/3 e, found in protons and neutrons'], ['Down quark', 'charge −1/3 e, two of them in a neutron'], ['Electron', 'charge −1 e, a lepton'], ['Neutrino', 'no charge and almost no mass']], e: 'These four particles make up all ordinary matter and take part in its decays.', h: 'Two quarks, two leptons.' },
    uz: { p: 'Har bir zarrani uning tavsifi bilan moslang.', pairs: [['Yuqori kvark', 'zaryadi +2/3 e, protonlar va neytronlarda bor'], ['Quyi kvark', 'zaryadi −1/3 e, neytronda ulardan ikkitasi bor'], ['Elektron', 'zaryadi −1 e, lepton'], ['Neytrino', 'zaryadsiz va deyarli massasiz']], e: 'Bu toʻrt zarra barcha oddiy moddani tashkil qiladi va uning yemirilishlarida ishtirok etadi.', h: 'Ikki kvark, ikki lepton.' },
  },
  // 6
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Electrons are made of quarks.', e: 'False. Electrons are leptons — fundamental particles with no known smaller parts.', h: 'Leptons are fundamental.' },
    uz: { p: 'Elektronlar kvarklardan tuzilgan.', e: 'Notoʻgʻri. Elektronlar — leptonlar, ularning maʼlum boʻlgan kichikroq qismlari yoʻq.', h: 'Leptonlar fundamental.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which fundamental force holds quarks together inside protons and neutrons?', o: ['The strong force', 'Gravity', 'The electromagnetic force', 'The weak force'], e: 'The strong force also holds protons and neutrons together in the nucleus, overcoming electric repulsion.', h: 'The strongest force.' },
    uz: { p: 'Qaysi fundamental oʻzaro taʼsir kvarklarni protonlar va neytronlar ichida ushlab turadi?', o: ['Kuchli oʻzaro taʼsir', 'Gravitatsiya', 'Elektromagnit oʻzaro taʼsir', 'Kuchsiz oʻzaro taʼsir'], e: 'Kuchli oʻzaro taʼsir, shuningdek, elektr itarishni yengib, yadroda protonlar va neytronlarni birga ushlab turadi.', h: 'Eng kuchli oʻzaro taʼsir.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which fundamental force is responsible for beta decay?', o: ['The weak force', 'The strong force', 'Gravity', 'The magnetic force'], e: 'The weak force can change one type of quark into another, turning a down quark into an up quark.', h: 'It changes quark types.' },
    uz: { p: 'Beta yemirilish uchun qaysi fundamental oʻzaro taʼsir javobgar?', o: ['Kuchsiz oʻzaro taʼsir', 'Kuchli oʻzaro taʼsir', 'Gravitatsiya', 'Magnit kuchi'], e: 'Kuchsiz oʻzaro taʼsir bir turdagi kvarkni boshqasiga aylantira oladi, quyi kvarkni yuqori kvarkka aylantiradi.', h: 'U kvark turlarini oʻzgartiradi.' },
  },
  // 9
  {
    t: 'order', d: 2,
    en: { p: 'Put the four fundamental forces in order from strongest to weakest.', items: ['Strong force', 'Electromagnetic force', 'Weak force', 'Gravity'], e: 'Gravity is by far the weakest, but it dominates on large scales because it always attracts and has unlimited range.', h: 'Gravity comes last.' },
    uz: { p: 'Toʻrtta fundamental oʻzaro taʼsirni eng kuchlisidan eng kuchsizigacha tartiblang.', items: ['Kuchli oʻzaro taʼsir', 'Elektromagnit oʻzaro taʼsir', 'Kuchsiz oʻzaro taʼsir', 'Gravitatsiya'], e: 'Gravitatsiya eng kuchsizi, lekin u doimo tortgani va cheksiz taʼsir masofasiga ega boʻlgani uchun katta koʻlamlarda ustunlik qiladi.', h: 'Gravitatsiya oxirida.' },
  },
  // 10
  {
    t: 'num', a: 2, u: 'e', d: 2,
    en: { p: 'The Δ⁺⁺ particle is made of three up quarks (uuu). What is its charge?', s: ['Q = 2/3 + 2/3 + 2/3', '= 6/3', '= 2 e'], e: 'A doubly charged particle, made in high-energy collisions and lasting only an instant.', h: 'Three times +2/3.' },
    uz: { p: 'Δ⁺⁺ zarra uchta yuqori kvarkdan (uuu) tuzilgan. Uning zaryadi qancha?', s: ['Q = 2/3 + 2/3 + 2/3', '= 6/3', '= 2 e'], e: 'Yuqori energiyali toʻqnashuvlarda hosil boʻladigan va bir lahzagina yashaydigan ikki karra zaryadli zarra.', h: 'Uch karra +2/3.' },
  },
  // 11
  {
    t: 'num', a: 1, u: 'e', d: 3,
    en: { p: 'A π⁺ meson is an up quark with an anti-down quark. An anti-down quark has charge +1/3 e. What is the pion’s charge?', s: ['Q = 2/3 + 1/3', '= 3/3', '= 1 e'], e: 'Antiquarks have the opposite charge to their quarks.', h: 'Antiquark charges are reversed.' },
    uz: { p: 'π⁺ mezon — yuqori kvark va anti-quyi kvarkdan iborat. Anti-quyi kvarkning zaryadi +1/3 e. Pionning zaryadi qancha?', s: ['Q = 2/3 + 1/3', '= 3/3', '= 1 e'], e: 'Antikvarklar oʻz kvarklariga qarama-qarshi zaryadga ega.', h: 'Antikvark zaryadlari teskari.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a meson?', o: ['A particle made of a quark and an antiquark', 'A particle made of three quarks', 'A kind of lepton', 'A photon of very high energy'], e: 'Particles made of quarks are hadrons: baryons (three quarks) and mesons (quark + antiquark).', h: 'Two constituents, not three.' },
    uz: { p: 'Mezon nima?', o: ['Kvark va antikvarkdan tuzilgan zarra', 'Uchta kvarkdan tuzilgan zarra', 'Leptonning bir turi', 'Juda yuqori energiyali foton'], e: 'Kvarklardan tuzilgan zarralar — adronlar: barionlar (uchta kvark) va mezonlar (kvark + antikvark).', h: 'Uchta emas, ikkita tarkibiy qism.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why has nobody ever seen a single free quark?', o: ['The strong force grows as quarks are pulled apart, and the energy creates new quark–antiquark pairs instead', 'Quarks are too small for any detector', 'Quarks are invisible to light', 'Quarks move faster than light'], e: 'This is called confinement: pull hard enough and you get new hadrons, never a lone quark.', h: 'Stretching makes new particles.' },
    uz: { p: 'Nima uchun hech kim hech qachon yakka erkin kvarkni koʻrmagan?', o: ['Kvarklar ajratilganda kuchli oʻzaro taʼsir ortadi va energiya buning oʻrniga yangi kvark–antikvark juftlarini hosil qiladi', 'Kvarklar har qanday detektor uchun juda kichik', 'Kvarklar yorugʻlikka koʻrinmaydi', 'Kvarklar yorugʻlikdan tez harakatlanadi'], e: 'Bu konfaynment deyiladi: yetarlicha kuchli torting — yakka kvark emas, yangi adronlar hosil boʻladi.', h: 'Choʻzish yangi zarralar hosil qiladi.' },
  },
  // 14
  {
    t: 'num', a: 1, u: 'e', d: 3,
    en: { p: 'In beta-minus decay a down quark (−1/3 e) becomes an up quark (+2/3 e). By how much does the quark’s charge change?', s: ['Δq = 2/3 − (−1/3)', '= 3/3', '= 1 e'], e: 'The extra positive charge is balanced by the electron emitted, so total charge is conserved.', h: 'New charge minus old charge.' },
    uz: { p: 'Beta-minus yemirilishda quyi kvark (−1/3 e) yuqori kvarkka (+2/3 e) aylanadi. Kvark zaryadi qanchaga oʻzgaradi?', s: ['Δq = 2/3 − (−1/3)', '= 3/3', '= 1 e'], e: 'Qoʻshimcha musbat zaryad chiqarilgan elektron bilan muvozanatlashadi, shuning uchun umumiy zaryad saqlanadi.', h: 'Yangi zaryaddan eskisini ayiring.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 1,
    en: { p: 'A student describes the parts of an atom. Which line is wrong?', lines: ['A proton is made of two up quarks and one down quark', 'A neutron is made of one up quark and two down quarks', 'Electrons are made of three quarks', 'Quarks are held together by the strong force'], e: 'Electrons are leptons and contain no quarks.', h: 'Which particle is fundamental?' },
    uz: { p: 'Oʻquvchi atom qismlarini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Proton ikkita yuqori kvark va bitta quyi kvarkdan tuzilgan', 'Neytron bitta yuqori kvark va ikkita quyi kvarkdan tuzilgan', 'Elektronlar uchta kvarkdan tuzilgan', 'Kvarklarni kuchli oʻzaro taʼsir birga ushlab turadi'], e: 'Elektronlar leptonlar boʻlib, ularda kvarklar yoʻq.', h: 'Qaysi zarra fundamental?' },
  },
  // 16
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Higgs boson, linked to how particles get their mass, was discovered at CERN in 2012.', e: 'True. It was the last missing piece of the Standard Model to be found.', h: 'A famous discovery.' },
    uz: { p: 'Zarralar massani qanday olishi bilan bogʻliq Higgs bozoni 2012 yilda CERN da kashf etilgan.', e: 'Toʻgʻri. U Standart modelning topilgan oxirgi yetishmayotgan qismi edi.', h: 'Mashhur kashfiyot.' },
  },
  // 17
  {
    t: 'num', a: 0.97, u: '%', d: 3, tol: 0.03,
    en: { p: 'The up quark’s mass is about 2.2 MeV and the down quark’s 4.7 MeV. A proton’s mass is 938 MeV. What percentage of the proton’s mass do its three quarks provide?', s: ['quarks = 2.2 + 2.2 + 4.7 = 9.1 MeV', 'fraction = 9.1 / 938 × 100%', '≈ 0.97%'], e: 'About 1%! Most of the proton’s mass is the energy of the strong force field binding the quarks, E = mc² at work.', h: 'Add the uud masses first.' },
    uz: { p: 'Yuqori kvarkning massasi taxminan 2.2 MeV, quyi kvarkniki 4.7 MeV. Protonning massasi 938 MeV. Uning uchta kvarki proton massasining necha foizini beradi?', s: ['kvarklar = 2.2 + 2.2 + 4.7 = 9.1 MeV', 'ulush = 9.1 / 938 × 100%', '≈ 0.97%'], e: 'Taxminan 1%! Proton massasining koʻp qismi kvarklarni bogʻlab turuvchi kuchli oʻzaro taʼsir maydonining energiyasi — amaldagi E = mc².', h: 'Avval uud massalarini qoʻshing.' },
  },
  // 18
  {
    t: 'fill', a: 3, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A proton contains ___ quarks.', e: 'Two up quarks and one down quark: three in total.', h: 'Think of uud.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Protonda ___ ta kvark bor.', e: 'Ikkita yuqori kvark va bitta quyi kvark: jami uchta.', h: 'uud — uchta harf.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Forces between particles are carried by exchange particles. Which force does the photon carry?', o: ['The electromagnetic force', 'The strong force', 'The weak force', 'Gravity'], e: 'Gluons carry the strong force, and W and Z bosons the weak force.', h: 'Photons are light.' },
    uz: { p: 'Zarralar orasidagi kuchlarni almashinuv zarralari tashiydi. Foton qaysi kuchni tashiydi?', o: ['Elektromagnit oʻzaro taʼsirni', 'Kuchli oʻzaro taʼsirni', 'Kuchsiz oʻzaro taʼsirni', 'Gravitatsiyani'], e: 'Glyuonlar kuchli oʻzaro taʼsirni, W va Z bozonlar esa kuchsiz oʻzaro taʼsirni tashiydi.', h: 'Fotonlar — yorugʻlik.' },
  },
  // 20
  {
    t: 'num', a: 9.12e-31, u: 'kg', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in a bubble-chamber photograph, a track curves with radius 5.7 mm in a 0.010 T field. The particle has charge e and speed 1.0 × 10⁷ m/s. Find its mass. (r = mv / qB)', s: ['m = r q B / v', '= 5.7 × 10⁻³ × 1.6 × 10⁻¹⁹ × 0.010 / 1.0 × 10⁷', '≈ 9.12 × 10⁻³¹ kg'], e: 'This matches the electron’s mass. Measuring curvature in a known field is how particles are identified.', h: 'Rearrange r = mv / qB.' },
    uz: { p: 'Amaliy: pufakli kamera fotosuratida iz 0.010 T maydonda 5.7 mm radius bilan egiladi. Zarraning zaryadi e va tezligi 1.0 × 10⁷ m/s. Uning massasini toping. (r = mv / qB)', s: ['m = r q B / v', '= 5.7 × 10⁻³ × 1.6 × 10⁻¹⁹ × 0.010 / 1.0 × 10⁷', '≈ 9.12 × 10⁻³¹ kg'], e: 'Bu elektron massasiga mos keladi. Maʼlum maydonda egrilikni oʻlchash — zarralarni aniqlash usuli.', h: 'r = mv / qB ni ifodalang.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: two tracks start at the same point in a magnetic field and spiral in opposite directions with matching radii. What does this show?', o: ['A particle and its antiparticle were made together: equal masses, opposite charges', 'Two electrons were made together', 'A gamma ray has split into two gamma rays', 'A proton has decayed into a neutron'], e: 'Opposite curvature means opposite charge; equal curvature at equal speed means equal mass — an electron–positron pair.', h: 'Opposite curl, same size.' },
    uz: { p: 'Amaliy: magnit maydonda ikkita iz bir nuqtadan boshlanib, bir xil radius bilan qarama-qarshi tomonlarga buraladi. Bu nimani koʻrsatadi?', o: ['Zarra va uning antizarrasi birga hosil boʻlgan: massalari teng, zaryadlari qarama-qarshi', 'Ikkita elektron birga hosil boʻlgan', 'Gamma nur ikkita gamma nurga boʻlingan', 'Proton neytronga yemirilgan'], e: 'Qarama-qarshi egrilik qarama-qarshi zaryadni, teng tezlikda teng egrilik esa teng massani bildiradi — elektron–pozitron jufti.', h: 'Qarama-qarshi buralish, bir xil oʻlcham.' },
  },
  // 22
  {
    t: 'num', a: 36, u: '', d: 2,
    en: { p: 'A carbon-12 nucleus has 6 protons and 6 neutrons. How many quarks does it contain?', s: ['nucleons = 6 + 6 = 12', 'quarks = 12 × 3', '= 36'], e: 'Every proton and neutron holds three quarks.', h: 'Three per nucleon.' },
    uz: { p: 'Uglerod-12 yadrosida 6 ta proton va 6 ta neytron bor. Unda nechta kvark bor?', s: ['nuklonlar = 6 + 6 = 12', 'kvarklar = 12 × 3', '= 36'], e: 'Har bir proton va neytronda uchta kvark bor.', h: 'Har bir nuklonga uchta.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Neutrinos can pass straight through the Earth with almost no chance of interacting.', e: 'True. They feel only the weak force (and gravity), so detectors need thousands of tonnes of material to catch a few.', h: 'They only feel the weak force.' },
    uz: { p: 'Neytrinolar Yer orqali deyarli hech qanday oʻzaro taʼsirsiz toʻgʻri oʻtib keta oladi.', e: 'Toʻgʻri. Ular faqat kuchsiz oʻzaro taʼsirni (va gravitatsiyani) sezadi, shuning uchun bir nechtasini tutish uchun detektorlarga minglab tonna modda kerak.', h: 'Ular faqat kuchsiz oʻzaro taʼsirni sezadi.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a muon?', o: ['A heavier cousin of the electron: a lepton that decays in about 2 μs', 'A type of quark', 'A meson made of two quarks', 'A heavy atomic nucleus'], e: 'Muons made by cosmic rays reach the ground only thanks to time dilation.', h: 'A heavy electron.' },
    uz: { p: 'Myuon nima?', o: ['Elektronning ogʻirroq “qarindoshi”: taxminan 2 μs da yemiriladigan lepton', 'Kvarkning bir turi', 'Ikki kvarkdan tuzilgan mezon', 'Ogʻir atom yadrosi'], e: 'Kosmik nurlar hosil qilgan myuonlar faqat vaqtning sekinlashishi tufayli yerga yetib keladi.', h: 'Ogʻir elektron.' },
  },
  // 25
  {
    t: 'num', a: 1.89e-28, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'A muon is about 207 times as massive as an electron (9.11 × 10⁻³¹ kg). What is its mass?', s: ['m = 207 × 9.11 × 10⁻³¹', '≈ 1.89 × 10⁻²⁸ kg'], e: 'Still about nine times lighter than a proton.', h: 'Multiply by 207.' },
    uz: { p: 'Myuon elektrondan (9.11 × 10⁻³¹ kg) taxminan 207 baravar ogʻir. Uning massasi qancha?', s: ['m = 207 × 9.11 × 10⁻³¹', '≈ 1.89 × 10⁻²⁸ kg'], e: 'Baribir protondan taxminan toʻqqiz baravar yengil.', h: '207 ga koʻpaytiring.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these does the Standard Model of particle physics NOT explain?', o: ['Gravity and dark matter', 'The charge of the proton', 'Why the neutron is neutral', 'Beta decay'], e: 'The Standard Model describes three of the four forces brilliantly, but gravity and dark matter remain open problems.', h: 'One force is missing.' },
    uz: { p: 'Zarralar fizikasining Standart modeli quyidagilardan qaysi birini TUSHUNTIRMAYDI?', o: ['Gravitatsiya va qorongʻi materiyani', 'Proton zaryadini', 'Nima uchun neytron neytral ekanini', 'Beta yemirilishni'], e: 'Standart model toʻrt oʻzaro taʼsirning uchtasini ajoyib tasvirlaydi, lekin gravitatsiya va qorongʻi materiya ochiq muammolar boʻlib qolmoqda.', h: 'Bitta oʻzaro taʼsir yetishmaydi.' },
  },
]);

export const aParticles: Lesson = {
  id: 'a-particles',
  title: 'Quarks and Leptons',
  tagline: 'The smallest building blocks we know',
  level: 3,
  hook: 'Smash protons together hard enough and showers of strange new particles appear. Yet underneath all of them sit just a handful of building blocks: six quarks and six leptons.',
  teaser: 'Next time: antimatter — the mirror image of every particle.',
  concepts: [
    { heading: 'Quarks', body: 'Protons and neutrons are made of **quarks**. A proton is **uud**, a neutron **udd**. The up quark has charge **+2/3 e** and the down quark **−1/3 e**, so the proton’s charge is +1 e and the neutron’s 0.' },
    { heading: 'Hadrons', body: 'Particles made of quarks are **hadrons**: **baryons** have three quarks, **mesons** a quark and an antiquark. The **strong force** binds them, and quarks are never seen alone.' },
    { heading: 'Leptons', body: '**Leptons** — the electron, the muon, the tau and their **neutrinos** — are fundamental and do not feel the strong force. Electrons are not made of quarks.' },
    { heading: 'Four forces', body: 'The strong, electromagnetic, weak and gravitational forces act through exchange particles (gluons, **photons**, W and Z bosons). The **weak force** changes quark types in beta decay. The Standard Model explains all but **gravity**.' },
  ],
  formulas: [
    {
      name: 'Charge from quarks',
      expr: 'Q = q₁ + q₂ + q₃',
      vars: [
        { sym: 'Q', meaning: 'total charge of the hadron', unit: 'e' },
        { sym: 'q₁, q₂, q₃', meaning: 'charges of the quarks', unit: 'e' },
      ],
      note: 'Up: +2/3 e; down: −1/3 e. Antiquarks have the opposite charge. A meson has only two terms (quark + antiquark).',
    },
  ],
  visual: { kind: 'charges', caption: 'Like and unlike charges push and pull. Inside a proton, the fractional charges of three quarks add up to exactly +1 e.' },
  worked: {
    title: 'The charge of a proton',
    steps: ['A proton is up, up, down', 'Q = 2/3 + 2/3 − 1/3', 'Q = 3/3', 'Q = 1 e'],
  },
  objectives: ['Describe protons and neutrons in terms of quarks and find hadron charges', 'Distinguish hadrons (baryons, mesons) from leptons', 'Name the four fundamental forces and the role of the weak force in beta decay'],
  realWorld: 'Physicists at CERN identify new particles by tracking how their decay products curve in huge magnetic fields, much like reading tracks in an old bubble chamber.',
  questions: ptQs.questions,
  review: ['Proton uud (+1 e); neutron udd (0).', 'Baryons: three quarks; mesons: quark + antiquark.', 'Leptons (electron, neutrinos) are fundamental.', 'Strong, electromagnetic, weak, gravity; weak force causes beta decay.'],
};

export const aParticlesUz: LessonPack = {
  c: [
    ['Kvarklar', 'Protonlar va neytronlar **kvarklardan** tuzilgan. Proton — **uud**, neytron — **udd**. Yuqori kvark zaryadi **+2/3 e**, quyi kvarkniki **−1/3 e**, shuning uchun proton zaryadi +1 e, neytronniki 0.'],
    ['Adronlar', 'Kvarklardan tuzilgan zarralar — **adronlar**: **barionlarda** uchta kvark, **mezonlarda** kvark va antikvark bor. Ularni **kuchli oʻzaro taʼsir** bogʻlaydi va kvarklar hech qachon yakka koʻrinmaydi.'],
    ['Leptonlar', '**Leptonlar** — elektron, myuon, tau va ularning **neytrinolari** — fundamental va kuchli oʻzaro taʼsirni sezmaydi. Elektronlar kvarklardan tuzilmagan.'],
    ['Toʻrt oʻzaro taʼsir', 'Kuchli, elektromagnit, kuchsiz va gravitatsion oʻzaro taʼsirlar almashinuv zarralari (glyuonlar, **fotonlar**, W va Z bozonlar) orqali amalga oshadi. **Kuchsiz oʻzaro taʼsir** beta yemirilishda kvark turlarini oʻzgartiradi. Standart model **gravitatsiyadan** boshqa hammasini tushuntiradi.'],
  ],
  f: [{ n: 'Kvarklardan zaryad', v: ['adronning umumiy zaryadi', 'kvarklar zaryadlari'], note: 'Yuqori: +2/3 e; quyi: −1/3 e. Antikvarklar qarama-qarshi zaryadga ega. Mezonda faqat ikkita had bor (kvark + antikvark).' }],
  cap: 'Bir xil va har xil zaryadlar itaradi va tortadi. Proton ichida uchta kvarkning kasr zaryadlari yigʻindisi aynan +1 e ga teng.',
  w: { t: 'Proton zaryadi', s: ['Proton — yuqori, yuqori, quyi', 'Q = 2/3 + 2/3 − 1/3', 'Q = 3/3', 'Q = 1 e'] },
  obj: ['Protonlar va neytronlarni kvarklar orqali tasvirlash va adronlar zaryadini topish', 'Adronlarni (barionlar, mezonlar) leptonlardan farqlash', 'Toʻrtta fundamental oʻzaro taʼsirni va kuchsiz oʻzaro taʼsirning beta yemirilishdagi rolini aytish'],
  rw: 'CERN fiziklari yangi zarralarni ularning yemirilish mahsulotlari ulkan magnit maydonlarda qanday egilishini kuzatib aniqlaydi — xuddi eski pufakli kameradagi izlarni oʻqigandek.',
  r: ['Proton uud (+1 e); neytron udd (0).', 'Barionlar: uchta kvark; mezonlar: kvark + antikvark.', 'Leptonlar (elektron, neytrinolar) fundamental.', 'Kuchli, elektromagnit, kuchsiz, gravitatsiya; beta yemirilishga kuchsiz oʻzaro taʼsir sabab.'],
  hk: 'Protonlarni yetarlicha kuchli toʻqnashtiring — gʻaroyib yangi zarralar yomgʻiri paydo boʻladi. Lekin ularning hammasi ostida bor-yoʻgʻi bir nechta qurilish bloki yotadi: oltita kvark va oltita lepton.',
  tz: 'Keyingi safar: antimateriya — har bir zarraning koʻzgudagi aksi.',
  q: ptQs.uz,
};

// ─────────────────────────────── Antimatter ───────────────────────────────

const amQs = bank('a-antimatter', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is an antiparticle?', o: ['A particle with the same mass but opposite charge (and other opposite properties)', 'A heavier version of the particle', 'A particle with the same charge but no mass', 'A particle made of light'], e: 'Every particle has an antiparticle; a few neutral ones, such as the photon, are their own antiparticle.', h: 'Same mass, opposite charge.' },
    uz: { p: 'Antizarra nima?', o: ['Massasi bir xil, lekin zaryadi (va boshqa xossalari) qarama-qarshi boʻlgan zarra', 'Zarraning ogʻirroq turi', 'Zaryadi bir xil, lekin massasiz zarra', 'Yorugʻlikdan tuzilgan zarra'], e: 'Har bir zarraning antizarrasi bor; foton kabi bir nechta neytral zarralar oʻzlarining antizarrasidir.', h: 'Massa bir xil, zaryad qarama-qarshi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a positron?', o: ['The antiparticle of the electron, with charge +e', 'Another name for the proton', 'A neutral particle in the nucleus', 'A particle of light'], e: 'It was discovered in cosmic rays in 1932, four years after it had been predicted.', h: 'The anti-electron.' },
    uz: { p: 'Pozitron nima?', o: ['Elektronning antizarrasi, zaryadi +e', 'Protonning boshqa nomi', 'Yadrodagi neytral zarra', 'Yorugʻlik zarrasi'], e: 'U bashorat qilinganidan toʻrt yil oʻtib, 1932 yilda kosmik nurlarda kashf etilgan.', h: 'Anti-elektron.' },
  },
  // 3
  {
    t: 'num', a: 1.64e-13, u: 'J', d: 2, tol: 0.02,
    en: { p: 'An electron and a positron, both nearly at rest, annihilate. Each has a rest energy of 8.2 × 10⁻¹⁴ J. How much energy is released?', s: ['E = 2 m c²', '= 2 × 8.2 × 10⁻¹⁴', '= 1.64 × 10⁻¹³ J'], e: 'All the mass of both particles becomes energy — 100% conversion.', h: 'Two rest energies.' },
    uz: { p: 'Deyarli tinch turgan elektron va pozitron annigilyatsiyalanadi. Har birining tinchlikdagi energiyasi 8.2 × 10⁻¹⁴ J. Qancha energiya ajraladi?', s: ['E = 2 m c²', '= 2 × 8.2 × 10⁻¹⁴', '= 1.64 × 10⁻¹³ J'], e: 'Ikkala zarraning butun massasi energiyaga aylanadi — 100% aylanish.', h: 'Ikkita tinchlikdagi energiya.' },
  },
  // 4
  {
    t: 'num', a: 0.511, u: 'MeV', d: 2,
    en: { p: 'That annihilation releases 1.022 MeV as two identical gamma photons. What is the energy of each photon?', s: ['E per photon = 1.022 / 2', '= 0.511 MeV'], e: 'Each photon carries exactly the rest energy of one electron.', h: 'Share equally between two photons.' },
    uz: { p: 'Bu annigilyatsiya 1.022 MeV ni ikkita bir xil gamma foton sifatida ajratadi. Har bir fotonning energiyasi qancha?', s: ['Bitta foton energiyasi = 1.022 / 2', '= 0.511 MeV'], e: 'Har bir foton aynan bitta elektronning tinchlikdagi energiyasini tashiydi.', h: 'Ikki foton orasida teng boʻling.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does electron–positron annihilation at rest produce two photons rather than one?', o: ['Momentum must be conserved: the two photons fly off in opposite directions', 'One photon could not hold that much energy', 'Charge must be conserved by the photons', 'Photons are always made in pairs'], e: 'The pair had zero total momentum; a single photon always carries momentum, so two equal and opposite photons are needed.', h: 'Total momentum starts at zero.' },
    uz: { p: 'Nima uchun tinch holatdagi elektron–pozitron annigilyatsiyasi bitta emas, ikkita foton hosil qiladi?', o: ['Impuls saqlanishi kerak: ikki foton qarama-qarshi tomonlarga uchib ketadi', 'Bitta foton shuncha energiyani saqlay olmasdi', 'Zaryad fotonlar tomonidan saqlanishi kerak', 'Fotonlar doimo juft boʻlib hosil boʻladi'], e: 'Juftlikning umumiy impulsi nol edi; bitta foton doimo impuls tashiydi, shuning uchun ikkita teng va qarama-qarshi foton kerak.', h: 'Umumiy impuls noldan boshlanadi.' },
  },
  // 6
  {
    t: 'num', a: 2.43e-12, u: 'm', d: 3, tol: 0.02,
    en: { p: 'What is the wavelength of a 0.511 MeV annihilation photon (8.2 × 10⁻¹⁴ J)? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['λ = h c / E', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.2 × 10⁻¹⁴', '≈ 2.43 × 10⁻¹² m'], e: 'A gamma ray, far shorter than an X-ray.', h: 'λ = hc / E.' },
    uz: { p: '0.511 MeV (8.2 × 10⁻¹⁴ J) annigilyatsiya fotonining toʻlqin uzunligi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['λ = h c / E', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.2 × 10⁻¹⁴', '≈ 2.43 × 10⁻¹² m'], e: 'Gamma nur, rentgen nuridan ancha qisqa.', h: 'λ = hc / E.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A gamma photon with enough energy can turn into an electron and a positron (pair production).', e: 'True. It is annihilation in reverse: energy becomes matter and antimatter.', h: 'Energy into mass.' },
    uz: { p: 'Yetarli energiyali gamma foton elektron va pozitronga aylanishi mumkin (juft hosil boʻlishi).', e: 'Toʻgʻri. Bu teskari annigilyatsiya: energiya materiya va antimateriyaga aylanadi.', h: 'Energiyadan massaga.' },
  },
  // 8
  {
    t: 'num', a: 1.022, u: 'MeV', d: 2,
    en: { p: 'What is the minimum photon energy needed to make an electron–positron pair? (rest energy of each = 0.511 MeV)', s: ['E_min = 2 × 0.511', '= 1.022 MeV'], e: 'Any extra energy becomes the kinetic energy of the new particles.', h: 'Enough for two rest energies.' },
    uz: { p: 'Elektron–pozitron juftini hosil qilish uchun eng kam foton energiyasi qancha? (har birining tinchlikdagi energiyasi = 0.511 MeV)', s: ['E_min = 2 × 0.511', '= 1.022 MeV'], e: 'Har qanday ortiqcha energiya yangi zarralarning kinetik energiyasiga aylanadi.', h: 'Ikkita tinchlikdagi energiyaga yetarli.' },
  },
  // 9
  {
    t: 'num', a: 1876, u: 'MeV', d: 2,
    en: { p: 'What is the minimum energy needed to create a proton–antiproton pair? (proton rest energy = 938 MeV)', s: ['E_min = 2 × 938', '= 1876 MeV'], e: 'Nearly 2 GeV — which is why antiprotons are made only in large accelerators.', h: 'Double the proton’s rest energy.' },
    uz: { p: 'Proton–antiproton juftini hosil qilish uchun eng kam energiya qancha? (protonning tinchlikdagi energiyasi = 938 MeV)', s: ['E_min = 2 × 938', '= 1876 MeV'], e: 'Qariyb 2 GeV — shuning uchun antiprotonlar faqat katta tezlatgichlarda hosil qilinadi.', h: 'Protonning tinchlikdagi energiyasini ikki baravar oshiring.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its meaning.', pairs: [['Positron', 'antiparticle of the electron, charge +e'], ['Antiproton', 'charge −e, made of antiquarks'], ['Annihilation', 'a particle and its antiparticle turn into energy'], ['Pair production', 'energy turns into a particle and its antiparticle']], e: 'Annihilation and pair production are opposite processes, both obeying E = mc².', h: 'Two particles, two processes.' },
    uz: { p: 'Har bir atamani uning maʼnosi bilan moslang.', pairs: [['Pozitron', 'elektronning antizarrasi, zaryadi +e'], ['Anti-proton zarrasi', 'zaryadi −e, antikvarklardan tuzilgan'], ['Annigilyatsiya', 'zarra va uning antizarrasi energiyaga aylanadi'], ['Juft hosil boʻlishi', 'energiya zarra va uning antizarrasiga aylanadi']], e: 'Annigilyatsiya va juft hosil boʻlishi qarama-qarshi jarayonlar, ikkalasi ham E = mc² ga boʻysunadi.', h: 'Ikki zarra, ikki jarayon.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a PET scanner in a hospital use antimatter?', o: ['A tracer emits positrons that annihilate with electrons; detectors catch the two gamma photons flying in opposite directions', 'Positrons glow inside the body', 'It fires X-rays through the patient', 'It uses sound waves reflected by antimatter'], e: 'Each pair of photons marks a line through the point of annihilation; many lines build up a 3D image of the tracer.', h: 'Two photons in opposite directions.' },
    uz: { p: 'Shifoxonadagi PET skaner antimateriyadan qanday foydalanadi?', o: ['Indikator pozitronlar chiqaradi, ular elektronlar bilan annigilyatsiyalanadi; detektorlar qarama-qarshi tomonlarga uchgan ikki gamma fotonni tutadi', 'Pozitronlar tana ichida nurlanadi', 'U bemor orqali rentgen nurlarini otadi', 'U antimateriyadan qaytgan tovush toʻlqinlaridan foydalanadi'], e: 'Har bir foton jufti annigilyatsiya nuqtasi orqali oʻtuvchi chiziqni belgilaydi; koʻp chiziqlar indikatorning 3D tasvirini hosil qiladi.', h: 'Qarama-qarshi yoʻnalishdagi ikki foton.' },
  },
  // 12
  {
    t: 'num', a: 1.8e14, u: 'J', d: 2, tol: 0.02,
    en: { p: 'If 1.0 g of antimatter annihilated with 1.0 g of matter, how much energy would be released? (c = 3.0 × 10⁸ m/s)', s: ['m = 2.0 g = 2.0 × 10⁻³ kg', 'E = m c² = 2.0 × 10⁻³ × 9.0 × 10¹⁶', '= 1.8 × 10¹⁴ J'], e: 'Both the matter and the antimatter are converted, so the total mass is 2.0 g.', h: 'Count both grams.' },
    uz: { p: 'Agar 1.0 g antimateriya 1.0 g materiya bilan annigilyatsiyalansa, qancha energiya ajralardi? (c = 3.0 × 10⁸ m/s)', s: ['m = 2.0 g = 2.0 × 10⁻³ kg', 'E = m c² = 2.0 × 10⁻³ × 9.0 × 10¹⁶', '= 1.8 × 10¹⁴ J'], e: 'Materiya ham, antimateriya ham aylanadi, shuning uchun umumiy massa 2.0 g.', h: 'Ikkala grammni ham hisoblang.' },
  },
  // 13
  {
    t: 'num', a: 42857, u: 'tonnes', d: 3, tol: 0.02,
    en: { p: 'One tonne of TNT releases about 4.2 × 10⁹ J. How many tonnes of TNT would match the 1.8 × 10¹⁴ J from that annihilation?', s: ['number = 1.8 × 10¹⁴ / 4.2 × 10⁹', '≈ 4.3 × 10⁴ tonnes'], e: 'About 43 000 tonnes of explosive from two grams of mass.', h: 'Divide the energies.' },
    uz: { u: 'tonna', p: 'Bir tonna trotil taxminan 4.2 × 10⁹ J ajratadi. Shu annigilyatsiyadagi 1.8 × 10¹⁴ J ga necha tonna trotil teng boʻlardi?', s: ['soni = 1.8 × 10¹⁴ / 4.2 × 10⁹', '≈ 4.3 × 10⁴ tonna'], e: 'Ikki gramm massadan taxminan 43 000 tonna portlovchi modda.', h: 'Energiyalarni boʻling.' },
  },
  // 14
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Antimatter is a practical fuel for spacecraft today.', e: 'False. All the antimatter ever made adds up to billionths of a gram, it costs vastly more energy to make than it gives back, and storing it is extremely hard.', h: 'How much has ever been made?' },
    uz: { p: 'Antimateriya bugungi kunda kosmik kemalar uchun amaliy yoqilgʻi.', e: 'Notoʻgʻri. Hozirgacha yaratilgan barcha antimateriya grammning milliarddan bir qismlarini tashkil qiladi, uni yaratish beradiganidan ancha koʻp energiya talab qiladi va uni saqlash juda qiyin.', h: 'Hozirgacha qancha yaratilgan?' },
  },
  // 15
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student describes annihilation. Which line is wrong?', lines: ['A positron has the same mass as an electron', 'It has the opposite charge, +e', 'When the two meet, they annihilate', 'Annihilation destroys energy as well as mass'], e: 'Energy is conserved: the mass of the pair becomes the energy of the gamma photons. Nothing is destroyed.', h: 'Is energy ever destroyed?' },
    uz: { p: 'Oʻquvchi annigilyatsiyani tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Pozitron elektron bilan bir xil massaga ega', 'Uning zaryadi qarama-qarshi, +e', 'Ikkalasi uchrashganda annigilyatsiyalanadi', 'Annigilyatsiya massa bilan birga energiyani ham yoʻq qiladi'], e: 'Energiya saqlanadi: juftlik massasi gamma fotonlar energiyasiga aylanadi. Hech narsa yoʻq boʻlmaydi.', h: 'Energiya hech qachon yoʻq boʻladimi?' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The Big Bang should have made matter and antimatter in equal amounts. Why is the universe made almost entirely of matter?', o: ['It is an unsolved puzzle: a tiny imbalance in the early universe left a little matter over', 'Antimatter is heavier and sank to the centre', 'Antimatter is invisible', 'All the antimatter fell into the Sun'], e: 'About one particle in a billion survived the great annihilation — and everything we see is made from it.', h: 'Physics does not yet know.' },
    uz: { p: 'Katta portlash materiya va antimateriyani teng miqdorda hosil qilgan boʻlishi kerak edi. Nima uchun koinot deyarli butunlay materiyadan iborat?', o: ['Bu hal qilinmagan jumboq: ilk koinotdagi kichik nomutanosiblik biroz materiyani ortiqcha qoldirgan', 'Antimateriya ogʻirroq boʻlib, markazga choʻkkan', 'Antimateriya koʻrinmaydi', 'Barcha antimateriya Quyoshga tushgan'], e: 'Buyuk annigilyatsiyadan milliarddan taxminan bitta zarra omon qolgan — va biz koʻrayotgan hamma narsa undan tuzilgan.', h: 'Fizika buni hali bilmaydi.' },
  },
  // 17
  {
    t: 'num', a: 8.0e8, u: 's⁻¹', d: 2, tol: 0.02,
    en: { p: 'A PET tracer has an activity of 4.0 × 10⁸ Bq, each decay giving one positron. How many annihilation photons are produced each second?', s: ['photons = 2 × activity', '= 2 × 4.0 × 10⁸', '= 8.0 × 10⁸ s⁻¹'], e: 'Each positron annihilates to give two photons.', h: 'Two photons per positron.' },
    uz: { p: 'PET indikatorining aktivligi 4.0 × 10⁸ Bq, har bir yemirilish bitta pozitron beradi. Har soniyada nechta annigilyatsiya fotoni hosil boʻladi?', s: ['fotonlar = 2 × aktivlik', '= 2 × 4.0 × 10⁸', '= 8.0 × 10⁸ s⁻¹'], e: 'Har bir pozitron annigilyatsiyalanib, ikkita foton beradi.', h: 'Har bir pozitronga ikki foton.' },
  },
  // 18
  {
    t: 'fill', a: 0.511, u: 'MeV', d: 1,
    en: { p: 'Complete the sentence.', sen: 'When an electron and a positron annihilate at rest, each gamma photon carries ___ MeV.', e: 'The rest energy of one electron: 0.511 MeV.', h: 'The electron’s rest energy.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Elektron va pozitron tinch holatda annigilyatsiyalanganda har bir gamma foton ___ MeV tashiydi.', e: 'Bitta elektronning tinchlikdagi energiyasi: 0.511 MeV.', h: 'Elektronning tinchlikdagi energiyasi.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How was antimatter first predicted?', o: ['Paul Dirac’s 1928 equation for the electron had solutions that described a positive electron', 'Newton predicted it from his laws of motion', 'Einstein measured it in 1905', 'Marie Curie found it in radium'], e: 'Carl Anderson then saw positron tracks in a cloud chamber in 1932, confirming the prediction.', h: 'Mathematics came first.' },
    uz: { p: 'Antimateriya birinchi marta qanday bashorat qilingan?', o: ['Pol Dirakning elektron uchun 1928 yilgi tenglamasi musbat elektronni tasvirlovchi yechimlarga ega edi', 'Nyuton uni harakat qonunlaridan bashorat qilgan', 'Eynshteyn uni 1905 yilda oʻlchagan', 'Mariya Kyuri uni radiyda topgan'], e: 'Keyin 1932 yilda Karl Anderson bulut kamerasida pozitron izlarini koʻrib, bashoratni tasdiqladi.', h: 'Avval matematika boʻlgan.' },
  },
  // 20
  {
    t: 'num', a: 0.06, u: 'm', d: 3, practical: true,
    en: { p: 'Practical: in a PET scanner, one annihilation photon reaches its detector 0.40 ns before the other. How far is the annihilation from the midpoint between the detectors? (Δx = c Δt / 2)', s: ['Δx = c Δt / 2', '= 3.0 × 10⁸ × 0.40 × 10⁻⁹ / 2', '= 0.06 m'], e: 'Timing to fractions of a nanosecond pins down where along the line the annihilation happened, sharpening the image.', h: 'Light travels 0.3 m in a nanosecond.' },
    uz: { p: 'Amaliy: PET skanerda bitta annigilyatsiya fotoni oʻz detektoriga ikkinchisidan 0.40 ns oldin yetib keladi. Annigilyatsiya detektorlar orasidagi oʻrta nuqtadan qanchalik uzoqda? (Δx = c Δt / 2)', s: ['Δx = c Δt / 2', '= 3.0 × 10⁸ × 0.40 × 10⁻⁹ / 2', '= 0.06 m'], e: 'Nanosekund ulushlarigacha vaqtni oʻlchash annigilyatsiya chiziqning qayerida sodir boʻlganini aniqlab, tasvirni aniqroq qiladi.', h: 'Yorugʻlik bir nanosekundda 0.3 m yuradi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why does a PET scanner only count two photons that arrive at almost the same moment (a coincidence)?', o: ['Only a pair arriving together comes from one annihilation, which fixes the line it lay on', 'Counting pairs doubles the dose', 'It saves electrical power', 'It keeps the detectors cool'], e: 'Single photons, or photons from different annihilations, would give false lines and blur the image.', h: 'One annihilation, two photons.' },
    uz: { p: 'Amaliy: nima uchun PET skaner faqat deyarli bir vaqtda kelgan ikki fotonni (moslikni) hisobga oladi?', o: ['Faqat birga kelgan juftlik bitta annigilyatsiyadan keladi va u yotgan chiziqni belgilaydi', 'Juftlarni sanash dozani ikki baravar oshiradi', 'Bu elektr quvvatini tejaydi', 'Bu detektorlarni sovuq saqlaydi'], e: 'Yakka fotonlar yoki turli annigilyatsiyalardan kelgan fotonlar notoʻgʻri chiziqlar berib, tasvirni xiralashtirardi.', h: 'Bitta annigilyatsiya, ikkita foton.' },
  },
  // 22
  {
    t: 'num', a: 3.0e-10, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A proton and an antiproton, each with rest energy 1.50 × 10⁻¹⁰ J, annihilate at rest. How much energy is released?', s: ['E = 2 m c²', '= 2 × 1.50 × 10⁻¹⁰', '= 3.0 × 10⁻¹⁰ J'], e: 'About 1876 MeV, nearly two thousand times the energy of electron–positron annihilation.', h: 'Two proton rest energies.' },
    uz: { p: 'Har birining tinchlikdagi energiyasi 1.50 × 10⁻¹⁰ J boʻlgan proton va antiproton tinch holatda annigilyatsiyalanadi. Qancha energiya ajraladi?', s: ['E = 2 m c²', '= 2 × 1.50 × 10⁻¹⁰', '= 3.0 × 10⁻¹⁰ J'], e: 'Taxminan 1876 MeV, elektron–pozitron annigilyatsiyasi energiyasidan qariyb ikki ming baravar koʻp.', h: 'Ikkita proton tinchlikdagi energiyasi.' },
  },
  // 23
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'A single gamma photon can turn into an electron–positron pair all by itself in empty space.', e: 'False. A photon alone cannot conserve both energy and momentum when making a pair; a nearby nucleus must take up some momentum.', h: 'Momentum must balance too.' },
    uz: { p: 'Bitta gamma foton boʻsh fazoda oʻzi yolgʻiz elektron–pozitron juftiga aylana oladi.', e: 'Notoʻgʻri. Yolgʻiz foton juft hosil qilishda energiya va impulsni bir vaqtda saqlay olmaydi; yaqin atrofdagi yadro impulsning bir qismini olishi kerak.', h: 'Impuls ham muvozanatlanishi kerak.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is an atom of antihydrogen made of?', o: ['An antiproton orbited by a positron', 'A proton orbited by a positron', 'An antiproton orbited by an electron', 'Two positrons bound together'], e: 'CERN has made and trapped antihydrogen atoms for minutes at a time, and found their spectrum matches hydrogen’s.', h: 'Replace every particle with its antiparticle.' },
    uz: { p: 'Antivodorod atomi nimadan tuzilgan?', o: ['Atrofida pozitron aylanadigan antiproton', 'Atrofida pozitron aylanadigan proton', 'Atrofida elektron aylanadigan antiproton', 'Bir-biriga bogʻlangan ikkita pozitron'], e: 'CERN antivodorod atomlarini yaratib, ularni daqiqalab ushlab turdi va ularning spektri vodorodnikiga mos kelishini aniqladi.', h: 'Har bir zarrani uning antizarrasi bilan almashtiring.' },
  },
  // 25
  {
    t: 'num', a: 0.978, u: 'MeV', d: 2,
    en: { p: 'A 2.0 MeV gamma photon makes an electron–positron pair near a nucleus. How much kinetic energy do the two particles share?', s: ['Eₖ = E_photon − 2 m c²', '= 2.0 − 1.022', '= 0.978 MeV'], e: 'The energy beyond the pair’s rest energy becomes their kinetic energy.', h: 'Subtract the two rest energies.' },
    uz: { p: '2.0 MeV gamma foton yadro yaqinida elektron–pozitron juftini hosil qiladi. Ikki zarra qancha kinetik energiyani boʻlishadi?', s: ['Eₖ = E_foton − 2 m c²', '= 2.0 − 1.022', '= 0.978 MeV'], e: 'Juftlikning tinchlikdagi energiyasidan ortiq energiya ularning kinetik energiyasiga aylanadi.', h: 'Ikkita tinchlikdagi energiyani ayiring.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A positron and an electron have the same mass. How can a detector tell them apart?', o: ['They curve in opposite directions in a magnetic field', 'The positron is heavier', 'The positron glows in the dark', 'The positron always moves more slowly'], e: 'This is exactly how Anderson recognised the first positron: a track like an electron’s, bending the wrong way.', h: 'Opposite charges, opposite curves.' },
    uz: { p: 'Pozitron va elektron bir xil massaga ega. Detektor ularni qanday farqlay oladi?', o: ['Ular magnit maydonda qarama-qarshi tomonlarga egiladi', 'Pozitron ogʻirroq', 'Pozitron qorongʻida nurlanadi', 'Pozitron doimo sekinroq harakatlanadi'], e: 'Anderson birinchi pozitronni aynan shunday tanigan: elektronnikiga oʻxshash, lekin teskari tomonga egilgan iz.', h: 'Qarama-qarshi zaryadlar, qarama-qarshi egrilar.' },
  },
]);

export const aAntimatter: Lesson = {
  id: 'a-antimatter',
  title: 'Antimatter',
  tagline: 'Every particle has a mirror twin',
  level: 3,
  hook: 'Every day, hospitals inject patients with a substance that gives out antimatter. Inside the body, each anti-electron meets an ordinary electron and both vanish in a flash of gamma rays — and that flash draws a picture of the patient’s brain.',
  teaser: 'You have reached the frontier: from falling apples to antimatter, the same laws of energy and charge hold everywhere.',
  concepts: [
    { heading: 'Antiparticles', body: 'Every particle has an **antiparticle** with the **same mass** and **opposite charge**. The **positron** (+e) is the anti-electron; the antiproton (−e) is made of antiquarks. Dirac predicted antimatter in 1928.' },
    { heading: 'Annihilation', body: 'When a particle meets its antiparticle they **annihilate**: all their mass becomes energy, **E = 2mc²**. An electron and positron at rest give **two 0.511 MeV gamma photons** flying apart in opposite directions, conserving momentum.' },
    { heading: 'Pair production', body: 'In reverse, a photon with at least **2mc²** of energy (1.022 MeV for electrons) can become a particle–antiparticle pair near a nucleus. Extra energy becomes kinetic energy. Energy and charge are always **conserved**.' },
    { heading: 'Uses and mysteries', body: '**PET scanners** detect annihilation photons to image the body. Antimatter is not a practical fuel: only billionths of a gram have ever been made. Why the universe is made of **matter** at all is still unknown.' },
  ],
  formulas: [
    {
      name: 'Annihilation energy',
      expr: 'E = 2 m c²',
      vars: [
        { sym: 'E', meaning: 'energy released (particle and antiparticle at rest)', unit: 'J' },
        { sym: 'm', meaning: 'mass of one particle', unit: 'kg' },
        { sym: 'c', meaning: 'speed of light', unit: 'm/s' },
      ],
      note: 'Electron–positron: 1.022 MeV as two 0.511 MeV photons. Pair production needs at least 2mc² of photon energy.',
    },
  ],
  visual: { kind: 'charges', caption: 'A particle and its antiparticle carry equal and opposite charges, so they attract. When they meet, their charges cancel and their mass becomes gamma rays.' },
  worked: {
    title: 'Electron–positron annihilation',
    steps: ['Rest energy of each = mc² = 8.2 × 10⁻¹⁴ J (0.511 MeV)', 'E = 2mc² = 1.64 × 10⁻¹³ J (1.022 MeV)', 'Momentum is zero, so two photons fly apart in opposite directions', 'Each photon carries 0.511 MeV'],
  },
  objectives: ['Describe antiparticles and how they differ from particles', 'Calculate the energy from annihilation and the threshold for pair production', 'Explain how PET scanners use antimatter'],
  realWorld: 'Thunderstorms produce bursts of antimatter: satellites have detected the 0.511 MeV gamma rays from positrons made by lightning high above the clouds.',
  questions: amQs.questions,
  review: ['Antiparticle: same mass, opposite charge.', 'Annihilation: E = 2mc²; electron–positron gives two 0.511 MeV photons.', 'Pair production needs at least 2mc² (1.022 MeV for electrons).', 'PET imaging uses annihilation photons; the matter–antimatter imbalance is unsolved.'],
};

export const aAntimatterUz: LessonPack = {
  c: [
    ['Antizarralar', 'Har bir zarraning **massasi bir xil** va **zaryadi qarama-qarshi** boʻlgan **antizarrasi** bor. **Pozitron** (+e) — anti-elektron; antiproton (−e) antikvarklardan tuzilgan. Dirak antimateriyani 1928 yilda bashorat qilgan.'],
    ['Annigilyatsiya', 'Zarra oʻz antizarrasi bilan uchrashganda ular **annigilyatsiyalanadi**: butun massasi energiyaga aylanadi, **E = 2mc²**. Tinch turgan elektron va pozitron impulsni saqlab, qarama-qarshi tomonlarga uchadigan **ikkita 0.511 MeV gamma foton** beradi.'],
    ['Juft hosil boʻlishi', 'Teskari jarayonda energiyasi kamida **2mc²** (elektronlar uchun 1.022 MeV) boʻlgan foton yadro yaqinida zarra–antizarra juftiga aylanishi mumkin. Ortiqcha energiya kinetik energiyaga aylanadi. Energiya va zaryad doimo **saqlanadi**.'],
    ['Qoʻllanishi va sirlari', '**PET skanerlar** tanani tasvirlash uchun annigilyatsiya fotonlarini qayd etadi. Antimateriya amaliy yoqilgʻi emas: hozirgacha grammning milliarddan bir qismlarigina yaratilgan. Nima uchun koinot umuman **materiyadan** iborat ekani hali nomaʼlum.'],
  ],
  f: [{ n: 'Annigilyatsiya energiyasi', v: ['ajraladigan energiya (tinch turgan zarra va antizarra)', 'bitta zarraning massasi', 'yorugʻlik tezligi'], note: 'Elektron–pozitron: ikkita 0.511 MeV foton sifatida 1.022 MeV. Juft hosil boʻlishi uchun kamida 2mc² foton energiyasi kerak.' }],
  cap: 'Zarra va uning antizarrasi teng va qarama-qarshi zaryadlar tashiydi, shuning uchun ular tortishadi. Ular uchrashganda zaryadlari bir-birini yoʻqotadi va massasi gamma nurlarga aylanadi.',
  w: { t: 'Elektron–pozitron annigilyatsiyasi', s: ['Har birining tinchlikdagi energiyasi = mc² = 8.2 × 10⁻¹⁴ J (0.511 MeV)', 'E = 2mc² = 1.64 × 10⁻¹³ J (1.022 MeV)', 'Impuls nol, shuning uchun ikki foton qarama-qarshi tomonlarga uchadi', 'Har bir foton 0.511 MeV tashiydi'] },
  obj: ['Antizarralarni va ularning zarralardan farqini tasvirlash', 'Annigilyatsiya energiyasini va juft hosil boʻlishi chegarasini hisoblash', 'PET skanerlar antimateriyadan qanday foydalanishini tushuntirish'],
  rw: 'Momaqaldiroqlar antimateriya chaqnashlarini hosil qiladi: sunʼiy yoʻldoshlar bulutlar ustida chaqmoq hosil qilgan pozitronlardan kelgan 0.511 MeV gamma nurlarni qayd etgan.',
  r: ['Antizarra: massa bir xil, zaryad qarama-qarshi.', 'Annigilyatsiya: E = 2mc²; elektron–pozitron ikkita 0.511 MeV foton beradi.', 'Juft hosil boʻlishi uchun kamida 2mc² (elektronlar uchun 1.022 MeV) kerak.', 'PET tasvirlash annigilyatsiya fotonlaridan foydalanadi; materiya–antimateriya nomutanosibligi hal qilinmagan.'],
  hk: 'Har kuni shifoxonalar bemorlarga antimateriya chiqaradigan modda yuboradi. Tana ichida har bir anti-elektron oddiy elektron bilan uchrashadi va ikkalasi gamma nurlar chaqnashida gʻoyib boʻladi — bu chaqnash esa bemor miyasining suratini chizadi.',
  tz: 'Siz chegaraga yetdingiz: tushayotgan olmadan antimateriyagacha energiya va zaryadning bir xil qonunlari hamma joyda amal qiladi.',
  q: amQs.uz,
};

export const NEW_ADV_7 = [
  { unitId: 'advanced-u6', lesson: aRelativisticEnergy, uz: aRelativisticEnergyUz, title: 'Relyativistik energiya', tagline: 'Nima uchun massaga ega hech narsa yorugʻlik tezligiga yetmaydi', prediction: { en: 'If you keep giving a rocket more and more energy, do you think it could eventually travel faster than light?', uz: 'Agar raketaga tobora koʻproq energiya berib borsangiz, sizningcha, u oxir-oqibat yorugʻlikdan tezroq harakatlana oladimi?' } },
  { unitId: 'advanced-u6', lesson: aParticles, uz: aParticlesUz, title: 'Kvarklar va leptonlar', tagline: 'Bizga maʼlum eng kichik qurilish bloklari', prediction: { en: 'Do you think protons are the smallest things there are, or are they made of something even smaller?', uz: 'Sizningcha, protonlar mavjud eng kichik narsalarmi yoki ular bundan ham kichikroq narsadan tuzilganmi?' } },
  { unitId: 'advanced-u6', lesson: aAntimatter, uz: aAntimatterUz, title: 'Antimateriya', tagline: 'Har bir zarraning koʻzgudagi egizagi bor', prediction: { en: 'When a particle meets its antiparticle, what do you think happens to their mass?', uz: 'Zarra oʻz antizarrasi bilan uchrashganda, sizningcha, ularning massasi bilan nima sodir boʻladi?' } },
];
