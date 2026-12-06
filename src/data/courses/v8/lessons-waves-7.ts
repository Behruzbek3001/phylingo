import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 7 (unit “Light and Optics”): dispersion, colour, the eye. */

// ─────────────────────────────── Dispersion ───────────────────────────────

const dispQs = bank('w-dispersion', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is dispersion?', o: ['The splitting of white light into its colours because each colour refracts by a different amount', 'The reflection of light from a mirror', 'The fading of light with distance', 'The bending of light round an obstacle'], e: 'The refractive index of glass is slightly different for each wavelength, so each colour bends by a slightly different angle.', h: 'A prism makes a spectrum.' },
    uz: { p: 'Dispersiya nima?', o: ['Har bir rang turlicha sinishi sababli oq yorugʻlikning ranglarga ajralishi', 'Yorugʻlikning koʻzgudan qaytishi', 'Yorugʻlikning masofa bilan xiralashishi', 'Yorugʻlikning toʻsiqni aylanib oʻtishi'], e: 'Shishaning sindirish koʻrsatkichi har bir toʻlqin uzunligi uchun biroz farq qiladi, shuning uchun har bir rang biroz boshqacha burchakka egiladi.', h: 'Prizma spektr hosil qiladi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which colour is bent the most by a glass prism?', o: ['Violet', 'Red', 'Green', 'All colours bend equally'], e: 'Glass has a slightly higher refractive index for short wavelengths, so violet slows the most and bends the most; red bends the least.', h: 'Shortest wavelength.' },
    uz: { p: 'Shisha prizma qaysi rangni eng koʻp egadi?', o: ['Binafsha', 'Qizil', 'Yashil', 'Barcha ranglar bir xil egiladi'], e: 'Shishaning qisqa toʻlqin uzunliklari uchun sindirish koʻrsatkichi biroz kattaroq, shuning uchun binafsha eng koʻp sekinlashadi va eng koʻp egiladi; qizil eng kam egiladi.', h: 'Eng qisqa toʻlqin uzunligi.' },
  },
  // 3
  {
    t: 'order', d: 1,
    en: { p: 'Put the colours of the visible spectrum in order, starting from the one bent least by a prism.', items: ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet'], e: 'Red has the longest wavelength and bends least; violet has the shortest and bends most.', h: 'Longest wavelength first.' },
    uz: { p: 'Koʻrinadigan spektr ranglarini prizma eng kam egadiganidan boshlab tartiblang.', items: ['Qizil', 'Zargʻaldoq', 'Sariq', 'Yashil', 'Koʻk', 'Binafsha'], e: 'Qizilning toʻlqin uzunligi eng uzun va u eng kam egiladi; binafshaniki eng qisqa va u eng koʻp egiladi.', h: 'Eng uzun toʻlqin uzunligi birinchi.' },
  },
  // 4
  {
    t: 'num', a: 467, u: 'nm', d: 2, tol: 0.02,
    en: { p: 'Red light of wavelength 700 nm in air enters glass with refractive index 1.5. What is its wavelength in the glass?', s: ['λ_glass = λ_air / n', '= 700 / 1.5', '≈ 467 nm'], e: 'The light slows down by a factor of 1.5 but keeps its frequency, so its wavelength shrinks by the same factor.', h: 'Divide by n.' },
    uz: { p: 'Havoda toʻlqin uzunligi 700 nm boʻlgan qizil yorugʻlik sindirish koʻrsatkichi 1.5 boʻlgan shishaga kiradi. Shishada uning toʻlqin uzunligi qancha?', s: ['λ_shisha = λ_havo / n', '= 700 / 1.5', '≈ 467 nm'], e: 'Yorugʻlik 1.5 baravar sekinlashadi, lekin chastotasini saqlaydi, shuning uchun toʻlqin uzunligi xuddi shuncha qisqaradi.', h: 'n ga boʻling.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'When light enters glass, its frequency stays the same while its speed and wavelength decrease.', e: 'True. The frequency is set by the source; the colour you would see does not change inside the glass.', h: 'Frequency is fixed by the source.' },
    uz: { p: 'Yorugʻlik shishaga kirganda uning chastotasi oʻzgarmaydi, tezligi va toʻlqin uzunligi esa kamayadi.', e: 'Toʻgʻri. Chastotani manba belgilaydi; shisha ichida koʻradigan rangingiz oʻzgarmaydi.', h: 'Chastotani manba belgilaydi.' },
  },
  // 6
  {
    t: 'num', a: 198700000, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'A type of glass has n = 1.51 for red light. How fast does red light travel in it? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.51', '≈ 1.987 × 10⁸ m/s'], e: 'Red light travels at about two-thirds of its speed in a vacuum.', h: 'v = c / n.' },
    uz: { p: 'Bir turdagi shishada qizil yorugʻlik uchun n = 1.51. Unda qizil yorugʻlik qanchalik tez tarqaladi? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.51', '≈ 1.987 × 10⁸ m/s'], e: 'Qizil yorugʻlik vakuumdagi tezligining taxminan uchdan ikkisi bilan tarqaladi.', h: 'v = c / n.' },
  },
  // 7
  {
    t: 'num', a: 196100000, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'The same glass has n = 1.53 for violet light. How fast does violet light travel in it? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.53', '≈ 1.961 × 10⁸ m/s'], e: 'Violet is about 1% slower than red in this glass — a tiny difference, but enough to fan white light into a spectrum.', h: 'v = c / n.' },
    uz: { p: 'Oʻsha shishada binafsha yorugʻlik uchun n = 1.53. Unda binafsha yorugʻlik qanchalik tez tarqaladi? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.53', '≈ 1.961 × 10⁸ m/s'], e: 'Bu shishada binafsha qizildan taxminan 1% sekinroq — kichik farq, lekin oq yorugʻlikni spektrga yoyish uchun yetarli.', h: 'v = c / n.' },
  },
  // 8
  {
    t: 'num', a: 25.2, u: '°', d: 3, tol: 0.02,
    en: { p: 'White light hits this glass at 40° to the normal. What is the angle of refraction for red light (n = 1.51)?', s: ['sin r = sin 40° / 1.51 = 0.643 / 1.51', 'sin r = 0.426', 'r ≈ 25.2°'], e: 'Violet (n = 1.53) refracts to about 24.8°, so the colours leave the surface about 0.35° apart.', h: 'Snell’s law: sin i = n sin r.' },
    uz: { p: 'Oq yorugʻlik bu shishaga normalga 40° burchak ostida tushadi. Qizil yorugʻlik uchun sinish burchagi qancha (n = 1.51)?', s: ['sin r = sin 40° / 1.51 = 0.643 / 1.51', 'sin r = 0.426', 'r ≈ 25.2°'], e: 'Binafsha (n = 1.53) taxminan 24.8° ga sinadi, shuning uchun ranglar sirtdan taxminan 0.35° farq bilan chiqadi.', h: 'Snell qonuni: sin i = n sin r.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a rainbow form?', o: ['Sunlight is refracted, dispersed and reflected inside raindrops, sending each colour back at a slightly different angle', 'Sunlight reflects off clouds', 'Raindrops are coloured', 'The sky absorbs some colours'], e: 'Each raindrop acts like a tiny prism with a mirror at the back. Red returns at about 42° to the anti-solar direction, violet at about 40°.', h: 'Raindrops as prisms.' },
    uz: { p: 'Kamalak qanday hosil boʻladi?', o: ['Quyosh nuri yomgʻir tomchilari ichida sinadi, dispersiyalanadi va qaytadi, har bir rangni biroz boshqacha burchakda qaytaradi', 'Quyosh nuri bulutlardan qaytadi', 'Yomgʻir tomchilari rangli', 'Osmon baʼzi ranglarni yutadi'], e: 'Har bir yomgʻir tomchisi orqasida koʻzgusi bor kichkina prizma kabi ishlaydi. Qizil Quyoshga qarama-qarshi yoʻnalishga taxminan 42° da, binafsha taxminan 40° da qaytadi.', h: 'Yomgʻir tomchilari prizma sifatida.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where must the Sun be for you to see a rainbow?', o: ['Behind you, with rain in front of you', 'In front of you, behind the rain', 'Directly overhead', 'Below the horizon'], e: 'The light is reflected back from the drops, so the rainbow appears opposite the Sun — which is why rainbows are seen in the morning or late afternoon.', h: 'The drops send light back towards the Sun.' },
    uz: { p: 'Kamalakni koʻrishingiz uchun Quyosh qayerda boʻlishi kerak?', o: ['Orqangizda, yomgʻir esa oldingizda', 'Oldingizda, yomgʻir ortida', 'Toʻgʻri tepada', 'Ufqdan pastda'], e: 'Yorugʻlik tomchilardan orqaga qaytadi, shuning uchun kamalak Quyoshga qarama-qarshi tomonda koʻrinadi — shu sababli kamalaklar ertalab yoki kech tushda koʻrinadi.', h: 'Tomchilar yorugʻlikni Quyosh tomonga qaytaradi.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains why a prism makes a spectrum. Which line is wrong?', lines: ['White light is a mixture of all the colours', 'Glass has a slightly different refractive index for each colour', 'Red light has the highest refractive index, so it bends the most', 'So the colours leave the prism at different angles'], e: 'It is VIOLET that has the highest refractive index and bends the most; red bends the least.', h: 'Which colour bends most?' },
    uz: { p: 'Oʻquvchi prizma nima uchun spektr hosil qilishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Oq yorugʻlik barcha ranglar aralashmasi', 'Shishaning sindirish koʻrsatkichi har bir rang uchun biroz farq qiladi', 'Qizil yorugʻlikning sindirish koʻrsatkichi eng katta, shuning uchun u eng koʻp egiladi', 'Shuning uchun ranglar prizmadan turli burchaklarda chiqadi'], e: 'Sindirish koʻrsatkichi eng katta va eng koʻp egiladigani — BINAFSHA; qizil eng kam egiladi.', h: 'Qaysi rang eng koʻp egiladi?' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Newton passed a spectrum from one prism into a second, upside-down prism. What came out?', o: ['White light again', 'A wider spectrum', 'Only red light', 'No light'], e: 'The second prism bent the colours back together, proving that white light is a mixture of colours, not that the prism adds colour.', h: 'Undoing the dispersion.' },
    uz: { p: 'Nyuton bir prizmadan chiqqan spektrni ikkinchi, teskari qoʻyilgan prizmaga yoʻnaltirdi. Nima chiqdi?', o: ['Yana oq yorugʻlik', 'Kengroq spektr', 'Faqat qizil yorugʻlik', 'Yorugʻlik chiqmadi'], e: 'Ikkinchi prizma ranglarni yana birga egdi, bu oq yorugʻlik ranglar aralashmasi ekanini, prizma rang qoʻshmasligini isbotladi.', h: 'Dispersiyani bekor qilish.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Light enters glass of refractive index 2.0, so its speed is divided by ___.', e: 'v = c / n, so the speed is divided by 2 — and so is the wavelength.', h: 'v = c / n.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Yorugʻlik sindirish koʻrsatkichi 2.0 boʻlgan shishaga kiradi, shuning uchun uning tezligi ___ ga boʻlinadi.', e: 'v = c / n, demak tezlik 2 ga boʻlinadi — toʻlqin uzunligi ham.', h: 'v = c / n.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Cheap camera lenses show coloured fringes round the edges of objects. What causes this?', o: ['Chromatic aberration: the lens focuses different colours at slightly different distances because of dispersion', 'The sensor is dirty', 'The lens reflects some colours', 'The light is polarised'], e: 'Each colour has its own focal length. Good lenses combine two kinds of glass with different dispersion to cancel the effect.', h: 'Different colours, different focal points.' },
    uz: { p: 'Arzon kamera obyektivlari obyektlar cheti atrofida rangli hoshiyalarni koʻrsatadi. Bunga nima sabab boʻladi?', o: ['Xromatik aberratsiya: dispersiya tufayli linza turli ranglarni biroz turli masofalarda fokuslaydi', 'Sensor iflos', 'Linza baʼzi ranglarni qaytaradi', 'Yorugʻlik qutblangan'], e: 'Har bir rangning oʻz fokus masofasi bor. Yaxshi obyektivlar effektni yoʻqotish uchun dispersiyasi turlicha boʻlgan ikki xil shishani birlashtiradi.', h: 'Turli ranglar, turli fokus nuqtalari.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A prism adds colour to white light.', e: 'False. The colours were already in the white light; the prism only separates them. Newton’s second prism recombined them into white.', h: 'Newton’s two-prism experiment.' },
    uz: { p: 'Prizma oq yorugʻlikka rang qoʻshadi.', e: 'Notoʻgʻri. Ranglar oq yorugʻlikda allaqachon bor edi; prizma ularni faqat ajratadi. Nyutonning ikkinchi prizmasi ularni yana oq rangga birlashtirdi.', h: 'Nyutonning ikki prizmali tajribasi.' },
  },
  // 16
  {
    t: 'num', a: 443, u: 'nm', d: 2, tol: 0.02,
    en: { p: 'Yellow sodium light has a wavelength of 589 nm in air. What is its wavelength in water (n = 1.33)?', s: ['λ_water = λ_air / n', '= 589 / 1.33', '≈ 443 nm'], e: 'Under water the light still looks yellow — your eye responds to its frequency, which has not changed.', h: 'Divide by n.' },
    uz: { p: 'Sariq natriy yorugʻligining havodagi toʻlqin uzunligi 589 nm. Suvda (n = 1.33) uning toʻlqin uzunligi qancha?', s: ['λ_suv = λ_havo / n', '= 589 / 1.33', '≈ 443 nm'], e: 'Suv ostida yorugʻlik baribir sariq koʻrinadi — koʻzingiz oʻzgarmagan chastotasiga javob beradi.', h: 'n ga boʻling.' },
  },
  // 17
  {
    t: 'match', d: 2,
    en: { p: 'Match each observation with its explanation.', pairs: [['A spectrum from a prism', 'each colour has a different refractive index'], ['A rainbow', 'dispersion and reflection in raindrops'], ['Coloured fringes in a cheap lens', 'chromatic aberration'], ['A laser beam through a prism stays one colour', 'the laser contains only one wavelength']], e: 'Dispersion separates wavelengths; a single-wavelength source has nothing to separate.', h: 'What is being separated?' },
    uz: { p: 'Har bir kuzatuvni uning izohi bilan moslang.', pairs: [['Prizmadan chiqqan spektr', 'har bir rangning sindirish koʻrsatkichi turlicha'], ['Kamalak', 'yomgʻir tomchilarida dispersiya va qaytish'], ['Arzon linzadagi rangli hoshiyalar', 'xromatik aberratsiya'], ['Prizmadan oʻtgan lazer nuri bir rangligicha qoladi', 'lazerda faqat bitta toʻlqin uzunligi bor']], e: 'Dispersiya toʻlqin uzunliklarini ajratadi; bitta toʻlqin uzunlikli manbada ajratadigan narsa yoʻq.', h: 'Nima ajratilmoqda?' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Diamond has strong dispersion: its refractive index changes a lot with colour. What does this give a cut diamond?', o: ['“Fire” — flashes of separate colours as light is split inside the stone', 'A deep red colour', 'Complete transparency with no colour', 'A mirror-like surface only'], e: 'Light bouncing inside the facets is spread into colours, so a well-cut diamond sparkles with rainbow flashes.', h: 'Strong splitting of colours.' },
    uz: { p: 'Olmosning dispersiyasi kuchli: uning sindirish koʻrsatkichi rang bilan koʻp oʻzgaradi. Bu qirralangan olmosga nima beradi?', o: ['“Olov” — yorugʻlik tosh ichida ajralganda alohida ranglar chaqnashi', 'Toʻq qizil rang', 'Rangsiz toʻliq shaffoflik', 'Faqat koʻzgusimon sirt'], e: 'Qirralar ichida qaytayotgan yorugʻlik ranglarga yoyiladi, shuning uchun yaxshi qirralangan olmos kamalak chaqnashlari bilan yaltiraydi.', h: 'Ranglarning kuchli ajralishi.' },
  },
  // 19
  {
    t: 'num', a: 2.26, u: '× 10⁸ m/s', d: 2, tol: 0.02,
    en: { p: 'How fast does light travel in water (n = 1.33)? Give your answer in units of 10⁸ m/s. (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 / 1.33 (in units of 10⁸ m/s)', '≈ 2.26'], e: 'About 2.26 × 10⁸ m/s — three-quarters of its speed in a vacuum.', h: 'Divide c by n.' },
    uz: { p: 'Suvda (n = 1.33) yorugʻlik qanchalik tez tarqaladi? Javobni 10⁸ m/s birliklarida bering. (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 / 1.33 (10⁸ m/s birliklarida)', '≈ 2.26'], e: 'Taxminan 2.26 × 10⁸ m/s — vakuumdagi tezligining toʻrtdan uchi.', h: 'c ni n ga boʻling.' },
  },
  // 20
  {
    t: 'num', a: 1.51, u: '', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a red laser enters a glass block at 50.0° to the normal and you measure the refracted ray at 30.5°. What is the refractive index for red light?', s: ['n = sin i / sin r', '= sin 50.0° / sin 30.5° = 0.766 / 0.508', 'n ≈ 1.51'], e: 'Repeating at several angles and plotting sin i against sin r gives a straight line whose gradient is n — more reliable than a single reading.', h: 'Snell’s law.' },
    uz: { p: 'Amaliy: qizil lazer shisha blokka normalga 50.0° burchak ostida kiradi va siz singan nurni 30.5° da oʻlchaysiz. Qizil yorugʻlik uchun sindirish koʻrsatkichi qancha?', s: ['n = sin i / sin r', '= sin 50.0° / sin 30.5° = 0.766 / 0.508', 'n ≈ 1.51'], e: 'Bir necha burchakda takrorlash va sin i ning sin r ga bogʻliqlik grafigini chizish qiyaligi n boʻlgan toʻgʻri chiziq beradi — bitta oʻlchashdan ishonchliroq.', h: 'Snell qonuni.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is a laser better than a ray box with white light for measuring a refractive index?', o: ['A laser is one wavelength, so it gives one sharp refracted ray; white light spreads into colours with slightly different angles', 'Lasers are brighter, so the glass bends them more', 'White light does not refract', 'Ray boxes cannot be aimed'], e: 'With white light the refracted ray is a fan of colours, so “the” angle of refraction is not well defined. A single wavelength gives a single n.', h: 'Dispersion blurs the ray.' },
    uz: { p: 'Amaliy: nima uchun sindirish koʻrsatkichini oʻlchash uchun lazer oq yorugʻlikli nur qutisidan yaxshiroq?', o: ['Lazer bitta toʻlqin uzunlikli, shuning uchun bitta aniq singan nur beradi; oq yorugʻlik biroz turli burchakli ranglarga yoyiladi', 'Lazerlar yorqinroq, shuning uchun shisha ularni koʻproq egadi', 'Oq yorugʻlik sinmaydi', 'Nur qutilarini yoʻnaltirib boʻlmaydi'], e: 'Oq yorugʻlikda singan nur ranglar yelpigʻichi boʻladi, shuning uchun sinish burchagi aniq belgilanmagan. Bitta toʻlqin uzunligi bitta n beradi.', h: 'Dispersiya nurni xiralashtiradi.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'White light is a mixture of all the colours of the visible spectrum.', e: 'True. A prism separates them and a second prism can recombine them.', h: 'Newton showed this.' },
    uz: { p: 'Oq yorugʻlik koʻrinadigan spektrning barcha ranglari aralashmasi.', e: 'Toʻgʻri. Prizma ularni ajratadi, ikkinchi prizma esa yana birlashtira oladi.', h: 'Buni Nyuton koʻrsatgan.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a rectangular glass block not produce a noticeable spectrum, while a triangular prism does?', o: ['In a block the second surface bends each colour back by the same amount, so the colours emerge parallel and overlap', 'Blocks are made of different glass', 'Light does not refract in a block', 'Blocks absorb the colours'], e: 'Parallel faces undo the dispersion of the first face. A prism’s faces are angled, so the second face spreads the colours even further.', h: 'Parallel faces versus angled faces.' },
    uz: { p: 'Nima uchun toʻrtburchak shisha blok sezilarli spektr hosil qilmaydi, uchburchak prizma esa hosil qiladi?', o: ['Blokda ikkinchi sirt har bir rangni bir xil miqdorda orqaga egadi, shuning uchun ranglar parallel chiqib, ustma-ust tushadi', 'Bloklar boshqa shishadan yasalgan', 'Blokda yorugʻlik sinmaydi', 'Bloklar ranglarni yutadi'], e: 'Parallel yoqlar birinchi yoq dispersiyasini bekor qiladi. Prizma yoqlari qiya, shuning uchun ikkinchi yoq ranglarni yanada koʻproq yoyadi.', h: 'Parallel yoqlar va qiya yoqlar.' },
  },
  // 24
  {
    t: 'num', a: 0.35, u: '°', d: 3, tol: 0.05,
    en: { p: 'In glass, red light (n = 1.51) refracts to 25.19° and violet (n = 1.53) to 24.84° for the same 40° ray. What is the angle between them?', s: ['Δr = 25.19° − 24.84°', '= 0.35°', 'So the colours separate by about 0.35°'], e: 'A small angle, but over a metre it spreads the colours several millimetres apart — and a prism’s second face doubles it.', h: 'Subtract.' },
    uz: { p: 'Shishada xuddi shu 40° nur uchun qizil yorugʻlik (n = 1.51) 25.19° ga, binafsha (n = 1.53) esa 24.84° ga sinadi. Ular orasidagi burchak qancha?', s: ['Δr = 25.19° − 24.84°', '= 0.35°', 'Demak ranglar taxminan 0.35° ga ajraladi'], e: 'Kichik burchak, lekin bir metrda u ranglarni bir necha millimetrga ajratadi — prizmaning ikkinchi yogʻi esa uni ikki baravar oshiradi.', h: 'Ayiring.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Astronomers use prisms or gratings to split starlight into a spectrum. What can they learn from it?', o: ['Which elements the star contains, from the dark and bright lines in its spectrum', 'The star’s exact distance only', 'How many planets it has', 'Its age in years directly'], e: 'Each element absorbs and emits its own set of wavelengths, so the spectrum is like a chemical fingerprint.', h: 'Lines in the spectrum.' },
    uz: { p: 'Astronomlar yulduz nurini spektrga ajratish uchun prizmalar yoki panjaralardan foydalanadi. Ular undan nimani bilib olishi mumkin?', o: ['Spektridagi qorongʻi va yorugʻ chiziqlardan yulduz qaysi elementlardan iboratligini', 'Faqat yulduzning aniq masofasini', 'Uning nechta sayyorasi borligini', 'Uning yoshini bevosita yillarda'], e: 'Har bir element oʻz toʻlqin uzunliklari toʻplamini yutadi va chiqaradi, shuning uchun spektr kimyoviy barmoq izi kabi.', h: 'Spektrdagi chiziqlar.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'All colours of light travel at the same speed in glass.', e: 'False. In glass, violet travels slightly slower than red — that difference in speed is what causes dispersion. Only in a vacuum do all colours travel at exactly c.', h: 'What causes dispersion?' },
    uz: { p: 'Yorugʻlikning barcha ranglari shishada bir xil tezlikda tarqaladi.', e: 'Notoʻgʻri. Shishada binafsha qizildan biroz sekinroq tarqaladi — aynan tezlikdagi shu farq dispersiyaga sabab boʻladi. Faqat vakuumda barcha ranglar aynan c tezlikda tarqaladi.', h: 'Dispersiyaga nima sabab boʻladi?' },
  },
]);

