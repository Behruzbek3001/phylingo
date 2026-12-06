import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 7 (unit “Space Missions”): life support, spacesuits, artificial gravity. */

// ─────────────────────────────── Life Support ───────────────────────────────

const lsQs = bank('x-life-support', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What must a spacecraft’s life-support system provide?', o: ['Oxygen, removal of carbon dioxide, water, food, and control of temperature and pressure', 'Only food and water', 'Artificial gravity', 'Only oxygen'], e: 'A crewed spacecraft is a sealed box that must copy many of the jobs the Earth’s atmosphere does for free.', h: 'Everything the atmosphere normally does.' },
    uz: { p: 'Kosmik kemaning hayotni taʼminlash tizimi nimalarni taʼminlashi kerak?', o: ['Kislorod, karbonat angidridni olib tashlash, suv, oziq-ovqat hamda harorat va bosimni boshqarish', 'Faqat oziq-ovqat va suv', 'Sunʼiy gravitatsiya', 'Faqat kislorod'], e: 'Ekipajli kosmik kema — Yer atmosferasi tekin bajaradigan koʻp vazifalarni takrorlashi kerak boʻlgan germetik quti.', h: 'Atmosfera odatda bajaradigan hamma narsa.' },
  },
  // 2
  {
    t: 'num', a: 454, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'Each astronaut uses about 0.84 kg of oxygen a day. How much oxygen does a crew of 3 need for 180 days?', s: ['m = 0.84 × 3 × 180', '≈ 454 kg'], e: 'Nearly half a tonne — which is why oxygen is made on board from water rather than all carried up.', h: 'Per person per day × people × days.' },
    uz: { p: 'Har bir astronavt kuniga taxminan 0.84 kg kislorod sarflaydi. 3 kishilik ekipajga 180 kunga qancha kislorod kerak?', s: ['m = 0.84 × 3 × 180', '≈ 454 kg'], e: 'Qariyb yarim tonna — shuning uchun kislorodning hammasi olib chiqilmaydi, balki bortda suvdan olinadi.', h: 'Kishi boshiga kunlik × kishilar × kunlar.' },
  },
  // 3
  {
    t: 'num', a: 180, u: 'kg', d: 1,
    en: { p: 'Each person breathes out about 1.0 kg of carbon dioxide a day. How much does a crew of 6 produce in 30 days?', s: ['m = 1.0 × 6 × 30', '= 180 kg'], e: 'All of it must be removed from the cabin air continuously.', h: 'Multiply the three numbers.' },
    uz: { p: 'Har bir kishi kuniga taxminan 1.0 kg karbonat angidrid chiqaradi. 6 kishilik ekipaj 30 kunda qancha chiqaradi?', s: ['m = 1.0 × 6 × 30', '= 180 kg'], e: 'Uning hammasini salon havosidan uzluksiz olib tashlash kerak.', h: 'Uchta sonni koʻpaytiring.' },
  },
  // 4
  {
    t: 'num', a: 37080, u: 'mol', d: 3, tol: 0.02,
    en: { p: 'A space station holds 900 m³ of air at 101 000 Pa and 295 K. How many moles of air is that? (pV = nRT, R = 8.31 J/(mol K))', s: ['n = pV / (RT)', '= 101 000 × 900 / (8.31 × 295)', '≈ 3.71 × 10⁴ mol'], e: 'The ideal gas law tracks how much air the station holds.', h: 'Rearrange pV = nRT.' },
    uz: { p: 'Kosmik stansiyada 101 000 Pa va 295 K da 900 m³ havo bor. Bu necha mol havo? (pV = nRT, R = 8.31 J/(mol K))', s: ['n = pV / (RT)', '= 101 000 × 900 / (8.31 × 295)', '≈ 3.71 × 10⁴ mol'], e: 'Ideal gaz qonuni stansiyada qancha havo borligini kuzatadi.', h: 'pV = nRT ni ifodalang.' },
  },
  // 5
  {
    t: 'num', a: 1075, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'Air has a molar mass of 0.029 kg/mol. What is the mass of 3.71 × 10⁴ mol of air?', s: ['m = n × M', '= 3.71 × 10⁴ × 0.029', '≈ 1075 kg'], e: 'Over a tonne of air fills the station.', h: 'Moles × molar mass.' },
    uz: { p: 'Havoning molyar massasi 0.029 kg/mol. 3.71 × 10⁴ mol havoning massasi qancha?', s: ['m = n × M', '= 3.71 × 10⁴ × 0.029', '≈ 1075 kg'], e: 'Stansiyani bir tonnadan ortiq havo toʻldiradi.', h: 'Mollar × molyar massa.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'On the ISS most of the water, including moisture from breath and sweat and even urine, is recycled into drinking water.', e: 'True. Around 90% or more of the water is recovered, which saves tonnes of supplies each year.', h: 'Every drop counts.' },
    uz: { p: 'XKS da suvning koʻp qismi, jumladan nafas va terdagi namlik hamda hatto siydik ham ichimlik suviga qayta ishlanadi.', e: 'Toʻgʻri. Suvning taxminan 90% i yoki undan koʻpi qayta tiklanadi, bu har yili tonnalab zaxirani tejaydi.', h: 'Har bir tomchi muhim.' },
  },
  // 7
  {
    t: 'num', a: 511, u: 'kg', d: 2,
    en: { p: 'A crew of 4 uses 3.5 kg of water each per day for a year (365 days). If 90% is recycled, how much new water must be sent up?', s: ['total = 3.5 × 4 × 365 = 5110 kg', 'new water = 10% × 5110', '= 511 kg'], e: 'Recycling cuts the supply from over 5 tonnes to about half a tonne a year.', h: 'Only the part that is not recycled is needed.' },
    uz: { p: '4 kishilik ekipaj bir yil (365 kun) davomida har biri kuniga 3.5 kg suv sarflaydi. Agar 90% i qayta ishlansa, qancha yangi suv yuborish kerak?', s: ['jami = 3.5 × 4 × 365 = 5110 kg', 'yangi suv = 10% × 5110', '= 511 kg'], e: 'Qayta ishlash zaxirani yiliga 5 tonnadan ortiqdan taxminan yarim tonnagacha kamaytiradi.', h: 'Faqat qayta ishlanmaydigan qism kerak.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How is oxygen produced on board the ISS?', o: ['By electrolysis: passing an electric current through water to split it into hydrogen and oxygen', 'By burning fuel', 'By compressing outside air', 'By heating rocks'], e: 'Solar power drives the electrolysis; the hydrogen is used to recover more water or vented.', h: 'Splitting water with electricity.' },
    uz: { p: 'XKS bortida kislorod qanday ishlab chiqariladi?', o: ['Elektroliz orqali: suvni vodorod va kislorodga ajratish uchun undan elektr toki oʻtkazish', 'Yoqilgʻi yoqish orqali', 'Tashqi havoni siqish orqali', 'Togʻ jinslarini qizdirish orqali'], e: 'Elektrolizni quyosh energiyasi harakatlantiradi; vodorod koʻproq suv olish uchun ishlatiladi yoki chiqarib yuboriladi.', h: 'Suvni elektr bilan ajratish.' },
  },
  // 9
  {
    t: 'num', a: 8, u: 'kg', d: 2,
    en: { p: 'In water, 8/9 of the mass is oxygen. How much oxygen can electrolysis release from 9.0 kg of water?', s: ['m_O = 8/9 × 9.0', '= 8 kg'], e: 'Each water molecule (18 u) contains one oxygen atom (16 u).', h: '8/9 of the water’s mass.' },
    uz: { p: 'Suvda massaning 8/9 qismi kislorod. Elektroliz 9.0 kg suvdan qancha kislorod ajrata oladi?', s: ['m_O = 8/9 × 9.0', '= 8 kg'], e: 'Har bir suv molekulasi (18 u) bitta kislorod atomini (16 u) oʻz ichiga oladi.', h: 'Suv massasining 8/9 qismi.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each life-support system with its job.', pairs: [['Electrolysis unit', 'splits water to make oxygen'], ['Carbon dioxide scrubber', 'removes the carbon dioxide the crew breathe out'], ['Water recovery system', 'turns waste water and humidity back into drinking water'], ['Thermal control system', 'keeps the cabin at a comfortable temperature']], e: 'Together they form a largely closed loop that keeps the crew alive for months.', h: 'Air in, air out, water, heat.' },
    uz: { p: 'Hayotni taʼminlashning har bir tizimini uning vazifasi bilan moslang.', pairs: [['Elektroliz qurilmasi', 'kislorod olish uchun suvni ajratadi'], ['Karbonat angidrid tozalagichi', 'ekipaj chiqargan karbonat angidridni olib tashlaydi'], ['Suvni qayta tiklash tizimi', 'chiqindi suv va namlikni qayta ichimlik suviga aylantiradi'], ['Haroratni boshqarish tizimi', 'salonni qulay haroratda saqlaydi']], e: 'Ular birgalikda ekipajni oylab tirik saqlaydigan deyarli yopiq aylanma tizimni tashkil qiladi.', h: 'Havo kirishi, chiqishi, suv, issiqlik.' },
  },
  // 11
  {
    t: 'order', d: 1,
    en: { p: 'Put the steps of the station’s water cycle in order.', items: ['The crew drink and use water', 'Humidity and urine are collected', 'The water is filtered and distilled', 'Clean water returns to the tanks'], e: 'The same water may be drunk many times over during a long mission.', h: 'Use, collect, clean, store.' },
    uz: { p: 'Stansiyadagi suv aylanishi bosqichlarini tartiblang.', items: ['Ekipaj suv ichadi va ishlatadi', 'Namlik va siydik yigʻiladi', 'Suv filtrlanadi va distillanadi', 'Toza suv baklarga qaytadi'], e: 'Uzoq missiya davomida bir xil suv koʻp marta ichilishi mumkin.', h: 'Ishlatish, yigʻish, tozalash, saqlash.' },
  },
  // 12
  {
    t: 'num', a: 21.2, u: 'kPa', d: 2, tol: 0.02,
    en: { p: 'The cabin air is 21% oxygen at a total pressure of 101 kPa. What is the partial pressure of oxygen?', s: ['p_O₂ = 0.21 × 101', '≈ 21.2 kPa'], e: 'This matches sea level on Earth, which is what our lungs are adapted to.', h: 'Fraction × total pressure.' },
    uz: { p: 'Salon havosi umumiy bosim 101 kPa da 21% kisloroddan iborat. Kislorodning parsial bosimi qancha?', s: ['p_O₂ = 0.21 × 101', '≈ 21.2 kPa'], e: 'Bu oʻpkalarimiz moslashgan Yerdagi dengiz sathiga mos keladi.', h: 'Ulush × umumiy bosim.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must carbon dioxide be removed from the cabin air?', o: ['Even a few per cent causes headaches and confusion, and higher levels are deadly', 'It makes the air too cold', 'It is flammable', 'It blocks radio signals'], e: 'On the Apollo 13 flight the crew built a makeshift CO₂ filter from spare parts to survive.', h: 'CO₂ is harmful in small amounts.' },
    uz: { p: 'Nima uchun salon havosidan karbonat angidridni olib tashlash kerak?', o: ['Hatto bir necha foizi ham bosh ogʻrigʻi va chalkashlikka sabab boʻladi, yuqoriroq darajasi esa oʻlimga olib keladi', 'U havoni juda sovuq qiladi', 'U yonuvchan', 'U radio signallarni toʻsadi'], e: 'Apollon 13 parvozida ekipaj omon qolish uchun zaxira qismlardan vaqtinchalik CO₂ filtri yasagan.', h: 'CO₂ kichik miqdorda ham zararli.' },
  },
  // 14
  {
    t: 'num', a: 0.558, u: '%', d: 3, tol: 0.02,
    en: { p: 'A crew of 6 breathes out 6.0 kg of carbon dioxide into 1075 kg of cabin air in a day. With no scrubbing, what percentage of the air’s mass would be CO₂ after one day?', s: ['fraction = 6.0 / 1075', '≈ 0.00558', '≈ 0.558%'], e: 'In about a week it would reach dangerous levels — scrubbers must never stop.', h: 'CO₂ mass ÷ air mass × 100%.' },
    uz: { p: '6 kishilik ekipaj bir kunda 1075 kg salon havosiga 6.0 kg karbonat angidrid chiqaradi. Tozalashsiz bir kundan keyin havo massasining necha foizi CO₂ boʻlardi?', s: ['ulush = 6.0 / 1075', '≈ 0.00558', '≈ 0.558%'], e: 'Taxminan bir haftada u xavfli darajaga yetardi — tozalagichlar hech qachon toʻxtamasligi kerak.', h: 'CO₂ massasi ÷ havo massasi × 100%.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 1,
    en: { p: 'A student describes life support on a space station. Which line is wrong?', lines: ['Astronauts need a steady supply of oxygen', 'The carbon dioxide they breathe out must be removed', 'Water on the ISS is used once and then thrown away', 'Heat from people and equipment must be carried away'], e: 'Most water on the ISS is recycled again and again.', h: 'What happens to used water?' },
    uz: { p: 'Oʻquvchi kosmik stansiyada hayotni taʼminlashni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Astronavtlarga doimiy kislorod taʼminoti kerak', 'Ular chiqargan karbonat angidridni olib tashlash kerak', 'XKS dagi suv bir marta ishlatilib, keyin tashlab yuboriladi', 'Odamlar va jihozlardan chiqadigan issiqlikni olib ketish kerak'], e: 'XKS dagi suvning koʻp qismi qayta-qayta ishlanadi.', h: 'Ishlatilgan suv bilan nima boʻladi?' },
  },
  // 16
  {
    t: 'fill', a: 8, u: 'kg', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Electrolysis of 9 kg of water releases about ___ kg of oxygen.', e: 'Oxygen makes up 16/18 = 8/9 of the mass of water.', h: '8/9 of the mass.' },
    uz: { p: 'Gapni toʻldiring.', sen: '9 kg suvning elektrolizi taxminan ___ kg kislorod ajratadi.', e: 'Kislorod suv massasining 16/18 = 8/9 qismini tashkil qiladi.', h: 'Massaning 8/9 qismi.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In weightlessness warm air does not rise, so fans must keep the cabin air moving.', e: 'True. Without convection, exhaled carbon dioxide could collect around a sleeping astronaut’s head.', h: 'No “up” for warm air.' },
    uz: { p: 'Vaznsizlikda iliq havo koʻtarilmaydi, shuning uchun ventilyatorlar salon havosini harakatda saqlashi kerak.', e: 'Toʻgʻri. Konveksiyasiz chiqarilgan karbonat angidrid uxlayotgan astronavtning boshi atrofida toʻplanib qolishi mumkin.', h: 'Iliq havo uchun “yuqori” yoʻq.' },
  },
  // 18
  {
    t: 'num', a: 600, u: 'W', d: 1,
    en: { p: 'Each astronaut gives off about 100 W of body heat. How much heat must be removed for a crew of 6?', s: ['P = 6 × 100', '= 600 W'], e: 'On top of this, electronics produce many kilowatts that radiators must dump into space.', h: 'People × power each.' },
    uz: { p: 'Har bir astronavt taxminan 100 W tana issiqligi chiqaradi. 6 kishilik ekipaj uchun qancha issiqlikni olib ketish kerak?', s: ['P = 6 × 100', '= 600 W'], e: 'Bunga qoʻshimcha, elektronika radiatorlar koinotga chiqarishi kerak boʻlgan koʻp kilovatt issiqlik hosil qiladi.', h: 'Kishilar × har birining quvvati.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why might plants be grown on very long missions, such as a base on Mars?', o: ['They absorb carbon dioxide, release oxygen and provide fresh food', 'They make the base look nicer only', 'They produce rocket fuel', 'They block radiation completely'], e: 'A biological life-support loop would reduce the supplies that must be sent from Earth.', h: 'Photosynthesis.' },
    uz: { p: 'Nima uchun Marsdagi baza kabi juda uzoq missiyalarda oʻsimliklar yetishtirilishi mumkin?', o: ['Ular karbonat angidridni yutadi, kislorod chiqaradi va yangi oziq-ovqat beradi', 'Ular faqat bazani chiroyliroq qiladi', 'Ular raketa yoqilgʻisi ishlab chiqaradi', 'Ular radiatsiyani butunlay toʻsadi'], e: 'Biologik hayotni taʼminlash aylanmasi Yerdan yuborilishi kerak boʻlgan zaxiralarni kamaytirardi.', h: 'Fotosintez.' },
  },
  // 20
  {
    t: 'num', a: 200, u: 'kPa', d: 1, practical: true,
    en: { p: 'Practical: in the gas-laws lab, a sealed syringe holds 0.50 L of air at 100 kPa. It is slowly squeezed to 0.25 L at constant temperature. What is the new pressure? (p₁V₁ = p₂V₂)', s: ['p₂ = p₁ V₁ / V₂', '= 100 × 0.50 / 0.25', '= 200 kPa'], e: 'Halving the volume doubles the pressure — the same law governs a station’s air tanks.', h: 'Boyle’s law.' },
    uz: { p: 'Amaliy: gaz qonunlari laboratoriyasida germetik shpritsda 100 kPa da 0.50 L havo bor. U oʻzgarmas haroratda sekin 0.25 L gacha siqiladi. Yangi bosim qancha? (p₁V₁ = p₂V₂)', s: ['p₂ = p₁ V₁ / V₂', '= 100 × 0.50 / 0.25', '= 200 kPa'], e: 'Hajmni ikki baravar kamaytirish bosimni ikki baravar oshiradi — stansiya havo ballonlarini ham xuddi shu qonun boshqaradi.', h: 'Boyl qonuni.' },
  },
  // 21
  {
    t: 'num', a: 110, u: 'kPa', d: 2, practical: true,
    en: { p: 'Practical: a sealed flask of air at 300 K and 100 kPa is warmed to 330 K. What is its new pressure? (p₁ / T₁ = p₂ / T₂)', s: ['p₂ = p₁ T₂ / T₁', '= 100 × 330 / 300', '= 110 kPa'], e: 'If a station’s cooling failed, its rising temperature would push the cabin pressure up too.', h: 'Pressure is proportional to kelvin temperature.' },
    uz: { p: 'Amaliy: 300 K va 100 kPa dagi germetik havo kolbasi 330 K gacha isitiladi. Uning yangi bosimi qancha? (p₁ / T₁ = p₂ / T₂)', s: ['p₂ = p₁ T₂ / T₁', '= 100 × 330 / 300', '= 110 kPa'], e: 'Agar stansiyaning sovutishi ishdan chiqsa, koʻtarilayotgan harorat salon bosimini ham oshirardi.', h: 'Bosim kelvin haroratiga proporsional.' },
  },
  // 22
  {
    t: 'num', a: 107.5, u: 'days', d: 2, tol: 0.02,
    en: { p: 'A tiny leak lets 0.50 kg of air escape each day from the 1075 kg of station air. How many days until 5% of the air is lost?', s: ['5% of 1075 = 53.75 kg', 'days = 53.75 / 0.50', '≈ 107.5'], e: 'Small leaks are serious over months, so crews hunt them down with ultrasonic detectors.', h: 'Find 5% first.' },
    uz: { u: 'kun', p: 'Kichik tirqish stansiyadagi 1075 kg havodan har kuni 0.50 kg havoni chiqarib yuboradi. Havoning 5% i yoʻqolishi uchun necha kun kerak?', s: ['1075 ning 5% i = 53.75 kg', 'kunlar = 53.75 / 0.50', '≈ 107.5'], e: 'Kichik tirqishlar oylar davomida jiddiy, shuning uchun ekipaj ularni ultratovush detektorlari bilan qidiradi.', h: 'Avval 5% ni toping.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the ISS use normal air at sea-level pressure instead of pure oxygen at low pressure?', o: ['Pure oxygen makes fires far more dangerous, as the tragic Apollo 1 fire showed', 'Pure oxygen is impossible to make in space', 'Normal air is lighter to carry', 'Astronauts cannot breathe pure oxygen at all'], e: 'Mixed air at Earth pressure also lets experiments and equipment work as they would on the ground.', h: 'Fire risk.' },
    uz: { p: 'Nima uchun XKS past bosimdagi sof kislorod oʻrniga dengiz sathi bosimidagi oddiy havodan foydalanadi?', o: ['Sof kislorod yongʻinlarni ancha xavfli qiladi, buni Apollon 1 dagi fojiali yongʻin koʻrsatgan', 'Koinotda sof kislorod ishlab chiqarib boʻlmaydi', 'Oddiy havoni tashish yengilroq', 'Astronavtlar sof kislorod bilan umuman nafas ola olmaydi'], e: 'Yer bosimidagi aralash havo, shuningdek, tajribalar va jihozlarga yerdagidek ishlash imkonini beradi.', h: 'Yongʻin xavfi.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Apollo 13’s crew survived in part by building a makeshift carbon dioxide filter from spare parts.', e: 'True. The square filters of the command module had to be fitted into the round sockets of the lunar module.', h: 'A famous improvisation.' },
    uz: { p: 'Apollon 13 ekipaji qisman zaxira qismlardan vaqtinchalik karbonat angidrid filtri yasab omon qolgan.', e: 'Toʻgʻri. Komanda modulining kvadrat filtrlarini oy modulining dumaloq uyalariga moslashtirish kerak boʻlgan.', h: 'Mashhur ixtirochilik.' },
  },
  // 25
  {
    t: 'num', a: 7200, u: 'kg', d: 2,
    en: { p: 'Food and its packaging come to about 1.8 kg per person per day. How much is needed for a crew of 4 on a 1000-day Mars mission?', s: ['m = 1.8 × 4 × 1000', '= 7200 kg'], e: 'Over seven tonnes — one reason growing food on board is being studied.', h: 'Per person per day × people × days.' },
    uz: { p: 'Oziq-ovqat va uning qadogʻi kishi boshiga kuniga taxminan 1.8 kg. 1000 kunlik Mars missiyasidagi 4 kishilik ekipajga qancha kerak?', s: ['m = 1.8 × 4 × 1000', '= 7200 kg'], e: 'Yetti tonnadan koʻp — bortda oziq-ovqat yetishtirish oʻrganilayotganining sabablaridan biri.', h: 'Kishi boshiga kunlik × kishilar × kunlar.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the main advantage of a “closed-loop” life-support system on a long mission?', o: ['Much less mass has to be launched from Earth, because air and water are reused', 'It needs no electrical power', 'It removes the need for food', 'It works without any maintenance'], e: 'Every kilogram launched to Mars costs a lot, so recycling pays for itself quickly.', h: 'Reuse instead of resupply.' },
    uz: { p: 'Uzoq missiyada “yopiq aylanma” hayotni taʼminlash tizimining asosiy afzalligi nima?', o: ['Havo va suv qayta ishlatilgani uchun Yerdan ancha kam massa uchirish kerak boʻladi', 'Unga elektr quvvati kerak emas', 'U oziq-ovqatga ehtiyojni yoʻqotadi', 'U hech qanday texnik xizmatsiz ishlaydi'], e: 'Marsga uchirilgan har bir kilogramm qimmatga tushadi, shuning uchun qayta ishlash oʻzini tez oqlaydi.', h: 'Qayta taʼminlash oʻrniga qayta ishlatish.' },
  },
]);

