import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 4: capacitors in series and parallel, dielectrics, combining cells. */

// ─────────────────────────────── Capacitors in Series and Parallel ───────────────────────────────

const ccbQs = bank('e-caps-combo', [
  // 1
  {
    t: 'num', a: 5, u: 'μF', d: 1,
    en: { p: 'A 2.0 μF and a 3.0 μF capacitor are connected in parallel. What is their total capacitance?', s: ['Parallel: C = C₁ + C₂', '= 2.0 + 3.0', '= 5 μF'], e: 'In parallel, the plates are effectively joined into bigger plates, so the capacitances add.', h: 'Parallel capacitances add.' },
    uz: { p: '2.0 μF va 3.0 μF kondensatorlar parallel ulangan. Ularning umumiy sigʻimi qancha?', s: ['Parallel ulanganda: C = C₁ + C₂', '= 2.0 + 3.0', '= 5 μF'], e: 'Parallel ulanganda plastinkalar amalda kattaroq plastinkalarga birlashadi, shuning uchun sigʻimlar qoʻshiladi.', h: 'Parallel sigʻimlar qoʻshiladi.' },
  },
  // 2
  {
    t: 'num', a: 2, u: 'μF', d: 2,
    en: { p: 'A 6.0 μF and a 3.0 μF capacitor are connected in series. What is their total capacitance?', s: ['Series: 1/C = 1/C₁ + 1/C₂ = 1/6.0 + 1/3.0', '1/C = 0.5', 'C = 2 μF'], e: 'In series the total is LESS than the smallest one — the opposite of resistors.', h: 'Add the reciprocals.' },
    uz: { p: '6.0 μF va 3.0 μF kondensatorlar ketma-ket ulangan. Ularning umumiy sigʻimi qancha?', s: ['Ketma-ket: 1/C = 1/C₁ + 1/C₂ = 1/6.0 + 1/3.0', '1/C = 0.5', 'C = 2 μF'], e: 'Ketma-ket ulanganda umumiy sigʻim eng kichigidan ham KAM — rezistorlarga teskari.', h: 'Teskari qiymatlarni qoʻshing.' },
  },
  // 3
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The rules for combining capacitors are the opposite way round from the rules for resistors.', e: 'True. Capacitors add directly in parallel and by reciprocals in series; resistors add directly in series and by reciprocals in parallel.', h: 'Compare the two sets of rules.' },
    uz: { p: 'Kondensatorlarni birlashtirish qoidalari rezistorlarnikiga teskari.', e: 'Toʻgʻri. Kondensatorlar parallel ulanganda bevosita, ketma-ket ulanganda teskari qiymatlar orqali qoʻshiladi; rezistorlar esa ketma-ket ulanganda bevosita, parallel ulanganda teskari qiymatlar orqali.', h: 'Ikki qoidalar toʻplamini solishtiring.' },
  },
  // 4
  {
    t: 'num', a: 60, u: 'μC', d: 2,
    en: { p: 'The 2.0 μF and 3.0 μF capacitors in parallel (5.0 μF total) are connected to 12 V. What total charge is stored?', s: ['Q = C V', '= 5.0 μF × 12 V', '= 60 μC'], e: 'In parallel each capacitor has the full 12 V; their charges (24 μC and 36 μC) add to 60 μC.', h: 'Q = CV.' },
    uz: { p: 'Parallel ulangan 2.0 μF va 3.0 μF kondensatorlar (umumiy 5.0 μF) 12 V ga ulangan. Qancha umumiy zaryad saqlanadi?', s: ['Q = C V', '= 5.0 μF × 12 V', '= 60 μC'], e: 'Parallel ulanganda har bir kondensatorda toʻliq 12 V; ularning zaryadlari (24 μC va 36 μC) qoʻshilib 60 μC beradi.', h: 'Q = CV.' },
  },
  // 5
  {
    t: 'num', a: 24, u: 'μC', d: 2,
    en: { p: 'The 6.0 μF and 3.0 μF capacitors in series (2.0 μF total) are connected to 12 V. What charge is on each capacitor?', s: ['Q = C_total V', '= 2.0 μF × 12 V', '= 24 μC on each'], e: 'In series the same charge flows onto each capacitor — each one’s plates are charged by the same current.', h: 'In series the charge is the same on each.' },
    uz: { p: 'Ketma-ket ulangan 6.0 μF va 3.0 μF kondensatorlar (umumiy 2.0 μF) 12 V ga ulangan. Har bir kondensatorda qancha zaryad bor?', s: ['Q = C_umumiy V', '= 2.0 μF × 12 V', '= har birida 24 μC'], e: 'Ketma-ket ulanganda har bir kondensatorga bir xil zaryad oqadi — har birining plastinkalari bir xil tok bilan zaryadlanadi.', h: 'Ketma-ket ulanganda har birida zaryad bir xil.' },
  },
  // 6
  {
    t: 'num', a: 8, u: 'V', d: 3,
    en: { p: 'In that series pair, what is the voltage across the 3.0 μF capacitor? (Q = 24 μC on each)', s: ['V = Q / C', '= 24 / 3.0', '= 8 V'], e: 'The 6.0 μF capacitor has 4 V. In series the SMALLER capacitor takes the BIGGER voltage, and the two add to 12 V.', h: 'V = Q / C.' },
    uz: { p: 'Oʻsha ketma-ket juftlikda 3.0 μF kondensatordagi kuchlanish qancha? (har birida Q = 24 μC)', s: ['V = Q / C', '= 24 / 3.0', '= 8 V'], e: '6.0 μF kondensatorda 4 V. Ketma-ket ulanganda KICHIKROQ kondensator KATTAROQ kuchlanishni oladi va ikkalasi qoʻshilib 12 V beradi.', h: 'V = Q / C.' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Match each statement with the arrangement it describes.', pairs: [['Same voltage across each capacitor', 'parallel: they share the supply voltage'], ['Same charge on each capacitor', 'series: one current charges them all'], ['Total capacitance is larger than any one', 'parallel: capacitances add'], ['Total capacitance is smaller than any one', 'series: reciprocals add']], e: 'Parallel: shared voltage, charges add. Series: shared charge, voltages add.', h: 'What is shared in each arrangement?' },
    uz: { p: 'Har bir tasdiqni u tasvirlaydigan ulanish bilan moslang.', pairs: [['Har bir kondensatorda bir xil kuchlanish', 'parallel: ular manba kuchlanishini boʻlishadi'], ['Har bir kondensatorda bir xil zaryad', 'ketma-ket: bitta tok hammasini zaryadlaydi'], ['Umumiy sigʻim har biridan katta', 'parallel: sigʻimlar qoʻshiladi'], ['Umumiy sigʻim har biridan kichik', 'ketma-ket: teskari qiymatlar qoʻshiladi']], e: 'Parallel ulanganda: umumiy kuchlanish, zaryadlar qoʻshiladi. Ketma-ket: umumiy zaryad, kuchlanishlar qoʻshiladi.', h: 'Har bir ulanishda nima umumiy?' },
  },
  // 8
  {
    t: 'num', a: 5, u: 'μF', d: 1,
    en: { p: 'Two identical 10 μF capacitors are connected in series. What is the total capacitance?', s: ['For two identical capacitors in series, C = C₁ / 2', '= 10 / 2', '= 5 μF'], e: 'Like two identical resistors in parallel, two identical capacitors in series halve the value.', h: 'Identical pair in series: half.' },
    uz: { p: 'Ikkita bir xil 10 μF kondensator ketma-ket ulangan. Umumiy sigʻim qancha?', s: ['Ikkita bir xil kondensator ketma-ket ulanganda C = C₁ / 2', '= 10 / 2', '= 5 μF'], e: 'Parallel ulangan ikkita bir xil rezistor kabi, ketma-ket ulangan ikkita bir xil kondensator qiymatni ikki baravar kamaytiradi.', h: 'Ketma-ket bir xil juftlik: yarmi.' },
  },
  // 9
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student combines a 4.0 μF and a 12 μF capacitor in series. Which line is wrong?', lines: ['1/C = 1/4.0 + 1/12', '1/C = 4/12, so C = 4/12 μF ≈ 0.33 μF', 'In series, the charge on each is the same', 'The total should be less than 4.0 μF'], e: '1/C = 4/12 means C = 12/4 = 3.0 μF. The student forgot to take the reciprocal at the end.', h: 'Remember to flip the fraction.' },
    uz: { p: 'Oʻquvchi 4.0 μF va 12 μF kondensatorlarni ketma-ket ulaydi. Qaysi qator notoʻgʻri?', lines: ['1/C = 1/4.0 + 1/12', '1/C = 4/12, demak C = 4/12 μF ≈ 0.33 μF', 'Ketma-ket ulanganda har biridagi zaryad bir xil', 'Umumiy sigʻim 4.0 μF dan kam boʻlishi kerak'], e: '1/C = 4/12 C = 12/4 = 3.0 μF ni bildiradi. Oʻquvchi oxirida teskari qiymat olishni unutgan.', h: 'Kasrni agʻdarishni unutmang.' },
  },
  // 10
  {
    t: 'num', a: 0.00036, u: 'J', d: 2,
    en: { p: 'How much energy is stored in a total capacitance of 5.0 μF charged to 12 V?', s: ['E = ½ C V²', '= 0.5 × 5.0 × 10⁻⁶ × 12²', '= 3.6 × 10⁻⁴ J'], e: 'Combining capacitors in parallel increases the energy that can be stored at a given voltage.', h: 'E = ½CV².' },
    uz: { p: '12 V gacha zaryadlangan umumiy 5.0 μF sigʻimda qancha energiya saqlanadi?', s: ['E = ½ C V²', '= 0.5 × 5.0 × 10⁻⁶ × 12²', '= 3.6 × 10⁻⁴ J'], e: 'Kondensatorlarni parallel ulash berilgan kuchlanishda saqlanishi mumkin boʻlgan energiyani oshiradi.', h: 'E = ½CV².' },
  },
  // 11
  {
    t: 'num', a: 12, u: 'μF', d: 1,
    en: { p: 'Three 4.0 μF capacitors are connected in parallel. What is the total capacitance?', s: ['C = C₁ + C₂ + C₃', '= 4.0 + 4.0 + 4.0', '= 12 μF'], e: 'Parallel capacitances simply add.', h: 'Add them.' },
    uz: { p: 'Uchta 4.0 μF kondensator parallel ulangan. Umumiy sigʻim qancha?', s: ['C = C₁ + C₂ + C₃', '= 4.0 + 4.0 + 4.0', '= 12 μF'], e: 'Parallel sigʻimlar shunchaki qoʻshiladi.', h: 'Ularni qoʻshing.' },
  },
  // 12
  {
    t: 'num', a: 1.33, u: 'μF', d: 2, tol: 0.02,
    en: { p: 'The same three 4.0 μF capacitors are connected in series instead. What is the total capacitance?', s: ['1/C = 1/4.0 + 1/4.0 + 1/4.0 = 3/4.0', 'C = 4.0 / 3', '≈ 1.33 μF'], e: 'For n identical capacitors in series, C = C₁ / n.', h: 'n identical in series: C₁ / n.' },
    uz: { p: 'Oʻsha uchta 4.0 μF kondensator buning oʻrniga ketma-ket ulanadi. Umumiy sigʻim qancha?', s: ['1/C = 1/4.0 + 1/4.0 + 1/4.0 = 3/4.0', 'C = 4.0 / 3', '≈ 1.33 μF'], e: 'n ta bir xil kondensator ketma-ket ulanganda C = C₁ / n.', h: 'Ketma-ket n ta bir xil: C₁ / n.' },
  },
  // 13
  {
    t: 'order', d: 2,
    en: { p: 'Put these combinations of three 10 μF capacitors in order of increasing total capacitance.', items: ['All three in series', 'One in series with two in parallel', 'Two in series, in parallel with the third', 'All three in parallel'], e: 'About 3.3 μF, 6.7 μF, 15 μF and 30 μF: the more parallel connections, the larger the total.', h: 'Series lowers, parallel raises.' },
    uz: { p: 'Uchta 10 μF kondensatorning bu birikmalarini umumiy sigʻim ortib borishi tartibida joylashtiring.', items: ['Uchalasi ketma-ket', 'Biri parallel ulangan ikkitasi bilan ketma-ket', 'Ikkitasi ketma-ket, uchinchisi bilan parallel', 'Uchalasi parallel'], e: 'Taxminan 3.3 μF, 6.7 μF, 15 μF va 30 μF: parallel ulanishlar qancha koʻp boʻlsa, umumiy sigʻim shuncha katta.', h: 'Ketma-ket kamaytiradi, parallel oshiradi.' },
  },
  // 14
  {
    t: 'fill', a: 3, u: 'μF', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A 4.0 μF capacitor in series with a 12 μF capacitor gives a total of ___ μF.', e: '1/C = 1/4 + 1/12 = 4/12, so C = 3 μF.', h: 'Add reciprocals, then flip.' },
    uz: { p: 'Gapni toʻldiring.', sen: '4.0 μF kondensator 12 μF kondensator bilan ketma-ket ulanganda umumiy ___ μF beradi.', e: '1/C = 1/4 + 1/12 = 4/12, demak C = 3 μF.', h: 'Teskari qiymatlarni qoʻshing, soʻng agʻdaring.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why might an engineer connect capacitors in series?', o: ['To withstand a higher voltage than any single capacitor is rated for', 'To increase the total capacitance', 'To store more charge at the same voltage', 'To reduce the voltage rating'], e: 'Each capacitor takes only part of the total voltage, so the combination can be used on a supply that would break down a single one.', h: 'The voltage is shared.' },
    uz: { p: 'Nima uchun muhandis kondensatorlarni ketma-ket ulashi mumkin?', o: ['Har qanday bitta kondensator moʻljallanganidan yuqoriroq kuchlanishga bardosh berish uchun', 'Umumiy sigʻimni oshirish uchun', 'Bir xil kuchlanishda koʻproq zaryad saqlash uchun', 'Kuchlanish chegarasini pasaytirish uchun'], e: 'Har bir kondensator umumiy kuchlanishning faqat bir qismini oladi, shuning uchun birikmani bittasini teshib yuboradigan manbada ishlatish mumkin.', h: 'Kuchlanish boʻlinadi.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Adding another capacitor in series increases the total capacitance.', e: 'False. In series, each extra capacitor adds another 1/C term, so the total capacitance falls.', h: 'Series lowers the total.' },
    uz: { p: 'Ketma-ket yana bitta kondensator qoʻshish umumiy sigʻimni oshiradi.', e: 'Notoʻgʻri. Ketma-ket ulanganda har bir qoʻshimcha kondensator yana bitta 1/C had qoʻshadi, shuning uchun umumiy sigʻim kamayadi.', h: 'Ketma-ket umumiy qiymatni kamaytiradi.' },
  },
  // 17
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'You have only 47 μF capacitors and need at least 100 μF. How many must you connect in parallel?', s: ['Two give 94 μF, which is not enough', 'Three give 3 × 47 = 141 μF', 'Number needed = 3'], e: 'In parallel each extra capacitor adds its full value.', h: 'Keep adding 47 μF until you pass 100 μF.' },
    uz: { p: 'Sizda faqat 47 μF kondensatorlar bor va sizga kamida 100 μF kerak. Nechtasini parallel ulash kerak?', s: ['Ikkitasi 94 μF beradi, bu yetarli emas', 'Uchtasi 3 × 47 = 141 μF beradi', 'Kerakli soni = 3'], e: 'Parallel ulanganda har bir qoʻshimcha kondensator oʻz toʻliq qiymatini qoʻshadi.', h: '100 μF dan oshguncha 47 μF qoʻshib boring.' },
  },
  // 18
  {
    t: 'num', a: 36, u: 'μC', d: 2,
    en: { p: 'In the parallel pair (2.0 μF and 3.0 μF on 12 V), how much charge is on the 3.0 μF capacitor?', s: ['Each has the full 12 V', 'Q = C V = 3.0 × 12', '= 36 μC'], e: 'The bigger capacitor stores more charge at the same voltage.', h: 'Same voltage on each.' },
    uz: { p: 'Parallel juftlikda (12 V dagi 2.0 μF va 3.0 μF) 3.0 μF kondensatorda qancha zaryad bor?', s: ['Har birida toʻliq 12 V', 'Q = C V = 3.0 × 12', '= 36 μC'], e: 'Kattaroq kondensator bir xil kuchlanishda koʻproq zaryad saqlaydi.', h: 'Har birida bir xil kuchlanish.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does the same charge sit on every capacitor in a series chain?', o: ['Charge flowing onto one plate pushes an equal charge off the facing plate, which flows onto the next capacitor', 'All capacitors are identical', 'The battery supplies each separately', 'Charge cannot move in series'], e: 'The joined inner plates form an isolated conductor with zero total charge, so +Q on one plate means −Q on its neighbour.', h: 'Follow the charge along the chain.' },
    uz: { p: 'Nima uchun ketma-ket zanjirdagi har bir kondensatorda bir xil zaryad boʻladi?', o: ['Bir plastinkaga oqayotgan zaryad qarshi plastinkadan teng zaryadni itaradi, u esa keyingi kondensatorga oqadi', 'Barcha kondensatorlar bir xil', 'Batareya har birini alohida taʼminlaydi', 'Ketma-ket ulanganda zaryad harakatlana olmaydi'], e: 'Tutashtirilgan ichki plastinkalar umumiy zaryadi nolga teng izolyatsiyalangan oʻtkazgich hosil qiladi, shuning uchun bir plastinkadagi +Q qoʻshnisida −Q ni bildiradi.', h: 'Zaryadni zanjir boʻylab kuzating.' },
  },
  // 20
  {
    t: 'num', a: 110, u: 'μF', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you join two 220 μF capacitors in series and measure the combination with a capacitance meter. What value should it read?', s: ['Two identical capacitors in series: C = C₁ / 2', '= 220 / 2', '= 110 μF'], e: 'Real readings may differ by ±20%, because electrolytic capacitors have wide tolerances.', h: 'Identical pair in series.' },
    uz: { p: 'Amaliy: ikkita 220 μF kondensatorni ketma-ket ulab, birikmani sigʻim oʻlchagich bilan oʻlchaysiz. U qanday qiymat koʻrsatishi kerak?', s: ['Ikkita bir xil kondensator ketma-ket: C = C₁ / 2', '= 220 / 2', '= 110 μF'], e: 'Haqiqiy koʻrsatkichlar ±20% farq qilishi mumkin, chunki elektrolitik kondensatorlarning ruxsat etilgan chetlanishi katta.', h: 'Ketma-ket bir xil juftlik.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your meter reads 125 μF instead of the expected 110 μF. What is the most sensible conclusion?', o: ['The capacitors’ real values differ from the labels within their tolerance; measure each one separately and recalculate', 'The series formula is wrong', 'The meter must be broken', 'Capacitors in series add directly'], e: 'Measuring each capacitor first and then predicting the combination tests the formula fairly, separating it from manufacturing tolerance.', h: 'Check the individual values.' },
    uz: { p: 'Amaliy: oʻlchagichingiz kutilgan 110 μF oʻrniga 125 μF koʻrsatadi. Eng oqilona xulosa qaysi?', o: ['Kondensatorlarning haqiqiy qiymatlari yorliqdagidan ruxsat etilgan chetlanish doirasida farq qiladi; har birini alohida oʻlchab, qayta hisoblang', 'Ketma-ket ulash formulasi notoʻgʻri', 'Oʻlchagich buzilgan boʻlishi kerak', 'Ketma-ket kondensatorlar bevosita qoʻshiladi'], e: 'Avval har bir kondensatorni oʻlchab, soʻng birikmani bashorat qilish formulani adolatli sinaydi va uni ishlab chiqarish chetlanishidan ajratadi.', h: 'Alohida qiymatlarni tekshiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In a parallel combination, every capacitor has the same voltage across it.', e: 'True. Each is connected directly across the same two points.', h: 'Same two points.' },
    uz: { p: 'Parallel birikmada har bir kondensatorda bir xil kuchlanish boʻladi.', e: 'Toʻgʻri. Har biri bevosita bir xil ikki nuqtaga ulangan.', h: 'Bir xil ikki nuqta.' },
  },
  // 23
  {
    t: 'num', a: 4, u: 'V', d: 2,
    en: { p: 'In the series pair (6.0 μF and 3.0 μF on 12 V, 24 μC each), what is the voltage across the 6.0 μF capacitor?', s: ['V = Q / C', '= 24 / 6.0', '= 4 V'], e: 'Check: 4 V + 8 V = 12 V, the supply voltage.', h: 'V = Q / C.' },
    uz: { p: 'Ketma-ket juftlikda (12 V dagi 6.0 μF va 3.0 μF, har birida 24 μC) 6.0 μF kondensatordagi kuchlanish qancha?', s: ['V = Q / C', '= 24 / 6.0', '= 4 V'], e: 'Tekshiruv: 4 V + 8 V = 12 V, manba kuchlanishi.', h: 'V = Q / C.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A circuit board has a row of identical capacitors connected in parallel near a processor. Why?', o: ['To provide a large total capacitance that can supply sudden bursts of current and smooth the voltage', 'To reduce the total capacitance', 'To make the board heavier', 'To block all current to the processor'], e: 'Parallel capacitances add, giving a reservoir of charge right next to the chip.', h: 'Parallel adds.' },
    uz: { p: 'Elektron platada protsessor yonida parallel ulangan bir qator bir xil kondensatorlar bor. Nima uchun?', o: ['Toʻsatdan tok portlashlarini taʼminlay oladigan va kuchlanishni silliqlaydigan katta umumiy sigʻimni berish uchun', 'Umumiy sigʻimni kamaytirish uchun', 'Platani ogʻirroq qilish uchun', 'Protsessorga barcha tokni toʻsish uchun'], e: 'Parallel sigʻimlar qoʻshilib, mikrosxema yonidagi zaryad zaxirasini beradi.', h: 'Parallel qoʻshadi.' },
  },
  // 25
  {
    t: 'num', a: 15, u: 'μF', d: 3,
    en: { p: 'Two 10 μF capacitors in series are connected in parallel with a third 10 μF capacitor. What is the total?', s: ['Series pair: 10 / 2 = 5 μF', 'Add the parallel one: 5 + 10', '= 15 μF'], e: 'Work out the series part first, then add the parallel branch.', h: 'Series part first.' },
    uz: { p: 'Ketma-ket ulangan ikkita 10 μF kondensator uchinchi 10 μF kondensator bilan parallel ulangan. Umumiy sigʻim qancha?', s: ['Ketma-ket juftlik: 10 / 2 = 5 μF', 'Parallelini qoʻshing: 5 + 10', '= 15 μF'], e: 'Avval ketma-ket qismni hisoblang, soʻng parallel tarmoqni qoʻshing.', h: 'Avval ketma-ket qism.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In a series chain of capacitors, the smallest capacitor has the largest voltage across it.', e: 'True. Each has the same charge Q, and V = Q / C, so a smaller C means a larger V.', h: 'V = Q / C with the same Q.' },
    uz: { p: 'Ketma-ket kondensatorlar zanjirida eng kichik kondensatorda eng katta kuchlanish boʻladi.', e: 'Toʻgʻri. Har birida bir xil Q zaryad, V = Q / C, shuning uchun kichikroq C kattaroq V ni bildiradi.', h: 'Bir xil Q bilan V = Q / C.' },
  },
]);

