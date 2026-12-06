import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 6 (relativity and modern models). */
export const CH_ADV_6 = challengeSet('advanced-u6', [
  {
    l: 'a-time-dilation',
    t: 'num',
    a: 10,
    u: 's',
    en: {
      p: 'A clock on a spaceship moving at 0.80c ticks off 6.0 s. How much time passes for an observer on Earth?',
      s: ['γ = 1 / √(1 − 0.80²) = 1 / √0.36 = 1 / 0.60 = 1.67', 't = γ t₀ = 1.67 × 6.0 = 10 s'],
      e: 'Moving clocks run slow as seen by a stationary observer. At 80 % of the speed of light the effect is large: 6 s on board is 10 s on Earth.',
      h: 'Find γ first.',
    },
    uz: {
      p: '0.80c tezlikda harakatlanayotgan kosmik kemadagi soat 6.0 s ni sanaydi. Yerdagi kuzatuvchi uchun qancha vaqt oʻtadi?',
      s: ['γ = 1 / √(1 − 0.80²) = 1 / √0.36 = 1 / 0.60 = 1.67', 't = γ t₀ = 1.67 × 6.0 = 10 s'],
      e: 'Tinch turgan kuzatuvchiga harakatlanayotgan soatlar sekin yuradigandek koʻrinadi. Yorugʻlik tezligining 80 % ida bu taʼsir katta: bortdagi 6 s Yerda 10 s ga teng.',
      h: 'Avval γ ni toping.',
    },
  },
  {
    l: 'a-length-contraction',
    t: 'num',
    a: 8,
    u: 'm',
    en: {
      p: 'A rod is 10 m long when at rest. How long is it measured to be when it moves past you along its length at 0.60c?',
      s: ['γ = 1 / √(1 − 0.60²) = 1 / 0.80 = 1.25', 'L = L₀ / γ = 10 / 1.25 = 8 m'],
      e: 'Lengths along the direction of motion shrink by the factor γ. Lengths at right angles to the motion do not change.',
      h: 'L = L₀ / γ.',
    },
    uz: {
      p: 'Sterjen tinch holatda 10 m uzunlikda. U yoningizdan oʻz uzunligi boʻylab 0.60c tezlikda oʻtganda uning uzunligi qancha deb oʻlchanadi?',
      s: ['γ = 1 / √(1 − 0.60²) = 1 / 0.80 = 1.25', 'L = L₀ / γ = 10 / 1.25 = 8 m'],
      e: 'Harakat yoʻnalishidagi uzunliklar γ marta qisqaradi. Harakatga perpendikulyar uzunliklar oʻzgarmaydi.',
      h: 'L = L₀ / γ.',
    },
  },
  {
    l: 'a-relativistic-energy',
    t: 'num',
    a: 8.19e-14,
    u: 'J',
    en: {
      p: 'What is the rest energy of an electron of mass 9.1 × 10⁻³¹ kg? Take c = 3.0 × 10⁸ m/s.',
      s: ['E = m c² = 9.1 × 10⁻³¹ × (3.0 × 10⁸)²', 'E = 8.19 × 10⁻¹⁴ J'],
      e: 'That is about 0.51 MeV. When an electron meets a positron, both rest energies are turned into gamma-ray photons.',
      h: 'E = m c².',
    },
    uz: {
      p: 'Massasi 9.1 × 10⁻³¹ kg boʻlgan elektronning tinchlikdagi energiyasi qancha? c = 3.0 × 10⁸ m/s deb oling.',
      s: ['E = m c² = 9.1 × 10⁻³¹ × (3.0 × 10⁸)²', 'E = 8.19 × 10⁻¹⁴ J'],
      e: 'Bu taxminan 0.51 MeV. Elektron pozitron bilan uchrashganda ikkalasining tinchlikdagi energiyasi gamma-nur fotonlariga aylanadi.',
      h: 'E = m c².',
    },
  },
  {
    l: 'a-light-speed',
    t: 'num',
    a: 2.99e8,
    u: 'm/s',
    practical: true,
    en: {
      p: 'You remove the turntable from a 2.45 GHz microwave oven and heat a flat bar of chocolate. Melted spots appear 6.1 cm apart, at the antinodes of the standing wave. What speed of light does this give?',
      s: ['Antinodes are half a wavelength apart: λ = 2 × 6.1 = 12.2 cm = 0.122 m', 'c = f λ = 2.45 × 10⁹ × 0.122 = 2.99 × 10⁸ m/s'],
      e: 'A kitchen experiment can measure the speed of light to within about 1 %. The frequency is printed on the oven’s label.',
      h: 'Antinode spacing = λ / 2.',
    },
    uz: {
      p: 'Siz 2.45 GHz mikrotoʻlqinli pechdan aylanuvchi likopchani olib, yassi shokolad boʻlagini isitasiz. Turgʻun toʻlqin doʻngliklarida bir-biridan 6.1 cm uzoqlikda erigan dogʻlar paydo boʻladi. Bu yorugʻlikning qanday tezligini beradi?',
      s: ['Doʻngliklar orasidagi masofa yarim toʻlqin uzunligiga teng: λ = 2 × 6.1 = 12.2 cm = 0.122 m', 'c = f λ = 2.45 × 10⁹ × 0.122 = 2.99 × 10⁸ m/s'],
      e: 'Oshxonadagi tajriba yorugʻlik tezligini taxminan 1 % aniqlikda oʻlchay oladi. Chastota pech yorligʻida yozilgan.',
      h: 'Doʻngliklar orasidagi masofa = λ / 2.',
    },
  },
  {
    l: 'a-light-speed',
    t: 'num',
    a: 3.84e8,
    u: 'm',
    practical: true,
    en: {
      p: 'A laser pulse fired at a reflector left on the Moon returns to the observatory 2.56 s later. Taking c = 3.0 × 10⁸ m/s, how far away is the Moon?',
      s: ['Distance there and back = 3.0 × 10⁸ × 2.56 = 7.68 × 10⁸ m', 'Distance to the Moon = 7.68 × 10⁸ / 2 = 3.84 × 10⁸ m'],
      e: 'Lunar laser ranging measures the Earth–Moon distance to a few millimetres, using reflectors placed by the Apollo missions.',
      h: 'Halve the round trip.',
    },
    uz: {
      p: 'Oyda qoldirilgan qaytargichga yuborilgan lazer impulsi rasadxonaga 2.56 s dan keyin qaytadi. c = 3.0 × 10⁸ m/s deb olsak, Oy qancha uzoqlikda?',
      s: ['Borib-qaytish masofasi = 3.0 × 10⁸ × 2.56 = 7.68 × 10⁸ m', 'Oygacha masofa = 7.68 × 10⁸ / 2 = 3.84 × 10⁸ m'],
      e: 'Oyni lazer bilan oʻlchash Apollon missiyalari qoʻygan qaytargichlar yordamida Yer–Oy masofasini bir necha millimetr aniqlikda topadi.',
      h: 'Borib-qaytish masofasini ikkiga boʻling.',
    },
  },
  {
    l: 'a-particles',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Which combination of quarks makes up a proton?',
      o: ['Three down quarks (ddd)', 'One up and two down (udd)', 'Two up and one down (uud)', 'One up and one anti-up'],
      e: 'An up quark has charge +⅔ and a down quark −⅓, so uud gives +⅔ + ⅔ − ⅓ = +1. A neutron is udd, with zero charge.',
      h: 'Add the charges to get +1.',
    },
    uz: {
      p: 'Proton qaysi kvarklar birikmasidan iborat?',
      o: ['Uchta pastki kvark (ddd)', 'Bitta yuqori va ikkita pastki (udd)', 'Ikkita yuqori va bitta pastki (uud)', 'Bitta yuqori va bitta yuqori antikvark'],
      e: 'Yuqori kvark zaryadi +⅔, pastki kvarkniki −⅓, shuning uchun uud +⅔ + ⅔ − ⅓ = +1 beradi. Neytron udd, zaryadi nol.',
      h: '+1 chiqishi uchun zaryadlarni qoʻshing.',
    },
  },
  {
    l: 'a-antimatter',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a positron has the same mass as an electron but the opposite charge.',
      e: 'True. Every particle has an antiparticle with the same mass and opposite charge. Positrons are used in PET scanners: they annihilate with electrons to give pairs of gamma rays.',
      h: 'Same mass, opposite charge.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: pozitronning massasi elektronnikiga teng, lekin zaryadi qarama-qarshi.',
      e: 'Rost. Har bir zarraning massasi bir xil va zaryadi qarama-qarshi antizarrasi bor. Pozitronlar PET skanerlarida ishlatiladi: ular elektronlar bilan annigilyatsiyalanib, gamma nurlar juftini beradi.',
      h: 'Bir xil massa, qarama-qarshi zaryad.',
    },
  },
  {
    l: 'a-models',
    t: 'mcq',
    a: 0,
    en: {
      p: 'Engineers still use Newton’s laws, not special relativity, to design cars and bridges. Why is this reasonable?',
      o: ['At everyday speeds, far below the speed of light, the two give the same answers to many decimal places', 'Relativity has been proved wrong', 'Newton’s laws are more accurate at all speeds', 'Relativity only works for light, not for objects'],
      e: 'At 30 m/s, γ differs from 1 by about 5 parts in 10¹⁵. A model is chosen for the situation: Newton is accurate and far simpler where speeds are low.',
      h: 'How big is γ − 1 at road speeds?',
    },
    uz: {
      p: 'Muhandislar avtomobil va koʻpriklarni loyihalashda hamon maxsus nisbiylik nazariyasini emas, Nyuton qonunlarini qoʻllaydi. Nima uchun bu oʻrinli?',
      o: ['Yorugʻlik tezligidan ancha past kundalik tezliklarda ikkalasi koʻp oʻnli xonagacha bir xil javob beradi', 'Nisbiylik nazariyasi notoʻgʻri ekani isbotlangan', 'Nyuton qonunlari barcha tezliklarda aniqroq', 'Nisbiylik nazariyasi jismlar uchun emas, faqat yorugʻlik uchun ishlaydi'],
      e: '30 m/s da γ ning 1 dan farqi taxminan 10¹⁵ dan 5 qism. Model vaziyatga qarab tanlanadi: tezliklar past boʻlgan joyda Nyuton aniq va ancha soddaroq.',
      h: 'Yoʻl tezliklarida γ − 1 qanchalik katta?',
    },
  },
]);
