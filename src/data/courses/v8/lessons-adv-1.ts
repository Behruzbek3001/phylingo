import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 1 (unit “Temperature and Heat”): thermal expansion, insulation and U-values, the method of mixtures. */

// ─────────────────────────────── Thermal Expansion ───────────────────────────────

const expQs = bank('a-thermal-expansion', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do most solids expand when they are heated?', o: ['Their particles vibrate more strongly and push each other slightly further apart', 'The particles themselves grow larger', 'Heat adds extra particles', 'The particles stop moving'], e: 'The average separation of the particles increases with the energy of their vibrations, so the whole object grows.', h: 'Bigger vibrations.' },
    uz: { p: 'Nima uchun koʻpchilik qattiq jismlar qizdirilganda kengayadi?', o: ['Ularning zarralari kuchliroq tebranib, bir-birini biroz uzoqroqqa itaradi', 'Zarralarning oʻzi kattalashadi', 'Issiqlik qoʻshimcha zarralar qoʻshadi', 'Zarralar harakatdan toʻxtaydi'], e: 'Zarralar orasidagi oʻrtacha masofa ularning tebranish energiyasi bilan ortadi, shuning uchun butun jism kattalashadi.', h: 'Kattaroq tebranishlar.' },
  },
  // 2
  {
    t: 'num', a: 0.24, u: 'm', d: 2,
    en: { p: 'A steel bridge is 500 m long. Steel has α = 1.2 × 10⁻⁵ K⁻¹. How much longer is it on a day 40 K warmer? (ΔL = α L₀ ΔT)', s: ['ΔL = α L₀ ΔT', '= 1.2 × 10⁻⁵ × 500 × 40', '= 0.24 m'], e: 'A quarter of a metre — which is why bridges have expansion joints.', h: 'Multiply all three.' },
    uz: { p: 'Poʻlat koʻprik 500 m uzun. Poʻlat uchun α = 1.2 × 10⁻⁵ K⁻¹. 40 K issiqroq kunda u qanchaga uzunroq boʻladi? (ΔL = α L₀ ΔT)', s: ['ΔL = α L₀ ΔT', '= 1.2 × 10⁻⁵ × 500 × 40', '= 0.24 m'], e: 'Chorak metr — shuning uchun koʻpriklarda kengayish choklari bor.', h: 'Uchalasini koʻpaytiring.' },
  },
  // 3
  {
    t: 'num', a: 9, u: 'mm', d: 2,
    en: { p: 'A 25 m steel rail (α = 1.2 × 10⁻⁵ K⁻¹) warms by 30 K. How much does it expand, in millimetres?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 25 × 30', '= 0.009 m', '= 9 mm'], e: 'Gaps are left between rails (or the rails are pre-stretched) so they do not buckle in summer.', h: 'Convert m to mm at the end.' },
    uz: { p: '25 m poʻlat rels (α = 1.2 × 10⁻⁵ K⁻¹) 30 K ga isiydi. U necha millimetrga kengayadi?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 25 × 30', '= 0.009 m', '= 9 mm'], e: 'Relslar orasida tirqishlar qoldiriladi (yoki relslar oldindan choʻziladi), shunda ular yozda qiyshaymaydi.', h: 'Oxirida m ni mm ga aylantiring.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Overhead power cables sag more on a hot summer day than on a cold winter day.', e: 'True. They expand in the heat, so the same span holds a longer cable, which hangs lower.', h: 'Longer cable, same span.' },
    uz: { p: 'Havo elektr kabellari issiq yoz kunida sovuq qish kunidagidan koʻproq osiladi.', e: 'Toʻgʻri. Ular issiqda kengayadi, shuning uchun bir xil oraliqda uzunroq kabel boʻladi va u pastroq osiladi.', h: 'Uzunroq kabel, bir xil oraliq.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A bimetallic strip is made of brass (expands more) bonded to steel (expands less). Which way does it bend when heated?', o: ['It curves with the brass on the outside of the curve', 'It curves with the steel on the outside', 'It stays straight', 'It gets shorter'], e: 'The brass becomes longer than the steel, so it forms the longer, outer side of the curve. Thermostats use this bending to make or break a circuit.', h: 'The longer side goes on the outside.' },
    uz: { p: 'Bimetall plastinka poʻlatga (kamroq kengayadi) yopishtirilgan latundan (koʻproq kengayadi) yasalgan. Qizdirilganda u qaysi tomonga egiladi?', o: ['U latun egri chiziqning tashqi tomonida boʻladigan qilib egiladi', 'U poʻlat tashqi tomonda boʻladigan qilib egiladi', 'U toʻgʻri qoladi', 'U qisqaradi'], e: 'Latun poʻlatdan uzunroq boʻladi, shuning uchun u egri chiziqning uzunroq, tashqi tomonini hosil qiladi. Termostatlar zanjirni ulash yoki uzish uchun bu egilishdan foydalanadi.', h: 'Uzunroq tomon tashqarida.' },
  },
  // 6
  {
    t: 'num', a: 2.3, u: 'mm', d: 2,
    en: { p: 'An aluminium rod 2.0 m long (α = 2.3 × 10⁻⁵ K⁻¹) is heated by 50 K. How much does it expand, in millimetres?', s: ['ΔL = α L₀ ΔT = 2.3 × 10⁻⁵ × 2.0 × 50', '= 0.0023 m', '= 2.3 mm'], e: 'Aluminium expands about twice as much as steel for the same temperature rise.', h: 'ΔL = αL₀ΔT.' },
    uz: { p: '2.0 m uzunlikdagi alyuminiy sterjen (α = 2.3 × 10⁻⁵ K⁻¹) 50 K ga qizdiriladi. U necha millimetrga kengayadi?', s: ['ΔL = α L₀ ΔT = 2.3 × 10⁻⁵ × 2.0 × 50', '= 0.0023 m', '= 2.3 mm'], e: 'Bir xil harorat ortishida alyuminiy poʻlatdan taxminan ikki baravar koʻp kengayadi.', h: 'ΔL = αL₀ΔT.' },
  },
  // 7
  {
    t: 'num', a: 1.7e-5, u: 'K⁻¹', d: 3, tol: 0.02,
    en: { p: 'A 1.000 m metal rod expands by 0.85 mm when heated by 50 K. What is its expansivity α?', s: ['α = ΔL / (L₀ ΔT)', '= 0.00085 / (1.000 × 50)', '= 1.7 × 10⁻⁵ K⁻¹'], e: 'This value matches copper.', h: 'Rearrange ΔL = αL₀ΔT.' },
    uz: { p: '1.000 m metall sterjen 50 K ga qizdirilganda 0.85 mm ga kengayadi. Uning kengayish koeffitsiyenti α qancha?', s: ['α = ΔL / (L₀ ΔT)', '= 0.00085 / (1.000 × 50)', '= 1.7 × 10⁻⁵ K⁻¹'], e: 'Bu qiymat misga mos keladi.', h: 'ΔL = αL₀ΔT ni ifodalang.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each situation with how expansion is dealt with.', pairs: [['Long bridge', 'expansion joints with interlocking teeth'], ['Railway track', 'small gaps or pre-stretched welded rails'], ['Pipes carrying steam', 'expansion loops that can flex'], ['Thermostat', 'a bimetallic strip that bends to switch a circuit']], e: 'Engineers either leave room for expansion or put it to use.', h: 'Allow for it or use it.' },
    uz: { p: 'Har bir vaziyatni kengayish qanday hisobga olinishi bilan moslang.', pairs: [['Uzun koʻprik', 'tishlari bir-biriga kirib turadigan kengayish choklari'], ['Temir yoʻl izi', 'kichik tirqishlar yoki oldindan choʻzilgan payvandlangan relslar'], ['Bugʻ oʻtkazuvchi quvurlar', 'egila oladigan kengayish halqalari'], ['Termostat', 'zanjirni almashtirish uchun egiladigan bimetall plastinka']], e: 'Muhandislar yo kengayish uchun joy qoldiradi, yo undan foydalanadi.', h: 'Hisobga olish yoki foydalanish.' },
  },
  // 9
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student calculates the expansion of a 10 m steel girder (α = 1.2 × 10⁻⁵ K⁻¹) heated from 15 °C to 45 °C. Which line is wrong?', lines: ['ΔT = 45 − 15 = 30 K', 'ΔL = α L₀ ΔT', 'ΔL = 1.2 × 10⁻⁵ × 10 × 45 = 5.4 × 10⁻³ m', 'This is a few millimetres, which must be allowed for'], e: 'The student used the final temperature instead of the CHANGE. ΔL = 1.2 × 10⁻⁵ × 10 × 30 = 3.6 × 10⁻³ m.', h: 'ΔT is a change.' },
    uz: { p: 'Oʻquvchi 15 °C dan 45 °C gacha qizdirilgan 10 m poʻlat balka (α = 1.2 × 10⁻⁵ K⁻¹) kengayishini hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['ΔT = 45 − 15 = 30 K', 'ΔL = α L₀ ΔT', 'ΔL = 1.2 × 10⁻⁵ × 10 × 45 = 5.4 × 10⁻³ m', 'Bu bir necha millimetr, uni hisobga olish kerak'], e: 'Oʻquvchi OʻZGARISH oʻrniga oxirgi haroratdan foydalangan. ΔL = 1.2 × 10⁻⁵ × 10 × 30 = 3.6 × 10⁻³ m.', h: 'ΔT — oʻzgarish.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does running hot water over a stuck metal jar lid help to open it?', o: ['The metal lid expands more than the glass jar, loosening its grip', 'Hot water lubricates the thread', 'The glass shrinks when heated', 'The lid gets softer and bends'], e: 'Metals generally have larger expansivities than glass, so the lid grows away from the jar’s rim.', h: 'Which expands more?' },
    uz: { p: 'Nima uchun tiqilib qolgan metall banka qopqogʻi ustidan issiq suv oqizish uni ochishga yordam beradi?', o: ['Metall qopqoq shisha bankadan koʻproq kengayib, siqishini boʻshatadi', 'Issiq suv rezbani moylaydi', 'Shisha qizdirilganda qisqaradi', 'Qopqoq yumshab egiladi'], e: 'Metallarning kengayish koeffitsiyenti odatda shishanikidan katta, shuning uchun qopqoq banka chetidan uzoqlashib kattalashadi.', h: 'Qaysi biri koʻproq kengayadi?' },
  },
  // 11
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Water is unusual: between 0 °C and 4 °C it contracts as it warms, so it is densest at about 4 °C.', e: 'True. That is why lakes freeze from the top down — the densest 4 °C water sinks to the bottom, letting fish survive the winter.', h: 'The anomalous expansion of water.' },
    uz: { p: 'Suv gʻayrioddiy: 0 °C va 4 °C orasida u isiganda qisqaradi, shuning uchun u taxminan 4 °C da eng zich.', e: 'Toʻgʻri. Shuning uchun koʻllar yuqoridan pastga qarab muzlaydi — eng zich 4 °C suv tubiga choʻkadi va baliqlarga qishdan omon chiqish imkonini beradi.', h: 'Suvning anomal kengayishi.' },
  },
  // 12
  {
    t: 'fill', a: 3, u: '', d: 2,
    en: { p: 'Complete the sentence.', sen: 'For a solid, the volume expansivity is about ___ times the linear expansivity.', e: 'Each of the three dimensions grows by the same fraction, so β ≈ 3α.', h: 'Three dimensions.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Qattiq jism uchun hajmiy kengayish koeffitsiyenti chiziqli kengayish koeffitsiyentidan taxminan ___ baravar katta.', e: 'Uchala oʻlcham bir xil ulushga kattalashadi, shuning uchun β ≈ 3α.', h: 'Uch oʻlcham.' },
  },
  // 13
  {
    t: 'order', d: 2,
    en: { p: 'Put the events in order as a thermostat with a bimetallic strip controls a heater.', items: ['The room warms up', 'The bimetallic strip bends', 'The contacts separate', 'The heater switches off', 'The room cools and the strip straightens, switching the heater back on'], e: 'This simple feedback loop keeps the temperature near a set value.', h: 'Warm, bend, open, off, cool.' },
    uz: { p: 'Bimetall plastinkali termostat isitgichni boshqarishdagi hodisalarni tartiblang.', items: ['Xona isiydi', 'Bimetall plastinka egiladi', 'Kontaktlar ajraladi', 'Isitgich oʻchadi', 'Xona soviydi va plastinka toʻgʻrilanib, isitgichni yana yoqadi'], e: 'Bu oddiy teskari aloqa sikli haroratni belgilangan qiymat atrofida saqlaydi.', h: 'Isish, egilish, ochilish, oʻchish, sovish.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do concrete pavements have thin gaps every few metres?', o: ['To give the slabs room to expand in hot weather without cracking or buckling', 'To drain rainwater only', 'To save concrete', 'To mark distances'], e: 'Without the gaps, the expanding slabs would push against each other with huge forces.', h: 'Room to expand.' },
    uz: { p: 'Nima uchun beton yoʻlaklarda har bir necha metrda yupqa tirqishlar bor?', o: ['Plitalarga issiq havoda yorilmasdan yoki qiyshaymasdan kengayish uchun joy berish uchun', 'Faqat yomgʻir suvini oqizish uchun', 'Betonni tejash uchun', 'Masofalarni belgilash uchun'], e: 'Tirqishlarsiz kengayayotgan plitalar bir-biriga ulkan kuchlar bilan bosardi.', h: 'Kengayish uchun joy.' },
  },
  // 15
  {
    t: 'num', a: 0.6, u: 'mm', d: 2,
    en: { p: 'A 0.50 m steel rule (α = 1.2 × 10⁻⁵ K⁻¹) is taken from a 20 °C room into a 120 °C oven. How much longer does it become, in millimetres?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 0.50 × 100', '= 6.0 × 10⁻⁴ m', '= 0.6 mm'], e: 'Precise measuring tools are calibrated at a stated temperature for this reason.', h: 'ΔT = 100 K.' },
    uz: { p: '0.50 m poʻlat chizgʻich (α = 1.2 × 10⁻⁵ K⁻¹) 20 °C xonadan 120 °C pechga olib kiriladi. U necha millimetrga uzunroq boʻladi?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 0.50 × 100', '= 6.0 × 10⁻⁴ m', '= 0.6 mm'], e: 'Shuning uchun aniq oʻlchash asboblari belgilangan haroratda kalibrlanadi.', h: 'ΔT = 100 K.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A hole cut in a metal plate gets smaller when the plate is heated.', e: 'False. The hole expands just as if it were filled with the same metal — every dimension of the plate, including the hole, grows.', h: 'Imagine the hole filled with metal.' },
    uz: { p: 'Metall plastinkada kesilgan teshik plastinka qizdirilganda kichrayadi.', e: 'Notoʻgʻri. Teshik xuddi oʻsha metall bilan toʻldirilgandek kengayadi — plastinkaning har bir oʻlchami, jumladan teshik ham, kattalashadi.', h: 'Teshikni metall bilan toʻldirilgan deb tasavvur qiling.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Glassware for cooking (borosilicate) can go straight from a fridge into a hot oven. Why does it not crack like ordinary glass?', o: ['It has a much smaller expansivity, so uneven heating creates much smaller stresses', 'It is thicker', 'It conducts heat perfectly', 'It does not get hot'], e: 'Ordinary glass cracks when one part expands much more than another. Low-expansion glass keeps those differences — and the stresses — small.', h: 'Uneven expansion causes stress.' },
    uz: { p: 'Pishirish uchun shisha idishlarni (borosilikat) muzlatgichdan toʻgʻri issiq pechga qoʻyish mumkin. Nima uchun u oddiy shisha kabi yorilmaydi?', o: ['Uning kengayish koeffitsiyenti ancha kichik, shuning uchun notekis qizish ancha kichik kuchlanishlar hosil qiladi', 'U qalinroq', 'U issiqlikni mukammal oʻtkazadi', 'U qizimaydi'], e: 'Oddiy shisha bir qismi boshqasidan ancha koʻp kengayganda yoriladi. Kam kengayadigan shisha bu farqlarni — va kuchlanishlarni — kichik saqlaydi.', h: 'Notekis kengayish kuchlanish hosil qiladi.' },
  },
  // 18
  {
    t: 'num', a: 1.2e-4, u: '', d: 3, tol: 0.02,
    en: { p: 'What is the fractional increase in length (ΔL / L₀) of a steel object heated by 10 K? (α = 1.2 × 10⁻⁵ K⁻¹)', s: ['ΔL / L₀ = α ΔT', '= 1.2 × 10⁻⁵ × 10', '= 1.2 × 10⁻⁴'], e: 'About one part in ten thousand — tiny, but over long structures it adds up.', h: 'ΔL / L₀ = αΔT.' },
    uz: { p: '10 K ga qizdirilgan poʻlat buyum uzunligining nisbiy ortishi (ΔL / L₀) qancha? (α = 1.2 × 10⁻⁵ K⁻¹)', s: ['ΔL / L₀ = α ΔT', '= 1.2 × 10⁻⁵ × 10', '= 1.2 × 10⁻⁴'], e: 'Taxminan oʻn mingdan bir qism — juda kichik, lekin uzun inshootlarda u yigʻilib boradi.', h: 'ΔL / L₀ = αΔT.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are dental fillings chosen to have an expansivity close to that of teeth?', o: ['So hot and cold food do not make the filling expand differently from the tooth and crack it or open a gap', 'So they are the same colour', 'So they conduct electricity', 'So they are cheaper'], e: 'Mismatched expansion would loosen the filling or crack the tooth with every hot drink.', h: 'Match the expansion.' },
    uz: { p: 'Nima uchun tish plombalari kengayish koeffitsiyenti tishnikiga yaqin qilib tanlanadi?', o: ['Issiq va sovuq ovqat plombani tishdan boshqacha kengaytirib, uni yormasligi yoki tirqish ochmasligi uchun', 'Ular bir xil rangda boʻlishi uchun', 'Ular elektr oʻtkazishi uchun', 'Ular arzonroq boʻlishi uchun'], e: 'Mos kelmaydigan kengayish har bir issiq ichimlik bilan plombani boʻshatardi yoki tishni yorardi.', h: 'Kengayishni moslang.' },
  },
  // 20
  {
    t: 'num', a: 2e-5, u: 'K⁻¹', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a metal rod 0.800 m long is heated by steam from 20 °C to 80 °C, and a dial gauge shows it expands by 0.96 mm. What is its expansivity?', s: ['ΔT = 80 − 20 = 60 K; ΔL = 9.6 × 10⁻⁴ m', 'α = ΔL / (L₀ ΔT) = 9.6 × 10⁻⁴ / (0.800 × 60)', '= 2.0 × 10⁻⁵ K⁻¹'], e: 'A value of 2.0 × 10⁻⁵ K⁻¹ suggests the rod is brass.', h: 'α = ΔL / (L₀ΔT).' },
    uz: { p: 'Amaliy: 0.800 m uzunlikdagi metall sterjen bugʻ bilan 20 °C dan 80 °C gacha qizdiriladi va indikator soat u 0.96 mm ga kengayganini koʻrsatadi. Uning kengayish koeffitsiyenti qancha?', s: ['ΔT = 80 − 20 = 60 K; ΔL = 9.6 × 10⁻⁴ m', 'α = ΔL / (L₀ ΔT) = 9.6 × 10⁻⁴ / (0.800 × 60)', '= 2.0 × 10⁻⁵ K⁻¹'], e: '2.0 × 10⁻⁵ K⁻¹ qiymati sterjen latundan ekanini koʻrsatadi.', h: 'α = ΔL / (L₀ΔT).' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is a dial gauge (or micrometer) used rather than an ordinary ruler to measure the expansion?', o: ['The expansion is under a millimetre, too small to measure accurately with a ruler', 'Rulers melt in steam', 'Dial gauges heat the rod', 'Rulers expand more than the rod'], e: 'A ruler reads to about 1 mm, which would be a 100% error here; a dial gauge reads to 0.01 mm.', h: 'How big is ΔL?' },
    uz: { p: 'Amaliy: nima uchun kengayishni oʻlchash uchun oddiy chizgʻich emas, indikator soat (yoki mikrometr) ishlatiladi?', o: ['Kengayish bir millimetrdan kam, chizgʻich bilan aniq oʻlchash uchun juda kichik', 'Chizgʻichlar bugʻda eriydi', 'Indikator soatlar sterjenni isitadi', 'Chizgʻichlar sterjendan koʻproq kengayadi'], e: 'Chizgʻich taxminan 1 mm gacha oʻqiydi, bu yerda bu 100% xato boʻlardi; indikator soat 0.01 mm gacha oʻqiydi.', h: 'ΔL qanchalik katta?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A liquid-in-glass thermometer works because the liquid expands more than the glass when heated.', e: 'True. The liquid rises up the narrow tube as it expands, showing the temperature.', h: 'Expanding liquid.' },
    uz: { p: 'Shishali suyuqlik termometri qizdirilganda suyuqlik shishadan koʻproq kengaygani uchun ishlaydi.', e: 'Toʻgʻri. Suyuqlik kengayganda tor naycha boʻylab koʻtarilib, haroratni koʻrsatadi.', h: 'Kengayayotgan suyuqlik.' },
  },
  // 23
  {
    t: 'num', a: 36, u: 'mm', d: 2,
    en: { p: 'A 100 m steel pipeline (α = 1.2 × 10⁻⁵ K⁻¹) carries hot oil, warming it by 30 K. How much does it expand, in millimetres?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 100 × 30', '= 0.036 m', '= 36 mm'], e: 'Expansion loops in the pipeline flex to take up this extra length.', h: 'ΔL = αL₀ΔT.' },
    uz: { p: '100 m poʻlat quvur (α = 1.2 × 10⁻⁵ K⁻¹) issiq neft oʻtkazadi, bu uni 30 K ga isitadi. U necha millimetrga kengayadi?', s: ['ΔL = α L₀ ΔT = 1.2 × 10⁻⁵ × 100 × 30', '= 0.036 m', '= 36 mm'], e: 'Quvurdagi kengayish halqalari bu qoʻshimcha uzunlikni olish uchun egiladi.', h: 'ΔL = αL₀ΔT.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Steel and concrete have almost the same expansivity. Why does this matter for reinforced concrete?', o: ['The steel bars and the concrete expand together, so temperature changes do not crack the concrete or loosen the bars', 'It makes the concrete stronger in compression', 'It makes the steel rust-proof', 'It is a coincidence with no effect'], e: 'If they expanded differently, every hot and cold day would create stresses between the steel and the concrete around it.', h: 'Moving together.' },
    uz: { p: 'Poʻlat va betonning kengayish koeffitsiyentlari deyarli bir xil. Bu temir-beton uchun nima uchun muhim?', o: ['Poʻlat armatura va beton birga kengayadi, shuning uchun harorat oʻzgarishlari betonni yormaydi yoki armaturani boʻshatmaydi', 'Bu betonni siqilishda mustahkamroq qiladi', 'Bu poʻlatni zanglamaydigan qiladi', 'Bu taʼsirsiz tasodif'], e: 'Agar ular turlicha kengayganda, har bir issiq va sovuq kun poʻlat va uning atrofidagi beton orasida kuchlanishlar hosil qilardi.', h: 'Birga harakatlanish.' },
  },
  // 25
  {
    t: 'num', a: 2, u: '', d: 2,
    en: { p: 'Rod A and rod B are identical in length, and A’s expansivity is twice B’s. For the same temperature rise, how many times more does A expand?', s: ['ΔL ∝ α', 'Ratio = 2', 'A expands 2 times as much'], e: 'With the same L₀ and ΔT, expansion is proportional to α.', h: 'ΔL ∝ α.' },
    uz: { p: 'A va B sterjenlar uzunligi bir xil, A ning kengayish koeffitsiyenti B nikidan ikki baravar katta. Bir xil harorat ortishida A necha baravar koʻproq kengayadi?', s: ['ΔL ∝ α', 'Nisbat = 2', 'A 2 baravar koʻproq kengayadi'], e: 'Bir xil L₀ va ΔT da kengayish α ga proporsional.', h: 'ΔL ∝ α.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A temperature change of 10 K is the same size as a change of 10 °C.', e: 'True. The kelvin and the degree Celsius are the same size; only their zero points differ. So ΔT can be in either.', h: 'Same-sized degrees.' },
    uz: { p: '10 K harorat oʻzgarishi 10 °C oʻzgarish bilan bir xil kattalikda.', e: 'Toʻgʻri. Kelvin va Selsiy gradusi bir xil kattalikda; faqat ularning nol nuqtalari farq qiladi. Shuning uchun ΔT ikkalasida ham boʻlishi mumkin.', h: 'Bir xil kattalikdagi graduslar.' },
  },
]);

