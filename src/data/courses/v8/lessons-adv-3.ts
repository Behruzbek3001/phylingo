import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 3 (unit “Fluids”): viscosity and terminal velocity, hydraulics, atmospheric pressure. */

// ─────────────────────────────── Viscosity and Terminal Velocity ───────────────────────────────

const visQs = bank('a-viscosity', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the viscosity of a fluid describe?', o: ['How strongly it resists flowing — its “thickness”', 'How dense it is', 'How hot it is', 'How transparent it is'], e: 'Honey has a high viscosity and flows slowly; water has a low viscosity. Viscosity is measured in pascal-seconds (Pa s).', h: 'Thick or runny?' },
    uz: { p: 'Suyuqlikning qovushqoqligi nimani tasvirlaydi?', o: ['U oqishga qanchalik kuchli qarshilik koʻrsatishini — uning “quyuqligini”', 'U qanchalik zichligini', 'U qanchalik issiqligini', 'U qanchalik shaffofligini'], e: 'Asalning qovushqoqligi yuqori va u sekin oqadi; suvning qovushqoqligi past. Qovushqoqlik paskal-soniyalarda (Pa s) oʻlchanadi.', h: 'Quyuqmi yoki suyuqmi?' },
  },
  // 2
  {
    t: 'num', a: 2.83e-4, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A sphere of radius 1.0 mm moves at 0.010 m/s through glycerol (η = 1.5 Pa s). What is the viscous drag on it? (F = 6πηrv)', s: ['F = 6π η r v', '= 6π × 1.5 × 1.0 × 10⁻³ × 0.010', '≈ 2.83 × 10⁻⁴ N'], e: 'Stokes’ law applies to small spheres moving slowly through a viscous fluid.', h: 'Stokes’ law.' },
    uz: { p: 'Radiusi 1.0 mm boʻlgan shar glitserinda (η = 1.5 Pa s) 0.010 m/s tezlikda harakatlanadi. Unga qanday qovushqoq qarshilik kuchi taʼsir qiladi? (F = 6πηrv)', s: ['F = 6π η r v', '= 6π × 1.5 × 1.0 × 10⁻³ × 0.010', '≈ 2.83 × 10⁻⁴ N'], e: 'Stoks qonuni qovushqoq suyuqlikda sekin harakatlanayotgan kichik sharlarga qoʻllaniladi.', h: 'Stoks qonuni.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A ball is dropped into a tall tube of oil. How does its speed change?', o: ['It speeds up at first, then reaches a steady terminal velocity when the forces balance', 'It keeps accelerating at 9.8 m/s² until it hits the bottom', 'It stays at its starting speed', 'It slows down from the moment it enters'], e: 'As it speeds up, the drag grows until weight = upthrust + drag. Then the resultant force is zero and the speed stays constant.', h: 'Drag grows with speed.' },
    uz: { p: 'Shar baland moyli naychaga tashlanadi. Uning tezligi qanday oʻzgaradi?', o: ['Avval u tezlashadi, soʻng kuchlar muvozanatlashganda barqaror chegaraviy tezlikka yetadi', 'U tubiga urilguncha 9.8 m/s² bilan tezlanishda davom etadi', 'U boshlangʻich tezligida qoladi', 'U kirgan zahotiyoq sekinlasha boshlaydi'], e: 'U tezlashgan sari qarshilik oʻsadi, toki ogʻirlik = Arximed kuchi + qarshilik boʻlguncha. Shunda natijaviy kuch nol va tezlik oʻzgarmas qoladi.', h: 'Qarshilik tezlik bilan oʻsadi.' },
  },
  // 4
  {
    t: 'num', a: 0.0095, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A steel ball (radius 1.0 mm, density 7800 kg/m³) falls through glycerol (density 1260 kg/m³, η = 1.5 Pa s). What is its terminal velocity? (v = 2r²(ρ_s − ρ_f)g / 9η, g = 9.81 N/kg)', s: ['v = 2 r² (ρ_s − ρ_f) g / (9 η)', '= 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 1.5) = 0.1283 / 13.5', '≈ 0.0095 m/s'], e: 'Less than a centimetre per second — glycerol is very viscous.', h: 'Substitute carefully; square the radius.' },
    uz: { p: 'Poʻlat shar (radiusi 1.0 mm, zichligi 7800 kg/m³) glitserinda (zichligi 1260 kg/m³, η = 1.5 Pa s) tushadi. Uning chegaraviy tezligi qancha? (v = 2r²(ρ_s − ρ_f)g / 9η, g = 9.81 N/kg)', s: ['v = 2 r² (ρ_s − ρ_f) g / (9 η)', '= 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 1.5) = 0.1283 / 13.5', '≈ 0.0095 m/s'], e: 'Soniyasiga bir santimetrdan kam — glitserin juda qovushqoq.', h: 'Ehtiyotkorlik bilan qoʻying; radiusni kvadratga oshiring.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the radius of a small sphere falling through a viscous liquid multiplies its terminal velocity by four.', e: 'True. v ∝ r²: the weight grows with r³ but the drag only with r, so bigger spheres fall faster.', h: 'v ∝ r².' },
    uz: { p: 'Qovushqoq suyuqlikda tushayotgan kichik shar radiusini ikki baravar oshirish uning chegaraviy tezligini toʻrt baravar oshiradi.', e: 'Toʻgʻri. v ∝ r²: ogʻirlik r³ bilan, qarshilik esa faqat r bilan oʻsadi, shuning uchun kattaroq sharlar tezroq tushadi.', h: 'v ∝ r².' },
  },
  // 6
  {
    t: 'match', d: 2,
    en: { p: 'Match each force on a ball falling at terminal velocity through oil with its description.', pairs: [['Weight', 'downwards, mg'], ['Upthrust', 'upwards, equal to the weight of oil displaced'], ['Viscous drag', 'upwards, 6πηrv'], ['Resultant force', 'zero, so the velocity is constant']], e: 'At terminal velocity: weight = upthrust + drag.', h: 'Three forces in balance.' },
    uz: { p: 'Moyda chegaraviy tezlikda tushayotgan sharga taʼsir qiluvchi har bir kuchni tavsifi bilan moslang.', pairs: [['Ogʻirlik', 'pastga, mg'], ['Arximed kuchi', 'yuqoriga, siqib chiqarilgan moy ogʻirligiga teng'], ['Qovushqoq qarshilik', 'yuqoriga, 6πηrv'], ['Natijaviy kuch', 'nol, shuning uchun tezlik oʻzgarmas']], e: 'Chegaraviy tezlikda: ogʻirlik = Arximed kuchi + qarshilik.', h: 'Muvozanatdagi uchta kuch.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens to the viscosity of honey or engine oil when it is warmed?', o: ['It decreases, so the liquid flows more easily', 'It increases', 'It stays exactly the same', 'It becomes a solid'], e: 'Warmer molecules move more freely past each other. Engine oil is designed so its viscosity changes as little as possible between a cold start and a hot engine.', h: 'Warm honey pours easily.' },
    uz: { p: 'Asal yoki motor moyi isitilganda uning qovushqoqligiga nima boʻladi?', o: ['U kamayadi, shuning uchun suyuqlik osonroq oqadi', 'U ortadi', 'U aynan oʻzgarmaydi', 'U qattiq jismga aylanadi'], e: 'Iliqroq molekulalar bir-birining yonidan erkinroq harakatlanadi. Motor moyi sovuq ishga tushirish va issiq dvigatel orasida qovushqoqligi iloji boricha kam oʻzgaradigan qilib loyihalanadi.', h: 'Iliq asal oson quyiladi.' },
  },
  // 8
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes a ball reaching terminal velocity in oil. Which line is wrong?', lines: ['At first the weight is bigger than the upward forces, so it accelerates', 'As it speeds up, the viscous drag increases', 'At terminal velocity the drag is zero, so it moves steadily', 'Then weight = upthrust + drag'], e: 'At terminal velocity the drag is at its LARGEST. It is the RESULTANT force that is zero.', h: 'Which quantity is zero?' },
    uz: { p: 'Oʻquvchi moyda chegaraviy tezlikka yetayotgan sharni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Avval ogʻirlik yuqoriga yoʻnalgan kuchlardan katta, shuning uchun u tezlanadi', 'U tezlashgan sari qovushqoq qarshilik ortadi', 'Chegaraviy tezlikda qarshilik nolga teng, shuning uchun u barqaror harakatlanadi', 'Shunda ogʻirlik = Arximed kuchi + qarshilik'], e: 'Chegaraviy tezlikda qarshilik ENG KATTA. Nolga teng boʻlgani — NATIJAVIY kuch.', h: 'Qaysi kattalik nolga teng?' },
  },
  // 9
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'A ball of radius 2.0 mm is dropped into the same oil as a ball of radius 1.0 mm (same material). By what factor is its terminal velocity larger?', s: ['v ∝ r²', 'Factor = (2.0 / 1.0)²', '= 4'], e: 'Twice the radius gives four times the terminal speed.', h: 'v ∝ r².' },
    uz: { p: 'Radiusi 2.0 mm boʻlgan shar radiusi 1.0 mm boʻlgan shar (bir xil material) bilan bir xil moyga tashlanadi. Uning chegaraviy tezligi necha baravar katta?', s: ['v ∝ r²', 'Koʻpaytuvchi = (2.0 / 1.0)²', '= 4'], e: 'Ikki baravar radius toʻrt baravar chegaraviy tezlik beradi.', h: 'v ∝ r².' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of a ball falling through a tall tube of oil in order.', items: ['The ball is released and accelerates', 'The viscous drag increases as it speeds up', 'Its acceleration decreases', 'Weight balances upthrust plus drag', 'It falls at a constant terminal velocity'], e: 'The same sequence happens to a skydiver in air, though air drag depends on v² rather than v.', h: 'Release, drag grows, acceleration falls, balance, steady.' },
    uz: { p: 'Baland moyli naychada tushayotgan shar bosqichlarini tartiblang.', items: ['Shar qoʻyib yuboriladi va tezlanadi', 'U tezlashgan sari qovushqoq qarshilik ortadi', 'Uning tezlanishi kamayadi', 'Ogʻirlik Arximed kuchi va qarshilik yigʻindisini muvozanatlaydi', 'U oʻzgarmas chegaraviy tezlikda tushadi'], e: 'Havodagi parashyutchi bilan ham xuddi shunday ketma-ketlik sodir boʻladi, garchi havo qarshiligi v emas, v² ga bogʻliq boʻlsa ham.', h: 'Qoʻyib yuborish, qarshilik oʻsishi, tezlanish kamayishi, muvozanat, barqarorlik.' },
  },
  // 11
  {
    t: 'fill', a: 6, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Stokes’ law gives the viscous drag on a small sphere as F = ___ π η r v.', e: 'F = 6πηrv, where η is the viscosity, r the radius and v the speed.', h: 'The number in Stokes’ law.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Stoks qonuni kichik sharga taʼsir qiluvchi qovushqoq qarshilikni F = ___ π η r v sifatida beradi.', e: 'F = 6πηrv, bunda η — qovushqoqlik, r — radius va v — tezlik.', h: 'Stoks qonunidagi son.' },
  },
  // 12
  {
    t: 'num', a: 1.5, u: 'Pa s', d: 3, tol: 0.02,
    en: { p: 'A steel ball of radius 1.0 mm (Δρ = 6540 kg/m³ compared with the liquid) reaches a terminal velocity of 0.0095 m/s. What is the liquid’s viscosity? (η = 2r²Δρg / 9v, g = 9.81 N/kg)', s: ['η = 2 r² Δρ g / (9 v)', '= 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 0.0095)', '≈ 1.5 Pa s'], e: 'Measuring terminal velocity is a standard way to find a liquid’s viscosity.', h: 'Rearrange the terminal-velocity formula.' },
    uz: { p: 'Radiusi 1.0 mm boʻlgan poʻlat shar (suyuqlikka nisbatan Δρ = 6540 kg/m³) 0.0095 m/s chegaraviy tezlikka yetadi. Suyuqlikning qovushqoqligi qancha? (η = 2r²Δρg / 9v, g = 9.81 N/kg)', s: ['η = 2 r² Δρ g / (9 v)', '= 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 0.0095)', '≈ 1.5 Pa s'], e: 'Chegaraviy tezlikni oʻlchash suyuqlik qovushqoqligini topishning standart usuli.', h: 'Chegaraviy tezlik formulasini ifodalang.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a small grain of sand in water much slower to settle than a large pebble?', o: ['Terminal velocity is proportional to r², so tiny particles settle extremely slowly', 'Sand is lighter than water', 'Water pushes sand upwards more than pebbles', 'Sand dissolves'], e: 'This is why muddy water takes hours to clear: the finest particles fall at micrometres per second.', h: 'v ∝ r².' },
    uz: { p: 'Nima uchun suvdagi kichik qum zarrasi katta toshdan ancha sekin choʻkadi?', o: ['Chegaraviy tezlik r² ga proporsional, shuning uchun kichkina zarralar juda sekin choʻkadi', 'Qum suvdan yengil', 'Suv qumni toshlardan koʻproq yuqoriga itaradi', 'Qum eriydi'], e: 'Shuning uchun loyqa suv tinishi uchun soatlar ketadi: eng mayda zarralar soniyasiga mikrometrlar tezlikda tushadi.', h: 'v ∝ r².' },
  },
  // 14
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A more viscous liquid gives a falling ball a higher terminal velocity.', e: 'False. Higher viscosity means larger drag at any speed, so the forces balance at a LOWER terminal velocity (v ∝ 1/η).', h: 'v ∝ 1/η.' },
    uz: { p: 'Qovushqoqroq suyuqlik tushayotgan sharga yuqoriroq chegaraviy tezlik beradi.', e: 'Notoʻgʻri. Yuqoriroq qovushqoqlik istalgan tezlikda kattaroq qarshilikni bildiradi, shuning uchun kuchlar PASTROQ chegaraviy tezlikda muvozanatlashadi (v ∝ 1/η).', h: 'v ∝ 1/η.' },
  },
  // 15
  {
    t: 'num', a: 0.5, u: '', d: 2,
    en: { p: 'The same ball is dropped into an oil with twice the viscosity. By what factor does its terminal velocity change?', s: ['v ∝ 1/η', 'Factor = 1/2', '= 0.5'], e: 'Twice as viscous, half as fast.', h: 'v ∝ 1/η.' },
    uz: { p: 'Xuddi shu shar qovushqoqligi ikki baravar katta moyga tashlanadi. Uning chegaraviy tezligi necha baravar oʻzgaradi?', s: ['v ∝ 1/η', 'Koʻpaytuvchi = 1/2', '= 0.5'], e: 'Ikki baravar qovushqoq — ikki baravar sekin.', h: 'v ∝ 1/η.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does motor oil have a viscosity rating such as “10W-40”?', o: ['It describes how runny the oil is when cold and how thick it stays when hot, so it protects the engine at all temperatures', 'It gives the oil’s price', 'It is the oil’s density', 'It tells you the engine’s power'], e: 'Oil must flow easily at a cold start but stay thick enough to separate moving parts when hot.', h: 'Viscosity at different temperatures.' },
    uz: { p: 'Nima uchun motor moyining “10W-40” kabi qovushqoqlik belgisi bor?', o: ['U moy sovuqligida qanchalik suyuq va issiqligida qanchalik quyuq qolishini tasvirlaydi, shunda u dvigatelni barcha haroratlarda himoya qiladi', 'U moy narxini beradi', 'U moyning zichligi', 'U dvigatel quvvatini aytadi'], e: 'Moy sovuq ishga tushirishda oson oqishi, lekin issiqlikda harakatlanuvchi qismlarni ajratib turish uchun yetarlicha quyuq qolishi kerak.', h: 'Turli haroratlardagi qovushqoqlik.' },
  },
  // 17
  {
    t: 'num', a: 7.54e-4, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A sphere of radius 2.0 mm moves at 0.050 m/s through an oil with η = 0.40 Pa s. What is the drag? (F = 6πηrv)', s: ['F = 6π η r v', '= 6π × 0.40 × 2.0 × 10⁻³ × 0.050', '≈ 7.54 × 10⁻⁴ N'], e: 'Drag grows in proportion to the radius, the speed and the viscosity.', h: 'Stokes’ law.' },
    uz: { p: 'Radiusi 2.0 mm boʻlgan shar η = 0.40 Pa s boʻlgan moyda 0.050 m/s tezlikda harakatlanadi. Qarshilik kuchi qancha? (F = 6πηrv)', s: ['F = 6π η r v', '= 6π × 0.40 × 2.0 × 10⁻³ × 0.050', '≈ 7.54 × 10⁻⁴ N'], e: 'Qarshilik radius, tezlik va qovushqoqlikka proporsional oʻsadi.', h: 'Stoks qonuni.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Stokes’ law (F = 6πηrv) works for a tiny ball sinking in syrup but not for a skydiver. Why?', o: ['It only applies to slow, smooth (laminar) flow; a skydiver moves fast and creates turbulence, where drag depends on v²', 'Air has no viscosity', 'Skydivers are not spheres', 'It only works in water'], e: 'At high speeds the flow behind an object becomes turbulent, and the drag grows much faster than in proportion to v.', h: 'Slow, smooth flow only.' },
    uz: { p: 'Stoks qonuni (F = 6πηrv) siropda choʻkayotgan kichkina shar uchun ishlaydi, lekin parashyutchi uchun emas. Nima uchun?', o: ['U faqat sekin, silliq (laminar) oqim uchun qoʻllaniladi; parashyutchi tez harakatlanadi va turbulentlik hosil qiladi, bunda qarshilik v² ga bogʻliq', 'Havoning qovushqoqligi yoʻq', 'Parashyutchilar shar emas', 'U faqat suvda ishlaydi'], e: 'Katta tezliklarda jism ortidagi oqim turbulent boʻladi va qarshilik v ga proporsionaldan ancha tez oʻsadi.', h: 'Faqat sekin, silliq oqim.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The SI unit of viscosity is the pascal-second (Pa s).', e: 'True. Water is about 0.001 Pa s; honey is around 10 Pa s.', h: 'Pressure × time.' },
    uz: { p: 'Qovushqoqlikning SI birligi — paskal-soniya (Pa s).', e: 'Toʻgʻri. Suv taxminan 0.001 Pa s; asal taxminan 10 Pa s.', h: 'Bosim × vaqt.' },
  },
  // 20
  {
    t: 'num', a: 0.008, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: once a ball bearing has reached terminal velocity in a tube of glycerol, it takes 25 s to fall between two marks 0.20 m apart. What is its terminal velocity?', s: ['v = d / t', '= 0.20 / 25', '= 0.008 m/s'], e: 'Timing between two marks lower down the tube, after the ball has stopped accelerating, gives the terminal velocity directly.', h: 'Distance ÷ time.' },
    uz: { p: 'Amaliy: sharcha glitserinli naychada chegaraviy tezlikka yetgandan keyin bir-biridan 0.20 m uzoqlikdagi ikki belgi orasida 25 s da tushadi. Uning chegaraviy tezligi qancha?', s: ['v = d / t', '= 0.20 / 25', '= 0.008 m/s'], e: 'Shar tezlanishdan toʻxtagandan keyin naychaning pastroq qismidagi ikki belgi orasida vaqtni oʻlchash chegaraviy tezlikni bevosita beradi.', h: 'Masofa ÷ vaqt.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should the first timing mark be well below the surface of the glycerol, and the tube wide compared with the ball?', o: ['The ball needs a distance to reach terminal velocity, and walls close to the ball add extra drag', 'To make the ball fall faster', 'Because glycerol is denser at the bottom', 'To keep the glycerol warm'], e: 'Starting the timing too soon measures an accelerating ball; a narrow tube slows the ball and gives too high a viscosity.', h: 'Terminal velocity and wall effects.' },
    uz: { p: 'Amaliy: nima uchun birinchi vaqt belgisi glitserin sirtidan ancha pastda boʻlishi va naycha sharga nisbatan keng boʻlishi kerak?', o: ['Sharga chegaraviy tezlikka yetish uchun masofa kerak, sharga yaqin devorlar esa qoʻshimcha qarshilik qoʻshadi', 'Sharni tezroq tushirish uchun', 'Chunki glitserin tubida zichroq', 'Glitserinni iliq saqlash uchun'], e: 'Vaqtni juda erta boshlash tezlanayotgan sharni oʻlchaydi; tor naycha sharni sekinlashtirib, juda yuqori qovushqoqlik beradi.', h: 'Chegaraviy tezlik va devor taʼsiri.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'At terminal velocity the resultant force on a falling object is zero.', e: 'True. With no resultant force there is no acceleration, so the velocity stays constant (Newton’s first law).', h: 'Balanced forces.' },
    uz: { p: 'Chegaraviy tezlikda tushayotgan jismga taʼsir qiluvchi natijaviy kuch nolga teng.', e: 'Toʻgʻri. Natijaviy kuch boʻlmasa, tezlanish ham boʻlmaydi, shuning uchun tezlik oʻzgarmas qoladi (Nyutonning birinchi qonuni).', h: 'Muvozanatlangan kuchlar.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the viscosity of blood affect the heart?', o: ['Thicker (more viscous) blood needs more pressure to push it through the vessels, making the heart work harder', 'Viscosity has no effect on blood flow', 'Thicker blood flows faster', 'The heart works less with thicker blood'], e: 'Doctors monitor blood viscosity, because high values increase the strain on the heart.', h: 'Thicker fluids resist flow.' },
    uz: { p: 'Qonning qovushqoqligi yurakka qanday taʼsir qiladi?', o: ['Quyuqroq (qovushqoqroq) qonni tomirlar orqali haydash uchun koʻproq bosim kerak, bu yurakni koʻproq ishlashga majbur qiladi', 'Qovushqoqlik qon oqimiga taʼsir qilmaydi', 'Quyuqroq qon tezroq oqadi', 'Quyuqroq qon bilan yurak kamroq ishlaydi'], e: 'Shifokorlar qon qovushqoqligini kuzatib boradi, chunki yuqori qiymatlar yurakka tushadigan yukni oshiradi.', h: 'Quyuqroq suyuqliklar oqimga qarshilik qiladi.' },
  },
  // 24
  {
    t: 'num', a: 0.038, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A 1.0 mm steel ball falls through glycerol at 0.0095 m/s. A steel ball of radius 2.0 mm falls through the same glycerol. What is its terminal velocity?', s: ['v ∝ r², so the factor is (2.0 / 1.0)² = 4', 'v = 4 × 0.0095', '= 0.038 m/s'], e: 'Much faster, even though it is the same material.', h: 'Scale by r².' },
    uz: { p: '1.0 mm poʻlat shar glitserinda 0.0095 m/s tezlikda tushadi. Radiusi 2.0 mm boʻlgan poʻlat shar xuddi shu glitserinda tushadi. Uning chegaraviy tezligi qancha?', s: ['v ∝ r², demak koʻpaytuvchi (2.0 / 1.0)² = 4', 'v = 4 × 0.0095', '= 0.038 m/s'], e: 'Bir xil material boʻlsa ham ancha tezroq.', h: 'r² boʻyicha masshtablang.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do tiny fog droplets seem to float in the air?', o: ['Their terminal velocity is extremely small because their radius is tiny, so they fall only millimetres per second', 'They are lighter than air', 'Air pushes them upwards more than their weight', 'They have no mass'], e: 'v ∝ r², so a droplet a few micrometres across settles at well under a centimetre per second.', h: 'v ∝ r² with tiny r.' },
    uz: { p: 'Nima uchun mayda tuman tomchilari havoda suzib yurgandek tuyuladi?', o: ['Radiusi juda kichik boʻlgani uchun ularning chegaraviy tezligi juda kichik, shuning uchun ular soniyasiga atigi millimetrlab tushadi', 'Ular havodan yengil', 'Havo ularni ogʻirligidan koʻproq yuqoriga itaradi', 'Ularning massasi yoʻq'], e: 'v ∝ r², shuning uchun bir necha mikrometrli tomchi soniyasiga bir santimetrdan ancha kam tezlikda choʻkadi.', h: 'Juda kichik r bilan v ∝ r².' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Water is more viscous than honey.', e: 'False. Honey is thousands of times more viscous than water, which is why it pours so slowly.', h: 'Which flows more easily?' },
    uz: { p: 'Suv asaldan qovushqoqroq.', e: 'Notoʻgʻri. Asal suvdan minglab baravar qovushqoqroq, shuning uchun u juda sekin quyiladi.', h: 'Qaysi biri osonroq oqadi?' },
  },
]);

