import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 5: balances and steelyards (unit “Moments and Torque”); classes of lever and levers in the body (unit “Levers, Couples and Stability”). */

// ─────────────────────────────── Balances and Steelyards ───────────────────────────────

const scaleQs = bank('s-balance-scales', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'An equal-arm balance has two pans the same distance from the pivot. When it is level, what can you say about the masses in the pans?', o: ['They are equal', 'The left one is heavier', 'The right one is heavier', 'Nothing: balances only work in water'], e: 'Equal distances mean the moments balance only when the weights — and so the masses — are equal.', h: 'Equal arms, equal moments.' },
    uz: { p: 'Teng yelkali tarozining ikki pallasi tayanch nuqtadan bir xil masofada. U gorizontal boʻlganda pallalardagi massalar haqida nima deyish mumkin?', o: ['Ular teng', 'Chapdagisi ogʻirroq', 'Oʻngdagisi ogʻirroq', 'Hech narsa: tarozilar faqat suvda ishlaydi'], e: 'Teng masofalarda momentlar faqat ogʻirliklar — demak massalar — teng boʻlgandagina muvozanatlashadi.', h: 'Teng yelkalar, teng momentlar.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An equal-arm balance gives the same reading on the Moon as on Earth.', e: 'True. Gravity weakens equally on both pans, so if the masses balance on Earth they balance on the Moon. A balance compares masses, not weights.', h: 'Does weaker gravity affect one pan more than the other?' },
    uz: { p: 'Teng yelkali tarozi Oyda ham Yerdagidek bir xil koʻrsatkich beradi.', e: 'Toʻgʻri. Gravitatsiya ikkala pallada teng kuchsizlanadi, shuning uchun massalar Yerda muvozanatlashsa, Oyda ham muvozanatlashadi. Tarozi ogʻirliklarni emas, massalarni solishtiradi.', h: 'Kuchsizroq gravitatsiya bir pallaga ikkinchisidan koʻproq taʼsir qiladimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a steelyard?', o: ['A balance with unequal arms, where a small sliding weight balances a heavy load hung close to the pivot', 'A yard where steel is stored', 'A spring balance', 'A balance with two equal pans'], e: 'A steelyard uses moments: a light weight slid far along the long arm balances a heavy load on the short arm.', h: 'Think of a lever with one fixed short arm.' },
    uz: { p: 'Bezmen nima?', o: ['Yelkalari teng boʻlmagan tarozi: tayanch nuqtaga yaqin osilgan ogʻir yukni kichik suriluvchi tosh muvozanatlaydi', 'Poʻlat saqlanadigan hovli', 'Prujinali tarozi', 'Ikki teng pallali tarozi'], e: 'Bezmen momentlardan foydalanadi: uzun yelka boʻylab uzoqqa surilgan yengil tosh qisqa yelkadagi ogʻir yukni muvozanatlaydi.', h: 'Bitta qoʻzgʻalmas qisqa yelkali richagni tasavvur qiling.' },
  },
  {
    t: 'num', a: 12, u: 'kg', d: 2,
    en: { p: 'A steelyard’s load hook is 5.0 cm from the pivot. A 1.0 kg sliding weight balances the load when it is 60 cm from the pivot. What is the load’s mass?', s: ['m × 5.0 = 1.0 × 60', 'm = 60 / 5.0', 'm = 12 kg'], e: 'The sliding weight is 12 times further out, so it balances 12 times its own mass. g cancels, so you can work in kilograms.', h: 'Moments about the pivot; g cancels.' },
    uz: { p: 'Bezmenning yuk ilgagi tayanch nuqtadan 5.0 sm uzoqlikda. 1.0 kg li suriluvchi tosh tayanch nuqtadan 60 sm uzoqlikda boʻlganda yukni muvozanatlaydi. Yukning massasi qancha?', s: ['m × 5.0 = 1.0 × 60', 'm = 60 / 5.0', 'm = 12 kg'], e: 'Suriluvchi tosh 12 baravar uzoqda, shuning uchun u oʻz massasidan 12 baravar koʻp massani muvozanatlaydi. g qisqaradi, shuning uchun kilogrammlarda hisoblash mumkin.', h: 'Tayanch nuqtaga nisbatan momentlar; g qisqaradi.' },
  },
  {
    t: 'num', a: 2, u: 'cm', d: 2,
    en: { p: 'On that steelyard (hook 5.0 cm from the pivot, 1.0 kg slider), how far must the slider move for each extra 0.40 kg of load?', s: ['Extra moment = 0.40 × 5.0 = 2.0 kg·cm', 'Slider shift × 1.0 = 2.0', 'shift = 2 cm'], e: 'Every extra 0.40 kg needs the slider 2 cm further out: the scale markings are evenly spaced.', h: 'The extra load needs an equal extra moment from the slider.' },
    uz: { p: 'Oʻsha bezmenda (ilgak tayanch nuqtadan 5.0 sm da, 1.0 kg li tosh) har 0.40 kg qoʻshimcha yuk uchun tosh qancha surilishi kerak?', s: ['Qoʻshimcha moment = 0.40 × 5.0 = 2.0 kg·sm', 'Tosh siljishi × 1.0 = 2.0', 'siljish = 2 sm'], e: 'Har bir qoʻshimcha 0.40 kg toshni 2 sm uzoqroqqa surishni talab qiladi: shkala belgilari teng oraliqda.', h: 'Qoʻshimcha yuk toshdan teng qoʻshimcha moment talab qiladi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are the markings on a steelyard’s long arm evenly spaced?', o: ['The load’s moment rises in proportion to its mass, and the slider’s moment rises in proportion to its distance', 'The arm is made of steel', 'The pivot is in the middle', 'They are not evenly spaced'], e: 'm × d_hook = M × d_slider, so d_slider is directly proportional to m: equal steps of mass give equal steps of distance.', h: 'Look at m × d_hook = M × d_slider.' },
    uz: { p: 'Nima uchun bezmen uzun yelkasidagi belgilar teng oraliqda joylashgan?', o: ['Yuk momenti uning massasiga, tosh momenti esa uning masofasiga proporsional ravishda ortadi', 'Yelka poʻlatdan yasalgan', 'Tayanch nuqta oʻrtada', 'Ular teng oraliqda emas'], e: 'm × d_ilgak = M × d_tosh, demak d_tosh m ga toʻgʻri proporsional: massaning teng qadamlari masofaning teng qadamlarini beradi.', h: 'm × d_ilgak = M × d_tosh ga qarang.' },
  },
  {
    t: 'num', a: 0.5, u: 'kg', d: 2,
    en: { p: 'An unequal-arm balance has its left pan 10 cm and its right pan 20 cm from the pivot. A 1.0 kg object in the left pan balances what mass in the right pan?', s: ['1.0 × 10 = m × 20', 'm = 10 / 20', 'm = 0.5 kg'], e: 'With unequal arms the masses are not equal: the mass on the longer arm is smaller in the same ratio.', h: 'Moments about the pivot.' },
    uz: { p: 'Yelkalari teng boʻlmagan tarozining chap pallasi tayanch nuqtadan 10 sm, oʻng pallasi 20 sm uzoqlikda. Chap palladagi 1.0 kg li jismni oʻng palladagi qanday massa muvozanatlaydi?', s: ['1.0 × 10 = m × 20', 'm = 10 / 20', 'm = 0.5 kg'], e: 'Yelkalar teng boʻlmaganda massalar teng emas: uzunroq yelkadagi massa xuddi shu nisbatda kichikroq.', h: 'Tayanch nuqtaga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A dishonest trader’s balance has slightly unequal arms. How can a customer detect this using only the balance?', o: ['Weigh the goods in one pan, then swap pans and weigh again: the two results will differ', 'Look at the colour of the pans', 'Shake the balance', 'Weigh the goods twice in the same pan'], e: 'With equal arms, swapping pans changes nothing. Unequal arms give two different readings; the true mass is the geometric mean of the two.', h: 'What would swapping pans do to an honest balance?' },
    uz: { p: 'Insofsiz savdogarning tarozisi yelkalari biroz teng emas. Xaridor faqat tarozidan foydalanib buni qanday aniqlay oladi?', o: ['Tovarni bir pallada tortish, soʻng pallalarni almashtirib, yana tortish: ikki natija farq qiladi', 'Pallalar rangiga qarash', 'Tarozini silkitish', 'Tovarni bir pallada ikki marta tortish'], e: 'Yelkalar teng boʻlsa, pallalarni almashtirish hech narsani oʻzgartirmaydi. Teng boʻlmagan yelkalar ikki xil koʻrsatkich beradi; haqiqiy massa ikkalasining oʻrta geometrigi.', h: 'Pallalarni almashtirish halol taroziga nima qiladi?' },
  },
  {
    t: 'num', a: 3, u: 'kg', d: 3,
    en: { p: 'Goods weighed in the left pan of a false balance need 2.0 kg to balance; in the right pan they need 4.5 kg. What is their true mass?', s: ['True mass = √(m₁ × m₂)', '= √(2.0 × 4.5) = √9.0', '= 3 kg'], e: 'The arm ratio cancels when you multiply the two readings. The true mass is neither 2.0 nor 4.5 kg, and not their average either.', h: 'Use the geometric mean.' },
    uz: { p: 'Soxta tarozining chap pallasida tortilgan tovarni 2.0 kg muvozanatlaydi; oʻng pallasida esa 4.5 kg kerak. Uning haqiqiy massasi qancha?', s: ['Haqiqiy massa = √(m₁ × m₂)', '= √(2.0 × 4.5) = √9.0', '= 3 kg'], e: 'Ikki koʻrsatkichni koʻpaytirganda yelkalar nisbati qisqaradi. Haqiqiy massa 2.0 ham, 4.5 kg ham, ularning oʻrtachasi ham emas.', h: 'Oʻrta geometrikdan foydalaning.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A bathroom spring scale and an equal-arm balance both measure mass directly, so they agree everywhere in the universe.', e: 'False. A spring scale measures the force pulling down (weight) and converts it using Earth’s g. On the Moon it would read about a sixth as much, while the balance would still agree with Earth.', h: 'Which one compares two objects in the same gravity?' },
    uz: { p: 'Hammom prujinali tarozisi ham, teng yelkali tarozi ham massani bevosita oʻlchaydi, shuning uchun ular koinotning hamma joyida mos keladi.', e: 'Notoʻgʻri. Prujinali tarozi pastga tortayotgan kuchni (ogʻirlikni) oʻlchaydi va uni Yerning g si bilan aylantiradi. Oyda u taxminan oltidan bir qismini koʻrsatardi, tarozi esa Yerdagi bilan baribir mos kelardi.', h: 'Qaysi biri bir xil gravitatsiyadagi ikki jismni solishtiradi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'On a steelyard with its hook 4 cm from the pivot and a 0.5 kg slider, match each load with the slider’s distance from the pivot.', pairs: [['1 kg', '8 cm'], ['2 kg', '16 cm'], ['5 kg', '40 cm'], ['10 kg', '80 cm']], e: 'd = m × 4 / 0.5 = 8m cm. The scale is linear: 8 cm per kilogram.', h: 'm × 4 = 0.5 × d.' },
    uz: { p: 'Ilgagi tayanch nuqtadan 4 sm da va toshi 0.5 kg boʻlgan bezmenda har bir yukni toshning tayanch nuqtadan masofasi bilan moslang.', pairs: [['1 kg', '8 sm'], ['2 kg', '16 sm'], ['5 kg', '40 sm'], ['10 kg', '80 sm']], e: 'd = m × 4 / 0.5 = 8m sm. Shkala chiziqli: har kilogrammga 8 sm.', h: 'm × 4 = 0.5 × d.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Before weighing anything, a steelyard is adjusted so that it balances with the slider at the zero mark and nothing on the hook. Why?', o: ['So the weight of the bar and hook has no effect on the readings', 'To make the slider heavier', 'To check the hook is sharp', 'To move the pivot'], e: 'Zeroing removes the bar’s own moment from the measurement, just as you zero a kitchen scale with an empty bowl on it.', h: 'Think of zeroing a kitchen scale.' },
    uz: { p: 'Biror narsani tortishdan oldin bezmen tosh nol belgisida va ilgakda hech narsa boʻlmaganda muvozanatlashadigan qilib sozlanadi. Nima uchun?', o: ['Tayoq va ilgak ogʻirligi koʻrsatkichlarga taʼsir qilmasligi uchun', 'Toshni ogʻirroq qilish uchun', 'Ilgak oʻtkirligini tekshirish uchun', 'Tayanch nuqtani surish uchun'], e: 'Nolga sozlash tayoqning oʻz momentini oʻlchashdan chiqarib tashlaydi, xuddi oshxona tarozisini ustida boʻsh idish bilan nolga sozlaganingiz kabi.', h: 'Oshxona tarozisini nolga sozlashni eslang.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for weighing a sack with a steelyard in order.', items: ['Hang the empty steelyard and check it balances at zero', 'Hang the sack on the hook', 'Slide the weight out until the bar is level', 'Read the mass from the scale at the slider'], e: 'Zero first, then load, balance and read — the moments of the sack and the slider are equal at the reading.', h: 'Zero before you load.' },
    uz: { p: 'Bezmen bilan qopni tortish bosqichlarini tartiblang.', items: ['Boʻsh bezmenni osib, nolda muvozanatlashishini tekshirish', 'Qopni ilgakka osish', 'Tayoq gorizontal boʻlguncha toshni tashqariga surish', 'Tosh turgan joydagi shkaladan massani oʻqish'], e: 'Avval nol, soʻng yuk, muvozanat va oʻqish — koʻrsatkichda qop va tosh momentlari teng.', h: 'Yuklashdan oldin nolga sozlang.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains a steelyard with its hook 5 cm from the pivot and a 2 kg slider balancing at 30 cm. Which line is wrong?', lines: ['Moment of the slider = 2 × 30 = 60 kg·cm', 'Moment of the load = m × 5', 'So m = 60 × 5 = 300 kg', 'The steelyard multiplies the slider’s mass by 30 / 5'], e: 'Dividing, not multiplying: m = 60 / 5 = 12 kg. The ratio 30 / 5 = 6 times the 2 kg slider also gives 12 kg.', h: 'Check line 3 against line 4.' },
    uz: { p: 'Oʻquvchi ilgagi tayanch nuqtadan 5 sm da boʻlgan va 2 kg li toshi 30 sm da muvozanatlashgan bezmenni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Tosh momenti = 2 × 30 = 60 kg·sm', 'Yuk momenti = m × 5', 'Demak m = 60 × 5 = 300 kg', 'Bezmen tosh massasini 30 / 5 ga koʻpaytiradi'], e: 'Koʻpaytirish emas, boʻlish kerak: m = 60 / 5 = 12 kg. 30 / 5 = 6 nisbatni 2 kg li toshga koʻpaytirish ham 12 kg beradi.', h: '3-qatorni 4-qator bilan solishtiring.' },
  },
  {
    t: 'fill', a: 15, u: 'kg', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A steelyard with its hook 4 cm from the pivot and a 1 kg slider balancing at 60 cm is weighing a load of ___ kg.', e: 'm × 4 = 1 × 60, so m = 15 kg.', h: 'Moments about the pivot.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ilgagi tayanch nuqtadan 4 sm da va 1 kg li toshi 60 sm da muvozanatlashgan bezmen ___ kg yukni tortmoqda.', e: 'm × 4 = 1 × 60, demak m = 15 kg.', h: 'Tayanch nuqtaga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why could a steelyard with a 1 kg slider be used to weigh sacks of grain far heavier than 1 kg?', o: ['The slider acts much further from the pivot than the hook, so its moment can match a large load’s', 'The slider gets heavier as it slides', 'The grain floats', 'The pivot pushes the grain up'], e: 'The ratio of the distances multiplies the slider’s effect. That is why steelyards were used in markets for centuries.', h: 'Distance multiplies the effect of a weight.' },
    uz: { p: 'Nima uchun 1 kg li toshli bezmen bilan 1 kg dan ancha ogʻir don qoplarini tortish mumkin edi?', o: ['Tosh tayanch nuqtadan ilgakka qaraganda ancha uzoqda taʼsir etadi, shuning uchun uning momenti katta yuk momentiga tenglasha oladi', 'Tosh surilgan sari ogʻirlashadi', 'Don suzadi', 'Tayanch nuqta donni yuqoriga itaradi'], e: 'Masofalar nisbati toshning taʼsirini koʻpaytiradi. Shuning uchun bezmenlar asrlar davomida bozorlarda ishlatilgan.', h: 'Masofa ogʻirlik taʼsirini koʻpaytiradi.' },
  },
  {
    t: 'num', a: 35, u: 'cm', d: 3,
    en: { p: 'A steelyard is zeroed. Its hook is 3.5 cm from the pivot and its slider has a mass of 0.80 kg. Where will the slider balance an 8.0 kg load?', s: ['8.0 × 3.5 = 0.80 × d', 'd = 28 / 0.80', 'd = 35 cm'], e: 'The slider must be 10 times further out than the hook, because the load is 10 times its mass.', h: 'Moments about the pivot.' },
    uz: { p: 'Bezmen nolga sozlangan. Uning ilgagi tayanch nuqtadan 3.5 sm da, toshi 0.80 kg. Tosh 8.0 kg yukni qayerda muvozanatlaydi?', s: ['8.0 × 3.5 = 0.80 × d', 'd = 28 / 0.80', 'd = 35 sm'], e: 'Tosh ilgakdan 10 baravar uzoqda boʻlishi kerak, chunki yuk uning massasidan 10 baravar koʻp.', h: 'Tayanch nuqtaga nisbatan momentlar.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A heavier slider on the same steelyard would let it weigh heavier loads without making the bar longer.', e: 'True. Doubling the slider’s mass doubles its moment at every position, so the same bar can balance loads twice as heavy (but each mark then means twice as much).', h: 'Moment = weight × distance.' },
    uz: { p: 'Oʻsha bezmenda ogʻirroq tosh tayoqni uzaytirmasdan ogʻirroq yuklarni tortishga imkon beradi.', e: 'Toʻgʻri. Tosh massasini ikki baravar oshirish har bir holatda uning momentini ikki baravar oshiradi, shuning uchun oʻsha tayoq ikki baravar ogʻir yuklarni muvozanatlay oladi (lekin har bir belgi endi ikki baravar koʻpni bildiradi).', h: 'Moment = ogʻirlik × masofa.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which measuring device relies on balancing moments?', o: ['A doctor’s sliding-weight beam scale', 'A digital thermometer', 'A stopwatch', 'A measuring tape'], e: 'Beam scales in clinics have weights you slide along a bar until it balances — moments compare your weight with known masses.', h: 'Which one has a bar that must be balanced?' },
    uz: { p: 'Qaysi oʻlchash asbobi momentlarni muvozanatlashga asoslangan?', o: ['Shifokorning suriluvchi toshli richagli tarozisi', 'Raqamli termometr', 'Sekundomer', 'Oʻlchov lentasi'], e: 'Klinikalardagi richagli tarozilarda toshlar tayoq muvozanatlashguncha suriladi — momentlar ogʻirligingizni maʼlum massalar bilan solishtiradi.', h: 'Qaysi birida muvozanatlash kerak boʻlgan tayoq bor?' },
  },
  {
    t: 'num', a: 75, u: 'kg', d: 3,
    en: { p: 'A clinic beam scale has the patient’s platform linked to the bar at an effective distance of 2.0 cm from the pivot. A 3.0 kg sliding weight balances at 50 cm. What is the patient’s mass?', s: ['m × 2.0 = 3.0 × 50', 'm = 150 / 2.0', 'm = 75 kg'], e: 'The 25 : 1 ratio of distances lets a small sliding weight balance an adult.', h: 'Moments about the pivot.' },
    uz: { p: 'Klinika richagli tarozisida bemor platformasi tayoqqa tayanch nuqtadan samarali 2.0 sm masofada ulangan. 3.0 kg li suriluvchi tosh 50 sm da muvozanatlashadi. Bemorning massasi qancha?', s: ['m × 2.0 = 3.0 × 50', 'm = 150 / 2.0', 'm = 75 kg'], e: 'Masofalarning 25 : 1 nisbati kichik suriluvchi toshga katta yoshli odamni muvozanatlashga imkon beradi.', h: 'Tayanch nuqtaga nisbatan momentlar.' },
  },
  {
    t: 'num', a: 120, u: 'g', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you make a balance from a metre rule pivoted at its 50 cm mark. An unknown mass hung at the 20 cm mark balances a 100 g mass at the 86 cm mark. What is the unknown mass?', s: ['Distances: 50 − 20 = 30 cm and 86 − 50 = 36 cm', 'm × 30 = 100 × 36', 'm = 120 g'], e: 'A metre rule and one known mass make a working balance. Check by moving both and repeating.', h: 'Measure each distance from the pivot, not from the end of the rule.' },
    uz: { p: 'Amaliy: 50 sm belgisida tayanchga oʻrnatilgan metrli chizgʻichdan tarozi yasaysiz. 20 sm belgisiga osilgan nomaʼlum massa 86 sm belgisidagi 100 g ni muvozanatlaydi. Nomaʼlum massa qancha?', s: ['Masofalar: 50 − 20 = 30 sm va 86 − 50 = 36 sm', 'm × 30 = 100 × 36', 'm = 120 g'], e: 'Metrli chizgʻich va bitta maʼlum massa ishlaydigan tarozi hosil qiladi. Ikkalasini surib, takrorlab tekshiring.', h: 'Har bir masofani chizgʻich uchidan emas, tayanch nuqtadan oʻlchang.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your metre-rule balance does not hang level with nothing on it, because the rule is slightly heavier at one end. What is the best fix?', o: ['Move the pivot until the empty rule balances, then measure all distances from the new pivot', 'Ignore it — it makes no difference', 'Add a random mass to one end', 'Use a longer string'], e: 'Balancing the empty rule first puts its centre of mass at the pivot, so its weight has no moment and does not spoil the results.', h: 'Zero the balance before using it.' },
    uz: { p: 'Amaliy: metrli chizgʻichli tarozingiz boʻsh holatda gorizontal osilmaydi, chunki chizgʻich bir uchida biroz ogʻirroq. Eng yaxshi tuzatish qaysi?', o: ['Boʻsh chizgʻich muvozanatlashguncha tayanch nuqtani surish, soʻng barcha masofalarni yangi tayanch nuqtadan oʻlchash', 'Eʼtibor bermaslik — farqi yoʻq', 'Bir uchiga tasodifiy massa qoʻshish', 'Uzunroq ipdan foydalanish'], e: 'Avval boʻsh chizgʻichni muvozanatlash uning massa markazini tayanch nuqtaga keltiradi, shuning uchun uning ogʻirligi momentga ega boʻlmaydi va natijalarni buzmaydi.', h: 'Ishlatishdan oldin tarozini nolga sozlang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Kitchen scales with a sliding weight on a beam are said to measure mass, not weight. Why?', o: ['They compare the object with known masses in the same gravity', 'They squash a spring', 'They measure the volume', 'They use electricity'], e: 'Any change in g affects the object and the sliding weight equally, so the balance point depends only on their masses.', h: 'Compare with a balance on the Moon.' },
    uz: { p: 'Tayoqda suriluvchi toshi boʻlgan oshxona tarozilari ogʻirlikni emas, massani oʻlchaydi deyiladi. Nima uchun?', o: ['Ular jismni bir xil gravitatsiyadagi maʼlum massalar bilan solishtiradi', 'Ular prujinani siqadi', 'Ular hajmni oʻlchaydi', 'Ular elektrdan foydalanadi'], e: 'g ning har qanday oʻzgarishi jismga ham, suriluvchi toshga ham teng taʼsir qiladi, shuning uchun muvozanat nuqtasi faqat ularning massalariga bogʻliq.', h: 'Oydagi tarozi bilan solishtiring.' },
  },
  {
    t: 'num', a: 0.6, u: 'kg', d: 2,
    en: { p: 'On a balance with arms of 12 cm (left) and 18 cm (right), what mass in the left pan balances 0.40 kg in the right pan?', s: ['m × 12 = 0.40 × 18', 'm = 7.2 / 12', 'm = 0.6 kg'], e: 'The left arm is shorter, so it needs the larger mass.', h: 'Moments about the pivot.' },
    uz: { p: 'Yelkalari 12 sm (chap) va 18 sm (oʻng) boʻlgan tarozida chap palladagi qanday massa oʻng palladagi 0.40 kg ni muvozanatlaydi?', s: ['m × 12 = 0.40 × 18', 'm = 7.2 / 12', 'm = 0.6 kg'], e: 'Chap yelka qisqaroq, shuning uchun unga kattaroq massa kerak.', h: 'Tayanch nuqtaga nisbatan momentlar.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A balance can only show that two masses are equal; it cannot measure an unknown mass.', e: 'False. With known masses (or a sliding weight and a scale), a balance measures unknown masses — it is one of the most accurate ways to do so.', h: 'Think of a steelyard.' },
    uz: { p: 'Tarozi faqat ikki massa tengligini koʻrsata oladi; u nomaʼlum massani oʻlchay olmaydi.', e: 'Notoʻgʻri. Maʼlum massalar (yoki suriluvchi tosh va shkala) bilan tarozi nomaʼlum massalarni oʻlchaydi — bu buning eng aniq usullaridan biri.', h: 'Bezmenni eslang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A steelyard reads 6 kg for a sack, but the slider has been swapped for one that is too heavy. What happens to the reading?', o: ['It reads too low: the heavier slider balances the load at a shorter distance', 'It reads too high', 'It reads correctly', 'It cannot balance at all'], e: 'A heavier slider needs less distance for the same moment, so it balances nearer the pivot, where the scale shows a smaller mass.', h: 'Same moment, more weight, less distance.' },
    uz: { p: 'Bezmen qopni 6 kg koʻrsatadi, lekin tosh juda ogʻir tosh bilan almashtirilgan. Koʻrsatkichga nima boʻladi?', o: ['U juda kam koʻrsatadi: ogʻirroq tosh yukni qisqaroq masofada muvozanatlaydi', 'U juda koʻp koʻrsatadi', 'U toʻgʻri koʻrsatadi', 'U umuman muvozanatlasha olmaydi'], e: 'Ogʻirroq toshga bir xil moment uchun kamroq masofa kerak, shuning uchun u tayanch nuqtaga yaqinroqda muvozanatlashadi, u yerda shkala kichikroq massani koʻrsatadi.', h: 'Bir xil moment, koʻproq ogʻirlik, kamroq masofa.' },
  },
]);

