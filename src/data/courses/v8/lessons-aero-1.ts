import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Aerospace batch 1 (unit “Flight”): the standard atmosphere, aerofoils, stalling and load factor. */

// ─────────────────────────────── The Standard Atmosphere ───────────────────────────────

const isaQs = bank('x-standard-atmosphere', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the International Standard Atmosphere (ISA)?', o: ['An agreed model of how temperature, pressure and density change with height, used to design and calibrate aircraft instruments', 'A daily weather forecast for pilots', 'The actual air measured above an airport today', 'A rule about how high aircraft may fly'], e: 'Real air varies from day to day; the ISA gives everyone the same reference so performance figures and altimeters can be compared.', h: 'A standard reference, not real weather.' },
    uz: { p: 'Xalqaro standart atmosfera (XSA) nima?', o: ['Balandlik bilan harorat, bosim va zichlik qanday oʻzgarishining kelishilgan modeli, u samolyot asboblarini loyihalash va kalibrlashda ishlatiladi', 'Uchuvchilar uchun kundalik ob-havo bashorati', 'Bugun aeroport ustida oʻlchangan haqiqiy havo', 'Samolyotlar qanchalik baland ucha olishi haqidagi qoida'], e: 'Haqiqiy havo kundan-kunga oʻzgaradi; XSA hammaga bir xil tayanch beradi, shunda ishlash koʻrsatkichlari va altimetrlarni solishtirish mumkin.', h: 'Haqiqiy ob-havo emas, standart tayanch.' },
  },
  // 2
  {
    t: 'num', a: 1.226, u: 'kg/m³', d: 2, tol: 0.02,
    en: { p: 'ISA sea-level air has p = 101 325 Pa and T = 288 K. Find its density. (ρ = p / (R T), R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 101 325 / (287 × 288)', '≈ 1.23 kg/m³'], e: 'The standard sea-level density, 1.225 kg/m³, appears in almost every lift and drag calculation.', h: 'Use the gas law for air.' },
    uz: { p: 'XSA dengiz sathi havosida p = 101 325 Pa va T = 288 K. Uning zichligini toping. (ρ = p / (R T), R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 101 325 / (287 × 288)', '≈ 1.23 kg/m³'], e: 'Standart dengiz sathi zichligi 1.225 kg/m³ deyarli har bir koʻtarish va qarshilik kuchi hisobida uchraydi.', h: 'Havo uchun gaz qonunidan foydalaning.' },
  },
  // 3
  {
    t: 'num', a: -4.5, u: '°C', d: 2,
    en: { p: 'In the ISA, sea level is at 15 °C and the temperature falls by 6.5 °C per km in the troposphere. What is the temperature at 3 km?', s: ['T = 15 − 6.5 × 3', '= 15 − 19.5', '= -4.5 °C'], e: 'Already below freezing at 3 km — which is why mountain tops are snowy even in summer.', h: 'Subtract 6.5 °C for each km.' },
    uz: { p: 'XSA da dengiz sathida 15 °C, troposferada esa harorat har km da 6.5 °C ga kamayadi. 3 km da harorat qancha?', s: ['T = 15 − 6.5 × 3', '= 15 − 19.5', '= -4.5 °C'], e: '3 km da allaqachon muzlash nuqtasidan past — shuning uchun togʻ choʻqqilari yozda ham qorli.', h: 'Har km uchun 6.5 °C ayiring.' },
  },
  // 4
  {
    t: 'num', a: -56.5, u: '°C', d: 2,
    en: { p: 'Using the same rule, what is the ISA temperature at the tropopause, 11 km up?', s: ['T = 15 − 6.5 × 11', '= 15 − 71.5', '= -56.5 °C'], e: 'Above 11 km the temperature stays at −56.5 °C for the next 9 km.', h: '6.5 × 11 first.' },
    uz: { p: 'Xuddi shu qoidaga koʻra, 11 km balandlikdagi tropopauzada XSA harorati qancha?', s: ['T = 15 − 6.5 × 11', '= 15 − 71.5', '= -56.5 °C'], e: '11 km dan yuqorida harorat keyingi 9 km davomida −56.5 °C da qoladi.', h: 'Avval 6.5 × 11 ni hisoblang.' },
  },
  // 5
  {
    t: 'num', a: 216.5, u: 'K', d: 1,
    en: { p: 'Convert −56.5 °C into kelvin.', s: ['T(K) = T(°C) + 273', '= −56.5 + 273', '= 216.5 K'], e: 'Gas-law calculations always use kelvin.', h: 'Add 273.' },
    uz: { p: '−56.5 °C ni kelvinga aylantiring.', s: ['T(K) = T(°C) + 273', '= −56.5 + 273', '= 216.5 K'], e: 'Gaz qonuni hisoblarida doimo kelvin ishlatiladi.', h: '273 ni qoʻshing.' },
  },
  // 6
  {
    t: 'num', a: 0.364, u: 'kg/m³', d: 2, tol: 0.02,
    en: { p: 'At 11 km the ISA pressure is 22 600 Pa and the temperature 216.5 K. What is the air density? (R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 22 600 / (287 × 216.5)', '≈ 0.364 kg/m³'], e: 'Less than a third of the sea-level density, even though the air is much colder.', h: 'Same formula, new values.' },
    uz: { p: '11 km da XSA bosimi 22 600 Pa, harorati 216.5 K. Havo zichligi qancha? (R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 22 600 / (287 × 216.5)', '≈ 0.364 kg/m³'], e: 'Havo ancha sovuq boʻlsa ham, dengiz sathi zichligining uchdan biridan kam.', h: 'Xuddi shu formula, yangi qiymatlar.' },
  },
  // 7
  {
    t: 'num', a: 29.7, u: '%', d: 2, tol: 0.02,
    en: { p: 'What percentage of the sea-level density (1.225 kg/m³) is the density at 11 km (0.364 kg/m³)?', s: ['fraction = 0.364 / 1.225', '≈ 0.297', '≈ 29.7%'], e: 'Thin air means less drag at cruise — but also less lift, so the aircraft must fly faster.', h: 'Divide and convert to a percentage.' },
    uz: { p: '11 km dagi zichlik (0.364 kg/m³) dengiz sathi zichligining (1.225 kg/m³) necha foizini tashkil qiladi?', s: ['ulush = 0.364 / 1.225', '≈ 0.297', '≈ 29.7%'], e: 'Siyrak havo parvozda kamroq qarshilikni bildiradi — lekin koʻtarish kuchi ham kamroq, shuning uchun samolyot tezroq uchishi kerak.', h: 'Boʻling va foizga aylantiring.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do airliners cruise at around 11 km?', o: ['The thin air gives less drag, so less fuel is burned per kilometre, and jet engines work efficiently there', 'They are closer to the Sun’s warmth', 'Gravity is much stronger there', 'There is no air at all at that height'], e: 'The air is thin enough to cut drag a lot but still dense enough for the wings and engines to work.', h: 'A balance between drag and lift.' },
    uz: { p: 'Nima uchun avialaynerlar taxminan 11 km balandlikda parvoz qiladi?', o: ['Siyrak havo kamroq qarshilik beradi, shuning uchun har kilometrga kamroq yoqilgʻi sarflanadi va reaktiv dvigatellar u yerda samarali ishlaydi', 'Ular Quyosh issiqligiga yaqinroq', 'U yerda gravitatsiya ancha kuchli', 'U balandlikda umuman havo yoʻq'], e: 'Havo qarshilikni ancha kamaytiradigan darajada siyrak, lekin qanotlar va dvigatellar ishlashi uchun hali yetarlicha zich.', h: 'Qarshilik va koʻtarish kuchi orasidagi muvozanat.' },
  },
  // 9
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In the troposphere, the lowest layer of the atmosphere, the temperature falls as you climb.', e: 'True. The ground warms the air from below, so the air gets colder with height up to the tropopause.', h: 'Mountains are colder at the top.' },
    uz: { p: 'Atmosferaning eng quyi qatlami troposferada koʻtarilgan sari harorat pasayadi.', e: 'Toʻgʻri. Yer havoni pastdan isitadi, shuning uchun havo tropopauzagacha balandlik bilan sovib boradi.', h: 'Togʻlar choʻqqisida sovuqroq.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each layer of the atmosphere with its description.', pairs: [['Troposphere', 'the lowest layer, where weather happens'], ['Tropopause', 'the boundary near 11 km where temperature stops falling'], ['Stratosphere', 'the layer above, containing the ozone layer'], ['Mesosphere', 'the higher layer where most meteors burn up']], e: 'Airliners cruise near the tropopause, just above most weather.', h: 'Weather, boundary, ozone, meteors.' },
    uz: { p: 'Atmosferaning har bir qatlamini uning tavsifi bilan moslang.', pairs: [['Troposfera', 'ob-havo hodisalari sodir boʻladigan eng quyi qatlam'], ['Tropopauza', 'harorat pasayishdan toʻxtaydigan 11 km atrofidagi chegara'], ['Stratosfera', 'ozon qatlami joylashgan yuqoriroq qatlam'], ['Mezosfera', 'meteorlarning koʻpi yonib ketadigan yanada yuqori qatlam']], e: 'Avialaynerlar ob-havo hodisalarining koʻpidan biroz yuqorida, tropopauza yaqinida uchadi.', h: 'Ob-havo, chegara, ozon, meteorlar.' },
  },
  // 11
  {
    t: 'order', d: 1,
    en: { p: 'Put these from the lowest altitude to the highest.', items: ['A beach at sea level', 'The top of Everest (8.8 km)', 'An airliner at cruise (11 km)', 'Concorde at cruise (18 km)'], e: 'Concorde flew in the stratosphere, where the air is about a tenth as dense as at sea level.', h: 'Compare the heights in km.' },
    uz: { p: 'Bularni eng past balandlikdan eng yuqorisigacha tartiblang.', items: ['Dengiz sathidagi sohil', 'Everest choʻqqisi (8.8 km)', 'Parvozdagi avialayner (11 km)', 'Parvozdagi Konkord (18 km)'], e: 'Konkord stratosferada uchgan, u yerda havo dengiz sathidagidan taxminan oʻn baravar siyrak.', h: 'Balandliklarni km da solishtiring.' },
  },
  // 12
  {
    t: 'num', a: 1.83, u: '', d: 3, tol: 0.02,
    en: { p: 'To make the same lift at 11 km (ρ = 0.364 kg/m³) as at sea level (ρ = 1.225 kg/m³), by what factor must the true airspeed increase? (L = ½ρv²SC_L)', s: ['ρ₁ v₁² = ρ₂ v₂², so v₂ / v₁ = √(ρ₁ / ρ₂)', '= √(1.225 / 0.364)', '≈ 1.83'], e: 'An airliner that lifts off at about 75 m/s cruises at about 250 m/s partly for this reason.', h: 'Lift depends on ρv².' },
    uz: { p: '11 km da (ρ = 0.364 kg/m³) dengiz sathidagi (ρ = 1.225 kg/m³) kabi koʻtarish kuchi hosil qilish uchun haqiqiy havo tezligi necha baravar oshishi kerak? (L = ½ρv²SC_L)', s: ['ρ₁ v₁² = ρ₂ v₂², demak v₂ / v₁ = √(ρ₁ / ρ₂)', '= √(1.225 / 0.364)', '≈ 1.83'], e: 'Taxminan 75 m/s da havoga koʻtariladigan avialayner qisman shu sababli taxminan 250 m/s da parvoz qiladi.', h: 'Koʻtarish kuchi ρv² ga bogʻliq.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do “hot and high” airports, such as some in the mountains, need extra-long runways?', o: ['Hot air and high altitude both lower the air density, reducing both lift and engine thrust', 'The air there is thicker and slows aircraft down', 'Gravity is much weaker in the mountains', 'Aircraft carry more passengers there'], e: 'With thinner air the aircraft must reach a higher true airspeed before it can lift off, and its engines push less hard.', h: 'Think about density.' },
    uz: { p: 'Nima uchun baʼzi togʻ aeroportlari kabi “issiq va baland” aeroportlarga juda uzun uchish-qoʻnish yoʻlaklari kerak?', o: ['Issiq havo ham, katta balandlik ham havo zichligini kamaytiradi, bu koʻtarish kuchini ham, dvigatel tortish kuchini ham kamaytiradi', 'U yerda havo zichroq va samolyotlarni sekinlashtiradi', 'Togʻlarda gravitatsiya ancha kuchsiz', 'U yerda samolyotlar koʻproq yoʻlovchi tashiydi'], e: 'Siyrakroq havoda samolyot havoga koʻtarilishidan oldin yuqoriroq haqiqiy tezlikka yetishi kerak, dvigatellari esa kuchsizroq itaradi.', h: 'Zichlik haqida oʻylang.' },
  },
  // 14
  {
    t: 'num', a: 1.128, u: 'kg/m³', d: 2, tol: 0.02,
    en: { p: 'On a 40 °C day (313 K) at sea-level pressure (101 325 Pa), what is the air density? (R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 101 325 / (287 × 313)', '≈ 1.13 kg/m³'], e: 'About 8% less dense than on a standard day, so take-off performance is noticeably worse.', h: 'Use T in kelvin.' },
    uz: { p: '40 °C (313 K) li kunda dengiz sathi bosimida (101 325 Pa) havo zichligi qancha? (R = 287 J/(kg K))', s: ['ρ = p / (R T)', '= 101 325 / (287 × 313)', '≈ 1.13 kg/m³'], e: 'Standart kunga qaraganda taxminan 8% siyrakroq, shuning uchun havoga koʻtarilish koʻrsatkichlari sezilarli yomonlashadi.', h: 'T ni kelvinda oling.' },
  },
  // 15
  {
    t: 'spot', a: 2, d: 1,
    en: { p: 'A student describes the lower atmosphere. Which line is wrong?', lines: ['Air pressure falls as you climb', 'Air density falls as you climb', 'Temperature always rises as you climb', 'The ISA gives standard values at each height'], e: 'In the troposphere the temperature FALLS with height, by about 6.5 °C per km.', h: 'Think of a snowy mountain top.' },
    uz: { p: 'Oʻquvchi quyi atmosferani tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Koʻtarilgan sari havo bosimi kamayadi', 'Koʻtarilgan sari havo zichligi kamayadi', 'Koʻtarilgan sari harorat doimo ortadi', 'XSA har bir balandlik uchun standart qiymatlar beradi'], e: 'Troposferada harorat balandlik bilan har km da taxminan 6.5 °C ga PASAYADI.', h: 'Qorli togʻ choʻqqisini eslang.' },
  },
  // 16
  {
    t: 'fill', a: 6.5, u: '°C', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In the ISA, the temperature falls by ___ °C for every kilometre of height in the troposphere.', e: 'This is the standard lapse rate, used up to the tropopause at 11 km.', h: 'The standard lapse rate.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'XSA da troposferada har kilometr balandlikda harorat ___ °C ga pasayadi.', e: 'Bu standart vertikal gradient boʻlib, 11 km dagi tropopauzagacha qoʻllanadi.', h: 'Standart vertikal gradient.' },
  },
  // 17
  {
    t: 'num', a: 50, u: 'm', d: 2,
    en: { p: 'Near the ground, air pressure falls by about 12 Pa for each metre of height. An altimeter senses a pressure drop of 600 Pa. How much height has the aircraft gained?', s: ['h = Δp / (Δp per metre)', '= 600 / 12', '= 50 m'], e: 'A pressure altimeter is really a sensitive barometer with a height scale.', h: 'Divide the pressure drop by 12.' },
    uz: { p: 'Yer yaqinida havo bosimi har metr balandlikda taxminan 12 Pa ga kamayadi. Altimetr 600 Pa bosim pasayishini sezadi. Samolyot qancha balandlikka koʻtarilgan?', s: ['h = Δp / (metrga Δp)', '= 600 / 12', '= 50 m'], e: 'Bosimli altimetr aslida balandlik shkalasiga ega sezgir barometr.', h: 'Bosim pasayishini 12 ga boʻling.' },
  },
  // 18
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Air at 8 km still contains about 21% oxygen, but each breath holds far fewer oxygen molecules than at sea level.', e: 'True. The proportion is the same; the density is lower. Climbers without oxygen tanks struggle for exactly this reason.', h: 'Same mix, thinner air.' },
    uz: { p: '8 km dagi havoda hali ham taxminan 21% kislorod bor, lekin har bir nafasda dengiz sathidagidan ancha kam kislorod molekulasi boʻladi.', e: 'Toʻgʻri. Ulush bir xil; zichlik esa past. Kislorod ballonisiz alpinistlar aynan shu sababli qiynaladi.', h: 'Aralashma bir xil, havo siyrakroq.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Airliner cabins are usually pressurised to match about 2400 m altitude, not sea level. Why?', o: ['It balances passenger comfort against the stress that a larger pressure difference puts on the fuselage', 'Sea-level pressure would be bad for the engines', 'It makes the aircraft lighter by removing air', 'Passengers breathe better at 2400 m'], e: 'At cruise the outside pressure is about 23 kPa; keeping the cabin at sea level would mean a much larger push outwards on every panel.', h: 'Think about the pressure difference across the hull.' },
    uz: { p: 'Avialayner salonlari odatda dengiz sathiga emas, taxminan 2400 m balandlikka mos bosimda saqlanadi. Nima uchun?', o: ['Bu yoʻlovchilar qulayligi bilan kattaroq bosim farqi fyuzelyajga beradigan zoʻriqish orasida muvozanat saqlaydi', 'Dengiz sathi bosimi dvigatellar uchun yomon boʻlardi', 'Bu havoni chiqarib, samolyotni yengillashtiradi', 'Yoʻlovchilar 2400 m da yaxshiroq nafas oladi'], e: 'Parvozda tashqi bosim taxminan 23 kPa; salonni dengiz sathi bosimida saqlash har bir panelga ancha kuchliroq tashqi bosimni bildirardi.', h: 'Korpus orqali bosim farqi haqida oʻylang.' },
  },
  // 20
  {
    t: 'num', a: 1.2, u: 'kg/m³', d: 2, practical: true,
    en: { p: 'Practical: a 1.00 L flask is weighed full of air, then again after a pump has removed the air. The difference is 1.20 g. What is the density of the air?', s: ['V = 1.00 L = 1.00 × 10⁻³ m³, m = 1.20 × 10⁻³ kg', 'ρ = m / V = 1.20 × 10⁻³ / 1.00 × 10⁻³', '= 1.2 kg/m³'], e: 'Close to the ISA sea-level value; a warm or high-altitude room would give a smaller result.', h: 'ρ = m / V, in SI units.' },
    uz: { p: 'Amaliy: 1.00 L kolba havo bilan toʻla holda, soʻng nasos havoni soʻrib olgandan keyin yana tortiladi. Farq 1.20 g. Havoning zichligi qancha?', s: ['V = 1.00 L = 1.00 × 10⁻³ m³, m = 1.20 × 10⁻³ kg', 'ρ = m / V = 1.20 × 10⁻³ / 1.00 × 10⁻³', '= 1.2 kg/m³'], e: 'XSA dengiz sathi qiymatiga yaqin; issiq yoki baland joydagi xona kichikroq natija berardi.', h: 'SI birliklarida ρ = m / V.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: why should you record the room temperature and pressure when you measure the density of air?', o: ['Density depends on both, so you need them to compare your result with the ISA value', 'They are needed to calibrate the balance', 'Recording them warms the air', 'They have no effect on air density'], e: 'With p and T you can calculate the expected density from ρ = p / (RT) and see how close your measurement is.', h: 'ρ = p / (RT).' },
    uz: { p: 'Amaliy: havo zichligini oʻlchaganda nima uchun xona harorati va bosimini yozib olish kerak?', o: ['Zichlik ikkalasiga bogʻliq, shuning uchun natijangizni XSA qiymati bilan solishtirish uchun ular kerak', 'Ular tarozini kalibrlash uchun kerak', 'Ularni yozib olish havoni isitadi', 'Ular havo zichligiga taʼsir qilmaydi'], e: 'p va T boʻlsa, ρ = p / (RT) dan kutilgan zichlikni hisoblab, oʻlchovingiz qanchalik yaqinligini koʻrishingiz mumkin.', h: 'ρ = p / (RT).' },
  },
  // 22
  {
    t: 'num', a: 22.3, u: '%', d: 2, tol: 0.02,
    en: { p: 'The ISA pressure at 11 km is 22.6 kPa, and at sea level 101.3 kPa. What percentage of sea-level pressure is left at 11 km?', s: ['fraction = 22.6 / 101.3', '≈ 0.223', '≈ 22.3%'], e: 'Over three quarters of the atmosphere’s mass lies below a cruising airliner.', h: 'Divide the two pressures.' },
    uz: { p: '11 km dagi XSA bosimi 22.6 kPa, dengiz sathida esa 101.3 kPa. 11 km da dengiz sathi bosimining necha foizi qoladi?', s: ['ulush = 22.6 / 101.3', '≈ 0.223', '≈ 22.3%'], e: 'Atmosfera massasining toʻrtdan uch qismidan koʻprogʻi parvozdagi avialayner ostida joylashgan.', h: 'Ikki bosimni boʻling.' },
  },
  // 23
  {
    t: 'num', a: 6125, u: 'Pa', d: 2,
    en: { p: 'The dynamic pressure of the airflow is q = ½ρv². Find q at sea level (ρ = 1.225 kg/m³) at 100 m/s.', s: ['q = ½ ρ v²', '= 0.5 × 1.225 × 100²', '= 6125 Pa'], e: 'Lift and drag are both proportional to the dynamic pressure.', h: 'Square the speed.' },
    uz: { p: 'Havo oqimining dinamik bosimi q = ½ρv². Dengiz sathida (ρ = 1.225 kg/m³) 100 m/s da q ni toping.', s: ['q = ½ ρ v²', '= 0.5 × 1.225 × 100²', '= 6125 Pa'], e: 'Koʻtarish kuchi ham, qarshilik kuchi ham dinamik bosimga proporsional.', h: 'Tezlikni kvadratga oshiring.' },
  },
  // 24
  {
    t: 'num', a: 11375, u: 'Pa', d: 2, tol: 0.02,
    en: { p: 'An airliner cruises at 250 m/s at 11 km (ρ = 0.364 kg/m³). What is the dynamic pressure?', s: ['q = ½ ρ v²', '= 0.5 × 0.364 × 250²', '≈ 11 375 Pa'], e: 'Flying faster in thinner air gives a dynamic pressure similar to that of a much slower flight near the ground.', h: 'q = ½ρv².' },
    uz: { p: 'Avialayner 11 km da (ρ = 0.364 kg/m³) 250 m/s tezlikda uchadi. Dinamik bosim qancha?', s: ['q = ½ ρ v²', '= 0.5 × 0.364 × 250²', '≈ 11 375 Pa'], e: 'Siyrakroq havoda tezroq uchish yer yaqinidagi ancha sekin parvozga oʻxshash dinamik bosim beradi.', h: 'q = ½ρv².' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Before landing, why does a pilot set the altimeter to the local sea-level pressure reported by the airport?', o: ['So that the altimeter reads the true height above sea level despite today’s weather', 'To make the altimeter read zero at all times', 'To match the cabin pressure', 'To measure the outside temperature'], e: 'The altimeter assumes ISA conditions; adjusting it for the real pressure removes errors that could be tens of metres.', h: 'Real air is not ISA air.' },
    uz: { p: 'Qoʻnishdan oldin nima uchun uchuvchi altimetrni aeroport xabar qilgan mahalliy dengiz sathi bosimiga sozlaydi?', o: ['Bugungi ob-havoga qaramay altimetr dengiz sathidan haqiqiy balandlikni koʻrsatishi uchun', 'Altimetr doimo nol koʻrsatishi uchun', 'Salon bosimiga moslash uchun', 'Tashqi haroratni oʻlchash uchun'], e: 'Altimetr XSA sharoitlarini nazarda tutadi; uni haqiqiy bosimga sozlash oʻnlab metrga yetishi mumkin boʻlgan xatolarni yoʻqotadi.', h: 'Haqiqiy havo XSA havosi emas.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The ISA describes the actual weather above an airport on any given day.', e: 'False. It is an average reference. On a real day the temperature and pressure can differ a lot, and pilots correct for this.', h: 'A model, not a measurement.' },
    uz: { p: 'XSA har qanday kunda aeroport ustidagi haqiqiy ob-havoni tasvirlaydi.', e: 'Notoʻgʻri. U oʻrtacha tayanch. Haqiqiy kunda harorat va bosim ancha farq qilishi mumkin va uchuvchilar buni tuzatadi.', h: 'Oʻlchov emas, model.' },
  },
]);

