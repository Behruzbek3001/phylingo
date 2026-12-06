import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/**
 * v8 new lessons for Foundations (20 → 30). Each lesson keeps its English and Uzbek text together:
 * the lesson body here, its Uzbek pack below, and its 25 questions in a bilingual bank.
 */

const proportionQs = bank('f-proportion', [
  {
    t: 'mcq', a: 1, d: 1,
    en: { p: 'y is directly proportional to x. What happens to y when x is doubled?', o: ['It halves', 'It doubles', 'It stays the same', 'It increases by 2'], e: 'Direct proportion means y = kx: multiplying x by 2 multiplies y by 2.', h: 'y = kx. Multiply x by 2.' },
    uz: { p: 'y x ga toʻgʻri proporsional. x ikki baravar oshirilsa, y bilan nima boʻladi?', o: ['Ikki baravar kamayadi', 'Ikki baravar ortadi', 'Oʻzgarmaydi', '2 ga ortadi'], e: 'Toʻgʻri proporsionallik y = kx degani: x ni 2 ga koʻpaytirish y ni ham 2 ga koʻpaytiradi.', h: 'y = kx. x ni 2 ga koʻpaytiring.' },
  },
  {
    t: 'num', a: 3, u: 'cm', d: 2,
    en: { p: 'A spring stretches 1.5 cm for every 1 N of load (it obeys direct proportion). How far does it stretch with a 2 N load?', s: ['Extension ∝ load: x = k F with k = 1.5 cm/N', 'x = 1.5 cm/N × 2 N', 'x = 3 cm'], e: 'Doubling the load doubles the extension: 2 × 1.5 cm = 3 cm.', h: 'Multiply the extension per newton by the load.' },
    uz: { p: 'Prujina har 1 N yuk uchun 1.5 cm choʻziladi (toʻgʻri proporsionallikka boʻysunadi). 2 N yukda u qancha choʻziladi?', s: ['Choʻzilish ∝ yuk: x = k F, bunda k = 1.5 cm/N', 'x = 1.5 cm/N × 2 N', 'x = 3 cm'], e: 'Yukni ikki baravar oshirish choʻzilishni ikki baravar oshiradi: 2 × 1.5 cm = 3 cm.', h: 'Bir nyutonga toʻgʻri keladigan choʻzilishni yukka koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 2, d: 2,
    en: { p: 'Which graph shows that y is directly proportional to x?', o: ['A straight line that crosses the y-axis at 5', 'A curve that rises more and more steeply', 'A straight line through the origin', 'A horizontal straight line'], e: 'Direct proportion needs BOTH a straight line AND that it passes through (0, 0). A straight line with an intercept is linear but not proportional.', h: 'What is y when x = 0, if y = kx?', m: 'A straight line alone is not enough: y = 2x + 5 is linear, but doubling x does not double y.' },
    uz: { p: 'Qaysi grafik y ning x ga toʻgʻri proporsionalligini koʻrsatadi?', o: ['y oʻqini 5 da kesib oʻtuvchi toʻgʻri chiziq', 'Tobora tikroq koʻtariladigan egri chiziq', 'Koordinata boshidan oʻtuvchi toʻgʻri chiziq', 'Gorizontal toʻgʻri chiziq'], e: 'Toʻgʻri proporsionallik uchun IKKALASI kerak: toʻgʻri chiziq VA (0, 0) nuqtadan oʻtish. Kesishmali toʻgʻri chiziq chiziqli, lekin proporsional emas.', h: 'Agar y = kx boʻlsa, x = 0 da y nimaga teng?', m: 'Faqat toʻgʻri chiziq yetarli emas: y = 2x + 5 chiziqli, lekin x ni ikki baravar oshirish y ni ikki baravar oshirmaydi.' },
  },
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'y ∝ x. When x = 3, y = 12. What is the constant of proportionality k in y = kx?', s: ['k = y / x', 'k = 12 / 3', 'k = 4'], e: 'For direct proportion the ratio y / x is the same everywhere: 12 / 3 = 4.', h: 'Divide y by x.' },
    uz: { p: 'y ∝ x. x = 3 boʻlganda y = 12. y = kx dagi proporsionallik koeffitsiyenti k qancha?', s: ['k = y / x', 'k = 12 / 3', 'k = 4'], e: 'Toʻgʻri proporsionallikda y / x nisbati hamma joyda bir xil: 12 / 3 = 4.', h: 'y ni x ga boʻling.' },
  },
  {
    t: 'num', a: 28, u: '', d: 2,
    en: { p: 'y ∝ x, and y = 12 when x = 3. What is y when x = 7?', s: ['k = 12 / 3 = 4', 'y = k x = 4 × 7', 'y = 28'], e: 'Find k from the known pair, then use it: y = 4 × 7 = 28.', h: 'First find k = y / x.' },
    uz: { p: 'y ∝ x va x = 3 boʻlganda y = 12. x = 7 boʻlganda y qancha?', s: ['k = 12 / 3 = 4', 'y = k x = 4 × 7', 'y = 28'], e: 'Maʼlum juftlikdan k ni toping, soʻng undan foydalaning: y = 4 × 7 = 28.', h: 'Avval k = y / x ni toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'y is inversely proportional to x. What happens to y when x is tripled?', o: ['It becomes one third as big', 'It triples', 'It decreases by 3', 'It stays the same'], e: 'Inverse proportion means y = k / x: multiplying x by 3 divides y by 3.', h: 'y = k / x. Put 3x in place of x.', m: '"Decreases by 3" subtracts; inverse proportion divides.' },
    uz: { p: 'y x ga teskari proporsional. x uch baravar oshirilsa, y bilan nima boʻladi?', o: ['Uch baravar kichrayadi', 'Uch baravar ortadi', '3 ga kamayadi', 'Oʻzgarmaydi'], e: 'Teskari proporsionallik y = k / x degani: x ni 3 ga koʻpaytirish y ni 3 ga boʻladi.', h: 'y = k / x. x oʻrniga 3x ni qoʻying.', m: '"3 ga kamayadi" ayirish; teskari proporsionallik esa boʻlish.' },
  },
  {
    t: 'num', a: 30, u: 's', d: 2,
    en: { p: 'The time for a journey is inversely proportional to the speed. At 4 m/s it takes 60 s. How long does it take at 8 m/s?', s: ['t ∝ 1/v, so t × v is constant: 60 × 4 = 240', 't = 240 / 8', 't = 30 s'], e: 'Doubling the speed halves the time: 60 s → 30 s. Check: the product t × v stays 240 m, the distance.', h: 'For inverse proportion the product stays constant.' },
    uz: { p: 'Yoʻl vaqti tezlikka teskari proporsional. 4 m/s da u 60 s davom etadi. 8 m/s da qancha davom etadi?', s: ['t ∝ 1/v, demak t × v oʻzgarmas: 60 × 4 = 240', 't = 240 / 8', 't = 30 s'], e: 'Tezlikni ikki baravar oshirish vaqtni ikki baravar kamaytiradi: 60 s → 30 s. Tekshiruv: t × v koʻpaytma 240 m — masofaligicha qoladi.', h: 'Teskari proporsionallikda koʻpaytma oʻzgarmaydi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If y increases when x increases, y must be directly proportional to x.', e: 'Many relationships increase without being proportional, for example y = x² or y = 2x + 5. Proportional means the ratio y / x stays constant.', h: 'Check y = 2x + 5 with x = 1 and x = 2.' },
    uz: { p: 'Agar x ortganda y ham ortsa, y albatta x ga toʻgʻri proporsional.', e: 'Koʻp bogʻliqliklar proporsional boʻlmasa ham ortadi, masalan y = x² yoki y = 2x + 5. Proporsional degani y / x nisbati oʻzgarmasligi.', h: 'y = 2x + 5 ni x = 1 va x = 2 bilan tekshiring.' },
  },
  {
    t: 'mcq', a: 3, d: 3,
    en: { p: 'A table gives x = 1, 2, 4 and y = 5, 7, 11. Is y directly proportional to x?', o: ['Yes, because y increases with x', 'Yes, because the steps are equal', 'No, because y decreases', 'No: y / x is 5, 3.5, 2.75 — not constant (y = 2x + 3 has an intercept)'], e: 'For proportion y / x must be constant. Here it changes, because the line y = 2x + 3 does not pass through the origin.', h: 'Work out y / x for each pair.' },
    uz: { p: 'Jadvalda x = 1, 2, 4 va y = 5, 7, 11. y x ga toʻgʻri proporsionalmi?', o: ['Ha, chunki y x bilan ortadi', 'Ha, chunki qadamlar teng', 'Yoʻq, chunki y kamayadi', 'Yoʻq: y / x = 5, 3.5, 2.75 — oʻzgarmas emas (y = 2x + 3 ning kesishmasi bor)'], e: 'Proporsionallik uchun y / x oʻzgarmas boʻlishi kerak. Bu yerda u oʻzgaradi, chunki y = 2x + 3 chizigʻi koordinata boshidan oʻtmaydi.', h: 'Har bir juftlik uchun y / x ni hisoblang.' },
  },
  {
    t: 'num', a: 2.5, u: 'm/s', d: 2,
    en: { p: 'A distance–time graph is a straight line through the origin, passing through (4 s, 10 m). What is the speed?', s: ['The gradient of a distance–time graph is the speed', 'gradient = Δd / Δt = 10 m / 4 s', 'v = 2.5 m/s'], e: 'For a straight line through the origin the gradient is y / x at any point: 10 / 4 = 2.5 m/s.', h: 'Gradient = rise ÷ run.' },
    uz: { p: 'Masofa–vaqt grafigi koordinata boshidan oʻtuvchi va (4 s, 10 m) nuqtadan oʻtuvchi toʻgʻri chiziq. Tezlik qancha?', s: ['Masofa–vaqt grafigining qiyaligi — tezlik', 'qiyalik = Δd / Δt = 10 m / 4 s', 'v = 2.5 m/s'], e: 'Koordinata boshidan oʻtuvchi toʻgʻri chiziqda qiyalik istalgan nuqtada y / x ga teng: 10 / 4 = 2.5 m/s.', h: 'Qiyalik = koʻtarilish ÷ siljish.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each relationship to its type.', pairs: [['F = m a (fixed mass)', 'F ∝ a: direct proportion'], ['t = d / v (fixed distance)', 't ∝ 1/v: inverse proportion'], ['y = 3x + 2', 'Linear, but not proportional'], ['E = ½ m v² (fixed mass)', 'E ∝ v²: proportional to the square']], e: 'Spotting the form of a relationship tells you instantly how one quantity responds when another changes.', h: 'Look for a constant added on, a division, or a square.' },
    uz: { p: 'Har bir bogʻliqlikni turiga moslang.', pairs: [['F = m a (massa oʻzgarmas)', 'F ∝ a: toʻgʻri proporsionallik'], ['t = d / v (masofa oʻzgarmas)', 't ∝ 1/v: teskari proporsionallik'], ['y = 3x + 2', 'Chiziqli, lekin proporsional emas'], ['E = ½ m v² (massa oʻzgarmas)', 'E ∝ v²: kvadratga proporsional']], e: 'Bogʻliqlik shaklini aniqlash bir kattalik oʻzgarganda boshqasi qanday javob berishini darhol aytadi.', h: 'Qoʻshilgan oʻzgarmas, boʻlish yoki kvadratni qidiring.' },
  },
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'Kinetic energy is proportional to the square of the speed. By what factor does it increase when the speed doubles?', s: ['E ∝ v²', 'New E / old E = (2v)² / v² = 4', 'Factor = 4'], e: 'Squaring the factor of 2 gives 4: a car at twice the speed carries four times the kinetic energy.', h: 'Square the factor by which v changes.', m: 'Doubling is the answer for direct proportion, not for proportion to a square.' },
    uz: { p: 'Kinetik energiya tezlik kvadratiga proporsional. Tezlik ikki baravar oshganda u necha baravar ortadi?', s: ['E ∝ v²', 'Yangi E / eski E = (2v)² / v² = 4', 'Koʻpaytuvchi = 4'], e: '2 koʻpaytuvchining kvadrati 4: ikki baravar tezroq yurgan mashina toʻrt baravar koʻp kinetik energiyaga ega.', h: 'v oʻzgargan koʻpaytuvchini kvadratga oshiring.', m: 'Ikki baravar — toʻgʻri proporsionallik uchun javob, kvadratga proporsionallik uchun emas.' },
  },
  {
    t: 'num', a: 0.25, u: '', d: 3,
    en: { p: 'The brightness of a lamp seen from distance d falls as 1/d² (the inverse-square law). By what factor does the brightness change when you move twice as far away?', s: ['B ∝ 1/d²', 'New / old = 1/(2d)² ÷ 1/d² = 1/4', 'Factor = 0.25'], e: 'Twice the distance spreads the light over four times the area, so the brightness is a quarter: 0.25.', h: 'Square the distance factor, then take the reciprocal.' },
    uz: { p: 'd masofadan koʻrilgan chiroq yorugʻligi 1/d² kabi kamayadi (teskari kvadrat qonuni). Ikki baravar uzoqlashsangiz, yorugʻlik necha marta oʻzgaradi?', s: ['B ∝ 1/d²', 'Yangi / eski = 1/(2d)² ÷ 1/d² = 1/4', 'Koʻpaytuvchi = 0.25'], e: 'Ikki baravar masofa yorugʻlikni toʻrt baravar katta yuzaga yoyadi, demak yorugʻlik choragacha kamayadi: 0.25.', h: 'Masofa koʻpaytuvchisini kvadratga oshiring, soʻng teskarisini oling.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For two quantities in inverse proportion, their product stays constant.', e: 'y = k / x means x × y = k. For example, speed × time = distance stays the same for a fixed journey.', h: 'Multiply both sides of y = k / x by x.' },
    uz: { p: 'Teskari proporsional ikki kattalikning koʻpaytmasi oʻzgarmas qoladi.', e: 'y = k / x degani x × y = k. Masalan, belgilangan yoʻl uchun tezlik × vaqt = masofa oʻzgarmaydi.', h: 'y = k / x ning ikkala tomonini x ga koʻpaytiring.' },
  },
  {
    t: 'fill', a: 9, d: 2,
    en: { p: 'Complete the sentence.', sen: 'If y ∝ x² and x is tripled, y becomes ___ times bigger.', e: '3² = 9: proportion to a square multiplies by the factor squared.', h: 'Square the factor 3.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar y ∝ x² boʻlsa va x uch baravar oshirilsa, y ___ marta kattalashadi.', e: '3² = 9: kvadratga proporsionallik koʻpaytuvchining kvadratiga koʻpaytiradi.', h: '3 koʻpaytuvchisini kvadratga oshiring.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student checks whether extension is proportional to load. Which line contains the mistake?', lines: ['Loads: 1 N, 2 N, 3 N give extensions 2.0 cm, 4.0 cm, 6.0 cm', 'Extension ÷ load: 2.0, 2.0, 2.0 cm/N', 'The ratio is constant, so the graph will be a curve', 'Conclusion: extension ∝ load, with k = 2.0 cm/N'], e: 'A constant ratio gives a straight line through the origin, not a curve. Lines 1, 2 and 4 are right.', h: 'What shape of graph does y = kx give?' },
    uz: { p: 'Oʻquvchi choʻzilish yukka proporsionalmi, tekshiradi. Qaysi qatorda xato bor?', lines: ['1 N, 2 N, 3 N yuklar 2.0 cm, 4.0 cm, 6.0 cm choʻzilish beradi', 'Choʻzilish ÷ yuk: 2.0, 2.0, 2.0 cm/N', 'Nisbat oʻzgarmas, demak grafik egri chiziq boʻladi', 'Xulosa: choʻzilish ∝ yuk, k = 2.0 cm/N'], e: 'Oʻzgarmas nisbat egri chiziq emas, koordinata boshidan oʻtuvchi toʻgʻri chiziq beradi. 1, 2 va 4-qatorlar toʻgʻri.', h: 'y = kx grafigi qanday shaklda?' },
  },
  {
    t: 'mcq', a: 1, d: 3,
    en: { p: 'The gravitational force between two masses is proportional to 1/r². The distance is reduced to one third. What happens to the force?', o: ['It becomes 3 times bigger', 'It becomes 9 times bigger', 'It becomes one ninth', 'It becomes one third'], e: 'r → r/3 gives 1/(r/3)² = 9/r²: the force is 9 times bigger. Closer means stronger, and the square makes the effect large.', h: 'Replace r by r/3 in 1/r².' },
    uz: { p: 'Ikki massa orasidagi tortishish kuchi 1/r² ga proporsional. Masofa uchdan birgacha kamaytirildi. Kuch bilan nima boʻladi?', o: ['3 baravar ortadi', '9 baravar ortadi', 'Toʻqqizdan birga kamayadi', 'Uchdan birga kamayadi'], e: 'r → r/3 boʻlsa, 1/(r/3)² = 9/r²: kuch 9 baravar ortadi. Yaqinroq — kuchliroq, kvadrat esa taʼsirni kattalashtiradi.', h: '1/r² da r ni r/3 bilan almashtiring.' },
  },
  {
    t: 'num', a: 0.6, u: 'A', d: 3,
    en: { p: 'For a fixed resistor, current is directly proportional to voltage. It carries 0.20 A at 2.0 V. What current flows at 6.0 V?', s: ['I ∝ V, so I / V is constant: 0.20 / 2.0 = 0.10 A/V', 'I = 0.10 A/V × 6.0 V', 'I = 0.6 A'], e: 'Three times the voltage gives three times the current: 0.6 A.', h: 'By what factor did the voltage change?' },
    uz: { p: 'Oʻzgarmas rezistor uchun tok kuchlanishga toʻgʻri proporsional. 2.0 V da undan 0.20 A oʻtadi. 6.0 V da qancha tok oqadi?', s: ['I ∝ V, demak I / V oʻzgarmas: 0.20 / 2.0 = 0.10 A/V', 'I = 0.10 A/V × 6.0 V', 'I = 0.6 A'], e: 'Uch baravar kuchlanish uch baravar tok beradi: 0.6 A.', h: 'Kuchlanish necha baravar oʻzgardi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Order the steps for testing whether y is proportional to x from your measurements.', items: ['Measure y for at least five values of x', 'Plot y against x', 'Check the points lie close to a straight line', 'Check that the line passes through the origin (within uncertainty)', 'Find k as the gradient'], e: 'Straight AND through the origin means proportional; then the gradient gives the constant.', h: 'You need a graph before you can judge its shape.' },
    uz: { p: 'Oʻlchashlaringizdan y x ga proporsionalmi, tekshirish bosqichlarini tartiblang.', items: ['Kamida beshta x qiymati uchun y ni oʻlchash', 'y ni x ga nisbatan chizish', 'Nuqtalar toʻgʻri chiziqqa yaqin yotishini tekshirish', 'Chiziq koordinata boshidan oʻtishini tekshirish (noaniqlik doirasida)', 'k ni qiyalik sifatida topish'], e: 'Toʻgʻri chiziq VA koordinata boshidan oʻtish proporsionallikni bildiradi; soʻng qiyalik koeffitsiyentni beradi.', h: 'Shaklini baholashdan oldin grafik kerak.' },
  },
  {
    t: 'num', a: 2.4, u: 'N/cm', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: you hang slotted masses on a spring and record the load and extension: 1.2 N → 0.5 cm, 2.4 N → 1.0 cm, 3.6 N → 1.5 cm, 4.8 N → 2.0 cm. The points lie on a straight line through the origin. What is the gradient of load against extension, in N/cm?', s: ['Proportional: use any point, or the whole range', 'gradient = ΔF / Δx = (4.8 − 1.2) N / (2.0 − 0.5) cm', '= 3.6 / 1.5 = 2.4 N/cm'], e: 'The ratio F / x is 2.4 N/cm for every reading, confirming proportion. This gradient is the spring constant: 2.4 N stretches the spring by 1 cm.', h: 'Use the change in load divided by the change in extension.', m: 'Plotting extension against load instead gives 1/2.4 ≈ 0.42 cm/N — the reciprocal.' },
    uz: { p: 'Amaliy: prujinaga yukchalarni osib, yuk va choʻzilishni qayd etasiz: 1.2 N → 0.5 cm, 2.4 N → 1.0 cm, 3.6 N → 1.5 cm, 4.8 N → 2.0 cm. Nuqtalar koordinata boshidan oʻtuvchi toʻgʻri chiziqda yotadi. Yukning choʻzilishga nisbatan grafigi qiyaligi necha N/cm?', s: ['Proporsional: istalgan nuqta yoki butun oraliqdan foydalaning', 'qiyalik = ΔF / Δx = (4.8 − 1.2) N / (2.0 − 0.5) cm', '= 3.6 / 1.5 = 2.4 N/cm'], e: 'F / x nisbati har bir oʻlchash uchun 2.4 N/cm — bu proporsionallikni tasdiqlaydi. Bu qiyalik prujina bikrligi: 2.4 N prujinani 1 cm choʻzadi.', h: 'Yuk oʻzgarishini choʻzilish oʻzgarishiga boʻling.', m: 'Aksincha, choʻzilishni yukka nisbatan chizish 1/2.4 ≈ 0.42 cm/N beradi — teskari qiymat.' },
  },
  {
    t: 'mcq', a: 2, d: 3, practical: true,
    en: { p: 'Practical: a student’s best-fit line for extension against load is straight but crosses the extension axis at 0.3 cm. The ruler’s zero was 0.3 cm below the spring’s end. What should the student conclude?', o: ['The spring is not proportional, because of the intercept', 'The data are useless and must be thrown away', 'There is a zero error of 0.3 cm: subtract it, and extension is then proportional to load', 'The gradient is wrong because of the intercept'], e: 'A constant offset from a misplaced zero shifts every reading by the same amount, adding an intercept without changing the gradient. Correct the zero error and the line passes through the origin.', h: 'What does a constant offset do to every reading?' },
    uz: { p: 'Amaliy: oʻquvchining choʻzilish–yuk grafigidagi eng mos chiziq toʻgʻri, lekin choʻzilish oʻqini 0.3 cm da kesib oʻtadi. Chizgʻich noli prujina uchidan 0.3 cm pastda edi. Oʻquvchi qanday xulosa qilishi kerak?', o: ['Kesishma tufayli prujina proporsional emas', 'Maʼlumotlar yaroqsiz, ularni tashlab yuborish kerak', '0.3 cm lik nol xatoligi bor: uni ayirsa, choʻzilish yukka proporsional boʻladi', 'Kesishma tufayli qiyalik notoʻgʻri'], e: 'Notoʻgʻri joylashgan nol har bir oʻlchashni bir xil miqdorga siljitadi va qiyalikni oʻzgartirmay kesishma qoʻshadi. Nol xatoligini tuzatsa, chiziq koordinata boshidan oʻtadi.', h: 'Oʻzgarmas siljish har bir oʻlchashga nima qiladi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The symbol ∝ means "is proportional to".', e: 'Yes: y ∝ x reads "y is proportional to x" and means y = kx for some constant k.', h: 'It looks like a stretched alpha.' },
    uz: { p: '∝ belgisi "proporsional" degan maʼnoni anglatadi.', e: 'Ha: y ∝ x "y x ga proporsional" deb oʻqiladi va qandaydir oʻzgarmas k uchun y = kx degani.', h: 'U choʻzilgan alfaga oʻxshaydi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which graph would turn an inverse proportion y = k / x into a straight line through the origin?', o: ['y against 1/x', 'y against x', 'y against x²', '1/y against 1/x'], e: 'If y = k × (1/x), then plotting y against 1/x gives a straight line through the origin with gradient k.', h: 'Write y = k / x as y = k × (something).' },
    uz: { p: 'Qaysi grafik y = k / x teskari proporsionallikni koordinata boshidan oʻtuvchi toʻgʻri chiziqqa aylantiradi?', o: ['y ning 1/x ga nisbatan grafigi', 'y ning x ga nisbatan grafigi', 'y ning x² ga nisbatan grafigi', '1/y ning 1/x ga nisbatan grafigi'], e: 'Agar y = k × (1/x) boʻlsa, y ni 1/x ga nisbatan chizish qiyaligi k boʻlgan, koordinata boshidan oʻtuvchi toʻgʻri chiziq beradi.', h: 'y = k / x ni y = k × (nimadir) shaklida yozing.' },
  },
  {
    t: 'num', a: 50, u: 'Hz', d: 3,
    en: { p: 'For waves on one string the frequency is inversely proportional to the wavelength. A wave of wavelength 0.40 m has a frequency of 25 Hz. What is the frequency of a wave of wavelength 0.20 m on the same string?', s: ['f ∝ 1/λ, so f × λ is constant: 25 × 0.40 = 10 m/s (the wave speed)', 'f = 10 / 0.20', 'f = 50 Hz'], e: 'Halving the wavelength doubles the frequency. The constant product f λ is the wave speed, 10 m/s.', h: 'f × λ stays the same.' },
    uz: { p: 'Bitta tordagi toʻlqinlar uchun chastota toʻlqin uzunligiga teskari proporsional. Toʻlqin uzunligi 0.40 m boʻlgan toʻlqin chastotasi 25 Hz. Oʻsha tordagi toʻlqin uzunligi 0.20 m boʻlgan toʻlqin chastotasi qancha?', s: ['f ∝ 1/λ, demak f × λ oʻzgarmas: 25 × 0.40 = 10 m/s (toʻlqin tezligi)', 'f = 10 / 0.20', 'f = 50 Hz'], e: 'Toʻlqin uzunligini ikki baravar kamaytirish chastotani ikki baravar oshiradi. Oʻzgarmas koʻpaytma f λ — toʻlqin tezligi, 10 m/s.', h: 'f × λ oʻzgarmaydi.' },
  },
  {
    t: 'mcq', a: 3, d: 3,
    en: { p: 'A pendulum’s period T is proportional to √L. To double the period, by what factor must the length change?', o: ['× 2', '× √2', '× ½', '× 4'], e: 'T ∝ √L, so T² ∝ L. Doubling T multiplies T² by 4, so L must be 4 times longer.', h: 'Square both sides: T² ∝ L.' },
    uz: { p: 'Mayatnik davri T √L ga proporsional. Davrni ikki baravar oshirish uchun uzunlik necha baravar oʻzgarishi kerak?', o: ['× 2', '× √2', '× ½', '× 4'], e: 'T ∝ √L, demak T² ∝ L. T ni ikki baravar oshirish T² ni 4 ga koʻpaytiradi, demak L 4 baravar uzun boʻlishi kerak.', h: 'Ikkala tomonni kvadratga oshiring: T² ∝ L.' },
  },
]);