export const sBalanceScales: Lesson = {
  id: 's-balance-scales',
  title: 'Balances and Steelyards',
  tagline: 'Weighing heavy loads with a small weight and a long arm',
  level: 2,
  hook: 'For centuries, market traders weighed sacks of grain with a single small iron weight slid along a bar. How can 1 kg balance 50 kg?',
  teaser: 'Next time: three ways to arrange a lever, and what each is good for.',
  concepts: [
    { heading: 'Equal-arm balances', body: 'An **equal-arm balance** has two pans the same distance from its pivot, so it balances only when the **masses are equal**. Because gravity acts on both sides alike, it measures **mass**, not weight — it would agree on the Moon.' },
    { heading: 'Steelyards', body: 'A **steelyard** has a short fixed arm carrying the load and a long arm with a **sliding weight**. At balance **m × d_hook = M × d_slider**, so a light slider far out balances a heavy load close in. g cancels, so masses and centimetres can be used directly.' },
    { heading: 'An even scale', body: 'The slider’s distance is **proportional** to the load’s mass, so the markings are **evenly spaced**. Before use the steelyard is **zeroed**, so the bar’s own weight has no moment.' },
    { heading: 'Unequal arms', body: 'If the arms are unequal, the masses that balance are unequal in the **inverse ratio** of the arms. Swapping pans then gives two different results; the true mass is **√(m₁ × m₂)**.' },
  ],
  formulas: [
    {
      name: 'Steelyard balance',
      expr: 'm × d_hook = M × d_slider',
      vars: [
        { sym: 'm', meaning: 'mass of the load', unit: 'kg' },
        { sym: 'd_hook', meaning: 'distance of the load hook from the pivot', unit: 'cm' },
        { sym: 'M', meaning: 'mass of the sliding weight', unit: 'kg' },
        { sym: 'd_slider', meaning: 'distance of the sliding weight from the pivot', unit: 'cm' },
      ],
      note: 'g cancels from both sides, so any consistent units of mass and distance work. Assumes the steelyard has been zeroed.',
    },
  ],
  visual: { kind: 'lever', caption: 'Slide the weights along the beam: a small weight far from the pivot balances a large weight close to it — the principle of the steelyard.' },
  worked: {
    title: 'Weighing grain with a steelyard',
    steps: ['The hook is 5.0 cm from the pivot; the slider is 1.0 kg', 'A sack balances with the slider at 60 cm', 'm × 5.0 = 1.0 × 60', 'm = 12 kg — and every 1 kg of load moves the slider 5 cm'],
  },
  objectives: ['Explain why an equal-arm balance measures mass, not weight', 'Use the principle of moments to find masses on steelyards and unequal-arm balances', 'Explain why steelyard scales are evenly spaced and must be zeroed'],
  realWorld: 'Beam scales in clinics and laboratories still use sliding weights, because a balance compares masses directly and needs no batteries or recalibration for local gravity.',
  questions: scaleQs.questions,
  review: ['An equal-arm balance compares masses; it works the same anywhere.', 'Steelyard: m × d_hook = M × d_slider.', 'The slider distance is proportional to the load, so the scale is even.', 'Zero the steelyard first so the bar’s weight has no moment.'],
};

