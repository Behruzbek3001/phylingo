import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 6: low Earth orbit, gravity assists (unit “Orbits”), the space environment (unit “Space Missions”). */

// ─────────────────────────────── Low Earth Orbit and Orbital Decay ───────────────────────────────

const leoQs = bank('x-leo', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is low Earth orbit (LEO)?', o: ['Orbits from about 160 km to 2000 km above the surface', 'Orbits about 35 800 km above the equator', 'Orbits around the Moon', 'Orbits that pass beyond Mars'], e: 'Most satellites, and every crewed space station so far, have flown in LEO.', h: 'Close to the Earth.' },
    uz: { p: 'Past Yer orbitasi (PYO) nima?', o: ['Sirtdan taxminan 160 km dan 2000 km gacha balandlikdagi orbitalar', 'Ekvatordan taxminan 35 800 km yuqoridagi orbitalar', 'Oy atrofidagi orbitalar', 'Marsdan uzoqqa oʻtadigan orbitalar'], e: 'Aksariyat yoʻldoshlar va hozirgacha barcha ekipajli kosmik stansiyalar PYO da uchgan.', h: 'Yerga yaqin.' },
  },
  // 2
  {
    t: 'num', a: 7686, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'What orbital speed does the ISS need at r = 6.77 × 10⁶ m? (v = √(GM / r), GM = 4.0 × 10¹⁴ m³/s²)', s: ['v = √(GM / r)', '= √(4.0 × 10¹⁴ / 6.77 × 10⁶)', '≈ 7686 m/s'], e: 'About 27 700 km/h — fast enough to cross an ocean in about ten minutes.', h: 'Gravity provides the centripetal force.' },
    uz: { p: 'XKS ga r = 6.77 × 10⁶ m da qanday orbital tezlik kerak? (v = √(GM / r), GM = 4.0 × 10¹⁴ m³/s²)', s: ['v = √(GM / r)', '= √(4.0 × 10¹⁴ / 6.77 × 10⁶)', '≈ 7686 m/s'], e: 'Soatiga taxminan 27 700 km — okeanni taxminan oʻn daqiqada kesib oʻtish uchun yetarli.', h: 'Markazga intilma kuchni gravitatsiya beradi.' },
  },
  // 3
  {
    t: 'num', a: 15.6, u: '', d: 2, tol: 0.02,
    en: { p: 'The ISS takes 5534 s per orbit. How many orbits does it complete in a day (86 400 s)?', s: ['n = 86 400 / 5534', '≈ 15.6'], e: 'The crew see about fifteen or sixteen sunrises and sunsets every day.', h: 'Divide a day by the period.' },
    uz: { p: 'XKS bir aylanishga 5534 s sarflaydi. U bir kunda (86 400 s) nechta aylanish bajaradi?', s: ['n = 86 400 / 5534', '≈ 15.6'], e: 'Ekipaj har kuni taxminan oʻn besh-oʻn oltita quyosh chiqishi va botishini koʻradi.', h: 'Bir kunni davrga boʻling.' },
  },
  // 4
  {
    t: 'num', a: 0.196, u: 'N', d: 3, tol: 0.02,
    en: { p: 'At 400 km the air density is about 3 × 10⁻¹² kg/m³. Estimate the drag on the ISS at 7700 m/s, with C_D = 2.2 and a frontal area of 1000 m². (F = ½ ρ v² C_D A)', s: ['F = ½ ρ v² C_D A', '= 0.5 × 3 × 10⁻¹² × 7700² × 2.2 × 1000', '≈ 0.196 N'], e: 'Tiny — but it acts all the time.', h: 'The usual drag equation, with very thin air.' },
    uz: { p: '400 km da havo zichligi taxminan 3 × 10⁻¹² kg/m³. C_D = 2.2 va old yuzasi 1000 m² boʻlganda 7700 m/s tezlikdagi XKS ga qarshilikni baholang. (F = ½ ρ v² C_D A)', s: ['F = ½ ρ v² C_D A', '= 0.5 × 3 × 10⁻¹² × 7700² × 2.2 × 1000', '≈ 0.196 N'], e: 'Juda kichik — lekin u doimo taʼsir qiladi.', h: 'Juda siyrak havo bilan odatiy qarshilik tenglamasi.' },
  },
  // 5
  {
    t: 'num', a: 4.66e-7, u: 'm/s²', d: 2, tol: 0.03,
    en: { p: 'What deceleration does that 0.196 N drag give the 420 000 kg station?', s: ['a = F / m', '= 0.196 / 420 000', '≈ 4.66 × 10⁻⁷ m/s²'], e: 'Over weeks this adds up: the ISS loses about 2 km of height a month without reboosts.', h: 'a = F / m.' },
    uz: { p: '0.196 N qarshilik 420 000 kg li stansiyaga qanday sekinlanish beradi?', s: ['a = F / m', '= 0.196 / 420 000', '≈ 4.66 × 10⁻⁷ m/s²'], e: 'Haftalar davomida bu yigʻiladi: XKS koʻtarishlarsiz oyiga taxminan 2 km balandlik yoʻqotadi.', h: 'a = F / m.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Strangely, air drag makes a satellite in LEO speed up over time. Why?', o: ['Drag lowers the orbit, and in a lower orbit the satellite must move faster', 'The air pushes the satellite forwards', 'The satellite gains mass from the air', 'Drag reduces gravity'], e: 'Each orbit it sinks a little; falling into a lower orbit converts potential energy into extra kinetic energy (with some lost as heat).', h: 'Lower orbits are faster.' },
    uz: { p: 'Gʻalati, lekin havo qarshiligi PYO dagi yoʻldoshni vaqt oʻtishi bilan tezlashtiradi. Nima uchun?', o: ['Qarshilik orbitani pasaytiradi, pastroq orbitada esa yoʻldosh tezroq harakatlanishi kerak', 'Havo yoʻldoshni oldinga itaradi', 'Yoʻldosh havodan massa oladi', 'Qarshilik gravitatsiyani kamaytiradi'], e: 'Har bir aylanishda u biroz pasayadi; pastroq orbitaga tushish potensial energiyani qoʻshimcha kinetik energiyaga aylantiradi (bir qismi issiqlik sifatida yoʻqoladi).', h: 'Pastroq orbitalar tezroq.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The ISS must be boosted back up to a higher orbit every few weeks or months.', e: 'True. Visiting spacecraft or the station’s own engines fire to make up for the height lost to drag.', h: 'Drag never stops.' },
    uz: { p: 'XKS ni har bir necha hafta yoki oyda yuqoriroq orbitaga qayta koʻtarish kerak.', e: 'Toʻgʻri. Tashrif buyuradigan kosmik kemalar yoki stansiyaning oʻz dvigatellari qarshilik tufayli yoʻqotilgan balandlikni tiklash uchun ishga tushiriladi.', h: 'Qarshilik hech qachon toʻxtamaydi.' },
  },
  // 8
  {
    t: 'num', a: 420, u: 's', d: 2,
    en: { p: 'A reboost must give the 420 000 kg station Δv = 2.0 m/s using a 2000 N thruster. How long must it fire?', s: ['impulse needed = m Δv = 420 000 × 2.0 = 840 000 N s', 't = impulse / F = 840 000 / 2000', '= 420 s'], e: 'Seven minutes of gentle thrust restores several kilometres of height.', h: 'Impulse = mΔv = Ft.' },
    uz: { p: 'Koʻtarish 420 000 kg li stansiyaga 2000 N li dvigatel yordamida Δv = 2.0 m/s berishi kerak. U qancha vaqt ishlashi kerak?', s: ['kerakli impuls = m Δv = 420 000 × 2.0 = 840 000 N s', 't = impuls / F = 840 000 / 2000', '= 420 s'], e: 'Yetti daqiqa yumshoq tortish kuchi bir necha kilometr balandlikni tiklaydi.', h: 'Impuls = mΔv = Ft.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do satellites in LEO lose height faster when the Sun is most active?', o: ['The Sun heats and expands the upper atmosphere, raising the air density at orbital heights', 'The Sun’s gravity pulls them down', 'Solar wind pushes them sideways', 'They get heavier in sunlight'], e: 'In 2022 a batch of new satellites re-entered within days after a solar storm swelled the atmosphere.', h: 'Thicker air higher up.' },
    uz: { p: 'Nima uchun Quyosh eng faol boʻlganda PYO dagi yoʻldoshlar balandlikni tezroq yoʻqotadi?', o: ['Quyosh yuqori atmosferani isitib kengaytiradi va orbital balandliklarda havo zichligini oshiradi', 'Quyosh gravitatsiyasi ularni pastga tortadi', 'Quyosh shamoli ularni yon tomonga itaradi', 'Ular quyosh nurida ogʻirlashadi'], e: '2022 yilda quyosh boʻroni atmosferani shishirgach, bir guruh yangi yoʻldoshlar bir necha kunda atmosferaga qaytib kirgan.', h: 'Yuqorida zichroq havo.' },
  },
  // 10
  {
    t: 'num', a: 7469, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'What orbital speed is needed at 800 km altitude (r = 7.17 × 10⁶ m)? (GM = 4.0 × 10¹⁴ m³/s²)', s: ['v = √(GM / r)', '= √(4.0 × 10¹⁴ / 7.17 × 10⁶)', '≈ 7469 m/s'], e: 'Slower than the ISS: the higher the orbit, the lower the speed.', h: 'Same formula, bigger r.' },
    uz: { p: '800 km balandlikda (r = 7.17 × 10⁶ m) qanday orbital tezlik kerak? (GM = 4.0 × 10¹⁴ m³/s²)', s: ['v = √(GM / r)', '= √(4.0 × 10¹⁴ / 7.17 × 10⁶)', '≈ 7469 m/s'], e: 'XKS dan sekinroq: orbita qanchalik baland boʻlsa, tezlik shunchalik past.', h: 'Xuddi shu formula, kattaroq r.' },
  },
  // 11
  {
    t: 'num', a: 23.1, u: '°', d: 3, tol: 0.02,
    en: { p: 'While the ISS completes one 5534 s orbit, the Earth turns beneath it. By how many degrees of longitude does its ground track shift each orbit? (The Earth turns 360° in 86 164 s.)', s: ['shift = 360° × 5534 / 86 164', '≈ 360° × 0.0642', '≈ 23.1°'], e: 'That is why each pass crosses a different part of the world.', h: 'Fraction of a day × 360°.' },
    uz: { p: 'XKS bitta 5534 s lik aylanishni bajarguncha Yer uning ostida aylanadi. Har bir aylanishda uning yer izi necha gradus uzunlikka siljiydi? (Yer 86 164 s da 360° aylanadi.)', s: ['siljish = 360° × 5534 / 86 164', '≈ 360° × 0.0642', '≈ 23.1°'], e: 'Shuning uchun har bir oʻtish dunyoning boshqa qismini kesib oʻtadi.', h: 'Sutka ulushi × 360°.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each spacecraft with its typical orbit.', pairs: [['The International Space Station', 'about 400 km, a crewed laboratory'], ['The Hubble Space Telescope', 'about 540 km, above the blurring air'], ['Internet constellations', 'about 550 km, thousands of small satellites'], ['Sun-synchronous imaging satellites', 'about 700–800 km, passing over at the same local time each day']], e: 'Each height balances drag, coverage, signal delay and launch cost.', h: 'Crew, telescope, internet, mapping.' },
    uz: { p: 'Har bir kosmik apparatni uning odatiy orbitasi bilan moslang.', pairs: [['Xalqaro kosmik stansiya', 'taxminan 400 km, ekipajli laboratoriya'], ['Xabbl kosmik teleskopi', 'taxminan 540 km, xiralashtiruvchi havodan yuqorida'], ['Internet turkumlari', 'taxminan 550 km, minglab kichik yoʻldoshlar'], ['Quyosh-sinxron kuzatuv yoʻldoshlari', 'taxminan 700–800 km, har kuni bir xil mahalliy vaqtda oʻtadi']], e: 'Har bir balandlik qarshilik, qamrov, signal kechikishi va uchirish narxini muvozanatlaydi.', h: 'Ekipaj, teleskop, internet, xaritalash.' },
  },
  // 13
  {
    t: 'order', d: 1,
    en: { p: 'Put these from lowest to highest altitude.', items: ['The lowest lasting orbits (about 160 km)', 'The ISS (about 400 km)', 'The Hubble telescope (about 540 km)', 'The top of LEO (about 2000 km)'], e: 'Below about 160 km, drag brings a satellite down within hours or days.', h: 'Compare the heights.' },
    uz: { p: 'Bularni eng past balandlikdan eng yuqorisigacha tartiblang.', items: ['Eng past barqaror orbitalar (taxminan 160 km)', 'XKS (taxminan 400 km)', 'Xabbl teleskopi (taxminan 540 km)', 'PYO ning yuqori chegarasi (taxminan 2000 km)'], e: 'Taxminan 160 km dan pastda qarshilik yoʻldoshni bir necha soat yoki kunda tushirib yuboradi.', h: 'Balandliklarni solishtiring.' },
  },
  // 14
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes orbital decay. Which line is wrong?', lines: ['In low orbit there is still a trace of air', 'Air drag slowly lowers the orbit', 'As it sinks, the satellite moves more and more slowly', 'Eventually it re-enters the atmosphere and burns up'], e: 'A sinking satellite moves FASTER, because lower orbits need higher speeds.', h: 'Speed in a lower orbit?' },
    uz: { p: 'Oʻquvchi orbitaning pasayishini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Past orbitada hali ham ozgina havo bor', 'Havo qarshiligi orbitani asta-sekin pasaytiradi', 'Pasaygan sari yoʻldosh tobora sekinroq harakatlanadi', 'Oxir-oqibat u atmosferaga qaytib kirib yonib ketadi'], e: 'Pasayayotgan yoʻldosh TEZROQ harakatlanadi, chunki pastroq orbitalar kattaroq tezlik talab qiladi.', h: 'Pastroq orbitadagi tezlik?' },
  },
  // 15
  {
    t: 'fill', a: 15.6, u: '', d: 1, tol: 0.03,
    en: { p: 'Complete the sentence.', sen: 'With a period of about 92 minutes, the ISS goes round the Earth about ___ times a day.', e: '1440 minutes / 92 minutes ≈ 15.6.', h: 'Minutes in a day ÷ 92.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Taxminan 92 daqiqalik davr bilan XKS Yerni kuniga taxminan ___ marta aylanib chiqadi.', e: '1440 daqiqa / 92 daqiqa ≈ 15.6 ga teng.', h: 'Sutkadagi daqiqalar ÷ 92.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'At the height of the ISS, gravity is still nearly 90% as strong as at the Earth’s surface.', e: 'True. Astronauts float because they are in free fall around the Earth, not because gravity has gone.', h: 'Only 400 km higher.' },
    uz: { p: 'XKS balandligida gravitatsiya hali ham Yer sirtidagining qariyb 90% iga teng.', e: 'Toʻgʻri. Astronavtlar gravitatsiya yoʻqolgani uchun emas, Yer atrofida erkin tushishda boʻlgani uchun suzib yuradi.', h: 'Atigi 400 km yuqoriroq.' },
  },
  // 17
  {
    t: 'num', a: 8.68, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'What is g at the ISS’s orbit radius (6.77 × 10⁶ m)? (g = 9.8 × (6.37 × 10⁶ / 6.77 × 10⁶)²)', s: ['ratio = 6.37 / 6.77 ≈ 0.941', 'g = 9.8 × 0.941²', '≈ 8.68 m/s²'], e: 'This is exactly the centripetal acceleration the station needs: v² / r = 7686² / 6.77 × 10⁶ ≈ 8.7 m/s².', h: 'Inverse square of distance from the centre.' },
    uz: { p: 'XKS orbita radiusida (6.77 × 10⁶ m) g qancha? (g = 9.8 × (6.37 × 10⁶ / 6.77 × 10⁶)²)', s: ['nisbat = 6.37 / 6.77 ≈ 0.941', 'g = 9.8 × 0.941²', '≈ 8.68 m/s²'], e: 'Bu aynan stansiyaga kerakli markazga intilma tezlanish: v² / r = 7686² / 6.77 × 10⁶ ≈ 8.7 m/s².', h: 'Markazgacha masofa kvadratiga teskari.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are most Earth-observation satellites placed in LEO?', o: ['Being close gives sharper images, short signal delays and cheaper launches', 'They stay above one place all day', 'There is no gravity there', 'They are safe from all debris there'], e: 'The trade-off is that each satellite sees any one place only briefly.', h: 'Closer is clearer.' },
    uz: { p: 'Nima uchun aksariyat Yerni kuzatish yoʻldoshlari PYO ga joylashtiriladi?', o: ['Yaqinlik aniqroq tasvirlar, qisqa signal kechikishi va arzonroq uchirishni beradi', 'Ular kun boʻyi bir joy ustida qoladi', 'U yerda gravitatsiya yoʻq', 'U yerda ular har qanday chiqindidan xavfsiz'], e: 'Buning evaziga har bir yoʻldosh biror joyni faqat qisqa vaqt koʻradi.', h: 'Yaqinroq — aniqroq.' },
  },
  // 19
  {
    t: 'num', a: 0.00367, u: 's', d: 2, tol: 0.02,
    en: { p: 'A signal goes from the ground straight up to a satellite at 550 km and back. How long does it take? (c = 3.0 × 10⁸ m/s)', s: ['d = 2 × 5.5 × 10⁵ = 1.1 × 10⁶ m', 't = d / c = 1.1 × 10⁶ / 3.0 × 10⁸', '≈ 3.67 × 10⁻³ s'], e: 'Under 4 ms, compared with about 240 ms for a geostationary link — ideal for internet use.', h: 'Up and down at the speed of light.' },
    uz: { p: 'Signal yerdan 550 km dagi yoʻldoshgacha toʻgʻri yuqoriga borib qaytadi. Bu qancha vaqt oladi? (c = 3.0 × 10⁸ m/s)', s: ['d = 2 × 5.5 × 10⁵ = 1.1 × 10⁶ m', 't = d / c = 1.1 × 10⁶ / 3.0 × 10⁸', '≈ 3.67 × 10⁻³ s'], e: '4 ms dan kam, geostatsionar aloqadagi taxminan 240 ms ga nisbatan — internet uchun ideal.', h: 'Yorugʻlik tezligida yuqoriga va pastga.' },
  },
  // 20
  {
    t: 'num', a: 7686, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: in the orbit lab, a satellite at r = 6.77 × 10⁶ m completes 5 orbits in 27 670 s. Find its period and hence its speed. (v = 2πr / T)', s: ['T = 27 670 / 5 = 5534 s', 'v = 2π × 6.77 × 10⁶ / 5534', '≈ 7686 m/s'], e: 'Timing several orbits gives a more precise period, and the speed agrees with v = √(GM / r).', h: 'Find T first.' },
    uz: { p: 'Amaliy: orbita laboratoriyasida r = 6.77 × 10⁶ m dagi yoʻldosh 27 670 s da 5 ta aylanish bajaradi. Uning davrini va shundan tezligini toping. (v = 2πr / T)', s: ['T = 27 670 / 5 = 5534 s', 'v = 2π × 6.77 × 10⁶ / 5534', '≈ 7686 m/s'], e: 'Bir nechta aylanishni vaqtlash aniqroq davr beradi va tezlik v = √(GM / r) bilan mos keladi.', h: 'Avval T ni toping.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in the orbit lab you add a small drag force. What happens to the orbit and its period over many orbits?', o: ['The orbit slowly shrinks and the period gets shorter', 'The orbit grows and the period gets longer', 'Nothing changes', 'The satellite immediately falls straight down'], e: 'A smaller orbit is quicker to go round — another sign that lower orbits are faster.', h: 'Lower orbit, shorter year.' },
    uz: { p: 'Amaliy: orbita laboratoriyasida kichik qarshilik kuchini qoʻshasiz. Koʻp aylanishlar davomida orbita va uning davri bilan nima boʻladi?', o: ['Orbita asta-sekin kichrayadi va davr qisqaradi', 'Orbita kattalashadi va davr uzayadi', 'Hech narsa oʻzgarmaydi', 'Yoʻldosh darhol toʻgʻri pastga tushadi'], e: 'Kichikroq orbitani aylanib chiqish tezroq — pastroq orbitalar tezroq ekanining yana bir belgisi.', h: 'Pastroq orbita — qisqaroq “yil”.' },
  },
  // 22
  {
    t: 'num', a: 2257, u: 'km', d: 3, tol: 0.02,
    en: { p: 'From the ISS at h = 400 km, how far away is the horizon? (d ≈ √(2Rh), R = 6.37 × 10⁶ m)', s: ['d ≈ √(2 R h) = √(2 × 6.37 × 10⁶ × 4.0 × 10⁵)', '≈ 2.257 × 10⁶ m', '≈ 2257 km'], e: 'Astronauts can see over two thousand kilometres in every direction.', h: 'Use metres, then convert.' },
    uz: { p: 'h = 400 km dagi XKS dan ufq qanchalik uzoqda? (d ≈ √(2Rh), R = 6.37 × 10⁶ m)', s: ['d ≈ √(2 R h) = √(2 × 6.37 × 10⁶ × 4.0 × 10⁵)', '≈ 2.257 × 10⁶ m', '≈ 2257 km'], e: 'Astronavtlar har tomonga ikki ming kilometrdan ortiq masofani koʻra oladi.', h: 'Metrlarda hisoblang, soʻng aylantiring.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A satellite at 200 km re-enters within days or weeks, but one at 800 km can stay up for decades.', e: 'True. Air density falls very steeply with height, so a few hundred kilometres make an enormous difference.', h: 'Density drops fast with height.' },
    uz: { p: '200 km dagi yoʻldosh bir necha kun yoki haftada atmosferaga qaytib kiradi, 800 km dagisi esa oʻn yillab qolishi mumkin.', e: 'Toʻgʻri. Havo zichligi balandlik bilan juda keskin kamayadi, shuning uchun bir necha yuz kilometr ulkan farq qiladi.', h: 'Zichlik balandlik bilan tez tushadi.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do many internet constellations fly at about 550 km rather than higher?', o: ['The signal delay is short, and if a satellite fails, drag brings it down within a few years instead of leaving long-lived debris', 'Higher orbits are impossible to reach', 'Gravity is stronger at 550 km', 'Radio waves cannot travel further'], e: 'Choosing a self-cleaning height is part of designing a responsible constellation.', h: 'Think about failed satellites.' },
    uz: { p: 'Nima uchun koʻplab internet turkumlari balandroqda emas, taxminan 550 km da uchadi?', o: ['Signal kechikishi qisqa, yoʻldosh ishdan chiqsa esa qarshilik uni uzoq yashovchi chiqindi qoldirish oʻrniga bir necha yilda tushiradi', 'Balandroq orbitalarga yetib boʻlmaydi', '550 km da gravitatsiya kuchliroq', 'Radio toʻlqinlar uzoqroqqa tarqala olmaydi'], e: 'Oʻz-oʻzini tozalaydigan balandlikni tanlash masʼuliyatli turkumni loyihalashning bir qismi.', h: 'Ishdan chiqqan yoʻldoshlar haqida oʻylang.' },
  },
  // 25
  {
    t: 'num', a: 2.96e7, u: 'J', d: 2, tol: 0.02,
    en: { p: 'How much kinetic energy does each kilogram of a satellite have at 7700 m/s?', s: ['Eₖ = ½ m v²', '= 0.5 × 1 × 7700²', '≈ 2.96 × 10⁷ J'], e: 'About ten times the chemical energy in a kilogram of TNT — which is why re-entry produces such heat.', h: 'Use ½mv² with m = 1 kg.' },
    uz: { p: '7700 m/s tezlikda yoʻldoshning har bir kilogrammi qancha kinetik energiyaga ega?', s: ['Eₖ = ½ m v²', '= 0.5 × 1 × 7700²', '≈ 2.96 × 10⁷ J'], e: 'Bir kilogramm trotildagi kimyoviy energiyadan taxminan oʻn baravar koʻp — shuning uchun atmosferaga qaytishda shunchalik issiqlik hosil boʻladi.', h: 'm = 1 kg bilan ½mv² dan foydalaning.' },
  },
  // 26
  {
    t: 'num', a: 100.5, u: 'min', d: 3, tol: 0.02,
    en: { p: 'What is the orbital period at 800 km (r = 7.17 × 10⁶ m)? (T = 2π √(r³ / GM), GM = 4.0 × 10¹⁴ m³/s²)', s: ['T = 2π √((7.17 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 6031 s', '≈ 100.5 min'], e: 'Just over 100 minutes: about 14 orbits a day.', h: 'Then convert seconds to minutes.' },
    uz: { p: '800 km da (r = 7.17 × 10⁶ m) aylanish davri qancha? (T = 2π √(r³ / GM), GM = 4.0 × 10¹⁴ m³/s²)', s: ['T = 2π √((7.17 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 6031 s', '≈ 100.5 min'], e: '100 daqiqadan biroz koʻp: kuniga taxminan 14 ta aylanish.', h: 'Soʻng soniyalarni daqiqalarga aylantiring.' },
  },
]);