export const wDispersion: Lesson = {
  id: 'w-dispersion',
  title: 'Dispersion and the Spectrum',
  tagline: 'How a prism unweaves white light',
  level: 2,
  hook: 'Shine sunlight through a glass prism and a rainbow spills out the other side. The glass is perfectly clear and colourless. Where did all those colours come from?',
  teaser: 'Next time: why a red shirt looks black under blue light.',
  concepts: [
    { heading: 'White light is a mixture', body: '**White light** is a mixture of all the colours of the **visible spectrum**: red, orange, yellow, green, blue, violet — from about **700 nm** down to **400 nm**. Newton showed a second prism can recombine them into white.' },
    { heading: 'Each colour refracts differently', body: 'The **refractive index** of glass is slightly larger for shorter wavelengths, so **violet slows and bends most** and **red least**. This spreading of colours is **dispersion**. A prism’s angled faces add to it; a parallel-sided block undoes it.' },
    { heading: 'Inside the glass', body: 'The **frequency is unchanged**, but speed and wavelength fall by the factor n: **v = c / n** and **λ_glass = λ_air / n**. Your eye responds to frequency, so colours look the same under water.' },
    { heading: 'Dispersion in the world', body: '**Rainbows** form when sunlight is refracted, dispersed and reflected in raindrops — always opposite the Sun. Diamonds flash with “fire”. Cheap lenses show **chromatic aberration**. Astronomers read the **spectra** of stars to find their chemical make-up.' },
  ],
  formulas: [
    {
      name: 'Wavelength in a material',
      expr: 'λ_glass = λ_air / n',
      vars: [
        { sym: 'λ_glass', meaning: 'wavelength inside the material', unit: 'm' },
        { sym: 'λ_air', meaning: 'wavelength in air (or vacuum)', unit: 'm' },
        { sym: 'n', meaning: 'refractive index for that colour', unit: '' },
      ],
      note: 'The speed also falls: v = c / n. n is slightly larger for violet than for red.',
    },
  ],
  visual: { kind: 'refraction', caption: 'Change the angle of incidence and the material. A slightly larger refractive index — as violet light experiences — bends the ray a little more.' },
  worked: {
    title: 'Red and violet in glass',
    steps: ['Red: n = 1.51, v = 3.0 × 10⁸ / 1.51 ≈ 1.99 × 10⁸ m/s', 'Violet: n = 1.53, v ≈ 1.96 × 10⁸ m/s', 'At 40° incidence: red refracts to 25.2°, violet to 24.8°', 'The colours separate by about 0.35°, forming a spectrum'],
  },
  objectives: ['Explain dispersion using the variation of refractive index with wavelength', 'Calculate the speed and wavelength of light in a material', 'Explain rainbows, chromatic aberration and the use of spectra'],
  realWorld: 'Spectrometers in hospitals and labs split light with prisms or gratings to identify substances, from blood oxygen levels to pollutants in drinking water.',
  questions: dispQs.questions,
  review: ['White light is a mixture of colours.', 'Violet has the largest n and bends most; red bends least.', 'In glass: frequency fixed, v = c/n, λ = λ_air / n.', 'Rainbows, diamond fire and chromatic aberration are all dispersion.'],
};