export const sBalanceScalesUz: LessonPack = {
  c: [
    ['Teng yelkali tarozilar', '**Teng yelkali tarozi**ning ikki pallasi tayanch nuqtadan bir xil masofada, shuning uchun u faqat **massalar teng** boʻlganda muvozanatlashadi. Gravitatsiya ikkala tomonga bir xil taʼsir etgani uchun u ogʻirlikni emas, **massani** oʻlchaydi — Oyda ham bir xil natija berardi.'],
    ['Bezmenlar', '**Bezmen**da yukni koʻtaruvchi qisqa qoʻzgʻalmas yelka va **suriluvchi toshli** uzun yelka bor. Muvozanatda **m × d_ilgak = M × d_tosh**, shuning uchun uzoqdagi yengil tosh yaqindagi ogʻir yukni muvozanatlaydi. g qisqaradi, shuning uchun massalar va santimetrlardan bevosita foydalanish mumkin.'],
    ['Teng oraliqli shkala', 'Tosh masofasi yuk massasiga **proporsional**, shuning uchun belgilar **teng oraliqda**. Ishlatishdan oldin bezmen **nolga sozlanadi**, shunda tayoqning oʻz ogʻirligi momentga ega boʻlmaydi.'],
    ['Teng boʻlmagan yelkalar', 'Agar yelkalar teng boʻlmasa, muvozanatlashadigan massalar yelkalarning **teskari nisbatida** teng emas. Pallalarni almashtirish unda ikki xil natija beradi; haqiqiy massa **√(m₁ × m₂)**.'],
  ],
  f: [{ n: 'Bezmen muvozanati', v: ['yuk massasi', 'yuk ilgagining tayanch nuqtadan masofasi', 'suriluvchi tosh massasi', 'suriluvchi toshning tayanch nuqtadan masofasi'], note: 'g ikkala tomondan qisqaradi, shuning uchun massa va masofaning har qanday mos birliklari ishlaydi. Bezmen nolga sozlangan deb hisoblanadi.' }],
  cap: 'Yuklarni toʻsin boʻylab suring: tayanch nuqtadan uzoqdagi kichik yuk yaqindagi katta yukni muvozanatlaydi — bezmenning ishlash tamoyili.',
  w: { t: 'Bezmen bilan don tortish', s: ['Ilgak tayanch nuqtadan 5.0 sm da; tosh 1.0 kg', 'Qop tosh 60 sm da boʻlganda muvozanatlashadi', 'm × 5.0 = 1.0 × 60', 'm = 12 kg — va yukning har 1 kg i toshni 5 sm ga suradi'] },
  obj: ['Nima uchun teng yelkali tarozi ogʻirlikni emas, massani oʻlchashini tushuntirish', 'Bezmenlar va teng boʻlmagan yelkali tarozilarda massalarni topish uchun momentlar qoidasidan foydalanish', 'Nima uchun bezmen shkalasi teng oraliqli ekanini va nolga sozlanishi kerakligini tushuntirish'],
  rw: 'Klinikalar va laboratoriyalardagi richagli tarozilar hali ham suriluvchi toshlardan foydalanadi, chunki tarozi massalarni bevosita solishtiradi va batareyalar yoki mahalliy gravitatsiyaga qayta sozlashni talab qilmaydi.',
  r: ['Teng yelkali tarozi massalarni solishtiradi; u hamma joyda bir xil ishlaydi.', 'Bezmen: m × d_ilgak = M × d_tosh.', 'Tosh masofasi yukka proporsional, shuning uchun shkala teng oraliqli.', 'Tayoq ogʻirligi momentga ega boʻlmasligi uchun avval bezmenni nolga sozlang.'],
  hk: 'Asrlar davomida bozor savdogarlari don qoplarini tayoq boʻylab surilgan bitta kichik temir tosh bilan tortishgan. Qanday qilib 1 kg 50 kg ni muvozanatlay oladi?',
  tz: 'Keyingi safar: richagni joylashtirishning uch usuli va har biri nimaga yaraydi.',
  q: scaleQs.uz,
};

// ─────────────────────────────── Three Classes of Lever ───────────────────────────────

