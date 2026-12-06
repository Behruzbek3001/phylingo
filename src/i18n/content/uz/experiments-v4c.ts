import type { ExpPack } from '../pack';

const CON = 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?';

/** Uzbek text of the v4 experiments: pressure, specific heat, gas laws, double slit, induction, capacitor. */
export const experimentsV4c: Record<string, ExpPack> = {
  pressure: {
    intro: [
      'Suyuqlikdagi bosim yuqoridagi suyuqlik ogʻirligidan hosil boʻladi. Zichligi ρ boʻlgan suyuqlikda h chuqurlikdagi qoʻshimcha bosim p = ρ g h. U barcha yoʻnalishlarda bir xil taʼsir qiladi, shuning uchun zondni burish uni oʻzgartirmaydi.',
      'U shaklidagi manometr bosimni balandliklar farqi sifatida oʻlchaydi: zond bir tirsakdagi suvni pastga, ikkinchisidagini esa yuqoriga suradi. Suvli manometr uchun p = ρ g Δh, bunda ρ = 1000 kg/m³ — suv zichligi.',
    ],
    fm: ['suyuqlikda h chuqurlikdagi bosim', 'suvli manometrdan topilgan bosim', 'h chuqurlikdagi zond uchun manometr koʻrsatkichi'],
    as: ['Suyuqlik tinch turibdi va uning zichligi har qanday chuqurlikda bir xil.', 'Naychadagi havo sezilarli siqilmaydi, manometr esa eng yaqin millimetrgacha oʻqiladi.'],
    ins: [
      'Suyuqlikni oʻzgartirmang. Faqat zond chuqurligini oʻzgartiring.',
      'Manometrning ikki tirsagidagi balandliklar farqi.',
      'Har bir chuqurlikdagi koʻrsatkichni yozib oling. Kamida uch xil chuqurlikdan foydalaning.',
      'Chuqurlik ikki marta ortganda bosim qanday oʻzgaradi.',
      'Bosim chuqurlikka qanday bogʻliq va suyuqlik turi qanday farq qiladi.',
    ],
    hyp: { p: 'Zond xuddi shu suyuqlikda ikki marta chuqurroqqa tushirildi. Unga taʼsir etuvchi bosim…', o: ['ikki marta ortadi', 'oʻzgarmaydi', 'ikki marta kamayadi', 'toʻrt marta ortadi'], e: 'p = ρ g h: bir xil suyuqlikda p h ga proporsional.' },
    con: { p: CON, o: ['Bosim chuqurlikka toʻgʻri proporsional, zichroq suyuqlik esa xuddi shu chuqurlikda kattaroq bosim beradi', 'Bosim chuqurlikka bogʻliq emas', 'Bosim zond qaysi tomonga qaraganiga bogʻliq', 'Bosim sirt yaqinida eng katta'], e: 'Bosim ustuningiz chuqurlikka mutanosib oʻsadi: bitta suyuqlik uchun p / h = ρ g oʻzgarmas.' },
    q: {
      'lab-pressure-s1': { p: 'Dengiz sathidan 10 m pastda qoʻshimcha bosim qancha? (ρ = 1030 kg/m³, g = 9.81 m/s²)', o: ['taxminan 101 000 Pa', 'taxminan 10 300 Pa', 'taxminan 1010 Pa', 'taxminan 1 010 000 Pa'], e: 'p = ρ g h = 1030 × 9.81 × 10 ≈ 101 000 Pa, yaʼni taxminan yana bir atmosfera.', h: 'p = ρ g h dan h ni metrda olib foydalaning.' },
      'lab-pressure-s2': { p: 'Toʻgʻon pastki qismida yuqorisiga qaraganda qalinroq quriladi, chunki suv bosimi pastda eng katta.', e: 'Bosim chuqurlik bilan ortadi, shuning uchun toʻgʻonning har bir kvadrat metriga taʼsir etuvchi kuch pastda eng katta.', h: 'p h bilan qanday oʻzgaradi?' },
    },
    tryThis: ['Zondni 30 cm da ushlab, uni yuqoriga, yon tomonga va pastga qarating: koʻrsatkich oʻzgaradimi?', 'Xuddi shu chuqurlikda suv va shoʻr suvni solishtiring: bosimlar necha marta farq qiladi?'],
    uses: 'Toʻgʻon devorlari, suv osti kemalari korpuslari va gʻavvoslarning chuqurlik oʻlchagichlari p = ρ g h asosida loyihalanadi; hamshiralar ham tomchilatgich xaltasini balandroq koʻtarib, suyuqlikni venaga itarishda xuddi shu gʻoyadan foydalanadi.',
  },
  'specific-heat': {
    intro: [
      'Materialning solishtirma issiqlik sigʻimi c — uning 1 kg ini 1 °C ga isitish uchun kerak boʻladigan energiya. Suvniki juda katta: 4180 J/(kg·°C), shuning uchun u sekin isiydi.',
      'Aralashtirish usulida metall namuna qaynoq suvda 100 °C gacha isitiladi va tezda izolyatsiyalangan idishdagi (kalorimetrdagi) sovuq suvga oʻtkaziladi. Agar issiqlik chiqib ketmasa, metallning sovishda yoʻqotgan energiyasi suvning isishda olgan energiyasiga teng.',
    ],
    fm: ['m massaning haroratini oʻzgartirish uchun energiya', 'metall yoʻqotgan energiya = suv olgan energiya', 'metallning solishtirma issiqlik sigʻimi'],
    as: ['Namuna qaynoq suvdan chiqqanda 100 °C da boʻladi va oʻzi bilan issiq suv olib oʻtmaydi.', 'Idishning oʻzi issiqlik yutmaydi. Qopqoq va izolyatsiya bilan ham issiqlikning taxminan 3% chiqib ketadi; ochiq idishdan esa taxminan 20%.'],
    ins: [
      'Metall, suv massasi va idishni oʻzgartirmang. Faqat namuna massasini oʻzgartiring.',
      'Kalorimetrdagi termometr — u koʻtarilishdan toʻxtaguncha.',
      'Namunani oʻtkazing, aralashtiring va eng yuqori haroratni yozib oling. Kamida uch xil massadan foydalaning.',
      'Harorat ortishi namuna massasiga qarab qanday oʻzgaradi.',
      'Metallning solishtirma issiqlik sigʻimi va issiqlik yoʻqotishlari unga qanday taʼsir qilishi.',
    ],
    hyp: { p: 'Xuddi shu qizdirilgan metallning ogʻirroq boʻlagi xuddi shu sovuq suvga tashlandi. Suvning oxirgi harorati…', o: ['yuqoriroq boʻladi', 'pastroq boʻladi', 'oʻzgarmaydi', 'aynan 100 °C boʻladi'], e: 'Ogʻirroq boʻlak 100 °C da koʻproq energiya olib keladi, shuning uchun suvni koʻproq isitadi.' },
    con: { p: CON, o: ['Metall yoʻqotgan energiya suv olgan energiyaga teng, shuning uchun harorat ortishidan c topiladi; issiqlik yoʻqotishlari qiymatni kamaytirib yuboradi', 'Barcha metallar suvni bir xil isitadi', 'Harorat ortishi namuna massasiga bogʻliq emas', 'Issiqlik yoʻqotishlari c qiymatini oshirib yuboradi'], e: 'Bitta metall uchun har bir urinish deyarli bir xil c beradi. Ochiq idishda qiymatlar qabul qilingan qiymatdan yanada pastroq boʻladi, chunki energiya suvga yetib kelmasdan chiqib ketadi.' },
    q: {
      'lab-specific-heat-s1': { p: '2.0 kg suvni 20 °C dan 70 °C gacha isitish uchun qancha energiya kerak? (c = 4180 J/(kg·°C))', o: ['418 000 J', '209 000 J', '836 000 J', '8360 J'], e: 'E = m c ΔT = 2.0 × 4180 × 50 = 418 000 J.', h: 'Avval ΔT = 70 − 20 ni toping.' },
      'lab-specific-heat-s2': { p: 'Massasi va berilgan energiyasi bir xil boʻlsa, qoʻrgʻoshin alyuminiydan koʻproq isiydi.', e: 'Qoʻrgʻoshinning c qiymati ancha kichik (900 ga nisbatan taxminan 130 J/(kg·°C)), shuning uchun xuddi shu energiya kattaroq harorat ortishini beradi.', h: 'ΔT = E / (m c) ga qarang.' },
    },
    tryThis: ['Bitta urinishni ochiq idish bilan takrorlang: c qiymatingiz qanchalik kamayadi?', 'Bir xil massali mis va alyuminiy namunalarni solishtiring: qaysi biri suvni koʻproq isitadi va nima uchun?'],
    uses: 'Muhandislar avtomobil radiatorlari va markaziy isitishda suvdan uning katta solishtirma issiqlik sigʻimi tufayli foydalanadi, tez qizishi kerak boʻlgan idishlar uchun esa bu qiymati kichik metallarni tanlaydi.',
  },
  'gas-laws': {
    intro: [
      'Gaz bosimi molekulalarning idish devorlariga urilishidan hosil boʻladi. Gazni xuddi shu haroratda ikki marta kichik hajmga siqsangiz, molekulalar devorlarga ikki marta koʻp uriladi va bosim ikki marta ortadi: p V oʻzgarmaydi (Boyl qonuni).',
      'Gaz hajmini oʻzgartirmasdan isitsangiz, molekulalar tezroq harakatlanadi, shuning uchun devorlarga kuchliroq va tez-tez uriladi. Bosim absolyut haroratga proporsional: p / T oʻzgarmaydi (bosim qonuni). Harorat kelvinda olinishi kerak: T(K) = θ(°C) + 273.15.',
    ],
    fm: ['Boyl qonuni (oʻzgarmas harorat)', 'bosim qonuni (oʻzgarmas hajm, T kelvinda)', 'birlashgan gaz qonuni'],
    as: ['Havo ideal gaz kabi oʻzini tutadi va shpritsdan chiqib ketmaydi.', 'Hajm sekin oʻzgartiriladi, shuning uchun havo xona haroratida (20 °C) qoladi.'],
    ins: [
      'Haroratni oʻzgartirmang. Faqat havo hajmini oʻzgartiring.',
      'Bosim oʻlchagich.',
      'Har bir hajmdagi bosimni yozib oling. Kamida uch xil hajmdan foydalaning. Soʻng porshenni mahkamlab, turli haroratlardagi bosimni ham yozib olishingiz mumkin.',
      'Hajm ikki marta kamayganda bosim qanday oʻzgaradi.',
      'Bosim hajmga va haroratga qanday bogʻliq.',
    ],
    hyp: { p: 'Shpritsdagi havo xuddi shu haroratda ikki marta kichik hajmga siqildi. Uning bosimi…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'Boyl qonuni: p V oʻzgarmas, shuning uchun V ni ikki marta kamaytirish p ni ikki marta oshiradi.' },
    con: { p: CON, o: ['Oʻzgarmas haroratda bosim hajmga teskari proporsional, shuning uchun p V oʻzgarmaydi', 'Bosim hajmga toʻgʻri proporsional', 'Bosim hajmga bogʻliq emas', 'Hajmni ikki marta kamaytirish bosimni ikki marta kamaytiradi'], e: 'Oʻzgarmas haroratdagi har bir urinishda p V ustuningiz bir xil — datchik oʻlchaydigan 0.1 kPa aniqlikda.' },
    q: {
      'lab-gas-laws-s1': { p: '100 kPa bosimdagi gaz oʻzgarmas hajmda 27 °C dan 327 °C gacha isitildi. Uning yangi bosimi qancha?', o: ['200 kPa', '1210 kPa', '100 kPa', '50 kPa'], e: 'Kelvinda hisoblang: 300 K dan 600 K gacha T ikki marta ortadi, demak p ham ikki marta ortib, 200 kPa boʻladi.', h: 'Avval ikkala haroratni kelvinga oʻtkazing.' },
      'lab-gas-laws-s2': { p: 'Absolyut nol, 0 K — ideal gaz hech qanday bosim bermaydigan harorat.', e: 'p kelvindagi T ga proporsional, shuning uchun p ning T ga bogʻliqlik chizigʻi p = 0 ni 0 K da (−273.15 °C) kesib oʻtadi.', h: 'p–T grafigini p = 0 gacha davom ettiring.' },
    },
    tryThis: ['Porshenni 50 cm³ da mahkamlang va vannani 0 °C dan 100 °C gacha isiting: p / T oʻzgarmay qoladimi?', 'Xona haroratida bosim taxminan 200 kPa boʻladigan hajmni toping.'],
    uses: 'Velosiped nasoslari, gʻavvoslar ballonlari, avtomobil shinalari va meteorologik sharlar gaz qonunlariga boʻysunadi; shina bosimi sovuq holatda tekshiriladi, chunki shina qiziganda bosim ortadi.',
  },
  'double-slit': {
    intro: [
      'Lazer nuri bir-biridan d masofadagi ikkita tor tirqishdan oʻtadi. Tirqishlar bir xil fazada tebranadigan ikki manba vazifasini bajaradi va ularning toʻlqinlari ekranda ustma-ust tushgan joyda interferensiya yuz beradi: toʻlqinlar bir fazada kelgan joyda yorugʻ, bir-birini soʻndirgan joyda qorongʻi polosalar hosil boʻladi.',
      'Ekran d dan ancha katta D masofada boʻlsa, yorugʻ polosalar orasidagi masofa w = λ D / d. w, D va d ni oʻlchab, yorugʻlik toʻlqin uzunligi λ ni — metrning milliondan biridan ham kichik uzunlikni — ruletka va shtangensirkul bilan topish mumkin.',
    ],
    fm: ['polosalar orasidagi masofa', 'oʻlchovlaringizdan topilgan toʻlqin uzunligi', 'n-yorugʻ polosaning yoʻnalishi'],
    as: ['Tirqishlar tor, ekran esa tirqishlar orasidagi masofaga nisbatan juda uzoqda (D ≫ d).', 'Lazer bitta toʻlqin uzunligidagi yorugʻlik beradi va ikkala tirqish bitta nur bilan yoritiladi.'],
    ins: [
      'Lazer va tirqishlarni oʻzgartirmang. Faqat ekrangacha boʻlgan D masofani oʻzgartiring.',
      'Ekrandagi yorugʻ polosalar orasidagi masofa.',
      'Oʻnta polosa oraligʻini oʻlchang, soʻng yozib oling. Kamida uch xil masofadan foydalaning.',
      'D ikki marta ortganda polosalar orasidagi masofa qanday oʻzgaradi.',
      'w D ga qanday bogʻliq va lazerning toʻlqin uzunligi qancha.',
    ],
    hyp: { p: 'Ekran tirqishlardan ikki marta uzoqroqqa surildi. Polosalar orasidagi masofa…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'w = λ D / d: λ va d oʻzgarmasa, w D ga proporsional.' },
    con: { p: CON, o: ['Polosalar orasidagi masofa ekrangacha boʻlgan masofaga toʻgʻri proporsional — w = λ D / d bashorat qilganidek', 'Polosalar orasidagi masofa ekrangacha boʻlgan masofaga bogʻliq emas', 'Polosalar orasidagi masofa ekrangacha boʻlgan masofaga teskari proporsional', 'Ekranni surish yorugʻlikning toʻlqin uzunligini oʻzgartiradi'], e: 'Bitta lazer va bitta juft tirqish uchun w / D qiymatlaringiz bir xil: bu oʻzgarmas son — λ / d.' },
    q: {
      'lab-double-slit-s1': { p: 'Qizil yorugʻlik (λ = 650 nm) bir-biridan 0.20 mm uzoqlikdagi tirqishlardan oʻtib, 2.0 m uzoqlikdagi ekranga tushadi. Polosalar orasidagi masofa qancha?', o: ['6.5 mm', '0.65 mm', '65 mm', '3.2 mm'], e: 'w = λ D / d = 650 × 10⁻⁹ × 2.0 / (0.20 × 10⁻³) = 6.5 × 10⁻³ m = 6.5 mm.', h: 'Avval nanometr va millimetrlarni metrga aylantiring.' },
      'lab-double-slit-s2': { p: 'Boshqa hamma narsa oʻzgarmagan holda qizil oʻrniga koʻk yorugʻlikdan foydalanish polosalarni bir-biriga yaqinlashtiradi.', e: 'Koʻk yorugʻlikning toʻlqin uzunligi qisqaroq, w esa λ ga proporsional.', h: 'Qaysi rangning toʻlqin uzunligi qisqaroq?' },
    },
    tryThis: ['Xuddi shu D va d da qizil lazerdan koʻk lazerga oʻting: polosalar qanchalik yaqinlashadi?', 'Tirqishlar orasidagi masofani ikki marta kamaytiring: polosalar orasidagi masofa bilan nima boʻladi?'],
    uses: 'Xuddi shu interferensiya interferometrlarda juda kichik masofalarni oʻlchashda, linzaning qanchalik tekisligini tekshirishda va gravitatsion toʻlqinlarni ilk bor qayd etgan detektorlarda qoʻllaniladi.',
  },
  induction: {
    intro: [
      'Gʻaltak orqali oʻtuvchi magnit oqimi oʻzgarganda unda EYK induksiyalanadi (Faradey qonuni): ε = −N ΔΦ / Δt. Magnitni tezroq harakatlantirish oqimni qisqaroq vaqtda oʻzgartiradi, shuning uchun EYK kattaroq boʻladi; oʻramlari koʻp gʻaltak esa koʻproq EYK yigʻadi.',
      'Induksiyalangan EYK uni keltirib chiqargan oʻzgarishga qarshilik qiladi (Lens qoidasi). Magnit gʻaltakka kirayotganda EYK bir ishorada, chiqayotganda esa qarama-qarshi ishorada boʻladi. Magnitni teskari aylantirish ikkalasini ham teskarisiga oʻzgartiradi.',
    ],
    fm: ['Faradey qonuni (minus ishorasi — Lens qoidasi)', 'v tezlik bilan oʻtayotgan magnit uchun EYK ning eng katta qiymati'],
    as: ['Magnit gʻaltak oʻqi boʻylab oʻzgarmas tezlikda harakatlanadi.', 'Maʼlumot yozgich deyarli tok olmaydi, shuning uchun u EYK ni oʻlchaydi.'],
    ins: [
      'Gʻaltak va magnitni oʻzgartirmang. Faqat magnit tezligini oʻzgartiring.',
      'Magnit kirib-chiqayotganda EYK grafigi va asbob strelkasi.',
      'Magnitni oʻtkazing, soʻng EYK ning eng katta qiymatini yozib oling. Kamida uch xil tezlikdan foydalaning.',
      'Tezlik ikki marta ortganda EYK ning eng katta qiymati qanday oʻzgaradi.',
      'Induksiyalangan EYK tezlikka va oʻramlar soniga qanday bogʻliq.',
    ],
    hyp: { p: 'Magnit gʻaltakdan ikki marta tezroq oʻtkazildi. EYK ning eng katta qiymati…', o: ['ikki marta ortadi', 'oʻzgarmaydi', 'ikki marta kamayadi', 'toʻrt marta ortadi'], e: 'Oqim xuddi shuncha miqdorga ikki marta qisqa vaqtda oʻzgaradi, shuning uchun ΔΦ / Δt — va u bilan birga EYK — ikki marta ortadi.' },
    con: { p: CON, o: ['EYK ning eng katta qiymati magnit tezligiga proporsional, oʻramlar koʻpaysa EYK ham ortadi', 'EYK tezlikka bogʻliq emas', 'Tezroq magnit kichikroq EYK beradi', 'EYK faqat magnit gʻaltak ichida tinch turganda paydo boʻladi'], e: 'Bitta gʻaltak uchun EYK ning eng katta qiymati ustuni tezlikka mutanosib oʻsadi: ε ∝ N v.' },
    q: {
      'lab-induction-s1': { p: 'Gʻaltak ichida tinch turgan magnit…', o: ['EYK hosil qilmaydi, chunki oqim oʻzgarmayapti', 'katta oʻzgarmas EYK hosil qiladi', 'vaqt oʻtishi bilan ortib boradigan EYK hosil qiladi', 'faqat oʻramlar koʻp boʻlsa EYK hosil qiladi'], e: 'EYK faqat gʻaltak orqali oʻtuvchi oqim oʻzgarayotgan paytdagina induksiyalanadi.', h: 'Faradey qonuni ΔΦ / Δt ga bogʻliq.' },
      'lab-induction-s2': { p: 'Magnitni janubiy qutbi oldinda kiradigan qilib teskari aylantirish induksiyalangan EYK ni teskarisiga oʻzgartiradi.', e: 'Endi oqim teskari tomonga oʻzgaradi, shuning uchun Lens qoidasiga koʻra EYK ham teskarisiga oʻzgaradi.', h: 'Simulyatsiyada sinab koʻring.' },
    },
    tryThis: ['Janubiy qutbni oldinga qoʻying: grafik bilan nima boʻladi?', '0.5 m/s tezlikda 100 va 400 oʻramni solishtiring: eng katta qiymat necha marta oʻzgaradi?'],
    uses: 'Elektr stansiyalari generatorlari, velosiped dinamolari, induksion plitalar, simsiz telefon zaryadlagichlari va elektrogitara datchiklari elektromagnit induksiya asosida ishlaydi.',
  },
  capacitor: {
    intro: [
      'Kondensator — izolyator bilan ajratilgan ikki oʻtkazgich. Yuzasi A boʻlgan, bir-biridan d masofadagi ikki yassi plastina uchun C = ε₀ εr A / d, bunda ε₀ = 8.85 × 10⁻¹² F/m, εr esa plastinalar orasidagi moddaning nisbiy dielektrik singdiruvchanligi (havo uchun 1.0).',
      'Yaqinroq plastinalar xuddi shu kuchlanishda koʻproq zaryad saqlaydi, shuning uchun C d ga teskari proporsional. Plastinalar orasidagi polietilen yoki slyuda kabi izolyator C ni εr marta oshiradi. Bunday kichik sigʻimlar pikofaradlarda oʻlchanadi: 1 pF = 10⁻¹² F.',
    ],
    fm: ['yassi kondensator sigʻimi', 'V kuchlanishda saqlanadigan zaryad', 'faqat d oʻzgarsa, oʻzgarmaydi'],
    as: ['Plastinalar oraliqqa nisbatan ancha keng, shuning uchun ular orasidagi maydon bir jinsli va chekka effektlarini hisobga olmasa boʻladi.', 'Modda butun oraliqni toʻldiradi, oʻlchov asbobi esa simlari ulangan holda nolga keltirilgan.'],
    ins: [
      'Plastinalar orasidagi moddani oʻzgartirmang. Faqat ular orasidagi masofani oʻzgartiring.',
      'Sigʻim oʻlchagich.',
      'Har bir masofadagi sigʻimni yozib oling. Kamida uch xil masofadan foydalaning.',
      'Masofa ikki marta ortganda sigʻim qanday oʻzgaradi.',
      'C d ga qanday bogʻliq va plastinalar orasidagi modda nima qiladi.',
    ],
    hyp: { p: 'Plastinalar orasidagi masofa ikki marta oshirildi. Sigʻim…', o: ['ikki marta kamayadi', 'ikki marta ortadi', 'oʻzgarmaydi', 'toʻrt marta kamayadi'], e: 'C = ε₀ εr A / d, shuning uchun C d ga teskari proporsional.' },
    con: { p: CON, o: ['Sigʻim plastinalar orasidagi masofaga teskari proporsional, ular orasidagi izolyator esa sigʻimni oshiradi', 'Sigʻim masofaga toʻgʻri proporsional', 'Sigʻim masofaga bogʻliq emas', 'Plastinalar orasiga izolyator qoʻyish sigʻimni kamaytiradi'], e: 'Bitta modda uchun C × d ustuningiz bir xil: bu oʻzgarmas son — ε₀ εr A.' },
    q: {
      'lab-capacitor-s1': { p: '100 pF li havo kondensatori plastinalarini surmasdan εr = 3.0 boʻlgan modda bilan toʻldirildi. Uning yangi sigʻimi qancha?', o: ['300 pF', '33 pF', '100 pF', '103 pF'], e: 'C εr ga proporsional: 3.0 × 100 = 300 pF.', h: 'C = ε₀ εr A / d da εr qayerda turganiga qarang.' },
      'lab-capacitor-s2': { p: 'Baʼzi klaviaturalar tugma bosilganini sezadi: tugmani bosish ikki plastinani yaqinlashtirib, sigʻimni oʻzgartiradi.', e: 'd kichiklashganda C ortadi va sxema bu oʻzgarishni sezadi.', h: 'd kichiklashganda C bilan nima boʻladi?' },
    },
    tryThis: ['2 mm da plastinalar orasiga slyuda qoʻying: havoga nisbatan C necha marta ortadi?', 'Havo kondensatori taxminan 100 pF koʻrsatadigan masofani toping.'],
    uses: 'Sensorli ekranlar, klaviatura tugmalari, mikrofonlar va samolyotlardagi yoqilgʻi oʻlchagichlar ikki plastina orasidagi oraliq yoki modda oʻzgarganda sigʻim oʻzgarishini sezadi.',
  },
};
