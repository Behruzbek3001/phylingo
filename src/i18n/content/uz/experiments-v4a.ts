import type { ExpPack } from '../pack';

/** Uzbek text of the v4 experiments: speed, acceleration, Hooke’s law, power, moments, stability. */
export const experimentsV4a: Record<string, ExpPack> = {
  speed: {
    intro: [
      'Oʻrtacha tezlik — bosib oʻtilgan masofaning ketgan vaqtga nisbati: v = d / t. Yorugʻlik darvozasi biror narsa uning nurini kesganda elektron sekundomerni ishga tushiradi yoki toʻxtatadi, shuning uchun u harakatni qoʻl sekundomeridan ancha aniqroq oʻlchaydi.',
      'Agar mashina tezligini oʻzgartirmasa, darvozalar orasidagi masofani ikki marta oshirish vaqtni ham ikki marta oshiradi: masofa va vaqt toʻgʻri proporsional, ularning nisbati esa tezlikdir.',
    ],
    fm: ['oʻrtacha tezlik', 'oʻzgarmas tezlikda bosib oʻtilgan masofa', 'masofani bosib oʻtish uchun ketgan vaqt'],
    as: ['Mashina A darvozasigacha oʻzgarmas tezlikka erishib boʻlgan va uni butun yoʻl davomida saqlaydi.', 'Sekundomer mashinaning oldi har bir nurni kesgan paytda aynan ishga tushadi va toʻxtaydi.'],
    ins: [
      'Dvigatel rejimini oʻzgartirmang. Faqat darvozalar orasidagi masofani oʻzgartiring.',
      'Sekundomer va har bir nur kesilgan payt.',
      'Mashinani yurgizing, soʻng yozib oling. Kamida uch xil masofadan foydalaning.',
      'Masofa ikki marta oshganda vaqt qanday oʻzgaradi.',
      'Oʻzgarmas tezlikda vaqt masofaga qanday bogʻliq va d / t nisbati nimani bildiradi.',
    ],
    hyp: { p: 'Mashina bir xil oʻzgarmas tezlikda harakatlanadi. Darvozalar orasidagi masofa ikki marta oshirildi. Ular orasidagi vaqt bilan nima boʻladi?', o: ['Ikki marta ortadi', 'Ikki marta kamayadi', 'Oʻzgarmaydi', 'Toʻrt marta uzayadi'], e: 'Oʻzgarmas tezlikda t = d / v, demak vaqt masofaga toʻgʻri proporsional.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['Oʻzgarmas tezlikda vaqt masofaga toʻgʻri proporsional, d / t esa oʻzgarmaydi', 'Masofa qanday boʻlmasin, vaqt oʻzgarmaydi', 'Masofani ikki marta oshirish vaqtni ikki marta kamaytiradi', 'Masofa ikki marta oshganda tezlik ham ikki marta oshadi'], e: 'Bir xil dvigatel rejimidagi har bir urinishda d / t ustuni bir xil: bu oʻzgarmas son — tezlik.' },
    q: {
      'lab-speed-s1': { p: 'Yuguruvchi 100 m ni 12.5 s da bosib oʻtadi. Uning oʻrtacha tezligi qancha?', o: ['8.0 m/s', '12.5 m/s', '1250 m/s', '0.125 m/s'], e: 'v = d / t = 100 / 12.5 = 8.0 m/s.', h: 'Masofani vaqtga boʻling.' },
      'lab-speed-s2': { p: 'Yorugʻlik darvozalari harakatni qoʻl sekundomeridan aniqroq oʻlchaydi.', e: 'Odamning reaksiya vaqti har ikki uchida taxminan 0.2 s xato qoʻshadi; yorugʻlik darvozasi esa millisekunddan ancha tez javob beradi.', h: 'Odamning reaksiya vaqti haqida oʻylang.' },
    },
    tryThis: ['Eng tez dvigatel rejimini sinab koʻring: 1 m uchun vaqt qanchalik qisqa?', 'Darvozalarni 4 m oraliqda qoldiring va toʻrtala dvigatel rejimini solishtiring.'],
    uses: 'Sport vaqt oʻlchash tizimlari, oʻrtacha tezlikni oʻlchaydigan kameralar va zavod konveyerlaridagi datchiklar tezlikni jismning ikki maʼlum nuqta orasidagi harakat vaqti orqali oʻlchaydi.',
  },
  acceleration: {
    intro: [
      'Tezlanish oʻzgarmas boʻlganda tezlik har sekundda bir xil miqdorga oʻzgaradi: v = u + a t. Tezlik–vaqt grafigida bu qiyaligi tezlanishga teng toʻgʻri chiziq.',
      'Bosib oʻtilgan masofa tezlik–vaqt grafigi ostidagi yuzaga teng: s = u t + ½ a t². U tobora tez ortadi, chunki aravacha tezlashishda davom etadi.',
    ],
    fm: ['oxirgi tezlik', 'bosib oʻtilgan masofa', 'ikki tezlikdan tezlanish'],
    as: ['Harakat davomida tezlanish aynan oʻzgarmas.', 'Ishqalanish va havo qarshiligi yoʻq.'],
    ins: [
      'u va harakat vaqtini oʻzgartirmang. Faqat tezlanishni oʻzgartiring.',
      'Tezlik–vaqt chizigʻining qiyaligi va aravacha qancha masofani bosib oʻtishi.',
      'Har bir harakat tugashini kuting, soʻng yozib oling. Kamida uch xil tezlanishdan foydalaning.',
      'Kichik va katta tezlanishlardagi oxirgi tezliklar.',
      'Oxirgi tezlik tezlanishga qanday bogʻliq.',
    ],
    hyp: { p: 'Aravacha 2 m/s dan boshlab 4 s harakatlanadi. Agar uning tezlanishi ikki marta oshirilsa, tezlik ortishi…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'Tezlik ortishi a t ga teng; t oʻzgarmasa, u a ga proporsional.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['u va t oʻzgarmaganda tezlik ortishi (v − u) tezlanishga proporsional', 'Oxirgi tezlik tezlanishga bogʻliq emas', 'Tezlanishni ikki marta oshirish ketgan vaqtni ikki marta oshiradi', 'Tezlanish oʻzgarmas boʻlganda tezlik–vaqt grafigi egri boʻladi'], e: 'v − u = a t: t oʻzgarmaganda tezlik ortishi a ga proporsional oʻsadi va har bir harakatning tezlik–vaqt grafigi toʻgʻri chiziq boʻladi.' },
    q: {
      'lab-acceleration-s1': { p: 'Avtomobil 5 m/s dan boshlab 2 m/s² tezlanish bilan 6 s harakatlanadi. Uning oxirgi tezligi qancha?', o: ['17 m/s', '12 m/s', '7 m/s', '60 m/s'], e: 'v = u + a t = 5 + 2 × 6 = 17 m/s.', h: 'u dan boshlang.' },
      'lab-acceleration-s2': { p: 'Tezlik–vaqt grafigida qiyalik tezlanishga teng.', e: 'Qiyalik = tezlik oʻzgarishi ÷ ketgan vaqt, yaʼni tezlanish.', h: 'Koʻtarilishni siljishga boʻling.' },
    },
    tryThis: ['u = 0 qilib qoʻying va 2 s hamda 4 s da bosib oʻtilgan masofalarni solishtiring.', 'Aravachani 4 s da 2 m/s dan 14 m/s gacha tezlashtiradigan tezlanishni toping.'],
    uses: 'Muhandislar poyezd jadvallarini va avtomobil xavfsizlik tizimlarini oʻzgarmas tezlanish tenglamalari yordamida tezlik va tormozlanish yoʻlini hisoblab rejalashtiradi.',
  },
  hooke: {
    intro: [
      'Guk qonuniga koʻra prujinaning choʻzilishi unga taʼsir etuvchi kuchga proporsional: F = k x. Prujina bikrligi k prujina qanchalik qattiq ekanini bildiradi — katta k qattiq prujinani bildiradi.',
      'Qonun faqat elastiklik chegarasigacha bajariladi. Prujinani undan ortiq choʻzsangiz, u qoldiq deformatsiyaga uchraydi: dastlabki uzunligiga qaytmaydi, F va x esa proporsional boʻlmay qoladi.',
    ],
    fm: ['kuch va choʻzilish (Guk qonuni)', 'osilgan yuklar ogʻirligi', 'bitta oʻlchovdan prujina bikrligi'],
    as: ['Prujinaning oʻzi yengil, yuklar esa chizgʻichdan oʻqiyotganingizda tinch osilib turadi.', 'Elastiklik chegarasigacha prujina mutlaqo elastik; undan keyin bu modelda u uch marta oson choʻziladi.'],
    ins: [
      'Bitta prujinadan foydalaning. Yuklarni 50 g dan qoʻshib boring.',
      'Koʻrsatkich chizgʻichga tegadigan joy va F = mg kuch.',
      'Har bir yukni yozib oling. Elastiklik chegarasidan past kamida uch xil massadan foydalaning.',
      'Kuch ikki marta oshganda choʻzilish qanday oʻzgaradi.',
      'Choʻzilish kuchga proporsionalmi va k ning qiymati qancha.',
    ],
    hyp: { p: 'Prujinaga taʼsir etuvchi kuch elastiklik chegarasidan oshmagan holda ikki marta oshirildi. Choʻzilish…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'Guk qonuni F = k x: choʻzilish kuchga proporsional.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['Elastiklik chegarasigacha choʻzilish kuchga toʻgʻri proporsional, shuning uchun F / x oʻzgarmas', 'Choʻzilish kuchga bogʻliq emas', 'Kuch ikki marta oshganda choʻzilish ikki marta kamayadi', 'Barcha prujinalarning bikrligi bir xil'], e: 'Bitta prujina uchun F / x ustuni oʻzgarmaydi: bu oʻzgarmas son — k. Qattiqroq prujinaning k si kattaroq.' },
    q: {
      'lab-hooke-s1': { p: 'Bikrligi k = 40 N/m boʻlgan prujina 0.05 m ga choʻzildi. Qancha kuch kerak?', o: ['2.0 N', '800 N', '0.00125 N', '40 N'], e: 'F = k x = 40 × 0.05 = 2.0 N.', h: 'k ni metrdagi x ga koʻpaytiring.' },
      'lab-hooke-s2': { p: 'Elastiklik chegarasidan ortiq choʻzilgan prujina aynan dastlabki uzunligiga qaytadi.', e: 'Elastiklik chegarasidan keyin prujina qoldiq deformatsiyaga uchraydi va uzunroq boʻlib qoladi.', h: '"Elastiklik chegarasi" nimani bildiradi?' },
    },
    tryThis: ['Qattiq prujinaga oʻting va xuddi shu yuklarni takrorlang.', 'Yumshoq prujina elastiklik chegarasidan oʻtadigan yukni toping.'],
    uses: 'Prujinali tarozilar, avtomobil amortizatorlari va matraslar Guk qonuni asosida, yuklari elastiklik chegarasidan ancha past boʻladigan qilib loyihalanadi.',
  },
  power: {
    intro: [
      'Quvvat — ish bajarish tezligi: P = W / t, vattlarda oʻlchanadi (1 W = 1 J/s). Yukni h balandlikka koʻtarish, qanchalik tez bajarilmasin, W = m g h ish talab qiladi.',
      'Xuddi shu ishni yarim vaqtda bajarish ikki marta koʻp quvvat talab qiladi. Shuning uchun tez koʻtariladigan lift xuddi shu yukni tashiydigan sekin liftdan kuchliroq dvigatelga muhtoj.',
    ],
    fm: ['massani koʻtarishda bajarilgan ish', 'quvvat', 'oʻzgarmas tezlikdagi quvvat'],
    as: ['Yashik oʻzgarmas tezlikda koʻtariladi, shuning uchun butun ish gravitatsion potensial energiyaga aylanadi.', 'Chigʻirdagi ishqalanish va elektr yoʻqotishlar hisobga olinmaydi: haqiqiy dvigatelga koʻproq kirish quvvati kerak.'],
    ins: [
      'Massa va balandlikni oʻzgartirmang. Faqat ketgan vaqtni oʻzgartiring.',
      'Yashik qanchalik tez koʻtarilishi va quvvat koʻrsatkichi.',
      'Har bir koʻtarish tugashini kuting, soʻng yozib oling. Kamida uch xil vaqtdan foydalaning.',
      'Bir xil yashikni tez va sekin koʻtarishdagi quvvat.',
      'Bir xil ish uchun quvvat vaqtga qanday bogʻliq.',
    ],
    hyp: { p: 'Xuddi shu yashik xuddi shu balandlikka yarim vaqtda koʻtariladi. Kerakli quvvat…', o: ['ikki marta ortadi', 'ikki marta kamayadi', 'oʻzgarmaydi', 'toʻrt marta ortadi'], e: 'P = W / t: ish bir xil, demak t ni ikki marta kamaytirish P ni ikki marta oshiradi.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['Bir xil ish uchun quvvat ketgan vaqtga teskari proporsional', 'Quvvat vaqtga bogʻliq emas', 'Sekinroq koʻtarish koʻproq quvvat talab qiladi', 'Sekin koʻtarishda kamroq ish bajariladi'], e: 'W = mgh har bir urinishda bir xil va P = W / t, shuning uchun P × t koʻpaytma oʻzgarmaydi.' },
    q: {
      'lab-power-s1': { p: '60 kg li oʻquvchi 3.0 m zinapoyaga 4.0 s da chiqadi. Uning foydali quvvati qancha? (g = 9.8 m/s²)', o: ['441 W', '176 W', '1764 W', '45 W'], e: 'P = m g h / t = 60 × 9.8 × 3.0 / 4.0 = 441 W.', h: 'Avval ishni toping.' },
      'lab-power-s2': { p: 'Qutini sekin koʻtarish xuddi shu balandlikka tez koʻtarishdan kamroq ish talab qiladi.', e: 'Ikkala holatda ham mgh ish bir xil; faqat quvvat farq qiladi.', h: 'W = mgh da vaqt bormi?' },
    },
    tryThis: ['Massa va vaqtni birga ikki marta oshiring: quvvat bilan nima boʻladi?', '6 m ga koʻtarilgan 100 kg li yashik uchun quvvatni 1000 W dan past saqlaydigan eng qisqa vaqtni toping.'],
    uses: 'Muhandislar lift dvigatellari, kranlar va avtomobil dvigatellarini quvvati boʻyicha baholaydi, shunda yuklar ish talab qilganchalik tez koʻchiriladi.',
  },
  moments: {
    intro: [
      'Kuchning aylantiruvchi taʼsiri — uning momenti: M = F d, bunda d — tayanchdan perpendikulyar masofa. Kattaroq kuch yoki xuddi shu kuch uzoqroqda koʻproq aylantiradi.',
      'Toʻsin soat mili boʻyicha momentlar unga qarshi momentlarga teng boʻlganda muvozanatlashadi. Shuning uchun tayanchdan uzoqdagi kichik yuk unga yaqin turgan katta yukni muvozanatlay oladi — bu har qanday richagning asosi.',
    ],
    fm: ['kuchning tayanchga nisbatan momenti', 'muvozanat sharti (momentlar qoidasi)', 'W₂ yuk uchun muvozanat masofasi'],
    as: ['Toʻsin yengil va markazidan osilgan, shuning uchun uning oʻz ogʻirligining momenti yoʻq.', 'Har bir yuk koʻrsatilgan masofadagi bitta nuqtada taʼsir qiladi.'],
    ins: [
      'Chap yuk va uning masofasini oʻzgartirmang. Oʻng yukni tanlang, soʻng toʻsin muvozanatlashguncha uni suring.',
      'Toʻsin qiyshayishi va ikki moment koʻrsatkichi.',
      'Faqat toʻsin muvozanatda boʻlganda yozib oling. Kamida uch xil oʻng yukdan foydalaning.',
      'Oʻng yuk ortgan sari muvozanat masofasi qanday oʻzgaradi.',
      'Yuk va uning muvozanat masofasi orasidagi bogʻlanish.',
    ],
    hyp: { p: 'Oʻngdagi yuk ikki marta oshirildi. Toʻsinni yana muvozanatlash uchun uni…', o: ['tayanchdan ikki marta yaqinroqqa surish kerak', 'ikki marta uzoqroqqa surish kerak', 'oʻsha masofada qoldirish kerak', 'tayanch ustiga surish kerak'], e: 'W₂ d₂ oʻzgarmas W₁ d₁ ga teng boʻlishi kerak, demak W₂ ni ikki marta oshirish d₂ ni ikki marta kamaytiradi.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['Muvozanatda soat mili boʻyicha va unga qarshi momentlar teng, shuning uchun muvozanat masofasi yukka teskari proporsional', 'Ikki yuk teng boʻlsa, ular qayerda osilmasin, toʻsin muvozanatlashadi', 'Ogʻirroq yuk tayanchdan uzoqroqda osilishi kerak', 'Momentlar masofaga bogʻliq emas'], e: 'Soat mili boʻyicha moment ustuni har bir urinishda bir xil va W₁ d₁ ga teng.' },
    q: {
      'lab-moments-s1': { p: '400 N li bola argʻimchoq-taxta tayanchidan 1.5 m da oʻtiribdi. 600 N li kattalar muvozanat uchun qayerda oʻtirishi kerak?', o: ['Tayanchdan 1.0 m da', 'Tayanchdan 2.25 m da', 'Tayanchdan 1.5 m da', 'Tayanchdan 0.67 m da'], e: '600 × d = 400 × 1.5 = 600, demak d = 1.0 m.', h: 'Ikki momentni tenglang.' },
      'lab-moments-s2': { p: 'Uzunroq kalit qattiq burangan gaykani buraganda osonlashtiradi, chunki xuddi shu kuch kattaroq moment beradi.', e: 'M = F d: uzunroq dasta d ni oshiradi.', h: 'M = F d ga qarang.' },
    },
    tryThis: ['Ikkala tomonga 0.4 m da 6 N dan qoʻying — toʻsin muvozanatlashadimi?', '12 N li yuk chap tomonni muvozanatlaydigan barcha joylarni toping.'],
    uses: 'Kranlar, qoʻl aravachalari, qaychilar va oʻyin maydonchasidagi argʻimchoq-taxtalar — barchasi momentlar qoidasi asosida loyihalangan richaglar.',
  },
  stability: {
    intro: [
      'Jism massa markazidan oʻtuvchi vertikal chiziq uning asosidan tashqariga chiqqanda agʻdariladi. Shu paytgacha ogʻirligi uni yana asosiga qaytarib tortadi.',
      'Asosining kengligi b va massa markazi h balandlikda boʻlgan blok tan θ = (b / 2) / h boʻlganda agʻdarila boshlaydi. Keng asos va past massa markazi jismni barqaror qiladi.',
    ],
    fm: ['bir jinsli blokning agʻdarilish burchagi', 'ogʻirlikning agʻdarilish qirrasiga nisbatan momenti'],
    as: ['Blok bir jinsli, shuning uchun uning massa markazi oʻrtasida.', 'Ishqalanish yetarlicha katta, shuning uchun blok sirpanishdan oldin agʻdariladi.'],
    ins: [
      'Massa markazi balandligini oʻzgartirmang. Asos kengligini tanlang.',
      'Uzuq ogʻirlik chizigʻi: asos ichida boʻlganda yashil, tashqariga chiqqanda qizil.',
      'Blok agʻdarilguncha platformani sekin qiyalating, soʻng yozib oling. Kamida uch xil asos kengligidan foydalaning.',
      'Tor va keng asoslar uchun agʻdarilish burchaklari.',
      'Asos kengligi barqarorlikka qanday taʼsir qiladi.',
    ],
    hyp: { p: 'Blok asosi kengaytirildi, massa markazi esa oʻsha balandlikda qoldi. Endi uni…', o: ['agʻdarilishdan oldin koʻproq qiyalatish mumkin', 'agʻdarilishdan oldin kamroq qiyalatish mumkin', 'avvalgidek aynan shuncha qiyalatish mumkin', 'agʻdarmasdan istalgancha qiyalatish mumkin'], e: 'Keng asos agʻdarilish qirrasini ogʻirlik chizigʻidan uzoqlashtiradi, shuning uchun kattaroq qiyalik kerak: tan θ = (b / 2) / h ortadi.' },
    con: { p: 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?', o: ['Kengroq asos yoki pastroq massa markazi jismni agʻdarilishdan oldin koʻproq qiyalatishga imkon beradi', 'Asos kengligi barqarorlikka taʼsir qilmaydi', 'Tor jismlar har doim barqarorroq', 'Massa markazi asos ustida boʻlsa, jism doim agʻdariladi'], e: 'Agʻdarilish ogʻirlik chizigʻi asos chetidan oʻtganda boshlanadi; kengroq asos bu chetni uzoqroqqa suradi.' },
    q: {
      'lab-stability-s1': { p: 'Nima uchun poyga avtomobillarining gʻildirak bazasi keng va kuzovi past?', o: ['Keng asos va past massa markazi ularni tez burilishlarda agʻdarilishdan saqlaydi', 'Ularni yengillashtirish uchun', 'Dvigatel quvvatini kamaytirish uchun', 'Notekisliklardan oʻta olishi uchun'], e: 'b katta va h kichik boʻlganda tan θ = (b / 2) / h katta boʻladi.', h: 'tan θ = (b / 2) / h ga qarang.' },
      'lab-stability-s2': { p: 'Ogʻir yuklarni yuk mashinasining eng yuqori tokchasiga qoʻyish uni barqarorroq qiladi.', e: 'Bu massa markazini koʻtaradi, shuning uchun mashina kichikroq burchakda agʻdariladi.', h: 'h bilan nima boʻladi?' },
    },
    tryThis: ['Massa markazini 80 cm ga koʻtaring: agʻdarilish burchagi qanchalik kichrayadi?', 'Aynan 45° da agʻdariladigan asos kengligi va balandlikni toping.'],
    uses: 'Avtobus va yuk mashinasi ishlab chiqaruvchilari transport agʻdarilishdan oldin qanchalik qiyalana olishini sinaydi, baland mebelga esa bolaning ustiga agʻdarilmasligi uchun keng asos beriladi.',
  },
};