export const xLifeSupport: Lesson = {
  id: 'x-life-support',
  title: 'Life Support',
  tagline: 'Air, water and food in a sealed box',
  level: 2,
  hook: 'On the International Space Station, today’s coffee was yesterday’s coffee — and last week’s sweat. Keeping people alive in space means turning a sealed metal can into a tiny copy of the Earth.',
  teaser: 'Next time: the smallest spacecraft of all — the spacesuit.',
  concepts: [
    { heading: 'What the crew needs', body: 'Each astronaut uses about **0.84 kg of oxygen**, several kilograms of water and nearly 2 kg of food a day, and breathes out about **1 kg of CO₂**. The cabin must also be kept at the right **pressure** and **temperature**.' },
    { heading: 'Air', body: '**Electrolysis** splits water into hydrogen and oxygen using solar power. **Scrubbers** remove CO₂, which is harmful even at a few per cent. The gas laws, **pV = nRT**, track how much air the station holds.' },
    { heading: 'Water and heat', body: 'Humidity, washing water and even urine are **recycled**, recovering about 90% of the water. Body heat and electronics are carried away by fluid loops and **radiators**. With no convection, fans must stir the air.' },
    { heading: 'Closing the loop', body: 'Every kilogram launched is expensive, so long missions aim for **closed-loop** systems, perhaps including **plants** that recycle CO₂ and grow food. Safety lessons, from Apollo 1 to Apollo 13, shape every design.' },
  ],
  formulas: [
    {
      name: 'Ideal gas law for cabin air',
      expr: 'pV = nRT',
      vars: [
        { sym: 'p', meaning: 'pressure', unit: 'Pa' },
        { sym: 'V', meaning: 'volume', unit: 'm³' },
        { sym: 'n', meaning: 'amount of gas', unit: 'mol' },
        { sym: 'R', meaning: 'gas constant, 8.31', unit: 'J/(mol K)' },
        { sym: 'T', meaning: 'absolute temperature', unit: 'K' },
      ],
      note: 'Air molar mass ≈ 0.029 kg/mol. Partial pressure of O₂ = 0.21 × total pressure for normal air.',
    },
  ],
  visual: { kind: 'gas-particles', caption: 'The cabin air is a crowd of molecules hitting the walls. Their number, speed and the volume set the pressure that keeps the crew alive.' },
  worked: {
    title: 'How much air is on board?',
    steps: ['V = 900 m³, p = 101 000 Pa, T = 295 K', 'n = pV / (RT) = 101 000 × 900 / (8.31 × 295) ≈ 3.71 × 10⁴ mol', 'm = n × 0.029 kg/mol ≈ 1075 kg', 'A crew of 6 adds 6 kg of CO₂ a day to this air'],
  },
  objectives: ['List the needs of a crew and how life-support systems meet them', 'Use pV = nRT and the gas laws for cabin air', 'Calculate supplies, recycling savings and the build-up of CO₂'],
  realWorld: 'The ISS water recovery system now reclaims about 98% of the water on board, a level that would be needed for a journey to Mars and back.',
  questions: lsQs.questions,
  review: ['Crew needs: oxygen, CO₂ removal, water, food, pressure and temperature.', 'Electrolysis makes oxygen; scrubbers remove CO₂.', 'pV = nRT describes the cabin air.', 'Recycling water and air cuts the mass that must be launched.'],
};

