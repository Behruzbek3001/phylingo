import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 8 (unit “Light and Optics”): optical fibres, polarisation, diffraction gratings, telescopes. */

// ─────────────────────────────── Optical Fibres ───────────────────────────────

const fibQs = bank('w-optical-fibres', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does light stay inside an optical fibre, even when the fibre bends?', o: ['It undergoes total internal reflection again and again at the core boundary', 'The fibre is painted black on the outside', 'Light is attracted to glass', 'The fibre is a hollow mirror tube'], e: 'Light hits the core–cladding boundary at angles bigger than the critical angle, so it is completely reflected each time.', h: 'Total internal reflection.' },
    uz: { p: 'Tola egilganda ham yorugʻlik optik tola ichida qanday qoladi?', o: ['U oʻzak chegarasida qayta-qayta toʻliq ichki qaytishga uchraydi', 'Tola tashqi tomondan qora rangga boʻyalgan', 'Yorugʻlik shishaga tortiladi', 'Tola ichi boʻsh koʻzgu quvur'], e: 'Yorugʻlik oʻzak–qobiq chegarasiga kritik burchakdan katta burchaklarda uriladi, shuning uchun har safar toʻliq qaytadi.', h: 'Toʻliq ichki qaytish.' },
  },
  // 2
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of an optical fibre with its job.', pairs: [['Core', 'carries the light; has the higher refractive index'], ['Cladding', 'lower refractive index, so TIR happens at its boundary'], ['Outer coating', 'protects the fibre from damage'], ['Fibre bundle in an endoscope', 'carries an image from inside the body']], e: 'The cladding also stops light leaking between fibres that touch, and protects the core surface from scratches.', h: 'Core carries, cladding reflects.' },
    uz: { p: 'Optik tolaning har bir qismini uning vazifasi bilan moslang.', pairs: [['Oʻzak', 'yorugʻlikni tashiydi; sindirish koʻrsatkichi kattaroq'], ['Qobiq', 'sindirish koʻrsatkichi kichikroq, shuning uchun TIQ uning chegarasida sodir boʻladi'], ['Tashqi qoplama', 'tolani shikastlanishdan himoya qiladi'], ['Endoskopdagi tolalar dastasi', 'tana ichidan tasvirni olib chiqadi']], e: 'Qobiq, shuningdek, bir-biriga tegib turgan tolalar orasida yorugʻlik oqib ketishini toʻxtatadi va oʻzak sirtini tirnalishdan himoya qiladi.', h: 'Oʻzak tashiydi, qobiq qaytaradi.' },
  },
  // 3
  {
    t: 'num', a: 80.6, u: '°', d: 3, tol: 0.02,
    en: { p: 'A fibre has a core of refractive index 1.50 and cladding of 1.48. What is the critical angle at the core–cladding boundary?', s: ['sin C = n_cladding / n_core = 1.48 / 1.50', 'sin C = 0.987', 'C ≈ 80.6°'], e: 'Only rays travelling almost along the fibre (more than 80.6° from the normal) are trapped — which keeps the light paths similar in length.', h: 'sin C = n₂ / n₁.' },
    uz: { p: 'Tola oʻzagining sindirish koʻrsatkichi 1.50, qobigʻiniki 1.48. Oʻzak–qobiq chegarasidagi kritik burchak qancha?', s: ['sin C = n_qobiq / n_oʻzak = 1.48 / 1.50', 'sin C = 0.987', 'C ≈ 80.6°'], e: 'Faqat deyarli tola boʻylab (normaldan 80.6° dan koʻproq) harakatlanayotgan nurlar tutib qolinadi — bu yorugʻlik yoʻllarini uzunligi boʻyicha oʻxshash qiladi.', h: 'sin C = n₂ / n₁.' },
  },
  // 4
  {
    t: 'num', a: 41.8, u: '°', d: 2, tol: 0.02,
    en: { p: 'What would the critical angle be for a bare glass core (n = 1.50) surrounded by air?', s: ['sin C = 1.00 / 1.50', 'sin C = 0.667', 'C ≈ 41.8°'], e: 'A bigger difference in refractive index gives a smaller critical angle, but bare fibres leak light wherever they touch something.', h: 'n of air = 1.00.' },
    uz: { p: 'Havo bilan oʻralgan yalangʻoch shisha oʻzak (n = 1.50) uchun kritik burchak qancha boʻlardi?', s: ['sin C = 1.00 / 1.50', 'sin C = 0.667', 'C ≈ 41.8°'], e: 'Sindirish koʻrsatkichidagi kattaroq farq kichikroq kritik burchak beradi, lekin yalangʻoch tolalar biror narsaga tekkan joyda yorugʻlikni chiqarib yuboradi.', h: 'Havo uchun n = 1.00.' },
  },
  // 5
  {
    t: 'num', a: 0.5, u: 'ms', d: 2,
    en: { p: 'Light travels through 100 km of fibre with n = 1.5. How long does it take, in milliseconds? (c = 3.0 × 10⁸ m/s)', s: ['t = n L / c = 1.5 × 1.0 × 10⁵ / 3.0 × 10⁸', '= 5.0 × 10⁻⁴ s', '= 0.5 ms'], e: 'Light in glass travels at c / n = 2.0 × 10⁸ m/s, two-thirds of its speed in a vacuum.', h: 'Speed in fibre = c / n.' },
    uz: { p: 'Yorugʻlik n = 1.5 boʻlgan 100 km tola orqali oʻtadi. Bu millisekundlarda qancha vaqt oladi? (c = 3.0 × 10⁸ m/s)', s: ['t = n L / c = 1.5 × 1.0 × 10⁵ / 3.0 × 10⁸', '= 5.0 × 10⁻⁴ s', '= 0.5 ms'], e: 'Shishada yorugʻlik c / n = 2.0 × 10⁸ m/s tezlikda, vakuumdagi tezligining uchdan ikkisi bilan tarqaladi.', h: 'Toladagi tezlik = c / n.' },
  },
  // 6
  {
    t: 'num', a: 28, u: 'ms', d: 3, tol: 0.02,
    en: { p: 'A transatlantic cable is 5600 km long, with n = 1.5. What is the one-way delay, in milliseconds?', s: ['t = n L / c = 1.5 × 5.6 × 10⁶ / 3.0 × 10⁸', '= 0.028 s', '= 28 ms'], e: 'This delay matters for online games and financial trading, where milliseconds count.', h: 'Convert km to m.' },
    uz: { p: 'Transatlantik kabel uzunligi 5600 km, n = 1.5. Bir tomonlama kechikish millisekundlarda qancha?', s: ['t = n L / c = 1.5 × 5.6 × 10⁶ / 3.0 × 10⁸', '= 0.028 s', '= 28 ms'], e: 'Bu kechikish millisekundlar hisobga olinadigan onlayn oʻyinlar va moliyaviy savdo uchun muhim.', h: 'km ni m ga aylantiring.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For total internal reflection, the core must have a higher refractive index than the cladding.', e: 'True. TIR only happens when light tries to pass from a denser (higher n) material into a less dense one.', h: 'From higher n to lower n.' },
    uz: { p: 'Toʻliq ichki qaytish uchun oʻzakning sindirish koʻrsatkichi qobiqnikidan katta boʻlishi kerak.', e: 'Toʻgʻri. TIQ faqat yorugʻlik zichroq (n kattaroq) materialdan kamroq zich materialga oʻtmoqchi boʻlganda sodir boʻladi.', h: 'Kattaroq n dan kichikroq n ga.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are optical fibres better than copper wires for long-distance internet links?', o: ['They carry far more data, lose less signal over distance and are not affected by electrical interference', 'They are always cheaper to make', 'Light travels faster than the speed of light in them', 'They need no amplifiers at all'], e: 'Light can be switched on and off billions of times a second, and glass absorbs very little of it.', h: 'Bandwidth, loss and interference.' },
    uz: { p: 'Nima uchun uzoq masofali internet aloqalari uchun optik tolalar mis simlardan yaxshiroq?', o: ['Ular ancha koʻp maʼlumot tashiydi, masofa davomida kamroq signal yoʻqotadi va elektr shovqinlariga taʼsirlanmaydi', 'Ularni yasash doim arzonroq', 'Ularda yorugʻlik yorugʻlik tezligidan tez tarqaladi', 'Ularga umuman kuchaytirgich kerak emas'], e: 'Yorugʻlikni soniyasiga milliardlab marta yoqib-oʻchirish mumkin, shisha esa uni juda kam yutadi.', h: 'Oʻtkazish qobiliyati, yoʻqotish va shovqin.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a wide fibre, light can zigzag along many paths of different lengths. Why is this a problem?', o: ['Rays on longer paths arrive later, smearing out short pulses so they overlap (modal dispersion)', 'The longer paths make the light change colour', 'The light leaks out on longer paths', 'The fibre gets hot'], e: 'Thin single-mode fibres allow essentially one path, so pulses stay sharp and data rates can be very high.', h: 'Different paths, different arrival times.' },
    uz: { p: 'Keng tolada yorugʻlik uzunligi turlicha boʻlgan koʻp yoʻllar boʻylab zigzag boʻlib harakatlana oladi. Nima uchun bu muammo?', o: ['Uzunroq yoʻllardagi nurlar kechroq keladi, qisqa impulslarni yoyib, ularni ustma-ust tushiradi (moda dispersiyasi)', 'Uzunroq yoʻllar yorugʻlik rangini oʻzgartiradi', 'Uzunroq yoʻllarda yorugʻlik oqib chiqadi', 'Tola qiziydi'], e: 'Ingichka bir modali tolalar amalda bitta yoʻlga ruxsat beradi, shuning uchun impulslar aniq qoladi va maʼlumot tezligi juda yuqori boʻlishi mumkin.', h: 'Turli yoʻllar, turli kelish vaqtlari.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains how a fibre works. Which line is wrong?', lines: ['Light enters the end of the core', 'It hits the core–cladding boundary at a large angle to the normal', 'The cladding has a higher refractive index, so light reflects back', 'The light reflects many times and emerges at the far end'], e: 'The cladding has a LOWER refractive index than the core. TIR only occurs going from higher n to lower n.', h: 'Which has the higher n?' },
    uz: { p: 'Oʻquvchi tola qanday ishlashini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Yorugʻlik oʻzak uchiga kiradi', 'U oʻzak–qobiq chegarasiga normalga katta burchak ostida uriladi', 'Qobiqning sindirish koʻrsatkichi kattaroq, shuning uchun yorugʻlik orqaga qaytadi', 'Yorugʻlik koʻp marta qaytadi va narigi uchdan chiqadi'], e: 'Qobiqning sindirish koʻrsatkichi oʻzaknikidan KICHIKROQ. TIQ faqat kattaroq n dan kichikroq n ga oʻtishda sodir boʻladi.', h: 'Qaysi birining n i kattaroq?' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a medical endoscope let a doctor see inside a patient’s stomach?', o: ['One bundle of fibres carries light in; a second, ordered bundle carries the image back out', 'It uses X-rays sent down a tube', 'It uses ultrasound echoes', 'It contains a small mirror that the doctor looks at directly'], e: 'In the imaging bundle, each fibre carries one dot of the picture, and the fibres are kept in the same arrangement at both ends.', h: 'Two bundles: one in, one out.' },
    uz: { p: 'Tibbiy endoskop shifokorga bemor oshqozoni ichini qanday koʻrishga imkon beradi?', o: ['Bir tolalar dastasi yorugʻlikni ichkariga olib kiradi; ikkinchi, tartiblangan dasta tasvirni tashqariga olib chiqadi', 'U quvur orqali yuborilgan rentgen nurlaridan foydalanadi', 'U ultratovush aks-sadolaridan foydalanadi', 'Unda shifokor bevosita qaraydigan kichik koʻzgu bor'], e: 'Tasvir dastasida har bir tola rasmning bitta nuqtasini tashiydi va tolalar ikkala uchda bir xil tartibda saqlanadi.', h: 'Ikki dasta: biri ichkariga, biri tashqariga.' },
  },
  // 12
  {
    t: 'num', a: 200000000, u: 'm/s', d: 1,
    en: { p: 'How fast does light travel in a fibre core with n = 1.5? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.5', '= 2.0 × 10⁸ m/s'], e: 'Still incredibly fast — about 200 km every millisecond.', h: 'v = c / n.' },
    uz: { p: 'n = 1.5 boʻlgan tola oʻzagida yorugʻlik qanchalik tez tarqaladi? (c = 3.0 × 10⁸ m/s)', s: ['v = c / n', '= 3.0 × 10⁸ / 1.5', '= 2.0 × 10⁸ m/s'], e: 'Baribir aql bovar qilmaydigan darajada tez — har millisekundda taxminan 200 km.', h: 'v = c / n.' },
  },
  // 13
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of sending a message by optical fibre in order.', items: ['The data is converted into a stream of electrical pulses', 'A laser turns the pulses into flashes of light', 'The flashes travel along the fibre by total internal reflection', 'Amplifiers boost the signal every 50–100 km', 'A photodiode at the far end turns the flashes back into electrical pulses'], e: 'This happens billions of times per second on every fibre in the internet’s backbone.', h: 'Encode, transmit, travel, boost, decode.' },
    uz: { p: 'Optik tola orqali xabar yuborish bosqichlarini tartiblang.', items: ['Maʼlumot elektr impulslari oqimiga aylantiriladi', 'Lazer impulslarni yorugʻlik chaqnashlariga aylantiradi', 'Chaqnashlar toʻliq ichki qaytish orqali tola boʻylab harakatlanadi', 'Kuchaytirgichlar signalni har 50–100 km da kuchaytiradi', 'Narigi uchdagi fotodiod chaqnashlarni yana elektr impulslariga aylantiradi'], e: 'Bu internet magistralidagi har bir tolada soniyasiga milliardlab marta sodir boʻladi.', h: 'Kodlash, uzatish, harakatlanish, kuchaytirish, dekodlash.' },
  },
  // 14
  {
    t: 'fill', a: 20, u: 'dB', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A fibre loses 0.20 dB of signal per kilometre, so over 100 km it loses ___ dB.', e: '0.20 × 100 = 20 dB — the signal is a hundred times weaker, so amplifiers are needed.', h: 'Loss per km × distance.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Tola har kilometrda 0.20 dB signal yoʻqotadi, demak 100 km da ___ dB yoʻqotadi.', e: '0.20 × 100 = 20 dB — signal yuz baravar kuchsizroq, shuning uchun kuchaytirgichlar kerak.', h: 'Har km ga yoʻqotish × masofa.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens if an optical fibre is bent too sharply?', o: ['Some light hits the boundary at less than the critical angle and escapes, weakening the signal', 'The light reverses direction', 'The fibre carries the light faster', 'Nothing — fibres can be bent any amount'], e: 'A tight bend makes the light meet the boundary more steeply. Installers follow a minimum bend radius.', h: 'Angle of incidence versus critical angle.' },
    uz: { p: 'Optik tola juda keskin egilsa nima boʻladi?', o: ['Yorugʻlikning bir qismi chegaraga kritik burchakdan kichik burchakda uriladi va chiqib ketadi, signalni kuchsizlantiradi', 'Yorugʻlik yoʻnalishini teskariga oʻzgartiradi', 'Tola yorugʻlikni tezroq tashiydi', 'Hech narsa — tolalarni istalgancha egish mumkin'], e: 'Keskin egilish yorugʻlikni chegaraga tikroq uchratadi. Oʻrnatuvchilar minimal egilish radiusiga amal qiladi.', h: 'Tushish burchagi va kritik burchak.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Light in an optical fibre travels at 3.0 × 10⁸ m/s.', e: 'False. In glass it travels at c / n, about 2.0 × 10⁸ m/s for n = 1.5.', h: 'Light slows in glass.' },
    uz: { p: 'Optik toladagi yorugʻlik 3.0 × 10⁸ m/s tezlikda tarqaladi.', e: 'Notoʻgʻri. Shishada u c / n tezlikda tarqaladi, n = 1.5 uchun taxminan 2.0 × 10⁸ m/s.', h: 'Shishada yorugʻlik sekinlashadi.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why do fibres use infrared light at wavelengths around 1550 nm rather than visible light?', o: ['Glass absorbs and scatters the least light at these wavelengths, so signals travel further between amplifiers', 'Infrared travels faster than visible light in a vacuum', 'Visible light cannot undergo total internal reflection', 'Infrared is easier to see'], e: 'Scattering in glass falls sharply at longer wavelengths, and around 1550 nm the losses are lowest — about 0.2 dB/km.', h: 'Where is glass most transparent?' },
    uz: { p: 'Nima uchun tolalar koʻrinadigan yorugʻlik emas, taxminan 1550 nm toʻlqin uzunlikdagi infraqizil yorugʻlikdan foydalanadi?', o: ['Bu toʻlqin uzunliklarida shisha yorugʻlikni eng kam yutadi va sochadi, shuning uchun signallar kuchaytirgichlar orasida uzoqroq boradi', 'Vakuumda infraqizil koʻrinadigan yorugʻlikdan tez tarqaladi', 'Koʻrinadigan yorugʻlik toʻliq ichki qaytishga uchray olmaydi', 'Infraqizilni koʻrish osonroq'], e: 'Shishadagi sochilish uzunroq toʻlqin uzunliklarida keskin kamayadi va taxminan 1550 nm da yoʻqotishlar eng kam — taxminan 0.2 dB/km.', h: 'Shisha qayerda eng shaffof?' },
  },
  // 18
  {
    t: 'num', a: 1.66, u: '', d: 3, tol: 0.02,
    en: { p: 'A glass rod in air has a critical angle of 37°. What is its refractive index?', s: ['n = 1 / sin C', '= 1 / sin 37° = 1 / 0.602', '≈ 1.66'], e: 'Dense flint glass has refractive indices around 1.6–1.7.', h: 'sin C = 1 / n.' },
    uz: { p: 'Havodagi shisha tayoqchaning kritik burchagi 37°. Uning sindirish koʻrsatkichi qancha?', s: ['n = 1 / sin C', '= 1 / sin 37° = 1 / 0.602', '≈ 1.66'], e: 'Zich flint shishaning sindirish koʻrsatkichi taxminan 1.6–1.7.', h: 'sin C = 1 / n.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Decorative fibre-optic lamps glow mostly at the tips of their fibres. Why?', o: ['Light is trapped by total internal reflection along each fibre and only escapes at the cut end', 'The tips are painted with glowing paint', 'The fibres are hollow', 'The tips are hotter'], e: 'Very little light escapes from the sides, so the light appears at the ends — the same reason the internet’s light stays in the cable.', h: 'Where can the light escape?' },
    uz: { p: 'Bezak optik tolali chiroqlar asosan tolalari uchida yorishadi. Nima uchun?', o: ['Yorugʻlik har bir tola boʻylab toʻliq ichki qaytish bilan tutib qolinadi va faqat kesilgan uchdan chiqadi', 'Uchlar yorishuvchi boʻyoq bilan boʻyalgan', 'Tolalar ichi boʻsh', 'Uchlar issiqroq'], e: 'Yon tomonlardan juda kam yorugʻlik chiqadi, shuning uchun yorugʻlik uchlarda koʻrinadi — internet yorugʻligi kabelda qolishining sababi ham shu.', h: 'Yorugʻlik qayerdan chiqib keta oladi?' },
  },
  // 20
  {
    t: 'num', a: 1.49, u: '', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: you shine a ray into the curved side of a semicircular glass block, aimed at the centre of the flat side, and increase the angle until the refracted ray just disappears. This happens at 42°. What is the refractive index of the glass?', s: ['At the critical angle, sin C = 1 / n', 'n = 1 / sin 42° = 1 / 0.669', 'n ≈ 1.49'], e: 'Measuring the critical angle is a neat way to find n without measuring any refracted angle.', h: 'n = 1 / sin C.' },
    uz: { p: 'Amaliy: yarim doira shisha blokning egri tomoniga yassi tomon markaziga qaratib nur yuborasiz va singan nur endigina yoʻqolguncha burchakni oshirasiz. Bu 42° da sodir boʻladi. Shishaning sindirish koʻrsatkichi qancha?', s: ['Kritik burchakda sin C = 1 / n', 'n = 1 / sin 42° = 1 / 0.669', 'n ≈ 1.49'], e: 'Kritik burchakni oʻlchash biror singan burchakni oʻlchamasdan n ni topishning qulay usuli.', h: 'n = 1 / sin C.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is a semicircular block used, with the ray aimed at the centre of the flat face?', o: ['The ray enters the curved face along a radius, so it does not bend there; only the flat face affects it', 'The curved face focuses the light', 'Semicircular blocks have no critical angle', 'It makes the ray brighter'], e: 'A ray along a radius meets the curved surface along the normal and passes straight through, so the angle at the flat face is exactly the angle you set.', h: 'What is special about a radius?' },
    uz: { p: 'Amaliy: nima uchun nur yassi yoq markaziga qaratilgan holda yarim doira blokdan foydalaniladi?', o: ['Nur egri yoqqa radius boʻylab kiradi, shuning uchun u yerda egilmaydi; unga faqat yassi yoq taʼsir qiladi', 'Egri yoq yorugʻlikni fokuslaydi', 'Yarim doira bloklarda kritik burchak yoʻq', 'U nurni yorqinroq qiladi'], e: 'Radius boʻylab nur egri sirtga normal boʻylab uriladi va toʻgʻri oʻtadi, shuning uchun yassi yoqdagi burchak aynan siz oʻrnatgan burchak.', h: 'Radiusning nimasi alohida?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Optical fibres are not affected by electrical interference from nearby power cables.', e: 'True. They carry light, not electric current, so electromagnetic interference cannot corrupt the signal.', h: 'Light, not current.' },
    uz: { p: 'Optik tolalarga yaqin atrofdagi elektr kabellaridan kelgan elektr shovqinlari taʼsir qilmaydi.', e: 'Toʻgʻri. Ular elektr tokini emas, yorugʻlikni tashiydi, shuning uchun elektromagnit shovqinlar signalni buza olmaydi.', h: 'Tok emas, yorugʻlik.' },
  },
  // 23
  {
    t: 'num', a: 6, u: 'ms', d: 2, tol: 0.02,
    en: { p: 'A data centre is 600 km away along a fibre with n = 1.5. What is the round-trip time for a signal to go there and back, in milliseconds? (c = 3.0 × 10⁸ m/s)', s: ['One way: t = n L / c = 1.5 × 6.0 × 10⁵ / 3.0 × 10⁸ = 3.0 × 10⁻³ s', 'Round trip = 2 × 3.0 × 10⁻³ s', '= 6 ms'], e: 'Even at two-thirds of the speed of light, distance adds noticeable delay — which is why services build data centres close to their users.', h: 'Find the one-way time, then double it.' },
    uz: { p: 'Maʼlumotlar markazi n = 1.5 boʻlgan tola boʻylab 600 km uzoqlikda. Signalning u yerga borib-qaytish vaqti millisekundlarda qancha? (c = 3.0 × 10⁸ m/s)', s: ['Bir tomonga: t = n L / c = 1.5 × 6.0 × 10⁵ / 3.0 × 10⁸ = 3.0 × 10⁻³ s', 'Borish-qaytish = 2 × 3.0 × 10⁻³ s', '= 6 ms'], e: 'Hatto yorugʻlik tezligining uchdan ikkisida ham masofa sezilarli kechikish qoʻshadi — shuning uchun xizmatlar maʼlumotlar markazlarini foydalanuvchilarga yaqin quradi.', h: 'Bir tomonlama vaqtni toping, soʻng ikki baravar oshiring.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the cladding essential, rather than just using a bare glass core in air?', o: ['Without it, light would leak out wherever the core touched dirt, other fibres or supports', 'Without it, light would travel faster', 'The cladding makes the fibre glow', 'Bare glass cannot carry light'], e: 'Anything touching a bare core changes the boundary and lets light escape. The cladding keeps the reflecting boundary clean and protected inside the fibre.', h: 'What touches the outside of a fibre?' },
    uz: { p: 'Nima uchun havodagi yalangʻoch shisha oʻzak oʻrniga qobiq zarur?', o: ['Usiz oʻzak kir, boshqa tolalar yoki tayanchlarga tekkan joyda yorugʻlik oqib chiqardi', 'Usiz yorugʻlik tezroq tarqalardi', 'Qobiq tolani yorishtiradi', 'Yalangʻoch shisha yorugʻlik tashiy olmaydi'], e: 'Yalangʻoch oʻzakka tekkan har qanday narsa chegarani oʻzgartiradi va yorugʻlikning chiqib ketishiga yoʻl qoʻyadi. Qobiq qaytaruvchi chegarani tola ichida toza va himoyalangan holda saqlaydi.', h: 'Tolaning tashqarisiga nima tegadi?' },
  },
  // 25
  {
    t: 'num', a: 100, u: '', d: 3,
    en: { p: 'A signal loses 20 dB along a fibre. By what factor has its power fallen?', s: ['Factor = 10^(20 / 10)', '= 10²', '= 100'], e: 'Every 10 dB is a factor of 10, so 20 dB is a hundredfold fall in power.', h: 'Each 10 dB is ×10.' },
    uz: { p: 'Signal tola boʻylab 20 dB yoʻqotadi. Uning quvvati necha baravar kamaygan?', s: ['Koʻpaytuvchi = 10^(20 / 10)', '= 10²', '= 100'], e: 'Har 10 dB — 10 baravar, demak 20 dB quvvatning yuz baravar kamayishi.', h: 'Har 10 dB — ×10.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A single optical fibre thinner than a human hair can carry millions of phone calls at once.', e: 'True. Light pulses can be switched extremely fast, and many wavelengths can share one fibre, each carrying its own data stream.', h: 'Huge bandwidth.' },
    uz: { p: 'Inson sochidan ingichka bitta optik tola bir vaqtda millionlab telefon qoʻngʻiroqlarini tashiy oladi.', e: 'Toʻgʻri. Yorugʻlik impulslarini juda tez almashtirish mumkin va bitta tolani har biri oʻz maʼlumot oqimini tashiydigan koʻp toʻlqin uzunliklari baham koʻrishi mumkin.', h: 'Ulkan oʻtkazish qobiliyati.' },
  },
]);

