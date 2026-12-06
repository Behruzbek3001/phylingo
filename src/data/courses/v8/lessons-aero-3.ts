import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 3: the Mach number (unit “Flight”), rocket engines and propellants (unit “Rocket Propulsion”). */

// ─────────────────────────────── Mach Number and the Sound Barrier ───────────────────────────────

const mQs = bank('x-mach', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the Mach number?', o: ['The aircraft’s speed divided by the local speed of sound', 'The aircraft’s speed in kilometres per hour', 'The aircraft’s height in kilometres', 'The power of the engines'], e: 'Mach 1 means flying exactly at the speed of sound in the surrounding air.', h: 'A ratio of two speeds.' },
    uz: { p: 'Max soni nima?', o: ['Samolyot tezligining mahalliy tovush tezligiga nisbati', 'Samolyotning km/soatdagi tezligi', 'Samolyotning kilometrlardagi balandligi', 'Dvigatellar quvvati'], e: 'Max 1 atrofdagi havoda aynan tovush tezligida uchishni bildiradi.', h: 'Ikki tezlik nisbati.' },
  },
  // 2
  {
    t: 'num', a: 340, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'Find the speed of sound in sea-level ISA air at 288 K. (a = √(γ R T), γ = 1.4, R = 287 J/(kg K))', s: ['a = √(γ R T)', '= √(1.4 × 287 × 288)', '≈ 340 m/s'], e: 'The familiar 340 m/s is only true for air at about 15 °C.', h: 'Multiply inside the root first.' },
    uz: { p: '288 K dagi XSA dengiz sathi havosida tovush tezligini toping. (a = √(γ R T), γ = 1.4, R = 287 J/(kg K))', s: ['a = √(γ R T)', '= √(1.4 × 287 × 288)', '≈ 340 m/s'], e: 'Tanish 340 m/s faqat taxminan 15 °C li havo uchun toʻgʻri.', h: 'Avval ildiz ostidagilarni koʻpaytiring.' },
  },
  // 3
  {
    t: 'num', a: 295, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'What is the speed of sound at 11 km, where T = 216.5 K?', s: ['a = √(1.4 × 287 × 216.5)', '= √86 989', '≈ 295 m/s'], e: 'Sound is slower in the cold air at cruising height.', h: 'Same formula, colder air.' },
    uz: { p: 'T = 216.5 K boʻlgan 11 km balandlikda tovush tezligi qancha?', s: ['a = √(1.4 × 287 × 216.5)', '= √86 989', '≈ 295 m/s'], e: 'Parvoz balandligidagi sovuq havoda tovush sekinroq.', h: 'Xuddi shu formula, sovuqroq havo.' },
  },
  // 4
  {
    t: 'num', a: 0.847, u: '', d: 2, tol: 0.02,
    en: { p: 'An airliner cruises at 250 m/s where the speed of sound is 295 m/s. What is its Mach number?', s: ['M = v / a', '= 250 / 295', '≈ 0.847'], e: 'Most airliners cruise at about Mach 0.85, just below where shock waves would add a lot of drag.', h: 'M = v / a.' },
    uz: { p: 'Avialayner tovush tezligi 295 m/s boʻlgan joyda 250 m/s da uchadi. Uning Max soni qancha?', s: ['M = v / a', '= 250 / 295', '≈ 0.847'], e: 'Aksariyat avialaynerlar zarba toʻlqinlari koʻp qarshilik qoʻshadigan chegaradan biroz pastda, taxminan Max 0.85 da uchadi.', h: 'M = v / a.' },
  },
  // 5
  {
    t: 'num', a: 590, u: 'm/s', d: 1,
    en: { p: 'Concorde cruised at Mach 2.0 where the speed of sound was 295 m/s. What was its true airspeed?', s: ['v = M × a', '= 2.0 × 295', '= 590 m/s'], e: 'Over 2100 km/h — London to New York in about three and a half hours.', h: 'v = M × a.' },
    uz: { p: 'Konkord tovush tezligi 295 m/s boʻlgan joyda Max 2.0 da uchgan. Uning haqiqiy havo tezligi qancha boʻlgan?', s: ['v = M × a', '= 2.0 × 295', '= 590 m/s'], e: 'Soatiga 2100 km dan ortiq — Londondan Nyu-Yorkkacha taxminan uch yarim soat.', h: 'v = M × a.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For air, the speed of sound depends on the temperature, not on the pressure.', e: 'True. a = √(γRT): pressure cancels out because denser air is also “stiffer” in the same proportion.', h: 'Only T appears in the formula.' },
    uz: { p: 'Havo uchun tovush tezligi bosimga emas, haroratga bogʻliq.', e: 'Toʻgʻri. a = √(γRT): bosim qisqarib ketadi, chunki zichroq havo xuddi shu nisbatda “qattiqroq” ham boʻladi.', h: 'Formulada faqat T bor.' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Match each speed range with its name.', pairs: [['Subsonic', 'below about Mach 0.8'], ['Transonic', 'about Mach 0.8 to 1.2, with shock waves forming on the wing'], ['Supersonic', 'about Mach 1.2 to 5'], ['Hypersonic', 'above about Mach 5']], e: 'Each range brings its own aerodynamic problems and aircraft shapes.', h: 'Below, around, above, far above.' },
    uz: { p: 'Har bir tezlik oraligʻini uning nomi bilan moslang.', pairs: [['Tovushdan past', 'taxminan Max 0.8 dan past'], ['Tovushga yaqin', 'taxminan Max 0.8 dan 1.2 gacha, qanotda zarba toʻlqinlari hosil boʻladi'], ['Tovushdan yuqori', 'taxminan Max 1.2 dan 5 gacha'], ['Gipertovush', 'taxminan Max 5 dan yuqori']], e: 'Har bir oraliq oʻzining aerodinamik muammolari va samolyot shakllarini keltirib chiqaradi.', h: 'Past, atrofida, yuqori, ancha yuqori.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What causes a sonic boom?', o: ['Shock waves from an aircraft flying faster than sound reach the ground as a sudden jump in pressure', 'The engines suddenly getting louder', 'The aircraft hitting a wall of air once', 'Thunder from the aircraft’s static charge'], e: 'The pressure waves cannot move ahead of the aircraft, so they pile up into a cone-shaped shock wave.', h: 'Waves that cannot get ahead.' },
    uz: { p: 'Tovush zarbasiga nima sabab boʻladi?', o: ['Tovushdan tez uchayotgan samolyotning zarba toʻlqinlari yerga bosimning keskin sakrashi sifatida yetib keladi', 'Dvigatellar ovozining birdan kuchayishi', 'Samolyotning bir marta havo devoriga urilishi', 'Samolyot statik zaryadidan chaqmoq'], e: 'Bosim toʻlqinlari samolyotdan oldinga oʻta olmaydi, shuning uchun ular konussimon zarba toʻlqiniga yigʻiladi.', h: 'Oldinga oʻta olmaydigan toʻlqinlar.' },
  },
  // 9
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A sonic boom is heard only once, at the moment the aircraft first passes Mach 1.', e: 'False. The shock cone travels with the aircraft for as long as it is supersonic, sweeping a “boom carpet” along the ground beneath it.', h: 'The cone moves with the aircraft.' },
    uz: { p: 'Tovush zarbasi faqat bir marta, samolyot Max 1 dan birinchi oʻtgan paytda eshitiladi.', e: 'Notoʻgʻri. Zarba konusi samolyot tovushdan tez uchar ekan u bilan birga harakatlanadi va uning ostidagi yer boʻylab “zarba gilami”ni supurib oʻtadi.', h: 'Konus samolyot bilan harakatlanadi.' },
  },
  // 10
  {
    t: 'num', a: 30, u: '°', d: 2,
    en: { p: 'The half-angle μ of the shock cone obeys sin μ = 1 / M. What is μ at Mach 2?', s: ['sin μ = 1 / 2 = 0.5', 'μ = arcsin 0.5', '= 30°'], e: 'The faster the aircraft, the narrower the cone.', h: 'arcsin 0.5.' },
    uz: { p: 'Zarba konusining yarim burchagi μ sin μ = 1 / M ga boʻysunadi. Max 2 da μ qancha?', s: ['sin μ = 1 / 2 = 0.5', 'μ = arcsin 0.5', '= 30°'], e: 'Samolyot qanchalik tez boʻlsa, konus shunchalik tor.', h: 'arcsin 0.5.' },
  },
  // 11
  {
    t: 'num', a: 41.8, u: '°', d: 2, tol: 0.02,
    en: { p: 'What is the shock-cone half-angle at Mach 1.5?', s: ['sin μ = 1 / 1.5 ≈ 0.667', 'μ = arcsin 0.667', '≈ 41.8°'], e: 'Wider than at Mach 2: at exactly Mach 1 the “cone” opens out into a flat wall.', h: 'sin μ = 1 / M.' },
    uz: { p: 'Max 1.5 da zarba konusining yarim burchagi qancha?', s: ['sin μ = 1 / 1.5 ≈ 0.667', 'μ = arcsin 0.667', '≈ 41.8°'], e: 'Max 2 dagidan kengroq: aynan Max 1 da “konus” tekis devorga aylanadi.', h: 'sin μ = 1 / M.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do jet airliners have swept-back wings?', o: ['Sweep lowers the speed of the airflow across the wing, delaying shock waves and the sharp rise in drag near Mach 1', 'Swept wings give more lift at low speed', 'Swept wings are lighter to build', 'They make the cabin quieter'], e: 'Only the part of the airflow at right angles to the leading edge “counts” for shock formation.', h: 'Think about the flow across the wing.' },
    uz: { p: 'Nima uchun reaktiv avialaynerlarning qanotlari orqaga strelasimon qayrilgan?', o: ['Strelasimonlik qanot boʻylab oqim tezligini kamaytirib, Max 1 yaqinidagi zarba toʻlqinlari va qarshilikning keskin oʻsishini kechiktiradi', 'Strelasimon qanotlar kichik tezlikda koʻproq koʻtarish kuchi beradi', 'Strelasimon qanotlarni qurish yengilroq', 'Ular salonni jimroq qiladi'], e: 'Zarba hosil boʻlishida faqat old qirraga perpendikular oqim qismi “hisobga olinadi”.', h: 'Qanot boʻylab oqim haqida oʻylang.' },
  },
  // 13
  {
    t: 'num', a: 0.736, u: '', d: 3, tol: 0.02,
    en: { p: 'An airliner at Mach 0.85 has wings swept back by 30°. What Mach number does the flow at right angles to the leading edge have? (M_n = M cos Λ)', s: ['M_n = M cos Λ', '= 0.85 × cos 30°', '≈ 0.736'], e: 'The wing “feels” only Mach 0.74, comfortably below the shock-forming range.', h: 'cos 30° ≈ 0.866.' },
    uz: { p: 'Max 0.85 dagi avialayner qanotlari orqaga 30° qayrilgan. Old qirraga perpendikular oqim qanday Max soniga ega? (M_n = M cos Λ)', s: ['M_n = M cos Λ', '= 0.85 × cos 30°', '≈ 0.736'], e: 'Qanot faqat Max 0.74 ni “sezadi”, bu zarba hosil boʻladigan oraliqdan ancha pastda.', h: 'cos 30° ≈ 0.866.' },
  },
  // 14
  {
    t: 'order', d: 1,
    en: { p: 'Put these in order from slowest to fastest Mach number.', items: ['A light aircraft (Mach 0.2)', 'An airliner (Mach 0.85)', 'Concorde (Mach 2.0)', 'A re-entering spacecraft (Mach 25)'], e: 'A returning spacecraft enters the atmosphere at about 25 times the speed of sound.', h: 'Compare the Mach numbers.' },
    uz: { p: 'Bularni eng kichik Max sonidan eng kattasigacha tartiblang.', items: ['Yengil samolyot (Max 0.2)', 'Avialayner (Max 0.85)', 'Konkord (Max 2.0)', 'Atmosferaga qaytayotgan kosmik kema (Max 25)'], e: 'Qaytayotgan kosmik kema atmosferaga tovush tezligidan taxminan 25 baravar tez kiradi.', h: 'Max sonlarini solishtiring.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes the Mach number. Which line is wrong?', lines: ['The speed of sound is lower in cold air', 'So the same true speed gives a higher Mach number at altitude', 'Mach 1 is always exactly 340 m/s', 'Shock waves form where the flow over the wing exceeds Mach 1'], e: 'Mach 1 depends on the air temperature: 340 m/s at 15 °C, but only about 295 m/s at −56.5 °C.', h: 'Does a change with temperature?' },
    uz: { p: 'Oʻquvchi Max sonini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Sovuq havoda tovush tezligi pastroq', 'Shuning uchun bir xil haqiqiy tezlik balandlikda kattaroq Max sonini beradi', 'Max 1 doimo aynan 340 m/s ga teng', 'Qanot ustidagi oqim Max 1 dan oshgan joyda zarba toʻlqinlari hosil boʻladi'], e: 'Max 1 havo haroratiga bogʻliq: 15 °C da 340 m/s, −56.5 °C da esa atigi taxminan 295 m/s.', h: 'a harorat bilan oʻzgaradimi?' },
  },
  // 16
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An aircraft flying at 680 m/s where sound travels at 340 m/s is flying at Mach ___.', e: 'M = 680 / 340 = 2: twice the speed of sound.', h: 'M = v / a.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Tovush 340 m/s da tarqaladigan joyda 680 m/s tezlikda uchayotgan samolyot Max ___ da uchmoqda.', e: 'M = 680 / 340 = 2: tovush tezligidan ikki baravar tez.', h: 'M = v / a.' },
  },
  // 17
  {
    t: 'num', a: 903, u: 'km/h', d: 2, tol: 0.02,
    en: { p: 'What is Mach 0.85 at 11 km (a = 295 m/s) in km/h?', s: ['v = 0.85 × 295 ≈ 251 m/s', 'v = 251 × 3.6', '≈ 903 km/h'], e: 'The cruising speed you see on the cabin screen is close to this.', h: 'Find m/s, then multiply by 3.6.' },
    uz: { p: '11 km da (a = 295 m/s) Max 0.85 necha km/h?', s: ['v = 0.85 × 295 ≈ 251 m/s', 'v = 251 × 3.6', '≈ 903 km/h'], e: 'Salon ekranida koʻradigan parvoz tezligingiz shunga yaqin.', h: 'Avval m/s ni toping, soʻng 3.6 ga koʻpaytiring.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do pilots of fast jets watch their Mach number rather than just their speed?', o: ['Shock waves, buffeting and control problems depend on the Mach number, not the true speed', 'The radio only works at certain Mach numbers', 'Fuel flow is set by the Mach number alone', 'Mach number tells them their height'], e: 'The same true speed can be safe low down but too close to Mach 1 high up, where sound is slower.', h: 'Compressibility effects.' },
    uz: { p: 'Nima uchun tez reaktiv samolyotlar uchuvchilari shunchaki tezlikni emas, Max sonini kuzatadi?', o: ['Zarba toʻlqinlari, titrash va boshqaruv muammolari haqiqiy tezlikka emas, Max soniga bogʻliq', 'Radio faqat maʼlum Max sonlarida ishlaydi', 'Yoqilgʻi sarfini faqat Max soni belgilaydi', 'Max soni ularga balandlikni aytadi'], e: 'Bir xil haqiqiy tezlik pastda xavfsiz, lekin tovush sekinroq boʻlgan balandlikda Max 1 ga juda yaqin boʻlishi mumkin.', h: 'Siqiluvchanlik taʼsirlari.' },
  },
  // 19
  {
    t: 'num', a: 255, u: 'K', d: 3, tol: 0.02,
    en: { p: 'At what air temperature is the speed of sound 320 m/s? (T = a² / (γR), γ = 1.4, R = 287 J/(kg K))', s: ['T = a² / (γ R)', '= 320² / (1.4 × 287)', '≈ 255 K'], e: 'About −18 °C, found about 5 km up in the ISA.', h: 'Rearrange a = √(γRT).' },
    uz: { p: 'Qanday havo haroratida tovush tezligi 320 m/s boʻladi? (T = a² / (γR), γ = 1.4, R = 287 J/(kg K))', s: ['T = a² / (γ R)', '= 320² / (1.4 × 287)', '≈ 255 K'], e: 'Taxminan −18 °C, XSA da taxminan 5 km balandlikda uchraydi.', h: 'a = √(γRT) ni ifodalang.' },
  },
  // 20
  {
    t: 'num', a: 340, u: 'm/s', d: 2, practical: true,
    en: { p: 'Practical: two microphones 1.70 m apart along a line record a hand clap 5.0 ms apart. What is the speed of sound?', s: ['v = d / t', '= 1.70 / 0.0050', '= 340 m/s'], e: 'A short, sharp sound and a fast data logger make this a quick and accurate measurement.', h: 'Convert ms to s.' },
    uz: { p: 'Amaliy: bir chiziqda bir-biridan 1.70 m uzoqlikdagi ikki mikrofon qarsakni 5.0 ms farq bilan qayd etadi. Tovush tezligi qancha?', s: ['v = d / t', '= 1.70 / 0.0050', '= 340 m/s'], e: 'Qisqa, keskin tovush va tez maʼlumot yozgich buni tez va aniq oʻlchovga aylantiradi.', h: 'ms ni s ga aylantiring.' },
  },
  // 21
  {
    t: 'num', a: 343, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: the room in that experiment was at 20 °C (293 K). What speed of sound does a = √(γRT) predict, to compare with your result? (γ = 1.4, R = 287 J/(kg K))', s: ['a = √(1.4 × 287 × 293)', '= √117 727', '≈ 343 m/s'], e: 'A measurement within 1% of the prediction is a good result for this method.', h: 'Use T in kelvin.' },
    uz: { p: 'Amaliy: oʻsha tajribada xona harorati 20 °C (293 K) edi. Natijangiz bilan solishtirish uchun a = √(γRT) qanday tovush tezligini bashorat qiladi? (γ = 1.4, R = 287 J/(kg K))', s: ['a = √(1.4 × 287 × 293)', '= √117 727', '≈ 343 m/s'], e: 'Bashoratdan 1% ichidagi oʻlchov bu usul uchun yaxshi natija.', h: 'T ni kelvinda oling.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Supersonic flight over land is banned in many countries because of sonic booms.', e: 'True. That restriction was one reason Concorde flew mainly over oceans; new designs aim to make the boom much quieter.', h: 'Booms disturb people below.' },
    uz: { p: 'Koʻplab mamlakatlarda tovush zarbalari sababli quruqlik ustida tovushdan tez uchish taqiqlangan.', e: 'Toʻgʻri. Bu cheklov Konkord asosan okeanlar ustida uchishining sabablaridan biri edi; yangi loyihalar zarbani ancha jimroq qilishni maqsad qilgan.', h: 'Zarbalar pastdagi odamlarni bezovta qiladi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do the noses and wing edges of very fast aircraft get extremely hot?', o: ['The air is compressed and slowed against them, turning its kinetic energy into heat', 'The engines are mounted in the nose', 'They are closer to the Sun', 'The cold air makes the metal glow'], e: 'At high Mach numbers this heating limits the materials that can be used.', h: 'Kinetic energy of the air.' },
    uz: { p: 'Nima uchun juda tez samolyotlarning burni va qanot qirralari haddan tashqari qiziydi?', o: ['Havo ularga qarshi siqiladi va sekinlashadi, uning kinetik energiyasi issiqlikka aylanadi', 'Dvigatellar burunga oʻrnatilgan', 'Ular Quyoshga yaqinroq', 'Sovuq havo metallni choʻgʻlantiradi'], e: 'Katta Max sonlarida bu qizish ishlatish mumkin boʻlgan materiallarni cheklaydi.', h: 'Havoning kinetik energiyasi.' },
  },
  // 24
  {
    t: 'num', a: 179, u: 'K', d: 3, tol: 0.02,
    en: { p: 'Air brought to rest on the nose of an aircraft at 600 m/s warms by about ΔT = v² / (2c_p). With c_p = 1005 J/(kg K), what is the temperature rise?', s: ['ΔT = v² / (2 c_p)', '= 600² / (2 × 1005)', '≈ 179 K'], e: 'Even in −56 °C air, the nose of a Mach 2 aircraft reaches over 120 °C.', h: 'Kinetic energy per kg becomes heat.' },
    uz: { p: '600 m/s tezlikdagi samolyot burnida toʻxtatilgan havo taxminan ΔT = v² / (2c_p) ga isiydi. c_p = 1005 J/(kg K) boʻlsa, harorat qanchaga koʻtariladi?', s: ['ΔT = v² / (2 c_p)', '= 600² / (2 × 1005)', '≈ 179 K'], e: '−56 °C li havoda ham Max 2 dagi samolyot burni 120 °C dan oshadi.', h: 'Har kg ga kinetik energiya issiqlikka aylanadi.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In 1947 the Bell X-1 became the first aircraft to fly faster than sound in level flight. What shape was its body?', o: ['Like a bullet, because bullets were already known to fly smoothly above the speed of sound', 'Like a box, to break through the air', 'Like a bird, with flapping wings', 'Like a balloon'], e: 'Engineers copied the shape of a 0.50-calibre bullet, which was known to be stable at supersonic speeds.', h: 'What else already flew faster than sound?' },
    uz: { p: '1947 yilda Bell X-1 gorizontal parvozda tovushdan tez uchgan birinchi samolyot boʻldi. Uning korpusi qanday shaklda edi?', o: ['Oʻq kabi, chunki oʻqlarning tovush tezligidan yuqorida ravon uchishi allaqachon maʼlum edi', 'Havoni yorib oʻtish uchun quti kabi', 'Qanot qoqadigan qush kabi', 'Havo shari kabi'], e: 'Muhandislar tovushdan tez tezliklarda barqaror ekani maʼlum boʻlgan 0.50 kalibrli oʻq shaklini koʻchirgan.', h: 'Yana nima allaqachon tovushdan tez uchar edi?' },
  },
  // 26
  {
    t: 'num', a: 34.4, u: 's', d: 2, tol: 0.02,
    en: { p: 'The boom from a jet at 11 km travels down at an average speed of about 320 m/s. How long does it take to reach the ground?', s: ['t = d / v', '= 11 000 / 320', '≈ 34.4 s'], e: 'By the time people hear the boom, the aircraft is already far away.', h: 'Distance divided by speed.' },
    uz: { p: '11 km dagi reaktiv samolyot zarbasi pastga oʻrtacha taxminan 320 m/s tezlikda tarqaladi. U yerga yetishi uchun qancha vaqt ketadi?', s: ['t = d / v', '= 11 000 / 320', '≈ 34.4 s'], e: 'Odamlar zarbani eshitgan paytda samolyot allaqachon ancha uzoqda boʻladi.', h: 'Masofani tezlikka boʻling.' },
  },
]);