export const aThermalExpansion: Lesson = {
  id: 'a-thermal-expansion',
  title: 'Thermal Expansion',
  tagline: 'Why bridges have gaps',
  level: 2,
  hook: 'Walk across a long bridge and you may notice a metal joint with interlocking teeth. On a hot afternoon the teeth almost meet; on a winter morning there is a gap you could put your hand in. Why does a solid steel bridge change length?',
  teaser: 'Next time: keeping heat in a house.',
  concepts: [
    { heading: 'Why things expand', body: 'Heating makes particles **vibrate more**, so on average they sit slightly further apart. Most solids, liquids and gases **expand** when heated and **contract** when cooled.' },
    { heading: 'How much', body: 'The change in length is **ΔL = α L₀ ΔT**, where **α** is the **linear expansivity** (steel ≈ 1.2 × 10⁻⁵ K⁻¹, aluminium ≈ 2.3 × 10⁻⁵ K⁻¹). A 500 m steel bridge grows about 24 cm on a day 40 K warmer. Volume expansivity is about **3α**.' },
    { heading: 'Engineering for expansion', body: 'Bridges have **expansion joints**, railways have gaps or pre-stressed rails, pipelines have **expansion loops**, pavements have gaps. Materials used together — steel and concrete, fillings and teeth — should have similar α.' },
    { heading: 'Using expansion', body: 'A **bimetallic strip** bends because one metal expands more, switching **thermostats**. Liquid thermometers rely on expansion. Water is odd: it is densest at **4 °C**, so lakes freeze from the top.' },
  ],
  formulas: [
    {
      name: 'Linear expansion',
      expr: 'ΔL = α L₀ ΔT',
      vars: [
        { sym: 'ΔL', meaning: 'change in length', unit: 'm' },
        { sym: 'α', meaning: 'linear expansivity of the material', unit: 'K⁻¹' },
        { sym: 'L₀', meaning: 'original length', unit: 'm' },
        { sym: 'ΔT', meaning: 'temperature change', unit: 'K (or °C)' },
      ],
      note: 'Volume expansivity β ≈ 3α. A temperature change in K equals the change in °C.',
    },
  ],
  visual: { kind: 'gas-particles', caption: 'Particles moving faster as they are heated. In a solid the particles vibrate about fixed positions; more vigorous vibration pushes them slightly further apart.' },
  worked: {
    title: 'A bridge in summer',
    steps: ['Steel bridge: L₀ = 500 m, α = 1.2 × 10⁻⁵ K⁻¹', 'Temperature rises by 40 K', 'ΔL = 1.2 × 10⁻⁵ × 500 × 40 = 0.24 m', 'The expansion joints must allow about 24 cm of movement'],
  },
  objectives: ['Explain thermal expansion in terms of particle vibrations', 'Use ΔL = αL₀ΔT', 'Describe how expansion is allowed for and used in engineering'],
  realWorld: 'The Eiffel Tower grows about 15 cm taller on a hot summer day than on a cold winter one, as its iron frame expands in the sun.',
  questions: expQs.questions,
  review: ['Heating makes particles vibrate more and move apart.', 'ΔL = αL₀ΔT; volume expansivity ≈ 3α.', 'Gaps, joints and loops allow for expansion.', 'Bimetallic strips use unequal expansion; water is densest at 4 °C.'],
};

