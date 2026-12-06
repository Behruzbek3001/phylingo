import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 2 (unit “Current, Voltage and Resistance”): drift velocity, internal resistance, sensors. */

// ─────────────────────────────── Drift Velocity ───────────────────────────────

const driftQs = bank('e-drift-velocity', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the drift velocity of electrons in a wire?', o: ['Their average speed along the wire when a current flows', 'The speed at which electricity reaches a lamp', 'The speed of light in copper', 'Their random thermal speed'], e: 'Electrons jiggle randomly at high speed, but a current adds a slow overall drift along the wire — often less than a millimetre per second.', h: 'Average movement along the wire.' },
    uz: { p: 'Simdagi elektronlarning dreyf tezligi nima?', o: ['Tok oqayotganda ularning sim boʻylab oʻrtacha tezligi', 'Elektr lampaga yetib boradigan tezlik', 'Misda yorugʻlik tezligi', 'Ularning tartibsiz issiqlik tezligi'], e: 'Elektronlar katta tezlikda tartibsiz titraydi, lekin tok sim boʻylab sekin umumiy siljish qoʻshadi — koʻpincha soniyasiga bir millimetrdan kam.', h: 'Sim boʻylab oʻrtacha harakat.' },
  },
  // 2
  {
    t: 'match', d: 2,
    en: { p: 'Match each symbol in I = n A v q with its meaning.', pairs: [['n', 'number of charge carriers per cubic metre'], ['A', 'cross-sectional area of the conductor'], ['v', 'drift velocity'], ['q', 'charge on each carrier']], e: 'The current is the charge passing a point each second: how many carriers there are, how big the wire is, how fast they drift and how much charge each carries.', h: 'Carriers, area, speed, charge.' },
    uz: { p: 'I = n A v q dagi har bir belgini uning maʼnosi bilan moslang.', pairs: [['n', 'kub metrdagi zaryad tashuvchilar soni'], ['A', 'oʻtkazgichning koʻndalang kesim yuzasi'], ['v', 'dreyf tezligi'], ['q', 'har bir tashuvchidagi zaryad']], e: 'Tok — har soniyada nuqtadan oʻtadigan zaryad: tashuvchilar qancha, sim qanchalik katta, ular qanchalik tez siljiydi va har biri qancha zaryad tashiydi.', h: 'Tashuvchilar, yuza, tezlik, zaryad.' },
  },
  // 3
  {
    t: 'num', a: 7.35e-5, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A copper wire of cross-sectional area 1.0 mm² carries 1.0 A. Copper has 8.5 × 10²⁸ free electrons per m³. What is the drift velocity? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 1.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '≈ 7.35 × 10⁻⁵ m/s'], e: 'Less than a tenth of a millimetre per second — slower than a snail.', h: '1 mm² = 1.0 × 10⁻⁶ m².' },
    uz: { p: 'Koʻndalang kesim yuzasi 1.0 mm² boʻlgan mis sim 1.0 A tok oʻtkazadi. Misda m³ ga 8.5 × 10²⁸ erkin elektron bor. Dreyf tezligi qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 1.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '≈ 7.35 × 10⁻⁵ m/s'], e: 'Soniyasiga millimetrning oʻndan biridan kam — shilliqqurtdan ham sekin.', h: '1 mm² = 1.0 × 10⁻⁶ m².' },
  },
  // 4
  {
    t: 'num', a: 3.8, u: 'h', d: 3, tol: 0.03,
    en: { p: 'At 7.35 × 10⁻⁵ m/s, how long would one electron take to drift 1.0 m along the wire, in hours?', s: ['t = d / v = 1.0 / 7.35 × 10⁻⁵ ≈ 13 600 s', 't = 13 600 / 3600', '≈ 3.8 h'], e: 'Yet a lamp lights the instant you press the switch — so the electrons themselves cannot be what travels quickly.', h: 'Time = distance ÷ speed, then convert.' },
    uz: { p: '7.35 × 10⁻⁵ m/s tezlikda bitta elektron sim boʻylab 1.0 m siljishi uchun necha soat kerak boʻlardi?', s: ['t = d / v = 1.0 / 7.35 × 10⁻⁵ ≈ 13 600 s', 't = 13 600 / 3600', '≈ 3.8 soat'], e: 'Lekin lampa tugmani bosgan zahotingiz yonadi — demak tez harakatlanayotgan narsa elektronlarning oʻzi boʻla olmaydi.', h: 'Vaqt = masofa ÷ tezlik, soʻng aylantiring.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'If electrons drift so slowly, why does a lamp light almost instantly when you flip the switch?', o: ['The wire is already full of electrons; the electric field that pushes them all travels along the wire at nearly the speed of light', 'Electrons actually travel at the speed of light', 'The lamp stores electrons ready to use', 'The switch sends electrons at high speed'], e: 'Like water in a full hose, every electron starts moving almost at once, including those already inside the lamp filament.', h: 'Think of a hose already full of water.' },
    uz: { p: 'Agar elektronlar shunchalik sekin siljisa, nima uchun kalitni bosganingizda lampa deyarli bir zumda yonadi?', o: ['Sim allaqachon elektronlarga toʻla; ularning hammasini itaradigan elektr maydon sim boʻylab deyarli yorugʻlik tezligida tarqaladi', 'Elektronlar aslida yorugʻlik tezligida harakatlanadi', 'Lampa foydalanishga tayyor elektronlarni saqlaydi', 'Kalit elektronlarni katta tezlikda yuboradi'], e: 'Toʻla shlangdagi suv kabi, har bir elektron, jumladan lampa tolasi ichidagilar ham deyarli bir vaqtda harakatlana boshlaydi.', h: 'Allaqachon suvga toʻla shlangni oʻylang.' },
  },
  // 6
  {
    t: 'num', a: 2.21e-4, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'The same 1.0 mm² copper wire now carries 3.0 A. What is the new drift velocity? (Before: 7.35 × 10⁻⁵ m/s at 1.0 A.)', s: ['v ∝ I for the same wire', 'v = 3 × 7.35 × 10⁻⁵', '≈ 2.21 × 10⁻⁴ m/s'], e: 'Three times the current needs three times the drift speed through the same area.', h: 'v ∝ I.' },
    uz: { p: 'Oʻsha 1.0 mm² mis sim endi 3.0 A oʻtkazadi. Yangi dreyf tezligi qancha? (Avval: 1.0 A da 7.35 × 10⁻⁵ m/s.)', s: ['Bir xil sim uchun v ∝ I', 'v = 3 × 7.35 × 10⁻⁵', '≈ 2.21 × 10⁻⁴ m/s'], e: 'Bir xil yuza orqali uch baravar tok uch baravar dreyf tezligini talab qiladi.', h: 'v ∝ I.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For the same current, electrons drift more slowly in a thick wire than in a thin one.', e: 'True. v = I / (nAq): a larger area A means a smaller drift velocity.', h: 'A is in the denominator.' },
    uz: { p: 'Bir xil tokda elektronlar qalin simda ingichka simdagidan sekinroq siljiydi.', e: 'Toʻgʻri. v = I / (nAq): kattaroq A kichikroq dreyf tezligini bildiradi.', h: 'A maxrajda.' },
  },
  // 8
  {
    t: 'num', a: 6.25e18, u: '', d: 2, tol: 0.01,
    en: { p: 'How many electrons pass a point each second in a current of 1.0 A? (e = 1.6 × 10⁻¹⁹ C)', s: ['Charge per second = 1.0 C', 'n = 1.0 / 1.6 × 10⁻¹⁹', '= 6.25 × 10¹⁸'], e: 'Six million million million electrons every second — yet each one drifts only a tiny distance.', h: '1 A = 1 C/s.' },
    uz: { p: '1.0 A tokda har soniyada nuqtadan nechta elektron oʻtadi? (e = 1.6 × 10⁻¹⁹ C)', s: ['Soniyadagi zaryad = 1.0 C', 'n = 1.0 / 1.6 × 10⁻¹⁹', '= 6.25 × 10¹⁸'], e: 'Har soniyada olti million million million elektron — lekin har biri juda kichik masofaga siljiydi.', h: '1 A = 1 C/s.' },
  },
  // 9
  {
    t: 'num', a: 62.5, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A semiconductor has only 1.0 × 10²⁰ charge carriers per m³. A sample of area 1.0 mm² carries 1.0 mA. What is the drift velocity? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 1.0 × 10⁻³ / (1.0 × 10²⁰ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '= 62.5 m/s'], e: 'With far fewer carriers, they must drift far faster to carry even a small current.', h: 'Same formula, much smaller n.' },
    uz: { p: 'Yarimoʻtkazgichda m³ ga atigi 1.0 × 10²⁰ zaryad tashuvchi bor. Yuzasi 1.0 mm² boʻlgan namuna 1.0 mA oʻtkazadi. Dreyf tezligi qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 1.0 × 10⁻³ / (1.0 × 10²⁰ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '= 62.5 m/s'], e: 'Tashuvchilar ancha kam boʻlganda, hatto kichik tokni tashish uchun ham ular ancha tez siljishi kerak.', h: 'Xuddi shu formula, ancha kichik n.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are metals much better conductors than semiconductors?', o: ['Metals have vastly more free charge carriers per cubic metre', 'Electrons in metals are faster', 'Metal electrons have more charge', 'Semiconductors have no electrons'], e: 'Copper has about 10²⁹ free electrons per m³; a typical semiconductor has around 10²⁰ or fewer.', h: 'Compare n.' },
    uz: { p: 'Nima uchun metallar yarimoʻtkazgichlardan ancha yaxshi oʻtkazgichlar?', o: ['Metallarda kub metrga beqiyos koʻproq erkin zaryad tashuvchilar bor', 'Metallardagi elektronlar tezroq', 'Metall elektronlarida zaryad koʻproq', 'Yarimoʻtkazgichlarda elektronlar yoʻq'], e: 'Misda m³ ga taxminan 10²⁹ erkin elektron bor; odatiy yarimoʻtkazgichda taxminan 10²⁰ yoki undan kam.', h: 'n ni solishtiring.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains current in a wire. Which line is wrong?', lines: ['A metal contains many free electrons', 'A voltage creates an electric field that makes them drift', 'The electrons race from the battery to the lamp at nearly the speed of light', 'The current is the rate at which charge passes a point'], e: 'The electrons DRIFT slowly (fractions of a millimetre per second). It is the field — the signal to move — that travels at nearly the speed of light.', h: 'What is fast and what is slow?' },
    uz: { p: 'Oʻquvchi simdagi tokni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Metallda koʻp erkin elektronlar bor', 'Kuchlanish ularni siljitadigan elektr maydon hosil qiladi', 'Elektronlar batareyadan lampaga deyarli yorugʻlik tezligida yuguradi', 'Tok — zaryadning nuqtadan oʻtish tezligi'], e: 'Elektronlar sekin SILJIYDI (soniyasiga millimetrning qismlari). Deyarli yorugʻlik tezligida tarqaladigani — maydon, yaʼni harakatlanish signali.', h: 'Nima tez va nima sekin?' },
  },
  // 12
  {
    t: 'num', a: 2.72, u: 'A', d: 2, tol: 0.02,
    en: { p: 'Copper (n = 8.5 × 10²⁸ m⁻³) wire of area 2.0 mm² has electrons drifting at 1.0 × 10⁻⁴ m/s. What is the current? (e = 1.6 × 10⁻¹⁹ C)', s: ['I = n A v e', '= 8.5 × 10²⁸ × 2.0 × 10⁻⁶ × 1.0 × 10⁻⁴ × 1.6 × 10⁻¹⁹', '≈ 2.72 A'], e: 'A typical current for a kettle flex — from a drift of a tenth of a millimetre per second.', h: 'Multiply all four.' },
    uz: { p: 'Yuzasi 2.0 mm² boʻlgan mis (n = 8.5 × 10²⁸ m⁻³) simda elektronlar 1.0 × 10⁻⁴ m/s tezlikda siljiydi. Tok qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['I = n A v e', '= 8.5 × 10²⁸ × 2.0 × 10⁻⁶ × 1.0 × 10⁻⁴ × 1.6 × 10⁻¹⁹', '≈ 2.72 A'], e: 'Choynak shnuri uchun odatiy tok — soniyasiga millimetrning oʻndan biri siljishdan.', h: 'Toʻrttasini koʻpaytiring.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'If the same current flows through a wire with half the cross-sectional area, the drift velocity is multiplied by ___.', e: 'v ∝ 1/A, so halving A doubles v: a factor of 2.', h: 'v = I / (nAq).' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar bir xil tok koʻndalang kesim yuzasi yarmicha boʻlgan simdan oqsa, dreyf tezligi ___ ga koʻpaytiriladi.', e: 'v ∝ 1/A, shuning uchun A ni ikki baravar kamaytirish v ni ikki baravar oshiradi: 2 koʻpaytuvchi.', h: 'v = I / (nAq).' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A thin wire is joined in series to a thick wire of the same metal. Where is the drift velocity larger?', o: ['In the thin wire, because the same current passes through a smaller area', 'In the thick wire', 'It is the same in both', 'There is no drift in a series circuit'], e: 'In series the current is the same everywhere, so where A is smaller, v must be larger. Like a river speeding up through a narrow gorge.', h: 'Same I, different A.' },
    uz: { p: 'Ingichka sim xuddi shu metalldan qalin simga ketma-ket ulangan. Dreyf tezligi qayerda kattaroq?', o: ['Ingichka simda, chunki bir xil tok kichikroq yuzadan oʻtadi', 'Qalin simda', 'Ikkalasida bir xil', 'Ketma-ket zanjirda dreyf yoʻq'], e: 'Ketma-ket ulanganda tok hamma joyda bir xil, shuning uchun A kichikroq joyda v kattaroq boʻlishi kerak. Tor daradan tezlashib oqadigan daryo kabi.', h: 'Bir xil I, turli A.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The drift velocity of electrons in a wire is about the same as their random thermal speed.', e: 'False. Their random speeds are about 10⁵–10⁶ m/s, while the drift is only around 10⁻⁴ m/s — billions of times slower.', h: 'Jiggling versus drifting.' },
    uz: { p: 'Simdagi elektronlarning dreyf tezligi ularning tartibsiz issiqlik tezligi bilan taxminan bir xil.', e: 'Notoʻgʻri. Ularning tartibsiz tezliklari taxminan 10⁵–10⁶ m/s, dreyf esa atigi taxminan 10⁻⁴ m/s — milliardlab baravar sekinroq.', h: 'Titrash va siljish.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a wire get warm when a current flows?', o: ['Drifting electrons collide with the vibrating metal ions, giving them energy', 'Electrons rub against the insulation', 'The current creates new atoms', 'The voltage heats the wire directly with no particles involved'], e: 'Each collision transfers some of the energy the field gave the electron to the lattice, raising its temperature. This is the origin of resistance.', h: 'Collisions with ions.' },
    uz: { p: 'Nima uchun tok oqqanda sim qiziydi?', o: ['Siljiyotgan elektronlar tebranayotgan metall ionlari bilan toʻqnashib, ularga energiya beradi', 'Elektronlar izolyatsiyaga ishqalanadi', 'Tok yangi atomlar yaratadi', 'Kuchlanish simni zarralarsiz bevosita isitadi'], e: 'Har bir toʻqnashuv maydon elektronga bergan energiyaning bir qismini panjaraga uzatib, uning haroratini oshiradi. Qarshilikning kelib chiqishi shu.', h: 'Ionlar bilan toʻqnashuvlar.' },
  },
  // 17
  {
    t: 'order', d: 2,
    en: { p: 'Put the events in order when a switch in a circuit is closed.', items: ['The switch completes the circuit', 'An electric field spreads round the circuit at nearly the speed of light', 'Free electrons everywhere in the circuit start to drift', 'Electrons in the lamp filament collide with ions and heat it', 'The filament glows'], e: 'The lamp lights within billionths of a second, even though no electron from the switch has reached it.', h: 'Switch, field, drift, collisions, glow.' },
    uz: { p: 'Zanjirdagi kalit yopilganda sodir boʻladigan hodisalarni tartiblang.', items: ['Kalit zanjirni tutashtiradi', 'Elektr maydon zanjir boʻylab deyarli yorugʻlik tezligida tarqaladi', 'Zanjirning hamma joyidagi erkin elektronlar siljiy boshlaydi', 'Lampa tolasidagi elektronlar ionlar bilan toʻqnashib, uni qizdiradi', 'Tola yonadi'], e: 'Lampa soniyaning milliarddan birlarida yonadi, garchi kalitdan birorta elektron unga yetib bormagan boʻlsa ham.', h: 'Kalit, maydon, siljish, toʻqnashuvlar, yonish.' },
  },
  // 18
  {
    t: 'num', a: 1.47e-4, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A 2.0 A current flows through copper wire (n = 8.5 × 10²⁸ m⁻³) of area 1.0 mm². What is the drift velocity? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 2.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '≈ 1.47 × 10⁻⁴ m/s'], e: 'Double the current, double the drift: twice the 1.0 A value.', h: 'v = I / (nAe).' },
    uz: { p: 'Yuzasi 1.0 mm² boʻlgan mis simdan (n = 8.5 × 10²⁸ m⁻³) 2.0 A tok oqadi. Dreyf tezligi qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['v = I / (n A e)', '= 2.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', '≈ 1.47 × 10⁻⁴ m/s'], e: 'Ikki baravar tok — ikki baravar dreyf: 1.0 A dagi qiymatning ikki baravari.', h: 'v = I / (nAe).' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In alternating current (AC), the electrons reverse direction 100 times a second. What do they mostly do?', o: ['Jiggle back and forth by tiny distances, without making any overall progress along the wire', 'Travel steadily from the power station to your home', 'Stop moving completely', 'Move at the speed of light'], e: 'Energy is still delivered to the appliance, because the field does work on the electrons wherever they are.', h: 'Forward, back, forward, back…' },
    uz: { p: 'Oʻzgaruvchan tokda (AC) elektronlar soniyasiga 100 marta yoʻnalishini oʻzgartiradi. Ular asosan nima qiladi?', o: ['Sim boʻylab umumiy siljishsiz kichik masofalarda oldinga-orqaga titraydi', 'Elektr stansiyasidan uyingizgacha barqaror harakatlanadi', 'Butunlay toʻxtaydi', 'Yorugʻlik tezligida harakatlanadi'], e: 'Energiya baribir asbobga yetkaziladi, chunki maydon elektronlar qayerda boʻlmasin, ular ustida ish bajaradi.', h: 'Oldinga, orqaga, oldinga, orqaga…' },
  },
  // 20
  {
    t: 'num', a: 5e-5, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a purple crystal is placed on filter paper soaked in salt solution, with a voltage across the paper. The coloured ions move 6.0 mm towards one electrode in 120 s. What is their drift velocity?', s: ['v = d / t', '= 6.0 × 10⁻³ / 120', '= 5.0 × 10⁻⁵ m/s'], e: 'This lets you SEE charge carriers drifting — and they turn out to be about as slow as electrons in a wire.', h: 'Convert mm to m.' },
    uz: { p: 'Amaliy: tuz eritmasiga hoʻllangan filtr qogʻozga binafsharang kristall qoʻyiladi va qogʻozga kuchlanish beriladi. Rangli ionlar 120 s da bir elektrodga qarab 6.0 mm siljiydi. Ularning dreyf tezligi qancha?', s: ['v = d / t', '= 6.0 × 10⁻³ / 120', '= 5.0 × 10⁻⁵ m/s'], e: 'Bu zaryad tashuvchilarning siljishini KOʻRISH imkonini beradi — va ular simdagi elektronlar kabi sekin ekan.', h: 'mm ni m ga aylantiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in that experiment, how could you show that the ions’ speed depends on the electric field?', o: ['Repeat with a higher voltage across the same paper and check that the colour moves faster', 'Use a bigger crystal', 'Use thicker paper', 'Time it with your eyes closed'], e: 'A bigger voltage over the same length gives a stronger field, which should increase the drift velocity.', h: 'Change one thing: the field.' },
    uz: { p: 'Amaliy: oʻsha tajribada ionlar tezligi elektr maydonga bogʻliq ekanini qanday koʻrsatish mumkin?', o: ['Oʻsha qogʻozga yuqoriroq kuchlanish berib takrorlash va rang tezroq siljishini tekshirish', 'Kattaroq kristalldan foydalanish', 'Qalinroq qogʻozdan foydalanish', 'Koʻzni yumib vaqtni oʻlchash'], e: 'Bir xil uzunlikdagi kattaroq kuchlanish kuchliroq maydon beradi, bu dreyf tezligini oshirishi kerak.', h: 'Bitta narsani oʻzgartiring: maydonni.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In a metal, the charge carriers are free electrons.', e: 'True. In salt solutions and gases, ions carry charge too; in semiconductors, both electrons and “holes” do.', h: 'Metals have a sea of electrons.' },
    uz: { p: 'Metallda zaryad tashuvchilar — erkin elektronlar.', e: 'Toʻgʻri. Tuz eritmalari va gazlarda ionlar ham zaryad tashiydi; yarimoʻtkazgichlarda esa ham elektronlar, ham “teshiklar”.', h: 'Metallarda elektronlar dengizi bor.' },
  },
  // 23
  {
    t: 'num', a: 1.6, u: 'A', d: 2,
    en: { p: 'In a solution, 1.0 × 10¹⁹ singly charged ions pass a point each second. What current is this? (e = 1.6 × 10⁻¹⁹ C)', s: ['I = number per second × charge each', '= 1.0 × 10¹⁹ × 1.6 × 10⁻¹⁹', '= 1.6 A'], e: 'Current is charge per second, whatever the carriers are.', h: 'Charge passing per second.' },
    uz: { p: 'Eritmada har soniyada nuqtadan 1.0 × 10¹⁹ ta bir zaryadli ion oʻtadi. Bu qanday tok? (e = 1.6 × 10⁻¹⁹ C)', s: ['I = soniyadagi soni × har birining zaryadi', '= 1.0 × 10¹⁹ × 1.6 × 10⁻¹⁹', '= 1.6 A'], e: 'Tashuvchilar qanday boʻlmasin, tok — soniyadagi zaryad.', h: 'Soniyada oʻtadigan zaryad.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two wires of the same metal carry the same current. Wire A has twice the diameter of wire B. How do their drift velocities compare?', o: ['v_A is a quarter of v_B', 'v_A is half of v_B', 'They are equal', 'v_A is twice v_B'], e: 'Area goes with diameter squared, so A has four times the area and a quarter of the drift velocity.', h: 'Area ∝ diameter².' },
    uz: { p: 'Bir xil metalldan ikki sim bir xil tok oʻtkazadi. A simning diametri B nikidan ikki baravar katta. Ularning dreyf tezliklari qanday solishtiriladi?', o: ['v_A — v_B ning choragi', 'v_A — v_B ning yarmi', 'Ular teng', 'v_A — v_B dan ikki baravar katta'], e: 'Yuza diametr kvadratiga bogʻliq, shuning uchun A ning yuzasi toʻrt baravar katta va dreyf tezligi chorak.', h: 'Yuza ∝ diametr².' },
  },
  // 25
  {
    t: 'num', a: 0.25, u: '', d: 2,
    en: { p: 'By what factor does the drift velocity change if the wire diameter is doubled but the current stays the same?', s: ['Area ∝ d², so doubling d multiplies A by 4', 'v ∝ 1/A', 'Factor = 1/4 = 0.25'], e: 'A thicker cable lets the same current flow with slower electrons — and less heating per metre.', h: 'Square, then invert.' },
    uz: { p: 'Agar sim diametri ikki baravar oshirilsa, lekin tok oʻzgarmasa, dreyf tezligi qanday koʻpaytuvchiga oʻzgaradi?', s: ['Yuza ∝ d², demak d ni ikki baravar oshirish A ni 4 ga koʻpaytiradi', 'v ∝ 1/A', 'Koʻpaytuvchi = 1/4 = 0.25'], e: 'Qalinroq kabel bir xil tokni sekinroq elektronlar bilan — va har metrda kamroq qizish bilan — oʻtkazadi.', h: 'Kvadratga oshiring, soʻng teskarisini oling.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In a series circuit, the current is the same everywhere even if the wires have different thicknesses.', e: 'True. Charge cannot pile up anywhere, so the same charge per second passes every point; only the drift velocity differs.', h: 'Charge is conserved.' },
    uz: { p: 'Ketma-ket zanjirda simlar qalinligi turlicha boʻlsa ham, tok hamma joyda bir xil.', e: 'Toʻgʻri. Zaryad hech qayerda toʻplana olmaydi, shuning uchun har bir nuqtadan soniyada bir xil zaryad oʻtadi; faqat dreyf tezligi farq qiladi.', h: 'Zaryad saqlanadi.' },
  },
]);

