import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 7: tipping or sliding and designing for stability (unit “Levers, Couples and Stability”); beams on two supports (unit “Beams and Combined Problems”). */

// ─────────────────────────────── Toppling Angle and Stable Design ───────────────────────────────

const designQs = bank('s-stable-design', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'When does an object standing on a flat surface topple over?', o: ['When the vertical line through its centre of mass falls outside its base', 'As soon as it is tilted at all', 'When its weight increases', 'When it is pushed gently'], e: 'While the weight line passes through the base, the weight’s moment pulls the object back. Once the line leaves the base, the moment tips it over.', h: 'Look at the weight line and the base.' },
    uz: { p: 'Tekis sirtda turgan jism qachon agʻdariladi?', o: ['Massa markazidan oʻtgan vertikal chiziq asosdan tashqariga chiqqanda', 'Biroz ogʻdirilishi bilanoq', 'Ogʻirligi ortganda', 'Sekin itarilganda'], e: 'Ogʻirlik chizigʻi asos orqali oʻtar ekan, ogʻirlik momenti jismni orqaga tortadi. Chiziq asosdan chiqishi bilan moment uni agʻdaradi.', h: 'Ogʻirlik chizigʻi va asosga qarang.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A wider base and a lower centre of mass both make an object harder to topple.', e: 'True. Both mean the object must be tilted further before its weight line leaves the base.', h: 'Think of a racing car.' },
    uz: { p: 'Kengroq asos ham, pastroq massa markazi ham jismni agʻdarishni qiyinlashtiradi.', e: 'Toʻgʻri. Ikkalasi ham jism ogʻirlik chizigʻi asosdan chiqishidan oldin uni koʻproq ogʻdirish kerakligini bildiradi.', h: 'Poyga mashinasini oʻylang.' },
  },
  {
    t: 'num', a: 45, u: '°', d: 2,
    en: { p: 'A uniform cube is tilted on one edge. Its centre of mass is half its width in from the edge and half its height up. At what angle of tilt does it topple?', s: ['tan θ = (half width) / (height of centre of mass)', 'For a cube these are equal: tan θ = 1', 'θ = 45°'], e: 'At 45° the centre of mass is directly above the edge; any further and it topples.', h: 'tan θ = (b/2) / h.' },
    uz: { p: 'Bir jinsli kub bir qirrasiga ogʻdirilgan. Uning massa markazi qirradan ichkariga enining yarmicha va balandligining yarmicha yuqorida. U qanday ogʻish burchagida agʻdariladi?', s: ['tan θ = (enining yarmi) / (massa markazi balandligi)', 'Kub uchun ular teng: tan θ = 1', 'θ = 45°'], e: '45° da massa markazi aynan qirra ustida; bundan ortiq — va u agʻdariladi.', h: 'tan θ = (b/2) / h.' },
  },
  {
    t: 'num', a: 26.6, u: '°', d: 2, tol: 0.02,
    en: { p: 'A uniform box is 20 cm wide and 40 cm tall, with its centre of mass at its centre. What is its toppling angle?', s: ['tan θ = (b/2) / h = 10 / 20', 'tan θ = 0.5', 'θ = 26.6°'], e: 'A box twice as tall as it is wide topples at only 26.6° — much less than a cube.', h: 'Half the width over the height of the centre of mass.' },
    uz: { p: 'Bir jinsli quti eni 20 sm va balandligi 40 sm, massa markazi uning markazida. Uning agʻdarilish burchagi qancha?', s: ['tan θ = (b/2) / h = 10 / 20', 'tan θ = 0.5', 'θ = 26.6°'], e: 'Enidan ikki baravar baland quti atigi 26.6° da agʻdariladi — kubdan ancha kam.', h: 'Enining yarmi / massa markazi balandligi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which design change makes a desk lamp less likely to tip over?', o: ['A heavy, wide base', 'A taller stem', 'A heavier lampshade at the top', 'A narrower base'], e: 'A heavy wide base both lowers the centre of mass and widens the support — the two key ingredients of stability.', h: 'Lower and wider.' },
    uz: { p: 'Qaysi oʻzgarish stol chirogʻining agʻdarilish ehtimolini kamaytiradi?', o: ['Ogʻir, keng asos', 'Balandroq poya', 'Tepadagi ogʻirroq abajur', 'Torroq asos'], e: 'Ogʻir keng asos ham massa markazini pasaytiradi, ham tayanchni kengaytiradi — turgʻunlikning ikki asosiy omili.', h: 'Pastroq va kengroq.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each design feature with how it improves stability.', pairs: [['Heavy base on a lamp', 'lowers the centre of mass'], ['Wide wheelbase on a bus', 'widens the base'], ['Outriggers on a crane', 'widens the base (again)'], ['Ballast low in a boat', 'lowers the centre of mass (again)']], e: 'Every stable design does one or both: lowers the centre of mass, widens the base.', h: 'Two ways to make things harder to topple.' },
    uz: { p: 'Har bir loyiha xususiyatini u turgʻunlikni qanday yaxshilashi bilan moslang.', pairs: [['Chiroqdagi ogʻir asos', 'massa markazini pasaytiradi'], ['Avtobusning keng gʻildirak bazasi', 'asosni kengaytiradi'], ['Krandagi autrigerlar', 'asosni kengaytiradi (yana)'], ['Qayiq pastidagi ballast', 'massa markazini pasaytiradi (yana)']], e: 'Har bir turgʻun loyiha birini yoki ikkalasini bajaradi: massa markazini pasaytiradi, asosni kengaytiradi.', h: 'Agʻdarishni qiyinlashtirishning ikki usuli.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Double-decker buses are tested by tilting them on a platform. Why does a full upper deck make the bus easier to tip?', o: ['Passengers upstairs raise the overall centre of mass', 'They make the bus lighter', 'They widen the wheelbase', 'They lower the centre of mass'], e: 'Mass added high up raises the centre of mass, so a smaller tilt moves the weight line outside the wheels. Buses are tested with weights on the upper deck.', h: 'Where is the added mass?' },
    uz: { p: 'Ikki qavatli avtobuslar platformada ogʻdirib sinaladi. Nima uchun toʻla yuqori qavat avtobusni agʻdarishni osonlashtiradi?', o: ['Yuqoridagi yoʻlovchilar umumiy massa markazini koʻtaradi', 'Ular avtobusni yengillashtiradi', 'Ular gʻildirak bazasini kengaytiradi', 'Ular massa markazini pasaytiradi'], e: 'Balandda qoʻshilgan massa massa markazini koʻtaradi, shuning uchun kichikroq ogʻish ogʻirlik chizigʻini gʻildiraklardan tashqariga chiqaradi. Avtobuslar yuqori qavatiga yuk qoʻyib sinaladi.', h: 'Qoʻshilgan massa qayerda?' },
  },
  {
    t: 'num', a: 1.25, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A vehicle 2.5 m wide must not topple until it is tilted 45°. What is the highest its centre of mass can be (in the middle of its width)?', s: ['tan 45° = (b/2) / h = 1', 'h = b/2 = 2.5 / 2', 'h = 1.25 m'], e: 'To tilt 45° safely, the centre of mass can be no higher than half the track width.', h: 'Rearrange tan θ = (b/2) / h.' },
    uz: { p: 'Eni 2.5 m boʻlgan transport vositasi 45° ga ogʻdirilguncha agʻdarilmasligi kerak. Uning massa markazi (enining oʻrtasida) eng koʻpi bilan qanchalik balandda boʻlishi mumkin?', s: ['tan 45° = (b/2) / h = 1', 'h = b/2 = 2.5 / 2', 'h = 1.25 m'], e: '45° ga xavfsiz ogʻish uchun massa markazi gʻildiraklar oraligʻining yarmidan baland boʻlmasligi kerak.', h: 'tan θ = (b/2) / h ni qayta ifodalang.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Making an object heavier, with no change in shape or mass distribution, makes it harder to topple by tilting.', e: 'False. The toppling angle depends only on the base and the height of the centre of mass, tan θ = (b/2)/h. Uniformly heavier objects topple at the same angle (though they need a larger push to tilt).', h: 'Does mass appear in tan θ = (b/2) / h?' },
    uz: { p: 'Shakli yoki massa taqsimotini oʻzgartirmasdan jismni ogʻirroq qilish uni ogʻdirib agʻdarishni qiyinlashtiradi.', e: 'Notoʻgʻri. Agʻdarilish burchagi faqat asos va massa markazi balandligiga bogʻliq, tan θ = (b/2)/h. Bir tekis ogʻirroq jismlar bir xil burchakda agʻdariladi (garchi ularni ogʻdirish uchun kattaroq itarish kerak boʻlsa ham).', h: 'tan θ = (b/2) / h da massa bormi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do wine glasses with long stems and small bases knock over so easily?', o: ['The centre of mass is high above a small base, so a small tilt takes the weight line outside', 'Glass is slippery', 'They are too light to be stable', 'Their base is too wide'], e: 'High centre of mass + narrow base = a small toppling angle. Filling the glass raises the centre of mass further.', h: 'Height of centre of mass versus base width.' },
    uz: { p: 'Nima uchun uzun oyoqli va kichik asosli vino qadahlari oson agʻdariladi?', o: ['Massa markazi kichik asos ustida baland, shuning uchun kichik ogʻish ogʻirlik chizigʻini tashqariga chiqaradi', 'Shisha sirpanchiq', 'Ular turgʻun boʻlish uchun juda yengil', 'Ularning asosi juda keng'], e: 'Baland massa markazi + tor asos = kichik agʻdarilish burchagi. Qadahni toʻldirish massa markazini yanada koʻtaradi.', h: 'Massa markazi balandligi va asos enini solishtiring.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the toppling angle of a block in order.', items: ['Find the height h of the centre of mass above the base', 'Find the horizontal distance b/2 from the centre of mass to the tipping edge', 'Write tan θ = (b/2) / h', 'Find θ with inverse tangent'], e: 'At the toppling angle, the centre of mass is directly above the tipping edge.', h: 'Measure, divide, take tan⁻¹.' },
    uz: { p: 'Brusokning agʻdarilish burchagini topish bosqichlarini tartiblang.', items: ['Massa markazining asosdan h balandligini topish', 'Massa markazidan agʻdarilish qirrasigacha b/2 gorizontal masofani topish', 'tan θ = (b/2) / h deb yozish', 'θ ni teskari tangens bilan topish'], e: 'Agʻdarilish burchagida massa markazi aynan agʻdarilish qirrasi ustida.', h: 'Oʻlchang, boʻling, tan⁻¹ oling.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the toppling angle of a 30 cm wide, 60 cm tall uniform cabinet. Which line is wrong?', lines: ['The centre of mass is 30 cm above the floor', 'It is 15 cm in from each edge', 'tan θ = 30 / 15 = 2, so θ = 63.4°', 'The cabinet is tall and narrow, so the angle should be small'], e: 'The ratio is upside down: tan θ = (b/2) / h = 15 / 30 = 0.5, so θ = 26.6°. Line 4’s sense check catches the error.', h: 'Which distance goes on top?' },
    uz: { p: 'Oʻquvchi eni 30 sm, balandligi 60 sm boʻlgan bir jinsli shkafning agʻdarilish burchagini topadi. Qaysi qator notoʻgʻri?', lines: ['Massa markazi poldan 30 sm balandda', 'U har bir qirradan 15 sm ichkarida', 'tan θ = 30 / 15 = 2, demak θ = 63.4°', 'Shkaf baland va tor, shuning uchun burchak kichik boʻlishi kerak'], e: 'Nisbat teskari: tan θ = (b/2) / h = 15 / 30 = 0.5, demak θ = 26.6°. 4-qatordagi mantiqiy tekshiruv xatoni ushlaydi.', h: 'Qaysi masofa suratda turadi?' },
  },
  {
    t: 'fill', a: 45, u: '°', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A uniform cube can be tilted on one edge up to ___° before it topples.', e: 'For a cube, half the width equals the height of the centre of mass, so tan θ = 1 and θ = 45°.', h: 'tan θ = 1.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir jinsli kubni agʻdarilishidan oldin bir qirrasida ___° gacha ogʻdirish mumkin.', e: 'Kub uchun enining yarmi massa markazi balandligiga teng, demak tan θ = 1 va θ = 45°.', h: 'tan θ = 1.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A filing cabinet is safe when all its drawers are shut, but tips forward when the top two drawers are pulled out full of papers. Why?', o: ['The centre of mass moves forward past the front edge of the base', 'The cabinet becomes lighter', 'The drawers push the floor', 'The base gets narrower'], e: 'Heavy drawers pulled out move mass forward, shifting the centre of mass beyond the front feet. Many cabinets have interlocks that allow only one drawer open at a time.', h: 'Which way does the centre of mass move?' },
    uz: { p: 'Hujjat shkafi barcha tortmalari yopiq boʻlganda xavfsiz, lekin yuqoridagi ikki tortma qogʻozlarga toʻla holda tortib chiqarilganda oldinga agʻdariladi. Nima uchun?', o: ['Massa markazi oldinga, asosning old qirrasidan oʻtib siljiydi', 'Shkaf yengillashadi', 'Tortmalar polni itaradi', 'Asos torayadi'], e: 'Tortib chiqarilgan ogʻir tortmalar massani oldinga suradi va massa markazini old oyoqlardan oʻtkazib yuboradi. Koʻp shkaflarda bir vaqtda faqat bitta tortmani ochishga imkon beruvchi qulf bor.', h: 'Massa markazi qaysi tomonga siljiydi?' },
  },
  {
    t: 'num', a: 18.4, u: '°', d: 3, tol: 0.02,
    en: { p: 'A cupboard 0.60 m wide has its centre of mass 0.90 m above the floor, in the middle. What is its toppling angle?', s: ['tan θ = 0.30 / 0.90', 'tan θ = 0.333', 'θ = 18.4°'], e: 'A tall cupboard with a high centre of mass tips at under 20° — which is why such furniture should be fixed to a wall.', h: 'Half the width over the height.' },
    uz: { p: 'Eni 0.60 m boʻlgan javonning massa markazi poldan 0.90 m balandda, oʻrtasida. Uning agʻdarilish burchagi qancha?', s: ['tan θ = 0.30 / 0.90', 'tan θ = 0.333', 'θ = 18.4°'], e: 'Massa markazi baland boʻlgan baland javon 20° dan kamroqda agʻdariladi — shuning uchun bunday mebel devorga mahkamlanishi kerak.', h: 'Enining yarmi / balandlik.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A person stands more stably with their feet apart than with their feet together.', e: 'True. Spreading the feet widens the base, so the body can lean further before its centre of mass leaves the base. Martial artists and surfers use wide stances.', h: 'Base width.' },
    uz: { p: 'Odam oyoqlarini kerib turganda, oyoqlarini jips qoʻyib turganidan koʻra turgʻunroq turadi.', e: 'Toʻgʻri. Oyoqlarni kerish asosni kengaytiradi, shuning uchun tana massa markazi asosdan chiqishidan oldin koʻproq ogʻishi mumkin. Jang sanʼati ustalari va serferlar keng turishdan foydalanadi.', h: 'Asos eni.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do elderly people often find a walking frame steadying?', o: ['It widens their base of support, so their centre of mass stays over it more easily', 'It makes them lighter', 'It lowers gravity', 'It raises their centre of mass'], e: 'The frame’s feet extend the area of support far beyond the feet alone.', h: 'What does the frame add to the base?' },
    uz: { p: 'Nima uchun keksa odamlar koʻpincha yurish ramkasini barqarorlik beruvchi deb biladi?', o: ['U tayanch asosini kengaytiradi, shuning uchun massa markazi uning ustida osonroq qoladi', 'U ularni yengillashtiradi', 'U gravitatsiyani kamaytiradi', 'U massa markazini koʻtaradi'], e: 'Ramka oyoqlari tayanch yuzasini faqat oyoqlarnikidan ancha kengaytiradi.', h: 'Ramka asosga nima qoʻshadi?' },
  },
  {
    t: 'num', a: 0.4, u: 'm', d: 2,
    en: { p: 'A vase must not topple until it is tilted 30°. Its centre of mass is 0.35 m above its base, on its axis. Roughly how wide must the base be? (tan 30° ≈ 0.577)', s: ['b/2 = h tan 30° = 0.35 × 0.577 ≈ 0.20 m', 'b = 2 × 0.20', 'b ≈ 0.4 m'], e: 'A base about 0.40 m wide gives a 30° toppling angle for that centre of mass height.', h: 'Rearrange tan θ = (b/2) / h.' },
    uz: { p: 'Guldon 30° ga ogʻdirilguncha agʻdarilmasligi kerak. Uning massa markazi asosidan 0.35 m balandda, oʻqida. Asos taxminan qancha keng boʻlishi kerak? (tan 30° ≈ 0.577)', s: ['b/2 = h tan 30° = 0.35 × 0.577 ≈ 0.20 m', 'b = 2 × 0.20', 'b ≈ 0.4 m'], e: 'Taxminan 0.40 m keng asos shu massa markazi balandligi uchun 30° agʻdarilish burchagini beradi.', h: 'tan θ = (b/2) / h ni qayta ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A lorry takes a sharp bend too fast and tips over. In the lorry’s frame, an outward sideways force acts at its centre of mass. Which change would most reduce the risk?', o: ['Loading heavy goods low and in the middle', 'Stacking the load higher', 'Using narrower axles', 'Driving faster'], e: 'A low centre of mass gives the sideways force a smaller moment about the outer wheels, while the weight’s restoring moment depends on half the track width.', h: 'Lower centre of mass, smaller tipping moment.' },
    uz: { p: 'Yuk mashinasi keskin burilishdan juda tez oʻtib, agʻdariladi. Mashina sanoq sistemasida uning massa markaziga tashqariga yon kuch taʼsir etadi. Qaysi oʻzgarish xavfni eng koʻp kamaytiradi?', o: ['Ogʻir yukni past va oʻrtaga joylashtirish', 'Yukni balandroq taxlash', 'Torroq oʻqlardan foydalanish', 'Tezroq haydash'], e: 'Past massa markazi yon kuchga tashqi gʻildiraklarga nisbatan kichikroq moment beradi, ogʻirlikning tiklovchi momenti esa gʻildiraklar oraligʻining yarmiga bogʻliq.', h: 'Pastroq massa markazi — kichikroq agʻdaruvchi moment.' },
  },
  {
    t: 'num', a: 40, u: '°', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: you tilt a block on a bench until it just topples, and measure 40°, 39°, 41°, 40° and 40°. Its calculated toppling angle is 40.4°. What is the mean measured angle?', s: ['mean = (40 + 39 + 41 + 40 + 40) / 5', '= 200 / 5', '= 40°'], e: 'The mean, 40° ± 1°, agrees with the calculated 40.4° within the spread of the readings — the model works.', h: 'Average the five readings.' },
    uz: { p: 'Amaliy: brusokni skameykada endi agʻdariladigan darajada ogʻdirasiz va 40°, 39°, 41°, 40° va 40° oʻlchaysiz. Uning hisoblangan agʻdarilish burchagi 40.4°. Oʻlchangan burchakning oʻrtacha qiymati qancha?', s: ['oʻrtacha = (40 + 39 + 41 + 40 + 40) / 5', '= 200 / 5', '= 40°'], e: 'Oʻrtacha qiymat, 40° ± 1°, koʻrsatkichlar tarqoqligi doirasida hisoblangan 40.4° ga mos keladi — model ishlaydi.', h: 'Besh koʻrsatkichni oʻrtachalang.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you tape a heavy washer to the top of your block and measure the toppling angle again. What do you expect?', o: ['A smaller toppling angle, because the centre of mass has risen', 'A larger toppling angle', 'The same angle, because the base has not changed', 'The block will not topple at all'], e: 'Mass added on top raises the centre of mass, so tan θ = (b/2)/h falls. Taping the washer to the bottom instead would increase the angle.', h: 'Where does the centre of mass move?' },
    uz: { p: 'Amaliy: brusokning tepasiga ogʻir shayba yopishtirib, agʻdarilish burchagini qayta oʻlchaysiz. Nima kutasiz?', o: ['Kichikroq agʻdarilish burchagi, chunki massa markazi koʻtarilgan', 'Kattaroq agʻdarilish burchagi', 'Bir xil burchak, chunki asos oʻzgarmagan', 'Brusok umuman agʻdarilmaydi'], e: 'Tepaga qoʻshilgan massa massa markazini koʻtaradi, shuning uchun tan θ = (b/2)/h kamayadi. Shaybani pastga yopishtirish esa burchakni oshirardi.', h: 'Massa markazi qayerga siljiydi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is designed to be very stable?', o: ['A traffic cone, with a wide heavy base', 'A unicycle', 'A pencil standing on its end', 'A tall, narrow vase'], e: 'Traffic cones have wide, heavy rubber bases so the wind and passing traffic do not knock them over.', h: 'Wide and bottom-heavy.' },
    uz: { p: 'Quyidagilardan qaysi biri juda turgʻun qilib loyihalangan?', o: ['Keng ogʻir asosli yoʻl konusi', 'Bir gʻildirakli velosiped', 'Uchida tik turgan qalam', 'Baland, tor guldon'], e: 'Yoʻl konuslarining keng, ogʻir rezina asoslari bor, shunda shamol va oʻtayotgan transport ularni agʻdarmaydi.', h: 'Keng va pasti ogʻir.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Once an object starts to tilt, it will always topple.', e: 'False. If released before the weight line passes the edge of the base, the weight’s moment brings it back. It topples only beyond the toppling angle.', h: 'Think of nudging a cube.' },
    uz: { p: 'Jism ogʻa boshlashi bilan u doim agʻdariladi.', e: 'Notoʻgʻri. Agar ogʻirlik chizigʻi asos qirrasidan oʻtishidan oldin qoʻyib yuborilsa, ogʻirlik momenti uni qaytaradi. U faqat agʻdarilish burchagidan oshganda agʻdariladi.', h: 'Kubni turtib koʻrishni oʻylang.' },
  },
  {
    t: 'num', a: 0.75, u: 'm', d: 3,
    en: { p: 'A loaded trolley 0.50 m wide is tilted by a ramp so that it is about to topple at 18.4° (tan 18.4° = 1/3). How high is its centre of mass?', s: ['tan θ = (b/2) / h, so h = (b/2) / tan θ', 'h = 0.25 / (1/3)', 'h = 0.75 m'], e: 'Knowing the toppling angle and base gives the height of the centre of mass — an experimental way to locate it.', h: 'Rearrange for h.' },
    uz: { p: 'Eni 0.50 m boʻlgan yuklangan aravacha pandus tufayli ogʻib, 18.4° da agʻdarilish arafasida (tan 18.4° = 1/3). Uning massa markazi qanchalik balandda?', s: ['tan θ = (b/2) / h, demak h = (b/2) / tan θ', 'h = 0.25 / (1/3)', 'h = 0.75 m'], e: 'Agʻdarilish burchagi va asosni bilish massa markazi balandligini beradi — uni topishning tajribaviy usuli.', h: 'h ni ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A stepladder is more stable when fully opened than when its legs are only half apart. Why?', o: ['Fully opened, its base is wider', 'Fully opened, it is heavier', 'Half open, its centre of mass is lower', 'It makes no difference'], e: 'Opening the legs widens the base, so the person on it can lean further before the combined centre of mass leaves the base.', h: 'What changes when the legs spread?' },
    uz: { p: 'Ikki tomonlama narvon toʻliq ochilganda, oyoqlari yarim ochilgandagidan koʻra turgʻunroq. Nima uchun?', o: ['Toʻliq ochilganda uning asosi kengroq', 'Toʻliq ochilganda u ogʻirroq', 'Yarim ochilganda uning massa markazi pastroq', 'Farqi yoʻq'], e: 'Oyoqlarni ochish asosni kengaytiradi, shuning uchun undagi odam umumiy massa markazi asosdan chiqishidan oldin koʻproq egilishi mumkin.', h: 'Oyoqlar kerilganda nima oʻzgaradi?' },
  },
]);