const classQs = bank('s-lever-classes', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What decides the class of a lever?', o: ['The order of the pivot, the effort and the load along the lever', 'The length of the lever', 'The material it is made from', 'How heavy the load is'], e: 'Class 1: pivot in the middle. Class 2: load in the middle. Class 3: effort in the middle.', h: 'Which of the three is in the middle?' },
    uz: { p: 'Richag turini nima belgilaydi?', o: ['Richag boʻylab tayanch nuqta, qoʻyilgan kuch va yukning tartibi', 'Richag uzunligi', 'U yasalgan material', 'Yukning ogʻirligi'], e: '1-tur: tayanch nuqta oʻrtada. 2-tur: yuk oʻrtada. 3-tur: qoʻyilgan kuch oʻrtada.', h: 'Uchtadan qaysi biri oʻrtada?' },
  },
  {
    t: 'match', d: 1,
    en: { p: 'Match each class of lever with what is in the middle.', pairs: [['Class 1', 'the pivot'], ['Class 2', 'the load'], ['Class 3', 'the effort']], e: 'A handy memory aid is “1-2-3, F-L-E”: Fulcrum (pivot), Load, Effort in the middle.', h: 'Remember F-L-E.' },
    uz: { p: 'Har bir richag turini oʻrtada nima turishi bilan moslang.', pairs: [['1-tur', 'tayanch nuqta'], ['2-tur', 'yuk'], ['3-tur', 'qoʻyilgan kuch']], e: 'Eslab qolish uchun “1-2-3, T-Y-K”: oʻrtada Tayanch nuqta, Yuk, qoʻyilgan Kuch.', h: 'T-Y-K ni eslang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A seesaw has the pivot between the two children. Which class of lever is it?', o: ['Class 1', 'Class 2', 'Class 3', 'It is not a lever'], e: 'Pivot in the middle, effort on one side and load on the other: a class 1 lever, like a crowbar or a pair of scissors.', h: 'Where is the pivot?' },
    uz: { p: 'Argʻimchoqning tayanch nuqtasi ikki bola orasida. U qaysi turdagi richag?', o: ['1-tur', '2-tur', '3-tur', 'U richag emas'], e: 'Tayanch nuqta oʻrtada, bir tomonda qoʻyilgan kuch, ikkinchi tomonda yuk: lom yoki qaychi kabi 1-tur richag.', h: 'Tayanch nuqta qayerda?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A wheelbarrow has its wheel at the front, the load in the tray and your hands on the handles. Which class of lever is it?', o: ['Class 2: the load is between the pivot (wheel) and the effort', 'Class 1', 'Class 3', 'A wheel and axle only'], e: 'The wheel is the pivot, the load sits between it and your hands, and you lift at the far end: class 2.', h: 'What is in the middle?' },
    uz: { p: 'Zambil gʻaltakning gʻildiragi oldinda, yuk tagligida, qoʻllaringiz dastalarda. U qaysi turdagi richag?', o: ['2-tur: yuk tayanch nuqta (gʻildirak) va qoʻyilgan kuch orasida', '1-tur', '3-tur', 'Faqat gʻildirak va oʻq'], e: 'Gʻildirak — tayanch nuqta, yuk u bilan qoʻllaringiz orasida turadi, siz esa uzoq uchidan koʻtarasiz: 2-tur.', h: 'Oʻrtada nima bor?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A pair of tweezers is squeezed in the middle, hinged at one end and grips at the tips. Which class of lever is it?', o: ['Class 3: the effort is between the pivot and the load', 'Class 1', 'Class 2', 'It is not a lever'], e: 'Your fingers (effort) press between the hinge (pivot) and the tips (load): class 3.', h: 'Where do your fingers press?' },
    uz: { p: 'Pinset oʻrtasidan siqiladi, bir uchidan bogʻlangan va uchlari bilan ushlaydi. U qaysi turdagi richag?', o: ['3-tur: qoʻyilgan kuch tayanch nuqta va yuk orasida', '1-tur', '2-tur', 'U richag emas'], e: 'Barmoqlaringiz (qoʻyilgan kuch) bogʻlangan joy (tayanch nuqta) va uchlar (yuk) orasida bosadi: 3-tur.', h: 'Barmoqlaringiz qayerni bosadi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A class 2 lever always gives a force advantage: the effort is smaller than the load.', e: 'True. The effort is always further from the pivot than the load (the load is in the middle), so the effort’s moment arm is longer.', h: 'Compare the two distances from the pivot.' },
    uz: { p: '2-tur richag doim kuchdan yutuq beradi: qoʻyilgan kuch yukdan kichik.', e: 'Toʻgʻri. Qoʻyilgan kuch doim tayanch nuqtadan yukka qaraganda uzoqroqda (yuk oʻrtada), shuning uchun qoʻyilgan kuch yelkasi uzunroq.', h: 'Tayanch nuqtadan ikki masofani solishtiring.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A class 3 lever gives a force advantage, so it is used when you need to lift heavy loads.', e: 'False. In a class 3 lever the effort is closer to the pivot than the load, so the effort must be LARGER than the load. Its advantage is that the load end moves further and faster.', h: 'Which is closer to the pivot: effort or load?' },
    uz: { p: '3-tur richag kuchdan yutuq beradi, shuning uchun u ogʻir yuklarni koʻtarish kerak boʻlganda ishlatiladi.', e: 'Notoʻgʻri. 3-tur richagda qoʻyilgan kuch tayanch nuqtaga yukdan yaqinroq, shuning uchun qoʻyilgan kuch yukdan KATTA boʻlishi kerak. Uning afzalligi — yuk uchi uzoqroq va tezroq harakatlanadi.', h: 'Tayanch nuqtaga qaysi biri yaqinroq: qoʻyilgan kuchmi yoki yuk?' },
  },
  {
    t: 'num', a: 200, u: 'N', d: 2,
    en: { p: 'A wheelbarrow carries a 600 N load 0.40 m from the wheel axle. The handles are 1.2 m from the axle. What upward effort holds it?', s: ['E × 1.2 = 600 × 0.40', 'E = 240 / 1.2', 'E = 200 N'], e: 'A class 2 lever: the handles are 3 times further from the pivot than the load, so a third of the force is needed.', h: 'Moments about the wheel axle.' },
    uz: { p: 'Zambil gʻaltak gʻildirak oʻqidan 0.40 m uzoqlikda 600 N yuk koʻtarmoqda. Dastalar oʻqdan 1.2 m uzoqlikda. Uni qanday yuqoriga kuch ushlab turadi?', s: ['E × 1.2 = 600 × 0.40', 'E = 240 / 1.2', 'E = 200 N'], e: '2-tur richag: dastalar tayanch nuqtadan yukka qaraganda 3 baravar uzoqda, shuning uchun kuchning uchdan biri kerak.', h: 'Gʻildirak oʻqiga nisbatan momentlar.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2,
    en: { p: 'A fishing rod is held with one hand at the butt (pivot) and the other hand pulling up 0.30 m along it. A fish pulls down with 10 N at the tip, 1.5 m from the butt. What effort is needed?', s: ['E × 0.30 = 10 × 1.5', 'E = 15 / 0.30', 'E = 50 N'], e: 'A class 3 lever needs a much bigger effort than the load — but the tip moves 5 times as far and fast as your hand.', h: 'Moments about the butt.' },
    uz: { p: 'Qarmoq bir qoʻl bilan dumbasidan (tayanch nuqta) ushlanadi, ikkinchi qoʻl esa u boʻylab 0.30 m da yuqoriga tortadi. Baliq qarmoq uchida, dumbadan 1.5 m da pastga 10 N bilan tortmoqda. Qancha kuch kerak?', s: ['E × 0.30 = 10 × 1.5', 'E = 15 / 0.30', 'E = 50 N'], e: '3-tur richag yukdan ancha katta kuch talab qiladi — lekin uchi qoʻlingizdan 5 baravar uzoq va tez harakatlanadi.', h: 'Dumbaga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why would anyone use a class 3 lever, which needs more force than the load?', o: ['It turns a small movement of the effort into a large, fast movement of the load', 'It saves energy', 'It makes loads lighter', 'It needs no pivot'], e: 'Brooms, fishing rods, tongs and your forearm all trade force for range and speed of movement at the load end.', h: 'What do you gain at the load end?' },
    uz: { p: 'Nima uchun yukdan koʻproq kuch talab qiladigan 3-tur richagdan foydalanadilar?', o: ['U qoʻyilgan kuchning kichik harakatini yukning katta, tez harakatiga aylantiradi', 'U energiyani tejaydi', 'U yuklarni yengillashtiradi', 'Unga tayanch nuqta kerak emas'], e: 'Supurgilar, qarmoqlar, qisqichlar va bilagingiz kuchni yuk uchidagi harakat oraligʻi va tezligiga almashtiradi.', h: 'Yuk uchida nima yutasiz?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each tool with its lever class.', pairs: [['Crowbar prising up a stone', 'Class 1'], ['Bottle opener', 'Class 2'], ['Broom being swept', 'Class 3'], ['Nutcracker', 'Class 2 (again)']], e: 'Crowbar: pivot between. Bottle opener and nutcracker: load between. Broom: hands in the middle of the handle push it.', h: 'Find the middle item for each.' },
    uz: { p: 'Har bir asbobni richag turi bilan moslang.', pairs: [['Toshni koʻtarayotgan lom', '1-tur'], ['Shisha ochgich', '2-tur'], ['Supurilayotgan supurgi', '3-tur'], ['Yongʻoq chaqqich', '2-tur (yana)']], e: 'Lom: tayanch nuqta oʻrtada. Shisha ochgich va yongʻoq chaqqich: yuk oʻrtada. Supurgi: dastaning oʻrtasidagi qoʻllar uni itaradi.', h: 'Har biri uchun oʻrtadagi narsani toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A class 1 lever can either give a force advantage or a distance advantage. What decides which?', o: ['Whether the pivot is closer to the load or closer to the effort', 'The colour of the lever', 'The weight of the lever', 'Nothing: class 1 levers always give a force advantage'], e: 'Pivot closer to the load (crowbar): force advantage. Pivot closer to the effort (a long-handled scoop): distance advantage. Pivot in the middle: neither.', h: 'Compare the two arms.' },
    uz: { p: '1-tur richag kuchdan yoki masofadan yutuq bera oladi. Qaysi birini nima belgilaydi?', o: ['Tayanch nuqta yukka yaqinmi yoki qoʻyilgan kuchga yaqinmi', 'Richag rangi', 'Richag ogʻirligi', 'Hech narsa: 1-tur richaglar doim kuchdan yutuq beradi'], e: 'Tayanch nuqta yukka yaqin (lom): kuchdan yutuq. Tayanch nuqta qoʻyilgan kuchga yaqin: masofadan yutuq. Tayanch nuqta oʻrtada: hech biri.', h: 'Ikki yelkani solishtiring.' },
  },
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'A nutcracker is hinged at one end. The nut sits 3.0 cm from the hinge and you squeeze 12 cm from the hinge. What is its mechanical advantage?', s: ['MA = effort arm / load arm', 'MA = 12 / 3.0', 'MA = 4'], e: 'A class 2 lever: your squeeze is multiplied 4 times at the nut.', h: 'Effort arm over load arm.' },
    uz: { p: 'Yongʻoq chaqqich bir uchidan bogʻlangan. Yongʻoq bogʻlangan joydan 3.0 sm da turadi, siz bogʻlangan joydan 12 sm da siqasiz. Uning kuchdan yutugʻi qancha?', s: ['Yutuq = kuch yelkasi / yuk yelkasi', 'Yutuq = 12 / 3.0', 'Yutuq = 4'], e: '2-tur richag: siqishingiz yongʻoqda 4 baravar koʻpayadi.', h: 'Kuch yelkasi / yuk yelkasi.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student classifies a pair of scissors cutting card. Which line is wrong?', lines: ['The pivot is the screw joining the blades', 'The effort is at the handles; the load is the card between the blades', 'The load is between the pivot and the effort, so it is class 2', 'Cutting near the screw needs less force than cutting at the tips'], e: 'The screw (pivot) is BETWEEN the handles and the card, so scissors are class 1. Line 4 is right: card near the pivot has a short load arm.', h: 'Which item is in the middle?' },
    uz: { p: 'Oʻquvchi karton kesayotgan qaychini turlarga ajratadi. Qaysi qator notoʻgʻri?', lines: ['Tayanch nuqta — tigʻlarni birlashtiruvchi vint', 'Qoʻyilgan kuch dastalarda; yuk — tigʻlar orasidagi karton', 'Yuk tayanch nuqta va qoʻyilgan kuch orasida, demak u 2-tur', 'Vint yaqinida kesish uchlarda kesishdan kamroq kuch talab qiladi'], e: 'Vint (tayanch nuqta) dastalar va karton ORASIDA, demak qaychi 1-tur. 4-qator toʻgʻri: tayanch nuqtaga yaqin kartonning yuk yelkasi qisqa.', h: 'Qaysi narsa oʻrtada?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for classifying a lever in order.', items: ['Find the pivot', 'Find where the effort is applied', 'Find where the load acts', 'See which of the three is in the middle', 'Name the class: pivot 1, load 2, effort 3'], e: 'Locating all three points first makes the class obvious.', h: 'Locate, compare, name.' },
    uz: { p: 'Richagni turga ajratish bosqichlarini tartiblang.', items: ['Tayanch nuqtani topish', 'Qoʻyilgan kuch qayerga qoʻyilishini topish', 'Yuk qayerda taʼsir etishini topish', 'Uchtadan qaysi biri oʻrtada ekanini koʻrish', 'Turni aytish: tayanch nuqta 1, yuk 2, qoʻyilgan kuch 3'], e: 'Avval uchala nuqtani topish turni aniq qiladi.', h: 'Toping, solishtiring, nomlang.' },
  },
  {
    t: 'fill', a: 3, d: 1,
    en: { p: 'Complete the sentence.', sen: 'A pair of kitchen tongs, squeezed in the middle and hinged at one end, is a class ___ lever.', e: 'The effort is between the hinge and the food: class 3. Tongs give a wide, quick grip rather than a strong one.', h: 'Effort in the middle.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Oʻrtasidan siqiladigan va bir uchidan bogʻlangan oshxona qisqichi ___-tur richag.', e: 'Qoʻyilgan kuch bogʻlangan joy va ovqat orasida: 3-tur. Qisqich kuchli emas, keng va tez ushlashni taʼminlaydi.', h: 'Qoʻyilgan kuch oʻrtada.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A crowbar is 1.5 m long. Used as a class 1 lever, its pivot is 0.10 m from the stone. Used instead as a class 2 lever (tip under the stone, the far end of the tip on the ground as the pivot, stone 0.10 m from that end), roughly how do the mechanical advantages compare?', o: ['Class 2 gives a slightly bigger advantage: 1.5 / 0.10 = 15 against 1.4 / 0.10 = 14', 'Class 1 gives double the advantage', 'They are exactly the same', 'Class 2 gives no advantage'], e: 'As class 1 the effort arm is 1.5 − 0.10 = 1.4 m, so MA = 14. As class 2 the effort arm is the whole 1.5 m, so MA = 15.', h: 'Measure each arm from the pivot.' },
    uz: { p: 'Lom uzunligi 1.5 m. 1-tur richag sifatida tayanch nuqtasi toshdan 0.10 m da. Agar uni 2-tur richag sifatida ishlatsak (uchi tosh tagida, uchining oxiri yerda tayanch nuqta, tosh oʻsha uchdan 0.10 m da), kuchdan yutuqlar taxminan qanday farq qiladi?', o: ['2-tur biroz kattaroq yutuq beradi: 1.5 / 0.10 = 15, 1.4 / 0.10 = 14 ga qarshi', '1-tur ikki baravar yutuq beradi', 'Ular aynan bir xil', '2-tur hech qanday yutuq bermaydi'], e: '1-tur sifatida kuch yelkasi 1.5 − 0.10 = 1.4 m, demak yutuq 14. 2-tur sifatida kuch yelkasi butun 1.5 m, demak yutuq 15.', h: 'Har bir yelkani tayanch nuqtadan oʻlchang.' },
  },
  {
    t: 'num', a: 0.25, u: '', d: 3,
    en: { p: 'A pair of ice tongs is hinged at one end. You squeeze 5.0 cm from the hinge and the ice is gripped 20 cm from it. What is the mechanical advantage?', s: ['MA = effort arm / load arm', 'MA = 5.0 / 20', 'MA = 0.25'], e: 'Less than 1: you squeeze 4 times harder than the grip on the ice, but the jaws open wide with a small hand movement.', h: 'Effort arm over load arm.' },
    uz: { p: 'Muz qisqichi bir uchidan bogʻlangan. Siz bogʻlangan joydan 5.0 sm da siqasiz, muz esa undan 20 sm da ushlanadi. Kuchdan yutuq qancha?', s: ['Yutuq = kuch yelkasi / yuk yelkasi', 'Yutuq = 5.0 / 20', 'Yutuq = 0.25'], e: '1 dan kam: muzni ushlashdan 4 baravar kuchliroq siqasiz, lekin qoʻlning kichik harakati bilan jagʻlar keng ochiladi.', h: 'Kuch yelkasi / yuk yelkasi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Whatever the class, a lever in balance obeys effort × effort arm = load × load arm.', e: 'True. The classes only describe where the three points sit; the principle of moments about the pivot is the same for all of them.', h: 'One principle, three arrangements.' },
    uz: { p: 'Turidan qatʼi nazar, muvozanatdagi richag qoʻyilgan kuch × kuch yelkasi = yuk × yuk yelkasi ga boʻysunadi.', e: 'Toʻgʻri. Turlar faqat uchta nuqta qayerda joylashganini tavsiflaydi; tayanch nuqtaga nisbatan momentlar qoidasi hammasi uchun bir xil.', h: 'Bitta tamoyil, uch joylashuv.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is a class 2 lever?', o: ['A wheelbarrow', 'A pair of tweezers', 'A seesaw', 'A fishing rod'], e: 'In a wheelbarrow the load is between the wheel (pivot) and your hands (effort).', h: 'Load in the middle.' },
    uz: { p: 'Quyidagilardan qaysi biri 2-tur richag?', o: ['Zambil gʻaltak', 'Pinset', 'Argʻimchoq', 'Qarmoq'], e: 'Zambil gʻaltakda yuk gʻildirak (tayanch nuqta) va qoʻllaringiz (qoʻyilgan kuch) orasida.', h: 'Yuk oʻrtada.' },
  },
  {
    t: 'num', a: 30, u: 'N', d: 2,
    en: { p: 'A bottle opener is hooked under a cap; the cap’s edge is the pivot. The cap resists with 150 N, 1.0 cm from the pivot, and you lift the handle 5.0 cm from the pivot. What effort is needed?', s: ['E × 5.0 = 150 × 1.0', 'E = 150 / 5.0', 'E = 30 N'], e: 'A class 2 lever with a mechanical advantage of 5.', h: 'Moments about the cap’s edge.' },
    uz: { p: 'Shisha ochgich qopqoq tagiga ilingan; qopqoq cheti — tayanch nuqta. Qopqoq tayanch nuqtadan 1.0 sm da 150 N bilan qarshilik koʻrsatadi, siz esa dastani tayanch nuqtadan 5.0 sm da koʻtarasiz. Qancha kuch kerak?', s: ['E × 5.0 = 150 × 1.0', 'E = 150 / 5.0', 'E = 30 N'], e: 'Kuchdan yutugʻi 5 boʻlgan 2-tur richag.', h: 'Qopqoq chetiga nisbatan momentlar.' },
  },
  {
    t: 'num', a: 2.5, u: '', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you set up a metre rule as a class 2 lever, pivoted at the 0 cm end, with a 400 g load hung at the 40 cm mark. A newton-meter lifting at the 100 cm mark reads 1.6 N. What is the measured mechanical advantage? (g = 10 N/kg; ignore the rule’s weight)', s: ['Load = 0.400 × 10 = 4.0 N', 'MA = load / effort = 4.0 / 1.6', 'MA = 2.5'], e: 'The predicted value is 100 / 40 = 2.5, so the measurement matches. A rule that is not light would need its own weight included.', h: 'MA = load ÷ effort.' },
    uz: { p: 'Amaliy: metrli chizgʻichni 0 sm uchida tayanchga oʻrnatilgan 2-tur richag qilib oʻrnatasiz, 40 sm belgisiga 400 g yuk osilgan. 100 sm belgisida koʻtarayotgan dinamometr 1.6 N koʻrsatadi. Oʻlchangan kuchdan yutuq qancha? (g = 10 N/kg; chizgʻich ogʻirligini hisobga olmang)', s: ['Yuk = 0.400 × 10 = 4.0 N', 'Yutuq = yuk / qoʻyilgan kuch = 4.0 / 1.6', 'Yutuq = 2.5'], e: 'Kutilgan qiymat 100 / 40 = 2.5, demak oʻlchash mos keladi. Yengil boʻlmagan chizgʻichning oʻz ogʻirligini ham hisobga olish kerak boʻlardi.', h: 'Yutuq = yuk ÷ qoʻyilgan kuch.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in the class 2 set-up, the newton-meter reads 2.1 N instead of the 1.6 N you predicted, using a 1.0 N metre rule. What is the most likely reason?', o: ['The rule’s own weight, acting at its 50 cm mark, adds a moment you left out', 'The load is lighter than marked', 'Class 2 levers never follow the principle of moments', 'The newton-meter reads too low'], e: 'The rule’s 1.0 N weight at 50 cm adds 1.0 × 50 = 50 N·cm about the pivot, needing an extra 0.5 N at 100 cm: 1.6 + 0.5 = 2.1 N, exactly as measured.', h: 'What else has weight and a moment about the pivot?' },
    uz: { p: 'Amaliy: 2-tur tuzilishida 1.0 N li metrli chizgʻich bilan dinamometr siz kutgan 1.6 N oʻrniga 2.1 N koʻrsatadi. Eng ehtimolli sabab qaysi?', o: ['Chizgʻichning 50 sm belgisida taʼsir etuvchi oʻz ogʻirligi siz hisobga olmagan momentni qoʻshadi', 'Yuk belgilanganidan yengilroq', '2-tur richaglar momentlar qoidasiga hech qachon boʻysunmaydi', 'Dinamometr juda kam koʻrsatadi'], e: 'Chizgʻichning 50 sm dagi 1.0 N ogʻirligi tayanch nuqtaga nisbatan 1.0 × 50 = 50 N·sm qoʻshadi, bu 100 sm da qoʻshimcha 0.5 N talab qiladi: 1.6 + 0.5 = 2.1 N, aynan oʻlchanganidek.', h: 'Yana nimaning ogʻirligi va tayanch nuqtaga nisbatan momenti bor?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A rowing oar pivots at the rowlock on the boat; the rower pulls the handle and the blade pushes on the water. Treating the water as the load, which class is the oar?', o: ['Class 1: the rowlock is between the handle and the blade', 'Class 2', 'Class 3', 'It is a wheel and axle'], e: 'Rowlock (pivot) in the middle: class 1. (Physicists sometimes treat the blade as the pivot instead, which makes it class 2 — the class depends on what you choose as the pivot.)', h: 'Where is the rowlock?' },
    uz: { p: 'Eshkak qayiqdagi eshkak tayanchida aylanadi; eshkakchi dastani tortadi, parrak esa suvni itaradi. Suvni yuk deb hisoblasak, eshkak qaysi turdagi richag?', o: ['1-tur: eshkak tayanchi dasta va parrak orasida', '2-tur', '3-tur', 'U gʻildirak va oʻq'], e: 'Eshkak tayanchi (tayanch nuqta) oʻrtada: 1-tur. (Fiziklar baʼzan parrakni tayanch nuqta deb oladi, bu uni 2-tur qiladi — tur nimani tayanch nuqta deb tanlashingizga bogʻliq.)', h: 'Eshkak tayanchi qayerda?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Every lever makes the job easier by reducing the force you need.', e: 'False. Class 3 levers, and class 1 levers with the pivot near the effort, need MORE force than the load. They make the job easier in a different way: more movement or speed at the load.', h: 'Think of tweezers or a fishing rod.' },
    uz: { p: 'Har bir richag kerakli kuchni kamaytirib, ishni osonlashtiradi.', e: 'Notoʻgʻri. 3-tur richaglar va tayanch nuqtasi qoʻyilgan kuchga yaqin 1-tur richaglar yukdan KOʻPROQ kuch talab qiladi. Ular ishni boshqacha yengillashtiradi: yukda koʻproq harakat yoki tezlik.', h: 'Pinset yoki qarmoqni oʻylang.' },
  },
]);

