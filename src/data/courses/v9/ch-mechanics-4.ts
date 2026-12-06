import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, momentum and circular motion/gravitation. */
export const CH_MECHANICS_4 = [
  ...challengeSet('mechanics-u8', [
    {
      l: 'm-momentum',
      t: 'num',
      a: 2.4,
      u: 'kg m/s',
      en: {
        p: 'What is the momentum of a 0.060 kg tennis ball travelling at 40 m/s?',
        s: ['p = m v', 'p = 0.060 × 40 = 2.4 kg m/s'],
        e: 'Momentum is mass times velocity, so it has a direction. A light ball can carry a lot of momentum if it is fast.',
        h: 'p = m v.',
      },
      uz: {
        p: '40 m/s tezlikda uchayotgan 0.060 kg tennis toʻpining impulsi qancha?',
        s: ['p = m v', 'p = 0.060 × 40 = 2.4 kg m/s'],
        e: 'Impuls massa va tezlik koʻpaytmasi, shuning uchun uning yoʻnalishi bor. Yengil toʻp tez boʻlsa, katta impulsga ega boʻlishi mumkin.',
        h: 'p = m v.',
      },
    },
    {
      l: 'm-impulse',
      t: 'num',
      a: 600,
      u: 'N',
      en: {
        p: 'A 0.45 kg football at rest is kicked to 20 m/s. The boot is in contact with the ball for 0.015 s. What is the average force on the ball?',
        s: ['Change in momentum = 0.45 × 20 = 9.0 kg m/s', 'F = Δp / Δt = 9.0 / 0.015 = 600 N'],
        e: 'Force equals rate of change of momentum. The contact time is so short that the force is large, about the weight of a 60 kg person.',
        h: 'F = Δp ÷ Δt.',
      },
      uz: {
        p: 'Tinch turgan 0.45 kg futbol toʻpi tepilib, 20 m/s tezlik oladi. Butsa toʻpga 0.015 s tegib turadi. Toʻpga taʼsir qilgan oʻrtacha kuch qancha?',
        s: ['Impuls oʻzgarishi = 0.45 × 20 = 9.0 kg m/s', 'F = Δp / Δt = 9.0 / 0.015 = 600 N'],
        e: 'Kuch impulsning oʻzgarish tezligiga teng. Tegish vaqti juda qisqa boʻlgani uchun kuch katta, taxminan 60 kg odamning ogʻirligicha.',
        h: 'F = Δp ÷ Δt.',
      },
    },
    {
      l: 'm-conserve-momentum',
      t: 'num',
      a: 1.5,
      u: 'm/s',
      practical: true,
      en: {
        p: 'On an air track a 0.20 kg glider moving at 3.0 m/s hits a stationary 0.20 kg glider and they stick together with Velcro. Light gates time the joined pair. What speed should they show?',
        s: ['Momentum before = 0.20 × 3.0 = 0.60 kg m/s', 'After: (0.20 + 0.20) v = 0.60, so v = 0.60 / 0.40 = 1.5 m/s'],
        e: 'Total momentum is conserved in a collision when no outside force acts. The air track removes friction so the measurement matches the prediction closely.',
        h: 'Momentum before = momentum after.',
      },
      uz: {
        p: 'Havo yoʻlagida 3.0 m/s tezlikdagi 0.20 kg aravacha tinch turgan 0.20 kg aravachaga urilib, ular yopishqoq tasma bilan birlashib qoladi. Yorugʻlik darvozalari birlashgan juftlikni oʻlchaydi. Ular qanday tezlikni koʻrsatishi kerak?',
        s: ['Toʻqnashuvdan oldingi impuls = 0.20 × 3.0 = 0.60 kg m/s', 'Keyin: (0.20 + 0.20) v = 0.60, demak v = 0.60 / 0.40 = 1.5 m/s'],
        e: 'Tashqi kuch taʼsir qilmasa, toʻqnashuvda umumiy impuls saqlanadi. Havo yoʻlagi ishqalanishni yoʻqotadi, shuning uchun oʻlchash bashoratga juda yaqin chiqadi.',
        h: 'Oldingi impuls = keyingi impuls.',
      },
    },
    {
      l: 'm-elastic',
      t: 'mcq',
      a: 1,
      en: {
        p: 'In which collision is kinetic energy conserved as well as momentum?',
        o: ['Two cars crumpling together', 'Two snooker balls bouncing apart with almost no sound or damage', 'A lump of clay hitting the floor', 'A bullet sticking into a block of wood'],
        e: 'An elastic collision keeps the total kinetic energy. Snooker balls come close; in the others kinetic energy turns into heat, sound and deformation (inelastic). Momentum is conserved in all of them.',
        h: 'Elastic = no kinetic energy lost.',
      },
      uz: {
        p: 'Qaysi toʻqnashuvda impuls bilan birga kinetik energiya ham saqlanadi?',
        o: ['Ikki avtomobilning ezilib bir-biriga yopishishi', 'Ikki bilyard sharining deyarli tovushsiz va shikastsiz bir-biridan qaytishi', 'Loy boʻlagining polga urilishi', 'Oʻqning yogʻoch brusokka kirib qolishi'],
        e: 'Elastik toʻqnashuvda umumiy kinetik energiya saqlanadi. Bilyard sharlari bunga yaqin; qolganlarida kinetik energiya issiqlik, tovush va deformatsiyaga aylanadi (noelastik). Impuls ularning hammasida saqlanadi.',
        h: 'Elastik = kinetik energiya yoʻqolmaydi.',
      },
    },
    {
      l: 'm-collisions-1d',
      t: 'num',
      a: -0.5,
      u: 'm/s',
      en: {
        p: 'A 60 kg skater at rest pushes away a 30 kg friend, who glides off at +1.0 m/s. What is the first skater’s velocity?',
        s: ['Total momentum before = 0', '0 = 30 × 1.0 + 60 v, so v = −30 / 60 = −0.5 m/s'],
        e: 'They start with zero momentum, so afterwards their momenta are equal and opposite. The heavier skater moves off more slowly, in the opposite direction.',
        h: 'Start with zero total momentum.',
      },
      uz: {
        p: 'Tinch turgan 60 kg konkichi 30 kg doʻstini itarib yuboradi, u +1.0 m/s tezlik bilan sirpanib ketadi. Birinchi konkichining tezligi qancha?',
        s: ['Oldingi umumiy impuls = 0', '0 = 30 × 1.0 + 60 v, demak v = −30 / 60 = −0.5 m/s'],
        e: 'Ular nol impuls bilan boshlaydi, shuning uchun keyin impulslari teng va qarama-qarshi. Ogʻirroq konkichi sekinroq, qarama-qarshi tomonga harakatlanadi.',
        h: 'Umumiy impuls noldan boshlanadi.',
      },
    },
    {
      l: 'm-impulse',
      t: 'mcq',
      a: 3,
      practical: true,
      en: {
        p: 'In an egg-drop test, an egg survives a fall onto a thick foam pad but breaks on the floor. Why?',
        o: ['The foam reduces the egg’s change in momentum', 'The foam makes the egg lighter', 'The foam increases the egg’s speed', 'The foam makes the stopping time longer, so the force is smaller'],
        e: 'The change in momentum is the same either way, but the foam spreads it over a longer time, so F = Δp / Δt is smaller. Car crumple zones and airbags work the same way.',
        h: 'Same Δp, longer Δt.',
      },
      uz: {
        p: 'Tuxum tashlash sinovida tuxum qalin koʻpik toʻshakka tushganda butun qoladi, polga tushganda esa sinadi. Nima uchun?',
        o: ['Koʻpik tuxumning impuls oʻzgarishini kamaytiradi', 'Koʻpik tuxumni yengilroq qiladi', 'Koʻpik tuxum tezligini oshiradi', 'Koʻpik toʻxtash vaqtini uzaytiradi, shuning uchun kuch kichikroq'],
        e: 'Impuls oʻzgarishi ikkala holatda bir xil, lekin koʻpik uni uzoqroq vaqtga taqsimlaydi, shuning uchun F = Δp / Δt kichikroq. Avtomobillarning ezilish zonalari va havo yostiqlari ham shunday ishlaydi.',
        h: 'Bir xil Δp, uzunroq Δt.',
      },
    },
    {
      l: 'm-momentum-2d',
      t: 'num',
      a: 5,
      u: 'kg m/s',
      en: {
        p: 'After an explosion, one fragment has momentum 3 kg m/s east and another 4 kg m/s north. A third fragment flies off. The object was at rest. What is the size of the third fragment’s momentum?',
        s: ['Total momentum must stay zero', 'Third fragment cancels √(3² + 4²) = √25 = 5 kg m/s'],
        e: 'Momentum is conserved as a vector. The third piece must carry 5 kg m/s pointing south-west to make the total zero.',
        h: 'Add the first two as vectors.',
      },
      uz: {
        p: 'Portlashdan keyin bitta boʻlakning impulsi sharqqa 3 kg m/s, boshqasiniki shimolga 4 kg m/s. Uchinchi boʻlak ham uchib ketadi. Jism dastlab tinch turgan edi. Uchinchi boʻlak impulsining kattaligi qancha?',
        s: ['Umumiy impuls nol boʻlib qolishi kerak', 'Uchinchi boʻlak √(3² + 4²) = √25 = 5 kg m/s ni yoʻqqa chiqaradi'],
        e: 'Impuls vektor sifatida saqlanadi. Yigʻindi nol boʻlishi uchun uchinchi boʻlak janubi-gʻarbga yoʻnalgan 5 kg m/s impulsga ega boʻlishi kerak.',
        h: 'Dastlabki ikkitasini vektor sifatida qoʻshing.',
      },
    },
  ]),
];
