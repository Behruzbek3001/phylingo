import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 1 (unit “Forces in Balance”): free-body diagrams at rest, the triangle of forces, a load on two strings. */

// ─────────────────────────────── Free-Body Diagrams at Rest ───────────────────────────────

const fbdQs = bank('s-fbd-static', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a free-body diagram show?', o: ['Every force acting on one chosen object', 'Every force in the whole scene', 'The forces an object exerts on other things', 'The path the object will follow'], e: 'A free-body diagram isolates one object and draws only the forces acting ON it, each as an arrow from the object.', h: 'Free-body: one body, set free from its surroundings.' },
    uz: { p: 'Erkin jism diagrammasi nimani koʻrsatadi?', o: ['Tanlangan bitta jismga taʼsir etuvchi barcha kuchlarni', 'Butun manzaradagi barcha kuchlarni', 'Jism boshqa narsalarga taʼsir etadigan kuchlarni', 'Jism boradigan yoʻlni'], e: 'Erkin jism diagrammasi bitta jismni ajratib oladi va faqat UNGA taʼsir etuvchi kuchlarni, har birini jismdan chiqqan strelka sifatida chizadi.', h: 'Erkin jism: atrofidan ajratilgan bitta jism.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'If an object stays at rest, the resultant force on it is zero.', e: 'True. An object at rest is not accelerating, so by Newton’s first law the forces on it must balance: ΣF = 0.', h: 'Is a resting object accelerating?' },
    uz: { p: 'Agar jism tinch holatda qolsa, unga taʼsir etuvchi teng taʼsir etuvchi kuch nolga teng.', e: 'Toʻgʻri. Tinch turgan jism tezlanmaydi, demak Nyutonning birinchi qonuniga koʻra unga taʼsir etuvchi kuchlar muvozanatlashishi kerak: ΣF = 0.', h: 'Tinch turgan jism tezlanadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A book rests on a table. Which two forces act on the book?', o: ['Its weight down and the normal contact force from the table up', 'Its weight down and the book’s push on the table', 'The table’s weight and the book’s weight', 'Only its weight'], e: 'The Earth pulls the book down (weight) and the table pushes it up (normal force). The book’s push on the table acts on the table, so it is not on the book’s diagram.', h: 'Only forces ON the book belong on its diagram.' },
    uz: { p: 'Kitob stolda yotibdi. Kitobga qaysi ikki kuch taʼsir etadi?', o: ['Pastga yoʻnalgan ogʻirligi va stol tomonidan yuqoriga yoʻnalgan normal taʼsir kuchi', 'Pastga yoʻnalgan ogʻirligi va kitobning stolga bosimi', 'Stolning ogʻirligi va kitobning ogʻirligi', 'Faqat uning ogʻirligi'], e: 'Yer kitobni pastga tortadi (ogʻirlik), stol esa uni yuqoriga itaradi (normal kuch). Kitobning stolga bosimi stolga taʼsir etadi, shuning uchun u kitob diagrammasida boʻlmaydi.', h: 'Diagrammada faqat kitobGA taʼsir etuvchi kuchlar boʻladi.' },
  },
  {
    t: 'num', a: 24.5, u: 'N', d: 1, tol: 0.02,
    en: { p: 'A 2.5 kg box rests on the floor. What is the normal contact force on it? (g = 9.8 N/kg)', s: ['At rest: normal force = weight', 'W = m × g = 2.5 × 9.8', 'N = 24.5 N'], e: 'With only two vertical forces and no acceleration, the floor pushes up exactly as hard as gravity pulls down.', h: 'Find the weight first.' },
    uz: { p: '2.5 kg li quti polda turibdi. Unga taʼsir etuvchi normal taʼsir kuchi qancha? (g = 9.8 N/kg)', s: ['Tinch holatda: normal kuch = ogʻirlik', 'W = m × g = 2.5 × 9.8', 'N = 24.5 N'], e: 'Faqat ikkita vertikal kuch boʻlib, tezlanish yoʻq boʻlsa, pol gravitatsiya pastga qanchalik tortsa, shunchalik yuqoriga itaradi.', h: 'Avval ogʻirlikni toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A lamp hangs at rest from a ceiling by a single cord. Which forces act on the lamp?', o: ['Weight down and tension up', 'Weight down and the ceiling’s push down', 'Tension down and weight up', 'Tension up only'], e: 'The cord pulls up on the lamp (tension); the Earth pulls it down (weight). Since the lamp is at rest, the tension equals the weight.', h: 'A cord can only pull, and it pulls along its own length.' },
    uz: { p: 'Chiroq shiftdan bitta shnurda tinch osilib turibdi. Chiroqqa qaysi kuchlar taʼsir etadi?', o: ['Pastga ogʻirlik va yuqoriga taranglik', 'Pastga ogʻirlik va shiftning pastga bosimi', 'Pastga taranglik va yuqoriga ogʻirlik', 'Faqat yuqoriga taranglik'], e: 'Shnur chiroqni yuqoriga tortadi (taranglik); Yer uni pastga tortadi (ogʻirlik). Chiroq tinch boʻlgani uchun taranglik ogʻirlikka teng.', h: 'Shnur faqat tortadi va oʻz uzunligi boʻylab tortadi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The weight of a book and the normal force from the table are a Newton’s third law pair.', e: 'False. Both act on the same object (the book), so they cannot be a third-law pair. The third-law partner of the book’s weight is the book’s gravitational pull on the Earth.', h: 'Third-law pairs always act on two different objects.' },
    uz: { p: 'Kitobning ogʻirligi va stolning normal kuchi Nyuton uchinchi qonuni juftligidir.', e: 'Notoʻgʻri. Ikkalasi ham bitta jismga (kitobga) taʼsir etadi, shuning uchun ular uchinchi qonun juftligi boʻla olmaydi. Kitob ogʻirligining uchinchi qonun boʻyicha jufti — kitobning Yerni tortishi.', h: 'Uchinchi qonun juftliklari har doim ikki xil jismga taʼsir etadi.' },
  },
  {
    t: 'num', a: 30, u: 'N', d: 2,
    en: { p: 'A 50 N crate rests on the floor while a child pushes down on its lid with 20 N. What is the normal force from the floor on the crate?', s: ['Up forces = down forces', 'N = 50 + 20', 'N = 70 N'], e: 'The floor must balance both downward forces, so it pushes up with 70 N.', h: 'Add every downward force.' },
    uz: { p: '50 N li yashik polda turibdi, bola esa uning qopqogʻini 20 N kuch bilan pastga bosmoqda. Poldan yashikka taʼsir etuvchi normal kuch qancha?', s: ['Yuqoriga kuchlar = pastga kuchlar', 'N = 50 + 20', 'N = 70 N'], e: 'Pol ikkala pastga yoʻnalgan kuchni muvozanatlashi kerak, shuning uchun u yuqoriga 70 N bilan itaradi.', h: 'Barcha pastga yoʻnalgan kuchlarni qoʻshing.' },
  },
  {
    t: 'num', a: 35, u: 'N', d: 2,
    en: { p: 'A 50 N crate rests on the floor while someone pulls straight up on its handle with 15 N, not enough to lift it. What is the normal force on the crate?', s: ['N + 15 = 50', 'N = 50 − 15', 'N = 35 N'], e: 'The upward pull takes some of the weight, so the floor only needs to push up with 35 N.', h: 'The pull and the normal force share the job of holding up the weight.' },
    uz: { p: '50 N li yashik polda turibdi, kimdir uning dastagidan toʻgʻri yuqoriga 15 N kuch bilan tortmoqda — bu uni koʻtarishga yetmaydi. Yashikka taʼsir etuvchi normal kuch qancha?', s: ['N + 15 = 50', 'N = 50 − 15', 'N = 35 N'], e: 'Yuqoriga tortish ogʻirlikning bir qismini oladi, shuning uchun pol faqat 35 N bilan yuqoriga itarishi kerak.', h: 'Tortish va normal kuch ogʻirlikni ushlab turish vazifasini boʻlishadi.' },
  },
  {
    t: 'order', d: 1,
    en: { p: 'Put the steps for drawing a free-body diagram in order.', items: ['Choose the one object you are interested in', 'Draw it as a box or a dot on its own', 'Draw its weight from the centre, straight down', 'Add an arrow for each contact force where it acts', 'Label every arrow with its name and size'], e: 'Isolate the object, then add the non-contact force (weight) and every contact force: anything touching the object can push or pull it.', h: 'You cannot draw forces until you know which object they act on.' },
    uz: { p: 'Erkin jism diagrammasini chizish bosqichlarini tartiblang.', items: ['Sizni qiziqtirgan bitta jismni tanlash', 'Uni alohida toʻrtburchak yoki nuqta sifatida chizish', 'Uning ogʻirligini markazdan toʻgʻri pastga chizish', 'Har bir taʼsir kuchi uchun u taʼsir etgan joyga strelka qoʻshish', 'Har bir strelkani nomi va kattaligi bilan belgilash'], e: 'Jismni ajratib oling, soʻng masofadan taʼsir kuchini (ogʻirlikni) va har bir taʼsir kuchini qoʻshing: jismga tegib turgan har narsa uni itarishi yoki tortishi mumkin.', h: 'Kuchlar qaysi jismga taʼsir etishini bilmaguningizcha ularni chiza olmaysiz.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each situation with the upward force that holds the object up.', pairs: [['A cup on a shelf', 'normal contact force'], ['A picture on a wire', 'tension'], ['A boat floating', 'upthrust'], ['A skydiver at terminal speed', 'air resistance']], e: 'Different objects, different supports — but in every case the upward force equals the weight, because the resultant is zero.', h: 'What is touching the object, and how?' },
    uz: { p: 'Har bir vaziyatni jismni ushlab turgan yuqoriga yoʻnalgan kuch bilan moslang.', pairs: [['Javondagi piyola', 'normal taʼsir kuchi'], ['Simdagi rasm', 'taranglik'], ['Suzib yurgan qayiq', 'Arximed kuchi'], ['Oxirgi tezlikdagi parashyutchi', 'havo qarshiligi']], e: 'Turli jismlar, turli tayanchlar — lekin har holda yuqoriga kuch ogʻirlikka teng, chunki teng taʼsir etuvchi nol.', h: 'Jismga nima tegib turibdi va qanday?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A heavy box rests on a floor while you push it sideways with 40 N, but it does not move. What else must be on its free-body diagram?', o: ['A 40 N friction force opposite to your push', 'A 40 N force in the direction of your push', 'Nothing: the push is too small to count', 'A larger normal force to cancel the push'], e: 'The box is at rest, so the horizontal forces must also balance. Static friction grows to exactly 40 N, opposite to the push.', h: 'Horizontal and vertical forces must each balance separately.' },
    uz: { p: 'Ogʻir quti polda turibdi, siz uni yon tomonga 40 N bilan itarasiz, lekin u qimirlamaydi. Uning erkin jism diagrammasida yana nima boʻlishi kerak?', o: ['Itarishingizga teskari yoʻnalgan 40 N ishqalanish kuchi', 'Itarishingiz yoʻnalishidagi 40 N kuch', 'Hech narsa: itarish hisobga olish uchun juda kichik', 'Itarishni yoʻqotadigan kattaroq normal kuch'], e: 'Quti tinch, demak gorizontal kuchlar ham muvozanatlashishi kerak. Tinchlikdagi ishqalanish aynan 40 N gacha, itarishga teskari yoʻnalishda ortadi.', h: 'Gorizontal va vertikal kuchlar alohida-alohida muvozanatlashishi kerak.' },
  },
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student lists the forces on a book resting on a table. Which line is wrong?', lines: ['Weight of the book, 6 N, acting down', 'Normal force from the table, 6 N, acting up', 'The book’s push on the table, 6 N, acting down', 'Resultant force on the book: zero'], e: 'The book’s push on the table acts on the TABLE. Including it would double-count and wrongly give a resultant of 6 N downwards.', h: 'Which force is not acting on the book?' },
    uz: { p: 'Oʻquvchi stolda yotgan kitobga taʼsir etuvchi kuchlarni sanab chiqadi. Qaysi qator notoʻgʻri?', lines: ['Kitob ogʻirligi, 6 N, pastga', 'Stolning normal kuchi, 6 N, yuqoriga', 'Kitobning stolga bosimi, 6 N, pastga', 'Kitobga taʼsir etuvchi teng taʼsir etuvchi kuch: nol'], e: 'Kitobning stolga bosimi STOLga taʼsir etadi. Uni qoʻshish ikki marta hisoblashga va notoʻgʻri ravishda pastga 6 N teng taʼsir etuvchiga olib keladi.', h: 'Qaysi kuch kitobga taʼsir etmaydi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'An object can be at rest only if no forces act on it at all.', e: 'False. Almost everything at rest has forces on it — at least its weight and a support force. What matters is that they balance.', h: 'Think of the forces on you as you sit.' },
    uz: { p: 'Jism faqat unga umuman kuch taʼsir etmasagina tinch boʻlishi mumkin.', e: 'Notoʻgʻri. Tinch turgan deyarli har bir narsaga kuchlar taʼsir etadi — hech boʻlmaganda ogʻirligi va tayanch kuchi. Muhimi, ular muvozanatlashishi.', h: 'Oʻtirganingizda sizga taʼsir etuvchi kuchlarni oʻylang.' },
  },
  {
    t: 'num', a: 9.8, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A 1.0 kg mass hangs at rest from a spring balance. What does the balance read? (g = 9.8 N/kg)', s: ['At rest: spring force = weight', 'W = 1.0 × 9.8', 'reading = 9.8 N'], e: 'The spring balance measures the force it exerts, which equals the weight while the mass hangs still.', h: 'The spring holds up the whole weight.' },
    uz: { p: '1.0 kg li yuk prujinali tarozida tinch osilib turibdi. Tarozi nimani koʻrsatadi? (g = 9.8 N/kg)', s: ['Tinch holatda: prujina kuchi = ogʻirlik', 'W = 1.0 × 9.8', 'koʻrsatkich = 9.8 N'], e: 'Prujinali tarozi oʻzi taʼsir etadigan kuchni oʻlchaydi, yuk tinch osilib turganda bu ogʻirlikka teng.', h: 'Prujina butun ogʻirlikni ushlab turadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where should the weight arrow start on a free-body diagram?', o: ['At the object’s centre of mass', 'At the bottom of the object', 'At the point of contact with the ground', 'Anywhere outside the object'], e: 'Gravity pulls on every part of the object, but the total acts as if it were all at the centre of mass.', h: 'Where does the whole weight effectively act?' },
    uz: { p: 'Erkin jism diagrammasida ogʻirlik strelkasi qayerdan boshlanishi kerak?', o: ['Jismning massa markazidan', 'Jismning pastidan', 'Yer bilan tegish nuqtasidan', 'Jismdan tashqarining istalgan joyidan'], e: 'Gravitatsiya jismning har bir qismini tortadi, lekin umumiy kuch goʻyo hammasi massa markazida joylashgandek taʼsir etadi.', h: 'Butun ogʻirlik amalda qayerda taʼsir etadi?' },
  },
  {
    t: 'num', a: 15, u: 'N', d: 2,
    en: { p: 'A 60 N sign hangs from four vertical wires that share the load equally. What is the tension in each wire?', s: ['4T = 60', 'T = 60 / 4', 'T = 15 N'], e: 'Together the four tensions balance the weight; sharing equally, each carries a quarter.', h: 'The tensions add up to the weight.' },
    uz: { p: '60 N li lavha yukni teng boʻlishadigan toʻrtta vertikal simda osilib turibdi. Har bir simdagi taranglik qancha?', s: ['4T = 60', 'T = 60 / 4', 'T = 15 N'], e: 'Toʻrtta taranglik birgalikda ogʻirlikni muvozanatlaydi; teng boʻlishganda har biri chorak qismini koʻtaradi.', h: 'Tarangliklar yigʻindisi ogʻirlikka teng.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A person stands still in a lift that is moving upwards at a constant speed. How does the normal force from the floor compare with their weight?', o: ['It equals their weight', 'It is larger than their weight', 'It is smaller than their weight', 'It is zero'], e: 'Constant velocity means no acceleration, so the forces balance exactly as if the lift were standing still.', h: 'Is the person accelerating?' },
    uz: { p: 'Odam oʻzgarmas tezlik bilan yuqoriga harakatlanayotgan liftda qimirlamay turibdi. Poldan taʼsir etuvchi normal kuch uning ogʻirligiga nisbatan qanday?', o: ['Uning ogʻirligiga teng', 'Uning ogʻirligidan katta', 'Uning ogʻirligidan kichik', 'Nolga teng'], e: 'Oʻzgarmas tezlik tezlanish yoʻqligini bildiradi, shuning uchun kuchlar xuddi lift turgandek aniq muvozanatlashadi.', h: 'Odam tezlanyaptimi?' },
  },
  {
    t: 'fill', a: 0, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'For any object in equilibrium, the resultant force is ___ N.', e: 'Equilibrium means the forces cancel completely: ΣF = 0, whether the object is at rest or moving at constant velocity.', h: 'Balanced forces add up to…' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Muvozanatdagi har qanday jism uchun teng taʼsir etuvchi kuch ___ N.', e: 'Muvozanat kuchlar bir-birini toʻliq yoʻqotishini bildiradi: ΣF = 0, jism tinch boʻlsin yoki oʻzgarmas tezlik bilan harakatlansin.', h: 'Muvozanatlashgan kuchlarning yigʻindisi…' },
  },
  {
    t: 'num', a: 120, u: 'N', d: 3,
    en: { p: 'A 200 N trunk rests on the floor. Two people pull straight up on its handles with 50 N and 30 N. What is the normal force from the floor?', s: ['N + 50 + 30 = 200', 'N = 200 − 80', 'N = 120 N'], e: 'Upward forces: the two pulls plus the normal force. Together they must balance the 200 N weight.', h: 'Three upward forces, one downward force.' },
    uz: { p: '200 N li sandiq polda turibdi. Ikki kishi uning dastaklaridan toʻgʻri yuqoriga 50 N va 30 N bilan tortmoqda. Polning normal kuchi qancha?', s: ['N + 50 + 30 = 200', 'N = 200 − 80', 'N = 120 N'], e: 'Yuqoriga kuchlar: ikki tortish va normal kuch. Ular birgalikda 200 N ogʻirlikni muvozanatlashi kerak.', h: 'Uchta yuqoriga kuch, bitta pastga kuch.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A magnet is held against a vertical fridge door and does not slide down. Which force balances its weight?', o: ['Friction from the door, acting upwards', 'The magnetic attraction towards the door', 'The normal force from the door', 'Air pressure'], e: 'The magnetic pull and the normal force are horizontal and balance each other. Only friction acts upward along the door to hold up the weight.', h: 'Which force acts vertically?' },
    uz: { p: 'Magnit muzlatgichning vertikal eshigiga yopishib turibdi va pastga sirpanmaydi. Uning ogʻirligini qaysi kuch muvozanatlaydi?', o: ['Eshik tomonidan yuqoriga yoʻnalgan ishqalanish', 'Eshik tomon magnit tortishishi', 'Eshikning normal kuchi', 'Havo bosimi'], e: 'Magnit tortishishi va normal kuch gorizontal boʻlib, bir-birini muvozanatlaydi. Faqat ishqalanish eshik boʻylab yuqoriga taʼsir etib ogʻirlikni ushlab turadi.', h: 'Qaysi kuch vertikal taʼsir etadi?' },
  },
  {
    t: 'num', a: 4.9, u: 'N', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a 500 g mass hangs from a newton-meter, then you lower it until it rests on a top-pan balance and the newton-meter reads zero. What force does the balance now exert on the mass? (g = 9.8 N/kg)', s: ['Weight = 0.500 × 9.8 = 4.9 N', 'The newton-meter supplies nothing, so the balance supplies all of it', 'normal force = 4.9 N'], e: 'The support force simply moves from the newton-meter to the balance; in each case it equals the weight.', h: 'Convert 500 g to kilograms first.' },
    uz: { p: 'Amaliy: 500 g li yuk dinamometrda osilib turibdi, soʻng uni elektron tarozi ustiga tushirasiz va dinamometr nolni koʻrsatadi. Endi tarozi yukka qanday kuch bilan taʼsir etadi? (g = 9.8 N/kg)', s: ['Ogʻirlik = 0.500 × 9.8 = 4.9 N', 'Dinamometr hech narsa bermaydi, demak hammasini tarozi beradi', 'normal kuch = 4.9 N'], e: 'Tayanch kuchi shunchaki dinamometrdan taroziga oʻtadi; har ikki holatda u ogʻirlikka teng.', h: 'Avval 500 g ni kilogrammga aylantiring.' },
  },
  {
    t: 'num', a: 2.9, u: 'N', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: the 500 g mass sits on the balance while a newton-meter still holds part of it up and reads 2.0 N. What force does the balance exert on the mass? (g = 9.8 N/kg)', s: ['Weight = 4.9 N', 'N + 2.0 = 4.9', 'N = 2.9 N'], e: 'The two supports share the weight. The balance would read about 2.9 N, which it shows as roughly 296 g — a quick check that the forces add up.', h: 'The newton-meter and the balance together support 4.9 N.' },
    uz: { p: 'Amaliy: 500 g li yuk tarozida turibdi, dinamometr esa hali ham uning bir qismini ushlab turibdi va 2.0 N koʻrsatmoqda. Tarozi yukka qanday kuch bilan taʼsir etadi? (g = 9.8 N/kg)', s: ['Ogʻirlik = 4.9 N', 'N + 2.0 = 4.9', 'N = 2.9 N'], e: 'Ikki tayanch ogʻirlikni boʻlishadi. Tarozi taxminan 2.9 N ni koʻrsatadi, bu taxminan 296 g ga toʻgʻri keladi — kuchlar yigʻilishini tez tekshirish usuli.', h: 'Dinamometr va tarozi birgalikda 4.9 N ni ushlab turadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are free-body diagrams drawn for one object at a time?', o: ['Only forces on that object decide whether it accelerates', 'It makes the diagram look neater', 'Objects never touch one another', 'Forces between objects always cancel'], e: 'Newton’s laws link the forces ON an object to ITS motion. Mixing objects mixes up forces that act on different things.', h: 'ΣF = ma is about one mass.' },
    uz: { p: 'Nima uchun erkin jism diagrammalari bir vaqtda bitta jism uchun chiziladi?', o: ['Faqat oʻsha jismga taʼsir etuvchi kuchlar uning tezlanishini belgilaydi', 'Bu diagrammani chiroyliroq qiladi', 'Jismlar hech qachon bir-biriga tegmaydi', 'Jismlar orasidagi kuchlar doim bir-birini yoʻqotadi'], e: 'Nyuton qonunlari jismGA taʼsir etuvchi kuchlarni UNING harakati bilan bogʻlaydi. Jismlarni aralashtirish turli narsalarga taʼsir etuvchi kuchlarni aralashtirib yuboradi.', h: 'ΣF = ma bitta massa haqida.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A parachutist falling at a steady speed is in equilibrium.', e: 'True. Steady speed in a straight line means no acceleration, so the air resistance up exactly balances the weight down.', h: 'Equilibrium means zero acceleration, not zero speed.' },
    uz: { p: 'Oʻzgarmas tezlik bilan tushayotgan parashyutchi muvozanatda.', e: 'Toʻgʻri. Toʻgʻri chiziq boʻylab oʻzgarmas tezlik tezlanish yoʻqligini bildiradi, shuning uchun yuqoriga havo qarshiligi pastga ogʻirlikni aniq muvozanatlaydi.', h: 'Muvozanat nol tezlikni emas, nol tezlanishni bildiradi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A ladder leans against a smooth wall and stands on rough ground. How many forces act on the ladder?', o: ['Four: weight, wall push, ground normal force, ground friction', 'Two: weight and the ground’s push', 'Three: weight, wall push and ground push only', 'One: its weight'], e: 'The wall can only push (it is smooth), while the ground both pushes up and grips with friction to stop the foot slipping out.', h: 'Count the contacts: each rough contact can give two forces.' },
    uz: { p: 'Narvon silliq devorga suyangan va gʻadir-budir yerda turibdi. Narvonga nechta kuch taʼsir etadi?', o: ['Toʻrtta: ogʻirlik, devorning itarishi, yerning normal kuchi, yerning ishqalanishi', 'Ikkita: ogʻirlik va yerning itarishi', 'Uchta: faqat ogʻirlik, devorning itarishi va yerning itarishi', 'Bitta: uning ogʻirligi'], e: 'Devor faqat itara oladi (u silliq), yer esa ham yuqoriga itaradi, ham narvon oyogʻi sirpanib ketmasligi uchun ishqalanish bilan ushlab turadi.', h: 'Tegish joylarini sanang: har bir gʻadir-budir tegish ikkita kuch berishi mumkin.' },
  },
]);

