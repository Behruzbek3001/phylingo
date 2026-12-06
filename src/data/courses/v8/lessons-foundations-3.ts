import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Foundations batch 3: Estimation and Percentages (unit 3) and Trigonometry (unit 4). */

// ──────────────────────── Estimation and Orders of Magnitude ────────────────────────

const estimationQs = bank('f-estimation', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the order of magnitude of 1200 m?', o: ['10³ m', '10² m', '10⁶ m', '10⁰ m'], e: '1200 m = 1.2 × 10³ m. The number in front is small (about 1), so the order of magnitude is 10³ m.', h: 'Write it in scientific notation first.' },
    uz: { p: '1200 m ning tartibi (kattalik tartibi) qanday?', o: ['10³ m', '10² m', '10⁶ m', '10⁰ m'], e: '1200 m = 1.2 × 10³ m. Oldidagi son kichik (taxminan 1), shuning uchun kattalik tartibi 10³ m.', h: 'Avval uni standart koʻrinishda yozing.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which is the best estimate of the height of a classroom door?', o: ['2 m', '20 cm', '20 m', '0.2 km'], e: 'A door is a little taller than an adult, so about 2 m. The others are a toy, a six-storey building and a skyscraper.', h: 'Compare it with your own height.' },
    uz: { p: 'Sinfxona eshigi balandligining eng yaxshi bahosi qaysi?', o: ['2 m', '20 cm', '20 m', '0.2 km'], e: 'Eshik katta odamdan biroz balandroq, demak taxminan 2 m. Qolganlari — oʻyinchoq, olti qavatli bino va osmonoʻpar bino.', h: 'Uni oʻz boʻyingiz bilan solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which is a sensible walking speed for a person?', o: ['1.5 m/s', '15 m/s', '0.015 m/s', '150 m/s'], e: 'People walk about 1–2 m/s (5 km/h). 15 m/s is a fast car in town; 150 m/s is a plane.', h: 'How many metres do you cover in one second of walking?' },
    uz: { p: 'Odamning yurish tezligi uchun qaysi qiymat oʻrinli?', o: ['1.5 m/s', '15 m/s', '0.015 m/s', '150 m/s'], e: 'Odamlar taxminan 1–2 m/s (5 km/h) tezlikda yuradi. 15 m/s — shahardagi tez mashina; 150 m/s — samolyot.', h: 'Bir soniya yurganda necha metr bosib oʻtasiz?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which is the best estimate of the mass of an adult?', o: ['70 kg', '7 kg', '700 kg', '7000 kg'], e: 'Adults are typically 50–100 kg. 7 kg is a baby, 700 kg a cow and 7000 kg an elephant.', h: 'Think about a bathroom scale.' },
    uz: { p: 'Katta odam massasining eng yaxshi bahosi qaysi?', o: ['70 kg', '7 kg', '700 kg', '7000 kg'], e: 'Kattalar odatda 50–100 kg. 7 kg — chaqaloq, 700 kg — sigir, 7000 kg esa fil.', h: 'Hammom tarozisini oʻylang.' },
  },
  {
    t: 'num', a: 100000, u: '', d: 2, tol: 0.15,
    en: { p: 'Estimate how many times your heart beats in one day, taking 70 beats per minute.', s: ['beats per hour = 70 × 60 = 4200', 'beats per day = 4200 × 24 = 100 800', '≈ 100 000 (about 10⁵)'], e: 'Around a hundred thousand beats a day. The exact rate varies, but the order of magnitude — 10⁵ — is reliable.', h: 'Multiply by minutes in an hour, then hours in a day.' },
    uz: { p: 'Daqiqasiga 70 marta deb olib, yuragingiz bir kunda necha marta urishini baholang.', s: ['bir soatdagi urishlar = 70 × 60 = 4200', 'bir kundagi urishlar = 4200 × 24 = 100 800', '≈ 100 000 (taxminan 10⁵)'], e: 'Kuniga yuz mingga yaqin urish. Aniq chastota oʻzgarib turadi, lekin kattalik tartibi — 10⁵ — ishonchli.', h: 'Bir soatdagi daqiqalarga, soʻng bir kundagi soatlarga koʻpaytiring.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'An estimate is only useful if it is exactly right.', e: 'An estimate is useful when it gets the size roughly right — usually within a factor of two or three. That is enough to spot a mistake or plan an experiment.', h: 'What do you need an estimate for?' },
    uz: { p: 'Baho faqat aynan toʻgʻri boʻlsa foydali.', e: 'Baho kattalikni taxminan toʻgʻri topganda foydali — odatda ikki-uch baravar aniqlikda. Bu xatoni payqash yoki tajribani rejalashtirish uchun yetarli.', h: 'Baho sizga nima uchun kerak?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A student calculates the speed of a cyclist as 450 m/s. What is the best reaction?', o: ['It is far too fast — cyclists move at about 5–10 m/s — so check the working', 'Accept it: calculators do not make mistakes', 'Round it to 500 m/s', 'Cyclists can reach that going downhill'], e: '450 m/s is faster than sound. Comparing an answer with a known value catches mistakes such as a time left in minutes instead of seconds.', h: 'Compare it with the speed of sound, 340 m/s.' },
    uz: { p: 'Oʻquvchi velosipedchining tezligini 450 m/s deb hisoblaydi. Eng toʻgʻri munosabat qaysi?', o: ['Bu juda tez — velosipedchilar taxminan 5–10 m/s tezlikda yuradi — demak hisobni tekshirish kerak', 'Qabul qilish: kalkulyator xato qilmaydi', 'Uni 500 m/s gacha yaxlitlash', 'Velosipedchilar qiyalikdan tushganda bunga yetishi mumkin'], e: '450 m/s tovushdan tez. Javobni maʼlum qiymat bilan solishtirish soniya oʻrniga daqiqada qolib ketgan vaqt kabi xatolarni ushlaydi.', h: 'Uni tovush tezligi, 340 m/s, bilan solishtiring.' },
  },
  {
    t: 'num', a: 10000, u: '', d: 2,
    en: { p: 'How many times bigger is 10⁶ than 10²?', s: ['10⁶ / 10² = 10^(6 − 2)', '= 10⁴', '= 10 000'], e: 'Dividing powers of ten subtracts the exponents: 10⁶ is four orders of magnitude, 10 000 times, bigger than 10².', h: 'Subtract the powers.' },
    uz: { p: '10⁶ soni 10² dan necha baravar katta?', s: ['10⁶ / 10² = 10^(6 − 2)', '= 10⁴', '= 10 000'], e: 'Oʻnning darajalarini boʻlishda koʻrsatkichlar ayiriladi: 10⁶ soni 10² dan toʻrt tartib, yaʼni 10 000 baravar katta.', h: 'Darajalarni ayiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An atom is about 10⁻¹⁰ m across and its nucleus about 10⁻¹⁵ m. By how many orders of magnitude is the atom bigger?', o: ['5', '25', '10', '1.5'], e: '−10 − (−15) = 5: the atom is 10⁵ = 100 000 times wider than its nucleus. If the nucleus were a marble, the atom would be a stadium.', h: 'Subtract the exponents: −10 − (−15).' },
    uz: { p: 'Atom taxminan 10⁻¹⁰ m, yadrosi esa taxminan 10⁻¹⁵ m kattalikda. Atom necha tartibga katta?', o: ['5', '25', '10', '1.5'], e: '−10 − (−15) = 5: atom oʻz yadrosidan 10⁵ = 100 000 baravar keng. Agar yadro shisha sharcha boʻlsa, atom stadion boʻlardi.', h: 'Koʻrsatkichlarni ayiring: −10 − (−15).' },
  },
  {
    t: 'num', a: 2920, u: 'L', d: 2, tol: 0.05,
    en: { p: 'Estimate how many litres of water a family of four drinks in a year if each person drinks about 2 litres a day.', s: ['per day: 4 × 2 = 8 L', 'per year: 8 × 365', '≈ 2920 L, about 3000 L'], e: 'About three thousand litres — three cubic metres, enough to fill a small room to knee height.', h: 'People × litres per day × days in a year.' },
    uz: { p: 'Har bir kishi kuniga taxminan 2 litr suv ichsa, toʻrt kishilik oila bir yilda necha litr suv ichishini baholang.', s: ['bir kunda: 4 × 2 = 8 L', 'bir yilda: 8 × 365', '≈ 2920 L, taxminan 3000 L'], e: 'Taxminan uch ming litr — uch kub metr, kichik xonani tizza balandligigacha toʻldirishga yetadi.', h: 'Odamlar × kunlik litr × yildagi kunlar.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a Fermi (back-of-the-envelope) estimate in order.', items: ['Write down exactly what you need to find', 'Break it into quantities you can estimate', 'Estimate each one, rounded to one significant figure', 'Multiply or combine the estimates', 'Check the answer against something you already know'], e: 'Breaking a hard question into easy guesses works because the errors in the guesses tend to partly cancel.', h: 'You cannot combine estimates before you have made them.' },
    uz: { p: 'Fermi bahosi (tezkor taxminiy hisob) bosqichlarini tartiblang.', items: ['Aynan nimani topish kerakligini yozish', 'Uni baholash mumkin boʻlgan kattaliklarga ajratish', 'Har birini bitta qiymatli raqamgacha yaxlitlab baholash', 'Bahollarni koʻpaytirish yoki birlashtirish', 'Javobni allaqachon bilgan narsangiz bilan tekshirish'], e: 'Qiyin savolni oson taxminlarga ajratish ishlaydi, chunki taxminlardagi xatolar qisman bir-birini yoʻqqa chiqaradi.', h: 'Bahollarni chiqarmasdan turib ularni birlashtirib boʻlmaydi.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each length with its order of magnitude.', pairs: [['The width of a human hair', '10⁻⁴ m'], ['The height of a person', '10⁰ m'], ['The length of a football pitch', '10² m'], ['The diameter of the Earth', '10⁷ m']], e: 'Hair ≈ 0.1 mm = 10⁻⁴ m; person ≈ 1.7 m ≈ 10⁰ m; pitch ≈ 100 m; Earth ≈ 1.3 × 10⁷ m.', h: '10⁰ m is 1 m.' },
    uz: { p: 'Har bir uzunlikni uning kattalik tartibi bilan moslang.', pairs: [['Inson sochining eni', '10⁻⁴ m'], ['Odamning boʻyi', '10⁰ m'], ['Futbol maydonining uzunligi', '10² m'], ['Yerning diametri', '10⁷ m']], e: 'Soch ≈ 0.1 mm = 10⁻⁴ m; odam ≈ 1.7 m ≈ 10⁰ m; maydon ≈ 100 m; Yer ≈ 1.3 × 10⁷ m.', h: '10⁰ m — bu 1 m.' },
  },
  {
    t: 'num', a: 2000, u: 's', d: 2,
    en: { p: 'Estimate how long it takes to walk 3 km at 1.5 m/s.', s: ['d = 3 km = 3000 m', 't = d / v = 3000 / 1.5', 't = 2000 s'], e: '2000 s is about 33 minutes — a sensible time for a 3 km walk, which is a good check on the working.', h: 'Change km to m, then use t = d / v.' },
    uz: { p: '1.5 m/s tezlikda 3 km yurish qancha vaqt olishini baholang.', s: ['d = 3 km = 3000 m', 't = d / v = 3000 / 1.5', 't = 2000 s'], e: '2000 s taxminan 33 daqiqa — 3 km piyoda yurish uchun oʻrinli vaqt, bu hisobning yaxshi tekshiruvi.', h: 'km ni m ga oʻtkazing, soʻng t = d / v dan foydalaning.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student estimates the mass of air in a bedroom 4 m × 3 m × 2.5 m. Which line is wrong?', lines: ['Volume ≈ 4 × 3 × 2.5 = 30 m³', 'Density of air ≈ 1.2 kg/m³', 'Mass ≈ 30 / 1.2 = 25 kg', 'So the air has a mass of a few tens of kilograms'], e: 'Mass = density × volume, so it should be 1.2 × 30 = 36 kg. Dividing happened to give an answer of the same size, which is why units matter: kg/m³ × m³ = kg.', h: 'Check the units: what do you do with kg/m³ and m³ to get kg?' },
    uz: { p: 'Oʻquvchi 4 m × 3 m × 2.5 m yotoqxonadagi havo massasini baholaydi. Qaysi qator notoʻgʻri?', lines: ['Hajm ≈ 4 × 3 × 2.5 = 30 m³', 'Havo zichligi ≈ 1.2 kg/m³', 'Massa ≈ 30 / 1.2 = 25 kg', 'Demak havoning massasi bir necha oʻn kilogramm'], e: 'Massa = zichlik × hajm, demak u 1.2 × 30 = 36 kg boʻlishi kerak. Boʻlish tasodifan shu kattalikdagi javob berdi, shuning uchun birliklar muhim: kg/m³ × m³ = kg.', h: 'Birliklarni tekshiring: kg olish uchun kg/m³ va m³ bilan nima qilasiz?' },
  },
  {
    t: 'fill', a: 3, d: 1,
    en: { p: 'Complete the sentence.', sen: 'One kilometre is 10 to the power ___ metres.', e: '1 km = 1000 m = 10³ m.', h: 'How many zeros are in 1000?' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir kilometr 10 ning ___ -darajasicha metrga teng.', e: '1 km = 1000 m = 10³ m.', h: '1000 da nechta nol bor?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which is a sensible estimate of the cruising speed of a passenger jet?', o: ['250 m/s', '25 m/s', '2500 m/s', '2.5 m/s'], e: 'Jets cruise at about 900 km/h ≈ 250 m/s, a little below the speed of sound at that height.', h: 'About 900 km/h — divide by 3.6.' },
    uz: { p: 'Yoʻlovchi samolyotining parvoz tezligi uchun qaysi baho oʻrinli?', o: ['250 m/s', '25 m/s', '2500 m/s', '2.5 m/s'], e: 'Samolyotlar taxminan 900 km/h ≈ 250 m/s tezlikda uchadi, bu oʻsha balandlikdagi tovush tezligidan biroz past.', h: 'Taxminan 900 km/h — 3.6 ga boʻling.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Rounding each factor to one significant figure in a Fermi estimate usually still gives the right order of magnitude.', e: 'True. Some factors are rounded up and some down, so the errors partly cancel and the final power of ten is usually right.', h: 'Do rounding errors all push in the same direction?' },
    uz: { p: 'Fermi bahosida har bir koʻpaytuvchini bitta qiymatli raqamgacha yaxlitlash odatda baribir toʻgʻri kattalik tartibini beradi.', e: 'Toʻgʻri. Baʼzi koʻpaytuvchilar yuqoriga, baʼzilari pastga yaxlitlanadi, shuning uchun xatolar qisman bir-birini yoʻqqa chiqaradi va oxirgi oʻnning darajasi odatda toʻgʻri chiqadi.', h: 'Yaxlitlash xatolarining hammasi bir tomonga itaradimi?' },
  },
  {
    t: 'num', a: 2920000000, u: '', d: 3, tol: 0.1,
    en: { p: 'Your heart beats about 10⁵ times a day. Estimate how many times it beats in a lifetime of 80 years.', s: ['per year: 10⁵ × 365 = 3.65 × 10⁷', 'in 80 years: 3.65 × 10⁷ × 80', '≈ 2 920 000 000, about 3 × 10⁹ beats'], e: 'About three billion heartbeats. Estimates like this show how quickly huge numbers build up from everyday rates.', h: 'Multiply by days in a year, then by 80.' },
    uz: { p: 'Yuragingiz kuniga taxminan 10⁵ marta uradi. 80 yillik umrda u necha marta urishini baholang.', s: ['bir yilda: 10⁵ × 365 = 3.65 × 10⁷', '80 yilda: 3.65 × 10⁷ × 80', '≈ 2 920 000 000, taxminan 3 × 10⁹ marta'], e: 'Taxminan uch milliard yurak urishi. Bunday bahollar kundalik tezliklardan ulkan sonlar qanchalik tez yigʻilishini koʻrsatadi.', h: 'Yildagi kunlarga, soʻng 80 ga koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Sand grains are about 0.5 mm wide. Roughly how many grains are in a 1 cm³ pinch of sand?', o: ['About 10⁴', 'About 10', 'About 10⁸', 'About 10²'], e: 'One grain takes up about (0.05 cm)³ ≈ 1.25 × 10⁻⁴ cm³, so 1 cm³ holds about 8000 grains: order of magnitude 10⁴.', h: 'How many 0.5 mm widths fit along 1 cm? Then cube it.' },
    uz: { p: 'Qum donalari taxminan 0.5 mm kattalikda. 1 cm³ chimdim qumda taxminan nechta dona bor?', o: ['Taxminan 10⁴', 'Taxminan 10', 'Taxminan 10⁸', 'Taxminan 10²'], e: 'Bitta dona taxminan (0.05 cm)³ ≈ 1.25 × 10⁻⁴ cm³ joy egallaydi, demak 1 cm³ ga taxminan 8000 dona sigʻadi: kattalik tartibi 10⁴.', h: '1 cm boʻylab nechta 0.5 mm sigʻadi? Soʻng uni kubga oshiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If you calculate the mass of a family car as 10⁵ kg, you should check your working.', e: 'True. A car is about 10³ kg (one to two tonnes). 10⁵ kg is a hundred times too big — the mass of a loaded train carriage or more.', h: 'Roughly how many tonnes is a car?' },
    uz: { p: 'Agar oilaviy mashinaning massasini 10⁵ kg deb hisoblasangiz, hisobingizni tekshirishingiz kerak.', e: 'Toʻgʻri. Mashina taxminan 10³ kg (bir-ikki tonna). 10⁵ kg yuz baravar katta — yuklangan poyezd vagonining massasi yoki undan ham koʻp.', h: 'Mashina taxminan necha tonna?' },
  },
  {
    t: 'num', a: 0.1, u: 'mm', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: one sheet of paper is too thin to measure with a ruler, so you measure a ream of 500 sheets: the stack is 5.0 cm thick. How thick is one sheet, in mm?', s: ['stack = 5.0 cm = 50 mm', 'one sheet = 50 mm / 500', '= 0.10 mm'], e: 'Measuring many and dividing shares the ruler’s ±1 mm reading uncertainty among 500 sheets, so each sheet is known to about ±0.002 mm.', h: 'Change cm to mm, then divide by the number of sheets.' },
    uz: { p: 'Amaliy: bitta qogʻoz varagʻi chizgʻich bilan oʻlchash uchun juda yupqa, shuning uchun 500 varaqli pachkani oʻlchaysiz: uning qalinligi 5.0 cm. Bitta varaqning qalinligi necha mm?', s: ['pachka = 5.0 cm = 50 mm', 'bitta varaq = 50 mm / 500', '= 0.10 mm'], e: 'Koʻpini oʻlchab boʻlish chizgʻichning ±1 mm oʻqish noaniqligini 500 varaqqa taqsimlaydi, shuning uchun har bir varaq taxminan ±0.002 mm aniqlikda maʼlum boʻladi.', h: 'cm ni mm ga oʻtkazing, soʻng varaqlar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: one swing of a pendulum takes about 0.8 s, and your reaction time is about 0.2 s. What is the best way to measure the period?', o: ['Time 20 swings and divide by 20', 'Time one swing very carefully', 'Guess it from the length', 'Time half a swing and double it'], e: 'Your 0.2 s reaction error would be 25% of one swing, but only about 1% of 20 swings (16 s). Dividing by 20 keeps that small percentage.', h: 'Your reaction error is the same however long you time for.' },
    uz: { p: 'Amaliy: mayatnikning bitta tebranishi taxminan 0.8 s davom etadi, reaksiya vaqtingiz esa taxminan 0.2 s. Davrni oʻlchashning eng yaxshi usuli qaysi?', o: ['20 ta tebranishni vaqtlab, 20 ga boʻlish', 'Bitta tebranishni juda ehtiyotkorlik bilan vaqtlash', 'Uni uzunlikdan taxmin qilish', 'Yarim tebranishni vaqtlab, ikkiga koʻpaytirish'], e: 'Sizning 0.2 s reaksiya xatoingiz bitta tebranishning 25% i boʻlardi, 20 ta tebranishning (16 s) esa atigi 1% ga yaqini. 20 ga boʻlish bu kichik foizni saqlab qoladi.', h: 'Qancha uzoq vaqtlamang, reaksiya xatoingiz bir xil.' },
  },
  {
    t: 'num', a: 0.07, u: 'm³', d: 2, tol: 0.02,
    en: { p: 'Estimate the volume of a 70 kg person, taking the body’s density to be about the same as water’s, 1000 kg/m³.', s: ['V = m / ρ', 'V = 70 / 1000', 'V = 0.07 m³'], e: 'About 0.07 m³, or 70 litres. People float in water because their density is close to, and with air in the lungs a little below, that of water.', h: 'Use V = m / ρ.' },
    uz: { p: 'Tana zichligini taxminan suvnikidek, 1000 kg/m³ deb olib, 70 kg li odamning hajmini baholang.', s: ['V = m / ρ', 'V = 70 / 1000', 'V = 0.07 m³'], e: 'Taxminan 0.07 m³ yoki 70 litr. Odamlar suvda suzadi, chunki ularning zichligi suvnikiga yaqin, oʻpkadagi havo bilan esa biroz past.', h: 'V = m / ρ dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which is the best estimate of the number of seconds in a year?', o: ['3 × 10⁷ s', '3 × 10⁵ s', '3 × 10⁹ s', '3 × 10³ s'], e: '365 × 24 × 3600 ≈ 3.2 × 10⁷ s. Physicists often remember “a year is about π × 10⁷ seconds”.', h: 'Days × hours × seconds per hour.' },
    uz: { p: 'Bir yildagi soniyalar sonining eng yaxshi bahosi qaysi?', o: ['3 × 10⁷ s', '3 × 10⁵ s', '3 × 10⁹ s', '3 × 10³ s'], e: '365 × 24 × 3600 ≈ 3.2 × 10⁷ s. Fiziklar koʻpincha “bir yil taxminan π × 10⁷ soniya” deb eslab qoladi.', h: 'Kunlar × soatlar × bir soatdagi soniyalar.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with a sensible estimate.', pairs: [['The mass of an apple', '0.1 kg'], ['The speed of sound in air', '340 m/s'], ['The time between two heartbeats', '1 s'], ['The height of a ten-storey building', '30 m']], e: 'Knowing a few everyday values like these lets you judge any answer quickly.', h: 'A storey is about 3 m tall.' },
    uz: { p: 'Har bir kattalikni oʻrinli baho bilan moslang.', pairs: [['Olmaning massasi', '0.1 kg'], ['Havodagi tovush tezligi', '340 m/s'], ['Ikki yurak urishi orasidagi vaqt', '1 s'], ['Oʻn qavatli binoning balandligi', '30 m']], e: 'Shunga oʻxshash bir nechta kundalik qiymatlarni bilish har qanday javobni tez baholashga imkon beradi.', h: 'Bir qavat taxminan 3 m baland.' },
  },
]);

