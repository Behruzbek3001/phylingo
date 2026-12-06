import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 4 (unit “Rocket Propulsion”): total impulse and thrust curves, model rocket flight, electric propulsion. */

// ─────────────────────────────── Thrust Curves and Total Impulse ───────────────────────────────

const imQs = bank('x-impulse', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'On a graph of thrust against time for a rocket motor, what does the area under the curve give?', o: ['The total impulse, equal to the change in momentum the motor can give', 'The peak thrust', 'The burn time', 'The mass of propellant'], e: 'Area = force × time = impulse, measured in newton-seconds (N s).', h: 'Force × time.' },
    uz: { p: 'Raketa dvigatelining tortish kuchi–vaqt grafigida egri chiziq ostidagi yuza nimani beradi?', o: ['Umumiy impulsni — dvigatel bera oladigan impuls oʻzgarishini', 'Eng katta tortish kuchini', 'Ishlash vaqtini', 'Yoqilgʻi massasini'], e: 'Yuza = kuch × vaqt = impuls, nyuton-soniyalarda (N s) oʻlchanadi.', h: 'Kuch × vaqt.' },
  },
  // 2
  {
    t: 'num', a: 16, u: 'N s', d: 1,
    en: { p: 'A motor gives an average thrust of 10 N for 1.6 s. What is its total impulse?', s: ['I = F_avg t', '= 10 × 1.6', '= 16 N s'], e: 'Total impulse is the single most useful number for comparing motors.', h: 'Average thrust × burn time.' },
    uz: { p: 'Dvigatel 1.6 s davomida oʻrtacha 10 N tortish kuchi beradi. Uning umumiy impulsi qancha?', s: ['I = F_oʻrt t', '= 10 × 1.6', '= 16 N s'], e: 'Umumiy impuls dvigatellarni solishtirish uchun eng foydali yagona son.', h: 'Oʻrtacha tortish kuchi × ishlash vaqti.' },
  },
  // 3
  {
    t: 'num', a: 9, u: 'N s', d: 2,
    en: { p: 'A thrust curve is a triangle that peaks at 12 N with a base of 0.5 s, followed by a steady 4.0 N for 1.5 s. What is the total impulse?', s: ['spike: ½ × 0.5 × 12 = 3 N s', 'plateau: 4.0 × 1.5 = 6 N s', 'I = 3 + 6 = 9 N s'], e: 'Split an awkward shape into simple triangles and rectangles, then add their areas.', h: 'Add a triangle and a rectangle.' },
    uz: { p: 'Tortish kuchi egri chizigʻi 12 N choʻqqili, asosi 0.5 s boʻlgan uchburchak, undan keyin 1.5 s davomida barqaror 4.0 N. Umumiy impuls qancha?', s: ['choʻqqi: ½ × 0.5 × 12 = 3 N s', 'tekis qism: 4.0 × 1.5 = 6 N s', 'I = 3 + 6 = 9 N s'], e: 'Noqulay shaklni oddiy uchburchak va toʻgʻri toʻrtburchaklarga boʻling, soʻng yuzalarini qoʻshing.', h: 'Uchburchak va toʻgʻri toʻrtburchakni qoʻshing.' },
  },
  // 4
  {
    t: 'num', a: 4.5, u: 'N', d: 2,
    en: { p: 'That motor (9 N s) burns for 2.0 s in total. What is its average thrust?', s: ['F_avg = I / t', '= 9 / 2.0', '= 4.5 N'], e: 'The average hides the spike: the peak was 12 N.', h: 'Impulse divided by time.' },
    uz: { p: 'Oʻsha dvigatel (9 N s) jami 2.0 s ishlaydi. Uning oʻrtacha tortish kuchi qancha?', s: ['F_oʻrt = I / t', '= 9 / 2.0', '= 4.5 N'], e: 'Oʻrtacha qiymat choʻqqini yashiradi: eng katta qiymat 12 N edi.', h: 'Impulsni vaqtga boʻling.' },
  },
  // 5
  {
    t: 'num', a: 18, u: 'm/s', d: 2,
    en: { p: 'Ignoring gravity and drag, what speed would a 0.50 kg rocket gain from a total impulse of 9 N s?', s: ['Δv = I / m', '= 9 / 0.50', '= 18 m/s'], e: 'Impulse equals the change in momentum: I = mΔv.', h: 'I = mΔv.' },
    uz: { p: 'Gravitatsiya va qarshilikni hisobga olmaganda, 0.50 kg li raketa 9 N s umumiy impulsdan qanday tezlik oladi?', s: ['Δv = I / m', '= 9 / 0.50', '= 18 m/s'], e: 'Impuls impuls oʻzgarishiga teng: I = mΔv.', h: 'I = mΔv.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Ignoring gravity and drag, two motors with the same total impulse give a rocket the same change in momentum, even if one burns twice as long.', e: 'True. A gentle push for longer can equal a hard push for a short time — the area under the curve is what counts.', h: 'Same area, same Δp.' },
    uz: { p: 'Gravitatsiya va qarshilikni hisobga olmaganda, umumiy impulsi bir xil ikki dvigatel, biri ikki baravar uzoq ishlasa ham, raketaga bir xil impuls oʻzgarishi beradi.', e: 'Toʻgʻri. Uzoqroq yumshoq itarish qisqa vaqtli kuchli itarishga teng boʻlishi mumkin — egri chiziq ostidagi yuza muhim.', h: 'Yuza bir xil — Δp bir xil.' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Model rocket motors are lettered by total impulse. Match each class with its range.', pairs: [['A', 'up to 2.5 N s'], ['B', '2.5 to 5 N s'], ['C', '5 to 10 N s'], ['D', '10 to 20 N s']], e: 'Each letter up the alphabet allows up to twice the total impulse of the one before.', h: 'Each letter doubles.' },
    uz: { p: 'Model raketa dvigatellari umumiy impulsiga qarab harflar bilan belgilanadi. Har bir sinfni uning oraligʻi bilan moslang.', pairs: [['A', '2.5 N s gacha'], ['B', '2.5 dan 5 N s gacha'], ['C', '5 dan 10 N s gacha'], ['D', '10 dan 20 N s gacha']], e: 'Alifbo boʻyicha har bir keyingi harf oldingisidan ikki baravargacha koʻp umumiy impulsga ruxsat beradi.', h: 'Har bir harf ikki baravar.' },
  },
  // 8
  {
    t: 'num', a: 40, u: 'N s', d: 2,
    en: { p: 'Following the doubling rule (D motors reach up to 20 N s), what is the maximum total impulse of an E motor?', s: ['E = 2 × D maximum', '= 2 × 20', '= 40 N s'], e: 'The scale continues up to huge motors used for high-power rocketry.', h: 'Double the D limit.' },
    uz: { p: 'Ikki baravar qoidasiga koʻra (D dvigatellar 20 N s gacha), E dvigatelning eng katta umumiy impulsi qancha?', s: ['E = 2 × D ning eng kattasi', '= 2 × 20', '= 40 N s'], e: 'Shkala yuqori quvvatli raketasozlikda ishlatiladigan ulkan dvigatellargacha davom etadi.', h: 'D chegarasini ikki baravar oshiring.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Many model motors start with a short, high spike of thrust. Why?', o: ['To get the rocket moving fast before it leaves the launch rod, while it is still slow and unstable', 'To save propellant for later', 'To make a louder noise', 'To cool the motor down'], e: 'Fins only steer once air flows over them quickly, so a fast start gives a straighter flight.', h: 'Leaving the rod at speed.' },
    uz: { p: 'Koʻplab model dvigatellar qisqa, yuqori tortish kuchi choʻqqisi bilan boshlanadi. Nima uchun?', o: ['Raketa sekin va beqaror ekan, uchirish sterjenidan chiqishdan oldin uni tez harakatga keltirish uchun', 'Yoqilgʻini keyinga tejash uchun', 'Kuchliroq shovqin chiqarish uchun', 'Dvigatelni sovutish uchun'], e: 'Stabilizatorlar faqat ular ustidan havo tez oqqanda yoʻnaltiradi, shuning uchun tez boshlash toʻgʻriroq parvoz beradi.', h: 'Sterjendan tezlik bilan chiqish.' },
  },
  // 10
  {
    t: 'num', a: 5.08, u: 'N s', d: 3, tol: 0.02,
    en: { p: 'A 0.20 kg rocket uses a 9.0 N s motor that burns for 2.0 s. Its weight acts the whole time. What is the net upward impulse? (g = 9.8 N/kg)', s: ['impulse of weight = m g t = 0.20 × 9.8 × 2.0 = 3.92 N s', 'net impulse = 9.0 − 3.92', '≈ 5.08 N s'], e: 'Gravity steals impulse throughout the burn — one reason short, powerful burns are used for launches.', h: 'Subtract the weight × time.' },
    uz: { p: '0.20 kg li raketa 2.0 s ishlaydigan 9.0 N s li dvigateldan foydalanadi. Uning ogʻirligi butun vaqt davomida taʼsir qiladi. Yuqoriga natijaviy impuls qancha? (g = 9.8 N/kg)', s: ['ogʻirlik impulsi = m g t = 0.20 × 9.8 × 2.0 = 3.92 N s', 'natijaviy impuls = 9.0 − 3.92', '≈ 5.08 N s'], e: 'Gravitatsiya ishlash davomida impulsni “oʻgʻirlaydi” — startda qisqa, kuchli ishlashdan foydalanish sabablaridan biri.', h: 'Ogʻirlik × vaqtni ayiring.' },
  },
  // 11
  {
    t: 'num', a: 25.4, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'With that net impulse of 5.08 N s, what speed does the 0.20 kg rocket have at burnout (ignoring drag and mass loss)?', s: ['v = I_net / m', '= 5.08 / 0.20', '≈ 25.4 m/s'], e: 'A simple impulse calculation predicts the burnout speed surprisingly well for small rockets.', h: 'I = mΔv.' },
    uz: { p: '5.08 N s natijaviy impuls bilan 0.20 kg li raketa dvigatel ishi tugaganda qanday tezlikka ega boʻladi (qarshilik va massa kamayishini hisobga olmaganda)?', s: ['v = I_nat / m', '= 5.08 / 0.20', '≈ 25.4 m/s'], e: 'Oddiy impuls hisobi kichik raketalar uchun dvigatel ishi tugashidagi tezlikni hayratlanarli darajada yaxshi bashorat qiladi.', h: 'I = mΔv.' },
  },
  // 12
  {
    t: 'num', a: 2.5, u: 's', d: 1,
    en: { p: 'A motor has a total impulse of 10 N s and an average thrust of 4.0 N. How long does it burn?', s: ['t = I / F_avg', '= 10 / 4.0', '= 2.5 s'], e: 'The same impulse can be delivered quickly or slowly.', h: 'Impulse divided by average thrust.' },
    uz: { p: 'Dvigatelning umumiy impulsi 10 N s, oʻrtacha tortish kuchi 4.0 N. U qancha vaqt ishlaydi?', s: ['t = I / F_oʻrt', '= 10 / 4.0', '= 2.5 s'], e: 'Bir xil impulsni tez yoki sekin berish mumkin.', h: 'Impulsni oʻrtacha tortish kuchiga boʻling.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes total impulse. Which line is wrong?', lines: ['Total impulse is the area under the thrust–time graph', 'It equals the change in momentum the motor can give', 'A motor with a higher peak thrust always has a larger total impulse', 'Total impulse is measured in newton-seconds'], e: 'A tall, short spike can have less area than a low, long burn. Peak thrust alone does not decide the total impulse.', h: 'Height is not area.' },
    uz: { p: 'Oʻquvchi umumiy impulsni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Umumiy impuls tortish kuchi–vaqt grafigi ostidagi yuza', 'U dvigatel bera oladigan impuls oʻzgarishiga teng', 'Eng katta tortish kuchi yuqoriroq dvigatelning umumiy impulsi doimo kattaroq', 'Umumiy impuls nyuton-soniyalarda oʻlchanadi'], e: 'Baland, qisqa choʻqqi past, uzoq ishlashdan kamroq yuzaga ega boʻlishi mumkin. Faqat eng katta tortish kuchi umumiy impulsni belgilamaydi.', h: 'Balandlik yuza emas.' },
  },
  // 14
  {
    t: 'order', d: 1,
    en: { p: 'Put the stages of a model rocket’s flight in order.', items: ['Ignition and powered climb', 'Burnout of the motor', 'Coasting up to apogee', 'The ejection charge releases the parachute'], e: 'The motor’s delay charge times the ejection to happen near apogee.', h: 'Burn, coast, deploy.' },
    uz: { p: 'Model raketa parvozi bosqichlarini tartiblang.', items: ['Yonish va dvigatel bilan koʻtarilish', 'Dvigatel ishining tugashi', 'Apogeygacha inersiya bilan koʻtarilish', 'Ajratish zaryadi parashyutni chiqaradi'], e: 'Dvigatelning sekinlatish zaryadi ajratishni apogey yaqinida sodir boʻladigan qilib vaqtlaydi.', h: 'Yonish, inersiya, ochilish.' },
  },
  // 15
  {
    t: 'fill', a: 10, u: 'N s', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A motor giving an average thrust of 5.0 N for 2.0 s has a total impulse of ___ N s.', e: 'I = F t = 5.0 × 2.0 = 10 N s, the top of the C class.', h: 'Force × time.' },
    uz: { p: 'Gapni toʻldiring.', sen: '2.0 s davomida oʻrtacha 5.0 N tortish kuchi beradigan dvigatelning umumiy impulsi ___ N s.', e: 'I = F t = 5.0 × 2.0 = 10 N s, C sinfining yuqori chegarasi.', h: 'Kuch × vaqt.' },
  },
  // 16
  {
    t: 'num', a: 7, u: 'N s', d: 3,
    en: { p: 'Thrust readings at 0, 0.5, 1.0 and 1.5 s are 0, 8, 6 and 0 N. Using trapeziums, estimate the total impulse.', s: ['(0 + 8) / 2 × 0.5 = 2 N s; (8 + 6) / 2 × 0.5 = 3.5 N s', '(6 + 0) / 2 × 0.5 = 1.5 N s', 'I = 2 + 3.5 + 1.5 = 7 N s'], e: 'The trapezium rule turns a set of readings into an area.', h: 'Average of each pair × 0.5 s.' },
    uz: { p: '0, 0.5, 1.0 va 1.5 s dagi tortish kuchi koʻrsatkichlari 0, 8, 6 va 0 N. Trapetsiyalar yordamida umumiy impulsni baholang.', s: ['(0 + 8) / 2 × 0.5 = 2 N s; (8 + 6) / 2 × 0.5 = 3.5 N s', '(6 + 0) / 2 × 0.5 = 1.5 N s', 'I = 2 + 3.5 + 1.5 = 7 N s'], e: 'Trapetsiya qoidasi oʻlchovlar toʻplamini yuzaga aylantiradi.', h: 'Har bir juftlik oʻrtachasi × 0.5 s.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Impulse (N s) has the same units as momentum (kg m/s).', e: 'True. 1 N s = 1 kg m/s², × s = 1 kg m/s, because impulse is a change in momentum.', h: 'N = kg m/s².' },
    uz: { p: 'Impuls (N s) impuls miqdori (kg m/s) bilan bir xil birlikka ega.', e: 'Toʻgʻri. 1 N s = 1 kg m/s² × s = 1 kg m/s, chunki kuch impulsi — impuls miqdorining oʻzgarishi.', h: 'N = kg m/s².' },
  },
  // 18
  {
    t: 'num', a: 9.6, u: 'N s', d: 2,
    en: { p: 'A model motor ejects 0.012 kg of exhaust at an average speed of 800 m/s. What total impulse does it give?', s: ['I = m vₑ', '= 0.012 × 800', '= 9.6 N s'], e: 'The momentum carried by the exhaust equals the impulse given to the rocket.', h: 'Momentum of all the exhaust.' },
    uz: { p: 'Model dvigatel oʻrtacha 800 m/s tezlikda 0.012 kg chiqindi gaz chiqaradi. U qanday umumiy impuls beradi?', s: ['I = m vₑ', '= 0.012 × 800', '= 9.6 N s'], e: 'Chiqindi gaz olib ketgan impuls raketaga berilgan impulsga teng.', h: 'Butun chiqindi gaz impulsi.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are crewed rockets not launched with a single, enormous, very short burst of thrust, even if it gave the same impulse?', o: ['The acceleration would be far too large for the crew and the rocket’s structure', 'Short bursts give less momentum', 'Short bursts use no propellant', 'The rocket would go backwards'], e: 'The same change in momentum over a very short time means an enormous force and acceleration.', h: 'Short time, huge force.' },
    uz: { p: 'Nima uchun ekipajli raketalar, hatto bir xil impuls bersa ham, bitta ulkan, juda qisqa tortish kuchi zarbasi bilan uchirilmaydi?', o: ['Tezlanish ekipaj va raketa konstruksiyasi uchun haddan tashqari katta boʻlardi', 'Qisqa zarbalar kamroq impuls beradi', 'Qisqa zarbalar yoqilgʻi sarflamaydi', 'Raketa orqaga ketardi'], e: 'Juda qisqa vaqtdagi bir xil impuls oʻzgarishi ulkan kuch va tezlanishni bildiradi.', h: 'Qisqa vaqt — ulkan kuch.' },
  },
  // 20
  {
    t: 'num', a: 7, u: 'N s', d: 3, practical: true,
    en: { p: 'Practical: in the rocket lab, a force sensor logs a motor every 0.25 s: 0, 6, 10, 8, 4 and 0 N. Use the trapezium rule to estimate the total impulse.', s: ['pair averages: 3, 8, 9, 6, 2 N', 'sum = 28 N', 'I = 28 × 0.25 = 7 N s'], e: 'A C-class motor (5–10 N s). Real thrust curves are measured exactly like this on a test stand.', h: 'Add the pair averages, then × 0.25 s.' },
    uz: { p: 'Amaliy: raketa laboratoriyasida kuch datchigi dvigatelni har 0.25 s da yozib boradi: 0, 6, 10, 8, 4 va 0 N. Umumiy impulsni trapetsiya qoidasi bilan baholang.', s: ['juftliklar oʻrtachasi: 3, 8, 9, 6, 2 N', 'yigʻindi = 28 N', 'I = 28 × 0.25 = 7 N s'], e: 'C sinfidagi dvigatel (5–10 N s). Haqiqiy tortish kuchi egri chiziqlari sinov stendida aynan shunday oʻlchanadi.', h: 'Juftlik oʻrtachalarini qoʻshing, soʻng × 0.25 s.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why does the force sensor record many readings every second?', o: ['The thrust changes quickly, so frequent readings capture the curve’s shape and give an accurate area', 'Frequent readings make the motor burn longer', 'It keeps the sensor warm', 'Only the first reading matters'], e: 'With too few readings you would miss the spike and get the area wrong.', h: 'Capture the shape.' },
    uz: { p: 'Amaliy: nima uchun kuch datchigi har soniyada koʻplab oʻlchov yozadi?', o: ['Tortish kuchi tez oʻzgaradi, shuning uchun tez-tez oʻlchash egri chiziq shaklini ushlab, aniq yuza beradi', 'Tez-tez oʻlchash dvigatelni uzoqroq yondiradi', 'Bu datchikni issiq saqlaydi', 'Faqat birinchi oʻlchov muhim'], e: 'Oʻlchovlar juda kam boʻlsa, choʻqqini oʻtkazib yuborib, yuzani notoʻgʻri topardingiz.', h: 'Shaklni ushlang.' },
  },
  // 22
  {
    t: 'num', a: 79.3, u: 's', d: 3, tol: 0.02,
    en: { p: 'That 7.0 N s motor burned 0.0090 kg of propellant. What is its specific impulse? (I_sp = I / (m g₀), g₀ = 9.81 m/s²)', s: ['I_sp = I / (m g₀)', '= 7.0 / (0.0090 × 9.81)', '≈ 79.3 s'], e: 'Typical of black-powder model motors.', h: 'Total impulse per unit weight of propellant.' },
    uz: { p: 'Oʻsha 7.0 N s li dvigatel 0.0090 kg yoqilgʻi yoqdi. Uning solishtirma impulsi qancha? (I_sp = I / (m g₀), g₀ = 9.81 m/s²)', s: ['I_sp = I / (m g₀)', '= 7.0 / (0.0090 × 9.81)', '≈ 79.3 s'], e: 'Qora poroxli model dvigatellar uchun odatiy.', h: 'Yoqilgʻining birlik ogʻirligiga umumiy impuls.' },
  },
  // 23
  {
    t: 'num', a: 46.7, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'Ignoring gravity and drag, what speed would 7.0 N s give a 0.15 kg rocket?', s: ['Δv = I / m', '= 7.0 / 0.15', '≈ 46.7 m/s'], e: 'Lighter rockets get more speed from the same motor.', h: 'Δv = I / m.' },
    uz: { p: 'Gravitatsiya va qarshilikni hisobga olmaganda, 7.0 N s 0.15 kg li raketaga qanday tezlik berardi?', s: ['Δv = I / m', '= 7.0 / 0.15', '≈ 46.7 m/s'], e: 'Yengilroq raketalar bir xil dvigateldan koʻproq tezlik oladi.', h: 'Δv = I / m.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Even with constant thrust, a rocket’s acceleration increases during the burn. Why?', o: ['Propellant is used up, so the mass falls and the same force gives a larger acceleration', 'The thrust secretly increases', 'Gravity switches off as it climbs', 'The air pushes it from below'], e: 'a = F / m: as m falls, a rises — large rockets can end their burn at several g.', h: 'a = F / m.' },
    uz: { p: 'Tortish kuchi oʻzgarmas boʻlsa ham, ishlash davomida raketa tezlanishi ortadi. Nima uchun?', o: ['Yoqilgʻi sarflanadi, shuning uchun massa kamayadi va bir xil kuch kattaroq tezlanish beradi', 'Tortish kuchi yashirincha ortadi', 'Koʻtarilgan sari gravitatsiya oʻchadi', 'Havo uni pastdan itaradi'], e: 'a = F / m: m kamaygan sari a ortadi — katta raketalar ishini bir necha g bilan tugatishi mumkin.', h: 'a = F / m.' },
  },
  // 25
  {
    t: 'num', a: 12.7, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'A 0.20 kg rocket has an average thrust of 4.5 N. What is its average upward acceleration? (weight = 0.20 × 9.8 N)', s: ['F_net = 4.5 − 0.20 × 9.8 = 2.54 N', 'a = F_net / m = 2.54 / 0.20', '≈ 12.7 m/s²'], e: 'About 1.3 g upwards, on top of feeling normal gravity.', h: 'Subtract the weight first.' },
    uz: { p: '0.20 kg li raketaning oʻrtacha tortish kuchi 4.5 N. Uning oʻrtacha yuqoriga tezlanishi qancha? (ogʻirlik = 0.20 × 9.8 N)', s: ['F_nat = 4.5 − 0.20 × 9.8 = 2.54 N', 'a = F_nat / m = 2.54 / 0.20', '≈ 12.7 m/s²'], e: 'Odatiy gravitatsiyani his qilishdan tashqari yuqoriga taxminan 1.3 g.', h: 'Avval ogʻirlikni ayiring.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Doubling the burn time at the same average thrust doubles the total impulse.', e: 'True. I = F_avg × t, so twice the time at the same force gives twice the area.', h: 'I = F_avg × t.' },
    uz: { p: 'Bir xil oʻrtacha tortish kuchida ishlash vaqtini ikki baravar oshirish umumiy impulsni ham ikki baravar oshiradi.', e: 'Toʻgʻri. I = F_oʻrt × t, demak bir xil kuchda ikki baravar vaqt ikki baravar yuza beradi.', h: 'I = F_oʻrt × t.' },
  },
]);