export const sFbdStatic: Lesson = {
  id: 's-fbd-static',
  title: 'Free-Body Diagrams at Rest',
  tagline: 'One object, every force on it, and a resultant of zero',
  level: 1,
  hook: 'A book lies on a table. Two forces act on it — but the book also pushes on the table. Does that push belong in the picture?',
  teaser: 'Next time: three forces that close into a triangle.',
  concepts: [
    { heading: 'One object at a time', body: 'A **free-body diagram** shows a single object on its own, with an arrow for **every force acting on it** — and no others. Forces the object exerts on other things belong on *their* diagrams.' },
    { heading: 'Finding the forces', body: 'Start with the **weight**, drawn from the centre of mass straight down. Then look at every **contact**: a surface gives a **normal force** (and possibly **friction**), a string or cable gives a **tension** along it, a fluid gives **upthrust** or **drag**.' },
    { heading: 'At rest means balanced', body: 'An object at rest — or moving at constant velocity — is in **equilibrium**: the resultant force is zero, **ΣF = 0**. The upward forces add up to the downward forces, and the left forces add up to the right forces.' },
    { heading: 'Support forces adjust', body: 'Normal forces, tensions and static friction are **not fixed**: they grow or shrink to whatever keeps the object in equilibrium. Push down on a box and the floor pushes up harder; pull up on it and the floor pushes up less.' },
  ],
  formulas: [
    {
      name: 'Equilibrium condition',
      expr: 'ΣF = 0',
      vars: [{ sym: 'ΣF', meaning: 'resultant (vector sum of all forces on the object)', unit: 'N' }],
      note: 'Applies separately to each direction: Σ(up) = Σ(down) and Σ(left) = Σ(right).',
    },
  ],
  visual: { kind: 'free-body', caption: 'Set the push equal to the opposing force: the resultant is zero and the cart is in equilibrium.' },
  worked: {
    title: 'A suitcase partly lifted',
    steps: ['A 180 N suitcase rests on the floor; you pull up on its handle with 60 N', 'Forces on the suitcase: weight 180 N down, pull 60 N up, normal force N up', 'At rest: N + 60 = 180', 'N = 120 N, so the floor now supports only two-thirds of the weight'],
  },
  objectives: ['Draw a free-body diagram showing only the forces on one object', 'Identify weight, normal force, tension, friction and upthrust from the contacts', 'Use ΣF = 0 to find an unknown support force on an object at rest'],
  realWorld: 'Structural engineers start every design with free-body diagrams: before choosing a beam or a bolt, they must know every force acting on it.',
  questions: fbdQs.questions,
  review: ['A free-body diagram shows every force ON one object, and nothing else.', 'Weight acts from the centre of mass; each contact can push, pull or grip.', 'At rest or at constant velocity: ΣF = 0.', 'Support forces adjust to keep the object in equilibrium.'],
};