export const aViscosity: Lesson = {
  id: 'a-viscosity',
  title: 'Viscosity and Terminal Velocity',
  tagline: 'How thick liquids slow things down',
  level: 3,
  hook: 'Drop a marble into water and it plunges to the bottom. Drop it into honey and it drifts down so slowly you can watch it for a minute. What decides how fast it falls?',
  teaser: 'Next time: how a small push can lift a car.',
  concepts: [
    { heading: 'Viscosity', body: '**Viscosity η** measures a fluid’s resistance to flow, in **Pa s**: water ≈ 0.001, glycerol ≈ 1.5, honey ≈ 10. Viscosity of liquids **falls** as they warm up.' },
    { heading: 'Stokes’ law', body: 'A small sphere moving slowly and smoothly through a fluid feels a drag **F = 6πηrv**. The drag grows with the viscosity, the radius and the speed. At high speeds the flow becomes turbulent and this law no longer applies.' },
    { heading: 'Terminal velocity', body: 'A falling ball speeds up until **weight = upthrust + drag**. Then the resultant force is zero and it falls at a constant **terminal velocity** **v = 2r²(ρ_s − ρ_f)g / 9η**. Bigger balls fall faster (v ∝ r²); thicker fluids slow them (v ∝ 1/η).' },
    { heading: 'Uses', body: 'Timing a ball bearing between marks measures a liquid’s viscosity. Viscosity matters for engine oils, blood flow and how quickly mud, sand and fog settle.' },
  ],
  formulas: [
    {
      name: 'Stokes’ law',
      expr: 'F = 6π η r v',
      vars: [
        { sym: 'F', meaning: 'viscous drag force', unit: 'N' },
        { sym: 'η', meaning: 'viscosity of the fluid', unit: 'Pa s' },
        { sym: 'r', meaning: 'radius of the sphere', unit: 'm' },
        { sym: 'v', meaning: 'speed relative to the fluid', unit: 'm/s' },
      ],
      note: 'Terminal velocity v = 2r²(ρ_s − ρ_f)g / 9η. Valid for slow, smooth (laminar) flow.',
    },
  ],
  visual: { kind: 'buoyancy', caption: 'An object in a fluid feels an upward upthrust. Falling through a viscous liquid, it also feels drag — at terminal velocity, upthrust plus drag balance the weight.' },
  worked: {
    title: 'A steel ball in glycerol',
    steps: ['r = 1.0 mm, ρ_s − ρ_f = 7800 − 1260 = 6540 kg/m³, η = 1.5 Pa s', 'v = 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 1.5)', 'v ≈ 0.0095 m/s', 'A 2.0 mm ball would fall four times as fast'],
  },
  objectives: ['Describe viscosity and how it depends on temperature', 'Use Stokes’ law F = 6πηrv', 'Explain terminal velocity and use it to measure viscosity'],
  realWorld: 'Doctors measure how fast red blood cells settle in a tube of blood (the “sed rate”): faster settling can be a sign of inflammation in the body.',
  questions: visQs.questions,
  review: ['Viscosity η: resistance to flow, in Pa s; falls when warmed.', 'Stokes’ law: F = 6πηrv for slow, smooth flow.', 'Terminal velocity when weight = upthrust + drag.', 'v ∝ r² and v ∝ 1/η.'],
};

