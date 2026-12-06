import type { LessonPack } from '../pack';

export const statics1: Record<string, LessonPack> = {
  's-forces': {
    c: [
      ["Kontakt va kontaktsiz kuchlar", "**Kontakt kuchlar** uchun sirtlar tegib turishi kerak: normal kuch, ishqalanish, taranglik, havo qarshiligi. **Kontaktsiz kuchlar** fazo orqali maydonlar vositasida taʼsir qiladi: ogʻirlik, magnit va elektr kuchlari."],
      ["Kuchlar diagrammasi", "**Kuchlar diagrammasi** BITTA jismni va UNGA taʼsir etuvchi barcha kuchlarni uning markazidan chiqqan strelkalar koʻrinishida tasvirlaydi. Strelka uzunligi kuch kattaligini, yoʻnalishi esa kuch yoʻnalishini koʻrsatadi. Bu deyarli har bir mexanika masalasining birinchi qadami."],
      ["Teng taʼsir etuvchi kuch", "**Teng taʼsir etuvchi** (natijaviy) kuch — barcha kuchlarning vektor yigʻindisi. Bir toʻgʻri chiziqdagi kuchlar qoʻshiladi yoki ayiriladi; perpendikulyar kuchlar Pifagor teoremasi boʻyicha qoʻshiladi. Natijaviy kuch nolga teng boʻlsa, jism tezlanmaydi."],
    ],
    f: [
      { n: "Teng taʼsir etuvchi kuch", v: ["teng taʼsir etuvchi kuch"] },
      { n: "Ogʻirlik kuchi", v: ["massa", "gravitatsiya maydoni kuchlanganligi"] },
    ],
    cap: "Bitta yashikka ikki kuch taʼsir qilmoqda. Natijaviy kuchni koʻrish uchun ularning kattaligi va yoʻnalishini sozlang.",
    r: ["Kontakt kuchlar tegishni talab qiladi; kontaktsiz kuchlar maydon orqali taʼsir qiladi.", "Kuchlar diagrammasi BITTA jismga taʼsir etuvchi barcha kuchlarni koʻrsatadi.", "Natijaviy kuch — vektor yigʻindi; u nolga teng boʻlsa → tezlanish yoʻq."],
    obj: ["Kontakt va kontaktsiz kuchlarni aniqlash", "Kuchlar diagrammasini chizish va oʻqish", "Teng taʼsir etuvchi kuchni topish"],
    rw: "Muhandislar birorta bolt buyurtma qilinmasidan oldin koʻprikning har bir tuguni uchun kuchlar diagrammasini chizadi.",
    q: {
      's-forces-q1': {
        p: "Har bir kuchni uning tavsifi bilan moslang.",
        e: "Bu toʻrt kuch deyarli har bir kuchlar diagrammasida uchraydi. Ulardan faqat ogʻirlik kuchi kontaktsiz.",
        h: "Geometriyada «normal» perpendikulyar degan maʼnoni bildiradi.",
        pairs: [["Taranglik kuchi", "Arqon yoki tros orqali uzatiladigan tortish"], ["Normal kuch", "Sirtning unga perpendikulyar itarishi"], ["Ogʻirlik kuchi", "Sayyoraning gravitatsion tortishi"], ["Ishqalanish", "Sirtlar orasidagi sirpanishga qarshilik qiladi"]],
      },
      's-forces-q2': {
        p: "Yashikni ikki arqon tortmoqda: 12 N sharqqa va 5 N shimolga. Teng taʼsir etuvchi kuchning moduli qancha?",
        e: "F_R = √(12² + 5²) = 13 N, yoʻnalishi sharqdan shimolga taxminan 23°.",
        h: "Perpendikulyar kuchlar → Pifagor teoremasi.",
        m: "17 N — kuchlar bir tomonga yoʻnalgan deb olingan; 7 N — ular qarama-qarshi deb olingan.",
        s: ["Kuchlar oʻzaro perpendikulyar.", "F_R = √(12² + 5²) = √(144 + 25)", "F_R = √169 = 13 N"],
      },
      's-forces-q3': {
        p: "Kitob stol ustida tinch turibdi. Nyutonning uchinchi qonuniga koʻra, kitobning ogʻirlik kuchi (Yer kitobni pastga tortadi) bilan qaysi kuch juft boʻladi?",
        o: ["Kitobning Yerni yuqoriga tortishi", "Stolning kitobni yuqoriga itarishi", "Kitobning stolni pastga bosishi", "Kitob va stol orasidagi ishqalanish"],
        e: "Uchinchi qonun juftlari aynan shu ikki jism va bir xil turdagi kuchdan iborat. Yer kitobni pastga tortadi (gravitatsiya) → kitob Yerni teng kuch bilan yuqoriga tortadi (gravitatsiya).",
        h: "Uchinchi qonun juftida ikki jism oʻrin almashadi, kuch turi esa saqlanadi.",
        m: "Bu yerda stolning itarishi ogʻirlik kuchiga teng va qarama-qarshi, lekin u boshqa turdagi kuch (normal kontakt kuchi) boʻlib, oʻsha jismning oʻziga taʼsir qiladi — bu uchinchi qonun jufti emas, muvozanatdir.",
      },
      's-forces-q4': {
        p: "Magnit kuchi — kontaktsiz kuch.",
        e: "Magnit qisqichni oraliq masofadan oʻz magnit maydoni orqali tortadi — tegish shart emas.",
        h: "Magnitlar tortishi uchun tegib turishi kerakmi?",
      },
      's-forces-q5': {
        p: "Aravachaga oʻngga 30 N va chapga 18 N kuchlar taʼsir qilmoqda.",
        e: "Bir toʻgʻri chiziqdagi qarama-qarshi kuchlar ayiriladi: 30 − 18 = 12 N, oʻngga.",
        h: "Qarama-qarshi yoʻnalishlar → ayiring.",
        sen: "Teng taʼsir etuvchi kuch = oʻngga ___ N",
      },
    },
  },
  's-moments': {
    c: [
      ["Aylantiruvchi taʼsir", "Kuch jismni tayanch nuqtasi atrofida **aylantirishi** mumkin. Uning aylantiruvchi taʼsiri **kuch momenti** deyiladi. U kuchga HAM, kuchning tayanchdan qanchalik uzoqda taʼsir qilishiga HAM bogʻliq."],
      ["Perpendikulyar masofa — yelka", "Moment = kuch × tayanchdan kuchning taʼsir chizigʻigacha boʻlgan **perpendikulyar masofa** (kuch yelkasi). Taʼsir chizigʻi tayanchdan oʻtadigan kuchning momenti umuman yoʻq — eshikni oshiq-moshigʻi yonidan itarib koʻring."],
      ["Richaglar kuchni koʻpaytiradi", "Uzun gayka kaliti, lom va gʻildirakli zambil — hammasi d masofani oshiradi, shunda kichik kuch katta moment hosil qiladi. Momentlar **nyuton-metrda (N·m)** oʻlchanadi va **soat mili boʻyicha** yoki **soat miliga qarshi** deb tavsiflanadi."],
    ],
    f: [{ n: "Kuch momenti", v: ["kuch momenti", "kuch", "tayanchdan perpendikulyar masofa (yelka)"] }],
    cap: "Yuklarni arginchoq boʻylab suring. Momentlar teng boʻlganda u muvozanatga keladi.",
    r: ["Moment = kuch × perpendikulyar masofa, birligi N·m.", "Tayanchdan oʻtuvchi kuchlar moment hosil qilmaydi.", "Richaglar katta yelka hisobiga kichik kuchdan katta moment oladi."],
    obj: ["Kuch momentini hisoblash", "Richaglar kuchni qanday koʻpaytirishini tushuntirish"],
    rw: "Uzunroq kalit qotib qolgan gaykani oʻsha kuch bilan boʻshatadi, chunki moment kattaroq.",
    q: {
      's-mom-q1': {
        p: "Nega eshik tutqichlari oshiq-moshiqdan uzoqqa oʻrnatiladi?",
        o: ["Kattaroq masofa oʻsha kuch uchun kattaroq moment beradi", "Bu eshikni yengillashtiradi", "Bu oshiq-moshiqdagi ishqalanishni kamaytiradi", "Bu eshikning ogʻirligini oshiradi"],
        e: "M = F × d. d katta boʻlsa, eshikni ochish uchun zarur momentni hosil qilishga kichik kuch yetarli.",
        h: "M = F × d haqida oʻylang.",
      },
      's-mom-q2': {
        p: "Mexanik gayka markazidan 0.25 m uzoqlikda kalitga toʻgʻri burchak ostida 40 N kuch qoʻydi. Qanday moment hosil boʻladi?",
        e: "M = 40 × 0.25 = 10 N·m.",
        h: "Kuchni masofaga (metrlarda) koʻpaytiring.",
        m: "25 cm ni 25 deb olsangiz 1000 chiqadi — masofalarni doim metrga oʻtkazing.",
        s: ["M = F × d", "M = 40 N × 0.25 m", "M = 10 N·m"],
      },
      's-mom-q3': {
        p: "30 kg li bola arginchoq tayanchidan 2.0 m uzoqlikda oʻtiribdi. Muvozanat uchun 40 kg li bola narigi tomonda tayanchdan qancha uzoqlikda oʻtirishi kerak?",
        e: "30 × 2.0 = 40 × d → d = 1.5 m. Ogʻirroq bola tayanchga yaqinroq oʻtiradi.",
        h: "Ikki momentni tenglang. g ikkala tomonda bor va qisqaradi.",
        s: ["Muvozanat: soat mili boʻyicha moment = soat miliga qarshi moment", "30g × 2.0 = 40g × d   (g qisqaradi)", "d = 60 / 40 = 1.5 m"],
      },
      's-mom-q4': {
        p: "Taʼsir chizigʻi tayanch nuqtasidan oʻtuvchi kuch moment hosil qilmaydi.",
        e: "Perpendikulyar masofa nolga teng, shuning uchun M = F × 0 = 0. Eshikni oshiq-moshigʻi yonidan itarish shu sababli foydasiz.",
        h: "Bu holda perpendikulyar masofa qancha?",
      },
      's-mom-q5': {
        p: "Qaysi ifoda kuchning tayanchga nisbatan momentini beradi?",
        o: ["M = F × d⊥", "M = F / d", "M = m × a", "M = F × d²"],
        e: "Moment = kuch × tayanchdan taʼsir chizigʻigacha boʻlgan perpendikulyar masofa.",
        h: "Birligi N·m.",
      },
    },
  },
  's-equilibrium': {
    c: [
      ["Ikki shart", "Jism **muvozanatda** boʻladi, agar (1) **teng taʼsir etuvchi kuch nolga teng** boʻlsa — chiziqli tezlanish yoʻq — VA (2) istalgan nuqtaga nisbatan **natijaviy moment nolga teng** boʻlsa — burchak tezlanish yoʻq."],
      ["Statik va dinamik", "**Statik muvozanat**: tinch holat (koʻprik, javondagi kitob). **Dinamik muvozanat**: oʻzgarmas tezlikdagi harakat (bir tekis yurayotgan avtomobil; unda tortish kuchi = havo qarshiligi + ishqalanish)."],
      ["Momentlar qoidasi", "Muvozanatdagi jism uchun istalgan tayanchga nisbatan **soat mili boʻyicha momentlar yigʻindisi = soat miliga qarshi momentlar yigʻindisi**. Nomaʼlum kuchni tenglamadan chiqarib tashlash uchun tayanchni oʻsha kuch qoʻyilgan nuqtada tanlang."],
    ],
    f: [
      { n: "Muvozanat shartlari", v: ["barcha kuchlar yigʻindisi", "istalgan nuqtaga nisbatan barcha momentlar yigʻindisi"] },
      { n: "Momentlar qoidasi", v: ["moment = F × d"] },
    ],
    cap: "Muvozanat nuqtasini toping: ikkala shart — natijaviy kuch nol va natijaviy moment nol — bajarilishi kerak.",
    r: ["Muvozanat: ΣF = 0 va ΣM = 0.", "Statik (tinch holat) yoki dinamik (oʻzgarmas tezlik).", "Nomaʼlum kuchni yoʻqotish uchun momentlarni oʻsha kuch nuqtasiga nisbatan oling."],
    obj: ["Muvozanatning ikkala shartini aytish", "Nomaʼlum kuchlarni topishda momentlar qoidasini qoʻllash"],
    rw: "Kran tik turadi, chunki uning posangisi yuk momentini muvozanatlaydi.",
    q: {
      's-eq-q1': {
        p: "Samolyot oʻzgarmas balandlikda toʻgʻri chiziq boʻylab oʻzgarmas 250 m/s tezlikda uchmoqda. U qanday holatda?",
        o: ["Dinamik muvozanatda", "Statik muvozanatda", "Muvozanatda emas", "Turgʻunmas muvozanatda"],
        e: "Oʻzgarmas tezlik nol tezlanishni bildiradi, demak natijaviy kuch nol: tortish kuchi = qarshilik, koʻtarish kuchi = ogʻirlik. Harakat + muvozanatlangan kuchlar = dinamik muvozanat.",
        h: "Samolyot tezlanyaptimi?",
        m: "Harakat muvozanatni inkor etmaydi — uni faqat tezlanish inkor etadi.",
      },
      's-eq-q2': {
        p: "Ogʻirligi 100 N boʻlgan 2.0 m li bir jinsli taxta ikki uchidagi tayanchlarda yotibdi. 300 N yuk chap uchidan 0.5 m uzoqlikda turibdi. OʻNG tayanch yuqoriga qanday kuch bilan taʼsir qiladi?",
        e: "Chap uchga nisbatan momentlar: 100 × 1.0 + 300 × 0.5 = R × 2.0 → R = 125 N.",
        h: "Bir jinsli taxtaning ogʻirligi uning oʻrtasiga qoʻyilgan. Momentlarni chap tayanchga nisbatan oling.",
        s: ["Momentlarni chap tayanchga nisbatan oling (uning nomaʼlum kuchi yoʻqoladi).", "Soat mili boʻyicha: 100 N × 1.0 m (taxta ogʻirligi oʻrtada) + 300 N × 0.5 m = 250 N·m", "Soat miliga qarshi: R × 2.0 m", "R = 250 / 2.0 = 125 N"],
      },
      's-eq-q3': {
        p: "Oʻsha taxta: pastga yoʻnalgan toʻliq kuch 400 N, oʻng tayanch esa 125 N beradi.",
        e: "ΣF = 0 → yuqoriga kuchlar = pastga kuchlar: L + 125 = 400 → L = 275 N. Chap tayanch koʻproq yuk koʻtaradi, chunki yuk unga yaqinroq.",
        h: "Yuqoriga yoʻnalgan kuchlar yigʻindisi pastga yoʻnalgan toʻliq kuchga teng boʻlishi kerak.",
        sen: "Chap tayanch kuchi = ___ N",
      },
      's-eq-q4': {
        p: "Agar jismga taʼsir etuvchi natijaviy kuch nolga teng boʻlsa, u albatta muvozanatda boʻladi.",
        e: "Bir toʻgʻri chiziqda yotmagan ikki teng va qarama-qarshi kuch (juft kuch) nol natijaviy kuch, lekin noldan farqli moment beradi — jism aylana boshlaydi. Ikkala shart ham zarur.",
        h: "Rulni ikki qoʻl bilan burashni oʻylab koʻring.",
      },
      's-eq-q5': {
        p: "Chiroq ikki ogʻma trosda tinch osilib turibdi. Troslar taranglik kuchlarining vertikal tashkil etuvchilari haqida nima deyish mumkin?",
        o: ["Ular birgalikda chiroq ogʻirligiga teng", "Har biri ogʻirlikka teng", "Ular nolga teng", "Ularning yigʻindisi ogʻirlikdan katta"],
        e: "Vertikal yoʻnalishda ΣF = 0, shuning uchun yuqoriga yoʻnalgan tashkil etuvchilar birgalikda ogʻirlikni muvozanatlaydi. Gorizontal tashkil etuvchilar esa bir-birini yoʻqotadi.",
        h: "ΣF = 0 ni vertikal yoʻnalishda qoʻllang.",
      },
    },
  },
  's-com': {
    c: [
      ["Butun ogʻirlik uchun bitta nuqta", "**Massa markazi** — butun massa toʻplangan deb qarash mumkin boʻlgan nuqta. Bir jinsli gravitatsiya maydonida u **ogʻirlik markazi** bilan ustma-ust tushadi — ogʻirlik kuchi aynan shu nuqtaga qoʻyilgan."],
      ["Simmetriya yordam beradi", "**Bir jinsli, simmetrik** jismlarda massa markazi geometrik markazda joylashadi: chizgʻichning oʻrtasi, sharning markazi. U hatto modda **tashqarisida** ham boʻlishi mumkin — halqa yoki bumerangning massa markazi boʻsh fazoda yotadi."],
      ["Uni topish", "Yassi shaklni bir nuqtadan osib, vertikal **shoqul chizigʻini** chizing; boshqa nuqtadan osib takrorlang. Chiziqlar massa markazida kesishadi. Bir toʻgʻri chiziqdagi nuqtaviy massalar uchun vaziyatlarning massa boʻyicha vaznli oʻrtachasidan foydalaning."],
    ],
    f: [{ n: "Nuqtaviy massalarning massa markazi", v: ["massa markazining vaziyati", "har bir massa", "har bir massaning vaziyati"] }],
    cap: "Massalarni siljiting va massa markazi ogʻirrogʻi tomon surilishini kuzating.",
    r: ["Massa markazi: ogʻirlik kuchi amalda qoʻyilgan nuqta.", "Simmetrik bir jinsli jismlar: massa markazi geometrik markazda.", "x_cm = Σmx / Σm — ogʻirroq massalarga yaqinroq."],
    obj: ["Massa markazi nima ekanini tushuntirish", "Uni simmetriya yoki hisoblash orqali topish"],
    rw: "Balandlikka sakrovchilar belini yoy shaklida bukadi: tanasi plankaning ustidan, massa markazi esa ostidan oʻtadi.",
    q: {
      's-com-q1': {
        p: "Bir jinsli halqaning massa markazi qayerda?",
        o: ["Uning markazida, boʻsh fazoda", "Halqaning yuqori nuqtasida", "Halqa boʻylab bir tekis taqsimlangan", "Uning massa markazi yoʻq"],
        e: "Simmetriyaga koʻra massa markazi geometrik markazda — garchi u yerda modda boʻlmasa ham.",
        h: "Simmetriyadan foydalaning.",
      },
      's-com-q2': {
        p: "2 kg massa x = 0 m da, 3 kg massa x = 5 m da joylashgan. Ularning massa markazi qayerda?",
        e: "x_cm = 15 / 5 = 3 m — ogʻirroq massaga yaqinroq.",
        h: "Vaznli oʻrtacha: har bir vaziyatni oʻz massasiga koʻpaytiring.",
        m: "2.5 m — oʻrta nuqta; bu faqat massalar teng boʻlganda toʻgʻri.",
        s: ["x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂)", "= (2 × 0 + 3 × 5) / (2 + 3)", "= 15 / 5 = 3 m"],
      },
      's-com-q3': {
        p: "Jismning massa markazi har doim jism moddasining ichida joylashgan.",
        e: "Halqa, taqa, bumerang va «fosberi-flop» usulida sakrayotgan sportchining massa markazi modda tashqarisida yotadi.",
        h: "Teshik kulchani oʻylab koʻring.",
      },
      's-com-q4': {
        p: "Yassi, notoʻgʻri shakldagi kartonning massa markazi qanday topiladi?",
        o: ["Uni ikki xil nuqtadan osib, vertikal shoqul chiziqlari qayerda kesishishini koʻrish", "Uning eng keng joyini oʻlchash", "Uni ikki marta tortish", "Uni qirrasida muvozanatlash"],
        e: "Erkin osilgan jism massa markazi osish nuqtasining aynan ostida boʻlgan holatda tinchlanadi, shuning uchun har bir shoqul chizigʻi massa markazidan oʻtadi. Ikki chiziq uni aniq belgilaydi.",
        h: "Osilgan jism massa markazi osish nuqtasining aynan ostida boʻlganda tinch turadi.",
      },
      's-com-q5': {
        p: "Ikkita teng 1 kg li massa x = 0 m va x = 4 m da joylashgan.",
        e: "Teng massalar → massa markazi oʻrta nuqtada: (0 + 4) / 2 = 2 m.",
        h: "Massalar teng — massa markazi oʻrtada.",
        sen: "x_cm = ___ m",
      },
    },
  },
  's-stability': {
    c: [
      ["Agʻdarilish qoidasi", "Jism **massa markazidan oʻtuvchi vertikal chiziq tayanch yuzasidan tashqariga chiqqanda** agʻdariladi. Shunda ogʻirlik kuchi jismni ortga emas, yanada koʻproq ogʻdiradigan moment hosil qiladi."],
      ["Turgʻunlikni oshirish", "Turgʻunlik **tayanch yuzasi kengayishi** va **massa markazi pasayishi** bilan ortadi. Poyga avtomobillari, yoʻl konuslari va stol chirogʻining ogʻir asosi — hammasi shu gʻoyalardan foydalanadi."],
      ["Muvozanat turlari", "**Turgʻun**: kichik turtkidan soʻng ortga qaytadi (asosida turgan konus). **Turgʻunmas**: yanada ogʻib ketadi (uchida turgan konus). **Farqsiz**: yangi holatida qoladi (yonboshlab yotgan konus)."],
    ],
    f: [{ n: "Qutining agʻdarilish burchagi", v: ["agʻdarila boshlaydigan burchak", "tayanch kengligi", "massa markazining balandligi"], note: "b kattaroq yoki h kichikroq → agʻdarilish burchagi kattaroq → turgʻunroq." }],
    cap: "Blokni ogʻdiring. Ogʻirlik chizigʻi tayanchdan chiqishi bilan u agʻdariladi.",
    r: ["Agʻdarilish ogʻirlik chizigʻi tayanch yuzasidan tashqariga chiqqanda yuz beradi.", "Kengroq tayanch + pastroq massa markazi = turgʻunroq.", "Muvozanat turgʻun, turgʻunmas yoki farqsiz boʻlishi mumkin."],
    obj: ["Jism qachon agʻdarilishini bashorat qilish", "Jismni nima turgʻun qilishini tushuntirish"],
    rw: "Ikki qavatli avtobuslar yoʻlovchi tashishga ruxsat olishidan oldin yuqori qavatiga yuk qoʻyib, 28° gacha ogʻdirib sinaladi.",
    q: {
      's-stab-q1': {
        p: "Poyga avtomobillari past va keng qilib yasaladi, chunki bu…",
        o: ["Massa markazini pasaytirib, tayanchni kengaytiradi va turgʻunlikni oshiradi", "Avtomobil massasini kamaytiradi", "Yaxshiroq ilashish uchun massa markazini koʻtaradi", "Avtomobil ogʻirligini tayanchdan tashqarida taʼsir qildiradi"],
        e: "Past massa markazi va keng gʻildirak bazasi tufayli ogʻirlik chizigʻi tayanchdan chiqishi uchun avtomobil ancha koʻproq ogʻishi kerak, shuning uchun u keskin burilishlarda agʻdarilishga chidamli.",
        h: "Turgʻunlikni ikki omil belgilaydi.",
      },
      's-stab-q2': {
        p: "Bir jinsli qutining tayanchi 0.60 m kenglikda, massa markazi esa poldan 0.40 m balandda. U qanday ogʻish burchagida agʻdarila boshlaydi?",
        e: "36.9° da massa markazi tayanch qirrasining aynan ustida boʻladi. Bundan ozgina oshsa, u agʻdariladi.",
        h: "Tayanch kengligining yarmidan foydalaning.",
        m: "arctan(0.6 / 0.4) = 56.3° toʻliq kenglikdan foydalanadi — lekin massa markazi faqat qirradan, yaʼni tayanchning yarmidan oʻtishi kifoya.",
        s: ["θ = arctan((b / 2) / h)", "= arctan(0.30 / 0.40) = arctan(0.75)", "≈ 36.9°"],
      },
      's-stab-q3': {
        p: "Avtobus tomiga ogʻir yuk ortish uni turgʻunroq qiladi.",
        e: "Tomdagi yuk massa markazini koʻtaradi, shuning uchun avtobus kichikroq burchakda agʻdariladi. Ogʻir yuklar aynan shu sababli pastga joylanadi.",
        h: "Massa markazining balandligi qanday oʻzgaradi?",
      },
      's-stab-q4': {
        p: "Ogʻdirilgan jism qachon agʻdariladi?",
        o: ["Ogʻirlik kuchining taʼsir chizigʻi tayanch yuzasidan tashqariga chiqqanda", "Massa markazi tayanch ustida boʻlganda", "Massasi 10 kg dan katta boʻlganda", "Yuqori qismi tor boʻlganda"],
        e: "Ogʻirlik kuchi tayanchdan tashqarida taʼsir qila boshlagach, u agʻdarilish qirrasiga nisbatan jismni yanada ogʻdiradigan moment hosil qiladi.",
        h: "Ogʻirlik kuchining agʻdarilish qirrasiga nisbatan momentini oʻylab koʻring.",
      },
      's-stab-q5': {
        p: "Har bir muvozanat turini misol bilan moslang.",
        e: "Kichik turtkidan soʻng turgʻun jismlar ortga qaytadi, turgʻunmaslari yanada ogʻadi, farqsizlari esa oʻz joyida qoladi.",
        h: "Qaysi konus yangi holatga dumalab oʻtib, oʻsha yerda qoladi?",
        pairs: [["Turgʻun", "Asosida turgan konus"], ["Turgʻunmas", "Uchida muvozanatlangan konus"], ["Farqsiz", "Yonboshlab yotgan konus"]],
      },
    },
  },
};