export const fProportion: Lesson = {
  id: 'f-proportion',
  title: 'Proportional Relationships',
  tagline: 'Double one thing and see what happens to the other',
  level: 2,
  hook: 'Double the speed of a car and its braking distance more than doubles. Why not just twice as far?',
  teaser: 'Next time: how a single graph can reveal which kind of proportion you are looking at.',
  concepts: [
    { heading: 'Direct proportion', body: 'Two quantities are **directly proportional** when one is a constant multiple of the other: **y = kx**, written y ∝ x. Double x and y doubles; halve x and y halves. The ratio **y / x = k** is the same for every pair of values.' },
    { heading: 'The graph test', body: 'A direct proportion gives a **straight line through the origin**, and its **gradient is k**. A straight line that misses the origin, such as y = 2x + 5, is **linear but not proportional**: doubling x does not double y.' },
    { heading: 'Inverse proportion', body: 'When y = k / x, y is **inversely proportional** to x: double x and y halves. The **product x × y stays constant**. For a fixed journey, time ∝ 1 / speed, because speed × time = distance does not change.' },
    { heading: 'Squares and inverse squares', body: 'Some laws use powers. Kinetic energy is **proportional to v²**: double the speed and the energy is four times bigger. Light and gravity follow an **inverse-square law**, ∝ 1/r²: twice as far gives a quarter of the effect.' },
  ],
  formulas: [
    {
      name: 'Direct proportion',
      expr: 'y = k · x',
      vars: [
        { sym: 'y', meaning: 'the quantity that responds', unit: 'any' },
        { sym: 'x', meaning: 'the quantity that is changed', unit: 'any' },
        { sym: 'k', meaning: 'the constant of proportionality: the gradient of the y–x graph', unit: 'unit of y ÷ unit of x' },
      ],
      note: 'Holds only when the y–x graph is a straight line through the origin. Find k from k = y / x for any pair of values.',
    },
    {
      name: 'Inverse proportion',
      expr: 'y = k / x',
      vars: [
        { sym: 'y', meaning: 'the quantity that responds', unit: 'any' },
        { sym: 'x', meaning: 'the quantity that is changed (not zero)', unit: 'any' },
        { sym: 'k', meaning: 'the constant product x · y', unit: 'unit of x × unit of y' },
      ],
      note: 'x must not be zero. Plot y against 1/x to get a straight line through the origin with gradient k.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Add load to the spring and watch the extension: equal steps of load give equal steps of stretch.' },
  worked: {
    title: 'Using a proportion to predict',
    steps: ['A spring stretches 2.0 cm under a 3.0 N load and obeys extension ∝ load', 'k = x / F = 2.0 cm / 3.0 N ≈ 0.667 cm/N', 'For 7.5 N: x = 0.667 cm/N × 7.5 N', 'x = 5.0 cm', 'Check by ratios: 7.5 N is 2.5 × 3.0 N, so the stretch is 2.5 × 2.0 cm = 5.0 cm'],
  },
  objectives: ['Recognise direct and inverse proportion from equations, tables and graphs', 'Find the constant of proportionality from data', 'Predict how a quantity changes when another is doubled, tripled or halved, including squares and inverse squares'],
  realWorld: 'Engineers size cables using proportion: a cable twice as thick has four times the cross-section, so it can carry about four times the load.',
  questions: proportionQs.questions,
  review: ['Direct proportion: y = kx, a straight line through the origin, y / x constant.', 'Linear with an intercept is not proportional.', 'Inverse proportion: y = k / x, the product x · y constant.', 'For y ∝ x², double x gives four times y; for y ∝ 1/x², double x gives a quarter.'],
};

export const fProportionUz: LessonPack = {
  c: [
    ['Toʻgʻri proporsionallik', 'Ikki kattalik, agar biri ikkinchisining oʻzgarmas karralisi boʻlsa, **toʻgʻri proporsional** boʻladi: **y = kx**, y ∝ x deb yoziladi. x ni ikki baravar oshirsangiz, y ham ikki baravar ortadi; x ni yarmiga kamaytirsangiz, y ham yarmiga kamayadi. **y / x = k** nisbati har bir juft qiymat uchun bir xil.'],
    ['Grafik sinovi', 'Toʻgʻri proporsionallik **koordinata boshidan oʻtuvchi toʻgʻri chiziq** beradi, uning **qiyaligi k** ga teng. y = 2x + 5 kabi koordinata boshidan oʻtmaydigan toʻgʻri chiziq **chiziqli, lekin proporsional emas**: x ni ikki baravar oshirish y ni ikki baravar oshirmaydi.'],
    ['Teskari proporsionallik', 'y = k / x boʻlganda y x ga **teskari proporsional**: x ni ikki baravar oshirsangiz, y ikki baravar kamayadi. **x × y koʻpaytma oʻzgarmaydi**. Belgilangan yoʻl uchun vaqt ∝ 1 / tezlik, chunki tezlik × vaqt = masofa oʻzgarmaydi.'],
    ['Kvadratlar va teskari kvadratlar', 'Baʼzi qonunlar darajalardan foydalanadi. Kinetik energiya **v² ga proporsional**: tezlikni ikki baravar oshirsangiz, energiya toʻrt baravar ortadi. Yorugʻlik va gravitatsiya **teskari kvadrat qonuniga** boʻysunadi, ∝ 1/r²: ikki baravar uzoqroqda taʼsir chorakka kamayadi.'],
  ],
  f: [
    { n: 'Toʻgʻri proporsionallik', v: ['javob beradigan kattalik', 'oʻzgartiriladigan kattalik', 'proporsionallik koeffitsiyenti: y–x grafigining qiyaligi'], note: 'Faqat y–x grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq boʻlganda oʻrinli. k ni istalgan juft qiymat uchun k = y / x dan toping.' },
    { n: 'Teskari proporsionallik', v: ['javob beradigan kattalik', 'oʻzgartiriladigan kattalik (nol emas)', 'oʻzgarmas koʻpaytma x · y'], note: 'x nolga teng boʻlmasligi kerak. Qiyaligi k boʻlgan, koordinata boshidan oʻtuvchi toʻgʻri chiziq olish uchun y ni 1/x ga nisbatan chizing.' },
  ],
  cap: 'Prujinaga yuk qoʻshib, choʻzilishni kuzating: yukning teng qadamlari choʻzilishning teng qadamlarini beradi.',
  w: { t: 'Proporsionallik yordamida bashorat qilish', s: ['Prujina 3.0 N yuk ostida 2.0 cm choʻziladi va choʻzilish ∝ yukka boʻysunadi', 'k = x / F = 2.0 cm / 3.0 N ≈ 0.667 cm/N', '7.5 N uchun: x = 0.667 cm/N × 7.5 N', 'x = 5.0 cm', 'Nisbatlar bilan tekshiruv: 7.5 N — bu 2.5 × 3.0 N, demak choʻzilish 2.5 × 2.0 cm = 5.0 cm'] },
  obj: ['Toʻgʻri va teskari proporsionallikni tenglamalar, jadvallar va grafiklardan aniqlash', 'Maʼlumotlardan proporsionallik koeffitsiyentini topish', 'Bir kattalik ikki, uch baravar oshirilganda yoki yarmiga kamaytirilganda boshqasi qanday oʻzgarishini, jumladan kvadrat va teskari kvadratlar uchun bashorat qilish'],
  rw: 'Muhandislar kabellarni proporsionallik yordamida tanlaydi: ikki baravar qalinroq kabelning kesim yuzasi toʻrt baravar katta, shuning uchun u taxminan toʻrt baravar koʻp yuk koʻtara oladi.',
  r: ['Toʻgʻri proporsionallik: y = kx, koordinata boshidan oʻtuvchi toʻgʻri chiziq, y / x oʻzgarmas.', 'Kesishmali chiziqli bogʻliqlik proporsional emas.', 'Teskari proporsionallik: y = k / x, x · y koʻpaytma oʻzgarmas.', 'y ∝ x² uchun x ikki baravar — y toʻrt baravar; y ∝ 1/x² uchun x ikki baravar — y chorak.'],
  hk: 'Mashina tezligini ikki baravar oshirsangiz, tormozlash masofasi ikki baravardan koʻproq ortadi. Nega shunchaki ikki baravar emas?',
  tz: 'Keyingi safar: bitta grafik qaysi turdagi proporsionallikni koʻrayotganingizni qanday ochib berishi.',
  q: proportionQs.uz,
};

/** New Foundations lessons, in order, with the unit they join. */
export const NEW_FOUNDATIONS = [{ unitId: 'foundations-u5', lesson: fProportion, uz: fProportionUz, title: 'Proporsional bogʻliqliklar', tagline: 'Bir narsani ikki baravar oshiring va ikkinchisiga nima boʻlishini koʻring', prediction: { en: 'If you hang twice the load on a spring, what do you think happens to how far it stretches?', uz: 'Prujinaga ikki baravar koʻp yuk ossangiz, u qancha choʻzilishi bilan nima boʻladi deb oʻylaysiz?' } }];