export const xLifeSupportUz: LessonPack = {
  c: [
    ['Ekipajga nima kerak', 'Har bir astronavt kuniga taxminan **0.84 kg kislorod**, bir necha kilogramm suv va qariyb 2 kg oziq-ovqat sarflaydi va taxminan **1 kg CO₂** chiqaradi. Salonni, shuningdek, toʻgʻri **bosim** va **haroratda** saqlash kerak.'],
    ['Havo', '**Elektroliz** quyosh energiyasi yordamida suvni vodorod va kislorodga ajratadi. **Tozalagichlar** hatto bir necha foizda ham zararli boʻlgan CO₂ ni olib tashlaydi. Gaz qonunlari, **pV = nRT**, stansiyada qancha havo borligini kuzatadi.'],
    ['Suv va issiqlik', 'Namlik, yuvinish suvi va hatto siydik **qayta ishlanadi**, suvning taxminan 90% i tiklanadi. Tana issiqligi va elektronika issiqligi suyuqlik konturlari va **radiatorlar** orqali olib ketiladi. Konveksiya boʻlmagani uchun ventilyatorlar havoni aralashtirishi kerak.'],
    ['Aylanmani yopish', 'Uchirilgan har bir kilogramm qimmat, shuning uchun uzoq missiyalar **yopiq aylanma** tizimlarni, ehtimol CO₂ ni qayta ishlaydigan va oziq-ovqat yetishtiradigan **oʻsimliklarni** ham koʻzda tutadi. Apollon 1 dan Apollon 13 gacha boʻlgan xavfsizlik saboqlari har bir loyihani shakllantiradi.'],
  ],
  f: [{ n: 'Salon havosi uchun ideal gaz qonuni', v: ['bosim', 'hajm', 'gaz miqdori', 'gaz doimiysi, 8.31', 'absolyut harorat'], note: 'Havoning molyar massasi ≈ 0.029 kg/mol. Oddiy havo uchun O₂ parsial bosimi = 0.21 × umumiy bosim.' }],
  cap: 'Salon havosi — devorlarga urilayotgan molekulalar toʻdasi. Ularning soni, tezligi va hajm ekipajni tirik saqlaydigan bosimni belgilaydi.',
  w: { t: 'Bortda qancha havo bor?', s: ['V = 900 m³, p = 101 000 Pa, T = 295 K', 'n = pV / (RT) = 101 000 × 900 / (8.31 × 295) ≈ 3.71 × 10⁴ mol', 'm = n × 0.029 kg/mol ≈ 1075 kg', '6 kishilik ekipaj bu havoga kuniga 6 kg CO₂ qoʻshadi'] },
  obj: ['Ekipaj ehtiyojlarini va hayotni taʼminlash tizimlari ularni qanday qondirishini sanash', 'Salon havosi uchun pV = nRT va gaz qonunlaridan foydalanish', 'Zaxiralar, qayta ishlash tejamkorligi va CO₂ toʻplanishini hisoblash'],
  rw: 'XKS ning suvni qayta tiklash tizimi hozir bortdagi suvning taxminan 98% ini qaytarib oladi — bu Marsga borib-kelish uchun kerak boʻladigan daraja.',
  r: ['Ekipaj ehtiyojlari: kislorod, CO₂ ni olib tashlash, suv, oziq-ovqat, bosim va harorat.', 'Elektroliz kislorod ishlab chiqaradi; tozalagichlar CO₂ ni olib tashlaydi.', 'pV = nRT salon havosini tasvirlaydi.', 'Suv va havoni qayta ishlash uchirilishi kerak boʻlgan massani kamaytiradi.'],
  hk: 'Xalqaro kosmik stansiyada bugungi qahva kechagi qahva — va oʻtgan haftaning teri edi. Odamlarni koinotda tirik saqlash germetik metall idishni Yerning kichkina nusxasiga aylantirishni bildiradi.',
  tz: 'Keyingi safar: eng kichik kosmik kema — skafandr.',
  q: lsQs.uz,
};

// ─────────────────────────────── Spacesuits ───────────────────────────────