export const xStandardAtmosphere: Lesson = {
  id: 'x-standard-atmosphere',
  title: 'The Standard Atmosphere',
  tagline: 'How the air changes as you climb',
  level: 2,
  hook: 'Outside a cruising airliner the air is −56 °C and so thin that you would pass out in under a minute. Yet the same aircraft took off from a runway where people were sunbathing.',
  teaser: 'Next time: the curved shape of a wing, and how it turns air into lift.',
  concepts: [
    { heading: 'Air thins with height', body: 'As you climb, there is less air above you, so **pressure** and **density** both fall. At 11 km the air is less than a third as dense as at sea level. The gas law for air gives **ρ = p / (R T)**, with R = 287 J/(kg K).' },
    { heading: 'The standard atmosphere', body: 'The **ISA** is an agreed model: at sea level **15 °C, 101 325 Pa, 1.225 kg/m³**, with temperature falling **6.5 °C per km** up to the **tropopause** at 11 km, where it settles at −56.5 °C.' },
    { heading: 'Why it matters for flight', body: 'Lift, drag and engine thrust all depend on air density. In thin air an aircraft must fly **faster** for the same lift, but it meets less drag. Hot days and high airfields reduce density and lengthen the take-off run.' },
    { heading: 'Instruments and cabins', body: 'Altimeters are barometers calibrated to the ISA, so pilots correct them for the day’s pressure. Cabins are **pressurised** to about 2400 m to keep passengers comfortable without overstressing the fuselage.' },
  ],
  formulas: [
    {
      name: 'Density of air',
      expr: 'ρ = p / (R T)',
      vars: [
        { sym: 'ρ', meaning: 'air density', unit: 'kg/m³' },
        { sym: 'p', meaning: 'air pressure', unit: 'Pa' },
        { sym: 'R', meaning: 'gas constant for air, 287', unit: 'J/(kg K)' },
        { sym: 'T', meaning: 'absolute temperature', unit: 'K' },
      ],
      note: 'ISA sea level: 15 °C, 101 325 Pa, 1.225 kg/m³; temperature falls 6.5 °C per km up to 11 km (−56.5 °C).',
    },
  ],
  visual: { kind: 'gas-particles', caption: 'Fewer molecules in each cubic metre means lower density. Higher up, the molecules are spread further apart and the pressure they exert is lower.' },
  worked: {
    title: 'The air at cruising height',
    steps: ['At 11 km: T = 15 − 6.5 × 11 = −56.5 °C = 216.5 K', 'ISA pressure there is 22 600 Pa', 'ρ = p / (RT) = 22 600 / (287 × 216.5)', 'ρ ≈ 0.364 kg/m³, about 30% of the sea-level value'],
  },
  objectives: ['Describe how pressure, density and temperature change with height', 'Use ρ = p / (RT) and the ISA lapse rate', 'Explain how air density affects lift, drag, take-off and instruments'],
  realWorld: 'On very hot days, airports such as those in desert cities sometimes delay departures or offload cargo, because the thin air means the aircraft cannot safely take off fully loaded.',
  questions: isaQs.questions,
  review: ['Pressure and density fall with height.', 'ISA: 15 °C, 101 325 Pa, 1.225 kg/m³ at sea level; −6.5 °C per km to 11 km.', 'ρ = p / (RT), with T in kelvin.', 'Lower density: less lift and drag, longer take-off runs.'],
};