export const eDriftVelocity: Lesson = {
  id: 'e-drift-velocity',
  title: 'Drift Velocity',
  tagline: 'Why slow electrons give instant light',
  level: 3,
  hook: 'Flip a switch and the lamp lights instantly. Yet the electrons in the wire crawl along at less than a millimetre per second — slower than a snail. How can both be true?',
  teaser: 'Next time: why a battery’s voltage drops when it works hard.',
  concepts: [
    { heading: 'Drifting electrons', body: 'Free electrons in a metal jiggle randomly at enormous speeds. A voltage adds a tiny overall **drift** along the wire. The **drift velocity** in a household wire is typically around **0.1 mm/s**.' },
    { heading: 'The current equation', body: 'Current is charge passing per second: **I = n A v q**, where **n** is the number of carriers per m³, **A** the cross-sectional area, **v** the drift velocity and **q** the charge on each carrier. Copper has n ≈ 8.5 × 10²⁸ m⁻³.' },
    { heading: 'Consequences', body: 'For the same current, a **thinner** wire has a **faster** drift. Metals have huge n, so electrons drift slowly; **semiconductors** have far fewer carriers, which must drift much faster. Collisions of drifting electrons with ions heat the wire — the origin of resistance.' },
    { heading: 'Why lamps light instantly', body: 'The wire is already **full** of electrons. Closing the switch sends an **electric field** round the circuit at nearly the speed of light, so every electron starts drifting at once — including those already in the lamp.' },
  ],
  formulas: [
    {
      name: 'Current and drift velocity',
      expr: 'I = n A v q',
      vars: [
        { sym: 'I', meaning: 'current', unit: 'A' },
        { sym: 'n', meaning: 'number of charge carriers per unit volume', unit: 'm⁻³' },
        { sym: 'A', meaning: 'cross-sectional area', unit: 'm²' },
        { sym: 'v', meaning: 'drift velocity', unit: 'm/s' },
        { sym: 'q', meaning: 'charge on each carrier', unit: 'C' },
      ],
      note: 'For electrons q = e = 1.6 × 10⁻¹⁹ C. 1 mm² = 1.0 × 10⁻⁶ m².',
    },
  ],
  visual: { kind: 'circuit', caption: 'A simple circuit. The current is the same all round it, but where the wire narrows, the charge carriers must drift faster.' },
  worked: {
    title: 'Electrons in a copper wire',
    steps: ['I = 1.0 A, A = 1.0 mm² = 1.0 × 10⁻⁶ m², n = 8.5 × 10²⁸ m⁻³', 'v = I / (nAe) = 1.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', 'v ≈ 7.35 × 10⁻⁵ m/s', 'About 3.8 hours to drift one metre'],
  },
  objectives: ['Distinguish drift velocity from random thermal motion and from the speed of the electrical signal', 'Use I = nAvq to calculate drift velocities and currents', 'Compare charge carrier densities in metals and semiconductors'],
  realWorld: 'Chip designers worry about “electromigration”: in nanometre-thin wires inside processors, electrons drift so fast that they slowly push metal atoms along, eventually breaking the wire.',
  questions: driftQs.questions,
  review: ['Electrons drift slowly: about 0.1 mm/s.', 'I = nAvq.', 'Thinner wire or fewer carriers → faster drift.', 'The field, not the electrons, travels at nearly light speed.'],
};

