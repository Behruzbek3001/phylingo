import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 2 (unit “Flight”): take-off, landing, gliding. */

// ─────────────────────────────── Take-off ───────────────────────────────

const toQs = bank('x-takeoff', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What must an aircraft achieve before it can lift off the runway?', o: ['An airspeed at which its wings make more lift than its weight', 'The highest speed its engines can reach', 'A fixed time of 60 s on the runway', 'The end of the runway'], e: 'The take-off run is all about accelerating to a safe lift-off airspeed.', h: 'Lift must beat weight.' },
    uz: { p: 'Samolyot uchish-qoʻnish yoʻlagidan uzilishidan oldin nimaga erishishi kerak?', o: ['Qanotlari ogʻirlikdan koʻproq koʻtarish kuchi hosil qiladigan havo tezligiga', 'Dvigatellari yeta oladigan eng katta tezlikka', 'Yoʻlakda aniq 60 s ga', 'Yoʻlak oxiriga'], e: 'Havoga koʻtarilish uchun yugurish — bu xavfsiz uzilish tezligigacha tezlanishdir.', h: 'Koʻtarish kuchi ogʻirlikdan oshishi kerak.' },
  },
  // 2
  {
    t: 'num', a: 180, u: 'm', d: 2,
    en: { p: 'A light aircraft accelerates from rest at 2.5 m/s² and lifts off at 30 m/s. How long is its take-off run? (s = v² / 2a)', s: ['s = v² / (2a)', '= 30² / (2 × 2.5)', '= 180 m'], e: 'Small aircraft can use short grass strips for this reason.', h: 'Constant acceleration from rest.' },
    uz: { p: 'Yengil samolyot tinch holatdan 2.5 m/s² bilan tezlanadi va 30 m/s da uziladi. Uning havoga koʻtarilish yugurishi qancha uzun? (s = v² / 2a)', s: ['s = v² / (2a)', '= 30² / (2 × 2.5)', '= 180 m'], e: 'Shu sababli kichik samolyotlar qisqa oʻtloq yoʻlaklardan foydalana oladi.', h: 'Tinch holatdan oʻzgarmas tezlanish.' },
  },
  // 3
  {
    t: 'num', a: 1600, u: 'm', d: 2,
    en: { p: 'An airliner accelerates at 2.0 m/s² and lifts off at 80 m/s. How long is its take-off run?', s: ['s = v² / (2a)', '= 80² / (2 × 2.0)', '= 1600 m'], e: 'Lift-off speed is squared, so a faster aircraft needs a much longer runway.', h: 's = v² / 2a.' },
    uz: { p: 'Avialayner 2.0 m/s² bilan tezlanadi va 80 m/s da uziladi. Uning yugurishi qancha uzun?', s: ['s = v² / (2a)', '= 80² / (2 × 2.0)', '= 1600 m'], e: 'Uzilish tezligi kvadratga oshiriladi, shuning uchun tezroq samolyotga ancha uzunroq yoʻlak kerak.', h: 's = v² / 2a.' },
  },
  // 4
  {
    t: 'num', a: 40, u: 's', d: 1,
    en: { p: 'How long does that airliner take to reach 80 m/s at 2.0 m/s²?', s: ['t = v / a', '= 80 / 2.0', '= 40 s'], e: 'About forty seconds from brakes off to lift-off is typical for a large jet.', h: 't = v / a.' },
    uz: { p: 'Oʻsha avialayner 2.0 m/s² bilan 80 m/s ga yetishi uchun qancha vaqt ketadi?', s: ['t = v / a', '= 80 / 2.0', '= 40 s'], e: 'Tormozni qoʻyib yuborishdan uzilishgacha taxminan qirq soniya katta reaktiv samolyot uchun odatiy.', h: 't = v / a.' },
  },
  // 5
  {
    t: 'num', a: 3, u: 'm/s²', d: 2,
    en: { p: 'A 70 000 kg airliner’s engines give 240 000 N of thrust, and drag plus rolling friction average 30 000 N. What is its acceleration?', s: ['F_net = 240 000 − 30 000 = 210 000 N', 'a = F / m = 210 000 / 70 000', '= 3 m/s²'], e: 'Newton’s second law sets the take-off acceleration.', h: 'Net force divided by mass.' },
    uz: { p: '70 000 kg li avialayner dvigatellari 240 000 N tortish kuchi beradi, qarshilik va gʻildirak ishqalanishi oʻrtacha 30 000 N. Uning tezlanishi qancha?', s: ['F_nat = 240 000 − 30 000 = 210 000 N', 'a = F / m = 210 000 / 70 000', '= 3 m/s²'], e: 'Havoga koʻtarilishdagi tezlanishni Nyutonning ikkinchi qonuni belgilaydi.', h: 'Natijaviy kuchni massaga boʻling.' },
  },
  // 6
  {
    t: 'num', a: 67.8, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The airliner weighs 686 000 N, has a wing area of 122 m² and reaches C_L = 2.0 with flaps. What is its lift-off speed in sea-level air (ρ = 1.225 kg/m³)? (v = √(2W / (ρ S C_L)))', s: ['v = √(2W / (ρ S C_L))', '= √(1 372 000 / (1.225 × 122 × 2.0))', '≈ 67.8 m/s'], e: 'Pilots add a margin above this, rotating at a slightly higher speed.', h: 'Set lift equal to weight.' },
    uz: { p: 'Avialayner ogʻirligi 686 000 N, qanot yuzasi 122 m², zakrilkalar bilan C_L = 2.0 ga yetadi. Dengiz sathi havosida (ρ = 1.225 kg/m³) uning uzilish tezligi qancha? (v = √(2W / (ρ S C_L)))', s: ['v = √(2W / (ρ S C_L))', '= √(1 372 000 / (1.225 × 122 × 2.0))', '≈ 67.8 m/s'], e: 'Uchuvchilar bunga zaxira qoʻshib, biroz yuqoriroq tezlikda burunni koʻtaradi.', h: 'Koʻtarish kuchini ogʻirlikka tenglang.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Taking off into a headwind shortens the take-off run.', e: 'True. The wings need a certain airspeed; with air already flowing towards the aircraft, it needs less ground speed to reach it.', h: 'Airspeed, not ground speed, makes lift.' },
    uz: { p: 'Qarshi shamolga qarab havoga koʻtarilish yugurish masofasini qisqartiradi.', e: 'Toʻgʻri. Qanotlarga maʼlum havo tezligi kerak; havo allaqachon samolyotga qarab oqayotgan boʻlsa, unga yetish uchun kamroq yer tezligi kerak.', h: 'Koʻtarish kuchini yer tezligi emas, havo tezligi beradi.' },
  },
  // 8
  {
    t: 'num', a: 1225, u: 'm', d: 2,
    en: { p: 'The airliner needs 80 m/s of airspeed and accelerates at 2.0 m/s². With a 10 m/s headwind, how long is its take-off run?', s: ['ground speed at lift-off = 80 − 10 = 70 m/s', 's = 70² / (2 × 2.0)', '= 1225 m'], e: 'A modest headwind saves hundreds of metres of runway.', h: 'Use the ground speed in s = v² / 2a.' },
    uz: { p: 'Avialaynerga 80 m/s havo tezligi kerak va u 2.0 m/s² bilan tezlanadi. 10 m/s qarshi shamolda uning yugurishi qancha uzun?', s: ['uzilishdagi yer tezligi = 80 − 10 = 70 m/s', 's = 70² / (2 × 2.0)', '= 1225 m'], e: 'Oʻrtacha qarshi shamol yuzlab metr yoʻlakni tejaydi.', h: 's = v² / 2a da yer tezligidan foydalaning.' },
  },
  // 9
  {
    t: 'num', a: 23.4, u: '%', d: 2, tol: 0.02,
    en: { p: 'By what percentage did the 10 m/s headwind shorten the run from 1600 m to 1225 m?', s: ['saving = 1600 − 1225 = 375 m', 'percentage = 375 / 1600 × 100%', '≈ 23.4%'], e: 'Because distance depends on v², a small change in ground speed has a large effect.', h: 'Saving divided by the original.' },
    uz: { p: '10 m/s qarshi shamol yugurishni 1600 m dan 1225 m gacha necha foizga qisqartirdi?', s: ['tejash = 1600 − 1225 = 375 m', 'foiz = 375 / 1600 × 100%', '≈ 23.4%'], e: 'Masofa v² ga bogʻliq boʻlgani uchun yer tezligidagi kichik oʻzgarish katta taʼsir koʻrsatadi.', h: 'Tejashni dastlabki qiymatga boʻling.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do aircraft normally take off into the wind?', o: ['The headwind means less ground speed is needed for the same airspeed, shortening the run', 'The wind pushes the aircraft upwards', 'It makes the engines quieter', 'It saves the tyres from wear only'], e: 'Airports with several runways choose the one most nearly facing into the wind.', h: 'Airspeed = ground speed + headwind.' },
    uz: { p: 'Nima uchun samolyotlar odatda shamolga qarab havoga koʻtariladi?', o: ['Qarshi shamol bir xil havo tezligi uchun kamroq yer tezligi kerakligini bildiradi va yugurishni qisqartiradi', 'Shamol samolyotni yuqoriga itaradi', 'Bu dvigatellarni jimroq qiladi', 'Bu faqat shinalarni yeyilishdan saqlaydi'], e: 'Bir nechta yoʻlakli aeroportlar shamolga eng yaqin qaragan yoʻlakni tanlaydi.', h: 'Havo tezligi = yer tezligi + qarshi shamol.' },
  },
  // 11
  {
    t: 'num', a: 13720, u: 'N', d: 2,
    en: { p: 'The 70 000 kg airliner’s tyres have a rolling-friction coefficient of 0.02. What is the rolling-friction force at the start of the run? (g = 9.8 N/kg)', s: ['F = μ m g', '= 0.02 × 70 000 × 9.8', '= 13 720 N'], e: 'As lift grows during the run, the wheels carry less weight and rolling friction falls.', h: 'F = μmg.' },
    uz: { p: '70 000 kg li avialayner shinalarining dumalash ishqalanish koeffitsiyenti 0.02. Yugurish boshida dumalash ishqalanish kuchi qancha? (g = 9.8 N/kg)', s: ['F = μ m g', '= 0.02 × 70 000 × 9.8', '= 13 720 N'], e: 'Yugurish davomida koʻtarish kuchi ortgani sari gʻildiraklar kamroq ogʻirlik koʻtaradi va dumalash ishqalanishi kamayadi.', h: 'F = μmg.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each take-off speed with its meaning.', pairs: [['V1', 'decision speed: above it the take-off must continue'], ['VR', 'rotation speed: the pilot raises the nose'], ['V2', 'safe climb speed even if one engine fails'], ['Lift-off', 'the moment the wheels leave the runway']], e: 'Pilots calculate these speeds before every flight from the weight, runway and weather.', h: 'Decide, rotate, climb, leave.' },
    uz: { p: 'Har bir havoga koʻtarilish tezligini uning maʼnosi bilan moslang.', pairs: [['V1', 'qaror tezligi: undan keyin koʻtarilish davom ettirilishi shart'], ['VR', 'burunni koʻtarish tezligi: uchuvchi burunni koʻtaradi'], ['V2', 'bitta dvigatel ishdan chiqsa ham xavfsiz koʻtarilish tezligi'], ['Uzilish', 'gʻildiraklar yoʻlakdan uziladigan payt']], e: 'Uchuvchilar bu tezliklarni har bir parvozdan oldin ogʻirlik, yoʻlak va ob-havoga qarab hisoblaydi.', h: 'Qaror, burun, koʻtarilish, uzilish.' },
  },
  // 13
  {
    t: 'order', d: 1,
    en: { p: 'Put the stages of a take-off in order.', items: ['Line up and set take-off power', 'Accelerate along the runway', 'Rotate by raising the nose', 'Lift off and climb away'], e: 'Rotation raises the angle of attack so that the wings make enough lift to leave the ground.', h: 'Power, speed, nose up, airborne.' },
    uz: { p: 'Havoga koʻtarilish bosqichlarini tartiblang.', items: ['Yoʻlakka chiqib, koʻtarilish quvvatini berish', 'Yoʻlak boʻylab tezlanish', 'Burunni koʻtarish', 'Uzilish va koʻtarilib ketish'], e: 'Burunni koʻtarish hujum burchagini oshiradi, shunda qanotlar yerdan uzilish uchun yetarli koʻtarish kuchi hosil qiladi.', h: 'Quvvat, tezlik, burun yuqoriga, havoda.' },
  },
  // 14
  {
    t: 'num', a: 1.21, u: '', d: 3, tol: 0.02,
    en: { p: 'An aircraft is loaded 10% heavier. The square of its lift-off speed rises in proportion to weight, and its acceleration falls in proportion. By roughly what factor does the take-off run grow?', s: ['v² ∝ W gives a factor 1.1', 'a ∝ 1 / W gives another factor 1.1', 'factor = 1.1 × 1.1 = 1.21'], e: 'A 10% heavier aircraft needs about 21% more runway — which is why weight limits matter on short runways.', h: 'Two effects multiply.' },
    uz: { p: 'Samolyot 10% ogʻirroq yuklandi. Uning uzilish tezligi kvadrati ogʻirlikka proporsional ortadi, tezlanishi esa proporsional kamayadi. Yugurish masofasi taxminan necha baravar ortadi?', s: ['v² ∝ W 1.1 koeffitsiyent beradi', 'a ∝ 1 / W yana 1.1 koeffitsiyent beradi', 'koeffitsiyent = 1.1 × 1.1 = 1.21'], e: '10% ogʻirroq samolyotga taxminan 21% koʻproq yoʻlak kerak — shuning uchun qisqa yoʻlaklarda ogʻirlik chegaralari muhim.', h: 'Ikki taʼsir koʻpayadi.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student lists effects on the take-off run. Which line is wrong?', lines: ['A headwind shortens the take-off run', 'A heavier load lengthens it', 'A hot day shortens it because warm air is lighter', 'A high-altitude airport lengthens it'], e: 'Hot air is less dense, so it gives less lift and less engine thrust: a hot day LENGTHENS the run.', h: 'What does heat do to density?' },
    uz: { p: 'Oʻquvchi yugurish masofasiga taʼsirlarni sanaydi. Qaysi qator notoʻgʻri?', lines: ['Qarshi shamol yugurish masofasini qisqartiradi', 'Ogʻirroq yuk uni uzaytiradi', 'Issiq kun uni qisqartiradi, chunki issiq havo yengilroq', 'Baland togʻ aeroporti uni uzaytiradi'], e: 'Issiq havo siyrakroq, shuning uchun kamroq koʻtarish kuchi va dvigatel tortish kuchi beradi: issiq kun yugurishni UZAYTIRADI.', h: 'Issiqlik zichlikka qanday taʼsir qiladi?' },
  },
  // 16
  {
    t: 'fill', a: 30, u: 's', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An aircraft accelerating from rest at 2.0 m/s² reaches 60 m/s after ___ s.', e: 't = v / a = 60 / 2.0 = 30 s.', h: 't = v / a.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Tinch holatdan 2.0 m/s² bilan tezlanayotgan samolyot ___ s dan keyin 60 m/s ga yetadi.', e: 't = v / a = 60 / 2.0 = 30 s boʻladi.', h: 't = v / a.' },
  },
  // 17
  {
    t: 'num', a: 2.24e8, u: 'J', d: 2, tol: 0.02,
    en: { p: 'What kinetic energy does the 70 000 kg airliner have at a lift-off speed of 80 m/s?', s: ['Eₖ = ½ m v²', '= 0.5 × 70 000 × 80²', '= 2.24 × 10⁸ J'], e: 'Over 200 million joules — the energy the brakes would have to absorb in a rejected take-off at that speed.', h: 'Use ½mv².' },
    uz: { p: '70 000 kg li avialayner 80 m/s uzilish tezligida qanday kinetik energiyaga ega?', s: ['Eₖ = ½ m v²', '= 0.5 × 70 000 × 80²', '= 2.24 × 10⁸ J'], e: '200 million jouldan ortiq — shu tezlikda koʻtarilish bekor qilinsa, tormozlar yutishi kerak boʻlgan energiya.', h: '½mv² dan foydalaning.' },
  },
  // 18
  {
    t: 'num', a: 5.6e6, u: 'W', d: 2, tol: 0.02,
    en: { p: 'That kinetic energy (2.24 × 10⁸ J) is gained in 40 s. What average useful power is delivered to the aircraft?', s: ['P = E / t', '= 2.24 × 10⁸ / 40', '= 5.6 × 10⁶ W'], e: 'Several megawatts of useful power — and the engines burn fuel at a much higher rate than that.', h: 'Energy divided by time.' },
    uz: { p: 'Bu kinetik energiya (2.24 × 10⁸ J) 40 s da olinadi. Samolyotga oʻrtacha qancha foydali quvvat beriladi?', s: ['P = E / t', '= 2.24 × 10⁸ / 40', '= 5.6 × 10⁶ W'], e: 'Bir necha megavatt foydali quvvat — dvigatellar esa yoqilgʻini bundan ancha yuqori tezlikda yoqadi.', h: 'Energiyani vaqtga boʻling.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A tailwind makes the take-off run longer.', e: 'True. The aircraft must reach a higher ground speed to get the same airspeed over its wings.', h: 'Wind from behind.' },
    uz: { p: 'Orqadan esadigan shamol yugurish masofasini uzaytiradi.', e: 'Toʻgʻri. Qanotlari ustida bir xil havo tezligini olish uchun samolyot yuqoriroq yer tezligiga yetishi kerak.', h: 'Orqadan shamol.' },
  },
  // 20
  {
    t: 'num', a: 2.5, u: 'm/s²', d: 1, practical: true,
    en: { p: 'Practical: a phone app logs a light aircraft’s take-off run: from rest to 30 m/s in 12 s. What is the average acceleration?', s: ['a = Δv / t', '= 30 / 12', '= 2.5 m/s²'], e: 'A phone’s GPS speed log is a simple way to study real take-offs.', h: 'Change in speed over time.' },
    uz: { p: 'Amaliy: telefon ilovasi yengil samolyotning havoga koʻtarilish yugurishini yozib oladi: 12 s da tinch holatdan 30 m/s gacha. Oʻrtacha tezlanish qancha?', s: ['a = Δv / t', '= 30 / 12', '= 2.5 m/s²'], e: 'Telefonning GPS tezlik yozuvi haqiqiy koʻtarilishlarni oʻrganishning oddiy usuli.', h: 'Tezlik oʻzgarishini vaqtga boʻling.' },
  },
  // 21
  {
    t: 'num', a: 180, u: 'm', d: 2, practical: true,
    en: { p: 'Practical: from the same log (0 to 30 m/s in 12 s, steady acceleration), estimate the take-off run from the area under the velocity–time graph.', s: ['area = ½ × base × height', '= 0.5 × 12 × 30', '= 180 m'], e: 'This matches s = v² / 2a = 30² / 5 = 180 m: two routes to the same answer.', h: 'The area of a triangle.' },
    uz: { p: 'Amaliy: xuddi shu yozuvdan (12 s da 0 dan 30 m/s gacha, bir tekis tezlanish) tezlik–vaqt grafigi ostidagi yuzadan yugurish masofasini baholang.', s: ['yuza = ½ × asos × balandlik', '= 0.5 × 12 × 30', '= 180 m'], e: 'Bu s = v² / 2a = 30² / 5 = 180 m ga mos keladi: bitta javobga ikki yoʻl.', h: 'Uchburchak yuzasi.' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are flaps usually partly lowered for take-off?', o: ['They raise C_Lmax, so the aircraft can lift off at a lower speed and a shorter run', 'They reduce drag to zero', 'They add thrust', 'They act as brakes on the runway'], e: 'Full flap would add too much drag, so take-off uses a smaller setting than landing.', h: 'More lift at low speed.' },
    uz: { p: 'Nima uchun havoga koʻtarilishda zakrilkalar odatda qisman chiqariladi?', o: ['Ular C_Lmax ni oshiradi, shuning uchun samolyot pastroq tezlikda va qisqaroq yugurish bilan uzila oladi', 'Ular qarshilikni nolgacha kamaytiradi', 'Ular tortish kuchi qoʻshadi', 'Ular yoʻlakda tormoz vazifasini bajaradi'], e: 'Toʻliq zakrilka juda koʻp qarshilik qoʻshardi, shuning uchun koʻtarilishda qoʻnishdagidan kichikroq holat ishlatiladi.', h: 'Kichik tezlikda koʻproq koʻtarish kuchi.' },
  },
  // 23
  {
    t: 'num', a: 0.35, u: '', d: 2, tol: 0.02,
    en: { p: 'The airliner has 240 000 N of thrust and weighs 686 000 N. What is its thrust-to-weight ratio?', s: ['T / W = 240 000 / 686 000', '≈ 0.35'], e: 'Well below 1: unlike a rocket, an aircraft does not need thrust greater than its weight, because its wings carry the weight.', h: 'Divide thrust by weight.' },
    uz: { p: 'Avialaynerning tortish kuchi 240 000 N, ogʻirligi 686 000 N. Uning tortish kuchining ogʻirlikka nisbati qancha?', s: ['T / W = 240 000 / 686 000', '≈ 0.35'], e: '1 dan ancha kam: raketadan farqli ravishda samolyotga ogʻirligidan katta tortish kuchi kerak emas, chunki ogʻirlikni qanotlari koʻtaradi.', h: 'Tortish kuchini ogʻirlikka boʻling.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An engine fails just after the airliner passes V1. What do the pilots do?', o: ['Continue the take-off, because there is no longer enough runway to stop', 'Brake as hard as possible', 'Turn off the runway onto the grass', 'Switch off the other engine'], e: 'V1 is chosen so that, beyond it, the aircraft can still take off safely on the remaining engines.', h: 'Above V1 there is no going back.' },
    uz: { p: 'Avialayner V1 dan oʻtgan zahoti bitta dvigatel ishdan chiqadi. Uchuvchilar nima qiladi?', o: ['Havoga koʻtarilishni davom ettiradi, chunki toʻxtash uchun yoʻlak endi yetmaydi', 'Imkon qadar kuchli tormozlaydi', 'Yoʻlakdan oʻtloqqa buriladi', 'Ikkinchi dvigatelni oʻchiradi'], e: 'V1 shunday tanlanadiki, undan keyin samolyot qolgan dvigatellarda xavfsiz koʻtarila oladi.', h: 'V1 dan keyin ortga yoʻl yoʻq.' },
  },
  // 25
  {
    t: 'num', a: 700, u: 'm', d: 2,
    en: { p: 'A take-off is rejected at 70 m/s and the aircraft brakes at 3.5 m/s². How far does it travel before stopping?', s: ['s = v² / (2a)', '= 70² / (2 × 3.5)', '= 700 m'], e: 'V1 must be low enough that the aircraft can still stop on the runway that is left.', h: 'The same formula for slowing down.' },
    uz: { p: 'Havoga koʻtarilish 70 m/s da bekor qilinadi va samolyot 3.5 m/s² bilan tormozlanadi. U toʻxtaguncha qancha masofa bosadi?', s: ['s = v² / (2a)', '= 70² / (2 × 3.5)', '= 700 m'], e: 'V1 shunchalik past boʻlishi kerakki, samolyot qolgan yoʻlakda hali toʻxtay olsin.', h: 'Sekinlashish uchun ham xuddi shu formula.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The take-off speeds a pilot uses are airspeeds, not ground speeds.', e: 'True. Lift depends on the air flowing over the wings, so the instruments show airspeed.', h: 'Wings only feel the air.' },
    uz: { p: 'Uchuvchi foydalanadigan havoga koʻtarilish tezliklari yer tezliklari emas, havo tezliklaridir.', e: 'Toʻgʻri. Koʻtarish kuchi qanotlar ustidan oqayotgan havoga bogʻliq, shuning uchun asboblar havo tezligini koʻrsatadi.', h: 'Qanotlar faqat havoni sezadi.' },
  },
]);