export const aThermalExpansionUz: LessonPack = {
  c: [
    ['Nima uchun narsalar kengayadi', 'Qizdirish zarralarni **koʻproq tebratadi**, shuning uchun ular oʻrtacha biroz uzoqroq joylashadi. Koʻpchilik qattiq jismlar, suyuqliklar va gazlar qizdirilganda **kengayadi** va sovutilganda **qisqaradi**.'],
    ['Qanchalik', 'Uzunlik oʻzgarishi **ΔL = α L₀ ΔT**, bunda **α** — **chiziqli kengayish koeffitsiyenti** (poʻlat ≈ 1.2 × 10⁻⁵ K⁻¹, alyuminiy ≈ 2.3 × 10⁻⁵ K⁻¹). 500 m poʻlat koʻprik 40 K issiqroq kunda taxminan 24 sm ga uzayadi. Hajmiy kengayish koeffitsiyenti taxminan **3α**.'],
    ['Kengayishni hisobga olib loyihalash', 'Koʻpriklarda **kengayish choklari**, temir yoʻllarda tirqishlar yoki oldindan kuchlantirilgan relslar, quvurlarda **kengayish halqalari**, yoʻlaklarda tirqishlar bor. Birga ishlatiladigan materiallar — poʻlat va beton, plombalar va tishlar — oʻxshash α ga ega boʻlishi kerak.'],
    ['Kengayishdan foydalanish', '**Bimetall plastinka** bir metall koʻproq kengaygani uchun egilib, **termostatlarni** almashtiradi. Suyuqlik termometrlari kengayishga tayanadi. Suv gʻayrioddiy: u **4 °C** da eng zich, shuning uchun koʻllar yuqoridan muzlaydi.'],
  ],
  f: [{ n: 'Chiziqli kengayish', v: ['uzunlik oʻzgarishi', 'materialning chiziqli kengayish koeffitsiyenti', 'dastlabki uzunlik', 'harorat oʻzgarishi'], note: 'Hajmiy kengayish koeffitsiyenti β ≈ 3α. K dagi harorat oʻzgarishi °C dagi oʻzgarishga teng.' }],
  cap: 'Qizdirilganda tezroq harakatlanayotgan zarralar. Qattiq jismda zarralar qoʻzgʻalmas holatlar atrofida tebranadi; kuchliroq tebranish ularni biroz uzoqroqqa itaradi.',
  w: { t: 'Yozda koʻprik', s: ['Poʻlat koʻprik: L₀ = 500 m, α = 1.2 × 10⁻⁵ K⁻¹', 'Harorat 40 K ga ortadi', 'ΔL = 1.2 × 10⁻⁵ × 500 × 40 = 0.24 m', 'Kengayish choklari taxminan 24 sm harakatga yoʻl qoʻyishi kerak'] },
  obj: ['Issiqlikdan kengayishni zarralar tebranishi orqali tushuntirish', 'ΔL = αL₀ΔT dan foydalanish', 'Muhandislikda kengayish qanday hisobga olinishi va undan qanday foydalanilishini tavsiflash'],
  rw: 'Eyfel minorasi issiq yoz kunida sovuq qish kunidagidan taxminan 15 sm balandroq boʻladi, chunki uning temir karkasi quyoshda kengayadi.',
  r: ['Qizdirish zarralarni koʻproq tebratadi va uzoqlashtiradi.', 'ΔL = αL₀ΔT; hajmiy kengayish ≈ 3α.', 'Tirqishlar, choklar va halqalar kengayishni hisobga oladi.', 'Bimetall plastinkalar notekis kengayishdan foydalanadi; suv 4 °C da eng zich.'],
  hk: 'Uzun koʻprikdan oʻtayotib, tishlari bir-biriga kirib turadigan metall chokni payqashingiz mumkin. Issiq tushdan keyin tishlar deyarli tutashadi; qish ertalabi esa qoʻlingiz sigʻadigan tirqish bor. Nima uchun yaxlit poʻlat koʻprik uzunligini oʻzgartiradi?',
  tz: 'Keyingi safar: uyda issiqlikni saqlash.',
  q: expQs.uz,
};

// ─────────────────────────────── Insulation and U-values ───────────────────────────────

