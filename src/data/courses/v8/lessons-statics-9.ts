import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 9 (unit “Beams and Combined Problems”): bridges and moving loads, trusses, arches. */

// ─────────────────────────────── Bridges and Moving Loads ───────────────────────────────

const bridgeQs = bank('s-bridge', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A lorry drives across a bridge resting on supports at each end. Where is the lorry when the two supports share its weight equally?', o: ['Exactly halfway across', 'At the start of the bridge', 'At the end of the bridge', 'Never: the supports never share equally'], e: 'By symmetry, a load at the midpoint is shared half-and-half.', h: 'Symmetry.' },
    uz: { p: 'Yuk mashinasi har bir uchida tayanchi boʻlgan koʻprik boʻylab oʻtmoqda. Ikki tayanch uning ogʻirligini teng boʻlishganda mashina qayerda?', o: ['Aynan oʻrtada', 'Koʻprik boshida', 'Koʻprik oxirida', 'Hech qachon: tayanchlar hech qachon teng boʻlishmaydi'], e: 'Simmetriyaga koʻra oʻrtadagi yuk teng yarmiga boʻlinadi.', h: 'Simmetriya.' },
  },
  {
    t: 'num', a: 25, u: 'kN', d: 2,
    en: { p: 'A light 20 m bridge rests on supports A and B at its ends. A 100 kN lorry is 5 m from A. What force does support B provide?', s: ['Moments about A: R_B × 20 = 100 × 5', 'R_B = 500 / 20', 'R_B = 25 kN'], e: 'The lorry is a quarter of the way across, so the far support takes a quarter of its weight.', h: 'R_B = W x / L.' },
    uz: { p: 'Yengil 20 m koʻprik uchlaridagi A va B tayanchlarda turibdi. 100 kN yuk mashinasi A dan 5 m da. B tayanch qanday kuch beradi?', s: ['A ga nisbatan momentlar: R_B × 20 = 100 × 5', 'R_B = 500 / 20', 'R_B = 25 kN'], e: 'Mashina koʻprik uzunligining choragida, shuning uchun uzoqdagi tayanch uning ogʻirligining choragini oladi.', h: 'R_B = W x / L.' },
  },
  {
    t: 'num', a: 75, u: 'kN', d: 2,
    en: { p: 'For that bridge (100 kN lorry 5 m from A, R_B = 25 kN), what force does support A provide?', s: ['R_A + R_B = 100', 'R_A = 100 − 25', 'R_A = 75 kN'], e: 'The nearer support carries three-quarters.', h: 'Up = down.' },
    uz: { p: 'Oʻsha koʻprik uchun (A dan 5 m da 100 kN mashina, R_B = 25 kN) A tayanch qanday kuch beradi?', s: ['R_A + R_B = 100', 'R_A = 100 − 25', 'R_A = 75 kN'], e: 'Yaqinroq tayanch toʻrtdan uch qismini koʻtaradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'As a lorry drives steadily from A to B, the force on support B increases steadily from zero to the lorry’s full weight.', e: 'True. R_B = W x / L grows in proportion to x: zero when the lorry is over A, the full weight when it is over B.', h: 'R_B is proportional to x.' },
    uz: { p: 'Yuk mashinasi A dan B ga bir tekis harakatlanar ekan, B tayanchga tushadigan kuch noldan mashinaning toʻliq ogʻirligigacha bir tekis ortadi.', e: 'Toʻgʻri. R_B = W x / L x ga proporsional ortadi: mashina A ustida boʻlganda nol, B ustida boʻlganda toʻliq ogʻirlik.', h: 'R_B x ga proporsional.' },
  },
  {
    t: 'num', a: 275, u: 'kN', d: 3,
    en: { p: 'The 20 m bridge is not light: its uniform deck weighs 400 kN. With the 100 kN lorry 5 m from A, what force does support A provide?', s: ['Deck: 400 kN shared equally, 200 kN each', 'Lorry: 75 kN to A (from before)', 'R_A = 200 + 75 = 275 kN'], e: 'Loads add: the deck’s share and the lorry’s share at each support simply add up.', h: 'Treat the deck and the lorry separately, then add.' },
    uz: { p: '20 m koʻprik yengil emas: uning bir jinsli qatnov qismi 400 kN. A dan 5 m da 100 kN mashina bilan A tayanch qanday kuch beradi?', s: ['Qatnov qismi: 400 kN teng boʻlinadi, har biriga 200 kN', 'Mashina: A ga 75 kN (oldingidan)', 'R_A = 200 + 75 = 275 kN'], e: 'Yuklar qoʻshiladi: har bir tayanchdagi qatnov qismi ulushi va mashina ulushi shunchaki qoʻshiladi.', h: 'Qatnov qismi va mashinani alohida koʻrib, soʻng qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where should a heavy lorry be for support A to carry the greatest force?', o: ['Directly over support A', 'In the middle of the bridge', 'Over support B', 'It makes no difference'], e: 'Over A the lorry has no moment about A, so R_B gets none of it and A carries it all.', h: 'When does B carry nothing?' },
    uz: { p: 'A tayanch eng katta kuchni koʻtarishi uchun ogʻir yuk mashinasi qayerda boʻlishi kerak?', o: ['Aynan A tayanch ustida', 'Koʻprik oʻrtasida', 'B tayanch ustida', 'Farqi yoʻq'], e: 'A ustida mashina A ga nisbatan momentga ega emas, shuning uchun R_B undan hech narsa olmaydi va hammasini A koʻtaradi.', h: 'B qachon hech narsa koʻtarmaydi?' },
  },
  {
    t: 'num', a: 45, u: 'kN', d: 3,
    en: { p: 'A light 16 m bridge carries a 60 kN van 4 m from A and a 40 kN car 12 m from A. What is R_B?', s: ['Moments about A: R_B × 16 = 60 × 4 + 40 × 12', 'R_B × 16 = 240 + 480 = 720', 'R_B = 45 kN'], e: 'Then R_A = 100 − 45 = 55 kN. With several vehicles, add each one’s moment.', h: 'Add the moments of both vehicles.' },
    uz: { p: 'Yengil 16 m koʻprik A dan 4 m da 60 kN furgon va 12 m da 40 kN yengil mashinani koʻtaradi. R_B qancha?', s: ['A ga nisbatan momentlar: R_B × 16 = 60 × 4 + 40 × 12', 'R_B × 16 = 240 + 480 = 720', 'R_B = 45 kN'], e: 'Soʻng R_A = 100 − 45 = 55 kN. Bir nechta transport vositasida har birining momentini qoʻshing.', h: 'Ikkala transport vositasi momentlarini qoʻshing.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 100 kN lorry crosses a light 20 m bridge. Match each position (distance from A) with the force on support B.', pairs: [['0 m', '0 kN'], ['5 m', '25 kN'], ['10 m', '50 kN'], ['15 m', '75 kN']], e: 'R_B = 100 × x / 20 = 5x: a straight-line increase.', h: 'R_B = W x / L.' },
    uz: { p: '100 kN yuk mashinasi yengil 20 m koʻprikdan oʻtmoqda. Har bir holatni (A dan masofa) B tayanchga tushadigan kuch bilan moslang.', pairs: [['0 m', '0 kN'], ['5 m', '25 kN'], ['10 m', '50 kN'], ['15 m', '75 kN']], e: 'R_B = 100 × x / 20 = 5x: toʻgʻri chiziqli ortish.', h: 'R_B = W x / L.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does a graph of R_B against the lorry’s position x look like?', o: ['A straight line from zero to the lorry’s weight', 'A curve that peaks in the middle', 'A horizontal line', 'A line that falls from the weight to zero'], e: 'R_B = (W / L) x is a direct proportion: a straight line through the origin with gradient W / L.', h: 'R_B is proportional to x.' },
    uz: { p: 'R_B ning mashina holati x ga bogʻliqlik grafigi qanday koʻrinadi?', o: ['Noldan mashina ogʻirligigacha toʻgʻri chiziq', 'Oʻrtada choʻqqiga chiqadigan egri chiziq', 'Gorizontal chiziq', 'Ogʻirlikdan nolgacha tushadigan chiziq'], e: 'R_B = (W / L) x — toʻgʻri proporsionallik: qiyaligi W / L boʻlgan, koordinata boshidan oʻtuvchi toʻgʻri chiziq.', h: 'R_B x ga proporsional.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the support forces on a bridge with a vehicle in order.', items: ['Find the deck’s weight and share it between the supports', 'Find the vehicle’s distance x from support A', 'Take moments about A: R_B(vehicle) = W x / L', 'R_A(vehicle) = W − R_B(vehicle)', 'Add the deck’s share to each support'], e: 'Splitting the problem into deck and vehicle, then adding, keeps each step simple.', h: 'Deal with the deck and the vehicle separately.' },
    uz: { p: 'Transport vositasi boʻlgan koʻprikdagi tayanch kuchlarini topish bosqichlarini tartiblang.', items: ['Qatnov qismi ogʻirligini topib, uni tayanchlar orasida boʻlish', 'Transport vositasining A tayanchdan x masofasini topish', 'A ga nisbatan momentlar: R_B(transport) = W x / L', 'R_A(transport) = W − R_B(transport)', 'Har bir tayanchga qatnov qismi ulushini qoʻshish'], e: 'Masalani qatnov qismi va transportga ajratib, soʻng qoʻshish har bir qadamni oddiy saqlaydi.', h: 'Qatnov qismi va transportni alohida koʻring.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the support forces on a light 30 m bridge with a 90 kN lorry 10 m from A. Which line is wrong?', lines: ['Moments about A: R_B × 30 = 90 × 10', 'R_B = 30 kN', 'R_A = 90 × 10 / 30 = 30 kN', 'Check: R_A + R_B should equal 90 kN'], e: 'R_A must be found from R_A = 90 − 30 = 60 kN (or from moments about B: 90 × 20 / 30 = 60 kN). The check in line 4 exposes the error.', h: 'Do the two reactions add up to 90 kN?' },
    uz: { p: 'Oʻquvchi A dan 10 m da 90 kN mashinasi boʻlgan yengil 30 m koʻprikdagi tayanch kuchlarini topadi. Qaysi qator notoʻgʻri?', lines: ['A ga nisbatan momentlar: R_B × 30 = 90 × 10', 'R_B = 30 kN', 'R_A = 90 × 10 / 30 = 30 kN', 'Tekshiruv: R_A + R_B 90 kN ga teng boʻlishi kerak'], e: 'R_A ni R_A = 90 − 30 = 60 kN dan (yoki B ga nisbatan momentlardan: 90 × 20 / 30 = 60 kN) topish kerak. 4-qatordagi tekshiruv xatoni ochib beradi.', h: 'Ikki reaksiya yigʻindisi 90 kN ga tengmi?' },
  },
  {
    t: 'fill', a: 50, u: 'kN', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A 100 kN lorry parked exactly halfway across a light bridge puts ___ kN on each end support.', e: 'Halfway means equal shares: 100 / 2 = 50 kN.', h: 'Half each.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Yengil koʻprikning aynan oʻrtasida turgan 100 kN mashina har bir chetki tayanchga ___ kN tushiradi.', e: 'Oʻrtada — teng ulushlar: 100 / 2 = 50 kN.', h: 'Har biriga yarmidan.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The total force on both supports of a bridge changes as a lorry drives across it.', e: 'False. R_A + R_B always equals the total weight on the bridge. Only how it is shared between them changes.', h: 'Up = down at every moment.' },
    uz: { p: 'Yuk mashinasi koʻprikdan oʻtar ekan, ikkala tayanchga tushadigan umumiy kuch oʻzgaradi.', e: 'Notoʻgʻri. R_A + R_B doim koʻprikdagi umumiy ogʻirlikka teng. Faqat uning ular orasida boʻlinishi oʻzgaradi.', h: 'Har lahzada yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Bridge engineers must design each support for the largest force it could ever carry. Which situation gives support A its largest force?', o: ['The heaviest possible vehicles queued as close to A as possible', 'One small car in the middle', 'An empty bridge', 'Vehicles spread evenly over the far half'], e: 'Each vehicle contributes W(L − x)/L to A, which is largest when x is small. Heavy traffic bunched near A is the worst case.', h: 'R_A from each vehicle is biggest when it is near A.' },
    uz: { p: 'Koʻprik muhandislari har bir tayanchni u koʻtarishi mumkin boʻlgan eng katta kuchga moʻljallab loyihalashi kerak. Qaysi holat A tayanchga eng katta kuch beradi?', o: ['Iloji boricha ogʻir transport vositalari A ga iloji boricha yaqin navbatda turgan', 'Oʻrtadagi bitta kichik mashina', 'Boʻsh koʻprik', 'Uzoq yarmiga bir tekis tarqalgan transport'], e: 'Har bir transport A ga W(L − x)/L hissa qoʻshadi, bu x kichik boʻlganda eng katta. A yaqinida toʻplangan ogʻir transport — eng yomon holat.', h: 'Har bir transportdan R_A u A ga yaqin boʻlganda eng katta.' },
  },
  {
    t: 'num', a: 8, u: 'kN', d: 2,
    en: { p: 'A light 25 m footbridge carries a 40 kN maintenance vehicle 5 m from support B. What force does support A carry?', s: ['The vehicle is 20 m from A and 5 m from B', 'Moments about B: R_A × 25 = 40 × 5', 'R_A = 8 kN'], e: 'The vehicle is near B, so A carries only a fifth of it; B carries the other 32 kN.', h: 'Take moments about B.' },
    uz: { p: 'Yengil 25 m piyodalar koʻprigi B tayanchdan 5 m da 40 kN taʼmirlash mashinasini koʻtaradi. A tayanch qanday kuch koʻtaradi?', s: ['Mashina A dan 20 m, B dan 5 m da', 'B ga nisbatan momentlar: R_A × 25 = 40 × 5', 'R_A = 8 kN'], e: 'Mashina B ga yaqin, shuning uchun A uning faqat beshdan bir qismini koʻtaradi; qolgan 32 kN ni B koʻtaradi.', h: 'Momentlarni B ga nisbatan oling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do long bridges often have extra piers in the middle?', o: ['Shorter spans between supports mean smaller moments and smaller forces in the deck', 'Piers make the bridge lighter', 'Piers are only decorative', 'They stop the bridge moving sideways only'], e: 'Splitting a long span into shorter ones greatly reduces the bending the deck must resist.', h: 'Think about moment arms.' },
    uz: { p: 'Nima uchun uzun koʻpriklarning oʻrtasida koʻpincha qoʻshimcha ustunlar boʻladi?', o: ['Tayanchlar orasidagi qisqaroq oraliqlar qatnov qismidagi kichikroq momentlar va kichikroq kuchlarni bildiradi', 'Ustunlar koʻprikni yengillashtiradi', 'Ustunlar faqat bezak', 'Ular faqat koʻprikning yon tomonga siljishini toʻxtatadi'], e: 'Uzun oraliqni qisqaroqlarga boʻlish qatnov qismi qarshilik koʻrsatishi kerak boʻlgan egilishni ancha kamaytiradi.', h: 'Kuch yelkalarini oʻylang.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A support force on a bridge can be worked out at any instant from moments, even though the lorry is moving.', e: 'True. At a steady speed the bridge is in equilibrium at every instant, so the static equations apply to the lorry’s position at that moment.', h: 'Is the bridge accelerating?' },
    uz: { p: 'Yuk mashinasi harakatlanayotgan boʻlsa ham, koʻprikdagi tayanch kuchini istalgan lahzada momentlardan hisoblash mumkin.', e: 'Toʻgʻri. Oʻzgarmas tezlikda koʻprik har lahzada muvozanatda, shuning uchun statik tenglamalar mashinaning oʻsha lahzadagi holatiga qoʻllanadi.', h: 'Koʻprik tezlanyaptimi?' },
  },
  {
    t: 'num', a: 0.49, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a light metre rule rests on two top-pan balances at its ends. A 200 g mass is placed 25 cm from the left end. What force does the right-hand balance support? (g = 9.8 N/kg)', s: ['W = 0.200 × 9.8 = 1.96 N', 'R_right = 1.96 × 0.25 / 1.00', 'R_right = 0.49 N'], e: 'Slide the mass along in 10 cm steps and plot the right-hand reading against position: a straight line confirms R = W x / L.', h: 'R = W x / L, with x measured from the left end.' },
    uz: { p: 'Amaliy: yengil metrli chizgʻich uchlarida ikki elektron tarozida turibdi. 200 g massa chap uchdan 25 sm da qoʻyilgan. Oʻng tarozi qanday kuchni koʻtaradi? (g = 9.8 N/kg)', s: ['W = 0.200 × 9.8 = 1.96 N', 'R_oʻng = 1.96 × 0.25 / 1.00', 'R_oʻng = 0.49 N'], e: 'Massani 10 sm qadamlar bilan suring va oʻng koʻrsatkichni holatga qarab chizing: toʻgʻri chiziq R = W x / L ni tasdiqlaydi.', h: 'R = W x / L, x chap uchdan oʻlchanadi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your graph of the right-hand balance reading against the mass’s position is a straight line, but it does not pass through zero: it starts at 0.50 N. Why?', o: ['The rule is not light: half its weight (here 0.50 N) rests on each balance before the mass is added', 'The balance is broken', 'The mass gets heavier as it moves', 'Moments do not apply'], e: 'The rule’s own weight adds a constant 0.50 N to each reading. The gradient still gives W / L for the moving mass.', h: 'What is on the balance before the mass is added?' },
    uz: { p: 'Amaliy: oʻng tarozi koʻrsatkichining massa holatiga bogʻliqlik grafigi toʻgʻri chiziq, lekin noldan oʻtmaydi: u 0.50 N dan boshlanadi. Nima uchun?', o: ['Chizgʻich yengil emas: massa qoʻshilishidan oldin uning ogʻirligining yarmi (bu yerda 0.50 N) har bir tarozida turadi', 'Tarozi buzilgan', 'Massa harakatlanganda ogʻirlashadi', 'Momentlar qoʻllanmaydi'], e: 'Chizgʻichning oʻz ogʻirligi har bir koʻrsatkichga oʻzgarmas 0.50 N qoʻshadi. Qiyalik baribir harakatlanuvchi massa uchun W / L ni beradi.', h: 'Massa qoʻshilishidan oldin tarozida nima bor?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A simply supported bridge rests on supports at its two ends. What happens to the force on the support nearest a lorry as the lorry drives away from it?', o: ['It decreases', 'It increases', 'It stays the same', 'It becomes negative'], e: 'The further the lorry is from a support, the smaller that support’s share.', h: 'Near support, bigger share.' },
    uz: { p: 'Oddiy tayanchli koʻprik ikki uchidagi tayanchlarda turibdi. Yuk mashinasi unga eng yaqin tayanchdan uzoqlashar ekan, oʻsha tayanchga tushadigan kuchga nima boʻladi?', o: ['Kamayadi', 'Ortadi', 'Oʻzgarmaydi', 'Manfiy boʻladi'], e: 'Mashina tayanchdan qanchalik uzoq boʻlsa, oʻsha tayanch ulushi shunchalik kichik.', h: 'Yaqin tayanch — katta ulush.' },
  },
  {
    t: 'num', a: 240, u: 'kN', d: 1,
    en: { p: 'A light bridge carries a 150 kN lorry and a 90 kN bus. What do the two support forces add up to?', s: ['R_A + R_B = total weight on the bridge', '= 150 + 90', '= 240 kN'], e: 'However the vehicles are placed, the supports together carry 240 kN; only the sharing changes.', h: 'Up = down.' },
    uz: { p: 'Yengil koʻprik 150 kN yuk mashinasi va 90 kN avtobusni koʻtaradi. Ikki tayanch kuchining yigʻindisi qancha?', s: ['R_A + R_B = koʻprikdagi umumiy ogʻirlik', '= 150 + 90', '= 240 kN'], e: 'Transport qanday joylashmasin, tayanchlar birgalikda 240 kN koʻtaradi; faqat boʻlinish oʻzgaradi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Weight limits on old bridges are often lower than on new ones. In terms of supports and spans, what is being protected?', o: ['The deck’s ability to resist bending and the supports’ ability to carry their reactions', 'The colour of the bridge', 'The speed of the vehicles', 'The river below'], e: 'A heavy vehicle creates large reactions and large bending moments; an old deck or pier may not withstand them.', h: 'Which forces grow with the vehicle’s weight?' },
    uz: { p: 'Eski koʻpriklardagi ogʻirlik cheklovlari koʻpincha yangilarinikidan past. Tayanchlar va oraliqlar nuqtai nazaridan nima himoya qilinmoqda?', o: ['Qatnov qismining egilishga qarshilik koʻrsatish qobiliyati va tayanchlarning reaksiyalarni koʻtarish qobiliyati', 'Koʻprik rangi', 'Transport tezligi', 'Pastdagi daryo'], e: 'Ogʻir transport katta reaksiyalar va katta egilish momentlarini hosil qiladi; eski qatnov qismi yoki ustun ularga bardosh bera olmasligi mumkin.', h: 'Qaysi kuchlar transport ogʻirligi bilan ortadi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A bridge’s own weight adds to the force on its supports even when no traffic is on it.', e: 'True. The deck’s weight is always there; for a uniform deck on end supports, each support carries half of it.', h: 'Does an empty bridge weigh nothing?' },
    uz: { p: 'Koʻprikning oʻz ogʻirligi, unda transport boʻlmaganda ham, tayanchlariga tushadigan kuchga qoʻshiladi.', e: 'Toʻgʻri. Qatnov qismi ogʻirligi doim mavjud; uchlaridagi tayanchlarda turgan bir jinsli qatnov qismi uchun har bir tayanch uning yarmini koʻtaradi.', h: 'Boʻsh koʻprikning ogʻirligi yoʻqmi?' },
  },
  {
    t: 'num', a: 60, u: 'kN', d: 2,
    en: { p: 'A light 12 m bridge carries an 80 kN lorry 9 m from support A. What is R_B?', s: ['Moments about A: R_B × 12 = 80 × 9', 'R_B = 720 / 12', 'R_B = 60 kN'], e: 'The lorry is three-quarters of the way to B, so B carries three-quarters of it.', h: 'R_B = W x / L.' },
    uz: { p: 'Yengil 12 m koʻprik A tayanchdan 9 m da 80 kN mashinani koʻtaradi. R_B qancha?', s: ['A ga nisbatan momentlar: R_B × 12 = 80 × 9', 'R_B = 720 / 12', 'R_B = 60 kN'], e: 'Mashina B ga yoʻlning toʻrtdan uch qismida, shuning uchun B uning toʻrtdan uch qismini koʻtaradi.', h: 'R_B = W x / L.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A bridge has supports at both ends and a lorry stops one-third of the way across from A. Which support carries more of the lorry?', o: ['Support A, two-thirds of it', 'Support B, two-thirds of it', 'Both carry half', 'Neither carries any'], e: 'R_B = W × (1/3), so A carries the remaining two-thirds — the nearer support always takes more.', h: 'Near support, bigger share.' },
    uz: { p: 'Koʻprikning ikki uchida tayanchlari bor, yuk mashinasi A dan koʻprik uzunligining uchdan birida toʻxtaydi. Mashinaning koʻproq qismini qaysi tayanch koʻtaradi?', o: ['A tayanch, uchdan ikki qismini', 'B tayanch, uchdan ikki qismini', 'Ikkalasi yarmidan', 'Hech biri hech narsa koʻtarmaydi'], e: 'R_B = W × (1/3), demak qolgan uchdan ikki qismini A koʻtaradi — yaqinroq tayanch doim koʻproq oladi.', h: 'Yaqin tayanch — katta ulush.' },
  },
]);

