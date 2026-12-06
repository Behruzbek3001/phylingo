import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 8 (unit “Space Missions”): landing on Mars, space telescopes, solar sails. */

// ─────────────────────────────── Landing on Mars ───────────────────────────────

const mlQs = bank('x-mars-landing', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Engineers call a Mars landing “seven minutes of terror”. Why?', o: ['In about seven minutes the lander must slow from over 5 km/s to a standstill, entirely by itself', 'The astronauts are frightened for seven minutes', 'Mars has seven-minute dust storms', 'The rocket burns for seven minutes on Earth'], e: 'Radio signals take longer than seven minutes to reach Earth, so by the time we hear that entry has begun, the lander has already landed — or crashed.', h: 'Too fast and too far for help.' },
    uz: { p: 'Muhandislar Marsga qoʻnishni “yetti daqiqalik dahshat” deb atashadi. Nima uchun?', o: ['Taxminan yetti daqiqada qoʻnuvchi apparat 5 km/s dan ortiq tezlikdan toʻxtashgacha butunlay oʻzi sekinlashishi kerak', 'Astronavtlar yetti daqiqa qoʻrqadi', 'Marsda yetti daqiqalik chang boʻronlari boʻladi', 'Raketa Yerda yetti daqiqa yonadi'], e: 'Radio signallar Yerga yetti daqiqadan koʻproq vaqtda yetib keladi, shuning uchun kirish boshlanganini eshitganimizda apparat allaqachon qoʻngan — yoki qulagan boʻladi.', h: 'Yordam uchun juda tez va juda uzoq.' },
  },
  // 2
  {
    t: 'num', a: 1.46e10, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A 1000 kg lander enters the Martian atmosphere at 5400 m/s. How much kinetic energy must be removed?', s: ['Eₖ = ½ m v²', '= 0.5 × 1000 × 5400²', '≈ 1.46 × 10¹⁰ J'], e: 'Most of it is turned into heat in the air around the heat shield.', h: 'Use ½mv².' },
    uz: { p: '1000 kg li qoʻnuvchi apparat Mars atmosferasiga 5400 m/s tezlikda kiradi. Qancha kinetik energiyani olib tashlash kerak?', s: ['Eₖ = ½ m v²', '= 0.5 × 1000 × 5400²', '≈ 1.46 × 10¹⁰ J'], e: 'Uning koʻp qismi issiqlik qalqoni atrofidagi havoda issiqlikka aylanadi.', h: '½mv² dan foydalaning.' },
  },
  // 3
  {
    t: 'num', a: 3.72, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'Mars has GM = 4.28 × 10¹³ m³/s² and radius 3.39 × 10⁶ m. What is g at its surface? (g = GM / R²)', s: ['g = GM / R²', '= 4.28 × 10¹³ / (3.39 × 10⁶)²', '≈ 3.72 m/s²'], e: 'About 38% of Earth’s gravity: helpful for landing, but still a long fall.', h: 'g = GM / R².' },
    uz: { p: 'Marsning GM = 4.28 × 10¹³ m³/s², radiusi 3.39 × 10⁶ m. Uning sirtida g qancha? (g = GM / R²)', s: ['g = GM / R²', '= 4.28 × 10¹³ / (3.39 × 10⁶)²', '≈ 3.72 m/s²'], e: 'Yer gravitatsiyasining taxminan 38% i: qoʻnish uchun foydali, lekin baribir uzoq tushish.', h: 'g = GM / R².' },
  },
  // 4
  {
    t: 'num', a: 3710, u: 'N', d: 1,
    en: { p: 'What does a 1000 kg lander weigh on Mars, where g = 3.71 N/kg?', s: ['W = m g', '= 1000 × 3.71', '= 3710 N'], e: 'Any final descent engine must be able to push harder than this.', h: 'W = mg.' },
    uz: { p: 'g = 3.71 N/kg boʻlgan Marsda 1000 kg li qoʻnuvchi apparat qancha ogʻirlikka ega?', s: ['W = m g', '= 1000 × 3.71', '= 3710 N'], e: 'Har qanday yakuniy pasayish dvigateli bundan kuchliroq itara olishi kerak.', h: 'W = mg.' },
  },
  // 5
  {
    t: 'num', a: 58.6, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The 1000 kg lander hangs under a parachute (C_d = 0.6, area 360 m²) in Martian air of density 0.010 kg/m³. What is its terminal speed? (v = √(2mg / (ρ C_d A)), g = 3.71 N/kg)', s: ['v = √(2mg / (ρ C_d A))', '= √(7420 / (0.010 × 0.6 × 360))', '≈ 58.6 m/s'], e: 'Over 200 km/h, even under a huge parachute — far too fast to land.', h: 'Drag equals weight at terminal speed.' },
    uz: { p: '1000 kg li qoʻnuvchi apparat zichligi 0.010 kg/m³ boʻlgan Mars havosida parashyut ostida (C_d = 0.6, yuzasi 360 m²) osilib tushadi. Uning chegaraviy tezligi qancha? (v = √(2mg / (ρ C_d A)), g = 3.71 N/kg)', s: ['v = √(2mg / (ρ C_d A))', '= √(7420 / (0.010 × 0.6 × 360))', '≈ 58.6 m/s'], e: 'Ulkan parashyut ostida ham soatiga 200 km dan ortiq — qoʻnish uchun haddan tashqari tez.', h: 'Chegaraviy tezlikda qarshilik ogʻirlikka teng.' },
  },
  // 6
  {
    t: 'num', a: 8.7, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'Under the same parachute on Earth at sea level (ρ = 1.2 kg/m³, g = 9.8 N/kg), what would the terminal speed be?', s: ['v = √(2 × 1000 × 9.8 / (1.2 × 0.6 × 360))', '= √(19 600 / 259.2)', '≈ 8.7 m/s'], e: 'Thick air makes parachutes far more effective on Earth.', h: 'Same formula, Earth’s values.' },
    uz: { p: 'Xuddi shu parashyut ostida Yerda dengiz sathida (ρ = 1.2 kg/m³, g = 9.8 N/kg) chegaraviy tezlik qancha boʻlardi?', s: ['v = √(2 × 1000 × 9.8 / (1.2 × 0.6 × 360))', '= √(19 600 / 259.2)', '≈ 8.7 m/s'], e: 'Zich havo Yerda parashyutlarni ancha samarali qiladi.', h: 'Xuddi shu formula, Yer qiymatlari.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can’t parachutes alone land a heavy spacecraft safely on Mars?', o: ['The air is so thin that even a huge parachute leaves the lander falling at tens of metres per second', 'Mars has no air at all', 'Parachutes melt in the Martian cold', 'Gravity on Mars is stronger than on Earth'], e: 'Mars is the worst of both worlds: enough air to need a heat shield, too little for parachutes to finish the job.', h: 'Thin air, weak drag.' },
    uz: { p: 'Nima uchun faqat parashyutlar ogʻir kosmik kemani Marsga xavfsiz qoʻndira olmaydi?', o: ['Havo shunchalik siyrakki, hatto ulkan parashyut ham apparatni soniyasiga oʻnlab metr tezlikda tushishda qoldiradi', 'Marsda umuman havo yoʻq', 'Parashyutlar Mars sovugʻida eriydi', 'Marsda gravitatsiya Yerdagidan kuchliroq'], e: 'Mars ikki tomonning eng yomonini birlashtiradi: issiqlik qalqoni kerak boʻladigan darajada havo bor, lekin parashyutlar ishni tugatishi uchun juda kam.', h: 'Siyrak havo, kuchsiz qarshilik.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The air pressure at the surface of Mars is less than 1% of the pressure at sea level on Earth.', e: 'True: about 0.6 kPa compared with 101 kPa.', h: 'Very thin air.' },
    uz: { p: 'Mars sirtidagi havo bosimi Yerdagi dengiz sathi bosimining 1% idan kam.', e: 'Toʻgʻri: 101 kPa ga nisbatan taxminan 0.6 kPa.', h: 'Juda siyrak havo.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a Mars landing system with its job.', pairs: [['Heat shield', 'uses drag in the upper air to shed most of the entry speed'], ['Supersonic parachute', 'opens at about Mach 2 to slow the lander further'], ['Descent rockets', 'fire downwards for the last part of the descent'], ['Sky crane', 'lowers the rover to the ground on cables']], e: 'Each stage hands over to the next when it can do no more.', h: 'Shield, chute, rockets, cables.' },
    uz: { p: 'Marsga qoʻnish tizimining har bir qismini uning vazifasi bilan moslang.', pairs: [['Issiqlik qalqoni', 'kirish tezligining koʻp qismini yoʻqotish uchun yuqori havodagi qarshilikdan foydalanadi'], ['Tovushdan tez parashyut', 'apparatni yanada sekinlashtirish uchun taxminan Max 2 da ochiladi'], ['Pasayish raketalari', 'pasayishning oxirgi qismida pastga qarab ishlaydi'], ['Osmon krani', 'roverni arqonlarda yerga tushiradi']], e: 'Har bir bosqich boshqa hech narsa qila olmaganda ishni keyingisiga topshiradi.', h: 'Qalqon, parashyut, raketalar, arqonlar.' },
  },
  // 10
  {
    t: 'order', d: 1,
    en: { p: 'Put the stages of a modern Mars landing in order.', items: ['Atmospheric entry behind the heat shield', 'The parachute opens', 'The heat shield drops away and radar measures the height', 'Rockets fire and the rover touches down'], e: 'The whole sequence is run by the lander’s own computers.', h: 'Shield, chute, radar, rockets.' },
    uz: { p: 'Zamonaviy Marsga qoʻnish bosqichlarini tartiblang.', items: ['Issiqlik qalqoni ortida atmosferaga kirish', 'Parashyut ochiladi', 'Issiqlik qalqoni tushib ketadi va radar balandlikni oʻlchaydi', 'Raketalar ishga tushadi va rover yerga tegadi'], e: 'Butun ketma-ketlikni apparatning oʻz kompyuterlari boshqaradi.', h: 'Qalqon, parashyut, radar, raketalar.' },
  },
  // 11
  {
    t: 'num', a: 12.5, u: 'min', d: 2,
    en: { p: 'When Mars is 2.25 × 10¹¹ m from Earth, how long does a radio signal take to arrive, in minutes? (c = 3.0 × 10⁸ m/s)', s: ['t = d / c = 2.25 × 10¹¹ / 3.0 × 10⁸ = 750 s', 't = 750 / 60', '= 12.5 min'], e: 'Longer than the whole landing — mission control can only listen.', h: 'Find seconds, then minutes.' },
    uz: { p: 'Mars Yerdan 2.25 × 10¹¹ m uzoqlikda boʻlganda radio signal necha daqiqada yetib keladi? (c = 3.0 × 10⁸ m/s)', s: ['t = d / c = 2.25 × 10¹¹ / 3.0 × 10⁸ = 750 s', 't = 750 / 60', '= 12.5 min'], e: 'Butun qoʻnishdan uzoqroq — missiya boshqaruv markazi faqat tinglashi mumkin.', h: 'Soniyalarni, soʻng daqiqalarni toping.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a Mars lander control its own landing, without help from Earth?', o: ['The radio delay is longer than the landing itself, so commands from Earth would arrive far too late', 'Radios do not work on Mars', 'Mission control is not allowed to help', 'Computers on Earth are too slow'], e: 'The lander’s software must react to wind, terrain and its own speed in fractions of a second.', h: 'Compare the delay with the landing time.' },
    uz: { p: 'Nima uchun Mars qoʻnuvchi apparati Yerning yordamisiz oʻz qoʻnishini oʻzi boshqarishi kerak?', o: ['Radio kechikishi qoʻnishning oʻzidan uzoqroq, shuning uchun Yerdan buyruqlar juda kech yetib kelardi', 'Marsda radiolar ishlamaydi', 'Missiya boshqaruv markaziga yordam berishga ruxsat yoʻq', 'Yerdagi kompyuterlar juda sekin'], e: 'Apparat dasturi shamol, relyef va oʻz tezligiga soniyaning ulushlarida javob berishi kerak.', h: 'Kechikishni qoʻnish vaqti bilan solishtiring.' },
  },
  // 13
  {
    t: 'num', a: 5710, u: 'N', d: 3,
    en: { p: 'Descent rockets must slow a 1000 kg lander at 2.0 m/s² while it falls on Mars (g = 3.71 N/kg). What thrust is needed? (F = m(g + a))', s: ['F = m (g + a)', '= 1000 × (3.71 + 2.0)', '= 5710 N'], e: 'The rockets must support the weight AND provide the deceleration.', h: 'Weight plus the force to decelerate.' },
    uz: { p: 'Pasayish raketalari Marsda (g = 3.71 N/kg) tushayotgan 1000 kg li apparatni 2.0 m/s² bilan sekinlashtirishi kerak. Qanday tortish kuchi kerak? (F = m(g + a))', s: ['F = m (g + a)', '= 1000 × (3.71 + 2.0)', '= 5710 N'], e: 'Raketalar ogʻirlikni koʻtarishi VA sekinlanishni taʼminlashi kerak.', h: 'Ogʻirlik va sekinlashtirish kuchi.' },
  },
  // 14
  {
    t: 'num', a: 1600, u: 'm', d: 2,
    en: { p: 'Slowing from 80 m/s to rest at a steady 2.0 m/s², how far does the lander descend?', s: ['s = v² / (2a)', '= 80² / (2 × 2.0)', '= 1600 m'], e: 'So the rockets must start firing well above the ground.', h: 's = v² / 2a.' },
    uz: { p: '80 m/s dan toʻxtashgacha barqaror 2.0 m/s² bilan sekinlashib, apparat qancha masofaga pasayadi?', s: ['s = v² / (2a)', '= 80² / (2 × 2.0)', '= 1600 m'], e: 'Demak raketalar yerdan ancha yuqorida ishga tushishi kerak.', h: 's = v² / 2a.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes how landers reach the surface of Mars. Which line is wrong?', lines: ['Mars has a thin atmosphere', 'A heat shield uses it to shed most of the entry speed', 'The parachute alone slows the lander to a gentle touchdown', 'Rockets, airbags or a sky crane handle the final part'], e: 'In Mars’s thin air a parachute still leaves the lander falling at tens of metres per second.', h: 'Remember the terminal speed under the parachute.' },
    uz: { p: 'Oʻquvchi qoʻnuvchi apparatlar Mars sirtiga qanday yetishini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Marsda siyrak atmosfera bor', 'Issiqlik qalqoni kirish tezligining koʻp qismini yoʻqotish uchun undan foydalanadi', 'Faqat parashyut apparatni yumshoq yerga tegishgacha sekinlashtiradi', 'Oxirgi qismni raketalar, havo yostiqlari yoki osmon krani bajaradi'], e: 'Marsning siyrak havosida parashyut apparatni baribir soniyasiga oʻnlab metr tezlikda tushishda qoldiradi.', h: 'Parashyut ostidagi chegaraviy tezlikni eslang.' },
  },
  // 16
  {
    t: 'fill', a: 750, u: 's', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A radio signal crossing 2.25 × 10¹¹ m at 3.0 × 10⁸ m/s takes ___ s.', e: 't = d / c = 750 s, which is 12.5 minutes.', h: 't = d / c.' },
    uz: { p: 'Gapni toʻldiring.', sen: '3.0 × 10⁸ m/s tezlikda 2.25 × 10¹¹ m ni kesib oʻtadigan radio signalga ___ s kerak.', e: 't = d / c = 750 s, bu 12.5 daqiqa.', h: 't = d / c.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Some Mars rovers landed by bouncing across the ground inside giant airbags.', e: 'True. Pathfinder, Spirit and Opportunity bounced dozens of times before rolling to a stop.', h: 'A very bouncy arrival.' },
    uz: { p: 'Baʼzi Mars roverlari ulkan havo yostiqlari ichida yer boʻylab sakrab qoʻngan.', e: 'Toʻgʻri. Pathfinder, Spirit va Opportunity toʻxtagunga qadar oʻnlab marta sakrab, dumalab borgan.', h: 'Juda sakraydigan kelish.' },
  },
  // 18
  {
    t: 'num', a: 19200, u: 'N', d: 3,
    en: { p: 'During entry the heat shield (C_d = 1.5, area 16 m²) moves at 400 m/s through air of density 0.010 kg/m³. What drag force acts on it? (D = ½ρv²C_d A)', s: ['D = ½ ρ v² C_d A', '= 0.5 × 0.010 × 400² × 1.5 × 16', '= 19 200 N'], e: 'Even thin air gives a large force at high speed, because drag grows with v².', h: 'The drag equation.' },
    uz: { p: 'Kirish paytida issiqlik qalqoni (C_d = 1.5, yuzasi 16 m²) zichligi 0.010 kg/m³ boʻlgan havoda 400 m/s tezlikda harakatlanadi. Unga qanday qarshilik kuchi taʼsir qiladi? (D = ½ρv²C_d A)', s: ['D = ½ ρ v² C_d A', '= 0.5 × 0.010 × 400² × 1.5 × 16', '= 19 200 N'], e: 'Siyrak havo ham katta tezlikda katta kuch beradi, chunki qarshilik v² bilan oʻsadi.', h: 'Qarshilik tenglamasi.' },
  },
  // 19
  {
    t: 'num', a: 1.96, u: 'g', d: 2, tol: 0.02,
    en: { p: 'That 19 200 N drag slows a 1000 kg lander. What is the deceleration in Earth g? (g = 9.8 m/s²)', s: ['a = 19 200 / 1000 = 19.2 m/s²', 'n = 19.2 / 9.8', '≈ 1.96'], e: 'Peak decelerations during entry are much higher still — often 10 g or more.', h: 'Find a, then divide by 9.8.' },
    uz: { p: 'Oʻsha 19 200 N qarshilik 1000 kg li apparatni sekinlashtiradi. Yerdagi g da sekinlanish qancha? (g = 9.8 m/s²)', s: ['a = 19 200 / 1000 = 19.2 m/s²', 'n = 19.2 / 9.8', '≈ 1.96'], e: 'Kirish paytidagi eng katta sekinlanishlar bundan ham ancha yuqori — koʻpincha 10 g va undan koʻp.', h: 'a ni toping, soʻng 9.8 ga boʻling.' },
  },
  // 20
  {
    t: 'num', a: 2.4, u: 'm/s', d: 2, practical: true,
    en: { p: 'Practical: in the free-fall lab, a single paper coffee filter (1.0 g) reaches a terminal speed of 1.2 m/s. A stack of 4 filters has the same shape but 4 times the mass. Predict its terminal speed. (v ∝ √m)', s: ['v ∝ √m', 'v = 1.2 × √4', '= 2.4 m/s'], e: 'The same scaling explains why a heavy lander falls fast even under a large parachute.', h: 'Four times the mass, twice the speed.' },
    uz: { p: 'Amaliy: erkin tushish laboratoriyasida bitta qogʻoz qahva filtri (1.0 g) 1.2 m/s chegaraviy tezlikka yetadi. 4 ta filtr toʻplami bir xil shaklda, lekin massasi 4 baravar katta. Uning chegaraviy tezligini bashorat qiling. (v ∝ √m)', s: ['v ∝ √m', 'v = 1.2 × √4', '= 2.4 m/s'], e: 'Xuddi shu bogʻliqlik ogʻir apparat katta parashyut ostida ham nima uchun tez tushishini tushuntiradi.', h: 'Toʻrt baravar massa — ikki baravar tezlik.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why does the stack of four filters fall twice as fast, not four times as fast?', o: ['Its weight is 4 times bigger, so drag must be 4 times bigger; since drag ∝ v², that needs only twice the speed', 'Heavier objects always fall exactly twice as fast', 'The stack has twice the area', 'Air pushes less on the stack'], e: 'Balancing weight with drag ∝ v² gives v ∝ √(weight).', h: 'Drag grows with v².' },
    uz: { p: 'Amaliy: nima uchun toʻrtta filtr toʻplami toʻrt baravar emas, ikki baravar tez tushadi?', o: ['Uning ogʻirligi 4 baravar katta, demak qarshilik ham 4 baravar katta boʻlishi kerak; qarshilik ∝ v² boʻlgani uchun bunga atigi ikki baravar tezlik kerak', 'Ogʻirroq jismlar doimo aynan ikki baravar tez tushadi', 'Toʻplamning yuzasi ikki baravar katta', 'Havo toʻplamga kamroq bosadi'], e: 'Ogʻirlikni qarshilik ∝ v² bilan muvozanatlash v ∝ √(ogʻirlik) ni beradi.', h: 'Qarshilik v² bilan oʻsadi.' },
  },
  // 22
  {
    t: 'num', a: 1.46e7, u: 'J', d: 2, tol: 0.02,
    en: { p: 'How much kinetic energy does each kilogram of the lander carry at 5400 m/s?', s: ['Eₖ per kg = ½ v²', '= 0.5 × 5400²', '≈ 1.46 × 10⁷ J'], e: 'Several times the chemical energy in a kilogram of fuel — which is why the heat shield glows.', h: '½v² for 1 kg.' },
    uz: { p: '5400 m/s tezlikda apparatning har bir kilogrammi qancha kinetik energiya tashiydi?', s: ['kg ga Eₖ = ½ v²', '= 0.5 × 5400²', '≈ 1.46 × 10⁷ J'], e: 'Bir kilogramm yoqilgʻidagi kimyoviy energiyadan bir necha baravar koʻp — shuning uchun issiqlik qalqoni choʻgʻlanadi.', h: '1 kg uchun ½v².' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a lander enter the atmosphere at just the right angle?', o: ['Too steep and it overheats and decelerates too hard; too shallow and it can skip off the atmosphere', 'Any angle works equally well', 'Steeper is always safer', 'The angle only matters on Earth'], e: 'The safe “entry corridor” is often only a degree or two wide.', h: 'A narrow corridor.' },
    uz: { p: 'Nima uchun qoʻnuvchi apparat atmosferaga aynan toʻgʻri burchak ostida kirishi kerak?', o: ['Juda tik boʻlsa, u qizib ketadi va haddan tashqari kuchli sekinlashadi; juda yotiq boʻlsa, atmosferadan sakrab chiqib ketishi mumkin', 'Har qanday burchak bir xil yaxshi ishlaydi', 'Tikroq doimo xavfsizroq', 'Burchak faqat Yerda muhim'], e: 'Xavfsiz “kirish yoʻlagi” koʻpincha atigi bir-ikki gradus kenglikda.', h: 'Tor yoʻlak.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Moon has no atmosphere, so landers there must use rockets for the whole descent.', e: 'True. With no air, there is nothing for a heat shield or parachute to push against.', h: 'No air, no drag.' },
    uz: { p: 'Oyda atmosfera yoʻq, shuning uchun u yerdagi qoʻnuvchi apparatlar butun pasayish davomida raketalardan foydalanishi kerak.', e: 'Toʻgʻri. Havo boʻlmasa, issiqlik qalqoni yoki parashyut tayanadigan hech narsa yoʻq.', h: 'Havo yoʻq — qarshilik yoʻq.' },
  },
  // 25
  {
    t: 'num', a: 37.9, u: '%', d: 2, tol: 0.02,
    en: { p: 'A rover weighs 9800 N on Earth and 3710 N on Mars. What percentage of its Earth weight does it have on Mars?', s: ['fraction = 3710 / 9800', '≈ 0.379', '≈ 37.9%'], e: 'Lighter on Mars, but its mass — and so its inertia — is unchanged.', h: 'Divide and convert to a percentage.' },
    uz: { p: 'Roverning Yerdagi ogʻirligi 9800 N, Marsdagisi 3710 N. Marsda u Yerdagi ogʻirligining necha foiziga ega?', s: ['ulush = 3710 / 9800', '≈ 0.379', '≈ 37.9%'], e: 'Marsda yengilroq, lekin uning massasi — demak inersiyasi — oʻzgarmaydi.', h: 'Boʻling va foizga aylantiring.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The Perseverance rover used “terrain-relative navigation” as it descended. What did this do?', o: ['It compared camera images with stored maps to steer away from dangerous rocks and slopes', 'It guided the rover by radio from Earth in real time', 'It measured the temperature of the ground', 'It aimed the parachute at the Sun'], e: 'This let it land in a hazardous crater that earlier landers could not have risked.', h: 'Seeing and steering on its own.' },
    uz: { p: 'Perseverance roveri pasayishda “relyefga nisbatan navigatsiya”dan foydalangan. Bu nima qilgan?', o: ['U xavfli toshlar va qiyaliklardan uzoqlashish uchun kamera tasvirlarini saqlangan xaritalar bilan solishtirgan', 'U roverni Yerdan real vaqtda radio orqali boshqargan', 'U yer haroratini oʻlchagan', 'U parashyutni Quyoshga qaratgan'], e: 'Bu unga oldingi apparatlar tavakkal qila olmaydigan xavfli kraterga qoʻnish imkonini bergan.', h: 'Oʻzi koʻrib, oʻzi boshqarish.' },
  },
]);

