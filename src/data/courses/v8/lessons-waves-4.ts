import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 4: intensity and the inverse-square law, wavefronts and rays, ultrasound. */

// ─────────────────────────────── Intensity ───────────────────────────────

const intQs = bank('w-intensity', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the intensity of a wave?', o: ['The power passing through each square metre at right angles to the wave', 'The total energy of the source', 'The speed of the wave', 'The frequency of the wave'], e: 'Intensity I = P / A, measured in watts per square metre (W/m²).', h: 'Power per area.' },
    uz: { p: 'Toʻlqin intensivligi nima?', o: ['Toʻlqinga perpendikulyar har bir kvadrat metrdan oʻtayotgan quvvat', 'Manbaning umumiy energiyasi', 'Toʻlqin tezligi', 'Toʻlqin chastotasi'], e: 'Intensivlik I = P / A, vatt boʻlinmasi kvadrat metrda (W/m²) oʻlchanadi.', h: 'Yuzaga toʻgʻri keladigan quvvat.' },
  },
  // 2
  {
    t: 'num', a: 5, u: 'W/m²', d: 1,
    en: { p: 'A solar panel of area 2.0 m² receives 10 W of light power from a lamp. What is the intensity at the panel?', s: ['I = P / A', '= 10 / 2.0', '= 5 W/m²'], e: 'Each square metre of the panel receives 5 W.', h: 'I = P / A.' },
    uz: { p: 'Yuzasi 2.0 m² boʻlgan quyosh paneli chiroqdan 10 W yorugʻlik quvvatini oladi. Paneldagi intensivlik qancha?', s: ['I = P / A', '= 10 / 2.0', '= 5 W/m²'], e: 'Panelning har bir kvadrat metri 5 W oladi.', h: 'I = P / A.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a point source of sound get quieter as you move away from it?', o: ['The same power spreads over a larger sphere, so less reaches each square metre', 'The sound slows down', 'The frequency falls', 'Sound waves run out of energy after a fixed distance'], e: 'At distance r the power covers a sphere of area 4πr², so the intensity falls as the area grows.', h: 'Think of the surface of a growing sphere.' },
    uz: { p: 'Nima uchun nuqtaviy tovush manbaidan uzoqlashganda tovush pasayadi?', o: ['Bir xil quvvat kattaroq sferaga tarqaladi, shuning uchun har bir kvadrat metrga kamroq yetadi', 'Tovush sekinlashadi', 'Chastota pasayadi', 'Tovush toʻlqinlari maʼlum masofadan keyin energiyasini tugatadi'], e: 'r masofada quvvat 4πr² yuzali sferani qoplaydi, shuning uchun yuza oʻsgani sari intensivlik kamayadi.', h: 'Oʻsib borayotgan sfera sirtini oʻylang.' },
  },
  // 4
  {
    t: 'num', a: 0.25, u: '', d: 2,
    en: { p: 'You move twice as far from a point source. By what factor does the intensity change?', s: ['I ∝ 1 / r²', 'Factor = 1 / 2²', '= 0.25'], e: 'Doubling the distance spreads the power over four times the area, so the intensity drops to a quarter.', h: 'Inverse-square law.' },
    uz: { p: 'Nuqtaviy manbadan ikki baravar uzoqlashasiz. Intensivlik qanday koʻpaytuvchiga oʻzgaradi?', s: ['I ∝ 1 / r²', 'Koʻpaytuvchi = 1 / 2²', '= 0.25'], e: 'Masofani ikki baravar oshirish quvvatni toʻrt baravar katta yuzaga tarqatadi, shuning uchun intensivlik chorakka tushadi.', h: 'Teskari kvadrat qonuni.' },
  },
  // 5
  {
    t: 'num', a: 0.796, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'A 100 W point source radiates equally in all directions. What is the intensity 3.0 m away?', s: ['I = P / (4πr²)', '= 100 / (4π × 3.0²) = 100 / 113.1', '≈ 0.796 W/m²'], e: 'The surface of a sphere of radius 3.0 m is about 113 m², and the 100 W is shared over all of it.', h: 'Area of a sphere = 4πr².' },
    uz: { p: '100 W nuqtaviy manba barcha yoʻnalishlarda bir tekis nurlanadi. 3.0 m masofada intensivlik qancha?', s: ['I = P / (4πr²)', '= 100 / (4π × 3.0²) = 100 / 113.1', '≈ 0.796 W/m²'], e: 'Radiusi 3.0 m boʻlgan sfera sirti taxminan 113 m², va 100 W uning hammasiga taqsimlanadi.', h: 'Sfera yuzasi = 4πr².' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The intensity of a wave is proportional to the square of its amplitude.', e: 'True. I ∝ A²: doubling the amplitude carries four times the power through each square metre.', h: 'Like energy in SHM: E ∝ A².' },
    uz: { p: 'Toʻlqin intensivligi uning amplitudasi kvadratiga proporsional.', e: 'Toʻgʻri. I ∝ A²: amplitudani ikki baravar oshirish har bir kvadrat metrdan toʻrt baravar koʻp quvvat oʻtkazadi.', h: 'TGT dagi energiya kabi: E ∝ A².' },
  },
  // 7
  {
    t: 'num', a: 9, u: '', d: 2,
    en: { p: 'The amplitude of a sound wave is tripled. By what factor does its intensity increase?', s: ['I ∝ A²', 'Factor = 3²', '= 9'], e: 'Intensity goes with amplitude squared, so three times the amplitude means nine times the intensity.', h: 'Square the factor.' },
    uz: { p: 'Tovush toʻlqinining amplitudasi uch baravar oshiriladi. Uning intensivligi qanday koʻpaytuvchiga ortadi?', s: ['I ∝ A²', 'Koʻpaytuvchi = 3²', '= 9'], e: 'Intensivlik amplituda kvadratiga bogʻliq, shuning uchun uch baravar amplituda toʻqqiz baravar intensivlikni bildiradi.', h: 'Koʻpaytuvchini kvadratga oshiring.' },
  },
  // 8
  {
    t: 'num', a: 2, u: 'W/m²', d: 2,
    en: { p: 'The intensity 1.0 m from a speaker is 8.0 W/m². What is it 2.0 m away?', s: ['I₂ = I₁ × (r₁ / r₂)²', '= 8.0 × (1.0 / 2.0)²', '= 2 W/m²'], e: 'Twice the distance gives a quarter of the intensity: 8.0 / 4 = 2.0 W/m².', h: 'Inverse-square law.' },
    uz: { p: 'Karnaydan 1.0 m masofada intensivlik 8.0 W/m². 2.0 m masofada qancha?', s: ['I₂ = I₁ × (r₁ / r₂)²', '= 8.0 × (1.0 / 2.0)²', '= 2 W/m²'], e: 'Ikki baravar masofa chorak intensivlik beradi: 8.0 / 4 = 2.0 W/m².', h: 'Teskari kvadrat qonuni.' },
  },
  // 9
  {
    t: 'num', a: 1360, u: 'W/m²', d: 3, tol: 0.03,
    en: { p: 'The Sun’s power output is 3.8 × 10²⁶ W and Earth is 1.5 × 10¹¹ m away. What is the intensity of sunlight at Earth?', s: ['I = P / (4πr²)', '= 3.8 × 10²⁶ / (4π × (1.5 × 10¹¹)²) = 3.8 × 10²⁶ / 2.83 × 10²³', '≈ 1340 W/m²'], e: 'The measured “solar constant” is about 1360 W/m² — the inverse-square law gets it right to within a couple of percent.', h: 'Square the distance first.' },
    uz: { p: 'Quyosh quvvati 3.8 × 10²⁶ W, Yer esa 1.5 × 10¹¹ m uzoqlikda. Yerda quyosh nuri intensivligi qancha?', s: ['I = P / (4πr²)', '= 3.8 × 10²⁶ / (4π × (1.5 × 10¹¹)²) = 3.8 × 10²⁶ / 2.83 × 10²³', '≈ 1340 W/m²'], e: 'Oʻlchangan “quyosh doimiysi” taxminan 1360 W/m² — teskari kvadrat qonuni uni bir-ikki foiz aniqlikda beradi.', h: 'Avval masofani kvadratga oshiring.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the inverse-square law NOT apply to a laser beam over short distances?', o: ['The beam hardly spreads out, so its power stays on nearly the same area', 'Lasers have no power', 'Laser light travels faster', 'Laser light is not a wave'], e: 'The inverse-square law assumes spreading equally in all directions. A narrow parallel beam keeps the same area, so its intensity stays nearly constant.', h: 'Does the beam spread out?' },
    uz: { p: 'Nima uchun teskari kvadrat qonuni qisqa masofalarda lazer nuriga TATBIQ ETILMAYDI?', o: ['Nur deyarli tarqalmaydi, shuning uchun uning quvvati deyarli bir xil yuzada qoladi', 'Lazerlarda quvvat yoʻq', 'Lazer nuri tezroq tarqaladi', 'Lazer nuri toʻlqin emas'], e: 'Teskari kvadrat qonuni barcha yoʻnalishlarda bir tekis tarqalishni nazarda tutadi. Tor parallel dasta bir xil yuzani saqlaydi, shuning uchun uning intensivligi deyarli oʻzgarmaydi.', h: 'Nur tarqaladimi?' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student calculates the intensity 4.0 m from a 64 W lamp radiating in all directions. Which line is wrong?', lines: ['I = P / (4πr²)', 'r² = 4.0² = 16 m²', 'I = 64 / 16 = 4.0 W/m²', 'The light spreads over the whole sphere around the lamp'], e: 'The student forgot the 4π: I = 64 / (4π × 16) = 64 / 201 ≈ 0.32 W/m².', h: 'What is the area of a sphere?' },
    uz: { p: 'Oʻquvchi barcha yoʻnalishlarda nurlanayotgan 64 W chiroqdan 4.0 m masofadagi intensivlikni hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['I = P / (4πr²)', 'r² = 4.0² = 16 m²', 'I = 64 / 16 = 4.0 W/m²', 'Yorugʻlik chiroq atrofidagi butun sferaga tarqaladi'], e: 'Oʻquvchi 4π ni unutgan: I = 64 / (4π × 16) = 64 / 201 ≈ 0.32 W/m².', h: 'Sfera yuzasi qancha?' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Distance from a point source changes by these factors. Match each with the change in intensity.', pairs: [['×2', 'intensity ÷ 4'], ['×3', 'intensity ÷ 9'], ['×10', 'intensity ÷ 100'], ['÷2', 'intensity × 4']], e: 'Intensity changes by the square of the distance factor, in the opposite direction.', h: 'Square, then invert.' },
    uz: { p: 'Nuqtaviy manbagacha masofa quyidagi koʻpaytuvchilarga oʻzgaradi. Har birini intensivlik oʻzgarishi bilan moslang.', pairs: [['×2', 'intensivlik ÷ 4'], ['×3', 'intensivlik ÷ 9'], ['×10', 'intensivlik ÷ 100'], ['÷2', 'intensivlik × 4']], e: 'Intensivlik masofa koʻpaytuvchisining kvadratiga teskari yoʻnalishda oʻzgaradi.', h: 'Kvadratga oshiring, soʻng teskarisini oling.' },
  },
  // 13
  {
    t: 'fill', a: 4, u: 'm', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A lamp gives 16 W/m² at 1.0 m. The intensity falls to 1.0 W/m² at a distance of ___ m.', e: 'The intensity is 16 times smaller, so the distance is √16 = 4 times larger: 4 m.', h: 'Intensity factor 16 → distance factor √16.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Chiroq 1.0 m da 16 W/m² beradi. Intensivlik ___ m masofada 1.0 W/m² gacha tushadi.', e: 'Intensivlik 16 baravar kichik, shuning uchun masofa √16 = 4 baravar katta: 4 m.', h: 'Intensivlik koʻpaytuvchisi 16 → masofa koʻpaytuvchisi √16.' },
  },
  // 14
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If you halve your distance from a lamp, the light intensity doubles.', e: 'False. Halving the distance quarters the area, so the intensity becomes four times greater.', h: 'Square the factor.' },
    uz: { p: 'Chiroqqacha masofani ikki baravar kamaytirsangiz, yorugʻlik intensivligi ikki baravar ortadi.', e: 'Notoʻgʻri. Masofani ikki baravar kamaytirish yuzani toʻrt baravar kamaytiradi, shuning uchun intensivlik toʻrt baravar ortadi.', h: 'Koʻpaytuvchini kvadratga oshiring.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A mobile phone mast transmits 20 W. Why is the signal much weaker at 2 km than at 1 km?', o: ['The power spreads over four times the area at twice the distance', 'Radio waves slow down with distance', 'The frequency halves at 2 km', 'The mast switches off at night'], e: 'Radio waves obey the inverse-square law too: double the distance, a quarter of the intensity.', h: 'Inverse-square law.' },
    uz: { p: 'Mobil aloqa minorasi 20 W uzatadi. Nima uchun signal 2 km da 1 km dagidan ancha kuchsiz?', o: ['Ikki baravar masofada quvvat toʻrt baravar katta yuzaga tarqaladi', 'Radio toʻlqinlar masofa bilan sekinlashadi', '2 km da chastota ikki baravar kamayadi', 'Minora tunda oʻchadi'], e: 'Radio toʻlqinlar ham teskari kvadrat qonuniga boʻysunadi: ikki baravar masofa — chorak intensivlik.', h: 'Teskari kvadrat qonuni.' },
  },
  // 16
  {
    t: 'num', a: 0.0796, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'A 1.0 W loudspeaker radiates sound equally in all directions. What is the intensity 1.0 m away?', s: ['I = P / (4πr²)', '= 1.0 / (4π × 1.0²) = 1.0 / 12.57', '≈ 0.0796 W/m²'], e: 'Even this small intensity is a very loud sound — the ear is extraordinarily sensitive.', h: 'Area of a sphere of radius 1.0 m.' },
    uz: { p: '1.0 W karnay tovushni barcha yoʻnalishlarda bir tekis tarqatadi. 1.0 m masofada intensivlik qancha?', s: ['I = P / (4πr²)', '= 1.0 / (4π × 1.0²) = 1.0 / 12.57', '≈ 0.0796 W/m²'], e: 'Hatto bu kichik intensivlik ham juda baland tovush — quloq gʻoyat sezgir.', h: 'Radiusi 1.0 m boʻlgan sfera yuzasi.' },
  },
  // 17
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the intensity at a distance from a point source in order.', items: ['Find the power of the source', 'Find the distance r', 'Calculate the area of the sphere 4πr²', 'Divide the power by the area'], e: 'Intensity is just power ÷ area; the area is that of the sphere the waves have reached.', h: 'Power, distance, area, divide.' },
    uz: { p: 'Nuqtaviy manbadan maʼlum masofadagi intensivlikni topish bosqichlarini tartiblang.', items: ['Manba quvvatini topish', 'r masofani topish', '4πr² sfera yuzasini hisoblash', 'Quvvatni yuzaga boʻlish'], e: 'Intensivlik — shunchaki quvvat ÷ yuza; yuza — toʻlqinlar yetib borgan sferaning yuzasi.', h: 'Quvvat, masofa, yuza, boʻlish.' },
  },
  // 18
  {
    t: 'num', a: 43, u: '%', d: 3, tol: 0.03,
    en: { p: 'Mars is 1.52 times farther from the Sun than Earth. What percentage of Earth’s sunlight intensity does Mars receive?', s: ['Fraction = 1 / 1.52²', '= 1 / 2.31 = 0.43', '≈ 43%'], e: 'Less than half the sunlight — one reason solar-powered Mars rovers need large panels.', h: 'Inverse-square law.' },
    uz: { p: 'Mars Quyoshdan Yerga nisbatan 1.52 baravar uzoqroq. Mars Yerdagi quyosh nuri intensivligining necha foizini oladi?', s: ['Ulush = 1 / 1.52²', '= 1 / 2.31 = 0.43', '≈ 43%'], e: 'Quyosh nurining yarmidan kami — quyosh energiyasida ishlaydigan Mars roverlariga katta panellar kerakligining bir sababi.', h: 'Teskari kvadrat qonuni.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are you advised to stand well back from a powerful source of radiation such as an X-ray tube?', o: ['The intensity falls with the square of distance, so a little more distance greatly reduces your dose', 'X-rays cannot travel more than a metre', 'Distance makes X-rays harmless at any range', 'Standing back increases the frequency'], e: 'Distance is one of the three basic protections (with time and shielding): three times farther away means one ninth of the intensity.', h: 'Inverse-square law.' },
    uz: { p: 'Nima uchun rentgen trubkasi kabi kuchli nurlanish manbaidan ancha uzoqroq turish tavsiya etiladi?', o: ['Intensivlik masofa kvadrati bilan kamayadi, shuning uchun biroz koʻproq masofa dozani keskin kamaytiradi', 'Rentgen nurlari bir metrdan ortiq tarqala olmaydi', 'Masofa rentgen nurlarini istalgan masofada zararsiz qiladi', 'Uzoqroq turish chastotani oshiradi'], e: 'Masofa uchta asosiy himoyadan biri (vaqt va ekranlash bilan birga): uch baravar uzoqroq — intensivlikning toʻqqizdan biri.', h: 'Teskari kvadrat qonuni.' },
  },
  // 20
  {
    t: 'num', a: 10, u: 'lux·m²', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a light sensor reads 40 lux at 0.50 m from a small bulb and 10 lux at 1.0 m. If the inverse-square law holds, reading × r² is constant. What is that constant?', s: ['Constant = reading × r²', 'At 0.50 m: 40 × 0.25 and at 1.0 m: 10 × 1.0', '= 10 lux·m²'], e: 'Both readings give the same product, so a graph of reading against 1/r² is a straight line through the origin with gradient 10 — the test of an inverse-square law.', h: 'Multiply each reading by r².' },
    uz: { p: 'Amaliy: yorugʻlik sensori kichik lampochkadan 0.50 m da 40 lyuks, 1.0 m da esa 10 lyuks koʻrsatadi. Agar teskari kvadrat qonuni bajarilsa, koʻrsatkich × r² oʻzgarmas. Bu oʻzgarmas qancha?', s: ['Oʻzgarmas = koʻrsatkich × r²', '0.50 m da: 40 × 0.25, 1.0 m da esa: 10 × 1.0', '= 10 lyuks·m²'], e: 'Ikkala koʻrsatkich bir xil koʻpaytma beradi, shuning uchun koʻrsatkichning 1/r² ga bogʻliqlik grafigi koordinata boshidan oʻtuvchi, qiyaligi 10 boʻlgan toʻgʻri chiziq — teskari kvadrat qonunining sinovi.', h: 'Har bir koʻrsatkichni r² ga koʻpaytiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your light-sensor readings fall off more slowly than the inverse-square law predicts, especially far from the bulb. What is the most likely cause?', o: ['Background light from the room is added to every reading', 'The bulb is too small', 'The sensor is too accurate', 'Light does not obey the inverse-square law'], e: 'A steady background adds the same amount to every reading, which matters most when the bulb’s light is weak. Measure the background with the bulb off and subtract it, or darken the room.', h: 'What else is the sensor detecting?' },
    uz: { p: 'Amaliy: yorugʻlik sensori koʻrsatkichlaringiz teskari kvadrat qonuni bashorat qilganidan sekinroq kamayadi, ayniqsa lampochkadan uzoqda. Eng ehtimoliy sabab nima?', o: ['Xonadagi fon yorugʻligi har bir koʻrsatkichga qoʻshiladi', 'Lampochka juda kichik', 'Sensor juda aniq', 'Yorugʻlik teskari kvadrat qonuniga boʻysunmaydi'], e: 'Barqaror fon har bir koʻrsatkichga bir xil miqdor qoʻshadi, bu lampochka yorugʻligi kuchsiz boʻlganda eng koʻp taʼsir qiladi. Lampochka oʻchiq holda fonni oʻlchab, uni ayiring yoki xonani qorongʻilashtiring.', h: 'Sensor yana nimani sezmoqda?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Intensity is measured in watts per square metre.', e: 'True. It is power (W) divided by area (m²).', h: 'Power ÷ area.' },
    uz: { p: 'Intensivlik vatt boʻlinmasi kvadrat metrda oʻlchanadi.', e: 'Toʻgʻri. U quvvatning (W) yuzaga (m²) nisbati.', h: 'Quvvat ÷ yuza.' },
  },
  // 23
  {
    t: 'num', a: 0.6, u: 'W', d: 2,
    en: { p: 'Sound of intensity 0.020 W/m² falls on an open window of area 30 m². What power enters through the window?', s: ['P = I × A', '= 0.020 × 30', '= 0.6 W'], e: 'Rearranging I = P / A gives P = I A.', h: 'P = I × A.' },
    uz: { p: 'Intensivligi 0.020 W/m² boʻlgan tovush yuzasi 30 m² boʻlgan ochiq derazaga tushadi. Derazadan qancha quvvat kiradi?', s: ['P = I × A', '= 0.020 × 30', '= 0.6 W'], e: 'I = P / A ni oʻzgartirib, P = I A ni olamiz.', h: 'P = I × A.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two speakers each produce an intensity of 0.010 W/m² at your seat, and their sounds do not interfere. What is the total intensity?', o: ['0.020 W/m²', '0.010 W/m²', '0.040 W/m²', '0.0001 W/m²'], e: 'For sounds that do not interfere, the powers add, so the intensities add: 0.010 + 0.010 = 0.020 W/m².', h: 'Powers add.' },
    uz: { p: 'Ikki karnayning har biri oʻrindigʻingizda 0.010 W/m² intensivlik hosil qiladi va ularning tovushlari interferensiyalanmaydi. Umumiy intensivlik qancha?', o: ['0.020 W/m²', '0.010 W/m²', '0.040 W/m²', '0.0001 W/m²'], e: 'Interferensiyalanmaydigan tovushlar uchun quvvatlar qoʻshiladi, shuning uchun intensivliklar ham qoʻshiladi: 0.010 + 0.010 = 0.020 W/m².', h: 'Quvvatlar qoʻshiladi.' },
  },
  // 25
  {
    t: 'num', a: 3, u: 'm', d: 3,
    en: { p: 'A siren is just safe to stand next to at 1.0 m when muffled to one ninth of its power. At what distance does the unmuffled siren give the same intensity?', s: ['Full power is 9 times bigger, so we need 9 times the area', 'Area ∝ r², so r grows by √9', 'r = 1.0 × 3 = 3 m'], e: 'Nine times the power gives the same intensity at three times the distance.', h: 'Same intensity: P / r² is constant.' },
    uz: { p: 'Sirena quvvati toʻqqizdan birga pasaytirilganda 1.0 m da uning yonida turish xavfsiz. Pasaytirilmagan sirena qanday masofada bir xil intensivlik beradi?', s: ['Toʻliq quvvat 9 baravar katta, shuning uchun bizga 9 baravar katta yuza kerak', 'Yuza ∝ r², shuning uchun r √9 baravar ortadi', 'r = 1.0 × 3 = 3 m'], e: 'Toʻqqiz baravar quvvat uch baravar masofada bir xil intensivlik beradi.', h: 'Bir xil intensivlik: P / r² oʻzgarmas.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these does NOT reduce the intensity of a wave reaching you?', o: ['Increasing the power of the source', 'Moving farther from the source', 'Putting an absorbing material in the way', 'Reducing the amplitude of the source'], e: 'More source power means more intensity at every distance; the others all reduce it.', h: 'Which one adds power?' },
    uz: { p: 'Quyidagilardan qaysi biri sizga yetib kelayotgan toʻlqin intensivligini KAMAYTIRMAYDI?', o: ['Manba quvvatini oshirish', 'Manbadan uzoqroq ketish', 'Yoʻlga yutuvchi material qoʻyish', 'Manba amplitudasini kamaytirish'], e: 'Manba quvvati koʻproq boʻlsa, har bir masofada intensivlik koʻproq; qolganlari uni kamaytiradi.', h: 'Qaysi biri quvvat qoʻshadi?' },
  },
]);