export const xMach: Lesson = {
  id: 'x-mach',
  title: 'The Mach Number',
  tagline: 'Flying near and beyond the speed of sound',
  level: 3,
  hook: 'In 1947 test pilots feared an invisible “sound barrier” would tear aircraft apart. Today airliners cruise at 85% of the speed of sound — and the barrier turned out to be a wall of shock waves, not a wall of air.',
  teaser: 'Next time: rockets — how throwing mass backwards pushes a spacecraft forwards.',
  concepts: [
    { heading: 'The speed of sound', body: 'In air the speed of sound is **a = √(γRT)**, with γ = 1.4 and R = 287 J/(kg K). It depends only on **temperature**: about 340 m/s at sea level, but only 295 m/s at 11 km.' },
    { heading: 'Mach number', body: 'The **Mach number** is **M = v / a**. Flight regimes are **subsonic** (below about 0.8), **transonic**, **supersonic** and **hypersonic** (above 5). The same true speed gives a higher Mach number in cold, high air.' },
    { heading: 'Shock waves', body: 'Above Mach 1, pressure waves cannot move ahead of the aircraft and pile up into a **shock cone** with half-angle **sin μ = 1 / M**. Where it sweeps the ground, people hear a **sonic boom** — continuously, not just once.' },
    { heading: 'Designing for speed', body: '**Swept wings** delay shock formation by reducing the flow speed across the wing. At high Mach numbers, compressed air **heats** noses and leading edges strongly.' },
  ],
  formulas: [
    {
      name: 'Mach number',
      expr: 'M = v / a',
      vars: [
        { sym: 'M', meaning: 'Mach number', unit: '—' },
        { sym: 'v', meaning: 'true airspeed', unit: 'm/s' },
        { sym: 'a', meaning: 'local speed of sound, √(γRT)', unit: 'm/s' },
      ],
      note: 'For air γ = 1.4, R = 287 J/(kg K). Shock-cone half-angle: sin μ = 1 / M.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Sound spreads out as pressure waves at speed a. A source moving faster than a outruns its own waves, and they crowd together into a shock.' },
  worked: {
    title: 'An airliner’s Mach number',
    steps: ['At 11 km, T = 216.5 K', 'a = √(1.4 × 287 × 216.5) ≈ 295 m/s', 'True airspeed v = 250 m/s', 'M = v / a = 250 / 295 ≈ 0.85'],
  },
  objectives: ['Calculate the speed of sound from temperature and use M = v / a', 'Describe the flight regimes and how shock waves and sonic booms form', 'Explain swept wings and aerodynamic heating'],
  realWorld: 'NASA’s X-59 experimental aircraft is shaped to spread its shock waves out so that people on the ground hear a soft “thump” instead of a boom.',
  questions: mQs.questions,
  review: ['a = √(γRT): sound is slower in cold air.', 'M = v / a; regimes from subsonic to hypersonic.', 'Above Mach 1 a shock cone forms: sin μ = 1 / M; sonic booms sweep the ground.', 'Swept wings delay shocks; high Mach causes strong heating.'],
};

export const xMachUz: LessonPack = {
  c: [
    ['Tovush tezligi', 'Havoda tovush tezligi **a = √(γRT)**, bunda γ = 1.4 va R = 287 J/(kg K). U faqat **haroratga** bogʻliq: dengiz sathida taxminan 340 m/s, 11 km da esa atigi 295 m/s.'],
    ['Max soni', '**Max soni** — **M = v / a**. Parvoz rejimlari: **tovushdan past** (taxminan 0.8 dan past), **tovushga yaqin**, **tovushdan yuqori** va **gipertovush** (5 dan yuqori). Bir xil haqiqiy tezlik sovuq, baland havoda kattaroq Max sonini beradi.'],
    ['Zarba toʻlqinlari', 'Max 1 dan yuqorida bosim toʻlqinlari samolyotdan oldinga oʻta olmaydi va yarim burchagi **sin μ = 1 / M** boʻlgan **zarba konusiga** yigʻiladi. U yerni supurib oʻtgan joyda odamlar **tovush zarbasini** eshitadi — bir marta emas, uzluksiz.'],
    ['Tezlik uchun loyihalash', '**Strelasimon qanotlar** qanot boʻylab oqim tezligini kamaytirib, zarba hosil boʻlishini kechiktiradi. Katta Max sonlarida siqilgan havo burun va old qirralarni kuchli **qizdiradi**.'],
  ],
  f: [{ n: 'Max soni', v: ['Max soni', 'haqiqiy havo tezligi', 'mahalliy tovush tezligi, √(γRT)'], note: 'Havo uchun γ = 1.4, R = 287 J/(kg K). Zarba konusining yarim burchagi: sin μ = 1 / M.' }],
  cap: 'Tovush bosim toʻlqinlari sifatida a tezlikda tarqaladi. a dan tez harakatlanayotgan manba oʻz toʻlqinlaridan oʻzib ketadi va ular zarbaga yigʻiladi.',
  w: { t: 'Avialaynerning Max soni', s: ['11 km da T = 216.5 K', 'a = √(1.4 × 287 × 216.5) ≈ 295 m/s', 'Haqiqiy havo tezligi v = 250 m/s', 'M = v / a = 250 / 295 ≈ 0.85'] },
  obj: ['Tovush tezligini haroratdan hisoblash va M = v / a dan foydalanish', 'Parvoz rejimlarini va zarba toʻlqinlari hamda tovush zarbalari qanday hosil boʻlishini tasvirlash', 'Strelasimon qanotlar va aerodinamik qizishni tushuntirish'],
  rw: 'NASA ning X-59 tajriba samolyoti zarba toʻlqinlarini yoyib yuboradigan shaklga ega, shunda yerdagi odamlar zarba oʻrniga yumshoq “gup” ovozini eshitadi.',
  r: ['a = √(γRT): sovuq havoda tovush sekinroq.', 'M = v / a; tovushdan pastdan gipertovushgacha rejimlar.', 'Max 1 dan yuqorida zarba konusi hosil boʻladi: sin μ = 1 / M; tovush zarbalari yerni supurib oʻtadi.', 'Strelasimon qanotlar zarbalarni kechiktiradi; katta Max kuchli qizishga sabab boʻladi.'],
  hk: '1947 yilda sinovchi uchuvchilar koʻrinmas “tovush toʻsigʻi” samolyotni parchalab tashlashidan qoʻrqishgan. Bugun avialaynerlar tovush tezligining 85% ida uchadi — toʻsiq esa havo devori emas, zarba toʻlqinlari devori boʻlib chiqdi.',
  tz: 'Keyingi safar: raketalar — massani orqaga otish kosmik kemani qanday qilib oldinga itaradi.',
  q: mQs.uz,
};

// ─────────────────────────────── Rocket Engines ───────────────────────────────

const reQs = bank('x-rocket-engines', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does a rocket engine produce thrust?', o: ['Burning propellant makes hot, high-pressure gas that is thrown out of a nozzle; the reaction pushes the rocket forwards', 'The exhaust pushes against the air behind the rocket', 'Spinning blades pull the rocket through the air', 'Magnets in the engine repel the ground'], e: 'By Newton’s third law, pushing gas backwards pushes the rocket forwards — no air is needed.', h: 'Action and reaction.' },
    uz: { p: 'Raketa dvigateli tortish kuchini qanday hosil qiladi?', o: ['Yonayotgan yoqilgʻi issiq, yuqori bosimli gaz hosil qiladi va u soplodan otib chiqariladi; aks taʼsir raketani oldinga itaradi', 'Chiqindi gaz raketa ortidagi havoga tayanib itaradi', 'Aylanayotgan parraklar raketani havo orqali tortadi', 'Dvigateldagi magnitlar yerni itaradi'], e: 'Nyutonning uchinchi qonuniga koʻra gazni orqaga itarish raketani oldinga itaradi — havo kerak emas.', h: 'Taʼsir va aks taʼsir.' },
  },
  // 2
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A rocket engine needs air behind it to push against.', e: 'False. Rockets work in a vacuum — in fact slightly better, because there is no outside air pressure opposing the exhaust.', h: 'Rockets work in space.' },
    uz: { p: 'Raketa dvigateliga itarish uchun orqasida havo kerak.', e: 'Notoʻgʻri. Raketalar vakuumda ishlaydi — aslida biroz yaxshiroq, chunki chiqindi gazga qarshilik qiladigan tashqi havo bosimi yoʻq.', h: 'Raketalar koinotda ishlaydi.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the bell-shaped nozzle of a rocket engine do?', o: ['Its narrowing then widening shape turns hot, high-pressure gas into a very fast exhaust jet', 'It cools the exhaust so it is safe', 'It collects unburned fuel to reuse it', 'It steers the rocket by itself'], e: 'The gas reaches the speed of sound at the narrow throat, then keeps speeding up as it expands in the bell.', h: 'Converging, then diverging.' },
    uz: { p: 'Raketa dvigatelining qoʻngʻiroqsimon soplosi nima qiladi?', o: ['Uning avval torayib, keyin kengayadigan shakli issiq, yuqori bosimli gazni juda tez chiqindi oqimiga aylantiradi', 'U chiqindi gazni xavfsiz boʻlishi uchun sovutadi', 'U yonmagan yoqilgʻini qayta ishlatish uchun yigʻadi', 'U raketani oʻzi yoʻnaltiradi'], e: 'Gaz tor boʻgʻizda tovush tezligiga yetadi, soʻng qoʻngʻiroqda kengaygan sari tezlashishda davom etadi.', h: 'Torayish, soʻng kengayish.' },
  },
  // 4
  {
    t: 'num', a: 750000, u: 'N', d: 1,
    en: { p: 'An engine burns 250 kg of propellant per second with an exhaust speed of 3000 m/s. Ignoring pressure effects, what is its thrust? (F = ṁ vₑ)', s: ['F = ṁ vₑ', '= 250 × 3000', '= 750 000 N'], e: 'This momentum term is usually the main part of a rocket’s thrust.', h: 'Mass flow × exhaust speed.' },
    uz: { p: 'Dvigatel soniyasiga 250 kg yoqilgʻi yoqadi, chiqindi gaz tezligi 3000 m/s. Bosim taʼsirini hisobga olmaganda uning tortish kuchi qancha? (F = ṁ vₑ)', s: ['F = ṁ vₑ', '= 250 × 3000', '= 750 000 N'], e: 'Bu impuls hadi odatda raketa tortish kuchining asosiy qismi.', h: 'Massa oqimi × chiqindi gaz tezligi.' },
  },
  // 5
  {
    t: 'num', a: 60000, u: 'N', d: 2,
    en: { p: 'In space, the same engine’s exhaust leaves its 1.5 m² nozzle exit at 40 000 Pa, with no outside pressure. What extra “pressure thrust” does this give? ((p_e − p_a) A_e)', s: ['F_p = (p_e − p_a) A_e', '= (40 000 − 0) × 1.5', '= 60 000 N'], e: 'The gas still pushing outwards at the exit adds to the thrust when there is no air pressure to oppose it.', h: 'Pressure difference × exit area.' },
    uz: { p: 'Koinotda xuddi shu dvigatelning chiqindi gazi 1.5 m² li soplo chiqishidan 40 000 Pa bosim bilan chiqadi, tashqi bosim yoʻq. Bu qanday qoʻshimcha “bosim tortish kuchi” beradi? ((p_e − p_a) A_e)', s: ['F_p = (p_e − p_a) A_e', '= (40 000 − 0) × 1.5', '= 60 000 N'], e: 'Chiqishda hali ham tashqariga bosayotgan gaz, unga qarshilik qiladigan havo bosimi boʻlmaganda, tortish kuchiga qoʻshiladi.', h: 'Bosim farqi × chiqish yuzasi.' },
  },
  // 6
  {
    t: 'num', a: 810000, u: 'N', d: 2,
    en: { p: 'What is the engine’s total thrust in space? (F = ṁ vₑ + (p_e − p_a) A_e, using 750 000 N and 60 000 N)', s: ['F = 750 000 + 60 000', '= 810 000 N'], e: 'Engines are always slightly stronger in a vacuum than at sea level.', h: 'Add the two parts.' },
    uz: { p: 'Koinotda dvigatelning umumiy tortish kuchi qancha? (F = ṁ vₑ + (p_e − p_a) A_e, 750 000 N va 60 000 N dan foydalaning)', s: ['F = 750 000 + 60 000', '= 810 000 N'], e: 'Dvigatellar vakuumda dengiz sathidagidan doimo biroz kuchliroq.', h: 'Ikki qismni qoʻshing.' },
  },
  // 7
  {
    t: 'num', a: 658500, u: 'N', d: 3, tol: 0.02,
    en: { p: 'At sea level the outside pressure is 101 000 Pa. What is the same engine’s total thrust there? (ṁ vₑ = 750 000 N, p_e = 40 000 Pa, A_e = 1.5 m²)', s: ['F_p = (40 000 − 101 000) × 1.5 = −91 500 N', 'F = 750 000 − 91 500', '≈ 658 500 N'], e: 'Air pressing on the exit area reduces the thrust by over 10% at sea level.', h: 'The pressure term is negative here.' },
    uz: { p: 'Dengiz sathida tashqi bosim 101 000 Pa. U yerda xuddi shu dvigatelning umumiy tortish kuchi qancha? (ṁ vₑ = 750 000 N, p_e = 40 000 Pa, A_e = 1.5 m²)', s: ['F_p = (40 000 − 101 000) × 1.5 = −91 500 N', 'F = 750 000 − 91 500', '≈ 658 500 N'], e: 'Chiqish yuzasiga bosayotgan havo dengiz sathida tortish kuchini 10% dan koʻproq kamaytiradi.', h: 'Bu yerda bosim hadi manfiy.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why do upper-stage engines have much larger nozzle bells than first-stage engines?', o: ['In a vacuum a larger bell expands the gas further, giving a faster exhaust; at sea level the flow would break away from such a large bell', 'Larger bells are lighter', 'Upper stages need to carry more fuel in the bell', 'Larger bells make the rocket spin for stability'], e: 'Nozzles are matched to the outside pressure they will work in.', h: 'Match the nozzle to the air pressure.' },
    uz: { p: 'Nima uchun yuqori pogʻona dvigatellarining soplo qoʻngʻiroqlari birinchi pogʻonanikidan ancha katta?', o: ['Vakuumda kattaroq qoʻngʻiroq gazni koʻproq kengaytirib, tezroq chiqindi oqimini beradi; dengiz sathida esa oqim bunday katta qoʻngʻiroqdan ajralib ketardi', 'Kattaroq qoʻngʻiroqlar yengilroq', 'Yuqori pogʻonalar qoʻngʻiroqda koʻproq yoqilgʻi tashishi kerak', 'Kattaroq qoʻngʻiroqlar barqarorlik uchun raketani aylantiradi'], e: 'Soplolar ular ishlaydigan tashqi bosimga moslab tanlanadi.', h: 'Soploni havo bosimiga moslang.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a liquid rocket engine with its job.', pairs: [['Combustion chamber', 'where fuel and oxidiser burn at high pressure'], ['Throat', 'the narrowest point, where the gas reaches the speed of sound'], ['Nozzle bell', 'where the gas expands and speeds up'], ['Turbopump', 'forces the propellants into the chamber at high pressure']], e: 'Turbopumps are often the most complex part: a small turbine spinning at tens of thousands of revolutions per minute.', h: 'Burn, squeeze, expand, pump.' },
    uz: { p: 'Suyuq yoqilgʻili raketa dvigatelining har bir qismini uning vazifasi bilan moslang.', pairs: [['Yonish kamerasi', 'yoqilgʻi va oksidlovchi yuqori bosimda yonadigan joy'], ['Soplo boʻgʻzi', 'gaz tovush tezligiga yetadigan eng tor nuqta'], ['Soplo qoʻngʻirogʻi', 'gaz kengayib tezlashadigan joy'], ['Turbonasos', 'yoqilgʻi komponentlarini kameraga yuqori bosimda haydaydi']], e: 'Turbonasoslar koʻpincha eng murakkab qism: daqiqasiga oʻn minglab marta aylanadigan kichik turbina.', h: 'Yonish, siqilish, kengayish, haydash.' },
  },
  // 10
  {
    t: 'order', d: 1,
    en: { p: 'Put the path of the propellant through a liquid rocket engine in order.', items: ['Turbopumps feed fuel and oxidiser', 'They burn in the combustion chamber', 'The hot gas speeds up through the throat', 'The gas expands out of the nozzle bell'], e: 'From tank to exhaust in a fraction of a second.', h: 'Pump, burn, squeeze, expand.' },
    uz: { p: 'Suyuq yoqilgʻili raketa dvigatelida yoqilgʻi yoʻlini tartiblang.', items: ['Turbonasoslar yoqilgʻi va oksidlovchini uzatadi', 'Ular yonish kamerasida yonadi', 'Issiq gaz boʻgʻiz orqali tezlashadi', 'Gaz soplo qoʻngʻirogʻidan kengayib chiqadi'], e: 'Bakdan chiqindi gazgacha bir soniyaning ulushida.', h: 'Haydash, yonish, siqilish, kengayish.' },
  },
  // 11
  {
    t: 'num', a: 3000, u: 'm/s', d: 2,
    en: { p: 'An engine gives 900 000 N of thrust while burning 300 kg of propellant per second. Ignoring pressure thrust, what is its exhaust speed?', s: ['vₑ = F / ṁ', '= 900 000 / 300', '= 3000 m/s'], e: 'Exhaust speed is the key figure of merit for a rocket engine.', h: 'Rearrange F = ṁvₑ.' },
    uz: { p: 'Dvigatel soniyasiga 300 kg yoqilgʻi yoqib, 900 000 N tortish kuchi beradi. Bosim tortish kuchini hisobga olmaganda, chiqindi gaz tezligi qancha?', s: ['vₑ = F / ṁ', '= 900 000 / 300', '= 3000 m/s'], e: 'Chiqindi gaz tezligi raketa dvigatelining asosiy sifat koʻrsatkichi.', h: 'F = ṁvₑ ni ifodalang.' },
  },
  // 12
  {
    t: 'num', a: 800, u: 'kg/s', d: 2,
    en: { p: 'A booster must give 2.0 × 10⁶ N with an exhaust speed of 2500 m/s. What mass of propellant must it burn each second?', s: ['ṁ = F / vₑ', '= 2.0 × 10⁶ / 2500', '= 800 kg/s'], e: 'Nearly a tonne of propellant every second.', h: 'ṁ = F / vₑ.' },
    uz: { p: 'Uskunaga 2500 m/s chiqindi gaz tezligi bilan 2.0 × 10⁶ N kerak. U har soniyada qancha massa yoqilgʻi yoqishi kerak?', s: ['ṁ = F / vₑ', '= 2.0 × 10⁶ / 2500', '= 800 kg/s'], e: 'Har soniyada deyarli bir tonna yoqilgʻi.', h: 'ṁ = F / vₑ.' },
  },
  // 13
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In a rocket nozzle, the gas moves at exactly the local speed of sound at the throat.', e: 'True. Below the throat it is subsonic; beyond it, in the widening bell, it becomes supersonic.', h: 'The narrowest point is special.' },
    uz: { p: 'Raketa soplosida gaz boʻgʻizda aynan mahalliy tovush tezligida harakatlanadi.', e: 'Toʻgʻri. Boʻgʻizgacha u tovushdan sekin; undan keyin, kengayayotgan qoʻngʻiroqda tovushdan tez boʻladi.', h: 'Eng tor nuqta alohida.' },
  },
  // 14
  {
    t: 'num', a: 500, u: 's', d: 1,
    en: { p: 'A stage carries 400 000 kg of propellant and burns it at 800 kg/s. How long does it fire?', s: ['t = m / ṁ', '= 400 000 / 800', '= 500 s'], e: 'A little over eight minutes — typical of a large upper or core stage.', h: 'Mass divided by mass flow.' },
    uz: { p: 'Pogʻonada 400 000 kg yoqilgʻi bor va u soniyasiga 800 kg yoqadi. U qancha vaqt ishlaydi?', s: ['t = m / ṁ', '= 400 000 / 800', '= 500 s'], e: 'Sakkiz daqiqadan biroz koʻproq — katta yuqori yoki markaziy pogʻona uchun odatiy.', h: 'Massani massa oqimiga boʻling.' },
  },
  // 15
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains where thrust comes from. Which line is wrong?', lines: ['Hot gas pushes on the inside walls of the chamber and nozzle', 'The push on the closed front wall is bigger than on the open back', 'This difference is the thrust', 'The exhaust pushes on the air behind to move the rocket forwards'], e: 'The exhaust does not need air to push on. Thrust comes from the gas pressure inside the engine and the momentum of the exhaust.', h: 'What about rockets in space?' },
    uz: { p: 'Oʻquvchi tortish kuchi qayerdan kelishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Issiq gaz kamera va soploning ichki devorlariga bosadi', 'Yopiq old devorga bosim ochiq orqa tomondagidan kattaroq', 'Bu farq tortish kuchidir', 'Chiqindi gaz raketani oldinga harakatlantirish uchun orqadagi havoga bosadi'], e: 'Chiqindi gazga bosish uchun havo kerak emas. Tortish kuchi dvigatel ichidagi gaz bosimi va chiqindi gaz impulsidan keladi.', h: 'Koinotdagi raketalar-chi?' },
  },
  // 16
  {
    t: 'fill', a: 300000, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An engine burning 100 kg/s with an exhaust speed of 3000 m/s gives ___ N of thrust, ignoring pressure thrust.', e: 'F = ṁvₑ = 100 × 3000 = 300 000 N.', h: 'F = ṁvₑ.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Soniyasiga 100 kg yoqib, chiqindi gaz tezligi 3000 m/s boʻlgan dvigatel bosim tortish kuchini hisobga olmaganda ___ N tortish kuchi beradi.', e: 'F = ṁvₑ = 100 × 3000 = 300 000 N boʻladi.', h: 'F = ṁvₑ.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The combustion gas is hotter than the melting point of the nozzle metal. How do many engines survive?', o: ['Cold propellant flows through channels in the nozzle wall before it is burned, carrying the heat away', 'The nozzle is sprayed with sea water', 'The engine only runs for one second', 'The metal is painted white'], e: 'This “regenerative cooling” also preheats the propellant, so the heat is not wasted.', h: 'Use the propellant as a coolant.' },
    uz: { p: 'Yonish gazi soplo metallining erish haroratidan issiqroq. Koʻplab dvigatellar qanday qilib bardosh beradi?', o: ['Sovuq yoqilgʻi yondirilishidan oldin soplo devoridagi kanallar orqali oqib, issiqlikni olib ketadi', 'Soploga dengiz suvi sepiladi', 'Dvigatel atigi bir soniya ishlaydi', 'Metall oq rangga boʻyalgan'], e: 'Bu “regenerativ sovutish” yoqilgʻini oldindan isitadi ham, shuning uchun issiqlik isrof boʻlmaydi.', h: 'Yoqilgʻidan sovutgich sifatida foydalaning.' },
  },
  // 18
  {
    t: 'num', a: 1.125e9, u: 'W', d: 3, tol: 0.02,
    en: { p: 'What kinetic power is carried away by an exhaust of 250 kg/s at 3000 m/s? (P = ½ ṁ vₑ²)', s: ['P = ½ ṁ vₑ²', '= 0.5 × 250 × 3000²', '≈ 1.125 × 10⁹ W'], e: 'Over a gigawatt — about the output of a large power station — from a single engine.', h: 'Kinetic energy per second.' },
    uz: { p: 'Soniyasiga 250 kg, 3000 m/s tezlikdagi chiqindi gaz qanday kinetik quvvatni olib ketadi? (P = ½ ṁ vₑ²)', s: ['P = ½ ṁ vₑ²', '= 0.5 × 250 × 3000²', '≈ 1.125 × 10⁹ W'], e: 'Bir gigavattdan koʻp — taxminan katta elektr stansiyasining quvvati — bitta dvigateldan.', h: 'Soniyadagi kinetik energiya.' },
  },
  // 19
  {
    t: 'num', a: 16.2, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'In deep space, the 810 000 N engine pushes a 50 000 kg stage. What is the acceleration?', s: ['a = F / m', '= 810 000 / 50 000', '≈ 16.2 m/s²'], e: 'With no gravity or air to fight, all the thrust accelerates the stage.', h: 'a = F / m.' },
    uz: { p: 'Chuqur koinotda 810 000 N li dvigatel 50 000 kg li pogʻonani itaradi. Tezlanish qancha?', s: ['a = F / m', '= 810 000 / 50 000', '≈ 16.2 m/s²'], e: 'Yengish kerak boʻlgan gravitatsiya yoki havo yoʻqligida butun tortish kuchi pogʻonani tezlatadi.', h: 'a = F / m.' },
  },
  // 20
  {
    t: 'num', a: 6.4, u: 'N', d: 2, practical: true,
    en: { p: 'Practical: in the rocket lab, a model motor ejects 0.012 kg of gas in 1.5 s at an exhaust speed of 800 m/s. What is its average thrust?', s: ['ṁ = 0.012 / 1.5 = 0.008 kg/s', 'F = ṁ vₑ = 0.008 × 800', '= 6.4 N'], e: 'Enough to lift a model rocket of a few hundred grams briskly.', h: 'Find the mass flow first.' },
    uz: { p: 'Amaliy: raketa laboratoriyasida model dvigatel 1.5 s da 800 m/s chiqindi gaz tezligi bilan 0.012 kg gaz chiqaradi. Uning oʻrtacha tortish kuchi qancha?', s: ['ṁ = 0.012 / 1.5 = 0.008 kg/s', 'F = ṁ vₑ = 0.008 × 800', '= 6.4 N'], e: 'Bir necha yuz grammli model raketani tez koʻtarish uchun yetarli.', h: 'Avval massa oqimini toping.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: how could you measure a model rocket motor’s thrust directly?', o: ['Clamp it to a test stand on a force sensor and record force against time as it fires', 'Weigh it after it has finished firing', 'Time the firing with a stopwatch only', 'Measure the exhaust temperature with a thermometer'], e: 'The force–time graph shows the thrust curve, and its area gives the total impulse.', h: 'A static test stand.' },
    uz: { p: 'Amaliy: model raketa dvigatelining tortish kuchini bevosita qanday oʻlchash mumkin?', o: ['Uni kuch datchigidagi sinov stendiga mahkamlab, ishlayotganda kuchni vaqtga bogʻliq ravishda yozib olish', 'Ishlab boʻlgandan keyin uni tortish', 'Ishlash vaqtini faqat sekundomer bilan oʻlchash', 'Chiqindi gaz haroratini termometr bilan oʻlchash'], e: 'Kuch–vaqt grafigi tortish kuchi egri chizigʻini koʻrsatadi, uning yuzasi esa umumiy impulsni beradi.', h: 'Statik sinov stendi.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Most solid rocket motors cannot be throttled or switched off once they have been lit.', e: 'True. The whole grain of propellant burns until it is used up — which is why solids are used for boosters, not landing engines.', h: 'Like a firework.' },
    uz: { p: 'Aksariyat qattiq yoqilgʻili raketa dvigatellarini yoqilgandan keyin rostlab ham, oʻchirib ham boʻlmaydi.', e: 'Toʻgʻri. Butun yoqilgʻi zaryadi tugaguncha yonadi — shuning uchun qattiq dvigatellar qoʻnish dvigatellari uchun emas, uskuna-tezlatgichlar uchun ishlatiladi.', h: 'Mushak kabi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the main advantage of liquid-propellant engines over solid motors?', o: ['They can be throttled, shut down and often restarted', 'They are always simpler and cheaper', 'They never need pumps or valves', 'They store for years without care'], e: 'Solids, in turn, are simple, compact and can sit ready for years.', h: 'Control.' },
    uz: { p: 'Suyuq yoqilgʻili dvigatellarning qattiq dvigatellarga nisbatan asosiy afzalligi nima?', o: ['Ularning quvvatini rostlash, oʻchirish va koʻpincha qayta yoqish mumkin', 'Ular doimo soddaroq va arzonroq', 'Ularga hech qachon nasos yoki klapan kerak emas', 'Ular yillab parvarishsiz saqlanadi'], e: 'Qattiq dvigatellar esa oʻz navbatida sodda, ixcham va yillab tayyor holda tura oladi.', h: 'Boshqaruv.' },
  },
  // 24
  {
    t: 'num', a: 55.1, u: '', d: 2, tol: 0.02,
    en: { p: 'An engine of mass 1500 kg produces 810 000 N of thrust. What is its thrust-to-weight ratio? (g = 9.8 N/kg)', s: ['T / W = 810 000 / (1500 × 9.8)', '= 810 000 / 14 700', '≈ 55.1'], e: 'Rocket engines can lift fifty or more times their own weight.', h: 'Thrust divided by the engine’s own weight.' },
    uz: { p: 'Massasi 1500 kg boʻlgan dvigatel 810 000 N tortish kuchi hosil qiladi. Uning tortish kuchining ogʻirlikka nisbati qancha? (g = 9.8 N/kg)', s: ['T / W = 810 000 / (1500 × 9.8)', '= 810 000 / 14 700', '≈ 55.1'], e: 'Raketa dvigatellari oʻz ogʻirligidan ellik va undan koʻp baravar ogʻirlikni koʻtara oladi.', h: 'Tortish kuchini dvigatelning oʻz ogʻirligiga boʻling.' },
  },
  // 25
  {
    t: 'num', a: 7.5e6, u: 'kg m/s', d: 2, tol: 0.02,
    en: { p: 'An engine produces a steady 750 000 N for 10 s. How much momentum does it give the exhaust in that time?', s: ['Δp = F t', '= 750 000 × 10', '= 7.5 × 10⁶ kg m/s'], e: 'The rocket gains exactly the same momentum in the opposite direction.', h: 'Impulse = force × time.' },
    uz: { p: 'Dvigatel 10 s davomida barqaror 750 000 N hosil qiladi. Bu vaqtda u chiqindi gazga qancha impuls beradi?', s: ['Δp = F t', '= 750 000 × 10', '= 7.5 × 10⁶ kg m/s'], e: 'Raketa qarama-qarshi yoʻnalishda aynan shuncha impuls oladi.', h: 'Impuls = kuch × vaqt.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A rocket engine’s thrust rises slightly as the rocket climbs, even though the propellant flow stays the same. Why?', o: ['The outside air pressure falls, so the pressure term (p_e − p_a)A_e grows', 'The air pushes less on the flame', 'The propellant becomes lighter at altitude', 'Gravity pulls less on the exhaust'], e: 'At sea level outside pressure works against the exhaust; in space it disappears.', h: 'Look at p_a.' },
    uz: { p: 'Yoqilgʻi oqimi bir xil qolsa ham, raketa koʻtarilgan sari dvigatel tortish kuchi biroz ortadi. Nima uchun?', o: ['Tashqi havo bosimi kamayadi, shuning uchun bosim hadi (p_e − p_a)A_e ortadi', 'Havo alangaga kamroq bosadi', 'Balandlikda yoqilgʻi yengillashadi', 'Gravitatsiya chiqindi gazni kamroq tortadi'], e: 'Dengiz sathida tashqi bosim chiqindi gazga qarshi ishlaydi; koinotda u yoʻqoladi.', h: 'p_a ga qarang.' },
  },
]);