export const xLeo: Lesson = {
  id: 'x-leo',
  title: 'Low Earth Orbit',
  tagline: 'Life in the thin air just above the atmosphere',
  level: 2,
  hook: 'The International Space Station is so close that you can see it from your garden as a bright, fast-moving star. But at 400 km it still brushes the top of the atmosphere — and that whisper of air slowly pulls it down.',
  teaser: 'Next time: borrowing a planet’s speed to fling spacecraft across the solar system.',
  concepts: [
    { heading: 'Close and fast', body: '**Low Earth orbit** runs from about 160 km to 2000 km up. Orbits there need about **7.5–7.8 km/s** and take **90–120 minutes**: v = √(GM / r). Gravity is still about 90% of its surface value — astronauts float because they are in free fall.' },
    { heading: 'Orbital decay', body: 'A trace of air remains. **Drag F = ½ρv²C_D A** is tiny but never stops, so orbits slowly sink. Strangely, a sinking satellite **speeds up**, because lower orbits are faster. Solar activity swells the atmosphere and speeds decay.' },
    { heading: 'Keeping height', body: 'Stations such as the ISS need regular **reboosts**. Low orbits clear themselves of dead satellites within years; above about 800 km, debris can last for decades or centuries.' },
    { heading: 'Why LEO', body: 'Being close gives **sharp images**, **short signal delays** (milliseconds) and cheaper launches. Each satellite sees a place only briefly, so many are used together, and the **ground track** shifts about 23° each orbit.' },
  ],
  formulas: [
    {
      name: 'Drag in a low orbit',
      expr: 'F = ½ ρ v² C_D A',
      vars: [
        { sym: 'F', meaning: 'drag force', unit: 'N' },
        { sym: 'ρ', meaning: 'air density at orbital height', unit: 'kg/m³' },
        { sym: 'v', meaning: 'orbital speed', unit: 'm/s' },
        { sym: 'C_D', meaning: 'drag coefficient (about 2 for satellites)', unit: '—' },
        { sym: 'A', meaning: 'frontal area', unit: 'm²' },
      ],
      note: 'Orbital speed v = √(GM / r), with GM = 4.0 × 10¹⁴ m³/s² for the Earth. At 400 km, ρ ≈ 3 × 10⁻¹² kg/m³.',
    },
  ],
  visual: { kind: 'orbit', caption: 'Lower the orbit and the satellite must go faster to keep missing the Earth. A slight drag makes it spiral slowly inwards — and speed up.' },
  worked: {
    title: 'Drag on the space station',
    steps: ['ρ ≈ 3 × 10⁻¹² kg/m³, v = 7700 m/s, C_D = 2.2, A = 1000 m²', 'F = ½ρv²C_D A ≈ 0.196 N', 'a = F / m = 0.196 / 420 000 ≈ 4.7 × 10⁻⁷ m/s²', 'A 420 s burn at 2000 N gives Δv = 2 m/s to make up the losses'],
  },
  objectives: ['Calculate orbital speed, period and ground-track shift in LEO', 'Explain orbital decay and why a decaying satellite speeds up', 'Describe the uses and limits of low Earth orbit'],
  realWorld: 'The Skylab space station re-entered in 1979 years earlier than planned, because high solar activity thickened the upper atmosphere and increased its drag.',
  questions: leoQs.questions,
  review: ['LEO: about 160–2000 km; 7.5–7.8 km/s; 90–120 min.', 'Drag F = ½ρv²C_D A slowly lowers orbits; satellites speed up as they sink.', 'Space stations need reboosts; solar activity speeds decay.', 'LEO gives sharp images and short delays; ground track shifts each orbit.'],
};