export const eDriftVelocityUz: LessonPack = {
  c: [
    ['Siljiyotgan elektronlar', 'Metalldagi erkin elektronlar ulkan tezliklarda tartibsiz titraydi. Kuchlanish sim boʻylab kichik umumiy **siljish** qoʻshadi. Uy simidagi **dreyf tezligi** odatda taxminan **0.1 mm/s**.'],
    ['Tok tenglamasi', 'Tok — soniyada oʻtadigan zaryad: **I = n A v q**, bunda **n** — m³ dagi tashuvchilar soni, **A** — koʻndalang kesim yuzasi, **v** — dreyf tezligi va **q** — har bir tashuvchidagi zaryad. Misda n ≈ 8.5 × 10²⁸ m⁻³.'],
    ['Oqibatlar', 'Bir xil tokda **ingichkaroq** simda siljish **tezroq**. Metallarda n ulkan, shuning uchun elektronlar sekin siljiydi; **yarimoʻtkazgichlarda** tashuvchilar ancha kam va ular ancha tez siljishi kerak. Siljiyotgan elektronlarning ionlar bilan toʻqnashuvi simni isitadi — qarshilikning kelib chiqishi.'],
    ['Nima uchun lampalar bir zumda yonadi', 'Sim allaqachon elektronlarga **toʻla**. Kalitni yopish zanjir boʻylab deyarli yorugʻlik tezligida **elektr maydon** yuboradi, shuning uchun har bir elektron — jumladan lampadagilar ham — birdaniga siljiy boshlaydi.'],
  ],
  f: [{ n: 'Tok va dreyf tezligi', v: ['tok', 'hajm birligidagi zaryad tashuvchilar soni', 'koʻndalang kesim yuzasi', 'dreyf tezligi', 'har bir tashuvchidagi zaryad'], note: 'Elektronlar uchun q = e = 1.6 × 10⁻¹⁹ C. 1 mm² = 1.0 × 10⁻⁶ m².' }],
  cap: 'Oddiy zanjir. Tok uning hamma joyida bir xil, lekin sim torayadigan joyda zaryad tashuvchilar tezroq siljishi kerak.',
  w: { t: 'Mis simdagi elektronlar', s: ['I = 1.0 A, A = 1.0 mm² = 1.0 × 10⁻⁶ m², n = 8.5 × 10²⁸ m⁻³', 'v = I / (nAe) = 1.0 / (8.5 × 10²⁸ × 1.0 × 10⁻⁶ × 1.6 × 10⁻¹⁹)', 'v ≈ 7.35 × 10⁻⁵ m/s', 'Bir metr siljish uchun taxminan 3.8 soat'] },
  obj: ['Dreyf tezligini tartibsiz issiqlik harakatidan va elektr signal tezligidan farqlash', 'Dreyf tezliklari va toklarni hisoblash uchun I = nAvq dan foydalanish', 'Metallar va yarimoʻtkazgichlardagi zaryad tashuvchilar zichligini solishtirish'],
  rw: 'Mikrosxema konstruktorlari “elektromigratsiya”dan xavotirlanadi: protsessorlar ichidagi nanometr yupqaligidagi simlarda elektronlar shunchalik tez siljiydiki, metall atomlarini asta-sekin surib, oxir-oqibat simni uzadi.',
  r: ['Elektronlar sekin siljiydi: taxminan 0.1 mm/s.', 'Tok formulasi: I = nAvq.', 'Ingichkaroq sim yoki kamroq tashuvchi → tezroq siljish.', 'Deyarli yorugʻlik tezligida elektronlar emas, maydon tarqaladi.'],
  hk: 'Kalitni bosing — lampa bir zumda yonadi. Lekin simdagi elektronlar soniyasiga bir millimetrdan kam — shilliqqurtdan ham sekin sudraladi. Qanday qilib ikkalasi ham toʻgʻri boʻlishi mumkin?',
  tz: 'Keyingi safar: nima uchun batareya kuchli ishlaganda kuchlanishi pasayadi.',
  q: driftQs.uz,
};

// ─────────────────────────────── Internal Resistance ───────────────────────────────