export const eCapsCombo: Lesson = {
  id: 'e-caps-combo',
  title: 'Capacitors in Series and Parallel',
  tagline: 'Combining capacitors — the opposite of resistors',
  level: 3,
  hook: 'Two capacitors joined side by side store more charge. Join the same two end to end and they store less. How can adding a component make the total smaller?',
  teaser: 'Next time: what an insulator between the plates does.',
  concepts: [
    { heading: 'Parallel', body: 'Capacitors in **parallel** share the **same voltage**; their charges add. The total capacitance is the **sum**: **C = C₁ + C₂ + …**, larger than any one of them.' },
    { heading: 'Series', body: 'Capacitors in **series** carry the **same charge**; their voltages add. The total is given by **1/C = 1/C₁ + 1/C₂ + …**, smaller than the smallest one. For n identical capacitors, C = C₁ / n.' },
    { heading: 'Sharing the voltage', body: 'In series, **V = Q / C** for each, so the **smallest** capacitor takes the **largest** voltage. Series chains let capacitors work on voltages too high for any single one.' },
    { heading: 'Opposite to resistors', body: 'Resistors add in series and by reciprocals in parallel; capacitors do the reverse. For mixed networks, simplify the innermost series or parallel group first, then work outwards.' },
  ],
  formulas: [
    {
      name: 'Capacitors in series',
      expr: '1 / C = 1 / C₁ + 1 / C₂',
      vars: [
        { sym: 'C', meaning: 'total capacitance', unit: 'F' },
        { sym: 'C₁', meaning: 'first capacitance', unit: 'F' },
        { sym: 'C₂', meaning: 'second capacitance', unit: 'F' },
      ],
      note: 'In parallel: C = C₁ + C₂. Series: same charge on each; parallel: same voltage on each.',
    },
  ],
  visual: { kind: 'capacitor', caption: 'A parallel-plate capacitor. Putting capacitors in parallel is like making the plates bigger; putting them in series is like moving the plates further apart.' },
  worked: {
    title: 'A 6 μF and a 3 μF capacitor on 12 V',
    steps: ['Parallel: C = 9 μF, each has 12 V; 6 × 12 = 72 μC and 3 × 12 = 36 μC', 'Series: 1/C = 1/6 + 1/3, so C = 2 μF', 'Series charge: Q = 2 × 12 = 24 μC on each', 'Series voltages: 24/6 = 4 V and 24/3 = 8 V, adding to 12 V'],
  },
  objectives: ['Calculate the total capacitance of capacitors in series and in parallel', 'Find the charge on and voltage across each capacitor', 'Compare the rules for capacitors with those for resistors'],
  realWorld: 'High-voltage power supplies use long series stacks of capacitors so that each one only has to withstand a fraction of the tens of thousands of volts across the whole stack.',
  questions: ccbQs.questions,
  review: ['Parallel: C = C₁ + C₂; same voltage on each.', 'Series: 1/C = 1/C₁ + 1/C₂; same charge on each.', 'In series the smallest capacitor takes the largest voltage.', 'The rules are the reverse of those for resistors.'],
};