export const xLeoUz: LessonPack = {
  c: [
    ['Yaqin va tez', '**Past Yer orbitasi** taxminan 160 km dan 2000 km gacha balandlikda. U yerdagi orbitalar taxminan **7.5–7.8 km/s** tezlik talab qiladi va **90–120 daqiqa** davom etadi: v = √(GM / r). Gravitatsiya hali ham sirtdagi qiymatining taxminan 90% i — astronavtlar erkin tushishda boʻlgani uchun suzib yuradi.'],
    ['Orbitaning pasayishi', 'Ozgina havo qoladi. **Qarshilik F = ½ρv²C_D A** juda kichik, lekin hech qachon toʻxtamaydi, shuning uchun orbitalar asta-sekin pasayadi. Gʻalati, lekin pasayayotgan yoʻldosh **tezlashadi**, chunki pastroq orbitalar tezroq. Quyosh faolligi atmosferani shishirib, pasayishni tezlashtiradi.'],
    ['Balandlikni saqlash', 'XKS kabi stansiyalar muntazam **koʻtarishlarni** talab qiladi. Past orbitalar ishlamaydigan yoʻldoshlardan bir necha yilda oʻz-oʻzidan tozalanadi; taxminan 800 km dan yuqorida chiqindilar oʻn yillab yoki asrlab qolishi mumkin.'],
    ['Nima uchun PYO', 'Yaqinlik **aniq tasvirlar**, **qisqa signal kechikishlari** (millisoniyalar) va arzonroq uchirishni beradi. Har bir yoʻldosh biror joyni faqat qisqa vaqt koʻradi, shuning uchun koʻplari birga ishlatiladi, **yer izi** esa har aylanishda taxminan 23° siljiydi.'],
  ],
  f: [{ n: 'Past orbitadagi qarshilik', v: ['qarshilik kuchi', 'orbital balandlikdagi havo zichligi', 'orbital tezlik', 'qarshilik koeffitsiyenti (yoʻldoshlar uchun taxminan 2)', 'old yuza'], note: 'Orbital tezlik v = √(GM / r), Yer uchun GM = 4.0 × 10¹⁴ m³/s². 400 km da ρ ≈ 3 × 10⁻¹² kg/m³.' }],
  cap: 'Orbitani pasaytiring — Yerni “oʻtkazib yuborishda” davom etish uchun yoʻldosh tezroq harakatlanishi kerak. Ozgina qarshilik uni asta-sekin ichkariga spiral boʻylab tushiradi — va tezlashtiradi.',
  w: { t: 'Kosmik stansiyadagi qarshilik', s: ['ρ ≈ 3 × 10⁻¹² kg/m³, v = 7700 m/s, C_D = 2.2, A = 1000 m²', 'F = ½ρv²C_D A ≈ 0.196 N', 'a = F / m = 0.196 / 420 000 ≈ 4.7 × 10⁻⁷ m/s²', '2000 N da 420 s ishlash yoʻqotishlarni toʻldirish uchun Δv = 2 m/s beradi'] },
  obj: ['PYO da orbital tezlik, davr va yer izi siljishini hisoblash', 'Orbitaning pasayishini va pasayayotgan yoʻldosh nima uchun tezlashishini tushuntirish', 'Past Yer orbitasining qoʻllanishi va cheklovlarini tasvirlash'],
  rw: 'Skylab kosmik stansiyasi 1979 yilda rejalashtirilganidan bir necha yil oldin atmosferaga qaytib kirgan, chunki yuqori quyosh faolligi yuqori atmosferani zichlashtirib, uning qarshiligini oshirgan.',
  r: ['PYO: taxminan 160–2000 km; 7.5–7.8 km/s; 90–120 daqiqa.', 'Qarshilik F = ½ρv²C_D A orbitalarni asta-sekin pasaytiradi; yoʻldoshlar pasaygan sari tezlashadi.', 'Kosmik stansiyalarga koʻtarishlar kerak; quyosh faolligi pasayishni tezlashtiradi.', 'PYO aniq tasvirlar va qisqa kechikishlar beradi; yer izi har aylanishda siljiydi.'],
  hk: 'Xalqaro kosmik stansiya shunchalik yaqinki, uni bogʻingizdan yorqin, tez harakatlanayotgan yulduz sifatida koʻrishingiz mumkin. Lekin 400 km da u hali ham atmosferaning yuqori qismiga tegib oʻtadi — va bu havoning shivirlashi uni asta-sekin pastga tortadi.',
  tz: 'Keyingi safar: kosmik kemalarni Quyosh tizimi boʻylab otib yuborish uchun sayyora tezligidan “qarz olish”.',
  q: leoQs.uz,
};

// ─────────────────────────────── Gravity Assists ───────────────────────────────