export const sStableDesign: Lesson = {
  id: 's-stable-design',
  title: 'Toppling and Stable Design',
  tagline: 'Low and wide stays upright',
  level: 2,
  hook: 'A full double-decker bus is tilted on a test platform to 28° — and it must not fall over. How do engineers know it will pass before they try?',
  teaser: 'Next time: on a slope, will a box slide first or tip first?',
  concepts: [
    { heading: 'The weight line', body: 'An object on a surface is stable while the **vertical line through its centre of mass** passes through its **base**. Then the weight’s moment about the tipping edge pulls it back. Once the line passes **outside** the base, the moment tips it over.' },
    { heading: 'The toppling angle', body: 'At the moment of toppling the centre of mass is **directly above the edge**. For a centre of mass at height h and a horizontal distance b/2 from the edge, the toppling angle is given by **tan θ = (b/2) / h**. A cube topples at 45°; a box twice as tall as it is wide at 26.6°.' },
    { heading: 'Two design rules', body: '**Lower the centre of mass** (heavy bases, ballast, low loads) and **widen the base** (wide wheelbases, outriggers, spread feet). Making an object uniformly heavier does not change its toppling angle.' },
    { heading: 'Changing loads', body: 'Adding mass high up or to one side moves the centre of mass and can make a safe object unsafe: passengers on a top deck, drawers pulled out of a filing cabinet, a load stacked high on a lorry.' },
  ],
  formulas: [
    {
      name: 'Toppling angle',
      expr: 'tan θ = (b/2) / h',
      vars: [
        { sym: 'θ', meaning: 'angle of tilt at which the object topples', unit: '°' },
        { sym: 'b/2', meaning: 'horizontal distance from the centre of mass to the tipping edge', unit: 'm' },
        { sym: 'h', meaning: 'height of the centre of mass above the base', unit: 'm' },
      ],
      note: 'For a uniform block, b is its width and h half its height. Mass does not appear.',
    },
  ],
  visual: { kind: 'center-of-mass', params: { mode: 'tilt' }, caption: 'Tilt the block. It tips over once the weight line leaves the base — sooner for a tall, narrow block.' },
  worked: {
    title: 'A tall cupboard',
    steps: ['Width 0.60 m; centre of mass 0.90 m above the floor, in the middle', 'b/2 = 0.30 m', 'tan θ = 0.30 / 0.90 = 0.333', 'θ = 18.4°: a small tilt or a pull on an open door could topple it'],
  },
  objectives: ['Explain toppling in terms of the weight line leaving the base', 'Calculate toppling angles with tan θ = (b/2) / h', 'Explain how a low centre of mass and a wide base improve stability'],
  realWorld: 'New bus designs must pass a tilt test: loaded with weights on the upper deck, they are tilted to 28° without toppling before they may carry passengers.',
  questions: designQs.questions,
  review: ['Stable while the weight line is inside the base.', 'Toppling angle: tan θ = (b/2) / h.', 'Lower centre of mass and wider base mean more stability.', 'Mass added high up or to one side reduces stability.'],
};