export const xMarsLanding: Lesson = {
  id: 'x-mars-landing',
  title: 'Landing on Mars',
  tagline: 'Seven minutes of terror',
  level: 3,
  hook: 'When a rover reaches Mars, the signal saying “entry has begun” arrives on Earth after the rover has already landed — or crashed. Everything in between it must do alone, in about seven minutes.',
  teaser: 'Next time: telescopes above the atmosphere, seeing the universe sharper than ever.',
  concepts: [
    { heading: 'A hard place to land', body: 'A lander arrives at about **5.4 km/s**, carrying around **15 million joules per kilogram**. Mars’s air is **less than 1%** as dense as Earth’s: enough to need a heat shield, too thin for parachutes to finish the job.' },
    { heading: 'Entry and parachutes', body: 'A **heat shield** sheds most of the speed by drag, **D = ½ρv²C_d A**, glowing as the air heats. A supersonic **parachute** then slows the lander, but its **terminal speed** v = √(2mg / (ρC_d A)) is still tens of metres per second.' },
    { heading: 'The last few metres', body: '**Descent rockets** provide F = m(g + a) to slow the final fall. Landers have also used **airbags** and a **sky crane** that lowers the rover on cables.' },
    { heading: 'On its own', body: 'Radio signals take up to about **22 minutes** each way, so the lander must run the whole sequence by itself, using radar and **terrain-relative navigation** to avoid hazards.' },
  ],
  formulas: [
    {
      name: 'Terminal speed under a parachute',
      expr: 'v = √(2mg / (ρ C_d A))',
      vars: [
        { sym: 'v', meaning: 'terminal speed', unit: 'm/s' },
        { sym: 'm', meaning: 'mass of the lander', unit: 'kg' },
        { sym: 'g', meaning: 'gravitational field strength (3.71 on Mars)', unit: 'N/kg' },
        { sym: 'ρ', meaning: 'air density', unit: 'kg/m³' },
        { sym: 'C_d', meaning: 'drag coefficient', unit: '—' },
        { sym: 'A', meaning: 'parachute area', unit: 'm²' },
      ],
      note: 'From weight = drag, D = ½ρv²C_d A. Descent rocket thrust F = m(g + a).',
    },
  ],
  visual: { kind: 'free-body', caption: 'At terminal speed the upward drag exactly balances the weight. In thin Martian air, balance is reached only at a high speed.' },
  worked: {
    title: 'A parachute on Mars and on Earth',
    steps: ['m = 1000 kg, C_d = 0.6, A = 360 m²', 'Mars: ρ = 0.010 kg/m³, g = 3.71 N/kg: v = √(7420 / 2.16) ≈ 58.6 m/s', 'Earth: ρ = 1.2 kg/m³, g = 9.8 N/kg: v = √(19 600 / 259.2) ≈ 8.7 m/s', 'On Mars, rockets must finish the job'],
  },
  objectives: ['Explain why landing on Mars is so difficult', 'Use the drag equation and terminal speed for entry and parachute descent', 'Describe the stages of a Mars landing and why it must be autonomous'],
  realWorld: 'In 2021 the Ingenuity helicopter, carried by Perseverance, became the first aircraft to fly on another planet — with rotors spinning very fast to bite the thin Martian air.',
  questions: mlQs.questions,
  review: ['Entry at about 5.4 km/s; Mars’s air is under 1% of Earth’s.', 'Heat shield drag, then a parachute with v = √(2mg / (ρC_d A)).', 'Rockets (F = m(g + a)), airbags or a sky crane finish the landing.', 'Signal delays force the lander to work entirely on its own.'],
};