export const wOpticalFibres: Lesson = {
  id: 'w-optical-fibres',
  title: 'Optical Fibres',
  tagline: 'Light trapped in glass carries the internet',
  level: 2,
  hook: 'Nearly every video you stream crossed oceans as flashes of light inside glass threads thinner than a hair — bending round corners without escaping. How can light follow a curved path?',
  teaser: 'Next time: light that vibrates in only one direction.',
  concepts: [
    { heading: 'Trapping light', body: 'An optical fibre has a glass **core** surrounded by **cladding** of slightly **lower refractive index**. Light hitting the boundary at more than the **critical angle** undergoes **total internal reflection**, again and again, so it follows the fibre even round bends.' },
    { heading: 'Critical angle and speed', body: 'At the core–cladding boundary **sin C = n_cladding / n_core** — for 1.50 and 1.48, C ≈ 80.6°. Inside the core light travels at **c / n**, so a length L takes **t = nL / c**: about 0.5 ms per 100 km.' },
    { heading: 'Communications', body: 'Lasers send data as pulses of **infrared** light (around 1550 nm, where glass is clearest). Fibres carry vast amounts of data, lose little signal (about 0.2 dB/km) and ignore electrical interference. Thin **single-mode** fibres stop pulses smearing out.' },
    { heading: 'Medicine and more', body: 'An **endoscope** uses one fibre bundle to carry light in and an **ordered** bundle to carry the image out, letting doctors see inside the body without surgery. Bending a fibre too sharply lets light escape.' },
  ],
  formulas: [
    {
      name: 'Time for light to travel along a fibre',
      expr: 't = n L / c',
      vars: [
        { sym: 't', meaning: 'travel time', unit: 's' },
        { sym: 'n', meaning: 'refractive index of the core', unit: '' },
        { sym: 'L', meaning: 'length of the fibre', unit: 'm' },
        { sym: 'c', meaning: 'speed of light in a vacuum, 3.0 × 10⁸ m/s', unit: 'm/s' },
      ],
      note: 'Critical angle at the core–cladding boundary: sin C = n_cladding / n_core.',
    },
  ],
  visual: { kind: 'refraction', caption: 'Increase the angle of incidence going from glass into a less dense material: beyond the critical angle the refracted ray vanishes and all the light reflects — the principle of the optical fibre.' },
  worked: {
    title: 'A fibre across the ocean',
    steps: ['Core 1.50, cladding 1.48: sin C = 1.48 / 1.50, C ≈ 80.6°', 'Speed in core: v = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s', 'For 5600 km: t = 1.5 × 5.6 × 10⁶ / 3.0 × 10⁸ = 0.028 s', 'A one-way delay of 28 ms'],
  },
  objectives: ['Explain how total internal reflection traps light in a fibre', 'Calculate critical angles and travel times in fibres', 'Describe uses of fibres in communications and medicine'],
  realWorld: 'Over 1.4 million kilometres of undersea fibre-optic cable link the continents, carrying almost all intercontinental internet traffic.',
  questions: fibQs.questions,
  review: ['Core has higher n than cladding; TIR traps the light.', 'sin C = n_cladding / n_core.', 'Travel time t = nL / c.', 'Uses: internet, endoscopes; avoid sharp bends.'],
};

export const wOpticalFibresUz: LessonPack = {
  c: [
    ['Yorugʻlikni tutib qolish', 'Optik tolada shisha **oʻzak** sindirish koʻrsatkichi biroz **kichikroq** boʻlgan **qobiq** bilan oʻralgan. Chegaraga **kritik burchakdan** katta burchakda urilgan yorugʻlik qayta-qayta **toʻliq ichki qaytishga** uchraydi, shuning uchun u egilishlarda ham tola boʻylab harakatlanadi.'],
    ['Kritik burchak va tezlik', 'Oʻzak–qobiq chegarasida **sin C = n_qobiq / n_oʻzak** — 1.50 va 1.48 uchun C ≈ 80.6°. Oʻzak ichida yorugʻlik **c / n** tezlikda tarqaladi, shuning uchun L uzunlik **t = nL / c** vaqt oladi: har 100 km ga taxminan 0.5 ms.'],
    ['Aloqa', 'Lazerlar maʼlumotni **infraqizil** yorugʻlik impulslari sifatida yuboradi (shisha eng tiniq boʻlgan taxminan 1550 nm atrofida). Tolalar ulkan hajmdagi maʼlumotni tashiydi, kam signal yoʻqotadi (taxminan 0.2 dB/km) va elektr shovqinlariga befarq. Ingichka **bir modali** tolalar impulslarning yoyilib ketishini toʻxtatadi.'],
    ['Tibbiyot va boshqalar', '**Endoskop** yorugʻlikni ichkariga olib kirish uchun bir tolalar dastasidan va tasvirni tashqariga olib chiqish uchun **tartiblangan** dastadan foydalanadi, bu shifokorlarga jarrohliksiz tana ichini koʻrish imkonini beradi. Tolani juda keskin egish yorugʻlikning chiqib ketishiga olib keladi.'],
  ],
  f: [{ n: 'Yorugʻlikning tola boʻylab harakatlanish vaqti', v: ['harakatlanish vaqti', 'oʻzakning sindirish koʻrsatkichi', 'tola uzunligi', 'vakuumdagi yorugʻlik tezligi, 3.0 × 10⁸ m/s'], note: 'Oʻzak–qobiq chegarasidagi kritik burchak: sin C = n_qobiq / n_oʻzak.' }],
  cap: 'Shishadan kamroq zich materialga oʻtishda tushish burchagini oshiring: kritik burchakdan keyin singan nur yoʻqoladi va barcha yorugʻlik qaytadi — optik tola prinsipi.',
  w: { t: 'Okean orqali tola', s: ['Oʻzak 1.50, qobiq 1.48: sin C = 1.48 / 1.50, C ≈ 80.6°', 'Oʻzakdagi tezlik: v = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s', '5600 km uchun: t = 1.5 × 5.6 × 10⁶ / 3.0 × 10⁸ = 0.028 s', 'Bir tomonlama kechikish 28 ms'] },
  obj: ['Toʻliq ichki qaytish yorugʻlikni tolada qanday tutib qolishini tushuntirish', 'Tolalardagi kritik burchaklar va harakatlanish vaqtlarini hisoblash', 'Tolalarning aloqa va tibbiyotdagi qoʻllanilishini tavsiflash'],
  rw: '1.4 million kilometrdan ortiq suv osti optik tolali kabellari qitʼalarni bogʻlab, deyarli barcha qitʼalararo internet trafigini tashiydi.',
  r: ['Oʻzakning n i qobiqnikidan katta; TIQ yorugʻlikni tutib qoladi.', 'sin C = n_qobiq / n_oʻzak.', 'Harakatlanish vaqti t = nL / c.', 'Qoʻllanilishi: internet, endoskoplar; keskin egilishlardan saqlaning.'],
  hk: 'Siz tomosha qiladigan deyarli har bir video okeanlarni sochdan ingichka shisha iplar ichida yorugʻlik chaqnashlari sifatida kesib oʻtgan — burchaklarni aylanib, chiqib ketmasdan. Yorugʻlik egri yoʻl boʻylab qanday yura oladi?',
  tz: 'Keyingi safar: faqat bitta yoʻnalishda tebranadigan yorugʻlik.',
  q: fibQs.uz,
};

// ─────────────────────────────── Polarisation ───────────────────────────────

