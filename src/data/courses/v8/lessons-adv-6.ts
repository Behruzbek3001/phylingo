import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 6 (unit “Nuclear Physics”): nuclear power, radioactive dating. */

// ─────────────────────────────── Nuclear Power ───────────────────────────────

const npQs = bank('a-nuclear-power', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a nuclear chain reaction?', o: ['Neutrons released by one fission go on to cause more fissions', 'Light nuclei joining together into heavier ones', 'Electrons flowing round a circuit', 'Heat spreading through the reactor walls'], e: 'Each uranium-235 fission releases 2–3 neutrons; if at least one causes another fission, the reaction keeps going.', h: 'One fission triggers the next.' },
    uz: { p: 'Yadro zanjir reaksiyasi nima?', o: ['Bitta boʻlinishda ajralgan neytronlar yana boʻlinishlarni keltirib chiqaradi', 'Yengil yadrolarning ogʻirroq yadrolarga birlashishi', 'Zanjir boʻylab elektronlar oqishi', 'Issiqlikning reaktor devorlari orqali tarqalishi'], e: 'Har bir uran-235 boʻlinishi 2–3 neytron ajratadi; agar ulardan kamida bittasi yana boʻlinishga sabab boʻlsa, reaksiya davom etadi.', h: 'Bitta boʻlinish keyingisini boshlaydi.' },
  },
  // 2
  {
    t: 'num', a: 3.2e-11, u: 'J', d: 2, tol: 0.02,
    en: { p: 'One fission of uranium-235 releases about 200 MeV. What is that in joules? (1 eV = 1.6 × 10⁻¹⁹ J)', s: ['E = 200 × 10⁶ × 1.6 × 10⁻¹⁹', '= 3.2 × 10⁻¹¹ J'], e: 'Tens of millions of times more than a chemical reaction releases per atom.', h: 'Mega means a million.' },
    uz: { p: 'Uran-235 ning bitta boʻlinishi taxminan 200 MeV ajratadi. Bu necha joul? (1 eV = 1.6 × 10⁻¹⁹ J)', s: ['E = 200 × 10⁶ × 1.6 × 10⁻¹⁹', '= 3.2 × 10⁻¹¹ J'], e: 'Kimyoviy reaksiya bitta atomga ajratadigan energiyadan oʻnlab million baravar koʻp.', h: 'Mega — million degani.' },
  },
  // 3
  {
    t: 'num', a: 9.375e19, u: 's⁻¹', d: 2, tol: 0.02,
    en: { p: 'A reactor core produces 3.0 × 10⁹ W of heat. How many fissions happen each second, if each releases 3.2 × 10⁻¹¹ J?', s: ['N = P / E', '= 3.0 × 10⁹ / 3.2 × 10⁻¹¹', '≈ 9.4 × 10¹⁹ s⁻¹'], e: 'About a hundred billion billion fissions every second.', h: 'P = N E.' },
    uz: { p: 'Reaktor yadrosi 3.0 × 10⁹ W issiqlik ishlab chiqaradi. Har biri 3.2 × 10⁻¹¹ J ajratsa, har soniyada nechta boʻlinish sodir boʻladi?', s: ['N = P / E', '= 3.0 × 10⁹ / 3.2 × 10⁻¹¹', '≈ 9.4 × 10¹⁹ s⁻¹'], e: 'Har soniyada taxminan yuz milliard milliard boʻlinish.', h: 'P = N E.' },
  },
  // 4
  {
    t: 'num', a: 35, u: '%', d: 2,
    en: { p: 'A power station’s reactor produces 3000 MW of heat and the station delivers 1050 MW of electricity. What is its efficiency?', s: ['efficiency = output / input × 100%', '= 1050 / 3000 × 100%', '= 35%'], e: 'Like any heat engine, most of the heat must be dumped into cooling water or cooling towers.', h: 'Electrical out divided by heat in.' },
    uz: { p: 'Elektr stansiyasi reaktori 3000 MW issiqlik ishlab chiqaradi, stansiya esa 1050 MW elektr beradi. Uning FIK i qancha?', s: ['FIK = chiqish / kirish × 100%', '= 1050 / 3000 × 100%', '= 35%'], e: 'Har qanday issiqlik mashinasi kabi, issiqlikning koʻp qismini sovutish suviga yoki sovutish minoralariga chiqarish kerak.', h: 'Elektr chiqishini issiqlik kirishiga boʻling.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a reactor with its job.', pairs: [['Fuel rods', 'hold the uranium-235 that undergoes fission'], ['Moderator', 'slows neutrons so they cause more fissions'], ['Control rods', 'absorb neutrons to control the rate'], ['Coolant', 'carries heat away to make steam']], e: 'Together these keep a steady, controlled chain reaction and carry its heat to the turbines.', h: 'Fuel, slow, absorb, carry.' },
    uz: { p: 'Reaktorning har bir qismini uning vazifasi bilan moslang.', pairs: [['Yoqilgʻi sterjenlari', 'boʻlinadigan uran-235 ni saqlaydi'], ['Sekinlatkich (moderator)', 'neytronlarni sekinlashtirib, koʻproq boʻlinish keltirib chiqaradi'], ['Boshqaruv sterjenlari', 'tezlikni boshqarish uchun neytronlarni yutadi'], ['Issiqlik tashuvchi', 'bugʻ hosil qilish uchun issiqlikni olib ketadi']], e: 'Bular birgalikda barqaror, boshqariladigan zanjir reaksiyasini saqlaydi va uning issiqligini turbinalarga yetkazadi.', h: 'Yoqilgʻi, sekinlatish, yutish, tashish.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens when the control rods are pushed further into the core?', o: ['They absorb more neutrons, so fewer fissions happen and the power falls', 'They add more fuel, so the power rises', 'They speed up the neutrons', 'They cool the steam in the turbine'], e: 'Control rods contain neutron-absorbing elements such as boron or cadmium.', h: 'Fewer neutrons, fewer fissions.' },
    uz: { p: 'Boshqaruv sterjenlari yadroga chuqurroq kiritilganda nima sodir boʻladi?', o: ['Ular koʻproq neytron yutadi, shuning uchun boʻlinishlar kamayadi va quvvat pasayadi', 'Ular koʻproq yoqilgʻi qoʻshadi, shuning uchun quvvat ortadi', 'Ular neytronlarni tezlashtiradi', 'Ular turbinadagi bugʻni sovutadi'], e: 'Boshqaruv sterjenlarida bor yoki kadmiy kabi neytron yutuvchi elementlar bor.', h: 'Kamroq neytron — kamroq boʻlinish.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a reactor need a moderator?', o: ['Slow neutrons are much more likely to cause fission of uranium-235 than fast ones', 'Slow neutrons release more heat when absorbed', 'The moderator absorbs all the neutrons', 'The moderator is the fuel'], e: 'Neutrons leave fission very fast; collisions with light nuclei in water or graphite slow them to “thermal” speeds.', h: 'Uranium-235 prefers slow neutrons.' },
    uz: { p: 'Nima uchun reaktorga moderator kerak?', o: ['Sekin neytronlar tez neytronlarga qaraganda uran-235 ni boʻlishga ancha moyilroq', 'Sekin neytronlar yutilganda koʻproq issiqlik ajratadi', 'Moderator barcha neytronlarni yutadi', 'Moderator — bu yoqilgʻi'], e: 'Neytronlar boʻlinishdan juda tez chiqadi; suv yoki grafitdagi yengil yadrolar bilan toʻqnashuvlar ularni “issiqlik” tezligigacha sekinlashtiradi.', h: 'Uran-235 sekin neytronlarni afzal koʻradi.' },
  },
  // 8
  {
    t: 'order', d: 1,
    en: { p: 'Put the energy transfers in a nuclear power station in order.', items: ['Nuclear energy stored in the fuel', 'Thermal energy carried by the coolant', 'Kinetic energy of the spinning turbine', 'Electrical energy from the generator'], e: 'After the reactor, a nuclear station works like any other thermal power station.', h: 'Start inside the nucleus.' },
    uz: { p: 'Atom elektr stansiyasidagi energiya oʻzgarishlarini tartiblang.', items: ['Yoqilgʻida saqlangan yadro energiyasi', 'Issiqlik tashuvchi olib ketadigan issiqlik energiyasi', 'Aylanayotgan turbinaning kinetik energiyasi', 'Generatordan chiqadigan elektr energiyasi'], e: 'Reaktordan keyin atom stansiyasi boshqa har qanday issiqlik elektr stansiyasi kabi ishlaydi.', h: 'Yadro ichidan boshlang.' },
  },
  // 9
  {
    t: 'num', a: 1, u: '', d: 2,
    en: { p: 'For the reactor’s power to stay steady, on average how many neutrons from each fission must go on to cause another fission?', s: ['Fewer than one: the reaction dies away', 'More than one: the power keeps rising', 'Steady power needs exactly 1'], e: 'Operators adjust the control rods to keep this number at exactly one — the reactor is then “critical”.', h: 'Not growing, not shrinking.' },
    uz: { p: 'Reaktor quvvati barqaror qolishi uchun har bir boʻlinishdan oʻrtacha nechta neytron yana boʻlinishga sabab boʻlishi kerak?', s: ['Birdan kam: reaksiya soʻnadi', 'Birdan koʻp: quvvat oʻsishda davom etadi', 'Barqaror quvvat uchun aynan 1 kerak'], e: 'Operatorlar bu sonni aynan birda saqlash uchun boshqaruv sterjenlarini sozlaydi — shunda reaktor “kritik” holatda boʻladi.', h: 'Na oʻsadi, na kamayadi.' },
  },
  // 10
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A nuclear power station cannot explode like a nuclear bomb, because its fuel contains far too little uranium-235.', e: 'True. Reactor fuel is only a few per cent uranium-235; a bomb needs highly enriched material. Accidents involve overheating and steam or chemical explosions instead.', h: 'Enrichment level.' },
    uz: { p: 'Atom elektr stansiyasi yadro bombasi kabi portlay olmaydi, chunki uning yoqilgʻisida uran-235 juda kam.', e: 'Toʻgʻri. Reaktor yoqilgʻisida uran-235 bor-yoʻgʻi bir necha foiz; bombaga esa yuqori boyitilgan material kerak. Avariyalar buning oʻrniga qizib ketish va bugʻ yoki kimyoviy portlashlar bilan bogʻliq.', h: 'Boyitish darajasi.' },
  },
  // 11
  {
    t: 'num', a: 3.16, u: 'kg', d: 3, tol: 0.03,
    en: { p: 'The 3.0 × 10⁹ W reactor runs for one day. Roughly what mass of uranium-235 undergoes fission? (3.2 × 10⁻¹¹ J per fission; mass of one U-235 nucleus = 235 × 1.66 × 10⁻²⁷ kg)', s: ['E = 3.0 × 10⁹ × 86 400 = 2.59 × 10¹⁴ J', 'N = 2.59 × 10¹⁴ / 3.2 × 10⁻¹¹ = 8.1 × 10²⁴', 'm = 8.1 × 10²⁴ × 235 × 1.66 × 10⁻²⁷ ≈ 3.16 kg'], e: 'Only about 3 kg of uranium-235 a day for a gigawatt-scale station.', h: 'Energy per day → number of fissions → mass.' },
    uz: { p: '3.0 × 10⁹ W reaktor bir kun ishlaydi. Taxminan qancha massadagi uran-235 boʻlinadi? (bitta boʻlinishga 3.2 × 10⁻¹¹ J; bitta U-235 yadrosining massasi = 235 × 1.66 × 10⁻²⁷ kg)', s: ['E = 3.0 × 10⁹ × 86 400 = 2.59 × 10¹⁴ J', 'N = 2.59 × 10¹⁴ / 3.2 × 10⁻¹¹ = 8.1 × 10²⁴', 'm = 8.1 × 10²⁴ × 235 × 1.66 × 10⁻²⁷ ≈ 3.16 kg'], e: 'Gigavatt quvvatli stansiya uchun kuniga bor-yoʻgʻi taxminan 3 kg uran-235.', h: 'Kunlik energiya → boʻlinishlar soni → massa.' },
  },
  // 12
  {
    t: 'num', a: 8.63e6, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'Coal releases about 30 MJ per kg when burned. What mass of coal would give the same 2.59 × 10¹⁴ J?', s: ['m = E / (energy per kg)', '= 2.59 × 10¹⁴ / 30 × 10⁶', '≈ 8.6 × 10⁶ kg'], e: 'Over 8000 tonnes of coal a day — compared with about 3 kg of uranium-235.', h: 'Divide by 30 × 10⁶ J/kg.' },
    uz: { p: 'Koʻmir yonganda har kg ga taxminan 30 MJ ajratadi. Xuddi shu 2.59 × 10¹⁴ J ni qancha massadagi koʻmir berardi?', s: ['m = E / (kg ga energiya)', '= 2.59 × 10¹⁴ / 30 × 10⁶', '≈ 8.6 × 10⁶ kg'], e: 'Kuniga 8000 tonnadan ortiq koʻmir — taxminan 3 kg uran-235 bilan solishtiring.', h: '30 × 10⁶ J/kg ga boʻling.' },
  },
  // 13
  {
    t: 'spot', a: 1, d: 2,
    en: { p: 'A student describes how a reactor is controlled. Which line is wrong?', lines: ['Fission of uranium releases energy and neutrons', 'Control rods are lowered to increase the power output', 'The coolant carries heat to a boiler', 'Steam drives a turbine connected to a generator'], e: 'Lowering control rods ABSORBS more neutrons and REDUCES the power. They are raised to increase it.', h: 'What do control rods absorb?' },
    uz: { p: 'Oʻquvchi reaktor qanday boshqarilishini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Uranning boʻlinishi energiya va neytronlar ajratadi', 'Chiqish quvvatini oshirish uchun boshqaruv sterjenlari tushiriladi', 'Issiqlik tashuvchi issiqlikni qozonga olib boradi', 'Bugʻ generatorga ulangan turbinani aylantiradi'], e: 'Boshqaruv sterjenlarini tushirish koʻproq neytronni YUTADI va quvvatni KAMAYTIRADI. Uni oshirish uchun ular koʻtariladi.', h: 'Boshqaruv sterjenlari nimani yutadi?' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is spent nuclear fuel such a difficult waste to deal with?', o: ['It contains fission products with long half-lives that stay dangerous for thousands of years', 'It becomes harmless after a week', 'It is mostly carbon dioxide gas', 'It can simply be burned'], e: 'High-level waste is cooled in ponds for years, then sealed and stored deep underground.', h: 'Think about half-lives.' },
    uz: { p: 'Nima uchun ishlatilgan yadro yoqilgʻisi bilan ishlash juda qiyin chiqindi?', o: ['Unda minglab yillar davomida xavfli qoladigan uzun yarim yemirilish davrli boʻlinish mahsulotlari bor', 'U bir haftadan keyin zararsiz boʻladi', 'U asosan karbonat angidrid gazi', 'Uni shunchaki yoqib yuborish mumkin'], e: 'Yuqori darajali chiqindilar yillar davomida hovuzlarda sovutiladi, keyin muhrlanib, yer ostida chuqur saqlanadi.', h: 'Yarim yemirilish davrlari haqida oʻylang.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A nuclear power station releases almost no carbon dioxide while it is generating electricity.', e: 'True. Fission is not burning, so no CO₂ is produced in the reactor itself — one reason nuclear power is used to cut emissions.', h: 'Fission is not combustion.' },
    uz: { p: 'Atom elektr stansiyasi elektr ishlab chiqarayotganda deyarli karbonat angidrid chiqarmaydi.', e: 'Toʻgʻri. Boʻlinish — bu yonish emas, shuning uchun reaktorning oʻzida CO₂ hosil boʻlmaydi — atom energiyasi chiqindilarni kamaytirish uchun ishlatilishining sabablaridan biri.', h: 'Boʻlinish — yonish emas.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is losing the coolant dangerous even after a reactor has been shut down?', o: ['The fission products keep decaying and releasing heat, so the core can still overheat', 'The control rods melt first', 'The neutrons keep multiplying after shutdown', 'The turbine starts running backwards'], e: 'This “decay heat” melted the cores at Fukushima in 2011 after the cooling pumps lost power.', h: 'Radioactive decay does not switch off.' },
    uz: { p: 'Nima uchun reaktor oʻchirilgandan keyin ham issiqlik tashuvchini yoʻqotish xavfli?', o: ['Boʻlinish mahsulotlari yemirilishda va issiqlik ajratishda davom etadi, shuning uchun yadro baribir qizib ketishi mumkin', 'Avval boshqaruv sterjenlari eriydi', 'Oʻchirilgandan keyin neytronlar koʻpayishda davom etadi', 'Turbina teskari aylana boshlaydi'], e: 'Bu “yemirilish issiqligi” 2011 yilda Fukusimada sovutish nasoslari quvvatsiz qolgach, yadrolarni eritib yubordi.', h: 'Radioaktiv yemirilish oʻchmaydi.' },
  },
  // 17
  {
    t: 'num', a: 210, u: 'MW', d: 2,
    en: { p: 'Just after shutdown, decay heat is about 7% of the 3000 MW full power. How much heat is still being produced?', s: ['P = 7% × 3000', '= 0.07 × 3000', '= 210 MW'], e: 'Enough to boil away the cooling water within hours if it is not replaced.', h: 'Find 7% of 3000.' },
    uz: { p: 'Oʻchirilgandan soʻng darhol yemirilish issiqligi 3000 MW toʻliq quvvatning taxminan 7% ini tashkil qiladi. Hali qancha issiqlik ishlab chiqarilmoqda?', s: ['P = 7% × 3000', '= 0.07 × 3000', '= 210 MW'], e: 'Agar sovutish suvi almashtirilmasa, uni bir necha soatda qaynatib yuborishga yetadi.', h: '3000 ning 7% ini toping.' },
  },
  // 18
  {
    t: 'fill', a: 0.7, u: '%', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Natural uranium is only about ___ % uranium-235, so it is enriched for most reactors.', e: 'Over 99% of natural uranium is uranium-238, which rarely undergoes fission with slow neutrons.', h: 'Less than one per cent.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Tabiiy uranda uran-235 bor-yoʻgʻi taxminan ___ %, shuning uchun aksariyat reaktorlar uchun u boyitiladi.', e: 'Tabiiy uranning 99% dan ortigʻi uran-238 boʻlib, u sekin neytronlar bilan kamdan-kam boʻlinadi.', h: 'Bir foizdan kam.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it so hard to build a fusion power station?', o: ['The fuel must be heated to over 100 million °C and held together long enough for nuclei to fuse', 'There is no fuel available on Earth', 'Fusion gives out large amounts of carbon dioxide', 'Fusion releases no energy'], e: 'Nuclei repel each other strongly; only extreme temperatures give them enough energy to get close enough to fuse.', h: 'Overcoming electric repulsion.' },
    uz: { p: 'Nima uchun termoyadro elektr stansiyasini qurish shunchalik qiyin?', o: ['Yoqilgʻini 100 million °C dan yuqori qizdirish va yadrolar qoʻshilishi uchun yetarlicha uzoq ushlab turish kerak', 'Yerda yoqilgʻi yoʻq', 'Sintez koʻp miqdorda karbonat angidrid chiqaradi', 'Sintez energiya ajratmaydi'], e: 'Yadrolar bir-birini kuchli itaradi; faqat oʻta yuqori harorat ularga qoʻshilish uchun yetarlicha yaqinlashish energiyasini beradi.', h: 'Elektr itarishni yengish.' },
  },
  // 20
  {
    t: 'num', a: 10, u: 'years', d: 2, practical: true,
    en: { p: 'Practical: in the half-life lab, a sample of a fission product falls from 1000 nuclei to 125 in 30 years. What is its half-life?', s: ['1000 → 500 → 250 → 125 is 3 halvings', 'T½ = 30 / 3', '= 10 years'], e: 'Counting halvings is the quickest way to read a half-life from your data.', h: 'How many times does it halve?' },
    uz: { u: 'yil', p: 'Amaliy: yarim yemirilish laboratoriyasida boʻlinish mahsuloti namunasi 30 yilda 1000 yadrodan 125 tagacha kamayadi. Uning yarim yemirilish davri qancha?', s: ['1000 → 500 → 250 → 125 — bu 3 marta ikki baravar kamayish', 'T½ = 30 / 3', '= 10 yil'], e: 'Ikki baravar kamayishlarni sanash — maʼlumotlardan yarim yemirilish davrini oʻqishning eng tez usuli.', h: 'U necha marta ikki baravar kamayadi?' },
  },
  // 21
  {
    t: 'num', a: 100, u: 'years', d: 3, practical: true,
    en: { p: 'Practical: for that same waste (half-life 10 years), about how long until its activity falls to roughly one thousandth? (2¹⁰ ≈ 1000)', s: ['1/1000 ≈ (½)¹⁰, so 10 half-lives', 't = 10 × 10', '= 100 years'], e: 'Long-lived isotopes in spent fuel need far longer, which is why waste stores are planned for thousands of years.', h: 'Ten halvings give about one thousandth.' },
    uz: { u: 'yil', p: 'Amaliy: xuddi shu chiqindi uchun (yarim yemirilish davri 10 yil) uning aktivligi taxminan mingdan birga tushishi uchun qancha vaqt kerak? (2¹⁰ ≈ 1000)', s: ['1/1000 ≈ (½)¹⁰, demak 10 ta yarim yemirilish davri', 't = 10 × 10', '= 100 yil'], e: 'Ishlatilgan yoqilgʻidagi uzoq yashovchi izotoplarga ancha koʻproq vaqt kerak, shuning uchun chiqindi omborlari minglab yillarga moʻljallanadi.', h: 'Oʻn marta ikkiga boʻlish taxminan mingdan birni beradi.' },
  },
  // 22
  {
    t: 'num', a: 1024, u: '', d: 2,
    en: { p: 'In an uncontrolled chain reaction, each fission causes 2 more. Starting from one neutron, how many fissions happen in the 10th generation?', s: ['N = 2¹⁰', '= 1024'], e: 'The number doubles every generation — which is why control rods must keep the average at exactly one.', h: 'Doubling ten times.' },
    uz: { p: 'Boshqarilmaydigan zanjir reaksiyasida har bir boʻlinish yana 2 tasini keltirib chiqaradi. Bitta neytrondan boshlab, 10-avlodda nechta boʻlinish sodir boʻladi?', s: ['N = 2¹⁰', '= 1024'], e: 'Son har avlodda ikki baravar ortadi — shuning uchun boshqaruv sterjenlari oʻrtachani aynan birda saqlashi kerak.', h: 'Oʻn marta ikki baravar oshirish.' },
  },
  // 23
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A moderator such as water or graphite slows neutrons by letting them collide with light nuclei.', e: 'True. A neutron loses most energy when it hits a nucleus of similar mass, just as a snooker ball stops when it hits another head-on.', h: 'Collisions with similar masses.' },
    uz: { p: 'Suv yoki grafit kabi moderator neytronlarni yengil yadrolar bilan toʻqnashtirib sekinlashtiradi.', e: 'Toʻgʻri. Neytron oʻziga oʻxshash massali yadroga urilganda eng koʻp energiya yoʻqotadi, xuddi bilyard shari boshqasiga roʻparadan urilganda toʻxtagani kabi.', h: 'Oʻxshash massalar bilan toʻqnashuvlar.' },
  },
  // 24
  {
    t: 'num', a: 2.99e-11, u: 'J', d: 3, tol: 0.02,
    en: { p: 'In one fission, the products have about 0.20 u less mass than the starting particles. How much energy is released? (1 u = 1.66 × 10⁻²⁷ kg, c = 3.0 × 10⁸ m/s)', s: ['Δm = 0.20 × 1.66 × 10⁻²⁷ = 3.32 × 10⁻²⁸ kg', 'E = Δm c² = 3.32 × 10⁻²⁸ × (3.0 × 10⁸)²', '≈ 2.99 × 10⁻¹¹ J'], e: 'This matches the roughly 200 MeV per fission: the energy comes from a tiny loss of mass.', h: 'E = Δm c².' },
    uz: { p: 'Bitta boʻlinishda mahsulotlarning massasi boshlangʻich zarralarnikidan taxminan 0.20 u kam. Qancha energiya ajraladi? (1 u = 1.66 × 10⁻²⁷ kg, c = 3.0 × 10⁸ m/s)', s: ['Δm = 0.20 × 1.66 × 10⁻²⁷ = 3.32 × 10⁻²⁸ kg', 'E = Δm c² = 3.32 × 10⁻²⁸ × (3.0 × 10⁸)²', '≈ 2.99 × 10⁻¹¹ J'], e: 'Bu bitta boʻlinishga taxminan 200 MeV ga mos keladi: energiya massaning kichik yoʻqolishidan keladi.', h: 'E = Δm c².' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why is the reactor core surrounded by thick steel and concrete?', o: ['To absorb the gamma rays and neutrons coming from the core', 'To keep the core warm', 'To hold up the turbine', 'To block the noise'], e: 'This biological shield keeps the dose to workers outside the reactor very low.', h: 'Shielding.' },
    uz: { p: 'Nima uchun reaktor yadrosi qalin poʻlat va beton bilan oʻralgan?', o: ['Yadrodan chiqadigan gamma nurlar va neytronlarni yutish uchun', 'Yadroni issiq saqlash uchun', 'Turbinani ushlab turish uchun', 'Shovqinni toʻsish uchun'], e: 'Bu biologik himoya reaktor tashqarisidagi ishchilarning dozasini juda past saqlaydi.', h: 'Himoya.' },
  },
  // 26
  {
    t: 'num', a: 2.19e6, u: '', d: 3, tol: 0.02,
    en: { p: 'A 1000 MW station runs all year (8760 h). A home uses 4000 kWh per year. Roughly how many homes can it supply?', s: ['E = 1 000 000 kW × 8760 h = 8.76 × 10⁹ kWh', 'homes = 8.76 × 10⁹ / 4000', '≈ 2.19 × 10⁶'], e: 'One large reactor can power a city of a couple of million homes.', h: 'Convert MW to kW first.' },
    uz: { p: '1000 MW stansiya butun yil (8760 h) ishlaydi. Bitta uy yiliga 4000 kWh ishlatadi. U taxminan nechta uyni taʼminlay oladi?', s: ['E = 1 000 000 kW × 8760 h = 8.76 × 10⁹ kWh', 'uylar = 8.76 × 10⁹ / 4000', '≈ 2.19 × 10⁶'], e: 'Bitta katta reaktor ikki millionga yaqin uyli shaharni elektr bilan taʼminlay oladi.', h: 'Avval MW ni kW ga aylantiring.' },
  },
]);