export const wIntensity: Lesson = {
  id: 'w-intensity',
  title: 'Intensity and the Inverse-Square Law',
  tagline: 'Why waves get weaker as they spread',
  level: 2,
  hook: 'A campfire warms your face at one metre but barely at three. Step back to three times the distance and the warmth falls not to a third, but to a ninth. Why so steeply?',
  teaser: 'Next time: wavefronts and rays — two ways to draw a wave.',
  concepts: [
    { heading: 'What intensity means', body: '**Intensity** is the power passing through each square metre at right angles to the wave: **I = P / A**, in **W/m²**. It is what your ear hears as loudness and your eye sees as brightness.' },
    { heading: 'Spreading over a sphere', body: 'A point source sends its power out equally in all directions. At distance r it is spread over a sphere of area **4πr²**, so **I = P / (4πr²)**.' },
    { heading: 'The inverse-square law', body: 'Because the area grows as r², **I ∝ 1/r²**. Twice as far: a **quarter** of the intensity. Three times as far: a **ninth**. It holds for light, sound, radio and radiation from a point source — but not for a narrow laser beam, which hardly spreads.' },
    { heading: 'Intensity and amplitude', body: 'The energy in a wave goes with the square of its amplitude, so **I ∝ A²**. Tripling the amplitude gives nine times the intensity. As a wave spreads and its intensity falls, its amplitude falls too.' },
  ],
  formulas: [
    {
      name: 'Intensity from a point source',
      expr: 'I = P / (4πr²)',
      vars: [
        { sym: 'I', meaning: 'intensity', unit: 'W/m²' },
        { sym: 'P', meaning: 'power of the source', unit: 'W' },
        { sym: 'r', meaning: 'distance from the source', unit: 'm' },
      ],
      note: 'In general I = P / A. For a point source I ∝ 1/r², and for any wave I ∝ A².',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Sound spreading from a source. The further out the wavefront, the larger the sphere it covers, so the less power falls on each square metre.' },
  worked: {
    title: 'Sunlight at Earth',
    steps: ['P = 3.8 × 10²⁶ W, r = 1.5 × 10¹¹ m', 'Area = 4π × (1.5 × 10¹¹)² ≈ 2.83 × 10²³ m²', 'I = 3.8 × 10²⁶ / 2.83 × 10²³ ≈ 1340 W/m²', 'Mars, 1.52 times farther: 1340 / 1.52² ≈ 580 W/m²'],
  },
  objectives: ['Define intensity as power per unit area', 'Use I = P / (4πr²) and the inverse-square law', 'Relate intensity to amplitude, and test an inverse-square law with measurements'],
  realWorld: 'Radiographers use the inverse-square law to set safe distances from X-ray tubes, and spacecraft designers use it to size solar panels for missions to Mars and Jupiter.',
  questions: intQs.questions,
  review: ['I = P / A, in W/m².', 'Point source: I = P / (4πr²).', 'Inverse-square law: twice as far, a quarter of the intensity.', 'I ∝ A².'],
};

export const wIntensityUz: LessonPack = {
  c: [
    ['Intensivlik nimani anglatadi', '**Intensivlik** — toʻlqinga perpendikulyar har bir kvadrat metrdan oʻtayotgan quvvat: **I = P / A**, **W/m²** da. Aynan uni qulogʻingiz baland-pastlik, koʻzingiz esa yorqinlik sifatida sezadi.'],
    ['Sfera boʻylab tarqalish', 'Nuqtaviy manba oʻz quvvatini barcha yoʻnalishlarda bir tekis tarqatadi. r masofada u **4πr²** yuzali sferaga taqsimlanadi, shuning uchun **I = P / (4πr²)**.'],
    ['Teskari kvadrat qonuni', 'Yuza r² kabi oʻsgani uchun **I ∝ 1/r²**. Ikki baravar uzoqda: intensivlikning **choragi**. Uch baravar uzoqda: **toʻqqizdan biri**. Bu nuqtaviy manbadan kelgan yorugʻlik, tovush, radio va nurlanish uchun bajariladi — lekin deyarli tarqalmaydigan tor lazer nuri uchun emas.'],
    ['Intensivlik va amplituda', 'Toʻlqindagi energiya uning amplitudasi kvadratiga bogʻliq, shuning uchun **I ∝ A²**. Amplitudani uch baravar oshirish toʻqqiz baravar intensivlik beradi. Toʻlqin tarqalib, intensivligi kamayganda, amplitudasi ham kamayadi.'],
  ],
  f: [{ n: 'Nuqtaviy manba intensivligi', v: ['intensivlik', 'manba quvvati', 'manbagacha masofa'], note: 'Umuman I = P / A. Nuqtaviy manba uchun I ∝ 1/r², istalgan toʻlqin uchun esa I ∝ A².' }],
  cap: 'Manbadan tarqalayotgan tovush. Toʻlqin fronti qanchalik uzoqda boʻlsa, u qoplaydigan sfera shunchalik katta, shuning uchun har bir kvadrat metrga shunchalik kam quvvat tushadi.',
  w: { t: 'Yerdagi quyosh nuri', s: ['P = 3.8 × 10²⁶ W, r = 1.5 × 10¹¹ m', 'Yuza = 4π × (1.5 × 10¹¹)² ≈ 2.83 × 10²³ m²', 'I = 3.8 × 10²⁶ / 2.83 × 10²³ ≈ 1340 W/m²', 'Mars, 1.52 baravar uzoqda: 1340 / 1.52² ≈ 580 W/m²'] },
  obj: ['Intensivlikni yuza birligiga toʻgʻri keladigan quvvat sifatida taʼriflash', 'I = P / (4πr²) va teskari kvadrat qonunidan foydalanish', 'Intensivlikni amplituda bilan bogʻlash va teskari kvadrat qonunini oʻlchashlar bilan sinash'],
  rw: 'Rentgenologlar rentgen trubkalaridan xavfsiz masofani belgilash uchun, kosmik apparat konstruktorlari esa Mars va Yupiterga missiyalar uchun quyosh panellari oʻlchamini tanlashda teskari kvadrat qonunidan foydalanadi.',
  r: ['I = P / A, W/m² da.', 'Nuqtaviy manba: I = P / (4πr²).', 'Teskari kvadrat qonuni: ikki baravar uzoqda — intensivlikning choragi.', 'I ∝ A².'],
  hk: 'Gulxan bir metrda yuzingizni isitadi, lekin uch metrda deyarli isitmaydi. Uch baravar uzoqroqqa chekining — iliqlik uchdan birga emas, toʻqqizdan birga tushadi. Nega bunchalik keskin?',
  tz: 'Keyingi safar: toʻlqin frontlari va nurlar — toʻlqinni chizishning ikki usuli.',
  q: intQs.uz,
};

// ─────────────────────────────── Wavefronts and Rays ───────────────────────────────

const wfQs = bank('w-wavefronts', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a wavefront?', o: ['A line joining points of a wave that are in step, such as along one crest', 'The front edge of the water in a tank', 'The fastest part of a wave', 'The source of a wave'], e: 'Every point on a wavefront is at the same stage of its oscillation. Drawing the crests as lines gives the wavefronts.', h: 'Points in phase.' },
    uz: { p: 'Toʻlqin fronti nima?', o: ['Toʻlqinning hamohang nuqtalarini, masalan bitta doʻnglik boʻylab, tutashtiruvchi chiziq', 'Vannadagi suvning old cheti', 'Toʻlqinning eng tez qismi', 'Toʻlqin manbai'], e: 'Toʻlqin frontidagi har bir nuqta tebranishining bir xil bosqichida. Doʻngliklarni chiziq sifatida chizish toʻlqin frontlarini beradi.', h: 'Bir xil fazadagi nuqtalar.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How is a ray drawn relative to the wavefronts?', o: ['At right angles to the wavefronts, in the direction the wave travels', 'Parallel to the wavefronts', 'At 45° to the wavefronts', 'Along the source'], e: 'A ray shows the direction of travel, which is always perpendicular to the wavefronts.', h: 'Perpendicular.' },
    uz: { p: 'Nur toʻlqin frontlariga nisbatan qanday chiziladi?', o: ['Toʻlqin frontlariga perpendikulyar, toʻlqin tarqalayotgan yoʻnalishda', 'Toʻlqin frontlariga parallel', 'Toʻlqin frontlariga 45° burchakda', 'Manba boʻylab'], e: 'Nur tarqalish yoʻnalishini koʻrsatadi, u har doim toʻlqin frontlariga perpendikulyar.', h: 'Perpendikulyar.' },
  },
  // 3
  {
    t: 'match', d: 1,
    en: { p: 'Match each source with the shape of its wavefronts.', pairs: [['A stone dropped in a pond', 'circles'], ['A straight bar dipping in a ripple tank', 'straight lines'], ['A very distant star', 'nearly flat planes'], ['A small loudspeaker in open air', 'spheres']], e: 'Point sources make circles (2D) or spheres (3D); line sources and very distant sources make straight or plane wavefronts.', h: 'What shape is the source?' },
    uz: { p: 'Har bir manbani uning toʻlqin frontlari shakli bilan moslang.', pairs: [['Hovuzga tashlangan tosh', 'aylanalar'], ['Toʻlqin vannasiga botayotgan toʻgʻri tayoqcha', 'toʻgʻri chiziqlar'], ['Juda uzoqdagi yulduz', 'deyarli yassi tekisliklar'], ['Ochiq havodagi kichik karnay', 'sferalar']], e: 'Nuqtaviy manbalar aylanalar (2D) yoki sferalar (3D) hosil qiladi; chiziqli va juda uzoq manbalar toʻgʻri yoki yassi toʻlqin frontlarini hosil qiladi.', h: 'Manba qanday shaklda?' },
  },
  // 4
  {
    t: 'num', a: 2, u: 'cm', d: 1,
    en: { p: 'On a ripple-tank diagram, the wavefronts (crests) are drawn 2.0 cm apart. What is the wavelength?', s: ['Neighbouring wavefronts are one wavelength apart', 'λ = wavefront spacing', '= 2 cm'], e: 'When wavefronts are drawn along the crests, the gap between them is one wavelength.', h: 'Crest to crest.' },
    uz: { p: 'Toʻlqin vannasi diagrammasida toʻlqin frontlari (doʻngliklar) bir-biridan 2.0 sm masofada chizilgan. Toʻlqin uzunligi qancha?', s: ['Qoʻshni toʻlqin frontlari orasi bitta toʻlqin uzunligi', 'λ = toʻlqin frontlari orasidagi masofa', '= 2 sm'], e: 'Toʻlqin frontlari doʻngliklar boʻylab chizilganda, ular orasidagi masofa bitta toʻlqin uzunligi.', h: 'Doʻnglikdan doʻnglikkacha.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Far from a point source, curved wavefronts become almost straight.', e: 'True. A small part of a very large circle looks straight — which is why sunlight arrives at Earth as plane waves with parallel rays.', h: 'A piece of a huge circle.' },
    uz: { p: 'Nuqtaviy manbadan uzoqda egri toʻlqin frontlari deyarli toʻgʻri boʻlib qoladi.', e: 'Toʻgʻri. Juda katta aylananing kichik qismi toʻgʻri koʻrinadi — shuning uchun quyosh nuri Yerga parallel nurli yassi toʻlqinlar sifatida yetib keladi.', h: 'Ulkan aylananing boʻlagi.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Huygens’ principle says that every point on a wavefront acts as…', o: ['a source of small secondary wavelets, whose common front forms the next wavefront', 'a mirror', 'a sink that absorbs the wave', 'a point where the wave stops'], e: 'Drawing the envelope of these wavelets explains how wavefronts move forward, bend round obstacles and refract.', h: 'Tiny new waves.' },
    uz: { p: 'Gyuygens prinsipiga koʻra toʻlqin frontidagi har bir nuqta… vazifasini bajaradi.', o: ['kichik ikkilamchi toʻlqinchalar manbai, ularning umumiy fronti keyingi toʻlqin frontini hosil qiladi', 'koʻzgu', 'toʻlqinni yutuvchi', 'toʻlqin toʻxtaydigan nuqta'], e: 'Bu toʻlqinchalarning oʻramasini chizish toʻlqin frontlari qanday oldinga siljishini, toʻsiqlarni aylanib oʻtishini va sinishini tushuntiradi.', h: 'Kichkina yangi toʻlqinlar.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Plane wavefronts enter a slower medium at an angle. What happens to the wavefronts?', o: ['They get closer together and turn, so the rays bend towards the normal', 'They get further apart and the rays bend away', 'They stay the same and carry straight on', 'They become circles'], e: 'The part of each wavefront that enters first slows first, so the front swings round; the slower speed also packs them closer together.', h: 'One end slows first.' },
    uz: { p: 'Yassi toʻlqin frontlari sekinroq muhitga burchak ostida kiradi. Toʻlqin frontlariga nima boʻladi?', o: ['Ular bir-biriga yaqinlashadi va buriladi, shuning uchun nurlar normalga qarab egiladi', 'Ular bir-biridan uzoqlashadi va nurlar normaldan uzoqlashadi', 'Ular oʻzgarmaydi va toʻgʻri davom etadi', 'Ular aylanaga aylanadi'], e: 'Har bir toʻlqin frontining birinchi kirgan qismi birinchi sekinlashadi, shuning uchun front buriladi; kamroq tezlik ularni bir-biriga yaqinroq ham joylashtiradi.', h: 'Bir uchi birinchi sekinlashadi.' },
  },
  // 8
  {
    t: 'num', a: 1.5, u: 'cm', d: 2,
    en: { p: 'Wavefronts 2.0 cm apart enter a region where the wave speed falls from 0.40 m/s to 0.30 m/s. How far apart are they now?', s: ['λ₂ = λ₁ × v₂ / v₁', '= 2.0 × 0.30 / 0.40', '= 1.5 cm'], e: 'With the frequency fixed, the wavefront spacing is proportional to the speed.', h: 'Spacing ∝ speed.' },
    uz: { p: 'Bir-biridan 2.0 sm masofadagi toʻlqin frontlari toʻlqin tezligi 0.40 m/s dan 0.30 m/s gacha kamayadigan sohaga kiradi. Endi ular orasidagi masofa qancha?', s: ['λ₂ = λ₁ × v₂ / v₁', '= 2.0 × 0.30 / 0.40', '= 1.5 sm'], e: 'Chastota oʻzgarmas boʻlganda toʻlqin frontlari orasidagi masofa tezlikka proporsional.', h: 'Masofa ∝ tezlik.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Plane wavefronts reflect from a flat barrier. How do the reflected wavefronts compare with the incident ones?', o: ['Same spacing, with the angle of reflection equal to the angle of incidence', 'Closer together', 'Further apart', 'They become circular'], e: 'Reflection does not change the speed or frequency, so the spacing is unchanged; the direction obeys angle of incidence = angle of reflection.', h: 'Same medium after reflection.' },
    uz: { p: 'Yassi toʻlqin frontlari yassi toʻsiqdan qaytadi. Qaytgan toʻlqin frontlari tushganlari bilan qanday solishtiriladi?', o: ['Bir xil masofada, qaytish burchagi tushish burchagiga teng', 'Bir-biriga yaqinroq', 'Bir-biridan uzoqroq', 'Ular aylana shakliga keladi'], e: 'Qaytish tezlik yoki chastotani oʻzgartirmaydi, shuning uchun masofa oʻzgarmaydi; yoʻnalish tushish burchagi = qaytish burchagi qoidasiga boʻysunadi.', h: 'Qaytgandan keyin bir xil muhit.' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of Huygens’ construction for finding the next wavefront in order.', items: ['Draw the present wavefront', 'Mark several points along it', 'Draw a small circle of radius v·Δt round each point', 'Draw the line touching the front of all the circles'], e: 'The common tangent to the wavelets is the wavefront a time Δt later.', h: 'Wavefront, points, wavelets, envelope.' },
    uz: { p: 'Keyingi toʻlqin frontini topish uchun Gyuygens yasashi bosqichlarini tartiblang.', items: ['Hozirgi toʻlqin frontini chizish', 'Uning boʻylab bir nechta nuqta belgilash', 'Har bir nuqta atrofida radiusi v·Δt boʻlgan kichik aylana chizish', 'Barcha aylanalarning old qismiga urinuvchi chiziq chizish'], e: 'Toʻlqinchalarning umumiy urinmasi Δt vaqtdan keyingi toʻlqin fronti.', h: 'Front, nuqtalar, toʻlqinchalar, oʻrama.' },
  },
  // 11
  {
    t: 'num', a: 0.06, u: 'm', d: 2,
    en: { p: 'In a Huygens construction, the wave speed is 0.30 m/s. What radius should the wavelets have to find the wavefront 0.20 s later?', s: ['r = v Δt', '= 0.30 × 0.20', '= 0.06 m'], e: 'Each wavelet grows at the wave speed, so after 0.20 s it has a radius of 6 cm.', h: 'Distance = speed × time.' },
    uz: { p: 'Gyuygens yasashida toʻlqin tezligi 0.30 m/s. 0.20 s dan keyingi toʻlqin frontini topish uchun toʻlqinchalar radiusi qancha boʻlishi kerak?', s: ['r = v Δt', '= 0.30 × 0.20', '= 0.06 m'], e: 'Har bir toʻlqincha toʻlqin tezligida oʻsadi, shuning uchun 0.20 s dan keyin uning radiusi 6 sm.', h: 'Masofa = tezlik × vaqt.' },
  },
  // 12
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student describes plane waves passing from deep to shallow water. Which line is wrong?', lines: ['The wave slows down in the shallow water', 'The wavefronts get further apart', 'The frequency does not change', 'If they cross the boundary at an angle, they change direction'], e: 'Slower waves at the same frequency have a SHORTER wavelength, so the wavefronts get closer together.', h: 'λ = v / f.' },
    uz: { p: 'Oʻquvchi chuqur suvdan sayoz suvga oʻtayotgan yassi toʻlqinlarni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Sayoz suvda toʻlqin sekinlashadi', 'Toʻlqin frontlari bir-biridan uzoqlashadi', 'Chastota oʻzgarmaydi', 'Agar ular chegarani burchak ostida kesib oʻtsa, yoʻnalishini oʻzgartiradi'], e: 'Bir xil chastotadagi sekinroq toʻlqinlarning toʻlqin uzunligi QISQAROQ, shuning uchun toʻlqin frontlari bir-biriga yaqinlashadi.', h: 'λ = v / f.' },
  },
  // 13
  {
    t: 'fill', a: 90, u: '°', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A ray always meets a wavefront at an angle of ___°.', e: 'Rays are perpendicular to wavefronts: 90°.', h: 'Right angle.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Nur toʻlqin frontini har doim ___° burchak ostida kesib oʻtadi.', e: 'Nurlar toʻlqin frontlariga perpendikulyar: 90°.', h: 'Toʻgʻri burchak.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Plane wavefronts pass through a gap much narrower than the wavelength. What shape are the wavefronts beyond the gap?', o: ['Nearly circular, spreading out from the gap', 'Still perfectly straight', 'Square', 'They vanish'], e: 'With a very narrow gap, the gap behaves like a single point source of Huygens wavelets, so circular wavefronts spread out — strong diffraction.', h: 'The gap acts like a point source.' },
    uz: { p: 'Yassi toʻlqin frontlari toʻlqin uzunligidan ancha tor tirqishdan oʻtadi. Tirqishdan keyin toʻlqin frontlari qanday shaklda?', o: ['Deyarli aylana shaklida, tirqishdan tarqalib', 'Hali ham mutlaqo toʻgʻri', 'Kvadrat', 'Ular yoʻqoladi'], e: 'Juda tor tirqishda tirqish Gyuygens toʻlqinchalarining yagona nuqtaviy manbai kabi ishlaydi, shuning uchun aylanasimon toʻlqin frontlari tarqaladi — kuchli difraksiya.', h: 'Tirqish nuqtaviy manba kabi ishlaydi.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Rays are real objects you can see in a ripple tank, separate from the wavefronts.', e: 'False. Rays are lines we draw to show the direction of travel; what you see are the wavefronts.', h: 'Rays are a drawing tool.' },
    uz: { p: 'Nurlar — toʻlqin vannasida koʻrish mumkin boʻlgan, toʻlqin frontlaridan alohida haqiqiy obyektlar.', e: 'Notoʻgʻri. Nurlar — tarqalish yoʻnalishini koʻrsatish uchun biz chizadigan chiziqlar; siz koʻradigan narsa — toʻlqin frontlari.', h: 'Nurlar — chizish vositasi.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Circular wavefronts from a point source hit a flat barrier. Where do the reflected wavefronts appear to come from?', o: ['A point behind the barrier, as far behind it as the source is in front', 'The barrier itself', 'Infinitely far away', 'The source'], e: 'Like an image in a plane mirror, the reflected circles appear to spread from a virtual source behind the barrier.', h: 'Think of a plane mirror image.' },
    uz: { p: 'Nuqtaviy manbadan chiqqan aylanasimon toʻlqin frontlari yassi toʻsiqqa uriladi. Qaytgan toʻlqin frontlari qayerdan chiqayotgandek koʻrinadi?', o: ['Toʻsiq ortidagi, manba oldida qancha boʻlsa, shuncha ortdagi nuqtadan', 'Toʻsiqning oʻzidan', 'Cheksiz uzoqdan', 'Manbadan'], e: 'Yassi koʻzgudagi tasvir kabi, qaytgan aylanalar toʻsiq ortidagi mavhum manbadan tarqalayotgandek koʻrinadi.', h: 'Yassi koʻzgu tasvirini oʻylang.' },
  },
  // 17
  {
    t: 'num', a: 4, u: 'Hz', d: 2,
    en: { p: 'Wavefronts 5.0 cm apart move at 0.20 m/s. How many wavefronts pass a fixed point each second?', s: ['f = v / λ', '= 0.20 / 0.050', '= 4 Hz'], e: 'The number of wavefronts passing each second is the frequency.', h: 'f = v / λ.' },
    uz: { p: 'Bir-biridan 5.0 sm masofadagi toʻlqin frontlari 0.20 m/s tezlikda harakatlanadi. Har soniyada qoʻzgʻalmas nuqtadan nechta toʻlqin fronti oʻtadi?', s: ['f = v / λ', '= 0.20 / 0.050', '= 4 Hz'], e: 'Har soniyada oʻtadigan toʻlqin frontlari soni — chastota.', h: 'f = v / λ.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Plane wavefronts approach a convex lens of glass. Light travels more slowly in glass. Why do the wavefronts come out curved inwards and converge?', o: ['The thick middle of the lens delays the centre of each wavefront more than its edges', 'The lens speeds up the centre', 'The edges of the lens absorb light', 'The lens reflects the light'], e: 'The centre spends longest in the slow glass and falls behind, so each wavefront curves round and converges towards a focus.', h: 'Which part spends longest in slow glass?' },
    uz: { p: 'Yassi toʻlqin frontlari shishadan yasalgan qavariq linzaga yaqinlashadi. Shishada yorugʻlik sekinroq tarqaladi. Nima uchun toʻlqin frontlari ichkariga egilib chiqadi va yigʻiladi?', o: ['Linzaning qalin oʻrtasi har bir toʻlqin frontining markazini chetlaridan koʻproq kechiktiradi', 'Linza markazni tezlashtiradi', 'Linza chetlari yorugʻlikni yutadi', 'Linza yorugʻlikni qaytaradi'], e: 'Markaz sekin shishada eng uzoq turadi va orqada qoladi, shuning uchun har bir toʻlqin fronti egilib, fokusga qarab yigʻiladi.', h: 'Qaysi qism sekin shishada eng uzoq turadi?' },
  },
  // 19
  {
    t: 'num', a: 30, u: '°', d: 3,
    en: { p: 'Plane wavefronts make an angle of 30° with a straight boundary. What angle does the ray make with the normal to the boundary?', s: ['The ray is perpendicular to the wavefront, and the normal is perpendicular to the boundary', 'Turning both lines by 90° keeps the angle between them', 'Angle = 30°'], e: 'The angle between wavefront and boundary always equals the angle between ray and normal — a useful shortcut on ripple-tank diagrams.', h: 'Rotate both lines by 90°.' },
    uz: { p: 'Yassi toʻlqin frontlari toʻgʻri chegara bilan 30° burchak hosil qiladi. Nur chegaraga oʻtkazilgan normal bilan qanday burchak hosil qiladi?', s: ['Nur toʻlqin frontiga, normal esa chegaraga perpendikulyar', 'Ikkala chiziqni 90° ga burish ular orasidagi burchakni saqlaydi', 'Burchak = 30°'], e: 'Toʻlqin fronti va chegara orasidagi burchak har doim nur va normal orasidagi burchakka teng — toʻlqin vannasi diagrammalarida foydali qisqa yoʻl.', h: 'Ikkala chiziqni 90° ga buring.' },
  },
  // 20
  {
    t: 'num', a: 0.25, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a stroboscope freezes ripples from a 10 Hz dipper. Along a ruler under the tank you count 9 wavefronts in a row, and the first and last are 20 cm apart. What is the wave speed?', s: ['9 wavefronts have 8 gaps: λ = 20 / 8 = 2.5 cm = 0.025 m', 'v = f λ = 10 × 0.025', 'v = 0.25 m/s'], e: 'Count gaps, not lines. Dividing by 9 instead of 8 is the most common error in this measurement.', h: 'How many gaps lie between 9 lines?' },
    uz: { p: 'Amaliy: stroboskop 10 Hz tebratgichdan chiqqan toʻlqinchalarni muzlatadi. Vanna ostidagi chizgʻich boʻylab ketma-ket 9 ta toʻlqin frontini sanaysiz, birinchisi va oxirgisi orasi 20 sm. Toʻlqin tezligi qancha?', s: ['9 ta toʻlqin frontida 8 ta oraliq bor: λ = 20 / 8 = 2.5 sm = 0.025 m', 'v = f λ = 10 × 0.025', 'v = 0.25 m/s'], e: 'Chiziqlarni emas, oraliqlarni sanang. 8 oʻrniga 9 ga boʻlish bu oʻlchashdagi eng keng tarqalgan xato.', h: '9 ta chiziq orasida nechta oraliq bor?' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: the ripples on your screen look blurred and hard to measure. Which change is most likely to help?', o: ['Adjust the stroboscope frequency until it matches the dipper frequency exactly', 'Make the dipper vibrate faster than the stroboscope', 'Add more water until it is very deep', 'Turn off the lamp'], e: 'When the flash rate equals the wave frequency, every flash catches the wavefronts in the same place, giving a sharp, still pattern.', h: 'Freeze the motion.' },
    uz: { p: 'Amaliy: ekraningizdagi toʻlqinchalar xira koʻrinadi va oʻlchash qiyin. Qaysi oʻzgarish eng koʻp yordam berishi mumkin?', o: ['Stroboskop chastotasini tebratgich chastotasiga aynan mos kelguncha sozlash', 'Tebratgichni stroboskopdan tezroq tebrantirish', 'Juda chuqur boʻlguncha suv qoʻshish', 'Chiroqni oʻchirish'], e: 'Chaqnash tezligi toʻlqin chastotasiga teng boʻlganda, har bir chaqnash toʻlqin frontlarini bir xil joyda ushlaydi va aniq, qoʻzgʻalmas naqsh beradi.', h: 'Harakatni muzlating.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A wavefront is perpendicular to the direction in which the wave travels.', e: 'True. Wavefronts and rays are always at right angles.', h: 'Rays are perpendicular to wavefronts.' },
    uz: { p: 'Toʻlqin fronti toʻlqin tarqalayotgan yoʻnalishga perpendikulyar.', e: 'Toʻgʻri. Toʻlqin frontlari va nurlar har doim toʻgʻri burchak ostida.', h: 'Nurlar toʻlqin frontlariga perpendikulyar.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do astronomers treat light from a distant star as plane waves?', o: ['The star is so far away that the curvature of its wavefronts is negligible by the time they reach us', 'Stars are flat', 'Light from stars travels in straight lines only at night', 'Telescopes flatten the waves'], e: 'Over the width of a telescope, a sphere with a radius of many light-years is perfectly flat for all practical purposes.', h: 'A huge sphere seen up close.' },
    uz: { p: 'Nima uchun astronomlar uzoq yulduzdan kelgan yorugʻlikni yassi toʻlqinlar deb hisoblaydi?', o: ['Yulduz shunchalik uzoqki, toʻlqin frontlari bizga yetib kelganda ularning egriligi juda kichik', 'Yulduzlar yassi', 'Yulduzlar yorugʻligi faqat tunda toʻgʻri chiziq boʻylab tarqaladi', 'Teleskoplar toʻlqinlarni yassilaydi'], e: 'Teleskop kengligi miqyosida radiusi koʻp yorugʻlik yili boʻlgan sfera amalda mutlaqo yassi.', h: 'Yaqindan koʻrilgan ulkan sfera.' },
  },
  // 24
  {
    t: 'num', a: 2.5, u: 's', d: 2,
    en: { p: 'A circular wavefront from a stone spreads at 0.40 m/s. How long does it take to reach a leaf 1.0 m away?', s: ['t = d / v', '= 1.0 / 0.40', '= 2.5 s'], e: 'The wavefront’s radius grows at the wave speed.', h: 't = d / v.' },
    uz: { p: 'Toshdan chiqqan aylanasimon toʻlqin fronti 0.40 m/s tezlikda tarqaladi. U 1.0 m uzoqlikdagi bargga qancha vaqtda yetadi?', s: ['t = d / v', '= 1.0 / 0.40', '= 2.5 s'], e: 'Toʻlqin fronti radiusi toʻlqin tezligida oʻsadi.', h: 't = d / v.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Plane wavefronts reflect from a concave (curved inward) barrier. What shape are the reflected wavefronts?', o: ['Curved, converging to a focus', 'Straight and parallel', 'Curved, spreading out', 'They are absorbed'], e: 'The middle of the wavefront hits the deepest part of the curve last, so after reflection the fronts curve inwards and focus — the principle of a satellite dish.', h: 'Think of a satellite dish.' },
    uz: { p: 'Yassi toʻlqin frontlari botiq (ichkariga egilgan) toʻsiqdan qaytadi. Qaytgan toʻlqin frontlari qanday shaklda?', o: ['Egri, fokusga yigʻiluvchi', 'Toʻgʻri va parallel', 'Egri, tarqaluvchi', 'Ular yutiladi'], e: 'Toʻlqin frontining oʻrtasi egrilikning eng chuqur qismiga oxirida uriladi, shuning uchun qaytgandan keyin frontlar ichkariga egilib fokuslanadi — parabolik antenna prinsipi.', h: 'Parabolik antennani oʻylang.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Huygens’ wavelet idea can explain reflection, refraction and diffraction.', e: 'True. Tracking how wavelets from each point combine predicts all three behaviours.', h: 'Wavelets everywhere.' },
    uz: { p: 'Gyuygensning toʻlqinchalar gʻoyasi qaytish, sinish va difraksiyani tushuntira oladi.', e: 'Toʻgʻri. Har bir nuqtadan chiqqan toʻlqinchalar qanday birlashishini kuzatish uchala xatti-harakatni ham bashorat qiladi.', h: 'Hamma joyda toʻlqinchalar.' },
  },
]);