const gaQs = bank('x-gravity-assist', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a gravity assist?', o: ['A spacecraft flies close to a moving planet and uses its gravity to change speed and direction without using fuel', 'Firing the engines while passing a planet', 'Landing on a planet to refuel', 'Using solar sails near a planet'], e: 'Also called a slingshot, it has sent spacecraft to every outer planet.', h: 'A free change of velocity.' },
    uz: { p: 'Gravitatsion manevr nima?', o: ['Kosmik kema harakatlanayotgan sayyoraga yaqin uchib, yoqilgʻi sarflamasdan uning gravitatsiyasi yordamida tezligi va yoʻnalishini oʻzgartiradi', 'Sayyora yonidan oʻtayotganda dvigatellarni ishga tushirish', 'Yoqilgʻi olish uchun sayyoraga qoʻnish', 'Sayyora yaqinida quyosh yelkanlaridan foydalanish'], e: 'Uni “prashcha” (rogatka) usuli ham deyishadi; u kosmik kemalarni barcha tashqi sayyoralarga yuborgan.', h: 'Tezlikning bepul oʻzgarishi.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Measured relative to the planet, the spacecraft leaves with the same speed it arrived with — only its direction changes.', e: 'True. In the planet’s frame the flyby is like a perfectly elastic bounce. The gain appears only in the Sun’s frame.', h: 'An elastic encounter.' },
    uz: { p: 'Sayyoraga nisbatan oʻlchanganda kosmik kema kelgan tezligi bilan ketadi — faqat yoʻnalishi oʻzgaradi.', e: 'Toʻgʻri. Sayyora sanoq sistemasida yonidan oʻtish mukammal elastik qaytishga oʻxshaydi. Tezlik ortishi faqat Quyosh sanoq sistemasida koʻrinadi.', h: 'Elastik uchrashuv.' },
  },
  // 3
  {
    t: 'num', a: 36, u: 'km/s', d: 2,
    en: { p: 'In an idealised head-on encounter, a probe moving at 10 km/s meets Jupiter, which moves towards it at 13 km/s, and is turned right round. What is its speed afterwards, relative to the Sun? (v_out ≈ v_in + 2U)', s: ['v_out ≈ v_in + 2U', '= 10 + 2 × 13', '= 36 km/s'], e: 'Like a ball bouncing off an approaching bat, it gains twice the planet’s speed. Real flybys turn the path less and gain less.', h: 'Add twice the planet’s speed.' },
    uz: { p: 'Ideallashtirilgan roʻparama-roʻpara uchrashuvda 10 km/s tezlikdagi zond unga qarab 13 km/s tezlikda harakatlanayotgan Yupiter bilan uchrashadi va butunlay orqaga buriladi. Keyin uning Quyoshga nisbatan tezligi qancha? (v_out ≈ v_in + 2U)', s: ['v_out ≈ v_in + 2U', '= 10 + 2 × 13', '= 36 km/s'], e: 'Yaqinlashayotgan raketkadan qaytgan toʻp kabi u sayyora tezligining ikki baravarini oladi. Haqiqiy oʻtishlar yoʻlni kamroq buradi va kamroq tezlik beradi.', h: 'Sayyora tezligining ikki baravarini qoʻshing.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where does the spacecraft’s extra energy come from in a gravity assist?', o: ['From the planet’s orbital motion — the planet slows down by an immeasurably tiny amount', 'From burning extra fuel', 'From the Sun’s light', 'From nowhere: energy is created'], e: 'Energy and momentum are both conserved; the planet is so massive that its change is far too small to measure.', h: 'Conservation of energy and momentum.' },
    uz: { p: 'Gravitatsion manevrda kosmik kemaning qoʻshimcha energiyasi qayerdan keladi?', o: ['Sayyoraning orbital harakatidan — sayyora oʻlchab boʻlmaydigan darajada ozgina sekinlashadi', 'Qoʻshimcha yoqilgʻi yoqishdan', 'Quyosh nuridan', 'Hech qayerdan: energiya yaratiladi'], e: 'Energiya ham, impuls ham saqlanadi; sayyora shunchalik massivki, uning oʻzgarishi oʻlchash uchun juda kichik.', h: 'Energiya va impulsning saqlanishi.' },
  },
  // 5
  {
    t: 'num', a: 1.09e-20, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'An 800 kg probe gains 26 000 m/s from Jupiter (mass 1.9 × 10²⁷ kg). By how much does Jupiter’s speed change? (momentum is conserved)', s: ['Δp = 800 × 26 000 = 2.08 × 10⁷ kg m/s', 'Δv_J = Δp / M = 2.08 × 10⁷ / 1.9 × 10²⁷', '≈ 1.09 × 10⁻²⁰ m/s'], e: 'Far smaller than the width of an atom per century — completely unmeasurable.', h: 'Same momentum, enormous mass.' },
    uz: { p: '800 kg li zond Yupiterdan (massasi 1.9 × 10²⁷ kg) 26 000 m/s tezlik oladi. Yupiter tezligi qanchaga oʻzgaradi? (impuls saqlanadi)', s: ['Δp = 800 × 26 000 = 2.08 × 10⁷ kg m/s', 'Δv_Yu = Δp / M = 2.08 × 10⁷ / 1.9 × 10²⁷', '≈ 1.09 × 10⁻²⁰ m/s'], e: 'Asrda atom kengligidan ham ancha kichik — mutlaqo oʻlchab boʻlmaydi.', h: 'Impuls bir xil, massa ulkan.' },
  },
  // 6
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of the “bat and ball” picture of a gravity assist.', pairs: [['A ball hitting an approaching bat', 'bounces back faster than it came'], ['The planet', 'plays the part of the moving bat'], ['The spacecraft', 'plays the part of the ball'], ['The Sun’s frame', 'where the gain in speed is seen']], e: 'Relative to the bat the ball’s speed is unchanged; relative to the ground it has gained twice the bat’s speed.', h: 'Bat, ball, ground.' },
    uz: { p: 'Gravitatsion manevrning “raketka va toʻp” tasviridagi har bir qismni moslang.', pairs: [['Yaqinlashayotgan raketkaga urilgan toʻp', 'kelganidan tezroq qaytadi'], ['Sayyora', 'harakatlanayotgan raketka rolini oʻynaydi'], ['Kosmik kema', 'toʻp rolini oʻynaydi'], ['Quyosh sanoq sistemasi', 'tezlik ortishi koʻrinadigan joy']], e: 'Raketkaga nisbatan toʻp tezligi oʻzgarmaydi; yerga nisbatan esa u raketka tezligining ikki baravarini olgan.', h: 'Raketka, toʻp, yer.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A gravity assist can also be used to slow a spacecraft down.', e: 'True. Passing in front of the planet instead of behind it takes energy from the spacecraft — useful for reaching Mercury.', h: 'Which side of the planet?' },
    uz: { p: 'Gravitatsion manevrdan kosmik kemani sekinlashtirish uchun ham foydalanish mumkin.', e: 'Toʻgʻri. Sayyoraning orqasidan emas, oldidan oʻtish kosmik kemadan energiya oladi — bu Merkuriyga yetishda foydali.', h: 'Sayyoraning qaysi tomoni?' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How did Voyager 2 manage to visit all four giant planets?', o: ['A rare line-up let it use gravity assists at Jupiter, Saturn and Uranus to reach the next planet each time', 'It carried enough fuel to fly directly to each one', 'It was refuelled at each planet', 'It used solar sails'], e: 'Such a line-up happens only about every 175 years.', h: 'One planet flings it to the next.' },
    uz: { p: 'Voyager 2 qanday qilib toʻrtala gigant sayyoraga tashrif buyura oldi?', o: ['Kamdan-kam uchraydigan sayyoralar joylashuvi unga har safar keyingi sayyoraga yetish uchun Yupiter, Saturn va Uranda gravitatsion manevrlardan foydalanish imkonini berdi', 'U har biriga toʻgʻri uchish uchun yetarli yoqilgʻi olib ketgan', 'U har bir sayyorada yoqilgʻi bilan toʻldirilgan', 'U quyosh yelkanlaridan foydalangan'], e: 'Bunday joylashuv taxminan har 175 yilda bir marta sodir boʻladi.', h: 'Bir sayyora uni keyingisiga otib yuboradi.' },
  },
  // 9
  {
    t: 'num', a: 80, u: 'm/s', d: 1,
    en: { p: 'A ball moving at 20 m/s hits a very heavy bat moving towards it at 30 m/s, in a perfectly elastic collision. How fast does the ball leave? (v_out = v_in + 2U)', s: ['v_out = v_in + 2U', '= 20 + 2 × 30', '= 80 m/s'], e: 'This is exactly the physics of a head-on gravity assist.', h: 'Same rule as the planet.' },
    uz: { p: '20 m/s tezlikdagi toʻp unga qarab 30 m/s tezlikda harakatlanayotgan juda ogʻir raketkaga mukammal elastik toʻqnashuvda uriladi. Toʻp qanday tezlikda qaytadi? (v_out = v_in + 2U)', s: ['v_out = v_in + 2U', '= 20 + 2 × 30', '= 80 m/s'], e: 'Bu aynan roʻparama-roʻpara gravitatsion manevr fizikasi.', h: 'Sayyoradagi bilan bir xil qoida.' },
  },
  // 10
  {
    t: 'order', d: 1,
    en: { p: 'Put Voyager 2’s planetary encounters in order.', items: ['Jupiter flyby (1979)', 'Saturn flyby (1981)', 'Uranus flyby (1986)', 'Neptune flyby (1989)'], e: 'Each flyby bent its path towards the next planet.', h: 'Follow the years.' },
    uz: { p: 'Voyager 2 ning sayyoralar bilan uchrashuvlarini tartiblang.', items: ['Yupiter yonidan oʻtish (1979)', 'Saturn yonidan oʻtish (1981)', 'Uran yonidan oʻtish (1986)', 'Neptun yonidan oʻtish (1989)'], e: 'Har bir oʻtish uning yoʻlini keyingi sayyoraga qarab burgan.', h: 'Yillarga qarang.' },
  },
  // 11
  {
    t: 'num', a: 28, u: '', d: 3, tol: 0.02,
    en: { p: 'Without assists, a mission would need an extra Δv of 10 km/s from an engine with vₑ = 3000 m/s. What mass ratio would that need? (m₀ / m₁ = e^(Δv / vₑ))', s: ['m₀ / m₁ = e^(10 000 / 3000)', '= e^3.33', '≈ 28'], e: 'A mass ratio of 28 is impractical — gravity assists make such missions possible.', h: 'The rocket equation, rearranged.' },
    uz: { p: 'Manevrlarsiz missiyaga vₑ = 3000 m/s li dvigateldan qoʻshimcha 10 km/s Δv kerak boʻlardi. Buning uchun qanday massalar nisbati kerak? (m₀ / m₁ = e^(Δv / vₑ))', s: ['m₀ / m₁ = e^(10 000 / 3000)', '= e^3.33', '≈ 28'], e: '28 massalar nisbati amalda imkonsiz — gravitatsion manevrlar bunday missiyalarni mumkin qiladi.', h: 'Raketa tenglamasini ifodalang.' },
  },
  // 12
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains gravity assists. Which line is wrong?', lines: ['A gravity assist uses a planet’s gravity to change a spacecraft’s path', 'Relative to the planet, the speed is the same before and after', 'Relative to the Sun, the speed can increase', 'The spacecraft gains energy from nowhere, so energy is not conserved'], e: 'Energy IS conserved: the spacecraft’s gain is matched by a tiny loss of the planet’s orbital energy.', h: 'Energy always balances.' },
    uz: { p: 'Oʻquvchi gravitatsion manevrlarni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Gravitatsion manevr kosmik kema yoʻlini oʻzgartirish uchun sayyora gravitatsiyasidan foydalanadi', 'Sayyoraga nisbatan tezlik oldin va keyin bir xil', 'Quyoshga nisbatan tezlik ortishi mumkin', 'Kosmik kema energiyani hech qayerdan oladi, shuning uchun energiya saqlanmaydi'], e: 'Energiya SAQLANADI: kosmik kemaning ortishi sayyora orbital energiyasining kichkina yoʻqotilishi bilan muvozanatlanadi.', h: 'Energiya doimo muvozanatlashadi.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In the idealised head-on case, a spacecraft can gain up to ___ times the planet’s orbital speed.', e: 'v_out = v_in + 2U: the gain is at most twice the planet’s speed.', h: 'Bat and ball.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ideallashtirilgan roʻparama-roʻpara holatda kosmik kema sayyora orbital tezligining ___ baravarigacha tezlik olishi mumkin.', e: 'v_out = v_in + 2U: ortish koʻpi bilan sayyora tezligining ikki baravari.', h: 'Raketka va toʻp.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The Galileo probe flew past Venus once and Earth twice before heading to Jupiter. Why such a roundabout route?', o: ['Its launch rocket was not powerful enough to send it straight to Jupiter; the flybys added the speed it needed', 'It needed photographs of Venus first', 'It was lost and had to find its way', 'Jupiter was on the other side of the Sun'], e: 'A longer path through the inner solar system replaced a much bigger rocket.', h: 'Free speed from planets.' },
    uz: { p: 'Galileo zondi Yupiterga yoʻl olishdan oldin bir marta Venera va ikki marta Yer yonidan uchib oʻtgan. Nima uchun bunday aylanma yoʻl?', o: ['Uning uchirish raketasi uni toʻgʻri Yupiterga yuborish uchun yetarlicha kuchli emas edi; oʻtishlar kerakli tezlikni qoʻshdi', 'Unga avval Venera suratlari kerak edi', 'U adashib, yoʻl topishi kerak edi', 'Yupiter Quyoshning narigi tomonida edi'], e: 'Ichki Quyosh tizimi orqali uzunroq yoʻl ancha katta raketaning oʻrnini bosdi.', h: 'Sayyoralardan bepul tezlik.' },
  },
  // 15
  {
    t: 'num', a: 13.1, u: 'km/s', d: 2, tol: 0.02,
    en: { p: 'Jupiter orbits at r = 7.78 × 10¹¹ m with a period of 3.74 × 10⁸ s. What is its orbital speed in km/s? (v = 2πr / T)', s: ['v = 2π r / T', '= 2π × 7.78 × 10¹¹ / 3.74 × 10⁸', '≈ 13.1 km/s'], e: 'This is the speed Jupiter can lend to a passing spacecraft.', h: 'Circumference over period.' },
    uz: { p: 'Yupiter r = 7.78 × 10¹¹ m da 3.74 × 10⁸ s davr bilan aylanadi. Uning orbital tezligi necha km/s? (v = 2πr / T)', s: ['v = 2π r / T', '= 2π × 7.78 × 10¹¹ / 3.74 × 10⁸', '≈ 13.1 km/s'], e: 'Bu Yupiter yonidan oʻtayotgan kosmik kemaga “qarz bera oladigan” tezlik.', h: 'Aylana uzunligini davrga boʻling.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A more massive planet, passed more closely, can bend a spacecraft’s path more sharply and so give a bigger change in velocity.', e: 'True. Stronger gravity turns the spacecraft through a larger angle, up to the limit of turning it right round.', h: 'A bigger turn, a bigger change.' },
    uz: { p: 'Massivroq sayyora, unga yaqinroq oʻtilganda, kosmik kema yoʻlini keskinroq egib, tezlikni koʻproq oʻzgartirishi mumkin.', e: 'Toʻgʻri. Kuchliroq gravitatsiya kosmik kemani kattaroq burchakka buradi, butunlay orqaga burish chegarasigacha.', h: 'Kattaroq burilish — kattaroq oʻzgarish.' },
  },
  // 17
  {
    t: 'num', a: 35, u: 'km/s', d: 3,
    en: { p: 'A planet moves at (30, 0) km/s around the Sun. A probe approaches it at (0, −5) km/s relative to the planet and leaves at (5, 0) km/s relative to the planet. What is its speed afterwards, relative to the Sun?', s: ['Sun frame: add the planet’s velocity (30, 0) km/s', 'out = (30 + 5, 0 + 0) = (35, 0) km/s', 'speed = 35 km/s'], e: 'The speed relative to the planet stayed at 5 km/s, but the direction change raised the Sun-frame speed.', h: 'Add the planet’s velocity as a vector.' },
    uz: { p: 'Sayyora Quyosh atrofida (30, 0) km/s tezlikda harakatlanadi. Zond unga sayyoraga nisbatan (0, −5) km/s tezlikda yaqinlashib, sayyoraga nisbatan (5, 0) km/s tezlikda ketadi. Keyin uning Quyoshga nisbatan tezligi qancha?', s: ['Quyosh sistemasi: sayyora tezligi (30, 0) km/s ni qoʻshing', 'chiqish = (30 + 5, 0 + 0) = (35, 0) km/s', 'tezlik = 35 km/s'], e: 'Sayyoraga nisbatan tezlik 5 km/s ligicha qoldi, lekin yoʻnalish oʻzgarishi Quyosh sistemasidagi tezlikni oshirdi.', h: 'Sayyora tezligini vektor sifatida qoʻshing.' },
  },
  // 18
  {
    t: 'num', a: 30.4, u: 'km/s', d: 3, tol: 0.02,
    en: { p: 'In the same flyby, what was the probe’s speed relative to the Sun on arrival? (in = (30, −5) km/s)', s: ['speed = √(30² + 5²)', '= √925', '≈ 30.4 km/s'], e: 'So the flyby raised the Sun-frame speed from 30.4 to 35 km/s, without fuel.', h: 'Pythagoras.' },
    uz: { p: 'Xuddi shu oʻtishda zondning kelishdagi Quyoshga nisbatan tezligi qancha edi? (kirish = (30, −5) km/s)', s: ['tezlik = √(30² + 5²)', '= √925', '≈ 30.4 km/s'], e: 'Demak oʻtish Quyosh sistemasidagi tezlikni yoqilgʻisiz 30.4 dan 35 km/s gacha oshirdi.', h: 'Pifagor.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do mission planners aim to pass close to the planet during a gravity assist?', o: ['A closer pass bends the path more, giving a larger change in velocity', 'Closer passes avoid the planet’s gravity', 'They want to collect samples of its air', 'Distance makes no difference'], e: 'They must still stay clear of the atmosphere, rings and radiation belts.', h: 'Stronger gravity close in.' },
    uz: { p: 'Nima uchun missiya rejalashtiruvchilari gravitatsion manevrda sayyoraga yaqin oʻtishni maqsad qiladi?', o: ['Yaqinroq oʻtish yoʻlni koʻproq egib, tezlikning kattaroq oʻzgarishini beradi', 'Yaqinroq oʻtish sayyora gravitatsiyasidan qochadi', 'Ular uning havosidan namuna olmoqchi', 'Masofa farq qilmaydi'], e: 'Lekin ular atmosfera, halqalar va radiatsiya kamarlaridan uzoqda qolishi kerak.', h: 'Yaqinda gravitatsiya kuchliroq.' },
  },
  // 20
  {
    t: 'num', a: 0.9, u: 'm/s', d: 2, practical: true,
    en: { p: 'Practical: in the collisions lab, a light trolley moving at 0.50 m/s hits a much heavier trolley moving towards it at 0.20 m/s. The collision is elastic. Predict the light trolley’s speed afterwards. (v_out ≈ v_in + 2U)', s: ['v_out ≈ v_in + 2U', '= 0.50 + 2 × 0.20', '= 0.9 m/s'], e: 'A bench-top “gravity assist”: the light trolley gains twice the heavy trolley’s speed.', h: 'Same rule, trolleys instead of planets.' },
    uz: { p: 'Amaliy: toʻqnashuvlar laboratoriyasida 0.50 m/s tezlikdagi yengil aravacha unga qarab 0.20 m/s tezlikda harakatlanayotgan ancha ogʻir aravachaga uriladi. Toʻqnashuv elastik. Keyin yengil aravacha tezligini bashorat qiling. (v_out ≈ v_in + 2U)', s: ['v_out ≈ v_in + 2U', '= 0.50 + 2 × 0.20', '= 0.9 m/s'], e: 'Stol ustidagi “gravitatsion manevr”: yengil aravacha ogʻir aravacha tezligining ikki baravarini oladi.', h: 'Xuddi shu qoida, sayyoralar oʻrniga aravachalar.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: in that experiment, why does the heavy trolley’s speed hardly change?', o: ['Its mass is so large that the same change in momentum gives it only a tiny change in velocity', 'It is held still by friction', 'Heavy objects cannot gain momentum', 'The light trolley carries no momentum'], e: 'Just as Jupiter barely notices a passing probe.', h: 'Δv = Δp / m.' },
    uz: { p: 'Amaliy: oʻsha tajribada nima uchun ogʻir aravacha tezligi deyarli oʻzgarmaydi?', o: ['Uning massasi shunchalik kattaki, bir xil impuls oʻzgarishi unga tezlikning juda kichik oʻzgarishini beradi', 'Uni ishqalanish ushlab turadi', 'Ogʻir jismlar impuls ola olmaydi', 'Yengil aravacha impuls tashimaydi'], e: 'Xuddi Yupiter oʻtib ketayotgan zondni deyarli sezmagani kabi.', h: 'Δv = Δp / m.' },
  },
  // 22
  {
    t: 'num', a: 4.78e11, u: 'J', d: 3, tol: 0.02,
    en: { p: 'How much kinetic energy does an 800 kg probe gain going from 10 km/s to 36 km/s?', s: ['ΔEₖ = ½ m (v₂² − v₁²)', '= 0.5 × 800 × (36 000² − 10 000²)', '≈ 4.78 × 10¹¹ J'], e: 'Giving the probe this energy with rockets would need many tonnes of propellant.', h: 'Difference of the two kinetic energies.' },
    uz: { p: '800 kg li zond 10 km/s dan 36 km/s gacha tezlashganda qancha kinetik energiya oladi?', s: ['ΔEₖ = ½ m (v₂² − v₁²)', '= 0.5 × 800 × (36 000² − 10 000²)', '≈ 4.78 × 10¹¹ J'], e: 'Zondga bu energiyani raketalar bilan berish koʻp tonna yoqilgʻi talab qilardi.', h: 'Ikki kinetik energiya farqi.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'NASA’s New Horizons used a gravity assist at Jupiter to reach Pluto years sooner.', e: 'True. The 2007 flyby added about 4 km/s and cut roughly three years from the journey.', h: 'Jupiter as a slingshot.' },
    uz: { p: 'NASA ning New Horizons zondi Plutonga yillar oldinroq yetish uchun Yupiterda gravitatsion manevrdan foydalangan.', e: 'Toʻgʻri. 2007 yilgi oʻtish taxminan 4 km/s qoʻshib, sayohatdan qariyb uch yilni qisqartirgan.', h: 'Yupiter prashcha sifatida.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why can’t a spacecraft get a gravity assist from the Sun itself to speed up relative to the Sun?', o: ['The Sun is the reference frame: relative to it, the spacecraft leaves a flyby with the same speed it arrived with', 'The Sun is too hot to fly near', 'The Sun has no gravity', 'The Sun moves too slowly'], e: 'A gravity assist borrows the motion of the body you fly past; you cannot borrow motion from your own frame of reference.', h: 'Speed is unchanged relative to the body you pass.' },
    uz: { p: 'Nima uchun kosmik kema Quyoshga nisbatan tezlashish uchun Quyoshning oʻzidan gravitatsion manevr ola olmaydi?', o: ['Quyosh — sanoq sistemasi: unga nisbatan kosmik kema oʻtishdan kelgan tezligi bilan ketadi', 'Quyosh yaqinida uchish uchun juda issiq', 'Quyoshda gravitatsiya yoʻq', 'Quyosh juda sekin harakatlanadi'], e: 'Gravitatsion manevr yonidan oʻtayotgan jismning harakatidan “qarz oladi”; oʻz sanoq sistemangizdan harakat qarz ololmaysiz.', h: 'Yonidan oʻtilgan jismga nisbatan tezlik oʻzgarmaydi.' },
  },
  // 25
  {
    t: 'num', a: 2.08e7, u: 'kg m/s', d: 2, tol: 0.02,
    en: { p: 'What momentum does an 800 kg probe gain when its speed rises by 26 000 m/s?', s: ['Δp = m Δv', '= 800 × 26 000', '= 2.08 × 10⁷ kg m/s'], e: 'Jupiter loses exactly this much momentum in the opposite direction.', h: 'Δp = mΔv.' },
    uz: { p: '800 kg li zond tezligi 26 000 m/s ga ortganda u qancha impuls oladi?', s: ['Δp = m Δv', '= 800 × 26 000', '= 2.08 × 10⁷ kg m/s'], e: 'Yupiter qarama-qarshi yoʻnalishda aynan shuncha impuls yoʻqotadi.', h: 'Δp = mΔv.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do missions that use gravity assists often have strict launch windows?', o: ['The planets must be in exactly the right places when the spacecraft arrives at each one', 'Rockets can only launch in summer', 'The Sun blocks radio signals at other times', 'Gravity assists only work in odd years'], e: 'For multi-planet tours the right alignment may come only once in decades.', h: 'The planets keep moving.' },
    uz: { p: 'Nima uchun gravitatsion manevrlardan foydalanadigan missiyalarning uchirish oynalari koʻpincha qatʼiy?', o: ['Kosmik kema har biriga yetib kelganda sayyoralar aynan kerakli joylarda boʻlishi kerak', 'Raketalarni faqat yozda uchirish mumkin', 'Boshqa paytlarda Quyosh radio signallarni toʻsadi', 'Gravitatsion manevrlar faqat toq yillarda ishlaydi'], e: 'Koʻp sayyorali sayohatlar uchun kerakli joylashuv oʻn yilliklarda bir marta kelishi mumkin.', h: 'Sayyoralar harakatlanishda davom etadi.' },
  },
]);

