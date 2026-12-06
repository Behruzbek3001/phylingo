import type { QPack } from '../pack';

/** Unit-challenge questions and the placement assessment. */
export const questions: Record<string, QPack> = {
  // ───────────────────────── unit challenges ─────────────────────────
  'ch-f1-order': {
    p: "Ilmiy tadqiqot bosqichlarini tartibga soling.",
    e: "Har bir bosqich oldingisiga tayanadi: gipotezasiz bashorat qila olmaysiz, maʼlumotsiz esa solishtira olmaysiz.",
    h: "Bashorat qilishdan oldin nima mavjud boʻlishi kerak?",
    items: ["Biror hodisani kuzatib, savol qoʻying", "Tekshirib boʻladigan gipoteza ilgari suring", "Tajriba nimani koʻrsatishi kerakligini bashorat qiling", "Tajriba oʻtkazib, maʼlumot toʻplang", "Maʼlumotlarni bashorat bilan solishtiring"],
  },
  'ch-f2-spot': {
    p: "Oʻquvchi 90 km/h ni m/s ga oʻtkazmoqda. Qaysi satrda xato bor?",
    e: "Bir soat 60 s emas, 3600 s. 90 000 / 3600 = 25 m/s. 1500 m/s tezlikdagi avtomobil miltiq oʻqidan tez boʻlar edi — javobning kattaligi mantiqqa toʻgʻri kelishini doim tekshiring.",
    h: "Bir soatda necha sekund bor?",
    lines: ["90 km/h = soatiga 90 × 1000 m", "= soatiga 90 000 m", "= 90 000 / 60 m/s", "= 1500 m/s"],
  },
  'ch-m1-order': {
    p: "Avtomobil tinch holatdan 5 s davomida 2 m/s² tezlanish bilan harakatlandi. Masofani topish bosqichlarini tartibga soling.",
    e: "Avval berilganlarni yozish qaysi tenglama mos kelishini koʻrsatadi: u, a, t va nomaʼlum s qatnashgan tenglama.",
    h: "Nimalar berilganini bilmasdan turib tenglama tanlay olmaysiz.",
    items: ["Berilganlarni yozing: u = 0, a = 2 m/s², t = 5 s", "v qatnashmagan tenglamani tanlang:  s = ut + ½at²", "Qiymatlarni qoʻying:  s = 0 + ½ × 2 × 5²", "Hisoblang:  s = 25 m"],
  },
  'ch-m1-spot': {
    p: "Koptok yuqoriga 15 m/s tezlikda otildi (yuqorini musbat deb oling, g = 10 m/s²). 2 s dan keyingi tezligini toping. Qaysi satr notoʻgʻri?",
    e: "Yuqori musbat boʻlsa, ogʻirlik kuchi beradigan tezlanish a = −10 m/s². Shunda v = 15 − 20 = −5 m/s: koptok allaqachon pastga tushmoqda.",
    h: "Ogʻirlik kuchi koptokni qaysi tomonga tezlatadi?",
    lines: ["v = u + at", "u = +15 m/s,  a = +10 m/s²", "v = 15 + 10 × 2", "v = 35 m/s"],
  },
  'ch-m2-spot': {
    p: "10 kg li quti 20 N ishqalanishga qarshi 50 N kuch bilan itarilmoqda. Oʻquvchi tezlanishni topmoqda. Qaysi satr notoʻgʻri?",
    e: "Nyutonning ikkinchi qonunidagi F — TENG TAʼSIR ETUVCHI kuch: 50 − 20 = 30 N. Demak a = 30 / 10 = 3 m/s².",
    h: "F = ma ga qaysi kuch qoʻyiladi?",
    lines: ["F = m · a", "F = 50 N", "a = 50 / 10", "a = 5 m/s²"],
  },
  'ch-m3-order': {
    p: "Koptok balandlikdan tashlandi. Energiya yordamida uning yerdagi tezligini topish bosqichlarini tartibga soling.",
    e: "Saqlanish qonunidan boshlasangiz, algebra oʻz-oʻzidan kelib chiqadi — va massa qisqarishi koʻrinadi.",
    h: "Formuladan emas, tamoyildan boshlang.",
    items: ["Energiya saqlanadi: yoʻqotilgan GPE = olingan KE", "m·g·h = ½·m·v²", "m ni qisqartirib, oʻzgartiring:  v² = 2·g·h", "v = √(2gh)"],
  },
  'ch-s1-order': {
    p: "Bir jinsli balka ikki tayanchda yotibdi, ustida yuk bor. Tayanch kuchlarini topish bosqichlarini tartibga soling.",
    e: "Tayanch nuqtasini nomaʼlum kuch qoʻyilgan joyda tanlash uni momentlar tenglamasidan chiqarib tashlaydi va bitta nomaʼlum qoladi.",
    h: "Tenglama eng sodda boʻlishi uchun tayanch nuqtasini qayerda olish kerak?",
    items: ["Barcha kuchlar koʻrsatilgan kuchlar diagrammasini chizing", "Bir tayanchga nisbatan momentlarni olib, uning kuchini yoʻqoting", "Ikkinchi tayanch kuchini toping", "Qolgan kuchni topish uchun ΣF = 0 dan foydalaning"],
  },
  'ch-s2-spot': {
    p: "4 kg massa x = 0 m da, 1 kg massa x = 5 m da. Oʻquvchi massa markazini topmoqda. Qaysi satr notoʻgʻri?",
    e: "Umumiy massa 4 + 1 = 5 kg, demak x_cm = 5 / 5 = 1 m — kutilganidek, ogʻirroq massaga yaqin. 2.5 m — oʻrta nuqta; u faqat teng massalar uchun toʻgʻri.",
    h: "Maxrajni tekshiring.",
    lines: ["x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂)", "= (4 × 0 + 1 × 5) / (4 + 1)", "= 5 / 2", "= 2.5 m"],
  },
  'ch-s3-spot': {
    p: "Ogʻirligi 300 N boʻlgan qutining asosi 50 cm × 40 cm. Oʻquvchi polga berilayotgan bosimni topmoqda. Qaysi satr notoʻgʻri?",
    e: "Yuza m² da boʻlishi kerak: 0.50 m × 0.40 m = 0.20 m². Shunda p = 300 / 0.20 = 1500 Pa.",
    h: "Javob paskallarda chiqishi uchun yuza qanday birlikda boʻlishi kerak?",
    lines: ["p = F / A", "A = 50 × 40 = 2000", "p = 300 / 2000", "p = 0.15 Pa"],
  },
  'ch-w1-spot': {
    p: "Radiotoʻlqinning chastotasi 200 kHz, tezligi 3 × 10⁸ m/s. Oʻquvchi toʻlqin uzunligini topmoqda. Qaysi satr notoʻgʻri?",
    e: "Kilo 10³ ni bildiradi: 200 kHz = 200 000 Hz. Shunda λ = 3 × 10⁸ / 2 × 10⁵ = 1500 m.",
    h: "k old qoʻshimchasi nimani bildiradi?",
    lines: ["λ = v / f", "f = 200 kHz = 200 Hz", "λ = 3 × 10⁸ / 200", "λ = 1.5 × 10⁶ m"],
  },
  'ch-w2-order': {
    p: "Kema dengiz chuqurligini aniqlash uchun sonardan foydalanadi. Bosqichlarni tartibga soling.",
    e: "Masofani ikkiga boʻlishni unutish — aks sado masalalaridagi eng koʻp uchraydigan xato.",
    h: "Impuls borib, ortga qaytadi.",
    items: ["Tovush impulsini yuboring va aks sado qaytguncha vaqtni oʻlchang", "Bosib oʻtilgan toʻliq masofa = tezlik × vaqt", "Uni ikkiga boʻling, chunki impuls pastga borib qaytdi", "Chuqurlikni yozing"],
  },
  'ch-w3-spot': {
    p: "Yorugʻlik suvdan (n = 1.33) havoga (n = 1.00) normalga 60° burchak ostida oʻtmoqda. Oʻquvchi sinish burchagini hisoblamoqda. Qaysi satr muammoni koʻrsatadi?",
    e: "Sinus 1 dan katta boʻla olmaydi, demak sinish burchagi mavjud emas: 60° chegaraviy burchakdan (48.6°) katta va yorugʻlik toʻla ichki qaytadi. 90° deb yozish matematika aytayotgan narsani eʼtiborsiz qoldirishdir.",
    h: "Sinusning eng katta qiymati qancha?",
    lines: ["n₁ sin θ₁ = n₂ sin θ₂", "sin θ₂ = 1.33 × sin 60° / 1.00", "sin θ₂ = 1.15", "θ₂ = 90°"],
  },
  'ch-e1-order': {
    p: "2 A tok 1 minut davomida oqdi. Oʻtgan elektronlar sonini topish bosqichlarini tartibga soling.",
    e: "Tok kuchini elektronlar soni bilan zaryad bogʻlaydi, shuning uchun avval uni topish kerak.",
    h: "Tok kuchini elektronlar bilan qaysi kattalik bogʻlaydi?",
    items: ["Vaqtni oʻtkazing: 1 min = 60 s", "Zaryadni toping: Q = I·t = 120 C", "Bitta elektron zaryadiga boʻling: n = Q / e", "n = 120 / 1.6 × 10⁻¹⁹ = 7.5 × 10²⁰ ta elektron"],
  },
  'ch-e2-spot': {
    p: "6 Ω va 3 Ω li rezistorlar parallel ulangan. Oʻquvchi umumiy qarshilikni topmoqda. Qaysi satr notoʻgʻri?",
    e: "1/R = 1/2 boʻlsa, R = 2 Ω. Oʻquvchi oxirida teskari qiymatni olishni unutgan. Tekshiruv: javob eng kichik rezistornikidan (3 Ω) kichik boʻlishi kerak, lekin 0.5 Ω shubhali darajada kichik.",
    h: "Uchinchi satr R ni emas, 1/R ni beradi.",
    lines: ["1/R = 1/R₁ + 1/R₂", "1/R = 1/6 + 1/3", "1/R = 1/2", "R = 0.5 Ω"],
  },
  'ch-a1-spot': {
    p: "Yoʻldosh Yer sirtidan 400 km balandlikda aylanmoqda (Yer radiusi 6400 km). Oʻquvchi g = GM/r² yordamida shu balandlikdagi g ni topmoqda. Qaysi satr notoʻgʻri?",
    e: "r Yer MARKAZIDAN oʻlchanadi: r = 6400 + 400 = 6800 km = 6.8 × 10⁶ m, bundan g ≈ 8.7 N/kg.",
    h: "r qayerdan oʻlchanadi?",
    lines: ["g = GM / r²", "GM = 4.0 × 10¹⁴ m³/s²", "r = 400 km = 4.0 × 10⁵ m", "g = 4.0 × 10¹⁴ / (4.0 × 10⁵)²"],
  },
  'ch-a2-order': {
    p: "Suvni isitish uchun zarur energiyani topish bosqichlarini tartibga soling.",
    e: "Formulaga temperaturaning OʻZGARISHI kerak, shuning uchun u birinchi topiladi.",
    h: "Qaysi kattalik masala shartida toʻgʻridan-toʻgʻri berilmagan?",
    items: ["Temperatura oʻzgarishini toping: ΔT = T_oxirgi − T_boshlangʻich", "Q = m·c·ΔT ni yozing", "Massa, solishtirma issiqlik sigʻimi va ΔT ni qoʻying", "Hisoblab, javobni joullarda bering"],
  },
  'ch-a3-spot': {
    p: "Metallga chegaraviy chastotadan past yorugʻlik tushmoqda. Oʻquvchi elektronlarni chiqarish haqida mulohaza yuritmoqda. Qaysi satr notoʻgʻri?",
    e: "Yorqinlik har bir fotonning energiyasi koʻpligini emas, sekundiga koʻproq foton tushishini bildiradi. Har bir elektron baribir faqat hf oladi, bu esa yetarli emas. Faqat yuqoriroq chastota yordam beradi.",
    h: "Yorqinlik nimani oʻzgartiradi — fotonlar sonini yoki ularning energiyasini?",
    lines: ["Har bir fotonning energiyasi E = hf", "Bitta elektron bitta fotonni yutadi", "Yorqinroq dasta har bir elektronga koʻproq energiya beradi", "Demak, yetarlicha yorqin yorugʻlik har doim elektronlarni ozod qiladi"],
  },
  'ch-a4-spot': {
    p: "Hajmi oʻzgarmas gaz 100 kPa bosimda 20 °C dan 80 °C gacha isitildi. Oʻquvchi yangi bosimni topmoqda. Qaysi satr notoʻgʻri?",
    e: "Temperaturalar kelvinda boʻlishi kerak: 293 K va 353 K. p₂ = 100 × 353 / 293 ≈ 120 kPa.",
    h: "Gaz qonunlariga qaysi temperatura shkalasi kerak?",
    lines: ["p₁ / T₁ = p₂ / T₂", "p₂ = p₁ × T₂ / T₁", "p₂ = 100 × 80 / 20", "p₂ = 400 kPa"],
  },
  'ch-a5-order': {
    p: "Radioaktiv namunaning qancha qismi qolganini topish bosqichlarini tartibga soling.",
    e: "Avval yarim yemirilish davrlarini sanash masalani ketma-ket ikkiga boʻlishga aylantiradi.",
    h: "Namuna necha marta ikkiga kamayadi?",
    items: ["Yarim yemirilish davrlari sonini toping: n = t / T½", "Qolgan ulushni hisoblang: (½)ⁿ", "Boshlangʻich miqdorni shu ulushga koʻpaytiring", "Qolgan miqdorni birligi bilan yozing"],
  },
  'ch-f3-spot': {
    p: "Oʻquvchi (4.0 × 10⁵) × (2.0 × 10⁻³) ni koʻpaytirmoqda. Qaysi satrda xato bor?",
    e: "Koʻpaytirishda darajalar qoʻshiladi: 5 + (−3) = 2, demak 10⁵ × 10⁻³ = 10². Javob 8.0 × 10². Oʻquvchi −3 oʻrniga 3 ni qoʻshgan.",
    h: "Darajalarni ishorasi bilan qoʻshing.",
    lines: ["(4.0 × 10⁵) × (2.0 × 10⁻³)", "4.0 × 2.0 = 8.0", "10⁵ × 10⁻³ = 10⁸", "Javob: 8.0 × 10⁸"],
  },
  'ch-m4-order': {
    p: "Tekis yerda otilgan jismning uchish uzoqligini topish bosqichlarini tartibga soling.",
    e: "Jism havoda qancha vaqt boʻlishini vertikal harakat hal qiladi; shundan keyingina gorizontal harakat u qancha uzoqqa borishini koʻrsatadi.",
    h: "Havoda boʻlish vaqtini qaysi harakat belgilaydi?",
    items: ["Otish tezligini vₓ va vᵧ ga ajrating", "Vertikal harakatdan uchish vaqtini toping", "vₓ ni uchish vaqtiga koʻpaytiring", "Uzoqlikni metrlarda yozing"],
  },
  'ch-w4-spot': {
    p: "Buyum f = 15 cm boʻlgan yigʻuvchi linzadan 45 cm uzoqlikda. Oʻquvchi tasvirgacha masofani topmoqda. Qaysi satrda xato bor?",
    e: "Oxirgi qadamda kasrni aylantirish kerak: v = 45 / 2 = 22.5 cm. Uni 2/45 holida qoldirish v ni emas, 1/v ni beradi.",
    h: "Tenglama 1/v ni beradi. Yana nima qilish kerak?",
    lines: ["1/v = 1/f − 1/u", "1/v = 1/15 − 1/45", "1/v = 2/45", "v = 2/45 = 0.044 cm"],
  },
  'ch-e3-spot': {
    p: "200 μF li kondensator 50 V gacha zaryadlangan. Oʻquvchi toʻplangan energiyani hisoblamoqda. Qaysi satrda xato bor?",
    e: "Kuchlanish kvadratga koʻtarilishi kerak: E = ½ × 200 × 10⁻⁶ × 50² = 0.25 J. 2500 oʻrniga 50 ishlatilsa, javob 50 marta kichik chiqadi.",
    h: "Uchinchi satrni birinchidagi formula bilan solishtiring.",
    lines: ["E = ½CV²", "C = 200 μF = 200 × 10⁻⁶ F", "E = ½ × 200 × 10⁻⁶ × 50", "E = 0.005 J"],
  },
  'ch-a6-order': {
    p: "Issiqlik mashinasining eng katta FIK ni topish bosqichlarini tartibga soling.",
    e: "Karno formulasi faqat absolyut temperaturalar bilan ishlaydi, shuning uchun kelvinga oʻtkazish birinchi boʻlishi kerak.",
    h: "Karno formulasiga qaysi temperatura shkalasi kerak?",
    items: ["Ikkala temperaturani kelvinga oʻtkazing", "Sovutkich temperaturasini isitkich temperaturasiga boʻling", "Natijani 1 dan ayiring", "Foizda ifodalash uchun 100 ga koʻpaytiring"],
  },
  'ch-x1-spot': {
    p: "Pogʻonada vₑ = 3000 m/s, m₀ = 60 t va m₁ = 20 t. Oʻquvchi uning Δv sini hisoblamoqda. Qaysi satrda xato bor?",
    e: "Logarifm tushib qolgan. Δv = 3000 × ln 3 = 3000 × 1.10 ≈ 3300 m/s — 9000 m/s dan ancha kichik.",
    h: "Uchinchi satrni birinchidagi formula bilan solishtiring.",
    lines: ["Δv = vₑ · ln(m₀ / m₁)", "m₀ / m₁ = 60 / 20 = 3", "Δv = 3000 × 3", "Δv = 9000 m/s"],
  },
  'ch-x2-order': {
    p: "Ikkinchi kosmik tezlikni keltirib chiqarish bosqichlarini tartibga soling.",
    e: "Fizikasi — energiya balansi; undan keyingi algebra jism massasi qisqarishini koʻrsatadi.",
    h: "Fizik gʻoyadan boshlang, soʻng energiya tenglamasini yozing.",
    items: ["Chiqib ketish uchun jism juda uzoq masofaga tezliksiz yetib borishi kerak", "Startdagi kinetik energiya = chiqish uchun zarur energiya: ½mv² = GMm / r", "m ni qisqartirib, oʻzgartiring: v² = 2GM / r", "Kvadrat ildiz oling: v = √(2GM / r)"],
  },
  'ch-x3-spot': {
    p: "Yuzasi 20 m² boʻlgan qanot zichligi 1.2 kg/m³ boʻlgan havoda 60 m/s tezlikda, C_L = 0.5 bilan uchmoqda. Oʻquvchi koʻtarish kuchini hisoblamoqda. Qaysi satrda xato bor?",
    e: "Qiymatlarni qoʻyishda tezlik kvadratga koʻtarilmagan. L = ½ × 1.2 × 3600 × 20 × 0.5 = 21 600 N.",
    h: "Ikkinchi satrdagi qaysi qiymat ishlatilmagan?",
    lines: ["L = ½ρv²SC_L", "v² = 60² = 3600 m²/s²", "L = ½ × 1.2 × 60 × 20 × 0.5", "L = 360 N"],
  },

  // ───────────────────────── placement assessment ─────────────────────────
  'pl-con-1': {
    p: "Kitob stol ustida tinch turibdi. Unga taʼsir etuvchi kuchlar haqida nima deyish mumkin?",
    o: ["Ular muvozanatda: teng taʼsir etuvchi kuch nolga teng", "Unga faqat ogʻirlik kuchi taʼsir qiladi", "Unga hech qanday kuch taʼsir qilmaydi", "Yuqoriga yoʻnalgan kuch uning ogʻirligidan katta"],
    e: "Kitob tezlanmayapti, demak stolning yuqoriga itarishi kitob ogʻirligini aynan muvozanatlaydi.",
  },
  'pl-con-0': {
    p: "Quyidagilardan qaysi biri toʻliq fizik oʻlchash natijasi?",
    o: ["12.5 m/s", "12.5", "metr taqsim sekund", "tez"],
    e: "Oʻlchash natijasiga son ham, birlik ham kerak.",
  },
  'pl-con-2': {
    p: "Koptok tik yuqoriga otildi. Uchishining eng yuqori nuqtasida uning tezlanishi…",
    o: ["Pastga 9.8 m/s²", "Nol", "Yuqoriga 9.8 m/s²", "Ogʻir va yengil koptoklar uchun har xil"],
    e: "Ogʻirlik kuchi koptokka butun vaqt davomida taʼsir qiladi. Eng yuqori nuqtada tezligi bir lahzaga nolga teng, lekin tezlanishi hamon pastga 9.8 m/s².",
  },
  'pl-math-1': {
    p: "x ni toping:  3x + 4 = 19",
    o: ["x = 5", "x = 7.67", "x = 15", "x = 45"],
    e: "Ikkala tomondan 4 ni ayirsak, 3x = 15 chiqadi, soʻng 3 ga boʻlamiz.",
  },
  'pl-math-0': {
    p: "150 ning 20% i qancha?",
    o: ["30", "3", "75", "130"],
    e: "20% — yuzdan 20 qism: 0.20 × 150 = 30.",
  },
  'pl-math-2': {
    p: "y kattalik y = k / x² formulasi bilan berilgan. Agar x ikki marta oshirilsa, y…",
    o: ["Toʻrtdan biriga teng boʻladi", "Ikki marta kamayadi", "Ikki marta ortadi", "Toʻrt marta ortadi"],
    e: "x² toʻrt marta ortadi, y esa unga boʻlinadi, shuning uchun y toʻrtdan biriga tushadi.",
  },
  'pl-form-1': {
    p: "4 kg massaga 20 N teng taʼsir etuvchi kuch taʼsir qilmoqda. Uning tezlanishi qancha?",
    o: ["5 m/s²", "80 m/s²", "0.2 m/s²", "24 m/s²"],
    e: "a = F / m = 20 / 4 = 5 m/s².",
  },
  'pl-form-0': {
    p: "Yuguruvchi 100 m masofani 20 s da bosib oʻtdi. Oʻrtacha tezligi qancha?",
    o: ["5 m/s", "2000 m/s", "0.2 m/s", "120 m/s"],
    e: "Tezlik = yoʻl ÷ vaqt = 100 / 20 = 5 m/s.",
  },
  'pl-form-2': {
    p: "2 kg li koptok 3 m/s tezlikda harakatlanmoqda. Uning kinetik energiyasi qancha?",
    o: ["9 J", "6 J", "18 J", "3 J"],
    e: "KE = ½mv² = ½ × 2 × 3² = 9 J.",
  },
  'pl-unit-1': {
    p: "3.2 km da necha metr bor?",
    o: ["3200 m", "320 m", "0.0032 m", "32 000 m"],
    e: "Kilo 1000 ni bildiradi, demak 3.2 km = 3.2 × 1000 = 3200 m.",
  },
  'pl-unit-0': {
    p: "Massani oʻlchash uchun qaysi birlik ishlatiladi?",
    o: ["kilogramm", "nyuton", "metr", "sekund"],
    e: "Kilogramm — massaning SI birligi. Nyuton esa kuchni oʻlchaydi.",
  },
  'pl-unit-2': {
    p: "Avtomobil 72 km/h tezlikda harakatlanmoqda. Bu tezlik m/s da qancha?",
    o: ["20 m/s", "259.2 m/s", "7.2 m/s", "1200 m/s"],
    e: "72 km/h = 3600 s da 72 000 m = 20 m/s. km/h ni 3.6 ga boʻling.",
  },
  'pl-graph-1': {
    p: "Bu grafikda velosipedchi bosib oʻtgan yoʻl koʻrsatilgan. Velosipedchining tezligi qancha?",
    o: ["5 m/s", "320 m/s", "0.2 m/s", "40 m/s"],
    e: "Tezlik — yoʻl–vaqt grafigining qiyaligi: 40 m ÷ 8 s = 5 m/s.",
    gx: "vaqt (s)",
    gy: "yoʻl (m)",
  },
  'pl-graph-0': {
    p: "Yoʻl–vaqt grafigida gorizontal chiziq jismning nima qilayotganini bildiradi?",
    o: ["Harakatlanmayapti", "Oʻzgarmas tezlikda harakatlanmoqda", "Tezlashmoqda", "Sekinlashmoqda"],
    e: "Vaqt oʻtishi bilan yoʻl oʻzgarmayapti, demak jism tinch turibdi.",
  },
  'pl-graph-2': {
    p: "Bu grafikda tinch holatdan qoʻzgʻalgan avtomobilning tezligi koʻrsatilgan. U koʻrsatilgan 6 s ichida qancha yoʻl bosadi?",
    o: ["36 m", "72 m", "2 m", "12 m"],
    e: "Yoʻl — tezlik–vaqt grafigi ostidagi yuza: uchburchak, ½ × 6 × 12 = 36 m.",
    gx: "vaqt (s)",
    gy: "tezlik (m/s)",
  },
  'pl-solve-1': {
    p: "Avtomobil 5 s ichida 10 m/s dan 30 m/s gacha tezlashdi. Uning tezlanishi qancha?",
    o: ["4 m/s²", "6 m/s²", "20 m/s²", "100 m/s²"],
    e: "a = (v − u) / t = (30 − 10) / 5 = 4 m/s².",
  },
  'pl-solve-0': {
    p: "Velosipedchi 30 s davomida bir tekis 6 m/s tezlikda yurdi. U qancha yoʻl bosdi?",
    o: ["180 m", "5 m", "36 m", "0.2 m"],
    e: "Yoʻl = tezlik × vaqt = 6 × 30 = 180 m.",
  },
  'pl-solve-2': {
    p: "Tosh tinch holatdan tashlab yuborildi va 2 s davomida tushdi (g = 10 m/s² deb oling). U qancha masofaga tushadi?",
    o: ["20 m", "40 m", "10 m", "5 m"],
    e: "s = ½gt² = ½ × 10 × 2² = 20 m.",
  },
};