export const sBridge: Lesson = {
  id: 's-bridge',
  title: 'Bridges and Moving Loads',
  tagline: 'As the lorry rolls, the load slides from one support to the other',
  level: 2,
  hook: 'A heavy lorry rolls across a bridge. At the start, one end takes nearly all of it; at the finish, the other end does. How does the load move from one support to the other?',
  teaser: 'Next time: why bridges and roofs are built from triangles.',
  concepts: [
    { heading: 'One position at a time', body: 'A vehicle moving at a steady speed leaves the bridge in **equilibrium** at every instant, so we can analyse each position as a **static** problem: moments about one support and up = down.' },
    { heading: 'A straight-line share', body: 'For a load W at distance x from support A on a span L, moments about A give **R_B = W x / L** and **R_A = W (L − x) / L**. As the vehicle moves, each support force changes in a **straight line**, from zero to the full weight.' },
    { heading: 'Adding loads', body: 'Loads simply **add**. Work out each support’s share of the deck’s weight and of each vehicle separately, then add them up. The total, R_A + R_B, always equals the total weight on the bridge.' },
    { heading: 'Designing for the worst case', body: 'A support carries most when heavy vehicles are **bunched near it**. Engineers check every support and the deck for the worst possible arrangement of traffic — and add intermediate piers to shorten long spans.' },
  ],
  formulas: [
    {
      name: 'Support force from a single load',
      expr: 'R_B = W x / L',
      vars: [
        { sym: 'R_B', meaning: 'force on support B', unit: 'N' },
        { sym: 'W', meaning: 'weight of the vehicle or load', unit: 'N' },
        { sym: 'x', meaning: 'distance of the load from support A', unit: 'm' },
        { sym: 'L', meaning: 'span between supports A and B', unit: 'm' },
      ],
      note: 'From moments about A. The other support carries R_A = W − R_B. Add the shares from the deck and from every vehicle.',
    },
  ],
  visual: { kind: 'beam-supports', params: { length: 4, weight: 200, load: 400, loadAt: 3 }, caption: 'Every force on the span, drawn where it acts. Move the load towards a support and that support takes a bigger share.' },
  worked: {
    title: 'A lorry on a 20 m bridge',
    steps: ['Deck 400 kN (uniform); lorry 100 kN at 5 m from A', 'Deck: 200 kN to each support', 'Lorry: R_B = 100 × 5 / 20 = 25 kN; R_A = 75 kN', 'Totals: R_A = 275 kN, R_B = 225 kN, adding to 500 kN'],
  },
  objectives: ['Find the support forces for a load anywhere on a simply supported span', 'Add the shares from a bridge’s own weight and several vehicles', 'Describe how the support forces change as a load moves across'],
  realWorld: 'Weigh-in-motion systems on bridges measure the support forces as lorries cross and work out each vehicle’s weight without stopping it.',
  questions: bridgeQs.questions,
  review: ['At each instant a steadily moving load gives a static problem.', 'R_B = W x / L and R_A = W − R_B.', 'Add the shares of the deck and of every vehicle.', 'R_A + R_B always equals the total weight on the bridge.'],
};

