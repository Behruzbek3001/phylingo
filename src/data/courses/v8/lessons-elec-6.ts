import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 6 (unit “Magnetism and Induction”): solenoids and electromagnets, electric motors, Lenz’s law. */

// ─────────────────────────────── Solenoids and Electromagnets ───────────────────────────────

const solQs = bank('e-solenoids', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the magnetic field inside a long current-carrying coil (a solenoid) look like?', o: ['Strong, uniform and parallel to the axis — like the field of a bar magnet inside', 'Zero everywhere inside', 'Circles round each turn only, cancelling out', 'Strongest at the ends and zero in the middle'], e: 'The fields of all the turns add up inside, giving a strong, nearly uniform field; outside it resembles a bar magnet’s field.', h: 'Like a bar magnet.' },
    uz: { p: 'Tok oʻtayotgan uzun gʻaltak (solenoid) ichidagi magnit maydon qanday koʻrinadi?', o: ['Kuchli, bir jinsli va oʻqqa parallel — ichkarida polosali magnit maydoniga oʻxshaydi', 'Ichkarida hamma joyda nol', 'Faqat har bir oʻram atrofida aylanalar, bir-birini yoʻqotadi', 'Uchlarda eng kuchli va oʻrtada nol'], e: 'Barcha oʻramlarning maydonlari ichkarida qoʻshilib, kuchli, deyarli bir jinsli maydon beradi; tashqarida u polosali magnit maydoniga oʻxshaydi.', h: 'Polosali magnit kabi.' },
  },
  // 2
  {
    t: 'num', a: 5.03e-3, u: 'T', d: 2, tol: 0.02,
    en: { p: 'A solenoid has 2000 turns per metre and carries 2.0 A. What is the field inside it? (B = μ₀ n I, μ₀ = 4π × 10⁻⁷ T m/A)', s: ['B = μ₀ n I', '= 4π × 10⁻⁷ × 2000 × 2.0', '≈ 5.03 × 10⁻³ T'], e: 'About 5 millitesla — around a hundred times the Earth’s field.', h: 'Multiply μ₀, n and I.' },
    uz: { p: 'Solenoidda metrga 2000 oʻram bor va undan 2.0 A oqadi. Uning ichidagi maydon qancha? (B = μ₀ n I, μ₀ = 4π × 10⁻⁷ T m/A)', s: ['B = μ₀ n I', '= 4π × 10⁻⁷ × 2000 × 2.0', '≈ 5.03 × 10⁻³ T'], e: 'Taxminan 5 millitesla — Yer maydonidan taxminan yuz baravar kuchli.', h: 'μ₀, n va I ni koʻpaytiring.' },
  },
  // 3
  {
    t: 'num', a: 2000, u: 'turns/m', d: 1,
    en: { p: 'A coil has 500 turns wound evenly along 0.25 m. How many turns per metre is that?', s: ['n = N / L', '= 500 / 0.25', '= 2000 turns/m'], e: 'The field depends on the turns per metre, not just the total number.', h: 'Turns ÷ length.' },
    uz: { u: 'oʻram/m', p: 'Gʻaltakda 0.25 m boʻylab bir tekis oʻralgan 500 oʻram bor. Bu metrga necha oʻram?', s: ['n = N / L', '= 500 / 0.25', '= 2000 oʻram/m'], e: 'Maydon faqat umumiy soniga emas, metrdagi oʻramlar soniga bogʻliq.', h: 'Oʻramlar ÷ uzunlik.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Doubling the current in a solenoid doubles the magnetic field inside it.', e: 'True. B = μ₀nI, so B is proportional to I.', h: 'B ∝ I.' },
    uz: { p: 'Solenoiddagi tokni ikki baravar oshirish uning ichidagi magnit maydonni ikki baravar oshiradi.', e: 'Toʻgʻri. B = μ₀nI, demak B I ga proporsional.', h: 'B ∝ I.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each change to an electromagnet with its effect.', pairs: [['More current', 'stronger field, in proportion'], ['More turns per metre', 'stronger field, because n increases'], ['An iron core', 'much stronger field'], ['Reversing the current', 'the poles swap ends']], e: 'B = μ₀nI for an air core; iron multiplies the field hundreds or thousands of times.', h: 'Think of B = μ₀nI and the core.' },
    uz: { p: 'Elektromagnitdagi har bir oʻzgarishni uning taʼsiri bilan moslang.', pairs: [['Koʻproq tok', 'proporsional kuchliroq maydon'], ['Metrga koʻproq oʻram', 'kuchliroq maydon, chunki n ortadi'], ['Temir oʻzak', 'ancha kuchliroq maydon'], ['Tokni teskari yoʻnaltirish', 'qutblar oʻrin almashadi']], e: 'Havo oʻzak uchun B = μ₀nI; temir maydonni yuzlab yoki minglab baravar oshiradi.', h: 'B = μ₀nI va oʻzakni oʻylang.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does putting a soft iron core inside a solenoid make a much stronger magnet?', o: ['The iron becomes magnetised by the coil’s field, and its own aligned domains add a much stronger field', 'Iron conducts the current better', 'Iron makes the current bigger', 'Iron removes the Earth’s field'], e: 'The magnetic domains in the iron line up with the field, adding their own magnetism. “Soft” iron loses this magnetism as soon as the current stops.', h: 'The iron is magnetised too.' },
    uz: { p: 'Nima uchun solenoid ichiga yumshoq temir oʻzak qoʻyish ancha kuchli magnit hosil qiladi?', o: ['Temir gʻaltak maydoni bilan magnitlanadi va uning tartiblangan domenlari ancha kuchli maydon qoʻshadi', 'Temir tokni yaxshiroq oʻtkazadi', 'Temir tokni kattalashtiradi', 'Temir Yer maydonini yoʻqotadi'], e: 'Temirdagi magnit domenlari maydon boʻylab tartiblanib, oʻz magnitligini qoʻshadi. “Yumshoq” temir tok toʻxtashi bilanoq bu magnitlikni yoʻqotadi.', h: 'Temir ham magnitlanadi.' },
  },
  // 7
  {
    t: 'num', a: 6.28e-3, u: 'T', d: 2, tol: 0.02,
    en: { p: 'A solenoid with 1000 turns per metre carries 5.0 A. What field does it produce? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['B = μ₀ n I', '= 4π × 10⁻⁷ × 1000 × 5.0', '≈ 6.28 × 10⁻³ T'], e: 'Half the turns but more than double the current gives a slightly stronger field.', h: 'B = μ₀nI.' },
    uz: { p: 'Metrga 1000 oʻramli solenoiddan 5.0 A oqadi. U qanday maydon hosil qiladi? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['B = μ₀ n I', '= 4π × 10⁻⁷ × 1000 × 5.0', '≈ 6.28 × 10⁻³ T'], e: 'Yarim oʻram, lekin ikki baravardan koʻp tok biroz kuchliroq maydon beradi.', h: 'B = μ₀nI.' },
  },
  // 8
  {
    t: 'num', a: 1.99, u: 'A', d: 3, tol: 0.02,
    en: { p: 'What current is needed in a solenoid with 4000 turns per metre to make a field of 0.010 T? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['I = B / (μ₀ n)', '= 0.010 / (4π × 10⁻⁷ × 4000)', '≈ 1.99 A'], e: 'About 2 A — easily supplied by a lab power pack.', h: 'Rearrange B = μ₀nI.' },
    uz: { p: '0.010 T maydon hosil qilish uchun metrga 4000 oʻramli solenoidda qanday tok kerak? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['I = B / (μ₀ n)', '= 0.010 / (4π × 10⁻⁷ × 4000)', '≈ 1.99 A'], e: 'Taxminan 2 A — laboratoriya manbaidan osongina beriladi.', h: 'B = μ₀nI ni ifodalang.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do you find which end of a solenoid is the north pole?', o: ['Grip the coil with your right hand, fingers curling the way the conventional current flows; your thumb points to the north end', 'The end nearest the battery is always north', 'The left end is always north', 'It depends only on the length of the coil'], e: 'This is the right-hand grip rule. Reversing the current swaps the poles.', h: 'Right-hand grip rule.' },
    uz: { p: 'Solenoidning qaysi uchi shimoliy qutb ekanini qanday topasiz?', o: ['Gʻaltakni oʻng qoʻlingiz bilan ushlang, barmoqlar shartli tok oqadigan tomonga egilsin; bosh barmogʻingiz shimoliy uchini koʻrsatadi', 'Batareyaga eng yaqin uchi doim shimoliy', 'Chap uchi doim shimoliy', 'Bu faqat gʻaltak uzunligiga bogʻliq'], e: 'Bu oʻng qoʻl qoidasi. Tokni teskari yoʻnaltirish qutblarni almashtiradi.', h: 'Oʻng qoʻl qoidasi.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes a scrapyard electromagnet. Which line is wrong?', lines: ['A coil with a soft iron core is switched on to lift cars', 'The current magnetises the iron core strongly', 'A steel core is best, because it stays magnetised after switching off', 'Switching off the current releases the load'], e: 'A STEEL core would stay magnetised, so the load would not drop. Soft iron is used because it loses its magnetism when the current stops.', h: 'The load must be released.' },
    uz: { p: 'Oʻquvchi metallolom maydonidagi elektromagnitni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Mashinalarni koʻtarish uchun yumshoq temir oʻzakli gʻaltak yoqiladi', 'Tok temir oʻzakni kuchli magnitlaydi', 'Poʻlat oʻzak eng yaxshi, chunki u oʻchirilgandan keyin ham magnitlangan qoladi', 'Tokni oʻchirish yukni qoʻyib yuboradi'], e: 'POʻLAT oʻzak magnitlangan holda qolardi, shuning uchun yuk tushmasdi. Yumshoq temir ishlatiladi, chunki u tok toʻxtaganda magnitligini yoʻqotadi.', h: 'Yuk qoʻyib yuborilishi kerak.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of an electric relay switching on a large motor in order.', items: ['A small current flows through the relay coil', 'The coil and its iron core become an electromagnet', 'The electromagnet attracts an iron armature', 'The armature pushes two contacts together', 'The separate high-current motor circuit is completed'], e: 'A relay lets a small, safe current control a large or dangerous one.', h: 'Coil, magnet, armature, contacts, motor.' },
    uz: { p: 'Elektr rele katta motorni yoqishi bosqichlarini tartiblang.', items: ['Rele gʻaltagidan kichik tok oqadi', 'Gʻaltak va uning temir oʻzagi elektromagnitga aylanadi', 'Elektromagnit temir yakorni tortadi', 'Yakor ikki kontaktni bir-biriga bosadi', 'Alohida katta tokli motor zanjiri tutashadi'], e: 'Rele kichik, xavfsiz tokka katta yoki xavfli tokni boshqarish imkonini beradi.', h: 'Gʻaltak, magnit, yakor, kontaktlar, motor.' },
  },
  // 12
  {
    t: 'fill', a: 3, u: 'mT', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A solenoid gives 1.0 mT with 0.50 A. With 1.5 A it gives ___ mT.', e: 'B ∝ I: three times the current gives three times the field, 3 mT.', h: 'B ∝ I.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Solenoid 0.50 A da 1.0 mT beradi. 1.5 A da u ___ mT beradi.', e: 'B ∝ I: uch baravar tok uch baravar maydon beradi, 3 mT.', h: 'B ∝ I.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the field outside a long solenoid much weaker than inside?', o: ['Outside, the field lines spread out over a huge space; inside, they are concentrated and the turns’ fields reinforce each other', 'There is no current outside', 'The insulation blocks the field', 'Magnetic fields cannot exist in air'], e: 'Field lines are crowded together inside the coil and spread apart outside, so the field strength falls off sharply.', h: 'Crowded lines inside, spread out outside.' },
    uz: { p: 'Nima uchun uzun solenoid tashqarisidagi maydon ichidagidan ancha kuchsiz?', o: ['Tashqarida maydon chiziqlari ulkan fazoga yoyiladi; ichkarida ular zichlashgan va oʻramlar maydonlari bir-birini kuchaytiradi', 'Tashqarida tok yoʻq', 'Izolyatsiya maydonni toʻsadi', 'Havoda magnit maydonlar boʻla olmaydi'], e: 'Maydon chiziqlari gʻaltak ichida zich, tashqarida esa siyrak, shuning uchun maydon kuchlanganligi keskin kamayadi.', h: 'Ichkarida zich, tashqarida yoyilgan chiziqlar.' },
  },
  // 14
  {
    t: 'num', a: 119, u: 'A', d: 3, tol: 0.02,
    en: { p: 'An MRI scanner needs a field of 1.5 T from a coil with 10 000 turns per metre. What current is needed? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['I = B / (μ₀ n)', '= 1.5 / (4π × 10⁻⁷ × 10 000)', '≈ 119 A'], e: 'Such large currents would overheat copper, so MRI magnets use superconducting coils cooled by liquid helium.', h: 'Rearrange B = μ₀nI.' },
    uz: { p: 'MRT skaneriga metrga 10 000 oʻramli gʻaltakdan 1.5 T maydon kerak. Qanday tok kerak? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['I = B / (μ₀ n)', '= 1.5 / (4π × 10⁻⁷ × 10 000)', '≈ 119 A'], e: 'Bunday katta toklar misni qizdirib yuborardi, shuning uchun MRT magnitlari suyuq geliy bilan sovutiladigan oʻta oʻtkazuvchan gʻaltaklardan foydalanadi.', h: 'B = μ₀nI ni ifodalang.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Making a solenoid longer while keeping the same number of turns and current makes the field inside stronger.', e: 'False. Spreading the same turns over a longer length reduces n (turns per metre), so B = μ₀nI falls.', h: 'What happens to n?' },
    uz: { p: 'Bir xil oʻramlar soni va tokni saqlagan holda solenoidni uzaytirish ichidagi maydonni kuchliroq qiladi.', e: 'Notoʻgʻri. Bir xil oʻramlarni uzunroq masofaga yoyish n ni (metrdagi oʻramlar) kamaytiradi, shuning uchun B = μ₀nI kamayadi.', h: 'n ga nima boʻladi?' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What advantage does an electromagnet have over a permanent magnet?', o: ['It can be switched on and off, and its strength can be controlled by the current', 'It never needs electricity', 'It is always stronger', 'It works without a coil'], e: 'This is why electromagnets are used in relays, locks, cranes, speakers and MRI scanners.', h: 'Control.' },
    uz: { p: 'Elektromagnit doimiy magnitga nisbatan qanday afzallikka ega?', o: ['Uni yoqib-oʻchirish mumkin va uning kuchini tok bilan boshqarish mumkin', 'Unga hech qachon elektr kerak emas', 'U doim kuchliroq', 'U gʻaltaksiz ishlaydi'], e: 'Shuning uchun elektromagnitlar relelar, qulflar, kranlar, karnaylar va MRT skanerlarida ishlatiladi.', h: 'Boshqaruv.' },
  },
  // 17
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'A solenoid’s turns per metre are doubled and its current is doubled. By what factor does the field change?', s: ['B ∝ n I', 'Factor = 2 × 2', '= 4'], e: 'Both changes multiply the field.', h: 'B = μ₀nI.' },
    uz: { p: 'Solenoidning metrdagi oʻramlari ikki baravar oshiriladi va toki ikki baravar oshiriladi. Maydon necha baravar oʻzgaradi?', s: ['B ∝ n I', 'Koʻpaytuvchi = 2 × 2', '= 4'], e: 'Ikkala oʻzgarish ham maydonni koʻpaytiradi.', h: 'B = μ₀nI.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A loudspeaker contains a coil attached to a paper cone, sitting near a permanent magnet. What makes the cone vibrate?', o: ['The alternating current in the coil makes it an electromagnet whose poles keep reversing, so it is pushed and pulled by the permanent magnet', 'The magnet heats the cone', 'Sound waves from the wires push the cone', 'The current makes the paper conduct'], e: 'The coil moves back and forth in time with the signal, and the cone turns that motion into sound waves.', h: 'A reversing electromagnet near a magnet.' },
    uz: { p: 'Karnay doimiy magnit yonida joylashgan qogʻoz konusga biriktirilgan gʻaltakka ega. Konusni nima tebratadi?', o: ['Gʻaltakdagi oʻzgaruvchan tok uni qutblari doim almashadigan elektromagnitga aylantiradi, shuning uchun doimiy magnit uni itaradi va tortadi', 'Magnit konusni isitadi', 'Simlardan chiqqan tovush toʻlqinlari konusni itaradi', 'Tok qogʻozni oʻtkazuvchan qiladi'], e: 'Gʻaltak signal bilan hamohang oldinga-orqaga harakatlanadi, konus esa bu harakatni tovush toʻlqinlariga aylantiradi.', h: 'Magnit yonidagi qutblari almashadigan elektromagnit.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A solenoid carrying a current behaves like a bar magnet with a north and a south pole.', e: 'True. Its external field has the same shape as a bar magnet’s.', h: 'Same field shape.' },
    uz: { p: 'Tok oʻtayotgan solenoid shimoliy va janubiy qutbli polosali magnit kabi ishlaydi.', e: 'Toʻgʻri. Uning tashqi maydoni polosali magnitniki bilan bir xil shaklda.', h: 'Bir xil maydon shakli.' },
  },
  // 20
  {
    t: 'num', a: 7.5, u: 'mT', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a magnetic field sensor in the middle of a solenoid reads 2.5 mT when the current is 1.0 A. If B is proportional to I, what should it read at 3.0 A?', s: ['B ∝ I', 'B = 2.5 × 3.0 / 1.0', '= 7.5 mT'], e: 'Plotting B against I for several currents should give a straight line through the origin.', h: 'Scale by the current.' },
    uz: { p: 'Amaliy: solenoid oʻrtasidagi magnit maydon sensori tok 1.0 A boʻlganda 2.5 mT koʻrsatadi. Agar B I ga proporsional boʻlsa, 3.0 A da u qancha koʻrsatishi kerak?', s: ['B ∝ I', 'B = 2.5 × 3.0 / 1.0', '= 7.5 mT'], e: 'Bir nechta tok uchun B ning I ga bogʻliqlik grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq berishi kerak.', h: 'Tok boʻyicha masshtablang.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should the field sensor be kept at the same place in the middle of the solenoid for every reading?', o: ['The field is uniform in the middle but weaker near the ends, so moving the sensor would change the readings', 'The sensor only works in the middle', 'The current is larger in the middle', 'To keep the sensor warm'], e: 'Keeping the position fixed means only the current changes between readings — a fair test.', h: 'Change only one variable.' },
    uz: { p: 'Amaliy: nima uchun maydon sensori har bir oʻlchashda solenoid oʻrtasidagi bir joyda saqlanishi kerak?', o: ['Maydon oʻrtada bir jinsli, lekin uchlar yaqinida kuchsizroq, shuning uchun sensorni siljitish koʻrsatkichlarni oʻzgartiradi', 'Sensor faqat oʻrtada ishlaydi', 'Oʻrtada tok kattaroq', 'Sensorni iliq saqlash uchun'], e: 'Joyni oʻzgarmas saqlash oʻlchashlar orasida faqat tok oʻzgarishini bildiradi — adolatli sinov.', h: 'Faqat bitta oʻzgaruvchini oʻzgartiring.' },
  },
  // 22
  {
    t: 'num', a: 0.5, u: 'm', d: 2,
    en: { p: 'A coil of 1000 turns has 2000 turns per metre. How long is it?', s: ['L = N / n', '= 1000 / 2000', '= 0.5 m'], e: 'Turns per metre times length gives the total number of turns.', h: 'L = N / n.' },
    uz: { p: '1000 oʻramli gʻaltakda metrga 2000 oʻram bor. U qancha uzun?', s: ['L = N / n', '= 1000 / 2000', '= 0.5 m'], e: 'Metrdagi oʻramlar soni uzunlikka koʻpaytirilsa, umumiy oʻramlar sonini beradi.', h: 'L = N / n.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An electric door lock uses a solenoid. What happens when the current is switched on?', o: ['The solenoid pulls an iron bolt into the coil, unlocking the door', 'The door glows', 'The bolt is heated and melts', 'The door is magnetised permanently'], e: 'A solenoid pulls a soft iron plunger into its centre — a simple way to turn a current into a push or pull.', h: 'The coil pulls iron in.' },
    uz: { p: 'Elektr eshik qulfi solenoiddan foydalanadi. Tok yoqilganda nima sodir boʻladi?', o: ['Solenoid temir zulfinni gʻaltak ichiga tortib, eshikni ochadi', 'Eshik yorishadi', 'Zulfin qizib eriydi', 'Eshik doimiy magnitlanadi'], e: 'Solenoid yumshoq temir plunjerni oʻz markaziga tortadi — tokni itarish yoki tortishga aylantirishning oddiy usuli.', h: 'Gʻaltak temirni ichiga tortadi.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Reversing the current in a solenoid reverses its north and south poles.', e: 'True. The field direction follows the current direction (right-hand grip rule).', h: 'Field follows current.' },
    uz: { p: 'Solenoiddagi tokni teskari yoʻnaltirish uning shimoliy va janubiy qutblarini almashtiradi.', e: 'Toʻgʻri. Maydon yoʻnalishi tok yoʻnalishiga ergashadi (oʻng qoʻl qoidasi).', h: 'Maydon tokka ergashadi.' },
  },
  // 25
  {
    t: 'num', a: 2.51e-3, u: 'T', d: 3, tol: 0.02,
    en: { p: 'A coil of 250 turns, 0.125 m long, carries 1.0 A. What is the field inside? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['n = 250 / 0.125 = 2000 turns/m', 'B = μ₀ n I = 4π × 10⁻⁷ × 2000 × 1.0', '≈ 2.51 × 10⁻³ T'], e: 'Always work out turns per metre first.', h: 'Find n first.' },
    uz: { p: '250 oʻramli, 0.125 m uzunlikdagi gʻaltakdan 1.0 A oqadi. Ichidagi maydon qancha? (μ₀ = 4π × 10⁻⁷ T m/A)', s: ['n = 250 / 0.125 = 2000 oʻram/m', 'B = μ₀ n I = 4π × 10⁻⁷ × 2000 × 1.0', '≈ 2.51 × 10⁻³ T'], e: 'Doim avval metrdagi oʻramlar sonini hisoblang.', h: 'Avval n ni toping.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which material makes the best core for an electromagnet that must switch off cleanly?', o: ['Soft iron', 'Steel', 'Copper', 'Plastic'], e: 'Soft iron magnetises strongly but loses its magnetism as soon as the current stops. Copper and plastic are not magnetic; steel stays magnetised.', h: 'Strongly magnetic, but not permanently.' },
    uz: { p: 'Toza oʻchishi kerak boʻlgan elektromagnit uchun qaysi material eng yaxshi oʻzak?', o: ['Yumshoq temir', 'Poʻlat', 'Mis', 'Plastik'], e: 'Yumshoq temir kuchli magnitlanadi, lekin tok toʻxtashi bilanoq magnitligini yoʻqotadi. Mis va plastik magnitli emas; poʻlat magnitlangan holda qoladi.', h: 'Kuchli magnitli, lekin doimiy emas.' },
  },
]);

export const eSolenoids: Lesson = {
  id: 'e-solenoids',
  title: 'Solenoids and Electromagnets',
  tagline: 'Coils that become switchable magnets',
  level: 2,
  hook: 'A scrapyard crane lifts a whole car with a magnet, then drops it with the flick of a switch. No permanent magnet could do that. How do you build a magnet you can turn off?',
  teaser: 'Next time: how magnets and currents make motors spin.',
  concepts: [
    { heading: 'The solenoid', body: 'A long coil of wire carrying a current is a **solenoid**. The fields of its turns add up to give a strong, **uniform field inside**, along the axis, and a field like a **bar magnet’s** outside.' },
    { heading: 'Field strength', body: 'Inside a long air-cored solenoid **B = μ₀ n I**, where **n** is the number of turns per metre and **μ₀ = 4π × 10⁻⁷ T m/A**. More current or more turns per metre give a stronger field. The **right-hand grip rule** gives the north end.' },
    { heading: 'Electromagnets', body: 'A **soft iron core** is magnetised by the coil and multiplies the field enormously, but loses its magnetism when the current stops. That makes an **electromagnet** you can switch on, off and control.' },
    { heading: 'Uses', body: 'Electromagnets lift scrap, power **relays** (small currents switching large ones), **door locks**, **loudspeakers** and the huge superconducting coils of **MRI scanners**.' },
  ],
  formulas: [
    {
      name: 'Field inside a long solenoid',
      expr: 'B = μ₀ n I',
      vars: [
        { sym: 'B', meaning: 'magnetic flux density inside', unit: 'T' },
        { sym: 'μ₀', meaning: 'permeability of free space, 4π × 10⁻⁷ T m/A', unit: 'T m/A' },
        { sym: 'n', meaning: 'number of turns per metre', unit: 'm⁻¹' },
        { sym: 'I', meaning: 'current', unit: 'A' },
      ],
      note: 'n = N / L. An iron core greatly increases B.',
    },
  ],
  visual: { kind: 'magnetic-field', caption: 'Magnetic field lines around currents and magnets. Inside a coil, the lines of all the turns crowd together into a strong, uniform field.' },
  worked: {
    title: 'Field in a lab solenoid',
    steps: ['500 turns along 0.25 m: n = 2000 turns/m', 'I = 2.0 A', 'B = 4π × 10⁻⁷ × 2000 × 2.0 ≈ 5.0 × 10⁻³ T', 'Add a soft iron core and the field becomes hundreds of times stronger'],
  },
  objectives: ['Describe the magnetic field of a solenoid', 'Use B = μ₀nI and the right-hand grip rule', 'Explain how electromagnets work and why soft iron cores are used'],
  realWorld: 'Hospital MRI scanners use solenoids of superconducting wire carrying hundreds of amps to make fields of 1.5–3 T, tens of thousands of times stronger than the Earth’s.',
  questions: solQs.questions,
  review: ['A solenoid has a strong, uniform field inside, like a bar magnet.', 'B = μ₀nI.', 'Soft iron cores make strong, switchable electromagnets.', 'Uses: relays, cranes, locks, speakers, MRI.'],
};

export const eSolenoidsUz: LessonPack = {
  c: [
    ['Solenoid', 'Tok oʻtayotgan uzun sim gʻaltak — **solenoid**. Uning oʻramlari maydonlari qoʻshilib, oʻq boʻylab kuchli, **ichkarida bir jinsli maydon** va tashqarida **polosali magnitnikiga** oʻxshash maydon beradi.'],
    ['Maydon kuchi', 'Uzun havo oʻzakli solenoid ichida **B = μ₀ n I**, bunda **n** — metrdagi oʻramlar soni va **μ₀ = 4π × 10⁻⁷ T m/A**. Koʻproq tok yoki metrga koʻproq oʻram kuchliroq maydon beradi. **Oʻng qoʻl qoidasi** shimoliy uchni beradi.'],
    ['Elektromagnitlar', '**Yumshoq temir oʻzak** gʻaltak bilan magnitlanadi va maydonni ulkan darajada oshiradi, lekin tok toʻxtaganda magnitligini yoʻqotadi. Bu yoqib-oʻchirish va boshqarish mumkin boʻlgan **elektromagnit** yaratadi.'],
    ['Qoʻllanilishi', 'Elektromagnitlar metallolomni koʻtaradi, **relelarni** (katta toklarni almashtiradigan kichik toklar), **eshik qulflarini**, **karnaylarni** va **MRT skanerlarining** ulkan oʻta oʻtkazuvchan gʻaltaklarini ishlatadi.'],
  ],
  f: [{ n: 'Uzun solenoid ichidagi maydon', v: ['ichkaridagi magnit induksiya', 'boʻsh fazoning magnit singdiruvchanligi, 4π × 10⁻⁷ T m/A', 'metrdagi oʻramlar soni', 'tok'], note: 'n = N / L. Temir oʻzak B ni sezilarli oshiradi.' }],
  cap: 'Toklar va magnitlar atrofidagi magnit maydon chiziqlari. Gʻaltak ichida barcha oʻramlarning chiziqlari kuchli, bir jinsli maydonga zichlashadi.',
  w: { t: 'Laboratoriya solenoididagi maydon', s: ['0.25 m boʻylab 500 oʻram: n = 2000 oʻram/m', 'I = 2.0 A', 'B = 4π × 10⁻⁷ × 2000 × 2.0 ≈ 5.0 × 10⁻³ T', 'Yumshoq temir oʻzak qoʻshing — maydon yuzlab baravar kuchliroq boʻladi'] },
  obj: ['Solenoidning magnit maydonini tavsiflash', 'B = μ₀nI va oʻng qoʻl qoidasidan foydalanish', 'Elektromagnitlar qanday ishlashini va nima uchun yumshoq temir oʻzaklar ishlatilishini tushuntirish'],
  rw: 'Kasalxonalardagi MRT skanerlari Yernikidan oʻn minglab baravar kuchli 1.5–3 T maydon hosil qilish uchun yuzlab amper tok oʻtkazadigan oʻta oʻtkazuvchan sim solenoidlaridan foydalanadi.',
  r: ['Solenoid ichida polosali magnit kabi kuchli, bir jinsli maydon bor.', 'B = μ₀nI.', 'Yumshoq temir oʻzaklar kuchli, oʻchiriladigan elektromagnitlar yaratadi.', 'Qoʻllanilishi: relelar, kranlar, qulflar, karnaylar, MRT.'],
  hk: 'Metallolom krani butun mashinani magnit bilan koʻtaradi, soʻng kalitni bosish bilan tashlab yuboradi. Hech qanday doimiy magnit buni qila olmaydi. Oʻchirib qoʻyish mumkin boʻlgan magnitni qanday yasash mumkin?',
  tz: 'Keyingi safar: magnitlar va toklar motorlarni qanday aylantiradi.',
  q: solQs.uz,
};

// ─────────────────────────────── Electric Motors ───────────────────────────────

const motQs = bank('e-motors', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What makes the coil of an electric motor turn?', o: ['A current-carrying wire in a magnetic field feels a force (the motor effect)', 'The magnets repel the battery', 'Heat from the current pushes the coil', 'The coil is attracted to the brushes'], e: 'Forces on opposite sides of the coil act in opposite directions, producing a turning effect.', h: 'The motor effect.' },
    uz: { p: 'Elektr motorining gʻaltagini nima aylantiradi?', o: ['Magnit maydondagi tok oʻtayotgan simga kuch taʼsir qiladi (motor effekti)', 'Magnitlar batareyani itaradi', 'Tokdan chiqqan issiqlik gʻaltakni itaradi', 'Gʻaltak choʻtkalarga tortiladi'], e: 'Gʻaltakning qarama-qarshi tomonlariga taʼsir qiluvchi kuchlar qarama-qarshi yoʻnalishda boʻlib, aylantiruvchi taʼsir hosil qiladi.', h: 'Motor effekti.' },
  },
  // 2
  {
    t: 'num', a: 0.03, u: 'N', d: 2,
    en: { p: 'One side of a motor coil is 0.050 m long, carries 3.0 A and lies at right angles to a 0.20 T field. What force acts on it?', s: ['F = B I L', '= 0.20 × 3.0 × 0.050', '= 0.03 N'], e: 'A small force on a single wire — real motors use many turns to multiply it.', h: 'F = BIL.' },
    uz: { p: 'Motor gʻaltagining bir tomoni 0.050 m uzun, 3.0 A tok oʻtkazadi va 0.20 T maydonga perpendikulyar joylashgan. Unga qanday kuch taʼsir qiladi?', s: ['F = B I L', '= 0.20 × 3.0 × 0.050', '= 0.03 N'], e: 'Bitta simga kichik kuch — haqiqiy motorlar uni koʻpaytirish uchun koʻp oʻramlardan foydalanadi.', h: 'F = BIL.' },
  },
  // 3
  {
    t: 'num', a: 1.5, u: 'N', d: 2,
    en: { p: 'The coil has 50 turns. What is the total force on that side of the coil?', s: ['F_total = N × F', '= 50 × 0.03', '= 1.5 N'], e: 'Each turn adds its own force, so more turns give a stronger motor.', h: 'Multiply by the number of turns.' },
    uz: { p: 'Gʻaltakda 50 oʻram bor. Gʻaltakning oʻsha tomoniga taʼsir qiluvchi umumiy kuch qancha?', s: ['F_umumiy = N × F', '= 50 × 0.03', '= 1.5 N'], e: 'Har bir oʻram oʻz kuchini qoʻshadi, shuning uchun koʻproq oʻram kuchliroq motor beradi.', h: 'Oʻramlar soniga koʻpaytiring.' },
  },
  // 4
  {
    t: 'num', a: 0.06, u: 'N m', d: 3,
    en: { p: 'The coil (50 turns, 0.050 m × 0.040 m) carries 3.0 A in a 0.20 T field, with its plane parallel to the field. What is the torque? (τ = B I A N)', s: ['A = 0.050 × 0.040 = 0.0020 m²', 'τ = B I A N = 0.20 × 3.0 × 0.0020 × 50', '= 0.06 N m'], e: 'The torque is greatest when the plane of the coil is parallel to the field and zero when it is at right angles.', h: 'Find the area first.' },
    uz: { p: 'Gʻaltak (50 oʻram, 0.050 m × 0.040 m) 0.20 T maydonda 3.0 A tok oʻtkazadi, tekisligi maydonga parallel. Aylantiruvchi moment qancha? (τ = B I A N)', s: ['A = 0.050 × 0.040 = 0.0020 m²', 'τ = B I A N = 0.20 × 3.0 × 0.0020 × 50', '= 0.06 N m'], e: 'Moment gʻaltak tekisligi maydonga parallel boʻlganda eng katta va perpendikulyar boʻlganda nolga teng.', h: 'Avval yuzani toping.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the job of the split-ring commutator in a DC motor?', o: ['It reverses the current in the coil every half turn, so the coil keeps turning the same way', 'It increases the voltage', 'It holds the magnets in place', 'It stops the coil from overheating'], e: 'Without it, the forces would swing the coil back after each half turn and it would just rock back and forth.', h: 'Keeping the rotation going.' },
    uz: { p: 'Doimiy tok motoridagi kollektorning (boʻlingan halqa) vazifasi nima?', o: ['U har yarim aylanishda gʻaltakdagi tokni teskari yoʻnaltiradi, shuning uchun gʻaltak bir tomonga aylanishda davom etadi', 'U kuchlanishni oshiradi', 'U magnitlarni joyida ushlab turadi', 'U gʻaltakning qizib ketishini toʻxtatadi'], e: 'Usiz kuchlar har yarim aylanishdan keyin gʻaltakni orqaga burardi va u shunchaki oldinga-orqaga tebranardi.', h: 'Aylanishni davom ettirish.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Fleming’s left-hand rule gives the direction of the force on a current-carrying wire in a magnetic field.', e: 'True. First finger: field; second finger: current; thumb: motion (force).', h: 'Left hand for motors.' },
    uz: { p: 'Fleming chap qoʻl qoidasi magnit maydondagi tok oʻtayotgan simga taʼsir qiluvchi kuch yoʻnalishini beradi.', e: 'Toʻgʻri. Koʻrsatkich barmoq: maydon; oʻrta barmoq: tok; bosh barmoq: harakat (kuch).', h: 'Motorlar uchun chap qoʻl.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which change would NOT make a DC motor turn faster?', o: ['Reversing the connections to the battery', 'Increasing the current', 'Using a stronger magnet', 'Adding more turns to the coil'], e: 'Reversing the battery reverses the direction of rotation; it does not make the motor stronger.', h: 'Which change only alters the direction?' },
    uz: { p: 'Qaysi oʻzgarish doimiy tok motorini tezroq aylantirmaydi?', o: ['Batareyaga ulanishlarni teskari qilish', 'Tokni oshirish', 'Kuchliroq magnitdan foydalanish', 'Gʻaltakka koʻproq oʻram qoʻshish'], e: 'Batareyani teskari ulash aylanish yoʻnalishini oʻzgartiradi; u motorni kuchliroq qilmaydi.', h: 'Qaysi oʻzgarish faqat yoʻnalishni oʻzgartiradi?' },
  },
  // 8
  {
    t: 'num', a: 75, u: '%', d: 2,
    en: { p: 'A motor takes 24 W of electrical power and delivers 18 W of useful mechanical power. What is its efficiency?', s: ['Efficiency = useful output / input', '= 18 / 24 = 0.75', '= 75%'], e: 'The other 6 W heats the coil and is lost to friction in the bearings.', h: 'Output ÷ input.' },
    uz: { p: 'Motor 24 W elektr quvvati oladi va 18 W foydali mexanik quvvat beradi. Uning FIK i qancha?', s: ['FIK = foydali chiqish / kirish', '= 18 / 24 = 0.75', '= 75%'], e: 'Qolgan 6 W gʻaltakni isitadi va podshipniklardagi ishqalanishga yoʻqoladi.', h: 'Chiqish ÷ kirish.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a DC motor with its job.', pairs: [['Coil', 'carries the current and feels the forces'], ['Permanent magnets', 'provide the magnetic field'], ['Split-ring commutator', 'reverses the current every half turn'], ['Carbon brushes', 'press on the commutator to connect the turning coil to the supply']], e: 'Together they keep a steady torque in one direction.', h: 'Current, field, switching, connection.' },
    uz: { p: 'Doimiy tok motorining har bir qismini vazifasi bilan moslang.', pairs: [['Gʻaltak', 'tokni oʻtkazadi va kuchlarni sezadi'], ['Doimiy magnitlar', 'magnit maydonni taʼminlaydi'], ['Kollektor (boʻlingan halqa)', 'har yarim aylanishda tokni teskari yoʻnaltiradi'], ['Grafit choʻtkalar', 'aylanayotgan gʻaltakni manbaga ulash uchun kollektorga bosiladi']], e: 'Birgalikda ular bir yoʻnalishda barqaror moment saqlaydi.', h: 'Tok, maydon, almashtirish, ulanish.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains why a motor coil turns. Which line is wrong?', lines: ['Current flows one way along one side of the coil and back along the other', 'Each side is in the magnetic field, so each feels a force', 'Both forces point in the same direction, pushing the coil sideways', 'The forces make the coil rotate about its axle'], e: 'The currents in the two sides are opposite, so the forces are in OPPOSITE directions — that is what makes a turning effect rather than a sideways push.', h: 'Opposite currents, opposite forces.' },
    uz: { p: 'Oʻquvchi motor gʻaltagi nima uchun aylanishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Tok gʻaltakning bir tomoni boʻylab bir tomonga va ikkinchisi boʻylab orqaga oqadi', 'Har bir tomon magnit maydonda, shuning uchun har biri kuch sezadi', 'Ikkala kuch bir yoʻnalishga qaragan va gʻaltakni yonga itaradi', 'Kuchlar gʻaltakni oʻqi atrofida aylantiradi'], e: 'Ikki tomondagi toklar qarama-qarshi, shuning uchun kuchlar QARAMA-QARSHI yoʻnalishda — aynan shu yonga itarish emas, aylantiruvchi taʼsir hosil qiladi.', h: 'Qarama-qarshi toklar, qarama-qarshi kuchlar.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of one half turn of a DC motor in order.', items: ['Current flows through the coil from the brushes', 'Opposite forces act on the two sides of the coil', 'The coil turns until its plane is at right angles to the field', 'Its momentum carries it past that position', 'The commutator reverses the current, so the forces keep turning it the same way'], e: 'This repeats every half turn, giving continuous rotation.', h: 'Current, forces, turn, coast, reverse.' },
    uz: { p: 'Doimiy tok motorining bir yarim aylanishi bosqichlarini tartiblang.', items: ['Tok choʻtkalardan gʻaltak orqali oqadi', 'Gʻaltakning ikki tomoniga qarama-qarshi kuchlar taʼsir qiladi', 'Gʻaltak tekisligi maydonga perpendikulyar boʻlguncha buriladi', 'Uning inersiyasi uni bu holatdan oʻtkazib yuboradi', 'Kollektor tokni teskari yoʻnaltiradi, shuning uchun kuchlar uni bir tomonga aylantirishda davom etadi'], e: 'Bu har yarim aylanishda takrorlanib, uzluksiz aylanish beradi.', h: 'Tok, kuchlar, burilish, inersiya, teskari.' },
  },
  // 12
  {
    t: 'fill', a: 0.1, u: 'N', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A 0.10 m wire carrying 2.0 A at right angles to a 0.50 T field feels a force of ___ N.', e: 'F = BIL = 0.50 × 2.0 × 0.10 = 0.1 N.', h: 'F = BIL.' },
    uz: { p: 'Gapni toʻldiring.', sen: '0.50 T maydonga perpendikulyar, 2.0 A tok oʻtkazayotgan 0.10 m sim ___ N kuch sezadi.', e: 'F = BIL = 0.50 × 2.0 × 0.10 = 0.1 N.', h: 'F = BIL.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'When is the torque on a motor coil zero?', o: ['When the plane of the coil is at right angles to the field: the forces then pull straight outwards in line with each other', 'When the plane of the coil is parallel to the field', 'When the current is largest', 'Never'], e: 'At that point the forces have no turning arm. The coil coasts past it, and the commutator reverses the current.', h: 'Forces in line give no turning effect.' },
    uz: { p: 'Motor gʻaltagiga taʼsir qiluvchi moment qachon nolga teng?', o: ['Gʻaltak tekisligi maydonga perpendikulyar boʻlganda: shunda kuchlar bir chiziqda toʻgʻri tashqariga tortadi', 'Gʻaltak tekisligi maydonga parallel boʻlganda', 'Tok eng katta boʻlganda', 'Hech qachon'], e: 'Bu nuqtada kuchlarning aylantiruvchi yelkasi yoʻq. Gʻaltak inersiya bilan undan oʻtadi va kollektor tokni teskari yoʻnaltiradi.', h: 'Bir chiziqdagi kuchlar aylantirmaydi.' },
  },
  // 14
  {
    t: 'num', a: 0.05, u: 'N', d: 3,
    en: { p: 'A 0.10 m wire carries 2.0 A in a 0.50 T field, at 30° to the field. What force acts on it? (F = BIL sin θ)', s: ['F = B I L sin θ', '= 0.50 × 2.0 × 0.10 × sin 30°', '= 0.05 N'], e: 'Only the part of the wire’s direction across the field counts; along the field there is no force.', h: 'sin 30° = 0.5.' },
    uz: { p: '0.10 m sim 0.50 T maydonda, maydonga 30° burchak ostida 2.0 A tok oʻtkazadi. Unga qanday kuch taʼsir qiladi? (F = BIL sin θ)', s: ['F = B I L sin θ', '= 0.50 × 2.0 × 0.10 × sin 30°', '= 0.05 N'], e: 'Faqat sim yoʻnalishining maydonga koʻndalang qismi hisobga olinadi; maydon boʻylab kuch yoʻq.', h: 'sin 30° = 0.5.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Reversing the current through a DC motor makes it spin the other way.', e: 'True. The forces on the coil reverse, so the torque reverses.', h: 'Reverse current, reverse force.' },
    uz: { p: 'Doimiy tok motori orqali tokni teskari yoʻnaltirish uni boshqa tomonga aylantiradi.', e: 'Toʻgʻri. Gʻaltakka taʼsir qiluvchi kuchlar teskari boʻladi, shuning uchun moment ham teskari boʻladi.', h: 'Teskari tok — teskari kuch.' },
  },
  // 16
  {
    t: 'num', a: 360, u: 'J', d: 2,
    en: { p: 'The 24 W motor delivering 18 W of useful power runs for 60 s. How much energy is wasted?', s: ['Wasted power = 24 − 18 = 6 W', 'E = P t = 6 × 60', '= 360 J'], e: 'This energy heats the motor and its surroundings.', h: 'Wasted power × time.' },
    uz: { p: '18 W foydali quvvat beradigan 24 W motor 60 s ishlaydi. Qancha energiya isrof boʻladi?', s: ['Isrof boʻlgan quvvat = 24 − 18 = 6 W', 'E = P t = 6 × 60', '= 360 J'], e: 'Bu energiya motorni va uning atrofini isitadi.', h: 'Isrof boʻlgan quvvat × vaqt.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do motors get warm when they run?', o: ['The current heats the coil’s resistance (I²R), and friction heats the bearings and brushes', 'Magnets produce heat', 'Motors burn fuel', 'The commutator stores heat'], e: 'Engineers use thick wire, good bearings and cooling fans to reduce these losses.', h: 'Resistance and friction.' },
    uz: { p: 'Nima uchun motorlar ishlaganda qiziydi?', o: ['Tok gʻaltak qarshiligini isitadi (I²R), ishqalanish esa podshipniklar va choʻtkalarni isitadi', 'Magnitlar issiqlik hosil qiladi', 'Motorlar yoqilgʻi yoqadi', 'Kollektor issiqlik saqlaydi'], e: 'Muhandislar bu yoʻqotishlarni kamaytirish uchun qalin sim, yaxshi podshipniklar va sovutish ventilyatorlaridan foydalanadi.', h: 'Qarshilik va ishqalanish.' },
  },
  // 18
  {
    t: 'num', a: 0.12, u: 'N m', d: 2,
    en: { p: 'The motor coil above gives a torque of 0.06 N m at 3.0 A. What torque does it give at 6.0 A?', s: ['τ = B I A N, so τ ∝ I', 'τ = 0.06 × 2', '= 0.12 N m'], e: 'Doubling the current doubles every force on the coil.', h: 'τ ∝ I.' },
    uz: { p: 'Yuqoridagi motor gʻaltagi 3.0 A da 0.06 N m moment beradi. 6.0 A da u qanday moment beradi?', s: ['τ = B I A N, demak τ ∝ I', 'τ = 0.06 × 2', '= 0.12 N m'], e: 'Tokni ikki baravar oshirish gʻaltakdagi har bir kuchni ikki baravar oshiradi.', h: 'τ ∝ I.' },
  },
  // 19
  {
    t: 'num', a: 100, u: '', d: 3,
    en: { p: 'How many turns would the coil (0.0020 m², 3.0 A, 0.20 T) need to give a torque of 0.12 N m?', s: ['N = τ / (B I A)', '= 0.12 / (0.20 × 3.0 × 0.0020)', '= 100'], e: 'Doubling the turns from 50 to 100 doubles the torque.', h: 'Rearrange τ = BIAN.' },
    uz: { p: 'Gʻaltakka (0.0020 m², 3.0 A, 0.20 T) 0.12 N m moment berish uchun nechta oʻram kerak boʻlardi?', s: ['N = τ / (B I A)', '= 0.12 / (0.20 × 3.0 × 0.0020)', '= 100'], e: 'Oʻramlarni 50 dan 100 gacha ikki baravar oshirish momentni ikki baravar oshiradi.', h: 'τ = BIAN ni ifodalang.' },
  },
  // 20
  {
    t: 'num', a: 16.3, u: '%', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a small motor running on 6.0 V and 1.5 A lifts a 0.50 kg mass through 1.2 m in 4.0 s. What is its efficiency? (g = 9.8 N/kg)', s: ['Useful power = m g h / t = 0.50 × 9.8 × 1.2 / 4.0 = 1.47 W', 'Input power = V I = 6.0 × 1.5 = 9.0 W', 'Efficiency = 1.47 / 9.0 ≈ 16.3%'], e: 'Small toy motors are often inefficient because friction and coil heating are large compared with the useful output.', h: 'Useful power ÷ input power.' },
    uz: { p: 'Amaliy: 6.0 V va 1.5 A da ishlaydigan kichik motor 0.50 kg massani 4.0 s da 1.2 m ga koʻtaradi. Uning FIK i qancha? (g = 9.8 N/kg)', s: ['Foydali quvvat = m g h / t = 0.50 × 9.8 × 1.2 / 4.0 = 1.47 W', 'Kirish quvvati = V I = 6.0 × 1.5 = 9.0 W', 'FIK = 1.47 / 9.0 ≈ 16.3%'], e: 'Kichik oʻyinchoq motorlar koʻpincha samarasiz, chunki ishqalanish va gʻaltak qizishi foydali chiqishga nisbatan katta.', h: 'Foydali quvvat ÷ kirish quvvati.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: how could you make the efficiency measurement more reliable?', o: ['Repeat the lift several times and average the times, and time a longer lift so reaction-time errors matter less', 'Use a heavier mass that the motor cannot lift', 'Measure the voltage only once before starting', 'Hold the string to help the motor'], e: 'Repeats and longer timings reduce random errors; measuring V and I during the lift captures the real input power.', h: 'Repeat and lengthen.' },
    uz: { p: 'Amaliy: FIK oʻlchashini qanday ishonchliroq qilish mumkin?', o: ['Koʻtarishni bir necha marta takrorlab, vaqtlarni oʻrtachalash va reaksiya vaqti xatolari kamroq ahamiyatga ega boʻlishi uchun uzunroq koʻtarishni vaqtlash', 'Motor koʻtara olmaydigan ogʻirroq massadan foydalanish', 'Kuchlanishni boshlashdan oldin faqat bir marta oʻlchash', 'Motorga yordam berish uchun ipni ushlab turish'], e: 'Takrorlashlar va uzunroq vaqtlash tasodifiy xatolarni kamaytiradi; koʻtarish paytida V va I ni oʻlchash haqiqiy kirish quvvatini qayd etadi.', h: 'Takrorlang va uzaytiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An electric motor transfers electrical energy into kinetic energy (and some wasted heat).', e: 'True. A generator does the reverse, turning kinetic energy into electrical energy.', h: 'Electrical in, motion out.' },
    uz: { p: 'Elektr motori elektr energiyasini kinetik energiyaga (va bir oz isrof boʻlgan issiqlikka) aylantiradi.', e: 'Toʻgʻri. Generator buning teskarisini qiladi — kinetik energiyani elektr energiyasiga aylantiradi.', h: 'Elektr kiradi, harakat chiqadi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which everyday device uses the motor effect but does not spin?', o: ['A loudspeaker', 'A light bulb', 'A heater', 'A battery'], e: 'In a speaker the force on a current-carrying coil in a magnetic field pushes a cone back and forth instead of turning a shaft.', h: 'Force on a coil, back and forth.' },
    uz: { p: 'Qaysi kundalik qurilma motor effektidan foydalanadi, lekin aylanmaydi?', o: ['Karnay', 'Lampochka', 'Isitgich', 'Batareya'], e: 'Karnayda magnit maydondagi tok oʻtayotgan gʻaltakka taʼsir qiluvchi kuch valni aylantirish oʻrniga konusni oldinga-orqaga itaradi.', h: 'Gʻaltakka kuch, oldinga-orqaga.' },
  },
  // 24
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A wire carrying a current parallel to a magnetic field feels no force.', e: 'True. F = BIL sin θ, and sin 0° = 0.', h: 'sin 0° = 0.' },
    uz: { p: 'Magnit maydonga parallel tok oʻtkazayotgan sim kuch sezmaydi.', e: 'Toʻgʻri. F = BIL sin θ va sin 0° = 0.', h: 'sin 0° = 0.' },
  },
  // 25
  {
    t: 'num', a: 24, u: 'W', d: 1,
    en: { p: 'A motor runs on 12 V and draws 2.0 A. What is its input power?', s: ['P = V I', '= 12 × 2.0', '= 24 W'], e: 'This is the electrical power supplied; some of it becomes useful work.', h: 'P = VI.' },
    uz: { p: 'Motor 12 V da ishlaydi va 2.0 A oladi. Uning kirish quvvati qancha?', s: ['P = V I', '= 12 × 2.0', '= 24 W'], e: 'Bu taʼminlangan elektr quvvati; uning bir qismi foydali ishga aylanadi.', h: 'P = VI.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a real motor coil usually sit inside a curved soft-iron core between curved magnet poles?', o: ['It concentrates the magnetic field and keeps it pointing across the coil’s sides, giving a steadier, stronger torque', 'To make the motor heavier', 'To insulate the coil', 'To reverse the current'], e: 'The iron guides the field so that the coil sides always cut across it, wherever the coil is in its rotation.', h: 'A stronger, radial field.' },
    uz: { p: 'Nima uchun haqiqiy motor gʻaltagi odatda egri magnit qutblari orasidagi egri yumshoq temir oʻzak ichida joylashadi?', o: ['U magnit maydonni jamlaydi va uni gʻaltak tomonlariga koʻndalang yoʻnaltirib turadi, bu barqarorroq, kuchliroq moment beradi', 'Motorni ogʻirroq qilish uchun', 'Gʻaltakni izolyatsiya qilish uchun', 'Tokni teskari yoʻnaltirish uchun'], e: 'Temir maydonni shunday yoʻnaltiradiki, gʻaltak aylanishning qayerida boʻlmasin, uning tomonlari uni doim koʻndalang kesib oʻtadi.', h: 'Kuchliroq, radial maydon.' },
  },
]);