const ssQs = bank('x-spacesuits', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do astronauts need a spacesuit outside the spacecraft?', o: ['It provides pressure, oxygen and temperature control, and protects against radiation and tiny particles', 'It is mainly for identification', 'It makes them heavier so they do not float away', 'It stores their tools'], e: 'A spacesuit is really a small, wearable spacecraft.', h: 'A personal spacecraft.' },
    uz: { p: 'Nima uchun astronavtlarga kosmik kema tashqarisida skafandr kerak?', o: ['U bosim, kislorod va haroratni boshqarishni taʼminlaydi hamda radiatsiya va mayda zarralardan himoya qiladi', 'U asosan tanib olish uchun', 'U ularni suzib ketmasliklari uchun ogʻirroq qiladi', 'U ularning asboblarini saqlaydi'], e: 'Skafandr aslida kichkina, kiyiladigan kosmik kema.', h: 'Shaxsiy kosmik kema.' },
  },
  // 2
  {
    t: 'num', a: 1200, u: 'N', d: 1,
    en: { p: 'A spacesuit holds 30 kPa of pressure inside. What outward force acts on a helmet visor of area 0.040 m² in the vacuum of space? (F = pA)', s: ['F = p A', '= 30 000 × 0.040', '= 1200 N'], e: 'The weight of about 120 kg pushing on a small window — the visor must be strong.', h: 'Pressure × area.' },
    uz: { p: 'Skafandr ichida 30 kPa bosim saqlanadi. Koinot vakuumida yuzasi 0.040 m² boʻlgan dubulgʻa oynasiga qanday tashqariga yoʻnalgan kuch taʼsir qiladi? (F = pA)', s: ['F = p A', '= 30 000 × 0.040', '= 1200 N'], e: 'Kichkina oynaga bosayotgan taxminan 120 kg ogʻirlik — oyna mustahkam boʻlishi kerak.', h: 'Bosim × yuza.' },
  },
  // 3
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Spacewalk suits use pure oxygen at about 30 kPa, much lower than normal air pressure, so that the joints can bend more easily.', e: 'True. A suit at full sea-level pressure would be stiff as a balloon; lower pressure with pure oxygen still gives enough oxygen to breathe.', h: 'A softer balloon bends more easily.' },
    uz: { p: 'Ochiq koinotga chiqish skafandrlari boʻgʻimlar osonroq bukilishi uchun oddiy havo bosimidan ancha past, taxminan 30 kPa li sof kisloroddan foydalanadi.', e: 'Toʻgʻri. Toʻliq dengiz sathi bosimidagi skafandr shar kabi qattiq boʻlardi; sof kislorodli pastroq bosim nafas olish uchun baribir yetarli kislorod beradi.', h: 'Yumshoqroq shar osonroq bukiladi.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Before a spacewalk, astronauts breathe pure oxygen for some time (“prebreathing”). Why?', o: ['To flush nitrogen from their blood, so that it does not form bubbles (the bends) when the pressure drops', 'To warm up their lungs', 'To make the suit lighter', 'To test the radio'], e: 'Divers face the same danger when they come up from depth too quickly.', h: 'Dissolved gas and falling pressure.' },
    uz: { p: 'Ochiq koinotga chiqishdan oldin astronavtlar bir muddat sof kislorod bilan nafas oladi (“oldindan nafas olish”). Nima uchun?', o: ['Bosim tushganda pufakchalar (kesson kasalligi) hosil qilmasligi uchun qonidan azotni chiqarib yuborish', 'Oʻpkalarini isitish uchun', 'Skafandrni yengilroq qilish uchun', 'Radioni sinash uchun'], e: 'Gʻavvoslar chuqurlikdan juda tez koʻtarilganda xuddi shu xavfga duch keladi.', h: 'Erigan gaz va tushayotgan bosim.' },
  },
  // 5
  {
    t: 'num', a: 600, u: 'N', d: 1,
    en: { p: 'A suit glove has an area of 0.020 m². What outward force does the 30 kPa suit pressure exert on it?', s: ['F = p A', '= 30 000 × 0.020', '= 600 N'], e: 'Every time the astronaut closes their hand, they work against this force — spacewalks are exhausting.', h: 'F = pA.' },
    uz: { p: 'Skafandr qoʻlqopining yuzasi 0.020 m². 30 kPa skafandr bosimi unga qanday tashqariga yoʻnalgan kuch bilan taʼsir qiladi?', s: ['F = p A', '= 30 000 × 0.020', '= 600 N'], e: 'Astronavt qoʻlini har gal yumganda shu kuchga qarshi ishlaydi — ochiq koinotga chiqish juda charchatadi.', h: 'F = pA.' },
  },
  // 6
  {
    t: 'num', a: 2020, u: 'N', d: 2,
    en: { p: 'What would the force on the same 0.020 m² glove be if the suit were kept at full sea-level pressure (101 kPa)?', s: ['F = p A', '= 101 000 × 0.020', '= 2020 N'], e: 'More than three times as much — which is why suits run at lower pressure.', h: 'Same area, higher pressure.' },
    uz: { p: 'Agar skafandr toʻliq dengiz sathi bosimida (101 kPa) saqlansa, xuddi shu 0.020 m² li qoʻlqopga kuch qancha boʻlardi?', s: ['F = p A', '= 101 000 × 0.020', '= 2020 N'], e: 'Uch baravardan koʻp — shuning uchun skafandrlar pastroq bosimda ishlaydi.', h: 'Yuza bir xil, bosim yuqoriroq.' },
  },
  // 7
  {
    t: 'num', a: 3.37, u: '', d: 1, tol: 0.02,
    en: { p: 'How many times larger is sea-level pressure (101 kPa) than suit pressure (30 kPa)?', s: ['ratio = 101 / 30', '≈ 3.37'], e: 'Forces on the suit scale in the same ratio.', h: 'Divide the pressures.' },
    uz: { p: 'Dengiz sathi bosimi (101 kPa) skafandr bosimidan (30 kPa) necha baravar katta?', s: ['nisbat = 101 / 30', '≈ 3.37'], e: 'Skafandrdagi kuchlar ham xuddi shu nisbatda oʻzgaradi.', h: 'Bosimlarni boʻling.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each layer of a spacesuit with its job.', pairs: [['Pressure bladder', 'an airtight layer that holds in the gas'], ['Restraint layer', 'stops the bladder ballooning outwards'], ['Thermal insulation', 'many thin reflective layers that block heat flow'], ['Outer layer', 'tough fabric that resists tears and tiny particles']], e: 'A modern suit has over a dozen layers working together.', h: 'Seal, shape, insulate, armour.' },
    uz: { p: 'Skafandrning har bir qatlamini uning vazifasi bilan moslang.', pairs: [['Bosim qopi', 'gazni ichida ushlab turadigan germetik qatlam'], ['Cheklovchi qatlam', 'qopning tashqariga shishib ketishiga yoʻl qoʻymaydi'], ['Issiqlik izolyatsiyasi', 'issiqlik oqimini toʻsadigan koʻplab yupqa qaytaruvchi qatlamlar'], ['Tashqi qatlam', 'yirtilish va mayda zarralarga chidamli mustahkam mato']], e: 'Zamonaviy skafandrda birgalikda ishlaydigan oʻndan ortiq qatlam bor.', h: 'Germetiklik, shakl, izolyatsiya, zirh.' },
  },
  // 9
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Without a pressure suit, above about 19 km the air pressure is so low that water in the body would boil at body temperature.', e: 'True. This height is called the Armstrong limit; high-altitude pilots wear pressure suits for this reason.', h: 'Boiling point falls with pressure.' },
    uz: { p: 'Bosim skafandrisiz taxminan 19 km dan yuqorida havo bosimi shunchalik pastki, tanadagi suv tana haroratida qaynab ketardi.', e: 'Toʻgʻri. Bu balandlik Armstrong chegarasi deb ataladi; shu sababli baland uchadigan uchuvchilar bosim skafandrlarini kiyadi.', h: 'Qaynash nuqtasi bosim bilan pasayadi.' },
  },
  // 10
  {
    t: 'num', a: 1.43, u: '', d: 2, tol: 0.02,
    en: { p: 'Breathing pure oxygen at 30 kPa, how does the oxygen partial pressure compare with normal air at sea level (21 kPa)? Give the ratio.', s: ['ratio = 30 / 21', '≈ 1.43'], e: 'Astronauts actually get more oxygen per breath than on Earth, despite the low total pressure.', h: 'Compare the oxygen pressures.' },
    uz: { p: '30 kPa da sof kislorod bilan nafas olganda kislorod parsial bosimi dengiz sathidagi oddiy havo (21 kPa) bilan qanday solishtiriladi? Nisbatni bering.', s: ['nisbat = 30 / 21', '≈ 1.43'], e: 'Umumiy bosim past boʻlishiga qaramay, astronavtlar aslida har bir nafasda Yerdagidan koʻproq kislorod oladi.', h: 'Kislorod bosimlarini solishtiring.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a spacesuit stop the astronaut overheating?', o: ['Cool water flows through thin tubes in a garment worn next to the skin, carrying body heat away', 'Holes in the suit let air in to cool them', 'The astronaut carries ice packs', 'The suit has no way of cooling them'], e: 'With no air outside, the suit itself must remove the heat the body produces.', h: 'A liquid-cooled undergarment.' },
    uz: { p: 'Skafandr astronavtning qizib ketishini qanday toʻxtatadi?', o: ['Teriga yaqin kiyiladigan kiyimdagi ingichka naychalardan sovuq suv oqib, tana issiqligini olib ketadi', 'Skafandrdagi teshiklar ularni sovutish uchun havo kiritadi', 'Astronavt muz paketlarini olib yuradi', 'Skafandrda ularni sovutish usuli yoʻq'], e: 'Tashqarida havo boʻlmagani uchun tana ishlab chiqaradigan issiqlikni skafandrning oʻzi olib ketishi kerak.', h: 'Suyuqlik bilan sovutiladigan ichki kiyim.' },
  },
  // 12
  {
    t: 'num', a: 7.56e6, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A working astronaut produces about 300 W of heat. How much heat must the suit remove during a 7-hour spacewalk?', s: ['t = 7 × 3600 = 25 200 s', 'E = P t = 300 × 25 200', '≈ 7.56 × 10⁶ J'], e: 'Several million joules — enough to boil over 20 litres of water from room temperature.', h: 'Power × time in seconds.' },
    uz: { p: 'Ishlayotgan astronavt taxminan 300 W issiqlik chiqaradi. 7 soatlik ochiq koinotga chiqishda skafandr qancha issiqlikni olib ketishi kerak?', s: ['t = 7 × 3600 = 25 200 s', 'E = P t = 300 × 25 200', '≈ 7.56 × 10⁶ J'], e: 'Bir necha million joul — 20 litrdan ortiq suvni xona haroratidan qaynatish uchun yetarli.', h: 'Quvvat × soniyalardagi vaqt.' },
  },
  // 13
  {
    t: 'num', a: 0.0144, u: 'kg/s', d: 3, tol: 0.02,
    en: { p: 'The cooling water warms by 5 °C as it carries away 300 W. What mass of water must flow each second? (P = ṁ c ΔT, c = 4180 J/(kg °C))', s: ['ṁ = P / (c ΔT)', '= 300 / (4180 × 5)', '≈ 0.0144 kg/s'], e: 'About 14 g per second — a gentle but steady flow.', h: 'Rearrange P = ṁcΔT.' },
    uz: { p: 'Sovutuvchi suv 300 W ni olib ketar ekan, 5 °C ga isiydi. Har soniyada qancha massa suv oqishi kerak? (P = ṁ c ΔT, c = 4180 J/(kg °C))', s: ['ṁ = P / (c ΔT)', '= 300 / (4180 × 5)', '≈ 0.0144 kg/s'], e: 'Soniyasiga taxminan 14 g — yumshoq, lekin barqaror oqim.', h: 'P = ṁcΔT ni ifodalang.' },
  },
  // 14
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of starting a spacewalk in order.', items: ['Prebreathe pure oxygen', 'Put on the suit and check it for leaks', 'Lower the airlock pressure to vacuum', 'Open the hatch and go outside'], e: 'Each step is checked carefully; a leak found outside would be extremely dangerous.', h: 'Prepare the body, then the suit, then the airlock.' },
    uz: { p: 'Ochiq koinotga chiqishni boshlash bosqichlarini tartiblang.', items: ['Sof kislorod bilan oldindan nafas olish', 'Skafandrni kiyib, germetikligini tekshirish', 'Shlyuz bosimini vakuumgacha tushirish', 'Lyukni ochib, tashqariga chiqish'], e: 'Har bir bosqich sinchkovlik bilan tekshiriladi; tashqarida topilgan tirqish juda xavfli boʻlardi.', h: 'Avval tana, keyin skafandr, soʻng shlyuz.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes spacesuits. Which line is wrong?', lines: ['A suit keeps the body under pressure', 'It supplies oxygen and removes carbon dioxide', 'Suits are kept at full sea-level pressure to make moving easier', 'It shields against temperature extremes and tiny particles'], e: 'Suits use LOWER pressure (about 30 kPa) because full pressure would make them far too stiff to move in.', h: 'Higher pressure means a stiffer suit.' },
    uz: { p: 'Oʻquvchi skafandrlarni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Skafandr tanani bosim ostida saqlaydi', 'U kislorod beradi va karbonat angidridni olib tashlaydi', 'Harakatlanishni osonlashtirish uchun skafandrlar toʻliq dengiz sathi bosimida saqlanadi', 'U harorat keskinliklari va mayda zarralardan himoya qiladi'], e: 'Skafandrlar PASTROQ bosimdan (taxminan 30 kPa) foydalanadi, chunki toʻliq bosim ularni harakatlanish uchun juda qattiq qilardi.', h: 'Yuqoriroq bosim — qattiqroq skafandr.' },
  },
  // 16
  {
    t: 'fill', a: 1200, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A suit at 30 kPa pushes outwards on a 0.040 m² visor with a force of ___ N.', e: 'F = pA = 30 000 × 0.040 = 1200 N.', h: 'F = pA.' },
    uz: { p: 'Gapni toʻldiring.', sen: '30 kPa li skafandr 0.040 m² li oynaga ___ N kuch bilan tashqariga bosadi.', e: 'F = pA = 30 000 × 0.040 = 1200 N boʻladi.', h: 'F = pA.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A modern spacewalk suit can keep an astronaut alive outside for about eight hours.', e: 'True. Its backpack carries oxygen, a CO₂ removal system, cooling water, a battery and radios.', h: 'A full working day.' },
    uz: { p: 'Zamonaviy ochiq koinot skafandri astronavtni tashqarida taxminan sakkiz soat tirik saqlay oladi.', e: 'Toʻgʻri. Uning ryukzagida kislorod, CO₂ ni olib tashlash tizimi, sovutuvchi suv, batareya va radiolar bor.', h: 'Toʻliq ish kuni.' },
  },
  // 18
  {
    t: 'num', a: 0.56, u: 'kg', d: 1,
    en: { p: 'During a spacewalk an astronaut uses about 0.070 kg of oxygen per hour. How much oxygen is needed for 8 hours?', s: ['m = 0.070 × 8', '= 0.56 kg'], e: 'The suit carries this plus a safety reserve.', h: 'Rate × time.' },
    uz: { p: 'Ochiq koinotda astronavt soatiga taxminan 0.070 kg kislorod sarflaydi. 8 soat uchun qancha kislorod kerak?', s: ['m = 0.070 × 8', '= 0.56 kg'], e: 'Skafandr bunga qoʻshimcha xavfsizlik zaxirasini ham olib yuradi.', h: 'Tezlik × vaqt.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do spacesuit helmets have a thin gold coating on the outer visor?', o: ['Gold reflects intense sunlight and infrared, protecting the eyes and keeping the helmet cool', 'It is purely decorative', 'It makes radio signals stronger', 'It makes the helmet heavier'], e: 'The gold layer is so thin that the astronaut can still see through it.', h: 'Reflecting sunlight.' },
    uz: { p: 'Nima uchun skafandr dubulgʻalarining tashqi oynasida yupqa oltin qoplama bor?', o: ['Oltin kuchli quyosh nuri va infraqizil nurni qaytarib, koʻzni himoya qiladi va dubulgʻani sovuq saqlaydi', 'U faqat bezak', 'U radio signallarni kuchaytiradi', 'U dubulgʻani ogʻirroq qiladi'], e: 'Oltin qatlam shunchalik yupqaki, astronavt baribir u orqali koʻra oladi.', h: 'Quyosh nurini qaytarish.' },
  },
  // 20
  {
    t: 'num', a: 6.67, u: 'L', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: in the pressure lab, a sealed balloon holding 2.0 L of air at 100 kPa is placed in a chamber, and the pressure around it is lowered to 30 kPa at constant temperature. What is its new volume? (p₁V₁ = p₂V₂)', s: ['V₂ = p₁ V₁ / p₂', '= 100 × 2.0 / 30', '≈ 6.67 L'], e: 'The balloon more than triples in size — just what an unrestrained suit bladder would try to do in space.', h: 'Boyle’s law.' },
    uz: { p: 'Amaliy: bosim laboratoriyasida 100 kPa da 2.0 L havo saqlagan germetik shar kameraga qoʻyiladi va uning atrofidagi bosim oʻzgarmas haroratda 30 kPa gacha tushiriladi. Uning yangi hajmi qancha? (p₁V₁ = p₂V₂)', s: ['V₂ = p₁ V₁ / p₂', '= 100 × 2.0 / 30', '≈ 6.67 L'], e: 'Shar uch baravardan ham kattalashadi — cheklanmagan skafandr qopi koinotda aynan shunday qilishga urinardi.', h: 'Boyl qonuni.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: what does the balloon experiment show about spacesuit design?', o: ['Without a restraint layer, the gas inside the suit would make it balloon outwards in the vacuum', 'Spacesuits should be made of rubber only', 'Lower outside pressure makes the suit shrink', 'Pressure has no effect on a suit'], e: 'The restraint layer holds the suit to the shape of the body while the bladder holds the pressure.', h: 'Gas expands into the vacuum.' },
    uz: { p: 'Amaliy: shar tajribasi skafandr loyihasi haqida nimani koʻrsatadi?', o: ['Cheklovchi qatlamsiz skafandr ichidagi gaz vakuumda uni tashqariga shishirib yuborardi', 'Skafandrlar faqat rezinadan yasalishi kerak', 'Pastroq tashqi bosim skafandrni qisqartiradi', 'Bosim skafandrga taʼsir qilmaydi'], e: 'Cheklovchi qatlam skafandrni tana shaklida ushlab turadi, qop esa bosimni saqlaydi.', h: 'Gaz vakuumga kengayadi.' },
  },
  // 22
  {
    t: 'num', a: 18000, u: 'N', d: 2,
    en: { p: 'The torso of a suit has a surface area of about 0.60 m². What total outward force does the 30 kPa pressure exert on it?', s: ['F = p A', '= 30 000 × 0.60', '= 18 000 N'], e: 'Nearly two tonnes of force spread over the torso — the suit’s fabric and joints must take it all.', h: 'Pressure × area.' },
    uz: { p: 'Skafandr tanasining sirt yuzasi taxminan 0.60 m². 30 kPa bosim unga qanday umumiy tashqariga yoʻnalgan kuch bilan taʼsir qiladi?', s: ['F = p A', '= 30 000 × 0.60', '= 18 000 N'], e: 'Tanaga taqsimlangan qariyb ikki tonna kuch — skafandr matosi va boʻgʻimlari hammasini koʻtarishi kerak.', h: 'Bosim × yuza.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is it hard to bend the arm of a pressurised spacesuit?', o: ['Bending would squeeze the gas into a smaller volume, so the suit resists, like a stiff balloon', 'The fabric freezes in space', 'Gravity pulls the arm straight', 'The suit has no joints at all'], e: 'Engineers design special joints that bend without changing the volume inside.', h: 'Volume and pressure.' },
    uz: { p: 'Nima uchun bosim ostidagi skafandr qoʻlini bukish qiyin?', o: ['Bukish gazni kichikroq hajmga siqardi, shuning uchun skafandr qattiq shar kabi qarshilik qiladi', 'Koinotda mato muzlaydi', 'Gravitatsiya qoʻlni toʻgʻri tortadi', 'Skafandrda umuman boʻgʻimlar yoʻq'], e: 'Muhandislar ichidagi hajmni oʻzgartirmasdan bukiladigan maxsus boʻgʻimlarni loyihalaydi.', h: 'Hajm va bosim.' },
  },
  // 24
  {
    t: 'num', a: 29.4, u: 'kPa', d: 1,
    en: { p: 'On Mars the air pressure is about 0.6 kPa. What pressure difference must a 30 kPa suit hold there?', s: ['Δp = 30 − 0.6', '= 29.4 kPa'], e: 'Mars’s thin air barely helps: a Mars suit must hold almost the full pressure, like a space suit.', h: 'Inside minus outside.' },
    uz: { p: 'Marsda havo bosimi taxminan 0.6 kPa. 30 kPa li skafandr u yerda qanday bosim farqini ushlab turishi kerak?', s: ['Δp = 30 − 0.6', '= 29.4 kPa'], e: 'Marsning siyrak havosi deyarli yordam bermaydi: Mars skafandri xuddi kosmik skafandr kabi deyarli toʻliq bosimni ushlab turishi kerak.', h: 'Ichkaridan tashqarini ayiring.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A spacesuit must stop the astronaut from overheating on the sunny side and from freezing on the shaded side at the same time.', e: 'True. Insulation slows heat flow in both directions, and the cooling garment removes body heat.', h: 'Hot and cold at once.' },
    uz: { p: 'Skafandr bir vaqtning oʻzida astronavtni quyoshli tomonda qizib ketishdan va soyali tomonda muzlashdan saqlashi kerak.', e: 'Toʻgʻri. Izolyatsiya issiqlik oqimini ikkala yoʻnalishda sekinlashtiradi, sovutuvchi kiyim esa tana issiqligini olib ketadi.', h: 'Bir vaqtda issiq va sovuq.' },
  },
  // 26
  {
    t: 'num', a: 194, u: 'N', d: 2, tol: 0.02,
    en: { p: 'A lunar spacesuit has a mass of 120 kg. What does it weigh on the Moon, where g = 1.62 N/kg?', s: ['W = m g', '= 120 × 1.62', '≈ 194 N'], e: 'Heavy on Earth but manageable on the Moon — though its mass still makes it hard to stop and turn.', h: 'W = mg with lunar gravity.' },
    uz: { p: 'Oy skafandrining massasi 120 kg. g = 1.62 N/kg boʻlgan Oyda u qancha ogʻirlikka ega?', s: ['W = m g', '= 120 × 1.62', '≈ 194 N'], e: 'Yerda ogʻir, Oyda esa koʻtarsa boʻladi — lekin uning massasi toʻxtash va burilishni baribir qiyinlashtiradi.', h: 'Oy gravitatsiyasi bilan W = mg.' },
  },
]);

