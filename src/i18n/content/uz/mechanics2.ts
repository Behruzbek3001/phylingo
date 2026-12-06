import type { LessonPack } from '../pack';

export const mechanics2: Record<string, LessonPack> = {
  'm-newton': {
    c: [
      ["Birinchi qonun — inersiya", "Jismga **teng taʼsir etuvchi kuch** taʼsir qilmaguncha, u tinch turadi yoki **oʻzgarmas tezlik** bilan harakatini davom ettiradi. Xokkey shaybasi muz ustida deyarli toʻxtamay sirpanadi; avtobus tormoz berganda esa siz oldinga intilasiz, chunki tanangiz harakatini davom ettiradi."],
      ["Ikkinchi qonun — F = ma", "Jismga taʼsir etuvchi teng taʼsir etuvchi kuch uning **massasi × tezlanishiga** teng. Bir xil turtki yengil aravachaga katta, ogʻir yuk mashinasiga esa juda kichik tezlanish beradi. Tezlanish teng taʼsir etuvchi kuch yoʻnalishida boʻladi."],
      ["Uchinchi qonun — juft kuchlar", "A jism B ga taʼsir qilganda, B ham A ga **kattaligi teng va yoʻnalishi qarama-qarshi** kuch bilan taʼsir qiladi. Bu juft kuchlar **turli jismlarga** qoʻyilgan, shuning uchun ular hech qachon bir-birini muvozanatlamaydi. Raketa gazni orqaga itaradi; gaz esa raketani oldinga itaradi."],
    ],
    f: [
      { n: "Nyutonning ikkinchi qonuni", v: ["teng taʼsir etuvchi (natijaviy) kuch", "massa", "tezlanish"] },
      { n: "Ogʻirlik kuchi", v: ["ogʻirlik kuchi (bu kuch)", "gravitatsiya maydoni kuchlanganligi (Yerda 9.8)"] },
    ],
    cap: "Turtki kuchi va massani oʻzgartiring. Strelkalar — kuchlar; aravacha natijaviy kuch yoʻnalishida tezlanadi.",
    r: ["1-qonun: teng taʼsir etuvchi kuch yoʻq → tezlik oʻzgarmaydi.", "2-qonun: F_natijaviy = m·a.", "3-qonun: turli jismlarga qoʻyilgan teng va qarama-qarshi kuchlar.", "Ogʻirlik kuchi W = mg; massa oʻzgarmaydi, ogʻirlik esa oʻzgaradi."],
    obj: ["Nyutonning uch qonunini taʼriflash va qoʻllash", "F = ma ni teng taʼsir etuvchi kuch bilan ishlatish", "Massani ogʻirlikdan farqlash"],
    rw: "Xavfsizlik kamarlari birinchi qonun sababli mavjud: avtomobil toʻxtaganda tanangiz harakatini davom ettiradi.",
    q: {
      'm-newton-q1': {
        p: "Avtobus keskin tormoz berganda yoʻlovchilar oldinga intiladi. Buni qaysi qonun eng yaxshi tushuntiradi?",
        o: ["Nyutonning birinchi qonuni", "Nyutonning ikkinchi qonuni", "Nyutonning uchinchi qonuni", "Butun olam tortishish qonuni"],
        e: "Inersiya: avtobus ular ostida sekinlashayotganda yoʻlovchilar avvalgi tezligi bilan oldinga harakatini davom ettiradi. Ularni hech qanday kuch oldinga itarmaydi.",
        h: "Yoʻlovchilarni haqiqatan ham biror narsa oldinga itaryaptimi?",
        m: "Oldinga yoʻnalgan kuch yoʻq — avtobus sekinlashganda yoʻlovchilar shunchaki harakatini davom ettiradi.",
      },
      'm-newton-q2': {
        p: "60 kg massali konkichiga 300 N teng taʼsir etuvchi kuch taʼsir qilmoqda. Tezlanish qancha?",
        e: "a = F / m = 300 / 60 = 5 m/s².",
        h: "F = ma dan a ni toping.",
        m: "F × m = 18 000 ning birligi notoʻgʻri. Tezlanish = kuch ÷ massa.",
        s: ["F = m · a, demak a = F / m", "a = 300 N / 60 kg", "a = 5 m/s²"],
      },
      'm-newton-q3': {
        p: "Nyutonning uchinchi qonunidagi juft kuchlar teng va qarama-qarshi boʻlgani uchun bir-birini yoʻqqa chiqaradi.",
        e: "Juft kuchlar TURLI jismlarga qoʻyilgan, shuning uchun ular bir-birini muvozanatlay olmaydi. Kuchlar faqat bitta jismga qoʻyilgandagina bir-birini muvozanatlaydi.",
        h: "Devorni itarganingizda har bir kuch qaysi jismga taʼsir qiladi?",
      },
      'm-newton-q4': {
        p: "70 kg massali odamning Yerdagi ogʻirlik kuchini toping (g = 9.8 N/kg).",
        e: "W = mg = 70 × 9.8 = 686 N. Massa (70 kg) hamma joyda bir xil; ogʻirlik esa g ga bogʻliq.",
        h: "Ogʻirlik kuchi = massa × g.",
        sen: "W = ___ N",
      },
      'm-newton-q5': {
        p: "Har bir vaziyatni u namoyish etadigan qonun bilan moslang.",
        e: "Natijaviy kuch yoʻq → oʻzgarmas tezlik (1-qonun). Kattaroq kuch → kattaroq tezlanish (2-qonun). Gazni itarish → gaz ortga itaradi (3-qonun).",
        h: "Qaysi birida ikki jism bir-birini itaradi?",
        pairs: [["Shayba muzda oʻzgarmas tezlikda sirpanadi", "Birinchi qonun"], ["Kuchliroq tepki kattaroq tezlanish beradi", "Ikkinchi qonun"], ["Raketa gaz chiqarib, oldinga harakatlanadi", "Uchinchi qonun"]],
      },
    },
  },
  'm-friction': {
    c: [
      ["Ishqalanish nima", "**Ishqalanish kuchi** sirt boʻylab taʼsir qiladi va ikki sirtning bir-biriga nisbatan **sirpanishiga** qarshilik koʻrsatadi. Usiz yura olmas, mashina hayday olmas va ruchkani ushlay olmas edingiz."],
      ["Tinchlikdagi va sirpanish ishqalanishi", "**Tinchlikdagi ishqalanish** tinch turgan jismni sirpanishdan saqlaydi va sizning turtkingizga teng boʻlib oʻsadi — eng koʻpi μ_s·N gacha. Sirpanish boshlangach, **sirpanish ishqalanishi** μ_k·N taʼsir qiladi. Odatda μ_k < μ_s, shuning uchun ogʻir qutini joyidan qoʻzgʻatish eng qiyin."],
      ["Normal kuch", "Ishqalanish sirtlar bir-biriga qanchalik qattiq bosilishiga — **normal kuch N** ga bogʻliq. Boshqa vertikal kuchlar boʻlmagan tekis polda N ogʻirlik kuchi mg ga teng. Ishqalanish (yaxshi yaqinlashishda) tegish yuzasiga bogʻliq emas."],
    ],
    f: [
      { n: "Sirpanish ishqalanishi", v: ["sirpanish ishqalanish kuchi", "sirpanish ishqalanish koeffitsiyenti", "normal kuch"] },
      { n: "Tinchlikdagi eng katta ishqalanish", v: ["tinchlikdagi ishqalanish koeffitsiyenti"], note: "Tinchlikdagi ishqalanish faqat sirpanishning oldini olish uchun zarur boʻlgan kattalikda boʻladi." },
    ],
    cap: "Ishqalanishni yoqing. Jism faqat turtki tinchlikdagi eng katta ishqalanishdan oshgandagina qoʻzgʻaladi.",
    r: ["Ishqalanish sirtlarning nisbiy sirpanishiga qarshilik qiladi.", "Tinchlikdagi ishqalanish ≤ μ_s·N; sirpanish ishqalanishi = μ_k·N; odatda μ_k < μ_s.", "Tekis sirtda N = mg.", "Tezlanish natijaviy kuchdan kelib chiqadi: turtki minus ishqalanish."],
    obj: ["Tinchlikdagi ishqalanishni sirpanish ishqalanishidan farqlash", "Ishqalanishni μ va normal kuch orqali hisoblash", "Ishqalanish taʼsir qilganda tezlanishni topish"],
    rw: "Blokirovkaga qarshi tormoz tizimi (ABS) shinalarning yoʻlga ilashishini saqlaydi (tinchlikdagi ishqalanish), chunki sirpanib ketish (sirpanish ishqalanishi) mashinani sekinroq toʻxtatadi.",
    q: {
      'm-fric-q1': {
        p: "Nega ogʻir qutini joyidan qoʻzgʻatish uni harakatda ushlab turishdan qiyinroq?",
        o: ["Tinchlikdagi eng katta ishqalanish sirpanish ishqalanishidan katta", "Quti harakatlangach yengillashadi", "Sirpanish ishqalanishi tinchlikdagi ishqalanishdan katta", "Quti harakatlangach ishqalanish yoʻqoladi"],
        e: "Odatda μ_s > μ_k, shuning uchun sirpanishni boshlash uchun kattaroq — tinchlikdagi eng katta ishqalanishni yengish kerak. Harakat boshlangach, kichikroq sirpanish ishqalanishi taʼsir qiladi.",
        h: "Ikki ishqalanish koeffitsiyentini solishtiring.",
      },
      'm-fric-q2': {
        p: "20 kg massali quti μ_k = 0.3 boʻlgan polda sirpanmoqda. Sirpanish ishqalanish kuchi qancha? (g = 9.8 N/kg)",
        e: "N = 196 N, demak f_k = 0.3 × 196 = 58.8 N.",
        h: "Avval normal kuchni toping: N = mg.",
        m: "6 N javobi 0.3 × 20 dan chiqadi — siz normal kuch (nyutondagi kuch) oʻrniga massaga koʻpaytirgansiz.",
        s: ["Tekis poldagi normal kuch: N = mg = 20 × 9.8 = 196 N", "f_k = μ_k · N", "f_k = 0.3 × 196 = 58.8 N"],
      },
      'm-fric-q3': {
        p: "Oʻsha 20 kg li quti (ishqalanish 58.8 N) 100 N kuch bilan itarilmoqda.",
        e: "F_natijaviy = 100 − 58.8 = 41.2 N, demak a = 41.2 / 20 = 2.06 m/s².",
        h: "Avval natijaviy kuchni toping (turtki minus ishqalanish), soʻng a = F_natijaviy / m.",
        m: "5 m/s² javobida ishqalanish hisobga olinmagan — tezlanishni faqat NATIJAVIY kuch hosil qiladi.",
        sen: "Tezlanish = ___ m/s²",
      },
      'm-fric-q4': {
        p: "Ishqalanish kuchi har doim orqaga — harakat yoʻnalishingizga qarama-qarshi yoʻnalgan.",
        e: "Ishqalanish sirtlarning bir-biriga NISBATAN SIRPANISHIGA qarshilik qiladi. Yurganingizda oyogʻingiz yerni orqaga itaradi, shuning uchun oyogʻingizga taʼsir etuvchi ishqalanish OLDINGA yoʻnalgan — sizni aynan shu harakatlantiradi.",
        h: "Yura boshlaganingizda sizni nima oldinga itaradi?",
      },
      'm-fric-q5': {
        p: "Oʻsha polda qutining massasini ikki marta oshirdingiz. Sirpanish ishqalanish kuchi qanday oʻzgaradi?",
        o: ["Ikki marta ortadi", "Ikki marta kamayadi", "Oʻzgarmaydi", "Toʻrt marta ortadi"],
        e: "f_k = μ_k·N = μ_k·mg. m ni ikki marta oshirish N ni, demak ishqalanishni ham ikki marta oshiradi.",
        h: "Normal kuch massaga qanday bogʻliq?",
      },
    },
  },
  'm-momentum': {
    c: [
      ["Impuls", "**Impuls** p — massa × tezlik. U kg·m/s da oʻlchanadigan vektor. Sekin yuk mashinasi ham, tez uchayotgan oʻq ham katta impulsga ega boʻlishi mumkin."],
      ["Impulsning saqlanishi", "**Yopiq tizimda** (tashqi teng taʼsir etuvchi kuch yoʻq) har qanday toʻqnashuv yoki portlashda **toʻliq impuls oldin = toʻliq impuls keyin**. Bu kinetik energiya issiqlik va tovushga sarflangan hollarda ham oʻrinli."],
      ["Kuch impulsi", "Maʼlum vaqt davomida taʼsir etgan kuch impulsni oʻzgartiradi: **F·Δt = Δp**. Xavfsizlik yostiqchalari, ezilish zonalari va yerga tushganda tizzani bukish — hammasi Δt ni uzaytiradi, shuning uchun oʻsha Δp uchun **kichikroq kuch** kerak boʻladi."],
    ],
    f: [
      { n: "Impuls", v: ["impuls", "massa", "tezlik"] },
      { n: "Saqlanish qonuni va kuch impulsi", v: ["toʻqnashuvgacha tezlik", "toʻqnashuvdan keyingi tezlik", "kuch impulsi"] },
    ],
    cap: "Ikki aravacha toʻqnashib, yopishib qoladi. Toʻliq impuls oldin va keyin bir xil.",
    r: ["p = mv; impuls — vektor (kg·m/s).", "Yopiq tizimda toʻliq impuls saqlanadi.", "Kuch impulsi F·Δt = Δp — zarba vaqti uzaysa, kuch kichrayadi."],
    obj: ["Impuls va kuch impulsini hisoblash", "Toʻqnashuvga impulsning saqlanish qonunini qoʻllash", "Zarba vaqtining uzayishi kuchni qanday kamaytirishini tushuntirish"],
    rw: "Ezilish zonalari va xavfsizlik yostiqchalari toʻqnashuvni millisekundlardan sekundning oʻndan bir ulushlarigacha choʻzib, hayotni saqlaydi.",
    q: {
      'm-mom-q1': {
        p: "Qaysi birining impulsi kattaroq: 5 m/s tezlikdagi 1000 kg li avtomobilnikimi yoki 8 m/s tezlikdagi 50 kg li yuguruvchinikimi?",
        o: ["Avtomobilniki", "Yuguruvchiniki", "Ular teng", "Yoʻnalishsiz aytib boʻlmaydi"],
        e: "Avtomobil: 1000 × 5 = 5000 kg·m/s. Yuguruvchi: 50 × 8 = 400 kg·m/s. Avtomobil sekinroq harakatlansa-da, uning impulsi 12 martadan ortiq katta.",
        h: "Har biri uchun p = mv ni hisoblang.",
      },
      'm-mom-q2': {
        p: "3 m/s tezlikda harakatlanayotgan 2 kg li aravacha tinch turgan 1 kg li aravachaga urildi. Ular yopishib qoldi. Keyingi tezligi qancha?",
        e: "6 kg·m/s toʻliq impuls 3 kg ga taqsimlanadi, demak v = 2 m/s.",
        h: "Oldingi impuls = keyingi impuls. Toʻqnashuvdan keyin massa 2 + 1 kg.",
        m: "3 m/s javobida qoʻshilgan massa unutilgan; 1.5 m/s esa impulsni saqlash oʻrniga tezlikni teng boʻlishdan chiqadi.",
        s: ["Oldingi impuls: 2 × 3 + 1 × 0 = 6 kg·m/s", "Keyin 3 kg umumiy massa v tezlik bilan harakatlanadi", "3 × v = 6 → v = 2 m/s"],
      },
      'm-mom-q3': {
        p: "Xavfsizlik yostiqchasi avariya paytida yoʻlovchi impulsining oʻzgarishini kamaytiradi.",
        e: "Yoʻlovchi har ikki holda ham bir xil tezlikdan tinch holatga oʻtadi, shuning uchun Δp bir xil. Yostiqcha toʻxtash VAQTINI uzaytiradi, bu esa KUCHNI kamaytiradi (F = Δp / Δt).",
        h: "Yoʻlovchi baribir toʻxtab qoladimi?",
      },
      'm-mom-q4': {
        p: "Futbolchi toʻpni 0.2 s davomida oʻrtacha 50 N kuch bilan tepdi.",
        e: "Kuch impulsi = F·Δt = 50 × 0.2 = 10 N·s; bu toʻp impulsining oʻzgarishiga teng.",
        h: "Kuch impulsi = kuch × vaqt.",
        sen: "Kuch impulsi = ___ N·s",
      },
      'm-mom-q5': {
        p: "Qaysi tenglama kuch impulsini ifodalaydi?",
        o: ["F·Δt = Δp", "F = m·v", "p = F·d", "F·Δp = Δt"],
        e: "Kuch impulsi — kuchning uning taʼsir vaqtiga koʻpaytmasi; u impulsning oʻzgarishiga teng. Bu Nyuton ikkinchi qonunining impuls orqali yozilishi.",
        h: "Birliklar: N·s = kg·m/s.",
      },
    },
  },
  'm-energy': {
    c: [
      ["Ish", "Kuch biror narsani **kuch yoʻnalishida** siljitganda **ish** bajaradi: W = F·d·cos θ. Sumkani oʻzgarmas tezlikda gorizontal olib yurganingizda, yuqoriga yoʻnalgan kuchingiz unga nisbatan **ish bajarmaydi**, chunki u harakatga perpendikulyar."],
      ["Kinetik va potensial energiya", "Harakatdagi jismlar **kinetik energiyaga** ½mv² ega. Koʻtarilgan jismlar **gravitatsion potensial energiya** mgh ni saqlaydi. Koptok tushayotganda potensial energiya kinetik energiyaga aylanadi — havo qarshiligini hisobga olmasak, yigʻindi oʻzgarmaydi: **energiya saqlanadi**."],
      ["Quvvat", "**Quvvat** — ish bajarish yoki energiya uzatish jadalligi: P = W / t, **vattlarda** oʻlchanadi (1 W = 1 J/s). Bir xil yukni koʻtarayotgan ikki lift bir xil ish bajaradi, lekin tezroq koʻtaradigani quvvatliroq."],
    ],
    f: [
      { n: "Bajarilgan ish", v: ["bajarilgan ish", "kuch", "siljish masofasi", "kuch va harakat yoʻnalishi orasidagi burchak"] },
      { n: "Energiya va quvvat", v: ["koʻtarilish balandligi", "quvvat", "vaqt"] },
    ],
    cap: "Koptokni yoʻlakcha boʻylab suring. Kinetik + potensial energiya oʻzgarmas qoladi.",
    r: ["Ish W = F·d·cos θ; kuch yoʻnalishida siljish yoʻq → ish yoʻq.", "KE = ½mv², GPE = mgh; toʻliq energiya saqlanadi.", "Quvvat P = W / t, vattlarda."],
    obj: ["Ish, kinetik va potensial energiyani hisoblash", "Energiyaning saqlanish qonunini qoʻllash", "Quvvatni hisoblash"],
    rw: "Amerika togʻlari attraksioniga motor faqat birinchi tepalik uchun kerak; shundan soʻng u balandlikni tezlikka va aksincha almashtirib boradi.",
    q: {
      'm-en-q1': {
        p: "Siz qutini xona boʻylab oʻzgarmas tezlikda va oʻzgarmas balandlikda olib oʻtdingiz. Yuqoriga yoʻnalgan tutib turuvchi kuchingiz qutiga nisbatan qancha ish bajardi?",
        o: ["Nol", "mgh", "F × xona boʻylab masofa", "Tezligingizga bogʻliq"],
        e: "Kuchingiz vertikal, harakat esa gorizontal (θ = 90°, cos 90° = 0), demak W = 0. Qutining energiyasi oʻzgarmaydi.",
        h: "Ish uchun kuch yoʻnalishida siljish kerak.",
        m: "Siz charchaysiz — lekin bu mushaklaringiz ichki energiya sarflayotgani, qutiga nisbatan bajarilgan ish emas.",
      },
      'm-en-q2': {
        p: "2 kg massali koptok 5 m balandlikdan tashlandi. Havo qarshiligini hisobga olmaganda, u yerga urilish oldidan qanday tezlikda boʻladi? (g = 9.8 m/s²)",
        e: "v = √(2gh) = √98 ≈ 9.9 m/s. Eʼtibor bering: massa qisqarib ketadi — ogʻirroq koptok ham xuddi shu tezlikda tushadi.",
        h: "mgh ni ½mv² ga tenglang va v ni toping.",
        s: ["Yoʻqotilgan GPE = olingan KE: mgh = ½mv²", "Massa qisqaradi: v = √(2gh)", "v = √(2 × 9.8 × 5) = √98 ≈ 9.9 m/s"],
      },
      'm-en-q3': {
        p: "Motor 50 kg yukni 20 s ichida 12 m balandlikka koʻtardi (g = 9.8 N/kg).",
        e: "Ish = mgh = 50 × 9.8 × 12 = 5880 J. Quvvat = 5880 / 20 = 294 W.",
        h: "Koʻtarishda bajarilgan ish = mgh. Soʻng vaqtga boʻling.",
        sen: "Foydali quvvat = ___ W",
      },
      'm-en-q4': {
        p: "Avtomobil tezligini ikki marta oshirish uning kinetik energiyasini ikki marta oshiradi.",
        e: "KE = ½mv², shuning uchun v ni ikki marta oshirish KE ni 2² = 4 marta oshiradi. Tormozlanish yoʻli tezlik ortishi bilan shu sababli juda tez uzayadi.",
        h: "KE formulasida v ning darajasiga qarang.",
      },
      'm-en-q5': {
        p: "Har bir kattalikni uning formulasi bilan moslang.",
        e: "Barcha energiyalar va ish joullarda oʻlchanadi; quvvat esa vattlarda (J/s).",
        h: "Quvvat — jadallik, unda vaqt qatnashadi.",
        pairs: [["Kinetik energiya", "½mv²"], ["Gravitatsion potensial energiya", "mgh"], ["Bajarilgan ish", "F·d·cos θ"], ["Quvvat", "W / t"]],
      },
    },
  },
};
