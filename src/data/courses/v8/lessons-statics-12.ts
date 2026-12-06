import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 12 (unit “Materials and Elasticity”): springs in series and parallel, choosing materials. */

// ─────────────────────────────── Springs in Series and Parallel ───────────────────────────────

const comboQs = bank('s-springs-combo', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Two identical springs hang side by side (in parallel) and share a load. Compared with one spring, the pair is…', o: ['twice as stiff', 'half as stiff', 'just as stiff', 'four times as stiff'], e: 'Each spring carries half the load, so each stretches half as much: the pair has double the spring constant.', h: 'How much of the load does each spring carry?' },
    uz: { p: 'Ikki bir xil prujina yonma-yon (parallel) osilgan va yukni boʻlishadi. Bitta prujinaga nisbatan juftlik…', o: ['ikki baravar qattiq', 'ikki baravar yumshoq', 'xuddi shunday qattiq', 'toʻrt baravar qattiq'], e: 'Har bir prujina yukning yarmini koʻtaradi, shuning uchun har biri yarim miqdorga choʻziladi: juftlikning bikrligi ikki baravar.', h: 'Har bir prujina yukning qancha qismini koʻtaradi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Two identical springs are joined end to end (in series) and carry a load. Compared with one spring, the pair is…', o: ['half as stiff', 'twice as stiff', 'just as stiff', 'a quarter as stiff'], e: 'Each spring carries the full load and stretches by the same amount as one spring alone, so the total stretch doubles: half the stiffness.', h: 'Each spring feels the whole load.' },
    uz: { p: 'Ikki bir xil prujina uchma-uch (ketma-ket) ulangan va yuk koʻtaradi. Bitta prujinaga nisbatan juftlik…', o: ['ikki baravar yumshoq', 'ikki baravar qattiq', 'xuddi shunday qattiq', 'toʻrt baravar yumshoq'], e: 'Har bir prujina toʻliq yukni koʻtaradi va yolgʻiz prujina kabi choʻziladi, shuning uchun umumiy choʻzilish ikki baravar: bikrlik yarmi.', h: 'Har bir prujina butun yukni sezadi.' },
  },
  {
    t: 'num', a: 200, u: 'N/m', d: 1,
    en: { p: 'Two springs of 100 N/m each are placed in parallel. What is the combined spring constant?', s: ['k = k₁ + k₂', '= 100 + 100', '= 200 N/m'], e: 'In parallel, spring constants simply add.', h: 'Parallel: add.' },
    uz: { p: 'Har biri 100 N/m boʻlgan ikki prujina parallel ulangan. Umumiy bikrlik qancha?', s: ['k = k₁ + k₂', '= 100 + 100', '= 200 N/m'], e: 'Parallel ulanishda bikrliklar shunchaki qoʻshiladi.', h: 'Parallel: qoʻshing.' },
  },
  {
    t: 'num', a: 50, u: 'N/m', d: 2,
    en: { p: 'Two springs of 100 N/m each are joined in series. What is the combined spring constant?', s: ['1/k = 1/k₁ + 1/k₂ = 1/100 + 1/100', '1/k = 2/100', 'k = 50 N/m'], e: 'In series, the reciprocals add, so the combination is softer than either spring.', h: 'Series: add the reciprocals.' },
    uz: { p: 'Har biri 100 N/m boʻlgan ikki prujina ketma-ket ulangan. Umumiy bikrlik qancha?', s: ['1/k = 1/k₁ + 1/k₂ = 1/100 + 1/100', '1/k = 2/100', 'k = 50 N/m'], e: 'Ketma-ket ulanishda teskari qiymatlar qoʻshiladi, shuning uchun birikma har bir prujinadan yumshoqroq.', h: 'Ketma-ket: teskari qiymatlarni qoʻshing.' },
  },
  {
    t: 'num', a: 20, u: 'N/m', d: 2,
    en: { p: 'Springs of 30 N/m and 60 N/m are joined in series. What is the combined spring constant?', s: ['1/k = 1/30 + 1/60 = 2/60 + 1/60 = 3/60', '1/k = 1/20', 'k = 20 N/m'], e: 'The series combination (20 N/m) is softer than the softer spring (30 N/m).', h: 'Use a common denominator.' },
    uz: { p: '30 N/m va 60 N/m prujinalar ketma-ket ulangan. Umumiy bikrlik qancha?', s: ['1/k = 1/30 + 1/60 = 2/60 + 1/60 = 3/60', '1/k = 1/20', 'k = 20 N/m'], e: 'Ketma-ket birikma (20 N/m) yumshoqroq prujinadan (30 N/m) ham yumshoqroq.', h: 'Umumiy maxrajdan foydalaning.' },
  },
  {
    t: 'num', a: 90, u: 'N/m', d: 1,
    en: { p: 'Springs of 30 N/m and 60 N/m are placed in parallel. What is the combined spring constant?', s: ['k = k₁ + k₂', '= 30 + 60', '= 90 N/m'], e: 'The parallel combination is stiffer than either spring alone.', h: 'Parallel: add.' },
    uz: { p: '30 N/m va 60 N/m prujinalar parallel ulangan. Umumiy bikrlik qancha?', s: ['k = k₁ + k₂', '= 30 + 60', '= 90 N/m'], e: 'Parallel birikma har bir yolgʻiz prujinadan qattiqroq.', h: 'Parallel: qoʻshing.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In a series combination, each spring carries the full load.', e: 'True. The load hangs from the bottom spring, which pulls on the top spring with the same force — each one feels the whole load.', h: 'Follow the force up the chain.' },
    uz: { p: 'Ketma-ket birikmada har bir prujina toʻliq yukni koʻtaradi.', e: 'Toʻgʻri. Yuk pastki prujinaga osilgan, u yuqori prujinani xuddi shunday kuch bilan tortadi — har biri butun yukni sezadi.', h: 'Kuchni zanjir boʻylab yuqoriga kuzating.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In a parallel combination, both springs stretch by the same amount.', e: 'True. They are joined to the same bar at top and bottom, so they must stretch equally; the load divides between them in proportion to their stiffness.', h: 'They share the same top and bottom.' },
    uz: { p: 'Parallel birikmada ikkala prujina bir xil miqdorga choʻziladi.', e: 'Toʻgʻri. Ular tepada va pastda bitta tayoqqa ulangan, shuning uchun teng choʻzilishi kerak; yuk ular orasida bikrliklariga proporsional boʻlinadi.', h: 'Ularning tepasi va pasti umumiy.' },
  },
  {
    t: 'num', a: 0.05, u: 'm', d: 2,
    en: { p: 'A 10 N load hangs from two 100 N/m springs in parallel. How far does the combination stretch?', s: ['k = 100 + 100 = 200 N/m', 'x = F / k = 10 / 200', 'x = 0.05 m'], e: 'Each spring carries 5 N and stretches 5 cm.', h: 'Find the combined k first.' },
    uz: { p: '10 N yuk parallel ulangan ikki 100 N/m prujinaga osilgan. Birikma qanchaga choʻziladi?', s: ['k = 100 + 100 = 200 N/m', 'x = F / k = 10 / 200', 'x = 0.05 m'], e: 'Har bir prujina 5 N koʻtaradi va 5 sm choʻziladi.', h: 'Avval umumiy k ni toping.' },
  },
  {
    t: 'num', a: 0.2, u: 'm', d: 2,
    en: { p: 'The same 10 N load hangs from the two 100 N/m springs in series. How far does the combination stretch?', s: ['k = 50 N/m in series', 'x = F / k = 10 / 50', 'x = 0.2 m'], e: 'Each spring carries the full 10 N and stretches 10 cm; together they stretch 20 cm — four times the parallel stretch.', h: 'Series: each stretches as if alone; add them.' },
    uz: { p: 'Oʻsha 10 N yuk ketma-ket ulangan ikki 100 N/m prujinaga osilgan. Birikma qanchaga choʻziladi?', s: ['Ketma-ket k = 50 N/m', 'x = F / k = 10 / 50', 'x = 0.2 m'], e: 'Har bir prujina toʻliq 10 N ni koʻtaradi va 10 sm choʻziladi; birgalikda 20 sm — parallel choʻzilishdan toʻrt baravar koʻp.', h: 'Ketma-ket: har biri yolgʻizdek choʻziladi; qoʻshing.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each arrangement of 60 N/m springs with its combined spring constant.', pairs: [['One spring', '60 N/m'], ['Two in parallel', '120 N/m'], ['Two in series', '30 N/m'], ['Three in parallel', '180 N/m']], e: 'Parallel multiplies the stiffness by the number of springs; series divides it.', h: 'Parallel: add; series: add reciprocals.' },
    uz: { p: '60 N/m prujinalarning har bir ulanishini umumiy bikrligi bilan moslang.', pairs: [['Bitta prujina', '60 N/m'], ['Ikkitasi parallel', '120 N/m'], ['Ikkitasi ketma-ket', '30 N/m'], ['Uchtasi parallel', '180 N/m']], e: 'Parallel ulanish bikrlikni prujinalar soniga koʻpaytiradi; ketma-ket esa boʻladi.', h: 'Parallel: qoʻshing; ketma-ket: teskari qiymatlarni qoʻshing.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student combines springs of 40 N/m and 40 N/m in series. Which line is wrong?', lines: ['Each spring carries the whole load', 'The extensions of the two springs add up', 'So the combined spring constant is 40 + 40 = 80 N/m', 'The combination should be softer than one spring'], e: 'Adding the constants is the PARALLEL rule. In series, 1/k = 1/40 + 1/40, so k = 20 N/m — softer, as line 4 expects.', h: 'Which rule adds the spring constants directly?' },
    uz: { p: 'Oʻquvchi 40 N/m va 40 N/m prujinalarni ketma-ket ulaydi. Qaysi qator notoʻgʻri?', lines: ['Har bir prujina butun yukni koʻtaradi', 'Ikki prujinaning uzayishlari qoʻshiladi', 'Demak umumiy bikrlik 40 + 40 = 80 N/m', 'Birikma bitta prujinadan yumshoqroq boʻlishi kerak'], e: 'Bikrliklarni qoʻshish — PARALLEL qoidasi. Ketma-ket 1/k = 1/40 + 1/40, demak k = 20 N/m — 4-qator kutganidek yumshoqroq.', h: 'Qaysi qoida bikrliklarni bevosita qoʻshadi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the stretch of a mixed arrangement (two springs in parallel, hanging below a third spring) in order.', items: ['Combine the two parallel springs: k_p = k₁ + k₂', 'Treat that pair as one spring in series with the third', 'Combine in series: 1/k = 1/k_p + 1/k₃', 'Find the total stretch: x = F / k'], e: 'Reduce the network step by step, just like resistors in a circuit — but with the series and parallel rules swapped.', h: 'Simplify the innermost group first.' },
    uz: { p: 'Aralash ulanish (uchinchi prujina ostiga osilgan ikki parallel prujina) choʻzilishini topish bosqichlarini tartiblang.', items: ['Ikki parallel prujinani birlashtirish: k_p = k₁ + k₂', 'Bu juftlikni uchinchisi bilan ketma-ket ulangan bitta prujina deb hisoblash', 'Ketma-ket birlashtirish: 1/k = 1/k_p + 1/k₃', 'Umumiy choʻzilishni topish: x = F / k'], e: 'Tarmoqni qadam-baqadam soddalashtiring, xuddi zanjirdagi rezistorlar kabi — lekin ketma-ket va parallel qoidalari almashgan holda.', h: 'Avval eng ichki guruhni soddalashtiring.' },
  },
  {
    t: 'num', a: 50, u: 'N/m', d: 3,
    en: { p: 'Two 50 N/m springs in parallel hang below a 100 N/m spring. What is the spring constant of the whole arrangement?', s: ['Parallel pair: 50 + 50 = 100 N/m', 'In series with 100 N/m: 1/k = 1/100 + 1/100 = 2/100', 'k = 50 N/m'], e: 'Reduce the parallel pair first, then combine it in series.', h: 'Parallel first, then series.' },
    uz: { p: 'Ikki parallel 50 N/m prujina 100 N/m prujina ostiga osilgan. Butun birikmaning bikrligi qancha?', s: ['Parallel juftlik: 50 + 50 = 100 N/m', '100 N/m bilan ketma-ket: 1/k = 1/100 + 1/100 = 2/100', 'k = 50 N/m'], e: 'Avval parallel juftlikni soddalashtiring, soʻng uni ketma-ket birlashtiring.', h: 'Avval parallel, soʻng ketma-ket.' },
  },
  {
    t: 'fill', a: 150, u: 'N/m', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Three springs of 50 N/m each, side by side in parallel, act like one spring of ___ N/m.', e: '50 + 50 + 50 = 150 N/m.', h: 'Parallel: add them all.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Yonma-yon parallel ulangan har biri 50 N/m boʻlgan uchta prujina bitta ___ N/m prujina kabi ishlaydi.', e: '50 + 50 + 50 = 150 N/m.', h: 'Parallel: hammasini qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car’s suspension has four springs, one at each wheel, all supporting the car together. How do they combine?', o: ['In parallel: their spring constants add', 'In series: they get softer', 'They do not combine', 'Only the front springs count'], e: 'All four share the car’s weight and compress together, so the suspension’s total stiffness is the sum of the four.', h: 'Do they share the load or each carry all of it?' },
    uz: { p: 'Mashina osmasida har bir gʻildirakda bittadan toʻrtta prujina bor va ularning hammasi mashinani birga ushlab turadi. Ular qanday birlashadi?', o: ['Parallel: ularning bikrliklari qoʻshiladi', 'Ketma-ket: ular yumshoqroq boʻladi', 'Ular birlashmaydi', 'Faqat oldingi prujinalar hisobga olinadi'], e: 'Toʻrttalasi mashina ogʻirligini boʻlishadi va birga siqiladi, shuning uchun osmaning umumiy bikrligi toʻrttasining yigʻindisi.', h: 'Ular yukni boʻlishadimi yoki har biri hammasini koʻtaradimi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Cutting a spring in half gives two springs that are each half as stiff as the original.', e: 'False. Each half is TWICE as stiff: the original is like the two halves in series, and 1/k = 1/k_h + 1/k_h gives k_h = 2k.', h: 'The whole spring is two halves in series.' },
    uz: { p: 'Prujinani yarmiga kesish har biri asl prujinadan ikki baravar yumshoq boʻlgan ikki prujina beradi.', e: 'Notoʻgʻri. Har bir yarim IKKI baravar qattiq: asl prujina ketma-ket ulangan ikki yarmga oʻxshaydi va 1/k = 1/k_y + 1/k_y dan k_y = 2k.', h: 'Butun prujina — ketma-ket ulangan ikki yarm.' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 3,
    en: { p: 'Springs of 100 N/m and 200 N/m hang in parallel and together stretch by 0.10 m. How much of the load does the 200 N/m spring carry?', s: ['Both springs stretch 0.10 m', 'F = k x = 200 × 0.10', 'F = 20 N'], e: 'The stiffer spring takes the larger share: 20 N, while the 100 N/m spring carries 10 N, for a total load of 30 N.', h: 'Same extension; F = kx for each spring.' },
    uz: { p: '100 N/m va 200 N/m prujinalar parallel osilgan va birgalikda 0.10 m ga choʻziladi. 200 N/m prujina yukning qancha qismini koʻtaradi?', s: ['Ikkala prujina 0.10 m choʻziladi', 'F = k x = 200 × 0.10', 'F = 20 N'], e: 'Qattiqroq prujina kattaroq ulushni oladi: 20 N, 100 N/m prujina esa 10 N koʻtaradi, umumiy yuk 30 N.', h: 'Bir xil uzayish; har bir prujina uchun F = kx.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A designer wants a softer spring than any available. Which arrangement of two available springs gives a softer result?', o: ['Joining them in series', 'Placing them in parallel', 'Using only one', 'Twisting them together'], e: 'Series combinations are always softer than either spring alone; parallel combinations are always stiffer.', h: 'Which arrangement stretches more for the same load?' },
    uz: { p: 'Loyihachiga mavjud har qandayidan yumshoqroq prujina kerak. Mavjud ikki prujinaning qaysi ulanishi yumshoqroq natija beradi?', o: ['Ularni ketma-ket ulash', 'Ularni parallel joylash', 'Faqat bittasidan foydalanish', 'Ularni birga buramoq'], e: 'Ketma-ket birikmalar har doim har bir yolgʻiz prujinadan yumshoqroq; parallel birikmalar har doim qattiqroq.', h: 'Qaysi ulanish bir xil yukda koʻproq choʻziladi?' },
  },
  {
    t: 'num', a: 0.04, u: 'm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: two identical springs each have k = 25 N/m (from your earlier graph). You hang a 2.0 N weight from them side by side in parallel. What extension do you predict?', s: ['k = 25 + 25 = 50 N/m', 'x = 2.0 / 50', 'x = 0.04 m'], e: 'Measure it: if your result is close to 4 cm, the parallel rule is confirmed. Make sure the bar is level so both springs share the load equally.', h: 'Parallel: add the constants, then x = F / k.' },
    uz: { p: 'Amaliy: ikki bir xil prujinaning har birining k = 25 N/m (oldingi grafigingizdan). Ularga yonma-yon parallel 2.0 N yuk osasiz. Qanday uzayishni bashorat qilasiz?', s: ['k = 25 + 25 = 50 N/m', 'x = 2.0 / 50', 'x = 0.04 m'], e: 'Uni oʻlchang: natijangiz 4 sm ga yaqin boʻlsa, parallel qoidasi tasdiqlanadi. Ikkala prujina yukni teng boʻlishishi uchun tayoq gorizontal ekaniga ishonch hosil qiling.', h: 'Parallel: bikrliklarni qoʻshing, soʻng x = F / k.' },
  },
  {
    t: 'num', a: 0.16, u: 'm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you now hang the same 2.0 N weight from the two 25 N/m springs joined in series. What extension do you predict?', s: ['1/k = 1/25 + 1/25, so k = 12.5 N/m', 'x = 2.0 / 12.5', 'x = 0.16 m'], e: 'Four times the parallel extension. Measuring both arrangements is a neat test of both rules.', h: 'Series: k halves for two identical springs.' },
    uz: { p: 'Amaliy: endi oʻsha 2.0 N yukni ketma-ket ulangan ikki 25 N/m prujinaga osasiz. Qanday uzayishni bashorat qilasiz?', s: ['1/k = 1/25 + 1/25, demak k = 12.5 N/m', 'x = 2.0 / 12.5', 'x = 0.16 m'], e: 'Parallel uzayishdan toʻrt baravar koʻp. Ikkala ulanishni oʻlchash ikkala qoidani tekshirishning qulay usuli.', h: 'Ketma-ket: ikki bir xil prujinada k ikki baravar kamayadi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why are the rules for springs “the other way round” compared with resistors in a circuit?', o: ['Spring constant measures stiffness (force per stretch), while resistance measures opposition (voltage per current) — springs in series add stretch like resistors add resistance', 'Springs are made of metal', 'Resistors cannot be in series', 'There is no connection at all'], e: 'In series, stretches add, so 1/k adds; for resistors, voltages add, so R adds. 1/k plays the role of resistance.', h: 'What adds in series for each?' },
    uz: { p: 'Nima uchun prujinalar qoidalari zanjirdagi rezistorlarnikiga nisbatan “teskari”?', o: ['Bikrlik qattiqlikni (choʻzilishga toʻgʻri keladigan kuchni) oʻlchaydi, qarshilik esa toʻsqinlikni (tokka toʻgʻri keladigan kuchlanishni) — ketma-ket prujinalarda choʻzilish qoʻshiladi, rezistorlarda qarshilik qoʻshilgani kabi', 'Prujinalar metalldan yasalgan', 'Rezistorlar ketma-ket boʻla olmaydi', 'Hech qanday bogʻliqlik yoʻq'], e: 'Ketma-ket ulanishda choʻzilishlar qoʻshiladi, shuning uchun 1/k qoʻshiladi; rezistorlarda kuchlanishlar qoʻshiladi, shuning uchun R qoʻshiladi. 1/k qarshilik rolini oʻynaydi.', h: 'Har birida ketma-ket ulanganda nima qoʻshiladi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Adding more springs in parallel always makes the combination stiffer.', e: 'True. Each extra parallel spring adds its constant to the total, so more springs share the load.', h: 'Parallel: add.' },
    uz: { p: 'Parallel ravishda koʻproq prujina qoʻshish birikmani doim qattiqroq qiladi.', e: 'Toʻgʻri. Har bir qoʻshimcha parallel prujina oʻz bikrligini yigʻindiga qoʻshadi, shuning uchun koʻproq prujina yukni boʻlishadi.', h: 'Parallel: qoʻshing.' },
  },
  {
    t: 'num', a: 40, u: 'N/m', d: 2,
    en: { p: 'A mattress is modelled as 200 small springs in parallel, together with a stiffness of 8000 N/m. What is the spring constant of each small spring?', s: ['k_total = n × k', 'k = 8000 / 200', 'k = 40 N/m'], e: 'Many soft springs in parallel make a firm mattress that still adjusts to your shape.', h: 'Parallel: total = n × each.' },
    uz: { p: 'Matras birgalikda 8000 N/m bikrlikka ega boʻlgan 200 ta parallel kichik prujina sifatida modellashtirilgan. Har bir kichik prujinaning bikrligi qancha?', s: ['k_umumiy = n × k', 'k = 8000 / 200', 'k = 40 N/m'], e: 'Parallel ulangan koʻp yumshoq prujinalar tanangiz shakliga moslashadigan qattiq matras hosil qiladi.', h: 'Parallel: umumiy = n × har biri.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which arrangement stretches LEAST under the same load?', o: ['Two identical springs in parallel', 'Two identical springs in series', 'One spring', 'Three identical springs in series'], e: 'Parallel springs share the load, so each stretches less.', h: 'Stiffest arrangement.' },
    uz: { p: 'Bir xil yuk ostida qaysi ulanish ENG KAM choʻziladi?', o: ['Ikki bir xil parallel prujina', 'Ikki bir xil ketma-ket prujina', 'Bitta prujina', 'Uchta bir xil ketma-ket prujina'], e: 'Parallel prujinalar yukni boʻlishadi, shuning uchun har biri kamroq choʻziladi.', h: 'Eng qattiq ulanish.' },
  },
]);