export const xSpacesuits: Lesson = {
  id: 'x-spacesuits',
  title: 'Spacesuits',
  tagline: 'A spacecraft shaped like a person',
  level: 2,
  hook: 'Closing your hand inside a spacesuit glove is like squeezing a stiff balloon hundreds of times an hour. Astronauts come back from long spacewalks with sore, bruised fingers — all because of air pressure.',
  teaser: 'Next time: spinning a spacecraft to make its own gravity.',
  concepts: [
    { heading: 'A personal spacecraft', body: 'A spacesuit supplies **pressure**, **oxygen** and **cooling**, removes CO₂, and shields against heat, cold, radiation and tiny particles. Above about 19 km (the **Armstrong limit**) an unprotected body’s fluids would boil.' },
    { heading: 'Pressure and force', body: 'Gas inside the suit pushes outwards with **F = pA** on every part. To keep joints bendable, suits use **pure oxygen at about 30 kPa** instead of air at 101 kPa — still more oxygen per breath than on Earth.' },
    { heading: 'Layers', body: 'An airtight **bladder** holds the pressure; a **restraint layer** stops it ballooning; many thin reflective **insulation** layers block heat; a tough **outer layer** resists tears. A liquid-cooled undergarment carries away body heat.' },
    { heading: 'Getting ready', body: 'Astronauts **prebreathe** pure oxygen to flush nitrogen from their blood and avoid the bends, then check the suit for leaks before the airlock is emptied. A suit supports about **eight hours** outside.' },
  ],
  formulas: [
    {
      name: 'Pressure force',
      expr: 'F = p A',
      vars: [
        { sym: 'F', meaning: 'force on a surface', unit: 'N' },
        { sym: 'p', meaning: 'pressure difference across it', unit: 'Pa' },
        { sym: 'A', meaning: 'area', unit: 'm²' },
      ],
      note: 'Typical suit pressure: about 30 kPa of pure oxygen. In space the outside pressure is zero.',
    },
  ],
  visual: { kind: 'pressure', caption: 'Pressure pushes equally in all directions on every surface. Inside a suit, the gas pushes outwards on gloves, joints and visor alike.' },
  worked: {
    title: 'Forces on a suit',
    steps: ['Suit pressure p = 30 kPa = 30 000 Pa; outside = 0', 'Visor, A = 0.040 m²: F = pA = 1200 N', 'Glove, A = 0.020 m²: F = 600 N (2020 N at 101 kPa)', 'Lower pressure makes the suit far easier to bend'],
  },
  objectives: ['Explain why a spacesuit is needed and what it provides', 'Use F = pA and the gas laws to explain suit design', 'Describe the suit’s layers, cooling and the reason for prebreathing'],
  realWorld: 'Engineers are developing tighter “mechanical counter-pressure” suits that squeeze the body with stretchy fabric instead of gas, which could make moving on Mars far easier.',
  questions: ssQs.questions,
  review: ['A suit provides pressure, oxygen, cooling and protection.', 'F = pA; suits use about 30 kPa of pure oxygen to stay flexible.', 'Layers: bladder, restraint, insulation, outer cover; water-cooled undergarment.', 'Prebreathing prevents the bends.'],
};