export const xGravityAssist: Lesson = {
  id: 'x-gravity-assist',
  title: 'Gravity Assists',
  tagline: 'Borrowing a planet’s speed',
  level: 3,
  hook: 'Voyager 2 has travelled over 20 billion kilometres, past all four giant planets, carrying only about 100 kg of fuel. Most of its speed was stolen, a little at a time, from the planets themselves.',
  teaser: 'Next time: why astronauts float — weightlessness and free fall.',
  concepts: [
    { heading: 'A free change of velocity', body: 'In a **gravity assist** a spacecraft swings past a moving planet. Relative to the **planet**, its speed is the same before and after — only its direction changes, like an elastic bounce.' },
    { heading: 'Seen from the Sun', body: 'Adding the planet’s velocity shows a real change relative to the **Sun**. In the ideal head-on case the gain is up to **twice the planet’s orbital speed**: **v_out ≈ v_in + 2U**, like a ball bouncing off an approaching bat.' },
    { heading: 'Energy is conserved', body: 'The spacecraft’s extra energy and momentum come from the **planet’s orbit**, which slows by an unmeasurably small amount. Passing in front of a planet instead can **slow** a spacecraft down.' },
    { heading: 'Grand tours', body: 'Gravity assists sent **Voyager 2** to all four giant planets and helped **Galileo**, **Cassini** and **New Horizons**. They save huge amounts of fuel, but need the planets to line up, so launch windows are strict.' },
  ],
  formulas: [
    {
      name: 'Ideal head-on gravity assist',
      expr: 'v_out ≈ v_in + 2U',
      vars: [
        { sym: 'v_out', meaning: 'spacecraft speed afterwards (Sun frame)', unit: 'm/s' },
        { sym: 'v_in', meaning: 'spacecraft speed before (Sun frame)', unit: 'm/s' },
        { sym: 'U', meaning: 'planet’s orbital speed', unit: 'm/s' },
      ],
      note: 'Upper limit, for a spacecraft turned right round. Real flybys turn it less. Speed relative to the planet is unchanged.',
    },
  ],
  visual: { kind: 'collision', caption: 'In an elastic collision with a much heavier moving object, the light object bounces off with its speed raised by twice the heavy object’s speed — the same physics as a gravity assist.' },
  worked: {
    title: 'A slingshot round Jupiter',
    steps: ['Probe at 10 km/s meets Jupiter moving towards it at 13 km/s', 'Relative to Jupiter: arrives at 23 km/s and leaves at 23 km/s in the opposite direction', 'Back in the Sun frame: 23 + 13 = 36 km/s', 'So v_out = v_in + 2U = 10 + 26 = 36 km/s'],
  },
  objectives: ['Explain a gravity assist in the planet’s frame and the Sun’s frame', 'Use v_out ≈ v_in + 2U and vector addition for flybys', 'Show that energy and momentum are conserved, and describe famous missions'],
  realWorld: 'The Parker Solar Probe uses repeated Venus flybys to slow down, which lets it fall ever closer to the Sun — the opposite use of the same trick.',
  questions: gaQs.questions,
  review: ['Speed relative to the planet is unchanged; direction changes.', 'In the Sun frame, up to v_out ≈ v_in + 2U.', 'Energy comes from the planet’s orbit; the planet slows unmeasurably.', 'Assists save fuel but need precise planetary alignment.'],
};

