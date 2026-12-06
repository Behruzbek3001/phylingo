import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 4 (unit “Atoms and Quanta”): X-rays, lasers, the hydrogen atom. */

// ─────────────────────────────── X-rays ───────────────────────────────

const xrQs = bank('a-xrays', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How are X-rays produced in an X-ray tube?', o: ['Fast electrons hit a metal target and lose their energy, giving out X-ray photons', 'Radioactive nuclei decay inside the tube', 'The glass glows when it is heated', 'Ordinary light is passed through a filter'], e: 'Electrons accelerated through tens of thousands of volts slam into a metal target; a small part of their kinetic energy comes out as X-ray photons.', h: 'Fast electrons stopping suddenly.' },
    uz: { p: 'Rentgen naychasida rentgen nurlari qanday hosil qilinadi?', o: ['Tez elektronlar metall nishonga urilib, energiyasini yoʻqotadi va rentgen fotonlarini chiqaradi', 'Naycha ichida radioaktiv yadrolar yemiriladi', 'Qizdirilganda shisha nurlanadi', 'Oddiy yorugʻlik filtr orqali oʻtkaziladi'], e: 'Oʻn minglab volt bilan tezlatilgan elektronlar metall nishonga urilib toʻxtaydi; ular kinetik energiyasining kichik qismi rentgen fotonlari sifatida chiqadi.', h: 'Tez elektronlarning keskin toʻxtashi.' },
  },
  // 2
  {
    t: 'num', a: 8.0e-15, u: 'J', d: 2, tol: 0.02,
    en: { p: 'An electron is accelerated through 50 000 V. How much kinetic energy does it gain? (e = 1.6 × 10⁻¹⁹ C)', s: ['E = e V', '= 1.6 × 10⁻¹⁹ × 50 000', '= 8.0 × 10⁻¹⁵ J'], e: 'This is 50 keV — the most energy any single X-ray photon from this tube can have.', h: 'E = eV.' },
    uz: { p: 'Elektron 50 000 V orqali tezlatiladi. U qancha kinetik energiya oladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['E = e V', '= 1.6 × 10⁻¹⁹ × 50 000', '= 8.0 × 10⁻¹⁵ J'], e: 'Bu 50 keV — ushbu naychadan chiqadigan bitta rentgen fotonining eng katta energiyasi.', h: 'E = eV.' },
  },
  // 3
  {
    t: 'num', a: 80, u: 'keV', d: 1,
    en: { p: 'An X-ray tube runs at 80 kV. What is the maximum energy of the X-ray photons it produces, in keV?', s: ['E_max = e V', 'Each electron gains 80 keV crossing the tube', 'E_max = 80 keV'], e: 'At most, one electron puts all its energy into one photon, so the photon energy cannot exceed eV.', h: 'One electron, one photon at most.' },
    uz: { p: 'Rentgen naychasi 80 kV da ishlaydi. U hosil qiladigan rentgen fotonlarining eng katta energiyasi necha keV?', s: ['E_max = e V', 'Har bir elektron naychani kesib oʻtishda 80 keV oladi', 'E_max = 80 keV'], e: 'Eng koʻpi bilan bitta elektron butun energiyasini bitta fotonga beradi, shuning uchun foton energiyasi eV dan oshmaydi.', h: 'Bitta elektron, eng koʻpi bilan bitta foton.' },
  },
  // 4
  {
    t: 'num', a: 1.21e19, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'What is the frequency of an X-ray photon of energy 8.0 × 10⁻¹⁵ J? (h = 6.63 × 10⁻³⁴ J s)', s: ['f = E / h', '= 8.0 × 10⁻¹⁵ / 6.63 × 10⁻³⁴', '≈ 1.21 × 10¹⁹ Hz'], e: 'About a million times the frequency of visible light.', h: 'E = hf, rearranged.' },
    uz: { p: 'Energiyasi 8.0 × 10⁻¹⁵ J boʻlgan rentgen fotonining chastotasi qancha? (h = 6.63 × 10⁻³⁴ J s)', s: ['f = E / h', '= 8.0 × 10⁻¹⁵ / 6.63 × 10⁻³⁴', '≈ 1.21 × 10¹⁹ Hz'], e: 'Koʻrinadigan yorugʻlik chastotasidan taxminan million baravar katta.', h: 'E = hf ni ifodalang.' },
  },
  // 5
  {
    t: 'num', a: 2.49e-11, u: 'm', d: 3, tol: 0.02,
    en: { p: 'What is the shortest wavelength produced by a 50 kV tube, whose most energetic photons carry 8.0 × 10⁻¹⁵ J? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['λ_min = h c / E_max', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.0 × 10⁻¹⁵', '≈ 2.49 × 10⁻¹¹ m'], e: 'Higher voltage gives more energetic photons and so a shorter minimum wavelength.', h: 'λ = hc / E.' },
    uz: { p: 'Eng energetik fotonlari 8.0 × 10⁻¹⁵ J tashiydigan 50 kV naycha hosil qiladigan eng qisqa toʻlqin uzunligi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['λ_min = h c / E_max', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.0 × 10⁻¹⁵', '≈ 2.49 × 10⁻¹¹ m'], e: 'Yuqoriroq kuchlanish energetikroq fotonlar, demak qisqaroq eng kichik toʻlqin uzunligini beradi.', h: 'λ = hc / E.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Raising the tube voltage raises the maximum energy of the X-ray photons.', e: 'True. E_max = eV, so doubling the voltage doubles the most energetic photon’s energy, giving more penetrating X-rays.', h: 'E_max = eV.' },
    uz: { p: 'Naycha kuchlanishini oshirish rentgen fotonlarining eng katta energiyasini oshiradi.', e: 'Toʻgʻri. E_max = eV, shuning uchun kuchlanishni ikki baravar oshirish eng energetik foton energiyasini ham ikki baravar oshiradi va oʻtuvchanroq rentgen nurlarini beradi.', h: 'E_max = eV.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do bones show up white on an X-ray image?', o: ['Bone absorbs X-rays far more than soft tissue, so fewer reach the detector behind it', 'Bones reflect visible light onto the film', 'Bones give out X-rays of their own', 'Soft tissue is magnetic and bends the X-rays'], e: 'The image is a shadow: where X-rays are absorbed, the detector stays unexposed and looks white.', h: 'An X-ray image is a shadow.' },
    uz: { p: 'Nima uchun rentgen tasvirida suyaklar oq koʻrinadi?', o: ['Suyak rentgen nurlarini yumshoq toʻqimadan ancha koʻp yutadi, shuning uchun uning ortidagi detektorga kamroq yetib boradi', 'Suyaklar koʻrinadigan yorugʻlikni plyonkaga qaytaradi', 'Suyaklar oʻzlari rentgen nurlarini chiqaradi', 'Yumshoq toʻqima magnitli boʻlib, rentgen nurlarini egadi'], e: 'Tasvir — bu soya: rentgen nurlari yutilgan joyda detektor nurlanmay qoladi va oq koʻrinadi.', h: 'Rentgen tasviri — bu soya.' },
  },
  // 8
  {
    t: 'num', a: 1000, u: 'W', d: 2,
    en: { p: 'An X-ray tube runs at 100 kV with a current of 10 mA. What electrical power does it use?', s: ['P = V I', '= 100 000 × 0.010', '= 1000 W'], e: 'A kilowatt of power — yet only a tiny part of it becomes X-rays.', h: 'P = VI.' },
    uz: { p: 'Rentgen naychasi 100 kV da 10 mA tok bilan ishlaydi. U qancha elektr quvvat sarflaydi?', s: ['P = V I', '= 100 000 × 0.010', '= 1000 W'], e: 'Bir kilovatt quvvat — lekin uning juda kichik qismigina rentgen nurlariga aylanadi.', h: 'P = VI.' },
  },
  // 9
  {
    t: 'num', a: 990, u: 'W', d: 2,
    en: { p: 'Only 1% of the 1000 W supplied to an X-ray tube becomes X-rays. How much heat does the target receive each second, in watts?', s: ['X-ray power = 1% × 1000 = 10 W', 'heat = 1000 − 10', '= 990 W'], e: 'Almost all the energy becomes heat, which is why the target must be cooled.', h: 'Everything that is not X-rays is heat.' },
    uz: { p: 'Rentgen naychasiga berilgan 1000 W ning faqat 1% i rentgen nurlariga aylanadi. Nishon har soniyada qancha issiqlik oladi, vattlarda?', s: ['Rentgen quvvati = 1% × 1000 = 10 W', 'issiqlik = 1000 − 10', '= 990 W'], e: 'Deyarli butun energiya issiqlikka aylanadi, shuning uchun nishonni sovutish kerak.', h: 'Rentgen boʻlmagan hamma narsa — issiqlik.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the target usually made of tungsten, and often spun round?', o: ['Tungsten has a very high melting point, and spinning spreads the heat over a larger area', 'Tungsten is the cheapest metal', 'Tungsten is transparent to X-rays', 'Spinning repels the electrons'], e: 'With 99% of the energy turning into heat, the target needs to survive enormous local heating.', h: 'Think about the heat.' },
    uz: { p: 'Nima uchun nishon odatda volframdan yasaladi va koʻpincha aylantiriladi?', o: ['Volframning erish nuqtasi juda yuqori, aylantirish esa issiqlikni kattaroq yuzaga taqsimlaydi', 'Volfram eng arzon metall', 'Volfram rentgen nurlari uchun shaffof', 'Aylantirish elektronlarni itaradi'], e: 'Energiyaning 99% i issiqlikka aylanar ekan, nishon ulkan mahalliy qizishga bardosh berishi kerak.', h: 'Issiqlik haqida oʻylang.' },
  },
  // 11
  {
    t: 'num', a: 3.13e16, u: 's⁻¹', d: 2, tol: 0.02,
    en: { p: 'An X-ray tube current is 5.0 mA. How many electrons hit the target each second? (e = 1.6 × 10⁻¹⁹ C)', s: ['N = I / e', '= 0.0050 / 1.6 × 10⁻¹⁹', '≈ 3.13 × 10¹⁶ s⁻¹'], e: 'Tens of thousands of billions of electrons every second.', h: 'Current is charge per second.' },
    uz: { p: 'Rentgen naychasidagi tok 5.0 mA. Har soniyada nishonga nechta elektron uriladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['N = I / e', '= 0.0050 / 1.6 × 10⁻¹⁹', '≈ 3.13 × 10¹⁶ s⁻¹'], e: 'Har soniyada oʻn minglab milliard elektron.', h: 'Tok — soniyadagi zaryad.' },
  },
  // 12
  {
    t: 'match', d: 1,
    en: { p: 'Match each use of X-rays with what it does.', pairs: [['X-ray image', 'shows broken bones and teeth'], ['CT scan', 'builds 3D slices from many images'], ['Radiotherapy', 'kills cancer cells with high-energy X-rays'], ['Airport scanner', 'checks the contents of luggage']], e: 'All of these rely on X-rays passing through some materials and being absorbed by others.', h: 'Bones, slices, cancer, bags.' },
    uz: { p: 'Rentgen nurlarining har bir qoʻllanishini uning vazifasi bilan moslang.', pairs: [['Rentgen tasviri', 'singan suyaklar va tishlarni koʻrsatadi'], ['KT tekshiruvi', 'koʻp tasvirlardan 3D kesimlar tuzadi'], ['Radioterapiya', 'yuqori energiyali rentgen nurlari bilan saraton hujayralarini oʻldiradi'], ['Aeroport skaneri', 'yuk ichini tekshiradi']], e: 'Bularning barchasi rentgen nurlarining baʼzi moddalardan oʻtishi va boshqalarida yutilishiga tayanadi.', h: 'Suyaklar, kesimlar, saraton, sumkalar.' },
  },
  // 13
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'X-rays are ionising, so a patient’s exposure should be kept as low as possible.', e: 'True. X-rays can knock electrons out of atoms and damage DNA, so each scan must be justified and the dose kept low.', h: 'Ionising radiation.' },
    uz: { p: 'Rentgen nurlari ionlovchi, shuning uchun bemorning nurlanishi imkon qadar past saqlanishi kerak.', e: 'Toʻgʻri. Rentgen nurlari atomlardan elektronlarni urib chiqarib, DNK ni shikastlashi mumkin, shuning uchun har bir tekshiruv asoslangan va doza past boʻlishi kerak.', h: 'Ionlovchi nurlanish.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a radiographer stand behind a lead screen during an X-ray?', o: ['Lead absorbs X-rays strongly, and the radiographer would otherwise be exposed many times a day', 'Lead reflects the X-rays back onto the patient', 'Lead makes the X-rays stronger', 'The screen keeps the radiographer warm'], e: 'One scan is a small dose, but a radiographer takes hundreds; shielding keeps their total dose low.', h: 'Repeated exposure adds up.' },
    uz: { p: 'Nima uchun rentgenolog tekshiruv vaqtida qoʻrgʻoshin ekran ortida turadi?', o: ['Qoʻrgʻoshin rentgen nurlarini kuchli yutadi, aks holda rentgenolog kuniga koʻp marta nurlanardi', 'Qoʻrgʻoshin rentgen nurlarini bemorga qaytaradi', 'Qoʻrgʻoshin rentgen nurlarini kuchaytiradi', 'Ekran rentgenologni isitadi'], e: 'Bitta tekshiruv kichik doza, lekin rentgenolog yuzlab tekshiruv oʻtkazadi; himoya uning umumiy dozasini past saqlaydi.', h: 'Takroriy nurlanish yigʻiladi.' },
  },
  // 15
  {
    t: 'num', a: 12.5, u: '%', d: 2,
    en: { p: 'The intensity of an X-ray beam halves for every 2 mm of aluminium. What percentage gets through 6 mm?', s: ['6 mm = 3 half-value thicknesses', 'I = 100% × ½ × ½ × ½', '= 12.5%'], e: 'Each extra half-value thickness halves the beam again.', h: 'Count the halvings.' },
    uz: { p: 'Rentgen dastasining intensivligi har 2 mm alyuminiyda ikki baravar kamayadi. 6 mm dan necha foizi oʻtadi?', s: ['6 mm = 3 ta yarim susaytirish qalinligi', 'I = 100% × ½ × ½ × ½', '= 12.5%'], e: 'Har bir qoʻshimcha yarim susaytirish qalinligi dastani yana ikki baravar kamaytiradi.', h: 'Ikkiga boʻlinishlarni sanang.' },
  },
  // 16
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of X-ray production in order.', items: ['A heated filament gives off electrons', 'A high voltage accelerates the electrons across the tube', 'The electrons strike the metal target', 'Their kinetic energy becomes X-rays and heat'], e: 'Thermionic emission, acceleration, collision, then conversion of energy.', h: 'Start at the hot filament.' },
    uz: { p: 'Rentgen nurlari hosil boʻlish bosqichlarini tartiblang.', items: ['Qizdirilgan sim elektronlar chiqaradi', 'Yuqori kuchlanish elektronlarni naycha boʻylab tezlatadi', 'Elektronlar metall nishonga uriladi', 'Ularning kinetik energiyasi rentgen nurlari va issiqlikka aylanadi'], e: 'Termoelektron emissiya, tezlashish, toʻqnashuv, soʻngra energiyaning aylanishi.', h: 'Issiq simdan boshlang.' },
  },
  // 17
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes X-rays. Which line is wrong?', lines: ['X-rays are electromagnetic waves', 'They travel at the speed of light', 'They have longer wavelengths than visible light', 'They can pass through soft tissue'], e: 'X-rays have much SHORTER wavelengths than visible light — around 10⁻¹⁰ m, about the size of an atom.', h: 'Higher energy means shorter wavelength.' },
    uz: { p: 'Oʻquvchi rentgen nurlarini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Rentgen nurlari elektromagnit toʻlqinlardir', 'Ular yorugʻlik tezligida tarqaladi', 'Ularning toʻlqin uzunligi koʻrinadigan yorugʻlikdan uzunroq', 'Ular yumshoq toʻqimadan oʻta oladi'], e: 'Rentgen nurlarining toʻlqin uzunligi koʻrinadigan yorugʻlikdan ancha QISQAROQ — taxminan 10⁻¹⁰ m, atom oʻlchamicha.', h: 'Yuqoriroq energiya qisqaroq toʻlqin uzunligini bildiradi.' },
  },
  // 18
  {
    t: 'fill', a: 30, u: 'keV', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A dental X-ray tube running at 30 kV gives photons with energies up to ___ keV.', e: 'The maximum photon energy in electronvolts equals the tube voltage in volts.', h: 'E_max = eV.' },
    uz: { p: 'Gapni toʻldiring.', sen: '30 kV da ishlaydigan stomatologik rentgen naychasi energiyasi ___ keV gacha boʻlgan fotonlar beradi.', e: 'Elektronvoltlardagi eng katta foton energiyasi voltlardagi naycha kuchlanishiga teng.', h: 'E_max = eV.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Before an X-ray of the stomach, a patient swallows a “barium meal”. Why?', o: ['Barium absorbs X-rays strongly, so the outline of the gut shows up clearly', 'Barium makes the patient glow', 'Barium blocks pain during the scan', 'Barium speeds up the X-rays'], e: 'Soft organs absorb about as much as their surroundings; a contrast agent makes them stand out.', h: 'A contrast agent.' },
    uz: { p: 'Oshqozon rentgenidan oldin bemor “bariy aralashmasi” ichadi. Nima uchun?', o: ['Bariy rentgen nurlarini kuchli yutadi, shuning uchun ichak shakli aniq koʻrinadi', 'Bariy bemorni nurlantiradi', 'Bariy tekshiruv vaqtida ogʻriqni toʻsadi', 'Bariy rentgen nurlarini tezlashtiradi'], e: 'Yumshoq aʼzolar atrofidagi toʻqimalarcha nur yutadi; kontrast modda ularni ajratib koʻrsatadi.', h: 'Kontrast modda.' },
  },
  // 20
  {
    t: 'num', a: 3, u: 'mm', d: 3, practical: true,
    en: { p: 'Practical: a hospital physicist measures X-ray intensity behind aluminium sheets: 800 units at 0 mm, 400 at 3 mm and 200 at 6 mm. What is the half-value thickness?', s: ['The intensity halves from 800 to 400 in 3 mm', 'It halves again from 400 to 200 in another 3 mm', 'half-value thickness = 3 mm'], e: 'The half-value thickness is the same however strong the beam: a sign of exponential absorption.', h: 'How much metal halves the reading?' },
    uz: { p: 'Amaliy: shifoxona fizigi alyuminiy plastinkalar ortidagi rentgen intensivligini oʻlchaydi: 0 mm da 800 birlik, 3 mm da 400 va 6 mm da 200. Yarim susaytirish qalinligi qancha?', s: ['Intensivlik 3 mm da 800 dan 400 ga ikki baravar kamayadi', 'U yana 3 mm da 400 dan 200 ga ikki baravar kamayadi', 'yarim susaytirish qalinligi = 3 mm'], e: 'Yarim susaytirish qalinligi dasta qanchalik kuchli boʻlmasin bir xil: bu eksponensial yutilish belgisi.', h: 'Qancha metall koʻrsatkichni ikki baravar kamaytiradi?' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why does the physicist take several readings at each thickness and average them?', o: ['X-ray photons arrive at random, so averaging reduces the random uncertainty', 'Repeating the reading makes the X-rays stronger', 'It gives the detector time to warm up', 'Averaging removes the need for a scale'], e: 'Like radioactive counts, photon counts fluctuate; more readings give a more reliable mean.', h: 'Random fluctuations.' },
    uz: { p: 'Amaliy: nima uchun fizik har bir qalinlikda bir nechta oʻlchov olib, ularni oʻrtachalaydi?', o: ['Rentgen fotonlari tasodifiy keladi, shuning uchun oʻrtachalash tasodifiy noaniqlikni kamaytiradi', 'Oʻlchovni takrorlash rentgen nurlarini kuchaytiradi', 'Bu detektorga qizish uchun vaqt beradi', 'Oʻrtachalash shkalaga ehtiyojni yoʻqotadi'], e: 'Radioaktiv sanoqlar kabi foton sanoqlari ham tebranadi; koʻproq oʻlchov ishonchliroq oʻrtacha qiymat beradi.', h: 'Tasodifiy tebranishlar.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An X-ray tube must contain a vacuum so the electrons are not slowed down by air molecules.', e: 'True. Collisions with gas molecules would scatter the electrons and stop them reaching the target with full energy.', h: 'Nothing in the way.' },
    uz: { p: 'Rentgen naychasi ichida vakuum boʻlishi kerak, shunda elektronlar havo molekulalari tomonidan sekinlashtirilmaydi.', e: 'Toʻgʻri. Gaz molekulalari bilan toʻqnashuvlar elektronlarni sochib yuboradi va ularning nishonga toʻliq energiya bilan yetishiga yoʻl qoʻymaydi.', h: 'Yoʻlda hech narsa yoʻq.' },
  },
  // 23
  {
    t: 'num', a: 1.99e-15, u: 'J', d: 2, tol: 0.02,
    en: { p: 'What is the energy of an X-ray photon of wavelength 1.0 × 10⁻¹⁰ m? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 1.0 × 10⁻¹⁰', '≈ 1.99 × 10⁻¹⁵ J'], e: 'About 12 keV — thousands of times the energy of a visible photon.', h: 'E = hc / λ.' },
    uz: { p: 'Toʻlqin uzunligi 1.0 × 10⁻¹⁰ m boʻlgan rentgen fotonining energiyasi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 1.0 × 10⁻¹⁰', '≈ 1.99 × 10⁻¹⁵ J'], e: 'Taxminan 12 keV — koʻrinadigan foton energiyasidan minglab baravar koʻp.', h: 'E = hc / λ.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a CT scan give a much larger dose than a single chest X-ray?', o: ['It takes many X-ray images from different angles around the body', 'It uses gamma rays instead of X-rays', 'Its X-rays travel more slowly', 'The patient lies closer to the tube'], e: 'Hundreds of exposures are combined by a computer into 3D slices, so the total dose is higher.', h: 'Many images, not one.' },
    uz: { p: 'Nima uchun KT tekshiruvi bitta koʻkrak rentgenidan ancha katta doza beradi?', o: ['U tana atrofida turli burchaklardan koʻp rentgen tasvirlarini oladi', 'U rentgen oʻrniga gamma nurlardan foydalanadi', 'Uning rentgen nurlari sekinroq tarqaladi', 'Bemor naychaga yaqinroq yotadi'], e: 'Yuzlab nurlanishlar kompyuter tomonidan 3D kesimlarga birlashtiriladi, shuning uchun umumiy doza yuqoriroq.', h: 'Bitta emas, koʻp tasvir.' },
  },
  // 25
  {
    t: 'num', a: 100, u: '', d: 2,
    en: { p: 'A chest X-ray gives a dose of 0.02 mSv. Typical natural background radiation gives about 2.0 mSv a year. How many chest X-rays equal one year of background?', s: ['number = 2.0 / 0.02', '= 100'], e: 'A single chest X-ray is roughly equal to a few days of natural background radiation.', h: 'Divide the yearly dose by one X-ray.' },
    uz: { p: 'Koʻkrak rentgeni 0.02 mSv doza beradi. Odatdagi tabiiy fon nurlanishi yiliga taxminan 2.0 mSv beradi. Necha koʻkrak rentgeni bir yillik fonga teng?', s: ['soni = 2.0 / 0.02', '= 100'], e: 'Bitta koʻkrak rentgeni taxminan bir necha kunlik tabiiy fon nurlanishiga teng.', h: 'Yillik dozani bitta rentgenga boʻling.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'After an X-ray scan, the patient is slightly radioactive for a few hours.', e: 'False. X-rays are either absorbed or pass through; once the tube is switched off there is no radiation left, and the body does not become radioactive.', h: 'Like switching off a lamp.' },
    uz: { p: 'Rentgen tekshiruvidan keyin bemor bir necha soat davomida biroz radioaktiv boʻladi.', e: 'Notoʻgʻri. Rentgen nurlari yo yutiladi, yo oʻtib ketadi; naycha oʻchirilgach nurlanish qolmaydi va tana radioaktiv boʻlib qolmaydi.', h: 'Chiroqni oʻchirish kabi.' },
  },
]);