export const xRocketEngines: Lesson = {
  id: 'x-rocket-engines',
  title: 'Rocket Engines',
  tagline: 'Fire, pressure and the nozzle',
  level: 3,
  hook: 'Inside a big rocket engine the gas is hotter than the melting point of its own metal walls, and it leaves the nozzle at about 3 km/s — faster than a rifle bullet. The engine survives by being cooled with its own fuel.',
  teaser: 'Next time: what rockets burn — and how to compare propellants with one number.',
  concepts: [
    { heading: 'Pushing gas backwards', body: 'Burning **fuel** and **oxidiser** in a **combustion chamber** makes hot, high-pressure gas. Thrown backwards, it pushes the rocket forwards by **Newton’s third law** — no air is needed.' },
    { heading: 'The nozzle', body: 'The gas squeezes through a narrow **throat**, where it reaches the speed of sound, then **expands** in the bell to supersonic speed. Larger bells suit the vacuum of space; smaller ones suit sea level.' },
    { heading: 'Thrust', body: 'Thrust has two parts: **F = ṁvₑ + (p_e − p_a)A_e**. The momentum term dominates; the pressure term grows as outside pressure **p_a** falls, so engines are stronger in space.' },
    { heading: 'Liquid and solid', body: '**Liquid** engines use turbopumps and can be throttled and restarted; **regenerative cooling** keeps their nozzles intact. **Solid** motors are simple and powerful but burn until empty.' },
  ],
  formulas: [
    {
      name: 'Rocket thrust',
      expr: 'F = ṁ vₑ + (p_e − p_a) A_e',
      vars: [
        { sym: 'F', meaning: 'thrust', unit: 'N' },
        { sym: 'ṁ', meaning: 'propellant mass flow rate', unit: 'kg/s' },
        { sym: 'vₑ', meaning: 'exhaust speed', unit: 'm/s' },
        { sym: 'p_e', meaning: 'pressure at the nozzle exit', unit: 'Pa' },
        { sym: 'p_a', meaning: 'outside air pressure', unit: 'Pa' },
        { sym: 'A_e', meaning: 'nozzle exit area', unit: 'm²' },
      ],
      note: 'In a vacuum p_a = 0. Burn time t = propellant mass / ṁ.',
    },
  ],
  visual: { kind: 'rocket', params: { mode: 'thrust' }, caption: 'Change the propellant flow and exhaust speed: thrust is mass per second times exhaust speed. The rocket lifts off only when thrust exceeds weight.' },
  worked: {
    title: 'Thrust at sea level and in space',
    steps: ['ṁvₑ = 250 × 3000 = 750 000 N', 'In space: (40 000 − 0) × 1.5 = +60 000 N, so F = 810 000 N', 'At sea level: (40 000 − 101 000) × 1.5 = −91 500 N', 'F = 658 500 N: about 19% less than in space'],
  },
  objectives: ['Explain how a rocket engine and its nozzle produce thrust without air', 'Use F = ṁvₑ + (p_e − p_a)A_e at sea level and in space', 'Compare liquid and solid engines and explain regenerative cooling'],
  realWorld: 'The engines of reusable boosters can be throttled down to land a 25-tonne rocket stage gently back on a pad or a ship at sea.',
  questions: reQs.questions,
  review: ['Hot gas thrown backwards pushes the rocket forwards; no air needed.', 'Nozzle: gas reaches the speed of sound at the throat, then expands.', 'F = ṁvₑ + (p_e − p_a)A_e; thrust is higher in a vacuum.', 'Liquids can throttle and restart; solids burn until empty.'],
};