export const fEstimation: Lesson = {
  id: 'f-estimation',
  title: 'Estimation and Orders of Magnitude',
  tagline: 'Get the size right before you get the digits right',
  level: 2,
  hook: 'Without counting, could you guess how many breaths you take in a year — and be right to within a factor of two?',
  teaser: 'Next time: percentages, and how to say how far a result is from the expected value.',
  concepts: [
    { heading: 'Why estimate', body: 'An **estimate** is a quick, rough value. Physicists estimate to **check answers** (a cyclist at 450 m/s must be a mistake), to **plan experiments** and to judge whether an effect matters. A good estimate is usually within a factor of two or three.' },
    { heading: 'Orders of magnitude', body: 'The **order of magnitude** of a value is its nearest power of ten. Write it as a × 10ⁿ: if a is small (below about 3) it is **10ⁿ**; if a is about 3 or more, round up to **10ⁿ⁺¹**. Two values that differ by 10⁵ are **five orders of magnitude** apart.' },
    { heading: 'Fermi estimates', body: 'Break a hard question into quantities you can guess, **round each to one significant figure** and combine them. Heartbeats in a day: 70 a minute × 60 × 24 ≈ **10⁵**. Errors in the separate guesses partly cancel, so the final power of ten is usually right.' },
    { heading: 'Measure many, divide', body: 'When one item is too small or too quick to measure well, measure **many together** and divide: a 500-sheet stack gives the thickness of one sheet; 20 swings give one period. The reading uncertainty is shared among all of them, so the result is far more precise.' },
  ],
  formulas: [
    {
      name: 'Measuring one by measuring many',
      expr: 'x = X / N',
      vars: [
        { sym: 'x', meaning: 'the size of one item (or the time for one event)', unit: 'any' },
        { sym: 'X', meaning: 'the total measured for N items together', unit: 'any' },
        { sym: 'N', meaning: 'the number of items or events', unit: '—' },
      ],
      note: 'The uncertainty in X is divided by N too, so counting more items gives a more precise x.',
    },
  ],
  visual: { kind: 'prefix-scale', caption: 'Slide across the powers of ten. Each step is one order of magnitude: ten times bigger or smaller.' },
  worked: {
    title: 'A Fermi estimate: breaths in a year',
    steps: ['Guess about 15 breaths per minute', 'Per day: 15 × 60 × 24 ≈ 20 000 breaths', 'Per year: 20 000 × 365 ≈ 7 000 000 breaths', '7 × 10⁶ rounds up to an order of magnitude of 10⁷', 'Check: 15 a minute is one breath every 4 s — sensible'],
  },
  objectives: ['Estimate everyday quantities and use them to check answers', 'Find the order of magnitude of a value and compare values in orders of magnitude', 'Make a Fermi estimate, and measure small or quick things by measuring many'],
  realWorld: 'Before building anything, engineers make a back-of-the-envelope estimate of loads, costs and energy. If the rough number is wildly off, they find out before money is spent.',
  questions: estimationQs.questions,
  review: ['An estimate gets the size right; it does not need to be exact.', 'The order of magnitude is the nearest power of ten.', 'Fermi estimate: split, round to one significant figure, combine, check.', 'Measure many and divide to measure one small or quick thing precisely.'],
};