export const aXrays: Lesson = {
  id: 'a-xrays',
  title: 'X-rays',
  tagline: 'Seeing through skin with high-energy photons',
  level: 2,
  hook: 'In 1895 Wilhelm Röntgen noticed a screen glowing across his dark lab, from a tube wrapped in black card. Within weeks, doctors were looking at bones inside living hands.',
  teaser: 'Next time: lasers — light with every wave marching in step.',
  concepts: [
    { heading: 'Making X-rays', body: 'In an X-ray tube a hot filament releases electrons, which a **high voltage** accelerates across a vacuum onto a **metal target**. As they stop, some of their kinetic energy comes out as **X-ray photons**; about 99% becomes heat.' },
    { heading: 'Photon energy and voltage', body: 'Each electron gains energy **eV**. At most it gives all of it to one photon, so **E_max = eV** and **λ_min = hc / eV**. Higher voltage gives more energetic, more penetrating X-rays.' },
    { heading: 'Absorption and images', body: 'Dense materials such as **bone** and **lead** absorb X-rays strongly; soft tissue lets most through. An X-ray image is a **shadow**. Each extra half-value thickness halves the beam again.' },
    { heading: 'Uses and safety', body: 'X-rays are used for images, **CT scans**, radiotherapy and security scanners. They are **ionising**, so doses are kept low and staff stand behind shielding. The patient never becomes radioactive.' },
  ],
  formulas: [
    {
      name: 'Maximum X-ray photon energy',
      expr: 'E = e V',
      vars: [
        { sym: 'E', meaning: 'maximum photon energy', unit: 'J' },
        { sym: 'e', meaning: 'charge of an electron', unit: 'C' },
        { sym: 'V', meaning: 'accelerating voltage', unit: 'V' },
      ],
      note: 'e = 1.6 × 10⁻¹⁹ C, so an electron crossing 1 V gains 1 eV. The shortest wavelength is λ_min = hc / eV.',
    },
  ],
  visual: { kind: 'photoelectric', caption: 'In the photoelectric effect a photon knocks out an electron. An X-ray tube runs the process backwards: fast electrons hit a metal and knock out photons.' },
  worked: {
    title: 'A 50 kV X-ray tube',
    steps: ['Each electron gains E = eV = 1.6 × 10⁻¹⁹ × 50 000 = 8.0 × 10⁻¹⁵ J (50 keV)', 'The most energetic photon has this energy', 'λ_min = hc / E = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.0 × 10⁻¹⁵', 'λ_min ≈ 2.49 × 10⁻¹¹ m'],
  },
  objectives: ['Describe how an X-ray tube produces X-rays', 'Use E = eV and λ = hc / E to find the maximum photon energy and minimum wavelength', 'Explain how X-ray images are formed and how exposure is kept low'],
  realWorld: 'A CT scanner spins an X-ray tube around the patient hundreds of times a minute, and a computer turns the shadows into slices of the body just a millimetre thick.',
  questions: xrQs.questions,
  review: ['Fast electrons hitting a metal target make X-rays; most energy becomes heat.', 'E_max = eV and λ_min = hc / eV.', 'Bone absorbs more than soft tissue: an X-ray image is a shadow.', 'X-rays are ionising: keep doses low and use shielding.'],
};