export const aNuclearPower: Lesson = {
  id: 'a-nuclear-power',
  title: 'Nuclear Power',
  tagline: 'Turning split atoms into electricity',
  level: 2,
  hook: 'A fuel pellet the size of a fingertip holds as much energy as about a tonne of coal. Inside a reactor, billions of billions of atoms split every second — under careful control.',
  teaser: 'Next time: using radioactive decay as a clock to date bones, wood and rocks.',
  concepts: [
    { heading: 'Fission and chain reactions', body: 'A slow neutron splits a **uranium-235** nucleus into two smaller nuclei, releasing about **200 MeV** and 2–3 more neutrons. If on average **one** of these causes another fission, the reaction runs steadily: a controlled **chain reaction**.' },
    { heading: 'Inside the reactor', body: '**Fuel rods** hold enriched uranium. A **moderator** (water or graphite) slows neutrons; **control rods** (boron) absorb them to set the power; a **coolant** carries heat to make steam. Thick concrete **shields** everyone outside.' },
    { heading: 'From heat to electricity', body: 'Steam drives turbines and generators, as in any thermal station, with an efficiency of about **35%**. The reactor’s power is **P = N E**: the number of fissions per second times the energy of each.' },
    { heading: 'Benefits and risks', body: 'Nuclear power emits almost **no CO₂** and needs very little fuel. But spent fuel stays **radioactive** for thousands of years, and decay heat means the core must be cooled even after shutdown.' },
  ],
  formulas: [
    {
      name: 'Reactor power',
      expr: 'P = N E',
      vars: [
        { sym: 'P', meaning: 'thermal power of the reactor', unit: 'W' },
        { sym: 'N', meaning: 'number of fissions per second', unit: 's⁻¹' },
        { sym: 'E', meaning: 'energy released per fission', unit: 'J' },
      ],
      note: 'One uranium-235 fission releases about 200 MeV = 3.2 × 10⁻¹¹ J. Efficiency = electrical output / thermal power.',
    },
  ],
  visual: { kind: 'heat-engine', caption: 'A nuclear power station is a heat engine: the reactor is the hot source, steam turns the turbine, and waste heat goes to the cooling water.' },
  worked: {
    title: 'Fissions in a large reactor',
    steps: ['Thermal power P = 3.0 × 10⁹ W', 'Energy per fission E = 200 MeV = 3.2 × 10⁻¹¹ J', 'N = P / E = 3.0 × 10⁹ / 3.2 × 10⁻¹¹', 'N ≈ 9.4 × 10¹⁹ fissions per second'],
  },
  objectives: ['Explain a controlled chain reaction and the parts of a reactor', 'Use P = NE and efficiency for a nuclear power station', 'Weigh the benefits and risks of nuclear power, including waste and decay heat'],
  realWorld: 'Nuclear submarines run for decades on a single core of fuel and can stay underwater for months, limited only by the food on board.',
  questions: npQs.questions,
  review: ['U-235 fission releases about 200 MeV and 2–3 neutrons.', 'Moderator slows neutrons; control rods absorb them; coolant carries heat.', 'P = NE; overall efficiency about 35%.', 'Low CO₂, but long-lived waste and decay heat must be managed.'],
};

