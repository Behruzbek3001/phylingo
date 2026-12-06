import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 2: graphs of SHM and maximum speed and acceleration (unit “Oscillations”); transverse and longitudinal waves (unit “Wave Basics”). */

// ─────────────────────────────── Graphs of SHM ───────────────────────────────

const graphQs = bank('w-shm-graphs', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What shape is the displacement–time graph of a simple harmonic oscillator?', o: ['A sine or cosine curve', 'A straight line', 'A parabola', 'A square wave'], e: 'SHM traces a smooth, repeating wave shape: x = A cos(2πft) if it starts at the amplitude.', h: 'Smooth and repeating.' },
    uz: { p: 'Oddiy garmonik ossillyatorning siljish–vaqt grafigi qanday shaklda?', o: ['Sinus yoki kosinus egri chizigʻi', 'Toʻgʻri chiziq', 'Parabola', 'Kvadrat toʻlqin'], e: 'Garmonik tebranish silliq, takrorlanuvchi toʻlqin shaklini chizadi: agar amplitudadan boshlasa, x = A cos(2πft).', h: 'Silliq va takrorlanuvchi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How do you read the period from a displacement–time graph?', o: ['Measure the time from one peak to the next', 'Measure the height of a peak', 'Measure the time from a peak to the next zero', 'Count the peaks'], e: 'One full cycle takes one period, so peak to peak (or any point to the next matching point) is T.', h: 'One complete cycle.' },
    uz: { p: 'Siljish–vaqt grafigidan davr qanday oʻqiladi?', o: ['Bir choʻqqidan keyingisigacha boʻlgan vaqtni oʻlchab', 'Choʻqqi balandligini oʻlchab', 'Choʻqqidan keyingi nolgacha boʻlgan vaqtni oʻlchab', 'Choʻqqilarni sanab'], e: 'Bitta toʻliq sikl bitta davr oladi, shuning uchun choʻqqidan choʻqqigacha (yoki istalgan nuqtadan keyingi mos nuqtagacha) — T.', h: 'Bitta toʻliq sikl.' },
  },
  // 3
  {
    t: 'num', a: 1.25, u: 'Hz', d: 1,
    en: { p: 'A displacement–time graph shows peaks every 0.80 s. What is the frequency?', s: ['T = 0.80 s', 'f = 1 / T = 1 / 0.80', 'f = 1.25 Hz'], e: 'The frequency is the number of cycles per second: 1.25 cycles each second.', h: 'f = 1 / T.' },
    uz: { p: 'Siljish–vaqt grafigida choʻqqilar har 0.80 s da takrorlanadi. Chastota qancha?', s: ['T = 0.80 s', 'f = 1 / T = 1 / 0.80', 'f = 1.25 Hz'], e: 'Chastota — soniyadagi sikllar soni: har soniyada 1.25 sikl.', h: 'f = 1 / T.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The amplitude is the height of a peak measured from the equilibrium line, not from the lowest point.', e: 'True. The amplitude is the maximum displacement from equilibrium. Peak-to-trough is twice the amplitude.', h: 'Measured from the middle.' },
    uz: { p: 'Amplituda — eng past nuqtadan emas, muvozanat chizigʻidan oʻlchangan choʻqqi balandligi.', e: 'Toʻgʻri. Amplituda — muvozanatdan eng katta siljish. Choʻqqidan chuqurgacha amplitudaning ikki baravari.', h: 'Oʻrtadan oʻlchanadi.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On the displacement–time graph, where is the velocity of the oscillator zero?', o: ['At the peaks and troughs, where the graph is flat', 'Where the graph crosses zero', 'Everywhere', 'Nowhere'], e: 'Velocity is the gradient of the displacement–time graph. At the peaks and troughs the gradient is zero: the turning points.', h: 'Velocity = gradient.' },
    uz: { p: 'Siljish–vaqt grafigida ossillyator tezligi qayerda nol?', o: ['Choʻqqilar va chuqurlarda, grafik yassi boʻlgan joyda', 'Grafik nolni kesib oʻtgan joyda', 'Hamma joyda', 'Hech qayerda'], e: 'Tezlik — siljish–vaqt grafigining qiyaligi. Choʻqqilar va chuqurlarda qiyalik nol: burilish nuqtalari.', h: 'Tezlik = qiyalik.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where on the displacement–time graph is the speed greatest?', o: ['Where the graph crosses the equilibrium line, because it is steepest there', 'At the peaks', 'At the troughs', 'Where the displacement is half the amplitude'], e: 'The curve is steepest as it passes through zero displacement: the oscillator moves fastest through equilibrium.', h: 'Steepest part of the curve.' },
    uz: { p: 'Siljish–vaqt grafigining qayerida tezlik eng katta?', o: ['Grafik muvozanat chizigʻini kesib oʻtgan joyda, chunki u yerda u eng tik', 'Choʻqqilarda', 'Chuqurlarda', 'Siljish amplitudaning yarmi boʻlgan joyda'], e: 'Egri chiziq nol siljishdan oʻtayotganda eng tik: ossillyator muvozanatdan eng tez oʻtadi.', h: 'Egri chiziqning eng tik qismi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the acceleration–time graph of SHM compare with the displacement–time graph?', o: ['It is the same shape but upside down: acceleration is always opposite to displacement', 'It is identical', 'It is a straight line', 'It is a quarter of a cycle ahead and the same way up'], e: 'a = −ω²x: where x is most positive, a is most negative. The two graphs are in antiphase.', h: 'a = −ω²x.' },
    uz: { p: 'Garmonik tebranishning tezlanish–vaqt grafigi siljish–vaqt grafigiga nisbatan qanday?', o: ['Shakli bir xil, lekin teskari: tezlanish doim siljishga qarama-qarshi', 'U bir xil', 'U toʻgʻri chiziq', 'U chorak sikl oldinda va xuddi shunday yoʻnalgan'], e: 'a = −ω²x: x eng katta musbat boʻlgan joyda a eng katta manfiy. Ikki grafik qarama-qarshi fazada.', h: 'a = −ω²x.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'An oscillator starts at x = +A at t = 0. Match each time with its displacement.', pairs: [['t = 0', '+A'], ['t = T/4', '0'], ['t = T/2', '−A'], ['t = 3T/4', '0 (again)']], e: 'x = A cos(2πt/T): a cosine curve that starts at its peak, crosses zero at a quarter period and reaches −A at half a period.', h: 'Follow a cosine curve.' },
    uz: { p: 'Ossillyator t = 0 da x = +A dan boshlaydi. Har bir vaqtni uning siljishi bilan moslang.', pairs: [['t = 0', '+A'], ['t = T/4', '0'], ['t = T/2', '−A'], ['t = 3T/4', '0 (yana)']], e: 'x = A cos(2πt/T): choʻqqisidan boshlanadigan, chorak davrda nolni kesib oʻtadigan va yarim davrda −A ga yetadigan kosinus egri chizigʻi.', h: 'Kosinus egri chizigʻiga ergashing.' },
  },
  // 9
  {
    t: 'num', a: 2.83, u: 'cm', d: 3, tol: 0.02,
    en: { p: 'An oscillator with amplitude 4.0 cm and period 0.80 s is released from x = +4.0 cm at t = 0. What is its displacement at t = 0.10 s?', s: ['x = A cos(2πt / T) = 4.0 cos(2π × 0.10 / 0.80)', '= 4.0 cos(45°) = 4.0 × 0.707', 'x ≈ 2.83 cm'], e: 'An eighth of a period after release, the oscillator has moved only about 30% of the way to the centre — it starts slowly.', h: 'Work out the phase angle 2πt/T in degrees: 360° × t/T.' },
    uz: { p: 'Amplitudasi 4.0 sm va davri 0.80 s boʻlgan ossillyator t = 0 da x = +4.0 sm dan qoʻyib yuboriladi. t = 0.10 s da uning siljishi qancha?', s: ['x = A cos(2πt / T) = 4.0 cos(2π × 0.10 / 0.80)', '= 4.0 cos(45°) = 4.0 × 0.707', 'x ≈ 2.83 sm'], e: 'Qoʻyib yuborilgandan davrning sakkizdan bir qismi oʻtgach, ossillyator markazga yoʻlning atigi taxminan 30% ini bosib oʻtgan — u sekin boshlaydi.', h: 'Faza burchagini 2πt/T darajalarda hisoblang: 360° × t/T.' },
  },
  // 10
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The velocity–time graph of SHM is a quarter of a cycle out of step with the displacement–time graph.', e: 'True. Velocity peaks when displacement is zero, and is zero when displacement peaks: a 90° phase difference.', h: 'Compare where each is zero.' },
    uz: { p: 'Garmonik tebranishning tezlik–vaqt grafigi siljish–vaqt grafigidan chorak sikl farq qiladi.', e: 'Toʻgʻri. Tezlik siljish nol boʻlganda choʻqqiga chiqadi va siljish choʻqqida boʻlganda nol boʻladi: 90° faza farqi.', h: 'Har biri qayerda nolga teng ekanini solishtiring.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'A mass on a spring is pulled down to −A and released at t = 0. Put its positions in time order over one cycle.', items: ['At −A, momentarily at rest', 'Passing through equilibrium, moving up at top speed', 'At +A, momentarily at rest', 'Passing through equilibrium, moving down at top speed', 'Back at −A'], e: 'Each quarter of a period takes the mass from a turning point to the centre or back.', h: 'Start at the bottom.' },
    uz: { p: 'Prujinadagi massa −A gacha pastga tortilib, t = 0 da qoʻyib yuboriladi. Bir sikl davomidagi holatlarini vaqt tartibida joylashtiring.', items: ['−A da, bir lahzaga tinch', 'Muvozanatdan oʻtmoqda, eng katta tezlikda yuqoriga harakatlanmoqda', '+A da, bir lahzaga tinch', 'Muvozanatdan oʻtmoqda, eng katta tezlikda pastga harakatlanmoqda', 'Yana −A da'], e: 'Davrning har bir choragi massani burilish nuqtasidan markazga yoki aksincha olib boradi.', h: 'Pastdan boshlang.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student reads a displacement–time graph with peaks at +3 cm and troughs at −3 cm, repeating every 2.0 s. Which line is wrong?', lines: ['Amplitude = 3 cm', 'Period = 2.0 s', 'Frequency = 2.0 Hz', 'The speed is greatest where the curve crosses x = 0'], e: 'f = 1 / T = 1 / 2.0 = 0.5 Hz. The student confused the period with the frequency.', h: 'f = 1 / T.' },
    uz: { p: 'Oʻquvchi choʻqqilari +3 sm da, chuqurlari −3 sm da boʻlgan va har 2.0 s da takrorlanadigan siljish–vaqt grafigini oʻqiydi. Qaysi qator notoʻgʻri?', lines: ['Amplituda = 3 sm', 'Davr = 2.0 s', 'Chastota = 2.0 Hz', 'Tezlik egri chiziq x = 0 ni kesib oʻtgan joyda eng katta'], e: 'f = 1 / T = 1 / 2.0 = 0.5 Hz. Oʻquvchi davrni chastota bilan adashtirgan.', h: 'f = 1 / T.' },
  },
  // 13
  {
    t: 'fill', a: 0.2, u: 's', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An oscillator with a period of 0.80 s takes ___ s to go from a turning point to the equilibrium position.', e: 'A quarter of a period: 0.80 / 4 = 0.20 s.', h: 'Turning point to centre is a quarter cycle.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Davri 0.80 s boʻlgan ossillyator burilish nuqtasidan muvozanat holatiga ___ s da yetadi.', e: 'Davrning choragi: 0.80 / 4 = 0.20 s.', h: 'Burilish nuqtasidan markazgacha — chorak sikl.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'If an oscillator starts at equilibrium and moves upwards at t = 0, which equation describes its displacement?', o: ['x = A sin(2πft)', 'x = A cos(2πft)', 'x = A', 'x = 2πft'], e: 'A sine curve starts at zero and rises; a cosine starts at its peak. The choice just reflects where the oscillation starts.', h: 'Which starts at zero?' },
    uz: { p: 'Agar ossillyator t = 0 da muvozanatdan boshlab yuqoriga harakatlansa, uning siljishini qaysi tenglama tavsiflaydi?', o: ['x = A sin(2πft)', 'x = A cos(2πft)', 'x = A', 'x = 2πft'], e: 'Sinus egri chizigʻi noldan boshlanib koʻtariladi; kosinus esa choʻqqisidan boshlanadi. Tanlov faqat tebranish qayerdan boshlanishini aks ettiradi.', h: 'Qaysi biri noldan boshlanadi?' },
  },
  // 15
  {
    t: 'num', a: 5, u: 'cm', d: 2,
    en: { p: 'A displacement–time graph shows the distance between a peak and the next trough as 10 cm. What is the amplitude?', s: ['Peak to trough = 2A', 'A = 10 / 2', 'A = 5 cm'], e: 'The amplitude is measured from the centre line, so it is half the peak-to-trough distance.', h: 'Peak to trough is two amplitudes.' },
    uz: { p: 'Siljish–vaqt grafigida choʻqqi va keyingi chuqur orasidagi masofa 10 sm. Amplituda qancha?', s: ['Choʻqqidan chuqurgacha = 2A', 'A = 10 / 2', 'A = 5 sm'], e: 'Amplituda markaziy chiziqdan oʻlchanadi, shuning uchun u choʻqqidan chuqurgacha masofaning yarmi.', h: 'Choʻqqidan chuqurgacha — ikki amplituda.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'On an acceleration–time graph of SHM, the acceleration is greatest when the oscillator passes through equilibrium.', e: 'False. At equilibrium x = 0, so a = −ω²x = 0. The acceleration is greatest at the turning points, where the restoring force is biggest.', h: 'a = −ω²x.' },
    uz: { p: 'Garmonik tebranishning tezlanish–vaqt grafigida tezlanish ossillyator muvozanatdan oʻtayotganda eng katta.', e: 'Notoʻgʻri. Muvozanatda x = 0, demak a = −ω²x = 0. Tezlanish tiklovchi kuch eng katta boʻlgan burilish nuqtalarida eng katta.', h: 'a = −ω²x.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Two identical pendulums are released at the same moment, one from the left and one from the right. How do their displacement–time graphs compare?', o: ['Same amplitude and period, but one is upside down relative to the other (180° out of phase)', 'Identical', 'Different periods', 'One has twice the amplitude'], e: 'They move in exactly opposite directions at all times: antiphase.', h: 'Mirror images in time.' },
    uz: { p: 'Ikki bir xil mayatnik bir vaqtda, biri chapdan, biri oʻngdan qoʻyib yuboriladi. Ularning siljish–vaqt grafiklari qanday farq qiladi?', o: ['Amplituda va davr bir xil, lekin biri ikkinchisiga nisbatan teskari (180° faza farqi)', 'Bir xil', 'Davrlari har xil', 'Birining amplitudasi ikki baravar katta'], e: 'Ular doim aynan qarama-qarshi yoʻnalishlarda harakatlanadi: qarama-qarshi fazada.', h: 'Vaqt boʻyicha koʻzgu tasvirlari.' },
  },
  // 18
  {
    t: 'num', a: 90, u: '°', d: 2,
    en: { p: 'Graph B reaches its peaks a quarter of a period after graph A. What is the phase difference between them?', s: ['Phase difference = (Δt / T) × 360°', '= ¼ × 360°', '= 90°'], e: 'A quarter-cycle lag is a 90° phase difference — like velocity and displacement in SHM.', h: 'A whole cycle is 360°.' },
    uz: { p: 'B grafigi oʻz choʻqqilariga A grafigidan davrning choragi keyin yetadi. Ular orasidagi faza farqi qancha?', s: ['Faza farqi = (Δt / T) × 360°', '= ¼ × 360°', '= 90°'], e: 'Chorak sikl kechikish — 90° faza farqi, xuddi garmonik tebranishdagi tezlik va siljish kabi.', h: 'Bitta toʻliq sikl — 360°.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the gradient of a velocity–time graph of an oscillator give?', o: ['Its acceleration', 'Its displacement', 'Its period', 'Its energy'], e: 'Acceleration is the rate of change of velocity, just as in any motion graph.', h: 'Rate of change of velocity.' },
    uz: { p: 'Ossillyatorning tezlik–vaqt grafigi qiyaligi nimani beradi?', o: ['Uning tezlanishini', 'Uning siljishini', 'Uning davrini', 'Uning energiyasini'], e: 'Tezlanish — tezlikning oʻzgarish sur’ati, xuddi har qanday harakat grafigidagi kabi.', h: 'Tezlikning oʻzgarish surʼati.' },
  },
  // 20
  {
    t: 'num', a: 0.5, u: 's', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a motion sensor under a bouncing mass–spring system plots displacement against time. You count 10 complete peaks between t = 0.30 s and t = 5.30 s. What is the period?', s: ['10 cycles take 5.30 − 0.30 = 5.00 s', 'T = 5.00 / 10', 'T = 0.5 s'], e: 'Timing many cycles on the graph and dividing reduces the effect of uncertainty in reading each peak.', h: 'Total time ÷ number of cycles.' },
    uz: { p: 'Amaliy: sakrayotgan massa–prujina tizimi ostidagi harakat sensori siljishni vaqtga qarab chizadi. t = 0.30 s va t = 5.30 s orasida 10 ta toʻliq choʻqqi sanaysiz. Davr qancha?', s: ['10 sikl 5.30 − 0.30 = 5.00 s oladi', 'T = 5.00 / 10', 'T = 0.5 s'], e: 'Grafikda koʻp sikllarni vaqtlab, boʻlish har bir choʻqqini oʻqishdagi noaniqlik taʼsirini kamaytiradi.', h: 'Umumiy vaqt ÷ sikllar soni.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: on your motion-sensor graph, the peaks get slowly lower while the period stays the same. What does this tell you?', o: ['The oscillation is lightly damped', 'The spring is getting stiffer', 'The sensor is moving', 'The mass is increasing'], e: 'A shrinking amplitude with a constant period is the signature of light damping.', h: 'What reduces amplitude but not period?' },
    uz: { p: 'Amaliy: harakat sensori grafigingizda choʻqqilar asta-sekin pasayadi, davr esa bir xil qoladi. Bu nimani bildiradi?', o: ['Tebranish kuchsiz soʻnmoqda', 'Prujina qattiqlashmoqda', 'Sensor harakatlanmoqda', 'Massa ortmoqda'], e: 'Oʻzgarmas davr bilan kichrayayotgan amplituda — kuchsiz soʻnishning belgisi.', h: 'Nima amplitudani kamaytiradi, lekin davrni emas?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A displacement–time graph of SHM repeats itself exactly every period (if there is no damping).', e: 'True. That repetition is what makes the motion periodic.', h: 'Periodic motion.' },
    uz: { p: 'Garmonik tebranishning siljish–vaqt grafigi har davrda aynan takrorlanadi (soʻnish boʻlmasa).', e: 'Toʻgʻri. Aynan shu takrorlanish harakatni davriy qiladi.', h: 'Davriy harakat.' },
  },
  // 23
  {
    t: 'num', a: 0, u: 'cm', d: 2,
    en: { p: 'An oscillator released from x = +6 cm has a period of 2.0 s. Where is it at t = 0.50 s?', s: ['0.50 s is a quarter of the 2.0 s period', 'After a quarter period it reaches equilibrium', 'x = 0 cm'], e: 'A quarter cycle after leaving a turning point, an oscillator passes through the centre at full speed.', h: 'What fraction of a period is 0.50 s?' },
    uz: { p: '+6 sm dan qoʻyib yuborilgan ossillyatorning davri 2.0 s. t = 0.50 s da u qayerda?', s: ['0.50 s — 2.0 s davrning choragi', 'Chorak davrdan keyin u muvozanatga yetadi', 'x = 0 sm'], e: 'Burilish nuqtasidan chiqqandan chorak sikl oʻtgach, ossillyator markazdan toʻliq tezlikda oʻtadi.', h: '0.50 s davrning qancha qismi?' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'On a displacement–time graph of an oscillator, what does the horizontal line through the middle represent?', o: ['The equilibrium position, x = 0', 'The maximum speed', 'The amplitude', 'The time of release'], e: 'The oscillation is centred on its equilibrium position; displacements are measured from it.', h: 'Where would it rest?' },
    uz: { p: 'Ossillyatorning siljish–vaqt grafigida oʻrtadan oʻtgan gorizontal chiziq nimani ifodalaydi?', o: ['Muvozanat holatini, x = 0', 'Eng katta tezlikni', 'Amplitudani', 'Qoʻyib yuborilgan vaqtni'], e: 'Tebranish muvozanat holati atrofida markazlashgan; siljishlar undan oʻlchanadi.', h: 'U qayerda tinch turardi?' },
  },
  // 25
  {
    t: 'num', a: 0.25, u: 's', d: 3,
    en: { p: 'Graph B lags graph A by a phase of 90°. Both have a period of 1.0 s. What time interval separates matching points on them?', s: ['Δt = (phase / 360°) × T', '= (90 / 360) × 1.0', '= 0.25 s'], e: 'A 90° lag in a 1.0 s cycle is a quarter of a second.', h: 'Convert the phase into a fraction of a period.' },
    uz: { p: 'B grafigi A grafigidan 90° fazaga kechikadi. Ikkalasining davri 1.0 s. Ulardagi mos nuqtalarni qanday vaqt oraligʻi ajratib turadi?', s: ['Δt = (faza / 360°) × T', '= (90 / 360) × 1.0', '= 0.25 s'], e: '1.0 s lik sikldagi 90° kechikish — chorak soniya.', h: 'Fazani davrning ulushiga aylantiring.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two oscillators have the same period, but one has twice the amplitude. How do their displacement–time graphs differ?', o: ['One curve is twice as tall, but the peaks occur at the same times', 'One curve repeats twice as often', 'They are identical', 'One is a straight line'], e: 'Amplitude changes the height of the curve, not its timing; the period sets the spacing of the peaks.', h: 'Height versus spacing.' },
    uz: { p: 'Ikki ossillyatorning davri bir xil, lekin birining amplitudasi ikki baravar katta. Ularning siljish–vaqt grafiklari qanday farq qiladi?', o: ['Bir egri chiziq ikki baravar baland, lekin choʻqqilar bir xil vaqtlarda', 'Bir egri chiziq ikki baravar tez-tez takrorlanadi', 'Ular bir xil', 'Biri toʻgʻri chiziq'], e: 'Amplituda egri chiziq balandligini oʻzgartiradi, vaqtini emas; davr choʻqqilar oraligʻini belgilaydi.', h: 'Balandlik va oraliq.' },
  },
]);