export const eCapsComboUz: LessonPack = {
  c: [
    ['Parallel', '**Parallel** ulangan kondensatorlar **bir xil kuchlanishga** ega; ularning zaryadlari qoʻshiladi. Umumiy sigʻim — **yigʻindi**: **C = C₁ + C₂ + …**, har biridan katta.'],
    ['Ketma-ket', '**Ketma-ket** ulangan kondensatorlar **bir xil zaryad** tashiydi; ularning kuchlanishlari qoʻshiladi. Umumiy sigʻim **1/C = 1/C₁ + 1/C₂ + …** bilan beriladi, eng kichigidan ham kichik. n ta bir xil kondensator uchun C = C₁ / n.'],
    ['Kuchlanishni boʻlishish', 'Ketma-ket ulanganda har biri uchun **V = Q / C**, shuning uchun **eng kichik** kondensator **eng katta** kuchlanishni oladi. Ketma-ket zanjirlar kondensatorlarga har qanday bittasi uchun juda yuqori kuchlanishlarda ishlash imkonini beradi.'],
    ['Rezistorlarga teskari', 'Rezistorlar ketma-ket ulanganda qoʻshiladi, parallel ulanganda esa teskari qiymatlar orqali; kondensatorlar aksincha. Aralash tarmoqlar uchun avval eng ichki ketma-ket yoki parallel guruhni soddalashtiring, soʻng tashqariga qarab ishlang.'],
  ],
  f: [{ n: 'Ketma-ket ulangan kondensatorlar', v: ['umumiy sigʻim', 'birinchi sigʻim', 'ikkinchi sigʻim'], note: 'Parallel ulanganda: C = C₁ + C₂. Ketma-ket: har birida bir xil zaryad; parallel: har birida bir xil kuchlanish.' }],
  cap: 'Parallel plastinkali kondensator. Kondensatorlarni parallel ulash plastinkalarni kattalashtirishga, ketma-ket ulash esa plastinkalarni uzoqlashtirishga oʻxshaydi.',
  w: { t: '12 V dagi 6 μF va 3 μF kondensator', s: ['Parallel ulanganda: C = 9 μF, har birida 12 V; 6 × 12 = 72 μC va 3 × 12 = 36 μC', 'Ketma-ket: 1/C = 1/6 + 1/3, demak C = 2 μF', 'Ketma-ket zaryad: har birida Q = 2 × 12 = 24 μC', 'Ketma-ket kuchlanishlar: 24/6 = 4 V va 24/3 = 8 V, qoʻshilib 12 V'] },
  obj: ['Ketma-ket va parallel ulangan kondensatorlarning umumiy sigʻimini hisoblash', 'Har bir kondensatordagi zaryad va kuchlanishni topish', 'Kondensatorlar qoidalarini rezistorlarniki bilan solishtirish'],
  rw: 'Yuqori kuchlanishli manbalar kondensatorlarning uzun ketma-ket ustunlaridan foydalanadi, shunda har biri butun ustundagi oʻn minglab voltning faqat bir qismiga bardosh berishi kerak.',
  r: ['Parallel: C = C₁ + C₂; har birida bir xil kuchlanish.', 'Ketma-ket: 1/C = 1/C₁ + 1/C₂; har birida bir xil zaryad.', 'Ketma-ket ulanganda eng kichik kondensator eng katta kuchlanishni oladi.', 'Qoidalar rezistorlarnikiga teskari.'],
  hk: 'Yonma-yon ulangan ikki kondensator koʻproq zaryad saqlaydi. Xuddi shu ikkitasini ketma-ket ulang — ular kamroq saqlaydi. Qanday qilib komponent qoʻshish umumiy qiymatni kamaytirishi mumkin?',
  tz: 'Keyingi safar: plastinkalar orasidagi izolyator nima qiladi.',
  q: ccbQs.uz,
};

// ─────────────────────────────── Dielectrics ───────────────────────────────