export const eMotors: Lesson = {
  id: 'e-motors',
  title: 'Electric Motors',
  tagline: 'Turning current into rotation',
  level: 3,
  hook: 'From a phone’s vibration buzzer to the wheels of an electric train, motors are everywhere — yet inside every one is just a coil, a magnet and a clever switch. How does a current make something spin?',
  teaser: 'Next time: why induced currents always fight back.',
  concepts: [
    { heading: 'The motor effect', body: 'A current-carrying wire in a magnetic field feels a force **F = BIL sin θ**, at right angles to both. **Fleming’s left-hand rule** gives the direction. A wire parallel to the field feels no force.' },
    { heading: 'Turning a coil', body: 'In a coil, the currents on opposite sides flow in opposite directions, so the forces are **opposite** and make a **torque**: **τ = B I A N**, largest when the coil’s plane is parallel to the field and zero when it is at right angles.' },
    { heading: 'Keeping it turning', body: 'A **split-ring commutator** with **brushes** reverses the current every half turn, so the torque always acts the same way and the coil spins continuously. Reversing the supply reverses the rotation.' },
    { heading: 'Stronger and better', body: 'More **current**, a **stronger field**, **more turns** or a **larger coil** give more torque. Real motors lose energy to coil heating (I²R) and friction; efficiency = useful output ÷ input.' },
  ],
  formulas: [
    {
      name: 'Torque on a motor coil',
      expr: 'τ = B I A N',
      vars: [
        { sym: 'τ', meaning: 'maximum torque (coil plane parallel to field)', unit: 'N m' },
        { sym: 'B', meaning: 'magnetic flux density', unit: 'T' },
        { sym: 'I', meaning: 'current', unit: 'A' },
        { sym: 'A', meaning: 'area of the coil', unit: 'm²' },
        { sym: 'N', meaning: 'number of turns', unit: '' },
      ],
      note: 'Force on each side: F = BIL sin θ per turn.',
    },
  ],
  visual: { kind: 'wire-force', caption: 'A current-carrying wire in a magnetic field. Reverse the current or the field and the force flips — in a motor, the two sides of the coil are pushed opposite ways.' },
  worked: {
    title: 'A small motor coil',
    steps: ['B = 0.20 T, I = 3.0 A, coil 0.050 m × 0.040 m, 50 turns', 'Force on one side: F = BIL × N = 0.20 × 3.0 × 0.050 × 50 = 1.5 N', 'Torque: τ = BIAN = 0.20 × 3.0 × 0.0020 × 50 = 0.06 N m', 'The commutator reverses the current each half turn to keep it spinning'],
  },
  objectives: ['Explain how the motor effect produces a torque on a coil', 'Use F = BIL and τ = BIAN', 'Describe the role of the commutator and calculate motor efficiency'],
  realWorld: 'Large industrial electric motors convert over 95% of their electrical input into mechanical work — far more efficient than petrol engines, which waste most of their fuel’s energy as heat.',
  questions: motQs.questions,
  review: ['Force on a wire: F = BIL sin θ (left-hand rule).', 'Opposite forces on a coil give a torque τ = BIAN.', 'The commutator reverses the current each half turn.', 'More current, field, turns or area → more torque.'],
};

