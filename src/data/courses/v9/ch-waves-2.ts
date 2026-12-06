import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Waves unit 1 (wave basics). */
export const CH_WAVES_2 = challengeSet('waves-u1', [
  {
    l: 'w-speed',
    t: 'num',
    a: 343,
    u: 'm/s',
    en: {
      p: 'A tuning fork of frequency 440 Hz produces sound of wavelength 0.78 m in air. What is the speed of sound?',
      s: ['v = f λ', 'v = 440 × 0.78 = 343 m/s'],
      e: 'The wave equation v = f λ links speed, frequency and wavelength for every kind of wave. 343 m/s is the speed of sound in air at about 20 °C.',
      h: 'v = f λ.',
    },
    uz: {
      p: 'Chastotasi 440 Hz boʻlgan kamerton havoda toʻlqin uzunligi 0.78 m boʻlgan tovush chiqaradi. Tovush tezligi qancha?',
      s: ['v = f λ', 'v = 440 × 0.78 = 343 m/s'],
      e: 'v = f λ toʻlqin tenglamasi har qanday toʻlqin uchun tezlik, chastota va toʻlqin uzunligini bogʻlaydi. 343 m/s — taxminan 20 °C dagi havoda tovush tezligi.',
      h: 'v = f λ.',
    },
  },
  {
    l: 'w-water-waves',
    t: 'num',
    a: 0.36,
    u: 'm/s',
    practical: true,
    en: {
      p: 'In a ripple tank, a photo shows that 10 wavelengths span 0.30 m. The motor dipper vibrates at 12 Hz. What is the speed of the ripples?',
      s: ['λ = 0.30 / 10 = 0.030 m', 'v = f λ = 12 × 0.030 = 0.36 m/s'],
      e: 'Measuring across many wavelengths and dividing gives a much more precise wavelength than measuring just one. A stroboscope can freeze the pattern to help.',
      h: 'Find one wavelength first.',
    },
    uz: {
      p: 'Toʻlqin vannasida suratda 10 ta toʻlqin uzunligi 0.30 m ni egallashi koʻrinadi. Motorli tebratkich 12 Hz chastotada tebranadi. Toʻlqinchalar tezligi qancha?',
      s: ['λ = 0.30 / 10 = 0.030 m', 'v = f λ = 12 × 0.030 = 0.36 m/s'],
      e: 'Koʻp toʻlqin uzunligini birga oʻlchab boʻlish bittasini oʻlchashdan ancha aniqroq toʻlqin uzunligini beradi. Stroboskop tasvirni toʻxtatib qoʻyib, yordam berishi mumkin.',
      h: 'Avval bitta toʻlqin uzunligini toping.',
    },
  },
  {
    l: 'w-frequency',
    t: 'num',
    a: 3,
    u: 'm',
    en: {
      p: 'A radio station broadcasts at 100 MHz. Radio waves travel at 3.0 × 10⁸ m/s. What is the wavelength?',
      s: ['λ = v / f = 3.0 × 10⁸ / 100 × 10⁶', 'λ = 3 m'],
      e: 'FM radio waves are a few metres long, which is why FM aerials are around a metre in size. Remember that M (mega) means 10⁶.',
      h: 'λ = v / f, with 100 MHz = 1.0 × 10⁸ Hz.',
    },
    uz: {
      p: 'Radiostansiya 100 MHz chastotada eshittiradi. Radiotoʻlqinlar 3.0 × 10⁸ m/s tezlikda tarqaladi. Toʻlqin uzunligi qancha?',
      s: ['λ = v / f = 3.0 × 10⁸ / 100 × 10⁶', 'λ = 3 m'],
      e: 'FM radiotoʻlqinlari bir necha metr uzunlikda, shuning uchun FM antennalari taxminan bir metr oʻlchamda. M (mega) 10⁶ ekanini unutmang.',
      h: 'λ = v / f, bunda 100 MHz = 1.0 × 10⁸ Hz.',
    },
  },
  {
    l: 'w-transverse-long',
    t: 'mcq',
    a: 3,
    en: {
      p: 'Which of these waves is longitudinal?',
      o: ['Light from the Sun', 'Ripples on a pond', 'A wave sent along a rope by shaking it up and down', 'Sound travelling through air'],
      e: 'In a sound wave the air particles vibrate back and forth along the direction the wave travels, making compressions and rarefactions. The others vibrate at right angles to the direction of travel.',
      h: 'Vibrations along the direction of travel.',
    },
    uz: {
      p: 'Quyidagi toʻlqinlardan qaysi biri boʻylama?',
      o: ['Quyosh yorugʻligi', 'Hovuzdagi toʻlqinchalar', 'Arqonni yuqori-pastga silkitib yuborilgan toʻlqin', 'Havoda tarqalayotgan tovush'],
      e: 'Tovush toʻlqinida havo zarralari toʻlqin tarqalish yoʻnalishi boʻylab oldinga-orqaga tebranib, siqilish va siyraklanishlar hosil qiladi. Qolganlari tarqalish yoʻnalishiga perpendikulyar tebranadi.',
      h: 'Tebranishlar tarqalish yoʻnalishi boʻylab.',
    },
  },
  {
    l: 'w-seismic',
    t: 'num',
    a: 168,
    u: 'km',
    tol: 0.03,
    practical: true,
    en: {
      p: 'A seismograph records P waves (6.0 km/s) arriving 20 s before S waves (3.5 km/s) from the same earthquake. How far away was the earthquake?',
      s: ['d / 3.5 − d / 6.0 = 20', 'd × (0.286 − 0.167) = 20, so d = 20 / 0.119 = 168 km'],
      e: 'The faster P waves get further ahead the further they travel, so the delay tells the distance. Three stations together locate the epicentre.',
      h: 'Time for S − time for P = 20 s.',
    },
    uz: {
      p: 'Seysmograf bitta zilziladan P toʻlqinlar (6.0 km/s) S toʻlqinlardan (3.5 km/s) 20 s oldin kelganini qayd etadi. Zilzila qancha uzoqlikda boʻlgan?',
      s: ['d / 3.5 − d / 6.0 = 20', 'd × (0.286 − 0.167) = 20, demak d = 20 / 0.119 = 168 km'],
      e: 'Tezroq P toʻlqinlar qanchalik uzoq yoʻl bossa, shunchalik oldinga oʻtib ketadi, shuning uchun kechikish masofani koʻrsatadi. Uchta stansiya birgalikda episentrni aniqlaydi.',
      h: 'S vaqti − P vaqti = 20 s.',
    },
  },
  {
    l: 'w-intensity',
    t: 'num',
    a: 0.2,
    u: 'W/m²',
    en: {
      p: 'At 2.0 m from a small lamp the light intensity is 0.80 W/m². What is the intensity at 4.0 m?',
      s: ['Intensity ∝ 1 / r², and r has doubled', 'I = 0.80 / 2² = 0.2 W/m²'],
      e: 'The same power spreads over a sphere whose area grows as r², so doubling the distance quarters the intensity.',
      h: 'Inverse-square law.',
    },
    uz: {
      p: 'Kichik chiroqdan 2.0 m uzoqlikda yorugʻlik intensivligi 0.80 W/m². 4.0 m uzoqlikda intensivlik qancha?',
      s: ['Intensivlik ∝ 1 / r², r esa ikki baravar ortdi', 'I = 0.80 / 2² = 0.2 W/m²'],
      e: 'Bir xil quvvat yuzasi r² ga proporsional oʻsadigan sfera boʻylab tarqaladi, shuning uchun masofani ikki baravar oshirish intensivlikni toʻrt baravar kamaytiradi.',
      h: 'Teskari kvadrat qonuni.',
    },
  },
  {
    l: 'w-reflection',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: when a wave reflects from a flat surface, the angle of incidence equals the angle of reflection, both measured from the normal.',
      e: 'True. This law of reflection holds for light, sound and water waves. The angles are measured from the normal, the line at right angles to the surface.',
      h: 'Measure from the normal.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: toʻlqin tekis sirtdan qaytganda tushish burchagi qaytish burchagiga teng, ikkalasi ham normaldan oʻlchanadi.',
      e: 'Rost. Bu qaytish qonuni yorugʻlik, tovush va suv toʻlqinlari uchun bajariladi. Burchaklar normaldan, yaʼni sirtga perpendikulyar chiziqdan oʻlchanadi.',
      h: 'Normaldan oʻlchang.',
    },
  },
]);
