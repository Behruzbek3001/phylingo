import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 2 (unit “Forces in Balance”): resting on a slope, limiting friction, pulley systems. */

// ─────────────────────────────── Resting on a Slope ───────────────────────────────

const slopeQs = bank('s-slope-rest', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A box rests without sliding on a rough slope. Which three forces act on it?', o: ['Weight, normal force and friction', 'Weight, tension and drag', 'Normal force, thrust and friction', 'Weight only'], e: 'Gravity pulls it down, the slope pushes at right angles to its surface (normal force), and friction acts up the slope to stop it sliding.', h: 'What does the slope do to the box, besides holding it up?' },
    uz: { p: 'Quti gʻadir-budir qiyalikda sirpanmay turibdi. Unga qaysi uchta kuch taʼsir etadi?', o: ['Ogʻirlik, normal kuch va ishqalanish', 'Ogʻirlik, taranglik va qarshilik', 'Normal kuch, tortish kuchi va ishqalanish', 'Faqat ogʻirlik'], e: 'Gravitatsiya uni pastga tortadi, qiyalik uni sirtiga perpendikulyar itaradi (normal kuch), ishqalanish esa sirpanishni toʻxtatish uchun qiyalik boʻylab yuqoriga taʼsir etadi.', h: 'Qiyalik qutini ushlab turishdan tashqari unga yana nima qiladi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In which direction does the normal force on a box on a slope act?', o: ['At right angles to the slope’s surface', 'Straight up', 'Along the slope', 'Straight down'], e: '“Normal” means perpendicular: the surface pushes out from itself, at 90° to the slope — not straight up.', h: 'Normal = perpendicular to the surface.' },
    uz: { p: 'Qiyalikdagi qutiga taʼsir etuvchi normal kuch qaysi yoʻnalishda taʼsir etadi?', o: ['Qiyalik sirtiga perpendikulyar', 'Toʻgʻri yuqoriga', 'Qiyalik boʻylab', 'Toʻgʻri pastga'], e: '“Normal” perpendikulyar degani: sirt oʻzidan tashqariga, qiyalikka 90° ostida itaradi — toʻgʻri yuqoriga emas.', h: 'Normal = sirtga perpendikulyar.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'On a slope, it helps to split the weight into a part along the slope and a part at right angles to it.', e: 'True. The normal force and friction already lie along those two directions, so splitting the weight the same way gives two simple balance equations.', h: 'Choose axes that match the other forces.' },
    uz: { p: 'Qiyalikda ogʻirlikni qiyalik boʻylab qism va unga perpendikulyar qismga ajratish foydali.', e: 'Toʻgʻri. Normal kuch va ishqalanish allaqachon shu ikki yoʻnalishda yotadi, shuning uchun ogʻirlikni ham shunday ajratish ikkita oddiy muvozanat tenglamasini beradi.', h: 'Boshqa kuchlarga mos keladigan oʻqlarni tanlang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which component of the weight W pulls a box down a slope at angle θ?', o: ['W sin θ', 'W cos θ', 'W tan θ', 'W'], e: 'The component along the slope is W sin θ. On a flat floor (θ = 0) it is zero; on a vertical wall (θ = 90°) it is the whole weight.', h: 'Check the extremes: a flat floor should give zero.' },
    uz: { p: 'θ burchakli qiyalikda qutini pastga tortadigan W ogʻirlikning tashkil etuvchisi qaysi?', o: ['W sin θ', 'W cos θ', 'W tan θ', 'W'], e: 'Qiyalik boʻylab tashkil etuvchi W sin θ. Tekis polda (θ = 0) u nolga teng; vertikal devorda (θ = 90°) u butun ogʻirlik.', h: 'Chekka holatlarni tekshiring: tekis pol nol berishi kerak.' },
  },
  {
    t: 'num', a: 25, u: 'N', d: 2,
    en: { p: 'A 50 N box rests on a slope at 30°. How big is the friction force holding it still?', s: ['Friction balances the weight component down the slope', 'F = W sin θ = 50 × sin 30° = 50 × 0.5', 'F = 25 N'], e: 'Static friction supplies exactly what is needed: 25 N up the slope.', h: 'sin 30° = 0.5.' },
    uz: { p: '50 N li quti 30° li qiyalikda turibdi. Uni ushlab turgan ishqalanish kuchi qancha?', s: ['Ishqalanish ogʻirlikning qiyalik boʻylab pastga tashkil etuvchisini muvozanatlaydi', 'F = W sin θ = 50 × sin 30° = 50 × 0.5', 'F = 25 N'], e: 'Tinchlikdagi ishqalanish aynan kerakli miqdorni beradi: qiyalik boʻylab yuqoriga 25 N.', h: 'sin 30° = 0.5.' },
  },
  {
    t: 'num', a: 43.3, u: 'N', d: 2, tol: 0.02,
    en: { p: 'For the same 50 N box on the 30° slope, what is the normal force?', s: ['N = W cos θ', 'N = 50 × cos 30° = 50 × 0.866', 'N = 43.3 N'], e: 'The normal force balances the part of the weight pressing into the slope, which is less than the full weight.', h: 'The normal force balances the weight component at right angles to the slope.' },
    uz: { p: 'Oʻsha 30° li qiyalikdagi 50 N li quti uchun normal kuch qancha?', s: ['N = W cos θ', 'N = 50 × cos 30° = 50 × 0.866', 'N = 43.3 N'], e: 'Normal kuch ogʻirlikning qiyalikka bosuvchi qismini muvozanatlaydi, bu toʻliq ogʻirlikdan kam.', h: 'Normal kuch ogʻirlikning qiyalikka perpendikulyar tashkil etuvchisini muvozanatlaydi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The normal force on a box resting on a slope equals its weight.', e: 'False. Only W cos θ presses into the slope, so N = W cos θ, which is less than W on any slope. The rest of the weight is balanced by friction.', h: 'Only part of the weight pushes into the surface.' },
    uz: { p: 'Qiyalikda turgan qutiga taʼsir etuvchi normal kuch uning ogʻirligiga teng.', e: 'Notoʻgʻri. Faqat W cos θ qiyalikka bosadi, demak N = W cos θ, bu har qanday qiyalikda W dan kam. Ogʻirlikning qolgan qismini ishqalanish muvozanatlaydi.', h: 'Ogʻirlikning faqat bir qismi sirtga bosadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'As a slope is made steeper, what happens to the friction needed to hold a box still?', o: ['It increases, because W sin θ increases', 'It decreases, because the box is lighter', 'It stays the same', 'It becomes zero'], e: 'The steeper the slope, the bigger the weight component pulling the box down it, so friction must do more work to hold it.', h: 'Follow W sin θ as θ grows.' },
    uz: { p: 'Qiyalik tikroq qilinganda qutini ushlab turish uchun kerakli ishqalanishga nima boʻladi?', o: ['Ortadi, chunki W sin θ ortadi', 'Kamayadi, chunki quti yengillashadi', 'Oʻzgarmaydi', 'Nolga teng boʻladi'], e: 'Qiyalik qanchalik tik boʻlsa, qutini pastga tortuvchi ogʻirlik tashkil etuvchisi shunchalik katta, demak ishqalanish uni ushlab turish uchun koʻproq kuch berishi kerak.', h: 'θ ortganda W sin θ ni kuzating.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'As a slope is made steeper, what happens to the normal force on the box?', o: ['It decreases, because W cos θ decreases', 'It increases', 'It stays equal to the weight', 'It doubles'], e: 'cos θ falls as θ grows, so less of the weight presses into the surface. On a vertical wall the normal force from the weight would be zero.', h: 'Follow W cos θ as θ grows.' },
    uz: { p: 'Qiyalik tikroq qilinganda qutiga taʼsir etuvchi normal kuchga nima boʻladi?', o: ['Kamayadi, chunki W cos θ kamayadi', 'Ortadi', 'Ogʻirlikka teng boʻlib qoladi', 'Ikki baravar ortadi'], e: 'θ ortganda cos θ kamayadi, demak ogʻirlikning kamroq qismi sirtga bosadi. Vertikal devorda ogʻirlikdan kelib chiqadigan normal kuch nol boʻlardi.', h: 'θ ortganda W cos θ ni kuzating.' },
  },
  {
    t: 'num', a: 49, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A 10 kg crate rests on a 30° ramp. How big is the friction force on it? (g = 9.8 N/kg)', s: ['W = 10 × 9.8 = 98 N', 'F = W sin 30° = 98 × 0.5', 'F = 49 N'], e: 'Half the crate’s weight acts down a 30° slope, and friction balances it.', h: 'Find the weight, then take the component along the slope.' },
    uz: { p: '10 kg li yashik 30° li pandusda turibdi. Unga taʼsir etuvchi ishqalanish kuchi qancha? (g = 9.8 N/kg)', s: ['W = 10 × 9.8 = 98 N', 'F = W sin 30° = 98 × 0.5', 'F = 49 N'], e: '30° li qiyalikda yashik ogʻirligining yarmi pastga taʼsir etadi va ishqalanish uni muvozanatlaydi.', h: 'Ogʻirlikni toping, soʻng qiyalik boʻylab tashkil etuvchini oling.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 100 N block rests on slopes of different angles. Match each angle with the friction needed.', pairs: [['0°', '0 N'], ['30°', '50 N'], ['45°', '70.7 N'], ['60°', '86.6 N']], e: 'Friction = 100 sin θ. It grows with the angle, and it is zero on a flat surface where nothing pulls the block sideways.', h: 'Use F = W sin θ.' },
    uz: { p: '100 N li brusok turli burchakli qiyaliklarda turibdi. Har bir burchakni kerakli ishqalanish bilan moslang.', pairs: [['0°', '0 N'], ['30°', '50 N'], ['45°', '70.7 N'], ['60°', '86.6 N']], e: 'Ishqalanish = 100 sin θ. U burchak bilan ortadi va brusokni yon tomonga hech narsa tortmaydigan tekis sirtda nolga teng.', h: 'F = W sin θ dan foydalaning.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses an 80 N box resting on a 20° slope. Which line is wrong?', lines: ['Weight component down the slope = 80 sin 20° = 27.4 N', 'Friction up the slope = 27.4 N', 'Normal force = 80 N, because the box is at rest', 'Weight component into the slope = 80 cos 20° = 75.2 N'], e: 'Being at rest does not make N equal to W. The normal force balances only the component into the slope: N = 75.2 N.', h: 'Compare line 3 with line 4.' },
    uz: { p: 'Oʻquvchi 20° li qiyalikda turgan 80 N li qutini tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Ogʻirlikning qiyalik boʻylab pastga tashkil etuvchisi = 80 sin 20° = 27.4 N', 'Qiyalik boʻylab yuqoriga ishqalanish = 27.4 N', 'Normal kuch = 80 N, chunki quti tinch', 'Ogʻirlikning qiyalikka bosuvchi tashkil etuvchisi = 80 cos 20° = 75.2 N'], e: 'Tinch boʻlish N ni W ga tenglashtirmaydi. Normal kuch faqat qiyalikka bosuvchi tashkil etuvchini muvozanatlaydi: N = 75.2 N.', h: '3-qatorni 4-qator bilan solishtiring.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for analysing an object resting on a slope in order.', items: ['Draw weight, normal force and friction', 'Choose axes along and at right angles to the slope', 'Split the weight: W sin θ along, W cos θ across', 'Balance along the slope: F = W sin θ', 'Balance across the slope: N = W cos θ'], e: 'Tilted axes mean only the weight needs splitting; the other two forces already lie along an axis.', h: 'Forces first, then axes, then components, then balance.' },
    uz: { p: 'Qiyalikda turgan jismni tahlil qilish bosqichlarini tartiblang.', items: ['Ogʻirlik, normal kuch va ishqalanishni chizish', 'Qiyalik boʻylab va unga perpendikulyar oʻqlarni tanlash', 'Ogʻirlikni ajratish: boʻylab W sin θ, koʻndalang W cos θ', 'Qiyalik boʻylab muvozanat: F = W sin θ', 'Qiyalikka koʻndalang muvozanat: N = W cos θ'], e: 'Ogʻdirilgan oʻqlarda faqat ogʻirlikni ajratish kerak; qolgan ikki kuch allaqachon oʻq boʻylab yotadi.', h: 'Avval kuchlar, soʻng oʻqlar, soʻng tashkil etuvchilar, soʻng muvozanat.' },
  },
  {
    t: 'num', a: 30, u: '°', d: 3,
    en: { p: 'A 60 N block rests on a slope and the friction on it is 30 N. What is the angle of the slope?', s: ['F = W sin θ, so sin θ = 30 / 60 = 0.5', 'θ = sin⁻¹ 0.5', 'θ = 30°'], e: 'Friction equals the weight component down the slope, so the ratio F / W gives sin θ.', h: 'Rearrange F = W sin θ for sin θ.' },
    uz: { p: '60 N li brusok qiyalikda turibdi va unga taʼsir etuvchi ishqalanish 30 N. Qiyalik burchagi qancha?', s: ['F = W sin θ, demak sin θ = 30 / 60 = 0.5', 'θ = sin⁻¹ 0.5', 'θ = 30°'], e: 'Ishqalanish ogʻirlikning qiyalik boʻylab pastga tashkil etuvchisiga teng, shuning uchun F / W nisbati sin θ ni beradi.', h: 'F = W sin θ dan sin θ ni ifodalang.' },
  },
  {
    t: 'fill', a: 0, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A block resting on a perfectly flat, level surface needs a friction force of ___ N to stay still.', e: 'On level ground, θ = 0 and W sin 0° = 0: nothing pulls the block sideways, so no friction is needed.', h: 'What is sin 0°?' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Mutlaqo tekis, gorizontal sirtda turgan brusok joyida qolishi uchun ___ N ishqalanish kuchi kerak.', e: 'Gorizontal yerda θ = 0 va W sin 0° = 0: brusokni yon tomonga hech narsa tortmaydi, shuning uchun ishqalanish kerak emas.', h: 'sin 0° nechaga teng?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car is parked on a steep hill with its handbrake on. Which force stops it rolling down?', o: ['Friction between the locked wheels and the road', 'The normal force from the road', 'The car’s weight', 'Air pressure on the car'], e: 'The weight component down the hill must be balanced by friction at the tyres; the handbrake locks the wheels so the tyres can grip.', h: 'Which force can act along the road surface?' },
    uz: { p: 'Mashina tik tepalikda qoʻl tormozi tortilgan holda turibdi. Uni pastga dumalab ketishdan qaysi kuch toʻxtatadi?', o: ['Qulflangan gʻildiraklar va yoʻl orasidagi ishqalanish', 'Yoʻlning normal kuchi', 'Mashinaning ogʻirligi', 'Mashinaga havo bosimi'], e: 'Ogʻirlikning tepalik boʻylab pastga tashkil etuvchisini shinalardagi ishqalanish muvozanatlashi kerak; qoʻl tormozi gʻildiraklarni qulflaydi, shunda shinalar yoʻlni ushlay oladi.', h: 'Qaysi kuch yoʻl sirti boʻylab taʼsir eta oladi?' },
  },
  {
    t: 'num', a: 70.7, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A 100 N sack rests on a 45° chute. What is the normal force on it?', s: ['N = W cos 45°', 'N = 100 × 0.707', 'N = 70.7 N'], e: 'At 45°, sin and cos are equal, so the normal force and the friction are both 70.7 N.', h: 'cos 45° ≈ 0.707.' },
    uz: { p: '100 N li qop 45° li novda turibdi. Unga taʼsir etuvchi normal kuch qancha?', s: ['N = W cos 45°', 'N = 100 × 0.707', 'N = 70.7 N'], e: '45° da sin va cos teng, shuning uchun normal kuch ham, ishqalanish ham 70.7 N.', h: 'cos 45° ≈ 0.707.' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'For a block resting on a slope, the normal force and friction together exactly balance the weight.', e: 'True. They are the only other forces, and the resultant is zero, so their vector sum must be equal and opposite to the weight — straight up.', h: 'Three forces in equilibrium.' },
    uz: { p: 'Qiyalikda turgan brusok uchun normal kuch va ishqalanish birgalikda ogʻirlikni aniq muvozanatlaydi.', e: 'Toʻgʻri. Ular yagona boshqa kuchlar va teng taʼsir etuvchi nol, shuning uchun ularning vektor yigʻindisi ogʻirlikka teng va qarama-qarshi — toʻgʻri yuqoriga yoʻnalgan boʻlishi kerak.', h: 'Muvozanatdagi uchta kuch.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A box rests on a slope. You push on it straight into the slope (at right angles to the surface). What happens to the friction needed to hold it still?', o: ['It stays the same, W sin θ', 'It increases', 'It decreases', 'It becomes zero'], e: 'Your push is at right angles to the slope, so it adds nothing along the slope: friction still only has to balance W sin θ. (The maximum friction available does increase, though.)', h: 'Does your push have a part along the slope?' },
    uz: { p: 'Quti qiyalikda turibdi. Siz uni toʻgʻri qiyalikka (sirtga perpendikulyar) bosasiz. Uni ushlab turish uchun kerakli ishqalanishga nima boʻladi?', o: ['Oʻzgarmaydi, W sin θ', 'Ortadi', 'Kamayadi', 'Nolga teng boʻladi'], e: 'Bosishingiz qiyalikka perpendikulyar, shuning uchun qiyalik boʻylab hech narsa qoʻshmaydi: ishqalanish hali ham faqat W sin θ ni muvozanatlashi kerak. (Lekin mumkin boʻlgan eng katta ishqalanish ortadi.)', h: 'Bosishingizning qiyalik boʻylab qismi bormi?' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 3,
    en: { p: 'A 40 N box sits on a smooth (frictionless) 30° slope, held still by a rope pulling up along the slope. What is the tension in the rope?', s: ['No friction, so the rope must balance W sin θ', 'T = 40 × sin 30° = 40 × 0.5', 'T = 20 N'], e: 'On a smooth slope only the rope stops the box sliding, so it supplies the whole 20 N component.', h: 'The rope does the job friction would do.' },
    uz: { p: '40 N li quti silliq (ishqalanishsiz) 30° li qiyalikda turibdi, uni qiyalik boʻylab yuqoriga tortayotgan arqon ushlab turibdi. Arqondagi taranglik qancha?', s: ['Ishqalanish yoʻq, demak arqon W sin θ ni muvozanatlashi kerak', 'T = 40 × sin 30° = 40 × 0.5', 'T = 20 N'], e: 'Silliq qiyalikda qutini faqat arqon sirpanishdan toʻxtatadi, shuning uchun u butun 20 N tashkil etuvchini beradi.', h: 'Arqon ishqalanish bajaradigan ishni bajaradi.' },
  },
  {
    t: 'num', a: 2.5, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a 0.50 kg block rests on an adjustable ramp set to 30°. A newton-meter attached along the ramp, holding the block from above, reads zero because friction holds it. What friction force is acting? (g = 10 N/kg)', s: ['W = 0.50 × 10 = 5.0 N', 'F = W sin 30° = 5.0 × 0.5', 'F = 2.5 N'], e: 'Friction supplies the 2.5 N the newton-meter would otherwise have to provide. Tap the ramp and the block may start to slide as the grip is disturbed.', h: 'Weight first, then the component along the ramp.' },
    uz: { p: 'Amaliy: 0.50 kg li brusok 30° ga oʻrnatilgan sozlanuvchi pandusda turibdi. Pandus boʻylab yuqoridan brusokka ulangan dinamometr nolni koʻrsatadi, chunki uni ishqalanish ushlab turibdi. Qancha ishqalanish kuchi taʼsir etmoqda? (g = 10 N/kg)', s: ['W = 0.50 × 10 = 5.0 N', 'F = W sin 30° = 5.0 × 0.5', 'F = 2.5 N'], e: 'Ishqalanish aks holda dinamometr berishi kerak boʻlgan 2.5 N ni beradi. Pandusga sekin ursangiz, ushlash buzilib, brusok sirpana boshlashi mumkin.', h: 'Avval ogʻirlik, soʻng pandus boʻylab tashkil etuvchi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you measure the angle of a ramp with a protractor as 25° but the true angle is 27°. How does this affect your calculated friction force on a resting block?', o: ['It is slightly too small, because sin 25° < sin 27°', 'It is slightly too large', 'It is unaffected: friction does not depend on angle', 'It doubles'], e: 'F = W sin θ, and sin 25° = 0.423 while sin 27° = 0.454: an under-reading of the angle gives about 7% too little friction. Measure the height and length of the ramp too, and use sin θ = h / L as a check.', h: 'Compare sin 25° with sin 27°.' },
    uz: { p: 'Amaliy: transportir bilan pandus burchagini 25° deb oʻlchaysiz, lekin haqiqiy burchak 27°. Bu tinch turgan brusokka taʼsir etuvchi ishqalanish kuchi hisobingizga qanday taʼsir qiladi?', o: ['U biroz kichik chiqadi, chunki sin 25° < sin 27°', 'U biroz katta chiqadi', 'Taʼsir qilmaydi: ishqalanish burchakka bogʻliq emas', 'U ikki baravar ortadi'], e: 'F = W sin θ, va sin 25° = 0.423, sin 27° = 0.454: burchakni kam oʻqish taxminan 7% kam ishqalanish beradi. Pandusning balandligi va uzunligini ham oʻlchang va tekshirish uchun sin θ = h / L dan foydalaning.', h: 'sin 25° ni sin 27° bilan solishtiring.' },
  },
  {
    t: 'num', a: 0.5, u: '', d: 2,
    en: { p: 'A ramp is 2.0 m long and its top is 1.0 m above the floor. What is sin θ for the ramp?', s: ['sin θ = height / length', 'sin θ = 1.0 / 2.0', 'sin θ = 0.5'], e: 'The ramp, its height and the floor make a right triangle with the ramp as the hypotenuse, so sin θ = h / L. Here θ = 30°.', h: 'Opposite over hypotenuse.' },
    uz: { p: 'Pandus uzunligi 2.0 m, uning tepasi poldan 1.0 m balandda. Pandus uchun sin θ qancha?', s: ['sin θ = balandlik / uzunlik', 'sin θ = 1.0 / 2.0', 'sin θ = 0.5'], e: 'Pandus, uning balandligi va pol toʻgʻri burchakli uchburchak hosil qiladi, pandus — gipotenuza, shuning uchun sin θ = h / L. Bu yerda θ = 30°.', h: 'Qarama-qarshi katet / gipotenuza.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do roads up steep hills often zig-zag instead of going straight up?', o: ['Each zig-zag section is less steep, so less force is needed along the road', 'Zig-zags make the hill shorter', 'Straight roads have no friction', 'Cars are lighter on zig-zag roads'], e: 'A gentler slope means a smaller W sin θ along the road, so vehicles need less driving force and less grip to stay put or climb.', h: 'Which is steeper: straight up, or across the hill at an angle?' },
    uz: { p: 'Nima uchun tik tepaliklarga chiqadigan yoʻllar koʻpincha toʻgʻri yuqoriga emas, ilonizi boʻlib boradi?', o: ['Har bir ilonizi boʻlak kamroq tik, shuning uchun yoʻl boʻylab kamroq kuch kerak', 'Ilonizilar tepalikni qisqartiradi', 'Toʻgʻri yoʻllarda ishqalanish yoʻq', 'Ilonizi yoʻllarda mashinalar yengilroq'], e: 'Yumshoqroq qiyalik yoʻl boʻylab kichikroq W sin θ ni bildiradi, shuning uchun transport vositalariga joyida turish yoki chiqish uchun kamroq tortish kuchi va kamroq ushlash kerak.', h: 'Qaysi biri tikroq: toʻgʻri yuqoriga yoki tepalik boʻylab qiya?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Friction always acts down a slope.', e: 'False. Friction opposes the motion (or the tendency to move). A block that would slide down has friction acting UP the slope.', h: 'Which way would the block slide without friction?' },
    uz: { p: 'Ishqalanish har doim qiyalik boʻylab pastga taʼsir etadi.', e: 'Notoʻgʻri. Ishqalanish harakatga (yoki harakatlanishga intilishga) qarshi taʼsir etadi. Pastga sirpanadigan brusokka ishqalanish qiyalik boʻylab YUQORIGA taʼsir etadi.', h: 'Ishqalanish boʻlmasa, brusok qaysi tomonga sirpanardi?' },
  },
]);