export const eMotorsUz: LessonPack = {
  c: [
    ['Motor effekti', 'Magnit maydondagi tok oʻtayotgan sim ikkalasiga perpendikulyar **F = BIL sin θ** kuchni sezadi. **Fleming chap qoʻl qoidasi** yoʻnalishni beradi. Maydonga parallel sim kuch sezmaydi.'],
    ['Gʻaltakni aylantirish', 'Gʻaltakda qarama-qarshi tomonlardagi toklar qarama-qarshi yoʻnalishda oqadi, shuning uchun kuchlar **qarama-qarshi** boʻlib, **moment** hosil qiladi: **τ = B I A N**, gʻaltak tekisligi maydonga parallel boʻlganda eng katta va perpendikulyar boʻlganda nol.'],
    ['Aylanishni davom ettirish', '**Choʻtkali** **kollektor** har yarim aylanishda tokni teskari yoʻnaltiradi, shuning uchun moment doim bir tomonga taʼsir qiladi va gʻaltak uzluksiz aylanadi. Manbani teskari ulash aylanishni teskari qiladi.'],
    ['Kuchliroq va yaxshiroq', 'Koʻproq **tok**, **kuchliroq maydon**, **koʻproq oʻram** yoki **kattaroq gʻaltak** koʻproq moment beradi. Haqiqiy motorlar gʻaltak qizishi (I²R) va ishqalanishga energiya yoʻqotadi; FIK = foydali chiqish ÷ kirish.'],
  ],
  f: [{ n: 'Motor gʻaltagiga taʼsir qiluvchi moment', v: ['maksimal moment (gʻaltak tekisligi maydonga parallel)', 'magnit induksiya', 'tok', 'gʻaltak yuzasi', 'oʻramlar soni'], note: 'Har bir tomonga taʼsir qiluvchi kuch: har oʻramga F = BIL sin θ.' }],
  cap: 'Magnit maydondagi tok oʻtayotgan sim. Tok yoki maydonni teskari qiling — kuch teskari boʻladi; motorda gʻaltakning ikki tomoni qarama-qarshi tomonlarga itariladi.',
  w: { t: 'Kichik motor gʻaltagi', s: ['B = 0.20 T, I = 3.0 A, gʻaltak 0.050 m × 0.040 m, 50 oʻram', 'Bir tomonga kuch: F = BIL × N = 0.20 × 3.0 × 0.050 × 50 = 1.5 N', 'Moment: τ = BIAN = 0.20 × 3.0 × 0.0020 × 50 = 0.06 N m', 'Kollektor uni aylantirib turish uchun har yarim aylanishda tokni teskari yoʻnaltiradi'] },
  obj: ['Motor effekti gʻaltakda qanday moment hosil qilishini tushuntirish', 'F = BIL va τ = BIAN dan foydalanish', 'Kollektor rolini tavsiflash va motor FIK ini hisoblash'],
  rw: 'Yirik sanoat elektr motorlari oʻz elektr kirishining 95% dan koʻprogʻini mexanik ishga aylantiradi — yoqilgʻi energiyasining koʻp qismini issiqlik sifatida isrof qiladigan benzin dvigatellaridan ancha samarali.',
  r: ['Simga kuch: F = BIL sin θ (chap qoʻl qoidasi).', 'Gʻaltakdagi qarama-qarshi kuchlar τ = BIAN moment beradi.', 'Kollektor har yarim aylanishda tokni teskari yoʻnaltiradi.', 'Koʻproq tok, maydon, oʻram yoki yuza → koʻproq moment.'],
  hk: 'Telefon tebranish signalidan elektr poyezdi gʻildiraklarigacha — motorlar hamma joyda, lekin har birining ichida shunchaki gʻaltak, magnit va aqlli kalit bor. Tok qanday qilib narsani aylantiradi?',
  tz: 'Keyingi safar: nima uchun induksiyalangan toklar doim qarshilik koʻrsatadi.',
  q: motQs.uz,
};