export const xMarsLandingUz: LessonPack = {
  c: [
    ['Qoʻnish qiyin joy', 'Qoʻnuvchi apparat taxminan **5.4 km/s** tezlikda yetib keladi va **har kilogrammga taxminan 15 million joul** tashiydi. Mars havosi Yernikidan **1% dan kam** zich: issiqlik qalqoni kerak boʻladigan darajada, lekin parashyutlar ishni tugatishi uchun juda siyrak.'],
    ['Kirish va parashyutlar', '**Issiqlik qalqoni** havo qizigan sari choʻgʻlanib, tezlikning koʻp qismini qarshilik orqali yoʻqotadi: **D = ½ρv²C_d A**. Soʻng tovushdan tez **parashyut** apparatni sekinlashtiradi, lekin uning **chegaraviy tezligi** v = √(2mg / (ρC_d A)) hali ham soniyasiga oʻnlab metr.'],
    ['Oxirgi bir necha metr', '**Pasayish raketalari** oxirgi tushishni sekinlashtirish uchun F = m(g + a) beradi. Apparatlar, shuningdek, **havo yostiqlari** va roverni arqonlarda tushiradigan **osmon kranidan** foydalangan.'],
    ['Oʻz-oʻzidan', 'Radio signallar har tomonga taxminan **22 daqiqagacha** ketadi, shuning uchun apparat butun ketma-ketlikni oʻzi, xavflardan qochish uchun radar va **relyefga nisbatan navigatsiya**dan foydalanib bajarishi kerak.'],
  ],
  f: [{ n: 'Parashyut ostidagi chegaraviy tezlik', v: ['chegaraviy tezlik', 'qoʻnuvchi apparat massasi', 'gravitatsion maydon kuchlanganligi (Marsda 3.71)', 'havo zichligi', 'qarshilik koeffitsiyenti', 'parashyut yuzasi'], note: 'Ogʻirlik = qarshilik, D = ½ρv²C_d A dan. Pasayish raketasining tortish kuchi F = m(g + a).' }],
  cap: 'Chegaraviy tezlikda yuqoriga yoʻnalgan qarshilik ogʻirlikni aynan muvozanatlaydi. Siyrak Mars havosida muvozanatga faqat katta tezlikda erishiladi.',
  w: { t: 'Mars va Yerdagi parashyut', s: ['m = 1000 kg, C_d = 0.6, A = 360 m²', 'Marsda: ρ = 0.010 kg/m³, g = 3.71 N/kg: v = √(7420 / 2.16) ≈ 58.6 m/s', 'Yerda: ρ = 1.2 kg/m³, g = 9.8 N/kg: v = √(19 600 / 259.2) ≈ 8.7 m/s', 'Marsda ishni raketalar tugatishi kerak'] },
  obj: ['Nima uchun Marsga qoʻnish juda qiyin ekanini tushuntirish', 'Kirish va parashyut bilan pasayish uchun qarshilik tenglamasi va chegaraviy tezlikdan foydalanish', 'Marsga qoʻnish bosqichlarini va nima uchun u avtonom boʻlishi kerakligini tasvirlash'],
  rw: '2021 yilda Perseverance olib borgan Ingenuity vertolyoti boshqa sayyorada uchgan birinchi uchish apparati boʻldi — siyrak Mars havosiga “tayanish” uchun uning rotorlari juda tez aylangan.',
  r: ['Taxminan 5.4 km/s da kirish; Mars havosi Yernikining 1% idan kam.', 'Issiqlik qalqoni qarshiligi, soʻng v = √(2mg / (ρC_d A)) li parashyut.', 'Qoʻnishni raketalar (F = m(g + a)), havo yostiqlari yoki osmon krani tugatadi.', 'Signal kechikishlari apparatni butunlay oʻzi ishlashga majbur qiladi.'],
  hk: 'Rover Marsga yetib kelganda “kirish boshlandi” degan signal Yerga rover allaqachon qoʻngan — yoki qulagan paytda yetib keladi. Oraliqdagi hamma narsani u taxminan yetti daqiqada yolgʻiz bajarishi kerak.',
  tz: 'Keyingi safar: atmosferadan yuqoridagi teleskoplar — koinotni hech qachon boʻlmaganidek aniq koʻrish.',
  q: mlQs.uz,
};

// ─────────────────────────────── Space Telescopes ───────────────────────────────