export const sStableDesignUz: LessonPack = {
  c: [
    ['Ogʻirlik chizigʻi', 'Sirtdagi jism **massa markazidan oʻtgan vertikal chiziq** uning **asosi** orqali oʻtar ekan, turgʻun boʻladi. Unda ogʻirlikning agʻdarilish qirrasiga nisbatan momenti uni orqaga tortadi. Chiziq asosdan **tashqariga** chiqishi bilan moment uni agʻdaradi.'],
    ['Agʻdarilish burchagi', 'Agʻdarilish paytida massa markazi **aynan qirra ustida**. h balandlikdagi va qirradan b/2 gorizontal masofadagi massa markazi uchun agʻdarilish burchagi **tan θ = (b/2) / h** bilan topiladi. Kub 45° da agʻdariladi; enidan ikki baravar baland quti — 26.6° da.'],
    ['Ikki loyiha qoidasi', '**Massa markazini pasaytiring** (ogʻir asoslar, ballast, past yuklar) va **asosni kengaytiring** (keng gʻildirak bazalari, autrigerlar, kerilgan oyoqlar). Jismni bir tekis ogʻirroq qilish uning agʻdarilish burchagini oʻzgartirmaydi.'],
    ['Oʻzgaruvchan yuklar', 'Balandga yoki bir tomonga massa qoʻshish massa markazini siljitadi va xavfsiz jismni xavfli qilib qoʻyishi mumkin: yuqori qavatdagi yoʻlovchilar, hujjat shkafidan tortib chiqarilgan tortmalar, yuk mashinasida baland taxlangan yuk.'],
  ],
  f: [{ n: 'Agʻdarilish burchagi', v: ['jism agʻdariladigan ogʻish burchagi', 'massa markazidan agʻdarilish qirrasigacha gorizontal masofa', 'massa markazining asosdan balandligi'], note: 'Bir jinsli brusok uchun b — uning eni, h — balandligining yarmi. Massa formulada yoʻq.' }],
  cap: 'Brusokni ogʻdiring. Ogʻirlik chizigʻi asosdan chiqishi bilan u agʻdariladi — baland, tor brusok tezroq.',
  w: { t: 'Baland javon', s: ['Eni 0.60 m; massa markazi poldan 0.90 m balandda, oʻrtasida', 'b/2 = 0.30 m', 'tan θ = 0.30 / 0.90 = 0.333', 'θ = 18.4°: kichik ogʻish yoki ochiq eshikdan tortish uni agʻdarishi mumkin'] },
  obj: ['Agʻdarilishni ogʻirlik chizigʻining asosdan chiqishi orqali tushuntirish', 'Agʻdarilish burchaklarini tan θ = (b/2) / h bilan hisoblash', 'Past massa markazi va keng asos turgʻunlikni qanday yaxshilashini tushuntirish'],
  rw: 'Yangi avtobus modellari ogʻdirish sinovidan oʻtishi kerak: yuqori qavatiga yuk qoʻyilgan holda ular yoʻlovchi tashishdan oldin agʻdarilmasdan 28° ga ogʻdiriladi.',
  r: ['Ogʻirlik chizigʻi asos ichida ekan — turgʻun.', 'Agʻdarilish burchagi: tan θ = (b/2) / h.', 'Pastroq massa markazi va kengroq asos — koʻproq turgʻunlik.', 'Balandga yoki bir tomonga qoʻshilgan massa turgʻunlikni kamaytiradi.'],
  hk: 'Toʻla ikki qavatli avtobus sinov platformasida 28° ga ogʻdiriladi — va u agʻdarilmasligi kerak. Muhandislar sinashdan oldin u oʻtishini qanday biladi?',
  tz: 'Keyingi safar: qiyalikda quti avval sirpanadimi yoki avval agʻdariladimi?',
  q: designQs.uz,
};

// ─────────────────────────────── Tipping or Sliding? ───────────────────────────────