export const xStandardAtmosphereUz: LessonPack = {
  c: [
    ['Havo balandlik bilan siyraklashadi', 'Koʻtarilgan sari ustingizda havo kamayadi, shuning uchun **bosim** ham, **zichlik** ham kamayadi. 11 km da havo dengiz sathidagidan uch baravardan koʻproq siyrak. Havo uchun gaz qonuni **ρ = p / (R T)** ni beradi, bunda R = 287 J/(kg K).'],
    ['Standart atmosfera', '**XSA** — kelishilgan model: dengiz sathida **15 °C, 101 325 Pa, 1.225 kg/m³**, harorat 11 km dagi **tropopauzagacha** **har km da 6.5 °C** ga pasayadi va u yerda −56.5 °C da barqarorlashadi.'],
    ['Parvoz uchun ahamiyati', 'Koʻtarish kuchi, qarshilik va dvigatel tortish kuchi havo zichligiga bogʻliq. Siyrak havoda bir xil koʻtarish kuchi uchun samolyot **tezroq** uchishi kerak, lekin kamroq qarshilikka uchraydi. Issiq kunlar va baland aerodromlar zichlikni kamaytirib, havoga koʻtarilish masofasini uzaytiradi.'],
    ['Asboblar va salonlar', 'Altimetrlar XSA ga kalibrlangan barometrlar, shuning uchun uchuvchilar ularni kunlik bosimga tuzatadi. Salonlar yoʻlovchilar qulayligi va fyuzelyajni ortiqcha zoʻriqtirmaslik uchun taxminan 2400 m ga mos **bosimda** saqlanadi.'],
  ],
  f: [{ n: 'Havo zichligi', v: ['havo zichligi', 'havo bosimi', 'havo uchun gaz doimiysi, 287', 'absolyut harorat'], note: 'XSA dengiz sathi: 15 °C, 101 325 Pa, 1.225 kg/m³; harorat 11 km gacha har km da 6.5 °C ga pasayadi (−56.5 °C).' }],
  cap: 'Har bir kub metrda molekulalar kamroq boʻlsa, zichlik past boʻladi. Yuqoriroqda molekulalar bir-biridan uzoqroq va ular hosil qiladigan bosim pastroq.',
  w: { t: 'Parvoz balandligidagi havo', s: ['11 km da: T = 15 − 6.5 × 11 = −56.5 °C = 216.5 K', 'U yerda XSA bosimi 22 600 Pa', 'ρ = p / (RT) = 22 600 / (287 × 216.5)', 'ρ ≈ 0.364 kg/m³, dengiz sathi qiymatining taxminan 30% i'] },
  obj: ['Bosim, zichlik va harorat balandlik bilan qanday oʻzgarishini tasvirlash', 'ρ = p / (RT) va XSA vertikal gradientidan foydalanish', 'Havo zichligi koʻtarish kuchi, qarshilik, havoga koʻtarilish va asboblarga qanday taʼsir qilishini tushuntirish'],
  rw: 'Juda issiq kunlarda choʻl shaharlaridagi kabi aeroportlar baʼzan reyslarni kechiktiradi yoki yukni kamaytiradi, chunki siyrak havoda samolyot toʻliq yuk bilan xavfsiz koʻtarila olmaydi.',
  r: ['Bosim va zichlik balandlik bilan kamayadi.', 'XSA: dengiz sathida 15 °C, 101 325 Pa, 1.225 kg/m³; 11 km gacha har km da −6.5 °C.', 'ρ = p / (RT), T kelvinda.', 'Past zichlik: kamroq koʻtarish kuchi va qarshilik, uzunroq koʻtarilish masofasi.'],
  hk: 'Parvozdagi avialayner tashqarisida havo −56 °C va shunchalik siyrakki, siz bir daqiqaga yetmay hushingizni yoʻqotardingiz. Lekin xuddi shu samolyot odamlar quyoshda toblanayotgan uchish-qoʻnish yoʻlagidan koʻtarilgan edi.',
  tz: 'Keyingi safar: qanotning egri shakli va u havoni qanday qilib koʻtarish kuchiga aylantiradi.',
  q: isaQs.uz,
};

// ─────────────────────────────── Aerofoils ───────────────────────────────