export const aViscosityUz: LessonPack = {
  c: [
    ['Qovushqoqlik', '**Qovushqoqlik η** suyuqlikning oqishga qarshiligini oʻlchaydi, **Pa s** da: suv ≈ 0.001, glitserin ≈ 1.5, asal ≈ 10. Suyuqliklarning qovushqoqligi ular isiganda **kamayadi**.'],
    ['Stoks qonuni', 'Suyuqlikda sekin va silliq harakatlanayotgan kichik shar **F = 6πηrv** qarshilik kuchini sezadi. Qarshilik qovushqoqlik, radius va tezlik bilan oʻsadi. Katta tezliklarda oqim turbulent boʻladi va bu qonun endi qoʻllanilmaydi.'],
    ['Chegaraviy tezlik', 'Tushayotgan shar **ogʻirlik = Arximed kuchi + qarshilik** boʻlguncha tezlashadi. Shunda natijaviy kuch nol va u oʻzgarmas **chegaraviy tezlik** bilan tushadi: **v = 2r²(ρ_s − ρ_f)g / 9η**. Kattaroq sharlar tezroq tushadi (v ∝ r²); quyuqroq suyuqliklar ularni sekinlashtiradi (v ∝ 1/η).'],
    ['Qoʻllanilishi', 'Sharchani belgilar orasida vaqtlash suyuqlik qovushqoqligini oʻlchaydi. Qovushqoqlik motor moylari, qon oqimi va loy, qum hamda tuman qanchalik tez choʻkishi uchun muhim.'],
  ],
  f: [{ n: 'Stoks qonuni', v: ['qovushqoq qarshilik kuchi', 'suyuqlik qovushqoqligi', 'shar radiusi', 'suyuqlikka nisbatan tezlik'], note: 'Chegaraviy tezlik v = 2r²(ρ_s − ρ_f)g / 9η. Sekin, silliq (laminar) oqim uchun toʻgʻri.' }],
  cap: 'Suyuqlikdagi jism yuqoriga yoʻnalgan Arximed kuchini sezadi. Qovushqoq suyuqlikda tushayotganda u qarshilikni ham sezadi — chegaraviy tezlikda Arximed kuchi va qarshilik birga ogʻirlikni muvozanatlaydi.',
  w: { t: 'Glitserindagi poʻlat shar', s: ['r = 1.0 mm, ρ_s − ρ_f = 7800 − 1260 = 6540 kg/m³, η = 1.5 Pa s', 'v = 2 × (1.0 × 10⁻³)² × 6540 × 9.81 / (9 × 1.5)', 'v ≈ 0.0095 m/s', '2.0 mm shar toʻrt baravar tez tushardi'] },
  obj: ['Qovushqoqlikni va uning haroratga bogʻliqligini tavsiflash', 'Stoks qonuni F = 6πηrv dan foydalanish', 'Chegaraviy tezlikni tushuntirish va undan qovushqoqlikni oʻlchash uchun foydalanish'],
  rw: 'Shifokorlar qizil qon hujayralari probirkada qanchalik tez choʻkishini (EChT) oʻlchaydi: tezroq choʻkish tanadagi yalligʻlanish belgisi boʻlishi mumkin.',
  r: ['Qovushqoqlik η: oqishga qarshilik, Pa s da; isiganda kamayadi.', 'Stoks qonuni: sekin, silliq oqim uchun F = 6πηrv.', 'Ogʻirlik = Arximed kuchi + qarshilik boʻlganda chegaraviy tezlik.', 'v ∝ r² va v ∝ 1/η.'],
  hk: 'Shisha sharchani suvga tashlang — u tubiga shoʻngʻiydi. Asalga tashlang — u shunchalik sekin tushadiki, bir daqiqa kuzatishingiz mumkin. Uning qanchalik tez tushishini nima hal qiladi?',
  tz: 'Keyingi safar: kichik turtki qanday qilib mashinani koʻtara oladi.',
  q: visQs.uz,
};

// ─────────────────────────────── Hydraulics ───────────────────────────────

