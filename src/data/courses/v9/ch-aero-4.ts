import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Aerospace unit 4 (space missions). */
export const CH_AERO_4 = challengeSet('aerospace-u4', [
  {
    l: 'x-artificial-gravity',
    t: 'num',
    a: 20.1,
    u: 's',
    en: {
      p: 'A ring-shaped space station of radius 100 m spins to give 9.8 m/s² at its rim. How long does one rotation take?',
      s: ['a = ω² r, so ω = √(9.8 / 100) = 0.313 rad/s', 'T = 2π / ω = 6.28 / 0.313 = 20.1 s'],
      e: 'The floor of the ring pushes the crew towards the centre, providing the centripetal force they feel as weight. A smaller ring would have to spin faster, which can cause dizziness.',
      h: 'a = ω² r, then T = 2π / ω.',
    },
    uz: {
      p: 'Radiusi 100 m boʻlgan halqasimon kosmik stansiya chetida 9.8 m/s² hosil qilish uchun aylanadi. Bitta aylanish qancha vaqt oladi?',
      s: ['a = ω² r, demak ω = √(9.8 / 100) = 0.313 rad/s', 'T = 2π / ω = 6.28 / 0.313 = 20.1 s'],
      e: 'Halqa poli ekipajni markaz tomon itaradi va ular ogʻirlik sifatida sezadigan markazga intilma kuchni beradi. Kichikroq halqa tezroq aylanishi kerak boʻlardi, bu bosh aylanishiga olib kelishi mumkin.',
      h: 'a = ω² r, soʻng T = 2π / ω.',
    },
  },
  {
    l: 'x-weightless',
    t: 'mcq',
    a: 1,
    en: {
      p: 'Why do astronauts float inside a spacecraft orbiting the Earth?',
      o: ['There is no gravity in space', 'They and the spacecraft are falling around the Earth together, so nothing pushes on them', 'The spacecraft’s engines cancel gravity', 'The air inside the spacecraft holds them up'],
      e: 'Gravity at orbital height is still about 90 % of its surface value. Everything in the craft is in free fall at the same rate, so the floor does not push on the crew: they feel weightless.',
      h: 'Free fall, together.',
    },
    uz: {
      p: 'Nima uchun Yer atrofida aylanayotgan kosmik kema ichida kosmonavtlar suzib yuradi?',
      o: ['Koinotda tortishish yoʻq', 'Ular va kema birga Yer atrofida tushmoqda, shuning uchun ularga hech narsa bosim bermaydi', 'Kema dvigatellari tortishishni yoʻqqa chiqaradi', 'Kema ichidagi havo ularni ushlab turadi'],
      e: 'Orbita balandligida tortishish hamon sirtdagining taxminan 90 % i. Kemadagi hamma narsa bir xil tezlanish bilan erkin tushmoqda, shuning uchun pol ekipajga bosim bermaydi: ular vaznsizlikni sezadi.',
      h: 'Birga erkin tushish.',
    },
  },
  {
    l: 'x-reentry',
    t: 'num',
    a: 2.81e10,
    u: 'J',
    en: {
      p: 'A 1000 kg capsule re-enters the atmosphere at 7500 m/s. How much kinetic energy must be removed, mostly as heat, to slow it almost to rest?',
      s: ['KE = ½ m v² = ½ × 1000 × 7500²', 'KE = 2.81 × 10¹⁰ J'],
      e: 'That is roughly the energy in 700 litres of petrol. A heat shield that chars and flakes away (ablation) carries much of this heat off.',
      h: 'KE = ½ m v².',
    },
    uz: {
      p: '1000 kg kapsula atmosferaga 7500 m/s tezlik bilan qaytib kiradi. Uni deyarli toʻxtatish uchun qancha kinetik energiya, asosan issiqlik sifatida, olib tashlanishi kerak?',
      s: ['KE = ½ m v² = ½ × 1000 × 7500²', 'KE = 2.81 × 10¹⁰ J'],
      e: 'Bu taxminan 700 litr benzindagi energiyaga teng. Kuyib, qatlam-qatlam koʻchib tushadigan issiqlik himoya qobigʻi (ablyatsiya) bu issiqlikning katta qismini olib ketadi.',
      h: 'KE = ½ m v².',
    },
  },
  {
    l: 'x-mars-landing',
    t: 'num',
    a: 12.5,
    u: 'min',
    practical: true,
    en: {
      p: 'Mission control sends a command to a Mars lander when Mars is 2.25 × 10¹¹ m from Earth. Radio waves travel at 3.0 × 10⁸ m/s. How many minutes does the signal take to arrive?',
      s: ['t = d / c = 2.25 × 10¹¹ / 3.0 × 10⁸ = 750 s', 't = 750 / 60 = 12.5 min'],
      e: 'The whole landing takes about 7 minutes, shorter than the signal delay, so the lander must land itself automatically. Controllers only learn the result afterwards.',
      h: 't = d / c, then convert to minutes.',
    },
    uz: {
      p: 'Mars Yerdan 2.25 × 10¹¹ m uzoqlikda boʻlganda boshqaruv markazi Marsdagi qoʻnuvchi apparatga buyruq yuboradi. Radiotoʻlqinlar 3.0 × 10⁸ m/s tezlikda tarqaladi. Signal necha minutda yetib boradi?',
      s: ['t = d / c = 2.25 × 10¹¹ / 3.0 × 10⁸ = 750 s', 't = 750 / 60 = 12.5 min'],
      e: 'Butun qoʻnish taxminan 7 minut davom etadi, bu signal kechikishidan qisqa, shuning uchun apparat oʻzi avtomatik qoʻnishi kerak. Boshqaruvchilar natijani faqat keyin bilib oladi.',
      h: 't = d / c, soʻng minutga oʻtkazing.',
    },
  },
  {
    l: 'x-solar-sails',
    t: 'num',
    a: 9.07e-4,
    u: 'N',
    en: {
      p: 'A perfectly reflecting solar sail of area 100 m² faces the Sun near the Earth, where sunlight has an intensity of 1360 W/m². Taking c = 3.0 × 10⁸ m/s, what force does the light exert?',
      s: ['For a reflecting sail F = 2 I A / c', 'F = 2 × 1360 × 100 / 3.0 × 10⁸ = 9.07 × 10⁻⁴ N'],
      e: 'Reflection doubles the momentum change of each photon. The force is tiny, but it never stops, so over months a light sail can build up a large speed.',
      h: 'F = 2 I A / c.',
    },
    uz: {
      p: 'Yuzasi 100 m² boʻlgan mukammal qaytaruvchi quyosh yelkani Yer yaqinida Quyoshga qaragan, u yerda quyosh nuri intensivligi 1360 W/m². c = 3.0 × 10⁸ m/s deb olsak, yorugʻlik qanday kuch bilan bosadi?',
      s: ['Qaytaruvchi yelkan uchun F = 2 I A / c', 'F = 2 × 1360 × 100 / 3.0 × 10⁸ = 9.07 × 10⁻⁴ N'],
      e: 'Qaytish har bir foton impulsining oʻzgarishini ikki baravar oshiradi. Kuch juda kichik, lekin hech qachon toʻxtamaydi, shuning uchun oylar davomida yengil yelkan katta tezlikka erisha oladi.',
      h: 'F = 2 I A / c.',
    },
  },
  {
    l: 'x-life-support',
    t: 'num',
    a: 75.6,
    u: 'kg',
    practical: true,
    en: {
      p: 'Planning the supplies for a mission, you allow 0.84 kg of oxygen per astronaut per day. How much oxygen is needed for 3 astronauts on a 30-day mission?',
      s: ['Oxygen = 0.84 × 3 × 30', '= 75.6 kg'],
      e: 'Long missions recycle oxygen from water and carbon dioxide instead, because carrying everything would make the spacecraft far too heavy.',
      h: 'Rate × people × days.',
    },
    uz: {
      p: 'Missiya uchun zaxiralarni rejalashtirayotib, siz har bir kosmonavtga kuniga 0.84 kg kislorod ajratasiz. 30 kunlik missiyadagi 3 kosmonavt uchun qancha kislorod kerak?',
      s: ['Kislorod = 0.84 × 3 × 30', '= 75.6 kg'],
      e: 'Uzoq missiyalarda kislorod suv va karbonat angidriddan qayta ishlab olinadi, chunki hamma narsani olib ketish kemani haddan tashqari ogʻir qilardi.',
      h: 'Sarf × odamlar × kunlar.',
    },
  },
  {
    l: 'x-space-telescopes',
    t: 'mcq',
    a: 3,
    en: {
      p: 'Why are some telescopes, such as X-ray telescopes, placed in space rather than on a mountain top?',
      o: ['Space is closer to the stars', 'There is more light in space', 'It is cheaper to build in space', 'The atmosphere absorbs X-rays and much of the infrared and ultraviolet, and it blurs images'],
      e: 'X-rays never reach the ground, and moving air makes stars twinkle. Above the atmosphere a telescope sees every wavelength clearly.',
      h: 'What does the atmosphere do to light?',
    },
    uz: {
      p: 'Nima uchun rentgen teleskoplari kabi baʼzi teleskoplar togʻ choʻqqisiga emas, koinotga joylashtiriladi?',
      o: ['Koinot yulduzlarga yaqinroq', 'Koinotda yorugʻlik koʻproq', 'Koinotda qurish arzonroq', 'Atmosfera rentgen nurlarini hamda infraqizil va ultrabinafsha nurlarning koʻp qismini yutadi va tasvirlarni xiralashtiradi'],
      e: 'Rentgen nurlari yerga hech qachon yetib kelmaydi, harakatlanayotgan havo esa yulduzlarni miltillatadi. Atmosferadan yuqorida teleskop barcha toʻlqin uzunliklarini aniq koʻradi.',
      h: 'Atmosfera yorugʻlikka nima qiladi?',
    },
  },
  {
    l: 'x-space-debris',
    t: 'num',
    a: 50000,
    u: 'J',
    en: {
      p: 'A 1.0 g fragment of space debris hits a satellite at a relative speed of 10 km/s. How much kinetic energy does it carry?',
      s: ['KE = ½ m v² = ½ × 0.0010 × (10 000)²', 'KE = 50 000 J'],
      e: 'That is more than a car moving at 30 km/h, packed into a fragment smaller than a pea. This is why debris is tracked and spacecraft carry shielding.',
      h: 'Convert to kg and m/s first.',
    },
    uz: {
      p: '1.0 g kosmik chiqindi boʻlagi sunʼiy yoʻldoshga 10 km/s nisbiy tezlik bilan uriladi. U qancha kinetik energiya tashiydi?',
      s: ['KE = ½ m v² = ½ × 0.0010 × (10 000)²', 'KE = 50 000 J'],
      e: 'Bu 30 km/h tezlikdagi avtomobildan koʻproq, u esa noʻxatdan kichik boʻlakka jamlangan. Shuning uchun chiqindilar kuzatib boriladi va kemalarda himoya qatlami boʻladi.',
      h: 'Avval kg va m/s ga oʻtkazing.',
    },
  },
]);