export const sSlopeRest: Lesson = {
  id: 's-slope-rest',
  title: 'Resting on a Slope',
  tagline: 'Tilt your axes and the weight splits in two',
  level: 2,
  hook: 'A parked car stays put on a steep street. Gravity is pulling it straight down — so what exactly stops it rolling away?',
  teaser: 'Next time: how much grip friction can give before it lets go.',
  concepts: [
    { heading: 'Three forces on a slope', body: 'An object resting on a slope has its **weight** (straight down), a **normal force** (perpendicular to the surface) and **friction** (along the surface, up the slope if it would otherwise slide down).' },
    { heading: 'Tilted axes', body: 'Choose one axis **along** the slope and one **at right angles** to it. The normal force and friction already lie on these axes, so only the weight has to be split: **W sin θ** along the slope and **W cos θ** into it.' },
    { heading: 'Two balance equations', body: 'Along the slope: **F = W sin θ** — friction balances the pull down the slope. Across the slope: **N = W cos θ** — the normal force is **less than the weight**. Check the extremes: on level ground θ = 0, so F = 0 and N = W.' },
    { heading: 'Steeper slopes', body: 'Make the slope steeper and **W sin θ grows** while **W cos θ shrinks**: more friction is needed just as the surface presses less hard. That is why objects eventually slide as a slope gets steeper.' },
  ],
  formulas: [
    {
      name: 'Friction on a resting object',
      expr: 'F = W sin θ',
      vars: [
        { sym: 'F', meaning: 'static friction up the slope', unit: 'N' },
        { sym: 'W', meaning: 'weight of the object', unit: 'N' },
        { sym: 'θ', meaning: 'angle of the slope to the horizontal', unit: '°' },
      ],
      note: 'The normal force is N = W cos θ. Both hold only while the object is at rest (or moving at constant speed).',
    },
  ],
  visual: { kind: 'free-body', params: { friction: 1 }, caption: 'Turn friction on: the block stays still until the push exceeds the maximum static friction. On a slope, the weight component W sin θ plays the part of the push.' },
  worked: {
    title: 'A crate on a ramp',
    steps: ['A 10 kg crate rests on a 30° ramp (g = 9.8 N/kg)', 'Weight: W = 10 × 9.8 = 98 N', 'Along the ramp: F = 98 × sin 30° = 49 N up the ramp', 'Across the ramp: N = 98 × cos 30° = 84.9 N'],
  },
  objectives: ['Identify the weight, normal force and friction on an object resting on a slope', 'Split the weight into W sin θ along and W cos θ perpendicular to the slope', 'Calculate the friction and normal force needed to hold an object at rest'],
  realWorld: 'Highway engineers limit the steepness of roads and car parks so that tyres can always provide the friction a parked or stopping vehicle needs, even in the wet.',
  questions: slopeQs.questions,
  review: ['On a slope: weight down, normal force perpendicular, friction along the surface.', 'Weight components: W sin θ along the slope, W cos θ into it.', 'At rest: F = W sin θ and N = W cos θ.', 'Steeper slopes need more friction while the normal force falls.'],
};