const stQs = bank('x-space-telescopes', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why are some of the most powerful telescopes placed in space?', o: ['Above the atmosphere there is no blurring, and ultraviolet, infrared and X-rays are not absorbed', 'Space telescopes are closer to the stars', 'There is more light in space', 'Telescopes are cheaper to build in space'], e: 'The atmosphere twinkles, glows and blocks many wavelengths; space removes all three problems.', h: 'What does the air do to light?' },
    uz: { p: 'Nima uchun eng kuchli teleskoplarning baʼzilari koinotga joylashtiriladi?', o: ['Atmosferadan yuqorida xiralashish yoʻq, ultrabinafsha, infraqizil va rentgen nurlari esa yutilmaydi', 'Kosmik teleskoplar yulduzlarga yaqinroq', 'Koinotda yorugʻlik koʻproq', 'Teleskoplarni koinotda qurish arzonroq'], e: 'Atmosfera miltillaydi, nur sochadi va koʻp toʻlqin uzunliklarini toʻsadi; koinot uchala muammoni ham yoʻqotadi.', h: 'Havo yorugʻlikka nima qiladi?' },
  },
  // 2
  {
    t: 'num', a: 2.54e-7, u: 'rad', d: 2, tol: 0.02,
    en: { p: 'The Hubble Space Telescope has a 2.4 m mirror. What is its smallest resolvable angle for light of wavelength 500 nm? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 5.0 × 10⁻⁷ / 2.4', '≈ 2.54 × 10⁻⁷ rad'], e: 'Diffraction at the mirror’s edge sets this limit, however perfect the optics.', h: 'Use metres for both λ and D.' },
    uz: { p: 'Xabbl kosmik teleskopining koʻzgusi 2.4 m. Toʻlqin uzunligi 500 nm boʻlgan yorugʻlik uchun uning eng kichik ajrata oladigan burchagi qancha? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 5.0 × 10⁻⁷ / 2.4', '≈ 2.54 × 10⁻⁷ rad'], e: 'Optika qanchalik mukammal boʻlmasin, bu chegarani koʻzgu chetidagi difraksiya belgilaydi.', h: 'λ va D ni metrlarda oling.' },
  },
  // 3
  {
    t: 'num', a: 0.052, u: 'arcsec', d: 2, tol: 0.03,
    en: { p: 'Convert 2.54 × 10⁻⁷ rad into arcseconds. (1 rad ≈ 206 265 arcseconds)', s: ['θ = 2.54 × 10⁻⁷ × 206 265', '≈ 0.052 arcsec'], e: 'About twenty times sharper than the typical blurring caused by the air above a ground telescope.', h: 'Multiply by 206 265.' },
    uz: { u: 'yoy soniya', p: '2.54 × 10⁻⁷ rad ni yoy soniyalariga aylantiring. (1 rad ≈ 206 265 yoy soniya)', s: ['θ = 2.54 × 10⁻⁷ × 206 265', '≈ 0.052 yoy soniya'], e: 'Yer usti teleskopi ustidagi havo keltirib chiqaradigan odatiy xiralashishdan taxminan yigirma baravar aniqroq.', h: '206 265 ga koʻpaytiring.' },
  },
  // 4
  {
    t: 'num', a: 3.75e-7, u: 'rad', d: 2, tol: 0.02,
    en: { p: 'The James Webb Space Telescope has a 6.5 m mirror and observes infrared light of wavelength 2.0 μm. What is its smallest resolvable angle?', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 2.0 × 10⁻⁶ / 6.5', '≈ 3.75 × 10⁻⁷ rad'], e: 'Longer wavelengths need bigger mirrors for the same sharpness — one reason Webb’s mirror is so large.', h: 'Same formula, infrared wavelength.' },
    uz: { p: 'Jeyms Uebb kosmik teleskopining koʻzgusi 6.5 m va u toʻlqin uzunligi 2.0 μm boʻlgan infraqizil nurni kuzatadi. Uning eng kichik ajrata oladigan burchagi qancha?', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 2.0 × 10⁻⁶ / 6.5', '≈ 3.75 × 10⁻⁷ rad'], e: 'Uzunroq toʻlqin uzunliklari bir xil aniqlik uchun kattaroq koʻzgular talab qiladi — Uebb koʻzgusi shunchalik kattaligining sabablaridan biri.', h: 'Xuddi shu formula, infraqizil toʻlqin uzunligi.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must the James Webb Space Telescope be kept colder than about −220 °C?', o: ['It detects faint infrared heat from distant galaxies, and a warm telescope would glow in infrared and swamp the signal', 'Cold mirrors are lighter', 'Electronics only work when frozen', 'To stop the mirror from melting in sunlight'], e: 'A huge five-layer sunshield keeps the Sun’s heat off the mirror.', h: 'Warm objects glow in infrared.' },
    uz: { p: 'Nima uchun Jeyms Uebb kosmik teleskopi taxminan −220 °C dan sovuqroq saqlanishi kerak?', o: ['U uzoq galaktikalarning zaif infraqizil issiqligini qayd etadi, iliq teleskop esa infraqizilda nur sochib, signalni bosib ketardi', 'Sovuq koʻzgular yengilroq', 'Elektronika faqat muzlaganda ishlaydi', 'Koʻzgu quyosh nurida erib ketmasligi uchun'], e: 'Ulkan besh qatlamli quyosh soyaboni Quyosh issiqligini koʻzgudan uzoq tutadi.', h: 'Iliq jismlar infraqizilda nur sochadi.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Earth’s atmosphere blocks almost all X-rays and much of the ultraviolet and infrared light from space.', e: 'True. X-ray astronomy is only possible from above the atmosphere.', h: 'Our air is a filter.' },
    uz: { p: 'Yer atmosferasi koinotdan keladigan deyarli barcha rentgen nurlarini va ultrabinafsha hamda infraqizil yorugʻlikning koʻp qismini toʻsadi.', e: 'Toʻgʻri. Rentgen astronomiyasi faqat atmosferadan yuqorida mumkin.', h: 'Havomiz — filtr.' },
  },
  // 7
  {
    t: 'num', a: 97.5, u: 'm', d: 2, tol: 0.02,
    en: { p: 'How far apart must two objects on the Moon (3.84 × 10⁸ m away) be for Hubble (θ = 2.54 × 10⁻⁷ rad) to see them as separate?', s: ['s = d θ', '= 3.84 × 10⁸ × 2.54 × 10⁻⁷', '≈ 97.5 m'], e: 'So even Hubble cannot see the Apollo landers on the Moon — they are only a few metres across.', h: 'Arc length = distance × angle.' },
    uz: { p: 'Xabbl (θ = 2.54 × 10⁻⁷ rad) Oydagi (3.84 × 10⁸ m uzoqlikda) ikki jismni alohida koʻrishi uchun ular bir-biridan qanchalik uzoqda boʻlishi kerak?', s: ['s = d θ', '= 3.84 × 10⁸ × 2.54 × 10⁻⁷', '≈ 97.5 m'], e: 'Demak hatto Xabbl ham Oydagi Apollon qoʻnuvchi apparatlarini koʻra olmaydi — ularning oʻlchami atigi bir necha metr.', h: 'Yoy uzunligi = masofa × burchak.' },
  },
  // 8
  {
    t: 'num', a: 7.34, u: '', d: 2, tol: 0.02,
    en: { p: 'Light collected depends on mirror area. How many times more light does Webb’s 6.5 m mirror collect than Hubble’s 2.4 m mirror?', s: ['ratio = (D₁ / D₂)²', '= (6.5 / 2.4)²', '≈ 7.34'], e: 'More light means fainter, more distant objects can be seen.', h: 'Area ∝ diameter².' },
    uz: { p: 'Yigʻiladigan yorugʻlik koʻzgu yuzasiga bogʻliq. Uebbning 6.5 m li koʻzgusi Xabblning 2.4 m li koʻzgusidan necha baravar koʻp yorugʻlik yigʻadi?', s: ['nisbat = (D₁ / D₂)²', '= (6.5 / 2.4)²', '≈ 7.34'], e: 'Koʻproq yorugʻlik xiraroq, uzoqroq jismlarni koʻrish mumkinligini bildiradi.', h: 'Yuza ∝ diametr².' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each space telescope with what it does.', pairs: [['Hubble', 'visible and ultraviolet light from low Earth orbit'], ['James Webb', 'infrared light, 1.5 million km from Earth'], ['Chandra X-ray Observatory', 'X-rays from very hot gas and black holes'], ['The Gaia mission', 'measures the positions and distances of over a billion stars']], e: 'Each wavelength reveals a different side of the universe.', h: 'Visible, infrared, X-ray, mapping.' },
    uz: { p: 'Har bir kosmik teleskopni u bajaradigan ish bilan moslang.', pairs: [['Xabbl', 'past Yer orbitasidan koʻrinadigan va ultrabinafsha yorugʻlik'], ['Jeyms Uebb', 'Yerdan 1.5 million km uzoqlikdan infraqizil nur'], ['Chandra rentgen observatoriyasi', 'juda issiq gaz va qora tuynuklardan keladigan rentgen nurlari'], ['Gaia missiyasi', 'bir milliarddan ortiq yulduzning joylashuvi va masofasini oʻlchaydi']], e: 'Har bir toʻlqin uzunligi koinotning boshqa tomonini ochib beradi.', h: 'Koʻrinadigan, infraqizil, rentgen, xaritalash.' },
  },
  // 10
  {
    t: 'order', d: 1,
    en: { p: 'Put these from the shortest wavelength to the longest.', items: ['X-rays', 'Ultraviolet light', 'Visible light', 'Infrared radiation'], e: 'Different telescopes are built for different parts of this spectrum.', h: 'Highest photon energy first.' },
    uz: { p: 'Bularni eng qisqa toʻlqin uzunligidan eng uzunigacha tartiblang.', items: ['Rentgen nurlari', 'Ultrabinafsha yorugʻlik', 'Koʻrinadigan yorugʻlik', 'Infraqizil nurlanish'], e: 'Turli teleskoplar bu spektrning turli qismlari uchun quriladi.', h: 'Eng yuqori foton energiyasi birinchi.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Webb orbits the Sun about 1.5 million km beyond the Earth, near the point called L2. Why there?', o: ['The Sun, Earth and Moon stay on one side, so a single sunshield can keep the telescope permanently cold and dark', 'It is the closest point to the stars', 'Gravity is zero there', 'Radio signals are faster there'], e: 'At L2 the telescope keeps pace with the Earth around the Sun, staying far from Earth’s heat.', h: 'Keep all the warm things on one side.' },
    uz: { p: 'Uebb Quyosh atrofida Yerdan taxminan 1.5 million km narida, L2 deb ataladigan nuqta yaqinida aylanadi. Nima uchun aynan u yerda?', o: ['Quyosh, Yer va Oy bir tomonda qoladi, shuning uchun bitta quyosh soyaboni teleskopni doimo sovuq va qorongʻi saqlay oladi', 'Bu yulduzlarga eng yaqin nuqta', 'U yerda gravitatsiya nolga teng', 'U yerda radio signallar tezroq'], e: 'L2 da teleskop Quyosh atrofida Yer bilan bir maromda yuradi va Yer issiqligidan uzoqda qoladi.', h: 'Barcha iliq narsalarni bir tomonda saqlang.' },
  },
  // 12
  {
    t: 'num', a: 6.1, u: 'm', d: 2, tol: 0.02,
    en: { p: 'What mirror diameter would give a resolution of 1.0 × 10⁻⁷ rad for light of wavelength 500 nm? (D = 1.22 λ / θ)', s: ['D = 1.22 λ / θ', '= 1.22 × 5.0 × 10⁻⁷ / 1.0 × 10⁻⁷', '= 6.1 m'], e: 'Sharper vision always needs a bigger mirror.', h: 'Rearrange θ ≈ 1.22 λ / D.' },
    uz: { p: 'Toʻlqin uzunligi 500 nm boʻlgan yorugʻlik uchun 1.0 × 10⁻⁷ rad ajrata olish qobiliyatini qanday diametrli koʻzgu beradi? (D = 1.22 λ / θ)', s: ['D = 1.22 λ / θ', '= 1.22 × 5.0 × 10⁻⁷ / 1.0 × 10⁻⁷', '= 6.1 m'], e: 'Aniqroq koʻrish doimo kattaroq koʻzgu talab qiladi.', h: 'θ ≈ 1.22 λ / D ni ifodalang.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes telescope mirrors. Which line is wrong?', lines: ['A bigger mirror collects more light', 'A bigger mirror gives sharper images', 'For the same mirror, shorter wavelengths give poorer resolution', 'Space telescopes avoid the blurring caused by the air'], e: 'θ ≈ 1.22 λ / D: SHORTER wavelengths give a smaller θ, so BETTER resolution.', h: 'Look at λ in the formula.' },
    uz: { p: 'Oʻquvchi teleskop koʻzgularini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Kattaroq koʻzgu koʻproq yorugʻlik yigʻadi', 'Kattaroq koʻzgu aniqroq tasvir beradi', 'Bir xil koʻzgu uchun qisqaroq toʻlqin uzunliklari yomonroq ajrata olish qobiliyatini beradi', 'Kosmik teleskoplar havo keltirib chiqaradigan xiralashishdan qochadi'], e: 'θ ≈ 1.22 λ / D: QISQAROQ toʻlqin uzunliklari kichikroq θ, demak YAXSHIROQ ajrata olishni beradi.', h: 'Formuladagi λ ga qarang.' },
  },
  // 14
  {
    t: 'fill', a: 4, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Doubling a telescope mirror’s diameter collects ___ times as much light.', e: 'Area ∝ D², so 2² = 4.', h: 'Area grows with the square.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Teleskop koʻzgusi diametrini ikki baravar oshirish ___ baravar koʻp yorugʻlik yigʻadi.', e: 'Yuza ∝ D², demak 2² = 4.', h: 'Yuza kvadrat bilan oʻsadi.' },
  },
  // 15
  {
    t: 'num', a: 4.52e-12, u: 'W', d: 2, tol: 0.02,
    en: { p: 'Light from a faint star delivers 1.0 × 10⁻¹² W/m². Hubble’s mirror has an area of about 4.52 m². What power does it collect?', s: ['P = I A', '= 1.0 × 10⁻¹² × 4.52', '≈ 4.52 × 10⁻¹² W'], e: 'A few trillionths of a watt — detectors must count individual photons.', h: 'Intensity × area.' },
    uz: { p: 'Xira yulduz yorugʻligi 1.0 × 10⁻¹² W/m² keltiradi. Xabbl koʻzgusining yuzasi taxminan 4.52 m². U qanday quvvat yigʻadi?', s: ['P = I A', '= 1.0 × 10⁻¹² × 4.52', '≈ 4.52 × 10⁻¹² W'], e: 'Vattning bir necha trilliondan biri — detektorlar alohida fotonlarni sanashi kerak.', h: 'Intensivlik × yuza.' },
  },
  // 16
  {
    t: 'num', a: 1.14e7, u: 's⁻¹', d: 3, tol: 0.02,
    en: { p: 'Each 500 nm photon carries 3.98 × 10⁻¹⁹ J. How many photons per second make up 4.52 × 10⁻¹² W?', s: ['N = P / E', '= 4.52 × 10⁻¹² / 3.98 × 10⁻¹⁹', '≈ 1.14 × 10⁷ s⁻¹'], e: 'Still millions per second — enough to build a clear image over a long exposure.', h: 'Power divided by energy per photon.' },
    uz: { p: 'Har bir 500 nm foton 3.98 × 10⁻¹⁹ J tashiydi. 4.52 × 10⁻¹² W ni soniyasiga nechta foton tashkil qiladi?', s: ['N = P / E', '= 4.52 × 10⁻¹² / 3.98 × 10⁻¹⁹', '≈ 1.14 × 10⁷ s⁻¹'], e: 'Hali ham soniyasiga millionlab — uzoq ekspozitsiyada aniq tasvir yaratish uchun yetarli.', h: 'Quvvatni bitta foton energiyasiga boʻling.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Webb’s folded sunshield, once opened in space, is about the size of a tennis court.', e: 'True. It had to be folded to fit inside the rocket and unfolded perfectly after launch.', h: 'A giant parasol.' },
    uz: { p: 'Uebbning buklangan quyosh soyaboni koinotda ochilgach, taxminan tennis korti oʻlchamida boʻladi.', e: 'Toʻgʻri. Uni raketa ichiga sigʻdirish uchun buklash va uchirilgandan keyin mukammal ochish kerak boʻlgan.', h: 'Ulkan soyabon.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does Webb need to see in infrared to study the very first galaxies?', o: ['Their light has been stretched to much longer wavelengths by the expansion of the universe', 'The first galaxies only gave out infrared', 'Infrared travels faster than visible light', 'Visible light cannot travel through space'], e: 'This “redshift” moves visible and ultraviolet light from the early universe into the infrared.', h: 'Stretched light.' },
    uz: { p: 'Nima uchun Uebb eng birinchi galaktikalarni oʻrganish uchun infraqizilda koʻrishi kerak?', o: ['Ularning yorugʻligi koinot kengayishi tufayli ancha uzunroq toʻlqin uzunliklariga choʻzilgan', 'Birinchi galaktikalar faqat infraqizil nur chiqargan', 'Infraqizil koʻrinadigan yorugʻlikdan tezroq tarqaladi', 'Koʻrinadigan yorugʻlik koinot orqali tarqala olmaydi'], e: 'Bu “qizil siljish” ilk koinotdagi koʻrinadigan va ultrabinafsha yorugʻlikni infraqizil sohaga suradi.', h: 'Choʻzilgan yorugʻlik.' },
  },
  // 19
  {
    t: 'num', a: 5.5, u: 'μm', d: 2,
    en: { p: 'Light emitted at 0.50 μm by a galaxy with redshift z = 10 arrives stretched by a factor of (1 + z). What wavelength do we observe?', s: ['λ_obs = λ_emit (1 + z)', '= 0.50 × 11', '= 5.5 μm'], e: 'Green light leaves the galaxy; mid-infrared light arrives at Webb.', h: 'Multiply by 1 + z.' },
    uz: { p: 'Qizil siljishi z = 10 boʻlgan galaktika 0.50 μm da chiqargan yorugʻlik (1 + z) baravar choʻzilib yetib keladi. Biz qanday toʻlqin uzunligini kuzatamiz?', s: ['λ_kuz = λ_chiq (1 + z)', '= 0.50 × 11', '= 5.5 μm'], e: 'Galaktikadan yashil yorugʻlik chiqadi; Uebbga esa oʻrta infraqizil nur yetib keladi.', h: '1 + z ga koʻpaytiring.' },
  },
  // 20
  {
    t: 'num', a: 1.54e-3, u: 'rad', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in the optics lab, a 633 nm laser shines through a circular hole 0.50 mm across. What is the angular radius of the central bright disc? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 6.33 × 10⁻⁷ / 5.0 × 10⁻⁴', '≈ 1.54 × 10⁻³ rad'], e: 'The same diffraction limit that blurs a pinhole also limits a giant telescope mirror.', h: 'Same formula, a tiny aperture.' },
    uz: { p: 'Amaliy: optika laboratoriyasida 633 nm lazer diametri 0.50 mm boʻlgan dumaloq teshikdan oʻtadi. Markaziy yorqin diskning burchak radiusi qancha? (θ ≈ 1.22 λ / D)', s: ['θ ≈ 1.22 λ / D', '= 1.22 × 6.33 × 10⁻⁷ / 5.0 × 10⁻⁴', '≈ 1.54 × 10⁻³ rad'], e: 'Kichik teshikni xiralashtiradigan difraksiya chegarasi ulkan teleskop koʻzgusini ham cheklaydi.', h: 'Xuddi shu formula, juda kichik tirqish.' },
  },
  // 21
  {
    t: 'num', a: 3.09, u: 'mm', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: on a screen 2.0 m from that hole, what is the radius of the central bright disc? (r = L θ, θ = 1.54 × 10⁻³ rad)', s: ['r = L θ', '= 2.0 × 1.54 × 10⁻³', '≈ 3.09 mm'], e: 'Measuring this radius lets you check the 1.22 λ / D rule yourself.', h: 'Distance × angle.' },
    uz: { p: 'Amaliy: oʻsha teshikdan 2.0 m uzoqlikdagi ekranda markaziy yorqin diskning radiusi qancha? (r = L θ, θ = 1.54 × 10⁻³ rad)', s: ['r = L θ', '= 2.0 × 1.54 × 10⁻³', '≈ 3.09 mm'], e: 'Bu radiusni oʻlchash 1.22 λ / D qoidasini oʻzingiz tekshirish imkonini beradi.', h: 'Masofa × burchak.' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Astronauts repaired and upgraded Hubble five times. Why can they not do the same for Webb?', o: ['Webb is 1.5 million km away, far beyond the reach of crewed spacecraft', 'Webb has no doors', 'Webb is too cold for tools', 'Webb is made of glass'], e: 'Hubble is in low Earth orbit; Webb had to work perfectly first time.', h: 'Think about distance.' },
    uz: { p: 'Astronavtlar Xabblni besh marta taʼmirlagan va yangilagan. Nima uchun ular Uebb uchun xuddi shunday qila olmaydi?', o: ['Uebb 1.5 million km uzoqlikda, ekipajli kosmik kemalar yeta oladigan masofadan ancha narida', 'Uebbning eshiklari yoʻq', 'Uebb asboblar uchun juda sovuq', 'Uebb shishadan yasalgan'], e: 'Xabbl past Yer orbitasida; Uebb esa birinchi urinishdayoq mukammal ishlashi kerak edi.', h: 'Masofa haqida oʻylang.' },
  },
  // 23
  {
    t: 'num', a: 95, u: 'min', d: 3, tol: 0.02,
    en: { p: 'Hubble orbits at r = 6.91 × 10⁶ m. What is its orbital period in minutes? (T = 2π√(r³ / GM), GM = 4.0 × 10¹⁴ m³/s²)', s: ['T = 2π √((6.91 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 5707 s', '≈ 95 min'], e: 'Hubble circles the Earth about fifteen times a day, so the Earth often blocks its view.', h: 'Then convert to minutes.' },
    uz: { p: 'Xabbl r = 6.91 × 10⁶ m da aylanadi. Uning aylanish davri necha daqiqa? (T = 2π√(r³ / GM), GM = 4.0 × 10¹⁴ m³/s²)', s: ['T = 2π √((6.91 × 10⁶)³ / 4.0 × 10¹⁴)', '≈ 5707 s', '≈ 95 min'], e: 'Xabbl Yerni kuniga taxminan oʻn besh marta aylanadi, shuning uchun Yer koʻpincha uning koʻrinishini toʻsadi.', h: 'Soʻng daqiqalarga aylantiring.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Adaptive optics lets some large ground-based telescopes correct much of the atmospheric blurring, using a deformable mirror.', e: 'True. The mirror changes shape hundreds of times a second to undo the twinkling.', h: 'A mirror that moves.' },
    uz: { p: 'Adaptiv optika baʼzi katta yer usti teleskoplariga deformatsiyalanuvchi koʻzgu yordamida atmosfera xiralashishining koʻp qismini tuzatish imkonini beradi.', e: 'Toʻgʻri. Koʻzgu miltillashni bartaraf etish uchun soniyasiga yuzlab marta shaklini oʻzgartiradi.', h: 'Harakatlanadigan koʻzgu.' },
  },
  // 25
  {
    t: 'num', a: 4.85e-6, u: 'rad', d: 1, tol: 0.02,
    en: { p: 'The air above a good ground site blurs images to about 1 arcsecond. What is that in radians? (1 rad ≈ 206 265 arcseconds)', s: ['θ = 1 / 206 265', '≈ 4.85 × 10⁻⁶ rad'], e: 'About twenty times worse than Hubble’s diffraction limit.', h: 'Divide by 206 265.' },
    uz: { p: 'Yaxshi yer usti joyi ustidagi havo tasvirlarni taxminan 1 yoy soniyagacha xiralashtiradi. Bu necha radian? (1 rad ≈ 206 265 yoy soniya)', s: ['θ = 1 / 206 265', '≈ 4.85 × 10⁻⁶ rad'], e: 'Xabblning difraksiya chegarasidan taxminan yigirma baravar yomonroq.', h: '206 265 ga boʻling.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why do X-ray telescopes use mirrors set at very shallow, grazing angles?', o: ['X-rays pass straight into ordinary mirrors; they only reflect when they skim the surface at a shallow angle', 'X-rays are too weak to reach a normal mirror', 'Grazing mirrors are cheaper', 'X-rays travel in curves'], e: 'Nested barrel-shaped mirrors guide the X-rays gently to a focus.', h: 'Like a stone skipping on water.' },
    uz: { p: 'Nima uchun rentgen teleskoplari juda yotiq, sirpanuvchi burchaklarda oʻrnatilgan koʻzgulardan foydalanadi?', o: ['Rentgen nurlari oddiy koʻzgularga toʻgʻri kirib ketadi; ular faqat sirtni yotiq burchakda sirpanib oʻtganda qaytadi', 'Rentgen nurlari oddiy koʻzguga yetish uchun juda kuchsiz', 'Sirpanuvchi koʻzgular arzonroq', 'Rentgen nurlari egri chiziqlar boʻylab tarqaladi'], e: 'Ichma-ich joylashgan bochkasimon koʻzgular rentgen nurlarini fokusga ohista yoʻnaltiradi.', h: 'Suv ustida sakrayotgan tosh kabi.' },
  },
]);

export const xSpaceTelescopes: Lesson = {
  id: 'x-space-telescopes',
  title: 'Space Telescopes',
  tagline: 'Seeing the universe from above the air',
  level: 3,
  hook: 'Stars twinkle because our air is always moving. Lift a telescope above that air and the twinkle vanishes — and with it, a whole new universe of X-rays, ultraviolet and infrared light appears.',
  teaser: 'Next time: sailing through space on nothing but sunlight.',
  concepts: [
    { heading: 'Why go to space', body: 'The atmosphere **blurs** images (about 1 arcsecond at good sites), **glows**, and **absorbs** X-rays and much ultraviolet and infrared light. A telescope in space avoids all three.' },
    { heading: 'The diffraction limit', body: 'Even a perfect mirror cannot see detail finer than **θ ≈ 1.22 λ / D**. Bigger mirrors and shorter wavelengths give sharper images: Hubble’s 2.4 m mirror resolves about 0.05 arcseconds in visible light.' },
    { heading: 'Collecting light', body: 'Light gathered grows with mirror area, **∝ D²**. Webb’s 6.5 m mirror collects over seven times as much as Hubble’s, so it can see fainter, more distant galaxies whose light has been **redshifted** into the infrared.' },
    { heading: 'Different telescopes, different jobs', body: '**Hubble** works in visible and ultraviolet light from low orbit; **Webb**, cold at L2, works in infrared; **Chandra** uses grazing mirrors for X-rays; **Gaia** maps a billion stars.' },
  ],
  formulas: [
    {
      name: 'Diffraction-limited resolution',
      expr: 'θ ≈ 1.22 λ / D',
      vars: [
        { sym: 'θ', meaning: 'smallest resolvable angle', unit: 'rad' },
        { sym: 'λ', meaning: 'wavelength of the light', unit: 'm' },
        { sym: 'D', meaning: 'diameter of the mirror or lens', unit: 'm' },
      ],
      note: '1 rad ≈ 206 265 arcseconds. Light collected ∝ D².',
    },
  ],
  visual: { kind: 'diffraction', caption: 'Light passing through any opening spreads out. The wider the opening compared with the wavelength, the less it spreads — so bigger mirrors see finer detail.' },
  worked: {
    title: 'How sharp is Hubble?',
    steps: ['D = 2.4 m, λ = 500 nm = 5.0 × 10⁻⁷ m', 'θ ≈ 1.22 λ / D = 1.22 × 5.0 × 10⁻⁷ / 2.4 ≈ 2.54 × 10⁻⁷ rad', 'In arcseconds: 2.54 × 10⁻⁷ × 206 265 ≈ 0.052 arcsec', 'About 20 times sharper than the 1 arcsec blurring of the air'],
  },
  objectives: ['Explain the advantages of placing telescopes in space', 'Use θ ≈ 1.22 λ / D and the D² rule for light gathering', 'Compare space telescopes working at different wavelengths'],
  realWorld: 'The Hubble Deep Field — ten days of staring at a tiny, apparently empty patch of sky — revealed around 3000 galaxies, changing our picture of how crowded the universe is.',
  questions: stQs.questions,
  review: ['Space avoids atmospheric blurring, glow and absorption.', 'θ ≈ 1.22 λ / D: bigger mirrors, shorter wavelengths, sharper images.', 'Light collected ∝ D²; redshift moves early-universe light into the infrared.', 'Hubble, Webb, Chandra and Gaia each cover different wavelengths and jobs.'],
};

export const xSpaceTelescopesUz: LessonPack = {
  c: [
    ['Nima uchun koinotga', 'Atmosfera tasvirlarni **xiralashtiradi** (yaxshi joylarda taxminan 1 yoy soniya), **nur sochadi** va rentgen nurlarini hamda ultrabinafsha va infraqizil yorugʻlikning koʻp qismini **yutadi**. Koinotdagi teleskop uchalasidan ham qochadi.'],
    ['Difraksiya chegarasi', 'Hatto mukammal koʻzgu ham **θ ≈ 1.22 λ / D** dan nozikroq tafsilotlarni koʻra olmaydi. Kattaroq koʻzgular va qisqaroq toʻlqin uzunliklari aniqroq tasvir beradi: Xabblning 2.4 m li koʻzgusi koʻrinadigan yorugʻlikda taxminan 0.05 yoy soniyani ajrata oladi.'],
    ['Yorugʻlik yigʻish', 'Yigʻilgan yorugʻlik koʻzgu yuzasi bilan **∝ D²** oʻsadi. Uebbning 6.5 m li koʻzgusi Xabblnikidan yetti baravardan koʻp yigʻadi, shuning uchun u yorugʻligi infraqizilga **qizil siljigan** xiraroq, uzoqroq galaktikalarni koʻra oladi.'],
    ['Turli teleskoplar, turli vazifalar', '**Xabbl** past orbitadan koʻrinadigan va ultrabinafsha yorugʻlikda ishlaydi; L2 dagi sovuq **Uebb** infraqizilda ishlaydi; **Chandra** rentgen nurlari uchun sirpanuvchi koʻzgulardan foydalanadi; **Gaia** milliard yulduzni xaritalaydi.'],
  ],
  f: [{ n: 'Difraksiya bilan cheklangan ajrata olish', v: ['eng kichik ajrata olinadigan burchak', 'yorugʻlikning toʻlqin uzunligi', 'koʻzgu yoki linza diametri'], note: '1 rad ≈ 206 265 yoy soniya. Yigʻilgan yorugʻlik ∝ D².' }],
  cap: 'Har qanday tirqishdan oʻtgan yorugʻlik yoyiladi. Tirqish toʻlqin uzunligiga nisbatan qanchalik keng boʻlsa, u shunchalik kam yoyiladi — shuning uchun kattaroq koʻzgular nozikroq tafsilotlarni koʻradi.',
  w: { t: 'Xabbl qanchalik aniq koʻradi?', s: ['D = 2.4 m, λ = 500 nm = 5.0 × 10⁻⁷ m', 'θ ≈ 1.22 λ / D = 1.22 × 5.0 × 10⁻⁷ / 2.4 ≈ 2.54 × 10⁻⁷ rad', 'Yoy soniyalarda: 2.54 × 10⁻⁷ × 206 265 ≈ 0.052 yoy soniya', 'Havoning 1 yoy soniyalik xiralashishidan taxminan 20 baravar aniqroq'] },
  obj: ['Teleskoplarni koinotga joylashtirishning afzalliklarini tushuntirish', 'θ ≈ 1.22 λ / D va yorugʻlik yigʻish uchun D² qoidasidan foydalanish', 'Turli toʻlqin uzunliklarida ishlaydigan kosmik teleskoplarni solishtirish'],
  rw: 'Xabbl chuqur maydoni — osmonning kichkina, boʻsh koʻringan qismiga oʻn kun tikilish — taxminan 3000 galaktikani ochib berdi va koinot qanchalik gavjum ekani haqidagi tasavvurimizni oʻzgartirdi.',
  r: ['Koinot atmosfera xiralashishi, nur sochishi va yutilishidan qochadi.', 'θ ≈ 1.22 λ / D: kattaroq koʻzgular, qisqaroq toʻlqinlar — aniqroq tasvirlar.', 'Yigʻilgan yorugʻlik ∝ D²; qizil siljish ilk koinot yorugʻligini infraqizilga suradi.', 'Xabbl, Uebb, Chandra va Gaia har biri turli toʻlqin uzunliklari va vazifalarni qamraydi.'],
  hk: 'Yulduzlar havomiz doimo harakatda boʻlgani uchun miltillaydi. Teleskopni bu havodan yuqoriga koʻtaring — miltillash yoʻqoladi va u bilan birga rentgen, ultrabinafsha va infraqizil nurlarning butun yangi koinoti paydo boʻladi.',
  tz: 'Keyingi safar: faqat quyosh nurida koinot boʻylab suzish.',
  q: stQs.uz,
};

// ─────────────────────────────── Solar Sails ───────────────────────────────

const sailQs = bank('x-solar-sails', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does a solar sail move a spacecraft?', o: ['Photons of sunlight carry momentum; when they bounce off the shiny sail, they push it', 'The solar wind blows it like a boat’s sail', 'Sunlight heats the sail and makes it expand', 'The sail burns the sunlight as fuel'], e: 'Light has no mass, but it does carry momentum, p = E / c.', h: 'Light pushes.' },
    uz: { p: 'Quyosh yelkani kosmik kemani qanday harakatlantiradi?', o: ['Quyosh nuri fotonlari impuls tashiydi; ular yaltiroq yelkandan qaytganda uni itaradi', 'Quyosh shamoli uni qayiq yelkani kabi puflaydi', 'Quyosh nuri yelkanni qizdirib, kengaytiradi', 'Yelkan quyosh nurini yoqilgʻi sifatida yoqadi'], e: 'Yorugʻlikning massasi yoʻq, lekin u impuls tashiydi, p = E / c.', h: 'Yorugʻlik itaradi.' },
  },
  // 2
  {
    t: 'num', a: 9.07e-4, u: 'N', d: 2, tol: 0.02,
    en: { p: 'Near Earth, sunlight has an intensity of 1360 W/m². What force does it exert on a perfectly reflecting 100 m² sail facing the Sun? (F = 2IA / c, c = 3.0 × 10⁸ m/s)', s: ['F = 2 I A / c', '= 2 × 1360 × 100 / 3.0 × 10⁸', '≈ 9.07 × 10⁻⁴ N'], e: 'Less than a millinewton — about the weight of a small grain of rice.', h: 'Reflection doubles the push.' },
    uz: { p: 'Yer yaqinida quyosh nurining intensivligi 1360 W/m². U Quyoshga qaragan, nurni mukammal qaytaradigan 100 m² yelkanga qanday kuch bilan taʼsir qiladi? (F = 2IA / c, c = 3.0 × 10⁸ m/s)', s: ['F = 2 I A / c', '= 2 × 1360 × 100 / 3.0 × 10⁸', '≈ 9.07 × 10⁻⁴ N'], e: 'Millinyutondan kam — kichik guruch donasining ogʻirligicha.', h: 'Qaytish itarishni ikki baravar oshiradi.' },
  },
  // 3
  {
    t: 'num', a: 9.07e-6, u: 'Pa', d: 2, tol: 0.02,
    en: { p: 'What radiation pressure does sunlight exert on a perfect reflector near Earth? (p = 2I / c)', s: ['p = 2I / c', '= 2 × 1360 / 3.0 × 10⁸', '≈ 9.07 × 10⁻⁶ Pa'], e: 'About ten billion times smaller than atmospheric pressure.', h: 'Force per square metre.' },
    uz: { p: 'Yer yaqinida quyosh nuri mukammal qaytaruvchiga qanday nurlanish bosimi beradi? (p = 2I / c)', s: ['p = 2I / c', '= 2 × 1360 / 3.0 × 10⁸', '≈ 9.07 × 10⁻⁶ Pa'], e: 'Atmosfera bosimidan taxminan oʻn milliard baravar kichik.', h: 'Kvadrat metrga kuch.' },
  },
  // 4
  {
    t: 'num', a: 1.78e-3, u: 'N', d: 2, tol: 0.02,
    en: { p: 'Japan’s IKAROS sail had an area of about 196 m². What force would sunlight give it near Earth, assuming perfect reflection?', s: ['F = 2 I A / c', '= 2 × 1360 × 196 / 3.0 × 10⁸', '≈ 1.78 × 10⁻³ N'], e: 'Tiny, but IKAROS measured it — the first proof of solar sailing between the planets.', h: 'Same formula, bigger area.' },
    uz: { p: 'Yaponiyaning IKAROS yelkanining yuzasi taxminan 196 m² boʻlgan. Mukammal qaytarishni faraz qilsak, Yer yaqinida quyosh nuri unga qanday kuch berardi?', s: ['F = 2 I A / c', '= 2 × 1360 × 196 / 3.0 × 10⁸', '≈ 1.78 × 10⁻³ N'], e: 'Juda kichik, lekin IKAROS uni oʻlchadi — sayyoralar orasida quyosh yelkani bilan suzishning birinchi isboti.', h: 'Xuddi shu formula, kattaroq yuza.' },
  },
  // 5
  {
    t: 'num', a: 9.07e-5, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'The 9.07 × 10⁻⁴ N push acts on a 10 kg sailcraft. What is its acceleration?', s: ['a = F / m', '= 9.07 × 10⁻⁴ / 10', '≈ 9.07 × 10⁻⁵ m/s²'], e: 'About one hundred-thousandth of g — but it never runs out.', h: 'a = F / m.' },
    uz: { p: '9.07 × 10⁻⁴ N itarish 10 kg li yelkanli kemaga taʼsir qiladi. Uning tezlanishi qancha?', s: ['a = F / m', '= 9.07 × 10⁻⁴ / 10', '≈ 9.07 × 10⁻⁵ m/s²'], e: 'g ning taxminan yuz mingdan biri — lekin u hech qachon tugamaydi.', h: 'a = F / m.' },
  },
  // 6
  {
    t: 'num', a: 2860, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'If that acceleration (9.07 × 10⁻⁵ m/s²) continued for a year (3.15 × 10⁷ s), what speed change would it give?', s: ['Δv = a t', '= 9.07 × 10⁻⁵ × 3.15 × 10⁷', '≈ 2860 m/s'], e: 'Nearly 3 km/s without a single gram of propellant.', h: 'Δv = at.' },
    uz: { p: 'Agar bu tezlanish (9.07 × 10⁻⁵ m/s²) bir yil (3.15 × 10⁷ s) davom etsa, u qanday tezlik oʻzgarishini berardi?', s: ['Δv = a t', '= 9.07 × 10⁻⁵ × 3.15 × 10⁷', '≈ 2860 m/s'], e: 'Bir gramm ham yoqilgʻisiz qariyb 3 km/s.', h: 'Δv = at.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A black sail that absorbs all the light gets only half the push of a perfectly reflecting sail.', e: 'True. Absorbed light gives up its momentum once; reflected light reverses, giving twice the change in momentum.', h: 'Stopping versus bouncing.' },
    uz: { p: 'Butun yorugʻlikni yutadigan qora yelkan mukammal qaytaruvchi yelkan itarishining atigi yarmini oladi.', e: 'Toʻgʻri. Yutilgan yorugʻlik impulsini bir marta beradi; qaytgan yorugʻlik yoʻnalishini oʻzgartirib, impulsni ikki baravar koʻp oʻzgartiradi.', h: 'Toʻxtash va qaytish.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does reflecting light push a sail twice as hard as absorbing it?', o: ['A reflected photon’s momentum reverses, so its change in momentum is twice that of a photon that simply stops', 'Reflected light is brighter', 'Absorbed light pulls the sail backwards', 'Reflection doubles the number of photons'], e: 'This is the same reason a ball that bounces off a wall pushes it harder than one that sticks.', h: 'Δp for a bounce is 2p.' },
    uz: { p: 'Nima uchun yorugʻlikni qaytarish yelkanni uni yutishdan ikki baravar kuchliroq itaradi?', o: ['Qaytgan foton impulsi teskariga oʻzgaradi, shuning uchun uning impuls oʻzgarishi shunchaki toʻxtagan fotonnikidan ikki baravar koʻp', 'Qaytgan yorugʻlik yorqinroq', 'Yutilgan yorugʻlik yelkanni orqaga tortadi', 'Qaytish fotonlar sonini ikki baravar oshiradi'], e: 'Devordan qaytgan toʻp unga yopishgan toʻpdan kuchliroq itarishi ham xuddi shu sababdan.', h: 'Qaytish uchun Δp = 2p.' },
  },
  // 9
  {
    t: 'num', a: 1.33e-27, u: 'kg m/s', d: 2, tol: 0.02,
    en: { p: 'A photon of green light carries 3.98 × 10⁻¹⁹ J. What is its momentum? (p = E / c)', s: ['p = E / c', '= 3.98 × 10⁻¹⁹ / 3.0 × 10⁸', '≈ 1.33 × 10⁻²⁷ kg m/s'], e: 'Unimaginably small — but a sail is struck by enormous numbers of photons every second.', h: 'p = E / c.' },
    uz: { p: 'Yashil yorugʻlik fotoni 3.98 × 10⁻¹⁹ J tashiydi. Uning impulsi qancha? (p = E / c)', s: ['p = E / c', '= 3.98 × 10⁻¹⁹ / 3.0 × 10⁸', '≈ 1.33 × 10⁻²⁷ kg m/s'], e: 'Tasavvur qilib boʻlmaydigan darajada kichik — lekin yelkanga har soniyada juda koʻp fotonlar uriladi.', h: 'p = E / c.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each idea with its formula or meaning.', pairs: [['Photon momentum', 'equal to its energy divided by c'], ['Force on a reflecting sail', 'equal to 2IA / c'], ['Force on an absorbing sail', 'equal to IA / c'], ['Areal density', 'the mass of the sail per square metre']], e: 'A good sail needs a high reflectivity and a very low areal density.', h: 'Momentum, bounce, stop, lightness.' },
    uz: { p: 'Har bir gʻoyani uning formulasi yoki maʼnosi bilan moslang.', pairs: [['Foton impulsi', 'energiyasini c ga boʻlinganiga teng'], ['Qaytaruvchi yelkanga kuch', '2IA / c ga teng'], ['Yutuvchi yelkanga kuch', 'IA / c ga teng'], ['Sirt zichligi', 'yelkanning bir kvadrat metriga toʻgʻri keladigan massa']], e: 'Yaxshi yelkanga yuqori qaytaruvchanlik va juda past sirt zichligi kerak.', h: 'Impuls, qaytish, toʻxtash, yengillik.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put these positions in order from the largest push on a sail to the smallest.', items: ['At 0.5 AU from the Sun', 'At 1 AU from the Sun', 'At 2 AU from the Sun', 'At 5 AU from the Sun'], e: 'The push falls with the square of the distance, like the sunlight itself.', h: 'Closest to the Sun first.' },
    uz: { p: 'Bu joylarni yelkanga eng katta itarishdan eng kichigigacha tartiblang.', items: ['Quyoshdan 0.5 a.b. uzoqlikda', 'Quyoshdan 1 a.b. uzoqlikda', 'Quyoshdan 2 a.b. uzoqlikda', 'Quyoshdan 5 a.b. uzoqlikda'], e: 'Itarish quyosh nurining oʻzi kabi masofa kvadratiga teskari kamayadi.', h: 'Quyoshga eng yaqini birinchi.' },
  },
  // 12
  {
    t: 'num', a: 2.27e-4, u: 'N', d: 2, tol: 0.02,
    en: { p: 'The 100 m² sail feels 9.07 × 10⁻⁴ N at 1 AU. What force does it feel at 2 AU?', s: ['F ∝ 1 / d²', 'F = 9.07 × 10⁻⁴ / 2²', '≈ 2.27 × 10⁻⁴ N'], e: 'Twice as far, a quarter of the push.', h: 'Inverse square.' },
    uz: { p: '100 m² li yelkan 1 a.b. da 9.07 × 10⁻⁴ N sezadi. 2 a.b. da u qanday kuch sezadi?', s: ['F ∝ 1 / d²', 'F = 9.07 × 10⁻⁴ / 2²', '≈ 2.27 × 10⁻⁴ N'], e: 'Ikki baravar uzoqda — itarishning toʻrtdan biri.', h: 'Teskari kvadrat.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes solar sails. Which line is wrong?', lines: ['Light carries momentum', 'A reflecting sail gets twice the push of an absorbing one', 'Solar sails work best far from the Sun', 'Sails must be extremely thin and light'], e: 'Sunlight weakens with the square of distance, so sails work BEST close to the Sun.', h: 'Where is the sunlight strongest?' },
    uz: { p: 'Oʻquvchi quyosh yelkanlarini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Yorugʻlik impuls tashiydi', 'Qaytaruvchi yelkan yutuvchi yelkandan ikki baravar koʻp itarish oladi', 'Quyosh yelkanlari Quyoshdan uzoqda eng yaxshi ishlaydi', 'Yelkanlar juda yupqa va yengil boʻlishi kerak'], e: 'Quyosh nuri masofa kvadratiga teskari kuchsizlanadi, shuning uchun yelkanlar Quyoshga yaqinda ENG YAXSHI ishlaydi.', h: 'Quyosh nuri qayerda eng kuchli?' },
  },
  // 14
  {
    t: 'fill', a: 1, u: 'N', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A beam of light with a power of 3.0 × 10⁸ W that is completely absorbed exerts a force of ___ N.', e: 'F = P / c = 3.0 × 10⁸ / 3.0 × 10⁸ = 1 N: three hundred million watts for one newton!', h: 'F = P / c for absorption.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Quvvati 3.0 × 10⁸ W boʻlgan va butunlay yutiladigan yorugʻlik dastasi ___ N kuch bilan taʼsir qiladi.', e: 'F = P / c = 3.0 × 10⁸ / 3.0 × 10⁸ = 1 N: bir nyuton uchun uch yuz million vatt!', h: 'Yutilish uchun F = P / c.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are solar sails made from plastic film only a few micrometres thick, coated with aluminium?', o: ['The push is tiny, so the sail must be extremely light as well as very reflective', 'Thick sails would melt in sunlight', 'Aluminium attracts photons', 'Thin sails are stronger than thick ones'], e: 'Acceleration = force ÷ mass: every gram saved makes the sail faster.', h: 'a = F / m.' },
    uz: { p: 'Nima uchun quyosh yelkanlari alyuminiy bilan qoplangan, qalinligi atigi bir necha mikrometr boʻlgan plastik plyonkadan yasaladi?', o: ['Itarish juda kichik, shuning uchun yelkan juda yengil va juda yaxshi qaytaruvchi boʻlishi kerak', 'Qalin yelkanlar quyosh nurida erib ketardi', 'Alyuminiy fotonlarni tortadi', 'Yupqa yelkanlar qalinlaridan mustahkamroq'], e: 'Tezlanish = kuch ÷ massa: tejalgan har bir gramm yelkanni tezroq qiladi.', h: 'a = F / m.' },
  },
  // 16
  {
    t: 'num', a: 0.7, u: 'kg', d: 1,
    en: { p: 'A sail film has an areal density of 0.0070 kg/m². What is the mass of a 100 m² sail?', s: ['m = 0.0070 × 100', '= 0.7 kg'], e: 'A sail as big as a tennis court’s service area can weigh less than a bag of sugar.', h: 'Mass per area × area.' },
    uz: { p: 'Yelkan plyonkasining sirt zichligi 0.0070 kg/m². 100 m² li yelkanning massasi qancha?', s: ['m = 0.0070 × 100', '= 0.7 kg'], e: 'Tennis kortining katta qismidek yelkan bir xalta shakardan ham yengil boʻlishi mumkin.', h: 'Yuzaga massa × yuza.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'By tilting its sail, a sailcraft can spiral inwards towards the Sun as well as outwards.', e: 'True. Tilting the push to oppose the orbital motion removes energy, lowering the orbit — just as a boat can sail against the wind by tacking.', h: 'Direction of the push matters.' },
    uz: { p: 'Yelkanini ogʻdirib, yelkanli kema Quyoshdan uzoqlashibgina emas, unga qarab ichkariga spiral boʻylab ham harakatlana oladi.', e: 'Toʻgʻri. Itarishni orbital harakatga qarshi ogʻdirish energiyani olib, orbitani pasaytiradi — xuddi qayiq galsalar bilan shamolga qarshi suzganidek.', h: 'Itarish yoʻnalishi muhim.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a solar sailcraft steer?', o: ['By tilting the sail, so that part of the push acts along or against its orbital motion', 'With a rudder in the solar wind', 'By firing a large rocket engine', 'It cannot steer at all'], e: 'Small vanes or shifting weights turn the sail slowly over hours.', h: 'Angle the sail.' },
    uz: { p: 'Quyosh yelkanli kemasi qanday yoʻnaltiriladi?', o: ['Yelkanni ogʻdirib, itarishning bir qismi orbital harakat boʻylab yoki unga qarshi taʼsir qiladigan qilib', 'Quyosh shamolidagi rul bilan', 'Katta raketa dvigatelini yoqib', 'Uni umuman yoʻnaltirib boʻlmaydi'], e: 'Kichik qanotchalar yoki siljiydigan yuklar yelkanni soatlar davomida sekin buradi.', h: 'Yelkanni ogʻdiring.' },
  },
  // 19
  {
    t: 'num', a: 6.8e-4, u: 'N', d: 3, tol: 0.02,
    en: { p: 'Tilted at 30° to the sunlight, a perfect reflector feels F = F₀ cos² θ. If F₀ = 9.07 × 10⁻⁴ N, what is the force? (cos² 30° = 0.75)', s: ['F = F₀ cos² θ', '= 9.07 × 10⁻⁴ × 0.75', '≈ 6.8 × 10⁻⁴ N'], e: 'Tilting gives up some force but gains a sideways component for steering.', h: 'Multiply by 0.75.' },
    uz: { p: 'Quyosh nuriga 30° ogʻdirilgan mukammal qaytaruvchi F = F₀ cos² θ kuchni sezadi. F₀ = 9.07 × 10⁻⁴ N boʻlsa, kuch qancha? (cos² 30° = 0.75)', s: ['F = F₀ cos² θ', '= 9.07 × 10⁻⁴ × 0.75', '≈ 6.8 × 10⁻⁴ N'], e: 'Ogʻdirish kuchning bir qismidan voz kechadi, lekin yoʻnaltirish uchun yon tashkil etuvchini oladi.', h: '0.75 ga koʻpaytiring.' },
  },
  // 20
  {
    t: 'num', a: 2, u: 'N', d: 2, practical: true,
    en: { p: 'Practical: in the collisions lab, a 0.20 kg trolley moving at 0.50 m/s bounces straight back off a wall at 0.50 m/s. The bounce lasts 0.10 s. What average force acts on it?', s: ['Δp = 0.20 × 0.50 − (−0.20 × 0.50) = 0.20 kg m/s', 'F = Δp / t = 0.20 / 0.10', '= 2 N'], e: 'If the trolley had stopped dead instead of bouncing, the force would have been only 1 N.', h: 'The momentum reverses.' },
    uz: { p: 'Amaliy: toʻqnashuvlar laboratoriyasida 0.50 m/s tezlikdagi 0.20 kg li aravacha devordan 0.50 m/s tezlik bilan toʻgʻri orqaga qaytadi. Qaytish 0.10 s davom etadi. Unga qanday oʻrtacha kuch taʼsir qiladi?', s: ['Δp = 0.20 × 0.50 − (−0.20 × 0.50) = 0.20 kg m/s', 'F = Δp / t = 0.20 / 0.10', '= 2 N'], e: 'Agar aravacha qaytish oʻrniga darhol toʻxtaganida, kuch atigi 1 N boʻlardi.', h: 'Impuls teskariga oʻzgaradi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: how is the bouncing trolley like a photon reflecting off a sail?', o: ['Bouncing back reverses the momentum, giving twice the impulse of simply stopping', 'Both are made of light', 'Both have no mass', 'Both slow down the wall permanently'], e: 'Whether trolleys or photons, a bounce gives double the push.', h: 'Reverse versus stop.' },
    uz: { p: 'Amaliy: qaytayotgan aravacha yelkandan qaytayotgan fotonga qanday oʻxshaydi?', o: ['Orqaga qaytish impulsni teskariga oʻzgartirib, shunchaki toʻxtashdagidan ikki baravar koʻp kuch impulsi beradi', 'Ikkalasi ham yorugʻlikdan iborat', 'Ikkalasining ham massasi yoʻq', 'Ikkalasi ham devorni doimiy sekinlashtiradi'], e: 'Aravachalar boʻlsin yoki fotonlar — qaytish ikki baravar itarish beradi.', h: 'Teskariga oʻzgarish va toʻxtash.' },
  },
  // 22
  {
    t: 'num', a: 667, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A proposed laser sail would be pushed by a 1.0 × 10¹¹ W laser beam from Earth, fully reflected. What force would it feel? (F = 2P / c)', s: ['F = 2 P / c', '= 2 × 1.0 × 10¹¹ / 3.0 × 10⁸', '≈ 667 N'], e: 'Over 600 N on a sail weighing about a gram — an enormous acceleration.', h: 'Reflection: F = 2P / c.' },
    uz: { p: 'Taklif qilingan lazer yelkanini Yerdan 1.0 × 10¹¹ W lazer dastasi itarardi va nur toʻliq qaytardi. U qanday kuch sezardi? (F = 2P / c)', s: ['F = 2 P / c', '= 2 × 1.0 × 10¹¹ / 3.0 × 10⁸', '≈ 667 N'], e: 'Taxminan bir gramm keladigan yelkanga 600 N dan ortiq — ulkan tezlanish.', h: 'Qaytish: F = 2P / c.' },
  },
  // 23
  {
    t: 'num', a: 6.67e5, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'If that 667 N acts on a 1.0 g (0.0010 kg) laser sail, what is its acceleration?', s: ['a = F / m', '= 667 / 0.0010', '≈ 6.67 × 10⁵ m/s²'], e: 'Tens of thousands of g — only a tiny, rigid chip could survive it.', h: 'a = F / m.' },
    uz: { p: 'Agar oʻsha 667 N 1.0 g (0.0010 kg) li lazer yelkaniga taʼsir qilsa, uning tezlanishi qancha?', s: ['a = F / m', '= 667 / 0.0010', '≈ 6.67 × 10⁵ m/s²'], e: 'Oʻn minglab g — faqat kichkina, qattiq mikrosxema bunga bardosh bera olardi.', h: 'a = F / m.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Japan’s IKAROS spacecraft, launched in 2010, was the first to show solar sailing working between the planets.', e: 'True. It unfurled its sail on the way to Venus and measured the push of sunlight.', h: 'A first in 2010.' },
    uz: { p: '2010 yilda uchirilgan Yaponiyaning IKAROS kosmik kemasi sayyoralar orasida quyosh yelkani bilan suzish ishlashini birinchi boʻlib koʻrsatgan.', e: 'Toʻgʻri. U Veneraga yoʻlda yelkanini ochib, quyosh nurining itarishini oʻlchagan.', h: '2010 yilda birinchi.' },
  },
  // 25
  {
    t: 'num', a: 90, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long would the 6.67 × 10⁵ m/s² laser sail take to reach 20% of the speed of light (6.0 × 10⁷ m/s), ignoring relativity?', s: ['t = v / a', '= 6.0 × 10⁷ / 6.67 × 10⁵', '≈ 90 s'], e: 'At that speed it could cross the 4.2 light-years to the nearest star in about 20 years.', h: 't = v / a.' },
    uz: { p: 'Nisbiylikni hisobga olmaganda, 6.67 × 10⁵ m/s² li lazer yelkani yorugʻlik tezligining 20% iga (6.0 × 10⁷ m/s) yetishi uchun qancha vaqt kerak?', s: ['t = v / a', '= 6.0 × 10⁷ / 6.67 × 10⁵', '≈ 90 s'], e: 'Bunday tezlikda u eng yaqin yulduzgacha boʻlgan 4.2 yorugʻlik yilini taxminan 20 yilda bosib oʻtishi mumkin edi.', h: 't = v / a.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the biggest advantage of a solar sail over a rocket?', o: ['It needs no propellant, so it can keep accelerating for years', 'It gives a much larger thrust', 'It works best in the dark', 'It can launch from the ground'], e: 'The Sun provides the “fuel” for free, for as long as the sail survives.', h: 'Free, endless push.' },
    uz: { p: 'Quyosh yelkanining raketadan eng katta afzalligi nima?', o: ['Unga yoqilgʻi kerak emas, shuning uchun u yillab tezlanishda davom eta oladi', 'U ancha katta tortish kuchi beradi', 'U qorongʻida eng yaxshi ishlaydi', 'U yerdan uchira oladi'], e: 'Quyosh yelkan butun ekan “yoqilgʻi”ni tekin beradi.', h: 'Tekin, tugamaydigan itarish.' },
  },
]);