const tipQs = bank('s-tip-or-slide', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A box sits on a board that is slowly tilted. What two things could happen as the angle increases?', o: ['It could slide down, or it could tip over', 'It could only slide', 'It could only tip', 'Nothing: boxes never move on slopes'], e: 'Sliding happens when the pull down the slope beats friction; tipping happens when the weight line leaves the base. Whichever angle is reached first wins.', h: 'Two different limits.' },
    uz: { p: 'Quti sekin ogʻdirilayotgan taxtada turibdi. Burchak ortgan sari qanday ikki narsa sodir boʻlishi mumkin?', o: ['U pastga sirpanishi yoki agʻdarilishi mumkin', 'U faqat sirpana oladi', 'U faqat agʻdarila oladi', 'Hech narsa: qutilar qiyalikda hech qachon qimirlamaydi'], e: 'Qiyalik boʻylab pastga tortish ishqalanishdan oshganda sirpanish, ogʻirlik chizigʻi asosdan chiqqanda agʻdarilish sodir boʻladi. Qaysi burchakka birinchi yetilsa, oʻsha yutadi.', h: 'Ikki xil chegara.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A block on a tilting board starts to slide when tan θ = μ.', e: 'True. On the point of sliding, W sin θ = μW cos θ, so tan θ = μ — independent of the block’s weight.', h: 'Pull down the slope = limiting friction.' },
    uz: { p: 'Ogʻdirilayotgan taxtadagi brusok tan θ = μ boʻlganda sirpana boshlaydi.', e: 'Toʻgʻri. Sirpanish arafasida W sin θ = μW cos θ, demak tan θ = μ — brusok ogʻirligiga bogʻliq emas.', h: 'Qiyalik boʻylab pastga tortish = chegaraviy ishqalanish.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A uniform block on a slope tips over when tan θ = w / h, where w is its length along the slope and h its height.', e: 'True. Its centre of mass is w/2 along and h/2 up from the lower edge; it is directly above that edge when tan θ = (w/2)/(h/2) = w/h.', h: 'The weight line reaches the lower edge.' },
    uz: { p: 'Qiyalikdagi bir jinsli brusok tan θ = w / h boʻlganda agʻdariladi, bu yerda w — uning qiyalik boʻylab uzunligi, h — balandligi.', e: 'Toʻgʻri. Uning massa markazi pastki qirradan qiyalik boʻylab w/2 va yuqoriga h/2 masofada; tan θ = (w/2)/(h/2) = w/h boʻlganda u aynan oʻsha qirra ustida boʻladi.', h: 'Ogʻirlik chizigʻi pastki qirraga yetadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A block with μ = 0.5 is 10 cm long (along the slope) and 10 cm tall. As the slope is tilted, which happens first?', o: ['It slides, at about 26.6°, before it would tip at 45°', 'It tips first', 'Both at the same moment', 'Neither'], e: 'Sliding: tan θ = 0.5, θ = 26.6°. Tipping: tan θ = 10/10 = 1, θ = 45°. The smaller angle is reached first: it slides.', h: 'Compare the two angles.' },
    uz: { p: 'μ = 0.5 boʻlgan brusokning qiyalik boʻylab uzunligi 10 sm, balandligi 10 sm. Qiyalik ogʻdirilganda qaysi biri birinchi sodir boʻladi?', o: ['U taxminan 26.6° da, 45° da agʻdarilishidan oldin sirpanadi', 'U avval agʻdariladi', 'Ikkalasi bir vaqtda', 'Hech biri'], e: 'Sirpanish: tan θ = 0.5, θ = 26.6°. Agʻdarilish: tan θ = 10/10 = 1, θ = 45°. Kichikroq burchakka birinchi yetiladi: u sirpanadi.', h: 'Ikki burchakni solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A tall block 5 cm long and 20 cm high sits on rubber (μ = 0.9) on a tilting board. Which happens first?', o: ['It tips, at about 14°, long before it would slide at about 42°', 'It slides first', 'Both together', 'Neither'], e: 'Tipping: tan θ = 5/20 = 0.25, θ ≈ 14°. Sliding: tan θ = 0.9, θ ≈ 42°. Tall, narrow objects on grippy surfaces tip.', h: 'Work out both angles.' },
    uz: { p: 'Uzunligi 5 sm va balandligi 20 sm boʻlgan baland brusok ogʻdiriladigan taxtada rezina (μ = 0.9) ustida turibdi. Qaysi biri birinchi sodir boʻladi?', o: ['U taxminan 14° da, taxminan 42° da sirpanishidan ancha oldin agʻdariladi', 'U avval sirpanadi', 'Ikkalasi birga', 'Hech biri'], e: 'Agʻdarilish: tan θ = 5/20 = 0.25, θ ≈ 14°. Sirpanish: tan θ = 0.9, θ ≈ 42°. Gʻadir-budir sirtdagi baland, tor jismlar agʻdariladi.', h: 'Ikkala burchakni hisoblang.' },
  },
  {
    t: 'num', a: 30.96, u: '°', d: 2, tol: 0.02,
    en: { p: 'A uniform block is 12 cm long along a slope and 20 cm tall. At what slope angle would it tip (if it did not slide first)?', s: ['tan θ = w / h = 12 / 20', 'tan θ = 0.6', 'θ = 30.96°'], e: 'If μ is greater than 0.6, the block will tip at about 31° before it can slide.', h: 'tan θ = w / h.' },
    uz: { p: 'Bir jinsli brusokning qiyalik boʻylab uzunligi 12 sm, balandligi 20 sm. U qanday qiyalik burchagida agʻdarilardi (agar avval sirpanmasa)?', s: ['tan θ = w / h = 12 / 20', 'tan θ = 0.6', 'θ = 30.96°'], e: 'Agar μ 0.6 dan katta boʻlsa, brusok sirpanishidan oldin taxminan 31° da agʻdariladi.', h: 'tan θ = w / h.' },
  },
  {
    t: 'num', a: 21.8, u: '°', d: 2, tol: 0.02,
    en: { p: 'The same block (12 cm long, 20 cm tall) has μ = 0.4 with the slope. At what angle does it start to slide?', s: ['tan θ = μ = 0.4', 'θ = tan⁻¹ 0.4', 'θ = 21.8°'], e: 'Sliding at 21.8° comes before tipping at 31°, so on this slope the block slides.', h: 'tan θ = μ.' },
    uz: { p: 'Oʻsha brusok (uzunligi 12 sm, balandligi 20 sm) qiyalik bilan μ = 0.4 ga ega. U qanday burchakda sirpana boshlaydi?', s: ['tan θ = μ = 0.4', 'θ = tan⁻¹ 0.4', 'θ = 21.8°'], e: '21.8° dagi sirpanish 31° dagi agʻdarilishdan oldin keladi, shuning uchun bu qiyalikda brusok sirpanadi.', h: 'tan θ = μ.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What single comparison decides whether a uniform block on a tilting board slides or tips first?', o: ['Compare μ with w / h: slides if μ < w/h, tips if μ > w/h', 'Compare the mass with the weight', 'Compare the length with the mass', 'Compare g with μ'], e: 'Both conditions are “tan θ equals something”: μ for sliding, w/h for tipping. Whichever is smaller is reached first.', h: 'Both limits involve tan θ.' },
    uz: { p: 'Ogʻdiriladigan taxtadagi bir jinsli brusok avval sirpanishi yoki agʻdarilishini qaysi bitta solishtirish hal qiladi?', o: ['μ ni w / h bilan solishtirish: μ < w/h boʻlsa sirpanadi, μ > w/h boʻlsa agʻdariladi', 'Massani ogʻirlik bilan solishtirish', 'Uzunlikni massa bilan solishtirish', 'g ni μ bilan solishtirish'], e: 'Ikkala shart ham “tan θ biror narsaga teng”: sirpanish uchun μ, agʻdarilish uchun w/h. Qaysi biri kichik boʻlsa, unga birinchi yetiladi.', h: 'Ikkala chegara ham tan θ ni oʻz ichiga oladi.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each block (on a slowly tilted board) with what happens first.', pairs: [['Wide, flat block on ice', 'slides'], ['Tall, thin block on rubber', 'tips'], ['Cube with μ = 0.3', 'slides (again)'], ['Tall bottle on a grippy mat', 'tips (again)']], e: 'Low μ or a wide base favours sliding; high μ and a tall narrow shape favour tipping.', h: 'Compare μ with w/h each time.' },
    uz: { p: 'Har bir brusokni (sekin ogʻdirilayotgan taxtada) birinchi nima sodir boʻlishi bilan moslang.', pairs: [['Muzdagi keng, yassi brusok', 'sirpanadi'], ['Rezinadagi baland, ingichka brusok', 'agʻdariladi'], ['μ = 0.3 boʻlgan kub', 'sirpanadi (yana)'], ['Gʻadir-budir gilamchadagi baland shisha', 'agʻdariladi (yana)']], e: 'Kichik μ yoki keng asos sirpanishga, katta μ va baland tor shakl agʻdarilishga moyil qiladi.', h: 'Har safar μ ni w/h bilan solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a tall bottle on a bus floor tend to fall over rather than slide when the bus brakes?', o: ['Its tall narrow shape gives a small tipping limit, reached before friction lets go', 'Bottles are frictionless', 'Bottles are lighter than air', 'The bus floor pushes it sideways'], e: 'The braking acts like tilting the floor. For a tall bottle, w/h is small, so tipping comes first unless the floor is very slippery.', h: 'Compare w/h with μ.' },
    uz: { p: 'Nima uchun avtobus polidagi baland shisha avtobus tormozlaganda sirpanmasdan, koʻproq agʻdarilib tushadi?', o: ['Uning baland tor shakli kichik agʻdarilish chegarasini beradi, unga ishqalanish qoʻyib yuborishidan oldin yetiladi', 'Shishalar ishqalanishsiz', 'Shishalar havodan yengil', 'Avtobus poli uni yon tomonga itaradi'], e: 'Tormozlash polni ogʻdirishga oʻxshab taʼsir qiladi. Baland shisha uchun w/h kichik, shuning uchun pol juda sirpanchiq boʻlmasa, avval agʻdarilish sodir boʻladi.', h: 'w/h ni μ bilan solishtiring.' },
  },
  {
    t: 'num', a: 0.5, u: '', d: 3,
    en: { p: 'A block 10 cm long and 20 cm tall is on a slope. What is the largest μ for which it slides before tipping?', s: ['It tips when tan θ = w/h', 'w/h = 10 / 20', 'μ must be less than 0.5'], e: 'With μ below 0.5 the slide angle comes first; above 0.5 the block tips first; at exactly 0.5 both happen together.', h: 'Set μ equal to w/h.' },
    uz: { p: 'Uzunligi 10 sm va balandligi 20 sm boʻlgan brusok qiyalikda turibdi. U agʻdarilishidan oldin sirpanishi uchun μ eng koʻpi bilan qancha boʻlishi mumkin?', s: ['U tan θ = w/h boʻlganda agʻdariladi', 'w/h = 10 / 20', 'μ 0.5 dan kichik boʻlishi kerak'], e: 'μ 0.5 dan past boʻlsa, sirpanish burchagiga birinchi yetiladi; 0.5 dan yuqori boʻlsa, brusok avval agʻdariladi; aynan 0.5 da ikkalasi birga sodir boʻladi.', h: 'μ ni w/h ga tenglang.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for predicting whether a block slides or tips on a tilting board in order.', items: ['Measure the block’s length w along the slope and height h', 'Find μ for the block on the board', 'Work out the tipping angle: tan θ = w/h', 'Work out the sliding angle: tan θ = μ', 'The smaller angle wins'], e: 'Two angles, one comparison. The board reaches the smaller angle first.', h: 'Measure, calculate both, compare.' },
    uz: { p: 'Ogʻdiriladigan taxtada brusok sirpanishi yoki agʻdarilishini bashorat qilish bosqichlarini tartiblang.', items: ['Brusokning qiyalik boʻylab w uzunligi va h balandligini oʻlchash', 'Taxtadagi brusok uchun μ ni topish', 'Agʻdarilish burchagini hisoblash: tan θ = w/h', 'Sirpanish burchagini hisoblash: tan θ = μ', 'Kichikroq burchak yutadi'], e: 'Ikki burchak, bitta solishtirish. Taxta avval kichikroq burchakka yetadi.', h: 'Oʻlchang, ikkalasini hisoblang, solishtiring.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student predicts what a 4 cm long, 16 cm tall block (μ = 0.6) does on a tilting board. Which line is wrong?', lines: ['Sliding angle: tan θ = 0.6, so θ ≈ 31°', 'Tipping angle: tan θ = 4/16 = 0.25, so θ ≈ 14°', 'The board reaches 14° before 31°', 'So the block slides first'], e: 'The tipping angle (14°) comes first, so the block TIPS before it can slide.', h: 'Which angle is reached first?' },
    uz: { p: 'Oʻquvchi uzunligi 4 sm, balandligi 16 sm boʻlgan brusok (μ = 0.6) ogʻdiriladigan taxtada nima qilishini bashorat qiladi. Qaysi qator notoʻgʻri?', lines: ['Sirpanish burchagi: tan θ = 0.6, demak θ ≈ 31°', 'Agʻdarilish burchagi: tan θ = 4/16 = 0.25, demak θ ≈ 14°', 'Taxta 31° dan oldin 14° ga yetadi', 'Demak brusok avval sirpanadi'], e: 'Agʻdarilish burchagi (14°) birinchi keladi, demak brusok sirpanishidan oldin AGʻDARILADI.', h: 'Qaysi burchakka birinchi yetiladi?' },
  },
  {
    t: 'fill', a: 45, u: '°', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A uniform cube that does not slide will tip over when the slope reaches ___°.', e: 'For a cube w = h, so tan θ = 1 and θ = 45°.', h: 'w/h = 1.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Sirpanmaydigan bir jinsli kub qiyalik ___° ga yetganda agʻdariladi.', e: 'Kub uchun w = h, demak tan θ = 1 va θ = 45°.', h: 'w/h = 1.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Doubling a block’s mass makes it tip at a steeper angle.', e: 'False. Neither limit depends on mass: tipping needs tan θ = w/h and sliding needs tan θ = μ. Heavier blocks behave the same.', h: 'Does mass appear in either condition?' },
    uz: { p: 'Brusok massasini ikki baravar oshirish uni tikroq burchakda agʻdariladigan qiladi.', e: 'Notoʻgʻri. Ikkala chegara ham massaga bogʻliq emas: agʻdarilish uchun tan θ = w/h, sirpanish uchun tan θ = μ kerak. Ogʻirroq brusoklar xuddi shunday oʻzini tutadi.', h: 'Biror shartda massa bormi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A box on a flat floor is pushed sideways at its top. As the push grows, it tips rather than slides. What would make it slide instead?', o: ['Pushing lower down, near the floor', 'Pushing higher up', 'Making the floor grippier', 'Making the box taller'], e: 'A push near the top has a large moment about the front bottom edge and tips the box before friction is overcome. Pushing low reduces that moment, so friction is overcome first and the box slides.', h: 'Where should the push act to reduce its tipping moment?' },
    uz: { p: 'Tekis poldagi quti tepasidan yon tomonga itariladi. Itarish ortgan sari u sirpanmasdan agʻdariladi. Uni sirpanadigan qilish uchun nima qilish kerak?', o: ['Pastroqdan, polga yaqin itarish', 'Yuqoriroqdan itarish', 'Polni gʻadir-budirroq qilish', 'Qutini balandroq qilish'], e: 'Tepadagi itarish old pastki qirraga nisbatan katta momentga ega va qutini ishqalanish yengilishidan oldin agʻdaradi. Pastdan itarish bu momentni kamaytiradi, shuning uchun avval ishqalanish yengiladi va quti sirpanadi.', h: 'Agʻdaruvchi momentini kamaytirish uchun itarish qayerda taʼsir etishi kerak?' },
  },
  {
    t: 'num', a: 0.75, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A 300 N crate, 0.60 m wide, stands on a floor with μ = 0.4. You push horizontally at height H. What is the largest H at which it slides before it tips?', s: ['Slides when push = μW = 0.4 × 300 = 120 N', 'Tips when push × H = W × 0.30 = 90 N·m', 'At 120 N: H = 90 / 120 = 0.75 m'], e: 'Push below 0.75 m and the crate slides before it can tip; push higher and it tips first.', h: 'Compare the push needed to slide with the push needed to tip.' },
    uz: { p: 'Eni 0.60 m boʻlgan 300 N li yashik μ = 0.4 boʻlgan polda turibdi. Uni H balandlikda gorizontal itarasiz. U agʻdarilishidan oldin sirpanishi uchun eng katta H qancha?', s: ['Itarish = μW = 0.4 × 300 = 120 N boʻlganda sirpanadi', 'Itarish × H = W × 0.30 = 90 N·m boʻlganda agʻdariladi', '120 N da: H = 90 / 120 = 0.75 m'], e: '0.75 m dan pastda itarsangiz, yashik agʻdarilishidan oldin sirpanadi; yuqoriroqda itarsangiz, avval agʻdariladi.', h: 'Sirpanish uchun kerakli itarishni agʻdarish uchun kerakli itarish bilan solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Removal workers “walk” a heavy wardrobe by tipping it onto one corner then the other. Why is tipping easier than sliding here?', o: ['A tall wardrobe needs less force to tip than to overcome its large friction', 'Tipping removes its weight', 'Wardrobes are frictionless', 'Sliding is not allowed'], e: 'For a tall object, the push needed to start tipping (W × half-width / height of push) can be much smaller than μW.', h: 'Compare the two forces needed.' },
    uz: { p: 'Koʻchiruvchilar ogʻir shkafni bir burchagiga, soʻng ikkinchisiga ogʻdirib “yurgizadi”. Nima uchun bu yerda ogʻdirish sirpantirishdan osonroq?', o: ['Baland shkafni ogʻdirish uchun uning katta ishqalanishini yengishdan kamroq kuch kerak', 'Ogʻdirish uning ogʻirligini yoʻqotadi', 'Shkaflar ishqalanishsiz', 'Sirpantirish taqiqlangan'], e: 'Baland jism uchun ogʻdirishni boshlash uchun kerakli itarish (W × enining yarmi / itarish balandligi) μW dan ancha kichik boʻlishi mumkin.', h: 'Kerakli ikki kuchni solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'On a very slippery surface, almost any block will slide before it tips.', e: 'True. A tiny μ means a tiny sliding angle, which is reached before the tipping angle of all but the very tallest, thinnest objects.', h: 'Small μ, small sliding angle.' },
    uz: { p: 'Juda sirpanchiq sirtda deyarli har qanday brusok agʻdarilishidan oldin sirpanadi.', e: 'Toʻgʻri. Juda kichik μ juda kichik sirpanish burchagini bildiradi, unga eng baland, eng ingichka jismlardan tashqari hammasining agʻdarilish burchagidan oldin yetiladi.', h: 'Kichik μ — kichik sirpanish burchagi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do lorry drivers secure tall loads with straps rather than relying on friction alone?', o: ['Tall loads tend to tip under braking or cornering long before they would slide', 'Straps make the load lighter', 'Friction does not exist on lorries', 'Straps lower the centre of mass'], e: 'With a large μ but small w/h, tipping comes first; straps provide the extra moment needed to hold the load upright.', h: 'Tall loads tip.' },
    uz: { p: 'Nima uchun yuk mashinasi haydovchilari baland yuklarni faqat ishqalanishga ishonmasdan, kamarlar bilan mahkamlaydi?', o: ['Baland yuklar tormozlash yoki burilishda sirpanishidan ancha oldin agʻdarilishga moyil', 'Kamarlar yukni yengillashtiradi', 'Yuk mashinalarida ishqalanish yoʻq', 'Kamarlar massa markazini pasaytiradi'], e: 'Katta μ va kichik w/h da agʻdarilish birinchi keladi; kamarlar yukni tik ushlab turish uchun kerakli qoʻshimcha momentni beradi.', h: 'Baland yuklar agʻdariladi.' },
  },
  {
    t: 'num', a: 26.6, u: '°', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: a wooden block 5.0 cm long and 10 cm tall is placed on sandpaper on a tilting board. It tips at 27°. Compare with the prediction: what tipping angle does tan θ = w/h give?', s: ['tan θ = 5.0 / 10', 'tan θ = 0.5', 'θ = 26.6°'], e: 'The measured 27° agrees with the predicted 26.6° within the precision of a protractor. Sandpaper makes μ large, so the block tips before it can slide.', h: 'w along the slope, h up from it.' },
    uz: { p: 'Amaliy: uzunligi 5.0 sm va balandligi 10 sm boʻlgan yogʻoch brusok ogʻdiriladigan taxtadagi zumpara ustiga qoʻyilgan. U 27° da agʻdariladi. Bashorat bilan solishtiring: tan θ = w/h qanday agʻdarilish burchagini beradi?', s: ['tan θ = 5.0 / 10', 'tan θ = 0.5', 'θ = 26.6°'], e: 'Oʻlchangan 27° transportir aniqligi doirasida bashorat qilingan 26.6° ga mos keladi. Zumpara μ ni katta qiladi, shuning uchun brusok sirpanishidan oldin agʻdariladi.', h: 'w — qiyalik boʻylab, h — undan yuqoriga.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you lay the same 5 cm × 10 cm block on its long side (10 cm along the slope, 5 cm tall) on smooth plastic with μ = 0.35. What should happen as you tilt the board?', o: ['It slides at about 19°, long before it would tip at about 63°', 'It tips at about 27°', 'It tips and slides at exactly the same angle', 'It never moves'], e: 'Sliding: tan θ = 0.35, θ ≈ 19°. Tipping: tan θ = 10/5 = 2, θ ≈ 63°. Lying flat on a smooth surface, it slides.', h: 'Work out both angles for the new orientation.' },
    uz: { p: 'Amaliy: oʻsha 5 sm × 10 sm brusokni uzun yonboshi bilan (qiyalik boʻylab 10 sm, balandligi 5 sm) μ = 0.35 boʻlgan silliq plastik ustiga yotqizasiz. Taxtani ogʻdirganda nima boʻlishi kerak?', o: ['U taxminan 19° da, taxminan 63° da agʻdarilishidan ancha oldin sirpanadi', 'U taxminan 27° da agʻdariladi', 'U aynan bir xil burchakda agʻdariladi va sirpanadi', 'U hech qachon qimirlamaydi'], e: 'Sirpanish: tan θ = 0.35, θ ≈ 19°. Agʻdarilish: tan θ = 10/5 = 2, θ ≈ 63°. Silliq sirtda yotgan holda u sirpanadi.', h: 'Yangi holat uchun ikkala burchakni hisoblang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is most likely to tip over, rather than slide, when the tray it stands on is tilted?', o: ['A tall, narrow glass on a rubber tray mat', 'A flat coin on a metal tray', 'A wide book on a wet tray', 'An ice cube on a glass tray'], e: 'A tall narrow object (small w/h) on a grippy surface (large μ) tips first.', h: 'Tall, narrow and grippy.' },
    uz: { p: 'Patnis ogʻdirilganda qaysi biri sirpanishdan koʻra agʻdarilishga moyilroq?', o: ['Rezina patnis gilamchasidagi baland, tor stakan', 'Metall patnisdagi yassi tanga', 'Hoʻl patnisdagi keng kitob', 'Shisha patnisdagi muz boʻlagi'], e: 'Gʻadir-budir sirtdagi (katta μ) baland tor jism (kichik w/h) avval agʻdariladi.', h: 'Baland, tor va yaxshi ushlaydigan.' },
  },
  {
    t: 'num', a: 120, u: 'N', d: 2,
    en: { p: 'A 300 N crate stands on a floor with μ = 0.4. What horizontal push makes it start to slide (if it does not tip first)?', s: ['Limiting friction = μN', '= 0.4 × 300', '= 120 N'], e: 'If the push acts low enough, the crate slides at 120 N; higher up, it may tip with a smaller push.', h: 'F_max = μN.' },
    uz: { p: '300 N li yashik μ = 0.4 boʻlgan polda turibdi. Qanday gorizontal itarish uni sirpantira boshlaydi (agar avval agʻdarilmasa)?', s: ['Chegaraviy ishqalanish = μN', '= 0.4 × 300', '= 120 N'], e: 'Agar itarish yetarlicha pastda taʼsir etsa, yashik 120 N da sirpanadi; yuqoriroqda u kichikroq itarish bilan agʻdarilishi mumkin.', h: 'F_max = μN.' },
  },
  {
    t: 'num', a: 38.7, u: '°', d: 2, tol: 0.02,
    en: { p: 'A block has μ = 0.8 with a tilting board. At what angle does it start to slide (if it has not tipped first)?', s: ['tan θ = μ = 0.8', 'θ = tan⁻¹ 0.8', 'θ = 38.7°'], e: 'A grippy surface gives a large sliding angle, so many shapes will tip before reaching it.', h: 'tan θ = μ.' },
    uz: { p: 'Brusok ogʻdiriladigan taxta bilan μ = 0.8 ga ega. U qanday burchakda sirpana boshlaydi (agar avval agʻdarilmagan boʻlsa)?', s: ['tan θ = μ = 0.8', 'θ = tan⁻¹ 0.8', 'θ = 38.7°'], e: 'Yaxshi ushlaydigan sirt katta sirpanish burchagini beradi, shuning uchun koʻp shakllar unga yetmasdan agʻdariladi.', h: 'tan θ = μ.' },
  },
]);