const dieQs = bank('e-dielectrics', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a dielectric in a capacitor?', o: ['An insulating material placed between the plates', 'The metal of the plates', 'The wire connecting the plates', 'A conductor that joins the plates'], e: 'Plastic, paper, ceramic or air between the plates is the dielectric. It must insulate, or the capacitor would just leak.', h: 'It goes between the plates.' },
    uz: { p: 'Kondensatordagi dielektrik nima?', o: ['Plastinkalar orasiga qoʻyilgan izolyatsiyalovchi material', 'Plastinkalar metalli', 'Plastinkalarni ulovchi sim', 'Plastinkalarni tutashtiruvchi oʻtkazgich'], e: 'Plastinkalar orasidagi plastik, qogʻoz, keramika yoki havo — dielektrik. U izolyatsiyalashi kerak, aks holda kondensator shunchaki zaryadni oqizib yuborardi.', h: 'U plastinkalar orasida.' },
  },
  // 2
  {
    t: 'num', a: 88.5, u: 'pF', d: 2, tol: 0.02,
    en: { p: 'Two plates of area 0.010 m² are 1.0 mm apart in air. What is the capacitance? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['C = ε₀ A / d', '= 8.85 × 10⁻¹² × 0.010 / 0.0010 = 8.85 × 10⁻¹¹ F', '= 88.5 pF'], e: 'A hundred square centimetres of plate gives less than a ten-billionth of a farad — the farad is a huge unit.', h: 'Convert mm to m.' },
    uz: { p: 'Yuzasi 0.010 m² boʻlgan ikki plastinka havoda bir-biridan 1.0 mm uzoqlikda. Sigʻim qancha? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['C = ε₀ A / d', '= 8.85 × 10⁻¹² × 0.010 / 0.0010 = 8.85 × 10⁻¹¹ F', '= 88.5 pF'], e: 'Yuz kvadrat santimetrlik plastinka faradning oʻn milliarddan biridan kam sigʻim beradi — farad juda katta birlik.', h: 'mm ni m ga aylantiring.' },
  },
  // 3
  {
    t: 'num', a: 354, u: 'pF', d: 2, tol: 0.02,
    en: { p: 'The gap in that capacitor is filled with a plastic of relative permittivity ε_r = 4.0. What is the new capacitance?', s: ['C = ε₀ ε_r A / d', '= 4.0 × 88.5 pF', '= 354 pF'], e: 'The dielectric multiplies the capacitance by ε_r.', h: 'Multiply by ε_r.' },
    uz: { p: 'Oʻsha kondensatordagi boʻshliq nisbiy dielektrik singdiruvchanligi ε_r = 4.0 boʻlgan plastik bilan toʻldiriladi. Yangi sigʻim qancha?', s: ['C = ε₀ ε_r A / d', '= 4.0 × 88.5 pF', '= 354 pF'], e: 'Dielektrik sigʻimni ε_r ga koʻpaytiradi.', h: 'ε_r ga koʻpaytiring.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Halving the distance between the plates of a capacitor doubles its capacitance.', e: 'True. C = ε₀ε_r A / d, so C ∝ 1/d.', h: 'd is in the denominator.' },
    uz: { p: 'Kondensator plastinkalari orasidagi masofani ikki baravar kamaytirish uning sigʻimini ikki baravar oshiradi.', e: 'Toʻgʻri. C = ε₀ε_r A / d, demak C ∝ 1/d.', h: 'd maxrajda.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does putting a dielectric between the plates increase the capacitance?', o: ['Its molecules become polarised, creating a field that partly cancels the plates’ field, so more charge can be stored at the same voltage', 'It conducts charge across the gap', 'It makes the plates bigger', 'It pushes the plates further apart'], e: 'The aligned molecular charges reduce the field (and so the voltage) for a given charge; to reach the same voltage, more charge must flow on.', h: 'Polarised molecules oppose the field.' },
    uz: { p: 'Nima uchun plastinkalar orasiga dielektrik qoʻyish sigʻimni oshiradi?', o: ['Uning molekulalari qutblanib, plastinkalar maydonini qisman yoʻqotadigan maydon hosil qiladi, shuning uchun bir xil kuchlanishda koʻproq zaryad saqlash mumkin', 'U zaryadni boʻshliq orqali oʻtkazadi', 'U plastinkalarni kattalashtiradi', 'U plastinkalarni bir-biridan uzoqlashtiradi'], e: 'Tartiblangan molekulyar zaryadlar berilgan zaryad uchun maydonni (va demak kuchlanishni) kamaytiradi; bir xil kuchlanishga erishish uchun koʻproq zaryad oqishi kerak.', h: 'Qutblangan molekulalar maydonga qarshilik qiladi.' },
  },
  // 6
  {
    t: 'num', a: 8.85, u: 'nC', d: 2, tol: 0.02,
    en: { p: 'The 88.5 pF air capacitor is connected to 100 V. What charge does it store, in nanocoulombs?', s: ['Q = C V', '= 88.5 × 10⁻¹² × 100 = 8.85 × 10⁻⁹ C', '= 8.85 nC'], e: 'With the plastic dielectric it would store four times as much at the same voltage.', h: 'Q = CV.' },
    uz: { p: '88.5 pF havo kondensatori 100 V ga ulangan. U nanokulonlarda qancha zaryad saqlaydi?', s: ['Q = C V', '= 88.5 × 10⁻¹² × 100 = 8.85 × 10⁻⁹ C', '= 8.85 nC'], e: 'Plastik dielektrik bilan u bir xil kuchlanishda toʻrt baravar koʻp saqlardi.', h: 'Q = CV.' },
  },
  // 7
  {
    t: 'num', a: 1.13e8, u: 'm²', d: 3, tol: 0.02,
    en: { p: 'What plate area would an air capacitor with a 1.0 mm gap need to have a capacitance of 1.0 F? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['A = C d / ε₀', '= 1.0 × 0.0010 / 8.85 × 10⁻¹²', '≈ 1.13 × 10⁸ m²'], e: 'More than a hundred square kilometres! Real one-farad capacitors use huge-area porous materials and nanometre gaps.', h: 'Rearrange C = ε₀A/d.' },
    uz: { p: 'Oraligʻi 1.0 mm boʻlgan havo kondensatorining sigʻimi 1.0 F boʻlishi uchun plastinka yuzasi qancha boʻlishi kerak? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['A = C d / ε₀', '= 1.0 × 0.0010 / 8.85 × 10⁻¹²', '≈ 1.13 × 10⁸ m²'], e: 'Yuz kvadrat kilometrdan ortiq! Haqiqiy bir faradli kondensatorlar ulkan yuzali gʻovak materiallar va nanometrli oraliqlardan foydalanadi.', h: 'C = ε₀A/d ni ifodalang.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do “supercapacitors” reach capacitances of hundreds of farads in a small can?', o: ['They use porous carbon with an enormous surface area and charge layers only nanometres apart', 'They use very thick plates', 'They are filled with metal', 'They use a very large gap between the plates'], e: 'Huge A and tiny d both increase C = ε₀ε_r A / d.', h: 'Maximise A, minimise d.' },
    uz: { p: '“Superkondensatorlar” kichik qutida qanday qilib yuzlab farad sigʻimga erishadi?', o: ['Ular ulkan sirt yuzasiga ega gʻovak uglerod va bir-biridan atigi nanometrlar uzoqlikdagi zaryad qatlamlaridan foydalanadi', 'Ular juda qalin plastinkalardan foydalanadi', 'Ular metall bilan toʻldirilgan', 'Ular plastinkalar orasida juda katta oraliqdan foydalanadi'], e: 'Ulkan A va juda kichik d ikkalasi ham C = ε₀ε_r A / d ni oshiradi.', h: 'A ni maksimal, d ni minimal qiling.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each change to a parallel-plate capacitor with its effect.', pairs: [['Double the plate area', 'capacitance doubles'], ['Double the plate separation', 'capacitance halves'], ['Fill the gap with a dielectric of ε_r = 3', 'capacitance triples'], ['Remove the dielectric (back to air)', 'capacitance falls']], e: 'C = ε₀ ε_r A / d: proportional to A and ε_r, inversely proportional to d.', h: 'Use C = ε₀ε_r A / d.' },
    uz: { p: 'Parallel plastinkali kondensatordagi har bir oʻzgarishni uning taʼsiri bilan moslang.', pairs: [['Plastinka yuzasini ikki baravar oshirish', 'sigʻim ikki baravar ortadi'], ['Plastinkalar oraligʻini ikki baravar oshirish', 'sigʻim ikki baravar kamayadi'], ['Boʻshliqni ε_r = 3 boʻlgan dielektrik bilan toʻldirish', 'sigʻim uch baravar ortadi'], ['Dielektrikni olib tashlash (havoga qaytish)', 'sigʻim kamayadi']], e: 'C = ε₀ ε_r A / d: A va ε_r ga proporsional, d ga teskari proporsional.', h: 'C = ε₀ε_r A / d dan foydalaning.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student describes how to increase a capacitor’s capacitance. Which line is wrong?', lines: ['Use plates with a larger area', 'Move the plates further apart', 'Put a material with a high relative permittivity between them', 'All of these store more charge at the same voltage'], e: 'Moving the plates further APART reduces the capacitance. They should be moved closer together.', h: 'C ∝ 1/d.' },
    uz: { p: 'Oʻquvchi kondensator sigʻimini qanday oshirishni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Yuzasi kattaroq plastinkalardan foydalanish', 'Plastinkalarni bir-biridan uzoqlashtirish', 'Ular orasiga nisbiy dielektrik singdiruvchanligi yuqori materialni qoʻyish', 'Bularning hammasi bir xil kuchlanishda koʻproq zaryad saqlaydi'], e: 'Plastinkalarni UZOQLASHTIRISH sigʻimni kamaytiradi. Ularni bir-biriga yaqinlashtirish kerak.', h: 'C ∝ 1/d.' },
  },
  // 11
  {
    t: 'num', a: 177, u: 'pF', d: 2, tol: 0.02,
    en: { p: 'The plate area of the 88.5 pF air capacitor is doubled, keeping the 1.0 mm gap. What is its new capacitance?', s: ['C ∝ A', 'C = 2 × 88.5', '= 177 pF'], e: 'Twice the area holds twice the charge at the same voltage.', h: 'C ∝ A.' },
    uz: { p: '88.5 pF havo kondensatorining plastinka yuzasi 1.0 mm oraliqni saqlagan holda ikki baravar oshiriladi. Uning yangi sigʻimi qancha?', s: ['C ∝ A', 'C = 2 × 88.5', '= 177 pF'], e: 'Ikki baravar yuza bir xil kuchlanishda ikki baravar zaryad saqlaydi.', h: 'C ∝ A.' },
  },
  // 12
  {
    t: 'fill', a: 1, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'The relative permittivity of a vacuum is exactly ___.', e: 'ε_r compares a material with a vacuum, so for a vacuum it is 1 (air is about 1.0006).', h: 'Vacuum is the reference.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Vakuumning nisbiy dielektrik singdiruvchanligi aynan ___ ga teng.', e: 'ε_r materialni vakuum bilan solishtiradi, shuning uchun vakuum uchun u 1 (havo uchun taxminan 1.0006).', h: 'Vakuum — tayanch.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What limits how close the plates of a real capacitor can be?', o: ['The dielectric breaks down and conducts if the field V/d becomes too strong', 'The plates attract each other into contact', 'Thin dielectrics are too expensive', 'Nothing — any gap works at any voltage'], e: 'Each insulator has a dielectric strength — the largest field it can withstand. Thinner layers need lower voltages or stronger dielectrics.', h: 'Strong fields cause breakdown.' },
    uz: { p: 'Haqiqiy kondensator plastinkalari qanchalik yaqin boʻlishini nima cheklaydi?', o: ['Agar V/d maydon juda kuchli boʻlsa, dielektrik teshiladi va oʻtkaza boshlaydi', 'Plastinkalar bir-biriga tortilib tegib qoladi', 'Yupqa dielektriklar juda qimmat', 'Hech narsa — istalgan oraliq istalgan kuchlanishda ishlaydi'], e: 'Har bir izolyatorning dielektrik mustahkamligi bor — u bardosh bera oladigan eng katta maydon. Yupqaroq qatlamlar pastroq kuchlanish yoki mustahkamroq dielektrik talab qiladi.', h: 'Kuchli maydonlar teshilishga olib keladi.' },
  },
  // 14
  {
    t: 'num', a: 2000, u: 'V', d: 2,
    en: { p: 'A plastic film 0.10 mm thick can withstand a field of 2.0 × 10⁷ V/m. What is the highest voltage the capacitor can safely take?', s: ['V = E d', '= 2.0 × 10⁷ × 1.0 × 10⁻⁴', '= 2000 V'], e: 'Above this the film breaks down, a spark punches through, and the capacitor is destroyed.', h: 'V = E d.' },
    uz: { p: 'Qalinligi 0.10 mm boʻlgan plastik plyonka 2.0 × 10⁷ V/m maydonga bardosh bera oladi. Kondensator xavfsiz qabul qila oladigan eng yuqori kuchlanish qancha?', s: ['V = E d', '= 2.0 × 10⁷ × 1.0 × 10⁻⁴', '= 2000 V'], e: 'Bundan yuqorida plyonka teshiladi, uchqun uni yorib oʻtadi va kondensator buziladi.', h: 'V = E d.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A dielectric is a good electrical conductor.', e: 'False. A dielectric must be an insulator; if it conducted, charge would flow straight across and nothing would be stored.', h: 'Insulator or conductor?' },
    uz: { p: 'Dielektrik — yaxshi elektr oʻtkazgich.', e: 'Notoʻgʻri. Dielektrik izolyator boʻlishi kerak; agar u oʻtkazsa, zaryad toʻgʻri oʻtib ketadi va hech narsa saqlanmaydi.', h: 'Izolyatormi yoki oʻtkazgichmi?' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a phone’s touchscreen detect your finger?', o: ['Your finger changes the capacitance between tiny electrodes under the glass, and the phone detects where it changed', 'It measures the heat of your finger', 'It detects the pressure only', 'It shines light through your finger'], e: 'Your body conducts and holds charge, so it alters the electric field — and the capacitance — near the touch.', h: 'Capacitance changes near the finger.' },
    uz: { p: 'Telefon sensorli ekrani barmogʻingizni qanday aniqlaydi?', o: ['Barmogʻingiz shisha ostidagi kichik elektrodlar orasidagi sigʻimni oʻzgartiradi va telefon u qayerda oʻzgarganini aniqlaydi', 'U barmogʻingiz issiqligini oʻlchaydi', 'U faqat bosimni aniqlaydi', 'U barmogʻingiz orqali yorugʻlik oʻtkazadi'], e: 'Tanangiz oʻtkazadi va zaryad saqlaydi, shuning uchun u teginish yaqinidagi elektr maydonni — va sigʻimni — oʻzgartiradi.', h: 'Barmoq yaqinida sigʻim oʻzgaradi.' },
  },
  // 17
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'A capacitor has 200 pF with air between its plates and 600 pF with a ceramic sheet filling the gap. What is the ceramic’s relative permittivity?', s: ['ε_r = C_with / C_air', '= 600 / 200', '= 3'], e: 'Relative permittivity is simply how many times the dielectric multiplies the capacitance.', h: 'Ratio of the capacitances.' },
    uz: { p: 'Kondensator plastinkalari orasida havo boʻlganda 200 pF, boʻshliqni keramik varaq toʻldirganda esa 600 pF. Keramikaning nisbiy dielektrik singdiruvchanligi qancha?', s: ['ε_r = C_bilan / C_havo', '= 600 / 200', '= 3'], e: 'Nisbiy dielektrik singdiruvchanlik — dielektrik sigʻimni necha baravar oshirishi, xolos.', h: 'Sigʻimlar nisbati.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Pure water has a relative permittivity of about 80. Why is it not used as the dielectric in ordinary capacitors?', o: ['Dissolved impurities make water conduct, so charge would leak across', 'Water has no permittivity', 'Water is magnetic', 'Water would increase the plate separation'], e: 'A good dielectric needs both a high permittivity and very high resistance. Ordinary water fails the second test.', h: 'A dielectric must insulate.' },
    uz: { p: 'Toza suvning nisbiy dielektrik singdiruvchanligi taxminan 80. Nima uchun u oddiy kondensatorlarda dielektrik sifatida ishlatilmaydi?', o: ['Erigan aralashmalar suvni oʻtkazuvchan qiladi, shuning uchun zaryad oqib ketardi', 'Suvda dielektrik singdiruvchanlik yoʻq', 'Suv magnitli', 'Suv plastinkalar oraligʻini oshirardi'], e: 'Yaxshi dielektrikka ham yuqori singdiruvchanlik, ham juda katta qarshilik kerak. Oddiy suv ikkinchi sinovdan oʻtmaydi.', h: 'Dielektrik izolyatsiyalashi kerak.' },
  },
  // 19
  {
    t: 'num', a: 1.77e-6, u: 'J', d: 3, tol: 0.02,
    en: { p: 'The 354 pF capacitor is charged to 100 V. How much energy does it store?', s: ['E = ½ C V²', '= 0.5 × 354 × 10⁻¹² × 100²', '≈ 1.77 × 10⁻⁶ J'], e: 'A tiny energy — real energy-storage capacitors use much larger capacitances.', h: 'E = ½CV².' },
    uz: { p: '354 pF kondensator 100 V gacha zaryadlangan. U qancha energiya saqlaydi?', s: ['E = ½ C V²', '= 0.5 × 354 × 10⁻¹² × 100²', '≈ 1.77 × 10⁻⁶ J'], e: 'Juda kichik energiya — haqiqiy energiya saqlovchi kondensatorlar ancha katta sigʻimlardan foydalanadi.', h: 'E = ½CV².' },
  },
  // 20
  {
    t: 'num', a: 4, u: '', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: two plates of area 0.020 m² are separated by a plastic sheet 1.0 mm thick. A capacitance meter reads 708 pF. What is the plastic’s relative permittivity? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['ε_r = C d / (ε₀ A)', '= 708 × 10⁻¹² × 0.0010 / (8.85 × 10⁻¹² × 0.020)', '= 4'], e: 'A value of about 4 is typical of plastics such as acrylic.', h: 'Rearrange C = ε₀ε_r A/d.' },
    uz: { p: 'Amaliy: yuzasi 0.020 m² boʻlgan ikki plastinka qalinligi 1.0 mm boʻlgan plastik varaq bilan ajratilgan. Sigʻim oʻlchagich 708 pF koʻrsatadi. Plastikning nisbiy dielektrik singdiruvchanligi qancha? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['ε_r = C d / (ε₀ A)', '= 708 × 10⁻¹² × 0.0010 / (8.85 × 10⁻¹² × 0.020)', '= 4'], e: 'Taxminan 4 qiymat akril kabi plastiklar uchun odatiy.', h: 'C = ε₀ε_r A/d ni ifodalang.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you vary the plate separation using different numbers of plastic sheets and measure C each time. Which graph should be a straight line through the origin?', o: ['C against 1/d', 'C against d', 'C against d²', 'd against A'], e: 'C = (ε₀ε_r A) × (1/d), so plotting C against 1/d gives a straight line of gradient ε₀ε_r A.', h: 'C ∝ 1/d.' },
    uz: { p: 'Amaliy: plastinkalar oraligʻini turli sondagi plastik varaqlar yordamida oʻzgartirasiz va har safar C ni oʻlchaysiz. Qaysi grafik koordinata boshidan oʻtuvchi toʻgʻri chiziq boʻlishi kerak?', o: ['C ning 1/d ga bogʻliqligi', 'C ning d ga bogʻliqligi', 'C ning d² ga bogʻliqligi', 'd ning A ga bogʻliqligi'], e: 'C = (ε₀ε_r A) × (1/d), shuning uchun C ning 1/d ga bogʻliqlik grafigi qiyaligi ε₀ε_r A boʻlgan toʻgʻri chiziq beradi.', h: 'C ∝ 1/d.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The permittivity of free space, ε₀, is about 8.85 × 10⁻¹² F/m.', e: 'True. It sets how much charge a vacuum capacitor stores per volt for its size.', h: 'A fundamental constant.' },
    uz: { p: 'Boʻsh fazoning dielektrik singdiruvchanligi ε₀ taxminan 8.85 × 10⁻¹² F/m.', e: 'Toʻgʻri. U vakuumli kondensator oʻz oʻlchami uchun har voltga qancha zaryad saqlashini belgilaydi.', h: 'Fundamental doimiy.' },
  },
  // 23
  {
    t: 'num', a: 708, u: 'pF', d: 3, tol: 0.02,
    en: { p: 'Plates of area 0.020 m² are 0.50 mm apart, with a dielectric of ε_r = 2.0 between them. What is the capacitance? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['C = ε₀ ε_r A / d', '= 8.85 × 10⁻¹² × 2.0 × 0.020 / 5.0 × 10⁻⁴ = 7.08 × 10⁻¹⁰ F', '= 708 pF'], e: 'Larger plates, a smaller gap and a dielectric all push the capacitance up.', h: 'Use all three factors.' },
    uz: { p: 'Yuzasi 0.020 m² boʻlgan plastinkalar orasi 0.50 mm, ular orasida ε_r = 2.0 boʻlgan dielektrik bor. Sigʻim qancha? (ε₀ = 8.85 × 10⁻¹² F/m)', s: ['C = ε₀ ε_r A / d', '= 8.85 × 10⁻¹² × 2.0 × 0.020 / 5.0 × 10⁻⁴ = 7.08 × 10⁻¹⁰ F', '= 708 pF'], e: 'Kattaroq plastinkalar, kichikroq oraliq va dielektrik — hammasi sigʻimni oshiradi.', h: 'Uchala omildan foydalaning.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Some computer keyboards detect key presses using capacitance. What happens when you press a key?', o: ['Two plates move closer together, so the capacitance increases and the circuit detects it', 'The plates move apart and the capacitance rises', 'A dielectric is removed', 'The key heats up'], e: 'Pressing reduces d, and C ∝ 1/d. No metal contacts need to touch, so the key does not wear out.', h: 'Smaller d, larger C.' },
    uz: { p: 'Baʼzi kompyuter klaviaturalari tugma bosilishini sigʻim orqali aniqlaydi. Tugmani bosganingizda nima sodir boʻladi?', o: ['Ikki plastinka bir-biriga yaqinlashadi, shuning uchun sigʻim ortadi va zanjir buni aniqlaydi', 'Plastinkalar uzoqlashadi va sigʻim ortadi', 'Dielektrik olib tashlanadi', 'Tugma qiziydi'], e: 'Bosish d ni kamaytiradi va C ∝ 1/d. Metall kontaktlar tegishi kerak emas, shuning uchun tugma yeyilmaydi.', h: 'Kichikroq d — kattaroq C.' },
  },
  // 25
  {
    t: 'num', a: 2, u: '', d: 3,
    en: { p: 'A capacitor stays connected to a 100 V supply while its plates are moved from 2.0 mm to 1.0 mm apart. By what factor does the stored charge change?', s: ['C ∝ 1/d, so halving d doubles C', 'Q = CV with V fixed at 100 V', 'Q is multiplied by 2'], e: 'Extra charge flows from the supply onto the plates as they move together.', h: 'V stays the same; C changes.' },
    uz: { p: 'Kondensator 100 V manbaga ulangan holda qoladi, uning plastinkalari esa 2.0 mm dan 1.0 mm gacha yaqinlashtiriladi. Saqlangan zaryad qanday koʻpaytuvchiga oʻzgaradi?', s: ['C ∝ 1/d, demak d ni ikki baravar kamaytirish C ni ikki baravar oshiradi', 'V 100 V da oʻzgarmas holda Q = CV', 'Q 2 ga koʻpaytiriladi'], e: 'Plastinkalar yaqinlashganda manbadan ularga qoʻshimcha zaryad oqadi.', h: 'V oʻzgarmaydi; C oʻzgaradi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Sliding a dielectric between the plates of a capacitor that is still connected to a battery increases the charge stored.', e: 'True. C rises while V is held fixed by the battery, so Q = CV rises and extra charge flows on.', h: 'Q = CV with V fixed.' },
    uz: { p: 'Batareyaga hali ham ulangan kondensator plastinkalari orasiga dielektrik surib kiritish saqlangan zaryadni oshiradi.', e: 'Toʻgʻri. Batareya V ni oʻzgarmas ushlab turganda C ortadi, shuning uchun Q = CV ortadi va qoʻshimcha zaryad oqib keladi.', h: 'V oʻzgarmas holda Q = CV.' },
  },
]);