export const fEstimationUz: LessonPack = {
  c: [
    ['Nima uchun baholash kerak', '**Baho** — tezkor, taxminiy qiymat. Fiziklar **javoblarni tekshirish** (450 m/s tezlikdagi velosipedchi xato boʻlishi kerak), **tajribalarni rejalashtirish** va biror taʼsir muhimmi yoki yoʻqligini aniqlash uchun baholaydi. Yaxshi baho odatda ikki-uch baravar aniqlikda boʻladi.'],
    ['Kattalik tartibi', 'Qiymatning **kattalik tartibi** — unga eng yaqin oʻnning darajasi. Uni a × 10ⁿ koʻrinishida yozing: agar a kichik boʻlsa (taxminan 3 dan kam), u **10ⁿ**; agar a taxminan 3 yoki undan katta boʻlsa, **10ⁿ⁺¹** gacha yaxlitlang. 10⁵ ga farq qiladigan ikki qiymat bir-biridan **besh tartib** uzoqda.'],
    ['Fermi bahosi', 'Qiyin savolni taxmin qilish mumkin boʻlgan kattaliklarga ajrating, **har birini bitta qiymatli raqamgacha yaxlitlang** va birlashtiring. Bir kundagi yurak urishlari: daqiqasiga 70 × 60 × 24 ≈ **10⁵**. Alohida taxminlardagi xatolar qisman bir-birini yoʻqqa chiqaradi, shuning uchun oxirgi oʻnning darajasi odatda toʻgʻri chiqadi.'],
    ['Koʻpini oʻlchab, boʻling', 'Bitta narsa yaxshi oʻlchash uchun juda kichik yoki juda tez boʻlsa, **koʻpini birga** oʻlchab, boʻling: 500 varaqli pachka bitta varaq qalinligini beradi; 20 ta tebranish bitta davrni beradi. Oʻqish noaniqligi ularning hammasiga taqsimlanadi, shuning uchun natija ancha aniq boʻladi.'],
  ],
  f: [
    { n: 'Koʻpini oʻlchab, bittasini topish', v: ['bitta narsaning oʻlchami (yoki bitta hodisa vaqti)', 'N ta narsa uchun birga oʻlchangan jami', 'narsalar yoki hodisalar soni'], note: 'X dagi noaniqlik ham N ga boʻlinadi, shuning uchun koʻproq narsani sanash aniqroq x beradi.' },
  ],
  cap: 'Oʻnning darajalari boʻylab suring. Har bir qadam — bitta kattalik tartibi: oʻn baravar katta yoki kichik.',
  w: { t: 'Fermi bahosi: bir yildagi nafaslar', s: ['Daqiqasiga taxminan 15 ta nafas deb olamiz', 'Bir kunda: 15 × 60 × 24 ≈ 20 000 ta nafas', 'Bir yilda: 20 000 × 365 ≈ 7 000 000 ta nafas', '7 × 10⁶ yuqoriga yaxlitlanib, 10⁷ kattalik tartibini beradi', 'Tekshiruv: daqiqasiga 15 ta — har 4 s da bitta nafas, oʻrinli'] },
  obj: ['Kundalik kattaliklarni baholash va ulardan javoblarni tekshirishda foydalanish', 'Qiymatning kattalik tartibini topish va qiymatlarni tartiblar boʻyicha solishtirish', 'Fermi bahosini chiqarish hamda kichik yoki tez narsalarni koʻpini oʻlchab topish'],
  rw: 'Biror narsani qurishdan oldin muhandislar yuklar, xarajatlar va energiyani tezkor taxminiy hisoblaydi. Agar taxminiy son juda notoʻgʻri boʻlsa, ular buni pul sarflanmasdan oldin bilib oladi.',
  r: ['Baho kattalikni toʻgʻri topadi; u aniq boʻlishi shart emas.', 'Kattalik tartibi — eng yaqin oʻnning darajasi.', 'Fermi bahosi: ajrating, bitta qiymatli raqamgacha yaxlitlang, birlashtiring, tekshiring.', 'Bitta kichik yoki tez narsani aniq oʻlchash uchun koʻpini oʻlchab, boʻling.'],
  hk: 'Sanamasdan turib, bir yilda necha marta nafas olishingizni taxmin qila olasizmi — va ikki baravar aniqlikda topa olasizmi?',
  tz: 'Keyingi safar: foizlar va natija kutilgan qiymatdan qanchalik uzoq ekanini qanday aytish.',
  q: estimationQs.uz,
};

// ─────────────────────── Percentages and Percentage Difference ───────────────────────