export const wShmGraphs: Lesson = {
  id: 'w-shm-graphs',
  title: 'Graphs of Simple Harmonic Motion',
  tagline: 'Displacement, velocity and acceleration in one picture',
  level: 2,
  hook: 'A motion sensor under a bouncing spring draws a perfect wave on the screen. What can you read from that curve — and how do its speed and acceleration curves fit with it?',
  teaser: 'Next time: how fast and how hard an oscillator moves at its extremes.',
  concepts: [
    { heading: 'A wave-shaped graph', body: 'The displacement–time graph of SHM is a **sine or cosine curve**. Released from x = +A at t = 0: **x = A cos(2πft)**. Starting from equilibrium instead gives a sine curve. Read the **amplitude** as the height of a peak from the centre line and the **period** from peak to peak.' },
    { heading: 'Velocity from the gradient', body: 'Velocity is the **gradient** of the displacement–time graph. It is **zero at the peaks and troughs** (turning points) and **greatest where the curve crosses zero**. The velocity graph is a quarter of a cycle (**90°**) out of step with displacement.' },
    { heading: 'Acceleration opposite to displacement', body: 'Since **a = −ω²x**, the acceleration–time graph is the displacement graph **upside down** (antiphase): biggest acceleration at the turning points, zero acceleration at equilibrium.' },
    { heading: 'Phase', body: 'A time shift Δt between two graphs is a phase difference of **(Δt / T) × 360°**. A quarter-period shift is 90°; half a period is 180°, when two oscillators move in opposite directions.' },
  ],
  formulas: [
    {
      name: 'Displacement in SHM',
      expr: 'x = A cos(2πft)',
      vars: [
        { sym: 'x', meaning: 'displacement from equilibrium', unit: 'm' },
        { sym: 'A', meaning: 'amplitude', unit: 'm' },
        { sym: 'f', meaning: 'frequency', unit: 'Hz' },
        { sym: 't', meaning: 'time since release from x = +A', unit: 's' },
      ],
      note: 'If the motion starts at equilibrium, use x = A sin(2πft) instead.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'oscillate' }, caption: 'Pull the mass and let it go. Plot its height against time and you get the sine-shaped graph of SHM.' },
  worked: {
    title: 'Reading a motion-sensor trace',
    steps: ['Peaks at +4.0 cm, troughs at −4.0 cm: A = 4.0 cm', '10 peaks in 8.0 s: T = 0.80 s, f = 1.25 Hz', 'At t = 0.10 s after release: x = 4.0 cos(45°) ≈ 2.8 cm', 'Velocity is zero at each peak; acceleration is greatest there, pointing back to the centre'],
  },
  objectives: ['Read amplitude, period and frequency from a displacement–time graph', 'Relate the velocity and acceleration graphs to the displacement graph', 'Use x = A cos(2πft) and express time shifts as phase differences'],
  realWorld: 'Seismographs, heart monitors and audio editors all display oscillations as displacement–time graphs; engineers read amplitude, period and phase straight from the screen.',
  questions: graphQs.questions,
  review: ['Displacement–time graph: a sine or cosine curve.', 'Velocity is the gradient: zero at turning points, maximum at x = 0.', 'Acceleration is opposite to displacement (antiphase).', 'Phase difference = (Δt / T) × 360°.'],
};

export const wShmGraphsUz: LessonPack = {
  c: [
    ['Toʻlqin shaklidagi grafik', 'Garmonik tebranishning siljish–vaqt grafigi — **sinus yoki kosinus egri chizigʻi**. t = 0 da x = +A dan qoʻyib yuborilsa: **x = A cos(2πft)**. Muvozanatdan boshlansa, sinus egri chizigʻi chiqadi. **Amplituda**ni markaziy chiziqdan choʻqqi balandligi sifatida, **davr**ni esa choʻqqidan choʻqqigacha oʻqing.'],
    ['Qiyalikdan tezlik', 'Tezlik — siljish–vaqt grafigining **qiyaligi**. U **choʻqqilar va chuqurlarda nol** (burilish nuqtalari) va **egri chiziq nolni kesib oʻtgan joyda eng katta**. Tezlik grafigi siljishdan chorak sikl (**90°**) farq qiladi.'],
    ['Siljishga qarama-qarshi tezlanish', '**a = −ω²x** boʻlgani uchun tezlanish–vaqt grafigi siljish grafigining **teskari**si (qarama-qarshi fazada): burilish nuqtalarida eng katta tezlanish, muvozanatda nol tezlanish.'],
    ['Faza', 'Ikki grafik orasidagi Δt vaqt siljishi **(Δt / T) × 360°** faza farqiga teng. Chorak davr siljish — 90°; yarim davr — 180°, bunda ikki ossillyator qarama-qarshi yoʻnalishlarda harakatlanadi.'],
  ],
  f: [{ n: 'Garmonik tebranishda siljish', v: ['muvozanatdan siljish', 'amplituda', 'chastota', 'x = +A dan qoʻyib yuborilgandan beri oʻtgan vaqt'], note: 'Agar harakat muvozanatdan boshlansa, buning oʻrniga x = A sin(2πft) dan foydalaning.' }],
  cap: 'Massani tortib qoʻyib yuboring. Uning balandligini vaqtga qarab chizing — garmonik tebranishning sinus shaklidagi grafigi chiqadi.',
  w: { t: 'Harakat sensori izini oʻqish', s: ['Choʻqqilar +4.0 sm da, chuqurlar −4.0 sm da: A = 4.0 sm', '8.0 s da 10 ta choʻqqi: T = 0.80 s, f = 1.25 Hz', 'Qoʻyib yuborilgandan t = 0.10 s keyin: x = 4.0 cos(45°) ≈ 2.8 sm', 'Har bir choʻqqida tezlik nol; tezlanish u yerda eng katta va markazga yoʻnalgan'] },
  obj: ['Siljish–vaqt grafigidan amplituda, davr va chastotani oʻqish', 'Tezlik va tezlanish grafiklarini siljish grafigi bilan bogʻlash', 'x = A cos(2πft) dan foydalanish va vaqt siljishlarini faza farqi sifatida ifodalash'],
  rw: 'Seysmograflar, yurak monitorlari va audio muharrirlar tebranishlarni siljish–vaqt grafiklari sifatida koʻrsatadi; muhandislar amplituda, davr va fazani bevosita ekrandan oʻqiydi.',
  r: ['Siljish–vaqt grafigi: sinus yoki kosinus egri chizigʻi.', 'Tezlik — qiyalik: burilish nuqtalarida nol, x = 0 da eng katta.', 'Tezlanish siljishga qarama-qarshi (qarama-qarshi fazada).', 'Faza farqi = (Δt / T) × 360°.'],
  hk: 'Sakrayotgan prujina ostidagi harakat sensori ekranda mukammal toʻlqin chizadi. Bu egri chiziqdan nimalarni oʻqish mumkin — va uning tezlik va tezlanish egri chiziqlari unga qanday mos keladi?',
  tz: 'Keyingi safar: ossillyator chekkalarida qanchalik tez va qanchalik kuchli harakatlanadi.',
  q: graphQs.uz,
};

// ─────────────────────────────── Maximum Speed and Acceleration ───────────────────────────────

const maxQs = bank('w-max-speed', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In SHM, what is ω (the angular frequency)?', o: ['2π times the frequency', 'The amplitude divided by the period', 'The maximum speed', 'The number of oscillations'], e: 'ω = 2πf = 2π/T, measured in radians per second. It appears in all the SHM formulas.', h: 'One full cycle is 2π radians.' },
    uz: { p: 'Garmonik tebranishda ω (burchak chastota) nima?', o: ['Chastotaning 2π ga koʻpaytmasi', 'Amplitudaning davrga nisbati', 'Eng katta tezlik', 'Tebranishlar soni'], e: 'ω = 2πf = 2π/T, radian/soniyada oʻlchanadi. U garmonik tebranishning barcha formulalarida uchraydi.', h: 'Bitta toʻliq sikl — 2π radian.' },
  },
  // 2
  {
    t: 'num', a: 12.6, u: 'rad/s', d: 1, tol: 0.02,
    en: { p: 'An oscillator has a frequency of 2.0 Hz. What is its angular frequency?', s: ['ω = 2πf', '= 2 × 3.142 × 2.0', '≈ 12.6 rad/s'], e: 'Two cycles per second is about 12.6 radians per second.', h: 'ω = 2πf.' },
    uz: { p: 'Ossillyatorning chastotasi 2.0 Hz. Uning burchak chastotasi qancha?', s: ['ω = 2πf', '= 2 × 3.142 × 2.0', '≈ 12.6 rad/s'], e: 'Soniyasiga ikki sikl — taxminan soniyasiga 12.6 radian.', h: 'ω = 2πf.' },
  },
  // 3
  {
    t: 'num', a: 0.628, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'An oscillator has amplitude 0.050 m and frequency 2.0 Hz. What is its maximum speed?', s: ['v_max = 2πfA', '= 2 × 3.142 × 2.0 × 0.050', '≈ 0.628 m/s'], e: 'The maximum speed is reached each time the oscillator passes through equilibrium.', h: 'v_max = ωA.' },
    uz: { p: 'Ossillyatorning amplitudasi 0.050 m va chastotasi 2.0 Hz. Uning eng katta tezligi qancha?', s: ['v_max = 2πfA', '= 2 × 3.142 × 2.0 × 0.050', '≈ 0.628 m/s'], e: 'Eng katta tezlikka ossillyator har safar muvozanatdan oʻtayotganda erishadi.', h: 'v_max = ωA.' },
  },
  // 4
  {
    t: 'num', a: 7.9, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'The same oscillator (A = 0.050 m, f = 2.0 Hz) — what is its maximum acceleration?', s: ['a_max = (2πf)² A = ω² A', '= 12.57² × 0.050 = 158 × 0.050', '≈ 7.9 m/s²'], e: 'The maximum acceleration occurs at the turning points, where the displacement is largest.', h: 'a_max = ω²A.' },
    uz: { p: 'Oʻsha ossillyator (A = 0.050 m, f = 2.0 Hz) — uning eng katta tezlanishi qancha?', s: ['a_max = (2πf)² A = ω² A', '= 12.57² × 0.050 = 158 × 0.050', '≈ 7.9 m/s²'], e: 'Eng katta tezlanish siljish eng katta boʻlgan burilish nuqtalarida roʻy beradi.', h: 'a_max = ω²A.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Doubling the amplitude of an oscillator (same frequency) doubles its maximum speed.', e: 'True. v_max = 2πfA is proportional to A: twice as far to travel in the same time means twice the speed.', h: 'v_max ∝ A.' },
    uz: { p: 'Ossillyator amplitudasini (bir xil chastotada) ikki baravar oshirish uning eng katta tezligini ikki baravar oshiradi.', e: 'Toʻgʻri. v_max = 2πfA A ga proporsional: bir xil vaqtda ikki baravar uzoq yoʻl ikki baravar tezlikni bildiradi.', h: 'v_max ∝ A.' },
  },
  // 6
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Doubling the frequency of an oscillator (same amplitude) doubles its maximum acceleration.', e: 'False. a_max = (2πf)²A ∝ f², so doubling f multiplies a_max by four.', h: 'Look at the power of f.' },
    uz: { p: 'Ossillyator chastotasini (bir xil amplitudada) ikki baravar oshirish uning eng katta tezlanishini ikki baravar oshiradi.', e: 'Notoʻgʻri. a_max = (2πf)²A ∝ f², shuning uchun f ni ikki baravar oshirish a_max ni toʻrtga koʻpaytiradi.', h: 'f ning darajasiga qarang.' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with where in the oscillation it is greatest.', pairs: [['Speed', 'at equilibrium'], ['Acceleration', 'at the turning points'], ['Restoring force', 'at the turning points (again)'], ['Kinetic energy', 'at equilibrium (again)']], e: 'Speed and kinetic energy peak at the centre; displacement, restoring force and acceleration peak at the ends.', h: 'Centre or ends?' },
    uz: { p: 'Har bir kattalikni tebranishning qayerida eng katta ekani bilan moslang.', pairs: [['Tezlik', 'muvozanatda'], ['Tezlanish', 'burilish nuqtalarida'], ['Tiklovchi kuch', 'burilish nuqtalarida (yana)'], ['Kinetik energiya', 'muvozanatda (yana)']], e: 'Tezlik va kinetik energiya markazda eng katta; siljish, tiklovchi kuch va tezlanish chekkalarda eng katta.', h: 'Markazmi yoki chekkalarmi?' },
  },
  // 8
  {
    t: 'num', a: 0.276, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The prong of a 440 Hz tuning fork vibrates with an amplitude of 0.10 mm. What is its maximum speed?', s: ['v_max = 2πfA', '= 2 × 3.142 × 440 × 1.0 × 10⁻⁴', '≈ 0.276 m/s'], e: 'Tiny movements at high frequency still give a respectable speed — about a quarter of a metre per second.', h: 'Convert 0.10 mm to metres.' },
    uz: { p: '440 Hz kamerton tishi 0.10 mm amplituda bilan tebranadi. Uning eng katta tezligi qancha?', s: ['v_max = 2πfA', '= 2 × 3.142 × 440 × 1.0 × 10⁻⁴', '≈ 0.276 m/s'], e: 'Yuqori chastotadagi mitti harakatlar ham sezilarli tezlik beradi — soniyasiga taxminan chorak metr.', h: '0.10 mm ni metrga aylantiring.' },
  },
  // 9
  {
    t: 'num', a: 764, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'For that tuning fork (440 Hz, amplitude 0.10 mm), what is the maximum acceleration of the prong?', s: ['ω = 2π × 440 = 2765 rad/s', 'a_max = ω² A = 2765² × 1.0 × 10⁻⁴', '≈ 764 m/s²'], e: 'Nearly 80 times g! High-frequency vibrations involve enormous accelerations even when the movement is tiny.', h: 'a_max = ω²A.' },
    uz: { p: 'Oʻsha kamerton uchun (440 Hz, amplitudasi 0.10 mm) tishning eng katta tezlanishi qancha?', s: ['ω = 2π × 440 = 2765 rad/s', 'a_max = ω² A = 2765² × 1.0 × 10⁻⁴', '≈ 764 m/s²'], e: 'Deyarli 80 g! Yuqori chastotali tebranishlar harakat juda kichik boʻlsa ham ulkan tezlanishlarni oʻz ichiga oladi.', h: 'a_max = ω²A.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the acceleration of an oscillator greatest at the turning points?', o: ['The restoring force, which is proportional to displacement, is greatest there', 'The speed is greatest there', 'Gravity is strongest there', 'The mass is greatest there'], e: 'F = −kx and a = F/m, so the largest displacement gives the largest force and acceleration — even though the speed is zero at that instant.', h: 'F = −kx.' },
    uz: { p: 'Nima uchun ossillyator tezlanishi burilish nuqtalarida eng katta?', o: ['Siljishga proporsional tiklovchi kuch u yerda eng katta', 'Tezlik u yerda eng katta', 'Gravitatsiya u yerda eng kuchli', 'Massa u yerda eng katta'], e: 'F = −kx va a = F/m, shuning uchun eng katta siljish eng katta kuch va tezlanish beradi — garchi oʻsha lahzada tezlik nol boʻlsa ham.', h: 'F = −kx.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the maximum speed of an oscillator with A = 0.20 m and T = 2.0 s. Which line is wrong?', lines: ['f = 1 / T = 0.50 Hz', 'ω = 2πf = 3.14 rad/s', 'v_max = ω / A = 3.14 / 0.20 = 15.7 m/s', 'This should be modest, since it moves 0.4 m each half-second'], e: 'v_max = ωA = 3.14 × 0.20 = 0.63 m/s. Dividing instead of multiplying gave an impossible speed.', h: 'Is it ω × A or ω ÷ A?' },
    uz: { p: 'Oʻquvchi A = 0.20 m va T = 2.0 s boʻlgan ossillyatorning eng katta tezligini topadi. Qaysi qator notoʻgʻri?', lines: ['f = 1 / T = 0.50 Hz', 'ω = 2πf = 3.14 rad/s', 'v_max = ω / A = 3.14 / 0.20 = 15.7 m/s', 'Bu oʻrtacha boʻlishi kerak, chunki u har yarim soniyada 0.4 m yuradi'], e: 'v_max = ωA = 3.14 × 0.20 = 0.63 m/s. Koʻpaytirish oʻrniga boʻlish imkonsiz tezlik bergan.', h: 'ω × A mi yoki ω ÷ A mi?' },
  },
  // 12
  {
    t: 'num', a: 0.63, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'An oscillator has amplitude 0.20 m and period 2.0 s. What is its maximum speed?', s: ['ω = 2π / T = 3.14 rad/s', 'v_max = ω A = 3.14 × 0.20', '≈ 0.63 m/s'], e: 'A sensible answer: it covers 0.40 m in half a period, averaging 0.40 m/s, and peaks a bit higher.', h: 'v_max = ωA with ω = 2π/T.' },
    uz: { p: 'Ossillyatorning amplitudasi 0.20 m va davri 2.0 s. Uning eng katta tezligi qancha?', s: ['ω = 2π / T = 3.14 rad/s', 'v_max = ω A = 3.14 × 0.20', '≈ 0.63 m/s'], e: 'Mantiqiy javob: u yarim davrda 0.40 m yuradi, oʻrtacha 0.40 m/s, choʻqqisi esa biroz yuqoriroq.', h: 'ω = 2π/T bilan v_max = ωA.' },
  },
  // 13
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the maximum acceleration of an oscillator from its period and amplitude in order.', items: ['Measure the period T', 'Calculate ω = 2π / T', 'Measure the amplitude A in metres', 'Calculate a_max = ω² A'], e: 'ω links the timing to the motion; squaring it and multiplying by A gives the peak acceleration.', h: 'Timing first, then ω, then the formula.' },
    uz: { p: 'Ossillyatorning eng katta tezlanishini davr va amplitudadan topish bosqichlarini tartiblang.', items: ['T davrni oʻlchash', 'ω = 2π / T ni hisoblash', 'A amplitudani metrlarda oʻlchash', 'a_max = ω² A ni hisoblash'], e: 'ω vaqtni harakat bilan bogʻlaydi; uni kvadratga oshirib, A ga koʻpaytirish eng katta tezlanishni beradi.', h: 'Avval vaqt, soʻng ω, soʻng formula.' },
  },
  // 14
  {
    t: 'fill', a: 4, d: 2,
    en: { p: 'Complete the sentence.', sen: 'Doubling the frequency of an oscillator, keeping its amplitude fixed, multiplies its maximum acceleration by ___.', e: 'a_max = (2πf)²A, so it goes as f²: 2² = 4.', h: 'a_max ∝ f².' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Amplitudani oʻzgartirmasdan ossillyator chastotasini ikki baravar oshirish uning eng katta tezlanishini ___ ga koʻpaytiradi.', e: 'a_max = (2πf)²A, demak u f² ga mos: 2² = 4.', h: 'a_max ∝ f².' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Loudspeaker cones vibrate at high frequencies. Why must they be very light and strong?', o: ['High frequency means huge accelerations, which need large forces unless the cone is light', 'Light cones are cheaper to paint', 'Heavy cones would be louder', 'The frequency does not affect the forces'], e: 'a_max = ω²A grows with f²; F = ma, so a light cone needs much less force to follow a high-frequency signal.', h: 'F = ma with a ∝ f².' },
    uz: { p: 'Karnay diffuzorlari yuqori chastotalarda tebranadi. Nima uchun ular juda yengil va mustahkam boʻlishi kerak?', o: ['Yuqori chastota ulkan tezlanishlarni bildiradi, bu diffuzor yengil boʻlmasa, katta kuchlar talab qiladi', 'Yengil diffuzorlarni boʻyash arzonroq', 'Ogʻir diffuzorlar balandroq boʻlardi', 'Chastota kuchlarga taʼsir qilmaydi'], e: 'a_max = ω²A f² bilan ortadi; F = ma, shuning uchun yengil diffuzor yuqori chastotali signalga ergashish uchun ancha kam kuch talab qiladi.', h: 'a ∝ f² bilan F = ma.' },
  },
  // 16
  {
    t: 'num', a: 0.1, u: 'm', d: 3, tol: 0.02,
    en: { p: 'An oscillator has a maximum speed of 0.50 m/s at a frequency of 0.80 Hz. What is its amplitude?', s: ['A = v_max / (2πf)', '= 0.50 / (2 × 3.142 × 0.80) = 0.50 / 5.03', 'A ≈ 0.1 m'], e: 'Rearranging v_max = 2πfA finds the amplitude from a measured top speed.', h: 'Rearrange v_max = 2πfA.' },
    uz: { p: 'Ossillyatorning 0.80 Hz chastotada eng katta tezligi 0.50 m/s. Uning amplitudasi qancha?', s: ['A = v_max / (2πf)', '= 0.50 / (2 × 3.142 × 0.80) = 0.50 / 5.03', 'A ≈ 0.1 m'], e: 'v_max = 2πfA ni qayta ifodalash oʻlchangan eng katta tezlikdan amplitudani topadi.', h: 'v_max = 2πfA ni qayta ifodalang.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The ratio a_max / v_max for an oscillator is equal to ω.', e: 'True. a_max / v_max = ω²A / ωA = ω — a quick way to find the frequency from two measurements.', h: 'Divide ω²A by ωA.' },
    uz: { p: 'Ossillyator uchun a_max / v_max nisbati ω ga teng.', e: 'Toʻgʻri. a_max / v_max = ω²A / ωA = ω — ikki oʻlchashdan chastotani topishning tez usuli.', h: 'ω²A ni ωA ga boʻling.' },
  },
  // 18
  {
    t: 'num', a: 9.87, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'A platform vibrates up and down at 5.0 Hz with an amplitude of 0.010 m. What is its maximum acceleration?', s: ['ω = 2π × 5.0 = 31.4 rad/s', 'a_max = ω² A = 31.4² × 0.010', 'a_max ≈ 9.87 m/s²'], e: 'At an amplitude of 1 cm, a 5 Hz vibration reaches about g. Any larger, and loose objects on the platform would lift off at the top of each cycle.', h: 'a_max = ω²A.' },
    uz: { p: 'Platforma 5.0 Hz da 0.010 m amplituda bilan yuqori-pastga tebranadi. Uning eng katta tezlanishi qancha?', s: ['ω = 2π × 5.0 = 31.4 rad/s', 'a_max = ω² A = 31.4² × 0.010', 'a_max ≈ 9.87 m/s²'], e: '1 sm amplitudada 5 Hz tebranish taxminan g ga yetadi. Bundan kattaroq boʻlsa, platformadagi boʻsh buyumlar har siklning tepasida koʻtarilib ketardi.', h: 'a_max = ω²A.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A coin rests on a platform vibrating vertically with increasing amplitude at a fixed frequency. When does the coin first start to rattle?', o: ['When the platform’s maximum downward acceleration exceeds g', 'When the speed exceeds 1 m/s', 'As soon as the platform moves', 'Never'], e: 'At the top of each cycle the platform accelerates downwards at a_max. If that exceeds g, the platform falls away faster than the coin can, and the coin leaves the surface.', h: 'Compare a_max with g.' },
    uz: { p: 'Tanga oʻzgarmas chastotada amplitudasi ortib borayotgan holda vertikal tebranayotgan platformada yotibdi. Tanga qachon birinchi marta shaqirlay boshlaydi?', o: ['Platformaning pastga eng katta tezlanishi g dan oshganda', 'Tezlik 1 m/s dan oshganda', 'Platforma qimirlashi bilanoq', 'Hech qachon'], e: 'Har siklning tepasida platforma pastga a_max bilan tezlanadi. Agar u g dan oshsa, platforma tangadan tezroq pastga ketadi va tanga sirtdan ajraladi.', h: 'a_max ni g bilan solishtiring.' },
  },
  // 20
  {
    t: 'num', a: 0.31, u: 'm/s', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: a pendulum has a period of 2.0 s and swings with an amplitude of 0.10 m (measured horizontally). A light gate at the bottom measures its speed. What value do you predict? (Treat it as SHM.)', s: ['ω = 2π / 2.0 = 3.14 rad/s', 'v_max = ω A = 3.14 × 0.10', 'v_max ≈ 0.31 m/s'], e: 'Compare with the light gate reading: close agreement confirms that small pendulum swings are simple harmonic.', h: 'v_max = 2πA / T.' },
    uz: { p: 'Amaliy: mayatnikning davri 2.0 s va u 0.10 m (gorizontal oʻlchangan) amplituda bilan tebranadi. Pastdagi yorugʻlik darvozasi uning tezligini oʻlchaydi. Qanday qiymatni bashorat qilasiz? (Garmonik tebranish deb hisoblang.)', s: ['ω = 2π / 2.0 = 3.14 rad/s', 'v_max = ω A = 3.14 × 0.10', 'v_max ≈ 0.31 m/s'], e: 'Yorugʻlik darvozasi koʻrsatkichi bilan solishtiring: yaqin moslik kichik mayatnik tebranishlari garmonik ekanini tasdiqlaydi.', h: 'v_max = 2πA / T.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: the light gate measures how long a 2.0 cm wide card on the bob blocks the beam. Why does this give the speed at the bottom only approximately?', o: ['It gives the average speed while the card passes, and the bob is slightly slower either side of the bottom', 'Light gates cannot measure speed', 'The card makes the bob heavier', 'The speed is zero at the bottom'], e: 'The light gate gives width ÷ time, an average over 2 cm. Because the speed changes slowly near the bottom, this is very close to v_max — a narrower card is closer still.', h: 'What does width ÷ time actually measure?' },
    uz: { p: 'Amaliy: yorugʻlik darvozasi yukdagi eni 2.0 sm boʻlgan karton nurni qancha vaqt toʻsishini oʻlchaydi. Nima uchun bu pastdagi tezlikni faqat taxminan beradi?', o: ['U karton oʻtayotgandagi oʻrtacha tezlikni beradi, yuk esa pastning ikki tomonida biroz sekinroq', 'Yorugʻlik darvozalari tezlikni oʻlchay olmaydi', 'Karton yukni ogʻirlashtiradi', 'Pastda tezlik nol'], e: 'Yorugʻlik darvozasi en ÷ vaqt ni, yaʼni 2 sm dagi oʻrtachani beradi. Pastga yaqin tezlik sekin oʻzgargani uchun bu v_max ga juda yaqin — torroq karton yanada yaqinroq.', h: 'En ÷ vaqt aslida nimani oʻlchaydi?' },
  },
  // 22
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'An oscillator is moving fastest at the turning points.', e: 'False. At the turning points it stops momentarily. It moves fastest through the equilibrium position.', h: 'What happens at a turning point?' },
    uz: { p: 'Ossillyator burilish nuqtalarida eng tez harakatlanadi.', e: 'Notoʻgʻri. Burilish nuqtalarida u bir lahzaga toʻxtaydi. U muvozanat holatidan eng tez oʻtadi.', h: 'Burilish nuqtasida nima boʻladi?' },
  },
  // 23
  {
    t: 'num', a: 10, u: 'rad/s', d: 2,
    en: { p: 'An oscillator’s maximum acceleration is 5.0 m/s² and its maximum speed is 0.50 m/s. What is its angular frequency?', s: ['ω = a_max / v_max', '= 5.0 / 0.50', '= 10 rad/s'], e: 'The ratio of the peaks gives ω directly, without needing the amplitude.', h: 'a_max / v_max = ω.' },
    uz: { p: 'Ossillyatorning eng katta tezlanishi 5.0 m/s², eng katta tezligi 0.50 m/s. Uning burchak chastotasi qancha?', s: ['ω = a_max / v_max', '= 5.0 / 0.50', '= 10 rad/s'], e: 'Choʻqqilar nisbati amplitudaga ehtiyojsiz ω ni bevosita beradi.', h: 'a_max / v_max = ω.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Car engine pistons move up and down thousands of times a minute. Why are the forces on them so large at high engine speeds?', o: ['Their maximum acceleration grows with the square of the frequency', 'The fuel is heavier at high speed', 'The amplitude grows at high speed', 'Pistons get heavier as they warm up'], e: 'Doubling the engine speed quadruples a_max, and therefore the force needed to reverse the piston at each end of its stroke.', h: 'a_max ∝ f².' },
    uz: { p: 'Avtomobil dvigateli porshenlari daqiqasiga minglab marta yuqori-pastga harakatlanadi. Nima uchun yuqori aylanishlarda ularga tushadigan kuchlar shunchalik katta?', o: ['Ularning eng katta tezlanishi chastota kvadrati bilan ortadi', 'Yuqori tezlikda yoqilgʻi ogʻirroq', 'Yuqori tezlikda amplituda ortadi', 'Porshenlar qizigan sari ogʻirlashadi'], e: 'Dvigatel tezligini ikki baravar oshirish a_max ni va demak porshenni har bir yurishi oxirida orqaga qaytarish uchun kerakli kuchni toʻrt baravar oshiradi.', h: 'a_max ∝ f².' },
  },
  // 25
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'An oscillator’s amplitude is tripled while its frequency stays the same. By what factor does its maximum acceleration change?', s: ['a_max = ω² A', 'With ω fixed, a_max ∝ A', 'Factor = 3'], e: 'At a fixed frequency, both v_max and a_max are proportional to the amplitude.', h: 'Which variable changed?' },
    uz: { p: 'Ossillyator amplitudasi chastotasi oʻzgarmagan holda uch baravar oshiriladi. Uning eng katta tezlanishi qanday koʻpaytuvchiga oʻzgaradi?', s: ['a_max = ω² A', 'ω oʻzgarmas boʻlganda a_max ∝ A', 'Koʻpaytuvchi = 3'], e: 'Oʻzgarmas chastotada v_max ham, a_max ham amplitudaga proporsional.', h: 'Qaysi oʻzgaruvchi oʻzgardi?' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which formula gives the maximum speed of a simple harmonic oscillator?', o: ['v_max = 2πfA', 'v_max = A / T', 'v_max = 2πf / A', 'v_max = f A²'], e: 'v_max = ωA = 2πfA. Check the units: Hz × m = m/s.', h: 'Units must be m/s.' },
    uz: { p: 'Qaysi formula oddiy garmonik ossillyatorning eng katta tezligini beradi?', o: ['v_max = 2πfA', 'v_max = A / T', 'v_max = 2πf / A', 'v_max = f A²'], e: 'v_max = ωA = 2πfA. Birliklarni tekshiring: Hz × m = m/s.', h: 'Birliklar m/s boʻlishi kerak.' },
  },
]);