const polQs = bank('w-polarisation', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is polarised light?', o: ['Light whose vibrations are all in one plane', 'Light of a single colour', 'Very bright light', 'Light travelling in a straight line'], e: 'Ordinary light vibrates in all directions at right angles to its travel; polarised light vibrates in just one of them.', h: 'One direction of vibration.' },
    uz: { p: 'Qutblangan yorugʻlik nima?', o: ['Barcha tebranishlari bitta tekislikda boʻlgan yorugʻlik', 'Bitta rangdagi yorugʻlik', 'Juda yorqin yorugʻlik', 'Toʻgʻri chiziq boʻylab tarqalayotgan yorugʻlik'], e: 'Oddiy yorugʻlik tarqalish yoʻnalishiga perpendikulyar barcha yoʻnalishlarda tebranadi; qutblangan yorugʻlik ulardan faqat bittasida tebranadi.', h: 'Bitta tebranish yoʻnalishi.' },
  },
  // 2
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Sound waves in air can be polarised.', e: 'False. Sound is longitudinal: the air vibrates along the direction of travel, so there is no sideways direction to select.', h: 'Transverse or longitudinal?' },
    uz: { p: 'Havodagi tovush toʻlqinlarini qutblash mumkin.', e: 'Notoʻgʻri. Tovush boʻylama: havo tarqalish yoʻnalishi boʻylab tebranadi, shuning uchun tanlash uchun yon yoʻnalish yoʻq.', h: 'Koʻndalangmi yoki boʻylama?' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the fact that light can be polarised prove?', o: ['Light is a transverse wave', 'Light is a longitudinal wave', 'Light needs a medium', 'Light travels at a finite speed'], e: 'Only transverse waves have vibrations at right angles to travel that can be filtered by direction.', h: 'Which kind of wave can be polarised?' },
    uz: { p: 'Yorugʻlikni qutblash mumkinligi nimani isbotlaydi?', o: ['Yorugʻlik — koʻndalang toʻlqin', 'Yorugʻlik — boʻylama toʻlqin', 'Yorugʻlikka muhit kerak', 'Yorugʻlik chekli tezlikda tarqaladi'], e: 'Faqat koʻndalang toʻlqinlarda tarqalishga perpendikulyar, yoʻnalish boʻyicha filtrlash mumkin boʻlgan tebranishlar bor.', h: 'Qaysi turdagi toʻlqinni qutblash mumkin?' },
  },
  // 4
  {
    t: 'num', a: 400, u: 'W/m²', d: 2,
    en: { p: 'Unpolarised sunlight of intensity 800 W/m² passes through a polarising filter. What intensity comes out?', s: ['An ideal polariser transmits half of unpolarised light', 'I = 800 / 2', '= 400 W/m²'], e: 'Averaged over all directions, cos²θ is ½, so half the intensity passes.', h: 'Unpolarised → half.' },
    uz: { p: 'Intensivligi 800 W/m² boʻlgan qutblanmagan quyosh nuri qutblovchi filtrdan oʻtadi. Qanday intensivlik chiqadi?', s: ['Ideal qutblagich qutblanmagan yorugʻlikning yarmini oʻtkazadi', 'I = 800 / 2', '= 400 W/m²'], e: 'Barcha yoʻnalishlar boʻyicha oʻrtacha cos²θ = ½, shuning uchun intensivlikning yarmi oʻtadi.', h: 'Qutblanmagan → yarmi.' },
  },
  // 5
  {
    t: 'num', a: 100, u: 'W/m²', d: 2,
    en: { p: 'Polarised light of 400 W/m² meets a second filter (an analyser) whose axis is at 60° to the light’s plane. What intensity passes? (I = I₀ cos²θ)', s: ['I = I₀ cos²θ = 400 × cos² 60°', '= 400 × 0.25', '= 100 W/m²'], e: 'cos 60° = 0.5, and squaring gives 0.25 — a quarter gets through.', h: 'Malus’s law.' },
    uz: { p: '400 W/m² qutblangan yorugʻlik oʻqi yorugʻlik tekisligiga 60° burchak ostidagi ikkinchi filtrga (analizatorga) duch keladi. Qanday intensivlik oʻtadi? (I = I₀ cos²θ)', s: ['I = I₀ cos²θ = 400 × cos² 60°', '= 400 × 0.25', '= 100 W/m²'], e: 'cos 60° = 0.5, kvadratga oshirsak 0.25 — chorak qismi oʻtadi.', h: 'Malyus qonuni.' },
  },
  // 6
  {
    t: 'num', a: 150, u: 'W/m²', d: 2,
    en: { p: 'Polarised light of 200 W/m² passes through an analyser at 30° to its plane. What intensity is transmitted?', s: ['I = I₀ cos²θ = 200 × cos² 30°', '= 200 × 0.75', '= 150 W/m²'], e: 'At small angles most of the light passes; cos² 30° = 0.75.', h: 'cos 30° ≈ 0.866.' },
    uz: { p: '200 W/m² qutblangan yorugʻlik tekisligiga 30° burchak ostidagi analizatordan oʻtadi. Qanday intensivlik oʻtadi?', s: ['I = I₀ cos²θ = 200 × cos² 30°', '= 200 × 0.75', '= 150 W/m²'], e: 'Kichik burchaklarda yorugʻlikning koʻp qismi oʻtadi; cos² 30° = 0.75.', h: 'cos 30° ≈ 0.866.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Two polarising filters are “crossed”, with their axes at 90°. What gets through?', o: ['Almost no light', 'Half the light', 'All the light', 'Only red light'], e: 'The first filter passes one plane; the second blocks exactly that plane. cos² 90° = 0.', h: 'cos 90° = 0.' },
    uz: { p: 'Ikki qutblovchi filtr “kesishgan”, ularning oʻqlari 90° da. Nima oʻtadi?', o: ['Deyarli yorugʻlik oʻtmaydi', 'Yorugʻlikning yarmi', 'Barcha yorugʻlik', 'Faqat qizil yorugʻlik'], e: 'Birinchi filtr bitta tekislikni oʻtkazadi; ikkinchisi aynan shu tekislikni toʻsadi. cos² 90° = 0.', h: 'cos 90° = 0.' },
  },
  // 8
  {
    t: 'num', a: 30, u: 'W/m²', d: 2,
    en: { p: 'Polarised light of 60 W/m² meets an analyser at 45°. What intensity passes?', s: ['I = I₀ cos²θ = 60 × cos² 45°', '= 60 × 0.5', '= 30 W/m²'], e: 'At 45°, exactly half of polarised light gets through.', h: 'cos² 45° = 0.5.' },
    uz: { p: '60 W/m² qutblangan yorugʻlik 45° dagi analizatorga duch keladi. Qanday intensivlik oʻtadi?', s: ['I = I₀ cos²θ = 60 × cos² 45°', '= 60 × 0.5', '= 30 W/m²'], e: '45° da qutblangan yorugʻlikning aynan yarmi oʻtadi.', h: 'cos² 45° = 0.5.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do polarising sunglasses cut the glare from a wet road or a lake?', o: ['Reflected glare is mostly horizontally polarised, and the lenses block horizontal vibrations', 'They are simply darker than normal sunglasses', 'They reflect all the light away', 'They change the colour of the glare'], e: 'Light reflected from flat surfaces is partly polarised parallel to the surface. Vertical-axis lenses absorb it while letting other light through.', h: 'Reflected light is partly polarised.' },
    uz: { p: 'Qutblovchi quyosh koʻzoynaklari hoʻl yoʻl yoki koʻldan kelgan yaltirashni qanday kamaytiradi?', o: ['Qaytgan yaltirash asosan gorizontal qutblangan, linzalar esa gorizontal tebranishlarni toʻsadi', 'Ular shunchaki oddiy quyosh koʻzoynaklaridan qoraroq', 'Ular barcha yorugʻlikni qaytarib yuboradi', 'Ular yaltirash rangini oʻzgartiradi'], e: 'Yassi sirtlardan qaytgan yorugʻlik qisman sirtga parallel qutblangan. Vertikal oʻqli linzalar uni yutadi va boshqa yorugʻlikni oʻtkazadi.', h: 'Qaytgan yorugʻlik qisman qutblangan.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each use of polarisation with how it works.', pairs: [['LCD screen', 'liquid crystals rotate polarised light to turn pixels on and off'], ['3D cinema glasses', 'each eye’s lens passes a different polarisation, so each sees a different image'], ['Stress analysis', 'strained clear plastic shows coloured fringes between polarisers'], ['Camera polarising filter', 'darkens skies and removes reflections from water']], e: 'Polarisation lets us control or reveal light in ways that colour and brightness alone cannot.', h: 'What does each device do with the light?' },
    uz: { p: 'Qutblanishning har bir qoʻllanilishini u qanday ishlashi bilan moslang.', pairs: [['LCD ekran', 'suyuq kristallar piksellarni yoqib-oʻchirish uchun qutblangan yorugʻlikni buradi'], ['3D kino koʻzoynagi', 'har bir koʻz linzasi turli qutblanishni oʻtkazadi, shuning uchun har biri boshqa tasvirni koʻradi'], ['Kuchlanish tahlili', 'deformatsiyalangan tiniq plastik qutblagichlar orasida rangli hoshiyalarni koʻrsatadi'], ['Kamera qutblovchi filtri', 'osmonni qoraytiradi va suvdan qaytishlarni yoʻqotadi']], e: 'Qutblanish yorugʻlikni faqat rang va yorqinlik qila olmaydigan usullarda boshqarish yoki ochib berish imkonini beradi.', h: 'Har bir qurilma yorugʻlik bilan nima qiladi?' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student follows unpolarised light of 100 W/m² through two filters at 60° to each other. Which line is wrong?', lines: ['The light starts unpolarised', 'The first filter lets all 100 W/m² through, now polarised', 'The second filter transmits cos² 60° = 0.25 of what reaches it', 'So the final intensity is 25 W/m²'], e: 'The first filter passes only HALF of unpolarised light: 50 W/m². The final intensity is 50 × 0.25 = 12.5 W/m².', h: 'What does the first filter do to unpolarised light?' },
    uz: { p: 'Oʻquvchi 100 W/m² qutblanmagan yorugʻlikni bir-biriga 60° burchakdagi ikki filtr orqali kuzatadi. Qaysi qator notoʻgʻri?', lines: ['Yorugʻlik qutblanmagan holda boshlanadi', 'Birinchi filtr 100 W/m² ning hammasini oʻtkazadi, endi u qutblangan', 'Ikkinchi filtr oʻziga yetgan yorugʻlikning cos² 60° = 0.25 qismini oʻtkazadi', 'Demak yakuniy intensivlik 25 W/m²'], e: 'Birinchi filtr qutblanmagan yorugʻlikning faqat YARMINI oʻtkazadi: 50 W/m². Yakuniy intensivlik 50 × 0.25 = 12.5 W/m².', h: 'Birinchi filtr qutblanmagan yorugʻlikka nima qiladi?' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Polarised light meets an analyser. Put these analyser angles in order from the most light transmitted to the least.', items: ['Aligned (0°)', 'At 30°', 'At 60°', 'Crossed (90°)'], e: 'cos²θ falls from 1 at 0° to 0.75, 0.25 and finally 0 at 90°.', h: 'cos²θ decreases as θ grows to 90°.' },
    uz: { p: 'Qutblangan yorugʻlik analizatorga duch keladi. Bu analizator burchaklarini eng koʻp oʻtkaziladigan yorugʻlikdan eng kamigacha tartiblang.', items: ['Bir chiziqda (0°)', '30° burchakda', '60° burchakda', 'Kesishgan (90°)'], e: 'cos²θ 0° dagi 1 dan 0.75, 0.25 gacha va nihoyat 90° da 0 gacha kamayadi.', h: 'θ 90° gacha oʻsgani sari cos²θ kamayadi.' },
  },
  // 13
  {
    t: 'fill', a: 100, u: '%', d: 1,
    en: { p: 'Complete the sentence.', sen: 'When an analyser is lined up with the plane of polarised light (θ = 0°), it transmits ___ % of the light.', e: 'cos² 0° = 1, so ideally all of it passes: 100%.', h: 'cos 0° = 1.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Analizator qutblangan yorugʻlik tekisligi bilan bir chiziqda boʻlganda (θ = 0°), u yorugʻlikning ___ % ini oʻtkazadi.', e: 'cos² 0° = 1, demak ideal holda hammasi oʻtadi: 100%.', h: 'cos 0° = 1.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'You rotate polarising sunglasses in front of a laptop screen and the screen goes dark at one angle. Why?', o: ['The light from an LCD screen is already polarised, so at one angle the lenses block it', 'The sunglasses are faulty', 'The screen switches off', 'Laptop light is longitudinal'], e: 'LCDs work by controlling polarised light, so their output is polarised. Crossing it with the lens axis blocks it.', h: 'Is screen light already polarised?' },
    uz: { p: 'Qutblovchi quyosh koʻzoynagini noutbuk ekrani oldida aylantirasiz va bir burchakda ekran qorongʻilashadi. Nima uchun?', o: ['LCD ekran yorugʻligi allaqachon qutblangan, shuning uchun bir burchakda linzalar uni toʻsadi', 'Quyosh koʻzoynagi nosoz', 'Ekran oʻchadi', 'Noutbuk yorugʻligi boʻylama'], e: 'LCDlar qutblangan yorugʻlikni boshqarish orqali ishlaydi, shuning uchun ularning chiqishi qutblangan. Uni linza oʻqiga kesishtirsangiz, u toʻsiladi.', h: 'Ekran yorugʻligi allaqachon qutblanganmi?' },
  },
  // 15
  {
    t: 'num', a: 56.3, u: '°', d: 3, tol: 0.02,
    en: { p: 'Light reflected from glass (n = 1.5) is completely polarised at Brewster’s angle, where tan θ_B = n. What is this angle?', s: ['tan θ_B = n = 1.5', 'θ_B = tan⁻¹ 1.5', '≈ 56.3°'], e: 'At this angle of incidence, the reflected light vibrates only parallel to the surface.', h: 'Inverse tangent.' },
    uz: { p: 'Shishadan (n = 1.5) qaytgan yorugʻlik Bryuster burchagida toʻliq qutblanadi, bunda tan θ_B = n. Bu burchak qancha?', s: ['tan θ_B = n = 1.5', 'θ_B = tan⁻¹ 1.5', '≈ 56.3°'], e: 'Bu tushish burchagida qaytgan yorugʻlik faqat sirtga parallel tebranadi.', h: 'Teskari tangens.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Radio waves from a straight transmitting aerial are polarised.', e: 'True. The electric field vibrates along the aerial, so receiving aerials work best when lined up the same way.', h: 'The aerial sets the direction.' },
    uz: { p: 'Toʻgʻri uzatuvchi antennadan chiqqan radio toʻlqinlar qutblangan.', e: 'Toʻgʻri. Elektr maydon antenna boʻylab tebranadi, shuning uchun qabul qiluvchi antennalar xuddi shunday joylashtirilganda eng yaxshi ishlaydi.', h: 'Antenna yoʻnalishni belgilaydi.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are TV aerials on roofs mounted with their rods horizontal in some areas and vertical in others?', o: ['They are lined up with the polarisation of the local transmitter to receive the strongest signal', 'To avoid the wind', 'For decoration', 'Horizontal rods pick up more channels everywhere'], e: 'An aerial at 90° to the signal’s polarisation receives almost nothing; neighbouring transmitters often use different polarisations to avoid interfering.', h: 'Match the polarisation.' },
    uz: { p: 'Nima uchun tomlardagi televizor antennalari baʼzi hududlarda tayoqchalari gorizontal, boshqalarida vertikal oʻrnatiladi?', o: ['Eng kuchli signalni qabul qilish uchun ular mahalliy uzatkich qutblanishiga moslab joylashtiriladi', 'Shamoldan saqlanish uchun', 'Bezak uchun', 'Gorizontal tayoqchalar hamma joyda koʻproq kanal tutadi'], e: 'Signal qutblanishiga 90° dagi antenna deyarli hech narsa qabul qilmaydi; qoʻshni uzatkichlar oʻzaro xalaqit bermaslik uchun koʻpincha turli qutblanishlardan foydalanadi.', h: 'Qutblanishni moslang.' },
  },
  // 18
  {
    t: 'num', a: 12.5, u: 'W/m²', d: 3,
    en: { p: 'Unpolarised light of 100 W/m² passes through three polarisers. The second is at 45° to the first, and the third at 45° to the second. What intensity emerges?', s: ['After filter 1: 100 / 2 = 50 W/m²', 'After filter 2: 50 × cos² 45° = 25 W/m²', 'After filter 3: 25 × cos² 45° = 12.5 W/m²'], e: 'The first and third filters are crossed (90°), yet light gets through because the middle filter turns the plane of polarisation in two steps.', h: 'Apply each filter in turn.' },
    uz: { p: '100 W/m² qutblanmagan yorugʻlik uchta qutblagichdan oʻtadi. Ikkinchisi birinchisiga 45° da, uchinchisi ikkinchisiga 45° da. Qanday intensivlik chiqadi?', s: ['1-filtrdan keyin: 100 / 2 = 50 W/m²', '2-filtrdan keyin: 50 × cos² 45° = 25 W/m²', '3-filtrdan keyin: 25 × cos² 45° = 12.5 W/m²'], e: 'Birinchi va uchinchi filtrlar kesishgan (90°), lekin oʻrtadagi filtr qutblanish tekisligini ikki qadamda burgani uchun yorugʻlik oʻtadi.', h: 'Har bir filtrni navbat bilan qoʻllang.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Two crossed polarisers block all light. A third polariser at 45° is slipped between them, and light appears. How can adding a filter let more light through?', o: ['The middle filter passes a component of the light at 45°, which the last filter can then partly pass', 'The middle filter produces new light', 'The middle filter reflects light round the others', 'It is impossible — this cannot happen'], e: 'Each filter transmits the component of the vibration along its own axis. Turning the plane in two 45° steps loses less than turning it 90° at once.', h: 'Components along each axis.' },
    uz: { p: 'Ikki kesishgan qutblagich barcha yorugʻlikni toʻsadi. Ular orasiga 45° dagi uchinchi qutblagich qoʻyiladi va yorugʻlik paydo boʻladi. Qanday qilib filtr qoʻshish koʻproq yorugʻlik oʻtkazadi?', o: ['Oʻrtadagi filtr yorugʻlikning 45° dagi tashkil etuvchisini oʻtkazadi, uni esa oxirgi filtr qisman oʻtkaza oladi', 'Oʻrtadagi filtr yangi yorugʻlik hosil qiladi', 'Oʻrtadagi filtr yorugʻlikni boshqalarni aylantirib qaytaradi', 'Bu mumkin emas — bunday boʻlmaydi'], e: 'Har bir filtr tebranishning oʻz oʻqi boʻylab tashkil etuvchisini oʻtkazadi. Tekislikni ikki 45° qadamda burish uni birdaniga 90° burishdan kamroq yoʻqotadi.', h: 'Har bir oʻq boʻylab tashkil etuvchilar.' },
  },
  // 20
  {
    t: 'num', a: 30, u: 'lux', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a light meter behind two polarisers reads a maximum of 120 lux when their axes line up. You rotate the second polariser by 60°. What should the meter read if Malus’s law holds?', s: ['I = I_max cos²θ', '= 120 × cos² 60° = 120 × 0.25', '= 30 lux'], e: 'Plotting the reading against cos²θ for many angles should give a straight line through the origin — a clean test of Malus’s law.', h: 'Malus’s law with I_max as I₀.' },
    uz: { p: 'Amaliy: ikki qutblagich ortidagi yorugʻlik oʻlchagichi ularning oʻqlari bir chiziqda boʻlganda eng koʻpi 120 lyuks koʻrsatadi. Ikkinchi qutblagichni 60° ga burasiz. Malyus qonuni bajarilsa, oʻlchagich qancha koʻrsatishi kerak?', s: ['I = I_max cos²θ', '= 120 × cos² 60° = 120 × 0.25', '= 30 lyuks'], e: 'Koʻp burchaklar uchun koʻrsatkichning cos²θ ga bogʻliqlik grafigini chizish koordinata boshidan oʻtuvchi toʻgʻri chiziq berishi kerak — Malyus qonunining aniq sinovi.', h: 'I_max ni I₀ sifatida olib, Malyus qonuni.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: with the polarisers crossed at 90°, your meter still reads 4 lux instead of 0. What should you do with your readings?', o: ['Measure this background (room light and imperfect filters) and subtract it from every reading', 'Ignore it — 4 lux is too small to matter', 'Add 4 lux to every reading', 'Throw away the reading at 90°'], e: 'A constant offset would bend your cos²θ graph away from the origin. Subtracting the background (and darkening the room) gives a fair test.', h: 'Correct for a systematic offset.' },
    uz: { p: 'Amaliy: qutblagichlar 90° da kesishganda oʻlchagichingiz 0 oʻrniga baribir 4 lyuks koʻrsatadi. Koʻrsatkichlaringiz bilan nima qilish kerak?', o: ['Bu fonni (xona yorugʻligi va nomukammal filtrlar) oʻlchab, uni har bir koʻrsatkichdan ayirish', 'Eʼtiborsiz qoldirish — 4 lyuks ahamiyatsiz darajada kichik', 'Har bir koʻrsatkichga 4 lyuks qoʻshish', '90° dagi koʻrsatkichni tashlab yuborish'], e: 'Doimiy siljish cos²θ grafigingizni koordinata boshidan uzoqlashtiradi. Fonni ayirish (va xonani qorongʻilashtirish) adolatli sinov beradi.', h: 'Tizimli siljishni tuzating.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Light straight from the Sun or a light bulb is unpolarised.', e: 'True. It comes from countless atoms vibrating in random directions, so all planes are mixed.', h: 'Random sources.' },
    uz: { p: 'Toʻgʻridan-toʻgʻri Quyosh yoki lampochkadan kelgan yorugʻlik qutblanmagan.', e: 'Toʻgʻri. U tasodifiy yoʻnalishlarda tebranayotgan son-sanoqsiz atomlardan keladi, shuning uchun barcha tekisliklar aralashgan.', h: 'Tasodifiy manbalar.' },
  },
  // 23
  {
    t: 'num', a: 60, u: '°', d: 2,
    en: { p: 'At what analyser angle does exactly a quarter of polarised light get through?', s: ['cos²θ = 0.25', 'cos θ = 0.5', 'θ = 60°'], e: 'Take the square root first, then the inverse cosine.', h: 'Undo the square, then the cosine.' },
    uz: { p: 'Analizatorning qanday burchagida qutblangan yorugʻlikning aynan choragi oʻtadi?', s: ['cos²θ = 0.25', 'cos θ = 0.5', 'θ = 60°'], e: 'Avval kvadrat ildiz, soʻng teskari kosinus oling.', h: 'Kvadratni, soʻng kosinusni bekor qiling.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Bees can navigate even when the Sun is behind clouds. What helps them?', o: ['Skylight scattered by the air is partly polarised in a pattern that depends on the Sun’s position, and bees can detect it', 'Bees see through clouds', 'Bees follow the wind', 'Bees use the Moon instead'], e: 'Scattering polarises skylight, most strongly at 90° from the Sun. Bee eyes detect the pattern, so a patch of blue sky is enough.', h: 'The sky’s polarisation pattern.' },
    uz: { p: 'Asalarilar Quyosh bulutlar ortida boʻlganda ham yoʻl topa oladi. Ularga nima yordam beradi?', o: ['Havo sochgan osmon yorugʻligi Quyosh holatiga bogʻliq naqshda qisman qutblangan, asalarilar esa buni seza oladi', 'Asalarilar bulutlar orqali koʻradi', 'Asalarilar shamolga ergashadi', 'Asalarilar buning oʻrniga Oydan foydalanadi'], e: 'Sochilish osmon yorugʻligini qutblaydi, Quyoshdan 90° da eng kuchli. Asalari koʻzlari naqshni sezadi, shuning uchun koʻk osmonning bir parchasi yetarli.', h: 'Osmonning qutblanish naqshi.' },
  },
  // 25
  {
    t: 'num', a: 75, u: '%', d: 2,
    en: { p: 'What percentage of polarised light passes an analyser set at 30°?', s: ['Fraction = cos² 30° = 0.866²', '= 0.75', '= 75%'], e: 'A 30° misalignment still lets three-quarters of the light through.', h: 'cos² 30°.' },
    uz: { p: '30° ga oʻrnatilgan analizatordan qutblangan yorugʻlikning necha foizi oʻtadi?', s: ['Ulush = cos² 30° = 0.866²', '= 0.75', '= 75%'], e: '30° li notoʻgʻri joylashuv ham yorugʻlikning toʻrtdan uchini oʻtkazadi.', h: 'cos² 30°.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An ideal polarising filter can only reduce the intensity of light passing through it, never increase it.', e: 'True. A filter removes the vibration components not along its axis; it adds no energy. Even in the three-filter puzzle, every filter reduces what reaches it.', h: 'Filters remove, never add.' },
    uz: { p: 'Ideal qutblovchi filtr oʻzidan oʻtayotgan yorugʻlik intensivligini faqat kamaytira oladi, hech qachon oshira olmaydi.', e: 'Toʻgʻri. Filtr tebranishning oʻz oʻqi boʻylab boʻlmagan tashkil etuvchilarini olib tashlaydi; u energiya qoʻshmaydi. Hatto uch filtrli jumboqda ham har bir filtr oʻziga yetganini kamaytiradi.', h: 'Filtrlar olib tashlaydi, hech qachon qoʻshmaydi.' },
  },
]);

export const wPolarisation: Lesson = {
  id: 'w-polarisation',
  title: 'Polarisation',
  tagline: 'Light that vibrates in only one direction',
  level: 3,
  hook: 'Tilt your head while wearing polarising sunglasses and look at a phone screen: it goes black. Look at a lake and the glare vanishes. What are the sunglasses doing to the light?',
  teaser: 'Next time: thousands of slits that split light into sharp spectra.',
  concepts: [
    { heading: 'Polarised and unpolarised light', body: 'Light is a **transverse** wave. In **unpolarised** light (from the Sun or a bulb) the vibrations point in all directions at right angles to travel. In **plane-polarised** light they are all in **one plane**. Sound, being longitudinal, cannot be polarised.' },
    { heading: 'Polarising filters', body: 'A **polariser** transmits only vibrations along its axis. It passes **half** of unpolarised light. A second filter (the **analyser**) at angle θ to the first transmits **I = I₀ cos²θ** — Malus’s law. Crossed at 90°, almost nothing gets through.' },
    { heading: 'Polarisation in nature', body: 'Light **reflected** from water, roads and glass is partly polarised parallel to the surface — fully at **Brewster’s angle**, tan θ_B = n. **Scattered skylight** is partly polarised, which bees use to navigate.' },
    { heading: 'Using polarisation', body: '**Polarising sunglasses** cut glare. **LCD screens** switch pixels by rotating polarised light. **3D films** send each eye a differently polarised picture. Engineers view clear plastic models between polarisers to reveal **stress**. Radio and TV aerials must match the transmitter’s polarisation.' },
  ],
  formulas: [
    {
      name: 'Malus’s law',
      expr: 'I = I₀ cos²θ',
      vars: [
        { sym: 'I', meaning: 'transmitted intensity', unit: 'W/m²' },
        { sym: 'I₀', meaning: 'intensity of the polarised light reaching the analyser', unit: 'W/m²' },
        { sym: 'θ', meaning: 'angle between the light’s plane and the analyser’s axis', unit: '°' },
      ],
      note: 'An ideal polariser transmits half of unpolarised light. Brewster’s angle: tan θ_B = n.',
    },
  ],
  visual: { kind: 'wave', caption: 'A transverse wave vibrates at right angles to its travel. A polariser keeps only the part of the vibration that lines up with its axis.' },
  worked: {
    title: 'Light through two filters',
    steps: ['Unpolarised sunlight: 800 W/m²', 'First polariser: 800 / 2 = 400 W/m², now polarised', 'Analyser at 60°: 400 × cos² 60° = 400 × 0.25 = 100 W/m²', 'At 90°: cos² 90° = 0, so no light passes'],
  },
  objectives: ['Explain polarisation and why it shows that light is transverse', 'Use Malus’s law I = I₀ cos²θ, including unpolarised light through a polariser', 'Describe polarisation by reflection and scattering, and its uses'],
  realWorld: 'Engineers once tested designs for bridges and aircraft parts by building clear plastic models and viewing them between polarisers, where coloured fringes reveal exactly where stress concentrates.',
  questions: polQs.questions,
  review: ['Polarised light vibrates in one plane; only transverse waves can be polarised.', 'A polariser passes half of unpolarised light.', 'Malus’s law: I = I₀ cos²θ.', 'Reflection and scattering polarise light; uses include sunglasses and LCDs.'],
};

export const wPolarisationUz: LessonPack = {
  c: [
    ['Qutblangan va qutblanmagan yorugʻlik', 'Yorugʻlik — **koʻndalang** toʻlqin. **Qutblanmagan** yorugʻlikda (Quyosh yoki lampochkadan) tebranishlar tarqalishga perpendikulyar barcha yoʻnalishlarga qaragan. **Yassi qutblangan** yorugʻlikda ularning hammasi **bitta tekislikda**. Boʻylama boʻlgan tovushni qutblab boʻlmaydi.'],
    ['Qutblovchi filtrlar', '**Qutblagich** faqat oʻz oʻqi boʻylab tebranishlarni oʻtkazadi. U qutblanmagan yorugʻlikning **yarmini** oʻtkazadi. Birinchisiga θ burchak ostidagi ikkinchi filtr (**analizator**) **I = I₀ cos²θ** ni oʻtkazadi — Malyus qonuni. 90° da kesishganda deyarli hech narsa oʻtmaydi.'],
    ['Tabiatdagi qutblanish', 'Suv, yoʻllar va shishadan **qaytgan** yorugʻlik qisman sirtga parallel qutblangan — **Bryuster burchagida** toʻliq, tan θ_B = n. **Sochilgan osmon yorugʻligi** qisman qutblangan, asalarilar undan yoʻl topishda foydalanadi.'],
    ['Qutblanishdan foydalanish', '**Qutblovchi quyosh koʻzoynaklari** yaltirashni kamaytiradi. **LCD ekranlar** qutblangan yorugʻlikni burib, piksellarni almashtiradi. **3D filmlar** har bir koʻzga turlicha qutblangan rasm yuboradi. Muhandislar **kuchlanishni** ochib berish uchun tiniq plastik modellarni qutblagichlar orasida koʻradi. Radio va TV antennalari uzatkich qutblanishiga mos boʻlishi kerak.'],
  ],
  f: [{ n: 'Malyus qonuni', v: ['oʻtgan intensivlik', 'analizatorga yetgan qutblangan yorugʻlik intensivligi', 'yorugʻlik tekisligi va analizator oʻqi orasidagi burchak'], note: 'Ideal qutblagich qutblanmagan yorugʻlikning yarmini oʻtkazadi. Bryuster burchagi: tan θ_B = n.' }],
  cap: 'Koʻndalang toʻlqin tarqalishiga perpendikulyar tebranadi. Qutblagich tebranishning faqat oʻz oʻqiga mos keladigan qismini saqlab qoladi.',
  w: { t: 'Ikki filtrdan oʻtayotgan yorugʻlik', s: ['Qutblanmagan quyosh nuri: 800 W/m²', 'Birinchi qutblagich: 800 / 2 = 400 W/m², endi qutblangan', '60° dagi analizator: 400 × cos² 60° = 400 × 0.25 = 100 W/m²', '90° da: cos² 90° = 0, demak yorugʻlik oʻtmaydi'] },
  obj: ['Qutblanishni va u nima uchun yorugʻlik koʻndalang ekanini koʻrsatishini tushuntirish', 'Malyus qonuni I = I₀ cos²θ dan, jumladan qutblagichdan oʻtgan qutblanmagan yorugʻlik uchun foydalanish', 'Qaytish va sochilish orqali qutblanishni va uning qoʻllanilishini tavsiflash'],
  rw: 'Muhandislar bir vaqtlar koʻprik va samolyot qismlari loyihalarini tiniq plastik modellar yasab, ularni qutblagichlar orasida koʻrib sinashgan, u yerda rangli hoshiyalar kuchlanish aynan qayerda toʻplanishini koʻrsatadi.',
  r: ['Qutblangan yorugʻlik bitta tekislikda tebranadi; faqat koʻndalang toʻlqinlarni qutblash mumkin.', 'Qutblagich qutblanmagan yorugʻlikning yarmini oʻtkazadi.', 'Malyus qonuni: I = I₀ cos²θ.', 'Qaytish va sochilish yorugʻlikni qutblaydi; quyosh koʻzoynaklari va LCDlarda qoʻllaniladi.'],
  hk: 'Qutblovchi quyosh koʻzoynagi taqib boshingizni egib, telefon ekraniga qarang: u qorayadi. Koʻlga qarang — yaltirash yoʻqoladi. Koʻzoynak yorugʻlikka nima qilyapti?',
  tz: 'Keyingi safar: yorugʻlikni aniq spektrlarga ajratadigan minglab tirqishlar.',
  q: polQs.uz,
};

// ─────────────────────────────── Diffraction Gratings ───────────────────────────────

const grQs = bank('w-grating', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a diffraction grating?', o: ['A plate with many equally spaced, very narrow slits or lines', 'A single narrow slit', 'A type of mirror', 'A coloured filter'], e: 'Typical gratings have hundreds of lines per millimetre. Light diffracting from all of them interferes to give very sharp bright lines.', h: 'Many slits.' },
    uz: { p: 'Difraksion panjara nima?', o: ['Koʻp sonli bir xil oraliqdagi juda tor tirqishlar yoki chiziqlarga ega plastinka', 'Bitta tor tirqish', 'Koʻzgu turi', 'Rangli filtr'], e: 'Odatiy panjaralarda millimetrda yuzlab chiziq boʻladi. Ularning hammasidan difraksiyalangan yorugʻlik interferensiyalanib, juda aniq yorugʻ chiziqlar beradi.', h: 'Koʻp tirqishlar.' },
  },
  // 2
  {
    t: 'num', a: 3.33e-6, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A grating has 300 lines per millimetre. What is the slit spacing d, in metres?', s: ['d = 1 mm / 300 = 1.0 × 10⁻³ / 300', '= 3.33 × 10⁻⁶ m', '≈ 3.33 × 10⁻⁶ m'], e: 'The spacing is a few micrometres — only a few wavelengths of visible light.', h: 'Divide one millimetre by the number of lines.' },
    uz: { p: 'Panjarada millimetrga 300 ta chiziq bor. Tirqishlar orasidagi masofa d metrlarda qancha?', s: ['d = 1 mm / 300 = 1.0 × 10⁻³ / 300', '= 3.33 × 10⁻⁶ m', '≈ 3.33 × 10⁻⁶ m'], e: 'Oraliq bir necha mikrometr — koʻrinadigan yorugʻlikning bir necha toʻlqin uzunligi xolos.', h: 'Bir millimetrni chiziqlar soniga boʻling.' },
  },
  // 3
  {
    t: 'num', a: 10.4, u: '°', d: 2, tol: 0.02,
    en: { p: 'Light of wavelength 600 nm falls on that grating (d = 3.33 × 10⁻⁶ m). At what angle is the first-order maximum?', s: ['sin θ = n λ / d = 1 × 600 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.18', 'θ ≈ 10.4°'], e: 'Each order is a sharp bright line at a precise angle, so the wavelength can be measured accurately.', h: 'd sin θ = n λ with n = 1.' },
    uz: { p: '600 nm toʻlqin uzunlikdagi yorugʻlik oʻsha panjaraga tushadi (d = 3.33 × 10⁻⁶ m). Birinchi tartib maksimumi qanday burchakda?', s: ['sin θ = n λ / d = 1 × 600 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.18', 'θ ≈ 10.4°'], e: 'Har bir tartib aniq burchakdagi aniq yorugʻ chiziq, shuning uchun toʻlqin uzunligini aniq oʻlchash mumkin.', h: 'n = 1 bilan d sin θ = n λ.' },
  },
  // 4
  {
    t: 'num', a: 21.1, u: '°', d: 2, tol: 0.02,
    en: { p: 'For the same grating and 600 nm light, at what angle is the second-order maximum?', s: ['sin θ = 2 × 600 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.36', 'θ ≈ 21.1°'], e: 'Higher orders appear at larger angles — roughly, but not exactly, twice the first-order angle.', h: 'n = 2.' },
    uz: { p: 'Xuddi shu panjara va 600 nm yorugʻlik uchun ikkinchi tartib maksimumi qanday burchakda?', s: ['sin θ = 2 × 600 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.36', 'θ ≈ 21.1°'], e: 'Yuqoriroq tartiblar kattaroq burchaklarda paydo boʻladi — birinchi tartib burchagining taxminan, lekin aynan emas, ikki baravari.', h: 'n = 2.' },
  },
  // 5
  {
    t: 'num', a: 5, u: '', d: 3,
    en: { p: 'What is the highest order that can be seen with this grating (d = 3.33 × 10⁻⁶ m) and 600 nm light?', s: ['sin θ cannot exceed 1, so n ≤ d / λ', 'd / λ = 3.33 × 10⁻⁶ / 600 × 10⁻⁹ = 5.55', 'Highest whole order: n = 5'], e: 'Round DOWN: a sixth order would need sin θ greater than 1, which is impossible.', h: 'Set θ = 90°.' },
    uz: { p: 'Bu panjara (d = 3.33 × 10⁻⁶ m) va 600 nm yorugʻlik bilan koʻrish mumkin boʻlgan eng yuqori tartib qancha?', s: ['sin θ 1 dan oshmaydi, demak n ≤ d / λ', 'd / λ = 3.33 × 10⁻⁶ / 600 × 10⁻⁹ = 5.55', 'Eng katta butun tartib: n = 5'], e: 'PASTGA yaxlitlang: oltinchi tartib uchun sin θ 1 dan katta boʻlishi kerak edi, bu mumkin emas.', h: 'θ = 90° deb oling.' },
  },
  // 6
  {
    t: 'num', a: 585, u: 'nm', d: 3, tol: 0.02,
    en: { p: 'A grating with 500 lines per mm gives a first-order maximum at 17.0°. What is the wavelength?', s: ['d = 1.0 × 10⁻³ / 500 = 2.0 × 10⁻⁶ m', 'λ = d sin θ = 2.0 × 10⁻⁶ × sin 17.0° = 2.0 × 10⁻⁶ × 0.292', 'λ ≈ 5.85 × 10⁻⁷ m = 585 nm'], e: 'Yellow light — close to the famous sodium lines near 589 nm.', h: 'λ = d sin θ / n.' },
    uz: { p: 'Millimetrga 500 chiziqli panjara 17.0° da birinchi tartib maksimumini beradi. Toʻlqin uzunligi qancha?', s: ['d = 1.0 × 10⁻³ / 500 = 2.0 × 10⁻⁶ m', 'λ = d sin θ = 2.0 × 10⁻⁶ × sin 17.0° = 2.0 × 10⁻⁶ × 0.292', 'λ ≈ 5.85 × 10⁻⁷ m = 585 nm'], e: 'Sariq yorugʻlik — 589 nm atrofidagi mashhur natriy chiziqlariga yaqin.', h: 'λ = d sin θ / n.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the pattern from a grating compare with that from a double slit?', o: ['The maxima are much sharper and brighter, and more widely spaced', 'The maxima are blurrier and dimmer', 'There are no maxima at all', 'The pattern is exactly the same'], e: 'With many slits, light only adds up strongly in very precise directions, so the bright lines are narrow and bright — ideal for measuring wavelengths.', h: 'Many slits sharpen the pattern.' },
    uz: { p: 'Panjaradan olingan manzara ikki tirqishli manzara bilan qanday solishtiriladi?', o: ['Maksimumlar ancha aniqroq va yorqinroq, oraliqlari kattaroq', 'Maksimumlar xiraroq va qorongʻiroq', 'Maksimumlar umuman yoʻq', 'Manzara aynan bir xil'], e: 'Koʻp tirqishlarda yorugʻlik faqat juda aniq yoʻnalishlarda kuchli qoʻshiladi, shuning uchun yorugʻ chiziqlar tor va yorqin — toʻlqin uzunliklarini oʻlchash uchun ideal.', h: 'Koʻp tirqishlar manzarani aniqlashtiradi.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'When white light passes through a grating, the central (zero-order) maximum is white.', e: 'True. At θ = 0 every wavelength is in phase, so all colours overlap there. The colours separate only in higher orders.', h: 'n = 0 for every colour.' },
    uz: { p: 'Oq yorugʻlik panjaradan oʻtganda markaziy (nolinchi tartib) maksimum oq boʻladi.', e: 'Toʻgʻri. θ = 0 da har bir toʻlqin uzunligi bir xil fazada, shuning uchun barcha ranglar u yerda ustma-ust tushadi. Ranglar faqat yuqoriroq tartiblarda ajraladi.', h: 'Har bir rang uchun n = 0.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In the first-order spectrum of white light from a grating, which colour is closest to the centre?', o: ['Violet', 'Red', 'Green', 'They are all at the same place'], e: 'sin θ = λ / d, so the shortest wavelength (violet) is diffracted least — the opposite order to a prism, where violet bends most.', h: 'Smaller λ, smaller θ.' },
    uz: { p: 'Panjaradan olingan oq yorugʻlikning birinchi tartib spektrida qaysi rang markazga eng yaqin?', o: ['Binafsha', 'Qizil', 'Yashil', 'Ularning hammasi bir joyda'], e: 'sin θ = λ / d, shuning uchun eng qisqa toʻlqin uzunligi (binafsha) eng kam difraksiyalanadi — binafsha eng koʻp egiladigan prizmaga teskari tartib.', h: 'Kichikroq λ — kichikroq θ.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each symbol in d sin θ = n λ with its meaning.', pairs: [['d', 'distance between neighbouring slits'], ['θ', 'angle of the maximum from the straight-through direction'], ['n', 'order number of the maximum'], ['λ', 'wavelength of the light']], e: 'The equation says the path difference between neighbouring slits, d sin θ, must be a whole number of wavelengths.', h: 'Path difference = n λ.' },
    uz: { p: 'd sin θ = n λ dagi har bir belgini uning maʼnosi bilan moslang.', pairs: [['d', 'qoʻshni tirqishlar orasidagi masofa'], ['θ', 'maksimumning toʻgʻri oʻtish yoʻnalishidan burchagi'], ['n', 'maksimumning tartib raqami'], ['λ', 'yorugʻlikning toʻlqin uzunligi']], e: 'Tenglama qoʻshni tirqishlar orasidagi yoʻl farqi d sin θ butun sondagi toʻlqin uzunliklariga teng boʻlishi kerakligini aytadi.', h: 'Yoʻl farqi = n λ.' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student finds the first-order angle for 500 nm light and a grating of 400 lines per mm. Which line is wrong?', lines: ['n = 1, λ = 500 × 10⁻⁹ m', 'd = 1 / 400 = 2.5 × 10⁻³ m', 'sin θ = λ / d', 'sin θ = 2.0 × 10⁻⁴, so θ is tiny'], e: 'The lines are per MILLIMETRE: d = 1.0 × 10⁻³ / 400 = 2.5 × 10⁻⁶ m. Then sin θ = 0.2 and θ ≈ 11.5°.', h: 'Check the units of d.' },
    uz: { p: 'Oʻquvchi 500 nm yorugʻlik va millimetrga 400 chiziqli panjara uchun birinchi tartib burchagini topadi. Qaysi qator notoʻgʻri?', lines: ['n = 1, λ = 500 × 10⁻⁹ m', 'd = 1 / 400 = 2.5 × 10⁻³ m', 'sin θ = λ / d', 'sin θ = 2.0 × 10⁻⁴, demak θ juda kichik'], e: 'Chiziqlar MILLIMETRGA: d = 1.0 × 10⁻³ / 400 = 2.5 × 10⁻⁶ m. Shunda sin θ = 0.2 va θ ≈ 11.5°.', h: 'd birliklarini tekshiring.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for measuring a laser’s wavelength with a grating in order.', items: ['Note the number of lines per mm and work out d', 'Shine the laser through the grating onto a distant screen', 'Measure the distance to the screen and the positions of the first-order spots', 'Calculate θ from tan θ = spot distance ÷ screen distance', 'Calculate λ = d sin θ'], e: 'Using a long screen distance makes the spots far apart, which reduces the percentage error in measuring them.', h: 'd, shine, measure, angle, wavelength.' },
    uz: { p: 'Panjara yordamida lazer toʻlqin uzunligini oʻlchash bosqichlarini tartiblang.', items: ['Millimetrdagi chiziqlar sonini yozib, d ni hisoblash', 'Lazerni panjara orqali uzoqdagi ekranga yoʻnaltirish', 'Ekrangacha masofa va birinchi tartib dogʻlari oʻrnini oʻlchash', 'tan θ = dogʻ masofasi ÷ ekran masofasi dan θ ni hisoblash', 'λ = d sin θ ni hisoblash'], e: 'Uzoq ekran masofasidan foydalanish dogʻlarni bir-biridan uzoqlashtiradi, bu ularni oʻlchashdagi foiz xatoni kamaytiradi.', h: 'd, yoʻnaltirish, oʻlchash, burchak, toʻlqin uzunligi.' },
  },
  // 13
  {
    t: 'fill', a: 1, u: 'μm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A grating with 1000 lines per mm has a slit spacing of ___ μm.', e: 'd = 1 mm / 1000 = 0.001 mm = 1 μm.', h: '1 mm = 1000 μm.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Millimetrga 1000 chiziqli panjaraning tirqishlar oraligʻi ___ μm.', e: 'd = 1 mm / 1000 = 0.001 mm = 1 μm.', h: '1 mm = 1000 μm.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A grating with more lines per mm is used with the same light. What happens to the pattern?', o: ['The maxima are diffracted through larger angles, spreading the pattern out', 'The maxima move closer together', 'The pattern disappears', 'Nothing changes'], e: 'More lines per mm means a smaller d, so sin θ = nλ / d is larger for each order.', h: 'Smaller d.' },
    uz: { p: 'Xuddi shu yorugʻlik bilan millimetrga koʻproq chiziqli panjara ishlatiladi. Manzaraga nima boʻladi?', o: ['Maksimumlar kattaroq burchaklarga difraksiyalanib, manzara yoyiladi', 'Maksimumlar bir-biriga yaqinlashadi', 'Manzara yoʻqoladi', 'Hech narsa oʻzgarmaydi'], e: 'Millimetrga koʻproq chiziq kichikroq d ni bildiradi, shuning uchun har bir tartib uchun sin θ = nλ / d kattaroq.', h: 'Kichikroq d.' },
  },
  // 15
  {
    t: 'num', a: 30, u: '°', d: 2,
    en: { p: 'A grating has d = 1.0 × 10⁻⁶ m. At what angle is the first-order maximum for 500 nm light?', s: ['sin θ = λ / d = 500 × 10⁻⁹ / 1.0 × 10⁻⁶', 'sin θ = 0.5', 'θ = 30°'], e: 'With a slit spacing only twice the wavelength, the first order is already at a large angle.', h: 'sin θ = λ / d.' },
    uz: { p: 'Panjarada d = 1.0 × 10⁻⁶ m. 500 nm yorugʻlik uchun birinchi tartib maksimumi qanday burchakda?', s: ['sin θ = λ / d = 500 × 10⁻⁹ / 1.0 × 10⁻⁶', 'sin θ = 0.5', 'θ = 30°'], e: 'Tirqishlar oraligʻi toʻlqin uzunligidan atigi ikki baravar katta boʻlganda birinchi tartib allaqachon katta burchakda.', h: 'sin θ = λ / d.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Because sin θ can never be greater than 1, a grating produces only a limited number of orders.', e: 'True. The highest order is the largest whole number not exceeding d / λ.', h: 'n ≤ d / λ.' },
    uz: { p: 'sin θ hech qachon 1 dan katta boʻla olmagani uchun panjara faqat cheklangan sondagi tartiblarni hosil qiladi.', e: 'Toʻgʻri. Eng yuqori tartib — d / λ dan oshmaydigan eng katta butun son.', h: 'n ≤ d / λ.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the underside of a CD or DVD show rainbow colours?', o: ['Its closely spaced tracks act as a reflection grating, sending different colours in different directions', 'It is coated with coloured paint', 'The plastic is a prism', 'It glows when light hits it'], e: 'The track spacing on a CD is about 1.6 μm — similar to a laboratory grating.', h: 'Regularly spaced tracks.' },
    uz: { p: 'Nima uchun CD yoki DVD ning orqa tomonida kamalak ranglari koʻrinadi?', o: ['Uning zich joylashgan yoʻlakchalari qaytaruvchi panjara kabi ishlaydi va turli ranglarni turli yoʻnalishlarga yuboradi', 'U rangli boʻyoq bilan qoplangan', 'Plastik — prizma', 'Yorugʻlik tushganda u yorishadi'], e: 'CD dagi yoʻlakchalar oraligʻi taxminan 1.6 μm — laboratoriya panjarasiga oʻxshash.', h: 'Muntazam joylashgan yoʻlakchalar.' },
  },
  // 18
  {
    t: 'num', a: 24, u: '°', d: 3, tol: 0.02,
    en: { p: 'A CD’s tracks are 1.6 μm apart. At what angle is the first-order maximum for red laser light of 650 nm?', s: ['sin θ = λ / d = 650 × 10⁻⁹ / 1.6 × 10⁻⁶', 'sin θ = 0.406', 'θ ≈ 24°'], e: 'Shining a laser pointer onto a CD and measuring the spots is a well-known way to measure the track spacing.', h: 'sin θ = λ / d.' },
    uz: { p: 'CD yoʻlakchalari orasi 1.6 μm. 650 nm qizil lazer yorugʻligi uchun birinchi tartib maksimumi qanday burchakda?', s: ['sin θ = λ / d = 650 × 10⁻⁹ / 1.6 × 10⁻⁶', 'sin θ = 0.406', 'θ ≈ 24°'], e: 'Lazer koʻrsatkichni CD ga tushirib, dogʻlarni oʻlchash yoʻlakchalar oraligʻini oʻlchashning mashhur usuli.', h: 'sin θ = λ / d.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do scientists use gratings in spectrometers to identify chemical elements?', o: ['The sharp maxima let each spectral line’s wavelength be measured precisely, and each element has its own set of lines', 'Gratings make the light brighter', 'Gratings remove all colours but one', 'Gratings measure temperature directly'], e: 'Measuring wavelengths to a fraction of a nanometre makes each element’s “fingerprint” unmistakable.', h: 'Precise wavelengths.' },
    uz: { p: 'Nima uchun olimlar kimyoviy elementlarni aniqlash uchun spektrometrlarda panjaralardan foydalanadi?', o: ['Aniq maksimumlar har bir spektral chiziq toʻlqin uzunligini aniq oʻlchash imkonini beradi, har bir elementning esa oʻz chiziqlar toʻplami bor', 'Panjaralar yorugʻlikni yorqinroq qiladi', 'Panjaralar bittadan boshqa barcha ranglarni olib tashlaydi', 'Panjaralar haroratni bevosita oʻlchaydi'], e: 'Toʻlqin uzunliklarini nanometrning bir qismigacha oʻlchash har bir elementning “barmoq izini” shubhasiz qiladi.', h: 'Aniq toʻlqin uzunliklari.' },
  },
  // 20
  {
    t: 'num', a: 619, u: 'nm', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a laser shines through a grating with 600 lines per mm onto a screen 1.00 m away. Each first-order spot is 0.40 m from the central spot. What is the wavelength?', s: ['tan θ = 0.40 / 1.00, so θ ≈ 21.8° and sin θ ≈ 0.371', 'd = 1.0 × 10⁻³ / 600 = 1.67 × 10⁻⁶ m', 'λ = d sin θ = 1.67 × 10⁻⁶ × 0.371 ≈ 6.19 × 10⁻⁷ m = 619 nm'], e: 'At such large angles you must use tan θ to find θ, not the small-angle approximation.', h: 'Find θ from the geometry first.' },
    uz: { p: 'Amaliy: lazer millimetrga 600 chiziqli panjara orqali 1.00 m uzoqlikdagi ekranga tushadi. Har bir birinchi tartib dogʻi markaziy dogʻdan 0.40 m uzoqlikda. Toʻlqin uzunligi qancha?', s: ['tan θ = 0.40 / 1.00, demak θ ≈ 21.8° va sin θ ≈ 0.371', 'd = 1.0 × 10⁻³ / 600 = 1.67 × 10⁻⁶ m', 'λ = d sin θ = 1.67 × 10⁻⁶ × 0.371 ≈ 6.19 × 10⁻⁷ m = 619 nm'], e: 'Bunday katta burchaklarda θ ni topish uchun kichik burchak yaqinlashuvidan emas, tan θ dan foydalanish kerak.', h: 'Avval geometriyadan θ ni toping.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: rather than measuring from the central spot to one first-order spot, why is it better to measure between the two first-order spots and halve it?', o: ['It doubles the distance measured, halving the percentage error, and avoids needing to find the exact centre', 'It changes the wavelength', 'The central spot is invisible', 'It makes the laser brighter'], e: 'Larger measured distances have smaller percentage uncertainties, and the symmetry cancels any error in judging where the centre is.', h: 'Bigger measurement, smaller percentage error.' },
    uz: { p: 'Amaliy: nima uchun markaziy dogʻdan bitta birinchi tartib dogʻigacha oʻlchash oʻrniga ikki birinchi tartib dogʻi orasini oʻlchab, ikkiga boʻlish yaxshiroq?', o: ['Bu oʻlchanadigan masofani ikki baravar oshirib, foiz xatoni ikki baravar kamaytiradi va aniq markazni topish zaruratini yoʻqotadi', 'Bu toʻlqin uzunligini oʻzgartiradi', 'Markaziy dogʻ koʻrinmaydi', 'Bu lazerni yorqinroq qiladi'], e: 'Kattaroq oʻlchangan masofalarning foiz noaniqligi kichikroq, simmetriya esa markaz qayerdaligini aniqlashdagi har qanday xatoni yoʻqotadi.', h: 'Kattaroq oʻlchash — kichikroq foiz xato.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A grating with lines closer together diffracts light through larger angles.', e: 'True. Smaller d gives a larger sin θ for the same wavelength and order.', h: 'sin θ = nλ / d.' },
    uz: { p: 'Chiziqlari bir-biriga yaqinroq panjara yorugʻlikni kattaroq burchaklarga difraksiyalaydi.', e: 'Toʻgʻri. Kichikroq d bir xil toʻlqin uzunligi va tartib uchun kattaroq sin θ beradi.', h: 'sin θ = nλ / d.' },
  },
  // 23
  {
    t: 'num', a: 18.5, u: '°', d: 3, tol: 0.02,
    en: { p: 'Green light of 530 nm falls on a grating with d = 3.33 × 10⁻⁶ m. At what angle is the second-order maximum?', s: ['sin θ = 2 × 530 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.318', 'θ ≈ 18.5°'], e: 'Green’s second order lies at a smaller angle than the second order of the 600 nm light (21.1°).', h: 'n = 2.' },
    uz: { p: '530 nm yashil yorugʻlik d = 3.33 × 10⁻⁶ m boʻlgan panjaraga tushadi. Ikkinchi tartib maksimumi qanday burchakda?', s: ['sin θ = 2 × 530 × 10⁻⁹ / 3.33 × 10⁻⁶', 'sin θ = 0.318', 'θ ≈ 18.5°'], e: 'Yashilning ikkinchi tartibi 600 nm yorugʻlikning ikkinchi tartibidan (21.1°) kichikroq burchakda joylashgan.', h: 'n = 2.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'With white light, the second- and third-order spectra from a grating partly overlap. Why?', o: ['The long-wavelength end of the second order reaches larger angles than the short-wavelength end of the third order', 'The grating is damaged', 'Higher orders contain only red light', 'Overlap is impossible with a grating'], e: 'For example, 2 × 700 nm = 1400 nm is larger than 3 × 400 nm = 1200 nm, so second-order red lands beyond third-order violet.', h: 'Compare n λ at each end.' },
    uz: { p: 'Oq yorugʻlikda panjaradan olingan ikkinchi va uchinchi tartib spektrlari qisman ustma-ust tushadi. Nima uchun?', o: ['Ikkinchi tartibning uzun toʻlqinli uchi uchinchi tartibning qisqa toʻlqinli uchidan kattaroq burchaklarga yetadi', 'Panjara shikastlangan', 'Yuqoriroq tartiblarda faqat qizil yorugʻlik bor', 'Panjarada ustma-ust tushish mumkin emas'], e: 'Masalan, 2 × 700 nm = 1400 nm 3 × 400 nm = 1200 nm dan katta, shuning uchun ikkinchi tartib qizili uchinchi tartib binafshasidan narida tushadi.', h: 'Har bir uchda n λ ni solishtiring.' },
  },
  // 25
  {
    t: 'num', a: 400, u: 'lines/mm', d: 2,
    en: { p: 'A grating has a slit spacing of 2.5 μm. How many lines per millimetre does it have?', s: ['Lines per mm = 1 mm / d', '= 1.0 × 10⁻³ / 2.5 × 10⁻⁶', '= 400 lines/mm'], e: 'Lines per mm and slit spacing are reciprocals of each other.', h: 'Divide 1 mm by d.' },
    uz: { u: 'chiziq/mm', p: 'Panjaraning tirqishlar oraligʻi 2.5 μm. Unda millimetrga nechta chiziq bor?', s: ['Millimetrdagi chiziqlar = 1 mm / d', '= 1.0 × 10⁻³ / 2.5 × 10⁻⁶', '= 400 chiziq/mm'], e: 'Millimetrdagi chiziqlar soni va tirqishlar oraligʻi bir-biriga teskari kattaliklar.', h: '1 mm ni d ga boʻling.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'In a grating’s first-order spectrum, red light is diffracted through a smaller angle than violet light.', e: 'False. Red has the longer wavelength, so sin θ = λ / d is larger: red is diffracted through the larger angle.', h: 'Larger λ, larger θ.' },
    uz: { p: 'Panjaraning birinchi tartib spektrida qizil yorugʻlik binafshadan kichikroq burchakka difraksiyalanadi.', e: 'Notoʻgʻri. Qizilning toʻlqin uzunligi uzunroq, shuning uchun sin θ = λ / d kattaroq: qizil kattaroq burchakka difraksiyalanadi.', h: 'Kattaroq λ — kattaroq θ.' },
  },
]);

export const wGrating: Lesson = {
  id: 'w-grating',
  title: 'Diffraction Gratings',
  tagline: 'Thousands of slits for razor-sharp spectra',
  level: 3,
  hook: 'Tilt a CD under a lamp and it blazes with rainbows, though it contains no dye at all. The same trick, done precisely, tells astronomers what distant stars are made of. How do tiny regular grooves split light so cleanly?',
  teaser: 'Next time: how telescopes gather and magnify light.',
  concepts: [
    { heading: 'Many slits', body: 'A **diffraction grating** has hundreds of equally spaced lines per millimetre. Its slit spacing is **d = 1 / (lines per metre)**. Light diffracts through every slit, and the waves interfere.' },
    { heading: 'The grating equation', body: 'Bright maxima appear where the path difference between neighbouring slits is a whole number of wavelengths: **d sin θ = n λ**. Because so many slits must agree, the maxima are **very sharp and bright** compared with a double slit.' },
    { heading: 'Orders and limits', body: 'n = 0 is straight through; n = 1, 2… lie at increasing angles. Since **sin θ ≤ 1**, the highest order is the largest whole number not exceeding **d / λ**. More lines per mm (smaller d) spread the pattern wider.' },
    { heading: 'Spectra', body: 'With white light the zero order is white, and each other order is a **spectrum** with **violet nearest the centre** (smallest λ) — the reverse of a prism. Higher orders can overlap. Spectrometers use gratings to measure wavelengths precisely and identify elements.' },
  ],
  formulas: [
    {
      name: 'The grating equation',
      expr: 'd sin θ = n λ',
      vars: [
        { sym: 'd', meaning: 'slit spacing (1 ÷ lines per metre)', unit: 'm' },
        { sym: 'θ', meaning: 'angle of the maximum from the straight-through direction', unit: '°' },
        { sym: 'n', meaning: 'order number (0, 1, 2…)', unit: '' },
        { sym: 'λ', meaning: 'wavelength', unit: 'm' },
      ],
      note: 'Highest visible order: the whole number part of d / λ.',
    },
  ],
  visual: { kind: 'diffraction', caption: 'Light spreading from a gap. In a grating, thousands of such gaps send waves that reinforce only in a few exact directions — the sharp bright orders.' },
  worked: {
    title: 'Measuring a wavelength',
    steps: ['300 lines per mm: d = 1.0 × 10⁻³ / 300 = 3.33 × 10⁻⁶ m', 'First order measured at θ = 10.4°: sin θ = 0.180', 'λ = d sin θ = 3.33 × 10⁻⁶ × 0.180 = 6.0 × 10⁻⁷ m = 600 nm', 'Highest order: d / λ = 5.55, so n = 5'],
  },
  objectives: ['Describe a diffraction grating and why its maxima are sharp', 'Use d sin θ = nλ to find angles, wavelengths and the highest order', 'Explain grating spectra of white light and measure a wavelength with a laser'],
  realWorld: 'The spectrographs on large telescopes use gratings to measure starlight so precisely that they detect a star wobbling by a few metres per second — revealing planets orbiting it.',
  questions: grQs.questions,
  review: ['Grating: many equally spaced slits; d = 1 / lines per metre.', 'd sin θ = nλ; maxima are sharp and bright.', 'Highest order ≤ d / λ.', 'White light: zero order white; violet nearest the centre in each spectrum.'],
};

export const wGratingUz: LessonPack = {
  c: [
    ['Koʻp tirqishlar', '**Difraksion panjarada** millimetrga yuzlab bir xil oraliqdagi chiziqlar bor. Uning tirqishlar oraligʻi **d = 1 / (metrdagi chiziqlar)**. Yorugʻlik har bir tirqishdan difraksiyalanadi va toʻlqinlar interferensiyalanadi.'],
    ['Panjara tenglamasi', 'Yorugʻ maksimumlar qoʻshni tirqishlar orasidagi yoʻl farqi butun sondagi toʻlqin uzunliklariga teng boʻlgan joyda paydo boʻladi: **d sin θ = n λ**. Juda koʻp tirqishlar mos kelishi kerakligi sababli maksimumlar ikki tirqishlisiga nisbatan **juda aniq va yorqin**.'],
    ['Tartiblar va chegaralar', 'n = 0 — toʻgʻri oʻtish; n = 1, 2… ortib boruvchi burchaklarda joylashadi. **sin θ ≤ 1** boʻlgani uchun eng yuqori tartib **d / λ** dan oshmaydigan eng katta butun son. Millimetrga koʻproq chiziq (kichikroq d) manzarani kengroq yoyadi.'],
    ['Spektrlar', 'Oq yorugʻlikda nolinchi tartib oq, boshqa har bir tartib esa **binafsha markazga eng yaqin** (eng kichik λ) boʻlgan **spektr** — prizmaga teskari. Yuqoriroq tartiblar ustma-ust tushishi mumkin. Spektrometrlar toʻlqin uzunliklarini aniq oʻlchash va elementlarni aniqlash uchun panjaralardan foydalanadi.'],
  ],
  f: [{ n: 'Panjara tenglamasi', v: ['tirqishlar oraligʻi (1 ÷ metrdagi chiziqlar)', 'maksimumning toʻgʻri oʻtish yoʻnalishidan burchagi', 'tartib raqami (0, 1, 2…)', 'toʻlqin uzunligi'], note: 'Koʻrinadigan eng yuqori tartib: d / λ ning butun qismi.' }],
  cap: 'Tirqishdan tarqalayotgan yorugʻlik. Panjarada minglab shunday tirqishlar faqat bir nechta aniq yoʻnalishlarda bir-birini kuchaytiradigan toʻlqinlar yuboradi — aniq yorugʻ tartiblar.',
  w: { t: 'Toʻlqin uzunligini oʻlchash', s: ['Millimetrga 300 chiziq: d = 1.0 × 10⁻³ / 300 = 3.33 × 10⁻⁶ m', 'Birinchi tartib θ = 10.4° da oʻlchandi: sin θ = 0.180', 'λ = d sin θ = 3.33 × 10⁻⁶ × 0.180 = 6.0 × 10⁻⁷ m = 600 nm', 'Eng yuqori tartib: d / λ = 5.55, demak n = 5'] },
  obj: ['Difraksion panjarani va uning maksimumlari nima uchun aniq ekanini tavsiflash', 'Burchaklar, toʻlqin uzunliklari va eng yuqori tartibni topish uchun d sin θ = nλ dan foydalanish', 'Oq yorugʻlikning panjara spektrlarini tushuntirish va lazer bilan toʻlqin uzunligini oʻlchash'],
  rw: 'Yirik teleskoplardagi spektrograflar yulduz nurini panjaralar yordamida shunchalik aniq oʻlchaydiki, ular yulduzning soniyasiga bir necha metrga tebranishini sezadi — bu uning atrofida aylanayotgan sayyoralarni ochib beradi.',
  r: ['Panjara: koʻp sonli bir xil oraliqdagi tirqishlar; d = 1 / metrdagi chiziqlar.', 'd sin θ = nλ; maksimumlar aniq va yorqin.', 'Eng yuqori tartib ≤ d / λ.', 'Oq yorugʻlik: nolinchi tartib oq; har bir spektrda binafsha markazga eng yaqin.'],
  hk: 'CD ni chiroq ostida egib koʻring — u kamalaklar bilan yarqiraydi, garchi unda hech qanday boʻyoq boʻlmasa ham. Xuddi shu usul aniq bajarilganda astronomlarga uzoq yulduzlar nimadan iboratligini aytadi. Kichkina muntazam ariqchalar yorugʻlikni qanday qilib shunchalik toza ajratadi?',
  tz: 'Keyingi safar: teleskoplar yorugʻlikni qanday yigʻadi va kattalashtiradi.',
  q: grQs.uz,
};

// ─────────────────────────────── Telescopes ───────────────────────────────

const telQs = bank('w-telescopes', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a refracting telescope, what does the large objective lens do?', o: ['Collects light from a distant object and forms a real image near its focal point', 'Magnifies the final image for the eye', 'Filters out colours', 'Reflects light back to the eye'], e: 'The objective gathers light and forms the image; the eyepiece then magnifies that image like a magnifying glass.', h: 'Gather and form an image.' },
    uz: { p: 'Refraktor teleskopda katta obyektiv linza nima qiladi?', o: ['Uzoqdagi obyektdan yorugʻlik yigʻadi va fokus nuqtasi yaqinida haqiqiy tasvir hosil qiladi', 'Koʻz uchun yakuniy tasvirni kattalashtiradi', 'Ranglarni filtrlaydi', 'Yorugʻlikni koʻzga qaytaradi'], e: 'Obyektiv yorugʻlikni yigʻib tasvir hosil qiladi; soʻng okulyar bu tasvirni lupa kabi kattalashtiradi.', h: 'Yigʻish va tasvir hosil qilish.' },
  },
  // 2
  {
    t: 'num', a: 40, u: '', d: 2,
    en: { p: 'A telescope has an objective of focal length 1.0 m and an eyepiece of focal length 0.025 m. What is its angular magnification?', s: ['M = f_o / f_e', '= 1.0 / 0.025', '= 40'], e: 'The Moon, about half a degree across, would appear about 20° across.', h: 'M = f_o / f_e.' },
    uz: { p: 'Teleskop obyektivining fokus masofasi 1.0 m, okulyariniki 0.025 m. Uning burchak kattalashtirishi qancha?', s: ['M = f_o / f_e', '= 1.0 / 0.025', '= 40'], e: 'Taxminan yarim gradus kattalikdagi Oy taxminan 20° kattalikda koʻrinadi.', h: 'M = f_o / f_e.' },
  },
  // 3
  {
    t: 'num', a: 1.025, u: 'm', d: 2, tol: 0.01,
    en: { p: 'For relaxed viewing, the two lenses are separated by f_o + f_e. How long is the telescope above (f_o = 1.0 m, f_e = 0.025 m)?', s: ['L = f_o + f_e', '= 1.0 + 0.025', '= 1.025 m'], e: 'Both lenses share a focal point, so the final rays leave parallel and the eye views the image without strain.', h: 'Add the focal lengths.' },
    uz: { p: 'Boʻshashgan holda kuzatish uchun ikki linza f_o + f_e masofada joylashtiriladi. Yuqoridagi teleskop qancha uzun (f_o = 1.0 m, f_e = 0.025 m)?', s: ['L = f_o + f_e', '= 1.0 + 0.025', '= 1.025 m'], e: 'Ikkala linza umumiy fokus nuqtasiga ega, shuning uchun yakuniy nurlar parallel chiqadi va koʻz tasvirni zoʻriqmasdan koʻradi.', h: 'Fokus masofalarini qoʻshing.' },
  },
  // 4
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Using an eyepiece with a longer focal length increases the magnification.', e: 'False. M = f_o / f_e, so a SHORTER eyepiece focal length gives more magnification.', h: 'f_e is in the denominator.' },
    uz: { p: 'Fokus masofasi uzunroq okulyardan foydalanish kattalashtirishni oshiradi.', e: 'Notoʻgʻri. M = f_o / f_e, shuning uchun okulyarning QISQAROQ fokus masofasi koʻproq kattalashtirish beradi.', h: 'f_e maxrajda.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are all the world’s largest optical telescopes reflectors (using mirrors) rather than refractors?', o: ['Large mirrors can be supported from behind, light does not pass through glass, and there is no chromatic aberration', 'Mirrors are lighter than air', 'Lenses cannot focus starlight', 'Mirrors magnify more than lenses of the same size'], e: 'A big lens sags under its own weight because it can only be held at its edge, absorbs some light and splits colours. A mirror avoids all three problems.', h: 'Weight, absorption and colour.' },
    uz: { p: 'Nima uchun dunyodagi eng yirik optik teleskoplarning hammasi refraktorlar emas, reflektorlar (koʻzgulardan foydalanadi)?', o: ['Katta koʻzgularni orqasidan tutib turish mumkin, yorugʻlik shishadan oʻtmaydi va xromatik aberratsiya yoʻq', 'Koʻzgular havodan yengil', 'Linzalar yulduz nurini fokuslay olmaydi', 'Koʻzgular bir xil oʻlchamdagi linzalardan koʻproq kattalashtiradi'], e: 'Katta linza faqat chetidan ushlab turilishi mumkinligi sababli oʻz ogʻirligidan egiladi, yorugʻlikning bir qismini yutadi va ranglarni ajratadi. Koʻzgu uchala muammodan ham xoli.', h: 'Ogʻirlik, yutilish va rang.' },
  },
  // 6
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'How many times more light does an 8 m diameter mirror collect than a 4 m mirror?', s: ['Light collected ∝ area ∝ D²', 'Ratio = (8 / 4)²', '= 4'], e: 'Doubling the diameter quadruples the light-gathering power, letting astronomers see fainter, more distant objects.', h: 'Area goes with diameter squared.' },
    uz: { p: 'Diametri 8 m boʻlgan koʻzgu 4 m koʻzgudan necha baravar koʻp yorugʻlik yigʻadi?', s: ['Yigʻilgan yorugʻlik ∝ yuza ∝ D²', 'Nisbat = (8 / 4)²', '= 4'], e: 'Diametrni ikki baravar oshirish yorugʻlik yigʻish qobiliyatini toʻrt baravar oshiradi va astronomlarga xiraroq, uzoqroq obyektlarni koʻrish imkonini beradi.', h: 'Yuza diametr kvadratiga bogʻliq.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are some telescopes, such as the Hubble Space Telescope, placed in orbit?', o: ['Above the atmosphere there is no blurring by moving air, and wavelengths such as UV and much of the infrared are not absorbed', 'To be closer to the stars', 'Because telescopes work better when weightless', 'To avoid needing a mirror'], e: 'The atmosphere makes stars twinkle and blocks X-rays, most ultraviolet and much infrared. In space a telescope sees sharply at all these wavelengths.', h: 'What does the atmosphere do to light?' },
    uz: { p: 'Nima uchun Habbl kosmik teleskopi kabi baʼzi teleskoplar orbitaga joylashtiriladi?', o: ['Atmosferadan yuqorida harakatlanuvchi havo tasvirni xiralashtirmaydi va UB hamda infraqizilning koʻp qismi kabi toʻlqin uzunliklari yutilmaydi', 'Yulduzlarga yaqinroq boʻlish uchun', 'Chunki teleskoplar vaznsizlikda yaxshiroq ishlaydi', 'Koʻzguga ehtiyoj qolmasligi uchun'], e: 'Atmosfera yulduzlarni miltillatadi va rentgen nurlari, koʻp ultrabinafsha va koʻp infraqizilni toʻsadi. Kosmosda teleskop bu toʻlqin uzunliklarining barchasida aniq koʻradi.', h: 'Atmosfera yorugʻlikka nima qiladi?' },
  },
  // 8
  {
    t: 'num', a: 2.54e-7, u: 'rad', d: 3, tol: 0.02,
    en: { p: 'The smallest angle a telescope can resolve is about θ ≈ 1.22 λ / D. What is this for the 2.4 m Hubble mirror at λ = 500 nm?', s: ['θ ≈ 1.22 λ / D = 1.22 × 500 × 10⁻⁹ / 2.4', '= 6.1 × 10⁻⁷ / 2.4', '≈ 2.54 × 10⁻⁷ rad'], e: 'About 0.05 arcseconds — like reading a coin from 100 km away. A wider mirror resolves finer detail.', h: 'Bigger D, smaller θ.' },
    uz: { p: 'Teleskop ajrata oladigan eng kichik burchak taxminan θ ≈ 1.22 λ / D. λ = 500 nm da 2.4 m Habbl koʻzgusi uchun u qancha?', s: ['θ ≈ 1.22 λ / D = 1.22 × 500 × 10⁻⁹ / 2.4', '= 6.1 × 10⁻⁷ / 2.4', '≈ 2.54 × 10⁻⁷ rad'], e: 'Taxminan 0.05 yoy soniyasi — 100 km uzoqlikdan tangani oʻqish kabi. Kengroq koʻzgu maydaroq tafsilotlarni ajratadi.', h: 'Kattaroq D — kichikroq θ.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each telescope with the radiation it is built to detect.', pairs: [['Large dish on the ground', 'radio waves'], ['Hubble Space Telescope', 'visible and ultraviolet light'], ['James Webb Space Telescope', 'infrared'], ['Orbiting telescope with grazing-incidence mirrors', 'X-rays']], e: 'Different wavelengths reveal different things: cold dust glows in infrared, hot gas in X-rays.', h: 'Think about which waves reach the ground.' },
    uz: { p: 'Har bir teleskopni u qayd etish uchun qurilgan nurlanish bilan moslang.', pairs: [['Yerdagi katta antenna', 'radio toʻlqinlar'], ['Habbl kosmik teleskopi', 'koʻrinadigan va ultrabinafsha yorugʻlik'], ['Jeyms Webb kosmik teleskopi', 'infraqizil'], ['Sirpanma tushish koʻzgulari bor orbital teleskop', 'rentgen nurlari']], e: 'Turli toʻlqin uzunliklari turli narsalarni ochib beradi: sovuq chang infraqizilda, issiq gaz rentgenda nurlanadi.', h: 'Qaysi toʻlqinlar yerga yetib kelishini oʻylang.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student designs a telescope with an objective of focal length 0.80 m and an eyepiece of 0.020 m. Which line is wrong?', lines: ['The objective forms a real image near its focal point', 'Magnification M = f_e / f_o = 0.020 / 0.80 = 0.025', 'The lenses should be about 0.82 m apart', 'The final image is upside down'], e: 'M = f_o / f_e = 0.80 / 0.020 = 40. Dividing the other way gives a “magnification” smaller than 1, which would shrink the view.', h: 'Which focal length goes on top?' },
    uz: { p: 'Oʻquvchi obyektivining fokus masofasi 0.80 m, okulyariniki 0.020 m boʻlgan teleskopni loyihalaydi. Qaysi qator notoʻgʻri?', lines: ['Obyektiv fokus nuqtasi yaqinida haqiqiy tasvir hosil qiladi', 'Kattalashtirish M = f_e / f_o = 0.020 / 0.80 = 0.025', 'Linzalar orasi taxminan 0.82 m boʻlishi kerak', 'Yakuniy tasvir teskari'], e: 'M = f_o / f_e = 0.80 / 0.020 = 40. Teskari boʻlish 1 dan kichik “kattalashtirish” beradi, bu koʻrinishni kichraytiradi.', h: 'Qaysi fokus masofasi suratda?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of light passing through a refracting telescope in order.', items: ['Nearly parallel light arrives from a distant star', 'The objective lens converges it', 'A real image forms at the shared focal point', 'The eyepiece magnifies this image', 'Parallel rays enter the eye at a larger angle'], e: 'The telescope works by increasing the angle the object appears to cover at the eye.', h: 'Arrive, converge, image, magnify, view.' },
    uz: { p: 'Refraktor teleskopdan oʻtayotgan yorugʻlik bosqichlarini tartiblang.', items: ['Uzoqdagi yulduzdan deyarli parallel yorugʻlik keladi', 'Obyektiv linza uni yigʻadi', 'Umumiy fokus nuqtasida haqiqiy tasvir hosil boʻladi', 'Okulyar bu tasvirni kattalashtiradi', 'Parallel nurlar koʻzga kattaroq burchakda kiradi'], e: 'Teleskop obyekt koʻzda egallaydigan burchakni oshirish orqali ishlaydi.', h: 'Kelish, yigʻish, tasvir, kattalashtirish, koʻrish.' },
  },
  // 12
  {
    t: 'fill', a: 100, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An objective of focal length 2.0 m used with a 0.020 m eyepiece gives a magnification of ___.', e: 'M = f_o / f_e = 2.0 / 0.020 = 100.', h: 'M = f_o / f_e.' },
    uz: { p: 'Gapni toʻldiring.', sen: '0.020 m okulyar bilan ishlatilgan fokus masofasi 2.0 m obyektiv ___ kattalashtirish beradi.', e: 'M = f_o / f_e = 2.0 / 0.020 = 100.', h: 'M = f_o / f_e.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are radio telescopes so much bigger than optical telescopes?', o: ['Radio wavelengths are much longer, and resolution depends on λ / D, so a huge dish is needed for useful detail', 'Radio waves are weaker than light', 'Radio telescopes need room for computers', 'Radio waves cannot be focused by small dishes at all'], e: 'Radio wavelengths are millions of times longer than visible light, so even a 100 m dish resolves less sharply than a small optical telescope — unless dishes are linked together.', h: 'Resolution ≈ λ / D.' },
    uz: { p: 'Nima uchun radioteleskoplar optik teleskoplardan ancha katta?', o: ['Radio toʻlqin uzunliklari ancha uzun, ajrata olish esa λ / D ga bogʻliq, shuning uchun foydali tafsilot uchun ulkan antenna kerak', 'Radio toʻlqinlar yorugʻlikdan kuchsizroq', 'Radioteleskoplarga kompyuterlar uchun joy kerak', 'Kichik antennalar radio toʻlqinlarni umuman fokuslay olmaydi'], e: 'Radio toʻlqin uzunliklari koʻrinadigan yorugʻlikdan millionlab baravar uzun, shuning uchun hatto 100 m antenna ham kichik optik teleskopdan kamroq aniq ajratadi — antennalar bir-biriga ulanmasa.', h: 'Ajrata olish ≈ λ / D.' },
  },
  // 14
  {
    t: 'num', a: 0.03, u: 'm', d: 2,
    en: { p: 'You want a magnification of 50 using an objective of focal length 1.5 m. What focal length of eyepiece is needed?', s: ['f_e = f_o / M', '= 1.5 / 50', '= 0.03 m'], e: 'A 3 cm eyepiece. Astronomers swap eyepieces to change magnification without changing the objective.', h: 'Rearrange M = f_o / f_e.' },
    uz: { p: 'Fokus masofasi 1.5 m boʻlgan obyektiv bilan 50 kattalashtirish olmoqchisiz. Qanday fokus masofali okulyar kerak?', s: ['f_e = f_o / M', '= 1.5 / 50', '= 0.03 m'], e: '3 sm okulyar. Astronomlar obyektivni oʻzgartirmasdan kattalashtirishni oʻzgartirish uchun okulyarlarni almashtiradi.', h: 'M = f_o / f_e ni oʻzgartiring.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A simple astronomical telescope with two converging lenses gives an upside-down view.', e: 'True. The objective forms an inverted real image, and the eyepiece does not turn it back. For stars it does not matter; terrestrial telescopes add an extra lens or prisms.', h: 'Real images are inverted.' },
    uz: { p: 'Ikki yigʻuvchi linzali oddiy astronomik teleskop teskari koʻrinish beradi.', e: 'Toʻgʻri. Obyektiv teskari haqiqiy tasvir hosil qiladi, okulyar esa uni qaytarib burmaydi. Yulduzlar uchun bu muhim emas; yerdagi kuzatuv teleskoplari qoʻshimcha linza yoki prizmalar qoʻshadi.', h: 'Haqiqiy tasvirlar teskari.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can a large telescope show galaxies that are invisible to the naked eye?', o: ['Its large aperture collects far more light than the eye’s small pupil', 'It makes the galaxies hotter', 'It magnifies the galaxies so much that they become brighter', 'It uses its own light source'], e: 'Faint objects need light-gathering power. Magnification spreads the same light over a larger image, so on its own it does not make faint things visible.', h: 'Aperture, not magnification.' },
    uz: { p: 'Nima uchun katta teleskop oddiy koʻzga koʻrinmaydigan galaktikalarni koʻrsata oladi?', o: ['Uning katta apertura koʻzning kichik qorachigʻidan ancha koʻp yorugʻlik yigʻadi', 'U galaktikalarni qizdiradi', 'U galaktikalarni shunchalik kattalashtiradiki, ular yorqinroq boʻladi', 'U oʻz yorugʻlik manbaidan foydalanadi'], e: 'Xira obyektlar yorugʻlik yigʻish qobiliyatini talab qiladi. Kattalashtirish bir xil yorugʻlikni kattaroq tasvirga yoyadi, shuning uchun oʻzi xira narsalarni koʻrinadigan qilmaydi.', h: 'Kattalashtirish emas, apertura.' },
  },
  // 17
  {
    t: 'num', a: 2040000, u: '', d: 3, tol: 0.02,
    en: { p: 'A 10 m telescope mirror is compared with a dark-adapted eye pupil 7 mm across. Roughly how many times more light does the mirror collect?', s: ['Ratio = (D_mirror / D_pupil)² = (10 / 0.007)²', '= 1429²', '≈ 2.04 × 10⁶'], e: 'About two million times more light — which is why such telescopes see objects billions of light-years away.', h: 'Square the ratio of diameters.' },
    uz: { p: '10 m teleskop koʻzgusi qorongʻiga moslashgan, diametri 7 mm boʻlgan koʻz qorachigʻi bilan solishtiriladi. Koʻzgu taxminan necha baravar koʻp yorugʻlik yigʻadi?', s: ['Nisbat = (D_koʻzgu / D_qorachiq)² = (10 / 0.007)²', '= 1429²', '≈ 2.04 × 10⁶'], e: 'Taxminan ikki million baravar koʻp yorugʻlik — shuning uchun bunday teleskoplar milliardlab yorugʻlik yili uzoqlikdagi obyektlarni koʻradi.', h: 'Diametrlar nisbatini kvadratga oshiring.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the main mirror of a reflecting telescope do?', o: ['Its concave shape reflects parallel light to a focus, forming a real image', 'It magnifies the image directly for the eye', 'It splits light into colours', 'It reflects the light straight back to the star'], e: 'A concave (usually parabolic) mirror brings parallel rays to a focus, just as a converging lens does — but by reflection.', h: 'A concave mirror focuses light.' },
    uz: { p: 'Reflektor teleskopning asosiy koʻzgusi nima qiladi?', o: ['Uning botiq shakli parallel yorugʻlikni fokusga qaytarib, haqiqiy tasvir hosil qiladi', 'U tasvirni koʻz uchun bevosita kattalashtiradi', 'U yorugʻlikni ranglarga ajratadi', 'U yorugʻlikni toʻgʻri yulduzga qaytaradi'], e: 'Botiq (odatda parabolik) koʻzgu parallel nurlarni fokusga olib keladi, xuddi yigʻuvchi linza kabi — lekin qaytarish orqali.', h: 'Botiq koʻzgu yorugʻlikni fokuslaydi.' },
  },
  // 19
  {
    t: 'num', a: 25, u: '', d: 2,
    en: { p: 'An objective has a power of +1.0 D and the eyepiece +25 D. What is the telescope’s magnification?', s: ['f_o = 1 / 1.0 = 1.0 m and f_e = 1 / 25 = 0.04 m', 'M = f_o / f_e = 1.0 / 0.04', '= 25'], e: 'In terms of power, M = P_e / P_o: a weak objective and a strong eyepiece give high magnification.', h: 'Convert powers to focal lengths.' },
    uz: { p: 'Obyektivning optik kuchi +1.0 D, okulyarniki +25 D. Teleskopning kattalashtirishi qancha?', s: ['f_o = 1 / 1.0 = 1.0 m va f_e = 1 / 25 = 0.04 m', 'M = f_o / f_e = 1.0 / 0.04', '= 25'], e: 'Optik kuch orqali M = P_e / P_o: kuchsiz obyektiv va kuchli okulyar yuqori kattalashtirish beradi.', h: 'Optik kuchlarni fokus masofalariga aylantiring.' },
  },
  // 20
  {
    t: 'num', a: 10, u: '', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you build a telescope from two lenses on a metre rule. Focusing a distant building, you find their focal lengths are 0.50 m and 0.050 m. What magnification should your telescope give?', s: ['The longer focal length lens is the objective: f_o = 0.50 m, f_e = 0.050 m', 'M = f_o / f_e = 0.50 / 0.050', 'M = 10'], e: 'Placing the lenses 0.55 m apart (f_o + f_e) gives a sharp, relaxed view.', h: 'Objective = longer focal length.' },
    uz: { p: 'Amaliy: metrli chizgʻichda ikki linzadan teleskop yasaysiz. Uzoqdagi binoni fokuslab, ularning fokus masofalari 0.50 m va 0.050 m ekanini aniqlaysiz. Teleskopingiz qanday kattalashtirish berishi kerak?', s: ['Fokus masofasi uzunroq linza — obyektiv: f_o = 0.50 m, f_e = 0.050 m', 'M = f_o / f_e = 0.50 / 0.050', 'M = 10'], e: 'Linzalarni 0.55 m (f_o + f_e) masofada joylashtirish aniq, boʻshashgan koʻrinish beradi.', h: 'Obyektiv = uzunroq fokus masofasi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: how can you check your telescope’s magnification of 10?', o: ['Look at a brick wall with one eye through the telescope and the other eye directly, and count how many bricks fit in one magnified brick', 'Measure how heavy the lenses are', 'Time how long light takes to pass through', 'Measure the brightness of the image'], e: 'Comparing the magnified and unmagnified views side by side gives the angular magnification directly — a neat test of M = f_o / f_e.', h: 'Compare the two views.' },
    uz: { p: 'Amaliy: teleskopingizning 10 kattalashtirishini qanday tekshirish mumkin?', o: ['Gʻisht devorga bir koʻz bilan teleskop orqali, ikkinchi koʻz bilan bevosita qarab, bitta kattalashgan gʻishtga nechta gʻisht sigʻishini sanash', 'Linzalar qanchalik ogʻirligini oʻlchash', 'Yorugʻlik oʻtishiga qancha vaqt ketishini oʻlchash', 'Tasvir yorqinligini oʻlchash'], e: 'Kattalashgan va kattalashmagan koʻrinishlarni yonma-yon solishtirish burchak kattalashtirishini bevosita beradi — M = f_o / f_e ning qulay sinovi.', h: 'Ikki koʻrinishni solishtiring.' },
  },
  // 22
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A telescope’s magnification alone decides how much fine detail it can show.', e: 'False. The finest detail is limited by the aperture (θ ≈ 1.22 λ / D) and the atmosphere. Extra magnification beyond that only enlarges a blur.', h: 'What limits resolution?' },
    uz: { p: 'Teleskop qanchalik mayda tafsilot koʻrsata olishini faqat uning kattalashtirishi hal qiladi.', e: 'Notoʻgʻri. Eng mayda tafsilot apertura (θ ≈ 1.22 λ / D) va atmosfera bilan cheklangan. Undan ortiq kattalashtirish faqat xiralikni kattalashtiradi.', h: 'Ajrata olishni nima cheklaydi?' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are major ground-based observatories built on high mountains, such as in Chile and Hawaii?', o: ['There is less air above them, it is drier and steadier, and they are far from city lights', 'Mountains are closer to the stars', 'The ground is harder for building', 'Clouds focus the light'], e: 'Thinner, dry, still air means less absorption and less twinkling, and dark skies make faint objects easier to see.', h: 'What spoils a view of the stars?' },
    uz: { p: 'Nima uchun yirik yerdagi rasadxonalar Chili va Gavayidagi kabi baland togʻlarda quriladi?', o: ['Ular ustida havo kamroq, u quruqroq va barqarorroq, shuningdek ular shahar chiroqlaridan uzoqda', 'Togʻlar yulduzlarga yaqinroq', 'Qurilish uchun yer qattiqroq', 'Bulutlar yorugʻlikni fokuslaydi'], e: 'Siyrakroq, quruq, tinch havo kamroq yutilish va kamroq miltillashni bildiradi, qorongʻi osmon esa xira obyektlarni koʻrishni osonlashtiradi.', h: 'Yulduzlar manzarasini nima buzadi?' },
  },
  // 24
  {
    t: 'num', a: 6.1e-8, u: 'rad', d: 3, tol: 0.02,
    en: { p: 'What is the theoretical resolving angle of a 10 m telescope at λ = 500 nm? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 × 500 × 10⁻⁹ / 10', '= 6.1 × 10⁻⁷ / 10', '= 6.1 × 10⁻⁸ rad'], e: 'In practice the atmosphere blurs things far more, unless adaptive optics corrects the wobble with a deformable mirror.', h: 'Same formula, bigger D.' },
    uz: { p: 'λ = 500 nm da 10 m teleskopning nazariy ajrata olish burchagi qancha? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 × 500 × 10⁻⁹ / 10', '= 6.1 × 10⁻⁷ / 10', '= 6.1 × 10⁻⁸ rad'], e: 'Amalda atmosfera ancha koʻproq xiralashtiradi, agar moslashuvchan optika tebranishni deformatsiyalanuvchi koʻzgu bilan tuzatmasa.', h: 'Bir xil formula, kattaroq D.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Radio telescopes on different continents are linked to observe together. What does this achieve?', o: ['They act like one telescope as wide as their separation, giving extremely fine resolution', 'They collect light faster than light', 'They cancel out all noise', 'They make the radio waves shorter'], e: 'This interferometry gives an effective D of thousands of kilometres. It produced the first image of a black hole’s shadow.', h: 'Effective diameter = separation.' },
    uz: { p: 'Turli qitʼalardagi radioteleskoplar birga kuzatish uchun bogʻlanadi. Bu nimaga erishadi?', o: ['Ular oraliqlari kengligidagi bitta teleskop kabi ishlab, juda nozik ajrata olishni beradi', 'Ular yorugʻlikni yorugʻlikdan tez yigʻadi', 'Ular barcha shovqinni yoʻqotadi', 'Ular radio toʻlqinlarni qisqartiradi'], e: 'Bu interferometriya minglab kilometrlik samarali D beradi. U qora tuynuk soyasining birinchi tasvirini yaratdi.', h: 'Samarali diametr = oraliq.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A telescope with a wider objective can see fainter objects than one with a narrower objective.', e: 'True. Light collected grows with the area of the objective, so a wider objective gathers more light from faint objects.', h: 'Light ∝ D².' },
    uz: { p: 'Obyektivi kengroq teleskop obyektivi torroq teleskopdan xiraroq obyektlarni koʻra oladi.', e: 'Toʻgʻri. Yigʻilgan yorugʻlik obyektiv yuzasi bilan oʻsadi, shuning uchun kengroq obyektiv xira obyektlardan koʻproq yorugʻlik yigʻadi.', h: 'Yorugʻlik ∝ D².' },
  },
]);