export const xRocketEnginesUz: LessonPack = {
  c: [
    ['Gazni orqaga itarish', '**Yonish kamerasida** **yoqilgʻi** va **oksidlovchini** yoqish issiq, yuqori bosimli gaz hosil qiladi. Orqaga otilgan bu gaz **Nyutonning uchinchi qonuniga** koʻra raketani oldinga itaradi — havo kerak emas.'],
    ['Soplo', 'Gaz tor **boʻgʻiz** orqali siqilib oʻtadi va u yerda tovush tezligiga yetadi, soʻng qoʻngʻiroqda tovushdan yuqori tezlikkacha **kengayadi**. Kattaroq qoʻngʻiroqlar koinot vakuumiga, kichikroqlari dengiz sathiga mos.'],
    ['Tortish kuchi', 'Tortish kuchi ikki qismdan iborat: **F = ṁvₑ + (p_e − p_a)A_e**. Impuls hadi ustun; tashqi bosim **p_a** kamaygan sari bosim hadi ortadi, shuning uchun dvigatellar koinotda kuchliroq.'],
    ['Suyuq va qattiq', '**Suyuq** yoqilgʻili dvigatellar turbonasoslardan foydalanadi, ularning quvvatini rostlash va qayta yoqish mumkin; **regenerativ sovutish** soplolarini butun saqlaydi. **Qattiq** dvigatellar sodda va kuchli, lekin tugaguncha yonadi.'],
  ],
  f: [{ n: 'Raketa tortish kuchi', v: ['tortish kuchi', 'yoqilgʻi massa sarfi', 'chiqindi gaz tezligi', 'soplo chiqishidagi bosim', 'tashqi havo bosimi', 'soplo chiqish yuzasi'], note: 'Vakuumda p_a = 0. Ishlash vaqti t = yoqilgʻi massasi / ṁ.' }],
  cap: 'Yoqilgʻi oqimi va chiqindi gaz tezligini oʻzgartiring: tortish kuchi — soniyadagi massa chiqindi gaz tezligiga koʻpaytirilgani. Raketa faqat tortish kuchi ogʻirlikdan oshganda koʻtariladi.',
  w: { t: 'Dengiz sathida va koinotdagi tortish kuchi', s: ['ṁvₑ = 250 × 3000 = 750 000 N', 'Koinotda: (40 000 − 0) × 1.5 = +60 000 N, demak F = 810 000 N', 'Dengiz sathida: (40 000 − 101 000) × 1.5 = −91 500 N', 'F = 658 500 N: koinotdagidan taxminan 19% kam'] },
  obj: ['Raketa dvigateli va uning soplosi havosiz qanday tortish kuchi hosil qilishini tushuntirish', 'Dengiz sathida va koinotda F = ṁvₑ + (p_e − p_a)A_e dan foydalanish', 'Suyuq va qattiq dvigatellarni solishtirish va regenerativ sovutishni tushuntirish'],
  rw: 'Qayta ishlatiladigan uskunalarning dvigatellari quvvatini pasaytirib, 25 tonnalik raketa pogʻonasini maydonchaga yoki dengizdagi kemaga ohista qoʻndirish mumkin.',
  r: ['Orqaga otilgan issiq gaz raketani oldinga itaradi; havo kerak emas.', 'Soplo: gaz boʻgʻizda tovush tezligiga yetadi, soʻng kengayadi.', 'F = ṁvₑ + (p_e − p_a)A_e; vakuumda tortish kuchi kattaroq.', 'Suyuq dvigatellarni rostlash va qayta yoqish mumkin; qattiqlari tugaguncha yonadi.'],
  hk: 'Katta raketa dvigateli ichida gaz uning oʻz metall devorlarining erish haroratidan issiqroq va soplodan taxminan 3 km/s tezlikda — miltiq oʻqidan ham tez — otilib chiqadi. Dvigatel oʻz yoqilgʻisi bilan sovutilgani tufayli bardosh beradi.',
  tz: 'Keyingi safar: raketalar nimani yoqadi — va yoqilgʻilarni bitta son bilan qanday solishtirish mumkin.',
  q: reQs.uz,
};