export const sSlopeRestUz: LessonPack = {
  c: [
    ['Qiyalikdagi uchta kuch', 'Qiyalikda turgan jismga **ogʻirlik** (toʻgʻri pastga), **normal kuch** (sirtga perpendikulyar) va **ishqalanish** (sirt boʻylab; jism aks holda pastga sirpanadigan boʻlsa, qiyalik boʻylab yuqoriga) taʼsir etadi.'],
    ['Ogʻdirilgan oʻqlar', 'Bitta oʻqni qiyalik **boʻylab**, ikkinchisini unga **perpendikulyar** tanlang. Normal kuch va ishqalanish allaqachon shu oʻqlarda yotadi, shuning uchun faqat ogʻirlikni ajratish kerak: qiyalik boʻylab **W sin θ** va unga bosuvchi **W cos θ**.'],
    ['Ikki muvozanat tenglamasi', 'Qiyalik boʻylab: **F = W sin θ** — ishqalanish pastga tortishni muvozanatlaydi. Qiyalikka koʻndalang: **N = W cos θ** — normal kuch **ogʻirlikdan kam**. Chekka holatlarni tekshiring: gorizontal yerda θ = 0, demak F = 0 va N = W.'],
    ['Tikroq qiyaliklar', 'Qiyalikni tikroq qilsangiz, **W sin θ ortadi**, **W cos θ esa kamayadi**: sirt kamroq bosayotgan bir paytda koʻproq ishqalanish kerak boʻladi. Shuning uchun qiyalik tiklashgan sari jismlar oxir-oqibat sirpanadi.'],
  ],
  f: [{ n: 'Tinch turgan jismga taʼsir etuvchi ishqalanish', v: ['qiyalik boʻylab yuqoriga tinchlikdagi ishqalanish', 'jismning ogʻirligi', 'qiyalikning gorizontalga burchagi'], note: 'Normal kuch N = W cos θ. Ikkalasi ham faqat jism tinch (yoki oʻzgarmas tezlikda harakatlanayotgan) paytda oʻrinli.' }],
  cap: 'Ishqalanishni yoqing: brusok itarish tinchlikdagi eng katta ishqalanishdan oshguncha qimirlamaydi. Qiyalikda itarish rolini ogʻirlik tashkil etuvchisi W sin θ bajaradi.',
  w: { t: 'Pandusdagi yashik', s: ['10 kg li yashik 30° li pandusda turibdi (g = 9.8 N/kg)', 'Ogʻirlik: W = 10 × 9.8 = 98 N', 'Pandus boʻylab: F = 98 × sin 30° = 49 N pandus boʻylab yuqoriga', 'Panduska koʻndalang: N = 98 × cos 30° = 84.9 N'] },
  obj: ['Qiyalikda turgan jismga taʼsir etuvchi ogʻirlik, normal kuch va ishqalanishni aniqlash', 'Ogʻirlikni qiyalik boʻylab W sin θ va unga perpendikulyar W cos θ ga ajratish', 'Jismni tinch ushlab turish uchun kerakli ishqalanish va normal kuchni hisoblash'],
  rw: 'Yoʻl muhandislari yoʻllar va avtoturargohlar tikligini cheklaydi, shunda shinalar hatto hoʻl havoda ham turgan yoki toʻxtayotgan mashinaga kerakli ishqalanishni doim bera oladi.',
  r: ['Qiyalikda: ogʻirlik pastga, normal kuch perpendikulyar, ishqalanish sirt boʻylab.', 'Ogʻirlik tashkil etuvchilari: qiyalik boʻylab W sin θ, unga bosuvchi W cos θ.', 'Tinch holatda: F = W sin θ va N = W cos θ.', 'Tikroq qiyaliklarga koʻproq ishqalanish kerak, normal kuch esa kamayadi.'],
  hk: 'Tik koʻchada mashina qimirlamay turibdi. Gravitatsiya uni toʻgʻri pastga tortmoqda — unda uni dumalab ketishdan aynan nima toʻxtatadi?',
  tz: 'Keyingi safar: ishqalanish qoʻyib yuborishdan oldin qancha ushlay oladi.',
  q: slopeQs.uz,
};

// ─────────────────────────────── Limiting Friction ───────────────────────────────

