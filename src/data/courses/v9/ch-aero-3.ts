import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Aerospace unit 2 (orbits). */
export const CH_AERO_3 = challengeSet('aerospace-u2', [
  {
    l: 'x-orbital-speed',
    t: 'num',
    a: 7560,
    u: 'm/s',
    en: {
      p: 'A satellite moves in a circular orbit of radius 7.0 × 10⁶ m around the Earth. Taking G M for the Earth as 4.0 × 10¹⁴ m³/s², what is its orbital speed?',
      s: ['v = √(G M / r) = √(4.0 × 10¹⁴ / 7.0 × 10⁶)', 'v = √(5.71 × 10⁷) = 7560 m/s'],
      e: 'Gravity supplies the centripetal force, so G M m / r² = m v² / r and v = √(G M / r). The satellite’s own mass cancels.',
      h: 'v = √(G M / r).',
    },
    uz: {
      p: 'Sunʼiy yoʻldosh Yer atrofida radiusi 7.0 × 10⁶ m boʻlgan aylana orbita boʻylab harakatlanadi. Yer uchun G M = 4.0 × 10¹⁴ m³/s² deb olsak, uning orbital tezligi qancha?',
      s: ['v = √(G M / r) = √(4.0 × 10¹⁴ / 7.0 × 10⁶)', 'v = √(5.71 × 10⁷) = 7560 m/s'],
      e: 'Tortishish markazga intilma kuchni beradi, shuning uchun G M m / r² = m v² / r va v = √(G M / r). Yoʻldoshning oʻz massasi qisqarib ketadi.',
      h: 'v = √(G M / r).',
    },
  },
  {
    l: 'x-gravity-altitude',
    t: 'num',
    a: 8.68,
    u: 'N/kg',
    en: {
      p: 'The International Space Station orbits 400 km above the Earth’s surface. The Earth’s radius is 6400 km and g = 9.8 N/kg at the surface. What is g at the station’s height?',
      s: ['g ∝ 1 / r², with r = 6400 + 400 = 6800 km', 'g = 9.8 × (6400 / 6800)² = 9.8 × 0.886 = 8.68 N/kg'],
      e: 'Gravity is still almost 90 % as strong up there. Astronauts float because they and the station are falling together, not because gravity is missing.',
      h: 'Measure r from the Earth’s centre.',
    },
    uz: {
      p: 'Xalqaro kosmik stansiya Yer sirtidan 400 km balandlikda aylanadi. Yer radiusi 6400 km, sirtda g = 9.8 N/kg. Stansiya balandligida g qancha?',
      s: ['g ∝ 1 / r², bunda r = 6400 + 400 = 6800 km', 'g = 9.8 × (6400 / 6800)² = 9.8 × 0.886 = 8.68 N/kg'],
      e: 'U yerda tortishish hamon deyarli 90 % kuchli. Kosmonavtlar tortishish yoʻqligi uchun emas, ular va stansiya birga tushayotgani uchun suzib yuradi.',
      h: 'r ni Yer markazidan oʻlchang.',
    },
  },
  {
    l: 'x-escape',
    t: 'num',
    a: 2370,
    u: 'm/s',
    en: {
      p: 'For the Moon, G M = 4.9 × 10¹² m³/s² and the radius is 1.74 × 10⁶ m. What is the escape velocity from its surface?',
      s: ['v = √(2 G M / R) = √(2 × 4.9 × 10¹² / 1.74 × 10⁶)', 'v = √(5.63 × 10⁶) = 2370 m/s'],
      e: 'At about 2.4 km/s, escaping the Moon is far easier than escaping the Earth (11.2 km/s), which is why the Apollo lunar modules were so small.',
      h: 'v = √(2 G M / R).',
    },
    uz: {
      p: 'Oy uchun G M = 4.9 × 10¹² m³/s², radiusi 1.74 × 10⁶ m. Uning sirtidan ikkinchi kosmik tezlik qancha?',
      s: ['v = √(2 G M / R) = √(2 × 4.9 × 10¹² / 1.74 × 10⁶)', 'v = √(5.63 × 10⁶) = 2370 m/s'],
      e: 'Taxminan 2.4 km/s boʻlgani uchun Oydan chiqib ketish Yerdan chiqib ketishdan (11.2 km/s) ancha oson, shuning uchun Apollon oy modullari shunchalik kichik edi.',
      h: 'v = √(2 G M / R).',
    },
  },
  {
    l: 'x-weighing-planets',
    t: 'num',
    a: 6.58e24,
    u: 'kg',
    tol: 0.03,
    practical: true,
    en: {
      p: 'Telescope observations show that a moon circles a planet at a radius of 4.0 × 10⁸ m with a period of 2.4 × 10⁶ s. Taking G = 6.67 × 10⁻¹¹ N m² kg⁻², what is the planet’s mass?',
      s: ['M = 4π² r³ / (G T²) = 39.5 × (4.0 × 10⁸)³ / (6.67 × 10⁻¹¹ × (2.4 × 10⁶)²)', 'M = 2.53 × 10²⁷ / 384 = 6.58 × 10²⁴ kg'],
      e: 'Measuring just the radius and period of a moon’s orbit weighs the planet. These numbers are close to the Earth and Moon.',
      h: 'Rearrange G M / r² = 4π² r / T².',
    },
    uz: {
      p: 'Teleskop kuzatuvlari yoʻldosh sayyora atrofida 4.0 × 10⁸ m radius va 2.4 × 10⁶ s davr bilan aylanishini koʻrsatadi. G = 6.67 × 10⁻¹¹ N m² kg⁻² deb olsak, sayyoraning massasi qancha?',
      s: ['M = 4π² r³ / (G T²) = 39.5 × (4.0 × 10⁸)³ / (6.67 × 10⁻¹¹ × (2.4 × 10⁶)²)', 'M = 2.53 × 10²⁷ / 384 = 6.58 × 10²⁴ kg'],
      e: 'Yoʻldosh orbitasining faqat radiusi va davrini oʻlchash sayyorani "tortib" beradi. Bu sonlar Yer va Oynikiga yaqin.',
      h: 'G M / r² = 4π² r / T² ni oʻzgartiring.',
    },
  },
  {
    l: 'x-leo',
    t: 'num',
    a: 90,
    u: 'min',
    practical: true,
    en: {
      p: 'Watching satellite-tracking data for a week, you find the ISS completes 16 orbits every day. What is its orbital period in minutes?',
      s: ['One day = 24 × 60 = 1440 min', 'Period = 1440 / 16 = 90 min'],
      e: 'Low Earth orbit satellites go round in about an hour and a half, so the station can be seen crossing the evening sky several times a week.',
      h: 'Minutes in a day ÷ orbits per day.',
    },
    uz: {
      p: 'Bir hafta davomida sunʼiy yoʻldoshlarni kuzatish maʼlumotlarini koʻrib, siz XKS har kuni 16 ta aylanish qilishini aniqlaysiz. Uning orbital davri necha minut?',
      s: ['Bir kun = 24 × 60 = 1440 min', 'Davr = 1440 / 16 = 90 min'],
      e: 'Past orbitadagi yoʻldoshlar taxminan bir yarim soatda aylanib chiqadi, shuning uchun stansiyaning kechki osmonni kesib oʻtishini haftada bir necha marta koʻrish mumkin.',
      h: 'Kundagi minutlar ÷ kundagi aylanishlar.',
    },
  },
  {
    l: 'x-kepler-laws',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Planet B orbits a star at 4 times the orbital radius of planet A. By Kepler’s third law, how does B’s period compare with A’s?',
      o: ['4 times longer', '2 times longer', '8 times longer', '16 times longer'],
      e: 'T² ∝ r³, so T ∝ r^1.5. With r four times as large, T is 4^1.5 = √64 = 8 times as long.',
      h: 'T² ∝ r³.',
    },
    uz: {
      p: 'B sayyora yulduz atrofida A sayyora orbitasi radiusidan 4 marta katta radius bilan aylanadi. Keplerning uchinchi qonuniga koʻra B ning davri A nikiga nisbatan qanday?',
      o: ['4 marta uzun', '2 marta uzun', '8 marta uzun', '16 marta uzun'],
      e: 'T² ∝ r³, demak T ∝ r^1.5. r toʻrt marta katta boʻlsa, T 4^1.5 = √64 = 8 marta uzun.',
      h: 'T² ∝ r³.',
    },
  },
  {
    l: 'x-geostationary',
    t: 'mcq',
    a: 0,
    en: {
      p: 'Where must a geostationary satellite be placed so that it stays above the same point on the ground?',
      o: ['Above the equator, orbiting eastwards with a period of one day', 'Above the North Pole', 'In any orbit with a period of 12 hours', 'Very close to the Earth, just above the atmosphere'],
      e: 'It must turn with the Earth: same direction, same period (one sidereal day) and over the equator. That fixes its height at about 36 000 km.',
      h: 'It must turn with the Earth.',
    },
    uz: {
      p: 'Geostatsionar yoʻldosh yerning bir nuqtasi ustida turib qolishi uchun qayerda joylashtirilishi kerak?',
      o: ['Ekvator ustida, sharqqa qarab bir kunlik davr bilan aylanadigan qilib', 'Shimoliy qutb ustida', '12 soatlik davrli istalgan orbitada', 'Yerga juda yaqin, atmosferadan biroz yuqorida'],
      e: 'U Yer bilan birga aylanishi kerak: bir xil yoʻnalishda, bir xil davr bilan (bitta yulduz kuni) va ekvator ustida. Bu uning balandligini taxminan 36 000 km da belgilaydi.',
      h: 'U Yer bilan birga aylanishi kerak.',
    },
  },
  {
    l: 'x-orbital-energy',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a satellite in a higher circular orbit moves more slowly than one in a lower orbit.',
      e: 'True. v = √(G M / r) falls as r grows. The higher satellite has more total energy (less negative), but less kinetic energy and more potential energy.',
      h: 'v = √(G M / r).',
    },
    uz: {
      p: 'Rost yoki yolgʻon: balandroq aylana orbitadagi yoʻldosh pastroq orbitadagisidan sekinroq harakatlanadi.',
      e: 'Rost. v = √(G M / r) r ortishi bilan kamayadi. Balandroq yoʻldoshning umumiy energiyasi kattaroq (kamroq manfiy), lekin kinetik energiyasi kamroq va potensial energiyasi koʻproq.',
      h: 'v = √(G M / r).',
    },
  },
]);