export const eDielectrics: Lesson = {
  id: 'e-dielectrics',
  title: 'Dielectrics and Capacitor Design',
  tagline: 'What sets a capacitor’s capacitance',
  level: 3,
  hook: 'A one-farad capacitor built from two metal plates in air would need plates bigger than a city. Yet you can buy one that fits in your palm. How do engineers squeeze so much capacitance into so little space?',
  teaser: 'Next time: what current and voltage really are.',
  concepts: [
    { heading: 'The parallel-plate formula', body: 'For two plates of area **A** a distance **d** apart: **C = ε₀ ε_r A / d**. Larger plates and a smaller gap both raise C. **ε₀ = 8.85 × 10⁻¹² F/m** is the permittivity of free space.' },
    { heading: 'Dielectrics', body: 'An insulating **dielectric** between the plates multiplies C by its **relative permittivity ε_r** (air ≈ 1, plastics 2–4, ceramics up to thousands). Its molecules **polarise**, partly cancelling the field, so more charge fits at the same voltage.' },
    { heading: 'Breakdown', body: 'A dielectric can only withstand a certain field before it **breaks down** and conducts. Thin layers give big capacitance but a lower maximum voltage: **V_max = E_max d**.' },
    { heading: 'Capacitance in action', body: '**Touchscreens** and **capacitive keyboards** detect changes in capacitance. **Supercapacitors** use porous carbon with enormous area and nanometre gaps to reach hundreds of farads.' },
  ],
  formulas: [
    {
      name: 'Parallel-plate capacitor',
      expr: 'C = ε₀ ε_r A / d',
      vars: [
        { sym: 'C', meaning: 'capacitance', unit: 'F' },
        { sym: 'ε₀', meaning: 'permittivity of free space, 8.85 × 10⁻¹² F/m', unit: 'F/m' },
        { sym: 'ε_r', meaning: 'relative permittivity of the dielectric', unit: '' },
        { sym: 'A', meaning: 'area of overlap of the plates', unit: 'm²' },
        { sym: 'd', meaning: 'separation of the plates', unit: 'm' },
      ],
      note: 'ε_r = 1 for a vacuum (about 1.0006 for air). Maximum voltage = breakdown field × d.',
    },
  ],
  visual: { kind: 'capacitor', caption: 'A parallel-plate capacitor. Larger plates, a smaller gap or a dielectric between them all let it hold more charge at the same voltage.' },
  worked: {
    title: 'Designing a small capacitor',
    steps: ['A = 0.010 m², d = 1.0 mm, air: C = 8.85 × 10⁻¹² × 0.010 / 0.0010 = 88.5 pF', 'Add plastic with ε_r = 4.0: C = 354 pF', 'Halve the gap to 0.50 mm: C = 708 pF', 'But the maximum voltage halves too'],
  },
  objectives: ['Use C = ε₀ε_r A/d to calculate capacitance', 'Explain how a dielectric increases capacitance', 'Relate dielectric breakdown to the maximum working voltage'],
  realWorld: 'Some electric buses store energy from braking in supercapacitors, which can be recharged at each stop in seconds — far faster than a battery.',
  questions: dieQs.questions,
  review: ['C = ε₀ε_r A / d.', 'Bigger A, smaller d or higher ε_r → bigger C.', 'Dielectric molecules polarise, allowing more charge per volt.', 'Thin dielectrics break down at lower voltages.'],
};

