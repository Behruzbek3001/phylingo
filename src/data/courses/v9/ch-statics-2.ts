import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Statics unit 4 (moments and torque). */
export const CH_STATICS_2 = challengeSet('statics-u4', [
  {
    l: 's-moments',
    t: 'num',
    a: 10,
    u: 'N m',
    en: {
      p: 'A mechanic pushes at right angles on the end of a spanner 0.25 m long with a force of 40 N. What moment does she apply to the nut?',
      s: ['Moment = force × perpendicular distance', 'Moment = 40 × 0.25 = 10 N m'],
      e: 'A longer spanner gives a bigger moment for the same force, which is why stuck nuts are loosened with long handles.',
      h: 'Moment = F × d.',
    },
    uz: {
      p: 'Mexanik 0.25 m uzunlikdagi kalit uchiga perpendikulyar ravishda 40 N kuch bilan bosadi. U gaykaga qanday moment qoʻyadi?',
      s: ['Kuch momenti = kuch × perpendikulyar masofa', 'Kuch momenti = 40 × 0.25 = 10 N m'],
      e: 'Uzunroq kalit bir xil kuchda kattaroq moment beradi, shuning uchun qotib qolgan gaykalar uzun dastali kalit bilan boʻshatiladi.',
      h: 'Kuch momenti = F × d.',
    },
  },
  {
    l: 's-rot-equilibrium',
    t: 'num',
    a: 70,
    u: 'cm',
    practical: true,
    en: {
      p: 'A metre rule balances on a pivot at its 50 cm mark. A 2.0 N weight hangs at the 20 cm mark. At which mark must a 3.0 N weight hang to balance the rule again?',
      s: ['Anticlockwise moment = 2.0 × (50 − 20) = 60 N cm', 'Clockwise: 3.0 × d = 60, so d = 20 cm from the pivot', 'The weight hangs at 50 + 20 = 70 cm'],
      e: 'In equilibrium the clockwise and anticlockwise moments about the pivot are equal. The heavier weight sits closer to the pivot.',
      h: 'Clockwise moments = anticlockwise moments.',
    },
    uz: {
      p: 'Metrli chizgʻich 50 cm belgisidagi tayanchda muvozanatda turibdi. 20 cm belgisiga 2.0 N yuk osilgan. Chizgʻich yana muvozanatga kelishi uchun 3.0 N yukni qaysi belgiga osish kerak?',
      s: ['Soat millariga teskari moment = 2.0 × (50 − 20) = 60 N cm', 'Soat millari boʻyicha: 3.0 × d = 60, demak tayanchdan d = 20 cm', 'Yuk 50 + 20 = 70 cm belgisiga osiladi'],
      e: 'Muvozanatda tayanchga nisbatan soat millari boʻyicha va unga teskari momentlar teng. Ogʻirroq yuk tayanchga yaqinroq turadi.',
      h: 'Soat millari boʻyicha momentlar = teskari momentlar.',
    },
  },
  {
    l: 's-angled-lever',
    t: 'num',
    a: 10,
    u: 'N m',
    en: {
      p: 'You push the edge of a door 0.40 m from the hinge with 50 N, but at 30° to the door instead of at right angles. What moment do you produce about the hinge?',
      s: ['Moment = F × d × sin θ', 'Moment = 50 × 0.40 × sin 30° = 50 × 0.40 × 0.5 = 10 N m'],
      e: 'Only the component of the force perpendicular to the door turns it. Pushing at 30° gives half the moment of pushing straight on.',
      h: 'Use the perpendicular component.',
    },
    uz: {
      p: 'Siz eshik chetini ilgakdan 0.40 m uzoqlikda 50 N kuch bilan itarasiz, lekin eshikka perpendikulyar emas, unga 30° burchak ostida. Ilgakka nisbatan qanday moment hosil qilasiz?',
      s: ['Kuch momenti = F × d × sin θ', 'Kuch momenti = 50 × 0.40 × sin 30° = 50 × 0.40 × 0.5 = 10 N m'],
      e: 'Eshikni faqat kuchning eshikka perpendikulyar tashkil etuvchisi buradi. 30° burchak ostida itarish toʻgʻri itarishdagi momentning yarmini beradi.',
      h: 'Perpendikulyar tashkil etuvchidan foydalaning.',
    },
  },
  {
    l: 's-gears',
    t: 'num',
    a: 30,
    u: 'rpm',
    en: {
      p: 'A driving gear with 12 teeth turns at 90 revolutions per minute and drives a gear with 36 teeth. How fast does the driven gear turn?',
      s: ['Speed ratio = driver teeth / driven teeth = 12 / 36', 'Driven speed = 90 × 12 / 36 = 30 rpm'],
      e: 'Each tooth of the driver pushes one tooth of the driven gear, so the bigger gear turns more slowly, but with three times the turning moment.',
      h: 'Bigger gear → slower.',
    },
    uz: {
      p: '12 tishli yetaklovchi tishli gʻildirak minutiga 90 marta aylanadi va 36 tishli gʻildirakni harakatlantiradi. Yetaklanuvchi gʻildirak qanday tezlikda aylanadi?',
      s: ['Tezliklar nisbati = yetaklovchi tishlari / yetaklanuvchi tishlari = 12 / 36', 'Yetaklanuvchi tezligi = 90 × 12 / 36 = 30 rpm'],
      e: 'Yetaklovchining har bir tishi yetaklanuvchining bitta tishini suradi, shuning uchun katta gʻildirak sekinroq, lekin uch baravar katta aylantiruvchi moment bilan aylanadi.',
      h: 'Katta gʻildirak → sekinroq.',
    },
  },
  {
    l: 's-wheel-axle',
    t: 'num',
    a: 10,
    u: 'N',
    en: {
      p: 'A tap has a handle of radius 5.0 cm on an axle of radius 0.50 cm. A force of 100 N is needed at the axle to open the valve. What force is needed at the rim of the handle?',
      s: ['Moments are equal: F × 5.0 = 100 × 0.50', 'F = 50 / 5.0 = 10 N'],
      e: 'The wheel and axle is a lever that goes all the way round: a small force at the large radius gives a large force at the small radius.',
      h: 'F_wheel × R = F_axle × r.',
    },
    uz: {
      p: 'Jumrakning dastasi radiusi 5.0 cm, oʻqining radiusi 0.50 cm. Klapanni ochish uchun oʻqda 100 N kuch kerak. Dasta chetida qanday kuch kerak?',
      s: ['Momentlar teng: F × 5.0 = 100 × 0.50', 'F = 50 / 5.0 = 10 N'],
      e: 'Gʻildirak va oʻq — atrofi boʻylab aylanib ishlaydigan richag: katta radiusdagi kichik kuch kichik radiusda katta kuch beradi.',
      h: 'F_gʻildirak × R = F_oʻq × r.',
    },
  },
  {
    l: 's-cranes',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Why does a tower crane carry a heavy concrete counterweight on the short arm behind the tower?',
      o: ['To make the crane lift loads faster', 'To make the jib longer', 'To balance the moment of the load about the tower so the crane does not topple', 'To keep the cable tight'],
      e: 'The load makes a large moment about the tower. The counterweight makes an opposite moment, so the total moment on the tower stays small and it does not tip.',
      h: 'Think about moments about the tower.',
    },
    uz: {
      p: 'Nima uchun minorali kran minora orqasidagi qisqa yelkasida ogʻir beton qarshi yukni olib yuradi?',
      o: ['Kran yuklarni tezroq koʻtarishi uchun', 'Strelani uzunroq qilish uchun', 'Yukning minoraga nisbatan momentini muvozanatlab, kranni agʻdarilishdan saqlash uchun', 'Trosni tarang ushlab turish uchun'],
      e: 'Yuk minoraga nisbatan katta moment hosil qiladi. Qarshi yuk teskari moment hosil qiladi, shuning uchun minoraga umumiy moment kichik boʻlib qoladi va u agʻdarilmaydi.',
      h: 'Minoraga nisbatan momentlar haqida oʻylang.',
    },
  },
  {
    l: 's-balance-scales',
    t: 'num',
    a: 3,
    u: 'kg',
    practical: true,
    en: {
      p: 'On a market steelyard, a load hangs 5.0 cm from the pivot. The 0.50 kg sliding weight balances it when it is 30 cm from the pivot on the other side. What is the mass of the load?',
      s: ['Moments balance: m × 5.0 = 0.50 × 30', 'm = 15 / 5.0 = 3 kg'],
      e: 'A steelyard weighs a heavy load with one small sliding mass: the scale along the arm is really a scale of moments.',
      h: 'Load × its distance = slider × its distance.',
    },
    uz: {
      p: 'Bozordagi bezmenda yuk tayanchdan 5.0 cm uzoqlikda osilgan. 0.50 kg surilma tosh uni narigi tomonda tayanchdan 30 cm uzoqlikda turganda muvozanatlaydi. Yukning massasi qancha?',
      s: ['Momentlar muvozanati: m × 5.0 = 0.50 × 30', 'm = 15 / 5.0 = 3 kg'],
      e: 'Bezmen ogʻir yukni bitta kichik surilma tosh bilan tortadi: yelka boʻylab shkala aslida momentlar shkalasidir.',
      h: 'Yuk × uning masofasi = tosh × uning masofasi.',
    },
  },
]);