export const sLeverClasses: Lesson = {
  id: 's-lever-classes',
  title: 'Three Classes of Lever',
  tagline: 'Pivot, load or effort in the middle',
  level: 1,
  hook: 'A wheelbarrow, a pair of tweezers and a seesaw are all levers. Yet one helps you lift, one helps you grip delicately and one just balances. What makes them different?',
  teaser: 'Next time: the levers inside your own body.',
  concepts: [
    { heading: 'Three points', body: 'Every lever has a **pivot** (fulcrum), an **effort** (the force you apply) and a **load** (the force it overcomes). The **class** depends on which of the three is **in the middle**: pivot — class 1, load — class 2, effort — class 3.' },
    { heading: 'Class 1 and class 2', body: '**Class 1** (seesaw, crowbar, scissors): pivot between effort and load; it can favour force or distance depending on where the pivot sits. **Class 2** (wheelbarrow, nutcracker, bottle opener): load in the middle, so the effort arm is always longer — **always a force advantage**.' },
    { heading: 'Class 3', body: '**Class 3** (tweezers, tongs, broom, fishing rod): effort in the middle, so the effort arm is shorter and the effort is **bigger than the load**. The gain is a **larger, faster movement** at the load end.' },
    { heading: 'One rule for all', body: 'In every class, at balance, **effort × effort arm = load × load arm**, with both arms measured from the pivot. The **mechanical advantage** is **effort arm ÷ load arm** for an ideal lever.' },
  ],
  formulas: [
    {
      name: 'Mechanical advantage of a lever',
      expr: 'MA = d_E / d_L',
      vars: [
        { sym: 'MA', meaning: 'mechanical advantage (load ÷ effort)', unit: '' },
        { sym: 'd_E', meaning: 'distance from the pivot to the effort', unit: 'm' },
        { sym: 'd_L', meaning: 'distance from the pivot to the load', unit: 'm' },
      ],
      note: 'For an ideal (weightless, frictionless) lever. MA > 1 in every class 2 lever; MA < 1 in every class 3 lever.',
    },
  ],
  visual: { kind: 'lever', caption: 'Slide the weights along the beam. Where the pivot sits between them decides whether the lever favours force or distance.' },
  worked: {
    title: 'A loaded wheelbarrow',
    steps: ['Load 600 N, 0.40 m from the wheel axle; handles 1.2 m from the axle', 'Class 2: the load is between pivot and effort', 'Moments: E × 1.2 = 600 × 0.40, so E = 200 N', 'MA = 1.2 / 0.40 = 3'],
  },
  objectives: ['Classify levers by which of pivot, load and effort is in the middle', 'Explain why class 2 levers give a force advantage and class 3 levers a distance advantage', 'Calculate efforts and mechanical advantages for levers of each class'],
  realWorld: 'Tool designers choose the lever class to suit the job: nutcrackers (class 2) for strength, tweezers and tongs (class 3) for delicate control.',
  questions: classQs.questions,
  review: ['Class 1: pivot in the middle. Class 2: load. Class 3: effort.', 'Class 2 levers always reduce the force needed.', 'Class 3 levers need more force but give more movement and speed.', 'Every lever obeys effort × effort arm = load × load arm.'],
};