export const aNuclearPowerUz: LessonPack = {
  c: [
    ['Boʻlinish va zanjir reaksiyalari', 'Sekin neytron **uran-235** yadrosini ikkita kichikroq yadroga boʻladi va taxminan **200 MeV** hamda yana 2–3 neytron ajratadi. Agar ulardan oʻrtacha **bittasi** yana boʻlinishga sabab boʻlsa, reaksiya barqaror davom etadi: bu boshqariladigan **zanjir reaksiyasi**.'],
    ['Reaktor ichida', '**Yoqilgʻi sterjenlari** boyitilgan uranni saqlaydi. **Moderator** (suv yoki grafit) neytronlarni sekinlashtiradi; **boshqaruv sterjenlari** (bor) quvvatni belgilash uchun ularni yutadi; **issiqlik tashuvchi** bugʻ hosil qilish uchun issiqlikni olib ketadi. Qalin beton tashqaridagi hammani **himoya qiladi**.'],
    ['Issiqlikdan elektrgacha', 'Bugʻ har qanday issiqlik stansiyasidagi kabi turbina va generatorlarni aylantiradi, FIK taxminan **35%**. Reaktor quvvati **P = N E**: soniyadagi boʻlinishlar soni har birining energiyasiga koʻpaytirilgani.'],
    ['Foyda va xavflar', 'Atom energetikasi deyarli **CO₂ chiqarmaydi** va juda oz yoqilgʻi talab qiladi. Lekin ishlatilgan yoqilgʻi minglab yillar **radioaktiv** boʻlib qoladi, yemirilish issiqligi esa yadroni oʻchirilgandan keyin ham sovutish kerakligini bildiradi.'],
  ],
  f: [{ n: 'Reaktor quvvati', v: ['reaktorning issiqlik quvvati', 'soniyadagi boʻlinishlar soni', 'bitta boʻlinishda ajraladigan energiya'], note: 'Bitta uran-235 boʻlinishi taxminan 200 MeV = 3.2 × 10⁻¹¹ J ajratadi. FIK = elektr chiqishi / issiqlik quvvati.' }],
  cap: 'Atom elektr stansiyasi — bu issiqlik mashinasi: reaktor issiq manba, bugʻ turbinani aylantiradi, chiqindi issiqlik esa sovutish suviga ketadi.',
  w: { t: 'Katta reaktordagi boʻlinishlar', s: ['Issiqlik quvvati P = 3.0 × 10⁹ W', 'Bitta boʻlinish energiyasi E = 200 MeV = 3.2 × 10⁻¹¹ J', 'N = P / E = 3.0 × 10⁹ / 3.2 × 10⁻¹¹', 'N ≈ 9.4 × 10¹⁹ boʻlinish soniyasiga'] },
  obj: ['Boshqariladigan zanjir reaksiyasi va reaktor qismlarini tushuntirish', 'Atom elektr stansiyasi uchun P = NE va FIK dan foydalanish', 'Atom energetikasining foyda va xavflarini, jumladan chiqindilar va yemirilish issiqligini baholash'],
  rw: 'Atom suv osti kemalari bitta yoqilgʻi yadrosida oʻn yillab ishlaydi va oylab suv ostida qola oladi, ularni faqat bortdagi oziq-ovqat cheklaydi.',
  r: ['U-235 boʻlinishi taxminan 200 MeV va 2–3 neytron ajratadi.', 'Moderator neytronlarni sekinlashtiradi; boshqaruv sterjenlari ularni yutadi; issiqlik tashuvchi issiqlikni olib ketadi.', 'P = NE; umumiy FIK taxminan 35%.', 'CO₂ kam, lekin uzoq yashovchi chiqindilar va yemirilish issiqligini boshqarish kerak.'],
  hk: 'Barmoq uchidek yoqilgʻi tabletkasi taxminan bir tonna koʻmirchalik energiya saqlaydi. Reaktor ichida har soniyada milliardlab milliard atom boʻlinadi — qatʼiy nazorat ostida.',
  tz: 'Keyingi safar: suyaklar, yogʻoch va togʻ jinslarining yoshini aniqlash uchun radioaktiv yemirilishdan soat sifatida foydalanish.',
  q: npQs.uz,
};

