import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 8 (unit “Beams and Combined Problems”): ladders, a hinged rod held by a cable, cantilevers. */

// ─────────────────────────────── Ladders ───────────────────────────────

const ladderQs = bank('s-ladder', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A ladder leans against a smooth wall and stands on rough ground. Which forces act on it?', o: ['Its weight, a horizontal push from the wall, and an upward push plus friction from the ground', 'Its weight and the ground’s push only', 'Its weight and friction from the wall', 'Only the push from the wall'], e: 'A smooth wall can only push at right angles to itself (horizontally). The rough ground gives a normal force upwards and friction along the ground.', h: 'Two contacts: one smooth, one rough.' },
    uz: { p: 'Narvon silliq devorga suyangan va gʻadir-budir yerda turibdi. Unga qaysi kuchlar taʼsir etadi?', o: ['Uning ogʻirligi, devorning gorizontal itarishi, yerning yuqoriga itarishi va ishqalanishi', 'Faqat ogʻirligi va yerning itarishi', 'Uning ogʻirligi va devor ishqalanishi', 'Faqat devorning itarishi'], e: 'Silliq devor faqat oʻziga perpendikulyar (gorizontal) itara oladi. Gʻadir-budir yer yuqoriga normal kuch va yer boʻylab ishqalanish beradi.', h: 'Ikki tegish joyi: biri silliq, biri gʻadir-budir.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'For a ladder against a smooth wall, the friction at the foot equals the push from the wall.', e: 'True. They are the only two horizontal forces, so for horizontal equilibrium they must be equal and opposite.', h: 'Balance the horizontal forces.' },
    uz: { p: 'Silliq devorga suyangan narvon uchun oyoqdagi ishqalanish devorning itarishiga teng.', e: 'Toʻgʻri. Ular yagona ikki gorizontal kuch, shuning uchun gorizontal muvozanat uchun ular teng va qarama-qarshi boʻlishi kerak.', h: 'Gorizontal kuchlarni muvozanatlang.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'For a ladder against a smooth wall, the normal force from the ground equals the total weight on the ladder.', e: 'True. The ground’s normal force is the only upward force (the smooth wall pushes horizontally), so it balances all the weight.', h: 'Balance the vertical forces.' },
    uz: { p: 'Silliq devorga suyangan narvon uchun yerning normal kuchi narvondagi umumiy ogʻirlikka teng.', e: 'Toʻgʻri. Yerning normal kuchi yagona yuqoriga kuch (silliq devor gorizontal itaradi), shuning uchun u butun ogʻirlikni muvozanatlaydi.', h: 'Vertikal kuchlarni muvozanatlang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it smart to take moments about the foot of the ladder?', o: ['Two unknown forces (ground friction and normal force) act there and drop out of the equation', 'The foot is the heaviest part', 'The wall force acts there', 'The ladder’s weight acts there'], e: 'Both ground forces pass through the foot, so moments about it involve only the weight and the wall push — giving the wall push directly.', h: 'Which forces act at the foot?' },
    uz: { p: 'Nima uchun momentlarni narvon oyogʻiga nisbatan olish oqilona?', o: ['U yerda ikki nomaʼlum kuch (yer ishqalanishi va normal kuch) taʼsir etadi va tenglamadan chiqib ketadi', 'Oyoq eng ogʻir qism', 'U yerda devor kuchi taʼsir etadi', 'U yerda narvon ogʻirligi taʼsir etadi'], e: 'Ikkala yer kuchi ham oyoq orqali oʻtadi, shuning uchun unga nisbatan momentlarda faqat ogʻirlik va devor itarishi qoladi — bu devor itarishini bevosita beradi.', h: 'Oyoqda qaysi kuchlar taʼsir etadi?' },
  },
  {
    t: 'num', a: 100, u: 'N', d: 2,
    en: { p: 'A uniform 4.0 m ladder weighing 200 N leans at 45° against a smooth wall. What horizontal force does the wall exert on it?', s: ['Moments about the foot: R × 4.0 sin 45° = 200 × 2.0 cos 45°', 'sin 45° = cos 45°, so R × 4.0 = 200 × 2.0', 'R = 100 N'], e: 'At 45° the wall push is half the ladder’s weight; at steeper angles it is less.', h: 'The weight acts at the middle; use horizontal distance for the weight and vertical height for the wall push.' },
    uz: { p: '200 N li bir jinsli 4.0 m narvon silliq devorga 45° burchak ostida suyangan. Devor unga qanday gorizontal kuch bilan taʼsir etadi?', s: ['Oyoqqa nisbatan momentlar: R × 4.0 sin 45° = 200 × 2.0 cos 45°', 'sin 45° = cos 45°, demak R × 4.0 = 200 × 2.0', 'R = 100 N'], e: '45° da devor itarishi narvon ogʻirligining yarmi; tikroq burchaklarda u kamroq.', h: 'Ogʻirlik oʻrtada taʼsir etadi; ogʻirlik uchun gorizontal masofa, devor itarishi uchun vertikal balandlikdan foydalaning.' },
  },
  {
    t: 'num', a: 0.5, u: '', d: 2,
    en: { p: 'For that 200 N ladder at 45° (wall push 100 N), what is the smallest coefficient of friction at the foot that stops it slipping?', s: ['Friction needed = wall push = 100 N; normal force = 200 N', 'μ ≥ F / N = 100 / 200', 'μ = 0.5'], e: 'If μ is less than 0.5, the foot slides out. Steeper ladders need less friction.', h: 'μ = friction needed ÷ normal force.' },
    uz: { p: 'Oʻsha 45° dagi 200 N narvon uchun (devor itarishi 100 N) uni sirpanishdan saqlaydigan oyoqdagi eng kichik ishqalanish koeffitsienti qancha?', s: ['Kerakli ishqalanish = devor itarishi = 100 N; normal kuch = 200 N', 'μ ≥ F / N = 100 / 200', 'μ = 0.5'], e: 'Agar μ 0.5 dan kichik boʻlsa, oyoq sirpanib chiqib ketadi. Tikroq narvonlarga kamroq ishqalanish kerak.', h: 'μ = kerakli ishqalanish ÷ normal kuch.' },
  },
  {
    t: 'num', a: 57.7, u: 'N', d: 3, tol: 0.02,
    en: { p: 'The same uniform 200 N ladder now leans at 60° to the ground. What is the wall’s push? (tan 60° = 1.732)', s: ['Moments about the foot: R × L sin 60° = 200 × (L/2) cos 60°', 'R = 200 / (2 tan 60°) = 200 / 3.464', 'R = 57.7 N'], e: 'Steeper ladders push less on the wall, so less friction is needed at the foot.', h: 'R = W / (2 tan θ).' },
    uz: { p: 'Oʻsha bir jinsli 200 N narvon endi yerga 60° burchak ostida suyangan. Devorning itarishi qancha? (tan 60° = 1.732)', s: ['Oyoqqa nisbatan momentlar: R × L sin 60° = 200 × (L/2) cos 60°', 'R = 200 / (2 tan 60°) = 200 / 3.464', 'R = 57.7 N'], e: 'Tikroq narvonlar devorni kamroq itaradi, shuning uchun oyoqda kamroq ishqalanish kerak.', h: 'R = W / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'As a ladder is placed at a shallower angle (closer to the ground), what happens to the friction needed at its foot?', o: ['It increases', 'It decreases', 'It stays the same', 'It becomes zero'], e: 'A shallower ladder has its weight further out horizontally, so the wall must push harder and the friction must match it. That is why ladders slip when placed too far from the wall.', h: 'R = W / (2 tan θ): what happens as θ shrinks?' },
    uz: { p: 'Narvon qiyaroq burchakda (yerga yaqinroq) qoʻyilganda uning oyogʻida kerakli ishqalanishga nima boʻladi?', o: ['Ortadi', 'Kamayadi', 'Oʻzgarmaydi', 'Nolga teng boʻladi'], e: 'Qiyaroq narvonning ogʻirligi gorizontal boʻyicha uzoqroqda, shuning uchun devor kuchliroq itarishi va ishqalanish unga tenglashishi kerak. Shuning uchun devordan juda uzoq qoʻyilgan narvonlar sirpanadi.', h: 'R = W / (2 tan θ): θ kamayganda nima boʻladi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Safety guides say a ladder should be about 1 m out from the wall for every 4 m of height. Why not much further out?', o: ['A shallow angle needs more friction at the foot than the ground may provide', 'The ladder would be too heavy', 'It would push the wall over', 'It would be too steep to climb'], e: 'Further out means a shallower angle, a bigger wall push and so more friction needed — on a smooth floor the foot would slide.', h: 'What does a shallow angle do to the friction needed?' },
    uz: { p: 'Xavfsizlik qoʻllanmalari narvon har 4 m balandlikka devordan taxminan 1 m uzoqda boʻlishi kerak deydi. Nima uchun ancha uzoqroq emas?', o: ['Qiya burchak oyoqda yer bera olishidan koʻproq ishqalanish talab qiladi', 'Narvon juda ogʻir boʻlardi', 'U devorni agʻdarib yuborardi', 'Chiqish uchun juda tik boʻlardi'], e: 'Uzoqroq — qiyaroq burchak, kattaroq devor itarishi va demak koʻproq kerakli ishqalanish degani — silliq polda oyoq sirpanardi.', h: 'Qiya burchak kerakli ishqalanishga nima qiladi?' },
  },
  {
    t: 'num', a: 75.96, u: '°', d: 2, tol: 0.02,
    en: { p: 'A ladder’s foot is 1.0 m from the wall and its top rests 4.0 m up. What angle does it make with the ground?', s: ['tan θ = height / distance out', 'tan θ = 4.0 / 1.0 = 4', 'θ = 75.96°'], e: 'The 1-in-4 rule gives about 76°, a steep and safe angle.', h: 'Opposite over adjacent.' },
    uz: { p: 'Narvon oyogʻi devordan 1.0 m uzoqlikda, tepasi esa 4.0 m balandlikda tiralgan. U yer bilan qanday burchak hosil qiladi?', s: ['tan θ = balandlik / uzoqlik', 'tan θ = 4.0 / 1.0 = 4', 'θ = 75.96°'], e: '1 ga 4 qoidasi taxminan 76° beradi — tik va xavfsiz burchak.', h: 'Qarama-qarshi katet / yopishgan katet.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for analysing a ladder against a smooth wall in order.', items: ['Draw the weight, the wall push, the ground’s normal force and friction', 'Vertically: normal force = total weight', 'Take moments about the foot to find the wall push', 'Horizontally: friction = wall push', 'Check friction ≤ μ × normal force'], e: 'Three equilibrium equations give the three unknowns; the last check tells you whether the ladder is safe.', h: 'Diagram, then the three equations, then the safety check.' },
    uz: { p: 'Silliq devorga suyangan narvonni tahlil qilish bosqichlarini tartiblang.', items: ['Ogʻirlik, devor itarishi, yerning normal kuchi va ishqalanishni chizish', 'Vertikal boʻyicha: normal kuch = umumiy ogʻirlik', 'Devor itarishini topish uchun momentlarni oyoqqa nisbatan olish', 'Gorizontal boʻyicha: ishqalanish = devor itarishi', 'Ishqalanish ≤ μ × normal kuch ekanini tekshirish'], e: 'Uchta muvozanat tenglamasi uchta nomaʼlumni beradi; oxirgi tekshiruv narvon xavfsizmi-yoʻqmi aytadi.', h: 'Chizma, soʻng uch tenglama, soʻng xavfsizlik tekshiruvi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A person climbs a ladder. As they go higher, what happens to the friction needed at the foot?', o: ['It increases, because their weight’s moment about the foot grows', 'It decreases', 'It stays the same', 'It falls to zero at the top'], e: 'Higher up, the climber is further out horizontally from the foot, so the wall must push harder — and friction must match. Ladders often slip when someone is near the top.', h: 'Moments about the foot.' },
    uz: { p: 'Odam narvonga chiqmoqda. U yuqoriga koʻtarilgan sari oyoqda kerakli ishqalanishga nima boʻladi?', o: ['Ortadi, chunki uning ogʻirligining oyoqqa nisbatan momenti ortadi', 'Kamayadi', 'Oʻzgarmaydi', 'Tepada nolga tushadi'], e: 'Yuqoriroqda odam oyoqdan gorizontal boʻyicha uzoqroqda, shuning uchun devor kuchliroq itarishi — va ishqalanish unga tenglashishi kerak. Narvonlar koʻpincha kimdir tepaga yaqin boʻlganda sirpanadi.', h: 'Oyoqqa nisbatan momentlar.' },
  },
  {
    t: 'num', a: 300, u: 'N', d: 3,
    en: { p: 'A 5.0 m ladder of weight 200 N leans against a smooth wall with its foot 3.0 m out and its top 4.0 m up. A 600 N person stands 2.5 m up the ladder (halfway). What is the wall push?', s: ['Ladder and person both act at the middle, 1.5 m out horizontally: 800 N in total', 'Moments about the foot: R × 4.0 = 800 × 1.5', 'R = 300 N'], e: 'If the person climbed to the top (3.0 m out), the wall push would rise to 525 N — so the foot would need much more friction.', h: 'Use horizontal distances for the weights and the height for the wall push.' },
    uz: { p: '200 N ogʻirlikdagi 5.0 m narvon silliq devorga suyangan, oyogʻi 3.0 m tashqarida, tepasi 4.0 m balandda. 600 N li odam narvon boʻylab 2.5 m yuqorida (oʻrtasida) turibdi. Devor itarishi qancha?', s: ['Narvon ham, odam ham oʻrtada, gorizontal boʻyicha 1.5 m tashqarida taʼsir etadi: jami 800 N', 'Oyoqqa nisbatan momentlar: R × 4.0 = 800 × 1.5', 'R = 300 N'], e: 'Agar odam tepaga chiqsa (3.0 m tashqarida), devor itarishi 525 N gacha ortardi — shuning uchun oyoqqa ancha koʻp ishqalanish kerak boʻlardi.', h: 'Ogʻirliklar uchun gorizontal masofalardan, devor itarishi uchun balandlikdan foydalaning.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a 200 N ladder at 45° against a smooth wall. Which line is wrong?', lines: ['The ground’s normal force is 200 N', 'Moments about the foot give a wall push of 100 N', 'So the friction at the foot is 200 N', 'The ladder is safe if μ is at least 0.5'], e: 'Friction must balance the wall push, the only other horizontal force: 100 N, not 200 N.', h: 'Which force does friction balance?' },
    uz: { p: 'Oʻquvchi silliq devorga 45° burchak ostida suyangan 200 N narvonni tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Yerning normal kuchi 200 N', 'Oyoqqa nisbatan momentlar devor itarishini 100 N deb beradi', 'Demak oyoqdagi ishqalanish 200 N', 'μ kamida 0.5 boʻlsa, narvon xavfsiz'], e: 'Ishqalanish yagona boshqa gorizontal kuch — devor itarishini muvozanatlashi kerak: 200 N emas, 100 N.', h: 'Ishqalanish qaysi kuchni muvozanatlaydi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A uniform 200 N ladder leans on a smooth wall. Match each angle to the ground with the wall push R = W / (2 tan θ).', pairs: [['45°', '100 N'], ['60°', '57.7 N'], ['30°', '173 N'], ['76°', '25 N']], e: 'The shallower the ladder, the harder it pushes on the wall — and the more friction it needs.', h: 'Use R = 200 / (2 tan θ).' },
    uz: { p: 'Bir jinsli 200 N narvon silliq devorga suyangan. Yerga nisbatan har bir burchakni devor itarishi R = W / (2 tan θ) bilan moslang.', pairs: [['45°', '100 N'], ['60°', '57.7 N'], ['30°', '173 N'], ['76°', '25 N']], e: 'Narvon qanchalik qiya boʻlsa, devorni shunchalik kuchli itaradi — va shunchalik koʻp ishqalanish talab qiladi.', h: 'R = 200 / (2 tan θ) dan foydalaning.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A heavier ladder at the same angle needs a larger coefficient of friction to stay put.', e: 'False. Doubling the weight doubles both the friction needed and the normal force, so the ratio μ = 1/(2 tan θ) is unchanged.', h: 'Does the weight cancel?' },
    uz: { p: 'Bir xil burchakdagi ogʻirroq narvonga joyida turish uchun kattaroq ishqalanish koeffitsienti kerak.', e: 'Notoʻgʻri. Ogʻirlikni ikki baravar oshirish kerakli ishqalanishni ham, normal kuchni ham ikki baravar oshiradi, shuning uchun μ = 1/(2 tan θ) nisbati oʻzgarmaydi.', h: 'Ogʻirlik qisqaradimi?' },
  },
  {
    t: 'fill', a: 0.5, d: 2,
    en: { p: 'Complete the sentence.', sen: 'A uniform ladder on its own at 45° against a smooth wall needs a coefficient of friction of at least ___ at its foot.', e: 'μ = 1 / (2 tan 45°) = 1 / 2 = 0.5.', h: 'μ = 1 / (2 tan θ).' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Silliq devorga 45° da suyangan bir jinsli narvonning oyogʻida ishqalanish koeffitsienti kamida ___ boʻlishi kerak.', e: 'μ = 1 / (2 tan 45°) = 1 / 2 = 0.5.', h: 'μ = 1 / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do ladders have rubber feet?', o: ['Rubber increases μ with the ground, providing the friction needed to stop the foot slipping out', 'Rubber makes the ladder lighter', 'Rubber pushes against the wall', 'Rubber stops the ladder bending'], e: 'Rubber on dry floors gives μ around 0.8, far more than bare metal, so the foot can supply the friction the wall push demands.', h: 'Which force stops the foot sliding out?' },
    uz: { p: 'Nima uchun narvonlarning oyoqlari rezinadan?', o: ['Rezina yer bilan μ ni oshirib, oyoqning sirpanib chiqishini toʻxtatish uchun kerakli ishqalanishni beradi', 'Rezina narvonni yengillashtiradi', 'Rezina devorni itaradi', 'Rezina narvonning egilishini toʻxtatadi'], e: 'Quruq poldagi rezina taxminan 0.8 μ beradi, bu yalang metalldan ancha koʻp, shuning uchun oyoq devor itarishi talab qiladigan ishqalanishni bera oladi.', h: 'Oyoqning sirpanib chiqishini qaysi kuch toʻxtatadi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A helper stands on the bottom rung of a ladder while someone climbs. Why does this help?', o: ['It increases the normal force at the foot, raising the maximum friction available', 'It reduces the wall push', 'It makes the ladder steeper', 'It removes the need for friction'], e: 'Extra weight at the foot adds to N without adding much moment about the foot, so μN grows while the friction needed barely changes.', h: 'F_max = μN.' },
    uz: { p: 'Kimdir narvonga chiqayotganda yordamchi uning pastki pogʻonasida turadi. Bu nima uchun yordam beradi?', o: ['U oyoqdagi normal kuchni oshirib, mavjud eng katta ishqalanishni oshiradi', 'U devor itarishini kamaytiradi', 'U narvonni tikroq qiladi', 'U ishqalanishga ehtiyojni yoʻqotadi'], e: 'Oyoqdagi qoʻshimcha ogʻirlik oyoqqa nisbatan deyarli moment qoʻshmasdan N ga qoʻshiladi, shuning uchun μN ortadi, kerakli ishqalanish esa deyarli oʻzgarmaydi.', h: 'F_max = μN.' },
  },
  {
    t: 'num', a: 173, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A uniform 200 N ladder leans at 30° to the ground against a smooth wall. What is the wall push? (tan 30° = 0.577)', s: ['R = W / (2 tan θ)', '= 200 / (2 × 0.577) = 200 / 1.155', '= 173 N'], e: 'At this shallow angle the foot needs μ ≥ 173 / 200 = 0.87 — few surfaces can manage that safely.', h: 'R = W / (2 tan θ).' },
    uz: { p: 'Bir jinsli 200 N narvon silliq devorga yerga 30° burchak ostida suyangan. Devor itarishi qancha? (tan 30° = 0.577)', s: ['R = W / (2 tan θ)', '= 200 / (2 × 0.577) = 200 / 1.155', '= 173 N'], e: 'Bu qiya burchakda oyoqqa μ ≥ 173 / 200 = 0.87 kerak — buni xavfsiz taʼminlay oladigan sirtlar kam.', h: 'R = W / (2 tan θ).' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If the wall is rough as well as the ground, friction at the top of the ladder also helps to hold it up.', e: 'True. A rough wall can push horizontally and also grip upwards, sharing the load and reducing the friction needed at the foot.', h: 'What extra force can a rough wall provide?' },
    uz: { p: 'Agar yer bilan birga devor ham gʻadir-budir boʻlsa, narvon tepasidagi ishqalanish ham uni ushlab turishga yordam beradi.', e: 'Toʻgʻri. Gʻadir-budir devor gorizontal itarishi va yuqoriga ushlab turishi ham mumkin, bu yukni boʻlishadi va oyoqda kerakli ishqalanishni kamaytiradi.', h: 'Gʻadir-budir devor qanday qoʻshimcha kuch bera oladi?' },
  },
  {
    t: 'num', a: 0.29, u: '', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a model ladder (a metre rule) leans against a smooth vertical board. You slowly move its foot outwards on a bench; it slips when the angle to the bench falls to 60°. What is μ between the rule and the bench? (tan 60° = 1.732)', s: ['On the point of slipping: μ = 1 / (2 tan θ)', 'μ = 1 / (2 × 1.732) = 1 / 3.464', 'μ = 0.29'], e: 'The model ladder measures μ directly. Repeat a few times and check with a tilting-board measurement of μ for the same surfaces.', h: 'At the point of slipping, friction is at its limit.' },
    uz: { p: 'Amaliy: narvon modeli (metrli chizgʻich) silliq vertikal taxtaga suyangan. Uning oyogʻini skameyka boʻylab sekin tashqariga surasiz; skameykaga nisbatan burchak 60° ga tushganda u sirpanadi. Chizgʻich va skameyka orasidagi μ qancha? (tan 60° = 1.732)', s: ['Sirpanish arafasida: μ = 1 / (2 tan θ)', 'μ = 1 / (2 × 1.732) = 1 / 3.464', 'μ = 0.29'], e: 'Narvon modeli μ ni bevosita oʻlchaydi. Bir necha marta takrorlang va oʻsha sirtlar uchun ogʻdiriladigan taxtada μ ni oʻlchab tekshiring.', h: 'Sirpanish arafasida ishqalanish chegarasida.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you tape a 200 g mass to the top end of your model ladder. At what angle do you expect it to slip now, compared with before?', o: ['At a steeper angle, because the mass high up increases the friction needed', 'At a shallower angle', 'At the same angle', 'It will never slip'], e: 'Mass near the top has a big moment about the foot, raising the wall push and the friction needed relative to N, so slipping starts sooner as you move the foot out.', h: 'Think about the climber near the top.' },
    uz: { p: 'Amaliy: narvon modelingizning yuqori uchiga 200 g massa yopishtirasiz. Endi u oldingiga nisbatan qanday burchakda sirpanadi deb kutasiz?', o: ['Tikroq burchakda, chunki yuqoridagi massa kerakli ishqalanishni oshiradi', 'Qiyaroq burchakda', 'Xuddi shu burchakda', 'U hech qachon sirpanmaydi'], e: 'Tepaga yaqin massa oyoqqa nisbatan katta momentga ega, u N ga nisbatan devor itarishi va kerakli ishqalanishni oshiradi, shuning uchun oyoqni tashqariga surganingizda sirpanish ertaroq boshlanadi.', h: 'Tepaga yaqin turgan odamni eslang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which ladder position is safest?', o: ['Steep, with rubber feet on a dry floor', 'Shallow, on a polished floor', 'Shallow, with metal feet on ice', 'Steep, on a wet tiled floor'], e: 'A steep angle reduces the friction needed; rubber on a dry floor provides plenty.', h: 'Little friction needed, lots available.' },
    uz: { p: 'Narvonning qaysi holati eng xavfsiz?', o: ['Tik, quruq polda rezina oyoqlar bilan', 'Qiya, silliqlangan polda', 'Qiya, muzda metall oyoqlar bilan', 'Tik, hoʻl kafel polda'], e: 'Tik burchak kerakli ishqalanishni kamaytiradi; quruq poldagi rezina esa yetarlicha ishqalanish beradi.', h: 'Kam ishqalanish kerak, koʻp ishqalanish mavjud.' },
  },
  {
    t: 'num', a: 800, u: 'N', d: 2,
    en: { p: 'A 200 N ladder leans on a smooth wall with an 600 N person on it. What is the normal force from the ground?', s: ['The ground gives the only upward force', 'N = 200 + 600', 'N = 800 N'], e: 'Wherever the person stands, the ground carries the full weight because the smooth wall only pushes sideways.', h: 'Vertical balance.' },
    uz: { p: '200 N narvon silliq devorga suyangan, unda 600 N li odam bor. Yerning normal kuchi qancha?', s: ['Yer yagona yuqoriga kuchni beradi', 'N = 200 + 600', 'N = 800 N'], e: 'Odam qayerda turishidan qatʼi nazar, yer butun ogʻirlikni koʻtaradi, chunki silliq devor faqat yon tomonga itaradi.', h: 'Vertikal muvozanat.' },
  },
]);

export const sLadder: Lesson = {
  id: 's-ladder',
  title: 'Ladders',
  tagline: 'Why ladders slip at the bottom, not the top',
  level: 3,
  hook: 'A ladder stands safely when someone is on the first rung, then suddenly skids out when they reach the top. Nothing about the floor changed. What did?',
  teaser: 'Next time: a rod hinged to a wall and held up by a cable.',
  concepts: [
    { heading: 'Four forces', body: 'A ladder against a **smooth** wall on **rough** ground has four forces: its **weight** at the middle, a **horizontal push R** from the wall, an upward **normal force N** from the ground and **friction F** at the foot.' },
    { heading: 'Three equations', body: 'Vertically: **N = total weight**. Horizontally: **F = R**. Moments about the **foot** (where N and F act) give R: for a uniform ladder alone at angle θ to the ground, **R = W / (2 tan θ)**.' },
    { heading: 'Will it slip?', body: 'The foot holds if the friction needed is no more than the limit: **F ≤ μN**. For a uniform ladder alone this means **μ ≥ 1 / (2 tan θ)** — independent of its weight. A 45° ladder needs μ ≥ 0.5; at 76° only about 0.13.' },
    { heading: 'Climbing up', body: 'A climber high up is far out horizontally from the foot, so their weight has a large moment: **R and F grow** as they climb. Shallow angles and slippery floors are the danger; steep angles, rubber feet and a helper on the bottom rung help.' },
  ],
  formulas: [
    {
      name: 'Wall push on a uniform ladder',
      expr: 'R = W / (2 tan θ)',
      vars: [
        { sym: 'R', meaning: 'horizontal push from the smooth wall', unit: 'N' },
        { sym: 'W', meaning: 'weight of the ladder (acting at its middle)', unit: 'N' },
        { sym: 'θ', meaning: 'angle of the ladder to the ground', unit: '°' },
      ],
      note: 'From moments about the foot. Friction at the foot F = R; it holds if F ≤ μN with N = W.',
    },
  ],
  visual: { kind: 'lever', caption: 'Torque is the turning effect: the same force gives more torque further from the pivot. For a ladder, the pivot is the foot, and the weight’s turning effect grows as it moves out.' },
  worked: {
    title: 'A ladder at 45°',
    steps: ['A uniform 4.0 m ladder weighing 200 N leans at 45° on a smooth wall', 'Moments about the foot: R × 4.0 sin 45° = 200 × 2.0 cos 45°, so R = 100 N', 'Friction F = R = 100 N; normal force N = 200 N', 'It stays put only if μ ≥ 100 / 200 = 0.5'],
  },
  objectives: ['Identify the four forces on a ladder against a smooth wall', 'Use moments about the foot and force balance to find the wall push and friction', 'Decide whether a ladder will slip, and explain why climbing higher is riskier'],
  realWorld: 'The “1 out for every 4 up” rule in ladder safety guides puts ladders at about 76°, where the friction needed is small enough for ordinary floors.',
  questions: ladderQs.questions,
  review: ['Forces: weight, wall push, ground normal force, friction.', 'N = total weight; F = R; moments about the foot give R.', 'Uniform ladder alone: R = W / (2 tan θ), needs μ ≥ 1 / (2 tan θ).', 'Shallow angles and high climbers need more friction.'],
};

export const sLadderUz: LessonPack = {
  c: [
    ['Toʻrtta kuch', '**Silliq** devorga suyangan va **gʻadir-budir** yerda turgan narvonga toʻrtta kuch taʼsir etadi: oʻrtadagi **ogʻirligi**, devorning **gorizontal itarishi R**, yerning yuqoriga **normal kuchi N** va oyoqdagi **ishqalanish F**.'],
    ['Uchta tenglama', 'Vertikal boʻyicha: **N = umumiy ogʻirlik**. Gorizontal boʻyicha: **F = R**. **Oyoqqa** (N va F taʼsir etadigan joyga) nisbatan momentlar R ni beradi: yerga θ burchak ostidagi yolgʻiz bir jinsli narvon uchun **R = W / (2 tan θ)**.'],
    ['U sirpanadimi?', 'Kerakli ishqalanish chegaradan oshmasa, oyoq ushlab turadi: **F ≤ μN**. Yolgʻiz bir jinsli narvon uchun bu **μ ≥ 1 / (2 tan θ)** degani — uning ogʻirligiga bogʻliq emas. 45° dagi narvonga μ ≥ 0.5 kerak; 76° da esa atigi taxminan 0.13.'],
    ['Yuqoriga chiqish', 'Balanddagi odam oyoqdan gorizontal boʻyicha uzoqda, shuning uchun uning ogʻirligi katta momentga ega: u chiqqan sari **R va F ortadi**. Xavf — qiya burchaklar va sirpanchiq pollar; tik burchaklar, rezina oyoqlar va pastki pogʻonadagi yordamchi yordam beradi.'],
  ],
  f: [{ n: 'Bir jinsli narvonga devor itarishi', v: ['silliq devorning gorizontal itarishi', 'narvon ogʻirligi (oʻrtasida taʼsir etadi)', 'narvonning yerga nisbatan burchagi'], note: 'Oyoqqa nisbatan momentlardan. Oyoqdagi ishqalanish F = R; N = W boʻlganda F ≤ μN boʻlsa, u ushlab turadi.' }],
  cap: 'Moment — aylantiruvchi taʼsir: bir xil kuch tayanch nuqtadan uzoqroqda kattaroq moment beradi. Narvon uchun tayanch nuqta — oyoq, ogʻirlik tashqariga siljigan sari uning aylantiruvchi taʼsiri ortadi.',
  w: { t: '45° dagi narvon', s: ['200 N ogʻirlikdagi bir jinsli 4.0 m narvon silliq devorga 45° da suyangan', 'Oyoqqa nisbatan momentlar: R × 4.0 sin 45° = 200 × 2.0 cos 45°, demak R = 100 N', 'Ishqalanish F = R = 100 N; normal kuch N = 200 N', 'U faqat μ ≥ 100 / 200 = 0.5 boʻlsa joyida qoladi'] },
  obj: ['Silliq devorga suyangan narvonga taʼsir etuvchi toʻrt kuchni aniqlash', 'Devor itarishi va ishqalanishni topish uchun oyoqqa nisbatan momentlar va kuchlar muvozanatidan foydalanish', 'Narvon sirpanishini aniqlash va nima uchun balandroq chiqish xavfliroq ekanini tushuntirish'],
  rw: 'Narvon xavfsizligi qoʻllanmalaridagi “har 4 yuqoriga 1 tashqariga” qoidasi narvonlarni taxminan 76° ga qoʻyadi, bu yerda kerakli ishqalanish oddiy pollar uchun yetarlicha kichik.',
  r: ['Kuchlar: ogʻirlik, devor itarishi, yerning normal kuchi, ishqalanish.', 'N = umumiy ogʻirlik; F = R; oyoqqa nisbatan momentlar R ni beradi.', 'Yolgʻiz bir jinsli narvon: R = W / (2 tan θ), μ ≥ 1 / (2 tan θ) kerak.', 'Qiya burchaklar va baland chiqqan odamlar koʻproq ishqalanish talab qiladi.'],
  hk: 'Narvon kimdir birinchi pogʻonada turganda xavfsiz turadi, u tepaga yetganda esa birdan sirpanib ketadi. Poldagi hech narsa oʻzgarmadi. Unda nima oʻzgardi?',
  tz: 'Keyingi safar: devorga ilgak bilan biriktirilgan va tros ushlab turgan sterjen.',
  q: ladderQs.uz,
};

// ─────────────────────────────── A Hinged Rod and a Cable ───────────────────────────────

const hingeQs = bank('s-hinged-rod', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A horizontal shop-sign arm is hinged to a wall at one end and held up by a sloping cable from its other end to the wall higher up. Which forces act on the arm?', o: ['Its weight, the cable tension, and a force from the hinge', 'Only its weight and the cable tension', 'Only the hinge force', 'Its weight and friction from the wall'], e: 'The cable pulls along itself; the hinge can push or pull in any direction to complete the balance.', h: 'Three contacts and forces: gravity, cable, hinge.' },
    uz: { p: 'Gorizontal doʻkon lavhasi tutqichi bir uchidan devorga ilgak bilan biriktirilgan va boshqa uchidan devorning yuqoriroq joyiga boradigan qiya tros bilan ushlab turiladi. Tutqichga qaysi kuchlar taʼsir etadi?', o: ['Uning ogʻirligi, tros tarangligi va ilgak kuchi', 'Faqat ogʻirligi va tros tarangligi', 'Faqat ilgak kuchi', 'Uning ogʻirligi va devor ishqalanishi'], e: 'Tros oʻzi boʻylab tortadi; ilgak muvozanatni toʻldirish uchun istalgan yoʻnalishda itarishi yoki tortishi mumkin.', h: 'Uch kuch: gravitatsiya, tros, ilgak.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Taking moments about the hinge removes the unknown hinge force from the equation.', e: 'True. The hinge force acts at the hinge, so its moment about the hinge is zero, whatever its direction.', h: 'Moment arm of a force through the pivot?' },
    uz: { p: 'Momentlarni ilgakka nisbatan olish nomaʼlum ilgak kuchini tenglamadan chiqarib tashlaydi.', e: 'Toʻgʻri. Ilgak kuchi ilgakda taʼsir etadi, shuning uchun uning yoʻnalishidan qatʼi nazar ilgakka nisbatan momenti nol.', h: 'Tayanch nuqta orqali oʻtgan kuchning yelkasi?' },
  },
  {
    t: 'num', a: 80, u: 'N', d: 2,
    en: { p: 'A uniform 40 N rod, 2.0 m long, is hinged to a wall and held horizontal by a vertical string at its far end. A 60 N lamp also hangs from that end. What is the tension in the string?', s: ['Moments about the hinge: T × 2.0 = 40 × 1.0 + 60 × 2.0', 'T × 2.0 = 40 + 120 = 160', 'T = 80 N'], e: 'The string carries the lamp plus half the rod: 60 + 20 = 80 N.', h: 'Moments about the hinge.' },
    uz: { p: '2.0 m uzunlikdagi bir jinsli 40 N sterjen devorga ilgak bilan biriktirilgan va uzoq uchidagi vertikal ip bilan gorizontal ushlab turiladi. Sterjen uchiga 60 N chiroq ham osilgan. Ipdagi taranglik qancha?', s: ['Ilgakka nisbatan momentlar: T × 2.0 = 40 × 1.0 + 60 × 2.0', 'T × 2.0 = 40 + 120 = 160', 'T = 80 N'], e: 'Ip chiroqni va sterjenning yarmini koʻtaradi: 60 + 20 = 80 N.', h: 'Ilgakka nisbatan momentlar.' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 2,
    en: { p: 'For that rod (40 N, vertical string carrying 80 N, 60 N lamp at the end), what vertical force does the hinge provide?', s: ['Up = down: 80 + V = 40 + 60', 'V = 100 − 80', 'V = 20 N upwards'], e: 'The hinge carries the other half of the rod’s weight.', h: 'Up = down.' },
    uz: { p: 'Oʻsha sterjen uchun (40 N, vertikal ip 80 N koʻtaradi, uchida 60 N chiroq) ilgak qanday vertikal kuch beradi?', s: ['Yuqoriga = pastga: 80 + V = 40 + 60', 'V = 100 − 80', 'V = 20 N yuqoriga'], e: 'Ilgak sterjen ogʻirligining qolgan yarmini koʻtaradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'When the cable slopes at angle θ above the rod, which part of its tension holds the rod up?', o: ['The vertical component, T sin θ', 'The horizontal component, T cos θ', 'All of T', 'None of it'], e: 'For a horizontal rod, the cable’s vertical component gives the moment about the hinge; the horizontal component pulls the rod into the wall.', h: 'Resolve the tension.' },
    uz: { p: 'Tros sterjen ustida θ burchak ostida qiya boʻlganda, uning tarangligining qaysi qismi sterjenni ushlab turadi?', o: ['Vertikal tashkil etuvchi, T sin θ', 'Gorizontal tashkil etuvchi, T cos θ', 'Butun T', 'Hech qaysi qismi'], e: 'Gorizontal sterjen uchun trosning vertikal tashkil etuvchisi ilgakka nisbatan moment beradi; gorizontal tashkil etuvchisi sterjenni devorga tortadi.', h: 'Taranglikni tashkil etuvchilarga ajrating.' },
  },
  {
    t: 'num', a: 160, u: 'N', d: 2,
    en: { p: 'A uniform 40 N rod, 2.0 m long, is hinged to a wall. A 60 N lamp hangs at its far end, where a cable at 30° above the rod holds it horizontal. What is the cable tension?', s: ['Moments about the hinge: T sin 30° × 2.0 = 40 × 1.0 + 60 × 2.0 = 160', 'T × 0.5 × 2.0 = 160', 'T = 160 N'], e: 'The sloping cable needs twice the tension of a vertical one, because only half of it (sin 30°) lifts.', h: 'Only T sin θ has a moment about the hinge.' },
    uz: { p: '2.0 m uzunlikdagi bir jinsli 40 N sterjen devorga ilgak bilan biriktirilgan. Uning uzoq uchida 60 N chiroq osilgan, u yerda sterjen ustida 30° burchak ostidagi tros uni gorizontal ushlab turadi. Tros tarangligi qancha?', s: ['Ilgakka nisbatan momentlar: T sin 30° × 2.0 = 40 × 1.0 + 60 × 2.0 = 160', 'T × 0.5 × 2.0 = 160', 'T = 160 N'], e: 'Qiya tros vertikalidan ikki baravar taranglik talab qiladi, chunki uning faqat yarmi (sin 30°) koʻtaradi.', h: 'Ilgakka nisbatan faqat T sin θ momentga ega.' },
  },
  {
    t: 'num', a: 138.6, u: 'N', d: 3, tol: 0.02,
    en: { p: 'For that rod (cable tension 160 N at 30°), what horizontal force does the hinge exert?', s: ['Horizontal balance: H = T cos 30°', 'H = 160 × 0.866', 'H = 138.6 N (pushing out from the wall)'], e: 'The cable pulls the rod towards the wall, so the wall pushes it back out through the hinge.', h: 'Balance the horizontal forces.' },
    uz: { p: 'Oʻsha sterjen uchun (30° dagi tros tarangligi 160 N) ilgak qanday gorizontal kuch bilan taʼsir etadi?', s: ['Gorizontal muvozanat: H = T cos 30°', 'H = 160 × 0.866', 'H = 138.6 N (devordan tashqariga itaradi)'], e: 'Tros sterjenni devorga tortadi, shuning uchun devor uni ilgak orqali tashqariga itaradi.', h: 'Gorizontal kuchlarni muvozanatlang.' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 3,
    en: { p: 'For the same rod (40 N rod, 60 N lamp, cable 160 N at 30°), what vertical force does the hinge provide?', s: ['Up = down: V + T sin 30° = 40 + 60', 'V + 80 = 100', 'V = 20 N upwards'], e: 'The cable’s vertical part (80 N) and the hinge (20 N) together hold up 100 N.', h: 'Use T sin 30° = 80 N.' },
    uz: { p: 'Oʻsha sterjen uchun (40 N sterjen, 60 N chiroq, 30° dagi 160 N tros) ilgak qanday vertikal kuch beradi?', s: ['Yuqoriga = pastga: V + T sin 30° = 40 + 60', 'V + 80 = 100', 'V = 20 N yuqoriga'], e: 'Trosning vertikal qismi (80 N) va ilgak (20 N) birgalikda 100 N ni ushlab turadi.', h: 'T sin 30° = 80 N dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'If the cable is attached to the wall at a lower point, so its angle with the rod gets smaller, what happens to the tension?', o: ['It increases, because sin θ is smaller', 'It decreases', 'It stays the same', 'It becomes zero'], e: 'The moment needed is fixed, so T sin θ must stay the same. A smaller angle needs a bigger tension — and a bigger push on the hinge.', h: 'T sin θ is fixed.' },
    uz: { p: 'Agar tros devorga pastroq nuqtada biriktirilsa va uning sterjen bilan burchagi kichiklashsa, tarangligiga nima boʻladi?', o: ['Ortadi, chunki sin θ kichikroq', 'Kamayadi', 'Oʻzgarmaydi', 'Nolga teng boʻladi'], e: 'Kerakli moment oʻzgarmas, shuning uchun T sin θ bir xil qolishi kerak. Kichikroq burchak kattaroq taranglik — va ilgakka kattaroq itarish talab qiladi.', h: 'T sin θ oʻzgarmas.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A rod needs a cable whose vertical component is 80 N. Match each cable angle above the rod with the tension.', pairs: [['90°', '80 N'], ['30°', '160 N'], ['45°', '113 N'], ['10°', '461 N']], e: 'T = 80 / sin θ: a nearly horizontal cable needs a huge tension.', h: 'T = 80 / sin θ.' },
    uz: { p: 'Sterjenga vertikal tashkil etuvchisi 80 N boʻlgan tros kerak. Trosning sterjen ustidagi har bir burchagini taranglik bilan moslang.', pairs: [['90°', '80 N'], ['30°', '160 N'], ['45°', '113 N'], ['10°', '461 N']], e: 'T = 80 / sin θ: deyarli gorizontal tros ulkan taranglik talab qiladi.', h: 'T = 80 / sin θ.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for solving a hinged rod held by a sloping cable in order.', items: ['Draw the rod’s weight, any loads, the cable tension and the hinge force', 'Take moments about the hinge to find the tension', 'Resolve the tension into horizontal and vertical parts', 'Balance horizontal forces to find the hinge’s horizontal force', 'Balance vertical forces to find the hinge’s vertical force'], e: 'One moment equation and two force equations give the three unknowns: T, H and V.', h: 'Moments first, then the two force balances.' },
    uz: { p: 'Qiya tros ushlab turgan ilgakli sterjen masalasini yechish bosqichlarini tartiblang.', items: ['Sterjen ogʻirligi, har qanday yuklar, tros tarangligi va ilgak kuchini chizish', 'Taranglikni topish uchun momentlarni ilgakka nisbatan olish', 'Taranglikni gorizontal va vertikal qismlarga ajratish', 'Ilgakning gorizontal kuchini topish uchun gorizontal kuchlarni muvozanatlash', 'Ilgakning vertikal kuchini topish uchun vertikal kuchlarni muvozanatlash'], e: 'Bitta moment tenglamasi va ikkita kuch tenglamasi uchta nomaʼlumni beradi: T, H va V.', h: 'Avval momentlar, soʻng ikki kuch muvozanati.' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student solves a 2.0 m, 50 N uniform rod hinged to a wall, with a cable from its end at 30° above it. Which line is wrong?', lines: ['Moments about the hinge: T sin 30° × 2.0 = 50 × 1.0', 'So T × 2.0 = 50 and T = 25 N', 'The tension’s horizontal part pushes the rod into the hinge', 'The hinge also gives a vertical force'], e: 'The sin 30° = 0.5 was dropped: T × 0.5 × 2.0 = 50 gives T = 50 N.', h: 'Where did sin 30° go?' },
    uz: { p: 'Oʻquvchi devorga ilgak bilan biriktirilgan, uchidan ustida 30° burchak ostidagi trosli 2.0 m, 50 N bir jinsli sterjen masalasini yechadi. Qaysi qator notoʻgʻri?', lines: ['Ilgakka nisbatan momentlar: T sin 30° × 2.0 = 50 × 1.0', 'Demak T × 2.0 = 50 va T = 25 N', 'Taranglikning gorizontal qismi sterjenni ilgakka itaradi', 'Ilgak vertikal kuch ham beradi'], e: 'sin 30° = 0.5 tushirib qoldirilgan: T × 0.5 × 2.0 = 50 dan T = 50 N.', h: 'sin 30° qayerga ketdi?' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2,
    en: { p: 'A uniform 50 N rod, 2.0 m long, is hinged to a wall and held horizontal by a cable from its far end at 30° above the rod. What is the cable tension?', s: ['T sin 30° × 2.0 = 50 × 1.0', 'T × 0.5 × 2.0 = 50', 'T = 50 N'], e: 'With no other load, the cable tension happens to equal the rod’s weight at 30°.', h: 'Moments about the hinge.' },
    uz: { p: '2.0 m uzunlikdagi bir jinsli 50 N sterjen devorga ilgak bilan biriktirilgan va uzoq uchidan sterjen ustida 30° burchak ostidagi tros bilan gorizontal ushlab turiladi. Tros tarangligi qancha?', s: ['T sin 30° × 2.0 = 50 × 1.0', 'T × 0.5 × 2.0 = 50', 'T = 50 N'], e: 'Boshqa yuk boʻlmaganda 30° da tros tarangligi tasodifan sterjen ogʻirligiga teng.', h: 'Ilgakka nisbatan momentlar.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The force on a hinge always acts along the rod.', e: 'False. In general the hinge force has both horizontal and vertical parts, so it points at an angle to the rod. It acts along the rod only in special cases (a light rod with no loads between its ends).', h: 'Did the example need a vertical hinge force?' },
    uz: { p: 'Ilgakka taʼsir etuvchi kuch doim sterjen boʻylab yoʻnalgan.', e: 'Notoʻgʻri. Umuman olganda ilgak kuchining ham gorizontal, ham vertikal qismi bor, shuning uchun u sterjenga burchak ostida yoʻnalgan. U faqat maxsus holatlarda (uchlari orasida yuk boʻlmagan yengil sterjen) sterjen boʻylab taʼsir etadi.', h: 'Misolda vertikal ilgak kuchi kerak boʻldimi?' },
  },
  {
    t: 'fill', a: 100, u: 'N', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A cable at 30° above a horizontal rod must lift 50 N at the rod’s end, so its tension is ___ N.', e: 'T sin 30° = 50, so T = 50 / 0.5 = 100 N.', h: 'T = vertical part ÷ sin θ.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Gorizontal sterjen ustida 30° burchak ostidagi tros sterjen uchida 50 N koʻtarishi kerak, demak uning tarangligi ___ N.', e: 'T sin 30° = 50, demak T = 50 / 0.5 = 100 N.', h: 'T = vertikal qism ÷ sin θ.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Three non-parallel forces keep a rod in equilibrium: its weight (at the centre), the cable tension and the hinge force. What must be true of their lines of action?', o: ['They all pass through a single point', 'They are all parallel', 'They all pass through the hinge', 'They all pass through the centre of mass'], e: 'If three non-parallel forces balance, they must meet at one point — otherwise one of them would have a moment about the meeting point of the other two. This gives the hinge force’s direction directly.', h: 'Three-force equilibrium.' },
    uz: { p: 'Uchta parallel boʻlmagan kuch sterjenni muvozanatda saqlaydi: uning ogʻirligi (markazda), tros tarangligi va ilgak kuchi. Ularning taʼsir chiziqlari haqida nima toʻgʻri boʻlishi kerak?', o: ['Ularning hammasi bitta nuqtadan oʻtadi', 'Ularning hammasi parallel', 'Ularning hammasi ilgakdan oʻtadi', 'Ularning hammasi massa markazidan oʻtadi'], e: 'Agar uchta parallel boʻlmagan kuch muvozanatlashsa, ular bitta nuqtada kesishishi kerak — aks holda ulardan biri qolgan ikkitasining kesishish nuqtasiga nisbatan momentga ega boʻlardi. Bu ilgak kuchi yoʻnalishini bevosita beradi.', h: 'Uch kuchli muvozanat.' },
  },
  {
    t: 'num', a: 120, u: 'N', d: 3,
    en: { p: 'A light 1.5 m bracket arm, hinged to a wall, holds a 72 N hanging basket at its end. A cable from the end runs up to the wall at 37° above the arm (sin 37° = 0.6). What is the tension?', s: ['Moments about the hinge: T sin 37° × 1.5 = 72 × 1.5', 'T × 0.6 = 72', 'T = 120 N'], e: 'With a light arm and the load at the cable’s end, the cable’s vertical part equals the load.', h: 'The 1.5 m cancels.' },
    uz: { p: 'Devorga ilgak bilan biriktirilgan yengil 1.5 m kronshteyn tutqichi uchida 72 N osma savatni ushlab turadi. Uchidan tros devorga tutqich ustida 37° burchak ostida boradi (sin 37° = 0.6). Taranglik qancha?', s: ['Ilgakka nisbatan momentlar: T sin 37° × 1.5 = 72 × 1.5', 'T × 0.6 = 72', 'T = 120 N'], e: 'Yengil tutqich va tros uchidagi yuk bilan trosning vertikal qismi yukka teng.', h: '1.5 m qisqaradi.' },
  },
  {
    t: 'num', a: 96, u: 'N', d: 3,
    en: { p: 'For that bracket (cable 120 N at 37°, cos 37° = 0.8), what horizontal force does the wall exert at the hinge?', s: ['H = T cos 37°', '= 120 × 0.8', '= 96 N'], e: 'The hinge pushes the arm away from the wall with 96 N while the cable pulls it in.', h: 'Horizontal balance.' },
    uz: { p: 'Oʻsha kronshteyn uchun (37° dagi 120 N tros, cos 37° = 0.8) devor ilgakda qanday gorizontal kuch bilan taʼsir etadi?', s: ['H = T cos 37°', '= 120 × 0.8', '= 96 N'], e: 'Tros tutqichni ichkariga tortar ekan, ilgak uni devordan 96 N bilan itaradi.', h: 'Gorizontal muvozanat.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are the bolts at the top of a wall-mounted bracket’s cable often the ones that fail?', o: ['They carry the full cable tension, which can be much larger than the load', 'They are always the smallest bolts', 'Gravity is stronger higher up', 'They carry no load at all'], e: 'A shallow cable angle multiplies the tension, and the top fixing must hold all of it.', h: 'Compare the tension with the load.' },
    uz: { p: 'Nima uchun devorga oʻrnatilgan kronshteyn trosining tepasidagi boltlar koʻpincha uziladi?', o: ['Ular toʻliq tros tarangligini koʻtaradi, u yukdan ancha katta boʻlishi mumkin', 'Ular doim eng kichik boltlar', 'Yuqorida gravitatsiya kuchliroq', 'Ular umuman yuk koʻtarmaydi'], e: 'Trosning kichik burchagi taranglikni koʻpaytiradi, tepadagi mahkamlagich esa uning hammasini ushlab turishi kerak.', h: 'Taranglikni yuk bilan solishtiring.' },
  },
  {
    t: 'num', a: 7, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a metre rule (weight 1.0 N) is hinged at its 0 cm end to a clamp stand. A newton-meter at its 100 cm end pulls at 30° above the rule to keep it level, with a 0.30 kg mass hung at the 100 cm mark. What should the newton-meter read? (g = 10 N/kg)', s: ['Moments about the hinge: T sin 30° × 1.0 = 1.0 × 0.50 + 3.0 × 1.0', 'T × 0.5 = 3.5', 'T = 7 N'], e: 'A vertical pull would need only 3.5 N; at 30° the newton-meter must pull twice as hard. Zero the newton-meter in the sloping position before you start.', h: 'Moments about the hinge.' },
    uz: { p: 'Amaliy: metrli chizgʻich (ogʻirligi 1.0 N) 0 sm uchida shtativga ilgak bilan biriktirilgan. 100 sm uchidagi dinamometr uni gorizontal ushlab turish uchun chizgʻich ustida 30° burchak ostida tortadi, 100 sm belgisiga 0.30 kg massa osilgan. Dinamometr nimani koʻrsatishi kerak? (g = 10 N/kg)', s: ['Ilgakka nisbatan momentlar: T sin 30° × 1.0 = 1.0 × 0.50 + 3.0 × 1.0', 'T × 0.5 = 3.5', 'T = 7 N'], e: 'Vertikal tortishga atigi 3.5 N kerak boʻlardi; 30° da dinamometr ikki baravar kuchliroq tortishi kerak. Boshlashdan oldin dinamometrni qiya holatda nolga sozlang.', h: 'Ilgakka nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you change the newton-meter angle from 30° to 60° above the rule, keeping it level. What happens to the reading?', o: ['It falls, because sin 60° is bigger than sin 30°', 'It rises', 'It stays the same', 'It doubles'], e: 'T sin θ must still provide the same moment, so T = moment / (L sin θ) falls from about 7 N to about 4 N.', h: 'T sin θ is fixed.' },
    uz: { p: 'Amaliy: chizgʻichni gorizontal ushlab turib, dinamometr burchagini chizgʻich ustida 30° dan 60° ga oʻzgartirasiz. Koʻrsatkichga nima boʻladi?', o: ['Kamayadi, chunki sin 60° sin 30° dan katta', 'Ortadi', 'Oʻzgarmaydi', 'Ikki baravar ortadi'], e: 'T sin θ hali ham bir xil momentni berishi kerak, shuning uchun T = moment / (L sin θ) taxminan 7 N dan taxminan 4 N ga kamayadi.', h: 'T sin θ oʻzgarmas.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which everyday structure is a hinged rod held by a cable?', o: ['A drawbridge being raised by chains', 'A ball rolling on the floor', 'A book on a shelf', 'A balloon on a string'], e: 'The bridge deck is hinged at the bank and held by chains running up to a tower — exactly this arrangement.', h: 'Hinge at one end, cable at the other.' },
    uz: { p: 'Qaysi kundalik inshoot tros ushlab turgan ilgakli sterjen hisoblanadi?', o: ['Zanjirlar bilan koʻtarilayotgan koʻtariluvchi koʻprik', 'Polda dumalayotgan shar', 'Tokchadagi kitob', 'Ipdagi havo shari'], e: 'Koʻprik qismi qirgʻoqda ilgak bilan biriktirilgan va minoraga boradigan zanjirlar bilan ushlab turiladi — aynan shu tuzilish.', h: 'Bir uchida ilgak, ikkinchisida tros.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A cable that is vertical needs less tension to support a rod than a sloping cable attached at the same point.', e: 'True. A vertical cable lifts with all of its tension (sin 90° = 1); a sloping one wastes part of it pulling the rod into the wall.', h: 'Compare sin 90° with sin of a smaller angle.' },
    uz: { p: 'Vertikal tros sterjenni ushlab turish uchun oʻsha nuqtaga biriktirilgan qiya trosdan kamroq taranglik talab qiladi.', e: 'Toʻgʻri. Vertikal tros butun tarangligi bilan koʻtaradi (sin 90° = 1); qiya tros uning bir qismini sterjenni devorga tortishga sarflaydi.', h: 'sin 90° ni kichikroq burchak sinusi bilan solishtiring.' },
  },
  {
    t: 'num', a: 60, u: 'N', d: 2,
    en: { p: 'A light 1.2 m arm is hinged to a wall and held level by a vertical rope at its end. A 60 N basket hangs from the end. What is the rope tension?', s: ['Moments about the hinge: T × 1.2 = 60 × 1.2', 'The arm is light, so nothing else has a moment', 'T = 60 N'], e: 'With a light arm and a vertical rope at the load, the rope simply carries the load and the hinge carries nothing.', h: 'Moments about the hinge.' },
    uz: { p: 'Yengil 1.2 m tutqich devorga ilgak bilan biriktirilgan va uchidagi vertikal arqon bilan gorizontal ushlab turiladi. Uchidan 60 N savat osilgan. Arqon tarangligi qancha?', s: ['Ilgakka nisbatan momentlar: T × 1.2 = 60 × 1.2', 'Tutqich yengil, shuning uchun boshqa hech narsa momentga ega emas', 'T = 60 N'], e: 'Yengil tutqich va yuk joyidagi vertikal arqon bilan arqon shunchaki yukni koʻtaradi, ilgak esa hech narsa koʻtarmaydi.', h: 'Ilgakka nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A strut pushing up from below can replace the cable on a shelf bracket. How does a strut differ from a cable?', o: ['A strut can push (it is in compression); a cable can only pull (it is in tension)', 'A strut can only pull', 'A strut carries no force', 'There is no difference'], e: 'Cables and ropes go slack if pushed. Struts are rigid, so they can push up from below — that is how many shelf brackets work.', h: 'Can you push with a rope?' },
    uz: { p: 'Tokcha kronshteynida trosni pastdan yuqoriga itaruvchi tirgak bilan almashtirish mumkin. Tirgak trosdan qanday farq qiladi?', o: ['Tirgak itara oladi (u siqilishda); tros faqat torta oladi (u choʻzilishda)', 'Tirgak faqat torta oladi', 'Tirgak hech qanday kuch koʻtarmaydi', 'Farqi yoʻq'], e: 'Troslar va arqonlar itarilsa, boʻshashib qoladi. Tirgaklar qattiq, shuning uchun ular pastdan yuqoriga itara oladi — koʻp tokcha kronshteynlari shunday ishlaydi.', h: 'Arqon bilan itara olasizmi?' },
  },
]);

export const sHingedRod: Lesson = {
  id: 's-hinged-rod',
  title: 'A Hinged Rod and a Cable',
  tagline: 'One moment equation, two force equations, three unknowns',
  level: 3,
  hook: 'A café sign hangs from an arm sticking out of a wall, held by a slanting wire. The sign weighs only 60 N, yet the wire may pull with more than 150 N. Where does the extra come from?',
  teaser: 'Next time: beams fixed at only one end — diving boards and balconies.',
  concepts: [
    { heading: 'Three forces', body: 'A rod hinged to a wall and held by a cable has three kinds of force: its **weight** (and any loads), the **cable tension T** along the cable, and a **hinge force** whose direction is not known in advance — treat it as a horizontal part **H** and a vertical part **V**.' },
    { heading: 'Moments about the hinge', body: 'The hinge force has no moment about the hinge, so taking moments there gives **T** at once. For a horizontal rod with the cable at θ above it, only **T sin θ** has a moment: **T sin θ × L = W × L/2 + P × L**.' },
    { heading: 'Then the hinge force', body: 'Horizontally: **H = T cos θ** — the cable pulls the rod into the wall and the hinge pushes back. Vertically: **V = W + P − T sin θ**. Three equations, three unknowns.' },
    { heading: 'Shallow cables pull hard', body: 'Because only T sin θ lifts, a cable at a **small angle** needs a **large tension** and pushes hard on the hinge. Designers keep cable angles reasonably steep.' },
  ],
  formulas: [
    {
      name: 'Cable tension on a hinged horizontal rod',
      expr: 'T = (W/2 + P) / sin θ',
      vars: [
        { sym: 'T', meaning: 'cable tension', unit: 'N' },
        { sym: 'W', meaning: 'weight of the uniform rod', unit: 'N' },
        { sym: 'P', meaning: 'load hung at the far end, where the cable is attached', unit: 'N' },
        { sym: 'θ', meaning: 'angle between the cable and the rod', unit: '°' },
      ],
      note: 'From moments about the hinge. The hinge force has parts H = T cos θ and V = W + P − T sin θ.',
    },
  ],
  visual: { kind: 'lever', caption: 'A force close to the pivot must be large to balance a smaller force far away; a sloping cable acts like a force applied at less than a right angle.' },
  worked: {
    title: 'A sign on a bracket',
    steps: ['A uniform 40 N rod, 2.0 m long, is hinged to a wall; a 60 N sign hangs at its end; the cable is at 30° above the rod', 'Moments about the hinge: T × 0.5 × 2.0 = 40 × 1.0 + 60 × 2.0, so T = 160 N', 'Horizontal: H = 160 × cos 30° ≈ 139 N', 'Vertical: V = 40 + 60 − 160 × 0.5 = 20 N upwards'],
  },
  objectives: ['Draw the forces on a hinged rod supported by a cable', 'Take moments about the hinge to find the cable tension', 'Use force balance to find the horizontal and vertical hinge forces'],
  realWorld: 'Shop signs, hanging baskets, drawbridges and cantilevered canopies are all designed this way: engineers size the cable and the wall fixings from these three equations.',
  questions: hingeQs.questions,
  review: ['Moments about the hinge remove the unknown hinge force.', 'Only T sin θ lifts a horizontal rod.', 'Hinge force: H = T cos θ, V = total weight − T sin θ.', 'A shallow cable needs a large tension.'],
};

export const sHingedRodUz: LessonPack = {
  c: [
    ['Uch xil kuch', 'Devorga ilgak bilan biriktirilgan va tros ushlab turgan sterjenga uch xil kuch taʼsir etadi: uning **ogʻirligi** (va har qanday yuklar), tros boʻylab **tros tarangligi T** va yoʻnalishi oldindan nomaʼlum **ilgak kuchi** — uni gorizontal **H** va vertikal **V** qismga ajrating.'],
    ['Ilgakka nisbatan momentlar', 'Ilgak kuchining ilgakka nisbatan momenti yoʻq, shuning uchun momentlarni u yerda olish darhol **T** ni beradi. Tros ustida θ burchak ostida boʻlgan gorizontal sterjen uchun faqat **T sin θ** momentga ega: **T sin θ × L = W × L/2 + P × L**.'],
    ['Soʻng ilgak kuchi', 'Gorizontal boʻyicha: **H = T cos θ** — tros sterjenni devorga tortadi va ilgak orqaga itaradi. Vertikal boʻyicha: **V = W + P − T sin θ**. Uch tenglama, uch nomaʼlum.'],
    ['Qiya troslar kuchli tortadi', 'Faqat T sin θ koʻtargani uchun **kichik burchak**dagi tros **katta taranglik** talab qiladi va ilgakni kuchli itaradi. Loyihachilar tros burchaklarini yetarlicha tik saqlaydi.'],
  ],
  f: [{ n: 'Ilgakli gorizontal sterjendagi tros tarangligi', v: ['tros tarangligi', 'bir jinsli sterjen ogʻirligi', 'tros biriktirilgan uzoq uchdagi yuk', 'tros va sterjen orasidagi burchak'], note: 'Ilgakka nisbatan momentlardan. Ilgak kuchining qismlari H = T cos θ va V = W + P − T sin θ.' }],
  cap: 'Tayanch nuqtaga yaqin kuch uzoqdagi kichikroq kuchni muvozanatlash uchun katta boʻlishi kerak; qiya tros toʻgʻri burchakdan kichik burchak ostida qoʻyilgan kuch kabi taʼsir etadi.',
  w: { t: 'Kronshteyndagi lavha', s: ['2.0 m uzunlikdagi bir jinsli 40 N sterjen devorga ilgak bilan biriktirilgan; uchida 60 N lavha osilgan; tros sterjen ustida 30° da', 'Ilgakka nisbatan momentlar: T × 0.5 × 2.0 = 40 × 1.0 + 60 × 2.0, demak T = 160 N', 'Gorizontal: H = 160 × cos 30° ≈ 139 N', 'Vertikal: V = 40 + 60 − 160 × 0.5 = 20 N yuqoriga'] },
  obj: ['Tros ushlab turgan ilgakli sterjenga taʼsir etuvchi kuchlarni chizish', 'Tros tarangligini topish uchun momentlarni ilgakka nisbatan olish', 'Ilgakning gorizontal va vertikal kuchlarini topish uchun kuchlar muvozanatidan foydalanish'],
  rw: 'Doʻkon lavhalari, osma savatlar, koʻtariluvchi koʻpriklar va konsol soyabonlar shunday loyihalanadi: muhandislar tros va devor mahkamlagichlarini shu uch tenglamadan tanlaydi.',
  r: ['Ilgakka nisbatan momentlar nomaʼlum ilgak kuchini yoʻqotadi.', 'Gorizontal sterjenni faqat T sin θ koʻtaradi.', 'Ilgak kuchi: H = T cos θ, V = umumiy ogʻirlik − T sin θ.', 'Qiya tros katta taranglik talab qiladi.'],
  hk: 'Kafe lavhasi devordan chiqib turgan tutqichda osilgan va qiya sim bilan ushlab turiladi. Lavha atigi 60 N, lekin sim 150 N dan koʻp kuch bilan tortishi mumkin. Qoʻshimchasi qayerdan keladi?',
  tz: 'Keyingi safar: faqat bir uchidan mahkamlangan toʻsinlar — sakrash taxtalari va balkonlar.',
  q: hingeQs.uz,
};

// ─────────────────────────────── Cantilevers ───────────────────────────────

const cantQs = bank('s-cantilever', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a cantilever?', o: ['A beam fixed firmly at one end only, with the other end free', 'A beam resting on two supports', 'A cable holding up a bridge', 'A hinge that lets a beam rotate'], e: 'Diving boards, balconies, shelves on hidden brackets and aircraft wings are cantilevers: rigidly built in at one end.', h: 'One fixed end, one free end.' },
    uz: { p: 'Konsol nima?', o: ['Faqat bir uchidan mahkam oʻrnatilgan, ikkinchi uchi erkin toʻsin', 'Ikki tayanchda turgan toʻsin', 'Koʻprikni ushlab turgan tros', 'Toʻsinga aylanishga imkon beruvchi ilgak'], e: 'Sakrash taxtalari, balkonlar, yashirin kronshteynli tokchalar va samolyot qanotlari — konsollar: bir uchidan qattiq oʻrnatilgan.', h: 'Bir uchi mahkam, bir uchi erkin.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The fixing at the wall of a cantilever must provide both an upward force and a turning effect (a moment).', e: 'True. With no other support, the wall must hold the beam up AND stop it rotating downwards — unlike a simple hinge, which provides no moment.', h: 'What stops a balcony rotating about its wall edge?' },
    uz: { p: 'Konsolning devordagi mahkamlagichi ham yuqoriga kuch, ham aylantiruvchi taʼsir (moment) berishi kerak.', e: 'Toʻgʻri. Boshqa tayanch boʻlmagani uchun devor toʻsinni ushlab turishi VA uni pastga aylanishdan saqlashi kerak — hech qanday moment bermaydigan oddiy ilgakdan farqli ravishda.', h: 'Balkonni devor cheti atrofida aylanishdan nima saqlaydi?' },
  },
  {
    t: 'num', a: 1800, u: 'N·m', d: 2,
    en: { p: 'A 600 N diver stands at the end of a light 3.0 m diving board fixed at the other end. What moment must the fixing provide?', s: ['M = load × distance from the fixing', 'M = 600 × 3.0', 'M = 1800 N·m'], e: 'The fixing must resist a 1800 N·m turning effect as well as supporting 600 N.', h: 'Moment about the fixed end.' },
    uz: { p: '600 N li sakrovchi ikkinchi uchidan mahkamlangan yengil 3.0 m sakrash taxtasining uchida turibdi. Mahkamlagich qanday moment berishi kerak?', s: ['M = yuk × mahkamlagichdan masofa', 'M = 600 × 3.0', 'M = 1800 N·m'], e: 'Mahkamlagich 600 N ni koʻtarish bilan birga 1800 N·m aylantiruvchi taʼsirga qarshilik koʻrsatishi kerak.', h: 'Mahkamlangan uchga nisbatan moment.' },
  },
  {
    t: 'num', a: 2250, u: 'N·m', d: 2,
    en: { p: 'The diving board is not light: it weighs 300 N, acting at its middle. With the 600 N diver at the 3.0 m end, what moment must the fixing provide?', s: ['M = 600 × 3.0 + 300 × 1.5', '= 1800 + 450', '= 2250 N·m'], e: 'The board’s own weight adds 450 N·m, acting at half its length.', h: 'Add the board’s moment at its centre.' },
    uz: { p: 'Sakrash taxtasi yengil emas: u 300 N, oʻrtasida taʼsir etadi. 3.0 m uchida 600 N sakrovchi bilan mahkamlagich qanday moment berishi kerak?', s: ['M = 600 × 3.0 + 300 × 1.5', '= 1800 + 450', '= 2250 N·m'], e: 'Taxtaning oʻz ogʻirligi uzunligining yarmida taʼsir etib, 450 N·m qoʻshadi.', h: 'Taxtaning markazidagi momentini qoʻshing.' },
  },
  {
    t: 'num', a: 900, u: 'N', d: 2,
    en: { p: 'For that diving board (300 N board, 600 N diver), what upward force must the fixing provide?', s: ['Up = down', 'F = 300 + 600', 'F = 900 N'], e: 'The fixing supplies both 900 N upwards and a 2250 N·m moment.', h: 'Vertical balance.' },
    uz: { p: 'Oʻsha sakrash taxtasi uchun (300 N taxta, 600 N sakrovchi) mahkamlagich qanday yuqoriga kuch berishi kerak?', s: ['Yuqoriga = pastga', 'F = 300 + 600', 'F = 900 N'], e: 'Mahkamlagich ham yuqoriga 900 N, ham 2250 N·m moment beradi.', h: 'Vertikal muvozanat.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where is the bending moment in a cantilever largest?', o: ['At the fixed end', 'At the free end', 'In the middle', 'It is the same everywhere'], e: 'At the wall, every load is at its greatest distance, so the moment there is the largest. That is why cantilevers are often deepest at the root, like aircraft wings.', h: 'Which point is furthest from all the loads?' },
    uz: { p: 'Konsolda egilish momenti qayerda eng katta?', o: ['Mahkamlangan uchida', 'Erkin uchida', 'Oʻrtasida', 'Hamma joyda bir xil'], e: 'Devorda har bir yuk eng katta masofada, shuning uchun u yerdagi moment eng katta. Shuning uchun konsollar, samolyot qanotlari kabi, koʻpincha ildizida eng qalin boʻladi.', h: 'Qaysi nuqta barcha yuklardan eng uzoq?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A load at the free end of a cantilever produces a bigger moment at the wall than the same load halfway along.', e: 'True. Moment = load × distance; twice the distance gives twice the moment.', h: 'M = F × d.' },
    uz: { p: 'Konsolning erkin uchidagi yuk devorda oʻsha yukning oʻrtadagisidan kattaroq moment hosil qiladi.', e: 'Toʻgʻri. Moment = yuk × masofa; ikki baravar masofa ikki baravar moment beradi.', h: 'M = F × d.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A shelf is held by a bracket screwed to a wall with two screws, one above the other. Which screw is pulled hardest out of the wall?', o: ['The top screw', 'The bottom screw', 'Both equally', 'Neither: screws are only pushed'], e: 'The load tries to rotate the bracket downward about its bottom edge, so the top screw is pulled out of the wall while the bottom of the bracket presses in.', h: 'Which way would the bracket rotate?' },
    uz: { p: 'Tokcha devorga bir-birining ustida joylashgan ikki vint bilan buralgan kronshteynda turibdi. Qaysi vint devordan eng kuchli tortib chiqariladi?', o: ['Yuqoridagi vint', 'Pastdagi vint', 'Ikkalasi teng', 'Hech biri: vintlar faqat itariladi'], e: 'Yuk kronshteynni pastki cheti atrofida pastga aylantirishga harakat qiladi, shuning uchun yuqoridagi vint devordan tortib chiqariladi, kronshteyn pasti esa ichkariga bosiladi.', h: 'Kronshteyn qaysi tomonga aylanardi?' },
  },
  {
    t: 'num', a: 500, u: 'N', d: 3,
    en: { p: 'A shelf bracket carries a 100 N load 0.25 m from the wall. Its top screw is 0.05 m above its bottom edge, which presses on the wall. Roughly what pull acts on the top screw?', s: ['Moments about the bottom edge: F × 0.05 = 100 × 0.25', 'F = 25 / 0.05', 'F = 500 N'], e: 'A small load far from the wall becomes a large pull on a screw close to the pivot — five times the load here. That is why plugs and fixings matter.', h: 'Moments about the bottom edge of the bracket.' },
    uz: { p: 'Tokcha kronshteyni devordan 0.25 m uzoqlikda 100 N yuk koʻtaradi. Uning yuqori vinti devorga bosiladigan pastki chetidan 0.05 m yuqorida. Yuqori vintga taxminan qanday tortish taʼsir etadi?', s: ['Pastki chetga nisbatan momentlar: F × 0.05 = 100 × 0.25', 'F = 25 / 0.05', 'F = 500 N'], e: 'Devordan uzoqdagi kichik yuk tayanch nuqtaga yaqin vintda katta tortishga aylanadi — bu yerda yukdan besh baravar. Shuning uchun dyubel va mahkamlagichlar muhim.', h: 'Kronshteyn pastki chetiga nisbatan momentlar.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each structure with its type of support.', pairs: [['Diving board', 'cantilever'], ['Plank bridge over a stream', 'beam on two supports'], ['Drawbridge held by chains', 'hinged rod with cable'], ['Balcony', 'cantilever (again)']], e: 'Cantilevers are fixed at one end; simple beams rest on two supports; a hinged rod needs a cable or strut.', h: 'How is each end held?' },
    uz: { p: 'Har bir inshootni uning tayanch turi bilan moslang.', pairs: [['Sakrash taxtasi', 'konsol'], ['Ariq ustidagi taxta koʻprik', 'ikki tayanchdagi toʻsin'], ['Zanjirlar ushlab turgan koʻtariluvchi koʻprik', 'trosli ilgakli sterjen'], ['Balkon', 'konsol (yana)']], e: 'Konsollar bir uchidan mahkamlanadi; oddiy toʻsinlar ikki tayanchda turadi; ilgakli sterjenga tros yoki tirgak kerak.', h: 'Har bir uchi qanday ushlab turiladi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the fixing forces of a cantilever in order.', items: ['List every load and its distance from the fixed end', 'Include the beam’s own weight at its centre', 'Fixing moment = sum of (load × distance)', 'Fixing force = sum of the loads'], e: 'A cantilever needs only two results: the total upward force and the total moment at the root.', h: 'Loads, distances, then add.' },
    uz: { p: 'Konsol mahkamlagich kuchlarini topish bosqichlarini tartiblang.', items: ['Har bir yukni va uning mahkamlangan uchdan masofasini yozish', 'Toʻsinning markazidagi oʻz ogʻirligini qoʻshish', 'Mahkamlagich momenti = (yuk × masofa) lar yigʻindisi', 'Mahkamlagich kuchi = yuklar yigʻindisi'], e: 'Konsolga faqat ikki natija kerak: ildizdagi umumiy yuqoriga kuch va umumiy moment.', h: 'Yuklar, masofalar, soʻng qoʻshish.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a 2.0 m balcony beam weighing 400 N, with 800 N of people at its free end. Which line is wrong?', lines: ['The fixing must support 400 + 800 = 1200 N', 'The beam’s weight acts 1.0 m from the wall', 'Moment at the wall = 400 × 2.0 + 800 × 2.0 = 2400 N·m', 'The fixing must resist this moment as well as the force'], e: 'The beam’s weight acts at its centre, 1.0 m out: 400 × 1.0 + 800 × 2.0 = 2000 N·m.', h: 'Use line 2 in line 3.' },
    uz: { p: 'Oʻquvchi erkin uchida 800 N odamlar boʻlgan 400 N ogʻirlikdagi 2.0 m balkon toʻsinini tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Mahkamlagich 400 + 800 = 1200 N ni koʻtarishi kerak', 'Toʻsin ogʻirligi devordan 1.0 m da taʼsir etadi', 'Devordagi moment = 400 × 2.0 + 800 × 2.0 = 2400 N·m', 'Mahkamlagich kuch bilan birga bu momentga ham qarshilik koʻrsatishi kerak'], e: 'Toʻsin ogʻirligi markazida, 1.0 m da taʼsir etadi: 400 × 1.0 + 800 × 2.0 = 2000 N·m.', h: '2-qatorni 3-qatorda ishlating.' },
  },
  {
    t: 'num', a: 2000, u: 'N·m', d: 2,
    en: { p: 'A 2.0 m balcony beam weighs 400 N, and 800 N of people stand at its free end. What moment must the wall fixing provide?', s: ['M = 400 × 1.0 + 800 × 2.0', '= 400 + 1600', '= 2000 N·m'], e: 'People at the edge of a balcony create most of the moment at the wall.', h: 'Beam weight at 1.0 m, people at 2.0 m.' },
    uz: { p: '2.0 m balkon toʻsini 400 N, uning erkin uchida 800 N odamlar turibdi. Devor mahkamlagichi qanday moment berishi kerak?', s: ['M = 400 × 1.0 + 800 × 2.0', '= 400 + 1600', '= 2000 N·m'], e: 'Balkon chetidagi odamlar devordagi momentning katta qismini hosil qiladi.', h: 'Toʻsin ogʻirligi 1.0 m da, odamlar 2.0 m da.' },
  },
  {
    t: 'fill', a: 600, u: 'N·m', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A light 1.5 m cantilever with a 400 N load at its free end needs a fixing moment of ___ N·m.', e: 'M = 400 × 1.5 = 600 N·m.', h: 'Load × distance.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Erkin uchida 400 N yuki boʻlgan yengil 1.5 m konsolga ___ N·m mahkamlagich momenti kerak.', e: 'M = 400 × 1.5 = 600 N·m.', h: 'Yuk × masofa.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A cantilever can be held in place by a simple hinge at the wall and nothing else.', e: 'False. A hinge provides no moment, so the beam would simply swing down. A cantilever needs a rigid fixing (or a cable or strut, which makes it a different structure).', h: 'What would a hinge allow?' },
    uz: { p: 'Konsolni devordagi oddiy ilgak bilan va boshqa hech narsasiz joyida ushlab turish mumkin.', e: 'Notoʻgʻri. Ilgak hech qanday moment bermaydi, shuning uchun toʻsin shunchaki pastga osilib tushardi. Konsolga qattiq mahkamlagich kerak (yoki tros yoki tirgak — bu uni boshqa inshootga aylantiradi).', h: 'Ilgak nimaga yoʻl qoʻyardi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why are aircraft wings thickest where they join the fuselage?', o: ['A wing is a cantilever, and the bending moment from the lift is greatest at its root', 'Fuel is lighter there', 'It looks more streamlined', 'The engines need the space'], e: 'Lift acts all along the wing, so the moment adds up towards the root. A deeper section there resists the bending.', h: 'Where is the bending moment largest in a cantilever?' },
    uz: { p: 'Nima uchun samolyot qanotlari fyuzelyajga birikkan joyida eng qalin?', o: ['Qanot — konsol, koʻtarish kuchidan kelib chiqadigan egilish momenti uning ildizida eng katta', 'U yerda yoqilgʻi yengilroq', 'Bu ancha oqimsimon koʻrinadi', 'Dvigatellarga joy kerak'], e: 'Koʻtarish kuchi butun qanot boʻylab taʼsir etadi, shuning uchun moment ildizga qarab yigʻiladi. U yerdagi qalinroq kesim egilishga qarshilik koʻrsatadi.', h: 'Konsolda egilish momenti qayerda eng katta?' },
  },
  {
    t: 'num', a: 2, u: 'm', d: 3,
    en: { p: 'A cantilever’s fixing can safely provide a moment of 1600 N·m. How far out can an 800 N load be placed on it (ignoring the beam’s weight)?', s: ['M = F × d', 'd = 1600 / 800', 'd = 2 m'], e: 'Beyond 2 m the moment would exceed the fixing’s safe limit.', h: 'Rearrange M = F × d.' },
    uz: { p: 'Konsol mahkamlagichi xavfsiz ravishda 1600 N·m moment bera oladi. Unga 800 N yukni qancha uzoqqa qoʻyish mumkin (toʻsin ogʻirligini hisobga olmasdan)?', s: ['M = F × d', 'd = 1600 / 800', 'd = 2 m'], e: '2 m dan narida moment mahkamlagichning xavfsiz chegarasidan oshib ketardi.', h: 'M = F × d ni qayta ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A floating shelf has no visible brackets: steel rods inside it go deep into the wall. What do the rods do?', o: ['They provide the moment and the upward force at the wall, making the shelf a cantilever', 'They make the shelf lighter', 'They hold the books in place', 'They only stop it sliding sideways'], e: 'The rods resist the shelf’s tendency to rotate down — exactly the fixing moment of a cantilever.', h: 'What must a cantilever fixing provide?' },
    uz: { p: 'Suzuvchi tokchaning koʻrinadigan kronshteynlari yoʻq: uning ichidagi poʻlat sterjenlar devorga chuqur kiradi. Sterjenlar nima qiladi?', o: ['Ular devorda moment va yuqoriga kuch berib, tokchani konsolga aylantiradi', 'Ular tokchani yengillashtiradi', 'Ular kitoblarni joyida ushlab turadi', 'Ular faqat uning yon tomonga sirpanishini toʻxtatadi'], e: 'Sterjenlar tokchaning pastga aylanishga intilishiga qarshilik koʻrsatadi — aynan konsol mahkamlagichi momenti.', h: 'Konsol mahkamlagichi nima berishi kerak?' },
  },
  {
    t: 'num', a: 0.24, u: 'N·m', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you clamp a ruler to a bench so 0.30 m sticks out, and hang a 0.080 kg mass at its free end. What moment does the mass produce at the clamp? (g = 10 N/kg)', s: ['Load = 0.080 × 10 = 0.80 N', 'M = 0.80 × 0.30', 'M = 0.24 N·m'], e: 'Record the deflection of the free end too: doubling the moment roughly doubles the deflection while the ruler stays elastic.', h: 'Weight × overhang.' },
    uz: { p: 'Amaliy: chizgʻichni skameykaga 0.30 m chiqib turadigan qilib qisqichga mahkamlaysiz va erkin uchiga 0.080 kg massa osasiz. Massa qisqichda qanday moment hosil qiladi? (g = 10 N/kg)', s: ['Yuk = 0.080 × 10 = 0.80 N', 'M = 0.80 × 0.30', 'M = 0.24 N·m'], e: 'Erkin uchning egilishini ham yozing: chizgʻich elastik qolar ekan, momentni ikki baravar oshirish egilishni taxminan ikki baravar oshiradi.', h: 'Ogʻirlik × chiqib turgan uzunlik.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you keep the same 0.080 kg mass but increase the overhang of the clamped ruler from 0.15 m to 0.30 m. The tip deflection grows far more than double. What does this suggest?', o: ['Deflection depends more strongly on length than on the moment alone — longer cantilevers sag much more', 'The mass increased', 'The clamp failed', 'Moments do not apply to rulers'], e: 'For a cantilever, the tip deflection rises with the cube of the length, so doubling the overhang gives about eight times the sag. That is why long cantilevers need deep, stiff sections.', h: 'Compare how much the moment and the sag each increased.' },
    uz: { p: 'Amaliy: oʻsha 0.080 kg massani saqlab, qisqichdagi chizgʻichning chiqib turgan qismini 0.15 m dan 0.30 m ga oshirasiz. Uchining egilishi ikki baravardan ancha koʻp ortadi. Bu nimani bildiradi?', o: ['Egilish faqat momentga qaraganda uzunlikka kuchliroq bogʻliq — uzunroq konsollar ancha koʻp salqiydi', 'Massa ortgan', 'Qisqich ishdan chiqqan', 'Momentlar chizgʻichlarga qoʻllanmaydi'], e: 'Konsol uchining egilishi uzunlik kubi bilan ortadi, shuning uchun chiqib turgan qismni ikki baravar oshirish taxminan sakkiz baravar salqilik beradi. Shuning uchun uzun konsollarga chuqur, qattiq kesimlar kerak.', h: 'Moment va salqilik har biri qanchaga ortganini solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is a cantilever?', o: ['A shelf on brackets fixed only to the wall', 'A hammock tied at both ends', 'A table on four legs', 'A rope bridge'], e: 'The shelf sticks out from the wall with its far end free.', h: 'Fixed at one end, free at the other.' },
    uz: { p: 'Quyidagilardan qaysi biri konsol?', o: ['Faqat devorga mahkamlangan kronshteynlardagi tokcha', 'Ikki uchidan bogʻlangan gamak', 'Toʻrt oyoqli stol', 'Arqon koʻprik'], e: 'Tokcha devordan chiqib turadi, uzoq uchi erkin.', h: 'Bir uchi mahkam, ikkinchisi erkin.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Moving a heavy flowerpot from the outer edge of a balcony to near the wall reduces the moment at the balcony’s fixing.', e: 'True. The same weight at a smaller distance from the wall gives a smaller moment.', h: 'M = F × d.' },
    uz: { p: 'Ogʻir gul tuvagini balkonning tashqi chetidan devor yaqiniga koʻchirish balkon mahkamlagichidagi momentni kamaytiradi.', e: 'Toʻgʻri. Devordan kichikroq masofadagi bir xil ogʻirlik kichikroq moment beradi.', h: 'M = F × d.' },
  },
  {
    t: 'num', a: 1500, u: 'N·m', d: 2,
    en: { p: 'A light 2.5 m cantilever carries a 400 N load at 1.0 m and a 440 N load at 2.5 m from the wall. What is the fixing moment?', s: ['M = 400 × 1.0 + 440 × 2.5', '= 400 + 1100', '= 1500 N·m'], e: 'Each load contributes its weight times its distance from the wall.', h: 'Add each load × distance.' },
    uz: { p: 'Yengil 2.5 m konsol devordan 1.0 m da 400 N va 2.5 m da 440 N yuk koʻtaradi. Mahkamlagich momenti qancha?', s: ['M = 400 × 1.0 + 440 × 2.5', '= 400 + 1100', '= 1500 N·m'], e: 'Har bir yuk oʻz ogʻirligining devordan masofasiga koʻpaytmasini qoʻshadi.', h: 'Har bir yuk × masofani qoʻshing.' },
  },
  {
    t: 'num', a: 1350, u: 'N', d: 2,
    en: { p: 'A balcony slab weighing 750 N carries 600 N of people. What total upward force must its wall fixing provide?', s: ['Up = down', 'F = 750 + 600', 'F = 1350 N'], e: 'Whatever their positions, the fixing carries the full weight of the slab and everything on it.', h: 'Vertical balance.' },
    uz: { p: '750 N ogʻirlikdagi balkon plitasi 600 N odamlarni koʻtaradi. Uning devor mahkamlagichi qanday umumiy yuqoriga kuch berishi kerak?', s: ['Yuqoriga = pastga', 'F = 750 + 600', 'F = 1350 N'], e: 'Qayerda turishlaridan qatʼi nazar, mahkamlagich plitaning va undagi hamma narsaning toʻliq ogʻirligini koʻtaradi.', h: 'Vertikal muvozanat.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cantilever shelf sags at its free end when loaded. Which change would reduce the sag most?', o: ['Using a deeper (thicker) shelf', 'Moving the books to the free end', 'Making the shelf longer', 'Using a thinner shelf'], e: 'A deeper section is much stiffer in bending. Moving loads towards the wall also helps; making it longer or thinner makes it worse.', h: 'What makes a beam stiffer?' },
    uz: { p: 'Konsol tokcha yuklanganda erkin uchida salqiydi. Qaysi oʻzgarish salqilikni eng koʻp kamaytiradi?', o: ['Chuqurroq (qalinroq) tokchadan foydalanish', 'Kitoblarni erkin uchga surish', 'Tokchani uzunroq qilish', 'Ingichkaroq tokchadan foydalanish'], e: 'Chuqurroq kesim egilishda ancha qattiqroq. Yuklarni devor tomon surish ham yordam beradi; uni uzunroq yoki ingichkaroq qilish yomonlashtiradi.', h: 'Toʻsinni nima qattiqroq qiladi?' },
  },
]);

export const sCantilever: Lesson = {
  id: 's-cantilever',
  title: 'Cantilevers',
  tagline: 'Fixed at one end, and holding on hard',
  level: 2,
  hook: 'A diving board sticks out over the water, held only at one end. When a diver bounces on the tip, the fixing must do far more than just hold up the diver. What else must it do?',
  teaser: 'Next time: bridges that carry loads that move.',
  concepts: [
    { heading: 'Fixed at one end', body: 'A **cantilever** is a beam rigidly **built in** at one end, with the other end free: diving boards, balconies, floating shelves, aircraft wings. There is no second support.' },
    { heading: 'Force and moment at the root', body: 'The fixing must provide an **upward force** equal to all the loads **and** a **moment** that stops the beam rotating down. The fixing moment is **M = Σ(load × distance from the wall)**, with the beam’s own weight at its centre.' },
    { heading: 'Biggest at the wall', body: 'The bending moment is **greatest at the fixed end**, where every load is furthest away. That is why cantilevers are often deepest at the root, and why the screws at the top of a shelf bracket are pulled hard out of the wall.' },
    { heading: 'Length matters a lot', body: 'Loads far out create large moments, and a cantilever sags much more as it gets longer. Heavy objects on a balcony are safer near the wall than at the edge.' },
  ],
  formulas: [
    {
      name: 'Fixing moment of a cantilever',
      expr: 'M = Σ(F × d)',
      vars: [
        { sym: 'M', meaning: 'moment the fixing must provide', unit: 'N·m' },
        { sym: 'F', meaning: 'each load (including the beam’s weight at its centre)', unit: 'N' },
        { sym: 'd', meaning: 'distance of each load from the fixed end', unit: 'm' },
      ],
      note: 'The fixing must also provide an upward force equal to the sum of the loads.',
    },
  ],
  visual: { kind: 'lever', caption: 'Slide the weights along the beam: the further out a weight sits, the bigger its turning effect about the pivot — and the harder a cantilever’s fixing must work.' },
  worked: {
    title: 'A diving board',
    steps: ['A 3.0 m board weighing 300 N is fixed at one end; a 600 N diver stands at the tip', 'Upward force at the fixing: 300 + 600 = 900 N', 'Moment at the fixing: 600 × 3.0 + 300 × 1.5 = 2250 N·m', 'The fixing must supply both, or the board would rotate down'],
  },
  objectives: ['Describe a cantilever and the force and moment its fixing must provide', 'Calculate the fixing moment for loads along a cantilever', 'Explain why the bending moment is greatest at the fixed end'],
  realWorld: 'Stadium roofs, airport canopies and balconies are cantilevers: engineers design their roots and fixings for the largest moment the crowd, snow and wind could produce.',
  questions: cantQs.questions,
  review: ['A cantilever is fixed at one end only.', 'The fixing provides an upward force and a moment.', 'Fixing moment: M = Σ(load × distance from the wall).', 'The bending moment is largest at the fixed end.'],
};

export const sCantileverUz: LessonPack = {
  c: [
    ['Bir uchidan mahkamlangan', '**Konsol** — bir uchidan qattiq **oʻrnatilgan**, ikkinchi uchi erkin toʻsin: sakrash taxtalari, balkonlar, suzuvchi tokchalar, samolyot qanotlari. Ikkinchi tayanch yoʻq.'],
    ['Ildizdagi kuch va moment', 'Mahkamlagich barcha yuklarga teng **yuqoriga kuch** **va** toʻsinni pastga aylanishdan saqlaydigan **moment** berishi kerak. Mahkamlagich momenti **M = Σ(yuk × devordan masofa)**, toʻsinning oʻz ogʻirligi markazida.'],
    ['Devorda eng katta', 'Egilish momenti har bir yuk eng uzoqda boʻlgan **mahkamlangan uchda eng katta**. Shuning uchun konsollar koʻpincha ildizida eng qalin, tokcha kronshteyni tepasidagi vintlar esa devordan kuchli tortib chiqariladi.'],
    ['Uzunlik juda muhim', 'Uzoqdagi yuklar katta momentlar hosil qiladi va konsol uzaygan sari ancha koʻp salqiydi. Balkondagi ogʻir buyumlar chetdagidan koʻra devor yaqinida xavfsizroq.'],
  ],
  f: [{ n: 'Konsol mahkamlagichi momenti', v: ['mahkamlagich berishi kerak boʻlgan moment', 'har bir yuk (toʻsinning markazidagi ogʻirligi bilan)', 'har bir yukning mahkamlangan uchdan masofasi'], note: 'Mahkamlagich yuklar yigʻindisiga teng yuqoriga kuch ham berishi kerak.' }],
  cap: 'Yuklarni toʻsin boʻylab suring: yuk qanchalik uzoqda tursa, uning tayanch nuqtaga nisbatan aylantiruvchi taʼsiri shunchalik katta — konsol mahkamlagichi ham shunchalik koʻp ishlashi kerak.',
  w: { t: 'Sakrash taxtasi', s: ['300 N ogʻirlikdagi 3.0 m taxta bir uchidan mahkamlangan; uchida 600 N sakrovchi turibdi', 'Mahkamlagichdagi yuqoriga kuch: 300 + 600 = 900 N', 'Mahkamlagichdagi moment: 600 × 3.0 + 300 × 1.5 = 2250 N·m', 'Mahkamlagich ikkalasini ham berishi kerak, aks holda taxta pastga aylanardi'] },
  obj: ['Konsolni va uning mahkamlagichi beradigan kuch va momentni tavsiflash', 'Konsol boʻylab yuklar uchun mahkamlagich momentini hisoblash', 'Nima uchun egilish momenti mahkamlangan uchda eng katta ekanini tushuntirish'],
  rw: 'Stadion tomlari, aeroport soyabonlari va balkonlar — konsollar: muhandislar ularning ildizlari va mahkamlagichlarini olomon, qor va shamol hosil qila oladigan eng katta moment uchun loyihalaydi.',
  r: ['Konsol faqat bir uchidan mahkamlangan.', 'Mahkamlagich yuqoriga kuch va moment beradi.', 'Mahkamlagich momenti: M = Σ(yuk × devordan masofa).', 'Egilish momenti mahkamlangan uchda eng katta.'],
  hk: 'Sakrash taxtasi suv ustiga chiqib turadi va faqat bir uchidan ushlab turiladi. Sakrovchi uchida sakraganda mahkamlagich sakrovchini ushlab turishdan ancha koʻp ish qilishi kerak. Yana nima qilishi kerak?',
  tz: 'Keyingi safar: harakatlanuvchi yuklarni koʻtaradigan koʻpriklar.',
  q: cantQs.uz,
};

export const NEW_STATICS_8 = [
  { unitId: 'statics-u5', lesson: sLadder, uz: sLadderUz, title: 'Narvonlar', tagline: 'Nima uchun narvonlar tepadan emas, pastdan sirpanadi', prediction: { en: 'A ladder is safe when you stand on the bottom rung. Could it slip when you climb to the top, even though nothing else changes?', uz: 'Pastki pogʻonada turganingizda narvon xavfsiz. Boshqa hech narsa oʻzgarmasa ham, tepaga chiqqaningizda u sirpanishi mumkinmi?' } },
  { unitId: 'statics-u5', lesson: sHingedRod, uz: sHingedRodUz, title: 'Ilgakli sterjen va tros', tagline: 'Bitta moment tenglamasi, ikki kuch tenglamasi, uch nomaʼlum', prediction: { en: 'A 60 N sign hangs from a wall bracket held by a slanting wire. Is the tension in the wire more or less than 60 N?', uz: '60 N lavha qiya sim ushlab turgan devor kronshteynida osilgan. Simdagi taranglik 60 N dan koʻpmi yoki kammi?' } },
  { unitId: 'statics-u5', lesson: sCantilever, uz: sCantileverUz, title: 'Konsollar', tagline: 'Bir uchidan mahkamlangan va kuchli ushlab turuvchi', prediction: { en: 'A diving board is held at one end only. Besides holding the diver up, what else must its fixing do?', uz: 'Sakrash taxtasi faqat bir uchidan ushlab turiladi. Sakrovchini ushlab turishdan tashqari uning mahkamlagichi yana nima qilishi kerak?' } },
];