export const sTipOrSlide: Lesson = {
  id: 's-tip-or-slide',
  title: 'Tipping or Sliding?',
  tagline: 'Two limits race each other — the smaller angle wins',
  level: 3,
  hook: 'Tilt a tray holding a tall glass and a flat coaster. One tips over, the other slides off. Can you predict which will do what before you tilt it?',
  teaser: 'Next time: a beam resting on two supports.',
  concepts: [
    { heading: 'Two ways to lose balance', body: 'On a tilting surface, an object can **slide** (friction gives up) or **tip** (its weight line leaves the base). Each happens at its own angle; as the tilt grows, **whichever angle is smaller is reached first**.' },
    { heading: 'The sliding angle', body: 'On the point of sliding, W sin θ = μW cos θ, so **tan θ_slide = μ**. The weight cancels: heavy and light blocks of the same material slide at the same angle.' },
    { heading: 'The tipping angle', body: 'A uniform block of length w along the slope and height h tips when its centre of mass is above the lower edge: **tan θ_tip = w / h**. Tall, narrow blocks have small tipping angles.' },
    { heading: 'The comparison', body: 'If **μ < w/h** the block **slides** first; if **μ > w/h** it **tips** first. Slippery surfaces and squat shapes slide; grippy surfaces and tall shapes tip. A push near the top of a box tips it; a push near the bottom slides it.' },
  ],
  formulas: [
    {
      name: 'Tipping angle on a slope',
      expr: 'tan θ_tip = w / h',
      vars: [
        { sym: 'θ_tip', meaning: 'slope angle at which a uniform block tips', unit: '°' },
        { sym: 'w', meaning: 'length of the block along the slope', unit: 'm' },
        { sym: 'h', meaning: 'height of the block (perpendicular to the slope)', unit: 'm' },
      ],
      note: 'Compare with sliding, tan θ_slide = μ. Whichever angle is smaller happens first.',
    },
  ],
  visual: { kind: 'center-of-mass', params: { mode: 'tilt' }, caption: 'Tilt the block. Whether it stays put depends on where its weight acts relative to its supports — and, on a slope, on friction too.' },
  worked: {
    title: 'A tall block on sandpaper',
    steps: ['Block 5.0 cm along the slope, 10 cm tall; μ = 0.8 on sandpaper', 'Sliding angle: tan θ = 0.8, θ ≈ 38.7°', 'Tipping angle: tan θ = 5.0 / 10 = 0.5, θ ≈ 26.6°', 'The board reaches 26.6° first, so the block tips'],
  },
  objectives: ['Find the angle at which a block slides (tan θ = μ) and tips (tan θ = w/h)', 'Predict whether an object slides or tips first', 'Explain how shape, friction and the height of a push affect the outcome'],
  realWorld: 'Packaging and load-securing guides use exactly this comparison to decide whether a load on a lorry needs blocking against sliding, straps against tipping, or both.',
  questions: tipQs.questions,
  review: ['Sliding starts when tan θ = μ.', 'A uniform block tips when tan θ = w / h.', 'Slides first if μ < w/h; tips first if μ > w/h.', 'Mass does not affect either angle.'],
};

