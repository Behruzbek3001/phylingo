import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 5 (unit “Nuclear Physics”): radiation types, decay equations, radiation safety. */

// ─────────────────────────────── Alpha, Beta and Gamma ───────────────────────────────

const radQs = bank('a-radiation-types', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is an alpha particle?', o: ['Two protons and two neutrons: a helium nucleus', 'A fast electron from the nucleus', 'A burst of electromagnetic radiation', 'A single free neutron'], e: 'Alpha particles are heavy (4 u) and carry a charge of +2e.', h: 'The nucleus of helium.' },
    uz: { p: 'Alfa zarra nima?', o: ['Ikki proton va ikki neytron: geliy yadrosi', 'Yadrodan chiqqan tez elektron', 'Elektromagnit nurlanish chaqnashi', 'Bitta erkin neytron'], e: 'Alfa zarralar ogʻir (4 u) va +2e zaryad tashiydi.', h: 'Geliy yadrosi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a beta-minus particle?', o: ['A fast electron made in the nucleus when a neutron turns into a proton', 'An electron knocked out of the outer shell', 'A helium nucleus moving at high speed', 'A photon of very high energy'], e: 'The electron is created in the decay itself; there are no electrons in the nucleus beforehand.', h: 'Made inside the nucleus.' },
    uz: { p: 'Beta-minus zarra nima?', o: ['Neytron protonga aylanganda yadroda hosil boʻladigan tez elektron', 'Tashqi qobiqdan urib chiqarilgan elektron', 'Katta tezlikda harakatlanayotgan geliy yadrosi', 'Juda yuqori energiyali foton'], e: 'Elektron yemirilishning oʻzida hosil boʻladi; oldin yadroda elektronlar boʻlmaydi.', h: 'Yadro ichida hosil boʻladi.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is gamma radiation?', o: ['High-energy electromagnetic waves given out by a nucleus', 'Heavy positively charged particles', 'Positive electrons', 'Streams of protons'], e: 'Gamma rays have no mass and no charge; they often follow an alpha or beta decay as the nucleus settles down.', h: 'Part of the electromagnetic spectrum.' },
    uz: { p: 'Gamma nurlanish nima?', o: ['Yadro chiqaradigan yuqori energiyali elektromagnit toʻlqinlar', 'Ogʻir musbat zaryadli zarralar', 'Musbat elektronlar', 'Protonlar oqimi'], e: 'Gamma nurlar massaga ham, zaryadga ham ega emas; ular koʻpincha yadro tinchlanayotganda alfa yoki beta yemirilishdan keyin chiqadi.', h: 'Elektromagnit spektrning bir qismi.' },
  },
  // 4
  {
    t: 'match', d: 1,
    en: { p: 'Match each radiation with what stops it.', pairs: [['Alpha', 'a sheet of paper or a few cm of air'], ['Beta', 'a few mm of aluminium'], ['Gamma', 'reduced by thick lead or concrete'], ['Neutrons', 'slowed by water or thick concrete']], e: 'The more strongly a radiation ionises, the faster it loses energy and the less it penetrates.', h: 'Paper, aluminium, lead, water.' },
    uz: { p: 'Har bir nurlanishni uni toʻxtatadigan narsa bilan moslang.', pairs: [['Alfa', 'qogʻoz varagʻi yoki bir necha sm havo'], ['Beta', 'bir necha mm alyuminiy'], ['Gamma', 'qalin qoʻrgʻoshin yoki beton bilan kamayadi'], ['Neytronlar', 'suv yoki qalin beton bilan sekinlashadi']], e: 'Nurlanish qanchalik kuchli ionlasa, u energiyasini shunchalik tez yoʻqotadi va shunchalik kam oʻtadi.', h: 'Qogʻoz, alyuminiy, qoʻrgʻoshin, suv.' },
  },
  // 5
  {
    t: 'order', d: 1,
    en: { p: 'Order these radiations from most strongly ionising to least.', items: ['Alpha particles', 'Beta particles', 'Gamma rays'], e: 'Alpha is heavy, slow and doubly charged, so it ionises most; gamma is uncharged and ionises least.', h: 'Biggest charge and mass first.' },
    uz: { p: 'Bu nurlanishlarni eng kuchli ionlovchidan eng kuchsiziga tartiblang.', items: ['Alfa zarralar', 'Beta zarralar', 'Gamma nurlar'], e: 'Alfa ogʻir, sekin va ikki karra zaryadlangan, shuning uchun eng koʻp ionlaydi; gamma zaryadsiz va eng kam ionlaydi.', h: 'Eng katta zaryad va massa birinchi.' },
  },
  // 6
  {
    t: 'num', a: 50, u: 'Bq', d: 1,
    en: { p: 'A source gives 3000 decays in 60 s. What is its activity?', s: ['A = ΔN / Δt', '= 3000 / 60', '= 50 Bq'], e: 'One becquerel is one decay per second.', h: 'Decays per second.' },
    uz: { p: 'Manba 60 s da 3000 ta yemirilish beradi. Uning aktivligi qancha?', s: ['A = ΔN / Δt', '= 3000 / 60', '= 50 Bq'], e: 'Bir bekkerel — soniyasiga bitta yemirilish.', h: 'Soniyadagi yemirilishlar.' },
  },
  // 7
  {
    t: 'num', a: 60, u: 'counts/min', d: 2,
    en: { p: 'A Geiger counter near a source reads 85 counts/min. The background count is 25 counts/min. What is the corrected count rate from the source?', s: ['corrected = measured − background', '= 85 − 25', '= 60 counts/min'], e: 'Background radiation is always present, so it must be subtracted to find what the source alone gives.', h: 'Subtract the background.' },
    uz: { u: 'sanoq/min', p: 'Manba yonidagi Geyger hisoblagichi 85 sanoq/min koʻrsatadi. Fon sanogʻi 25 sanoq/min. Manbadan keladigan tuzatilgan sanoq tezligi qancha?', s: ['tuzatilgan = oʻlchangan − fon', '= 85 − 25', '= 60 sanoq/min'], e: 'Fon nurlanishi doimo mavjud, shuning uchun manbaning oʻzi qancha berishini topish uchun uni ayirish kerak.', h: 'Fonni ayiring.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Gamma rays are not deflected by electric or magnetic fields.', e: 'True. Gamma rays carry no charge, so fields exert no force on them.', h: 'No charge, no force.' },
    uz: { p: 'Gamma nurlar elektr yoki magnit maydonlarda ogʻmaydi.', e: 'Toʻgʻri. Gamma nurlar zaryad tashimaydi, shuning uchun maydonlar ularga kuch bilan taʼsir qilmaydi.', h: 'Zaryad yoʻq — kuch yoʻq.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a magnetic field, alpha and beta particles curve in opposite directions. Why?', o: ['They carry charges of opposite sign', 'Alpha particles move faster', 'Beta particles are heavier', 'Gamma rays push them apart'], e: 'Alpha is positive (+2e) and beta-minus is negative (−e), so the magnetic force on them points in opposite directions.', h: 'Look at the signs of their charges.' },
    uz: { p: 'Magnit maydonda alfa va beta zarralar qarama-qarshi tomonlarga egiladi. Nima uchun?', o: ['Ular qarama-qarshi ishorali zaryad tashiydi', 'Alfa zarralar tezroq harakatlanadi', 'Beta zarralar ogʻirroq', 'Gamma nurlar ularni bir-biridan itaradi'], e: 'Alfa musbat (+2e), beta-minus esa manfiy (−e), shuning uchun ularga taʼsir qiluvchi magnit kuch qarama-qarshi yoʻnalgan.', h: 'Zaryadlarining ishorasiga qarang.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Beta particles are bent much more sharply than alpha particles in the same field. Why?', o: ['A beta particle has a far smaller mass, so the force changes its direction much more easily', 'A beta particle has a larger charge', 'Beta particles move more slowly', 'Alpha particles are uncharged'], e: 'An alpha particle is about 7000 times heavier than an electron, so its path barely bends.', h: 'Compare their masses.' },
    uz: { p: 'Bir xil maydonda beta zarralar alfa zarralardan ancha keskin egiladi. Nima uchun?', o: ['Beta zarraning massasi ancha kichik, shuning uchun kuch uning yoʻnalishini ancha oson oʻzgartiradi', 'Beta zarraning zaryadi kattaroq', 'Beta zarralar sekinroq harakatlanadi', 'Alfa zarralar zaryadsiz'], e: 'Alfa zarra elektrondan taxminan 7000 baravar ogʻir, shuning uchun uning yoʻli deyarli egilmaydi.', h: 'Ularning massalarini solishtiring.' },
  },
  // 11
  {
    t: 'num', a: 3.2e-19, u: 'C', d: 2, tol: 0.02,
    en: { p: 'What is the charge of an alpha particle in coulombs? (e = 1.6 × 10⁻¹⁹ C)', s: ['q = +2e', '= 2 × 1.6 × 10⁻¹⁹', '= 3.2 × 10⁻¹⁹ C'], e: 'Two protons give a charge of +2e.', h: 'Two protons.' },
    uz: { p: 'Alfa zarraning zaryadi necha kulon? (e = 1.6 × 10⁻¹⁹ C)', s: ['q = +2e', '= 2 × 1.6 × 10⁻¹⁹', '= 3.2 × 10⁻¹⁹ C'], e: 'Ikki proton +2e zaryad beradi.', h: 'Ikki proton.' },
  },
  // 12
  {
    t: 'num', a: 6.64e-27, u: 'kg', d: 2, tol: 0.02,
    en: { p: 'An alpha particle has a mass of about 4 u. What is that in kilograms? (1 u = 1.66 × 10⁻²⁷ kg)', s: ['m = 4 × 1.66 × 10⁻²⁷', '= 6.64 × 10⁻²⁷ kg'], e: 'Tiny, but thousands of times heavier than a beta particle.', h: 'Multiply by 1.66 × 10⁻²⁷.' },
    uz: { p: 'Alfa zarraning massasi taxminan 4 u. Bu necha kilogramm? (1 u = 1.66 × 10⁻²⁷ kg)', s: ['m = 4 × 1.66 × 10⁻²⁷', '= 6.64 × 10⁻²⁷ kg'], e: 'Juda kichik, lekin beta zarradan minglab baravar ogʻir.', h: '1.66 × 10⁻²⁷ ga koʻpaytiring.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student summarises the three radiations. Which line is wrong?', lines: ['Alpha particles are helium nuclei', 'Beta particles are electrons from the nucleus', 'Gamma rays are the most strongly ionising', 'Gamma rays travel at the speed of light'], e: 'Gamma rays are the LEAST ionising (and most penetrating). Alpha particles are the most strongly ionising.', h: 'Penetrating is not the same as ionising.' },
    uz: { p: 'Oʻquvchi uch nurlanishni umumlashtiradi. Qaysi qator notoʻgʻri?', lines: ['Alfa zarralar geliy yadrolaridir', 'Beta zarralar yadrodan chiqqan elektronlardir', 'Gamma nurlar eng kuchli ionlovchi', 'Gamma nurlar yorugʻlik tezligida tarqaladi'], e: 'Gamma nurlar ENG KAM ionlovchi (va eng oʻtuvchan). Eng kuchli ionlovchi — alfa zarralar.', h: 'Oʻtuvchanlik ionlash bilan bir xil emas.' },
  },
  // 14
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An alpha source outside the body is fairly safe, but it is very dangerous if swallowed or breathed in.', e: 'True. Outside, the dead outer layer of skin stops alpha; inside, it dumps all its energy into living cells.', h: 'Where is the source?' },
    uz: { p: 'Tanadan tashqaridagi alfa manba ancha xavfsiz, lekin u yutilsa yoki nafas bilan kirsa juda xavfli.', e: 'Toʻgʻri. Tashqarida terining oʻlik ustki qatlami alfani toʻxtatadi; ichkarida esa u butun energiyasini tirik hujayralarga beradi.', h: 'Manba qayerda?' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Smoke detectors contain a small alpha source (americium-241). Why alpha?', o: ['Alpha ionises the air strongly but travels only a few cm, so it does not escape the detector', 'Alpha passes through walls to reach every room', 'Alpha has the longest range of any radiation', 'Alpha does not ionise the air at all'], e: 'The ionised air carries a small current; smoke absorbs the alpha particles, the current falls and the alarm sounds.', h: 'Strong ionisation, short range.' },
    uz: { p: 'Tutun detektorlarida kichik alfa manba (ameritsiy-241) bor. Nima uchun aynan alfa?', o: ['Alfa havoni kuchli ionlaydi, lekin atigi bir necha sm yuradi, shuning uchun detektordan chiqmaydi', 'Alfa devorlardan oʻtib har bir xonaga yetadi', 'Alfa barcha nurlanishlar ichida eng uzoqqa yetadi', 'Alfa havoni umuman ionlamaydi'], e: 'Ionlangan havo kichik tok oʻtkazadi; tutun alfa zarralarni yutadi, tok kamayadi va signal chaladi.', h: 'Kuchli ionlash, qisqa masofa.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A paper factory uses a beta source and detector to control paper thickness. Why beta?', o: ['Paper partly absorbs beta, so the count changes noticeably as the thickness changes', 'Alpha would pass through paper too easily', 'Gamma would be completely stopped by paper', 'Beta cannot pass through paper at all'], e: 'Alpha would be stopped completely and gamma would hardly notice the paper; beta is in between.', h: 'Which radiation is partly absorbed by paper?' },
    uz: { p: 'Qogʻoz fabrikasi qogʻoz qalinligini nazorat qilish uchun beta manba va detektordan foydalanadi. Nima uchun beta?', o: ['Qogʻoz betani qisman yutadi, shuning uchun qalinlik oʻzgarganda sanoq sezilarli oʻzgaradi', 'Alfa qogʻozdan juda oson oʻtib ketardi', 'Gamma qogʻozda butunlay toʻxtardi', 'Beta qogʻozdan umuman oʻta olmaydi'], e: 'Alfa butunlay toʻxtardi, gamma esa qogʻozni deyarli sezmasdi; beta oʻrtada.', h: 'Qaysi nurlanish qogʻozda qisman yutiladi?' },
  },
  // 17
  {
    t: 'num', a: 6.0e6, u: '', d: 2, tol: 0.02,
    en: { p: 'A source has an activity of 2.0 × 10⁴ Bq. How many nuclei decay in 5 minutes?', s: ['t = 5 × 60 = 300 s', 'N = A t = 2.0 × 10⁴ × 300', '= 6.0 × 10⁶'], e: 'Six million decays — yet the sample hardly changes, because it contains vastly more nuclei.', h: 'Convert minutes to seconds.' },
    uz: { p: 'Manbaning aktivligi 2.0 × 10⁴ Bq. 5 daqiqada nechta yadro yemiriladi?', s: ['t = 5 × 60 = 300 s', 'N = A t = 2.0 × 10⁴ × 300', '= 6.0 × 10⁶'], e: 'Olti million yemirilish — lekin namuna deyarli oʻzgarmaydi, chunki unda yadrolar beqiyos koʻp.', h: 'Daqiqalarni soniyalarga aylantiring.' },
  },
  // 18
  {
    t: 'fill', a: 1000, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An activity of 1 kBq means ___ decays every second.', e: '1 kBq = 1000 Bq, and 1 Bq is one decay per second.', h: 'Kilo means a thousand.' },
    uz: { p: 'Gapni toʻldiring.', sen: '1 kBq aktivlik har soniyada ___ ta yemirilish degani.', e: '1 kBq = 1000 Bq, 1 Bq esa soniyasiga bitta yemirilish.', h: 'Kilo — ming degani.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Where does most natural background radiation come from?', o: ['Radon gas from rocks, cosmic rays, food and the ground', 'Mobile phones and Wi-Fi routers', 'Overhead power lines', 'Light reflected from the Moon'], e: 'Radio waves from phones are non-ionising. Radon gas seeping from granite is often the largest single source.', h: 'Rocks, space and food.' },
    uz: { p: 'Tabiiy fon nurlanishining koʻp qismi qayerdan keladi?', o: ['Togʻ jinslaridan chiqadigan radon gazi, kosmik nurlar, oziq-ovqat va tuproqdan', 'Mobil telefonlar va Wi-Fi routerlardan', 'Havo elektr uzatish liniyalaridan', 'Oydan qaytgan yorugʻlikdan'], e: 'Telefonlarning radio toʻlqinlari ionlamaydi. Granitdan sizib chiqadigan radon gazi koʻpincha eng katta yagona manba.', h: 'Togʻ jinslari, koinot va oziq-ovqat.' },
  },
  // 20
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: with no absorber a source gives 480 counts/min; with paper 470; with 3 mm of aluminium 40. Background is 30 counts/min. What does the source emit?', o: ['Beta: paper hardly reduces the count, but aluminium stops almost all of it', 'Alpha only', 'Gamma only', 'Nothing above background'], e: 'Paper would have stopped alpha; with aluminium the count drops almost to background, so there is little or no gamma.', h: 'What does each absorber remove?' },
    uz: { p: 'Amaliy: yutuvchisiz manba 480 sanoq/min beradi; qogʻoz bilan 470; 3 mm alyuminiy bilan 40. Fon 30 sanoq/min. Manba nima chiqaradi?', o: ['Beta: qogʻoz sanoqni deyarli kamaytirmaydi, lekin alyuminiy uni deyarli toʻliq toʻxtatadi', 'Faqat alfa', 'Faqat gamma', 'Fondan ortiq hech narsa'], e: 'Qogʻoz alfani toʻxtatgan boʻlardi; alyuminiy bilan sanoq deyarli fongacha tushadi, demak gamma juda oz yoki umuman yoʻq.', h: 'Har bir yutuvchi nimani olib tashlaydi?' },
  },
  // 21
  {
    t: 'num', a: 10, u: 'counts/min', d: 2, practical: true,
    en: { p: 'Practical: in the same experiment, what is the corrected count rate with 3 mm of aluminium (reading 40 counts/min, background 30 counts/min)?', s: ['corrected = 40 − 30', '= 10 counts/min'], e: 'A small corrected count could be a little gamma or the most energetic betas getting through.', h: 'Subtract the background.' },
    uz: { u: 'sanoq/min', p: 'Amaliy: shu tajribada 3 mm alyuminiy bilan tuzatilgan sanoq tezligi qancha (koʻrsatkich 40 sanoq/min, fon 30 sanoq/min)?', s: ['tuzatilgan = 40 − 30', '= 10 sanoq/min'], e: 'Kichik tuzatilgan sanoq biroz gamma yoki oʻtib ketgan eng energetik betalar boʻlishi mumkin.', h: 'Fonni ayiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Radioactive decay is random: nobody can predict when a particular nucleus will decay.', e: 'True. We can only say what fraction of a large sample will decay in a given time.', h: 'Random, like dice.' },
    uz: { p: 'Radioaktiv yemirilish tasodifiy: hech kim maʼlum bir yadro qachon yemirilishini oldindan ayta olmaydi.', e: 'Toʻgʻri. Biz faqat katta namunaning qancha qismi maʼlum vaqtda yemirilishini ayta olamiz.', h: 'Zar kabi tasodifiy.' },
  },
  // 23
  {
    t: 'num', a: 142857, u: '', d: 3, tol: 0.02,
    en: { p: 'A 5.0 MeV alpha particle makes ion pairs in air, using about 35 eV for each. Roughly how many ion pairs does it make before it stops?', s: ['N = 5.0 × 10⁶ eV / 35 eV', '≈ 1.43 × 10⁵'], e: 'Over a hundred thousand ionisations in a few centimetres — that is why alpha is so strongly ionising and so short-ranged.', h: 'Total energy divided by energy per ion pair.' },
    uz: { p: '5.0 MeV alfa zarra havoda ion juftlari hosil qiladi va har biriga taxminan 35 eV sarflaydi. U toʻxtaguncha taxminan nechta ion jufti hosil qiladi?', s: ['N = 5.0 × 10⁶ eV / 35 eV', '≈ 1.43 × 10⁵'], e: 'Bir necha santimetrda yuz mingdan ortiq ionlash — shuning uchun alfa juda kuchli ionlaydi va qisqa masofaga yetadi.', h: 'Umumiy energiyani bitta ion jufti energiyasiga boʻling.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is gamma radiation used to sterilise sealed medical equipment?', o: ['It passes through the sealed packaging and kills bacteria inside', 'It makes the equipment radioactive', 'It heats the equipment to boiling point', 'The packaging stops it, protecting the equipment'], e: 'The equipment can be sterilised after sealing, and it does not become radioactive.', h: 'Penetrating and deadly to microbes.' },
    uz: { p: 'Nima uchun muhrlangan tibbiy asboblarni sterillash uchun gamma nurlanishdan foydalaniladi?', o: ['U muhrlangan qadoqdan oʻtib, ichidagi bakteriyalarni oʻldiradi', 'U asboblarni radioaktiv qiladi', 'U asboblarni qaynash nuqtasigacha qizdiradi', 'Qadoq uni toʻxtatib, asboblarni himoya qiladi'], e: 'Asboblarni muhrlangandan keyin sterillash mumkin va ular radioaktiv boʻlib qolmaydi.', h: 'Oʻtuvchan va mikroblar uchun halokatli.' },
  },
  // 25
  {
    t: 'num', a: 5, u: '%', d: 2,
    en: { p: 'An alpha particle leaves a nucleus at 1.5 × 10⁷ m/s. What percentage of the speed of light (3.0 × 10⁸ m/s) is this?', s: ['fraction = 1.5 × 10⁷ / 3.0 × 10⁸', '= 0.05', '= 5%'], e: 'Fast, but slow compared with beta particles, which can approach the speed of light.', h: 'Divide by c.' },
    uz: { p: 'Alfa zarra yadrodan 1.5 × 10⁷ m/s tezlik bilan chiqadi. Bu yorugʻlik tezligining (3.0 × 10⁸ m/s) necha foizi?', s: ['ulush = 1.5 × 10⁷ / 3.0 × 10⁸', '= 0.05', '= 5%'], e: 'Tez, lekin yorugʻlik tezligiga yaqinlasha oladigan beta zarralarga nisbatan sekin.', h: 'c ga boʻling.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Gamma emission changes the number of protons in a nucleus.', e: 'False. Gamma emission only carries away energy; the numbers of protons and neutrons stay the same.', h: 'Energy only.' },
    uz: { p: 'Gamma nurlanish yadrodagi protonlar sonini oʻzgartiradi.', e: 'Notoʻgʻri. Gamma nurlanish faqat energiya olib ketadi; protonlar va neytronlar soni oʻzgarmaydi.', h: 'Faqat energiya.' },
  },
]);

