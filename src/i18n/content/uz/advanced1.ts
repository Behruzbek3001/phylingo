import type { LessonPack } from '../pack';

export const advanced1: Record<string, LessonPack> = {
  'a-gravitation': {
    c: [
      ["Butun olam tortishishi", "Nyuton olmani pastga tortayotgan kuch Oyni ham orbitada ushlab turishini angladi. **Har bir massa boshqa har bir massani** ikkala massaga proporsional va ular orasidagi **masofa kvadratiga** teskari proporsional kuch bilan tortadi."],
      ["Maydon kuchlanganligi g", "Sayyora sirtidagi gravitatsiya maydoni kuchlanganligi **g = GM / r²**. Yerda: 9.8 N/kg. Oyda: 1.6 N/kg. **Massangiz** hamma joyda bir xil; **ogʻirligingiz** (mg) esa oʻzgaradi."],
      ["Vaznsizlik", "XKSdagi astronavtlar hamon Yer tortishishining taxminan **90%** ini sezadi. Ular suzib yuradi, chunki oʻzlari ham, stansiya ham Yer atrofida **birgalikda tushmoqda** — unga uzluksiz «tegmay oʻtib ketmoqda». Bu tortishish yoʻqligi emas, erkin tushishdir."],
    ],
    f: [
      { n: "Nyutonning butun olam tortishish qonuni", v: ["gravitatsiya doimiysi, 6.67 × 10⁻¹¹", "massalar", "markazlar orasidagi masofa"] },
      { n: "Sirtdagi maydon kuchlanganligi", v: ["sayyora massasi", "sayyora radiusi"] },
    ],
    cap: "Yoʻldoshni uzoqroqqa suring: gravitatsiya kuchi 1/r² boʻyicha kamayadi.",
    r: ["F = Gm₁m₂ / r²: har bir massa boshqa har birini tortadi.", "g = GM / r²; ogʻirlik oʻzgaradi, massa oʻzgarmaydi.", "Orbitadagi astronavtlar tortishishdan xoli emas, ular erkin tushish holatida."],
    obj: ["Gravitatsiyaning teskari kvadratlar qonunini qoʻllash", "Sayyora uchun g ni hisoblash", "Orbitadagi vaznsizlikni tushuntirish"],
    rw: "Olmani yerga tushiradigan oʻsha qonun oyning davomiyligini ham belgilaydi.",
    q: {
      'a-grav-q1': {
        p: "Ikki asteroid orasidagi masofa uch marta ortdi. Ular orasidagi gravitatsiya kuchi…",
        o: ["1/9 qismiga teng boʻladi", "1/3 qismiga teng boʻladi", "3 marta ortadi", "9 marta ortadi"],
        e: "F ∝ 1/r². r ni uch marta oshirish F ni 3² = 9 ga boʻladi.",
        h: "Teskari kvadratlar qonuni: koʻpaytuvchini kvadratga koʻtaring.",
      },
      'a-grav-q2': {
        p: "Oyning massasi 7.35 × 10²² kg, radiusi 1.74 × 10⁶ m. Uning sirtida g qancha? (G = 6.67 × 10⁻¹¹ N·m²/kg²)",
        e: "g ≈ 1.62 N/kg — Yernikining taxminan oltidan biri; shuning uchun astronavtlar Oy sirtida sakrab-sakrab yura olgan.",
        h: "Boʻlishdan oldin radiusni kvadratga koʻtaring.",
        m: "r ni kvadratga koʻtarish unutilsa, javob millionlab marta katta chiqadi.",
        s: ["g = GM / r²", "r² = (1.74 × 10⁶)² = 3.03 × 10¹²", "g = (6.67 × 10⁻¹¹ × 7.35 × 10²²) / 3.03 × 10¹²", "g ≈ 4.90 × 10¹² / 3.03 × 10¹² ≈ 1.62 N/kg"],
      },
      'a-grav-q3': {
        p: "Xalqaro kosmik stansiyadagi astronavtlar u yerda tortishish boʻlmagani uchun suzib yuradi.",
        e: "400 km balandlikda g hamon taxminan 8.7 N/kg. Astronavtlar stansiya bilan birga erkin tushish holatida boʻlgani uchun suzib yuradi.",
        h: "XKS umuman nega orbitada qoladi?",
      },
      'a-grav-q4': {
        p: "60 kg massali astronavt Oyda turibdi (g = 1.6 N/kg).",
        e: "W = mg = 60 × 1.6 = 96 N. Yerda oʻsha astronavtning ogʻirligi 588 N, lekin massasi baribir 60 kg.",
        h: "W = m × g.",
        sen: "Ogʻirlik kuchi = ___ N",
      },
      'a-grav-q5': {
        p: "Qaysi ifoda massasi M boʻlgan sayyora markazidan r masofadagi gravitatsiya maydoni kuchlanganligini beradi?",
        o: ["g = GM / r²", "g = GMr", "g = GM / r", "g = Gr² / M"],
        e: "F = GMm / r² ni sinov massasi m ga boʻlsak, bir kilogrammga toʻgʻri keladigan kuch chiqadi: g = GM / r².",
        h: "g — massa birligiga toʻgʻri keladigan kuch.",
      },
    },
  },
  'a-circular': {
    c: [
      ["Tezlik uzluksiz burilib turadi", "**Aylana boʻylab tekis harakatda** tezlik moduli oʻzgarmas, lekin tezlikning **yoʻnalishi** uzluksiz oʻzgaradi. Tezlik har doim aylanaga **urinma** boʻylab yoʻnalgan."],
      ["Markazga intilma tezlanish", "Tezlik oʻzgarar ekan, tezlanish bor. U **markazga tomon** yoʻnalgan: a = v² / r. Uni hosil qilish uchun **markazga intilma kuch** F = mv² / r kerak — uni taranglik, ishqalanish, tortishish yoki normal kuch taʼminlaydi."],
      ["Tashqariga yoʻnalgan kuch yoʻq", "Tez burilishdagi «tashqariga itarilish» hissi — bu **inersiyangiz**: tanangiz toʻgʻri chiziq boʻylab harakatini davom ettirishga intiladi. Aylantirilayotgan sharning ipi uzilsa, shar tashqariga emas, **urinma** boʻylab uchib ketadi."],
    ],
    f: [
      { n: "Markazga intilma tezlanish va kuch", v: ["tezlik", "radius", "markazga intilma kuch"] },
      { n: "Davr orqali tezlik", v: ["davr (bir aylanish vaqti)"] },
    ],
    cap: "Tezlik (urinma) va tezlanish (ichkariga) har doim perpendikulyar. Nima boʻlishini koʻrish uchun qoʻyib yuboring.",
    r: ["Aylana boʻylab tekis harakat: tezlik moduli oʻzgarmas, tezlik vektori oʻzgaruvchan.", "Markazga intilma tezlanish v²/r markazga yoʻnalgan.", "F = mv²/r ni haqiqiy kuch taʼminlashi kerak.", "Qoʻyib yuborilgan jismlar urinma boʻylab harakatlanadi."],
    obj: ["Aylanma harakatga nega markazga intilma kuch kerakligini tushuntirish", "Markazga intilma tezlanish va kuchni hisoblash"],
    rw: "Hoʻl aylanma chorrahada ishqalanish markazga intilma kuchni taʼminlay olmay qoladi — va avtomobil toʻgʻriga ketadi.",
    q: {
      'a-circ-q1': {
        p: "Siz ipga bogʻlangan sharni gorizontal aylana boʻylab aylantiryapsiz va ip uzildi. Shar qanday harakatlanadi (yuqoridan qaraganda)?",
        o: ["Urinma boʻylab toʻgʻri chiziqda", "Toʻgʻri tashqariga, markazdan uzoqlashib", "Aylana boʻylab harakatini davom ettiradi", "Spiral boʻylab ichkariga"],
        e: "Markazga intilma kuch boʻlmagach, Nyutonning birinchi qonuni ishga tushadi: shar oʻsha lahzada harakatlanayotgan yoʻnalishi — urinma boʻylab toʻgʻri chiziqda davom etadi.",
        h: "Qoʻyib yuborilgan lahzada tezlik qaysi tomonga yoʻnalgan edi?",
        m: "Uni markazdan itaradigan tashqi kuch yoʻq — faqat ichkariga yoʻnalgan taranglik bor edi, u esa yoʻqoldi.",
      },
      'a-circ-q2': {
        p: "0.5 kg li shar radiusi 0.8 m boʻlgan gorizontal aylana boʻylab 4 m/s tezlikda harakatlanmoqda. Markazga intilma kuchni ipning qanday tarangligi taʼminlaydi?",
        e: "F = 0.5 × 16 / 0.8 = 10 N, markazga yoʻnalgan.",
        h: "Avval tezlikni kvadratga koʻtaring.",
        s: ["F = mv² / r", "F = 0.5 × 4² / 0.8", "F = 0.5 × 16 / 0.8 = 10 N"],
      },
      'a-circ-q3': {
        p: "Avtomobil radiusi 50 m boʻlgan burilishdan 10 m/s tezlikda oʻtmoqda.",
        e: "a = v² / r = 100 / 50 = 2 m/s²; uni shinalar va yoʻl orasidagi ishqalanish taʼminlaydi.",
        h: "a = v² / r.",
        sen: "Markazga intilma tezlanish = ___ m/s²",
      },
      'a-circ-q4': {
        p: "Aylana boʻylab tekis harakatlanayotgan jismning tezlik moduli oʻzgarmas, demak tezlanishi nolga teng.",
        e: "Uning yoʻnalishi uzluksiz oʻzgaradi, demak tezlik vektori oʻzgaradi — unda markazga yoʻnalgan v²/r markazga intilma tezlanish bor.",
        h: "Tezlanish — TEZLIK VEKTORINING oʻzgarish jadalligi.",
      },
      'a-circ-q5': {
        p: "Oʻyinchoq poyezd radiusi 2 m boʻlgan aylana yoʻlni har 4 s da bir marta aylanib chiqadi.",
        e: "v = 2πr / T = 2π × 2 / 4 = π ≈ 3.14 m/s.",
        h: "Bir aylanishdagi yoʻl — aylana uzunligi 2πr.",
        sen: "Tezlik = ___ m/s",
      },
    },
  },
  'a-thermo': {
    c: [
      ["Temperatura va issiqlik", "**Temperatura** zarralarning oʻrtacha kinetik energiyasini oʻlchaydi. **Issiqlik miqdori** — temperaturalar farqi tufayli uzatiladigan energiya. Iliq suvli vannada bir piyola qaynoq suvdagidan koʻproq issiqlik energiyasi bor."],
      ["Solishtirma issiqlik sigʻimi", "Moddani isitish uchun zarur energiya uning massasi, temperatura oʻzgarishi va **solishtirma issiqlik sigʻimi c** ga bogʻliq: Q = mcΔT. Suvning c si katta (4200 J/kg·°C), shuning uchun okeanlar iqlimni moʻtadillashtiradi."],
      ["Qonunlar", "**Birinchi qonun**: ΔU = Q − W — ichki energiya berilgan issiqlik hisobiga ortadi va tizim ish bajarganda kamayadi. **Ikkinchi qonun**: issiqlik oʻz-oʻzidan issiqdan sovuqqa oʻtadi va hech bir issiqlik mashinasining FIK 100% boʻla olmaydi. **Absolyut nol** — 0 K = −273.15 °C."],
    ],
    f: [
      { n: "Moddani isitish", v: ["uzatilgan energiya", "solishtirma issiqlik sigʻimi", "temperatura oʻzgarishi"] },
      { n: "Birinchi qonun va kelvin", v: ["ichki energiyaning oʻzgarishi", "tizim TOMONIDAN bajarilgan ish"] },
    ],
    cap: "Temperaturani oshiring: zarralar oʻrtacha tezroq harakatlanadi.",
    r: ["Temperatura = zarralarning oʻrtacha kinetik energiyasi; issiqlik = uzatilgan energiya.", "Q = mcΔT.", "Birinchi qonun ΔU = Q − W; ikkinchi qonun: FIK 100% boʻlgan mashina yoʻq.", "T(K) = T(°C) + 273.15."],
    obj: ["Issiqlikni temperaturadan farqlash", "Q = mcΔT dan foydalanish", "Birinchi va ikkinchi qonunlarni aytish"],
    rw: "Dengiz boʻyidagi shaharlarda ob-havo ichkaridagilarga qaraganda moʻtadilroq, chunki suvning ulkan issiqlik sigʻimi temperaturani tekislaydi.",
    q: {
      'a-thermo-q1': {
        p: "2 kg suvni 20 °C dan 70 °C gacha isitish uchun qancha energiya kerak? (c = 4200 J/kg·°C)",
        e: "Q = 2 × 4200 × 50 = 420 000 J — 2 kW li choynak taxminan 3.5 minutda beradigan energiya.",
        h: "Avval ΔT ni toping.",
        m: "Oʻzgarish (50 °C) oʻrniga 70 °C ishlatilsa, 588 000 J chiqadi.",
        s: ["ΔT = 70 − 20 = 50 °C", "Q = mcΔT = 2 × 4200 × 50", "Q = 420 000 J (420 kJ)"],
      },
      'a-thermo-q2': {
        p: "Qaysi tasdiq issiqlik va temperaturani toʻgʻri farqlaydi?",
        o: ["Temperatura zarralarning oʻrtacha kinetik energiyasini oʻlchaydi; issiqlik esa temperaturalar farqi tufayli uzatiladigan energiya", "Issiqlik va temperatura — bir narsa", "Temperatura — energiya; issiqlik esa °C da oʻlchanadi", "Issiqlik faqat sovuqdan issiqqa oʻtadi"],
        e: "Temperatura (K yoki °C) — tizimning xossasi. Issiqlik (J) — turli temperaturali tizimlar orasida oʻtayotgan energiya.",
        h: "Biri joullarda, ikkinchisi kelvinlarda oʻlchanadi.",
      },
      'a-thermo-q3': {
        p: "Xona temperaturasini Kelvin shkalasiga oʻtkazing.",
        e: "T(K) = 27 + 273.15 ≈ 300 K.",
        h: "Selsiy qiymatiga 273 ni qoʻshing.",
        sen: "27 °C ≈ ___ K",
      },
      'a-thermo-q4': {
        p: "Ideal issiqlik mashinasi olgan issiqligining 100% ini ishga aylantira oladi.",
        e: "Ikkinchi qonun buni taqiqlaydi: issiqlikning bir qismi doim sovutkichga berilishi kerak. Avtomobil dvigatellari taxminan 25–40% ga erishadi.",
        h: "Ikkinchi qonunni eslang.",
      },
      'a-thermo-q5': {
        p: "Gaz 500 J issiqlik oldi va porshenni itarib 200 J ish bajardi. Uning ichki energiyasi qanchaga oʻzgardi?",
        o: ["+300 J", "+700 J", "−300 J", "+500 J"],
        e: "ΔU = Q − W = 500 − 200 = +300 J. Qolgan energiya gaz temperaturasini oshiradi.",
        h: "ΔU = Q − W, bunda W — gaz TOMONIDAN bajarilgan ish.",
      },
    },
  },
  'a-em': {
    c: [
      ["Toklar magnit maydon hosil qiladi", "1820-yilda Ersted tokli sim yonida kompas mili ogʻganini koʻrdi. Toʻgʻri simdagi tok uning atrofida **aylana shaklidagi magnit maydon chiziqlarini** hosil qiladi. **Oʻng qoʻl qoidasi**: bosh barmoq tok boʻylab, bukilgan barmoqlar esa maydon yoʻnalishini koʻrsatadi."],
      ["Amper kuchi", "Magnit maydondagi tokli simga **F = B I L** kuch taʼsir qiladi (sim maydonga perpendikulyar boʻlganda). Har bir elektr motorini aynan shu kuch aylantiradi."],
      ["Induksiya", "Faradey teskarisini kashf etdi: gʻaltakdan oʻtuvchi **oʻzgaruvchan** magnit maydon unda kuchlanish **induksiyalaydi**. Generatorlar, transformatorlar va simsiz zaryadlagichlar shunga asoslangan. Qoʻzgʻalmas magnit hech narsa induksiyalamaydi — maydon oʻzgarishi shart."],
    ],
    f: [
      { n: "Tokli simga taʼsir etuvchi kuch", v: ["magnit induksiya", "tok kuchi", "simning maydondagi uzunligi"] },
      { n: "Ideal transformator", v: ["kuchlanish (s = ikkilamchi, p = birlamchi)", "har bir gʻaltakdagi oʻramlar soni"] },
    ],
    cap: "Tok kuchini va yoʻnalishini oʻzgartiring: maydon sim atrofida aylanadi.",
    r: ["Toklar aylana shaklidagi magnit maydon hosil qiladi.", "Amper kuchi: F = BIL.", "Oʻzgaruvchan magnit maydon kuchlanish induksiyalaydi (Faradey).", "Transformatorlar: V_s / V_p = N_s / N_p."],
    obj: ["Tokning magnit maydonini tavsiflash", "Tokli simga taʼsir etuvchi kuchni hisoblash", "Elektromagnit induksiyani tushuntirish"],
    rw: "Har bir elektr stansiyasi, yoqilgʻisi qanday boʻlishidan qatʼi nazar, elektr energiyasini magnit maydonda gʻaltakni aylantirib hosil qiladi.",
    q: {
      'a-em-q1': {
        p: "Uzun toʻgʻri tokli sim atrofidagi magnit maydon qanday shaklga ega?",
        o: ["Sim atrofidagi konsentrik aylanalar", "Simga parallel toʻgʻri chiziqlar", "Tashqariga tarqaluvchi chiziqlar", "Maydon yoʻq"],
        e: "Maydon chiziqlari markazi simda boʻlgan aylanalar hosil qiladi va uzoqlashgan sari kuchsizlanadi. Yoʻnalishi oʻng qoʻl qoidasi bilan aniqlanadi.",
        h: "Sim atrofiga terilgan kompaslarni tasavvur qiling.",
      },
      'a-em-q2': {
        p: "4 A tokli sim 0.5 T magnit maydonga toʻgʻri burchak ostida joylashgan, simning 0.2 m qismi maydon ichida. Unga qanday kuch taʼsir qiladi?",
        e: "F = 0.5 × 4 × 0.2 = 0.4 N, simga ham, maydonga ham perpendikulyar.",
        h: "B, I va L ni koʻpaytiring.",
        s: ["F = BIL", "F = 0.5 × 4 × 0.2", "F = 0.4 N"],
      },
      'a-em-q3': {
        p: "Gʻaltak ichida qoʻzgʻalmas ushlab turilgan magnit uzluksiz tok induksiyalaydi.",
        e: "Induksiya uchun OʻZGARUVCHAN magnit maydon kerak. Qoʻzgʻalmas magnit oʻzgarmas maydon beradi, shuning uchun kuchlanish induksiyalanmaydi. Uni qimirlatsangiz, tok oqadi.",
        h: "Faradeyning asosiy soʻzi «oʻzgaruvchan» edi.",
      },
      'a-em-q4': {
        p: "Har bir qurilmani u bajaradigan ish bilan moslang.",
        e: "Motorlar Amper kuchidan, generator va transformatorlar induksiyadan, elektromagnitlar esa tokning magnit maydonidan foydalanadi.",
        h: "Generator va motor — bir-biriga teskari.",
        pairs: [["Elektr motori", "Elektr energiyasi → kinetik energiya"], ["Generator", "Kinetik energiya → elektr energiyasi"], ["Transformator", "Oʻzgaruvchan tok kuchlanishini oʻzgartiradi"], ["Elektromagnit", "Tok bilan yoqiladigan magnit maydon"]],
      },
      'a-em-q5': {
        p: "Telefon zaryadlagichi transformatorining birlamchi gʻaltagida 1000, ikkilamchisida 50 oʻram bor; u 230 V oʻzgaruvchan tokka ulangan.",
        e: "V_s = V_p × N_s / N_p = 230 × 50 / 1000 = 11.5 V. Ikkilamchi oʻramlar kamroq → pasaytiruvchi transformator.",
        h: "V_s / V_p = N_s / N_p.",
        sen: "Ikkilamchi kuchlanish = ___ V",
      },
    },
  },
  'a-modern': {
    c: [
      ["Yorugʻlik porsiyalar bilan keladi", "1905-yilda Eynshteyn yorugʻlik **fotonlar** koʻrinishida kelishini, ularning har biri **E = hf** energiyaga ega ekanini taklif qildi. Chastota yuqori (koʻk, ultrabinafsha) → fotonlar energiyasi katta. Bu klassik fizika yecha olmagan jumboqni tushuntirdi."],
      ["Fotoeffekt", "Yorugʻlik metalldan elektronlarni urib chiqarishi mumkin — lekin faqat har bir fotonning energiyasi yetarli boʻlsa. **Chegaraviy chastotadan** pastda yorugʻlik qanchalik yorqin boʻlmasin, **hech qanday elektron** chiqmaydi. Yorqinroq yorugʻlik kuchliroq fotonlarni emas, koʻproq fotonlarni bildiradi."],
      ["Gʻalatiroq olam", "**Toʻlqin–zarra dualizmi**: elektronlar toʻlqin kabi difraksiyalanadi; yorugʻlik esa zarra kabi urilishi mumkin. **Maxsus nisbiylik nazariyasi**: yorugʻlik tezligi har bir kuzatuvchi uchun bir xil, massa esa energiyaning bir shakli — **E = mc²**."],
    ],
    f: [
      { n: "Foton energiyasi", v: ["foton energiyasi", "Plank doimiysi, 6.63 × 10⁻³⁴", "yorugʻlik chastotasi"] },
      { n: "Massa va energiyaning ekvivalentligi", v: ["massa", "yorugʻlik tezligi, 3.0 × 10⁸"] },
    ],
    cap: "Yorugʻlikning chastotasi va yorqinligini oʻzgartiring. Elektronlar faqat chegaradan yuqorida chiqadi.",
    r: ["Yorugʻlik fotonlar koʻrinishida keladi: E = hf.", "Fotoeffekt: yorqinlik emas, chastota muhim.", "Toʻlqin–zarra dualizmi yorugʻlikka ham, moddaga ham tegishli.", "E = mc²: massa — energiyaning bir shakli."],
    obj: ["Fotoeffektni fotonlar yordamida tushuntirish", "Foton energiyasini hisoblash", "Toʻlqin–zarra dualizmini tavsiflash"],
    rw: "Quyosh panellari va telefon kameralari faqat yorugʻlik fotonlar koʻrinishida kelgani uchun ishlaydi.",
    q: {
      'a-mod-q1': {
        p: "Metallga qizil yorugʻlik tushmoqda, lekin elektronlar chiqmayapti. Qizil yorugʻlikni ancha yorqinroq qilsangiz, nima boʻladi?",
        o: ["Baribir elektronlar chiqmaydi", "Yuqori energiyali elektronlar chiqadi", "Bir nechta sekin elektron chiqadi", "Metall musbat zaryadlanadi"],
        e: "Yorqinroq yorugʻlik koʻproq fotonni bildiradi, lekin har bir qizil fotonning energiyasi (E = hf) elektronni ozod qilish uchun baribir yetarli emas. Yuqoriroq chastota kerak.",
        h: "Yorqinlik har bir fotonning energiyasini oʻzgartiradimi?",
        m: "Klassik toʻlqin nazariyasi yorqinroq yorugʻlik oxir-oqibat ish beradi deb bashorat qilgan edi — tajriba buning notoʻgʻriligini isbotladi, shuning uchun bu natija inqilobiy boʻldi.",
      },
      'a-mod-q2': {
        p: "Yashil yorugʻlikning chastotasi 5.0 × 10¹⁴ Hz. Bitta fotonning energiyasi qancha? (h = 6.63 × 10⁻³⁴ J·s; masalan, 3.3e-19 koʻrinishida kiriting)",
        e: "E = 6.63 × 10⁻³⁴ × 5.0 × 10¹⁴ ≈ 3.3 × 10⁻¹⁹ J — juda kichik miqdor, shuning uchun yorugʻlikning donadorligini sezmaymiz.",
        h: "Mantissalarni koʻpaytiring, daraja koʻrsatkichlarini qoʻshing.",
        s: ["E = hf", "E = 6.63 × 10⁻³⁴ × 5.0 × 10¹⁴", "E ≈ 3.3 × 10⁻¹⁹ J"],
      },
      'a-mod-q3': {
        p: "Elektronlar difraksiya kabi toʻlqin xossalarini namoyon qilishi mumkin.",
        e: "Elektron dastalari kristallarda difraksiyalanadi — elektron mikroskoplarning ishlash tamoyili shu. Modda de-Broyl toʻlqin uzunligiga ega: λ = h / p.",
        h: "Toʻlqin–zarra dualizmini eslang.",
      },
      'a-mod-q4': {
        p: "1 gramm (0.001 kg) massani toʻliq energiyaga aylantirishni tasavvur qiling (c = 3.0 × 10⁸ m/s). Masalan, 9e13 koʻrinishida kiriting.",
        e: "E = mc² = 0.001 × (3 × 10⁸)² = 9 × 10¹³ J — bir grammdan taxminan Xirosima portlashining energiyasi.",
        h: "Koʻpaytirishdan oldin c ni kvadratga koʻtaring: (3 × 10⁸)² = 9 × 10¹⁶.",
        sen: "E = ___ J",
      },
      'a-mod-q5': {
        p: "Har bir atamani uning maʼnosi bilan moslang.",
        e: "Elektronlar faqat hf ≥ chiqish ishi boʻlganda, yaʼni f ≥ chegaraviy chastota boʻlganda chiqadi.",
        h: "Chiqish ishi — energiya; chegara esa — chastota.",
        pairs: [["Foton", "Yorugʻlik kvanti (porsiyasi)"], ["Plank doimiysi", "6.63 × 10⁻³⁴ J·s"], ["Chegaraviy chastota", "Elektronlarni chiqaradigan eng kichik chastota"], ["Chiqish ishi", "Elektronni ozod qiluvchi eng kichik energiya"]],
      },
    },
  },
};