export const xSpacesuitsUz: LessonPack = {
  c: [
    ['Shaxsiy kosmik kema', 'Skafandr **bosim**, **kislorod** va **sovutish**ni taʼminlaydi, CO₂ ni olib tashlaydi hamda issiqlik, sovuq, radiatsiya va mayda zarralardan himoya qiladi. Taxminan 19 km dan yuqorida (**Armstrong chegarasi**) himoyasiz tananing suyuqliklari qaynab ketardi.'],
    ['Bosim va kuch', 'Skafandr ichidagi gaz har bir qismga **F = pA** kuch bilan tashqariga bosadi. Boʻgʻimlar bukiladigan boʻlishi uchun skafandrlar 101 kPa li havo oʻrniga **taxminan 30 kPa li sof kisloroddan** foydalanadi — bu baribir Yerdagidan har nafasda koʻproq kislorod beradi.'],
    ['Qatlamlar', 'Germetik **qop** bosimni ushlab turadi; **cheklovchi qatlam** uning shishib ketishiga yoʻl qoʻymaydi; koʻplab yupqa qaytaruvchi **izolyatsiya** qatlamlari issiqlikni toʻsadi; mustahkam **tashqi qatlam** yirtilishga qarshilik qiladi. Suyuqlik bilan sovutiladigan ichki kiyim tana issiqligini olib ketadi.'],
    ['Tayyorgarlik', 'Astronavtlar kesson kasalligidan saqlanish uchun qonidan azotni chiqarish maqsadida sof kislorod bilan **oldindan nafas oladi**, soʻng shlyuz boʻshatilishidan oldin skafandrni tirqishlarga tekshiradi. Skafandr tashqarida taxminan **sakkiz soat** taʼminlaydi.'],
  ],
  f: [{ n: 'Bosim kuchi', v: ['sirtga taʼsir qiluvchi kuch', 'u orqali bosim farqi', 'yuza'], note: 'Odatiy skafandr bosimi: taxminan 30 kPa sof kislorod. Koinotda tashqi bosim nolga teng.' }],
  cap: 'Bosim har bir sirtga barcha yoʻnalishlarda teng taʼsir qiladi. Skafandr ichida gaz qoʻlqoplar, boʻgʻimlar va oynaga birday tashqariga bosadi.',
  w: { t: 'Skafandrdagi kuchlar', s: ['Skafandr bosimi p = 30 kPa = 30 000 Pa; tashqarida = 0', 'Oyna, A = 0.040 m²: F = pA = 1200 N', 'Qoʻlqop, A = 0.020 m²: F = 600 N (101 kPa da 2020 N)', 'Pastroq bosim skafandrni bukishni ancha osonlashtiradi'] },
  obj: ['Skafandr nima uchun kerakligini va u nimalarni taʼminlashini tushuntirish', 'Skafandr loyihasini tushuntirish uchun F = pA va gaz qonunlaridan foydalanish', 'Skafandr qatlamlari, sovutish va oldindan nafas olish sababini tasvirlash'],
  rw: 'Muhandislar tanani gaz oʻrniga choʻziluvchan mato bilan siqadigan zichroq “mexanik qarshi bosim” skafandrlarini ishlab chiqmoqda, ular Marsda harakatlanishni ancha osonlashtirishi mumkin.',
  r: ['Skafandr bosim, kislorod, sovutish va himoyani taʼminlaydi.', 'F = pA; skafandrlar egiluvchan qolish uchun taxminan 30 kPa sof kisloroddan foydalanadi.', 'Qatlamlar: qop, cheklovchi, izolyatsiya, tashqi qoplama; suv bilan sovutiladigan ichki kiyim.', 'Oldindan nafas olish kesson kasalligining oldini oladi.'],
  hk: 'Skafandr qoʻlqopi ichida qoʻlingizni yumish soatiga yuzlab marta qattiq sharni siqishga oʻxshaydi. Astronavtlar uzoq ochiq koinot sayrlaridan barmoqlari ogʻrigan, koʻkargan holda qaytadi — hammasi havo bosimi tufayli.',
  tz: 'Keyingi safar: kosmik kemani aylantirib, oʻzining gravitatsiyasini hosil qilish.',
  q: ssQs.uz,
};

// ─────────────────────────────── Artificial Gravity ───────────────────────────────