// ─────────────────────────────── Lenz’s Law ───────────────────────────────

const lenzQs = bank('e-lenz', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does Lenz’s law say about an induced current?', o: ['It always flows in the direction that opposes the change producing it', 'It always helps the change producing it', 'It always flows clockwise', 'It has no particular direction'], e: 'An induced current creates its own magnetic field, and that field always resists the change in flux that caused it.', h: 'Opposes the change.' },
    uz: { p: 'Lens qonuni induksiyalangan tok haqida nima deydi?', o: ['U doim uni hosil qilgan oʻzgarishga qarshilik qiladigan yoʻnalishda oqadi', 'U doim uni hosil qilgan oʻzgarishga yordam beradi', 'U doim soat strelkasi boʻyicha oqadi', 'Uning maʼlum yoʻnalishi yoʻq'], e: 'Induksiyalangan tok oʻz magnit maydonini hosil qiladi va bu maydon doim unga sabab boʻlgan oqim oʻzgarishiga qarshilik qiladi.', h: 'Oʻzgarishga qarshilik qiladi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The north pole of a magnet is pushed into a coil connected to a meter. What pole forms at the end of the coil facing the magnet?', o: ['A north pole, which repels the approaching magnet', 'A south pole, which attracts the magnet', 'No pole at all', 'Both poles at once'], e: 'Repelling the magnet opposes its approach, so you must do work to push it in — and that work becomes electrical energy.', h: 'Oppose the approach.' },
    uz: { p: 'Magnitning shimoliy qutbi meterga ulangan gʻaltakka itariladi. Gʻaltakning magnitga qaragan uchida qanday qutb hosil boʻladi?', o: ['Yaqinlashayotgan magnitni itaradigan shimoliy qutb', 'Magnitni tortadigan janubiy qutb', 'Umuman qutb boʻlmaydi', 'Bir vaqtda ikkala qutb'], e: 'Magnitni itarish uning yaqinlashishiga qarshilik qiladi, shuning uchun uni ichkariga itarish uchun ish bajarishingiz kerak — bu ish esa elektr energiyasiga aylanadi.', h: 'Yaqinlashishga qarshilik.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The same magnet is now pulled back out of the coil. What pole forms at the near end of the coil?', o: ['A south pole, which attracts the magnet and opposes its removal', 'A north pole', 'No pole', 'The pole does not change'], e: 'Now the change is the magnet leaving, so the coil tries to hold it back. The induced current reverses direction.', h: 'Oppose the removal.' },
    uz: { p: 'Oʻsha magnit endi gʻaltakdan tortib chiqariladi. Gʻaltakning yaqin uchida qanday qutb hosil boʻladi?', o: ['Magnitni tortib, uning chiqarilishiga qarshilik qiladigan janubiy qutb', 'Shimoliy qutb', 'Qutb yoʻq', 'Qutb oʻzgarmaydi'], e: 'Endi oʻzgarish — magnitning ketishi, shuning uchun gʻaltak uni ushlab qolishga harakat qiladi. Induksiyalangan tok yoʻnalishini oʻzgartiradi.', h: 'Chiqarilishga qarshilik.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Lenz’s law is a consequence of the conservation of energy.', e: 'True. If the induced current helped the change, the magnet would speed up by itself and create energy from nothing.', h: 'No free energy.' },
    uz: { p: 'Lens qonuni energiyaning saqlanish qonunining natijasi.', e: 'Toʻgʻri. Agar induksiyalangan tok oʻzgarishga yordam berganida, magnit oʻz-oʻzidan tezlashib, yoʻqdan energiya yaratgan boʻlardi.', h: 'Tekin energiya yoʻq.' },
  },
  // 5
  {
    t: 'num', a: 0.3, u: 'V', d: 2,
    en: { p: 'A 0.20 m rod moves at 3.0 m/s at right angles across a 0.50 T field. What emf is induced? (ε = B L v)', s: ['ε = B L v', '= 0.50 × 0.20 × 3.0', '= 0.3 V'], e: 'The rod sweeps out area, cutting field lines, so an emf appears across its ends.', h: 'ε = BLv.' },
    uz: { p: '0.20 m sterjen 0.50 T maydonni perpendikulyar ravishda 3.0 m/s tezlikda kesib oʻtadi. Qanday EYK induksiyalanadi? (ε = B L v)', s: ['ε = B L v', '= 0.50 × 0.20 × 3.0', '= 0.3 V'], e: 'Sterjen yuzani supurib, maydon chiziqlarini kesadi, shuning uchun uning uchlarida EYK paydo boʻladi.', h: 'ε = BLv.' },
  },
  // 6
  {
    t: 'num', a: 0.5, u: 'A', d: 2,
    en: { p: 'The rod is part of a circuit with total resistance 0.60 Ω. What current flows? (ε = 0.30 V)', s: ['I = ε / R', '= 0.30 / 0.60', '= 0.5 A'], e: 'The induced current flows only because the circuit is complete.', h: 'I = ε / R.' },
    uz: { p: 'Sterjen umumiy qarshiligi 0.60 Ω boʻlgan zanjirning bir qismi. Qanday tok oqadi? (ε = 0.30 V)', s: ['I = ε / R', '= 0.30 / 0.60', '= 0.5 A'], e: 'Induksiyalangan tok faqat zanjir tutashganligi sababli oqadi.', h: 'I = ε / R.' },
  },
  // 7
  {
    t: 'num', a: 0.05, u: 'N', d: 3,
    en: { p: 'That 0.50 A current flows in the 0.20 m rod in the 0.50 T field. What force acts on the rod, and which way?', s: ['F = B I L', '= 0.50 × 0.50 × 0.20', '= 0.05 N, opposing the motion'], e: 'By Lenz’s law the force acts against the rod’s motion, so you must keep pushing to keep it moving.', h: 'F = BIL, opposing the motion.' },
    uz: { p: 'Oʻsha 0.50 A tok 0.50 T maydondagi 0.20 m sterjenda oqadi. Sterjenga qanday kuch va qaysi tomonga taʼsir qiladi?', s: ['F = B I L', '= 0.50 × 0.50 × 0.20', '= 0.05 N, harakatga qarshi'], e: 'Lens qonuniga koʻra kuch sterjen harakatiga qarshi taʼsir qiladi, shuning uchun uni harakatda saqlash uchun itarishda davom etishingiz kerak.', h: 'F = BIL, harakatga qarshi.' },
  },
  // 8
  {
    t: 'num', a: 0.15, u: 'W', d: 3,
    en: { p: 'You push the rod at a steady 3.0 m/s against that 0.050 N force. At what rate do you do work?', s: ['P = F v', '= 0.050 × 3.0', '= 0.15 W'], e: 'This exactly equals the electrical power I²R = 0.50² × 0.60 = 0.15 W — the energy you put in becomes electrical energy, as Lenz’s law demands.', h: 'P = Fv.' },
    uz: { p: 'Sterjenni oʻsha 0.050 N kuchga qarshi barqaror 3.0 m/s tezlikda itarasiz. Qanday tezlikda ish bajarasiz?', s: ['P = F v', '= 0.050 × 3.0', '= 0.15 W'], e: 'Bu elektr quvvati I²R = 0.50² × 0.60 = 0.15 W ga aynan teng — siz kiritgan energiya Lens qonuni talab qilganidek elektr energiyasiga aylanadi.', h: 'P = Fv.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A strong magnet dropped down a vertical copper pipe falls very slowly. Why?', o: ['The moving magnet induces eddy currents in the copper, whose magnetic fields oppose its motion', 'Copper is magnetic and attracts it', 'Air resistance inside the pipe is huge', 'The magnet loses its magnetism'], e: 'Copper is not attracted to magnets at all; the braking comes entirely from induced currents, as Lenz’s law predicts.', h: 'Induced currents oppose motion.' },
    uz: { p: 'Vertikal mis quvurga tashlangan kuchli magnit juda sekin tushadi. Nima uchun?', o: ['Harakatlanayotgan magnit misda uyurmaviy toklar induksiyalaydi, ularning magnit maydonlari uning harakatiga qarshilik qiladi', 'Mis magnitli va uni tortadi', 'Quvur ichidagi havo qarshiligi ulkan', 'Magnit magnitligini yoʻqotadi'], e: 'Mis magnitlarga umuman tortilmaydi; tormozlanish butunlay induksiyalangan toklardan keladi, Lens qonuni bashorat qilganidek.', h: 'Induksiyalangan toklar harakatga qarshilik qiladi.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each device with how it uses eddy currents.', pairs: [['Induction hob', 'eddy currents heat the metal base of the pan'], ['Eddy-current brakes on trains', 'induced currents in the wheels or rail slow the train without contact'], ['Metal detector', 'eddy currents in buried metal change the coil’s signal'], ['Laminated transformer core', 'thin insulated sheets reduce wasteful eddy currents']], e: 'Eddy currents can be useful (heating, braking, detecting) or wasteful (in transformer cores).', h: 'Useful or wasteful?' },
    uz: { p: 'Har bir qurilmani u uyurmaviy toklardan qanday foydalanishi bilan moslang.', pairs: [['Induksion plita', 'uyurmaviy toklar qozon metall tubini isitadi'], ['Poyezdlardagi uyurmaviy tok tormozlari', 'gʻildiraklar yoki relsdagi induksiyalangan toklar poyezdni tegmasdan sekinlashtiradi'], ['Metall detektor', 'koʻmilgan metalldagi uyurmaviy toklar gʻaltak signalini oʻzgartiradi'], ['Qatlamli transformator oʻzagi', 'yupqa izolyatsiyalangan varaqlar isrof qiluvchi uyurmaviy toklarni kamaytiradi']], e: 'Uyurmaviy toklar foydali (isitish, tormozlash, aniqlash) yoki isrofli (transformator oʻzaklarida) boʻlishi mumkin.', h: 'Foydalimi yoki isroflimi?' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains a magnet falling through a coil. Which line is wrong?', lines: ['As the magnet falls in, the flux through the coil increases', 'An emf is induced and, if the circuit is closed, a current flows', 'The current’s magnetic field pulls the magnet in faster', 'Energy is transferred from the magnet’s motion to electrical energy'], e: 'The induced field OPPOSES the motion — it pushes back on the approaching magnet. A field that helped it would break conservation of energy.', h: 'Lenz’s law.' },
    uz: { p: 'Oʻquvchi gʻaltak orqali tushayotgan magnitni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Magnit ichkariga tushganda gʻaltak orqali oqim ortadi', 'EYK induksiyalanadi va zanjir tutash boʻlsa, tok oqadi', 'Tokning magnit maydoni magnitni tezroq ichkariga tortadi', 'Energiya magnit harakatidan elektr energiyasiga uzatiladi'], e: 'Induksiyalangan maydon harakatga QARSHILIK QILADI — u yaqinlashayotgan magnitni orqaga itaradi. Unga yordam beradigan maydon energiyaning saqlanishini buzardi.', h: 'Lens qonuni.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the events in order as a magnet is pushed into a coil connected to a lamp.', items: ['The magnet moves towards the coil', 'The magnetic flux through the coil increases', 'An emf is induced and current flows through the lamp', 'The current makes the coil’s near end a like pole', 'The coil repels the magnet, so work must be done to push it'], e: 'The work done against the repulsion is the source of the lamp’s energy.', h: 'Move, flux, current, pole, repel.' },
    uz: { p: 'Magnit lampaga ulangan gʻaltakka itarilganda sodir boʻladigan hodisalarni tartiblang.', items: ['Magnit gʻaltak tomon harakatlanadi', 'Gʻaltak orqali magnit oqim ortadi', 'EYK induksiyalanadi va lampa orqali tok oqadi', 'Tok gʻaltakning yaqin uchini bir xil qutbga aylantiradi', 'Gʻaltak magnitni itaradi, shuning uchun uni itarish uchun ish bajarish kerak'], e: 'Itarishga qarshi bajarilgan ish lampa energiyasining manbai.', h: 'Harakat, oqim, tok, qutb, itarish.' },
  },
  // 13
  {
    t: 'fill', a: 6, u: 'V', d: 2,
    en: { p: 'Complete the sentence.', sen: 'The flux through a 200-turn coil changes by 0.0030 Wb in 0.10 s, inducing an emf of ___ V.', e: 'ε = N ΔΦ / Δt = 200 × 0.0030 / 0.10 = 6 V.', h: 'ε = N ΔΦ / Δt.' },
    uz: { p: 'Gapni toʻldiring.', sen: '200 oʻramli gʻaltak orqali oqim 0.10 s da 0.0030 Wb ga oʻzgarib, ___ V EYK induksiyalaydi.', e: 'ε = N ΔΦ / Δt = 200 × 0.0030 / 0.10 = 6 V.', h: 'ε = N ΔΦ / Δt.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A magnet is pushed into a coil whose ends are NOT connected. Is it harder to push than when the coil is connected to a lamp?', o: ['No — an emf is induced, but with no complete circuit no current flows, so there is no opposing force', 'Yes, much harder', 'Yes, slightly harder', 'It cannot be pushed in at all'], e: 'The opposing force comes from the induced current. No current, no opposing magnetic field, no extra effort.', h: 'Open circuit: no current.' },
    uz: { p: 'Magnit uchlari ULANMAGAN gʻaltakka itariladi. Uni itarish gʻaltak lampaga ulangan holdagidan qiyinroqmi?', o: ['Yoʻq — EYK induksiyalanadi, lekin tutash zanjir boʻlmagani uchun tok oqmaydi, shuning uchun qarshilik kuchi yoʻq', 'Ha, ancha qiyinroq', 'Ha, biroz qiyinroq', 'Uni umuman ichkariga itarib boʻlmaydi'], e: 'Qarshilik kuchi induksiyalangan tokdan keladi. Tok yoʻq — qarshi magnit maydon yoʻq — qoʻshimcha kuch yoʻq.', h: 'Ochiq zanjir: tok yoʻq.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A generator becomes harder to turn when more appliances are switched on.', e: 'True. More appliances draw more current, which produces a bigger force opposing the rotation — so more fuel must be burned at the power station.', h: 'More current, more opposition.' },
    uz: { p: 'Koʻproq asbob yoqilganda generatorni aylantirish qiyinroq boʻladi.', e: 'Toʻgʻri. Koʻproq asbob koʻproq tok oladi, bu aylanishga qarshi kattaroq kuch hosil qiladi — shuning uchun elektr stansiyasida koʻproq yoqilgʻi yoqilishi kerak.', h: 'Koʻproq tok — koʻproq qarshilik.' },
  },
  // 16
  {
    t: 'num', a: 0.4, u: 'V', d: 2,
    en: { p: 'A 0.25 m wire moves at 2.0 m/s at right angles across a 0.80 T field. What emf is induced?', s: ['ε = B L v', '= 0.80 × 0.25 × 2.0', '= 0.4 V'], e: 'A faster wire, a longer wire or a stronger field would all increase the emf.', h: 'ε = BLv.' },
    uz: { p: '0.25 m sim 0.80 T maydonni perpendikulyar ravishda 2.0 m/s tezlikda kesib oʻtadi. Qanday EYK induksiyalanadi?', s: ['ε = B L v', '= 0.80 × 0.25 × 2.0', '= 0.4 V'], e: 'Tezroq sim, uzunroq sim yoki kuchliroq maydon — hammasi EYK ni oshiradi.', h: 'ε = BLv.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are eddy-current brakes used on some roller coasters and trains?', o: ['They slow the vehicle smoothly without touching it, so nothing wears out, and they work even if the power fails', 'They make the ride faster', 'They use no magnets', 'They only work when stationary'], e: 'Magnets passing near metal fins induce eddy currents that oppose the motion. The faster the vehicle, the stronger the braking.', h: 'Contact-free, fail-safe braking.' },
    uz: { p: 'Nima uchun baʼzi amerika tepaliklari va poyezdlarda uyurmaviy tok tormozlari ishlatiladi?', o: ['Ular transport vositasini tegmasdan silliq sekinlashtiradi, shuning uchun hech narsa yeyilmaydi va ular hatto quvvat uzilsa ham ishlaydi', 'Ular sayohatni tezlashtiradi', 'Ular magnitlardan foydalanmaydi', 'Ular faqat toʻxtab turganda ishlaydi'], e: 'Metall qanotlar yonidan oʻtayotgan magnitlar harakatga qarshilik qiladigan uyurmaviy toklar induksiyalaydi. Transport qanchalik tez boʻlsa, tormozlash shunchalik kuchli.', h: 'Kontaktsiz, ishonchli tormozlash.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why are transformer cores made from thin, insulated sheets of iron (laminations)?', o: ['To break up the paths of eddy currents, reducing the energy wasted heating the core', 'To make the core magnetic', 'To increase the eddy currents', 'To make the transformer lighter only'], e: 'The changing flux induces eddy currents in a solid core, heating it. Thin insulated layers block these currents.', h: 'Stop the wasteful currents.' },
    uz: { p: 'Nima uchun transformator oʻzaklari yupqa, izolyatsiyalangan temir varaqlardan (qatlamlardan) yasaladi?', o: ['Uyurmaviy toklar yoʻllarini uzib, oʻzakni isitishga isrof boʻladigan energiyani kamaytirish uchun', 'Oʻzakni magnitli qilish uchun', 'Uyurmaviy toklarni oshirish uchun', 'Faqat transformatorni yengilroq qilish uchun'], e: 'Oʻzgaruvchan oqim yaxlit oʻzakda uyurmaviy toklar induksiyalab, uni isitadi. Yupqa izolyatsiyalangan qatlamlar bu toklarni toʻsadi.', h: 'Isrofli toklarni toʻxtating.' },
  },
  // 19
  {
    t: 'num', a: 0.6, u: 'V', d: 2,
    en: { p: 'The rod that gave 0.30 V at 3.0 m/s is now moved at 6.0 m/s. What emf is induced?', s: ['ε ∝ v', 'ε = 0.30 × 2', '= 0.6 V'], e: 'Twice as fast cuts field lines twice as quickly.', h: 'ε = BLv.' },
    uz: { p: '3.0 m/s da 0.30 V bergan sterjen endi 6.0 m/s da harakatlantiriladi. Qanday EYK induksiyalanadi?', s: ['ε ∝ v', 'ε = 0.30 × 2', '= 0.6 V'], e: 'Ikki baravar tez harakat maydon chiziqlarini ikki baravar tez kesadi.', h: 'ε = BLv.' },
  },
  // 20
  {
    t: 'num', a: 0.4, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a strong magnet takes 2.5 s to fall through a 1.0 m copper pipe. What is its average speed?', s: ['v = d / t', '= 1.0 / 2.5', '= 0.4 m/s'], e: 'In free fall it would take only about 0.45 s, so the eddy currents slow it more than fivefold.', h: 'Distance ÷ time.' },
    uz: { p: 'Amaliy: kuchli magnit 1.0 m mis quvurdan tushish uchun 2.5 s sarflaydi. Uning oʻrtacha tezligi qancha?', s: ['v = d / t', '= 1.0 / 2.5', '= 0.4 m/s'], e: 'Erkin tushishda bu atigi taxminan 0.45 s olardi, demak uyurmaviy toklar uni besh baravardan koʻp sekinlashtiradi.', h: 'Masofa ÷ vaqt.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: what is the best control experiment to show the slowing is caused by induced currents?', o: ['Drop the same magnet through a plastic pipe of the same size, and drop a non-magnetic metal object through the copper pipe', 'Drop the magnet from a greater height', 'Use a heavier magnet', 'Paint the pipe'], e: 'Plastic does not conduct, so no eddy currents flow; an unmagnetised object induces none. Both should fall quickly, isolating the cause.', h: 'Remove the conductor, or remove the magnetism.' },
    uz: { p: 'Amaliy: sekinlashishga induksiyalangan toklar sabab ekanini koʻrsatish uchun eng yaxshi nazorat tajribasi qaysi?', o: ['Xuddi shu magnitni bir xil oʻlchamdagi plastik quvurdan tashlash va mis quvurdan magnitsiz metall jismni tashlash', 'Magnitni balandroqdan tashlash', 'Ogʻirroq magnitdan foydalanish', 'Quvurni boʻyash'], e: 'Plastik oʻtkazmaydi, shuning uchun uyurmaviy toklar oqmaydi; magnitlanmagan jism hech qanday tok induksiyalamaydi. Ikkalasi ham tez tushishi kerak, bu sababni ajratadi.', h: 'Oʻtkazgichni yoki magnitlikni olib tashlang.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A stronger magnet falls even more slowly through a copper pipe than a weaker magnet of the same mass.', e: 'True. A stronger field induces larger eddy currents, which produce a larger opposing force.', h: 'Stronger field, stronger opposition.' },
    uz: { p: 'Kuchliroq magnit mis quvurdan xuddi shunday massali kuchsizroq magnitdan ham sekinroq tushadi.', e: 'Toʻgʻri. Kuchliroq maydon kattaroq uyurmaviy toklar induksiyalaydi, ular kattaroq qarshi kuch hosil qiladi.', h: 'Kuchliroq maydon — kuchliroq qarshilik.' },
  },
  // 23
  {
    t: 'num', a: 20, u: 'V', d: 3,
    en: { p: 'The flux through a 50-turn coil falls from 0.020 Wb to zero in 0.050 s. What average emf is induced?', s: ['ε = N ΔΦ / Δt', '= 50 × 0.020 / 0.050', '= 20 V'], e: 'A rapid change of flux gives a large emf; Lenz’s law says the current flows so as to try to keep the flux from falling.', h: 'ε = N ΔΦ / Δt.' },
    uz: { p: '50 oʻramli gʻaltak orqali oqim 0.050 s da 0.020 Wb dan nolgacha kamayadi. Qanday oʻrtacha EYK induksiyalanadi?', s: ['ε = N ΔΦ / Δt', '= 50 × 0.020 / 0.050', '= 20 V'], e: 'Oqimning tez oʻzgarishi katta EYK beradi; Lens qonuni tok oqimning kamayishiga yoʻl qoʻymaslikka harakat qiladigan tarzda oqishini aytadi.', h: 'ε = N ΔΦ / Δt.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does an induction hob heat a steel pan without itself getting hot?', o: ['A rapidly changing magnetic field induces eddy currents in the pan’s base, which heat the pan directly', 'It uses a hidden flame', 'It heats the glass, which heats the pan', 'It uses infrared light only'], e: 'Lenz’s law means these currents oppose the changing field, and their I²R heating is in the pan itself.', h: 'Currents induced in the pan.' },
    uz: { p: 'Induksion plita oʻzi qizimasdan poʻlat qozonni qanday isitadi?', o: ['Tez oʻzgaruvchan magnit maydon qozon tubida uyurmaviy toklar induksiyalaydi, ular qozonni bevosita isitadi', 'U yashirin olovdan foydalanadi', 'U shishani isitadi, shisha esa qozonni', 'U faqat infraqizil yorugʻlikdan foydalanadi'], e: 'Lens qonuni bu toklar oʻzgaruvchan maydonga qarshilik qilishini bildiradi, ularning I²R isitishi esa qozonning oʻzida.', h: 'Qozonda induksiyalangan toklar.' },
  },
  // 25
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The induced current always flows in the same direction, whichever way the magnet moves.', e: 'False. Pushing the magnet in and pulling it out induce currents in opposite directions, each opposing that particular change.', h: 'In versus out.' },
    uz: { p: 'Magnit qaysi tomonga harakatlanmasin, induksiyalangan tok doim bir yoʻnalishda oqadi.', e: 'Notoʻgʻri. Magnitni ichkariga itarish va tortib chiqarish qarama-qarshi yoʻnalishdagi toklar induksiyalaydi, har biri oʻsha oʻzgarishga qarshilik qiladi.', h: 'Ichkariga va tashqariga.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A copper ring is placed on top of a coil wound round an iron core. When the coil is switched on, the ring jumps up. Why?', o: ['The sudden increase in flux induces a current in the ring that makes it a like pole, so it is repelled', 'The ring is attracted to the coil', 'The ring is heated and expands upwards', 'Copper is magnetic'], e: 'This “jumping ring” shows Lenz’s law dramatically: the ring’s induced field opposes the rising flux by pushing away from it.', h: 'Opposing the increase.' },
    uz: { p: 'Temir oʻzakka oʻralgan gʻaltak ustiga mis halqa qoʻyilgan. Gʻaltak yoqilganda halqa yuqoriga sakraydi. Nima uchun?', o: ['Oqimning toʻsatdan ortishi halqada uni bir xil qutbga aylantiradigan tok induksiyalaydi, shuning uchun u itariladi', 'Halqa gʻaltakka tortiladi', 'Halqa qizib, yuqoriga kengayadi', 'Mis magnitli'], e: 'Bu “sakraydigan halqa” Lens qonunini yaqqol koʻrsatadi: halqaning induksiyalangan maydoni oʻsayotgan oqimga undan itarilib qarshilik qiladi.', h: 'Ortishga qarshilik.' },
  },
]);