const limitQs = bank('s-limiting-friction', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'You push a heavy box gently and it does not move. How does the friction force compare with your push?', o: ['It is exactly equal and opposite to your push', 'It is bigger than your push', 'It is at its maximum value', 'It is zero'], e: 'Static friction matches the push exactly — no more, no less — so the box stays in equilibrium.', h: 'The box is in equilibrium.' },
    uz: { p: 'Ogʻir qutini sekin itarasiz va u qimirlamaydi. Ishqalanish kuchi itarishingizga nisbatan qanday?', o: ['U itarishingizga aniq teng va qarama-qarshi', 'U itarishingizdan katta', 'U eng katta qiymatida', 'U nolga teng'], e: 'Tinchlikdagi ishqalanish itarishga aniq mos keladi — ortiq ham, kam ham emas — shuning uchun quti muvozanatda qoladi.', h: 'Quti muvozanatda.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Static friction has a maximum value. Push harder than that and the object starts to slide.', e: 'True. This maximum is the limiting friction. Once your push exceeds it, the forces no longer balance and the object accelerates.', h: 'Friction cannot grow forever.' },
    uz: { p: 'Tinchlikdagi ishqalanishning eng katta qiymati bor. Undan kuchliroq itarsangiz, jism sirpana boshlaydi.', e: 'Toʻgʻri. Bu eng katta qiymat — chegaraviy ishqalanish. Itarishingiz undan oshishi bilan kuchlar endi muvozanatlashmaydi va jism tezlanadi.', h: 'Ishqalanish cheksiz oʻsa olmaydi.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the limiting friction between two surfaces depend on?', o: ['How hard the surfaces are pressed together, and what they are made of', 'Only the area of contact', 'Only the speed of the object', 'Only the colour of the surfaces'], e: 'F_max = μN: the normal force N says how hard the surfaces press together, and the coefficient μ describes the pair of materials.', h: 'Look at the formula F_max = μN.' },
    uz: { p: 'Ikki sirt orasidagi chegaraviy ishqalanish nimaga bogʻliq?', o: ['Sirtlar bir-biriga qanchalik kuchli bosilganiga va ular nimadan yasalganiga', 'Faqat tegish yuzasiga', 'Faqat jism tezligiga', 'Faqat sirtlar rangiga'], e: 'F_max = μN: normal kuch N sirtlar qanchalik kuchli bosilishini koʻrsatadi, μ koeffitsienti esa materiallar juftligini tavsiflaydi.', h: 'F_max = μN formulasiga qarang.' },
  },
  {
    t: 'num', a: 40, u: 'N', d: 1,
    en: { p: 'A box presses on the floor with a normal force of 100 N. The coefficient of static friction is 0.40. What is the limiting friction?', s: ['F_max = μN', 'F_max = 0.40 × 100', 'F_max = 40 N'], e: 'Any push below 40 N is matched by friction; anything above 40 N starts the box sliding.', h: 'Multiply μ by the normal force.' },
    uz: { p: 'Quti polga 100 N normal kuch bilan bosadi. Tinchlikdagi ishqalanish koeffitsienti 0.40. Chegaraviy ishqalanish qancha?', s: ['F_max = μN', 'F_max = 0.40 × 100', 'F_max = 40 N'], e: '40 N dan kam har qanday itarishga ishqalanish mos keladi; 40 N dan ortigʻi qutini sirpantira boshlaydi.', h: 'μ ni normal kuchga koʻpaytiring.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'The limiting friction on a box is 40 N. Match each sideways push with the friction force.', pairs: [['10 N', '10 N'], ['25 N', '25 N'], ['40 N', '40 N (on the point of sliding)'], ['60 N', 'the box slides']], e: 'Below the limit, friction equals the push. At the limit the box is on the point of slipping; beyond it the box moves.', h: 'Static friction matches the push up to its maximum.' },
    uz: { p: 'Qutiga taʼsir etuvchi chegaraviy ishqalanish 40 N. Har bir yon tomonga itarishni ishqalanish kuchi bilan moslang.', pairs: [['10 N', '10 N'], ['25 N', '25 N'], ['40 N', '40 N (sirpanish arafasida)'], ['60 N', 'quti sirpanadi']], e: 'Chegaradan pastda ishqalanish itarishga teng. Chegarada quti sirpanish arafasida; undan ortiqda quti harakatlanadi.', h: 'Tinchlikdagi ishqalanish eng katta qiymatigacha itarishga mos keladi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the coefficient of friction, μ?', o: ['The ratio of limiting friction to normal force', 'The friction force in newtons', 'The area of the surfaces in contact', 'The speed at which sliding starts'], e: 'μ = F_max / N. It has no units, and it is a property of the two surfaces together, such as rubber on dry tarmac.', h: 'Rearrange F_max = μN.' },
    uz: { p: 'Ishqalanish koeffitsienti μ nima?', o: ['Chegaraviy ishqalanishning normal kuchga nisbati', 'Nyutonlarda ishqalanish kuchi', 'Tegib turgan sirtlar yuzasi', 'Sirpanish boshlanadigan tezlik'], e: 'μ = F_max / N. Uning birligi yoʻq va u ikki sirtning birgalikdagi xossasi, masalan quruq asfaltdagi rezina.', h: 'F_max = μN ni qayta ifodalang.' },
  },
  {
    t: 'num', a: 0.25, u: '', d: 2,
    en: { p: 'A 80 N block on a level bench starts to slide when pulled sideways with 20 N. What is the coefficient of static friction?', s: ['On a level bench, N = W = 80 N', 'μ = F_max / N = 20 / 80', 'μ = 0.25'], e: 'The pull at the moment of slipping equals the limiting friction, so it gives μ directly.', h: 'The 20 N pull equals the limiting friction.' },
    uz: { p: 'Gorizontal skameykadagi 80 N li brusok yon tomonga 20 N bilan tortilganda sirpana boshlaydi. Tinchlikdagi ishqalanish koeffitsienti qancha?', s: ['Gorizontal skameykada N = W = 80 N', 'μ = F_max / N = 20 / 80', 'μ = 0.25'], e: 'Sirpanish boshlangan paytdagi tortish chegaraviy ishqalanishga teng, shuning uchun u μ ni bevosita beradi.', h: '20 N tortish chegaraviy ishqalanishga teng.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Doubling the area of contact between a brick and the floor doubles the limiting friction.', e: 'False. For simple dry surfaces the limiting friction depends on the normal force and the materials, not the area. A brick on its side or on its end slips at the same push.', h: 'Look at what F_max = μN contains.' },
    uz: { p: 'Gʻisht va pol orasidagi tegish yuzasini ikki baravar oshirish chegaraviy ishqalanishni ikki baravar oshiradi.', e: 'Notoʻgʻri. Oddiy quruq sirtlar uchun chegaraviy ishqalanish yuzaga emas, normal kuch va materiallarga bogʻliq. Yonboshi yoki uchi bilan turgan gʻisht bir xil itarishda sirpanadi.', h: 'F_max = μN da nima bor, qarang.' },
  },
  {
    t: 'num', a: 60, u: 'N', d: 2,
    en: { p: 'A 150 N crate rests on a floor with μ = 0.40. What is the smallest sideways push that will start it moving?', s: ['N = 150 N on a level floor', 'F_max = 0.40 × 150', 'push needed = 60 N'], e: 'Anything above 60 N overcomes the limiting friction and the crate starts to slide.', h: 'Find the limiting friction.' },
    uz: { p: '150 N li yashik μ = 0.40 boʻlgan polda turibdi. Uni harakatga keltiradigan eng kichik yon tomonga itarish qancha?', s: ['Gorizontal polda N = 150 N', 'F_max = 0.40 × 150', 'kerakli itarish = 60 N'], e: '60 N dan ortiq har qanday kuch chegaraviy ishqalanishni yengadi va yashik sirpana boshlaydi.', h: 'Chegaraviy ishqalanishni toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Someone sits on the crate, doubling the normal force. What happens to the push needed to start it sliding?', o: ['It doubles', 'It halves', 'It stays the same', 'It becomes zero'], e: 'F_max = μN, so doubling N doubles the limiting friction — and the push needed.', h: 'F_max is proportional to N.' },
    uz: { p: 'Kimdir yashik ustiga oʻtiradi va normal kuch ikki baravar ortadi. Uni sirpantirish uchun kerakli itarishga nima boʻladi?', o: ['Ikki baravar ortadi', 'Ikki baravar kamayadi', 'Oʻzgarmaydi', 'Nolga teng boʻladi'], e: 'F_max = μN, demak N ni ikki baravar oshirish chegaraviy ishqalanishni — va kerakli itarishni — ikki baravar oshiradi.', h: 'F_max N ga proporsional.' },
  },
  {
    t: 'num', a: 0.58, u: '', d: 3, tol: 0.02,
    en: { p: 'A block on a tilting board starts to slide when the board reaches 30°. What is the coefficient of static friction?', s: ['On the point of sliding: W sin θ = μW cos θ', 'μ = tan θ = tan 30°', 'μ = 0.58'], e: 'The weight cancels out, so the angle of slipping depends only on μ: μ = tan θ. This is a neat way to measure μ with just a protractor.', h: 'At the point of slipping, the pull down the slope equals μN.' },
    uz: { p: 'Ogʻdiriladigan taxtadagi brusok taxta 30° ga yetganda sirpana boshlaydi. Tinchlikdagi ishqalanish koeffitsienti qancha?', s: ['Sirpanish arafasida: W sin θ = μW cos θ', 'μ = tan θ = tan 30°', 'μ = 0.58'], e: 'Ogʻirlik qisqarib ketadi, shuning uchun sirpanish burchagi faqat μ ga bogʻliq: μ = tan θ. Bu μ ni faqat transportir bilan oʻlchashning qulay usuli.', h: 'Sirpanish arafasida qiyalik boʻylab pastga tortish μN ga teng.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A heavy block and a light block made of the same material sit on the same tilting board. Which slides first as the board is tilted?', o: ['They start to slide at the same angle', 'The heavy block', 'The light block', 'Neither ever slides'], e: 'The slipping angle obeys tan θ = μ, which does not involve the weight. Doubling the weight doubles both the pull down the slope and the limiting friction.', h: 'Does the weight appear in μ = tan θ?' },
    uz: { p: 'Bir xil materialdan yasalgan ogʻir va yengil brusok bitta ogʻdiriladigan taxtada turibdi. Taxta ogʻdirilganda qaysi biri birinchi sirpanadi?', o: ['Ular bir xil burchakda sirpana boshlaydi', 'Ogʻir brusok', 'Yengil brusok', 'Hech biri hech qachon sirpanmaydi'], e: 'Sirpanish burchagi tan θ = μ ga boʻysunadi, unda ogʻirlik yoʻq. Ogʻirlikni ikki baravar oshirish ham qiyalik boʻylab pastga tortishni, ham chegaraviy ishqalanishni ikki baravar oshiradi.', h: 'μ = tan θ da ogʻirlik bormi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Once a box is sliding, the friction on it (kinetic friction) is usually…', o: ['a little smaller than the limiting static friction', 'much larger than the limiting static friction', 'zero', 'equal to the weight'], e: 'Kinetic friction is usually less than the maximum static friction. That is why a box is hardest to get moving, then easier to keep moving.', h: 'Is it harder to start a heavy box moving or to keep it moving?' },
    uz: { p: 'Quti sirpanayotgan paytda unga taʼsir etuvchi ishqalanish (sirpanish ishqalanishi) odatda…', o: ['chegaraviy tinchlikdagi ishqalanishdan biroz kichik', 'chegaraviy tinchlikdagi ishqalanishdan ancha katta', 'nolga teng', 'ogʻirlikka teng'], e: 'Sirpanish ishqalanishi odatda tinchlikdagi eng katta ishqalanishdan kam. Shuning uchun qutini joyidan qoʻzgʻatish eng qiyin, keyin harakatini davom ettirish osonroq.', h: 'Ogʻir qutini qoʻzgʻatish qiyinmi yoki harakatini davom ettirishmi?' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student pushes a 200 N box (μ = 0.5) on a level floor with 60 N. Which line is wrong?', lines: ['N = 200 N on the level floor', 'Limiting friction = 0.5 × 200 = 100 N', 'So the friction on the box is 100 N', 'The push is less than 100 N, so the box stays still'], e: 'μN is the MAXIMUM friction. With only a 60 N push, friction is 60 N — just enough to balance. If it were 100 N, the box would accelerate backwards!', h: 'Is friction always at its maximum?' },
    uz: { p: 'Oʻquvchi gorizontal poldagi 200 N li qutini (μ = 0.5) 60 N bilan itaradi. Qaysi qator notoʻgʻri?', lines: ['Gorizontal polda N = 200 N', 'Chegaraviy ishqalanish = 0.5 × 200 = 100 N', 'Demak qutiga taʼsir etuvchi ishqalanish 100 N', 'Itarish 100 N dan kam, demak quti joyida qoladi'], e: 'μN — ishqalanishning ENG KATTA qiymati. Faqat 60 N itarishda ishqalanish 60 N — muvozanat uchun aynan yetarli. Agar u 100 N boʻlganida, quti orqaga tezlanardi!', h: 'Ishqalanish doim eng katta qiymatidami?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'A sideways push on a heavy box is slowly increased from zero. Put what happens in order.', items: ['The push is small and friction matches it', 'The push grows and friction grows with it', 'Friction reaches its limit, μN', 'The push exceeds μN and the box starts to slide', 'Kinetic friction, a little smaller, now acts'], e: 'Static friction adjusts until it hits its limit; after that the box slides with slightly lower kinetic friction.', h: 'Friction keeps up with the push only so far.' },
    uz: { p: 'Ogʻir qutiga yon tomondan itarish noldan sekin oshiriladi. Nima boʻlishini tartiblang.', items: ['Itarish kichik va ishqalanish unga mos keladi', 'Itarish ortadi va ishqalanish u bilan birga ortadi', 'Ishqalanish oʻz chegarasi μN ga yetadi', 'Itarish μN dan oshadi va quti sirpana boshlaydi', 'Endi biroz kichikroq sirpanish ishqalanishi taʼsir etadi'], e: 'Tinchlikdagi ishqalanish chegarasiga yetguncha moslashadi; shundan keyin quti biroz kichikroq sirpanish ishqalanishi bilan sirpanadi.', h: 'Ishqalanish itarishga faqat maʼlum chegaragacha ergasha oladi.' },
  },
  {
    t: 'fill', a: 0.6, d: 2, tol: 0.02,
    en: { p: 'Complete the sentence.', sen: 'A 50 N block on a level table starts to slide at a sideways pull of 30 N, so μ = ___.', e: 'The pull at the moment of slipping is the limiting friction, so μ = 30 / 50 = 0.6.', h: 'μ = F_max / N.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Gorizontal stoldagi 50 N li brusok yon tomonga 30 N tortishda sirpana boshlaydi, demak μ = ___.', e: 'Sirpanish paytidagi tortish chegaraviy ishqalanishga teng, demak μ = 30 / 50 = 0.6.', h: 'μ = F_max / N.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which pair of surfaces is likely to have the highest coefficient of friction?', o: ['Rubber on dry concrete', 'Ice on ice', 'Teflon on steel', 'Steel on oiled steel'], e: 'Rubber on dry concrete can have μ near 1; ice on ice and Teflon on steel are below 0.1; oil makes steel very slippery.', h: 'Which would you choose for shoe soles?' },
    uz: { p: 'Qaysi sirtlar juftligi eng katta ishqalanish koeffitsientiga ega boʻlishi ehtimoli bor?', o: ['Quruq betondagi rezina', 'Muzdagi muz', 'Poʻlatdagi teflon', 'Moylangan poʻlatdagi poʻlat'], e: 'Quruq betondagi rezinada μ 1 ga yaqin boʻlishi mumkin; muzdagi muz va poʻlatdagi teflon 0.1 dan past; moy poʻlatni juda sirpanchiq qiladi.', h: 'Poyabzal tagi uchun qaysi birini tanlagan boʻlardingiz?' },
  },
  {
    t: 'num', a: 24, u: 'N', d: 3,
    en: { p: 'A 60 N box rests on a floor with μ = 0.5. You pull up on it with 12 N while pushing it sideways. What is the largest sideways push before it slides?', s: ['N = 60 − 12 = 48 N', 'F_max = 0.5 × 48', 'largest push = 24 N'], e: 'Lifting reduces the normal force and therefore the limiting friction — which is why it is easier to drag a box while lifting one end.', h: 'Find the new normal force first.' },
    uz: { p: '60 N li quti μ = 0.5 boʻlgan polda turibdi. Siz uni yon tomonga itarar ekansiz, yuqoriga 12 N bilan tortasiz. Sirpanishdan oldingi eng katta yon tomonga itarish qancha?', s: ['N = 60 − 12 = 48 N', 'F_max = 0.5 × 48', 'eng katta itarish = 24 N'], e: 'Koʻtarish normal kuchni va demak chegaraviy ishqalanishni kamaytiradi — shuning uchun qutini bir uchini koʻtarib sudrash osonroq.', h: 'Avval yangi normal kuchni toping.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Friction is what lets you walk: your shoe pushes back on the ground, and friction from the ground pushes you forward.', e: 'True. Without friction (on smooth ice) your foot would just slide backwards. Static friction on the shoe points forwards.', h: 'Try walking on ice.' },
    uz: { p: 'Yurishga ishqalanish imkon beradi: poyabzalingiz yerni orqaga itaradi, yerdan ishqalanish esa sizni oldinga itaradi.', e: 'Toʻgʻri. Ishqalanishsiz (silliq muzda) oyogʻingiz shunchaki orqaga sirpanardi. Poyabzalga taʼsir etuvchi tinchlikdagi ishqalanish oldinga yoʻnalgan.', h: 'Muzda yurib koʻring.' },
  },
  {
    t: 'num', a: 3.6, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a wooden block of weight 6.0 N is pulled with a newton-meter across a bench. The reading climbs steadily and the block jerks into motion at 3.6 N. What is the limiting friction?', s: ['Just before slipping, the pull balances friction', 'F_max = the reading at the moment it moves', 'F_max = 3.6 N'], e: 'The peak reading, just before the block jerks forward, is the limiting friction. μ = 3.6 / 6.0 = 0.6 for this wood-on-bench pair.', h: 'Read the newton-meter at the instant the block starts to move.' },
    uz: { p: 'Amaliy: 6.0 N ogʻirlikdagi yogʻoch brusok dinamometr bilan skameyka boʻylab tortiladi. Koʻrsatkich bir tekis ortadi va brusok 3.6 N da sakrab harakatlana boshlaydi. Chegaraviy ishqalanish qancha?', s: ['Sirpanishdan sal oldin tortish ishqalanishni muvozanatlaydi', 'F_max = brusok qoʻzgʻalgan paytdagi koʻrsatkich', 'F_max = 3.6 N'], e: 'Brusok oldinga sakrashidan sal oldingi eng katta koʻrsatkich — chegaraviy ishqalanish. Bu yogʻoch–skameyka juftligi uchun μ = 3.6 / 6.0 = 0.6.', h: 'Dinamometrni brusok harakatlana boshlagan paytda oʻqing.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you repeat the pull five times and get peak readings of 3.6, 3.4, 3.8, 3.5 and 3.7 N. What is the best value for the limiting friction?', o: ['3.6 N ± 0.2 N', '3.8 N, the largest reading', '3.4 N, the smallest reading', '18 N, the total'], e: 'The mean is 18.0 / 5 = 3.6 N, and the readings spread about ±0.2 N around it. Friction is notoriously variable, so repeats are essential.', h: 'Average the readings and look at the spread.' },
    uz: { p: 'Amaliy: tortishni besh marta takrorlaysiz va eng katta koʻrsatkichlar 3.6, 3.4, 3.8, 3.5 va 3.7 N chiqadi. Chegaraviy ishqalanish uchun eng yaxshi qiymat qaysi?', o: ['3.6 N ± 0.2 N', '3.8 N, eng katta koʻrsatkich', '3.4 N, eng kichik koʻrsatkich', '18 N, yigʻindi'], e: 'Oʻrtacha qiymat 18.0 / 5 = 3.6 N, koʻrsatkichlar uning atrofida taxminan ±0.2 N ga tarqalgan. Ishqalanish juda oʻzgaruvchan, shuning uchun takrorlash zarur.', h: 'Koʻrsatkichlarni oʻrtachalang va tarqoqlikka qarang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do car tyres grip less well on a wet road?', o: ['Water reduces the coefficient of friction between rubber and road', 'Water increases the car’s weight', 'Water increases the area of contact', 'Water removes the normal force'], e: 'A film of water lubricates the contact, lowering μ and therefore the limiting friction available for braking and cornering.', h: 'Which part of μN changes?' },
    uz: { p: 'Nima uchun mashina shinalari hoʻl yoʻlda yomonroq ushlaydi?', o: ['Suv rezina va yoʻl orasidagi ishqalanish koeffitsientini kamaytiradi', 'Suv mashina ogʻirligini oshiradi', 'Suv tegish yuzasini oshiradi', 'Suv normal kuchni yoʻqotadi'], e: 'Suv qatlami tegishni moylaydi, μ ni va demak tormozlash va burilish uchun mavjud chegaraviy ishqalanishni kamaytiradi.', h: 'μN ning qaysi qismi oʻzgaradi?' },
  },
  {
    t: 'num', a: 39.2, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 10 kg box sits on a level floor with μ = 0.40. What is the limiting friction? (g = 9.8 N/kg)', s: ['N = mg = 10 × 9.8 = 98 N', 'F_max = 0.40 × 98', 'F_max = 39.2 N'], e: 'Always find the normal force first; on a level floor with no other vertical forces, it equals the weight.', h: 'Find N from the mass.' },
    uz: { p: '10 kg li quti μ = 0.40 boʻlgan gorizontal polda turibdi. Chegaraviy ishqalanish qancha? (g = 9.8 N/kg)', s: ['N = mg = 10 × 9.8 = 98 N', 'F_max = 0.40 × 98', 'F_max = 39.2 N'], e: 'Doim avval normal kuchni toping; boshqa vertikal kuchlar boʻlmagan gorizontal polda u ogʻirlikka teng.', h: 'Massadan N ni toping.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'F = μN gives the friction force on any object that is not moving.', e: 'False. μN is only the MAXIMUM static friction. Below that limit, friction is whatever is needed to balance the other forces, and could be much smaller.', h: 'Is the box always on the point of slipping?' },
    uz: { p: 'F = μN harakatlanmayotgan har qanday jismga taʼsir etuvchi ishqalanish kuchini beradi.', e: 'Notoʻgʻri. μN faqat tinchlikdagi ENG KATTA ishqalanish. Bu chegaradan pastda ishqalanish boshqa kuchlarni muvozanatlash uchun qancha kerak boʻlsa, shuncha boʻladi va ancha kichik boʻlishi mumkin.', h: 'Quti doim sirpanish arafasidami?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Climbers chalk their hands before a hard climb. What does the chalk do?', o: ['It dries sweat, raising the coefficient of friction between hand and rock', 'It makes the climber lighter', 'It increases the area of the hand', 'It reduces the normal force on the rock'], e: 'Sweat lubricates the skin and lowers μ. Dry, chalked hands grip better, so a smaller squeeze gives the friction needed.', h: 'Which part of μN does chalk change?' },
    uz: { p: 'Alpinistlar qiyin koʻtarilishdan oldin qoʻllariga boʻr surtadi. Boʻr nima qiladi?', o: ['U terni quritib, qoʻl va qoya orasidagi ishqalanish koeffitsientini oshiradi', 'U alpinistni yengillashtiradi', 'U qoʻl yuzasini oshiradi', 'U qoyaga normal kuchni kamaytiradi'], e: 'Ter terini moylaydi va μ ni kamaytiradi. Quruq, boʻr surtilgan qoʻllar yaxshiroq ushlaydi, shuning uchun kerakli ishqalanish uchun kamroq siqish kifoya.', h: 'Boʻr μN ning qaysi qismini oʻzgartiradi?' },
  },
]);

export const sLimitingFriction: Lesson = {
  id: 's-limiting-friction',
  title: 'Limiting Friction',
  tagline: 'Friction holds — until it reaches its limit',
  level: 2,
  hook: 'Push a heavy sofa gently: nothing. Push harder: still nothing. Then suddenly it lurches forward. What changed at that moment?',
  teaser: 'Next time: lifting heavy loads with a rope and a few wheels.',
  concepts: [
    { heading: 'Static friction adjusts', body: 'While an object stays still, **static friction** is exactly as big as it needs to be to balance the other forces. Push with 10 N and friction gives 10 N; push with 25 N and it gives 25 N.' },
    { heading: 'The limit', body: 'Static friction has a **maximum**, the **limiting friction**: **F_max = μN**. Push harder than μN and the object **starts to slide**. At exactly μN it is **on the point of slipping**.' },
    { heading: 'The coefficient μ', body: '**μ** (the coefficient of static friction) has no units and describes a **pair of surfaces**: about 0.8–1.0 for rubber on dry concrete, under 0.1 for ice on ice. It does not depend on the **area** of contact for simple dry surfaces.' },
    { heading: 'Measuring μ', body: 'Pull a block with a newton-meter and note the reading as it **just starts to move**: μ = F / N. Or tilt a board until the block slips: then **μ = tan θ**, whatever the block’s weight. Once sliding, **kinetic friction** is usually a little smaller.' },
  ],
  formulas: [
    {
      name: 'Limiting friction',
      expr: 'F_max = μN',
      vars: [
        { sym: 'F_max', meaning: 'maximum (limiting) static friction', unit: 'N' },
        { sym: 'μ', meaning: 'coefficient of static friction (no units)', unit: '' },
        { sym: 'N', meaning: 'normal contact force', unit: 'N' },
      ],
      note: 'Static friction can be anything from zero up to μN. It only equals μN when the object is on the point of slipping.',
    },
  ],
  visual: { kind: 'free-body', params: { friction: 1 }, caption: 'Turn friction on and raise the push slowly: the block stays still until the push exceeds the limiting friction μN, then it accelerates.' },
  worked: {
    title: 'Measuring μ on a tilting board',
    steps: ['A block sits on a board that is slowly tilted', 'It starts to slide at θ = 30°', 'On the point of slipping: W sin θ = μW cos θ', 'μ = tan 30° = 0.58 — the same for any weight of block'],
  },
  objectives: ['Explain that static friction matches the applied force up to a limit', 'Use F_max = μN to find the limiting friction, the push needed or μ', 'Describe two ways to measure the coefficient of friction'],
  realWorld: 'Tyre and shoe manufacturers measure μ on wet and dry surfaces; anti-lock brakes keep tyres just below the limit of slipping, where the grip is greatest.',
  questions: limitQs.questions,
  review: ['Static friction equals the push until it reaches its limit.', 'Limiting friction: F_max = μN.', 'μ depends on the surfaces, not the area of contact.', 'On a tilting board, slipping starts when tan θ = μ.'],
};

export const sLimitingFrictionUz: LessonPack = {
  c: [
    ['Tinchlikdagi ishqalanish moslashadi', 'Jism joyida qolar ekan, **tinchlikdagi ishqalanish** boshqa kuchlarni muvozanatlash uchun aynan qancha kerak boʻlsa, shuncha boʻladi. 10 N bilan itarsangiz, ishqalanish 10 N beradi; 25 N bilan itarsangiz, 25 N beradi.'],
    ['Chegara', 'Tinchlikdagi ishqalanishning **eng katta qiymati** bor — **chegaraviy ishqalanish**: **F_max = μN**. μN dan kuchliroq itarsangiz, jism **sirpana boshlaydi**. Aynan μN da u **sirpanish arafasida**.'],
    ['μ koeffitsienti', '**μ** (tinchlikdagi ishqalanish koeffitsienti) birliksiz va **sirtlar juftligini** tavsiflaydi: quruq betondagi rezina uchun taxminan 0.8–1.0, muzdagi muz uchun 0.1 dan kam. Oddiy quruq sirtlar uchun u tegish **yuzasiga** bogʻliq emas.'],
    ['μ ni oʻlchash', 'Brusokni dinamometr bilan torting va u **endi harakatlana boshlagan** paytdagi koʻrsatkichni yozing: μ = F / N. Yoki brusok sirpanguncha taxtani ogʻdiring: unda brusok ogʻirligidan qatʼi nazar **μ = tan θ**. Sirpanish boshlangach, **sirpanish ishqalanishi** odatda biroz kichikroq boʻladi.'],
  ],
  f: [{ n: 'Chegaraviy ishqalanish', v: ['tinchlikdagi eng katta (chegaraviy) ishqalanish', 'tinchlikdagi ishqalanish koeffitsienti (birliksiz)', 'normal taʼsir kuchi'], note: 'Tinchlikdagi ishqalanish noldan μN gacha istalgan qiymatda boʻlishi mumkin. U faqat jism sirpanish arafasida μN ga teng boʻladi.' }],
  cap: 'Ishqalanishni yoqing va itarishni sekin oshiring: brusok itarish chegaraviy ishqalanish μN dan oshguncha qimirlamaydi, keyin tezlanadi.',
  w: { t: 'Ogʻdiriladigan taxtada μ ni oʻlchash', s: ['Brusok sekin ogʻdirilayotgan taxtada turibdi', 'U θ = 30° da sirpana boshlaydi', 'Sirpanish arafasida: W sin θ = μW cos θ', 'μ = tan 30° = 0.58 — brusokning har qanday ogʻirligi uchun bir xil'] },
  obj: ['Tinchlikdagi ishqalanish qoʻyilgan kuchga maʼlum chegaragacha mos kelishini tushuntirish', 'Chegaraviy ishqalanishni, kerakli itarishni yoki μ ni topish uchun F_max = μN dan foydalanish', 'Ishqalanish koeffitsientini oʻlchashning ikki usulini tavsiflash'],
  rw: 'Shina va poyabzal ishlab chiqaruvchilar hoʻl va quruq sirtlarda μ ni oʻlchaydi; bloklanishga qarshi tormozlar shinalarni ushlash eng kuchli boʻlgan sirpanish chegarasidan sal pastda ushlab turadi.',
  r: ['Tinchlikdagi ishqalanish chegarasiga yetguncha itarishga teng.', 'Chegaraviy ishqalanish: F_max = μN.', 'μ tegish yuzasiga emas, sirtlarga bogʻliq.', 'Ogʻdiriladigan taxtada sirpanish tan θ = μ boʻlganda boshlanadi.'],
  hk: 'Ogʻir divanni sekin itaring: hech narsa. Kuchliroq itaring: baribir hech narsa. Soʻng u birdan oldinga siljiydi. Oʻsha paytda nima oʻzgardi?',
  tz: 'Keyingi safar: arqon va bir nechta gʻildirak bilan ogʻir yuklarni koʻtarish.',
  q: limitQs.uz,
};

// ─────────────────────────────── Pulley Systems ───────────────────────────────

const pulleyQs = bank('s-pulley-systems', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a single fixed pulley at the top of a flagpole do?', o: ['Changes the direction of the force: you pull down to lift the flag up', 'Halves the force you need', 'Doubles the force you need', 'Removes the weight of the flag'], e: 'A single fixed pulley gives no force advantage — the effort equals the load — but pulling down is much more convenient than climbing up.', h: 'Compare the rope tension on each side of the wheel.' },
    uz: { p: 'Bayroq ustuni tepasidagi bitta qoʻzgʻalmas blok nima qiladi?', o: ['Kuch yoʻnalishini oʻzgartiradi: bayroqni yuqoriga koʻtarish uchun pastga tortasiz', 'Kerakli kuchni ikki baravar kamaytiradi', 'Kerakli kuchni ikki baravar oshiradi', 'Bayroq ogʻirligini yoʻqotadi'], e: 'Bitta qoʻzgʻalmas blok kuchdan yutuq bermaydi — qoʻyilgan kuch yukka teng — lekin pastga tortish yuqoriga chiqishdan ancha qulay.', h: 'Gʻildirakning har ikki tomonidagi arqon tarangligini solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In an ideal pulley system, the tension is the same all the way along one continuous rope.', e: 'True. With a light rope and frictionless pulleys, one rope carries one tension. That is the key to every pulley calculation.', h: 'One rope, one tension.' },
    uz: { p: 'Ideal blok tizimida bitta uzluksiz arqon boʻylab taranglik hamma joyda bir xil.', e: 'Toʻgʻri. Yengil arqon va ishqalanishsiz bloklarda bitta arqon bitta taranglikka ega. Bu har bir blok hisobining kaliti.', h: 'Bitta arqon — bitta taranglik.' },
  },
  {
    t: 'num', a: 100, u: 'N', d: 1,
    en: { p: 'A 200 N load hangs from a single movable pulley supported by two sections of rope. What effort is needed to hold it still (ideal pulley)?', s: ['Two rope sections support the load: 2T = 200', 'T = 200 / 2', 'effort = 100 N'], e: 'Each section carries the same tension, so two sections share the load: the effort is half the load.', h: 'Count the rope sections holding up the movable pulley.' },
    uz: { p: '200 N li yuk ikki arqon boʻlagi ushlab turgan bitta qoʻzgʻaluvchan blokda osilgan. Uni ushlab turish uchun qancha kuch kerak (ideal blok)?', s: ['Yukni ikki arqon boʻlagi ushlab turadi: 2T = 200', 'T = 200 / 2', 'qoʻyilgan kuch = 100 N'], e: 'Har bir boʻlak bir xil taranglikka ega, shuning uchun ikki boʻlak yukni boʻlishadi: qoʻyilgan kuch yukning yarmi.', h: 'Qoʻzgʻaluvchan blokni ushlab turgan arqon boʻlaklarini sanang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do you find the mechanical advantage of an ideal pulley system?', o: ['Count the rope sections supporting the moving pulley block', 'Count all the pulleys, fixed and moving', 'Measure the length of the rope', 'Count the turns of the wheels'], e: 'Each supporting section pulls up with tension T, so n sections give nT. The effort is T = load / n, and the mechanical advantage is n.', h: 'Which rope sections hold the load up?' },
    uz: { p: 'Ideal blok tizimining kuchdan yutugʻi qanday topiladi?', o: ['Harakatlanuvchi blok guruhini ushlab turgan arqon boʻlaklarini sanash orqali', 'Barcha bloklarni — qoʻzgʻalmas va qoʻzgʻaluvchanlarni sanash orqali', 'Arqon uzunligini oʻlchash orqali', 'Gʻildiraklar aylanishlarini sanash orqali'], e: 'Har bir ushlab turuvchi boʻlak yuqoriga T taranglik bilan tortadi, demak n boʻlak nT beradi. Qoʻyilgan kuch T = yuk / n, kuchdan yutuq esa n.', h: 'Qaysi arqon boʻlaklari yukni ushlab turadi?' },
  },
  {
    t: 'num', a: 150, u: 'N', d: 2,
    en: { p: 'A 600 N engine is held by a pulley block with 4 supporting rope sections. What effort holds it still (ideal pulleys)?', s: ['4T = 600', 'T = 600 / 4', 'effort = 150 N'], e: 'Four sections share the load equally, so the effort is a quarter of the weight.', h: 'Divide the load by the number of supporting sections.' },
    uz: { p: '600 N li dvigatel 4 ta ushlab turuvchi arqon boʻlagi boʻlgan blok guruhida osilgan. Uni ushlab turish uchun qancha kuch kerak (ideal bloklar)?', s: ['4T = 600', 'T = 600 / 4', 'qoʻyilgan kuch = 150 N'], e: 'Toʻrt boʻlak yukni teng boʻlishadi, demak qoʻyilgan kuch ogʻirlikning choragi.', h: 'Yukni ushlab turuvchi boʻlaklar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'With a pulley system of mechanical advantage 4, how far must you pull the rope to raise the load by 1 m?', o: ['4 m', '1 m', '0.25 m', '16 m'], e: 'Each of the 4 supporting sections must shorten by 1 m, so 4 m of rope pass through your hands. You trade a smaller force for a longer distance.', h: 'Every supporting section has to get shorter by 1 m.' },
    uz: { p: 'Kuchdan yutugʻi 4 boʻlgan blok tizimida yukni 1 m ga koʻtarish uchun arqonni qancha tortishingiz kerak?', o: ['4 m', '1 m', '0.25 m', '16 m'], e: '4 ta ushlab turuvchi boʻlakning har biri 1 m ga qisqarishi kerak, demak qoʻlingizdan 4 m arqon oʻtadi. Kichikroq kuchni uzunroq masofaga almashtirasiz.', h: 'Har bir ushlab turuvchi boʻlak 1 m ga qisqarishi kerak.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A pulley system that halves the force you need also halves the work you do to lift the load.', e: 'False. You pull with half the force over twice the distance, so the work (force × distance) is the same. Machines cannot reduce the work needed — they can only spread it out.', h: 'Work = force × distance.' },
    uz: { p: 'Kerakli kuchni ikki baravar kamaytiradigan blok tizimi yukni koʻtarish uchun bajariladigan ishni ham ikki baravar kamaytiradi.', e: 'Notoʻgʻri. Yarim kuch bilan ikki baravar uzun masofaga tortasiz, demak ish (kuch × masofa) bir xil. Mexanizmlar kerakli ishni kamaytira olmaydi — faqat uni taqsimlay oladi.', h: 'Ish = kuch × masofa.' },
  },
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'A 900 N load is held still by an effort of 300 N in an ideal pulley system. How many rope sections support the load?', s: ['n = load / effort', 'n = 900 / 300', 'n = 3'], e: 'Three supporting sections give a mechanical advantage of 3.', h: 'Each section carries the same tension as the effort.' },
    uz: { p: '900 N li yuk ideal blok tizimida 300 N kuch bilan ushlab turilibdi. Yukni nechta arqon boʻlagi ushlab turadi?', s: ['n = yuk / qoʻyilgan kuch', 'n = 900 / 300', 'n = 3'], e: 'Uchta ushlab turuvchi boʻlak kuchdan 3 baravar yutuq beradi.', h: 'Har bir boʻlak qoʻyilgan kuch bilan bir xil taranglikka ega.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each ideal pulley set-up with the effort needed to hold a 120 N load.', pairs: [['Single fixed pulley', '120 N'], ['2 supporting sections', '60 N'], ['3 supporting sections', '40 N'], ['6 supporting sections', '20 N']], e: 'Effort = 120 / n. The fixed pulley has n = 1: it only changes the direction.', h: 'Divide 120 N by the number of supporting sections.' },
    uz: { p: 'Har bir ideal blok tuzilishini 120 N li yukni ushlab turish uchun kerakli kuch bilan moslang.', pairs: [['Bitta qoʻzgʻalmas blok', '120 N'], ['2 ta ushlab turuvchi boʻlak', '60 N'], ['3 ta ushlab turuvchi boʻlak', '40 N'], ['6 ta ushlab turuvchi boʻlak', '20 N']], e: 'Qoʻyilgan kuch = 120 / n. Qoʻzgʻalmas blokda n = 1: u faqat yoʻnalishni oʻzgartiradi.', h: '120 N ni ushlab turuvchi boʻlaklar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A real pulley block has mechanical advantage 4 on paper, but you need 180 N, not 150 N, to lift a 600 N load. Why?', o: ['Friction in the pulleys and the weight of the moving block add to the effort', 'The rope is too long', 'Gravity is stronger in the workshop', 'The load gets heavier as it rises'], e: 'Real pulleys have friction, and the moving pulley block has weight too; both add to what you must pull. The actual force ratio is 600 / 180 ≈ 3.3.', h: 'What does the ideal calculation leave out?' },
    uz: { p: 'Haqiqiy blok guruhining kuchdan yutugʻi qogʻozda 4, lekin 600 N li yukni koʻtarish uchun sizga 150 N emas, 180 N kerak. Nima uchun?', o: ['Bloklardagi ishqalanish va harakatlanuvchi blok ogʻirligi qoʻyilgan kuchga qoʻshiladi', 'Arqon juda uzun', 'Ustaxonada gravitatsiya kuchliroq', 'Yuk koʻtarilgan sari ogʻirlashadi'], e: 'Haqiqiy bloklarda ishqalanish bor, harakatlanuvchi blok guruhining ham ogʻirligi bor; ikkalasi ham tortishingiz kerak boʻlgan kuchga qoʻshiladi. Haqiqiy kuchlar nisbati 600 / 180 ≈ 3.3.', h: 'Ideal hisob nimani eʼtiborga olmaydi?' },
  },
  {
    t: 'num', a: 83, u: '%', d: 3, tol: 0.02,
    en: { p: 'That real pulley block lifts 600 N by 1.0 m while you pull 4.0 m of rope with 180 N. What is its efficiency?', s: ['Useful work = 600 × 1.0 = 600 J', 'Work put in = 180 × 4.0 = 720 J', 'efficiency = 600 / 720 = 83%'], e: 'About 17% of your work goes into friction in the pulleys and lifting the moving block.', h: 'Efficiency = useful work out ÷ work in.' },
    uz: { p: 'Oʻsha haqiqiy blok guruhi 600 N ni 1.0 m ga koʻtaradi, siz esa 180 N bilan 4.0 m arqon tortasiz. Uning FIK i qancha?', s: ['Foydali ish = 600 × 1.0 = 600 J', 'Sarflangan ish = 180 × 4.0 = 720 J', 'FIK = 600 / 720 = 83%'], e: 'Ishingizning taxminan 17% i bloklardagi ishqalanishga va harakatlanuvchi blokni koʻtarishga ketadi.', h: 'FIK = foydali ish ÷ sarflangan ish.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the effort in an ideal pulley system in order.', items: ['Draw a line around the moving pulley block and its load', 'Count the rope sections crossing that line', 'Note that each section carries the same tension T', 'Write nT = load', 'Effort = T = load / n'], e: 'Isolating the moving block and counting the rope sections that hold it up is the cleanest way to find n.', h: 'Isolate the part that moves with the load.' },
    uz: { p: 'Ideal blok tizimida qoʻyilgan kuchni topish bosqichlarini tartiblang.', items: ['Harakatlanuvchi blok guruhi va uning yuki atrofida chiziq chizish', 'Oʻsha chiziqni kesib oʻtgan arqon boʻlaklarini sanash', 'Har bir boʻlak bir xil T taranglikka ega ekanini qayd etish', 'nT = yuk deb yozish', 'Qoʻyilgan kuch = T = yuk / n'], e: 'Harakatlanuvchi blokni ajratib, uni ushlab turgan arqon boʻlaklarini sanash n ni topishning eng toza usuli.', h: 'Yuk bilan birga harakatlanadigan qismni ajrating.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a pulley system with one fixed and one movable pulley, holding a 300 N load with 2 supporting sections. Which line is wrong?', lines: ['The rope tension is the same everywhere', 'Two sections hold up the movable pulley, so 2T = 300 N', 'There are two pulleys, so the effort is 300 / 4 = 75 N', 'The effort is T = 150 N'], e: 'Count rope sections supporting the load, not pulleys. Here n = 2, so the effort is 150 N; the fixed pulley just turns the rope round.', h: 'What should be counted: pulleys or supporting rope sections?' },
    uz: { p: 'Oʻquvchi bitta qoʻzgʻalmas va bitta qoʻzgʻaluvchan blokli, 300 N yukni 2 ta ushlab turuvchi boʻlak bilan ushlab turgan tizimni tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Arqon tarangligi hamma joyda bir xil', 'Qoʻzgʻaluvchan blokni ikki boʻlak ushlab turadi, demak 2T = 300 N', 'Ikkita blok bor, demak qoʻyilgan kuch 300 / 4 = 75 N', 'Qoʻyilgan kuch T = 150 N'], e: 'Bloklarni emas, yukni ushlab turgan arqon boʻlaklarini sanang. Bu yerda n = 2, demak qoʻyilgan kuch 150 N; qoʻzgʻalmas blok faqat arqonni burib beradi.', h: 'Nimani sanash kerak: bloklarnimi yoki ushlab turuvchi arqon boʻlaklarinimi?' },
  },
  {
    t: 'num', a: 245, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A 50 kg sack is lifted at a steady speed with an ideal pulley system with 2 supporting sections. What effort is needed? (g = 9.8 N/kg)', s: ['Load = 50 × 9.8 = 490 N', 'Steady speed means equilibrium: 2T = 490', 'effort = 245 N'], e: 'Lifting at a steady speed needs the same force as holding still, because there is no acceleration.', h: 'Steady speed is still equilibrium.' },
    uz: { p: '50 kg li qop 2 ta ushlab turuvchi boʻlakli ideal blok tizimi bilan oʻzgarmas tezlikda koʻtariladi. Qancha kuch kerak? (g = 9.8 N/kg)', s: ['Yuk = 50 × 9.8 = 490 N', 'Oʻzgarmas tezlik muvozanatni bildiradi: 2T = 490', 'qoʻyilgan kuch = 245 N'], e: 'Oʻzgarmas tezlikda koʻtarish joyida ushlab turish bilan bir xil kuch talab qiladi, chunki tezlanish yoʻq.', h: 'Oʻzgarmas tezlik ham muvozanat.' },
  },
  {
    t: 'fill', a: 5, d: 2,
    en: { p: 'Complete the sentence.', sen: 'An ideal pulley system in which an effort of 80 N holds up a 400 N load has a mechanical advantage of ___.', e: 'MA = load / effort = 400 / 80 = 5, so 5 rope sections support the load.', h: 'Mechanical advantage = load ÷ effort.' },
    uz: { p: 'Gapni toʻldiring.', sen: '80 N kuch 400 N yukni ushlab turadigan ideal blok tizimining kuchdan yutugʻi ___ ga teng.', e: 'Kuchdan yutuq = yuk / qoʻyilgan kuch = 400 / 80 = 5, demak yukni 5 ta arqon boʻlagi ushlab turadi.', h: 'Kuchdan yutuq = yuk ÷ qoʻyilgan kuch.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do cranes on building sites use pulley blocks with many rope sections?', o: ['So a motor with a modest pulling force can lift very heavy loads', 'So the load rises faster', 'To make the cable shorter', 'To remove the need for a motor'], e: 'Many sections multiply the force: the motor pulls with a fraction of the load’s weight, at the cost of reeling in more cable.', h: 'Force is traded for distance.' },
    uz: { p: 'Nima uchun qurilish maydonlaridagi kranlar koʻp arqon boʻlakli blok guruhlaridan foydalanadi?', o: ['Oʻrtacha tortish kuchiga ega dvigatel juda ogʻir yuklarni koʻtara olishi uchun', 'Yuk tezroq koʻtarilishi uchun', 'Trosni qisqartirish uchun', 'Dvigatelga ehtiyojni yoʻqotish uchun'], e: 'Koʻp boʻlaklar kuchni koʻpaytiradi: dvigatel yuk ogʻirligining bir qismi bilan tortadi, buning evaziga koʻproq tros oʻraydi.', h: 'Kuch masofaga almashtiriladi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A fixed pulley at the top of a system often adds no mechanical advantage, but makes the effort act in a more convenient direction.', e: 'True. It simply turns the rope around: the tension on both sides is the same, so you can pull down instead of up.', h: 'Pulling down lets you use your body weight.' },
    uz: { p: 'Tizim tepasidagi qoʻzgʻalmas blok koʻpincha kuchdan yutuq qoʻshmaydi, lekin qoʻyilgan kuchni qulayroq yoʻnalishda taʼsir ettiradi.', e: 'Toʻgʻri. U shunchaki arqonni burib beradi: ikkala tomondagi taranglik bir xil, shuning uchun yuqoriga emas, pastga tortishingiz mumkin.', h: 'Pastga tortish tana ogʻirligingizdan foydalanishga imkon beradi.' },
  },
  {
    t: 'num', a: 0.5, u: 'm', d: 2,
    en: { p: 'A pulley system has 6 supporting rope sections. You pull 3.0 m of rope through. How far does the load rise?', s: ['load distance = rope pulled / n', '= 3.0 / 6', '= 0.5 m'], e: 'Six sections share the 3.0 m: each shortens by 0.5 m, and so does the load’s rise.', h: 'The load moves n times less than the rope you pull.' },
    uz: { p: 'Blok tizimida 6 ta ushlab turuvchi arqon boʻlagi bor. Siz 3.0 m arqon tortasiz. Yuk qancha koʻtariladi?', s: ['yuk masofasi = tortilgan arqon / n', '= 3.0 / 6', '= 0.5 m'], e: 'Olti boʻlak 3.0 m ni boʻlishadi: har biri 0.5 m ga qisqaradi, yuk ham shuncha koʻtariladi.', h: 'Yuk siz tortgan arqondan n baravar kam harakatlanadi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A person sits in a bosun’s chair and pulls themselves up with a rope over a single fixed pulley, holding the free end. How many rope sections support them?', o: ['Two: the section to the chair and the section to their hands', 'One: only the section to the chair', 'Zero: they are lifting themselves', 'Four'], e: 'Both sections hang down to the person: one tied to the chair, one held in their hands. So 2T = their weight, and they only pull with half their weight.', h: 'Count every section of rope that pulls up on the person-plus-chair.' },
    uz: { p: 'Odam osma oʻrindiqda oʻtiribdi va bitta qoʻzgʻalmas blok orqali oʻtgan arqonning boʻsh uchini ushlab, oʻzini yuqoriga tortmoqda. Uni nechta arqon boʻlagi ushlab turadi?', o: ['Ikkita: oʻrindiqqa boradigan boʻlak va qoʻllariga boradigan boʻlak', 'Bitta: faqat oʻrindiqqa boradigan boʻlak', 'Nol: u oʻzini oʻzi koʻtarmoqda', 'Toʻrtta'], e: 'Ikkala boʻlak ham odamga osilib tushadi: biri oʻrindiqqa bogʻlangan, biri uning qoʻlida. Demak 2T = uning ogʻirligi va u faqat ogʻirligining yarmi bilan tortadi.', h: 'Odam-va-oʻrindiqni yuqoriga tortayotgan har bir arqon boʻlagini sanang.' },
  },
  {
    t: 'num', a: 7.5, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you build a pulley system with 2 supporting sections and hang a 1.5 kg mass. What should a newton-meter on the free end read when holding it still, if the pulleys were ideal? (g = 10 N/kg)', s: ['Load = 1.5 × 10 = 15 N', '2T = 15', 'ideal reading = 7.5 N'], e: 'Your real reading will be a little higher because the moving pulley has weight and the axles have friction. Weigh the moving pulley separately to account for part of the difference.', h: 'Weight of the load, then divide by the number of supporting sections.' },
    uz: { p: 'Amaliy: 2 ta ushlab turuvchi boʻlakli blok tizimini yigʻasiz va 1.5 kg li yuk osasiz. Bloklar ideal boʻlganda, yukni joyida ushlab turgan boʻsh uchdagi dinamometr nimani koʻrsatishi kerak? (g = 10 N/kg)', s: ['Yuk = 1.5 × 10 = 15 N', '2T = 15', 'ideal koʻrsatkich = 7.5 N'], e: 'Haqiqiy koʻrsatkichingiz biroz yuqoriroq boʻladi, chunki harakatlanuvchi blokning ogʻirligi bor va oʻqlarda ishqalanish bor. Farqning bir qismini hisobga olish uchun harakatlanuvchi blokni alohida torting.', h: 'Yuk ogʻirligi, soʻng ushlab turuvchi boʻlaklar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your pulley readings are 8.4 N when pulling the load up slowly and 6.8 N when letting it down slowly. The ideal value is 7.5 N. What explains the difference?', o: ['Friction opposes the motion: it adds to the effort going up and helps you going down', 'The load changes mass', 'The newton-meter is broken', 'Gravity is weaker when the load moves down'], e: 'Friction always opposes the motion, so it raises the force needed to lift and lowers the force needed to lower. Averaging the two (7.6 N) gets close to the frictionless value.', h: 'Which way does friction act in each case?' },
    uz: { p: 'Amaliy: blok tizimidagi koʻrsatkichlaringiz yukni sekin yuqoriga tortganda 8.4 N, sekin pastga tushirganda 6.8 N. Ideal qiymat 7.5 N. Farqni nima tushuntiradi?', o: ['Ishqalanish harakatga qarshi: yuqoriga koʻtarishda kuchga qoʻshiladi, pastga tushirishda yordam beradi', 'Yuk massasi oʻzgaradi', 'Dinamometr buzilgan', 'Yuk pastga harakatlanganda gravitatsiya kuchsizroq'], e: 'Ishqalanish doim harakatga qarshi, shuning uchun koʻtarish uchun kerakli kuchni oshiradi, tushirish uchun kerakli kuchni kamaytiradi. Ikkalasini oʻrtachalash (7.6 N) ishqalanishsiz qiymatga yaqinlashadi.', h: 'Har bir holatda ishqalanish qaysi tomonga taʼsir etadi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which statement about an ideal pulley system is correct?', o: ['Effort × distance pulled = load × distance raised', 'Effort × load = distance pulled × distance raised', 'Effort = load × number of sections', 'Distance pulled = distance raised'], e: 'Work in equals work out for an ideal machine: a smaller effort moves a correspondingly longer distance.', h: 'Think about energy conservation.' },
    uz: { p: 'Ideal blok tizimi haqidagi qaysi fikr toʻgʻri?', o: ['Qoʻyilgan kuch × tortilgan masofa = yuk × koʻtarilgan masofa', 'Qoʻyilgan kuch × yuk = tortilgan masofa × koʻtarilgan masofa', 'Qoʻyilgan kuch = yuk × boʻlaklar soni', 'Tortilgan masofa = koʻtarilgan masofa'], e: 'Ideal mexanizmda sarflangan ish olingan ishga teng: kichikroq kuch mos ravishda uzunroq masofaga harakatlanadi.', h: 'Energiyaning saqlanishini oʻylang.' },
  },
  {
    t: 'num', a: 120, u: 'N', d: 3,
    en: { p: 'A 200 N load hangs from a movable pulley that itself weighs 40 N. Two rope sections support the pulley. What effort holds it still (no friction)?', s: ['Total supported = 200 + 40 = 240 N', '2T = 240', 'effort = 120 N'], e: 'The effort is 120 N; the pulley’s own weight adds 20 N to the 100 N an ideal light pulley would need.', h: 'Add the pulley’s weight to the load.' },
    uz: { p: '200 N li yuk oʻzi 40 N boʻlgan qoʻzgʻaluvchan blokda osilgan. Blokni ikki arqon boʻlagi ushlab turadi. Uni ushlab turish uchun qancha kuch kerak (ishqalanishsiz)?', s: ['Ushlab turiladigan jami = 200 + 40 = 240 N', '2T = 240', 'qoʻyilgan kuch = 120 N'], e: 'Qoʻyilgan kuch 120 N; blokning oʻz ogʻirligi ideal yengil blokka kerak boʻladigan 100 N ga 20 N qoʻshadi.', h: 'Blok ogʻirligini yukka qoʻshing.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The more pulleys a system has, the less force you always need, even if they are arranged so that only one rope section holds the load.', e: 'False. What matters is the number of rope sections supporting the load. Fixed pulleys that only redirect the rope add nothing to the mechanical advantage — and they add friction.', h: 'Count supporting sections, not wheels.' },
    uz: { p: 'Tizimda bloklar qancha koʻp boʻlsa, hatto ular yukni faqat bitta arqon boʻlagi ushlab turadigan tarzda joylashgan boʻlsa ham, doim shuncha kam kuch kerak.', e: 'Notoʻgʻri. Yukni ushlab turgan arqon boʻlaklari soni muhim. Faqat arqon yoʻnalishini oʻzgartiradigan qoʻzgʻalmas bloklar kuchdan yutuqqa hech narsa qoʻshmaydi — va ishqalanish qoʻshadi.', h: 'Gʻildiraklarni emas, ushlab turuvchi boʻlaklarni sanang.' },
  },
  {
    t: 'num', a: 75, u: 'N', d: 2,
    en: { p: 'A climber hauls a 300 N bag up a cliff with an ideal pulley system of mechanical advantage 4. What effort is needed?', s: ['E = L / n', 'E = 300 / 4', 'E = 75 N'], e: 'Four supporting sections share the 300 N bag, so the climber pulls with only 75 N — but must pull 4 m of rope for every metre the bag rises.', h: 'Divide the load by the mechanical advantage.' },
    uz: { p: 'Alpinist 300 N li sumkani kuchdan yutugʻi 4 boʻlgan ideal blok tizimi bilan qoyaga tortib chiqaradi. Qancha kuch kerak?', s: ['E = L / n', 'E = 300 / 4', 'E = 75 N'], e: 'Toʻrt ushlab turuvchi boʻlak 300 N li sumkani boʻlishadi, shuning uchun alpinist faqat 75 N bilan tortadi — lekin sumka har metr koʻtarilishi uchun 4 m arqon tortishi kerak.', h: 'Yukni kuchdan yutuqqa boʻling.' },
  },
]);