export const wDispersionUz: LessonPack = {
  c: [
    ['Oq yorugʻlik — aralashma', '**Oq yorugʻlik** — **koʻrinadigan spektrning** barcha ranglari aralashmasi: qizil, zargʻaldoq, sariq, yashil, koʻk, binafsha — taxminan **700 nm** dan **400 nm** gacha. Nyuton ikkinchi prizma ularni yana oq rangga birlashtira olishini koʻrsatdi.'],
    ['Har bir rang turlicha sinadi', 'Shishaning **sindirish koʻrsatkichi** qisqaroq toʻlqin uzunliklari uchun biroz kattaroq, shuning uchun **binafsha eng koʻp sekinlashadi va egiladi**, **qizil esa eng kam**. Ranglarning bunday yoyilishi — **dispersiya**. Prizmaning qiya yoqlari uni kuchaytiradi; parallel yoqli blok uni bekor qiladi.'],
    ['Shisha ichida', '**Chastota oʻzgarmaydi**, lekin tezlik va toʻlqin uzunligi n baravar kamayadi: **v = c / n** va **λ_shisha = λ_havo / n**. Koʻzingiz chastotaga javob beradi, shuning uchun suv ostida ranglar bir xil koʻrinadi.'],
    ['Dunyodagi dispersiya', '**Kamalaklar** quyosh nuri yomgʻir tomchilarida sinib, dispersiyalanib va qaytib hosil boʻladi — har doim Quyoshga qarama-qarshi tomonda. Olmoslar “olov” bilan chaqnaydi. Arzon linzalar **xromatik aberratsiyani** koʻrsatadi. Astronomlar yulduzlarning kimyoviy tarkibini aniqlash uchun ularning **spektrlarini** oʻqiydi.'],
  ],
  f: [{ n: 'Materialdagi toʻlqin uzunligi', v: ['material ichidagi toʻlqin uzunligi', 'havodagi (yoki vakuumdagi) toʻlqin uzunligi', 'shu rang uchun sindirish koʻrsatkichi'], note: 'Tezlik ham kamayadi: v = c / n. n binafsha uchun qizilnikidan biroz katta.' }],
  cap: 'Tushish burchagi va materialni oʻzgartiring. Biroz kattaroq sindirish koʻrsatkichi — binafsha yorugʻlikdagi kabi — nurni biroz koʻproq egadi.',
  w: { t: 'Shishada qizil va binafsha', s: ['Qizil: n = 1.51, v = 3.0 × 10⁸ / 1.51 ≈ 1.99 × 10⁸ m/s', 'Binafsha: n = 1.53, v ≈ 1.96 × 10⁸ m/s', '40° tushishda: qizil 25.2° ga, binafsha 24.8° ga sinadi', 'Ranglar taxminan 0.35° ga ajralib, spektr hosil qiladi'] },
  obj: ['Dispersiyani sindirish koʻrsatkichining toʻlqin uzunligiga bogʻliqligi orqali tushuntirish', 'Materialdagi yorugʻlik tezligi va toʻlqin uzunligini hisoblash', 'Kamalaklar, xromatik aberratsiya va spektrlardan foydalanishni tushuntirish'],
  rw: 'Kasalxona va laboratoriyalardagi spektrometrlar qondagi kislorod darajasidan tortib ichimlik suvidagi ifloslantiruvchilargacha moddalarni aniqlash uchun yorugʻlikni prizma yoki panjaralar bilan ajratadi.',
  r: ['Oq yorugʻlik — ranglar aralashmasi.', 'Binafshaning n i eng katta va u eng koʻp egiladi; qizil eng kam egiladi.', 'Shishada: chastota oʻzgarmas, v = c/n, λ = λ_havo / n.', 'Kamalaklar, olmos olovi va xromatik aberratsiya — barchasi dispersiya.'],
  hk: 'Quyosh nurini shisha prizmadan oʻtkazing — narigi tomondan kamalak toʻkiladi. Shisha mutlaqo tiniq va rangsiz. Bu ranglarning hammasi qayerdan keldi?',
  tz: 'Keyingi safar: nima uchun qizil koʻylak koʻk yorugʻlikda qora koʻrinadi.',
  q: dispQs.uz,
};

// ─────────────────────────────── Colour ───────────────────────────────