const irQs = bank('e-internal-resistance', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the internal resistance of a cell?', o: ['The resistance of the materials inside the cell itself, which wastes some energy as current flows', 'The resistance of the wires connected to it', 'The resistance of the lamp it powers', 'A resistor added to protect it'], e: 'Charge must flow through the chemicals inside the cell too, and they resist it. Some energy is turned into heat inside the cell.', h: 'Inside the cell.' },
    uz: { p: 'Elementning ichki qarshiligi nima?', o: ['Elementning oʻzi ichidagi materiallarning qarshiligi, u tok oqqanda energiyaning bir qismini isrof qiladi', 'Unga ulangan simlarning qarshiligi', 'U taʼminlaydigan lampaning qarshiligi', 'Uni himoya qilish uchun qoʻshilgan rezistor'], e: 'Zaryad elementning ichidagi kimyoviy moddalar orqali ham oqishi kerak va ular qarshilik koʻrsatadi. Energiyaning bir qismi element ichida issiqlikka aylanadi.', h: 'Element ichida.' },
  },
  // 2
  {
    t: 'num', a: 1, u: 'A', d: 2,
    en: { p: 'A cell has emf 6.0 V and internal resistance 0.50 Ω. It is connected to a 5.5 Ω resistor. What current flows?', s: ['I = ε / (R + r)', '= 6.0 / (5.5 + 0.50)', '= 1 A'], e: 'The internal resistance adds to the external resistance, just like a resistor in series.', h: 'Total resistance = R + r.' },
    uz: { p: 'Elementning EYK si 6.0 V, ichki qarshiligi 0.50 Ω. U 5.5 Ω rezistorga ulangan. Qanday tok oqadi?', s: ['I = ε / (R + r)', '= 6.0 / (5.5 + 0.50)', '= 1 A'], e: 'Ichki qarshilik tashqi qarshilikka ketma-ket ulangan rezistor kabi qoʻshiladi.', h: 'Umumiy qarshilik = R + r.' },
  },
  // 3
  {
    t: 'num', a: 5.5, u: 'V', d: 2,
    en: { p: 'In that circuit (I = 1.0 A, R = 5.5 Ω), what is the terminal potential difference across the cell?', s: ['V = I R', '= 1.0 × 5.5', '= 5.5 V'], e: 'Less than the 6.0 V emf: 0.5 V is “lost” driving current through the cell itself.', h: 'The pd across the external resistor.' },
    uz: { p: 'Oʻsha zanjirda (I = 1.0 A, R = 5.5 Ω) element qutblaridagi potensiallar farqi qancha?', s: ['V = I R', '= 1.0 × 5.5', '= 5.5 V'], e: '6.0 V EYK dan kam: 0.5 V tokni elementning oʻzi orqali haydashga “yoʻqotiladi”.', h: 'Tashqi rezistordagi kuchlanish.' },
  },
  // 4
  {
    t: 'num', a: 0.5, u: 'V', d: 1,
    en: { p: 'How many “lost volts” are there across the 0.50 Ω internal resistance when 1.0 A flows?', s: ['Lost volts = I r', '= 1.0 × 0.50', '= 0.5 V'], e: 'This energy per coulomb heats the inside of the cell instead of doing useful work outside.', h: 'Lost volts = Ir.' },
    uz: { p: '1.0 A oqqanda 0.50 Ω ichki qarshilikda qancha “yoʻqotilgan volt” bor?', s: ['Yoʻqotilgan volt = I r', '= 1.0 × 0.50', '= 0.5 V'], e: 'Kulonga toʻgʻri keladigan bu energiya tashqarida foydali ish bajarish oʻrniga element ichini isitadi.', h: 'Yoʻqotilgan volt = Ir.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'When no current flows, the terminal potential difference of a cell equals its emf.', e: 'True. With I = 0 there are no lost volts: V = ε − Ir = ε.', h: 'Ir = 0.' },
    uz: { p: 'Tok oqmaganda element qutblaridagi potensiallar farqi uning EYK siga teng.', e: 'Toʻgʻri. I = 0 boʻlganda yoʻqotilgan volt yoʻq: V = ε − Ir = ε.', h: 'Ir = 0.' },
  },
  // 6
  {
    t: 'num', a: 12, u: 'A', d: 2,
    en: { p: 'The 6.0 V cell with 0.50 Ω internal resistance is short-circuited by a thick wire of negligible resistance. What current flows?', s: ['I = ε / r', '= 6.0 / 0.50', '= 12 A'], e: 'The internal resistance is all that limits the current — which is why short-circuiting a battery can make it dangerously hot.', h: 'R = 0.' },
    uz: { p: 'Ichki qarshiligi 0.50 Ω boʻlgan 6.0 V element qarshiligi juda kichik qalin sim bilan qisqa tutashtiriladi. Qanday tok oqadi?', s: ['I = ε / r', '= 6.0 / 0.50', '= 12 A'], e: 'Tokni faqat ichki qarshilik cheklaydi — shuning uchun batareyani qisqa tutashtirish uni xavfli darajada qizdirishi mumkin.', h: 'R = 0.' },
  },
  // 7
  {
    t: 'num', a: 4, u: 'V', d: 3,
    en: { p: 'A 12 V car battery has an internal resistance of 0.040 Ω. While starting, the motor draws 200 A. What is the terminal pd?', s: ['V = ε − I r', '= 12 − 200 × 0.040 = 12 − 8.0', '= 4 V'], e: 'With so large a current, even a tiny internal resistance loses most of the voltage — so lights and the radio dim while the engine turns over.', h: 'V = ε − Ir.' },
    uz: { p: '12 V avtomobil akkumulyatorining ichki qarshiligi 0.040 Ω. Ishga tushirishda motor 200 A oladi. Qutblardagi kuchlanish qancha?', s: ['V = ε − I r', '= 12 − 200 × 0.040 = 12 − 8.0', '= 4 V'], e: 'Bunday katta tokda hatto juda kichik ichki qarshilik ham kuchlanishning koʻp qismini yoʻqotadi — shuning uchun dvigatel aylantirilayotganda chiroqlar va radio xiralashadi.', h: 'V = ε − Ir.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do a car’s headlights dim when the starter motor is turned on?', o: ['The huge current through the battery’s internal resistance causes large lost volts, so the terminal pd falls', 'The motor steals electrons from the lights', 'The battery’s emf suddenly falls to zero', 'The lights switch to a lower setting'], e: 'The emf is unchanged; the extra Ir drop leaves less voltage for everything connected to the terminals.', h: 'Lost volts = Ir.' },
    uz: { p: 'Nima uchun starter motor yoqilganda mashina faralari xiralashadi?', o: ['Akkumulyator ichki qarshiligi orqali oʻtgan ulkan tok katta yoʻqotilgan volt beradi, shuning uchun qutblardagi kuchlanish pasayadi', 'Motor chiroqlardan elektronlarni oʻgʻirlaydi', 'Akkumulyator EYK si birdan nolga tushadi', 'Chiroqlar pastroq rejimga oʻtadi'], e: 'EYK oʻzgarmaydi; qoʻshimcha Ir pasayishi qutblarga ulangan hamma narsa uchun kamroq kuchlanish qoldiradi.', h: 'Yoʻqotilgan volt = Ir.' },
  },
  // 9
  {
    t: 'num', a: 0.5, u: 'Ω', d: 2,
    en: { p: 'A 1.5 V cell gives a terminal pd of 1.2 V when supplying 0.60 A. What is its internal resistance?', s: ['Lost volts = ε − V = 1.5 − 1.2 = 0.3 V', 'r = lost volts / I = 0.3 / 0.60', '= 0.5 Ω'], e: 'Comparing the emf with the terminal pd under load reveals the internal resistance.', h: 'r = (ε − V) / I.' },
    uz: { p: '1.5 V element 0.60 A berganda qutblaridagi kuchlanish 1.2 V. Uning ichki qarshiligi qancha?', s: ['Yoʻqotilgan volt = ε − V = 1.5 − 1.2 = 0.3 V', 'r = yoʻqotilgan volt / I = 0.3 / 0.60', '= 0.5 Ω'], e: 'EYK ni yuklama ostidagi qutb kuchlanishi bilan solishtirish ichki qarshilikni ochib beradi.', h: 'r = (ε − V) / I.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'A graph of terminal pd V against current I for a cell is a straight line. Match each feature with what it tells you.', pairs: [['Intercept on the V-axis', 'the emf ε'], ['Gradient', 'minus the internal resistance (−r)'], ['Intercept on the I-axis', 'the short-circuit current ε / r'], ['A straight line', 'r stays constant']], e: 'V = ε − Ir has the form y = c + mx, with c = ε and m = −r.', h: 'Compare V = ε − Ir with y = c + mx.' },
    uz: { p: 'Element uchun qutb kuchlanishi V ning tok I ga bogʻliqlik grafigi toʻgʻri chiziq. Har bir xususiyatni u aytadigan narsa bilan moslang.', pairs: [['V oʻqidagi kesishma', 'EYK ε'], ['Qiyalik', 'minus ichki qarshilik (−r)'], ['I oʻqidagi kesishma', 'qisqa tutashuv toki ε / r'], ['Toʻgʻri chiziq', 'r oʻzgarmas qoladi']], e: 'V = ε − Ir y = c + mx koʻrinishida, bunda c = ε va m = −r.', h: 'V = ε − Ir ni y = c + mx bilan solishtiring.' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student analyses a 9.0 V battery with r = 1.0 Ω supplying 2.0 A. Which line is wrong?', lines: ['Lost volts = I r = 2.0 × 1.0 = 2.0 V', 'Terminal pd = ε + Ir = 9.0 + 2.0 = 11 V', 'Power wasted inside = I² r = 4.0 W', 'The battery warms up a little'], e: 'The lost volts are SUBTRACTED: V = ε − Ir = 9.0 − 2.0 = 7.0 V. A battery can never deliver more than its emf.', h: 'Can the terminal pd exceed the emf?' },
    uz: { p: 'Oʻquvchi 2.0 A berayotgan, r = 1.0 Ω boʻlgan 9.0 V batareyani tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Yoʻqotilgan volt = I r = 2.0 × 1.0 = 2.0 V', 'Qutb kuchlanishi = ε + Ir = 9.0 + 2.0 = 11 V', 'Ichkarida isrof boʻlgan quvvat = I² r = 4.0 W', 'Batareya biroz qiziydi'], e: 'Yoʻqotilgan volt AYIRILADI: V = ε − Ir = 9.0 − 2.0 = 7.0 V. Batareya hech qachon oʻz EYK sidan koʻp bera olmaydi.', h: 'Qutb kuchlanishi EYK dan oshishi mumkinmi?' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for measuring a cell’s emf and internal resistance in order.', items: ['Connect the cell to a variable resistor and an ammeter, with a voltmeter across the cell', 'Record V and I for several settings of the variable resistor', 'Plot V against I', 'Read ε from the V-intercept', 'Find r from the gradient (r = −gradient)'], e: 'Using many readings and a line of best fit averages out errors in any single measurement.', h: 'Set up, measure, plot, intercept, gradient.' },
    uz: { p: 'Elementning EYK si va ichki qarshiligini oʻlchash bosqichlarini tartiblang.', items: ['Elementni oʻzgaruvchan rezistor va ampermetrga ulash, voltmetrni element qutblariga ulash', 'Oʻzgaruvchan rezistorning bir nechta holatida V va I ni yozib olish', 'V ning I ga bogʻliqlik grafigini chizish', 'V oʻqidagi kesishmadan ε ni oʻqish', 'Qiyalikdan r ni topish (r = −qiyalik)'], e: 'Koʻp oʻlchash va eng yaxshi chiziq har qanday bitta oʻlchashdagi xatolarni oʻrtachalashtiradi.', h: 'Yigʻish, oʻlchash, chizish, kesishma, qiyalik.' },
  },
  // 13
  {
    t: 'fill', a: 0.5, u: 'V', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A cell with internal resistance 0.25 Ω supplying 2.0 A has lost volts of ___ V.', e: 'Lost volts = Ir = 2.0 × 0.25 = 0.5 V.', h: 'Lost volts = Ir.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Ichki qarshiligi 0.25 Ω boʻlgan, 2.0 A berayotgan elementda yoʻqotilgan volt ___ V.', e: 'Yoʻqotilgan volt = Ir = 2.0 × 0.25 = 0.5 V.', h: 'Yoʻqotilgan volt = Ir.' },
  },
  // 14
  {
    t: 'num', a: 0.5, u: 'W', d: 2,
    en: { p: 'How much power is wasted as heat inside a cell of internal resistance 0.50 Ω supplying 1.0 A?', s: ['P = I² r', '= 1.0² × 0.50', '= 0.5 W'], e: 'This is why batteries get warm when supplying large currents.', h: 'P = I²r.' },
    uz: { p: '1.0 A berayotgan, ichki qarshiligi 0.50 Ω boʻlgan element ichida qancha quvvat issiqlik sifatida isrof boʻladi?', s: ['P = I² r', '= 1.0² × 0.50', '= 0.5 W'], e: 'Shuning uchun batareyalar katta tok berganda qiziydi.', h: 'P = I²r.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a car battery have a very low internal resistance?', o: ['The starter motor needs hundreds of amps; a high r would lose almost all the voltage inside the battery', 'To make the battery lighter', 'To keep the emf constant', 'To stop the battery from charging'], e: 'Lost volts = Ir. With I = 200 A, even 0.1 Ω would lose 20 V — more than the battery’s emf.', h: 'Large I needs small r.' },
    uz: { p: 'Nima uchun avtomobil akkumulyatorining ichki qarshiligi juda kichik boʻlishi kerak?', o: ['Starter motorga yuzlab amper kerak; katta r kuchlanishning deyarli hammasini akkumulyator ichida yoʻqotardi', 'Akkumulyatorni yengilroq qilish uchun', 'EYK ni oʻzgarmas saqlash uchun', 'Akkumulyator zaryadlanishini toʻxtatish uchun'], e: 'Yoʻqotilgan volt = Ir. I = 200 A da hatto 0.1 Ω ham 20 V yoʻqotardi — akkumulyator EYK sidan koʻp.', h: 'Katta I kichik r ni talab qiladi.' },
  },
  // 16
  {
    t: 'num', a: 18, u: 'W', d: 3,
    en: { p: 'The most power a cell can deliver to an external resistor is when R = r, giving P = ε² / (4r). What is this for ε = 6.0 V and r = 0.50 Ω?', s: ['P_max = ε² / (4r)', '= 36 / 2.0', '= 18 W'], e: 'At this point the same power is wasted inside the cell — the efficiency is only 50%.', h: 'Substitute into the formula.' },
    uz: { p: 'Element tashqi rezistorga eng koʻp quvvatni R = r boʻlganda beradi, bunda P = ε² / (4r). ε = 6.0 V va r = 0.50 Ω uchun u qancha?', s: ['P_max = ε² / (4r)', '= 36 / 2.0', '= 18 W'], e: 'Bu nuqtada xuddi shuncha quvvat element ichida isrof boʻladi — FIK atigi 50%.', h: 'Formulaga qoʻying.' },
  },
  // 17
  {
    t: 'num', a: 1, u: 'A', d: 2,
    en: { p: 'Two cells, each of emf 1.5 V and internal resistance 0.50 Ω, are in series with a 2.0 Ω resistor. What current flows?', s: ['Total emf = 3.0 V; total internal resistance = 1.0 Ω', 'I = 3.0 / (2.0 + 1.0)', '= 1 A'], e: 'In series both the emfs and the internal resistances add.', h: 'Add emfs and add resistances.' },
    uz: { p: 'Har birining EYK si 1.5 V, ichki qarshiligi 0.50 Ω boʻlgan ikki element 2.0 Ω rezistor bilan ketma-ket ulangan. Qanday tok oqadi?', s: ['Umumiy EYK = 3.0 V; umumiy ichki qarshilik = 1.0 Ω', 'I = 3.0 / (2.0 + 1.0)', '= 1 A'], e: 'Ketma-ket ulanganda EYK lar ham, ichki qarshiliklar ham qoʻshiladi.', h: 'EYK larni va qarshiliklarni qoʻshing.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A laboratory high-voltage (EHT) supply has a deliberately huge internal resistance. Why?', o: ['It limits the current to a tiny, safe value if someone touches the terminals', 'It makes the supply more efficient', 'It increases the emf', 'It lets it charge phones quickly'], e: 'Even if shorted through a person, the current is limited to milliamps or less.', h: 'Safety.' },
    uz: { p: 'Laboratoriya yuqori kuchlanishli manbaining ichki qarshiligi ataylab juda katta qilingan. Nima uchun?', o: ['Kimdir qutblarga tegsa, u tokni juda kichik, xavfsiz qiymatgacha cheklaydi', 'U manbani samaraliroq qiladi', 'U EYK ni oshiradi', 'U telefonlarni tez zaryadlashga imkon beradi'], e: 'Hatto odam orqali qisqa tutashsa ham, tok milliamper yoki undan kamga cheklanadi.', h: 'Xavfsizlik.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The emf of a cell is the energy it gives to each coulomb of charge passing through it.', e: 'True. ε = W / Q, measured in volts (joules per coulomb).', h: 'Energy per charge.' },
    uz: { p: 'Elementning EYK si — u oʻzidan oʻtayotgan har bir kulon zaryadga beradigan energiya.', e: 'Toʻgʻri. ε = W / Q, voltlarda (kulonga joul) oʻlchanadi.', h: 'Zaryadga toʻgʻri keladigan energiya.' },
  },
  // 20
  {
    t: 'num', a: 1, u: 'Ω', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a cell gives V = 1.40 V at I = 0.20 A, and V = 1.00 V at I = 0.60 A. What is its internal resistance?', s: ['r = −ΔV / ΔI = (1.40 − 1.00) / (0.60 − 0.20)', '= 0.40 / 0.40', '= 1 Ω'], e: 'The drop in terminal pd per extra amp is the internal resistance.', h: 'Gradient of the V–I line.' },
    uz: { p: 'Amaliy: element I = 0.20 A da V = 1.40 V, I = 0.60 A da esa V = 1.00 V beradi. Uning ichki qarshiligi qancha?', s: ['r = −ΔV / ΔI = (1.40 − 1.00) / (0.60 − 0.20)', '= 0.40 / 0.40', '= 1 Ω'], e: 'Har qoʻshimcha amperga toʻgʻri keladigan qutb kuchlanishi pasayishi — ichki qarshilik.', h: 'V–I chizigʻining qiyaligi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should you open the switch between readings in this experiment?', o: ['A large current for a long time warms the cell, changing its internal resistance and running it down', 'To reset the voltmeter', 'To let the wires cool to make them magnetic', 'To save the ammeter’s battery'], e: 'Keeping the cell cool and fresh keeps r and ε steady, so the readings fit one straight line.', h: 'What changes if the cell warms up?' },
    uz: { p: 'Amaliy: nima uchun bu tajribada oʻlchashlar orasida kalitni ochish kerak?', o: ['Uzoq vaqt oqqan katta tok elementni isitib, uning ichki qarshiligini oʻzgartiradi va zaryadini kamaytiradi', 'Voltmetrni qayta oʻrnatish uchun', 'Simlarni magnitlash uchun sovutish', 'Ampermetr batareyasini tejash uchun'], e: 'Elementni sovuq va yangi holda saqlash r va ε ni barqaror qiladi, shunda oʻlchashlar bitta toʻgʻri chiziqqa tushadi.', h: 'Element qizisa nima oʻzgaradi?' },
  },
  // 22
  {
    t: 'num', a: 1.6, u: 'V', d: 2,
    en: { p: 'For the same cell (V = 1.40 V at I = 0.20 A, r = 1.0 Ω), what is its emf?', s: ['ε = V + I r', '= 1.40 + 0.20 × 1.0', '= 1.6 V'], e: 'Adding back the lost volts gives the emf — the V-intercept of the graph.', h: 'ε = V + Ir.' },
    uz: { p: 'Oʻsha element uchun (I = 0.20 A da V = 1.40 V, r = 1.0 Ω) EYK qancha?', s: ['ε = V + I r', '= 1.40 + 0.20 × 1.0', '= 1.6 V'], e: 'Yoʻqotilgan voltni qayta qoʻshish EYK ni beradi — grafikning V oʻqidagi kesishmasi.', h: 'ε = V + Ir.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An old battery still reads nearly its full emf on a voltmeter, but a torch it powers is dim. Why?', o: ['Its internal resistance has grown, so when current flows the lost volts are large', 'Its emf has risen', 'The voltmeter is broken', 'The torch bulb has a lower resistance'], e: 'A voltmeter draws almost no current, so it shows the emf. Under load, the high r drops much of the voltage inside.', h: 'What changes when current flows?' },
    uz: { p: 'Eski batareya voltmetrda hali ham deyarli toʻliq EYK koʻrsatadi, lekin u taʼminlaydigan fonar xira. Nima uchun?', o: ['Uning ichki qarshiligi oʻsgan, shuning uchun tok oqqanda yoʻqotilgan volt katta', 'Uning EYK si oshgan', 'Voltmetr buzilgan', 'Fonar lampasining qarshiligi kichikroq'], e: 'Voltmetr deyarli tok olmaydi, shuning uchun EYK ni koʻrsatadi. Yuklama ostida katta r kuchlanishning koʻp qismini ichkarida pasaytiradi.', h: 'Tok oqqanda nima oʻzgaradi?' },
  },
  // 24
  {
    t: 'num', a: 91.7, u: '%', d: 2, tol: 0.02,
    en: { p: 'The 6.0 V cell (r = 0.50 Ω) delivers 1.0 A to a 5.5 Ω resistor, so the terminal pd is 5.5 V. What percentage of the cell’s energy reaches the resistor?', s: ['Efficiency = V / ε', '= 5.5 / 6.0', '≈ 91.7%'], e: 'The other 8.3% heats the cell itself.', h: 'Useful voltage ÷ total voltage.' },
    uz: { p: '6.0 V element (r = 0.50 Ω) 5.5 Ω rezistorga 1.0 A beradi, shuning uchun qutb kuchlanishi 5.5 V. Element energiyasining necha foizi rezistorga yetadi?', s: ['FIK = V / ε', '= 5.5 / 6.0', '≈ 91.7%'], e: 'Qolgan 8.3% elementning oʻzini isitadi.', h: 'Foydali kuchlanish ÷ umumiy kuchlanish.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A voltmeter with a very high resistance connected directly across a cell reads very close to the emf.', e: 'True. It draws almost no current, so the lost volts Ir are almost zero.', h: 'I ≈ 0.' },
    uz: { p: 'Element qutblariga bevosita ulangan juda katta qarshilikli voltmetr EYK ga juda yaqin qiymat koʻrsatadi.', e: 'Toʻgʻri. U deyarli tok olmaydi, shuning uchun yoʻqotilgan volt Ir deyarli nol.', h: 'I ≈ 0.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Connecting more lamps in parallel to a battery always leaves the voltage across each lamp unchanged.', e: 'False. More lamps in parallel draw more current, so the lost volts Ir grow and the terminal pd — and each lamp’s brightness — falls a little.', h: 'More current, more lost volts.' },
    uz: { p: 'Batareyaga parallel ravishda koʻproq lampa ulash har doim har bir lampadagi kuchlanishni oʻzgarishsiz qoldiradi.', e: 'Notoʻgʻri. Parallel ulangan koʻproq lampa koʻproq tok oladi, shuning uchun yoʻqotilgan volt Ir oʻsadi va qutb kuchlanishi — va har bir lampaning yorqinligi — biroz pasayadi.', h: 'Koʻproq tok — koʻproq yoʻqotilgan volt.' },
  },
]);

export const eInternalResistance: Lesson = {
  id: 'e-internal-resistance',
  title: 'Internal Resistance',
  tagline: 'Why a battery’s voltage sags under load',
  level: 3,
  hook: 'Turn the key in a car and the headlights dim as the engine turns over. The battery is the same 12 V battery a moment later. Where did the missing volts go?',
  teaser: 'Next time: components whose resistance responds to heat and light.',
  concepts: [
    { heading: 'Resistance inside the cell', body: 'Charge has to pass through the cell’s own materials, which have an **internal resistance r**. Some of the energy each coulomb receives — the **emf ε** — is wasted inside as heat.' },
    { heading: 'Lost volts', body: 'The **terminal potential difference** is what is left for the external circuit: **V = ε − Ir**. The **lost volts Ir** grow with the current. With no current, V = ε. In a circuit, **ε = I (R + r)**.' },
    { heading: 'Large currents', body: 'Short-circuiting gives **I = ε / r**, which can overheat a battery. Devices that need huge currents (car starter motors) need batteries with tiny r. High-voltage lab supplies have huge r on purpose, for safety.' },
    { heading: 'Measuring ε and r', body: 'Vary the load and record V and I. A graph of **V against I** is a straight line: the **V-intercept is ε**, the **gradient is −r**. Switch off between readings so the cell does not warm up.' },
  ],
  formulas: [
    {
      name: 'Emf and internal resistance',
      expr: 'ε = I (R + r)',
      vars: [
        { sym: 'ε', meaning: 'emf of the cell', unit: 'V' },
        { sym: 'I', meaning: 'current', unit: 'A' },
        { sym: 'R', meaning: 'external (load) resistance', unit: 'Ω' },
        { sym: 'r', meaning: 'internal resistance', unit: 'Ω' },
      ],
      note: 'Terminal pd V = ε − Ir. Power wasted inside = I²r.',
    },
  ],
  visual: { kind: 'circuit', caption: 'A cell driving current round a circuit. Picture a small extra resistor hidden inside the cell: the bigger the current, the more voltage it takes.' },
  worked: {
    title: 'A cell under load',
    steps: ['ε = 6.0 V, r = 0.50 Ω, R = 5.5 Ω', 'I = ε / (R + r) = 6.0 / 6.0 = 1.0 A', 'Lost volts Ir = 0.5 V; terminal pd V = 5.5 V', 'Power wasted inside: I²r = 0.5 W'],
  },
  objectives: ['Explain internal resistance and lost volts', 'Use ε = I(R + r) and V = ε − Ir', 'Determine ε and r from a graph of terminal pd against current'],
  realWorld: 'Electric-car battery packs are designed with very low internal resistance so they can deliver hundreds of amps for rapid acceleration without wasting energy or overheating.',
  questions: irQs.questions,
  review: ['Cells have internal resistance r.', 'V = ε − Ir; lost volts grow with current.', 'ε = I(R + r); short-circuit current ε / r.', 'V–I graph: intercept ε, gradient −r.'],
};

export const eInternalResistanceUz: LessonPack = {
  c: [
    ['Element ichidagi qarshilik', 'Zaryad elementning oʻz materiallaridan oʻtishi kerak, ularning **ichki qarshiligi r** bor. Har bir kulon oladigan energiyaning — **EYK ε** ning — bir qismi ichkarida issiqlik sifatida isrof boʻladi.'],
    ['Yoʻqotilgan volt', '**Qutblardagi potensiallar farqi** — tashqi zanjir uchun qolgan qism: **V = ε − Ir**. **Yoʻqotilgan volt Ir** tok bilan oʻsadi. Tok boʻlmaganda V = ε. Zanjirda **ε = I (R + r)**.'],
    ['Katta toklar', 'Qisqa tutashuv **I = ε / r** beradi, bu batareyani qizdirib yuborishi mumkin. Ulkan tok talab qiladigan qurilmalarga (avtomobil starter motorlari) r i juda kichik batareyalar kerak. Yuqori kuchlanishli laboratoriya manbalarida xavfsizlik uchun r ataylab juda katta.'],
    ['ε va r ni oʻlchash', 'Yuklamani oʻzgartirib, V va I ni yozib oling. **V ning I ga** bogʻliqlik grafigi toʻgʻri chiziq: **V oʻqidagi kesishma — ε**, **qiyalik — −r**. Element qizib ketmasligi uchun oʻlchashlar orasida oʻchiring.'],
  ],
  f: [{ n: 'EYK va ichki qarshilik', v: ['elementning EYK si', 'tok', 'tashqi (yuklama) qarshilik', 'ichki qarshilik'], note: 'Qutb kuchlanishi V = ε − Ir. Ichkarida isrof boʻlgan quvvat = I²r.' }],
  cap: 'Zanjir boʻylab tok haydayotgan element. Element ichida yashiringan kichik qoʻshimcha rezistorni tasavvur qiling: tok qanchalik katta boʻlsa, u shunchalik koʻp kuchlanish oladi.',
  w: { t: 'Yuklama ostidagi element', s: ['ε = 6.0 V, r = 0.50 Ω, R = 5.5 Ω', 'I = ε / (R + r) = 6.0 / 6.0 = 1.0 A', 'Yoʻqotilgan volt Ir = 0.5 V; qutb kuchlanishi V = 5.5 V', 'Ichkarida isrof boʻlgan quvvat: I²r = 0.5 W'] },
  obj: ['Ichki qarshilik va yoʻqotilgan voltni tushuntirish', 'ε = I(R + r) va V = ε − Ir dan foydalanish', 'Qutb kuchlanishining tokka bogʻliqlik grafigidan ε va r ni aniqlash'],
  rw: 'Elektromobil akkumulyator bloklari juda kichik ichki qarshilik bilan loyihalanadi, shunda ular tez tezlanish uchun energiyani isrof qilmasdan yoki qizib ketmasdan yuzlab amper bera oladi.',
  r: ['Elementlarning ichki qarshiligi r bor.', 'V = ε − Ir; yoʻqotilgan volt tok bilan oʻsadi.', 'ε = I(R + r); qisqa tutashuv toki ε / r.', 'V–I grafigi: kesishma ε, qiyalik −r.'],
  hk: 'Mashina kalitini burang — dvigatel aylanayotganda faralar xiralashadi. Bir lahzadan keyin akkumulyator yana oʻsha 12 V. Yetishmagan voltlar qayerga ketdi?',
  tz: 'Keyingi safar: qarshiligi issiqlik va yorugʻlikka javob beradigan komponentlar.',
  q: irQs.uz,
};

// ─────────────────────────────── Thermistors and LDRs ───────────────────────────────

const senQs = bank('e-sensors', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What happens to the resistance of an NTC thermistor as it gets hotter?', o: ['It decreases', 'It increases', 'It stays the same', 'It becomes infinite'], e: 'NTC means “negative temperature coefficient”: more heat frees more charge carriers, so resistance falls.', h: 'NTC = negative temperature coefficient.' },
    uz: { p: 'NTC termistor qiziganda uning qarshiligiga nima boʻladi?', o: ['U kamayadi', 'U ortadi', 'U oʻzgarmaydi', 'U cheksiz boʻladi'], e: 'NTC — “manfiy harorat koeffitsiyenti”: koʻproq issiqlik koʻproq zaryad tashuvchilarni ozod qiladi, shuning uchun qarshilik kamayadi.', h: 'NTC = manfiy harorat koeffitsiyenti.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What happens to the resistance of a light-dependent resistor (LDR) in brighter light?', o: ['It decreases', 'It increases', 'It stays the same', 'It reverses direction'], e: 'Light gives energy to electrons in the semiconductor, freeing more carriers, so the LDR conducts better.', h: 'More light, more carriers.' },
    uz: { p: 'Yorugʻlikka bogʻliq rezistorning (LDR) qarshiligiga yorqinroq yorugʻlikda nima boʻladi?', o: ['U kamayadi', 'U ortadi', 'U oʻzgarmaydi', 'U yoʻnalishini oʻzgartiradi'], e: 'Yorugʻlik yarimoʻtkazgichdagi elektronlarga energiya berib, koʻproq tashuvchilarni ozod qiladi, shuning uchun LDR yaxshiroq oʻtkazadi.', h: 'Koʻproq yorugʻlik — koʻproq tashuvchi.' },
  },
  // 3
  {
    t: 'num', a: 3, u: 'mA', d: 2,
    en: { p: 'A thermistor has a resistance of 2.0 kΩ at 20 °C. What current flows when 6.0 V is applied across it?', s: ['I = V / R = 6.0 / 2000', '= 0.003 A', '= 3 mA'], e: 'Small currents are typical in sensor circuits.', h: 'Convert kΩ to Ω.' },
    uz: { p: 'Termistorning 20 °C dagi qarshiligi 2.0 kΩ. Unga 6.0 V berilganda qanday tok oqadi?', s: ['I = V / R = 6.0 / 2000', '= 0.003 A', '= 3 mA'], e: 'Kichik toklar sensor zanjirlari uchun odatiy.', h: 'kΩ ni Ω ga aylantiring.' },
  },
  // 4
  {
    t: 'num', a: 12, u: 'mA', d: 2,
    en: { p: 'At 60 °C the same thermistor has a resistance of 500 Ω. What current flows with 6.0 V across it?', s: ['I = V / R = 6.0 / 500', '= 0.012 A', '= 12 mA'], e: 'Four times the current from warming by 40 °C — that big change is what makes thermistors good sensors.', h: 'I = V / R.' },
    uz: { p: '60 °C da oʻsha termistorning qarshiligi 500 Ω. Unga 6.0 V berilganda qanday tok oqadi?', s: ['I = V / R = 6.0 / 500', '= 0.012 A', '= 12 mA'], e: '40 °C ga isishdan toʻrt baravar tok — aynan shu katta oʻzgarish termistorlarni yaxshi sensor qiladi.', h: 'I = V / R.' },
  },
  // 5
  {
    t: 'num', a: 2000, u: 'Ω', d: 1,
    en: { p: 'An LDR has 3.0 V across it and 1.5 mA through it. What is its resistance?', s: ['R = V / I', '= 3.0 / 1.5 × 10⁻³', '= 2000 Ω'], e: '2.0 kΩ — a typical value for an LDR in ordinary room light.', h: 'R = V / I.' },
    uz: { p: 'LDR da 3.0 V kuchlanish va undan 1.5 mA tok bor. Uning qarshiligi qancha?', s: ['R = V / I', '= 3.0 / 1.5 × 10⁻³', '= 2000 Ω'], e: '2.0 kΩ — oddiy xona yorugʻligidagi LDR uchun odatiy qiymat.', h: 'R = V / I.' },
  },
  // 6
  {
    t: 'num', a: 4, u: 'V', d: 2,
    en: { p: 'A 2.0 kΩ thermistor and a 4.0 kΩ fixed resistor are in series across 6.0 V. What is the voltage across the fixed resistor?', s: ['V_fixed = V × R_fixed / (R_fixed + R_th)', '= 6.0 × 4.0 / (4.0 + 2.0)', '= 4 V'], e: 'The voltage divides in proportion to the resistances: the fixed resistor has two-thirds of the total resistance, so two-thirds of the voltage.', h: 'Voltage shares in the ratio of resistances.' },
    uz: { p: '2.0 kΩ termistor va 4.0 kΩ oʻzgarmas rezistor 6.0 V ga ketma-ket ulangan. Oʻzgarmas rezistordagi kuchlanish qancha?', s: ['V_oʻzg = V × R_oʻzg / (R_oʻzg + R_term)', '= 6.0 × 4.0 / (4.0 + 2.0)', '= 4 V'], e: 'Kuchlanish qarshiliklarga proporsional boʻlinadi: oʻzgarmas rezistorda umumiy qarshilikning uchdan ikkisi, demak kuchlanishning ham uchdan ikkisi.', h: 'Kuchlanish qarshiliklar nisbatida boʻlinadi.' },
  },
  // 7
  {
    t: 'num', a: 5.33, u: 'V', d: 3, tol: 0.02,
    en: { p: 'The thermistor warms to 60 °C, and its resistance falls to 500 Ω. What is the voltage across the 4.0 kΩ fixed resistor now (supply 6.0 V)?', s: ['V_fixed = 6.0 × 4000 / (4000 + 500)', '= 6.0 × 4000 / 4500', '≈ 5.33 V'], e: 'As the thermistor’s share of the resistance falls, the fixed resistor takes more of the voltage. This rising output can switch on a fan.', h: 'Same divider, new thermistor value.' },
    uz: { p: 'Termistor 60 °C gacha qiziydi va uning qarshiligi 500 Ω gacha tushadi. Endi 4.0 kΩ oʻzgarmas rezistordagi kuchlanish qancha (manba 6.0 V)?', s: ['V_oʻzg = 6.0 × 4000 / (4000 + 500)', '= 6.0 × 4000 / 4500', '≈ 5.33 V'], e: 'Termistorning qarshilikdagi ulushi kamaygan sari oʻzgarmas rezistor kuchlanishning koʻproq qismini oladi. Bu oʻsib borayotgan chiqish ventilyatorni yoqishi mumkin.', h: 'Xuddi shu boʻlgich, termistorning yangi qiymati.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a sensing circuit need a fixed resistor in series with the thermistor or LDR?', o: ['To form a potential divider, turning the change in resistance into a change in voltage that can switch other circuits', 'To stop the sensor from working', 'To make the current larger', 'Because sensors cannot carry current'], e: 'Electronic switches respond to voltages. The divider converts “resistance changed” into “output voltage changed”.', h: 'Resistance change → voltage change.' },
    uz: { p: 'Nima uchun sensor zanjiriga termistor yoki LDR bilan ketma-ket ulangan oʻzgarmas rezistor kerak?', o: ['Potensial boʻlgich hosil qilish uchun, u qarshilik oʻzgarishini boshqa zanjirlarni almashtira oladigan kuchlanish oʻzgarishiga aylantiradi', 'Sensor ishlashini toʻxtatish uchun', 'Tokni kattalashtirish uchun', 'Chunki sensorlar tok oʻtkaza olmaydi'], e: 'Elektron kalitlar kuchlanishlarga javob beradi. Boʻlgich “qarshilik oʻzgardi”ni “chiqish kuchlanishi oʻzgardi”ga aylantiradi.', h: 'Qarshilik oʻzgarishi → kuchlanish oʻzgarishi.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each sensor with a typical use.', pairs: [['Thermistor', 'a thermostat that controls a heater'], ['LDR', 'a streetlight that switches on at dusk'], ['Strain gauge', 'detecting bending in a bridge or aircraft wing'], ['Fixed resistor in a divider', 'turning a resistance change into a voltage change']], e: 'Each sensor changes resistance in response to something in the environment.', h: 'Temperature, light, stretch, conversion.' },
    uz: { p: 'Har bir sensorni odatiy qoʻllanilishi bilan moslang.', pairs: [['Termistor', 'isitgichni boshqaradigan termostat'], ['LDR', 'qorongʻi tushganda yonadigan koʻcha chirogʻi'], ['Tenzodatchik', 'koʻprik yoki samolyot qanotidagi egilishni aniqlash'], ['Boʻlgichdagi oʻzgarmas rezistor', 'qarshilik oʻzgarishini kuchlanish oʻzgarishiga aylantirish']], e: 'Har bir sensor muhitdagi biror narsaga javoban qarshiligini oʻzgartiradi.', h: 'Harorat, yorugʻlik, choʻzilish, aylantirish.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 2,
    en: { p: 'A student describes an LDR. Which line is wrong?', lines: ['An LDR is made from a semiconductor', 'In bright light its resistance increases sharply', 'In darkness its resistance can reach about 1 MΩ', 'It can be used to switch on a night light'], e: 'In bright light an LDR’s resistance DECREASES — light frees more charge carriers.', h: 'More light, more carriers.' },
    uz: { p: 'Oʻquvchi LDR ni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['LDR yarimoʻtkazgichdan yasalgan', 'Yorqin yorugʻlikda uning qarshiligi keskin ortadi', 'Qorongʻida uning qarshiligi taxminan 1 MΩ ga yetishi mumkin', 'Undan tungi chiroqni yoqish uchun foydalanish mumkin'], e: 'Yorqin yorugʻlikda LDR qarshiligi KAMAYADI — yorugʻlik koʻproq zaryad tashuvchilarni ozod qiladi.', h: 'Koʻproq yorugʻlik — koʻproq tashuvchi.' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the events in order as an automatic streetlight switches on at dusk.', items: ['The light level falls', 'The LDR’s resistance rises', 'The LDR takes a bigger share of the voltage in the divider', 'The output voltage passes the switching level', 'A transistor or relay turns the lamp on'], e: 'The divider output is connected across the LDR so that it rises as it gets darker.', h: 'Dark, resistance, voltage, threshold, lamp.' },
    uz: { p: 'Qorongʻi tushganda avtomatik koʻcha chirogʻi yonishidagi hodisalarni tartiblang.', items: ['Yorugʻlik darajasi pasayadi', 'LDR qarshiligi ortadi', 'LDR boʻlgichda kuchlanishning kattaroq qismini oladi', 'Chiqish kuchlanishi almashtirish darajasidan oshadi', 'Tranzistor yoki rele chiroqni yoqadi'], e: 'Boʻlgich chiqishi LDR ga ulanadi, shunda u qorongʻilashgan sari ortadi.', h: 'Qorongʻi, qarshilik, kuchlanish, chegara, chiroq.' },
  },
  // 12
  {
    t: 'fill', a: 0.5, u: 'mA', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An LDR of resistance 10 kΩ with 5.0 V across it carries a current of ___ mA.', e: 'I = V / R = 5.0 / 10 000 = 0.0005 A = 0.5 mA.', h: 'I = V / R.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Qarshiligi 10 kΩ boʻlgan, 5.0 V kuchlanishdagi LDR dan ___ mA tok oqadi.', e: 'I = V / R = 5.0 / 10 000 = 0.0005 A = 0.5 mA.', h: 'I = V / R.' },
  },
  // 13
  {
    t: 'num', a: 8.91, u: 'V', d: 3, tol: 0.02,
    en: { p: 'In the dark, an LDR has a resistance of 1.0 MΩ. It is in series with a 10 kΩ fixed resistor across 9.0 V. What is the voltage across the LDR?', s: ['V_LDR = 9.0 × R_LDR / (R_LDR + R_fixed)', '= 9.0 × 1.0 × 10⁶ / (1.0 × 10⁶ + 1.0 × 10⁴)', '≈ 8.91 V'], e: 'In the dark the LDR takes nearly all of the 9 V — a large signal for switching on a light.', h: 'The LDR has almost all the resistance.' },
    uz: { p: 'Qorongʻida LDR qarshiligi 1.0 MΩ. U 10 kΩ oʻzgarmas rezistor bilan 9.0 V ga ketma-ket ulangan. LDR dagi kuchlanish qancha?', s: ['V_LDR = 9.0 × R_LDR / (R_LDR + R_oʻzg)', '= 9.0 × 1.0 × 10⁶ / (1.0 × 10⁶ + 1.0 × 10⁴)', '≈ 8.91 V'], e: 'Qorongʻida LDR 9 V ning deyarli hammasini oladi — chiroqni yoqish uchun katta signal.', h: 'Qarshilikning deyarli hammasi LDR da.' },
  },
  // 14
  {
    t: 'num', a: 4.5, u: 'V', d: 2,
    en: { p: 'In daylight the LDR’s resistance falls to 10 kΩ, equal to the fixed resistor. What is the voltage across the LDR now (supply 9.0 V)?', s: ['Equal resistances share the voltage equally', 'V_LDR = 9.0 / 2', '= 4.5 V'], e: 'From about 8.9 V in the dark to 4.5 V in daylight — the circuit can easily tell night from day.', h: 'Equal resistances.' },
    uz: { p: 'Kunduzgi yorugʻlikda LDR qarshiligi oʻzgarmas rezistorga teng 10 kΩ gacha tushadi. Endi LDR dagi kuchlanish qancha (manba 9.0 V)?', s: ['Teng qarshiliklar kuchlanishni teng boʻlishadi', 'V_LDR = 9.0 / 2', '= 4.5 V'], e: 'Qorongʻidagi taxminan 8.9 V dan kunduzgi 4.5 V gacha — zanjir tunni kundan osongina farqlaydi.', h: 'Teng qarshiliklar.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For a fire alarm, you want the output voltage to RISE as the temperature rises. Where should the output be taken in a thermistor–fixed resistor divider?', o: ['Across the fixed resistor', 'Across the thermistor', 'Across the battery only', 'It makes no difference'], e: 'Heating lowers the thermistor’s resistance and its share of the voltage, so the fixed resistor’s share rises.', h: 'Which share grows as the thermistor’s falls?' },
    uz: { p: 'Yongʻin signalizatsiyasi uchun chiqish kuchlanishi harorat bilan ORTISHI kerak. Termistor–oʻzgarmas rezistor boʻlgichida chiqish qayerdan olinishi kerak?', o: ['Oʻzgarmas rezistordan', 'Termistordan', 'Faqat batareyadan', 'Farqi yoʻq'], e: 'Isish termistor qarshiligini va uning kuchlanishdagi ulushini kamaytiradi, shuning uchun oʻzgarmas rezistorning ulushi ortadi.', h: 'Termistorniki kamaysa, qaysi ulush oʻsadi?' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The resistance of an ordinary metal wire rises slightly as it gets hotter.', e: 'True. In a metal, hotter ions vibrate more and obstruct the electrons. NTC thermistors behave the opposite way because they gain carriers.', h: 'Metals and thermistors differ.' },
    uz: { p: 'Oddiy metall simning qarshiligi qiziganda biroz ortadi.', e: 'Toʻgʻri. Metallda issiqroq ionlar koʻproq tebranib, elektronlarga toʻsqinlik qiladi. NTC termistorlar teskari ishlaydi, chunki ularda tashuvchilar koʻpayadi.', h: 'Metallar va termistorlar farq qiladi.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does an NTC thermistor’s resistance fall when it warms, even though its ions vibrate more?', o: ['Heating frees many more charge carriers, and this effect is far bigger than the extra obstruction from vibrating ions', 'Its ions stop vibrating', 'Its electrons slow down', 'It melts'], e: 'In a semiconductor the number of carriers rises steeply with temperature, outweighing the increased collisions.', h: 'Count the carriers.' },
    uz: { p: 'Nima uchun NTC termistor qiziganda, ionlari koʻproq tebransa ham, uning qarshiligi kamayadi?', o: ['Isish ancha koʻp zaryad tashuvchilarni ozod qiladi va bu effekt tebranayotgan ionlarning qoʻshimcha toʻsqinligidan ancha katta', 'Uning ionlari tebranishdan toʻxtaydi', 'Uning elektronlari sekinlashadi', 'U eriydi'], e: 'Yarimoʻtkazgichda tashuvchilar soni harorat bilan keskin ortadi va koʻpaygan toʻqnashuvlardan ustun keladi.', h: 'Tashuvchilarni sanang.' },
  },
  // 18
  {
    t: 'num', a: 0.072, u: 'W', d: 2,
    en: { p: 'A thermistor of resistance 500 Ω has 6.0 V across it. What power is dissipated in it?', s: ['P = V² / R', '= 36 / 500', '= 0.072 W'], e: 'This power heats the thermistor itself — which could make it read too high.', h: 'P = V² / R.' },
    uz: { p: 'Qarshiligi 500 Ω boʻlgan termistorda 6.0 V kuchlanish bor. Unda qanday quvvat ajraladi?', s: ['P = V² / R', '= 36 / 500', '= 0.072 W'], e: 'Bu quvvat termistorning oʻzini isitadi — bu uning koʻrsatkichini juda yuqori qilishi mumkin.', h: 'P = V² / R.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why should the current through a temperature-sensing thermistor be kept small?', o: ['A large current heats the thermistor itself, so it no longer measures the temperature of its surroundings', 'Large currents make it an LDR', 'Small currents are louder', 'Large currents reverse its behaviour'], e: 'This “self-heating” error is avoided by using a large fixed resistor so that only a few milliamps flow.', h: 'The sensor must not heat itself.' },
    uz: { p: 'Nima uchun haroratni sezuvchi termistor orqali oʻtadigan tok kichik saqlanishi kerak?', o: ['Katta tok termistorning oʻzini isitadi, shuning uchun u endi atrofi haroratini oʻlchamaydi', 'Katta toklar uni LDR ga aylantiradi', 'Kichik toklar balandroq', 'Katta toklar uning xatti-harakatini teskarisiga oʻzgartiradi'], e: 'Bu “oʻz-oʻzini isitish” xatosidan faqat bir necha milliamper oqishi uchun katta oʻzgarmas rezistor ishlatib qochiladi.', h: 'Sensor oʻzini isitmasligi kerak.' },
  },
  // 20
  {
    t: 'num', a: 3000, u: 'Ω', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a thermistor sits in a water bath at 25 °C. The voltmeter across it reads 4.5 V and the ammeter in series reads 1.5 mA. What is its resistance at this temperature?', s: ['R = V / I', '= 4.5 / 1.5 × 10⁻³', '= 3000 Ω'], e: 'Repeating at several temperatures gives a calibration graph of resistance against temperature.', h: 'R = V / I.' },
    uz: { p: 'Amaliy: termistor 25 °C dagi suv hammomida turibdi. Unga ulangan voltmetr 4.5 V, ketma-ket ampermetr esa 1.5 mA koʻrsatadi. Bu haroratda uning qarshiligi qancha?', s: ['R = V / I', '= 4.5 / 1.5 × 10⁻³', '= 3000 Ω'], e: 'Bir nechta haroratda takrorlash qarshilikning haroratga bogʻliqlik kalibrlash grafigini beradi.', h: 'R = V / I.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why should you stir the water and wait before each reading?', o: ['So the water is at one even temperature and the thermistor has reached that temperature', 'To add oxygen to the water', 'To cool the ammeter', 'To make the thermistor waterproof'], e: 'Without stirring, the water near the thermistor may be warmer or cooler than at the thermometer, giving mismatched readings.', h: 'Same temperature at the sensor and the thermometer.' },
    uz: { p: 'Amaliy: nima uchun har bir oʻlchashdan oldin suvni aralashtirib, kutish kerak?', o: ['Suv bir xil haroratda boʻlishi va termistor shu haroratga yetishi uchun', 'Suvga kislorod qoʻshish uchun', 'Ampermetrni sovutish uchun', 'Termistorni suv oʻtkazmaydigan qilish uchun'], e: 'Aralashtirmasdan termistor yonidagi suv termometr yonidagidan issiqroq yoki sovuqroq boʻlishi va mos kelmaydigan koʻrsatkichlar berishi mumkin.', h: 'Sensor va termometrda bir xil harorat.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'LDR stands for light-dependent resistor.', e: 'True. Its resistance depends on how much light falls on it.', h: 'The name says it.' },
    uz: { p: 'LDR — yorugʻlikka bogʻliq rezistor degani.', e: 'Toʻgʻri. Uning qarshiligi unga qancha yorugʻlik tushishiga bogʻliq.', h: 'Nomi buni aytadi.' },
  },
  // 23
  {
    t: 'num', a: 0.2, u: '%', d: 2,
    en: { p: 'A strain gauge of resistance 120 Ω increases by 0.24 Ω when a beam bends. What is the percentage change in resistance?', s: ['Percentage change = ΔR / R × 100', '= 0.24 / 120 × 100', '= 0.2%'], e: 'Tiny changes like this are measured with sensitive bridge circuits.', h: 'Change ÷ original × 100.' },
    uz: { p: 'Qarshiligi 120 Ω boʻlgan tenzodatchik balka egilganda 0.24 Ω ga ortadi. Qarshilikning foiz oʻzgarishi qancha?', s: ['Foiz oʻzgarish = ΔR / R × 100', '= 0.24 / 120 × 100', '= 0.2%'], e: 'Bunday kichik oʻzgarishlar sezgir koʻprik zanjirlari bilan oʻlchanadi.', h: 'Oʻzgarish ÷ dastlabki × 100.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the current–voltage graph of an NTC thermistor look like as the voltage is increased (so it warms up)?', o: ['A curve that gets steeper, because its resistance falls as it heats', 'A straight line through the origin', 'A curve that flattens off', 'A horizontal line'], e: 'Each extra volt drives more current than the last, because the thermistor gets hotter and its resistance drops — the opposite of a filament lamp.', h: 'Falling resistance → steeper.' },
    uz: { p: 'Kuchlanish oshirilganda (u qiziydi) NTC termistorning tok–kuchlanish grafigi qanday koʻrinadi?', o: ['Tiklashib boradigan egri chiziq, chunki qiziganda uning qarshiligi kamayadi', 'Koordinata boshidan oʻtuvchi toʻgʻri chiziq', 'Yassilanib boradigan egri chiziq', 'Gorizontal chiziq'], e: 'Har bir qoʻshimcha volt oldingisidan koʻproq tok haydaydi, chunki termistor qiziydi va qarshiligi tushadi — choʻgʻlanma lampaga teskari.', h: 'Kamayayotgan qarshilik → tikroq.' },
  },
  // 25
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'A thermistor’s resistance falls from 2.0 kΩ to 500 Ω. By what factor does the current increase at a fixed voltage?', s: ['I ∝ 1 / R', 'Factor = 2000 / 500', '= 4'], e: 'At a fixed voltage, a quarter of the resistance gives four times the current.', h: 'I = V / R.' },
    uz: { p: 'Termistor qarshiligi 2.0 kΩ dan 500 Ω gacha tushadi. Oʻzgarmas kuchlanishda tok necha baravar ortadi?', s: ['I ∝ 1 / R', 'Koʻpaytuvchi = 2000 / 500', '= 4'], e: 'Oʻzgarmas kuchlanishda chorak qarshilik toʻrt baravar tok beradi.', h: 'I = V / R.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Thermistors and LDRs are ohmic conductors whose resistance never changes.', e: 'False. Their resistance changes with temperature or light — that is exactly what makes them useful as sensors.', h: 'Why are they called sensors?' },
    uz: { p: 'Termistorlar va LDR lar qarshiligi hech qachon oʻzgarmaydigan om oʻtkazgichlaridir.', e: 'Notoʻgʻri. Ularning qarshiligi harorat yoki yorugʻlik bilan oʻzgaradi — aynan shu ularni sensor sifatida foydali qiladi.', h: 'Nima uchun ular sensorlar deb ataladi?' },
  },
]);