export const xTakeoff: Lesson = {
  id: 'x-takeoff',
  title: 'Take-off Performance',
  tagline: 'How much runway does an aircraft need?',
  level: 2,
  hook: 'A fully loaded jumbo jet needs over three kilometres of runway on a hot day — yet the same aircraft, nearly empty on a cold, windy morning, can be airborne in half that distance.',
  teaser: 'Next time: bringing it all back down — the physics of landing.',
  concepts: [
    { heading: 'The take-off run', body: 'An aircraft accelerates along the runway until its **airspeed** is high enough for lift to exceed weight. With steady acceleration from rest, the run is **s = v² / (2a)**, and the time is **t = v / a**.' },
    { heading: 'Forces on the runway', body: 'The acceleration comes from **F_net = thrust − drag − rolling friction**, with a = F_net / m. An airliner’s thrust is only about a third of its weight: the wings, not the engines, will carry the weight.' },
    { heading: 'Wind, weight and weather', body: 'A **headwind** shortens the run; a tailwind lengthens it. Extra **weight** raises the lift-off speed and lowers the acceleration, so the run grows roughly with W². **Hot** or **high** airfields lower air density and lengthen it too.' },
    { heading: 'Decision speeds', body: 'Pilots calculate **V1** (decision speed), **VR** (rotate) and **V2** (safe climb with an engine out). Below V1 a problem means stopping; above it the take-off continues. **Flaps** lower the lift-off speed.' },
  ],
  formulas: [
    {
      name: 'Take-off distance',
      expr: 's = v² / (2a)',
      vars: [
        { sym: 's', meaning: 'take-off run', unit: 'm' },
        { sym: 'v', meaning: 'ground speed at lift-off', unit: 'm/s' },
        { sym: 'a', meaning: 'average acceleration', unit: 'm/s²' },
      ],
      note: 'Ground speed = airspeed − headwind. a = (thrust − drag − friction) / m. The time is t = v / a.',
    },
  ],
  visual: { kind: 'motion-graph', caption: 'On a velocity–time graph the take-off run is the area under the line. A steeper line (more acceleration) or a lower lift-off speed means less area and a shorter runway.' },
  worked: {
    title: 'An airliner’s take-off run',
    steps: ['Lift-off airspeed 80 m/s, headwind 10 m/s, so ground speed 70 m/s', 'Acceleration a = 2.0 m/s²', 's = v² / (2a) = 70² / (2 × 2.0)', 's = 1225 m, compared with 1600 m in still air'],
  },
  objectives: ['Use s = v² / 2a and t = v / a for the take-off run', 'Find the acceleration from thrust, drag and friction', 'Explain how wind, weight, temperature and flaps affect take-off, and the meaning of V1'],
  realWorld: 'Aircraft carriers steam into the wind at full speed during launches: the wind over the deck, plus a steam or electromagnetic catapult, lets jets get airborne in under 100 m.',
  questions: toQs.questions,
  review: ['s = v² / 2a; t = v / a.', 'a = (thrust − drag − friction) / m.', 'Headwind shortens the run; weight, heat and altitude lengthen it.', 'V1 decision speed, VR rotate, V2 safe climb.'],
};

