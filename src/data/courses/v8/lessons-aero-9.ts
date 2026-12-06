import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 9 (unit “Space Missions”): space debris. */

const sdQs = bank('x-space-debris', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is space debris?', o: ['Dead satellites, spent rocket stages, fragments from collisions and explosions, and even flecks of paint orbiting the Earth', 'Only meteors falling from deep space', 'Clouds in the upper atmosphere', 'Working satellites that have changed orbit'], e: 'Over 30 000 pieces larger than 10 cm are tracked, and millions of smaller ones are too small to follow.', h: 'Rubbish in orbit.' },
    uz: { p: 'Kosmik chiqindilar nima?', o: ['Yer atrofida aylanayotgan ishlamaydigan yoʻldoshlar, ishlatilgan raketa pogʻonalari, toʻqnashuv va portlashlar parchalari hamda hatto boʻyoq zarralari', 'Faqat chuqur koinotdan tushayotgan meteorlar', 'Yuqori atmosferadagi bulutlar', 'Orbitasini oʻzgartirgan ishlayotgan yoʻldoshlar'], e: '10 sm dan katta 30 000 dan ortiq boʻlak kuzatiladi, millionlab kichikroqlari esa kuzatish uchun juda mayda.', h: 'Orbitadagi axlat.' },
  },
  // 2
  {
    t: 'num', a: 15, u: 'km/s', d: 1,
    en: { p: 'Two objects in the same circular orbit, each moving at 7.5 km/s, travel in opposite directions. At what relative speed would they collide?', s: ['v_rel = 7.5 + 7.5', '= 15 km/s'], e: 'Head-on, their speeds add — about 45 times the speed of sound at sea level.', h: 'Opposite directions: add the speeds.' },
    uz: { p: 'Bir xil aylana orbitadagi har biri 7.5 km/s tezlikdagi ikki jism qarama-qarshi yoʻnalishda harakatlanadi. Ular qanday nisbiy tezlikda toʻqnashardi?', s: ['v_nis = 7.5 + 7.5', '= 15 km/s'], e: 'Roʻparama-roʻpara boʻlganda ularning tezliklari qoʻshiladi — dengiz sathidagi tovush tezligidan taxminan 45 baravar koʻp.', h: 'Qarama-qarshi yoʻnalishlar: tezliklarni qoʻshing.' },
  },
  // 3
  {
    t: 'num', a: 70000, u: 'J', d: 2,
    en: { p: 'A 1 cm aluminium sphere has a mass of about 1.4 g. What kinetic energy does it carry at a relative speed of 10 km/s?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.4 × 10⁻³ × 10 000²', '= 7.0 × 10⁴ J'], e: 'A marble-sized piece of metal hits with about the energy of a car crash.', h: 'Convert to kg and m/s first.' },
    uz: { p: '1 sm li alyuminiy sharning massasi taxminan 1.4 g. U 10 km/s nisbiy tezlikda qanday kinetik energiya tashiydi?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.4 × 10⁻³ × 10 000²', '= 7.0 × 10⁴ J'], e: 'Marmar sharcha kattaligidagi metall boʻlagi avtohalokatcha energiya bilan uriladi.', h: 'Avval kg va m/s ga aylantiring.' },
  },
  // 4
  {
    t: 'num', a: 72000, u: 'J', d: 1,
    en: { p: 'For comparison, what kinetic energy does a 1000 kg car have at 12 m/s (about 43 km/h)?', s: ['Eₖ = ½ m v²', '= 0.5 × 1000 × 12²', '= 72 000 J'], e: 'Almost the same as the tiny aluminium sphere at orbital speed.', h: 'Use ½mv².' },
    uz: { p: 'Taqqoslash uchun, 12 m/s (taxminan 43 km/h) tezlikdagi 1000 kg li avtomobil qanday kinetik energiyaga ega?', s: ['Eₖ = ½ m v²', '= 0.5 × 1000 × 12²', '= 72 000 J'], e: 'Orbital tezlikdagi kichkina alyuminiy shar bilan deyarli bir xil.', h: '½mv² dan foydalaning.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Radar and telescopes track tens of thousands of pieces of debris larger than about 10 cm.', e: 'True. Operators get warnings when a tracked object is predicted to pass close to their satellite.', h: 'The big pieces are watched.' },
    uz: { p: 'Radar va teleskoplar taxminan 10 sm dan katta oʻn minglab chiqindi boʻlaklarini kuzatadi.', e: 'Toʻgʻri. Kuzatilayotgan jism ularning yoʻldoshiga yaqin oʻtishi bashorat qilinganda operatorlar ogohlantirish oladi.', h: 'Katta boʻlaklar kuzatiladi.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the “Kessler syndrome”?', o: ['A chain reaction in which collisions create debris that causes more collisions, until some orbits become unusable', 'An illness astronauts get from weightlessness', 'The slow decay of satellites in low orbit', 'A way of cleaning up debris with lasers'], e: 'Proposed by Donald Kessler in 1978, it is the main reason agencies now limit new debris.', h: 'Debris breeding debris.' },
    uz: { p: '“Kessler sindromi” nima?', o: ['Toʻqnashuvlar yana toʻqnashuvlarga sabab boʻladigan chiqindilar hosil qilib, baʼzi orbitalar yaroqsiz boʻlguncha davom etadigan zanjir reaksiyasi', 'Astronavtlar vaznsizlikdan oladigan kasallik', 'Past orbitadagi yoʻldoshlarning sekin pasayishi', 'Chiqindilarni lazerlar bilan tozalash usuli'], e: 'Uni 1978 yilda Donald Kessler taklif qilgan, va bu hozir agentliklar yangi chiqindilarni cheklashining asosiy sababi.', h: 'Chiqindi chiqindi tugʻadi.' },
  },
  // 7
  {
    t: 'num', a: 10.6, u: 'km/s', d: 2, tol: 0.02,
    en: { p: 'Two satellites, each at 7.5 km/s, cross paths at right angles. What is their relative speed? (v_rel = √(v₁² + v₂²))', s: ['v_rel = √(7.5² + 7.5²)', '= 7.5 × √2', '≈ 10.6 km/s'], e: 'In 2009 the Iridium 33 and Cosmos 2251 satellites collided at about 11.7 km/s.', h: 'Pythagoras for perpendicular velocities.' },
    uz: { p: 'Har biri 7.5 km/s tezlikdagi ikki yoʻldosh yoʻllari toʻgʻri burchak ostida kesishadi. Ularning nisbiy tezligi qancha? (v_nis = √(v₁² + v₂²))', s: ['v_nis = √(7.5² + 7.5²)', '= 7.5 × √2', '≈ 10.6 km/s'], e: '2009 yilda Iridium 33 va Kosmos 2251 yoʻldoshlari taxminan 11.7 km/s tezlikda toʻqnashgan.', h: 'Perpendikular tezliklar uchun Pifagor.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its meaning.', pairs: [['Tracked debris', 'objects larger than about 10 cm, followed by radar'], ['Collision-avoidance manoeuvre', 'a small burn to dodge a predicted close approach'], ['Graveyard orbit', 'a disposal orbit above the geostationary ring'], ['Passivation', 'emptying fuel tanks and batteries so a dead satellite cannot explode']], e: 'These are the everyday tools of keeping orbits usable.', h: 'Watch, dodge, retire, defuse.' },
    uz: { p: 'Har bir atamani uning maʼnosi bilan moslang.', pairs: [['Kuzatiladigan chiqindilar', 'radar kuzatib boradigan taxminan 10 sm dan katta jismlar'], ['Toʻqnashuvdan qochish manevri', 'bashorat qilingan yaqin oʻtishdan qochish uchun kichik dvigatel ishga tushirish'], ['Qabriston orbitasi', 'geostatsionar halqadan yuqoridagi utilizatsiya orbitasi'], ['Passivatsiya', 'ishlamaydigan yoʻldosh portlamasligi uchun yoqilgʻi baklari va batareyalarni boʻshatish']], e: 'Bular orbitalarni foydalanishga yaroqli saqlashning kundalik vositalari.', h: 'Kuzatish, qochish, chetlatish, zararsizlantirish.' },
  },
  // 9
  {
    t: 'order', d: 1,
    en: { p: 'Put these pieces of debris in order from lightest to heaviest.', items: ['A fleck of paint', 'A loose bolt', 'A dead satellite', 'A spent upper rocket stage'], e: 'Even the lightest can damage a spacecraft at orbital speed; the heaviest could create thousands of fragments in a collision.', h: 'Smallest first.' },
    uz: { p: 'Bu chiqindi boʻlaklarini eng yengilidan eng ogʻirigacha tartiblang.', items: ['Boʻyoq zarrasi', 'Boʻshab qolgan bolt', 'Ishlamaydigan yoʻldosh', 'Ishlatilgan yuqori raketa pogʻonasi'], e: 'Orbital tezlikda eng yengili ham kosmik kemaga zarar yetkazishi mumkin; eng ogʻiri toʻqnashuvda minglab parchalar hosil qilishi mumkin.', h: 'Eng kichigi birinchi.' },
  },
  // 10
  {
    t: 'num', a: 10, u: 'kg m/s', d: 1,
    en: { p: 'What momentum does a 1.0 g (0.0010 kg) fragment have at 10 km/s?', s: ['p = m v', '= 0.0010 × 10 000', '= 10 kg m/s'], e: 'The same momentum as a 1 kg mass moving at 10 m/s.', h: 'p = mv.' },
    uz: { p: '10 km/s tezlikdagi 1.0 g (0.0010 kg) li parchaning impulsi qancha?', s: ['p = m v', '= 0.0010 × 10 000', '= 10 kg m/s'], e: '10 m/s tezlikdagi 1 kg massa bilan bir xil impuls.', h: 'p = mv.' },
  },
  // 11
  {
    t: 'num', a: 1.0e7, u: 'N', d: 2, tol: 0.02,
    en: { p: 'If that 10 kg m/s fragment is stopped in 1.0 μs (1.0 × 10⁻⁶ s) by a spacecraft wall, what average force acts?', s: ['F = Δp / Δt', '= 10 / 1.0 × 10⁻⁶', '= 1.0 × 10⁷ N'], e: 'Ten million newtons on a tiny spot — the metal is vaporised and blasted outwards.', h: 'Force = change in momentum ÷ time.' },
    uz: { p: 'Agar oʻsha 10 kg m/s li parchani kosmik kema devori 1.0 μs (1.0 × 10⁻⁶ s) da toʻxtatsa, qanday oʻrtacha kuch taʼsir qiladi?', s: ['F = Δp / Δt', '= 10 / 1.0 × 10⁻⁶', '= 1.0 × 10⁷ N'], e: 'Kichkina nuqtaga oʻn million nyuton — metall bugʻlanib, tashqariga otilib chiqadi.', h: 'Kuch = impuls oʻzgarishi ÷ vaqt.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes space debris. Which line is wrong?', lines: ['Debris travels at orbital speeds of several kilometres per second', 'Even small fragments can damage spacecraft', 'Debris in high orbits falls back to Earth within a few weeks', 'Collisions can create thousands of new fragments'], e: 'Only debris in the LOWEST orbits falls back quickly. Above about 800 km it can stay for centuries, and in geostationary orbit essentially forever.', h: 'How much drag is there high up?' },
    uz: { p: 'Oʻquvchi kosmik chiqindilarni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Chiqindilar soniyasiga bir necha kilometrlik orbital tezlikda harakatlanadi', 'Hatto kichik parchalar ham kosmik kemalarga zarar yetkazishi mumkin', 'Baland orbitalardagi chiqindilar bir necha hafta ichida Yerga qaytib tushadi', 'Toʻqnashuvlar minglab yangi parchalar hosil qilishi mumkin'], e: 'Faqat ENG PAST orbitalardagi chiqindilar tez qaytib tushadi. Taxminan 800 km dan yuqorida ular asrlab, geostatsionar orbitada esa amalda abadiy qolishi mumkin.', h: 'Yuqorida qarshilik qancha?' },
  },
  // 13
  {
    t: 'fill', a: 15, u: 'km/s', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Two objects moving in opposite directions along the same orbit at 7.5 km/s would meet at a relative speed of ___ km/s.', e: '7.5 + 7.5 = 15 km/s: head-on, the speeds add.', h: 'Add the speeds.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir orbita boʻylab qarama-qarshi yoʻnalishda 7.5 km/s tezlikda harakatlanayotgan ikki jism ___ km/s nisbiy tezlikda uchrashardi.', e: '7.5 + 7.5 = 15 km/s: roʻparama-roʻpara tezliklar qoʻshiladi.', h: 'Tezliklarni qoʻshing.' },
  },
  // 14
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A single anti-satellite weapons test in 2007 created more than 3000 pieces of trackable debris.', e: 'True. Deliberately destroying satellites in orbit is one of the worst sources of long-lived debris.', h: 'One explosion, thousands of fragments.' },
    uz: { p: '2007 yildagi bitta yoʻldoshga qarshi qurol sinovi 3000 dan ortiq kuzatiladigan chiqindi boʻlagini hosil qilgan.', e: 'Toʻgʻri. Orbitada yoʻldoshlarni ataylab yoʻq qilish uzoq yashovchi chiqindilarning eng yomon manbalaridan biri.', h: 'Bitta portlash, minglab parchalar.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does debris in low orbits clear itself over time?', o: ['Air drag slowly lowers it until it re-enters and burns up', 'The Sun’s light pushes it away into deep space', 'It is collected by passing spacecraft', 'It dissolves in the vacuum'], e: 'This natural cleaning works within a few years below about 500 km, but takes far longer higher up.', h: 'The thin air helps.' },
    uz: { p: 'Nima uchun past orbitalardagi chiqindilar vaqt oʻtishi bilan oʻz-oʻzidan tozalanadi?', o: ['Havo qarshiligi ularni atmosferaga qaytib kirib, yonib ketguncha asta-sekin pasaytiradi', 'Quyosh nuri ularni chuqur koinotga itarib yuboradi', 'Ularni oʻtayotgan kosmik kemalar yigʻib oladi', 'Ular vakuumda eriydi'], e: 'Bu tabiiy tozalanish taxminan 500 km dan pastda bir necha yilda ishlaydi, lekin yuqorida ancha uzoq vaqt oladi.', h: 'Siyrak havo yordam beradi.' },
  },
  // 16
  {
    t: 'num', a: 22.2, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'At the end of its mission, a 500 kg satellite needs Δv = 100 m/s to lower its orbit for re-entry. Its engine has vₑ = 2200 m/s. How much propellant must it keep in reserve? (m_p = m₀(1 − e^(−Δv / vₑ)), e^(−0.0455) ≈ 0.9556)', s: ['m_p = 500 × (1 − e^(−100 / 2200))', '= 500 × (1 − 0.9556)', '≈ 22.2 kg'], e: 'Planning for disposal means saving some propellant from day one.', h: 'Use the rocket equation.' },
    uz: { p: 'Missiya oxirida 500 kg li yoʻldoshga atmosferaga qaytish uchun orbitasini pasaytirishga Δv = 100 m/s kerak. Uning dvigateli vₑ = 2200 m/s. U qancha yoqilgʻini zaxirada saqlashi kerak? (m_p = m₀(1 − e^(−Δv / vₑ)), e^(−0.0455) ≈ 0.9556)', s: ['m_p = 500 × (1 − e^(−100 / 2200))', '= 500 × (1 − 0.9556)', '≈ 22.2 kg'], e: 'Utilizatsiyani rejalashtirish birinchi kundan biroz yoqilgʻini tejashni bildiradi.', h: 'Raketa tenglamasidan foydalaning.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these is being developed to remove large debris from orbit?', o: ['Spacecraft that capture dead satellites with nets, harpoons, magnets or robotic arms and drag them down', 'Giant brooms on the ISS', 'Bombs that blow debris into smaller pieces', 'Painting debris black so it absorbs sunlight'], e: 'Removing a handful of the largest objects each year could slow the growth of debris a lot.', h: 'Catch it and bring it down.' },
    uz: { p: 'Quyidagilardan qaysi biri orbitadan katta chiqindilarni olib tashlash uchun ishlab chiqilmoqda?', o: ['Ishlamaydigan yoʻldoshlarni toʻr, garpun, magnit yoki robot qoʻllar bilan tutib, pastga tortib tushiradigan kosmik apparatlar', 'XKS dagi ulkan supurgilar', 'Chiqindilarni kichikroq boʻlaklarga portlatadigan bombalar', 'Quyosh nurini yutishi uchun chiqindilarni qora rangga boʻyash'], e: 'Har yili eng katta jismlardan bir nechtasini olib tashlash chiqindilar oʻsishini ancha sekinlashtirishi mumkin.', h: 'Tuting va pastga tushiring.' },
  },
  // 18
  {
    t: 'num', a: 10, u: 's', d: 1,
    en: { p: 'A tracked fragment approaches at a relative speed of 10 km/s. How much time passes between when it is 100 km away and when it arrives?', s: ['t = d / v', '= 100 / 10', '= 10 s'], e: 'This is why avoidance manoeuvres are planned hours or days in advance, not at the last moment.', h: 'Distance divided by speed.' },
    uz: { p: 'Kuzatilayotgan parcha 10 km/s nisbiy tezlikda yaqinlashmoqda. U 100 km uzoqlikda boʻlgan paytdan yetib kelguncha qancha vaqt oʻtadi?', s: ['t = d / v', '= 100 / 10', '= 10 s'], e: 'Shuning uchun qochish manevrlari soʻnggi daqiqada emas, soatlar yoki kunlar oldin rejalashtiriladi.', h: 'Masofani tezlikka boʻling.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Space debris is also a danger to astronauts working outside the station on spacewalks.', e: 'True. Spacesuit outer layers resist the smallest particles, and spacewalks are timed to avoid known debris.', h: 'People are targets too.' },
    uz: { p: 'Kosmik chiqindilar stansiya tashqarisida ochiq koinotda ishlayotgan astronavtlar uchun ham xavfli.', e: 'Toʻgʻri. Skafandrning tashqi qatlamlari eng mayda zarralarga bardosh beradi, ochiq koinotga chiqishlar esa maʼlum chiqindilardan qochadigan vaqtga rejalashtiriladi.', h: 'Odamlar ham nishon.' },
  },
  // 20
  {
    t: 'num', a: 4, u: 'm/s', d: 1, practical: true,
    en: { p: 'Practical: in the collisions lab, two 0.10 kg trolleys each moving at 2.0 m/s head towards each other. What is their relative speed?', s: ['v_rel = 2.0 + 2.0', '= 4 m/s'], e: 'The same addition of speeds makes head-on orbital collisions so violent.', h: 'Opposite directions: add.' },
    uz: { p: 'Amaliy: toʻqnashuvlar laboratoriyasida har biri 2.0 m/s tezlikdagi ikki 0.10 kg li aravacha bir-biriga qarab harakatlanadi. Ularning nisbiy tezligi qancha?', s: ['v_nis = 2.0 + 2.0', '= 4 m/s'], e: 'Tezliklarning xuddi shunday qoʻshilishi roʻparama-roʻpara orbital toʻqnashuvlarni shunchalik kuchli qiladi.', h: 'Qarama-qarshi yoʻnalishlar: qoʻshing.' },
  },
  // 21
  {
    t: 'num', a: 0.4, u: 'J', d: 2, practical: true,
    en: { p: 'Practical: the two trolleys stick together and stop dead. How much kinetic energy is converted into other forms?', s: ['Eₖ = 2 × ½ × 0.10 × 2.0²', '= 2 × 0.20', '= 0.4 J'], e: 'All the kinetic energy goes into deformation, heat and sound — in orbit, into shattering metal.', h: 'Total kinetic energy before; none after.' },
    uz: { p: 'Amaliy: ikki aravacha bir-biriga yopishib, darhol toʻxtaydi. Qancha kinetik energiya boshqa turlarga aylanadi?', s: ['Eₖ = 2 × ½ × 0.10 × 2.0²', '= 2 × 0.20', '= 0.4 J'], e: 'Butun kinetik energiya deformatsiya, issiqlik va tovushga ketadi — orbitada esa metallni parchalashga.', h: 'Oldin umumiy kinetik energiya; keyin hech narsa.' },
  },
  // 22
  {
    t: 'num', a: 5.0e7, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A 10 cm piece of debris has a mass of about 1.0 kg. What is its kinetic energy at a relative speed of 10 km/s?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.0 × 10 000²', '= 5.0 × 10⁷ J'], e: 'Enough to destroy a satellite completely.', h: '½mv² with v in m/s.' },
    uz: { p: '10 sm li chiqindi boʻlagining massasi taxminan 1.0 kg. 10 km/s nisbiy tezlikda uning kinetik energiyasi qancha?', s: ['Eₖ = ½ m v²', '= 0.5 × 1.0 × 10 000²', '= 5.0 × 10⁷ J'], e: 'Yoʻldoshni butunlay yoʻq qilish uchun yetarli.', h: 'v ni m/s da olib, ½mv².' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can even a fleck of paint chip a space station window?', o: ['At orbital speeds, even a tiny mass carries a lot of kinetic energy because energy grows with v²', 'Paint is harder than glass', 'Windows in space are made of soft plastic', 'Paint flecks are magnetic'], e: 'Several ISS windows have been replaced or protected after such impacts.', h: 'Look at v² in ½mv².' },
    uz: { p: 'Nima uchun hatto boʻyoq zarrasi ham kosmik stansiya derazasini shikastlashi mumkin?', o: ['Orbital tezliklarda hatto kichkina massa ham koʻp kinetik energiya tashiydi, chunki energiya v² bilan oʻsadi', 'Boʻyoq shishadan qattiqroq', 'Koinotdagi derazalar yumshoq plastikdan yasalgan', 'Boʻyoq zarralari magnitli'], e: 'Bunday zarbalardan keyin XKS ning bir nechta derazasi almashtirilgan yoki himoyalangan.', h: '½mv² dagi v² ga qarang.' },
  },
  // 24
  {
    t: 'num', a: 11.9, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'TNT releases about 4.2 × 10⁶ J per kilogram. What mass of TNT matches the 5.0 × 10⁷ J of a 1 kg fragment at 10 km/s?', s: ['m = 5.0 × 10⁷ / 4.2 × 10⁶', '≈ 11.9 kg'], e: 'A one-kilogram piece of junk hits like about twelve kilograms of explosive.', h: 'Divide the energies.' },
    uz: { p: 'Trotil har kilogrammga taxminan 4.2 × 10⁶ J ajratadi. 10 km/s dagi 1 kg li parchaning 5.0 × 10⁷ J iga qancha massa trotil mos keladi?', s: ['m = 5.0 × 10⁷ / 4.2 × 10⁶', '≈ 11.9 kg'], e: 'Bir kilogrammlik axlat boʻlagi taxminan oʻn ikki kilogramm portlovchi modda kabi uriladi.', h: 'Energiyalarni boʻling.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Many space agencies now require satellites to be removed from busy low orbits within a few years of the end of their missions.', e: 'True. Rules that once allowed 25 years are being tightened, to about five years in some countries.', h: 'Clean up after yourself.' },
    uz: { p: 'Hozir koʻplab kosmik agentliklar yoʻldoshlarni missiyalari tugagandan keyin bir necha yil ichida gavjum past orbitalardan olib chiqib ketishni talab qiladi.', e: 'Toʻgʻri. Bir paytlar 25 yilga ruxsat bergan qoidalar baʼzi mamlakatlarda taxminan besh yilgacha qatʼiylashtirilmoqda.', h: 'Oʻzingizdan keyin tozalang.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is debris in geostationary orbit an especially long-lasting problem?', o: ['There is no air drag at that height, so debris stays there for millions of years', 'Geostationary debris moves faster than anything else', 'The Sun pulls debris into geostationary orbit', 'Geostationary satellites are made of tougher metal'], e: 'That is why retiring satellites are moved to graveyard orbits instead.', h: 'No natural cleaning.' },
    uz: { p: 'Nima uchun geostatsionar orbitadagi chiqindilar ayniqsa uzoq davom etadigan muammo?', o: ['U balandlikda havo qarshiligi yoʻq, shuning uchun chiqindilar u yerda millionlab yillar qoladi', 'Geostatsionar chiqindilar boshqa har qanday narsadan tezroq harakatlanadi', 'Quyosh chiqindilarni geostatsionar orbitaga tortadi', 'Geostatsionar yoʻldoshlar mustahkamroq metalldan yasalgan'], e: 'Shuning uchun xizmatdan chiqayotgan yoʻldoshlar buning oʻrniga qabriston orbitalariga olib chiqiladi.', h: 'Tabiiy tozalanish yoʻq.' },
  },
]);