const hydQs = bank('a-hydraulics', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does Pascal’s principle state?', o: ['Pressure applied to an enclosed liquid is transmitted equally to every part of the liquid', 'Liquids can be compressed easily', 'Pressure is greatest at the surface of a liquid', 'Force is the same everywhere in a liquid'], e: 'Push on one piston, and the same extra pressure appears everywhere in the liquid — including at a much larger piston.', h: 'Pressure is passed on equally.' },
    uz: { p: 'Paskal qonuni nimani taʼkidlaydi?', o: ['Yopiq suyuqlikka berilgan bosim suyuqlikning har bir qismiga teng uzatiladi', 'Suyuqliklarni osongina siqish mumkin', 'Bosim suyuqlik sirtida eng katta', 'Suyuqlikda kuch hamma joyda bir xil'], e: 'Bitta porshenga bosing — xuddi shu qoʻshimcha bosim suyuqlikning hamma joyida, jumladan ancha katta porshenda ham paydo boʻladi.', h: 'Bosim teng uzatiladi.' },
  },
  // 2
  {
    t: 'num', a: 50000, u: 'Pa', d: 1,
    en: { p: 'A force of 50 N is applied to a small piston of area 0.0010 m². What pressure does it create in the liquid?', s: ['p = F / A', '= 50 / 0.0010', '= 5.0 × 10⁴ Pa'], e: 'A small area turns a modest force into a large pressure.', h: 'p = F / A.' },
    uz: { p: 'Yuzasi 0.0010 m² boʻlgan kichik porshenga 50 N kuch qoʻyiladi. U suyuqlikda qanday bosim hosil qiladi?', s: ['p = F / A', '= 50 / 0.0010', '= 5.0 × 10⁴ Pa'], e: 'Kichik yuza oʻrtacha kuchni katta bosimga aylantiradi.', h: 'p = F / A.' },
  },
  // 3
  {
    t: 'num', a: 2500, u: 'N', d: 2,
    en: { p: 'That pressure (5.0 × 10⁴ Pa) acts on a large piston of area 0.050 m². What force does the large piston exert?', s: ['F = p A', '= 5.0 × 10⁴ × 0.050', '= 2500 N'], e: 'Fifty times the area gives fifty times the force: 50 N becomes 2500 N.', h: 'F = pA.' },
    uz: { p: 'Oʻsha bosim (5.0 × 10⁴ Pa) yuzasi 0.050 m² boʻlgan katta porshenga taʼsir qiladi. Katta porshen qanday kuch beradi?', s: ['F = p A', '= 5.0 × 10⁴ × 0.050', '= 2500 N'], e: 'Ellik baravar yuza ellik baravar kuch beradi: 50 N 2500 N ga aylanadi.', h: 'F = pA.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In a hydraulic system, the output force is larger than the input force by the ratio of the piston areas.', e: 'True. F₂ / F₁ = A₂ / A₁, because the pressure is the same on both pistons.', h: 'Same pressure, bigger area.' },
    uz: { p: 'Gidravlik tizimda chiqish kuchi kirish kuchidan porshen yuzalari nisbaticha katta.', e: 'Toʻgʻri. F₂ / F₁ = A₂ / A₁, chunki ikkala porshenda bosim bir xil.', h: 'Bir xil bosim, kattaroq yuza.' },
  },
  // 5
  {
    t: 'num', a: 0.01, u: 'm', d: 2,
    en: { p: 'The small piston (0.0010 m²) is pushed down 0.50 m. How far does the large piston (0.050 m²) rise?', s: ['Volume pushed = A₁ d₁ = 0.0010 × 0.50 = 5.0 × 10⁻⁴ m³', 'd₂ = volume / A₂ = 5.0 × 10⁻⁴ / 0.050', '= 0.01 m'], e: 'The liquid’s volume is fixed, so the large piston moves only a fiftieth as far.', h: 'Same volume of liquid moves.' },
    uz: { p: 'Kichik porshen (0.0010 m²) 0.50 m pastga itariladi. Katta porshen (0.050 m²) qanchaga koʻtariladi?', s: ['Itarilgan hajm = A₁ d₁ = 0.0010 × 0.50 = 5.0 × 10⁻⁴ m³', 'd₂ = hajm / A₂ = 5.0 × 10⁻⁴ / 0.050', '= 0.01 m'], e: 'Suyuqlik hajmi oʻzgarmas, shuning uchun katta porshen atigi ellikdan bir masofaga siljiydi.', h: 'Bir xil hajmdagi suyuqlik siljiydi.' },
  },
  // 6
  {
    t: 'num', a: 25, u: 'J', d: 2,
    en: { p: 'How much work is done on the small piston (50 N through 0.50 m)? Compare it with the work done by the large piston (2500 N through 0.010 m).', s: ['W_in = 50 × 0.50 = 25 J', 'W_out = 2500 × 0.010 = 25 J', 'Both are 25 J'], e: 'A hydraulic system multiplies force, not energy: the larger force moves through a smaller distance.', h: 'Work = force × distance.' },
    uz: { p: 'Kichik porshen ustida qancha ish bajariladi (0.50 m da 50 N)? Uni katta porshen bajargan ish (0.010 m da 2500 N) bilan solishtiring.', s: ['W_kir = 50 × 0.50 = 25 J', 'W_chiq = 2500 × 0.010 = 25 J', 'Ikkalasi ham 25 J'], e: 'Gidravlik tizim energiyani emas, kuchni koʻpaytiradi: kattaroq kuch kichikroq masofaga siljiydi.', h: 'Ish = kuch × masofa.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are liquids, not gases, used in hydraulic systems?', o: ['Liquids are almost incompressible, so pressure is passed on without the fluid simply squashing', 'Gases are too heavy', 'Liquids are cheaper than air', 'Gases cannot exert pressure'], e: 'A gas would compress, absorbing the movement of the input piston instead of moving the output piston.', h: 'Incompressible.' },
    uz: { p: 'Nima uchun gidravlik tizimlarda gazlar emas, suyuqliklar ishlatiladi?', o: ['Suyuqliklar deyarli siqilmaydi, shuning uchun bosim suyuqlik shunchaki siqilib qolmasdan uzatiladi', 'Gazlar juda ogʻir', 'Suyuqliklar havodan arzonroq', 'Gazlar bosim bera olmaydi'], e: 'Gaz siqilib, kirish porsheni harakatini chiqish porshenini harakatlantirish oʻrniga yutib qolardi.', h: 'Siqilmaydigan.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car’s brakes feel “spongy” when air gets into the brake fluid. Why?', o: ['The air bubbles compress when the pedal is pressed, so less pressure reaches the brakes', 'Air makes the fluid boil', 'Air increases the pressure', 'Air dissolves the brake pads'], e: 'Mechanics “bleed” the brakes to remove air, restoring a firm pedal.', h: 'Gas compresses.' },
    uz: { p: 'Tormoz suyuqligiga havo kirganda mashina tormozi “yumshoq” boʻlib qoladi. Nima uchun?', o: ['Pedal bosilganda havo pufakchalari siqiladi, shuning uchun tormozlarga kamroq bosim yetadi', 'Havo suyuqlikni qaynatadi', 'Havo bosimni oshiradi', 'Havo tormoz kolodkalarini eritadi'], e: 'Mexaniklar havoni chiqarib tashlash uchun tormozlarni “havosizlantiradi” va pedalni qattiq holatga qaytaradi.', h: 'Gaz siqiladi.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a car’s hydraulic brake system with its job.', pairs: [['Brake pedal', 'applies a force to the master cylinder'], ['Master cylinder', 'small piston that creates pressure in the fluid'], ['Brake pipes', 'carry the pressurised fluid to each wheel'], ['Wheel cylinders', 'larger pistons that press the pads onto the discs']], e: 'The same pressure reaches all four wheels, and the larger wheel pistons multiply the force.', h: 'Pedal to pads.' },
    uz: { p: 'Mashina gidravlik tormoz tizimining har bir qismini vazifasi bilan moslang.', pairs: [['Tormoz pedali', 'bosh silindrga kuch qoʻyadi'], ['Bosh silindr', 'suyuqlikda bosim hosil qiladigan kichik porshen'], ['Tormoz quvurlari', 'bosim ostidagi suyuqlikni har bir gʻildirakka olib boradi'], ['Gʻildirak silindrlari', 'kolodkalarni disklarga bosadigan kattaroq porshenlar']], e: 'Toʻrtala gʻildirakka bir xil bosim yetadi va kattaroq gʻildirak porshenlari kuchni koʻpaytiradi.', h: 'Pedaldan kolodkalargacha.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes a hydraulic jack with a small and a large piston. Which line is wrong?', lines: ['A small force on the small piston creates a pressure in the oil', 'The same pressure acts on the large piston, giving a large force', 'The large piston moves further than the small one', 'The work done on each piston is the same, ignoring friction'], e: 'The large piston moves a much SMALLER distance. The volume of oil moved is the same, and the large piston has a bigger area.', h: 'Same volume, bigger area.' },
    uz: { p: 'Oʻquvchi kichik va katta porshenli gidravlik domkratni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Kichik porshenga qoʻyilgan kichik kuch moyda bosim hosil qiladi', 'Xuddi shu bosim katta porshenga taʼsir qilib, katta kuch beradi', 'Katta porshen kichigidan uzoqroqqa siljiydi', 'Ishqalanishni hisobga olmaganda har bir porshen ustida bajarilgan ish bir xil'], e: 'Katta porshen ancha KICHIKROQ masofaga siljiydi. Siljigan moy hajmi bir xil, katta porshenning yuzasi esa kattaroq.', h: 'Bir xil hajm, kattaroq yuza.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a car’s hydraulic braking in order.', items: ['The driver presses the brake pedal', 'The master cylinder piston pushes on the brake fluid', 'The pressure is transmitted through the pipes', 'The wheel cylinder pistons push the pads against the discs', 'Friction slows the wheels'], e: 'Pascal’s principle carries the driver’s push to all four wheels at once.', h: 'Pedal, master, pipes, wheels, friction.' },
    uz: { p: 'Mashinaning gidravlik tormozlash bosqichlarini tartiblang.', items: ['Haydovchi tormoz pedalini bosadi', 'Bosh silindr porsheni tormoz suyuqligini itaradi', 'Bosim quvurlar orqali uzatiladi', 'Gʻildirak silindrlari porshenlari kolodkalarni disklarga bosadi', 'Ishqalanish gʻildiraklarni sekinlashtiradi'], e: 'Paskal qonuni haydovchining turtkisini birdaniga toʻrtala gʻildirakka yetkazadi.', h: 'Pedal, bosh silindr, quvurlar, gʻildiraklar, ishqalanish.' },
  },
  // 12
  {
    t: 'fill', a: 600, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'If the large piston has 20 times the area of the small one, an input force of 30 N gives an output force of ___ N.', e: 'F₂ = F₁ × A₂ / A₁ = 30 × 20 = 600 N.', h: 'Multiply by the area ratio.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar katta porshenning yuzasi kichigidan 20 baravar katta boʻlsa, 30 N kirish kuchi ___ N chiqish kuchini beradi.', e: 'F₂ = F₁ × A₂ / A₁ = 30 × 20 = 600 N.', h: 'Yuzalar nisbatiga koʻpaytiring.' },
  },
  // 13
  {
    t: 'num', a: 120, u: 'N', d: 2,
    en: { p: 'A garage lift raises a 12 000 N car on a piston of area 0.20 m². The small piston has an area of 0.0020 m². What force is needed on the small piston?', s: ['F₁ = F₂ × A₁ / A₂', '= 12 000 × 0.0020 / 0.20', '= 120 N'], e: 'About the weight of a 12 kg bag lifts a whole car.', h: 'Rearrange F₁/A₁ = F₂/A₂.' },
    uz: { p: 'Garaj koʻtargichi yuzasi 0.20 m² boʻlgan porshenda 12 000 N mashinani koʻtaradi. Kichik porshen yuzasi 0.0020 m². Kichik porshenga qanday kuch kerak?', s: ['F₁ = F₂ × A₁ / A₂', '= 12 000 × 0.0020 / 0.20', '= 120 N'], e: 'Taxminan 12 kg sumka ogʻirligi butun mashinani koʻtaradi.', h: 'F₁/A₁ = F₂/A₂ ni ifodalang.' },
  },
  // 14
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A hydraulic jack gives you more energy out than you put in.', e: 'False. It multiplies force but the output piston moves a correspondingly shorter distance. Work out never exceeds work in.', h: 'Force × distance.' },
    uz: { p: 'Gidravlik domkrat siz kiritganingizdan koʻproq energiya beradi.', e: 'Notoʻgʻri. U kuchni koʻpaytiradi, lekin chiqish porsheni mos ravishda qisqaroq masofaga siljiydi. Chiqishdagi ish hech qachon kirishdagidan oshmaydi.', h: 'Kuch × masofa.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do diggers and other hydraulic machines use oil rather than water?', o: ['Oil lubricates the moving parts, does not rust the metal and does not freeze in cold weather', 'Oil is compressible', 'Water is too thick', 'Oil is lighter than air'], e: 'Both are nearly incompressible, but oil also protects the machinery.', h: 'Practical advantages.' },
    uz: { p: 'Nima uchun ekskavatorlar va boshqa gidravlik mashinalar suv emas, moydan foydalanadi?', o: ['Moy harakatlanuvchi qismlarni moylaydi, metallni zanglatmaydi va sovuq havoda muzlamaydi', 'Moy siqiladi', 'Suv juda quyuq', 'Moy havodan yengil'], e: 'Ikkalasi ham deyarli siqilmaydi, lekin moy mexanizmlarni himoya ham qiladi.', h: 'Amaliy afzalliklar.' },
  },
  // 16
  {
    t: 'num', a: 62800, u: 'N', d: 3, tol: 0.02,
    en: { p: 'A hydraulic ram has a circular piston of radius 0.10 m, with oil at a pressure of 2.0 × 10⁶ Pa. What force does it produce?', s: ['A = π r² = π × 0.10² ≈ 0.0314 m²', 'F = p A = 2.0 × 10⁶ × 0.0314', '≈ 62 800 N'], e: 'Enough to lift about six tonnes.', h: 'Find the area first.' },
    uz: { p: 'Gidravlik silindrning radiusi 0.10 m boʻlgan aylana porsheni bor, moy bosimi 2.0 × 10⁶ Pa. U qanday kuch hosil qiladi?', s: ['A = π r² = π × 0.10² ≈ 0.0314 m²', 'F = p A = 2.0 × 10⁶ × 0.0314', '≈ 62 800 N'], e: 'Taxminan olti tonnani koʻtarish uchun yetarli.', h: 'Avval yuzani toping.' },
  },
  // 17
  {
    t: 'num', a: 500000, u: 'Pa', d: 2,
    en: { p: 'What oil pressure is needed to lift a 20 000 N load on a piston of area 0.040 m²?', s: ['p = F / A', '= 20 000 / 0.040', '= 5.0 × 10⁵ Pa'], e: 'About five times atmospheric pressure.', h: 'p = F / A.' },
    uz: { p: 'Yuzasi 0.040 m² boʻlgan porshenda 20 000 N yukni koʻtarish uchun qanday moy bosimi kerak?', s: ['p = F / A', '= 20 000 / 0.040', '= 5.0 × 10⁵ Pa'], e: 'Atmosfera bosimidan taxminan besh baravar koʻp.', h: 'p = F / A.' },
  },
  // 18
  {
    t: 'num', a: 25, u: '', d: 3,
    en: { p: 'The large piston of a hydraulic press has 5 times the diameter of the small piston. By what factor is the force multiplied?', s: ['Area ∝ diameter²', 'Area ratio = 5² = 25', 'Force is multiplied by 25'], e: 'Diameter ratios must be squared to give area ratios.', h: 'Square the diameter ratio.' },
    uz: { p: 'Gidravlik pressning katta porsheni diametri kichigidan 5 baravar katta. Kuch necha baravar koʻpaytiriladi?', s: ['Yuza ∝ diametr²', 'Yuzalar nisbati = 5² = 25', 'Kuch 25 ga koʻpaytiriladi'], e: 'Yuzalar nisbatini olish uchun diametrlar nisbatini kvadratga oshirish kerak.', h: 'Diametrlar nisbatini kvadratga oshiring.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these does NOT normally use hydraulics?', o: ['A bicycle chain drive', 'Car brakes', 'A dentist’s chair', 'A digger’s arm'], e: 'A bicycle uses a chain and gears. The others use pressurised liquid to multiply force.', h: 'Which uses no liquid?' },
    uz: { p: 'Quyidagilardan qaysi biri odatda gidravlikadan FOYDALANMAYDI?', o: ['Velosiped zanjirli uzatmasi', 'Mashina tormozlari', 'Tish shifokori kreslosi', 'Ekskavator qoʻli'], e: 'Velosiped zanjir va tishli gʻildiraklardan foydalanadi. Qolganlari kuchni koʻpaytirish uchun bosim ostidagi suyuqlikdan foydalanadi.', h: 'Qaysi biri suyuqliksiz?' },
  },
  // 20
  {
    t: 'num', a: 40, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: two water-filled syringes are joined by a tube. The small one has a plunger area of 1.0 cm² and the large one 4.0 cm². Pushing the small plunger with 10 N, what force should the large plunger exert (ignoring friction)?', s: ['F₂ = F₁ × A₂ / A₁', '= 10 × 4.0 / 1.0', '= 40 N'], e: 'You can feel this: pushing the small syringe easily overcomes a strong push on the large one.', h: 'Multiply by the area ratio.' },
    uz: { p: 'Amaliy: suv bilan toʻldirilgan ikki shprits naycha bilan ulangan. Kichigining porshen yuzasi 1.0 sm², kattasiniki 4.0 sm². Kichik porshenni 10 N bilan itarganda, katta porshen qanday kuch berishi kerak (ishqalanishni hisobga olmaganda)?', s: ['F₂ = F₁ × A₂ / A₁', '= 10 × 4.0 / 1.0', '= 40 N'], e: 'Buni sezishingiz mumkin: kichik shpritsni itarish kattasiga qoʻyilgan kuchli bosimni osongina yengadi.', h: 'Yuzalar nisbatiga koʻpaytiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: the large syringe actually produces only 34 N instead of 40 N. What is the most likely reason?', o: ['Friction between the plungers and the barrels wastes some of the force', 'Water is highly compressible', 'Pascal’s principle is wrong', 'The tube makes the pressure larger'], e: 'Friction acts at both plungers; a little air trapped in the system can also absorb some movement.', h: 'Real-world losses.' },
    uz: { p: 'Amaliy: katta shprits aslida 40 N oʻrniga atigi 34 N beradi. Eng ehtimoliy sabab nima?', o: ['Porshenlar va silindrlar orasidagi ishqalanish kuchning bir qismini isrof qiladi', 'Suv kuchli siqiladi', 'Paskal qonuni notoʻgʻri', 'Naycha bosimni oshiradi'], e: 'Ishqalanish ikkala porshenda taʼsir qiladi; tizimda tutib qolingan ozgina havo ham harakatning bir qismini yutishi mumkin.', h: 'Haqiqiy dunyodagi yoʻqotishlar.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In an ideal hydraulic system the work done on the input piston equals the work done by the output piston.', e: 'True. Force × distance is the same on both sides; real systems lose a little to friction.', h: 'Energy is conserved.' },
    uz: { p: 'Ideal gidravlik tizimda kirish porsheni ustida bajarilgan ish chiqish porsheni bajargan ishga teng.', e: 'Toʻgʻri. Kuch × masofa ikkala tomonda bir xil; haqiqiy tizimlar biroz ishqalanishga yoʻqotadi.', h: 'Energiya saqlanadi.' },
  },
  // 23
  {
    t: 'num', a: 90, u: '%', d: 2,
    en: { p: 'A hydraulic jack receives 25 J of work at the handle and does 22.5 J of useful work lifting a car. What is its efficiency?', s: ['Efficiency = useful output / input', '= 22.5 / 25', '= 90%'], e: 'The other 10% is lost to friction and heating of the oil.', h: 'Output ÷ input.' },
    uz: { p: 'Gidravlik domkrat dastada 25 J ish oladi va mashinani koʻtarishda 22.5 J foydali ish bajaradi. Uning FIK i qancha?', s: ['FIK = foydali chiqish / kirish', '= 22.5 / 25', '= 90%'], e: 'Qolgan 10% ishqalanish va moyning qizishiga yoʻqoladi.', h: 'Chiqish ÷ kirish.' },
  },
  // 24
  {
    t: 'num', a: 200, u: '', d: 3,
    en: { p: 'Each stroke of a jack’s small piston (area 0.0010 m²) pushes it down 0.050 m. The large piston has area 0.050 m². How many strokes are needed to raise the large piston by 0.20 m?', s: ['Each stroke moves 0.0010 × 0.050 = 5.0 × 10⁻⁵ m³, raising the large piston 5.0 × 10⁻⁵ / 0.050 = 0.0010 m', 'Strokes = 0.20 / 0.0010', '= 200'], e: 'The huge force comes at the cost of many pumps of the handle.', h: 'Rise per stroke first.' },
    uz: { p: 'Domkrat kichik porshenining (yuzasi 0.0010 m²) har bir yurishi uni 0.050 m pastga itaradi. Katta porshen yuzasi 0.050 m². Katta porshenni 0.20 m ga koʻtarish uchun nechta yurish kerak?', s: ['Har bir yurish 0.0010 × 0.050 = 5.0 × 10⁻⁵ m³ ni siljitib, katta porshenni 5.0 × 10⁻⁵ / 0.050 = 0.0010 m ga koʻtaradi', 'Yurishlar = 0.20 / 0.0010', '= 200'], e: 'Ulkan kuch dastani koʻp marta bosish evaziga keladi.', h: 'Avval bir yurishdagi koʻtarilish.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are aircraft control surfaces (flaps, rudder) usually moved by hydraulics?', o: ['Hydraulics can deliver very large, precisely controlled forces through thin pipes, even against strong air pressure', 'Hydraulics are weightless', 'Pilots are not strong enough to touch the controls', 'Air pressure moves them automatically'], e: 'At high speed the air pushes hard on control surfaces; hydraulic actuators provide the force while the pilot only moves a small lever.', h: 'Large controllable forces.' },
    uz: { p: 'Nima uchun samolyot boshqaruv yuzalari (zakrilkalar, rul) odatda gidravlika bilan harakatlantiriladi?', o: ['Gidravlika kuchli havo bosimiga qarshi ham ingichka quvurlar orqali juda katta, aniq boshqariladigan kuchlarni yetkaza oladi', 'Gidravlika vaznsiz', 'Uchuvchilar boshqaruvga tegish uchun yetarlicha kuchli emas', 'Havo bosimi ularni avtomatik harakatlantiradi'], e: 'Katta tezlikda havo boshqaruv yuzalariga kuchli bosadi; uchuvchi faqat kichik richagni harakatlantirganda gidravlik ijrochi mexanizmlar kuchni taʼminlaydi.', h: 'Katta boshqariladigan kuchlar.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Liquids are easy to compress.', e: 'False. Liquids are very nearly incompressible, which is exactly why they are useful in hydraulic systems.', h: 'Try squeezing a sealed syringe of water.' },
    uz: { p: 'Suyuqliklarni siqish oson.', e: 'Notoʻgʻri. Suyuqliklar deyarli siqilmaydi, aynan shuning uchun ular gidravlik tizimlarda foydali.', h: 'Suvli yopiq shpritsni siqib koʻring.' },
  },
]);