export const aRadiationTypes: Lesson = {
  id: 'a-radiation-types',
  title: 'Alpha, Beta and Gamma',
  tagline: 'Three kinds of radiation from unstable nuclei',
  level: 2,
  hook: 'In 1899 Ernest Rutherford found that uranium gives out two different “rays”: one stopped by a sheet of paper, the other passing through. He named them after the first letters of the Greek alphabet.',
  teaser: 'Next time: writing the equations that track what a nucleus turns into.',
  concepts: [
    { heading: 'Three radiations', body: 'Unstable nuclei emit **alpha particles** (2 protons + 2 neutrons, charge +2e), **beta particles** (fast electrons made in the nucleus, charge −e) or **gamma rays** (high-energy electromagnetic waves with no charge or mass).' },
    { heading: 'Ionising and penetrating', body: 'Alpha is the **most ionising** and is stopped by paper; beta is stopped by a few mm of aluminium; gamma is the **most penetrating** and is only reduced by thick lead. The more a radiation ionises, the shorter its range.' },
    { heading: 'Deflection in fields', body: 'Alpha and beta curve in **opposite directions** in a magnetic or electric field because their charges have opposite signs. Beta bends much more because it is far lighter. Gamma is **not deflected**.' },
    { heading: 'Activity and background', body: 'The **activity** of a source is the number of decays per second, in **becquerels** (Bq). Detectors always pick up **background radiation**, which must be subtracted from every reading.' },
  ],
  formulas: [
    {
      name: 'Activity',
      expr: 'A = ΔN / Δt',
      vars: [
        { sym: 'A', meaning: 'activity', unit: 'Bq' },
        { sym: 'ΔN', meaning: 'number of nuclei that decay', unit: '—' },
        { sym: 'Δt', meaning: 'time taken', unit: 's' },
      ],
      note: '1 Bq = one decay per second. Corrected count rate = measured count rate − background count rate.',
    },
  ],
  visual: { kind: 'decay', caption: 'Each unstable nucleus decays at a random moment, sending out an alpha particle, a beta particle or a gamma ray.' },
  worked: {
    title: 'Identifying a radiation',
    steps: ['No absorber: 480 counts/min; paper: 470; 3 mm aluminium: 40; background 30', 'Paper barely changes the count, so there is no significant alpha', 'Aluminium cuts the count almost to background, so it is beta', 'Corrected count with aluminium = 40 − 30 = 10 counts/min'],
  },
  objectives: ['Describe the nature, charge and mass of alpha, beta and gamma radiation', 'Compare their ionising power, penetration and deflection in fields', 'Calculate activity and correct count rates for background'],
  realWorld: 'Every household smoke alarm holds a tiny alpha source: the moment smoke absorbs its alpha particles, the ionisation current drops and the alarm sounds.',
  questions: radQs.questions,
  review: ['Alpha: helium nucleus, +2e, stopped by paper, most ionising.', 'Beta: fast electron, −e, stopped by mm of aluminium.', 'Gamma: EM wave, uncharged, most penetrating, not deflected.', 'Activity A = ΔN / Δt in Bq; always subtract background.'],
};