export const xSolarSails: Lesson = {
  id: 'x-solar-sails',
  title: 'Solar Sails',
  tagline: 'Sailing on sunlight',
  level: 3,
  hook: 'Sunlight has no mass, yet it pushes. Spread a sheet of mirror-like film wider than a house in space, and the Sun’s light alone can carry a spacecraft across the solar system — no fuel required.',
  teaser: 'Next time: the growing cloud of junk around the Earth, and why it worries every space agency.',
  concepts: [
    { heading: 'Light carries momentum', body: 'Each photon carries momentum **p = E / c**. When light is absorbed it gives up this momentum; when it is **reflected**, its momentum reverses, giving **twice** the push.' },
    { heading: 'The force on a sail', body: 'For a perfect reflector facing the Sun, **F = 2IA / c**. Near Earth (I ≈ 1360 W/m²) a 100 m² sail feels under a millinewton. The push falls with the **square of the distance** from the Sun.' },
    { heading: 'Light and patient', body: 'The force is tiny, so sails must be **extremely thin and light**: a few micrometres of aluminised plastic. But with **no propellant**, they can accelerate for years, building up kilometres per second.' },
    { heading: 'Steering and the future', body: 'Tilting the sail steers it, letting it spiral **outwards or inwards**. **IKAROS** proved the idea in 2010; powerful **laser sails** might one day reach the nearest stars.' },
  ],
  formulas: [
    {
      name: 'Force on a reflecting sail',
      expr: 'F = 2 I A / c',
      vars: [
        { sym: 'F', meaning: 'force from the light', unit: 'N' },
        { sym: 'I', meaning: 'intensity of the light', unit: 'W/m²' },
        { sym: 'A', meaning: 'sail area facing the light', unit: 'm²' },
        { sym: 'c', meaning: 'speed of light, 3.0 × 10⁸', unit: 'm/s' },
      ],
      note: 'For an absorbing surface F = IA / c. Photon momentum p = E / c. Near Earth I ≈ 1360 W/m².',
    },
  ],
  visual: { kind: 'spacecraft', caption: 'Move the craft away from the Sun and the sunlight on it weakens with the square of the distance — and so does the push on a solar sail.' },
  worked: {
    title: 'A year of sailing',
    steps: ['A = 100 m², I = 1360 W/m², perfect reflection', 'F = 2IA / c = 2 × 1360 × 100 / 3.0 × 10⁸ ≈ 9.07 × 10⁻⁴ N', 'For a 10 kg craft: a = F / m ≈ 9.07 × 10⁻⁵ m/s²', 'After a year: Δv = at ≈ 2860 m/s, with no propellant'],
  },
  objectives: ['Explain how light exerts a force through its momentum', 'Use F = 2IA / c and the inverse-square law for solar sails', 'Describe why sails must be light and how they are steered'],
  realWorld: 'NASA’s Advanced Composite Solar Sail System, launched in 2024, unfurled an 80 m² sail on carbon-fibre booms to test how future sails could be built and steered.',
  questions: sailQs.questions,
  review: ['Photons carry momentum p = E / c; reflection doubles the push.', 'F = 2IA / c for a perfect reflector facing the Sun.', 'Tiny force: sails must be very thin and light, but need no propellant.', 'Push falls with distance²; tilting the sail steers it.'],
};