export const wWavefronts: Lesson = {
  id: 'w-wavefronts',
  title: 'Wavefronts and Rays',
  tagline: 'Two ways to draw where a wave is going',
  level: 2,
  hook: 'Drop a stone in a pond and rings spread out. Light from the Sun spreads out the same way — yet by the time it reaches Earth its “rings” are flat. What changed?',
  teaser: 'Next time: how waves spread out through gaps and around corners.',
  concepts: [
    { heading: 'Wavefronts', body: 'A **wavefront** joins points that are **in step** — for example, all along one crest. Neighbouring wavefronts drawn on crests are **one wavelength apart**. Point sources give **circular** (or spherical) wavefronts; line sources and very distant sources give **straight** (plane) wavefronts.' },
    { heading: 'Rays', body: 'A **ray** shows the direction of travel and is always **at 90° to the wavefronts**. Rays from a point source spread out; rays of a plane wave are **parallel**. The angle between a wavefront and a boundary equals the angle between the ray and the normal.' },
    { heading: 'Huygens’ principle', body: 'Every point on a wavefront acts as a source of small **secondary wavelets** spreading at the wave speed. After a time Δt the new wavefront is the line touching all the wavelets, each of radius **v·Δt**.' },
    { heading: 'Explaining wave behaviour', body: 'Wavelets explain **refraction** (wavefronts entering slower material bunch up and turn), **diffraction** (a narrow gap acts like a point source, making circular wavefronts) and **focusing** by lenses and curved reflectors.' },
  ],
  formulas: [
    {
      name: 'Huygens wavelet radius',
      expr: 'r = v Δt',
      vars: [
        { sym: 'r', meaning: 'radius of each secondary wavelet', unit: 'm' },
        { sym: 'v', meaning: 'wave speed', unit: 'm/s' },
        { sym: 'Δt', meaning: 'time later at which the new wavefront is wanted', unit: 's' },
      ],
      note: 'Wavefront spacing equals the wavelength; in a slower medium λ₂ = λ₁ v₂ / v₁.',
    },
  ],
  visual: { kind: 'refraction', caption: 'Change the angle and the materials. The ray bends because the wavefronts slow down and bunch up as they cross the boundary.' },
  worked: {
    title: 'Wavefronts entering shallow water',
    steps: ['Spacing 2.0 cm, speed falls from 0.40 m/s to 0.30 m/s', 'New spacing = 2.0 × 0.30 / 0.40 = 1.5 cm', 'The edge that enters first slows first, so each wavefront turns', 'The rays, drawn at 90° to the wavefronts, bend towards the normal'],
  },
  objectives: ['Draw wavefronts and rays, and relate their spacing to the wavelength', 'Use Huygens’ principle to construct a new wavefront', 'Explain refraction, diffraction and focusing using wavefronts'],
  realWorld: 'Engineers design harbour walls by drawing the wavefronts of incoming swell, so that waves diffracting through the entrance spread out and lose height before reaching the boats.',
  questions: wfQs.questions,
  review: ['Wavefronts join points in step; their spacing is λ.', 'Rays are at 90° to wavefronts.', 'Huygens: wavelets of radius vΔt build the next wavefront.', 'Slower medium: wavefronts bunch up and turn.'],
};