const insQs = bank('a-insulation', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the U-value of a wall or window tell you?', o: ['How many watts of heat flow through each square metre for each kelvin of temperature difference', 'How thick it is', 'How much it costs', 'How heavy it is'], e: 'A low U-value means a good insulator. Its unit is W/(m² K).', h: 'Heat flow per area per degree.' },
    uz: { p: 'Devor yoki derazaning U-qiymati sizga nimani aytadi?', o: ['Har bir kelvin harorat farqida har bir kvadrat metrdan necha vatt issiqlik oqishini', 'U qanchalik qalinligini', 'U qancha turishini', 'U qanchalik ogʻirligini'], e: 'Kichik U-qiymat yaxshi izolyatorni bildiradi. Uning birligi W/(m² K).', h: 'Yuza va gradusga toʻgʻri keladigan issiqlik oqimi.' },
  },
  // 2
  {
    t: 'num', a: 120, u: 'W', d: 2,
    en: { p: 'A wall of area 20 m² has a U-value of 0.30 W/(m² K). Inside is 20 K warmer than outside. What is the rate of heat loss? (P = U A ΔT)', s: ['P = U A ΔT', '= 0.30 × 20 × 20', '= 120 W'], e: 'The heater must supply 120 W just to replace what escapes through this one wall.', h: 'Multiply U, A and ΔT.' },
    uz: { p: 'Yuzasi 20 m² boʻlgan devorning U-qiymati 0.30 W/(m² K). Ichkari tashqaridan 20 K issiqroq. Issiqlik yoʻqotish tezligi qancha? (P = U A ΔT)', s: ['P = U A ΔT', '= 0.30 × 20 × 20', '= 120 W'], e: 'Isitgich faqat shu bitta devordan chiqib ketayotganini qoplash uchun 120 W berishi kerak.', h: 'U, A va ΔT ni koʻpaytiring.' },
  },
  // 3
  {
    t: 'num', a: 200, u: 'W', d: 2,
    en: { p: 'A single-glazed window (U = 5.0 W/(m² K)) has an area of 2.0 m², with a 20 K temperature difference. What is the heat loss?', s: ['P = U A ΔT', '= 5.0 × 2.0 × 20', '= 200 W'], e: 'A small window can lose more heat than a large insulated wall.', h: 'P = UAΔT.' },
    uz: { p: 'Bir qavatli oynali deraza (U = 5.0 W/(m² K)) yuzasi 2.0 m², harorat farqi 20 K. Issiqlik yoʻqotish qancha?', s: ['P = U A ΔT', '= 5.0 × 2.0 × 20', '= 200 W'], e: 'Kichik deraza katta izolyatsiyalangan devordan koʻproq issiqlik yoʻqotishi mumkin.', h: 'P = UAΔT.' },
  },
  // 4
  {
    t: 'num', a: 112, u: 'W', d: 2,
    en: { p: 'The window is replaced by double glazing with U = 2.8 W/(m² K). What is the new heat loss (2.0 m², 20 K)?', s: ['P = U A ΔT', '= 2.8 × 2.0 × 20', '= 112 W'], e: 'The trapped layer of air or argon between the panes is a poor conductor.', h: 'Same area and ΔT, new U.' },
    uz: { p: 'Deraza U = 2.8 W/(m² K) boʻlgan ikki qavatli oyna bilan almashtiriladi. Yangi issiqlik yoʻqotish qancha (2.0 m², 20 K)?', s: ['P = U A ΔT', '= 2.8 × 2.0 × 20', '= 112 W'], e: 'Oynalar orasidagi tutib qolingan havo yoki argon qatlami yomon oʻtkazgich.', h: 'Bir xil yuza va ΔT, yangi U.' },
  },
  // 5
  {
    t: 'num', a: 88, u: 'W', d: 1,
    en: { p: 'How much heating power does the double glazing save compared with the single glazing (200 W versus 112 W)?', s: ['Saving = 200 − 112', '= 88', '= 88 W'], e: 'Over a whole winter this adds up to a large amount of energy.', h: 'Subtract.' },
    uz: { p: 'Ikki qavatli oyna bir qavatliga nisbatan (200 W va 112 W) qancha isitish quvvatini tejaydi?', s: ['Tejash = 200 − 112', '= 88', '= 88 W'], e: 'Butun qish davomida bu katta miqdordagi energiyaga yigʻiladi.', h: 'Ayiring.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A material with a lower U-value is a better insulator.', e: 'True. A lower U-value means less heat flows through each square metre for each degree of temperature difference.', h: 'Less heat flows.' },
    uz: { p: 'U-qiymati kichikroq material yaxshiroq izolyator.', e: 'Toʻgʻri. Kichikroq U-qiymat har bir gradus harorat farqida har bir kvadrat metrdan kamroq issiqlik oqishini bildiradi.', h: 'Kamroq issiqlik oqadi.' },
  },
  // 7
  {
    t: 'num', a: 2.88, u: 'kWh', d: 2, tol: 0.02,
    en: { p: 'The 120 W heat loss through the wall continues for a whole day (24 h). How much energy is lost, in kilowatt-hours?', s: ['E = P t = 0.120 kW × 24 h', '= 2.88', '= 2.88 kWh'], e: 'About 10 MJ every day, through just one wall.', h: 'kW × hours.' },
    uz: { p: 'Devor orqali 120 W issiqlik yoʻqotish butun kun (24 soat) davom etadi. Kilovatt-soatlarda qancha energiya yoʻqoladi?', s: ['E = P t = 0.120 kW × 24 soat', '= 2.88', '= 2.88 kWh'], e: 'Har kuni taxminan 10 MJ, faqat bitta devor orqali.', h: 'kW × soat.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are most insulating materials (wool, foam, fibreglass) full of tiny pockets of trapped air?', o: ['Air is a poor conductor, and trapping it in small pockets stops it carrying heat away by convection', 'Air is a good conductor', 'Air reflects all heat', 'Air makes the material heavier'], e: 'Still air is one of the best insulators; the material’s job is mainly to stop the air moving.', h: 'Still air insulates.' },
    uz: { p: 'Nima uchun koʻpchilik izolyatsiya materiallari (jun, koʻpik, shisha tola) mayda tutib qolingan havo boʻshliqlariga toʻla?', o: ['Havo yomon oʻtkazgich, uni kichik boʻshliqlarda tutib qolish esa issiqlikni konveksiya orqali olib ketishini toʻxtatadi', 'Havo yaxshi oʻtkazgich', 'Havo barcha issiqlikni qaytaradi', 'Havo materialni ogʻirroq qiladi'], e: 'Harakatsiz havo eng yaxshi izolyatorlardan biri; materialning vazifasi asosan havoni harakatdan toʻxtatish.', h: 'Harakatsiz havo izolyatsiya qiladi.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each home insulation method with the heat transfer it mainly reduces.', pairs: [['Loft insulation', 'conduction and convection through the roof'], ['Double glazing', 'conduction through the window'], ['Shiny foil behind radiators', 'radiation into the wall'], ['Draught excluders', 'convection through gaps round doors']], e: 'Good insulation tackles all three ways heat moves.', h: 'Conduction, convection, radiation.' },
    uz: { p: 'Har bir uy izolyatsiyasi usulini u asosan kamaytiradigan issiqlik uzatish bilan moslang.', pairs: [['Tom osti izolyatsiyasi', 'tom orqali issiqlik oʻtkazuvchanlik va konveksiya'], ['Ikki qavatli oyna', 'deraza orqali issiqlik oʻtkazuvchanlik'], ['Radiatorlar ortidagi yaltiroq folga', 'devorga nurlanish'], ['Shamoldan himoya qoplamalari', 'eshiklar atrofidagi tirqishlar orqali konveksiya']], e: 'Yaxshi izolyatsiya issiqlik harakatlanishining uchala usuliga qarshi kurashadi.', h: 'Oʻtkazuvchanlik, konveksiya, nurlanish.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student explains loft insulation. Which line is wrong?', lines: ['Warm air rises, so a lot of heat is lost through the roof', 'Thicker insulation has a higher U-value, so it keeps more heat in', 'The insulation traps air in small pockets', 'This reduces both conduction and convection'], e: 'Thicker insulation has a LOWER U-value — less heat flows through it. A high U-value would mean worse insulation.', h: 'Better insulation: higher or lower U?' },
    uz: { p: 'Oʻquvchi tom osti izolyatsiyasini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Iliq havo koʻtariladi, shuning uchun koʻp issiqlik tom orqali yoʻqoladi', 'Qalinroq izolyatsiyaning U-qiymati yuqoriroq, shuning uchun u koʻproq issiqlik saqlaydi', 'Izolyatsiya havoni kichik boʻshliqlarda tutib qoladi', 'Bu ham oʻtkazuvchanlikni, ham konveksiyani kamaytiradi'], e: 'Qalinroq izolyatsiyaning U-qiymati KICHIKROQ — u orqali kamroq issiqlik oqadi. Katta U-qiymat yomonroq izolyatsiyani bildirardi.', h: 'Yaxshiroq izolyatsiya: kattaroq yoki kichikroq U?' },
  },
  // 11
  {
    t: 'fill', a: 100, u: 'W', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A door with U = 2.0 W/(m² K) and area 5.0 m², with a 10 K temperature difference, loses heat at ___ W.', e: 'P = UAΔT = 2.0 × 5.0 × 10 = 100 W.', h: 'P = UAΔT.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'U = 2.0 W/(m² K), yuzasi 5.0 m² boʻlgan eshik 10 K harorat farqida ___ W tezlikda issiqlik yoʻqotadi.', e: 'P = UAΔT = 2.0 × 5.0 × 10 = 100 W.', h: 'P = UAΔT.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a vacuum flask keep drinks hot?', o: ['The vacuum stops conduction and convection, silvered walls reduce radiation, and the stopper prevents evaporation', 'It heats the drink with a battery', 'The glass is a good conductor', 'It traps hot air around the drink'], e: 'A vacuum contains no particles, so heat cannot be conducted or convected across it.', h: 'Block all three transfers.' },
    uz: { p: 'Termos ichimliklarni qanday issiq saqlaydi?', o: ['Vakuum oʻtkazuvchanlik va konveksiyani toʻxtatadi, kumushlangan devorlar nurlanishni kamaytiradi, tiqin esa bugʻlanishning oldini oladi', 'U ichimlikni batareya bilan isitadi', 'Shisha yaxshi oʻtkazgich', 'U ichimlik atrofida issiq havoni tutib qoladi'], e: 'Vakuumda zarralar yoʻq, shuning uchun issiqlik u orqali oʻtkazuvchanlik yoki konveksiya bilan oʻta olmaydi.', h: 'Uchala uzatishni toʻsing.' },
  },
  // 13
  {
    t: 'num', a: 4, u: 'years', d: 2,
    en: { p: 'Cavity wall insulation costs 600 units of money and saves 150 per year on heating. What is the payback time?', s: ['Payback time = cost / yearly saving', '= 600 / 150', '= 4 years'], e: 'After four years the insulation has paid for itself, and every year after that is pure saving.', h: 'Cost ÷ saving per year.' },
    uz: { u: 'yil', p: 'Devor boʻshligʻi izolyatsiyasi 600 pul birligi turadi va isitishda yiliga 150 tejaydi. Oʻzini oqlash muddati qancha?', s: ['Oʻzini oqlash muddati = narx / yillik tejash', '= 600 / 150', '= 4 yil'], e: 'Toʻrt yildan keyin izolyatsiya oʻzini oqlaydi va undan keyingi har bir yil sof tejash.', h: 'Narx ÷ yillik tejash.' },
  },
  // 14
  {
    t: 'num', a: 4, u: 'm² K/W', d: 2,
    en: { p: 'The R-value (thermal resistance) of a layer is 1 / U. What is the R-value of insulation with U = 0.25 W/(m² K)?', s: ['R = 1 / U', '= 1 / 0.25', '= 4 m² K/W'], e: 'A higher R-value means better insulation; R-values of layers in series simply add.', h: 'R = 1 / U.' },
    uz: { p: 'Qatlamning R-qiymati (issiqlik qarshiligi) 1 / U ga teng. U = 0.25 W/(m² K) boʻlgan izolyatsiyaning R-qiymati qancha?', s: ['R = 1 / U', '= 1 / 0.25', '= 4 m² K/W'], e: 'Kattaroq R-qiymat yaxshiroq izolyatsiyani bildiradi; ketma-ket qatlamlarning R-qiymatlari shunchaki qoʻshiladi.', h: 'R = 1 / U.' },
  },
  // 15
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of heat escaping through a cavity wall in order.', items: ['Warm room air heats the inner wall surface', 'Heat is conducted through the inner layer of bricks', 'Heat crosses the cavity (reduced if it is filled with foam)', 'Heat is conducted through the outer bricks', 'The outer surface loses heat to the cold air outside'], e: 'Filling the cavity with foam stops the air in it circulating, blocking the weakest link.', h: 'Inside to outside.' },
    uz: { p: 'Issiqlikning devor boʻshligʻi orqali chiqib ketish bosqichlarini tartiblang.', items: ['Xonaning iliq havosi ichki devor sirtini isitadi', 'Issiqlik ichki gʻisht qatlami orqali oʻtkaziladi', 'Issiqlik boʻshliqni kesib oʻtadi (u koʻpik bilan toʻldirilsa kamayadi)', 'Issiqlik tashqi gʻishtlar orqali oʻtkaziladi', 'Tashqi sirt issiqlikni tashqaridagi sovuq havoga beradi'], e: 'Boʻshliqni koʻpik bilan toʻldirish undagi havoning aylanishini toʻxtatib, eng zaif boʻgʻinni toʻsadi.', h: 'Ichkaridan tashqariga.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a typical house lose a lot of heat through the roof?', o: ['Warm air rises and collects under the roof, and the roof has a large area', 'Roofs are made of metal', 'Cold air falls through the roof', 'Roofs absorb sunlight'], e: 'Convection carries warm air upwards, so the top of the house is warmest and loses heat fastest unless the loft is insulated.', h: 'Warm air rises.' },
    uz: { p: 'Nima uchun odatiy uy tom orqali koʻp issiqlik yoʻqotadi?', o: ['Iliq havo koʻtarilib, tom ostida toʻplanadi va tomning yuzasi katta', 'Tomlar metalldan yasalgan', 'Sovuq havo tom orqali tushadi', 'Tomlar quyosh nurini yutadi'], e: 'Konveksiya iliq havoni yuqoriga olib chiqadi, shuning uchun uyning yuqori qismi eng issiq va tom osti izolyatsiya qilinmasa, eng tez issiqlik yoʻqotadi.', h: 'Iliq havo koʻtariladi.' },
  },
  // 17
  {
    t: 'num', a: 312, u: 'W', d: 2,
    en: { p: 'A small house loses 120 W through its walls, 80 W through its roof and 112 W through its windows. What is the total rate of heat loss?', s: ['P_total = 120 + 80 + 112', '= 312', '= 312 W'], e: 'To keep the temperature steady, the heating must supply exactly this power.', h: 'Add them up.' },
    uz: { p: 'Kichik uy devorlari orqali 120 W, tomi orqali 80 W va derazalari orqali 112 W yoʻqotadi. Issiqlik yoʻqotishning umumiy tezligi qancha?', s: ['P_umumiy = 120 + 80 + 112', '= 312', '= 312 W'], e: 'Haroratni barqaror saqlash uchun isitish aynan shu quvvatni berishi kerak.', h: 'Ularni qoʻshing.' },
  },
  // 18
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A house loses heat faster on a colder day, even with the same insulation.', e: 'True. P = UAΔT: a bigger temperature difference between inside and outside drives a bigger heat flow.', h: 'ΔT is larger.' },
    uz: { p: 'Uy hatto bir xil izolyatsiya bilan ham sovuqroq kunda tezroq issiqlik yoʻqotadi.', e: 'Toʻgʻri. P = UAΔT: ichkari va tashqari orasidagi kattaroq harorat farqi kattaroq issiqlik oqimini haydaydi.', h: 'ΔT kattaroq.' },
  },
  // 19
  {
    t: 'num', a: 240, u: 'W', d: 2,
    en: { p: 'The wall that loses 120 W at a 20 K difference now faces a 40 K difference. What is its heat loss?', s: ['P ∝ ΔT', 'P = 120 × 2', '= 240 W'], e: 'Double the temperature difference, double the heat flow.', h: 'P ∝ ΔT.' },
    uz: { p: '20 K farqda 120 W yoʻqotadigan devor endi 40 K farqga duch keladi. Uning issiqlik yoʻqotishi qancha?', s: ['P ∝ ΔT', 'P = 120 × 2', '= 240 W'], e: 'Ikki baravar harorat farqi — ikki baravar issiqlik oqimi.', h: 'P ∝ ΔT.' },
  },
  // 20
  {
    t: 'num', a: 2, u: '°C/min', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a beaker of hot water cools from 80 °C to 60 °C in 10 minutes with no insulation. What is its average rate of cooling?', s: ['Rate = temperature drop / time', '= (80 − 60) / 10', '= 2 °C/min'], e: 'Repeating with different wrappings and comparing the rates shows which material insulates best.', h: 'Drop ÷ time.' },
    uz: { p: 'Amaliy: issiq suvli stakan izolyatsiyasiz 10 daqiqada 80 °C dan 60 °C gacha soviydi. Uning oʻrtacha sovish tezligi qancha?', s: ['Tezlik = harorat pasayishi / vaqt', '= (80 − 60) / 10', '= 2 °C/daq'], e: 'Turli oʻramlar bilan takrorlab, tezliklarni solishtirish qaysi material eng yaxshi izolyatsiya qilishini koʻrsatadi.', h: 'Pasayish ÷ vaqt.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to compare insulating materials fairly, which variables must you control?', o: ['The volume and starting temperature of the water, the beaker type, the thickness of material and whether there is a lid', 'Only the colour of the material', 'Only the room’s temperature', 'Nothing — just wrap and time'], e: 'Only the insulating material should change. Starting hotter, for example, would make the water cool faster regardless of the wrapping.', h: 'Change one thing only.' },
    uz: { p: 'Amaliy: izolyatsiya materiallarini adolatli solishtirish uchun qaysi oʻzgaruvchilarni nazorat qilish kerak?', o: ['Suv hajmi va boshlangʻich harorati, stakan turi, material qalinligi va qopqoq bor-yoʻqligi', 'Faqat material rangi', 'Faqat xona harorati', 'Hech narsa — shunchaki oʻrang va vaqtni oʻlchang'], e: 'Faqat izolyatsiya materiali oʻzgarishi kerak. Masalan, issiqroqdan boshlash oʻramdan qatʼi nazar suvni tezroq sovutardi.', h: 'Faqat bitta narsani oʻzgartiring.' },
  },
  // 22
  {
    t: 'num', a: 0.3, u: 'W/(m² K)', d: 3,
    en: { p: 'A 25 m² wall loses 150 W when the temperature difference is 20 K. What is its U-value?', s: ['U = P / (A ΔT)', '= 150 / (25 × 20)', '= 0.3 W/(m² K)'], e: 'Building inspectors check that new walls meet a maximum U-value.', h: 'Rearrange P = UAΔT.' },
    uz: { p: '25 m² devor harorat farqi 20 K boʻlganda 150 W yoʻqotadi. Uning U-qiymati qancha?', s: ['U = P / (A ΔT)', '= 150 / (25 × 20)', '= 0.3 W/(m² K)'], e: 'Qurilish nazoratchilari yangi devorlar maksimal U-qiymatga mos kelishini tekshiradi.', h: 'P = UAΔT ni ifodalang.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do fur and feathers keep animals warm?', o: ['They trap a layer of still air next to the skin, which is a poor conductor', 'They produce heat', 'They reflect all radiation', 'They conduct heat into the body'], e: 'Birds fluff up their feathers in cold weather to trap a thicker layer of air.', h: 'Trapped still air.' },
    uz: { p: 'Moʻyna va patlar hayvonlarni qanday iliq saqlaydi?', o: ['Ular teri yonida yomon oʻtkazgich boʻlgan harakatsiz havo qatlamini tutib qoladi', 'Ular issiqlik ishlab chiqaradi', 'Ular barcha nurlanishni qaytaradi', 'Ular issiqlikni tanaga oʻtkazadi'], e: 'Qushlar sovuq havoda qalinroq havo qatlamini tutib qolish uchun patlarini hurpaytiradi.', h: 'Tutib qolingan harakatsiz havo.' },
  },
  // 24
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Insulation keeps a house warm by producing heat.', e: 'False. Insulation produces no heat; it only slows down the rate at which heat escapes.', h: 'It slows heat loss.' },
    uz: { p: 'Izolyatsiya uyni issiqlik ishlab chiqarib iliq saqlaydi.', e: 'Notoʻgʻri. Izolyatsiya issiqlik ishlab chiqarmaydi; u faqat issiqlik chiqib ketish tezligini sekinlashtiradi.', h: 'U issiqlik yoʻqotishni sekinlashtiradi.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does cavity wall foam insulation work even though the cavity was already full of air?', o: ['The foam stops the air in the cavity circulating, so heat cannot be carried across by convection', 'Foam is a better conductor than air', 'The foam heats the wall', 'Air in a cavity is a good conductor'], e: 'Air in an open cavity rises on the warm side and falls on the cold side, carrying heat across. Foam traps it.', h: 'Stop the air moving.' },
    uz: { p: 'Nima uchun devor boʻshligʻi allaqachon havoga toʻla boʻlsa ham, koʻpikli izolyatsiya ishlaydi?', o: ['Koʻpik boʻshliqdagi havoning aylanishini toʻxtatadi, shuning uchun issiqlik konveksiya orqali oʻtkazila olmaydi', 'Koʻpik havodan yaxshiroq oʻtkazgich', 'Koʻpik devorni isitadi', 'Boʻshliqdagi havo yaxshi oʻtkazgich'], e: 'Ochiq boʻshliqdagi havo iliq tomonda koʻtarilib, sovuq tomonda tushadi va issiqlikni olib oʻtadi. Koʻpik uni tutib qoladi.', h: 'Havoni harakatdan toʻxtating.' },
  },
  // 26
  {
    t: 'num', a: 0.5, u: '', d: 2,
    en: { p: 'Adding loft insulation halves the roof’s U-value. By what factor does the heat loss through the roof change?', s: ['P = U A ΔT, so P ∝ U', 'Factor = 1/2', '= 0.5'], e: 'Halving U halves the heat lost through the roof for the same temperature difference.', h: 'P ∝ U.' },
    uz: { p: 'Tom osti izolyatsiyasini qoʻshish tomning U-qiymatini ikki baravar kamaytiradi. Tom orqali issiqlik yoʻqotish qanday koʻpaytuvchiga oʻzgaradi?', s: ['P = U A ΔT, demak P ∝ U', 'Koʻpaytuvchi = 1/2', '= 0.5'], e: 'U ni ikki baravar kamaytirish bir xil harorat farqida tom orqali yoʻqotiladigan issiqlikni ikki baravar kamaytiradi.', h: 'P ∝ U.' },
  },
]);