export const eSensors: Lesson = {
  id: 'e-sensors',
  title: 'Thermistors and LDRs',
  tagline: 'Components that sense heat and light',
  level: 2,
  hook: 'At dusk the streetlights flick on by themselves, and your fridge switches its cooler on and off all day without anyone pressing a button. How does a circuit “know” it is dark or warm?',
  teaser: 'Next time: components that let current flow only one way.',
  concepts: [
    { heading: 'Thermistors', body: 'An **NTC thermistor** is a semiconductor whose resistance **falls as it gets hotter**, because heat frees more charge carriers — for example from 2.0 kΩ at 20 °C to 500 Ω at 60 °C. Used in thermostats, fire alarms and digital thermometers.' },
    { heading: 'Light-dependent resistors', body: 'An **LDR**’s resistance **falls in brighter light**: about 1 MΩ in darkness, perhaps 10 kΩ in daylight. Used in automatic lights, cameras and burglar alarms.' },
    { heading: 'From resistance to voltage', body: 'A sensor in series with a **fixed resistor** forms a **potential divider**. As the sensor’s resistance changes, the voltages across the two parts change; one of them is the **output** that switches a transistor, relay or alarm.' },
    { heading: 'Choosing the output', body: 'The output across the component whose share **rises** with the change you want to detect. For “too hot”, take it across the fixed resistor; for “too dark”, across the LDR. Keep sensing currents small so the sensor does not heat itself.' },
  ],
  formulas: [
    {
      name: 'Resistance from measurements',
      expr: 'R = V / I',
      vars: [
        { sym: 'R', meaning: 'resistance of the sensor', unit: 'Ω' },
        { sym: 'V', meaning: 'potential difference across it', unit: 'V' },
        { sym: 'I', meaning: 'current through it', unit: 'A' },
      ],
      note: 'In a divider, V across a part = V_supply × its resistance ÷ total resistance.',
    },
  ],
  visual: { kind: 'iv-curve', caption: 'Current–voltage graphs. A component whose resistance changes gives a curve rather than a straight line.' },
  worked: {
    title: 'A fan that switches on when hot',
    steps: ['6.0 V across a thermistor and a 4.0 kΩ fixed resistor in series', 'At 20 °C (2.0 kΩ): V across the fixed resistor = 6.0 × 4/6 = 4.0 V', 'At 60 °C (500 Ω): V = 6.0 × 4000/4500 ≈ 5.33 V', 'Set the fan’s switch to trigger above, say, 5 V'],
  },
  objectives: ['Describe how the resistance of thermistors and LDRs changes', 'Calculate resistances and voltages in sensor potential dividers', 'Design a sensing circuit and choose where to take the output'],
  realWorld: 'Modern cars contain dozens of thermistors, measuring engine coolant, battery, air and cabin temperatures to control fans, fuel injection and air conditioning.',
  questions: senQs.questions,
  review: ['NTC thermistor: hotter → lower resistance.', 'LDR: brighter → lower resistance.', 'A fixed resistor turns a resistance change into a voltage change.', 'Take the output across the part whose voltage rises with the change you want.'],
};