export const xTakeoffUz: LessonPack = {
  c: [
    ['Havoga koʻtarilish yugurishi', 'Samolyot **havo tezligi** koʻtarish kuchi ogʻirlikdan oshadigan darajaga yetguncha yoʻlak boʻylab tezlanadi. Tinch holatdan bir tekis tezlanishda yugurish **s = v² / (2a)**, vaqt esa **t = v / a**.'],
    ['Yoʻlakdagi kuchlar', 'Tezlanish **F_nat = tortish kuchi − qarshilik − dumalash ishqalanishi** dan kelib chiqadi, a = F_nat / m. Avialayner tortish kuchi ogʻirligining atigi uchdan biricha: ogʻirlikni dvigatellar emas, qanotlar koʻtaradi.'],
    ['Shamol, ogʻirlik va ob-havo', '**Qarshi shamol** yugurishni qisqartiradi; orqa shamol uzaytiradi. Qoʻshimcha **ogʻirlik** uzilish tezligini oshirib, tezlanishni kamaytiradi, shuning uchun yugurish taxminan W² bilan oʻsadi. **Issiq** yoki **baland** aerodromlar havo zichligini kamaytirib, uni ham uzaytiradi.'],
    ['Qaror tezliklari', 'Uchuvchilar **V1** (qaror tezligi), **VR** (burunni koʻtarish) va **V2** (bitta dvigatelsiz xavfsiz koʻtarilish) ni hisoblaydi. V1 dan oldin muammo boʻlsa toʻxtashadi; undan keyin koʻtarilish davom etadi. **Zakrilkalar** uzilish tezligini pasaytiradi.'],
  ],
  f: [{ n: 'Havoga koʻtarilish masofasi', v: ['yugurish masofasi', 'uzilishdagi yer tezligi', 'oʻrtacha tezlanish'], note: 'Yer tezligi = havo tezligi − qarshi shamol. a = (tortish kuchi − qarshilik − ishqalanish) / m. Vaqt t = v / a.' }],
  cap: 'Tezlik–vaqt grafigida yugurish masofasi chiziq ostidagi yuzaga teng. Tikroq chiziq (kattaroq tezlanish) yoki pastroq uzilish tezligi kichikroq yuzani va qisqaroq yoʻlakni bildiradi.',
  w: { t: 'Avialaynerning yugurish masofasi', s: ['Uzilish havo tezligi 80 m/s, qarshi shamol 10 m/s, demak yer tezligi 70 m/s', 'Tezlanish a = 2.0 m/s²', 's = v² / (2a) = 70² / (2 × 2.0)', 's = 1225 m, shamolsiz havodagi 1600 m ga nisbatan'] },
  obj: ['Yugurish uchun s = v² / 2a va t = v / a dan foydalanish', 'Tezlanishni tortish kuchi, qarshilik va ishqalanishdan topish', 'Shamol, ogʻirlik, harorat va zakrilkalar koʻtarilishga qanday taʼsir qilishini va V1 maʼnosini tushuntirish'],
  rw: 'Aviatashuvchilar uchirish paytida toʻliq tezlikda shamolga qarab suzadi: palubadagi shamol va bugʻ yoki elektromagnit katapulta reaktiv samolyotlarga 100 m dan kam masofada havoga koʻtarilish imkonini beradi.',
  r: ['s = v² / 2a; t = v / a.', 'a = (tortish kuchi − qarshilik − ishqalanish) / m.', 'Qarshi shamol yugurishni qisqartiradi; ogʻirlik, issiqlik va balandlik uzaytiradi.', 'V1 qaror tezligi, VR burunni koʻtarish, V2 xavfsiz koʻtarilish.'],
  hk: 'Toʻliq yuklangan katta reaktiv laynerga issiq kunda uch kilometrdan ortiq yoʻlak kerak — lekin xuddi shu samolyot deyarli boʻsh holda sovuq, shamolli tongda yarim masofada havoga koʻtarila oladi.',
  tz: 'Keyingi safar: hammasini yerga qaytarish — qoʻnish fizikasi.',
  q: toQs.uz,
};

// ─────────────────────────────── Landing ───────────────────────────────