export const aXraysUz: LessonPack = {
  c: [
    ['Rentgen nurlarini hosil qilish', 'Rentgen naychasida issiq sim elektronlar chiqaradi, **yuqori kuchlanish** ularni vakuum orqali **metall nishonga** tezlatadi. Ular toʻxtaganda kinetik energiyasining bir qismi **rentgen fotonlari** sifatida chiqadi; taxminan 99% i issiqlikka aylanadi.'],
    ['Foton energiyasi va kuchlanish', 'Har bir elektron **eV** energiya oladi. Eng koʻpi bilan u hammasini bitta fotonga beradi, shuning uchun **E_max = eV** va **λ_min = hc / eV**. Yuqoriroq kuchlanish energetikroq va oʻtuvchanroq rentgen nurlarini beradi.'],
    ['Yutilish va tasvirlar', '**Suyak** va **qoʻrgʻoshin** kabi zich moddalar rentgen nurlarini kuchli yutadi; yumshoq toʻqima koʻp qismini oʻtkazadi. Rentgen tasviri — bu **soya**. Har bir qoʻshimcha yarim susaytirish qalinligi dastani yana ikki baravar kamaytiradi.'],
    ['Qoʻllanishi va xavfsizlik', 'Rentgen nurlari tasvirlar, **KT tekshiruvlari**, radioterapiya va xavfsizlik skanerlarida ishlatiladi. Ular **ionlovchi**, shuning uchun dozalar past saqlanadi va xodimlar himoya ortida turadi. Bemor hech qachon radioaktiv boʻlib qolmaydi.'],
  ],
  f: [{ n: 'Rentgen fotonining eng katta energiyasi', v: ['fotonning eng katta energiyasi', 'elektron zaryadi', 'tezlatuvchi kuchlanish'], note: 'e = 1.6 × 10⁻¹⁹ C, shuning uchun 1 V ni kesib oʻtgan elektron 1 eV oladi. Eng qisqa toʻlqin uzunligi λ_min = hc / eV.' }],
  cap: 'Fotoeffektda foton elektronni urib chiqaradi. Rentgen naychasi bu jarayonni teskari bajaradi: tez elektronlar metallga urilib, fotonlarni urib chiqaradi.',
  w: { t: '50 kV rentgen naychasi', s: ['Har bir elektron E = eV = 1.6 × 10⁻¹⁹ × 50 000 = 8.0 × 10⁻¹⁵ J (50 keV) oladi', 'Eng energetik foton aynan shu energiyaga ega', 'λ_min = hc / E = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 8.0 × 10⁻¹⁵', 'λ_min ≈ 2.49 × 10⁻¹¹ m'] },
  obj: ['Rentgen naychasi rentgen nurlarini qanday hosil qilishini tasvirlash', 'Fotonning eng katta energiyasi va eng kichik toʻlqin uzunligini topish uchun E = eV va λ = hc / E dan foydalanish', 'Rentgen tasvirlari qanday hosil boʻlishini va nurlanish qanday past saqlanishini tushuntirish'],
  rw: 'KT skaneri rentgen naychasini bemor atrofida daqiqasiga yuzlab marta aylantiradi va kompyuter soyalarni qalinligi atigi bir millimetr boʻlgan tana kesimlariga aylantiradi.',
  r: ['Metall nishonga urilgan tez elektronlar rentgen nurlarini hosil qiladi; energiyaning koʻp qismi issiqlikka aylanadi.', 'E_max = eV va λ_min = hc / eV.', 'Suyak yumshoq toʻqimadan koʻproq yutadi: rentgen tasviri — bu soya.', 'Rentgen nurlari ionlovchi: dozalarni past saqlang va himoyadan foydalaning.'],
  hk: '1895 yilda Vilgelm Rentgen qora qogʻozga oʻralgan naychadan qorongʻi laboratoriyasining narigi tomonidagi ekran nurlanayotganini payqadi. Bir necha hafta ichida shifokorlar tirik qoʻllar ichidagi suyaklarni koʻra boshladi.',
  tz: 'Keyingi safar: lazerlar — har bir toʻlqini bir maromda yuradigan yorugʻlik.',
  q: xrQs.uz,
};

// ─────────────────────────────── Lasers ───────────────────────────────