export const xSolarSailsUz: LessonPack = {
  c: [
    ['Yorugʻlik impuls tashiydi', 'Har bir foton **p = E / c** impuls tashiydi. Yorugʻlik yutilganda bu impulsini beradi; **qaytganda** esa impulsi teskariga oʻzgarib, **ikki baravar** itarish beradi.'],
    ['Yelkanga taʼsir qiluvchi kuch', 'Quyoshga qaragan mukammal qaytaruvchi uchun **F = 2IA / c**. Yer yaqinida (I ≈ 1360 W/m²) 100 m² li yelkan millinyutondan kam kuch sezadi. Itarish Quyoshgacha **masofa kvadratiga** teskari kamayadi.'],
    ['Yengil va sabrli', 'Kuch juda kichik, shuning uchun yelkanlar **juda yupqa va yengil** boʻlishi kerak: bir necha mikrometrli alyuminiylangan plastik. Lekin **yoqilgʻisiz** ular yillab tezlanib, soniyasiga kilometrlab tezlik toʻplay oladi.'],
    ['Yoʻnaltirish va kelajak', 'Yelkanni ogʻdirish uni yoʻnaltiradi va **tashqariga yoki ichkariga** spiral boʻylab harakatlanish imkonini beradi. **IKAROS** bu gʻoyani 2010 yilda isbotladi; kuchli **lazer yelkanlari** bir kun eng yaqin yulduzlarga yetishi mumkin.'],
  ],
  f: [{ n: 'Qaytaruvchi yelkanga kuch', v: ['yorugʻlik kuchi', 'yorugʻlik intensivligi', 'yorugʻlikka qaragan yelkan yuzasi', 'yorugʻlik tezligi, 3.0 × 10⁸'], note: 'Yutuvchi sirt uchun F = IA / c. Foton impulsi p = E / c. Yer yaqinida I ≈ 1360 W/m².' }],
  cap: 'Kemani Quyoshdan uzoqlashtiring — undagi quyosh nuri masofa kvadratiga teskari kuchsizlanadi, quyosh yelkaniga itarish ham shunday.',
  w: { t: 'Bir yillik suzish', s: ['A = 100 m², I = 1360 W/m², mukammal qaytarish', 'F = 2IA / c = 2 × 1360 × 100 / 3.0 × 10⁸ ≈ 9.07 × 10⁻⁴ N', '10 kg li kema uchun: a = F / m ≈ 9.07 × 10⁻⁵ m/s²', 'Bir yildan keyin: Δv = at ≈ 2860 m/s, yoqilgʻisiz'] },
  obj: ['Yorugʻlik oʻz impulsi orqali qanday kuch bilan taʼsir qilishini tushuntirish', 'Quyosh yelkanlari uchun F = 2IA / c va teskari kvadrat qonunidan foydalanish', 'Nima uchun yelkanlar yengil boʻlishi kerakligini va ular qanday yoʻnaltirilishini tasvirlash'],
  rw: 'NASA ning 2024 yilda uchirilgan Ilgʻor kompozit quyosh yelkani tizimi kelajakdagi yelkanlarni qanday qurish va yoʻnaltirish mumkinligini sinash uchun uglerod tolali sterjenlarda 80 m² li yelkanni ochdi.',
  r: ['Fotonlar p = E / c impuls tashiydi; qaytish itarishni ikki baravar oshiradi.', 'Quyoshga qaragan mukammal qaytaruvchi uchun F = 2IA / c.', 'Kichik kuch: yelkanlar juda yupqa va yengil boʻlishi kerak, lekin yoqilgʻi kerak emas.', 'Itarish masofa² ga teskari kamayadi; yelkanni ogʻdirish uni yoʻnaltiradi.'],
  hk: 'Quyosh nurining massasi yoʻq, lekin u itaradi. Koinotda uydan kengroq koʻzgusimon plyonka varagʻini yoying — faqat Quyosh nurining oʻzi kosmik kemani Quyosh tizimi boʻylab olib yura oladi, yoqilgʻisiz.',
  tz: 'Keyingi safar: Yer atrofidagi oʻsib borayotgan chiqindilar buluti va nima uchun u har bir kosmik agentlikni tashvishga solmoqda.',
  q: sailQs.uz,
};