export const aInsulation: Lesson = {
  id: 'a-insulation',
  title: 'Insulation and U-values',
  tagline: 'Keeping heat where you want it',
  level: 2,
  hook: 'Two identical houses use the same heater, yet one stays cosy while the other is always cold. The difference is in the walls, windows and roof. How do engineers measure how well a house holds its heat?',
  teaser: 'Next time: what happens when hot and cold water are mixed.',
  concepts: [
    { heading: 'The U-value', body: 'The **U-value** of a wall, roof or window is the heat flow per square metre for each kelvin of temperature difference, in **W/(m² K)**. The rate of heat loss is **P = U A ΔT**. A **lower** U-value means **better** insulation.' },
    { heading: 'Comparing materials', body: 'Single glazing ≈ 5 W/(m² K); double glazing ≈ 2.8; an insulated wall ≈ 0.3. A 2 m² single-glazed window can lose more heat than a 20 m² insulated wall. The **R-value** is 1/U; R-values of layers add.' },
    { heading: 'How insulation works', body: 'Most insulators trap **still air**, a poor conductor, in small pockets so it cannot carry heat by **convection**. Foil reflects **radiation**. Draught-proofing stops warm air leaking out. A **vacuum flask** blocks all three.' },
    { heading: 'Saving energy', body: 'Heat loss grows with ΔT, so cold days cost more. Insulation reduces the power needed to keep a house warm; its **payback time** is cost ÷ yearly saving.' },
  ],
  formulas: [
    {
      name: 'Heat loss through a surface',
      expr: 'P = U A ΔT',
      vars: [
        { sym: 'P', meaning: 'rate of heat loss', unit: 'W' },
        { sym: 'U', meaning: 'U-value of the surface', unit: 'W/(m² K)' },
        { sym: 'A', meaning: 'area', unit: 'm²' },
        { sym: 'ΔT', meaning: 'temperature difference across it', unit: 'K' },
      ],
      note: 'R-value = 1/U. Payback time = cost ÷ yearly saving.',
    },
  ],
  visual: { kind: 'heating-curve', caption: 'Temperature against time as energy is supplied. In a house, insulation slows the rate at which this energy leaks back out.' },
  worked: {
    title: 'Upgrading a window',
    steps: ['Single glazing: P = 5.0 × 2.0 × 20 = 200 W', 'Double glazing: P = 2.8 × 2.0 × 20 = 112 W', 'Saving: 88 W', 'Over 24 hours: 0.088 kW × 24 h ≈ 2.1 kWh saved'],
  },
  objectives: ['Use P = UAΔT to calculate heat losses', 'Explain how insulation reduces conduction, convection and radiation', 'Compare insulation methods using U-values and payback times'],
  realWorld: 'In Uzbekistan’s cold winters and hot summers, well-insulated buildings use far less gas for heating and far less electricity for air conditioning.',
  questions: insQs.questions,
  review: ['P = UAΔT; lower U = better insulation.', 'Windows often lose more heat per m² than walls.', 'Insulators trap still air; foil reflects radiation.', 'Heat loss rises with ΔT; payback = cost ÷ saving.'],
};

export const aInsulationUz: LessonPack = {
  c: [
    ['U-qiymat', 'Devor, tom yoki derazaning **U-qiymati** — har bir kelvin harorat farqida har bir kvadrat metrga toʻgʻri keladigan issiqlik oqimi, **W/(m² K)** da. Issiqlik yoʻqotish tezligi **P = U A ΔT**. **Kichikroq** U-qiymat **yaxshiroq** izolyatsiyani bildiradi.'],
    ['Materiallarni solishtirish', 'Bir qavatli oyna ≈ 5 W/(m² K); ikki qavatli oyna ≈ 2.8; izolyatsiyalangan devor ≈ 0.3. 2 m² bir qavatli deraza 20 m² izolyatsiyalangan devordan koʻproq issiqlik yoʻqotishi mumkin. **R-qiymat** — 1/U; qatlamlarning R-qiymatlari qoʻshiladi.'],
    ['Izolyatsiya qanday ishlaydi', 'Koʻpchilik izolyatorlar yomon oʻtkazgich boʻlgan **harakatsiz havoni** kichik boʻshliqlarda tutib qoladi, shunda u issiqlikni **konveksiya** orqali olib keta olmaydi. Folga **nurlanishni** qaytaradi. Shamoldan himoya iliq havoning chiqib ketishini toʻxtatadi. **Termos** uchalasini toʻsadi.'],
    ['Energiyani tejash', 'Issiqlik yoʻqotish ΔT bilan oʻsadi, shuning uchun sovuq kunlar qimmatroq. Izolyatsiya uyni iliq saqlash uchun kerakli quvvatni kamaytiradi; uning **oʻzini oqlash muddati** — narx ÷ yillik tejash.'],
  ],
  f: [{ n: 'Sirt orqali issiqlik yoʻqotish', v: ['issiqlik yoʻqotish tezligi', 'sirtning U-qiymati', 'yuza', 'undagi harorat farqi'], note: 'R-qiymat = 1/U. Oʻzini oqlash muddati = narx ÷ yillik tejash.' }],
  cap: 'Energiya berilganda haroratning vaqtga bogʻliqligi. Uyda izolyatsiya bu energiyaning qaytib sizib chiqish tezligini sekinlashtiradi.',
  w: { t: 'Derazani yangilash', s: ['Bir qavatli oyna: P = 5.0 × 2.0 × 20 = 200 W', 'Ikki qavatli oyna: P = 2.8 × 2.0 × 20 = 112 W', 'Tejash: 88 W', '24 soat davomida: 0.088 kW × 24 soat ≈ 2.1 kWh tejaldi'] },
  obj: ['Issiqlik yoʻqotishlarini hisoblash uchun P = UAΔT dan foydalanish', 'Izolyatsiya oʻtkazuvchanlik, konveksiya va nurlanishni qanday kamaytirishini tushuntirish', 'Izolyatsiya usullarini U-qiymatlar va oʻzini oqlash muddatlari orqali solishtirish'],
  rw: 'Oʻzbekistonning sovuq qishi va issiq yozida yaxshi izolyatsiyalangan binolar isitish uchun ancha kam gaz va konditsioner uchun ancha kam elektr sarflaydi.',
  r: ['P = UAΔT; kichikroq U = yaxshiroq izolyatsiya.', 'Derazalar koʻpincha m² ga devorlardan koʻproq issiqlik yoʻqotadi.', 'Izolyatorlar harakatsiz havoni tutib qoladi; folga nurlanishni qaytaradi.', 'Issiqlik yoʻqotish ΔT bilan oʻsadi; oʻzini oqlash = narx ÷ tejash.'],
  hk: 'Ikki bir xil uy bir xil isitgichdan foydalanadi, lekin biri doim shinam, ikkinchisi doim sovuq. Farq devorlar, derazalar va tomda. Muhandislar uyning issiqlikni qanchalik yaxshi saqlashini qanday oʻlchaydi?',
  tz: 'Keyingi safar: issiq va sovuq suv aralashtirilganda nima sodir boʻladi.',
  q: insQs.uz,
};

