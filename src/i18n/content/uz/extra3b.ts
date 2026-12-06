import type { LessonPack } from '../pack';

export const extra3b: Record<string, LessonPack> = {
  'e-field': {
    c: [
      ["Maydon nima", "**Elektr maydon** — zaryadga kuch taʼsir qiladigan soha. Uning kuchlanganligi — **zaryad birligiga toʻgʻri keladigan kuch**: E = F / q, birligi N/C. **Kuch chiziqlari** musbat zaryad qaysi tomonga itarilishini koʻrsatadi — ular musbat zaryadlardan chiqib, manfiy zaryadlarga kiradi."],
      ["Ikki muhim maydon", "**Nuqtaviy zaryad** atrofida maydon masofa kvadratiga teskari proporsional kamayadi: E = kQ / r². Ikki **parallel plastina** orasida esa maydon **bir jinsli**: E = V / d, plastinalar orasining hamma joyida bir xil."],
      ["Potensial va energiya", "**Potensiallar farqi** — zaryad birligiga toʻgʻri keladigan energiya. V potensiallar farqi orqali koʻchirilgan q zaryad **W = qV** energiya oladi yoki yoʻqotadi. 1 V dan oʻtgan bitta elektron bir **elektronvolt** oladi: 1.6 × 10⁻¹⁹ J."],
    ],
    f: [
      { n: "Elektr maydon kuchlanganligi", v: ["elektr maydon kuchlanganligi", "zaryadga taʼsir etuvchi kuch", "maydonga joylashtirilgan zaryad"], note: "Yoʻnalishi musbat zaryadga taʼsir etuvchi kuch yoʻnalishi bilan bir xil." },
      { n: "Bir jinsli maydon va energiya", v: ["potensiallar farqi", "plastinalar orasidagi masofa", "uzatilgan energiya"], note: "E = V / d faqat parallel plastinalar orasida, ularning chetlaridan uzoqda oʻrinli." },
    ],
    cap: "Zaryadlarni va ular orasidagi masofani oʻzgartiring. Strelkalar har bir zaryadga ikkinchisining maydonida taʼsir etuvchi kuchni koʻrsatadi.",
    w: { t: "Nuqtaviy zaryadning maydoni", s: ["Zaryad 4.0 × 10⁻⁶ C; undan 0.30 m uzoqlikdagi maydonni toping (k = 8.99 × 10⁹ N·m²/C²)", "E = kQ / r² = 8.99 × 10⁹ × 4.0 × 10⁻⁶ / 0.30²", "E = 35 960 / 0.090", "E ≈ 4.0 × 10⁵ N/C"] },
    obj: ["Elektr maydon kuchlanganligiga taʼrif berish", "Parallel plastinalar orasidagi maydonni hisoblash", "W = qV dan foydalanish"],
    rw: "Sensorli ekran barmogʻingizni u mitti elektr maydonni qanday buzishini sezib aniqlaydi.",
    r: ["Maydon kuchlanganligi E = F / q; chiziqlar + dan − ga yoʻnalgan.", "Nuqtaviy zaryad: E = kQ / r². Parallel plastinalar: E = V / d.", "Uzatilgan energiya W = qV."],
    q: {
      'e-field-q1': {
        p: "Musbat zaryad bir jinsli elektr maydonda tinch holatdan qoʻyib yuborildi. U nima qiladi?",
        o: ["Maydon yoʻnalishida tezlanadi", "Maydonga qarshi tezlanadi", "Joyida qoladi", "Oʻzgarmas tezlikda harakatlanadi"],
        e: "Musbat zaryadga taʼsir etuvchi kuch F = qE maydon boʻylab yoʻnalgan. Oʻzgarmas kuch oʻzgarmas tezlanish beradi.",
        h: "Kuch chiziqlari musbat zaryadga taʼsir etuvchi kuch yoʻnalishini koʻrsatadi.",
      },
      'e-field-q2': {
        p: "Ikki parallel plastina orasidagi masofa 0.020 m, ular orasidagi potensiallar farqi 500 V. Plastinalar orasidagi maydon kuchlanganligi qancha?",
        e: "E = 500 / 0.020 = 25 000 V/m, bu 25 000 N/C bilan bir xil.",
        h: "Kuchlanishni plastinalar orasidagi masofaga boʻling.",
        m: "10 javobi boʻlish oʻrniga V × d ni koʻpaytirishdan chiqadi.",
        s: ["E = V / d", "E = 500 V / 0.020 m", "E = 25 000 V/m"],
      },
      'e-field-q3': {
        p: "2.0 × 10⁻⁶ C zaryad 3.0 × 10⁴ N/C kuchlanganlikli maydonda joylashgan.",
        e: "F = qE = 2.0 × 10⁻⁶ × 3.0 × 10⁴ = 6.0 × 10⁻² N = 0.060 N.",
        h: "E = F / q ni oʻzgartirib yozing.",
        sen: "Zaryadga taʼsir etuvchi kuch = ___ N",
      },
      'e-field-q4': {
        p: "Elektr maydon kuch chiziqlari manfiy zaryadlardan musbat zaryadlarga tomon yoʻnalgan.",
        e: "Kuch chiziqlari musbat sinov zaryadiga taʼsir etuvchi kuchni koʻrsatadi; u musbat zaryadlardan itariladi va manfiylariga tortiladi. Demak, chiziqlar musbatdan manfiyga boradi.",
        h: "Musbat zaryad qaysi tomonga itariladi?",
      },
      'e-field-q5': {
        p: "Elektron (zaryadi 1.6 × 10⁻¹⁹ C) 1000 V potensiallar farqi orqali tezlatildi. U qancha energiya oladi?",
        o: ["1.6 × 10⁻¹⁶ J", "1.6 × 10⁻²² J", "1000 J", "1.6 × 10⁻¹⁹ J"],
        e: "W = qV = 1.6 × 10⁻¹⁹ × 1000 = 1.6 × 10⁻¹⁶ J, yaʼni 1000 elektronvolt.",
        h: "Zaryadni potensiallar farqiga koʻpaytiring.",
      },
    },
  },
  'e-capacitors': {
    c: [
      ["Zaryad toʻplash", "**Kondensator** — izolyator bilan ajratilgan ikki oʻtkazgich. Batareyaga ulanganda bir plastinasi +Q, ikkinchisi −Q zaryad oladi. **Sigʻim** C = Q / V har bir voltga qancha zaryad toʻplanishini bildiradi, birligi — **farad**. Haqiqiy kondensatorlar mikrofaradlarda oʻlchanadi."],
      ["Toʻplangan energiya", "Zaryadlangan kondensatorda **E = ½CV²** energiya toʻplanadi. Kvadrat tufayli kuchlanishni ikki marta oshirish energiyani **toʻrt marta** oshiradi. Fotoapparat chaqnogʻi ham, defibrillyator ham bu energiyani sekundning mingdan bir necha ulushida boʻshatadi."],
      ["Zaryadlanish va razryadlanish", "Rezistor orqali kondensator bir tekis jadallikda boʻshamaydi: zaryad **eksponensial** kamayadi. **Vaqt doimiysi** τ = RC — zaryad boshlangʻich qiymatining taxminan 37% igacha tushadigan vaqt."],
    ],
    f: [
      { n: "Sigʻim", v: ["sigʻim", "bitta plastinada toʻplangan zaryad", "plastinalar orasidagi potensiallar farqi"] },
      { n: "Toʻplangan energiya va vaqt doimiysi", v: ["toʻplangan energiya", "vaqt doimiysi", "razryad zanjirining qarshiligi"], note: "Bir vaqt doimiysidan soʻng zaryadning taxminan 37% i qoladi." },
    ],
    cap: "Kuchlanish va sigʻimni oshiring. Toʻplangan energiya kuchlanish kvadratiga proporsional oʻsadi.",
    w: { t: "Defibrillyatordagi energiya", s: ["32 μF li kondensator 5000 V gacha zaryadlangan", "E = ½CV² = ½ × 32 × 10⁻⁶ × 5000²", "5000² = 2.5 × 10⁷, demak E = 16 × 10⁻⁶ × 2.5 × 10⁷", "E = 400 J, u bir necha millisekundda beriladi"] },
    obj: ["C = Q / V dan foydalanish", "Kondensatorda toʻplangan energiyani hisoblash", "Eksponensial razryad va vaqt doimiysini tavsiflash"],
    rw: "Telefon ekrani har safar teginishni qayd etganda, sigʻimning mitti oʻzgarishini oʻlchaydi.",
    r: ["C = Q / V, faradlarda oʻlchanadi.", "Toʻplangan energiya E = ½CV².", "Razryad eksponensial, vaqt doimiysi τ = RC."],
    q: {
      'e-cap-q1': {
        p: "Kondensator kuchlanishi ikki marta katta batareyaga qayta ulandi. Unda toʻplangan energiya…",
        o: ["Toʻrt marta ortadi", "Ikki marta ortadi", "Oʻzgarmaydi", "Ikki marta kamayadi"],
        e: "E = ½CV². V ni ikki marta oshirish V² ni toʻrt marta oshiradi, demak toʻplangan energiya toʻrt marta katta boʻladi.",
        h: "Energiya formulasida V ning darajasiga qarang.",
      },
      'e-cap-q2': {
        p: "470 μF li kondensator 12 V gacha zaryadlangan. Unda qancha zaryad toʻplangan? (5.64e-3 deb kiritishingiz mumkin.)",
        e: "Q = CV = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C, yaʼni 5.64 mC.",
        h: "Avval mikrofaradni faradga oʻtkazing.",
        m: "5640 javobi sigʻimni mikrofaradda qoldirishdan chiqadi.",
        s: ["Q = C · V", "C = 470 μF = 470 × 10⁻⁶ F", "Q = 470 × 10⁻⁶ × 12 = 5.64 × 10⁻³ C"],
      },
      'e-cap-q3': {
        p: "100 μF li kondensator 300 V gacha zaryadlangan.",
        e: "E = ½CV² = ½ × 100 × 10⁻⁶ × 300² = ½ × 10⁻⁴ × 9 × 10⁴ = 4.5 J.",
        h: "Kuchlanishni kvadratga koʻtaring, faraddagi sigʻimga koʻpaytiring, soʻng ikkiga boʻling.",
        sen: "Toʻplangan energiya = ___ J",
      },
      'e-cap-q4': {
        p: "Rezistor orqali razryadlanayotgan kondensator boʻshaguncha zaryadini bir tekis jadallikda yoʻqotadi.",
        e: "Razryad eksponensial: zaryad kamaygan sari kuchlanish, demak tok ham kamayadi. U har bir teng vaqt oraligʻida bir xil miqdorni emas, bir xil ulushni yoʻqotadi.",
        h: "Kondensatordagi kuchlanish tushgan sari tok bilan nima boʻladi?",
      },
      'e-cap-q5': {
        p: "100 μF li kondensator 10 kΩ li rezistor orqali razryadlanmoqda. Vaqt doimiysi qancha?",
        o: ["1 s", "0.1 s", "10 s", "1000 s"],
        e: "τ = RC = 10 000 Ω × 100 × 10⁻⁶ F = 1 s.",
        h: "kΩ ni Ω ga, μF ni F ga oʻtkazing, soʻng koʻpaytiring.",
      },
    },
  },
  'e-kirchhoff': {
    c: [
      ["Tugun qonuni", "Zaryad tugunda toʻplanib qola olmaydi va yoʻqolib ham ketmaydi, shuning uchun **tugunga kirayotgan toklar yigʻindisi chiqayotgan toklar yigʻindisiga teng**. Bu — **zaryadning** saqlanishi."],
      ["Kontur qonuni", "Istalgan yopiq konturni bir marta aylanib chiqqanda **EYuKlar yigʻindisi I·R kuchlanish tushishlari yigʻindisiga teng**. Manba zaryadga bergan har bir joul konturning qayeridadir sarflanadi. Bu — **energiyaning** saqlanishi."],
      ["Ichki qarshilik", "Haqiqiy batareyaning ichida r qarshilik bor, shuning uchun EYuKning bir qismi tok tashqariga chiqmasdanoq yoʻqoladi: **V = ε − Ir**. Olinayotgan tok qancha katta boʻlsa, qisqichlardagi kuchlanish shuncha past — avtomobil starteri ishlaganda faralar xiralashishining sababi shu."],
    ],
    f: [
      { n: "Kirxgof qonunlari", v: ["tarmoqdagi tok kuchi", "manbaning EYuKi", "qarshilik"], note: "Birinchisi har bir tugunda, ikkinchisi har bir yopiq kontur boʻylab oʻrinli." },
      { n: "Qisqichlardagi kuchlanish", v: ["batareya qisqichlaridagi kuchlanish", "ichki qarshilik"] },
    ],
    cap: "Ketma-ket va parallel ulash orasida almashtiring. Har bir holda tugundagi toklar va kontur boʻylab kuchlanishlar yigʻindisi mos keladi.",
    w: { t: "Yuklama ostidagi batareya", s: ["EYuKi 12 V, ichki qarshiligi 1.0 Ω boʻlgan batareya 5.0 Ω li rezistorga ulangan", "Kontur qonuni: 12 = I × (5.0 + 1.0), demak I = 2.0 A", "Qisqichlardagi kuchlanish V = ε − Ir = 12 − 2.0 × 1.0", "V = 10 V: ikki volt batareya ichida yoʻqoladi"] },
    obj: ["Tugun va kontur qonunlarini qoʻllash", "Har bir qonunni saqlanish qonuni bilan bogʻlash", "Ichki qarshilikni hisobga olib qisqichlardagi kuchlanishni hisoblash"],
    rw: "Yuklama ostida kuchlanishi tushib ketadigan telefon batareyasining ichki qarshiligi katta — bu eskirishning birinchi belgisi.",
    r: ["Tugun qonuni: kirgan tok = chiqqan tok (zaryad).", "Kontur qonuni: EYuKlar yigʻindisi = IR tushishlari yigʻindisi (energiya).", "Qisqichlardagi kuchlanish V = ε − Ir."],
    q: {
      'e-kir-q1': {
        p: "Tugunga 2 A va 3 A toklar kirmoqda. Chiqayotgan ikki simdan biri 4 A tok tashiydi. Ikkinchisi qancha?",
        o: ["1 A, tugundan chiqadi", "9 A, tugundan chiqadi", "1 A, tugunga kiradi", "5 A, tugundan chiqadi"],
        e: "Kirgan toklar yigʻindisi = 2 + 3 = 5 A. Chiqqan toklar yigʻindisi ham 5 A boʻlishi kerak, demak ikkinchi sim tugundan 5 − 4 = 1 A tok olib chiqadi.",
        h: "Kirgan tok = chiqqan tok.",
      },
      'e-kir-q2': {
        p: "EYuKi 12 V, ichki qarshiligi 0.50 Ω boʻlgan batareya 4.0 A tok bermoqda. Uning qisqichlaridagi kuchlanish qancha?",
        e: "Ichki qarshilikda 4.0 × 0.50 = 2.0 V tushadi, tashqi zanjirga 10 V qoladi.",
        h: "Batareya ichida yoʻqolgan kuchlanishni ayiring.",
        s: ["V = ε − I · r", "V = 12 − 4.0 × 0.50", "V = 12 − 2.0 = 10 V"],
      },
      'e-kir-q3': {
        p: "Ichki qarshiligi hisobga olinmaydigan 9 V li batareya 2 Ω va 4 Ω li rezistorlar bilan ketma-ket ulangan.",
        e: "Umumiy qarshilik = 6 Ω, demak I = 9 / 6 = 1.5 A. 4 Ω li rezistorda 1.5 × 4 = 6 V, 2 Ω li rezistorda esa qolgan 3 V tushadi.",
        h: "Avval tokni toping, soʻng 4 Ω li rezistor uchun V = IR dan foydalaning.",
        sen: "4 Ω li rezistordagi kuchlanish = ___ V",
      },
      'e-kir-q4': {
        p: "Kirxgofning kontur qonuni zaryadning saqlanish qonunini ifodalaydi.",
        e: "Kontur qonuni zaryad birligiga manbalardan olingan energiya elementlarda yoʻqotilgan energiyaga teng ekanini aytadi: bu energiyaning saqlanishi. Zaryadning saqlanishini tugun qonuni ifodalaydi.",
        h: "Kuchlanish — zaryad birligiga toʻgʻri keladigan energiya.",
      },
      'e-kir-q5': {
        p: "Ikki konturli zanjirni tahlil qilish bosqichlarini tartibga soling.",
        e: "Notoʻgʻri taxmin qilingan yoʻnalish shunchaki manfiy tok beradi, shuning uchun belgilash birinchi oʻrinda turadi va hech bir taxmin javobni buzmaydi.",
        h: "Toklarga nom berilmaguncha tenglama yoza olmaysiz.",
        items: ["Har bir tarmoqdagi tokni yoʻnalishi bilan belgilang", "Tugun tenglamasini yozing", "Har bir mustaqil kontur uchun kontur tenglamasini yozing", "Tenglamalar tizimini yeching"],
      },
    },
  },
  'e-induction': {
    c: [
      ["Magnit oqimi", "Gʻaltakdan oʻtuvchi **magnit oqimi** Φ = BA: maydon induksiyasining u tik kesib oʻtadigan yuzaga koʻpaytmasi, birligi — **veber**. Oqim gʻaltakdan qancha magnit maydon oʻtayotganini hisoblash usulidir."],
      ["Faradey va Lens", "**Faradey qonuni**: induksiya EYuKi gʻaltakdan oʻtuvchi **oqimning oʻzgarish jadalligining** oʻramlar soniga koʻpaytmasiga teng: ε = N ΔΦ / Δt. **Lens qoidasi** yoʻnalishni beradi: induksion tok doim uni yuzaga keltirgan **oʻzgarishga qarshilik qiladi** — aks holda energiya yoʻqdan paydo boʻlar edi."],
      ["Transformatorlar va elektr tarmogʻi", "Transformator oʻzgaruvchan tok kuchlanishini oʻramlari nisbatida oʻzgartiradi. Agar u ideal boʻlsa, kirish quvvati chiqish quvvatiga teng: **V_p I_p = V_s I_s**. Kuchlanishni oshirish tokni kichraytiradi, bu esa elektr uzatish liniyalaridagi I²R qizishini kamaytiradi — yuqori kuchlanishda uzatishning sababi shu."],
    ],
    f: [
      { n: "Faradey qonuni", v: ["induksiya EYuKi", "oʻramlar soni", "bitta oʻramdan oʻtuvchi oqimning oʻzgarishi", "oʻzgarish uchun ketgan vaqt"], note: "Oʻzgarish davomidagi oʻrtacha EYuKni beradi; yoʻnalishini Lens qoidasi aniqlaydi." },
      { n: "Ideal transformator", v: ["birlamchi va ikkilamchi kuchlanishlar", "birlamchi va ikkilamchi toklar"], note: "Yoʻqotishsiz ideal transformator; haqiqiylarining FIK 95–99%." },
    ],
    cap: "Tok kuchini va yoʻnalishini oʻzgartiring. Aynan shunday oʻzgaruvchan maydon yaqin oradagi gʻaltakda kuchlanish induksiyalaydi.",
    w: { t: "Nega elektr uzatish liniyalarida yuqori kuchlanish ishlatiladi", s: ["Qarshiligi 5 Ω boʻlgan kabel orqali 1 MW quvvat uzating", "10 kV da: I = P / V = 100 A, demak yoʻqotish I²R = 100² × 5 = 50 000 W (5%)", "100 kV da: I = 10 A, demak yoʻqotish 10² × 5 = 500 W (0.05%)", "Kuchlanishni oʻn marta oshirish yoʻqotishni yuz marta kamaytiradi"] },
    obj: ["Magnit oqimi va induksiya EYuKini hisoblash", "Lens qoidasini qoʻllash", "Elektr energiyasi nega yuqori kuchlanishda uzatilishini tushuntirish"],
    rw: "Simsiz zaryadlagich — ikkiga boʻlingan transformator: bir gʻaltagi taglikda, ikkinchisi telefonda.",
    r: ["Oqim Φ = BA, veberlarda.", "Faradey: ε = N ΔΦ / Δt. Lens: induksion tok oʻzgarishga qarshilik qiladi.", "Ideal transformator: V_p I_p = V_s I_s.", "Yuqori kuchlanish — kichik tok va kichik I²R yoʻqotish."],
    q: {
      'e-ind-q1': {
        p: "Magnit voltmetrga ulangan gʻaltak ichiga kiritildi, soʻng uning ichida qoʻzgʻalmas ushlab turildi. Voltmetr nimani koʻrsatadi?",
        o: ["Faqat magnit harakatlanayotgan paytda koʻrsatkich beradi", "Butun vaqt davomida barqaror koʻrsatkich beradi", "Hech qachon koʻrsatkich bermaydi", "Faqat magnit tinch turganda koʻrsatkich beradi"],
        e: "EYuK faqat gʻaltakdan oʻtuvchi oqim oʻzgarayotgan paytda induksiyalanadi. Magnit toʻxtagach, oqim oʻzgarmas boʻladi va koʻrsatkich nolga tushadi.",
        h: "Faradey qonuni oqimning oʻzgarish jadalligiga bogʻliq.",
      },
      'e-ind-q2': {
        p: "200 oʻramli gʻaltakning har bir oʻramidan oʻtuvchi oqim 0.50 s da 0.030 Wb ga oʻzgardi. Qanday EYuK induksiyalanadi?",
        e: "ε = 200 × 0.030 / 0.50 = 12 V. Oʻramlar koʻproq, oʻzgarish kattaroq yoki tezroq boʻlsa — EYuK kattaroq.",
        h: "Oʻramlar sonini oqim oʻzgarishiga koʻpaytirib, vaqtga boʻling.",
        s: ["ε = N · ΔΦ / Δt", "ε = 200 × 0.030 / 0.50", "ε = 6.0 / 0.50 = 12 V"],
      },
      'e-ind-q3': {
        p: "Ideal transformator 230 V ni 11.5 V gacha pasaytiradi va telefonga 2.0 A tok beradi.",
        e: "V_p I_p = V_s I_s, demak I_p = 11.5 × 2.0 / 230 = 0.10 A. Kuchlanish 20 marta pasaydi, shuning uchun tok 20 marta ortdi.",
        h: "Kirish quvvati chiqish quvvatiga teng.",
        sen: "Birlamchi tok = ___ A",
      },
      'e-ind-q4': {
        p: "Elektr energiyasi kabellarda issiqlik sifatida isrof boʻladigan energiyani kamaytirish uchun yuqori kuchlanishda uzatiladi.",
        e: "Berilgan quvvat uchun yuqoriroq kuchlanish kichikroq tokni bildiradi, I²R qizish yoʻqotishi esa tok kvadratiga proporsional kamayadi.",
        h: "Kabeldagi yoʻqotish I²R ga teng.",
      },
      'e-ind-q5': {
        p: "Lens qoidasiga koʻra induksion tok shunday yoʻnalishda oqadiki, u…",
        o: ["Uni yuzaga keltirgan oʻzgarishga qarshilik qiladi", "Uni yuzaga keltirgan oʻzgarishga yordam beradi", "Har doim soat mili boʻyicha oqadi", "Faqat gʻaltak qarshiligiga bogʻliq"],
        e: "Agar induksion tok oʻzgarishga yordam berganida, effekt cheksiz oʻsib, yoʻqdan energiya yaratar edi. Oʻzgarishga qarshilik qilish — energiyaning saqlanish qonuni talabi.",
        h: "Energiyaning saqlanishini oʻylab koʻring.",
      },
    },
  },
  'a-engines': {
    c: [
      ["Issiqlik mashinasi nima qiladi", "**Issiqlik mashinasi** issiq jismdan Q_h issiqlik oladi, uning bir qismini **ishga** W aylantiradi, qolgani Q_c ni esa sovuq jismga berishga majbur: W = Q_h − Q_c. Uning **FIK** η = W / Q_h."],
      ["Karno chegarasi", "Hatto mukammal, ishqalanishsiz mashina ham **η = 1 − T_c / T_h** dan oʻta olmaydi; temperaturalar **kelvinda**. Yaxshiroq natija uchun issiqroq isitkich yoki sovuqroq sovutkich kerak. Haqiqiy elektr stansiyalari 35–45% ga erishadi."],
      ["Entropiya", "**Entropiya** energiya qanchalik tarqalganini oʻlchaydi. Har qanday real jarayonda toʻliq entropiya **ortadi**: issiqlik oʻz-oʻzidan issiqdan sovuqqa oʻtadi, hech qachon aksincha emas. Sovutkich issiqlikni «tepaga» faqat unga nisbatan **ish** bajarilgani uchun koʻchira oladi."],
    ],
    f: [
      { n: "Issiqlik mashinasining FIK", v: ["FIK, oʻnli kasr koʻrinishida", "bir siklda bajarilgan ish", "isitkichdan olingan issiqlik", "sovutkichga berilgan issiqlik"] },
      { n: "Karno (eng katta) FIK", v: ["isitkich temperaturasi", "sovutkich temperaturasi"], note: "Temperaturalar kelvinda boʻlishi shart. Hech bir real mashina bu chegaraga yetmaydi." },
    ],
    cap: "Isitkich va sovutkich temperaturalarini oʻzgartiring. Ish oqimining mumkin boʻlgan eng katta kengligini ularning nisbati belgilaydi.",
    w: { t: "Avtomobil dvigateli", s: ["Har bir siklda Q_h = 100 kJ olinadi va W = 28 kJ ish bajariladi", "η = W / Q_h = 28 / 100 = 28%; qolgan 72 kJ chiqindi issiqlik sifatida ketadi", "900 K va 300 K orasidagi Karno chegarasi: 1 − 300 / 900 = 67%", "Ishqalanish va tez, qaytmas yonish real dvigatellarni chegaradan ancha pastda ushlab turadi"] },
    obj: ["Issiqlik mashinasining FIK ni hisoblash", "Karno chegarasini qoʻllash", "Entropiya va issiqlik oqimi yoʻnalishini tavsiflash"],
    rw: "Elektr stansiyasining sovitish minoralari loyiha xatosi emas: ikkinchi qonun chiqindi issiqlik biror joyga ketishini talab qiladi.",
    r: ["Issiqlik mashinasi: W = Q_h − Q_c, η = W / Q_h.", "Karno chegarasi: η_max = 1 − T_c / T_h (kelvin).", "Har bir real jarayonda toʻliq entropiya ortadi.", "Issiqlikni sovuqdan issiqqa koʻchirish uchun ish kerak."],
    q: {
      'a-eng-q1': {
        p: "Mashinaning isitkichi issiqroq qilindi, sovutkichi esa oʻzgarmadi. Uning mumkin boʻlgan eng katta FIK…",
        o: ["Ortadi", "Kamayadi", "Oʻzgarmaydi", "100% boʻladi"],
        e: "η_max = 1 − T_c / T_h. T_h kattaroq boʻlsa, kasr kichrayadi, demak chegara koʻtariladi — lekin u 100% ga faqat T_c absolyut nol boʻlgandagina yetar edi.",
        h: "T_h ortganda T_c / T_h bilan nima boʻladi?",
      },
      'a-eng-q2': {
        p: "Mashina har bir siklda 2000 J issiqlik oladi va 1400 J ni sovutkichga beradi. Uning FIK foizda qancha?",
        e: "Har 2000 J dan faqat 600 J ishga aylanadi: 30%. Qolgan 70% issiqlik sifatida chiqarib yuboriladi.",
        h: "Avval bajarilgan ishni toping.",
        m: "70% — FIK emas, isrof boʻlgan ulush.",
        s: ["W = Q_h − Q_c = 2000 − 1400 = 600 J", "η = W / Q_h = 600 / 2000 = 0.30", "η = 30%"],
      },
      'a-eng-q3': {
        p: "Bugʻ turbinasi 600 K va 300 K orasida ishlaydi.",
        e: "η_max = 1 − 300 / 600 = 0.50 = 50%.",
        h: "1 − T_c / T_h dan foydalaning, temperaturalar kelvinda.",
        sen: "Eng katta (Karno) FIK = ___ %",
      },
      'a-eng-q4': {
        p: "Sovutkich issiqlikni sovuq ichki qismidan issiqroq xonaga hech qanday ish sarflamasdan koʻchiradi.",
        e: "Issiqlik oʻz-oʻzidan sovuqdan issiqqa oʻtmaydi. Kompressor ish bajaradi va xonaga chiqarilgan issiqlik olib chiqilgan issiqlik hamda shu ish yigʻindisiga teng.",
        h: "Sovutkich orqasidagi motor nima qiladi?",
      },
      'a-eng-q5': {
        p: "Quyidagilardan qaysi biri olamning toʻliq entropiyasini oshiradi?",
        o: ["Salqin xonada sovib borayotgan issiq qahva", "Abadiy tebranayotgan ishqalanishsiz mayatnik", "Ideal qaytar jarayon", "Hech biri: toʻliq entropiya hech qachon oʻzgarmaydi"],
        e: "Issiq qahvadan salqinroq havoga oʻtayotgan issiqlik energiyani tarqatadi va buni tashqi ishsiz ortga qaytarib boʻlmaydi. Ikki ideallashtirilgan holda entropiya oʻzgarmaydi, lekin hech bir real jarayon mukammal qaytar emas.",
        h: "Qaysi birini teskari yoʻnalishda oʻtkazib boʻlmaydi?",
      },
    },
  },
  'a-photoelectric': {
    c: [
      ["Eynshteyn tenglamasi", "Bitta foton butun hf energiyasini bitta elektronga beradi. Uning bir qismi — **chiqish ishi** φ — metalldan chiqishning oʻziga sarflanadi; qolgani elektronning kinetik energiyasi: **hf = φ + KE_max**. **Chegaraviy chastota** f₀ = φ / h dan pastda birorta ham elektron chiqmaydi."],
      ["Chastota va intensivlik", "**Chastotani** oshirish har bir elektronga koʻproq energiya beradi. **Intensivlikni** oshirish koʻproq foton yuboradi, shuning uchun **koʻproq elektron** chiqadi — lekin har birining eng katta energiyasi oʻzgarmaydi. Ularni aynan toʻxtatadigan **tormozlovchi kuchlanish** V_s uni oʻlchaydi: eV_s = KE_max."],
      ["Modda toʻlqinlari", "De-Broyl zarralarning ham toʻlqin uzunligi borligini taklif qildi: **λ = h / (mv)**. Elektronlar haqiqatan ham kristallarda difraksiyalanadi. Ularning toʻlqin uzunligi yorugʻliknikidan ancha qisqa boʻlgani uchun **elektron mikroskoplar** ming marta maydaroq tafsilotlarni koʻrsata oladi."],
    ],
    f: [
      { n: "Fotoeffekt tenglamasi", v: ["Plank doimiysi, 6.63 × 10⁻³⁴", "yorugʻlik chastotasi", "metallning chiqish ishi", "chiqqan elektronning eng katta kinetik energiyasi"], note: "Bitta foton bitta elektron bilan taʼsirlashadi." },
      { n: "De-Broyl toʻlqin uzunligi", v: ["zarraning toʻlqin uzunligi", "zarra massasi", "zarra tezligi"], note: "Yorugʻlik tezligidan ancha kichik tezliklar uchun." },
    ],
    cap: "Chastotani chegaradan oshiring, soʻng yorqinlikni oʻzgartiring. Yorqinlik elektronlarning tezligini emas, sonini oʻzgartiradi.",
    w: { t: "Elektronlarni toʻxtatish", s: ["5.0 eV li fotonlar chiqish ishi 2.3 eV boʻlgan metallga tushmoqda", "KE_max = hf − φ = 5.0 − 2.3 = 2.7 eV", "eV_s = KE_max, demak tormozlovchi kuchlanish 2.7 V", "Joullarda: 2.7 × 1.6 × 10⁻¹⁹ = 4.3 × 10⁻¹⁹ J"] },
    obj: ["Eynshteynning fotoeffekt tenglamasini qoʻllash", "Chastota va intensivlik taʼsirini ajratish", "De-Broyl toʻlqin uzunligini hisoblash"],
    rw: "Viruslarning eng aniq tasvirlari yorugʻlik oʻrniga modda toʻlqinlaridan foydalanadigan elektron mikroskoplarda olinadi.",
    r: ["hf = φ + KE_max; chegaraviy chastota f₀ = φ / h.", "Chastota elektron energiyasini, intensivlik esa elektronlar sonini belgilaydi.", "Tormozlovchi kuchlanish: eV_s = KE_max.", "Modda λ = h / (mv) toʻlqin uzunligiga ega."],
    q: {
      'a-photo-q1': {
        p: "Chegaraviy chastotadan yuqori ultrabinafsha nur ruxdan elektronlarni urib chiqarmoqda. Yorugʻlik intensivligi ikki marta oshirildi. Nima oʻzgaradi?",
        o: ["Sekundiga ikki marta koʻp elektron chiqadi, eng katta energiyasi oʻzgarmaydi", "Elektronlar soni oʻzgarmaydi, har birining energiyasi ikki marta ortadi", "Ikki marta koʻp elektron, har biri ikki marta katta energiya bilan", "Hech narsa oʻzgarmaydi"],
        e: "Intensivlikning ikki baravar ortishi sekundiga ikki baravar koʻp foton degani, demak elektronlar ham ikki baravar koʻp. Har bir fotonning energiyasi hamon hf, shuning uchun eng katta kinetik energiya oʻzgarmaydi.",
        h: "Intensivlik fotonlar sonini, chastota esa har birining energiyasini belgilaydi.",
      },
      'a-photo-q2': {
        p: "Energiyasi 5.0 eV boʻlgan fotonlar chiqish ishi 2.3 eV boʻlgan metallga tushmoqda. Chiqqan elektronlarning eng katta kinetik energiyasi eV da qancha?",
        e: "Har bir fotonning 5.0 eV energiyasidan 2.3 eV metalldan chiqishga sarflanadi. Kinetik energiya sifatida koʻpi bilan 2.7 eV qoladi.",
        h: "Foton energiyasidan chiqish ishini ayiring.",
        s: ["hf = φ + KE_max", "KE_max = hf − φ = 5.0 − 2.3", "KE_max = 2.7 eV"],
      },
      'a-photo-q3': {
        p: "Metallning chiqish ishi 3.3 × 10⁻¹⁹ J (h = 6.6 × 10⁻³⁴ J·s). 5e14 deb kiritishingiz mumkin.",
        e: "f₀ = φ / h = 3.3 × 10⁻¹⁹ / 6.6 × 10⁻³⁴ = 5.0 × 10¹⁴ Hz.",
        h: "Chegarada foton energiyasi chiqish ishiga aynan teng.",
        sen: "Chegaraviy chastota = ___ Hz",
      },
      'a-photo-q4': {
        p: "Elektron qancha tez harakatlansa, uning de-Broyl toʻlqin uzunligi shuncha qisqa.",
        e: "λ = h / (mv). Tezlik katta boʻlsa, impuls katta, demak toʻlqin uzunligi qisqa — tez elektronlar mayda tafsilotlarni ajrata olishining sababi shu.",
        h: "λ = h / (mv) da v qayerda turibdi?",
      },
      'a-photo-q5': {
        p: "Elektron (massasi 9.1 × 10⁻³¹ kg) 1.0 × 10⁶ m/s tezlikda harakatlanmoqda. Uning de-Broyl toʻlqin uzunligi taxminan… (h = 6.63 × 10⁻³⁴ J·s)",
        o: ["7.3 × 10⁻¹⁰ m", "7.3 × 10⁻⁴ m", "6.0 × 10⁻⁵⁸ m", "1.4 × 10⁹ m"],
        e: "λ = h / (mv) = 6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × 1.0 × 10⁶) ≈ 7.3 × 10⁻¹⁰ m — atom oʻlchamidan bir necha marta katta.",
        h: "Avval m ni v ga koʻpaytiring, soʻng h ni natijaga boʻling.",
      },
    },
  },
  'a-relativity': {
    c: [
      ["Ikki postulat", "Eynshteyn ikki tasdiqdan boshladi. Fizika qonunlari **oʻzgarmas tezlikda harakatlanayotgan barcha kuzatuvchilar uchun bir xil**. Va **yorugʻlik tezligi ularning hammasi uchun bir xil** — oʻzlari yoki manba qanchalik tez harakatlanmasin. Qolgan hammasi shundan kelib chiqadi."],
      ["Vaqtning sekinlashishi va uzunlikning qisqarishi", "Harakatlanayotgan soat **γ = 1 / √(1 − v²/c²)** marta **sekin** yurayotgandek oʻlchanadi: t = γt₀. Harakatlanayotgan jism harakat yoʻnalishi boʻylab **qisqaroq** oʻlchanadi: L = L₀ / γ. Kundalik tezliklarda γ 1 ga shunchalik yaqinki, buni hech kim sezmaydi."],
      ["Massa va energiya", "Tinch turgan massa allaqachon **E₀ = mc²** energiyaga ega. Jism c ga yaqinlashgan sari energiyasi cheksiz oʻsadi, shuning uchun **massaga ega hech narsa yorugʻlik tezligiga yeta olmaydi**. Sunʼiy yoʻldosh navigatsiyasi faqat soatlari nisbiylik boʻyicha tuzatilgani uchun ishlaydi."],
    ],
    f: [
      { n: "Lorens koʻpaytuvchisi", v: ["Lorens koʻpaytuvchisi", "jismning kuzatuvchiga nisbatan tezligi", "yorugʻlik tezligi, 3.0 × 10⁸"], note: "Har doim 1 yoki undan katta; v c ga yaqinlashganda cheksiz oʻsadi." },
      { n: "Vaqtning sekinlashishi va tinchlik energiyasi", v: ["jism bilan birga harakatlanayotgan soat oʻlchagan vaqt", "kuzatuvchi oʻlchagan vaqt", "tinchlik energiyasi"] },
    ],
    cap: "Tezlikni c ga yaqinlashtiring. Harakatlanayotgan soat orqada qoladi, kema esa harakat yoʻnalishi boʻylab qisqaradi.",
    w: { t: "Tez sayohat", s: ["Kema 0.8c tezlikda uchmoqda: v² / c² = 0.64", "1 − 0.64 = 0.36, va √0.36 = 0.6", "γ = 1 / 0.6 ≈ 1.67", "Yer soatlari boʻyicha 10 yil davom etgan sayohat kemada 10 / 1.67 = 6 yil oladi"] },
    obj: ["Ikki postulatni aytish", "Lorens koʻpaytuvchisini hisoblash", "Vaqtning sekinlashishi va uzunlikning qisqarishini qoʻllash"],
    rw: "Nisbiylik tuzatishlarisiz sunʼiy yoʻldosh navigatsiyasi har kuni kilometrlab xato qilar edi.",
    r: ["Fizika qonunlari va yorugʻlik tezligi barcha inersial kuzatuvchilar uchun bir xil.", "γ = 1 / √(1 − v²/c²).", "Harakatdagi soatlar sekin yuradi (t = γt₀); harakatdagi uzunliklar qisqaradi (L = L₀ / γ).", "Tinchlik energiyasi E₀ = mc²; massaga ega hech narsa c ga yetmaydi."],
    q: {
      'a-rel-q1': {
        p: "Kosmik kema Yer yonidan 0.8c tezlikda oʻtmoqda. Yerdagi kuzatuvchilar uchun kema soatlari qanday yuradi?",
        o: ["Oʻzlarinikiga nisbatan sekin", "Oʻzlarinikiga nisbatan tez", "Bir xil tezlikda", "Orqaga"],
        e: "Kuzatuvchiga nisbatan harakatlanayotgan soat γ marta sekinroq yurayotgandek oʻlchanadi. 0.8c da γ ≈ 1.67.",
        h: "Harakatdagi soatlar sekin yuradi.",
      },
      'a-rel-q2': {
        p: "0.6c tezlikda harakatlanayotgan jism uchun Lorens koʻpaytuvchisi γ ni hisoblang.",
        e: "γ = 1 / √(1 − 0.36) = 1 / 0.8 = 1.25.",
        h: "0.6 ni kvadratga koʻtaring, 1 dan ayiring, kvadrat ildiz oling, soʻng teskarisini toping.",
        m: "0.8 — bu 1/γ, yaʼni γ ning oʻzi emas, uzunliklar qisqaradigan koʻpaytuvchi.",
        s: ["v² / c² = 0.6² = 0.36", "1 − 0.36 = 0.64, va √0.64 = 0.8", "γ = 1 / 0.8 = 1.25"],
      },
      'a-rel-q3': {
        p: "Tinch holatdagi myuon 2.2 μs yashaydi. Ulardan biri γ = 10 boʻladigan darajada tez harakatlanmoqda.",
        e: "t = γt₀ = 10 × 2.2 = 22 μs. Atmosferaning yuqori qatlamlarida hosil boʻlgan myuonlar yerga yetib kelishga ulgurishining sababi shu.",
        h: "Tinchlikdagi yashash vaqtini γ ga koʻpaytiring.",
        sen: "Laboratoriyada oʻlchangan yashash vaqti = ___ μs",
      },
      'a-rel-q4': {
        p: "Yetarlicha quvvatli dvigatel bilan kosmik kemani aynan yorugʻlik tezligigacha tezlatish mumkin.",
        e: "v c ga yaqinlashgan sari γ cheksiz oʻsadi, zarur energiya ham shunday. Massaga ega har qanday jism uchun c ga yetish cheksiz energiya talab qiladi.",
        h: "v c ga yaqinlashganda γ bilan nima boʻladi?",
      },
      'a-rel-q5': {
        p: "Tinch holatda uzunligi 100 m boʻlgan kosmik kema 0.6c tezlikda oʻtmoqda (γ = 1.25). U yonidan oʻtayotgan kuzatuvchilar qanday uzunlikni oʻlchaydi?",
        o: ["80 m", "125 m", "100 m", "60 m"],
        e: "L = L₀ / γ = 100 / 1.25 = 80 m. Faqat harakat yoʻnalishi boʻylab uzunlik qisqaradi.",
        h: "Tinchlikdagi uzunlikni γ ga boʻling.",
      },
    },
  },
};