export const xImpulse: Lesson = {
  id: 'x-impulse',
  title: 'Thrust Curves and Total Impulse',
  tagline: 'The area under the push',
  level: 2,
  hook: 'Two rocket motors can look identical and weigh the same, yet one may push hard for half a second while the other pushes gently for three. Which sends the rocket higher? The answer is hidden in the area under a graph.',
  teaser: 'Next time: launching, coasting and landing a model rocket — and predicting how high it goes.',
  concepts: [
    { heading: 'Thrust curves', body: 'A motor’s thrust changes as it burns. A **thrust–time graph** often shows a quick **spike** to get the rocket moving, then a lower, steadier **plateau**.' },
    { heading: 'Total impulse', body: 'The **area under the thrust–time curve** is the **total impulse I = F_avg Δt**, in **N s**. It equals the change in momentum the motor can give: **I = mΔv**. Model motors are lettered by it: each letter doubles.' },
    { heading: 'Finding the area', body: 'Split the curve into **triangles and rectangles**, or use the **trapezium rule** on a series of readings. Average thrust = total impulse ÷ burn time.' },
    { heading: 'Gravity and mass', body: 'While the motor burns, the rocket’s **weight** removes impulse mgΔt, so the net impulse is smaller. As propellant burns, the **mass falls** and the acceleration rises.' },
  ],
  formulas: [
    {
      name: 'Total impulse',
      expr: 'I = F_avg Δt',
      vars: [
        { sym: 'I', meaning: 'total impulse', unit: 'N s' },
        { sym: 'F_avg', meaning: 'average thrust', unit: 'N' },
        { sym: 'Δt', meaning: 'burn time', unit: 's' },
      ],
      note: 'I = area under the thrust–time graph = change in momentum mΔv. Net impulse = I − mgΔt when lifting off vertically.',
    },
  ],
  visual: { kind: 'rocket', params: { mode: 'thrust' }, caption: 'Change the propellant flow: a bigger flow gives more thrust but empties the tank sooner. The total impulse depends on both.' },
  worked: {
    title: 'A motor with a spike',
    steps: ['Spike: a triangle of height 12 N and base 0.5 s gives ½ × 0.5 × 12 = 3 N s', 'Plateau: 4.0 N for 1.5 s gives 6 N s', 'Total impulse I = 3 + 6 = 9 N s', 'Average thrust = 9 / 2.0 = 4.5 N'],
  },
  objectives: ['Find total impulse as the area under a thrust–time graph', 'Use I = F_avg Δt and I = mΔv', 'Account for gravity during the burn and estimate burnout speed'],
  realWorld: 'Every model rocket motor sold is tested on a thrust stand, and its certified thrust curve is published so that flyers can simulate their flights before launch.',
  questions: imQs.questions,
  review: ['Total impulse = area under the thrust–time graph.', 'I = F_avg Δt = mΔv, in N s.', 'Use triangles, rectangles or trapeziums to find the area.', 'Weight removes mgΔt of impulse during a vertical burn.'],
};