export const sBridgeUz: LessonPack = {
  c: [
    ['Har safar bitta holat', 'Oʻzgarmas tezlikda harakatlanayotgan transport koʻprikni har lahzada **muvozanatda** qoldiradi, shuning uchun har bir holatni **statik** masala sifatida tahlil qilish mumkin: bitta tayanchga nisbatan momentlar va yuqoriga = pastga.'],
    ['Toʻgʻri chiziqli ulush', 'L oraliqda A tayanchdan x masofadagi W yuk uchun A ga nisbatan momentlar **R_B = W x / L** va **R_A = W (L − x) / L** ni beradi. Transport harakatlanar ekan, har bir tayanch kuchi noldan toʻliq ogʻirlikkacha **toʻgʻri chiziq** boʻylab oʻzgaradi.'],
    ['Yuklarni qoʻshish', 'Yuklar shunchaki **qoʻshiladi**. Har bir tayanchning qatnov qismi ogʻirligidagi va har bir transportdagi ulushini alohida hisoblang, soʻng qoʻshing. Yigʻindi R_A + R_B doim koʻprikdagi umumiy ogʻirlikka teng.'],
    ['Eng yomon holatga moʻljallab loyihalash', 'Tayanch ogʻir transport **uning yaqinida toʻplanganda** eng koʻp koʻtaradi. Muhandislar har bir tayanch va qatnov qismini transportning eng yomon joylashuvi uchun tekshiradi — va uzun oraliqlarni qisqartirish uchun oraliq ustunlar qoʻshadi.'],
  ],
  f: [{ n: 'Bitta yukdan tayanch kuchi', v: ['B tayanchga tushadigan kuch', 'transport yoki yuk ogʻirligi', 'yukning A tayanchdan masofasi', 'A va B tayanchlar orasidagi oraliq'], note: 'A ga nisbatan momentlardan. Ikkinchi tayanch R_A = W − R_B ni koʻtaradi. Qatnov qismi va har bir transport ulushlarini qoʻshing.' }],
  cap: 'Oraliqqa taʼsir etuvchi har bir kuch u taʼsir etadigan joyda chizilgan. Yukni tayanch tomon suring — oʻsha tayanch kattaroq ulush oladi.',
  w: { t: '20 m koʻprikdagi yuk mashinasi', s: ['Qatnov qismi 400 kN (bir jinsli); A dan 5 m da 100 kN mashina', 'Qatnov qismi: har bir tayanchga 200 kN', 'Mashina: R_B = 100 × 5 / 20 = 25 kN; R_A = 75 kN', 'Jami: R_A = 275 kN, R_B = 225 kN, yigʻindisi 500 kN'] },
  obj: ['Oddiy tayanchli oraliqning istalgan joyidagi yuk uchun tayanch kuchlarini topish', 'Koʻprikning oʻz ogʻirligi va bir nechta transport ulushlarini qoʻshish', 'Yuk koʻprik boʻylab harakatlanganda tayanch kuchlari qanday oʻzgarishini tavsiflash'],
  rw: 'Koʻpriklardagi harakatda tortish tizimlari yuk mashinalari oʻtayotganda tayanch kuchlarini oʻlchaydi va har bir transport vositasining ogʻirligini uni toʻxtatmasdan aniqlaydi.',
  r: ['Har lahzada bir tekis harakatlanayotgan yuk statik masala beradi.', 'R_B = W x / L va R_A = W − R_B.', 'Qatnov qismi va har bir transport ulushlarini qoʻshing.', 'R_A + R_B doim koʻprikdagi umumiy ogʻirlikka teng.'],
  hk: 'Ogʻir yuk mashinasi koʻprikdan oʻtmoqda. Boshida bir uchi deyarli hammasini koʻtaradi; oxirida esa ikkinchi uchi. Yuk bir tayanchdan ikkinchisiga qanday oʻtadi?',
  tz: 'Keyingi safar: nima uchun koʻpriklar va tomlar uchburchaklardan quriladi.',
  q: bridgeQs.uz,
};

// ─────────────────────────────── Trusses ───────────────────────────────