const afQs = bank('x-aerofoils', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is an aerofoil?', o: ['A shape designed so that air flowing past it gives much more lift than drag', 'A thin sheet of metal foil', 'Any part of an aircraft’s engine', 'A device for measuring airspeed'], e: 'Wings, propeller blades, helicopter rotors and even racing-car spoilers are all aerofoils.', h: 'The cross-section of a wing.' },
    uz: { p: 'Aerodinamik profil nima?', o: ['Atrofidan oqib oʻtayotgan havo qarshilikdan ancha katta koʻtarish kuchi beradigan qilib loyihalangan shakl', 'Yupqa metall folga varagʻi', 'Samolyot dvigatelining har qanday qismi', 'Havo tezligini oʻlchaydigan asbob'], e: 'Qanotlar, propeller parraklari, vertolyot rotorlari va hatto poyga avtomobillarining spoylerlari ham aerodinamik profillardir.', h: 'Qanotning koʻndalang kesimi.' },
  },
  // 2
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of an aerofoil with its description.', pairs: [['Leading edge', 'the rounded front that meets the air first'], ['Trailing edge', 'the sharp rear where the upper and lower flows rejoin'], ['Chord line', 'the straight line from the leading edge to the trailing edge'], ['Camber', 'the curve of the line midway between the upper and lower surfaces']], e: 'Designers choose the thickness and camber to suit the speed and job of each wing.', h: 'Front, back, straight line, curve.' },
    uz: { p: 'Aerodinamik profilning har bir qismini uning tavsifi bilan moslang.', pairs: [['Old qirra', 'havoga birinchi duch keladigan yumaloq old qism'], ['Orqa qirra', 'yuqori va pastki oqimlar qayta qoʻshiladigan oʻtkir orqa qism'], ['Xorda chizigʻi', 'old qirradan orqa qirragacha boʻlgan toʻgʻri chiziq'], ['Egrilik (kamber)', 'yuqori va pastki sirtlar oʻrtasidagi chiziqning egriligi']], e: 'Konstruktorlar qalinlik va egrilikni har bir qanotning tezligi va vazifasiga moslab tanlaydi.', h: 'Old, orqa, toʻgʻri chiziq, egrilik.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the angle of attack?', o: ['The angle between the chord line and the oncoming airflow', 'The angle between the aircraft and the ground', 'The angle between the wing and the fuselage', 'The angle at which the aircraft climbs'], e: 'It is measured against the relative airflow, not the horizon: an aircraft can have a high angle of attack while flying level.', h: 'Wing compared with the air.' },
    uz: { p: 'Hujum burchagi nima?', o: ['Xorda chizigʻi bilan qarshi kelayotgan havo oqimi orasidagi burchak', 'Samolyot bilan yer orasidagi burchak', 'Qanot bilan fyuzelyaj orasidagi burchak', 'Samolyot koʻtariladigan burchak'], e: 'U ufqqa emas, nisbiy havo oqimiga nisbatan oʻlchanadi: samolyot gorizontal uchayotganda ham katta hujum burchagiga ega boʻlishi mumkin.', h: 'Qanot havoga nisbatan.' },
  },
  // 4
  {
    t: 'num', a: 0.548, u: '', d: 3, tol: 0.02,
    en: { p: 'For a thin aerofoil, C_L ≈ 2π α, with α in radians. Find C_L at an angle of attack of 5°.', s: ['α = 5 × π / 180 = 0.0873 rad', 'C_L = 2π × 0.0873', '≈ 0.548'], e: 'Each degree adds about 0.11 to the lift coefficient, until the wing nears its stall.', h: 'Convert degrees to radians first.' },
    uz: { p: 'Yupqa profil uchun C_L ≈ 2π α, bunda α radianlarda. 5° hujum burchagida C_L ni toping.', s: ['α = 5 × π / 180 = 0.0873 rad', 'C_L = 2π × 0.0873', '≈ 0.548'], e: 'Qanot oqim uzilishiga yaqinlashguncha har bir gradus koʻtarish koeffitsiyentiga taxminan 0.11 qoʻshadi.', h: 'Avval gradusni radianga aylantiring.' },
  },
  // 5
  {
    t: 'num', a: 1.1, u: '', d: 2, tol: 0.02,
    en: { p: 'Using C_L ≈ 2πα, what is C_L at 10° (0.1745 rad)?', s: ['C_L = 2π × 0.1745', '≈ 1.10'], e: 'Double the angle, double the lift coefficient — while the flow stays attached.', h: '2π × 0.1745.' },
    uz: { p: 'C_L ≈ 2πα dan foydalanib, 10° da (0.1745 rad) C_L qancha?', s: ['C_L = 2π × 0.1745', '≈ 1.10'], e: 'Burchakni ikki baravar oshiring — oqim yopishgan holda qolguncha koʻtarish koeffitsiyenti ham ikki baravar ortadi.', h: '2π × 0.1745.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A cambered (curved) aerofoil produces some lift even at zero angle of attack.', e: 'True. Its curve still turns the airflow downwards. A symmetric aerofoil gives no lift at zero angle of attack.', h: 'The curve itself deflects air.' },
    uz: { p: 'Egri (kamberli) aerodinamik profil nol hujum burchagida ham biroz koʻtarish kuchi hosil qiladi.', e: 'Toʻgʻri. Uning egriligi baribir havo oqimini pastga buradi. Simmetrik profil nol hujum burchagida koʻtarish kuchi bermaydi.', h: 'Egrilikning oʻzi havoni buradi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the pressure around a lifting wing differ above and below?', o: ['Air over the upper surface moves faster and has lower pressure than the air below', 'Air under the wing moves faster and has lower pressure', 'The pressure is the same on both sides', 'The air above the wing pushes down harder'], e: 'The pressure difference across the wing, multiplied by its area, is the lift. Faster flow and lower pressure go together (Bernoulli).', h: 'Low pressure on top.' },
    uz: { p: 'Koʻtarish kuchi hosil qilayotgan qanot atrofidagi bosim yuqorida va pastda qanday farq qiladi?', o: ['Yuqori sirt ustidagi havo tezroq harakatlanadi va uning bosimi pastdagi havodan past', 'Qanot ostidagi havo tezroq va uning bosimi pastroq', 'Bosim ikkala tomonda bir xil', 'Qanot ustidagi havo kuchliroq pastga bosadi'], e: 'Qanot orqali bosim farqi uning yuzasiga koʻpaytirilgani — koʻtarish kuchi. Tezroq oqim va pastroq bosim birga boradi (Bernulli).', h: 'Yuqorida past bosim.' },
  },
  // 8
  {
    t: 'num', a: 735, u: 'Pa', d: 2,
    en: { p: 'A light aircraft weighing 11 760 N has a wing area of 16 m². What average pressure difference across the wing is needed for level flight?', s: ['Δp = L / S', '= 11 760 / 16', '= 735 Pa'], e: 'Less than 1% of atmospheric pressure is enough to hold up a whole aircraft.', h: 'Lift equals weight, spread over the wing area.' },
    uz: { p: 'Ogʻirligi 11 760 N boʻlgan yengil samolyotning qanot yuzasi 16 m². Gorizontal parvoz uchun qanot orqali qanday oʻrtacha bosim farqi kerak?', s: ['Δp = L / S', '= 11 760 / 16', '= 735 Pa'], e: 'Butun samolyotni ushlab turish uchun atmosfera bosimining 1% idan kami yetarli.', h: 'Koʻtarish kuchi ogʻirlikka teng va qanot yuzasiga taqsimlangan.' },
  },
  // 9
  {
    t: 'num', a: 19404, u: 'N', d: 2, tol: 0.02,
    en: { p: 'Find the lift on a wing of area 16 m² at 60 m/s in sea-level air (ρ = 1.225 kg/m³) with C_L = 0.55. (L = ½ρv²SC_L)', s: ['L = ½ ρ v² S C_L', '= 0.5 × 1.225 × 60² × 16 × 0.55', '≈ 19 400 N'], e: 'More than the 11 760 N weight, so the aircraft could climb or lower its angle of attack.', h: 'Multiply all five factors.' },
    uz: { p: 'Dengiz sathi havosida (ρ = 1.225 kg/m³) 60 m/s tezlikda, C_L = 0.55 boʻlganda yuzasi 16 m² boʻlgan qanotdagi koʻtarish kuchini toping. (L = ½ρv²SC_L)', s: ['L = ½ ρ v² S C_L', '= 0.5 × 1.225 × 60² × 16 × 0.55', '≈ 19 400 N'], e: '11 760 N ogʻirlikdan koʻp, demak samolyot koʻtarilishi yoki hujum burchagini kamaytirishi mumkin.', h: 'Beshala koʻpaytuvchini koʻpaytiring.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student explains how a wing makes lift. Which line is wrong?', lines: ['A wing turns the airflow downwards', 'The air pushes the wing upwards in reaction', 'Air over the top must meet the air underneath again at the trailing edge', 'Lower pressure above the wing goes with faster flow there'], e: 'The “equal transit time” idea is a myth: air over the top actually arrives at the trailing edge well before the air underneath.', h: 'Must the two flows meet up again?' },
    uz: { p: 'Oʻquvchi qanot koʻtarish kuchini qanday hosil qilishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Qanot havo oqimini pastga buradi', 'Havo javoban qanotni yuqoriga itaradi', 'Ustdagi havo orqa qirrada pastdagi havo bilan yana uchrashishi shart', 'Qanot ustidagi past bosim u yerdagi tezroq oqim bilan birga boradi'], e: '“Teng oʻtish vaqti” gʻoyasi — afsona: ustdagi havo aslida orqa qirraga pastdagi havodan ancha oldin yetib keladi.', h: 'Ikki oqim yana uchrashishi shartmi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put these steps in order to explain how a wing makes lift.', items: ['The airflow meets the leading edge', 'The flow divides above and below the wing', 'The air above speeds up and its pressure drops', 'The pressure difference pushes the wing upwards'], e: 'At the same time the wing sends air downwards behind it — the same lift seen through Newton’s third law.', h: 'Follow the air from front to back.' },
    uz: { p: 'Qanot koʻtarish kuchini qanday hosil qilishini tushuntirish uchun bu bosqichlarni tartiblang.', items: ['Havo oqimi old qirraga duch keladi', 'Oqim qanot ustiga va ostiga boʻlinadi', 'Ustdagi havo tezlashadi va uning bosimi pasayadi', 'Bosim farqi qanotni yuqoriga itaradi'], e: 'Shu bilan birga qanot havoni orqasidan pastga yuboradi — Nyutonning uchinchi qonuni orqali koʻrilgan oʻsha koʻtarish kuchi.', h: 'Havoni olddan orqaga kuzating.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do many aerobatic aircraft have symmetric aerofoils?', o: ['They fly equally well the right way up and upside down', 'They are cheaper to paint', 'They have no drag at all', 'They make the aircraft lighter'], e: 'A symmetric wing makes lift only from its angle of attack, which a pilot can set either way.', h: 'Think about flying inverted.' },
    uz: { p: 'Nima uchun koʻplab akrobatik samolyotlar simmetrik profillarga ega?', o: ['Ular toʻgʻri holatda ham, teskari holatda ham bir xil yaxshi uchadi', 'Ularni boʻyash arzonroq', 'Ularda umuman qarshilik yoʻq', 'Ular samolyotni yengilroq qiladi'], e: 'Simmetrik qanot koʻtarish kuchini faqat hujum burchagidan oladi, uchuvchi esa uni istalgan tomonga oʻrnata oladi.', h: 'Teskari uchish haqida oʻylang.' },
  },
  // 13
  {
    t: 'num', a: 20, u: '', d: 1,
    en: { p: 'A wing gives 19 400 N of lift and 970 N of drag. What is its lift-to-drag ratio?', s: ['L / D = 19 400 / 970', '= 20'], e: 'Twenty newtons of lift for every newton of drag — typical of a good aerofoil.', h: 'Divide lift by drag.' },
    uz: { p: 'Qanot 19 400 N koʻtarish kuchi va 970 N qarshilik beradi. Uning aerodinamik sifati (koʻtarish kuchining qarshilikka nisbati) qancha?', s: ['L / D = 19 400 / 970', '= 20'], e: 'Har bir nyuton qarshilikka yigirma nyuton koʻtarish kuchi — yaxshi profil uchun odatiy.', h: 'Koʻtarish kuchini qarshilikka boʻling.' },
  },
  // 14
  {
    t: 'fill', a: 1, u: '', d: 2,
    en: { p: 'Complete the sentence.', sen: 'An aerofoil has a lift coefficient of 0.5 at 4°. Below the stall, at 8° its lift coefficient will be about ___.', e: 'Below the stall C_L rises in proportion to the angle of attack, so doubling the angle doubles C_L.', h: 'Proportional to the angle.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Profilning 4° dagi koʻtarish koeffitsiyenti 0.5. Oqim uzilishidan oldin 8° da uning koʻtarish koeffitsiyenti taxminan ___ boʻladi.', e: 'Oqim uzilishidan oldin C_L hujum burchagiga proporsional ortadi, shuning uchun burchakni ikki baravar oshirish C_L ni ham ikki baravar oshiradi.', h: 'Burchakka proporsional.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'At the same angle of attack and air density, doubling the airspeed makes four times as much lift.', e: 'True. Lift is proportional to v², so 2² = 4.', h: 'L ∝ v².' },
    uz: { p: 'Bir xil hujum burchagi va havo zichligida havo tezligini ikki baravar oshirish toʻrt baravar koʻp koʻtarish kuchi beradi.', e: 'Toʻgʻri. Koʻtarish kuchi v² ga proporsional, demak 2² = 4.', h: 'L ∝ v².' },
  },
  // 16
  {
    t: 'num', a: 33, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The 11 760 N aircraft (S = 16 m²) flies at C_L = 1.1 in sea-level air (ρ = 1.225 kg/m³). What speed gives lift equal to weight? (v = √(2W / (ρ S C_L)))', s: ['v = √(2W / (ρ S C_L))', '= √(23 520 / (1.225 × 16 × 1.1))', '≈ 33.0 m/s'], e: 'About 119 km/h. Flying slower would need an even higher angle of attack.', h: 'Rearrange L = ½ρv²SC_L with L = W.' },
    uz: { p: '11 760 N li samolyot (S = 16 m²) dengiz sathi havosida (ρ = 1.225 kg/m³) C_L = 1.1 bilan uchadi. Qanday tezlikda koʻtarish kuchi ogʻirlikka teng boʻladi? (v = √(2W / (ρ S C_L)))', s: ['v = √(2W / (ρ S C_L))', '= √(23 520 / (1.225 × 16 × 1.1))', '≈ 33.0 m/s'], e: 'Taxminan 119 km/h. Sekinroq uchish yanada katta hujum burchagini talab qilardi.', h: 'L = W da L = ½ρv²SC_L ni ifodalang.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What causes the swirling vortices that trail from an aircraft’s wingtips?', o: ['Air leaks around the tip from the high pressure below to the low pressure above', 'Exhaust from the engines spirals outwards', 'Rain is thrown off the wing', 'The wheels stir up the air during take-off'], e: 'These vortices waste energy as induced drag, and they can be strong enough to upset a small aircraft following behind.', h: 'High pressure below, low above.' },
    uz: { p: 'Samolyot qanot uchlaridan ortda qoladigan aylanma uyurmalarga nima sabab boʻladi?', o: ['Havo qanot uchi atrofida pastdagi yuqori bosimdan yuqoridagi past bosimga oqib oʻtadi', 'Dvigatellardan chiqqan gaz tashqariga buraladi', 'Qanotdan yomgʻir otib yuboriladi', 'Havoga koʻtarilishda gʻildiraklar havoni aralashtiradi'], e: 'Bu uyurmalar induktiv qarshilik sifatida energiyani isrof qiladi va ortidan uchayotgan kichik samolyotni chayqatadigan darajada kuchli boʻlishi mumkin.', h: 'Pastda yuqori, tepada past bosim.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What do the upturned winglets on many airliners do?', o: ['They weaken the wingtip vortices, cutting induced drag and saving fuel', 'They burn extra fuel for more lift', 'They store the fuel for the engines', 'They are only decoration'], e: 'Winglets typically save a few per cent of fuel — a large saving over an airliner’s life.', h: 'Think about the vortices.' },
    uz: { p: 'Koʻplab avialaynerlardagi yuqoriga qayrilgan vinglet (qanot uchi qanotchalari) nima qiladi?', o: ['Ular qanot uchi uyurmalarini zaiflashtirib, induktiv qarshilikni kamaytiradi va yoqilgʻini tejaydi', 'Ular koʻproq koʻtarish kuchi uchun qoʻshimcha yoqilgʻi yoqadi', 'Ular dvigatellar uchun yoqilgʻi saqlaydi', 'Ular faqat bezak'], e: 'Vingletlar odatda bir necha foiz yoqilgʻi tejaydi — avialaynerning butun xizmat muddatida bu katta tejamkorlik.', h: 'Uyurmalar haqida oʻylang.' },
  },
  // 19
  {
    t: 'num', a: 10.6, u: '', d: 2, tol: 0.02,
    en: { p: 'A wing’s aspect ratio is span² / area. An airliner wing has a span of 36 m and an area of 122 m². What is its aspect ratio?', s: ['AR = b² / S', '= 36² / 122', '≈ 10.6'], e: 'Long, slender wings have high aspect ratios and less induced drag; gliders reach 30 or more.', h: 'Square the span first.' },
    uz: { p: 'Qanotning choʻzinchoqligi = qanot oraligʻi² / yuza. Avialayner qanotining oraligʻi 36 m, yuzasi 122 m². Uning choʻzinchoqligi qancha?', s: ['AR = b² / S', '= 36² / 122', '≈ 10.6'], e: 'Uzun, ingichka qanotlar yuqori choʻzinchoqlikka va kamroq induktiv qarshilikka ega; planerlarda u 30 va undan ortiqqa yetadi.', h: 'Avval qanot oraligʻini kvadratga oshiring.' },
  },
  // 20
  {
    t: 'num', a: 30, u: 'N', d: 2, practical: true,
    en: { p: 'Practical: in a wind tunnel, pressure taps read 101 000 Pa under a model wing and 100 400 Pa above it. The model’s wing area is 0.050 m². Estimate the lift.', s: ['Δp = 101 000 − 100 400 = 600 Pa', 'L = Δp × S = 600 × 0.050', '= 30 N'], e: 'Measuring pressures at many points along the wing gives a detailed map of where the lift comes from.', h: 'Pressure difference × area.' },
    uz: { p: 'Amaliy: aerodinamik quvurda bosim datchiklari model qanot ostida 101 000 Pa va ustida 100 400 Pa koʻrsatadi. Model qanot yuzasi 0.050 m². Koʻtarish kuchini baholang.', s: ['Δp = 101 000 − 100 400 = 600 Pa', 'L = Δp × S = 600 × 0.050', '= 30 N'], e: 'Qanot boʻylab koʻp nuqtalarda bosimni oʻlchash koʻtarish kuchi qayerdan kelishining batafsil xaritasini beradi.', h: 'Bosim farqi × yuza.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: you measure how the lift on a model wing depends on its angle of attack. Which quantities must you keep the same?', o: ['The airspeed, the air density and the wing model', 'The angle of attack', 'The lift force', 'Nothing needs to be kept the same'], e: 'Only the angle should change; otherwise you cannot tell which change caused the lift to vary.', h: 'Control variables.' },
    uz: { p: 'Amaliy: model qanotdagi koʻtarish kuchi hujum burchagiga qanday bogʻliqligini oʻlchaysiz. Qaysi kattaliklarni oʻzgarmas saqlashingiz kerak?', o: ['Havo tezligi, havo zichligi va qanot modelini', 'Hujum burchagini', 'Koʻtarish kuchini', 'Hech narsani oʻzgarmas saqlash shart emas'], e: 'Faqat burchak oʻzgarishi kerak; aks holda koʻtarish kuchi qaysi oʻzgarish tufayli oʻzgarganini aniqlab boʻlmaydi.', h: 'Nazorat qilinadigan oʻzgaruvchilar.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Helicopter rotor blades and propeller blades are aerofoils too.', e: 'True. A rotor blade is a spinning wing; a propeller is a spinning wing whose “lift” points forwards as thrust.', h: 'Spinning wings.' },
    uz: { p: 'Vertolyot rotor parraklari va propeller parraklari ham aerodinamik profillardir.', e: 'Toʻgʻri. Rotor parragi — aylanayotgan qanot; propeller esa “koʻtarish kuchi” oldinga tortish kuchi sifatida yoʻnalgan aylanayotgan qanot.', h: 'Aylanayotgan qanotlar.' },
  },
  // 23
  {
    t: 'num', a: 12000, u: 'N', d: 2,
    en: { p: 'Viewed through Newton’s laws, a wing pushes 300 kg of air downwards every second, giving it a downward speed of 40 m/s. What lift does this give?', s: ['L = (mass per second) × Δv', '= 300 × 40', '= 12 000 N'], e: 'The air gains downward momentum each second; by Newton’s third law the wing feels an equal upward force.', h: 'Force = rate of change of momentum.' },
    uz: { p: 'Nyuton qonunlari nuqtai nazaridan, qanot har soniyada 300 kg havoni pastga itarib, unga 40 m/s pastga tezlik beradi. Bu qanday koʻtarish kuchi beradi?', s: ['L = (soniyadagi massa) × Δv', '= 300 × 40', '= 12 000 N'], e: 'Havo har soniyada pastga impuls oladi; Nyutonning uchinchi qonuniga koʻra qanot teng yuqoriga kuchni sezadi.', h: 'Kuch = impulsning oʻzgarish tezligi.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do high-performance gliders have very long, thin wings?', o: ['A high aspect ratio cuts induced drag, so they lose height very slowly', 'Long wings look more elegant', 'They hold more fuel', 'They are stronger than short wings'], e: 'Gliders have no engine, so every reduction in drag means a longer flight.', h: 'Aspect ratio and induced drag.' },
    uz: { p: 'Nima uchun yuqori samarali planerlar juda uzun, ingichka qanotlarga ega?', o: ['Yuqori choʻzinchoqlik induktiv qarshilikni kamaytiradi, shuning uchun ular balandlikni juda sekin yoʻqotadi', 'Uzun qanotlar chiroyliroq koʻrinadi', 'Ular koʻproq yoqilgʻi saqlaydi', 'Ular qisqa qanotlardan mustahkamroq'], e: 'Planerlarda dvigatel yoʻq, shuning uchun qarshilikning har qanday kamayishi uzoqroq parvozni bildiradi.', h: 'Choʻzinchoqlik va induktiv qarshilik.' },
  },
  // 25
  {
    t: 'num', a: 7.3, u: '°', d: 3, tol: 0.02,
    en: { p: 'Using C_L ≈ 2πα, what angle of attack (in degrees) gives C_L = 0.80?', s: ['α = C_L / 2π = 0.80 / 6.283', '≈ 0.127 rad', '≈ 7.3°'], e: 'Convert back to degrees by multiplying by 180 / π.', h: 'Solve for α, then convert.' },
    uz: { p: 'C_L ≈ 2πα dan foydalanib, qaysi hujum burchagi (gradusda) C_L = 0.80 beradi?', s: ['α = C_L / 2π = 0.80 / 6.283', '≈ 0.127 rad', '≈ 7.3°'], e: '180 / π ga koʻpaytirib, gradusga qaytaring.', h: 'α ni toping, soʻng aylantiring.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The rule C_L ≈ 2πα keeps working however large the angle of attack becomes.', e: 'False. Beyond the critical angle (about 15°) the flow separates from the upper surface and lift falls sharply: the wing stalls.', h: 'What happens near 15°?' },
    uz: { p: 'C_L ≈ 2πα qoidasi hujum burchagi qanchalik katta boʻlmasin ishlashda davom etadi.', e: 'Notoʻgʻri. Kritik burchakdan (taxminan 15°) keyin oqim yuqori sirtdan ajraladi va koʻtarish kuchi keskin tushadi: qanotda oqim uziladi.', h: '15° atrofida nima boʻladi?' },
  },
]);

