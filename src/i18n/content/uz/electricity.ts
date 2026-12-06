import type { LessonPack } from '../pack';

export const electricity: Record<string, LessonPack> = {
  'e-charge': {
    c: [
      ["Zaryadning ikki turi", "Protonlar **musbat**, elektronlar **manfiy** zaryadga ega. **Bir xil ishorali zaryadlar itarishadi; har xil ishoralilari tortishadi.** Neytral jismda ikkala turdan teng miqdorda boʻladi."],
      ["Ishqalash orqali zaryadlash", "Sharni sochga ishqalash **elektronlarni** bir materialdan ikkinchisiga oʻtkazadi. Shar elektron oladi → manfiy; soch ularni yoʻqotadi → musbat. Protonlar yadrolarda mahkam turadi. Zaryad **saqlanadi** — u faqat koʻchadi."],
      ["Zaryad kvantlangan", "Zaryad **elementar zaryad e = 1.6 × 10⁻¹⁹ C** ning butun karralilaridan iborat. Zaryadlar orasidagi kuch **Kulon qonuniga** boʻysunadi — bu ham gravitatsiya kabi masofa kvadratiga teskari proporsional qonun."],
    ],
    f: [
      { n: "Kulon qonuni", v: ["elektrostatik kuch", "Kulon doimiysi, 8.99 × 10⁹", "zaryadlar", "zaryadlar orasidagi masofa"] },
      { n: "Kvantlangan zaryad", v: ["elektronlar (yoki protonlar) soni", "elementar zaryad, 1.6 × 10⁻¹⁹"] },
    ],
    cap: "Zaryadlarni va ular orasidagi masofani oʻzgartiring. Kuch strelkalari Kulon qonuniga boʻysunadi.",
    r: ["Bir xil ishorali zaryadlar itarishadi; har xil ishoralilari tortishadi.", "Zaryadlashda elektronlar koʻchadi; zaryad saqlanadi.", "Q = ne, bunda e = 1.6 × 10⁻¹⁹ C.", "Kulon qonuni: F = kq₁q₂ / r² (masofa kvadratiga teskari proporsional)."],
    obj: ["Jismlar qanday zaryadlanishini tavsiflash", "Kulon qonunini sifat jihatdan qoʻllash", "Q = ne dan foydalanish"],
    rw: "Sviterni yechganingizdagi chirsillash — millionlab elektronlarning ortga sakrashi.",
    q: {
      'e-charge-q1': {
        p: "Shar sochingizga ishqalangandan soʻng manfiy zaryadlandi. Nega?",
        o: ["U sochingizdan elektron oldi", "U sochingizga proton berdi", "U yangi elektronlar yaratdi", "U sochingizdan proton oldi"],
        e: "Ishqalash orqali zaryadlashda faqat elektronlar koʻchadi. Ortiqcha elektronlar → manfiy zaryad. Elektron yoʻqotgan sochingiz esa musbat boʻlib qoladi.",
        h: "Qaysi zarralar materiallar orasida erkin koʻcha oladi?",
        m: "Protonlar atom yadrolarida bogʻlangan va ishqalashda koʻchmaydi. Zaryad hech qachon yaratilmaydi — faqat koʻchadi.",
      },
      'e-charge-q2': {
        p: "Jismning zaryadi −1.6 μC. Unda nechta ortiqcha elektron bor? (e = 1.6 × 10⁻¹⁹ C; 10¹³ ni 1e13 deb kiritishingiz mumkin)",
        e: "n = 1.6 × 10⁻⁶ / 1.6 × 10⁻¹⁹ = 10¹³ — kundalik kichik zaryad uchun oʻn trillion elektron.",
        h: "Mikro = 10⁻⁶. Toʻliq zaryadni bitta elektron zaryadiga boʻling.",
        s: ["n = Q / e", "n = 1.6 × 10⁻⁶ C / 1.6 × 10⁻¹⁹ C", "n = 1 × 10¹³ ta elektron"],
        u: "ta elektron",
      },
      'e-charge-q3': {
        p: "Ikki zaryad orasidagi masofa ikki marta oshirildi. Ular orasidagi kuch qanday oʻzgaradi?",
        o: ["¼ qismiga teng boʻladi", "Ikki marta kamayadi", "Ikki marta ortadi", "Oʻzgarmaydi"],
        e: "Kulon qonuni masofa kvadratiga teskari proporsional: F ∝ 1/r². r ni ikki marta oshirish → kuch 2² = 4 ga boʻlinadi.",
        h: "Formuladagi r² ga qarang.",
        m: "Ikki marta kamayish teskari proporsional (1/r) qonun boʻlar edi. Elektr kuchi tezroq kamayadi: 1/r².",
      },
      'e-charge-q4': {
        p: "Jismni ishqalab zaryadlaganingizda protonlar bir jismdan ikkinchisiga oʻtadi.",
        e: "Protonlarni yadroda kuchli yadro kuchi ushlab turadi. Faqat elektronlar koʻchadi.",
        h: "Atomda protonlar qayerda joylashgan?",
      },
      'e-charge-q5': {
        p: "Har bir atamani uning maʼnosi bilan moslang.",
        e: "Metallar tok oʻtkazadi, chunki ularda erkin (umumlashgan) elektronlar bor. Izolyatorlar elektronlarini mahkam ushlab turadi.",
        h: "Simlar oʻtkazgichdan yasaladi va izolyator bilan qoplanadi.",
        pairs: [["Oʻtkazgich", "Zaryad oson oqadi (masalan, mis)"], ["Izolyator", "Zaryad oqishiga qarshilik qiladi (masalan, rezina)"], ["Kulon", "Zaryadning SI birligi"], ["Elementar zaryad", "1.6 × 10⁻¹⁹ C"]],
      },
    },
  },
  'e-current': {
    c: [
      ["Tok kuchi", "**Elektr toki kuchi** — zaryad oqimining jadalligi: I = Q / t. Bir **amper** (A) — sekundiga bir kulon. **Shartli tok yoʻnalishi** + dan − ga; simdagi elektronlar esa aslida teskari tomonga siljiydi."],
      ["Kuchlanish (potensiallar farqi)", "**Kuchlanish** — zaryad birligiga uzatiladigan energiya: V = W / Q. Bir **volt** = bir kulonga bir joul. 12 V li batareya har bir kulonga zanjirda sarflash uchun 12 J energiya beradi."],
      ["Ularni oʻlchash", "**Ampermetr** **ketma-ket** ulanadi (tok u orqali oqadi). **Voltmetr** esa element uchlariga **parallel** ulanadi va uning ikki tomonidagi zaryad birligiga toʻgʻri keladigan energiyani solishtiradi."],
    ],
    f: [
      { n: "Tok kuchi", v: ["tok kuchi", "zaryad", "vaqt"] },
      { n: "Potensiallar farqi", v: ["potensiallar farqi (kuchlanish)", "uzatilgan energiya"] },
    ],
    cap: "Kuchlanishni oshiring va zaryadlar zanjir boʻylab tezroq oqishini kuzating.",
    r: ["Tok kuchi I = Q / t, amperlarda.", "Kuchlanish V = W / Q, voltlarda (J/C).", "Ampermetr ketma-ket, voltmetr parallel ulanadi."],
    obj: ["Tok kuchi va kuchlanishga taʼrif berish", "I = Q / t va V = W / Q dan foydalanish", "Ampermetr va voltmetrni toʻgʻri ulash"],
    rw: "Telefon zaryadlagichidagi «5 V, 2 A» yozuvi zaryad birligiga toʻgʻri keladigan energiyani va sekundiga oʻtadigan zaryadni bildiradi.",
    q: {
      'e-cur-q1': {
        p: "Chiroq orqali 10 s da 30 C zaryad oʻtdi. Tok kuchi qancha?",
        e: "I = 30 / 10 = 3 A — har sekundda uch kulon.",
        h: "Tok kuchi = sekundiga oʻtgan zaryad.",
        s: ["I = Q / t", "I = 30 C / 10 s", "I = 3 A"],
      },
      'e-cur-q2': {
        p: "12 V li batareya zanjir boʻylab 2 C zaryadni koʻchirdi.",
        e: "W = V × Q = 12 × 2 = 24 J. Har bir kulon 12 J oladi.",
        h: "V = W / Q ni oʻzgartirib yozing.",
        sen: "Uzatilgan energiya = ___ J",
      },
      'e-cur-q3': {
        p: "Chiroqdan oʻtayotgan tokni oʻlchash uchun ampermetr qanday ulanishi kerak?",
        o: ["Chiroq bilan ketma-ket", "Chiroq bilan parallel", "Batareya uchlariga", "Farqi yoʻq"],
        e: "Ampermetr chiroq ORQALI oqayotgan zaryadni sanashi kerak, shuning uchun u oʻsha konturga (ketma-ket) ulanadi. Uning qarshiligi juda kichik, shu sababli tokka deyarli taʼsir qilmaydi.",
        h: "Tok asbob orqali oqishi kerak.",
      },
      'e-cur-q4': {
        p: "Metall simda shartli tok yoʻnalishi elektronlar harakati yoʻnalishi bilan bir xil.",
        e: "Shartli tok yoʻnalishi (+ dan − ga) elektronlar kashf etilishidan oldin belgilangan. Elektronlar manfiy, shuning uchun ular − dan + ga, shartli tokka qarama-qarshi siljiydi.",
        h: "Elektronlar manfiy zaryadlangan.",
      },
      'e-cur-q5': {
        p: "Qaysi tenglama potensiallar farqini aniqlaydi?",
        o: ["V = W / Q", "V = Q / t", "V = Q × t", "V = W × Q"],
        e: "Kuchlanish — zaryad birligiga toʻgʻri keladigan energiya: kulonga joul.",
        h: "1 V = 1 J/C.",
      },
    },
  },
  'e-resistance': {
    c: [
      ["Tokka qarshilik", "**Qarshilik** element tokka qanchalik kuchli qarshilik koʻrsatishini oʻlchaydi. Qarshilik katta → oʻsha kuchlanishda tok kichik. U **omlarda (Ω)** oʻlchanadi. Harakatlanayotgan elektronlar tebranayotgan ionlar bilan toʻqnashib, energiyani issiqlik sifatida beradi."],
      ["Qarshilikka nima taʼsir qiladi?", "Sim uchun: **uzunroq** → qarshilik koʻproq; **yoʻgʻonroq** (koʻndalang kesimi katta) → qarshilik kamroq; **material** ham muhim (misda kichik, nixromda katta). Bularni **solishtirma qarshilik ρ** ifodalaydi."],
      ["Temperatura", "Metallarda qarshilik **temperatura ortishi bilan ortadi** — ionlar kuchliroq tebranib, koʻproq toʻsqinlik qiladi. Choʻgʻlanma lampaning qarshiligi qizigan sari ortadi, shuning uchun uning I–V grafigi egri."],
    ],
    f: [{ n: "Simning qarshiligi", v: ["qarshilik", "materialning solishtirma qarshiligi", "uzunlik", "koʻndalang kesim yuzasi"] }],
    cap: "Qarshilikni oshiring — zaryad oqimi sekinlashadi.",
    r: ["Qarshilik (Ω) tokka toʻsqinlik qiladi.", "R = ρL / A: uzunroq → koʻproq, yoʻgʻonroq → kamroq.", "Metallarda qarshilik temperatura bilan ortadi."],
    obj: ["Qarshilik nima ekanini tushuntirish", "Uzunlik, yoʻgʻonlik va temperatura unga qanday taʼsir qilishini bashorat qilish"],
    rw: "Ingichka uzaytirgich simlari quvvatli asboblar ulanganda qiziydi: ingichka sim — kattaroq qarshilik.",
    q: {
      'e-res-q1': {
        p: "Sim xuddi shu material va yoʻgʻonlikdagi, lekin ikki marta uzun sim bilan almashtirildi. Uning qarshiligi…",
        o: ["Ikki marta ortadi", "Ikki marta kamayadi", "Oʻzgarmaydi", "Toʻrt marta ortadi"],
        e: "R = ρL / A, demak R uzunlik L ga proporsional. Ikki marta uzun → qarshilik ikki marta katta.",
        h: "R ∝ L.",
      },
      'e-res-q2': {
        p: "Mis simning (ρ = 1.7 × 10⁻⁸ Ω·m) uzunligi 10 m, koʻndalang kesim yuzasi 1.0 × 10⁻⁶ m². Uning qarshiligi qancha?",
        e: "R = 1.7 × 10⁻⁸ × 10 / 10⁻⁶ = 0.17 Ω. Misning solishtirma qarshiligi juda kichik boʻlgani uchun u simlar yasashda ishlatiladi.",
        h: "Solishtirma qarshilikni uzunlikka koʻpaytirib, yuzaga boʻling.",
        s: ["R = ρL / A", "R = (1.7 × 10⁻⁸ × 10) / 1.0 × 10⁻⁶", "R = 1.7 × 10⁻⁷ / 10⁻⁶ = 0.17 Ω"],
      },
      'e-res-q3': {
        p: "Xuddi shu material va uzunlikdagi yoʻgʻonroq simning qarshiligi kichikroq.",
        e: "Kattaroq koʻndalang kesim yuzasi A zaryadlarga koʻproq yoʻl beradi: R = ρL / A kamayadi.",
        h: "Keng avtomagistral bilan tor yoʻlni solishtiring.",
      },
      'e-res-q4': {
        p: "Grafikda ikki element uchun tok kuchining kuchlanishga bogʻliqligi koʻrsatilgan. Qaysi biri choʻgʻlanma lampa?",
        o: ["Y — egri chizigʻi yotiqlashadi, demak qarshilik ortadi", "X — chizigʻi toʻgʻri", "Ikkalasi ham — ular koordinata boshidan boshlanadi", "Hech biri — lampalar tok oʻtkazmaydi"],
        e: "Lampa qizigan sari qarshiligi ortadi, shuning uchun har bir qoʻshimcha volt kamroq tok qoʻshadi — egri chiziq yotiqlashadi. X — qarshiligi oʻzgarmas (10 Ω) omik rezistor.",
        h: "Qaysi elementning qarshiligi qizigan sari oʻzgaradi?",
        gx: "kuchlanish (V)",
        gy: "tok kuchi (A)",
        gl: ["X", "Y"],
      },
      'e-res-q5': {
        p: "Nega metall qiziganda uning qarshiligi ortadi?",
        o: ["Ionlar kuchliroq tebranadi, shuning uchun elektronlar ular bilan tez-tez toʻqnashadi", "Metall elektronlarini yoʻqotadi", "Sim qisqaradi", "Issiqlik qoʻshimcha protonlar yaratadi"],
        e: "Temperatura yuqori → ionlarning tebranishi kattaroq → siljiyotgan elektronlar bilan toʻqnashuvlar tez-tez → tokka qarshilik koʻproq.",
        h: "Elektronlar nima bilan toʻqnashishini oʻylab koʻring.",
      },
    },
  },
  'e-ohm': {
    c: [
      ["Qonun", "Oʻzgarmas temperaturadagi **omik oʻtkazgich** uchun tok kuchi kuchlanishga **toʻgʻri proporsional**: **V = I R**. Kuchlanishni ikki marta oshirsangiz, tok kuchi ham ikki marta ortadi."],
      ["I–V grafigi", "Omik oʻtkazgich tok–kuchlanish grafigida **koordinata boshidan oʻtuvchi toʻgʻri chiziq** beradi. Tok kuchi y oʻqida boʻlganda qiyalik 1/R ga teng: **tikroq** chiziq **kichikroq** qarshilikni bildiradi."],
      ["Elektr quvvati", "Quvvat — energiya uzatish jadalligi: **P = V I**. Om qonuni bilan birlashtirsak, **P = I²R = V²/R**. 230 V dagi 2300 W li choynak 10 A tok oladi."],
    ],
    f: [
      { n: "Om qonuni", v: ["kuchlanish", "tok kuchi", "qarshilik"] },
      { n: "Elektr quvvati", v: ["quvvat"] },
    ],
    cap: "V va R ni oʻzgartiring; asboblar koʻrsatkichlari doim V = IR ni qanoatlantiradi.",
    r: ["Omik oʻtkazgichlar uchun V = IR.", "I–V grafigi: koordinata boshidan oʻtuvchi toʻgʻri chiziq; tikroq = R kichikroq.", "P = VI = I²R = V²/R."],
    obj: ["V = IR ni qoʻllash", "I–V grafigidan qarshilikni aniqlash", "Elektr quvvatini hisoblash"],
    rw: "Saqlagich nominali P = VI yordamida tanlanadi: 230 V dagi 2300 W li choynak 10 A tok oladi.",
    q: {
      'e-ohm-q1': {
        p: "9 V li batareya 450 Ω li rezistorga ulangan. Qanday tok oqadi?",
        e: "I = 9 / 450 = 0.02 A = 20 mA.",
        h: "V = IR dan I ni toping.",
        m: "50 javobi R / V dan chiqadi — bu teskari nisbat.",
        s: ["I = V / R", "I = 9 V / 450 Ω", "I = 0.02 A (20 mA)"],
      },
      'e-ohm-q2': {
        p: "6 Ω li rezistor orqali 2 A tok oqmoqda.",
        e: "V = IR = 2 × 6 = 12 V: har bir kulon rezistordan oʻtayotganda 12 J energiya beradi.",
        h: "V = I × R.",
        sen: "Undagi kuchlanish = ___ V",
      },
      'e-ohm-q3': {
        p: "Bu I–V chiziqlari ikki rezistor — A va B ga tegishli. Qaysi birining qarshiligi katta?",
        o: ["B — 20 Ω", "A — 5 Ω", "A — 20 Ω", "Ular teng"],
        e: "R = V / I. A: 10 / 2 = 5 Ω. B: 10 / 0.5 = 20 Ω. I–V grafigida yotiqroq chiziqning qarshiligi kattaroq.",
        h: "R = V / I. Ikkalasini 10 V da oʻqing.",
        m: "I–V grafigida tikroq chiziq har bir voltga KOʻPROQ tok toʻgʻri kelishini, yaʼni qarshilik KICHIKROQ ekanini bildiradi.",
        gx: "kuchlanish (V)",
        gy: "tok kuchi (A)",
        gl: ["A", "B"],
      },
      'e-ohm-q4': {
        p: "230 V tarmoqqa ulangan choynak 10 A tok oladi. Uning quvvati qancha?",
        e: "P = VI = 230 × 10 = 2300 W.",
        h: "Quvvat = kuchlanish × tok kuchi.",
        s: ["P = V × I", "P = 230 × 10", "P = 2300 W (2.3 kW)"],
      },
      'e-ohm-q5': {
        p: "Omik rezistordagi kuchlanishni ikki marta oshirish undan oʻtayotgan tok kuchini ikki marta oshiradi.",
        e: "I = V / R, R oʻzgarmas, demak I ∝ V. Aynan shu proporsionallik Om qonunining mohiyatidir.",
        h: "Omik oʻtkazgichda R oʻzgarmas qoladi.",
      },
    },
  },
  'e-circuits': {
    c: [
      ["Ketma-ket ulash", "**Ketma-ket** ulangan elementlar bitta konturda joylashadi. Ularning har biridan **bir xil tok** oqadi; manba kuchlanishi ular orasida **taqsimlanadi**; umumiy qarshilik **qoʻshiladi**: R = R₁ + R₂. Bitta lampa kuysa, butun kontur uziladi."],
      ["Parallel ulash", "**Parallel** ulangan elementlar alohida tarmoqlarda joylashadi. Har bir tarmoq **manbaning toʻliq kuchlanishini** oladi; tarmoqlardagi toklar **qoʻshilib**, umumiy tokni beradi. Tarmoq qoʻshish umumiy qarshilikni **kamaytiradi**."],
      ["Saqlanish qoidalari", "**Kirxgofning toklar qonuni**: tugunga kirgan tok = chiqqan tok (zaryad saqlanadi). **Kuchlanishlar qonuni**: istalgan kontur boʻylab kuchlanish ortishlari kuchlanish tushishlariga teng (energiya saqlanadi)."],
    ],
    f: [
      { n: "Ketma-ket ulashdagi qarshilik", v: ["qarshilik"] },
      { n: "Parallel ulashdagi qarshilik", v: ["umumiy qarshilik (har qanday tarmoqnikidan kichik)"] },
    ],
    cap: "Ketma-ket va parallel ulash orasida almashtiring. Toklar va umumiy qarshilikni solishtiring.",
    r: ["Ketma-ket: tok bir xil, kuchlanish taqsimlanadi, R qoʻshiladi.", "Parallel: kuchlanish bir xil, toklar qoʻshiladi, R kamayadi.", "Tugunlarda tok saqlanadi; konturlar boʻylab energiya saqlanadi."],
    obj: ["Ketma-ket va parallel zanjirlarni solishtirish", "Umumiy qarshilikni hisoblash", "Tugun qoidasini qoʻllash"],
    rw: "Uylarda simlar parallel ulanadi: bitta lampa kuysa, boshqa chiroqlar oʻchmaydi.",
    q: {
      'e-circ-q1': {
        p: "4 Ω va 12 Ω li rezistorlar parallel ulangan. Ularning umumiy qarshiligi qancha?",
        e: "1/R = 1/4 + 1/12 = 1/3, demak R = 3 Ω — har bir rezistorning oʻzidan kichik.",
        h: "Teskari qiymatlarni qoʻshing, soʻng natijani aylantiring.",
        m: "16 Ω — ketma-ket ulashdagi yigʻindi. Parallel ulashda umumiy qarshilik eng kichik rezistornikidan ham KICHIK boʻlishi kerak.",
        s: ["1/R = 1/4 + 1/12", "1/R = 3/12 + 1/12 = 4/12", "R = 12 / 4 = 3 Ω"],
      },
      'e-circ-q2': {
        p: "Nega uydagi chiroqlar va rozetkalar parallel ulanadi?",
        o: ["Har biri tarmoqning toʻliq kuchlanishini oladi va mustaqil yoqib-oʻchiriladi", "Bu umumiy qarshilikni oshiradi", "Har bir asbobdan bir xil tok oqadi", "Kamroq sim sarflanadi"],
        e: "Parallel ulashda har bir asbob toʻliq 230 V ni oladi va birini oʻchirish (yoki birining ishdan chiqishi) boshqalarining zanjirini uzmaydi.",
        h: "Bitta lampa kuyganda boshqa chiroqlar bilan nima boʻladi?",
      },
      'e-circ-q3': {
        p: "6 Ω va 3 Ω li rezistorlar 18 V li manbaga ketma-ket ulangan.",
        e: "R_umumiy = 6 + 3 = 9 Ω. I = V / R = 18 / 9 = 2 A, ikkala rezistorda bir xil.",
        h: "Avval umumiy qarshilikni toping.",
        sen: "Tok kuchi = ___ A",
      },
      'e-circ-q4': {
        p: "Parallel ulangan rezistorlar sonini oshirish zanjirning umumiy qarshiligini oshiradi.",
        e: "Har bir yangi tarmoq zaryadga yana bir yoʻl ochadi, shuning uchun umumiy tok ortadi, umumiy qarshilik esa kamayadi.",
        h: "Supermarketda kassalar koʻpaysa…",
      },
      'e-circ-q5': {
        p: "Har bir tushunchani uning tavsifi bilan moslang.",
        e: "Bu qoidalar har qanday zanjirni tahlil qilish imkonini beradi. Saqlagich simlarni qizib ketishdan himoya qiladi.",
        h: "Zaryad tugunda toʻplanib qola olmaydi.",
        pairs: [["Ketma-ket", "Har bir elementdan bir xil tok oʻtadi"], ["Parallel", "Har bir tarmoqda kuchlanish bir xil"], ["Tugun qoidasi", "Kirgan tok = chiqqan tok"], ["Saqlagich", "Tok haddan oshsa, erib zanjirni uzadi"]],
      },
    },
  },
};