const trussQs = bank('s-trusses', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why are bridges, cranes and roofs often built from triangles of metal or wood?', o: ['A triangle cannot change shape unless one of its sides changes length, so it is rigid', 'Triangles are lighter than any other shape', 'Triangles look attractive', 'Triangles have no forces in them'], e: 'A square frame can squash into a diamond with no member stretching; a triangle cannot. That rigidity makes trusses strong and light.', h: 'Try pushing on the corner of a square frame and a triangular one.' },
    uz: { p: 'Nima uchun koʻpriklar, kranlar va tomlar koʻpincha metall yoki yogʻoch uchburchaklardan quriladi?', o: ['Uchburchak tomonlaridan biri uzunligini oʻzgartirmasa, shaklini oʻzgartira olmaydi, shuning uchun u qattiq', 'Uchburchaklar boshqa har qanday shakldan yengil', 'Uchburchaklar chiroyli koʻrinadi', 'Uchburchaklarda kuchlar yoʻq'], e: 'Kvadrat rama hech bir element choʻzilmasdan rombga ezilishi mumkin; uchburchak esa yoʻq. Bu qattiqlik fermalarni mustahkam va yengil qiladi.', h: 'Kvadrat va uchburchak ramaning burchagini itarib koʻring.' },
  },
  {
    t: 'match', d: 1,
    en: { p: 'Match each word with its meaning for a member of a truss.', pairs: [['Tension', 'the member is being pulled and tends to stretch'], ['Compression', 'the member is being pushed and tends to shorten'], ['Tie', 'a member in tension'], ['Strut', 'a member in compression']], e: 'Ties can be thin cables or rods; struts must be stiff enough not to buckle.', h: 'Pulled or pushed?' },
    uz: { p: 'Har bir soʻzni ferma elementi uchun maʼnosi bilan moslang.', pairs: [['Choʻzilish', 'element tortiladi va uzayishga intiladi'], ['Siqilish', 'element itariladi va qisqarishga intiladi'], ['Tortqi', 'choʻzilishdagi element'], ['Tirgak', 'siqilishdagi element']], e: 'Tortqilar ingichka troslar yoki sterjenlar boʻlishi mumkin; tirgaklar esa egilib qolmaydigan darajada qattiq boʻlishi kerak.', h: 'Tortiladimi yoki itariladimi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In a simple pin-jointed truss loaded only at its joints, each member is either pulled or pushed along its own length.', e: 'True. That is what makes trusses easy to analyse: every member carries a single force along its length, tension or compression.', h: 'Forces along the members.' },
    uz: { p: 'Faqat tugunlarida yuklangan oddiy sharnirli fermada har bir element oʻz uzunligi boʻylab tortiladi yoki itariladi.', e: 'Toʻgʻri. Fermalarni tahlil qilishni oson qiladigan narsa shu: har bir element oʻz uzunligi boʻylab bitta kuch — choʻzilish yoki siqilishni koʻtaradi.', h: 'Elementlar boʻylab kuchlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A simple roof truss is a triangle: two sloping rafters meeting at the top and a horizontal tie joining their feet. A load W presses down at the top. Which members are in compression?', o: ['The two sloping rafters', 'The horizontal tie', 'All three', 'None of them'], e: 'The load pushes the rafters down and outwards — they are squeezed (compression). They push the feet apart, so the tie is stretched (tension).', h: 'What does the load do to the rafters, and what do the rafters do to the feet?' },
    uz: { p: 'Oddiy tom fermasi uchburchak: tepada uchrashuvchi ikki qiya stropila va ularning oyoqlarini birlashtiruvchi gorizontal tortqi. Tepaga W yuk pastga bosadi. Qaysi elementlar siqilishda?', o: ['Ikki qiya stropila', 'Gorizontal tortqi', 'Uchalasi', 'Hech biri'], e: 'Yuk stropilalarni pastga va tashqariga itaradi — ular siqiladi. Ular oyoqlarni bir-biridan uzoqlashtiradi, shuning uchun tortqi choʻziladi.', h: 'Yuk stropilalarga nima qiladi va stropilalar oyoqlarga nima qiladi?' },
  },
  {
    t: 'num', a: 1000, u: 'N', d: 2,
    en: { p: 'In that roof truss, each rafter is at 30° to the horizontal and the load at the apex is 1000 N. What is the compression in each rafter?', s: ['At the apex, vertical balance: 2C sin 30° = 1000', 'C = 1000 / (2 × 0.5)', 'C = 1000 N'], e: 'At 30°, each rafter carries a force equal to the whole load — shallow roofs put large forces in their rafters.', h: 'Resolve the rafter forces vertically at the apex.' },
    uz: { p: 'Oʻsha tom fermasida har bir stropila gorizontalga 30° da, choʻqqidagi yuk esa 1000 N. Har bir stropiladagi siqilish qancha?', s: ['Choʻqqida vertikal muvozanat: 2C sin 30° = 1000', 'C = 1000 / (2 × 0.5)', 'C = 1000 N'], e: '30° da har bir stropila butun yukka teng kuch koʻtaradi — qiya tomlar stropilalariga katta kuchlar tushiradi.', h: 'Choʻqqida stropila kuchlarini vertikal boʻyicha ajrating.' },
  },
  {
    t: 'num', a: 866, u: 'N', d: 3, tol: 0.02,
    en: { p: 'For that truss (rafters at 30°, each compressed with 1000 N), what is the tension in the horizontal tie?', s: ['At a foot, the rafter pushes outwards with C cos 30°', 'T = 1000 × 0.866', 'T = 866 N'], e: 'The tie stops the rafters’ feet spreading apart. Without it the walls would have to resist this push.', h: 'Balance the horizontal forces at one foot.' },
    uz: { p: 'Oʻsha ferma uchun (stropilalar 30° da, har biri 1000 N bilan siqilgan) gorizontal tortqidagi taranglik qancha?', s: ['Oyoqda stropila tashqariga C cos 30° bilan itaradi', 'T = 1000 × 0.866', 'T = 866 N'], e: 'Tortqi stropilalar oyoqlarining bir-biridan uzoqlashishini toʻxtatadi. Usiz devorlar bu itarishga qarshilik koʻrsatishi kerak boʻlardi.', h: 'Bir oyoqdagi gorizontal kuchlarni muvozanatlang.' },
  },
  {
    t: 'num', a: 707, u: 'N', d: 2, tol: 0.02,
    en: { p: 'The same 1000 N apex load sits on a steeper truss with rafters at 45°. What is the compression in each rafter?', s: ['2C sin 45° = 1000', 'C = 1000 / (2 × 0.707)', 'C = 707 N'], e: 'Steeper rafters carry less force for the same load.', h: 'C = W / (2 sin θ).' },
    uz: { p: 'Oʻsha 1000 N choʻqqi yuki stropilalari 45° da boʻlgan tikroq fermada. Har bir stropiladagi siqilish qancha?', s: ['2C sin 45° = 1000', 'C = 1000 / (2 × 0.707)', 'C = 707 N'], e: 'Tikroq stropilalar bir xil yuk uchun kamroq kuch koʻtaradi.', h: 'C = W / (2 sin θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why might an engineer choose a steel cable for a truss member in tension, but a thick steel tube for a member in compression?', o: ['Cables can only pull; members in compression must be stiff so they do not buckle', 'Cables are heavier', 'Tubes can only pull', 'There is no reason'], e: 'A slender member pushed along its length can suddenly bow sideways (buckle). Tension members cannot buckle, so they can be thin.', h: 'What happens when you push the ends of a thin rod together?' },
    uz: { p: 'Nima uchun muhandis choʻzilishdagi ferma elementi uchun poʻlat trosni, siqilishdagi element uchun esa qalin poʻlat quvurni tanlashi mumkin?', o: ['Troslar faqat torta oladi; siqilishdagi elementlar egilib qolmasligi uchun qattiq boʻlishi kerak', 'Troslar ogʻirroq', 'Quvurlar faqat torta oladi', 'Hech qanday sabab yoʻq'], e: 'Uzunligi boʻylab itarilgan ingichka element birdan yon tomonga egilib ketishi (boʻylama egilish) mumkin. Choʻzilishdagi elementlar egilmaydi, shuning uchun ular ingichka boʻlishi mumkin.', h: 'Ingichka sterjen uchlarini bir-biriga itarsangiz nima boʻladi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the member forces at one joint of a truss in order.', items: ['Draw the joint as a point with every member force and external load on it', 'Assume each unknown member is in tension (pulling away from the joint)', 'Resolve forces horizontally and vertically: ΣF_x = 0, ΣF_y = 0', 'Solve for the unknowns', 'A negative answer means that member is actually in compression'], e: 'This is the method of joints: each joint is a point in equilibrium, so two force equations solve up to two unknown members.', h: 'Diagram, assumption, equations, solve, interpret.' },
    uz: { p: 'Fermaning bitta tugunidagi element kuchlarini topish bosqichlarini tartiblang.', items: ['Tugunni unga taʼsir etuvchi har bir element kuchi va tashqi yuk bilan nuqta sifatida chizish', 'Har bir nomaʼlum elementni choʻzilishda (tugundan uzoqlashib tortayotgan) deb faraz qilish', 'Kuchlarni gorizontal va vertikal ajratish: ΣF_x = 0, ΣF_y = 0', 'Nomaʼlumlarni topish', 'Manfiy javob oʻsha element aslida siqilishda ekanini bildiradi'], e: 'Bu tugunlar usuli: har bir tugun muvozanatdagi nuqta, shuning uchun ikki kuch tenglamasi ikkitagacha nomaʼlum elementni yechadi.', h: 'Chizma, faraz, tenglamalar, yechish, talqin.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a roof truss with a 600 N apex load and rafters at 30°. Which line is wrong?', lines: ['At the apex: 2C sin 30° = 600', 'C = 600 N in each rafter, in compression', 'The tie force is T = C sin 30° = 300 N', 'The tie is in tension'], e: 'At the foot, the outward push of the rafter is its HORIZONTAL component, C cos 30° = 600 × 0.866 ≈ 520 N. That is the tie force.', h: 'Which component is horizontal at the foot?' },
    uz: { p: 'Oʻquvchi choʻqqisida 600 N yuk va 30° dagi stropilalari boʻlgan tom fermasini tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Choʻqqida: 2C sin 30° = 600', 'Har bir stropilada C = 600 N, siqilishda', 'Tortqi kuchi T = C sin 30° = 300 N', 'Tortqi choʻzilishda'], e: 'Oyoqda stropilaning tashqariga itarishi uning GORIZONTAL tashkil etuvchisi, C cos 30° = 600 × 0.866 ≈ 520 N. Tortqi kuchi shu.', h: 'Oyoqda qaysi tashkil etuvchi gorizontal?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Making a roof truss flatter (rafters closer to horizontal) reduces the forces in its members.', e: 'False. C = W / (2 sin θ) and T = W / (2 tan θ) both grow as θ gets smaller. Flat trusses carry much larger member forces.', h: 'What happens to sin θ and tan θ as θ shrinks?' },
    uz: { p: 'Tom fermasini tekisroq qilish (stropilalarni gorizontalga yaqinlashtirish) uning elementlaridagi kuchlarni kamaytiradi.', e: 'Notoʻgʻri. C = W / (2 sin θ) va T = W / (2 tan θ) ikkalasi ham θ kichiklashgan sari ortadi. Tekis fermalar elementlarida ancha katta kuchlar boʻladi.', h: 'θ kamayganda sin θ va tan θ ga nima boʻladi?' },
  },
  {
    t: 'num', a: 289, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A roof truss with rafters at 60° carries a 1000 N apex load. What is the tie tension? (tan 60° = 1.732)', s: ['T = W / (2 tan θ)', '= 1000 / (2 × 1.732) = 1000 / 3.464', '= 289 N'], e: 'Steep roofs push outwards much less, so their ties can be lighter.', h: 'T = W / (2 tan θ).' },
    uz: { p: 'Stropilalari 60° da boʻlgan tom fermasi choʻqqisida 1000 N yuk koʻtaradi. Tortqi tarangligi qancha? (tan 60° = 1.732)', s: ['T = W / (2 tan θ)', '= 1000 / (2 × 1.732) = 1000 / 3.464', '= 289 N'], e: 'Tik tomlar tashqariga ancha kamroq itaradi, shuning uchun ularning tortqilari yengilroq boʻlishi mumkin.', h: 'T = W / (2 tan θ).' },
  },
  {
    t: 'fill', a: 3, d: 1,
    en: { p: 'Complete the sentence.', sen: 'The simplest rigid frame shape, the building block of every truss, has ___ sides.', e: 'The triangle: three members pinned at three joints cannot change shape without changing a length.', h: 'The rigid shape.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Har bir fermaning qurilish bloki boʻlgan eng oddiy qattiq rama shaklining ___ tomoni bor.', e: 'Uchburchak: uch tugunda sharnirli birlashtirilgan uchta element uzunlikni oʻzgartirmasdan shaklini oʻzgartira olmaydi.', h: 'Qattiq shakl.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A square frame of four rods pinned at the corners wobbles into a diamond shape. What is the simplest way to make it rigid?', o: ['Add one diagonal rod, turning it into two triangles', 'Make the rods thicker', 'Paint it', 'Add more pins at the corners'], e: 'A diagonal splits the square into two triangles, each of which cannot change shape.', h: 'Turn it into triangles.' },
    uz: { p: 'Burchaklari sharnirli toʻrt sterjendan iborat kvadrat rama chayqalib, romb shakliga kiradi. Uni qattiq qilishning eng oddiy usuli qaysi?', o: ['Bitta diagonal sterjen qoʻshib, uni ikki uchburchakka aylantirish', 'Sterjenlarni qalinroq qilish', 'Uni boʻyash', 'Burchaklarga koʻproq sharnir qoʻshish'], e: 'Diagonal kvadratni ikki uchburchakka boʻladi, ulardan har biri shaklini oʻzgartira olmaydi.', h: 'Uni uchburchaklarga aylantiring.' },
  },
  {
    t: 'num', a: 577, u: 'N', d: 3, tol: 0.02,
    en: { p: 'Two cables hold a 1000 N load, each at 60° to the horizontal, meeting at one joint. What is the tension in each cable?', s: ['Vertical balance at the joint: 2T sin 60° = 1000', 'T = 1000 / (2 × 0.866) = 1000 / 1.732', 'T ≈ 577 N'], e: 'Each cable carries a little more than half the load, because it is not vertical.', h: 'Resolve vertically at the joint.' },
    uz: { p: 'Ikki tros bitta tugunda uchrashib, har biri gorizontalga 60° da boʻlgan holda 1000 N yukni ushlab turadi. Har bir trosdagi taranglik qancha?', s: ['Tugunda vertikal muvozanat: 2T sin 60° = 1000', 'T = 1000 / (2 × 0.866) = 1000 / 1.732', 'T ≈ 577 N'], e: 'Har bir tros yukning yarmidan biroz koʻproq qismini koʻtaradi, chunki u vertikal emas.', h: 'Tugunda vertikal boʻyicha ajrating.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a bridge truss loaded from above, the top chord (the long top member) is usually in compression and the bottom chord in tension. Why?', o: ['The truss bends like a beam: the top is squeezed and the bottom stretched', 'Gravity only acts on the top', 'The bottom chord is longer', 'Trusses never have tension in them'], e: 'Under a downward load a bridge sags slightly, shortening its top and lengthening its bottom — exactly as a loaded plank does.', h: 'Think about a plank bending under a load.' },
    uz: { p: 'Yuqoridan yuklangan koʻprik fermasida yuqori belbogʻ (uzun yuqori element) odatda siqilishda, pastki belbogʻ esa choʻzilishda boʻladi. Nima uchun?', o: ['Ferma toʻsin kabi egiladi: tepasi siqiladi, pasti choʻziladi', 'Gravitatsiya faqat tepaga taʼsir etadi', 'Pastki belbogʻ uzunroq', 'Fermalarda hech qachon choʻzilish boʻlmaydi'], e: 'Pastga yuk ostida koʻprik biroz salqiydi, tepasini qisqartirib, pastini uzaytiradi — xuddi yuklangan taxta kabi.', h: 'Yuk ostida egilayotgan taxtani oʻylang.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A truss can be much lighter than a solid beam that carries the same load.', e: 'True. A truss puts material only where the forces are, along its members, with open space between. That is why railway bridges and cranes use them.', h: 'Look at the gaps in a crane jib.' },
    uz: { p: 'Ferma bir xil yukni koʻtaradigan yaxlit toʻsindan ancha yengil boʻlishi mumkin.', e: 'Toʻgʻri. Ferma materialni faqat kuchlar bor joyga — elementlar boʻylab joylashtiradi, ular orasida esa boʻsh joy. Shuning uchun temir yoʻl koʻpriklari va kranlar ulardan foydalanadi.', h: 'Kran strelasidagi boʻshliqlarga qarang.' },
  },
  {
    t: 'num', a: 520, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A roof truss with rafters at 30° carries a 600 N apex load. What is the tie tension? (tan 30° = 0.577)', s: ['T = W / (2 tan θ)', '= 600 / (2 × 0.577) = 600 / 1.155', '≈ 520 N'], e: 'The same answer as C cos 30° with C = 600 N.', h: 'T = W / (2 tan θ).' },
    uz: { p: 'Stropilalari 30° da boʻlgan tom fermasi choʻqqisida 600 N yuk koʻtaradi. Tortqi tarangligi qancha? (tan 30° = 0.577)', s: ['T = W / (2 tan θ)', '= 600 / (2 × 0.577) = 600 / 1.155', '≈ 520 N'], e: 'C = 600 N boʻlganda C cos 30° bilan bir xil javob.', h: 'T = W / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Electricity pylons are lattice towers made of many small triangles. What is the main advantage?', o: ['They are rigid and strong yet use little steel and let the wind through', 'They are cheaper to paint', 'They conduct electricity better', 'They are heavier, so more stable'], e: 'A lattice of triangles gives stiffness with minimal material, and the open frame catches far less wind than a solid tower.', h: 'Strength for little material.' },
    uz: { p: 'Elektr uzatish ustunlari koʻplab kichik uchburchaklardan iborat panjarali minoralar. Asosiy afzallik nimada?', o: ['Ular qattiq va mustahkam, lekin oz poʻlat ishlatadi va shamolni oʻtkazib yuboradi', 'Ularni boʻyash arzonroq', 'Ular elektrni yaxshiroq oʻtkazadi', 'Ular ogʻirroq, shuning uchun turgʻunroq'], e: 'Uchburchaklar panjarasi minimal material bilan qattiqlik beradi, ochiq rama esa yaxlit minoradan ancha kam shamol ushlaydi.', h: 'Oz materialga koʻp mustahkamlik.' },
  },
  {
    t: 'num', a: 5, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you build a triangle from two straws (rafters, at 30° to the horizontal) joined at the top and tied at the bottom with a string through a newton-meter. A 500 g mass hangs from the apex. What is the compression in each straw? (g = 10 N/kg)', s: ['W = 0.500 × 10 = 5.0 N', 'C = W / (2 sin 30°) = 5.0 / 1.0', 'C = 5 N'], e: 'The newton-meter in the tie should read C cos 30° ≈ 4.3 N. Comparing it with the prediction tests the triangle-of-forces analysis.', h: 'C = W / (2 sin θ).' },
    uz: { p: 'Amaliy: tepada birlashtirilgan va pastda dinamometr orqali oʻtgan ip bilan bogʻlangan ikki naychadan (gorizontalga 30° dagi stropilalar) uchburchak yasaysiz. Choʻqqidan 500 g massa osilgan. Har bir naychadagi siqilish qancha? (g = 10 N/kg)', s: ['W = 0.500 × 10 = 5.0 N', 'C = W / (2 sin 30°) = 5.0 / 1.0', 'C = 5 N'], e: 'Tortqidagi dinamometr C cos 30° ≈ 4.3 N koʻrsatishi kerak. Uni bashorat bilan solishtirish kuchlar uchburchagi tahlilini sinaydi.', h: 'C = W / (2 sin θ).' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your straw truss, you lengthen the tie string so the rafters become flatter (from 30° to 20°). What do you expect the newton-meter in the tie to do?', o: ['Read more, because T = W / (2 tan θ) grows as θ falls', 'Read less', 'Stay the same', 'Read zero'], e: 'tan 20° ≈ 0.36 is smaller than tan 30° ≈ 0.58, so the tie force rises from about 4.3 N to about 6.9 N. The straws may buckle under the larger compression too.', h: 'T = W / (2 tan θ).' },
    uz: { p: 'Amaliy: naycha fermangizda tortqi ipni uzaytirasiz, shunda stropilalar tekislashadi (30° dan 20° ga). Tortqidagi dinamometr nima qiladi deb kutasiz?', o: ['Koʻproq koʻrsatadi, chunki T = W / (2 tan θ) θ kamayganda ortadi', 'Kamroq koʻrsatadi', 'Oʻzgarmaydi', 'Nol koʻrsatadi'], e: 'tan 20° ≈ 0.36 tan 30° ≈ 0.58 dan kichik, shuning uchun tortqi kuchi taxminan 4.3 N dan taxminan 6.9 N gacha ortadi. Naychalar ham kattaroq siqilish ostida egilib qolishi mumkin.', h: 'T = W / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is built as a truss?', o: ['The jib of a tower crane', 'A solid concrete wall', 'A football', 'A glass window pane'], e: 'Crane jibs are long lattices of triangles: stiff, strong and light enough to swing round.', h: 'Look for open triangles.' },
    uz: { p: 'Quyidagilardan qaysi biri ferma sifatida qurilgan?', o: ['Minorali kranning strelasi', 'Yaxlit beton devor', 'Futbol toʻpi', 'Shisha deraza oynasi'], e: 'Kran strelalari uchburchaklardan iborat uzun panjaralar: qattiq, mustahkam va aylantirish uchun yetarlicha yengil.', h: 'Ochiq uchburchaklarni qidiring.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'All members of a loaded truss are always in compression.', e: 'False. Some members are squeezed (struts) and others are stretched (ties). In a simple roof truss, the rafters are struts and the bottom tie is in tension.', h: 'Think of the roof tie.' },
    uz: { p: 'Yuklangan fermaning barcha elementlari doim siqilishda.', e: 'Notoʻgʻri. Baʼzi elementlar siqiladi (tirgaklar), boshqalari choʻziladi (tortqilar). Oddiy tom fermasida stropilalar tirgak, pastki tortqi esa choʻzilishda.', h: 'Tom tortqisini oʻylang.' },
  },
  {
    t: 'num', a: 500, u: 'N', d: 2,
    en: { p: 'A roof truss with rafters at 45° carries a 1000 N apex load. What is the tension in its tie? (tan 45° = 1)', s: ['T = W / (2 tan θ)', '= 1000 / (2 × 1)', '= 500 N'], e: 'At 45° the tie carries half the apex load; the rafters each carry 707 N.', h: 'T = W / (2 tan θ).' },
    uz: { p: 'Stropilalari 45° da boʻlgan tom fermasi choʻqqisida 1000 N yuk koʻtaradi. Uning tortqisidagi taranglik qancha? (tan 45° = 1)', s: ['T = W / (2 tan θ)', '= 1000 / (2 × 1)', '= 500 N'], e: '45° da tortqi choʻqqi yukining yarmini koʻtaradi; stropilalarning har biri 707 N koʻtaradi.', h: 'T = W / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does “buckling” of a truss member mean?', o: ['A slender member in compression suddenly bowing sideways and losing its strength', 'A member in tension snapping', 'A joint coming loose', 'A member getting heavier'], e: 'Long thin struts can buckle under compression far below the load that would crush the material. Ties cannot buckle.', h: 'Push the ends of a drinking straw together.' },
    uz: { p: 'Ferma elementining “boʻylama egilishi” nimani bildiradi?', o: ['Siqilishdagi ingichka elementning birdan yon tomonga egilib, mustahkamligini yoʻqotishi', 'Choʻzilishdagi elementning uzilishi', 'Tugunning boʻshashishi', 'Elementning ogʻirlashishi'], e: 'Uzun ingichka tirgaklar siqilishda materialni ezadigan yukdan ancha past yukda egilib qolishi mumkin. Tortqilar egilmaydi.', h: 'Ichimlik naychasining uchlarini bir-biriga itaring.' },
  },
]);