export const sSpringsCombo: Lesson = {
  id: 's-springs-combo',
  title: 'Springs in Series and Parallel',
  tagline: 'Side by side is stiffer; end to end is softer',
  level: 2,
  hook: 'Hang a weight from two springs side by side, then from the same two springs end to end. One stretch is four times the other. Which — and why?',
  teaser: 'Next time: choosing the right material for the job.',
  concepts: [
    { heading: 'Parallel: share the load', body: 'Springs side by side, joined top and bottom, **stretch by the same amount** and **share the load**. Their constants add: **k = k₁ + k₂**. Two identical springs in parallel are **twice as stiff**.' },
    { heading: 'Series: share the stretch', body: 'Springs joined end to end each carry the **whole load**, and their **stretches add**. The reciprocals of their constants add: **1/k = 1/k₁ + 1/k₂**. Two identical springs in series are **half as stiff**.' },
    { heading: 'Mixed arrangements', body: 'Simplify step by step: combine the innermost parallel or series group into one equivalent spring, then combine that with the rest. The rules are the reverse of those for resistors, because 1/k behaves like resistance.' },
    { heading: 'In the real world', body: 'Car suspensions and mattresses are springs in **parallel**; a long spring is effectively many short springs in **series** — which is why cutting a spring in half makes each half **twice as stiff**.' },
  ],
  formulas: [
    {
      name: 'Springs in parallel',
      expr: 'k = k₁ + k₂',
      vars: [
        { sym: 'k', meaning: 'combined spring constant', unit: 'N/m' },
        { sym: 'k₁', meaning: 'spring constant of the first spring', unit: 'N/m' },
        { sym: 'k₂', meaning: 'spring constant of the second spring', unit: 'N/m' },
      ],
      note: 'In series instead: 1/k = 1/k₁ + 1/k₂, giving a softer combination.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring and read the extension. Two such springs side by side stretch half as much; end to end, twice as much.' },
  worked: {
    title: 'Two springs, two ways',
    steps: ['Two 100 N/m springs carry a 10 N load', 'Parallel: k = 200 N/m, x = 10 / 200 = 0.05 m', 'Series: k = 50 N/m, x = 10 / 50 = 0.20 m', 'The series stretch is four times the parallel stretch'],
  },
  objectives: ['Combine spring constants in series and in parallel', 'Find the extension and the share of the load in each spring', 'Reduce mixed arrangements to a single equivalent spring'],
  realWorld: 'Racing teams tune a car’s handling by choosing suspension springs and anti-roll bars that act in series and parallel with the tyres, which are springs too.',
  questions: comboQs.questions,
  review: ['Parallel: same stretch, loads share, k = k₁ + k₂.', 'Series: same load, stretches add, 1/k = 1/k₁ + 1/k₂.', 'Parallel is stiffer; series is softer.', 'Simplify mixed arrangements one group at a time.'],
};

export const sSpringsComboUz: LessonPack = {
  c: [
    ['Parallel: yukni boʻlishish', 'Tepada va pastda birlashtirilgan yonma-yon prujinalar **bir xil miqdorga choʻziladi** va **yukni boʻlishadi**. Ularning bikrliklari qoʻshiladi: **k = k₁ + k₂**. Ikki bir xil parallel prujina **ikki baravar qattiq**.'],
    ['Ketma-ket: choʻzilishni boʻlishish', 'Uchma-uch ulangan prujinalarning har biri **butun yukni** koʻtaradi va ularning **choʻzilishlari qoʻshiladi**. Bikrliklarining teskari qiymatlari qoʻshiladi: **1/k = 1/k₁ + 1/k₂**. Ikki bir xil ketma-ket prujina **ikki baravar yumshoq**.'],
    ['Aralash ulanishlar', 'Qadam-baqadam soddalashtiring: eng ichki parallel yoki ketma-ket guruhni bitta ekvivalent prujinaga birlashtiring, soʻng uni qolgani bilan birlashtiring. Qoidalar rezistorlarnikiga teskari, chunki 1/k qarshilik kabi oʻzini tutadi.'],
    ['Haqiqiy hayotda', 'Mashina osmalari va matraslar — **parallel** prujinalar; uzun prujina amalda **ketma-ket** ulangan koʻp qisqa prujinalar — shuning uchun prujinani yarmiga kesish har bir yarmni **ikki baravar qattiq** qiladi.'],
  ],
  f: [{ n: 'Parallel prujinalar', v: ['umumiy bikrlik', 'birinchi prujina bikrligi', 'ikkinchi prujina bikrligi'], note: 'Buning oʻrniga ketma-ket: 1/k = 1/k₁ + 1/k₂, yumshoqroq birikma beradi.' }],
  cap: 'Prujinani yuklang va uzayishni oʻqing. Shunday ikki prujina yonma-yon boʻlsa, yarim miqdorga; uchma-uch boʻlsa, ikki baravar koʻp choʻziladi.',
  w: { t: 'Ikki prujina, ikki usul', s: ['Ikki 100 N/m prujina 10 N yuk koʻtaradi', 'Parallel ulanganda: k = 200 N/m, x = 10 / 200 = 0.05 m', 'Ketma-ket: k = 50 N/m, x = 10 / 50 = 0.20 m', 'Ketma-ket choʻzilish parallel choʻzilishdan toʻrt baravar koʻp'] },
  obj: ['Bikrliklarni ketma-ket va parallel birlashtirish', 'Har bir prujinadagi uzayish va yuk ulushini topish', 'Aralash ulanishlarni bitta ekvivalent prujinaga keltirish'],
  rw: 'Poyga jamoalari mashina boshqaruvini shinalar (ular ham prujina) bilan ketma-ket va parallel ishlaydigan osma prujinalari va stabilizatorlarni tanlab sozlaydi.',
  r: ['Parallel: bir xil choʻzilish, yuk boʻlinadi, k = k₁ + k₂.', 'Ketma-ket: bir xil yuk, choʻzilishlar qoʻshiladi, 1/k = 1/k₁ + 1/k₂.', 'Parallel qattiqroq; ketma-ket yumshoqroq.', 'Aralash ulanishlarni bir guruhdan soddalashtiring.'],
  hk: 'Yukni yonma-yon ikki prujinaga, soʻng oʻsha ikki prujinani uchma-uch ulab osing. Bir choʻzilish ikkinchisidan toʻrt baravar katta. Qaysi biri — va nima uchun?',
  tz: 'Keyingi safar: ish uchun toʻgʻri materialni tanlash.',
  q: comboQs.uz,
};

// ─────────────────────────────── Choosing Materials ───────────────────────────────

const chooseQs = bank('s-material-choice', [
  {
    t: 'match', d: 1,
    en: { p: 'Match each property with what it describes.', pairs: [['Stiffness (Young modulus)', 'how little it stretches under stress'], ['Strength (UTS)', 'the stress it can take before breaking'], ['Density', 'mass per unit volume'], ['Brittleness', 'breaking without stretching first']], e: 'Engineers look at all four together: a good material for one job can be a poor choice for another.', h: 'Four different questions about a material.' },
    uz: { p: 'Har bir xossani u tavsiflaydigan narsa bilan moslang.', pairs: [['Qattiqlik (Yung moduli)', 'kuchlanish ostida qanchalik kam choʻzilishi'], ['Mustahkamlik (UTS)', 'u sinishidan oldin bardosh bera oladigan kuchlanish'], ['Zichlik', 'birlik hajmdagi massa'], ['Moʻrtlik', 'avval choʻzilmasdan sinish']], e: 'Muhandislar toʻrttasini birga koʻradi: bir ish uchun yaxshi material boshqasi uchun yomon tanlov boʻlishi mumkin.', h: 'Material haqida toʻrtta har xil savol.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which property matters most for a fishing rod that must bend a lot without breaking?', o: ['Low stiffness with high strength', 'High density', 'Brittleness', 'High stiffness only'], e: 'A rod must flex (low stiffness) yet survive large stresses (high strength). Carbon fibre and fibreglass do both.', h: 'It must bend but not snap.' },
    uz: { p: 'Sinmasdan koʻp egilishi kerak boʻlgan qarmoq uchun qaysi xossa eng muhim?', o: ['Kichik qattiqlik va yuqori mustahkamlik', 'Katta zichlik', 'Moʻrtlik', 'Faqat katta qattiqlik'], e: 'Qarmoq egilishi (kichik qattiqlik) va katta kuchlanishlarga bardosh berishi (yuqori mustahkamlik) kerak. Uglerod tolasi va shisha tolasi ikkalasini bajaradi.', h: 'U egilishi, lekin sinmasligi kerak.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is “specific strength”?', o: ['Strength divided by density: strength for a given mass', 'Strength multiplied by mass', 'The strength of one specific sample', 'The stiffness of a material'], e: 'Specific strength = UTS / ρ. Materials with high specific strength, like carbon fibre and aluminium alloys, are chosen for aircraft and racing bikes.', h: 'Strong for its weight.' },
    uz: { p: '“Solishtirma mustahkamlik” nima?', o: ['Mustahkamlik boʻlinsin zichlikka: berilgan massaga toʻgʻri keladigan mustahkamlik', 'Mustahkamlik koʻpaytirilgan massa', 'Bitta muayyan namunaning mustahkamligi', 'Materialning qattiqligi'], e: 'Solishtirma mustahkamlik = UTS / ρ. Uglerod tolasi va alyuminiy qotishmalari kabi solishtirma mustahkamligi yuqori materiallar samolyotlar va poyga velosipedlari uchun tanlanadi.', h: 'Oʻz ogʻirligiga nisbatan mustahkam.' },
  },
  {
    t: 'num', a: 51300, u: 'N·m/kg', d: 2, tol: 0.02,
    en: { p: 'Steel has a UTS of 400 MPa and a density of 7800 kg/m³. What is its specific strength?', s: ['Specific strength = UTS / ρ', '= 400 × 10⁶ / 7800', '≈ 5.13 × 10⁴ N·m/kg'], e: 'Compare this with other materials to see which carries most load per kilogram.', h: 'Divide the strength by the density.' },
    uz: { p: 'Poʻlatning UTS 400 MPa, zichligi 7800 kg/m³. Uning solishtirma mustahkamligi qancha?', s: ['Solishtirma mustahkamlik = UTS / ρ', '= 400 × 10⁶ / 7800', '≈ 5.13 × 10⁴ N·m/kg'], e: 'Har kilogrammga qaysi biri koʻproq yuk koʻtarishini koʻrish uchun buni boshqa materiallar bilan solishtiring.', h: 'Mustahkamlikni zichlikka boʻling.' },
  },
  {
    t: 'num', a: 111000, u: 'N·m/kg', d: 2, tol: 0.02,
    en: { p: 'An aluminium alloy has a UTS of 300 MPa and a density of 2700 kg/m³. What is its specific strength?', s: ['Specific strength = UTS / ρ', '= 300 × 10⁶ / 2700', '≈ 1.11 × 10⁵ N·m/kg'], e: 'About twice the specific strength of ordinary steel, though weaker per square millimetre — that is why aircraft use aluminium alloys.', h: 'Divide the strength by the density.' },
    uz: { p: 'Alyuminiy qotishmasining UTS 300 MPa, zichligi 2700 kg/m³. Uning solishtirma mustahkamligi qancha?', s: ['Solishtirma mustahkamlik = UTS / ρ', '= 300 × 10⁶ / 2700', '≈ 1.11 × 10⁵ N·m/kg'], e: 'Oddiy poʻlatning solishtirma mustahkamligidan taxminan ikki baravar koʻp, garchi har kvadrat millimetrga zaifroq boʻlsa ham — shuning uchun samolyotlarda alyuminiy qotishmalari ishlatiladi.', h: 'Mustahkamlikni zichlikka boʻling.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A material can be weaker than steel per square millimetre yet allow a lighter structure for the same load.', e: 'True. If its density is low enough, a thicker piece of it can carry the load with less total mass: what matters for weight is strength ÷ density.', h: 'Think of aluminium aircraft.' },
    uz: { p: 'Material har kvadrat millimetrga poʻlatdan zaifroq boʻlsa ham, bir xil yuk uchun yengilroq inshootga imkon berishi mumkin.', e: 'Toʻgʻri. Agar uning zichligi yetarlicha past boʻlsa, undan qalinroq boʻlak yukni kamroq umumiy massa bilan koʻtara oladi: ogʻirlik uchun mustahkamlik ÷ zichlik muhim.', h: 'Alyuminiy samolyotlarni oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a safety factor in engineering?', o: ['The ratio of the breaking stress to the largest stress allowed in use', 'A sign on a building site', 'The density of a safe material', 'The cost of a material'], e: 'With a safety factor of 4, a 400 MPa steel is allowed a working stress of only 100 MPa, covering faults, wear and unexpected loads.', h: 'How much spare strength is built in?' },
    uz: { p: 'Muhandislikda xavfsizlik koeffitsienti nima?', o: ['Uzilish kuchlanishining foydalanishda ruxsat etilgan eng katta kuchlanishga nisbati', 'Qurilish maydonidagi belgi', 'Xavfsiz materialning zichligi', 'Material narxi'], e: 'Xavfsizlik koeffitsienti 4 boʻlganda 400 MPa poʻlatga faqat 100 MPa ish kuchlanishi ruxsat etiladi, bu nuqsonlar, yeyilish va kutilmagan yuklarni qoplaydi.', h: 'Qancha zaxira mustahkamlik qoʻyilgan?' },
  },
  {
    t: 'num', a: 100, u: 'MPa', d: 1,
    en: { p: 'A steel with a UTS of 400 MPa is used with a safety factor of 4. What is the largest working stress allowed?', s: ['Working stress = UTS / safety factor', '= 400 / 4', '= 100 MPa'], e: 'The design load must keep the stress at or below 100 MPa.', h: 'Divide by the safety factor.' },
    uz: { p: 'UTS 400 MPa boʻlgan poʻlat xavfsizlik koeffitsienti 4 bilan ishlatiladi. Ruxsat etilgan eng katta ish kuchlanishi qancha?', s: ['Ish kuchlanishi = UTS / xavfsizlik koeffitsienti', '= 400 / 4', '= 100 MPa'], e: 'Loyiha yuki kuchlanishni 100 MPa yoki undan past saqlashi kerak.', h: 'Xavfsizlik koeffitsientiga boʻling.' },
  },
  {
    t: 'num', a: 50, u: 'mm²', d: 2,
    en: { p: 'A steel tie must carry 10 kN with a working stress of 200 MPa (200 N/mm²). What cross-sectional area does it need?', s: ['A = F / σ', '= 10 000 / 200', '= 50 mm²'], e: 'A bar about 8 mm across would do.', h: 'A = F / σ, in N and N/mm².' },
    uz: { p: 'Poʻlat tortqi 200 MPa (200 N/mm²) ish kuchlanishida 10 kN koʻtarishi kerak. Unga qanday koʻndalang kesim yuzasi kerak?', s: ['A = F / σ', '= 10 000 / 200', '= 50 mm²'], e: 'Diametri taxminan 8 mm boʻlgan sterjen yetarli.', h: 'A = F / σ, N va N/mm² da.' },
  },
  {
    t: 'num', a: 0.78, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'That steel tie (area 50 mm² = 5.0 × 10⁻⁵ m²) is 2.0 m long. Steel’s density is 7800 kg/m³. What is its mass?', s: ['Volume = A × L = 5.0 × 10⁻⁵ × 2.0 = 1.0 × 10⁻⁴ m³', 'm = ρ V = 7800 × 1.0 × 10⁻⁴', 'm = 0.78 kg'], e: 'Compare with an aluminium tie for the same job to see which is lighter.', h: 'Mass = density × volume.' },
    uz: { p: 'Oʻsha poʻlat tortqining (yuzasi 50 mm² = 5.0 × 10⁻⁵ m²) uzunligi 2.0 m. Poʻlat zichligi 7800 kg/m³. Uning massasi qancha?', s: ['Hajm = A × L = 5.0 × 10⁻⁵ × 2.0 = 1.0 × 10⁻⁴ m³', 'm = ρ V = 7800 × 1.0 × 10⁻⁴', 'm = 0.78 kg'], e: 'Qaysi biri yengilroq ekanini koʻrish uchun oʻsha ish uchun alyuminiy tortqi bilan solishtiring.', h: 'Massa = zichlik × hajm.' },
  },
  {
    t: 'num', a: 0.36, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'An aluminium alloy tie for the same 10 kN load is allowed a working stress of 150 MPa. Its area is 66.7 mm² and it is 2.0 m long; aluminium’s density is 2700 kg/m³. What is its mass?', s: ['Volume = 66.7 × 10⁻⁶ × 2.0 = 1.33 × 10⁻⁴ m³', 'm = 2700 × 1.33 × 10⁻⁴', 'm ≈ 0.36 kg'], e: 'Thicker, but less than half the mass of the steel tie (0.78 kg) — the advantage of high specific strength.', h: 'Mass = density × area × length.' },
    uz: { p: 'Oʻsha 10 kN yuk uchun alyuminiy qotishmali tortqiga 150 MPa ish kuchlanishi ruxsat etilgan. Uning yuzasi 66.7 mm², uzunligi 2.0 m; alyuminiy zichligi 2700 kg/m³. Uning massasi qancha?', s: ['Hajm = 66.7 × 10⁻⁶ × 2.0 = 1.33 × 10⁻⁴ m³', 'm = 2700 × 1.33 × 10⁻⁴', 'm ≈ 0.36 kg'], e: 'Qalinroq, lekin poʻlat tortqi massasining (0.78 kg) yarmidan kam — yuqori solishtirma mustahkamlikning afzalligi.', h: 'Massa = zichlik × yuza × uzunlik.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is glass a poor choice for a car’s bumper, even though it is quite strong in compression?', o: ['It is brittle: it shatters under impact instead of deforming and absorbing energy', 'It is too heavy', 'It is too stiff to see through', 'It is too cheap'], e: 'Bumpers must absorb energy by deforming. Brittle materials crack suddenly and absorb very little.', h: 'What happens to glass when it is hit?' },
    uz: { p: 'Nima uchun shisha, siqilishda ancha mustahkam boʻlsa ham, mashina bamperi uchun yomon tanlov?', o: ['U moʻrt: zarbada deformatsiyalanib energiyani yutish oʻrniga chil-chil sinadi', 'U juda ogʻir', 'U shaffof boʻlish uchun juda qattiq', 'U juda arzon'], e: 'Bamperlar deformatsiyalanib energiyani yutishi kerak. Moʻrt materiallar birdan yoriladi va juda oz energiya yutadi.', h: 'Shishaga urilganda nima boʻladi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each job with the property that matters most.', pairs: [['Bungee cord', 'large elastic strain'], ['Aircraft wing spar', 'high strength for its weight'], ['Bridge cable', 'high tensile strength'], ['Crash barrier', 'ductility, to absorb energy']], e: 'Each job asks a different question, so each needs a different material.', h: 'What must each one do?' },
    uz: { p: 'Har bir ishni eng muhim xossa bilan moslang.', pairs: [['Banji arqoni', 'katta elastik deformatsiya'], ['Samolyot qanoti lonjeroni', 'oʻz ogʻirligiga nisbatan yuqori mustahkamlik'], ['Koʻprik trosi', 'choʻzilishda yuqori mustahkamlik'], ['Toʻsiq (krash-barer)', 'energiyani yutish uchun choʻziluvchanlik']], e: 'Har bir ish boshqa savol beradi, shuning uchun har biriga boshqa material kerak.', h: 'Har biri nima qilishi kerak?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for choosing a material for a load-bearing rod in order.', items: ['List the loads and the conditions of use', 'Decide which properties matter (strength, stiffness, mass, cost)', 'Choose a working stress with a safety factor', 'Calculate the area and mass for each candidate material', 'Pick the best balance of performance and cost'], e: 'Material choice is a comparison: work out what each candidate would need, then weigh the trade-offs.', h: 'Requirements first, decision last.' },
    uz: { p: 'Yuk koʻtaruvchi sterjen uchun material tanlash bosqichlarini tartiblang.', items: ['Yuklar va foydalanish sharoitlarini sanab chiqish', 'Qaysi xossalar muhimligini aniqlash (mustahkamlik, qattiqlik, massa, narx)', 'Xavfsizlik koeffitsienti bilan ish kuchlanishini tanlash', 'Har bir nomzod material uchun yuza va massani hisoblash', 'Samaradorlik va narxning eng yaxshi muvozanatini tanlash'], e: 'Material tanlash — solishtirish: har bir nomzodga nima kerakligini hisoblang, soʻng afzallik va kamchiliklarni tarozida torting.', h: 'Avval talablar, oxirida qaror.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student compares materials for a light bicycle frame. Which line is wrong?', lines: ['Steel: UTS 400 MPa, density 7800 kg/m³', 'Carbon fibre: UTS 1500 MPa, density 1600 kg/m³', 'Steel is stronger per kilogram because it is denser', 'Carbon fibre has about 18 times the specific strength of steel'], e: 'A higher density makes a material WEAKER per kilogram: steel 5.1 × 10⁴, carbon fibre 9.4 × 10⁵ N·m/kg, about 18 times more.', h: 'Does a higher density raise or lower strength per kilogram?' },
    uz: { p: 'Oʻquvchi yengil velosiped ramasi uchun materiallarni solishtiradi. Qaysi qator notoʻgʻri?', lines: ['Poʻlat: UTS 400 MPa, zichlik 7800 kg/m³', 'Uglerod tolasi: UTS 1500 MPa, zichlik 1600 kg/m³', 'Poʻlat zichroq boʻlgani uchun har kilogrammga mustahkamroq', 'Uglerod tolasining solishtirma mustahkamligi poʻlatnikidan taxminan 18 baravar katta'], e: 'Kattaroq zichlik materialni har kilogrammga ZAIFROQ qiladi: poʻlat 5.1 × 10⁴, uglerod tolasi 9.4 × 10⁵ N·m/kg, taxminan 18 baravar koʻp.', h: 'Kattaroq zichlik har kilogrammga mustahkamlikni oshiradimi yoki kamaytiradimi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The strongest material available is always the best choice for any structure.', e: 'False. Cost, weight, stiffness, brittleness, corrosion and ease of making all matter. Concrete is weak in tension, yet it is the right choice for many buildings.', h: 'What else might matter besides strength?' },
    uz: { p: 'Mavjud eng mustahkam material har qanday inshoot uchun doim eng yaxshi tanlov.', e: 'Notoʻgʻri. Narx, ogʻirlik, qattiqlik, moʻrtlik, korroziya va ishlov berish osonligi — hammasi muhim. Beton choʻzilishda zaif, lekin koʻp binolar uchun toʻgʻri tanlov.', h: 'Mustahkamlikdan tashqari yana nima muhim boʻlishi mumkin?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Concrete is strong in compression but weak in tension. How do engineers use it in beams, which have tension on their underside?', o: ['They add steel reinforcing bars near the bottom to carry the tension', 'They make the beam out of glass instead', 'They use thinner concrete', 'They avoid using beams'], e: 'Reinforced concrete combines concrete (compression) and steel (tension): each material does the job it is good at.', h: 'Which material is good in tension?' },
    uz: { p: 'Beton siqilishda mustahkam, choʻzilishda esa zaif. Pastki tomoni choʻzilishda boʻlgan toʻsinlarda muhandislar undan qanday foydalanadi?', o: ['Choʻzilishni koʻtarish uchun pastga yaqin poʻlat armatura qoʻshadi', 'Toʻsinni buning oʻrniga shishadan yasaydi', 'Yupqaroq betondan foydalanadi', 'Toʻsinlardan foydalanmaydi'], e: 'Temir-beton betonni (siqilish) va poʻlatni (choʻzilish) birlashtiradi: har bir material yaxshi biladigan ishini bajaradi.', h: 'Qaysi material choʻzilishda yaxshi?' },
  },
  {
    t: 'fill', a: 4, d: 1,
    en: { p: 'Complete the sentence.', sen: 'A cable that breaks at 20 kN but is only allowed to carry 5 kN is designed with a safety factor of ___.', e: 'The safety factor is the breaking load divided by the working load: 20 / 5 = 4.', h: 'Breaking load ÷ working load.' },
    uz: { p: 'Gapni toʻldiring.', sen: '20 kN da uziladigan, lekin faqat 5 kN koʻtarishga ruxsat etilgan tros ___ xavfsizlik koeffitsienti bilan loyihalangan.', e: 'Xavfsizlik koeffitsienti — uzilish yukining ish yukiga nisbati: 20 / 5 = 4.', h: 'Uzilish yuki ÷ ish yuki.' },
  },
  {
    t: 'num', a: 938000, u: 'N·m/kg', d: 3, tol: 0.02,
    en: { p: 'Carbon fibre composite has a UTS of 1500 MPa and a density of 1600 kg/m³. What is its specific strength?', s: ['Specific strength = UTS / ρ', '= 1500 × 10⁶ / 1600', '≈ 9.38 × 10⁵ N·m/kg'], e: 'Roughly 18 times that of ordinary steel — why it is used in racing cars, aircraft and top-level bicycles.', h: 'Divide the strength by the density.' },
    uz: { p: 'Uglerod tolali kompozitning UTS 1500 MPa, zichligi 1600 kg/m³. Uning solishtirma mustahkamligi qancha?', s: ['Solishtirma mustahkamlik = UTS / ρ', '= 1500 × 10⁶ / 1600', '≈ 9.38 × 10⁵ N·m/kg'], e: 'Oddiy poʻlatnikidan taxminan 18 baravar koʻp — shuning uchun u poyga mashinalari, samolyotlar va eng yuqori darajadagi velosipedlarda ishlatiladi.', h: 'Mustahkamlikni zichlikka boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is copper used for household electrical wiring rather than steel, even though steel is stronger?', o: ['Copper is a much better conductor and is ductile enough to bend easily without breaking', 'Copper is stronger than steel', 'Steel cannot be made into wires', 'Copper is denser'], e: 'For wiring, electrical conductivity and ductility matter far more than strength: copper bends round corners and conducts well.', h: 'What is a wire’s main job?' },
    uz: { p: 'Nima uchun uy elektr simlari uchun poʻlat mustahkamroq boʻlsa ham, mis ishlatiladi?', o: ['Mis ancha yaxshi oʻtkazgich va sinmasdan oson egiladigan darajada choʻziluvchan', 'Mis poʻlatdan mustahkamroq', 'Poʻlatdan sim yasab boʻlmaydi', 'Mis zichroq'], e: 'Elektr simlari uchun mustahkamlikdan koʻra elektr oʻtkazuvchanlik va choʻziluvchanlik ancha muhim: mis burchaklardan egilib oʻtadi va yaxshi oʻtkazadi.', h: 'Simning asosiy vazifasi nima?' },
  },
  {
    t: 'num', a: 220, u: 'MPa', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you test thin copper wire of cross-sectional area 0.20 mm² by hanging masses on it. It breaks when the load reaches 4.4 kg. What is copper’s breaking stress? (g = 10 N/kg)', s: ['F = 4.4 × 10 = 44 N', 'σ = F / A = 44 / 0.20 N/mm²', 'σ = 220 MPa'], e: 'Close to the accepted value for copper. Wear safety glasses and keep feet clear: the masses drop when the wire snaps.', h: 'N ÷ mm² = MPa.' },
    uz: { p: 'Amaliy: koʻndalang kesim yuzasi 0.20 mm² boʻlgan ingichka mis simga yuklar osib sinaysiz. Yuk 4.4 kg ga yetganda u uziladi. Misning uzilish kuchlanishi qancha? (g = 10 N/kg)', s: ['F = 4.4 × 10 = 44 N', 'σ = F / A = 44 / 0.20 N/mm²', 'σ = 220 MPa'], e: 'Mis uchun qabul qilingan qiymatga yaqin. Himoya koʻzoynagi taqing va oyoqlarni chetroq tuting: sim uzilganda yuklar tushadi.', h: 'N ÷ mm² = MPa.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your wire-breaking test, the wire always snaps right at the clamp. Why might this make your breaking stress too low?', o: ['The clamp squeezes and nicks the wire, creating a weak point with a smaller area and stress concentration', 'The clamp makes the wire stronger', 'Wires always break at the clamp in real life', 'The clamp adds extra mass'], e: 'Damage at the clamp lowers the load at which the wire breaks. Wrapping the wire round a smooth rod before clamping spreads the grip and gives a fairer result.', h: 'What does a tight clamp do to a thin wire?' },
    uz: { p: 'Amaliy: simni uzish sinovingizda sim har doim aynan qisqich yonida uziladi. Nima uchun bu uzilish kuchlanishingizni juda past qilishi mumkin?', o: ['Qisqich simni siqib, tirnaydi va kichikroq yuzali va kuchlanish toʻplanadigan zaif joy hosil qiladi', 'Qisqich simni mustahkamroq qiladi', 'Haqiqiy hayotda simlar doim qisqichda uziladi', 'Qisqich qoʻshimcha massa qoʻshadi'], e: 'Qisqichdagi shikast sim uziladigan yukni kamaytiradi. Simni qisqichga olishdan oldin silliq sterjenga oʻrash ushlashni taqsimlaydi va adolatliroq natija beradi.', h: 'Mahkam qisqich ingichka simga nima qiladi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Aircraft designers care a lot about a material’s strength-to-weight ratio.', e: 'True. Every kilogram saved means less fuel and more payload, so strong, light materials are preferred.', h: 'Weight matters in flight.' },
    uz: { p: 'Samolyot loyihachilari materialning mustahkamlik–ogʻirlik nisbatiga katta eʼtibor beradi.', e: 'Toʻgʻri. Tejalgan har bir kilogramm kamroq yoqilgʻi va koʻproq foydali yuk degani, shuning uchun mustahkam, yengil materiallar afzal.', h: 'Parvozda ogʻirlik muhim.' },
  },
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'A rope breaks at 12 kN. It is used to lift loads of up to 4 kN. What is its safety factor?', s: ['Safety factor = breaking load / working load', '= 12 / 4', '= 3'], e: 'A safety factor of 3 allows for wear, knots and sudden jerks.', h: 'Breaking ÷ working.' },
    uz: { p: 'Arqon 12 kN da uziladi. U 4 kN gacha yuklarni koʻtarish uchun ishlatiladi. Uning xavfsizlik koeffitsienti qancha?', s: ['Xavfsizlik koeffitsienti = uzilish yuki / ish yuki', '= 12 / 4', '= 3'], e: '3 xavfsizlik koeffitsienti yeyilish, tugunlar va keskin silkinishlarni hisobga oladi.', h: 'Uzilish ÷ ish.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which material would you choose for a trampoline bed?', o: ['A strong, elastic woven fabric', 'Glass', 'Concrete', 'Cast iron'], e: 'A trampoline bed must stretch a lot and spring back without tearing: an elastic, strong fabric.', h: 'It must stretch and spring back.' },
    uz: { p: 'Batut toʻri uchun qaysi materialni tanlagan boʻlardingiz?', o: ['Mustahkam, elastik toʻqima mato', 'Shisha', 'Beton', 'Choʻyan'], e: 'Batut toʻri koʻp choʻzilishi va yirtilmasdan qaytib tiklanishi kerak: elastik, mustahkam mato.', h: 'U choʻzilishi va qaytib tiklanishi kerak.' },
  },
]);