const ldQs = bank('x-landing', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'At what angle do airliners normally descend towards the runway on a final approach?', o: ['About 3°', 'About 30°', 'About 45°', 'They fly level until over the runway'], e: 'A shallow, steady 3° glide path gives a gentle descent rate and a predictable touchdown point.', h: 'A very shallow slope.' },
    uz: { p: 'Yakuniy yaqinlashishda avialaynerlar odatda yoʻlakka qanday burchak ostida pasayadi?', o: ['Taxminan 3°', 'Taxminan 30°', 'Taxminan 45°', 'Ular yoʻlak ustigacha gorizontal uchadi'], e: 'Yumshoq, barqaror 3° li glissada sekin pasayish tezligini va oldindan maʼlum yerga tegish nuqtasini beradi.', h: 'Juda yotiq qiyalik.' },
  },
  // 2
  {
    t: 'num', a: 3.66, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'An airliner approaches at 70 m/s along a 3° glide path. What is its rate of descent? (v_y = v sin θ, sin 3° ≈ 0.0523)', s: ['v_y = v sin θ', '= 70 × 0.0523', '≈ 3.66 m/s'], e: 'About 3.7 m/s — fast enough that the pilot must flare before touchdown.', h: 'The vertical part of the velocity.' },
    uz: { p: 'Avialayner 3° li glissada boʻylab 70 m/s tezlikda yaqinlashadi. Uning pasayish tezligi qancha? (v_y = v sin θ, sin 3° ≈ 0.0523)', s: ['v_y = v sin θ', '= 70 × 0.0523', '≈ 3.66 m/s'], e: 'Taxminan 3.7 m/s — uchuvchi yerga tegishdan oldin tekislashi kerak boʻladigan darajada tez.', h: 'Tezlikning vertikal qismi.' },
  },
  // 3
  {
    t: 'num', a: 524, u: 'm', d: 2, tol: 0.02,
    en: { p: 'On a 3° glide path, how high is the aircraft 10 km from the touchdown point? (tan 3° ≈ 0.0524)', s: ['h = d tan θ', '= 10 000 × 0.0524', '≈ 524 m'], e: 'Pilots check their height against distance to confirm they are on the glide path.', h: 'Height = distance × tan θ.' },
    uz: { p: '3° li glissadada yerga tegish nuqtasidan 10 km uzoqlikda samolyot qanchalik balandda boʻladi? (tan 3° ≈ 0.0524)', s: ['h = d tan θ', '= 10 000 × 0.0524', '≈ 524 m'], e: 'Uchuvchilar glissadada ekanini tasdiqlash uchun balandlikni masofa bilan solishtiradi.', h: 'Balandlik = masofa × tan θ.' },
  },
  // 4
  {
    t: 'num', a: 82, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long does it take to descend the last 300 m at 3.66 m/s?', s: ['t = h / v_y', '= 300 / 3.66', '≈ 82 s'], e: 'Under a minute and a half for the final stage of the approach.', h: 'Height divided by descent rate.' },
    uz: { p: 'Oxirgi 300 m ni 3.66 m/s tezlikda pasayish uchun qancha vaqt ketadi?', s: ['t = h / v_y', '= 300 / 3.66', '≈ 82 s'], e: 'Yaqinlashishning yakuniy bosqichi uchun bir yarim daqiqadan kam.', h: 'Balandlikni pasayish tezligiga boʻling.' },
  },
  // 5
  {
    t: 'num', a: 980, u: 'm', d: 2,
    en: { p: 'The aircraft touches down at 70 m/s and decelerates at 2.5 m/s². How far does it roll before stopping? (s = v² / 2a)', s: ['s = v² / (2a)', '= 70² / (2 × 2.5)', '= 980 m'], e: 'Landing distances are planned with a large safety margin on top of this.', h: 'Same formula as take-off.' },
    uz: { p: 'Samolyot 70 m/s da yerga tegadi va 2.5 m/s² bilan sekinlashadi. U toʻxtaguncha qancha masofa yuguradi? (s = v² / 2a)', s: ['s = v² / (2a)', '= 70² / (2 × 2.5)', '= 980 m'], e: 'Qoʻnish masofalari bunga qoʻshimcha katta xavfsizlik zaxirasi bilan rejalashtiriladi.', h: 'Koʻtarilishdagi bilan bir xil formula.' },
  },
  // 6
  {
    t: 'num', a: 1.47e8, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A 60 000 kg airliner touches down at 70 m/s. How much kinetic energy must be removed to stop it?', s: ['Eₖ = ½ m v²', '= 0.5 × 60 000 × 70²', '= 1.47 × 10⁸ J'], e: 'This energy ends up as heat in the brakes, tyres and air.', h: 'Use ½mv².' },
    uz: { p: '60 000 kg li avialayner 70 m/s da yerga tegadi. Uni toʻxtatish uchun qancha kinetik energiyani olib tashlash kerak?', s: ['Eₖ = ½ m v²', '= 0.5 × 60 000 × 70²', '= 1.47 × 10⁸ J'], e: 'Bu energiya oxir-oqibat tormozlar, shinalar va havoda issiqlikka aylanadi.', h: '½mv² dan foydalaning.' },
  },
  // 7
  {
    t: 'num', a: 192, u: '°C', d: 3, tol: 0.02,
    en: { p: 'The brakes absorb 60% of that energy (8.82 × 10⁷ J). They have a total mass of 1000 kg of steel (c = 460 J/(kg °C)). By how much does their temperature rise?', s: ['ΔT = E / (m c)', '= 8.82 × 10⁷ / (1000 × 460)', '≈ 192 °C'], e: 'Brakes glow hot after a heavy landing; carbon brakes that tolerate high temperatures are used on many airliners.', h: 'Q = mcΔT, rearranged.' },
    uz: { p: 'Tormozlar bu energiyaning 60% ini (8.82 × 10⁷ J) yutadi. Ularning umumiy massasi 1000 kg poʻlat (c = 460 J/(kg °C)). Ularning harorati qanchaga koʻtariladi?', s: ['ΔT = E / (m c)', '= 8.82 × 10⁷ / (1000 × 460)', '≈ 192 °C'], e: 'Ogʻir qoʻnishdan keyin tormozlar choʻgʻlanib qiziydi; koʻplab avialaynerlarda yuqori haroratga chidamli uglerod tormozlar ishlatiladi.', h: 'Q = mcΔT ni ifodalang.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does reverse thrust do after landing?', o: ['It turns part of the engine exhaust forwards, helping to slow the aircraft', 'It makes the wheels spin backwards', 'It pushes the aircraft into the air again', 'It cools the brakes with fuel'], e: 'By Newton’s third law, throwing air forwards pushes the aircraft backwards.', h: 'Redirect the exhaust.' },
    uz: { p: 'Qoʻnishdan keyin reversiv tortish nima qiladi?', o: ['U dvigatel chiqindi gazining bir qismini oldinga buradi va samolyotni sekinlashtirishga yordam beradi', 'U gʻildiraklarni orqaga aylantiradi', 'U samolyotni yana havoga itaradi', 'U tormozlarni yoqilgʻi bilan sovutadi'], e: 'Nyutonning uchinchi qonuniga koʻra havoni oldinga otish samolyotni orqaga itaradi.', h: 'Chiqindi gazni yoʻnaltirish.' },
  },
  // 9
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Landing into a headwind shortens the landing roll.', e: 'True. For the same approach airspeed, the ground speed at touchdown is lower, so there is less kinetic energy to remove.', h: 'Lower ground speed.' },
    uz: { p: 'Qarshi shamolga qarab qoʻnish qoʻnishdagi yugurishni qisqartiradi.', e: 'Toʻgʻri. Bir xil yaqinlashish havo tezligida yerga tegishdagi yer tezligi pastroq, shuning uchun olib tashlanadigan kinetik energiya kamroq.', h: 'Pastroq yer tezligi.' },
  },
  // 10
  {
    t: 'match', d: 1,
    en: { p: 'Match each phase of landing with its description.', pairs: [['Approach', 'the steady descent towards the runway'], ['Flare', 'raising the nose just before touchdown to slow the descent'], ['Touchdown', 'the moment the wheels meet the runway'], ['Rollout', 'slowing down along the runway']], e: 'A good landing joins these smoothly, with the main wheels touching first.', h: 'Descend, flare, touch, slow.' },
    uz: { p: 'Qoʻnishning har bir bosqichini uning tavsifi bilan moslang.', pairs: [['Yaqinlashish', 'yoʻlakka qarab barqaror pasayish'], ['Tekislash', 'pasayishni sekinlashtirish uchun yerga tegishdan oldin burunni koʻtarish'], ['Yerga tegish', 'gʻildiraklar yoʻlakka tegadigan payt'], ['Qoʻnishdagi yugurish', 'yoʻlak boʻylab sekinlashish']], e: 'Yaxshi qoʻnish bularni ravon birlashtiradi va asosiy gʻildiraklar birinchi tegadi.', h: 'Pasayish, tekislash, tegish, sekinlashish.' },
  },
  // 11
  {
    t: 'order', d: 1,
    en: { p: 'Put the phases of a landing in order.', items: ['Descend along the glide path', 'Flare just above the runway', 'Touch down on the main wheels', 'Brake and use reverse thrust'], e: 'The flare turns a 3.7 m/s descent into a gentle touchdown.', h: 'From the air to a stop.' },
    uz: { p: 'Qoʻnish bosqichlarini tartiblang.', items: ['Glissada boʻylab pasayish', 'Yoʻlak ustida tekislash', 'Asosiy gʻildiraklarga tegish', 'Tormozlash va reversiv tortishdan foydalanish'], e: 'Tekislash 3.7 m/s pasayishni yumshoq yerga tegishga aylantiradi.', h: 'Havodan toʻxtashgacha.' },
  },
  // 12
  {
    t: 'num', a: 0.255, u: '', d: 2, tol: 0.02,
    en: { p: 'If wheel braking alone gives a deceleration of 2.5 m/s², what friction coefficient between tyres and runway does this need? (μ = a / g, g = 9.8 m/s²)', s: ['μ = a / g', '= 2.5 / 9.8', '≈ 0.255'], e: 'A dry runway easily provides this; a wet or icy one may not.', h: 'Friction force = μmg = ma.' },
    uz: { p: 'Agar faqat gʻildirak tormozi 2.5 m/s² sekinlanish bersa, buning uchun shinalar va yoʻlak orasida qanday ishqalanish koeffitsiyenti kerak? (μ = a / g, g = 9.8 m/s²)', s: ['μ = a / g', '= 2.5 / 9.8', '≈ 0.255'], e: 'Quruq yoʻlak buni osongina taʼminlaydi; hoʻl yoki muzli yoʻlak esa taʼminlamasligi mumkin.', h: 'Ishqalanish kuchi = μmg = ma.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is landing on a wet runway more dangerous?', o: ['Friction is lower, so braking is weaker and the aircraft may aquaplane on a film of water', 'Water makes the aircraft heavier', 'The runway becomes shorter', 'Rain increases lift on the wings'], e: 'Grooved runways let water drain away to reduce aquaplaning.', h: 'Less grip.' },
    uz: { p: 'Nima uchun hoʻl yoʻlakka qoʻnish xavfliroq?', o: ['Ishqalanish kamroq, shuning uchun tormozlash kuchsizroq va samolyot suv qatlamida sirpanib ketishi (akvaplaning) mumkin', 'Suv samolyotni ogʻirlashtiradi', 'Yoʻlak qisqarib qoladi', 'Yomgʻir qanotlardagi koʻtarish kuchini oshiradi'], e: 'Ariqchali yoʻlaklar akvaplaningni kamaytirish uchun suvni oqizib yuboradi.', h: 'Ilashish kamroq.' },
  },
  // 14
  {
    t: 'num', a: 2083, u: 'm', d: 3, tol: 0.02,
    en: { p: 'On a wet runway the friction coefficient falls to 0.12. How far does the aircraft roll from 70 m/s using wheel brakes alone? (a = μg, g = 9.8 m/s²)', s: ['a = μ g = 0.12 × 9.8 ≈ 1.18 m/s²', 's = v² / (2a) = 70² / (2 × 1.176)', '≈ 2083 m'], e: 'More than twice the dry distance — why reverse thrust and spoilers matter so much on wet days.', h: 'Find a first, then s.' },
    uz: { p: 'Hoʻl yoʻlakda ishqalanish koeffitsiyenti 0.12 gacha tushadi. Faqat gʻildirak tormozlari bilan samolyot 70 m/s dan qancha masofa yuguradi? (a = μg, g = 9.8 m/s²)', s: ['a = μ g = 0.12 × 9.8 ≈ 1.18 m/s²', 's = v² / (2a) = 70² / (2 × 1.176)', '≈ 2083 m'], e: 'Quruq masofadan ikki baravardan koʻproq — shuning uchun yomgʻirli kunlarda reversiv tortish va interseptorlar juda muhim.', h: 'Avval a ni, soʻng s ni toping.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes landing. Which line is wrong?', lines: ['The approach usually follows a 3° glide path', 'The pilot flares just before touchdown', 'Landing with a tailwind shortens the landing roll', 'Spoilers dump lift so the weight goes onto the wheels'], e: 'A tailwind raises the ground speed at touchdown, so it LENGTHENS the landing roll.', h: 'Wind from behind adds ground speed.' },
    uz: { p: 'Oʻquvchi qoʻnishni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Yaqinlashish odatda 3° li glissada boʻylab boradi', 'Uchuvchi yerga tegishdan oldin tekislaydi', 'Orqa shamol bilan qoʻnish qoʻnishdagi yugurishni qisqartiradi', 'Interseptorlar koʻtarish kuchini yoʻqotib, ogʻirlikni gʻildiraklarga oʻtkazadi'], e: 'Orqa shamol yerga tegishdagi yer tezligini oshiradi, shuning uchun qoʻnishdagi yugurishni UZAYTIRADI.', h: 'Orqadan shamol yer tezligini qoʻshadi.' },
  },
  // 16
  {
    t: 'fill', a: 52.4, u: 'm', d: 2, tol: 0.02,
    en: { p: 'Complete the sentence.', sen: 'On a 3° approach (tan 3° ≈ 0.0524), the aircraft descends about ___ m for every kilometre it flies.', e: '1000 × 0.0524 ≈ 52 m: the famous “300 feet per nautical mile” rule of thumb.', h: '1000 × tan 3°.' },
    uz: { p: 'Gapni toʻldiring.', sen: '3° li yaqinlashishda (tan 3° ≈ 0.0524) samolyot har bir uchgan kilometrda taxminan ___ m pasayadi.', e: '1000 × 0.0524 ≈ 52 m: mashhur “har dengiz miliga 300 fut” amaliy qoidasi.', h: '1000 × tan 3°.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are spoilers raised on the wings as soon as an airliner touches down?', o: ['They destroy lift, so the weight presses the tyres onto the runway and the brakes grip better', 'They add lift to soften the landing', 'They make the engines go into reverse', 'They clean the wings'], e: 'Without spoilers the wings would still carry much of the weight, and the wheel brakes would skid.', h: 'More weight on the wheels.' },
    uz: { p: 'Nima uchun avialayner yerga tegishi bilan qanotlarda interseptorlar koʻtariladi?', o: ['Ular koʻtarish kuchini yoʻqotadi, shuning uchun ogʻirlik shinalarni yoʻlakka bosadi va tormozlar yaxshiroq ilashadi', 'Ular qoʻnishni yumshatish uchun koʻtarish kuchi qoʻshadi', 'Ular dvigatellarni reversga oʻtkazadi', 'Ular qanotlarni tozalaydi'], e: 'Interseptorlarsiz qanotlar hali ham ogʻirlikning koʻp qismini koʻtarib turardi va gʻildirak tormozlari sirpanardi.', h: 'Gʻildiraklarga koʻproq ogʻirlik.' },
  },
  // 18
  {
    t: 'num', a: 65, u: 'm/s', d: 1,
    en: { p: 'Approach speed is usually about 1.3 times the stall speed with landing flaps. If that stall speed is 50 m/s, what is the approach speed?', s: ['v_app = 1.3 × v_s', '= 1.3 × 50', '= 65 m/s'], e: 'The 30% margin protects against gusts and turns while keeping the landing roll short.', h: 'Multiply by 1.3.' },
    uz: { p: 'Yaqinlashish tezligi odatda qoʻnish zakrilkalari bilan oqim uzilish tezligidan taxminan 1.3 baravar katta. Agar oʻsha oqim uzilish tezligi 50 m/s boʻlsa, yaqinlashish tezligi qancha?', s: ['v_yaq = 1.3 × v_s', '= 1.3 × 50', '= 65 m/s'], e: '30% zaxira yugurishni qisqa saqlagan holda shamol zarbalari va burilishlardan himoya qiladi.', h: '1.3 ga koʻpaytiring.' },
  },
  // 19
  {
    t: 'num', a: 1186, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A pilot lands 10% faster than planned (77 m/s instead of 70 m/s) with the same deceleration of 2.5 m/s². How long is the landing roll?', s: ['s = v² / (2a)', '= 77² / (2 × 2.5)', '≈ 1186 m'], e: 'Just 10% extra speed adds about 21% to the stopping distance.', h: 'Square 77.' },
    uz: { p: 'Uchuvchi rejalashtirilganidan 10% tezroq (70 m/s oʻrniga 77 m/s) xuddi shu 2.5 m/s² sekinlanish bilan qoʻnadi. Qoʻnishdagi yugurish qancha uzun?', s: ['s = v² / (2a)', '= 77² / (2 × 2.5)', '≈ 1186 m'], e: 'Atigi 10% qoʻshimcha tezlik toʻxtash masofasiga taxminan 21% qoʻshadi.', h: '77 ni kvadratga oshiring.' },
  },
  // 20
  {
    t: 'num', a: 0.255, u: '', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a toy car with its wheels locked slides to rest from 2.0 m/s in 0.80 m. Find the coefficient of friction. (a = v² / 2s, μ = a / g, g = 9.8 m/s²)', s: ['a = v² / (2s) = 2.0² / (2 × 0.80) = 2.5 m/s²', 'μ = a / g = 2.5 / 9.8', '≈ 0.255'], e: 'The same method — stopping distance from a known speed — is used to test real runway friction.', h: 'Find the deceleration first.' },
    uz: { p: 'Amaliy: gʻildiraklari qotirilgan oʻyinchoq mashina 2.0 m/s dan 0.80 m da sirpanib toʻxtaydi. Ishqalanish koeffitsiyentini toping. (a = v² / 2s, μ = a / g, g = 9.8 m/s²)', s: ['a = v² / (2s) = 2.0² / (2 × 0.80) = 2.5 m/s²', 'μ = a / g = 2.5 / 9.8', '≈ 0.255'], e: 'Xuddi shu usul — maʼlum tezlikdan toʻxtash masofasi — haqiqiy yoʻlak ishqalanishini sinashda ishlatiladi.', h: 'Avval sekinlanishni toping.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why do you repeat each slide of the toy car several times and average the distances?', o: ['The launch speed and surface vary a little each time, so averaging reduces random error', 'Repeating the slide makes the surface rougher on purpose', 'It warms up the wheels so they grip', 'Averaging is only needed for long distances'], e: 'Random scatter cancels out in the mean, giving a more reliable friction coefficient.', h: 'Random variation.' },
    uz: { p: 'Amaliy: nima uchun oʻyinchoq mashinaning har bir sirpanishini bir necha marta takrorlab, masofalarni oʻrtachalaysiz?', o: ['Har safar boshlangʻich tezlik va sirt biroz farq qiladi, shuning uchun oʻrtachalash tasodifiy xatoni kamaytiradi', 'Takrorlash sirtni ataylab gʻadir-budur qiladi', 'Bu gʻildiraklarni ilashishi uchun isitadi', 'Oʻrtachalash faqat uzun masofalar uchun kerak'], e: 'Tasodifiy tarqoqlik oʻrtacha qiymatda bir-birini yoʻqotadi va ishonchliroq ishqalanish koeffitsiyenti beradi.', h: 'Tasodifiy oʻzgarish.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The flare reduces the aircraft’s rate of descent just before touchdown.', e: 'True. Raising the nose increases the angle of attack and lift for a moment, turning a steady descent into a gentle touchdown.', h: 'Nose up, softer touchdown.' },
    uz: { p: 'Tekislash yerga tegishdan oldin samolyotning pasayish tezligini kamaytiradi.', e: 'Toʻgʻri. Burunni koʻtarish bir zumga hujum burchagi va koʻtarish kuchini oshirib, barqaror pasayishni yumshoq yerga tegishga aylantiradi.', h: 'Burun yuqoriga — yumshoqroq tegish.' },
  },
  // 23
  {
    t: 'num', a: 17.3, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'A 20 m/s wind blows at 30° to the runway direction. What is the headwind component? (cos 30° ≈ 0.866)', s: ['headwind = v cos θ', '= 20 × 0.866', '≈ 17.3 m/s'], e: 'Only the component along the runway helps to shorten the landing roll.', h: 'Component along the runway.' },
    uz: { p: '20 m/s shamol yoʻlak yoʻnalishiga 30° burchak ostida esadi. Qarshi shamol tashkil etuvchisi qancha? (cos 30° ≈ 0.866)', s: ['qarshi shamol = v cos θ', '= 20 × 0.866', '≈ 17.3 m/s'], e: 'Faqat yoʻlak boʻylab tashkil etuvchi qoʻnishdagi yugurishni qisqartirishga yordam beradi.', h: 'Yoʻlak boʻylab tashkil etuvchi.' },
  },
  // 24
  {
    t: 'num', a: 10, u: 'm/s', d: 2,
    en: { p: 'What is the crosswind component of that 20 m/s wind at 30° to the runway? (sin 30° = 0.5)', s: ['crosswind = v sin θ', '= 20 × 0.5', '= 10 m/s'], e: 'Each aircraft type has a maximum demonstrated crosswind; beyond it, pilots divert to another runway.', h: 'Component across the runway.' },
    uz: { p: 'Yoʻlakka 30° burchak ostidagi 20 m/s shamolning yon shamol tashkil etuvchisi qancha? (sin 30° = 0.5)', s: ['yon shamol = v sin θ', '= 20 × 0.5', '= 10 m/s'], e: 'Har bir samolyot turining namoyish qilingan eng katta yon shamol qiymati bor; undan oshsa, uchuvchilar boshqa yoʻlakka ketadi.', h: 'Yoʻlakka koʻndalang tashkil etuvchi.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a go-around?', o: ['Abandoning a landing: full power is applied and the aircraft climbs away to try again', 'Landing on a different runway without warning', 'Circling the airport on the ground', 'Braking in the air'], e: 'A go-around is a normal, safe manoeuvre whenever an approach is not stable.', h: 'Try again.' },
    uz: { p: 'Ikkinchi aylanaga ketish nima?', o: ['Qoʻnishdan voz kechish: toʻliq quvvat beriladi va samolyot qayta urinish uchun koʻtarilib ketadi', 'Ogohlantirishsiz boshqa yoʻlakka qoʻnish', 'Aeroportni yerda aylanib chiqish', 'Havoda tormozlash'], e: 'Ikkinchi aylanaga ketish — yaqinlashish barqaror boʻlmagan har safar bajariladigan oddiy, xavfsiz manevr.', h: 'Yana bir urinish.' },
  },
  // 26
  {
    t: 'num', a: 28, u: 's', d: 1,
    en: { p: 'How long does it take to stop from 70 m/s at a deceleration of 2.5 m/s²?', s: ['t = v / a', '= 70 / 2.5', '= 28 s'], e: 'About half a minute of firm braking after touchdown.', h: 't = v / a.' },
    uz: { p: '70 m/s dan 2.5 m/s² sekinlanish bilan toʻxtash uchun qancha vaqt ketadi?', s: ['t = v / a', '= 70 / 2.5', '= 28 s'], e: 'Yerga tegishdan keyin taxminan yarim daqiqa qattiq tormozlash.', h: 't = v / a.' },
  },
]);