export const aRadiationTypesUz: LessonPack = {
  c: [
    ['Uch nurlanish', 'Beqaror yadrolar **alfa zarralar** (2 proton + 2 neytron, zaryadi +2e), **beta zarralar** (yadroda hosil boʻladigan tez elektronlar, zaryadi −e) yoki **gamma nurlar** (zaryadi ham, massasi ham boʻlmagan yuqori energiyali elektromagnit toʻlqinlar) chiqaradi.'],
    ['Ionlash va oʻtuvchanlik', 'Alfa **eng kuchli ionlovchi** va qogʻozda toʻxtaydi; beta bir necha mm alyuminiyda toʻxtaydi; gamma **eng oʻtuvchan** va faqat qalin qoʻrgʻoshin bilan kamayadi. Nurlanish qanchalik koʻp ionlasa, uning yetish masofasi shunchalik qisqa.'],
    ['Maydonlarda ogʻish', 'Alfa va beta magnit yoki elektr maydonda **qarama-qarshi tomonlarga** egiladi, chunki ularning zaryadlari qarama-qarshi ishorali. Beta ancha yengil boʻlgani uchun ancha koʻp egiladi. Gamma **ogʻmaydi**.'],
    ['Aktivlik va fon', 'Manbaning **aktivligi** — soniyadagi yemirilishlar soni, **bekkerellarda** (Bq). Detektorlar doimo **fon nurlanishini** ham qayd etadi, uni har bir oʻlchovdan ayirish kerak.'],
  ],
  f: [{ n: 'Aktivlik', v: ['aktivlik', 'yemirilgan yadrolar soni', 'oʻtgan vaqt'], note: '1 Bq = soniyasiga bitta yemirilish. Tuzatilgan sanoq tezligi = oʻlchangan sanoq tezligi − fon sanoq tezligi.' }],
  cap: 'Har bir beqaror yadro tasodifiy paytda yemirilib, alfa zarra, beta zarra yoki gamma nur chiqaradi.',
  w: { t: 'Nurlanishni aniqlash', s: ['Yutuvchisiz: 480 sanoq/min; qogʻoz: 470; 3 mm alyuminiy: 40; fon 30', 'Qogʻoz sanoqni deyarli oʻzgartirmaydi, demak sezilarli alfa yoʻq', 'Alyuminiy sanoqni deyarli fongacha kamaytiradi, demak bu beta', 'Alyuminiy bilan tuzatilgan sanoq = 40 − 30 = 10 sanoq/min'] },
  obj: ['Alfa, beta va gamma nurlanishning tabiati, zaryadi va massasini tasvirlash', 'Ularning ionlash qobiliyati, oʻtuvchanligi va maydonlarda ogʻishini solishtirish', 'Aktivlikni hisoblash va sanoq tezligini fon uchun tuzatish'],
  rw: 'Har bir uy tutun signalizatsiyasida kichkina alfa manba bor: tutun uning alfa zarralarini yutishi bilan ionlanish toki kamayadi va signal chaladi.',
  r: ['Alfa: geliy yadrosi, +2e, qogʻozda toʻxtaydi, eng kuchli ionlovchi.', 'Beta: tez elektron, −e, mm alyuminiyda toʻxtaydi.', 'Gamma: EM toʻlqin, zaryadsiz, eng oʻtuvchan, ogʻmaydi.', 'Aktivlik A = ΔN / Δt, Bq da; fonni doimo ayiring.'],
  hk: '1899 yilda Ernest Rezerford uran ikki xil “nur” chiqarishini aniqladi: biri qogʻoz varagʻida toʻxtardi, ikkinchisi oʻtib ketardi. U ularni yunon alifbosining birinchi harflari bilan atadi.',
  tz: 'Keyingi safar: yadro nimaga aylanishini kuzatadigan tenglamalarni yozish.',
  q: radQs.uz,
};

// ─────────────────────────────── Decay Equations ───────────────────────────────