export const sTipOrSlideUz: LessonPack = {
  c: [
    ['Muvozanatni yoʻqotishning ikki usuli', 'Ogʻayotgan sirtda jism **sirpanishi** (ishqalanish qoʻyib yuboradi) yoki **agʻdarilishi** (ogʻirlik chizigʻi asosdan chiqadi) mumkin. Har biri oʻz burchagida sodir boʻladi; ogʻish ortgan sari **qaysi burchak kichik boʻlsa, unga birinchi yetiladi**.'],
    ['Sirpanish burchagi', 'Sirpanish arafasida W sin θ = μW cos θ, demak **tan θ_sirp = μ**. Ogʻirlik qisqaradi: bir xil materialdan yasalgan ogʻir va yengil brusoklar bir xil burchakda sirpanadi.'],
    ['Agʻdarilish burchagi', 'Qiyalik boʻylab uzunligi w va balandligi h boʻlgan bir jinsli brusok massa markazi pastki qirra ustiga kelganda agʻdariladi: **tan θ_agʻd = w / h**. Baland, tor brusoklarning agʻdarilish burchagi kichik.'],
    ['Solishtirish', 'Agar **μ < w/h** boʻlsa, brusok avval **sirpanadi**; agar **μ > w/h** boʻlsa, avval **agʻdariladi**. Sirpanchiq sirtlar va pakana shakllar sirpanadi; gʻadir-budir sirtlar va baland shakllar agʻdariladi. Qutining tepasidan itarish uni agʻdaradi; pastidan itarish uni sirpantiradi.'],
  ],
  f: [{ n: 'Qiyalikdagi agʻdarilish burchagi', v: ['bir jinsli brusok agʻdariladigan qiyalik burchagi', 'brusokning qiyalik boʻylab uzunligi', 'brusok balandligi (qiyalikka perpendikulyar)'], note: 'Sirpanish bilan solishtiring, tan θ_sirp = μ. Qaysi burchak kichik boʻlsa, oʻsha birinchi sodir boʻladi.' }],
  cap: 'Brusokni ogʻdiring. U joyida qolishi ogʻirligi tayanchlarga nisbatan qayerda taʼsir etishiga — qiyalikda esa ishqalanishga ham bogʻliq.',
  w: { t: 'Zumparadagi baland brusok', s: ['Brusok qiyalik boʻylab 5.0 sm, balandligi 10 sm; zumparada μ = 0.8', 'Sirpanish burchagi: tan θ = 0.8, θ ≈ 38.7°', 'Agʻdarilish burchagi: tan θ = 5.0 / 10 = 0.5, θ ≈ 26.6°', 'Taxta avval 26.6° ga yetadi, demak brusok agʻdariladi'] },
  obj: ['Brusok sirpanadigan (tan θ = μ) va agʻdariladigan (tan θ = w/h) burchakni topish', 'Jism avval sirpanishi yoki agʻdarilishini bashorat qilish', 'Shakl, ishqalanish va itarish balandligi natijaga qanday taʼsir qilishini tushuntirish'],
  rw: 'Qadoqlash va yuk mahkamlash qoʻllanmalari yuk mashinasidagi yukni sirpanishga qarshi toʻsish, agʻdarilishga qarshi kamar bilan bogʻlash yoki ikkalasi kerakligini aynan shu solishtirish bilan hal qiladi.',
  r: ['Sirpanish tan θ = μ boʻlganda boshlanadi.', 'Bir jinsli brusok tan θ = w / h boʻlganda agʻdariladi.', 'μ < w/h boʻlsa avval sirpanadi; μ > w/h boʻlsa avval agʻdariladi.', 'Massa ikkala burchakka ham taʼsir qilmaydi.'],
  hk: 'Baland stakan va yassi tagliq turgan patnisni ogʻdiring. Biri agʻdariladi, ikkinchisi sirpanib tushadi. Ogʻdirishdan oldin qaysi biri nima qilishini bashorat qila olasizmi?',
  tz: 'Keyingi safar: ikki tayanchda turgan toʻsin.',
  q: tipQs.uz,
};

// ─────────────────────────────── Beams on Two Supports ───────────────────────────────

