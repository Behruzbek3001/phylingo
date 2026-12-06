import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Statics unit 2 (levers, couples and stability). */
export const CH_STATICS_3 = challengeSet('statics-u2', [
  {
    l: 's-levers',
    t: 'num',
    a: 100,
    u: 'N',
    en: {
      p: 'A crowbar is used to lift a 800 N stone. The pivot is 0.15 m from the stone and you push 1.2 m from the pivot on the other side. What effort is needed?',
      s: ['Moments balance: effort × 1.2 = 800 × 0.15', 'Effort = 120 / 1.2 = 100 N'],
      e: 'The long effort arm gives a mechanical advantage of 1.2 / 0.15 = 8, so you lift eight times your push, but your hand moves eight times as far.',
      h: 'Effort × its distance = load × its distance.',
    },
    uz: {
      p: 'Lom yordamida 800 N tosh koʻtariladi. Tayanch toshdan 0.15 m uzoqlikda, siz esa narigi tomonda tayanchdan 1.2 m uzoqlikda bosasiz. Qancha kuch kerak?',
      s: ['Momentlar muvozanati: kuch × 1.2 = 800 × 0.15', 'Kuch = 120 / 1.2 = 100 N'],
      e: 'Uzun yelka 1.2 / 0.15 = 8 mexanik yutuq beradi, demak siz bosganingizdan sakkiz baravar koʻp koʻtarasiz, lekin qoʻlingiz sakkiz baravar uzoq yoʻl bosadi.',
      h: 'Kuch × uning masofasi = yuk × uning masofasi.',
    },
  },
  {
    l: 's-couples',
    t: 'num',
    a: 6,
    u: 'N m',
    en: {
      p: 'A driver turns a steering wheel of diameter 0.40 m by pushing up with 15 N on one side and down with 15 N on the other. What is the torque of this couple?',
      s: ['Torque of a couple = one force × distance between the forces', 'Torque = 15 × 0.40 = 6 N m'],
      e: 'A couple is two equal, opposite, parallel forces. It turns the wheel without pushing it sideways, because the forces cancel but their moments add.',
      h: 'Force × separation.',
    },
    uz: {
      p: 'Haydovchi diametri 0.40 m boʻlgan rulni bir tomonidan 15 N kuch bilan yuqoriga, boshqa tomonidan 15 N kuch bilan pastga itarib buradi. Bu juft kuchning aylantiruvchi momenti qancha?',
      s: ['Juft kuch momenti = bitta kuch × kuchlar orasidagi masofa', 'Kuch momenti = 15 × 0.40 = 6 N m'],
      e: 'Juft kuch — teng, qarama-qarshi, parallel ikki kuch. U rulni yon tomonga surmasdan buradi, chunki kuchlar bir-birini yoʻqqa chiqaradi, momentlari esa qoʻshiladi.',
      h: 'Kuch × oraliq masofa.',
    },
  },
  {
    l: 's-com-find',
    t: 'order',
    practical: true,
    en: {
      p: 'Put the steps of the plumb-line method for finding the centre of mass of a flat card in order.',
      items: ['Make two or three small holes near the edge of the card', 'Hang the card from a pin through one hole so it swings freely', 'Hang a plumb line from the same pin and draw a line along it', 'Repeat from a second hole', 'The centre of mass is where the lines cross'],
      e: 'A freely hanging card always settles with its centre of mass directly below the pivot, so each plumb line passes through it; two lines fix the point.',
      h: 'Hang, mark the vertical, repeat.',
    },
    uz: {
      p: 'Yassi kartonning massa markazini shoqul usuli bilan topish bosqichlarini tartiblang.',
      items: ['Karton chetiga yaqin ikki-uchta kichik teshik oching', 'Kartonni bitta teshikdan oʻtgan toʻgʻnagʻichga erkin tebranadigan qilib osing', 'Shu toʻgʻnagʻichga shoqul osib, uning boʻylab chiziq chizing', 'Ikkinchi teshikdan takrorlang', 'Massa markazi chiziqlar kesishgan joyda'],
      e: 'Erkin osilgan karton doim massa markazi osilish nuqtasining roppa-rosa ostida boʻladigan holatda toʻxtaydi, shuning uchun har bir shoqul chizigʻi undan oʻtadi; ikki chiziq nuqtani aniqlaydi.',
      h: 'Osing, vertikalni belgilang, takrorlang.',
    },
  },
  {
    l: 's-com-calc',
    t: 'num',
    a: 0.6,
    u: 'm',
    en: {
      p: 'A light rod 1.0 m long has a 2.0 kg mass at one end and a 3.0 kg mass at the other. How far from the 2.0 kg mass is the centre of mass?',
      s: ['x = (2.0 × 0 + 3.0 × 1.0) / (2.0 + 3.0)', 'x = 3.0 / 5.0 = 0.6 m'],
      e: 'The centre of mass is the mass-weighted average position, so it lies nearer the heavier end: 0.6 m from the 2.0 kg mass and 0.4 m from the 3.0 kg mass.',
      h: 'Weighted average of positions.',
    },
    uz: {
      p: '1.0 m uzunlikdagi yengil sterjenning bir uchida 2.0 kg, boshqa uchida 3.0 kg yuk bor. Massa markazi 2.0 kg yukdan qancha uzoqlikda?',
      s: ['x = (2.0 × 0 + 3.0 × 1.0) / (2.0 + 3.0)', 'x = 3.0 / 5.0 = 0.6 m'],
      e: 'Massa markazi massalar bilan tortilgan oʻrtacha vaziyat, shuning uchun u ogʻirroq uchga yaqinroq: 2.0 kg yukdan 0.6 m va 3.0 kg yukdan 0.4 m uzoqlikda.',
      h: 'Vaziyatlarning tortilgan oʻrtachasi.',
    },
  },
  {
    l: 's-stability',
    t: 'mcq',
    a: 0,
    en: {
      p: 'Which change makes a desk lamp harder to knock over?',
      o: ['A wider, heavier base, which lowers the centre of mass and widens the support', 'A taller stem', 'A heavier bulb at the top', 'A narrower base'],
      e: 'An object topples when the line of action of its weight falls outside its base. A low centre of mass and a wide base let it tilt much further before that happens.',
      h: 'Low centre of mass, wide base.',
    },
    uz: {
      p: 'Qaysi oʻzgarish stol chirogʻini agʻdarishni qiyinlashtiradi?',
      o: ['Kengroq va ogʻirroq asos, u massa markazini pasaytiradi va tayanchni kengaytiradi', 'Balandroq ustun', 'Tepadagi ogʻirroq lampochka', 'Torroq asos'],
      e: 'Jism ogʻirligining taʼsir chizigʻi asosidan tashqariga chiqqanda agʻdariladi. Past massa markazi va keng asos bunday holat yuz berguncha ancha koʻproq ogʻishga imkon beradi.',
      h: 'Past massa markazi, keng asos.',
    },
  },
  {
    l: 's-body-levers',
    t: 'num',
    a: 160,
    u: 'N',
    en: {
      p: 'You hold a 20 N bag in your hand with your forearm horizontal. The bag is 32 cm from the elbow and the biceps attaches 4.0 cm from the elbow. Ignoring the arm’s own weight, what force must the biceps provide?',
      s: ['Moments about the elbow: F × 4.0 = 20 × 32', 'F = 640 / 4.0 = 160 N'],
      e: 'The forearm is a lever with the effort close to the pivot, so muscles pull much harder than the load they hold, in exchange for fast hand movement.',
      h: 'Take moments about the elbow.',
    },
    uz: {
      p: 'Bilagingiz gorizontal holatda qoʻlingizda 20 N sumkani ushlab turibsiz. Sumka tirsakdan 32 cm, ikki boshli muskul esa tirsakdan 4.0 cm uzoqlikda birikkan. Qoʻlning oʻz ogʻirligini hisobga olmasak, muskul qanday kuch berishi kerak?',
      s: ['Tirsakka nisbatan momentlar: F × 4.0 = 20 × 32', 'F = 640 / 4.0 = 160 N'],
      e: 'Bilak — kuch tayanchga yaqin qoʻyiladigan richag, shuning uchun muskullar ushlab turgan yukidan ancha kuchliroq tortadi, buning evaziga qoʻl tez harakatlanadi.',
      h: 'Tirsakka nisbatan moment oling.',
    },
  },
  {
    l: 's-tip-or-slide',
    t: 'mcq',
    a: 1,
    practical: true,
    en: {
      p: 'A tall block 10 cm wide and 30 cm high stands on a board. The coefficient of friction is 0.6. You slowly tilt the board. What happens first?',
      o: ['It slides, at about 31°', 'It tips over, at about 18°', 'Both happen together at 45°', 'Nothing happens until 90°'],
      e: 'It tips when tan θ > width / height = 10 / 30 ≈ 0.33 (θ ≈ 18°) and slides when tan θ > μ = 0.6 (θ ≈ 31°). The smaller angle is reached first, so it tips.',
      h: 'Compare tan θ for tipping and sliding.',
    },
    uz: {
      p: 'Kengligi 10 cm va balandligi 30 cm boʻlgan baland brusok taxta ustida turibdi. Ishqalanish koeffitsiyenti 0.6. Siz taxtani asta-sekin qiyalatasiz. Avval nima sodir boʻladi?',
      o: ['Taxminan 31° da sirpanadi', 'Taxminan 18° da agʻdariladi', 'Ikkalasi birga 45° da sodir boʻladi', '90° gacha hech narsa boʻlmaydi'],
      e: 'U tan θ > kenglik / balandlik = 10 / 30 ≈ 0.33 (θ ≈ 18°) boʻlganda agʻdariladi va tan θ > μ = 0.6 (θ ≈ 31°) boʻlganda sirpanadi. Kichikroq burchakka avval erishiladi, demak u agʻdariladi.',
      h: 'Agʻdarilish va sirpanish uchun tan θ ni solishtiring.',
    },
  },
]);