const deqQs = bank('a-decay-equations', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What happens to the nucleon number A and proton number Z in alpha decay?', o: ['A falls by 4 and Z falls by 2', 'A falls by 2 and Z falls by 4', 'A stays the same and Z rises by 1', 'Neither A nor Z changes'], e: 'The nucleus loses an alpha particle — 4 nucleons, 2 of them protons.', h: 'Remove a helium nucleus.' },
    uz: { p: 'Alfa yemirilishda nuklonlar soni A va protonlar soni Z bilan nima sodir boʻladi?', o: ['A 4 ga, Z esa 2 ga kamayadi', 'A 2 ga, Z esa 4 ga kamayadi', 'A oʻzgarmaydi, Z esa 1 ga ortadi', 'A ham, Z ham oʻzgarmaydi'], e: 'Yadro alfa zarrani yoʻqotadi — 4 nuklon, ulardan 2 tasi proton.', h: 'Geliy yadrosini olib tashlang.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens to A and Z in beta-minus decay?', o: ['A stays the same and Z rises by 1', 'A falls by 4 and Z falls by 2', 'A rises by 1 and Z stays the same', 'A stays the same and Z falls by 1'], e: 'A neutron becomes a proton: the total number of nucleons is unchanged, but there is one more proton.', h: 'A neutron turns into a proton.' },
    uz: { p: 'Beta-minus yemirilishda A va Z bilan nima sodir boʻladi?', o: ['A oʻzgarmaydi, Z esa 1 ga ortadi', 'A 4 ga, Z esa 2 ga kamayadi', 'A 1 ga ortadi, Z esa oʻzgarmaydi', 'A oʻzgarmaydi, Z esa 1 ga kamayadi'], e: 'Neytron protonga aylanadi: nuklonlarning umumiy soni oʻzgarmaydi, lekin bitta proton koʻpayadi.', h: 'Neytron protonga aylanadi.' },
  },
  // 3
  {
    t: 'num', a: 234, u: '', d: 1,
    en: { p: 'Uranium-238 (Z = 92) emits an alpha particle. What is the nucleon number of the new nucleus?', s: ['A_new = 238 − 4', '= 234'], e: 'The daughter nucleus is thorium-234.', h: 'Alpha takes away 4 nucleons.' },
    uz: { p: 'Uran-238 (Z = 92) alfa zarra chiqaradi. Yangi yadroning nuklonlar soni qancha?', s: ['A_yangi = 238 − 4', '= 234'], e: 'Hosila yadro — toriy-234.', h: 'Alfa 4 ta nuklonni olib ketadi.' },
  },
  // 4
  {
    t: 'num', a: 90, u: '', d: 1,
    en: { p: 'In the same decay, what is the proton number of the new nucleus?', s: ['Z_new = 92 − 2', '= 90'], e: 'Z = 90 is thorium, so the element has changed.', h: 'Alpha takes away 2 protons.' },
    uz: { p: 'Xuddi shu yemirilishda yangi yadroning protonlar soni qancha?', s: ['Z_yangi = 92 − 2', '= 90'], e: 'Z = 90 — bu toriy, demak element oʻzgardi.', h: 'Alfa 2 ta protonni olib ketadi.' },
  },
  // 5
  {
    t: 'num', a: 7, u: '', d: 2,
    en: { p: 'Carbon-14 (Z = 6) decays by beta-minus emission. What is the proton number of the new nucleus?', s: ['Z_new = 6 + 1', '= 7'], e: 'Z = 7 is nitrogen: carbon-14 becomes nitrogen-14. This decay is the basis of radiocarbon dating.', h: 'Beta-minus adds one proton.' },
    uz: { p: 'Uglerod-14 (Z = 6) beta-minus nurlanish bilan yemiriladi. Yangi yadroning protonlar soni qancha?', s: ['Z_yangi = 6 + 1', '= 7'], e: 'Z = 7 — bu azot: uglerod-14 azot-14 ga aylanadi. Bu yemirilish radiouglerod usulida yosh aniqlashning asosi.', h: 'Beta-minus bitta proton qoʻshadi.' },
  },
  // 6
  {
    t: 'num', a: 91, u: '', d: 2,
    en: { p: 'Thorium-234 (Z = 90) decays by beta-minus emission. What is the new proton number?', s: ['Z_new = 90 + 1', '= 91'], e: 'The daughter is protactinium-234; the nucleon number stays 234.', h: 'Z goes up by one.' },
    uz: { p: 'Toriy-234 (Z = 90) beta-minus nurlanish bilan yemiriladi. Yangi protonlar soni qancha?', s: ['Z_yangi = 90 + 1', '= 91'], e: 'Hosila — protaktiniy-234; nuklonlar soni 234 ligicha qoladi.', h: 'Z bittaga ortadi.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Gamma emission changes neither the nucleon number nor the proton number.', e: 'True. A gamma ray is a photon: the nucleus just drops to a lower energy state.', h: 'No particles leave.' },
    uz: { p: 'Gamma nurlanish na nuklonlar sonini, na protonlar sonini oʻzgartiradi.', e: 'Toʻgʻri. Gamma nur — bu foton: yadro shunchaki quyiroq energiya holatiga tushadi.', h: 'Hech qanday zarra chiqmaydi.' },
  },
  // 8
  {
    t: 'fill', a: 222, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Radium-226 (Z = 88) emits an alpha particle and becomes radon with nucleon number ___.', e: '226 − 4 = 222: radon-222, the radioactive gas that seeps out of rocks.', h: 'Subtract 4.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Radiy-226 (Z = 88) alfa zarra chiqarib, nuklonlar soni ___ boʻlgan radonga aylanadi.', e: '226 − 4 = 222: radon-222, togʻ jinslaridan sizib chiqadigan radioaktiv gaz.', h: '4 ni ayiring.' },
  },
  // 9
  {
    t: 'num', a: 82, u: '', d: 2,
    en: { p: 'Polonium-210 (Z = 84) emits an alpha particle. What is the proton number of the product?', s: ['Z_new = 84 − 2', '= 82'], e: 'Z = 82 is lead: polonium-210 becomes stable lead-206.', h: 'Alpha removes 2 protons.' },
    uz: { p: 'Poloniy-210 (Z = 84) alfa zarra chiqaradi. Mahsulotning protonlar soni qancha?', s: ['Z_yangi = 84 − 2', '= 82'], e: 'Z = 82 — bu qoʻrgʻoshin: poloniy-210 barqaror qoʻrgʻoshin-206 ga aylanadi.', h: 'Alfa 2 ta protonni olib ketadi.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each type of decay with how it changes A and Z.', pairs: [['Alpha decay', 'A falls by 4, Z falls by 2'], ['Beta-minus decay', 'A unchanged, Z rises by 1'], ['Gamma emission', 'A and Z both unchanged'], ['Positron emission', 'A unchanged, Z falls by 1']], e: 'Writing balanced equations is simply keeping track of these changes.', h: 'Which particle leaves?' },
    uz: { p: 'Har bir yemirilish turini u A va Z ni qanday oʻzgartirishi bilan moslang.', pairs: [['Alfa yemirilish', 'A 4 ga, Z 2 ga kamayadi'], ['Beta-minus yemirilish', 'A oʻzgarmaydi, Z 1 ga ortadi'], ['Gamma nurlanish', 'A ham, Z ham oʻzgarmaydi'], ['Pozitron nurlanish', 'A oʻzgarmaydi, Z 1 ga kamayadi']], e: 'Muvozanatlangan tenglamalarni yozish — shunchaki shu oʻzgarishlarni kuzatib borish.', h: 'Qaysi zarra chiqib ketadi?' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens inside the nucleus during beta-minus decay?', o: ['A neutron changes into a proton, and an electron is created and emitted', 'A proton changes into a neutron', 'An orbiting electron falls into the nucleus', 'Two neutrons join together'], e: 'An antineutrino is also emitted, carrying away some of the energy.', h: 'Neutron → proton + electron.' },
    uz: { p: 'Beta-minus yemirilish vaqtida yadro ichida nima sodir boʻladi?', o: ['Neytron protonga aylanadi, elektron esa hosil boʻlib chiqariladi', 'Proton neytronga aylanadi', 'Orbitadagi elektron yadroga tushadi', 'Ikki neytron birlashadi'], e: 'Shuningdek antineytrino ham chiqadi va energiyaning bir qismini olib ketadi.', h: 'Neytron → proton + elektron.' },
  },
  // 12
  {
    t: 'num', a: 8, u: '', d: 3,
    en: { p: 'Uranium-238 decays through a chain of steps to stable lead-206. Only alpha decays change A. How many alpha decays are in the chain?', s: ['Change in A = 238 − 206 = 32', 'Each alpha removes 4', 'number = 32 / 4 = 8'], e: 'Beta decays do not change A, so the drop in A is due to alpha decays alone.', h: 'Divide the change in A by 4.' },
    uz: { p: 'Uran-238 bir qator bosqichlar orqali barqaror qoʻrgʻoshin-206 ga yemiriladi. A ni faqat alfa yemirilishlar oʻzgartiradi. Zanjirda nechta alfa yemirilish bor?', s: ['A ning oʻzgarishi = 238 − 206 = 32', 'Har bir alfa 4 ni olib ketadi', 'soni = 32 / 4 = 8'], e: 'Beta yemirilishlar A ni oʻzgartirmaydi, shuning uchun A ning kamayishi faqat alfa yemirilishlar hisobiga.', h: 'A ning oʻzgarishini 4 ga boʻling.' },
  },
  // 13
  {
    t: 'num', a: 6, u: '', d: 3,
    en: { p: 'In the same chain (Z = 92 → Z = 82), the 8 alpha decays lower Z by 16. How many beta-minus decays must there be?', s: ['After 8 alphas: Z = 92 − 16 = 76', 'Lead needs Z = 82', 'beta decays = 82 − 76 = 6'], e: 'Each beta-minus decay raises Z by 1, bringing it back up to 82.', h: 'Each beta adds one to Z.' },
    uz: { p: 'Xuddi shu zanjirda (Z = 92 → Z = 82) 8 ta alfa yemirilish Z ni 16 ga kamaytiradi. Nechta beta-minus yemirilish boʻlishi kerak?', s: ['8 ta alfadan keyin: Z = 92 − 16 = 76', 'Qoʻrgʻoshinga Z = 82 kerak', 'beta yemirilishlar = 82 − 76 = 6'], e: 'Har bir beta-minus yemirilish Z ni 1 ga oshirib, uni 82 gacha qaytaradi.', h: 'Har bir beta Z ga bitta qoʻshadi.' },
  },
  // 14
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student writes out the alpha decay of uranium-238. Which line is wrong?', lines: ['Uranium-238 has Z = 92', 'It emits an alpha particle with A = 4 and Z = 2', 'The new nucleus has A = 236 and Z = 90', 'The new element is thorium'], e: 'A should be 238 − 4 = 234, not 236. The student subtracted 2 from A as well as from Z.', h: 'Check the nucleon number.' },
    uz: { p: 'Oʻquvchi uran-238 ning alfa yemirilishini yozadi. Qaysi qator notoʻgʻri?', lines: ['Uran-238 da Z = 92', 'U A = 4 va Z = 2 boʻlgan alfa zarra chiqaradi', 'Yangi yadroda A = 236 va Z = 90', 'Yangi element — toriy'], e: 'A 236 emas, 238 − 4 = 234 boʻlishi kerak. Oʻquvchi Z dan tashqari A dan ham 2 ni ayirgan.', h: 'Nuklonlar sonini tekshiring.' },
  },
  // 15
  {
    t: 'order', d: 2,
    en: { p: 'Uranium-238 decays by alpha, then beta, then beta. Put the nuclei in order.', items: ['Uranium-238', 'Thorium-234', 'Protactinium-234', 'Uranium-234'], e: 'U-238 → (alpha) Th-234 → (beta) Pa-234 → (beta) U-234: two betas bring Z back to 92.', h: 'Alpha changes A; betas change only Z.' },
    uz: { p: 'Uran-238 alfa, soʻng beta, soʻng yana beta bilan yemiriladi. Yadrolarni tartiblang.', items: ['Uran-238', 'Toriy-234', 'Protaktiniy-234', 'Uran-234'], e: 'U-238 → (alfa) Th-234 → (beta) Pa-234 → (beta) U-234: ikkita beta Z ni yana 92 ga qaytaradi.', h: 'Alfa A ni oʻzgartiradi; betalar faqat Z ni.' },
  },
  // 16
  {
    t: 'num', a: 142, u: '', d: 2,
    en: { p: 'How many neutrons are in a nucleus of uranium-234 (Z = 92)?', s: ['N = A − Z', '= 234 − 92', '= 142'], e: 'Compared with uranium-238, it has four fewer neutrons but the same number of protons: an isotope.', h: 'N = A − Z.' },
    uz: { p: 'Uran-234 (Z = 92) yadrosida nechta neytron bor?', s: ['N = A − Z', '= 234 − 92', '= 142'], e: 'Uran-238 ga nisbatan unda protonlar soni bir xil, neytronlar esa toʻrttaga kam: bu izotop.', h: 'N = A − Z.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In every nuclear decay, the total charge and the total number of nucleons are conserved.', e: 'True. That is why the top numbers and the bottom numbers must each balance in a decay equation.', h: 'Conservation laws.' },
    uz: { p: 'Har bir yadro yemirilishida umumiy zaryad va nuklonlarning umumiy soni saqlanadi.', e: 'Toʻgʻri. Shuning uchun yemirilish tenglamasida yuqori sonlar ham, pastki sonlar ham alohida muvozanatlanishi kerak.', h: 'Saqlanish qonunlari.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do alpha and beta decay change the element, while gamma emission does not?', o: ['The element is set by the proton number Z, which changes only in alpha and beta decay', 'The element is set by the nucleon number A', 'Gamma emission adds electrons to the atom', 'The element is set by the number of neutrons'], e: 'Change Z and you have a different element with different chemistry.', h: 'What defines an element?' },
    uz: { p: 'Nima uchun alfa va beta yemirilish elementni oʻzgartiradi, gamma nurlanish esa yoʻq?', o: ['Elementni protonlar soni Z belgilaydi, u faqat alfa va beta yemirilishda oʻzgaradi', 'Elementni nuklonlar soni A belgilaydi', 'Gamma nurlanish atomga elektronlar qoʻshadi', 'Elementni neytronlar soni belgilaydi'], e: 'Z ni oʻzgartirsangiz, boshqacha kimyoviy xossali boshqa element hosil boʻladi.', h: 'Elementni nima belgilaydi?' },
  },
  // 19
  {
    t: 'num', a: 39, u: '', d: 2,
    en: { p: 'Strontium-90 (Z = 38), a product of nuclear fission, decays by beta-minus emission. What is the proton number of the product?', s: ['Z_new = 38 + 1', '= 39'], e: 'Z = 39 is yttrium-90, which is itself radioactive.', h: 'Beta-minus: Z + 1.' },
    uz: { p: 'Yadro boʻlinishi mahsuloti boʻlgan stronsiy-90 (Z = 38) beta-minus nurlanish bilan yemiriladi. Mahsulotning protonlar soni qancha?', s: ['Z_yangi = 38 + 1', '= 39'], e: 'Z = 39 — bu ittriy-90, u ham radioaktiv.', h: 'Beta-minus yemirilishda Z + 1.' },
  },
  // 20
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in a cloud chamber, a source makes short, thick, straight tracks, all about the same length. What is it emitting?', o: ['Alpha particles, all with the same energy', 'Beta particles of many energies', 'Gamma rays', 'Neutrons'], e: 'Strong ionisation makes thick tracks; equal lengths show the alpha particles all start with the same energy.', h: 'Thick and short means strongly ionising.' },
    uz: { p: 'Amaliy: bulut kamerasida manba qisqa, qalin, toʻgʻri izlar qoldiradi, ularning hammasi taxminan bir xil uzunlikda. U nima chiqaryapti?', o: ['Hammasi bir xil energiyali alfa zarralar', 'Turli energiyali beta zarralar', 'Gamma nurlar', 'Neytronlar'], e: 'Kuchli ionlash qalin iz qoldiradi; bir xil uzunlik alfa zarralarning hammasi bir xil energiya bilan boshlanishini koʻrsatadi.', h: 'Qalin va qisqa — kuchli ionlovchi degani.' },
  },
  // 21
  {
    t: 'num', a: 93, u: '', d: 3, practical: true,
    en: { p: 'Practical: radiation from an americium-241 source (Z = 95) is stopped completely by a sheet of paper. What is the proton number of the daughter nucleus?', s: ['Stopped by paper, so the source emits alpha', 'Z_new = 95 − 2', '= 93'], e: 'Z = 93 is neptunium-237. Testing absorbers lets you identify the decay and write its equation.', h: 'First decide which decay it is.' },
    uz: { p: 'Amaliy: ameritsiy-241 (Z = 95) manbaining nurlanishi qogʻoz varagʻida butunlay toʻxtaydi. Hosila yadroning protonlar soni qancha?', s: ['Qogʻozda toʻxtaydi, demak manba alfa chiqaradi', 'Z_yangi = 95 − 2', '= 93'], e: 'Z = 93 — bu neptuniy-237. Yutuvchilarni sinash yemirilishni aniqlash va uning tenglamasini yozish imkonini beradi.', h: 'Avval qaysi yemirilish ekanini aniqlang.' },
  },
  // 22
  {
    t: 'num', a: 8, u: '', d: 2,
    en: { p: 'Fluorine-18 (Z = 9), used in hospital PET scans, decays by positron emission. What is the proton number of the product?', s: ['Positron emission: a proton becomes a neutron', 'Z_new = 9 − 1', '= 8'], e: 'Z = 8 is oxygen-18. The positron meets an electron and the pair annihilates into gamma rays that the scanner detects.', h: 'Positron emission lowers Z by 1.' },
    uz: { p: 'Shifoxona PET tekshiruvlarida ishlatiladigan ftor-18 (Z = 9) pozitron nurlanish bilan yemiriladi. Mahsulotning protonlar soni qancha?', s: ['Pozitron nurlanish: proton neytronga aylanadi', 'Z_yangi = 9 − 1', '= 8'], e: 'Z = 8 — bu kislorod-18. Pozitron elektron bilan uchrashadi va juftlik skaner qayd etadigan gamma nurlarga aylanib yoʻqoladi.', h: 'Pozitron nurlanish Z ni 1 ga kamaytiradi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In a decay equation, what is the “daughter” nucleus?', o: ['The nucleus left behind after the decay', 'The particle that is emitted', 'The original unstable nucleus', 'A neutron released in the decay'], e: 'The original nucleus is called the parent; what it turns into is the daughter.', h: 'Parent → daughter + radiation.' },
    uz: { p: 'Yemirilish tenglamasida “hosila” yadro nima?', o: ['Yemirilishdan keyin qolgan yadro', 'Chiqarilgan zarra', 'Dastlabki beqaror yadro', 'Yemirilishda ajralgan neytron'], e: 'Dastlabki yadro ona yadro deyiladi; u aylanadigan yadro esa hosila.', h: 'Ona → hosila + nurlanish.' },
  },
  // 24
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Beta-minus decay changes the nucleon number of the nucleus.', e: 'False. One neutron is replaced by one proton, so the total number of nucleons A stays the same.', h: 'Swap, not loss.' },
    uz: { p: 'Beta-minus yemirilish yadroning nuklonlar sonini oʻzgartiradi.', e: 'Notoʻgʻri. Bitta neytron bitta proton bilan almashadi, shuning uchun nuklonlarning umumiy soni A oʻzgarmaydi.', h: 'Yoʻqotish emas, almashish.' },
  },
  // 25
  {
    t: 'num', a: 7, u: '', d: 2,
    en: { p: 'Carbon-14 (8 neutrons) becomes nitrogen-14 (Z = 7) by beta decay. How many neutrons does the nitrogen-14 nucleus have?', s: ['N = A − Z', '= 14 − 7', '= 7'], e: 'One neutron fewer than carbon-14, and one proton more — exactly what beta-minus decay predicts.', h: 'N = A − Z.' },
    uz: { p: 'Uglerod-14 (8 neytron) beta yemirilish bilan azot-14 (Z = 7) ga aylanadi. Azot-14 yadrosida nechta neytron bor?', s: ['N = A − Z', '= 14 − 7', '= 7'], e: 'Uglerod-14 dan bitta neytron kam va bitta proton koʻp — beta-minus yemirilish aynan shuni bashorat qiladi.', h: 'N = A − Z.' },
  },
  // 26
  {
    t: 'num', a: 208, u: '', d: 1,
    en: { p: 'Bismuth-212 (Z = 83) can decay by alpha emission. What is the nucleon number of the daughter?', s: ['A_new = 212 − 4', '= 208'], e: 'The daughter is thallium-208 (Z = 81).', h: 'Subtract 4 from A.' },
    uz: { p: 'Vismut-212 (Z = 83) alfa nurlanish bilan yemirilishi mumkin. Hosilaning nuklonlar soni qancha?', s: ['A_yangi = 212 − 4', '= 208'], e: 'Hosila — talliy-208 (Z = 81).', h: 'A dan 4 ni ayiring.' },
  },
]);