export const xLanding: Lesson = {
  id: 'x-landing',
  title: 'Landing',
  tagline: 'Bringing an aircraft safely back to the ground',
  level: 2,
  hook: 'A landing airliner has more kinetic energy than a hundred cars on a motorway. In about thirty seconds all of it has to be turned into heat — without skidding off the end of the runway.',
  teaser: 'Next time: flying with no engine at all — gliding.',
  concepts: [
    { heading: 'The approach', body: 'Airliners descend along a steady **3° glide path**. The rate of descent is **v_y = v sin θ** — about 3.7 m/s at 70 m/s. The approach speed is about **1.3 × the stall speed** with landing flaps.' },
    { heading: 'Flare and touchdown', body: 'Just above the runway the pilot **flares**, raising the nose to slow the descent, and the main wheels touch first. Landing **into the wind** lowers the ground speed at touchdown.' },
    { heading: 'Stopping', body: 'The kinetic energy **½mv²** must be removed. **Spoilers** dump lift so the tyres grip, **wheel brakes** turn energy into heat, and **reverse thrust** throws air forwards. The roll is **s = v² / 2a**.' },
    { heading: 'Runway conditions', body: 'Wet or icy runways have lower **friction**, so braking is weaker and the roll can more than double. Landing 10% too fast adds about 21% to the stopping distance. If in doubt, pilots **go around**.' },
  ],
  formulas: [
    {
      name: 'Rate of descent',
      expr: 'v_y = v sin θ',
      vars: [
        { sym: 'v_y', meaning: 'vertical speed (rate of descent)', unit: 'm/s' },
        { sym: 'v', meaning: 'speed along the flight path', unit: 'm/s' },
        { sym: 'θ', meaning: 'glide-path angle', unit: '°' },
      ],
      note: 'Typical approach: θ = 3°. Landing roll s = v² / 2a; braking a = μg with wheel brakes alone.',
    },
  ],
  visual: { kind: 'aero', params: { mode: 'flight' }, caption: 'Balance the forces on the approach: with thrust reduced, part of the weight acts along the flight path and the aircraft descends steadily down its glide slope.' },
  worked: {
    title: 'A wet-runway landing',
    steps: ['Touchdown speed 70 m/s, wet-runway friction μ = 0.12', 'Deceleration a = μg = 0.12 × 9.8 ≈ 1.18 m/s²', 's = v² / 2a = 70² / (2 × 1.176)', 's ≈ 2083 m, compared with 980 m on a dry runway'],
  },
  objectives: ['Use v_y = v sin θ and glide-path geometry for the approach', 'Calculate landing rolls, stopping times and brake heating', 'Explain the roles of the flare, spoilers, reverse thrust, wind and runway friction'],
  realWorld: 'Some short runways end in a bed of crushable concrete blocks: an aircraft that overruns sinks into them and is brought to a stop within a few hundred metres.',
  questions: ldQs.questions,
  review: ['3° glide path; v_y = v sin θ.', 'Flare before touchdown; land into the wind.', 'Landing roll s = v² / 2a; energy ½mv² becomes heat.', 'Wet runways and extra speed lengthen the roll a lot.'],
};