const agQs = bank('x-artificial-gravity', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How can a spinning space station give its crew “artificial gravity”?', o: ['The floor pushes the crew towards the centre to keep them moving in a circle, and they feel this push as weight', 'Spinning creates real gravity from nothing', 'Magnets in the floor pull on their boots', 'Spinning makes the station heavier'], e: 'Like the floor of a fast fairground ride, the station’s outer wall becomes the “floor”.', h: 'Centripetal force felt as weight.' },
    uz: { p: 'Aylanayotgan kosmik stansiya ekipajga qanday qilib “sunʼiy gravitatsiya” bera oladi?', o: ['Ekipajni aylana boʻylab harakatda saqlash uchun pol ularni markazga qarab itaradi va ular bu itarishni ogʻirlik sifatida sezadi', 'Aylanish hech narsadan haqiqiy gravitatsiya yaratadi', 'Poldagi magnitlar ularning etiklarini tortadi', 'Aylanish stansiyani ogʻirroq qiladi'], e: 'Tez aylanadigan attraksion poli kabi stansiyaning tashqi devori “pol”ga aylanadi.', h: 'Ogʻirlik sifatida sezilgan markazga intilma kuch.' },
  },
  // 2
  {
    t: 'num', a: 0.313, u: 'rad/s', d: 2, tol: 0.02,
    en: { p: 'A ring-shaped station has a radius of 100 m. What angular speed gives 1 g (9.8 m/s²) at the rim? (a = ω² r)', s: ['ω = √(a / r)', '= √(9.8 / 100)', '≈ 0.313 rad/s'], e: 'A slow, steady turn is enough for a large station.', h: 'Rearrange a = ω²r.' },
    uz: { p: 'Halqa shaklidagi stansiyaning radiusi 100 m. Chetida 1 g (9.8 m/s²) beradigan burchak tezlik qancha? (a = ω² r)', s: ['ω = √(a / r)', '= √(9.8 / 100)', '≈ 0.313 rad/s'], e: 'Katta stansiya uchun sekin, barqaror aylanish yetarli.', h: 'a = ω²r ni ifodalang.' },
  },
  // 3
  {
    t: 'num', a: 20.1, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long does that station (ω = 0.313 rad/s) take to turn once? (T = 2π / ω)', s: ['T = 2π / ω', '= 6.283 / 0.313', '≈ 20.1 s'], e: 'One turn every twenty seconds.', h: 'A full turn is 2π radians.' },
    uz: { p: 'Oʻsha stansiya (ω = 0.313 rad/s) bir marta aylanishi uchun qancha vaqt ketadi? (T = 2π / ω)', s: ['T = 2π / ω', '= 6.283 / 0.313', '≈ 20.1 s'], e: 'Har yigirma soniyada bitta aylanish.', h: 'Toʻliq aylanish 2π radian.' },
  },
  // 4
  {
    t: 'num', a: 2.99, u: 'rpm', d: 2, tol: 0.02,
    en: { p: 'How many revolutions per minute is one turn every 20.1 s?', s: ['rpm = 60 / 20.1', '≈ 2.99'], e: 'About 3 rpm — near the upper limit that most people find comfortable.', h: 'Turns in 60 seconds.' },
    uz: { p: 'Har 20.1 s da bitta aylanish daqiqasiga necha aylanish?', s: ['ayl/min = 60 / 20.1', '≈ 2.99'], e: 'Taxminan 3 ayl/min — aksariyat odamlar qulay deb biladigan yuqori chegaraga yaqin.', h: '60 soniyadagi aylanishlar.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'People tend to feel dizzy and sick if a station spins faster than a few revolutions per minute, so large radii are preferred.', e: 'True. A bigger radius gives the same artificial gravity with a slower, gentler spin.', h: 'Comfort limits the spin rate.' },
    uz: { p: 'Agar stansiya daqiqasiga bir necha aylanishdan tezroq aylansa, odamlarning boshi aylanib, koʻngli ayniydi, shuning uchun katta radiuslar afzal.', e: 'Toʻgʻri. Kattaroq radius sekinroq, yumshoqroq aylanish bilan bir xil sunʼiy gravitatsiya beradi.', h: 'Qulaylik aylanish tezligini cheklaydi.' },
  },
  // 6
  {
    t: 'num', a: 223, u: 'm', d: 3, tol: 0.02,
    en: { p: 'If the spin is limited to 2.0 rpm, what radius is needed for 1 g? (ω = 2.0 × 2π / 60, r = a / ω²)', s: ['ω = 2.0 × 2π / 60 ≈ 0.2094 rad/s', 'r = 9.8 / 0.2094²', '≈ 223 m'], e: 'A ring nearly half a kilometre across — a huge structure to build in space.', h: 'Find ω first.' },
    uz: { p: 'Agar aylanish 2.0 ayl/min bilan cheklansa, 1 g uchun qanday radius kerak? (ω = 2.0 × 2π / 60, r = a / ω²)', s: ['ω = 2.0 × 2π / 60 ≈ 0.2094 rad/s', 'r = 9.8 / 0.2094²', '≈ 223 m'], e: 'Diametri qariyb yarim kilometrlik halqa — koinotda qurish uchun ulkan inshoot.', h: 'Avval ω ni toping.' },
  },
  // 7
  {
    t: 'num', a: 4.5, u: 'm/s²', d: 1,
    en: { p: 'What artificial gravity is felt 50 m from the centre of a station spinning at 0.30 rad/s?', s: ['a = ω² r', '= 0.30² × 50', '= 4.5 m/s²'], e: 'Just under half of Earth’s gravity — a bit more than on Mars.', h: 'a = ω²r.' },
    uz: { p: '0.30 rad/s tezlikda aylanayotgan stansiya markazidan 50 m uzoqlikda qanday sunʼiy gravitatsiya seziladi?', s: ['a = ω² r', '= 0.30² × 50', '= 4.5 m/s²'], e: 'Yer gravitatsiyasining yarmidan biroz kam — Marsdagidan biroz koʻp.', h: 'a = ω²r.' },
  },
  // 8
  {
    t: 'num', a: 9.62, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'In the 100 m station (ω² = 0.098 /s²), a person 1.8 m tall stands at the rim. What is the artificial gravity at their head, 98.2 m from the centre?', s: ['a = ω² r', '= 0.098 × 98.2', '≈ 9.62 m/s²'], e: 'About 2% less than at their feet — small in a big station, but very noticeable in a small one.', h: 'Same ω², smaller r.' },
    uz: { p: '100 m li stansiyada (ω² = 0.098 /s²) boʻyi 1.8 m boʻlgan odam chetda turibdi. Markazdan 98.2 m uzoqlikdagi uning boshida sunʼiy gravitatsiya qancha?', s: ['a = ω² r', '= 0.098 × 98.2', '≈ 9.62 m/s²'], e: 'Oyoqlaridagidan taxminan 2% kam — katta stansiyada kichik, lekin kichik stansiyada juda sezilarli.', h: 'ω² bir xil, r kichikroq.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a small, fast-spinning station, turning your head or moving quickly can make you dizzy. Why?', o: ['Moving in a rotating frame produces odd sideways (Coriolis) effects that confuse the balance organs in the ear', 'The air is thinner in a spinning station', 'Spinning stops blood reaching the brain completely', 'Gravity changes direction every second'], e: 'Experiments in rotating rooms show people can adapt, but slower spin rates help a lot.', h: 'Strange effects in a rotating frame.' },
    uz: { p: 'Kichik, tez aylanayotgan stansiyada boshni burish yoki tez harakatlanish boshni aylantirishi mumkin. Nima uchun?', o: ['Aylanayotgan sanoq sistemasida harakatlanish gʻalati yon (Koriolis) taʼsirlarini hosil qilib, quloqdagi muvozanat organlarini chalgʻitadi', 'Aylanayotgan stansiyada havo siyrakroq', 'Aylanish qonning miyaga yetishini butunlay toʻxtatadi', 'Gravitatsiya har soniyada yoʻnalishini oʻzgartiradi'], e: 'Aylanuvchi xonalardagi tajribalar odamlar moslasha olishini koʻrsatadi, lekin sekinroq aylanish ancha yordam beradi.', h: 'Aylanuvchi sistemadagi gʻalati taʼsirlar.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with its meaning.', pairs: [['ω', 'angular speed, in radians per second'], ['r', 'distance from the centre of rotation'], ['ω² r', 'the centripetal acceleration, felt as artificial gravity'], ['ω r', 'the speed of the floor around the centre']], e: 'With these, any rotating habitat can be designed.', h: 'Spin, distance, gravity, rim speed.' },
    uz: { p: 'Har bir kattalikni uning maʼnosi bilan moslang.', pairs: [['ω', 'burchak tezlik, radian/soniyada'], ['r', 'aylanish markazigacha masofa'], ['ω² r', 'sunʼiy gravitatsiya sifatida seziladigan markazga intilma tezlanish'], ['ω r', 'polning markaz atrofidagi tezligi']], e: 'Bular yordamida har qanday aylanuvchi yashash joyini loyihalash mumkin.', h: 'Aylanish, masofa, gravitatsiya, chet tezligi.' },
  },
  // 11
  {
    t: 'num', a: 31.3, u: 'm/s', d: 1,
    en: { p: 'How fast does the rim of the 100 m station (ω = 0.313 rad/s) move?', s: ['v = ω r', '= 0.313 × 100', '= 31.3 m/s'], e: 'Over 110 km/h, yet the crew standing on it feel nothing but steady “gravity”.', h: 'v = ωr.' },
    uz: { p: '100 m li stansiya (ω = 0.313 rad/s) cheti qanchalik tez harakatlanadi?', s: ['v = ω r', '= 0.313 × 100', '= 31.3 m/s'], e: 'Soatiga 110 km dan ortiq, lekin uning ustida turgan ekipaj barqaror “gravitatsiya”dan boshqa hech narsani sezmaydi.', h: 'v = ωr.' },
  },
  // 12
  {
    t: 'num', a: 0.192, u: 'rad/s', d: 2, tol: 0.02,
    en: { p: 'A 100 m radius station is to copy Mars’s gravity (3.7 m/s²) to prepare crews. What angular speed is needed?', s: ['ω = √(a / r)', '= √(3.7 / 100)', '≈ 0.192 rad/s'], e: 'A gentler spin, just under 2 rpm.', h: 'ω = √(a / r).' },
    uz: { p: 'Ekipajlarni tayyorlash uchun 100 m radiusli stansiya Mars gravitatsiyasini (3.7 m/s²) takrorlashi kerak. Qanday burchak tezlik kerak?', s: ['ω = √(a / r)', '= √(3.7 / 100)', '≈ 0.192 rad/s'], e: 'Yumshoqroq aylanish, 2 ayl/min dan biroz kam.', h: 'ω = √(a / r).' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student explains artificial gravity. Which line is wrong?', lines: ['Spinning a station makes its outer floor push on the crew', 'This push provides the centripetal force', 'The artificial gravity is strongest at the centre of the station', 'Larger radii allow slower, more comfortable spin rates'], e: 'a = ω²r, so the artificial gravity is ZERO at the centre and strongest at the rim.', h: 'What is r at the centre?' },
    uz: { p: 'Oʻquvchi sunʼiy gravitatsiyani tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Stansiyani aylantirish uning tashqi polini ekipajga bosadigan qiladi', 'Bu itarish markazga intilma kuchni taʼminlaydi', 'Sunʼiy gravitatsiya stansiya markazida eng kuchli', 'Kattaroq radiuslar sekinroq, qulayroq aylanish tezligiga imkon beradi'], e: 'a = ω²r, demak sunʼiy gravitatsiya markazda NOLGA teng va chetda eng kuchli.', h: 'Markazda r qancha?' },
  },
  // 14
  {
    t: 'order', d: 1,
    en: { p: 'In a spinning station, put these places in order from weakest artificial gravity to strongest.', items: ['Near the hub', 'Halfway out along a spoke', 'Three-quarters of the way out', 'At the rim'], e: 'Artificial gravity grows in proportion to the distance from the centre.', h: 'a ∝ r.' },
    uz: { p: 'Aylanayotgan stansiyada bu joylarni eng kuchsiz sunʼiy gravitatsiyadan eng kuchlisigacha tartiblang.', items: ['Markaziy qism (vtulka) yaqinida', 'Spitsa boʻylab yarim yoʻlda', 'Yoʻlning toʻrtdan uch qismida', 'Chetda'], e: 'Sunʼiy gravitatsiya markazgacha masofaga proporsional oʻsadi.', h: 'a ∝ r.' },
  },
  // 15
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'At the same spin rate, doubling the distance from the centre multiplies the artificial gravity by ___.', e: 'a = ω²r: with ω fixed, a is proportional to r.', h: 'a ∝ r.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir xil aylanish tezligida markazgacha masofani ikki baravar oshirish sunʼiy gravitatsiyani ___ ga koʻpaytiradi.', e: 'a = ω²r: ω oʻzgarmas boʻlsa, a r ga proporsional.', h: 'a ∝ r.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If an astronaut in a spinning station lets go of a ball, it appears to “fall” towards the rim.', e: 'True. Once released, the ball moves in a straight line while the floor curves round to meet it — it looks just like falling.', h: 'Straight line versus curving floor.' },
    uz: { p: 'Agar aylanayotgan stansiyadagi astronavt toʻpni qoʻyib yuborsa, u chetga qarab “tushayotgandek” koʻrinadi.', e: 'Toʻgʻri. Qoʻyib yuborilgach, toʻp toʻgʻri chiziq boʻylab harakatlanadi, pol esa unga qarab egilib keladi — bu xuddi tushishga oʻxshaydi.', h: 'Toʻgʻri chiziq va egiluvchi pol.' },
  },
  // 17
  {
    t: 'num', a: 0.419, u: 'rad/s', d: 1, tol: 0.02,
    en: { p: 'Convert a spin rate of 4.0 rpm into radians per second.', s: ['ω = 4.0 × 2π / 60', '≈ 0.419 rad/s'], e: 'Each revolution is 2π radians, and there are 60 seconds in a minute.', h: 'Multiply by 2π, divide by 60.' },
    uz: { p: '4.0 ayl/min aylanish tezligini radian/soniyaga aylantiring.', s: ['ω = 4.0 × 2π / 60', '≈ 0.419 rad/s'], e: 'Har bir aylanish 2π radian, bir daqiqada esa 60 soniya bor.', h: '2π ga koʻpaytirib, 60 ga boʻling.' },
  },
  // 18
  {
    t: 'num', a: 1.75, u: 'm/s²', d: 2, tol: 0.02,
    en: { p: 'A small spinning module has a radius of 10 m and turns at 0.419 rad/s. What artificial gravity does it give at its rim?', s: ['a = ω² r', '= 0.419² × 10', '≈ 1.75 m/s²'], e: 'Only about the Moon’s gravity, even at 4 rpm — small habitats cannot easily reach 1 g comfortably.', h: 'a = ω²r.' },
    uz: { p: 'Kichik aylanuvchi modulning radiusi 10 m va u 0.419 rad/s tezlikda aylanadi. U chetida qanday sunʼiy gravitatsiya beradi?', s: ['a = ω² r', '= 0.419² × 10', '≈ 1.75 m/s²'], e: '4 ayl/min da ham atigi taxminan Oy gravitatsiyasicha — kichik yashash joylari 1 g ga qulay tarzda osonlikcha yeta olmaydi.', h: 'a = ω²r.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why are engineers interested in artificial gravity at all?', o: ['Months of weightlessness cause bone and muscle loss and other health problems', 'It makes spacecraft faster', 'It saves fuel during launch', 'It stops radiation'], e: 'Astronauts exercise for about two hours a day, but still lose some bone mass on long missions.', h: 'Health on long missions.' },
    uz: { p: 'Nima uchun muhandislar umuman sunʼiy gravitatsiyaga qiziqadi?', o: ['Oylab vaznsizlik suyak va mushaklarning yoʻqolishiga va boshqa sogʻliq muammolariga sabab boʻladi', 'U kosmik kemalarni tezroq qiladi', 'U uchirishda yoqilgʻini tejaydi', 'U radiatsiyani toʻxtatadi'], e: 'Astronavtlar kuniga taxminan ikki soat mashq qiladi, lekin uzoq missiyalarda baribir biroz suyak massasini yoʻqotadi.', h: 'Uzoq missiyalarda sogʻliq.' },
  },
  // 20
  {
    t: 'num', a: 79, u: 'm/s²', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: in the circular-motion lab, a 0.20 kg mass moves round a circle of radius 0.50 m twice every second. What is its centripetal acceleration? (ω = 2π × 2.0)', s: ['ω = 2π × 2.0 ≈ 12.57 rad/s', 'a = ω² r = 12.57² × 0.50', '≈ 79 m/s²'], e: 'About 8 g — a small, fast circle gives a large acceleration.', h: 'Find ω from the turns per second.' },
    uz: { p: 'Amaliy: aylanma harakat laboratoriyasida 0.20 kg massa radiusi 0.50 m boʻlgan aylana boʻylab har soniyada ikki marta aylanadi. Uning markazga intilma tezlanishi qancha? (ω = 2π × 2.0)', s: ['ω = 2π × 2.0 ≈ 12.57 rad/s', 'a = ω² r = 12.57² × 0.50', '≈ 79 m/s²'], e: 'Taxminan 8 g — kichik, tez aylana katta tezlanish beradi.', h: 'ω ni soniyadagi aylanishlardan toping.' },
  },
  // 21
  {
    t: 'num', a: 15.8, u: 'N', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: what tension must the string provide to keep that 0.20 kg mass moving with a centripetal acceleration of 79 m/s²?', s: ['F = m a', '= 0.20 × 79', '≈ 15.8 N'], e: 'In a space station, the floor plays the part of the string.', h: 'F = ma.' },
    uz: { p: 'Amaliy: oʻsha 0.20 kg massani 79 m/s² markazga intilma tezlanish bilan harakatda saqlash uchun ip qanday taranglik berishi kerak?', s: ['F = m a', '= 0.20 × 79', '≈ 15.8 N'], e: 'Kosmik stansiyada ip vazifasini pol bajaradi.', h: 'F = ma.' },
  },
  // 22
  {
    t: 'num', a: 21.1, u: 'rpm', d: 3, tol: 0.02,
    en: { p: 'A short-arm centrifuge inside a station has a radius of 2.0 m. How many rpm would it need to give 1 g (9.8 m/s²)?', s: ['ω = √(9.8 / 2.0) ≈ 2.21 rad/s', 'rpm = 2.21 × 60 / 2π', '≈ 21.1'], e: 'Far too fast to live in, but fine for short sessions of exercise or medical tests.', h: 'Find ω, then convert to rpm.' },
    uz: { p: 'Stansiya ichidagi qisqa yelkali sentrifuganing radiusi 2.0 m. 1 g (9.8 m/s²) berish uchun unga daqiqasiga necha aylanish kerak?', s: ['ω = √(9.8 / 2.0) ≈ 2.21 rad/s', 'ayl/min = 2.21 × 60 / 2π', '≈ 21.1'], e: 'Unda yashash uchun haddan tashqari tez, lekin qisqa mashgʻulotlar yoki tibbiy sinovlar uchun mos.', h: 'ω ni toping, soʻng ayl/min ga aylantiring.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'On Earth, a human centrifuge can expose pilots and astronauts to high g so they can train for launches and manoeuvres.', e: 'True. The same physics — a = ω²r — produces many times normal gravity in a long, fast-spinning arm.', h: 'The same physics on Earth.' },
    uz: { p: 'Yerda inson sentrifugasi uchuvchilar va astronavtlarni uchirish va manevrlarga tayyorlash uchun yuqori g ga duchor qila oladi.', e: 'Toʻgʻri. Xuddi shu fizika — a = ω²r — uzun, tez aylanadigan yelkada oddiy gravitatsiyadan bir necha baravar koʻp tezlanish hosil qiladi.', h: 'Yerda xuddi shu fizika.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A bathroom scale is placed on the rim floor of a spinning station. What does it read?', o: ['mω²r — the push needed to keep you moving in a circle at that radius', 'Zero, because there is no gravity in space', 'Your weight on Earth, whatever the spin rate', 'It cannot work in space'], e: 'The scale measures the contact force, which is exactly the centripetal force.', h: 'A scale measures the push of the floor.' },
    uz: { p: 'Aylanayotgan stansiyaning chetidagi polga hammom tarozisi qoʻyiladi. U nimani koʻrsatadi?', o: ['mω²r — sizni shu radiusda aylana boʻylab harakatda saqlash uchun kerakli itarish', 'Nol, chunki koinotda gravitatsiya yoʻq', 'Aylanish tezligidan qatʼi nazar, Yerdagi ogʻirligingiz', 'U koinotda ishlay olmaydi'], e: 'Tarozi kontakt kuchini oʻlchaydi, u aynan markazga intilma kuch.', h: 'Tarozi polning itarishini oʻlchaydi.' },
  },
  // 25
  {
    t: 'num', a: 315, u: 'N', d: 1,
    en: { p: 'What does a scale on the rim read for a 70 kg astronaut where the artificial gravity is 4.5 m/s²?', s: ['F = m a', '= 70 × 4.5', '= 315 N'], e: 'Less than half of their 686 N weight on Earth.', h: 'F = ma.' },
    uz: { p: 'Sunʼiy gravitatsiya 4.5 m/s² boʻlgan chetda 70 kg li astronavt uchun tarozi nimani koʻrsatadi?', s: ['F = m a', '= 70 × 4.5', '= 315 N'], e: 'Uning Yerdagi 686 N ogʻirligining yarmidan kam.', h: 'F = ma.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'An astronaut runs along the rim of a spinning station in the same direction as the spin. How does their weight feel?', o: ['Heavier, because their speed around the centre increases, so a larger centripetal force is needed', 'Lighter, because they are moving', 'Exactly the same', 'They float off the floor'], e: 'Running against the spin would make them feel lighter — a strange effect that does not happen on Earth.', h: 'More speed round the centre needs more force.' },
    uz: { p: 'Astronavt aylanayotgan stansiya cheti boʻylab aylanish yoʻnalishida yuguradi. U ogʻirligini qanday his qiladi?', o: ['Ogʻirroq, chunki uning markaz atrofidagi tezligi ortadi va kattaroq markazga intilma kuch kerak boʻladi', 'Yengilroq, chunki u harakatlanmoqda', 'Aynan bir xil', 'U poldan koʻtarilib suzib ketadi'], e: 'Aylanishga qarshi yugurish uni yengilroq his qildirardi — Yerda sodir boʻlmaydigan gʻalati taʼsir.', h: 'Markaz atrofida koʻproq tezlik koʻproq kuch talab qiladi.' },
  },
]);

