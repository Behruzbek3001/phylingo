import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 3: equilibrium in motion (unit “Forces in Balance”); the perpendicular distance and forces at a pivot (unit “Moments and Torque”). */

// ─────────────────────────────── Equilibrium in Motion ───────────────────────────────

const movingQs = bank('s-moving-eq', [
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An object moving in a straight line at a constant speed is in equilibrium.', e: 'True. Equilibrium means zero resultant force, and zero resultant force means zero acceleration — which includes moving steadily in a straight line.', h: 'Equilibrium is about acceleration, not speed.' },
    uz: { p: 'Toʻgʻri chiziq boʻylab oʻzgarmas tezlik bilan harakatlanayotgan jism muvozanatda.', e: 'Toʻgʻri. Muvozanat nol teng taʼsir etuvchi kuchni, nol teng taʼsir etuvchi kuch esa nol tezlanishni bildiradi — bunga toʻgʻri chiziq boʻylab bir tekis harakat ham kiradi.', h: 'Muvozanat tezlik haqida emas, tezlanish haqida.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A car drives along a straight, level road at a steady 25 m/s. How does the driving force compare with the total resistance?', o: ['They are equal', 'The driving force is bigger', 'The resistance is bigger', 'The driving force is zero'], e: 'Steady speed in a straight line means no acceleration, so the forward and backward forces must balance exactly.', h: 'Is the car speeding up or slowing down?' },
    uz: { p: 'Mashina toʻgʻri, gorizontal yoʻlda oʻzgarmas 25 m/s tezlik bilan ketmoqda. Tortish kuchi umumiy qarshilikka nisbatan qanday?', o: ['Ular teng', 'Tortish kuchi katta', 'Qarshilik katta', 'Tortish kuchi nolga teng'], e: 'Toʻgʻri chiziq boʻylab oʻzgarmas tezlik tezlanish yoʻqligini bildiradi, shuning uchun oldinga va orqaga kuchlar aniq muvozanatlashishi kerak.', h: 'Mashina tezlashyaptimi yoki sekinlashyaptimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Many people think a moving object needs a resultant force to keep it moving. What did Newton’s first law show instead?', o: ['With zero resultant force, a moving object keeps moving at a constant velocity', 'Moving objects always need a forward resultant force', 'All objects slow down and stop by themselves', 'Only stationary objects can be in equilibrium'], e: 'Things slow down on Earth because friction and drag act on them. Remove those and a moving object carries on unchanged, as spacecraft do.', h: 'Why does a puck slide so far on ice?' },
    uz: { p: 'Koʻp odamlar harakatlanayotgan jismga harakatini davom ettirish uchun teng taʼsir etuvchi kuch kerak deb oʻylaydi. Buning oʻrniga Nyutonning birinchi qonuni nimani koʻrsatdi?', o: ['Teng taʼsir etuvchi kuch nol boʻlganda harakatlanayotgan jism oʻzgarmas tezlik bilan harakatini davom ettiradi', 'Harakatlanayotgan jismlarga doim oldinga teng taʼsir etuvchi kuch kerak', 'Barcha jismlar oʻz-oʻzidan sekinlashib toʻxtaydi', 'Faqat tinch turgan jismlar muvozanatda boʻla oladi'], e: 'Yerda narsalar ishqalanish va qarshilik taʼsiri tufayli sekinlashadi. Ularni olib tashlang — harakatlanayotgan jism kosmik apparatlar kabi oʻzgarmasdan harakatini davom ettiradi.', h: 'Nima uchun shayba muzda shuncha uzoq sirpanadi?' },
  },
  {
    t: 'num', a: 60, u: 'N', d: 1,
    en: { p: 'A loaded cargo bike rides at a steady speed on a level road. Air resistance and friction on it total 60 N. What forward force do the wheels provide?', s: ['Steady speed: forward force = resistance', 'forward force = total resistance', 'F = 60 N'], e: 'At steady speed the driving force exactly matches the resistive forces; any more would speed the bike up.', h: 'Balanced forces.' },
    uz: { p: 'Yuklangan yuk velosipedi gorizontal yoʻlda oʻzgarmas tezlik bilan ketmoqda. Unga taʼsir etuvchi havo qarshiligi va ishqalanish jami 60 N. Gʻildiraklar qancha oldinga kuch beradi?', s: ['Oʻzgarmas tezlik: oldinga kuch = qarshilik', 'oldinga kuch = umumiy qarshilik', 'F = 60 N'], e: 'Oʻzgarmas tezlikda tortish kuchi qarshilik kuchlariga aniq mos keladi; ortiqchasi velosipedni tezlashtirardi.', h: 'Muvozanatlashgan kuchlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A skydiver reaches terminal velocity. Which statement is true?', o: ['Air resistance equals the skydiver’s weight', 'Air resistance is greater than the weight', 'There are no forces on the skydiver', 'The weight has become zero'], e: 'At terminal velocity the speed stops changing, so the forces balance: drag up = weight down. Both forces are still there.', h: 'Constant velocity means balanced forces.' },
    uz: { p: 'Parashyutchi oxirgi tezlikka erishadi. Qaysi fikr toʻgʻri?', o: ['Havo qarshiligi parashyutchi ogʻirligiga teng', 'Havo qarshiligi ogʻirlikdan katta', 'Parashyutchiga hech qanday kuch taʼsir etmaydi', 'Ogʻirlik nolga teng boʻlib qolgan'], e: 'Oxirgi tezlikda tezlik oʻzgarishdan toʻxtaydi, demak kuchlar muvozanatlashadi: yuqoriga qarshilik = pastga ogʻirlik. Ikkala kuch ham mavjud.', h: 'Oʻzgarmas tezlik muvozanatlashgan kuchlarni bildiradi.' },
  },
  {
    t: 'num', a: 784, u: 'N', d: 2, tol: 0.02,
    en: { p: 'An 80 kg skydiver falls at terminal velocity. How big is the air resistance? (g = 9.8 N/kg)', s: ['At terminal velocity, drag = weight', 'W = 80 × 9.8', 'drag = 784 N'], e: 'The drag has grown with speed until it matches the weight; from then on the skydiver falls at a constant speed.', h: 'Find the weight.' },
    uz: { p: '80 kg li parashyutchi oxirgi tezlikda tushmoqda. Havo qarshiligi qancha? (g = 9.8 N/kg)', s: ['Oxirgi tezlikda qarshilik = ogʻirlik', 'W = 80 × 9.8', 'qarshilik = 784 N'], e: 'Qarshilik tezlik bilan birga ogʻirlikka tenglashguncha ortgan; shundan keyin parashyutchi oʻzgarmas tezlik bilan tushadi.', h: 'Ogʻirlikni toping.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A lift moving upwards at a constant speed must have a cable tension greater than its weight.', e: 'False. Constant speed means no acceleration, so the tension equals the weight — whether the lift moves up, moves down or stays still.', h: 'What is the acceleration?' },
    uz: { p: 'Oʻzgarmas tezlik bilan yuqoriga harakatlanayotgan liftda tros tarangligi uning ogʻirligidan katta boʻlishi kerak.', e: 'Notoʻgʻri. Oʻzgarmas tezlik tezlanish yoʻqligini bildiradi, shuning uchun taranglik ogʻirlikka teng — lift yuqoriga, pastga harakatlanayotgan yoki joyida turgan boʻlishidan qatʼi nazar.', h: 'Tezlanish qancha?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 5000 N lift hangs from its cable. Match each motion with the cable tension.', pairs: [['At rest', '5000 N'], ['Rising at a steady 2 m/s', '5000 N (also)'], ['Speeding up while rising', 'more than 5000 N'], ['Slowing down while rising', 'less than 5000 N']], e: 'Only acceleration changes the tension. Steady motion in either direction needs exactly the weight.', h: 'Look for acceleration, not speed.' },
    uz: { p: '5000 N li lift trosda osilgan. Har bir harakatni tros tarangligi bilan moslang.', pairs: [['Tinch holatda', '5000 N'], ['Oʻzgarmas 2 m/s tezlik bilan koʻtarilmoqda', '5000 N (ham)'], ['Koʻtarilayotib tezlashmoqda', '5000 N dan koʻp'], ['Koʻtarilayotib sekinlashmoqda', '5000 N dan kam']], e: 'Taranglikni faqat tezlanish oʻzgartiradi. Har ikki yoʻnalishdagi bir tekis harakat aynan ogʻirlikka teng taranglik talab qiladi.', h: 'Tezlikni emas, tezlanishni qidiring.' },
  },
  {
    t: 'num', a: 150, u: 'N', d: 2,
    en: { p: 'A boy pulls a sledge across flat snow at a steady speed with a horizontal rope. The friction on the sledge is 150 N. What is the tension in the rope?', s: ['Steady speed: horizontal forces balance', 'T = friction', 'T = 150 N'], e: 'The rope only needs to match the friction. Pulling harder would make the sledge accelerate.', h: 'Steady speed in a straight line.' },
    uz: { p: 'Bola chanani tekis qor ustida gorizontal arqon bilan oʻzgarmas tezlikda tortmoqda. Chanaga taʼsir etuvchi ishqalanish 150 N. Arqondagi taranglik qancha?', s: ['Oʻzgarmas tezlik: gorizontal kuchlar muvozanatlashadi', 'T = ishqalanish', 'T = 150 N'], e: 'Arqon faqat ishqalanishga tenglashishi kerak. Kuchliroq tortish chanani tezlashtirardi.', h: 'Toʻgʻri chiziq boʻylab oʻzgarmas tezlik.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A plane cruises at a constant height and a constant speed in a straight line. Which pairs of forces balance?', o: ['Lift balances weight, and thrust balances drag', 'Lift balances thrust, and drag balances weight', 'Thrust balances weight only', 'No forces balance: it is moving'], e: 'Vertically, lift = weight keeps the height constant; horizontally, thrust = drag keeps the speed constant.', h: 'Check vertical and horizontal separately.' },
    uz: { p: 'Samolyot oʻzgarmas balandlik va oʻzgarmas tezlikda toʻgʻri chiziq boʻylab uchmoqda. Qaysi kuchlar juftligi muvozanatlashadi?', o: ['Koʻtarish kuchi ogʻirlikni, tortish kuchi qarshilikni muvozanatlaydi', 'Koʻtarish kuchi tortish kuchini, qarshilik ogʻirlikni muvozanatlaydi', 'Tortish kuchi faqat ogʻirlikni muvozanatlaydi', 'Hech qaysi kuchlar muvozanatlashmaydi: u harakatlanmoqda'], e: 'Vertikal boʻyicha koʻtarish kuchi = ogʻirlik balandlikni oʻzgarmas saqlaydi; gorizontal boʻyicha tortish kuchi = qarshilik tezlikni oʻzgarmas saqlaydi.', h: 'Vertikal va gorizontalni alohida tekshiring.' },
  },
  {
    t: 'num', a: 30, u: 'N', d: 3,
    en: { p: 'A 60 N box is pushed up a smooth 30° ramp at a steady speed by a force along the ramp. What is that force?', s: ['Steady speed: forces along the ramp balance', 'push = W sin 30° = 60 × 0.5', 'push = 30 N'], e: 'Moving steadily up the slope is still equilibrium, so the push only has to match the component of the weight down the slope.', h: 'Same as holding it still on a smooth slope.' },
    uz: { p: '60 N li quti silliq 30° li pandus boʻylab yuqoriga pandus boʻylab yoʻnalgan kuch bilan oʻzgarmas tezlikda itarilmoqda. Bu kuch qancha?', s: ['Oʻzgarmas tezlik: pandus boʻylab kuchlar muvozanatlashadi', 'itarish = W sin 30° = 60 × 0.5', 'itarish = 30 N'], e: 'Qiyalik boʻylab bir tekis yuqoriga harakat ham muvozanat, shuning uchun itarish faqat ogʻirlikning qiyalik boʻylab pastga tashkil etuvchisiga teng boʻlishi kerak.', h: 'Silliq qiyalikda joyida ushlab turish bilan bir xil.' },
  },
  {
    t: 'spot', a: 1, d: 2,
    en: { p: 'A student describes a car cruising at a steady 30 m/s on a level motorway. Which line is wrong?', lines: ['The car’s velocity is not changing', 'So there must be a forward resultant force keeping it moving', 'The driving force equals the air resistance plus rolling friction', 'The normal forces from the road balance the weight'], e: 'No resultant force is needed to keep moving at constant velocity. The engine’s force only replaces what drag and friction take away.', h: 'Does constant velocity need a resultant force?' },
    uz: { p: 'Oʻquvchi gorizontal avtomagistralda oʻzgarmas 30 m/s tezlikda ketayotgan mashinani tavsiflaydi. Qaysi qator notoʻgʻri?', lines: ['Mashina tezligi oʻzgarmayapti', 'Demak uni harakatda saqlab turgan oldinga teng taʼsir etuvchi kuch boʻlishi kerak', 'Tortish kuchi havo qarshiligi va dumalash ishqalanishi yigʻindisiga teng', 'Yoʻlning normal kuchlari ogʻirlikni muvozanatlaydi'], e: 'Oʻzgarmas tezlikda harakatni davom ettirish uchun teng taʼsir etuvchi kuch kerak emas. Dvigatel kuchi faqat qarshilik va ishqalanish olib ketganini qoplaydi.', h: 'Oʻzgarmas tezlikka teng taʼsir etuvchi kuch kerakmi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'A skydiver jumps from a plane. Put the stages in order.', items: ['Weight is much bigger than drag, so she accelerates', 'Speed rises and drag grows', 'Drag approaches the weight, and the acceleration falls', 'Drag equals weight: terminal velocity, equilibrium'], e: 'Drag rises with speed until it balances the weight. From then on she is in equilibrium, falling at a constant speed.', h: 'Drag depends on speed.' },
    uz: { p: 'Parashyutchi samolyotdan sakraydi. Bosqichlarni tartiblang.', items: ['Ogʻirlik qarshilikdan ancha katta, shuning uchun u tezlanadi', 'Tezlik ortadi va qarshilik kuchayadi', 'Qarshilik ogʻirlikka yaqinlashadi va tezlanish kamayadi', 'Qarshilik ogʻirlikka teng: oxirgi tezlik, muvozanat'], e: 'Qarshilik tezlik bilan ogʻirlikni muvozanatlaguncha ortadi. Shundan keyin u muvozanatda, oʻzgarmas tezlik bilan tushadi.', h: 'Qarshilik tezlikka bogʻliq.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A ball moves in a circle at a constant speed on the end of a string. Is it in equilibrium?', o: ['No: its direction changes, so it is accelerating and there is a resultant force', 'Yes: its speed is constant', 'Yes: the string tension balances its weight', 'No: its speed is changing'], e: 'Velocity includes direction. The direction changes continually, so the ball accelerates towards the centre; the string provides that resultant force.', h: 'Is velocity constant, or just speed?' },
    uz: { p: 'Ip uchidagi shar oʻzgarmas tezlik kattaligi bilan aylana boʻylab harakatlanmoqda. U muvozanatdami?', o: ['Yoʻq: uning yoʻnalishi oʻzgaradi, demak u tezlanmoqda va teng taʼsir etuvchi kuch bor', 'Ha: uning tezligi oʻzgarmas', 'Ha: ip tarangligi uning ogʻirligini muvozanatlaydi', 'Yoʻq: uning tezligi kattaligi oʻzgarmoqda'], e: 'Tezlik yoʻnalishni ham oʻz ichiga oladi. Yoʻnalish doim oʻzgaradi, shuning uchun shar markazga qarab tezlanadi; bu teng taʼsir etuvchi kuchni ip beradi.', h: 'Tezlik vektori oʻzgarmasmi yoki faqat kattaligimi?' },
  },
  {
    t: 'fill', a: 0, u: 'm/s²', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A train travelling at a constant 40 m/s on a straight track has an acceleration of ___ m/s².', e: 'Constant velocity means no change in velocity, so the acceleration is zero and the forces on the train balance.', h: 'Is the velocity changing?' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Toʻgʻri yoʻlda oʻzgarmas 40 m/s tezlikda ketayotgan poyezdning tezlanishi ___ m/s².', e: 'Oʻzgarmas tezlik tezlik oʻzgarmasligini bildiradi, shuning uchun tezlanish nol va poyezdga taʼsir etuvchi kuchlar muvozanatlashadi.', h: 'Tezlik oʻzgaryaptimi?' },
  },
  {
    t: 'num', a: 2000, u: 'N', d: 2,
    en: { p: 'A truck tows a car at a steady speed. The car’s rolling friction and drag total 2000 N. What is the tension in the tow rope?', s: ['The car is in equilibrium', 'T = total resistance on the car', 'T = 2000 N'], e: 'The rope pulls the car forwards with exactly the force that the resistances pull it back.', h: 'Draw the free-body diagram of the car only.' },
    uz: { p: 'Yuk mashinasi yengil mashinani oʻzgarmas tezlikda shatakka olmoqda. Yengil mashinaning dumalash ishqalanishi va havo qarshiligi jami 2000 N. Shatak arqonidagi taranglik qancha?', s: ['Yengil mashina muvozanatda', 'T = yengil mashinaga umumiy qarshilik', 'T = 2000 N'], e: 'Arqon yengil mashinani qarshiliklar orqaga qancha tortsa, aynan shuncha kuch bilan oldinga tortadi.', h: 'Faqat yengil mashinaning erkin jism diagrammasini chizing.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car cruising at a steady speed starts to climb a hill. To keep the same speed, what must the driver do?', o: ['Increase the driving force, to balance the extra weight component down the hill', 'Reduce the driving force', 'Keep the driving force the same', 'Switch off the engine'], e: 'On the hill a new backward force, W sin θ, joins drag and friction. The driving force must rise to match it, or the car slows down.', h: 'A new force appears on the hill.' },
    uz: { p: 'Oʻzgarmas tezlikda ketayotgan mashina tepalikka chiqa boshlaydi. Tezlikni saqlash uchun haydovchi nima qilishi kerak?', o: ['Tepalik boʻylab pastga qoʻshimcha ogʻirlik tashkil etuvchisini muvozanatlash uchun tortish kuchini oshirishi', 'Tortish kuchini kamaytirishi', 'Tortish kuchini oʻzgartirmasligi', 'Dvigatelni oʻchirishi'], e: 'Tepalikda qarshilik va ishqalanishga yangi orqaga kuch W sin θ qoʻshiladi. Tortish kuchi unga tenglashish uchun ortishi kerak, aks holda mashina sekinlashadi.', h: 'Tepalikda yangi kuch paydo boʻladi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A ball rolling at a steady speed across a perfectly frictionless, level surface would need no force at all to keep it moving.', e: 'True. With no friction and no drag, nothing slows it, so no forward force is needed: the resultant is zero and it keeps its velocity.', h: 'What would slow it down?' },
    uz: { p: 'Mutlaqo ishqalanishsiz, gorizontal sirtda oʻzgarmas tezlik bilan dumalayotgan sharga harakatini davom ettirish uchun umuman kuch kerak boʻlmasdi.', e: 'Toʻgʻri. Ishqalanish va qarshilik boʻlmasa, uni hech narsa sekinlashtirmaydi, shuning uchun oldinga kuch kerak emas: teng taʼsir etuvchi nol va u tezligini saqlaydi.', h: 'Uni nima sekinlashtirardi?' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 3,
    en: { p: 'A 40 N block slides down a 30° slope at a constant speed. What is the friction force on it?', s: ['Constant speed: forces along the slope balance', 'friction = W sin 30° = 40 × 0.5', 'friction = 20 N'], e: 'Sliding at constant speed is equilibrium too: kinetic friction exactly matches the pull down the slope.', h: 'Treat it like a block at rest on the slope.' },
    uz: { p: '40 N li brusok 30° li qiyalikdan oʻzgarmas tezlik bilan sirpanib tushmoqda. Unga taʼsir etuvchi ishqalanish kuchi qancha?', s: ['Oʻzgarmas tezlik: qiyalik boʻylab kuchlar muvozanatlashadi', 'ishqalanish = W sin 30° = 40 × 0.5', 'ishqalanish = 20 N'], e: 'Oʻzgarmas tezlikda sirpanish ham muvozanat: sirpanish ishqalanishi qiyalik boʻylab pastga tortishga aniq teng.', h: 'Uni qiyalikda tinch turgan brusok kabi koʻring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A space probe coasts between planets, far from any star, with its engines off. What happens to its velocity?', o: ['It stays constant: no resultant force acts', 'It slowly decreases to zero', 'It slowly increases', 'It drops instantly to zero'], e: 'With almost no gravity, drag or friction, the resultant force is effectively zero, so the probe keeps the same velocity for years.', h: 'Newton’s first law, with nothing to slow it down.' },
    uz: { p: 'Kosmik zond yulduzlardan uzoqda, dvigatellari oʻchiq holda sayyoralar orasida inersiya bilan uchmoqda. Uning tezligiga nima boʻladi?', o: ['Oʻzgarmaydi: teng taʼsir etuvchi kuch taʼsir etmaydi', 'Asta-sekin nolgacha kamayadi', 'Asta-sekin ortadi', 'Bir zumda nolga tushadi'], e: 'Gravitatsiya, qarshilik va ishqalanish deyarli boʻlmagani uchun teng taʼsir etuvchi kuch amalda nol, shuning uchun zond yillar davomida bir xil tezlikni saqlaydi.', h: 'Nyutonning birinchi qonuni — uni sekinlashtiradigan hech narsa yoʻq.' },
  },
  {
    t: 'num', a: 0.25, u: 'm/s', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: in the friction lab you pull a block across the bench with a newton-meter, keeping the reading steady at 2.4 N. Two light gates 0.50 m apart time it at 2.0 s. What is its speed, and is it in equilibrium?', s: ['speed = distance / time', '= 0.50 / 2.0', '= 0.25 m/s, steady, so the 2.4 N pull balances kinetic friction'], e: 'A steady reading and a steady speed mean equilibrium: kinetic friction is 2.4 N. Check by timing two halves of the run — they should match if the speed really is constant.', h: 'Distance over time; then think about the forces.' },
    uz: { p: 'Amaliy: ishqalanish laboratoriyasida brusokni dinamometr bilan skameyka boʻylab tortasiz va koʻrsatkichni 2.4 N da barqaror ushlab turasiz. Bir-biridan 0.50 m uzoqlikdagi ikki yorugʻlik darvozasi vaqtni 2.0 s deb qayd etadi. Uning tezligi qancha va u muvozanatdami?', s: ['tezlik = masofa / vaqt', '= 0.50 / 2.0', '= 0.25 m/s, barqaror, demak 2.4 N tortish sirpanish ishqalanishini muvozanatlaydi'], e: 'Barqaror koʻrsatkich va barqaror tezlik muvozanatni bildiradi: sirpanish ishqalanishi 2.4 N. Yoʻlning ikki yarmini alohida vaqtlab tekshiring — tezlik haqiqatan oʻzgarmas boʻlsa, ular mos kelishi kerak.', h: 'Masofa boʻlinsin vaqtga; soʻng kuchlar haqida oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you drop a ball bearing into a tall tube of glycerol and mark its position every second. The gaps between marks grow at first, then become equal. What do the equal gaps show?', o: ['It has reached terminal velocity: drag plus upthrust balance its weight', 'It has stopped moving', 'Its weight has disappeared', 'It is still accelerating steadily'], e: 'Equal distances in equal times mean a constant velocity, so the forces balance. Measure the terminal velocity from the equal gaps only.', h: 'What do equal distances in equal times mean?' },
    uz: { p: 'Amaliy: baland glitserin naychasiga poʻlat sharcha tashlaysiz va uning holatini har soniyada belgilaysiz. Belgilar orasidagi masofalar avval ortadi, soʻng teng boʻladi. Teng masofalar nimani koʻrsatadi?', o: ['U oxirgi tezlikka erishgan: qarshilik va Arximed kuchi birgalikda ogʻirligini muvozanatlaydi', 'U harakatdan toʻxtagan', 'Uning ogʻirligi yoʻqolgan', 'U hali ham bir tekis tezlanmoqda'], e: 'Teng vaqtlarda teng masofalar oʻzgarmas tezlikni bildiradi, demak kuchlar muvozanatlashgan. Oxirgi tezlikni faqat teng masofalardan oʻlchang.', h: 'Teng vaqtlarda teng masofalar nimani bildiradi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these is NOT in equilibrium?', o: ['A bus pulling away from a bus stop', 'A book lying on a desk', 'A lift moving down at a steady speed', 'A boat drifting at a constant velocity'], e: 'The bus is speeding up, so its velocity is changing and there is a resultant forward force. The others have constant velocity (some of them zero).', h: 'Which one is changing velocity?' },
    uz: { p: 'Quyidagilardan qaysi biri muvozanatda EMAS?', o: ['Bekatdan joʻnayotgan avtobus', 'Partada yotgan kitob', 'Oʻzgarmas tezlik bilan pastga tushayotgan lift', 'Oʻzgarmas tezlik bilan suzib ketayotgan qayiq'], e: 'Avtobus tezlashmoqda, demak tezligi oʻzgarmoqda va oldinga teng taʼsir etuvchi kuch bor. Qolganlarining tezligi oʻzgarmas (baʼzilarida nol).', h: 'Qaysi birining tezligi oʻzgarmoqda?' },
  },
  {
    t: 'num', a: 4900, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 500 kg lift moves down at a steady 1.5 m/s. What is the tension in its cable? (g = 9.8 N/kg)', s: ['Steady speed: T = W', 'W = 500 × 9.8', 'T = 4900 N'], e: 'The direction and size of the steady velocity do not matter: the tension equals the weight.', h: 'Is there any acceleration?' },
    uz: { p: '500 kg li lift oʻzgarmas 1.5 m/s tezlik bilan pastga tushmoqda. Uning trosidagi taranglik qancha? (g = 9.8 N/kg)', s: ['Oʻzgarmas tezlik: T = W', 'W = 500 × 9.8', 'T = 4900 N'], e: 'Oʻzgarmas tezlikning yoʻnalishi va kattaligi ahamiyatsiz: taranglik ogʻirlikka teng.', h: 'Tezlanish bormi?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'If the forces on a moving object balance, it will gradually come to a stop.', e: 'False. Balanced forces mean no acceleration, so the object keeps its velocity. It only slows if the backward forces are bigger.', h: 'Slowing down is a kind of acceleration.' },
    uz: { p: 'Agar harakatlanayotgan jismga taʼsir etuvchi kuchlar muvozanatlashsa, u asta-sekin toʻxtaydi.', e: 'Notoʻgʻri. Muvozanatlashgan kuchlar tezlanish yoʻqligini bildiradi, shuning uchun jism tezligini saqlaydi. U faqat orqaga kuchlar katta boʻlsagina sekinlashadi.', h: 'Sekinlashish ham tezlanishning bir turi.' },
  },
]);

export const sMovingEq: Lesson = {
  id: 's-moving-eq',
  title: 'Equilibrium in Motion',
  tagline: 'Balanced forces do not mean standing still',
  level: 1,
  hook: 'A car cruises down the motorway at 30 m/s with its engine roaring. Are the forces on it balanced — or is something winning?',
  teaser: 'Next time: why the angle of a force changes its turning effect.',
  concepts: [
    { heading: 'Equilibrium is about acceleration', body: 'An object is in **equilibrium** when the resultant force on it is **zero**. That means **zero acceleration** — the object is either at rest **or moving at a constant velocity** (steady speed in a straight line).' },
    { heading: 'No force needed to keep moving', body: 'Newton’s first law: with no resultant force, a moving object **keeps moving** unchanged. On Earth, things slow down only because **friction and drag** act on them. An engine’s job at steady speed is to **replace** what those forces take away.' },
    { heading: 'Steady motion examples', body: 'A car at a steady speed: **driving force = drag + friction**. A plane cruising level: **lift = weight** and **thrust = drag**. A skydiver at terminal velocity: **drag = weight**. A lift moving steadily: **tension = weight**, up or down.' },
    { heading: 'Not equilibrium', body: 'Speeding up, slowing down and **changing direction** all change the velocity, so they need a resultant force. A ball whirled in a circle at a steady speed is **not** in equilibrium — its direction keeps changing.' },
  ],
  formulas: [
    {
      name: 'Equilibrium at constant velocity',
      expr: 'ΣF = 0 ⇔ a = 0',
      vars: [
        { sym: 'ΣF', meaning: 'resultant force', unit: 'N' },
        { sym: 'a', meaning: 'acceleration', unit: 'm/s²' },
      ],
      note: 'Zero resultant force means zero acceleration: at rest, or moving with constant speed in a straight line.',
    },
  ],
  visual: { kind: 'free-body', caption: 'When the backward force grows to match the push, the resultant is zero and the speed stops changing — the cart is in equilibrium while it moves.' },
  worked: {
    title: 'Towing at a steady speed',
    steps: ['A truck tows a car at a steady 15 m/s on a level road', 'Forces on the car: rope tension forwards; drag and rolling friction backwards, totalling 2000 N', 'Steady velocity, so ΣF = 0', 'Rope tension T = 2000 N — no more is needed to keep the car moving'],
  },
  objectives: ['State that equilibrium means zero acceleration, at rest or at constant velocity', 'Identify the balanced forces on objects moving at a steady speed', 'Distinguish steady motion from motion that needs a resultant force'],
  realWorld: 'Cruise control in a car keeps the driving force equal to the resistive forces, so the car stays in equilibrium at a steady speed on a level road.',
  questions: movingQs.questions,
  review: ['Equilibrium: ΣF = 0, so a = 0.', 'At rest and at constant velocity are both equilibrium.', 'At steady speed, the driving force only balances friction and drag.', 'Changing speed or direction needs a resultant force.'],
};

export const sMovingEqUz: LessonPack = {
  c: [
    ['Muvozanat — tezlanish haqida', 'Jismga taʼsir etuvchi teng taʼsir etuvchi kuch **nol** boʻlganda u **muvozanat**da. Bu **nol tezlanish** demak — jism yoki tinch turadi, **yoki oʻzgarmas tezlik bilan harakatlanadi** (toʻgʻri chiziq boʻylab bir tekis).'],
    ['Harakatni davom ettirish uchun kuch kerak emas', 'Nyutonning birinchi qonuni: teng taʼsir etuvchi kuch boʻlmasa, harakatlanayotgan jism **harakatini oʻzgarishsiz davom ettiradi**. Yerda narsalar faqat **ishqalanish va qarshilik** taʼsiri tufayli sekinlashadi. Oʻzgarmas tezlikda dvigatelning vazifasi — shu kuchlar olib ketganini **qoplash**.'],
    ['Bir tekis harakat misollari', 'Oʻzgarmas tezlikdagi mashina: **tortish kuchi = qarshilik + ishqalanish**. Gorizontal uchayotgan samolyot: **koʻtarish kuchi = ogʻirlik** va **tortish kuchi = qarshilik**. Oxirgi tezlikdagi parashyutchi: **qarshilik = ogʻirlik**. Bir tekis harakatlanayotgan lift: yuqoriga ham, pastga ham **taranglik = ogʻirlik**.'],
    ['Muvozanat emas', 'Tezlashish, sekinlashish va **yoʻnalishni oʻzgartirish** tezlikni oʻzgartiradi, shuning uchun ularga teng taʼsir etuvchi kuch kerak. Oʻzgarmas tezlik kattaligi bilan aylana boʻylab aylantirilayotgan shar muvozanatda **emas** — uning yoʻnalishi doim oʻzgaradi.'],
  ],
  f: [{ n: 'Oʻzgarmas tezlikdagi muvozanat', v: ['teng taʼsir etuvchi kuch', 'tezlanish'], note: 'Nol teng taʼsir etuvchi kuch nol tezlanishni bildiradi: tinch holat yoki toʻgʻri chiziq boʻylab oʻzgarmas tezlikdagi harakat.' }],
  cap: 'Orqaga kuch itarishga tenglashguncha ortganda teng taʼsir etuvchi nolga teng boʻladi va tezlik oʻzgarishdan toʻxtaydi — aravacha harakatlanayotib muvozanatda.',
  w: { t: 'Oʻzgarmas tezlikda shatakka olish', s: ['Yuk mashinasi yengil mashinani gorizontal yoʻlda oʻzgarmas 15 m/s tezlikda shatakka olmoqda', 'Yengil mashinaga taʼsir etuvchi kuchlar: oldinga arqon tarangligi; orqaga havo qarshiligi va dumalash ishqalanishi, jami 2000 N', 'Tezlik oʻzgarmas, demak ΣF = 0', 'Arqon tarangligi T = 2000 N — mashinani harakatda saqlash uchun bundan koʻpi kerak emas'] },
  obj: ['Muvozanat nol tezlanishni — tinch holatni yoki oʻzgarmas tezlikni bildirishini aytish', 'Oʻzgarmas tezlikda harakatlanayotgan jismlarga taʼsir etuvchi muvozanatlashgan kuchlarni aniqlash', 'Bir tekis harakatni teng taʼsir etuvchi kuch talab qiladigan harakatdan farqlash'],
  rw: 'Mashinadagi kruiz-nazorat tortish kuchini qarshilik kuchlariga teng ushlab turadi, shunda mashina gorizontal yoʻlda oʻzgarmas tezlikda muvozanatda qoladi.',
  r: ['Muvozanat: ΣF = 0, demak a = 0.', 'Tinch holat ham, oʻzgarmas tezlik ham muvozanat.', 'Oʻzgarmas tezlikda tortish kuchi faqat ishqalanish va qarshilikni muvozanatlaydi.', 'Tezlik kattaligi yoki yoʻnalishini oʻzgartirish uchun teng taʼsir etuvchi kuch kerak.'],
  hk: 'Mashina avtomagistralda 30 m/s tezlikda dvigateli guvillab ketmoqda. Unga taʼsir etuvchi kuchlar muvozanatlashganmi — yoki nimadir ustun kelyaptimi?',
  tz: 'Keyingi safar: nima uchun kuch burchagi uning aylantiruvchi taʼsirini oʻzgartiradi.',
  q: movingQs.uz,
};

// ─────────────────────────────── The Perpendicular Distance ───────────────────────────────

const armQs = bank('s-moment-arm', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'The moment of a force about a pivot is the force multiplied by…', o: ['the perpendicular distance from the pivot to the line of the force', 'the distance from the pivot to the point where the force is applied, whatever its direction', 'the time for which the force acts', 'the mass of the object'], e: 'Only the perpendicular distance to the line of action counts. That distance is called the moment arm.', h: 'Perpendicular is the key word.' },
    uz: { p: 'Kuchning tayanch nuqtaga nisbatan momenti kuchni nimaga koʻpaytirilganiga teng?', o: ['tayanch nuqtadan kuch chizigʻigacha perpendikulyar masofaga', 'yoʻnalishidan qatʼi nazar, tayanch nuqtadan kuch qoʻyilgan nuqtagacha masofaga', 'kuch taʼsir etgan vaqtga', 'jism massasiga'], e: 'Faqat taʼsir chizigʻigacha perpendikulyar masofa hisobga olinadi. Bu masofa kuch yelkasi deyiladi.', h: 'Asosiy soʻz — perpendikulyar.' },
  },
  {
    t: 'num', a: 30, u: 'N·m', d: 1,
    en: { p: 'A 60 N force acts at right angles to a spanner, 0.50 m from the nut. What is its moment?', s: ['M = F × d', 'M = 60 × 0.50', 'M = 30 N·m'], e: 'At right angles, the perpendicular distance is just the length along the spanner.', h: 'Force times perpendicular distance.' },
    uz: { p: '60 N kuch gayka kalitiga toʻgʻri burchak ostida, gaykadan 0.50 m uzoqlikda taʼsir etadi. Uning momenti qancha?', s: ['M = F × d', 'M = 60 × 0.50', 'M = 30 N·m'], e: 'Toʻgʻri burchak ostida perpendikulyar masofa shunchaki kalit boʻylab uzunlik.', h: 'Kuch × perpendikulyar masofa.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A force whose line of action passes through the pivot has no moment about that pivot.', e: 'True. The perpendicular distance from the pivot to the line is zero, so the moment is zero. Pushing a door towards its hinges does not turn it.', h: 'What is the perpendicular distance then?' },
    uz: { p: 'Taʼsir chizigʻi tayanch nuqta orqali oʻtadigan kuchning shu nuqtaga nisbatan momenti yoʻq.', e: 'Toʻgʻri. Tayanch nuqtadan chiziqqacha perpendikulyar masofa nol, demak moment nol. Eshikni ilgaklari tomon itarish uni aylantirmaydi.', h: 'Unda perpendikulyar masofa qancha?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'You push on the handle of a door with the same force, first at right angles to the door, then at 30° to the door. What happens to the turning effect?', o: ['It is smaller at 30°, because the perpendicular distance is smaller', 'It is larger at 30°', 'It is the same', 'It becomes zero at 30°'], e: 'At an angle, the line of the force passes closer to the hinge. The moment becomes F × d sin 30° = half its right-angle value.', h: 'Draw the line of the force and measure its distance from the hinge.' },
    uz: { p: 'Eshik dastagini bir xil kuch bilan avval eshikka toʻgʻri burchak ostida, soʻng eshikka 30° ostida itarasiz. Aylantiruvchi taʼsirga nima boʻladi?', o: ['30° da kichikroq, chunki perpendikulyar masofa kichikroq', '30° da kattaroq', 'Bir xil', '30° da nolga teng boʻladi'], e: 'Burchak ostida kuch chizigʻi ilgakka yaqinroqdan oʻtadi. Moment F × d sin 30° ga, yaʼni toʻgʻri burchakdagi qiymatining yarmiga teng boʻladi.', h: 'Kuch chizigʻini chizing va uning ilgakdan masofasini oʻlchang.' },
  },
  {
    t: 'num', a: 15, u: 'N·m', d: 2,
    en: { p: 'A 60 N force is applied 0.50 m from a pivot, at 30° to the lever. What is its moment?', s: ['perpendicular distance = 0.50 × sin 30° = 0.25 m', 'M = 60 × 0.25', 'M = 15 N·m'], e: 'Only the perpendicular distance, d sin θ, counts — here half the length.', h: 'Find the perpendicular distance first: d sin θ.' },
    uz: { p: '60 N kuch tayanch nuqtadan 0.50 m uzoqlikda, richagga 30° ostida qoʻyilgan. Uning momenti qancha?', s: ['perpendikulyar masofa = 0.50 × sin 30° = 0.25 m', 'M = 60 × 0.25', 'M = 15 N·m'], e: 'Faqat perpendikulyar masofa, d sin θ, hisobga olinadi — bu yerda uzunlikning yarmi.', h: 'Avval perpendikulyar masofani toping: d sin θ.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'At what angle to a spanner should you push to get the biggest turning effect for the same force?', o: ['90°', '45°', '0°', '180°'], e: 'At 90° the perpendicular distance equals the full length of the spanner, so sin θ = 1 and the moment is greatest.', h: 'When is sin θ largest?' },
    uz: { p: 'Bir xil kuch bilan eng katta aylantiruvchi taʼsir olish uchun gayka kalitiga qanday burchak ostida itarish kerak?', o: ['90°', '45°', '0°', '180°'], e: '90° da perpendikulyar masofa kalitning toʻliq uzunligiga teng, demak sin θ = 1 va moment eng katta.', h: 'sin θ qachon eng katta?' },
  },
  {
    t: 'num', a: 0, u: 'N·m', d: 1,
    en: { p: 'You pull along the length of a spanner, straight away from the nut, with 80 N. What moment do you produce about the nut?', s: ['The line of the force passes through the nut', 'perpendicular distance = 0', 'M = 80 × 0 = 0 N·m'], e: 'Pulling along the spanner tries to drag it off the nut, but it cannot turn it.', h: 'Where does the line of the force go?' },
    uz: { p: 'Gayka kalitini uning uzunligi boʻylab, gaykadan toʻgʻri uzoqlashtirib 80 N bilan tortasiz. Gaykaga nisbatan qanday moment hosil qilasiz?', s: ['Kuch chizigʻi gayka orqali oʻtadi', 'perpendikulyar masofa = 0', 'M = 80 × 0 = 0 N·m'], e: 'Kalit boʻylab tortish uni gaykadan sugʻurib olishga harakat qiladi, lekin aylantira olmaydi.', h: 'Kuch chizigʻi qayerdan oʻtadi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 100 N force acts 0.40 m from a pivot. Match each angle between the force and the lever with the moment.', pairs: [['90°', '40 N·m'], ['30°', '20 N·m'], ['0°', '0 N·m'], ['150°', '20 N·m (again)']], e: 'M = 100 × 0.40 × sin θ. Since sin 150° = sin 30°, a force tilted the other way gives the same moment.', h: 'Use M = F d sin θ.' },
    uz: { p: '100 N kuch tayanch nuqtadan 0.40 m uzoqlikda taʼsir etadi. Kuch va richag orasidagi har bir burchakni moment bilan moslang.', pairs: [['90°', '40 N·m'], ['30°', '20 N·m'], ['0°', '0 N·m'], ['150°', '20 N·m (yana)']], e: 'M = 100 × 0.40 × sin θ. sin 150° = sin 30° boʻlgani uchun boshqa tomonga ogʻgan kuch bir xil moment beradi.', h: 'M = F d sin θ dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the “line of action” of a force?', o: ['The straight line through the point where the force acts, along its direction', 'The path the object follows', 'The lever arm', 'A line from the pivot to the centre of mass'], e: 'Extend the force arrow forwards and backwards: that infinite line is its line of action. The moment arm is the shortest distance from the pivot to it.', h: 'Extend the arrow.' },
    uz: { p: 'Kuchning “taʼsir chizigʻi” nima?', o: ['Kuch taʼsir etadigan nuqta orqali uning yoʻnalishi boʻylab oʻtgan toʻgʻri chiziq', 'Jism bosib oʻtadigan yoʻl', 'Richag yelkasi', 'Tayanch nuqtadan massa markazigacha chiziq'], e: 'Kuch strelkasini oldinga va orqaga davom ettiring: oʻsha cheksiz chiziq uning taʼsir chizigʻi. Kuch yelkasi tayanch nuqtadan unga eng qisqa masofa.', h: 'Strelkani davom ettiring.' },
  },
  {
    t: 'num', a: 34.6, u: 'N·m', d: 2, tol: 0.02,
    en: { p: 'A 40 N force acts 1.0 m from a hinge at 60° to the rod. What is its moment about the hinge?', s: ['d⊥ = 1.0 × sin 60° = 0.866 m', 'M = 40 × 0.866', 'M = 34.6 N·m'], e: 'At 60° most of the force still turns the rod: 86.6% of the right-angle moment.', h: 'sin 60° ≈ 0.866.' },
    uz: { p: '40 N kuch ilgakdan 1.0 m uzoqlikda sterjenga 60° ostida taʼsir etadi. Uning ilgakka nisbatan momenti qancha?', s: ['d⊥ = 1.0 × sin 60° = 0.866 m', 'M = 40 × 0.866', 'M = 34.6 N·m'], e: '60° da kuchning katta qismi hali ham sterjenni aylantiradi: toʻgʻri burchakdagi momentning 86.6% i.', h: 'sin 60° ≈ 0.866.' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student finds the moment of a 50 N force applied 0.80 m from a pivot at 30° to the bar. Which line is wrong?', lines: ['The moment arm is the perpendicular distance to the line of the force', 'Moment arm = 0.80 × cos 30° = 0.69 m', 'Moment = 50 × moment arm', 'Using the correct moment arm gives 20 N·m'], e: 'The angle is between the force and the bar, so the perpendicular distance is d sin θ = 0.80 × 0.5 = 0.40 m, giving 20 N·m.', h: 'Sketch it: is the perpendicular distance opposite the 30° angle or next to it?' },
    uz: { p: 'Oʻquvchi tayanch nuqtadan 0.80 m uzoqlikda sterjenga 30° ostida qoʻyilgan 50 N kuchning momentini topadi. Qaysi qator notoʻgʻri?', lines: ['Kuch yelkasi — kuch chizigʻigacha perpendikulyar masofa', 'Kuch yelkasi = 0.80 × cos 30° = 0.69 m', 'Moment = 50 × kuch yelkasi', 'Toʻgʻri kuch yelkasi bilan 20 N·m chiqadi'], e: 'Burchak kuch va sterjen orasida, demak perpendikulyar masofa d sin θ = 0.80 × 0.5 = 0.40 m, bu 20 N·m beradi.', h: 'Chizib koʻring: perpendikulyar masofa 30° burchak qarshisidami yoki yonidami?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are door handles placed on the side of the door furthest from the hinges?', o: ['A larger perpendicular distance gives a larger moment for the same push', 'Handles are lighter there', 'It reduces the weight of the door', 'It makes the force act through the hinge'], e: 'M = F × d: the further from the hinge, the smaller the force you need to open the door.', h: 'Compare pushing a door near its hinges and near its edge.' },
    uz: { p: 'Nima uchun eshik dastaklari eshikning ilgaklardan eng uzoq tomoniga oʻrnatiladi?', o: ['Kattaroq perpendikulyar masofa bir xil itarishda kattaroq moment beradi', 'U yerda dastaklar yengilroq', 'Bu eshik ogʻirligini kamaytiradi', 'Bu kuchni ilgak orqali taʼsir ettiradi'], e: 'M = F × d: ilgakdan qanchalik uzoq boʻlsa, eshikni ochish uchun shunchalik kam kuch kerak.', h: 'Eshikni ilgaklari yaqinidan va chetidan itarishni solishtiring.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2,
    en: { p: 'A nut needs a moment of 20 N·m to loosen it. What is the smallest force that will do it with a 0.40 m spanner?', s: ['Smallest force: push at 90°, so d⊥ = 0.40 m', 'F = M / d = 20 / 0.40', 'F = 50 N'], e: 'Pushing at right angles uses the full length; at any other angle you would need more than 50 N.', h: 'Which angle needs the least force?' },
    uz: { p: 'Gaykani boʻshatish uchun 20 N·m moment kerak. 0.40 m li kalit bilan buni bajaradigan eng kichik kuch qancha?', s: ['Eng kichik kuch: 90° da itarish, demak d⊥ = 0.40 m', 'F = M / d = 20 / 0.40', 'F = 50 N'], e: 'Toʻgʻri burchak ostida itarish toʻliq uzunlikdan foydalanadi; boshqa har qanday burchakda 50 N dan koʻproq kerak boʻlardi.', h: 'Qaysi burchakda eng kam kuch kerak?' },
  },
  {
    t: 'num', a: 100, u: 'N', d: 3,
    en: { p: 'With the same 0.40 m spanner, you can only push at 30° to it. What force do you now need to produce 20 N·m?', s: ['d⊥ = 0.40 × sin 30° = 0.20 m', 'F = 20 / 0.20', 'F = 100 N'], e: 'Halving the perpendicular distance doubles the force needed — a good reason to reposition the spanner in a tight space.', h: 'Find the new perpendicular distance.' },
    uz: { p: 'Oʻsha 0.40 m li kalitni faqat unga 30° ostida itara olasiz. Endi 20 N·m hosil qilish uchun qancha kuch kerak?', s: ['d⊥ = 0.40 × sin 30° = 0.20 m', 'F = 20 / 0.20', 'F = 100 N'], e: 'Perpendikulyar masofani ikki baravar kamaytirish kerakli kuchni ikki baravar oshiradi — tor joyda kalitni qayta oʻrnatish uchun yaxshi sabab.', h: 'Yangi perpendikulyar masofani toping.' },
  },
  {
    t: 'fill', a: 1, d: 1,
    en: { p: 'Complete the sentence.', sen: 'The unit of moment, the newton-metre, is written N·m: ___ newton acting 1 m from a pivot at right angles gives 1 N·m.', e: 'One newton at one metre gives one newton-metre. Do not confuse it with the joule, which is also N·m but measures energy.', h: 'M = F × d with d = 1 m.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Moment birligi nyuton-metr N·m deb yoziladi: tayanch nuqtadan 1 m uzoqlikda toʻgʻri burchak ostida taʼsir etuvchi ___ nyuton 1 N·m beradi.', e: 'Bir metrdagi bir nyuton bir nyuton-metr beradi. Uni joul bilan adashtirmang — u ham N·m, lekin energiyani oʻlchaydi.', h: 'd = 1 m da M = F × d.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If you double the distance from the pivot but halve the angle between the force and the lever from 90° to 45°, the moment doubles.', e: 'False. M = F d sin θ: doubling d doubles the moment, but sin 45° = 0.707, so the overall factor is 2 × 0.707 ≈ 1.41, not 2.', h: 'Compare sin 90° and sin 45°.' },
    uz: { p: 'Agar tayanch nuqtagacha masofani ikki baravar oshirib, kuch va richag orasidagi burchakni 90° dan 45° ga kamaytirsangiz, moment ikki baravar ortadi.', e: 'Notoʻgʻri. M = F d sin θ: d ni ikki baravar oshirish momentni ikki baravar oshiradi, lekin sin 45° = 0.707, shuning uchun umumiy koʻpaytuvchi 2 emas, 2 × 0.707 ≈ 1.41.', h: 'sin 90° va sin 45° ni solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A 30 N weight hangs from the end of a 2.0 m pole held at 60° above the horizontal. What is the perpendicular distance from the bottom of the pole to the line of the weight?', o: ['1.0 m (the horizontal distance)', '2.0 m (the length of the pole)', '1.73 m (the vertical height)', '0 m'], e: 'The weight acts vertically, so the perpendicular distance from the pivot is the HORIZONTAL distance: 2.0 × cos 60° = 1.0 m.', h: 'For a vertical force, the moment arm is a horizontal distance.' },
    uz: { p: '30 N li yuk gorizontaldan 60° yuqoriga koʻtarilgan 2.0 m li xoda uchida osilgan. Xoda pastidan ogʻirlik chizigʻigacha perpendikulyar masofa qancha?', o: ['1.0 m (gorizontal masofa)', '2.0 m (xoda uzunligi)', '1.73 m (vertikal balandlik)', '0 m'], e: 'Ogʻirlik vertikal taʼsir etadi, shuning uchun tayanch nuqtadan perpendikulyar masofa GORIZONTAL masofa: 2.0 × cos 60° = 1.0 m.', h: 'Vertikal kuch uchun kuch yelkasi gorizontal masofa.' },
  },
  {
    t: 'num', a: 30, u: 'N·m', d: 3,
    en: { p: 'For that pole (2.0 m long at 60° above the horizontal, 30 N hanging from its end), what is the moment of the weight about the bottom?', s: ['d⊥ = 2.0 × cos 60° = 1.0 m', 'M = 30 × 1.0', 'M = 30 N·m'], e: 'Raising the pole moves the weight’s line closer to the pivot, so the moment falls from 60 N·m (horizontal pole) to 30 N·m.', h: 'Use the horizontal distance as the moment arm.' },
    uz: { p: 'Oʻsha xoda uchun (uzunligi 2.0 m, gorizontaldan 60° yuqorida, uchida 30 N osilgan) ogʻirlikning pastki uchga nisbatan momenti qancha?', s: ['d⊥ = 2.0 × cos 60° = 1.0 m', 'M = 30 × 1.0', 'M = 30 N·m'], e: 'Xodani koʻtarish ogʻirlik chizigʻini tayanch nuqtaga yaqinlashtiradi, shuning uchun moment 60 N·m dan (gorizontal xoda) 30 N·m ga kamayadi.', h: 'Gorizontal masofani kuch yelkasi sifatida oling.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the moment of an angled force in order.', items: ['Mark the pivot and the force arrow', 'Extend the force arrow into its line of action', 'Draw the perpendicular from the pivot to that line', 'Measure or calculate that distance, d⊥', 'Multiply: M = F × d⊥'], e: 'The perpendicular from the pivot to the line of action is the moment arm, whatever the shape of the object.', h: 'You need the line before you can drop a perpendicular onto it.' },
    uz: { p: 'Burchak ostidagi kuch momentini topish bosqichlarini tartiblang.', items: ['Tayanch nuqta va kuch strelkasini belgilash', 'Kuch strelkasini taʼsir chizigʻigacha davom ettirish', 'Tayanch nuqtadan oʻsha chiziqqa perpendikulyar tushirish', 'Oʻsha masofani, d⊥ ni oʻlchash yoki hisoblash', 'Koʻpaytirish: M = F × d⊥'], e: 'Tayanch nuqtadan taʼsir chizigʻiga tushirilgan perpendikulyar — jism shaklidan qatʼi nazar kuch yelkasi.', h: 'Perpendikulyar tushirish uchun avval chiziq kerak.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A wheelbarrow handle is lifted straight up. As you raise the handles higher, the load’s line of action moves closer to the wheel. What happens to the load’s moment about the wheel?', o: ['It decreases', 'It increases', 'It stays the same', 'It becomes negative'], e: 'The load acts vertically; tilting the barrow shortens the horizontal distance from the wheel axle to the load’s line, so its moment falls.', h: 'For a vertical force, look at the horizontal distance.' },
    uz: { p: 'Zambil gʻaltak dastaklari toʻgʻri yuqoriga koʻtariladi. Dastaklarni yuqoriroq koʻtarganingiz sari yukning taʼsir chizigʻi gʻildirakka yaqinlashadi. Yukning gʻildirakka nisbatan momentiga nima boʻladi?', o: ['Kamayadi', 'Ortadi', 'Oʻzgarmaydi', 'Manfiy boʻladi'], e: 'Yuk vertikal taʼsir etadi; zambilni ogʻdirish gʻildirak oʻqidan yuk chizigʻigacha gorizontal masofani qisqartiradi, shuning uchun uning momenti kamayadi.', h: 'Vertikal kuch uchun gorizontal masofaga qarang.' },
  },
  {
    t: 'num', a: 2.12, u: 'N·m', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: in the moments lab, a newton-meter pulls on a metre rule 0.60 m from its pivot, at 45° to the rule, reading 5.0 N. What moment does it produce? (sin 45° = 0.707)', s: ['d⊥ = 0.60 × 0.707 = 0.424 m', 'M = 5.0 × 0.424', 'M ≈ 2.12 N·m'], e: 'Only 70.7% of the full lever length counts at 45°, so the moment is 2.12 N·m rather than 3.0 N·m.', h: 'Find d sin θ first.' },
    uz: { p: 'Amaliy: momentlar laboratoriyasida dinamometr metrli chizgʻichni tayanch nuqtadan 0.60 m uzoqlikda, chizgʻichga 45° ostida tortadi va 5.0 N koʻrsatadi. U qanday moment hosil qiladi? (sin 45° = 0.707)', s: ['d⊥ = 0.60 × 0.707 = 0.424 m', 'M = 5.0 × 0.424', 'M ≈ 2.12 N·m'], e: '45° da richagning toʻliq uzunligining faqat 70.7% i hisobga olinadi, shuning uchun moment 3.0 N·m emas, 2.12 N·m.', h: 'Avval d sin θ ni toping.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you keep a metre rule balanced while slowly changing the angle of your newton-meter from 90° to 30°. What happens to the reading needed?', o: ['It doubles, because the perpendicular distance halves', 'It halves', 'It stays the same', 'It falls to zero'], e: 'The moment needed is fixed, so F × d sin θ must stay constant. Going from sin 90° = 1 to sin 30° = 0.5 doubles the force. Your readings test M = F d sin θ directly.', h: 'The moment you need does not change.' },
    uz: { p: 'Amaliy: dinamometr burchagini 90° dan 30° gacha sekin oʻzgartirib, metrli chizgʻichni muvozanatda ushlab turasiz. Kerakli koʻrsatkichga nima boʻladi?', o: ['Ikki baravar ortadi, chunki perpendikulyar masofa ikki baravar kamayadi', 'Ikki baravar kamayadi', 'Oʻzgarmaydi', 'Nolga tushadi'], e: 'Kerakli moment oʻzgarmas, shuning uchun F × d sin θ oʻzgarmas qolishi kerak. sin 90° = 1 dan sin 30° = 0.5 ga oʻtish kuchni ikki baravar oshiradi. Koʻrsatkichlaringiz M = F d sin θ ni bevosita sinaydi.', h: 'Sizga kerakli moment oʻzgarmaydi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Two forces of different sizes, applied at different points, can have exactly the same moment about a pivot.', e: 'True. Only the product F × d⊥ matters: 10 N at 0.6 m and 20 N at 0.3 m both give 6 N·m.', h: 'What does the moment depend on?' },
    uz: { p: 'Turli nuqtalarga qoʻyilgan turli kattalikdagi ikki kuch tayanch nuqtaga nisbatan aynan bir xil momentga ega boʻlishi mumkin.', e: 'Toʻgʻri. Faqat F × d⊥ koʻpaytmasi muhim: 0.6 m dagi 10 N ham, 0.3 m dagi 20 N ham 6 N·m beradi.', h: 'Moment nimaga bogʻliq?' },
  },
  {
    t: 'num', a: 0.25, u: 'm', d: 2,
    en: { p: 'A force of 80 N produces a moment of 20 N·m about a pivot. What is the perpendicular distance from the pivot to its line of action?', s: ['d⊥ = M / F', 'd⊥ = 20 / 80', 'd⊥ = 0.25 m'], e: 'Rearranging M = F × d⊥ finds the moment arm. The force could be applied further away at an angle and still have this moment arm.', h: 'Rearrange M = F × d.' },
    uz: { p: '80 N kuch tayanch nuqtaga nisbatan 20 N·m moment hosil qiladi. Tayanch nuqtadan uning taʼsir chizigʻigacha perpendikulyar masofa qancha?', s: ['d⊥ = M / F', 'd⊥ = 20 / 80', 'd⊥ = 0.25 m'], e: 'M = F × d⊥ ni qayta ifodalab kuch yelkasi topiladi. Kuch uzoqroqqa burchak ostida qoʻyilib ham shu yelkaga ega boʻlishi mumkin.', h: 'M = F × d ni qayta ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which tool works by making the perpendicular distance as large as possible?', o: ['A long-handled wheel brace for car wheel nuts', 'A pair of tweezers', 'A fishing rod', 'A pair of chopsticks'], e: 'A long wheel brace gives a large moment arm, so a modest push produces the big moment needed to undo a tight wheel nut.', h: 'Which one is for turning something stiff?' },
    uz: { p: 'Qaysi asbob perpendikulyar masofani iloji boricha katta qilish orqali ishlaydi?', o: ['Mashina gʻildiragi gaykalari uchun uzun dastali ballon kaliti', 'Pinset', 'Qarmoq', 'Choʻp tayoqchalar'], e: 'Uzun ballon kaliti katta kuch yelkasi beradi, shuning uchun oʻrtacha itarish qattiq tortilgan gʻildirak gaykasini boʻshatish uchun kerakli katta momentni hosil qiladi.', h: 'Qaysi biri qattiq narsani burash uchun?' },
  },
]);

export const sMomentArm: Lesson = {
  id: 's-moment-arm',
  title: 'The Perpendicular Distance',
  tagline: 'Only the distance at right angles to the force counts',
  level: 2,
  hook: 'Push a door hard right next to its hinges and it barely moves. Push the same door gently at its edge and it swings open. What exactly is different?',
  teaser: 'Next time: the hidden force that holds up a seesaw.',
  concepts: [
    { heading: 'Moment arm', body: 'The **moment** of a force about a pivot is **M = F × d⊥**, where **d⊥** is the **perpendicular distance** from the pivot to the force’s **line of action** — the line through the force arrow, extended both ways. This distance is called the **moment arm**.' },
    { heading: 'Angled forces', body: 'If a force acts a distance d along a lever at an angle θ to it, the moment arm is **d sin θ**, so **M = F d sin θ**. At 90° the moment is greatest; at 0° (pulling along the lever) it is **zero**, because the line passes through the pivot.' },
    { heading: 'Vertical forces on tilted objects', body: 'Weights act **vertically**, so their moment arm is a **horizontal** distance. Tilting a pole or a wheelbarrow changes the horizontal distance to the load — and so changes its moment, even though the load itself is the same.' },
    { heading: 'Using it', body: 'Long spanners, door handles far from the hinges and wheel braces all increase the moment arm, so a **smaller force** gives the **same moment**. Always push at **right angles** for the biggest effect.' },
  ],
  formulas: [
    {
      name: 'Moment of an angled force',
      expr: 'M = F d sin θ',
      vars: [
        { sym: 'M', meaning: 'moment about the pivot', unit: 'N·m' },
        { sym: 'F', meaning: 'size of the force', unit: 'N' },
        { sym: 'd', meaning: 'distance from the pivot to where the force acts', unit: 'm' },
        { sym: 'θ', meaning: 'angle between the force and the lever', unit: '°' },
      ],
      note: 'd sin θ is the perpendicular distance from the pivot to the line of action. At θ = 90° this is just M = F × d.',
    },
  ],
  visual: { kind: 'lever', caption: 'Torque is the turning effect: the same force gives more torque further from the pivot — and the most when it acts at right angles.' },
  worked: {
    title: 'A spanner in a tight space',
    steps: ['A nut needs 20 N·m; the spanner is 0.40 m long', 'At 90°: F = 20 / 0.40 = 50 N', 'At 30° to the spanner: d⊥ = 0.40 × sin 30° = 0.20 m', 'F = 20 / 0.20 = 100 N — twice the force for the same moment'],
  },
  objectives: ['Define the moment arm as the perpendicular distance to the line of action', 'Calculate moments of angled forces with M = F d sin θ', 'Find the moment arm of a vertical force on a tilted object'],
  realWorld: 'Mechanics use torque wrenches to tighten wheel nuts to an exact moment, holding the handle at right angles so the reading is correct.',
  questions: armQs.questions,
  review: ['Moment = force × perpendicular distance to the line of action.', 'For an angled force: M = F d sin θ.', 'A force through the pivot has no moment.', 'For weights, the moment arm is a horizontal distance.'],
};

export const sMomentArmUz: LessonPack = {
  c: [
    ['Kuch yelkasi', 'Kuchning tayanch nuqtaga nisbatan **momenti** **M = F × d⊥**, bu yerda **d⊥** — tayanch nuqtadan kuchning **taʼsir chizigʻi**gacha **perpendikulyar masofa** (taʼsir chizigʻi — kuch strelkasi orqali ikki tomonga davom ettirilgan chiziq). Bu masofa **kuch yelkasi** deyiladi.'],
    ['Burchak ostidagi kuchlar', 'Agar kuch richag boʻylab d masofada unga θ burchak ostida taʼsir etsa, kuch yelkasi **d sin θ**, demak **M = F d sin θ**. 90° da moment eng katta; 0° da (richag boʻylab tortishda) u **nol**, chunki chiziq tayanch nuqta orqali oʻtadi.'],
    ['Ogʻgan jismlardagi vertikal kuchlar', 'Ogʻirliklar **vertikal** taʼsir etadi, shuning uchun ularning kuch yelkasi **gorizontal** masofa. Xoda yoki zambil gʻaltakni ogʻdirish yukgacha gorizontal masofani — demak uning momentini oʻzgartiradi, garchi yukning oʻzi bir xil boʻlsa ham.'],
    ['Undan foydalanish', 'Uzun kalitlar, ilgaklardan uzoqdagi eshik dastaklari va ballon kalitlari kuch yelkasini oshiradi, shuning uchun **kichikroq kuch** **bir xil moment** beradi. Eng katta taʼsir uchun doim **toʻgʻri burchak** ostida itaring.'],
  ],
  f: [{ n: 'Burchak ostidagi kuch momenti', v: ['tayanch nuqtaga nisbatan moment', 'kuch kattaligi', 'tayanch nuqtadan kuch qoʻyilgan joygacha masofa', 'kuch va richag orasidagi burchak'], note: 'd sin θ — tayanch nuqtadan taʼsir chizigʻigacha perpendikulyar masofa. θ = 90° da bu shunchaki M = F × d.' }],
  cap: 'Moment — aylantiruvchi taʼsir: bir xil kuch tayanch nuqtadan uzoqroqda kattaroq moment beradi — toʻgʻri burchak ostida taʼsir etganda esa eng katta.',
  w: { t: 'Tor joydagi gayka kaliti', s: ['Gaykaga 20 N·m kerak; kalit uzunligi 0.40 m', '90° da: F = 20 / 0.40 = 50 N', 'Kalitga 30° ostida: d⊥ = 0.40 × sin 30° = 0.20 m', 'F = 20 / 0.20 = 100 N — bir xil moment uchun ikki baravar kuch'] },
  obj: ['Kuch yelkasini taʼsir chizigʻigacha perpendikulyar masofa sifatida taʼriflash', 'Burchak ostidagi kuchlar momentini M = F d sin θ bilan hisoblash', 'Ogʻgan jismdagi vertikal kuchning kuch yelkasini topish'],
  rw: 'Mexaniklar gʻildirak gaykalarini aniq momentgacha tortish uchun dinamometrik kalitlardan foydalanadi va koʻrsatkich toʻgʻri chiqishi uchun dastakni toʻgʻri burchak ostida ushlaydi.',
  r: ['Moment = kuch × taʼsir chizigʻigacha perpendikulyar masofa.', 'Burchak ostidagi kuch uchun: M = F d sin θ.', 'Tayanch nuqta orqali oʻtgan kuchning momenti yoʻq.', 'Ogʻirliklar uchun kuch yelkasi — gorizontal masofa.'],
  hk: 'Eshikni ilgaklari yonidan kuchli itaring — u zoʻrgʻa qimirlaydi. Oʻsha eshikni chetidan sekin itaring — u ochilib ketadi. Aynan nima farq qiladi?',
  tz: 'Keyingi safar: argʻimchoqni ushlab turgan yashirin kuch.',
  q: armQs.uz,
};

// ─────────────────────────────── Forces at a Pivot ───────────────────────────────

const pivotQs = bank('s-pivot-reaction', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A seesaw balances with a child on each end. What force does the pivot exert on the seesaw?', o: ['An upward force equal to the total weight it supports', 'No force: the moments balance', 'A downward force', 'A sideways force only'], e: 'Balanced moments stop it turning, but the pivot must still hold everything up: its upward reaction equals the children’s weights plus the plank’s weight.', h: 'Moments balancing is only half of equilibrium.' },
    uz: { p: 'Har uchida bittadan bola oʻtirgan argʻimchoq muvozanatda. Tayanch nuqta argʻimchoqqa qanday kuch bilan taʼsir etadi?', o: ['U koʻtarib turgan umumiy ogʻirlikka teng yuqoriga kuch bilan', 'Hech qanday kuch bilan: momentlar muvozanatlashadi', 'Pastga kuch bilan', 'Faqat yon tomonga kuch bilan'], e: 'Muvozanatlashgan momentlar uni aylanishdan saqlaydi, lekin tayanch nuqta baribir hamma narsani ushlab turishi kerak: uning yuqoriga reaksiyasi bolalar ogʻirliklari va taxta ogʻirligi yigʻindisiga teng.', h: 'Momentlar muvozanati — muvozanatning faqat yarmi.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'For an object to be in complete equilibrium, both the resultant force and the resultant moment must be zero.', e: 'True. Zero resultant force stops it accelerating; zero resultant moment stops it starting to turn. Both conditions are needed.', h: 'Two ways an object can start moving.' },
    uz: { p: 'Jism toʻliq muvozanatda boʻlishi uchun teng taʼsir etuvchi kuch ham, teng taʼsir etuvchi moment ham nolga teng boʻlishi kerak.', e: 'Toʻgʻri. Nol teng taʼsir etuvchi kuch uni tezlanishdan saqlaydi; nol teng taʼsir etuvchi moment uni aylana boshlashdan saqlaydi. Ikkala shart ham kerak.', h: 'Jism harakatlana boshlashining ikki usuli.' },
  },
  {
    t: 'num', a: 700, u: 'N', d: 1,
    en: { p: 'A light seesaw balances with a 300 N child on one side and a 400 N child on the other. What is the upward force from the pivot?', s: ['Up = down (the plank is light)', 'R = 300 + 400', 'R = 700 N'], e: 'Whatever their positions, the pivot holds up the total weight.', h: 'Add the downward forces.' },
    uz: { p: 'Yengil argʻimchoq bir tomonida 300 N li bola, ikkinchi tomonida 400 N li bola bilan muvozanatda. Tayanch nuqtaning yuqoriga kuchi qancha?', s: ['Yuqoriga = pastga (taxta yengil)', 'R = 300 + 400', 'R = 700 N'], e: 'Ular qayerda oʻtirishidan qatʼi nazar, tayanch nuqta umumiy ogʻirlikni ushlab turadi.', h: 'Pastga yoʻnalgan kuchlarni qoʻshing.' },
  },
  {
    t: 'num', a: 850, u: 'N', d: 2,
    en: { p: 'The same seesaw is not light: the plank weighs 150 N and acts at the pivot. With the 300 N and 400 N children, what is the pivot force?', s: ['R = 300 + 400 + 150', 'R = 850 N', 'R = 850 N upwards'], e: 'The plank’s weight acts at the pivot, so it adds no moment — but it still adds to the force the pivot must provide.', h: 'Include every downward force.' },
    uz: { p: 'Oʻsha argʻimchoq yengil emas: taxta 150 N va tayanch nuqtada taʼsir etadi. 300 N va 400 N li bolalar bilan tayanch kuchi qancha?', s: ['R = 300 + 400 + 150', 'R = 850 N', 'R = 850 N yuqoriga'], e: 'Taxta ogʻirligi tayanch nuqtada taʼsir etadi, shuning uchun hech qanday moment qoʻshmaydi — lekin tayanch nuqta berishi kerak boʻlgan kuchga baribir qoʻshiladi.', h: 'Har bir pastga kuchni hisobga oling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it often clever to take moments about the pivot when solving a balance problem?', o: ['The unknown pivot force has no moment about it, so it drops out of the equation', 'The pivot force is always zero', 'It makes all the distances equal', 'The weights have no moments there'], e: 'A force acting through the point you take moments about has a zero moment arm. Choosing the pivot removes the unknown reaction from the moment equation.', h: 'What is the moment arm of a force acting at the pivot?' },
    uz: { p: 'Nima uchun muvozanat masalasini yechishda momentlarni tayanch nuqtaga nisbatan olish koʻpincha aqlli yoʻl?', o: ['Nomaʼlum tayanch kuchining unga nisbatan momenti yoʻq, shuning uchun u tenglamadan chiqib ketadi', 'Tayanch kuchi doim nolga teng', 'Bu barcha masofalarni tenglashtiradi', 'U yerda ogʻirliklarning momenti yoʻq'], e: 'Momentlar olinayotgan nuqta orqali taʼsir etuvchi kuchning kuch yelkasi nol. Tayanch nuqtani tanlash nomaʼlum reaksiyani moment tenglamasidan chiqarib tashlaydi.', h: 'Tayanch nuqtada taʼsir etuvchi kuchning kuch yelkasi qancha?' },
  },
  {
    t: 'num', a: 1.5, u: 'm', d: 2,
    en: { p: 'On a light seesaw a 300 N child sits 2.0 m from the pivot. Where must a 400 N child sit to balance it?', s: ['Moments about the pivot: 300 × 2.0 = 400 × d', 'd = 600 / 400', 'd = 1.5 m'], e: 'The heavier child sits closer. The pivot force (700 N) did not need to be known to find this.', h: 'Clockwise moment = anticlockwise moment.' },
    uz: { p: 'Yengil argʻimchoqda 300 N li bola tayanch nuqtadan 2.0 m uzoqlikda oʻtiribdi. Muvozanat uchun 400 N li bola qayerda oʻtirishi kerak?', s: ['Tayanch nuqtaga nisbatan momentlar: 300 × 2.0 = 400 × d', 'd = 600 / 400', 'd = 1.5 m'], e: 'Ogʻirroq bola yaqinroq oʻtiradi. Buni topish uchun tayanch kuchini (700 N) bilish kerak boʻlmadi.', h: 'Soat yoʻnalishidagi moment = soat yoʻnalishiga teskari moment.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A uniform plank rests on a pivot that is NOT at its centre, and a weight on the short side balances it. What does the plank’s own weight do?', o: ['It has a moment about the pivot, because it acts at the centre, away from the pivot', 'Nothing: the plank’s weight never matters', 'It acts at the pivot', 'It pushes the plank upwards'], e: 'A uniform plank’s weight acts at its middle. If the pivot is elsewhere, that weight has a moment arm and must be included.', h: 'Where does a uniform plank’s weight act?' },
    uz: { p: 'Bir jinsli taxta markazida BOʻLMAGAN tayanch nuqtada turibdi va qisqa tomondagi yuk uni muvozanatlaydi. Taxtaning oʻz ogʻirligi nima qiladi?', o: ['U tayanch nuqtaga nisbatan momentga ega, chunki tayanch nuqtadan uzoqda — markazda taʼsir etadi', 'Hech narsa: taxta ogʻirligi hech qachon ahamiyatsiz', 'U tayanch nuqtada taʼsir etadi', 'U taxtani yuqoriga itaradi'], e: 'Bir jinsli taxtaning ogʻirligi uning oʻrtasida taʼsir etadi. Agar tayanch nuqta boshqa joyda boʻlsa, bu ogʻirlik kuch yelkasiga ega va hisobga olinishi kerak.', h: 'Bir jinsli taxtaning ogʻirligi qayerda taʼsir etadi?' },
  },
  {
    t: 'num', a: 2, u: 'N', d: 3,
    en: { p: 'A uniform 1.0 m rule weighing 2.0 N is pivoted at the 30 cm mark. What weight hung at the 10 cm mark balances it?', s: ['Rule’s weight acts at 50 cm, 0.20 m from the pivot: moment = 2.0 × 0.20 = 0.40 N·m', 'Weight at 10 cm is 0.20 m from the pivot: W × 0.20 = 0.40', 'W = 2.0 N'], e: 'Equal distances from the pivot, so the balancing weight equals the rule’s weight.', h: 'The rule’s weight acts at its centre.' },
    uz: { p: '2.0 N ogʻirlikdagi bir jinsli 1.0 m li chizgʻich 30 sm belgisida tayanchga oʻrnatilgan. 10 sm belgisiga osilgan qanday yuk uni muvozanatlaydi?', s: ['Chizgʻich ogʻirligi 50 sm da, tayanch nuqtadan 0.20 m da taʼsir etadi: moment = 2.0 × 0.20 = 0.40 N·m', '10 sm dagi yuk tayanch nuqtadan 0.20 m uzoqlikda: W × 0.20 = 0.40', 'W = 2.0 N'], e: 'Tayanch nuqtadan masofalar teng, shuning uchun muvozanatlovchi yuk chizgʻich ogʻirligiga teng.', h: 'Chizgʻich ogʻirligi uning markazida taʼsir etadi.' },
  },
  {
    t: 'num', a: 4, u: 'N', d: 2,
    en: { p: 'For that balanced rule (2.0 N rule, 2.0 N weight at the 10 cm mark), what is the upward force from the pivot?', s: ['R = total downward force', 'R = 2.0 + 2.0', 'R = 4.0 N'], e: 'Moments told us where the weight goes; the force balance tells us what the pivot must hold.', h: 'Up = down.' },
    uz: { p: 'Oʻsha muvozanatdagi chizgʻich uchun (2.0 N chizgʻich, 10 sm belgisida 2.0 N yuk) tayanch nuqtaning yuqoriga kuchi qancha?', s: ['R = umumiy pastga kuch', 'R = 2.0 + 2.0', 'R = 4.0 N'], e: 'Momentlar yuk qayerga qoʻyilishini aytdi; kuchlar muvozanati tayanch nuqta qancha ushlab turishi kerakligini aytadi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for solving a pivot problem in order.', items: ['Draw every force on the beam, including its weight and the pivot force', 'Take moments about the pivot to remove the pivot force', 'Solve for the unknown weight or distance', 'Use up = down to find the pivot force'], e: 'Two equations, two unknowns: the moment equation and the force equation together give everything.', h: 'Moments first, then forces.' },
    uz: { p: 'Tayanch nuqtali masalani yechish bosqichlarini tartiblang.', items: ['Toʻsindagi har bir kuchni, jumladan uning ogʻirligi va tayanch kuchini chizish', 'Tayanch kuchini chiqarib tashlash uchun momentlarni tayanch nuqtaga nisbatan olish', 'Nomaʼlum ogʻirlik yoki masofani topish', 'Tayanch kuchini topish uchun yuqoriga = pastga dan foydalanish'], e: 'Ikki tenglama, ikki nomaʼlum: moment tenglamasi va kuch tenglamasi birgalikda hammasini beradi.', h: 'Avval momentlar, soʻng kuchlar.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student solves a balance problem: a light rod pivoted at its centre, 6 N hung 0.30 m left of the pivot, 9 N hung 0.20 m right. Which line is wrong?', lines: ['Anticlockwise moment = 6 × 0.30 = 1.8 N·m', 'Clockwise moment = 9 × 0.20 = 1.8 N·m', 'The moments balance, so the rod is in equilibrium', 'The moments balance, so the pivot force is zero'], e: 'Balanced moments do not make the pivot force zero. The pivot must push up with 6 + 9 = 15 N to stop the rod falling.', h: 'What holds the whole rod up?' },
    uz: { p: 'Oʻquvchi muvozanat masalasini yechadi: markazida tayanchga oʻrnatilgan yengil sterjen, tayanch nuqtadan chapga 0.30 m da 6 N, oʻngga 0.20 m da 9 N osilgan. Qaysi qator notoʻgʻri?', lines: ['Soat yoʻnalishiga teskari moment = 6 × 0.30 = 1.8 N·m', 'Soat yoʻnalishidagi moment = 9 × 0.20 = 1.8 N·m', 'Momentlar muvozanatlashadi, demak sterjen muvozanatda', 'Momentlar muvozanatlashadi, demak tayanch kuchi nolga teng'], e: 'Muvozanatlashgan momentlar tayanch kuchini nolga aylantirmaydi. Sterjen tushib ketmasligi uchun tayanch nuqta yuqoriga 6 + 9 = 15 N bilan itarishi kerak.', h: 'Butun sterjenni nima ushlab turadi?' },
  },
  {
    t: 'num', a: 15, u: 'N', d: 2,
    en: { p: 'A light rod is pivoted at its centre with 6 N hung 0.30 m left of the pivot and 9 N hung 0.20 m right. What is the pivot force?', s: ['The moments balance (1.8 N·m each way)', 'R = 6 + 9', 'R = 15 N'], e: 'Even when the moments balance, the pivot carries the total load.', h: 'Up = down.' },
    uz: { p: 'Yengil sterjen markazida tayanchga oʻrnatilgan, tayanch nuqtadan chapga 0.30 m da 6 N, oʻngga 0.20 m da 9 N osilgan. Tayanch kuchi qancha?', s: ['Momentlar muvozanatlashadi (har tomonga 1.8 N·m)', 'R = 6 + 9', 'R = 15 N'], e: 'Momentlar muvozanatlashganda ham tayanch nuqta umumiy yukni koʻtaradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A seesaw is held still by a parent pushing DOWN on one end. How does the pivot force compare with the total weight of the seesaw and children?', o: ['It is bigger, by the size of the parent’s push', 'It is smaller', 'It is equal', 'It is zero'], e: 'The parent’s push is another downward force. The pivot must balance all the downward forces, so it pushes up harder.', h: 'Add every downward force.' },
    uz: { p: 'Argʻimchoqni bir uchidan PASTGA bosayotgan ota-ona qimirlatmay ushlab turibdi. Tayanch kuchi argʻimchoq va bolalarning umumiy ogʻirligiga nisbatan qanday?', o: ['Ota-ona bosimi kattaligicha katta', 'Kichikroq', 'Teng', 'Nolga teng'], e: 'Ota-onaning bosimi yana bir pastga kuch. Tayanch nuqta barcha pastga kuchlarni muvozanatlashi kerak, shuning uchun u yuqoriga kuchliroq itaradi.', h: 'Har bir pastga kuchni qoʻshing.' },
  },
  {
    t: 'num', a: 667, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 500 N person stands on a light plank at a point 1.0 m from a pivot, and the other end of the plank, 3.0 m on the other side of the pivot, is held down by a rope. What is the pivot force?', s: ['Moments about the pivot: T × 3.0 = 500 × 1.0, so T = 167 N', 'Both the person and the rope pull down', 'R = 500 + 167 = 667 N'], e: 'The rope pulls down too, so the pivot carries the person plus the rope tension.', h: 'Find the rope tension with moments first.' },
    uz: { p: '500 N li odam yengil taxtada tayanch nuqtadan 1.0 m uzoqlikda turibdi, taxtaning tayanch nuqtaning narigi tomonida 3.0 m dagi ikkinchi uchini arqon pastga tortib turibdi. Tayanch kuchi qancha?', s: ['Tayanch nuqtaga nisbatan momentlar: T × 3.0 = 500 × 1.0, demak T = 167 N', 'Odam ham, arqon ham pastga tortadi', 'R = 500 + 167 = 667 N'], e: 'Arqon ham pastga tortadi, shuning uchun tayanch nuqta odam va arqon tarangligini birga koʻtaradi.', h: 'Avval momentlar bilan arqon tarangligini toping.' },
  },
  {
    t: 'fill', a: 120, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A balanced light beam carries loads of 50 N and 70 N, so the force from its single pivot is ___ N.', e: 'The pivot balances the total downward force: 50 + 70 = 120 N.', h: 'Up = down.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Muvozanatdagi yengil toʻsin 50 N va 70 N yuklarni koʻtaradi, demak uning yagona tayanch nuqtasi kuchi ___ N.', e: 'Tayanch nuqta umumiy pastga kuchni muvozanatlaydi: 50 + 70 = 120 N.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If the moments on a beam balance, it does not matter whether the forces on it also balance.', e: 'False. A beam with balanced moments but unbalanced forces would accelerate up or down as a whole. Equilibrium needs both.', h: 'Could a beam with balanced moments still fall?' },
    uz: { p: 'Agar toʻsinga taʼsir etuvchi momentlar muvozanatlashsa, unga taʼsir etuvchi kuchlar ham muvozanatlashishi ahamiyatsiz.', e: 'Notoʻgʻri. Momentlari muvozanatlashgan, lekin kuchlari muvozanatlashmagan toʻsin butunligicha yuqoriga yoki pastga tezlanardi. Muvozanatga ikkalasi ham kerak.', h: 'Momentlari muvozanatlashgan toʻsin baribir tushib keta oladimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A pair of scissors cuts paper. Where is the pivot force acting?', o: ['At the screw joining the two blades', 'At the tips of the blades', 'At your fingers', 'There is no pivot force'], e: 'The screw is the pivot: it pushes on each blade so that, together with your fingers and the paper, the forces on each blade balance.', h: 'What do the blades turn about?' },
    uz: { p: 'Qaychi qogʻozni kesmoqda. Tayanch kuchi qayerda taʼsir etadi?', o: ['Ikki tigʻni birlashtiruvchi vintda', 'Tigʻlar uchida', 'Barmoqlaringizda', 'Tayanch kuchi yoʻq'], e: 'Vint — tayanch nuqta: u har bir tigʻni shunday itaradiki, barmoqlaringiz va qogʻoz bilan birga har bir tigʻga taʼsir etuvchi kuchlar muvozanatlashadi.', h: 'Tigʻlar nima atrofida aylanadi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A light rod rests on a pivot. Match each set of loads with the pivot force.', pairs: [['10 N and 20 N', '30 N'], ['15 N, 15 N and 10 N', '40 N'], ['25 N and 25 N', '50 N'], ['5 N, 10 N and 45 N', '60 N']], e: 'For a light rod held only by the pivot, the pivot force equals the sum of the loads.', h: 'Add them up.' },
    uz: { p: 'Yengil sterjen tayanch nuqtada turibdi. Har bir yuklar toʻplamini tayanch kuchi bilan moslang.', pairs: [['10 N va 20 N', '30 N'], ['15 N, 15 N va 10 N', '40 N'], ['25 N va 25 N', '50 N'], ['5 N, 10 N va 45 N', '60 N']], e: 'Faqat tayanch nuqta ushlab turgan yengil sterjen uchun tayanch kuchi yuklar yigʻindisiga teng.', h: 'Ularni qoʻshing.' },
  },
  {
    t: 'num', a: 0.4, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A uniform 2.0 m plank weighing 100 N rests on a pivot 0.80 m from its left end. How far from the pivot must a 50 N weight sit, on the left, to balance it?', s: ['Plank’s weight at its centre, 1.0 m from the left end: 0.20 m right of the pivot', 'Moments: 50 × d = 100 × 0.20 = 20', 'd = 0.40 m'], e: 'The 50 N sits 0.40 m left of the pivot, which happens to be 0.40 m from the left end — check: 0.80 − 0.40 = 0.40 m.', h: 'Find where the plank’s weight acts relative to the pivot.' },
    uz: { p: '100 N ogʻirlikdagi bir jinsli 2.0 m li taxta chap uchidan 0.80 m uzoqlikdagi tayanchda turibdi. Uni muvozanatlash uchun 50 N li yuk chapda tayanch nuqtadan qancha uzoqlikda turishi kerak?', s: ['Taxta ogʻirligi markazida, chap uchdan 1.0 m da: tayanch nuqtadan oʻngga 0.20 m', 'Momentlar: 50 × d = 100 × 0.20 = 20', 'd = 0.40 m'], e: '50 N tayanch nuqtadan chapga 0.40 m da turadi, bu chap uchdan ham 0.40 m — tekshiruv: 0.80 − 0.40 = 0.40 m.', h: 'Taxta ogʻirligi tayanch nuqtaga nisbatan qayerda taʼsir etishini toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A crowbar is used to lift a heavy stone. The crowbar rests on a small block that acts as its pivot. What force does the block experience?', o: ['A large downward push, equal to the effort plus the force on the stone', 'Only the effort', 'Nothing, because it is a pivot', 'An upward pull'], e: 'The bar presses down on the block with the effort and the stone’s reaction combined; the block pushes back up just as hard.', h: 'Everything pushing down on the bar is passed to the pivot.' },
    uz: { p: 'Ogʻir toshni koʻtarish uchun lom ishlatiladi. Lom tayanch vazifasini bajaruvchi kichik gʻisht ustida turibdi. Gʻishtga qanday kuch taʼsir etadi?', o: ['Katta pastga bosim, qoʻyilgan kuch va toshga taʼsir etuvchi kuch yigʻindisiga teng', 'Faqat qoʻyilgan kuch', 'Hech narsa, chunki u tayanch nuqta', 'Yuqoriga tortish'], e: 'Lom gʻishtni qoʻyilgan kuch va toshning reaksiyasi birgalikda pastga bosadi; gʻisht xuddi shuncha kuch bilan yuqoriga itaradi.', h: 'Lomni pastga bosayotgan hamma narsa tayanch nuqtaga uzatiladi.' },
  },
  {
    t: 'num', a: 1.98, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a metre rule (weight 1.0 N) hangs from a newton-meter at its 50 cm mark, with 50 g masses hung at the 20 cm and 80 cm marks. What should the newton-meter read? (g = 9.8 N/kg)', s: ['Masses: 0.05 + 0.05 = 0.10 kg, weight 0.98 N', 'Add the rule: 0.98 + 1.0', 'reading ≈ 1.98 N'], e: 'The newton-meter acts as the pivot and holds up everything: the rule and both masses, wherever they hang.', h: 'Add every weight.' },
    uz: { p: 'Amaliy: metrli chizgʻich (ogʻirligi 1.0 N) 50 sm belgisidan dinamometrga osilgan, 20 sm va 80 sm belgilarida 50 g dan yuk osilgan. Dinamometr nimani koʻrsatishi kerak? (g = 9.8 N/kg)', s: ['Yuklar: 0.05 + 0.05 = 0.10 kg, ogʻirligi 0.98 N', 'Chizgʻichni qoʻshamiz: 0.98 + 1.0', 'koʻrsatkich ≈ 1.98 N'], e: 'Dinamometr tayanch nuqta vazifasini bajaradi va hamma narsani ushlab turadi: chizgʻichni ham, qayerda osilganidan qatʼi nazar ikkala yukni ham.', h: 'Har bir ogʻirlikni qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you hang a metre rule from a newton-meter and add masses until it balances. The newton-meter reads 0.15 N more than the total weight you calculated. What is the most likely cause?', o: ['The hook or string adds weight you did not include, or the meter was not zeroed', 'Moments are not conserved', 'The rule is in equilibrium only sometimes', 'The masses are lighter than marked'], e: 'A systematic extra reading points to something left out (hooks, thread) or a zero error. Zero the newton-meter with the empty hook first, and weigh hooks separately.', h: 'A constant extra amount suggests a systematic error.' },
    uz: { p: 'Amaliy: metrli chizgʻichni dinamometrga osib, muvozanatga kelguncha yuklar qoʻshasiz. Dinamometr siz hisoblagan umumiy ogʻirlikdan 0.15 N koʻp koʻrsatadi. Eng ehtimolli sabab qaysi?', o: ['Ilgak yoki ip siz hisobga olmagan ogʻirlik qoʻshadi yoki asbob nolga sozlanmagan', 'Momentlar saqlanmaydi', 'Chizgʻich faqat baʼzan muvozanatda', 'Yuklar belgilanganidan yengilroq'], e: 'Doimiy ortiqcha koʻrsatkich hisobga olinmagan narsani (ilgaklar, ip) yoki nol xatosini koʻrsatadi. Avval dinamometrni boʻsh ilgak bilan nolga sozlang va ilgaklarni alohida torting.', h: 'Doimiy qoʻshimcha miqdor sistematik xatoni bildiradi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'You can take moments about ANY point when an object is in equilibrium, not just the pivot.', e: 'True. If the object is in equilibrium the resultant moment is zero about every point. The pivot is simply the most convenient choice because it removes the unknown reaction.', h: 'Equilibrium means it does not start turning about any point.' },
    uz: { p: 'Jism muvozanatda boʻlganda momentlarni faqat tayanch nuqtaga emas, ISTALGAN nuqtaga nisbatan olish mumkin.', e: 'Toʻgʻri. Agar jism muvozanatda boʻlsa, teng taʼsir etuvchi moment har qanday nuqtaga nisbatan nol. Tayanch nuqta shunchaki eng qulay tanlov, chunki u nomaʼlum reaksiyani yoʻqotadi.', h: 'Muvozanat — u hech qanday nuqta atrofida aylana boshlamaydi degani.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A shop sign hangs from a bracket fixed to a wall. Which part provides the reaction force that holds the bracket up?', o: ['The wall fixing (bolts or hinge)', 'The sign itself', 'The air around the sign', 'Nothing: the bracket floats'], e: 'The fixing is the bracket’s support or pivot. It must provide an upward force equal to the weight of the sign and bracket, and also resist their turning effect.', h: 'Where is the bracket attached?' },
    uz: { p: 'Doʻkon lavhasi devorga mahkamlangan kronshteynga osilgan. Kronshteynni ushlab turgan reaksiya kuchini qaysi qism beradi?', o: ['Devordagi mahkamlagich (boltlar yoki ilgak)', 'Lavhaning oʻzi', 'Lavha atrofidagi havo', 'Hech narsa: kronshteyn suzib turadi'], e: 'Mahkamlagich — kronshteynning tayanchi yoki aylanish nuqtasi. U lavha va kronshteyn ogʻirligiga teng yuqoriga kuch berishi, shuningdek ularning aylantiruvchi taʼsiriga qarshilik koʻrsatishi kerak.', h: 'Kronshteyn qayerga mahkamlangan?' },
  },
  {
    t: 'num', a: 1100, u: 'N', d: 2,
    en: { p: 'A 600 N painter stands on a light plank resting on a single trestle at its middle, while a 500 N tin of materials sits on the plank. Ignoring balance, what force does the trestle exert?', s: ['The trestle is the only support', 'R = 600 + 500', 'R = 1100 N'], e: 'Whatever the positions, a single support must carry everything resting on the plank.', h: 'Up = down.' },
    uz: { p: '600 N li boʻyoqchi oʻrtasidagi yagona taglikda turgan yengil taxtada turibdi, taxtada esa 500 N li materiallar idishi bor. Muvozanatni hisobga olmasdan, taglik qanday kuch bilan taʼsir etadi?', s: ['Taglik yagona tayanch', 'R = 600 + 500', 'R = 1100 N'], e: 'Joylashuvdan qatʼi nazar, yagona tayanch taxtada turgan hamma narsani koʻtarishi kerak.', h: 'Yuqoriga = pastga.' },
  },
]);

export const sPivotReaction: Lesson = {
  id: 's-pivot-reaction',
  title: 'Forces at a Pivot',
  tagline: 'Balanced moments still need something to hold them up',
  level: 2,
  hook: 'Two children balance perfectly on a seesaw. The moments cancel — so is the pivot doing anything at all?',
  teaser: 'Next time: how gears trade speed for turning force.',
  concepts: [
    { heading: 'Two conditions', body: 'Complete equilibrium needs **two** things: the **resultant moment is zero** (no turning) **and** the **resultant force is zero** (no sliding or falling). Balanced moments alone are not enough.' },
    { heading: 'The pivot reaction', body: 'A pivot pushes on whatever rests on it with a **reaction force**. For parallel vertical loads, **R = sum of the downward forces**: the children, the plank’s own weight and anything pushing down.' },
    { heading: 'Moments about the pivot', body: 'The reaction acts **at** the pivot, so its moment about the pivot is **zero**. Taking moments about the pivot removes this unknown and gives the missing weight or distance; then **up = down** gives the reaction.' },
    { heading: 'The beam’s own weight', body: 'A uniform beam’s weight acts at its **centre**. If the pivot is not at the centre, that weight has a **moment** and must be included. If it is at the centre, the weight adds no moment but **still adds to the pivot force**.' },
  ],
  formulas: [
    {
      name: 'Force at a pivot',
      expr: 'R = W₁ + W₂ + W_beam',
      vars: [
        { sym: 'R', meaning: 'upward reaction at the pivot', unit: 'N' },
        { sym: 'W₁', meaning: 'first load', unit: 'N' },
        { sym: 'W₂', meaning: 'second load', unit: 'N' },
        { sym: 'W_beam', meaning: 'weight of the beam itself', unit: 'N' },
      ],
      note: 'For vertical forces on a beam held only by the pivot. Add any extra downward pushes or pulls.',
    },
  ],
  visual: { kind: 'lever', caption: 'Find the balance point: zero net moment stops it turning, and the pivot’s upward push gives zero net force.' },
  worked: {
    title: 'A seesaw with a heavy plank',
    steps: ['A 300 N child sits 2.0 m from the pivot; the plank weighs 150 N and acts at the pivot', 'Moments about the pivot: 300 × 2.0 = 400 × d, so a 400 N child sits at d = 1.5 m', 'Forces: R = 300 + 400 + 150', 'R = 850 N upwards'],
  },
  objectives: ['State the two conditions for complete equilibrium', 'Take moments about the pivot to remove the unknown reaction', 'Calculate the pivot force from the forces on a balanced beam'],
  realWorld: 'Bridge bearings and the hinges of drawbridges are designed for the reaction they must carry — often far more than any single load on the bridge.',
  questions: pivotQs.questions,
  review: ['Equilibrium needs zero resultant moment AND zero resultant force.', 'The pivot reaction equals the total downward force.', 'Moments about the pivot remove the unknown reaction.', 'Include the beam’s own weight, acting at its centre.'],
};

export const sPivotReactionUz: LessonPack = {
  c: [
    ['Ikki shart', 'Toʻliq muvozanatga **ikki** narsa kerak: **teng taʼsir etuvchi moment nol** (aylanmaydi) **va** **teng taʼsir etuvchi kuch nol** (sirpanmaydi yoki tushmaydi). Faqat momentlar muvozanati yetarli emas.'],
    ['Tayanch reaksiyasi', 'Tayanch nuqta oʻzida turgan narsani **reaksiya kuchi** bilan itaradi. Parallel vertikal yuklar uchun **R = pastga kuchlar yigʻindisi**: bolalar, taxtaning oʻz ogʻirligi va pastga bosayotgan har qanday narsa.'],
    ['Tayanch nuqtaga nisbatan momentlar', 'Reaksiya tayanch nuqtaning **oʻzida** taʼsir etadi, shuning uchun uning tayanch nuqtaga nisbatan momenti **nol**. Momentlarni tayanch nuqtaga nisbatan olish bu nomaʼlumni yoʻqotadi va yetishmayotgan ogʻirlik yoki masofani beradi; soʻng **yuqoriga = pastga** reaksiyani beradi.'],
    ['Toʻsinning oʻz ogʻirligi', 'Bir jinsli toʻsinning ogʻirligi uning **markazida** taʼsir etadi. Agar tayanch nuqta markazda boʻlmasa, bu ogʻirlik **momentga** ega va hisobga olinishi kerak. Agar markazda boʻlsa, ogʻirlik moment qoʻshmaydi, lekin **tayanch kuchiga baribir qoʻshiladi**.'],
  ],
  f: [{ n: 'Tayanch nuqtadagi kuch', v: ['tayanch nuqtadagi yuqoriga reaksiya', 'birinchi yuk', 'ikkinchi yuk', 'toʻsinning oʻz ogʻirligi'], note: 'Faqat tayanch nuqta ushlab turgan toʻsindagi vertikal kuchlar uchun. Har qanday qoʻshimcha pastga itarish yoki tortishni qoʻshing.' }],
  cap: 'Muvozanat nuqtasini toping: nol natijaviy moment uni aylanishdan saqlaydi, tayanch nuqtaning yuqoriga itarishi esa nol natijaviy kuch beradi.',
  w: { t: 'Ogʻir taxtali argʻimchoq', s: ['300 N li bola tayanch nuqtadan 2.0 m uzoqlikda oʻtiribdi; taxta 150 N va tayanch nuqtada taʼsir etadi', 'Tayanch nuqtaga nisbatan momentlar: 300 × 2.0 = 400 × d, demak 400 N li bola d = 1.5 m da oʻtiradi', 'Kuchlar: R = 300 + 400 + 150', 'R = 850 N yuqoriga'] },
  obj: ['Toʻliq muvozanatning ikki shartini aytish', 'Nomaʼlum reaksiyani yoʻqotish uchun momentlarni tayanch nuqtaga nisbatan olish', 'Muvozanatdagi toʻsinga taʼsir etuvchi kuchlardan tayanch kuchini hisoblash'],
  rw: 'Koʻprik tayanchlari va koʻtariluvchi koʻpriklarning ilgaklari ular koʻtarishi kerak boʻlgan reaksiyaga moʻljallab loyihalanadi — koʻpincha koʻprikdagi har qanday alohida yukdan ancha koʻp.',
  r: ['Muvozanatga nol teng taʼsir etuvchi moment VA nol teng taʼsir etuvchi kuch kerak.', 'Tayanch reaksiyasi umumiy pastga kuchga teng.', 'Tayanch nuqtaga nisbatan momentlar nomaʼlum reaksiyani yoʻqotadi.', 'Toʻsinning markazda taʼsir etuvchi oʻz ogʻirligini hisobga oling.'],
  hk: 'Ikki bola argʻimchoqda mukammal muvozanatda. Momentlar bir-birini yoʻqotadi — unda tayanch nuqta umuman biror narsa qilyaptimi?',
  tz: 'Keyingi safar: tishli gʻildiraklar tezlikni aylantiruvchi kuchga qanday almashtiradi.',
  q: pivotQs.uz,
};

export const NEW_STATICS_3 = [
  { unitId: 'statics-u1', lesson: sMovingEq, uz: sMovingEqUz, title: 'Harakatdagi muvozanat', tagline: 'Muvozanatlashgan kuchlar joyida turishni bildirmaydi', prediction: { en: 'A car cruises at a steady 30 m/s. Is the engine’s forward force bigger than the forces holding it back?', uz: 'Mashina oʻzgarmas 30 m/s tezlikda ketmoqda. Dvigatelning oldinga kuchi uni orqaga tortayotgan kuchlardan kattami?' } },
  { unitId: 'statics-u4', lesson: sMomentArm, uz: sMomentArmUz, title: 'Perpendikulyar masofa', tagline: 'Faqat kuchga perpendikulyar masofa hisobga olinadi', prediction: { en: 'You push a spanner with the same force, once at right angles and once at a slant. Which gives the bigger turning effect?', uz: 'Gayka kalitini bir xil kuch bilan bir marta toʻgʻri burchak ostida, bir marta qiya itarasiz. Qaysi biri kattaroq aylantiruvchi taʼsir beradi?' } },
  { unitId: 'statics-u4', lesson: sPivotReaction, uz: sPivotReactionUz, title: 'Tayanch nuqtadagi kuchlar', tagline: 'Muvozanatlashgan momentlarni ham nimadir ushlab turishi kerak', prediction: { en: 'Two children balance on a seesaw. How hard is the pivot pushing up on the seesaw?', uz: 'Ikki bola argʻimchoqda muvozanatda. Tayanch nuqta argʻimchoqni yuqoriga qanchalik kuchli itaryapti?' } },
];