export const wTelescopes: Lesson = {
  id: 'w-telescopes',
  title: 'Telescopes',
  tagline: 'Gathering light to see the distant universe',
  level: 3,
  hook: 'Galileo’s first telescope was a tube with two small lenses. Today’s giants have mirrors 10 metres wide, and some float in space. What does a telescope really do — and is magnification the most important part?',
  teaser: 'You have finished the Waves course. Look back at how one idea — a wave — connects sound, light, earthquakes and the internet.',
  concepts: [
    { heading: 'The refracting telescope', body: 'A long-focus **objective** lens collects light and forms a **real image**; a short-focus **eyepiece** magnifies it. In relaxed use the lenses are **f_o + f_e** apart, and the angular magnification is **M = f_o / f_e**. The view is upside down.' },
    { heading: 'Reflecting telescopes', body: 'Large telescopes use a **concave mirror** instead of an objective lens: it can be supported from behind, absorbs no light passing through glass and has **no chromatic aberration**. All the biggest optical telescopes are reflectors.' },
    { heading: 'Aperture: light and detail', body: 'Light collected grows with **area ∝ D²**, so wide telescopes see fainter objects. The finest detail is about **θ ≈ 1.22 λ / D**: a wider aperture resolves smaller angles. Extra magnification beyond this only enlarges a blur.' },
    { heading: 'Beyond visible light', body: 'The atmosphere blurs images and blocks X-rays, UV and much infrared, so observatories go to **high mountains** or **space** (Hubble, James Webb). Radio wavelengths are long, so radio dishes are huge — and linking dishes across continents creates an Earth-sized telescope.' },
  ],
  formulas: [
    {
      name: 'Angular magnification of a telescope',
      expr: 'M = f_o / f_e',
      vars: [
        { sym: 'M', meaning: 'angular magnification', unit: '' },
        { sym: 'f_o', meaning: 'focal length of the objective', unit: 'm' },
        { sym: 'f_e', meaning: 'focal length of the eyepiece', unit: 'm' },
      ],
      note: 'Lens separation in normal use: f_o + f_e. Resolving angle θ ≈ 1.22 λ / D; light collected ∝ D².',
    },
  ],
  visual: { kind: 'lens', params: { mode: 'lens' }, caption: 'A converging lens forming a real image. In a telescope the objective forms this image of a distant object, and a second, short-focus lens magnifies it.' },
  worked: {
    title: 'A small refractor',
    steps: ['Objective f_o = 1.0 m, eyepiece f_e = 0.025 m', 'Magnification M = 1.0 / 0.025 = 40', 'Tube length ≈ f_o + f_e = 1.025 m', 'Doubling the objective diameter collects 4 times as much light'],
  },
  objectives: ['Describe how refracting and reflecting telescopes form and magnify images', 'Use M = f_o / f_e and relate aperture to light-gathering and resolution', 'Explain why telescopes are placed on mountains, in space, and linked across continents'],
  realWorld: 'The Event Horizon Telescope linked radio dishes from Greenland to the South Pole to act as one Earth-sized telescope, and in 2019 produced the first image of a black hole.',
  questions: telQs.questions,
  review: ['Objective forms a real image; eyepiece magnifies; M = f_o / f_e.', 'Large telescopes use mirrors: no chromatic aberration, supported from behind.', 'Light ∝ D²; resolution θ ≈ 1.22 λ / D.', 'Space and mountain sites avoid the atmosphere; radio arrays act as giant dishes.'],
};