export const xLandingUz: LessonPack = {
  c: [
    ['Yaqinlashish', 'Avialaynerlar barqaror **3° li glissada** boʻylab pasayadi. Pasayish tezligi **v_y = v sin θ** — 70 m/s da taxminan 3.7 m/s. Yaqinlashish tezligi qoʻnish zakrilkalari bilan **oqim uzilish tezligining taxminan 1.3 baravari**.'],
    ['Tekislash va yerga tegish', 'Yoʻlak ustida uchuvchi pasayishni sekinlashtirish uchun burunni koʻtarib **tekislaydi** va asosiy gʻildiraklar birinchi tegadi. **Shamolga qarab** qoʻnish yerga tegishdagi yer tezligini pasaytiradi.'],
    ['Toʻxtash', 'Kinetik energiya **½mv²** ni olib tashlash kerak. **Interseptorlar** koʻtarish kuchini yoʻqotib, shinalarni ilashtiradi, **gʻildirak tormozlari** energiyani issiqlikka aylantiradi, **reversiv tortish** esa havoni oldinga otadi. Yugurish **s = v² / 2a**.'],
    ['Yoʻlak holati', 'Hoʻl yoki muzli yoʻlaklarda **ishqalanish** past, shuning uchun tormozlash kuchsizroq va yugurish ikki baravardan ham uzayishi mumkin. 10% tez qoʻnish toʻxtash masofasiga taxminan 21% qoʻshadi. Shubha boʻlsa, uchuvchilar **ikkinchi aylanaga ketadi**.'],
  ],
  f: [{ n: 'Pasayish tezligi', v: ['vertikal tezlik (pasayish tezligi)', 'parvoz yoʻli boʻylab tezlik', 'glissada burchagi'], note: 'Odatiy yaqinlashish: θ = 3°. Qoʻnishdagi yugurish s = v² / 2a; faqat gʻildirak tormozlari bilan a = μg.' }],
  cap: 'Yaqinlashishdagi kuchlarni muvozanatlang: tortish kuchi kamaytirilganda ogʻirlikning bir qismi parvoz yoʻli boʻylab taʼsir qiladi va samolyot glissada boʻylab barqaror pasayadi.',
  w: { t: 'Hoʻl yoʻlakka qoʻnish', s: ['Yerga tegish tezligi 70 m/s, hoʻl yoʻlak ishqalanishi μ = 0.12', 'Sekinlanish a = μg = 0.12 × 9.8 ≈ 1.18 m/s²', 's = v² / 2a = 70² / (2 × 1.176)', 's ≈ 2083 m, quruq yoʻlakdagi 980 m ga nisbatan'] },
  obj: ['Yaqinlashish uchun v_y = v sin θ va glissada geometriyasidan foydalanish', 'Qoʻnishdagi yugurish, toʻxtash vaqti va tormozlarning qizishini hisoblash', 'Tekislash, interseptorlar, reversiv tortish, shamol va yoʻlak ishqalanishining rolini tushuntirish'],
  rw: 'Baʼzi qisqa yoʻlaklar oxirida eziladigan beton bloklar qatlami bor: yoʻlakdan chiqib ketgan samolyot ularga botib, bir necha yuz metr ichida toʻxtatiladi.',
  r: ['3° li glissada; v_y = v sin θ.', 'Yerga tegishdan oldin tekislash; shamolga qarab qoʻnish.', 'Qoʻnishdagi yugurish s = v² / 2a; ½mv² energiya issiqlikka aylanadi.', 'Hoʻl yoʻlaklar va ortiqcha tezlik yugurishni ancha uzaytiradi.'],
  hk: 'Qoʻnayotgan avialayner avtomagistraldagi yuzta mashinadan koʻproq kinetik energiyaga ega. Taxminan oʻttiz soniyada uning hammasi issiqlikka aylanishi kerak — yoʻlak oxiridan sirpanib chiqib ketmasdan.',
  tz: 'Keyingi safar: umuman dvigatelsiz uchish — planirovka.',
  q: ldQs.uz,
};

// ─────────────────────────────── Gliding ───────────────────────────────

