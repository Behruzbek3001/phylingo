import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Electricity unit 3 (fields, potential and capacitors). */
export const CH_ELEC_2 = challengeSet('electricity-u3', [
  {
    l: 'e-uniform-field',
    t: 'num',
    a: 1e4,
    u: 'V/m',
    en: {
      p: 'Two parallel metal plates 0.050 m apart are connected to a 500 V supply. What is the electric field strength between them?',
      s: ['E = V / d', 'E = 500 / 0.050 = 10 000 V/m'],
      e: 'Between parallel plates the field is uniform, so E = V / d everywhere except near the edges. 1 V/m is the same as 1 N/C.',
      h: 'E = V / d.',
    },
    uz: {
      p: 'Bir-biridan 0.050 m uzoqlikdagi ikkita parallel metall plastinka 500 V manbaga ulangan. Ular orasidagi elektr maydon kuchlanganligi qancha?',
      s: ['E = V / d', 'E = 500 / 0.050 = 10 000 V/m'],
      e: 'Parallel plastinkalar orasida maydon bir jinsli, shuning uchun chekkalar yonidan tashqari hamma joyda E = V / d. 1 V/m 1 N/C ga teng.',
      h: 'E = V / d.',
    },
  },
  {
    l: 'e-capacitors',
    t: 'num',
    a: 5.64e-3,
    u: 'C',
    en: {
      p: 'A 470 µF capacitor is charged to 12 V. How much charge does it store?',
      s: ['Q = C V', 'Q = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C'],
      e: 'Capacitance is the charge stored per volt. Doubling the voltage would double the charge.',
      h: 'Q = C V.',
    },
    uz: {
      p: '470 µF kondensator 12 V gacha zaryadlangan. U qancha zaryad saqlaydi?',
      s: ['Q = C V', 'Q = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C'],
      e: 'Sigʻim — bir voltga toʻgʻri keladigan saqlangan zaryad. Kuchlanishni ikki baravar oshirish zaryadni ham ikki baravar oshiradi.',
      h: 'Q = C V.',
    },
  },
  {
    l: 'e-cap-energy',
    t: 'num',
    a: 0.0338,
    u: 'J',
    en: {
      p: 'How much energy is stored in a 470 µF capacitor charged to 12 V?',
      s: ['E = ½ C V²', 'E = ½ × 470 × 10⁻⁶ × 12² = 0.0338 J'],
      e: 'The energy grows with V², so charging the same capacitor to 24 V would store four times as much. Camera flashes store energy this way.',
      h: 'E = ½ C V².',
    },
    uz: {
      p: '12 V gacha zaryadlangan 470 µF kondensatorda qancha energiya saqlanadi?',
      s: ['E = ½ C V²', 'E = ½ × 470 × 10⁻⁶ × 12² = 0.0338 J'],
      e: 'Energiya V² ga proporsional oʻsadi, shuning uchun shu kondensatorni 24 V gacha zaryadlash toʻrt baravar koʻp energiya saqlaydi. Fotoapparat chaqnoqlari energiyani shunday saqlaydi.',
      h: 'E = ½ C V².',
    },
  },
  {
    l: 'e-cap-charging',
    t: 'num',
    a: 1,
    u: 's',
    practical: true,
    en: {
      p: 'In the lab a 100 µF capacitor discharges through a 10 kΩ resistor while you read a voltmeter and a stopwatch. What is the time constant of the circuit?',
      s: ['τ = R C = 10 × 10³ × 100 × 10⁻⁶', 'τ = 1 s'],
      e: 'After one time constant the voltage has fallen to about 37 % of its starting value. A time constant of a few seconds or more is easy to follow with a stopwatch.',
      h: 'τ = R C.',
    },
    uz: {
      p: 'Laboratoriyada 100 µF kondensator 10 kΩ rezistor orqali razryadlanadi, siz esa voltmetr va sekundomerni kuzatasiz. Zanjirning vaqt doimiysi qancha?',
      s: ['τ = R C = 10 × 10³ × 100 × 10⁻⁶', 'τ = 1 s'],
      e: 'Bitta vaqt doimiysidan keyin kuchlanish boshlangʻich qiymatining taxminan 37 % iga tushadi. Bir necha sekund yoki undan uzun vaqt doimiysini sekundomer bilan kuzatish oson.',
      h: 'τ = R C.',
    },
  },
  {
    l: 'e-capacitors',
    t: 'num',
    a: 5e-4,
    u: 'F',
    practical: true,
    en: {
      p: 'To measure an unlabelled capacitor, you charge it to 6.0 V and discharge it through a coulombmeter, which reads 3.0 mC. What is its capacitance?',
      s: ['C = Q / V = 3.0 × 10⁻³ / 6.0', 'C = 5.0 × 10⁻⁴ F (500 µF)'],
      e: 'Measuring the charge for a known voltage gives the capacitance directly. Repeating at several voltages and plotting Q against V gives C as the gradient.',
      h: 'C = Q / V.',
    },
    uz: {
      p: 'Belgisiz kondensatorni oʻlchash uchun siz uni 6.0 V gacha zaryadlab, kulonmetr orqali razryadlaysiz, u 3.0 mC koʻrsatadi. Uning sigʻimi qancha?',
      s: ['C = Q / V = 3.0 × 10⁻³ / 6.0', 'C = 5.0 × 10⁻⁴ F (500 µF)'],
      e: 'Maʼlum kuchlanishdagi zaryadni oʻlchash sigʻimni bevosita beradi. Bir necha kuchlanishda takrorlab, Q ning V ga bogʻliqlik grafigini chizsak, qiyalik C ni beradi.',
      h: 'C = Q / V.',
    },
  },
  {
    l: 'e-pe',
    t: 'num',
    a: 12,
    u: 'J',
    en: {
      p: 'How much energy is transferred when 2.0 C of charge moves through a potential difference of 6.0 V?',
      s: ['W = Q V', 'W = 2.0 × 6.0 = 12 J'],
      e: 'A volt is a joule per coulomb, so each coulomb moving through 6.0 V transfers 6.0 J.',
      h: 'W = Q V.',
    },
    uz: {
      p: '2.0 C zaryad 6.0 V potensiallar farqidan oʻtganda qancha energiya uzatiladi?',
      s: ['W = Q V', 'W = 2.0 × 6.0 = 12 J'],
      e: 'Volt — kulonga toʻgʻri keladigan joul, shuning uchun 6.0 V dan oʻtgan har bir kulon 6.0 J uzatadi.',
      h: 'W = Q V.',
    },
  },
  {
    l: 'e-caps-combo',
    t: 'mcq',
    a: 2,
    en: {
      p: 'A 2.0 µF and a 3.0 µF capacitor are connected in parallel. What is their combined capacitance?',
      o: ['1.2 µF', '2.5 µF', '5.0 µF', '6.0 µF'],
      e: 'In parallel both capacitors have the same voltage and their charges add, so the capacitances add: 2.0 + 3.0 = 5.0 µF. In series it would be 1.2 µF.',
      h: 'Parallel capacitors add.',
    },
    uz: {
      p: '2.0 µF va 3.0 µF kondensatorlar parallel ulangan. Ularning umumiy sigʻimi qancha?',
      o: ['1.2 µF', '2.5 µF', '5.0 µF', '6.0 µF'],
      e: 'Parallel ulanganda ikkala kondensatorning kuchlanishi bir xil, zaryadlari esa qoʻshiladi, shuning uchun sigʻimlar qoʻshiladi: 2.0 + 3.0 = 5.0 µF. Ketma-ket ulanganda 1.2 µF boʻlardi.',
      h: 'Parallel kondensatorlar qoʻshiladi.',
    },
  },
  {
    l: 'e-field-direction',
    t: 'tf',
    a: false,
    en: {
      p: 'True or false: electric field lines can cross each other.',
      e: 'False. At any point the field has only one direction, so two lines through the same point would give two directions at once. Lines start on positive charges and end on negative ones.',
      h: 'One point, one direction.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: elektr maydon chiziqlari bir-biri bilan kesishishi mumkin.',
      e: 'Yolgʻon. Har bir nuqtada maydonning faqat bitta yoʻnalishi bor, bir nuqtadan oʻtgan ikki chiziq esa bir vaqtda ikki yoʻnalishni bildirardi. Chiziqlar musbat zaryadlardan boshlanib, manfiy zaryadlarda tugaydi.',
      h: 'Bitta nuqta, bitta yoʻnalish.',
    },
  },
]);
