import type { ExpPack } from '../pack';

const CON = 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?';

/** Uzbek text of the v4 experiments: mass–spring, ripple tank, circuits, charges, force on a wire, reflection. */
export const experimentsV4b: Record<string, ExpPack> = {
  'mass-spring': {
    intro: [
      'Prujinaga osilgan yuk muvozanat holati atrofida yuqoriga va pastga tebranadi. Bitta toʻliq tebranish vaqti — davr T. Guk qonuniga boʻysunadigan prujina uchun T = 2π √(m / k): ogʻirroq yuk yoki yumshoqroq prujina davrni uzaytiradi.',
      'Prujina elastiklik chegarasidan chiqmasa, davr yukni qanchalik pastga tortganingizga bogʻliq emas. Aniq oʻlchash uchun yuk qoʻzgʻalmas belgidan oʻtishini kuzatib, oʻnta tebranishni sanang, soʻng umumiy vaqtni oʻnga boʻling.',
    ],
    fm: ['prujinadagi yukning tebranish davri', 'oʻnta tebranish vaqtidan topilgan davr', 'oʻlchangan davrdan prujina bikrligi'],
    as: ['Prujina yengil va butun harakat davomida Guk qonuniga boʻysunadi.', 'Havo qarshiligi va ishqalanish yoʻq, shuning uchun tebranishlar soʻnmaydi.'],
    ins: [
      'Bitta prujinadan foydalaning va faqat massani oʻzgartiring.',
      'Yukning qizil belgidan oʻtishi va sekundomer.',
      'Yukni qoʻyib yuboring va sekundomer oʻnta tebranishni sanashini kuting, soʻng yozib oling. Kamida uch xil massadan foydalaning.',
      'Massa toʻrt marta ortganda davr qanday oʻzgaradi.',
      'Davr massaga qanday bogʻliq va bu k haqida nimani bildiradi.',
    ],
    hyp: { p: 'Prujinadagi yuk massasi toʻrt marta oshirildi. Davr bilan nima boʻladi?', o: ['Ikki marta ortadi', 'Toʻrt marta uzayadi', 'Oʻzgarmaydi', 'Ikki marta kamayadi'], e: 'T = 2π √(m / k), demak T √m ga proporsional: massa toʻrt marta ortsa, davr √4 = 2 marta ortadi.' },
    con: { p: CON, o: ['Davr massaning kvadrat ildiziga proporsional, shuning uchun T² m ga proporsional', 'Davr massaga toʻgʻri proporsional', 'Davr massaga bogʻliq emas', 'Ogʻirroq yuk tezroq tebranadi'], e: 'T² ustuningiz massaga mutanosib oʻsadi: T² = (4π² / k) m — koordinata boshidan oʻtuvchi toʻgʻri chiziq.' },
    q: {
      'lab-mass-spring-s1': { p: 'Prujinadagi 0.50 kg li yukning davri 1.0 s. Prujina bikrligi qancha? (π² ≈ 9.87 deb oling.)', o: ['taxminan 20 N/m', 'taxminan 5 N/m', 'taxminan 2 N/m', 'taxminan 40 N/m'], e: 'k = 4π² m / T² = 4 × 9.87 × 0.50 / 1.0² ≈ 19.7 N/m.', h: 'T = 2π √(m / k) ni k ga nisbatan yeching.' },
      'lab-mass-spring-s2': { p: 'Yukni qoʻyib yuborishdan oldin pastroqqa tortish davrni uzaytiradi.', e: 'Guk qonuniga boʻysunadigan prujinada davr har qanday amplitudada bir xil: yuk uzoqroq yoʻl bosadi, lekin tezroq harakatlanadi.', h: 'T = 2π √(m / k) ga qarang: unda amplituda bormi?' },
    },
    tryThis: ['Bir xil yuk bilan amplitudani 2 cm dan 8 cm gacha oʻzgartiring: davr oʻzgaradimi?', 'Xuddi shu yuklar bilan qattiq prujinadan foydalaning: davrlar necha marta qisqaradi?'],
    uses: 'Avtomobil amortizatorlari, tarozi prujinalari va zilzilada tebranadigan binolar prujinadagi yuk kabi tebranadi; muhandislar davr xavfsiz va qulay boʻlishi uchun k va m ni tanlaydi.',
  },
  waves: {
    intro: [
      'Toʻlqin vannasida tebranuvchi sterjen sayoz suvda toʻgʻri toʻlqinlar hosil qiladi. Vanna orqali oʻtgan yorugʻlik har bir toʻlqin choʻqqisini pastdagi ekranda yorugʻ chiziq qilib koʻrsatadi. Toʻlqin chastotasida chaqnaydigan stroboskop manzarani qotib qolgandek koʻrsatadi, shuning uchun uni chizgʻich bilan oʻlchash mumkin.',
      'Toʻlqin tezligini u tarqalayotgan muhit belgilaydi, bu yerda — suv chuqurligi. Chastotani esa manba belgilaydi. v = f λ boʻlgani uchun bir xil chuqurlikda yuqoriroq chastota qisqaroq toʻlqin uzunligini beradi.',
    ],
    fm: ['toʻlqin tenglamasi', 'n ta butun toʻlqinning L uzunligidan toʻlqin uzunligi', 'toʻlqin davri'],
    as: ['Bir xil chuqurlikda barcha chastotalar bir xil tezlikda tarqaladi: 5 mm da 0.20 m/s va 15 mm da 0.30 m/s.', 'Stroboskop toʻlqin chastotasiga aynan mos keladi, shuning uchun qotgan manzara haqiqiy manzaraning oʻzi.'],
    ins: [
      'Chuqurlikni oʻzgartirmang. Faqat tebranuvchi sterjen chastotasini oʻzgartiring.',
      'Yorugʻ chiziqlar (choʻqqilar) orasidagi masofa.',
      'Toʻlqinlarni qotiring, chizgʻichdan bir nechta toʻlqin uzunligini oʻqing, soʻng yozib oling. Kamida uch xil chastotadan foydalaning.',
      'Chastota ikki marta ortganda toʻlqin uzunligi qanday oʻzgaradi.',
      'Toʻlqin uzunligi chastotaga qanday bogʻliq va tezlik oʻzgaradimi.',
    ],
    hyp: { p: 'Tebranuvchi sterjen xuddi shu chuqurlikda ikki marta tezroq tebrantirildi. Toʻlqin uzunligi…', o: ['ikki marta kamayadi', 'ikki marta ortadi', 'oʻzgarmaydi', 'toʻrt marta qisqaradi'], e: 'Tezlikni chuqurlik belgilaydi, shuning uchun λ = v / f: f ni ikki marta oshirish λ ni ikki marta kamaytiradi.' },
    con: { p: CON, o: ['Bir xil chuqurlikda toʻlqin tezligi oʻzgarmaydi, shuning uchun toʻlqin uzunligi chastotaga teskari proporsional', 'Toʻlqin uzunligi chastotaga toʻgʻri proporsional', 'Chastotani oshirish toʻlqinlarni tezroq tarqatadi', 'Toʻlqin uzunligi chastotaga bogʻliq emas'], e: 'Bir xil chuqurlikda f λ ustuningiz har bir chastota uchun bir xil: tezlikni muhit, chastotani esa manba belgilaydi.' },
    q: {
      'lab-waves-s1': { p: 'Chastotasi 4.0 Hz boʻlgan suv toʻlqinlarining uzunligi 6.0 cm. Ularning tezligi qancha?', o: ['0.24 m/s', '0.67 m/s', '24 m/s', '1.5 m/s'], e: 'v = f λ = 4.0 × 0.060 = 0.24 m/s.', h: 'Avval toʻlqin uzunligini metrga aylantiring.' },
      'lab-waves-s2': { p: 'Toʻlqinlar chuqur suvdan sayoz suvga oʻtganda ularning chastotasi oʻzgaradi.', e: 'Chastotani manba belgilaydi va u oʻzgarmaydi; sayozroq suvda tezlik ham, toʻlqin uzunligi ham kamayadi.', h: 'Toʻlqin chastotasini nima belgilaydi?' },
    },
    tryThis: ['Chastotani 6 Hz da qoldiring va ikki chuqurlik orasida almashtiring: toʻlqin uzunligi bilan nima boʻladi?', '15 mm suvda aynan 2.5 cm toʻlqin uzunligini beradigan chastotani toping.'],
    uses: 'Port loyihachilari toʻlqinqaytargichlarni toʻlqin vannalarida sinaydi, xuddi shu v = f λ esa tovush, radio va yorugʻlikning chastotasi bilan toʻlqin uzunligini bogʻlaydi.',
  },
  circuits: {
    intro: [
      'Ketma-ket zanjirda faqat bitta yoʻl bor, shuning uchun har bir elementdan bir xil tok oqadi, batareya kuchlanishi esa ular orasida taqsimlanadi. Umumiy qarshilik — yigʻindi: R = R₁ + R₂ + …',
      'Parallel zanjirda har bir tarmoq bevosita batareya qutblariga ulanadi, shuning uchun har bir tarmoq toʻliq kuchlanish oladi, tarmoqlardagi toklar esa qoʻshiladi. Yangi tarmoq zaryadga yana bir yoʻl beradi, shuning uchun umumiy qarshilik kamayadi: 1 / R = 1 / R₁ + 1 / R₂ + …',
    ],
    fm: ['ketma-ket ulangan rezistorlar', 'parallel ulangan rezistorlar', 'batareyadan olinadigan tok'],
    as: ['6.0 V li batareya ideal: uning ichki qarshiligi yoʻq.', 'Ampermetr va voltmetr oʻzlari oʻlchayotgan tok yoki kuchlanishni oʻzgartirmaydi.'],
    ins: [
      'Bitta ulanish usulini tanlang va rezistorlar sonini oʻzgartiring.',
      'Ampermetr, voltmetr va har bir tarmoqdagi tok.',
      '1 tadan 4 tagacha rezistorni bitta usulda yozib oling, soʻng usulni almashtirib takrorlang. Kamida uch xil rezistor sonidan foydalaning.',
      'Har bir usulda rezistorlar sonini ikki marta oshirganda tok qanday oʻzgaradi.',
      'Nima uchun rezistorlarni ketma-ket va parallel qoʻshish qarama-qarshi taʼsir koʻrsatadi.',
    ],
    hyp: { p: 'Birinchisiga parallel qilib ikkinchi xuddi shunday rezistor ulandi. Batareyadan olinadigan tok…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'Har bir tarmoq toʻliq 6.0 V oladi va bir xil tok oʻtkazadi, shuning uchun umumiy tok ikki marta ortadi.' },
    con: { p: CON, o: ['Rezistorlarni ketma-ket qoʻshish umumiy qarshilikni oshiradi va tokni kamaytiradi; parallel qoʻshish esa umumiy qarshilikni kamaytiradi va tokni oshiradi', 'Har qanday rezistor qoʻshish tokni doim kamaytiradi', 'Ulanish usuli tokka taʼsir qilmaydi', 'Rezistorlarni parallel qoʻshish umumiy qarshilikni oshiradi'], e: 'Ketma-ket ulanganda zaryad har bir rezistordan oʻtishi kerak; parallel ulanganda har bir yangi tarmoq unga qoʻshimcha yoʻl boʻladi.' },
    q: {
      'lab-circuits-s1': { p: 'Ikkita 6 Ω li rezistor parallel ulangan. Ularning umumiy qarshiligi qancha?', o: ['3 Ω', '12 Ω', '6 Ω', '36 Ω'], e: '1 / R = 1/6 + 1/6 = 2/6, demak R = 3 Ω.', h: 'Teskari qiymatlarni qoʻshing.' },
      'lab-circuits-s2': { p: 'Uydagi chiroqlar parallel ulanadi: shunda har biri toʻliq tarmoq kuchlanishini oladi va alohida yoqiladi.', e: 'Har bir parallel tarmoq bevosita manbaga ulangan, shuning uchun bitta tarmoqni oʻchirish boshqalariga taʼsir qilmaydi.', h: 'Ketma-ket ulangan chiroqlar tizmasida bitta lampa kuyib qolsa nima boʻlishini oʻylang.' },
    },
    tryThis: ['4 ta ketma-ket va 4 ta parallel rezistorni solishtiring: toklar necha marta farq qiladi?', 'Ketma-ket rezistor qoʻshayotganda voltmetrga qarang: 6.0 V qanday taqsimlanadi?'],
    uses: 'Uy elektr tarmogʻida rozetkalar va chiroqlar parallel ulanadi, shunda har biri toʻliq kuchlanish oladi; ketma-ket ulanish saqlagichlar, kalitlar va bezak chiroqlari tizmalarida ishlatiladi.',
  },
  charges: {
    intro: [
      'Bir xil ishorali zaryadlar itarishadi, har xil ishoralilar esa tortishadi. Ikki kichik zaryadlangan shar orasidagi kuch kattaligi Kulon qonuni bilan aniqlanadi: F = k q₁ q₂ / r², bunda r — ularning markazlari orasidagi masofa, k = 8.99 × 10⁹ N·m²/C².',
      'Bu tortishish kabi teskari kvadrat qonuni: masofani ikki marta oshirsangiz, kuch toʻrt marta kamayadi. Sharlardan biri ostidagi sezgir kuch datchigi bir necha millinyutonli kuchlarni oʻlchaydi.',
    ],
    fm: ['Kulon qonuni', 'faqat r oʻzgarsa, oʻzgarmaydi'],
    as: ['Sharlar nuqtaviy zaryadlar kabi harakat qiladigan darajada kichik va havoga zaryad yoʻqotmaydi.', 'Yaqin atrofda boshqa zaryadlangan jism yoʻq.'],
    ins: [
      'Ikkala zaryadni oʻzgartirmang. Faqat markazlar orasidagi masofani oʻzgartiring.',
      'Kuch datchigining koʻrsatkichi.',
      'Har bir masofadagi kuchni yozib oling. Kamida uch xil masofadan foydalaning.',
      'Masofa ikki marta ortganda kuch qanday oʻzgaradi.',
      'Kuch masofaga qanday bogʻliq va F × r² ustuni nimani koʻrsatadi.',
    ],
    hyp: { p: 'Ikki zaryadlangan shar orasidagi masofa ikki marta oshirildi. Ular orasidagi kuch…', o: ['toʻrt marta kamayadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'ikki marta ortadi'], e: 'F ∝ 1 / r², shuning uchun r ni ikki marta oshirish F ni 2² = 4 ga boʻladi.' },
    con: { p: CON, o: ['Kuch masofa kvadratiga teskari proporsional, shuning uchun F × r² oʻzgarmaydi', 'Kuch masofaga teskari proporsional', 'Kuch masofaga bogʻliq emas', 'Sharlar uzoqlashgan sari kuch ortadi'], e: 'Bir juft zaryad uchun F × r² ustuningiz oʻzgarmaydi: bu oʻzgarmas son — k q₁ q₂.' },
    q: {
      'lab-charges-s1': { p: 'Bir-biridan 3 cm uzoqlikdagi ikki zaryad 36 mN kuch bilan itarishadi. Ular 6 cm uzoqlikda boʻlganda kuch qancha boʻladi?', o: ['9 mN', '18 mN', '72 mN', '144 mN'], e: 'r ni ikki marta oshirish F ni 4 ga boʻladi: 36 / 4 = 9 mN.', h: 'F ∝ 1 / r² ekanini eslang.' },
      'lab-charges-s2': { p: 'Masofa oʻzgarmasa, zaryadlardan birini ikki marta oshirish kuchni ikki marta oshiradi.', e: 'F = k q₁ q₂ / r² har bir zaryadga toʻgʻri proporsional.', h: 'Kulon qonunidagi kasrning suratiga qarang.' },
    },
    tryThis: ['Har xil ishorali zaryadlarga oʻting: kuchning kattaligi oʻzgaradimi yoki faqat yoʻnalishi?', 'q₁ ni ham, masofani ham ikki marta oshiring: kuch bilan nima boʻladi?'],
    uses: 'Elektrostatik kuchlar lazer printerlar va nusxa koʻchirish apparatlarida tonerni joylashtirishda, boʻyoqni avtomobil kuzoviga bir tekis yopishtiradigan purkagichlarda va tutun zarralarini tutib qoladigan moʻri filtrlarida qoʻllaniladi.',
  },
  'wire-force': {
    intro: [
      'Magnit maydonini kesib oʻtuvchi tokli simga F = B I L kuch taʼsir qiladi, bunda B — magnit maydon induksiyasi, I — tok kuchi, L — simning maydon ichidagi uzunligi. Kuch ham simga, ham maydonga perpendikulyar; uning yoʻnalishini chap qoʻl qoidasi beradi.',
      'Tok tarozisida magnit raqamli tarozi ustida turadi, sim esa uning ustiga mahkamlangan. Sim yuqoriga itarilganda magnit pastga xuddi shunday kuch bilan itariladi (Nyutonning uchinchi qonuni), shuning uchun tarozi koʻrsatkichining oʻzgarishi kuchni oʻlchaydi: F = Δm × g.',
    ],
    fm: ['maydonga perpendikulyar simga taʼsir etuvchi kuch', 'tarozi koʻrsatkichining oʻzgarishidan kuch', 'oʻlchangan kuchdan maydon induksiyasi'],
    as: ['Magnitlar orasidagi maydon bir jinsli, 0.10 T ga teng, oraliqdan tashqarida esa nolga teng.', 'Sim maydonga perpendikulyar, tarozi esa 0.01 g aniqlikda oʻlchaydi.'],
    ins: [
      'Magnit juftlari sonini oʻzgartirmang. Faqat tok kuchini oʻzgartiring.',
      'Tarozi koʻrsatkichining oʻzgarishi va kuch yoʻnalishi.',
      'Har bir tok kuchi uchun koʻrsatkichni yozib oling. Kamida uch xil tokdan foydalaning.',
      'Tok ikki marta ortganda kuch qanday oʻzgaradi.',
      'Kuch tokka qanday bogʻliq va B ning qiymati qancha.',
    ],
    hyp: { p: 'Simdagi tok ikki marta oshirildi. Simga taʼsir etuvchi kuch…', o: ['ikki marta ortadi', 'oʻzgarmaydi', 'ikki marta kamayadi', 'toʻrt marta ortadi'], e: 'F = B I L: B va L oʻzgarmasa, F I ga proporsional.' },
    con: { p: CON, o: ['Simga taʼsir etuvchi kuch tokka toʻgʻri proporsional, tok yoʻnalishini oʻzgartirish esa kuch yoʻnalishini oʻzgartiradi', 'Kuch tokka bogʻliq emas', 'Kuch tok kvadratiga proporsional', 'Tok yoʻnalishini oʻzgartirish kuchni oʻzgartirmaydi'], e: 'Kuch ustuningiz tokka mutanosib oʻsadi: bitta sim uzunligi uchun F / I = B L oʻzgarmas.' },
    q: {
      'lab-wire-force-s1': { p: '5.0 cm uzunlikdagi sim 0.20 T maydonga perpendikulyar holda 3.0 A tok oʻtkazmoqda. Unga qancha kuch taʼsir qiladi?', o: ['0.030 N', '3.0 N', '0.30 N', '30 N'], e: 'F = B I L = 0.20 × 3.0 × 0.050 = 0.030 N.', h: 'Uzunlikni metrga aylantiring.' },
      'lab-wire-force-s2': { p: 'Magnit maydonga parallel tok oʻtkazayotgan simga kuch taʼsir qilmaydi.', e: 'F = B I L sin θ va sin 0° = 0: faqat tokning maydonni kesib oʻtuvchi qismiga kuch taʼsir qiladi.', h: 'Tok va maydon orasidagi burchak haqida oʻylang.' },
    },
    tryThis: ['Tok yoʻnalishini oʻzgartiring: tarozi koʻrsatkichi bilan nima boʻladi va nima uchun?', 'I = 4 A da qoldiring va bitta, ikkita hamda uchta magnit juftini solishtiring.'],
    uses: 'Elektr dvigatellar, karnaylar va eski qattiq disklarning oʻqish kallaklari magnit maydondagi tokka taʼsir etuvchi kuchga asoslanadi.',
  },
  reflection: {
    intro: [
      'Yorugʻlik nuri koʻzguga tushganda ikkala burchak ham normaldan oʻlchanadi: normal — nur tushgan nuqtada koʻzguga 90° burchak ostida oʻtkazilgan chiziq. Tushish burchagi i — tushayotgan nur va normal orasidagi burchak; qaytish burchagi r — qaytgan nur va normal orasidagi burchak.',
      'Silliq koʻzgu parallel nurlar dastasini bitta yoʻnalishda qaytaradi (koʻzgusimon qaytish). Qogʻoz kabi gʻadir-budir sirt uni har tomonga sochadi (diffuz qaytish): shuning uchun qogʻozni istalgan burchakdan koʻrasiz, oʻzingizni esa faqat koʻzguda koʻrasiz.',
    ],
    fm: ['qaytish qonuni', 'nur qanchaga burilishi'],
    as: ['Koʻzgu tekis va silliq, nur esa ingichka.', 'Transportirni eng yaqin gradusgacha oʻqiysiz.'],
    ins: [
      'Faqat tushish burchagini oʻzgartiring.',
      'Qaytgan nur transportirni qayerda kesib oʻtishi.',
      'Har bir tushish burchagi uchun qaytish burchagini yozib oling. Kamida uch xil burchakdan foydalaning.',
      'Har bir satrda qaytish burchagini tushish burchagi bilan solishtiring.',
      'Ikki burchakni bogʻlovchi qoida.',
    ],
    hyp: { p: 'Nur tekis koʻzguga normalga nisbatan 40° burchak ostida tushadi. Qaytgan nur…', o: ['normalga nisbatan 40° burchak ostida ketadi', 'normalga nisbatan 50° burchak ostida ketadi', 'normalga nisbatan 80° burchak ostida ketadi', 'normalga nisbatan 20° burchak ostida ketadi'], e: 'Qaytish qonuni: qaytish burchagi tushish burchagiga teng.' },
    con: { p: CON, o: ['Qaytish burchagi tushish burchagiga teng, ikkalasi ham normaldan oʻlchanadi', 'Qaytish burchagi doim 90°', 'Qaytish burchagi tushish burchagining yarmiga teng', 'Qaytish burchagi nur qutisining rangiga bogʻliq'], e: 'Jadvalingizning har bir satrida r = i. Bu qaytish qonuni.' },
    q: {
      'lab-reflection-s1': { p: 'Nur koʻzguga uning sirtiga nisbatan (normalga emas) 25° burchak ostida tushadi. Qaytish burchagi qancha?', o: ['65°', '25°', '50°', '130°'], e: 'Burchaklar normaldan oʻlchanadi: 90° − 25° = 65°, va r = i.', h: 'Avval normalga nisbatan burchakni toping.' },
      'lab-reflection-s2': { p: 'Gʻadir-budir sirtning har bir kichik qismi baribir qaytish qonuniga boʻysunadi.', e: 'Gʻadir-budir sirtning normallari turli tomonlarga qaragan, shuning uchun har biri uchun r = i boʻlsa ham, qaytgan nurlar tarqalib ketadi.', h: 'Notekis sirtda normal qanday koʻrinishini oʻylang.' },
    },
    tryThis: ['i = 0° qiling: qaytgan nur qayerga ketadi?', 'Gʻadir-budir qogʻozga oʻting va nima uchun bitta qaytgan nur yoʻqligini tushuntiring.'],
    uses: 'Periskoplar, avtomobil koʻzgulari, yoʻldagi nur qaytargichlar va lazerli shtrix-kod skanerlaridagi koʻzgular qaytish qonuniga asoslanadi.',
  },
};