const glQs = bank('x-gliding', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A glider has no engine. What keeps it moving forwards through the air?', o: ['Gravity: it trades height for speed, sliding down a gentle slope through the air', 'A hidden battery-powered propeller', 'The wind always pushes it from behind', 'Magnetic forces from the ground'], e: 'Part of the glider’s weight acts along its flight path, balancing the drag — just like a ball rolling down a gentle hill.', h: 'Always going slightly downhill.' },
    uz: { p: 'Planerda dvigatel yoʻq. Uni havoda oldinga nima harakatlantiradi?', o: ['Gravitatsiya: u balandlikni tezlikka almashtirib, havoda yotiq qiyalik boʻylab sirpanib tushadi', 'Yashirin batareyali propeller', 'Shamol uni doimo orqadan itaradi', 'Yerdan keladigan magnit kuchlari'], e: 'Planer ogʻirligining bir qismi parvoz yoʻli boʻylab taʼsir qilib, qarshilikni muvozanatlaydi — xuddi yotiq tepalikdan dumalayotgan shar kabi.', h: 'Doimo biroz pastga.' },
  },
  // 2
  {
    t: 'num', a: 40000, u: 'm', d: 1,
    en: { p: 'A glider has a glide ratio (L/D) of 40. How far can it glide from a height of 1000 m in still air?', s: ['distance = (L/D) × height', '= 40 × 1000', '= 40 000 m'], e: 'Forty kilometres from just one kilometre of height.', h: 'Glide ratio × height.' },
    uz: { p: 'Planerning planirovka sifati (L/D) 40. Shamolsiz havoda u 1000 m balandlikdan qancha uzoqqa ucha oladi?', s: ['masofa = (L/D) × balandlik', '= 40 × 1000', '= 40 000 m'], e: 'Atigi bir kilometr balandlikdan qirq kilometr.', h: 'Planirovka sifati × balandlik.' },
  },
  // 3
  {
    t: 'num', a: 1.43, u: '°', d: 2, tol: 0.02,
    en: { p: 'What is the glide angle of a glider with L/D = 40? (tan θ = 1 / (L/D))', s: ['tan θ = 1 / 40 = 0.025', 'θ = arctan 0.025', '≈ 1.43°'], e: 'A slope of less than one and a half degrees — far gentler than any road.', h: 'Inverse tangent of 1/40.' },
    uz: { p: 'L/D = 40 boʻlgan planerning planirovka burchagi qancha? (tan θ = 1 / (L/D))', s: ['tan θ = 1 / 40 = 0.025', 'θ = arctan 0.025', '≈ 1.43°'], e: 'Bir yarim gradusdan kam qiyalik — har qanday yoʻldan ancha yotiq.', h: '1/40 ning teskari tangensi.' },
  },
  // 4
  {
    t: 'num', a: 187000, u: 'm', d: 2,
    en: { p: 'An airliner with all engines failed at 11 000 m has a glide ratio of 17. How far could it glide in still air?', s: ['distance = 17 × 11 000', '= 187 000 m'], e: 'About 187 km — airliners that lost all engine power have glided to safe landings.', h: 'Glide ratio × height.' },
    uz: { p: '11 000 m da barcha dvigatellari ishdan chiqqan avialaynerning planirovka sifati 17. U shamolsiz havoda qancha uzoqqa ucha oladi?', s: ['masofa = 17 × 11 000', '= 187 000 m'], e: 'Taxminan 187 km — barcha dvigatel quvvatini yoʻqotgan avialaynerlar planirovka qilib xavfsiz qoʻngan.', h: 'Planirovka sifati × balandlik.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An airliner whose engines all stop at cruising height can glide more than 100 km.', e: 'True. In 2001 an airliner with no fuel glided about 120 km to a safe landing in the Azores.', h: 'L/D of about 17.' },
    uz: { p: 'Parvoz balandligida barcha dvigatellari toʻxtagan avialayner 100 km dan koʻproq planirovka qila oladi.', e: 'Toʻgʻri. 2001 yilda yoqilgʻisi tugagan avialayner taxminan 120 km planirovka qilib, Azor orollariga xavfsiz qoʻngan.', h: 'L/D taxminan 17.' },
  },
  // 6
  {
    t: 'num', a: 0.75, u: 'm/s', d: 2,
    en: { p: 'A glider flies at 30 m/s with a glide ratio of 40. What is its sink rate in still air?', s: ['sink rate = v / (L/D)', '= 30 / 40', '= 0.75 m/s'], e: 'Less than a metre per second — slower than a falling leaf.', h: 'Speed divided by glide ratio.' },
    uz: { p: 'Planer 30 m/s tezlikda 40 planirovka sifati bilan uchadi. Shamolsiz havoda uning pasayish tezligi qancha?', s: ['pasayish tezligi = v / (L/D)', '= 30 / 40', '= 0.75 m/s'], e: 'Soniyasiga bir metrdan kam — tushayotgan bargdan ham sekinroq.', h: 'Tezlikni planirovka sifatiga boʻling.' },
  },
  // 7
  {
    t: 'num', a: 1.25, u: 'm/s', d: 2,
    en: { p: 'The glider (sink rate 0.75 m/s) circles in a thermal where the air rises at 2.0 m/s. How fast does it climb?', s: ['climb = air rising − sink', '= 2.0 − 0.75', '= 1.25 m/s'], e: 'The glider still sinks through the air, but the air itself rises faster.', h: 'Subtract the sink from the lift.' },
    uz: { p: 'Planer (pasayish tezligi 0.75 m/s) havo 2.0 m/s tezlikda koʻtarilayotgan termik oqimda aylanadi. U qanchalik tez koʻtariladi?', s: ['koʻtarilish = havo koʻtarilishi − pasayish', '= 2.0 − 0.75', '= 1.25 m/s'], e: 'Planer havo ichida hali ham pasayadi, lekin havoning oʻzi tezroq koʻtariladi.', h: 'Koʻtarilishdan pasayishni ayiring.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a thermal?', o: ['A column of rising warm air that a glider circles in to gain height', 'A layer of cold air sinking to the ground', 'A gust of wind along the runway', 'The heat from a glider’s instruments'], e: 'Sunshine heats patches of ground; the warm, less dense air above them rises in bubbles and columns.', h: 'Warm air rises.' },
    uz: { p: 'Termik oqim nima?', o: ['Planer balandlik olish uchun ichida aylanadigan koʻtariluvchi iliq havo ustuni', 'Yerga choʻkayotgan sovuq havo qatlami', 'Yoʻlak boʻylab shamol zarbasi', 'Planer asboblaridan chiqadigan issiqlik'], e: 'Quyosh yerning ayrim joylarini isitadi; ularning ustidagi iliq, siyrakroq havo pufak va ustunlar boʻlib koʻtariladi.', h: 'Iliq havo koʻtariladi.' },
  },
  // 9
  {
    t: 'num', a: 800, u: 's', d: 1,
    en: { p: 'Climbing at 1.25 m/s, how long does the glider take to gain 1000 m?', s: ['t = h / v', '= 1000 / 1.25', '= 800 s'], e: 'About 13 minutes of circling buys another 40 km of gliding.', h: 'Height divided by climb rate.' },
    uz: { p: '1.25 m/s tezlikda koʻtarilayotgan planerga 1000 m balandlik olish uchun qancha vaqt kerak?', s: ['t = h / v', '= 1000 / 1.25', '= 800 s'], e: 'Taxminan 13 daqiqa aylanish yana 40 km planirovkaga imkon beradi.', h: 'Balandlikni koʻtarilish tezligiga boʻling.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each kind of rising or sinking air with its description.', pairs: [['Thermal', 'a rising column of sun-warmed air'], ['Ridge lift', 'air forced up the windward side of a hill'], ['Wave lift', 'air rising in waves downwind of mountains'], ['Sink', 'descending air that makes a glider lose height faster']], e: 'Glider pilots read clouds, hills and birds to find the rising air.', h: 'Sun, hill, mountain waves, falling air.' },
    uz: { p: 'Koʻtariluvchi yoki choʻkuvchi havoning har bir turini uning tavsifi bilan moslang.', pairs: [['Termik oqim', 'quyoshda isigan havoning koʻtariluvchi ustuni'], ['Qiyalik oqimi', 'tepalikning shamol tomonidan yuqoriga majburan koʻtarilgan havo'], ['Toʻlqin oqimi', 'togʻlarning shamol orti tomonida toʻlqin boʻlib koʻtarilayotgan havo'], ['Choʻkish', 'planerni tezroq balandlik yoʻqotishga majbur qiladigan pasayuvchi havo']], e: 'Planer uchuvchilari koʻtariluvchi havoni topish uchun bulutlar, tepaliklar va qushlarni kuzatadi.', h: 'Quyosh, tepalik, togʻ toʻlqinlari, tushayotgan havo.' },
  },
  // 11
  {
    t: 'num', a: 3.92e6, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A 400 kg glider descends 1000 m. How much gravitational potential energy does it lose? (g = 9.8 N/kg)', s: ['ΔE = m g h', '= 400 × 9.8 × 1000', '= 3.92 × 10⁶ J'], e: 'This energy is used up overcoming drag along the glide.', h: 'Use mgh.' },
    uz: { p: '400 kg li planer 1000 m pasayadi. U qancha gravitatsion potensial energiya yoʻqotadi? (g = 9.8 N/kg)', s: ['ΔE = m g h', '= 400 × 9.8 × 1000', '= 3.92 × 10⁶ J'], e: 'Bu energiya planirovka davomida qarshilikni yengishga sarflanadi.', h: 'mgh dan foydalaning.' },
  },
  // 12
  {
    t: 'num', a: 2940, u: 'W', d: 3,
    en: { p: 'The 400 kg glider (weight 3920 N) sinks at 0.75 m/s. At what rate is it losing gravitational potential energy?', s: ['P = W × sink rate', '= 3920 × 0.75', '= 2940 W'], e: 'About 3 kW: the “engine” of a glider is gravity, paid for with height.', h: 'Power = force × velocity.' },
    uz: { p: '400 kg li planer (ogʻirligi 3920 N) 0.75 m/s tezlikda pasayadi. U gravitatsion potensial energiyani qanday tezlikda yoʻqotmoqda?', s: ['P = W × pasayish tezligi', '= 3920 × 0.75', '= 2940 W'], e: 'Taxminan 3 kW: planerning “dvigateli” — balandlik evaziga ishlaydigan gravitatsiya.', h: 'Quvvat = kuch × tezlik.' },
  },
  // 13
  {
    t: 'num', a: 98, u: 'N', d: 2,
    en: { p: 'In a steady glide, lift is almost equal to the 3920 N weight. With L/D = 40, what is the drag?', s: ['D = L / (L/D)', '= 3920 / 40', '= 98 N'], e: 'Less than 100 N of drag on a 400 kg aircraft — that is what clean, efficient design achieves.', h: 'Divide the lift by the glide ratio.' },
    uz: { p: 'Barqaror planirovkada koʻtarish kuchi 3920 N ogʻirlikka deyarli teng. L/D = 40 boʻlsa, qarshilik qancha?', s: ['D = L / (L/D)', '= 3920 / 40', '= 98 N'], e: '400 kg li uchish apparatida 100 N dan kam qarshilik — toza, samarali konstruksiya aynan shunga erishadi.', h: 'Koʻtarish kuchini planirovka sifatiga boʻling.' },
  },
  // 14
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student explains gliding. Which line is wrong?', lines: ['A glider is always slowly descending through the air around it', 'It can still climb if the air around it rises faster', 'A glider with a higher L/D can glide further', 'Adding weight makes a glider glide further from the same height'], e: 'Extra weight does not change the glide ratio; the glider just flies the same slope FASTER. The distance from a given height stays the same.', h: 'Does weight change L/D?' },
    uz: { p: 'Oʻquvchi planirovkani tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Planer atrofidagi havoda doimo sekin pasayadi', 'Atrofidagi havo tezroq koʻtarilsa, u baribir koʻtarila oladi', 'L/D yuqoriroq planer uzoqroq ucha oladi', 'Ogʻirlik qoʻshish planerni bir xil balandlikdan uzoqroq uchiradi'], e: 'Qoʻshimcha ogʻirlik planirovka sifatini oʻzgartirmaydi; planer xuddi shu qiyalik boʻylab TEZROQ uchadi xolos. Berilgan balandlikdan masofa oʻzgarmaydi.', h: 'Ogʻirlik L/D ni oʻzgartiradimi?' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Racing glider pilots sometimes carry water ballast on strong-thermal days. Why?', o: ['A heavier glider flies faster along the same glide angle, so it covers ground more quickly between thermals', 'Extra weight lets it glide further from the same height', 'Water makes the wings more slippery', 'It cools the pilot'], e: 'The water can be dumped if the thermals weaken, when slower flight and gentle climbs matter more.', h: 'Same slope, higher speed.' },
    uz: { p: 'Poyga planerlari uchuvchilari kuchli termik oqimli kunlarda baʼzan suv ballasti oladi. Nima uchun?', o: ['Ogʻirroq planer xuddi shu planirovka burchagi boʻylab tezroq uchadi, shuning uchun termik oqimlar orasidagi masofani tezroq bosib oʻtadi', 'Qoʻshimcha ogʻirlik bir xil balandlikdan uzoqroq uchishga imkon beradi', 'Suv qanotlarni silliqroq qiladi', 'U uchuvchini sovutadi'], e: 'Agar termik oqimlar zaiflashsa, sekinroq parvoz va yumshoq koʻtarilish muhimroq boʻlganda, suvni toʻkib yuborish mumkin.', h: 'Qiyalik bir xil, tezlik yuqori.' },
  },
  // 16
  {
    t: 'fill', a: 50, u: 'km', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In still air, a glider with L/D = 50 can glide ___ km from a height of 1 km.', e: '50 × 1 km = 50 km: the glide ratio tells you how many kilometres per kilometre of height.', h: 'Glide ratio × height.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Shamolsiz havoda L/D = 50 boʻlgan planer 1 km balandlikdan ___ km ucha oladi.', e: '50 × 1 km = 50 km: planirovka sifati har bir kilometr balandlikka necha kilometr toʻgʻri kelishini aytadi.', h: 'Planirovka sifati × balandlik.' },
  },
  // 17
  {
    t: 'num', a: 26.7, u: '', d: 3, tol: 0.02,
    en: { p: 'A glider with L/D = 40 flies at 30 m/s airspeed into a 10 m/s headwind. How far over the ground does it travel per metre of height lost?', s: ['ground speed = 30 − 10 = 20 m/s', 'ratio over the ground = 40 × 20 / 30', '≈ 26.7'], e: 'A headwind cuts the distance over the ground by a third — pilots speed up into wind to reduce the time spent sinking.', h: 'Scale the glide ratio by ground speed / airspeed.' },
    uz: { p: 'L/D = 40 boʻlgan planer 10 m/s qarshi shamolga qarab 30 m/s havo tezligida uchadi. U har bir yoʻqotgan metr balandlikka yer ustida qancha masofa bosadi?', s: ['yer tezligi = 30 − 10 = 20 m/s', 'yer ustidagi nisbat = 40 × 20 / 30', '≈ 26.7'], e: 'Qarshi shamol yer ustidagi masofani uchdan birga qisqartiradi — uchuvchilar pasayishga ketadigan vaqtni kamaytirish uchun shamolga qarab tezlikni oshiradi.', h: 'Planirovka sifatini yer tezligi / havo tezligi ga koʻpaytiring.' },
  },
  // 18
  {
    t: 'order', d: 2,
    en: { p: 'Put these in order from the best glide ratio to the worst.', items: ['A competition glider (about 60)', 'An airliner (about 17)', 'The Space Shuttle on approach (about 4.5)', 'A wingsuit flyer (about 2.5)'], e: 'The Space Shuttle came down so steeply that its pilots called it a “flying brick”.', h: 'Biggest number first.' },
    uz: { p: 'Bularni eng yaxshi planirovka sifatidan eng yomonigacha tartiblang.', items: ['Musobaqa planeri (taxminan 60)', 'Avialayner (taxminan 17)', 'Yaqinlashayotgan Space Shuttle (taxminan 4.5)', 'Vingsyutdagi uchuvchi (taxminan 2.5)'], e: 'Space Shuttle shunchalik tik tushganki, uning uchuvchilari uni “uchar gʻisht” deb atagan.', h: 'Eng katta son birinchi.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Space Shuttle returned from orbit and landed as a glider, with no engine power.', e: 'True. It had one chance at each landing, so its approach was planned very precisely.', h: 'No second attempt.' },
    uz: { p: 'Space Shuttle orbitadan qaytib, dvigatel quvvatisiz planer sifatida qoʻngan.', e: 'Toʻgʻri. Har bir qoʻnishda uning faqat bitta imkoniyati boʻlgan, shuning uchun yaqinlashish juda aniq rejalashtirilgan.', h: 'Ikkinchi urinish yoʻq.' },
  },
  // 20
  {
    t: 'num', a: 4.5, u: '', d: 2, practical: true,
    en: { p: 'Practical: indoors, a paper glider launched gently from a height of 2.0 m lands 9.0 m away. What is its glide ratio?', s: ['glide ratio = distance / height', '= 9.0 / 2.0', '= 4.5'], e: 'About the same as the Space Shuttle — paper gliders are not very efficient!', h: 'Distance over height.' },
    uz: { p: 'Amaliy: xonada 2.0 m balandlikdan ohista uchirilgan qogʻoz planer 9.0 m uzoqlikka qoʻnadi. Uning planirovka sifati qancha?', s: ['planirovka sifati = masofa / balandlik', '= 9.0 / 2.0', '= 4.5'], e: 'Taxminan Space Shuttle bilan bir xil — qogʻoz planerlar unchalik samarali emas!', h: 'Masofani balandlikka boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: how should you compare two paper-glider designs fairly?', o: ['Launch each from the same height, in the same way, indoors in still air, several times', 'Throw one harder than the other', 'Launch them from different heights', 'Fly them outdoors on a windy day'], e: 'Keeping everything else the same means any difference in distance comes from the design.', h: 'A fair test.' },
    uz: { p: 'Amaliy: ikki qogʻoz planer konstruksiyasini qanday qilib adolatli solishtirish kerak?', o: ['Har birini bir xil balandlikdan, bir xil usulda, xonada shamolsiz havoda bir necha marta uchirish', 'Birini ikkinchisidan kuchliroq otish', 'Ularni turli balandliklardan uchirish', 'Ularni shamolli kunda tashqarida uchirish'], e: 'Qolgan hamma narsani bir xil saqlash masofadagi har qanday farq konstruksiyadan kelishini bildiradi.', h: 'Adolatli sinov.' },
  },
  // 22
  {
    t: 'num', a: 1, u: 'm/s', d: 1,
    en: { p: 'A hang glider flies at 12 m/s with a glide ratio of 12. What is its sink rate?', s: ['sink rate = v / (L/D)', '= 12 / 12', '= 1 m/s'], e: 'Hang-glider pilots need thermals rising faster than 1 m/s to stay up.', h: 'Speed divided by glide ratio.' },
    uz: { p: 'Deltaplan 12 m/s tezlikda 12 planirovka sifati bilan uchadi. Uning pasayish tezligi qancha?', s: ['pasayish tezligi = v / (L/D)', '= 12 / 12', '= 1 m/s'], e: 'Deltaplan uchuvchilari havoda qolish uchun 1 m/s dan tezroq koʻtariladigan termik oqimlarga muhtoj.', h: 'Tezlikni planirovka sifatiga boʻling.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which instrument tells a glider pilot whether the air around them is rising or sinking?', o: ['The variometer, which shows the rate of climb or sink', 'The compass', 'The fuel gauge', 'The engine thermometer'], e: 'Variometers often beep faster as the climb rate rises, so the pilot can keep their eyes outside.', h: 'It measures vertical speed.' },
    uz: { p: 'Qaysi asbob planer uchuvchisiga atrofidagi havo koʻtarilayotgani yoki choʻkayotganini bildiradi?', o: ['Variometr — u koʻtarilish yoki pasayish tezligini koʻrsatadi', 'Kompas', 'Yoqilgʻi oʻlchagichi', 'Dvigatel termometri'], e: 'Variometrlar koʻpincha koʻtarilish tezligi ortgan sari tezroq signal beradi, shunda uchuvchi koʻzini tashqaridan uzmaydi.', h: 'U vertikal tezlikni oʻlchaydi.' },
  },
  // 24
  {
    t: 'num', a: 800, u: 'm', d: 2,
    en: { p: 'A glider with L/D = 30 must reach an airfield 15 km away and arrive with 300 m to spare. What height does it need now?', s: ['height to glide 15 km = 15 000 / 30 = 500 m', 'add the safety margin: 500 + 300', '= 800 m'], e: 'Pilots constantly calculate a “final glide” like this, with extra margin for sinking air.', h: 'Distance ÷ L/D, plus the margin.' },
    uz: { p: 'L/D = 30 boʻlgan planer 15 km uzoqlikdagi aerodromga yetib, 300 m zaxira bilan kelishi kerak. Hozir unga qanday balandlik kerak?', s: ['15 km ucha olish uchun balandlik = 15 000 / 30 = 500 m', 'xavfsizlik zaxirasini qoʻshing: 500 + 300', '= 800 m'], e: 'Uchuvchilar choʻkuvchi havo uchun qoʻshimcha zaxira bilan bunday “yakuniy planirovka”ni doimo hisoblab turadi.', h: 'Masofa ÷ L/D, ustiga zaxira.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In still air, a glider’s glide ratio is equal to its lift-to-drag ratio.', e: 'True. In a steady glide the forces balance so that distance / height = L / D.', h: 'Force balance in the glide.' },
    uz: { p: 'Shamolsiz havoda planerning planirovka sifati uning koʻtarish kuchi va qarshilik nisbatiga teng.', e: 'Toʻgʻri. Barqaror planirovkada kuchlar muvozanatlashadi, shunda masofa / balandlik = L / D.', h: 'Planirovkadagi kuchlar muvozanati.' },
  },
  // 26
  {
    t: 'num', a: 3.37, u: '°', d: 2, tol: 0.02,
    en: { p: 'What is the glide angle of an airliner with L/D = 17?', s: ['tan θ = 1 / 17 ≈ 0.0588', 'θ = arctan 0.0588', '≈ 3.37°'], e: 'Close to the 3° approach angle — an engine-out airliner glides at about the slope of a normal approach.', h: 'Inverse tangent of 1/17.' },
    uz: { p: 'L/D = 17 boʻlgan avialaynerning planirovka burchagi qancha?', s: ['tan θ = 1 / 17 ≈ 0.0588', 'θ = arctan 0.0588', '≈ 3.37°'], e: '3° li yaqinlashish burchagiga yaqin — dvigatelsiz avialayner taxminan oddiy yaqinlashish qiyaligida planirovka qiladi.', h: '1/17 ning teskari tangensi.' },
  },
]);

