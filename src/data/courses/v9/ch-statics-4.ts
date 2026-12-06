import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Statics unit 5 (beams and combined problems). */
export const CH_STATICS_4 = challengeSet('statics-u5', [
  {
    l: 's-beam-supports',
    t: 'num',
    a: 550,
    u: 'N',
    en: {
      p: 'A uniform beam 4.0 m long weighing 200 N rests on supports at both ends. A 600 N load sits 1.0 m from the left end. What force does the left support provide?',
      s: ['Moments about the left end: R_right × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000, so R_right = 250 N', 'Vertical balance: R_left = 200 + 600 − 250 = 550 N'],
      e: 'Take moments about one support to remove its unknown force, then use the vertical balance for the other. The load is nearer the left end, so the left support carries more.',
      h: 'Moments about one end first.',
    },
    uz: {
      p: 'Uzunligi 4.0 m va ogʻirligi 200 N boʻlgan bir jinsli toʻsin ikki uchidagi tayanchlarda yotibdi. 600 N yuk chap uchdan 1.0 m uzoqlikda turibdi. Chap tayanch qanday kuch beradi?',
      s: ['Chap uchga nisbatan momentlar: R_oʻng × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000, demak R_oʻng = 250 N', 'Vertikal muvozanat: R_chap = 200 + 600 − 250 = 550 N'],
      e: 'Nomaʼlum kuchini yoʻqotish uchun bitta tayanchga nisbatan moment oling, soʻng ikkinchisi uchun vertikal muvozanatdan foydalaning. Yuk chap uchga yaqin, shuning uchun chap tayanch koʻproq yuk koʻtaradi.',
      h: 'Avval bir uchga nisbatan moment oling.',
    },
  },
  {
    l: 's-beam',
    t: 'num',
    a: 3.75,
    u: 'N',
    practical: true,
    en: {
      p: 'A light metre rule hangs level from two newton meters at its 10 cm and 90 cm marks. A 5.0 N weight hangs at the 30 cm mark. What does the newton meter at the 10 cm mark read?',
      s: ['Moments about the 10 cm mark: R₉₀ × 80 = 5.0 × 20, so R₉₀ = 1.25 N', 'R₁₀ = 5.0 − 1.25 = 3.75 N'],
      e: 'This is a quick bench test of the principle of moments: the two readings always add to the load, and the meter nearer the load reads more.',
      h: 'Take moments about one meter.',
    },
    uz: {
      p: 'Yengil metrli chizgʻich 10 cm va 90 cm belgilaridan ikkita dinamometrga gorizontal osilgan. 30 cm belgisiga 5.0 N yuk osilgan. 10 cm belgisidagi dinamometr nimani koʻrsatadi?',
      s: ['10 cm belgisiga nisbatan momentlar: R₉₀ × 80 = 5.0 × 20, demak R₉₀ = 1.25 N', 'R₁₀ = 5.0 − 1.25 = 3.75 N'],
      e: 'Bu momentlar qoidasini stolda tez tekshirish usuli: ikki koʻrsatkich yigʻindisi doim yukka teng, yukka yaqinroq dinamometr koʻproq koʻrsatadi.',
      h: 'Bitta dinamometrga nisbatan moment oling.',
    },
  },
  {
    l: 's-ladder',
    t: 'mcq',
    a: 2,
    en: {
      p: 'A ladder leans against a smooth wall on rough ground. Which force stops the foot of the ladder sliding away from the wall?',
      o: ['The normal force from the wall', 'The weight of the ladder', 'Friction from the ground', 'The normal force from the ground'],
      e: 'A smooth wall can only push horizontally, outwards from the wall. Only friction at the ground can push the foot back towards the wall and balance it.',
      h: 'Which force is horizontal at the foot?',
    },
    uz: {
      p: 'Narvon silliq devorga, gʻadir-budur yerga suyab qoʻyilgan. Qaysi kuch narvon oyogʻining devordan sirpanib ketishiga yoʻl qoʻymaydi?',
      o: ['Devorning normal kuchi', 'Narvonning ogʻirligi', 'Yerning ishqalanish kuchi', 'Yerning normal kuchi'],
      e: 'Silliq devor faqat gorizontal ravishda, devordan tashqariga itara oladi. Oyoqni devor tomonga qaytarib, uni muvozanatlay oladigan yagona kuch — yerdagi ishqalanish.',
      h: 'Oyoqda qaysi kuch gorizontal?',
    },
  },
  {
    l: 's-cantilever',
    t: 'num',
    a: 1800,
    u: 'N m',
    en: {
      p: 'A light diving board 3.0 m long is fixed at one end. A 600 N diver stands at the free end. What moment must the fixing at the wall resist?',
      s: ['Moment = force × distance from the fixed end', 'Moment = 600 × 3.0 = 1800 N m'],
      e: 'A cantilever is held at one end only, so the fixing must supply both an upward force and a large opposing moment. That is why the fixed end is the most stressed part.',
      h: 'Load × length.',
    },
    uz: {
      p: 'Uzunligi 3.0 m boʻlgan yengil sakrash taxtasi bir uchidan mahkamlangan. 600 N sakrovchi erkin uchida turibdi. Devordagi mahkamlagich qanday momentga qarshilik qilishi kerak?',
      s: ['Kuch momenti = kuch × mahkamlangan uchgacha masofa', 'Kuch momenti = 600 × 3.0 = 1800 N m'],
      e: 'Konsol faqat bir uchidan ushlanadi, shuning uchun mahkamlagich ham yuqoriga yoʻnalgan kuch, ham katta qarshi moment berishi kerak. Shuning uchun mahkamlangan uch eng koʻp zoʻriqadigan qism.',
      h: 'Yuk × uzunlik.',
    },
  },
  {
    l: 's-hinged-rod',
    t: 'num',
    a: 20,
    u: 'N',
    en: {
      p: 'A uniform rod 2.0 m long weighing 40 N is hinged to a wall and held horizontal by a vertical string tied to its far end. What is the tension in the string?',
      s: ['Moments about the hinge: T × 2.0 = 40 × 1.0', 'T = 40 / 2.0 = 20 N'],
      e: 'The weight of a uniform rod acts at its midpoint. Taking moments about the hinge removes the unknown hinge force.',
      h: 'Weight acts at the middle.',
    },
    uz: {
      p: 'Uzunligi 2.0 m va ogʻirligi 40 N boʻlgan bir jinsli sterjen devorga sharnir bilan biriktirilgan va narigi uchiga bogʻlangan vertikal ip bilan gorizontal holatda ushlab turiladi. Ipdagi taranglik kuchi qancha?',
      s: ['Sharnirga nisbatan momentlar: T × 2.0 = 40 × 1.0', 'T = 40 / 2.0 = 20 N'],
      e: 'Bir jinsli sterjenning ogʻirligi uning oʻrtasiga qoʻyilgan. Sharnirga nisbatan moment olish sharnirning nomaʼlum kuchini yoʻqotadi.',
      h: 'Ogʻirlik oʻrtaga qoʻyilgan.',
    },
  },
  {
    l: 's-trusses',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: bridges and roofs use triangles in their trusses because a triangle cannot change shape unless one of its sides changes length.',
      e: 'True. A square frame can fold into a rhombus with no change in its side lengths, but a triangle is rigid, so its members only have to resist pulling or pushing along their length.',
      h: 'Try to squash a square and a triangle.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: koʻprik va tomlarning fermalarida uchburchaklar ishlatiladi, chunki uchburchak tomonlaridan birining uzunligi oʻzgarmasa, oʻz shaklini oʻzgartira olmaydi.',
      e: 'Rost. Kvadrat rama tomonlari uzunligi oʻzgarmasdan rombga aylanib qolishi mumkin, uchburchak esa qattiq, shuning uchun uning sterjenlari faqat oʻz uzunligi boʻylab choʻzilish yoki siqilishga qarshilik qiladi.',
      h: 'Kvadrat va uchburchakni ezib koʻring.',
    },
  },
  {
    l: 's-bridge',
    t: 'num',
    a: 1.17,
    u: 'kg',
    practical: true,
    en: {
      p: 'A model bridge is a uniform 1.0 kg plank 0.60 m long resting on two kitchen scales at its ends. A 2.0 kg toy lorry is placed 0.20 m from the left scale. What does the right scale read?',
      s: ['Moments about the left scale: R × 0.60 = 2.0 × 0.20 + 1.0 × 0.30 = 0.70', 'R = 0.70 / 0.60 = 1.17 kg'],
      e: 'The scales read in kilograms, but the moment rule works the same way with masses because g cancels. As the lorry rolls right, the right scale reading rises.',
      h: 'Include the plank’s mass at its middle.',
    },
    uz: {
      p: 'Koʻprik modeli — uzunligi 0.60 m boʻlgan bir jinsli 1.0 kg taxta, uning ikki uchi oshxona taroziga qoʻyilgan. 2.0 kg oʻyinchoq yuk mashinasi chap tarozidan 0.20 m uzoqlikka qoʻyiladi. Oʻng tarozi nimani koʻrsatadi?',
      s: ['Chap taroziga nisbatan momentlar: R × 0.60 = 2.0 × 0.20 + 1.0 × 0.30 = 0.70', 'R = 0.70 / 0.60 = 1.17 kg'],
      e: 'Tarozilar kilogrammda koʻrsatadi, lekin moment qoidasi massalar bilan ham xuddi shunday ishlaydi, chunki g qisqarib ketadi. Mashina oʻngga dumalagani sari oʻng tarozi koʻrsatkichi ortadi.',
      h: 'Taxta massasini uning oʻrtasiga qoʻying.',
    },
  },
]);