export const eDielectricsUz: LessonPack = {
  c: [
    ['Parallel plastinka formulasi', 'Yuzasi **A** boʻlgan, bir-biridan **d** masofadagi ikki plastinka uchun: **C = ε₀ ε_r A / d**. Kattaroq plastinkalar va kichikroq oraliq ikkalasi ham C ni oshiradi. **ε₀ = 8.85 × 10⁻¹² F/m** — boʻsh fazoning dielektrik singdiruvchanligi.'],
    ['Dielektriklar', 'Plastinkalar orasidagi izolyatsiyalovchi **dielektrik** C ni oʻzining **nisbiy dielektrik singdiruvchanligi ε_r** ga koʻpaytiradi (havo ≈ 1, plastiklar 2–4, keramikalar minglargacha). Uning molekulalari **qutblanib**, maydonni qisman yoʻqotadi, shuning uchun bir xil kuchlanishda koʻproq zaryad sigʻadi.'],
    ['Teshilish', 'Dielektrik **teshilib**, oʻtkaza boshlashidan oldin faqat maʼlum maydonga bardosh bera oladi. Yupqa qatlamlar katta sigʻim, lekin pastroq maksimal kuchlanish beradi: **V_max = E_max d**.'],
    ['Amaldagi sigʻim', '**Sensorli ekranlar** va **sigʻimli klaviaturalar** sigʻim oʻzgarishlarini aniqlaydi. **Superkondensatorlar** yuzlab faradga erishish uchun ulkan yuzali gʻovak uglerod va nanometrli oraliqlardan foydalanadi.'],
  ],
  f: [{ n: 'Parallel plastinkali kondensator', v: ['sigʻim', 'boʻsh fazoning dielektrik singdiruvchanligi, 8.85 × 10⁻¹² F/m', 'dielektrikning nisbiy dielektrik singdiruvchanligi', 'plastinkalarning ustma-ust tushish yuzasi', 'plastinkalar oraligʻi'], note: 'Vakuum uchun ε_r = 1 (havo uchun taxminan 1.0006). Maksimal kuchlanish = teshilish maydoni × d.' }],
  cap: 'Parallel plastinkali kondensator. Kattaroq plastinkalar, kichikroq oraliq yoki ular orasidagi dielektrik — hammasi unga bir xil kuchlanishda koʻproq zaryad saqlash imkonini beradi.',
  w: { t: 'Kichik kondensatorni loyihalash', s: ['A = 0.010 m², d = 1.0 mm, havo: C = 8.85 × 10⁻¹² × 0.010 / 0.0010 = 88.5 pF', 'ε_r = 4.0 boʻlgan plastik qoʻshing: C = 354 pF', 'Oraliqni 0.50 mm gacha ikki baravar kamaytiring: C = 708 pF', 'Lekin maksimal kuchlanish ham ikki baravar kamayadi'] },
  obj: ['Sigʻimni hisoblash uchun C = ε₀ε_r A/d dan foydalanish', 'Dielektrik sigʻimni qanday oshirishini tushuntirish', 'Dielektrik teshilishini maksimal ish kuchlanishi bilan bogʻlash'],
  rw: 'Baʼzi elektr avtobuslari tormozlashdan olingan energiyani superkondensatorlarda saqlaydi, ularni har bir bekatda soniyalar ichida qayta zaryadlash mumkin — batareyadan ancha tez.',
  r: ['C = ε₀ε_r A / d.', 'Kattaroq A, kichikroq d yoki yuqoriroq ε_r → kattaroq C.', 'Dielektrik molekulalari qutblanib, voltga koʻproq zaryad sigʻdiradi.', 'Yupqa dielektriklar pastroq kuchlanishlarda teshiladi.'],
  hk: 'Havodagi ikki metall plastinkadan yasalgan bir faradli kondensatorga shahardan katta plastinkalar kerak boʻlardi. Lekin kaftingizga sigʻadiganini sotib olish mumkin. Muhandislar bunchalik koʻp sigʻimni bunchalik kichik joyga qanday sigʻdiradi?',
  tz: 'Keyingi safar: tok va kuchlanish aslida nima.',
  q: dieQs.uz,
};

// ─────────────────────────────── Combining Cells ───────────────────────────────

