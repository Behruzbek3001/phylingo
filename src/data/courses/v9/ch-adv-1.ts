import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 2 (temperature and heat). */
export const CH_ADV_1 = challengeSet('advanced-u2', [
  {
    l: 'a-specific-heat',
    t: 'num',
    a: 504000,
    u: 'J',
    en: {
      p: 'How much energy is needed to heat 2.0 kg of water from 20 °C to 80 °C? The specific heat capacity of water is 4200 J/(kg °C).',
      s: ['Q = m c ΔT = 2.0 × 4200 × (80 − 20)', 'Q = 504 000 J'],
      e: 'Water has a very high specific heat capacity, which is why it takes so long to boil and why it is used in radiators and hot-water bottles.',
      h: 'Q = m c ΔT.',
    },
    uz: {
      p: '2.0 kg suvni 20 °C dan 80 °C gacha isitish uchun qancha energiya kerak? Suvning solishtirma issiqlik sigʻimi 4200 J/(kg °C).',
      s: ['Q = m c ΔT = 2.0 × 4200 × (80 − 20)', 'Q = 504 000 J'],
      e: 'Suvning solishtirma issiqlik sigʻimi juda katta, shuning uchun u uzoq vaqt qaynaydi va radiatorlar hamda grelkalarda ishlatiladi.',
      h: 'Q = m c ΔT.',
    },
  },
  {
    l: 'a-specific-heat',
    t: 'num',
    a: 909,
    u: 'J/(kg °C)',
    practical: true,
    en: {
      p: 'A 50 W immersion heater warms a 1.0 kg aluminium block for 600 s. A thermometer in the block shows a rise of 33 °C. What value of specific heat capacity does this give?',
      s: ['Energy supplied = P t = 50 × 600 = 30 000 J', 'c = Q / (m ΔT) = 30 000 / (1.0 × 33) = 909 J/(kg °C)'],
      e: 'The accepted value is about 900 J/(kg °C). Wrapping the block in insulation and putting oil in the thermometer hole reduce heat losses and give a closer result.',
      h: 'Energy = power × time, then c = Q / (m ΔT).',
    },
    uz: {
      p: '50 W li suvga botiriladigan isitgich 1.0 kg alyuminiy brusokni 600 s davomida isitadi. Brusokdagi termometr 33 °C ga koʻtarilishni koʻrsatadi. Bu qanday solishtirma issiqlik sigʻimi qiymatini beradi?',
      s: ['Berilgan energiya = P t = 50 × 600 = 30 000 J', 'c = Q / (m ΔT) = 30 000 / (1.0 × 33) = 909 J/(kg °C)'],
      e: 'Qabul qilingan qiymat taxminan 900 J/(kg °C). Brusokni issiqlik izolyatsiyasiga oʻrash va termometr teshigiga moy quyish issiqlik yoʻqotishlarini kamaytirib, yaqinroq natija beradi.',
      h: 'Energiya = quvvat × vaqt, soʻng c = Q / (m ΔT).',
    },
  },
  {
    l: 'a-latent',
    t: 'num',
    a: 1.67e5,
    u: 'J',
    en: {
      p: 'How much energy is needed to melt 0.50 kg of ice at 0 °C? The specific latent heat of fusion of ice is 3.34 × 10⁵ J/kg.',
      s: ['Q = m L', 'Q = 0.50 × 3.34 × 10⁵ = 1.67 × 10⁵ J'],
      e: 'While ice melts its temperature stays at 0 °C: the energy breaks the bonds between molecules instead of making them move faster.',
      h: 'Q = m L.',
    },
    uz: {
      p: '0 °C dagi 0.50 kg muzni eritish uchun qancha energiya kerak? Muzning solishtirma erish issiqligi 3.34 × 10⁵ J/kg.',
      s: ['Q = m L', 'Q = 0.50 × 3.34 × 10⁵ = 1.67 × 10⁵ J'],
      e: 'Muz eriyotganda uning harorati 0 °C da qoladi: energiya molekulalarni tezroq harakatlantirish oʻrniga ular orasidagi bogʻlarni uzadi.',
      h: 'Q = m L.',
    },
  },
  {
    l: 'a-mixtures',
    t: 'num',
    a: 44,
    u: '°C',
    practical: true,
    en: {
      p: 'In an insulated cup you mix 0.20 kg of water at 80 °C with 0.30 kg of water at 20 °C. What final temperature should the thermometer show?',
      s: ['Heat lost by hot water = heat gained by cold water: 0.20 × (80 − T) = 0.30 × (T − 20)', '16 − 0.20 T = 0.30 T − 6, so T = 22 / 0.50 = 44 °C'],
      e: 'With the same liquid the specific heat capacity cancels, so the final temperature is the mass-weighted average. A real result is a little lower because some heat escapes.',
      h: 'Heat lost = heat gained.',
    },
    uz: {
      p: 'Issiqlik izolyatsiyalangan stakanda 80 °C dagi 0.20 kg suvni 20 °C dagi 0.30 kg suv bilan aralashtirasiz. Termometr qanday oxirgi haroratni koʻrsatishi kerak?',
      s: ['Issiq suv bergan issiqlik = sovuq suv olgan issiqlik: 0.20 × (80 − T) = 0.30 × (T − 20)', '16 − 0.20 T = 0.30 T − 6, demak T = 22 / 0.50 = 44 °C'],
      e: 'Bir xil suyuqlikda solishtirma issiqlik sigʻimi qisqarib ketadi, shuning uchun oxirgi harorat massalar bilan tortilgan oʻrtacha qiymatga teng. Haqiqiy natija biroz pastroq, chunki issiqlikning bir qismi chiqib ketadi.',
      h: 'Berilgan issiqlik = olingan issiqlik.',
    },
  },
  {
    l: 'a-thermal-expansion',
    t: 'num',
    a: 7.2e-3,
    u: 'm',
    en: {
      p: 'A steel railway rail is 20 m long. Steel expands by 1.2 × 10⁻⁵ of its length for every 1 °C rise. How much longer is the rail on a day 30 °C warmer?',
      s: ['ΔL = α L ΔT = 1.2 × 10⁻⁵ × 20 × 30', 'ΔL = 7.2 × 10⁻³ m (about 7 mm)'],
      e: 'A few millimetres per rail adds up over a long track, so gaps or special joints are left to stop the rails buckling on hot days.',
      h: 'ΔL = α L ΔT.',
    },
    uz: {
      p: 'Poʻlat temir yoʻl relsining uzunligi 20 m. Poʻlat haroratning har 1 °C ortishida uzunligining 1.2 × 10⁻⁵ qismiga kengayadi. 30 °C issiqroq kunda rels qanchaga uzayadi?',
      s: ['ΔL = α L ΔT = 1.2 × 10⁻⁵ × 20 × 30', 'ΔL = 7.2 × 10⁻³ m (taxminan 7 mm)'],
      e: 'Har bir relsdagi bir necha millimetr uzun yoʻlda yigʻilib qoladi, shuning uchun issiq kunlarda relslar egilib qolmasligi uchun tirqishlar yoki maxsus birikmalar qoldiriladi.',
      h: 'ΔL = α L ΔT.',
    },
  },
  {
    l: 'a-radiation',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Which surface is the best emitter and the best absorber of thermal radiation?',
      o: ['Shiny silver', 'Shiny white', 'Dull (matt) black', 'Polished aluminium'],
      e: 'Dull black surfaces absorb and emit infrared radiation best; shiny surfaces reflect it. That is why solar panels are black and emergency blankets are shiny.',
      h: 'Think of solar panels.',
    },
    uz: {
      p: 'Qaysi sirt issiqlik nurlanishini eng yaxshi chiqaradi va eng yaxshi yutadi?',
      o: ['Yaltiroq kumushrang', 'Yaltiroq oq', 'Xira (mat) qora', 'Silliqlangan alyuminiy'],
      e: 'Xira qora sirtlar infraqizil nurlanishni eng yaxshi yutadi va chiqaradi; yaltiroq sirtlar uni qaytaradi. Shuning uchun quyosh panellari qora, favqulodda yopinchiqlar esa yaltiroq.',
      h: 'Quyosh panellari haqida oʻylang.',
    },
  },
  {
    l: 'a-convection',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a room heater works best near the floor because the air it warms becomes less dense and rises, setting up a convection current round the room.',
      e: 'True. Warm air expands, becomes less dense and rises; cooler, denser air sinks to take its place, so the whole room is gradually warmed.',
      h: 'Warm air rises.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: xona isitgichi pol yaqinida eng yaxshi ishlaydi, chunki u isitgan havo zichligi kamayib, yuqoriga koʻtariladi va xona boʻylab konveksiya oqimini hosil qiladi.',
      e: 'Rost. Iliq havo kengayadi, zichligi kamayadi va koʻtariladi; sovuqroq, zichroq havo uning oʻrniga pastga tushadi, shuning uchun butun xona asta-sekin isiydi.',
      h: 'Iliq havo koʻtariladi.',
    },
  },
]);