const percentQs = bank('f-percent', [
  {
    t: 'num', a: 25, u: '%', d: 1,
    en: { p: 'What is 15 out of 60 as a percentage?', s: ['fraction = 15 / 60 = 0.25', 'percentage = 0.25 × 100%', '= 25%'], e: 'A percentage is a fraction of 100: 15/60 = 0.25 = 25%.', h: 'Divide, then multiply by 100.' },
    uz: { p: '60 dan 15 necha foiz?', s: ['ulush = 15 / 60 = 0.25', 'foiz = 0.25 × 100%', '= 25%'], e: 'Foiz — 100 ning ulushi: 15/60 = 0.25 = 25%.', h: 'Boʻling, soʻng 100 ga koʻpaytiring.' },
  },
  {
    t: 'num', a: 75, u: '%', d: 1,
    en: { p: 'A motor takes in 200 J of electrical energy and gives out 150 J of useful kinetic energy. What is its efficiency?', s: ['efficiency = useful output / total input × 100%', '= 150 / 200 × 100%', '= 75%'], e: 'Three quarters of the input is useful; the other 50 J is wasted, mostly as heat and sound.', h: 'Useful output divided by total input.' },
    uz: { p: 'Motor 200 J elektr energiyasini oladi va 150 J foydali kinetik energiya beradi. Uning foydali ish koeffitsiyenti (FIK) qancha?', s: ['FIK = foydali chiqish / jami kirish × 100%', '= 150 / 200 × 100%', '= 75%'], e: 'Kirishning toʻrtdan uch qismi foydali; qolgan 50 J asosan issiqlik va tovush sifatida isrof boʻladi.', h: 'Foydali chiqishni jami kirishga boʻling.' },
  },
  {
    t: 'num', a: 15, u: '%', d: 2,
    en: { p: 'A spring 20.0 cm long is stretched to 23.0 cm. What is the percentage increase in its length?', s: ['change = 23.0 − 20.0 = 3.0 cm', 'percentage change = 3.0 / 20.0 × 100%', '= 15%'], e: 'Always divide the change by the ORIGINAL value: 3.0 / 20.0 = 15%.', h: 'Divide the change by the starting length.' },
    uz: { p: 'Uzunligi 20.0 cm boʻlgan prujina 23.0 cm gacha choʻziladi. Uzunligining foiz ortishi qancha?', s: ['oʻzgarish = 23.0 − 20.0 = 3.0 cm', 'foiz oʻzgarish = 3.0 / 20.0 × 100%', '= 15%'], e: 'Oʻzgarishni har doim DASTLABKI qiymatga boʻling: 3.0 / 20.0 = 15%.', h: 'Oʻzgarishni boshlangʻich uzunlikka boʻling.' },
  },
  {
    t: 'num', a: 20, u: '%', d: 2,
    en: { p: 'A car slows from 25 m/s to 20 m/s. By what percentage does its speed decrease?', s: ['change = 25 − 20 = 5 m/s', 'percentage decrease = 5 / 25 × 100%', '= 20%'], e: 'The decrease is 5 m/s out of the original 25 m/s: 20%.', h: 'Divide by the speed it started with.', m: 'Dividing by 20 m/s gives 25%, which uses the new value instead of the original.' },
    uz: { p: 'Mashina 25 m/s dan 20 m/s gacha sekinlashadi. Uning tezligi necha foizga kamayadi?', s: ['oʻzgarish = 25 − 20 = 5 m/s', 'foiz kamayish = 5 / 25 × 100%', '= 20%'], e: 'Kamayish dastlabki 25 m/s dan 5 m/s: 20%.', h: 'U boshlagan tezlikka boʻling.', m: '20 m/s ga boʻlish 25% beradi, bu dastlabki qiymat oʻrniga yangisidan foydalanadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A student measures g = 9.6 m/s². The accepted value is 9.81 m/s². What is the percentage difference?', o: ['2.1%', '0.21%', '21%', '2.2%'], e: '|9.6 − 9.81| / 9.81 × 100% = 0.21 / 9.81 × 100% ≈ 2.1%. Divide by the accepted value, not the measured one (which gives 2.2%).', h: 'Divide the difference by the accepted value.' },
    uz: { p: 'Oʻquvchi g = 9.6 m/s² ni oʻlchaydi. Qabul qilingan qiymat 9.81 m/s². Foiz farqi qancha?', o: ['2.1%', '0.21%', '21%', '2.2%'], e: '|9.6 − 9.81| / 9.81 × 100% = 0.21 / 9.81 × 100% ≈ 2.1%. Oʻlchangan qiymatga emas (u 2.2% beradi), qabul qilingan qiymatga boʻling.', h: 'Farqni qabul qilingan qiymatga boʻling.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A 10% increase followed by a 10% decrease brings a quantity back to its starting value.', e: 'False. The decrease is 10% of a bigger number: 100 → 110 → 99. Percentages multiply (1.1 × 0.9 = 0.99); they do not simply add.', h: 'Try it with 100.' },
    uz: { p: '10% ortishdan keyingi 10% kamayish kattalikni boshlangʻich qiymatiga qaytaradi.', e: 'Notoʻgʻri. Kamayish kattaroq sonning 10% i: 100 → 110 → 99. Foizlar koʻpaytiriladi (1.1 × 0.9 = 0.99); ular shunchaki qoʻshilmaydi.', h: 'Buni 100 bilan sinab koʻring.' },
  },
  {
    t: 'num', a: 198, u: '', d: 3,
    en: { p: 'A value of 200 increases by 10% and then decreases by 10%. What is the final value?', s: ['after +10%: 200 × 1.10 = 220', 'after −10%: 220 × 0.90', '= 198'], e: 'The final value is 198, 1% less than where it started, because the second 10% is taken from 220.', h: 'Multiply by 1.10, then by 0.90.' },
    uz: { p: '200 qiymat 10% ga ortadi, soʻng 10% ga kamayadi. Oxirgi qiymat qancha?', s: ['+10% dan keyin: 200 × 1.10 = 220', '−10% dan keyin: 220 × 0.90', '= 198'], e: 'Oxirgi qiymat 198, boshlangʻichidan 1% kam, chunki ikkinchi 10% 220 dan olinadi.', h: '1.10 ga, soʻng 0.90 ga koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Taking 50% of a quantity gives you…', o: ['half of it', 'twice it', 'one fiftieth of it', '50 more than it'], e: '50% = 50/100 = ½, so taking 50% of something halves it.', h: 'Per cent means “out of a hundred”.' },
    uz: { p: 'Kattalikning 50% ini olsangiz, bu…', o: ['uning yarmi', 'uning ikki baravari', 'uning ellikdan biri', 'undan 50 ta koʻp'], e: '50% = 50/100 = ½, demak biror narsaning 50% ini olish uni yarmiga kamaytiradi.', h: 'Foiz “yuzdan” degan maʼnoni bildiradi.' },
  },
  {
    t: 'fill', a: 60, u: '%', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A machine with an efficiency of 40% wastes ___ % of the energy put into it.', e: 'Useful plus wasted energy must add up to the input: 100% − 40% = 60% wasted.', h: 'Energy is conserved: the two parts add up to 100%.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'FIKi 40% boʻlgan mashina unga berilgan energiyaning ___ % ini isrof qiladi.', e: 'Foydali va isrof boʻlgan energiya birgalikda kirishga teng boʻlishi kerak: 100% − 40% = 60% isrof.', h: 'Energiya saqlanadi: ikki qism birgalikda 100% ni tashkil qiladi.' },
  },
  {
    t: 'num', a: 5, u: '%', d: 2,
    en: { p: 'A time is measured as 2.0 s ± 0.1 s. What is its percentage uncertainty?', s: ['percentage uncertainty = uncertainty / value × 100%', '= 0.1 / 2.0 × 100%', '= 5%'], e: 'The ±0.1 s is 5% of the measured 2.0 s.', h: 'Divide the uncertainty by the value.' },
    uz: { p: 'Vaqt 2.0 s ± 0.1 s deb oʻlchangan. Uning foiz noaniqligi qancha?', s: ['foiz noaniqlik = noaniqlik / qiymat × 100%', '= 0.1 / 2.0 × 100%', '= 5%'], e: '±0.1 s oʻlchangan 2.0 s ning 5% i.', h: 'Noaniqlikni qiymatga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A class measures the speed of sound as 330 m/s ± 15 m/s (a 4.5% uncertainty). The accepted value is 343 m/s, a 3.8% difference. What should they conclude?', o: ['It agrees: the 3.8% difference is smaller than the 4.5% uncertainty', 'It disagrees, because 330 is not 343', 'Their uncertainty must be wrong', 'Percentages cannot be compared'], e: 'A result agrees with the accepted value when the difference is within the uncertainty. 343 lies inside 330 ± 15 = 315 to 345 m/s.', h: 'Is 343 inside the range 315 to 345?' },
    uz: { p: 'Sinf tovush tezligini 330 m/s ± 15 m/s (4.5% noaniqlik) deb oʻlchaydi. Qabul qilingan qiymat 343 m/s, farq 3.8%. Ular qanday xulosa qilishi kerak?', o: ['Mos keladi: 3.8% farq 4.5% noaniqlikdan kichik', 'Mos kelmaydi, chunki 330 — bu 343 emas', 'Ularning noaniqligi notoʻgʻri boʻlishi kerak', 'Foizlarni solishtirib boʻlmaydi'], e: 'Farq noaniqlik doirasida boʻlsa, natija qabul qilingan qiymatga mos keladi. 343 qiymati 330 ± 15 = 315 dan 345 m/s gacha oraliqda yotadi.', h: '343 qiymati 315 dan 345 gacha oraliqdami?' },
  },
  {
    t: 'num', a: 4, u: '%', d: 2, tol: 0.02,
    en: { p: 'A pendulum experiment gives g = 10.2 m/s². What is the percentage difference from the accepted 9.81 m/s²?', s: ['difference = 10.2 − 9.81 = 0.39 m/s²', '% difference = 0.39 / 9.81 × 100%', '≈ 4.0%'], e: 'The result is about 4.0% too high.', h: 'Difference ÷ accepted value × 100%.' },
    uz: { p: 'Mayatnik tajribasi g = 10.2 m/s² beradi. Qabul qilingan 9.81 m/s² dan foiz farqi qancha?', s: ['farq = 10.2 − 9.81 = 0.39 m/s²', 'foiz farqi = 0.39 / 9.81 × 100%', '≈ 4.0%'], e: 'Natija taxminan 4.0% ga katta.', h: 'Farq ÷ qabul qilingan qiymat × 100%.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each calculation with how it is worked out.', pairs: [['Efficiency', 'useful output ÷ total input × 100%'], ['Percentage change', '(new − old) ÷ old × 100%'], ['Percentage difference', '|measured − accepted| ÷ accepted × 100%'], ['Percentage uncertainty', 'uncertainty ÷ value × 100%']], e: 'Every one is a fraction × 100%. The skill is choosing the right thing to divide by.', h: 'Look at what goes on the bottom of each fraction.' },
    uz: { p: 'Har bir hisobni u qanday bajarilishi bilan moslang.', pairs: [['FIK', 'foydali chiqish ÷ jami kirish × 100%'], ['Foiz oʻzgarish', '(yangi − eski) ÷ eski × 100%'], ['Foiz farqi', '|oʻlchangan − qabul qilingan| ÷ qabul qilingan × 100%'], ['Foiz noaniqlik', 'noaniqlik ÷ qiymat × 100%']], e: 'Ularning har biri — ulush × 100%. Mahorat — nimaga boʻlishni toʻgʻri tanlashda.', h: 'Har bir kasrning maxrajiga qarang.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student works out a percentage change. Which line is wrong?', lines: ['A trolley’s speed rises from 4.0 m/s to 5.0 m/s', 'change = 5.0 − 4.0 = 1.0 m/s', 'percentage change = 1.0 / 5.0 × 100%', '= 20% increase'], e: 'The change must be divided by the original speed, 4.0 m/s: 1.0 / 4.0 = 25% increase.', h: 'Which speed was the starting value?' },
    uz: { p: 'Oʻquvchi foiz oʻzgarishni hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['Aravacha tezligi 4.0 m/s dan 5.0 m/s gacha ortadi', 'oʻzgarish = 5.0 − 4.0 = 1.0 m/s', 'foiz oʻzgarish = 1.0 / 5.0 × 100%', '= 20% ortish'], e: 'Oʻzgarishni dastlabki tezlikka, 4.0 m/s ga boʻlish kerak: 1.0 / 4.0 = 25% ortish.', h: 'Qaysi tezlik boshlangʻich qiymat edi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for comparing your measured g with the accepted value in order.', items: ['Measure g several times and find the mean', 'Estimate the uncertainty of the mean', 'Work out the percentage difference from 9.81 m/s²', 'Work out the percentage uncertainty of your result', 'Compare the two percentages to decide whether your result agrees'], e: 'Without an uncertainty you cannot say whether a difference matters. Comparing the two percentages answers that.', h: 'You need both percentages before you can compare them.' },
    uz: { p: 'Oʻlchagan g ni qabul qilingan qiymat bilan solishtirish bosqichlarini tartiblang.', items: ['g ni bir necha marta oʻlchab, oʻrtachasini topish', 'Oʻrtacha qiymatning noaniqligini baholash', '9.81 m/s² dan foiz farqini hisoblash', 'Natijangizning foiz noaniqligini hisoblash', 'Natijangiz mos keladimi, hal qilish uchun ikki foizni solishtirish'], e: 'Noaniqliksiz farq muhimmi yoki yoʻqligini aytib boʻlmaydi. Ikki foizni solishtirish bunga javob beradi.', h: 'Solishtirishdan oldin ikkala foiz ham kerak.' },
  },
  {
    t: 'num', a: 10, u: '%', d: 2,
    en: { p: 'An old filament bulb is supplied with 60 J of electrical energy and gives out 6 J as light. What is its efficiency?', s: ['efficiency = useful output / total input × 100%', '= 6 / 60 × 100%', '= 10%'], e: 'Only 10% becomes light; 90% heats the room. An LED giving the same light needs about a sixth of the energy.', h: 'The useful output here is light.' },
    uz: { p: 'Eski choʻgʻlanma lampaga 60 J elektr energiyasi beriladi va u 6 J ni yorugʻlik sifatida chiqaradi. Uning FIKi qancha?', s: ['FIK = foydali chiqish / jami kirish × 100%', '= 6 / 60 × 100%', '= 10%'], e: 'Faqat 10% yorugʻlikka aylanadi; 90% xonani isitadi. Xuddi shunday yorugʻlik beradigan LED taxminan oltidan bir energiya talab qiladi.', h: 'Bu yerda foydali chiqish — yorugʻlik.' },
  },
  {
    t: 'num', a: 500, u: 'J', d: 3,
    en: { p: 'A pulley system is 25% efficient. It is given 2000 J of energy. How much useful work does it do?', s: ['useful output = efficiency × input', '= 0.25 × 2000', '= 500 J'], e: 'Rearranging efficiency = output / input gives output = 0.25 × 2000 J = 500 J.', h: 'Change 25% to 0.25 first.' },
    uz: { p: 'Blok tizimining FIKi 25%. Unga 2000 J energiya beriladi. U qancha foydali ish bajaradi?', s: ['foydali chiqish = FIK × kirish', '= 0.25 × 2000', '= 500 J'], e: 'FIK = chiqish / kirish ni almashtirsak chiqish = 0.25 × 2000 J = 500 J boʻladi.', h: 'Avval 25% ni 0.25 ga aylantiring.' },
  },
  {
    t: 'num', a: 500, u: 'J', d: 3,
    en: { p: 'A motor is 80% efficient and gives out 400 J of useful energy. How much energy was put in?', s: ['input = useful output / efficiency', '= 400 / 0.80', '= 500 J'], e: 'The input must be larger than the output: 500 J in, 400 J useful, 100 J wasted.', h: 'Divide the output by 0.80.', m: 'Multiplying 400 by 0.80 gives 320 J — less than the output, which is impossible.' },
    uz: { p: 'Motor FIKi 80% va u 400 J foydali energiya beradi. Unga qancha energiya berilgan?', s: ['kirish = foydali chiqish / FIK', '= 400 / 0.80', '= 500 J'], e: 'Kirish chiqishdan katta boʻlishi kerak: 500 J kirdi, 400 J foydali, 100 J isrof.', h: 'Chiqishni 0.80 ga boʻling.', m: '400 ni 0.80 ga koʻpaytirish 320 J beradi — chiqishdan kam, bu mumkin emas.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A real machine can have an efficiency of more than 100%.', e: 'False. That would mean getting out more energy than you put in, which breaks the conservation of energy. Real machines are always below 100%.', h: 'Can energy be created?' },
    uz: { p: 'Haqiqiy mashinaning FIKi 100% dan koʻp boʻlishi mumkin.', e: 'Notoʻgʻri. Bu berilganidan koʻproq energiya olish degani boʻlardi, bu esa energiyaning saqlanish qonunini buzadi. Haqiqiy mashinalarning FIKi har doim 100% dan past.', h: 'Energiyani yaratish mumkinmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A town grows from 2000 to 2500 people; a village grows from 100 to 150. Which grows by the larger percentage?', o: ['The village: 50% against the town’s 25%', 'The town, because it gained more people', 'Both grew by the same percentage', 'They cannot be compared'], e: 'The town gained more people (500 against 50) but the village grew by a bigger fraction of its size: 50/100 = 50%, 500/2000 = 25%.', h: 'Divide each change by its own starting value.' },
    uz: { p: 'Shahar 2000 dan 2500 kishigacha, qishloq esa 100 dan 150 kishigacha oʻsadi. Qaysi biri kattaroq foizga oʻsadi?', o: ['Qishloq: shaharning 25% iga qarshi 50%', 'Shahar, chunki u koʻproq odamga oʻsdi', 'Ikkalasi bir xil foizga oʻsdi', 'Ularni solishtirib boʻlmaydi'], e: 'Shahar koʻproq odamga oʻsdi (50 ga qarshi 500), lekin qishloq oʻz kattaligining kattaroq ulushiga oʻsdi: 50/100 = 50%, 500/2000 = 25%.', h: 'Har bir oʻzgarishni oʻz boshlangʻich qiymatiga boʻling.' },
  },
  {
    t: 'num', a: 3, u: '%', d: 2, practical: true,
    en: { p: 'Practical: a pendulum string is labelled 1.00 m, but you measure it with a metre rule as 0.97 m. What is the percentage difference from the label?', s: ['difference = 1.00 − 0.97 = 0.03 m', '% difference = 0.03 / 1.00 × 100%', '= 3%'], e: 'A 3% shorter string would give a period about 1.5% shorter (T ∝ √L) — big enough to matter, so always measure lengths yourself.', h: 'Difference ÷ labelled value × 100%.' },
    uz: { p: 'Amaliy: mayatnik ipiga 1.00 m deb yozilgan, lekin uni metrli chizgʻich bilan 0.97 m deb oʻlchaysiz. Yozilgan qiymatdan foiz farqi qancha?', s: ['farq = 1.00 − 0.97 = 0.03 m', 'foiz farqi = 0.03 / 1.00 × 100%', '= 3%'], e: '3% qisqaroq ip taxminan 1.5% qisqaroq davr beradi (T ∝ √L) — bu muhim darajada katta, shuning uchun uzunliklarni doim oʻzingiz oʻlchang.', h: 'Farq ÷ yozilgan qiymat × 100%.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your free-fall result is g = 9.45 ± 0.20 m/s². The percentage difference from 9.81 m/s² is 3.7% and your percentage uncertainty is 2.1%. What is the best conclusion?', o: ['The difference is bigger than the uncertainty, so look for a systematic error such as a delay in the timing', 'The result agrees perfectly with 9.81 m/s²', 'Increase the uncertainty until it agrees', 'g must really be 9.45 m/s² in this room'], e: 'When the difference is larger than the uncertainty, something is pushing every result the same way — for example the timer starting late or the drop height measured wrongly.', h: 'Is 9.81 inside 9.45 ± 0.20?' },
    uz: { p: 'Amaliy: erkin tushish natijangiz g = 9.45 ± 0.20 m/s². 9.81 m/s² dan foiz farqi 3.7%, foiz noaniqligingiz esa 2.1%. Eng toʻgʻri xulosa qaysi?', o: ['Farq noaniqlikdan katta, demak vaqtlashdagi kechikish kabi sistematik xatoni izlash kerak', 'Natija 9.81 m/s² ga toʻliq mos keladi', 'Mos kelguncha noaniqlikni oshirish', 'Bu xonada g haqiqatan 9.45 m/s² boʻlishi kerak'], e: 'Farq noaniqlikdan katta boʻlsa, biror narsa har bir natijani bir tomonga itarmoqda — masalan, taymer kech ishga tushmoqda yoki tushish balandligi notoʻgʻri oʻlchangan.', h: '9.81 qiymati 9.45 ± 0.20 oraligʻidami?' },
  },
  {
    t: 'num', a: 30, u: '%', d: 2,
    en: { p: 'A 500 g block of ice is left to melt, and after an hour 350 g of ice remains. By what percentage has the mass of ice decreased?', s: ['decrease = 500 − 350 = 150 g', 'percentage decrease = 150 / 500 × 100%', '= 30%'], e: '150 g out of the original 500 g has melted: 30%.', h: 'Divide the loss by the original mass.' },
    uz: { p: '500 g muz boʻlagi erishga qoldiriladi va bir soatdan keyin 350 g muz qoladi. Muz massasi necha foizga kamaygan?', s: ['kamayish = 500 − 350 = 150 g', 'foiz kamayish = 150 / 500 × 100%', '= 30%'], e: 'Dastlabki 500 g dan 150 g eridi: 30%.', h: 'Yoʻqotishni dastlabki massaga boʻling.' },
  },
  {
    t: 'fill', a: 5, u: '%', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A 4.0 kg mass that a faulty balance reads as 4.2 kg has a percentage difference of ___ %.', e: '|4.2 − 4.0| / 4.0 × 100% = 0.2 / 4.0 × 100% = 5%.', h: 'Divide the difference by the true value.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Nosoz tarozi 4.2 kg deb koʻrsatgan 4.0 kg massaning foiz farqi ___ %.', e: '|4.2 − 4.0| / 4.0 × 100% = 0.2 / 4.0 × 100% = 5%.', h: 'Farqni haqiqiy qiymatga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'The side of a square tile is increased by 10%. By what percentage does its area increase?', o: ['21%', '10%', '20%', '100%'], e: 'Area ∝ side², so the area is multiplied by 1.1² = 1.21: an increase of 21%, not 20%.', h: 'Square 1.10.' },
    uz: { p: 'Kvadrat plitka tomoni 10% ga oshiriladi. Uning yuzasi necha foizga ortadi?', o: ['21%', '10%', '20%', '100%'], e: 'Yuza ∝ tomon², shuning uchun yuza 1.1² = 1.21 ga koʻpayadi: 20% emas, 21% ortish.', h: '1.10 ni kvadratga oshiring.' },
  },
]);