const lasQs = bank('a-lasers', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is stimulated emission?', o: ['A passing photon triggers an excited atom to emit an identical photon, in step with the first', 'An atom absorbs a photon and warms up', 'An excited atom emits a photon at a random moment', 'A photon splits into two smaller photons'], e: 'The new photon has the same energy, direction and phase as the one that triggered it. This is the “SE” in LASER.', h: 'One photon becomes two identical ones.' },
    uz: { p: 'Majburiy nurlanish nima?', o: ['Oʻtib ketayotgan foton qoʻzgʻalgan atomni birinchisi bilan bir maromda aynan bir xil foton chiqarishga majbur qiladi', 'Atom fotonni yutib, isiydi', 'Qoʻzgʻalgan atom tasodifiy paytda foton chiqaradi', 'Foton ikkita kichikroq fotonga boʻlinadi'], e: 'Yangi foton uni qoʻzgʻatgan foton bilan bir xil energiya, yoʻnalish va fazaga ega. Bu LASER soʻzidagi “SE” (stimulated emission).', h: 'Bitta foton ikkita bir xil fotonga aylanadi.' },
  },
  // 2
  {
    t: 'num', a: 3.14e-19, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A helium–neon laser emits red light of wavelength 633 nm. What is the energy of one photon? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 633 × 10⁻⁹', '≈ 3.14 × 10⁻¹⁹ J'], e: 'About 2 eV, a typical energy for a visible photon.', h: 'E = hc / λ.' },
    uz: { p: 'Geliy–neon lazeri toʻlqin uzunligi 633 nm boʻlgan qizil yorugʻlik chiqaradi. Bitta fotonning energiyasi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 633 × 10⁻⁹', '≈ 3.14 × 10⁻¹⁹ J'], e: 'Taxminan 2 eV, koʻrinadigan foton uchun odatiy energiya.', h: 'E = hc / λ.' },
  },
  // 3
  {
    t: 'num', a: 3.18e15, u: 's⁻¹', d: 2, tol: 0.02,
    en: { p: 'The 633 nm laser has a power of 1.0 mW and each photon carries 3.14 × 10⁻¹⁹ J. How many photons does it emit per second?', s: ['N = P / E', '= 1.0 × 10⁻³ / 3.14 × 10⁻¹⁹', '≈ 3.18 × 10¹⁵ s⁻¹'], e: 'Thousands of millions of millions of photons every second, even from a weak classroom laser.', h: 'P = N E.' },
    uz: { p: '633 nm lazerning quvvati 1.0 mW va har bir foton 3.14 × 10⁻¹⁹ J tashiydi. U soniyasiga nechta foton chiqaradi?', s: ['N = P / E', '= 1.0 × 10⁻³ / 3.14 × 10⁻¹⁹', '≈ 3.18 × 10¹⁵ s⁻¹'], e: 'Kuchsiz sinf lazeridan ham har soniyada minglab million million foton chiqadi.', h: 'P = N E.' },
  },
  // 4
  {
    t: 'num', a: 3.74e-19, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A green laser pointer emits at 532 nm. What is the energy of one photon? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 532 × 10⁻⁹', '≈ 3.74 × 10⁻¹⁹ J'], e: 'Green photons carry more energy than red ones because their wavelength is shorter.', h: 'Shorter wavelength, more energy.' },
    uz: { p: 'Yashil lazer koʻrsatkich 532 nm da nurlanadi. Bitta fotonning energiyasi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 532 × 10⁻⁹', '≈ 3.74 × 10⁻¹⁹ J'], e: 'Yashil fotonlar qizillardan koʻproq energiya tashiydi, chunki ularning toʻlqin uzunligi qisqaroq.', h: 'Qisqaroq toʻlqin uzunligi — koʻproq energiya.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which property makes laser light ideal for holograms and interference experiments?', o: ['It is coherent: all the waves stay in step with each other', 'It is extremely hot', 'It is invisible to the eye', 'It travels faster than ordinary light'], e: 'Interference patterns need a steady phase relationship between waves, which laser light provides.', h: 'Waves in step.' },
    uz: { p: 'Lazer yorugʻligining qaysi xossasi uni gologrammalar va interferensiya tajribalari uchun ideal qiladi?', o: ['U kogerent: barcha toʻlqinlar bir-biri bilan bir maromda qoladi', 'U juda issiq', 'U koʻzga koʻrinmaydi', 'U oddiy yorugʻlikdan tezroq tarqaladi'], e: 'Interferensiya manzaralari toʻlqinlar orasida barqaror faza munosabatini talab qiladi, lazer yorugʻligi buni taʼminlaydi.', h: 'Bir maromdagi toʻlqinlar.' },
  },
  // 6
  {
    t: 'match', d: 1,
    en: { p: 'Match each property of laser light with its meaning.', pairs: [['Monochromatic', 'a single wavelength, one pure colour'], ['Coherent', 'all the waves are in phase'], ['Collimated', 'a narrow beam that hardly spreads'], ['Intense', 'a lot of power in a small area']], e: 'These four properties together make lasers useful for cutting, measuring and communication.', h: 'Colour, phase, spread, power.' },
    uz: { p: 'Lazer yorugʻligining har bir xossasini uning maʼnosi bilan moslang.', pairs: [['Monoxromatik', 'bitta toʻlqin uzunligi, bitta sof rang'], ['Kogerent', 'barcha toʻlqinlar bir fazada'], ['Kollimatsiyalangan', 'deyarli yoyilmaydigan ingichka dasta'], ['Intensiv', 'kichik yuzada katta quvvat']], e: 'Bu toʻrt xossa birgalikda lazerlarni kesish, oʻlchash va aloqa uchun foydali qiladi.', h: 'Rang, faza, yoyilish, quvvat.' },
  },
  // 7
  {
    t: 'num', a: 5000, u: 'W/m²', d: 2,
    en: { p: 'A 5.0 mW laser beam is focused onto a spot of area 1.0 × 10⁻⁶ m². What is the intensity?', s: ['I = P / A', '= 5.0 × 10⁻³ / 1.0 × 10⁻⁶', '= 5000 W/m²'], e: 'Five times the intensity of bright sunlight — and the eye’s lens can focus it to an even smaller spot.', h: 'Intensity is power per area.' },
    uz: { p: '5.0 mW lazer dastasi yuzasi 1.0 × 10⁻⁶ m² boʻlgan dogʻga fokuslanadi. Intensivlik qancha?', s: ['I = P / A', '= 5.0 × 10⁻³ / 1.0 × 10⁻⁶', '= 5000 W/m²'], e: 'Yorqin quyosh nuri intensivligidan besh baravar koʻp — koʻz gavhari esa uni yanada kichikroq dogʻga fokuslay oladi.', h: 'Intensivlik — yuza birligiga quvvat.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A 5 mW laser can harm the eye more than a 60 W light bulb, because the eye focuses the narrow beam onto a tiny spot on the retina.', e: 'True. The bulb’s light spreads in all directions; the laser’s power arrives concentrated on a few retinal cells.', h: 'Power per area matters.' },
    uz: { p: '5 mW lazer koʻzga 60 W lampochkadan koʻproq zarar yetkazishi mumkin, chunki koʻz ingichka dastani toʻr pardadagi kichkina dogʻga fokuslaydi.', e: 'Toʻgʻri. Lampochka yorugʻligi barcha yoʻnalishlarga tarqaladi; lazer quvvati esa bir necha toʻr parda hujayralariga jamlanib keladi.', h: 'Yuza birligiga quvvat muhim.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is a population inversion in a laser?', o: ['More atoms are in the excited state than in the lower state, so stimulated emission wins over absorption', 'All the atoms are in the ground state', 'The atoms turn upside down', 'The beam reverses its direction'], e: 'Normally most atoms are in the lowest state and absorb photons; pumping energy in reverses this, so light is amplified.', h: 'More up than down.' },
    uz: { p: 'Lazerda bandlik inversiyasi nima?', o: ['Quyi holatga qaraganda qoʻzgʻalgan holatda koʻproq atom boʻladi, shuning uchun majburiy nurlanish yutilishdan ustun keladi', 'Barcha atomlar asosiy holatda', 'Atomlar teskari aylanadi', 'Dasta yoʻnalishini teskariga oʻzgartiradi'], e: 'Odatda atomlarning koʻpi eng quyi holatda boʻlib, fotonlarni yutadi; energiya berish (damlash) buni teskari qiladi va yorugʻlik kuchayadi.', h: 'Pastdagidan yuqorida koʻproq.' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of how a laser works in order.', items: ['Energy is pumped into the gain medium', 'Most atoms are raised to an excited state', 'A passing photon stimulates identical photons', 'Mirrors bounce the light back and forth to build it up'], e: 'Pumping, population inversion, stimulated emission, then amplification between mirrors.', h: 'Start by putting energy in.' },
    uz: { p: 'Lazer ishlash bosqichlarini tartiblang.', items: ['Faol muhitga energiya beriladi (damlanadi)', 'Atomlarning koʻpi qoʻzgʻalgan holatga koʻtariladi', 'Oʻtayotgan foton bir xil fotonlarni majburlab chiqaradi', 'Koʻzgular yorugʻlikni oldinga-orqaga qaytarib, uni kuchaytiradi'], e: 'Damlash, bandlik inversiyasi, majburiy nurlanish, soʻngra koʻzgular orasida kuchayish.', h: 'Energiya berishdan boshlang.' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a laser have a fully reflecting mirror at one end and a partly reflecting mirror at the other?', o: ['The light passes through the medium many times to build up, and some escapes through the partial mirror as the beam', 'The mirrors cool the laser', 'The mirrors change the colour of the light', 'The mirrors split the light into a spectrum'], e: 'Each pass stimulates more emission; the partly reflecting mirror lets a small fraction out as the useful beam.', h: 'Bounce to amplify, leak to use.' },
    uz: { p: 'Nima uchun lazerning bir uchida toʻliq qaytaruvchi, ikkinchi uchida esa qisman qaytaruvchi koʻzgu bor?', o: ['Yorugʻlik muhitdan koʻp marta oʻtib kuchayadi va bir qismi qisman koʻzgu orqali dasta sifatida chiqadi', 'Koʻzgular lazerni sovutadi', 'Koʻzgular yorugʻlik rangini oʻzgartiradi', 'Koʻzgular yorugʻlikni spektrga ajratadi'], e: 'Har bir oʻtish koʻproq majburiy nurlanishni qoʻzgʻatadi; qisman qaytaruvchi koʻzgu kichik qismini foydali dasta sifatida chiqaradi.', h: 'Kuchaytirish uchun qaytaring, foydalanish uchun chiqaring.' },
  },
  // 12
  {
    t: 'num', a: 600, u: 'J', d: 1,
    en: { p: 'An industrial laser cutter delivers 2000 W for 0.30 s to cut through a steel sheet. How much energy does it deliver?', s: ['E = P t', '= 2000 × 0.30', '= 600 J'], e: 'Focused onto a tiny spot, this is enough to melt and vaporise the metal along the cut.', h: 'E = Pt.' },
    uz: { p: 'Sanoat lazer kesgichi poʻlat listni kesish uchun 0.30 s davomida 2000 W beradi. U qancha energiya beradi?', s: ['E = P t', '= 2000 × 0.30', '= 600 J'], e: 'Kichkina dogʻga fokuslanganda bu kesish chizigʻi boʻylab metallni eritib bugʻlantirish uchun yetarli.', h: 'E = Pt.' },
  },
  // 13
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes laser light. Which line is wrong?', lines: ['Laser light comes from stimulated emission', 'All the photons have the same frequency', 'The beam spreads out quickly like a torch beam', 'The waves are in phase with each other'], e: 'A laser beam is COLLIMATED: it stays narrow over long distances, unlike a torch beam.', h: 'Think of a laser dot on a far wall.' },
    uz: { p: 'Oʻquvchi lazer yorugʻligini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Lazer yorugʻligi majburiy nurlanishdan hosil boʻladi', 'Barcha fotonlar bir xil chastotaga ega', 'Dasta fonar nuri kabi tez yoyilib ketadi', 'Toʻlqinlar bir-biri bilan bir fazada'], e: 'Lazer dastasi KOLLIMATSIYALANGAN: u fonar nuridan farqli ravishda uzoq masofalarda ingichka qoladi.', h: 'Uzoq devordagi lazer nuqtasini eslang.' },
  },
  // 14
  {
    t: 'fill', a: 0.02, u: 'J', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A laser of power 2.0 mW that runs for 10 s emits ___ J of light energy.', e: 'E = Pt = 0.0020 × 10 = 0.02 J.', h: 'Convert mW to W first.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Quvvati 2.0 mW boʻlgan lazer 10 s ishlab, ___ J yorugʻlik energiyasi chiqaradi.', e: 'E = Pt = 0.0020 × 10 = 0.02 J boʻladi.', h: 'Avval mW ni W ga aylantiring.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are lasers used to send signals along optical fibres?', o: ['Their single wavelength and narrow beam can be switched on and off very rapidly with little spreading', 'They heat the fibre so it conducts', 'They need no power supply', 'They make the fibre magnetic'], e: 'A pure wavelength suffers less dispersion, so billions of pulses per second stay sharp over long distances.', h: 'Fast, clean pulses.' },
    uz: { p: 'Nima uchun optik tolalar boʻylab signal yuborishda lazerlardan foydalaniladi?', o: ['Ularning yagona toʻlqin uzunligi va ingichka dastasi kam yoyilish bilan juda tez yoqilib-oʻchirilishi mumkin', 'Ular tolani oʻtkazuvchan qilish uchun qizdiradi', 'Ularga quvvat manbai kerak emas', 'Ular tolani magnitli qiladi'], e: 'Sof toʻlqin uzunligi kamroq dispersiyaga uchraydi, shuning uchun soniyasiga milliardlab impulslar uzoq masofada aniq qoladi.', h: 'Tez va toza impulslar.' },
  },
  // 16
  {
    t: 'num', a: 622, u: 'nm', d: 3, tol: 0.02,
    en: { p: 'A laser’s photons each carry 2.0 eV. What is its wavelength? (1 eV = 1.6 × 10⁻¹⁹ J, h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = 2.0 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ J', 'λ = h c / E = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 3.2 × 10⁻¹⁹', '≈ 622 nm'], e: 'An orange-red laser, close to the red end of the visible spectrum.', h: 'Convert eV to J, then λ = hc / E.' },
    uz: { p: 'Lazerning har bir fotoni 2.0 eV tashiydi. Uning toʻlqin uzunligi qancha? (1 eV = 1.6 × 10⁻¹⁹ J, h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = 2.0 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ J', 'λ = h c / E = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 3.2 × 10⁻¹⁹', '≈ 622 nm'], e: 'Toʻq sariq-qizil lazer, koʻrinadigan spektrning qizil uchiga yaqin.', h: 'eV ni J ga aylantiring, soʻng λ = hc / E.' },
  },
  // 17
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A laser’s beam carries more energy than is pumped into the laser.', e: 'False. Energy is conserved: most lasers turn only a small fraction of the input energy into the beam; the rest becomes heat.', h: 'Energy is conserved.' },
    uz: { p: 'Lazer dastasi lazerga berilgan energiyadan koʻproq energiya tashiydi.', e: 'Notoʻgʻri. Energiya saqlanadi: aksariyat lazerlar kiritilgan energiyaning kichik qisminigina dastaga aylantiradi; qolgani issiqlikka aylanadi.', h: 'Energiya saqlanadi.' },
  },
  // 18
  {
    t: 'num', a: 3, u: '%', d: 2,
    en: { p: 'A laser takes 50 W of electrical power and produces a 1.5 W beam. What is its efficiency?', s: ['efficiency = useful output / input × 100%', '= 1.5 / 50 × 100%', '= 3%'], e: 'The other 48.5 W becomes heat, which is why powerful lasers need cooling.', h: 'Output divided by input.' },
    uz: { p: 'Lazer 50 W elektr quvvat olib, 1.5 W dasta hosil qiladi. Uning FIK i qancha?', s: ['FIK = foydali chiqish / kirish × 100%', '= 1.5 / 50 × 100%', '= 3%'], e: 'Qolgan 48.5 W issiqlikka aylanadi, shuning uchun kuchli lazerlarga sovutish kerak.', h: 'Chiqishni kirishga boʻling.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can lasers be used in eye surgery?', o: ['The beam can be focused to a tiny spot to cut or reshape tissue very precisely', 'Laser light is cold and cannot burn', 'The laser numbs the eye', 'Laser light passes straight through the eye without effect'], e: 'Surgeons use precisely focused pulses to reshape the cornea or seal leaking blood vessels in the retina.', h: 'Precision.' },
    uz: { p: 'Nima uchun lazerlar koʻz jarrohligida ishlatilishi mumkin?', o: ['Dastani kichkina dogʻga fokuslab, toʻqimani juda aniq kesish yoki shaklini oʻzgartirish mumkin', 'Lazer yorugʻligi sovuq va kuydira olmaydi', 'Lazer koʻzni ogʻriqsizlantiradi', 'Lazer yorugʻligi koʻzdan hech taʼsirsiz oʻtib ketadi'], e: 'Jarrohlar shox pardaning shaklini oʻzgartirish yoki toʻr pardadagi qon tomirlarini yopish uchun aniq fokuslangan impulslardan foydalanadi.', h: 'Aniqlik.' },
  },
  // 20
  {
    t: 'num', a: 636, u: 'nm', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a laser shines through a diffraction grating with 300 lines per mm. The first-order bright spot is at 11.0° from the centre. What is the wavelength? (d sin θ = λ)', s: ['d = 1 / 300 mm = 3.33 × 10⁻⁶ m', 'λ = d sin θ = 3.33 × 10⁻⁶ × sin 11.0°', '≈ 636 nm'], e: 'Close to the 633 nm of a helium–neon laser. Measuring the angle to both first-order spots and averaging improves the result.', h: 'Find the slit spacing first.' },
    uz: { p: 'Amaliy: lazer har mm da 300 chiziqli difraksion panjaradan oʻtadi. Birinchi tartibli yorqin dogʻ markazdan 11.0° da. Toʻlqin uzunligi qancha? (d sin θ = λ)', s: ['d = 1 / 300 mm = 3.33 × 10⁻⁶ m', 'λ = d sin θ = 3.33 × 10⁻⁶ × sin 11.0°', '≈ 636 nm'], e: 'Geliy–neon lazerining 633 nm iga yaqin. Ikkala birinchi tartibli dogʻgacha burchakni oʻlchab, oʻrtachalash natijani yaxshilaydi.', h: 'Avval tirqishlar oraligʻini toping.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: which is the most important safety rule when using a laser in the lab?', o: ['Never look along the beam, and remove shiny objects that could reflect it into someone’s eye', 'Wear sunglasses and then look straight into the beam', 'Point it at the ceiling and stare at the spot', 'Turn the room lights off and look into the laser'], e: 'Even a reflection can focus enough power on the retina to cause permanent damage. Keep the beam below eye level.', h: 'Protect the eyes from direct and reflected light.' },
    uz: { p: 'Amaliy: laboratoriyada lazerdan foydalanishda eng muhim xavfsizlik qoidasi qaysi?', o: ['Hech qachon dasta boʻylab qaramang va uni birovning koʻziga qaytarishi mumkin boʻlgan yaltiroq narsalarni olib qoʻying', 'Quyosh koʻzoynagini taqib, soʻng toʻgʻri dastaga qarang', 'Uni shiftga qaratib, dogʻga tikilib turing', 'Xona chiroqlarini oʻchirib, lazerga qarang'], e: 'Hatto qaytgan nur ham toʻr pardaga doimiy zarar yetkazadigan darajada quvvat jamlashi mumkin. Dastani koʻz sathidan pastda saqlang.', h: 'Koʻzni toʻgʻri va qaytgan nurdan himoya qiling.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Blu-ray players use a shorter-wavelength laser than DVD players, so they can read smaller pits and store more data on a disc.', e: 'True. A shorter wavelength can be focused to a smaller spot, so the pits can be packed more closely.', h: 'Smaller spot, more data.' },
    uz: { p: 'Blu-ray pleyerlar DVD pleyerlarga qaraganda qisqaroq toʻlqin uzunlikli lazerdan foydalanadi, shuning uchun ular kichikroq chuqurchalarni oʻqib, diskka koʻproq maʼlumot yozadi.', e: 'Toʻgʻri. Qisqaroq toʻlqin uzunligini kichikroq dogʻga fokuslash mumkin, shuning uchun chuqurchalarni zichroq joylashtirish mumkin.', h: 'Kichikroq dogʻ — koʻproq maʼlumot.' },
  },
  // 23
  {
    t: 'num', a: 4.91e-19, u: 'J', d: 2, tol: 0.02,
    en: { p: 'A Blu-ray laser has a wavelength of 405 nm. What is the energy of one photon? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 405 × 10⁻⁹', '≈ 4.91 × 10⁻¹⁹ J'], e: 'Violet photons carry more energy than red or green ones.', h: 'E = hc / λ.' },
    uz: { p: 'Blu-ray lazerining toʻlqin uzunligi 405 nm. Bitta fotonning energiyasi qancha? (h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s)', s: ['E = h c / λ', '= 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 405 × 10⁻⁹', '≈ 4.91 × 10⁻¹⁹ J'], e: 'Binafsha fotonlar qizil yoki yashil fotonlardan koʻproq energiya tashiydi.', h: 'E = hc / λ.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can’t an ordinary filament bulb produce coherent light?', o: ['Its atoms emit photons spontaneously, at random times and in random directions', 'It is too dim', 'It emits only infrared radiation', 'Its glass blocks coherence'], e: 'Spontaneous emission gives waves with random phases. Only stimulated emission keeps the waves in step.', h: 'Spontaneous versus stimulated.' },
    uz: { p: 'Nima uchun oddiy choʻgʻlanma lampochka kogerent yorugʻlik hosil qila olmaydi?', o: ['Uning atomlari fotonlarni oʻz-oʻzidan, tasodifiy paytlarda va tasodifiy yoʻnalishlarda chiqaradi', 'U juda xira', 'U faqat infraqizil nurlanish chiqaradi', 'Uning shishasi kogerentlikni toʻsadi'], e: 'Spontan nurlanish tasodifiy fazali toʻlqinlar beradi. Faqat majburiy nurlanish toʻlqinlarni bir maromda saqlaydi.', h: 'Spontan va majburiy nurlanish.' },
  },
  // 25
  {
    t: 'num', a: 0.1, u: 'm', d: 2,
    en: { p: 'A laser beam spreads at an angle of 0.001 rad. Roughly how wide is the spot on a wall 100 m away?', s: ['width ≈ distance × angle', '= 100 × 0.001', '= 0.1 m'], e: 'About 10 cm after 100 m — a torch beam would be metres wide.', h: 'Small-angle approximation: width ≈ dθ.' },
    uz: { p: 'Lazer dastasi 0.001 rad burchak bilan yoyiladi. 100 m uzoqlikdagi devorda dogʻ taxminan qanchalik keng?', s: ['kenglik ≈ masofa × burchak', '= 100 × 0.001', '= 0.1 m'], e: '100 m dan keyin taxminan 10 sm — fonar nuri esa metrlab keng boʻlardi.', h: 'Kichik burchak yaqinlashuvi: kenglik ≈ dθ.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Lasers often use a metastable level — an excited state where atoms stay unusually long — to help build a population inversion.', e: 'True. Atoms pile up in the long-lived level, giving time for stimulated emission before they decay on their own.', h: 'A level where atoms wait.' },
    uz: { p: 'Lazerlar koʻpincha bandlik inversiyasini hosil qilish uchun metastabil sathdan — atomlar odatdagidan uzoqroq qoladigan qoʻzgʻalgan holatdan foydalanadi.', e: 'Toʻgʻri. Atomlar uzoq yashaydigan sathda toʻplanadi, bu esa ular oʻz-oʻzidan qaytishidan oldin majburiy nurlanishga vaqt beradi.', h: 'Atomlar kutib turadigan sath.' },
  },
]);

