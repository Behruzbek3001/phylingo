import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Waves unit 3 (oscillations). */
export const CH_WAVES_1 = challengeSet('waves-u3', [
  {
    l: 'w-period',
    t: 'num',
    a: 4,
    u: 'Hz',
    en: {
      p: 'A hummingbird’s wing completes one beat every 0.25 s. What is the frequency of the wing beat?',
      s: ['f = 1 / T', 'f = 1 / 0.25 = 4 Hz'],
      e: 'Frequency is the number of oscillations per second, the reciprocal of the period. Four beats every second is 4 Hz.',
      h: 'f = 1 / T.',
    },
    uz: {
      p: 'Kolibri qanoti har 0.25 s da bitta qoqish qiladi. Qanot qoqishining chastotasi qancha?',
      s: ['f = 1 / T', 'f = 1 / 0.25 = 4 Hz'],
      e: 'Chastota — sekunddagi tebranishlar soni, davrning teskari qiymati. Har sekundda toʻrtta qoqish — 4 Hz.',
      h: 'f = 1 / T.',
    },
  },
  {
    l: 'w-pendulum',
    t: 'num',
    a: 9.87,
    u: 'm/s²',
    practical: true,
    en: {
      p: 'A student finds that a simple pendulum 1.00 m long has a period of 2.00 s. What value of g does this give?',
      s: ['T = 2π √(L / g), so g = 4π² L / T²', 'g = 4π² × 1.00 / 2.00² = 39.5 / 4.00 = 9.87 m/s²'],
      e: 'Timing a pendulum is one of the most accurate school methods for g. Time 20 swings, keep the amplitude small, and measure L to the centre of the bob.',
      h: 'g = 4π² L / T².',
    },
    uz: {
      p: 'Oʻquvchi uzunligi 1.00 m boʻlgan matematik mayatnikning davri 2.00 s ekanini topadi. Bu g ning qanday qiymatini beradi?',
      s: ['T = 2π √(L / g), demak g = 4π² L / T²', 'g = 4π² × 1.00 / 2.00² = 39.5 / 4.00 = 9.87 m/s²'],
      e: 'Mayatnik davrini oʻlchash g ni topishning eng aniq maktab usullaridan biri. 20 ta tebranishni oʻlchang, amplitudani kichik saqlang va L ni sharcha markazigacha oʻlchang.',
      h: 'g = 4π² L / T².',
    },
  },
  {
    l: 'w-shm',
    t: 'num',
    a: 0.785,
    u: 's',
    practical: true,
    en: {
      p: 'A 0.25 kg mass hangs on a spring with k = 16 N/m in the lab and is set bouncing. What period should you measure?',
      s: ['T = 2π √(m / k) = 2π √(0.25 / 16)', 'T = 2π × 0.125 = 0.785 s'],
      e: 'The period of a mass on a spring depends only on the mass and the stiffness, not on the amplitude or on g.',
      h: 'T = 2π √(m / k).',
    },
    uz: {
      p: 'Laboratoriyada bikrligi k = 16 N/m boʻlgan prujinaga 0.25 kg yuk osilib, tebrantiriladi. Qanday davrni oʻlchashingiz kerak?',
      s: ['T = 2π √(m / k) = 2π √(0.25 / 16)', 'T = 2π × 0.125 = 0.785 s'],
      e: 'Prujinadagi yukning tebranish davri faqat massa va bikrlikka bogʻliq, amplituda yoki g ga bogʻliq emas.',
      h: 'T = 2π √(m / k).',
    },
  },
  {
    l: 'w-max-speed',
    t: 'num',
    a: 0.628,
    u: 'm/s',
    en: {
      p: 'An object oscillates in simple harmonic motion with amplitude 0.050 m and frequency 2.0 Hz. What is its maximum speed?',
      s: ['v_max = ω A = 2π f A', 'v_max = 2π × 2.0 × 0.050 = 0.628 m/s'],
      e: 'The object moves fastest as it passes through the equilibrium position, where all the energy is kinetic.',
      h: 'v_max = 2π f A.',
    },
    uz: {
      p: 'Jism amplitudasi 0.050 m va chastotasi 2.0 Hz boʻlgan garmonik tebranish qilmoqda. Uning eng katta tezligi qancha?',
      s: ['v_max = ω A = 2π f A', 'v_max = 2π × 2.0 × 0.050 = 0.628 m/s'],
      e: 'Jism muvozanat vaziyatidan oʻtayotganda eng tez harakatlanadi, u yerda butun energiya kinetik boʻladi.',
      h: 'v_max = 2π f A.',
    },
  },
  {
    l: 'w-damping',
    t: 'mcq',
    a: 0,
    en: {
      p: 'Why are car suspensions fitted with shock absorbers?',
      o: ['To damp the oscillations so the car stops bouncing quickly after a bump', 'To make the car bounce higher', 'To increase the natural frequency to infinity', 'To store the energy of each bump for later'],
      e: 'Shock absorbers turn the energy of the oscillation into heat, so the car settles after one or two small movements instead of bouncing for a long time.',
      h: 'Damping removes energy.',
    },
    uz: {
      p: 'Nima uchun avtomobil osmasiga amortizatorlar oʻrnatiladi?',
      o: ['Tebranishlarni soʻndirib, chuqurlikdan keyin avtomobil tezda sakrashdan toʻxtashi uchun', 'Avtomobil balandroq sakrashi uchun', 'Xususiy chastotani cheksiz oshirish uchun', 'Har bir chuqurlik energiyasini keyinroq uchun saqlash uchun'],
      e: 'Amortizatorlar tebranish energiyasini issiqlikka aylantiradi, shuning uchun avtomobil uzoq sakrab turish oʻrniga bir-ikki kichik harakatdan keyin tinchlanadi.',
      h: 'Soʻndirish energiyani olib ketadi.',
    },
  },
  {
    l: 'w-resonance',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a system driven by a periodic force oscillates with the largest amplitude when the driving frequency equals its natural frequency.',
      e: 'True. That is resonance: energy is fed in at just the right moment each cycle. It is used in radios and microwave ovens, and must be avoided in bridges and buildings.',
      h: 'This is resonance.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: davriy kuch bilan majburlangan tizim majburlovchi chastota uning xususiy chastotasiga teng boʻlganda eng katta amplituda bilan tebranadi.',
      e: 'Rost. Bu rezonans: energiya har bir siklda aynan kerakli paytda beriladi. U radio va mikrotoʻlqinli pechlarda ishlatiladi, koʻprik va binolarda esa undan qochish kerak.',
      h: 'Bu rezonans.',
    },
  },
  {
    l: 'w-shm-energy',
    t: 'mcq',
    a: 2,
    en: {
      p: 'A pendulum swings without friction. Where is its kinetic energy greatest?',
      o: ['At either end of the swing', 'Halfway between the end and the middle', 'At the lowest point, the middle of the swing', 'It is the same everywhere'],
      e: 'At the lowest point all the energy is kinetic and the speed is greatest. At the ends the bob stops for an instant and all the energy is potential.',
      h: 'Where is it moving fastest?',
    },
    uz: {
      p: 'Mayatnik ishqalanishsiz tebranmoqda. Uning kinetik energiyasi qayerda eng katta?',
      o: ['Tebranishning ikki chekkasida', 'Chekka va oʻrta orasidagi yarim yoʻlda', 'Eng past nuqtada, tebranish oʻrtasida', 'Hamma joyda bir xil'],
      e: 'Eng past nuqtada butun energiya kinetik va tezlik eng katta. Chekkalarda sharcha bir lahza toʻxtaydi va butun energiya potensial boʻladi.',
      h: 'U qayerda eng tez harakatlanadi?',
    },
  },
]);