const colQs = bank('w-colour', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why does a red apple look red in white light?', o: ['It reflects red light and absorbs the other colours', 'It produces its own red light', 'It absorbs red light', 'It reflects all colours equally'], e: 'The colour of an opaque object is the colour of the light it reflects into your eye.', h: 'What reaches your eye from the apple?' },
    uz: { p: 'Nima uchun qizil olma oq yorugʻlikda qizil koʻrinadi?', o: ['U qizil yorugʻlikni qaytaradi va boshqa ranglarni yutadi', 'U oʻz qizil yorugʻligini chiqaradi', 'U qizil yorugʻlikni yutadi', 'U barcha ranglarni bir xil qaytaradi'], e: 'Shaffof boʻlmagan obyektning rangi — u koʻzingizga qaytaradigan yorugʻlik rangi.', h: 'Olmadan koʻzingizga nima yetib keladi?' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A red shirt is lit only by blue light. What colour does it look?', o: ['Black', 'Red', 'Blue', 'Purple'], e: 'The shirt absorbs blue and there is no red light to reflect, so almost no light reaches your eye from it.', h: 'Is there any red light to reflect?' },
    uz: { p: 'Qizil koʻylak faqat koʻk yorugʻlik bilan yoritilgan. U qanday rangda koʻrinadi?', o: ['Qora', 'Qizil', 'Koʻk', 'Siyohrang'], e: 'Koʻylak koʻk rangni yutadi va qaytaradigan qizil yorugʻlik yoʻq, shuning uchun undan koʻzingizga deyarli yorugʻlik yetmaydi.', h: 'Qaytarish uchun qizil yorugʻlik bormi?' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a green filter do to white light?', o: ['It transmits green light and absorbs the other colours', 'It turns all the light green', 'It adds green to the light', 'It reflects green light back'], e: 'A filter removes colours; it cannot create them. Only the green part of white light gets through.', h: 'Filters take away.' },
    uz: { p: 'Yashil filtr oq yorugʻlikka nima qiladi?', o: ['U yashil yorugʻlikni oʻtkazadi va boshqa ranglarni yutadi', 'U barcha yorugʻlikni yashilga aylantiradi', 'U yorugʻlikka yashil qoʻshadi', 'U yashil yorugʻlikni orqaga qaytaradi'], e: 'Filtr ranglarni olib tashlaydi; ularni yarata olmaydi. Oq yorugʻlikning faqat yashil qismi oʻtadi.', h: 'Filtrlar olib tashlaydi.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'White light passes through a red filter and then a blue filter. What comes out?', o: ['Almost no light', 'Purple light', 'White light', 'Red light'], e: 'The red filter lets only red through; the blue filter absorbs red. Nothing is left.', h: 'What does the second filter do to red light?' },
    uz: { p: 'Oq yorugʻlik avval qizil, soʻng koʻk filtrdan oʻtadi. Nima chiqadi?', o: ['Deyarli yorugʻlik chiqmaydi', 'Siyohrang yorugʻlik', 'Oq yorugʻlik', 'Qizil yorugʻlik'], e: 'Qizil filtr faqat qizilni oʻtkazadi; koʻk filtr qizilni yutadi. Hech narsa qolmaydi.', h: 'Ikkinchi filtr qizil yorugʻlikka nima qiladi?' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each mixture of coloured lights (added together on a screen) with the result.', pairs: [['Red + green', 'yellow'], ['Red + blue', 'magenta'], ['Green + blue', 'cyan'], ['Red + green + blue', 'white']], e: 'Red, green and blue are the primary colours of light. Screens make every colour by mixing them.', h: 'Additive mixing of light.' },
    uz: { p: 'Rangli yorugʻliklarning har bir aralashmasini (ekranda qoʻshilganda) natija bilan moslang.', pairs: [['Qizil + yashil', 'sariq'], ['Qizil + koʻk', 'qirmizi'], ['Yashil + koʻk', 'havorang'], ['Qizil + yashil + koʻk', 'oq']], e: 'Qizil, yashil va koʻk — yorugʻlikning asosiy ranglari. Ekranlar har bir rangni ularni aralashtirib hosil qiladi.', h: 'Yorugʻliklarning qoʻshiluvchi aralashishi.' },
  },
  // 6
  {
    t: 'num', a: 429, u: 'THz', d: 2, tol: 0.02,
    en: { p: 'Red light has a wavelength of 700 nm. What is its frequency, in terahertz (1 THz = 10¹² Hz)? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (700 × 10⁻⁹)', '= 4.29 × 10¹⁴ Hz', '≈ 429 THz'], e: 'Over 400 million million oscillations every second.', h: 'f = c / λ, with λ in metres.' },
    uz: { p: 'Qizil yorugʻlikning toʻlqin uzunligi 700 nm. Uning chastotasi teragersda qancha (1 THz = 10¹² Hz)? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (700 × 10⁻⁹)', '= 4.29 × 10¹⁴ Hz', '≈ 429 THz'], e: 'Har soniyada 400 million milliondan ortiq tebranish.', h: 'f = c / λ, λ metrlarda.' },
  },
  // 7
  {
    t: 'num', a: 667, u: 'THz', d: 2, tol: 0.02,
    en: { p: 'Blue light has a wavelength of 450 nm. What is its frequency in terahertz? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (450 × 10⁻⁹)', '= 6.67 × 10¹⁴ Hz', '≈ 667 THz'], e: 'Shorter wavelength, higher frequency: blue oscillates about one and a half times as fast as red.', h: 'f = c / λ.' },
    uz: { p: 'Koʻk yorugʻlikning toʻlqin uzunligi 450 nm. Uning chastotasi teragersda qancha? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (450 × 10⁻⁹)', '= 6.67 × 10¹⁴ Hz', '≈ 667 THz'], e: 'Qisqaroq toʻlqin uzunligi — yuqoriroq chastota: koʻk qizildan taxminan bir yarim baravar tez tebranadi.', h: 'f = c / λ.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A white object reflects all colours of visible light.', e: 'True. A white surface reflects every colour; a black surface absorbs them all.', h: 'White reflects everything.' },
    uz: { p: 'Oq obyekt koʻrinadigan yorugʻlikning barcha ranglarini qaytaradi.', e: 'Toʻgʻri. Oq sirt har bir rangni qaytaradi; qora sirt ularning hammasini yutadi.', h: 'Oq hamma narsani qaytaradi.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A white sheet of paper is lit by red light only. What colour does it look?', o: ['Red', 'White', 'Black', 'Pink'], e: 'White paper reflects whatever colour falls on it; here only red light arrives, so it looks red.', h: 'White reflects every colour it receives.' },
    uz: { p: 'Oq qogʻoz varagʻi faqat qizil yorugʻlik bilan yoritilgan. U qanday rangda koʻrinadi?', o: ['Qizil', 'Oq', 'Qora', 'Pushti'], e: 'Oq qogʻoz unga tushgan har qanday rangni qaytaradi; bu yerda faqat qizil yorugʻlik keladi, shuning uchun u qizil koʻrinadi.', h: 'Oq oʻziga tushgan har bir rangni qaytaradi.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains what a blue filter does. Which line is wrong?', lines: ['White light contains all colours', 'The blue filter absorbs most colours', 'It changes the other colours into blue', 'So only blue light comes out'], e: 'Filters cannot change colours — they only absorb. The blue light was already in the white light; the rest is absorbed (and the filter warms slightly).', h: 'Can a filter create colour?' },
    uz: { p: 'Oʻquvchi koʻk filtr nima qilishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Oq yorugʻlikda barcha ranglar bor', 'Koʻk filtr koʻp ranglarni yutadi', 'U boshqa ranglarni koʻkka aylantiradi', 'Shuning uchun faqat koʻk yorugʻlik chiqadi'], e: 'Filtrlar ranglarni oʻzgartira olmaydi — ular faqat yutadi. Koʻk yorugʻlik oq yorugʻlikda allaqachon bor edi; qolgani yutiladi (va filtr biroz isiydi).', h: 'Filtr rang yarata oladimi?' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A yellow banana is lit by green light only. What colour does it appear?', o: ['Green', 'Yellow', 'Black', 'Red'], e: 'A yellow object reflects red and green (which together look yellow). Under green light it reflects the green, so it looks green.', h: 'Yellow surfaces reflect red and green.' },
    uz: { p: 'Sariq banan faqat yashil yorugʻlik bilan yoritilgan. U qanday rangda koʻrinadi?', o: ['Yashil', 'Sariq', 'Qora', 'Qizil'], e: 'Sariq obyekt qizil va yashilni qaytaradi (ular birga sariq koʻrinadi). Yashil yorugʻlikda u yashilni qaytaradi, shuning uchun yashil koʻrinadi.', h: 'Sariq sirtlar qizil va yashilni qaytaradi.' },
  },
  // 12
  {
    t: 'order', d: 1,
    en: { p: 'Put these colours in order of increasing frequency.', items: ['Red', 'Yellow', 'Green', 'Blue', 'Violet'], e: 'Frequency increases as wavelength decreases, from red (about 430 THz) to violet (about 750 THz).', h: 'Longest wavelength has the lowest frequency.' },
    uz: { p: 'Bu ranglarni chastota ortib borishi tartibida joylashtiring.', items: ['Qizil', 'Sariq', 'Yashil', 'Koʻk', 'Binafsha'], e: 'Toʻlqin uzunligi kamaygani sari chastota ortadi, qizildan (taxminan 430 THz) binafshagacha (taxminan 750 THz).', h: 'Eng uzun toʻlqin uzunligida chastota eng past.' },
  },
  // 13
  {
    t: 'fill', a: 400, u: 'nm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'The visible spectrum runs from about 700 nm (red) down to about ___ nm (violet).', e: 'Visible light spans roughly 400–700 nm; shorter is ultraviolet, longer is infrared.', h: 'The violet end.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Koʻrinadigan spektr taxminan 700 nm (qizil) dan taxminan ___ nm (binafsha) gacha choʻziladi.', e: 'Koʻrinadigan yorugʻlik taxminan 400–700 nm ni qamraydi; qisqaroqi — ultrabinafsha, uzunroqi — infraqizil.', h: 'Binafsha uchi.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a phone screen make yellow?', o: ['It lights red and green sub-pixels together; the eye sees the mixture as yellow', 'It has yellow sub-pixels', 'It uses a yellow filter on white light', 'It mixes blue and red'], e: 'Screens use only red, green and blue. Our eyes have three kinds of colour receptor, so these three are enough to make almost any colour.', h: 'Additive mixing.' },
    uz: { p: 'Telefon ekrani sariq rangni qanday hosil qiladi?', o: ['U qizil va yashil subpiksellarni birga yoqadi; koʻz aralashmani sariq deb koʻradi', 'Unda sariq subpiksellar bor', 'U oq yorugʻlikka sariq filtr qoʻllaydi', 'U koʻk va qizilni aralashtiradi'], e: 'Ekranlar faqat qizil, yashil va koʻkdan foydalanadi. Koʻzlarimizda uch xil rang retseptori bor, shuning uchun bu uchtasi deyarli istalgan rangni hosil qilishga yetarli.', h: 'Qoʻshiluvchi aralashish.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Mixing yellow and blue paint gives the same result as mixing yellow and blue light.', e: 'False. Paints absorb (subtract) colours: yellow and blue paint give green. Yellow and blue light add together to give white.', h: 'Paints subtract; lights add.' },
    uz: { p: 'Sariq va koʻk boʻyoqni aralashtirish sariq va koʻk yorugʻlikni aralashtirish bilan bir xil natija beradi.', e: 'Notoʻgʻri. Boʻyoqlar ranglarni yutadi (ayiradi): sariq va koʻk boʻyoq yashil beradi. Sariq va koʻk yorugʻlik qoʻshilib, oq beradi.', h: 'Boʻyoqlar ayiradi; yorugʻliklar qoʻshadi.' },
  },
  // 16
  {
    t: 'num', a: 566, u: 'THz', d: 2, tol: 0.02,
    en: { p: 'Green light has a wavelength of 530 nm. What is its frequency in terahertz? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (530 × 10⁻⁹)', '= 5.66 × 10¹⁴ Hz', '≈ 566 THz'], e: 'Green lies near the middle of the visible range — and near the peak sensitivity of the human eye.', h: 'f = c / λ.' },
    uz: { p: 'Yashil yorugʻlikning toʻlqin uzunligi 530 nm. Uning chastotasi teragersda qancha? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ = 3.0 × 10⁸ / (530 × 10⁻⁹)', '= 5.66 × 10¹⁴ Hz', '≈ 566 THz'], e: 'Yashil koʻrinadigan diapazonning oʻrtasiga yaqin — va inson koʻzining eng yuqori sezgirligiga yaqin.', h: 'f = c / λ.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why are leaves green?', o: ['Chlorophyll absorbs red and blue light for photosynthesis and reflects green', 'Leaves produce green light', 'Leaves absorb green light', 'Sunlight is mostly green'], e: 'The plant uses the absorbed red and blue light as energy; green is the part it does not use, so it is reflected to our eyes.', h: 'What is not absorbed is reflected.' },
    uz: { p: 'Nima uchun barglar yashil?', o: ['Xlorofill fotosintez uchun qizil va koʻk yorugʻlikni yutadi va yashilni qaytaradi', 'Barglar yashil yorugʻlik chiqaradi', 'Barglar yashil yorugʻlikni yutadi', 'Quyosh nuri asosan yashil'], e: 'Oʻsimlik yutilgan qizil va koʻk yorugʻlikni energiya sifatida ishlatadi; yashil — u ishlatmaydigan qism, shuning uchun u koʻzimizga qaytariladi.', h: 'Yutilmagani qaytariladi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it wise to check the colour of clothes in daylight before buying them?', o: ['Shop lamps may lack some colours, so fabrics can look different from how they will look outside', 'Daylight changes the dye', 'Shop lights are too bright to see', 'Clothes only have colour outdoors'], e: 'An object can only reflect colours present in the light falling on it. Daylight contains the full spectrum.', h: 'What colours does the lamp contain?' },
    uz: { p: 'Nima uchun kiyimlarni sotib olishdan oldin ularning rangini kunduzgi yorugʻlikda tekshirish oqilona?', o: ['Doʻkon chiroqlarida baʼzi ranglar yetishmasligi mumkin, shuning uchun matolar tashqarida qanday koʻrinishidan farqli koʻrinishi mumkin', 'Kunduzgi yorugʻlik boʻyoqni oʻzgartiradi', 'Doʻkon chiroqlari koʻrish uchun juda yorqin', 'Kiyimlar faqat tashqarida rangga ega'], e: 'Obyekt faqat unga tushayotgan yorugʻlikda mavjud ranglarni qaytara oladi. Kunduzgi yorugʻlik toʻliq spektrni oʻz ichiga oladi.', h: 'Chiroqda qaysi ranglar bor?' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is the daytime sky blue?', o: ['Air molecules scatter short wavelengths (blue) much more than long ones (red), so blue light reaches us from all over the sky', 'The sky reflects the blue sea', 'Air is a blue gas', 'The Sun emits only blue light'], e: 'This scattering is strongest for short wavelengths. At sunset, sunlight crosses so much air that the blue is scattered away, leaving reds and oranges.', h: 'Scattering depends on wavelength.' },
    uz: { p: 'Nima uchun kunduzi osmon koʻk?', o: ['Havo molekulalari qisqa toʻlqin uzunliklarini (koʻk) uzunlaridan (qizil) ancha koʻproq sochadi, shuning uchun koʻk yorugʻlik bizga osmonning hamma joyidan keladi', 'Osmon koʻk dengizni aks ettiradi', 'Havo — koʻk gaz', 'Quyosh faqat koʻk yorugʻlik chiqaradi'], e: 'Bu sochilish qisqa toʻlqin uzunliklari uchun eng kuchli. Quyosh botganda quyosh nuri shunchalik koʻp havodan oʻtadiki, koʻk sochilib ketadi va qizil hamda toʻq sariq qoladi.', h: 'Sochilish toʻlqin uzunligiga bogʻliq.' },
  },
  // 20
  {
    t: 'num', a: 20, u: '%', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a light meter reads 200 lux from a white lamp. With a red filter in front of the meter it reads 40 lux. What percentage of the light does the filter transmit?', s: ['Fraction = 40 / 200', '= 0.20', '= 20%'], e: 'The other 80% is absorbed — mostly the green and blue parts of the lamp’s light.', h: 'Reading with filter ÷ reading without.' },
    uz: { p: 'Amaliy: yorugʻlik oʻlchagichi oq chiroqdan 200 lyuks koʻrsatadi. Oʻlchagich oldiga qizil filtr qoʻyilganda u 40 lyuks koʻrsatadi. Filtr yorugʻlikning necha foizini oʻtkazadi?', s: ['Ulush = 40 / 200', '= 0.20', '= 20%'], e: 'Qolgan 80% yutiladi — asosan chiroq yorugʻligining yashil va koʻk qismlari.', h: 'Filtrli koʻrsatkich ÷ filtrsiz koʻrsatkich.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you test which colours a filter transmits by shining a spectrum from a prism onto it. Only the red and orange parts pass. What else should you do to make the test fair?', o: ['Repeat with the room darkened, so background light does not reach the screen', 'Use a brighter filter', 'Look at the filter from the side', 'Paint the screen red'], e: 'Stray room light would make all parts of the screen look lit, hiding which colours the filter really blocks.', h: 'Control other light sources.' },
    uz: { p: 'Amaliy: filtr qaysi ranglarni oʻtkazishini prizmadan chiqqan spektrni unga tushirib tekshirasiz. Faqat qizil va toʻq sariq qismlar oʻtadi. Sinovni adolatli qilish uchun yana nima qilish kerak?', o: ['Fon yorugʻligi ekranga yetmasligi uchun xonani qorongʻilashtirib takrorlash', 'Yorqinroq filtrdan foydalanish', 'Filtrga yon tomondan qarash', 'Ekranni qizilga boʻyash'], e: 'Xonadagi tasodifiy yorugʻlik ekranning hamma qismini yoritilgandek koʻrsatib, filtr aslida qaysi ranglarni toʻsishini yashiradi.', h: 'Boshqa yorugʻlik manbalarini nazorat qiling.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A black object absorbs nearly all the light that falls on it.', e: 'True. That is why black clothes get hot in sunshine: the absorbed light becomes thermal energy.', h: 'Black reflects almost nothing.' },
    uz: { p: 'Qora obyekt unga tushgan deyarli barcha yorugʻlikni yutadi.', e: 'Toʻgʻri. Shuning uchun qora kiyimlar quyoshda qiziydi: yutilgan yorugʻlik issiqlik energiyasiga aylanadi.', h: 'Qora deyarli hech narsani qaytarmaydi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cyan filter transmits blue and green light. White light passes through a cyan filter and then a green filter. What comes out?', o: ['Green light', 'Cyan light', 'Blue light', 'No light'], e: 'After the cyan filter, only blue and green remain; the green filter then absorbs the blue, leaving green.', h: 'Follow each filter in turn.' },
    uz: { p: 'Havorang filtr koʻk va yashil yorugʻlikni oʻtkazadi. Oq yorugʻlik avval havorang, soʻng yashil filtrdan oʻtadi. Nima chiqadi?', o: ['Yashil yorugʻlik', 'Havorang yorugʻlik', 'Koʻk yorugʻlik', 'Yorugʻlik chiqmaydi'], e: 'Havorang filtrdan keyin faqat koʻk va yashil qoladi; soʻng yashil filtr koʻkni yutib, yashilni qoldiradi.', h: 'Har bir filtrni navbat bilan kuzating.' },
  },
  // 24
  {
    t: 'num', a: 600, u: 'nm', d: 2, tol: 0.02,
    en: { p: 'Orange light has a frequency of 5.0 × 10¹⁴ Hz. What is its wavelength in nanometres? (c = 3.0 × 10⁸ m/s)', s: ['λ = c / f = 3.0 × 10⁸ / 5.0 × 10¹⁴', '= 6.0 × 10⁻⁷ m', '= 600 nm'], e: '600 nm sits between yellow and red in the spectrum.', h: 'λ = c / f.' },
    uz: { p: 'Toʻq sariq yorugʻlikning chastotasi 5.0 × 10¹⁴ Hz. Uning toʻlqin uzunligi nanometrlarda qancha? (c = 3.0 × 10⁸ m/s)', s: ['λ = c / f = 3.0 × 10⁸ / 5.0 × 10¹⁴', '= 6.0 × 10⁻⁷ m', '= 600 nm'], e: '600 nm spektrda sariq va qizil orasida joylashgan.', h: 'λ = c / f.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do printers use cyan, magenta and yellow inks rather than red, green and blue?', o: ['Inks work by absorbing colours from white light, and these three each absorb one primary colour of light', 'They are cheaper', 'Red, green and blue inks do not exist', 'Paper reflects only these colours'], e: 'Cyan absorbs red, magenta absorbs green and yellow absorbs blue. Combining them controls exactly which colours the paper reflects.', h: 'Subtractive mixing.' },
    uz: { p: 'Nima uchun printerlar qizil, yashil va koʻk emas, havorang, qirmizi va sariq siyohlardan foydalanadi?', o: ['Siyohlar oq yorugʻlikdan ranglarni yutib ishlaydi, bu uchtasining har biri yorugʻlikning bitta asosiy rangini yutadi', 'Ular arzonroq', 'Qizil, yashil va koʻk siyohlar mavjud emas', 'Qogʻoz faqat shu ranglarni qaytaradi'], e: 'Havorang qizilni, qirmizi yashilni, sariq esa koʻkni yutadi. Ularni birlashtirish qogʻoz aynan qaysi ranglarni qaytarishini boshqaradi.', h: 'Ayiruvchi aralashish.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The colour we see depends on both the object and the light shining on it.', e: 'True. An object can only reflect colours that are present in the light; change the lighting and the colour can change.', h: 'Remember the red shirt in blue light.' },
    uz: { p: 'Biz koʻradigan rang ham obyektga, ham unga tushayotgan yorugʻlikka bogʻliq.', e: 'Toʻgʻri. Obyekt faqat yorugʻlikda mavjud ranglarni qaytara oladi; yoritishni oʻzgartirsangiz, rang ham oʻzgarishi mumkin.', h: 'Koʻk yorugʻlikdagi qizil koʻylakni eslang.' },
  },
]);