export const sPulleySystems: Lesson = {
  id: 's-pulley-systems',
  title: 'Pulley Systems',
  tagline: 'Share the load between rope sections',
  level: 2,
  hook: 'A mechanic lifts a 600 N engine out of a car by pulling a chain with one hand. How can one arm hold up so much weight?',
  teaser: 'Next time: objects that move but are still in equilibrium.',
  concepts: [
    { heading: 'One rope, one tension', body: 'In an ideal pulley system the rope is light and the pulleys turn without friction, so **one continuous rope has the same tension T everywhere**. Every calculation starts from this.' },
    { heading: 'Count the supporting sections', body: 'Draw a line around the **moving pulley block** and its load. If **n** rope sections cross that line, each pulls up with T, so **nT = load** and the **effort is load / n**. The **mechanical advantage** is n.' },
    { heading: 'Force for distance', body: 'To raise the load by h, each of the n sections must shorten by h, so you pull **n × h** of rope. Effort × distance = load × height: an ideal machine **does not reduce the work**, it spreads it over a longer distance.' },
    { heading: 'Real pulleys', body: 'Friction at the axles and the **weight of the moving block** mean the real effort is larger than load / n, and the efficiency is below 100%. A fixed pulley on its own gives no force advantage but lets you **pull down** instead of up.' },
  ],
  formulas: [
    {
      name: 'Effort in an ideal pulley system',
      expr: 'E = L / n',
      vars: [
        { sym: 'E', meaning: 'effort (rope tension)', unit: 'N' },
        { sym: 'L', meaning: 'load being supported', unit: 'N' },
        { sym: 'n', meaning: 'number of rope sections supporting the moving block', unit: '' },
      ],
      note: 'Assumes a light rope, frictionless pulleys and a weightless moving block. The rope pulled is n times the height raised.',
    },
  ],
  visual: { kind: 'free-body', caption: 'In equilibrium the upward pulls balance the weight. A pulley block shares that upward pull between n rope sections, each carrying the same tension.' },
  worked: {
    title: 'Lifting an engine',
    steps: ['A 600 N engine hangs from a pulley block with 4 supporting rope sections', 'Ideal effort: E = 600 / 4 = 150 N', 'To raise it 0.50 m, pull 4 × 0.50 = 2.0 m of chain', 'Check the work: 150 × 2.0 = 300 J = 600 × 0.50'],
  },
  objectives: ['Explain why one rope carries one tension in an ideal pulley system', 'Find the effort and mechanical advantage by counting supporting rope sections', 'Relate force, distance and efficiency in real pulley systems'],
  realWorld: 'Sailing boats, cranes, lifts and rescue teams all use pulley blocks so that a modest pull — from a winch, a motor or a person — can move a heavy load.',
  questions: pulleyQs.questions,
  review: ['Ideal pulleys: one rope carries one tension everywhere.', 'Effort = load / n, where n is the number of supporting sections.', 'You pull n times as far as the load rises: the work is not reduced.', 'Friction and the moving block’s weight make real efforts larger.'],
};

