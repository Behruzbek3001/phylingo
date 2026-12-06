import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Aerospace unit 3 (flight). */
export const CH_AERO_1 = challengeSet('aerospace-u3', [
  {
    l: 'x-lift',
    t: 'num',
    a: 12000,
    u: 'N',
    en: {
      p: 'A light aircraft has a wing area of 16 m² and flies at 50 m/s in air of density 1.2 kg/m³ with a lift coefficient of 0.50. What lift do the wings produce?',
      s: ['L = ½ ρ v² S C_L = ½ × 1.2 × 50² × 16 × 0.50', 'L = 12 000 N'],
      e: 'Lift grows with the square of the airspeed, which is why aircraft need a long run to reach take-off speed and must slow down carefully to land.',
      h: 'L = ½ ρ v² S C_L.',
    },
    uz: {
      p: 'Yengil samolyot qanotlarining yuzasi 16 m², u zichligi 1.2 kg/m³ boʻlgan havoda 50 m/s tezlikda, koʻtarish koeffitsiyenti 0.50 bilan uchadi. Qanotlar qanday koʻtarish kuchi hosil qiladi?',
      s: ['L = ½ ρ v² S C_L = ½ × 1.2 × 50² × 16 × 0.50', 'L = 12 000 N'],
      e: 'Koʻtarish kuchi havo tezligining kvadratiga proporsional oʻsadi, shuning uchun samolyotlarga uchish tezligiga yetish uchun uzun yugurish kerak va qoʻnishda ehtiyotkorlik bilan sekinlashishi kerak.',
      h: 'L = ½ ρ v² S C_L.',
    },
  },
  {
    l: 'x-lift',
    t: 'num',
    a: 16,
    u: 'N',
    practical: true,
    en: {
      p: 'In a school wind tunnel, a balance shows that a model wing makes 4.0 N of lift at an air speed of 10 m/s. If the angle stays the same, what lift should it show at 20 m/s?',
      s: ['Lift ∝ v², and the speed has doubled', 'L = 4.0 × 2² = 16 N'],
      e: 'With the same air, wing and angle of attack, lift depends only on v². Plotting lift against v² from several runs should give a straight line through the origin.',
      h: 'Lift ∝ v².',
    },
    uz: {
      p: 'Maktabdagi aerodinamik quvurda tarozi qanot modeli 10 m/s havo tezligida 4.0 N koʻtarish kuchi hosil qilishini koʻrsatadi. Burchak oʻzgarmasa, 20 m/s da u qanday koʻtarish kuchini koʻrsatishi kerak?',
      s: ['Koʻtarish kuchi ∝ v², tezlik esa ikki baravar ortdi', 'L = 4.0 × 2² = 16 N'],
      e: 'Havo, qanot va hujum burchagi bir xil boʻlsa, koʻtarish kuchi faqat v² ga bogʻliq. Bir necha oʻlchashdan koʻtarish kuchining v² ga bogʻliqlik grafigi koordinata boshidan oʻtadigan toʻgʻri chiziq boʻlishi kerak.',
      h: 'Koʻtarish kuchi ∝ v².',
    },
  },
  {
    l: 'x-airspeed',
    t: 'num',
    a: 160,
    u: 'km/h',
    practical: true,
    en: {
      p: 'A pilot planning a flight finds the aircraft will fly at an airspeed of 200 km/h straight into a 40 km/h headwind. What groundspeed should be used to work out the flight time?',
      s: ['Groundspeed = airspeed − headwind', 'Groundspeed = 200 − 40 = 160 km/h'],
      e: 'The aircraft moves through the air at its airspeed, but the air itself moves over the ground. Flight time and fuel are worked out from the groundspeed.',
      h: 'A headwind slows you over the ground.',
    },
    uz: {
      p: 'Parvozni rejalashtirayotgan uchuvchi samolyot 200 km/h havo tezligida toʻgʻri 40 km/h qarshi shamolga qarab uchishini aniqlaydi. Parvoz vaqtini hisoblash uchun qanday yer tezligidan foydalanish kerak?',
      s: ['Yer tezligi = havo tezligi − qarshi shamol', 'Yer tezligi = 200 − 40 = 160 km/h'],
      e: 'Samolyot havo ichida oʻz havo tezligida harakatlanadi, havoning oʻzi esa yer ustida harakatlanadi. Parvoz vaqti va yoqilgʻi yer tezligi boʻyicha hisoblanadi.',
      h: 'Qarshi shamol yer ustidagi tezlikni kamaytiradi.',
    },
  },
  {
    l: 'x-mach',
    t: 'num',
    a: 2,
    u: '',
    en: {
      p: 'A jet flies at 680 m/s where the speed of sound is 340 m/s. What is its Mach number?',
      s: ['Mach number = speed / speed of sound', 'M = 680 / 340 = 2'],
      e: 'Mach 2 means twice the local speed of sound. The speed of sound falls with temperature, so the same speed is a higher Mach number at cold high altitudes.',
      h: 'Speed ÷ speed of sound.',
    },
    uz: {
      p: 'Reaktiv samolyot tovush tezligi 340 m/s boʻlgan joyda 680 m/s tezlikda uchmoqda. Uning Max soni qancha?',
      s: ['Max soni = tezlik / tovush tezligi', 'M = 680 / 340 = 2'],
      e: 'Max 2 mahalliy tovush tezligidan ikki baravar degani. Tovush tezligi harorat bilan kamayadi, shuning uchun sovuq yuqori balandlikda bir xil tezlik kattaroq Max soniga teng.',
      h: 'Tezlik ÷ tovush tezligi.',
    },
  },
  {
    l: 'x-turning',
    t: 'num',
    a: 2,
    u: '',
    en: {
      p: 'An aircraft makes a level turn banked at 60°. What is the load factor (lift divided by weight)?',
      s: ['In a level turn L cos θ = W, so n = L / W = 1 / cos θ', 'n = 1 / cos 60° = 1 / 0.5 = 2'],
      e: 'At 60° of bank the wings must carry twice the weight, so the crew feel “2 g”. That also raises the stalling speed by √2.',
      h: 'n = 1 / cos θ.',
    },
    uz: {
      p: 'Samolyot 60° qiyalik bilan gorizontal burilish qiladi. Yuklanish koeffitsiyenti (koʻtarish kuchining ogʻirlikka nisbati) qancha?',
      s: ['Gorizontal burilishda L cos θ = W, demak n = L / W = 1 / cos θ', 'n = 1 / cos 60° = 1 / 0.5 = 2'],
      e: '60° qiyalikda qanotlar ogʻirlikdan ikki baravar koʻp yuk koʻtarishi kerak, shuning uchun ekipaj “2 g” ni sezadi. Bu oqim uzilishi (stall) tezligini ham √2 marta oshiradi.',
      h: 'n = 1 / cos θ.',
    },
  },
  {
    l: 'x-gliding',
    t: 'num',
    a: 10,
    u: 'km',
    en: {
      p: 'A glider has a glide ratio of 10 : 1 in still air. How far can it glide from a height of 1000 m?',
      s: ['Distance = glide ratio × height', 'Distance = 10 × 1000 m = 10 000 m = 10 km'],
      e: 'The glide ratio equals the lift-to-drag ratio. Modern gliders reach 50 : 1 or more, and rising air (thermals) lets them stay up for hours.',
      h: 'Ratio × height.',
    },
    uz: {
      p: 'Planyorning tinch havodagi sirpanish nisbati 10 : 1. U 1000 m balandlikdan qancha masofaga sirpanib uchishi mumkin?',
      s: ['Masofa = sirpanish nisbati × balandlik', 'Masofa = 10 × 1000 m = 10 000 m = 10 km'],
      e: 'Sirpanish nisbati koʻtarish kuchining qarshilikka nisbatiga teng. Zamonaviy planyorlar 50 : 1 va undan koʻproqqa erishadi, koʻtariluvchi havo (termiklar) esa ularga soatlab havoda turishga imkon beradi.',
      h: 'Nisbat × balandlik.',
    },
  },
  {
    l: 'x-level',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: in steady, level flight at constant speed, lift equals weight and thrust equals drag.',
      e: 'True. Constant velocity means no resultant force, so the four forces balance in pairs. Extra thrust would make the aircraft speed up or climb.',
      h: 'Constant velocity → balanced forces.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: oʻzgarmas tezlikdagi barqaror gorizontal parvozda koʻtarish kuchi ogʻirlikka, tortish kuchi esa qarshilikka teng.',
      e: 'Rost. Oʻzgarmas tezlik teng taʼsir etuvchi kuch yoʻqligini bildiradi, shuning uchun toʻrt kuch juft-juft muvozanatlashadi. Qoʻshimcha tortish kuchi samolyotni tezlashtirar yoki koʻtarardi.',
      h: 'Oʻzgarmas tezlik → muvozanatlashgan kuchlar.',
    },
  },
  {
    l: 'x-stall',
    t: 'mcq',
    a: 1,
    en: {
      p: 'What causes an aircraft wing to stall?',
      o: ['The engine stopping', 'The angle of attack becoming too large, so the airflow separates from the top of the wing', 'Flying too fast', 'Flying through cloud'],
      e: 'Beyond the critical angle of attack (about 15° for many wings) the air can no longer follow the curved upper surface, lift falls sharply and drag rises. A stall has nothing to do with the engine.',
      h: 'Think about the angle of attack.',
    },
    uz: {
      p: 'Samolyot qanotida oqim uzilishiga (stall) nima sabab boʻladi?',
      o: ['Dvigatelning toʻxtashi', 'Hujum burchagining juda kattalashib, havo oqimining qanot ustidan ajralib ketishi', 'Juda tez uchish', 'Bulut orasidan uchish'],
      e: 'Kritik hujum burchagidan keyin (koʻp qanotlar uchun taxminan 15°) havo qanotning egri yuqori sirtiga ergasha olmaydi, koʻtarish kuchi keskin kamayadi va qarshilik ortadi. Oqim uzilishining dvigatelga aloqasi yoʻq.',
      h: 'Hujum burchagi haqida oʻylang.',
    },
  },
]);