const cellQs = bank('e-cells', [
  // 1
  {
    t: 'num', a: 6, u: 'V', d: 1,
    en: { p: 'Four 1.5 V cells are connected in series, all the same way round. What is the total emf?', s: ['Series: emfs add', 'ε = 4 × 1.5', '= 6 V'], e: 'Each cell gives every coulomb another 1.5 J, so four cells give 6 J per coulomb.', h: 'Series emfs add.' },
    uz: { p: 'Toʻrtta 1.5 V element hammasi bir xil yoʻnalishda ketma-ket ulangan. Umumiy EYK qancha?', s: ['Ketma-ket: EYK lar qoʻshiladi', 'ε = 4 × 1.5', '= 6 V'], e: 'Har bir element har bir kulonga yana 1.5 J beradi, shuning uchun toʻrtta element kulonga 6 J beradi.', h: 'Ketma-ket EYK lar qoʻshiladi.' },
  },
  // 2
  {
    t: 'num', a: 1.5, u: 'V', d: 1,
    en: { p: 'The same four identical 1.5 V cells are connected in parallel instead. What is the total emf?', s: ['Parallel identical cells: emf is that of one cell', 'ε = 1.5 V', 'Total emf = 1.5 V'], e: 'Each coulomb passes through only one of the cells, so it gains only 1.5 J.', h: 'Parallel: same as one.' },
    uz: { p: 'Oʻsha toʻrtta bir xil 1.5 V element buning oʻrniga parallel ulanadi. Umumiy EYK qancha?', s: ['Parallel bir xil elementlar: EYK bitta elementnikidek', 'ε = 1.5 V', 'Umumiy EYK = 1.5 V'], e: 'Har bir kulon elementlardan faqat bittasidan oʻtadi, shuning uchun u faqat 1.5 J oladi.', h: 'Parallel ulanganda: bittasidek.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the advantage of connecting identical cells in parallel?', o: ['The battery can supply current for longer, and the combined internal resistance is lower', 'The voltage is higher', 'The cells charge each other', 'It uses less space'], e: 'Each cell supplies only part of the current, so they run down more slowly; the internal resistances combine in parallel.', h: 'Sharing the current.' },
    uz: { p: 'Bir xil elementlarni parallel ulashning afzalligi nimada?', o: ['Batareya uzoqroq vaqt tok bera oladi va umumiy ichki qarshilik kichikroq', 'Kuchlanish yuqoriroq', 'Elementlar bir-birini zaryadlaydi', 'U kamroq joy egallaydi'], e: 'Har bir element tokning faqat bir qismini beradi, shuning uchun ular sekinroq quvvatsizlanadi; ichki qarshiliklar parallel birlashadi.', h: 'Tokni boʻlishish.' },
  },
  // 4
  {
    t: 'num', a: 3, u: 'V', d: 2,
    en: { p: 'Four 1.5 V cells are put in series, but one is accidentally reversed. What is the total emf?', s: ['Three cells add: 3 × 1.5 = 4.5 V', 'The reversed one subtracts 1.5 V', 'ε = 4.5 − 1.5 = 3 V'], e: 'A single reversed cell cancels one correct cell — the torch is dim.', h: 'A reversed cell subtracts.' },
    uz: { p: 'Toʻrtta 1.5 V element ketma-ket qoʻyiladi, lekin biri tasodifan teskari qoʻyilgan. Umumiy EYK qancha?', s: ['Uchta element qoʻshiladi: 3 × 1.5 = 4.5 V', 'Teskari qoʻyilgani 1.5 V ni ayiradi', 'ε = 4.5 − 1.5 = 3 V'], e: 'Bitta teskari element bitta toʻgʻri elementni bekor qiladi — fonar xira yonadi.', h: 'Teskari element ayiradi.' },
  },
  // 5
  {
    t: 'num', a: 2, u: 'Ω', d: 2,
    en: { p: 'Four cells, each with internal resistance 0.50 Ω, are in series. What is the total internal resistance?', s: ['Series: resistances add', 'r = 4 × 0.50', '= 2 Ω'], e: 'Series connection raises the voltage but also the internal resistance.', h: 'Series resistances add.' },
    uz: { p: 'Har birining ichki qarshiligi 0.50 Ω boʻlgan toʻrtta element ketma-ket ulangan. Umumiy ichki qarshilik qancha?', s: ['Ketma-ket: qarshiliklar qoʻshiladi', 'r = 4 × 0.50', '= 2 Ω'], e: 'Ketma-ket ulash kuchlanishni, lekin ichki qarshilikni ham oshiradi.', h: 'Ketma-ket qarshiliklar qoʻshiladi.' },
  },
  // 6
  {
    t: 'num', a: 0.25, u: 'Ω', d: 2,
    en: { p: 'Two identical cells, each with internal resistance 0.50 Ω, are connected in parallel. What is the combined internal resistance?', s: ['n identical cells in parallel: r_total = r / n', '= 0.50 / 2', '= 0.25 Ω'], e: 'Like two identical resistors in parallel, the resistance halves — so the battery can deliver more current with fewer lost volts.', h: 'r / n.' },
    uz: { p: 'Har birining ichki qarshiligi 0.50 Ω boʻlgan ikkita bir xil element parallel ulangan. Birlashgan ichki qarshilik qancha?', s: ['Parallel n ta bir xil element: r_umumiy = r / n', '= 0.50 / 2', '= 0.25 Ω'], e: 'Parallel ulangan ikkita bir xil rezistor kabi, qarshilik ikki baravar kamayadi — shuning uchun batareya kamroq yoʻqotilgan volt bilan koʻproq tok bera oladi.', h: 'r / n.' },
  },
  // 7
  {
    t: 'num', a: 10, u: 'h', d: 1,
    en: { p: 'A battery is rated at 2000 mAh. For how long can it supply a steady 200 mA?', s: ['Time = capacity / current', '= 2000 mAh / 200 mA', '= 10 h'], e: 'The mAh rating tells you how much charge the battery can deliver.', h: 'Divide the capacity by the current.' },
    uz: { p: 'Batareya 2000 mAh ga moʻljallangan. U barqaror 200 mA ni qancha vaqt bera oladi?', s: ['Vaqt = sigʻim / tok', '= 2000 mAh / 200 mA', '= 10 soat'], e: 'mAh koʻrsatkichi batareya qancha zaryad bera olishini aytadi.', h: 'Sigʻimni tokka boʻling.' },
  },
  // 8
  {
    t: 'num', a: 7200, u: 'C', d: 2,
    en: { p: 'How much charge, in coulombs, is in a 2000 mAh battery?', s: ['2000 mAh = 2.0 A × 1 h = 2.0 A × 3600 s', 'Q = I t = 2.0 × 3600', '= 7200 C'], e: 'Milliamp-hours are simply a convenient unit of charge.', h: 'Convert to amps and seconds.' },
    uz: { p: '2000 mAh batareyada kulonlarda qancha zaryad bor?', s: ['2000 mAh = 2.0 A × 1 soat = 2.0 A × 3600 s', 'Q = I t = 2.0 × 3600', '= 7200 C'], e: 'Milliamper-soatlar — shunchaki qulay zaryad birligi.', h: 'Amper va soniyalarga aylantiring.' },
  },
  // 9
  {
    t: 'num', a: 26640, u: 'J', d: 3, tol: 0.01,
    en: { p: 'That 7200 C phone battery has an emf of 3.7 V. How much energy does it store?', s: ['E = Q V', '= 7200 × 3.7', '= 26 640 J'], e: 'About 27 kJ — enough to lift a 1 kg bag nearly 3 km, yet it fits in your pocket.', h: 'E = QV.' },
    uz: { p: 'Oʻsha 7200 C telefon batareyasining EYK si 3.7 V. U qancha energiya saqlaydi?', s: ['E = Q V', '= 7200 × 3.7', '= 26 640 J'], e: 'Taxminan 27 kJ — 1 kg sumkani deyarli 3 km ga koʻtarish uchun yetarli, lekin u choʻntagingizga sigʻadi.', h: 'E = QV.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each arrangement of identical cells with its effect.', pairs: [['In series', 'higher total emf'], ['In parallel', 'same emf, lasts longer'], ['One reversed in a series chain', 'the emf of two cells is lost'], ['Many in series and parallel', 'high voltage and long life together']], e: 'Battery packs in laptops and electric cars combine cells in series (for voltage) and parallel (for capacity).', h: 'Voltage versus capacity.' },
    uz: { p: 'Bir xil elementlarning har bir ulanishini uning taʼsiri bilan moslang.', pairs: [['Ketma-ket', 'umumiy EYK yuqoriroq'], ['Parallel', 'EYK bir xil, uzoqroq xizmat qiladi'], ['Ketma-ket zanjirda biri teskari', 'ikki elementning EYK si yoʻqoladi'], ['Koʻpi ketma-ket va parallel', 'bir vaqtda yuqori kuchlanish va uzoq xizmat']], e: 'Noutbuk va elektromobillardagi batareya bloklari elementlarni ketma-ket (kuchlanish uchun) va parallel (sigʻim uchun) birlashtiradi.', h: 'Kuchlanish va sigʻim.' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student describes three 1.5 V cells connected in parallel. Which line is wrong?', lines: ['All the positive terminals are joined together', 'The total emf is 3 × 1.5 = 4.5 V', 'Each cell supplies part of the total current', 'The combination lasts longer than one cell alone'], e: 'In parallel the emf stays at 1.5 V. Only series connection adds the emfs.', h: 'Do emfs add in parallel?' },
    uz: { p: 'Oʻquvchi parallel ulangan uchta 1.5 V elementni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Barcha musbat qutblar birga ulangan', 'Umumiy EYK 3 × 1.5 = 4.5 V', 'Har bir element umumiy tokning bir qismini beradi', 'Birikma bitta elementdan uzoqroq xizmat qiladi'], e: 'Parallel ulanganda EYK 1.5 V da qoladi. Faqat ketma-ket ulash EYK larni qoʻshadi.', h: 'Parallel ulanganda EYK lar qoʻshiladimi?' },
  },
  // 12
  {
    t: 'fill', a: 12, u: 'V', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A car battery is made of six 2.0 V cells in series, giving ___ V.', e: 'Series emfs add: 6 × 2.0 = 12 V.', h: 'Add the emfs.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Avtomobil akkumulyatori ketma-ket ulangan oltita 2.0 V elementdan iborat va ___ V beradi.', e: 'Ketma-ket EYK lar qoʻshiladi: 6 × 2.0 = 12 V.', h: 'EYK larni qoʻshing.' },
  },
  // 13
  {
    t: 'num', a: 18, u: 'V', d: 1,
    en: { p: 'A solar panel has 36 cells, each producing 0.50 V, connected in series. What is its total voltage?', s: ['Series: voltages add', 'V = 36 × 0.50', '= 18 V'], e: 'Single solar cells give only about half a volt, so panels connect many in series.', h: 'Multiply.' },
    uz: { p: 'Quyosh panelida har biri 0.50 V hosil qiladigan 36 ta element ketma-ket ulangan. Uning umumiy kuchlanishi qancha?', s: ['Ketma-ket: kuchlanishlar qoʻshiladi', 'V = 36 × 0.50', '= 18 V'], e: 'Bitta quyosh elementi atigi taxminan yarim volt beradi, shuning uchun panellar koʻpini ketma-ket ulaydi.', h: 'Koʻpaytiring.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why should you not connect a fresh cell in parallel with a nearly flat one?', o: ['Current flows from the fresh cell into the flat one, wasting energy and heating them', 'The voltage doubles dangerously', 'The flat cell recharges perfectly', 'Nothing happens'], e: 'Their emfs differ, so current circulates between them even with nothing else connected. Parallel cells should be matched.', h: 'Different emfs in parallel.' },
    uz: { p: 'Nima uchun yangi elementni deyarli quvvatsiz element bilan parallel ulamaslik kerak?', o: ['Tok yangi elementdan quvvatsiziga oqib, energiyani isrof qiladi va ularni qizdiradi', 'Kuchlanish xavfli darajada ikki baravar ortadi', 'Quvvatsiz element mukammal qayta zaryadlanadi', 'Hech narsa sodir boʻlmaydi'], e: 'Ularning EYK lari turlicha, shuning uchun boshqa hech narsa ulanmagan boʻlsa ham ular orasida tok aylanadi. Parallel elementlar mos boʻlishi kerak.', h: 'Parallel ulangan turli EYK lar.' },
  },
  // 15
  {
    t: 'num', a: 0.5, u: 'A', d: 3,
    en: { p: 'Two cells (each 1.5 V, internal resistance 0.50 Ω) are in parallel, connected to a 2.75 Ω resistor. What current flows in the resistor?', s: ['Parallel: ε = 1.5 V, r = 0.25 Ω', 'I = ε / (R + r) = 1.5 / (2.75 + 0.25)', '= 0.5 A'], e: 'Each cell supplies 0.25 A of the total.', h: 'Combine first, then I = ε / (R + r).' },
    uz: { p: 'Ikki element (har biri 1.5 V, ichki qarshiligi 0.50 Ω) parallel ulangan va 2.75 Ω rezistorga ulangan. Rezistorda qanday tok oqadi?', s: ['Parallel ulanganda: ε = 1.5 V, r = 0.25 Ω', 'I = ε / (R + r) = 1.5 / (2.75 + 0.25)', '= 0.5 A'], e: 'Har bir element umumiy tokning 0.25 A ini beradi.', h: 'Avval birlashtiring, soʻng I = ε / (R + r).' },
  },
  // 16
  {
    t: 'num', a: 1, u: 'A', d: 3,
    en: { p: 'The same two cells are now in series, connected to a 2.0 Ω resistor. What current flows?', s: ['Series: ε = 3.0 V, r = 1.0 Ω', 'I = 3.0 / (2.0 + 1.0)', '= 1 A'], e: 'Series doubles the emf but also doubles the internal resistance.', h: 'Add emfs and internal resistances.' },
    uz: { p: 'Oʻsha ikki element endi ketma-ket ulangan va 2.0 Ω rezistorga ulangan. Qanday tok oqadi?', s: ['Ketma-ket: ε = 3.0 V, r = 1.0 Ω', 'I = 3.0 / (2.0 + 1.0)', '= 1 A'], e: 'Ketma-ket ulash EYK ni, lekin ichki qarshilikni ham ikki baravar oshiradi.', h: 'EYK va ichki qarshiliklarni qoʻshing.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The cells in a torch are usually connected in series to give a higher voltage.', e: 'True. Two or three 1.5 V cells end to end give 3.0 V or 4.5 V.', h: 'End to end.' },
    uz: { p: 'Fonardagi elementlar odatda yuqoriroq kuchlanish berish uchun ketma-ket ulanadi.', e: 'Toʻgʻri. Uchma-uch qoʻyilgan ikki yoki uchta 1.5 V element 3.0 V yoki 4.5 V beradi.', h: 'Uchma-uch.' },
  },
  // 18
  {
    t: 'num', a: 7.4, u: 'Wh', d: 2,
    en: { p: 'A phone battery is rated 3.7 V and 2.0 Ah. What is its energy capacity in watt-hours?', s: ['Energy = V × capacity', '= 3.7 × 2.0', '= 7.4 Wh'], e: 'Airlines limit batteries by watt-hours, because that measures the stored energy.', h: 'Volts × amp-hours.' },
    uz: { p: 'Telefon batareyasi 3.7 V va 2.0 Ah ga moʻljallangan. Uning energiya sigʻimi vatt-soatlarda qancha?', s: ['Energiya = V × sigʻim', '= 3.7 × 2.0', '= 7.4 Wh'], e: 'Aviakompaniyalar batareyalarni vatt-soatlar boʻyicha cheklaydi, chunki aynan u saqlangan energiyani oʻlchaydi.', h: 'Volt × amper-soat.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A 10 000 mAh power bank and a 2000 mAh phone battery both work at about 3.7 V. Roughly how many full charges can the power bank give?', o: ['A little under 5, because some energy is lost as heat in charging', 'Exactly 10', 'About 2', 'Exactly 5, with no losses'], e: '10 000 / 2000 = 5 in an ideal world, but real charging loses perhaps 20–30% as heat.', h: 'Divide, then allow for losses.' },
    uz: { p: '10 000 mAh quvvat banki va 2000 mAh telefon batareyasi ikkalasi taxminan 3.7 V da ishlaydi. Quvvat banki taxminan necha marta toʻliq zaryadlay oladi?', o: ['5 dan biroz kam, chunki zaryadlashda energiyaning bir qismi issiqlik sifatida yoʻqoladi', 'Aynan 10', 'Taxminan 2', 'Aynan 5, yoʻqotishlarsiz'], e: 'Ideal dunyoda 10 000 / 2000 = 5, lekin haqiqiy zaryadlash ehtimol 20–30% ni issiqlik sifatida yoʻqotadi.', h: 'Boʻling, soʻng yoʻqotishlarni hisobga oling.' },
  },
  // 20
  {
    t: 'num', a: 4.5, u: 'V', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you measure the emf of three cells separately as 1.52 V, 1.48 V and 1.50 V. What should the voltmeter read when they are connected in series?', s: ['Series: emfs add', 'ε = 1.52 + 1.48 + 1.50', '= 4.5 V'], e: 'Measuring the combination and comparing it with the sum tests the rule for series cells.', h: 'Add the three readings.' },
    uz: { p: 'Amaliy: uchta elementning EYK sini alohida 1.52 V, 1.48 V va 1.50 V deb oʻlchaysiz. Ular ketma-ket ulanganda voltmetr qancha koʻrsatishi kerak?', s: ['Ketma-ket: EYK lar qoʻshiladi', 'ε = 1.52 + 1.48 + 1.50', '= 4.5 V'], e: 'Birikmani oʻlchab, uni yigʻindi bilan solishtirish ketma-ket elementlar qoidasini sinaydi.', h: 'Uch koʻrsatkichni qoʻshing.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should you measure each cell’s emf with a high-resistance voltmeter and nothing else connected?', o: ['So almost no current flows and there are no lost volts: the reading equals the emf', 'To make the cells last longer only', 'Because low-resistance meters are inaccurate in general', 'To charge the cells'], e: 'Any load draws current and lowers the terminal pd by Ir, which would make the cell look weaker than it is.', h: 'No current, no lost volts.' },
    uz: { p: 'Amaliy: nima uchun har bir elementning EYK sini katta qarshilikli voltmetr bilan va boshqa hech narsa ulanmagan holda oʻlchash kerak?', o: ['Shunda deyarli tok oqmaydi va yoʻqotilgan volt boʻlmaydi: koʻrsatkich EYK ga teng', 'Faqat elementlarni uzoqroq ishlatish uchun', 'Chunki kichik qarshilikli oʻlchagichlar umuman notoʻgʻri', 'Elementlarni zaryadlash uchun'], e: 'Har qanday yuklama tok oladi va qutb kuchlanishini Ir ga pasaytiradi, bu elementni aslidagidan kuchsizroq koʻrsatardi.', h: 'Tok yoʻq — yoʻqotilgan volt yoʻq.' },
  },
  // 22
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for connecting cells in series correctly in order.', items: ['Check each cell is the same type and charged', 'Place them end to end', 'Join the positive terminal of each to the negative terminal of the next', 'Connect the free terminals at the two ends to the circuit'], e: 'Getting even one cell the wrong way round loses the emf of two cells.', h: 'Check, line up, join + to −, connect.' },
    uz: { p: 'Elementlarni ketma-ket toʻgʻri ulash bosqichlarini tartiblang.', items: ['Har bir element bir xil turda va zaryadlangan ekanini tekshirish', 'Ularni uchma-uch joylashtirish', 'Har birining musbat qutbini keyingisining manfiy qutbiga ulash', 'Ikki uchdagi boʻsh qutblarni zanjirga ulash'], e: 'Hatto bitta elementni teskari qoʻyish ikki elementning EYK sini yoʻqotadi.', h: 'Tekshirish, tizish, + ni − ga ulash, ulash.' },
  },
  // 23
  {
    t: 'num', a: 8, u: '', d: 2,
    en: { p: 'Rechargeable NiMH cells give 1.2 V each. What is the smallest number in series that gives at least 9.0 V?', s: ['n ≥ 9.0 / 1.2 = 7.5', 'Round up to a whole number of cells', 'n = 8 (giving 9.6 V)'], e: 'You cannot use half a cell, so you round up.', h: 'Divide and round up.' },
    uz: { p: 'Qayta zaryadlanadigan NiMH elementlar har biri 1.2 V beradi. Kamida 9.0 V berish uchun ketma-ket eng kamida nechtasi kerak?', s: ['n ≥ 9.0 / 1.2 = 7.5', 'Butun sondagi elementgacha yuqoriga yaxlitlang', 'n = 8 (9.6 V beradi)'], e: 'Yarim elementdan foydalanib boʻlmaydi, shuning uchun yuqoriga yaxlitlaysiz.', h: 'Boʻling va yuqoriga yaxlitlang.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An electric car battery contains thousands of small cells. Why are they connected in both series and parallel groups?', o: ['Series groups raise the voltage to hundreds of volts; parallel groups increase the charge and current the pack can supply', 'To make the battery lighter', 'Because cells only work in pairs', 'To lower the voltage'], e: 'Combining both arrangements gives the high voltage and large capacity a car needs.', h: 'Voltage and capacity.' },
    uz: { p: 'Elektromobil akkumulyatorida minglab kichik elementlar bor. Nima uchun ular ham ketma-ket, ham parallel guruhlarda ulanadi?', o: ['Ketma-ket guruhlar kuchlanishni yuzlab voltgacha oshiradi; parallel guruhlar blok bera oladigan zaryad va tokni oshiradi', 'Akkumulyatorni yengilroq qilish uchun', 'Chunki elementlar faqat juft boʻlib ishlaydi', 'Kuchlanishni pasaytirish uchun'], e: 'Ikkala ulanishni birlashtirish mashinaga kerakli yuqori kuchlanish va katta sigʻimni beradi.', h: 'Kuchlanish va sigʻim.' },
  },
  // 25
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Connecting two identical cells in parallel doubles the voltage.', e: 'False. Parallel cells give the same emf as one cell; they last longer instead.', h: 'Parallel keeps the emf.' },
    uz: { p: 'Ikkita bir xil elementni parallel ulash kuchlanishni ikki baravar oshiradi.', e: 'Notoʻgʻri. Parallel elementlar bitta element bilan bir xil EYK beradi; buning oʻrniga ular uzoqroq xizmat qiladi.', h: 'Parallel EYK ni saqlaydi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A battery’s mAh rating is a measure of the charge it can deliver.', e: 'True. 1 mAh is 3.6 C. Multiplying by the voltage gives the energy.', h: 'Current × time = charge.' },
    uz: { p: 'Batareyaning mAh koʻrsatkichi u bera oladigan zaryadning oʻlchovi.', e: 'Toʻgʻri. 1 mAh — 3.6 C. Kuchlanishga koʻpaytirish energiyani beradi.', h: 'Tok × vaqt = zaryad.' },
  },
]);