export const sPulleySystemsUz: LessonPack = {
  c: [
    ['Bitta arqon, bitta taranglik', 'Ideal blok tizimida arqon yengil va bloklar ishqalanishsiz aylanadi, shuning uchun **bitta uzluksiz arqonda taranglik T hamma joyda bir xil**. Har bir hisob shundan boshlanadi.'],
    ['Ushlab turuvchi boʻlaklarni sanang', '**Harakatlanuvchi blok guruhi** va uning yuki atrofida chiziq chizing. Agar oʻsha chiziqni **n** ta arqon boʻlagi kesib oʻtsa, har biri yuqoriga T bilan tortadi, demak **nT = yuk** va **qoʻyilgan kuch yuk / n**. **Kuchdan yutuq** n ga teng.'],
    ['Kuch evaziga masofa', 'Yukni h ga koʻtarish uchun n ta boʻlakning har biri h ga qisqarishi kerak, shuning uchun siz **n × h** arqon tortasiz. Qoʻyilgan kuch × masofa = yuk × balandlik: ideal mexanizm **ishni kamaytirmaydi**, uni uzunroq masofaga taqsimlaydi.'],
    ['Haqiqiy bloklar', 'Oʻqlardagi ishqalanish va **harakatlanuvchi blok ogʻirligi** tufayli haqiqiy kuch yuk / n dan katta, FIK esa 100% dan past. Bitta qoʻzgʻalmas blokning oʻzi kuchdan yutuq bermaydi, lekin yuqoriga emas, **pastga tortishga** imkon beradi.'],
  ],
  f: [{ n: 'Ideal blok tizimidagi qoʻyilgan kuch', v: ['qoʻyilgan kuch (arqon tarangligi)', 'ushlab turiladigan yuk', 'harakatlanuvchi blokni ushlab turgan arqon boʻlaklari soni'], note: 'Yengil arqon, ishqalanishsiz bloklar va vaznsiz harakatlanuvchi blok nazarda tutiladi. Tortilgan arqon koʻtarilgan balandlikdan n baravar uzun.' }],
  cap: 'Muvozanatda yuqoriga tortishlar ogʻirlikni muvozanatlaydi. Blok guruhi bu yuqoriga tortishni har biri bir xil taranglikka ega n ta arqon boʻlagi orasida taqsimlaydi.',
  w: { t: 'Dvigatelni koʻtarish', s: ['600 N li dvigatel 4 ta ushlab turuvchi arqon boʻlakli blok guruhida osilgan', 'Ideal kuch: E = 600 / 4 = 150 N', 'Uni 0.50 m ga koʻtarish uchun 4 × 0.50 = 2.0 m zanjir torting', 'Ishni tekshiring: 150 × 2.0 = 300 J = 600 × 0.50'] },
  obj: ['Nima uchun ideal blok tizimida bitta arqon bitta taranglikka ega ekanini tushuntirish', 'Ushlab turuvchi arqon boʻlaklarini sanab qoʻyilgan kuch va kuchdan yutuqni topish', 'Haqiqiy blok tizimlarida kuch, masofa va FIK ni bogʻlash'],
  rw: 'Yelkanli qayiqlar, kranlar, liftlar va qutqaruv guruhlari blok guruhlaridan foydalanadi, shunda chigʻir, dvigatel yoki odamning oʻrtacha tortishi ogʻir yukni harakatga keltira oladi.',
  r: ['Ideal bloklar: bitta arqon hamma joyda bitta taranglikka ega.', 'Qoʻyilgan kuch = yuk / n, bu yerda n — ushlab turuvchi boʻlaklar soni.', 'Yuk koʻtarilganidan n baravar uzun tortasiz: ish kamaymaydi.', 'Ishqalanish va harakatlanuvchi blok ogʻirligi haqiqiy kuchni oshiradi.'],
  hk: 'Mexanik 600 N li dvigatelni mashinadan bir qoʻli bilan zanjir tortib koʻtaradi. Qanday qilib bitta qoʻl shuncha ogʻirlikni ushlab tura oladi?',
  tz: 'Keyingi safar: harakatlanayotgan, lekin baribir muvozanatdagi jismlar.',
  q: pulleyQs.uz,
};