const beamQs = bank('s-beam-supports', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A plank rests on two supports with a load on it. What must be true of the two support forces?', o: ['Together they equal the total downward force', 'They are always equal', 'One of them is always zero', 'They add up to more than the load'], e: 'Vertical equilibrium: R_A + R_B = total weight. How they share it depends on where the loads are.', h: 'Up = down.' },
    uz: { p: 'Ustida yuk boʻlgan taxta ikki tayanchda turibdi. Ikki tayanch kuchi haqida nima toʻgʻri boʻlishi kerak?', o: ['Ular birgalikda umumiy pastga kuchga teng', 'Ular doim teng', 'Ulardan biri doim nol', 'Ularning yigʻindisi yukdan koʻp'], e: 'Vertikal muvozanat: R_A + R_B = umumiy ogʻirlik. Ular uni qanday boʻlishishi yuklar qayerdaligiga bogʻliq.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A load placed exactly in the middle of a light beam on two end supports is shared equally between them.', e: 'True. By symmetry each support takes half — moments about either support confirm it.', h: 'Symmetry.' },
    uz: { p: 'Ikki uchidagi tayanchlarda turgan yengil toʻsinning aynan oʻrtasiga qoʻyilgan yuk ular orasida teng taqsimlanadi.', e: 'Toʻgʻri. Simmetriyaga koʻra har bir tayanch yarmini oladi — istalgan tayanchga nisbatan momentlar buni tasdiqlaydi.', h: 'Simmetriya.' },
  },
  {
    t: 'num', a: 150, u: 'N', d: 2,
    en: { p: 'A light 4.0 m beam rests on supports A and B at its ends. A 600 N load sits 1.0 m from A. What is the force from support B?', s: ['Moments about A: R_B × 4.0 = 600 × 1.0', 'R_B = 600 / 4.0', 'R_B = 150 N'], e: 'B is far from the load, so it carries only a quarter of it.', h: 'Take moments about A to remove R_A.' },
    uz: { p: 'Yengil 4.0 m li toʻsin uchlaridagi A va B tayanchlarda turibdi. 600 N yuk A dan 1.0 m uzoqlikda. B tayanchning kuchi qancha?', s: ['A ga nisbatan momentlar: R_B × 4.0 = 600 × 1.0', 'R_B = 600 / 4.0', 'R_B = 150 N'], e: 'B yukdan uzoqda, shuning uchun u yukning faqat choragini koʻtaradi.', h: 'R_A ni yoʻqotish uchun momentlarni A ga nisbatan oling.' },
  },
  {
    t: 'num', a: 450, u: 'N', d: 2,
    en: { p: 'For that beam (600 N load 1.0 m from A, R_B = 150 N), what is the force from support A?', s: ['R_A + R_B = 600', 'R_A = 600 − 150', 'R_A = 450 N'], e: 'The support nearer the load carries more: three-quarters of it.', h: 'Up = down.' },
    uz: { p: 'Oʻsha toʻsin uchun (600 N yuk A dan 1.0 m da, R_B = 150 N) A tayanchning kuchi qancha?', s: ['R_A + R_B = 600', 'R_A = 600 − 150', 'R_A = 450 N'], e: 'Yukka yaqinroq tayanch koʻproq koʻtaradi: uning toʻrtdan uch qismini.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it best to take moments about one of the supports?', o: ['That support’s force passes through the point, so it has no moment and drops out, leaving one unknown', 'Supports have no weight', 'It makes the beam lighter', 'It is the only point where moments balance'], e: 'With two unknown forces, eliminating one by choice of pivot lets the moment equation give the other directly.', h: 'What is the moment arm of a force through the chosen point?' },
    uz: { p: 'Nima uchun momentlarni tayanchlardan biriga nisbatan olish eng yaxshisi?', o: ['Oʻsha tayanch kuchi nuqta orqali oʻtadi, shuning uchun momentga ega emas va chiqib ketadi, bitta nomaʼlum qoladi', 'Tayanchlarning ogʻirligi yoʻq', 'Bu toʻsinni yengillashtiradi', 'Bu momentlar muvozanatlashadigan yagona nuqta'], e: 'Ikkita nomaʼlum kuch boʻlganda birini tayanch nuqta tanlovi bilan yoʻqotish moment tenglamasiga ikkinchisini bevosita berishga imkon beradi.', h: 'Tanlangan nuqta orqali oʻtgan kuchning yelkasi qancha?' },
  },
  {
    t: 'num', a: 250, u: 'N', d: 2,
    en: { p: 'A uniform 4.0 m beam weighing 200 N rests on supports at its ends. A 600 N load sits 1.0 m from the left end. What is the force from the right support?', s: ['Moments about the left: R_B × 4.0 = 200 × 2.0 + 600 × 1.0', 'R_B × 4.0 = 400 + 600 = 1000', 'R_B = 250 N'], e: 'The beam’s own weight acts at its midpoint, 2.0 m from each end.', h: 'Include the beam’s weight at its centre.' },
    uz: { p: '200 N li bir jinsli 4.0 m toʻsin uchlaridagi tayanchlarda turibdi. 600 N yuk chap uchdan 1.0 m uzoqlikda. Oʻng tayanchning kuchi qancha?', s: ['Chapga nisbatan momentlar: R_B × 4.0 = 200 × 2.0 + 600 × 1.0', 'R_B × 4.0 = 400 + 600 = 1000', 'R_B = 250 N'], e: 'Toʻsinning oʻz ogʻirligi uning oʻrtasida, har bir uchdan 2.0 m da taʼsir etadi.', h: 'Toʻsin ogʻirligini markazida hisobga oling.' },
  },
  {
    t: 'num', a: 550, u: 'N', d: 2,
    en: { p: 'For that uniform beam (200 N, with the 600 N load, R_B = 250 N), what is the left support force?', s: ['R_A + R_B = 200 + 600 = 800', 'R_A = 800 − 250', 'R_A = 550 N'], e: 'Check with moments about B: R_A × 4.0 = 200 × 2.0 + 600 × 3.0 = 2200, so R_A = 550 N.', h: 'Up = down.' },
    uz: { p: 'Oʻsha bir jinsli toʻsin uchun (200 N, 600 N yuk bilan, R_B = 250 N) chap tayanch kuchi qancha?', s: ['R_A + R_B = 200 + 600 = 800', 'R_A = 800 − 250', 'R_A = 550 N'], e: 'B ga nisbatan momentlar bilan tekshiring: R_A × 4.0 = 200 × 2.0 + 600 × 3.0 = 2200, demak R_A = 550 N.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding both support forces on a beam in order.', items: ['Draw every force, with the beam’s weight at its centre', 'Take moments about support A to find R_B', 'Use R_A + R_B = total weight to find R_A', 'Check by taking moments about B'], e: 'Moments give one support, the force balance gives the other, and a second moment equation checks both.', h: 'Diagram, moments, forces, check.' },
    uz: { p: 'Toʻsindagi ikkala tayanch kuchini topish bosqichlarini tartiblang.', items: ['Har bir kuchni, toʻsin ogʻirligini markazida chizish', 'R_B ni topish uchun momentlarni A tayanchga nisbatan olish', 'R_A ni topish uchun R_A + R_B = umumiy ogʻirlik dan foydalanish', 'Momentlarni B ga nisbatan olib tekshirish'], e: 'Momentlar bitta tayanchni, kuchlar muvozanati ikkinchisini beradi, ikkinchi moment tenglamasi esa ikkalasini tekshiradi.', h: 'Chizma, momentlar, kuchlar, tekshiruv.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A heavy lorry drives across a bridge resting on two piers. As it moves from one end to the other, how does the force on the first pier change?', o: ['It decreases steadily as the lorry moves away from it', 'It stays the same', 'It increases steadily', 'It is zero throughout'], e: 'The nearer the load is to a support, the more of it that support carries. As the lorry moves away, the first pier carries less and the second more.', h: 'Who carries more: the near support or the far one?' },
    uz: { p: 'Ogʻir yuk mashinasi ikki ustunda turgan koʻprik boʻylab oʻtmoqda. U bir uchidan ikkinchisiga harakatlanar ekan, birinchi ustunga tushadigan kuch qanday oʻzgaradi?', o: ['Mashina undan uzoqlashgan sari bir tekis kamayadi', 'Oʻzgarmaydi', 'Bir tekis ortadi', 'Butun vaqt nol'], e: 'Yuk tayanchga qanchalik yaqin boʻlsa, oʻsha tayanch uning shunchalik koʻp qismini koʻtaradi. Mashina uzoqlashgan sari birinchi ustun kamroq, ikkinchisi koʻproq koʻtaradi.', h: 'Kim koʻproq koʻtaradi: yaqin tayanchmi yoki uzoqdagisi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A light 2.0 m beam rests on end supports A and B. A 100 N load is placed at different distances from A. Match each with the force on B.', pairs: [['0.5 m from A', '25 N'], ['1.0 m from A', '50 N'], ['1.5 m from A', '75 N'], ['2.0 m from A (over B)', '100 N']], e: 'R_B = 100 × d / 2.0: it grows in proportion to the load’s distance from A.', h: 'Moments about A.' },
    uz: { p: 'Yengil 2.0 m toʻsin uchlaridagi A va B tayanchlarda turibdi. 100 N yuk A dan turli masofalarga qoʻyiladi. Har birini B ga tushadigan kuch bilan moslang.', pairs: [['A dan 0.5 m', '25 N'], ['A dan 1.0 m', '50 N'], ['A dan 1.5 m', '75 N'], ['A dan 2.0 m (B ustida)', '100 N']], e: 'R_B = 100 × d / 2.0: u yukning A dan masofasiga proporsional ortadi.', h: 'A ga nisbatan momentlar.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student solves a light 3.0 m beam on end supports with an 800 N load 1.0 m from support A. Which line is wrong?', lines: ['Moments about A: R_B × 3.0 = 800 × 1.0', 'R_B = 267 N', 'R_A = 800 + 267 = 1067 N', 'The support nearer the load should carry more'], e: 'The supports share the load: R_A = 800 − 267 = 533 N. Adding gives a total upward force bigger than the load.', h: 'Up = down.' },
    uz: { p: 'Oʻquvchi uchlaridagi tayanchlarda turgan, A tayanchdan 1.0 m da 800 N yuki boʻlgan yengil 3.0 m toʻsinni yechadi. Qaysi qator notoʻgʻri?', lines: ['A ga nisbatan momentlar: R_B × 3.0 = 800 × 1.0', 'R_B = 267 N', 'R_A = 800 + 267 = 1067 N', 'Yukka yaqin tayanch koʻproq koʻtarishi kerak'], e: 'Tayanchlar yukni boʻlishadi: R_A = 800 − 267 = 533 N. Qoʻshish yukdan katta umumiy yuqoriga kuch beradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'num', a: 533, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A light 3.0 m beam on end supports carries an 800 N load 1.0 m from support A. What is R_A?', s: ['R_B = 800 × 1.0 / 3.0 = 267 N', 'R_A = 800 − 267', 'R_A ≈ 533 N'], e: 'Two-thirds of the load goes to the support only 1.0 m away.', h: 'Find R_B first.' },
    uz: { p: 'Uchlaridagi tayanchlarda turgan yengil 3.0 m toʻsin A tayanchdan 1.0 m da 800 N yuk koʻtaradi. R_A qancha?', s: ['R_B = 800 × 1.0 / 3.0 = 267 N', 'R_A = 800 − 267', 'R_A ≈ 533 N'], e: 'Yukning uchdan ikki qismi atigi 1.0 m uzoqlikdagi tayanchga tushadi.', h: 'Avval R_B ni toping.' },
  },
  {
    t: 'fill', a: 300, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A uniform 600 N plank with no other load rests on supports at its two ends, so each support pushes up with ___ N.', e: 'The weight acts at the middle, so by symmetry each end carries half: 300 N.', h: 'Half each.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Boshqa yuki boʻlmagan bir jinsli 600 N taxta ikki uchidagi tayanchlarda turibdi, demak har bir tayanch yuqoriga ___ N bilan itaradi.', e: 'Ogʻirlik oʻrtada taʼsir etadi, shuning uchun simmetriyaga koʻra har bir uch yarmini koʻtaradi: 300 N.', h: 'Har biriga yarmidan.' },
  },
  {
    t: 'num', a: 387.5, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A light 4.0 m beam rests on supports A (at 0 m) and B (at 4.0 m). Loads of 300 N at 1.0 m and 500 N at 2.5 m sit on it. What is R_B?', s: ['Moments about A: R_B × 4.0 = 300 × 1.0 + 500 × 2.5', 'R_B × 4.0 = 300 + 1250 = 1550', 'R_B = 387.5 N'], e: 'Then R_A = 800 − 387.5 = 412.5 N. The heavier load sits past the middle, so B carries nearly half.', h: 'Add the moments of both loads.' },
    uz: { p: 'Yengil 4.0 m toʻsin A (0 m da) va B (4.0 m da) tayanchlarda turibdi. Unda 1.0 m da 300 N va 2.5 m da 500 N yuk bor. R_B qancha?', s: ['A ga nisbatan momentlar: R_B × 4.0 = 300 × 1.0 + 500 × 2.5', 'R_B × 4.0 = 300 + 1250 = 1550', 'R_B = 387.5 N'], e: 'Soʻng R_A = 800 − 387.5 = 412.5 N. Ogʻirroq yuk oʻrtadan oʻtib turibdi, shuning uchun B deyarli yarmini koʻtaradi.', h: 'Ikkala yuk momentlarini qoʻshing.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If a load is placed directly above support A, support B carries half of it.', e: 'False. A load directly over A has no moment about A, so R_B gets none of it: support A carries it all.', h: 'Moment of the load about A?' },
    uz: { p: 'Agar yuk aynan A tayanch ustiga qoʻyilsa, B tayanch uning yarmini koʻtaradi.', e: 'Notoʻgʻri. Aynan A ustidagi yuk A ga nisbatan momentga ega emas, shuning uchun R_B undan hech narsa olmaydi: hammasini A tayanch koʻtaradi.', h: 'Yukning A ga nisbatan momenti qancha?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A plank rests on two trestles, but one end overhangs beyond trestle B. A painter walks out along the overhang. What happens to the force from trestle A?', o: ['It decreases, and if it reaches zero the plank tips about B', 'It increases', 'It stays the same', 'It becomes negative and pulls the plank down'], e: 'Beyond B, the painter’s moment about B opposes the plank’s weight. R_A falls; at zero the plank is on the point of tipping up at A — a trestle cannot pull down.', h: 'Take moments about B.' },
    uz: { p: 'Taxta ikki taglikda turibdi, lekin bir uchi B taglikdan tashqariga chiqib turibdi. Boʻyoqchi chiqib turgan qism boʻylab yuradi. A taglik kuchiga nima boʻladi?', o: ['U kamayadi, agar nolga yetsa, taxta B atrofida agʻdariladi', 'U ortadi', 'U oʻzgarmaydi', 'U manfiy boʻlib, taxtani pastga tortadi'], e: 'B dan narida boʻyoqchining B ga nisbatan momenti taxta ogʻirligiga qarshi. R_A kamayadi; nolda taxta A tomonda koʻtarilish arafasida — taglik pastga torta olmaydi.', h: 'Momentlarni B ga nisbatan oling.' },
  },
  {
    t: 'num', a: 0.33, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A uniform 4.0 m plank weighing 200 N rests on trestles 1.0 m from each end. How far beyond a trestle can a 600 N painter walk before the plank tips?', s: ['At tipping, the far trestle pushes with zero; take moments about the near trestle', 'The plank’s weight acts 1.0 m inside it: 600 × d = 200 × 1.0', 'd ≈ 0.33 m'], e: 'Beyond about 0.33 m — a third of the way along the 1.0 m overhang — the plank tips. Painters should never stand on unsupported ends.', h: 'At the point of tipping, the other trestle pushes with zero.' },
    uz: { p: '200 N ogʻirlikdagi bir jinsli 4.0 m taxta har bir uchidan 1.0 m uzoqlikdagi tagliklarda turibdi. 600 N li boʻyoqchi taxta agʻdarilishidan oldin taglikdan qancha nariga yura oladi?', s: ['Agʻdarilishda uzoqdagi taglik nol bilan itaradi; momentlarni yaqin taglikka nisbatan oling', 'Taxta ogʻirligi undan 1.0 m ichkarida taʼsir etadi: 600 × d = 200 × 1.0', 'd ≈ 0.33 m'], e: 'Taxminan 0.33 m dan narida — 1.0 m li chiqib turgan qismning uchdan bir qismida — taxta agʻdariladi. Boʻyoqchilar hech qachon tayanchsiz uchlarda turmasligi kerak.', h: 'Agʻdarilish arafasida ikkinchi taglik nol bilan itaradi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a shelf bracket nearest to a heavy object on the shelf work hardest?', o: ['The support nearer a load carries the larger share of it', 'It is the shortest bracket', 'Brackets far away carry nothing', 'Heavy objects push sideways'], e: 'Moments about the far bracket show the near one must provide most of the upward force.', h: 'Near support, bigger share.' },
    uz: { p: 'Nima uchun tokchadagi ogʻir buyumga eng yaqin kronshteyn eng koʻp ishlaydi?', o: ['Yukka yaqin tayanch uning katta qismini koʻtaradi', 'U eng qisqa kronshteyn', 'Uzoqdagi kronshteynlar hech narsa koʻtarmaydi', 'Ogʻir buyumlar yon tomonga itaradi'], e: 'Uzoqdagi kronshteynga nisbatan momentlar yaqinidagisi yuqoriga kuchning koʻp qismini berishi kerakligini koʻrsatadi.', h: 'Yaqin tayanch — katta ulush.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The two support forces on a beam can be found from just two equations: one for moments and one for vertical forces.', e: 'True. Two unknowns, two equations. A second moment equation (about the other support) is a handy check rather than new information.', h: 'Count the unknowns.' },
    uz: { p: 'Toʻsindagi ikki tayanch kuchini faqat ikki tenglamadan topish mumkin: biri momentlar uchun, biri vertikal kuchlar uchun.', e: 'Toʻgʻri. Ikki nomaʼlum, ikki tenglama. Ikkinchi moment tenglamasi (boshqa tayanchga nisbatan) yangi maʼlumot emas, qulay tekshiruv.', h: 'Nomaʼlumlarni sanang.' },
  },
  {
    t: 'num', a: 3.24, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a uniform metre rule weighing 1.0 N rests on two top-pan balances at its 0 cm and 100 cm marks. A 400 g mass hangs at the 30 cm mark. What should the balance at 0 cm read (as a force)? (g = 9.8 N/kg)', s: ['Load = 0.400 × 9.8 = 3.92 N', 'Moments about 100 cm: R × 1.00 = 3.92 × 0.70 + 1.0 × 0.50', 'R ≈ 3.24 N'], e: 'The other balance should read 4.92 − 3.24 = 1.68 N: the support nearer the mass carries more.', h: 'Take moments about the 100 cm support.' },
    uz: { p: 'Amaliy: 1.0 N li bir jinsli metrli chizgʻich 0 sm va 100 sm belgilarida ikki elektron tarozida turibdi. 30 sm belgisiga 400 g massa osilgan. 0 sm dagi tarozi (kuch sifatida) nimani koʻrsatishi kerak? (g = 9.8 N/kg)', s: ['Yuk = 0.400 × 9.8 = 3.92 N', '100 sm ga nisbatan momentlar: R × 1.00 = 3.92 × 0.70 + 1.0 × 0.50', 'R ≈ 3.24 N'], e: 'Ikkinchi tarozi 4.92 − 3.24 = 1.68 N koʻrsatishi kerak: massaga yaqin tayanch koʻproq koʻtaradi.', h: 'Momentlarni 100 sm dagi tayanchga nisbatan oling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your two balances read 3.20 N and 1.70 N; your predictions were 3.24 N and 1.68 N. What do you conclude?', o: ['The results agree with the principle of moments within about 0.04 N, the size of reading and positioning errors', 'Moments do not apply to rules on balances', 'The rule must be heavier than 1.0 N', 'The balances are both broken'], e: 'The readings add to 4.90 N against a predicted 4.92 N, and each is within 0.04 N of its prediction — good agreement for school apparatus.', h: 'Compare each reading with its prediction, and the total with the total weight.' },
    uz: { p: 'Amaliy: ikki tarozingiz 3.20 N va 1.70 N koʻrsatadi; bashoratlaringiz 3.24 N va 1.68 N edi. Qanday xulosa qilasiz?', o: ['Natijalar momentlar qoidasiga taxminan 0.04 N aniqlikda — oʻqish va joylashtirish xatolari darajasida mos keladi', 'Momentlar tarozilardagi chizgʻichlarga qoʻllanmaydi', 'Chizgʻich 1.0 N dan ogʻir boʻlsa kerak', 'Ikkala tarozi ham buzilgan'], e: 'Koʻrsatkichlar yigʻindisi 4.90 N, bashorat 4.92 N, va har biri oʻz bashoratidan 0.04 N ichida — maktab asboblari uchun yaxshi moslik.', h: 'Har bir koʻrsatkichni oʻz bashorati bilan, yigʻindini umumiy ogʻirlik bilan solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which everyday structure is a beam on two supports?', o: ['A simple plank bridge over a stream', 'A flagpole', 'A hanging lamp', 'A football'], e: 'The plank rests on the two banks, which act as its supports.', h: 'Something resting across a gap.' },
    uz: { p: 'Qaysi kundalik inshoot ikki tayanchdagi toʻsin hisoblanadi?', o: ['Ariq ustidagi oddiy taxta koʻprik', 'Bayroq ustuni', 'Osilgan chiroq', 'Futbol toʻpi'], e: 'Taxta ikki qirgʻoqda turadi, ular uning tayanchlari vazifasini bajaradi.', h: 'Boʻshliq ustida yotgan narsa.' },
  },
  {
    t: 'num', a: 1200, u: 'N', d: 2,
    en: { p: 'A light beam on two supports carries loads of 500 N and 700 N. What is the sum of the two support forces?', s: ['R_A + R_B = total downward force', '= 500 + 700', '= 1200 N'], e: 'Whatever the positions of the loads, the two supports together carry the total.', h: 'Up = down.' },
    uz: { p: 'Ikki tayanchdagi yengil toʻsin 500 N va 700 N yuklarni koʻtaradi. Ikki tayanch kuchining yigʻindisi qancha?', s: ['R_A + R_B = umumiy pastga kuch', '= 500 + 700', '= 1200 N'], e: 'Yuklar qayerda boʻlishidan qatʼi nazar, ikki tayanch birgalikda umumiy yukni koʻtaradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A support can only push on a beam if the beam is moving.', e: 'False. Supports push on beams at rest — that is how they hold them up. The push adjusts to keep the beam in equilibrium.', h: 'What holds a shelf up?' },
    uz: { p: 'Tayanch toʻsinni faqat toʻsin harakatlanayotgan boʻlsa itara oladi.', e: 'Notoʻgʻri. Tayanchlar tinch turgan toʻsinlarni itaradi — ularni shunday ushlab turadi. Itarish toʻsinni muvozanatda saqlash uchun moslashadi.', h: 'Tokchani nima ushlab turadi?' },
  },
  {
    t: 'num', a: 400, u: 'N', d: 1,
    en: { p: 'A light plank rests on supports at its two ends. An 800 N load sits exactly in the middle. What force does each support provide?', s: ['By symmetry the supports share the load equally', 'R = 800 / 2', 'R = 400 N'], e: 'A central load is split half-and-half; moments about either end confirm it.', h: 'Symmetry.' },
    uz: { p: 'Yengil taxta ikki uchidagi tayanchlarda turibdi. 800 N yuk aynan oʻrtada. Har bir tayanch qanday kuch beradi?', s: ['Simmetriyaga koʻra tayanchlar yukni teng boʻlishadi', 'R = 800 / 2', 'R = 400 N'], e: 'Markaziy yuk teng yarmiga boʻlinadi; istalgan uchiga nisbatan momentlar buni tasdiqlaydi.', h: 'Simmetriya.' },
  },
]);