export const aDecayEquations: Lesson = {
  id: 'a-decay-equations',
  title: 'Decay Equations',
  tagline: 'Balancing the books inside the nucleus',
  level: 2,
  hook: 'Uranium in the rocks beneath your feet is slowly turning into lead — through fourteen separate decays. Every step can be written as a balanced equation, like accounts that must add up.',
  teaser: 'Next time: how to work safely with radiation — time, distance and shielding.',
  concepts: [
    { heading: 'Nuclear notation', body: 'A nucleus is labelled by its **nucleon number A** (protons + neutrons) and **proton number Z**. The element is set by Z alone. The number of neutrons is **N = A − Z**.' },
    { heading: 'Alpha and beta decay', body: 'In **alpha decay** the nucleus loses 4 nucleons and 2 protons: **A − 4, Z − 2**. In **beta-minus decay** a neutron becomes a proton: **A unchanged, Z + 1**. Both make a new element.' },
    { heading: 'Gamma and positrons', body: '**Gamma emission** changes neither A nor Z; the nucleus only loses energy. In **positron emission** a proton becomes a neutron: A unchanged, Z − 1.' },
    { heading: 'Balancing equations', body: 'In every decay the **nucleon numbers** and the **proton numbers** on each side must add up to the same totals. Long **decay chains**, such as uranium-238 to lead-206, follow the same rules step by step.' },
  ],
  formulas: [
    {
      name: 'Conservation in nuclear decay',
      expr: 'ΣA_before = ΣA_after; ΣZ_before = ΣZ_after',
      vars: [
        { sym: 'A', meaning: 'nucleon (mass) number', unit: '—' },
        { sym: 'Z', meaning: 'proton (atomic) number', unit: '—' },
      ],
      note: 'Alpha: A − 4, Z − 2. Beta-minus: A same, Z + 1. Gamma: no change. Neutrons N = A − Z.',
    },
  ],
  visual: { kind: 'decay', caption: 'As each nucleus decays it becomes a new daughter nucleus. Counting nucleons and protons before and after shows what it has turned into.' },
  worked: {
    title: 'From uranium-238 to lead-206',
    steps: ['Change in A = 238 − 206 = 32, so there are 32 / 4 = 8 alpha decays', '8 alphas lower Z by 16: 92 − 16 = 76', 'Lead has Z = 82, so 82 − 76 = 6 beta-minus decays', 'Chain: 8 alpha and 6 beta-minus decays'],
  },
  objectives: ['Use A and Z to describe nuclei and find the number of neutrons', 'Write balanced equations for alpha, beta-minus, positron and gamma decay', 'Work out the steps in a decay chain'],
  realWorld: 'Doctors make fluorine-18 for PET scans in a cyclotron next to the hospital: it decays by positron emission with a half-life of under two hours, so it must be used quickly.',
  questions: deqQs.questions,
  review: ['N = A − Z; the element is set by Z.', 'Alpha: A − 4, Z − 2. Beta-minus: A same, Z + 1.', 'Gamma: no change in A or Z. Positron: Z − 1.', 'A and Z must balance on both sides of every equation.'],
};

export const aDecayEquationsUz: LessonPack = {
  c: [
    ['Yadro belgilari', 'Yadro **nuklonlar soni A** (protonlar + neytronlar) va **protonlar soni Z** bilan belgilanadi. Elementni faqat Z belgilaydi. Neytronlar soni **N = A − Z**.'],
    ['Alfa va beta yemirilish', '**Alfa yemirilishda** yadro 4 ta nuklon va 2 ta protonni yoʻqotadi: **A − 4, Z − 2**. **Beta-minus yemirilishda** neytron protonga aylanadi: **A oʻzgarmaydi, Z + 1**. Ikkalasi ham yangi element hosil qiladi.'],
    ['Gamma va pozitronlar', '**Gamma nurlanish** na A ni, na Z ni oʻzgartiradi; yadro faqat energiya yoʻqotadi. **Pozitron nurlanishda** proton neytronga aylanadi: A oʻzgarmaydi, Z − 1.'],
    ['Tenglamalarni muvozanatlash', 'Har bir yemirilishda har ikki tomondagi **nuklonlar soni** va **protonlar soni** bir xil yigʻindiga teng boʻlishi kerak. Uran-238 dan qoʻrgʻoshin-206 gacha boʻlgan uzun **yemirilish zanjirlari** ham bosqichma-bosqich shu qoidalarga boʻysunadi.'],
  ],
  f: [{ n: 'Yadro yemirilishida saqlanish', v: ['nuklon (massa) soni', 'proton (atom) soni'], note: 'Alfa: A − 4, Z − 2. Beta-minus: A oʻzgarmaydi, Z + 1. Gamma: oʻzgarish yoʻq. Neytronlar N = A − Z.' }],
  cap: 'Har bir yadro yemirilganda yangi hosila yadroga aylanadi. Oldin va keyin nuklonlar va protonlarni sanash u nimaga aylanganini koʻrsatadi.',
  w: { t: 'Uran-238 dan qoʻrgʻoshin-206 gacha', s: ['A ning oʻzgarishi = 238 − 206 = 32, demak 32 / 4 = 8 ta alfa yemirilish', '8 ta alfa Z ni 16 ga kamaytiradi: 92 − 16 = 76', 'Qoʻrgʻoshinda Z = 82, demak 82 − 76 = 6 ta beta-minus yemirilish', 'Zanjir: 8 ta alfa va 6 ta beta-minus yemirilish'] },
  obj: ['Yadrolarni tasvirlash va neytronlar sonini topish uchun A va Z dan foydalanish', 'Alfa, beta-minus, pozitron va gamma yemirilish uchun muvozanatlangan tenglamalar yozish', 'Yemirilish zanjiridagi bosqichlarni aniqlash'],
  rw: 'Shifokorlar PET tekshiruvlari uchun ftor-18 ni shifoxona yonidagi siklotronda tayyorlaydi: u pozitron nurlanish bilan ikki soatdan kam yarim yemirilish davri bilan yemiriladi, shuning uchun undan tez foydalanish kerak.',
  r: ['N = A − Z; elementni Z belgilaydi.', 'Alfa: A − 4, Z − 2. Beta-minus: A oʻzgarmaydi, Z + 1.', 'Gamma: A va Z oʻzgarmaydi. Pozitron: Z − 1.', 'Har bir tenglamaning ikki tomonida A va Z muvozanatlanishi kerak.'],
  hk: 'Oyogʻingiz ostidagi togʻ jinslaridagi uran asta-sekin qoʻrgʻoshinga aylanmoqda — oʻn toʻrtta alohida yemirilish orqali. Har bir bosqichni hisob-kitob kabi toʻgʻri chiqishi kerak boʻlgan muvozanatlangan tenglama sifatida yozish mumkin.',
  tz: 'Keyingi safar: nurlanish bilan qanday xavfsiz ishlash — vaqt, masofa va himoya.',
  q: deqQs.uz,
};