export const fPercent: Lesson = {
  id: 'f-percent',
  title: 'Percentages and Percentage Difference',
  tagline: 'How big is a change compared with where it started?',
  level: 2,
  hook: 'A shop advertises “50% off, then a further 50% off”. Is the item now free?',
  teaser: 'Next time: quantities that have a direction as well as a size.',
  concepts: [
    { heading: 'Percentages and efficiency', body: 'A **percentage** is a fraction of 100: part ÷ whole × 100%. **Efficiency** is the useful energy out as a percentage of the total energy in. Because energy is conserved, a real machine is always **below 100%**; the rest is wasted, usually as heat.' },
    { heading: 'Percentage change', body: 'Percentage change = **(new − old) ÷ old × 100%**. Always divide by the **original** value. Percentages **multiply**, they do not add: +10% then −10% gives 1.1 × 0.9 = 0.99 of the start — 1% less.' },
    { heading: 'Percentage difference', body: 'To compare a measurement with an accepted value, use **|measured − accepted| ÷ accepted × 100%**. A measured g of 9.6 m/s² is **2.1%** below 9.81 m/s².' },
    { heading: 'Does the result agree?', body: 'Compare the percentage difference with the **percentage uncertainty** of your result. If the difference is **smaller**, your result agrees with the accepted value. If it is clearly **larger**, look for a systematic error — something that shifts every reading the same way.' },
  ],
  formulas: [
    {
      name: 'Percentage change',
      expr: 'percentage change = (new − old) / old × 100%',
      vars: [
        { sym: 'new', meaning: 'the value after the change', unit: 'any' },
        { sym: 'old', meaning: 'the original value', unit: 'the same unit' },
      ],
      note: 'Positive for an increase, negative for a decrease. Always divide by the original value.',
    },
    {
      name: 'Percentage difference',
      expr: '% difference = |measured − accepted| / accepted × 100%',
      vars: [
        { sym: 'measured', meaning: 'your experimental result', unit: 'any' },
        { sym: 'accepted', meaning: 'the accepted (reference) value', unit: 'the same unit' },
      ],
      note: 'Compare it with your percentage uncertainty to decide whether the result agrees.',
    },
  ],
  visual: { kind: 'precision-target', caption: 'Accuracy is how close results land to the accepted value — the percentage difference puts a number on it.' },
  worked: {
    title: 'Does a measured g agree?',
    steps: ['Measured: g = 9.70 ± 0.20 m/s²; accepted: 9.81 m/s²', '% difference = |9.70 − 9.81| / 9.81 × 100% = 1.1%', '% uncertainty = 0.20 / 9.70 × 100% = 2.1%', 'The difference (1.1%) is smaller than the uncertainty (2.1%)', 'So the result agrees with the accepted value'],
  },
  objectives: ['Calculate percentages, efficiency and percentage change, dividing by the right value', 'Calculate the percentage difference between a measured and an accepted value', 'Decide whether a result agrees with an accepted value by comparing the percentage difference with the percentage uncertainty'],
  realWorld: 'Energy labels on fridges and washing machines rank them by efficiency, and a few per cent difference adds up to a large saving over ten years of use.',
  questions: percentQs.questions,
  review: ['Percentage = part ÷ whole × 100%; efficiency is always below 100%.', 'Percentage change divides by the original value.', 'Percentages multiply: +10% then −10% is 1% down.', 'A result agrees if its percentage difference is within its percentage uncertainty.'],
};

export const fPercentUz: LessonPack = {
  c: [
    ['Foizlar va FIK', '**Foiz** — 100 ning ulushi: qism ÷ butun × 100%. **Foydali ish koeffitsiyenti (FIK)** — chiqqan foydali energiyaning jami kirgan energiyaga nisbati foizda. Energiya saqlangani uchun haqiqiy mashina FIKi doim **100% dan past**; qolgani isrof boʻladi, odatda issiqlik sifatida.'],
    ['Foiz oʻzgarish', 'Foiz oʻzgarish = **(yangi − eski) ÷ eski × 100%**. Har doim **dastlabki** qiymatga boʻling. Foizlar qoʻshilmaydi, **koʻpaytiriladi**: +10% dan keyin −10% boshlangʻichning 1.1 × 0.9 = 0.99 qismini beradi — 1% kam.'],
    ['Foiz farqi', 'Oʻlchashni qabul qilingan qiymat bilan solishtirish uchun **|oʻlchangan − qabul qilingan| ÷ qabul qilingan × 100%** dan foydalaning. Oʻlchangan 9.6 m/s² li g 9.81 m/s² dan **2.1%** past.'],
    ['Natija mos keladimi?', 'Foiz farqini natijangizning **foiz noaniqligi** bilan solishtiring. Agar farq **kichikroq** boʻlsa, natijangiz qabul qilingan qiymatga mos keladi. Agar u aniq **kattaroq** boʻlsa, sistematik xatoni — har bir oʻlchashni bir tomonga siljitadigan narsani izlang.'],
  ],
  f: [
    { n: 'Foiz oʻzgarish', v: ['oʻzgarishdan keyingi qiymat', 'dastlabki qiymat'], note: 'Ortishda musbat, kamayishda manfiy. Har doim dastlabki qiymatga boʻling.' },
    { n: 'Foiz farqi', v: ['tajriba natijangiz', 'qabul qilingan (maʼlumot) qiymat'], note: 'Natija mos keladimi, hal qilish uchun uni foiz noaniqligingiz bilan solishtiring.' },
  ],
  cap: 'Aniqlik — natijalar qabul qilingan qiymatga qanchalik yaqin tushishi; foiz farqi unga son beradi.',
  w: { t: 'Oʻlchangan g mos keladimi?', s: ['Oʻlchangan: g = 9.70 ± 0.20 m/s²; qabul qilingan: 9.81 m/s²', 'foiz farqi = |9.70 − 9.81| / 9.81 × 100% = 1.1%', 'foiz noaniqlik = 0.20 / 9.70 × 100% = 2.1%', 'Farq (1.1%) noaniqlikdan (2.1%) kichik', 'Demak natija qabul qilingan qiymatga mos keladi'] },
  obj: ['Foiz, FIK va foiz oʻzgarishni toʻgʻri qiymatga boʻlib hisoblash', 'Oʻlchangan va qabul qilingan qiymat orasidagi foiz farqini hisoblash', 'Foiz farqini foiz noaniqlik bilan solishtirib, natija qabul qilingan qiymatga mos keladimi, hal qilish'],
  rw: 'Muzlatkich va kir yuvish mashinalaridagi energiya yorliqlari ularni FIK boʻyicha tartiblaydi va bir necha foizlik farq oʻn yillik foydalanishda katta tejamga aylanadi.',
  r: ['Foiz = qism ÷ butun × 100%; FIK doim 100% dan past.', 'Foiz oʻzgarish dastlabki qiymatga boʻlinadi.', 'Foizlar koʻpaytiriladi: +10% dan keyin −10% — 1% pastga.', 'Foiz farqi foiz noaniqligi doirasida boʻlsa, natija mos keladi.'],
  hk: 'Doʻkon “50% chegirma, keyin yana 50% chegirma” deb eʼlon qiladi. Endi buyum tekinmi?',
  tz: 'Keyingi safar: kattaligidan tashqari yoʻnalishi ham boʻlgan kattaliklar.',
  q: percentQs.uz,
};