export const xAerofoils: Lesson = {
  id: 'x-aerofoils',
  title: 'Aerofoils',
  tagline: 'The shape that turns air into lift',
  level: 2,
  hook: 'Cut a wing in half and look at the end: a rounded nose, a gentle curve and a sharp tail. That simple outline lets 400 tonnes of aircraft ride on the air.',
  teaser: 'Next time: what happens when a wing is tilted too far — the stall.',
  concepts: [
    { heading: 'The shape of a wing', body: 'An **aerofoil** has a rounded **leading edge**, a sharp **trailing edge** and usually some **camber** (curve). The **chord line** joins the front to the back; the **angle of attack** α is the angle between the chord and the oncoming air.' },
    { heading: 'How lift arises', body: 'The wing **turns the airflow downwards**; the air pushes the wing up. Equivalently, air above the wing moves faster at **lower pressure**. Lift is the pressure difference times the wing area. (The air above does not need to “catch up” with the air below.)' },
    { heading: 'Lift and angle of attack', body: 'For a thin aerofoil, **C_L ≈ 2πα** (α in radians): lift grows in proportion to the angle of attack, until the flow separates near 15° and the wing stalls. Lift also grows with **v²** and with air density.' },
    { heading: 'Wingtips and wing shape', body: 'Air leaks round the tips from high to low pressure, making **vortices** and induced drag. Long, thin wings with a high **aspect ratio** (span² / area) and **winglets** reduce this.' },
  ],
  formulas: [
    {
      name: 'Thin-aerofoil lift coefficient',
      expr: 'C_L ≈ 2π α',
      vars: [
        { sym: 'C_L', meaning: 'lift coefficient', unit: '—' },
        { sym: 'α', meaning: 'angle of attack', unit: 'rad' },
      ],
      note: 'Valid below the stall (about 15°). Lift L = ½ρv²SC_L. Aspect ratio AR = span² / wing area.',
    },
  ],
  visual: { kind: 'aero', params: { mode: 'lift' }, caption: 'Tilt the wing and change the airspeed. Lift grows steadily with angle of attack and with the square of the speed, until the wing stalls.' },
  worked: {
    title: 'Lift at a small angle',
    steps: ['α = 5° = 5 × π / 180 = 0.0873 rad', 'C_L ≈ 2πα = 2π × 0.0873 ≈ 0.548', 'At 60 m/s, ρ = 1.225 kg/m³, S = 16 m²', 'L = ½ρv²SC_L = 0.5 × 1.225 × 3600 × 16 × 0.548 ≈ 19 300 N'],
  },
  objectives: ['Name the parts of an aerofoil and define the angle of attack', 'Explain lift through pressure difference and through turning the airflow', 'Use C_L ≈ 2πα and L = ½ρv²SC_L, and explain wingtip vortices and aspect ratio'],
  realWorld: 'Formula 1 cars carry upside-down aerofoils: at top speed their wings push the car down with more than its own weight, so in theory it could drive upside down on a tunnel roof.',
  questions: afQs.questions,
  review: ['Aerofoil: leading edge, trailing edge, chord, camber.', 'Lift: air turned downwards; lower pressure above the wing.', 'C_L ≈ 2πα below the stall; L = ½ρv²SC_L.', 'Tip vortices cause induced drag; high aspect ratio and winglets reduce it.'],
};