export const eSensorsUz: LessonPack = {
  c: [
    ['Termistorlar', '**NTC termistor** — qarshiligi **qiziganda kamayadigan** yarimoʻtkazgich, chunki issiqlik koʻproq zaryad tashuvchilarni ozod qiladi — masalan, 20 °C dagi 2.0 kΩ dan 60 °C dagi 500 Ω gacha. Termostatlar, yongʻin signalizatsiyalari va raqamli termometrlarda ishlatiladi.'],
    ['Yorugʻlikka bogʻliq rezistorlar', '**LDR** qarshiligi **yorqinroq yorugʻlikda kamayadi**: qorongʻida taxminan 1 MΩ, kunduzgi yorugʻlikda ehtimol 10 kΩ. Avtomatik chiroqlar, kameralar va oʻgʻri signalizatsiyalarida ishlatiladi.'],
    ['Qarshilikdan kuchlanishga', '**Oʻzgarmas rezistor** bilan ketma-ket ulangan sensor **potensial boʻlgich** hosil qiladi. Sensor qarshiligi oʻzgarganda ikki qismdagi kuchlanishlar oʻzgaradi; ulardan biri tranzistor, rele yoki signalizatsiyani almashtiradigan **chiqish**.'],
    ['Chiqishni tanlash', 'Chiqishni siz aniqlamoqchi boʻlgan oʻzgarish bilan ulushi **ortadigan** komponentdan oling. “Juda issiq” uchun oʻzgarmas rezistordan; “juda qorongʻi” uchun LDR dan. Sensor oʻzini isitmasligi uchun sezish toklarini kichik saqlang.'],
  ],
  f: [{ n: 'Oʻlchashlardan qarshilik', v: ['sensor qarshiligi', 'undagi potensiallar farqi', 'undan oʻtayotgan tok'], note: 'Boʻlgichda qismdagi V = V_manba × uning qarshiligi ÷ umumiy qarshilik.' }],
  cap: 'Tok–kuchlanish grafiklari. Qarshiligi oʻzgaradigan komponent toʻgʻri chiziq emas, egri chiziq beradi.',
  w: { t: 'Issiq boʻlganda yonadigan ventilyator', s: ['Ketma-ket ulangan termistor va 4.0 kΩ oʻzgarmas rezistorga 6.0 V', '20 °C da (2.0 kΩ): oʻzgarmas rezistordagi V = 6.0 × 4/6 = 4.0 V', '60 °C da (500 Ω): V = 6.0 × 4000/4500 ≈ 5.33 V', 'Ventilyator kalitini, masalan, 5 V dan yuqorida ishlaydigan qilib sozlang'] },
  obj: ['Termistorlar va LDR lar qarshiligi qanday oʻzgarishini tavsiflash', 'Sensorli potensial boʻlgichlardagi qarshilik va kuchlanishlarni hisoblash', 'Sensor zanjirini loyihalash va chiqishni qayerdan olishni tanlash'],
  rw: 'Zamonaviy avtomobillarda ventilyatorlar, yoqilgʻi purkash va konditsionerni boshqarish uchun dvigatel sovituvchisi, akkumulyator, havo va salon haroratini oʻlchaydigan oʻnlab termistorlar bor.',
  r: ['NTC termistor: issiqroq → kichikroq qarshilik.', 'LDR: yorqinroq → kichikroq qarshilik.', 'Oʻzgarmas rezistor qarshilik oʻzgarishini kuchlanish oʻzgarishiga aylantiradi.', 'Chiqishni kerakli oʻzgarish bilan kuchlanishi ortadigan qismdan oling.'],
  hk: 'Qorongʻi tushganda koʻcha chiroqlari oʻz-oʻzidan yonadi, muzlatgichingiz esa kun boʻyi hech kim tugma bosmasdan sovutgichini yoqib-oʻchiradi. Zanjir qorongʻi yoki issiq ekanini qanday “biladi”?',
  tz: 'Keyingi safar: tokni faqat bir tomonga oʻtkazadigan komponentlar.',
  q: senQs.uz,
};