// ────────────────────────── Trigonometry for Physics ──────────────────────────

const trigQs = bank('f-trig', [
  {
    t: 'num', a: 5, u: 'm', d: 1,
    en: { p: 'A right-angled triangle has two shorter sides of 3 m and 4 m. How long is the hypotenuse?', s: ['c² = a² + b² = 3² + 4²', 'c² = 9 + 16 = 25', 'c = 5 m'], e: 'Pythagoras: the square on the hypotenuse equals the sum of the squares on the other two sides.', h: 'Square, add, then square-root.' },
    uz: { p: 'Toʻgʻri burchakli uchburchakning ikki qisqa tomoni 3 m va 4 m. Gipotenuza qancha uzun?', s: ['c² = a² + b² = 3² + 4²', 'c² = 9 + 16 = 25', 'c = 5 m'], e: 'Pifagor teoremasi: gipotenuza kvadrati qolgan ikki tomon kvadratlari yigʻindisiga teng.', h: 'Kvadratga oshiring, qoʻshing, soʻng kvadrat ildiz oling.' },
  },
  {
    t: 'num', a: 0.5, u: '', d: 1,
    en: { p: 'What is the value of sin 30°?', s: ['In a 30° right triangle the opposite side is half the hypotenuse', 'sin 30° = opposite / hypotenuse = 1/2', 'sin 30° = 0.5'], e: 'sin 30° = 0.5 exactly — one of the few values worth remembering.', h: 'Half of an equilateral triangle has a 30° angle.' },
    uz: { p: 'sin 30° ning qiymati qancha?', s: ['30° li toʻgʻri burchakli uchburchakda qarshisidagi katet gipotenuzaning yarmiga teng', 'sin 30° = qarshisidagi katet / gipotenuza = 1/2', 'sin 30° = 0.5'], e: 'sin 30° aynan 0.5 — eslab qolishga arziydigan kam sonli qiymatlardan biri.', h: 'Teng tomonli uchburchakning yarmida 30° li burchak bor.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a right-angled triangle, the hypotenuse is…', o: ['the longest side, opposite the right angle', 'the side next to the angle θ', 'the shortest side', 'the side opposite the angle θ'], e: 'The hypotenuse is always opposite the 90° angle and is always the longest side.', h: 'Where is it relative to the right angle?' },
    uz: { p: 'Toʻgʻri burchakli uchburchakda gipotenuza —…', o: ['toʻgʻri burchak qarshisidagi eng uzun tomon', 'θ burchak yonidagi tomon', 'eng qisqa tomon', 'θ burchak qarshisidagi tomon'], e: 'Gipotenuza har doim 90° li burchak qarshisida va har doim eng uzun tomon.', h: 'U toʻgʻri burchakka nisbatan qayerda?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which ratio is tan θ?', o: ['opposite / adjacent', 'adjacent / opposite', 'opposite / hypotenuse', 'adjacent / hypotenuse'], e: 'SOH CAH TOA: Sin = Opposite/Hypotenuse, Cos = Adjacent/Hypotenuse, Tan = Opposite/Adjacent.', h: 'Remember TOA.' },
    uz: { p: 'tan θ qaysi nisbat?', o: ['qarshisidagi katet / yonidagi katet', 'yonidagi katet / qarshisidagi katet', 'qarshisidagi katet / gipotenuza', 'yonidagi katet / gipotenuza'], e: 'sin = qarshisidagi katet / gipotenuza, cos = yonidagi katet / gipotenuza, tan = qarshisidagi katet / yonidagi katet.', h: 'Tangens gipotenuzadan foydalanmaydi.' },
  },
  {
    t: 'num', a: 5, u: 'm', d: 2,
    en: { p: 'A ramp is 10 m long and rises at 30° to the horizontal. How high is its top end?', s: ['height = opposite side; ramp = hypotenuse', 'height = 10 × sin 30° = 10 × 0.5', 'height = 5 m'], e: 'The height is opposite the 30° angle, so use sine: 5 m.', h: 'Which side is the height, relative to the 30° angle?' },
    uz: { p: 'Qiya tekislik 10 m uzun va gorizontga 30° burchak ostida koʻtariladi. Uning yuqori uchi qanchalik baland?', s: ['balandlik = qarshisidagi katet; qiya tekislik = gipotenuza', 'balandlik = 10 × sin 30° = 10 × 0.5', 'balandlik = 5 m'], e: 'Balandlik 30° li burchak qarshisida, shuning uchun sinusdan foydalaning: 5 m.', h: '30° li burchakka nisbatan balandlik qaysi tomon?' },
  },
  {
    t: 'num', a: 10, u: 'N', d: 2,
    en: { p: 'A 20 N force pulls at 60° above the horizontal. What is its horizontal component?', s: ['horizontal component = F cos θ (the side next to θ)', '= 20 × cos 60° = 20 × 0.5', '= 10 N'], e: 'The horizontal side is adjacent to the 60° angle, so use cosine.', h: 'Adjacent → cosine.' },
    uz: { p: '20 N kuch gorizontdan 60° yuqoriga tortadi. Uning gorizontal tashkil etuvchisi qancha?', s: ['gorizontal tashkil etuvchi = F cos θ (θ yonidagi tomon)', '= 20 × cos 60° = 20 × 0.5', '= 10 N'], e: 'Gorizontal tomon 60° li burchak yonida, shuning uchun kosinusdan foydalaning.', h: 'Yonidagi katet → kosinus.' },
  },
  {
    t: 'num', a: 45, u: '°', d: 2,
    en: { p: 'In a right-angled triangle the side opposite θ is 5 cm and the side adjacent to θ is 5 cm. What is θ?', s: ['tan θ = opposite / adjacent = 5 / 5 = 1', 'θ = tan⁻¹(1)', 'θ = 45°'], e: 'Equal shorter sides mean equal angles: 45° each.', h: 'Use the inverse tangent.' },
    uz: { p: 'Toʻgʻri burchakli uchburchakda θ qarshisidagi katet 5 cm, θ yonidagi katet ham 5 cm. θ qancha?', s: ['tan θ = qarshisidagi / yonidagi = 5 / 5 = 1', 'θ = tan⁻¹(1)', 'θ = 45°'], e: 'Teng katetlar teng burchaklarni bildiradi: har biri 45°.', h: 'Teskari tangensdan foydalaning.' },
  },
  {
    t: 'num', a: 53.1, u: '°', d: 3, tol: 0.02,
    en: { p: 'You walk 6 km east and then 8 km north. At what angle north of east is your final position from the start?', s: ['tan θ = north / east = 8 / 6 = 1.333', 'θ = tan⁻¹(1.333)', 'θ = 53.1°'], e: 'The displacement is 10 km (Pythagoras) at 53.1° north of east.', h: 'The angle is measured from the east line, so north is opposite.' },
    uz: { p: 'Siz 6 km sharqqa, soʻng 8 km shimolga yurasiz. Oxirgi vaziyatingiz boshlangʻich nuqtadan sharqdan shimolga qanday burchak ostida?', s: ['tan θ = shimol / sharq = 8 / 6 = 1.333', 'θ = tan⁻¹(1.333)', 'θ = 53.1°'], e: 'Koʻchish 10 km (Pifagor), sharqdan shimolga 53.1°.', h: 'Burchak sharq chizigʻidan oʻlchanadi, demak shimol — qarshisidagi katet.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The sine of an angle can be greater than 1.', e: 'False. sin θ = opposite / hypotenuse, and the hypotenuse is the longest side, so the ratio can never exceed 1. The same is true of cos θ.', h: 'Can the opposite side be longer than the hypotenuse?' },
    uz: { p: 'Burchak sinusi 1 dan katta boʻlishi mumkin.', e: 'Notoʻgʻri. sin θ = qarshisidagi katet / gipotenuza, gipotenuza esa eng uzun tomon, shuning uchun nisbat hech qachon 1 dan oshmaydi. cos θ uchun ham shunday.', h: 'Qarshisidagi katet gipotenuzadan uzun boʻlishi mumkinmi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'cos 60° = sin 30°.', e: 'True — both are 0.5. In a right triangle the two other angles add to 90°, and the side opposite one is adjacent to the other: cos θ = sin(90° − θ).', h: 'The two smaller angles of a right triangle add up to 90°.' },
    uz: { p: 'cos 60° = sin 30°.', e: 'Toʻgʻri — ikkalasi ham 0.5. Toʻgʻri burchakli uchburchakda qolgan ikki burchak yigʻindisi 90°, biri qarshisidagi tomon ikkinchisining yonida: cos θ = sin(90° − θ).', h: 'Toʻgʻri burchakli uchburchakning ikki kichik burchagi yigʻindisi 90°.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each value with its trigonometric ratio.', pairs: [['sin 30°', '0.50'], ['cos 0°', '1.00'], ['sin 45°', '0.71'], ['tan 60°', '1.73']], e: 'Worth remembering: sin 30° = cos 60° = 0.5; sin 45° = cos 45° ≈ 0.71; tan 45° = 1; tan 60° ≈ 1.73.', h: 'At 0°, the adjacent side equals the hypotenuse.' },
    uz: { p: 'Har bir trigonometrik nisbatni uning qiymati bilan moslang.', pairs: [['sin 30°', '0.50'], ['cos 0°', '1.00'], ['sin 45°', '0.71'], ['tan 60°', '1.73']], e: 'Eslab qolishga arziydi: sin 30° = cos 60° = 0.5; sin 45° = cos 45° ≈ 0.71; tan 45° = 1; tan 60° ≈ 1.73.', h: '0° da yonidagi katet gipotenuzaga teng.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding an angle from two known sides in order.', items: ['Sketch the triangle and mark the angle θ', 'Label the sides opposite, adjacent and hypotenuse relative to θ', 'Choose sin, cos or tan to match the two sides you know', 'Divide the two sides', 'Apply the inverse function on a calculator set to degrees'], e: 'The labels depend on which angle you are looking at, so mark θ first.', h: 'The side names only make sense once θ is marked.' },
    uz: { p: 'Ikki maʼlum tomondan burchakni topish bosqichlarini tartiblang.', items: ['Uchburchakni chizib, θ burchakni belgilash', 'Tomonlarni θ ga nisbatan qarshisidagi, yonidagi va gipotenuza deb belgilash', 'Maʼlum ikki tomonga mos sin, cos yoki tan ni tanlash', 'Ikki tomonni boʻlish', 'Gradusga sozlangan kalkulyatorda teskari funksiyani qoʻllash'], e: 'Belgilar qaysi burchakka qarayotganingizga bogʻliq, shuning uchun avval θ ni belgilang.', h: 'Tomonlar nomi faqat θ belgilangandan keyin maʼnoga ega.' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student resolves a 50 N force acting at 30° above the horizontal. Which line is the first mistake?', lines: ['The force is 50 N at 30° above the horizontal', 'Horizontal component = 50 sin 30°', '= 25 N', 'Vertical component = 50 cos 30° = 43 N'], e: 'The horizontal side is adjacent to the 30° angle, so it is 50 cos 30° = 43 N; the vertical one is 50 sin 30° = 25 N. The student swapped them.', h: 'Which component lies next to the 30° angle?' },
    uz: { p: 'Oʻquvchi gorizontdan 30° yuqoriga taʼsir qiluvchi 50 N kuchni tashkil etuvchilarga ajratadi. Birinchi xato qaysi qatorda?', lines: ['Kuch gorizontdan 30° yuqoriga yoʻnalgan 50 N', 'Gorizontal tashkil etuvchi = 50 sin 30°', '= 25 N', 'Vertikal tashkil etuvchi = 50 cos 30° = 43 N'], e: 'Gorizontal tomon 30° li burchak yonida, demak u 50 cos 30° = 43 N; vertikali esa 50 sin 30° = 25 N. Oʻquvchi ularning oʻrnini almashtirgan.', h: 'Qaysi tashkil etuvchi 30° li burchak yonida yotadi?' },
  },
  {
    t: 'fill', a: 10, u: 'cm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A right-angled triangle with shorter sides of 6 cm and 8 cm has a hypotenuse of ___ cm.', e: '√(36 + 64) = √100 = 10 cm — the 3-4-5 triangle doubled.', h: 'Square, add, square-root.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Katetlari 6 cm va 8 cm boʻlgan toʻgʻri burchakli uchburchakning gipotenuzasi ___ cm.', e: '√(36 + 64) = √100 = 10 cm — ikki baravar kattalashtirilgan 3-4-5 uchburchagi.', h: 'Kvadratga oshiring, qoʻshing, kvadrat ildiz oling.' },
  },
  {
    t: 'num', a: 4, u: 'm', d: 2,
    en: { p: 'A 5.0 m ladder leans against a wall with its foot 3.0 m from the wall. How high up the wall does it reach?', s: ['ladder = hypotenuse: h² = 5.0² − 3.0²', 'h² = 25 − 9 = 16', 'h = 4.0 m'], e: 'Rearranged Pythagoras: the unknown shorter side is √(c² − a²).', h: 'The ladder is the hypotenuse; subtract instead of add.' },
    uz: { p: '5.0 m narvon devorga suyangan, uning pastki uchi devordan 3.0 m uzoqda. U devorning qancha balandligiga yetadi?', s: ['narvon = gipotenuza: h² = 5.0² − 3.0²', 'h² = 25 − 9 = 16', 'h = 4.0 m'], e: 'Almashtirilgan Pifagor teoremasi: nomaʼlum katet √(c² − a²) ga teng.', h: 'Narvon — gipotenuza; qoʻshish oʻrniga ayiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Your calculator says sin 30 = −0.988. What is the most likely reason?', o: ['It is set to radians instead of degrees', 'sin 30° really is negative', 'The battery is low', 'You need to type 30 twice'], e: '30 radians is a very different angle from 30°. Physics problems in degrees need the calculator in DEG mode; check with sin 30 = 0.5.', h: 'Check the calculator’s angle mode.' },
    uz: { p: 'Kalkulyatoringiz sin 30 = −0.988 deb koʻrsatadi. Eng ehtimolli sabab nima?', o: ['U gradus oʻrniga radianga sozlangan', 'sin 30° haqiqatan manfiy', 'Batareya zaif', '30 ni ikki marta terish kerak'], e: '30 radian 30° dan butunlay boshqa burchak. Graduslardagi fizika masalalari uchun kalkulyator DEG rejimida boʻlishi kerak; sin 30 = 0.5 bilan tekshiring.', h: 'Kalkulyatorning burchak rejimini tekshiring.' },
  },
  {
    t: 'num', a: 20.7, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A plane climbs at 15° to the horizontal at a speed of 80 m/s. How fast is it gaining height?', s: ['vertical component = v sin θ', '= 80 × sin 15° = 80 × 0.2588', '= 20.7 m/s'], e: 'Only the vertical component of the velocity raises the plane: about 21 m/s, so it climbs 1 km in under a minute.', h: 'The vertical side is opposite the 15° angle.' },
    uz: { p: 'Samolyot gorizontga 15° burchak ostida 80 m/s tezlikda koʻtariladi. U qanchalik tez balandlik oladi?', s: ['vertikal tashkil etuvchi = v sin θ', '= 80 × sin 15° = 80 × 0.2588', '= 20.7 m/s'], e: 'Samolyotni faqat tezlikning vertikal tashkil etuvchisi koʻtaradi: taxminan 21 m/s, demak u bir daqiqaga yetmay 1 km koʻtariladi.', h: 'Vertikal tomon 15° li burchak qarshisida.' },
  },
  {
    t: 'num', a: 15, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A rope pulls a sledge at 37° above the horizontal. The horizontal component of the pull is 12 N. What is the tension in the rope?', s: ['horizontal = F cos θ, so F = horizontal / cos θ', 'F = 12 / cos 37° = 12 / 0.799', 'F = 15.0 N'], e: 'The full force is always bigger than either component: 15 N along the rope gives 12 N horizontally (and 9 N vertically).', h: 'Divide the component by cos 37°.' },
    uz: { p: 'Arqon chanani gorizontdan 37° yuqoriga tortadi. Tortishning gorizontal tashkil etuvchisi 12 N. Arqondagi taranglik qancha?', s: ['gorizontal = F cos θ, demak F = gorizontal / cos θ', 'F = 12 / cos 37° = 12 / 0.799', 'F = 15.0 N'], e: 'Toʻliq kuch har doim har bir tashkil etuvchidan katta: arqon boʻylab 15 N gorizontal 12 N (va vertikal 9 N) beradi.', h: 'Tashkil etuvchini cos 37° ga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A force F is tilted further and further from the horizontal, from 0° to 90°. What happens to its horizontal component, F cos θ?', o: ['It decreases from F to 0', 'It increases from 0 to F', 'It stays equal to F', 'It becomes negative'], e: 'cos 0° = 1 and cos 90° = 0. Pulling a sledge straight up gives no forward pull at all.', h: 'What are cos 0° and cos 90°?' },
    uz: { p: 'F kuch gorizontdan tobora koʻproq, 0° dan 90° gacha, ogʻdiriladi. Uning gorizontal tashkil etuvchisi F cos θ bilan nima boʻladi?', o: ['U F dan 0 gacha kamayadi', 'U 0 dan F gacha ortadi', 'U F ga tengligicha qoladi', 'U manfiy boʻladi'], e: 'cos 0° = 1 va cos 90° = 0. Chanani toʻgʻri yuqoriga tortish oldinga umuman tortmaydi.', h: 'cos 0° va cos 90° qancha?' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'For any angle θ, sin²θ + cos²θ = 1.', e: 'True. Divide Pythagoras, opp² + adj² = hyp², by hyp²: (opp/hyp)² + (adj/hyp)² = 1. This is why the components of a vector always rebuild its full size.', h: 'Divide Pythagoras by the square of the hypotenuse.' },
    uz: { p: 'Har qanday θ burchak uchun sin²θ + cos²θ = 1.', e: 'Toʻgʻri. Pifagor teoremasi qarshisidagi² + yonidagi² = gipotenuza² ni gipotenuza² ga boʻling: (qarshisidagi/gipotenuza)² + (yonidagi/gipotenuza)² = 1. Shu sababli vektor tashkil etuvchilari har doim uning toʻliq kattaligini qayta tiklaydi.', h: 'Pifagor teoremasini gipotenuza kvadratiga boʻling.' },
  },
  {
    t: 'num', a: 14.5, u: '°', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: to find the angle of a ramp in the lab, you measure its sloping length as 1.20 m and the height of its top end above the bench as 0.30 m. What is the angle of the ramp?', s: ['sin θ = opposite / hypotenuse = 0.30 / 1.20 = 0.25', 'θ = sin⁻¹(0.25)', 'θ = 14.5°'], e: 'Measuring two lengths and using sin⁻¹ is usually more precise than reading a protractor held against the ramp.', h: 'The height is opposite θ and the ramp is the hypotenuse.' },
    uz: { p: 'Amaliy: laboratoriyada qiya tekislik burchagini topish uchun uning qiya uzunligini 1.20 m, yuqori uchining stol ustidan balandligini esa 0.30 m deb oʻlchaysiz. Qiya tekislik burchagi qancha?', s: ['sin θ = qarshisidagi / gipotenuza = 0.30 / 1.20 = 0.25', 'θ = sin⁻¹(0.25)', 'θ = 14.5°'], e: 'Ikki uzunlikni oʻlchab, sin⁻¹ dan foydalanish odatda qiya tekislikka tutilgan transportirni oʻqishdan aniqroq.', h: 'Balandlik θ qarshisida, qiya tekislik esa gipotenuza.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in the projectile lab you launch a ball at 8.0 m/s at 40° above the horizontal. Which gives its horizontal speed?', o: ['8.0 × cos 40° ≈ 6.1 m/s', '8.0 × sin 40° ≈ 5.1 m/s', '8.0 × tan 40° ≈ 6.7 m/s', '8.0 / cos 40° ≈ 10.4 m/s'], e: 'The horizontal component is adjacent to the launch angle: v cos θ ≈ 6.1 m/s. It stays constant during the flight, which is why the horizontal spacing of the dots is even.', h: 'Horizontal is next to the launch angle.' },
    uz: { p: 'Amaliy: otilgan jism laboratoriyasida sharni gorizontdan 40° yuqoriga 8.0 m/s tezlikda otasiz. Qaysi biri uning gorizontal tezligini beradi?', o: ['8.0 × cos 40° ≈ 6.1 m/s', '8.0 × sin 40° ≈ 5.1 m/s', '8.0 × tan 40° ≈ 6.7 m/s', '8.0 / cos 40° ≈ 10.4 m/s'], e: 'Gorizontal tashkil etuvchi otish burchagi yonida: v cos θ ≈ 6.1 m/s. U parvoz davomida oʻzgarmaydi, shuning uchun nuqtalarning gorizontal oraligʻi bir tekis.', h: 'Gorizontal tomon otish burchagi yonida.' },
  },
  {
    t: 'num', a: 2.86, u: '°', d: 2, tol: 0.02,
    en: { p: 'A road rises 1.0 m for every 20 m measured horizontally. What angle does it make with the horizontal?', s: ['tan θ = rise / horizontal run = 1.0 / 20 = 0.05', 'θ = tan⁻¹(0.05)', 'θ = 2.86°'], e: 'A “5% gradient” road sign means exactly this: a rise of 5 m per 100 m, an angle of under 3°.', h: 'Rise and run are opposite and adjacent.' },
    uz: { p: 'Yoʻl gorizontal boʻyicha har 20 m ga 1.0 m koʻtariladi. U gorizont bilan qanday burchak hosil qiladi?', s: ['tan θ = koʻtarilish / gorizontal masofa = 1.0 / 20 = 0.05', 'θ = tan⁻¹(0.05)', 'θ = 2.86°'], e: '“5% qiyalik” yoʻl belgisi aynan shuni bildiradi: har 100 m ga 5 m koʻtarilish, 3° dan kam burchak.', h: 'Koʻtarilish va gorizontal masofa — qarshisidagi va yonidagi katetlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which side of a right-angled triangle is the “adjacent” side for an angle θ?', o: ['The side next to θ that is not the hypotenuse', 'The side opposite θ', 'The longest side', 'Any side that touches the right angle'], e: 'Two sides touch θ: the hypotenuse and the adjacent side. The adjacent side is the one that is not the hypotenuse.', h: 'Two sides touch θ. Which one is not the longest?' },
    uz: { p: 'Toʻgʻri burchakli uchburchakning qaysi tomoni θ burchak uchun “yonidagi katet”?', o: ['θ yonidagi, gipotenuza boʻlmagan tomon', 'θ qarshisidagi tomon', 'Eng uzun tomon', 'Toʻgʻri burchakka tegib turgan istalgan tomon'], e: 'θ ga ikki tomon tegib turadi: gipotenuza va yonidagi katet. Yonidagi katet — gipotenuza boʻlmagani.', h: 'θ ga ikki tomon tegadi. Qaysi biri eng uzun emas?' },
  },
  {
    t: 'num', a: 50.7, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A drone flies 120 m in a straight line at 25° north of east. How far north has it moved?', s: ['north = opposite the 25° angle measured from east', 'north = 120 × sin 25° = 120 × 0.4226', 'north = 50.7 m'], e: 'The north component is 50.7 m and the east component is 120 cos 25° = 108.8 m. Together they rebuild the 120 m by Pythagoras.', h: 'The angle is measured from east, so north is opposite it.' },
    uz: { p: 'Dron sharqdan shimolga 25° yoʻnalishda toʻgʻri chiziq boʻylab 120 m uchadi. U shimolga qancha siljigan?', s: ['shimol = sharqdan oʻlchangan 25° li burchak qarshisidagi tomon', 'shimol = 120 × sin 25° = 120 × 0.4226', 'shimol = 50.7 m'], e: 'Shimoliy tashkil etuvchi 50.7 m, sharqiy tashkil etuvchi esa 120 cos 25° = 108.8 m. Birgalikda ular Pifagor boʻyicha 120 m ni qayta tiklaydi.', h: 'Burchak sharqdan oʻlchanadi, demak shimol uning qarshisida.' },
  },
]);

export const fTrig: Lesson = {
  id: 'f-trig',
  title: 'Trigonometry for Physics',
  tagline: 'Sides and angles of right-angled triangles',
  level: 2,
  hook: 'Surveyors measured the heights of mountains long before anyone could climb them — with nothing but an angle and a distance. How?',
  teaser: 'Next time: subtracting vectors to find how a velocity changes.',
  concepts: [
    { heading: 'Right-angled triangles', body: 'The longest side, opposite the right angle, is the **hypotenuse**. **Pythagoras**: c² = a² + b². For an angle θ, the side across from it is the **opposite** side and the other side touching it is the **adjacent** side.' },
    { heading: 'Sine, cosine and tangent', body: '**sin θ = opposite / hypotenuse**, **cos θ = adjacent / hypotenuse**, **tan θ = opposite / adjacent** (SOH CAH TOA). sin and cos can never exceed 1, because the hypotenuse is the longest side.' },
    { heading: 'Finding angles', body: 'When you know two sides, the **inverse** functions give the angle: θ = sin⁻¹, cos⁻¹ or tan⁻¹ of the ratio. Set the calculator to **degrees** — check that sin 30 gives 0.5.' },
    { heading: 'Components in physics', body: 'A vector of size F at angle θ to the horizontal has components **F cos θ** (horizontal, adjacent) and **F sin θ** (vertical, opposite). Values worth knowing: sin 30° = cos 60° = 0.5, sin 45° = cos 45° ≈ 0.71, tan 45° = 1, and sin²θ + cos²θ = 1.' },
  ],
  formulas: [
    {
      name: 'Pythagoras’ theorem',
      expr: 'c = √(a² + b²)',
      vars: [
        { sym: 'c', meaning: 'the hypotenuse, opposite the right angle', unit: 'any length' },
        { sym: 'a, b', meaning: 'the two shorter sides', unit: 'the same unit' },
      ],
      note: 'Right-angled triangles only. Also gives the size of a vector from two perpendicular components.',
    },
    {
      name: 'Sine, cosine and tangent',
      expr: 'sin θ = opp / hyp,  cos θ = adj / hyp,  tan θ = opp / adj',
      vars: [
        { sym: 'θ', meaning: 'the angle being used', unit: '°' },
        { sym: 'opp', meaning: 'the side opposite θ', unit: 'any length' },
        { sym: 'adj', meaning: 'the side next to θ (not the hypotenuse)', unit: 'the same unit' },
        { sym: 'hyp', meaning: 'the hypotenuse', unit: 'the same unit' },
      ],
      note: 'Right-angled triangles only. Use sin⁻¹, cos⁻¹ or tan⁻¹ to find θ, with the calculator in degrees.',
    },
  ],
  visual: { kind: 'vector-add', caption: 'Put the two vectors at right angles. The resultant is the hypotenuse; its size comes from Pythagoras and its angle from tan θ.' },
  worked: {
    title: 'Height of a tree from an angle',
    steps: ['You stand 20 m from the foot of a tree and the top is 35° above the horizontal', 'The height is opposite 35°; the 20 m is adjacent', 'tan 35° = h / 20', 'h = 20 × tan 35° = 20 × 0.700', 'h = 14 m (plus the height of your eye)'],
  },
  objectives: ['Use Pythagoras’ theorem to find a side of a right-angled triangle', 'Use sin, cos and tan to find sides, and their inverses to find angles', 'Resolve a vector into horizontal and vertical components with F cos θ and F sin θ'],
  realWorld: 'Satellite navigation, surveying, roof design and every computer game that moves a character diagonally use these same three ratios.',
  questions: trigQs.questions,
  review: ['Pythagoras: c² = a² + b², with c the hypotenuse.', 'SOH CAH TOA; sin and cos are never more than 1.', 'Inverse functions give angles — calculator in degrees.', 'Components: F cos θ next to the angle, F sin θ opposite it.'],
};

export const fTrigUz: LessonPack = {
  c: [
    ['Toʻgʻri burchakli uchburchaklar', 'Toʻgʻri burchak qarshisidagi eng uzun tomon — **gipotenuza**. **Pifagor teoremasi**: c² = a² + b². θ burchak uchun uning roʻparasidagi tomon — **qarshisidagi katet**, unga tegib turgan boshqa tomon esa **yonidagi katet**.'],
    ['Sinus, kosinus va tangens', '**sin θ = qarshisidagi katet / gipotenuza**, **cos θ = yonidagi katet / gipotenuza**, **tan θ = qarshisidagi katet / yonidagi katet**. sin va cos hech qachon 1 dan oshmaydi, chunki gipotenuza eng uzun tomon.'],
    ['Burchaklarni topish', 'Ikki tomon maʼlum boʻlsa, **teskari** funksiyalar burchakni beradi: θ = nisbatning sin⁻¹, cos⁻¹ yoki tan⁻¹ i. Kalkulyatorni **gradusga** sozlang — sin 30 0.5 berishini tekshiring.'],
    ['Fizikadagi tashkil etuvchilar', 'Gorizontga θ burchak ostidagi F kattalikdagi vektorning tashkil etuvchilari **F cos θ** (gorizontal, yonidagi) va **F sin θ** (vertikal, qarshisidagi). Bilishga arziydigan qiymatlar: sin 30° = cos 60° = 0.5, sin 45° = cos 45° ≈ 0.71, tan 45° = 1 va sin²θ + cos²θ = 1.'],
  ],
  f: [
    { n: 'Pifagor teoremasi', v: ['toʻgʻri burchak qarshisidagi gipotenuza', 'ikki katet'], note: 'Faqat toʻgʻri burchakli uchburchaklar uchun. Ikki perpendikulyar tashkil etuvchidan vektor kattaligini ham beradi.' },
    { n: 'Sinus, kosinus va tangens', v: ['ishlatilayotgan burchak', 'θ qarshisidagi katet', 'θ yonidagi katet (gipotenuza emas)', 'gipotenuza'], note: 'Faqat toʻgʻri burchakli uchburchaklar uchun. θ ni topish uchun gradus rejimidagi kalkulyatorda sin⁻¹, cos⁻¹ yoki tan⁻¹ dan foydalaning.' },
  ],
  cap: 'Ikki vektorni toʻgʻri burchak ostida qoʻying. Teng taʼsir etuvchi — gipotenuza; uning kattaligi Pifagor teoremasidan, burchagi esa tan θ dan topiladi.',
  w: { t: 'Daraxt balandligini burchakdan topish', s: ['Siz daraxt tagidan 20 m narida turibsiz va uchi gorizontdan 35° yuqorida', 'Balandlik 35° qarshisida; 20 m — yonidagi katet', 'tan 35° = h / 20', 'h = 20 × tan 35° = 20 × 0.700', 'h = 14 m (koʻzingiz balandligi qoʻshiladi)'] },
  obj: ['Toʻgʻri burchakli uchburchak tomonini topish uchun Pifagor teoremasidan foydalanish', 'Tomonlarni topish uchun sin, cos va tan dan, burchaklarni topish uchun ularning teskarilaridan foydalanish', 'Vektorni F cos θ va F sin θ bilan gorizontal va vertikal tashkil etuvchilarga ajratish'],
  rw: 'Sunʼiy yoʻldosh navigatsiyasi, geodeziya, tom loyihalash va personajni diagonal harakatlantiradigan har bir kompyuter oʻyini aynan shu uchta nisbatdan foydalanadi.',
  r: ['Pifagor: c² = a² + b², bunda c — gipotenuza.', 'sin = qarshisidagi/gipotenuza, cos = yonidagi/gipotenuza, tan = qarshisidagi/yonidagi; sin va cos hech qachon 1 dan katta emas.', 'Teskari funksiyalar burchaklarni beradi — kalkulyator gradusda.', 'Tashkil etuvchilar: F cos θ burchak yonida, F sin θ uning qarshisida.'],
  hk: 'Geodezistlar togʻlarga hech kim chiqa olmasidan ancha oldin ularning balandligini oʻlchagan — faqat burchak va masofa bilan. Qanday qilib?',
  tz: 'Keyingi safar: tezlik qanday oʻzgarishini topish uchun vektorlarni ayirish.',
  q: trigQs.uz,
};

/** Batch 3 of new Foundations lessons, in path order, with the unit each joins. */
export const NEW_FOUNDATIONS_3 = [
  { unitId: 'foundations-u3', lesson: fEstimation, uz: fEstimationUz, title: 'Baholash va kattalik tartiblari', tagline: 'Raqamlardan oldin kattalikni toʻgʻri toping', prediction: { en: 'Without measuring, roughly how many sheets of paper do you think make a stack 5 cm thick — 50, 500 or 5000?', uz: 'Oʻlchamasdan, sizningcha, qalinligi 5 cm boʻlgan pachkada taxminan nechta qogʻoz varagʻi bor — 50, 500 yoki 5000?' } },
  { unitId: 'foundations-u3', lesson: fPercent, uz: fPercentUz, title: 'Foizlar va foiz farqi', tagline: 'Oʻzgarish boshlangan joyiga nisbatan qanchalik katta?', prediction: { en: 'Your experiment gives g = 9.6 m/s² instead of 9.81 m/s². Is that a good result or a bad one — and how could you decide?', uz: 'Tajribangiz 9.81 m/s² oʻrniga g = 9.6 m/s² beradi. Bu yaxshi natijami yoki yomon — va buni qanday hal qilish mumkin?' } },
  { unitId: 'foundations-u4', lesson: fTrig, uz: fTrigUz, title: 'Fizika uchun trigonometriya', tagline: 'Toʻgʻri burchakli uchburchaklarning tomonlari va burchaklari', prediction: { en: 'A ball is launched at 8 m/s at an angle. Do you think its horizontal speed is more than, less than or equal to 8 m/s?', uz: 'Shar burchak ostida 8 m/s tezlikda otiladi. Sizningcha, uning gorizontal tezligi 8 m/s dan katta, kichik yoki unga tengmi?' } },
];