export const xAerofoilsUz: LessonPack = {
  c: [
    ['Qanot shakli', '**Aerodinamik profil** yumaloq **old qirra**, oʻtkir **orqa qirra** va odatda biroz **egrilikka** (kamber) ega. **Xorda chizigʻi** oldni orqa bilan tutashtiradi; **hujum burchagi** α — xorda bilan qarshi kelayotgan havo orasidagi burchak.'],
    ['Koʻtarish kuchi qanday paydo boʻladi', 'Qanot **havo oqimini pastga buradi**; havo qanotni yuqoriga itaradi. Boshqacha aytganda, qanot ustidagi havo tezroq va **bosimi pastroq**. Koʻtarish kuchi — bosim farqi qanot yuzasiga koʻpaytirilgani. (Ustdagi havo pastdagi havoga “yetib olishi” shart emas.)'],
    ['Koʻtarish kuchi va hujum burchagi', 'Yupqa profil uchun **C_L ≈ 2πα** (α radianlarda): koʻtarish kuchi hujum burchagiga proporsional ortadi, toki 15° atrofida oqim ajralib, qanotda oqim uzilguncha. Koʻtarish kuchi **v²** va havo zichligi bilan ham ortadi.'],
    ['Qanot uchlari va qanot shakli', 'Havo uchlar atrofida yuqori bosimdan past bosimga oqib oʻtib, **uyurmalar** va induktiv qarshilik hosil qiladi. Yuqori **choʻzinchoqlikka** (oraliq² / yuza) ega uzun, ingichka qanotlar va **vingletlar** buni kamaytiradi.'],
  ],
  f: [{ n: 'Yupqa profilning koʻtarish koeffitsiyenti', v: ['koʻtarish koeffitsiyenti', 'hujum burchagi'], note: 'Oqim uzilishidan oldin (taxminan 15°) amal qiladi. Koʻtarish kuchi L = ½ρv²SC_L. Choʻzinchoqlik AR = oraliq² / qanot yuzasi.' }],
  cap: 'Qanotni ogʻdiring va havo tezligini oʻzgartiring. Koʻtarish kuchi hujum burchagi va tezlik kvadrati bilan qanotda oqim uzilguncha bir tekis ortadi.',
  w: { t: 'Kichik burchakdagi koʻtarish kuchi', s: ['α = 5° = 5 × π / 180 = 0.0873 rad', 'C_L ≈ 2πα = 2π × 0.0873 ≈ 0.548', '60 m/s, ρ = 1.225 kg/m³, S = 16 m² da', 'L = ½ρv²SC_L = 0.5 × 1.225 × 3600 × 16 × 0.548 ≈ 19 300 N'] },
  obj: ['Aerodinamik profil qismlarini aytish va hujum burchagini taʼriflash', 'Koʻtarish kuchini bosim farqi va havo oqimini burish orqali tushuntirish', 'C_L ≈ 2πα va L = ½ρv²SC_L dan foydalanish, qanot uchi uyurmalari va choʻzinchoqlikni tushuntirish'],
  rw: 'Formula 1 avtomobillari teskari aerodinamik profillar bilan jihozlangan: eng katta tezlikda ularning qanotlari avtomobilni oʻz ogʻirligidan kuchliroq pastga bosadi, shuning uchun nazariy jihatdan u tunnel shiftida teskari yura olardi.',
  r: ['Profil: old qirra, orqa qirra, xorda, egrilik.', 'Koʻtarish kuchi: havo pastga buriladi; qanot ustida bosim pastroq.', 'Oqim uzilishidan oldin C_L ≈ 2πα; L = ½ρv²SC_L.', 'Uch uyurmalari induktiv qarshilik beradi; yuqori choʻzinchoqlik va vingletlar uni kamaytiradi.'],
  hk: 'Qanotni ikkiga boʻlib, uchiga qarang: yumaloq burun, yumshoq egrilik va oʻtkir dum. Bu oddiy shakl 400 tonnalik samolyotga havoda suzib yurish imkonini beradi.',
  tz: 'Keyingi safar: qanot haddan tashqari ogʻdirilganda nima boʻladi — oqim uzilishi.',
  q: afQs.uz,
};

// ─────────────────────────────── Stalling and Load Factor ───────────────────────────────