export const xSpaceDebris: Lesson = {
  id: 'x-space-debris',
  title: 'Space Debris',
  tagline: 'Keeping Earth’s orbits safe to use',
  level: 2,
  hook: 'Circling the Earth right now are millions of pieces of junk — old rockets, dead satellites, bolts and paint flecks — all moving faster than a bullet. A single collision can turn one dead satellite into thousands of new hazards.',
  teaser: 'You have reached the end of the Aerospace course: from the air over the runway to the edge of the solar system, the same laws of motion, energy and gravity have guided every step.',
  concepts: [
    { heading: 'A crowded sky', body: 'Space debris includes dead **satellites**, spent **rocket stages**, fragments and **paint flecks**. Tens of thousands of pieces larger than about 10 cm are **tracked**; millions of smaller ones are not.' },
    { heading: 'Why small things matter', body: 'Relative speeds reach **10–15 km/s**, and kinetic energy grows with **v²**: **Eₖ = ½mv_rel²**. A 1 cm sphere hits like a car crash; a 1 kg fragment like a dozen kilograms of explosive.' },
    { heading: 'A chain reaction', body: 'Each collision creates more fragments, which can cause more collisions — the **Kessler syndrome**. Low orbits clean themselves through **drag** within years, but higher debris can last for centuries, and in geostationary orbit essentially forever.' },
    { heading: 'Keeping orbits usable', body: 'Operators dodge tracked objects with **avoidance manoeuvres**, **passivate** dead satellites, keep fuel for **de-orbiting** or move them to **graveyard orbits**. New missions are testing ways to **capture and remove** large debris.' },
  ],
  formulas: [
    {
      name: 'Impact energy of debris',
      expr: 'Eₖ = ½ m v_rel²',
      vars: [
        { sym: 'Eₖ', meaning: 'kinetic energy of the impact', unit: 'J' },
        { sym: 'm', meaning: 'mass of the fragment', unit: 'kg' },
        { sym: 'v_rel', meaning: 'relative speed of the collision', unit: 'm/s' },
      ],
      note: 'Head-on: v_rel = v₁ + v₂. Crossing at right angles: v_rel = √(v₁² + v₂²). TNT ≈ 4.2 × 10⁶ J/kg.',
    },
  ],
  visual: { kind: 'collision', caption: 'In a collision, momentum is shared and kinetic energy can be turned into heat, deformation and fragments. At orbital speeds, that energy is enormous.' },
  worked: {
    title: 'A marble at orbital speed',
    steps: ['m = 1.4 g = 1.4 × 10⁻³ kg, v_rel = 10 km/s = 10 000 m/s', 'Eₖ = ½ m v² = 0.5 × 1.4 × 10⁻³ × 10 000²', 'Eₖ = 7.0 × 10⁴ J', 'About the same as a 1000 kg car at 43 km/h'],
  },
  objectives: ['Describe what space debris is and how it is tracked', 'Calculate relative speeds, impact energies and forces for debris collisions', 'Explain the Kessler syndrome and the ways debris is avoided, reduced and removed'],
  realWorld: 'The International Space Station has had to fire its engines to dodge debris more than thirty times, and its crew have sheltered in their return capsules when a fragment passed too close to plan around.',
  questions: sdQs.questions,
  review: ['Debris: dead satellites, rocket stages, fragments, paint flecks.', 'Eₖ = ½mv_rel²; relative speeds reach 10–15 km/s.', 'Collisions can cascade (Kessler syndrome); high orbits do not clean themselves.', 'Avoidance, passivation, de-orbiting, graveyard orbits and active removal keep orbits usable.'],
};