// ─────────────────────────────── Radiation Safety ───────────────────────────────

const safQs = bank('a-radiation-safety', [
  // 1
  {
    t: 'num', a: 100, u: 'counts/min', d: 2,
    en: { p: 'A gamma source gives a corrected count of 400 counts/min at 1.0 m. What will it be at 2.0 m? (I₂ = I₁ (d₁ / d₂)²)', s: ['I₂ = I₁ (d₁ / d₂)²', '= 400 × (1.0 / 2.0)²', '= 100 counts/min'], e: 'Doubling the distance spreads the radiation over four times the area, so the count falls to a quarter.', h: 'Inverse square: double the distance, quarter the count.' },
    uz: { u: 'sanoq/min', p: 'Gamma manba 1.0 m da 400 sanoq/min tuzatilgan sanoq beradi. 2.0 m da qancha boʻladi? (I₂ = I₁ (d₁ / d₂)²)', s: ['I₂ = I₁ (d₁ / d₂)²', '= 400 × (1.0 / 2.0)²', '= 100 sanoq/min'], e: 'Masofani ikki baravar oshirish nurlanishni toʻrt baravar katta yuzaga yoyadi, shuning uchun sanoq toʻrtdan birga tushadi.', h: 'Teskari kvadrat: masofa ikki baravar — sanoq toʻrtdan bir.' },
  },
  // 2
  {
    t: 'num', a: 1600, u: 'counts/min', d: 2,
    en: { p: 'The same source gives 400 counts/min at 1.0 m. What will it be at 0.50 m?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 400 × (1.0 / 0.50)²', '= 1600 counts/min'], e: 'Halving the distance makes the count four times bigger. Coming close to a source is a big risk.', h: 'Closer means much more.' },
    uz: { u: 'sanoq/min', p: 'Xuddi shu manba 1.0 m da 400 sanoq/min beradi. 0.50 m da qancha boʻladi?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 400 × (1.0 / 0.50)²', '= 1600 sanoq/min'], e: 'Masofani ikki baravar kamaytirish sanoqni toʻrt baravar oshiradi. Manbaga yaqinlashish katta xavf.', h: 'Yaqinroq — ancha koʻproq.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What are the three main ways to reduce your dose from a radioactive source?', o: ['Less time, more distance and more shielding', 'Colour, size and shape of the source', 'Heat, light and sound', 'Cleaning, painting and polishing the source'], e: 'Spend less time near it, keep further away, and put absorbing material between you and it.', h: 'Time, distance, shielding.' },
    uz: { p: 'Radioaktiv manbadan olinadigan dozani kamaytirishning uchta asosiy usuli qaysi?', o: ['Kamroq vaqt, koʻproq masofa va koʻproq himoya', 'Manbaning rangi, oʻlchami va shakli', 'Issiqlik, yorugʻlik va tovush', 'Manbani tozalash, boʻyash va jilolash'], e: 'Uning yonida kamroq vaqt boʻling, uzoqroq turing va oʻzingiz bilan uning orasiga yutuvchi material qoʻying.', h: 'Vaqt, masofa, himoya.' },
  },
  // 4
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Food irradiated with gamma rays to kill bacteria becomes radioactive.', e: 'False. Irradiation exposes something to radiation but adds no radioactive material, so it does not become radioactive.', h: 'Irradiation is not contamination.' },
    uz: { p: 'Bakteriyalarni oʻldirish uchun gamma nurlar bilan nurlantirilgan oziq-ovqat radioaktiv boʻlib qoladi.', e: 'Notoʻgʻri. Nurlantirish biror narsani nurlanishga duchor qiladi, lekin radioaktiv modda qoʻshmaydi, shuning uchun u radioaktiv boʻlmaydi.', h: 'Nurlantirish ifloslanish emas.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its meaning.', pairs: [['Irradiation', 'exposure to radiation from a source outside'], ['Contamination', 'radioactive material gets onto or into something'], ['Dose', 'energy absorbed per kilogram, weighted for harm'], ['Shielding', 'material placed to absorb radiation']], e: 'Contamination is usually worse: the source stays with you and keeps irradiating you.', h: 'Outside, on or in, absorbed, blocked.' },
    uz: { p: 'Har bir atamani uning maʼnosi bilan moslang.', pairs: [['Nurlantirish', 'tashqaridagi manbadan nurlanishga duchor boʻlish'], ['Ifloslanish', 'radioaktiv modda biror narsaning ustiga yoki ichiga tushadi'], ['Doza', 'zarar uchun tortilgan, kilogrammga yutilgan energiya'], ['Himoya', 'nurlanishni yutish uchun qoʻyilgan material']], e: 'Ifloslanish odatda yomonroq: manba siz bilan qoladi va sizni nurlantirishda davom etadi.', h: 'Tashqarida, ustida yoki ichida, yutilgan, toʻsilgan.' },
  },
  // 6
  {
    t: 'num', a: 60, u: 'μSv', d: 1,
    en: { p: 'A worker spends 30 h in an area where the dose rate is 2.0 μSv/h. What dose do they receive?', s: ['dose = rate × time', '= 2.0 × 30', '= 60 μSv'], e: 'Halving the time spent would halve the dose.', h: 'Dose = rate × time.' },
    uz: { p: 'Ishchi doza tezligi 2.0 μSv/h boʻlgan hududda 30 h boʻladi. U qancha doza oladi?', s: ['doza = tezlik × vaqt', '= 2.0 × 30', '= 60 μSv'], e: 'Sarflangan vaqtni ikki baravar kamaytirish dozani ham ikki baravar kamaytiradi.', h: 'Doza = tezlik × vaqt.' },
  },
  // 7
  {
    t: 'num', a: 2000, u: 'h', d: 2,
    en: { p: 'The yearly limit for radiation workers is 20 mSv. For how many hours could someone work where the dose rate is 10 μSv/h before reaching it?', s: ['20 mSv = 20 000 μSv', 'time = dose / rate = 20 000 / 10', '= 2000 h'], e: 'About a full working year — the limit is set so that normal work stays well below it.', h: 'Convert mSv to μSv first.' },
    uz: { p: 'Radiatsiya bilan ishlovchilar uchun yillik chegara 20 mSv. Doza tezligi 10 μSv/h boʻlgan joyda unga yetguncha necha soat ishlash mumkin?', s: ['20 mSv = 20 000 μSv', 'vaqt = doza / tezlik = 20 000 / 10', '= 2000 h'], e: 'Taxminan toʻliq ish yili — chegara oddiy ish undan ancha past qolishi uchun belgilangan.', h: 'Avval mSv ni μSv ga aylantiring.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How should a school radioactive source be picked up?', o: ['With long-handled tongs, held at arm’s length and pointed away from people', 'Quickly with bare hands', 'By putting it in a pocket to carry', 'Wearing gloves, holding it close to the face'], e: 'Tongs add distance, and pointing the source away keeps the beam off everyone.', h: 'Maximise distance.' },
    uz: { p: 'Maktabdagi radioaktiv manbani qanday olish kerak?', o: ['Uzun dastali qisqich bilan, qoʻlni choʻzib va odamlardan teskari tomonga qaratib', 'Tezda yalangʻoch qoʻl bilan', 'Choʻntakka solib olib yurish orqali', 'Qoʻlqop kiyib, yuzga yaqin ushlab'], e: 'Qisqich masofani oshiradi, manbani teskari tomonga qaratish esa nurni hammadan uzoq tutadi.', h: 'Masofani eng katta qiling.' },
  },
  // 9
  {
    t: 'num', a: 2.0e-4, u: 'Gy', d: 2, tol: 0.02,
    en: { p: 'A 60 kg person absorbs 0.012 J of radiation energy. What is the absorbed dose in grays (J/kg)?', s: ['D = E / m', '= 0.012 / 60', '= 2.0 × 10⁻⁴ Gy'], e: 'The gray measures energy absorbed per kilogram of tissue.', h: 'Energy per kilogram.' },
    uz: { p: '60 kg odam 0.012 J nurlanish energiyasini yutadi. Yutilgan doza necha grey (J/kg)?', s: ['D = E / m', '= 0.012 / 60', '= 2.0 × 10⁻⁴ Gy'], e: 'Grey toʻqimaning har bir kilogrammiga yutilgan energiyani oʻlchaydi.', h: 'Kilogrammga energiya.' },
  },
  // 10
  {
    t: 'num', a: 4.0e-3, u: 'Sv', d: 3, tol: 0.02,
    en: { p: 'If that 2.0 × 10⁻⁴ Gy dose were from alpha particles (weighting factor 20), what would the equivalent dose be in sieverts?', s: ['H = D × weighting factor', '= 2.0 × 10⁻⁴ × 20', '= 4.0 × 10⁻³ Sv'], e: 'The sievert takes account of how damaging each radiation is: alpha does about 20 times more harm per joule than gamma.', h: 'Multiply by the weighting factor.' },
    uz: { p: 'Agar 2.0 × 10⁻⁴ Gy doza alfa zarralardan (tortish koeffitsiyenti 20) boʻlsa, ekvivalent doza necha zivert boʻlardi?', s: ['H = D × tortish koeffitsiyenti', '= 2.0 × 10⁻⁴ × 20', '= 4.0 × 10⁻³ Sv'], e: 'Zivert har bir nurlanish qanchalik zararli ekanini hisobga oladi: alfa bir joulga gammadan taxminan 20 baravar koʻp zarar yetkazadi.', h: 'Tortish koeffitsiyentiga koʻpaytiring.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is an alpha source most dangerous once it is inside the body?', o: ['All its energy is deposited in a tiny volume of living cells', 'It passes straight through the body', 'It carries no charge', 'It always has the longest half-life'], e: 'Alpha’s strong ionisation, harmless against dead skin outside, concentrates damage on cells inside.', h: 'Strong ionisation in a small space.' },
    uz: { p: 'Nima uchun alfa manba tana ichiga kirganda eng xavfli?', o: ['Uning butun energiyasi tirik hujayralarning kichkina hajmiga beriladi', 'U tanadan toʻgʻri oʻtib ketadi', 'U zaryad tashimaydi', 'Uning yarim yemirilish davri doimo eng uzun'], e: 'Tashqarida oʻlik teriga zararsiz boʻlgan alfaning kuchli ionlashi ichkarida zararni hujayralarga jamlaydi.', h: 'Kichik hajmda kuchli ionlash.' },
  },
  // 12
  {
    t: 'spot', a: 3, d: 1,
    en: { p: 'A lab safety poster lists rules for radioactive sources. Which line is wrong?', lines: ['Keep the source as far away as practical', 'Spend as little time near it as possible', 'Store it in a lead-lined box when not in use', 'Look closely at the source to check it is working'], e: 'Never bring a source close to your eyes or face; use a detector to check it is working.', h: 'Which rule breaks “distance”?' },
    uz: { p: 'Laboratoriya xavfsizlik plakati radioaktiv manbalar bilan ishlash qoidalarini sanaydi. Qaysi qator notoʻgʻri?', lines: ['Manbani imkon qadar uzoqda saqlang', 'Uning yonida imkon qadar kam vaqt boʻling', 'Foydalanilmayotganda uni qoʻrgʻoshin bilan qoplangan qutida saqlang', 'Ishlayotganini tekshirish uchun manbaga yaqindan qarang'], e: 'Hech qachon manbani koʻzingiz yoki yuzingizga yaqinlashtirmang; ishlayotganini tekshirish uchun detektordan foydalaning.', h: 'Qaysi qoida “masofa”ni buzadi?' },
  },
  // 13
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'For many people, radon gas from the ground is the largest single source of natural radiation dose.', e: 'True. In granite areas, houses are often fitted with fans or seals to stop radon building up indoors.', h: 'A gas from rocks.' },
    uz: { p: 'Koʻp odamlar uchun yerdan chiqadigan radon gazi tabiiy nurlanish dozasining eng katta yagona manbai.', e: 'Toʻgʻri. Granitli hududlarda uylarga radon xonada toʻplanmasligi uchun koʻpincha ventilyatorlar yoki zichlagichlar oʻrnatiladi.', h: 'Togʻ jinslaridan chiqadigan gaz.' },
  },
  // 14
  {
    t: 'num', a: 100, u: 'μSv/h', d: 2,
    en: { p: 'The dose rate 1.0 m from a gamma source is 900 μSv/h. What is it at 3.0 m?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 900 × (1.0 / 3.0)²', '= 100 μSv/h'], e: 'Three times further away gives one ninth of the dose rate.', h: 'Square the distance ratio.' },
    uz: { p: 'Gamma manbadan 1.0 m da doza tezligi 900 μSv/h. 3.0 m da u qancha?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 900 × (1.0 / 3.0)²', '= 100 μSv/h'], e: 'Uch baravar uzoqroq masofa doza tezligining toʻqqizdan birini beradi.', h: 'Masofalar nisbatini kvadratga oshiring.' },
  },
  // 15
  {
    t: 'order', d: 2,
    en: { p: 'Put these typical doses in order from smallest to largest.', items: ['A dental X-ray (0.005 mSv)', 'A chest X-ray (0.02 mSv)', 'A year of natural background (2.4 mSv)', 'A CT scan of the abdomen (10 mSv)'], e: 'Medical imaging ranges from far below to several times the yearly background dose.', h: 'Compare the numbers.' },
    uz: { p: 'Bu odatiy dozalarni eng kichigidan eng kattasigacha tartiblang.', items: ['Tish rentgeni (0.005 mSv)', 'Koʻkrak rentgeni (0.02 mSv)', 'Bir yillik tabiiy fon (2.4 mSv)', 'Qorin boʻshligʻi KT tekshiruvi (10 mSv)'], e: 'Tibbiy tasvirlash yillik fon dozasidan ancha pastdan uning bir necha baravarigacha boradi.', h: 'Sonlarni solishtiring.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do hospitals use tracers with short half-lives (hours) for scans inside the body?', o: ['The activity falls quickly, so the patient’s dose after the scan is small', 'Short half-life tracers are always cheaper', 'They glow so doctors can see them', 'They stay in the body for years'], e: 'The tracer must last long enough for the scan, then fade away quickly.', h: 'Long enough, but no longer.' },
    uz: { p: 'Nima uchun shifoxonalar tana ichidagi tekshiruvlar uchun yarim yemirilish davri qisqa (soatlar) boʻlgan indikatorlardan foydalanadi?', o: ['Aktivlik tez kamayadi, shuning uchun tekshiruvdan keyin bemorning dozasi kichik', 'Qisqa davrli indikatorlar doimo arzonroq', 'Shifokorlar koʻrishi uchun ular nurlanadi', 'Ular tanada yillab qoladi'], e: 'Indikator tekshiruv uchun yetarlicha saqlanishi, keyin esa tez soʻnishi kerak.', h: 'Yetarlicha, lekin ortiq emas.' },
  },
  // 17
  {
    t: 'num', a: 100, u: 'counts/min', d: 2,
    en: { p: 'A gamma count of 400 counts/min halves for every 1.2 cm of lead. What is it behind 2.4 cm of lead?', s: ['2.4 cm = 2 half-thicknesses', 'count = 400 × ½ × ½', '= 100 counts/min'], e: 'Each half-thickness of lead halves the gamma intensity again.', h: 'Count the half-thicknesses.' },
    uz: { u: 'sanoq/min', p: '400 sanoq/min gamma sanogʻi har 1.2 sm qoʻrgʻoshinda ikki baravar kamayadi. 2.4 sm qoʻrgʻoshin ortida u qancha?', s: ['2.4 sm = 2 ta yarim qalinlik', 'sanoq = 400 × ½ × ½', '= 100 sanoq/min'], e: 'Har bir yarim qalinlikdagi qoʻrgʻoshin gamma intensivligini yana ikki baravar kamaytiradi.', h: 'Yarim qalinliklarni sanang.' },
  },
  // 18
  {
    t: 'fill', a: 1000, u: 'μSv', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A dose of 1 mSv is the same as ___ μSv.', e: '1 mSv = 1000 μSv, because milli means a thousandth and micro a millionth.', h: 'Milli is 1000 times micro.' },
    uz: { p: 'Gapni toʻldiring.', sen: '1 mSv doza ___ μSv bilan bir xil.', e: '1 mSv = 1000 μSv, chunki milli — mingdan bir, mikro esa milliondan bir.', h: 'Milli mikrodan 1000 baravar katta.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Radiation workers wear a personal dosimeter to record how much radiation they have received.', e: 'True. Dosimeters are checked regularly so that no worker approaches the yearly limit.', h: 'A personal record.' },
    uz: { p: 'Radiatsiya bilan ishlovchilar qancha nurlanish olganini qayd etish uchun shaxsiy dozimetr taqib yuradi.', e: 'Toʻgʻri. Dozimetrlar muntazam tekshiriladi, shunda hech bir ishchi yillik chegaraga yaqinlashmaydi.', h: 'Shaxsiy qayd.' },
  },
  // 20
  {
    t: 'num', a: 24, u: 'counts/min', d: 2, practical: true,
    en: { p: 'Practical: with no source present, a Geiger counter records 120 counts in 5.0 minutes. What is the background count rate?', s: ['rate = counts / time', '= 120 / 5.0', '= 24 counts/min'], e: 'Counting for several minutes gives a more reliable value, because individual counts are random.', h: 'Counts divided by minutes.' },
    uz: { u: 'sanoq/min', p: 'Amaliy: manba yoʻqligida Geyger hisoblagichi 5.0 daqiqada 120 sanoq qayd etadi. Fon sanoq tezligi qancha?', s: ['tezlik = sanoqlar / vaqt', '= 120 / 5.0', '= 24 sanoq/min'], e: 'Bir necha daqiqa sanash ishonchliroq qiymat beradi, chunki alohida sanoqlar tasodifiy.', h: 'Sanoqlarni daqiqalarga boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why is the background count measured before the source is brought out?', o: ['So it can be subtracted from every reading, leaving only the source’s counts', 'To warm up the Geiger tube', 'To check the clock is correct', 'To make the source stronger'], e: 'Measuring background first also keeps the source safely stored for as little time out as possible.', h: 'What is always there?' },
    uz: { p: 'Amaliy: nima uchun fon sanogʻi manba olib chiqilishidan oldin oʻlchanadi?', o: ['Uni har bir oʻlchovdan ayirib, faqat manba sanoqlarini qoldirish uchun', 'Geyger naychasini qizdirish uchun', 'Soat toʻgʻriligini tekshirish uchun', 'Manbani kuchaytirish uchun'], e: 'Fonni avval oʻlchash, shuningdek, manbani imkon qadar kam vaqt tashqarida saqlashga yordam beradi.', h: 'Doimo nima bor?' },
  },
  // 22
  {
    t: 'num', a: 0.5, u: 'μSv/h', d: 3,
    en: { p: 'The dose rate 0.50 m from a source is 8.0 μSv/h. What is it at 2.0 m?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 8.0 × (0.50 / 2.0)²', '= 0.5 μSv/h'], e: 'Four times further away gives one sixteenth of the dose rate.', h: 'The ratio of distances is 1/4.' },
    uz: { p: 'Manbadan 0.50 m da doza tezligi 8.0 μSv/h. 2.0 m da u qancha?', s: ['I₂ = I₁ (d₁ / d₂)²', '= 8.0 × (0.50 / 2.0)²', '= 0.5 μSv/h'], e: 'Toʻrt baravar uzoqroq masofa doza tezligining oʻn oltidan birini beradi.', h: 'Masofalar nisbati 1/4.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are doses kept “as low as reasonably achievable”, even when they are below the legal limit?', o: ['Any dose carries a small risk, which grows with the dose', 'Small doses are good for the body', 'Only doses above the limit have any effect', 'Radiation is harmless below 1 Sv'], e: 'There is no completely safe dose: the risk of later cancer rises roughly in proportion to dose.', h: 'Risk grows with dose.' },
    uz: { p: 'Nima uchun dozalar qonuniy chegaradan past boʻlsa ham “imkon qadar past” saqlanadi?', o: ['Har qanday doza kichik xavf tugʻdiradi va u doza bilan ortadi', 'Kichik dozalar tana uchun foydali', 'Faqat chegaradan yuqori dozalar taʼsir qiladi', 'Nurlanish 1 Sv dan past boʻlsa zararsiz'], e: 'Mutlaqo xavfsiz doza yoʻq: keyinchalik saraton xavfi taxminan dozaga proporsional ortadi.', h: 'Xavf doza bilan ortadi.' },
  },
  // 24
  {
    t: 'num', a: 50, u: 'μSv', d: 1,
    en: { p: 'At cruising height, cosmic rays give a dose rate of about 5 μSv/h. What dose does a passenger receive on a 10-hour flight?', s: ['dose = rate × time', '= 5 × 10', '= 50 μSv'], e: 'About two or three chest X-rays’ worth. Aircrew are classed as radiation workers for this reason.', h: 'Rate × time.' },
    uz: { p: 'Parvoz balandligida kosmik nurlar taxminan 5 μSv/h doza tezligini beradi. 10 soatlik parvozda yoʻlovchi qancha doza oladi?', s: ['doza = tezlik × vaqt', '= 5 × 10', '= 50 μSv'], e: 'Taxminan ikki-uchta koʻkrak rentgeniga teng. Shu sababli ekipaj aʼzolari radiatsiya bilan ishlovchilar qatoriga kiritiladi.', h: 'Tezlik × vaqt.' },
  },
  // 25
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'The inverse-square law describes exactly how alpha radiation falls off with distance in air.', e: 'False. Alpha particles are absorbed by a few cm of air, so their count drops to zero far faster. The inverse-square law fits gamma from a small source.', h: 'Air absorbs alpha.' },
    uz: { p: 'Teskari kvadrat qonuni havoda alfa nurlanish masofa bilan qanday kamayishini aniq tasvirlaydi.', e: 'Notoʻgʻri. Alfa zarralar bir necha sm havoda yutiladi, shuning uchun ularning sanogʻi ancha tez nolga tushadi. Teskari kvadrat qonuni kichik manbadan chiqqan gammaga mos keladi.', h: 'Havo alfani yutadi.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do the effects of large and small radiation doses differ?', o: ['Large doses cause radiation sickness quickly; small doses slightly raise the long-term risk of cancer', 'Small doses cause instant burns', 'Large doses have no effect at all', 'Every dose causes radiation sickness'], e: 'Very high doses kill many cells at once; low doses may damage DNA in a few cells, which can lead to cancer years later.', h: 'Short-term and long-term effects.' },
    uz: { p: 'Katta va kichik nurlanish dozalarining taʼsiri qanday farq qiladi?', o: ['Katta dozalar tezda nur kasalligini keltirib chiqaradi; kichik dozalar uzoq muddatli saraton xavfini biroz oshiradi', 'Kichik dozalar darhol kuyish keltirib chiqaradi', 'Katta dozalar umuman taʼsir qilmaydi', 'Har qanday doza nur kasalligini keltirib chiqaradi'], e: 'Juda yuqori dozalar bir vaqtda koʻp hujayrani oʻldiradi; past dozalar bir nechta hujayraning DNK sini shikastlashi mumkin, bu yillar oʻtib saratonga olib kelishi mumkin.', h: 'Qisqa va uzoq muddatli taʼsirlar.' },
  },
]);