export const NEW_STATICS_2 = [
  { unitId: 'statics-u1', lesson: sSlopeRest, uz: sSlopeRestUz, title: 'Qiyalikda turish', tagline: 'Oʻqlarni ogʻdiring — ogʻirlik ikkiga boʻlinadi', prediction: { en: 'A box sits still on a ramp. Is the ramp pushing on it with a force equal to its weight?', uz: 'Quti pandusda qimirlamay turibdi. Pandus uni ogʻirligiga teng kuch bilan itaryaptimi?' } },
  { unitId: 'statics-u1', lesson: sLimitingFriction, uz: sLimitingFrictionUz, title: 'Chegaraviy ishqalanish', tagline: 'Ishqalanish ushlab turadi — chegarasiga yetguncha', prediction: { en: 'You push a heavy box with 10 N and it does not move. How big is the friction on it: 10 N, more, or less?', uz: 'Ogʻir qutini 10 N bilan itarasiz va u qimirlamaydi. Unga taʼsir etuvchi ishqalanish qancha: 10 N, koʻproq yoki kamroq?' } },
  { unitId: 'statics-u1', lesson: sPulleySystems, uz: sPulleySystemsUz, title: 'Blok tizimlari', tagline: 'Yukni arqon boʻlaklari orasida taqsimlang', prediction: { en: 'Adding a second pulley wheel to a rope system: does it always make lifting easier?', uz: 'Arqon tizimiga ikkinchi blok gʻildiragini qoʻshish koʻtarishni doim osonlashtiradimi?' } },
];
