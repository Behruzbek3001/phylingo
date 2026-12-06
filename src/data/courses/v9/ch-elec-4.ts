import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Electricity unit 4 (circuits). */
export const CH_ELEC_4 = challengeSet('electricity-u4', [
  {
    l: 'e-equivalent',
    t: 'num',
    a: 2,
    u: 'Ω',
    en: {
      p: 'A 6.0 Ω resistor and a 3.0 Ω resistor are connected in parallel. What is their combined resistance?',
      s: ['1/R = 1/6.0 + 1/3.0 = 1/6.0 + 2/6.0 = 3/6.0', 'R = 6.0 / 3 = 2 Ω'],
      e: 'Adding a parallel path gives the current another way through, so the total resistance is always less than the smallest resistor.',
      h: 'Add the reciprocals.',
    },
    uz: {
      p: '6.0 Ω va 3.0 Ω rezistorlar parallel ulangan. Ularning umumiy qarshiligi qancha?',
      s: ['1/R = 1/6.0 + 1/3.0 = 1/6.0 + 2/6.0 = 3/6.0', 'R = 6.0 / 3 = 2 Ω'],
      e: 'Parallel tarmoq qoʻshish tokka yana bir yoʻl ochadi, shuning uchun umumiy qarshilik doim eng kichik rezistordan ham kichik.',
      h: 'Teskari qiymatlarni qoʻshing.',
    },
  },
  {
    l: 'e-circuits',
    t: 'num',
    a: 0.5,
    u: 'A',
    en: {
      p: 'A 4.0 Ω resistor and an 8.0 Ω resistor are connected in series to a 6.0 V battery. What current flows?',
      s: ['Total resistance = 4.0 + 8.0 = 12 Ω', 'I = V / R = 6.0 / 12 = 0.5 A'],
      e: 'In series the resistances add and the same current flows through every component.',
      h: 'Series resistances add.',
    },
    uz: {
      p: '4.0 Ω va 8.0 Ω rezistorlar 6.0 V batareyaga ketma-ket ulangan. Qancha tok oqadi?',
      s: ['Umumiy qarshilik = 4.0 + 8.0 = 12 Ω', 'I = V / R = 6.0 / 12 = 0.5 A'],
      e: 'Ketma-ket ulanganda qarshiliklar qoʻshiladi va har bir elementdan bir xil tok oqadi.',
      h: 'Ketma-ket qarshiliklar qoʻshiladi.',
    },
  },
  {
    l: 'e-kvl',
    t: 'num',
    a: 5.5,
    u: 'V',
    practical: true,
    en: {
      p: 'Two resistors are connected in series to a 9.0 V battery. A voltmeter across the first resistor reads 3.5 V. What should it read across the second?',
      s: ['Around the loop the p.d.s add up to the emf (Kirchhoff’s voltage law)', 'V₂ = 9.0 − 3.5 = 5.5 V'],
      e: 'Energy is conserved around a loop: the energy each coulomb gains in the battery is shared between the components.',
      h: 'The p.d.s add up to the battery voltage.',
    },
    uz: {
      p: 'Ikki rezistor 9.0 V batareyaga ketma-ket ulangan. Birinchi rezistorga ulangan voltmetr 3.5 V koʻrsatadi. Ikkinchisida u nimani koʻrsatishi kerak?',
      s: ['Kontur boʻylab kuchlanishlar yigʻindisi EYK ga teng (Kirxgofning kuchlanishlar qonuni)', 'V₂ = 9.0 − 3.5 = 5.5 V'],
      e: 'Kontur boʻylab energiya saqlanadi: har bir kulon batareyada olgan energiya elementlar orasida taqsimlanadi.',
      h: 'Kuchlanishlar yigʻindisi batareya kuchlanishiga teng.',
    },
  },
  {
    l: 'e-kirchhoff',
    t: 'num',
    a: 1.5,
    u: 'A',
    en: {
      p: 'A current of 2.0 A flows into a junction and splits into two branches. One branch carries 0.50 A. What current flows in the other branch?',
      s: ['Current in = current out (Kirchhoff’s current law)', 'I = 2.0 − 0.50 = 1.5 A'],
      e: 'Charge is conserved, so no charge piles up at a junction: whatever flows in must flow out.',
      h: 'Current in = current out.',
    },
    uz: {
      p: 'Tugunga 2.0 A tok kirib, ikki tarmoqqa boʻlinadi. Bitta tarmoqdan 0.50 A oqadi. Ikkinchi tarmoqdan qancha tok oqadi?',
      s: ['Kirayotgan tok = chiqayotgan tok (Kirxgofning toklar qonuni)', 'I = 2.0 − 0.50 = 1.5 A'],
      e: 'Zaryad saqlanadi, shuning uchun tugunda zaryad toʻplanmaydi: nima kirsa, shu chiqishi kerak.',
      h: 'Kirayotgan tok = chiqayotgan tok.',
    },
  },
  {
    l: 'e-measuring',
    t: 'mcq',
    a: 2,
    practical: true,
    en: {
      p: 'You want to measure the current through a lamp and the voltage across it. How should the meters be connected?',
      o: ['Both in series with the lamp', 'Both in parallel with the lamp', 'Ammeter in series, voltmeter in parallel across the lamp', 'Ammeter in parallel, voltmeter in series'],
      e: 'An ammeter must carry the same current as the lamp, so it goes in series. A voltmeter compares the energy per coulomb at two points, so it connects across the lamp.',
      h: 'Current goes through, voltage goes across.',
    },
    uz: {
      p: 'Lampadan oʻtayotgan tokni va undagi kuchlanishni oʻlchamoqchisiz. Asboblarni qanday ulash kerak?',
      o: ['Ikkalasini lampa bilan ketma-ket', 'Ikkalasini lampaga parallel', 'Ampermetrni ketma-ket, voltmetrni lampaga parallel', 'Ampermetrni parallel, voltmetrni ketma-ket'],
      e: 'Ampermetrdan lampadagi bilan bir xil tok oʻtishi kerak, shuning uchun u ketma-ket ulanadi. Voltmetr ikki nuqtadagi kulonga toʻgʻri keladigan energiyani solishtiradi, shuning uchun u lampaning ikki uchiga ulanadi.',
      h: 'Tok ichidan oʻtadi, kuchlanish uchlar orasida oʻlchanadi.',
    },
  },
  {
    l: 'e-domestic',
    t: 'mcq',
    a: 1,
    practical: true,
    en: {
      p: 'A 2300 W kettle runs on 230 V mains. Fuses of 3 A, 13 A and 30 A are available. Which fuse should go in its plug?',
      o: ['3 A', '13 A', '30 A', 'No fuse is needed'],
      e: 'The normal current is P / V = 2300 / 230 = 10 A. The fuse must be a little above that so it does not blow in normal use, but as low as possible to protect the cable: 13 A.',
      h: 'Find the normal current first.',
    },
    uz: {
      p: '2300 W choynak 230 V tarmoqda ishlaydi. 3 A, 13 A va 30 A saqlagichlar bor. Uning vilkasiga qaysi saqlagichni qoʻyish kerak?',
      o: ['3 A', '13 A', '30 A', 'Saqlagich kerak emas'],
      e: 'Odatiy tok P / V = 2300 / 230 = 10 A. Saqlagich oddiy ishlashda kuyib ketmasligi uchun undan biroz katta, lekin kabelni himoya qilish uchun iloji boricha kichik boʻlishi kerak: 13 A.',
      h: 'Avval odatiy tokni toping.',
    },
  },
  {
    l: 'e-ac-rms',
    t: 'num',
    a: 230,
    u: 'V',
    en: {
      p: 'An oscilloscope shows that the mains voltage has a peak value of 325 V. What is its rms value?',
      s: ['V_rms = V₀ / √2', 'V_rms = 325 / 1.414 = 230 V'],
      e: 'The rms value is the steady d.c. voltage that would give the same heating effect. Mains is quoted as 230 V rms, although it peaks at about 325 V.',
      h: 'Divide the peak by √2.',
    },
    uz: {
      p: 'Ossillograf tarmoq kuchlanishining amplituda qiymati 325 V ekanini koʻrsatadi. Uning taʼsir etuvchi (rms) qiymati qancha?',
      s: ['V_rms = V₀ / √2', 'V_rms = 325 / 1.414 = 230 V'],
      e: 'Taʼsir etuvchi qiymat — xuddi shunday issiqlik taʼsirini beradigan oʻzgarmas kuchlanish. Tarmoq kuchlanishi 230 V rms deb aytiladi, garchi u taxminan 325 V gacha yetsa ham.',
      h: 'Amplitudani √2 ga boʻling.',
    },
  },
  {
    l: 'e-transmission',
    t: 'mcq',
    a: 3,
    en: {
      p: 'Why is electricity sent across the country at very high voltages such as 400 kV?',
      o: ['High voltage makes the electricity travel faster', 'High voltage makes the cables lighter', 'Power stations can only produce high voltage', 'For the same power the current is smaller, so much less energy is lost heating the cables'],
      e: 'P = V I, so raising V lowers I for the same power. The heating loss in the cables is I² R, so a tenth of the current wastes only a hundredth of the energy.',
      h: 'Losses depend on I² R.',
    },
    uz: {
      p: 'Nima uchun elektr energiyasi mamlakat boʻylab 400 kV kabi juda yuqori kuchlanishda uzatiladi?',
      o: ['Yuqori kuchlanish elektrni tezroq harakatlantiradi', 'Yuqori kuchlanish kabellarni yengilroq qiladi', 'Elektr stansiyalari faqat yuqori kuchlanish ishlab chiqara oladi', 'Bir xil quvvatda tok kichikroq, shuning uchun kabellarni isitishga ancha kam energiya yoʻqoladi'],
      e: 'P = V I, shuning uchun V ni oshirish bir xil quvvatda I ni kamaytiradi. Kabellardagi issiqlik yoʻqotishi I² R ga teng, shuning uchun oʻndan bir tok energiyaning atigi yuzdan birini isrof qiladi.',
      h: 'Yoʻqotishlar I² R ga bogʻliq.',
    },
  },
]);