export const xGliding: Lesson = {
  id: 'x-gliding',
  title: 'Gliding',
  tagline: 'Flying on gravity and rising air',
  level: 2,
  hook: 'Glider pilots have flown over 3000 km in a single day — with no engine at all. Their fuel is height, and the sky keeps giving them more.',
  teaser: 'Next time: what happens as aircraft approach and pass the speed of sound.',
  concepts: [
    { heading: 'Trading height for distance', body: 'A glider always sinks slowly through the air around it. Part of its **weight** acts along the flight path and balances **drag**. In still air the **glide ratio** — distance per unit height — equals **L/D**.' },
    { heading: 'Glide angle and sink rate', body: 'The glide angle obeys **tan θ = 1 / (L/D)**: about 1.4° for L/D = 40. The **sink rate** is v / (L/D). Weight does not change the glide ratio; a heavier glider just flies the same slope faster.' },
    { heading: 'Staying up', body: 'Gliders climb in air that rises faster than they sink: **thermals** of sun-warmed air, **ridge lift** over hills and **wave lift** near mountains. A **variometer** shows whether the air is rising.' },
    { heading: 'Wind and energy', body: 'A headwind cuts the distance covered over the ground. The power lost to drag equals **weight × sink rate**, paid for with gravitational potential energy. Even airliners and the Space Shuttle can glide.' },
  ],
  formulas: [
    {
      name: 'Glide ratio',
      expr: 'd / h = L / D',
      vars: [
        { sym: 'd', meaning: 'distance covered in still air', unit: 'm' },
        { sym: 'h', meaning: 'height lost', unit: 'm' },
        { sym: 'L / D', meaning: 'lift-to-drag ratio', unit: '—' },
      ],
      note: 'Glide angle tan θ = 1 / (L/D). Sink rate = v / (L/D). Power lost = weight × sink rate.',
    },
  ],
  visual: { kind: 'aero', params: { mode: 'flight' }, caption: 'Take away the thrust and the aircraft must descend: a slice of its weight now pulls it forwards along a shallow slope, balancing the drag.' },
  worked: {
    title: 'How far can a glider reach?',
    steps: ['Glide ratio L/D = 40, height 1000 m', 'Still air: distance = 40 × 1000 = 40 000 m', 'Glide angle: tan θ = 1 / 40, so θ ≈ 1.43°', 'At 30 m/s the sink rate is 30 / 40 = 0.75 m/s'],
  },
  objectives: ['Use the glide ratio to find glide distance, angle and sink rate', 'Explain how gliders gain height in thermals, ridge and wave lift', 'Analyse the effects of wind and weight, and the energy of a glide'],
  realWorld: 'In 1983 an airliner ran out of fuel over Canada and glided to a landing on a disused runway at Gimli, earning it the nickname “the Gimli Glider”.',
  questions: glQs.questions,
  review: ['Glide ratio = distance / height = L / D in still air.', 'tan θ = 1 / (L/D); sink rate = v / (L/D).', 'Thermals, ridge and wave lift let gliders climb.', 'Headwinds shorten the glide over the ground; weight changes speed, not ratio.'],
};

export const xGlidingUz: LessonPack = {
  c: [
    ['Balandlikni masofaga almashtirish', 'Planer atrofidagi havoda doimo sekin pasayadi. Uning **ogʻirligining** bir qismi parvoz yoʻli boʻylab taʼsir qilib, **qarshilikni** muvozanatlaydi. Shamolsiz havoda **planirovka sifati** — birlik balandlikka toʻgʻri keladigan masofa — **L/D** ga teng.'],
    ['Planirovka burchagi va pasayish tezligi', 'Planirovka burchagi **tan θ = 1 / (L/D)** ga boʻysunadi: L/D = 40 uchun taxminan 1.4°. **Pasayish tezligi** v / (L/D). Ogʻirlik planirovka sifatini oʻzgartirmaydi; ogʻirroq planer xuddi shu qiyalikda tezroq uchadi xolos.'],
    ['Havoda qolish', 'Planerlar oʻzlari pasayishidan tezroq koʻtarilayotgan havoda koʻtariladi: quyoshda isigan havoning **termik oqimlari**, tepaliklar ustidagi **qiyalik oqimi** va togʻlar yaqinidagi **toʻlqin oqimi**. **Variometr** havo koʻtarilayotganini koʻrsatadi.'],
    ['Shamol va energiya', 'Qarshi shamol yer ustidagi masofani qisqartiradi. Qarshilikka yoʻqotiladigan quvvat **ogʻirlik × pasayish tezligi** ga teng va u gravitatsion potensial energiya hisobidan qoplanadi. Hatto avialaynerlar va Space Shuttle ham planirovka qila oladi.'],
  ],
  f: [{ n: 'Planirovka sifati', v: ['shamolsiz havoda bosib oʻtilgan masofa', 'yoʻqotilgan balandlik', 'koʻtarish kuchining qarshilikka nisbati'], note: 'Planirovka burchagi tan θ = 1 / (L/D). Pasayish tezligi = v / (L/D). Yoʻqotiladigan quvvat = ogʻirlik × pasayish tezligi.' }],
  cap: 'Tortish kuchini olib tashlang va samolyot pasayishga majbur: endi ogʻirligining bir qismi uni yotiq qiyalik boʻylab oldinga tortib, qarshilikni muvozanatlaydi.',
  w: { t: 'Planer qanchalik uzoqqa yetadi?', s: ['Planirovka sifati L/D = 40, balandlik 1000 m', 'Shamolsiz havo: masofa = 40 × 1000 = 40 000 m', 'Planirovka burchagi: tan θ = 1 / 40, demak θ ≈ 1.43°', '30 m/s da pasayish tezligi 30 / 40 = 0.75 m/s'] },
  obj: ['Planirovka masofasi, burchagi va pasayish tezligini topish uchun planirovka sifatidan foydalanish', 'Planerlar termik, qiyalik va toʻlqin oqimlarida qanday balandlik olishini tushuntirish', 'Shamol va ogʻirlik taʼsirini hamda planirovka energiyasini tahlil qilish'],
  rw: '1983 yilda avialaynerning yoqilgʻisi Kanada ustida tugab, u Gimlidagi ishlatilmaydigan yoʻlakka planirovka qilib qoʻngan va “Gimli planeri” laqabini olgan.',
  r: ['Shamolsiz havoda planirovka sifati = masofa / balandlik = L / D.', 'tan θ = 1 / (L/D); pasayish tezligi = v / (L/D).', 'Termik, qiyalik va toʻlqin oqimlari planerlarga koʻtarilish imkonini beradi.', 'Qarshi shamol yer ustidagi masofani qisqartiradi; ogʻirlik nisbatni emas, tezlikni oʻzgartiradi.'],
  hk: 'Planer uchuvchilari bir kunda 3000 km dan ortiq masofani umuman dvigatelsiz uchib oʻtgan. Ularning yoqilgʻisi — balandlik, osmon esa ularga yana va yana balandlik beradi.',
  tz: 'Keyingi safar: samolyotlar tovush tezligiga yaqinlashganda va undan oshganda nima sodir boʻladi.',
  q: glQs.uz,
};

export const NEW_AERO_2 = [
  { unitId: 'aerospace-u3', lesson: xTakeoff, uz: xTakeoffUz, title: 'Havoga koʻtarilish koʻrsatkichlari', tagline: 'Samolyotga qancha yoʻlak kerak?', prediction: { en: 'Do you think an aircraft needs a longer or a shorter runway on a very hot day? Why?', uz: 'Sizningcha, juda issiq kunda samolyotga uzunroq yoki qisqaroq yoʻlak kerakmi? Nima uchun?' } },
  { unitId: 'aerospace-u3', lesson: xLanding, uz: xLandingUz, title: 'Qoʻnish', tagline: 'Samolyotni yerga xavfsiz qaytarish', prediction: { en: 'If a pilot lands just 10% faster than planned, do you think the stopping distance grows by about 10%, or by more?', uz: 'Agar uchuvchi rejalashtirilganidan atigi 10% tezroq qoʻnsa, sizningcha, toʻxtash masofasi taxminan 10% ga ortadimi yoki koʻproqmi?' } },
  { unitId: 'aerospace-u3', lesson: xGliding, uz: xGlidingUz, title: 'Planirovka', tagline: 'Gravitatsiya va koʻtariluvchi havo bilan uchish', prediction: { en: 'Do you think a heavier glider could glide further from the same height than a lighter one?', uz: 'Sizningcha, ogʻirroq planer bir xil balandlikdan yengilrogʻiga qaraganda uzoqroq ucha oladimi?' } },
];