export const eLenz: Lesson = {
  id: 'e-lenz',
  title: 'Lenz’s Law and Eddy Currents',
  tagline: 'Induced currents always fight back',
  level: 3,
  hook: 'Drop a strong magnet down a copper pipe and it drifts down like a feather, though copper is not magnetic at all. Drop it through a plastic pipe and it falls straight through. What is slowing it in the copper?',
  teaser: 'Next time: how magnetic fields bend the paths of moving charges.',
  concepts: [
    { heading: 'Lenz’s law', body: 'An induced current always flows in the direction that **opposes the change** that produced it. Push a magnet’s north pole into a coil and the coil’s near end becomes **north**, repelling it; pull it out and the end becomes **south**, attracting it.' },
    { heading: 'Energy conservation', body: 'Because the induced current opposes the motion, you must **do work** to keep the change going. That work becomes electrical energy: for a rod moving at v, the mechanical power **Fv** equals the electrical power **I²R**.' },
    { heading: 'A moving conductor', body: 'A rod of length L moving at speed v across a field B has an emf **ε = BLv** across it. If the circuit is complete, a current flows and the field exerts a force **BIL** that opposes the motion.' },
    { heading: 'Eddy currents', body: 'Changing fields induce swirling **eddy currents** in solid metal. They are used in **induction hobs**, **eddy-current brakes** and **metal detectors**, and are reduced by **laminating** transformer cores.' },
  ],
  formulas: [
    {
      name: 'Emf in a moving rod',
      expr: 'ε = B L v',
      vars: [
        { sym: 'ε', meaning: 'induced emf', unit: 'V' },
        { sym: 'B', meaning: 'magnetic flux density', unit: 'T' },
        { sym: 'L', meaning: 'length of the rod in the field', unit: 'm' },
        { sym: 'v', meaning: 'speed at right angles to the field', unit: 'm/s' },
      ],
      note: 'The induced current gives an opposing force F = BIL (Lenz’s law). In a coil, ε = N ΔΦ / Δt.',
    },
  ],
  visual: { kind: 'generator', caption: 'A coil moving in a magnetic field. The induced current always flows in the direction that resists the motion — so turning a generator takes effort.' },
  worked: {
    title: 'Pushing a rod along rails',
    steps: ['B = 0.50 T, L = 0.20 m, v = 3.0 m/s: ε = BLv = 0.30 V', 'Circuit resistance 0.60 Ω: I = 0.50 A', 'Opposing force F = BIL = 0.050 N; mechanical power Fv = 0.15 W', 'Electrical power I²R = 0.50² × 0.60 = 0.15 W — energy is conserved'],
  },
  objectives: ['State Lenz’s law and use it to predict the direction of induced currents', 'Calculate the emf ε = BLv and the opposing force on a moving conductor', 'Explain eddy currents and their uses, and relate Lenz’s law to energy conservation'],
  realWorld: 'Many high-speed trains and drop-tower rides use eddy-current brakes: magnets near metal rails induce currents that bring the vehicle smoothly to a stop without any parts touching.',
  questions: lenzQs.questions,
  review: ['Induced currents oppose the change causing them (Lenz’s law).', 'Lenz’s law follows from conservation of energy.', 'Moving rod: ε = BLv; opposing force F = BIL.', 'Eddy currents: hobs, brakes, detectors; laminations reduce them.'],
};