export const eCells: Lesson = {
  id: 'e-cells',
  title: 'Combining Cells and Batteries',
  tagline: 'Series for voltage, parallel for staying power',
  level: 2,
  hook: 'Put one battery the wrong way round in a torch that takes four, and it barely glows — far dimmer than three batteries would give. Why does one reversed cell cost you two cells’ worth of voltage?',
  teaser: 'Next time: electricity in the home — plugs, fuses and earthing.',
  concepts: [
    { heading: 'Cells in series', body: 'Cells joined + to − **add their emfs**: four 1.5 V cells give 6.0 V. Their **internal resistances add** too. A cell put in **backwards subtracts** its emf, cancelling a good one.' },
    { heading: 'Cells in parallel', body: 'Identical cells side by side give the **emf of one cell**, but each supplies only part of the current, so the battery **lasts longer**. The internal resistance falls: **r_total = r / n**. Only matched cells should be paralleled.' },
    { heading: 'Capacity', body: 'A battery’s **mAh** rating is the **charge** it can deliver: 2000 mAh = 7200 C, or 200 mA for 10 h. Multiplying by the voltage gives the **energy**: 3.7 V × 2.0 Ah = 7.4 Wh ≈ 27 kJ.' },
    { heading: 'Battery packs', body: 'Solar panels put dozens of 0.5 V cells in series. Laptop and electric-car packs combine cells in **series** for voltage and in **parallel** for capacity.' },
  ],
  formulas: [
    {
      name: 'Identical cells in parallel',
      expr: 'r_total = r / n',
      vars: [
        { sym: 'r_total', meaning: 'combined internal resistance', unit: 'Ω' },
        { sym: 'r', meaning: 'internal resistance of one cell', unit: 'Ω' },
        { sym: 'n', meaning: 'number of identical cells in parallel', unit: '' },
      ],
      note: 'In series emfs add and internal resistances add. Capacity: Q = It; energy = QV.',
    },
  ],
  visual: { kind: 'circuit', caption: 'A circuit powered by a battery of cells. Adding cells end to end raises the voltage; adding them side by side keeps the voltage but shares the load.' },
  worked: {
    title: 'Two cells, two ways',
    steps: ['Each cell: ε = 1.5 V, r = 0.50 Ω', 'Series: ε = 3.0 V, r = 1.0 Ω; with 2.0 Ω, I = 3.0 / 3.0 = 1.0 A', 'Parallel: ε = 1.5 V, r = 0.25 Ω; with 2.75 Ω, I = 1.5 / 3.0 = 0.50 A', 'Series gives more current here; parallel lasts longer'],
  },
  objectives: ['Find the emf and internal resistance of cells in series and in parallel', 'Explain the effect of a reversed cell', 'Use battery capacity in mAh to find charge, running time and energy'],
  realWorld: 'A typical electric car battery contains several thousand cylindrical cells, wired in groups so the pack delivers about 400 V and stores over 60 kWh.',
  questions: cellQs.questions,
  review: ['Series: emfs add; internal resistances add.', 'Parallel (identical): same emf; r_total = r / n; lasts longer.', 'A reversed cell subtracts its emf.', 'mAh measures charge; × voltage gives energy.'],
};

export const eCellsUz: LessonPack = {
  c: [
    ['Ketma-ket elementlar', '+ dan − ga ulangan elementlar **EYK larini qoʻshadi**: toʻrtta 1.5 V element 6.0 V beradi. Ularning **ichki qarshiliklari ham qoʻshiladi**. **Teskari qoʻyilgan** element oʻz EYK sini ayiradi va bitta yaxshi elementni bekor qiladi.'],
    ['Parallel elementlar', 'Yonma-yon qoʻyilgan bir xil elementlar **bitta element EYK sini** beradi, lekin har biri tokning faqat bir qismini beradi, shuning uchun batareya **uzoqroq xizmat qiladi**. Ichki qarshilik kamayadi: **r_umumiy = r / n**. Faqat mos elementlarni parallel ulash kerak.'],
    ['Sigʻim', 'Batareyaning **mAh** koʻrsatkichi — u bera oladigan **zaryad**: 2000 mAh = 7200 C yoki 10 soat davomida 200 mA. Kuchlanishga koʻpaytirish **energiyani** beradi: 3.7 V × 2.0 Ah = 7.4 Wh ≈ 27 kJ.'],
    ['Batareya bloklari', 'Quyosh panellari oʻnlab 0.5 V elementlarni ketma-ket ulaydi. Noutbuk va elektromobil bloklari elementlarni kuchlanish uchun **ketma-ket** va sigʻim uchun **parallel** birlashtiradi.'],
  ],
  f: [{ n: 'Parallel ulangan bir xil elementlar', v: ['birlashgan ichki qarshilik', 'bitta elementning ichki qarshiligi', 'parallel ulangan bir xil elementlar soni'], note: 'Ketma-ket ulanganda EYK lar va ichki qarshiliklar qoʻshiladi. Sigʻim: Q = It; energiya = QV.' }],
  cap: 'Elementlar batareyasidan taʼminlanadigan zanjir. Elementlarni uchma-uch qoʻshish kuchlanishni oshiradi; yonma-yon qoʻshish kuchlanishni saqlaydi, lekin yuklamani boʻlishadi.',
  w: { t: 'Ikki element, ikki usul', s: ['Har bir element: ε = 1.5 V, r = 0.50 Ω', 'Ketma-ket: ε = 3.0 V, r = 1.0 Ω; 2.0 Ω bilan I = 3.0 / 3.0 = 1.0 A', 'Parallel ulanganda: ε = 1.5 V, r = 0.25 Ω; 2.75 Ω bilan I = 1.5 / 3.0 = 0.50 A', 'Bu yerda ketma-ket koʻproq tok beradi; parallel uzoqroq xizmat qiladi'] },
  obj: ['Ketma-ket va parallel elementlarning EYK si va ichki qarshiligini topish', 'Teskari qoʻyilgan elementning taʼsirini tushuntirish', 'Zaryad, ishlash vaqti va energiyani topish uchun mAh dagi batareya sigʻimidan foydalanish'],
  rw: 'Odatiy elektromobil akkumulyatorida bir necha ming silindrsimon element bor, ular blok taxminan 400 V berishi va 60 kWh dan ortiq saqlashi uchun guruhlarga ulangan.',
  r: ['Ketma-ket: EYK lar qoʻshiladi; ichki qarshiliklar qoʻshiladi.', 'Parallel (bir xil): EYK bir xil; r_umumiy = r / n; uzoqroq xizmat qiladi.', 'Teskari element oʻz EYK sini ayiradi.', 'mAh zaryadni oʻlchaydi; × kuchlanish energiyani beradi.'],
  hk: 'Toʻrtta batareya oladigan fonarga bittasini teskari qoʻying — u zoʻrgʻa yonadi, uchta batareya berganidan ancha xira. Nima uchun bitta teskari element sizga ikki elementlik kuchlanishga tushadi?',
  tz: 'Keyingi safar: uydagi elektr — vilkalar, saqlagichlar va yerga ulash.',
  q: cellQs.uz,
};

export const NEW_ELEC_4 = [
  { unitId: 'electricity-u3', lesson: eCapsCombo, uz: eCapsComboUz, title: 'Ketma-ket va parallel kondensatorlar', tagline: 'Kondensatorlarni birlashtirish — rezistorlarga teskari', prediction: { en: 'Two identical capacitors are joined end to end (in series). Do you think the total capacitance is double, the same, or half of one?', uz: 'Ikkita bir xil kondensator uchma-uch (ketma-ket) ulanadi. Sizningcha, umumiy sigʻim bittasidan ikki baravar, bir xil yoki yarmimi?' } },
  { unitId: 'electricity-u3', lesson: eDielectrics, uz: eDielectricsUz, title: 'Dielektriklar va kondensator tuzilishi', tagline: 'Kondensator sigʻimini nima belgilaydi', prediction: { en: 'A sheet of plastic is slid between the plates of a capacitor. Do you think it will store more charge, less charge or the same at the same voltage?', uz: 'Kondensator plastinkalari orasiga plastik varaq surib kiritiladi. Sizningcha, u bir xil kuchlanishda koʻproq, kamroq yoki bir xil zaryad saqlaydimi?' } },
  { unitId: 'electricity-u4', lesson: eCells, uz: eCellsUz, title: 'Elementlar va batareyalarni birlashtirish', tagline: 'Kuchlanish uchun ketma-ket, chidamlilik uchun parallel', prediction: { en: 'Four 1.5 V batteries go into a torch, but one is put in backwards. What total voltage do you think the torch gets?', uz: 'Fonarga toʻrtta 1.5 V batareya qoʻyiladi, lekin biri teskari qoʻyilgan. Sizningcha, fonar qanday umumiy kuchlanish oladi?' } },
];