export const wTelescopesUz: LessonPack = {
  c: [
    ['Refraktor teleskop', 'Uzun fokusli **obyektiv** linza yorugʻlikni yigʻib, **haqiqiy tasvir** hosil qiladi; qisqa fokusli **okulyar** uni kattalashtiradi. Boʻshashgan foydalanishda linzalar orasi **f_o + f_e**, burchak kattalashtirishi esa **M = f_o / f_e**. Koʻrinish teskari.'],
    ['Reflektor teleskoplar', 'Katta teleskoplar obyektiv linza oʻrniga **botiq koʻzgudan** foydalanadi: uni orqasidan tutib turish mumkin, u shishadan oʻtayotgan yorugʻlikni yutmaydi va **xromatik aberratsiyasi yoʻq**. Eng yirik optik teleskoplarning hammasi reflektorlar.'],
    ['Apertura: yorugʻlik va tafsilot', 'Yigʻilgan yorugʻlik **yuza ∝ D²** bilan oʻsadi, shuning uchun keng teleskoplar xiraroq obyektlarni koʻradi. Eng mayda tafsilot taxminan **θ ≈ 1.22 λ / D**: kengroq apertura kichikroq burchaklarni ajratadi. Bundan ortiq kattalashtirish faqat xiralikni kattalashtiradi.'],
    ['Koʻrinadigan yorugʻlikdan tashqari', 'Atmosfera tasvirlarni xiralashtiradi va rentgen, UB hamda koʻp infraqizilni toʻsadi, shuning uchun rasadxonalar **baland togʻlarga** yoki **kosmosga** (Habbl, Jeyms Webb) chiqadi. Radio toʻlqin uzunliklari uzun, shuning uchun radioantennalar ulkan — qitʼalar boʻylab antennalarni bogʻlash esa Yer kattaligidagi teleskop yaratadi.'],
  ],
  f: [{ n: 'Teleskopning burchak kattalashtirishi', v: ['burchak kattalashtirishi', 'obyektiv fokus masofasi', 'okulyar fokus masofasi'], note: 'Odatiy foydalanishda linzalar orasi: f_o + f_e. Ajrata olish burchagi θ ≈ 1.22 λ / D; yigʻilgan yorugʻlik ∝ D².' }],
  cap: 'Haqiqiy tasvir hosil qilayotgan yigʻuvchi linza. Teleskopda obyektiv uzoqdagi obyektning shu tasvirini hosil qiladi, ikkinchi, qisqa fokusli linza esa uni kattalashtiradi.',
  w: { t: 'Kichik refraktor', s: ['Obyektiv f_o = 1.0 m, okulyar f_e = 0.025 m', 'Kattalashtirish M = 1.0 / 0.025 = 40', 'Quvur uzunligi ≈ f_o + f_e = 1.025 m', 'Obyektiv diametrini ikki baravar oshirish 4 baravar koʻp yorugʻlik yigʻadi'] },
  obj: ['Refraktor va reflektor teleskoplar tasvirni qanday hosil qilishi va kattalashtirishini tavsiflash', 'M = f_o / f_e dan foydalanish va aperturani yorugʻlik yigʻish hamda ajrata olish bilan bogʻlash', 'Nima uchun teleskoplar togʻlarga, kosmosga joylashtirilishi va qitʼalar boʻylab bogʻlanishini tushuntirish'],
  rw: 'Hodisalar ufqi teleskopi Grenlandiyadan Janubiy qutbgacha boʻlgan radioantennalarni bitta Yer kattaligidagi teleskop kabi ishlashi uchun bogʻladi va 2019 yilda qora tuynukning birinchi tasvirini yaratdi.',
  r: ['Obyektiv haqiqiy tasvir hosil qiladi; okulyar kattalashtiradi; M = f_o / f_e.', 'Katta teleskoplar koʻzgulardan foydalanadi: xromatik aberratsiya yoʻq, orqasidan tutib turiladi.', 'Yorugʻlik ∝ D²; ajrata olish θ ≈ 1.22 λ / D.', 'Kosmos va togʻ joylari atmosferadan qochadi; radio massivlar ulkan antenna kabi ishlaydi.'],
  hk: 'Galileyning birinchi teleskopi ikki kichik linzali quvur edi. Bugungi gigantlarning koʻzgulari 10 metr keng, baʼzilari esa kosmosda suzadi. Teleskop aslida nima qiladi — va eng muhim qismi kattalashtirishmi?',
  tz: 'Siz Toʻlqinlar kursini tugatdingiz. Bitta gʻoya — toʻlqin — tovush, yorugʻlik, zilzilalar va internetni qanday bogʻlashiga orqaga nazar tashlang.',
  q: telQs.uz,
};