const stQs = bank('x-stall', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What causes a wing to stall?', o: ['The angle of attack goes past the critical angle, so the airflow separates from the upper surface and lift falls', 'The engine stops working', 'The aircraft flies faster than its maximum speed', 'The flaps are raised'], e: 'A stall is about the angle of attack, not the engine: gliders stall too.', h: 'Too steep an angle.' },
    uz: { p: 'Qanotda oqim uzilishiga nima sabab boʻladi?', o: ['Hujum burchagi kritik burchakdan oshadi, oqim yuqori sirtdan ajraladi va koʻtarish kuchi kamayadi', 'Dvigatel ishlashdan toʻxtaydi', 'Samolyot eng katta tezligidan tez uchadi', 'Qanot qopqoqlari (zakrilkalar) koʻtariladi'], e: 'Oqim uzilishi dvigatel bilan emas, hujum burchagi bilan bogʻliq: planerlarda ham oqim uziladi.', h: 'Haddan tashqari tik burchak.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A wing can stall at any airspeed if its critical angle of attack is exceeded.', e: 'True. A sharp pull-up at high speed can stall a wing; the stall “speed” only applies to steady level flight.', h: 'Angle, not speed.' },
    uz: { p: 'Kritik hujum burchagidan oshib ketilsa, qanotda istalgan havo tezligida oqim uzilishi mumkin.', e: 'Toʻgʻri. Katta tezlikda keskin yuqoriga tortish qanotda oqim uzilishiga olib kelishi mumkin; oqim uzilish “tezligi” faqat barqaror gorizontal parvozga tegishli.', h: 'Tezlik emas, burchak.' },
  },
  // 3
  {
    t: 'num', a: 2, u: '', d: 1,
    en: { p: 'The load factor is n = L / W. In a pull-up, an 11 760 N aircraft’s wings produce 23 520 N of lift. What is the load factor?', s: ['n = L / W', '= 23 520 / 11 760', '= 2'], e: 'Everything on board, including the pilot, feels twice as heavy: “2 g”.', h: 'Lift divided by weight.' },
    uz: { p: 'Yuklama koeffitsiyenti n = L / W. Yuqoriga tortishda 11 760 N li samolyot qanotlari 23 520 N koʻtarish kuchi hosil qiladi. Yuklama koeffitsiyenti qancha?', s: ['n = L / W', '= 23 520 / 11 760', '= 2'], e: 'Bortdagi hamma narsa, jumladan uchuvchi ham ikki baravar ogʻir his qiladi: “2 g”.', h: 'Koʻtarish kuchini ogʻirlikka boʻling.' },
  },
  // 4
  {
    t: 'num', a: 2, u: '', d: 2,
    en: { p: 'In a level turn, n = 1 / cos φ, where φ is the bank angle. What is the load factor at 60° of bank?', s: ['n = 1 / cos 60°', '= 1 / 0.5', '= 2'], e: 'To keep the vertical part of the lift equal to the weight, the total lift must double at 60° of bank.', h: 'cos 60° = 0.5.' },
    uz: { p: 'Gorizontal burilishda n = 1 / cos φ, bunda φ — kren burchagi. 60° krenda yuklama koeffitsiyenti qancha?', s: ['n = 1 / cos 60°', '= 1 / 0.5', '= 2'], e: 'Koʻtarish kuchining vertikal qismi ogʻirlikka teng qolishi uchun 60° krenda umumiy koʻtarish kuchi ikki baravar ortishi kerak.', h: 'cos 60° = 0.5.' },
  },
  // 5
  {
    t: 'num', a: 1.414, u: '', d: 2, tol: 0.02,
    en: { p: 'What is the load factor in a level turn at 45° of bank?', s: ['n = 1 / cos 45°', '= 1 / 0.707', '≈ 1.41'], e: 'A 45° bank adds about 41% to the load on the wings.', h: 'cos 45° ≈ 0.707.' },
    uz: { p: '45° krenli gorizontal burilishda yuklama koeffitsiyenti qancha?', s: ['n = 1 / cos 45°', '= 1 / 0.707', '≈ 1.41'], e: '45° kren qanotlardagi yuklamaga taxminan 41% qoʻshadi.', h: 'cos 45° ≈ 0.707.' },
  },
  // 6
  {
    t: 'num', a: 35.4, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'An aircraft stalls at 25 m/s in level flight. What is its stall speed in a 60° banked turn (n = 2)? (v_s = v_s1 √n)', s: ['v_s = v_s1 √n', '= 25 × √2', '≈ 35.4 m/s'], e: 'Stall speed rises by √n: steep turns at low speed are a classic cause of stall accidents.', h: 'Multiply by √2.' },
    uz: { p: 'Samolyotda gorizontal parvozda 25 m/s da oqim uziladi. 60° krenli burilishda (n = 2) oqim uzilish tezligi qancha? (v_s = v_s1 √n)', s: ['v_s = v_s1 √n', '= 25 × √2', '≈ 35.4 m/s'], e: 'Oqim uzilish tezligi √n baravar ortadi: kichik tezlikdagi tik burilishlar oqim uzilishi avariyalarining klassik sababi.', h: '√2 ga koʻpaytiring.' },
  },
  // 7
  {
    t: 'num', a: 29.7, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'The same aircraft (v_s1 = 25 m/s) turns at 45° of bank (n = 1.414). What is its stall speed now?', s: ['v_s = 25 × √1.414', '= 25 × 1.189', '≈ 29.7 m/s'], e: 'A gentler bank gives a smaller increase in stall speed.', h: 'Square root of 1.414 first.' },
    uz: { p: 'Xuddi shu samolyot (v_s1 = 25 m/s) 45° krenda burilmoqda (n = 1.414). Endi uning oqim uzilish tezligi qancha?', s: ['v_s = 25 × √1.414', '= 25 × 1.189', '≈ 29.7 m/s'], e: 'Yumshoqroq kren oqim uzilish tezligini kamroq oshiradi.', h: 'Avval 1.414 ning kvadrat ildizini oling.' },
  },
  // 8
  {
    t: 'num', a: 28.3, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'Find the level-flight stall speed of an 11 760 N aircraft with S = 16 m² and C_Lmax = 1.5 in sea-level air (ρ = 1.225 kg/m³). (v_s = √(2W / (ρ S C_Lmax)))', s: ['v_s = √(2W / (ρ S C_Lmax))', '= √(23 520 / (1.225 × 16 × 1.5)) = √800', '≈ 28.3 m/s'], e: 'At the maximum lift coefficient the wing is at its critical angle; any slower and it cannot hold the weight.', h: 'Use C_Lmax in the lift equation.' },
    uz: { p: 'Dengiz sathi havosida (ρ = 1.225 kg/m³) S = 16 m² va C_Lmax = 1.5 boʻlgan 11 760 N li samolyotning gorizontal parvozdagi oqim uzilish tezligini toping. (v_s = √(2W / (ρ S C_Lmax)))', s: ['v_s = √(2W / (ρ S C_Lmax))', '= √(23 520 / (1.225 × 16 × 1.5)) = √800', '≈ 28.3 m/s'], e: 'Eng katta koʻtarish koeffitsiyentida qanot kritik burchakda boʻladi; bundan sekinroq boʻlsa, u ogʻirlikni ushlab tura olmaydi.', h: 'Koʻtarish kuchi tenglamasida C_Lmax dan foydalaning.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which signs warn a pilot that a stall is close?', o: ['A stall-warning horn, buffeting of the airframe and sloppy controls', 'The engine getting louder', 'The cabin lights turning on', 'There are never any warning signs'], e: 'The buffeting comes from turbulent, separating airflow striking the tail.', h: 'Sounds and shaking.' },
    uz: { p: 'Qaysi belgilar uchuvchini oqim uzilishi yaqinligidan ogohlantiradi?', o: ['Oqim uzilishi ogohlantirish signali, korpusning titrashi va boʻsh boshqaruv', 'Dvigatel ovozining kuchayishi', 'Salon chiroqlarining yonishi', 'Hech qachon ogohlantiruvchi belgilar boʻlmaydi'], e: 'Titrash ajralib ketayotgan turbulent oqim dumga urilishidan kelib chiqadi.', h: 'Tovushlar va silkinish.' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a basic stall recovery in order.', items: ['Push forward to reduce the angle of attack', 'Apply full power', 'Level the wings', 'Climb back gently once flying speed returns'], e: 'Lowering the angle of attack comes first: until the flow reattaches, power alone will not fix the stall.', h: 'Unstall the wing first.' },
    uz: { p: 'Oqim uzilishidan chiqishning asosiy bosqichlarini tartiblang.', items: ['Hujum burchagini kamaytirish uchun shturvalni oldinga bosish', 'Toʻliq quvvat berish', 'Qanotlarni gorizontal holatga keltirish', 'Parvoz tezligi qaytgach, ohista koʻtarilish'], e: 'Avval hujum burchagini kamaytirish kerak: oqim qayta yopishmaguncha, faqat quvvat oqim uzilishini tuzatmaydi.', h: 'Avval qanotni oqim uzilishidan chiqaring.' },
  },
  // 11
  {
    t: 'match', d: 2,
    en: { p: 'Match each term with its meaning.', pairs: [['Critical angle of attack', 'about 15° for many wings'], ['Load factor', 'lift divided by weight'], ['Stall speed', 'the slowest speed at which the wing can hold the aircraft up in level flight'], ['Spin', 'a stalled aircraft rotating as it descends']], e: 'Understanding these four ideas is the core of stall awareness training.', h: 'Angle, ratio, speed, rotation.' },
    uz: { p: 'Har bir atamani uning maʼnosi bilan moslang.', pairs: [['Kritik hujum burchagi', 'koʻplab qanotlar uchun taxminan 15°'], ['Yuklama koeffitsiyenti', 'koʻtarish kuchining ogʻirlikka nisbati'], ['Oqim uzilish tezligi', 'qanot samolyotni gorizontal parvozda ushlab tura oladigan eng kichik tezlik'], ['Shtopor', 'pastga tushayotganda aylanayotgan, qanotida oqim uzilgan samolyot']], e: 'Bu toʻrt tushunchani bilish oqim uzilishi haqidagi tayyorgarlikning asosidir.', h: 'Burchak, nisbat, tezlik, aylanish.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A trainee pilot describes stalling. Which line is wrong?', lines: ['A stall happens when the wing exceeds its critical angle', 'The stall speed rises in a steep turn', 'An aircraft can only stall when it is flying slowly', 'Recovery starts by reducing the angle of attack'], e: 'An aircraft can stall at any speed if the angle of attack is too great, for example in a sharp pull-up.', h: 'Is it speed or angle?' },
    uz: { p: 'Oʻquvchi-uchuvchi oqim uzilishini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Oqim uzilishi qanot kritik burchakdan oshganda sodir boʻladi', 'Tik burilishda oqim uzilish tezligi ortadi', 'Samolyotda oqim faqat sekin uchayotganda uzilishi mumkin', 'Chiqish hujum burchagini kamaytirishdan boshlanadi'], e: 'Hujum burchagi juda katta boʻlsa, masalan keskin yuqoriga tortishda, samolyotda istalgan tezlikda oqim uzilishi mumkin.', h: 'Tezlikmi yoki burchakmi?' },
  },
  // 13
  {
    t: 'num', a: 1.1, u: '', d: 2, tol: 0.02,
    en: { p: 'Loading an aircraft increases its weight by 21%. By what factor does its stall speed increase?', s: ['v_s ∝ √W', 'factor = √1.21', '= 1.1'], e: 'A 21% heavier aircraft stalls 10% faster, which lengthens take-off and landing runs.', h: 'Stall speed depends on √W.' },
    uz: { p: 'Samolyotni yuklash uning ogʻirligini 21% ga oshiradi. Uning oqim uzilish tezligi necha baravar ortadi?', s: ['v_s ∝ √W', 'koeffitsiyent = √1.21', '= 1.1'], e: '21% ogʻirroq samolyotda oqim 10% kattaroq tezlikda uziladi, bu havoga koʻtarilish va qoʻnish masofalarini uzaytiradi.', h: 'Oqim uzilish tezligi √W ga bogʻliq.' },
  },
  // 14
  {
    t: 'num', a: 33, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'At a high airfield the air density is 0.90 kg/m³. If the sea-level stall speed is 28.3 m/s (ρ = 1.225 kg/m³), what is the true stall speed there?', s: ['v_s ∝ 1 / √ρ', 'v = 28.3 × √(1.225 / 0.90)', '≈ 33.0 m/s'], e: 'The aircraft must move faster through thin air to get the same lift, so take-off and landing take longer.', h: 'Lower density, higher true stall speed.' },
    uz: { p: 'Baland aerodromda havo zichligi 0.90 kg/m³. Agar dengiz sathidagi oqim uzilish tezligi 28.3 m/s (ρ = 1.225 kg/m³) boʻlsa, u yerdagi haqiqiy oqim uzilish tezligi qancha?', s: ['v_s ∝ 1 / √ρ', 'v = 28.3 × √(1.225 / 0.90)', '≈ 33.0 m/s'], e: 'Bir xil koʻtarish kuchini olish uchun samolyot siyrak havoda tezroq harakatlanishi kerak, shuning uchun koʻtarilish va qoʻnish uzoqroq davom etadi.', h: 'Pastroq zichlik — yuqoriroq haqiqiy tezlik.' },
  },
  // 15
  {
    t: 'fill', a: 2, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In a level turn at 60° of bank, the load factor is ___.', e: 'n = 1 / cos 60° = 1 / 0.5 = 2: the occupants feel “2 g”.', h: 'n = 1 / cos φ.' },
    uz: { p: 'Gapni toʻldiring.', sen: '60° krenli gorizontal burilishda yuklama koeffitsiyenti ___ ga teng.', e: 'n = 1 / cos 60° = 1 / 0.5 = 2: ichidagilar “2 g” ni his qiladi.', h: 'n = 1 / cos φ.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Lowering the flaps reduces an aircraft’s stall speed.', e: 'True. Flaps increase camber and the maximum lift coefficient, so the wing can hold the weight at a lower speed.', h: 'Higher C_Lmax.' },
    uz: { p: 'Zakrilkalarni (qanot qopqoqlarini) chiqarish samolyotning oqim uzilish tezligini kamaytiradi.', e: 'Toʻgʻri. Zakrilkalar egrilik va eng katta koʻtarish koeffitsiyentini oshiradi, shuning uchun qanot ogʻirlikni kichikroq tezlikda ushlab tura oladi.', h: 'Kattaroq C_Lmax.' },
  },
  // 17
  {
    t: 'num', a: 23.9, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'With flaps down, the aircraft (W = 11 760 N, S = 16 m²) reaches C_Lmax = 2.1. What is its stall speed at sea level (ρ = 1.225 kg/m³)?', s: ['v_s = √(2W / (ρ S C_Lmax))', '= √(23 520 / (1.225 × 16 × 2.1))', '≈ 23.9 m/s'], e: 'Down from 28.3 m/s without flaps, so the aircraft can land more slowly.', h: 'Same formula, bigger C_Lmax.' },
    uz: { p: 'Zakrilkalar chiqarilganda samolyot (W = 11 760 N, S = 16 m²) C_Lmax = 2.1 ga yetadi. Dengiz sathida (ρ = 1.225 kg/m³) uning oqim uzilish tezligi qancha?', s: ['v_s = √(2W / (ρ S C_Lmax))', '= √(23 520 / (1.225 × 16 × 2.1))', '≈ 23.9 m/s'], e: 'Zakrilkalarsiz 28.3 m/s dan kamaydi, shuning uchun samolyot sekinroq qoʻna oladi.', h: 'Xuddi shu formula, kattaroq C_Lmax.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a stall close to the ground especially dangerous?', o: ['There may not be enough height to recover before hitting the ground', 'Stalls only ever happen near the ground', 'The air is thinner near the ground', 'The engines cannot run near the ground'], e: 'Recovering from a stall costs height. That is why pilots keep a good speed margin during take-off and landing.', h: 'Recovery uses up height.' },
    uz: { p: 'Nima uchun yerga yaqin joyda oqim uzilishi ayniqsa xavfli?', o: ['Yerga urilishdan oldin chiqib ketish uchun balandlik yetmasligi mumkin', 'Oqim uzilishi faqat yer yaqinida sodir boʻladi', 'Yer yaqinida havo siyrakroq', 'Dvigatellar yer yaqinida ishlay olmaydi'], e: 'Oqim uzilishidan chiqish balandlikni sarflaydi. Shuning uchun uchuvchilar koʻtarilish va qoʻnishda yaxshi tezlik zaxirasini saqlaydi.', h: 'Chiqish balandlikni sarflaydi.' },
  },
  // 19
  {
    t: 'num', a: 2058, u: 'N', d: 2,
    en: { p: 'During a 3 g pull-up, what force does the seat exert on a 70 kg pilot? (g = 9.8 N/kg)', s: ['F = n m g', '= 3 × 70 × 9.8', '= 2058 N'], e: 'The pilot feels three times heavier; at high load factors blood drains from the head.', h: 'Multiply the weight by n.' },
    uz: { p: '3 g li yuqoriga tortishda oʻrindiq 70 kg li uchuvchiga qanday kuch bilan taʼsir qiladi? (g = 9.8 N/kg)', s: ['F = n m g', '= 3 × 70 × 9.8', '= 2058 N'], e: 'Uchuvchi oʻzini uch baravar ogʻir his qiladi; katta yuklama koeffitsiyentlarida qon boshdan oqib ketadi.', h: 'Ogʻirlikni n ga koʻpaytiring.' },
  },
  // 20
  {
    t: 'num', a: 8, u: 'N', d: 2, practical: true,
    en: { p: 'Practical: in the circular-motion lab, a 0.50 kg mass moves at 4.0 m/s round a horizontal circle of radius 1.0 m. What centripetal force is needed? (F = mv² / r)', s: ['F = m v² / r', '= 0.50 × 4.0² / 1.0', '= 8 N'], e: 'A turning aircraft needs a centripetal force too — supplied by tilting its lift, which is why the total lift must rise in a turn.', h: 'F = mv² / r.' },
    uz: { p: 'Amaliy: aylanma harakat laboratoriyasida 0.50 kg massa radiusi 1.0 m boʻlgan gorizontal aylana boʻylab 4.0 m/s tezlikda harakatlanadi. Qanday markazga intilma kuch kerak? (F = mv² / r)', s: ['F = m v² / r', '= 0.50 × 4.0² / 1.0', '= 8 N'], e: 'Burilayotgan samolyotga ham markazga intilma kuch kerak — u koʻtarish kuchini ogʻdirish orqali hosil boʻladi, shuning uchun burilishda umumiy koʻtarish kuchi ortishi kerak.', h: 'F = mv² / r.' },
  },
  // 21
  {
    t: 'num', a: 29.6, u: '°', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a phone accelerometer in a light aircraft reads a steady 1.15 g during a level turn. What is the bank angle? (n = 1 / cos φ)', s: ['cos φ = 1 / n = 1 / 1.15', '≈ 0.870', 'φ ≈ 29.6°'], e: 'A 30° bank is the normal limit for passenger comfort in airliners.', h: 'Use the inverse cosine.' },
    uz: { p: 'Amaliy: yengil samolyotdagi telefon akselerometri gorizontal burilishda barqaror 1.15 g koʻrsatadi. Kren burchagi qancha? (n = 1 / cos φ)', s: ['cos φ = 1 / n = 1 / 1.15', '≈ 0.870', 'φ ≈ 29.6°'], e: '30° kren avialaynerlarda yoʻlovchilar qulayligi uchun odatiy chegara.', h: 'Teskari kosinusdan foydalaning.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Pulling more than an aircraft’s maximum load factor can permanently damage its structure.', e: 'True. Each aircraft has certified limits — for example +3.8 g for many light aircraft — beyond which parts may bend or break.', h: 'Structures have limits.' },
    uz: { p: 'Samolyotning eng katta yuklama koeffitsiyentidan oshirib tortish uning konstruksiyasiga doimiy zarar yetkazishi mumkin.', e: 'Toʻgʻri. Har bir samolyotning tasdiqlangan chegaralari bor — masalan, koʻplab yengil samolyotlar uchun +3.8 g — undan keyin qismlar egilishi yoki sinishi mumkin.', h: 'Konstruksiyalarning chegaralari bor.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do airliners usually limit bank angles to about 30° in normal flight?', o: ['It keeps the load factor low (about 1.15), for passenger comfort and a good stall margin', 'Steeper banks make the engines stop', 'Steeper banks use no fuel', 'Radar cannot track steeper banks'], e: 'At 30° the stall speed rises by only about 7%, and passengers hardly notice the extra g.', h: 'Load factor and comfort.' },
    uz: { p: 'Nima uchun avialaynerlar oddiy parvozda kren burchagini odatda taxminan 30° bilan cheklaydi?', o: ['Bu yoʻlovchilar qulayligi va yaxshi oqim uzilish zaxirasi uchun yuklama koeffitsiyentini past (taxminan 1.15) saqlaydi', 'Tikroq krenlar dvigatellarni toʻxtatadi', 'Tikroq krenlarda yoqilgʻi sarflanmaydi', 'Radar tikroq krenlarni kuzata olmaydi'], e: '30° da oqim uzilish tezligi atigi taxminan 7% ortadi va yoʻlovchilar qoʻshimcha g ni deyarli sezmaydi.', h: 'Yuklama koeffitsiyenti va qulaylik.' },
  },
  // 24
  {
    t: 'num', a: 55.2, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The aircraft with a 1 g stall speed of 28.3 m/s pulls its limit load factor of 3.8. What is its stall speed at that load factor?', s: ['v_s = v_s1 √n', '= 28.3 × √3.8', '≈ 55.2 m/s'], e: 'Below this speed the wing stalls before it can reach the limit load — this “manoeuvring speed” protects the structure.', h: 'Multiply by √3.8.' },
    uz: { p: '1 g dagi oqim uzilish tezligi 28.3 m/s boʻlgan samolyot chegaraviy 3.8 yuklama koeffitsiyentigacha tortadi. Shu yuklama koeffitsiyentida oqim uzilish tezligi qancha?', s: ['v_s = v_s1 √n', '= 28.3 × √3.8', '≈ 55.2 m/s'], e: 'Bu tezlikdan pastda qanotda chegaraviy yuklamaga yetmasdan oqim uziladi — bu “manevr tezligi” konstruksiyani himoya qiladi.', h: '√3.8 ga koʻpaytiring.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Many light aircraft wings are designed so that the root (near the fuselage) stalls before the tips. Why?', o: ['The ailerons near the tips keep working, so the pilot keeps roll control in the stall', 'It makes the wing lighter', 'It lets the aircraft fly faster', 'It makes the engine quieter'], e: 'If one wingtip stalled first, the aircraft could roll sharply and enter a spin.', h: 'Where are the ailerons?' },
    uz: { p: 'Koʻplab yengil samolyot qanotlari ildiz qismida (fyuzelyaj yaqinida) oqim uchlardan oldin uziladigan qilib loyihalanadi. Nima uchun?', o: ['Uchlar yaqinidagi eleronlar ishlashda davom etadi, shuning uchun uchuvchi oqim uzilishida kren boshqaruvini saqlab qoladi', 'Bu qanotni yengilroq qiladi', 'Bu samolyotga tezroq uchish imkonini beradi', 'Bu dvigatelni jimroq qiladi'], e: 'Agar bitta qanot uchida oqim birinchi uzilsa, samolyot keskin ogʻib, shtoporga tushishi mumkin edi.', h: 'Eleronlar qayerda?' },
  },
  // 26
  {
    t: 'num', a: 94.2, u: 'm', d: 2, tol: 0.02,
    en: { p: 'An aircraft at 40 m/s turns at 60° of bank. What is its turn radius? (r = v² / (g tan φ), g = 9.81 m/s²)', s: ['r = v² / (g tan φ)', '= 40² / (9.81 × 1.732)', '≈ 94.2 m'], e: 'Steep banks give tight turns — but at the cost of a load factor of 2 and a 41% higher stall speed.', h: 'tan 60° ≈ 1.732.' },
    uz: { p: '40 m/s tezlikdagi samolyot 60° kren bilan burilmoqda. Uning burilish radiusi qancha? (r = v² / (g tan φ), g = 9.81 m/s²)', s: ['r = v² / (g tan φ)', '= 40² / (9.81 × 1.732)', '≈ 94.2 m'], e: 'Tik krenlar qisqa burilishlar beradi — lekin buning evaziga yuklama koeffitsiyenti 2 ga yetadi va oqim uzilish tezligi 41% ortadi.', h: 'tan 60° ≈ 1.732.' },
  },
]);