export const NEW_ELEC_2 = [
  { unitId: 'electricity-u2', lesson: eDriftVelocity, uz: eDriftVelocityUz, title: 'Dreyf tezligi', tagline: 'Nima uchun sekin elektronlar bir zumda yorugʻlik beradi', prediction: { en: 'When you switch on a lamp, how fast do you think the electrons in the wire actually move: faster than a car, about walking speed, or slower than a snail?', uz: 'Lampani yoqqaningizda, sizningcha, simdagi elektronlar aslida qanchalik tez harakatlanadi: mashinadan tezmi, piyoda tezligidami yoki shilliqqurtdan sekinmi?' } },
  { unitId: 'electricity-u2', lesson: eInternalResistance, uz: eInternalResistanceUz, title: 'Ichki qarshilik', tagline: 'Nima uchun yuklama ostida batareya kuchlanishi pasayadi', prediction: { en: 'Car headlights dim while the engine is being started. Do you think the battery has suddenly run low, or is something else happening?', uz: 'Dvigatel ishga tushirilayotganda mashina faralari xiralashadi. Sizningcha, akkumulyator birdan quvvatsizlandimi yoki boshqa narsa sodir boʻlyaptimi?' } },
  { unitId: 'electricity-u2', lesson: eSensors, uz: eSensorsUz, title: 'Termistorlar va LDR lar', tagline: 'Issiqlik va yorugʻlikni sezuvchi komponentlar', prediction: { en: 'A streetlight switches itself on when it gets dark. What do you think inside it changes when the light fades?', uz: 'Koʻcha chirogʻi qorongʻi tushganda oʻz-oʻzidan yonadi. Sizningcha, yorugʻlik pasayganda uning ichida nima oʻzgaradi?' } },
];