export const sLeverClassesUz: LessonPack = {
  c: [
    ['Uchta nuqta', 'Har bir richagda **tayanch nuqta**, **qoʻyilgan kuch** (siz beradigan kuch) va **yuk** (u yengadigan kuch) bor. **Tur** uchtadan qaysi biri **oʻrtada** ekaniga bogʻliq: tayanch nuqta — 1-tur, yuk — 2-tur, qoʻyilgan kuch — 3-tur.'],
    ['1-tur va 2-tur', '**1-tur** (argʻimchoq, lom, qaychi): tayanch nuqta qoʻyilgan kuch va yuk orasida; u tayanch nuqta qayerdaligiga qarab kuchdan yoki masofadan yutuq beradi. **2-tur** (zambil gʻaltak, yongʻoq chaqqich, shisha ochgich): yuk oʻrtada, shuning uchun kuch yelkasi doim uzunroq — **doim kuchdan yutuq**.'],
    ['3-tur', '**3-tur** (pinset, qisqich, supurgi, qarmoq): qoʻyilgan kuch oʻrtada, shuning uchun kuch yelkasi qisqaroq va qoʻyilgan kuch **yukdan katta**. Yutuq — yuk uchida **kattaroq, tezroq harakat**.'],
    ['Hammasiga bitta qoida', 'Har bir turda muvozanatda **qoʻyilgan kuch × kuch yelkasi = yuk × yuk yelkasi**, ikkala yelka tayanch nuqtadan oʻlchanadi. Ideal richag uchun **kuchdan yutuq** **kuch yelkasi ÷ yuk yelkasi**.'],
  ],
  f: [{ n: 'Richagning kuchdan yutugʻi', v: ['kuchdan yutuq (yuk ÷ qoʻyilgan kuch)', 'tayanch nuqtadan qoʻyilgan kuchgacha masofa', 'tayanch nuqtadan yukkacha masofa'], note: 'Ideal (vaznsiz, ishqalanishsiz) richag uchun. Har bir 2-tur richagda yutuq > 1; har bir 3-tur richagda yutuq < 1.' }],
  cap: 'Yuklarni toʻsin boʻylab suring. Tayanch nuqtaning ular orasida qayerda turishi richag kuchdan yoki masofadan yutuq berishini belgilaydi.',
  w: { t: 'Yuklangan zambil gʻaltak', s: ['Yuk 600 N, gʻildirak oʻqidan 0.40 m da; dastalar oʻqdan 1.2 m da', '2-tur: yuk tayanch nuqta va qoʻyilgan kuch orasida', 'Momentlar: E × 1.2 = 600 × 0.40, demak E = 200 N', 'Yutuq = 1.2 / 0.40 = 3'] },
  obj: ['Richaglarni tayanch nuqta, yuk va qoʻyilgan kuchdan qaysi biri oʻrtada ekaniga qarab turlarga ajratish', 'Nima uchun 2-tur richaglar kuchdan, 3-tur richaglar masofadan yutuq berishini tushuntirish', 'Har bir turdagi richaglar uchun qoʻyilgan kuch va kuchdan yutuqni hisoblash'],
  rw: 'Asbob loyihachilari richag turini ishga moslab tanlaydi: kuch uchun yongʻoq chaqqichlar (2-tur), nozik nazorat uchun pinset va qisqichlar (3-tur).',
  r: ['1-tur: oʻrtada tayanch nuqta. 2-tur: yuk. 3-tur: qoʻyilgan kuch.', '2-tur richaglar doim kerakli kuchni kamaytiradi.', '3-tur richaglar koʻproq kuch talab qiladi, lekin koʻproq harakat va tezlik beradi.', 'Har bir richag qoʻyilgan kuch × kuch yelkasi = yuk × yuk yelkasi ga boʻysunadi.'],
  hk: 'Zambil gʻaltak, pinset va argʻimchoq — hammasi richag. Lekin biri koʻtarishga, biri nozik ushlashga yordam beradi, biri esa shunchaki muvozanatlashadi. Ularni nima farqlaydi?',
  tz: 'Keyingi safar: oʻz tanangizdagi richaglar.',
  q: classQs.uz,
};

// ─────────────────────────────── Levers in the Body ───────────────────────────────