export const sTrusses: Lesson = {
  id: 's-trusses',
  title: 'Trusses',
  tagline: 'Triangles that push and pull',
  level: 3,
  hook: 'Look closely at a railway bridge, a crane or an electricity pylon: they are all made of triangles. Why triangles, and not squares?',
  teaser: 'Next time: how a curved line of stones can hold up a road.',
  concepts: [
    { heading: 'Triangles are rigid', body: 'A **triangle** of rods pinned at the corners cannot change shape unless a side changes length. A square can squash into a diamond. A **truss** is a frame built from triangles, so it is stiff and strong while using little material.' },
    { heading: 'Ties and struts', body: 'In a truss loaded at its joints, each member carries a force **along its length**. A member being pulled is in **tension** (a **tie**, which can be a thin rod or cable); one being pushed is in **compression** (a **strut**, which must be stiff so it does not buckle).' },
    { heading: 'Method of joints', body: 'Each joint is a point in **equilibrium**: resolve the member forces and loads horizontally and vertically and set each sum to zero. For a simple roof triangle with load W at the apex and rafters at θ to the horizontal: **C = W / (2 sin θ)** in each rafter and **T = W / (2 tan θ)** in the tie.' },
    { heading: 'Flatter means bigger forces', body: 'As the rafters flatten, sin θ and tan θ shrink, so both forces **grow quickly**. In a bridge truss, the top chord is usually in compression and the bottom chord in tension — the truss bends like a beam.' },
  ],
  formulas: [
    {
      name: 'Rafter force in a simple roof truss',
      expr: 'C = W / (2 sin θ)',
      vars: [
        { sym: 'C', meaning: 'compression in each rafter', unit: 'N' },
        { sym: 'W', meaning: 'load at the apex', unit: 'N' },
        { sym: 'θ', meaning: 'angle of each rafter to the horizontal', unit: '°' },
      ],
      note: 'From vertical balance at the apex. The tie at the base carries a tension T = C cos θ = W / (2 tan θ).',
    },
  ],
  visual: { kind: 'vector-add', caption: 'At a joint, the member forces and the load add tip-to-tail to zero — a closed triangle of forces.' },
  worked: {
    title: 'A simple roof truss',
    steps: ['Load 1000 N at the apex; rafters at 30° to the horizontal', 'Apex: 2C sin 30° = 1000, so C = 1000 N (compression)', 'Foot: tie tension T = C cos 30° = 866 N', 'At 45° the forces would fall to C = 707 N and T = 500 N'],
  },
  objectives: ['Explain why trusses are built from triangles', 'Identify members in tension and compression', 'Use the method of joints to find member forces in a simple truss'],
  realWorld: 'The Forth Bridge, the Eiffel Tower and every tower crane are trusses: triangles of steel carrying huge loads with remarkably little material.',
  questions: trussQs.questions,
  review: ['Triangles are rigid; trusses are frames of triangles.', 'Ties are in tension; struts are in compression.', 'Each joint is in equilibrium: ΣF_x = 0, ΣF_y = 0.', 'Simple roof truss: C = W / (2 sin θ), T = W / (2 tan θ).'],
};