export const xGravityAssistUz: LessonPack = {
  c: [
    ['Tezlikning bepul oʻzgarishi', '**Gravitatsion manevrda** kosmik kema harakatlanayotgan sayyora yonidan aylanib oʻtadi. **Sayyoraga** nisbatan uning tezligi oldin va keyin bir xil — elastik qaytish kabi faqat yoʻnalishi oʻzgaradi.'],
    ['Quyoshdan qaraganda', 'Sayyora tezligini qoʻshish **Quyoshga** nisbatan haqiqiy oʻzgarishni koʻrsatadi. Ideal roʻparama-roʻpara holatda ortish **sayyora orbital tezligining ikki baravarigacha** boradi: **v_out ≈ v_in + 2U**, xuddi yaqinlashayotgan raketkadan qaytgan toʻp kabi.'],
    ['Energiya saqlanadi', 'Kosmik kemaning qoʻshimcha energiyasi va impulsi **sayyora orbitasidan** keladi, u oʻlchab boʻlmaydigan darajada ozgina sekinlashadi. Buning oʻrniga sayyora oldidan oʻtish kosmik kemani **sekinlashtirishi** mumkin.'],
    ['Katta sayohatlar', 'Gravitatsion manevrlar **Voyager 2** ni toʻrtala gigant sayyoraga yubordi va **Galileo**, **Cassini** hamda **New Horizons** ga yordam berdi. Ular juda koʻp yoqilgʻini tejaydi, lekin sayyoralar toʻgʻri joylashishi kerak, shuning uchun uchirish oynalari qatʼiy.'],
  ],
  f: [{ n: 'Ideal roʻparama-roʻpara gravitatsion manevr', v: ['keyingi kosmik kema tezligi (Quyosh sistemasida)', 'oldingi kosmik kema tezligi (Quyosh sistemasida)', 'sayyoraning orbital tezligi'], note: 'Butunlay orqaga burilgan kosmik kema uchun yuqori chegara. Haqiqiy oʻtishlar uni kamroq buradi. Sayyoraga nisbatan tezlik oʻzgarmaydi.' }],
  cap: 'Ancha ogʻir harakatlanayotgan jism bilan elastik toʻqnashuvda yengil jism ogʻir jism tezligining ikki baravariga oshgan tezlik bilan qaytadi — gravitatsion manevr bilan bir xil fizika.',
  w: { t: 'Yupiter atrofida prashcha', s: ['10 km/s tezlikdagi zond unga qarab 13 km/s tezlikda harakatlanayotgan Yupiter bilan uchrashadi', 'Yupiterga nisbatan: 23 km/s da keladi va qarama-qarshi yoʻnalishda 23 km/s da ketadi', 'Quyosh sistemasiga qaytsak: 23 + 13 = 36 km/s', 'Demak v_out = v_in + 2U = 10 + 26 = 36 km/s'] },
  obj: ['Gravitatsion manevrni sayyora va Quyosh sanoq sistemalarida tushuntirish', 'Oʻtishlar uchun v_out ≈ v_in + 2U va vektorlarni qoʻshishdan foydalanish', 'Energiya va impuls saqlanishini koʻrsatish va mashhur missiyalarni tasvirlash'],
  rw: 'Parker Quyosh zondi sekinlashish uchun Venera yonidan qayta-qayta oʻtadi, bu unga Quyoshga tobora yaqinroq tushish imkonini beradi — xuddi shu usulning teskari qoʻllanishi.',
  r: ['Sayyoraga nisbatan tezlik oʻzgarmaydi; yoʻnalish oʻzgaradi.', 'Quyosh sistemasida v_out ≈ v_in + 2U gacha.', 'Energiya sayyora orbitasidan keladi; sayyora oʻlchab boʻlmaydigan darajada sekinlashadi.', 'Manevrlar yoqilgʻini tejaydi, lekin sayyoralarning aniq joylashuvini talab qiladi.'],
  hk: 'Voyager 2 atigi taxminan 100 kg yoqilgʻi bilan toʻrtala gigant sayyora yonidan oʻtib, 20 milliard kilometrdan ortiq yoʻl bosgan. Uning tezligining koʻp qismi sayyoralarning oʻzidan ozdan-ozdan “oʻgʻirlangan”.',
  tz: 'Keyingi safar: nima uchun astronavtlar suzib yuradi — vaznsizlik va erkin tushish.',
  q: gaQs.uz,
};

// ─────────────────────────────── The Space Environment ───────────────────────────────