// ─────────────────────────────── The Method of Mixtures ───────────────────────────────

const mixQs = bank('a-mixtures', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'When hot and cold water are mixed in an insulated container, what principle lets you find the final temperature?', o: ['The energy lost by the hot water equals the energy gained by the cold water', 'The temperatures simply add', 'The final temperature always equals the colder one', 'The masses add to give the temperature'], e: 'Energy is conserved: whatever the hot water gives up, the cold water takes in, until both reach the same temperature.', h: 'Energy is conserved.' },
    uz: { p: 'Issiq va sovuq suv izolyatsiyalangan idishda aralashtirilganda qaysi prinsip oxirgi haroratni topishga imkon beradi?', o: ['Issiq suv yoʻqotgan energiya sovuq suv olgan energiyaga teng', 'Haroratlar shunchaki qoʻshiladi', 'Oxirgi harorat doim sovuqroqqa teng', 'Massalar qoʻshilib haroratni beradi'], e: 'Energiya saqlanadi: issiq suv nimani bersa, sovuq suv shuni oladi, toki ikkalasi bir xil haroratga yetguncha.', h: 'Energiya saqlanadi.' },
  },
  // 2
  {
    t: 'num', a: 44, u: '°C', d: 2,
    en: { p: '0.20 kg of water at 80 °C is mixed with 0.30 kg of water at 20 °C. What is the final temperature, assuming no heat loss?', s: ['0.20 × c × (80 − T) = 0.30 × c × (T − 20)', '16 − 0.20T = 0.30T − 6, so 0.50T = 22', 'T = 44 °C'], e: 'Because both are water, c cancels: the final temperature is a mass-weighted average.', h: 'Energy lost = energy gained.' },
    uz: { p: '80 °C dagi 0.20 kg suv 20 °C dagi 0.30 kg suv bilan aralashtiriladi. Issiqlik yoʻqotilmaydi deb hisoblab, oxirgi harorat qancha?', s: ['0.20 × c × (80 − T) = 0.30 × c × (T − 20)', '16 − 0.20T = 0.30T − 6, demak 0.50T = 22', 'T = 44 °C'], e: 'Ikkalasi ham suv boʻlgani uchun c qisqaradi: oxirgi harorat massalar boʻyicha tortilgan oʻrtacha.', h: 'Yoʻqotilgan energiya = olingan energiya.' },
  },
  // 3
  {
    t: 'num', a: 40, u: '°C', d: 1,
    en: { p: '1.0 kg of water at 60 °C is mixed with 1.0 kg of water at 20 °C. What is the final temperature?', s: ['Equal masses of the same substance', 'T = (60 + 20) / 2', '= 40 °C'], e: 'With equal masses of water the final temperature is simply the average.', h: 'Equal masses: the average.' },
    uz: { p: '60 °C dagi 1.0 kg suv 20 °C dagi 1.0 kg suv bilan aralashtiriladi. Oxirgi harorat qancha?', s: ['Bir xil moddaning teng massalari', 'T = (60 + 20) / 2', '= 40 °C'], e: 'Teng massali suvda oxirgi harorat shunchaki oʻrtacha.', h: 'Teng massalar: oʻrtacha.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Without heat loss or a change of state, the final temperature of a mixture is always between the two starting temperatures.', e: 'True. The hot part cools and the cold part warms until they meet in the middle somewhere.', h: 'They meet in between.' },
    uz: { p: 'Issiqlik yoʻqotish yoki agregat holat oʻzgarishi boʻlmasa, aralashmaning oxirgi harorati doim ikki boshlangʻich harorat orasida boʻladi.', e: 'Toʻgʻri. Issiq qism soviydi, sovuq qism isiydi va ular orada qayerdadir uchrashadi.', h: 'Ular orada uchrashadi.' },
  },
  // 5
  {
    t: 'num', a: 35.1, u: '°C', d: 3, tol: 0.02,
    en: { p: 'A 0.50 kg copper block at 100 °C (c = 390 J/kg K) is dropped into 0.20 kg of water at 20 °C (c = 4200 J/kg K). What is the final temperature?', s: ['0.50 × 390 × (100 − T) = 0.20 × 4200 × (T − 20)', '19 500 − 195T = 840T − 16 800, so 1035T = 36 300', 'T ≈ 35.1 °C'], e: 'Water’s high specific heat capacity means the hot copper only warms it by about 15 K.', h: 'Write energy lost = energy gained, then solve for T.' },
    uz: { p: '100 °C dagi 0.50 kg mis blok (c = 390 J/kg K) 20 °C dagi 0.20 kg suvga (c = 4200 J/kg K) tashlanadi. Oxirgi harorat qancha?', s: ['0.50 × 390 × (100 − T) = 0.20 × 4200 × (T − 20)', '19 500 − 195T = 840T − 16 800, demak 1035T = 36 300', 'T ≈ 35.1 °C'], e: 'Suvning yuqori solishtirma issiqlik sigʻimi issiq mis uni atigi taxminan 15 K ga isitishini bildiradi.', h: 'Yoʻqotilgan energiya = olingan energiya deb yozing, soʻng T ni toping.' },
  },
  // 6
  {
    t: 'num', a: 350, u: 'J/(kg K)', d: 3,
    en: { p: 'A 0.50 kg metal block at 90 °C is placed in 0.25 kg of water at 20 °C. The final temperature is 30 °C. What is the metal’s specific heat capacity? (c_water = 4200 J/kg K)', s: ['Energy gained by water = 0.25 × 4200 × 10 = 10 500 J', 'Energy lost by metal = 0.50 × c × 60 = 30c', 'c = 10 500 / 30 = 350 J/(kg K)'], e: 'This is the method of mixtures for measuring a specific heat capacity.', h: 'Set the two energies equal.' },
    uz: { p: '90 °C dagi 0.50 kg metall blok 20 °C dagi 0.25 kg suvga qoʻyiladi. Oxirgi harorat 30 °C. Metallning solishtirma issiqlik sigʻimi qancha? (c_suv = 4200 J/kg K)', s: ['Suv olgan energiya = 0.25 × 4200 × 10 = 10 500 J', 'Metall yoʻqotgan energiya = 0.50 × c × 60 = 30c', 'c = 10 500 / 30 = 350 J/(kg K)'], e: 'Bu solishtirma issiqlik sigʻimini oʻlchash uchun aralashmalar usuli.', h: 'Ikki energiyani tenglang.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a real experiment, the final temperature of a mixture is slightly lower than calculated. Why?', o: ['Some energy is lost to the container and the surroundings', 'Water gains energy from nowhere', 'The thermometer adds heat', 'The calculation always overestimates for no reason'], e: 'The calculation assumes a perfectly insulated system. Lids, insulation and quick transfers reduce the loss.', h: 'Where else does the energy go?' },
    uz: { p: 'Haqiqiy tajribada aralashmaning oxirgi harorati hisoblanganidan biroz past. Nima uchun?', o: ['Energiyaning bir qismi idish va atrofga yoʻqoladi', 'Suv yoʻqdan energiya oladi', 'Termometr issiqlik qoʻshadi', 'Hisob hech qanday sababsiz doim oshirib koʻrsatadi'], e: 'Hisob mukammal izolyatsiyalangan tizimni nazarda tutadi. Qopqoqlar, izolyatsiya va tez koʻchirish yoʻqotishni kamaytiradi.', h: 'Energiya yana qayerga ketadi?' },
  },
  // 8
  {
    t: 'num', a: 6680, u: 'J', d: 2,
    en: { p: 'How much energy is needed to melt 0.020 kg of ice at 0 °C? (L = 3.34 × 10⁵ J/kg)', s: ['Q = m L', '= 0.020 × 3.34 × 10⁵', '= 6680 J'], e: 'Melting ice absorbs a lot of energy without warming, which is why ice cools drinks so well.', h: 'Q = mL.' },
    uz: { p: '0 °C dagi 0.020 kg muzni eritish uchun qancha energiya kerak? (L = 3.34 × 10⁵ J/kg)', s: ['Q = m L', '= 0.020 × 3.34 × 10⁵', '= 6680 J'], e: 'Eriyotgan muz isimasdan koʻp energiya yutadi, shuning uchun muz ichimliklarni juda yaxshi sovutadi.', h: 'Q = mL.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each symbol in a mixtures calculation with its meaning.', pairs: [['m', 'mass of each part'], ['c', 'specific heat capacity'], ['ΔT', 'change in temperature of each part'], ['L', 'specific latent heat, for a change of state']], e: 'Energy for a temperature change is mcΔT; for a change of state it is mL.', h: 'mcΔT and mL.' },
    uz: { p: 'Aralashmalar hisobidagi har bir belgini maʼnosi bilan moslang.', pairs: [['m', 'har bir qism massasi'], ['c', 'solishtirma issiqlik sigʻimi'], ['ΔT', 'har bir qism haroratining oʻzgarishi'], ['L', 'agregat holat oʻzgarishi uchun solishtirma yashirin issiqlik']], e: 'Harorat oʻzgarishi uchun energiya mcΔT; agregat holat oʻzgarishi uchun mL.', h: 'mcΔT va mL.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student mixes 0.20 kg of water at 80 °C with 0.30 kg at 20 °C. Which line is wrong?', lines: ['The hot water cools and the cold water warms', 'The final temperature is the average: (80 + 20) / 2 = 50 °C', 'There is more cold water, so the answer should be nearer 20 °C', 'Energy lost by the hot water equals energy gained by the cold water'], e: 'A simple average only works for EQUAL masses. With more cold water, the answer is 44 °C, nearer to 20 °C.', h: 'Are the masses equal?' },
    uz: { p: 'Oʻquvchi 80 °C dagi 0.20 kg suvni 20 °C dagi 0.30 kg suv bilan aralashtiradi. Qaysi qator notoʻgʻri?', lines: ['Issiq suv soviydi, sovuq suv isiydi', 'Oxirgi harorat — oʻrtacha: (80 + 20) / 2 = 50 °C', 'Sovuq suv koʻproq, shuning uchun javob 20 °C ga yaqinroq boʻlishi kerak', 'Issiq suv yoʻqotgan energiya sovuq suv olgan energiyaga teng'], e: 'Oddiy oʻrtacha faqat TENG massalar uchun ishlaydi. Sovuq suv koʻproq boʻlganda javob 44 °C, 20 °C ga yaqinroq.', h: 'Massalar tengmi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of the method of mixtures for finding a metal’s specific heat capacity in order.', items: ['Heat the metal block in boiling water to a known temperature', 'Measure the mass and starting temperature of cold water in an insulated cup', 'Quickly transfer the block into the water', 'Stir and record the highest steady temperature', 'Set energy lost by the metal equal to energy gained by the water and solve for c'], e: 'Transferring quickly and insulating the cup reduce heat losses.', h: 'Heat, measure, transfer, stir, calculate.' },
    uz: { p: 'Metallning solishtirma issiqlik sigʻimini topish uchun aralashmalar usuli bosqichlarini tartiblang.', items: ['Metall blokni qaynayotgan suvda maʼlum haroratgacha qizdirish', 'Izolyatsiyalangan stakandagi sovuq suvning massasi va boshlangʻich haroratini oʻlchash', 'Blokni tezda suvga koʻchirish', 'Aralashtirib, eng yuqori barqaror haroratni yozib olish', 'Metall yoʻqotgan energiyani suv olgan energiyaga tenglab, c ni topish'], e: 'Tez koʻchirish va stakanni izolyatsiya qilish issiqlik yoʻqotishlarini kamaytiradi.', h: 'Qizdirish, oʻlchash, koʻchirish, aralashtirish, hisoblash.' },
  },
  // 12
  {
    t: 'fill', a: 50, u: '°C', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Mixing 2.0 kg of water at 70 °C with 2.0 kg of water at 30 °C gives a final temperature of ___ °C.', e: 'Equal masses of water: the average of 70 and 30 is 50 °C.', h: 'Equal masses.' },
    uz: { p: 'Gapni toʻldiring.', sen: '70 °C dagi 2.0 kg suvni 30 °C dagi 2.0 kg suv bilan aralashtirish ___ °C oxirgi harorat beradi.', e: 'Teng massali suv: 70 va 30 ning oʻrtachasi 50 °C.', h: 'Teng massalar.' },
  },
  // 13
  {
    t: 'num', a: 1.5, u: '', d: 3,
    en: { p: 'You want a 40 °C bath using hot water at 60 °C and cold water at 10 °C. What should the ratio of hot to cold mass be?', s: ['m_hot × (60 − 40) = m_cold × (40 − 10)', 'm_hot / m_cold = 30 / 20', '= 1.5'], e: 'One and a half times as much hot water as cold.', h: 'Energy balance, then a ratio.' },
    uz: { p: '60 °C dagi issiq suv va 10 °C dagi sovuq suvdan foydalanib 40 °C li vanna olmoqchisiz. Issiq va sovuq massalar nisbati qancha boʻlishi kerak?', s: ['m_issiq × (60 − 40) = m_sovuq × (40 − 10)', 'm_issiq / m_sovuq = 30 / 20', '= 1.5'], e: 'Sovuq suvdan bir yarim baravar koʻp issiq suv.', h: 'Energiya balansi, soʻng nisbat.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why should a mixture be stirred before reading its temperature?', o: ['So the temperature is the same throughout and the thermometer reads the true final value', 'To add energy', 'To cool it down', 'To make it evaporate'], e: 'Without stirring, hot and cold layers form, and the reading depends on where the thermometer is.', h: 'Even temperature.' },
    uz: { p: 'Nima uchun aralashmaning haroratini oʻqishdan oldin uni aralashtirish kerak?', o: ['Harorat hamma joyda bir xil boʻlishi va termometr haqiqiy oxirgi qiymatni koʻrsatishi uchun', 'Energiya qoʻshish uchun', 'Uni sovutish uchun', 'Uni bugʻlantirish uchun'], e: 'Aralashtirmasdan issiq va sovuq qatlamlar hosil boʻladi va koʻrsatkich termometr qayerdaligiga bogʻliq boʻladi.', h: 'Bir xil harorat.' },
  },
  // 15
  {
    t: 'num', a: 0.2, u: 'kg', d: 3,
    en: { p: 'How much cold water at 15 °C must be added to 0.10 kg of water at 90 °C to give a final temperature of 40 °C?', s: ['0.10 × (90 − 40) = m × (40 − 15)', '5.0 = 25 m', 'm = 0.2 kg'], e: 'Twice as much cold water as hot, because the cold water has to change by half as many degrees.', h: 'Balance the energies.' },
    uz: { p: '40 °C oxirgi harorat olish uchun 90 °C dagi 0.10 kg suvga 15 °C dagi qancha sovuq suv qoʻshish kerak?', s: ['0.10 × (90 − 40) = m × (40 − 15)', '5.0 = 25 m', 'm = 0.2 kg'], e: 'Issiqdan ikki baravar koʻp sovuq suv, chunki sovuq suv yarim baravar kam gradusga oʻzgarishi kerak.', h: 'Energiyalarni muvozanatlang.' },
  },
  // 16
  {
    t: 'num', a: 30240, u: 'J', d: 2, tol: 0.01,
    en: { p: 'In the 44 °C mixture, how much energy did the 0.20 kg of hot water (starting at 80 °C) lose? (c = 4200 J/kg K)', s: ['Q = m c ΔT', '= 0.20 × 4200 × (80 − 44)', '= 30 240 J'], e: 'The cold water gained exactly the same: 0.30 × 4200 × 24 = 30 240 J.', h: 'Q = mcΔT.' },
    uz: { p: '44 °C li aralashmada 0.20 kg issiq suv (80 °C dan boshlangan) qancha energiya yoʻqotdi? (c = 4200 J/kg K)', s: ['Q = m c ΔT', '= 0.20 × 4200 × (80 − 44)', '= 30 240 J'], e: 'Sovuq suv aynan xuddi shuncha oldi: 0.30 × 4200 × 24 = 30 240 J.', h: 'Q = mcΔT.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is water used to carry heat in central heating systems?', o: ['Its high specific heat capacity means each kilogram carries a lot of energy for a small temperature change', 'It is a good electrical conductor', 'It boils easily', 'It has a low specific heat capacity'], e: 'Water stores about 4200 J per kilogram for each degree — far more than most substances.', h: 'High specific heat capacity.' },
    uz: { p: 'Nima uchun markaziy isitish tizimlarida issiqlikni tashish uchun suv ishlatiladi?', o: ['Uning yuqori solishtirma issiqlik sigʻimi har bir kilogramm kichik harorat oʻzgarishida koʻp energiya tashishini bildiradi', 'U yaxshi elektr oʻtkazgich', 'U oson qaynaydi', 'Uning solishtirma issiqlik sigʻimi kichik'], e: 'Suv har bir gradus uchun kilogrammiga taxminan 4200 J saqlaydi — koʻpchilik moddalardan ancha koʻp.', h: 'Yuqori solishtirma issiqlik sigʻimi.' },
  },
  // 18
  {
    t: 'num', a: 25200, u: 'J', d: 2,
    en: { p: 'How much energy must be removed to cool 0.30 kg of a drink (treat as water) from 25 °C to 5 °C? (c = 4200 J/kg K)', s: ['Q = m c ΔT', '= 0.30 × 4200 × 20', '= 25 200 J'], e: 'This energy can be taken by melting ice.', h: 'Q = mcΔT.' },
    uz: { p: '0.30 kg ichimlikni (suv deb hisoblang) 25 °C dan 5 °C gacha sovutish uchun qancha energiya olib tashlanishi kerak? (c = 4200 J/kg K)', s: ['Q = m c ΔT', '= 0.30 × 4200 × 20', '= 25 200 J'], e: 'Bu energiyani eriyotgan muz olishi mumkin.', h: 'Q = mcΔT.' },
  },
  // 19
  {
    t: 'num', a: 0.075, u: 'kg', d: 3, tol: 0.03,
    en: { p: 'Roughly what mass of ice at 0 °C would remove that 25 200 J just by melting? (L = 3.34 × 10⁵ J/kg; ignore warming the meltwater)', s: ['m = Q / L', '= 25 200 / 3.34 × 10⁵', '≈ 0.075 kg'], e: 'About 75 g of ice — a few cubes. In reality slightly more is needed, because the meltwater also has to warm up.', h: 'm = Q / L.' },
    uz: { p: '0 °C dagi qancha massali muz faqat erish orqali oʻsha 25 200 J ni olib tashlaydi? (L = 3.34 × 10⁵ J/kg; erigan suvning isishini hisobga olmang)', s: ['m = Q / L', '= 25 200 / 3.34 × 10⁵', '≈ 0.075 kg'], e: 'Taxminan 75 g muz — bir nechta kubik. Aslida biroz koʻproq kerak, chunki erigan suv ham isishi kerak.', h: 'm = Q / L.' },
  },
  // 20
  {
    t: 'num', a: 300, u: 'J/(kg K)', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a 0.20 kg metal block from boiling water (100 °C) is put into 0.10 kg of water at 20 °C in an insulated cup. The temperature rises to 30 °C. What is the metal’s specific heat capacity? (c_water = 4200 J/kg K)', s: ['Energy gained by water = 0.10 × 4200 × 10 = 4200 J', 'Energy lost by metal = 0.20 × c × 70 = 14c', 'c = 4200 / 14 = 300 J/(kg K)'], e: 'Any heat lost to the surroundings makes the measured value too low, so insulation and quick transfer matter.', h: 'Energy lost by metal = energy gained by water.' },
    uz: { p: 'Amaliy: qaynayotgan suvdan (100 °C) olingan 0.20 kg metall blok izolyatsiyalangan stakandagi 20 °C dagi 0.10 kg suvga qoʻyiladi. Harorat 30 °C gacha koʻtariladi. Metallning solishtirma issiqlik sigʻimi qancha? (c_suv = 4200 J/kg K)', s: ['Suv olgan energiya = 0.10 × 4200 × 10 = 4200 J', 'Metall yoʻqotgan energiya = 0.20 × c × 70 = 14c', 'c = 4200 / 14 = 300 J/(kg K)'], e: 'Atrofga yoʻqotilgan har qanday issiqlik oʻlchangan qiymatni juda kichik qiladi, shuning uchun izolyatsiya va tez koʻchirish muhim.', h: 'Metall yoʻqotgan energiya = suv olgan energiya.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should the hot metal be transferred into the water as quickly as possible?', o: ['So it loses as little heat as possible to the air on the way, keeping its starting temperature known', 'To make a splash', 'To cool the water', 'Because the metal will melt'], e: 'Heat lost during the transfer is not counted in the calculation, so it would make the measured c too small.', h: 'Minimise unmeasured losses.' },
    uz: { p: 'Amaliy: nima uchun issiq metall suvga iloji boricha tez koʻchirilishi kerak?', o: ['Yoʻlda havoga iloji boricha kam issiqlik yoʻqotishi va uning boshlangʻich harorati maʼlum qolishi uchun', 'Chayqalish hosil qilish uchun', 'Suvni sovutish uchun', 'Chunki metall eriydi'], e: 'Koʻchirish paytida yoʻqotilgan issiqlik hisobga kirmaydi, shuning uchun u oʻlchangan c ni juda kichik qilardi.', h: 'Oʻlchanmagan yoʻqotishlarni kamaytiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The specific heat capacity of water is about 4200 J/(kg K).', e: 'True. It takes about 4200 J to warm 1 kg of water by 1 K.', h: 'A value to remember.' },
    uz: { p: 'Suvning solishtirma issiqlik sigʻimi taxminan 4200 J/(kg K).', e: 'Toʻgʻri. 1 kg suvni 1 K ga isitish uchun taxminan 4200 J kerak.', h: 'Eslab qolish kerak boʻlgan qiymat.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A small iron nail and a large iron block are both at 200 °C. Each is dropped into an identical beaker of cold water. Which warms its water more?', o: ['The block, because its larger mass stores far more energy at the same temperature', 'The nail, because it is hotter', 'They warm the water equally', 'Neither warms the water'], e: 'Temperature is not the same as energy. The energy stored depends on mass × c × temperature difference.', h: 'Same temperature, different energy.' },
    uz: { p: 'Kichik temir mix va katta temir blok ikkalasi 200 °C da. Har biri bir xil sovuq suvli stakanga tashlanadi. Qaysi biri oʻz suvini koʻproq isitadi?', o: ['Blok, chunki uning kattaroq massasi bir xil haroratda ancha koʻp energiya saqlaydi', 'Mix, chunki u issiqroq', 'Ular suvni teng isitadi', 'Hech biri suvni isitmaydi'], e: 'Harorat energiya bilan bir xil emas. Saqlangan energiya massa × c × harorat farqiga bogʻliq.', h: 'Bir xil harorat, turli energiya.' },
  },
  // 24
  {
    t: 'num', a: 39.4, u: '°C', d: 3, tol: 0.02,
    en: { p: '0.50 kg of oil (c = 2000 J/kg K) at 80 °C is in thermal contact, through a thin metal wall, with 0.50 kg of water (c = 4200 J/kg K) at 20 °C. What common temperature do they reach?', s: ['0.50 × 2000 × (80 − T) = 0.50 × 4200 × (T − 20)', '80 000 − 1000T = 2100T − 42 000, so 3100T = 122 000', 'T ≈ 39.4 °C'], e: 'With equal masses, the substance with the larger c (water) changes temperature less, so the result is nearer to 20 °C.', h: 'Different c values.' },
    uz: { p: '80 °C dagi 0.50 kg moy (c = 2000 J/kg K) yupqa metall devor orqali 20 °C dagi 0.50 kg suv (c = 4200 J/kg K) bilan issiqlik aloqasida. Ular qanday umumiy haroratga yetadi?', s: ['0.50 × 2000 × (80 − T) = 0.50 × 4200 × (T − 20)', '80 000 − 1000T = 2100T − 42 000, demak 3100T = 122 000', 'T ≈ 39.4 °C'], e: 'Teng massalarda c i kattaroq modda (suv) haroratini kamroq oʻzgartiradi, shuning uchun natija 20 °C ga yaqinroq.', h: 'Turli c qiymatlari.' },
  },
  // 25
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'When hot and cold water are mixed, heat flows from the cold water to the hot water.', e: 'False. Heat always flows spontaneously from hotter to colder, until the temperatures are equal.', h: 'Hot to cold.' },
    uz: { p: 'Issiq va sovuq suv aralashtirilganda issiqlik sovuq suvdan issiq suvga oqadi.', e: 'Notoʻgʻri. Issiqlik doim oʻz-oʻzidan issiqroqdan sovuqroqqa, haroratlar tenglashguncha oqadi.', h: 'Issiqdan sovuqqa.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does adding ice cool a drink much more than adding the same mass of ice-cold water at 0 °C?', o: ['The ice must absorb its latent heat to melt before its meltwater can warm, taking far more energy from the drink', 'Ice is colder than 0 °C water by definition', 'Water at 0 °C cannot absorb energy', 'Ice reflects heat'], e: 'Melting 1 kg of ice takes 334 000 J — as much as warming that water by about 80 K.', h: 'Latent heat.' },
    uz: { p: 'Nima uchun muz qoʻshish ichimlikni xuddi shunday massali 0 °C dagi muzdek suv qoʻshishdan ancha koʻp sovutadi?', o: ['Muz erigan suvi isiy boshlashidan oldin erish uchun yashirin issiqligini yutishi kerak, bu ichimlikdan ancha koʻp energiya oladi', 'Taʼrifga koʻra muz 0 °C suvdan sovuqroq', '0 °C dagi suv energiya yuta olmaydi', 'Muz issiqlikni qaytaradi'], e: '1 kg muzni eritish 334 000 J oladi — bu suvni taxminan 80 K ga isitish bilan barobar.', h: 'Yashirin issiqlik.' },
  },
]);