export const wColour: Lesson = {
  id: 'w-colour',
  title: 'Colour, Filters and Mixing',
  tagline: 'Why things look the colour they do',
  level: 2,
  hook: 'Under the blue light of a nightclub, a bright red T-shirt turns black. Nothing happened to the shirt. So where did its colour go?',
  teaser: 'Next time: how the eye focuses light.',
  concepts: [
    { heading: 'Colour is wavelength', body: 'Visible light runs from **red (about 700 nm)** to **violet (about 400 nm)**. Shorter wavelength means higher frequency: **f = c / λ**, from about 430 THz for red to 750 THz for violet.' },
    { heading: 'Objects reflect and absorb', body: 'An opaque object’s colour is the light it **reflects**; it **absorbs** the rest. White reflects all colours, black absorbs all. A red shirt under blue light has nothing red to reflect — so it looks **black**.' },
    { heading: 'Filters', body: 'A **filter** transmits its own colour and **absorbs** the others. It cannot create colour. A red filter followed by a blue filter lets through almost nothing.' },
    { heading: 'Mixing colours', body: 'Lights mix by **adding**: red + green = yellow, and **red + green + blue = white** — how screens work. Paints and inks mix by **subtracting**: each absorbs some colours, so yellow + blue paint gives green. Printers use cyan, magenta and yellow.' },
  ],
  formulas: [
    {
      name: 'Frequency of light',
      expr: 'f = c / λ',
      vars: [
        { sym: 'f', meaning: 'frequency', unit: 'Hz' },
        { sym: 'c', meaning: 'speed of light, 3.0 × 10⁸ m/s', unit: 'm/s' },
        { sym: 'λ', meaning: 'wavelength', unit: 'm' },
      ],
      note: 'Visible light: about 400 nm (violet) to 700 nm (red).',
    },
  ],
  visual: { kind: 'wave', caption: 'Shorten the wavelength and the frequency rises. Across the visible range this takes you from red, through green, to violet.' },
  worked: {
    title: 'A red shirt in different lights',
    steps: ['White light: the shirt reflects red, absorbs the rest — it looks red', 'Red light: it reflects the red — still red', 'Blue light: it absorbs blue and has no red to reflect — it looks black', 'Red light has f = 3.0 × 10⁸ / 700 × 10⁻⁹ ≈ 429 THz'],
  },
  objectives: ['Explain the colour of objects in terms of reflection and absorption', 'Predict the effect of filters and of coloured lighting', 'Distinguish additive mixing of light from subtractive mixing of paints and use f = c / λ'],
  realWorld: 'Stage lighting designers use coloured filters (gels) and the rules of colour mixing to make costumes glow, vanish or change colour from one scene to the next.',
  questions: colQs.questions,
  review: ['Colour depends on wavelength: about 400–700 nm.', 'Objects reflect their colour and absorb the rest.', 'Filters transmit their colour and absorb others.', 'Lights add (RGB → white); paints subtract.'],
};

export const wColourUz: LessonPack = {
  c: [
    ['Rang — bu toʻlqin uzunligi', 'Koʻrinadigan yorugʻlik **qizildan (taxminan 700 nm)** **binafshagacha (taxminan 400 nm)** choʻziladi. Qisqaroq toʻlqin uzunligi yuqoriroq chastotani bildiradi: **f = c / λ**, qizil uchun taxminan 430 THz dan binafsha uchun 750 THz gacha.'],
    ['Obyektlar qaytaradi va yutadi', 'Shaffof boʻlmagan obyektning rangi — u **qaytaradigan** yorugʻlik; qolganini u **yutadi**. Oq barcha ranglarni qaytaradi, qora hammasini yutadi. Koʻk yorugʻlikdagi qizil koʻylakning qaytaradigan qizili yoʻq — shuning uchun u **qora** koʻrinadi.'],
    ['Filtrlar', '**Filtr** oʻz rangini oʻtkazadi va boshqalarini **yutadi**. U rang yarata olmaydi. Qizil filtrdan keyin koʻk filtr deyarli hech narsani oʻtkazmaydi.'],
    ['Ranglarni aralashtirish', 'Yorugʻliklar **qoʻshilib** aralashadi: qizil + yashil = sariq, **qizil + yashil + koʻk = oq** — ekranlar shunday ishlaydi. Boʻyoq va siyohlar **ayirilib** aralashadi: har biri baʼzi ranglarni yutadi, shuning uchun sariq + koʻk boʻyoq yashil beradi. Printerlar havorang, qirmizi va sariqdan foydalanadi.'],
  ],
  f: [{ n: 'Yorugʻlik chastotasi', v: ['chastota', 'yorugʻlik tezligi, 3.0 × 10⁸ m/s', 'toʻlqin uzunligi'], note: 'Koʻrinadigan yorugʻlik: taxminan 400 nm (binafsha) dan 700 nm (qizil) gacha.' }],
  cap: 'Toʻlqin uzunligini qisqartiring — chastota ortadi. Koʻrinadigan diapazon boʻylab bu sizni qizildan yashil orqali binafshagacha olib boradi.',
  w: { t: 'Turli yorugʻlikdagi qizil koʻylak', s: ['Oq yorugʻlik: koʻylak qizilni qaytaradi, qolganini yutadi — qizil koʻrinadi', 'Qizil yorugʻlik: u qizilni qaytaradi — baribir qizil', 'Koʻk yorugʻlik: u koʻkni yutadi va qaytaradigan qizili yoʻq — qora koʻrinadi', 'Qizil yorugʻlikda f = 3.0 × 10⁸ / 700 × 10⁻⁹ ≈ 429 THz'] },
  obj: ['Obyektlar rangini qaytarish va yutish orqali tushuntirish', 'Filtrlar va rangli yoritish taʼsirini bashorat qilish', 'Yorugʻlikning qoʻshiluvchi va boʻyoqlarning ayiruvchi aralashishini farqlash hamda f = c / λ dan foydalanish'],
  rw: 'Sahna yoritish dizaynerlari liboslarni bir sahnadan ikkinchisiga yarqiratish, yoʻq qilish yoki rangini oʻzgartirish uchun rangli filtrlar (jellar) va rang aralashtirish qoidalaridan foydalanadi.',
  r: ['Rang toʻlqin uzunligiga bogʻliq: taxminan 400–700 nm.', 'Obyektlar oʻz rangini qaytaradi va qolganini yutadi.', 'Filtrlar oʻz rangini oʻtkazadi va boshqalarini yutadi.', 'Yorugʻliklar qoʻshiladi (QYK → oq); boʻyoqlar ayiriladi.'],
  hk: 'Tungi klubning koʻk yorugʻligida yorqin qizil futbolka qora boʻlib qoladi. Futbolkaga hech narsa boʻlmadi. Unda uning rangi qayerga ketdi?',
  tz: 'Keyingi safar: koʻz yorugʻlikni qanday fokuslaydi.',
  q: colQs.uz,
};