const bodyQs = bank('s-body-levers', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'When you hold a ball in your hand with your forearm horizontal, what is the pivot?', o: ['The elbow joint', 'The hand', 'The shoulder', 'The wrist'], e: 'The forearm turns about the elbow. The biceps pulls up just in front of the elbow, and the ball pushes down at the hand.', h: 'Where does the forearm turn?' },
    uz: { p: 'Bilagingiz gorizontal holatda qoʻlingizda koptok ushlaganingizda tayanch nuqta nima?', o: ['Tirsak boʻgʻimi', 'Kaft', 'Yelka', 'Bilak boʻgʻimi'], e: 'Bilak tirsak atrofida aylanadi. Biceps tirsakdan sal oldinda yuqoriga tortadi, koptok esa kaftda pastga bosadi.', h: 'Bilak qayerda aylanadi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In the forearm, the biceps attaches about 4 cm from the elbow and the hand is about 35 cm from it. Which class of lever is this?', o: ['Class 3: the effort (biceps) is between the pivot (elbow) and the load (hand)', 'Class 1', 'Class 2', 'Not a lever'], e: 'Effort in the middle: class 3. The muscle must pull much harder than the load, but the hand moves far and fast.', h: 'What is in the middle?' },
    uz: { p: 'Bilakda biceps tirsakdan taxminan 4 sm da birikadi, kaft esa undan taxminan 35 sm da. Bu qaysi turdagi richag?', o: ['3-tur: qoʻyilgan kuch (biceps) tayanch nuqta (tirsak) va yuk (kaft) orasida', '1-tur', '2-tur', 'Richag emas'], e: 'Qoʻyilgan kuch oʻrtada: 3-tur. Mushak yukdan ancha kuchliroq tortishi kerak, lekin kaft uzoq va tez harakatlanadi.', h: 'Oʻrtada nima bor?' },
  },
  {
    t: 'num', a: 175, u: 'N', d: 2,
    en: { p: 'A 20 N ball is held in the hand 35 cm from the elbow, and the biceps pulls 4.0 cm from the elbow. Ignoring the forearm’s weight, what force must the biceps provide?', s: ['F × 4.0 = 20 × 35', 'F = 700 / 4.0', 'F = 175 N'], e: 'The biceps pulls with almost 9 times the ball’s weight because its moment arm is so short.', h: 'Moments about the elbow.' },
    uz: { p: '20 N li koptok tirsakdan 35 sm uzoqlikda kaftda ushlab turilibdi, biceps esa tirsakdan 4.0 sm da tortadi. Bilak ogʻirligini hisobga olmasdan, biceps qanday kuch berishi kerak?', s: ['F × 4.0 = 20 × 35', 'F = 700 / 4.0', 'F = 175 N'], e: 'Biceps koptok ogʻirligidan deyarli 9 baravar kuch bilan tortadi, chunki uning kuch yelkasi juda qisqa.', h: 'Tirsakka nisbatan momentlar.' },
  },
  {
    t: 'num', a: 231, u: 'N', d: 3, tol: 0.02,
    en: { p: 'Now include the forearm: it weighs 15 N, acting 15 cm from the elbow. The 20 N ball is 35 cm out and the biceps pulls 4.0 cm out. What force does the biceps need?', s: ['F × 4.0 = 20 × 35 + 15 × 15', 'F × 4.0 = 700 + 225 = 925', 'F ≈ 231 N'], e: 'The arm’s own weight adds about 30% to the muscle force here.', h: 'Add both clockwise moments.' },
    uz: { p: 'Endi bilakni ham hisobga oling: u 15 N, tirsakdan 15 sm da taʼsir etadi. 20 N li koptok 35 sm da, biceps 4.0 sm da tortadi. Bicepsga qanday kuch kerak?', s: ['F × 4.0 = 20 × 35 + 15 × 15', 'F × 4.0 = 700 + 225 = 925', 'F ≈ 231 N'], e: 'Bu yerda qoʻlning oʻz ogʻirligi mushak kuchiga taxminan 30% qoʻshadi.', h: 'Ikkala soat yoʻnalishidagi momentni qoʻshing.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Most of the levers in the human body are class 3, needing large muscle forces but giving fast, wide movements.', e: 'True. Muscles usually attach close to the joint, which makes for quick, large movements of the hands and feet — useful for throwing, running and reaching.', h: 'Where do muscles usually attach?' },
    uz: { p: 'Inson tanasidagi richaglarning aksariyati 3-tur boʻlib, katta mushak kuchlarini talab qiladi, lekin tez, keng harakatlar beradi.', e: 'Toʻgʻri. Mushaklar odatda boʻgʻimga yaqin birikadi, bu qoʻl va oyoqlarning tez, katta harakatlarini taʼminlaydi — uloqtirish, yugurish va choʻzilish uchun foydali.', h: 'Mushaklar odatda qayerda birikadi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'When you stand on tiptoe, your toes are the pivot, your body weight acts through the ankle, and the calf muscle pulls up on the heel. Which class of lever is this?', o: ['Class 2: the load (body weight at the ankle) is between the pivot (toes) and the effort (heel)', 'Class 1', 'Class 3', 'Not a lever'], e: 'Load in the middle: class 2. The calf muscle pulls with less force than your full body weight.', h: 'What is in the middle along the foot?' },
    uz: { p: 'Oyoq uchida turganingizda barmoqlaringiz — tayanch nuqta, tana ogʻirligingiz boldir-oyoq boʻgʻimi orqali taʼsir etadi, boldir mushagi esa tovonni yuqoriga tortadi. Bu qaysi turdagi richag?', o: ['2-tur: yuk (boldir-oyoq boʻgʻimidagi tana ogʻirligi) tayanch nuqta (barmoqlar) va qoʻyilgan kuch (tovon) orasida', '1-tur', '3-tur', 'Richag emas'], e: 'Yuk oʻrtada: 2-tur. Boldir mushagi tana ogʻirligingizdan kamroq kuch bilan tortadi.', h: 'Oyoq boʻylab oʻrtada nima bor?' },
  },
  {
    t: 'num', a: 420, u: 'N', d: 3,
    en: { p: 'On tiptoe, a 600 N person’s weight acts 14 cm from the toes (the pivot), and the calf muscle pulls up at the heel, 20 cm from the toes. What force does the calf muscle exert?', s: ['F × 20 = 600 × 14', 'F = 8400 / 20', 'F = 420 N'], e: 'A class 2 lever gives a force advantage: the calf pulls with less than the body weight. (Standing on one foot doubles the load on that foot.)', h: 'Moments about the toes.' },
    uz: { p: 'Oyoq uchida 600 N li odamning ogʻirligi barmoqlardan (tayanch nuqta) 14 sm da taʼsir etadi, boldir mushagi esa barmoqlardan 20 sm dagi tovonni yuqoriga tortadi. Boldir mushagi qanday kuch bilan taʼsir etadi?', s: ['F × 20 = 600 × 14', 'F = 8400 / 20', 'F = 420 N'], e: '2-tur richag kuchdan yutuq beradi: boldir tana ogʻirligidan kamroq kuch bilan tortadi. (Bir oyoqda turish oʻsha oyoqdagi yukni ikki baravar oshiradi.)', h: 'Barmoqlarga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Nodding your head forward and back pivots the skull on the top of the spine, with neck muscles pulling at the back and the weight of the face in front. Which class of lever is it?', o: ['Class 1: the pivot is between the effort and the load', 'Class 2', 'Class 3', 'Not a lever'], e: 'The top of the spine sits between the neck muscles behind and the head’s weight in front: a class 1 lever, like a seesaw.', h: 'Where is the pivot compared with the other two?' },
    uz: { p: 'Boshni oldinga-orqaga qimirlatish bosh suyagini umurtqa pogʻonasi tepasida aylantiradi: boʻyin mushaklari orqadan tortadi, yuz ogʻirligi esa oldinda. Bu qaysi turdagi richag?', o: ['1-tur: tayanch nuqta qoʻyilgan kuch va yuk orasida', '2-tur', '3-tur', 'Richag emas'], e: 'Umurtqa pogʻonasi tepasi orqadagi boʻyin mushaklari va oldindagi bosh ogʻirligi orasida: argʻimchoq kabi 1-tur richag.', h: 'Tayanch nuqta qolgan ikkitasiga nisbatan qayerda?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each body movement with its lever class.', pairs: [['Nodding the head', 'Class 1'], ['Rising onto tiptoe', 'Class 2'], ['Lifting a cup with the forearm', 'Class 3'], ['Kicking with the lower leg (quadriceps)', 'Class 3 (again)']], e: 'The head pivots between muscle and weight (1); tiptoe has the load in the middle (2); the forearm and lower leg have muscles attached close to the joint (3).', h: 'Find the middle item each time.' },
    uz: { p: 'Har bir tana harakatini richag turi bilan moslang.', pairs: [['Bosh qimirlatish', '1-tur'], ['Oyoq uchiga koʻtarilish', '2-tur'], ['Bilak bilan piyola koʻtarish', '3-tur'], ['Boldir bilan tepish (toʻrt boshli mushak)', '3-tur (yana)']], e: 'Bosh mushak va ogʻirlik orasida aylanadi (1); oyoq uchida yuk oʻrtada (2); bilak va boldirda mushaklar boʻgʻimga yaqin birikkan (3).', h: 'Har safar oʻrtadagi narsani toping.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is it more tiring to hold a heavy bag with your arm straight out in front than close to your body?', o: ['The bag’s moment arm about the shoulder is much longer, so the muscles need a much larger force', 'The bag gets heavier when held out', 'Your arm is weaker when straight', 'Gravity is stronger in front of you'], e: 'The shoulder muscles attach close to the joint, so a long moment arm for the load demands a huge muscle force.', h: 'Compare the load’s distance from the shoulder in each case.' },
    uz: { p: 'Nima uchun ogʻir sumkani qoʻlni oldinga toʻgʻri choʻzib ushlash uni tanaga yaqin ushlashdan koʻra charchatadi?', o: ['Sumkaning yelkaga nisbatan kuch yelkasi ancha uzun, shuning uchun mushaklarga ancha katta kuch kerak', 'Sumka choʻzilganda ogʻirlashadi', 'Qoʻlingiz toʻgʻri boʻlganda kuchsizroq', 'Oldingizda gravitatsiya kuchliroq'], e: 'Yelka mushaklari boʻgʻimga yaqin birikadi, shuning uchun yuk uchun uzun kuch yelkasi ulkan mushak kuchini talab qiladi.', h: 'Har ikki holatda yukning yelkadan masofasini solishtiring.' },
  },
  {
    t: 'num', a: 1200, u: 'N', d: 3,
    en: { p: 'A 60 N bag is held with the arm straight out, 0.60 m from the shoulder. The shoulder muscle acts with a moment arm of 0.030 m. Ignoring the arm’s weight, what muscle force is needed?', s: ['F × 0.030 = 60 × 0.60', 'F = 36 / 0.030', 'F = 1200 N'], e: 'Twenty times the bag’s weight — which is why a straight-arm hold cannot be kept up for long.', h: 'Moments about the shoulder.' },
    uz: { p: '60 N li sumka qoʻl toʻgʻri choʻzilgan holda yelkadan 0.60 m uzoqlikda ushlab turilibdi. Yelka mushagi 0.030 m kuch yelkasi bilan taʼsir etadi. Qoʻl ogʻirligini hisobga olmasdan, mushakka qanday kuch kerak?', s: ['F × 0.030 = 60 × 0.60', 'F = 36 / 0.030', 'F = 1200 N'], e: 'Sumka ogʻirligidan yigirma baravar — shuning uchun qoʻlni toʻgʻri choʻzib ushlashni uzoq davom ettirib boʻlmaydi.', h: 'Yelkaga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Back specialists say “bend your knees, not your back” when lifting. In terms of moments, why?', o: ['Keeping the load close to the body shortens its moment arm about the lower back', 'It makes the load lighter', 'Knees are stronger than muscles', 'It removes the need for any muscle force'], e: 'Bending forward puts the load and upper body far in front of the lower spine, giving huge moments that the back muscles — attached close to the spine — must balance.', h: 'Where is the load relative to the spine in each case?' },
    uz: { p: 'Umurtqa mutaxassislari yuk koʻtarishda “belni emas, tizzani buking” deydi. Momentlar nuqtai nazaridan nima uchun?', o: ['Yukni tanaga yaqin tutish uning bel pastiga nisbatan kuch yelkasini qisqartiradi', 'Bu yukni yengillashtiradi', 'Tizzalar mushaklardan kuchliroq', 'Bu mushak kuchiga ehtiyojni yoʻqotadi'], e: 'Oldinga engashish yukni va tananing yuqori qismini umurtqa pastidan ancha oldinga qoʻyadi va ulkan momentlar beradi, buni umurtqaga yaqin birikkan bel mushaklari muvozanatlashi kerak.', h: 'Har holatda yuk umurtqaga nisbatan qayerda?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Because the biceps is so short a distance from the elbow, the forearm gives a force advantage.', e: 'False. The short distance gives the muscle a short moment arm, so it must pull MUCH harder than the load. The forearm gives a speed and distance advantage instead.', h: 'Short effort arm → large effort.' },
    uz: { p: 'Biceps tirsakdan juda qisqa masofada boʻlgani uchun bilak kuchdan yutuq beradi.', e: 'Notoʻgʻri. Qisqa masofa mushakka qisqa kuch yelkasi beradi, shuning uchun u yukdan ANCHA kuchliroq tortishi kerak. Bilak buning oʻrniga tezlik va masofadan yutuq beradi.', h: 'Qisqa kuch yelkasi → katta qoʻyilgan kuch.' },
  },
  {
    t: 'num', a: 8.75, u: 'cm', d: 2,
    en: { p: 'The biceps shortens by 1.0 cm while attached 4.0 cm from the elbow. How far does the hand, 35 cm from the elbow, move?', s: ['Distances moved are in proportion to distances from the pivot', 'hand movement = 1.0 × 35 / 4.0', '= 8.75 cm'], e: 'A small muscle contraction becomes a large hand movement — the payoff for the big muscle force.', h: 'Both points turn through the same angle.' },
    uz: { p: 'Tirsakdan 4.0 sm da birikkan biceps 1.0 sm ga qisqaradi. Tirsakdan 35 sm dagi kaft qancha harakatlanadi?', s: ['Bosib oʻtilgan masofalar tayanch nuqtadan masofalarga proporsional', 'kaft harakati = 1.0 × 35 / 4.0', '= 8.75 sm'], e: 'Mushakning kichik qisqarishi kaftning katta harakatiga aylanadi — katta mushak kuchi evaziga olinadigan yutuq.', h: 'Ikkala nuqta bir xil burchakka buriladi.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding a muscle force with moments in order.', items: ['Identify the joint that acts as the pivot', 'Find where the muscle attaches and how far that is from the joint', 'Find the load and its distance from the joint', 'Include the limb’s own weight and its distance', 'Balance clockwise and anticlockwise moments and solve for the muscle force'], e: 'The same steps as any lever problem — the joint is the pivot and the muscle provides the effort.', h: 'Pivot first, moment balance last.' },
    uz: { p: 'Momentlar yordamida mushak kuchini topish bosqichlarini tartiblang.', items: ['Tayanch nuqta vazifasini bajaruvchi boʻgʻimni aniqlash', 'Mushak qayerda birikishini va bu boʻgʻimdan qancha uzoqligini topish', 'Yukni va uning boʻgʻimdan masofasini topish', 'Aʼzoning oʻz ogʻirligi va uning masofasini hisobga olish', 'Soat yoʻnalishidagi va unga teskari momentlarni muvozanatlab, mushak kuchini topish'], e: 'Har qanday richag masalasidagi bilan bir xil bosqichlar — boʻgʻim tayanch nuqta, mushak esa qoʻyilgan kuchni beradi.', h: 'Avval tayanch nuqta, oxirida momentlar muvozanati.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student models holding a 30 N weight in the hand, 0.35 m from the elbow, with the biceps 0.04 m from the elbow. Which line is wrong?', lines: ['The elbow is the pivot', 'Clockwise moment of the weight = 30 × 0.35 = 10.5 N·m', 'Biceps force × 0.04 = 10.5', 'So the biceps pulls with 0.42 N'], e: 'Divide, do not multiply: F = 10.5 / 0.04 = 262.5 N. A muscle force smaller than the load would be impossible here.', h: 'Should the muscle force be bigger or smaller than the load?' },
    uz: { p: 'Oʻquvchi tirsakdan 0.35 m uzoqlikda kaftda 30 N yuk ushlab turishni modellashtiradi, biceps tirsakdan 0.04 m da. Qaysi qator notoʻgʻri?', lines: ['Tirsak — tayanch nuqta', 'Yukning soat yoʻnalishidagi momenti = 30 × 0.35 = 10.5 N·m', 'Biceps kuchi × 0.04 = 10.5', 'Demak biceps 0.42 N bilan tortadi'], e: 'Koʻpaytirish emas, boʻlish kerak: F = 10.5 / 0.04 = 262.5 N. Bu yerda yukdan kichik mushak kuchi boʻlishi mumkin emas.', h: 'Mushak kuchi yukdan katta boʻlishi kerakmi yoki kichik?' },
  },
  {
    t: 'fill', a: 3, d: 1,
    en: { p: 'Complete the sentence.', sen: 'The forearm lifting a weight, with the biceps attached between the elbow and the hand, is a class ___ lever.', e: 'Effort (biceps) in the middle: class 3.', h: 'What is in the middle?' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Biceps tirsak va kaft orasida birikkan holda yuk koʻtarayotgan bilak ___-tur richag.', e: 'Qoʻyilgan kuch (biceps) oʻrtada: 3-tur.', h: 'Oʻrtada nima bor?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The biceps pulls up on the forearm with 175 N while the hand holds a 20 N ball. What force does the upper-arm bone push down on the forearm with, at the elbow?', o: ['About 155 N, so that the vertical forces balance', 'Zero, because the elbow is a pivot', '195 N upwards', '20 N'], e: 'Up: 175 N (biceps). Down: 20 N (ball) plus the joint force. For balance, the elbow joint pushes down with 175 − 20 = 155 N (ignoring the forearm’s weight).', h: 'The forces on the forearm must also balance.' },
    uz: { p: 'Biceps bilakni 175 N bilan yuqoriga tortadi, kaft esa 20 N li koptokni ushlaydi. Yelka suyagi tirsakda bilakni qanday kuch bilan pastga bosadi?', o: ['Taxminan 155 N, vertikal kuchlar muvozanatlashishi uchun', 'Nol, chunki tirsak tayanch nuqta', 'Yuqoriga 195 N', '20 N'], e: 'Yuqoriga: 175 N (biceps). Pastga: 20 N (koptok) va boʻgʻim kuchi. Muvozanat uchun tirsak boʻgʻimi 175 − 20 = 155 N bilan pastga bosadi (bilak ogʻirligini hisobga olmaganda).', h: 'Bilakka taʼsir etuvchi kuchlar ham muvozanatlashishi kerak.' },
  },
  {
    t: 'num', a: 155, u: 'N', d: 3,
    en: { p: 'For the forearm above (biceps 175 N up, ball 20 N down, forearm weight ignored), how big is the force at the elbow joint?', s: ['Up = down: 175 = 20 + J', 'J = 175 − 20', 'J = 155 N'], e: 'Joint forces can be many times the load being held, which is why joints wear out.', h: 'Up = down.' },
    uz: { p: 'Yuqoridagi bilak uchun (biceps 175 N yuqoriga, koptok 20 N pastga, bilak ogʻirligi hisobga olinmaydi) tirsak boʻgʻimidagi kuch qancha?', s: ['Yuqoriga = pastga: 175 = 20 + J', 'J = 175 − 20', 'J = 155 N'], e: 'Boʻgʻim kuchlari ushlab turilgan yukdan bir necha baravar katta boʻlishi mumkin, shuning uchun boʻgʻimlar yeyiladi.', h: 'Yuqoriga = pastga.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a body lever, what provides the effort?', o: ['A muscle pulling on a bone', 'The joint', 'The skin', 'The blood'], e: 'Muscles can only pull. They pull on bones, which turn about joints (the pivots) to move loads.', h: 'What can contract and pull?' },
    uz: { p: 'Tana richagida qoʻyilgan kuchni nima beradi?', o: ['Suyakni tortayotgan mushak', 'Boʻgʻim', 'Teri', 'Qon'], e: 'Mushaklar faqat torta oladi. Ular suyaklarni tortadi, suyaklar esa yuklarni harakatlantirish uchun boʻgʻimlar (tayanch nuqtalar) atrofida aylanadi.', h: 'Nima qisqarib torta oladi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Muscles can only pull, so joints that move both ways need pairs of muscles, such as the biceps and triceps.', e: 'True. The biceps pulls the forearm up and the triceps, attached behind the elbow, pulls it straight again — an antagonistic pair.', h: 'Can a muscle push?' },
    uz: { p: 'Mushaklar faqat torta oladi, shuning uchun ikki tomonga harakatlanadigan boʻgʻimlarga biceps va triceps kabi juft mushaklar kerak.', e: 'Toʻgʻri. Biceps bilakni yuqoriga tortadi, tirsak orqasida birikkan triceps esa uni yana toʻgʻrilaydi — antagonist juftlik.', h: 'Mushak itara oladimi?' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: you build a model arm from a hinged ruler, with a string “biceps” 5.0 cm from the hinge leading up to a newton-meter. A 500 g mass hangs 50 cm from the hinge. What should the newton-meter read when the ruler is horizontal? (g = 10 N/kg; ignore the ruler’s weight)', s: ['Load = 0.500 × 10 = 5.0 N', 'F × 5.0 = 5.0 × 50', 'F = 50 N'], e: 'A light 500 g mass needs a 50 N “muscle” force: a striking demonstration of a class 3 lever. Use a 50 N newton-meter.', h: 'Moments about the hinge.' },
    uz: { p: 'Amaliy: ilgakli chizgʻichdan qoʻl modelini yasaysiz, “biceps” ipi ilgakdan 5.0 sm da dinamometrga yuqoriga boradi. 500 g li yuk ilgakdan 50 sm da osilgan. Chizgʻich gorizontal boʻlganda dinamometr nimani koʻrsatishi kerak? (g = 10 N/kg; chizgʻich ogʻirligini hisobga olmang)', s: ['Yuk = 0.500 × 10 = 5.0 N', 'F × 5.0 = 5.0 × 50', 'F = 50 N'], e: 'Yengil 500 g li yuk 50 N “mushak” kuchini talab qiladi: 3-tur richagning yorqin namoyishi. 50 N li dinamometrdan foydalaning.', h: 'Ilgakka nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your model arm, you tilt the forearm ruler 30° above the horizontal, keeping the string vertical. The newton-meter reading barely changes. Why?', o: ['Both the load and the string are vertical, so both moment arms shrink by the same factor (cos 30°)', 'The mass got lighter', 'The hinge moved', 'Moments do not apply when the ruler tilts'], e: 'Tilting shortens the horizontal distances to both vertical forces by the same factor, so their ratio — and the force needed — stays the same.', h: 'For vertical forces, look at the horizontal distances.' },
    uz: { p: 'Amaliy: qoʻl modelingizda bilak chizgʻichini gorizontaldan 30° yuqoriga ogʻdirasiz, ipni esa vertikal ushlab turasiz. Dinamometr koʻrsatkichi deyarli oʻzgarmaydi. Nima uchun?', o: ['Yuk ham, ip ham vertikal, shuning uchun ikkala kuch yelkasi bir xil koʻpaytuvchiga (cos 30°) qisqaradi', 'Yuk yengillashib qoldi', 'Ilgak siljidi', 'Chizgʻich ogʻganda momentlar qoʻllanmaydi'], e: 'Ogʻdirish ikkala vertikal kuchgacha gorizontal masofalarni bir xil koʻpaytuvchiga qisqartiradi, shuning uchun ularning nisbati — va kerakli kuch — oʻzgarmaydi.', h: 'Vertikal kuchlar uchun gorizontal masofalarga qarang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do weightlifters keep the bar close to their bodies?', o: ['It keeps the moment arms about the hips and lower back short', 'It makes the bar lighter', 'It looks better to the judges', 'It increases the bar’s moment'], e: 'A bar held close to the body has a small moment about the hips and spine, so the back muscles and discs carry much smaller forces.', h: 'Short moment arm, small moment.' },
    uz: { p: 'Nima uchun shtangachilar shtangani tanasiga yaqin tutadi?', o: ['Bu son va bel pastiga nisbatan kuch yelkalarini qisqa saqlaydi', 'Bu shtangani yengillashtiradi', 'Bu hakamlarga chiroyliroq koʻrinadi', 'Bu shtanga momentini oshiradi'], e: 'Tanaga yaqin ushlangan shtanga son va umurtqaga nisbatan kichik momentga ega, shuning uchun bel mushaklari va disklar ancha kichik kuchlarni koʻtaradi.', h: 'Qisqa kuch yelkasi, kichik moment.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The pivot of a body lever is usually a muscle.', e: 'False. The pivot is a joint (elbow, knee, ankle, top of the spine). Muscles provide the effort.', h: 'What does a bone turn about?' },
    uz: { p: 'Tana richagining tayanch nuqtasi odatda mushak boʻladi.', e: 'Notoʻgʻri. Tayanch nuqta — boʻgʻim (tirsak, tizza, boldir-oyoq boʻgʻimi, umurtqa tepasi). Mushaklar qoʻyilgan kuchni beradi.', h: 'Suyak nima atrofida aylanadi?' },
  },
]);

export const sBodyLevers: Lesson = {
  id: 's-body-levers',
  title: 'Levers in the Body',
  tagline: 'Your bones are levers and your joints are pivots',
  level: 2,
  hook: 'Hold a 2 kg bag of sugar in your hand with your forearm level. Your biceps is pulling with about 175 N — the weight of nearly 18 kg. Why so much?',
  teaser: 'Next time: finding the centre of mass of an awkward shape.',
  concepts: [
    { heading: 'Bones, joints and muscles', body: 'In the body, **bones** are the levers, **joints** are the pivots and **muscles** provide the effort by **pulling** on bones. Because muscles can only pull, joints that move both ways need **pairs** of muscles, such as the biceps and triceps.' },
    { heading: 'Mostly class 3', body: 'Most muscles attach **close to the joint**, so most body levers are **class 3**. The forearm is the classic example: the biceps pulls about 4 cm from the elbow while the hand is about 35 cm away, so the muscle pulls with roughly **9 times** the load.' },
    { heading: 'Why that design?', body: 'Class 3 levers trade force for **speed and range**: a 1 cm muscle contraction moves the hand about 9 cm. That suits throwing, running and reaching. Some body levers are class 1 (nodding the head) or class 2 (rising on tiptoe).' },
    { heading: 'Large internal forces', body: 'Short muscle moment arms mean **large muscle forces** and large **joint forces**. Holding loads far from the body — or bending forward to lift — multiplies these forces, which is why we are taught to keep loads **close** and lift with bent knees.' },
  ],
  formulas: [
    {
      name: 'Muscle force from moments',
      expr: 'F_m × d_m = W × d_W',
      vars: [
        { sym: 'F_m', meaning: 'muscle force', unit: 'N' },
        { sym: 'd_m', meaning: 'distance from the joint to the muscle attachment', unit: 'm' },
        { sym: 'W', meaning: 'load (and limb weight) supported', unit: 'N' },
        { sym: 'd_W', meaning: 'distance from the joint to the load', unit: 'm' },
      ],
      note: 'Add a separate moment for the limb’s own weight at its centre of mass. The joint force then follows from up = down.',
    },
  ],
  visual: { kind: 'lever', caption: 'A force close to the pivot must be large to balance a smaller force far away — exactly the job of a muscle attached near a joint.' },
  worked: {
    title: 'Holding a ball',
    steps: ['Ball 20 N in the hand, 35 cm from the elbow; forearm 15 N at 15 cm; biceps 4.0 cm from the elbow', 'Clockwise moments: 20 × 35 + 15 × 15 = 925 N·cm', 'Biceps: F × 4.0 = 925, so F ≈ 231 N', 'Joint force: 231 − 20 − 15 ≈ 196 N downwards on the forearm'],
  },
  objectives: ['Identify the pivot, effort and load in body levers', 'Classify body levers and explain why most are class 3', 'Calculate muscle and joint forces with the principle of moments'],
  realWorld: 'Physiotherapists and ergonomists use these calculations to design safe lifting techniques and to estimate the forces on knees, hips and spines.',
  questions: bodyQs.questions,
  review: ['Bones are levers, joints are pivots, muscles pull to give the effort.', 'Most body levers are class 3: big muscle forces, fast wide movements.', 'Muscle force × its moment arm = load × its moment arm.', 'Keep loads close to the body to reduce muscle and joint forces.'],
};

export const sBodyLeversUz: LessonPack = {
  c: [
    ['Suyaklar, boʻgʻimlar va mushaklar', 'Tanada **suyaklar** — richaglar, **boʻgʻimlar** — tayanch nuqtalar, **mushaklar** esa suyaklarni **tortib** qoʻyilgan kuchni beradi. Mushaklar faqat torta olgani uchun ikki tomonga harakatlanadigan boʻgʻimlarga biceps va triceps kabi **juft** mushaklar kerak.'],
    ['Asosan 3-tur', 'Koʻp mushaklar **boʻgʻimga yaqin** birikadi, shuning uchun tana richaglarining aksariyati **3-tur**. Klassik misol — bilak: biceps tirsakdan taxminan 4 sm da tortadi, kaft esa taxminan 35 sm uzoqlikda, shuning uchun mushak yukdan taxminan **9 baravar** kuch bilan tortadi.'],
    ['Nima uchun shunday tuzilgan?', '3-tur richaglar kuchni **tezlik va harakat oraligʻi**ga almashtiradi: mushakning 1 sm qisqarishi kaftni taxminan 9 sm ga siljitadi. Bu uloqtirish, yugurish va choʻzilishga mos. Baʼzi tana richaglari 1-tur (bosh qimirlatish) yoki 2-tur (oyoq uchiga koʻtarilish).'],
    ['Katta ichki kuchlar', 'Mushaklarning qisqa kuch yelkalari **katta mushak kuchlari** va katta **boʻgʻim kuchlari** degani. Yuklarni tanadan uzoqda ushlash — yoki koʻtarish uchun oldinga engashish — bu kuchlarni koʻpaytiradi, shuning uchun bizga yuklarni **yaqin** tutish va tizzani bukib koʻtarish oʻrgatiladi.'],
  ],
  f: [{ n: 'Momentlardan mushak kuchi', v: ['mushak kuchi', 'boʻgʻimdan mushak birikkan joygacha masofa', 'ushlab turilgan yuk (va aʼzo ogʻirligi)', 'boʻgʻimdan yukkacha masofa'], note: 'Aʼzoning massa markazidagi oʻz ogʻirligi uchun alohida moment qoʻshing. Boʻgʻim kuchi soʻng yuqoriga = pastga dan kelib chiqadi.' }],
  cap: 'Tayanch nuqtaga yaqin kuch uzoqdagi kichikroq kuchni muvozanatlash uchun katta boʻlishi kerak — aynan boʻgʻim yaqinida birikkan mushakning vazifasi.',
  w: { t: 'Koptok ushlash', s: ['Kaftda 20 N koptok, tirsakdan 35 sm da; bilak 15 N, 15 sm da; biceps tirsakdan 4.0 sm da', 'Soat yoʻnalishidagi momentlar: 20 × 35 + 15 × 15 = 925 N·sm', 'Biceps: F × 4.0 = 925, demak F ≈ 231 N', 'Boʻgʻim kuchi: bilakka pastga 231 − 20 − 15 ≈ 196 N'] },
  obj: ['Tana richaglarida tayanch nuqta, qoʻyilgan kuch va yukni aniqlash', 'Tana richaglarini turlarga ajratish va nima uchun aksariyati 3-tur ekanini tushuntirish', 'Momentlar qoidasi yordamida mushak va boʻgʻim kuchlarini hisoblash'],
  rw: 'Fizioterapevtlar va ergonomika mutaxassislari bu hisoblardan xavfsiz koʻtarish usullarini ishlab chiqish va tizza, son va umurtqaga tushadigan kuchlarni baholash uchun foydalanadi.',
  r: ['Suyaklar — richaglar, boʻgʻimlar — tayanch nuqtalar, mushaklar qoʻyilgan kuch berish uchun tortadi.', 'Tana richaglarining aksariyati 3-tur: katta mushak kuchlari, tez keng harakatlar.', 'Mushak kuchi × uning yelkasi = yuk × uning yelkasi.', 'Mushak va boʻgʻim kuchlarini kamaytirish uchun yuklarni tanaga yaqin tuting.'],
  hk: 'Bilagingiz gorizontal holatda qoʻlingizda 2 kg shakar xaltasini ushlang. Bicepsingiz taxminan 175 N — deyarli 18 kg ogʻirligi bilan tortmoqda. Nima uchun shuncha koʻp?',
  tz: 'Keyingi safar: notekis shaklning massa markazini topish.',
  q: bodyQs.uz,
};

export const NEW_STATICS_5 = [
  { unitId: 'statics-u4', lesson: sBalanceScales, uz: sBalanceScalesUz, title: 'Tarozilar va bezmenlar', tagline: 'Ogʻir yuklarni kichik tosh va uzun yelka bilan tortish', prediction: { en: 'Could a 1 kg weight, slid along a bar, ever balance a 12 kg sack? What would it need?', uz: 'Tayoq boʻylab surilgan 1 kg li tosh 12 kg li qopni muvozanatlay oladimi? Buning uchun nima kerak?' } },
  { unitId: 'statics-u2', lesson: sLeverClasses, uz: sLeverClassesUz, title: 'Richaglarning uch turi', tagline: 'Oʻrtada tayanch nuqta, yuk yoki qoʻyilgan kuch', prediction: { en: 'Tweezers and a nutcracker are both hinged at one end. Why does one crush and the other only grip gently?', uz: 'Pinset ham, yongʻoq chaqqich ham bir uchidan bogʻlangan. Nima uchun biri ezadi, ikkinchisi esa faqat yengil ushlaydi?' } },
  { unitId: 'statics-u2', lesson: sBodyLevers, uz: sBodyLeversUz, title: 'Tanadagi richaglar', tagline: 'Suyaklaringiz — richaglar, boʻgʻimlaringiz — tayanch nuqtalar', prediction: { en: 'You hold a 2 kg bag with your forearm level. Is your biceps pulling with more or less than 20 N?', uz: 'Bilagingiz gorizontal holatda 2 kg li xaltani ushlab turibsiz. Bicepsingiz 20 N dan koʻp yoki kam kuch bilan tortyaptimi?' } },
];