export const sFbdStaticUz: LessonPack = {
  c: [
    ['Bir vaqtda bitta jism', '**Erkin jism diagrammasi** bitta jismni alohida koʻrsatadi va **unga taʼsir etuvchi har bir kuch** uchun strelka chizadi — boshqa hech narsa emas. Jism boshqa narsalarga taʼsir etadigan kuchlar *ularning* diagrammalariga tegishli.'],
    ['Kuchlarni topish', '**Ogʻirlik**dan boshlang — uni massa markazidan toʻgʻri pastga chizing. Soʻng har bir **tegish joyi**ga qarang: sirt **normal kuch** (va ehtimol **ishqalanish**) beradi, ip yoki tros oʻz boʻylab **taranglik** beradi, suyuqlik yoki gaz **Arximed kuchi** yoki **qarshilik** beradi.'],
    ['Tinch — demak muvozanatlashgan', 'Tinch turgan — yoki oʻzgarmas tezlik bilan harakatlanayotgan — jism **muvozanat**da: teng taʼsir etuvchi kuch nol, **ΣF = 0**. Yuqoriga kuchlar yigʻindisi pastga kuchlar yigʻindisiga, chapga kuchlar esa oʻngga kuchlarga teng.'],
    ['Tayanch kuchlari moslashadi', 'Normal kuchlar, tarangliklar va tinchlikdagi ishqalanish **oʻzgarmas emas**: ular jismni muvozanatda saqlash uchun qancha kerak boʻlsa, shunchaga ortadi yoki kamayadi. Qutini pastga bossangiz, pol yuqoriga kuchliroq itaradi; uni yuqoriga tortsangiz, pol kamroq itaradi.'],
  ],
  f: [{ n: 'Muvozanat sharti', v: ['teng taʼsir etuvchi (jismga taʼsir etuvchi barcha kuchlarning vektor yigʻindisi)'], note: 'Har bir yoʻnalish uchun alohida qoʻllanadi: Σ(yuqori) = Σ(past) va Σ(chap) = Σ(oʻng).' }],
  cap: 'Itarishni qarshi kuchga teng qiling: teng taʼsir etuvchi nol va aravacha muvozanatda.',
  w: { t: 'Qisman koʻtarilgan chamadon', s: ['180 N li chamadon polda turibdi; siz uning dastagidan yuqoriga 60 N bilan tortasiz', 'Chamadonga taʼsir etuvchi kuchlar: pastga 180 N ogʻirlik, yuqoriga 60 N tortish, yuqoriga N normal kuch', 'Tinch holatda: N + 60 = 180', 'N = 120 N, demak pol endi ogʻirlikning faqat uchdan ikki qismini ushlab turadi'] },
  obj: ['Faqat bitta jismga taʼsir etuvchi kuchlarni koʻrsatuvchi erkin jism diagrammasini chizish', 'Tegish joylaridan ogʻirlik, normal kuch, taranglik, ishqalanish va Arximed kuchini aniqlash', 'Tinch turgan jismga taʼsir etuvchi nomaʼlum tayanch kuchini topish uchun ΣF = 0 dan foydalanish'],
  rw: 'Qurilish muhandislari har bir loyihani erkin jism diagrammalaridan boshlaydi: toʻsin yoki boltni tanlashdan oldin unga taʼsir etuvchi har bir kuchni bilishlari kerak.',
  r: ['Erkin jism diagrammasi bitta jismGA taʼsir etuvchi har bir kuchni koʻrsatadi, boshqa hech narsani emas.', 'Ogʻirlik massa markazidan taʼsir etadi; har bir tegish itarishi, tortishi yoki ushlab turishi mumkin.', 'Tinch yoki oʻzgarmas tezlikda: ΣF = 0.', 'Tayanch kuchlari jismni muvozanatda saqlash uchun moslashadi.'],
  hk: 'Kitob stolda yotibdi. Unga ikkita kuch taʼsir etadi — lekin kitob ham stolni bosadi. Bu bosim rasmga kiradimi?',
  tz: 'Keyingi safar: uchburchakka yopiladigan uchta kuch.',
  q: fbdQs.uz,
};

// ─────────────────────────────── The Triangle of Forces ───────────────────────────────