export const aLasers: Lesson = {
  id: 'a-lasers',
  title: 'Lasers',
  tagline: 'Light with every wave in step',
  level: 2,
  hook: 'A laser pointer of a few milliwatts can draw a sharp dot on a wall across a football pitch, while a 60 W bulb fades into a blur after a few metres. What makes laser light so different?',
  teaser: 'Next time: the hydrogen atom — the simplest atom and its colourful fingerprint.',
  concepts: [
    { heading: 'Stimulated emission', body: 'An excited atom normally emits a photon at a random moment (**spontaneous emission**). But a passing photon of the right energy can trigger it to emit an **identical photon**, in step and in the same direction: **stimulated emission**.' },
    { heading: 'Population inversion', body: 'Energy is **pumped** into the medium so that more atoms are excited than not — a **population inversion**. Now stimulated emission beats absorption and light is amplified. Mirrors at each end send it back and forth, and a **partly reflecting mirror** lets the beam out.' },
    { heading: 'Properties of laser light', body: 'Laser light is **monochromatic** (one wavelength), **coherent** (in phase), **collimated** (hardly spreads) and **intense**. Each photon has E = hf, and the power is **P = N h f**, where N is photons per second.' },
    { heading: 'Uses and safety', body: 'Lasers read barcodes and discs, carry data in **optical fibres**, cut metal and perform eye surgery. Because the eye focuses the beam to a tiny spot, **never look along a beam** or let it reflect into anyone’s eyes.' },
  ],
  formulas: [
    {
      name: 'Laser power from photons',
      expr: 'P = N h f',
      vars: [
        { sym: 'P', meaning: 'power of the beam', unit: 'W' },
        { sym: 'N', meaning: 'number of photons per second', unit: 's⁻¹' },
        { sym: 'h', meaning: 'Planck constant', unit: 'J s' },
        { sym: 'f', meaning: 'frequency of the light', unit: 'Hz' },
      ],
      note: 'h = 6.63 × 10⁻³⁴ J s. Using f = c / λ, each photon carries E = hc / λ.',
    },
  ],
  visual: { kind: 'energy-levels', caption: 'Each jump between two levels gives a photon of one exact energy. In a laser, huge numbers of atoms make the same jump in step, so the light is one pure colour.' },
  worked: {
    title: 'Photons from a red laser',
    steps: ['λ = 633 nm, P = 1.0 mW', 'E = hc / λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 633 × 10⁻⁹ ≈ 3.14 × 10⁻¹⁹ J', 'N = P / E = 1.0 × 10⁻³ / 3.14 × 10⁻¹⁹', 'N ≈ 3.18 × 10¹⁵ photons per second'],
  },
  objectives: ['Explain stimulated emission and population inversion', 'Describe the properties of laser light and how a laser is built', 'Use P = Nhf and E = hc / λ to count photons'],
  realWorld: 'Scientists bounce laser pulses off mirrors left on the Moon by astronauts and time the echo, measuring the Earth–Moon distance to within a few millimetres.',
  questions: lasQs.questions,
  review: ['Stimulated emission makes identical, in-step photons.', 'Pumping creates a population inversion; mirrors amplify the light.', 'Laser light is monochromatic, coherent, collimated and intense.', 'P = Nhf; never look along a laser beam.'],
};