// ─────────────────────────────── The Eye ───────────────────────────────

const eyeQs = bank('w-eye', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Where must the image form for you to see an object clearly?', o: ['On the retina at the back of the eye', 'On the cornea', 'In the pupil', 'In the middle of the eye'], e: 'The retina is covered with light-sensitive cells; a sharp image there sends a clear picture to the brain.', h: 'The light-sensitive layer.' },
    uz: { p: 'Obyektni aniq koʻrishingiz uchun tasvir qayerda hosil boʻlishi kerak?', o: ['Koʻz orqasidagi toʻr pardada', 'Shox pardada', 'Qorachiqda', 'Koʻzning oʻrtasida'], e: 'Toʻr parda yorugʻlikni sezuvchi hujayralar bilan qoplangan; u yerdagi aniq tasvir miyaga aniq rasm yuboradi.', h: 'Yorugʻlikni sezuvchi qatlam.' },
  },
  // 2
  {
    t: 'match', d: 1,
    en: { p: 'Match each part of the eye with its job.', pairs: [['Cornea', 'does most of the bending of light'], ['Lens', 'changes shape for fine focusing'], ['Iris', 'controls the size of the pupil'], ['Retina', 'detects the light and sends signals to the brain']], e: 'The cornea provides about two-thirds of the eye’s focusing power; the lens adjusts the rest.', h: 'Bend, adjust, control, detect.' },
    uz: { p: 'Koʻzning har bir qismini uning vazifasi bilan moslang.', pairs: [['Shox parda', 'yorugʻlikni eng koʻp egadi'], ['Gavhar', 'aniq fokuslash uchun shaklini oʻzgartiradi'], ['Rangdor parda', 'qorachiq oʻlchamini boshqaradi'], ['Toʻr parda', 'yorugʻlikni sezadi va miyaga signal yuboradi']], e: 'Shox parda koʻzning fokuslash kuchining taxminan uchdan ikkisini beradi; gavhar qolganini sozlaydi.', h: 'Egish, sozlash, boshqarish, sezish.' },
  },
  // 3
  {
    t: 'num', a: 40, u: 'D', d: 2,
    en: { p: 'When relaxed, the eye’s focusing system has a focal length of about 0.025 m. What is its power in dioptres?', s: ['P = 1 / f', '= 1 / 0.025', '= 40 D'], e: 'A power of about 40 dioptres focuses distant objects onto the retina about 2.5 cm behind the lens.', h: 'P = 1 / f, with f in metres.' },
    uz: { p: 'Boʻshashgan holatda koʻzning fokuslash tizimi fokus masofasi taxminan 0.025 m. Uning optik kuchi dioptriyalarda qancha?', s: ['P = 1 / f', '= 1 / 0.025', '= 40 D'], e: 'Taxminan 40 dioptriya optik kuch uzoqdagi obyektlarni gavhar ortidan taxminan 2.5 sm dagi toʻr pardaga fokuslaydi.', h: 'P = 1 / f, f metrlarda.' },
  },
  // 4
  {
    t: 'num', a: 44, u: 'D', d: 3,
    en: { p: 'To focus an object 0.25 m away onto a retina 0.025 m behind the lens, what power must the eye have? (1/f = 1/u + 1/v)', s: ['P = 1/u + 1/v = 1/0.25 + 1/0.025', '= 4 + 40', '= 44 D'], e: 'The eye adds about 4 dioptres for near objects by making its lens fatter — this is accommodation.', h: 'Add the two reciprocals.' },
    uz: { p: '0.25 m uzoqlikdagi obyektni gavhar ortidan 0.025 m dagi toʻr pardaga fokuslash uchun koʻz qanday optik kuchga ega boʻlishi kerak? (1/f = 1/u + 1/v)', s: ['P = 1/u + 1/v = 1/0.25 + 1/0.025', '= 4 + 40', '= 44 D'], e: 'Koʻz yaqin obyektlar uchun gavharini qalinlashtirib taxminan 4 dioptriya qoʻshadi — bu akkomodatsiya.', h: 'Ikki teskari qiymatni qoʻshing.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the eye focus on a book after looking at a distant mountain?', o: ['The ciliary muscles let the lens become fatter, increasing its power', 'The eyeball gets longer', 'The pupil gets wider', 'The cornea moves forward'], e: 'A fatter lens bends light more, bringing the image of the nearby book onto the retina. This is called accommodation.', h: 'Change the lens shape.' },
    uz: { p: 'Uzoqdagi togʻga qaragandan keyin koʻz kitobga qanday fokuslanadi?', o: ['Kiprik muskullari gavharning qalinlashishiga imkon berib, uning optik kuchini oshiradi', 'Koʻz soqqasi uzayadi', 'Qorachiq kengayadi', 'Shox parda oldinga siljiydi'], e: 'Qalinroq gavhar yorugʻlikni koʻproq egib, yaqin kitob tasvirini toʻr pardaga olib keladi. Bu akkomodatsiya deb ataladi.', h: 'Gavhar shaklini oʻzgartirish.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A short-sighted (myopic) person sees distant objects blurred. Where does the image of a distant object form, and how is it corrected?', o: ['In front of the retina; corrected with a diverging (concave) lens', 'Behind the retina; corrected with a converging lens', 'On the retina; no correction needed', 'In front of the retina; corrected with a converging lens'], e: 'The eye is too powerful (or too long) for distant objects. A diverging lens spreads the rays a little so they meet on the retina.', h: 'Too much bending needs less.' },
    uz: { p: 'Yaqindan koʻruvchi (miop) odam uzoqdagi obyektlarni xira koʻradi. Uzoqdagi obyekt tasviri qayerda hosil boʻladi va u qanday tuzatiladi?', o: ['Toʻr parda oldida; sochuvchi (botiq) linza bilan tuzatiladi', 'Toʻr parda ortida; yigʻuvchi linza bilan tuzatiladi', 'Toʻr pardada; tuzatish kerak emas', 'Toʻr parda oldida; yigʻuvchi linza bilan tuzatiladi'], e: 'Koʻz uzoqdagi obyektlar uchun juda kuchli (yoki juda uzun). Sochuvchi linza nurlarni biroz yoyib, ularni toʻr pardada uchrashtiradi.', h: 'Ortiqcha egish kamaytirishni talab qiladi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A long-sighted (hypermetropic) person cannot focus on near objects. How is this corrected?', o: ['With a converging (convex) lens, which adds focusing power', 'With a diverging lens', 'With a flat sheet of glass', 'By wearing tinted glasses'], e: 'The eye cannot bend light enough for close objects, so the image would form behind the retina. A converging lens helps it.', h: 'Not enough bending needs more.' },
    uz: { p: 'Uzoqdan koʻruvchi (gipermetrop) odam yaqin obyektlarga fokuslana olmaydi. Bu qanday tuzatiladi?', o: ['Fokuslash kuchini qoʻshadigan yigʻuvchi (qavariq) linza bilan', 'Sochuvchi linza bilan', 'Yassi shisha varaq bilan', 'Rangli koʻzoynak taqib'], e: 'Koʻz yaqin obyektlar uchun yorugʻlikni yetarlicha egolmaydi, shuning uchun tasvir toʻr parda ortida hosil boʻlardi. Yigʻuvchi linza unga yordam beradi.', h: 'Yetarli boʻlmagan egish koʻproqni talab qiladi.' },
  },
  // 8
  {
    t: 'num', a: -0.5, u: 'D', d: 3,
    en: { p: 'A short-sighted person can see clearly only up to 2.0 m away (their far point). What power of lens lets them see distant objects? The lens must have its focal point at their far point.', s: ['Diverging lens: f = −2.0 m', 'P = 1 / f = 1 / (−2.0)', '= −0.5 D'], e: 'Parallel rays from far away leave the lens as if coming from 2.0 m, where the eye can focus. Diverging lenses have negative power.', h: 'Diverging lenses have negative focal lengths.' },
    uz: { p: 'Yaqindan koʻruvchi odam faqat 2.0 m gacha aniq koʻradi (uning uzoq nuqtasi). Qanday optik kuchli linza unga uzoqdagi obyektlarni koʻrishga imkon beradi? Linzaning fokus nuqtasi uning uzoq nuqtasida boʻlishi kerak.', s: ['Sochuvchi linza: f = −2.0 m', 'P = 1 / f = 1 / (−2.0)', '= −0.5 D'], e: 'Uzoqdan kelgan parallel nurlar linzadan xuddi 2.0 m dan, koʻz fokuslana oladigan joydan kelayotgandek chiqadi. Sochuvchi linzalarning optik kuchi manfiy.', h: 'Sochuvchi linzalarning fokus masofasi manfiy.' },
  },
  // 9
  {
    t: 'num', a: 3, u: 'D', d: 3,
    en: { p: 'A long-sighted person’s near point is 1.0 m. What lens power lets them read at 0.25 m? The lens must form a virtual image at 1.0 m of a page 0.25 m away: P = 1/0.25 − 1/1.0.', s: ['P = 1/0.25 − 1/1.0', '= 4 − 1', '= 3 D'], e: 'A +3 D converging lens. Reading glasses of +1 to +3 D are common from middle age onwards.', h: 'Follow the formula given.' },
    uz: { p: 'Uzoqdan koʻruvchi odamning yaqin nuqtasi 1.0 m. Qanday linza kuchi unga 0.25 m da oʻqishga imkon beradi? Linza 0.25 m uzoqlikdagi sahifaning 1.0 m da mavhum tasvirini hosil qilishi kerak: P = 1/0.25 − 1/1.0.', s: ['P = 1/0.25 − 1/1.0', '= 4 − 1', '= 3 D'], e: '+3 D yigʻuvchi linza. +1 dan +3 D gacha boʻlgan oʻqish koʻzoynaklari oʻrta yoshdan boshlab keng tarqalgan.', h: 'Berilgan formulaga amal qiling.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains short sight. Which line is wrong?', lines: ['A short-sighted eye focuses distant light too strongly', 'The image of a distant object forms in front of the retina', 'So the person needs a converging lens to correct it', 'Their glasses will have a negative power in dioptres'], e: 'Too much focusing needs a DIVERGING lens to reduce it — which is why the power is negative.', h: 'Does the eye need more bending or less?' },
    uz: { p: 'Oʻquvchi yaqindan koʻrishni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Yaqindan koʻruvchi koʻz uzoqdagi yorugʻlikni juda kuchli fokuslaydi', 'Uzoqdagi obyekt tasviri toʻr parda oldida hosil boʻladi', 'Shuning uchun odamga tuzatish uchun yigʻuvchi linza kerak', 'Uning koʻzoynagi dioptriyalarda manfiy optik kuchga ega boʻladi'], e: 'Ortiqcha fokuslashni kamaytirish uchun SOCHUVCHI linza kerak — shuning uchun optik kuch manfiy.', h: 'Koʻzga koʻproq egish kerakmi yoki kamroq?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the parts that light passes through in order, from outside to the back of the eye.', items: ['Cornea', 'Pupil', 'Lens', 'Vitreous humour (the jelly)', 'Retina'], e: 'Light is bent mostly at the cornea, passes through the pupil, is fine-focused by the lens and crosses the jelly to the retina.', h: 'From front to back.' },
    uz: { p: 'Yorugʻlik oʻtadigan qismlarni tashqaridan koʻz orqasigacha tartiblang.', items: ['Shox parda', 'Qorachiq', 'Gavhar', 'Shishasimon tana (jele)', 'Toʻr parda'], e: 'Yorugʻlik asosan shox pardada egiladi, qorachiqdan oʻtadi, gavharda aniq fokuslanadi va jeledan oʻtib toʻr pardaga yetadi.', h: 'Oldindan orqaga.' },
  },
  // 12
  {
    t: 'fill', a: 2, u: 'D', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A converging lens with a focal length of 0.50 m has a power of ___ D.', e: 'P = 1 / f = 1 / 0.50 = 2 D.', h: 'P = 1 / f.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Fokus masofasi 0.50 m boʻlgan yigʻuvchi linzaning optik kuchi ___ D.', e: 'P = 1 / f = 1 / 0.50 = 2 D.', h: 'P = 1 / f.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the pupil become smaller in bright sunlight?', o: ['The iris closes it to let in less light and protect the retina', 'The lens is getting fatter', 'The eye is focusing on a distant object', 'The cornea shrinks in the heat'], e: 'The iris is a ring of muscle that controls how much light enters. In dim light it opens the pupil wide.', h: 'Controlling the amount of light.' },
    uz: { p: 'Nima uchun yorqin quyosh nurida qorachiq kichrayadi?', o: ['Rangdor parda kamroq yorugʻlik kiritish va toʻr pardani himoya qilish uchun uni yopadi', 'Gavhar qalinlashmoqda', 'Koʻz uzoqdagi obyektga fokuslanmoqda', 'Shox parda issiqda qisqaradi'], e: 'Rangdor parda — qancha yorugʻlik kirishini boshqaradigan halqasimon muskul. Xira yorugʻlikda u qorachiqni keng ochadi.', h: 'Yorugʻlik miqdorini boshqarish.' },
  },
  // 14
  {
    t: 'num', a: -0.4, u: 'm', d: 2,
    en: { p: 'A prescription reads −2.5 D. What is the focal length of the lens?', s: ['f = 1 / P', '= 1 / (−2.5)', '= −0.4 m'], e: 'A diverging lens with a 40 cm focal length — for a short-sighted eye.', h: 'f = 1 / P.' },
    uz: { p: 'Retseptda −2.5 D yozilgan. Linzaning fokus masofasi qancha?', s: ['f = 1 / P', '= 1 / (−2.5)', '= −0.4 m'], e: 'Fokus masofasi 40 sm boʻlgan sochuvchi linza — yaqindan koʻruvchi koʻz uchun.', h: 'f = 1 / P.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The rods in the retina let us see colour.', e: 'False. Rods work in dim light but only in shades of grey. The cones, of three types, give colour vision in good light.', h: 'Rods for dim light, cones for colour.' },
    uz: { p: 'Toʻr pardadagi tayoqchalar rangni koʻrishga imkon beradi.', e: 'Notoʻgʻri. Tayoqchalar xira yorugʻlikda ishlaydi, lekin faqat kulrang tuslarda. Uch turdagi kolbachalar yaxshi yorugʻlikda rangli koʻrishni taʼminlaydi.', h: 'Tayoqchalar — xira yorugʻlik uchun, kolbachalar — rang uchun.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do many people need reading glasses after about age 45?', o: ['The lens becomes stiffer and can no longer get fat enough to focus on near objects', 'The eyeball shrinks', 'The retina stops working', 'The pupil cannot close'], e: 'This loss of accommodation is called presbyopia. The near point moves further away, so a converging lens is needed for reading.', h: 'The lens loses flexibility.' },
    uz: { p: 'Nima uchun koʻp odamlarga taxminan 45 yoshdan keyin oʻqish koʻzoynagi kerak boʻladi?', o: ['Gavhar qattiqlashadi va yaqin obyektlarga fokuslanish uchun yetarlicha qalinlasha olmaydi', 'Koʻz soqqasi kichrayadi', 'Toʻr parda ishlashdan toʻxtaydi', 'Qorachiq yopila olmaydi'], e: 'Akkomodatsiyaning bunday yoʻqolishi presbiopiya deb ataladi. Yaqin nuqta uzoqlashadi, shuning uchun oʻqish uchun yigʻuvchi linza kerak.', h: 'Gavhar egiluvchanligini yoʻqotadi.' },
  },
  // 17
  {
    t: 'num', a: 42, u: 'D', d: 2,
    en: { p: 'Thin lenses in contact add their powers. An eye of 40 D wears a +2.0 D contact lens. What is the total power?', s: ['P_total = P_eye + P_lens', '= 40 + 2.0', '= 42 D'], e: 'Powers in dioptres simply add, which is one reason opticians use them instead of focal lengths.', h: 'Add the powers.' },
    uz: { p: 'Bir-biriga tegib turgan yupqa linzalarning optik kuchlari qoʻshiladi. 40 D koʻz +2.0 D kontakt linza taqadi. Umumiy optik kuch qancha?', s: ['P_umumiy = P_koʻz + P_linza', '= 40 + 2.0', '= 42 D'], e: 'Dioptriyalardagi optik kuchlar shunchaki qoʻshiladi — bu optiklar fokus masofalari oʻrniga ulardan foydalanishining bir sababi.', h: 'Optik kuchlarni qoʻshing.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does the cornea, not the lens, do most of the eye’s focusing?', o: ['Light slows the most at the air–cornea surface, where the refractive index changes most', 'The cornea is thicker than the lens', 'The lens does not let light through', 'The cornea is closer to the retina'], e: 'Refraction depends on the change in refractive index. Air (1.00) to cornea (about 1.38) is a big jump; inside the eye the changes are small.', h: 'Where is the biggest change of refractive index?' },
    uz: { p: 'Nima uchun koʻzning fokuslashining asosiy qismini gavhar emas, shox parda bajaradi?', o: ['Yorugʻlik eng koʻp havo–shox parda sirtida sekinlashadi, u yerda sindirish koʻrsatkichi eng koʻp oʻzgaradi', 'Shox parda gavhardan qalinroq', 'Gavhar yorugʻlikni oʻtkazmaydi', 'Shox parda toʻr pardaga yaqinroq'], e: 'Sinish sindirish koʻrsatkichi oʻzgarishiga bogʻliq. Havodan (1.00) shox pardaga (taxminan 1.38) — katta sakrash; koʻz ichida oʻzgarishlar kichik.', h: 'Sindirish koʻrsatkichining eng katta oʻzgarishi qayerda?' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is your vision blurred when you open your eyes under water, but clear with swimming goggles?', o: ['Water’s refractive index is close to the cornea’s, so the cornea loses most of its focusing; goggles put air back in front of the eye', 'Water is dirty', 'The pupil closes under water', 'Light does not travel in water'], e: 'With little change in refractive index at the cornea, the eye becomes strongly long-sighted. The air gap in goggles restores normal focusing.', h: 'What makes the cornea focus?' },
    uz: { p: 'Nima uchun suv ostida koʻzingizni ochganingizda koʻrishingiz xira, suzish koʻzoynagi bilan esa aniq?', o: ['Suvning sindirish koʻrsatkichi shox pardanikiga yaqin, shuning uchun shox parda fokuslashining koʻp qismini yoʻqotadi; koʻzoynak koʻz oldiga havoni qaytaradi', 'Suv iflos', 'Suv ostida qorachiq yopiladi', 'Suvda yorugʻlik tarqalmaydi'], e: 'Shox pardada sindirish koʻrsatkichi deyarli oʻzgarmasa, koʻz kuchli uzoqdan koʻruvchi boʻlib qoladi. Koʻzoynakdagi havo qatlami odatdagi fokuslashni tiklaydi.', h: 'Shox pardani nima fokuslatadi?' },
  },
  // 20
  {
    t: 'num', a: 5, u: 'D', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you focus a sharp image of a distant window onto a sheet of paper with a converging lens. The paper is 0.20 m from the lens. What is the lens’s power?', s: ['For a distant object the image forms at the focal point: f = 0.20 m', 'P = 1 / f = 1 / 0.20', 'P = 5 D'], e: 'A quick way to find the power of reading glasses or a magnifying glass.', h: 'A distant object focuses at f.' },
    uz: { p: 'Amaliy: yigʻuvchi linza bilan uzoqdagi derazaning aniq tasvirini qogʻoz varagʻiga fokuslaysiz. Qogʻoz linzadan 0.20 m uzoqlikda. Linzaning optik kuchi qancha?', s: ['Uzoqdagi obyekt uchun tasvir fokus nuqtasida hosil boʻladi: f = 0.20 m', 'P = 1 / f = 1 / 0.20', 'P = 5 D'], e: 'Oʻqish koʻzoynagi yoki lupaning optik kuchini topishning tezkor usuli.', h: 'Uzoqdagi obyekt f da fokuslanadi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why must the object be far away (such as a window across the room or a tree outside) for this method?', o: ['Rays from a distant object arrive almost parallel, so the image forms at the focal point', 'Distant objects are brighter', 'Near objects cannot be focused by any lens', 'The paper must be in shadow'], e: 'For a near object the image forms beyond the focal point, so the measured distance would be too large. The further the object, the smaller the error.', h: 'Where do parallel rays meet?' },
    uz: { p: 'Amaliy: nima uchun bu usul uchun obyekt uzoqda (masalan, xonaning narigi tomonidagi deraza yoki tashqaridagi daraxt) boʻlishi kerak?', o: ['Uzoqdagi obyektdan nurlar deyarli parallel keladi, shuning uchun tasvir fokus nuqtasida hosil boʻladi', 'Uzoqdagi obyektlar yorqinroq', 'Yaqin obyektlarni hech qanday linza fokuslay olmaydi', 'Qogʻoz soyada boʻlishi kerak'], e: 'Yaqin obyekt uchun tasvir fokus nuqtasidan uzoqroqda hosil boʻladi, shuning uchun oʻlchangan masofa juda katta boʻlardi. Obyekt qanchalik uzoq boʻlsa, xato shunchalik kichik.', h: 'Parallel nurlar qayerda uchrashadi?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Converging lenses have positive power and diverging lenses have negative power.', e: 'True. Opticians write converging prescriptions with + and diverging ones with −.', h: 'Sign convention.' },
    uz: { p: 'Yigʻuvchi linzalarning optik kuchi musbat, sochuvchi linzalarniki esa manfiy.', e: 'Toʻgʻri. Optiklar yigʻuvchi retseptlarni + bilan, sochuvchilarini esa − bilan yozadi.', h: 'Ishoralar qoidasi.' },
  },
  // 23
  {
    t: 'num', a: 0.5, u: 'm', d: 1,
    en: { p: 'Reading glasses are labelled +2.0 D. What is their focal length?', s: ['f = 1 / P', '= 1 / 2.0', '= 0.5 m'], e: 'A converging lens with a 50 cm focal length.', h: 'f = 1 / P.' },
    uz: { p: 'Oʻqish koʻzoynagida +2.0 D deb yozilgan. Uning fokus masofasi qancha?', s: ['f = 1 / P', '= 1 / 2.0', '= 0.5 m'], e: 'Fokus masofasi 50 sm boʻlgan yigʻuvchi linza.', h: 'f = 1 / P.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Most people have three kinds of cone cell. What does this explain?', o: ['Why three primary colours of light (red, green, blue) can make almost any colour we see', 'Why we have two eyes', 'Why the sky is blue', 'Why we cannot see ultraviolet'], e: 'Each cone type responds best to a different range of wavelengths. Our sense of colour comes from comparing their signals; people with colour blindness have a missing or altered type.', h: 'Three detectors, three primaries.' },
    uz: { p: 'Koʻpchilik odamlarda uch turdagi kolbacha hujayra bor. Bu nimani tushuntiradi?', o: ['Nima uchun yorugʻlikning uchta asosiy rangi (qizil, yashil, koʻk) biz koʻradigan deyarli har qanday rangni hosil qila oladi', 'Nima uchun ikkita koʻzimiz bor', 'Nima uchun osmon koʻk', 'Nima uchun ultrabinafshani koʻra olmaymiz'], e: 'Har bir kolbacha turi turli toʻlqin uzunliklari oraligʻiga eng yaxshi javob beradi. Rang hissimiz ularning signallarini solishtirishdan kelib chiqadi; daltonizmi bor odamlarda bir tur yoʻq yoki oʻzgargan.', h: 'Uchta sezgich, uchta asosiy rang.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In what way is the eye like a camera?', o: ['Both use a converging lens to form a real, upside-down image on a light-sensitive surface', 'Both store pictures permanently', 'Both focus by moving the lens closer to the sensor', 'Both see only in black and white'], e: 'The retina is like the sensor and the iris like the aperture. A camera focuses by moving its lens; the eye changes its lens shape instead.', h: 'Lens, image, sensor.' },
    uz: { p: 'Koʻz qanday jihatdan kameraga oʻxshaydi?', o: ['Ikkalasi ham yorugʻlik sezuvchi sirtda haqiqiy, teskari tasvir hosil qilish uchun yigʻuvchi linzadan foydalanadi', 'Ikkalasi ham rasmlarni doimiy saqlaydi', 'Ikkalasi ham linzani sensorga yaqinlashtirib fokuslaydi', 'Ikkalasi ham faqat oq-qora koʻradi'], e: 'Toʻr parda sensorga, rangdor parda esa diafragmaga oʻxshaydi. Kamera linzasini siljitib fokuslaydi; koʻz esa buning oʻrniga gavhar shaklini oʻzgartiradi.', h: 'Linza, tasvir, sensor.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The image formed on the retina is upside down; the brain turns it the right way up.', e: 'True. A converging lens forms a real, inverted image; the brain interprets it so we see the world upright.', h: 'Real images are inverted.' },
    uz: { p: 'Toʻr pardada hosil boʻlgan tasvir teskari; miya uni toʻgʻri holatga keltiradi.', e: 'Toʻgʻri. Yigʻuvchi linza haqiqiy, teskari tasvir hosil qiladi; miya uni shunday talqin qiladiki, biz dunyoni toʻgʻri koʻramiz.', h: 'Haqiqiy tasvirlar teskari.' },
  },
]);