export const wMaxSpeed: Lesson = {
  id: 'w-max-speed',
  title: 'Maximum Speed and Acceleration',
  tagline: 'Fastest in the middle, hardest pull at the ends',
  level: 3,
  hook: 'A tuning fork’s prongs move less than a millimetre, yet their acceleration is nearly 80 times that of gravity. How can such a tiny movement be so violent?',
  teaser: 'Next time: two ways a wave can wiggle.',
  concepts: [
    { heading: 'Angular frequency', body: 'In SHM it is convenient to use the **angular frequency** **ω = 2πf = 2π/T**, in radians per second. One full cycle corresponds to 2π radians.' },
    { heading: 'Maximum speed', body: 'An oscillator moves fastest through equilibrium, with **v_max = ωA = 2πfA**. For a fixed frequency, doubling the amplitude doubles the top speed: it has twice as far to go in the same time.' },
    { heading: 'Maximum acceleration', body: 'From a = −ω²x, the acceleration is largest at the turning points: **a_max = ω²A = (2πf)²A**. It grows with **f²**, so high-frequency vibrations involve enormous accelerations even when A is tiny.' },
    { heading: 'Useful links', body: '**a_max / v_max = ω**, so two measurements give the frequency. Large a_max means large forces (F = ma), which is why loudspeaker cones must be light and why loose objects bounce on vibrating platforms when a_max exceeds g.' },
  ],
  formulas: [
    {
      name: 'Maximum speed in SHM',
      expr: 'v_max = 2πfA',
      vars: [
        { sym: 'v_max', meaning: 'maximum speed (at equilibrium)', unit: 'm/s' },
        { sym: 'f', meaning: 'frequency', unit: 'Hz' },
        { sym: 'A', meaning: 'amplitude', unit: 'm' },
      ],
      note: 'Equivalently v_max = ωA. The maximum acceleration is a_max = ω²A = (2πf)²A, at the turning points.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'oscillate' }, caption: 'Change the mass, stiffness and amplitude. A bigger amplitude at the same period means a faster pass through the middle.' },
  worked: {
    title: 'A tuning fork prong',
    steps: ['f = 440 Hz, A = 0.10 mm = 1.0 × 10⁻⁴ m', 'ω = 2π × 440 ≈ 2765 rad/s', 'v_max = ωA ≈ 0.28 m/s', 'a_max = ω²A ≈ 760 m/s², nearly 80 g'],
  },
  objectives: ['Use ω = 2πf in SHM calculations', 'Calculate maximum speed and maximum acceleration from amplitude and frequency', 'Explain why high-frequency vibrations involve large accelerations and forces'],
  realWorld: 'Engineers testing satellites before launch shake them on vibration tables at set frequencies and amplitudes, calculating the accelerations from a_max = (2πf)²A.',
  questions: maxQs.questions,
  review: ['ω = 2πf = 2π/T.', 'v_max = ωA, at equilibrium.', 'a_max = ω²A, at the turning points; ∝ f².', 'a_max / v_max = ω.'],
};

export const wMaxSpeedUz: LessonPack = {
  c: [
    ['Burchak chastota', 'Garmonik tebranishda **burchak chastota** **ω = 2πf = 2π/T** dan, radian/soniyada foydalanish qulay. Bitta toʻliq sikl 2π radianga mos keladi.'],
    ['Eng katta tezlik', 'Ossillyator muvozanatdan eng tez oʻtadi, **v_max = ωA = 2πfA**. Oʻzgarmas chastotada amplitudani ikki baravar oshirish eng katta tezlikni ikki baravar oshiradi: u bir xil vaqtda ikki baravar uzoq yoʻl bosishi kerak.'],
    ['Eng katta tezlanish', 'a = −ω²x dan tezlanish burilish nuqtalarida eng katta: **a_max = ω²A = (2πf)²A**. U **f²** bilan ortadi, shuning uchun yuqori chastotali tebranishlar A juda kichik boʻlsa ham ulkan tezlanishlarni oʻz ichiga oladi.'],
    ['Foydali bogʻlanishlar', '**a_max / v_max = ω**, shuning uchun ikki oʻlchash chastotani beradi. Katta a_max katta kuchlarni bildiradi (F = ma), shuning uchun karnay diffuzorlari yengil boʻlishi kerak va a_max g dan oshganda tebranayotgan platformalardagi boʻsh buyumlar sakraydi.'],
  ],
  f: [{ n: 'Garmonik tebranishdagi eng katta tezlik', v: ['eng katta tezlik (muvozanatda)', 'chastota', 'amplituda'], note: 'Teng kuchli ifoda: v_max = ωA. Eng katta tezlanish a_max = ω²A = (2πf)²A, burilish nuqtalarida.' }],
  cap: 'Massa, bikrlik va amplitudani oʻzgartiring. Bir xil davrda kattaroq amplituda oʻrtadan tezroq oʻtishni bildiradi.',
  w: { t: 'Kamerton tishi', s: ['f = 440 Hz, A = 0.10 mm = 1.0 × 10⁻⁴ m', 'ω = 2π × 440 ≈ 2765 rad/s', 'v_max = ωA ≈ 0.28 m/s', 'a_max = ω²A ≈ 760 m/s², deyarli 80 g'] },
  obj: ['Garmonik tebranish hisoblarida ω = 2πf dan foydalanish', 'Amplituda va chastotadan eng katta tezlik va eng katta tezlanishni hisoblash', 'Nima uchun yuqori chastotali tebranishlar katta tezlanishlar va kuchlarni oʻz ichiga olishini tushuntirish'],
  rw: 'Sunʼiy yoʻldoshlarni uchirishdan oldin sinayotgan muhandislar ularni tebranish stollarida belgilangan chastota va amplitudalarda silkitadi va tezlanishlarni a_max = (2πf)²A dan hisoblaydi.',
  r: ['ω = 2πf = 2π/T.', 'v_max = ωA, muvozanatda.', 'a_max = ω²A, burilish nuqtalarida; ∝ f².', 'a_max / v_max = ω.'],
  hk: 'Kamerton tishlari bir millimetrdan kamroq harakatlanadi, lekin ularning tezlanishi gravitatsiyanikidan deyarli 80 baravar katta. Qanday qilib shunchalik kichik harakat shunchalik kuchli boʻla oladi?',
  tz: 'Keyingi safar: toʻlqin tebranishining ikki usuli.',
  q: maxQs.uz,
};

// ─────────────────────────────── Transverse and Longitudinal Waves ───────────────────────────────

const typesQs = bank('w-transverse-long', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a transverse wave, how do the particles of the medium move?', o: ['At right angles to the direction the wave travels', 'Along the direction the wave travels', 'In circles only', 'They do not move'], e: 'In a transverse wave, the vibrations are perpendicular to the direction of energy transfer — like a wave on a rope.', h: 'Think of shaking a rope up and down.' },
    uz: { p: 'Koʻndalang toʻlqinda muhit zarralari qanday harakatlanadi?', o: ['Toʻlqin tarqalayotgan yoʻnalishga toʻgʻri burchak ostida', 'Toʻlqin tarqalayotgan yoʻnalish boʻylab', 'Faqat aylanalar boʻylab', 'Ular harakatlanmaydi'], e: 'Koʻndalang toʻlqinda tebranishlar energiya uzatilish yoʻnalishiga perpendikulyar — xuddi arqondagi toʻlqin kabi.', h: 'Arqonni yuqori-pastga silkitishni tasavvur qiling.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a longitudinal wave, how do the particles move?', o: ['Back and forth along the direction the wave travels', 'At right angles to the direction of travel', 'Only upwards', 'Not at all'], e: 'Longitudinal waves push and pull the particles along the line of travel, creating compressions and rarefactions — like sound.', h: 'Push and pull a slinky along its length.' },
    uz: { p: 'Boʻylama toʻlqinda zarralar qanday harakatlanadi?', o: ['Toʻlqin tarqalayotgan yoʻnalish boʻylab oldinga-orqaga', 'Tarqalish yoʻnalishiga toʻgʻri burchak ostida', 'Faqat yuqoriga', 'Umuman harakatlanmaydi'], e: 'Boʻylama toʻlqinlar zarralarni tarqalish chizigʻi boʻylab itaradi va tortadi, siqilishlar va siyraklanishlar hosil qiladi — tovush kabi.', h: 'Spiral prujinani (slinkini) uzunligi boʻylab itaring va torting.' },
  },
  // 3
  {
    t: 'match', d: 1,
    en: { p: 'Match each wave with its type.', pairs: [['Sound in air', 'longitudinal'], ['Light', 'transverse'], ['A wave on a guitar string', 'transverse (again)'], ['Seismic P-waves', 'longitudinal (again)']], e: 'Sound and P-waves are longitudinal; light, string waves and S-waves are transverse.', h: 'Vibration along or across the direction of travel?' },
    uz: { p: 'Har bir toʻlqinni uning turi bilan moslang.', pairs: [['Havodagi tovush', 'boʻylama'], ['Yorugʻlik', 'koʻndalang'], ['Gitara simidagi toʻlqin', 'koʻndalang (yana)'], ['Seysmik P-toʻlqinlar', 'boʻylama (yana)']], e: 'Tovush va P-toʻlqinlar boʻylama; yorugʻlik, simdagi toʻlqinlar va S-toʻlqinlar koʻndalang.', h: 'Tebranish tarqalish yoʻnalishi boʻylabmi yoki koʻndalangmi?' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Waves transfer energy from place to place without transferring the material of the medium.', e: 'True. Each particle vibrates about a fixed position; only the disturbance — and its energy — travels.', h: 'Does the water travel across the ocean with the wave?' },
    uz: { p: 'Toʻlqinlar muhit moddasini koʻchirmasdan energiyani bir joydan boshqa joyga uzatadi.', e: 'Toʻgʻri. Har bir zarra belgilangan holat atrofida tebranadi; faqat gʻalayon — va uning energiyasi — tarqaladi.', h: 'Suv toʻlqin bilan birga okean boʻylab ketadimi?' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a compression in a longitudinal wave?', o: ['A region where the particles are squeezed closer together than normal', 'A region where the particles are spread out', 'The top of a crest', 'A gap where there are no particles'], e: 'Compressions are high-pressure regions; rarefactions, in between, are low-pressure regions where particles are spread out.', h: 'Squeezed together.' },
    uz: { p: 'Boʻylama toʻlqinda siqilish nima?', o: ['Zarralar odatdagidan bir-biriga yaqinroq siqilgan soha', 'Zarralar tarqalgan soha', 'Doʻnglik tepasi', 'Zarralar yoʻq boʻshliq'], e: 'Siqilishlar — yuqori bosimli sohalar; ular orasidagi siyraklanishlar esa zarralar tarqalgan past bosimli sohalar.', h: 'Bir-biriga siqilgan.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How is the wavelength of a longitudinal wave measured?', o: ['From the centre of one compression to the centre of the next', 'From a compression to the next rarefaction', 'From the source to the listener', 'From the top to the bottom of a crest'], e: 'One wavelength is one complete repeat of the pattern: compression to compression (or rarefaction to rarefaction).', h: 'One full repeat of the pattern.' },
    uz: { p: 'Boʻylama toʻlqinning toʻlqin uzunligi qanday oʻlchanadi?', o: ['Bir siqilish markazidan keyingisining markazigacha', 'Siqilishdan keyingi siyraklanishgacha', 'Manbadan tinglovchigacha', 'Doʻnglikning tepasidan pastigacha'], e: 'Bitta toʻlqin uzunligi — naqshning bitta toʻliq takrorlanishi: siqilishdan siqilishgacha (yoki siyraklanishdan siyraklanishgacha).', h: 'Naqshning bitta toʻliq takrorlanishi.' },
  },
  // 7
  {
    t: 'num', a: 1.2, u: 'm/s', d: 2,
    en: { p: 'A slinky is pushed and pulled 3.0 times per second, and the compressions are 0.40 m apart. What is the speed of the wave?', s: ['v = f λ', '= 3.0 × 0.40', '= 1.2 m/s'], e: 'The wave equation v = fλ works for longitudinal waves just as for transverse ones.', h: 'v = f λ.' },
    uz: { p: 'Slinki soniyasiga 3.0 marta itarilib-tortiladi va siqilishlar orasi 0.40 m. Toʻlqin tezligi qancha?', s: ['v = f λ', '= 3.0 × 0.40', '= 1.2 m/s'], e: 'v = fλ toʻlqin tenglamasi boʻylama toʻlqinlar uchun ham koʻndalanglar kabi ishlaydi.', h: 'v = f λ.' },
  },
  // 8
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Sound can travel through a vacuum, such as space.', e: 'False. Sound is a longitudinal mechanical wave: it needs particles to compress and spread out. In a vacuum there are none.', h: 'What vibrates in a sound wave?' },
    uz: { p: 'Tovush koinot kabi vakuumda tarqala oladi.', e: 'Notoʻgʻri. Tovush — boʻylama mexanik toʻlqin: unga siqiladigan va tarqaladigan zarralar kerak. Vakuumda ular yoʻq.', h: 'Tovush toʻlqinida nima tebranadi?' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Light travels through the vacuum of space. What does this tell you about light waves?', o: ['They do not need a material medium to travel through', 'They are longitudinal', 'Space is full of air', 'Light is not a wave'], e: 'Light is an electromagnetic wave: oscillating electric and magnetic fields that can travel through empty space.', h: 'What is between the Sun and the Earth?' },
    uz: { p: 'Yorugʻlik koinot vakuumi orqali tarqaladi. Bu yorugʻlik toʻlqinlari haqida nimani bildiradi?', o: ['Ularga tarqalish uchun moddiy muhit kerak emas', 'Ular boʻylama', 'Koinot havoga toʻla', 'Yorugʻlik toʻlqin emas'], e: 'Yorugʻlik — elektromagnit toʻlqin: boʻsh fazoda tarqala oladigan tebranuvchi elektr va magnit maydonlar.', h: 'Quyosh va Yer orasida nima bor?' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Which property shows that a wave is transverse, not longitudinal?', o: ['It can be polarised', 'It can be reflected', 'It can be refracted', 'It carries energy'], e: 'Polarisation restricts vibrations to one plane across the direction of travel — only possible if the vibrations are across it. All waves reflect, refract and carry energy.', h: 'Which only works for sideways vibrations?' },
    uz: { p: 'Qaysi xossa toʻlqinning boʻylama emas, koʻndalang ekanini koʻrsatadi?', o: ['U qutblanishi mumkin', 'U qaytishi mumkin', 'U sinishi mumkin', 'U energiya tashiydi'], e: 'Qutblanish tebranishlarni tarqalish yoʻnalishiga koʻndalang bitta tekislikka cheklaydi — bu faqat tebranishlar koʻndalang boʻlsa mumkin. Barcha toʻlqinlar qaytadi, sinadi va energiya tashiydi.', h: 'Qaysi biri faqat yon tomonga tebranishlar uchun ishlaydi?' },
  },
  // 11
  {
    t: 'num', a: 2, u: 'm', d: 1,
    en: { p: 'A sound of frequency 170 Hz travels through air at 340 m/s. What is its wavelength?', s: ['λ = v / f', '= 340 / 170', '= 2 m'], e: 'Each compression is 2 m behind the one in front.', h: 'λ = v / f.' },
    uz: { p: 'Chastotasi 170 Hz boʻlgan tovush havoda 340 m/s tezlikda tarqaladi. Uning toʻlqin uzunligi qancha?', s: ['λ = v / f', '= 340 / 170', '= 2 m'], e: 'Har bir siqilish oldingisidan 2 m orqada.', h: 'λ = v / f.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'A loudspeaker sends a sound wave through the air. Put the events in order.', items: ['The speaker cone moves forward, squashing the air in front of it', 'A compression forms and moves away', 'The cone moves back, leaving a region of low pressure', 'A rarefaction follows the compression', 'The pattern of compressions and rarefactions reaches your ear'], e: 'Each air molecule only jiggles back and forth; the pattern travels.', h: 'Start at the source.' },
    uz: { p: 'Karnay havo orqali tovush toʻlqinini yuboradi. Hodisalarni tartiblang.', items: ['Karnay diffuzori oldinga harakatlanib, oldidagi havoni siqadi', 'Siqilish hosil boʻlib, uzoqlashadi', 'Diffuzor orqaga harakatlanib, past bosimli soha qoldiradi', 'Siqilish ortidan siyraklanish keladi', 'Siqilish va siyraklanishlar naqshi qulogʻingizga yetadi'], e: 'Har bir havo molekulasi faqat oldinga-orqaga tebranadi; naqsh esa tarqaladi.', h: 'Manbadan boshlang.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes a sound wave travelling across a room. Which line is wrong?', lines: ['The air molecules vibrate parallel to the direction of travel', 'This makes compressions and rarefactions', 'The air molecules near the speaker travel across the room to your ear', 'Energy is carried from the speaker to your ear'], e: 'The molecules only vibrate about their own positions; it is the disturbance, carrying energy, that crosses the room.', h: 'Does the air itself cross the room?' },
    uz: { p: 'Oʻquvchi xona boʻylab tarqalayotgan tovush toʻlqinini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Havo molekulalari tarqalish yoʻnalishiga parallel tebranadi', 'Bu siqilish va siyraklanishlarni hosil qiladi', 'Karnay yonidagi havo molekulalari xona boʻylab qulogʻingizgacha boradi', 'Energiya karnaydan qulogʻingizga olib boriladi'], e: 'Molekulalar faqat oʻz holatlari atrofida tebranadi; xonani energiya tashuvchi gʻalayon kesib oʻtadi.', h: 'Havoning oʻzi xonani kesib oʻtadimi?' },
  },
  // 14
  {
    t: 'fill', a: 90, u: '°', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In a transverse wave, the angle between the direction of vibration and the direction of travel is ___°.', e: 'Transverse means “across”: the vibrations are perpendicular to the direction of travel.', h: 'Perpendicular.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Koʻndalang toʻlqinda tebranish yoʻnalishi va tarqalish yoʻnalishi orasidagi burchak ___°.', e: 'Koʻndalang — “koʻndalangiga” degani: tebranishlar tarqalish yoʻnalishiga perpendikulyar.', h: 'Perpendikulyar.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cork floats on a pond as ripples pass. What does the cork do?', o: ['Bobs up and down (in small loops) but stays in roughly the same place', 'Moves across the pond with the ripples', 'Sinks', 'Moves towards the source of the ripples'], e: 'The cork shows the motion of the water: it oscillates about one place while the wave passes by.', h: 'Waves carry energy, not water.' },
    uz: { p: 'Hovuzda toʻlqinchalar oʻtayotganda pukak suzib turibdi. Pukak nima qiladi?', o: ['Yuqori-pastga (kichik sirtmoqlarda) tebranadi, lekin taxminan bir joyda qoladi', 'Toʻlqinchalar bilan hovuz boʻylab harakatlanadi', 'Choʻkadi', 'Toʻlqinchalar manbaiga qarab harakatlanadi'], e: 'Pukak suv harakatini koʻrsatadi: toʻlqin oʻtib ketar ekan, u bir joy atrofida tebranadi.', h: 'Toʻlqinlar suvni emas, energiyani tashiydi.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A slinky spring can carry both transverse and longitudinal waves.', e: 'True. Shake it from side to side for a transverse wave, or push and pull along its length for a longitudinal one.', h: 'Try both with a slinky.' },
    uz: { p: 'Slinki prujina ham koʻndalang, ham boʻylama toʻlqinlarni tashiy oladi.', e: 'Toʻgʻri. Koʻndalang toʻlqin uchun uni yon tomonga silkiting, boʻylama toʻlqin uchun esa uzunligi boʻylab itaring va torting.', h: 'Slinki bilan ikkalasini sinab koʻring.' },
  },
  // 17
  {
    t: 'num', a: 0.2, u: 'm', d: 2,
    en: { p: 'A rope carries a transverse wave at 4.0 m/s with a frequency of 20 Hz. What is the distance between neighbouring crests?', s: ['λ = v / f', '= 4.0 / 20', '= 0.2 m'], e: 'The crest-to-crest distance is the wavelength: 20 cm.', h: 'Crest to crest is one wavelength.' },
    uz: { p: 'Arqon 4.0 m/s tezlikda, 20 Hz chastotada koʻndalang toʻlqin tashiydi. Qoʻshni doʻngliklar orasidagi masofa qancha?', s: ['λ = v / f', '= 4.0 / 20', '= 0.2 m'], e: 'Doʻnglikdan doʻnglikkacha masofa — toʻlqin uzunligi: 20 sm.', h: 'Doʻnglikdan doʻnglikkacha — bitta toʻlqin uzunligi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Earthquakes send out P-waves (longitudinal) and S-waves (transverse). S-waves do not pass through the Earth’s outer core. What does this tell geologists?', o: ['The outer core is liquid, because liquids cannot carry transverse waves', 'The outer core is empty', 'The outer core is solid iron', 'S-waves are too slow'], e: 'Transverse waves need a medium that resists being sheared sideways; liquids do not. The missing S-waves revealed the liquid outer core.', h: 'Which states of matter carry transverse waves?' },
    uz: { p: 'Zilzilalar P-toʻlqinlar (boʻylama) va S-toʻlqinlar (koʻndalang) chiqaradi. S-toʻlqinlar Yerning tashqi yadrosidan oʻtmaydi. Bu geologlarga nimani aytadi?', o: ['Tashqi yadro suyuq, chunki suyuqliklar koʻndalang toʻlqinlarni tashiy olmaydi', 'Tashqi yadro boʻsh', 'Tashqi yadro qattiq temir', 'S-toʻlqinlar juda sekin'], e: 'Koʻndalang toʻlqinlarga yon tomonga siljishga qarshilik koʻrsatadigan muhit kerak; suyuqliklar bunday qilmaydi. Yoʻq S-toʻlqinlar suyuq tashqi yadroni ochib berdi.', h: 'Moddaning qaysi holatlari koʻndalang toʻlqinlarni tashiydi?' },
  },
  // 19
  {
    t: 'num', a: 3.4, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A sound wave in air (340 m/s) has a frequency of 100 Hz. How far apart are its compressions?', s: ['λ = v / f', '= 340 / 100', '= 3.4 m'], e: 'Low notes have long wavelengths — several metres for deep bass.', h: 'Compression to compression is one wavelength.' },
    uz: { p: 'Havodagi (340 m/s) tovush toʻlqinining chastotasi 100 Hz. Uning siqilishlari orasidagi masofa qancha?', s: ['λ = v / f', '= 340 / 100', '= 3.4 m'], e: 'Past notalarning toʻlqin uzunligi uzun — chuqur bass uchun bir necha metr.', h: 'Siqilishdan siqilishgacha — bitta toʻlqin uzunligi.' },
  },
  // 20
  {
    t: 'num', a: 0.6, u: 'm/s', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: you send a pulse along a slinky stretched to 3.0 m. It reflects at the far end, and you time 2 complete round trips (there and back twice): 20.0 s. What is the wave speed?', s: ['Distance = 2 round trips × 2 × 3.0 m = 12 m', 'v = d / t = 12 / 20.0', 'v = 0.6 m/s'], e: 'Timing several round trips reduces the effect of your reaction time. Stretching the slinky further changes the speed, so keep its length fixed.', h: 'Total distance ÷ total time.' },
    uz: { p: 'Amaliy: 3.0 m gacha choʻzilgan slinki boʻylab impuls yuborasiz. U narigi uchida qaytadi va siz 2 ta toʻliq borib-kelishni (ikki marta borib, qaytish) vaqtlaysiz: 20.0 s. Toʻlqin tezligi qancha?', s: ['Masofa = 2 borib-kelish × 2 × 3.0 m = 12 m', 'v = d / t = 12 / 20.0', 'v = 0.6 m/s'], e: 'Bir necha borib-kelishni vaqtlash reaksiya vaqtingiz taʼsirini kamaytiradi. Slinkini koʻproq choʻzish tezlikni oʻzgartiradi, shuning uchun uning uzunligini oʻzgarmas saqlang.', h: 'Umumiy masofa ÷ umumiy vaqt.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to show that a wave on a slinky moves energy but not the coils, what is the simplest observation?', o: ['Tie a ribbon to one coil: it vibrates as pulses pass but does not travel along the slinky', 'Weigh the slinky before and after', 'Measure the length of the slinky', 'Time a pulse'], e: 'The ribbon marks one piece of the medium. It moves back and forth (or up and down) and returns, while the pulse travels the whole length.', h: 'Follow one part of the medium.' },
    uz: { p: 'Amaliy: slinkidagi toʻlqin oʻramlarni emas, energiyani koʻchirishini koʻrsatishning eng oddiy kuzatuvi qaysi?', o: ['Bitta oʻramga lenta bogʻlash: impulslar oʻtganda u tebranadi, lekin slinki boʻylab ketmaydi', 'Slinkini oldin va keyin tortish', 'Slinki uzunligini oʻlchash', 'Impulsni vaqtlash'], e: 'Lenta muhitning bir boʻlagini belgilaydi. U oldinga-orqaga (yoki yuqori-pastga) harakatlanib qaytadi, impuls esa butun uzunlik boʻylab oʻtadi.', h: 'Muhitning bitta qismini kuzating.' },
  },
  // 22
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Water waves at the beach are purely longitudinal.', e: 'False. Water surface waves are mainly transverse, though the water particles actually move in small circles (a mix of up-down and back-forth).', h: 'Watch a floating ball.' },
    uz: { p: 'Sohildagi suv toʻlqinlari sof boʻylama.', e: 'Notoʻgʻri. Suv sirti toʻlqinlari asosan koʻndalang, garchi suv zarralari aslida kichik aylanalar boʻylab (yuqori-past va oldinga-orqaga aralashmasi) harakatlansa ham.', h: 'Suzib yurgan toʻpni kuzating.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a rarefaction?', o: ['A region in a longitudinal wave where particles are spread further apart than normal', 'A region where particles are squeezed together', 'The highest point of a transverse wave', 'A wave that has stopped'], e: 'Between compressions, the particles are spread out and the pressure is lower: a rarefaction.', h: 'The opposite of a compression.' },
    uz: { p: 'Siyraklanish nima?', o: ['Boʻylama toʻlqinda zarralar odatdagidan uzoqroq tarqalgan soha', 'Zarralar bir-biriga siqilgan soha', 'Koʻndalang toʻlqinning eng yuqori nuqtasi', 'Toʻxtagan toʻlqin'], e: 'Siqilishlar orasida zarralar tarqalgan va bosim pastroq: siyraklanish.', h: 'Siqilishning teskarisi.' },
  },
  // 24
  {
    t: 'num', a: 5, u: 'Hz', d: 2,
    en: { p: 'Compressions pass a point on a slinky every 0.20 s. What is the frequency of the wave?', s: ['T = 0.20 s', 'f = 1 / T = 1 / 0.20', 'f = 5 Hz'], e: 'Five compressions pass each second.', h: 'f = 1 / T.' },
    uz: { p: 'Siqilishlar slinkidagi nuqtadan har 0.20 s da oʻtadi. Toʻlqin chastotasi qancha?', s: ['T = 0.20 s', 'f = 1 / T = 1 / 0.20', 'f = 5 Hz'], e: 'Har soniyada beshta siqilish oʻtadi.', h: 'f = 1 / T.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is a longitudinal wave?', o: ['Ultrasound used in medical scans', 'Microwaves', 'Ripples on a pond', 'Light from a torch'], e: 'Ultrasound is sound above the range of human hearing — a longitudinal pressure wave.', h: 'Which one is a kind of sound?' },
    uz: { p: 'Quyidagilardan qaysi biri boʻylama toʻlqin?', o: ['Tibbiy tekshiruvlarda ishlatiladigan ultratovush', 'Mikrotoʻlqinlar', 'Hovuzdagi toʻlqinchalar', 'Fonar yorugʻligi'], e: 'Ultratovush — inson eshitish oraligʻidan yuqoridagi tovush, boʻylama bosim toʻlqini.', h: 'Qaysi biri tovushning bir turi?' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Both transverse and longitudinal waves obey the wave equation v = fλ.', e: 'True. The relationship comes from the wave moving one wavelength in one period, whatever the direction of the vibrations.', h: 'One wavelength per period.' },
    uz: { p: 'Koʻndalang ham, boʻylama ham toʻlqinlar v = fλ toʻlqin tenglamasiga boʻysunadi.', e: 'Toʻgʻri. Bu bogʻlanish tebranishlar yoʻnalishidan qatʼi nazar, toʻlqin bir davrda bir toʻlqin uzunligi masofani bosib oʻtishidan kelib chiqadi.', h: 'Har davrda bitta toʻlqin uzunligi.' },
  },
]);

export const wTransverseLong: Lesson = {
  id: 'w-transverse-long',
  title: 'Transverse and Longitudinal Waves',
  tagline: 'Across or along: two ways for a wave to wiggle',
  level: 1,
  hook: 'A football stadium crowd does a “Mexican wave”, and a slinky carries a push along its length. Both are waves — but the people and the coils move in completely different ways. How?',
  teaser: 'Next time: two different graphs that both look like a wave.',
  concepts: [
    { heading: 'Transverse waves', body: 'In a **transverse** wave the particles vibrate **at right angles** to the direction the wave travels: waves on ropes and strings, ripples on water, light and all electromagnetic waves, and seismic S-waves. They have **crests and troughs**.' },
    { heading: 'Longitudinal waves', body: 'In a **longitudinal** wave the particles vibrate **along** the direction of travel, making **compressions** (squeezed together) and **rarefactions** (spread out): sound, ultrasound and seismic P-waves. The wavelength is compression to compression.' },
    { heading: 'Energy, not matter', body: 'In both kinds, each particle only **vibrates about a fixed position**: the wave carries **energy**, not the material. A cork on a pond bobs in place as ripples pass.' },
    { heading: 'Telling them apart', body: 'Both obey **v = fλ** and both reflect, refract and diffract. Only transverse waves can be **polarised**. Mechanical waves need a medium; sound cannot cross a vacuum, but light can. Liquids cannot carry transverse S-waves — which revealed the Earth’s liquid outer core.' },
  ],
  formulas: [
    {
      name: 'Wave equation',
      expr: 'v = f λ',
      vars: [
        { sym: 'v', meaning: 'wave speed', unit: 'm/s' },
        { sym: 'f', meaning: 'frequency', unit: 'Hz' },
        { sym: 'λ', meaning: 'wavelength (crest to crest, or compression to compression)', unit: 'm' },
      ],
      note: 'Holds for transverse and longitudinal waves alike.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Each dot is an air molecule. Compressions travel; molecules only jiggle — the hallmark of a longitudinal wave.' },
  worked: {
    title: 'A slinky wave',
    steps: ['A slinky is pushed and pulled 3.0 times a second', 'Compressions are 0.40 m apart: λ = 0.40 m', 'v = fλ = 3.0 × 0.40 = 1.2 m/s', 'A ribbon tied to one coil moves back and forth but does not travel along'],
  },
  objectives: ['Describe the difference between transverse and longitudinal waves', 'Identify compressions, rarefactions, crests and troughs, and measure wavelengths', 'Give examples of each type and explain why waves transfer energy but not matter'],
  realWorld: 'Seismologists use the time gap between the faster P-waves and the slower S-waves at a seismometer to work out how far away an earthquake happened.',
  questions: typesQs.questions,
  review: ['Transverse: vibrations at right angles to travel (light, strings, S-waves).', 'Longitudinal: vibrations along travel, compressions and rarefactions (sound, P-waves).', 'Waves carry energy, not matter.', 'Only transverse waves can be polarised; v = fλ for both.'],
};

export const wTransverseLongUz: LessonPack = {
  c: [
    ['Koʻndalang toʻlqinlar', '**Koʻndalang** toʻlqinda zarralar toʻlqin tarqalayotgan yoʻnalishga **toʻgʻri burchak ostida** tebranadi: arqon va simlardagi toʻlqinlar, suvdagi toʻlqinchalar, yorugʻlik va barcha elektromagnit toʻlqinlar hamda seysmik S-toʻlqinlar. Ularning **doʻngliklari va chuqurliklari** bor.'],
    ['Boʻylama toʻlqinlar', '**Boʻylama** toʻlqinda zarralar tarqalish yoʻnalishi **boʻylab** tebranadi va **siqilishlar** (bir-biriga siqilgan) va **siyraklanishlar** (tarqalgan) hosil qiladi: tovush, ultratovush va seysmik P-toʻlqinlar. Toʻlqin uzunligi — siqilishdan siqilishgacha.'],
    ['Modda emas, energiya', 'Ikkala turda ham har bir zarra faqat **belgilangan holat atrofida tebranadi**: toʻlqin moddani emas, **energiya**ni tashiydi. Hovuzdagi pukak toʻlqinchalar oʻtayotganda joyida tebranadi.'],
    ['Ularni farqlash', 'Ikkalasi ham **v = fλ** ga boʻysunadi va ikkalasi ham qaytadi, sinadi va difraksiyalanadi. Faqat koʻndalang toʻlqinlar **qutblanishi** mumkin. Mexanik toʻlqinlarga muhit kerak; tovush vakuumdan oʻta olmaydi, yorugʻlik esa oʻta oladi. Suyuqliklar koʻndalang S-toʻlqinlarni tashiy olmaydi — bu Yerning suyuq tashqi yadrosini ochib berdi.'],
  ],
  f: [{ n: 'Toʻlqin tenglamasi', v: ['toʻlqin tezligi', 'chastota', 'toʻlqin uzunligi (doʻnglikdan doʻnglikkacha yoki siqilishdan siqilishgacha)'], note: 'Koʻndalang va boʻylama toʻlqinlar uchun birdek oʻrinli.' }],
  cap: 'Har bir nuqta — havo molekulasi. Siqilishlar tarqaladi; molekulalar faqat tebranadi — boʻylama toʻlqinning asosiy belgisi.',
  w: { t: 'Slinkidagi toʻlqin', s: ['Slinki soniyasiga 3.0 marta itariladi va tortiladi', 'Siqilishlar orasi 0.40 m: λ = 0.40 m', 'v = fλ = 3.0 × 0.40 = 1.2 m/s', 'Bitta oʻramga bogʻlangan lenta oldinga-orqaga harakatlanadi, lekin boʻylab ketmaydi'] },
  obj: ['Koʻndalang va boʻylama toʻlqinlar orasidagi farqni tavsiflash', 'Siqilish, siyraklanish, doʻnglik va chuqurliklarni aniqlash va toʻlqin uzunliklarini oʻlchash', 'Har bir turga misollar keltirish va nima uchun toʻlqinlar moddani emas, energiyani uzatishini tushuntirish'],
  rw: 'Seysmologlar zilzila qanchalik uzoqda roʻy berganini seysmometrdagi tezroq P-toʻlqinlar va sekinroq S-toʻlqinlar orasidagi vaqt farqidan aniqlaydi.',
  r: ['Koʻndalang: tebranishlar tarqalishga toʻgʻri burchak ostida (yorugʻlik, simlar, S-toʻlqinlar).', 'Boʻylama: tebranishlar tarqalish boʻylab, siqilish va siyraklanishlar (tovush, P-toʻlqinlar).', 'Toʻlqinlar moddani emas, energiyani tashiydi.', 'Faqat koʻndalang toʻlqinlar qutblanishi mumkin; ikkalasi uchun v = fλ.'],
  hk: 'Futbol stadionidagi tomoshabinlar “meksika toʻlqini”ni qiladi, slinki esa itarishni uzunligi boʻylab olib boradi. Ikkalasi ham toʻlqin — lekin odamlar va oʻramlar butunlay boshqacha harakatlanadi. Qanday qilib?',
  tz: 'Keyingi safar: ikkalasi ham toʻlqinga oʻxshaydigan ikki xil grafik.',
  q: typesQs.uz,
};

export const NEW_WAVES_2 = [
  { unitId: 'waves-u3', lesson: wShmGraphs, uz: wShmGraphsUz, title: 'Garmonik tebranish grafiklari', tagline: 'Siljish, tezlik va tezlanish bitta rasmda', prediction: { en: 'On a graph of a bouncing spring’s position against time, where do you think it is moving fastest: at the peaks, or where the line crosses the middle?', uz: 'Sakrayotgan prujina holatining vaqtga bogʻliqlik grafigida, sizningcha, u qayerda eng tez harakatlanadi: choʻqqilardami yoki chiziq oʻrtani kesib oʻtgan joydami?' } },
  { unitId: 'waves-u3', lesson: wMaxSpeed, uz: wMaxSpeedUz, title: 'Eng katta tezlik va tezlanish', tagline: 'Oʻrtada eng tez, chekkalarda eng kuchli tortish', prediction: { en: 'A tuning fork’s prongs move less than a millimetre. Do you think their acceleration is less than gravity’s, about the same, or far more?', uz: 'Kamerton tishlari bir millimetrdan kamroq harakatlanadi. Sizningcha, ularning tezlanishi gravitatsiyanikidan kammi, taxminan tengmi yoki ancha koʻpmi?' } },
  { unitId: 'waves-u1', lesson: wTransverseLong, uz: wTransverseLongUz, title: 'Koʻndalang va boʻylama toʻlqinlar', tagline: 'Koʻndalang yoki boʻylab: toʻlqin tebranishining ikki usuli', prediction: { en: 'When a sound reaches you from a speaker across the room, does any of the air from beside the speaker arrive at your ear?', uz: 'Xonaning narigi tomonidagi karnaydan tovush sizga yetib kelganda, karnay yonidagi havoning biror qismi qulogʻingizga yetib keladimi?' } },
];