export const aHydraulics: Lesson = {
  id: 'a-hydraulics',
  title: 'Hydraulics and Pascal’s Principle',
  tagline: 'Multiplying force with liquids',
  level: 2,
  hook: 'A mechanic pumps a small handle with one hand and lifts a two-tonne car off the ground. No motor, no gears — just a little oil. Where does the huge force come from?',
  teaser: 'Next time: the ocean of air pressing on all of us.',
  concepts: [
    { heading: 'Pascal’s principle', body: 'Pressure applied to an enclosed liquid is **transmitted equally** throughout it. Liquids are almost **incompressible**, so pushing on one piston raises the pressure everywhere in the liquid at once.' },
    { heading: 'Multiplying force', body: 'With the same pressure on two pistons, **F₁ / A₁ = F₂ / A₂**. A large piston with 50 times the area of a small one gives **50 times the force**: 50 N becomes 2500 N.' },
    { heading: 'Nothing for free', body: 'The liquid’s volume is fixed, so the large piston moves only a fraction as far. **Work in = work out** (ignoring friction): a big force through a small distance equals a small force through a big distance.' },
    { heading: 'Hydraulics at work', body: 'Car **brakes**, garage **lifts**, **jacks**, diggers, presses and aircraft controls all use hydraulics. Air in the fluid ruins the effect because gas compresses — hence “bleeding” brakes.' },
  ],
  formulas: [
    {
      name: 'Hydraulic force multiplier',
      expr: 'F₁ / A₁ = F₂ / A₂',
      vars: [
        { sym: 'F₁, F₂', meaning: 'forces on the small and large pistons', unit: 'N' },
        { sym: 'A₁, A₂', meaning: 'areas of the small and large pistons', unit: 'm²' },
      ],
      note: 'The same pressure acts on both. Distances moved: d₂ = d₁ × A₁ / A₂.',
    },
  ],
  visual: { kind: 'pressure', caption: 'Pressure is force per unit area. In an enclosed liquid the same pressure acts on every surface — so a larger surface feels a larger force.' },
  worked: {
    title: 'A hydraulic jack',
    steps: ['Small piston: 50 N on 0.0010 m² gives p = 5.0 × 10⁴ Pa', 'Large piston: F = 5.0 × 10⁴ × 0.050 = 2500 N', 'Small piston moves 0.50 m; large piston rises 0.010 m', 'Work: 50 × 0.50 = 25 J in, 2500 × 0.010 = 25 J out'],
  },
  objectives: ['State Pascal’s principle', 'Use F₁/A₁ = F₂/A₂ and the volume argument for distances', 'Explain how hydraulic brakes and lifts work and why liquids are used'],
  realWorld: 'The world’s largest hydraulic presses can push with forces of over 800 million newtons, forging aircraft landing gear from single blocks of titanium.',
  questions: hydQs.questions,
  review: ['Pressure in an enclosed liquid is transmitted equally.', 'F₁/A₁ = F₂/A₂: area ratio = force ratio.', 'Work in = work out; the big piston moves a short distance.', 'Liquids are used because they are almost incompressible.'],
};