export const sTrussesUz: LessonPack = {
  c: [
    ['Uchburchaklar qattiq', 'Burchaklari sharnirli sterjenlardan iborat **uchburchak** tomoni uzunligi oʻzgarmasa, shaklini oʻzgartira olmaydi. Kvadrat esa rombga ezilishi mumkin. **Ferma** — uchburchaklardan qurilgan rama, shuning uchun u oz material ishlatgan holda qattiq va mustahkam.'],
    ['Tortqilar va tirgaklar', 'Tugunlarida yuklangan fermada har bir element kuchni **oʻz uzunligi boʻylab** koʻtaradi. Tortilayotgan element **choʻzilishda** (**tortqi**, u ingichka sterjen yoki tros boʻlishi mumkin); itarilayotgani **siqilishda** (**tirgak**, u egilib qolmasligi uchun qattiq boʻlishi kerak).'],
    ['Tugunlar usuli', 'Har bir tugun — **muvozanatdagi** nuqta: element kuchlari va yuklarni gorizontal va vertikal ajrating va har bir yigʻindini nolga tenglang. Choʻqqisida W yuk va gorizontalga θ dagi stropilalari boʻlgan oddiy tom uchburchagi uchun: har bir stropilada **C = W / (2 sin θ)** va tortqida **T = W / (2 tan θ)**.'],
    ['Tekisroq — kattaroq kuchlar', 'Stropilalar tekislashgan sari sin θ va tan θ kichrayadi, shuning uchun ikkala kuch ham **tez ortadi**. Koʻprik fermasida yuqori belbogʻ odatda siqilishda, pastki belbogʻ esa choʻzilishda — ferma toʻsin kabi egiladi.'],
  ],
  f: [{ n: 'Oddiy tom fermasidagi stropila kuchi', v: ['har bir stropiladagi siqilish', 'choʻqqidagi yuk', 'har bir stropilaning gorizontalga burchagi'], note: 'Choʻqqidagi vertikal muvozanatdan. Asosdagi tortqi T = C cos θ = W / (2 tan θ) taranglikni koʻtaradi.' }],
  cap: 'Tugunda element kuchlari va yuk uchini dumiga qoʻyib qoʻshilganda nol beradi — yopiq kuchlar uchburchagi.',
  w: { t: 'Oddiy tom fermasi', s: ['Choʻqqida 1000 N yuk; stropilalar gorizontalga 30° da', 'Choʻqqi: 2C sin 30° = 1000, demak C = 1000 N (siqilish)', 'Oyoq: tortqi tarangligi T = C cos 30° = 866 N', '45° da kuchlar C = 707 N va T = 500 N gacha kamayardi'] },
  obj: ['Nima uchun fermalar uchburchaklardan qurilishini tushuntirish', 'Choʻzilish va siqilishdagi elementlarni aniqlash', 'Oddiy fermadagi element kuchlarini topish uchun tugunlar usulidan foydalanish'],
  rw: 'Fort koʻprigi, Eyfel minorasi va har bir minorali kran — fermalar: ajoyib darajada oz material bilan ulkan yuklarni koʻtaruvchi poʻlat uchburchaklar.',
  r: ['Uchburchaklar qattiq; fermalar — uchburchaklardan iborat ramalar.', 'Tortqilar choʻzilishda; tirgaklar siqilishda.', 'Har bir tugun muvozanatda: ΣF_x = 0, ΣF_y = 0.', 'Oddiy tom fermasi: C = W / (2 sin θ), T = W / (2 tan θ).'],
  hk: 'Temir yoʻl koʻprigi, kran yoki elektr ustuniga diqqat bilan qarang: ularning hammasi uchburchaklardan iborat. Nima uchun kvadratlar emas, aynan uchburchaklar?',
  tz: 'Keyingi safar: egri tosh qatori qanday qilib yoʻlni ushlab tura oladi.',
  q: trussQs.uz,
};

// ─────────────────────────────── Arches ───────────────────────────────