export const xArtificialGravity: Lesson = {
  id: 'x-artificial-gravity',
  title: 'Artificial Gravity',
  tagline: 'Spinning a spacecraft to make its own weight',
  level: 3,
  hook: 'In films, giant wheel-shaped space stations turn slowly against the stars while people walk around inside as if on Earth. The physics is real: spin something fast enough, and its floor becomes “down”.',
  teaser: 'Next time: seven minutes of terror — landing a spacecraft on Mars.',
  concepts: [
    { heading: 'Weight from spin', body: 'In a spinning station the outer floor must push the crew **towards the centre** to keep them moving in a circle. They feel this push as **weight**: an artificial gravity of **a = ω²r**.' },
    { heading: 'Radius and spin rate', body: 'For 1 g, ω = √(9.8 / r). A 100 m station needs about **3 rpm**; comfort limits of about 2 rpm push the radius above 200 m. Small habitats can reach 1 g only with uncomfortably fast spins.' },
    { heading: 'Strange effects', body: 'Gravity grows from **zero at the hub** to its maximum at the rim, and is weaker at your head than your feet. Moving or turning your head produces **Coriolis** effects; running with the spin makes you feel heavier.' },
    { heading: 'Why bother', body: 'Long weightlessness causes **bone and muscle loss**. Artificial gravity could protect crews on journeys to Mars. On Earth, **centrifuges** use the same physics to train pilots.' },
  ],
  formulas: [
    {
      name: 'Artificial gravity',
      expr: 'a = ω² r',
      vars: [
        { sym: 'a', meaning: 'centripetal acceleration, felt as gravity', unit: 'm/s²' },
        { sym: 'ω', meaning: 'angular speed', unit: 'rad/s' },
        { sym: 'r', meaning: 'distance from the centre of rotation', unit: 'm' },
      ],
      note: 'ω = 2π × (revolutions per second). Rim speed v = ωr. Felt weight = mω²r.',
    },
  ],
  visual: { kind: 'free-body', caption: 'Only one force acts on a person standing on the rim: the floor’s push towards the centre. That push is the centripetal force, and it feels exactly like weight.' },
  worked: {
    title: 'Designing a 1 g ring',
    steps: ['Target a = 9.8 m/s² at r = 100 m', 'ω = √(a / r) = √(9.8 / 100) ≈ 0.313 rad/s', 'Period T = 2π / ω ≈ 20.1 s, about 3 rpm', 'Rim speed v = ωr ≈ 31.3 m/s'],
  },
  objectives: ['Explain how a spinning habitat produces artificial gravity', 'Use a = ω²r to find spin rates, radii and felt weight', 'Describe the problems of small, fast-spinning habitats and why artificial gravity matters'],
  realWorld: 'Astronauts on the ISS lose around 1% of their bone density per month despite daily exercise — one reason space agencies keep studying centrifuges and spinning spacecraft.',
  questions: agQs.questions,
  review: ['The floor pushes the crew towards the centre; this feels like weight.', 'a = ω²r; 1 g at 100 m needs about 3 rpm.', 'Zero at the hub; Coriolis effects in small, fast stations.', 'Protects against bone and muscle loss on long missions.'],
};

export const xArtificialGravityUz: LessonPack = {
  c: [
    ['Aylanishdan ogʻirlik', 'Aylanayotgan stansiyada tashqi pol ekipajni aylana boʻylab harakatda saqlash uchun ularni **markazga qarab** itarishi kerak. Ular bu itarishni **ogʻirlik** sifatida sezadi: **a = ω²r** sunʼiy gravitatsiya.'],
    ['Radius va aylanish tezligi', '1 g uchun ω = √(9.8 / r). 100 m li stansiyaga taxminan **3 ayl/min** kerak; taxminan 2 ayl/min qulaylik chegarasi radiusni 200 m dan oshiradi. Kichik yashash joylari 1 g ga faqat noqulay tez aylanish bilan yetadi.'],
    ['Gʻalati taʼsirlar', 'Gravitatsiya **markazda noldan** chetdagi eng katta qiymatgacha oʻsadi va boshingizda oyoqlaringizdagidan kuchsizroq. Harakatlanish yoki boshni burish **Koriolis** taʼsirlarini hosil qiladi; aylanish yoʻnalishida yugurish sizni ogʻirroq his qildiradi.'],
    ['Nima uchun kerak', 'Uzoq vaznsizlik **suyak va mushaklarning yoʻqolishiga** sabab boʻladi. Sunʼiy gravitatsiya Marsga sayohatlarda ekipajni himoya qilishi mumkin. Yerda **sentrifugalar** uchuvchilarni tayyorlash uchun xuddi shu fizikadan foydalanadi.'],
  ],
  f: [{ n: 'Sunʼiy gravitatsiya', v: ['gravitatsiya sifatida seziladigan markazga intilma tezlanish', 'burchak tezlik', 'aylanish markazigacha masofa'], note: 'ω = 2π × (soniyadagi aylanishlar). Chet tezligi v = ωr. Seziladigan ogʻirlik = mω²r.' }],
  cap: 'Chetda turgan odamga faqat bitta kuch taʼsir qiladi: polning markazga qarab itarishi. Bu itarish markazga intilma kuch boʻlib, u aynan ogʻirlik kabi seziladi.',
  w: { t: '1 g li halqani loyihalash', s: ['Maqsad: r = 100 m da a = 9.8 m/s²', 'ω = √(a / r) = √(9.8 / 100) ≈ 0.313 rad/s', 'Davr T = 2π / ω ≈ 20.1 s, taxminan 3 ayl/min', 'Chet tezligi v = ωr ≈ 31.3 m/s'] },
  obj: ['Aylanuvchi yashash joyi sunʼiy gravitatsiyani qanday hosil qilishini tushuntirish', 'Aylanish tezligi, radius va seziladigan ogʻirlikni topish uchun a = ω²r dan foydalanish', 'Kichik, tez aylanadigan yashash joylari muammolarini va sunʼiy gravitatsiya nima uchun muhimligini tasvirlash'],
  rw: 'XKS dagi astronavtlar har kuni mashq qilishiga qaramay oyiga suyak zichligining taxminan 1% ini yoʻqotadi — kosmik agentliklar sentrifugalar va aylanuvchi kosmik kemalarni oʻrganishda davom etayotganining sabablaridan biri.',
  r: ['Pol ekipajni markazga qarab itaradi; bu ogʻirlik kabi seziladi.', 'a = ω²r; 100 m da 1 g uchun taxminan 3 ayl/min kerak.', 'Markazda nol; kichik, tez stansiyalarda Koriolis taʼsirlari.', 'Uzoq missiyalarda suyak va mushaklar yoʻqolishidan himoya qiladi.'],
  hk: 'Filmlarda gʻildirak shaklidagi ulkan kosmik stansiyalar yulduzlar fonida sekin aylanadi, odamlar esa ichida xuddi Yerdagidek yuradi. Fizika haqiqiy: biror narsani yetarlicha tez aylantiring — uning poli “past”ga aylanadi.',
  tz: 'Keyingi safar: yetti daqiqalik dahshat — kosmik kemani Marsga qoʻndirish.',
  q: agQs.uz,
};

export const NEW_AERO_7 = [
  { unitId: 'aerospace-u4', lesson: xLifeSupport, uz: xLifeSupportUz, title: 'Hayotni taʼminlash', tagline: 'Germetik qutidagi havo, suv va oziq-ovqat', prediction: { en: 'Where do you think astronauts on the space station get fresh oxygen from, months after launch?', uz: 'Sizningcha, kosmik stansiyadagi astronavtlar uchirilgandan oylar oʻtib yangi kislorodni qayerdan oladi?' } },
  { unitId: 'aerospace-u4', lesson: xSpacesuits, uz: xSpacesuitsUz, title: 'Skafandrlar', tagline: 'Inson shaklidagi kosmik kema', prediction: { en: 'Do you think a spacesuit is filled with air at the same pressure as on Earth? Why might it not be?', uz: 'Sizningcha, skafandr Yerdagi bilan bir xil bosimdagi havo bilan toʻldirilganmi? Nima uchun boʻlmasligi mumkin?' } },
  { unitId: 'aerospace-u4', lesson: xArtificialGravity, uz: xArtificialGravityUz, title: 'Sunʼiy gravitatsiya', tagline: 'Kosmik kemani aylantirib, oʻz ogʻirligini hosil qilish', prediction: { en: 'In a spinning space station, do you think you would feel heavier at the rim or near the centre?', uz: 'Sizningcha, aylanayotgan kosmik stansiyada chetda ogʻirroq his qilasizmi yoki markaz yaqinidami?' } },
];