export const wEye: Lesson = {
  id: 'w-eye',
  title: 'The Eye and Vision',
  tagline: 'A living lens that refocuses in a blink',
  level: 2,
  hook: 'Look up from this screen at something across the room, then back again. Your eye has just refocused twice, faster than any camera — without moving its lens at all. How?',
  teaser: 'Next time: how light is trapped inside a glass fibre.',
  concepts: [
    { heading: 'How the eye focuses', body: 'Light is bent mostly by the **cornea** and fine-tuned by the **lens**, forming a real, **upside-down image on the retina**. The **iris** controls the size of the pupil. The relaxed eye has a power of about **40 dioptres** (P = 1 / f).' },
    { heading: 'Accommodation', body: 'To focus on near objects, the **ciliary muscles** let the lens become **fatter**, adding a few dioptres. With age the lens stiffens (**presbyopia**), the near point recedes, and reading glasses are needed.' },
    { heading: 'Correcting vision', body: '**Short sight**: the image of distant objects forms in front of the retina — corrected with a **diverging** lens (negative power). **Long sight**: near objects focus behind the retina — corrected with a **converging** lens (positive power). Powers of thin lenses in contact **add**.' },
    { heading: 'Seeing light and colour', body: 'The retina has **rods** for dim light (grey only) and **three types of cone** for colour in good light — which is why three primary colours can make almost every colour we see.' },
  ],
  formulas: [
    {
      name: 'Power of a lens',
      expr: 'P = 1 / f',
      vars: [
        { sym: 'P', meaning: 'power of the lens', unit: 'D (dioptres)' },
        { sym: 'f', meaning: 'focal length (negative for a diverging lens)', unit: 'm' },
      ],
      note: 'Powers of thin lenses in contact add. Converging: positive; diverging: negative.',
    },
  ],
  visual: { kind: 'lens', params: { mode: 'lens' }, caption: 'A converging lens forming an image. Move the object closer and see how far the image moves — the eye avoids this by changing the lens’s power instead.' },
  worked: {
    title: 'Glasses for short sight',
    steps: ['Far point = 2.0 m: the eye cannot focus beyond this', 'The lens must make distant rays appear to come from 2.0 m: f = −2.0 m', 'P = 1 / (−2.0) = −0.5 D, a diverging lens', 'Combined with the eye’s 40 D, total power is 39.5 D for distant objects'],
  },
  objectives: ['Describe how the cornea, lens, iris and retina form an image', 'Use P = 1/f and explain accommodation', 'Explain how short and long sight are corrected with lenses'],
  realWorld: 'Laser eye surgery reshapes the cornea by a few micrometres to change its power by a few dioptres — enough to remove the need for glasses.',
  questions: eyeQs.questions,
  review: ['Cornea does most focusing; lens fine-tunes; image on the retina.', 'Accommodation: the lens gets fatter for near objects.', 'Short sight → diverging lens (−D); long sight → converging lens (+D).', 'P = 1/f; powers in contact add.'],
};