const seQs = bank('x-space-environment', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which are the main hazards of the space environment for spacecraft and astronauts?', o: ['Vacuum, extreme temperatures, radiation and fast-moving tiny particles', 'Rain, wind and lightning', 'Strong gravity and thick air', 'Loud noise and humidity'], e: 'Every spacecraft must be designed to survive all four at once.', h: 'Four hazards.' },
    uz: { p: 'Kosmik muhitning kosmik kemalar va astronavtlar uchun asosiy xavflari qaysilar?', o: ['Vakuum, haddan tashqari haroratlar, radiatsiya va tez harakatlanuvchi mayda zarralar', 'Yomgʻir, shamol va chaqmoq', 'Kuchli gravitatsiya va zich havo', 'Baland shovqin va namlik'], e: 'Har bir kosmik kema bir vaqtning oʻzida toʻrttalasiga bardosh beradigan qilib loyihalanishi kerak.', h: 'Toʻrtta xavf.' },
  },
  // 2
  {
    t: 'num', a: 1362, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'The Sun’s power output is 3.85 × 10²⁶ W. What is the intensity of sunlight at the Earth’s distance, 1.5 × 10¹¹ m? (I = L / (4πd²))', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (1.5 × 10¹¹)²)', '≈ 1362 W/m²'], e: 'Above the atmosphere every square metre facing the Sun receives about 1.36 kW.', h: 'Spread the power over a sphere.' },
    uz: { p: 'Quyoshning quvvati 3.85 × 10²⁶ W. Yer masofasida, 1.5 × 10¹¹ m da quyosh nuri intensivligi qancha? (I = L / (4πd²))', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (1.5 × 10¹¹)²)', '≈ 1362 W/m²'], e: 'Atmosferadan yuqorida Quyoshga qaragan har bir kvadrat metr taxminan 1.36 kW oladi.', h: 'Quvvatni sfera yuzasiga taqsimlang.' },
  },
  // 3
  {
    t: 'num', a: 589, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'What is the intensity of sunlight at Mars’s distance, 2.28 × 10¹¹ m? (L = 3.85 × 10²⁶ W)', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (2.28 × 10¹¹)²)', '≈ 589 W/m²'], e: 'Less than half as much as at Earth, so Mars rovers need larger solar panels.', h: 'Same formula, larger d.' },
    uz: { p: 'Mars masofasida, 2.28 × 10¹¹ m da quyosh nuri intensivligi qancha? (L = 3.85 × 10²⁶ W)', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (2.28 × 10¹¹)²)', '≈ 589 W/m²'], e: 'Yerdagidan ikki baravardan ham kam, shuning uchun Mars roverlariga kattaroq quyosh panellari kerak.', h: 'Xuddi shu formula, kattaroq d.' },
  },
  // 4
  {
    t: 'num', a: 50.6, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'What is the intensity of sunlight at Jupiter’s distance, 7.78 × 10¹¹ m? (L = 3.85 × 10²⁶ W)', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (7.78 × 10¹¹)²)', '≈ 50.6 W/m²'], e: 'Under 4% of the sunlight at Earth — the Juno probe needs enormous solar panels to work there.', h: 'The inverse-square law.' },
    uz: { p: 'Yupiter masofasida, 7.78 × 10¹¹ m da quyosh nuri intensivligi qancha? (L = 3.85 × 10²⁶ W)', s: ['I = L / (4π d²)', '= 3.85 × 10²⁶ / (4π × (7.78 × 10¹¹)²)', '≈ 50.6 W/m²'], e: 'Yerdagi quyosh nurining 4% idan kam — Juno zondi u yerda ishlashi uchun ulkan quyosh panellari kerak.', h: 'Teskari kvadrat qonuni.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In space, a surface facing full sunlight can become hotter than 100 °C.', e: 'True. Space is not simply “cold”: with no air to carry heat away, sunlit surfaces can reach about +120 °C near Earth.', h: 'Sunlight with no air to cool it.' },
    uz: { p: 'Koinotda toʻliq quyosh nuriga qaragan sirt 100 °C dan issiqroq boʻlishi mumkin.', e: 'Toʻgʻri. Koinot shunchaki “sovuq” emas: issiqlikni olib ketadigan havo boʻlmagani uchun Yer yaqinida quyoshli sirtlar taxminan +120 °C ga yetishi mumkin.', h: 'Sovutadigan havosiz quyosh nuri.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do spacecraft face such extreme temperature differences between their sunny and shaded sides?', o: ['There is no air to carry heat between them, so each side gains or loses heat only by radiation', 'The Sun is closer to one side', 'Space itself is very hot', 'Spacecraft are made of metal'], e: 'Conduction through the structure and careful insulation are the only ways to even things out.', h: 'No convection in a vacuum.' },
    uz: { p: 'Nima uchun kosmik kemalarning quyoshli va soyali tomonlari orasida harorat farqi shunchalik katta?', o: ['Ular orasida issiqlikni tashiydigan havo yoʻq, shuning uchun har bir tomon issiqlikni faqat nurlanish orqali oladi yoki yoʻqotadi', 'Quyosh bir tomonga yaqinroq', 'Koinotning oʻzi juda issiq', 'Kosmik kemalar metalldan yasalgan'], e: 'Konstruksiya orqali issiqlik oʻtkazuvchanlik va puxta izolyatsiya — farqni tekislashning yagona usullari.', h: 'Vakuumda konveksiya yoʻq.' },
  },
  // 7
  {
    t: 'num', a: 5050, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A spacecraft window of area 0.050 m² has cabin air at 101 kPa on one side and vacuum on the other. What outward force acts on it?', s: ['F = Δp A', '= 101 000 × 0.050', '≈ 5050 N'], e: 'The weight of about half a tonne — windows are thick, layered panes of glass.', h: 'Pressure difference × area.' },
    uz: { p: 'Yuzasi 0.050 m² boʻlgan kosmik kema derazasining bir tomonida 101 kPa salon havosi, ikkinchi tomonida vakuum. Unga qanday tashqariga yoʻnalgan kuch taʼsir qiladi?', s: ['F = Δp A', '= 101 000 × 0.050', '≈ 5050 N'], e: 'Taxminan yarim tonna ogʻirligi — derazalar qalin, koʻp qatlamli oynalardan yasaladi.', h: 'Bosim farqi × yuza.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What are the Van Allen belts?', o: ['Zones of fast charged particles trapped around the Earth by its magnetic field', 'Rings of rock and ice around the Earth', 'Layers of cloud in the upper atmosphere', 'Belts of satellites in geostationary orbit'], e: 'Spacecraft crossing them quickly, as the Apollo missions did, limit the radiation dose to the crew.', h: 'Trapped by magnetism.' },
    uz: { p: 'Van Allen kamarlari nima?', o: ['Yer atrofida uning magnit maydoni tutib turgan tez zaryadli zarralar zonalari', 'Yer atrofidagi tosh va muz halqalari', 'Yuqori atmosferadagi bulut qatlamlari', 'Geostatsionar orbitadagi yoʻldoshlar kamarlari'], e: 'Apollon missiyalari kabi ularni tez kesib oʻtadigan kosmik kemalar ekipajning radiatsiya dozasini cheklaydi.', h: 'Magnetizm tutib turadi.' },
  },
  // 9
  {
    t: 'num', a: 5000, u: 'J', d: 2,
    en: { p: 'A tiny particle of mass 0.10 g (1.0 × 10⁻⁴ kg) hits a spacecraft at 10 km/s. What is its kinetic energy?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.0 × 10⁻⁴ × 10 000²', '= 5000 J'], e: 'A grain lighter than a raindrop carries the energy of a speeding motorcycle’s rider stopping in an instant.', h: 'Convert grams to kilograms first.' },
    uz: { p: 'Massasi 0.10 g (1.0 × 10⁻⁴ kg) boʻlgan mayda zarra kosmik kemaga 10 km/s tezlikda uriladi. Uning kinetik energiyasi qancha?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.0 × 10⁻⁴ × 10 000²', '= 5000 J'], e: 'Yomgʻir tomchisidan yengilroq zarra katta energiya tashiydi.', h: 'Avval grammni kilogrammga aylantiring.' },
  },
  // 10
  {
    t: 'num', a: 6.25, u: '', d: 2,
    en: { p: 'A 10 g bullet at 400 m/s has 800 J of kinetic energy. How many times more energy does the 5000 J micrometeoroid carry?', s: ['ratio = 5000 / 800', '= 6.25'], e: 'Speed matters most: energy grows with v².', h: 'Divide the energies.' },
    uz: { p: '400 m/s tezlikdagi 10 g lik oʻq 800 J kinetik energiyaga ega. 5000 J li mikrometeoroid necha baravar koʻp energiya tashiydi?', s: ['nisbat = 5000 / 800', '= 6.25'], e: 'Eng muhimi tezlik: energiya v² bilan oʻsadi.', h: 'Energiyalarni boʻling.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a Whipple shield protect a spacecraft from micrometeoroids?', o: ['A thin outer bumper breaks the particle into a spreading spray, which the inner wall can then stop', 'A thick slab of lead absorbs every particle', 'A magnet deflects the particles', 'It reflects the particles back into space'], e: 'Spreading the impact over a larger area is lighter and more effective than one thick wall.', h: 'Break it up first.' },
    uz: { p: 'Uippl qalqoni kosmik kemani mikrometeoroidlardan qanday himoya qiladi?', o: ['Yupqa tashqi bamper zarrani yoyilayotgan changga parchalaydi, keyin uni ichki devor toʻxtata oladi', 'Qalin qoʻrgʻoshin plita har bir zarrani yutadi', 'Magnit zarralarni ogʻdiradi', 'U zarralarni koinotga qaytaradi'], e: 'Zarbani kattaroq yuzaga taqsimlash bitta qalin devordan yengilroq va samaraliroq.', h: 'Avval uni parchalang.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each hazard with its description.', pairs: [['Vacuum', 'no air: liquids boil away and gases escape'], ['Thermal extremes', 'about +120 °C in sunlight and −150 °C in shade'], ['Ionising radiation', 'charged particles from the Sun and cosmic rays'], ['Micrometeoroids', 'tiny particles moving at many kilometres per second']], e: 'Spacecraft use pressure hulls, insulation, shielding and bumpers against these.', h: 'Pressure, heat, particles, grit.' },
    uz: { p: 'Har bir xavfni uning tavsifi bilan moslang.', pairs: [['Vakuum', 'havo yoʻq: suyuqliklar qaynab ketadi va gazlar chiqib ketadi'], ['Harorat keskinliklari', 'quyoshda taxminan +120 °C va soyada −150 °C'], ['Ionlovchi radiatsiya', 'Quyosh va kosmik nurlardan keladigan zaryadli zarralar'], ['Mikrometeoroidlar', 'soniyasiga koʻp kilometr tezlikdagi mayda zarralar']], e: 'Kosmik kemalar bularga qarshi germetik korpus, izolyatsiya, himoya va bamperlardan foydalanadi.', h: 'Bosim, issiqlik, zarralar, chang.' },
  },
  // 13
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In one day on the ISS, an astronaut receives roughly as much radiation as a person on the ground receives in a couple of months.', e: 'True. About 0.5 mSv a day in orbit, compared with about 2.4 mSv a year from natural background on the ground.', h: 'Compare 0.5 mSv a day with 2.4 mSv a year.' },
    uz: { p: 'XKS dagi bir kunda astronavt yerdagi odam bir-ikki oyda oladiganicha radiatsiya oladi.', e: 'Toʻgʻri. Orbitada kuniga taxminan 0.5 mSv, yerda esa tabiiy fondan yiliga taxminan 2.4 mSv.', h: 'Kuniga 0.5 mSv ni yiliga 2.4 mSv bilan solishtiring.' },
  },
  // 14
  {
    t: 'num', a: 90, u: 'mSv', d: 1,
    en: { p: 'An astronaut spends 180 days on the ISS, receiving 0.5 mSv per day. What is the total dose?', s: ['dose = 180 × 0.5', '= 90 mSv'], e: 'Agencies set career limits so that astronauts’ long-term cancer risk stays acceptable.', h: 'Days × daily dose.' },
    uz: { p: 'Astronavt XKS da 180 kun boʻlib, kuniga 0.5 mSv oladi. Umumiy doza qancha?', s: ['doza = 180 × 0.5', '= 90 mSv'], e: 'Agentliklar astronavtlarning uzoq muddatli saraton xavfi maqbul qolishi uchun butun faoliyat chegaralarini belgilaydi.', h: 'Kunlar × kunlik doza.' },
  },
  // 15
  {
    t: 'num', a: 37.5, u: 'years', d: 2,
    en: { p: 'How many years of natural background radiation on the ground (2.4 mSv per year) equal that 90 mSv?', s: ['years = 90 / 2.4', '= 37.5'], e: 'Six months in orbit is like decades of ordinary life, radiation-wise.', h: 'Divide by the yearly dose.' },
    uz: { u: 'yil', p: 'Yerdagi tabiiy fon radiatsiyasining (yiliga 2.4 mSv) necha yili oʻsha 90 mSv ga teng?', s: ['yillar = 90 / 2.4', '= 37.5'], e: 'Radiatsiya nuqtai nazaridan orbitadagi olti oy oddiy hayotning oʻn yilliklariga teng.', h: 'Yillik dozaga boʻling.' },
  },
  // 16
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes heat in space. Which line is wrong?', lines: ['In space there is no air to conduct or convect heat away', 'Spacecraft lose heat only by radiation', 'Space is always extremely cold, even in sunlight', 'Shiny insulation reflects sunlight to stop overheating'], e: 'In sunlight a spacecraft can overheat badly. Whether it is hot or cold depends on sunlight, not on “space” itself.', h: 'What about the sunny side?' },
    uz: { p: 'Oʻquvchi koinotdagi issiqlikni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Koinotda issiqlikni oʻtkazadigan yoki konveksiya bilan olib ketadigan havo yoʻq', 'Kosmik kemalar issiqlikni faqat nurlanish orqali yoʻqotadi', 'Koinot doimo, hatto quyosh nurida ham, juda sovuq', 'Yaltiroq izolyatsiya qizib ketmaslik uchun quyosh nurini qaytaradi'], e: 'Quyosh nurida kosmik kema qattiq qizib ketishi mumkin. Issiq yoki sovuq ekanligi “koinot”ning oʻziga emas, quyosh nuriga bogʻliq.', h: 'Quyoshli tomon-chi?' },
  },
  // 17
  {
    t: 'order', d: 1,
    en: { p: 'Put these places in order from the strongest sunlight to the weakest.', items: ['At Venus', 'At Earth', 'At Mars', 'At Jupiter'], e: 'Intensity falls with the square of the distance from the Sun.', h: 'Closest to the Sun first.' },
    uz: { p: 'Bu joylarni eng kuchli quyosh nuridan eng kuchsizigacha tartiblang.', items: ['Venerada', 'Yerda', 'Marsda', 'Yupiterda'], e: 'Intensivlik Quyoshgacha masofaning kvadratiga teskari kamayadi.', h: 'Quyoshga eng yaqini birinchi.' },
  },
  // 18
  {
    t: 'fill', a: 0.25, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Doubling the distance from the Sun reduces the intensity of sunlight to ___ of its value, written as a decimal.', e: '(1/2)² = 1/4 = 0.25: the inverse-square law.', h: 'Square the factor 1/2.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Quyoshgacha masofani ikki baravar oshirish quyosh nuri intensivligini oʻnli kasr koʻrinishida qiymatining ___ qismigacha kamaytiradi.', e: '(1/2)² = 1/4 = 0.25: teskari kvadrat qonuni.', h: '1/2 koʻpaytuvchini kvadratga oshiring.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What do astronauts do when a large solar flare sends a burst of energetic particles towards them?', o: ['Shelter in the most heavily shielded part of the station until the storm passes', 'Go outside to watch it', 'Turn the station to face the Sun', 'Nothing — flares are harmless'], e: 'Water tanks, equipment and supplies around a sleeping area can act as extra shielding.', h: 'Put mass between you and the particles.' },
    uz: { p: 'Katta quyosh chaqnashi ularga qarab energetik zarralar oqimini yuborganda astronavtlar nima qiladi?', o: ['Boʻron oʻtguncha stansiyaning eng kuchli himoyalangan qismida panoh topadi', 'Uni tomosha qilish uchun tashqariga chiqadi', 'Stansiyani Quyoshga qaratadi', 'Hech narsa — chaqnashlar zararsiz'], e: 'Yotoqxona atrofidagi suv baklari, jihozlar va zaxiralar qoʻshimcha himoya vazifasini bajarishi mumkin.', h: 'Siz bilan zarralar orasiga massa qoʻying.' },
  },
  // 20
  {
    t: 'num', a: 18.1, u: '°C', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a 0.50 kg aluminium block (c = 900 J/(kg °C)) has a 0.010 m² face in sunlight of intensity 1360 W/m² for 600 s. If it absorbed all of this with no losses, how much would its temperature rise?', s: ['E = I A t = 1360 × 0.010 × 600 = 8160 J', 'ΔT = E / (m c) = 8160 / (0.50 × 900)', '≈ 18.1 °C'], e: 'In space, with no air to cool it, the block would keep heating until its own radiation balanced the sunlight.', h: 'Energy in, then Q = mcΔT.' },
    uz: { p: 'Amaliy: 0.50 kg li alyuminiy blokning (c = 900 J/(kg °C)) 0.010 m² li yuzi 600 s davomida 1360 W/m² intensivlikdagi quyosh nurida turadi. Agar u buning hammasini yoʻqotishsiz yutsa, harorati qanchaga koʻtarilardi?', s: ['E = I A t = 1360 × 0.010 × 600 = 8160 J', 'ΔT = E / (m c) = 8160 / (0.50 × 900)', '≈ 18.1 °C'], e: 'Koinotda, sovutadigan havo boʻlmaganda, blok oʻz nurlanishi quyosh nurini muvozanatlaguncha qizishda davom etardi.', h: 'Kirgan energiya, soʻng Q = mcΔT.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: if you try this with a lamp in the laboratory, the block warms less than predicted. Why?', o: ['It loses heat to the surrounding air and the bench, and reflects some of the light', 'It gains extra heat from the air', 'Aluminium has no specific heat capacity', 'The lamp gives more energy than expected'], e: 'Painting the face matt black and insulating the block bring the result closer to the prediction.', h: 'Where else does the energy go?' },
    uz: { p: 'Amaliy: buni laboratoriyada lampa bilan sinab koʻrsangiz, blok bashorat qilinganidan kamroq isiydi. Nima uchun?', o: ['U atrofdagi havo va stolga issiqlik yoʻqotadi hamda yorugʻlikning bir qismini qaytaradi', 'U havodan qoʻshimcha issiqlik oladi', 'Alyuminiyning solishtirma issiqlik sigʻimi yoʻq', 'Lampa kutilganidan koʻproq energiya beradi'], e: 'Yuzni xira qora rangga boʻyash va blokni izolyatsiyalash natijani bashoratga yaqinlashtiradi.', h: 'Energiya yana qayerga ketadi?' },
  },
  // 22
  {
    t: 'num', a: 270, u: '°C', d: 1,
    en: { p: 'A spacecraft panel swings from +120 °C in sunlight to −150 °C in the Earth’s shadow. What is the temperature change?', s: ['ΔT = 120 − (−150)', '= 270 °C'], e: 'This happens every 90 minutes in low orbit, so materials must survive constant expansion and contraction.', h: 'Subtract a negative number carefully.' },
    uz: { p: 'Kosmik kema paneli quyosh nurida +120 °C dan Yer soyasida −150 °C gacha oʻzgaradi. Harorat oʻzgarishi qancha?', s: ['ΔT = 120 − (−150)', '= 270 °C'], e: 'Past orbitada bu har 90 daqiqada sodir boʻladi, shuning uchun materiallar doimiy kengayish va qisqarishga bardosh berishi kerak.', h: 'Manfiy sonni ehtiyotkorlik bilan ayiring.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A single energetic particle passing through a computer chip in space can flip a stored bit and cause an error.', e: 'True. Such “single-event upsets” are why spacecraft use radiation-hardened chips and error-correcting memory.', h: 'Radiation and electronics.' },
    uz: { p: 'Koinotda kompyuter mikrosxemasidan oʻtgan bitta energetik zarra saqlangan bitni oʻzgartirib, xatoga sabab boʻlishi mumkin.', e: 'Toʻgʻri. Bunday “yakka hodisa buzilishlari” sababli kosmik kemalar radiatsiyaga chidamli mikrosxemalar va xatolarni tuzatuvchi xotiradan foydalanadi.', h: 'Radiatsiya va elektronika.' },
  },
  // 24
  {
    t: 'num', a: 12.4, u: 'mm', d: 2, tol: 0.02,
    en: { p: 'A 2.0 m aluminium beam (α = 23 × 10⁻⁶ /°C) heats by 270 °C. How much longer does it become? (ΔL = α L ΔT)', s: ['ΔL = α L ΔT', '= 23 × 10⁻⁶ × 2.0 × 270', '≈ 0.0124 m = 12.4 mm'], e: 'Over a centimetre — joints and mountings must allow for this movement.', h: 'Thermal expansion.' },
    uz: { p: '2.0 m li alyuminiy toʻsin (α = 23 × 10⁻⁶ /°C) 270 °C ga qiziydi. U qanchaga uzayadi? (ΔL = α L ΔT)', s: ['ΔL = α L ΔT', '= 23 × 10⁻⁶ × 2.0 × 270', '≈ 0.0124 m = 12.4 mm'], e: 'Bir santimetrdan koʻp — birikmalar va mahkamlagichlar bu harakatga imkon berishi kerak.', h: 'Issiqlikdan kengayish.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why did the Apollo spacecraft slowly rotate on their way to the Moon, in a so-called “barbecue roll”?', o: ['To spread the sunlight evenly so that no side overheated or froze', 'To create artificial gravity', 'To keep the radio pointed at Earth', 'To save fuel'], e: 'Turning slowly gave every side its share of sunlight and shade.', h: 'Like a rotisserie.' },
    uz: { p: 'Nima uchun Apollon kosmik kemalari Oyga yoʻlda “kabob aylantirish” deb ataladigan usulda sekin aylangan?', o: ['Quyosh nurini teng taqsimlash uchun, shunda hech bir tomon qizib ketmagan yoki muzlamagan', 'Sunʼiy gravitatsiya hosil qilish uchun', 'Radioni Yerga qaratib turish uchun', 'Yoqilgʻini tejash uchun'], e: 'Sekin aylanish har bir tomonga quyosh nuri va soyadan oʻz ulushini berdi.', h: 'Sixdagi kabob kabi.' },
  },
  // 26
  {
    t: 'num', a: 2624, u: 'W/m²', d: 2, tol: 0.02,
    en: { p: 'Venus is 0.72 AU from the Sun. Using 1360 W/m² at 1 AU, what is the intensity of sunlight there? (I ∝ 1 / d²)', s: ['I = 1360 / 0.72²', '= 1360 / 0.5184', '≈ 2624 W/m²'], e: 'Nearly twice as strong as at Earth — spacecraft heading towards the Sun need extra thermal protection.', h: 'Divide by the distance squared.' },
    uz: { p: 'Venera Quyoshdan 0.72 a.b. uzoqlikda. 1 a.b. dagi 1360 W/m² dan foydalanib, u yerdagi quyosh nuri intensivligini toping. (I ∝ 1 / d²)', s: ['I = 1360 / 0.72²', '= 1360 / 0.5184', '≈ 2624 W/m²'], e: 'Yerdagidan qariyb ikki baravar kuchli — Quyoshga qarab ketayotgan kosmik kemalarga qoʻshimcha issiqlik himoyasi kerak.', h: 'Masofa kvadratiga boʻling.' },
  },
]);