export const aHydraulicsUz: LessonPack = {
  c: [
    ['Paskal qonuni', 'Yopiq suyuqlikka berilgan bosim uning butun hajmi boʻylab **teng uzatiladi**. Suyuqliklar deyarli **siqilmaydi**, shuning uchun bitta porshenga bosish suyuqlikning hamma joyida bosimni birdaniga oshiradi.'],
    ['Kuchni koʻpaytirish', 'Ikki porshenda bir xil bosim boʻlganda **F₁ / A₁ = F₂ / A₂**. Yuzasi kichigidan 50 baravar katta porshen **50 baravar kuch** beradi: 50 N 2500 N ga aylanadi.'],
    ['Hech narsa tekin emas', 'Suyuqlik hajmi oʻzgarmas, shuning uchun katta porshen atigi bir qism masofaga siljiydi. **Kirishdagi ish = chiqishdagi ish** (ishqalanishni hisobga olmaganda): kichik masofaga katta kuch katta masofaga kichik kuchga teng.'],
    ['Amaldagi gidravlika', 'Mashina **tormozlari**, garaj **koʻtargichlari**, **domkratlar**, ekskavatorlar, presslar va samolyot boshqaruvlari — hammasi gidravlikadan foydalanadi. Suyuqlikdagi havo effektni buzadi, chunki gaz siqiladi — shuning uchun tormozlar “havosizlantiriladi”.'],
  ],
  f: [{ n: 'Gidravlik kuch koʻpaytirgich', v: ['kichik va katta porshenlarga taʼsir qiluvchi kuchlar', 'kichik va katta porshenlar yuzalari'], note: 'Ikkalasiga bir xil bosim taʼsir qiladi. Siljish masofalari: d₂ = d₁ × A₁ / A₂.' }],
  cap: 'Bosim — yuza birligiga toʻgʻri keladigan kuch. Yopiq suyuqlikda har bir sirtga bir xil bosim taʼsir qiladi — shuning uchun kattaroq sirt kattaroq kuch sezadi.',
  w: { t: 'Gidravlik domkrat', s: ['Kichik porshen: 0.0010 m² ga 50 N p = 5.0 × 10⁴ Pa beradi', 'Katta porshen: F = 5.0 × 10⁴ × 0.050 = 2500 N', 'Kichik porshen 0.50 m siljiydi; katta porshen 0.010 m koʻtariladi', 'Ish: 50 × 0.50 = 25 J kiradi, 2500 × 0.010 = 25 J chiqadi'] },
  obj: ['Paskal qonunini aytish', 'F₁/A₁ = F₂/A₂ va masofalar uchun hajm mulohazasidan foydalanish', 'Gidravlik tormozlar va koʻtargichlar qanday ishlashini va nima uchun suyuqliklar ishlatilishini tushuntirish'],
  rw: 'Dunyodagi eng yirik gidravlik presslar 800 million nyutondan ortiq kuch bilan bosib, samolyot shassilarini yaxlit titan bloklaridan zarb qiladi.',
  r: ['Yopiq suyuqlikdagi bosim teng uzatiladi.', 'F₁/A₁ = F₂/A₂: yuzalar nisbati = kuchlar nisbati.', 'Kirishdagi ish = chiqishdagi ish; katta porshen qisqa masofaga siljiydi.', 'Suyuqliklar deyarli siqilmagani uchun ishlatiladi.'],
  hk: 'Mexanik bir qoʻli bilan kichik dastani bosib, ikki tonnalik mashinani yerdan koʻtaradi. Motor yoʻq, tishli gʻildiraklar yoʻq — faqat ozgina moy. Ulkan kuch qayerdan keladi?',
  tz: 'Keyingi safar: hammamizni bosib turgan havo okeani.',
  q: hydQs.uz,
};

// ─────────────────────────────── Atmospheric Pressure ───────────────────────────────

