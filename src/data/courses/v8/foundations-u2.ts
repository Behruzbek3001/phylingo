import { bank } from './bank';

/** v8 batch 2 — Foundations unit 2 (Measuring the World): 20 more questions per lesson. */

export const fSi = bank('f-si', [
  {
    t: 'num', a: 25, u: 'm/s', d: 1,
    en: { p: 'A car travels at 90 km/h. What is its speed in m/s?', s: ['v (m/s) = v (km/h) ÷ 3.6', 'v = 90 ÷ 3.6', 'v = 25 m/s'], e: '1 km/h = 1000 m / 3600 s = 1/3.6 m/s, so 90 km/h = 25 m/s.', h: 'Divide by 3.6.' },
    uz: { p: 'Mashina 90 km/h tezlikda harakatlanmoqda. Uning tezligi necha m/s?', s: ['v (m/s) = v (km/h) ÷ 3.6', 'v = 90 ÷ 3.6', 'v = 25 m/s'], e: '1 km/h = 1000 m / 3600 s = 1/3.6 m/s, demak 90 km/h = 25 m/s.', h: '3.6 ga boʻling.' },
  },
  {
    t: 'num', a: 108, u: 'km/h', d: 2,
    en: { p: 'A cheetah runs at 30 m/s. What is that in km/h?', s: ['v (km/h) = v (m/s) × 3.6', 'v = 30 × 3.6', 'v = 108 km/h'], e: 'Going from m/s to km/h, multiply by 3.6: 30 × 3.6 = 108 km/h.', h: 'The km/h number is always the bigger one.', m: 'Dividing by 3.6 gives 8.3 — check: a speed in km/h is always a larger number than the same speed in m/s.' },
    uz: { p: 'Gepard 30 m/s tezlikda yuguradi. Bu necha km/h?', s: ['v (km/h) = v (m/s) × 3.6', 'v = 30 × 3.6', 'v = 108 km/h'], e: 'm/s dan km/h ga oʻtishda 3.6 ga koʻpaytiring: 30 × 3.6 = 108 km/h.', h: 'km/h dagi son har doim kattaroq.', m: '3.6 ga boʻlish 8.3 beradi — tekshiring: km/h dagi tezlik bir xil tezlikning m/s dagi qiymatidan doim katta son.' },
  },
  {
    t: 'mcq', a: 2, d: 1,
    en: { p: 'Which prefix means one thousandth (10⁻³)?', o: ['kilo (k)', 'micro (μ)', 'milli (m)', 'centi (c)'], e: 'milli = 10⁻³, so 1 mm = 0.001 m. kilo = 10³, centi = 10⁻², micro = 10⁻⁶.', h: 'There are 1000 millimetres in a metre.' },
    uz: { p: 'Qaysi qoʻshimcha mingdan bir (10⁻³) degani?', o: ['kilo (k)', 'mikro (μ)', 'milli (m)', 'santi (c)'], e: 'milli = 10⁻³, demak 1 mm = 0.001 m. kilo = 10³, santi = 10⁻², mikro = 10⁻⁶.', h: 'Bir metrda 1000 millimetr bor.' },
  },
  {
    t: 'num', a: 0.045, u: 'm', d: 2,
    en: { p: 'Convert 4.5 cm to metres.', s: ['1 cm = 0.01 m', '4.5 × 0.01', '0.045 m'], e: 'centi means 10⁻², so 4.5 cm = 4.5 × 0.01 m = 0.045 m.', h: 'There are 100 cm in 1 m.' },
    uz: { p: '4.5 cm ni metrga oʻtkazing.', s: ['1 cm = 0.01 m', '4.5 × 0.01', '0.045 m'], e: 'santi 10⁻² degani, demak 4.5 cm = 4.5 × 0.01 m = 0.045 m.', h: '1 m da 100 cm bor.' },
  },
  {
    t: 'num', a: 2.5, u: 'kg', d: 1,
    en: { p: 'Convert 2500 g to kilograms.', s: ['1 kg = 1000 g', '2500 ÷ 1000', '2.5 kg'], e: 'kilo means 1000, so divide grams by 1000: 2.5 kg.', h: 'How many grams in a kilogram?' },
    uz: { p: '2500 g ni kilogrammga oʻtkazing.', s: ['1 kg = 1000 g', '2500 ÷ 1000', '2.5 kg'], e: 'kilo 1000 degani, demak grammni 1000 ga boʻling: 2.5 kg.', h: 'Bir kilogrammda necha gramm bor?' },
  },
  {
    t: 'num', a: 5400, u: 's', d: 2,
    en: { p: 'A football match lasts 1.5 hours. How many seconds is that?', s: ['1 h = 60 min = 3600 s', '1.5 × 3600', '5400 s'], e: 'The second is the SI unit of time: 1.5 h × 3600 s/h = 5400 s.', h: 'Seconds in one hour: 60 × 60.' },
    uz: { p: 'Futbol oʻyini 1.5 soat davom etadi. Bu necha soniya?', s: ['1 h = 60 daq = 3600 s', '1.5 × 3600', '5400 s'], e: 'Soniya — vaqtning SI birligi: 1.5 h × 3600 s/h = 5400 s.', h: 'Bir soatdagi soniyalar: 60 × 60.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why did scientists agree on one international system of units (SI)?', o: ['So that measurements made anywhere can be compared and combined without confusion', 'Because metres are more accurate than feet', 'Because old units were illegal', 'So that equations need no units'], e: 'A shared system means a value measured in Tashkent and one measured in Tokyo mean the same thing. Mixing systems has caused real failures, including a lost Mars probe in 1999.', h: 'Think about scientists in different countries sharing results.' },
    uz: { p: 'Nima uchun olimlar yagona xalqaro birliklar tizimi (SI) ustida kelishib oldi?', o: ['Istalgan joyda qilingan oʻlchashlarni chalkashliksiz solishtirish va birlashtirish uchun', 'Chunki metr futdan aniqroq', 'Chunki eski birliklar taqiqlangan edi', 'Tenglamalarga birlik kerak boʻlmasligi uchun'], e: 'Umumiy tizim Toshkentda va Tokioda oʻlchangan qiymat bir xil maʼnoni bildirishini taʼminlaydi. Tizimlarni aralashtirish haqiqiy muvaffaqiyatsizliklarga, jumladan 1999-yilda Mars zondining yoʻqolishiga olib kelgan.', h: 'Turli mamlakatlardagi olimlar natijalarni almashishini oʻylang.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each prefix with its power of ten.', pairs: [['mega (M)', '10⁶'], ['kilo (k)', '10³'], ['micro (μ)', '10⁻⁶'], ['nano (n)', '10⁻⁹']], e: 'Each prefix multiplies the unit by its power of ten: 1 MW = 10⁶ W, 1 nm = 10⁻⁹ m.', h: 'Mega is a million; nano is a billionth.' },
    uz: { p: 'Har bir qoʻshimchani oʻnning darajasi bilan moslang.', pairs: [['mega (M)', '10⁶'], ['kilo (k)', '10³'], ['mikro (μ)', '10⁻⁶'], ['nano (n)', '10⁻⁹']], e: 'Har bir qoʻshimcha birlikni oʻnning oʻz darajasiga koʻpaytiradi: 1 MW = 10⁶ W, 1 nm = 10⁻⁹ m.', h: 'Mega — million; nano — milliarddan bir.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The gram is the SI base unit of mass.', e: 'The base unit of mass is the kilogram (kg), the only base unit with a prefix in its name.', h: 'Which mass unit appears in 1 N = 1 kg·m/s²?' },
    uz: { p: 'Gramm — massaning SI asosiy birligi.', e: 'Massaning asosiy birligi — kilogramm (kg), nomida qoʻshimchasi bor yagona asosiy birlik.', h: '1 N = 1 kg·m/s² da qaysi massa birligi bor?' },
  },
  {
    t: 'num', a: 0.00035, u: 'm', d: 3, tol: 0.01,
    en: { p: 'A human hair is 350 μm thick. Write this in metres.', s: ['1 μm = 10⁻⁶ m', '350 × 10⁻⁶ m', '= 3.5 × 10⁻⁴ m = 0.00035 m'], e: 'micro means 10⁻⁶: 350 μm = 350 × 10⁻⁶ m = 0.00035 m.', h: 'Multiply by 10⁻⁶.', m: 'Using milli (10⁻³) instead gives 0.35 m — a hair a third of a metre thick.' },
    uz: { p: 'Inson sochining qalinligi 350 μm. Buni metrda yozing.', s: ['1 μm = 10⁻⁶ m', '350 × 10⁻⁶ m', '= 3.5 × 10⁻⁴ m = 0.00035 m'], e: 'mikro 10⁻⁶ degani: 350 μm = 350 × 10⁻⁶ m = 0.00035 m.', h: '10⁻⁶ ga koʻpaytiring.', m: 'Oʻrniga milli (10⁻³) ishlatilsa 0.35 m chiqadi — qalinligi metrning uchdan biricha soch.' },
  },
  {
    t: 'num', a: 0.0025, u: 'm³', d: 3, tol: 0.01,
    en: { p: 'A bottle holds 2.5 litres. What is its volume in m³? (1 L = 1000 cm³.)', s: ['2.5 L = 2500 cm³', '1 m³ = 100 × 100 × 100 cm³ = 1 000 000 cm³', '2500 / 1 000 000 = 0.0025 m³'], e: 'A cubic metre holds a million cubic centimetres (a thousand litres), so 2.5 L = 0.0025 m³.', h: 'How many cm³ are in 1 m³?', m: 'Dividing by 100 converts a length, not a volume: volumes convert by 100³.' },
    uz: { p: 'Shishaga 2.5 litr sigʻadi. Uning hajmi necha m³? (1 L = 1000 cm³.)', s: ['2.5 L = 2500 cm³', '1 m³ = 100 × 100 × 100 cm³ = 1 000 000 cm³', '2500 / 1 000 000 = 0.0025 m³'], e: 'Bir kub metrda million kub santimetr (ming litr) bor, demak 2.5 L = 0.0025 m³.', h: '1 m³ da necha cm³ bor?', m: '100 ga boʻlish hajmni emas, uzunlikni oʻtkazadi: hajmlar 100³ bilan oʻtkaziladi.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'Which is the largest length?', o: ['3500 mm', '0.0030 km', '320 cm', '3.6 m'], e: 'In metres: 3.5 m, 3.0 m, 3.2 m, 3.6 m. The largest is 3.6 m.', h: 'Convert all of them to metres first.' },
    uz: { p: 'Qaysi uzunlik eng katta?', o: ['3500 mm', '0.0030 km', '320 cm', '3.6 m'], e: 'Metrda: 3.5 m, 3.0 m, 3.2 m, 3.6 m. Eng kattasi 3.6 m.', h: 'Avval hammasini metrga oʻtkazing.' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student converts 54 km/h into m/s. Which line is wrong?', lines: ['54 km = 54 000 m', '1 h = 60 s', 'v = 54 000 m / 60 s = 900 m/s', 'That is faster than sound, so something is wrong'], e: 'One hour is 3600 s, not 60 s. With 3600 s: 54 000 / 3600 = 15 m/s, the same as 54 ÷ 3.6.', h: 'How many seconds are in an hour?' },
    uz: { p: 'Oʻquvchi 54 km/h ni m/s ga oʻtkazadi. Qaysi qator notoʻgʻri?', lines: ['54 km = 54 000 m', '1 h = 60 s', 'v = 54 000 m / 60 s = 900 m/s', 'Bu tovushdan tez, demak nimadir notoʻgʻri'], e: 'Bir soat 60 s emas, 3600 s. 3600 s bilan: 54 000 / 3600 = 15 m/s, xuddi 54 ÷ 3.6 kabi.', h: 'Bir soatda necha soniya bor?' },
  },
  {
    t: 'fill', a: 1000, d: 1,
    en: { p: 'Complete the sentence.', sen: 'One kilowatt is ___ watts.', e: 'kilo = 10³ = 1000, so 1 kW = 1000 W.', h: 'kilo means a thousand.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir kilovatt ___ vatt.', e: 'kilo = 10³ = 1000, demak 1 kW = 1000 W.', h: 'kilo — ming degani.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which is the newton written in SI base units?', o: ['kg·m/s', 'kg·m/s²', 'kg/m·s²', 'm/s²'], e: 'F = m a gives kg × m/s² = kg·m/s².', h: 'Use F = m a.' },
    uz: { p: 'Nyutonning SI asosiy birliklaridagi ifodasi qaysi?', o: ['kg·m/s', 'kg·m/s²', 'kg/m·s²', 'm/s²'], e: 'F = m a dan kg × m/s² = kg·m/s².', h: 'F = m a dan foydalaning.' },
  },
  {
    t: 'num', a: 4, u: 'cm²', d: 3, tol: 0.01,
    en: { p: 'A sticker has an area of 0.0004 m². What is its area in cm²?', s: ['1 m² = 100 cm × 100 cm = 10 000 cm²', '0.0004 × 10 000', '= 4 cm²'], e: 'Areas convert by the square of the length factor: 100² = 10 000. So 0.0004 m² = 4 cm².', h: 'How many cm² fit in 1 m²?', m: 'Multiplying by 100 gives 0.04 — that converts a length, not an area.' },
    uz: { p: 'Stikerning yuzasi 0.0004 m². Uning yuzasi necha cm²?', s: ['1 m² = 100 cm × 100 cm = 10 000 cm²', '0.0004 × 10 000', '= 4 cm²'], e: 'Yuzalar uzunlik koʻpaytuvchisining kvadrati bilan oʻtkaziladi: 100² = 10 000. Demak 0.0004 m² = 4 cm².', h: '1 m² ga necha cm² sigʻadi?', m: '100 ga koʻpaytirish 0.04 beradi — bu yuzani emas, uzunlikni oʻtkazadi.' },
  },
  {
    t: 'num', a: 1.2, u: 'm/s', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: you walk the length of a 60 m corridor and a phone stopwatch shows 0 min 50 s. What is your average walking speed in SI units (m/s)?', s: ['t = 50 s, d = 60 m', 'v = d / t = 60 / 50', 'v = 1.2 m/s'], e: 'Using SI units throughout — metres and seconds — gives the speed in m/s directly: 1.2 m/s (about 4.3 km/h).', h: 'Keep the distance in metres and the time in seconds.' },
    uz: { p: 'Amaliy: 60 m lik yoʻlak boʻylab yurasiz va telefon sekundomeri 0 daq 50 s koʻrsatadi. SI birliklarida (m/s) oʻrtacha yurish tezligingiz qancha?', s: ['t = 50 s, d = 60 m', 'v = d / t = 60 / 50', 'v = 1.2 m/s'], e: 'Butun hisobda SI birliklari — metr va soniyadan foydalanish tezlikni toʻgʻridan-toʻgʻri m/s da beradi: 1.2 m/s (taxminan 4.3 km/h).', h: 'Masofani metrda, vaqtni soniyada qoldiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Converting units never changes the physical quantity, only the number and the unit used to describe it.', e: 'Yes: 1.5 m and 150 cm are the same length. The number changes because the unit changes.', h: 'Is a table longer when measured in cm?' },
    uz: { p: 'Birliklarni oʻtkazish fizik kattalikni hech qachon oʻzgartirmaydi, faqat uni tasvirlovchi son va birlikni oʻzgartiradi.', e: 'Ha: 1.5 m va 150 cm — bir xil uzunlik. Birlik oʻzgargani uchun son oʻzgaradi.', h: 'Stol santimetrda oʻlchansa uzunroq boʻladimi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order these masses from smallest to largest.', items: ['450 mg', '0.5 g', '0.05 kg', '600 g', '2 kg'], e: 'In grams: 0.45 g, 0.5 g, 50 g, 600 g, 2000 g.', h: 'Convert them all to grams.' },
    uz: { p: 'Bu massalarni eng kichigidan eng kattasigacha tartiblang.', items: ['450 mg', '0.5 g', '0.05 kg', '600 g', '2 kg'], e: 'Grammda: 0.45 g, 0.5 g, 50 g, 600 g, 2000 g.', h: 'Hammasini grammga oʻtkazing.' },
  },
  {
    t: 'num', a: 3, u: 'mA', d: 2, tol: 0.01,
    en: { p: 'A current of 0.003 A flows through an LED. What is that in milliamperes?', s: ['1 A = 1000 mA', '0.003 × 1000', '3 mA'], e: 'milli = 10⁻³, so 1 mA = 0.001 A and 0.003 A = 3 mA.', h: 'Multiply by 1000 to go from A to mA.' },
    uz: { p: 'Svetodioddan 0.003 A tok oqadi. Bu necha milliamper?', s: ['1 A = 1000 mA', '0.003 × 1000', '3 mA'], e: 'milli = 10⁻³, demak 1 mA = 0.001 A va 0.003 A = 3 mA.', h: 'A dan mA ga oʻtish uchun 1000 ga koʻpaytiring.' },
  },
]);

export const fDerived = bank('f-derived', [
  {
    t: 'num', a: 24, u: 'N', d: 1,
    en: { p: 'A 6.0 kg box accelerates at 4.0 m/s². What resultant force acts on it?', s: ['F = m a', 'F = 6.0 × 4.0', 'F = 24 N'], e: '1 N = 1 kg·m/s², so 6.0 kg × 4.0 m/s² = 24 N.', h: 'Multiply mass by acceleration.' },
    uz: { p: '6.0 kg lik quti 4.0 m/s² tezlanish bilan harakatlanadi. Unga qanday natijaviy kuch taʼsir qiladi?', s: ['F = m a', 'F = 6.0 × 4.0', 'F = 24 N'], e: '1 N = 1 kg·m/s², demak 6.0 kg × 4.0 m/s² = 24 N.', h: 'Massani tezlanishga koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 2, d: 1,
    en: { p: 'What is the SI unit of acceleration?', o: ['m/s', 'm·s', 'm/s²', 'kg·m/s'], e: 'Acceleration is change of velocity (m/s) per second, so m/s ÷ s = m/s².', h: 'Velocity per unit time.' },
    uz: { p: 'Tezlanishning SI birligi qaysi?', o: ['m/s', 'm·s', 'm/s²', 'kg·m/s'], e: 'Tezlanish — soniyasiga tezlik (m/s) oʻzgarishi, demak m/s ÷ s = m/s².', h: 'Vaqt birligiga toʻgʻri keladigan tezlik.' },
  },
  {
    t: 'num', a: 500, u: 'Pa', d: 2,
    en: { p: 'A 200 N box rests on a base of area 0.40 m². What pressure does it exert?', s: ['p = F / A', 'p = 200 / 0.40', 'p = 500 Pa'], e: 'Pressure is force per unit area: 200 N ÷ 0.40 m² = 500 N/m² = 500 Pa.', h: 'Divide force by area.' },
    uz: { p: '200 N lik quti yuzasi 0.40 m² boʻlgan asosda turibdi. U qanday bosim beradi?', s: ['p = F / A', 'p = 200 / 0.40', 'p = 500 Pa'], e: 'Bosim — yuza birligiga toʻgʻri keladigan kuch: 200 N ÷ 0.40 m² = 500 N/m² = 500 Pa.', h: 'Kuchni yuzaga boʻling.' },
  },
  {
    t: 'num', a: 150, u: 'J', d: 2,
    en: { p: 'A force of 30 N pushes a crate 5.0 m in the direction of the force. How much work is done?', s: ['W = F d', 'W = 30 × 5.0', 'W = 150 J'], e: '1 J = 1 N·m, so 30 N × 5.0 m = 150 J.', h: 'Work = force × distance.' },
    uz: { p: '30 N kuch yashikni kuch yoʻnalishida 5.0 m ga suradi. Qancha ish bajariladi?', s: ['W = F d', 'W = 30 × 5.0', 'W = 150 J'], e: '1 J = 1 N·m, demak 30 N × 5.0 m = 150 J.', h: 'Ish = kuch × masofa.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each named unit to its quantity.', pairs: [['newton (N)', 'Force'], ['joule (J)', 'Energy and work'], ['watt (W)', 'Power'], ['pascal (Pa)', 'Pressure']], e: 'These named units are shorthand for combinations of base units: N = kg·m/s², J = N·m, W = J/s, Pa = N/m².', h: 'A watt is a joule every second.' },
    uz: { p: 'Har bir nomlangan birlikni kattaligi bilan moslang.', pairs: [['nyuton (N)', 'Kuch'], ['joul (J)', 'Energiya va ish'], ['vatt (W)', 'Quvvat'], ['paskal (Pa)', 'Bosim']], e: 'Bu nomlangan birliklar asosiy birliklar birikmasining qisqa yozuvi: N = kg·m/s², J = N·m, W = J/s, Pa = N/m².', h: 'Vatt — har soniyada bir joul.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Power = energy ÷ time. Which is the watt in base units?', o: ['kg·m²/s³', 'kg·m²/s²', 'kg·m/s²', 'kg·m/s³'], e: '1 W = 1 J/s = (kg·m²/s²) ÷ s = kg·m²/s³.', h: 'Start from the joule, kg·m²/s², and divide by seconds.' },
    uz: { p: 'Quvvat = energiya ÷ vaqt. Vattning asosiy birliklardagi ifodasi qaysi?', o: ['kg·m²/s³', 'kg·m²/s²', 'kg·m/s²', 'kg·m/s³'], e: '1 W = 1 J/s = (kg·m²/s²) ÷ s = kg·m²/s³.', h: 'Joul, kg·m²/s², dan boshlab, soniyaga boʻling.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Momentum (mass × velocity) has the unit kg·m/s, which has no special name.', e: 'Yes: kg × m/s = kg·m/s. Not every derived unit gets its own name; this one is usually written as it is (or as N·s).', h: 'Multiply the units of mass and velocity.' },
    uz: { p: 'Impuls (massa × tezlik) kg·m/s birligiga ega va uning maxsus nomi yoʻq.', e: 'Ha: kg × m/s = kg·m/s. Har bir hosilaviy birlik oʻz nomiga ega boʻlavermaydi; bu birlik odatda shundayligicha (yoki N·s) yoziladi.', h: 'Massa va tezlik birliklarini koʻpaytiring.' },
  },
  {
    t: 'num', a: 2.5, u: 'm/s²', d: 2,
    en: { p: 'A cyclist speeds up from 2.0 m/s to 12 m/s in 4.0 s. What is the acceleration?', s: ['a = Δv / t', 'a = (12 − 2.0) / 4.0', 'a = 2.5 m/s²'], e: 'The velocity changes by 10 m/s in 4.0 s: 10 ÷ 4.0 = 2.5 m/s², a change of 2.5 m/s every second.', h: 'Change in velocity divided by time.', m: '12 ÷ 4.0 = 3.0 forgets that the cyclist started at 2.0 m/s.' },
    uz: { p: 'Velosipedchi 4.0 s da 2.0 m/s dan 12 m/s gacha tezlashadi. Tezlanish qancha?', s: ['a = Δv / t', 'a = (12 − 2.0) / 4.0', 'a = 2.5 m/s²'], e: 'Tezlik 4.0 s da 10 m/s ga oʻzgaradi: 10 ÷ 4.0 = 2.5 m/s², ya’ni har soniyada 2.5 m/s ga oʻzgarish.', h: 'Tezlik oʻzgarishini vaqtga boʻling.', m: '12 ÷ 4.0 = 3.0 velosipedchi 2.0 m/s dan boshlaganini unutadi.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student works out the unit of pressure. Which line is wrong?', lines: ['Pressure = force ÷ area', 'Force: N = kg·m/s²; area: m²', '(kg·m/s²) ÷ m² = kg·m³/s²', 'So 1 Pa = 1 N/m²'], e: 'Dividing by m² removes two metres: (kg·m/s²) ÷ m² = kg/(m·s²). The student multiplied instead of dividing.', h: 'Check the powers of m in line 3.' },
    uz: { p: 'Oʻquvchi bosim birligini topadi. Qaysi qator notoʻgʻri?', lines: ['Bosim = kuch ÷ yuza', 'Kuch: N = kg·m/s²; yuza: m²', '(kg·m/s²) ÷ m² = kg·m³/s²', 'Demak 1 Pa = 1 N/m²'], e: 'm² ga boʻlish ikkita metrni olib tashlaydi: (kg·m/s²) ÷ m² = kg/(m·s²). Oʻquvchi boʻlish oʻrniga koʻpaytirgan.', h: '3-qatordagi m darajalarini tekshiring.' },
  },
  {
    t: 'num', a: 75, u: 'W', d: 2,
    en: { p: 'A motor lifts a load, doing 4500 J of work in 1 minute. What is its average power?', s: ['t = 1 min = 60 s', 'P = W / t = 4500 / 60', 'P = 75 W'], e: 'Convert the time to seconds first: 4500 J ÷ 60 s = 75 J/s = 75 W.', h: 'A watt is a joule per SECOND.', m: 'Dividing by 1 (minute) gives 4500 — but that is joules per minute, not watts.' },
    uz: { p: 'Dvigatel yukni koʻtarib, 1 daqiqada 4500 J ish bajaradi. Uning oʻrtacha quvvati qancha?', s: ['t = 1 daq = 60 s', 'P = W / t = 4500 / 60', 'P = 75 W'], e: 'Avval vaqtni soniyaga oʻtkazing: 4500 J ÷ 60 s = 75 J/s = 75 W.', h: 'Vatt — SONIYASIGA joul.', m: '1 ga (daqiqa) boʻlish 4500 beradi — lekin bu vatt emas, daqiqasiga joul.' },
  },
  {
    t: 'mcq', a: 3, d: 3,
    en: { p: 'Kinetic energy is ½ m v². Which shows that its unit is the joule?', o: ['kg × m/s = kg·m/s = J', 'kg × m/s² = N = J', 'kg × m² = J', 'kg × (m/s)² = kg·m²/s² = N·m = J'], e: 'Squaring the velocity unit gives m²/s²; times kg gives kg·m²/s², which is (kg·m/s²) × m = N·m = J. The ½ has no unit.', h: 'Square the unit of v before multiplying by kg.' },
    uz: { p: 'Kinetik energiya ½ m v². Qaysi biri uning birligi joul ekanini koʻrsatadi?', o: ['kg × m/s = kg·m/s = J', 'kg × m/s² = N = J', 'kg × m² = J', 'kg × (m/s)² = kg·m²/s² = N·m = J'], e: 'Tezlik birligini kvadratga oshirish m²/s² beradi; kg ga koʻpaytirsak kg·m²/s², bu (kg·m/s²) × m = N·m = J. ½ ning birligi yoʻq.', h: 'kg ga koʻpaytirishdan oldin v birligini kvadratga oshiring.' },
  },
  {
    t: 'fill', a: 1000, d: 2,
    en: { p: 'Complete the sentence.', sen: 'Water has a density of 1 g/cm³, which is ___ kg/m³.', e: '1 g/cm³ = 0.001 kg / 0.000001 m³ = 1000 kg/m³.', h: 'Convert the grams and the cubic centimetres separately.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Suvning zichligi 1 g/cm³, bu ___ kg/m³ ga teng.', e: '1 g/cm³ = 0.001 kg / 0.000001 m³ = 1000 kg/m³.', h: 'Gramm va kub santimetrni alohida oʻtkazing.' },
  },
  {
    t: 'num', a: 3600000, u: 'J', d: 3, tol: 0.01,
    en: { p: 'Electricity bills use the kilowatt-hour (kWh): 1 kW of power for 1 hour. How many joules is 1 kWh?', s: ['E = P t', 'P = 1000 W, t = 3600 s', 'E = 1000 × 3600 = 3 600 000 J'], e: 'A kilowatt-hour is a unit of energy: 1000 J/s for 3600 s = 3.6 × 10⁶ J.', h: 'Energy = power × time, in watts and seconds.' },
    uz: { p: 'Elektr hisoblarida kilovatt-soat (kWh) ishlatiladi: 1 soat davomida 1 kW quvvat. 1 kWh necha joul?', s: ['E = P t', 'P = 1000 W, t = 3600 s', 'E = 1000 × 3600 = 3 600 000 J'], e: 'Kilovatt-soat — energiya birligi: 3600 s davomida 1000 J/s = 3.6 × 10⁶ J.', h: 'Energiya = quvvat × vaqt, vatt va soniyalarda.' },
  },
  {
    t: 'mcq', a: 1, d: 2,
    en: { p: 'Which quantity has the unit N/kg?', o: ['Density', 'Gravitational field strength', 'Pressure', 'Momentum'], e: 'Gravitational field strength g is the force per kilogram: 9.8 N/kg on Earth. (N/kg is the same as m/s².)', h: 'Weight per kilogram.' },
    uz: { p: 'Qaysi kattalikning birligi N/kg?', o: ['Zichlik', 'Gravitatsiya maydon kuchlanganligi', 'Bosim', 'Impuls'], e: 'Gravitatsiya maydon kuchlanganligi g — bir kilogrammga toʻgʻri keladigan kuch: Yerda 9.8 N/kg. (N/kg m/s² bilan bir xil.)', h: 'Bir kilogrammga toʻgʻri keladigan ogʻirlik.' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'N/kg and m/s² are the same unit.', e: 'N/kg = (kg·m/s²) ÷ kg = m/s². That is why g can be read as a field strength (9.8 N/kg) or as the free-fall acceleration (9.8 m/s²).', h: 'Write the newton in base units and divide by kg.' },
    uz: { p: 'N/kg va m/s² — bir xil birlik.', e: 'N/kg = (kg·m/s²) ÷ kg = m/s². Shuning uchun g ni maydon kuchlanganligi (9.8 N/kg) yoki erkin tushish tezlanishi (9.8 m/s²) deb oʻqish mumkin.', h: 'Nyutonni asosiy birliklarda yozib, kg ga boʻling.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order the steps to find the unit of power in base units.', items: ['Write the formula: P = W / t', 'Write the work as force × distance: N·m', 'Replace N by kg·m/s² to get kg·m²/s²', 'Divide by seconds: kg·m²/s³'], e: 'Follow the defining formulas back to base units, one substitution at a time.', h: 'Start from the definition of power.' },
    uz: { p: 'Quvvat birligini asosiy birliklarda topish bosqichlarini tartiblang.', items: ['Formulani yozish: P = W / t', 'Ishni kuch × masofa sifatida yozish: N·m', 'N ni kg·m/s² bilan almashtirib, kg·m²/s² olish', 'Soniyaga boʻlish: kg·m²/s³'], e: 'Taʼrif formulalari boʻylab asosiy birliklargacha birma-bir almashtirib boring.', h: 'Quvvat taʼrifidan boshlang.' },
  },
  {
    t: 'num', a: 20000, u: 'Pa', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: you stand on graph paper and count the squares under one shoe: about 150 cm². Your weight is 600 N, shared equally between two shoes. What pressure do you exert on the floor?', s: ['Total area: 2 × 150 cm² = 300 cm² = 0.030 m²', 'p = F / A = 600 / 0.030', 'p = 20 000 Pa'], e: 'Convert the area to m² before dividing (1 cm² = 0.0001 m²): 600 N ÷ 0.030 m² = 20 000 Pa.', h: 'Add both shoes, and convert cm² to m².' },
    uz: { p: 'Amaliy: millimetrli qogʻozga turib, bir oyoq kiyim ostidagi kataklarni sanaysiz: taxminan 150 cm². Ogʻirligingiz 600 N, ikki oyoq kiyimga teng taqsimlangan. Polga qanday bosim berasiz?', s: ['Umumiy yuza: 2 × 150 cm² = 300 cm² = 0.030 m²', 'p = F / A = 600 / 0.030', 'p = 20 000 Pa'], e: 'Boʻlishdan oldin yuzani m² ga oʻtkazing (1 cm² = 0.0001 m²): 600 N ÷ 0.030 m² = 20 000 Pa.', h: 'Ikkala oyoq kiyimni qoʻshing va cm² ni m² ga oʻtkazing.' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'A quantity is calculated as (mass × distance) ÷ time. What is its unit?', o: ['kg·m·s', 'kg/(m·s)', 'kg·m/s', 'kg·m/s²'], e: 'kg × m ÷ s = kg·m/s — the unit of momentum.', h: 'Multiply kg by m, then divide by s.' },
    uz: { p: 'Kattalik (massa × masofa) ÷ vaqt sifatida hisoblanadi. Uning birligi qaysi?', o: ['kg·m·s', 'kg/(m·s)', 'kg·m/s', 'kg·m/s²'], e: 'kg × m ÷ s = kg·m/s — impuls birligi.', h: 'kg ni m ga koʻpaytirib, s ga boʻling.' },
  },
  {
    t: 'num', a: 0.5, u: 'm/s²', d: 3,
    en: { p: 'A force of 1500 N acts on a 3000 kg truck. Using N = kg·m/s², what acceleration does it produce?', s: ['a = F / m', 'a = 1500 N / 3000 kg', 'N/kg = m/s², so a = 0.5 m/s²'], e: 'Dividing newtons by kilograms leaves m/s²: 1500 / 3000 = 0.5 m/s².', h: 'Rearrange F = m a.' },
    uz: { p: '3000 kg lik yuk mashinasiga 1500 N kuch taʼsir qiladi. N = kg·m/s² dan foydalanib, u qanday tezlanish beradi?', s: ['a = F / m', 'a = 1500 N / 3000 kg', 'N/kg = m/s², demak a = 0.5 m/s²'], e: 'Nyutonni kilogrammga boʻlish m/s² qoldiradi: 1500 / 3000 = 0.5 m/s².', h: 'F = m a ni almashtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A student claims energy = mass × velocity. How do the units show this is wrong?', o: ['kg·m/s is the unit of momentum, not the joule (kg·m²/s²)', 'The units cannot show anything', 'kg·m/s is the joule, so it is right', 'Energy has no unit'], e: 'The joule is kg·m²/s². Mass × velocity gives kg·m/s, which is momentum. Units can rule out an equation instantly.', h: 'Compare kg·m/s with the joule in base units.' },
    uz: { p: 'Oʻquvchi energiya = massa × tezlik deb daʼvo qiladi. Birliklar buning notoʻgʻriligini qanday koʻrsatadi?', o: ['kg·m/s — joulning (kg·m²/s²) emas, impulsning birligi', 'Birliklar hech narsani koʻrsata olmaydi', 'kg·m/s — joul, demak toʻgʻri', 'Energiyaning birligi yoʻq'], e: 'Joul — kg·m²/s². Massa × tezlik kg·m/s beradi, bu impuls. Birliklar tenglamani darhol rad eta oladi.', h: 'kg·m/s ni asosiy birliklardagi joul bilan solishtiring.' },
  },
]);

export const fMeasuring = bank('f-measuring', [
  {
    t: 'mcq', a: 1, d: 1,
    en: { p: 'Which instrument would you use to measure the length of a classroom (about 8 m)?', o: ['Micrometer', 'Tape measure', 'Vernier calipers', 'Balance'], e: 'A tape measure covers several metres and reads to the nearest millimetre or centimetre, which is plenty for a room.', h: 'Which instrument is long enough?' },
    uz: { p: 'Sinf xonasining uzunligini (taxminan 8 m) oʻlchash uchun qaysi asbobdan foydalanasiz?', o: ['Mikrometr', 'Ruletka', 'Shtangensirkul', 'Tarozi'], e: 'Ruletka bir necha metrni qamraydi va millimetr yoki santimetr aniqligida oʻlchaydi, bu xona uchun yetarli.', h: 'Qaysi asbob yetarlicha uzun?' },
  },
  {
    t: 'num', a: 0.8, u: 's', d: 2,
    en: { p: 'A student times 25 oscillations of a spring as 20.0 s. What is the period of one oscillation?', s: ['Period: T = t_total / N', 'T = 20.0 / 25', 'T = 0.8 s'], e: 'Dividing the total time by the number of oscillations gives one period: 0.80 s.', h: 'Divide by the number of oscillations.' },
    uz: { p: 'Oʻquvchi prujinaning 25 ta tebranishini 20.0 s deb oʻlchadi. Bitta tebranish davri qancha?', s: ['Davr: T = t_total / N', 'T = 20.0 / 25', 'T = 0.8 s'], e: 'Umumiy vaqtni tebranishlar soniga boʻlish bitta davrni beradi: 0.80 s.', h: 'Tebranishlar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'Why should you time many swings rather than one when finding a pendulum’s period?', o: ['The pendulum swings faster later', 'Stopwatches cannot show times below 1 s', 'It makes the pendulum more accurate', 'Your reaction-time error (about 0.2 s) is then shared over many swings'], e: 'Starting and stopping a stopwatch adds about 0.2 s of error whatever you time. Over 20 swings it adds only 0.01 s per swing.', h: 'Is the stopwatch or your hand the problem?' },
    uz: { p: 'Mayatnik davrini topishda nima uchun bitta emas, koʻp tebranishni oʻlchash kerak?', o: ['Mayatnik keyinroq tezroq tebranadi', 'Sekundomerlar 1 s dan kichik vaqtni koʻrsata olmaydi', 'Bu mayatnikni aniqroq qiladi', 'Reaksiya vaqti xatosi (taxminan 0.2 s) koʻp tebranishga taqsimlanadi'], e: 'Sekundomerni ishga tushirish va toʻxtatish nimani oʻlchasangiz ham taxminan 0.2 s xato qoʻshadi. 20 tebranishda bu har bir tebranishga atigi 0.01 s qoʻshadi.', h: 'Muammo sekundomerdami yoki qoʻlingizdami?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A balance measures weight in newtons.', e: 'A balance is calibrated to show mass, in grams or kilograms. Weight, the force of gravity, is measured in newtons with a newton meter.', h: 'Which unit does a kitchen balance show?' },
    uz: { p: 'Tarozi ogʻirlikni nyutonlarda oʻlchaydi.', e: 'Tarozi massani gramm yoki kilogrammda koʻrsatadigan qilib darajalangan. Ogʻirlik, ya’ni tortishish kuchi, dinamometr bilan nyutonlarda oʻlchanadi.', h: 'Oshxona tarozisi qaysi birlikni koʻrsatadi?' },
  },
  {
    t: 'num', a: 0.25, u: 'mm', d: 2,
    en: { p: 'A stack of 400 sheets of paper is 10 cm thick. How thick is one sheet, in millimetres?', s: ['10 cm = 100 mm', '100 mm / 400', '0.25 mm'], e: 'Measuring many sheets together and dividing makes a tiny thickness measurable with a ruler: 0.25 mm.', h: 'Convert to mm, then divide by the number of sheets.' },
    uz: { p: '400 varaq qogʻoz taxlamining qalinligi 10 cm. Bitta varaqning qalinligi necha millimetr?', s: ['10 cm = 100 mm', '100 mm / 400', '0.25 mm'], e: 'Koʻp varaqni birga oʻlchab, boʻlish juda kichik qalinlikni chizgʻich bilan oʻlchash imkonini beradi: 0.25 mm.', h: 'mm ga oʻtkazib, varaqlar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A balance reads −2 g with nothing on it. A stone then reads 48 g. What is the stone’s mass?', o: ['50 g', '48 g', '46 g', '2 g'], e: 'The balance reads 2 g too LOW (zero error of −2 g), so add 2 g: 48 − (−2) = 50 g. Better still: tare the balance first.', h: 'Corrected reading = reading − zero reading.', m: '46 g treats the zero error as +2 g; the sign matters.' },
    uz: { p: 'Tarozi boʻsh holatda −2 g koʻrsatadi. Soʻng tosh 48 g koʻrsatadi. Toshning massasi qancha?', o: ['50 g', '48 g', '46 g', '2 g'], e: 'Tarozi 2 g PAST koʻrsatadi (−2 g nol xatoligi), demak 2 g qoʻshing: 48 − (−2) = 50 g. Undan ham yaxshisi: avval tarozini nollang.', h: 'Tuzatilgan koʻrsatkich = koʻrsatkich − nol koʻrsatkichi.', m: '46 g nol xatoligini +2 g deb hisoblaydi; ishora muhim.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each instrument to the smallest reading it usually gives.', pairs: [['Metre rule', '1 mm'], ['Vernier calipers', '0.1 mm'], ['Micrometer', '0.01 mm'], ['Digital stopwatch', '0.01 s']], e: 'The resolution of an instrument is its smallest reading. (For a hand-started stopwatch your reaction time matters far more than 0.01 s.)', h: 'The micrometer is the finest.' },
    uz: { p: 'Har bir asbobni odatda beradigan eng kichik koʻrsatkichi bilan moslang.', pairs: [['Metrli chizgʻich', '1 mm'], ['Shtangensirkul', '0.1 mm'], ['Mikrometr', '0.01 mm'], ['Raqamli sekundomer', '0.01 s']], e: 'Asbobning ajrata olish qobiliyati — uning eng kichik koʻrsatkichi. (Qoʻlda ishga tushiriladigan sekundomer uchun reaksiya vaqtingiz 0.01 s dan ancha muhimroq.)', h: 'Mikrometr eng nozik.' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'What is parallax error?', o: ['An error from a scale that does not start at zero', 'An error from a reading that is always too large', 'An error from reading a scale with your eye not level with the mark', 'An error from using the wrong unit'], e: 'Looking at a pointer or liquid level from an angle makes it line up with the wrong mark. Read with your eye level and straight on.', h: 'Think about where your eye is.' },
    uz: { p: 'Parallaks xatoligi nima?', o: ['Noldan boshlanmaydigan shkala tufayli xato', 'Doim juda katta chiqadigan koʻrsatkich tufayli xato', 'Koʻz belgi bilan bir sathda boʻlmagan holda shkalani oʻqish tufayli xato', 'Notoʻgʻri birlikdan foydalanish tufayli xato'], e: 'Koʻrsatkich yoki suyuqlik sathiga qiya qarash uni notoʻgʻri belgi bilan moslashtiradi. Koʻzingizni bir sathda tutib, toʻgʻriga qarab oʻqing.', h: 'Koʻzingiz qayerdaligini oʻylang.' },
  },
  {
    t: 'num', a: 7.3, u: 'mm', d: 3, practical: true, tol: 0.01,
    en: { p: 'Practical: you measure a marble with vernier calipers. The main scale reads 7 mm just before the vernier zero, and the 3rd vernier line lines up best with a main-scale line. Each vernier division adds 0.1 mm. What is the diameter?', s: ['Main scale: 7 mm', 'Vernier: 3 × 0.1 mm = 0.3 mm', 'Diameter = 7 + 0.3 = 7.3 mm'], e: 'Calipers combine a main-scale reading with a vernier reading: 7 mm + 0.3 mm = 7.3 mm.', h: 'Add the vernier reading to the main-scale reading.' },
    uz: { p: 'Amaliy: sharchani shtangensirkul bilan oʻlchaysiz. Nonius nolidan oldin asosiy shkala 7 mm koʻrsatadi va noniusning 3-chizigʻi asosiy shkala chizigʻi bilan eng yaxshi mos keladi. Har bir nonius boʻlimi 0.1 mm qoʻshadi. Diametr qancha?', s: ['Asosiy shkala: 7 mm', 'Nonius: 3 × 0.1 mm = 0.3 mm', 'Diametr = 7 + 0.3 = 7.3 mm'], e: 'Shtangensirkul asosiy shkala koʻrsatkichini nonius koʻrsatkichi bilan birlashtiradi: 7 mm + 0.3 mm = 7.3 mm.', h: 'Nonius koʻrsatkichini asosiy shkala koʻrsatkichiga qoʻshing.' },
  },
  {
    t: 'num', a: 5.62, u: 'mm', d: 3, practical: true, tol: 0.005,
    en: { p: 'Practical: a micrometer’s sleeve shows 5.5 mm, and the thimble line that meets the datum line is 12. Each thimble division is 0.01 mm. What is the reading?', s: ['Sleeve: 5.5 mm', 'Thimble: 12 × 0.01 mm = 0.12 mm', 'Reading = 5.5 + 0.12 = 5.62 mm'], e: 'Add the thimble reading (in hundredths of a millimetre) to the sleeve reading: 5.62 mm.', h: 'The thimble adds hundredths of a millimetre.' },
    uz: { p: 'Amaliy: mikrometr gilzasi 5.5 mm koʻrsatadi va asosiy chiziqqa toʻgʻri kelgan baraban chizigʻi 12. Har bir baraban boʻlimi 0.01 mm. Koʻrsatkich qancha?', s: ['Gilza: 5.5 mm', 'Baraban: 12 × 0.01 mm = 0.12 mm', 'Koʻrsatkich = 5.5 + 0.12 = 5.62 mm'], e: 'Baraban koʻrsatkichini (millimetrning yuzdan birlarida) gilza koʻrsatkichiga qoʻshing: 5.62 mm.', h: 'Baraban millimetrning yuzdan birlarini qoʻshadi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A zero error shifts every reading by the same amount, so it can be corrected by subtracting it.', e: 'Yes. A zero error is systematic: it affects every reading equally, so subtracting the zero reading corrects them all.', h: 'Does a zero error change from reading to reading?' },
    uz: { p: 'Nol xatoligi har bir koʻrsatkichni bir xil miqdorga siljitadi, shuning uchun uni ayirib tuzatish mumkin.', e: 'Ha. Nol xatoligi tizimli: u har bir koʻrsatkichga teng taʼsir qiladi, shuning uchun nol koʻrsatkichini ayirish hammasini tuzatadi.', h: 'Nol xatoligi koʻrsatkichdan koʻrsatkichga oʻzgaradimi?' },
  },
  {
    t: 'mcq', a: 1, d: 3,
    en: { p: 'A stopwatch reads to 0.01 s. A student times one fall of a ball as 0.43 s. Why is "0.43 s" claiming too much precision?', o: ['Stopwatches are always wrong', 'Human reaction time (about 0.2 s) makes the second decimal place meaningless', 'The ball falls faster than light', 'It should be written in minutes'], e: 'The display resolution is 0.01 s, but the real uncertainty from starting and stopping by hand is about 0.2 s. Light gates or video give a trustworthy hundredth.', h: 'What limits the measurement: the display or the person?' },
    uz: { p: 'Sekundomer 0.01 s gacha koʻrsatadi. Oʻquvchi sharning bir marta tushishini 0.43 s deb oʻlchadi. Nima uchun "0.43 s" haddan tashqari aniqlikni daʼvo qiladi?', o: ['Sekundomerlar doim notoʻgʻri', 'Insonning reaksiya vaqti (taxminan 0.2 s) ikkinchi oʻnli xonani maʼnosiz qiladi', 'Shar yorugʻlikdan tez tushadi', 'Uni daqiqalarda yozish kerak'], e: 'Ekran 0.01 s ni ajratadi, lekin qoʻlda ishga tushirish va toʻxtatishdan kelib chiqadigan haqiqiy noaniqlik taxminan 0.2 s. Yorugʻlik darvozalari yoki video ishonchli yuzdan birni beradi.', h: 'Oʻlchashni nima cheklaydi: ekranmi yoki odammi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order the steps for measuring the mass of a liquid with a balance and a beaker.', items: ['Place the empty beaker on the balance', 'Press tare so the display reads 0', 'Pour in the liquid', 'Read the mass when the display is steady'], e: 'Taring with the empty beaker on the pan subtracts the beaker, so the reading is the liquid alone.', h: 'Zero the balance with the container on it.' },
    uz: { p: 'Tarozi va stakan yordamida suyuqlik massasini oʻlchash bosqichlarini tartiblang.', items: ['Boʻsh stakanni taroziga qoʻyish', 'Ekran 0 koʻrsatishi uchun "tara" tugmasini bosish', 'Suyuqlikni quyish', 'Ekran barqaror boʻlganda massani oʻqish'], e: 'Boʻsh stakan bilan tarozini nollash stakanni ayirib tashlaydi, shuning uchun koʻrsatkich faqat suyuqlikniki boʻladi.', h: 'Tarozini idish ustida turganda nollang.' },
  },
  {
    t: 'num', a: 2.1, u: 's', d: 2, tol: 0.02,
    en: { p: 'Three students time 10 swings: 21.2 s, 20.8 s and 21.0 s. What is the mean period of one swing?', s: ['Mean for 10 swings: (21.2 + 20.8 + 21.0) / 3 = 21.0 s', 'One swing: 21.0 / 10', 'T = 2.1 s'], e: 'Average the three totals, then divide by 10: 2.1 s.', h: 'Average first, then divide by the number of swings.' },
    uz: { p: 'Uch oʻquvchi 10 tebranishni oʻlchaydi: 21.2 s, 20.8 s va 21.0 s. Bitta tebranishning oʻrtacha davri qancha?', s: ['10 tebranish uchun oʻrtacha: (21.2 + 20.8 + 21.0) / 3 = 21.0 s', 'Bitta tebranish: 21.0 / 10', 'T = 2.1 s'], e: 'Uchta umumiy vaqtning oʻrtachasini olib, 10 ga boʻling: 2.1 s.', h: 'Avval oʻrtacha, soʻng tebranishlar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 3, d: 2,
    en: { p: 'Which measurement is the most precise?', o: ['12 cm with a ruler', '12.0 cm with a ruler', '12.04 cm with vernier calipers', '12.042 cm with a micrometer'], e: 'The micrometer reading has the smallest division (0.001 cm = 0.01 mm), so it is the most precise.', h: 'Which has the smallest last digit?' },
    uz: { p: 'Qaysi oʻlchash eng aniq?', o: ['Chizgʻich bilan 12 cm', 'Chizgʻich bilan 12.0 cm', 'Shtangensirkul bilan 12.04 cm', 'Mikrometr bilan 12.042 cm'], e: 'Mikrometr koʻrsatkichining boʻlimi eng kichik (0.001 cm = 0.01 mm), shuning uchun u eng aniq.', h: 'Qaysi birining oxirgi raqami eng kichik?' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student measures the thickness of a coin. Which line is the mistake?', lines: ['Stack 50 identical coins', 'Measure the stack with a micrometer: its range is only 25 mm', 'The stack is 87 mm tall', 'One coin: 87 / 50 = 1.74 mm'], e: 'A standard micrometer only opens to 25 mm, so it cannot measure an 87 mm stack. A ruler or calipers suit the stack; then divide by 50.', h: 'Can the chosen instrument reach the size being measured?' },
    uz: { p: 'Oʻquvchi tanganing qalinligini oʻlchaydi. Qaysi qator xato?', lines: ['50 ta bir xil tangani taxlash', 'Taxlamni mikrometr bilan oʻlchash: uning oraligʻi atigi 25 mm', 'Taxlam balandligi 87 mm', 'Bitta tanga: 87 / 50 = 1.74 mm'], e: 'Oddiy mikrometr faqat 25 mm gacha ochiladi, shuning uchun 87 mm lik taxlamni oʻlchay olmaydi. Taxlam uchun chizgʻich yoki shtangensirkul mos; soʻng 50 ga boʻling.', h: 'Tanlangan asbob oʻlchanayotgan oʻlchamga yeta oladimi?' },
  },
  {
    t: 'fill', a: 0.01, d: 2,
    en: { p: 'Complete the sentence.', sen: 'If you time 20 swings and your reaction time adds 0.2 s, the error in one swing is about ___ s.', e: '0.2 s shared over 20 swings is 0.2 / 20 = 0.01 s per swing.', h: 'Divide the reaction-time error by the number of swings.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar 20 tebranishni oʻlchasangiz va reaksiya vaqtingiz 0.2 s qoʻshsa, bitta tebranishdagi xato taxminan ___ s.', e: '20 tebranishga taqsimlangan 0.2 s har bir tebranishga 0.2 / 20 = 0.01 s.', h: 'Reaksiya vaqti xatosini tebranishlar soniga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does a newton meter measure?', o: ['Force, such as weight, in newtons', 'Mass in kilograms', 'Length in metres', 'Time in seconds'], e: 'A newton meter is a spring balance calibrated in newtons: it measures forces, including weight.', h: 'Look at its unit.' },
    uz: { p: 'Dinamometr nimani oʻlchaydi?', o: ['Ogʻirlik kabi kuchni nyutonlarda', 'Massani kilogrammlarda', 'Uzunlikni metrlarda', 'Vaqtni soniyalarda'], e: 'Dinamometr — nyutonlarda darajalangan prujinali tarozi: u kuchlarni, jumladan ogʻirlikni oʻlchaydi.', h: 'Uning birligiga qarang.' },
  },
  {
    t: 'num', a: 2.5, u: 'cm', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: you wrap a thread 10 times around a pencil, unwind it and measure the thread: 25.0 cm. What is the pencil’s circumference?', s: ['10 turns use 25.0 cm', 'One turn: 25.0 / 10', 'Circumference = 2.5 cm'], e: 'Measuring 10 turns and dividing reduces the effect of the ruler’s 1 mm resolution tenfold: 2.5 cm.', h: 'Divide by the number of turns.' },
    uz: { p: 'Amaliy: ipni qalam atrofiga 10 marta oʻrab, soʻng yechib oʻlchaysiz: 25.0 cm. Qalamning aylana uzunligi qancha?', s: ['10 oʻram 25.0 cm sarflaydi', 'Bitta oʻram: 25.0 / 10', 'Aylana uzunligi = 2.5 cm'], e: '10 oʻramni oʻlchab, boʻlish chizgʻichning 1 mm lik ajrata olish taʼsirini oʻn baravar kamaytiradi: 2.5 cm.', h: 'Oʻramlar soniga boʻling.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'An instrument with more digits on its display is always more accurate.', e: 'More digits mean finer resolution, not necessarily accuracy. A badly zeroed or uncalibrated instrument can show many digits and still be wrong.', h: 'Can a precise-looking reading be wrong?' },
    uz: { p: 'Ekranida koʻproq raqam boʻlgan asbob har doim aniqroq.', e: 'Koʻproq raqam yuqoriroq ajrata olishni bildiradi, lekin albatta toʻgʻrilikni emas. Yomon nollangan yoki tekshirilmagan asbob koʻp raqam koʻrsatsa-da, notoʻgʻri boʻlishi mumkin.', h: 'Aniq koʻringan koʻrsatkich notoʻgʻri boʻlishi mumkinmi?' },
  },
]);
