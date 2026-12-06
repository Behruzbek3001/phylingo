import type { LessonPack } from '../pack';

export const waves2: Record<string, LessonPack> = {
  'w-shm': {
    c: [
      ["Muvozanat atrofida tebranish", "Prujinadagi yukni pastga tortib, qoʻyib yuboring: u muvozanat vaziyati atrofida **tebranadi**. **Qaytaruvchi kuch** uni doim muvozanat tomon tortadi. Bu kuch ogʻishga proporsional boʻlsa, harakat **garmonik tebranish** deyiladi."],
      ["Davr", "Prujinadagi yuk uchun **T = 2π√(m/k)**. Ogʻirroq yuk sekinroq, bikrroq prujina esa tezroq tebranadi. Qizigʻi shundaki, davr **amplitudaga bogʻliq emas** — kattaroq tebranishda yuk shunchaki tezroq harakatlanadi."],
      ["Energiya u yoqdan-bu yoqqa oʻtadi", "Harakatning chekka nuqtalarida yuk bir lahzaga toʻxtaydi: butun energiya **potensial**, tezlanish esa eng katta. Muvozanat vaziyatidan oʻtayotganda u eng tez harakatlanadi: butun energiya **kinetik**, natijaviy kuch esa nolga teng."],
    ],
    f: [
      { n: "Prujinadagi yukning tebranish davri", v: ["bitta tebranish davri", "tebranayotgan massa", "prujina bikrligi"], note: "Prujina Guk qonuniga boʻysunar ekan, amplitudaga bogʻliq emas." },
      { n: "Chastota", v: ["bir sekunddagi tebranishlar soni"] },
    ],
    cap: "Massa, bikrlik va amplitudani oʻzgartiring. Ulardan faqat ikkitasi davrni oʻzgartiradi.",
    r: ["Garmonik tebranish: qaytaruvchi kuch ogʻishga proporsional.", "Prujinali mayatnik davri T = 2π√(m/k), amplitudaga bogʻliq emas.", "Energiya kinetik va potensial turlar orasida almashinib turadi."],
    obj: ["Garmonik tebranishni tavsiflash", "Prujinadagi yukning tebranish davrini hisoblash", "Tebranishdagi energiya oʻzgarishlarini tavsiflash"],
    rw: "Kvars soatlari vaqtni sekundiga 32 768 marta tebranadigan kristall yordamida oʻlchaydi.",
    q: {
      'w-shm-q1': {
        p: "Yuk prujinada tebranmoqda. Siz uni qoʻyib yuborishdan oldin ikki marta uzoqroqqa tortdingiz. Davr qanday oʻzgaradi?",
        o: ["Oʻzgarmaydi", "Ikki marta ortadi", "Ikki marta kamayadi", "Toʻrt marta uzayadi"],
        e: "T = 2π√(m/k) da amplituda qatnashmaydi. Yuk ikki marta uzoqroq yoʻl bosadi, lekin ikki marta tezroq ham harakatlanadi, shuning uchun har bir tebranish bir xil vaqt oladi.",
        h: "T formulasida nimalar qatnashishiga qarang.",
        m: "Kattaroq tebranish uzoqroq davom etadigandek tuyuladi, lekin kattaroq qaytaruvchi kuch buni aniq qoplaydi.",
      },
      'w-shm-q2': {
        p: "0.50 kg yuk bikrligi k = 200 N/m boʻlgan prujinaga osilgan. Tebranish davri qancha?",
        e: "T = 2π√(0.50/200) = 2π × 0.05 ≈ 0.31 s — har sekundda taxminan uchta tebranish.",
        h: "Avval m ni k ga boʻling, soʻng kvadrat ildiz oling.",
        m: "125.7 javobi k/m ishlatilganda chiqadi — birliklar sekund berishini tekshiring.",
        s: ["T = 2π√(m / k)", "m / k = 0.50 / 200 = 0.0025 s²", "√0.0025 = 0.05 s", "T = 2π × 0.05 ≈ 0.314 s"],
      },
      'w-shm-q3': {
        p: "Eng katta ogʻish nuqtasida tebranayotgan yukning tezligi nolga teng, tezlanishi esa eng katta boʻladi.",
        e: "Burilish nuqtalarida yuk bir lahzaga tinch turadi, lekin prujina eng koʻp choʻzilgan, shuning uchun qaytaruvchi kuch — demak tezlanish ham — eng katta.",
        h: "Prujina kuchi qayerda eng katta?",
      },
      'w-shm-q4': {
        p: "Prujinadagi yuk massasi toʻrt marta oshirildi. Davr…",
        o: ["Ikki marta ortadi", "Toʻrt marta ortadi", "Ikki marta kamayadi", "Oʻzgarmaydi"],
        e: "T ∝ √m. √4 = 2, demak davr ikki marta ortadi.",
        h: "Massa kvadrat ildiz ostida turibdi.",
        m: "Toʻrt marta ortishi T ∝ m boʻlishini anglatar edi. Kvadrat ildiz taʼsirni kuchsizlantiradi.",
      },
      'w-shm-q5': {
        p: "Har bir atamani uning maʼnosi bilan moslang.",
        e: "Bu toʻrt tushuncha gitara toridan tortib kristalldagi atomlargacha — har qanday tebranuvchi tizimni tavsiflaydi.",
        h: "Ulardan ikkitasi vaziyat, bittasi vaqt, bittasi kuch haqida.",
        pairs: [["Muvozanat vaziyati", "Natijaviy kuch nolga teng joy"], ["Amplituda", "Muvozanatdan eng katta ogʻish"], ["Davr", "Bitta toʻliq tebranish vaqti"], ["Qaytaruvchi kuch", "Doim muvozanat tomon yoʻnalgan"]],
      },
    },
  },
  'w-refraction': {
    c: [
      ["Yorugʻlik tezligini oʻzgartiradi", "Yorugʻlik suv yoki shishada havodagidan sekinroq tarqaladi. U chegaradan burchak ostida oʻtganda tezlikning oʻzgarishi yoʻnalishini oʻzgartiradi: bu **sinish**. Zichroq muhitga kirganda u **normalga tomon**, chiqayotganda esa normaldan uzoqlashib sinadi."],
      ["Snell qonuni", "**Sindirish koʻrsatkichi** n = c / v muhit yorugʻlikni qanchalik sekinlashtirishini oʻlchaydi (havo ≈ 1.00, suv 1.33, shisha ≈ 1.5). Normaldan oʻlchangan burchaklar **n₁ sin θ₁ = n₂ sin θ₂** tenglamasiga boʻysunadi."],
      ["Toʻla ichki qaytish", "Zichroq muhitdan siyrakroq muhitga oʻtishda singan nur normaldan uzoqlashadi. **Chegaraviy burchakdan** kattaroq burchaklarda singan nur umuman boʻlmaydi: butun yorugʻlik qaytadi. Bu **toʻla ichki qaytish** yorugʻlikni optik tolalar ichida ushlab turadi."],
    ],
    f: [
      { n: "Snell qonuni", v: ["ikki muhitning sindirish koʻrsatkichlari", "tushish burchagi (normaldan)", "sinish burchagi (normaldan)"] },
      { n: "Sindirish koʻrsatkichi va chegaraviy burchak", v: ["yorugʻlikning vakuumdagi tezligi, 3.0 × 10⁸", "chegaraviy burchak (faqat n₁ > n₂ boʻlganda)"] },
    ],
    cap: "Tushayotgan nurni burang va muhitlarni almashtiring. Singan nur yoʻqoladigan lahzani kuzating.",
    r: ["Sinish: yorugʻlik tezligi oʻzgargani uchun yoʻnalishini oʻzgartiradi.", "Snell qonuni: n₁ sin θ₁ = n₂ sin θ₂.", "Toʻla ichki qaytish uchun n₁ > n₂ va chegaraviy burchakdan katta burchak kerak."],
    obj: ["Snell qonunini qoʻllash", "Chegaraviy burchakni hisoblash", "Toʻla ichki qaytishni tushuntirish"],
    rw: "Deyarli butun internet trafigi okeanlarni shisha tolalar ichida toʻla ichki qaytish tufayli ushlanib qolgan yorugʻlik koʻrinishida kesib oʻtadi.",
    q: {
      'w-refr-q1': {
        p: "Yorugʻlik nuri havodan shishaga burchak ostida oʻtmoqda. U qaysi tomonga sinadi?",
        o: ["Normalga tomon", "Normaldan uzoqlashib", "U sinmaydi", "Oʻz yoʻli boʻylab ortga"],
        e: "Shisha optik jihatdan zichroq (n ≈ 1.5), shuning uchun yorugʻlik sekinlashadi va normalga tomon sinadi: sinish burchagi tushish burchagidan kichik.",
        h: "Yorugʻlik shishada sekinlashadi.",
      },
      'w-refr-q2': {
        p: "Yorugʻlik havodan (n = 1.00) suvga (n = 1.33) 40° tushish burchagi bilan oʻtmoqda. Sinish burchagi qancha?",
        e: "sin θ₂ = sin 40° / 1.33 = 0.483, demak θ₂ ≈ 28.9° — 40° dan kichik, normalga tomon singan.",
        h: "Avval sin θ₂ ni toping, soʻng arksinusdan foydalaning.",
        m: "30.1° javobi burchakning oʻzini 1.33 ga boʻlishdan chiqadi. Snell qonuni burchaklarning sinuslari bilan ishlaydi.",
        s: ["n₁ sin θ₁ = n₂ sin θ₂", "sin θ₂ = (1.00 × sin 40°) / 1.33 = 0.6428 / 1.33 = 0.4833", "θ₂ = sin⁻¹(0.4833) ≈ 28.9°"],
      },
      'w-refr-q3': {
        p: "Shisha blok (n = 1.50) ichidagi yorugʻlik havo (n = 1.00) bilan chegaraga yetib keldi.",
        e: "sin θc = n₂ / n₁ = 1.00 / 1.50 = 0.667, demak θc ≈ 41.8°. Sirtga kattaroq burchak ostida tushgan har qanday nur toʻla qaytadi.",
        h: "sin θc = n₂ / n₁.",
        sen: "Chegaraviy burchak = ___ °",
      },
      'w-refr-q4': {
        p: "Yorugʻlik havodan suvga oʻtayotganda toʻla ichki qaytish yuz berishi mumkin.",
        e: "U faqat zichroq muhitdan siyrakroq muhitga oʻtishda (n₁ > n₂), masalan suvdan havoga oʻtishda yuz beradi. Zichroq muhitga oʻtishda singan nur har doim mavjud.",
        h: "Nur ikkinchi muhitga «tushmay qolishi» uchun qaysi tomonga sinishi kerak?",
      },
      'w-refr-q5': {
        p: "Shishaning sindirish koʻrsatkichi 1.5 (c = 3.0 × 10⁸ m/s). Masalan, 2e8 koʻrinishida kiriting.",
        e: "v = c / n = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s.",
        h: "n = c / v, demak v = c / n.",
        sen: "Yorugʻlikning shishadagi tezligi = ___ m/s",
      },
    },
  },
  'w-interference': {
    c: [
      ["Superpozitsiya", "Ikki toʻlqin uchrashganda ularning ogʻishlari **qoʻshiladi**. Bir xil fazada doʻnglik doʻnglikka toʻgʻri keladi va kattaroq toʻlqin hosil boʻladi: **kuchaytiruvchi interferensiya**. Aynan qarama-qarshi fazada doʻnglik botiqlikka toʻgʻri keladi va ular bir-birini soʻndiradi: **susaytiruvchi interferensiya**."],
      ["Yoʻl farqi", "Bir xil fazadagi ikki manba **yoʻl farqi** butun sondagi toʻlqin uzunligiga (nλ) teng joylarda yorugʻ yoki qattiq, yarim butun songa ((n + ½)λ) teng joylarda esa qorongʻi yoki sokin nuqta hosil qiladi. Yungning ikki tirqishli tajribasidagi yoʻllar yorugʻlik toʻlqin ekanining ilk isboti boʻlgan."],
      ["Difraksiya", "Toʻlqinlar tirqishdan oʻtganda yoki toʻsiqni aylanib oʻtganda **yoyiladi**. Yoyilish tirqish kattaligi taxminan **toʻlqin uzunligiga teng** boʻlganda eng kuchli — shuning uchun eshik ortidagi odamni eshitasiz (tovush: λ ≈ 1 m), lekin koʻra olmaysiz (yorugʻlik: λ ≈ 0.0005 mm)."],
    ],
    f: [
      { n: "Interferensiya shartlari", v: ["ikki toʻlqin orasidagi yoʻl farqi", "butun son: 0, 1, 2 …", "toʻlqin uzunligi"] },
      { n: "Ikki tirqishdagi interferensiya yoʻllari oraligʻi", v: ["qoʻshni yorugʻ yoʻllar orasidagi masofa", "tirqishlardan ekrangacha masofa", "ikki tirqish orasidagi masofa"], note: "Ekran tirqishlar orasidagi masofaga nisbatan ancha uzoqda boʻlganda oʻrinli." },
    ],
    cap: "Fazalar farqini 0 dan 180° gacha suring va natijaviy toʻlqin oʻsib, soʻng yoʻqolishini kuzating.",
    r: ["Superpozitsiya: ogʻishlar qoʻshiladi.", "Yoʻl farqi nλ → kuchaytiruvchi; (n + ½)λ → susaytiruvchi.", "Difraksiya tirqish ≈ toʻlqin uzunligi boʻlganda eng kuchli.", "Ikki tirqish: w = λD / s."],
    obj: ["Kuchaytiruvchi va susaytiruvchi interferensiyani tushuntirish", "Yoʻl farqi orqali maksimum va minimumlarni bashorat qilish", "Difraksiya qachon sezilarli boʻlishini tavsiflash"],
    rw: "Shovqinni soʻndiruvchi quloqchinlar shovqin bilan susaytiruvchi interferensiya hosil qiladigan «aks tovush» chiqaradi.",
    q: {
      'w-intf-q1': {
        p: "Ikki bir xil toʻlqin aynan qarama-qarshi fazada uchrashdi (doʻnglik botiqlik ustiga). Natija qanday?",
        o: ["Ular bir-birini soʻndiradi: ogʻish nolga teng", "Amplitudasi ikki baravar toʻlqin", "Chastotasi ikki baravar toʻlqin", "Hech narsa oʻzgarmaydi"],
        e: "Ogʻishlar qoʻshiladi: +A va −A har bir nuqtada nol beradi. Bu toʻliq susaytiruvchi interferensiya.",
        h: "+A doʻnglikni −A botiqlikka qoʻshing.",
      },
      'w-intf-q2': {
        p: "Toʻlqin uzunligi 600 nm boʻlgan yorugʻlik oraligʻi 0.50 mm boʻlgan ikki tirqishdan oʻtib, 2.0 m uzoqlikdagi ekranga tushadi. Interferensiya yoʻllari oraligʻi millimetrda qancha?",
        e: "w = λD/s = 2.4 × 10⁻³ m = 2.4 mm. D/s katta boʻlgani uchun juda kichik toʻlqin uzunligi koʻzga koʻrinadigan manzaraga aylanadi.",
        h: "Qoʻyishdan oldin nm va mm ni metrga oʻtkazing.",
        m: "λ ni nm da yoki s ni mm da qoldirish 10³ va undan ortiq marta notoʻgʻri javob beradi.",
        s: ["w = λD / s", "λ = 600 nm = 6.0 × 10⁻⁷ m,  s = 0.50 mm = 5.0 × 10⁻⁴ m", "w = (6.0 × 10⁻⁷ × 2.0) / 5.0 × 10⁻⁴ = 2.4 × 10⁻³ m", "w = 2.4 mm"],
      },
      'w-intf-q3': {
        p: "Difraksiya tirqish toʻlqin uzunligidan ancha katta boʻlganda eng yaxshi seziladi.",
        e: "Yoyilish tirqish kengligi taxminan bir toʻlqin uzunligiga teng boʻlganda eng kuchli. Ancha kengroq tirqishdan toʻlqin deyarli oʻzgarmay oʻtadi.",
        h: "Eshik oldida tovush va yorugʻlikni solishtiring.",
      },
      'w-intf-q4': {
        p: "Biror nuqtada bir xil fazadagi ikki manbadan kelgan toʻlqinlarning yoʻl farqi 2.5 toʻlqin uzunligiga teng. U yerda nima kuzatiladi?",
        o: ["Susaytiruvchi interferensiya (minimum)", "Kuchaytiruvchi interferensiya (maksimum)", "Interferensiya yoʻq", "Chastotasi ikki baravar toʻlqin"],
        e: "2.5λ = (2 + ½)λ. Yarim toʻlqin uzunligiga siljish doʻnglikni botiqlik ustiga tushiradi, shuning uchun toʻlqinlar bir-birini soʻndiradi.",
        h: "2.5 — toʻlqin uzunliklarining butun sonimi yoki yarim butun sonimi?",
      },
      'w-intf-q5': {
        p: "Eshik ortida gaplashayotgan odamni eshitasiz, lekin koʻra olmaysiz. Nega?",
        o: ["Tovush toʻlqin uzunliklari eshik kengligiga yaqin, shuning uchun tovush kuchli difraksiyalanadi; yorugʻlikniki esa ancha kichik", "Tovush yorugʻlikdan tezroq tarqaladi", "Yorugʻlik juda yorqin boʻlgani uchun havoda burchakdan oʻta olmaydi", "Tovush toʻlqinlari koʻndalang"],
        e: "Nutq toʻlqin uzunliklari taxminan 0.3–3 m, yaʼni 0.8 m li eshik bilan taqqoslanadigan darajada. Koʻrinadigan yorugʻlikning toʻlqin uzunligi bundan taxminan million marta kichik, shuning uchun u deyarli yoyilmaydi.",
        h: "Har bir toʻlqin uzunligini tirqish oʻlchami bilan solishtiring.",
      },
    },
  },
};