// ─────────────────────────────── Radioactive Dating ───────────────────────────────

const datQs = bank('a-dating', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does radiocarbon dating work?', o: ['Living things take in carbon-14; after death it decays, so the fraction left shows how long ago they died', 'Carbon-14 builds up in a body after death', 'It measures how warm the sample is', 'It counts the rings in a piece of wood'], e: 'While alive, an organism keeps the same carbon-14 proportion as the air. After death no new carbon-14 comes in, and what is there halves every 5730 years.', h: 'A clock that starts at death.' },
    uz: { p: 'Radiouglerod usulida yosh aniqlash qanday ishlaydi?', o: ['Tirik organizmlar uglerod-14 ni qabul qiladi; oʻlgandan keyin u yemiriladi, shuning uchun qolgan ulush ular qancha vaqt oldin oʻlganini koʻrsatadi', 'Oʻlimdan keyin tanada uglerod-14 toʻplanadi', 'U namunaning qanchalik issiqligini oʻlchaydi', 'U yogʻoch boʻlagidagi halqalarni sanaydi'], e: 'Tirikligida organizm havodagi kabi uglerod-14 ulushini saqlaydi. Oʻlgandan keyin yangi uglerod-14 kirmaydi, borlari esa har 5730 yilda ikki baravar kamayadi.', h: 'Oʻlim bilan boshlanadigan soat.' },
  },
  // 2
  {
    t: 'num', a: 11460, u: 'years', d: 2,
    en: { p: 'A bone contains 25% of the carbon-14 found in living bone. How old is it? (the half-life of carbon-14 is 5730 years)', s: ['25% = ½ × ½, so 2 half-lives', 't = 2 × 5730', '= 11 460 years'], e: 'Each half-life halves what is left: 100% → 50% → 25%.', h: 'How many halvings give 25%?' },
    uz: { u: 'yil', p: 'Suyakda tirik suyakdagi uglerod-14 ning 25% i bor. Uning yoshi qancha? (uglerod-14 ning yarim yemirilish davri = 5730 yil)', s: ['25% = ½ × ½, demak 2 ta yarim yemirilish davri', 't = 2 × 5730', '= 11 460 yil'], e: 'Har bir yarim yemirilish davri qolganini ikki baravar kamaytiradi: 100% → 50% → 25%.', h: 'Necha marta ikkiga boʻlish 25% beradi?' },
  },
  // 3
  {
    t: 'num', a: 17190, u: 'years', d: 2,
    en: { p: 'A piece of charcoal has 12.5% of the carbon-14 of living wood. How old is it? (T½ = 5730 years)', s: ['12.5% = (½)³, so 3 half-lives', 't = 3 × 5730', '= 17 190 years'], e: 'Charcoal from ancient campfires is one of the most common materials for radiocarbon dating.', h: '100 → 50 → 25 → 12.5.' },
    uz: { u: 'yil', p: 'Pista koʻmir boʻlagida tirik yogʻochdagi uglerod-14 ning 12.5% i bor. Uning yoshi qancha? (T½ = 5730 yil)', s: ['12.5% = (½)³, demak 3 ta yarim yemirilish davri', 't = 3 × 5730', '= 17 190 yil'], e: 'Qadimgi gulxanlardan qolgan pista koʻmir radiouglerod usulida eng koʻp yoshi aniqlanadigan materiallardan biri.', h: '100 → 50 → 25 → 12.5.' },
  },
  // 4
  {
    t: 'num', a: 22920, u: 'years', d: 2,
    en: { p: 'A wooden tool gives 15 counts/min per gram of carbon; fresh wood gives 240. How old is the tool? (T½ = 5730 years)', s: ['240 / 15 = 16 = 2⁴, so 4 half-lives', 't = 4 × 5730', '= 22 920 years'], e: 'The count rate is proportional to the number of carbon-14 nuclei left.', h: 'Find how many times 240 has halved.' },
    uz: { u: 'yil', p: 'Yogʻoch qurol uglerodning har grammiga 15 sanoq/min beradi; yangi yogʻoch esa 240 beradi. Qurolning yoshi qancha? (T½ = 5730 yil)', s: ['240 / 15 = 16 = 2⁴, demak 4 ta yarim yemirilish davri', 't = 4 × 5730', '= 22 920 yil'], e: 'Sanoq tezligi qolgan uglerod-14 yadrolari soniga proporsional.', h: '240 necha marta ikkiga boʻlinganini toping.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is radiocarbon dating not used for samples older than about 50 000 years?', o: ['So little carbon-14 is left that its activity cannot be measured reliably', 'All the carbon disappears from old samples', 'The half-life of carbon-14 changes over time', 'Old samples contain too much carbon-14'], e: 'After about nine half-lives less than 0.2% remains, which is lost in the background count.', h: 'Too few nuclei left to count.' },
    uz: { p: 'Nima uchun radiouglerod usuli taxminan 50 000 yildan qadimiyroq namunalar uchun ishlatilmaydi?', o: ['Uglerod-14 shunchalik kam qoladiki, uning aktivligini ishonchli oʻlchab boʻlmaydi', 'Qadimgi namunalardan barcha uglerod yoʻqoladi', 'Uglerod-14 ning yarim yemirilish davri vaqt oʻtishi bilan oʻzgaradi', 'Qadimgi namunalarda uglerod-14 juda koʻp'], e: 'Taxminan toʻqqizta yarim yemirilish davridan keyin 0.2% dan kam qoladi va u fon sanogʻida yoʻqolib ketadi.', h: 'Sanash uchun juda kam yadro qolgan.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do geologists date rocks that are millions or billions of years old?', o: ['They use isotopes with very long half-lives, such as uranium-238 or potassium-40', 'They use carbon-14', 'They use iodine-131, half-life 8 days', 'They measure the radon in the air above the rock'], e: 'The half-life should be comparable with the age being measured, or there is too little change (or too little left) to measure.', h: 'Match the clock to the timescale.' },
    uz: { p: 'Geologlar millionlab yoki milliardlab yillik togʻ jinslarining yoshini qanday aniqlaydi?', o: ['Ular uran-238 yoki kaliy-40 kabi juda uzun yarim yemirilish davrli izotoplardan foydalanadi', 'Ular uglerod-14 dan foydalanadi', 'Ular yarim yemirilish davri 8 kun boʻlgan yod-131 dan foydalanadi', 'Ular jins ustidagi havodagi radonni oʻlchaydi'], e: 'Yarim yemirilish davri oʻlchanayotgan yosh bilan taqqoslanarli boʻlishi kerak, aks holda oʻlchash uchun oʻzgarish (yoki qolgan miqdor) juda kam boʻladi.', h: 'Soatni vaqt koʻlamiga moslang.' },
  },
  // 7
  {
    t: 'num', a: 4.5e9, u: 'years', d: 2, tol: 0.02,
    en: { p: 'A rock contains equal numbers of uranium-238 nuclei and the lead-206 nuclei made from them. How old is it? (the half-life of U-238 is 4.5 × 10⁹ years)', s: ['Half the original uranium is left', 'So 1 half-life has passed', 't = 4.5 × 10⁹ years'], e: 'This is close to the age of the Earth, found from the oldest rocks and meteorites.', h: 'Equal parent and daughter means one half-life.' },
    uz: { u: 'yil', p: 'Togʻ jinsida uran-238 yadrolari va ulardan hosil boʻlgan qoʻrgʻoshin-206 yadrolari soni teng. Uning yoshi qancha? (U-238 ning T½ = 4.5 × 10⁹ yil)', s: ['Dastlabki uranning yarmi qolgan', 'Demak 1 ta yarim yemirilish davri oʻtgan', 't = 4.5 × 10⁹ yil'], e: 'Bu eng qadimgi jinslar va meteoritlardan topilgan Yer yoshiga yaqin.', h: 'Ona va hosila teng — bitta yarim yemirilish davri.' },
  },
  // 8
  {
    t: 'num', a: 2.5e9, u: 'years', d: 2, tol: 0.02,
    en: { p: 'A volcanic rock has 25% of its original potassium-40 left. How old is it? (the half-life of K-40 is 1.25 × 10⁹ years)', s: ['25% means 2 half-lives', 't = 2 × 1.25 × 10⁹', '= 2.5 × 10⁹ years'], e: 'Potassium-40 decays to argon-40, a gas trapped in the rock when the lava cooled.', h: 'Two halvings.' },
    uz: { u: 'yil', p: 'Vulqon jinsida dastlabki kaliy-40 ning 25% i qolgan. Uning yoshi qancha? (K-40 ning T½ = 1.25 × 10⁹ yil)', s: ['25% — bu 2 ta yarim yemirilish davri', 't = 2 × 1.25 × 10⁹', '= 2.5 × 10⁹ yil'], e: 'Kaliy-40 argon-40 ga yemiriladi, u lava sovuganda jins ichida qamalib qolgan gaz.', h: 'Ikki marta ikkiga boʻlish.' },
  },
  // 9
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Radiocarbon dating can only be used on things that were once alive.', e: 'True. Only living things take in carbon from the air and so start with a known carbon-14 proportion. Rocks need other isotopes.', h: 'Where does the carbon-14 come from?' },
    uz: { p: 'Radiouglerod usulini faqat bir paytlar tirik boʻlgan narsalarga qoʻllash mumkin.', e: 'Toʻgʻri. Faqat tirik organizmlar havodan uglerod qabul qiladi va shu tufayli maʼlum uglerod-14 ulushi bilan boshlaydi. Togʻ jinslari uchun boshqa izotoplar kerak.', h: 'Uglerod-14 qayerdan keladi?' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each isotope with what it is used to date.', pairs: [['Carbon-14 (5730 years)', 'wood, bone and cloth up to about 50 000 years old'], ['Potassium-40 (1.25 billion years)', 'volcanic rocks'], ['Uranium-238 (4.5 billion years)', 'the oldest rocks and the age of the Earth'], ['Tritium (12.3 years)', 'groundwater and bottled wine']], e: 'Each isotope is a clock suited to a different range of ages.', h: 'Short clocks for recent things.' },
    uz: { p: 'Har bir izotopni u yoshini aniqlash uchun ishlatiladigan narsa bilan moslang.', pairs: [['Uglerod-14 (5730 yil)', 'taxminan 50 000 yilgacha boʻlgan yogʻoch, suyak va mato'], ['Kaliy-40 (1.25 milliard yil)', 'vulqon jinslari'], ['Uran-238 (4.5 milliard yil)', 'eng qadimgi jinslar va Yerning yoshi'], ['Tritiy (12.3 yil)', 'yer osti suvlari va shishadagi vino']], e: 'Har bir izotop — turli yosh oraligʻiga mos soat.', h: 'Yaqin narsalar uchun qisqa soatlar.' },
  },
  // 11
  {
    t: 'order', d: 1,
    en: { p: 'Put these isotopes in order from shortest half-life to longest.', items: ['Tritium (12.3 years)', 'Carbon-14 (5730 years)', 'Potassium-40 (1.25 billion years)', 'Uranium-238 (4.5 billion years)'], e: 'Half-lives range from fractions of a second to billions of years.', h: 'Compare the numbers carefully.' },
    uz: { p: 'Bu izotoplarni eng qisqa yarim yemirilish davridan eng uzunigacha tartiblang.', items: ['Tritiy (12.3 yil)', 'Uglerod-14 (5730 yil)', 'Kaliy-40 (1.25 milliard yil)', 'Uran-238 (4.5 milliard yil)'], e: 'Yarim yemirilish davrlari soniya ulushlaridan milliardlab yillargacha boradi.', h: 'Sonlarni diqqat bilan solishtiring.' },
  },
  // 12
  {
    t: 'num', a: 12.5, u: '%', d: 1,
    en: { p: 'What percentage of a radioactive isotope is left after 3 half-lives?', s: ['fraction = (½)³', '= 1/8', '= 12.5%'], e: 'After one, two and three half-lives: 50%, 25% and 12.5%.', h: 'Halve three times.' },
    uz: { p: '3 ta yarim yemirilish davridan keyin radioaktiv izotopning necha foizi qoladi?', s: ['ulush = (½)³', '= 1/8', '= 12.5%'], e: 'Bir, ikki va uchta yarim yemirilish davridan keyin: 50%, 25% va 12.5%.', h: 'Uch marta ikkiga boʻling.' },
  },
  // 13
  {
    t: 'num', a: 1.0e12, u: '', d: 2, tol: 0.02,
    en: { p: 'A sample starts with 8.0 × 10¹² carbon-14 nuclei. How many are left after 17 190 years? (T½ = 5730 years)', s: ['n = 17 190 / 5730 = 3', 'N = N₀ / 2ⁿ = 8.0 × 10¹² / 8', '= 1.0 × 10¹²'], e: 'Three half-lives leave one eighth of the nuclei.', h: 'First find the number of half-lives.' },
    uz: { p: 'Namunada boshida 8.0 × 10¹² ta uglerod-14 yadrosi bor. 17 190 yildan keyin nechtasi qoladi? (T½ = 5730 yil)', s: ['n = 17 190 / 5730 = 3', 'N = N₀ / 2ⁿ = 8.0 × 10¹² / 8', '= 1.0 × 10¹²'], e: 'Uchta yarim yemirilish davri yadrolarning sakkizdan birini qoldiradi.', h: 'Avval yarim yemirilish davrlari sonini toping.' },
  },
  // 14
  {
    t: 'spot', a: 3, d: 2,
    en: { p: 'A student explains radiocarbon dating. Which line is wrong?', lines: ['A tree takes in carbon-14 while it is alive', 'When it dies, it stops taking in carbon', 'Its carbon-14 then decays with a half-life of 5730 years', 'So after 5730 years all its carbon-14 has gone'], e: 'After one half-life HALF the carbon-14 is left, not none. The amount keeps halving and never quite reaches zero.', h: 'What does half-life mean?' },
    uz: { p: 'Oʻquvchi radiouglerod usulini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Daraxt tirikligida uglerod-14 ni qabul qiladi', 'U oʻlganda uglerod qabul qilishni toʻxtatadi', 'Keyin uning uglerod-14 i 5730 yil yarim yemirilish davri bilan yemiriladi', 'Demak 5730 yildan keyin uning barcha uglerod-14 i yoʻqoladi'], e: 'Bitta yarim yemirilish davridan keyin uglerod-14 ning YARMI qoladi, hech narsa qolmaydi emas. Miqdor ikki baravar kamayishda davom etadi va hech qachon nolga yetmaydi.', h: 'Yarim yemirilish davri nimani bildiradi?' },
  },
  // 15
  {
    t: 'fill', a: 6.25, u: '%', d: 1,
    en: { p: 'Complete the sentence.', sen: 'After 4 half-lives, ___ % of the original nuclei remain.', e: '(½)⁴ = 1/16 = 6.25%: one sixteenth of the nuclei are left.', h: 'Halve four times.' },
    uz: { p: 'Gapni toʻldiring.', sen: '4 ta yarim yemirilish davridan keyin dastlabki yadrolarning ___ % i qoladi.', e: '(½)⁴ = 1/16 = 6.25%: yadrolarning oʻn oltidan biri qoladi.', h: 'Toʻrt marta ikkiga boʻling.' },
  },
  // 16
  {
    t: 'num', a: 2949, u: 'years', d: 3, tol: 0.02,
    en: { p: 'A wooden beam has 70% of the carbon-14 of fresh wood. How old is it? (T½ = 5730 years; number of half-lives n = log₂(1 / fraction))', s: ['n = log₂(1 / 0.70) ≈ 0.515', 't = 0.515 × 5730', '≈ 2950 years'], e: 'The age need not be a whole number of half-lives; logarithms handle any fraction.', h: 'Use logarithms to find n.' },
    uz: { u: 'yil', p: 'Yogʻoch toʻsinda yangi yogʻochdagi uglerod-14 ning 70% i bor. Uning yoshi qancha? (T½ = 5730 yil; yarim yemirilish davrlari soni n = log₂(1 / ulush))', s: ['n = log₂(1 / 0.70) ≈ 0.515', 't = 0.515 × 5730', '≈ 2950 yil'], e: 'Yosh yarim yemirilish davrlarining butun soniga teng boʻlishi shart emas; logarifmlar istalgan ulush bilan ishlaydi.', h: 'n ni topish uchun logarifmdan foydalaning.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Radiocarbon dating assumes something about the past. What?', o: ['That the proportion of carbon-14 in the atmosphere has stayed roughly the same', 'That all trees grew at the same rate', 'That the sample was kept cold', 'That carbon-12 also decays'], e: 'The proportion has varied slightly, so results are calibrated against tree rings and other samples of known age.', h: 'The starting amount must be known.' },
    uz: { p: 'Radiouglerod usuli oʻtmish haqida nimanidir taxmin qiladi. Nimani?', o: ['Atmosferadagi uglerod-14 ulushi taxminan bir xil qolganini', 'Barcha daraxtlar bir xil tezlikda oʻsganini', 'Namuna sovuqda saqlanganini', 'Uglerod-12 ham yemirilishini'], e: 'Bu ulush biroz oʻzgarib turgan, shuning uchun natijalar daraxt halqalari va yoshi maʼlum boshqa namunalar bilan kalibrlanadi.', h: 'Boshlangʻich miqdor maʼlum boʻlishi kerak.' },
  },
  // 18
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Heating a sample speeds up its radioactive decay, so a fire can spoil its date.', e: 'False. The rate of radioactive decay is not changed by temperature, pressure or chemical reactions — which is what makes it a reliable clock.', h: 'Can you change a half-life?' },
    uz: { p: 'Namunani qizdirish uning radioaktiv yemirilishini tezlashtiradi, shuning uchun yongʻin uning yoshini buzishi mumkin.', e: 'Notoʻgʻri. Radioaktiv yemirilish tezligi harorat, bosim yoki kimyoviy reaksiyalar bilan oʻzgarmaydi — aynan shu uni ishonchli soat qiladi.', h: 'Yarim yemirilish davrini oʻzgartirish mumkinmi?' },
  },
  // 19
  {
    t: 'num', a: 52.7, u: '%', d: 3, tol: 0.02,
    en: { p: 'Ötzi the Iceman died about 5300 years ago. What percentage of his original carbon-14 is left? (T½ = 5730 years)', s: ['fraction = (½)^(5300 / 5730)', '= (½)^0.925', '≈ 52.7%'], e: 'A little more than half, because slightly less than one half-life has passed.', h: 'Raise ½ to the number of half-lives.' },
    uz: { p: 'Muz odami Ötzi taxminan 5300 yil oldin vafot etgan. Uning dastlabki uglerod-14 ining necha foizi qolgan? (T½ = 5730 yil)', s: ['ulush = (½)^(5300 / 5730)', '= (½)^0.925', '≈ 52.7%'], e: 'Yarmidan biroz koʻp, chunki bitta yarim yemirilish davridan biroz kam vaqt oʻtgan.', h: '½ ni yarim yemirilish davrlari soni darajasiga koʻtaring.' },
  },
  // 20
  {
    t: 'num', a: 8, u: 's', d: 2, practical: true,
    en: { p: 'Practical: in the half-life lab, 1000 nuclei fall to 500 after 8 s and to 250 after 16 s. What is the half-life?', s: ['1000 → 500 takes 8 s', '500 → 250 takes another 8 s', 'T½ = 8 s'], e: 'The time to halve is the same however many nuclei are left — the mark of exponential decay.', h: 'Time for the number to halve.' },
    uz: { p: 'Amaliy: yarim yemirilish laboratoriyasida 1000 yadro 8 s dan keyin 500 ga va 16 s dan keyin 250 ga tushadi. Yarim yemirilish davri qancha?', s: ['1000 → 500 uchun 8 s ketadi', '500 → 250 uchun yana 8 s ketadi', 'T½ = 8 s'], e: 'Qancha yadro qolganidan qatʼi nazar, ikki baravar kamayish vaqti bir xil — bu eksponensial yemirilish belgisi.', h: 'Son ikki baravar kamayishi uchun vaqt.' },
  },
  // 21
  {
    t: 'num', a: 24, u: 's', d: 2, practical: true,
    en: { p: 'Practical: with that half-life of 8 s, a run in the lab is stopped when 125 of the 1000 nuclei are left. How long has it been running?', s: ['1000 → 125 is 3 halvings', 't = 3 × 8', '= 24 s'], e: 'This is exactly how a sample’s age is read: count the halvings, multiply by the half-life.', h: 'Number of half-lives × half-life.' },
    uz: { p: 'Amaliy: yarim yemirilish davri 8 s boʻlganda, laboratoriyadagi sinov 1000 yadrodan 125 tasi qolganda toʻxtatiladi. U qancha vaqt davom etgan?', s: ['1000 → 125 — bu 3 marta ikki baravar kamayish', 't = 3 × 8', '= 24 s'], e: 'Namunaning yoshi aynan shunday oʻqiladi: ikki baravar kamayishlarni sanang va yarim yemirilish davriga koʻpaytiring.', h: 'Yarim yemirilish davrlari soni × yarim yemirilish davri.' },
  },
  // 22
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a very old sample be counted for a long time?', o: ['Its activity is very low, so a long count reduces the random uncertainty', 'Counting slowly heats the sample', 'The sample needs time to start decaying', 'Short counts damage the detector'], e: 'Random fluctuations matter most when counts are few; counting longer gives more counts and a more precise rate.', h: 'Few counts, large random error.' },
    uz: { p: 'Nima uchun juda qadimgi namunani uzoq vaqt sanash kerak?', o: ['Uning aktivligi juda past, shuning uchun uzoq sanash tasodifiy noaniqlikni kamaytiradi', 'Sekin sanash namunani qizdiradi', 'Namuna yemirila boshlashi uchun vaqt kerak', 'Qisqa sanashlar detektorga zarar yetkazadi'], e: 'Sanoqlar kam boʻlganda tasodifiy tebranishlar eng muhim; uzoqroq sanash koʻproq sanoq va aniqroq tezlik beradi.', h: 'Kam sanoq — katta tasodifiy xato.' },
  },
  // 23
  {
    t: 'num', a: 11460, u: 'years', d: 2,
    en: { p: 'A mass spectrometer finds a carbon-14 to carbon-12 ratio of 3.0 × 10⁻¹³ in a sample; living things have 1.2 × 10⁻¹². How old is the sample? (T½ = 5730 years)', s: ['1.2 × 10⁻¹² / 3.0 × 10⁻¹³ = 4, so 2 half-lives', 't = 2 × 5730', '= 11 460 years'], e: 'Counting atoms directly needs only milligrams of sample, instead of grams.', h: 'Find the ratio of the two ratios.' },
    uz: { u: 'yil', p: 'Mass-spektrometr namunada uglerod-14 ning uglerod-12 ga nisbatini 3.0 × 10⁻¹³ deb topadi; tirik organizmlarda u 1.2 × 10⁻¹². Namunaning yoshi qancha? (T½ = 5730 yil)', s: ['1.2 × 10⁻¹² / 3.0 × 10⁻¹³ = 4, demak 2 ta yarim yemirilish davri', 't = 2 × 5730', '= 11 460 yil'], e: 'Atomlarni bevosita sanash uchun gramm emas, bor-yoʻgʻi milligramm namuna kerak.', h: 'Ikki nisbatning nisbatini toping.' },
  },
  // 24
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Every carbon-14 nucleus in a sample decays after exactly 5730 years.', e: 'False. Each nucleus decays at a random moment. The half-life is the time for HALF of a large sample to decay.', h: 'Decay is random.' },
    uz: { p: 'Namunadagi har bir uglerod-14 yadrosi aynan 5730 yildan keyin yemiriladi.', e: 'Notoʻgʻri. Har bir yadro tasodifiy paytda yemiriladi. Yarim yemirilish davri — katta namunaning YARMI yemirilishi uchun ketadigan vaqt.', h: 'Yemirilish tasodifiy.' },
  },
  // 25
  {
    t: 'num', a: 24.6, u: 'years', d: 2, tol: 0.02,
    en: { p: 'Rainwater contains tritium (half-life 12.3 years). Groundwater from a well has 25% of the tritium in fresh rain. How long ago did it fall as rain?', s: ['25% means 2 half-lives', 't = 2 × 12.3', '= 24.6 years'], e: 'Hydrologists use tritium to see how quickly underground water is replaced.', h: 'Two halvings.' },
    uz: { u: 'yil', p: 'Yomgʻir suvida tritiy bor (yarim yemirilish davri 12.3 yil). Quduqdagi yer osti suvida yangi yomgʻirdagi tritiyning 25% i bor. U qancha vaqt oldin yomgʻir boʻlib tushgan?', s: ['25% — bu 2 ta yarim yemirilish davri', 't = 2 × 12.3', '= 24.6 yil'], e: 'Gidrologlar yer osti suvlari qanchalik tez yangilanishini koʻrish uchun tritiydan foydalanadi.', h: 'Ikki marta ikkiga boʻlish.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'To date a volcanic rock using potassium-40, what does a geologist need to know?', o: ['The half-life, and what fraction of the original potassium-40 is left, found from the argon-40 it has produced', 'Only the colour of the rock', 'The temperature of the rock today', 'How deep the rock was buried'], e: 'Parent left plus daughter made gives the original amount; the fraction left and the half-life give the age.', h: 'Parent, daughter and half-life.' },
    uz: { p: 'Vulqon jinsining yoshini kaliy-40 yordamida aniqlash uchun geolog nimani bilishi kerak?', o: ['Yarim yemirilish davrini va u hosil qilgan argon-40 orqali topiladigan dastlabki kaliy-40 ning qolgan ulushini', 'Faqat jinsning rangini', 'Jinsning bugungi haroratini', 'Jins qanchalik chuqur koʻmilganini'], e: 'Qolgan ona yadro va hosil boʻlgan hosila dastlabki miqdorni beradi; qolgan ulush va yarim yemirilish davri esa yoshni beradi.', h: 'Ona, hosila va yarim yemirilish davri.' },
  },
]);