export const aMixtures: Lesson = {
  id: 'a-mixtures',
  title: 'The Method of Mixtures',
  tagline: 'Energy lost equals energy gained',
  level: 2,
  hook: 'Pour a kettle of boiling water into a bath of cold water and you can predict the final temperature to within a degree — without a thermometer. How?',
  teaser: 'Next time: why a gas pushes harder when you squeeze it.',
  concepts: [
    { heading: 'Energy conservation', body: 'When hot and cold objects reach the same temperature in an insulated system, **energy lost by the hot = energy gained by the cold**. Each side is **m c ΔT**, so **m₁ c₁ ΔT₁ = m₂ c₂ ΔT₂**.' },
    { heading: 'Mixing water', body: 'For water with water, c cancels and the final temperature is a **mass-weighted average**: 0.20 kg at 80 °C and 0.30 kg at 20 °C give 44 °C. Equal masses give the simple average.' },
    { heading: 'Measuring c', body: 'Drop a hot metal block of known mass and temperature into water, record the final temperature, and solve the energy balance for the metal’s **c**. Heat losses make the answer too low, so insulate and transfer quickly.' },
    { heading: 'With changes of state', body: 'Melting ice also absorbs **latent heat, mL**, before its water warms. That is why ice cools a drink so much better than cold water.' },
  ],
  formulas: [
    {
      name: 'Energy balance in a mixture',
      expr: 'm₁ c₁ ΔT₁ = m₂ c₂ ΔT₂',
      vars: [
        { sym: 'm₁, m₂', meaning: 'masses of the hot and cold parts', unit: 'kg' },
        { sym: 'c₁, c₂', meaning: 'specific heat capacities', unit: 'J/(kg K)' },
        { sym: 'ΔT₁, ΔT₂', meaning: 'temperature fall of the hot part and rise of the cold part', unit: 'K' },
      ],
      note: 'Add mL for any melting or boiling. c of water ≈ 4200 J/(kg K).',
    },
  ],
  visual: { kind: 'heating-curve', caption: 'Temperature against energy supplied. Each kilogram needs mcΔT to warm, plus mL at a change of state — the same energies balance in a mixture.' },
  worked: {
    title: 'A copper block in water',
    steps: ['Copper: 0.50 kg, c = 390 J/(kg K), 100 °C; water: 0.20 kg, c = 4200, 20 °C', '0.50 × 390 × (100 − T) = 0.20 × 4200 × (T − 20)', '19 500 − 195T = 840T − 16 800, so T ≈ 35.1 °C', 'The hot copper warms the water by only about 15 K'],
  },
  objectives: ['Apply conservation of energy to mixtures', 'Calculate final temperatures and unknown specific heat capacities', 'Include latent heat and explain sources of error in mixtures experiments'],
  realWorld: 'Power stations and car engines use cooling water whose flow rate is calculated with exactly this energy balance, so the water carries away the right amount of waste heat.',
  questions: mixQs.questions,
  review: ['Energy lost by hot = energy gained by cold.', 'm₁c₁ΔT₁ = m₂c₂ΔT₂.', 'Water with water: a mass-weighted average.', 'Include mL for melting; heat losses lower the final temperature.'],
};