// ─────────────────────────────── Propellants and Specific Impulse ───────────────────────────────

const prQs = bank('x-propellants', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the specific impulse (Isp) of a rocket engine measure?', o: ['How much thrust it gets per unit weight of propellant burned each second — how efficiently it uses propellant', 'How long the engine can burn', 'The mass of the engine', 'The top speed of the rocket'], e: 'Isp is measured in seconds. A higher Isp means more push from each kilogram of propellant.', h: 'Efficiency of propellant use.' },
    uz: { p: 'Raketa dvigatelining solishtirma impulsi (Isp) nimani oʻlchaydi?', o: ['Har soniyada yoqilgan yoqilgʻining birlik ogʻirligiga qancha tortish kuchi toʻgʻri kelishini — yoqilgʻidan qanchalik samarali foydalanishini', 'Dvigatel qancha vaqt yona olishini', 'Dvigatel massasini', 'Raketaning eng katta tezligini'], e: 'Isp soniyalarda oʻlchanadi. Yuqoriroq Isp har bir kilogramm yoqilgʻidan koʻproq itarishni bildiradi.', h: 'Yoqilgʻidan foydalanish samaradorligi.' },
  },
  // 2
  {
    t: 'num', a: 306, u: 's', d: 2, tol: 0.02,
    en: { p: 'An engine produces 750 000 N while burning 250 kg/s. What is its specific impulse? (I_sp = F / (ṁ g₀), g₀ = 9.81 m/s²)', s: ['I_sp = F / (ṁ g₀)', '= 750 000 / (250 × 9.81)', '≈ 306 s'], e: 'Typical of a kerosene–oxygen engine.', h: 'Divide thrust by the weight flow.' },
    uz: { p: 'Dvigatel soniyasiga 250 kg yoqib, 750 000 N hosil qiladi. Uning solishtirma impulsi qancha? (I_sp = F / (ṁ g₀), g₀ = 9.81 m/s²)', s: ['I_sp = F / (ṁ g₀)', '= 750 000 / (250 × 9.81)', '≈ 306 s'], e: 'Kerosin–kislorodli dvigatel uchun odatiy.', h: 'Tortish kuchini ogʻirlik oqimiga boʻling.' },
  },
  // 3
  {
    t: 'num', a: 4415, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'A hydrogen–oxygen engine has Isp = 450 s. What is its effective exhaust speed? (vₑ = I_sp g₀, g₀ = 9.81 m/s²)', s: ['vₑ = I_sp g₀', '= 450 × 9.81', '≈ 4415 m/s'], e: 'About 50% faster exhaust than a kerosene engine.', h: 'Multiply by g₀.' },
    uz: { p: 'Vodorod–kislorodli dvigatelning Isp = 450 s. Uning effektiv chiqindi gaz tezligi qancha? (vₑ = I_sp g₀, g₀ = 9.81 m/s²)', s: ['vₑ = I_sp g₀', '= 450 × 9.81', '≈ 4415 m/s'], e: 'Kerosinli dvigateldan taxminan 50% tezroq chiqindi gaz.', h: 'g₀ ga koʻpaytiring.' },
  },
  // 4
  {
    t: 'match', d: 2,
    en: { p: 'Match each propellant with its description.', pairs: [['Kerosene and liquid oxygen', 'Isp about 300 s; dense and easy to handle'], ['Liquid hydrogen and oxygen', 'Isp about 450 s; very efficient but bulky and very cold'], ['Solid propellant', 'Isp about 250 s; simple and storable'], ['Hypergolic propellants', 'ignite on contact; used for spacecraft thrusters']], e: 'Every rocket designer trades efficiency against density, cost and handling.', h: 'Dense, efficient, simple, self-igniting.' },
    uz: { p: 'Har bir yoqilgʻini uning tavsifi bilan moslang.', pairs: [['Kerosin va suyuq kislorod', 'Isp taxminan 300 s; zich va bilan ishlash oson'], ['Suyuq vodorod va kislorod', 'Isp taxminan 450 s; juda samarali, lekin hajmli va juda sovuq'], ['Qattiq yoqilgʻi', 'Isp taxminan 250 s; sodda va saqlanuvchan'], ['Gipergolik yoqilgʻilar', 'tegishi bilan oʻz-oʻzidan yonadi; kosmik kema manevr dvigatellarida ishlatiladi']], e: 'Har bir raketa konstruktori samaradorlikni zichlik, narx va ishlatish qulayligi bilan muvozanatlaydi.', h: 'Zich, samarali, sodda, oʻz-oʻzidan yonuvchi.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Liquid hydrogen with liquid oxygen gives the highest specific impulse of the common chemical propellants.', e: 'True. Its light, fast-moving exhaust molecules give an Isp of about 450 s.', h: 'Light exhaust, fast exhaust.' },
    uz: { p: 'Suyuq vodorod va suyuq kislorod keng tarqalgan kimyoviy yoqilgʻilar ichida eng yuqori solishtirma impulsni beradi.', e: 'Toʻgʻri. Uning yengil, tez harakatlanuvchi chiqindi gaz molekulalari taxminan 450 s Isp beradi.', h: 'Yengil chiqindi — tez chiqindi.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'If hydrogen is so efficient, why don’t all rockets use it?', o: ['Liquid hydrogen has a very low density and must be kept at −253 °C, so it needs huge, insulated, heavy tanks', 'Hydrogen is much heavier than kerosene', 'Hydrogen cannot burn with oxygen', 'Hydrogen is only found on the Moon'], e: 'For first stages, dense kerosene or methane often gives a smaller, cheaper rocket despite the lower Isp.', h: 'Think about the tank size.' },
    uz: { p: 'Agar vodorod shunchalik samarali boʻlsa, nima uchun hamma raketalar undan foydalanmaydi?', o: ['Suyuq vodorodning zichligi juda past va uni −253 °C da saqlash kerak, shuning uchun ulkan, izolyatsiyalangan, ogʻir baklar talab qilinadi', 'Vodorod kerosindan ancha ogʻir', 'Vodorod kislorod bilan yona olmaydi', 'Vodorod faqat Oyda uchraydi'], e: 'Birinchi pogʻonalar uchun zich kerosin yoki metan pastroq Isp ga qaramay koʻpincha kichikroq, arzonroq raketa beradi.', h: 'Bak oʻlchami haqida oʻylang.' },
  },
  // 7
  {
    t: 'num', a: 141, u: 'm³', d: 2, tol: 0.02,
    en: { p: 'What volume of tank is needed for 10 000 kg of liquid hydrogen (density 71 kg/m³)?', s: ['V = m / ρ', '= 10 000 / 71', '≈ 141 m³'], e: 'Compare this with the next question: the same mass of kerosene needs a far smaller tank.', h: 'V = m / ρ.' },
    uz: { p: '10 000 kg suyuq vodorod (zichligi 71 kg/m³) uchun qanday hajmli bak kerak?', s: ['V = m / ρ', '= 10 000 / 71', '≈ 141 m³'], e: 'Buni keyingi savol bilan solishtiring: xuddi shu massadagi kerosinga ancha kichik bak kerak.', h: 'V = m / ρ.' },
  },
  // 8
  {
    t: 'num', a: 12.3, u: 'm³', d: 2, tol: 0.02,
    en: { p: 'What volume of tank is needed for 10 000 kg of kerosene (density 810 kg/m³)?', s: ['V = m / ρ', '= 10 000 / 810', '≈ 12.3 m³'], e: 'More than eleven times smaller than the hydrogen tank.', h: 'Same formula, denser liquid.' },
    uz: { p: '10 000 kg kerosin (zichligi 810 kg/m³) uchun qanday hajmli bak kerak?', s: ['V = m / ρ', '= 10 000 / 810', '≈ 12.3 m³'], e: 'Vodorod bakidan oʻn bir baravardan koʻproq kichik.', h: 'Xuddi shu formula, zichroq suyuqlik.' },
  },
  // 9
  {
    t: 'order', d: 1,
    en: { p: 'Put these in order from lowest specific impulse to highest.', items: ['A black-powder model rocket (about 80 s)', 'A solid rocket booster (about 250 s)', 'A kerosene–oxygen engine (about 300 s)', 'A hydrogen–oxygen engine (about 450 s)'], e: 'Even the best chemical rockets are limited to about 450 s by the energy stored in their chemicals.', h: 'Compare the seconds.' },
    uz: { p: 'Bularni eng past solishtirma impulsdan eng yuqorisigacha tartiblang.', items: ['Qora porox model raketasi (taxminan 80 s)', 'Qattiq yoqilgʻili uskuna (taxminan 250 s)', 'Kerosin–kislorodli dvigatel (taxminan 300 s)', 'Vodorod–kislorodli dvigatel (taxminan 450 s)'], e: 'Hatto eng yaxshi kimyoviy raketalar ham kimyoviy moddalardagi energiya tufayli taxminan 450 s bilan cheklangan.', h: 'Soniyalarni solishtiring.' },
  },
  // 10
  {
    t: 'num', a: 260000, u: 'kg', d: 2,
    en: { p: 'A kerosene–oxygen stage carries 360 000 kg of propellant with an oxidiser-to-fuel mass ratio of 2.6. How much of it is liquid oxygen?', s: ['oxygen fraction = 2.6 / (2.6 + 1) = 2.6 / 3.6', 'm_O = 360 000 × 2.6 / 3.6', '= 260 000 kg'], e: 'Most of a rocket’s propellant is actually oxidiser, not fuel.', h: 'Split 360 000 in the ratio 2.6 : 1.' },
    uz: { p: 'Kerosin–kislorodli pogʻonada oksidlovchi va yoqilgʻining massa nisbati 2.6 boʻlgan 360 000 kg yoqilgʻi bor. Uning qanchasi suyuq kislorod?', s: ['kislorod ulushi = 2.6 / (2.6 + 1) = 2.6 / 3.6', 'm_O = 360 000 × 2.6 / 3.6', '= 260 000 kg'], e: 'Raketa yoqilgʻisining koʻp qismi aslida yoqilgʻi emas, oksidlovchi.', h: '360 000 ni 2.6 : 1 nisbatda boʻling.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why must a rocket carry its own oxidiser, unlike a jet engine?', o: ['There is no oxygen in space, so the rocket must bring its own to burn its fuel', 'The crew need it for breathing', 'It is used to cool the engine only', 'It makes the rocket lighter'], e: 'Jet engines take oxygen from the air; rockets must work above the atmosphere.', h: 'What is missing in space?' },
    uz: { p: 'Nima uchun reaktiv dvigateldan farqli ravishda raketa oʻz oksidlovchisini olib yurishi kerak?', o: ['Koinotda kislorod yoʻq, shuning uchun raketa yoqilgʻisini yoqish uchun oʻz kislorodini olib yurishi kerak', 'Ekipaj undan nafas olish uchun foydalanadi', 'U faqat dvigatelni sovutish uchun ishlatiladi', 'U raketani yengillashtiradi'], e: 'Reaktiv dvigatellar kislorodni havodan oladi; raketalar esa atmosferadan yuqorida ishlashi kerak.', h: 'Koinotda nima yetishmaydi?' },
  },
  // 12
  {
    t: 'num', a: 4080, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A stage with a mass ratio of 4 uses an engine with Isp = 300 s. What Δv does it give? (Δv = I_sp g₀ ln(m₀ / m₁), g₀ = 9.81 m/s², ln 4 ≈ 1.386)', s: ['vₑ = 300 × 9.81 = 2943 m/s', 'Δv = 2943 × ln 4 = 2943 × 1.386', '≈ 4080 m/s'], e: 'Not enough on its own for orbit (about 9.4 km/s with losses).', h: 'Find vₑ, then use the rocket equation.' },
    uz: { p: 'Massalar nisbati 4 boʻlgan pogʻona Isp = 300 s li dvigateldan foydalanadi. U qanday Δv beradi? (Δv = I_sp g₀ ln(m₀ / m₁), g₀ = 9.81 m/s², ln 4 ≈ 1.386)', s: ['vₑ = 300 × 9.81 = 2943 m/s', 'Δv = 2943 × ln 4 = 2943 × 1.386', '≈ 4080 m/s'], e: 'Oʻzi orbitaga chiqish uchun yetarli emas (yoʻqotishlar bilan taxminan 9.4 km/s).', h: 'vₑ ni toping, soʻng raketa tenglamasidan foydalaning.' },
  },
  // 13
  {
    t: 'num', a: 6120, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The same mass ratio of 4 with a hydrogen engine (Isp = 450 s): what Δv now?', s: ['vₑ = 450 × 9.81 ≈ 4415 m/s', 'Δv = 4415 × 1.386', '≈ 6120 m/s'], e: 'About 50% more Δv for the same mass ratio — which is why hydrogen is popular for upper stages.', h: 'Same method, higher Isp.' },
    uz: { p: 'Xuddi shu massalar nisbati 4 vodorodli dvigatel bilan (Isp = 450 s): endi Δv qancha?', s: ['vₑ = 450 × 9.81 ≈ 4415 m/s', 'Δv = 4415 × 1.386', '≈ 6120 m/s'], e: 'Bir xil massalar nisbatida taxminan 50% koʻproq Δv — shuning uchun vodorod yuqori pogʻonalarda mashhur.', h: 'Xuddi shu usul, yuqoriroq Isp.' },
  },
  // 14
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains specific impulse. Which line is wrong?', lines: ['Specific impulse measures how efficiently an engine uses propellant', 'It is usually given in seconds', 'A higher specific impulse means a faster exhaust', 'Specific impulse tells you how long the engine can burn for'], e: 'The “seconds” are a unit, not the burn time. Burn time depends on how much propellant there is and how fast it is used.', h: 'Seconds of what?' },
    uz: { p: 'Oʻquvchi solishtirma impulsni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Solishtirma impuls dvigatel yoqilgʻidan qanchalik samarali foydalanishini oʻlchaydi', 'U odatda soniyalarda beriladi', 'Yuqoriroq solishtirma impuls tezroq chiqindi gazni bildiradi', 'Solishtirma impuls dvigatel qancha vaqt yona olishini aytadi'], e: '“Soniyalar” — bu birlik, yonish vaqti emas. Yonish vaqti yoqilgʻi miqdori va uning qanchalik tez sarflanishiga bogʻliq.', h: 'Nimaning soniyalari?' },
  },
  // 15
  {
    t: 'fill', a: 2943, u: 'm/s', d: 1, tol: 0.02,
    en: { p: 'Complete the sentence.', sen: 'An engine with Isp = 300 s has an effective exhaust speed of about ___ m/s (g₀ = 9.81 m/s²).', e: 'vₑ = 300 × 9.81 ≈ 2943 m/s.', h: 'Multiply by 9.81.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Isp = 300 s boʻlgan dvigatelning effektiv chiqindi gaz tezligi taxminan ___ m/s (g₀ = 9.81 m/s²).', e: 'vₑ = 300 × 9.81 ≈ 2943 m/s boʻladi.', h: '9.81 ga koʻpaytiring.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Electric ion engines have a far higher specific impulse than chemical rockets, but only a tiny thrust.', e: 'True. They can exceed 3000 s, but push with about the weight of a sheet of paper, so they suit long missions in space.', h: 'Efficient but gentle.' },
    uz: { p: 'Elektr ion dvigatellari kimyoviy raketalarga qaraganda ancha yuqori solishtirma impulsga ega, lekin tortish kuchi juda kichik.', e: 'Toʻgʻri. Ular 3000 s dan oshishi mumkin, lekin taxminan bir varaq qogʻoz ogʻirligicha itaradi, shuning uchun koinotdagi uzoq missiyalarga mos.', h: 'Samarali, lekin yumshoq.' },
  },
  // 17
  {
    t: 'num', a: 340, u: 'kg/s', d: 2, tol: 0.02,
    en: { p: 'An engine with Isp = 300 s must give 1.0 × 10⁶ N of thrust. What propellant mass flow does it need? (ṁ = F / (I_sp g₀), g₀ = 9.81 m/s²)', s: ['ṁ = F / (I_sp g₀)', '= 1.0 × 10⁶ / (300 × 9.81)', '≈ 340 kg/s'], e: 'A higher Isp would need less propellant per second for the same thrust.', h: 'Rearrange the Isp formula.' },
    uz: { p: 'Isp = 300 s boʻlgan dvigatel 1.0 × 10⁶ N tortish kuchi berishi kerak. Unga qanday yoqilgʻi massa sarfi kerak? (ṁ = F / (I_sp g₀), g₀ = 9.81 m/s²)', s: ['ṁ = F / (I_sp g₀)', '= 1.0 × 10⁶ / (300 × 9.81)', '≈ 340 kg/s'], e: 'Yuqoriroq Isp bir xil tortish kuchi uchun soniyasiga kamroq yoqilgʻi talab qilardi.', h: 'Isp formulasini ifodalang.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do many large rockets strap on solid boosters at lift-off, despite their lower Isp?', o: ['Solids give a very large thrust simply and cheaply when it is needed most, at lift-off', 'Solids have the highest Isp of any rocket', 'Solids can be switched off at any time', 'Solids need no casing'], e: 'Once the heavy rocket is moving and lighter, the boosters drop away and the efficient liquid engines carry on.', h: 'Raw thrust at the start.' },
    uz: { p: 'Nima uchun koʻplab katta raketalar past Isp ga qaramay startda qattiq yoqilgʻili uskunalar biriktiradi?', o: ['Qattiq dvigatellar eng kerakli paytda, startda juda katta tortish kuchini sodda va arzon beradi', 'Qattiq dvigatellar har qanday raketadan yuqori Isp ga ega', 'Qattiq dvigatellarni istalgan vaqtda oʻchirish mumkin', 'Qattiq dvigatellarga korpus kerak emas'], e: 'Ogʻir raketa harakatga kelib, yengillashgach, uskunalar ajraladi va samarali suyuq dvigatellar ishni davom ettiradi.', h: 'Boshida xom tortish kuchi.' },
  },
  // 19
  {
    t: 'num', a: 4.5e6, u: 'J', d: 2, tol: 0.02,
    en: { p: 'How much kinetic energy does each kilogram of exhaust carry at 3000 m/s?', s: ['E = ½ v² per kg', '= 0.5 × 3000²', '= 4.5 × 10⁶ J'], e: 'The chemical energy released by burning must supply this — which limits chemical rockets.', h: '½v² for 1 kg.' },
    uz: { p: '3000 m/s tezlikda chiqindi gazning har bir kilogrammi qancha kinetik energiya tashiydi?', s: ['E = har kg ga ½ v²', '= 0.5 × 3000²', '= 4.5 × 10⁶ J'], e: 'Buni yonishda ajraladigan kimyoviy energiya taʼminlashi kerak — bu kimyoviy raketalarni cheklaydi.', h: '1 kg uchun ½v².' },
  },
  // 20
  {
    t: 'num', a: 81.5, u: 's', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a model rocket motor tested on a force sensor gives a total impulse of 10 N s while burning 0.0125 kg of propellant. What is its specific impulse? (I_sp = I / (m g₀), g₀ = 9.81 m/s²)', s: ['I_sp = I / (m g₀)', '= 10 / (0.0125 × 9.81)', '≈ 81.5 s'], e: 'Black-powder model motors have low Isp, but they are safe and simple.', h: 'Total impulse per unit weight of propellant.' },
    uz: { p: 'Amaliy: kuch datchigida sinalgan model raketa dvigateli 0.0125 kg yoqilgʻi yoqib, 10 N s umumiy impuls beradi. Uning solishtirma impulsi qancha? (I_sp = I / (m g₀), g₀ = 9.81 m/s²)', s: ['I_sp = I / (m g₀)', '= 10 / (0.0125 × 9.81)', '≈ 81.5 s'], e: 'Qora poroxli model dvigatellarning Isp i past, lekin ular xavfsiz va sodda.', h: 'Yoqilgʻining birlik ogʻirligiga umumiy impuls.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why is Isp more useful than total impulse for comparing motors of different sizes?', o: ['It is per unit of propellant, so it compares how efficient the propellants are, whatever the motor size', 'It measures how big the motor is', 'It tells you how heavy the rocket body is', 'It is easier to say aloud'], e: 'A big motor naturally has a bigger total impulse; Isp shows whether it uses its propellant any better.', h: 'Fair comparison.' },
    uz: { p: 'Amaliy: nima uchun turli oʻlchamdagi dvigatellarni solishtirishda Isp umumiy impulsdan foydaliroq?', o: ['U yoqilgʻi birligiga toʻgʻri keladi, shuning uchun dvigatel oʻlchamidan qatʼi nazar yoqilgʻilar samaradorligini solishtiradi', 'U dvigatel qanchalik kattaligini oʻlchaydi', 'U raketa korpusi qanchalik ogʻirligini aytadi', 'Uni ovoz chiqarib aytish osonroq'], e: 'Katta dvigatelning umumiy impulsi tabiiy ravishda kattaroq; Isp esa u yoqilgʻidan yaxshiroq foydalanayotganini koʻrsatadi.', h: 'Adolatli solishtirish.' },
  },
  // 22
  {
    t: 'num', a: 3434, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'Modern methane–oxygen engines reach Isp ≈ 350 s. What is their effective exhaust speed? (g₀ = 9.81 m/s²)', s: ['vₑ = I_sp g₀', '= 350 × 9.81', '≈ 3434 m/s'], e: 'Between kerosene and hydrogen — a popular compromise.', h: 'Multiply by g₀.' },
    uz: { p: 'Zamonaviy metan–kislorodli dvigatellar Isp ≈ 350 s ga yetadi. Ularning effektiv chiqindi gaz tezligi qancha? (g₀ = 9.81 m/s²)', s: ['vₑ = I_sp g₀', '= 350 × 9.81', '≈ 3434 m/s'], e: 'Kerosin va vodorod oraligʻida — mashhur murosali tanlov.', h: 'g₀ ga koʻpaytiring.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are methane–oxygen engines attractive for missions to Mars?', o: ['Methane and oxygen could be made on Mars from carbon dioxide in the air and water ice, and methane is easier to store than hydrogen', 'Methane is denser than water', 'Methane needs no oxidiser', 'Mars has methane oceans'], e: 'Making propellant on Mars would mean a spacecraft need not carry all its return fuel from Earth.', h: 'Refuelling on Mars.' },
    uz: { p: 'Nima uchun metan–kislorodli dvigatellar Marsga missiyalar uchun jozibador?', o: ['Metan va kislorodni Marsda havodagi karbonat angidrid va suv muzidan olish mumkin, metanni saqlash esa vodoroddan osonroq', 'Metan suvdan zichroq', 'Metanga oksidlovchi kerak emas', 'Marsda metan okeanlari bor'], e: 'Marsda yoqilgʻi ishlab chiqarish kosmik kema qaytish yoqilgʻisining hammasini Yerdan olib ketishi shart emasligini bildirardi.', h: 'Marsda yoqilgʻi quyish.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Hypergolic propellants are toxic and must be handled with great care.', e: 'True. They are chosen for spacecraft thrusters because they ignite reliably on contact, even after years in space.', h: 'Reliable but dangerous.' },
    uz: { p: 'Gipergolik yoqilgʻilar zaharli va ular bilan juda ehtiyotkorlik bilan ishlash kerak.', e: 'Toʻgʻri. Ular kosmik kema manevr dvigatellari uchun tanlanadi, chunki koinotda yillar oʻtgandan keyin ham tegishi bilan ishonchli yonadi.', h: 'Ishonchli, lekin xavfli.' },
  },
  // 25
  {
    t: 'num', a: 1.2e8, u: 'N s', d: 2, tol: 0.02,
    en: { p: 'An engine gives a steady 750 000 N for 160 s. What total impulse does it deliver?', s: ['I = F t', '= 750 000 × 160', '= 1.2 × 10⁸ N s'], e: 'Total impulse equals the change of momentum the engine can give.', h: 'Force × time.' },
    uz: { p: 'Dvigatel 160 s davomida barqaror 750 000 N beradi. U qanday umumiy impuls beradi?', s: ['I = F t', '= 750 000 × 160', '= 1.2 × 10⁸ N s'], e: 'Umumiy impuls dvigatel bera oladigan impuls oʻzgarishiga teng.', h: 'Kuch × vaqt.' },
  },
  // 26
  {
    t: 'num', a: 268.5, u: 's', d: 3, tol: 0.02,
    en: { p: 'At sea level the engine from the previous lesson gives only 658 500 N for the same 250 kg/s. What is its sea-level Isp? (g₀ = 9.81 m/s²)', s: ['I_sp = F / (ṁ g₀)', '= 658 500 / (250 × 9.81)', '≈ 268.5 s'], e: 'Isp is always quoted for a stated condition — sea level or vacuum — because outside pressure changes it.', h: 'Same formula, sea-level thrust.' },
    uz: { p: 'Dengiz sathida oldingi darsdagi dvigatel xuddi shu 250 kg/s da atigi 658 500 N beradi. Uning dengiz sathidagi Isp i qancha? (g₀ = 9.81 m/s²)', s: ['I_sp = F / (ṁ g₀)', '= 658 500 / (250 × 9.81)', '≈ 268.5 s'], e: 'Isp doimo aniq sharoit uchun — dengiz sathi yoki vakuum — keltiriladi, chunki tashqi bosim uni oʻzgartiradi.', h: 'Xuddi shu formula, dengiz sathidagi tortish kuchi.' },
  },
]);