export const aDating: Lesson = {
  id: 'a-dating',
  title: 'Radioactive Dating',
  tagline: 'Nuclear clocks for bones, wood and rocks',
  level: 2,
  hook: 'In 1991 hikers found a frozen body in the Alps. Was it a recent climbing accident? A few milligrams of bone and grass settled it: the man had died over 5000 years ago.',
  teaser: 'Next time: what happens to time and space close to the speed of light.',
  concepts: [
    { heading: 'Decay as a clock', body: 'Radioactive decay happens at a rate that **temperature, pressure and chemistry cannot change**. If we know how much of an isotope there was at the start and how much is left, the **half-life** tells us how much time has passed.' },
    { heading: 'Radiocarbon dating', body: 'Living things keep the same **carbon-14** proportion as the air. After death it decays with **T½ = 5730 years**. Measuring what is left dates wood, bone and cloth up to about **50 000 years** old.' },
    { heading: 'Counting half-lives', body: 'After n half-lives the fraction left is **(½)ⁿ**, so the age is **t = n T½**. For fractions that are not neat halves, n = log₂(1 / fraction).' },
    { heading: 'Dating rocks', body: 'Rocks are dated with long-lived isotopes such as **potassium-40** and **uranium-238**, by comparing the parent left with the daughter it has made. Uranium in the oldest rocks and meteorites gives the Earth an age of about **4.5 billion years**.' },
  ],
  formulas: [
    {
      name: 'Age from half-lives',
      expr: 't = n T½',
      vars: [
        { sym: 't', meaning: 'age of the sample', unit: 'years' },
        { sym: 'n', meaning: 'number of half-lives that have passed', unit: '—' },
        { sym: 'T½', meaning: 'half-life of the isotope', unit: 'years' },
      ],
      note: 'Fraction left = (½)ⁿ. For any fraction, n = log₂(1 / fraction). Carbon-14: T½ = 5730 years.',
    },
  ],
  visual: { kind: 'decay', caption: 'Step forward one half-life at a time: the number of nuclei left halves each step. Reading the fraction left tells you how many steps have passed.' },
  worked: {
    title: 'Dating an ancient bone',
    steps: ['The bone has 25% of the carbon-14 in living bone', '25% = (½)², so n = 2 half-lives', 't = n T½ = 2 × 5730', 't = 11 460 years'],
  },
  objectives: ['Explain how radioactive decay can be used as a clock', 'Use t = n T½ and fractions remaining to date samples', 'Choose a suitable isotope for the age being measured'],
  realWorld: 'Radiocarbon dating showed that the Dead Sea Scrolls are over 2000 years old, and uranium–lead dating of tiny zircon crystals found pieces of Earth’s crust 4.4 billion years old.',
  questions: datQs.questions,
  review: ['Decay rate is unaffected by temperature or chemistry: a reliable clock.', 'Carbon-14: T½ = 5730 years; once-living things up to about 50 000 years.', 'Fraction left = (½)ⁿ; age t = n T½.', 'Long-lived isotopes (K-40, U-238) date rocks.'],
};