export const xImpulseUz: LessonPack = {
  c: [
    ['Tortish kuchi egri chiziqlari', 'Dvigatelning tortish kuchi yonish davomida oʻzgaradi. **Tortish kuchi–vaqt grafigi** koʻpincha raketani harakatga keltirish uchun tez **choʻqqini**, keyin pastroq, barqarorroq **tekis qismni** koʻrsatadi.'],
    ['Umumiy impuls', '**Tortish kuchi–vaqt egri chizigʻi ostidagi yuza** — **umumiy impuls I = F_oʻrt Δt**, **N s** da. U dvigatel bera oladigan impuls oʻzgarishiga teng: **I = mΔv**. Model dvigatellar unga qarab harflar bilan belgilanadi: har bir harf ikki baravar.'],
    ['Yuzani topish', 'Egri chiziqni **uchburchak va toʻgʻri toʻrtburchaklarga** boʻling yoki oʻlchovlar qatoriga **trapetsiya qoidasini** qoʻllang. Oʻrtacha tortish kuchi = umumiy impuls ÷ ishlash vaqti.'],
    ['Gravitatsiya va massa', 'Dvigatel ishlayotganda raketaning **ogʻirligi** mgΔt impulsni olib qoʻyadi, shuning uchun natijaviy impuls kichikroq. Yoqilgʻi yongan sari **massa kamayadi** va tezlanish ortadi.'],
  ],
  f: [{ n: 'Umumiy impuls', v: ['umumiy impuls', 'oʻrtacha tortish kuchi', 'ishlash vaqti'], note: 'I = tortish kuchi–vaqt grafigi ostidagi yuza = impuls oʻzgarishi mΔv. Vertikal koʻtarilishda natijaviy impuls = I − mgΔt.' }],
  cap: 'Yoqilgʻi oqimini oʻzgartiring: kattaroq oqim koʻproq tortish kuchi beradi, lekin bakni tezroq boʻshatadi. Umumiy impuls ikkalasiga ham bogʻliq.',
  w: { t: 'Choʻqqili dvigatel', s: ['Choʻqqi: balandligi 12 N va asosi 0.5 s boʻlgan uchburchak ½ × 0.5 × 12 = 3 N s beradi', 'Tekis qism: 1.5 s davomida 4.0 N 6 N s beradi', 'Umumiy impuls I = 3 + 6 = 9 N s', 'Oʻrtacha tortish kuchi = 9 / 2.0 = 4.5 N'] },
  obj: ['Umumiy impulsni tortish kuchi–vaqt grafigi ostidagi yuza sifatida topish', 'I = F_oʻrt Δt va I = mΔv dan foydalanish', 'Ishlash davomida gravitatsiyani hisobga olish va dvigatel ishi tugashidagi tezlikni baholash'],
  rw: 'Sotiladigan har bir model raketa dvigateli tortish kuchi stendida sinaladi va uning tasdiqlangan egri chizigʻi eʼlon qilinadi, shunda raketasozlar parvozlarini uchirishdan oldin modellashtira oladi.',
  r: ['Umumiy impuls = tortish kuchi–vaqt grafigi ostidagi yuza.', 'I = F_oʻrt Δt = mΔv, N s da.', 'Yuzani topish uchun uchburchak, toʻgʻri toʻrtburchak yoki trapetsiyalardan foydalaning.', 'Vertikal ishlashda ogʻirlik mgΔt impulsni olib qoʻyadi.'],
  hk: 'Ikki raketa dvigateli bir xil koʻrinishi va bir xil vaznda boʻlishi mumkin, lekin biri yarim soniya kuchli itaradi, ikkinchisi esa uch soniya yumshoq itaradi. Qaysi biri raketani balandroq yuboradi? Javob grafik ostidagi yuzada yashiringan.',
  tz: 'Keyingi safar: model raketani uchirish, inersiya bilan koʻtarilish va qoʻndirish — va u qanchalik balandga chiqishini bashorat qilish.',
  q: imQs.uz,
};

// ─────────────────────────────── Model Rocket Flight ───────────────────────────────

