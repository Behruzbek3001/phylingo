import { bank } from './bank';

/** v8 batch 1 — Foundations unit 1 (The Physicist's Toolkit): 20 more questions per lesson. */

export const fIntro = bank('f-intro', [
  {
    t: 'mcq', a: 2, d: 1,
    en: { p: 'Which of these is NOT a question physics tries to answer?', o: ['Why does a spinning top stay upright?', 'How much energy does sunlight deliver to one square metre?', 'Which painting in a gallery is the most moving?', 'Why do we see lightning before we hear thunder?'], e: 'Physics answers questions about matter, energy and their interactions that can be measured. How moving a painting feels is a matter of taste, not measurement.', h: 'Which question has no measurement that could settle it?' },
    uz: { p: 'Quyidagilardan qaysi biri fizika javob berishga harakat qiladigan savol EMAS?', o: ['Aylanayotgan pildiroq nima uchun tik turadi?', 'Quyosh nuri bir kvadrat metrga qancha energiya yetkazadi?', 'Galereyadagi qaysi rasm eng taʼsirli?', 'Nima uchun chaqmoqni momaqaldiroqdan oldin koʻramiz?'], e: 'Fizika materiya, energiya va ularning oʻlchanadigan oʻzaro taʼsiri haqidagi savollarga javob beradi. Rasm qanchalik taʼsirli ekani — did masalasi, oʻlchov emas.', h: 'Qaysi savolni hech qanday oʻlchov hal qila olmaydi?' },
  },
  {
    t: 'num', a: 6, u: 'm/s', d: 1,
    en: { p: 'A runner covers 300 m in 50 s. What is the average speed?', s: ['v = d / t', 'v = 300 m / 50 s', 'v = 6 m/s'], e: 'Average speed is distance divided by time: 300 ÷ 50 = 6 m/s.', h: 'Divide the distance by the time.' },
    uz: { p: 'Yuguruvchi 300 m ni 50 s da bosib oʻtadi. Oʻrtacha tezlik qancha?', s: ['v = d / t', 'v = 300 m / 50 s', 'v = 6 m/s'], e: 'Oʻrtacha tezlik — masofaning vaqtga boʻlinmasi: 300 ÷ 50 = 6 m/s.', h: 'Masofani vaqtga boʻling.' },
  },
  {
    t: 'num', a: 1080, u: 'm', d: 2,
    en: { p: 'A bus travels at an average speed of 12 m/s for 90 s. How far does it go?', s: ['Rearrange v = d / t: d = v × t', 'd = 12 m/s × 90 s', 'd = 1080 m'], e: 'Multiplying both sides of v = d / t by t gives d = v t = 12 × 90 = 1080 m.', h: 'Rearrange the speed relationship for distance.', m: 'Dividing 12 by 90 gives 0.13 — but m/s ÷ s is not a distance. Check the units of your answer.' },
    uz: { p: 'Avtobus 90 s davomida oʻrtacha 12 m/s tezlik bilan harakatlanadi. U qancha masofa bosib oʻtadi?', s: ['v = d / t ni almashtiring: d = v × t', 'd = 12 m/s × 90 s', 'd = 1080 m'], e: 'v = d / t ning ikkala tomonini t ga koʻpaytirsak, d = v t = 12 × 90 = 1080 m.', h: 'Tezlik munosabatini masofa uchun ifodalang.', m: '12 ni 90 ga boʻlish 0.13 beradi — lekin m/s ÷ s masofa emas. Javobingiz birligini tekshiring.' },
  },
  {
    t: 'num', a: 25, u: 's', d: 2,
    en: { p: 'A sound travels 8575 m at 343 m/s. How long does it take?', s: ['Rearrange: t = d / v', 't = 8575 m / 343 m/s', 't = 25 s'], e: 'Time is distance divided by speed: 8575 ÷ 343 = 25 s.', h: 'Rearrange v = d / t to make t the subject.' },
    uz: { p: 'Tovush 343 m/s tezlik bilan 8575 m masofani bosib oʻtadi. Bunga qancha vaqt ketadi?', s: ['Almashtiring: t = d / v', 't = 8575 m / 343 m/s', 't = 25 s'], e: 'Vaqt — masofaning tezlikka boʻlinmasi: 8575 ÷ 343 = 25 s.', h: 'v = d / t dan t ni ifodalang.' },
  },
  {
    t: 'num', a: 1.7, u: 'km', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: during a storm you count 5.0 s between a lightning flash and its thunder. Sound travels at about 340 m/s and the light arrives almost instantly. How far away is the lightning, in kilometres?', s: ['Light takes almost no time, so the 5.0 s is the sound’s travel time', 'd = v × t = 340 m/s × 5.0 s = 1700 m', '1700 m = 1.7 km'], e: 'The flash reaches you almost at once; the thunder takes 5.0 s at 340 m/s, so the strike was 1700 m ≈ 1.7 km away. That is why "count the seconds and divide by 3" gives kilometres.', h: 'Treat the light as instant: the delay is all the sound’s travel time.', m: '1700 is the distance in metres; the question asks for kilometres.' },
    uz: { p: 'Amaliy: momaqaldiroq paytida chaqmoq chaqnashi bilan uning gumburlashi orasida 5.0 s sanadingiz. Tovush taxminan 340 m/s tezlikda tarqaladi, yorugʻlik esa deyarli bir zumda yetib keladi. Chaqmoq necha kilometr uzoqlikda?', s: ['Yorugʻlik deyarli vaqt sarflamaydi, demak 5.0 s — tovushning yoʻldagi vaqti', 'd = v × t = 340 m/s × 5.0 s = 1700 m', '1700 m = 1.7 km'], e: 'Chaqnash sizga deyarli darhol yetadi; gumburlash 340 m/s da 5.0 s yoʻl yuradi, demak chaqmoq 1700 m ≈ 1.7 km uzoqlikda. Shuning uchun "soniyalarni sanab, 3 ga boʻling" qoidasi kilometr beradi.', h: 'Yorugʻlikni bir zumda yetadi deb oling: kechikish butunlay tovushning yoʻl vaqti.', m: '1700 — metrdagi masofa; savol kilometrni soʻrayapti.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Newton’s laws of motion predict the motion of a car extremely well. Why do physicists still need relativity?', o: ['Because Newton’s laws are wrong for cars', 'Because Newton’s laws stop working near the speed of light', 'Because relativity is newer, so it must replace older ideas everywhere', 'Because Newton’s laws only work on Earth'], e: 'Every model has a range of validity. Newton’s mechanics is excellent at everyday speeds but its predictions fail close to the speed of light, where relativity is needed.', h: 'Think about the range where a model works.', m: 'Newer does not mean "use everywhere": engineers still design bridges and cars with Newton’s laws because they are accurate there.' },
    uz: { p: 'Nyuton harakat qonunlari avtomobil harakatini juda aniq bashorat qiladi. Unda fiziklarga nisbiylik nazariyasi nima uchun kerak?', o: ['Chunki Nyuton qonunlari avtomobillar uchun notoʻgʻri', 'Chunki Nyuton qonunlari yorugʻlik tezligiga yaqin tezliklarda ishlamay qoladi', 'Chunki nisbiylik yangiroq, demak hamma joyda eskisini almashtirishi kerak', 'Chunki Nyuton qonunlari faqat Yerda ishlaydi'], e: 'Har bir modelning qoʻllanish chegarasi bor. Nyuton mexanikasi kundalik tezliklarda ajoyib ishlaydi, lekin yorugʻlik tezligiga yaqinlashganda bashoratlari notoʻgʻri boʻlib qoladi — u yerda nisbiylik kerak.', h: 'Model ishlaydigan chegarani oʻylang.', m: 'Yangiroq degani "hamma joyda ishlat" degani emas: muhandislar koʻprik va mashinalarni hali ham Nyuton qonunlari bilan loyihalaydi, chunki u yerda ular aniq.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A law in physics usually describes what happens, often as an equation, while a theory explains why it happens.', e: 'Yes. For example, a law can state how strongly two masses attract; a theory explains the mechanism behind it.', h: 'Describe versus explain.' },
    uz: { p: 'Fizikada qonun odatda nima sodir boʻlishini (koʻpincha tenglama sifatida) tasvirlaydi, nazariya esa nima uchun sodir boʻlishini tushuntiradi.', e: 'Ha. Masalan, qonun ikki massa qanchalik kuchli tortishishini aytadi; nazariya esa uning ortidagi mexanizmni tushuntiradi.', h: 'Tasvirlash va tushuntirish.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the scientific method in order for this investigation: "Do heavier balls roll down a ramp faster?"', items: ['Notice that some balls seem to roll faster than others', 'Propose: heavier balls roll faster', 'Predict: the 200 g ball will reach the bottom first', 'Time several balls of different mass on the same ramp', 'Compare the times with the prediction and revise the idea'], e: 'Observation, hypothesis, prediction, experiment, then comparison — and the comparison feeds new questions.', h: 'The experiment comes only after there is a prediction to test.' },
    uz: { p: '"Ogʻirroq sharlar qiyalikdan tezroq dumalaydimi?" tadqiqoti uchun ilmiy usul bosqichlarini tartiblang.', items: ['Baʼzi sharlar boshqalaridan tezroq dumalayotganini payqash', 'Taklif: ogʻirroq sharlar tezroq dumalaydi', 'Bashorat: 200 g lik shar pastga birinchi yetib boradi', 'Bir xil qiyalikda turli massali bir nechta sharning vaqtini oʻlchash', 'Vaqtlarni bashorat bilan solishtirish va gʻoyani qayta koʻrib chiqish'], e: 'Kuzatish, gipoteza, bashorat, tajriba, soʻng solishtirish — solishtirish esa yangi savollarga olib keladi.', h: 'Tajriba faqat sinash uchun bashorat paydo boʻlgandan keyin keladi.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each scale of the universe to its rough size.', pairs: [['A proton', '10⁻¹⁵ m'], ['A human', '10⁰ m (about 1 m)'], ['The Earth', '10⁷ m'], ['Our galaxy', '10²¹ m']], e: 'Physics covers about 36 powers of ten, from the inside of an atom’s nucleus to whole galaxies — and the same laws apply across them.', h: 'Each step up is many powers of ten. A human is about 1 m.' },
    uz: { p: 'Olamning har bir koʻlamini taxminiy oʻlchami bilan moslang.', pairs: [['Proton', '10⁻¹⁵ m'], ['Inson', '10⁰ m (taxminan 1 m)'], ['Yer', '10⁷ m'], ['Bizning galaktika', '10²¹ m']], e: 'Fizika atom yadrosining ichidan butun galaktikalargacha taxminan 36 daraja oʻnni qamrab oladi — va ularning hammasida bir xil qonunlar amal qiladi.', h: 'Har bir pogʻona — oʻnning koʻp darajasi. Inson taxminan 1 m.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'A student claims: "My model says this cart will travel 2.0 m." The cart travels 1.2 m in three careful repeats. What is the best conclusion?', o: ['The model is proved correct', 'The measurements must be wrong because the model is simple', 'The cart is faulty, so the result can be ignored', 'The model does not describe this situation well and needs to be improved'], e: 'Three careful repeats all disagree strongly with the prediction. The evidence wins: the model is missing something (friction, perhaps) and must be improved.', h: 'Repeated careful data versus a prediction: which one decides?', m: 'Blaming the measurement or the equipment without any evidence is how people protect a wrong idea.' },
    uz: { p: 'Oʻquvchi daʼvo qiladi: "Mening modelimga koʻra bu aravacha 2.0 m yuradi." Uchta sinchkov takrorda aravacha 1.2 m yuradi. Eng toʻgʻri xulosa qaysi?', o: ['Model toʻgʻriligi isbotlandi', 'Model oddiy boʻlgani uchun oʻlchashlar notoʻgʻri boʻlishi kerak', 'Aravacha nosoz, shuning uchun natijani eʼtiborsiz qoldirish mumkin', 'Model bu vaziyatni yaxshi tasvirlamaydi va uni yaxshilash kerak'], e: 'Uchta sinchkov takror ham bashoratdan keskin farq qiladi. Dalil gʻolib keladi: modelda nimadir yetishmaydi (balki ishqalanish) va uni yaxshilash kerak.', h: 'Takroriy sinchkov maʼlumotlar va bashorat: qaysi biri hal qiladi?', m: 'Hech qanday dalilsiz oʻlchash yoki asbobni ayblash — notoʻgʻri gʻoyani himoya qilish usuli.' },
  },
  {
    t: 'fill', a: 4, u: 'm/s', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A tortoise-shaped robot moves 2.4 m in 0.6 s, so its average speed is ___ m/s.', e: 'v = d / t = 2.4 / 0.6 = 4 m/s.', h: 'Divide the distance by the time.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Toshbaqa shaklidagi robot 0.6 s da 2.4 m yuradi, demak uning oʻrtacha tezligi ___ m/s.', e: 'v = d / t = 2.4 / 0.6 = 4 m/s.', h: 'Masofani vaqtga boʻling.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student works out how long a 4.5 km walk takes at 1.5 m/s. Which line contains the mistake?', lines: ['Distance: 4.5 km = 4500 m', 'Speed: 1.5 m/s', 'Time: t = v / d = 1.5 / 4500 s', 'Time ≈ 0.00033 s'], e: 'Time is distance divided by speed: t = d / v = 4500 / 1.5 = 3000 s (50 minutes). An answer of a third of a millisecond for a 4.5 km walk should have rung alarm bells.', h: 'Check the rearrangement. Does the answer make sense for a long walk?', m: 'Always ask whether an answer is reasonable: a walk of several kilometres takes tens of minutes, not a fraction of a second.' },
    uz: { p: 'Oʻquvchi 4.5 km piyoda yurish 1.5 m/s tezlikda qancha vaqt olishini hisoblaydi. Qaysi qatorda xato bor?', lines: ['Masofa: 4.5 km = 4500 m', 'Tezlik: 1.5 m/s', 'Vaqt: t = v / d = 1.5 / 4500 s', 'Vaqt ≈ 0.00033 s'], e: 'Vaqt — masofaning tezlikka boʻlinmasi: t = d / v = 4500 / 1.5 = 3000 s (50 daqiqa). 4.5 km yurish uchun millisekundning uchdan biri degan javob shubha uygʻotishi kerak edi.', h: 'Almashtirishni tekshiring. Javob uzoq yurish uchun mantiqlimi?', m: 'Har doim javob oqilonami deb soʻrang: bir necha kilometr yurish soniyaning bir ulushini emas, oʻnlab daqiqalarni oladi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which branch of physics would you use to explain why a metal spoon in hot tea becomes hot at the handle?', o: ['Thermodynamics', 'Optics', 'Nuclear physics', 'Acoustics'], e: 'Heat flowing along the spoon by conduction is a thermodynamics question.', h: '"Thermo" means heat.' },
    uz: { p: 'Issiq choydagi metall qoshiqning dastasi nima uchun qizishini tushuntirish uchun fizikaning qaysi boʻlimidan foydalanasiz?', o: ['Termodinamika', 'Optika', 'Yadro fizikasi', 'Akustika'], e: 'Issiqlikning qoshiq boʻylab issiqlik oʻtkazuvchanlik orqali oqishi — termodinamika masalasi.', h: '"Termo" — issiqlik degani.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If an experiment agrees with a hypothesis once, the hypothesis is proved true forever.', e: 'Agreement supports a hypothesis but never proves it: a later, more precise or different experiment could still disagree. One reliable disagreement can be enough to show it is wrong.', h: 'Can a single test cover every possible situation?' },
    uz: { p: 'Agar tajriba gipoteza bilan bir marta mos kelsa, gipoteza abadiy isbotlangan boʻladi.', e: 'Moslik gipotezani qoʻllab-quvvatlaydi, lekin hech qachon isbotlamaydi: keyingi, aniqroq yoki boshqacha tajriba baribir mos kelmasligi mumkin. Bitta ishonchli nomuvofiqlik uning notoʻgʻriligini koʻrsatish uchun yetarli boʻlishi mumkin.', h: 'Bitta sinov barcha mumkin boʻlgan vaziyatlarni qamray oladimi?' },
  },
  {
    t: 'num', a: 0.5, u: 'm/s', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: you mark a 2.0 m track on the floor and roll a toy car along it. Three stopwatch timings are 3.9 s, 4.1 s and 4.0 s. Using the mean time, what is the car’s average speed?', s: ['Mean time: (3.9 + 4.1 + 4.0) / 3 = 4.0 s', 'v = d / t = 2.0 m / 4.0 s', 'v = 0.5 m/s'], e: 'Averaging the three timings first reduces the effect of reaction-time errors; then 2.0 m ÷ 4.0 s = 0.5 m/s.', h: 'Find the mean of the three times first.', m: 'Using only one timing (for example 3.9 s) gives about 0.51 m/s: close, but the mean is the better estimate.' },
    uz: { p: 'Amaliy: polda 2.0 m lik yoʻlni belgilab, unda oʻyinchoq mashinani dumalatasiz. Sekundomer bilan uchta oʻlchash 3.9 s, 4.1 s va 4.0 s. Oʻrtacha vaqtdan foydalanib, mashinaning oʻrtacha tezligi qancha?', s: ['Oʻrtacha vaqt: (3.9 + 4.1 + 4.0) / 3 = 4.0 s', 'v = d / t = 2.0 m / 4.0 s', 'v = 0.5 m/s'], e: 'Avval uchta oʻlchashning oʻrtachasini olish reaksiya vaqti xatolarining taʼsirini kamaytiradi; soʻng 2.0 m ÷ 4.0 s = 0.5 m/s.', h: 'Avval uchta vaqtning oʻrtachasini toping.', m: 'Faqat bitta oʻlchashdan (masalan, 3.9 s) foydalanish taxminan 0.51 m/s beradi: yaqin, lekin oʻrtacha qiymat yaxshiroq baho.' },
  },
  {
    t: 'mcq', a: 2, d: 3,
    en: { p: 'Car A covers 150 m in 10 s. Car B covers 0.6 km in 50 s. Which statement is correct?', o: ['B is faster because it travels further', 'They have the same average speed', 'A is faster: 15 m/s against 12 m/s', 'You cannot compare them because the units differ'], e: 'Convert first: 0.6 km = 600 m, so B’s speed is 600 / 50 = 12 m/s; A’s is 150 / 10 = 15 m/s. A is faster.', h: 'Convert B’s distance to metres, then work out both speeds.', m: 'The distance alone does not decide which is faster; speed compares distance with time.' },
    uz: { p: 'A mashina 10 s da 150 m yuradi. B mashina 50 s da 0.6 km yuradi. Qaysi gap toʻgʻri?', o: ['B tezroq, chunki u uzoqroq yuradi', 'Ularning oʻrtacha tezligi bir xil', 'A tezroq: 15 m/s ga qarshi 12 m/s', 'Birliklar har xil boʻlgani uchun ularni solishtirib boʻlmaydi'], e: 'Avval oʻtkazing: 0.6 km = 600 m, demak B ning tezligi 600 / 50 = 12 m/s; A niki 150 / 10 = 15 m/s. A tezroq.', h: 'B ning masofasini metrga oʻtkazing, soʻng ikkala tezlikni hisoblang.', m: 'Faqat masofa qaysi biri tezroq ekanini hal qilmaydi; tezlik masofani vaqt bilan solishtiradi.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Why do physicists write relationships as equations rather than in words only?', o: ['Equations are harder to understand, which keeps physics exclusive', 'An equation makes exact, testable predictions: measure some quantities and it gives the others', 'Words cannot describe nature at all', 'Equations never need to be checked by experiment'], e: 'An equation is a compact claim that can be tested: v = d / t predicts the time for any distance and speed. If a measurement disagrees, the claim is in trouble.', h: 'What does an equation let you calculate?' },
    uz: { p: 'Nima uchun fiziklar munosabatlarni faqat soʻz bilan emas, tenglama shaklida yozadi?', o: ['Tenglamalarni tushunish qiyinroq, bu fizikani faqat tanlanganlarniki qiladi', 'Tenglama aniq va sinasa boʻladigan bashoratlar beradi: baʼzi kattaliklarni oʻlchang, u qolganlarini beradi', 'Soʻzlar tabiatni umuman tasvirlay olmaydi', 'Tenglamalarni hech qachon tajriba bilan tekshirish shart emas'], e: 'Tenglama — sinasa boʻladigan ixcham daʼvo: v = d / t istalgan masofa va tezlik uchun vaqtni bashorat qiladi. Oʻlchash mos kelmasa, daʼvo xavf ostida qoladi.', h: 'Tenglama nimani hisoblashga imkon beradi?' },
  },
  {
    t: 'num', a: 72, u: 'km/h', d: 3,
    en: { p: 'A train travels 36 km in 30 minutes. What is its average speed in km/h?', s: ['30 minutes = 0.5 h', 'v = d / t = 36 km / 0.5 h', 'v = 72 km/h'], e: 'Convert the time to hours first: 30 min = 0.5 h. Then 36 ÷ 0.5 = 72 km/h.', h: 'How many hours is 30 minutes?', m: 'Dividing 36 by 30 gives 1.2 — that is km per MINUTE, not km/h.' },
    uz: { p: 'Poyezd 30 daqiqada 36 km yuradi. Uning oʻrtacha tezligi necha km/h?', s: ['30 daqiqa = 0.5 h', 'v = d / t = 36 km / 0.5 h', 'v = 72 km/h'], e: 'Avval vaqtni soatga oʻtkazing: 30 daq = 0.5 h. Soʻng 36 ÷ 0.5 = 72 km/h.', h: '30 daqiqa necha soat?', m: '36 ni 30 ga boʻlish 1.2 beradi — bu km/h emas, DAQIQASIGA km.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Chemistry and biology both depend on physical laws such as conservation of energy.', e: 'Yes: chemical reactions and living cells all obey the laws of physics, including conservation of energy.', h: 'Do living things get to break energy conservation?' },
    uz: { p: 'Kimyo ham, biologiya ham energiyaning saqlanishi kabi fizik qonunlarga tayanadi.', e: 'Ha: kimyoviy reaksiyalar ham, tirik hujayralar ham fizika qonunlariga, jumladan energiyaning saqlanishiga boʻysunadi.', h: 'Tirik mavjudotlar energiyaning saqlanishini buza oladimi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Two teams time the same falling ball. Team A gets 0.45 s, 0.46 s, 0.44 s. Team B gets 0.30 s, 0.62 s, 0.43 s. Both means are about 0.45 s. Which result is more trustworthy, and why?', o: ['Team A: their readings agree closely, so random errors are small', 'Team B: their readings cover a wider range, so they include more possibilities', 'Both are equally trustworthy because the means are equal', 'Neither, because the means agree by accident'], e: 'Equal means can hide very different reliability. Team A’s readings are tightly grouped; Team B’s scatter shows large random errors, so their mean is far less certain.', h: 'Look at how much each team’s readings spread out.' },
    uz: { p: 'Ikki jamoa bir xil tushayotgan sharning vaqtini oʻlchaydi. A jamoa: 0.45 s, 0.46 s, 0.44 s. B jamoa: 0.30 s, 0.62 s, 0.43 s. Ikkala oʻrtacha ham taxminan 0.45 s. Qaysi natija ishonchliroq va nima uchun?', o: ['A jamoa: oʻlchashlari bir-biriga juda yaqin, demak tasodifiy xatolar kichik', 'B jamoa: oʻlchashlari kengroq oraliqni qamraydi, demak koʻproq imkoniyatni oʻz ichiga oladi', 'Ikkalasi bir xil ishonchli, chunki oʻrtachalari teng', 'Hech biri, chunki oʻrtachalar tasodifan mos keldi'], e: 'Teng oʻrtachalar juda har xil ishonchlilikni yashirishi mumkin. A jamoaning oʻlchashlari zich toʻplangan; B jamoaning tarqoqligi katta tasodifiy xatolarni koʻrsatadi, shuning uchun ularning oʻrtachasi ancha noaniq.', h: 'Har bir jamoa oʻlchashlari qanchalik tarqalganiga qarang.' },
  },
]);

export const fObserve = bank('f-observe', [
  {
    t: 'mcq', a: 3, d: 1,
    en: { p: 'Which observation is qualitative?', o: ['The rope is 2.35 m long.', 'The car took 4.2 s to stop.', 'The bottle holds 500 mL.', 'The metal feels colder than the wood.'], e: 'Only the last one describes without a measured number and unit. The rest are quantitative.', h: 'Which one has no number and unit?' },
    uz: { p: 'Qaysi kuzatish sifat kuzatishi?', o: ['Arqon uzunligi 2.35 m.', 'Mashina 4.2 s da toʻxtadi.', 'Shisha 500 mL sigʻadi.', 'Metall yogʻochdan sovuqroq tuyuladi.'], e: 'Faqat oxirgisi oʻlchangan son va birliksiz tasvirlaydi. Qolganlari miqdoriy.', h: 'Qaysi birida son va birlik yoʻq?' },
  },
  {
    t: 'num', a: 4, u: '%', d: 2,
    en: { p: 'You predicted that water would boil after 250 s. It boiled after 260 s. What is the percentage difference from the prediction?', s: ['Difference: |260 − 250| = 10 s', 'Divide by the prediction: 10 / 250 = 0.04', 'Multiply by 100%: 4%'], e: 'The difference is 10 s, which is 4% of the predicted 250 s.', h: 'Divide the difference by the predicted value.' },
    uz: { p: 'Suv 250 s dan keyin qaynaydi deb bashorat qildingiz. U 260 s dan keyin qaynadi. Bashoratdan foiz farqi qancha?', s: ['Farq: |260 − 250| = 10 s', 'Bashoratga boʻling: 10 / 250 = 0.04', '100% ga koʻpaytiring: 4%'], e: 'Farq 10 s, bu bashorat qilingan 250 s ning 4% i.', h: 'Farqni bashorat qiymatiga boʻling.' },
  },
  {
    t: 'num', a: 25, u: '%', d: 2,
    en: { p: 'A model predicts a ball will bounce to 0.80 m. It bounces to 0.60 m. What is the percentage difference from the prediction?', s: ['Difference: |0.60 − 0.80| = 0.20 m', '0.20 / 0.80 = 0.25', '25%'], e: 'The ball fell 0.20 m short of an 0.80 m prediction: 25%. That is a big miss — the model is probably missing energy losses.', h: 'Divide the difference by 0.80, not by 0.60.', m: 'Dividing by the measured value gives 33%. The comparison is always against the prediction.' },
    uz: { p: 'Model shar 0.80 m ga sakraydi deb bashorat qiladi. U 0.60 m ga sakraydi. Bashoratdan foiz farqi qancha?', s: ['Farq: |0.60 − 0.80| = 0.20 m', '0.20 / 0.80 = 0.25', '25%'], e: 'Shar 0.80 m lik bashoratga 0.20 m yetmadi: 25%. Bu katta farq — modelda energiya yoʻqotishlari hisobga olinmagan boʻlsa kerak.', h: '0.60 ga emas, 0.80 ga boʻling.', m: 'Oʻlchangan qiymatga boʻlish 33% beradi. Solishtirish har doim bashorat bilan qilinadi.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which is the best way to turn "Do plants like music?" into a testable question?', o: ['Do plants enjoy classical music more than rock?', 'Do bean plants grown with 2 hours of music a day grow taller in 3 weeks than identical plants grown in silence?', 'Is music good for nature?', 'Why do plants need music?'], e: 'The testable version names what changes (music or silence), what is measured (height after 3 weeks) and keeps everything else the same.', h: 'Look for a version that names something to change and something to measure.' },
    uz: { p: '"Oʻsimliklar musiqani yoqtiradimi?" savolini tekshirsa boʻladigan savolga aylantirishning eng yaxshi usuli qaysi?', o: ['Oʻsimliklar klassik musiqani rokdan koʻproq yoqtiradimi?', 'Kuniga 2 soat musiqa bilan oʻstirilgan loviya oʻsimliklari 3 haftada sukunatda oʻstirilgan xuddi shunday oʻsimliklardan balandroq boʻladimi?', 'Musiqa tabiat uchun foydalimi?', 'Oʻsimliklarga musiqa nima uchun kerak?'], e: 'Tekshirsa boʻladigan variant nima oʻzgarishini (musiqa yoki sukunat), nima oʻlchanishini (3 haftadan keyingi balandlik) aytadi va qolgan hamma narsani bir xil saqlaydi.', h: 'Oʻzgartiriladigan va oʻlchanadigan narsani aytadigan variantni toping.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: '"The ball bounced quite high" is a quantitative observation.', e: '"Quite high" has no number or unit, so it is qualitative. "It bounced to 0.62 m" would be quantitative.', h: 'Is there a measured number with a unit?' },
    uz: { p: '"Shar ancha baland sakradi" — miqdoriy kuzatish.', e: '"Ancha baland"da son ham, birlik ham yoʻq, demak bu sifat kuzatishi. "U 0.62 m ga sakradi" miqdoriy boʻlardi.', h: 'Birlikli oʻlchangan son bormi?' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'A prediction says: "The pendulum will take about 1.4 s per swing." Which addition makes it a stronger scientific prediction?', o: ['"…because pendulums are interesting."', '"…unless something unexpected happens."', '"…because the period depends on the 0.50 m length and gravity, not on the mass."', '"…or maybe a bit more or less, it is hard to say."'], e: 'A strong prediction gives a reason based on an idea that could be wrong. Vague escape clauses make a prediction impossible to test.', h: 'A good prediction says why, in a way that could turn out wrong.' },
    uz: { p: 'Bashorat: "Mayatnik har bir tebranishga taxminan 1.4 s sarflaydi." Qaysi qoʻshimcha uni kuchliroq ilmiy bashoratga aylantiradi?', o: ['"…chunki mayatniklar qiziqarli."', '"…agar kutilmagan narsa yuz bermasa."', '"…chunki davr massaga emas, 0.50 m uzunlik va gravitatsiyaga bogʻliq."', '"…yoki balki biroz koʻp yoki kam, aytish qiyin."'], e: 'Kuchli bashorat notoʻgʻri chiqishi mumkin boʻlgan gʻoyaga asoslangan sabab keltiradi. Noaniq qochish yoʻllari bashoratni sinab boʻlmaydigan qiladi.', h: 'Yaxshi bashorat nima uchunligini notoʻgʻri chiqishi mumkin boʻlgan tarzda aytadi.' },
  },
  {
    t: 'num', a: 2.4, u: 'm', d: 3,
    en: { p: 'A student predicted a 3.0 m jump and says the result was "20% below the prediction". How far did the jump actually go?', s: ['20% of 3.0 m = 0.20 × 3.0 = 0.6 m', 'Below the prediction: 3.0 − 0.6', 'Measured = 2.4 m'], e: 'The difference is 20% of the prediction, 0.6 m, and the result was below it: 3.0 − 0.6 = 2.4 m.', h: 'Find 20% of the predicted value first.' },
    uz: { p: 'Oʻquvchi 3.0 m sakrashni bashorat qilgan va natija "bashoratdan 20% past" boʻlganini aytadi. Sakrash aslida qancha boʻldi?', s: ['3.0 m ning 20% i = 0.20 × 3.0 = 0.6 m', 'Bashoratdan past: 3.0 − 0.6', 'Oʻlchangan = 2.4 m'], e: 'Farq bashoratning 20% i, ya’ni 0.6 m, natija esa undan past: 3.0 − 0.6 = 2.4 m.', h: 'Avval bashorat qiymatining 20% ini toping.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each statement to what kind it is.', pairs: [['The ice cube melted in 6 min 20 s', 'Quantitative observation'], ['The ice cube looked cloudy', 'Qualitative observation'], ['Does salt make ice melt faster?', 'Testable question'], ['Salted ice will melt in under 4 minutes', 'Prediction']], e: 'Measured numbers are quantitative, descriptions are qualitative, a question names something to test, and a prediction states the expected result in advance.', h: 'Which one is about the future?' },
    uz: { p: 'Har bir gapni turiga moslang.', pairs: [['Muz boʻlagi 6 daq 20 s da eridi', 'Miqdoriy kuzatish'], ['Muz boʻlagi xira koʻrinardi', 'Sifat kuzatishi'], ['Tuz muzni tezroq eritadimi?', 'Tekshirsa boʻladigan savol'], ['Tuzlangan muz 4 daqiqadan kamroqda eriydi', 'Bashorat']], e: 'Oʻlchangan sonlar — miqdoriy, tasvirlar — sifat, savol sinaladigan narsani aytadi, bashorat esa kutilgan natijani oldindan bildiradi.', h: 'Qaysi biri kelajak haqida?' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student checks a prediction of 50 s against a measured 45 s. Which line is wrong?', lines: ['Difference: |45 − 50| = 5 s', 'Percentage: 5 / 45 × 100% ≈ 11%', 'The prediction was about 10% too high', 'Conclusion: reasonably close; repeat to be sure'], e: 'The percentage must be found by dividing by the prediction: 5 / 50 × 100% = 10%. Dividing by the measured value gives 11%, which is why line 3 does not match line 2.', h: 'What should the difference be divided by?' },
    uz: { p: 'Oʻquvchi 50 s lik bashoratni oʻlchangan 45 s bilan tekshiradi. Qaysi qator notoʻgʻri?', lines: ['Farq: |45 − 50| = 5 s', 'Foiz: 5 / 45 × 100% ≈ 11%', 'Bashorat taxminan 10% ga yuqori edi', 'Xulosa: ancha yaqin; ishonch uchun takrorlang'], e: 'Foizni bashoratga boʻlib topish kerak: 5 / 50 × 100% = 10%. Oʻlchangan qiymatga boʻlish 11% beradi, shuning uchun 3-qator 2-qatorga mos kelmaydi.', h: 'Farq nimaga boʻlinishi kerak?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An observation made with an instrument, such as a thermometer reading, still counts as an observation.', e: 'Yes. Instruments extend our senses and make observations quantitative and more reliable.', h: 'Do observations have to use bare senses only?' },
    uz: { p: 'Asbob yordamida qilingan kuzatish, masalan termometr koʻrsatkichi, baribir kuzatish hisoblanadi.', e: 'Ha. Asboblar sezgilarimizni kengaytiradi va kuzatishlarni miqdoriy hamda ishonchliroq qiladi.', h: 'Kuzatishlar faqat sezgi aʼzolari bilan qilinishi shartmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why should you write a prediction down before an experiment?', o: ['So the result cannot quietly change what you claim you expected', 'Because teachers like neat notebooks', 'Because predictions written later are always wrong', 'So that you do not need to repeat the experiment'], e: 'Once you see a result it is very easy to remember having "expected" it. A written prediction is fixed, so the test is honest.', h: 'What could the result do to your memory of what you expected?' },
    uz: { p: 'Nima uchun bashoratni tajribadan oldin yozib qoʻyish kerak?', o: ['Natija siz kutganingizni daʼvo qiladigan narsani sezdirmay oʻzgartira olmasligi uchun', 'Chunki oʻqituvchilar toza daftarni yoqtiradi', 'Chunki keyin yozilgan bashoratlar doimo notoʻgʻri', 'Tajribani takrorlash kerak boʻlmasligi uchun'], e: 'Natijani koʻrgach, uni "kutgan edim" deb eslash juda oson. Yozilgan bashorat oʻzgarmaydi, shuning uchun sinov halol boʻladi.', h: 'Natija siz kutgan narsa haqidagi xotirangizga nima qilishi mumkin?' },
  },
  {
    t: 'num', a: 3.2, u: '%', d: 3, practical: true, tol: 0.04,
    en: { p: 'Practical: you predict that a mug of water will cool from 80 °C to 60 °C in 620 s. You record the temperature with a thermometer and stopwatch: it reaches 60 °C after 640 s. What is the percentage difference from your prediction, to 2 significant figures?', s: ['Difference: |640 − 620| = 20 s', '20 / 620 = 0.0323', '× 100% ≈ 3.2%'], e: 'The cooling took 20 s longer than predicted: 20 / 620 × 100% ≈ 3.2%. That is close agreement for a home experiment.', h: 'Divide the time difference by the predicted time (620 s).' },
    uz: { p: 'Amaliy: krujkadagi suv 80 °C dan 60 °C gacha 620 s da soviydi deb bashorat qilasiz. Termometr va sekundomer bilan qayd etasiz: u 640 s dan keyin 60 °C ga yetadi. Bashoratingizdan foiz farqi qancha (2 ta qiymatli raqam bilan)?', s: ['Farq: |640 − 620| = 20 s', '20 / 620 = 0.0323', '× 100% ≈ 3.2%'], e: 'Sovish bashoratdan 20 s uzoqroq davom etdi: 20 / 620 × 100% ≈ 3.2%. Uy tajribasi uchun bu yaxshi moslik.', h: 'Vaqt farqini bashorat qilingan vaqtga (620 s) boʻling.' },
  },
  {
    t: 'mcq', a: 3, d: 3,
    en: { p: 'A prediction differs from the measurement by 30%. What should you do next?', o: ['Change the measured value so it matches better', 'Declare the experiment a failure and stop', 'Ignore it because 30% is not that much', 'Check the measurement and the method, repeat it, and if it holds, rethink the idea behind the prediction'], e: 'A large difference is information. First make sure the measurement is sound; if it is, the idea needs revising — that is how models improve.', h: 'A big difference is a clue, not a disaster.', m: 'Changing data is never acceptable.' },
    uz: { p: 'Bashorat oʻlchashdan 30% farq qiladi. Keyin nima qilish kerak?', o: ['Yaxshiroq mos kelishi uchun oʻlchangan qiymatni oʻzgartirish', 'Tajribani muvaffaqiyatsiz deb eʼlon qilib, toʻxtash', '30% unchalik koʻp emas, shuning uchun eʼtibor bermaslik', 'Oʻlchash va usulni tekshirish, takrorlash va natija tasdiqlansa, bashorat ortidagi gʻoyani qayta oʻylash'], e: 'Katta farq — bu maʼlumot. Avval oʻlchash toʻgʻriligiga ishonch hosil qiling; agar toʻgʻri boʻlsa, gʻoyani qayta koʻrib chiqish kerak — modellar shunday yaxshilanadi.', h: 'Katta farq — falokat emas, ishora.', m: 'Maʼlumotlarni oʻzgartirish hech qachon mumkin emas.' },
  },
  {
    t: 'fill', a: 10, u: '%', d: 2,
    en: { p: 'Complete the sentence.', sen: 'Predicted 1.50 s, measured 1.65 s: the percentage difference is ___ %.', e: '|1.65 − 1.50| = 0.15 s; 0.15 / 1.50 × 100% = 10%.', h: 'Difference ÷ prediction × 100.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bashorat 1.50 s, oʻlchangan 1.65 s: foiz farqi ___ %.', e: '|1.65 − 1.50| = 0.15 s; 0.15 / 1.50 × 100% = 10%.', h: 'Farq ÷ bashorat × 100.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which question is NOT testable as written?', o: ['Does a longer string make a pendulum swing more slowly?', 'Is it better to use a red or a blue ball?', 'Does tyre pressure change how far a bicycle rolls?', 'Does a thicker wire let more current through at 3 V?'], e: '"Better" is not defined, so there is nothing to measure. The others each name something to change and something to measure.', h: 'Which question has no measurable outcome?' },
    uz: { p: 'Qaysi savol yozilgan shaklida tekshirib boʻlmaydigan?', o: ['Uzunroq ip mayatnikni sekinroq tebrantiradimi?', 'Qizil yoki koʻk shardan foydalanish yaxshiroqmi?', 'Shina bosimi velosiped qancha masofa dumalashini oʻzgartiradimi?', 'Qalinroq sim 3 V da koʻproq tok oʻtkazadimi?'], e: '"Yaxshiroq" aniqlanmagan, demak oʻlchanadigan narsa yoʻq. Qolganlarining har biri oʻzgartiriladigan va oʻlchanadigan narsani aytadi.', h: 'Qaysi savolning oʻlchanadigan natijasi yoʻq?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order these from the vaguest to the most testable.', items: ['Why is the sky like that?', 'Why is the sky blue?', 'Does the sky look bluer at noon than at sunset?', 'Does the measured blue-to-red light ratio of the sky fall between noon and sunset?'], e: 'Each version narrows the question until it names something that can be measured and compared.', h: 'The most testable one mentions a measurement.' },
    uz: { p: 'Ularni eng noaniqdan eng tekshirsa boʻladiganigacha tartiblang.', items: ['Osmon nima uchun shunday?', 'Osmon nima uchun koʻk?', 'Osmon tushda quyosh botishiga qaraganda koʻkroq koʻrinadimi?', 'Osmonning oʻlchangan koʻk va qizil yorugʻlik nisbati tushdan quyosh botishigacha kamayadimi?'], e: 'Har bir variant savolni toraytirib, oʻlchab solishtirsa boʻladigan narsani aytadigan holga keltiradi.', h: 'Eng tekshirsa boʻladigani oʻlchashni tilga oladi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If the measured value is larger than the prediction, the percentage difference is negative.', e: 'The formula uses the absolute value |measured − predicted|, so the percentage difference is never negative. Say separately whether the result was above or below.', h: 'Look at the vertical bars in the formula.' },
    uz: { p: 'Agar oʻlchangan qiymat bashoratdan katta boʻlsa, foiz farqi manfiy boʻladi.', e: 'Formulada modul |oʻlchangan − bashorat| ishlatiladi, shuning uchun foiz farqi hech qachon manfiy boʻlmaydi. Natija yuqori yoki past boʻlganini alohida ayting.', h: 'Formuladagi vertikal chiziqlarga qarang.' },
  },
  {
    t: 'mcq', a: 2, d: 3,
    en: { p: 'Two predictions for a ramp time are tested. Prediction A: 2.0 s; Prediction B: 2.6 s. The measured time is 2.3 s. Which statement is correct?', o: ['A is better: it is closer in percentage', 'B is better: it is closer in percentage', 'Both are 0.3 s away, but A’s percentage difference (15%) is larger than B’s (about 11.5%)', 'They cannot be compared'], e: 'Both miss by 0.3 s. Dividing by each prediction: 0.3 / 2.0 = 15% and 0.3 / 2.6 ≈ 11.5%. Equal absolute errors can give different percentages.', h: 'Work out each percentage difference with its own prediction as the reference.' },
    uz: { p: 'Qiyalik vaqti uchun ikki bashorat sinaladi. A bashorat: 2.0 s; B bashorat: 2.6 s. Oʻlchangan vaqt 2.3 s. Qaysi gap toʻgʻri?', o: ['A yaxshiroq: foizda yaqinroq', 'B yaxshiroq: foizda yaqinroq', 'Ikkalasi ham 0.3 s farq qiladi, lekin A ning foiz farqi (15%) B nikidan (taxminan 11.5%) katta', 'Ularni solishtirib boʻlmaydi'], e: 'Ikkalasi ham 0.3 s ga adashgan. Har bir bashoratga boʻlsak: 0.3 / 2.0 = 15% va 0.3 / 2.6 ≈ 11.5%. Teng mutlaq xatolar har xil foiz berishi mumkin.', h: 'Har bir foiz farqini oʻz bashorati asosida hisoblang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What turns an observation into the start of an investigation?', o: ['Asking a question about it that can be tested', 'Writing it in capital letters', 'Repeating it to a friend', 'Waiting for it to happen again'], e: 'An investigation starts when the observation leads to a testable question.', h: 'What comes after noticing something?' },
    uz: { p: 'Kuzatishni tadqiqot boshlanishiga nima aylantiradi?', o: ['U haqida tekshirsa boʻladigan savol berish', 'Uni bosh harflar bilan yozish', 'Uni doʻstga takrorlab aytish', 'Uning yana sodir boʻlishini kutish'], e: 'Kuzatish tekshirsa boʻladigan savolga olib kelganda tadqiqot boshlanadi.', h: 'Biror narsani payqagandan keyin nima keladi?' },
  },
  {
    t: 'num', a: 1.25, u: 's', d: 3, tol: 0.01,
    en: { p: 'A ball took 1.30 s to roll down a ramp, which your report says is "4% above the prediction". What was the predicted time?', s: ['Measured = prediction × (1 + 0.04)', 'Prediction = 1.30 s / 1.04', 'Prediction = 1.25 s'], e: 'The 4% is measured from the prediction, so measured = 1.04 × prediction, and prediction = 1.30 / 1.04 = 1.25 s.', h: 'The measurement is 104% of the prediction.' },
    uz: { p: 'Shar qiyalikdan 1.30 s da dumalab tushdi va hisobotingizda bu "bashoratdan 4% yuqori" deyilgan. Bashorat qilingan vaqt qancha edi?', s: ['Oʻlchangan = bashorat × (1 + 0.04)', 'Bashorat = 1.30 s / 1.04', 'Bashorat = 1.25 s'], e: '4% bashoratdan hisoblanadi, demak oʻlchangan = 1.04 × bashorat va bashorat = 1.30 / 1.04 = 1.25 s.', h: 'Oʻlchash bashoratning 104% i.' },
  },
]);

export const fHypothesis = bank('f-hypothesis', [
  {
    t: 'mcq', a: 1, d: 1,
    en: { p: 'In an experiment on how the length of a pendulum affects its period, what is the dependent variable?', o: ['The length', 'The period', 'The mass of the bob', 'The release angle'], e: 'The period is what you measure; it depends on the length you choose.', h: 'Which quantity do you record after choosing the others?' },
    uz: { p: 'Mayatnik uzunligi uning davriga qanday taʼsir qilishini oʻrganuvchi tajribada bogʻliq oʻzgaruvchi qaysi?', o: ['Uzunlik', 'Davr', 'Yuk massasi', 'Qoʻyib yuborish burchagi'], e: 'Davr — siz oʻlchaydigan narsa; u siz tanlagan uzunlikka bogʻliq.', h: 'Qolganlarini tanlagandan keyin qaysi kattalikni qayd etasiz?' },
  },
  {
    t: 'mcq', a: 2, d: 1,
    en: { p: 'Same pendulum experiment. Which is a control variable?', o: ['The length', 'The period', 'The mass of the bob', 'The number of the trial'], e: 'The mass is kept the same so that it cannot be the cause of any change in the period.', h: 'Which quantity must stay fixed while the length changes?' },
    uz: { p: 'Oʻsha mayatnik tajribasi. Qaysi biri nazorat oʻzgaruvchisi?', o: ['Uzunlik', 'Davr', 'Yuk massasi', 'Sinov raqami'], e: 'Massa bir xil saqlanadi, shunda u davrdagi oʻzgarishga sabab boʻla olmaydi.', h: 'Uzunlik oʻzgarayotganda qaysi kattalik oʻzgarmasligi kerak?' },
  },
  {
    t: 'num', a: 2.03, u: 's', d: 2, tol: 0.005,
    en: { p: 'Four timings of one swing are 2.05 s, 1.98 s, 2.06 s and 2.03 s. What is the mean?', s: ['Sum: 2.05 + 1.98 + 2.06 + 2.03 = 8.12 s', 'Divide by 4: 8.12 / 4', 'Mean = 2.03 s'], e: 'The mean is the sum of the readings divided by how many there are: 8.12 / 4 = 2.03 s.', h: 'Add all four, then divide by 4.' },
    uz: { p: 'Bitta tebranishning toʻrtta oʻlchovi 2.05 s, 1.98 s, 2.06 s va 2.03 s. Oʻrtacha qiymat qancha?', s: ['Yigʻindi: 2.05 + 1.98 + 2.06 + 2.03 = 8.12 s', '4 ga boʻling: 8.12 / 4', 'Oʻrtacha = 2.03 s'], e: 'Oʻrtacha — oʻlchashlar yigʻindisining ularning soniga boʻlinmasi: 8.12 / 4 = 2.03 s.', h: 'Toʻrttasini qoʻshing, soʻng 4 ga boʻling.' },
  },
  {
    t: 'num', a: 1.52, u: 's', d: 3, tol: 0.005,
    en: { p: 'Readings of a ramp time: 1.52 s, 1.49 s, 2.40 s, 1.55 s. The student wrote that during the 2.40 s run the car hit the wall. What is the mean of the valid readings?', s: ['Leave out 2.40 s: there is a known reason it is wrong', 'Sum of the others: 1.52 + 1.49 + 1.55 = 4.56 s', 'Mean = 4.56 / 3 = 1.52 s'], e: 'A reading may be left out only when you know it was a mistake — here the car hit the wall. The mean of the other three is 1.52 s.', h: 'Is there a reading with a recorded reason to exclude it?', m: 'Including the bad reading gives 1.74 s, pulled up by one faulty run.' },
    uz: { p: 'Qiyalik vaqti oʻlchovlari: 1.52 s, 1.49 s, 2.40 s, 1.55 s. Oʻquvchi 2.40 s lik sinovda mashina devorga urilganini yozib qoʻygan. Yaroqli oʻlchashlarning oʻrtachasi qancha?', s: ['2.40 s ni chiqarib tashlang: uning notoʻgʻriligining maʼlum sababi bor', 'Qolganlarining yigʻindisi: 1.52 + 1.49 + 1.55 = 4.56 s', 'Oʻrtacha = 4.56 / 3 = 1.52 s'], e: 'Oʻlchashni faqat xato ekanini bilganingizda chiqarib tashlash mumkin — bu yerda mashina devorga urilgan. Qolgan uchtasining oʻrtachasi 1.52 s.', h: 'Chiqarib tashlash sababi yozilgan oʻlchash bormi?', m: 'Notoʻgʻri oʻlchashni qoʻshish 1.74 s beradi — bitta nosoz sinov uni yuqoriga tortadi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'You may delete a reading just because it is far from the others.', e: 'Not without a reason. An unusual reading may be telling you something real. Leave it out only if you know it was a mistake (a misread scale, a timer started late) — and say so.', h: 'Is "it looks odd" a reason, or a suspicion?' },
    uz: { p: 'Oʻlchash boshqalaridan uzoq boʻlgani uchungina uni oʻchirib tashlash mumkin.', e: 'Sababsiz mumkin emas. Gʻayrioddiy oʻlchash haqiqiy narsani koʻrsatayotgan boʻlishi mumkin. Uni faqat xato ekanini bilsangiz (shkala notoʻgʻri oʻqilgan, taymer kech ishga tushirilgan) chiqarib tashlang — va buni ayting.', h: '"Gʻalati koʻrinadi" — sababmi yoki shubhami?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which hypothesis is falsifiable?', o: ['Adding salt to water raises its boiling point by at least 1 °C for every 50 g per litre', 'Invisible forces we can never detect make water boil', 'Water boils when it is ready', 'Boiling is mysterious'], e: 'The first makes a numerical prediction that a thermometer could show to be wrong. The others cannot be tested.', h: 'Which statement could a measurement contradict?' },
    uz: { p: 'Qaysi gipotezani rad etish mumkin?', o: ['Suvga tuz qoʻshish uning qaynash haroratini har litrga 50 g uchun kamida 1 °C ga oshiradi', 'Biz hech qachon aniqlay olmaydigan koʻrinmas kuchlar suvni qaynatadi', 'Suv tayyor boʻlganda qaynaydi', 'Qaynash sirli hodisa'], e: 'Birinchisi termometr notoʻgʻriligini koʻrsata oladigan sonli bashorat qiladi. Qolganlarini sinab boʻlmaydi.', h: 'Qaysi gapga oʻlchash zid kelishi mumkin?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A student tests whether the temperature of water changes how fast sugar dissolves. Match each item to its role.', pairs: [['Water temperature', 'Independent variable'], ['Time for the sugar to dissolve', 'Dependent variable'], ['Mass of sugar used', 'Control variable'], ['Volume of water', 'Control variable too']], e: 'The temperature is changed on purpose; the dissolving time is measured; the sugar mass and water volume are both kept the same.', h: 'There can be several control variables.' },
    uz: { p: 'Oʻquvchi suv harorati shakar erish tezligini oʻzgartiradimi, sinaydi. Har birini vazifasiga moslang.', pairs: [['Suv harorati', 'Mustaqil oʻzgaruvchi'], ['Shakarning erish vaqti', 'Bogʻliq oʻzgaruvchi'], ['Ishlatilgan shakar massasi', 'Nazorat oʻzgaruvchisi'], ['Suv hajmi', 'Bu ham nazorat oʻzgaruvchisi']], e: 'Harorat ataylab oʻzgartiriladi; erish vaqti oʻlchanadi; shakar massasi va suv hajmi ikkalasi ham bir xil saqlanadi.', h: 'Nazorat oʻzgaruvchilari bir nechta boʻlishi mumkin.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'Why do scientists repeat each measurement several times?', o: ['To make the experiment take longer', 'Because the first reading is always wrong', 'To get exactly the same number every time', 'To reduce the effect of random scatter and see whether differences are real'], e: 'Repeats reveal how much readings scatter. Their mean is a better estimate, and comparing scatter with differences shows whether a change is real or just noise.', h: 'What does a set of repeats tell you that one reading cannot?' },
    uz: { p: 'Nima uchun olimlar har bir oʻlchashni bir necha marta takrorlaydi?', o: ['Tajriba uzoqroq davom etishi uchun', 'Chunki birinchi oʻlchash doimo notoʻgʻri', 'Har safar aynan bir xil son olish uchun', 'Tasodifiy tarqoqlik taʼsirini kamaytirish va farqlar haqiqiymi, koʻrish uchun'], e: 'Takrorlar oʻlchashlar qanchalik tarqalishini koʻrsatadi. Ularning oʻrtachasi yaxshiroq baho, tarqoqlikni farqlar bilan solishtirish esa oʻzgarish haqiqiymi yoki shovqinmi, koʻrsatadi.', h: 'Takrorlar toʻplami bitta oʻlchash aytolmaydigan nimani aytadi?' },
  },
  {
    t: 'mcq', a: 1, d: 3,
    en: { p: 'With a 1.0 m ramp the mean roll time is 1.40 s (readings range 1.37–1.43 s). With a 1.2 m ramp it is 1.42 s (range 1.38–1.46 s). What can you conclude?', o: ['The longer ramp clearly takes longer', 'The difference is smaller than the scatter, so this data cannot show a real difference', 'The shorter ramp is definitely faster', 'The experiment proves ramp length does not matter at all'], e: 'The means differ by 0.02 s, but each set of readings spreads over about 0.06–0.08 s and the ranges overlap. The data cannot tell a real difference from noise. More precise timing would be needed.', h: 'Compare the difference between the means with the spread of the readings.', m: 'Overlapping ranges do not prove there is no effect either — only that this data cannot detect one.' },
    uz: { p: '1.0 m lik qiyalikda oʻrtacha dumalash vaqti 1.40 s (oʻlchashlar 1.37–1.43 s oraligʻida). 1.2 m lik qiyalikda — 1.42 s (oraliq 1.38–1.46 s). Qanday xulosa qilish mumkin?', o: ['Uzunroq qiyalik aniq koʻproq vaqt oladi', 'Farq tarqoqlikdan kichik, shuning uchun bu maʼlumotlar haqiqiy farqni koʻrsata olmaydi', 'Qisqaroq qiyalik albatta tezroq', 'Tajriba qiyalik uzunligi umuman ahamiyatsiz ekanini isbotlaydi'], e: 'Oʻrtachalar 0.02 s ga farq qiladi, lekin har bir oʻlchashlar toʻplami taxminan 0.06–0.08 s ga tarqalgan va oraliqlar ustma-ust tushadi. Maʼlumotlar haqiqiy farqni shovqindan ajrata olmaydi. Aniqroq vaqt oʻlchash kerak boʻladi.', h: 'Oʻrtachalar orasidagi farqni oʻlchashlar tarqoqligi bilan solishtiring.', m: 'Oraliqlarning ustma-ust tushishi taʼsir yoʻqligini ham isbotlamaydi — faqat bu maʼlumotlar uni aniqlay olmasligini bildiradi.' },
  },
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A plan to test "Bigger parachutes fall more slowly". Which line breaks the fair test?', lines: ['Independent variable: parachute area (400, 900 and 1600 cm²)', 'Dependent variable: time to fall 2.0 m', 'Use a heavier load on the biggest parachute so it does not drift', 'Repeat each drop three times and take the mean'], e: 'Changing the load as well as the area means two variables change at once. The load must be a control variable.', h: 'Which line changes a second variable?' },
    uz: { p: '"Kattaroq parashyutlar sekinroq tushadi" gipotezasini sinash rejasi. Qaysi qator adolatli sinovni buzadi?', lines: ['Mustaqil oʻzgaruvchi: parashyut yuzasi (400, 900 va 1600 cm²)', 'Bogʻliq oʻzgaruvchi: 2.0 m tushish vaqti', 'Eng katta parashyutga uchib ketmasligi uchun ogʻirroq yuk osish', 'Har bir tashlashni uch marta takrorlab, oʻrtachasini olish'], e: 'Yuza bilan birga yukni ham oʻzgartirish bir vaqtda ikki oʻzgaruvchi oʻzgarishini bildiradi. Yuk nazorat oʻzgaruvchisi boʻlishi kerak.', h: 'Qaysi qator ikkinchi oʻzgaruvchini oʻzgartiradi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A result that shows a hypothesis to be wrong is still a useful result.', e: 'Yes. Ruling out a wrong idea is progress: it narrows down what the right explanation can be.', h: 'Did the experiment teach you something?' },
    uz: { p: 'Gipoteza notoʻgʻri ekanini koʻrsatgan natija ham foydali natija.', e: 'Ha. Notoʻgʻri gʻoyani rad etish — bu oldinga qadam: u toʻgʻri tushuntirish qanday boʻlishi mumkinligini toraytiradi.', h: 'Tajriba sizga biror narsa oʻrgatdimi?' },
  },
  {
    t: 'num', a: 0.04, u: 's', d: 3, tol: 0.01,
    en: { p: 'Timings: 1.42 s, 1.38 s, 1.46 s, 1.40 s. A simple estimate of the uncertainty is half the range. What is it?', s: ['Range = largest − smallest = 1.46 − 1.38 = 0.08 s', 'Half the range = 0.08 / 2', 'Uncertainty ≈ 0.04 s'], e: 'Half the range gives a quick estimate of how far readings scatter from the mean: ±0.04 s.', h: 'Find the largest and smallest readings.' },
    uz: { p: 'Oʻlchashlar: 1.42 s, 1.38 s, 1.46 s, 1.40 s. Noaniqlikni oddiy baholash — oraliqning yarmi. U qancha?', s: ['Oraliq = eng katta − eng kichik = 1.46 − 1.38 = 0.08 s', 'Oraliqning yarmi = 0.08 / 2', 'Noaniqlik ≈ 0.04 s'], e: 'Oraliqning yarmi oʻlchashlar oʻrtachadan qanchalik tarqalishini tez baholaydi: ±0.04 s.', h: 'Eng katta va eng kichik oʻlchashlarni toping.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order the steps for testing whether string length changes a pendulum’s period.', items: ['Write the hypothesis and the prediction', 'Fix the bob mass and the release angle', 'Set the first length and time 10 swings, three times', 'Repeat for four more lengths', 'Work out the mean period for each length and look for a pattern'], e: 'Plan first, fix the controls, then measure systematically with repeats, and only then analyse.', h: 'Decide the controls before you start measuring.' },
    uz: { p: 'Ip uzunligi mayatnik davrini oʻzgartiradimi, sinash bosqichlarini tartiblang.', items: ['Gipoteza va bashoratni yozish', 'Yuk massasi va qoʻyib yuborish burchagini belgilash', 'Birinchi uzunlikni oʻrnatib, 10 tebranishni uch marta oʻlchash', 'Yana toʻrtta uzunlik uchun takrorlash', 'Har bir uzunlik uchun oʻrtacha davrni topib, qonuniyat izlash'], e: 'Avval reja, keyin nazorat oʻzgaruvchilarini belgilash, soʻng takrorlar bilan tizimli oʻlchash va faqat shundan keyin tahlil.', h: 'Oʻlchashni boshlashdan oldin nazorat oʻzgaruvchilarini hal qiling.' },
  },
  {
    t: 'num', a: 1.42, u: 's', d: 3, practical: true, tol: 0.01,
    en: { p: 'Practical: you time 10 full swings of a pendulum three times and get 14.3 s, 14.1 s and 14.2 s. What is the period of ONE swing, from the mean?', s: ['Mean for 10 swings: (14.3 + 14.1 + 14.2) / 3 = 14.2 s', 'One swing: 14.2 s / 10', 'Period = 1.42 s'], e: 'Timing 10 swings and dividing by 10 makes your reaction-time error ten times smaller per swing. The mean of the three runs is 14.2 s, so one swing takes 1.42 s.', h: 'Find the mean time for 10 swings, then divide by 10.', m: '14.2 s is the time for 10 swings, not for one.' },
    uz: { p: 'Amaliy: mayatnikning 10 ta toʻliq tebranishini uch marta oʻlchab, 14.3 s, 14.1 s va 14.2 s oldingiz. Oʻrtachadan foydalanib, BITTA tebranish davri qancha?', s: ['10 tebranish uchun oʻrtacha: (14.3 + 14.1 + 14.2) / 3 = 14.2 s', 'Bitta tebranish: 14.2 s / 10', 'Davr = 1.42 s'], e: '10 tebranishni oʻlchab, 10 ga boʻlish har bir tebranishga toʻgʻri keladigan reaksiya vaqti xatosini oʻn baravar kamaytiradi. Uchta sinov oʻrtachasi 14.2 s, demak bitta tebranish 1.42 s davom etadi.', h: '10 tebranish uchun oʻrtacha vaqtni toping, soʻng 10 ga boʻling.', m: '14.2 s — bitta emas, 10 ta tebranish vaqti.' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'Why is it better to time 10 swings and divide by 10 than to time one swing?', o: ['Pendulums swing differently at the start', 'It makes the pendulum swing faster', 'The same reaction-time error is shared over 10 swings, so the error per swing is 10 times smaller', 'It gives the period of 10 pendulums'], e: 'Your reaction time adds roughly the same error (about 0.1–0.2 s) whether you time one swing or ten. Spread over ten swings, its effect on each swing is ten times smaller.', h: 'Does your reaction-time error grow with the number of swings?' },
    uz: { p: 'Nima uchun bitta tebranishni emas, 10 ta tebranishni oʻlchab, 10 ga boʻlgan yaxshiroq?', o: ['Mayatniklar boshida boshqacha tebranadi', 'Bu mayatnikni tezroq tebrantiradi', 'Oʻsha reaksiya vaqti xatosi 10 tebranishga taqsimlanadi, shuning uchun bitta tebranishdagi xato 10 baravar kichik', 'Bu 10 ta mayatnikning davrini beradi'], e: 'Reaksiya vaqtingiz bitta yoki oʻnta tebranishni oʻlchasangiz ham taxminan bir xil xato (0.1–0.2 s atrofida) qoʻshadi. Oʻnta tebranishga taqsimlanganda uning har bir tebranishga taʼsiri oʻn baravar kamayadi.', h: 'Reaksiya vaqti xatosi tebranishlar soni bilan oʻsadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A survey finds that students who sleep more get higher marks. A student concludes: "Sleeping more makes you cleverer." What is the main weakness?', o: ['Other variables (for example, home study time) were not controlled, so the link may not be cause and effect', 'The survey used too many students', 'Sleep cannot be measured', 'Marks are not a quantity'], e: 'A correlation alone does not show cause. Without controlling other variables, something else could explain both — a fair experiment would change one thing on purpose.', h: 'Was anything deliberately changed while everything else was kept the same?' },
    uz: { p: 'Soʻrovnoma koʻproq uxlaydigan oʻquvchilar yuqoriroq baho olishini koʻrsatadi. Oʻquvchi xulosa qiladi: "Koʻproq uxlash aqlliroq qiladi." Asosiy zaiflik nimada?', o: ['Boshqa oʻzgaruvchilar (masalan, uyda oʻqish vaqti) nazorat qilinmagan, shuning uchun bogʻliqlik sabab-oqibat boʻlmasligi mumkin', 'Soʻrovnomada juda koʻp oʻquvchi qatnashgan', 'Uyquni oʻlchab boʻlmaydi', 'Baholar kattalik emas'], e: 'Faqat korrelyatsiya sababni koʻrsatmaydi. Boshqa oʻzgaruvchilar nazorat qilinmasa, ikkalasini ham boshqa narsa tushuntirishi mumkin — adolatli tajriba bitta narsani ataylab oʻzgartiradi.', h: 'Qolgan hamma narsa bir xil saqlangan holda biror narsa ataylab oʻzgartirildimi?' },
  },
  {
    t: 'fill', a: 3, d: 1,
    en: { p: 'Complete the sentence.', sen: 'Readings 4 s, 2 s and 3 s have a mean of ___ s.', e: '(4 + 2 + 3) / 3 = 9 / 3 = 3 s.', h: 'Add them and divide by how many there are.' },
    uz: { p: 'Gapni toʻldiring.', sen: '4 s, 2 s va 3 s oʻlchashlarining oʻrtachasi ___ s.', e: '(4 + 2 + 3) / 3 = 9 / 3 = 3 s.', h: 'Qoʻshing va ularning soniga boʻling.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'A hypothesis predicted that doubling the bob mass would lengthen the period. The periods were 1.42 s, 1.41 s and 1.42 s for 50 g, 100 g and 200 g. What does this show?', o: ['The hypothesis is supported', 'The experiment failed', 'Mass shortens the period', 'The hypothesis is not supported: mass made no measurable difference'], e: 'The periods agree within about 0.01 s across a fourfold change in mass. The predicted lengthening did not happen.', h: 'Did the period change when the mass changed?' },
    uz: { p: 'Gipoteza yuk massasini ikki baravar oshirish davrni uzaytiradi deb bashorat qilgan. 50 g, 100 g va 200 g uchun davrlar 1.42 s, 1.41 s va 1.42 s. Bu nimani koʻrsatadi?', o: ['Gipoteza qoʻllab-quvvatlandi', 'Tajriba muvaffaqiyatsiz boʻldi', 'Massa davrni qisqartiradi', 'Gipoteza qoʻllab-quvvatlanmadi: massa oʻlchanadigan farq bermadi'], e: 'Massa toʻrt baravar oʻzgarganda davrlar taxminan 0.01 s aniqlikda mos keladi. Bashorat qilingan uzayish yuz bermadi.', h: 'Massa oʻzgarganda davr oʻzgardimi?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'In a fair test you change as many variables as possible at once to save time.', e: 'No: a fair test changes one variable at a time and controls the rest, otherwise you cannot tell what caused a change.', h: 'How would you know which change mattered?' },
    uz: { p: 'Adolatli sinovda vaqtni tejash uchun iloji boricha koʻp oʻzgaruvchini birdaniga oʻzgartirasiz.', e: 'Yoʻq: adolatli sinov bir vaqtda bitta oʻzgaruvchini oʻzgartiradi va qolganlarini nazorat qiladi, aks holda oʻzgarishga nima sabab boʻlganini bilib boʻlmaydi.', h: 'Qaysi oʻzgarish taʼsir qilganini qanday bilasiz?' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which is the clearest hypothesis for an experiment with a spring?', o: ['Springs are stretchy', 'The extension of the spring increases in proportion to the load, so doubling the load doubles the extension', 'Springs might do something when loaded', 'I think springs are interesting to study'], e: 'It explains, predicts a specific measurable result (doubling) and could be shown wrong by a ruler.', h: 'Look for a precise, checkable prediction.' },
    uz: { p: 'Prujina bilan tajriba uchun eng aniq gipoteza qaysi?', o: ['Prujinalar choʻziluvchan', 'Prujinaning choʻzilishi yukka proporsional ravishda ortadi, demak yukni ikki baravar oshirish choʻzilishni ikki baravar oshiradi', 'Prujinalar yuklanganda nimadir qilishi mumkin', 'Menimcha, prujinalarni oʻrganish qiziq'], e: 'U tushuntiradi, aniq oʻlchanadigan natijani (ikki baravar) bashorat qiladi va chizgʻich yordamida notoʻgʻriligi koʻrsatilishi mumkin.', h: 'Aniq, tekshirsa boʻladigan bashoratni toping.' },
  },
]);

export const fQuantities = bank('f-quantities', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is a derived quantity?', o: ['Speed', 'Mass', 'Time', 'Electric current'], e: 'Speed is length ÷ time, so it is derived. Mass, time and current are SI base quantities.', h: 'Which one is built from two others?' },
    uz: { p: 'Quyidagilardan qaysi biri hosilaviy kattalik?', o: ['Tezlik', 'Massa', 'Vaqt', 'Elektr toki'], e: 'Tezlik = uzunlik ÷ vaqt, demak u hosilaviy. Massa, vaqt va tok — SI asosiy kattaliklari.', h: 'Qaysi biri boshqa ikkitasidan tuzilgan?' },
  },
  {
    t: 'num', a: 1000, u: 'kg/m³', d: 2,
    en: { p: 'A 0.250 kg block of material has a volume of 0.000250 m³. What is its density?', s: ['ρ = m / V', 'ρ = 0.250 kg / 0.000250 m³', 'ρ = 1000 kg/m³'], e: 'Mass divided by volume: 0.250 / 0.000250 = 1000 kg/m³ — the same as water.', h: 'Divide mass by volume, in kg and m³.' },
    uz: { p: '0.250 kg lik material boʻlagining hajmi 0.000250 m³. Uning zichligi qancha?', s: ['ρ = m / V', 'ρ = 0.250 kg / 0.000250 m³', 'ρ = 1000 kg/m³'], e: 'Massa hajmga boʻlinadi: 0.250 / 0.000250 = 1000 kg/m³ — suvnikiga teng.', h: 'Massani hajmga kg va m³ da boʻling.' },
  },
  {
    t: 'num', a: 3.9, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'Steel has a density of 7800 kg/m³. What is the mass of a steel block of volume 0.00050 m³?', s: ['Rearrange ρ = m / V: m = ρ × V', 'm = 7800 × 0.00050', 'm = 3.9 kg'], e: 'Multiply density by volume: 7800 × 0.00050 = 3.9 kg.', h: 'Make m the subject of ρ = m / V.' },
    uz: { p: 'Poʻlatning zichligi 7800 kg/m³. Hajmi 0.00050 m³ boʻlgan poʻlat boʻlagining massasi qancha?', s: ['ρ = m / V ni almashtiring: m = ρ × V', 'm = 7800 × 0.00050', 'm = 3.9 kg'], e: 'Zichlikni hajmga koʻpaytiring: 7800 × 0.00050 = 3.9 kg.', h: 'ρ = m / V dan m ni ifodalang.' },
  },
  {
    t: 'num', a: 0.002, u: 'm³', d: 2, tol: 0.02,
    en: { p: 'A 5.4 kg piece of aluminium has a density of 2700 kg/m³. What is its volume?', s: ['Rearrange: V = m / ρ', 'V = 5.4 / 2700', 'V = 0.002 m³'], e: 'Volume is mass divided by density: 5.4 / 2700 = 0.002 m³ (2 litres).', h: 'Make V the subject.', m: 'Multiplying 5.4 × 2700 gives 14 580 — kg × kg/m³ is not a volume.' },
    uz: { p: '5.4 kg lik alyuminiy boʻlagining zichligi 2700 kg/m³. Uning hajmi qancha?', s: ['Almashtiring: V = m / ρ', 'V = 5.4 / 2700', 'V = 0.002 m³'], e: 'Hajm — massaning zichlikka boʻlinmasi: 5.4 / 2700 = 0.002 m³ (2 litr).', h: 'V ni ifodalang.', m: '5.4 × 2700 ni koʻpaytirish 14 580 beradi — kg × kg/m³ hajm emas.' },
  },
  {
    t: 'mcq', a: 2, d: 1,
    en: { p: 'Which is the SI base unit of temperature?', o: ['Degree Celsius', 'Degree Fahrenheit', 'The kelvin', 'Joule'], e: 'The kelvin (K) is the SI base unit of temperature. Celsius is used every day, but it is not the base unit.', h: 'It starts at absolute zero.' },
    uz: { p: 'Haroratning SI asosiy birligi qaysi?', o: ['Selsiy gradusi', 'Farengeyt gradusi', 'Kelvin birligi', 'Joul'], e: 'Kelvin (K) — haroratning SI asosiy birligi. Selsiy har kuni ishlatiladi, lekin u asosiy birlik emas.', h: 'U absolyut noldan boshlanadi.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each base quantity to its SI unit.', pairs: [['Amount of substance', 'mole (mol)'], ['Luminous intensity', 'candela (cd)'], ['Electric current', 'ampere (A)'], ['Temperature', 'kelvin (K)']], e: 'Together with the metre, kilogram and second, these complete the seven SI base units.', h: 'Chemists count particles in moles.' },
    uz: { p: 'Har bir asosiy kattalikni SI birligi bilan moslang.', pairs: [['Modda miqdori', 'mol (mol)'], ['Yorugʻlik kuchi', 'kandela (cd)'], ['Elektr toki', 'amper (A)'], ['Harorat', 'kelvin (K)']], e: 'Metr, kilogramm va sekund bilan birga ular yettita SI asosiy birligini toʻldiradi.', h: 'Kimyogarlar zarralarni mollarda sanaydi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The unit of density, kg/m³, can be written using only SI base units.', e: 'Yes: kilogram and metre are both base units, so kg/m³ (kg·m⁻³) is built entirely from them.', h: 'Are kg and m base units?' },
    uz: { p: 'Zichlik birligi kg/m³ ni faqat SI asosiy birliklari bilan yozish mumkin.', e: 'Ha: kilogramm ham, metr ham asosiy birliklar, demak kg/m³ (kg·m⁻³) butunlay ulardan tuzilgan.', h: 'kg va m asosiy birliklarmi?' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which of these sums makes physical sense?', o: ['3 kg + 2 m', '3 m + 20 cm', '5 s + 5 m/s', '2 N + 2 kg'], e: 'Only lengths can be added to lengths: 3 m + 20 cm = 3.2 m once both are in metres. The others mix different kinds of quantity.', h: 'Are both quantities the same kind?', m: '3 + 20 = 23 is wrong: convert 20 cm to 0.20 m first.' },
    uz: { p: 'Qaysi yigʻindi fizik maʼnoga ega?', o: ['3 kg + 2 m', '3 m + 20 cm', '5 s + 5 m/s', '2 N + 2 kg'], e: 'Uzunlikka faqat uzunlik qoʻshiladi: ikkalasini metrga oʻtkazgach, 3 m + 20 cm = 3.2 m. Qolganlari har xil turdagi kattaliklarni aralashtiradi.', h: 'Ikkala kattalik bir xil turdami?', m: '3 + 20 = 23 notoʻgʻri: avval 20 cm ni 0.20 m ga oʻtkazing.' },
  },
  {
    t: 'num', a: 2.7, u: 'g/cm³', d: 2, tol: 0.02,
    en: { p: 'A metal cube has sides of 2.0 cm and a mass of 21.6 g. What is its density in g/cm³?', s: ['Volume: 2.0 × 2.0 × 2.0 = 8.0 cm³', 'ρ = m / V = 21.6 / 8.0', 'ρ = 2.7 g/cm³'], e: 'The volume of a cube is side³ = 8.0 cm³, so ρ = 21.6 / 8.0 = 2.7 g/cm³ — aluminium.', h: 'Work out the volume of the cube first.', m: 'Using 2.0 cm as the volume gives 10.8 — the side is not the volume.' },
    uz: { p: 'Metall kubning qirrasi 2.0 cm, massasi 21.6 g. Uning zichligi necha g/cm³?', s: ['Hajm: 2.0 × 2.0 × 2.0 = 8.0 cm³', 'ρ = m / V = 21.6 / 8.0', 'ρ = 2.7 g/cm³'], e: 'Kub hajmi = qirra³ = 8.0 cm³, demak ρ = 21.6 / 8.0 = 2.7 g/cm³ — bu alyuminiy.', h: 'Avval kub hajmini hisoblang.', m: '2.0 cm ni hajm sifatida olish 10.8 beradi — qirra hajm emas.' },
  },
  {
    t: 'num', a: 2700, u: 'kg/m³', d: 3, tol: 0.01,
    en: { p: 'Convert a density of 2.7 g/cm³ into kg/m³.', s: ['1 g = 0.001 kg and 1 cm³ = 0.000001 m³', '2.7 g/cm³ = 2.7 × 0.001 / 0.000001 kg/m³', '= 2700 kg/m³'], e: 'Dividing 0.001 by 0.000001 gives 1000, so 1 g/cm³ = 1000 kg/m³ and 2.7 g/cm³ = 2700 kg/m³.', h: '1 g/cm³ equals 1000 kg/m³.', m: 'Multiplying by 100 only converts the length once; a volume is length cubed.' },
    uz: { p: '2.7 g/cm³ zichlikni kg/m³ ga oʻtkazing.', s: ['1 g = 0.001 kg va 1 cm³ = 0.000001 m³', '2.7 g/cm³ = 2.7 × 0.001 / 0.000001 kg/m³', '= 2700 kg/m³'], e: '0.001 ni 0.000001 ga boʻlish 1000 beradi, demak 1 g/cm³ = 1000 kg/m³ va 2.7 g/cm³ = 2700 kg/m³.', h: '1 g/cm³ = 1000 kg/m³.', m: '100 ga koʻpaytirish uzunlikni faqat bir marta oʻtkazadi; hajm esa uzunlikning kubi.' },
  },
  {
    t: 'num', a: 7.9, u: 'g/cm³', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: to find the density of an irregular stone, you weigh it (39.5 g), then lower it into a measuring cylinder. The water level rises from 50.0 cm³ to 55.0 cm³. What is the density of the stone?', s: ['Volume = rise in water level: 55.0 − 50.0 = 5.0 cm³', 'ρ = m / V = 39.5 g / 5.0 cm³', 'ρ = 7.9 g/cm³'], e: 'The stone pushes aside its own volume of water, so its volume is the 5.0 cm³ rise. 39.5 / 5.0 = 7.9 g/cm³ (about the density of iron).', h: 'How much water did the stone push aside?', m: 'Dividing by 55.0 cm³ uses the total water level, not the stone’s volume.' },
    uz: { p: 'Amaliy: notekis shakldagi toshning zichligini topish uchun uni tortasiz (39.5 g), soʻng oʻlchov silindriga tushirasiz. Suv sathi 50.0 cm³ dan 55.0 cm³ gacha koʻtariladi. Toshning zichligi qancha?', s: ['Hajm = suv sathining koʻtarilishi: 55.0 − 50.0 = 5.0 cm³', 'ρ = m / V = 39.5 g / 5.0 cm³', 'ρ = 7.9 g/cm³'], e: 'Tosh oʻz hajmicha suvni siqib chiqaradi, demak uning hajmi — 5.0 cm³ lik koʻtarilish. 39.5 / 5.0 = 7.9 g/cm³ (taxminan temir zichligi).', h: 'Tosh qancha suvni siqib chiqardi?', m: '55.0 cm³ ga boʻlish toshning hajmini emas, umumiy suv sathini ishlatadi.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'A student writes "the mass is 5". What is missing?', o: ['Nothing: 5 is a clear answer', 'A direction', 'A decimal point', 'A unit — 5 g, 5 kg and 5 t are very different masses'], e: 'A physical quantity is a number AND a unit. Without the unit the value could be 5 g or 5 tonnes — a million times different.', h: 'Grams, kilograms or tonnes?' },
    uz: { p: 'Oʻquvchi "massa 5" deb yozadi. Nima yetishmayapti?', o: ['Hech narsa: 5 aniq javob', 'Yoʻnalish', 'Oʻnli kasr nuqtasi', 'Birlik — 5 g, 5 kg va 5 t juda har xil massalar'], e: 'Fizik kattalik — bu son VA birlik. Birliksiz qiymat 5 g ham, 5 tonna ham boʻlishi mumkin — million baravar farq.', h: 'Grammmi, kilogrammmi yoki tonnami?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A large object always has a higher density than a small one.', e: 'Density is mass per unit volume, a property of the material, not of size. A large block of wood has a lower density than a small iron nail.', h: 'Compare a big log with a nail.' },
    uz: { p: 'Katta jismning zichligi har doim kichik jismnikidan yuqori.', e: 'Zichlik — hajm birligidagi massa, oʻlcham emas, materialning xossasi. Katta yogʻoch boʻlagining zichligi kichik temir mixnikidan past.', h: 'Katta yogʻoch va mixni solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A gold-coloured ring has a mass of 9.6 g and a volume of 0.80 cm³. Gold’s density is 19.3 g/cm³. What can you conclude?', o: ['It is not pure gold: its density is only 12 g/cm³', 'It is pure gold', 'It is heavier than pure gold', 'Density cannot identify a material'], e: '9.6 / 0.80 = 12 g/cm³, far below 19.3 g/cm³. A pure gold ring of the same volume would have a mass of about 15.4 g.', h: 'Work out the ring’s density and compare.' },
    uz: { p: 'Oltin rangli uzukning massasi 9.6 g, hajmi 0.80 cm³. Oltin zichligi 19.3 g/cm³. Qanday xulosa qilish mumkin?', o: ['Bu sof oltin emas: uning zichligi atigi 12 g/cm³', 'Bu sof oltin', 'U sof oltindan ogʻirroq', 'Zichlik materialni aniqlay olmaydi'], e: '9.6 / 0.80 = 12 g/cm³, bu 19.3 g/cm³ dan ancha past. Xuddi shunday hajmdagi sof oltin uzukning massasi taxminan 15.4 g boʻlardi.', h: 'Uzukning zichligini hisoblab, solishtiring.' },
  },
  {
    t: 'fill', a: 2, d: 2,
    en: { p: 'Complete the sentence.', sen: 'Speed, in m/s, is built from ___ different SI base quantities.', e: 'Speed = length ÷ time: two base quantities, length (m) and time (s).', h: 'Count the different base units in m/s.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'm/s da oʻlchanadigan tezlik ___ ta turli SI asosiy kattaligidan tuzilgan.', e: 'Tezlik = uzunlik ÷ vaqt: ikkita asosiy kattalik, uzunlik (m) va vaqt (s).', h: 'm/s dagi turli asosiy birliklarni sanang.' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'Which unit could NOT be the unit of an area?', o: ['m²', 'cm²', 'm³', 'km²'], e: 'An area is length × length, so its unit is a length squared. m³ is a volume (length cubed).', h: 'Area is length times length.' },
    uz: { p: 'Qaysi birlik yuza birligi boʻla OLMAYDI?', o: ['m²', 'cm²', 'm³', 'km²'], e: 'Yuza — uzunlik × uzunlik, demak uning birligi uzunlik kvadrati. m³ — hajm (uzunlik kubi).', h: 'Yuza — uzunlikning uzunlikka koʻpaytmasi.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the density of a 1.2 kg brick measuring 0.20 m × 0.10 m × 0.05 m. Which line is wrong?', lines: ['Volume = 0.20 × 0.10 × 0.05', 'Volume = 0.001 m³', 'Density = 0.001 / 1.2 = 0.00083 kg/m³', 'A brick is denser than water, so check the answer'], e: 'Density is mass ÷ volume, not volume ÷ mass: 1.2 / 0.001 = 1200 kg/m³. The tiny answer fails the check in line 4.', h: 'Which way round is ρ = m / V?' },
    uz: { p: 'Oʻquvchi oʻlchamlari 0.20 m × 0.10 m × 0.05 m boʻlgan 1.2 kg lik gʻishtning zichligini topadi. Qaysi qator notoʻgʻri?', lines: ['Hajm = 0.20 × 0.10 × 0.05', 'Hajm = 0.001 m³', 'Zichlik = 0.001 / 1.2 = 0.00083 kg/m³', 'Gʻisht suvdan zichroq, javobni tekshiring'], e: 'Zichlik — massa ÷ hajm, hajm ÷ massa emas: 1.2 / 0.001 = 1200 kg/m³. Juda kichik javob 4-qatordagi tekshiruvdan oʻtmaydi.', h: 'ρ = m / V qaysi tartibda?' },
  },
  {
    t: 'num', a: 1.2, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'Air has a density of about 1.2 kg/m³. What is the mass of the air in a box of exactly 1.0 m³?', s: ['m = ρ × V', 'm = 1.2 kg/m³ × 1.0 m³', 'm = 1.2 kg'], e: 'One cubic metre of air has a mass of about 1.2 kg — air is light, but not weightless.', h: 'm = ρ V.' },
    uz: { p: 'Havoning zichligi taxminan 1.2 kg/m³. Hajmi aynan 1.0 m³ boʻlgan qutidagi havoning massasi qancha?', s: ['m = ρ × V', 'm = 1.2 kg/m³ × 1.0 m³', 'm = 1.2 kg'], e: 'Bir kub metr havoning massasi taxminan 1.2 kg — havo yengil, lekin vaznsiz emas.', h: 'm = ρ V.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order these densities from lowest to highest.', items: ['Air (1.2 kg/m³)', 'Cork (240 kg/m³)', 'Water (1000 kg/m³)', 'Aluminium (2700 kg/m³)', 'Gold (19 300 kg/m³)'], e: 'Materials less dense than water (air, cork) float on it; denser ones (aluminium, gold) sink.', h: 'Which ones float on water?' },
    uz: { p: 'Bu zichliklarni eng pastidan eng yuqorisigacha tartiblang.', items: ['Havo (1.2 kg/m³)', 'Poʻkak (240 kg/m³)', 'Suv (1000 kg/m³)', 'Alyuminiy (2700 kg/m³)', 'Oltin (19 300 kg/m³)'], e: 'Suvdan kam zichlikdagi materiallar (havo, poʻkak) unda suzadi; zichroqlari (alyuminiy, oltin) choʻkadi.', h: 'Qaysilari suvda suzadi?' },
  },
  {
    t: 'mcq', a: 1, d: 3,
    en: { p: 'An equation says: time = distance × speed. How do units show it must be wrong?', o: ['They cannot: units never tell you anything', 'm × m/s = m²/s, which is not a unit of time', 'm × m/s = s, so it is correct', 'The equation is correct if speed is in km/h'], e: 'Units must balance on both sides. m × m/s gives m²/s, not s, so the equation is wrong. The correct one is time = distance ÷ speed, which gives m ÷ m/s = s.', h: 'Multiply the units on the right-hand side.' },
    uz: { p: 'Tenglama: vaqt = masofa × tezlik. Birliklar uning notoʻgʻriligini qanday koʻrsatadi?', o: ['Koʻrsata olmaydi: birliklar hech narsa aytmaydi', 'm × m/s = m²/s, bu vaqt birligi emas', 'm × m/s = s, demak u toʻgʻri', 'Tezlik km/h da boʻlsa tenglama toʻgʻri'], e: 'Birliklar ikkala tomonda teng boʻlishi kerak. m × m/s = m²/s, s emas, demak tenglama notoʻgʻri. Toʻgʻrisi: vaqt = masofa ÷ tezlik, bu m ÷ m/s = s beradi.', h: 'Oʻng tomondagi birliklarni koʻpaytiring.' },
  },
]);