const atmQs = bank('a-atmosphere', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What causes atmospheric pressure?', o: ['The weight of the air above, felt as countless air molecules colliding with surfaces', 'The Sun heating the ground', 'The Earth’s magnetic field', 'Wind blowing on objects'], e: 'At sea level the air above each square metre weighs about 100 000 N, giving a pressure of about 1.0 × 10⁵ Pa.', h: 'An ocean of air above us.' },
    uz: { p: 'Atmosfera bosimiga nima sabab boʻladi?', o: ['Yuqoridagi havo ogʻirligi, u sirtlarga urilayotgan son-sanoqsiz havo molekulalari sifatida seziladi', 'Quyoshning yerni isitishi', 'Yerning magnit maydoni', 'Jismlarga esayotgan shamol'], e: 'Dengiz sathida har bir kvadrat metr ustidagi havo taxminan 100 000 N, bu taxminan 1.0 × 10⁵ Pa bosim beradi.', h: 'Ustimizdagi havo okeani.' },
  },
  // 2
  {
    t: 'num', a: 0.757, u: 'm', d: 2, tol: 0.02,
    en: { p: 'Atmospheric pressure is 1.01 × 10⁵ Pa. How tall a column of mercury (density 13 600 kg/m³) can it support? (h = p / ρg, g = 9.81 N/kg)', s: ['h = p / (ρ g)', '= 1.01 × 10⁵ / (13 600 × 9.81)', '≈ 0.757 m'], e: 'About 76 cm — the classic “760 mm of mercury” standard atmosphere.', h: 'Rearrange p = ρgh.' },
    uz: { p: 'Atmosfera bosimi 1.01 × 10⁵ Pa. U qanday balandlikdagi simob ustunini (zichligi 13 600 kg/m³) ushlab tura oladi? (h = p / ρg, g = 9.81 N/kg)', s: ['h = p / (ρ g)', '= 1.01 × 10⁵ / (13 600 × 9.81)', '≈ 0.757 m'], e: 'Taxminan 76 sm — klassik “760 mm simob ustuni” standart atmosferasi.', h: 'p = ρgh ni ifodalang.' },
  },
  // 3
  {
    t: 'num', a: 10.3, u: 'm', d: 2, tol: 0.02,
    en: { p: 'How tall would a barometer filled with water (1000 kg/m³) have to be at 1.01 × 10⁵ Pa? (g = 9.81 N/kg)', s: ['h = p / (ρ g)', '= 1.01 × 10⁵ / (1000 × 9.81)', '≈ 10.3 m'], e: 'Over 10 m — which is why mercury, 13.6 times denser, is used in barometers.', h: 'Same formula, water density.' },
    uz: { p: '1.01 × 10⁵ Pa da suv (1000 kg/m³) bilan toʻldirilgan barometr qanchalik baland boʻlishi kerak edi? (g = 9.81 N/kg)', s: ['h = p / (ρ g)', '= 1.01 × 10⁵ / (1000 × 9.81)', '≈ 10.3 m'], e: '10 m dan ortiq — shuning uchun barometrlarda 13.6 baravar zichroq simob ishlatiladi.', h: 'Xuddi shu formula, suv zichligi.' },
  },
  // 4
  {
    t: 'num', a: 150000, u: 'N', d: 2,
    en: { p: 'What force does atmospheric pressure (1.0 × 10⁵ Pa) exert on one side of a 1.5 m² window?', s: ['F = p A', '= 1.0 × 10⁵ × 1.5', '= 1.5 × 10⁵ N'], e: 'The weight of about 15 tonnes! It does not break the window because the air on the other side pushes back just as hard.', h: 'F = pA.' },
    uz: { p: 'Atmosfera bosimi (1.0 × 10⁵ Pa) 1.5 m² derazaning bir tomoniga qanday kuch bilan taʼsir qiladi?', s: ['F = p A', '= 1.0 × 10⁵ × 1.5', '= 1.5 × 10⁵ N'], e: 'Taxminan 15 tonna ogʻirligi! U derazani sindirmaydi, chunki narigi tomondagi havo xuddi shunday kuchli orqaga bosadi.', h: 'F = pA.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'We are not crushed by the atmosphere because the fluids inside our bodies push outwards with an equal pressure.', e: 'True. The pressures inside and outside balance, so we do not notice the enormous forces involved.', h: 'Balanced pressures.' },
    uz: { p: 'Bizni atmosfera ezib tashlamaydi, chunki tanamiz ichidagi suyuqliklar teng bosim bilan tashqariga bosadi.', e: 'Toʻgʻri. Ichki va tashqi bosimlar muvozanatlashadi, shuning uchun biz ishtirok etayotgan ulkan kuchlarni sezmaymiz.', h: 'Muvozanatlangan bosimlar.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does drinking through a straw work?', o: ['You lower the pressure in the straw, and atmospheric pressure on the drink pushes it up', 'Your mouth pulls the liquid up by suction force', 'The drink is attracted to your lips', 'Gravity pulls the drink upwards'], e: '“Suction” is really the atmosphere pushing. On the Moon, with no air, a straw would not work.', h: 'The atmosphere does the pushing.' },
    uz: { p: 'Somoncha orqali ichish qanday ishlaydi?', o: ['Somonchadagi bosimni pasaytirasiz va ichimlikka taʼsir qiluvchi atmosfera bosimi uni yuqoriga itaradi', 'Ogʻzingiz suyuqlikni soʻrish kuchi bilan yuqoriga tortadi', 'Ichimlik lablaringizga tortiladi', 'Ogʻirlik kuchi ichimlikni yuqoriga tortadi'], e: '“Soʻrish” aslida atmosferaning itarishi. Havo yoʻq Oyda somoncha ishlamasdi.', h: 'Itarishni atmosfera bajaradi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In 1654, teams of horses could not pull apart two metal hemispheres with the air pumped out from between them. Why?', o: ['Atmospheric pressure pressed the hemispheres together with an enormous force, with no air inside to push back', 'The hemispheres were welded', 'The vacuum pulled them together magnetically', 'The horses were too weak'], e: 'The Magdeburg hemispheres showed how large atmospheric forces are when they are not balanced.', h: 'Unbalanced pressure.' },
    uz: { p: '1654 yilda otlar toʻdasi oraligʻidan havo soʻrib olingan ikki metall yarim sharni ajrata olmagan. Nima uchun?', o: ['Atmosfera bosimi yarim sharlarni ulkan kuch bilan bir-biriga bosgan, ichida esa orqaga bosadigan havo boʻlmagan', 'Yarim sharlar payvandlangan edi', 'Vakuum ularni magnit kuch bilan tortgan', 'Otlar juda kuchsiz edi'], e: 'Magdeburg yarim sharlari atmosfera kuchlari muvozanatlashmaganda qanchalik katta ekanini koʻrsatdi.', h: 'Muvozanatlashmagan bosim.' },
  },
  // 8
  {
    t: 'num', a: 1177, u: 'Pa', d: 2, tol: 0.02,
    en: { p: 'Air near the ground has a density of about 1.2 kg/m³. By roughly how much does the pressure fall when you climb a 100 m tower? (Δp = ρ g h, g = 9.81 N/kg)', s: ['Δp = ρ g h', '= 1.2 × 9.81 × 100', '≈ 1177 Pa'], e: 'About 1% of atmospheric pressure — enough for a sensitive barometer to act as an altimeter.', h: 'Δp = ρgh for the air.' },
    uz: { p: 'Yer yaqinidagi havo zichligi taxminan 1.2 kg/m³. 100 m minoraga koʻtarilganda bosim taxminan qanchaga kamayadi? (Δp = ρ g h, g = 9.81 N/kg)', s: ['Δp = ρ g h', '= 1.2 × 9.81 × 100', '≈ 1177 Pa'], e: 'Atmosfera bosimining taxminan 1% i — sezgir barometrning altimetr sifatida ishlashi uchun yetarli.', h: 'Havo uchun Δp = ρgh.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each instrument with what it measures.', pairs: [['Barometer', 'atmospheric pressure'], ['Altimeter', 'height, from the fall in air pressure'], ['Manometer', 'the pressure of a gas relative to the atmosphere'], ['Tyre gauge', 'pressure above atmospheric inside a tyre']], e: 'Several of these work on the same principle: comparing a pressure with a known reference.', h: 'Air, height, gas, tyre.' },
    uz: { p: 'Har bir asbobni u oʻlchaydigan kattalik bilan moslang.', pairs: [['Barometr', 'atmosfera bosimi'], ['Altimetr', 'havo bosimining pasayishidan balandlik'], ['Manometr', 'gaz bosimining atmosferaga nisbatan qiymati'], ['Shina oʻlchagichi', 'shina ichidagi atmosferadan yuqori bosim']], e: 'Bularning bir nechtasi bir xil prinsipda ishlaydi: bosimni maʼlum tayanch bilan solishtirish.', h: 'Havo, balandlik, gaz, shina.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student explains how air pressure changes with height. Which line is wrong?', lines: ['Pressure comes from the weight of the air above', 'As you climb higher, the pressure increases because you are closer to the Sun', 'There is less air above you at the top of a mountain', 'So the pressure falls with height'], e: 'Pressure DECREASES with height: there is less air above pressing down. The Sun has nothing to do with it.', h: 'More or less air above?' },
    uz: { p: 'Oʻquvchi havo bosimi balandlik bilan qanday oʻzgarishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Bosim yuqoridagi havo ogʻirligidan kelib chiqadi', 'Yuqoriga koʻtarilgan sari bosim ortadi, chunki siz Quyoshga yaqinroqsiz', 'Togʻ choʻqqisida ustingizda kamroq havo bor', 'Shuning uchun bosim balandlik bilan kamayadi'], e: 'Bosim balandlik bilan KAMAYADI: ustda pastga bosadigan havo kamroq. Quyoshning bunga aloqasi yoʻq.', h: 'Ustda havo koʻpmi yoki kammi?' },
  },
  // 11
  {
    t: 'order', d: 1,
    en: { p: 'Put these places in order from highest air pressure to lowest.', items: ['A beach at sea level', 'A city at 1 km altitude', 'A mountain hut at 3 km', 'An airliner cruising at 10 km'], e: 'The higher you go, the less air there is above you, so the lower the pressure.', h: 'Lowest altitude has the highest pressure.' },
    uz: { p: 'Bu joylarni eng yuqori havo bosimidan eng pastigacha tartiblang.', items: ['Dengiz sathidagi sohil', '1 km balandlikdagi shahar', '3 km dagi togʻ kulbasi', '10 km da uchayotgan layner'], e: 'Qanchalik yuqori koʻtarilsangiz, ustingizda havo shunchalik kam, demak bosim shunchalik past.', h: 'Eng past balandlikda bosim eng yuqori.' },
  },
  // 12
  {
    t: 'fill', a: 101300, u: 'Pa', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Weather maps often show pressure in hectopascals: 1013 hPa = ___ Pa.', e: '1 hPa = 100 Pa, so 1013 hPa = 101 300 Pa — standard sea-level pressure.', h: '1 hPa = 100 Pa.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ob-havo xaritalari koʻpincha bosimni gektopaskallarda koʻrsatadi: 1013 hPa = ___ Pa.', e: '1 hPa = 100 Pa, demak 1013 hPa = 101 300 Pa — standart dengiz sathi bosimi.', h: '1 hPa = 100 Pa.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does water boil at below 100 °C on a high mountain?', o: ['The air pressure is lower, so water molecules can escape into vapour at a lower temperature', 'The water is colder', 'Mountains have less gravity', 'Water is purer on mountains'], e: 'Boiling happens when the vapour pressure equals the surrounding pressure; with lower outside pressure, that happens at a lower temperature. Cooking takes longer.', h: 'Lower pressure, lower boiling point.' },
    uz: { p: 'Nima uchun baland togʻda suv 100 °C dan past haroratda qaynaydi?', o: ['Havo bosimi pastroq, shuning uchun suv molekulalari pastroq haroratda bugʻga chiqib keta oladi', 'Suv sovuqroq', 'Togʻlarda ogʻirlik kuchi kamroq', 'Togʻlarda suv tozaroq'], e: 'Qaynash bugʻ bosimi atrofdagi bosimga teng boʻlganda sodir boʻladi; tashqi bosim pastroq boʻlganda bu pastroq haroratda sodir boʻladi. Ovqat pishirish uzoqroq davom etadi.', h: 'Pastroq bosim — pastroq qaynash nuqtasi.' },
  },
  // 14
  {
    t: 'num', a: 25, u: 'kPa', d: 2,
    en: { p: 'Air pressure roughly halves for every 5.5 km of height. If it is 100 kPa at sea level, what is it at 11 km, near an airliner’s cruising height?', s: ['11 km = 2 × 5.5 km, so the pressure halves twice', 'p = 100 × ½ × ½', '= 25 kPa'], e: 'That is why aircraft cabins must be pressurised.', h: 'Halve, then halve again.' },
    uz: { p: 'Havo bosimi har 5.5 km balandlikda taxminan ikki baravar kamayadi. Dengiz sathida u 100 kPa boʻlsa, layner parvoz balandligiga yaqin 11 km da qancha?', s: ['11 km = 2 × 5.5 km, demak bosim ikki marta ikki baravar kamayadi', 'p = 100 × ½ × ½', '= 25 kPa'], e: 'Shuning uchun samolyot salonlari germetik va bosim ostida boʻlishi kerak.', h: 'Ikkiga boʻling, soʻng yana ikkiga boʻling.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a rubber suction cup stick to a smooth wall?', o: ['Pressing it squeezes air out, so the pressure inside is low and atmospheric pressure outside pushes it against the wall', 'It is glued by the rubber', 'The wall attracts rubber', 'It works by static electricity'], e: 'Like the straw and the hemispheres, the cup is held by the atmosphere pushing, not by any “suction” pulling.', h: 'Pressure difference.' },
    uz: { p: 'Rezina soʻrgʻich silliq devorga qanday yopishadi?', o: ['Uni bosish havoni siqib chiqaradi, shuning uchun ichkaridagi bosim past va tashqaridagi atmosfera bosimi uni devorga bosadi', 'U rezina bilan yopishtirilgan', 'Devor rezinani tortadi', 'U statik elektr bilan ishlaydi'], e: 'Somoncha va yarim sharlar kabi, soʻrgʻichni hech qanday “soʻrish” emas, atmosferaning itarishi ushlab turadi.', h: 'Bosimlar farqi.' },
  },
  // 16
  {
    t: 'num', a: 200, u: 'N', d: 2,
    en: { p: 'A suction cup of area 0.0020 m² has almost no air inside. What force would be needed to pull it straight off the wall? (p_atm = 1.0 × 10⁵ Pa)', s: ['F = Δp × A', '= 1.0 × 10⁵ × 0.0020', '= 200 N'], e: 'About the weight of a 20 kg mass — surprisingly strong for a small cup.', h: 'F = pA.' },
    uz: { p: 'Yuzasi 0.0020 m² boʻlgan soʻrgʻich ichida deyarli havo yoʻq. Uni devordan toʻgʻri tortib olish uchun qanday kuch kerak? (p_atm = 1.0 × 10⁵ Pa)', s: ['F = Δp × A', '= 1.0 × 10⁵ × 0.0020', '= 200 N'], e: 'Taxminan 20 kg massa ogʻirligi — kichik soʻrgʻich uchun hayratlanarli darajada kuchli.', h: 'F = pA.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Falling atmospheric pressure often signals that wet, stormy weather is coming.', e: 'True. Low-pressure systems bring rising air, clouds and rain; high pressure usually brings settled weather.', h: 'Barometers forecast weather.' },
    uz: { p: 'Atmosfera bosimining pasayishi koʻpincha nam, boʻronli ob-havo kelayotganidan dalolat beradi.', e: 'Toʻgʻri. Past bosim tizimlari koʻtariluvchi havo, bulutlar va yomgʻir olib keladi; yuqori bosim odatda barqaror ob-havo olib keladi.', h: 'Barometrlar ob-havoni bashorat qiladi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are aircraft cabins pressurised?', o: ['At cruising height the outside pressure is too low for passengers to breathe enough oxygen', 'To make the plane fly faster', 'To keep the cabin cold', 'To reduce noise'], e: 'Cabins are typically kept at the pressure found about 2 km above sea level.', h: 'Too little air outside.' },
    uz: { p: 'Nima uchun samolyot salonlari bosim ostida saqlanadi?', o: ['Parvoz balandligida tashqi bosim yoʻlovchilar yetarlicha kislorod bilan nafas olishi uchun juda past', 'Samolyotni tezroq uchirish uchun', 'Salonni sovuq saqlash uchun', 'Shovqinni kamaytirish uchun'], e: 'Salonlar odatda dengiz sathidan taxminan 2 km balanddagi bosimda saqlanadi.', h: 'Tashqarida havo juda kam.' },
  },
  // 19
  {
    t: 'num', a: 321, u: 'kPa', d: 2,
    en: { p: 'A tyre gauge reads 220 kPa — the pressure above atmospheric. What is the absolute pressure inside the tyre? (p_atm = 101 kPa)', s: ['p_absolute = p_gauge + p_atm', '= 220 + 101', '= 321 kPa'], e: 'Gauges read zero at atmospheric pressure, so the atmosphere must be added to get the true pressure.', h: 'Add atmospheric pressure.' },
    uz: { p: 'Shina oʻlchagichi 220 kPa koʻrsatadi — atmosferadan yuqori bosim. Shina ichidagi absolyut bosim qancha? (p_atm = 101 kPa)', s: ['p_absolyut = p_oʻlchagich + p_atm', '= 220 + 101', '= 321 kPa'], e: 'Oʻlchagichlar atmosfera bosimida nol koʻrsatadi, shuning uchun haqiqiy bosimni olish uchun atmosferani qoʻshish kerak.', h: 'Atmosfera bosimini qoʻshing.' },
  },
  // 20
  {
    t: 'num', a: 100000, u: 'Pa', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: you seal the nozzle of a syringe with a plunger area of 2.5 × 10⁻⁴ m² and pull the plunger out slowly with a force meter. It needs 25 N to keep moving (after allowing for friction). Estimate atmospheric pressure.', s: ['With a vacuum inside, the force balances atmospheric pressure on the plunger', 'p = F / A = 25 / 2.5 × 10⁻⁴', '= 1.0 × 10⁵ Pa'], e: 'A simple syringe and force meter give a good estimate of the pressure of the air around us.', h: 'p = F / A.' },
    uz: { p: 'Amaliy: porshen yuzasi 2.5 × 10⁻⁴ m² boʻlgan shpritsning uchini yopib, porshenni dinamometr bilan sekin tortasiz. Uni harakatda saqlash uchun (ishqalanishni hisobga olgandan keyin) 25 N kerak. Atmosfera bosimini baholang.', s: ['Ichkarida vakuum boʻlganda kuch porshenga taʼsir qiluvchi atmosfera bosimini muvozanatlaydi', 'p = F / A = 25 / 2.5 × 10⁻⁴', '= 1.0 × 10⁵ Pa'], e: 'Oddiy shprits va dinamometr atrofimizdagi havo bosimini yaxshi baholaydi.', h: 'p = F / A.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: how do you allow for friction in the syringe experiment?', o: ['First pull the plunger with the nozzle open and record the force needed; subtract this from the sealed-nozzle force', 'Ignore it, because syringes have no friction', 'Add the friction force to the sealed reading', 'Pull faster to remove friction'], e: 'With the nozzle open, air flows in freely, so the force measured is just friction. Subtracting it isolates the atmospheric force.', h: 'Measure friction on its own.' },
    uz: { p: 'Amaliy: shprits tajribasida ishqalanishni qanday hisobga olasiz?', o: ['Avval porshenni uchi ochiq holda tortib, kerakli kuchni yozib olish; buni yopiq uchli kuchdan ayirish', 'Uni eʼtiborsiz qoldirish, chunki shpritslarda ishqalanish yoʻq', 'Ishqalanish kuchini yopiq koʻrsatkichga qoʻshish', 'Ishqalanishni yoʻqotish uchun tezroq tortish'], e: 'Uchi ochiq boʻlganda havo erkin kiradi, shuning uchun oʻlchangan kuch faqat ishqalanish. Uni ayirish atmosfera kuchini ajratib oladi.', h: 'Ishqalanishni alohida oʻlchang.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Mercury is used in barometers because its high density means the column only needs to be about 76 cm tall.', e: 'True. A water barometer would need a tube over 10 m tall.', h: 'Dense liquid, short column.' },
    uz: { p: 'Barometrlarda simob ishlatiladi, chunki uning yuqori zichligi ustun atigi taxminan 76 sm baland boʻlishini bildiradi.', e: 'Toʻgʻri. Suvli barometrga 10 m dan baland naycha kerak boʻlardi.', h: 'Zich suyuqlik, qisqa ustun.' },
  },
  // 23
  {
    t: 'num', a: 98100, u: 'Pa', d: 2,
    en: { p: 'What extra pressure does 10 m of water (1000 kg/m³) add on a diver? (g = 9.81 N/kg)', s: ['p = ρ g h', '= 1000 × 9.81 × 10', '= 98 100 Pa'], e: 'Ten metres of water adds about one extra atmosphere of pressure.', h: 'p = ρgh.' },
    uz: { p: '10 m suv (1000 kg/m³) gʻavvosga qanday qoʻshimcha bosim qoʻshadi? (g = 9.81 N/kg)', s: ['p = ρ g h', '= 1000 × 9.81 × 10', '= 98 100 Pa'], e: 'Oʻn metr suv taxminan bitta qoʻshimcha atmosfera bosimini qoʻshadi.', h: 'p = ρgh.' },
  },
  // 24
  {
    t: 'num', a: 199, u: 'kPa', d: 2, tol: 0.02,
    en: { p: 'What is the total pressure on a diver 10 m below the surface, including the atmosphere (101 kPa)?', s: ['p = p_atm + ρ g h', '= 101 + 98.1', '≈ 199 kPa'], e: 'About twice the pressure at the surface.', h: 'Add the atmosphere to the water pressure.' },
    uz: { p: 'Atmosferani (101 kPa) hisobga olganda sirtdan 10 m pastdagi gʻavvosga taʼsir qiluvchi umumiy bosim qancha?', s: ['p = p_atm + ρ g h', '= 101 + 98.1', '≈ 199 kPa'], e: 'Sirtdagi bosimdan taxminan ikki baravar koʻp.', h: 'Suv bosimiga atmosferani qoʻshing.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A plastic bottle sealed at the top of a mountain is crushed when brought down to the valley. Why?', o: ['The air inside is at the low mountain pressure; the higher valley pressure outside squashes the bottle', 'The bottle shrinks in the warmth', 'The air inside leaks out', 'Gravity is stronger in the valley'], e: 'The pressure difference across the bottle wall pushes it inwards until the inside pressure rises to match.', h: 'Low inside, high outside.' },
    uz: { p: 'Togʻ choʻqqisida yopilgan plastik shisha vodiyga tushirilganda ezilib qoladi. Nima uchun?', o: ['Ichidagi havo past togʻ bosimida; tashqaridagi yuqoriroq vodiy bosimi shishani ezadi', 'Shisha issiqda qisqaradi', 'Ichidagi havo sizib chiqadi', 'Vodiyda ogʻirlik kuchi kuchliroq'], e: 'Shisha devoridagi bosimlar farqi uni ichki bosim tenglashguncha ichkariga itaradi.', h: 'Ichkarida past, tashqarida yuqori.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Atmospheric pressure acts equally in all directions at a point — sideways and upwards as well as downwards.', e: 'True. That is why a glass of water covered with card can be turned upside down: the air pushes up on the card.', h: 'Pressure acts in all directions.' },
    uz: { p: 'Atmosfera bosimi nuqtada barcha yoʻnalishlarda — pastga bilan birga yon tomonga va yuqoriga ham teng taʼsir qiladi.', e: 'Toʻgʻri. Shuning uchun karton bilan yopilgan suvli stakanni agʻdarish mumkin: havo kartonni yuqoriga bosadi.', h: 'Bosim barcha yoʻnalishlarda taʼsir qiladi.' },
  },
]);