export const wWavefrontsUz: LessonPack = {
  c: [
    ['Toʻlqin frontlari', '**Toʻlqin fronti** **hamohang** nuqtalarni — masalan, bitta doʻnglik boʻylab barcha nuqtalarni tutashtiradi. Doʻngliklarda chizilgan qoʻshni toʻlqin frontlari orasi **bitta toʻlqin uzunligi**. Nuqtaviy manbalar **aylanasimon** (yoki sferik) toʻlqin frontlarini beradi; chiziqli va juda uzoq manbalar **toʻgʻri** (yassi) toʻlqin frontlarini beradi.'],
    ['Nurlar', '**Nur** tarqalish yoʻnalishini koʻrsatadi va har doim **toʻlqin frontlariga 90°** burchak ostida. Nuqtaviy manba nurlari tarqaladi; yassi toʻlqin nurlari **parallel**. Toʻlqin fronti va chegara orasidagi burchak nur va normal orasidagi burchakka teng.'],
    ['Gyuygens prinsipi', 'Toʻlqin frontidagi har bir nuqta toʻlqin tezligida tarqaluvchi kichik **ikkilamchi toʻlqinchalar** manbai vazifasini bajaradi. Δt vaqtdan keyin yangi toʻlqin fronti — har birining radiusi **v·Δt** boʻlgan barcha toʻlqinchalarga urinuvchi chiziq.'],
    ['Toʻlqin xatti-harakatini tushuntirish', 'Toʻlqinchalar **sinishni** (sekinroq materialga kirayotgan toʻlqin frontlari zichlashadi va buriladi), **difraksiyani** (tor tirqish nuqtaviy manba kabi ishlab, aylanasimon toʻlqin frontlarini hosil qiladi) va linzalar hamda egri qaytargichlar bilan **fokuslashni** tushuntiradi.'],
  ],
  f: [{ n: 'Gyuygens toʻlqinchasi radiusi', v: ['har bir ikkilamchi toʻlqincha radiusi', 'toʻlqin tezligi', 'yangi toʻlqin fronti kerak boʻlgan keyingi vaqt'], note: 'Toʻlqin frontlari orasidagi masofa toʻlqin uzunligiga teng; sekinroq muhitda λ₂ = λ₁ v₂ / v₁.' }],
  cap: 'Burchak va materiallarni oʻzgartiring. Nur egiladi, chunki toʻlqin frontlari chegarani kesib oʻtayotganda sekinlashadi va zichlashadi.',
  w: { t: 'Sayoz suvga kirayotgan toʻlqin frontlari', s: ['Oraliq 2.0 sm, tezlik 0.40 m/s dan 0.30 m/s gacha kamayadi', 'Yangi oraliq = 2.0 × 0.30 / 0.40 = 1.5 sm', 'Birinchi kirgan chet birinchi sekinlashadi, shuning uchun har bir toʻlqin fronti buriladi', 'Toʻlqin frontlariga 90° da chizilgan nurlar normalga qarab egiladi'] },
  obj: ['Toʻlqin frontlari va nurlarni chizish, ular orasidagi masofani toʻlqin uzunligi bilan bogʻlash', 'Yangi toʻlqin frontini yasash uchun Gyuygens prinsipidan foydalanish', 'Sinish, difraksiya va fokuslashni toʻlqin frontlari yordamida tushuntirish'],
  rw: 'Muhandislar port devorlarini kelayotgan toʻlqinlar frontlarini chizib loyihalaydi, shunda kirish joyidan difraksiyalangan toʻlqinlar qayiqlarga yetguncha tarqalib, balandligini yoʻqotadi.',
  r: ['Toʻlqin frontlari hamohang nuqtalarni tutashtiradi; ular orasi λ.', 'Nurlar toʻlqin frontlariga 90° da.', 'Gyuygens: radiusi vΔt boʻlgan toʻlqinchalar keyingi frontni quradi.', 'Sekinroq muhit: toʻlqin frontlari zichlashadi va buriladi.'],
  hk: 'Hovuzga tosh tashlang — halqalar tarqaladi. Quyosh nuri ham xuddi shunday tarqaladi — lekin Yerga yetib kelganda uning “halqalari” yassi. Nima oʻzgardi?',
  tz: 'Keyingi safar: toʻlqinlar tirqishlardan oʻtib va toʻsiqlarni aylanib qanday tarqaladi.',
  q: wfQs.uz,
};