export const eLenzUz: LessonPack = {
  c: [
    ['Lens qonuni', 'Induksiyalangan tok doim uni hosil qilgan **oʻzgarishga qarshilik qiladigan** yoʻnalishda oqadi. Magnitning shimoliy qutbini gʻaltakka itaring — gʻaltakning yaqin uchi **shimoliy** boʻlib, uni itaradi; tortib chiqaring — uch **janubiy** boʻlib, uni tortadi.'],
    ['Energiyaning saqlanishi', 'Induksiyalangan tok harakatga qarshilik qilgani uchun oʻzgarishni davom ettirish uchun **ish bajarishingiz** kerak. Bu ish elektr energiyasiga aylanadi: v tezlikda harakatlanayotgan sterjen uchun mexanik quvvat **Fv** elektr quvvati **I²R** ga teng.'],
    ['Harakatlanayotgan oʻtkazgich', 'B maydonni v tezlikda kesib oʻtayotgan L uzunlikdagi sterjenda **ε = BLv** EYK boʻladi. Agar zanjir tutash boʻlsa, tok oqadi va maydon harakatga qarshi **BIL** kuch bilan taʼsir qiladi.'],
    ['Uyurmaviy toklar', 'Oʻzgaruvchan maydonlar yaxlit metallda aylanma **uyurmaviy toklar** induksiyalaydi. Ular **induksion plitalar**, **uyurmaviy tok tormozlari** va **metall detektorlarida** ishlatiladi va transformator oʻzaklarini **qatlamlash** orqali kamaytiriladi.'],
  ],
  f: [{ n: 'Harakatlanayotgan sterjendagi EYK', v: ['induksiyalangan EYK', 'magnit induksiya', 'sterjenning maydondagi uzunligi', 'maydonga perpendikulyar tezlik'], note: 'Induksiyalangan tok qarshi kuch F = BIL beradi (Lens qonuni). Gʻaltakda ε = N ΔΦ / Δt.' }],
  cap: 'Magnit maydonda harakatlanayotgan gʻaltak. Induksiyalangan tok doim harakatga qarshilik qiladigan yoʻnalishda oqadi — shuning uchun generatorni aylantirish kuch talab qiladi.',
  w: { t: 'Sterjenni relslar boʻylab itarish', s: ['B = 0.50 T, L = 0.20 m, v = 3.0 m/s: ε = BLv = 0.30 V', 'Zanjir qarshiligi 0.60 Ω: I = 0.50 A', 'Qarshi kuch F = BIL = 0.050 N; mexanik quvvat Fv = 0.15 W', 'Elektr quvvati I²R = 0.50² × 0.60 = 0.15 W — energiya saqlanadi'] },
  obj: ['Lens qonunini aytish va undan induksiyalangan toklar yoʻnalishini bashorat qilish uchun foydalanish', 'Harakatlanayotgan oʻtkazgichdagi EYK ε = BLv va qarshi kuchni hisoblash', 'Uyurmaviy toklar va ularning qoʻllanilishini tushuntirish hamda Lens qonunini energiyaning saqlanishi bilan bogʻlash'],
  rw: 'Koʻp tezyurar poyezdlar va tushish minoralari uyurmaviy tok tormozlaridan foydalanadi: metall relslar yonidagi magnitlar transport vositasini hech qanday qism tegmasdan silliq toʻxtatadigan toklar induksiyalaydi.',
  r: ['Induksiyalangan toklar ularga sabab boʻlgan oʻzgarishga qarshilik qiladi (Lens qonuni).', 'Lens qonuni energiyaning saqlanishidan kelib chiqadi.', 'Harakatlanayotgan sterjen: ε = BLv; qarshi kuch F = BIL.', 'Uyurmaviy toklar: plitalar, tormozlar, detektorlar; qatlamlash ularni kamaytiradi.'],
  hk: 'Kuchli magnitni mis quvurga tashlang — mis umuman magnitli boʻlmasa ham, u pat kabi asta tushadi. Plastik quvurga tashlang — u toʻgʻri tushib ketadi. Misda uni nima sekinlashtiryapti?',
  tz: 'Keyingi safar: magnit maydonlar harakatlanayotgan zaryadlar yoʻlini qanday egadi.',
  q: lenzQs.uz,
};