export const xSpaceDebrisUz: LessonPack = {
  c: [
    ['Gavjum osmon', 'Kosmik chiqindilarga ishlamaydigan **yoʻldoshlar**, ishlatilgan **raketa pogʻonalari**, parchalar va **boʻyoq zarralari** kiradi. Taxminan 10 sm dan katta oʻn minglab boʻlak **kuzatiladi**; millionlab kichikroqlari esa kuzatilmaydi.'],
    ['Nima uchun kichik narsalar muhim', 'Nisbiy tezliklar **10–15 km/s** ga yetadi, kinetik energiya esa **v²** bilan oʻsadi: **Eₖ = ½mv_nis²**. 1 sm li shar avtohalokat kabi, 1 kg li parcha esa oʻn ikki kilogrammcha portlovchi modda kabi uriladi.'],
    ['Zanjir reaksiyasi', 'Har bir toʻqnashuv yana toʻqnashuvlarga sabab boʻlishi mumkin boʻlgan yangi parchalar hosil qiladi — bu **Kessler sindromi**. Past orbitalar bir necha yilda **qarshilik** orqali oʻz-oʻzidan tozalanadi, lekin yuqoriroqdagi chiqindilar asrlab, geostatsionar orbitada esa amalda abadiy qolishi mumkin.'],
    ['Orbitalarni yaroqli saqlash', 'Operatorlar kuzatilayotgan jismlardan **qochish manevrlari** bilan qochadi, ishlamaydigan yoʻldoshlarni **passivatsiya** qiladi, **orbitadan tushirish** uchun yoqilgʻi saqlaydi yoki ularni **qabriston orbitalariga** olib chiqadi. Yangi missiyalar katta chiqindilarni **tutib olib tashlash** usullarini sinamoqda.'],
  ],
  f: [{ n: 'Chiqindi zarbasi energiyasi', v: ['zarbaning kinetik energiyasi', 'parcha massasi', 'toʻqnashuvning nisbiy tezligi'], note: 'Roʻparama-roʻpara: v_nis = v₁ + v₂. Toʻgʻri burchak ostida kesishganda: v_nis = √(v₁² + v₂²). Trotil ≈ 4.2 × 10⁶ J/kg.' }],
  cap: 'Toʻqnashuvda impuls taqsimlanadi, kinetik energiya esa issiqlik, deformatsiya va parchalarga aylanishi mumkin. Orbital tezliklarda bu energiya ulkan.',
  w: { t: 'Orbital tezlikdagi sharcha', s: ['m = 1.4 g = 1.4 × 10⁻³ kg, v_nis = 10 km/s = 10 000 m/s', 'Eₖ = ½ m v² = 0.5 × 1.4 × 10⁻³ × 10 000²', 'Eₖ = 7.0 × 10⁴ J', '43 km/h tezlikdagi 1000 kg li avtomobil bilan taxminan bir xil'] },
  obj: ['Kosmik chiqindilar nima ekanini va ular qanday kuzatilishini tasvirlash', 'Chiqindi toʻqnashuvlari uchun nisbiy tezliklar, zarba energiyalari va kuchlarni hisoblash', 'Kessler sindromini va chiqindilardan qochish, ularni kamaytirish va olib tashlash usullarini tushuntirish'],
  rw: 'Xalqaro kosmik stansiya chiqindilardan qochish uchun oʻttiz martadan koʻp dvigatellarini ishga tushirishga majbur boʻlgan, parcha rejalashtirishga ulgurmaydigan darajada yaqin oʻtganda esa ekipaj qaytish kapsulalarida panoh topgan.',
  r: ['Chiqindilar: ishlamaydigan yoʻldoshlar, raketa pogʻonalari, parchalar, boʻyoq zarralari.', 'Eₖ = ½mv_nis²; nisbiy tezliklar 10–15 km/s ga yetadi.', 'Toʻqnashuvlar zanjir hosil qilishi mumkin (Kessler sindromi); baland orbitalar oʻz-oʻzidan tozalanmaydi.', 'Qochish, passivatsiya, orbitadan tushirish, qabriston orbitalari va faol olib tashlash orbitalarni yaroqli saqlaydi.'],
  hk: 'Hozir Yer atrofida millionlab axlat boʻlaklari — eski raketalar, ishlamaydigan yoʻldoshlar, boltlar va boʻyoq zarralari — oʻqdan tez aylanmoqda. Bitta toʻqnashuv bitta ishlamaydigan yoʻldoshni minglab yangi xavflarga aylantirishi mumkin.',
  tz: 'Siz Aerokosmik kursning oxiriga yetdingiz: uchish-qoʻnish yoʻlagi ustidagi havodan Quyosh tizimi chegarasigacha har bir qadamni harakat, energiya va gravitatsiyaning bir xil qonunlari boshqargan.',
  q: sdQs.uz,
};

export const NEW_AERO_9 = [
  { unitId: 'aerospace-u4', lesson: xSpaceDebris, uz: xSpaceDebrisUz, title: 'Kosmik chiqindilar', tagline: 'Yer orbitalarini foydalanish uchun xavfsiz saqlash', prediction: { en: 'Do you think a fleck of paint could really damage a space station? Why?', uz: 'Sizningcha, boʻyoq zarrasi haqiqatan ham kosmik stansiyaga zarar yetkaza oladimi? Nima uchun?' } },
];