const archQs = bank('s-arches', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why were stone bridges built as arches rather than flat beams?', o: ['Stone is strong when squeezed but weak when stretched, and an arch keeps every stone in compression', 'Arches use more stone', 'Flat stone beams are too light', 'Arches look older'], e: 'A flat stone beam bends, stretching its underside until it cracks. In an arch, the load pushes the stones together, which stone resists very well.', h: 'Is stone better at being squeezed or stretched?' },
    uz: { p: 'Nima uchun tosh koʻpriklar tekis toʻsinlar emas, ravoqlar shaklida qurilgan?', o: ['Tosh siqilganda mustahkam, choʻzilganda esa zaif, ravoq esa har bir toshni siqilishda saqlaydi', 'Ravoqlar koʻproq tosh ishlatadi', 'Tekis tosh toʻsinlar juda yengil', 'Ravoqlar qadimiyroq koʻrinadi'], e: 'Tekis tosh toʻsin egiladi va pastki tomonini yorilguncha choʻzadi. Ravoqda yuk toshlarni bir-biriga itaradi, tosh bunga juda yaxshi qarshilik koʻrsatadi.', h: 'Tosh siqilishga yaxshiroq chidaydimi yoki choʻzilishgami?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An arch pushes outwards on its supports as well as downwards.', e: 'True. The compressive force in the arch reaches the ground at a slant, so it has a horizontal part — the thrust — that tries to push the feet apart.', h: 'Which way does the force in the arch point at its feet?' },
    uz: { p: 'Ravoq tayanchlarini pastga bilan birga tashqariga ham itaradi.', e: 'Toʻgʻri. Ravoqdagi siquvchi kuch yerga qiya yetib boradi, shuning uchun uning gorizontal qismi — tirgovich kuchi bor, u oyoqlarni bir-biridan uzoqlashtirishga harakat qiladi.', h: 'Ravoqdagi kuch oyoqlarida qaysi tomonga yoʻnalgan?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What must stop the feet of an arch spreading apart?', o: ['Solid abutments, buttresses or a tie across the base', 'Nothing: arches never push outwards', 'A heavier keystone only', 'Painting the arch'], e: 'The outward thrust must be resisted, by heavy abutments in the ground, by buttresses (in cathedrals), or by a tie rod joining the two feet.', h: 'What pushes back against the thrust?' },
    uz: { p: 'Ravoq oyoqlarining bir-biridan uzoqlashishini nima toʻxtatishi kerak?', o: ['Mustahkam tayanch devorlari, kontrforslar yoki asos boʻylab tortqi', 'Hech narsa: ravoqlar hech qachon tashqariga itarmaydi', 'Faqat ogʻirroq qulf tosh', 'Ravoqni boʻyash'], e: 'Tashqariga tirgovich kuchiga qarshilik koʻrsatish kerak — yerdagi ogʻir tayanch devorlari, kontrforslar (soborlarda) yoki ikki oyoqni birlashtiruvchi tortqi sterjen bilan.', h: 'Tirgovich kuchiga nima qarshi itaradi?' },
  },
  {
    t: 'num', a: 2.89, u: 'kN', d: 2, tol: 0.02,
    en: { p: 'Model an arch as two straight struts meeting at the top, each at 60° to the horizontal, with a 10 kN load at the crown. What is the horizontal thrust at each foot? (tan 60° = 1.732)', s: ['H = W / (2 tan θ)', '= 10 / (2 × 1.732) = 10 / 3.464', '= 2.89 kN'], e: 'A tall, steep arch pushes outwards only gently.', h: 'H = W / (2 tan θ).' },
    uz: { p: 'Ravoqni tepada uchrashuvchi, har biri gorizontalga 60° dagi ikkita toʻgʻri tirgak sifatida modellashtiring, choʻqqisida 10 kN yuk bor. Har bir oyoqdagi gorizontal tirgovich kuchi qancha? (tan 60° = 1.732)', s: ['H = W / (2 tan θ)', '= 10 / (2 × 1.732) = 10 / 3.464', '= 2.89 kN'], e: 'Baland, tik ravoq tashqariga faqat yengil itaradi.', h: 'H = W / (2 tan θ).' },
  },
  {
    t: 'num', a: 8.66, u: 'kN', d: 3, tol: 0.02,
    en: { p: 'The same 10 kN load sits on a flatter arch, modelled as two struts at 30° to the horizontal. What is the horizontal thrust at each foot? (tan 30° = 0.577)', s: ['H = W / (2 tan θ)', '= 10 / (2 × 0.577) = 10 / 1.155', '= 8.66 kN'], e: 'The flatter arch pushes outwards three times as hard as the steeper one — its abutments must be much stronger.', h: 'H = W / (2 tan θ).' },
    uz: { p: 'Oʻsha 10 kN yuk gorizontalga 30° dagi ikki tirgak sifatida modellashtirilgan tekisroq ravoqda turibdi. Har bir oyoqdagi gorizontal tirgovich kuchi qancha? (tan 30° = 0.577)', s: ['H = W / (2 tan θ)', '= 10 / (2 × 0.577) = 10 / 1.155', '= 8.66 kN'], e: 'Tekisroq ravoq tikrogʻidan uch baravar kuchliroq tashqariga itaradi — uning tayanch devorlari ancha mustahkam boʻlishi kerak.', h: 'H = W / (2 tan θ).' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the outward thrust of an arch change as it is made flatter?', o: ['It increases', 'It decreases', 'It stays the same', 'It becomes zero'], e: 'H = W / (2 tan θ): a smaller angle means a smaller tan θ and a larger thrust.', h: 'Compare 60° and 30°.' },
    uz: { p: 'Ravoq tekisroq qilinganda uning tashqariga tirgovich kuchi qanday oʻzgaradi?', o: ['Ortadi', 'Kamayadi', 'Oʻzgarmaydi', 'Nolga teng boʻladi'], e: 'H = W / (2 tan θ): kichikroq burchak kichikroq tan θ va kattaroq tirgovich kuchini bildiradi.', h: '60° va 30° ni solishtiring.' },
  },
  {
    t: 'num', a: 5, u: 'kN', d: 2,
    en: { p: 'For the arch with struts at 60° and a 10 kN crown load, what vertical force does each foot carry?', s: ['By symmetry, the feet share the load equally', 'V = 10 / 2', 'V = 5 kN'], e: 'Each foot carries half the load downwards plus its share of the outward thrust.', h: 'Symmetry.' },
    uz: { p: '60° dagi tirgaklari va choʻqqisida 10 kN yuki boʻlgan ravoq uchun har bir oyoq qanday vertikal kuch koʻtaradi?', s: ['Simmetriyaga koʻra oyoqlar yukni teng boʻlishadi', 'V = 10 / 2', 'V = 5 kN'], e: 'Har bir oyoq yukning yarmini pastga va tashqariga tirgovich kuchidagi ulushini koʻtaradi.', h: 'Simmetriya.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the keystone of a stone arch?', o: ['The wedge-shaped stone at the top that locks the others in place', 'The heaviest stone at the base', 'The ground under the arch', 'A metal tie'], e: 'Until the keystone is placed, the arch must be held up on a wooden frame (centring). Once it is in, the wedge-shaped stones push on each other and the arch stands.', h: 'It is the last stone to go in.' },
    uz: { p: 'Tosh ravoqning qulf toshi nima?', o: ['Tepadagi, qolganlarini joyida qulflaydigan pona shaklidagi tosh', 'Asosdagi eng ogʻir tosh', 'Ravoq ostidagi yer', 'Metall tortqi'], e: 'Qulf tosh qoʻyilmaguncha ravoqni yogʻoch qolipda ushlab turish kerak. U qoʻyilgach, pona shaklidagi toshlar bir-birini itaradi va ravoq turadi.', h: 'U oxirgi qoʻyiladigan tosh.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A stone arch needs mortar (cement) between its stones to stand up.', e: 'False. Many ancient arches have no mortar at all: the compressive forces press the stones together and friction stops them sliding. Mortar mainly keeps out weather.', h: 'What holds the stones together in compression?' },
    uz: { p: 'Tosh ravoq turishi uchun toshlari orasida qorishma (sement) boʻlishi kerak.', e: 'Notoʻgʻri. Koʻp qadimiy ravoqlarda umuman qorishma yoʻq: siquvchi kuchlar toshlarni bir-biriga bosadi, ishqalanish esa ularning sirpanishini toʻxtatadi. Qorishma asosan ob-havodan himoya qiladi.', h: 'Siqilishda toshlarni nima birga ushlab turadi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each structure with the main type of force in its key members.', pairs: [['Stone arch', 'compression'], ['Suspension bridge cable', 'tension'], ['Roof truss rafter', 'compression (again)'], ['Roof truss tie', 'tension (again)']], e: 'Arches are pushed; cables are pulled. Trusses mix both.', h: 'Pushed or pulled?' },
    uz: { p: 'Har bir inshootni uning asosiy elementlaridagi kuchning asosiy turi bilan moslang.', pairs: [['Tosh ravoq', 'siqilish'], ['Osma koʻprik trosi', 'choʻzilish'], ['Tom fermasi stropilasi', 'siqilish (yana)'], ['Tom fermasi tortqisi', 'choʻzilish (yana)']], e: 'Ravoqlar itariladi; troslar tortiladi. Fermalar ikkalasini aralashtiradi.', h: 'Itariladimi yoki tortiladimi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A hanging chain forms a curve called a catenary. Why do builders turn that curve upside down for the ideal shape of an arch?', o: ['A hanging chain is in pure tension; flipped over, the same shape is in pure compression with no bending', 'Chains are made of stone', 'It makes the arch flatter', 'It is only for decoration'], e: 'Each link of a hanging chain is pulled exactly along the chain. Inverting the shape reverses every force, giving an arch where every part is pushed along its own line — ideal for stone.', h: 'What happens to tension when the shape is turned upside down?' },
    uz: { p: 'Osilgan zanjir zanjir chizigʻi (katenar) deb ataladigan egri chiziq hosil qiladi. Nima uchun quruvchilar ravoqning ideal shakli uchun bu egri chiziqni teskari aylantiradi?', o: ['Osilgan zanjir sof choʻzilishda; teskari aylantirilganda xuddi shu shakl egilishsiz sof siqilishda boʻladi', 'Zanjirlar toshdan yasalgan', 'Bu ravoqni tekisroq qiladi', 'Bu faqat bezak uchun'], e: 'Osilgan zanjirning har bir boʻgʻini aynan zanjir boʻylab tortiladi. Shaklni teskari aylantirish har bir kuchni teskarisiga oʻzgartiradi va har bir qismi oʻz chizigʻi boʻylab itariladigan ravoq hosil qiladi — tosh uchun ideal.', h: 'Shakl teskari aylantirilganda choʻzilishga nima boʻladi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for building a stone arch in order.', items: ['Build a temporary wooden frame (centring) in the shape of the arch', 'Lay wedge-shaped stones from both feet upwards on the frame', 'Place the keystone at the top', 'Remove the frame: the arch now stands by compression'], e: 'The frame holds the stones until the keystone completes the arch; then the stones support each other.', h: 'Frame first, keystone last, then remove the frame.' },
    uz: { p: 'Tosh ravoq qurish bosqichlarini tartiblang.', items: ['Ravoq shaklida vaqtinchalik yogʻoch qolip qurish', 'Pona shaklidagi toshlarni qolip ustida ikkala oyoqdan yuqoriga qarab terish', 'Qulf toshni tepaga qoʻyish', 'Qolipni olib tashlash: ravoq endi siqilish hisobiga turadi'], e: 'Qolip qulf tosh ravoqni yakunlaguncha toshlarni ushlab turadi; soʻng toshlar bir-birini ushlab turadi.', h: 'Avval qolip, oxirida qulf tosh, soʻng qolipni olib tashlash.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student models a bridge arch as two struts at 45° with a 20 kN load at the crown. Which line is wrong?', lines: ['By symmetry each foot carries 10 kN vertically', 'Each strut force C satisfies 2C sin 45° = 20, so C = 14.1 kN', 'The horizontal thrust at each foot is C cos 45° = 10 kN', 'Because the feet share the load, there is no outward thrust to resist'], e: 'Line 3 shows a 10 kN outward thrust at each foot. It must be resisted by abutments or a tie, or the arch will spread and collapse.', h: 'Compare line 4 with line 3.' },
    uz: { p: 'Oʻquvchi koʻprik ravogʻini choʻqqisida 20 kN yuki boʻlgan, 45° dagi ikki tirgak sifatida modellashtiradi. Qaysi qator notoʻgʻri?', lines: ['Simmetriyaga koʻra har bir oyoq vertikal 10 kN koʻtaradi', 'Har bir tirgak kuchi C uchun 2C sin 45° = 20, demak C = 14.1 kN', 'Har bir oyoqdagi gorizontal tirgovich kuchi C cos 45° = 10 kN', 'Oyoqlar yukni boʻlishgani uchun qarshilik koʻrsatish kerak boʻlgan tashqariga kuch yoʻq'], e: '3-qator har bir oyoqda tashqariga 10 kN tirgovich kuchini koʻrsatadi. Unga tayanch devorlari yoki tortqi qarshilik koʻrsatishi kerak, aks holda ravoq kerilib, qulaydi.', h: '4-qatorni 3-qator bilan solishtiring.' },
  },
  {
    t: 'num', a: 10, u: 'kN', d: 2,
    en: { p: 'An arch modelled as two struts at 45° carries a 20 kN crown load. What is the horizontal thrust at each foot?', s: ['H = W / (2 tan 45°)', '= 20 / (2 × 1)', '= 10 kN'], e: 'At 45° the thrust equals the vertical force at each foot.', h: 'tan 45° = 1.' },
    uz: { p: '45° dagi ikki tirgak sifatida modellashtirilgan ravoq choʻqqisida 20 kN yuk koʻtaradi. Har bir oyoqdagi gorizontal tirgovich kuchi qancha?', s: ['H = W / (2 tan 45°)', '= 20 / (2 × 1)', '= 10 kN'], e: '45° da tirgovich kuchi har bir oyoqdagi vertikal kuchga teng.', h: 'tan 45° = 1.' },
  },
  {
    t: 'fill', a: 0, u: 'kN', d: 2,
    en: { p: 'Complete the sentence.', sen: 'If the two “struts” of an arch were perfectly vertical columns, the horizontal thrust at their feet would be ___ kN.', e: 'Vertical columns push straight down; there is no horizontal component. That is a pair of pillars, not an arch.', h: 'tan 90° is infinite.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar ravoqning ikki “tirgagi” mutlaqo vertikal ustunlar boʻlsa, ularning oyoqlaridagi gorizontal tirgovich kuchi ___ kN boʻlardi.', e: 'Vertikal ustunlar toʻgʻri pastga itaradi; gorizontal tashkil etuvchi yoʻq. Bu ravoq emas, bir juft ustun.', h: 'tan 90° cheksiz.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Medieval cathedrals have “flying buttresses” — stone props leaning against the outside of the walls. What do they do?', o: ['They push inwards on the walls to balance the outward thrust of the stone vaults', 'They hold the roof up from below', 'They are only decorative', 'They pull the walls outwards'], e: 'Tall stone vaults push the tops of the walls outwards. The buttresses carry that thrust down to the ground, so the walls can be thin and full of windows.', h: 'What does an arch do to its supports?' },
    uz: { p: 'Oʻrta asr soborlarida “uchuvchi kontrforslar” bor — devorlarning tashqi tomoniga suyangan tosh tayanchlar. Ular nima qiladi?', o: ['Ular tosh gumbazlarning tashqariga tirgovich kuchini muvozanatlash uchun devorlarni ichkariga itaradi', 'Ular tomni pastdan ushlab turadi', 'Ular faqat bezak', 'Ular devorlarni tashqariga tortadi'], e: 'Baland tosh gumbazlar devorlar tepasini tashqariga itaradi. Kontrforslar bu kuchni yerga uzatadi, shuning uchun devorlar yupqa va derazalarga toʻla boʻlishi mumkin.', h: 'Ravoq tayanchlariga nima qiladi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A tied arch has a horizontal tie between its feet, which carries the outward thrust in tension so the supports only need to carry vertical forces.', e: 'True. The tie and the arch together form a closed system: the arch is in compression, the tie in tension, and the supports just hold it up.', h: 'Compare with the roof truss tie.' },
    uz: { p: 'Tortqili ravoqda oyoqlari orasida gorizontal tortqi bor, u tashqariga tirgovich kuchini choʻzilishda koʻtaradi, shuning uchun tayanchlar faqat vertikal kuchlarni koʻtarishi kerak.', e: 'Toʻgʻri. Tortqi va ravoq birgalikda yopiq tizim hosil qiladi: ravoq siqilishda, tortqi choʻzilishda, tayanchlar esa uni shunchaki ushlab turadi.', h: 'Tom fermasi tortqisi bilan solishtiring.' },
  },
  {
    t: 'num', a: 3, u: '', d: 3,
    en: { p: 'How many times larger is the thrust of an arch with struts at 30° than one with struts at 60°, for the same load? (tan 30° = 0.577, tan 60° = 1.732)', s: ['Ratio = tan 60° / tan 30°', '= 1.732 / 0.577', '= 3'], e: 'Halving the rise angle from 60° to 30° triples the outward thrust.', h: 'H is inversely proportional to tan θ.' },
    uz: { p: 'Bir xil yuk uchun tirgaklari 30° dagi ravoqning tirgovich kuchi tirgaklari 60° dagisidan necha baravar katta? (tan 30° = 0.577, tan 60° = 1.732)', s: ['Nisbat = tan 60° / tan 30°', '= 1.732 / 0.577', '= 3'], e: 'Koʻtarilish burchagini 60° dan 30° ga kamaytirish tashqariga tirgovich kuchini uch baravar oshiradi.', h: 'H tan θ ga teskari proporsional.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are the stones of an arch cut into wedge shapes?', o: ['So that each stone is pushed against its neighbours along the curve, locking them together', 'Wedges are lighter', 'Wedges are easier to carry', 'So the arch can bend'], e: 'Wedge-shaped stones (voussoirs) fit the curve so that compressive forces pass squarely from one stone to the next.', h: 'How do the stones press on each other around a curve?' },
    uz: { p: 'Nima uchun ravoq toshlari pona shaklida kesiladi?', o: ['Har bir tosh egri chiziq boʻylab qoʻshnilariga itarilib, ularni bir-biriga qulflashi uchun', 'Ponalar yengilroq', 'Ponalarni tashish osonroq', 'Ravoq egila olishi uchun'], e: 'Pona shaklidagi toshlar egri chiziqqa shunday mos keladiki, siquvchi kuchlar bir toshdan keyingisiga toʻgʻri oʻtadi.', h: 'Egri chiziq boʻylab toshlar bir-birini qanday bosadi?' },
  },
  {
    t: 'num', a: 1.4, u: 'N', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: you build a model arch from two wooden struts hinged at the top, each at 60° to the bench, and connect their feet with a string through a newton-meter. A 500 g mass hangs from the crown. What should the newton-meter read? (g = 10 N/kg; tan 60° = 1.732)', s: ['W = 0.500 × 10 = 5.0 N', 'H = W / (2 tan 60°) = 5.0 / 3.464', 'H ≈ 1.4 N'], e: 'The string acts as the tie of a tied arch. Lower the crown (flatter struts) and watch the reading rise.', h: 'The tie carries the horizontal thrust.' },
    uz: { p: 'Amaliy: tepada sharnirli birlashtirilgan, har biri skameykaga 60° dagi ikki yogʻoch tirgakdan ravoq modelini yasaysiz va ularning oyoqlarini dinamometr orqali oʻtgan ip bilan bogʻlaysiz. Choʻqqidan 500 g massa osilgan. Dinamometr nimani koʻrsatishi kerak? (g = 10 N/kg; tan 60° = 1.732)', s: ['W = 0.500 × 10 = 5.0 N', 'H = W / (2 tan 60°) = 5.0 / 3.464', 'H ≈ 1.4 N'], e: 'Ip tortqili ravoqning tortqisi vazifasini bajaradi. Choʻqqini pasaytiring (tekisroq tirgaklar) va koʻrsatkich ortishini kuzating.', h: 'Tortqi gorizontal tirgovich kuchini koʻtaradi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you build a model arch from foam blocks without a tie, standing on a smooth table. When you press on the crown, the feet slide apart and it collapses. What would fix this most simply?', o: ['Put the feet against fixed blocks (abutments) or tie them together', 'Press harder on the crown', 'Use lighter foam blocks', 'Make the arch flatter'], e: 'The outward thrust needs something to push against. On a smooth table, friction alone is too small. A flatter arch would make it worse.', h: 'What resists the outward thrust?' },
    uz: { p: 'Amaliy: penoplast bloklardan tortqisiz ravoq modelini yasab, silliq stolga qoʻyasiz. Choʻqqini bosganingizda oyoqlari bir-biridan sirpanib ketadi va u qulaydi. Buni eng oddiy usulda qanday tuzatish mumkin?', o: ['Oyoqlarni mahkam bloklarga (tayanch devorlarga) tirash yoki ularni bir-biriga bogʻlash', 'Choʻqqini kuchliroq bosish', 'Yengilroq penoplast bloklardan foydalanish', 'Ravoqni tekisroq qilish'], e: 'Tashqariga tirgovich kuchiga itarishi uchun nimadir kerak. Silliq stolda faqat ishqalanish juda kichik. Tekisroq ravoq vaziyatni yomonlashtirardi.', h: 'Tashqariga tirgovich kuchiga nima qarshilik koʻrsatadi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which material is an arch best suited to?', o: ['Stone or brick, which is strong in compression', 'Rope, which is strong in tension', 'Rubber, which stretches easily', 'Paper'], e: 'Arches carry their loads by compression, which suits masonry perfectly.', h: 'What kind of force does an arch carry?' },
    uz: { p: 'Ravoq qaysi materialga eng mos?', o: ['Siqilishda mustahkam tosh yoki gʻisht', 'Choʻzilishda mustahkam arqon', 'Oson choʻziladigan rezina', 'Qogʻoz'], e: 'Ravoqlar yuklarini siqilish orqali koʻtaradi, bu esa tosh-gʻisht ishiga juda mos.', h: 'Ravoq qanday kuch koʻtaradi?' },
  },
  {
    t: 'num', a: 2.5, u: 'kN', d: 2,
    en: { p: 'An arch carries a 5 kN load at its crown. What vertical force does each of its two feet carry?', s: ['By symmetry the feet share the load', 'V = 5 / 2', 'V = 2.5 kN'], e: 'Each foot takes half the load downwards, whatever the shape; the shape only changes the outward thrust.', h: 'Symmetry.' },
    uz: { p: 'Ravoq choʻqqisida 5 kN yuk koʻtaradi. Uning ikki oyogʻidan har biri qanday vertikal kuch koʻtaradi?', s: ['Simmetriyaga koʻra oyoqlar yukni boʻlishadi', 'V = 5 / 2', 'V = 2.5 kN'], e: 'Shakldan qatʼi nazar har bir oyoq yukning yarmini pastga oladi; shakl faqat tashqariga tirgovich kuchini oʻzgartiradi.', h: 'Simmetriya.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Arches are mainly used with materials that are strong in tension, such as rope.', e: 'False. A rope arch would simply collapse: arches carry loads in compression, which suits stone, brick and concrete.', h: 'Can you push with a rope?' },
    uz: { p: 'Ravoqlar asosan arqon kabi choʻzilishda mustahkam materiallar bilan ishlatiladi.', e: 'Notoʻgʻri. Arqon ravoq shunchaki qulab tushardi: ravoqlar yukni siqilishda koʻtaradi, bu tosh, gʻisht va betonga mos.', h: 'Arqon bilan itara olasizmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do arch bridges usually sit on solid rock or very heavy foundations at each end?', o: ['The feet must resist a large outward thrust as well as a downward load', 'Rock makes the arch lighter', 'Arches cannot stand on any other ground', 'To stop the arch rusting'], e: 'Soft ground could move outwards under the thrust and let the arch spread. Rock or massive abutments hold the feet in place.', h: 'What extra force do the feet of an arch exert?' },
    uz: { p: 'Nima uchun ravoqli koʻpriklar odatda har bir uchida mustahkam qoya yoki juda ogʻir poydevorga oʻrnatiladi?', o: ['Oyoqlar pastga yukdan tashqari katta tashqariga tirgovich kuchiga ham qarshilik koʻrsatishi kerak', 'Qoya ravoqni yengillashtiradi', 'Ravoqlar boshqa hech qanday yerda tura olmaydi', 'Ravoqning zanglashini toʻxtatish uchun'], e: 'Yumshoq yer tirgovich kuchi ostida tashqariga siljib, ravoqning kerilishiga yoʻl qoʻyishi mumkin. Qoya yoki ulkan tayanch devorlari oyoqlarni joyida ushlab turadi.', h: 'Ravoq oyoqlari qanday qoʻshimcha kuch bilan taʼsir etadi?' },
  },
]);