export const xPropellants: Lesson = {
  id: 'x-propellants',
  title: 'Propellants and Specific Impulse',
  tagline: 'Comparing rocket fuels with one number',
  level: 3,
  hook: 'A rocket standing on the pad is mostly a flying fuel tank: over 90% of its mass is propellant. Choosing what goes in those tanks decides how big the rocket must be.',
  teaser: 'Next time: thrust curves and the total impulse a motor delivers.',
  concepts: [
    { heading: 'Fuel and oxidiser', body: 'Rockets carry both **fuel** and **oxidiser**, because there is no oxygen in space. Most of the propellant mass is usually oxidiser, such as liquid oxygen.' },
    { heading: 'Specific impulse', body: 'The **specific impulse** **I_sp = F / (ṁ g₀)** measures how much thrust each unit weight of propellant gives per second. It is linked to the exhaust speed by **vₑ = I_sp g₀**, and is quoted in seconds.' },
    { heading: 'Choosing propellants', body: '**Hydrogen–oxygen** gives the highest chemical Isp (about 450 s) but needs huge, very cold tanks. **Kerosene** and **methane** are denser; **solids** are simple; **hypergolics** ignite on contact.' },
    { heading: 'Why Isp matters', body: 'In the rocket equation **Δv = I_sp g₀ ln(m₀ / m₁)**, a higher Isp gives more Δv for the same mass ratio. Ion engines reach thousands of seconds, but with tiny thrust.' },
  ],
  formulas: [
    {
      name: 'Specific impulse',
      expr: 'I_sp = F / (ṁ g₀)',
      vars: [
        { sym: 'I_sp', meaning: 'specific impulse', unit: 's' },
        { sym: 'F', meaning: 'thrust', unit: 'N' },
        { sym: 'ṁ', meaning: 'propellant mass flow rate', unit: 'kg/s' },
        { sym: 'g₀', meaning: 'standard gravity, 9.81', unit: 'm/s²' },
      ],
      note: 'Effective exhaust speed vₑ = I_sp g₀. For a whole motor, I_sp = total impulse / (propellant mass × g₀).',
    },
  ],
  visual: { kind: 'rocket', params: { mode: 'deltav' }, caption: 'Compare engines with different exhaust speeds: for the same propellant, a higher specific impulse gives the rocket more Δv.' },
  worked: {
    title: 'Kerosene versus hydrogen',
    steps: ['Kerosene engine: vₑ = 300 × 9.81 = 2943 m/s', 'Hydrogen engine: vₑ = 450 × 9.81 ≈ 4415 m/s', 'Mass ratio 4: Δv = vₑ ln 4, with ln 4 ≈ 1.386', 'Δv ≈ 4080 m/s with kerosene, ≈ 6120 m/s with hydrogen'],
  },
  objectives: ['Define specific impulse and convert it to exhaust speed', 'Compare common propellants and their trade-offs', 'Use Isp in the rocket equation to compare stages'],
  realWorld: 'The upper stages of many heavy rockets burn hydrogen for its high Isp, while their first stages burn denser kerosene or methane to keep the tanks a manageable size.',
  questions: prQs.questions,
  review: ['Rockets carry fuel and oxidiser.', 'I_sp = F / (ṁ g₀); vₑ = I_sp g₀.', 'Hydrogen ≈ 450 s, kerosene ≈ 300 s, solids ≈ 250 s.', 'Higher Isp gives more Δv for the same mass ratio.'],
};