// ─────────────────────────────── Ultrasound ───────────────────────────────

const usQs = bank('w-ultrasound', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is ultrasound?', o: ['Sound with a frequency above about 20 000 Hz, too high for humans to hear', 'Very loud sound', 'Sound that travels faster than light', 'Sound below 20 Hz'], e: 'The upper limit of human hearing is about 20 kHz; anything higher is ultrasound. Below about 20 Hz is infrasound.', h: 'Above the range of hearing.' },
    uz: { p: 'Ultratovush nima?', o: ['Chastotasi taxminan 20 000 Hz dan yuqori, inson eshita olmaydigan darajada baland tovush', 'Juda qattiq tovush', 'Yorugʻlikdan tez tarqaladigan tovush', '20 Hz dan past tovush'], e: 'Inson eshitishining yuqori chegarasi taxminan 20 kHz; undan yuqori har qanday tovush — ultratovush. Taxminan 20 Hz dan pasti — infratovush.', h: 'Eshitish diapazonidan yuqori.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Ultrasound is partly reflected at a boundary between two different materials, such as muscle and bone.', e: 'True. Some of the wave reflects at each boundary and the rest carries on; timing the echoes reveals where the boundaries are.', h: 'Echoes from boundaries.' },
    uz: { p: 'Ultratovush ikki xil material, masalan mushak va suyak orasidagi chegarada qisman qaytadi.', e: 'Toʻgʻri. Toʻlqinning bir qismi har bir chegarada qaytadi, qolgani davom etadi; aks-sadolarni vaqtlash chegaralar qayerdaligini koʻrsatadi.', h: 'Chegaralardan aks-sado.' },
  },
  // 3
  {
    t: 'num', a: 3.85, u: 'cm', d: 2, tol: 0.02,
    en: { p: 'Ultrasound travels at 1540 m/s in soft tissue. An echo returns 50 μs after the pulse is sent. How deep is the boundary, in centimetres?', s: ['d = v t / 2', '= 1540 × 50 × 10⁻⁶ / 2 = 0.0385 m', '= 3.85 cm'], e: 'Halve the total path: the pulse goes down to the boundary and back.', h: 'There and back.' },
    uz: { p: 'Ultratovush yumshoq toʻqimada 1540 m/s tezlikda tarqaladi. Aks-sado impuls yuborilganidan 50 μs keyin qaytadi. Chegara qanchalik chuqurlikda, santimetrlarda?', s: ['d = v t / 2', '= 1540 × 50 × 10⁻⁶ / 2 = 0.0385 m', '= 3.85 sm'], e: 'Umumiy yoʻlni ikkiga boʻling: impuls chegaragacha borib, qaytib keladi.', h: 'Borish va qaytish.' },
  },
  // 4
  {
    t: 'num', a: 0.44, u: 'mm', d: 2, tol: 0.02,
    en: { p: 'A medical scanner uses 3.5 MHz ultrasound in tissue where v = 1540 m/s. What is the wavelength in millimetres?', s: ['λ = v / f', '= 1540 / (3.5 × 10⁶) = 4.4 × 10⁻⁴ m', '= 0.44 mm'], e: 'A wavelength under half a millimetre lets the scanner show fine detail; details much smaller than λ cannot be resolved.', h: 'λ = v / f, with f in Hz.' },
    uz: { p: 'Tibbiy skaner v = 1540 m/s boʻlgan toʻqimada 3.5 MHz ultratovushdan foydalanadi. Toʻlqin uzunligi millimetrlarda qancha?', s: ['λ = v / f', '= 1540 / (3.5 × 10⁶) = 4.4 × 10⁻⁴ m', '= 0.44 mm'], e: 'Yarim millimetrdan kichik toʻlqin uzunligi skanerga mayda tafsilotlarni koʻrsatish imkonini beradi; λ dan ancha kichik tafsilotlarni ajratib boʻlmaydi.', h: 'λ = v / f, f Hz da.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a gel spread on the skin before an ultrasound scan?', o: ['To remove the air gap, which would reflect almost all the ultrasound before it entered the body', 'To cool the skin', 'To make the ultrasound louder', 'To kill germs'], e: 'Air and skin are so different that nearly all the ultrasound would reflect at an air gap. The gel matches the skin closely, so the waves pass in.', h: 'What does a big difference in material do?' },
    uz: { p: 'Nima uchun ultratovush tekshiruvidan oldin teriga gel surtiladi?', o: ['Ultratovushning deyarli hammasini tanaga kirishidan oldin qaytaradigan havo boʻshligʻini yoʻqotish uchun', 'Terini sovutish uchun', 'Ultratovushni balandroq qilish uchun', 'Mikroblarni oʻldirish uchun'], e: 'Havo va teri shunchalik farq qiladiki, havo boʻshligʻida ultratovushning deyarli hammasi qaytgan boʻlardi. Gel teriga juda yaqin, shuning uchun toʻlqinlar ichkariga oʻtadi.', h: 'Materiallardagi katta farq nima qiladi?' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is ultrasound, not X-rays, used to scan an unborn baby?', o: ['Ultrasound is not ionising, so it does not damage the developing cells', 'Ultrasound is cheaper than light', 'X-rays cannot pass through skin', 'Ultrasound shows bones better than X-rays'], e: 'X-rays are ionising and can damage DNA in rapidly dividing cells; ultrasound at scanning intensities is considered safe.', h: 'Which one is ionising?' },
    uz: { p: 'Nima uchun tugʻilmagan chaqaloqni tekshirishda rentgen emas, ultratovush ishlatiladi?', o: ['Ultratovush ionlashtirmaydi, shuning uchun rivojlanayotgan hujayralarga zarar yetkazmaydi', 'Ultratovush yorugʻlikdan arzonroq', 'Rentgen nurlari teridan oʻta olmaydi', 'Ultratovush suyaklarni rentgendan yaxshiroq koʻrsatadi'], e: 'Rentgen nurlari ionlashtiradi va tez boʻlinayotgan hujayralardagi DNKga zarar yetkazishi mumkin; tekshiruv intensivligidagi ultratovush xavfsiz hisoblanadi.', h: 'Qaysi biri ionlashtiradi?' },
  },
  // 7
  {
    t: 'num', a: 375, u: 'm', d: 2,
    en: { p: 'A ship’s sonar sends a pulse down and the echo from the sea floor returns 0.50 s later. Sound travels at 1500 m/s in sea water. How deep is the sea?', s: ['d = v t / 2', '= 1500 × 0.50 / 2', '= 375 m'], e: 'Sonar (sound navigation and ranging) uses exactly the same echo principle as medical ultrasound.', h: 'Halve the round trip.' },
    uz: { p: 'Kema sonari pastga impuls yuboradi va dengiz tubidan aks-sado 0.50 s dan keyin qaytadi. Dengiz suvida tovush 1500 m/s tezlikda tarqaladi. Dengiz qanchalik chuqur?', s: ['d = v t / 2', '= 1500 × 0.50 / 2', '= 375 m'], e: 'Sonar (tovush yordamida navigatsiya va masofa oʻlchash) tibbiy ultratovush bilan aynan bir xil aks-sado prinsipidan foydalanadi.', h: 'Borish-qaytishni ikkiga boʻling.' },
  },
  // 8
  {
    t: 'match', d: 1,
    en: { p: 'Match each use of ultrasound with what it does.', pairs: [['Pre-natal scan', 'images a baby in the womb'], ['Sonar', 'measures the depth of the sea'], ['Ultrasonic cleaning', 'shakes dirt off jewellery and instruments'], ['Flaw detection', 'finds hidden cracks inside metal']], e: 'All rely on high-frequency vibrations; most use the timing of echoes.', h: 'Think of what each is for.' },
    uz: { p: 'Ultratovushning har bir qoʻllanilishini u bajaradigan ish bilan moslang.', pairs: [['Homiladorlik tekshiruvi', 'bachadondagi chaqaloq tasvirini oladi'], ['Sonar qurilmasi', 'dengiz chuqurligini oʻlchaydi'], ['Ultratovushli tozalash', 'zargarlik buyumlari va asboblardan kirni silkitib tushiradi'], ['Nuqson aniqlash', 'metall ichidagi yashirin yoriqlarni topadi']], e: 'Ularning hammasi yuqori chastotali tebranishlarga tayanadi; koʻpchiligi aks-sado vaqtidan foydalanadi.', h: 'Har biri nima uchun ekanini oʻylang.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A metal bar is tested with ultrasound. As well as the echo from the far end, an extra early echo appears. What does it show?', o: ['A hidden crack or flaw inside the bar, reflecting some of the pulse', 'The bar is too short', 'The probe is faulty', 'The bar is hollow throughout'], e: 'A crack is a boundary with air inside, so it reflects strongly; its echo time gives the depth of the flaw.', h: 'What reflects ultrasound?' },
    uz: { p: 'Metall sterjen ultratovush bilan tekshiriladi. Uzoq uchidan kelgan aks-sadodan tashqari, qoʻshimcha erta aks-sado paydo boʻladi. U nimani koʻrsatadi?', o: ['Sterjen ichidagi impulsning bir qismini qaytaradigan yashirin yoriq yoki nuqson', 'Sterjen juda qisqa', 'Datchik nosoz', 'Sterjen butunlay ichi boʻsh'], e: 'Yoriq — ichida havo boʻlgan chegara, shuning uchun u kuchli qaytaradi; uning aks-sado vaqti nuqson chuqurligini beradi.', h: 'Ultratovushni nima qaytaradi?' },
  },
  // 10
  {
    t: 'num', a: 7.5, u: 'cm', d: 3, tol: 0.02,
    en: { p: 'Ultrasound travels at 6000 m/s in steel. In a flaw test the echo from a crack returns after 25 μs. How deep is the crack, in centimetres?', s: ['d = v t / 2', '= 6000 × 25 × 10⁻⁶ / 2 = 0.075 m', '= 7.5 cm'], e: 'Sound is much faster in steel than in tissue, so the same echo time means a deeper boundary.', h: 'Convert μs to s.' },
    uz: { p: 'Poʻlatda ultratovush 6000 m/s tezlikda tarqaladi. Nuqson sinovida yoriqdan aks-sado 25 μs dan keyin qaytadi. Yoriq qanchalik chuqurlikda, santimetrlarda?', s: ['d = v t / 2', '= 6000 × 25 × 10⁻⁶ / 2 = 0.075 m', '= 7.5 sm'], e: 'Poʻlatda tovush toʻqimadagidan ancha tez, shuning uchun bir xil aks-sado vaqti chuqurroq chegarani bildiradi.', h: 'μs ni s ga aylantiring.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the depth of an organ boundary from a 100 μs echo in tissue (v = 1540 m/s). Which line is wrong?', lines: ['t = 100 μs = 1.0 × 10⁻⁴ s', 'Total path = v t = 1540 × 1.0 × 10⁻⁴ = 0.154 m', 'Depth = 0.154 m', 'So the boundary is about 15 cm deep'], e: 'The pulse travels there and back, so the depth is half the total path: 0.077 m, about 7.7 cm. (The last line repeats the error.)', h: 'There and back.' },
    uz: { p: 'Oʻquvchi toʻqimadagi (v = 1540 m/s) 100 μs aks-sadodan organ chegarasi chuqurligini topadi. Qaysi qator notoʻgʻri?', lines: ['t = 100 μs = 1.0 × 10⁻⁴ s', 'Umumiy yoʻl = v t = 1540 × 1.0 × 10⁻⁴ = 0.154 m', 'Chuqurlik = 0.154 m', 'Demak chegara taxminan 15 sm chuqurlikda'], e: 'Impuls borib-qaytadi, shuning uchun chuqurlik umumiy yoʻlning yarmi: 0.077 m, taxminan 7.7 sm. (Oxirgi qator xatoni takrorlaydi.)', h: 'Borish va qaytish.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of an ultrasound scan in order.', items: ['Spread gel on the skin', 'The probe sends a short pulse of ultrasound into the body', 'Each tissue boundary reflects part of the pulse', 'The probe detects the echoes and times them', 'A computer converts the times into depths and builds an image'], e: 'Thousands of pulses per second, sent in a fan of directions, build the moving picture.', h: 'Gel, pulse, reflect, detect, image.' },
    uz: { p: 'Ultratovush tekshiruvi bosqichlarini tartiblang.', items: ['Teriga gel surtish', 'Datchik tanaga qisqa ultratovush impulsini yuboradi', 'Har bir toʻqima chegarasi impulsning bir qismini qaytaradi', 'Datchik aks-sadolarni qabul qiladi va vaqtlaydi', 'Kompyuter vaqtlarni chuqurliklarga aylantirib, tasvir quradi'], e: 'Yelpigʻich shaklida turli yoʻnalishlarga yuborilgan soniyasiga minglab impulslar harakatlanuvchi tasvirni quradi.', h: 'Gel, impuls, qaytish, qabul, tasvir.' },
  },
  // 13
  {
    t: 'fill', a: 20000, u: 'Hz', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Ultrasound has frequencies above about ___ Hz.', e: 'About 20 000 Hz (20 kHz) is the upper limit of human hearing.', h: '20 kHz in hertz.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ultratovush chastotalari taxminan ___ Hz dan yuqori.', e: 'Taxminan 20 000 Hz (20 kHz) — inson eshitishining yuqori chegarasi.', h: '20 kHz gersda.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do scanners use higher frequencies to image small structures near the surface, such as the eye?', o: ['Higher frequency means shorter wavelength, which shows finer detail', 'Higher frequency travels deeper', 'Higher frequency is cheaper', 'Higher frequency moves faster in tissue'], e: 'Shorter wavelengths resolve smaller details, but they are absorbed more strongly, so they do not reach as deep — a trade-off between detail and depth.', h: 'λ = v / f.' },
    uz: { p: 'Nima uchun skanerlar koʻz kabi sirtga yaqin kichik tuzilmalarni tasvirlash uchun yuqoriroq chastotalardan foydalanadi?', o: ['Yuqoriroq chastota qisqaroq toʻlqin uzunligini bildiradi, bu mayda tafsilotlarni koʻrsatadi', 'Yuqoriroq chastota chuqurroq kiradi', 'Yuqoriroq chastota arzonroq', 'Yuqoriroq chastota toʻqimada tezroq tarqaladi'], e: 'Qisqaroq toʻlqin uzunliklari kichikroq tafsilotlarni ajratadi, lekin ular kuchliroq yutiladi, shuning uchun chuqur yetmaydi — tafsilot va chuqurlik orasidagi murosa.', h: 'λ = v / f.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Ultrasound travels at the same speed in bone, muscle and air.', e: 'False. It is about 330 m/s in air, about 1540 m/s in soft tissue and over 3000 m/s in bone. Scanners assume 1540 m/s.', h: 'Sound speed depends on the material.' },
    uz: { p: 'Ultratovush suyak, mushak va havoda bir xil tezlikda tarqaladi.', e: 'Notoʻgʻri. U havoda taxminan 330 m/s, yumshoq toʻqimada taxminan 1540 m/s, suyakda esa 3000 m/s dan ortiq. Skanerlar 1540 m/s deb hisoblaydi.', h: 'Tovush tezligi materialga bogʻliq.' },
  },
  // 16
  {
    t: 'num', a: 0.017, u: 'm', d: 2, tol: 0.03,
    en: { p: 'A bat emits ultrasound at 20 kHz in air (v = 340 m/s). What is the wavelength?', s: ['λ = v / f', '= 340 / 20 000', '= 0.017 m'], e: 'About 1.7 cm — small enough to reflect strongly from insects, which is why bats use such high frequencies.', h: 'λ = v / f.' },
    uz: { p: 'Koʻrshapalak havoda (v = 340 m/s) 20 kHz ultratovush chiqaradi. Toʻlqin uzunligi qancha?', s: ['λ = v / f', '= 340 / 20 000', '= 0.017 m'], e: 'Taxminan 1.7 sm — hasharotlardan kuchli qaytish uchun yetarlicha kichik, shuning uchun koʻrshapalaklar shunday yuqori chastotalardan foydalanadi.', h: 'λ = v / f.' },
  },
  // 17
  {
    t: 'num', a: 5.1, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A bat hears the echo from a moth 30 ms after its call. Sound travels at 340 m/s. How far away is the moth?', s: ['d = v t / 2', '= 340 × 0.030 / 2', '= 5.1 m'], e: 'Bats perform this calculation instinctively, hundreds of times a second, to hunt in the dark.', h: 'Convert ms to s, then halve.' },
    uz: { p: 'Koʻrshapalak kuyadan qaytgan aks-sadoni chaqiruvidan 30 ms keyin eshitadi. Tovush 340 m/s tezlikda tarqaladi. Kuya qanchalik uzoqda?', s: ['d = v t / 2', '= 340 × 0.030 / 2', '= 5.1 m'], e: 'Koʻrshapalaklar qorongʻida ov qilish uchun bu hisobni instinktiv ravishda soniyasiga yuzlab marta bajaradi.', h: 'ms ni s ga aylantiring, soʻng ikkiga boʻling.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On an ultrasound trace, a pulse produces echoes at 20 μs and 60 μs. What does this tell you about the two boundaries?', o: ['The second boundary is three times as deep as the first', 'The two boundaries are at the same depth', 'The second boundary is three times closer', 'Nothing can be said about depth'], e: 'Depth is proportional to echo time (with the same wave speed), so 60 μs means three times the depth of 20 μs.', h: 'd ∝ t.' },
    uz: { p: 'Ultratovush yozuvida impuls 20 μs va 60 μs da aks-sadolar beradi. Bu ikki chegara haqida nimani aytadi?', o: ['Ikkinchi chegara birinchisidan uch baravar chuqurroq', 'Ikki chegara bir xil chuqurlikda', 'Ikkinchi chegara uch baravar yaqinroq', 'Chuqurlik haqida hech narsa aytib boʻlmaydi'], e: 'Chuqurlik aks-sado vaqtiga proporsional (bir xil toʻlqin tezligida), shuning uchun 60 μs — 20 μs dagidan uch baravar chuqurlik.', h: 'd ∝ t.' },
  },
  // 19
  {
    t: 'num', a: 1.3, u: 'μs', d: 3, tol: 0.03,
    en: { p: 'A scanner needs echoes from boundaries 1.0 mm apart in tissue (v = 1540 m/s) to arrive at clearly different times. What is the difference in their echo times, in microseconds?', s: ['Extra path = 2 × 1.0 mm = 2.0 × 10⁻³ m', 'Δt = 2.0 × 10⁻³ / 1540 = 1.3 × 10⁻⁶ s', '≈ 1.3 μs'], e: 'The pulses must be shorter than about a microsecond to separate such close boundaries — which needs megahertz frequencies.', h: 'The extra distance is travelled twice.' },
    uz: { p: 'Skanerga toʻqimada (v = 1540 m/s) bir-biridan 1.0 mm uzoqlikdagi chegaralardan kelgan aks-sadolar aniq turli vaqtlarda kelishi kerak. Ularning aks-sado vaqtlari farqi mikrosekundlarda qancha?', s: ['Qoʻshimcha yoʻl = 2 × 1.0 mm = 2.0 × 10⁻³ m', 'Δt = 2.0 × 10⁻³ / 1540 = 1.3 × 10⁻⁶ s', '≈ 1.3 μs'], e: 'Bunday yaqin chegaralarni ajratish uchun impulslar taxminan bir mikrosekunddan qisqa boʻlishi kerak — buning uchun megagers chastotalar kerak.', h: 'Qoʻshimcha masofa ikki marta bosib oʻtiladi.' },
  },
  // 20
  {
    t: 'num', a: 1480, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: to check a scanner’s speed setting, you place the probe on a tank of water with a metal plate 37 mm below it. The echo returns after 50 μs. What is the speed of sound in the water?', s: ['Total path = 2 × 0.037 = 0.074 m', 'v = 0.074 / (50 × 10⁻⁶)', 'v = 1480 m/s'], e: 'The accepted value for water at room temperature is about 1480 m/s. Calibrating against a known depth is how scanners are tested.', h: 'Speed = total path ÷ echo time.' },
    uz: { p: 'Amaliy: skanerning tezlik sozlamasini tekshirish uchun datchikni suv bakiga, uning 37 mm ostida metall plastinka joylashgan holda qoʻyasiz. Aks-sado 50 μs dan keyin qaytadi. Suvda tovush tezligi qancha?', s: ['Umumiy yoʻl = 2 × 0.037 = 0.074 m', 'v = 0.074 / (50 × 10⁻⁶)', 'v = 1480 m/s'], e: 'Xona haroratidagi suv uchun qabul qilingan qiymat taxminan 1480 m/s. Skanerlar maʼlum chuqurlikka nisbatan kalibrlash orqali tekshiriladi.', h: 'Tezlik = umumiy yoʻl ÷ aks-sado vaqti.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: a scanner assumes v = 1540 m/s, but you image a water tank where sound travels at 1480 m/s. How will depths on the screen compare with the real depths?', o: ['They will appear about 4% too deep', 'They will appear about 4% too shallow', 'They will be exactly right', 'The screen will show nothing'], e: 'The scanner multiplies the echo time by 1540 instead of 1480, so it overestimates each depth by 1540 / 1480 ≈ 1.04.', h: 'Which speed does the scanner multiply by?' },
    uz: { p: 'Amaliy: skaner v = 1540 m/s deb hisoblaydi, lekin siz tovush 1480 m/s tezlikda tarqaladigan suv bakini tasvirlaysiz. Ekrandagi chuqurliklar haqiqiy chuqurliklar bilan qanday solishtiriladi?', o: ['Ular taxminan 4% chuqurroq koʻrinadi', 'Ular taxminan 4% sayozroq koʻrinadi', 'Ular aynan toʻgʻri boʻladi', 'Ekran hech narsa koʻrsatmaydi'], e: 'Skaner aks-sado vaqtini 1480 oʻrniga 1540 ga koʻpaytiradi, shuning uchun har bir chuqurlikni 1540 / 1480 ≈ 1.04 baravar oshirib koʻrsatadi.', h: 'Skaner qaysi tezlikka koʻpaytiradi?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Ultrasound is a longitudinal wave, like all sound.', e: 'True. It is a pressure wave of compressions and rarefactions, only at a very high frequency.', h: 'It is still sound.' },
    uz: { p: 'Ultratovush — barcha tovushlar kabi boʻylama toʻlqin.', e: 'Toʻgʻri. Bu siqilish va siyraklanishlardan iborat bosim toʻlqini, faqat juda yuqori chastotada.', h: 'Bu baribir tovush.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can an ultrasound scan show soft organs such as the liver, while an ordinary X-ray shows them poorly?', o: ['Ultrasound reflects at boundaries between different soft tissues; X-rays pass through soft tissues almost equally', 'X-rays cannot reach the liver', 'Ultrasound is a type of X-ray', 'The liver glows under ultrasound'], e: 'Small differences between soft tissues produce detectable echoes, so ultrasound outlines organs that look alike on X-ray.', h: 'Echoes from soft boundaries.' },
    uz: { p: 'Nima uchun ultratovush tekshiruvi jigar kabi yumshoq organlarni koʻrsata oladi, oddiy rentgen esa ularni yomon koʻrsatadi?', o: ['Ultratovush turli yumshoq toʻqimalar orasidagi chegaralarda qaytadi; rentgen nurlari yumshoq toʻqimalardan deyarli bir xil oʻtadi', 'Rentgen nurlari jigarga yeta olmaydi', 'Ultratovush rentgen nurlarining bir turi', 'Ultratovush ostida jigar nurlanadi'], e: 'Yumshoq toʻqimalar orasidagi kichik farqlar sezilarli aks-sadolar beradi, shuning uchun ultratovush rentgenda bir xil koʻrinadigan organlarning chegarasini chizadi.', h: 'Yumshoq chegaralardan aks-sado.' },
  },
  // 24
  {
    t: 'num', a: 120, u: 'μs', d: 2, tol: 0.02,
    en: { p: 'A boundary is 9.2 cm deep in tissue (v = 1540 m/s). How long after the pulse does its echo return, in microseconds?', s: ['t = 2d / v', '= 2 × 0.092 / 1540 = 1.2 × 10⁻⁴ s', '≈ 120 μs'], e: 'The echo time grows by about 13 μs for every extra centimetre of depth.', h: 't = 2d / v.' },
    uz: { p: 'Chegara toʻqimada (v = 1540 m/s) 9.2 sm chuqurlikda. Uning aks-sadosi impulsdan qancha vaqt keyin qaytadi, mikrosekundlarda?', s: ['t = 2d / v', '= 2 × 0.092 / 1540 = 1.2 × 10⁻⁴ s', '≈ 120 μs'], e: 'Har bir qoʻshimcha santimetr chuqurlik uchun aks-sado vaqti taxminan 13 μs ga ortadi.', h: 't = 2d / v.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must the probe wait for the echoes before sending the next pulse?', o: ['Otherwise a late echo from deep down could be confused with an early echo from the next pulse', 'The probe would overheat', 'The gel would dry out', 'The patient would hear it'], e: 'Each pulse must have time to go to the deepest boundary and back, which limits how many pulses per second the scanner can send.', h: 'Which pulse did that echo come from?' },
    uz: { p: 'Nima uchun datchik keyingi impulsni yuborishdan oldin aks-sadolarni kutishi kerak?', o: ['Aks holda chuqurdan kelgan kech aks-sado keyingi impulsning erta aks-sadosi bilan adashtirilishi mumkin', 'Datchik qizib ketadi', 'Gel qurib qoladi', 'Bemor uni eshitadi'], e: 'Har bir impuls eng chuqur chegaragacha borib-qaytishga vaqt topishi kerak, bu skaner soniyasiga nechta impuls yubora olishini cheklaydi.', h: 'Bu aks-sado qaysi impulsdan keldi?' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Humans can hear ultrasound if it is loud enough.', e: 'False. Ultrasound is above the range of human hearing however loud it is; the ear simply does not respond to such high frequencies.', h: 'It is about frequency, not loudness.' },
    uz: { p: 'Agar ultratovush yetarlicha baland boʻlsa, odamlar uni eshita oladi.', e: 'Notoʻgʻri. Ultratovush qanchalik baland boʻlmasin, inson eshitish diapazonidan yuqori; quloq bunday yuqori chastotalarga shunchaki javob bermaydi.', h: 'Gap balandlikda emas, chastotada.' },
  },
]);