const mrQs = bank('x-model-rockets', [
  // 1
  {
    t: 'num', a: 81.6, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A model rocket is moving straight up at 40 m/s when its motor burns out. Ignoring drag, how much higher does it coast? (h = v² / 2g, g = 9.8 m/s²)', s: ['h = v² / (2g)', '= 40² / (2 × 9.8)', '≈ 81.6 m'], e: 'After burnout the rocket is a projectile: its kinetic energy turns into height.', h: 'Kinetic energy becomes potential energy.' },
    uz: { p: 'Model raketa dvigateli ishini tugatganda u 40 m/s tezlikda toʻgʻri yuqoriga harakatlanmoqda. Qarshilikni hisobga olmaganda, u yana qanchalik baland inersiya bilan koʻtariladi? (h = v² / 2g, g = 9.8 m/s²)', s: ['h = v² / (2g)', '= 40² / (2 × 9.8)', '≈ 81.6 m'], e: 'Dvigatel ishi tugagach, raketa otilgan jismga aylanadi: uning kinetik energiyasi balandlikka aylanadi.', h: 'Kinetik energiya potensial energiyaga aylanadi.' },
  },
  // 2
  {
    t: 'num', a: 111.6, u: 'm', d: 2, tol: 0.02,
    en: { p: 'The motor burned out at a height of 30 m. What is the predicted apogee (highest point)?', s: ['apogee = burnout height + coast height', '= 30 + 81.6', '≈ 111.6 m'], e: 'Most of a model rocket’s height is gained while coasting, not while the motor burns.', h: 'Add the two heights.' },
    uz: { p: 'Dvigatel 30 m balandlikda ishini tugatgan. Bashorat qilingan apogey (eng yuqori nuqta) qancha?', s: ['apogey = dvigatel tugagan balandlik + inersiya balandligi', '= 30 + 81.6', '≈ 111.6 m'], e: 'Model raketa balandligining koʻp qismi dvigatel ishlayotganda emas, inersiya bilan koʻtarilishda olinadi.', h: 'Ikki balandlikni qoʻshing.' },
  },
  // 3
  {
    t: 'num', a: 4.08, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long does the rocket coast from 40 m/s at burnout up to apogee?', s: ['t = v / g', '= 40 / 9.8', '≈ 4.08 s'], e: 'A motor with a 4 s delay would fire the ejection charge close to apogee.', h: 'Speed falls by 9.8 m/s each second.' },
    uz: { p: 'Raketa dvigatel tugagandagi 40 m/s dan apogeygacha qancha vaqt inersiya bilan koʻtariladi?', s: ['t = v / g', '= 40 / 9.8', '≈ 4.08 s'], e: '4 s sekinlatgichli dvigatel ajratish zaryadini apogeyga yaqin portlatardi.', h: 'Tezlik har soniyada 9.8 m/s ga kamayadi.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why does a model rocket motor have a delay before its ejection charge fires?', o: ['To let the rocket coast up to apogee, where it is moving slowest, before the parachute opens', 'To make the motor burn longer', 'To let the rocket cool down before landing', 'To wait until the rocket lands'], e: 'Opening at high speed could rip the parachute; opening too late leaves too little height for it to work.', h: 'Open near the top.' },
    uz: { p: 'Nima uchun model raketa dvigatelida ajratish zaryadi portlashidan oldin kechikish bor?', o: ['Parashyut ochilishidan oldin raketa eng sekin harakatlanadigan apogeygacha inersiya bilan koʻtarilishiga imkon berish uchun', 'Dvigatelni uzoqroq yondirish uchun', 'Qoʻnishdan oldin raketa sovishi uchun', 'Raketa qoʻngunicha kutish uchun'], e: 'Katta tezlikda ochilish parashyutni yirtib yuborishi mumkin; juda kech ochilish esa uning ishlashi uchun juda oz balandlik qoldiradi.', h: 'Tepaga yaqin oching.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What condition makes a model rocket fly straight (stable)?', o: ['The centre of gravity must be ahead of the centre of pressure, so the fins turn the nose back into the airflow', 'The centre of gravity must be behind the centre of pressure', 'Both centres must be at the same point', 'The fins must be at the front'], e: 'Like a weathervane or a dart, a rocket with its CP behind its CG points into the wind.', h: 'Weight forward, fins back.' },
    uz: { p: 'Qanday shart model raketani toʻgʻri (barqaror) uchiradi?', o: ['Ogʻirlik markazi bosim markazidan oldinda boʻlishi kerak, shunda stabilizatorlar burunni havo oqimiga qaytaradi', 'Ogʻirlik markazi bosim markazidan orqada boʻlishi kerak', 'Ikki markaz bir nuqtada boʻlishi kerak', 'Stabilizatorlar oldinda boʻlishi kerak'], e: 'Flyuger yoki dart kabi, bosim markazi ogʻirlik markazidan orqada boʻlgan raketa shamolga qarab yoʻnaladi.', h: 'Ogʻirlik oldinda, stabilizatorlar orqada.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Adding a little weight to the nose moves the centre of gravity forwards and makes a rocket more stable.', e: 'True — though too much weight lowers the apogee.', h: 'Where does the CG move?' },
    uz: { p: 'Burunga biroz yuk qoʻshish ogʻirlik markazini oldinga siljitadi va raketani barqarorroq qiladi.', e: 'Toʻgʻri — lekin juda koʻp yuk apogeyni pasaytiradi.', h: 'Ogʻirlik markazi qayerga siljiydi?' },
  },
  // 7
  {
    t: 'num', a: 1.5, u: '', d: 2,
    en: { p: 'A rocket of diameter 4.0 cm has its centre of gravity 30 cm from the nose and its centre of pressure 36 cm from the nose. What is its stability margin in calibres (body diameters)?', s: ['margin = (x_CP − x_CG) / d', '= (36 − 30) / 4.0', '= 1.5'], e: 'One to two calibres is a common rule of thumb for a stable model rocket.', h: 'Gap divided by diameter.' },
    uz: { p: 'Diametri 4.0 sm boʻlgan raketaning ogʻirlik markazi burundan 30 sm, bosim markazi esa burundan 36 sm uzoqlikda. Uning barqarorlik zaxirasi necha kalibr (korpus diametri)?', s: ['zaxira = (x_BM − x_OM) / d', '= (36 − 30) / 4.0', '= 1.5'], e: 'Bir-ikki kalibr barqaror model raketa uchun keng tarqalgan amaliy qoida.', h: 'Oraliqni diametrga boʻling.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its meaning.', pairs: [['Centre of gravity', 'the balance point of the rocket'], ['Centre of pressure', 'where the total aerodynamic force acts'], ['Fins', 'move the centre of pressure towards the tail'], ['Launch rod', 'guides the rocket until it is fast enough to be stable']], e: 'Builders check stability by balancing the rocket on a finger and swinging it round on a string.', h: 'Balance, air force, fins, guide.' },
    uz: { p: 'Har bir atamani uning maʼnosi bilan moslang.', pairs: [['Ogʻirlik markazi', 'raketaning muvozanat nuqtasi'], ['Bosim markazi', 'umumiy aerodinamik kuch qoʻyilgan nuqta'], ['Stabilizatorlar', 'bosim markazini dumga qarab siljitadi'], ['Uchirish sterjeni', 'raketa barqaror boʻlishi uchun yetarlicha tezlashguncha uni yoʻnaltiradi']], e: 'Konstruktorlar barqarorlikni raketani barmoqda muvozanatlab va ipda aylantirib tekshiradi.', h: 'Muvozanat, havo kuchi, stabilizatorlar, yoʻnaltiruvchi.' },
  },
  // 9
  {
    t: 'num', a: 1.69, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A rocket needs 13 m/s to be stable when it leaves its launch rod. If it accelerates at 50 m/s², how long must the rod be? (s = v² / 2a)', s: ['s = v² / (2a)', '= 13² / (2 × 50)', '≈ 1.69 m'], e: 'A rocket that leaves the rod too slowly can weathercock into the wind or wobble.', h: 'Same equation as a take-off run.' },
    uz: { p: 'Raketa uchirish sterjenidan chiqishda barqaror boʻlishi uchun 13 m/s kerak. Agar u 50 m/s² bilan tezlansa, sterjen qanchalik uzun boʻlishi kerak? (s = v² / 2a)', s: ['s = v² / (2a)', '= 13² / (2 × 50)', '≈ 1.69 m'], e: 'Sterjendan juda sekin chiqqan raketa shamolga qarab burilishi yoki chayqalishi mumkin.', h: 'Havoga koʻtarilish yugurishidagi tenglamaning oʻzi.' },
  },
  // 10
  {
    t: 'num', a: 4.67, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A 0.20 kg rocket descends under a parachute of area 0.10 m² with C_d = 1.5 in air of density 1.2 kg/m³. What is its terminal speed? (v = √(2mg / (ρ C_d A)), g = 9.8 N/kg)', s: ['v = √(2mg / (ρ C_d A))', '= √(3.92 / (1.2 × 1.5 × 0.10))', '≈ 4.67 m/s'], e: 'At terminal speed drag balances weight, so the rocket lands gently.', h: 'Drag = weight at terminal speed.' },
    uz: { p: '0.20 kg li raketa zichligi 1.2 kg/m³ boʻlgan havoda yuzasi 0.10 m², C_d = 1.5 boʻlgan parashyut ostida tushadi. Uning chegaraviy tezligi qancha? (v = √(2mg / (ρ C_d A)), g = 9.8 N/kg)', s: ['v = √(2mg / (ρ C_d A))', '= √(3.92 / (1.2 × 1.5 × 0.10))', '≈ 4.67 m/s'], e: 'Chegaraviy tezlikda qarshilik ogʻirlikni muvozanatlaydi, shuning uchun raketa ohista qoʻnadi.', h: 'Chegaraviy tezlikda qarshilik = ogʻirlik.' },
  },
  // 11
  {
    t: 'num', a: 23.6, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long does the rocket take to fall 110 m at a steady 4.67 m/s?', s: ['t = h / v', '= 110 / 4.67', '≈ 23.6 s'], e: 'Nearly half a minute drifting in the wind.', h: 'Height divided by speed.' },
    uz: { p: 'Raketa barqaror 4.67 m/s tezlikda 110 m tushishi uchun qancha vaqt ketadi?', s: ['t = h / v', '= 110 / 4.67', '≈ 23.6 s'], e: 'Shamolda qariyb yarim daqiqa suzib yurish.', h: 'Balandlikni tezlikka boʻling.' },
  },
  // 12
  {
    t: 'num', a: 70.7, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A 3.0 m/s wind blows during that 23.6 s descent. How far does the rocket drift?', s: ['drift = wind speed × time', '= 3.0 × 23.6', '≈ 70.7 m'], e: 'On windy days flyers use smaller parachutes or streamers to reduce drift.', h: 'Wind speed × time.' },
    uz: { p: 'Oʻsha 23.6 s tushish davomida 3.0 m/s shamol esadi. Raketa qanchalik uzoqqa suriladi?', s: ['surilish = shamol tezligi × vaqt', '= 3.0 × 23.6', '≈ 70.7 m'], e: 'Shamolli kunlarda raketasozlar surilishni kamaytirish uchun kichikroq parashyut yoki lentalardan foydalanadi.', h: 'Shamol tezligi × vaqt.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 1,
    en: { p: 'A student describes a model rocket flight. Which line is wrong?', lines: ['The rocket accelerates while the motor burns', 'It keeps climbing after burnout, slowing down', 'It reaches its highest speed at apogee', 'The parachute should open near apogee'], e: 'At apogee the vertical speed is ZERO. The highest speed is reached at burnout.', h: 'What is the speed at the top?' },
    uz: { p: 'Oʻquvchi model raketa parvozini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Dvigatel ishlayotganda raketa tezlanadi', 'Dvigatel tugagach u sekinlashib koʻtarilishda davom etadi', 'U eng katta tezlikka apogeyda erishadi', 'Parashyut apogey yaqinida ochilishi kerak'], e: 'Apogeyda vertikal tezlik NOLGA teng. Eng katta tezlikka dvigatel ishi tugaganda erishiladi.', h: 'Tepada tezlik qancha?' },
  },
  // 14
  {
    t: 'order', d: 1,
    en: { p: 'Put these moments of a flight in time order.', items: ['Lift-off from the pad', 'Motor burnout', 'Apogee', 'Touchdown under the parachute'], e: 'Burnout comes after a second or two; apogee several seconds later.', h: 'From the pad back to the ground.' },
    uz: { p: 'Parvozning bu paytlarini vaqt boʻyicha tartiblang.', items: ['Maydonchadan koʻtarilish', 'Dvigatel ishining tugashi', 'Apogey', 'Parashyut ostida yerga tegish'], e: 'Dvigatel ishi bir-ikki soniyadan keyin, apogey esa bir necha soniyadan keyin.', h: 'Maydonchadan yerga qaytguncha.' },
  },
  // 15
  {
    t: 'fill', a: 5, u: 's', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A rocket moving upwards at 49 m/s at burnout coasts for about ___ s before reaching apogee (g = 9.8 m/s²).', e: 't = v / g = 49 / 9.8 = 5 s, ignoring drag.', h: 't = v / g.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Dvigatel tugaganda 49 m/s tezlikda yuqoriga harakatlanayotgan raketa apogeyga yetguncha taxminan ___ s inersiya bilan koʻtariladi (g = 9.8 m/s²).', e: 'Qarshilikni hisobga olmaganda t = v / g = 49 / 9.8 = 5 s.', h: 't = v / g.' },
  },
  // 16
  {
    t: 'num', a: 119, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A tracker 100 m from the pad sees the rocket’s apogee at an elevation of 50°. Estimate the apogee height. (tan 50° ≈ 1.192)', s: ['h = d tan θ', '= 100 × 1.192', '≈ 119 m'], e: 'Simple trigonometry turns an angle measurement into a height.', h: 'Height = distance × tan θ.' },
    uz: { p: 'Maydonchadan 100 m uzoqlikdagi kuzatuvchi raketa apogeyini 50° balandlik burchagida koʻradi. Apogey balandligini baholang. (tan 50° ≈ 1.192)', s: ['h = d tan θ', '= 100 × 1.192', '≈ 119 m'], e: 'Oddiy trigonometriya burchak oʻlchovini balandlikka aylantiradi.', h: 'Balandlik = masofa × tan θ.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Air drag makes a real rocket’s apogee lower than the v² / 2g prediction.', e: 'True. Drag slows the rocket during the coast as well as gravity, so real flights fall short of the drag-free estimate.', h: 'Drag also slows it.' },
    uz: { p: 'Havo qarshiligi haqiqiy raketa apogeyini v² / 2g bashoratidan pastroq qiladi.', e: 'Toʻgʻri. Inersiya bilan koʻtarilishda raketani gravitatsiyadan tashqari qarshilik ham sekinlashtiradi, shuning uchun haqiqiy parvozlar qarshiliksiz bahodan qisqa chiqadi.', h: 'Qarshilik ham sekinlashtiradi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens if a rocket’s centre of gravity is behind its centre of pressure?', o: ['It is unstable: it tumbles or loops instead of flying straight', 'It flies higher than normal', 'It flies perfectly straight', 'Its parachute opens early'], e: 'Any small turn makes the air push it further off course, so it cartwheels.', h: 'Fins in front of the weight.' },
    uz: { p: 'Agar raketaning ogʻirlik markazi bosim markazidan orqada boʻlsa nima boʻladi?', o: ['U beqaror: toʻgʻri uchish oʻrniga umbaloq oshadi yoki halqa yasaydi', 'U odatdagidan balandroq uchadi', 'U mutlaqo toʻgʻri uchadi', 'Uning parashyuti erta ochiladi'], e: 'Har qanday kichik burilish havoning uni yoʻldan yanada chetga itarishiga olib keladi, shuning uchun u aylanib ketadi.', h: 'Stabilizatorlar ogʻirlikdan oldinda.' },
  },
  // 19
  {
    t: 'num', a: 160, u: 'J', d: 1,
    en: { p: 'What kinetic energy does a 0.20 kg rocket have at burnout at 40 m/s?', s: ['Eₖ = ½ m v²', '= 0.5 × 0.20 × 40²', '= 160 J'], e: 'Enough to cause injury — one reason for the safety distance at launches.', h: 'Use ½mv².' },
    uz: { p: '0.20 kg li raketa dvigatel tugagandagi 40 m/s tezlikda qanday kinetik energiyaga ega?', s: ['Eₖ = ½ m v²', '= 0.5 × 0.20 × 40²', '= 160 J'], e: 'Jarohat yetkazish uchun yetarli — uchirishlarda xavfsizlik masofasi sabablaridan biri.', h: '½mv² dan foydalaning.' },
  },
  // 20
  {
    t: 'num', a: 114, u: 'm', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you stand 80 m from the launch pad and measure the angle of elevation to apogee as 55°. Estimate the apogee height (ignore your eye height; tan 55° ≈ 1.428).', s: ['h = d tan θ', '= 80 × 1.428', '≈ 114 m'], e: 'A simple clinometer — a protractor, a straw and a weight on a thread — is enough for this measurement.', h: 'Height = distance × tan θ.' },
    uz: { p: 'Amaliy: siz uchirish maydonchasidan 80 m uzoqlikda turib, apogeyga balandlik burchagini 55° deb oʻlchaysiz. Apogey balandligini baholang (koʻz balandligini hisobga olmang; tan 55° ≈ 1.428).', s: ['h = d tan θ', '= 80 × 1.428', '≈ 114 m'], e: 'Oddiy klinometr — transportir, somoncha va ipdagi yuk — bu oʻlchov uchun yetarli.', h: 'Balandlik = masofa × tan θ.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: how could you make that altitude estimate more reliable?', o: ['Use two trackers at different, carefully measured distances and compare or average their results', 'Guess the height by eye', 'Measure the angle when the rocket lands', 'Stand directly under the rocket'], e: 'Two independent measurements reveal errors, and a carefully measured baseline reduces the largest uncertainty.', h: 'More than one measurement.' },
    uz: { p: 'Amaliy: bu balandlik bahosini qanday qilib ishonchliroq qilish mumkin?', o: ['Turli, aniq oʻlchangan masofalardagi ikki kuzatuvchidan foydalanib, natijalarini solishtirish yoki oʻrtachalash', 'Balandlikni koʻz bilan taxmin qilish', 'Burchakni raketa qoʻnganda oʻlchash', 'Toʻgʻri raketa ostida turish'], e: 'Ikkita mustaqil oʻlchov xatolarni ochib beradi, aniq oʻlchangan asos masofa esa eng katta noaniqlikni kamaytiradi.', h: 'Bittadan koʻp oʻlchov.' },
  },
  // 22
  {
    t: 'num', a: 5.1, u: 'g', d: 2, tol: 0.02,
    en: { p: 'A model rocket accelerates at 50 m/s². How many g is this? (g = 9.8 m/s²)', s: ['n = a / g', '= 50 / 9.8', '≈ 5.1'], e: 'Model rockets accelerate far harder than crewed rockets, which stay below about 4 g.', h: 'Divide by 9.8.' },
    uz: { p: 'Model raketa 50 m/s² bilan tezlanadi. Bu necha g? (g = 9.8 m/s²)', s: ['n = a / g', '= 50 / 9.8', '≈ 5.1'], e: 'Model raketalar taxminan 4 g dan oshmaydigan ekipajli raketalardan ancha kuchli tezlanadi.', h: '9.8 ga boʻling.' },
  },
  // 23
  {
    t: 'num', a: 25, u: 'm/s', d: 2,
    en: { p: 'A 0.20 kg rocket receives a net upward impulse of 5.0 N s during its burn. What is its burnout speed?', s: ['v = I_net / m', '= 5.0 / 0.20', '= 25 m/s'], e: 'Linking the impulse of the motor to the flight lets you predict the apogee before launch.', h: 'I = mΔv.' },
    uz: { p: '0.20 kg li raketa ishlash davomida yuqoriga 5.0 N s natijaviy impuls oladi. Dvigatel tugagandagi tezligi qancha?', s: ['v = I_nat / m', '= 5.0 / 0.20', '= 25 m/s'], e: 'Dvigatel impulsini parvoz bilan bogʻlash apogeyni uchirishdan oldin bashorat qilish imkonini beradi.', h: 'I = mΔv.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which is an essential safety rule for model rocket launches?', o: ['Launch from a rod or rail, stand well back, and never approach a rocket that has failed to ignite for at least a minute', 'Hold the rocket in your hand while it ignites', 'Launch near overhead power lines', 'Look into the motor if it does not ignite'], e: 'Electrical ignition from a distance, a countdown and a clear launch area are standard practice.', h: 'Distance and patience.' },
    uz: { p: 'Model raketalarni uchirishning muhim xavfsizlik qoidasi qaysi?', o: ['Sterjen yoki relsdan uchirish, ancha uzoqda turish va yonmay qolgan raketaga kamida bir daqiqa yaqinlashmaslik', 'Yonayotganda raketani qoʻlda ushlab turish', 'Havo elektr uzatish liniyalari yaqinida uchirish', 'Dvigatel yonmasa, unga qarab koʻrish'], e: 'Uzoqdan elektr bilan yoqish, sanoq va boʻsh uchirish maydoni — odatiy amaliyot.', h: 'Masofa va sabr.' },
  },
  // 25
  {
    t: 'num', a: 46.9, u: 'm', d: 3, tol: 0.02,
    en: { p: 'The rocket burns out at 15 m with an upward speed of 25 m/s. Ignoring drag, what is its apogee? (g = 9.8 m/s²)', s: ['coast height = 25² / (2 × 9.8) ≈ 31.9 m', 'apogee = 15 + 31.9', '≈ 46.9 m'], e: 'A smaller motor than the earlier example gives a much lower flight, because height depends on v².', h: 'Coast height plus burnout height.' },
    uz: { p: 'Raketa 15 m da yuqoriga 25 m/s tezlik bilan dvigatel ishini tugatadi. Qarshilikni hisobga olmaganda uning apogeyi qancha? (g = 9.8 m/s²)', s: ['inersiya balandligi = 25² / (2 × 9.8) ≈ 31.9 m', 'apogey = 15 + 31.9', '≈ 46.9 m'], e: 'Oldingi misoldagidan kichikroq dvigatel ancha past parvoz beradi, chunki balandlik v² ga bogʻliq.', h: 'Inersiya balandligi va dvigatel tugagan balandlik.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'With the same motor, a heavier model rocket reaches a lower apogee.', e: 'True. The same impulse gives a smaller burnout speed (Δv = I / m), and gravity takes a larger share during the burn.', h: 'Same impulse, more mass.' },
    uz: { p: 'Bir xil dvigatel bilan ogʻirroq model raketa pastroq apogeyga yetadi.', e: 'Toʻgʻri. Bir xil impuls kichikroq tezlik beradi (Δv = I / m) va ishlash davomida gravitatsiya kattaroq ulushni oladi.', h: 'Impuls bir xil, massa koʻproq.' },
  },
]);

export const xModelRockets: Lesson = {
  id: 'x-model-rockets',
  title: 'Model Rocket Flight',
  tagline: 'Predicting how high a rocket will go',
  level: 2,
  hook: 'A model rocket costs less than a pair of trainers, yet it uses the same physics as a space launch: thrust, impulse, stability, coasting and a parachute recovery.',
  teaser: 'Next time: engines that push with the force of a sheet of paper — and still reach the asteroids.',
  concepts: [
    { heading: 'Three phases', body: 'A model rocket flies in three phases: a **powered** climb while the motor burns, an unpowered **coast** up to **apogee**, and a **descent** under a parachute released by the motor’s ejection charge.' },
    { heading: 'Predicting apogee', body: 'After burnout the rocket is a projectile. Ignoring drag, it coasts a further **h = v² / 2g** in a time **t = v / g**. Drag makes the real apogee somewhat lower.' },
    { heading: 'Stability', body: 'A rocket flies straight only if its **centre of gravity** is ahead of its **centre of pressure**, usually by 1–2 body diameters (**calibres**). Fins move the CP back; nose weight moves the CG forward.' },
    { heading: 'Recovery and safety', body: 'Under a parachute the rocket falls at its **terminal speed** and drifts with the wind. Launches use a guiding **rod**, remote ignition and a clear safety distance.' },
  ],
  formulas: [
    {
      name: 'Coast height after burnout',
      expr: 'h = v² / (2g)',
      vars: [
        { sym: 'h', meaning: 'extra height gained while coasting', unit: 'm' },
        { sym: 'v', meaning: 'upward speed at burnout', unit: 'm/s' },
        { sym: 'g', meaning: 'gravitational field strength', unit: 'm/s²' },
      ],
      note: 'Ignores drag. Coast time t = v / g; apogee = burnout height + h.',
    },
  ],
  visual: { kind: 'trajectory', caption: 'Once the motor stops, the rocket is just a projectile: it slows steadily under gravity until it stops at the top of its path.' },
  worked: {
    title: 'Predicting the apogee',
    steps: ['Burnout at 30 m, moving up at 40 m/s', 'Coast height h = v² / 2g = 40² / 19.6 ≈ 81.6 m', 'Apogee ≈ 30 + 81.6 ≈ 111.6 m', 'Coast time t = 40 / 9.8 ≈ 4.1 s: choose a motor with a 4 s delay'],
  },
  objectives: ['Predict apogee and coast time from the burnout speed', 'Explain rocket stability using the centres of gravity and pressure', 'Estimate descent time and drift, and measure altitude by trigonometry'],
  realWorld: 'Student rocketry teams compete to fly a payload to an exact target altitude, which means predicting the apogee to within a few metres.',
  questions: mrQs.questions,
  review: ['Powered climb, coast to apogee, parachute descent.', 'Coast height h = v² / 2g; coast time t = v / g.', 'Stable if the CG is ahead of the CP by about 1–2 calibres.', 'Descent at terminal speed; drift = wind speed × time.'],
};

export const xModelRocketsUz: LessonPack = {
  c: [
    ['Uch bosqich', 'Model raketa uch bosqichda uchadi: dvigatel yonayotganda **dvigatel bilan** koʻtarilish, **apogeygacha** dvigatelsiz **inersiya bilan** koʻtarilish va dvigatelning ajratish zaryadi chiqargan parashyut ostida **tushish**.'],
    ['Apogeyni bashorat qilish', 'Dvigatel ishi tugagach, raketa otilgan jismga aylanadi. Qarshilikni hisobga olmaganda u **t = v / g** vaqtda yana **h = v² / 2g** ga koʻtariladi. Qarshilik haqiqiy apogeyni biroz pasaytiradi.'],
    ['Barqarorlik', 'Raketa faqat uning **ogʻirlik markazi** **bosim markazidan** oldinda — odatda 1–2 korpus diametri (**kalibr**) — boʻlsa toʻgʻri uchadi. Stabilizatorlar bosim markazini orqaga, burundagi yuk esa ogʻirlik markazini oldinga siljitadi.'],
    ['Qaytarish va xavfsizlik', 'Parashyut ostida raketa **chegaraviy tezlikda** tushadi va shamol bilan suriladi. Uchirishlarda yoʻnaltiruvchi **sterjen**, masofadan yoqish va aniq xavfsizlik masofasi ishlatiladi.'],
  ],
  f: [{ n: 'Dvigatel tugagandan keyingi koʻtarilish balandligi', v: ['inersiya bilan qoʻshimcha olingan balandlik', 'dvigatel tugagandagi yuqoriga tezlik', 'gravitatsion maydon kuchlanganligi'], note: 'Qarshilik hisobga olinmaydi. Inersiya vaqti t = v / g; apogey = dvigatel tugagan balandlik + h.' }],
  cap: 'Dvigatel toʻxtagach, raketa shunchaki otilgan jism: u yoʻlining eng yuqori nuqtasida toʻxtaguncha gravitatsiya taʼsirida bir tekis sekinlashadi.',
  w: { t: 'Apogeyni bashorat qilish', s: ['Dvigatel 30 m da tugaydi, raketa 40 m/s tezlikda yuqoriga harakatlanadi', 'Inersiya balandligi h = v² / 2g = 40² / 19.6 ≈ 81.6 m', 'Apogey ≈ 30 + 81.6 ≈ 111.6 m', 'Inersiya vaqti t = 40 / 9.8 ≈ 4.1 s: 4 s sekinlatgichli dvigatelni tanlang'] },
  obj: ['Dvigatel tugagandagi tezlikdan apogey va inersiya vaqtini bashorat qilish', 'Raketa barqarorligini ogʻirlik va bosim markazlari orqali tushuntirish', 'Tushish vaqti va surilishni baholash hamda balandlikni trigonometriya bilan oʻlchash'],
  rw: 'Talabalar raketasozlik jamoalari foydali yukni aniq maqsadli balandlikka uchirish boʻyicha musobaqalashadi, bu esa apogeyni bir necha metr aniqlikda bashorat qilishni talab qiladi.',
  r: ['Dvigatel bilan koʻtarilish, apogeygacha inersiya, parashyut bilan tushish.', 'Inersiya balandligi h = v² / 2g; inersiya vaqti t = v / g.', 'Ogʻirlik markazi bosim markazidan taxminan 1–2 kalibr oldinda boʻlsa barqaror.', 'Chegaraviy tezlikda tushish; surilish = shamol tezligi × vaqt.'],
  hk: 'Model raketa bir juft krossovkadan arzonroq, lekin u kosmik uchirish bilan bir xil fizikadan foydalanadi: tortish kuchi, impuls, barqarorlik, inersiya bilan koʻtarilish va parashyut bilan qaytarish.',
  tz: 'Keyingi safar: bir varaq qogʻoz kuchi bilan itaradigan — va baribir asteroidlarga yetib boradigan dvigatellar.',
  q: mrQs.uz,
};

// ─────────────────────────────── Electric Propulsion ───────────────────────────────

const epQs = bank('x-electric-propulsion', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does an ion engine produce thrust?', o: ['It ionises a gas such as xenon and accelerates the ions to very high speed with an electric field', 'It burns xenon with oxygen', 'It pushes against the solar wind with sails', 'It spins a propeller in space'], e: 'The ions leave at tens of kilometres per second — ten times faster than chemical rocket exhaust.', h: 'Charged particles in an electric field.' },
    uz: { p: 'Ion dvigateli tortish kuchini qanday hosil qiladi?', o: ['U ksenon kabi gazni ionlab, ionlarni elektr maydon yordamida juda katta tezlikka tezlatadi', 'U ksenonni kislorod bilan yoqadi', 'U yelkanlar bilan quyosh shamoliga tayanib itaradi', 'U koinotda propeller aylantiradi'], e: 'Ionlar soniyasiga oʻnlab kilometr tezlikda chiqadi — kimyoviy raketa chiqindi gazidan oʻn baravar tez.', h: 'Elektr maydondagi zaryadli zarralar.' },
  },
  // 2
  {
    t: 'num', a: 38310, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A xenon ion (mass 2.18 × 10⁻²⁵ kg, charge 1.6 × 10⁻¹⁹ C) is accelerated from rest through 1000 V. What speed does it reach? (½mv² = qV)', s: ['v = √(2qV / m)', '= √(2 × 1.6 × 10⁻¹⁹ × 1000 / 2.18 × 10⁻²⁵)', '≈ 3.83 × 10⁴ m/s'], e: 'About 38 km/s from just a thousand volts.', h: 'Electrical energy becomes kinetic energy.' },
    uz: { p: 'Ksenon ioni (massasi 2.18 × 10⁻²⁵ kg, zaryadi 1.6 × 10⁻¹⁹ C) tinch holatdan 1000 V orqali tezlatiladi. U qanday tezlikka erishadi? (½mv² = qV)', s: ['v = √(2qV / m)', '= √(2 × 1.6 × 10⁻¹⁹ × 1000 / 2.18 × 10⁻²⁵)', '≈ 3.83 × 10⁴ m/s'], e: 'Atigi ming voltdan taxminan 38 km/s.', h: 'Elektr energiyasi kinetik energiyaga aylanadi.' },
  },
  // 3
  {
    t: 'num', a: 3905, u: 's', d: 2, tol: 0.02,
    en: { p: 'What specific impulse does an exhaust speed of 38 300 m/s correspond to? (I_sp = vₑ / g₀, g₀ = 9.81 m/s²)', s: ['I_sp = vₑ / g₀', '= 38 300 / 9.81', '≈ 3905 s'], e: 'Nearly nine times the best chemical rocket.', h: 'Divide by g₀.' },
    uz: { p: '38 300 m/s chiqindi tezligi qanday solishtirma impulsga mos keladi? (I_sp = vₑ / g₀, g₀ = 9.81 m/s²)', s: ['I_sp = vₑ / g₀', '= 38 300 / 9.81', '≈ 3905 s'], e: 'Eng yaxshi kimyoviy raketadan qariyb toʻqqiz baravar koʻp.', h: 'g₀ ga boʻling.' },
  },
  // 4
  {
    t: 'num', a: 0.1, u: 'N', d: 3,
    en: { p: 'A thruster turns electrical power P = 2500 W into jet power with efficiency η = 0.60, giving an exhaust speed of 30 000 m/s. What is its thrust? (F = 2ηP / vₑ)', s: ['F = 2 η P / vₑ', '= 2 × 0.60 × 2500 / 30 000', '= 0.1 N'], e: 'A tenth of a newton — about the weight of a 10 g mass.', h: 'Substitute into F = 2ηP / vₑ.' },
    uz: { p: 'Dvigatel P = 2500 W elektr quvvatni η = 0.60 FIK bilan oqim quvvatiga aylantirib, 30 000 m/s chiqindi tezligini beradi. Uning tortish kuchi qancha? (F = 2ηP / vₑ)', s: ['F = 2 η P / vₑ', '= 2 × 0.60 × 2500 / 30 000', '= 0.1 N'], e: 'Nyutonning oʻndan biri — taxminan 10 g massaning ogʻirligi.', h: 'F = 2ηP / vₑ ga qoʻying.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The thrust of a typical ion engine is about the weight of a sheet of paper.', e: 'True. That is why ion engines must run for months or years to build up useful speed.', h: 'Very gentle.' },
    uz: { p: 'Odatiy ion dvigatelining tortish kuchi taxminan bir varaq qogʻoz ogʻirligicha.', e: 'Toʻgʻri. Shuning uchun ion dvigatellari foydali tezlik toʻplash uchun oylab yoki yillab ishlashi kerak.', h: 'Juda yumshoq.' },
  },
  // 6
  {
    t: 'num', a: 2.0e-4, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'A 0.10 N thruster pushes a 500 kg space probe. What is the acceleration?', s: ['a = F / m', '= 0.10 / 500', '= 2.0 × 10⁻⁴ m/s²'], e: 'It would take over an hour to reach walking speed — but the engine never stops.', h: 'a = F / m.' },
    uz: { p: '0.10 N li dvigatel 500 kg li kosmik zondni itaradi. Tezlanish qancha?', s: ['a = F / m', '= 0.10 / 500', '= 2.0 × 10⁻⁴ m/s²'], e: 'Piyoda tezligiga yetish uchun bir soatdan koʻproq vaqt ketardi — lekin dvigatel hech qachon toʻxtamaydi.', h: 'a = F / m.' },
  },
  // 7
  {
    t: 'num', a: 6300, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'At 2.0 × 10⁻⁴ m/s² for one year (3.15 × 10⁷ s), how much speed does the probe gain (ignoring the small change in mass)?', s: ['Δv = a t', '= 2.0 × 10⁻⁴ × 3.15 × 10⁷', '≈ 6300 m/s'], e: 'A tiny push for a long time adds up to a huge change in velocity.', h: 'Δv = at.' },
    uz: { p: 'Bir yil (3.15 × 10⁷ s) davomida 2.0 × 10⁻⁴ m/s² bilan zond qancha tezlik oladi (massaning kichik oʻzgarishini hisobga olmaganda)?', s: ['Δv = a t', '= 2.0 × 10⁻⁴ × 3.15 × 10⁷', '≈ 6300 m/s'], e: 'Uzoq vaqtli kichkina itarish tezlikning ulkan oʻzgarishiga yigʻiladi.', h: 'Δv = at.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are ion engines so useful for long missions in space?', o: ['A tiny thrust for a very long time gives a large Δv while using very little propellant', 'They can lift a rocket off the Earth', 'They need no electrical power', 'They produce more thrust than chemical engines'], e: 'Their high exhaust speed means far less propellant for the same Δv.', h: 'Efficiency over time.' },
    uz: { p: 'Nima uchun ion dvigatellari koinotdagi uzoq missiyalar uchun juda foydali?', o: ['Juda uzoq vaqt davomidagi kichkina tortish kuchi juda oz yoqilgʻi sarflab katta Δv beradi', 'Ular raketani Yerdan koʻtara oladi', 'Ularga elektr quvvati kerak emas', 'Ular kimyoviy dvigatellardan koʻproq tortish kuchi beradi'], e: 'Ularning yuqori chiqindi tezligi bir xil Δv uchun ancha kam yoqilgʻi kerakligini bildiradi.', h: 'Vaqt davomida samaradorlik.' },
  },
  // 9
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'An ion engine could be used to launch a rocket from the surface of the Earth.', e: 'False. Its thrust is thousands of times smaller than the rocket’s weight; it only works once the spacecraft is already in space.', h: 'Compare thrust with weight.' },
    uz: { p: 'Ion dvigatelidan raketani Yer sirtidan uchirish uchun foydalanish mumkin.', e: 'Notoʻgʻri. Uning tortish kuchi raketa ogʻirligidan minglab baravar kichik; u faqat kosmik kema allaqachon koinotda boʻlganda ishlaydi.', h: 'Tortish kuchini ogʻirlik bilan solishtiring.' },
  },
  // 10
  {
    t: 'num', a: 94.7, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'A 500 kg probe needs Δv = 6300 m/s from an ion engine with vₑ = 30 000 m/s. How much propellant does it use? (m₁ = m₀ e^(−Δv / vₑ), e^(−0.21) ≈ 0.8106)', s: ['m₁ = 500 × e^(−6300 / 30 000) = 500 × 0.8106 ≈ 405.3 kg', 'propellant = 500 − 405.3', '≈ 94.7 kg'], e: 'Less than a fifth of the probe’s mass.', h: 'Use the rocket equation backwards.' },
    uz: { p: '500 kg li zondga vₑ = 30 000 m/s li ion dvigatelidan Δv = 6300 m/s kerak. U qancha yoqilgʻi sarflaydi? (m₁ = m₀ e^(−Δv / vₑ), e^(−0.21) ≈ 0.8106)', s: ['m₁ = 500 × e^(−6300 / 30 000) = 500 × 0.8106 ≈ 405.3 kg', 'yoqilgʻi = 500 − 405.3', '≈ 94.7 kg'], e: 'Zond massasining beshdan biridan kam.', h: 'Raketa tenglamasini teskari ishlating.' },
  },
  // 11
  {
    t: 'num', a: 439, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'How much propellant would a chemical engine with vₑ = 3000 m/s need for the same 6300 m/s? (e^(−2.1) ≈ 0.1225)', s: ['m₁ = 500 × e^(−6300 / 3000) = 500 × 0.1225 ≈ 61.2 kg', 'propellant = 500 − 61.2', '≈ 439 kg'], e: 'Almost 90% of the probe would have to be propellant — barely possible.', h: 'Same equation, lower vₑ.' },
    uz: { p: 'Xuddi shu 6300 m/s uchun vₑ = 3000 m/s li kimyoviy dvigatelga qancha yoqilgʻi kerak boʻlardi? (e^(−2.1) ≈ 0.1225)', s: ['m₁ = 500 × e^(−6300 / 3000) = 500 × 0.1225 ≈ 61.2 kg', 'yoqilgʻi = 500 − 61.2', '≈ 439 kg'], e: 'Zondning qariyb 90% i yoqilgʻi boʻlishi kerak edi — bu deyarli imkonsiz.', h: 'Xuddi shu tenglama, pastroq vₑ.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its description.', pairs: [['Gridded ion engine', 'accelerates ions through charged metal grids'], ['Hall thruster', 'traps electrons in a magnetic field to ionise and accelerate the propellant'], ['Solar electric propulsion', 'electric thrusters powered by solar panels'], ['Neutraliser', 'emits electrons so the spacecraft does not become charged']], e: 'Hall thrusters now push thousands of communication satellites into position.', h: 'Grids, magnets, sunlight, electrons.' },
    uz: { p: 'Har bir atamani uning tavsifi bilan moslang.', pairs: [['Toʻrli ion dvigateli', 'ionlarni zaryadlangan metall toʻrlar orqali tezlatadi'], ['Xoll dvigateli', 'yoqilgʻini ionlash va tezlatish uchun elektronlarni magnit maydonda tutib turadi'], ['Quyosh-elektr harakatlantirish', 'quyosh panellari bilan ishlaydigan elektr dvigatellari'], ['Neytrallagich', 'kosmik kema zaryadlanib qolmasligi uchun elektronlar chiqaradi']], e: 'Hozir Xoll dvigatellari minglab aloqa yoʻldoshlarini oʻz joylariga itarib olib boradi.', h: 'Toʻrlar, magnitlar, quyosh nuri, elektronlar.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must an ion engine have a neutraliser that emits electrons?', o: ['Otherwise the spacecraft would build up a negative charge and pull the positive ions back', 'To cool the engine', 'To make the exhaust glow', 'To add more thrust'], e: 'Emitting electrons alongside the ions keeps the beam and the spacecraft electrically neutral.', h: 'Opposite charges attract.' },
    uz: { p: 'Nima uchun ion dvigatelida elektronlar chiqaradigan neytrallagich boʻlishi kerak?', o: ['Aks holda kosmik kemada manfiy zaryad toʻplanib, musbat ionlarni orqaga tortardi', 'Dvigatelni sovutish uchun', 'Chiqindi oqimini nurlantirish uchun', 'Koʻproq tortish kuchi qoʻshish uchun'], e: 'Ionlar bilan birga elektronlar chiqarish oqim va kosmik kemani elektr jihatdan neytral saqlaydi.', h: 'Qarama-qarshi zaryadlar tortishadi.' },
  },
  // 14
  {
    t: 'num', a: 3.33e-6, u: 'kg/s', d: 2, tol: 0.02,
    en: { p: 'A 0.10 N thruster has an exhaust speed of 30 000 m/s. What propellant mass flow does it use? (ṁ = F / vₑ)', s: ['ṁ = F / vₑ', '= 0.10 / 30 000', '≈ 3.33 × 10⁻⁶ kg/s'], e: 'A few milligrams per second.', h: 'Rearrange F = ṁvₑ.' },
    uz: { p: '0.10 N li dvigatelning chiqindi tezligi 30 000 m/s. U qanday yoqilgʻi massa sarfidan foydalanadi? (ṁ = F / vₑ)', s: ['ṁ = F / vₑ', '= 0.10 / 30 000', '≈ 3.33 × 10⁻⁶ kg/s'], e: 'Soniyasiga bir necha milligramm.', h: 'F = ṁvₑ ni ifodalang.' },
  },
  // 15
  {
    t: 'num', a: 0.288, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'At 3.33 × 10⁻⁶ kg/s, how much xenon does the thruster use in one day (86 400 s)?', s: ['m = ṁ t', '= 3.33 × 10⁻⁶ × 86 400', '≈ 0.288 kg'], e: 'Less than 300 g a day, so a few hundred kilograms lasts for years.', h: 'Mass flow × time.' },
    uz: { p: '3.33 × 10⁻⁶ kg/s da dvigatel bir kunda (86 400 s) qancha ksenon sarflaydi?', s: ['m = ṁ t', '= 3.33 × 10⁻⁶ × 86 400', '≈ 0.288 kg'], e: 'Kuniga 300 g dan kam, shuning uchun bir necha yuz kilogramm yillarga yetadi.', h: 'Massa sarfi × vaqt.' },
  },
  // 16
  {
    t: 'spot', a: 2, d: 1,
    en: { p: 'A student describes ion engines. Which line is wrong?', lines: ['Ion engines have a very high exhaust speed', 'They need a large supply of electrical power', 'They give a large thrust for quick launches', 'They can run continuously for months or years'], e: 'Ion engines give a TINY thrust. They are efficient, not powerful, and cannot launch anything from the ground.', h: 'Efficient is not the same as powerful.' },
    uz: { p: 'Oʻquvchi ion dvigatellarini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Ion dvigatellari juda yuqori chiqindi tezligiga ega', 'Ularga katta elektr quvvat manbai kerak', 'Ular tez uchirish uchun katta tortish kuchi beradi', 'Ular oylab yoki yillab uzluksiz ishlay oladi'], e: 'Ion dvigatellari JUDA KICHIK tortish kuchi beradi. Ular kuchli emas, samarali va yerdan hech narsani uchira olmaydi.', h: 'Samarali kuchli degani emas.' },
  },
  // 17
  {
    t: 'order', d: 2,
    en: { p: 'Put these engines in order from lowest specific impulse to highest.', items: ['Solid rocket booster (about 250 s)', 'Hydrogen–oxygen engine (about 450 s)', 'Hall thruster (about 1600 s)', 'Gridded ion engine (about 3500 s)'], e: 'Electric propulsion leaps far beyond the limit set by chemical energy.', h: 'Compare the seconds.' },
    uz: { p: 'Bu dvigatellarni eng past solishtirma impulsdan eng yuqorisigacha tartiblang.', items: ['Qattiq yoqilgʻili uskuna (taxminan 250 s)', 'Vodorod–kislorodli dvigatel (taxminan 450 s)', 'Xoll dvigateli (taxminan 1600 s)', 'Toʻrli ion dvigateli (taxminan 3500 s)'], e: 'Elektr harakatlantirish kimyoviy energiya qoʻygan chegaradan ancha oshib ketadi.', h: 'Soniyalarni solishtiring.' },
  },
  // 18
  {
    t: 'fill', a: 3058, u: 's', d: 1, tol: 0.02,
    en: { p: 'Complete the sentence.', sen: 'An ion engine with an exhaust speed of 30 000 m/s has a specific impulse of about ___ s (g₀ = 9.81 m/s²).', e: 'I_sp = 30 000 / 9.81 ≈ 3058 s.', h: 'Divide by 9.81.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Chiqindi tezligi 30 000 m/s boʻlgan ion dvigatelining solishtirma impulsi taxminan ___ s (g₀ = 9.81 m/s²).', e: 'I_sp = 30 000 / 9.81 ≈ 3058 s boʻladi.', h: '9.81 ga boʻling.' },
  },
  // 19
  {
    t: 'num', a: 12500, u: 'W', d: 3,
    en: { p: 'How much electrical power would a thruster need to give 0.50 N with vₑ = 30 000 m/s and an efficiency of 0.60? (P = F vₑ / (2η))', s: ['P = F vₑ / (2 η)', '= 0.50 × 30 000 / (2 × 0.60)', '= 12 500 W'], e: 'Electric propulsion is limited by power: big thrusters need big solar arrays.', h: 'Rearrange F = 2ηP / vₑ.' },
    uz: { p: 'vₑ = 30 000 m/s va FIK 0.60 boʻlganda 0.50 N berish uchun dvigatelga qancha elektr quvvat kerak? (P = F vₑ / (2η))', s: ['P = F vₑ / (2 η)', '= 0.50 × 30 000 / (2 × 0.60)', '= 12 500 W'], e: 'Elektr harakatlantirish quvvat bilan cheklangan: katta dvigatellarga katta quyosh panellari kerak.', h: 'F = 2ηP / vₑ ni ifodalang.' },
  },
  // 20
  {
    t: 'num', a: 8.0e-17, u: 'J', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: in the charges lab, an ion with charge 1.6 × 10⁻¹⁹ C crosses a gap with a potential difference of 500 V. How much energy does it gain? (E = qV)', s: ['E = q V', '= 1.6 × 10⁻¹⁹ × 500', '= 8.0 × 10⁻¹⁷ J'], e: 'The same E = qV links the lab bench to a real ion thruster.', h: 'E = qV.' },
    uz: { p: 'Amaliy: zaryadlar laboratoriyasida zaryadi 1.6 × 10⁻¹⁹ C boʻlgan ion potensiallar farqi 500 V boʻlgan oraliqni kesib oʻtadi. U qancha energiya oladi? (E = qV)', s: ['E = q V', '= 1.6 × 10⁻¹⁹ × 500', '= 8.0 × 10⁻¹⁷ J'], e: 'Xuddi shu E = qV laboratoriya stolini haqiqiy ion dvigateli bilan bogʻlaydi.', h: 'E = qV.' },
  },
  // 21
  {
    t: 'num', a: 50000, u: 'V/m', d: 2, practical: true,
    en: { p: 'Practical: the lab plates are 0.010 m apart with 500 V between them. What is the electric field strength between them? (E = V / d)', s: ['E = V / d', '= 500 / 0.010', '= 50 000 V/m'], e: 'Ion engine grids are only millimetres apart, so even modest voltages give very strong fields.', h: 'Voltage divided by spacing.' },
    uz: { p: 'Amaliy: laboratoriya plastinkalari orasidagi masofa 0.010 m, kuchlanish 500 V. Ular orasidagi elektr maydon kuchlanganligi qancha? (E = V / d)', s: ['E = V / d', '= 500 / 0.010', '= 50 000 V/m'], e: 'Ion dvigatel toʻrlari orasidagi masofa atigi millimetrlar, shuning uchun oʻrtacha kuchlanishlar ham juda kuchli maydon beradi.', h: 'Kuchlanishni masofaga boʻling.' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is xenon the usual propellant for ion engines?', o: ['It is heavy, easy to ionise, chemically unreactive and can be stored compactly', 'It is the cheapest gas available', 'It is the lightest element', 'It burns well with oxygen'], e: 'Heavy ions carry more momentum for the same energy, and an unreactive gas does not damage the engine.', h: 'Heavy and inert.' },
    uz: { p: 'Nima uchun ksenon ion dvigatellari uchun odatiy yoqilgʻi?', o: ['U ogʻir, oson ionlanadi, kimyoviy faol emas va ixcham saqlanishi mumkin', 'U eng arzon gaz', 'U eng yengil element', 'U kislorod bilan yaxshi yonadi'], e: 'Ogʻir ionlar bir xil energiyada koʻproq impuls tashiydi, faol boʻlmagan gaz esa dvigatelga zarar yetkazmaydi.', h: 'Ogʻir va inert.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'NASA’s Dawn spacecraft used ion engines to orbit two different bodies in the asteroid belt, Vesta and Ceres.', e: 'True. No chemical spacecraft of its size could have carried enough propellant for both visits.', h: 'Two worlds, one spacecraft.' },
    uz: { p: 'NASA ning Dawn kosmik kemasi asteroidlar kamaridagi ikki xil jism — Vesta va Ceres atrofida orbitaga chiqish uchun ion dvigatellaridan foydalangan.', e: 'Toʻgʻri. Uning oʻlchamidagi hech bir kimyoviy kosmik kema ikkala tashrif uchun yetarli yoqilgʻi olib keta olmasdi.', h: 'Ikki dunyo, bitta kosmik kema.' },
  },
  // 24
  {
    t: 'num', a: 1500, u: 'W', d: 3, tol: 0.02,
    en: { p: 'What kinetic power is carried by an exhaust of 3.33 × 10⁻⁶ kg/s at 30 000 m/s? (P = ½ ṁ vₑ²)', s: ['P = ½ ṁ vₑ²', '= 0.5 × 3.33 × 10⁻⁶ × 30 000²', '≈ 1500 W'], e: 'This matches 60% of the 2500 W electrical input.', h: 'Kinetic energy per second.' },
    uz: { p: '30 000 m/s tezlikdagi 3.33 × 10⁻⁶ kg/s chiqindi oqimi qanday kinetik quvvat tashiydi? (P = ½ ṁ vₑ²)', s: ['P = ½ ṁ vₑ²', '= 0.5 × 3.33 × 10⁻⁶ × 30 000²', '≈ 1500 W'], e: 'Bu 2500 W elektr kirishning 60% iga mos keladi.', h: 'Soniyadagi kinetik energiya.' },
  },
  // 25
  {
    t: 'num', a: 60, u: '%', d: 1,
    en: { p: 'A thruster takes 2500 W of electrical power and produces a 1500 W jet. What is its efficiency?', s: ['efficiency = 1500 / 2500 × 100%', '= 60%'], e: 'The rest is lost as heat and in ionising the gas.', h: 'Output over input.' },
    uz: { p: 'Dvigatel 2500 W elektr quvvat olib, 1500 W li oqim hosil qiladi. Uning FIK i qancha?', s: ['FIK = 1500 / 2500 × 100%', '= 60%'], e: 'Qolgani issiqlik va gazni ionlashga sarflanadi.', h: 'Chiqishni kirishga boʻling.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'For a fixed electrical power, what happens to the thrust if engineers make the exhaust faster?', o: ['The thrust falls, because F = 2ηP / vₑ: a faster exhaust saves propellant but pushes less', 'The thrust rises in proportion', 'The thrust stays the same', 'The thrust becomes infinite'], e: 'Engineers choose vₑ to balance propellant saving against trip time.', h: 'Look at F = 2ηP / vₑ.' },
    uz: { p: 'Elektr quvvat oʻzgarmas boʻlganda, muhandislar chiqindi oqimini tezroq qilsa, tortish kuchi bilan nima boʻladi?', o: ['Tortish kuchi kamayadi, chunki F = 2ηP / vₑ: tezroq oqim yoqilgʻini tejaydi, lekin kamroq itaradi', 'Tortish kuchi proporsional ortadi', 'Tortish kuchi oʻzgarmaydi', 'Tortish kuchi cheksiz boʻladi'], e: 'Muhandislar vₑ ni yoqilgʻi tejash va sayohat vaqti oʻrtasida muvozanat saqlaydigan qilib tanlaydi.', h: 'F = 2ηP / vₑ ga qarang.' },
  },
]);

export const xElectricPropulsion: Lesson = {
  id: 'x-electric-propulsion',
  title: 'Electric Propulsion',
  tagline: 'A gentle push that never stops',
  level: 3,
  hook: 'An ion engine pushes with about the weight of a sheet of paper. Yet, left running for years, the same engine carried a spacecraft to two different worlds in the asteroid belt.',
  teaser: 'Next time: how gravity weakens as you climb high above the Earth.',
  concepts: [
    { heading: 'Accelerating ions', body: 'An **ion engine** ionises a heavy gas such as **xenon** and accelerates the ions with an **electric field**: ½mv² = qV. Exhaust speeds reach **20–50 km/s**, so the specific impulse is thousands of seconds.' },
    { heading: 'Power and thrust', body: 'The thrust is limited by electrical power: **F = 2ηP / vₑ**. A few kilowatts give only about **0.1 N**. For a fixed power, a faster exhaust saves propellant but gives less thrust.' },
    { heading: 'Small push, big Δv', body: 'Running for months or years, a tiny acceleration builds up a large **Δv** while using very little propellant — far less than a chemical rocket would need for the same change in speed.' },
    { heading: 'Types and uses', body: '**Gridded ion engines** and **Hall thrusters**, powered by solar panels, raise satellite orbits and drive deep-space probes. A **neutraliser** emits electrons so the spacecraft stays uncharged. They cannot launch from the ground.' },
  ],
  formulas: [
    {
      name: 'Thrust from electrical power',
      expr: 'F = 2 η P / vₑ',
      vars: [
        { sym: 'F', meaning: 'thrust', unit: 'N' },
        { sym: 'η', meaning: 'efficiency of turning electrical power into jet power', unit: '—' },
        { sym: 'P', meaning: 'electrical power', unit: 'W' },
        { sym: 'vₑ', meaning: 'exhaust speed', unit: 'm/s' },
      ],
      note: 'Ion speed from ½mv² = qV. Jet power = ½ṁvₑ². Mass flow ṁ = F / vₑ.',
    },
  ],
  visual: { kind: 'charges', caption: 'Positive ions are pushed away from positive charge and pulled towards negative charge. In an ion engine, charged grids hurl the ions out at tens of kilometres per second.' },
  worked: {
    title: 'An ion thruster’s push',
    steps: ['P = 2500 W, η = 0.60, vₑ = 30 000 m/s', 'F = 2ηP / vₑ = 2 × 0.60 × 2500 / 30 000 = 0.1 N', 'On a 500 kg probe: a = 0.1 / 500 = 2.0 × 10⁻⁴ m/s²', 'After one year: Δv = a t ≈ 2.0 × 10⁻⁴ × 3.15 × 10⁷ ≈ 6300 m/s'],
  },
  objectives: ['Explain how ion engines accelerate ions and why their exhaust is so fast', 'Use F = 2ηP / vₑ and ½mv² = qV', 'Compare propellant use with chemical rockets and explain where electric propulsion is used'],
  realWorld: 'Most new communication satellites use electric thrusters to spiral up from a low transfer orbit to geostationary orbit, saving tonnes of propellant at the cost of a few months.',
  questions: epQs.questions,
  review: ['Ions accelerated by an electric field: ½mv² = qV.', 'Exhaust 20–50 km/s; Isp in the thousands of seconds.', 'F = 2ηP / vₑ: tiny thrust, limited by power.', 'Long burns give large Δv with little propellant; cannot launch from Earth.'],
};

export const xElectricPropulsionUz: LessonPack = {
  c: [
    ['Ionlarni tezlatish', '**Ion dvigateli** **ksenon** kabi ogʻir gazni ionlaydi va ionlarni **elektr maydon** bilan tezlatadi: ½mv² = qV. Chiqindi tezligi **20–50 km/s** ga yetadi, shuning uchun solishtirma impuls minglab soniyani tashkil qiladi.'],
    ['Quvvat va tortish kuchi', 'Tortish kuchi elektr quvvat bilan cheklangan: **F = 2ηP / vₑ**. Bir necha kilovatt atigi taxminan **0.1 N** beradi. Quvvat oʻzgarmas boʻlganda tezroq oqim yoqilgʻini tejaydi, lekin kamroq tortish kuchi beradi.'],
    ['Kichik itarish — katta Δv', 'Oylab yoki yillab ishlaganda kichkina tezlanish juda oz yoqilgʻi sarflab katta **Δv** toʻplaydi — tezlikning xuddi shunday oʻzgarishi uchun kimyoviy raketaga kerak boʻladiganidan ancha kam.'],
    ['Turlari va qoʻllanishi', 'Quyosh panellari bilan ishlaydigan **toʻrli ion dvigatellari** va **Xoll dvigatellari** yoʻldosh orbitalarini koʻtaradi va chuqur koinot zondlarini harakatlantiradi. **Neytrallagich** kosmik kema zaryadsiz qolishi uchun elektronlar chiqaradi. Ular yerdan uchira olmaydi.'],
  ],
  f: [{ n: 'Elektr quvvatdan tortish kuchi', v: ['tortish kuchi', 'elektr quvvatni oqim quvvatiga aylantirish FIK i', 'elektr quvvat', 'chiqindi tezligi'], note: 'Ion tezligi ½mv² = qV dan. Oqim quvvati = ½ṁvₑ². Massa sarfi ṁ = F / vₑ.' }],
  cap: 'Musbat ionlar musbat zaryaddan itariladi va manfiy zaryadga tortiladi. Ion dvigatelida zaryadlangan toʻrlar ionlarni soniyasiga oʻnlab kilometr tezlikda otib chiqaradi.',
  w: { t: 'Ion dvigatelining itarishi', s: ['P = 2500 W, η = 0.60, vₑ = 30 000 m/s', 'F = 2ηP / vₑ = 2 × 0.60 × 2500 / 30 000 = 0.1 N', '500 kg li zondda: a = 0.1 / 500 = 2.0 × 10⁻⁴ m/s²', 'Bir yildan keyin: Δv = a t ≈ 2.0 × 10⁻⁴ × 3.15 × 10⁷ ≈ 6300 m/s'] },
  obj: ['Ion dvigatellari ionlarni qanday tezlatishini va nima uchun ularning oqimi juda tezligini tushuntirish', 'F = 2ηP / vₑ va ½mv² = qV dan foydalanish', 'Yoqilgʻi sarfini kimyoviy raketalar bilan solishtirish va elektr harakatlantirish qayerda ishlatilishini tushuntirish'],
  rw: 'Aksariyat yangi aloqa yoʻldoshlari past oraliq orbitadan geostatsionar orbitaga spiral boʻylab koʻtarilish uchun elektr dvigatellaridan foydalanadi va bir necha oy evaziga tonnalab yoqilgʻini tejaydi.',
  r: ['Ionlar elektr maydonda tezlatiladi: ½mv² = qV.', 'Oqim 20–50 km/s; Isp minglab soniya.', 'F = 2ηP / vₑ: kichkina tortish kuchi, quvvat bilan cheklangan.', 'Uzoq ishlash oz yoqilgʻi bilan katta Δv beradi; Yerdan uchira olmaydi.'],
  hk: 'Ion dvigateli taxminan bir varaq qogʻoz ogʻirligicha kuch bilan itaradi. Lekin yillab ishlab, xuddi shu dvigatel kosmik kemani asteroidlar kamaridagi ikki xil dunyoga olib borgan.',
  tz: 'Keyingi safar: Yerdan yuqoriga koʻtarilgan sari gravitatsiya qanday kuchsizlanadi.',
  q: epQs.uz,
};

export const NEW_AERO_4 = [
  { unitId: 'aerospace-u1', lesson: xImpulse, uz: xImpulseUz, title: 'Tortish kuchi egri chiziqlari va umumiy impuls', tagline: 'Itarish ostidagi yuza', prediction: { en: 'One motor pushes hard for half a second; another pushes gently for three seconds. Do you think the harder push always sends a rocket higher?', uz: 'Bir dvigatel yarim soniya kuchli itaradi; boshqasi uch soniya yumshoq itaradi. Sizningcha, kuchliroq itarish raketani doimo balandroq yuboradimi?' } },
  { unitId: 'aerospace-u1', lesson: xModelRockets, uz: xModelRocketsUz, title: 'Model raketa parvozi', tagline: 'Raketa qanchalik balandga chiqishini bashorat qilish', prediction: { en: 'Do you think a model rocket gains most of its height while its motor is burning, or after the motor has stopped?', uz: 'Sizningcha, model raketa balandligining koʻp qismini dvigateli ishlayotganda oladimi yoki dvigatel toʻxtagandan keyinmi?' } },
  { unitId: 'aerospace-u1', lesson: xElectricPropulsion, uz: xElectricPropulsionUz, title: 'Elektr harakatlantirish', tagline: 'Hech qachon toʻxtamaydigan yumshoq itarish', prediction: { en: 'Do you think an engine with a push as weak as a sheet of paper could ever be useful for spaceflight? How?', uz: 'Sizningcha, bir varaq qogʻozdek kuchsiz itaradigan dvigatel kosmik parvoz uchun qachondir foydali boʻlishi mumkinmi? Qanday qilib?' } },
];