const triangleQs = bank('s-triangle', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Three forces act on an object in equilibrium. If you draw them tip-to-tail, what shape do they make?', o: ['A closed triangle', 'An open zig-zag', 'A straight line', 'A square'], e: 'In equilibrium the forces add to zero, so the last arrow ends exactly where the first began: the arrows close into a triangle.', h: 'Adding to zero means you finish where you started.' },
    uz: { p: 'Muvozanatdagi jismga uchta kuch taʼsir etadi. Ularni uchini dumiga qoʻyib chizsangiz, qanday shakl hosil boʻladi?', o: ['Yopiq uchburchak', 'Ochiq siniq chiziq', 'Toʻgʻri chiziq', 'Kvadrat'], e: 'Muvozanatda kuchlar yigʻindisi nol, shuning uchun oxirgi strelka aynan birinchisi boshlangan joyda tugaydi: strelkalar uchburchakka yopiladi.', h: 'Yigʻindi nol — demak boshlagan joyingizda tugatasiz.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'If two forces on an object are known and the object is in equilibrium, the third force must be equal and opposite to the resultant of the first two.', e: 'True. F₁ + F₂ + F₃ = 0 means F₃ = −(F₁ + F₂): the same size as their resultant, pointing the opposite way. It is called the equilibrant.', h: 'What must be added to F₁ + F₂ to make zero?' },
    uz: { p: 'Agar jismga taʼsir etuvchi ikki kuch maʼlum boʻlsa va jism muvozanatda boʻlsa, uchinchi kuch birinchi ikkisining teng taʼsir etuvchisiga teng va qarama-qarshi boʻlishi kerak.', e: 'Toʻgʻri. F₁ + F₂ + F₃ = 0 demak F₃ = −(F₁ + F₂): ularning teng taʼsir etuvchisi bilan bir xil kattalikda, teskari yoʻnalishda. U muvozanatlovchi kuch deyiladi.', h: 'Nol hosil qilish uchun F₁ + F₂ ga nima qoʻshish kerak?' },
  },
  {
    t: 'num', a: 5, u: 'N', d: 1,
    en: { p: 'Forces of 3 N east and 4 N north act on a ring. What size of third force keeps it in equilibrium?', s: ['The resultant of the two: R = √(3² + 4²)', 'R = √25 = 5 N', 'third force = 5 N'], e: 'The third force must cancel the 5 N resultant: 5 N pointing south-west.', h: 'The two known forces are at right angles.' },
    uz: { p: 'Halqaga sharqqa 3 N va shimolga 4 N kuchlar taʼsir etadi. Uni muvozanatda saqlash uchun uchinchi kuch qancha boʻlishi kerak?', s: ['Ikkisining teng taʼsir etuvchisi: R = √(3² + 4²)', 'R = √25 = 5 N', 'uchinchi kuch = 5 N'], e: 'Uchinchi kuch 5 N li teng taʼsir etuvchini yoʻqotishi kerak: janubi-gʻarbga yoʻnalgan 5 N.', h: 'Ikki maʼlum kuch toʻgʻri burchak ostida.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For that ring (3 N east, 4 N north), which way does the third force point?', o: ['South-west', 'North-east', 'South-east', 'North-west'], e: 'It must point opposite to the resultant of the other two. Their resultant points north-east, so the equilibrant points south-west.', h: 'Opposite to north-east is…' },
    uz: { p: 'Oʻsha halqa uchun (sharqqa 3 N, shimolga 4 N) uchinchi kuch qayerga yoʻnalgan?', o: ['Janubi-gʻarbga', 'Shimoli-sharqqa', 'Janubi-sharqqa', 'Shimoli-gʻarbga'], e: 'U qolgan ikkisining teng taʼsir etuvchisiga teskari yoʻnalishi kerak. Ularning teng taʼsir etuvchisi shimoli-sharqqa, demak muvozanatlovchi kuch janubi-gʻarbga yoʻnalgan.', h: 'Shimoli-sharqning teskarisi…' },
  },
  {
    t: 'num', a: 13, u: 'N', d: 2,
    en: { p: 'A knot is pulled by 5 N west and 12 N south and is in equilibrium. What is the size of the third pull?', s: ['R = √(5² + 12²)', 'R = √169', 'third pull = 13 N'], e: 'A 5-12-13 right triangle: the third pull of 13 N closes the triangle, pointing north-east.', h: 'Pythagoras on the two perpendicular pulls.' },
    uz: { p: 'Tugun gʻarbga 5 N va janubga 12 N bilan tortilmoqda va muvozanatda. Uchinchi tortish kattaligi qancha?', s: ['R = √(5² + 12²)', 'R = √169', 'uchinchi tortish = 13 N'], e: '5-12-13 toʻgʻri burchakli uchburchak: 13 N uchinchi tortish uchburchakni yopadi va shimoli-sharqqa yoʻnalgan.', h: 'Ikki perpendikulyar tortishga Pifagor teoremasini qoʻllang.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding an unknown third force with a scale drawing in order.', items: ['Choose a scale, such as 1 cm for 1 N', 'Draw the first known force to scale in its direction', 'From its tip, draw the second known force', 'Join the tip of the second back to the start of the first', 'Measure that closing side and its angle'], e: 'The closing side is the third force: its length gives the size and the arrow, pointing back to the start, gives the direction.', h: 'You need a scale before you can draw anything to scale.' },
    uz: { p: 'Masshtabli chizma yordamida nomaʼlum uchinchi kuchni topish bosqichlarini tartiblang.', items: ['Masshtab tanlash, masalan 1 N uchun 1 sm', 'Birinchi maʼlum kuchni masshtabda oʻz yoʻnalishida chizish', 'Uning uchidan ikkinchi maʼlum kuchni chizish', 'Ikkinchisining uchini birinchisining boshiga tutashtirish', 'Oʻsha yopuvchi tomonni va uning burchagini oʻlchash'], e: 'Yopuvchi tomon — uchinchi kuch: uning uzunligi kattalikni, boshlangʻich nuqtaga qaytuvchi strelka esa yoʻnalishni beradi.', h: 'Masshtabda chizish uchun avval masshtab kerak.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a triangle of forces, what does the length of each side represent?', o: ['The size of that force', 'The time the force acts', 'The distance the object moves', 'The mass of the object'], e: 'Each side is a force vector drawn to scale: its length gives the force’s size and its direction gives the force’s direction.', h: 'The triangle is made of force arrows.' },
    uz: { p: 'Kuchlar uchburchagida har bir tomon uzunligi nimani bildiradi?', o: ['Oʻsha kuchning kattaligini', 'Kuch taʼsir etgan vaqtni', 'Jism bosib oʻtgan masofani', 'Jismning massasini'], e: 'Har bir tomon masshtabda chizilgan kuch vektori: uning uzunligi kuch kattaligini, yoʻnalishi esa kuch yoʻnalishini beradi.', h: 'Uchburchak kuch strelkalaridan iborat.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Three forces of 2 N, 3 N and 10 N can keep an object in equilibrium.', e: 'False. In a triangle, no side can be longer than the other two added together. 2 + 3 = 5 N, far less than 10 N, so the triangle cannot close.', h: 'Can you make a triangle with sticks 2, 3 and 10 cm long?' },
    uz: { p: '2 N, 3 N va 10 N li uchta kuch jismni muvozanatda saqlay oladi.', e: 'Notoʻgʻri. Uchburchakda hech bir tomon qolgan ikkisi yigʻindisidan uzun boʻla olmaydi. 2 + 3 = 5 N, bu 10 N dan ancha kam, shuning uchun uchburchak yopilmaydi.', h: '2, 3 va 10 sm uzunlikdagi tayoqchalardan uchburchak yasash mumkinmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which set of three forces could be in equilibrium?', o: ['4 N, 5 N and 8 N', '1 N, 2 N and 5 N', '3 N, 3 N and 7 N', '2 N, 4 N and 10 N'], e: 'Only 4, 5 and 8 obey the triangle rule: 4 + 5 = 9 is more than 8. In each other set, the largest force is bigger than the other two together.', h: 'The largest force must not exceed the sum of the other two.' },
    uz: { p: 'Qaysi uchta kuch toʻplami muvozanatda boʻlishi mumkin?', o: ['4 N, 5 N va 8 N', '1 N, 2 N va 5 N', '3 N, 3 N va 7 N', '2 N, 4 N va 10 N'], e: 'Faqat 4, 5 va 8 uchburchak qoidasiga boʻysunadi: 4 + 5 = 9, bu 8 dan katta. Qolgan har bir toʻplamda eng katta kuch qolgan ikkisi yigʻindisidan katta.', h: 'Eng katta kuch qolgan ikkisi yigʻindisidan oshmasligi kerak.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2,
    en: { p: 'A 40 N lamp hangs from a cord that is pulled sideways by a horizontal string with 30 N. The lamp is at rest. What is the tension in the cord?', s: ['The cord balances both the weight and the sideways pull', 'T = √(40² + 30²)', 'T = 50 N'], e: 'The weight (down) and the sideways pull are at right angles; the cord’s tension closes the triangle, a 30-40-50 right triangle.', h: 'The weight and the horizontal pull are perpendicular.' },
    uz: { p: '40 N li chiroq shnurda osilib turibdi, shnur esa gorizontal ip bilan yon tomonga 30 N kuch bilan tortilgan. Chiroq tinch. Shnurdagi taranglik qancha?', s: ['Shnur ham ogʻirlikni, ham yon tomonga tortishni muvozanatlaydi', 'T = √(40² + 30²)', 'T = 50 N'], e: 'Ogʻirlik (pastga) va yon tomonga tortish toʻgʻri burchak ostida; shnur tarangligi uchburchakni yopadi — 30-40-50 toʻgʻri burchakli uchburchak.', h: 'Ogʻirlik va gorizontal tortish perpendikulyar.' },
  },
  {
    t: 'num', a: 36.9, u: '°', d: 3, tol: 0.02,
    en: { p: 'For that lamp (40 N weight, 30 N sideways pull), what angle does the cord make with the vertical?', s: ['tan θ = sideways pull / weight', 'tan θ = 30 / 40 = 0.75', 'θ = 36.9°'], e: 'The cord lines up with the resultant of the weight and the sideways pull, tilted 36.9° from the vertical.', h: 'Use tan = opposite / adjacent, with the vertical as the adjacent side.' },
    uz: { p: 'Oʻsha chiroq uchun (40 N ogʻirlik, 30 N yon tomonga tortish) shnur vertikal bilan qanday burchak hosil qiladi?', s: ['tan θ = yon tortish / ogʻirlik', 'tan θ = 30 / 40 = 0.75', 'θ = 36.9°'], e: 'Shnur ogʻirlik va yon tortishning teng taʼsir etuvchisi boʻylab joylashadi — vertikaldan 36.9° ogʻgan.', h: 'tan = qarama-qarshi / yopishgan, vertikal — yopishgan tomon.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each pair of perpendicular forces with the size of the force that balances them.', pairs: [['6 N and 8 N', '10 N'], ['5 N and 12 N', '13 N'], ['9 N and 12 N', '15 N'], ['8 N and 15 N', '17 N']], e: 'Each equilibrant is √(a² + b²): the famous whole-number right triangles.', h: 'Use Pythagoras for each pair.' },
    uz: { p: 'Har bir perpendikulyar kuchlar juftligini ularni muvozanatlovchi kuch kattaligi bilan moslang.', pairs: [['6 N va 8 N', '10 N'], ['5 N va 12 N', '13 N'], ['9 N va 12 N', '15 N'], ['8 N va 15 N', '17 N']], e: 'Har bir muvozanatlovchi kuch √(a² + b²): mashhur butun sonli toʻgʻri burchakli uchburchaklar.', h: 'Har bir juftlik uchun Pifagor teoremasidan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Three forces act on an object in equilibrium, and two of them are equal and at 120° to each other. What can you say about the third force?', o: ['It is the same size as each of the other two', 'It is twice the size of each', 'It is half the size of each', 'It is zero'], e: 'Equal forces at 120° form an equilateral triangle of forces, so all three sides — all three forces — are equal.', h: 'What triangle has three 60° interior angles?' },
    uz: { p: 'Muvozanatdagi jismga uchta kuch taʼsir etadi, ulardan ikkitasi teng va bir-biriga nisbatan 120° burchak ostida. Uchinchi kuch haqida nima deyish mumkin?', o: ['U qolgan ikkisining har biri bilan bir xil kattalikda', 'U har biridan ikki baravar katta', 'U har birining yarmiga teng', 'U nolga teng'], e: '120° ostidagi teng kuchlar teng tomonli kuchlar uchburchagini hosil qiladi, shuning uchun uchala tomon — uchala kuch — teng.', h: 'Qaysi uchburchakning uchta ichki burchagi 60° dan?' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the third force on a ring pulled by 6 N east and 8 N north. Which line is wrong?', lines: ['The ring is in equilibrium, so the three forces form a closed triangle', 'The two known forces are at right angles', 'So the third force is 6 + 8 = 14 N', 'It points south-west, opposite to the resultant of the other two'], e: 'Perpendicular forces combine by Pythagoras: √(6² + 8²) = 10 N, not 14 N. Simple adding only works for forces along the same line.', h: 'When can forces be added like ordinary numbers?' },
    uz: { p: 'Oʻquvchi sharqqa 6 N va shimolga 8 N bilan tortilgan halqaga taʼsir etuvchi uchinchi kuchni topadi. Qaysi qator notoʻgʻri?', lines: ['Halqa muvozanatda, demak uchta kuch yopiq uchburchak hosil qiladi', 'Ikki maʼlum kuch toʻgʻri burchak ostida', 'Demak uchinchi kuch 6 + 8 = 14 N', 'U janubi-gʻarbga, qolgan ikkisining teng taʼsir etuvchisiga teskari yoʻnalgan'], e: 'Perpendikulyar kuchlar Pifagor boʻyicha qoʻshiladi: √(6² + 8²) = 10 N, 14 N emas. Oddiy qoʻshish faqat bir chiziq boʻylab yoʻnalgan kuchlar uchun ishlaydi.', h: 'Kuchlarni qachon oddiy sonlardek qoʻshish mumkin?' },
  },
  {
    t: 'fill', a: 25, u: 'N', d: 2,
    en: { p: 'Complete the sentence.', sen: 'Pulls of 7 N and 24 N at right angles are balanced by a single force of ___ N.', e: '√(7² + 24²) = √625 = 25 N: another whole-number right triangle.', h: 'Pythagoras.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Toʻgʻri burchak ostidagi 7 N va 24 N tortishlarni ___ N li bitta kuch muvozanatlaydi.', e: '√(7² + 24²) = √625 = 25 N: yana bir butun sonli toʻgʻri burchakli uchburchak.', h: 'Pifagor teoremasi.' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'If three non-parallel forces keep an object in equilibrium, their lines of action all pass through one point.', e: 'True. If they did not meet at one point, the forces would have a turning effect about it and the object would start to rotate.', h: 'Think about whether the object would turn.' },
    uz: { p: 'Agar uchta parallel boʻlmagan kuch jismni muvozanatda saqlasa, ularning taʼsir chiziqlari bitta nuqtadan oʻtadi.', e: 'Toʻgʻri. Agar ular bitta nuqtada kesishmasa, kuchlar shu nuqtaga nisbatan aylantiruvchi taʼsir koʻrsatardi va jism aylana boshlardi.', h: 'Jism aylanadimi-yoʻqmi, oʻylab koʻring.' },
  },
  {
    t: 'num', a: 7.07, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 10 N weight hangs from a knot held by two strings at right angles to each other, each at 45° to the vertical. What is the tension in each string?', s: ['The two tensions are equal and form the short sides of a right triangle with the 10 N weight as its long side', 'T² + T² = 10²', 'T = 10 / √2 = 7.07 N'], e: 'The triangle of forces is a right-angled isosceles triangle with hypotenuse 10 N, so each tension is 7.07 N.', h: 'The weight is the hypotenuse of the triangle.' },
    uz: { p: '10 N li yuk bir-biriga toʻgʻri burchak ostida, har biri vertikalga 45° burchak ostida joylashgan ikki ip ushlab turgan tugundan osilib turibdi. Har bir ipdagi taranglik qancha?', s: ['Ikki taranglik teng va 10 N ogʻirlik gipotenuza boʻlgan toʻgʻri burchakli uchburchakning katetlarini tashkil qiladi', 'T² + T² = 10²', 'T = 10 / √2 = 7.07 N'], e: 'Kuchlar uchburchagi gipotenuzasi 10 N boʻlgan teng yonli toʻgʻri burchakli uchburchak, shuning uchun har bir taranglik 7.07 N.', h: 'Ogʻirlik — uchburchakning gipotenuzasi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the equilibrant of a set of forces?', o: ['The single force that would balance them all', 'The largest of the forces', 'The sum of their sizes', 'The force that acts first'], e: 'The equilibrant is equal in size and opposite in direction to the resultant, so adding it brings the total to zero.', h: 'It brings things into equilibrium.' },
    uz: { p: 'Kuchlar toʻplamining muvozanatlovchi kuchi nima?', o: ['Ularning hammasini muvozanatlaydigan bitta kuch', 'Kuchlarning eng kattasi', 'Ularning kattaliklari yigʻindisi', 'Birinchi taʼsir etadigan kuch'], e: 'Muvozanatlovchi kuch teng taʼsir etuvchiga kattaligi teng va yoʻnalishi teskari, shuning uchun uni qoʻshish yigʻindini nolga keltiradi.', h: 'U narsalarni muvozanatga keltiradi.' },
  },
  {
    t: 'num', a: 60, u: 'N', d: 3,
    en: { p: 'A 60 N picture hangs from a nail by a wire. The two halves of the wire are each at 60° to the vertical, so they are 120° apart. What is the tension in each half?', s: ['Three forces 120° apart make an equilateral triangle of forces', 'All three sides are equal, so each tension equals the weight', 'T = 60 N'], e: 'Check with components: each half lifts T cos 60° = 30 N, and two halves lift 60 N — exactly the weight.', h: 'Look at the angles between the three forces.' },
    uz: { p: '60 N li rasm mixga sim bilan osilgan. Simning ikki yarmi har biri vertikalga 60° ostida, demak ular orasidagi burchak 120°. Har bir yarmdagi taranglik qancha?', s: ['120° oraliqdagi uchta kuch teng tomonli kuchlar uchburchagini hosil qiladi', 'Uchala tomon teng, demak har bir taranglik ogʻirlikka teng', 'T = 60 N'], e: 'Tashkil etuvchilar bilan tekshiring: har bir yarim T cos 60° = 30 N koʻtaradi, ikki yarim esa 60 N — aynan ogʻirlikni koʻtaradi.', h: 'Uchta kuch orasidagi burchaklarga qarang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two tug boats pull a ship with equal forces. When does their combined pull on the ship get bigger?', o: ['When the angle between the two ropes gets smaller', 'When the angle between the two ropes gets larger', 'It is the same at every angle', 'Only when the ropes are at right angles'], e: 'The closer together the ropes, the more their pulls point the same way. At 0° they simply add; at 180° they cancel.', h: 'Compare pulling side by side with pulling in opposite directions.' },
    uz: { p: 'Ikki shatakchi kema teng kuchlar bilan kemani tortmoqda. Ularning kemaga umumiy tortishi qachon kattaroq boʻladi?', o: ['Ikki arqon orasidagi burchak kichiklashganda', 'Ikki arqon orasidagi burchak kattalashganda', 'Har qanday burchakda bir xil', 'Faqat arqonlar toʻgʻri burchak ostida boʻlganda'], e: 'Arqonlar bir-biriga qanchalik yaqin boʻlsa, tortishlar shunchalik bir tomonga yoʻnaladi. 0° da ular shunchaki qoʻshiladi; 180° da bir-birini yoʻqotadi.', h: 'Yonma-yon tortish bilan qarama-qarshi tomonlarga tortishni solishtiring.' },
  },
  {
    t: 'num', a: 3.9, u: 'N', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: on a force board, three newton-meters pull on a small ring that stays still. Two of them read 3.0 N and 2.5 N and are at right angles. What should the third newton-meter read?', s: ['R = √(3.0² + 2.5²)', 'R = √15.25', 'third reading ≈ 3.9 N'], e: 'If your third newton-meter reads close to 3.9 N, the triangle of forces closes and the ring is in equilibrium. Differences of a few tenths come from friction at the pulleys and reading errors.', h: 'The third force balances the resultant of the first two.' },
    uz: { p: 'Amaliy: kuchlar taxtasida uchta dinamometr harakatsiz turgan kichik halqani tortmoqda. Ulardan ikkitasi 3.0 N va 2.5 N koʻrsatmoqda va toʻgʻri burchak ostida. Uchinchi dinamometr nimani koʻrsatishi kerak?', s: ['R = √(3.0² + 2.5²)', 'R = √15.25', 'uchinchi koʻrsatkich ≈ 3.9 N'], e: 'Agar uchinchi dinamometringiz 3.9 N ga yaqin koʻrsatsa, kuchlar uchburchagi yopiladi va halqa muvozanatda. Bir necha oʻndan bir farqlar bloklardagi ishqalanish va oʻqish xatolaridan kelib chiqadi.', h: 'Uchinchi kuch birinchi ikkisining teng taʼsir etuvchisini muvozanatlaydi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you draw the three forces from your force board tip-to-tail to scale, and the triangle does not quite close — there is a 2 mm gap at 1 cm per N. What is the best conclusion?', o: ['The forces balance to within about 0.2 N, which is within reading error', 'The ring cannot have been at rest', 'Forces never form triangles in real experiments', 'The scale was wrong, so the method fails'], e: 'A 2 mm gap at 1 cm per newton is a 0.2 N mismatch — about the size of the reading uncertainty of school newton-meters and pulley friction. The result supports equilibrium.', h: 'Convert the gap back into newtons.' },
    uz: { p: 'Amaliy: kuchlar taxtasidagi uchta kuchni masshtabda uchini dumiga qoʻyib chizasiz va uchburchak toʻliq yopilmaydi — har nyutonga 1 sm masshtabda 2 mm boʻshliq qoladi. Eng toʻgʻri xulosa qaysi?', o: ['Kuchlar taxminan 0.2 N aniqlikda muvozanatlashadi, bu oʻqish xatosi chegarasida', 'Halqa tinch boʻlmagan boʻlishi kerak', 'Real tajribalarda kuchlar hech qachon uchburchak hosil qilmaydi', 'Masshtab notoʻgʻri edi, demak usul ishlamaydi'], e: 'Har nyutonga 1 sm masshtabda 2 mm boʻshliq 0.2 N nomuvofiqlikni bildiradi — bu maktab dinamometrlarining oʻqish noaniqligi va blok ishqalanishi darajasida. Natija muvozanatni tasdiqlaydi.', h: 'Boʻshliqni yana nyutonga aylantiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the triangle-of-forces method especially useful for three forces?', o: ['Three forces in equilibrium always make a triangle you can solve with geometry', 'It only works for forces of equal size', 'It avoids the need for directions', 'It shows the time each force acts'], e: 'With three forces the closed polygon is a triangle, so Pythagoras, trigonometry or a scale drawing gives the unknown force directly.', h: 'What can you do with a triangle that you cannot easily do with a polygon?' },
    uz: { p: 'Nima uchun kuchlar uchburchagi usuli ayniqsa uchta kuch uchun foydali?', o: ['Muvozanatdagi uchta kuch har doim geometriya bilan yechiladigan uchburchak hosil qiladi', 'U faqat teng kattalikdagi kuchlar uchun ishlaydi', 'U yoʻnalishlarga ehtiyojni yoʻqotadi', 'U har bir kuch taʼsir etgan vaqtni koʻrsatadi'], e: 'Uchta kuchda yopiq koʻpburchak uchburchak boʻladi, shuning uchun Pifagor, trigonometriya yoki masshtabli chizma nomaʼlum kuchni bevosita beradi.', h: 'Uchburchak bilan nima qila olasizki, koʻpburchak bilan oson qila olmaysiz?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Four forces in equilibrium also close up when drawn tip-to-tail, forming a closed four-sided shape.', e: 'True. Any number of forces in equilibrium add to zero, so their tip-to-tail drawing always closes — a polygon of forces.', h: 'The rule is about the sum being zero, not about the number three.' },
    uz: { p: 'Muvozanatdagi toʻrtta kuch ham uchini dumiga qoʻyib chizilganda yopiladi va yopiq toʻrtburchak hosil qiladi.', e: 'Toʻgʻri. Muvozanatdagi har qancha kuchning yigʻindisi nol, shuning uchun ularning uchini dumiga qoʻyib chizilgan rasmi doim yopiladi — kuchlar koʻpburchagi.', h: 'Qoida uchta soni haqida emas, yigʻindi nol boʻlishi haqida.' },
  },
  {
    t: 'num', a: 26, u: 'N', d: 2,
    en: { p: 'A boat is held still in a river by two ropes at right angles, pulling with 10 N and 24 N. How big is the force of the water on the boat?', s: ['The water’s push balances the two rope pulls', 'F = √(10² + 24²) = √676', 'F = 26 N'], e: 'Three forces in equilibrium: the water force is the equilibrant of the two pulls, 26 N, pointing opposite to their resultant.', h: 'The water force closes the triangle.' },
    uz: { p: 'Qayiq daryoda toʻgʻri burchak ostidagi ikki arqon bilan qimirlamay ushlab turilibdi, ular 10 N va 24 N bilan tortmoqda. Suvning qayiqqa taʼsir kuchi qancha?', s: ['Suvning itarishi ikki arqon tortishini muvozanatlaydi', 'F = √(10² + 24²) = √676', 'F = 26 N'], e: 'Muvozanatdagi uchta kuch: suv kuchi ikki tortishning muvozanatlovchisi, 26 N, ularning teng taʼsir etuvchisiga teskari yoʻnalgan.', h: 'Suv kuchi uchburchakni yopadi.' },
  },
]);

export const sTriangle: Lesson = {
  id: 's-triangle',
  title: 'The Triangle of Forces',
  tagline: 'Balanced forces drawn tip-to-tail close up',
  level: 2,
  hook: 'Three people pull on ropes tied to one ring, and the ring does not move. Draw their pulls nose to tail — what shape appears?',
  teaser: 'Next time: why a washing line can never be pulled perfectly straight.',
  concepts: [
    { heading: 'Adding to zero closes the shape', body: 'Forces add tip-to-tail. If an object is in **equilibrium** the forces add to **zero**, so the last arrow ends where the first one started. Three forces make a **closed triangle**; more forces make a closed polygon.' },
    { heading: 'The equilibrant', body: 'The **equilibrant** of some forces is the single force that balances them: the same size as their resultant, pointing the **opposite way**. In a three-force problem, the unknown third force is the equilibrant of the other two.' },
    { heading: 'Solving the triangle', body: 'If two forces are at right angles, the third is found with **Pythagoras**, **F₃ = √(F₁² + F₂²)**, and its direction with **tan θ**. For other angles, draw the triangle **to scale** and measure the closing side.' },
    { heading: 'Which forces can balance', body: 'No side of a triangle can be longer than the other two put together, so three forces can only balance if the **largest is no more than the sum of the other two**. And three non-parallel forces in equilibrium must act through **one point**, or they would turn the object.' },
  ],
  formulas: [
    {
      name: 'Third force for two perpendicular forces',
      expr: 'F₃ = √(F₁² + F₂²)',
      vars: [
        { sym: 'F₃', meaning: 'size of the balancing (third) force', unit: 'N' },
        { sym: 'F₁', meaning: 'first known force', unit: 'N' },
        { sym: 'F₂', meaning: 'second known force, at right angles to F₁', unit: 'N' },
      ],
      note: 'F₃ points opposite to the resultant of F₁ and F₂. For other angles, use a scale drawing.',
    },
  ],
  visual: { kind: 'vector-add', caption: 'Add two forces tip-to-tail: the equilibrant is the arrow that leads straight back to the start, closing the triangle.' },
  worked: {
    title: 'A lamp pulled aside',
    steps: ['A 40 N lamp hangs from a cord; a horizontal string pulls it aside with 30 N', 'Forces: weight 40 N down, string 30 N sideways, cord tension T along the cord', 'The triangle is right-angled: T = √(40² + 30²) = 50 N', 'Angle of the cord from the vertical: tan θ = 30 / 40, so θ = 36.9°'],
  },
  objectives: ['Explain why forces in equilibrium form a closed triangle or polygon', 'Find the equilibrant of two perpendicular forces with Pythagoras and trigonometry', 'Decide whether three given forces could be in equilibrium'],
  realWorld: 'Surveyors and riggers use the triangle of forces to check the loads on guy ropes holding up masts, tents and stage lighting.',
  questions: triangleQs.questions,
  review: ['Forces in equilibrium drawn tip-to-tail form a closed shape.', 'The equilibrant is equal and opposite to the resultant.', 'For perpendicular forces: F₃ = √(F₁² + F₂²).', 'Three forces can balance only if the largest is no more than the sum of the others.'],
};

export const sTriangleUz: LessonPack = {
  c: [
    ['Nol yigʻindi shaklni yopadi', 'Kuchlar uchini dumiga qoʻyib qoʻshiladi. Agar jism **muvozanat**da boʻlsa, kuchlar yigʻindisi **nol**, shuning uchun oxirgi strelka birinchisi boshlangan joyda tugaydi. Uchta kuch **yopiq uchburchak** hosil qiladi; koʻproq kuch yopiq koʻpburchak hosil qiladi.'],
    ['Muvozanatlovchi kuch', 'Bir nechta kuchning **muvozanatlovchi kuchi** — ularni muvozanatlaydigan bitta kuch: ularning teng taʼsir etuvchisi bilan bir xil kattalikda, **teskari yoʻnalishda**. Uch kuchli masalada nomaʼlum uchinchi kuch — qolgan ikkisining muvozanatlovchisi.'],
    ['Uchburchakni yechish', 'Agar ikki kuch toʻgʻri burchak ostida boʻlsa, uchinchisi **Pifagor** bilan topiladi, **F₃ = √(F₁² + F₂²)**, yoʻnalishi esa **tan θ** bilan. Boshqa burchaklar uchun uchburchakni **masshtabda** chizing va yopuvchi tomonni oʻlchang.'],
    ['Qaysi kuchlar muvozanatlasha oladi', 'Uchburchakning hech bir tomoni qolgan ikkisi yigʻindisidan uzun boʻla olmaydi, shuning uchun uchta kuch faqat **eng kattasi qolgan ikkisi yigʻindisidan oshmasa** muvozanatlasha oladi. Muvozanatdagi uchta parallel boʻlmagan kuch esa **bitta nuqta** orqali taʼsir etishi kerak, aks holda ular jismni aylantirib yuboradi.'],
  ],
  f: [{ n: 'Ikki perpendikulyar kuch uchun uchinchi kuch', v: ['muvozanatlovchi (uchinchi) kuch kattaligi', 'birinchi maʼlum kuch', 'F₁ ga toʻgʻri burchak ostidagi ikkinchi maʼlum kuch'], note: 'F₃ F₁ va F₂ ning teng taʼsir etuvchisiga teskari yoʻnalgan. Boshqa burchaklar uchun masshtabli chizmadan foydalaning.' }],
  cap: 'Ikki kuchni uchini dumiga qoʻyib qoʻshing: muvozanatlovchi kuch — toʻgʻri boshlangʻich nuqtaga qaytuvchi va uchburchakni yopuvchi strelka.',
  w: { t: 'Yon tomonga tortilgan chiroq', s: ['40 N li chiroq shnurda osilgan; gorizontal ip uni 30 N bilan yon tomonga tortadi', 'Kuchlar: pastga 40 N ogʻirlik, yon tomonga 30 N ip, shnur boʻylab T taranglik', 'Uchburchak toʻgʻri burchakli: T = √(40² + 30²) = 50 N', 'Shnurning vertikaldan ogʻish burchagi: tan θ = 30 / 40, demak θ = 36.9°'] },
  obj: ['Nima uchun muvozanatdagi kuchlar yopiq uchburchak yoki koʻpburchak hosil qilishini tushuntirish', 'Ikki perpendikulyar kuchning muvozanatlovchisini Pifagor va trigonometriya bilan topish', 'Berilgan uchta kuch muvozanatda boʻla olishini aniqlash'],
  rw: 'Geodezistlar va montajchilar machta, chodir va sahna chiroqlarini ushlab turgan tortqi arqonlarga tushadigan yuklarni tekshirish uchun kuchlar uchburchagidan foydalanadi.',
  r: ['Muvozanatdagi kuchlar uchini dumiga qoʻyib chizilganda yopiq shakl hosil qiladi.', 'Muvozanatlovchi kuch teng taʼsir etuvchiga teng va qarama-qarshi.', 'Perpendikulyar kuchlar uchun: F₃ = √(F₁² + F₂²).', 'Uchta kuch faqat eng kattasi qolganlari yigʻindisidan oshmasa muvozanatlasha oladi.'],
  hk: 'Uch kishi bitta halqaga bogʻlangan arqonlarni tortmoqda, halqa esa qimirlamaydi. Ularning tortishlarini uchini dumiga qoʻyib chizing — qanday shakl paydo boʻladi?',
  tz: 'Keyingi safar: nima uchun kir yoyiladigan ipni hech qachon butunlay toʻgʻri tortib boʻlmaydi.',
  q: triangleQs.uz,
};

// ─────────────────────────────── A Load on Two Strings ───────────────────────────────

const twoQs = bank('s-two-strings', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A load hangs from the middle of a string fixed at both ends. What holds the load up?', o: ['The vertical parts of the tensions in the two halves of the string', 'The horizontal parts of the tensions', 'The weight of the string', 'The walls pushing upwards'], e: 'Each half pulls along its own length, partly up and partly sideways. The sideways parts cancel; the upward parts add up to the weight.', h: 'Resolve each tension into up and sideways parts.' },
    uz: { p: 'Yuk ikki uchi mahkamlangan ipning oʻrtasidan osilib turibdi. Yukni nima ushlab turadi?', o: ['Ipning ikki yarmidagi tarangliklarning vertikal qismlari', 'Tarangliklarning gorizontal qismlari', 'Ipning ogʻirligi', 'Yuqoriga itarayotgan devorlar'], e: 'Har bir yarim oʻz uzunligi boʻylab — qisman yuqoriga, qisman yon tomonga tortadi. Yon qismlar bir-birini yoʻqotadi; yuqoriga qismlar yigʻindisi ogʻirlikka teng.', h: 'Har bir taranglikni yuqoriga va yon qismlarga ajrating.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 1,
    en: { p: 'A 100 N load hangs from two vertical ropes that share it equally. What is the tension in each rope?', s: ['2T = 100', 'T = 100 / 2', 'T = 50 N'], e: 'Vertical ropes point straight up, so all of each tension holds up the load: each carries half.', h: 'Both ropes pull straight up.' },
    uz: { p: '100 N li yuk uni teng boʻlishadigan ikkita vertikal arqonda osilib turibdi. Har bir arqondagi taranglik qancha?', s: ['2T = 100', 'T = 100 / 2', 'T = 50 N'], e: 'Vertikal arqonlar toʻgʻri yuqoriga yoʻnalgan, shuning uchun har bir taranglik butunlay yukni ushlab turadi: har biri yarmini koʻtaradi.', h: 'Ikkala arqon toʻgʻri yuqoriga tortadi.' },
  },
  {
    t: 'num', a: 57.7, u: 'N', d: 2, tol: 0.02,
    en: { p: 'The same 100 N load now hangs from two ropes, each at 30° to the vertical. What is the tension in each rope?', s: ['2T cos θ = W', 'T = 100 / (2 × cos 30°) = 100 / 1.732', 'T = 57.7 N'], e: 'Tilting the ropes means only part of each tension (T cos 30°) holds up the load, so each tension has to be bigger than 50 N.', h: 'Only the vertical component, T cos θ, holds up the load.' },
    uz: { p: 'Oʻsha 100 N li yuk endi har biri vertikalga 30° burchak ostidagi ikkita arqonda osilib turibdi. Har bir arqondagi taranglik qancha?', s: ['2T cos θ = W', 'T = 100 / (2 × cos 30°) = 100 / 1.732', 'T = 57.7 N'], e: 'Arqonlarni ogʻdirish har bir taranglikning faqat bir qismi (T cos 30°) yukni ushlab turishini bildiradi, shuning uchun har bir taranglik 50 N dan katta boʻlishi kerak.', h: 'Faqat vertikal tashkil etuvchi T cos θ yukni ushlab turadi.' },
  },
  {
    t: 'num', a: 100, u: 'N', d: 2,
    en: { p: 'The 100 N load hangs from two ropes, each at 60° to the vertical. What is the tension in each rope?', s: ['2T cos 60° = 100', '2T × 0.5 = 100', 'T = 100 N'], e: 'At 60° from the vertical, each rope’s tension equals the whole weight — twice what vertical ropes would need.', h: 'cos 60° = 0.5.' },
    uz: { p: '100 N li yuk har biri vertikalga 60° burchak ostidagi ikkita arqonda osilib turibdi. Har bir arqondagi taranglik qancha?', s: ['2T cos 60° = 100', '2T × 0.5 = 100', 'T = 100 N'], e: 'Vertikaldan 60° ogʻganda har bir arqon tarangligi butun ogʻirlikka teng — vertikal arqonlarga kerak boʻladiganidan ikki baravar koʻp.', h: 'cos 60° = 0.5.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The flatter a washing line holding a load, the greater the tension in it.', e: 'True. As the line flattens, the angle from the vertical approaches 90° and cos θ approaches zero, so T = W / (2 cos θ) grows without limit.', h: 'What happens to cos θ as θ approaches 90°?' },
    uz: { p: 'Yuk osilgan kir yoyiladigan ip qanchalik tekis boʻlsa, undagi taranglik shunchalik katta.', e: 'Toʻgʻri. Ip tekislashgan sari vertikaldan ogʻish burchagi 90° ga yaqinlashadi va cos θ nolga intiladi, shuning uchun T = W / (2 cos θ) cheksiz ortadi.', h: 'θ 90° ga yaqinlashganda cos θ ga nima boʻladi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can a washing line with a shirt on it never be pulled perfectly straight?', o: ['A straight line has no vertical tension to hold the weight, so it would need infinite tension', 'The line is too heavy', 'Straight lines cannot carry tension', 'The shirt pushes the line up'], e: 'If the line were exactly horizontal, the tensions would have no upward part at all, so no finite tension could support the shirt. There must always be a sag.', h: 'Which part of the tension holds up the shirt?' },
    uz: { p: 'Nima uchun ustida koʻylak osilgan kir yoyiladigan ipni hech qachon butunlay toʻgʻri tortib boʻlmaydi?', o: ['Toʻgʻri ipda ogʻirlikni ushlab turadigan vertikal taranglik yoʻq, shuning uchun cheksiz taranglik kerak boʻlardi', 'Ip juda ogʻir', 'Toʻgʻri iplar taranglikni koʻtara olmaydi', 'Koʻylak ipni yuqoriga itaradi'], e: 'Agar ip aniq gorizontal boʻlsa, tarangliklarning yuqoriga qismi umuman boʻlmasdi, shuning uchun hech qanday chekli taranglik koʻylakni ushlab tura olmasdi. Har doim salqilik boʻlishi kerak.', h: 'Tarangliklarning qaysi qismi koʻylakni ushlab turadi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For a load hanging symmetrically from two strings, what is true about the horizontal parts of the two tensions?', o: ['They are equal and opposite, so they cancel', 'They add up to the weight', 'They are both zero', 'They point upwards'], e: 'Equilibrium sideways means the left pull equals the right pull: T sin θ on each side, in opposite directions.', h: 'The load does not move sideways.' },
    uz: { p: 'Ikki ipda simmetrik osilgan yuk uchun ikki taranglikning gorizontal qismlari haqida nima toʻgʻri?', o: ['Ular teng va qarama-qarshi, shuning uchun bir-birini yoʻqotadi', 'Ularning yigʻindisi ogʻirlikka teng', 'Ikkalasi ham nolga teng', 'Ular yuqoriga yoʻnalgan'], e: 'Yon tomonga muvozanat chapga tortish oʻngga tortishga tengligini bildiradi: har tomonda T sin θ, qarama-qarshi yoʻnalishlarda.', h: 'Yuk yon tomonga harakatlanmaydi.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2,
    en: { p: 'Each rope holding the 100 N load at 30° to the vertical has a tension of 57.7 N. How much of the load does each rope support vertically?', s: ['vertical part = T cos θ', '= 57.7 × cos 30° = 57.7 × 0.866', '= 50 N'], e: 'Each rope supports 50 N vertically (half the load) and pulls about 28.9 N sideways, which the other rope cancels.', h: 'Resolve 57.7 N at 30° to the vertical.' },
    uz: { p: '100 N li yukni vertikalga 30° ostida ushlab turgan har bir arqonning tarangligi 57.7 N. Har bir arqon yukning qancha qismini vertikal ravishda ushlab turadi?', s: ['vertikal qism = T cos θ', '= 57.7 × cos 30° = 57.7 × 0.866', '= 50 N'], e: 'Har bir arqon vertikal ravishda 50 N ni (yukning yarmini) koʻtaradi va yon tomonga taxminan 28.9 N tortadi, buni ikkinchi arqon yoʻqotadi.', h: '30° burchak ostidagi 57.7 N ni tashkil etuvchilarga ajrating.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 100 N load hangs from two equal ropes. Match each angle from the vertical with the tension in each rope.', pairs: [['0°', '50 N'], ['30°', '57.7 N'], ['60°', '100 N'], ['75°', '193 N']], e: 'T = 100 / (2 cos θ): the tension rises slowly at first, then very steeply as the ropes approach horizontal.', h: 'Use T = W / (2 cos θ).' },
    uz: { p: '100 N li yuk ikkita teng arqonda osilib turibdi. Vertikaldan har bir burchakni har bir arqondagi taranglik bilan moslang.', pairs: [['0°', '50 N'], ['30°', '57.7 N'], ['60°', '100 N'], ['75°', '193 N']], e: 'T = 100 / (2 cos θ): taranglik avval sekin, soʻng arqonlar gorizontalga yaqinlashgan sari juda keskin ortadi.', h: 'T = W / (2 cos θ) dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A climber’s rope sags only slightly when stretched between two anchors and loaded in the middle. What is the danger?', o: ['The tension in the rope and the forces on the anchors can be many times the climber’s weight', 'The rope will not hold any load at all', 'The anchors will be pulled upwards', 'There is no danger: the forces are smaller when the rope is tight'], e: 'With very little sag, cos θ is tiny and T = W / (2 cos θ) is huge. Climbers are taught to avoid tight “traverse” lines for this reason.', h: 'A small sag means an angle close to 90° from the vertical.' },
    uz: { p: 'Alpinist arqoni ikki langar orasida tortilib, oʻrtasiga yuk tushganda juda oz salqiydi. Xavf nimada?', o: ['Arqondagi taranglik va langarlarga tushadigan kuchlar alpinist ogʻirligidan bir necha baravar katta boʻlishi mumkin', 'Arqon umuman yuk koʻtara olmaydi', 'Langarlar yuqoriga tortiladi', 'Xavf yoʻq: arqon tarang boʻlganda kuchlar kichikroq'], e: 'Salqilik juda kam boʻlsa, cos θ juda kichik va T = W / (2 cos θ) ulkan boʻladi. Shu sababli alpinistlarga tarang “oʻtish” arqonlaridan qochish oʻrgatiladi.', h: 'Kichik salqilik — vertikaldan 90° ga yaqin burchak degani.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the tension in two symmetric strings in order.', items: ['Draw the free-body diagram of the knot or load', 'Measure each string’s angle θ from the vertical', 'Resolve each tension: vertical part T cos θ', 'Write 2T cos θ = W', 'Solve for T'], e: 'The vertical parts of the two equal tensions together hold up the weight; the horizontal parts cancel.', h: 'Start with a diagram, end with the answer.' },
    uz: { p: 'Ikki simmetrik ipdagi taranglikni topish bosqichlarini tartiblang.', items: ['Tugun yoki yukning erkin jism diagrammasini chizish', 'Har bir ipning vertikaldan θ burchagini oʻlchash', 'Har bir taranglikni ajratish: vertikal qism T cos θ', '2T cos θ = W deb yozish', 'T ni topish'], e: 'Ikki teng taranglikning vertikal qismlari birgalikda ogʻirlikni ushlab turadi; gorizontal qismlar bir-birini yoʻqotadi.', h: 'Diagrammadan boshlang, javob bilan tugating.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the tension in two ropes, each at 40° to the vertical, holding a 200 N sign. Which line is wrong?', lines: ['The horizontal parts of the tensions cancel', 'Vertically: 2T cos 40° = 200', 'So T = 200 / 2 = 100 N', 'cos 40° = 0.766, so each rope needs more than half the weight'], e: 'Line 3 ignores the angle. Correctly, T = 200 / (2 × 0.766) ≈ 131 N: tilted ropes need more tension than vertical ones.', h: 'Where did the cos 40° go?' },
    uz: { p: 'Oʻquvchi 200 N li lavhani ushlab turgan, har biri vertikalga 40° ostidagi ikki arqondagi taranglikni topadi. Qaysi qator notoʻgʻri?', lines: ['Tarangliklarning gorizontal qismlari bir-birini yoʻqotadi', 'Vertikal boʻyicha: 2T cos 40° = 200', 'Demak T = 200 / 2 = 100 N', 'cos 40° = 0.766, demak har bir arqonga ogʻirlik yarmidan koʻproq kerak'], e: '3-qator burchakni eʼtiborga olmaydi. Toʻgʻrisi T = 200 / (2 × 0.766) ≈ 131 N: ogʻgan arqonlarga vertikallaridan koʻproq taranglik kerak.', h: 'cos 40° qayerga ketdi?' },
  },
  {
    t: 'num', a: 131, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A 200 N sign hangs from two ropes, each at 40° to the vertical. What is the tension in each rope? (cos 40° = 0.766)', s: ['2T cos 40° = 200', 'T = 200 / (2 × 0.766) = 200 / 1.532', 'T ≈ 131 N'], e: 'Each rope carries about 131 N, well over half the weight, because only 76.6% of each tension acts upwards.', h: 'T = W / (2 cos θ).' },
    uz: { p: '200 N li lavha har biri vertikalga 40° ostidagi ikki arqonda osilgan. Har bir arqondagi taranglik qancha? (cos 40° = 0.766)', s: ['2T cos 40° = 200', 'T = 200 / (2 × 0.766) = 200 / 1.532', 'T ≈ 131 N'], e: 'Har bir arqon taxminan 131 N ni koʻtaradi, bu ogʻirlik yarmidan ancha koʻp, chunki har bir taranglikning faqat 76.6% i yuqoriga yoʻnalgan.', h: 'T = W / (2 cos θ).' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The tension in each of two strings holding a load can never be larger than the weight of the load.', e: 'False. When the strings are more than 60° from the vertical, each tension is bigger than the whole weight — and it keeps growing as they flatten.', h: 'Try θ = 75°: what is 1 / (2 cos 75°)?' },
    uz: { p: 'Yukni ushlab turgan ikki ipning har biridagi taranglik hech qachon yuk ogʻirligidan katta boʻla olmaydi.', e: 'Notoʻgʻri. Iplar vertikaldan 60° dan koʻproq ogʻganda har bir taranglik butun ogʻirlikdan katta boʻladi — va ular tekislashgan sari ortib boradi.', h: 'θ = 75° ni sinab koʻring: 1 / (2 cos 75°) nechaga teng?' },
  },
  {
    t: 'fill', a: 60, u: '°', d: 2,
    en: { p: 'Complete the sentence.', sen: 'Each of two symmetric strings carries a tension equal to the whole weight when it is at ___° to the vertical.', e: 'T = W when 2 cos θ = 1, so cos θ = 0.5 and θ = 60°.', h: 'Set T = W in T = W / (2 cos θ).' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ikki simmetrik ipning har biri vertikalga ___° ostida boʻlganda butun ogʻirlikka teng taranglik koʻtaradi.', e: '2 cos θ = 1 boʻlganda T = W, demak cos θ = 0.5 va θ = 60°.', h: 'T = W / (2 cos θ) da T = W deb oling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A picture hangs from one nail by a wire. To reduce the tension in the wire, what should you do?', o: ['Use a longer wire so it hangs at a steeper angle', 'Use a shorter wire so it is tighter', 'Move the nail higher without changing the wire', 'Hang the picture upside down'], e: 'A longer wire makes each half closer to vertical, so cos θ is larger and the tension T = W / (2 cos θ) is smaller.', h: 'Which way of hanging makes the wire halves more vertical?' },
    uz: { p: 'Rasm bitta mixga sim bilan osilgan. Simdagi taranglikni kamaytirish uchun nima qilish kerak?', o: ['Uzunroq simdan foydalanish, shunda u tikroq burchak ostida osiladi', 'Qisqaroq simdan foydalanish, shunda u taranroq boʻladi', 'Simni oʻzgartirmay mixni yuqoriroqqa koʻchirish', 'Rasmni teskari osish'], e: 'Uzunroq sim har bir yarimni vertikalga yaqinroq qiladi, shuning uchun cos θ kattaroq va taranglik T = W / (2 cos θ) kichikroq.', h: 'Qaysi usul sim yarimlarini vertikalroq qiladi?' },
  },
  {
    t: 'num', a: 98, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 10 kg traffic light hangs from the middle of a cable. Each half of the cable is at 60° to the vertical. What is the tension in the cable? (g = 9.8 N/kg)', s: ['W = 10 × 9.8 = 98 N', '2T cos 60° = 98, so 2T × 0.5 = 98', 'T = 98 N'], e: 'At 60° from the vertical each half carries a tension equal to the full weight, 98 N.', h: 'Find the weight first, then use cos 60° = 0.5.' },
    uz: { p: '10 kg li svetofor trosning oʻrtasida osilib turibdi. Trosning har bir yarmi vertikalga 60° ostida. Trosdagi taranglik qancha? (g = 9.8 N/kg)', s: ['W = 10 × 9.8 = 98 N', '2T cos 60° = 98, demak 2T × 0.5 = 98', 'T = 98 N'], e: 'Vertikaldan 60° ogʻganda har bir yarim toʻliq ogʻirlikka teng taranglik koʻtaradi, 98 N.', h: 'Avval ogʻirlikni toping, soʻng cos 60° = 0.5 dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A load hangs from two strings of different lengths, so one is at 30° and the other at 60° to the vertical. Which string has the larger tension?', o: ['The one at 30° (closer to vertical)', 'The one at 60° (closer to horizontal)', 'Both are equal', 'It depends only on the load'], e: 'The horizontal parts must cancel: T₁ sin 30° = T₂ sin 60°. Since sin 60° is bigger, T₁ must be bigger. The steeper string does more of the lifting.', h: 'Balance the horizontal parts.' },
    uz: { p: 'Yuk uzunligi har xil ikki ipda osilgan, biri vertikalga 30°, ikkinchisi 60° ostida. Qaysi ipdagi taranglik katta?', o: ['30° dagisi (vertikalga yaqinroq)', '60° dagisi (gorizontalga yaqinroq)', 'Ikkalasi teng', 'Faqat yukka bogʻliq'], e: 'Gorizontal qismlar bir-birini yoʻqotishi kerak: T₁ sin 30° = T₂ sin 60°. sin 60° kattaroq boʻlgani uchun T₁ katta boʻlishi kerak. Tikroq ip koʻproq koʻtaradi.', h: 'Gorizontal qismlarni muvozanatlang.' },
  },
  {
    t: 'num', a: 86.6, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A 100 N load hangs from two strings at right angles to each other: one at 30° to the vertical, the other at 60°. What is the tension in the string at 30°?', s: ['The strings are perpendicular, so the triangle of forces is right-angled with the weight as its long side', 'T₁ = W cos 30° = 100 × 0.866', 'T₁ = 86.6 N'], e: 'The other string carries W cos 60° = 50 N. Check: 86.6² + 50² = 100², and the steeper string carries more, as expected.', h: 'In a right-angled triangle of forces, each tension is the weight times the cosine of its angle from the vertical.' },
    uz: { p: '100 N li yuk bir-biriga toʻgʻri burchak ostidagi ikki ipda osilgan: biri vertikalga 30°, ikkinchisi 60° ostida. 30° dagi ipdagi taranglik qancha?', s: ['Iplar perpendikulyar, demak kuchlar uchburchagi toʻgʻri burchakli, ogʻirlik — gipotenuza', 'T₁ = W cos 30° = 100 × 0.866', 'T₁ = 86.6 N'], e: 'Ikkinchi ip W cos 60° = 50 N ni koʻtaradi. Tekshiruv: 86.6² + 50² = 100², va kutilganidek tikroq ip koʻproq koʻtaradi.', h: 'Toʻgʻri burchakli kuchlar uchburchagida har bir taranglik ogʻirlikni uning vertikaldan burchagi kosinusiga koʻpaytirilganiga teng.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Gymnasts on the rings find it very hard to hold their arms straight out sideways (the “iron cross”). Why?', o: ['Their arms are nearly horizontal, so the forces needed are many times their weight', 'Their arms are too short', 'The rings push them down', 'Gravity is stronger at the sides'], e: 'Like a flat washing line, nearly horizontal arms give almost no upward component, so the muscle forces must be huge to support the body.', h: 'Think of the washing line.' },
    uz: { p: 'Halqalardagi gimnastlarga qoʻllarini yon tomonlarga toʻgʻri choʻzib ushlab turish (“temir xoch”) juda qiyin. Nima uchun?', o: ['Qoʻllari deyarli gorizontal, shuning uchun kerakli kuchlar ogʻirligidan bir necha baravar katta', 'Qoʻllari juda kalta', 'Halqalar ularni pastga itaradi', 'Yon tomonlarda gravitatsiya kuchliroq'], e: 'Tekis kir yoyiladigan ip kabi, deyarli gorizontal qoʻllar yuqoriga deyarli hech qanday tashkil etuvchi bermaydi, shuning uchun tanani ushlab turish uchun mushak kuchlari ulkan boʻlishi kerak.', h: 'Kir yoyiladigan ipni eslang.' },
  },
  {
    t: 'num', a: 5.66, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a 1.0 kg mass hangs from a string whose two halves run to two newton-meters, each at 30° to the vertical. What should each newton-meter read? (g = 9.8 N/kg)', s: ['W = 9.8 N', 'T = W / (2 cos 30°) = 9.8 / 1.732', 'T ≈ 5.66 N'], e: 'Each newton-meter should read about 5.7 N, more than half the 9.8 N weight. Readings within ±0.2 N confirm the rule.', h: 'Find the weight, then use T = W / (2 cos θ).' },
    uz: { p: 'Amaliy: 1.0 kg li yuk ipda osilgan, ipning ikki yarmi har biri vertikalga 30° ostida boʻlgan ikki dinamometrga boradi. Har bir dinamometr nimani koʻrsatishi kerak? (g = 9.8 N/kg)', s: ['W = 9.8 N', 'T = W / (2 cos 30°) = 9.8 / 1.732', 'T ≈ 5.66 N'], e: 'Har bir dinamometr taxminan 5.7 N koʻrsatishi kerak, bu 9.8 N ogʻirlikning yarmidan koʻp. ±0.2 N ichidagi koʻrsatkichlar qoidani tasdiqlaydi.', h: 'Ogʻirlikni toping, soʻng T = W / (2 cos θ) dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you pull the two newton-meters further apart so the string halves go from 30° to 70° from the vertical, holding the same 1.0 kg mass. What happens to the readings?', o: ['They rise to about 14 N each', 'They fall to about 3 N each', 'They stay at about 5.7 N', 'They drop to zero'], e: 'T = 9.8 / (2 cos 70°) = 9.8 / 0.684 ≈ 14 N. Each newton-meter now reads more than the weight of the mass it is holding up.', h: 'cos 70° ≈ 0.34.' },
    uz: { p: 'Amaliy: ikki dinamometrni bir-biridan uzoqlashtirasiz, shunda ip yarimlari vertikaldan 30° dan 70° ga oʻtadi, yuk esa oʻsha 1.0 kg. Koʻrsatkichlarga nima boʻladi?', o: ['Har biri taxminan 14 N gacha ortadi', 'Har biri taxminan 3 N gacha kamayadi', 'Taxminan 5.7 N da qoladi', 'Nolga tushadi'], e: 'T = 9.8 / (2 cos 70°) = 9.8 / 0.684 ≈ 14 N. Har bir dinamometr endi oʻzi ushlab turgan yuk ogʻirligidan koʻproq koʻrsatadi.', h: 'cos 70° ≈ 0.34.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For a load hung from two symmetric strings, both strings carry the same tension.', e: 'True. With equal angles, the horizontal parts can only cancel if the two tensions are equal.', h: 'Mirror symmetry.' },
    uz: { p: 'Ikki simmetrik ipda osilgan yuk uchun ikkala ip bir xil taranglik koʻtaradi.', e: 'Toʻgʻri. Burchaklar teng boʻlganda gorizontal qismlar faqat ikki taranglik teng boʻlsagina bir-birini yoʻqotadi.', h: 'Koʻzgu simmetriyasi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A hammock is hung with its ropes almost horizontal. What is the likely result when someone lies in it?', o: ['Very large forces on the ropes and the hooks, which may fail', 'The hammock will be extra safe', 'The person will feel lighter', 'Nothing different from steep ropes'], e: 'Hammock makers recommend ropes at about 30° to the horizontal: flatter ropes multiply the forces on the anchors.', h: 'Nearly horizontal ropes, like a tight washing line.' },
    uz: { p: 'Gamak arqonlari deyarli gorizontal holda osilgan. Unga kimdir yotganda nima boʻlishi ehtimoli bor?', o: ['Arqonlar va ilgaklarga juda katta kuchlar tushadi, ular uzilishi mumkin', 'Gamak juda xavfsiz boʻladi', 'Odam oʻzini yengilroq his qiladi', 'Tik arqonlardan hech qanday farq yoʻq'], e: 'Gamak ishlab chiqaruvchilar arqonlarni gorizontalga taxminan 30° ostida osishni tavsiya qiladi: tekisroq arqonlar langarlarga tushadigan kuchlarni koʻpaytiradi.', h: 'Deyarli gorizontal arqonlar — tarang kir yoyiladigan ip kabi.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Hanging a load from two strings instead of one always halves the tension in each string.', e: 'False. Each tension is exactly half the weight only if both strings are vertical. Once they lean outwards, each must pull harder than half the weight.', h: 'What if the strings lean far apart?' },
    uz: { p: 'Yukni bitta ip oʻrniga ikki ipga osish har doim har bir ipdagi taranglikni ikki baravar kamaytiradi.', e: 'Notoʻgʻri. Har bir taranglik faqat ikkala ip vertikal boʻlgandagina aniq ogʻirlikning yarmiga teng. Ular tashqariga ogʻishi bilan har biri ogʻirlik yarmidan kuchliroq tortishi kerak.', h: 'Iplar bir-biridan uzoq ogʻsa-chi?' },
  },
]);

export const sTwoStrings: Lesson = {
  id: 's-two-strings',
  title: 'A Load on Two Strings',
  tagline: 'Why flatter cables pull harder',
  level: 2,
  hook: 'Hang a shirt on a washing line and pull the line tight. However hard you pull, it still sags. Why can it never be perfectly straight?',
  teaser: 'Next time: what keeps a box from sliding down a slope.',
  concepts: [
    { heading: 'Two tensions, one weight', body: 'A load hung from two strings is pulled by **two tensions** along the strings. Resolve each into a **vertical** part (T cos θ, with θ measured from the vertical) and a **horizontal** part (T sin θ).' },
    { heading: 'Vertical and horizontal balance', body: 'In equilibrium the horizontal parts **cancel** and the vertical parts **add up to the weight**. For a symmetric hang, both tensions are equal and **2T cos θ = W**, so **T = W / (2 cos θ)**.' },
    { heading: 'Flatter means tighter', body: 'As the strings flatten, θ grows towards 90° and cos θ shrinks towards zero, so the tension **rises steeply**. At 60° from the vertical each tension equals the whole weight; at 75° it is nearly twice the weight. A perfectly straight line would need **infinite** tension.' },
    { heading: 'Uneven strings', body: 'If the strings are at different angles, the horizontal parts still cancel: **T₁ sin θ₁ = T₂ sin θ₂**. The **steeper** string carries the **larger** tension and does more of the lifting.' },
  ],
  formulas: [
    {
      name: 'Tension in two symmetric strings',
      expr: 'T = W / (2 cos θ)',
      vars: [
        { sym: 'T', meaning: 'tension in each string', unit: 'N' },
        { sym: 'W', meaning: 'weight of the load', unit: 'N' },
        { sym: 'θ', meaning: 'angle of each string from the vertical', unit: '°' },
      ],
      note: 'From 2T cos θ = W. Valid when both strings make the same angle with the vertical.',
    },
  ],
  visual: { kind: 'vector-add', caption: 'Add the two tensions tip-to-tail: in equilibrium their resultant points straight up and equals the weight.' },
  worked: {
    title: 'A sign on two ropes',
    steps: ['A 200 N sign hangs from two ropes, each at 40° to the vertical', 'Vertical balance: 2T cos 40° = 200', 'T = 200 / (2 × 0.766) ≈ 131 N in each rope', 'Horizontal parts: 131 × sin 40° ≈ 84 N each way, which cancel'],
  },
  objectives: ['Resolve the tensions in two strings into vertical and horizontal parts', 'Use 2T cos θ = W to find the tension in symmetric strings', 'Explain why the tension rises steeply as the strings flatten'],
  realWorld: 'Power lines, zip wires and suspension cables are hung with a deliberate sag: pulling them straighter would multiply the forces on the pylons and anchors.',
  questions: twoQs.questions,
  review: ['Each tension has a vertical part T cos θ and a horizontal part T sin θ.', 'Symmetric strings: 2T cos θ = W, so T = W / (2 cos θ).', 'At 60° from the vertical, each tension equals the whole weight.', 'The flatter the strings, the larger the tension: a straight line is impossible.'],
};

export const sTwoStringsUz: LessonPack = {
  c: [
    ['Ikki taranglik, bitta ogʻirlik', 'Ikki ipda osilgan yukni iplar boʻylab **ikki taranglik** tortadi. Har birini **vertikal** qism (T cos θ, θ vertikaldan oʻlchanadi) va **gorizontal** qism (T sin θ) ga ajrating.'],
    ['Vertikal va gorizontal muvozanat', 'Muvozanatda gorizontal qismlar **bir-birini yoʻqotadi**, vertikal qismlar esa **yigʻindisi ogʻirlikka teng** boʻladi. Simmetrik osishda ikkala taranglik teng va **2T cos θ = W**, demak **T = W / (2 cos θ)**.'],
    ['Tekisroq — demak taranroq', 'Iplar tekislashgan sari θ 90° ga qarab ortadi va cos θ nolga qarab kamayadi, shuning uchun taranglik **keskin ortadi**. Vertikaldan 60° da har bir taranglik butun ogʻirlikka teng; 75° da u ogʻirlikning deyarli ikki baravari. Butunlay toʻgʻri ipga **cheksiz** taranglik kerak boʻlardi.'],
    ['Teng boʻlmagan iplar', 'Agar iplar turli burchak ostida boʻlsa ham, gorizontal qismlar bir-birini yoʻqotadi: **T₁ sin θ₁ = T₂ sin θ₂**. **Tikroq** ip **kattaroq** taranglik koʻtaradi va koʻtarishning koʻp qismini bajaradi.'],
  ],
  f: [{ n: 'Ikki simmetrik ipdagi taranglik', v: ['har bir ipdagi taranglik', 'yukning ogʻirligi', 'har bir ipning vertikaldan burchagi'], note: '2T cos θ = W dan. Ikkala ip vertikal bilan bir xil burchak hosil qilganda toʻgʻri.' }],
  cap: 'Ikki taranglikni uchini dumiga qoʻyib qoʻshing: muvozanatda ularning teng taʼsir etuvchisi toʻgʻri yuqoriga yoʻnalgan va ogʻirlikka teng.',
  w: { t: 'Ikki arqondagi lavha', s: ['200 N li lavha har biri vertikalga 40° ostidagi ikki arqonda osilgan', 'Vertikal muvozanat: 2T cos 40° = 200', 'Har bir arqonda T = 200 / (2 × 0.766) ≈ 131 N', 'Gorizontal qismlar: har tomonga 131 × sin 40° ≈ 84 N, ular bir-birini yoʻqotadi'] },
  obj: ['Ikki ipdagi tarangliklarni vertikal va gorizontal qismlarga ajratish', 'Simmetrik iplardagi taranglikni topish uchun 2T cos θ = W dan foydalanish', 'Nima uchun iplar tekislashgan sari taranglik keskin ortishini tushuntirish'],
  rw: 'Elektr uzatish liniyalari, zip-layn va osma troslar ataylab salqi qilib osiladi: ularni toʻgʻriroq tortish ustunlar va langarlarga tushadigan kuchlarni koʻpaytirib yuborardi.',
  r: ['Har bir taranglikning vertikal qismi T cos θ va gorizontal qismi T sin θ.', 'Simmetrik iplar: 2T cos θ = W, demak T = W / (2 cos θ).', 'Vertikaldan 60° da har bir taranglik butun ogʻirlikka teng.', 'Iplar qanchalik tekis boʻlsa, taranglik shunchalik katta: toʻgʻri chiziq boʻlishi mumkin emas.'],
  hk: 'Kir yoyiladigan ipga koʻylak osing va ipni tarang torting. Qanchalik kuchli tortmang, u baribir salqiydi. Nima uchun u hech qachon butunlay toʻgʻri boʻla olmaydi?',
  tz: 'Keyingi safar: qutini qiyalikdan sirpanib tushishdan nima saqlaydi.',
  q: twoQs.uz,
};

export const NEW_STATICS_1 = [
  { unitId: 'statics-u1', lesson: sFbdStatic, uz: sFbdStaticUz, title: 'Tinch holatdagi erkin jism diagrammalari', tagline: 'Bitta jism, unga taʼsir etuvchi har bir kuch va nol teng taʼsir etuvchi', prediction: { en: 'A book lies still on a table. Does the book’s push on the table belong on the book’s force diagram?', uz: 'Kitob stolda qimirlamay yotibdi. Kitobning stolga bosimi kitobning kuchlar diagrammasiga kiradimi?' } },
  { unitId: 'statics-u1', lesson: sTriangle, uz: sTriangleUz, title: 'Kuchlar uchburchagi', tagline: 'Uchini dumiga qoʻyib chizilgan muvozanatdagi kuchlar yopiladi', prediction: { en: 'Pulls of 3 N and 4 N at right angles act on a ring. How big must a third pull be to stop the ring moving?', uz: 'Halqaga toʻgʻri burchak ostida 3 N va 4 N tortishlar taʼsir etadi. Halqani toʻxtatib turish uchun uchinchi tortish qancha boʻlishi kerak?' } },
  { unitId: 'statics-u1', lesson: sTwoStrings, uz: sTwoStringsUz, title: 'Ikki ipdagi yuk', tagline: 'Nima uchun tekisroq troslar kuchliroq tortadi', prediction: { en: 'You hang a heavy bag from the middle of a rope and pull the rope tighter and tighter. Does the tension get bigger or smaller?', uz: 'Arqonning oʻrtasiga ogʻir sumka osib, arqonni tobora tarangroq tortasiz. Taranglik ortadimi yoki kamayadimi?' } },
];