export const aRadiationSafety: Lesson = {
  id: 'a-radiation-safety',
  title: 'Radiation Safety',
  tagline: 'Time, distance and shielding',
  level: 2,
  hook: 'Marie Curie carried tubes of radium in her pockets. Her notebooks are still so radioactive that, a century later, readers must sign a waiver and wear protective clothing to see them.',
  teaser: 'Next time: how a nuclear power station turns splitting atoms into electricity.',
  concepts: [
    { heading: 'Time, distance, shielding', body: 'Your dose falls if you spend **less time** near a source, keep **further away**, and put **shielding** (paper, aluminium, lead or concrete, depending on the radiation) between you and it.' },
    { heading: 'The inverse-square law', body: 'For gamma from a small source, intensity falls as **1 / d²**: **I₂ = I₁ (d₁ / d₂)²**. Double the distance and the dose rate drops to a quarter. Handle sources with **tongs**.' },
    { heading: 'Measuring dose', body: 'Absorbed dose is energy per kilogram, in **grays** (Gy = J/kg). The **equivalent dose** in **sieverts** (Sv) multiplies by a weighting factor: alpha does about 20 times more harm per joule than gamma.' },
    { heading: 'Irradiation and contamination', body: '**Irradiation** is exposure to radiation from outside; the object does not become radioactive. **Contamination** means radioactive material gets on or into something, so it keeps irradiating. Keep every dose **as low as reasonably achievable**.' },
  ],
  formulas: [
    {
      name: 'Inverse-square law',
      expr: 'I₂ = I₁ (d₁ / d₂)²',
      vars: [
        { sym: 'I₁', meaning: 'intensity or dose rate at distance d₁', unit: 'μSv/h' },
        { sym: 'I₂', meaning: 'intensity or dose rate at distance d₂', unit: 'μSv/h' },
        { sym: 'd₁', meaning: 'first distance from the source', unit: 'm' },
        { sym: 'd₂', meaning: 'second distance from the source', unit: 'm' },
      ],
      note: 'Applies to gamma from a small source. Dose = dose rate × time. 1 Gy = 1 J/kg; 1 mSv = 1000 μSv.',
    },
  ],
  visual: { kind: 'decay', caption: 'A source keeps decaying whether or not anyone is near. Your dose depends on how long you stay, how far away you are and what is in between.' },
  worked: {
    title: 'Stepping back from a source',
    steps: ['At 1.0 m the dose rate is 900 μSv/h', 'I₂ = I₁ (d₁ / d₂)² = 900 × (1.0 / 3.0)²', 'At 3.0 m the dose rate is 100 μSv/h', 'Spending 6 minutes (0.1 h) there gives 100 × 0.1 = 10 μSv'],
  },
  objectives: ['Explain how time, distance and shielding reduce dose', 'Use the inverse-square law for gamma radiation', 'Distinguish irradiation from contamination and use grays and sieverts'],
  realWorld: 'Hospital radiographers and nuclear workers wear dosimeter badges that are read every month, so that each person’s total dose over a year can be tracked.',
  questions: safQs.questions,
  review: ['Less time, more distance, more shielding.', 'Gamma: I₂ = I₁ (d₁ / d₂)²; dose = rate × time.', 'Gray = J/kg; sievert includes the weighting for each radiation.', 'Irradiation leaves nothing radioactive; contamination does.'],
};