export const wUltrasound: Lesson = {
  id: 'w-ultrasound',
  title: 'Ultrasound and Sonar',
  tagline: 'Seeing with sound too high to hear',
  level: 2,
  hook: 'Long before a baby is born, parents can watch it move on a screen — without a single ray of light or X-ray entering the body. How does sound make a picture?',
  teaser: 'Next time: why a passing siren changes its pitch.',
  concepts: [
    { heading: 'Sound beyond hearing', body: '**Ultrasound** is sound above about **20 000 Hz** (20 kHz). Like all sound it is a **longitudinal** pressure wave. Bats and dolphins use it to hunt; medical scanners use frequencies of a few **megahertz**.' },
    { heading: 'Echoes from boundaries', body: 'At each boundary between different materials, **part of the pulse reflects**. Timing the echo gives the depth: **d = v t / 2**, because the pulse goes there and back. In soft tissue **v ≈ 1540 m/s**, so each centimetre adds about 13 μs.' },
    { heading: 'Medical imaging', body: 'A **gel** removes the air gap that would reflect almost everything. Ultrasound is **non-ionising**, so it is safe for scanning unborn babies, and it outlines **soft organs** that X-rays show poorly. Higher frequency → shorter wavelength (**λ = v / f**) → finer detail but less depth.' },
    { heading: 'Industry and the sea', body: '**Sonar** finds the depth of the sea and locates fish and submarines. **Flaw detection** finds hidden cracks in metal from early echoes. **Ultrasonic cleaning** shakes dirt off delicate objects.' },
  ],
  formulas: [
    {
      name: 'Wavelength of ultrasound',
      expr: 'λ = v / f',
      vars: [
        { sym: 'λ', meaning: 'wavelength', unit: 'm' },
        { sym: 'v', meaning: 'speed of sound in the material', unit: 'm/s' },
        { sym: 'f', meaning: 'frequency (above 20 000 Hz for ultrasound)', unit: 'Hz' },
      ],
      note: 'Depth of a boundary from the echo time: d = v t / 2. In soft tissue v ≈ 1540 m/s.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'A longitudinal sound wave. Ultrasound is exactly this, but with millions of compressions every second — so the wavelength in tissue is under a millimetre.' },
  worked: {
    title: 'Depth of a boundary in the body',
    steps: ['Echo time t = 50 μs = 5.0 × 10⁻⁵ s', 'Total path = v t = 1540 × 5.0 × 10⁻⁵ = 0.077 m', 'Depth = half the path = 0.0385 m ≈ 3.9 cm', 'At 3.5 MHz, λ = 1540 / 3.5 × 10⁶ ≈ 0.44 mm'],
  },
  objectives: ['Define ultrasound and describe its medical and industrial uses', 'Calculate depths from echo times using d = vt / 2', 'Explain the roles of gel, frequency and wavelength in ultrasound imaging'],
  realWorld: 'Aircraft engineers scan wing spars and engine parts with ultrasound during maintenance, catching hidden cracks long before they could grow into failures.',
  questions: usQs.questions,
  review: ['Ultrasound: above about 20 000 Hz.', 'Partial reflection at each boundary; d = vt / 2.', 'Gel removes the reflecting air gap; ultrasound is non-ionising.', 'λ = v / f: higher frequency shows finer detail but reaches less deep.'],
};

export const wUltrasoundUz: LessonPack = {
  c: [
    ['Eshitishdan tashqaridagi tovush', '**Ultratovush** — taxminan **20 000 Hz** (20 kHz) dan yuqori tovush. Barcha tovushlar kabi u **boʻylama** bosim toʻlqini. Koʻrshapalaklar va delfinlar undan ovda foydalanadi; tibbiy skanerlar bir necha **megagers** chastotalardan foydalanadi.'],
    ['Chegaralardan aks-sado', 'Turli materiallar orasidagi har bir chegarada **impulsning bir qismi qaytadi**. Aks-sadoni vaqtlash chuqurlikni beradi: **d = v t / 2**, chunki impuls borib-qaytadi. Yumshoq toʻqimada **v ≈ 1540 m/s**, shuning uchun har bir santimetr taxminan 13 μs qoʻshadi.'],
    ['Tibbiy tasvirlash', '**Gel** deyarli hamma narsani qaytaradigan havo boʻshligʻini yoʻqotadi. Ultratovush **ionlashtirmaydi**, shuning uchun tugʻilmagan chaqaloqlarni tekshirish uchun xavfsiz va rentgen yomon koʻrsatadigan **yumshoq organlarning** chegarasini chizadi. Yuqoriroq chastota → qisqaroq toʻlqin uzunligi (**λ = v / f**) → maydaroq tafsilot, lekin kamroq chuqurlik.'],
    ['Sanoat va dengiz', '**Sonar** dengiz chuqurligini aniqlaydi, baliq va suv osti kemalarini topadi. **Nuqson aniqlash** erta aks-sadolardan metalldagi yashirin yoriqlarni topadi. **Ultratovushli tozalash** nozik buyumlardan kirni silkitib tushiradi.'],
  ],
  f: [{ n: 'Ultratovush toʻlqin uzunligi', v: ['toʻlqin uzunligi', 'materialdagi tovush tezligi', 'chastota (ultratovush uchun 20 000 Hz dan yuqori)'], note: 'Aks-sado vaqtidan chegara chuqurligi: d = v t / 2. Yumshoq toʻqimada v ≈ 1540 m/s.' }],
  cap: 'Boʻylama tovush toʻlqini. Ultratovush aynan shunday, lekin har soniyada millionlab siqilishlar bilan — shuning uchun toʻqimada toʻlqin uzunligi bir millimetrdan kichik.',
  w: { t: 'Tanadagi chegara chuqurligi', s: ['Aks-sado vaqti t = 50 μs = 5.0 × 10⁻⁵ s', 'Umumiy yoʻl = v t = 1540 × 5.0 × 10⁻⁵ = 0.077 m', 'Chuqurlik = yoʻlning yarmi = 0.0385 m ≈ 3.9 sm', '3.5 MHz da λ = 1540 / 3.5 × 10⁶ ≈ 0.44 mm'] },
  obj: ['Ultratovushni taʼriflash va uning tibbiy hamda sanoatdagi qoʻllanilishini tavsiflash', 'd = vt / 2 yordamida aks-sado vaqtlaridan chuqurliklarni hisoblash', 'Ultratovush tasvirlashda gel, chastota va toʻlqin uzunligining rolini tushuntirish'],
  rw: 'Samolyot muhandislari texnik xizmat paytida qanot lonjeronlari va dvigatel qismlarini ultratovush bilan tekshirib, yashirin yoriqlarni ular buzilishga aylanishidan ancha oldin aniqlaydi.',
  r: ['Ultratovush: taxminan 20 000 Hz dan yuqori.', 'Har bir chegarada qisman qaytish; d = vt / 2.', 'Gel qaytaruvchi havo boʻshligʻini yoʻqotadi; ultratovush ionlashtirmaydi.', 'λ = v / f: yuqoriroq chastota maydaroq tafsilot koʻrsatadi, lekin kamroq chuqurlikka yetadi.'],
  hk: 'Chaqaloq tugʻilishidan ancha oldin ota-onalar uning harakatini ekranda koʻra oladi — tanaga birorta yorugʻlik nuri yoki rentgen nuri kirmasdan. Tovush qanday qilib tasvir yaratadi?',
  tz: 'Keyingi safar: nima uchun oʻtib ketayotgan sirena ovozi balandligini oʻzgartiradi.',
  q: usQs.uz,
};

export const NEW_WAVES_4 = [
  { unitId: 'waves-u1', lesson: wIntensity, uz: wIntensityUz, title: 'Intensivlik va teskari kvadrat qonuni', tagline: 'Nima uchun toʻlqinlar tarqalgan sari kuchsizlanadi', prediction: { en: 'You move from 1 m to 3 m away from a campfire. Do you think the warmth you feel falls to a third, a sixth or a ninth?', uz: 'Gulxandan 1 m dan 3 m gacha uzoqlashasiz. Sizningcha, his qilgan iliqligingiz uchdan birga, oltidan birga yoki toʻqqizdan birga tushadimi?' } },
  { unitId: 'waves-u1', lesson: wWavefronts, uz: wWavefrontsUz, title: 'Toʻlqin frontlari va nurlar', tagline: 'Toʻlqin qayerga ketayotganini chizishning ikki usuli', prediction: { en: 'Ripples from a stone are circles. Do you think light from the Sun is still curved when it reaches Earth, or almost flat?', uz: 'Toshdan chiqqan toʻlqinchalar aylana shaklida. Sizningcha, Quyosh nuri Yerga yetib kelganda hali ham egrimi yoki deyarli yassimi?' } },
  { unitId: 'waves-u2', lesson: wUltrasound, uz: wUltrasoundUz, title: 'Ultratovush va sonar', tagline: 'Eshitib boʻlmaydigan tovush bilan koʻrish', prediction: { en: 'A scanner sends sound into the body and listens for echoes. How do you think it works out how deep each organ is?', uz: 'Skaner tanaga tovush yuborib, aks-sadolarni tinglaydi. Sizningcha, u har bir organ qanchalik chuqurlikda ekanini qanday aniqlaydi?' } },
];