export const aLasersUz: LessonPack = {
  c: [
    ['Majburiy nurlanish', 'Qoʻzgʻalgan atom odatda fotonni tasodifiy paytda chiqaradi (**spontan nurlanish**). Lekin mos energiyali oʻtayotgan foton uni bir maromda va bir xil yoʻnalishda **aynan bir xil foton** chiqarishga majbur qila oladi: bu **majburiy nurlanish**.'],
    ['Bandlik inversiyasi', 'Muhitga energiya **damlanadi**, shunda qoʻzgʻalmagan atomlardan qoʻzgʻalganlari koʻproq boʻladi — bu **bandlik inversiyasi**. Endi majburiy nurlanish yutilishdan ustun keladi va yorugʻlik kuchayadi. Ikki uchdagi koʻzgular uni oldinga-orqaga qaytaradi, **qisman qaytaruvchi koʻzgu** esa dastani chiqaradi.'],
    ['Lazer yorugʻligining xossalari', 'Lazer yorugʻligi **monoxromatik** (bitta toʻlqin uzunligi), **kogerent** (bir fazada), **kollimatsiyalangan** (deyarli yoyilmaydi) va **intensiv**. Har bir foton E = hf ga ega, quvvat esa **P = N h f**, bu yerda N — soniyadagi fotonlar soni.'],
    ['Qoʻllanishi va xavfsizlik', 'Lazerlar shtrix-kodlar va disklarni oʻqiydi, **optik tolalarda** maʼlumot tashiydi, metall kesadi va koʻz jarrohligida ishlatiladi. Koʻz dastani kichkina dogʻga fokuslagani uchun **hech qachon dasta boʻylab qaramang** va uning birovning koʻziga qaytishiga yoʻl qoʻymang.'],
  ],
  f: [{ n: 'Fotonlardan lazer quvvati', v: ['dasta quvvati', 'soniyadagi fotonlar soni', 'Plank doimiysi', 'yorugʻlik chastotasi'], note: 'h = 6.63 × 10⁻³⁴ J s. f = c / λ dan foydalanib, har bir foton E = hc / λ tashiydi.' }],
  cap: 'Ikki sath orasidagi har bir oʻtish bitta aniq energiyali foton beradi. Lazerda juda koʻp atomlar bir xil oʻtishni bir maromda bajaradi, shuning uchun yorugʻlik bitta sof rangda boʻladi.',
  w: { t: 'Qizil lazer fotonlari', s: ['λ = 633 nm, P = 1.0 mW', 'E = hc / λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 633 × 10⁻⁹ ≈ 3.14 × 10⁻¹⁹ J', 'N = P / E = 1.0 × 10⁻³ / 3.14 × 10⁻¹⁹', 'N ≈ 3.18 × 10¹⁵ foton soniyasiga'] },
  obj: ['Majburiy nurlanish va bandlik inversiyasini tushuntirish', 'Lazer yorugʻligining xossalari va lazer tuzilishini tasvirlash', 'Fotonlarni sanash uchun P = Nhf va E = hc / λ dan foydalanish'],
  rw: 'Olimlar astronavtlar Oyda qoldirgan koʻzgulardan lazer impulslarini qaytarib, aks-sado vaqtini oʻlchaydi va Yer–Oy masofasini bir necha millimetr aniqlikda topadi.',
  r: ['Majburiy nurlanish bir xil, bir maromdagi fotonlar hosil qiladi.', 'Damlash bandlik inversiyasini yaratadi; koʻzgular yorugʻlikni kuchaytiradi.', 'Lazer yorugʻligi monoxromatik, kogerent, kollimatsiyalangan va intensiv.', 'P = Nhf; hech qachon lazer dastasi boʻylab qaramang.'],
  hk: 'Bir necha milliVattli lazer koʻrsatkich futbol maydonining narigi tomonidagi devorga aniq nuqta chiza oladi, 60 W lampochka esa bir necha metrdan keyin xira dogʻga aylanadi. Lazer yorugʻligini nima bunchalik boshqacha qiladi?',
  tz: 'Keyingi safar: vodorod atomi — eng oddiy atom va uning rang-barang “barmoq izi”.',
  q: lasQs.uz,
};

// ─────────────────────────────── The Hydrogen Atom ───────────────────────────────