export const aDatingUz: LessonPack = {
  c: [
    ['Yemirilish — soat', 'Radioaktiv yemirilish **harorat, bosim va kimyo oʻzgartira olmaydigan** tezlikda sodir boʻladi. Agar boshida izotop qancha boʻlganini va qanchasi qolganini bilsak, **yarim yemirilish davri** qancha vaqt oʻtganini aytib beradi.'],
    ['Radiouglerod usuli', 'Tirik organizmlar havodagi kabi **uglerod-14** ulushini saqlaydi. Oʻlgandan keyin u **T½ = 5730 yil** bilan yemiriladi. Qolgan miqdorni oʻlchash taxminan **50 000 yilgacha** boʻlgan yogʻoch, suyak va matoning yoshini aniqlaydi.'],
    ['Yarim yemirilish davrlarini sanash', 'n ta yarim yemirilish davridan keyin qolgan ulush **(½)ⁿ**, demak yosh **t = n T½**. Toza ikkiga boʻlinmaydigan ulushlar uchun n = log₂(1 / ulush).'],
    ['Togʻ jinslarining yoshi', 'Togʻ jinslarining yoshi **kaliy-40** va **uran-238** kabi uzoq yashovchi izotoplar bilan, qolgan ona yadroni u hosil qilgan hosila bilan solishtirib aniqlanadi. Eng qadimgi jinslar va meteoritlardagi uran Yerga taxminan **4.5 milliard yil** yosh beradi.'],
  ],
  f: [{ n: 'Yarim yemirilish davrlaridan yosh', v: ['namunaning yoshi', 'oʻtgan yarim yemirilish davrlari soni', 'izotopning yarim yemirilish davri'], note: 'Qolgan ulush = (½)ⁿ. Istalgan ulush uchun n = log₂(1 / ulush). Uglerod-14: T½ = 5730 yil.' }],
  cap: 'Har safar bitta yarim yemirilish davri oldinga yuring: qolgan yadrolar soni har qadamda ikki baravar kamayadi. Qolgan ulushni oʻqish nechta qadam oʻtganini aytib beradi.',
  w: { t: 'Qadimgi suyakning yoshini aniqlash', s: ['Suyakda tirik suyakdagi uglerod-14 ning 25% i bor', '25% = (½)², demak n = 2 ta yarim yemirilish davri', 't = n T½ = 2 × 5730', 't = 11 460 yil'] },
  obj: ['Radioaktiv yemirilishdan soat sifatida qanday foydalanish mumkinligini tushuntirish', 'Namunalar yoshini aniqlash uchun t = n T½ va qolgan ulushlardan foydalanish', 'Oʻlchanayotgan yosh uchun mos izotopni tanlash'],
  rw: 'Radiouglerod usuli Oʻlik dengiz qoʻlyozmalari 2000 yildan qadimiyroq ekanini koʻrsatdi, mayda sirkon kristallarini uran–qoʻrgʻoshin usulida tekshirish esa 4.4 milliard yillik Yer poʻsti boʻlaklarini topdi.',
  r: ['Yemirilish tezligiga harorat yoki kimyo taʼsir qilmaydi: ishonchli soat.', 'Uglerod-14: T½ = 5730 yil; bir paytlar tirik boʻlgan narsalar uchun taxminan 50 000 yilgacha.', 'Qolgan ulush = (½)ⁿ; yosh t = n T½.', 'Uzoq yashovchi izotoplar (K-40, U-238) togʻ jinslarining yoshini aniqlaydi.'],
  hk: '1991 yilda sayyohlar Alp togʻlarida muzlagan jasadni topdi. Bu yaqinda boʻlgan alpinistlik baxtsiz hodisasimidi? Bir necha milligramm suyak va oʻt masalani hal qildi: odam 5000 yildan koʻproq vaqt oldin vafot etgan edi.',
  tz: 'Keyingi safar: yorugʻlik tezligiga yaqin vaqt va fazo bilan nima sodir boʻladi.',
  q: datQs.uz,
};

export const NEW_ADV_6 = [
  { unitId: 'advanced-u5', lesson: aNuclearPower, uz: aNuclearPowerUz, title: 'Atom energetikasi', tagline: 'Boʻlingan atomlarni elektrga aylantirish', prediction: { en: 'Do you think a nuclear power station could explode like a nuclear bomb if something went wrong?', uz: 'Sizningcha, biror narsa notoʻgʻri ketsa, atom elektr stansiyasi yadro bombasi kabi portlashi mumkinmi?' } },
  { unitId: 'advanced-u5', lesson: aDating, uz: aDatingUz, title: 'Radioaktiv usulda yosh aniqlash', tagline: 'Suyaklar, yogʻoch va togʻ jinslari uchun yadro soatlari', prediction: { en: 'After 5730 years, half of the carbon-14 in a bone has decayed. How much do you think is left after another 5730 years?', uz: '5730 yildan keyin suyakdagi uglerod-14 ning yarmi yemirildi. Sizningcha, yana 5730 yildan keyin qanchasi qoladi?' } },
];