export const sArches: Lesson = {
  id: 's-arches',
  title: 'Arches',
  tagline: 'Push the stones together and they hold each other up',
  level: 3,
  hook: 'Roman stone bridges with no cement have stood for two thousand years. How can loose stones, piled in a curve, carry carts and lorries?',
  teaser: 'Next time: what really happens inside a material when you pull it.',
  concepts: [
    { heading: 'All in compression', body: 'Stone and brick are strong when **squeezed** but weak when **stretched**. A flat stone beam bends and cracks underneath; an **arch** carries its load so that every stone is pushed against its neighbours — pure **compression**.' },
    { heading: 'The outward thrust', body: 'The compression in an arch reaches the ground at a slant, so each foot pushes **down and outwards**. Modelling an arch as two struts at θ to the horizontal with a load W at the crown, the horizontal **thrust** at each foot is **H = W / (2 tan θ)**.' },
    { heading: 'Flatter arches push harder', body: 'As the arch gets flatter, tan θ shrinks and the thrust **grows**: halving the angle from 60° to 30° triples it. The thrust must be resisted by **abutments**, **buttresses** or a **tie** joining the feet, or the arch spreads and collapses.' },
    { heading: 'Building an arch', body: 'Wedge-shaped stones are laid on a temporary frame; the **keystone** at the top locks them together, and the frame can be removed. The ideal shape is an upside-down **hanging chain**: the chain is in pure tension, so the inverted arch is in pure compression.' },
  ],
  formulas: [
    {
      name: 'Horizontal thrust of an arch',
      expr: 'H = W / (2 tan θ)',
      vars: [
        { sym: 'H', meaning: 'horizontal thrust at each foot', unit: 'N' },
        { sym: 'W', meaning: 'load at the crown', unit: 'N' },
        { sym: 'θ', meaning: 'angle of each “strut” to the horizontal', unit: '°' },
      ],
      note: 'Arch modelled as two straight struts meeting at the crown. Each foot also carries W/2 downwards.',
    },
  ],
  visual: { kind: 'vector-add', caption: 'At each foot of an arch, the push along the arch splits into a downward part and an outward part — the thrust that abutments must resist.' },
  worked: {
    title: 'A steep arch and a flat arch',
    steps: ['A 10 kN load sits at the crown', 'Steep arch, struts at 60°: H = 10 / (2 × 1.732) = 2.89 kN', 'Flat arch, struts at 30°: H = 10 / (2 × 0.577) = 8.66 kN', 'The flat arch needs abutments three times as strong'],
  },
  objectives: ['Explain why arches suit materials that are strong in compression', 'Calculate the horizontal thrust of a simple arch model', 'Explain how abutments, buttresses and ties resist the thrust'],
  realWorld: 'Gothic cathedrals use flying buttresses to carry the outward thrust of their stone vaults to the ground, which is what lets their walls be so tall and full of glass.',
  questions: archQs.questions,
  review: ['An arch keeps its material in compression.', 'Each foot pushes down and outwards.', 'Thrust: H = W / (2 tan θ); flatter arches push harder.', 'Abutments, buttresses or ties must resist the thrust.'],
};

export const sArchesUz: LessonPack = {
  c: [
    ['Hammasi siqilishda', 'Tosh va gʻisht **siqilganda** mustahkam, **choʻzilganda** esa zaif. Tekis tosh toʻsin egiladi va pastidan yoriladi; **ravoq** esa yukini shunday koʻtaradiki, har bir tosh qoʻshnilariga itariladi — sof **siqilish**.'],
    ['Tashqariga tirgovich kuchi', 'Ravoqdagi siqilish yerga qiya yetib boradi, shuning uchun har bir oyoq **pastga va tashqariga** itaradi. Ravoqni choʻqqisida W yuki bor, gorizontalga θ dagi ikki tirgak sifatida modellashtirsak, har bir oyoqdagi gorizontal **tirgovich kuchi** **H = W / (2 tan θ)**.'],
    ['Tekisroq ravoqlar kuchliroq itaradi', 'Ravoq tekislashgan sari tan θ kichrayadi va tirgovich kuchi **ortadi**: burchakni 60° dan 30° ga kamaytirish uni uch baravar oshiradi. Bu kuchga **tayanch devorlari**, **kontrforslar** yoki oyoqlarni birlashtiruvchi **tortqi** qarshilik koʻrsatishi kerak, aks holda ravoq kerilib qulaydi.'],
    ['Ravoq qurish', 'Pona shaklidagi toshlar vaqtinchalik qolipga teriladi; tepadagi **qulf tosh** ularni bir-biriga qulflaydi va qolipni olib tashlash mumkin. Ideal shakl — teskari aylantirilgan **osilgan zanjir**: zanjir sof choʻzilishda, shuning uchun teskari ravoq sof siqilishda.'],
  ],
  f: [{ n: 'Ravoqning gorizontal tirgovich kuchi', v: ['har bir oyoqdagi gorizontal tirgovich kuchi', 'choʻqqidagi yuk', 'har bir “tirgak”ning gorizontalga burchagi'], note: 'Ravoq choʻqqida uchrashuvchi ikki toʻgʻri tirgak sifatida modellashtirilgan. Har bir oyoq pastga W/2 ham koʻtaradi.' }],
  cap: 'Ravoqning har bir oyogʻida ravoq boʻylab itarish pastga qism va tashqariga qismga — tayanch devorlari qarshilik koʻrsatishi kerak boʻlgan tirgovich kuchiga ajraladi.',
  w: { t: 'Tik va tekis ravoq', s: ['Choʻqqida 10 kN yuk turibdi', 'Tik ravoq, tirgaklar 60° da: H = 10 / (2 × 1.732) = 2.89 kN', 'Tekis ravoq, tirgaklar 30° da: H = 10 / (2 × 0.577) = 8.66 kN', 'Tekis ravoqqa uch baravar mustahkam tayanch devorlari kerak'] },
  obj: ['Nima uchun ravoqlar siqilishda mustahkam materiallarga mos ekanini tushuntirish', 'Oddiy ravoq modelining gorizontal tirgovich kuchini hisoblash', 'Tayanch devorlari, kontrforslar va tortqilar tirgovich kuchiga qanday qarshilik koʻrsatishini tushuntirish'],
  rw: 'Gotika soborlari tosh gumbazlarining tashqariga tirgovich kuchini yerga uzatish uchun uchuvchi kontrforslardan foydalanadi — aynan shu ularning devorlarini shunchalik baland va shishaga toʻla qilishga imkon beradi.',
  r: ['Ravoq materialini siqilishda saqlaydi.', 'Har bir oyoq pastga va tashqariga itaradi.', 'Tirgovich kuchi: H = W / (2 tan θ); tekisroq ravoqlar kuchliroq itaradi.', 'Tayanch devorlari, kontrforslar yoki tortqilar tirgovich kuchiga qarshilik koʻrsatishi kerak.'],
  hk: 'Sementsiz Rim tosh koʻpriklari ikki ming yildan beri turibdi. Egri chiziq boʻylab terilgan boʻsh toshlar qanday qilib aravalar va yuk mashinalarini koʻtara oladi?',
  tz: 'Keyingi safar: materialni tortganingizda uning ichida aslida nima sodir boʻladi.',
  q: archQs.uz,
};

export const NEW_STATICS_9 = [
  { unitId: 'statics-u5', lesson: sBridge, uz: sBridgeUz, title: 'Koʻpriklar va harakatlanuvchi yuklar', tagline: 'Mashina yurgan sari yuk bir tayanchdan ikkinchisiga oʻtadi', prediction: { en: 'A lorry is a quarter of the way across a bridge. What share of its weight does the far support carry?', uz: 'Yuk mashinasi koʻprik uzunligining choragida. Uzoqdagi tayanch uning ogʻirligining qancha qismini koʻtaradi?' } },
  { unitId: 'statics-u5', lesson: sTrusses, uz: sTrussesUz, title: 'Fermalar', tagline: 'Itaradigan va tortadigan uchburchaklar', prediction: { en: 'A square frame made of four rods wobbles. What single extra rod would make it rigid?', uz: 'Toʻrt sterjendan yasalgan kvadrat rama chayqaladi. Qaysi bitta qoʻshimcha sterjen uni qattiq qiladi?' } },
  { unitId: 'statics-u5', lesson: sArches, uz: sArchesUz, title: 'Ravoqlar', tagline: 'Toshlarni bir-biriga itaring — ular bir-birini ushlab turadi', prediction: { en: 'Two arches carry the same load, one tall and steep, one low and flat. Which pushes outwards harder on its feet?', uz: 'Ikki ravoq bir xil yuk koʻtaradi: biri baland va tik, biri past va tekis. Qaysi biri oyoqlarini tashqariga kuchliroq itaradi?' } },
];