export const xSpaceEnvironment: Lesson = {
  id: 'x-space-environment',
  title: 'The Space Environment',
  tagline: 'Vacuum, heat, cold, radiation and grit',
  level: 2,
  hook: 'Just outside the window of the space station, one side of a metal handrail can be hot enough to burn skin while the other, in shadow, is colder than any winter on Earth — and both are being peppered by grains moving ten times faster than a bullet.',
  teaser: 'Next time: keeping astronauts alive — air, water and food in a sealed box.',
  concepts: [
    { heading: 'Vacuum', body: 'Space is an almost perfect **vacuum**. A sealed cabin at 101 kPa pushes outwards on every panel, so hulls and windows must be strong. Liquids exposed to vacuum boil away.' },
    { heading: 'Heat and cold', body: 'With no air, heat moves only by **radiation**. Sunlit surfaces reach about **+120 °C**, shaded ones **−150 °C**. Sunlight intensity follows **I = L / (4πd²)**: about 1360 W/m² at Earth, far less at the outer planets.' },
    { heading: 'Radiation', body: 'Charged particles from the Sun, **cosmic rays** and the **Van Allen belts** give astronauts much higher doses than on Earth and can upset electronics. Crews shelter during **solar flares**.' },
    { heading: 'Micrometeoroids and debris', body: 'Tiny particles at **~10 km/s** carry huge kinetic energy, **½mv²**. **Whipple shields** break them up with a thin bumper before they reach the main wall.' },
  ],
  formulas: [
    {
      name: 'Intensity of sunlight',
      expr: 'I = L / (4π d²)',
      vars: [
        { sym: 'I', meaning: 'intensity of sunlight', unit: 'W/m²' },
        { sym: 'L', meaning: 'Sun’s total power output, 3.85 × 10²⁶', unit: 'W' },
        { sym: 'd', meaning: 'distance from the Sun', unit: 'm' },
      ],
      note: 'About 1360 W/m² at Earth (1 AU). Doubling the distance gives a quarter of the intensity.',
    },
  ],
  visual: { kind: 'spacecraft', caption: 'Move the probe away from the Sun. The sunlight on its panels falls with the square of the distance, changing both its power and its temperature.' },
  worked: {
    title: 'Sunlight across the solar system',
    steps: ['L = 3.85 × 10²⁶ W', 'At Earth (1.5 × 10¹¹ m): I = L / (4πd²) ≈ 1362 W/m²', 'At Mars (2.28 × 10¹¹ m): I ≈ 589 W/m²', 'At Jupiter (7.78 × 10¹¹ m): I ≈ 50.6 W/m², under 4% of Earth’s'],
  },
  objectives: ['Describe the main hazards of the space environment', 'Use I = L / (4πd²) and the inverse-square law for sunlight', 'Calculate pressure forces, impact energies and radiation doses, and explain how spacecraft are protected'],
  realWorld: 'Windows on the space station are regularly found with tiny craters from paint flecks and dust, and the station has been moved several times to dodge larger pieces of debris.',
  questions: seQs.questions,
  review: ['Hazards: vacuum, temperature extremes, radiation, micrometeoroids.', 'I = L / (4πd²): about 1360 W/m² at Earth.', 'Sunlit +120 °C, shaded −150 °C; heat moves only by radiation.', 'Shielding, insulation and Whipple bumpers protect spacecraft and crews.'],
};

export const xSpaceEnvironmentUz: LessonPack = {
  c: [
    ['Vakuum', 'Koinot deyarli mukammal **vakuum**. 101 kPa li germetik salon har bir panelga tashqariga bosadi, shuning uchun korpus va derazalar mustahkam boʻlishi kerak. Vakuumga chiqqan suyuqliklar qaynab ketadi.'],
    ['Issiqlik va sovuq', 'Havosiz issiqlik faqat **nurlanish** orqali harakatlanadi. Quyoshli sirtlar taxminan **+120 °C** ga, soyadagilari **−150 °C** ga yetadi. Quyosh nuri intensivligi **I = L / (4πd²)** ga boʻysunadi: Yerda taxminan 1360 W/m², tashqi sayyoralarda ancha kam.'],
    ['Radiatsiya', 'Quyoshdan keladigan zaryadli zarralar, **kosmik nurlar** va **Van Allen kamarlari** astronavtlarga Yerdagidan ancha yuqori doza beradi va elektronikani buzishi mumkin. Ekipaj **quyosh chaqnashlari** vaqtida panoh topadi.'],
    ['Mikrometeoroidlar va chiqindilar', '**~10 km/s** tezlikdagi mayda zarralar ulkan kinetik energiya **½mv²** tashiydi. **Uippl qalqonlari** ularni asosiy devorga yetmasdan yupqa bamper bilan parchalaydi.'],
  ],
  f: [{ n: 'Quyosh nuri intensivligi', v: ['quyosh nuri intensivligi', 'Quyoshning umumiy quvvati, 3.85 × 10²⁶', 'Quyoshgacha masofa'], note: 'Yerda (1 a.b.) taxminan 1360 W/m². Masofani ikki baravar oshirish intensivlikni toʻrtdan birga kamaytiradi.' }],
  cap: 'Zondni Quyoshdan uzoqlashtiring. Uning panellaridagi quyosh nuri masofa kvadratiga teskari kamayadi va uning quvvati hamda haroratini oʻzgartiradi.',
  w: { t: 'Quyosh tizimi boʻylab quyosh nuri', s: ['L = 3.85 × 10²⁶ W', 'Yerda (1.5 × 10¹¹ m): I = L / (4πd²) ≈ 1362 W/m²', 'Marsda (2.28 × 10¹¹ m): I ≈ 589 W/m²', 'Yupiterda (7.78 × 10¹¹ m): I ≈ 50.6 W/m², Yerdagining 4% idan kam'] },
  obj: ['Kosmik muhitning asosiy xavflarini tasvirlash', 'Quyosh nuri uchun I = L / (4πd²) va teskari kvadrat qonunidan foydalanish', 'Bosim kuchlari, zarba energiyalari va radiatsiya dozalarini hisoblash hamda kosmik kemalar qanday himoyalanishini tushuntirish'],
  rw: 'Kosmik stansiya derazalarida boʻyoq zarralari va changdan qolgan mayda kraterlar muntazam topiladi, stansiya esa kattaroq chiqindilardan qochish uchun bir necha marta siljitilgan.',
  r: ['Xavflar: vakuum, harorat keskinliklari, radiatsiya, mikrometeoroidlar.', 'I = L / (4πd²): Yerda taxminan 1360 W/m².', 'Quyoshda +120 °C, soyada −150 °C; issiqlik faqat nurlanish orqali harakatlanadi.', 'Himoya, izolyatsiya va Uippl bamperlari kosmik kemalar va ekipajni himoya qiladi.'],
  hk: 'Kosmik stansiya derazasi tashqarisida metall tutqichning bir tomoni terini kuydiradigan darajada issiq, soyadagi ikkinchi tomoni esa Yerdagi har qanday qishdan sovuq boʻlishi mumkin — va ikkalasi ham oʻqdan oʻn baravar tez uchayotgan zarralar bilan bombardimon qilinmoqda.',
  tz: 'Keyingi safar: astronavtlarni tirik saqlash — germetik qutidagi havo, suv va oziq-ovqat.',
  q: seQs.uz,
};

export const NEW_AERO_6 = [
  { unitId: 'aerospace-u2', lesson: xLeo, uz: xLeoUz, title: 'Past Yer orbitasi', tagline: 'Atmosferadan biroz yuqoridagi siyrak havoda hayot', prediction: { en: 'As thin air drags on a satellite in low orbit, do you think the satellite speeds up or slows down?', uz: 'Past orbitadagi yoʻldoshni siyrak havo tortib sekinlashtirganda, sizningcha, yoʻldosh tezlashadimi yoki sekinlashadimi?' } },
  { unitId: 'aerospace-u2', lesson: xGravityAssist, uz: xGravityAssistUz, title: 'Gravitatsion manevrlar', tagline: 'Sayyora tezligidan “qarz olish”', prediction: { en: 'Can a spacecraft really gain speed just by flying past a planet, without firing its engines?', uz: 'Kosmik kema dvigatellarini yoqmasdan, faqat sayyora yonidan uchib oʻtib haqiqatan tezlik ola oladimi?' } },
  { unitId: 'aerospace-u4', lesson: xSpaceEnvironment, uz: xSpaceEnvironmentUz, title: 'Kosmik muhit', tagline: 'Vakuum, issiqlik, sovuq, radiatsiya va chang', prediction: { en: 'Do you think space is always freezing cold, or can a spacecraft overheat out there?', uz: 'Sizningcha, koinot doimo muzdek sovuqmi yoki u yerda kosmik kema qizib ketishi mumkinmi?' } },
];