export const xPropellantsUz: LessonPack = {
  c: [
    ['Yoqilgʻi va oksidlovchi', 'Raketalar ham **yoqilgʻi**, ham **oksidlovchi** olib yuradi, chunki koinotda kislorod yoʻq. Yoqilgʻi massasining koʻp qismi odatda suyuq kislorod kabi oksidlovchidir.'],
    ['Solishtirma impuls', '**Solishtirma impuls** **I_sp = F / (ṁ g₀)** yoqilgʻining har bir birlik ogʻirligi soniyasiga qancha tortish kuchi berishini oʻlchaydi. U chiqindi gaz tezligi bilan **vₑ = I_sp g₀** orqali bogʻlangan va soniyalarda beriladi.'],
    ['Yoqilgʻini tanlash', '**Vodorod–kislorod** eng yuqori kimyoviy Isp (taxminan 450 s) beradi, lekin ulkan, juda sovuq baklar talab qiladi. **Kerosin** va **metan** zichroq; **qattiq** yoqilgʻilar sodda; **gipergoliklar** tegishi bilan yonadi.'],
    ['Isp nima uchun muhim', 'Raketa tenglamasida **Δv = I_sp g₀ ln(m₀ / m₁)** yuqoriroq Isp bir xil massalar nisbatida koʻproq Δv beradi. Ion dvigatellari minglab soniyaga yetadi, lekin tortish kuchi juda kichik.'],
  ],
  f: [{ n: 'Solishtirma impuls', v: ['solishtirma impuls', 'tortish kuchi', 'yoqilgʻi massa sarfi', 'standart erkin tushish tezlanishi, 9.81'], note: 'Effektiv chiqindi gaz tezligi vₑ = I_sp g₀. Butun dvigatel uchun I_sp = umumiy impuls / (yoqilgʻi massasi × g₀).' }],
  cap: 'Turli chiqindi gaz tezlikli dvigatellarni solishtiring: bir xil yoqilgʻida yuqoriroq solishtirma impuls raketaga koʻproq Δv beradi.',
  w: { t: 'Kerosin va vodorod', s: ['Kerosinli dvigatel: vₑ = 300 × 9.81 = 2943 m/s', 'Vodorodli dvigatel: vₑ = 450 × 9.81 ≈ 4415 m/s', 'Massalar nisbati 4: Δv = vₑ ln 4, bunda ln 4 ≈ 1.386', 'Kerosin bilan Δv ≈ 4080 m/s, vodorod bilan ≈ 6120 m/s'] },
  obj: ['Solishtirma impulsni taʼriflash va uni chiqindi gaz tezligiga aylantirish', 'Keng tarqalgan yoqilgʻilarni va ularning afzallik-kamchiliklarini solishtirish', 'Pogʻonalarni solishtirish uchun raketa tenglamasida Isp dan foydalanish'],
  rw: 'Koʻplab ogʻir raketalarning yuqori pogʻonalari yuqori Isp uchun vodorod yoqadi, birinchi pogʻonalari esa baklarni maqbul oʻlchamda saqlash uchun zichroq kerosin yoki metan yoqadi.',
  r: ['Raketalar yoqilgʻi va oksidlovchi olib yuradi.', 'I_sp = F / (ṁ g₀); vₑ = I_sp g₀.', 'Vodorod ≈ 450 s, kerosin ≈ 300 s, qattiq yoqilgʻi ≈ 250 s.', 'Yuqoriroq Isp bir xil massalar nisbatida koʻproq Δv beradi.'],
  hk: 'Start maydonchasida turgan raketa asosan uchuvchi yoqilgʻi bakidir: uning massasining 90% dan ortigʻi yoqilgʻi. Bu baklarga nima solinishi raketa qanchalik katta boʻlishi kerakligini hal qiladi.',
  tz: 'Keyingi safar: tortish kuchi egri chiziqlari va dvigatel beradigan umumiy impuls.',
  q: prQs.uz,
};