export const wEyeUz: LessonPack = {
  c: [
    ['Koʻz qanday fokuslaydi', 'Yorugʻlik asosan **shox pardada** egiladi va **gavharda** aniq sozlanadi, **toʻr pardada haqiqiy, teskari tasvir** hosil qiladi. **Rangdor parda** qorachiq oʻlchamini boshqaradi. Boʻshashgan koʻzning optik kuchi taxminan **40 dioptriya** (P = 1 / f).'],
    ['Akkomodatsiya', 'Yaqin obyektlarga fokuslanish uchun **kiprik muskullari** gavharning **qalinlashishiga** imkon beradi va bir necha dioptriya qoʻshadi. Yosh bilan gavhar qattiqlashadi (**presbiopiya**), yaqin nuqta uzoqlashadi va oʻqish koʻzoynagi kerak boʻladi.'],
    ['Koʻrishni tuzatish', '**Yaqindan koʻrish**: uzoqdagi obyektlar tasviri toʻr parda oldida hosil boʻladi — **sochuvchi** linza (manfiy kuch) bilan tuzatiladi. **Uzoqdan koʻrish**: yaqin obyektlar toʻr parda ortida fokuslanadi — **yigʻuvchi** linza (musbat kuch) bilan tuzatiladi. Bir-biriga tegib turgan yupqa linzalarning optik kuchlari **qoʻshiladi**.'],
    ['Yorugʻlik va rangni koʻrish', 'Toʻr pardada xira yorugʻlik uchun **tayoqchalar** (faqat kulrang) va yaxshi yorugʻlikda rang uchun **uch turdagi kolbacha** bor — shuning uchun uchta asosiy rang biz koʻradigan deyarli har bir rangni hosil qila oladi.'],
  ],
  f: [{ n: 'Linzaning optik kuchi', v: ['linzaning optik kuchi', 'fokus masofasi (sochuvchi linza uchun manfiy)'], note: 'Bir-biriga tegib turgan yupqa linzalarning optik kuchlari qoʻshiladi. Yigʻuvchi: musbat; sochuvchi: manfiy.' }],
  cap: 'Tasvir hosil qilayotgan yigʻuvchi linza. Obyektni yaqinlashtiring va tasvir qanchalik siljishini koʻring — koʻz buning oʻrniga gavhar optik kuchini oʻzgartiradi.',
  w: { t: 'Yaqindan koʻrish uchun koʻzoynak', s: ['Uzoq nuqta = 2.0 m: koʻz bundan uzoqqa fokuslana olmaydi', 'Linza uzoqdagi nurlarni 2.0 m dan kelayotgandek koʻrsatishi kerak: f = −2.0 m', 'P = 1 / (−2.0) = −0.5 D, sochuvchi linza', 'Koʻzning 40 D bilan birga uzoq obyektlar uchun umumiy kuch 39.5 D'] },
  obj: ['Shox parda, gavhar, rangdor parda va toʻr parda tasvirni qanday hosil qilishini tavsiflash', 'P = 1/f dan foydalanish va akkomodatsiyani tushuntirish', 'Yaqindan va uzoqdan koʻrish linzalar bilan qanday tuzatilishini tushuntirish'],
  rw: 'Lazer bilan koʻz jarrohligi shox pardani bir necha mikrometrga qayta shakllantirib, uning optik kuchini bir necha dioptriyaga oʻzgartiradi — koʻzoynakka ehtiyojni yoʻqotish uchun yetarli.',
  r: ['Shox parda asosiy fokuslashni bajaradi; gavhar aniq sozlaydi; tasvir toʻr pardada.', 'Akkomodatsiya: yaqin obyektlar uchun gavhar qalinlashadi.', 'Yaqindan koʻrish → sochuvchi linza (−D); uzoqdan koʻrish → yigʻuvchi linza (+D).', 'P = 1/f; tegib turgan linzalar kuchlari qoʻshiladi.'],
  hk: 'Bu ekrandan koʻzingizni xonaning narigi tomonidagi narsaga koʻtaring, soʻng yana qayting. Koʻzingiz hozirgina ikki marta qayta fokuslandi, har qanday kameradan tezroq — gavharini umuman siljitmasdan. Qanday qilib?',
  tz: 'Keyingi safar: yorugʻlik shisha tola ichida qanday tutib qolinadi.',
  q: eyeQs.uz,
};

export const NEW_WAVES_7 = [
  { unitId: 'waves-u4', lesson: wDispersion, uz: wDispersionUz, title: 'Dispersiya va spektr', tagline: 'Prizma oq yorugʻlikni qanday ajratadi', prediction: { en: 'White light passes through a clear glass prism and comes out as a rainbow. Do you think the prism adds the colours, or were they already there?', uz: 'Oq yorugʻlik tiniq shisha prizmadan oʻtib, kamalak boʻlib chiqadi. Sizningcha, prizma ranglarni qoʻshadimi yoki ular allaqachon bor edimi?' } },
  { unitId: 'waves-u4', lesson: wColour, uz: wColourUz, title: 'Rang, filtrlar va aralashtirish', tagline: 'Nima uchun narsalar oʻz rangida koʻrinadi', prediction: { en: 'A red T-shirt is lit only by blue light. What colour do you think it will look?', uz: 'Qizil futbolka faqat koʻk yorugʻlik bilan yoritilgan. Sizningcha, u qanday rangda koʻrinadi?' } },
  { unitId: 'waves-u4', lesson: wEye, uz: wEyeUz, title: 'Koʻz va koʻrish', tagline: 'Bir zumda qayta fokuslanadigan tirik linza', prediction: { en: 'Your eye refocuses from a distant tree to a book in your hands. What do you think changes inside the eye?', uz: 'Koʻzingiz uzoqdagi daraxtdan qoʻlingizdagi kitobga qayta fokuslanadi. Sizningcha, koʻz ichida nima oʻzgaradi?' } },
];