export const NEW_ELEC_6 = [
  { unitId: 'electricity-u5', lesson: eSolenoids, uz: eSolenoidsUz, title: 'Solenoidlar va elektromagnitlar', tagline: 'Oʻchiriladigan magnitga aylanadigan gʻaltaklar', prediction: { en: 'A crane lifts a car with a magnet and then drops it at the flick of a switch. What kind of magnet do you think it uses?', uz: 'Kran mashinani magnit bilan koʻtaradi, soʻng kalitni bosish bilan tashlab yuboradi. Sizningcha, u qanday magnitdan foydalanadi?' } },
  { unitId: 'electricity-u5', lesson: eMotors, uz: eMotorsUz, title: 'Elektr motorlari', tagline: 'Tokni aylanishga aylantirish', prediction: { en: 'You reverse the battery connections to a small electric motor. What do you think will happen?', uz: 'Kichik elektr motoriga batareya ulanishlarini teskari qilasiz. Sizningcha, nima sodir boʻladi?' } },
  { unitId: 'electricity-u5', lesson: eLenz, uz: eLenzUz, title: 'Lens qonuni va uyurmaviy toklar', tagline: 'Induksiyalangan toklar doim qarshilik koʻrsatadi', prediction: { en: 'A strong magnet is dropped down a copper pipe. Copper is not magnetic. Do you think the magnet falls normally, faster or slower?', uz: 'Kuchli magnit mis quvurga tashlanadi. Mis magnitli emas. Sizningcha, magnit odatdagidek, tezroq yoki sekinroq tushadimi?' } },
];