export const xStall: Lesson = {
  id: 'x-stall',
  title: 'Stalling and Load Factor',
  tagline: 'When a wing stops lifting',
  level: 3,
  hook: 'A stall has nothing to do with the engine. A glider can stall, and so can a jet at full power — if its wing meets the air at too steep an angle.',
  teaser: 'Next time: the race down the runway — how far an aircraft needs to take off.',
  concepts: [
    { heading: 'What a stall is', body: 'Past the **critical angle of attack** (about 15°), the airflow **separates** from the upper surface and lift drops sharply. A stall depends on the **angle**, not the speed: a wing can stall at any speed.' },
    { heading: 'Stall speed', body: 'In level flight the slowest speed at which the wing can hold the weight is **v_s1 = √(2W / (ρSC_Lmax))**. It rises with weight and falls with **flaps**, which increase C_Lmax.' },
    { heading: 'Load factor', body: 'The **load factor n = L / W**. In a level turn **n = 1 / cos φ**: 2 at 60° of bank. The stall speed rises to **v_s = v_s1 √n**, so steep turns at low speed are dangerous.' },
    { heading: 'Recognising and recovering', body: 'Warnings include a **stall horn**, buffeting and sloppy controls. Recovery: **lower the nose** to reduce the angle of attack, add power, level the wings and climb gently.' },
  ],
  formulas: [
    {
      name: 'Stall speed under load',
      expr: 'v_s = v_s1 √n',
      vars: [
        { sym: 'v_s', meaning: 'stall speed at load factor n', unit: 'm/s' },
        { sym: 'v_s1', meaning: 'stall speed in level flight (n = 1)', unit: 'm/s' },
        { sym: 'n', meaning: 'load factor, L / W', unit: '—' },
      ],
      note: 'Level turn: n = 1 / cos φ. Level flight: v_s1 = √(2W / (ρSC_Lmax)).',
    },
  ],
  visual: { kind: 'aero', params: { mode: 'lift' }, caption: 'Raise the angle of attack step by step. Lift climbs steadily — then, past the critical angle, the flow breaks away and lift collapses.' },
  worked: {
    title: 'Stall speed in a steep turn',
    steps: ['Level stall speed v_s1 = 25 m/s', 'At 60° of bank: n = 1 / cos 60° = 2', 'v_s = v_s1 √n = 25 × √2', 'v_s ≈ 35.4 m/s, about 41% higher'],
  },
  objectives: ['Explain what causes a stall and why it depends on angle of attack', 'Calculate load factor in pull-ups and level turns', 'Use v_s = v_s1 √n and describe stall warning and recovery'],
  realWorld: 'Airliners carry “stick shakers” that vibrate the pilots’ controls as the stall approaches, and many push the nose down automatically if the angle of attack becomes too high.',
  questions: stQs.questions,
  review: ['Stall: angle of attack past the critical angle (about 15°).', 'Load factor n = L / W; in a level turn n = 1 / cos φ.', 'Stall speed rises as √n; flaps lower it.', 'Recover by lowering the nose first, then adding power.'],
};

export const xStallUz: LessonPack = {
  c: [
    ['Oqim uzilishi nima', '**Kritik hujum burchagidan** (taxminan 15°) keyin havo oqimi yuqori sirtdan **ajraladi** va koʻtarish kuchi keskin tushadi. Oqim uzilishi tezlikka emas, **burchakka** bogʻliq: qanotda istalgan tezlikda oqim uzilishi mumkin.'],
    ['Oqim uzilish tezligi', 'Gorizontal parvozda qanot ogʻirlikni ushlab tura oladigan eng kichik tezlik **v_s1 = √(2W / (ρSC_Lmax))**. U ogʻirlik bilan ortadi va C_Lmax ni oshiradigan **zakrilkalar** bilan kamayadi.'],
    ['Yuklama koeffitsiyenti', '**Yuklama koeffitsiyenti n = L / W**. Gorizontal burilishda **n = 1 / cos φ**: 60° krenda 2 ga teng. Oqim uzilish tezligi **v_s = v_s1 √n** gacha ortadi, shuning uchun kichik tezlikdagi tik burilishlar xavfli.'],
    ['Aniqlash va chiqish', 'Ogohlantirishlarga **oqim uzilishi signali**, titrash va boʻsh boshqaruv kiradi. Chiqish: hujum burchagini kamaytirish uchun **burunni tushiring**, quvvat bering, qanotlarni tekislang va ohista koʻtariling.'],
  ],
  f: [{ n: 'Yuklama ostidagi oqim uzilish tezligi', v: ['n yuklama koeffitsiyentidagi oqim uzilish tezligi', 'gorizontal parvozdagi oqim uzilish tezligi (n = 1)', 'yuklama koeffitsiyenti, L / W'], note: 'Gorizontal burilish: n = 1 / cos φ. Gorizontal parvoz: v_s1 = √(2W / (ρSC_Lmax)).' }],
  cap: 'Hujum burchagini bosqichma-bosqich oshiring. Koʻtarish kuchi bir tekis oʻsadi — soʻng kritik burchakdan keyin oqim ajralib, koʻtarish kuchi keskin tushadi.',
  w: { t: 'Tik burilishdagi oqim uzilish tezligi', s: ['Gorizontal oqim uzilish tezligi v_s1 = 25 m/s', '60° krenda: n = 1 / cos 60° = 2', 'v_s = v_s1 √n = 25 × √2', 'v_s ≈ 35.4 m/s, taxminan 41% yuqori'] },
  obj: ['Oqim uzilishiga nima sabab boʻlishini va nima uchun u hujum burchagiga bogʻliqligini tushuntirish', 'Yuqoriga tortish va gorizontal burilishlarda yuklama koeffitsiyentini hisoblash', 'v_s = v_s1 √n dan foydalanish va oqim uzilishi ogohlantirishi hamda undan chiqishni tasvirlash'],
  rw: 'Avialaynerlarda oqim uzilishi yaqinlashganda uchuvchilar shturvalini titratadigan “shturval silkitgich” bor, koʻplari esa hujum burchagi juda katta boʻlsa burunni avtomatik ravishda pastga bosadi.',
  r: ['Oqim uzilishi: hujum burchagi kritik burchakdan (taxminan 15°) oshadi.', 'Yuklama koeffitsiyenti n = L / W; gorizontal burilishda n = 1 / cos φ.', 'Oqim uzilish tezligi √n baravar ortadi; zakrilkalar uni kamaytiradi.', 'Avval burunni tushirib, soʻng quvvat berib chiqing.'],
  hk: 'Oqim uzilishining dvigatelga hech qanday aloqasi yoʻq. Planerda ham, toʻliq quvvatdagi reaktiv samolyotda ham — agar uning qanoti havoga juda tik burchak ostida duch kelsa — oqim uzilishi mumkin.',
  tz: 'Keyingi safar: uchish-qoʻnish yoʻlagidagi poyga — samolyot havoga koʻtarilishi uchun qancha masofa kerak.',
  q: stQs.uz,
};

export const NEW_AERO_1 = [
  { unitId: 'aerospace-u3', lesson: xStandardAtmosphere, uz: xStandardAtmosphereUz, title: 'Standart atmosfera', tagline: 'Koʻtarilgan sari havo qanday oʻzgaradi', prediction: { en: 'As an airliner climbs to 11 km, do you think the air outside gets warmer, colder, or stays the same?', uz: 'Avialayner 11 km ga koʻtarilganda, sizningcha, tashqaridagi havo isiydimi, soviydimi yoki oʻzgarmaydimi?' } },
  { unitId: 'aerospace-u3', lesson: xAerofoils, uz: xAerofoilsUz, title: 'Aerodinamik profillar', tagline: 'Havoni koʻtarish kuchiga aylantiradigan shakl', prediction: { en: 'Do you think a wing could still lift an aircraft if it were completely flat, like a plank?', uz: 'Sizningcha, qanot taxta kabi butunlay yassi boʻlsa ham samolyotni koʻtara oladimi?' } },
  { unitId: 'aerospace-u3', lesson: xStall, uz: xStallUz, title: 'Oqim uzilishi va yuklama koeffitsiyenti', tagline: 'Qanot koʻtarishdan toʻxtaganda', prediction: { en: 'Do you think an aircraft can stall while flying fast, or only when it flies too slowly?', uz: 'Sizningcha, samolyotda tez uchayotganda ham oqim uzilishi mumkinmi yoki faqat juda sekin uchganda?' } },
];