export const NEW_AERO_8 = [
  { unitId: 'aerospace-u4', lesson: xMarsLanding, uz: xMarsLandingUz, title: 'Marsga qoʻnish', tagline: 'Yetti daqiqalik dahshat', prediction: { en: 'Mars has air. Do you think a big parachute alone could land a heavy rover safely there?', uz: 'Marsda havo bor. Sizningcha, faqat katta parashyut ogʻir roverni u yerga xavfsiz qoʻndira oladimi?' } },
  { unitId: 'aerospace-u4', lesson: xSpaceTelescopes, uz: xSpaceTelescopesUz, title: 'Kosmik teleskoplar', tagline: 'Koinotni havodan yuqoridan koʻrish', prediction: { en: 'Why do you think astronomers spend billions to put telescopes in space when they could build bigger ones on the ground?', uz: 'Sizningcha, nima uchun astronomlar yerda kattaroq teleskoplar qura olishsa ham, teleskoplarni koinotga chiqarish uchun milliardlab mablagʻ sarflaydi?' } },
  { unitId: 'aerospace-u4', lesson: xSolarSails, uz: xSolarSailsUz, title: 'Quyosh yelkanlari', tagline: 'Quyosh nurida suzish', prediction: { en: 'Light has no mass. Do you think it can push anything at all?', uz: 'Yorugʻlikning massasi yoʻq. Sizningcha, u umuman biror narsani itara oladimi?' } },
];
