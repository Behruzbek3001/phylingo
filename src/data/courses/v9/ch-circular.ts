import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Circular Motion and Gravitation. */
export const CH_CIRCULAR = challengeSet('advanced-u1', [
  {
    l: 'a-circular',
    t: 'num',
    a: 8,
    u: 'm/s²',
    en: {
      p: 'A car goes round a bend of radius 50 m at 20 m/s. What is its centripetal acceleration?',
      s: ['a = v² / r', 'a = 20² / 50 = 400 / 50 = 8 m/s²'],
      e: 'Even at steady speed the car accelerates towards the centre of the bend. Friction between the tyres and the road provides the force.',
      h: 'a = v² / r.',
    },
    uz: {
      p: 'Avtomobil radiusi 50 m boʻlgan burilishdan 20 m/s tezlikda oʻtadi. Uning markazga intilma tezlanishi qancha?',
      s: ['a = v² / r', 'a = 20² / 50 = 400 / 50 = 8 m/s²'],
      e: 'Tezligi oʻzgarmas boʻlsa ham avtomobil burilish markaziga qarab tezlanadi. Bu kuchni shinalar va yoʻl orasidagi ishqalanish beradi.',
      h: 'a = v² / r.',
    },
  },
  {
    l: 'm-centripetal-force',
    t: 'num',
    a: 1.6,
    u: 'N',
    practical: true,
    en: {
      p: 'In a whirling-bung experiment a 0.050 kg rubber bung is swung in a horizontal circle of radius 0.50 m at 4.0 m/s. What tension must the string provide?',
      s: ['F = m v² / r', 'F = 0.050 × 4.0² / 0.50 = 1.6 N'],
      e: 'The string tension is the centripetal force. In the classroom version, masses hanging on the lower end of the string set this force.',
      h: 'F = m v² / r.',
    },
    uz: {
      p: 'Aylanuvchi tiqin tajribasida 0.050 kg rezina tiqin radiusi 0.50 m boʻlgan gorizontal aylana boʻylab 4.0 m/s tezlikda aylantiriladi. Ip qanday taranglik kuchini berishi kerak?',
      s: ['F = m v² / r', 'F = 0.050 × 4.0² / 0.50 = 1.6 N'],
      e: 'Ipning taranglik kuchi markazga intilma kuchdir. Sinfdagi tajribada bu kuchni ipning pastki uchiga osilgan yuklar belgilaydi.',
      h: 'F = m v² / r.',
    },
  },
  {
    l: 'a-circular',
    t: 'num',
    a: 2,
    u: 's',
    practical: true,
    en: {
      p: 'A student times 10 revolutions of a toy on a turntable as 20 s. The toy is 0.30 m from the centre. What is the period of one revolution?',
      s: ['Period = total time / number of revolutions', 'T = 20 / 10 = 2 s'],
      e: 'Timing many revolutions and dividing reduces the timing error. The speed is then 2π r / T = 2π × 0.30 / 2 ≈ 0.94 m/s.',
      h: 'Time for 10 ÷ 10.',
    },
    uz: {
      p: 'Oʻquvchi aylanuvchi disk ustidagi oʻyinchoqning 10 ta aylanishini 20 s deb oʻlchaydi. Oʻyinchoq markazdan 0.30 m uzoqlikda. Bitta aylanish davri qancha?',
      s: ['Davr = umumiy vaqt / aylanishlar soni', 'T = 20 / 10 = 2 s'],
      e: 'Koʻp aylanishni oʻlchab boʻlish vaqt xatosini kamaytiradi. Shundan keyin tezlik 2π r / T = 2π × 0.30 / 2 ≈ 0.94 m/s.',
      h: '10 ta aylanish vaqti ÷ 10.',
    },
  },
  {
    l: 'a-gravitation',
    t: 'mcq',
    a: 3,
    en: {
      p: 'The distance between two planets is doubled. What happens to the gravitational force between them?',
      o: ['It doubles', 'It halves', 'It stays the same', 'It becomes a quarter of the original'],
      e: 'Newton’s law of gravitation is an inverse-square law: F ∝ 1 / r². Doubling r divides the force by 2² = 4.',
      h: 'F ∝ 1 / r².',
    },
    uz: {
      p: 'Ikki sayyora orasidagi masofa ikki baravar oshiriladi. Ular orasidagi tortishish kuchi qanday oʻzgaradi?',
      o: ['Ikki baravar ortadi', 'Ikki baravar kamayadi', 'Oʻzgarmaydi', 'Dastlabkisining choragiga teng boʻladi'],
      e: 'Nyutonning butun olam tortishish qonuni teskari kvadrat qonunidir: F ∝ 1 / r². r ni ikki baravar oshirish kuchni 2² = 4 ga boʻladi.',
      h: 'F ∝ 1 / r².',
    },
  },
  {
    l: 'm-field-strength',
    t: 'num',
    a: 2.5,
    u: 'N/kg',
    en: {
      p: 'At the Earth’s surface g = 10 N/kg. What is the gravitational field strength at a height of one Earth radius above the surface (twice the distance from the centre)?',
      s: ['g ∝ 1 / r², and r has doubled', 'g = 10 / 2² = 2.5 N/kg'],
      e: 'Field strength falls with the square of the distance from the centre of the planet, not from its surface.',
      h: 'Distance from the centre has doubled.',
    },
    uz: {
      p: 'Yer sirtida g = 10 N/kg. Sirtdan bir Yer radiusi balandlikda (markazdan masofa ikki baravar) tortishish maydoni kuchlanganligi qancha?',
      s: ['g ∝ 1 / r², r esa ikki baravar ortdi', 'g = 10 / 2² = 2.5 N/kg'],
      e: 'Maydon kuchlanganligi sayyora sirtidan emas, uning markazidan boʻlgan masofa kvadratiga teskari proporsional kamayadi.',
      h: 'Markazdan masofa ikki baravar ortdi.',
    },
  },
  {
    l: 'm-centripetal-force',
    t: 'mcq',
    a: 0,
    en: {
      p: 'A ball on a string is whirled in a horizontal circle and the string breaks. Seen from above, which way does the ball move just after?',
      o: ['Along the tangent to the circle at that point', 'Straight outwards, away from the centre', 'Straight towards the centre', 'It keeps going round in the circle'],
      e: 'Once the centripetal force is gone, no resultant horizontal force acts, so the ball carries on in a straight line in the direction it was moving: along the tangent.',
      h: 'Newton’s first law.',
    },
    uz: {
      p: 'Ipga bogʻlangan shar gorizontal aylana boʻylab aylantirilmoqda va ip uziladi. Yuqoridan qaraganda, shar shu zahoti qaysi tomonga harakatlanadi?',
      o: ['Shu nuqtada aylanaga urinma boʻylab', 'Markazdan toʻgʻri tashqariga', 'Toʻgʻri markazga qarab', 'Aylana boʻylab aylanishda davom etadi'],
      e: 'Markazga intilma kuch yoʻqolgach, gorizontal teng taʼsir etuvchi kuch qolmaydi, shuning uchun shar harakatlanayotgan yoʻnalishida toʻgʻri chiziq boʻylab ketadi: urinma boʻylab.',
      h: 'Nyutonning birinchi qonuni.',
    },
  },
  {
    l: 'a-gravitation',
    t: 'spot',
    a: 2,
    en: {
      p: 'A student finds the force between two 100 kg spheres whose centres are 2.0 m apart (G = 6.7 × 10⁻¹¹ N m² kg⁻²). Which line is wrong?',
      lines: ['F = G m₁ m₂ / r²', 'm₁ m₂ = 100 × 100 = 1.0 × 10⁴ kg²', 'r² = 2.0 × 2 = 4.0 m², so F = 6.7 × 10⁻¹¹ × 1.0 × 10⁴ / 2.0', 'F ≈ 1.7 × 10⁻⁷ N'],
      e: 'Line 3 divides by r = 2.0 instead of r² = 4.0. With 4.0 the force is 6.7 × 10⁻⁷ / 4.0 ≈ 1.7 × 10⁻⁷ N, as in line 4.',
      h: 'Check what is in the denominator.',
    },
    uz: {
      p: 'Oʻquvchi markazlari orasidagi masofa 2.0 m boʻlgan ikkita 100 kg shar orasidagi kuchni topadi (G = 6.7 × 10⁻¹¹ N m² kg⁻²). Qaysi qator notoʻgʻri?',
      lines: ['F = G m₁ m₂ / r²', 'm₁ m₂ = 100 × 100 = 1.0 × 10⁴ kg²', 'r² = 2.0 × 2 = 4.0 m², demak F = 6.7 × 10⁻¹¹ × 1.0 × 10⁴ / 2.0', 'F ≈ 1.7 × 10⁻⁷ N'],
      e: '3-qatorda r² = 4.0 ga emas, r = 2.0 ga boʻlingan. 4.0 bilan kuch 6.7 × 10⁻⁷ / 4.0 ≈ 1.7 × 10⁻⁷ N, xuddi 4-qatordagidek.',
      h: 'Maxrajda nima turganini tekshiring.',
    },
  },
]);