const hydQs = bank('a-hydrogen', [
  // 1
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are the energy levels of the hydrogen atom given as negative numbers?', o: ['The electron is bound: energy must be added to free it, and a free electron at rest has zero energy', 'Electrons have negative mass', 'The formula contains a mistake', 'The atom is always losing energy'], e: 'Zero is chosen for an electron just free of the atom. A bound electron has less energy than that, so its energy is negative.', h: 'Where is zero energy?' },
    uz: { p: 'Nima uchun vodorod atomining energiya sathlari manfiy sonlar bilan beriladi?', o: ['Elektron bogʻlangan: uni ozod qilish uchun energiya berish kerak, tinch turgan erkin elektron esa nol energiyaga ega', 'Elektronlarning massasi manfiy', 'Formulada xato bor', 'Atom doimo energiya yoʻqotadi'], e: 'Nol atomdan endigina ozod boʻlgan elektron uchun tanlanadi. Bogʻlangan elektronning energiyasi undan kam, shuning uchun manfiy.', h: 'Nol energiya qayerda?' },
  },
  // 2
  {
    t: 'num', a: -3.4, u: 'eV', d: 2, tol: 0.02,
    en: { p: 'Using Eₙ = −13.6 eV / n², find the energy of the n = 2 level (include the sign).', s: ['E₂ = −13.6 / 2²', '= −13.6 / 4', '= -3.4 eV'], e: 'The first excited state is much less tightly bound than the ground state.', h: 'Square n first.' },
    uz: { p: 'Eₙ = −13.6 eV / n² dan foydalanib, n = 2 sathining energiyasini toping (ishorasi bilan).', s: ['E₂ = −13.6 / 2²', '= −13.6 / 4', '= -3.4 eV'], e: 'Birinchi qoʻzgʻalgan holat asosiy holatga qaraganda ancha kuchsiz bogʻlangan.', h: 'Avval n ni kvadratga oshiring.' },
  },
  // 3
  {
    t: 'num', a: -1.51, u: 'eV', d: 2, tol: 0.02,
    en: { p: 'Find the energy of the n = 3 level of hydrogen (include the sign).', s: ['E₃ = −13.6 / 3²', '= −13.6 / 9', '≈ -1.51 eV'], e: 'The levels crowd closer together as n increases, approaching zero.', h: 'Eₙ = −13.6 / n².' },
    uz: { p: 'Vodorodning n = 3 sathi energiyasini toping (ishorasi bilan).', s: ['E₃ = −13.6 / 3²', '= −13.6 / 9', '≈ -1.51 eV'], e: 'n ortgan sari sathlar bir-biriga yaqinlashib, nolga intiladi.', h: 'Eₙ = −13.6 / n².' },
  },
  // 4
  {
    t: 'num', a: 1.89, u: 'eV', d: 2, tol: 0.02,
    en: { p: 'An electron drops from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). What is the energy of the photon emitted?', s: ['ΔE = E₃ − E₂', '= −1.51 − (−3.40)', '= 1.89 eV'], e: 'The photon carries away exactly the energy difference between the two levels.', h: 'Upper level minus lower level.' },
    uz: { p: 'Elektron n = 3 (−1.51 eV) dan n = 2 (−3.40 eV) ga tushadi. Chiqarilgan fotonning energiyasi qancha?', s: ['ΔE = E₃ − E₂', '= −1.51 − (−3.40)', '= 1.89 eV'], e: 'Foton ikki sath orasidagi energiya farqini aynan olib ketadi.', h: 'Yuqori sathdan quyi sathni ayiring.' },
  },
  // 5
  {
    t: 'num', a: 656, u: 'nm', d: 3, tol: 0.02,
    en: { p: 'What is the wavelength of a 1.89 eV photon? (Use hc = 1240 eV nm.)', s: ['λ = h c / E', '= 1240 / 1.89', '≈ 656 nm'], e: 'This is the famous red Hα line of hydrogen, which colours glowing nebulae pink.', h: 'λ = hc / E with hc in eV nm.' },
    uz: { p: '1.89 eV fotonning toʻlqin uzunligi qancha? (hc = 1240 eV nm dan foydalaning.)', s: ['λ = h c / E', '= 1240 / 1.89', '≈ 656 nm'], e: 'Bu vodorodning mashhur qizil Hα chizigʻi, u nurlanayotgan tumanliklarni pushti rangga boʻyaydi.', h: 'hc ni eV nm da olib, λ = hc / E.' },
  },
  // 6
  {
    t: 'num', a: 13.6, u: 'eV', d: 1,
    en: { p: 'How much energy is needed to ionise a hydrogen atom from its ground state?', s: ['E₁ = −13.6 eV and a free electron has 0 eV', 'energy needed = 0 − (−13.6)', '= 13.6 eV'], e: 'This is the ionisation energy of hydrogen.', h: 'Lift the electron from n = 1 to zero.' },
    uz: { p: 'Vodorod atomini asosiy holatidan ionlash uchun qancha energiya kerak?', s: ['E₁ = −13.6 eV, erkin elektron esa 0 eV ga ega', 'kerakli energiya = 0 − (−13.6)', '= 13.6 eV'], e: 'Bu vodorodning ionlanish energiyasi.', h: 'Elektronni n = 1 dan nolgacha koʻtaring.' },
  },
  // 7
  {
    t: 'num', a: 10.2, u: 'eV', d: 2,
    en: { p: 'What is the energy of the photon emitted when an electron drops from n = 2 (−3.4 eV) to n = 1 (−13.6 eV)?', s: ['ΔE = E₂ − E₁', '= −3.4 − (−13.6)', '= 10.2 eV'], e: 'This is the first line of the Lyman series, in the ultraviolet.', h: 'Difference of the two levels.' },
    uz: { p: 'Elektron n = 2 (−3.4 eV) dan n = 1 (−13.6 eV) ga tushganda chiqariladigan fotonning energiyasi qancha?', s: ['ΔE = E₂ − E₁', '= −3.4 − (−13.6)', '= 10.2 eV'], e: 'Bu ultrabinafsha sohadagi Layman seriyasining birinchi chizigʻi.', h: 'Ikki sath farqi.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each series of hydrogen lines with the jumps that make it.', pairs: [['Lyman series', 'jumps down to n = 1, in the ultraviolet'], ['Balmer series', 'jumps down to n = 2, mostly visible'], ['Paschen series', 'jumps down to n = 3, in the infrared'], ['Ionisation', 'the electron is removed completely']], e: 'The bigger the final gap, the more energetic the photons: jumps to n = 1 are all ultraviolet.', h: 'Where does each jump end?' },
    uz: { p: 'Vodorod chiziqlarining har bir seriyasini uni hosil qiluvchi oʻtishlar bilan moslang.', pairs: [['Layman seriyasi', 'n = 1 ga tushishlar, ultrabinafsha sohada'], ['Balmer seriyasi', 'n = 2 ga tushishlar, asosan koʻrinadigan'], ['Pashen seriyasi', 'n = 3 ga tushishlar, infraqizil sohada'], ['Ionlanish', 'elektron butunlay chiqarib yuboriladi']], e: 'Oxirgi oraliq qanchalik katta boʻlsa, fotonlar shunchalik energetik: n = 1 ga oʻtishlarning hammasi ultrabinafsha.', h: 'Har bir oʻtish qayerda tugaydi?' },
  },
  // 9
  {
    t: 'num', a: 1.63e-18, u: 'J', d: 2, tol: 0.02,
    en: { p: 'Convert the 10.2 eV photon energy into joules. (1 eV = 1.6 × 10⁻¹⁹ J)', s: ['E = 10.2 × 1.6 × 10⁻¹⁹', '≈ 1.63 × 10⁻¹⁸ J'], e: 'Electronvolts keep atomic energies as convenient small numbers.', h: 'Multiply by 1.6 × 10⁻¹⁹.' },
    uz: { p: '10.2 eV foton energiyasini joulga aylantiring. (1 eV = 1.6 × 10⁻¹⁹ J)', s: ['E = 10.2 × 1.6 × 10⁻¹⁹', '≈ 1.63 × 10⁻¹⁸ J'], e: 'Elektronvoltlar atom energiyalarini qulay kichik sonlar sifatida saqlaydi.', h: '1.6 × 10⁻¹⁹ ga koʻpaytiring.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Hydrogen atoms are excited to the n = 4 level. How many different spectral lines can they produce as they fall back to n = 1?', o: ['6 lines', '4 lines', '3 lines', '10 lines'], e: 'The possible jumps are 4→3, 4→2, 4→1, 3→2, 3→1 and 2→1: six different energies.', h: 'List every possible downward jump.' },
    uz: { p: 'Vodorod atomlari n = 4 sathiga qoʻzgʻatilgan. Ular n = 1 ga qaytishda nechta turli spektral chiziq hosil qilishi mumkin?', o: ['6 ta chiziq', '4 ta chiziq', '3 ta chiziq', '10 ta chiziq'], e: 'Mumkin boʻlgan oʻtishlar: 4→3, 4→2, 4→1, 3→2, 3→1 va 2→1: oltita turli energiya.', h: 'Pastga barcha mumkin boʻlgan oʻtishlarni yozing.' },
  },
  // 11
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A hydrogen atom in its ground state can absorb a photon of any energy below 13.6 eV and move up a level.', e: 'False. Only photons whose energy exactly matches a gap between levels (such as 10.2 eV) can be absorbed; others pass straight through.', h: 'Exact matches only.' },
    uz: { p: 'Asosiy holatdagi vodorod atomi 13.6 eV dan kichik har qanday energiyali fotonni yutib, yuqori sathga koʻtarila oladi.', e: 'Notoʻgʻri. Faqat energiyasi sathlar orasidagi oraliqqa aynan mos keladigan (masalan, 10.2 eV) fotonlar yutiladi; boshqalari toʻgʻri oʻtib ketadi.', h: 'Faqat aniq moslik.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the Sun’s spectrum contain thin dark lines?', o: ['Cooler gas in the Sun’s outer layers absorbs exactly the photon energies its atoms need to jump up', 'The Sun has holes in its surface', 'The lines are shadows of the planets', 'The telescope blocks those colours'], e: 'These absorption lines match the emission lines of elements in the Sun, revealing what it is made of.', h: 'Absorption at exact energies.' },
    uz: { p: 'Nima uchun Quyosh spektrida ingichka qora chiziqlar bor?', o: ['Quyoshning tashqi qatlamlaridagi sovuqroq gaz atomlari yuqoriga koʻtarilish uchun kerak boʻlgan foton energiyalarini aynan yutadi', 'Quyosh sirtida teshiklar bor', 'Chiziqlar sayyoralarning soyalari', 'Teleskop bu ranglarni toʻsadi'], e: 'Bu yutilish chiziqlari Quyoshdagi elementlarning nurlanish chiziqlariga mos keladi va uning nimadan iboratligini ochib beradi.', h: 'Aniq energiyalarda yutilish.' },
  },
  // 13
  {
    t: 'num', a: -0.85, u: 'eV', d: 2, tol: 0.02,
    en: { p: 'Find the energy of the n = 4 level of hydrogen (include the sign).', s: ['E₄ = −13.6 / 4²', '= −13.6 / 16', '= -0.85 eV'], e: 'Only 0.85 eV is needed to free an electron from this level.', h: 'Eₙ = −13.6 / n².' },
    uz: { p: 'Vodorodning n = 4 sathi energiyasini toping (ishorasi bilan).', s: ['E₄ = −13.6 / 4²', '= −13.6 / 16', '= -0.85 eV'], e: 'Bu sathdan elektronni ozod qilish uchun atigi 0.85 eV kerak.', h: 'Eₙ = −13.6 / n².' },
  },
  // 14
  {
    t: 'order', d: 1,
    en: { p: 'Put these hydrogen energies in order from highest to lowest.', items: ['A free electron at 0 eV', 'Level n = 3 at −1.51 eV', 'Level n = 2 at −3.40 eV', 'Level n = 1 at −13.6 eV'], e: 'The ground state is the lowest (most negative) energy; levels rise towards zero.', h: 'Zero is the highest.' },
    uz: { p: 'Vodorodning bu energiyalarini eng yuqoridan eng pastga tartiblang.', items: ['0 eV dagi erkin elektron', '−1.51 eV dagi n = 3 sathi', '−3.40 eV dagi n = 2 sathi', '−13.6 eV dagi n = 1 sathi'], e: 'Asosiy holat eng past (eng manfiy) energiya; sathlar nolga qarab koʻtariladi.', h: 'Nol eng yuqori.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student explains spectral lines. Which line is wrong?', lines: ['The electron can only have certain energies', 'Moving down a level gives out a photon', 'The photon’s energy equals the energy of the upper level', 'Each gap gives a line of one wavelength'], e: 'The photon’s energy equals the DIFFERENCE between the two levels, not the energy of either one.', h: 'Think about ΔE.' },
    uz: { p: 'Oʻquvchi spektral chiziqlarni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Elektron faqat maʼlum energiyalarga ega boʻla oladi', 'Pastki sathga tushish foton chiqaradi', 'Foton energiyasi yuqori sath energiyasiga teng', 'Har bir oraliq bitta toʻlqin uzunlikli chiziq beradi'], e: 'Foton energiyasi ikki sath orasidagi FARQQA teng, ulardan birortasining energiyasiga emas.', h: 'ΔE haqida oʻylang.' },
  },
  // 16
  {
    t: 'fill', a: -13.6, u: 'eV', d: 1,
    en: { p: 'Complete the sentence.', sen: 'The ground state of hydrogen is n = 1, with an energy of ___ eV.', e: 'E₁ = −13.6 eV: the lowest and most stable state of the atom.', h: 'Remember the sign.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Vodorodning asosiy holati n = 1 boʻlib, energiyasi ___ eV.', e: 'E₁ = −13.6 eV: atomning eng quyi va eng barqaror holati.', h: 'Ishorani unutmang.' },
  },
  // 17
  {
    t: 'num', a: 12.1, u: 'eV', d: 2, tol: 0.02,
    en: { p: 'What photon energy is emitted when an electron drops from n = 3 (−1.51 eV) to n = 1 (−13.6 eV)?', s: ['ΔE = E₃ − E₁', '= −1.51 − (−13.6)', '≈ 12.1 eV'], e: 'The second line of the Lyman series, further into the ultraviolet.', h: 'Upper minus lower.' },
    uz: { p: 'Elektron n = 3 (−1.51 eV) dan n = 1 (−13.6 eV) ga tushganda qanday foton energiyasi chiqariladi?', s: ['ΔE = E₃ − E₁', '= −1.51 − (−13.6)', '≈ 12.1 eV'], e: 'Layman seriyasining ikkinchi chizigʻi, ultrabinafshada yanada chuqurroq.', h: 'Yuqoridan quyini ayiring.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Helium was discovered in 1868 before it was ever found on Earth. How?', o: ['A bright line in the Sun’s spectrum matched no element then known', 'It was dug up in a mine', 'Balloons floated mysteriously', 'It was extracted from sea water'], e: 'Each element has its own set of lines. A new line meant a new element, named after the Greek word for the Sun, helios.', h: 'A spectral fingerprint.' },
    uz: { p: 'Geliy 1868 yilda Yerda topilishidan oldin kashf etilgan. Qanday qilib?', o: ['Quyosh spektridagi yorqin chiziq oʻsha paytda maʼlum boʻlgan hech bir elementga mos kelmagan', 'U shaxtadan qazib olingan', 'Sharlar sirli ravishda uchib ketgan', 'U dengiz suvidan ajratib olingan'], e: 'Har bir elementning oʻz chiziqlar toʻplami bor. Yangi chiziq yangi elementni bildirgan va u yunoncha Quyosh — helios soʻzidan nom olgan.', h: 'Spektral barmoq izi.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Each element has its own unique pattern of spectral lines, like a fingerprint.', e: 'True. Astronomers use these patterns to find out what distant stars and galaxies are made of.', h: 'Spectral fingerprints.' },
    uz: { p: 'Har bir elementning barmoq izi kabi oʻziga xos spektral chiziqlar manzarasi bor.', e: 'Toʻgʻri. Astronomlar bu manzaralardan uzoq yulduzlar va galaktikalar nimadan iboratligini aniqlashda foydalanadi.', h: 'Spektral barmoq izlari.' },
  },
  // 20
  {
    t: 'num', a: 657, u: 'nm', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: you view a hydrogen discharge tube through a grating with 600 lines per mm. The red line appears at 23.2° in the first order. What is its wavelength? (d sin θ = λ)', s: ['d = 1 / 600 mm = 1.67 × 10⁻⁶ m', 'λ = d sin θ = 1.67 × 10⁻⁶ × sin 23.2°', '≈ 657 nm'], e: 'Within 1 nm of the accepted 656 nm — a direct measurement of an energy gap inside the atom.', h: 'Find d, then λ = d sin θ.' },
    uz: { p: 'Amaliy: vodorod razryad naychasiga har mm da 600 chiziqli panjara orqali qaraysiz. Qizil chiziq birinchi tartibda 23.2° da koʻrinadi. Uning toʻlqin uzunligi qancha? (d sin θ = λ)', s: ['d = 1 / 600 mm = 1.67 × 10⁻⁶ m', 'λ = d sin θ = 1.67 × 10⁻⁶ × sin 23.2°', '≈ 657 nm'], e: 'Qabul qilingan 656 nm dan 1 nm ichida — atom ichidagi energiya oraligʻining bevosita oʻlchovi.', h: 'd ni toping, soʻng λ = d sin θ.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why do you measure the angle of the line on both the left and the right of the centre and take half the total?', o: ['It cancels any error in setting the zero of the angle scale, giving a more accurate angle', 'It lets you see both colours of the line', 'It doubles the wavelength', 'It makes the line brighter'], e: 'If the zero is slightly off, one side reads too high and the other too low by the same amount; averaging removes the error.', h: 'A zero error cancels out.' },
    uz: { p: 'Amaliy: nima uchun chiziq burchagini markazning chap va oʻng tomonida oʻlchab, umumiy qiymatning yarmini olasiz?', o: ['Bu burchak shkalasining nolini oʻrnatishdagi har qanday xatoni yoʻqotib, aniqroq burchak beradi', 'Bu chiziqning ikkala rangini koʻrishga imkon beradi', 'Bu toʻlqin uzunligini ikki baravar oshiradi', 'Bu chiziqni yorqinroq qiladi'], e: 'Agar nol biroz siljigan boʻlsa, bir tomon bir xil miqdorda koʻp, ikkinchisi kam koʻrsatadi; oʻrtachalash xatoni yoʻqotadi.', h: 'Nol xatosi yoʻqoladi.' },
  },
  // 22
  {
    t: 'num', a: 4.57e14, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'What is the frequency of the 656 nm hydrogen line? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ', '= 3.0 × 10⁸ / 656 × 10⁻⁹', '≈ 4.57 × 10¹⁴ Hz'], e: 'Hundreds of millions of millions of oscillations per second.', h: 'f = c / λ.' },
    uz: { p: '656 nm vodorod chizigʻining chastotasi qancha? (c = 3.0 × 10⁸ m/s)', s: ['f = c / λ', '= 3.0 × 10⁸ / 656 × 10⁻⁹', '≈ 4.57 × 10¹⁴ Hz'], e: 'Soniyasiga yuzlab million million tebranish.', h: 'f = c / λ.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a hydrogen discharge tube glow?', o: ['Electrons in the current collide with atoms and excite them; the atoms emit photons as they drop back', 'The hydrogen gas is burning', 'The glass is red hot', 'The gas reflects light from the room'], e: 'Each collision lifts an electron to a higher level; its return produces the line spectrum.', h: 'Collisions excite, falls emit.' },
    uz: { p: 'Nima uchun vodorod razryad naychasi nurlanadi?', o: ['Tokdagi elektronlar atomlar bilan toʻqnashib ularni qoʻzgʻatadi; atomlar qaytganda fotonlar chiqaradi', 'Vodorod gazi yonmoqda', 'Shisha choʻgʻlangan', 'Gaz xonadagi yorugʻlikni qaytaradi'], e: 'Har bir toʻqnashuv elektronni yuqoriroq sathga koʻtaradi; uning qaytishi chiziqli spektr hosil qiladi.', h: 'Toʻqnashuvlar qoʻzgʻatadi, tushishlar nurlantiradi.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A ground-state hydrogen atom absorbs a 12.75 eV photon. Which level does the electron reach?', o: ['The n = 4 level', 'The n = 3 level', 'The n = 2 level', 'The n = 5 level'], e: 'E = −13.6 + 12.75 = −0.85 eV, which is exactly the n = 4 level.', h: 'Add the photon energy to −13.6 eV.' },
    uz: { p: 'Asosiy holatdagi vodorod atomi 12.75 eV fotonni yutadi. Elektron qaysi sathga yetadi?', o: ['n = 4 sathiga', 'n = 3 sathiga', 'n = 2 sathiga', 'n = 5 sathiga'], e: 'E = −13.6 + 12.75 = −0.85 eV, bu aynan n = 4 sathi.', h: 'Foton energiyasini −13.6 eV ga qoʻshing.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Bohr’s simple model predicts the hydrogen spectrum well but fails for atoms with many electrons.', e: 'True. Quantum mechanics replaced Bohr’s neat orbits with clouds of probability, which work for every atom.', h: 'A model with limits.' },
    uz: { p: 'Borning oddiy modeli vodorod spektrini yaxshi bashorat qiladi, lekin koʻp elektronli atomlar uchun ishlamaydi.', e: 'Toʻgʻri. Kvant mexanikasi Borning aniq orbitalarini ehtimollik bulutlari bilan almashtirdi va u har bir atom uchun ishlaydi.', h: 'Chegaralari bor model.' },
  },
  // 26
  {
    t: 'num', a: 122, u: 'nm', d: 2, tol: 0.02,
    en: { p: 'What is the wavelength of the 10.2 eV photon from the n = 2 → n = 1 jump? (hc = 1240 eV nm)', s: ['λ = h c / E', '= 1240 / 10.2', '≈ 122 nm'], e: 'Far shorter than violet light (about 400 nm): this line is in the ultraviolet.', h: 'λ = hc / E.' },
    uz: { p: 'n = 2 → n = 1 oʻtishdagi 10.2 eV fotonning toʻlqin uzunligi qancha? (hc = 1240 eV nm)', s: ['λ = h c / E', '= 1240 / 10.2', '≈ 122 nm'], e: 'Binafsha yorugʻlikdan (taxminan 400 nm) ancha qisqa: bu chiziq ultrabinafsha sohada.', h: 'λ = hc / E.' },
  },
]);