export const aMixturesUz: LessonPack = {
  c: [
    ['Energiyaning saqlanishi', 'Izolyatsiyalangan tizimda issiq va sovuq jismlar bir xil haroratga yetganda **issiq yoʻqotgan energiya = sovuq olgan energiya**. Har bir tomon **m c ΔT**, shuning uchun **m₁ c₁ ΔT₁ = m₂ c₂ ΔT₂**.'],
    ['Suvni aralashtirish', 'Suv bilan suv uchun c qisqaradi va oxirgi harorat — **massalar boʻyicha tortilgan oʻrtacha**: 80 °C dagi 0.20 kg va 20 °C dagi 0.30 kg 44 °C beradi. Teng massalar oddiy oʻrtachani beradi.'],
    ['c ni oʻlchash', 'Massasi va harorati maʼlum issiq metall blokni suvga tashlang, oxirgi haroratni yozib oling va metallning **c** si uchun energiya balansini yeching. Issiqlik yoʻqotishlari javobni juda kichik qiladi, shuning uchun izolyatsiya qiling va tez koʻchiring.'],
    ['Agregat holat oʻzgarishi bilan', 'Eriyotgan muz uning suvi isishidan oldin **yashirin issiqlik mL** ni ham yutadi. Shuning uchun muz ichimlikni sovuq suvdan ancha yaxshi sovutadi.'],
  ],
  f: [{ n: 'Aralashmadagi energiya balansi', v: ['issiq va sovuq qismlar massalari', 'solishtirma issiqlik sigʻimlari', 'issiq qism haroratining pasayishi va sovuq qismning ortishi'], note: 'Har qanday erish yoki qaynash uchun mL ni qoʻshing. Suvning c si ≈ 4200 J/(kg K).' }],
  cap: 'Haroratning berilgan energiyaga bogʻliqligi. Har bir kilogramm isish uchun mcΔT ni, agregat holat oʻzgarishida esa mL ni talab qiladi — aralashmada xuddi shu energiyalar muvozanatlashadi.',
  w: { t: 'Suvdagi mis blok', s: ['Mis: 0.50 kg, c = 390 J/(kg K), 100 °C; suv: 0.20 kg, c = 4200, 20 °C', '0.50 × 390 × (100 − T) = 0.20 × 4200 × (T − 20)', '19 500 − 195T = 840T − 16 800, demak T ≈ 35.1 °C', 'Issiq mis suvni atigi taxminan 15 K ga isitadi'] },
  obj: ['Energiyaning saqlanishini aralashmalarga qoʻllash', 'Oxirgi haroratlar va nomaʼlum solishtirma issiqlik sigʻimlarini hisoblash', 'Yashirin issiqlikni hisobga olish va aralashmalar tajribalaridagi xato manbalarini tushuntirish'],
  rw: 'Elektr stansiyalari va avtomobil dvigatellari sovutish suvidan foydalanadi, uning oqim tezligi aynan shu energiya balansi bilan hisoblanadi, shunda suv chiqindi issiqlikning kerakli miqdorini olib ketadi.',
  r: ['Issiq yoʻqotgan energiya = sovuq olgan energiya.', 'm₁c₁ΔT₁ = m₂c₂ΔT₂.', 'Suv bilan suv: massalar boʻyicha tortilgan oʻrtacha.', 'Erish uchun mL ni qoʻshing; issiqlik yoʻqotishlari oxirgi haroratni pasaytiradi.'],
  hk: 'Choynakdagi qaynoq suvni sovuq suvli vannaga quying — oxirgi haroratni termometrsiz bir gradus aniqlikda bashorat qilishingiz mumkin. Qanday qilib?',
  tz: 'Keyingi safar: nima uchun gazni siqqanda u kuchliroq bosadi.',
  q: mixQs.uz,
};

export const NEW_ADV_1 = [
  { unitId: 'advanced-u2', lesson: aThermalExpansion, uz: aThermalExpansionUz, title: 'Issiqlikdan kengayish', tagline: 'Nima uchun koʻpriklarda tirqishlar bor', prediction: { en: 'A long steel bridge is measured on a cold winter morning and again on a hot summer afternoon. Do you think its length changes?', uz: 'Uzun poʻlat koʻprik sovuq qish ertalabi va issiq yoz tushdan keyin oʻlchanadi. Sizningcha, uning uzunligi oʻzgaradimi?' } },
  { unitId: 'advanced-u2', lesson: aInsulation, uz: aInsulationUz, title: 'Izolyatsiya va U-qiymatlar', tagline: 'Issiqlikni kerakli joyda saqlash', prediction: { en: 'Do you think a house loses more heat through one large wall or through one small single-glazed window?', uz: 'Sizningcha, uy koʻproq issiqlikni bitta katta devor orqali yoʻqotadimi yoki bitta kichik bir qavatli oynali deraza orqalimi?' } },
  { unitId: 'advanced-u2', lesson: aMixtures, uz: aMixturesUz, title: 'Aralashmalar usuli', tagline: 'Yoʻqotilgan energiya olingan energiyaga teng', prediction: { en: 'You mix a small amount of hot water with a larger amount of cold water. Do you think the final temperature is exactly halfway between, or nearer one of them?', uz: 'Oz miqdordagi issiq suvni koʻproq sovuq suv bilan aralashtirasiz. Sizningcha, oxirgi harorat aynan oʻrtadami yoki ulardan biriga yaqinroqmi?' } },
];