export const aAtmosphere: Lesson = {
  id: 'a-atmosphere',
  title: 'Atmospheric Pressure',
  tagline: 'Living at the bottom of an ocean of air',
  level: 2,
  hook: 'Pump the air out from between two metal bowls and sixteen horses cannot pull them apart. Nothing is holding them together — so what is pushing them?',
  teaser: 'Next time: what atoms are made of, and how we found out.',
  concepts: [
    { heading: 'The weight of the air', body: 'We live at the bottom of a deep ocean of air. Its weight gives an **atmospheric pressure** of about **1.0 × 10⁵ Pa** (1013 hPa) at sea level, acting **in all directions**. Inside our bodies an equal pressure pushes out, so we feel nothing.' },
    { heading: 'Barometers', body: 'Atmospheric pressure can hold up a column of liquid: **h = p / ρg**. Mercury rises about **76 cm**; water would need over **10 m**. Falling barometer readings often signal stormy weather.' },
    { heading: 'Pressure and height', body: 'Higher up there is less air above, so **pressure falls with altitude** — roughly halving every 5.5 km. Water boils below 100 °C on mountains, ears pop in aircraft, and cabins must be pressurised.' },
    { heading: '“Suction” is really pushing', body: 'Straws, suction cups and the Magdeburg hemispheres all work by **lowering the pressure** on one side and letting the **atmosphere push** from the other. Under water, every 10 m adds about one more atmosphere.' },
  ],
  formulas: [
    {
      name: 'Pressure of a fluid column',
      expr: 'p = ρ g h',
      vars: [
        { sym: 'p', meaning: 'pressure due to the column', unit: 'Pa' },
        { sym: 'ρ', meaning: 'density of the fluid', unit: 'kg/m³' },
        { sym: 'g', meaning: 'gravitational field strength', unit: 'N/kg' },
        { sym: 'h', meaning: 'height of the column', unit: 'm' },
      ],
      note: 'Standard atmosphere ≈ 1.01 × 10⁵ Pa = 1013 hPa. Absolute pressure = gauge pressure + atmospheric pressure.',
    },
  ],
  visual: { kind: 'pressure', caption: 'Pressure in a fluid grows with depth. At the bottom of the atmosphere, the air above presses on every surface with about 100 000 N per square metre.' },
  worked: {
    title: 'A mercury barometer',
    steps: ['p_atm = 1.01 × 10⁵ Pa, ρ_mercury = 13 600 kg/m³', 'h = p / ρg = 1.01 × 10⁵ / (13 600 × 9.81)', 'h ≈ 0.757 m, about 76 cm', 'A water barometer would need h ≈ 10.3 m'],
  },
  objectives: ['Explain the cause and size of atmospheric pressure', 'Use p = ρgh for barometers and depths', 'Explain how pressure changes with altitude and how straws and suction cups work'],
  realWorld: 'Aircraft altimeters are really barometers: they measure the outside air pressure and convert it into height, which is why pilots reset them to the local pressure before landing.',
  questions: atmQs.questions,
  review: ['Atmospheric pressure ≈ 1.0 × 10⁵ Pa at sea level, in all directions.', 'Barometer: h = p / ρg (76 cm of mercury).', 'Pressure falls with altitude.', '“Suction” is the atmosphere pushing; 10 m of water adds about 1 atmosphere.'],
};

export const aAtmosphereUz: LessonPack = {
  c: [
    ['Havo ogʻirligi', 'Biz chuqur havo okeanining tubida yashaymiz. Uning ogʻirligi dengiz sathida taxminan **1.0 × 10⁵ Pa** (1013 hPa) **atmosfera bosimini** beradi va u **barcha yoʻnalishlarda** taʼsir qiladi. Tanamiz ichida teng bosim tashqariga bosadi, shuning uchun biz hech narsani sezmaymiz.'],
    ['Barometrlar', 'Atmosfera bosimi suyuqlik ustunini ushlab tura oladi: **h = p / ρg**. Simob taxminan **76 sm** koʻtariladi; suvga **10 m** dan ortiq kerak boʻlardi. Barometr koʻrsatkichining pasayishi koʻpincha boʻronli ob-havodan dalolat beradi.'],
    ['Bosim va balandlik', 'Yuqorida ustda kamroq havo bor, shuning uchun **bosim balandlik bilan kamayadi** — taxminan har 5.5 km da ikki baravar. Togʻlarda suv 100 °C dan past qaynaydi, samolyotda quloq bitadi va salonlar bosim ostida saqlanishi kerak.'],
    ['“Soʻrish” aslida itarish', 'Somonchalar, soʻrgʻichlar va Magdeburg yarim sharlari bir tomonda **bosimni pasaytirib**, ikkinchi tomondan **atmosferaga itarishga** imkon berib ishlaydi. Suv ostida har 10 m taxminan yana bitta atmosfera qoʻshadi.'],
  ],
  f: [{ n: 'Suyuqlik ustuni bosimi', v: ['ustun hosil qilgan bosim', 'suyuqlik zichligi', 'gravitatsion maydon kuchlanganligi', 'ustun balandligi'], note: 'Standart atmosfera ≈ 1.01 × 10⁵ Pa = 1013 hPa. Absolyut bosim = oʻlchagich bosimi + atmosfera bosimi.' }],
  cap: 'Suyuqlikdagi bosim chuqurlik bilan oʻsadi. Atmosfera tubida ustdagi havo har bir sirtga kvadrat metrga taxminan 100 000 N bilan bosadi.',
  w: { t: 'Simobli barometr', s: ['p_atm = 1.01 × 10⁵ Pa, ρ_simob = 13 600 kg/m³', 'h = p / ρg = 1.01 × 10⁵ / (13 600 × 9.81)', 'h ≈ 0.757 m, taxminan 76 sm', 'Suvli barometrga h ≈ 10.3 m kerak boʻlardi'] },
  obj: ['Atmosfera bosimining sababi va kattaligini tushuntirish', 'Barometrlar va chuqurliklar uchun p = ρgh dan foydalanish', 'Bosim balandlik bilan qanday oʻzgarishini hamda somonchalar va soʻrgʻichlar qanday ishlashini tushuntirish'],
  rw: 'Samolyot altimetrlari aslida barometrlar: ular tashqi havo bosimini oʻlchab, uni balandlikka aylantiradi, shuning uchun uchuvchilar qoʻnishdan oldin ularni mahalliy bosimga qayta sozlaydi.',
  r: ['Dengiz sathida atmosfera bosimi ≈ 1.0 × 10⁵ Pa, barcha yoʻnalishlarda.', 'Barometr: h = p / ρg (76 sm simob).', 'Bosim balandlik bilan kamayadi.', '“Soʻrish” — atmosferaning itarishi; 10 m suv taxminan 1 atmosfera qoʻshadi.'],
  hk: 'Ikki metall kosacha orasidan havoni soʻrib oling — oʻn olti ot ularni ajrata olmaydi. Ularni hech narsa ushlab turmaydi — unda nima ularni itaryapti?',
  tz: 'Keyingi safar: atomlar nimadan tuzilgan va biz buni qanday bilib oldik.',
  q: atmQs.uz,
};

export const NEW_ADV_3 = [
  { unitId: 'advanced-u7', lesson: aViscosity, uz: aViscosityUz, title: 'Qovushqoqlik va chegaraviy tezlik', tagline: 'Quyuq suyuqliklar narsalarni qanday sekinlashtiradi', prediction: { en: 'A marble is dropped into a tall jar of honey. Do you think it keeps speeding up all the way down, or settles to a steady speed?', uz: 'Sharcha baland asalli bankaga tashlanadi. Sizningcha, u butun yoʻl davomida tezlashishda davom etadimi yoki barqaror tezlikka kiradimi?' } },
  { unitId: 'advanced-u7', lesson: aHydraulics, uz: aHydraulicsUz, title: 'Gidravlika va Paskal qonuni', tagline: 'Suyuqliklar bilan kuchni koʻpaytirish', prediction: { en: 'A mechanic lifts a car with a small hand pump full of oil. Do you think the oil gives more energy out than the mechanic puts in?', uz: 'Mexanik mashinani moyga toʻla kichik qoʻl nasosi bilan koʻtaradi. Sizningcha, moy mexanik kiritganidan koʻproq energiya beradimi?' } },
  { unitId: 'advanced-u7', lesson: aAtmosphere, uz: aAtmosphereUz, title: 'Atmosfera bosimi', tagline: 'Havo okeanining tubida yashash', prediction: { en: 'When you drink through a straw, do you think your mouth pulls the drink up, or something else pushes it?', uz: 'Somoncha orqali ichganingizda, sizningcha, ogʻzingiz ichimlikni tortadimi yoki uni boshqa narsa itaradimi?' } },
];