export const sMaterialChoice: Lesson = {
  id: 's-material-choice',
  title: 'Choosing Materials',
  tagline: 'The right stuff for the job',
  level: 2,
  hook: 'Aircraft are made mostly of aluminium and carbon fibre, not steel — even though steel is stronger per square millimetre. Why would engineers choose the “weaker” material?',
  teaser: 'You have completed the Materials and Elasticity unit — next, the unit challenge.',
  concepts: [
    { heading: 'Four key properties', body: '**Stiffness** (Young modulus): how little it stretches. **Strength** (UTS): the stress it can take before breaking. **Density**: how heavy it is for its size. **Ductility or brittleness**: whether it stretches before breaking or snaps suddenly.' },
    { heading: 'Strength for weight', body: 'For anything that moves or flies, **specific strength = UTS / ρ** matters more than strength alone. Aluminium alloys have about twice the specific strength of ordinary steel, and carbon fibre about 18 times.' },
    { heading: 'Safety factors', body: 'Engineers never use a material up to its breaking stress. They choose a **working stress = UTS / safety factor** (often 2–10), then calculate the area needed: **A = F / σ_working**, and from it the mass.' },
    { heading: 'Matching the job', body: 'Bungee cords need large elastic strain; crash barriers need ductility; bridges need strength and stiffness. **Composites** combine materials — reinforced concrete puts steel where the tension is and concrete where the compression is.' },
  ],
  formulas: [
    {
      name: 'Specific strength',
      expr: 'specific strength = UTS / ρ',
      vars: [
        { sym: 'UTS', meaning: 'ultimate tensile stress (strength)', unit: 'Pa' },
        { sym: 'ρ', meaning: 'density', unit: 'kg/m³' },
      ],
      note: 'In N·m/kg (equivalent to J/kg). A higher value means a lighter part for the same load.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring step by step. Different materials give different stretches for the same load — one of the properties engineers compare.' },
  worked: {
    title: 'Steel or aluminium?',
    steps: ['A 2.0 m tie must carry 10 kN', 'Steel at 200 MPa: A = 50 mm², mass = 7800 × 5.0 × 10⁻⁵ × 2.0 = 0.78 kg', 'Aluminium alloy at 150 MPa: A = 66.7 mm², mass = 2700 × 6.67 × 10⁻⁵ × 2.0 ≈ 0.36 kg', 'The aluminium tie is thicker but less than half the mass'],
  },
  objectives: ['Compare materials using stiffness, strength, density and ductility', 'Calculate specific strength and use it to compare materials', 'Apply a safety factor to find the area and mass of a load-bearing part'],
  realWorld: 'The Boeing 787 is about half carbon-fibre composite by weight; the material’s high specific strength saves fuel on every flight.',
  questions: chooseQs.questions,
  review: ['Key properties: stiffness, strength, density, ductility.', 'Specific strength = UTS / ρ: strength per kilogram.', 'Working stress = UTS / safety factor; area A = F / σ_working.', 'Choose by the job: no material is best at everything.'],
};

export const sMaterialChoiceUz: LessonPack = {
  c: [
    ['Toʻrtta asosiy xossa', '**Qattiqlik** (Yung moduli): qanchalik kam choʻzilishi. **Mustahkamlik** (UTS): u sinishidan oldin bardosh bera oladigan kuchlanish. **Zichlik**: oʻlchamiga nisbatan qanchalik ogʻirligi. **Choʻziluvchanlik yoki moʻrtlik**: u sinishidan oldin choʻziladimi yoki birdan sinadimi.'],
    ['Ogʻirlikka nisbatan mustahkamlik', 'Harakatlanadigan yoki uchadigan har qanday narsa uchun faqat mustahkamlikdan koʻra **solishtirma mustahkamlik = UTS / ρ** muhimroq. Alyuminiy qotishmalarining solishtirma mustahkamligi oddiy poʻlatnikidan taxminan ikki baravar, uglerod tolasiniki esa taxminan 18 baravar koʻp.'],
    ['Xavfsizlik koeffitsientlari', 'Muhandislar hech qachon materialni uzilish kuchlanishigacha ishlatmaydi. Ular **ish kuchlanishi = UTS / xavfsizlik koeffitsienti** ni (koʻpincha 2–10) tanlaydi, soʻng kerakli yuzani hisoblaydi: **A = F / σ_ish**, undan esa massani.'],
    ['Ishga moslash', 'Banji arqonlariga katta elastik deformatsiya kerak; toʻsiqlarga choʻziluvchanlik; koʻpriklarga mustahkamlik va qattiqlik. **Kompozitlar** materiallarni birlashtiradi — temir-beton poʻlatni choʻzilish bor joyga, betonni esa siqilish bor joyga qoʻyadi.'],
  ],
  f: [{ n: 'Solishtirma mustahkamlik', v: ['mustahkamlik chegarasi (mustahkamlik)', 'zichlik'], note: 'N·m/kg da (J/kg ga teng). Kattaroq qiymat bir xil yuk uchun yengilroq qismni bildiradi.' }],
  cap: 'Prujinani bosqichma-bosqich yuklang. Turli materiallar bir xil yukda turlicha choʻziladi — muhandislar solishtiradigan xossalardan biri.',
  w: { t: 'Poʻlatmi yoki alyuminiymi?', s: ['2.0 m tortqi 10 kN koʻtarishi kerak', '200 MPa dagi poʻlat: A = 50 mm², massa = 7800 × 5.0 × 10⁻⁵ × 2.0 = 0.78 kg', '150 MPa dagi alyuminiy qotishmasi: A = 66.7 mm², massa = 2700 × 6.67 × 10⁻⁵ × 2.0 ≈ 0.36 kg', 'Alyuminiy tortqi qalinroq, lekin massasi yarmidan kam'] },
  obj: ['Materiallarni qattiqlik, mustahkamlik, zichlik va choʻziluvchanlik boʻyicha solishtirish', 'Solishtirma mustahkamlikni hisoblash va undan materiallarni solishtirishda foydalanish', 'Yuk koʻtaruvchi qismning yuzasi va massasini topish uchun xavfsizlik koeffitsientini qoʻllash'],
  rw: 'Boeing 787 ogʻirligining taxminan yarmi uglerod tolali kompozit; materialning yuqori solishtirma mustahkamligi har bir parvozda yoqilgʻini tejaydi.',
  r: ['Asosiy xossalar: qattiqlik, mustahkamlik, zichlik, choʻziluvchanlik.', 'Solishtirma mustahkamlik = UTS / ρ: har kilogrammga mustahkamlik.', 'Ish kuchlanishi = UTS / xavfsizlik koeffitsienti; yuza A = F / σ_ish.', 'Ishga qarab tanlang: hamma narsada eng yaxshi material yoʻq.'],
  hk: 'Samolyotlar asosan poʻlatdan emas, alyuminiy va uglerod tolasidan yasaladi — garchi poʻlat har kvadrat millimetrga mustahkamroq boʻlsa ham. Nima uchun muhandislar “zaifroq” materialni tanlaydi?',
  tz: 'Siz Materiallar va elastiklik boʻlimini tugatdingiz — keyingisi boʻlim sinovi.',
  q: chooseQs.uz,
};

export const NEW_STATICS_12 = [
  { unitId: 'statics-u6', lesson: sSpringsCombo, uz: sSpringsComboUz, title: 'Ketma-ket va parallel prujinalar', tagline: 'Yonma-yon — qattiqroq; uchma-uch — yumshoqroq', prediction: { en: 'Two identical springs: side by side, or end to end. Which arrangement stretches more under the same weight — and by how much?', uz: 'Ikki bir xil prujina: yonma-yon yoki uchma-uch. Bir xil yuk ostida qaysi ulanish koʻproq choʻziladi — va qanchaga?' } },
  { unitId: 'statics-u6', lesson: sMaterialChoice, uz: sMaterialChoiceUz, title: 'Materiallarni tanlash', tagline: 'Ish uchun toʻgʻri material', prediction: { en: 'Steel is stronger than aluminium per square millimetre. Could an aluminium part still be the better choice for an aircraft?', uz: 'Poʻlat har kvadrat millimetrga alyuminiydan mustahkamroq. Shunga qaramay, samolyot uchun alyuminiy qism yaxshiroq tanlov boʻla oladimi?' } },
];