export const NEW_WAVES_8 = [
  { unitId: 'waves-u4', lesson: wOpticalFibres, uz: wOpticalFibresUz, title: 'Optik tolalar', tagline: 'Shishada tutib qolingan yorugʻlik internetni tashiydi', prediction: { en: 'A glass fibre is bent into a curve. Do you think light shone into one end will come out of the other end, or escape at the bend?', uz: 'Shisha tola egri shaklda egilgan. Sizningcha, bir uchiga yuborilgan yorugʻlik narigi uchidan chiqadimi yoki egilgan joydan chiqib ketadimi?' } },
  { unitId: 'waves-u4', lesson: wPolarisation, uz: wPolarisationUz, title: 'Qutblanish', tagline: 'Faqat bitta yoʻnalishda tebranadigan yorugʻlik', prediction: { en: 'You look at a phone screen through polarising sunglasses and slowly turn your head. What do you think will happen to the screen?', uz: 'Telefon ekraniga qutblovchi quyosh koʻzoynagi orqali qarab, boshingizni sekin burasiz. Sizningcha, ekranga nima boʻladi?' } },
  { unitId: 'waves-u4', lesson: wGrating, uz: wGratingUz, title: 'Difraksion panjaralar', tagline: 'Aniq spektrlar uchun minglab tirqishlar', prediction: { en: 'Light passes through thousands of tiny, equally spaced slits. Do you think the bright spots on the screen will be blurry or sharp?', uz: 'Yorugʻlik minglab kichkina, bir xil oraliqdagi tirqishlardan oʻtadi. Sizningcha, ekrandagi yorugʻ dogʻlar xira boʻladimi yoki aniq?' } },
  { unitId: 'waves-u4', lesson: wTelescopes, uz: wTelescopesUz, title: 'Teleskoplar', tagline: 'Uzoq olamni koʻrish uchun yorugʻlik yigʻish', prediction: { en: 'Which do you think matters more for seeing very faint, distant galaxies: a telescope’s magnification or the width of its main lens or mirror?', uz: 'Sizningcha, juda xira, uzoq galaktikalarni koʻrish uchun qaysi biri muhimroq: teleskopning kattalashtirishimi yoki asosiy linza yoki koʻzgusining kengligimi?' } },
];