export const aRadiationSafetyUz: LessonPack = {
  c: [
    ['Vaqt, masofa, himoya', 'Agar manba yonida **kamroq vaqt** boʻlsangiz, **uzoqroq** tursangiz va u bilan oʻzingiz orasiga **himoya** (nurlanishga qarab qogʻoz, alyuminiy, qoʻrgʻoshin yoki beton) qoʻysangiz, dozangiz kamayadi.'],
    ['Teskari kvadrat qonuni', 'Kichik manbadan chiqqan gamma uchun intensivlik **1 / d²** kabi kamayadi: **I₂ = I₁ (d₁ / d₂)²**. Masofani ikki baravar oshirsangiz, doza tezligi toʻrtdan birga tushadi. Manbalarni **qisqich** bilan ushlang.'],
    ['Dozani oʻlchash', 'Yutilgan doza — kilogrammga energiya, **greylarda** (Gy = J/kg). **Ekvivalent doza** **zivertlarda** (Sv) tortish koeffitsiyentiga koʻpaytiriladi: alfa bir joulga gammadan taxminan 20 baravar koʻp zarar yetkazadi.'],
    ['Nurlantirish va ifloslanish', '**Nurlantirish** — tashqaridan nurlanishga duchor boʻlish; buyum radioaktiv boʻlib qolmaydi. **Ifloslanish** — radioaktiv modda biror narsaning ustiga yoki ichiga tushadi, shuning uchun u nurlantirishda davom etadi. Har bir dozani **imkon qadar past** saqlang.'],
  ],
  f: [{ n: 'Teskari kvadrat qonuni', v: ['d₁ masofadagi intensivlik yoki doza tezligi', 'd₂ masofadagi intensivlik yoki doza tezligi', 'manbagacha birinchi masofa', 'manbagacha ikkinchi masofa'], note: 'Kichik manbadan chiqqan gammaga qoʻllanadi. Doza = doza tezligi × vaqt. 1 Gy = 1 J/kg; 1 mSv = 1000 μSv.' }],
  cap: 'Yonida kimdir boʻlsa ham, boʻlmasa ham manba yemirilishda davom etadi. Sizning dozangiz qancha vaqt turganingiz, qanchalik uzoqdaligingiz va oradagi narsaga bogʻliq.',
  w: { t: 'Manbadan orqaga chekinish', s: ['1.0 m da doza tezligi 900 μSv/h', 'I₂ = I₁ (d₁ / d₂)² = 900 × (1.0 / 3.0)²', '3.0 m da doza tezligi 100 μSv/h', 'U yerda 6 daqiqa (0.1 h) boʻlish 100 × 0.1 = 10 μSv beradi'] },
  obj: ['Vaqt, masofa va himoya dozani qanday kamaytirishini tushuntirish', 'Gamma nurlanish uchun teskari kvadrat qonunidan foydalanish', 'Nurlantirishni ifloslanishdan farqlash va grey hamda zivertlardan foydalanish'],
  rw: 'Shifoxona rentgenologlari va atom sanoati xodimlari har oy oʻqiladigan dozimetr nishonlarini taqib yuradi, shunda har bir kishining bir yillik umumiy dozasini kuzatish mumkin.',
  r: ['Kamroq vaqt, koʻproq masofa, koʻproq himoya.', 'Gamma: I₂ = I₁ (d₁ / d₂)²; doza = tezlik × vaqt.', 'Grey = J/kg; zivert har bir nurlanish uchun tortishni oʻz ichiga oladi.', 'Nurlantirish hech narsani radioaktiv qilmaydi; ifloslanish esa qiladi.'],
  hk: 'Mariya Kyuri radiyli naychalarni choʻntagida olib yurgan. Uning daftarlari hozir ham shunchalik radioaktivki, oradan bir asr oʻtib, ularni koʻrish uchun oʻquvchilar tilxat imzolashi va himoya kiyimi kiyishi kerak.',
  tz: 'Keyingi safar: atom elektr stansiyasi atomlarning boʻlinishini qanday qilib elektrga aylantiradi.',
  q: safQs.uz,
};

export const NEW_ADV_5 = [
  { unitId: 'advanced-u5', lesson: aRadiationTypes, uz: aRadiationTypesUz, title: 'Alfa, beta va gamma', tagline: 'Beqaror yadrolardan chiqadigan nurlanishning uch turi', prediction: { en: 'Which do you think is more dangerous to hold in your hand from outside: a source that is stopped by paper, or one that goes through lead?', uz: 'Sizningcha, qoʻlda tashqaridan ushlash uchun qaysi biri xavfliroq: qogʻozda toʻxtaydigan manbami yoki qoʻrgʻoshindan oʻtadigani?' } },
  { unitId: 'advanced-u5', lesson: aDecayEquations, uz: aDecayEquationsUz, title: 'Yemirilish tenglamalari', tagline: 'Yadro ichidagi hisob-kitobni muvozanatlash', prediction: { en: 'When a uranium nucleus shoots out an alpha particle, do you think it is still uranium afterwards?', uz: 'Uran yadrosi alfa zarra otib chiqarganda, sizningcha, u keyin ham uran boʻlib qoladimi?' } },
  { unitId: 'advanced-u5', lesson: aRadiationSafety, uz: aRadiationSafetyUz, title: 'Radiatsiya xavfsizligi', tagline: 'Vaqt, masofa va himoya', prediction: { en: 'If you step from 1 m to 2 m away from a gamma source, do you think your dose rate halves, falls to a quarter, or stays the same?', uz: 'Agar gamma manbadan 1 m dan 2 m ga uzoqlashsangiz, sizningcha, doza tezligingiz ikki baravar kamayadimi, toʻrtdan birga tushadimi yoki oʻzgarmaydimi?' } },
];