export const sBeamSupports: Lesson = {
  id: 's-beam-supports',
  title: 'Beams on Two Supports',
  tagline: 'Who carries more? The support nearer the load',
  level: 2,
  hook: 'A lorry drives across a bridge resting on two piers. At every moment, the two piers share its weight — but never equally unless it is exactly in the middle. How is the load shared?',
  teaser: 'Next time: ladders leaning on walls.',
  concepts: [
    { heading: 'Two support forces', body: 'A beam on two supports A and B has two unknown upward forces, R_A and R_B. Vertical equilibrium gives **R_A + R_B = total weight**, including the beam’s own weight at its centre.' },
    { heading: 'Moments about a support', body: 'Taking moments about **A** removes R_A (it has no moment about A) and gives **R_B** directly. Then **R_A = total − R_B**. Moments about B give a useful **check**.' },
    { heading: 'Sharing the load', body: 'A load in the middle is shared **equally**. Move it towards A and **A carries more**: the share each support takes is in proportion to the load’s distance from the **other** support. A load directly over a support goes entirely to that support.' },
    { heading: 'Overhangs and tipping', body: 'If a load sits on an overhang beyond B, it **lifts** the beam at A, so R_A falls. When R_A reaches **zero**, the beam is on the point of tipping about B — supports can push but not pull.' },
  ],
  formulas: [
    {
      name: 'Support force from moments',
      expr: 'R_B × L = Σ(W × x)',
      vars: [
        { sym: 'R_B', meaning: 'upward force from support B', unit: 'N' },
        { sym: 'L', meaning: 'distance between supports A and B', unit: 'm' },
        { sym: 'W', meaning: 'each load (including the beam’s weight)', unit: 'N' },
        { sym: 'x', meaning: 'distance of each load from support A', unit: 'm' },
      ],
      note: 'Moments about support A. Then R_A = ΣW − R_B.',
    },
  ],
  visual: { kind: 'beam-supports', params: { length: 4, weight: 200, load: 600, loadAt: 1 }, caption: 'Every force on the beam, drawn where it acts. Both conditions — zero net force and zero net moment — must hold.' },
  worked: {
    title: 'A uniform beam with a load',
    steps: ['A 4.0 m beam weighing 200 N rests on end supports; a 600 N load is 1.0 m from A', 'Moments about A: R_B × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000', 'R_B = 250 N', 'R_A = 800 − 250 = 550 N; check about B: R_A × 4.0 = 200 × 2.0 + 600 × 3.0 = 2200 ✓'],
  },
  objectives: ['Use moments about one support to find the force from the other', 'Use vertical equilibrium to find the second support force', 'Explain how the load is shared and when an overhanging beam tips'],
  realWorld: 'Bridge engineers calculate the reaction at each pier for the worst positions of traffic, so that every bearing and foundation is strong enough.',
  questions: beamQs.questions,
  review: ['R_A + R_B = total weight, including the beam’s.', 'Moments about A give R_B; then R_A = total − R_B.', 'The support nearer a load carries more of it.', 'On an overhang, a support force can fall to zero and the beam tips.'],
};

export const sBeamSupportsUz: LessonPack = {
  c: [
    ['Ikki tayanch kuchi', 'A va B ikki tayanchdagi toʻsinda ikki nomaʼlum yuqoriga kuch bor: R_A va R_B. Vertikal muvozanat **R_A + R_B = umumiy ogʻirlik** ni beradi, bunga toʻsinning markazidagi oʻz ogʻirligi ham kiradi.'],
    ['Tayanchga nisbatan momentlar', 'Momentlarni **A** ga nisbatan olish R_A ni yoʻqotadi (uning A ga nisbatan momenti yoʻq) va **R_B** ni bevosita beradi. Soʻng **R_A = umumiy − R_B**. B ga nisbatan momentlar foydali **tekshiruv** beradi.'],
    ['Yukni boʻlishish', 'Oʻrtadagi yuk **teng** boʻlinadi. Uni A tomon suring — **A koʻproq koʻtaradi**: har bir tayanch oladigan ulush yukning **boshqa** tayanchdan masofasiga proporsional. Aynan tayanch ustidagi yuk butunlay oʻsha tayanchga tushadi.'],
    ['Chiqib turgan qismlar va agʻdarilish', 'Agar yuk B dan narida chiqib turgan qismda boʻlsa, u toʻsinni A da **koʻtaradi**, shuning uchun R_A kamayadi. R_A **nolga** yetganda toʻsin B atrofida agʻdarilish arafasida — tayanchlar itara oladi, lekin torta olmaydi.'],
  ],
  f: [{ n: 'Momentlardan tayanch kuchi', v: ['B tayanchning yuqoriga kuchi', 'A va B tayanchlar orasidagi masofa', 'har bir yuk (toʻsin ogʻirligi bilan birga)', 'har bir yukning A tayanchdan masofasi'], note: 'A tayanchga nisbatan momentlar. Soʻng R_A = ΣW − R_B.' }],
  cap: 'Toʻsinga taʼsir etuvchi har bir kuch u taʼsir etadigan joyda chizilgan. Ikkala shart — nol natijaviy kuch va nol natijaviy moment — bajarilishi kerak.',
  w: { t: 'Yukli bir jinsli toʻsin', s: ['200 N ogʻirlikdagi 4.0 m toʻsin uchlaridagi tayanchlarda turibdi; 600 N yuk A dan 1.0 m da', 'A ga nisbatan momentlar: R_B × 4.0 = 200 × 2.0 + 600 × 1.0 = 1000', 'R_B = 250 N', 'R_A = 800 − 250 = 550 N; B ga nisbatan tekshiruv: R_A × 4.0 = 200 × 2.0 + 600 × 3.0 = 2200 ✓'] },
  obj: ['Boshqa tayanch kuchini topish uchun bitta tayanchga nisbatan momentlardan foydalanish', 'Ikkinchi tayanch kuchini topish uchun vertikal muvozanatdan foydalanish', 'Yuk qanday boʻlinishini va chiqib turgan toʻsin qachon agʻdarilishini tushuntirish'],
  rw: 'Koʻprik muhandislari har bir ustundagi reaksiyani transportning eng yomon joylashuvlari uchun hisoblaydi, shunda har bir tayanch va poydevor yetarlicha mustahkam boʻladi.',
  r: ['R_A + R_B = umumiy ogʻirlik, toʻsinnikini qoʻshib.', 'A ga nisbatan momentlar R_B ni beradi; soʻng R_A = umumiy − R_B.', 'Yukka yaqin tayanch uning koʻproq qismini koʻtaradi.', 'Chiqib turgan qismda tayanch kuchi nolga tushishi va toʻsin agʻdarilishi mumkin.'],
  hk: 'Yuk mashinasi ikki ustunda turgan koʻprik boʻylab oʻtmoqda. Har bir lahzada ikki ustun uning ogʻirligini boʻlishadi — lekin u aynan oʻrtada boʻlmasa, hech qachon teng emas. Yuk qanday boʻlinadi?',
  tz: 'Keyingi safar: devorga suyangan narvonlar.',
  q: beamQs.uz,
};

export const NEW_STATICS_7 = [
  { unitId: 'statics-u2', lesson: sStableDesign, uz: sStableDesignUz, title: 'Agʻdarilish va turgʻun loyiha', tagline: 'Past va keng — tik turadi', prediction: { en: 'A cube and a tall, narrow box are slowly tilted. Which one topples first — and at roughly what angle?', uz: 'Kub va baland, tor quti sekin ogʻdiriladi. Qaysi biri birinchi agʻdariladi — va taxminan qanday burchakda?' } },
  { unitId: 'statics-u2', lesson: sTipOrSlide, uz: sTipOrSlideUz, title: 'Agʻdariladimi yoki sirpanadimi?', tagline: 'Ikki chegara poygasi — kichikroq burchak yutadi', prediction: { en: 'A tall glass and a flat coaster sit on a tray you slowly tilt. Which will slide and which will tip?', uz: 'Siz sekin ogʻdirayotgan patnisda baland stakan va yassi tagliq turibdi. Qaysi biri sirpanadi va qaysi biri agʻdariladi?' } },
  { unitId: 'statics-u5', lesson: sBeamSupports, uz: sBeamSupportsUz, title: 'Ikki tayanchdagi toʻsinlar', tagline: 'Kim koʻproq koʻtaradi? Yukka yaqin tayanch', prediction: { en: 'A heavy load sits a quarter of the way along a plank resting on two supports. What fraction of it does the nearer support carry?', uz: 'Ogʻir yuk ikki tayanchda turgan taxta uzunligining choragida turibdi. Uning qancha qismini yaqinroq tayanch koʻtaradi?' } },
];