export const aHydrogen: Lesson = {
  id: 'a-hydrogen',
  title: 'The Hydrogen Atom',
  tagline: 'The simplest atom and its fingerprint of light',
  level: 3,
  hook: 'Photos of glowing gas clouds in space are often pink-red. That exact shade — 656 nanometres — comes from one tiny jump of an electron inside a hydrogen atom.',
  teaser: 'Next time: isotopes — atoms of one element with different masses.',
  concepts: [
    { heading: 'Energy levels of hydrogen', body: 'The electron in hydrogen can only have energies **Eₙ = −13.6 eV / n²**, where n = 1, 2, 3… The **ground state** is n = 1 at −13.6 eV. Energies are **negative** because the electron is bound; zero means just free.' },
    { heading: 'Emission lines', body: 'When the electron drops from a higher level to a lower one, it emits a photon of energy **ΔE = E_upper − E_lower**, with **λ = hc / ΔE**. Each gap gives one sharp **spectral line**.' },
    { heading: 'Series of lines', body: 'Jumps down to n = 1 form the ultraviolet **Lyman series**; jumps to n = 2 give the mostly visible **Balmer series** (including red 656 nm); jumps to n = 3 give the infrared **Paschen series**.' },
    { heading: 'Absorption and ionisation', body: 'An atom can **absorb** only photons that exactly match a gap, giving dark absorption lines. Giving 13.6 eV or more to a ground-state electron **ionises** the atom. Spectra let astronomers read what distant stars are made of.' },
  ],
  formulas: [
    {
      name: 'Hydrogen energy levels',
      expr: 'Eₙ = −13.6 eV / n²',
      vars: [
        { sym: 'Eₙ', meaning: 'energy of level n', unit: 'eV' },
        { sym: 'n', meaning: 'level number (1, 2, 3, …)', unit: '—' },
      ],
      note: 'Photon energy ΔE = E_upper − E_lower; λ = hc / ΔE with hc ≈ 1240 eV nm. 1 eV = 1.6 × 10⁻¹⁹ J.',
    },
  ],
  visual: { kind: 'energy-levels', caption: 'The energy levels of hydrogen crowd together towards zero. Pick an upper and a lower level: the gap sets the photon’s energy and colour.' },
  worked: {
    title: 'The red line of hydrogen',
    steps: ['E₃ = −13.6 / 9 ≈ −1.51 eV, E₂ = −13.6 / 4 = −3.40 eV', 'ΔE = −1.51 − (−3.40) = 1.89 eV', 'λ = hc / ΔE = 1240 / 1.89', 'λ ≈ 656 nm: red light'],
  },
  objectives: ['Use Eₙ = −13.6 eV / n² to find the energy levels of hydrogen', 'Calculate the energy and wavelength of photons from level jumps', 'Explain emission and absorption spectra, the line series and ionisation'],
  realWorld: 'By measuring how far hydrogen lines are shifted in the light of distant galaxies, astronomers discovered that the universe is expanding.',
  questions: hydQs.questions,
  review: ['Eₙ = −13.6 eV / n²; ground state −13.6 eV.', 'Photon energy = difference between levels; λ = hc / ΔE.', 'Lyman (to n = 1, UV), Balmer (to n = 2, visible), Paschen (to n = 3, IR).', 'Only exact gaps are absorbed; 13.6 eV ionises from the ground state.'],
};

export const aHydrogenUz: LessonPack = {
  c: [
    ['Vodorodning energiya sathlari', 'Vodoroddagi elektron faqat **Eₙ = −13.6 eV / n²** energiyalarga ega boʻla oladi, bu yerda n = 1, 2, 3… **Asosiy holat** — −13.6 eV dagi n = 1. Energiyalar **manfiy**, chunki elektron bogʻlangan; nol esa endigina ozod degani.'],
    ['Nurlanish chiziqlari', 'Elektron yuqoriroq sathdan quyiroq sathga tushganda **ΔE = E_yuqori − E_quyi** energiyali foton chiqaradi, bunda **λ = hc / ΔE**. Har bir oraliq bitta aniq **spektral chiziq** beradi.'],
    ['Chiziqlar seriyalari', 'n = 1 ga tushishlar ultrabinafsha **Layman seriyasini** hosil qiladi; n = 2 ga oʻtishlar asosan koʻrinadigan **Balmer seriyasini** beradi (qizil 656 nm ham shu yerda); n = 3 ga oʻtishlar infraqizil **Pashen seriyasini** beradi.'],
    ['Yutilish va ionlanish', 'Atom faqat oraliqqa aynan mos keladigan fotonlarni **yuta oladi**, bu qora yutilish chiziqlarini beradi. Asosiy holatdagi elektronga 13.6 eV yoki undan koʻp berish atomni **ionlaydi**. Spektrlar astronomlarga uzoq yulduzlar nimadan iboratligini oʻqish imkonini beradi.'],
  ],
  f: [{ n: 'Vodorod energiya sathlari', v: ['n-sath energiyasi', 'sath raqami (1, 2, 3, …)'], note: 'Foton energiyasi ΔE = E_yuqori − E_quyi; λ = hc / ΔE, bunda hc ≈ 1240 eV nm. 1 eV = 1.6 × 10⁻¹⁹ J.' }],
  cap: 'Vodorodning energiya sathlari nolga qarab zichlashadi. Yuqori va quyi sathni tanlang: oraliq foton energiyasi va rangini belgilaydi.',
  w: { t: 'Vodorodning qizil chizigʻi', s: ['E₃ = −13.6 / 9 ≈ −1.51 eV, E₂ = −13.6 / 4 = −3.40 eV', 'ΔE = −1.51 − (−3.40) = 1.89 eV', 'λ = hc / ΔE = 1240 / 1.89', 'λ ≈ 656 nm: qizil yorugʻlik'] },
  obj: ['Vodorodning energiya sathlarini topish uchun Eₙ = −13.6 eV / n² dan foydalanish', 'Sathlar orasidagi oʻtishlardan fotonlar energiyasi va toʻlqin uzunligini hisoblash', 'Nurlanish va yutilish spektrlari, chiziqlar seriyalari va ionlanishni tushuntirish'],
  rw: 'Astronomlar uzoq galaktikalar yorugʻligida vodorod chiziqlari qanchalik siljiganini oʻlchab, koinot kengayayotganini kashf etdi.',
  r: ['Eₙ = −13.6 eV / n²; asosiy holat −13.6 eV.', 'Foton energiyasi = sathlar farqi; λ = hc / ΔE.', 'Layman (n = 1 ga, UB), Balmer (n = 2 ga, koʻrinadigan), Pashen (n = 3 ga, IQ).', 'Faqat aniq oraliqlar yutiladi; asosiy holatdan 13.6 eV ionlaydi.'],
  hk: 'Koinotdagi nurlanayotgan gaz bulutlarining suratlari koʻpincha pushti-qizil boʻladi. Aynan shu rang — 656 nanometr — vodorod atomi ichidagi elektronning bitta kichik sakrashidan keladi.',
  tz: 'Keyingi safar: izotoplar — bir elementning turli massali atomlari.',
  q: hydQs.uz,
};

export const NEW_ADV_4 = [
  { unitId: 'advanced-u3', lesson: aXrays, uz: aXraysUz, title: 'Rentgen nurlari', tagline: 'Yuqori energiyali fotonlar bilan teri orqali koʻrish', prediction: { en: 'If a doctor turns up the voltage on an X-ray tube, do you think the X-rays get more penetrating, less penetrating, or stay the same?', uz: 'Agar shifokor rentgen naychasidagi kuchlanishni oshirsa, sizningcha, rentgen nurlari oʻtuvchanroq boʻladimi, kamroq oʻtuvchan boʻladimi yoki oʻzgarmaydimi?' } },
  { unitId: 'advanced-u3', lesson: aLasers, uz: aLasersUz, title: 'Lazerlar', tagline: 'Har bir toʻlqini bir maromda yuradigan yorugʻlik', prediction: { en: 'Do you think a tiny 5 mW laser pointer or a 60 W light bulb is more dangerous to look into? Why?', uz: 'Sizningcha, kichkina 5 mW lazer koʻrsatkichga qarash xavfliroqmi yoki 60 W lampochkagami? Nima uchun?' } },
  { unitId: 'advanced-u3', lesson: aHydrogen, uz: aHydrogenUz, title: 'Vodorod atomi', tagline: 'Eng oddiy atom va uning yorugʻlik barmoq izi', prediction: { en: 'Heated hydrogen gas glows. Do you think it gives out every colour, like a rainbow, or only a few exact colours?', uz: 'Qizdirilgan vodorod gazi nurlanadi. Sizningcha, u kamalak kabi barcha ranglarni chiqaradimi yoki faqat bir nechta aniq ranglarnimi?' } },
];