export const NEW_AERO_3 = [
  { unitId: 'aerospace-u3', lesson: xMach, uz: xMachUz, title: 'Max soni', tagline: 'Tovush tezligi yaqinida va undan yuqori uchish', prediction: { en: 'Do you think the speed of sound is the same at the ground and 11 km up, where the air is −56 °C?', uz: 'Sizningcha, tovush tezligi yerda va havo −56 °C boʻlgan 11 km balandlikda bir xilmi?' } },
  { unitId: 'aerospace-u1', lesson: xRocketEngines, uz: xRocketEnginesUz, title: 'Raketa dvigatellari', tagline: 'Olov, bosim va soplo', prediction: { en: 'Do you think a rocket engine works better at sea level or in the vacuum of space?', uz: 'Sizningcha, raketa dvigateli dengiz sathida yaxshiroq ishlaydimi yoki koinot vakuumidami?' } },
  { unitId: 'aerospace-u1', lesson: xPropellants, uz: xPropellantsUz, title: 'Yoqilgʻilar va solishtirma impuls', tagline: 'Raketa yoqilgʻilarini bitta son bilan solishtirish', prediction: { en: 'Hydrogen is the most efficient common rocket fuel. Why do you think many rockets still burn kerosene instead?', uz: 'Vodorod — eng samarali keng tarqalgan raketa yoqilgʻisi. Sizningcha, nima uchun koʻplab raketalar baribir kerosin yoqadi?' } },
];
