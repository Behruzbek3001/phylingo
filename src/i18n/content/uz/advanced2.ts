import type { LessonPack } from '../pack';

export const advanced2: Record<string, LessonPack> = {
  'a-gas': {
    c: [
      ["Gaz bosimi qayerdan keladi", "Gaz molekulalari sekundiga yuzlab metr tezlikda uchib yuradi. Idish devoriga har bir urilish unga mitti turtki beradi; sekundiga milliardlab urilishlar qoʻshilib, barqaror **bosimni** hosil qiladi."],
      ["Siqish va isitish", "Oʻzgarmas temperaturada hajmni ikki marta kamaytirish bosimni ikki marta oshiradi: **pV = const** (Boyl qonuni) — molekulalar devorlarga ikki marta tez-tez uriladi. Oʻzgarmas hajmda bosim **kelvindagi** temperaturaga proporsional: issiqroq molekulalar kuchliroq va tez-tez uriladi."],
      ["Ideal gaz tenglamasi", "Ikkala qoida **pV = nRT** ga birlashadi; bunda n — gaz miqdori (mol), R = 8.31 J/(mol·K). Temperatura albatta **kelvinda** boʻlishi kerak — 0 °C dagi gazning bosimi hamon katta. Model juda sovuq yoki juda siqilgan boʻlmagan real gazlar uchun yaxshi ishlaydi."],
    ],
    f: [
      { n: "Birlashgan gaz qonuni (gaz miqdori oʻzgarmas)", v: ["bosim", "hajm", "absolyut temperatura"], note: "T kelvinda boʻlishi shart: T(K) = T(°C) + 273." },
      { n: "Ideal gaz tenglamasi", v: ["gaz miqdori", "universal gaz doimiysi, 8.31"] },
    ],
    cap: "Porshenni bosing va gazni isiting. Bosim pV = nRT ga boʻysunadi.",
    r: ["Gaz bosimi molekulalarning urilishidan kelib chiqadi.", "T oʻzgarmas: pV = const. V oʻzgarmas: p ∝ T (kelvin).", "Ideal gaz: pV = nRT."],
    obj: ["Gaz bosimini zarralar yordamida tushuntirish", "Gaz qonunlarini kelvindan foydalanib qoʻllash", "pV = nRT dan foydalanish"],
    rw: "Velosiped nasosi qiziydi, purkagich balloni esa soviydi — sababi bitta: gazning siqilishi yoki kengayishi.",
    q: {
      'a-gas-q1': {
        p: "Siz temperaturani oʻzgarmas saqlab, porshenni gaz hajmi dastlabkisining yarmiga tenglashguncha sekin bosdingiz. Bosim qanday oʻzgaradi?",
        o: ["Ikki marta ortadi", "Ikki marta kamayadi", "Oʻzgarmaydi", "Toʻrt marta ortadi"],
        e: "Oʻzgarmas temperaturada pV oʻzgarmas. V ni ikki marta kamaytirish molekulalarning devorga ikki marta tez-tez urilishini anglatadi, shuning uchun p ikki marta ortadi.",
        h: "pV = const.",
      },
      'a-gas-q2': {
        p: "Gaz 100 kPa bosimda 2.0 L hajmni egallaydi. U oʻzgarmas temperaturada 0.50 L gacha siqildi. Yangi bosim kPa da qancha?",
        e: "Hajm 4 marta kichraydi, demak bosim 4 marta ortadi: 400 kPa.",
        h: "p₂ = p₁V₁ / V₂.",
        m: "25 kPa javobi teskari tomonga hisoblashdan chiqadi — gazni siqish uning bosimini oshiradi.",
        s: ["p₁V₁ = p₂V₂", "p₂ = p₁V₁ / V₂ = (100 × 2.0) / 0.50", "p₂ = 400 kPa"],
      },
      'a-gas-q3': {
        p: "Germetik, qattiq idishdagi gaz 27 °C dan 327 °C gacha isitildi. Bosim necha marta ortadi?",
        e: "Kelvinda temperatura ikki marta ortadi (300 K → 600 K), demak bosim ham ikki marta ortadi.",
        h: "Avval ikkala temperaturani kelvinga oʻtkazing.",
        m: "327 / 27 ≈ 12 hisobida Selsiy ishlatilgan. Gaz qonunlari faqat absolyut temperatura bilan ishlaydi.",
        s: ["Kelvinga oʻtkazing: 27 °C = 300 K, 327 °C = 600 K", "Oʻzgarmas hajmda p ∝ T", "p₂ / p₁ = 600 / 300 = 2"],
        u: "× dastlabki bosim",
      },
      'a-gas-q4': {
        p: "Oʻzgarmas hajmdagi gazning Selsiy boʻyicha temperaturasini ikki marta oshirish uning bosimini ikki marta oshiradi.",
        e: "Bosim kelvindagi temperaturaga proporsional. 20 °C dan 40 °C ga oʻtish — bu 293 K dan 313 K ga, yaʼni atigi 7% ortish.",
        h: "20 °C va 40 °C kelvinda qancha boʻladi?",
      },
      'a-gas-q5': {
        p: "Bir mol ideal gaz 300 K temperaturada 0.025 m³ hajmli idishda (R = 8.31 J/mol·K).",
        e: "p = nRT / V = 1 × 8.31 × 300 / 0.025 ≈ 99 700 Pa — deyarli aynan atmosfera bosimi.",
        h: "pV = nRT dan p ni toping.",
        sen: "Bosim = ___ Pa",
      },
    },
  },
  'a-heat': {
    c: [
      ["Issiqlik oʻtkazuvchanlik", "Qattiq jismda energiya zarradan qoʻshni zarraga uzatiladi. **Metallar** issiqlikni yaxshi oʻtkazadi, chunki ularning erkin elektronlari energiyani tez tashiydi; yogʻoch, plastik va harakatsiz havo yomon oʻtkazadi — ular **issiqlik izolyatorlari**. Oʻtkazish jadalligi yuza va temperaturalar farqi bilan ortadi, qalinlik bilan esa kamayadi."],
      ["Konveksiya", "Suyuqlik va gazlarda isitilgan modda kengayadi, zichligi kamayadi va **yuqoriga koʻtariladi**; uning oʻrniga sovuqrogʻi pastga tushadi. Bu **konveksiya oqimlari** xonani radiatordan isitadi, dengiz shabadasini hosil qiladi va qozondagi shoʻrvani aralashtiradi."],
      ["Nurlanish", "Har bir jism **infraqizil nurlanish** chiqaradi — bu **muhitga muhtoj boʻlmagan** elektromagnit toʻlqinlar. Quyosh Yerni boʻsh fazo orqali aynan shunday isitadi. Qora, xira sirtlar eng yaxshi nurlantiruvchi va yutuvchi; yaltiroq sirtlar esa eng yomoni."],
    ],
    f: [{ n: "Issiqlik oʻtkazish jadalligi", v: ["sekundiga uzatilgan energiya", "materialning issiqlik oʻtkazuvchanlik koeffitsiyenti", "yuza", "undagi temperaturalar farqi", "qalinlik"], note: "Yassi, bir jinsli qatlam orqali barqaror issiqlik oʻtkazish." }],
    cap: "Devor materiali va qalinligini oʻzgartiring va energiya qanchalik tez sizib oʻtishini koʻring.",
    r: ["Issiqlik oʻtkazuvchanlik: zarradan zarraga; metallar yaxshi, havo yomon oʻtkazadi.", "Konveksiya: suyuqlik va gazlarda zichlik farqi tufayli oqimlar.", "Nurlanish: infraqizil toʻlqinlar, muhit kerak emas.", "Oʻtkazish jadalligi P = kAΔT / d."],
    obj: ["Issiqlik oʻtkazuvchanlik, konveksiya va nurlanishni tavsiflash", "Issiqlik oʻtkazish jadalligini hisoblash", "Issiqlik izolyatsiyasi qanday ishlashini tushuntirish"],
    rw: "Termos uchalasini ham toʻsadi: vakuum issiqlik oʻtkazuvchanlik va konveksiyani, kumush qoplama esa nurlanishni toʻxtatadi.",
    q: {
      'a-heat-q1': {
        p: "Har bir atamani uning tavsifi bilan moslang.",
        e: "Qattiq jismlarda issiqlik oʻtkazuvchanlik, suyuqlik va gazlarda konveksiya ustun; nurlanishga esa modda umuman kerak emas.",
        h: "Ulardan faqat bittasi boʻsh fazodan oʻta oladi.",
        pairs: [["Issiqlik oʻtkazuvchanlik", "Energiya qoʻshni zarralar orasida uzatiladi"], ["Konveksiya", "Issiq modda koʻtariladi, sovugʻi tushadi"], ["Nurlanish", "Infraqizil toʻlqinlar; vakuumda ham ishlaydi"], ["Issiqlik izolyatori", "Issiqlik oʻtkazuvchanligi past material"]],
      },
      'a-heat-q2': {
        p: "Bir qavatli deraza oynasining (k = 0.80 W/m·K) yuzasi 2.0 m², qalinligi 4.0 mm. Ichkarida tashqaridagidan 15 K issiqroq. U issiqlikni qanday jadallikda oʻtkazadi?",
        e: "Bu oddiy modelga koʻra P = 6000 W — shuning uchun haqiqiy derazalarda yoʻqotishni keskin kamaytirish uchun ikki tomondagi havo qatlamlari va ikki qavatli oynalar ishlatiladi.",
        h: "Qalinlikni metrga oʻtkazing.",
        m: "d = 4 ishlatilsa, 6 W chiqadi — 1000 marta kichik.",
        s: ["P = kAΔT / d", "d = 4.0 mm = 0.0040 m", "P = (0.80 × 2.0 × 15) / 0.0040", "P = 24 / 0.0040 = 6000 W"],
      },
      'a-heat-q3': {
        p: "Quyosh energiyasi Yerga qanday yetib keladi?",
        o: ["Nurlanish orqali", "Issiqlik oʻtkazuvchanlik orqali", "Konveksiya orqali", "Uchalasi orqali teng darajada"],
        e: "Koinot deyarli mukammal vakuum, shuning uchun issiqlikni oʻtkazadigan yoki konveksiya qiladigan zarralar yoʻq. Uni faqat elektromagnit nurlanish kesib oʻta oladi.",
        h: "Quyosh va Yer orasida nima bor?",
      },
      'a-heat-q4': {
        p: "Ikki qavatli oyna issiqlik yoʻqotilishini asosan oraliqdagi gaz qatlami issiqlikni yomon oʻtkazgani uchun kamaytiradi.",
        e: "Harakatsiz havo yoki argon issiqlikni shishadan taxminan 30 marta yomon oʻtkazadi, tor oraliq esa konveksiyani kichik saqlaydi.",
        h: "Havoning issiqlik oʻtkazuvchanligini shishaniki bilan solishtiring.",
      },
      'a-heat-q5': {
        p: "Qolgan hamma narsani oʻzgartirmay, izolyatsiyalovchi devor qalinligini ikki marta oshirdingiz. Issiqlik oʻtkazuvchanlik orqali yoʻqotish jadalligi…",
        o: ["Ikki marta kamayadi", "Ikki marta ortadi", "Oʻzgarmaydi", "Toʻrtdan biriga tushadi"],
        e: "P = kAΔT / d, demak P qalinlik d ga teskari proporsional. Qalinlik ikki baravar — jadallik yarmi.",
        h: "Formulada d qayerda turibdi?",
      },
    },
  },
  'a-orbits': {
    c: [
      ["Orbita — erkin tushish", "Yoʻldosh doim Yerga tomon tushmoqda — lekin u yon tomonga shunchalik tez harakatlanadiki, yer sirti uning ostida xuddi shu jadallikda egilib uzoqlashadi. Tortishish kuchi aylana yoʻl uchun zarur **markazga intilma kuchni** aynan taʼminlaydi."],
      ["Aylana orbitadagi tezlik", "Tortishish kuchini markazga intilma kuchga tenglasak, **v = √(GM/r)** chiqadi. Yoʻldoshning oʻz massasi qisqarib ketadi: bir xil balandlikdagi bolt ham, kosmik stansiya ham bir xil tezlikda aylanadi. Balandroq orbitalar **sekinroq** va uzoqroq davom etadi: T² ∝ r³ (Keplerning uchinchi qonuni)."],
      ["Ellipslar va chiqib ketish", "Aylana tezligidan tezroq uchirilsa, orbita **ellipsga** choʻziladi. Aylana tezligining **√2 baravarida** yoʻldosh **chiqib ketish** va hech qachon qaytmaslik uchun yetarli energiyaga ega boʻladi. Aylana tezligidan sekinroq boʻlsa, u pastroq ellipsga — yoki atmosferaga tushadi."],
    ],
    f: [
      { n: "Aylana orbitadagi tezlik", v: ["gravitatsiya doimiysi, 6.67 × 10⁻¹¹", "markaziy jism massasi", "orbita radiusi, jism markazidan oʻlchanadi"], note: "Faqat aylana orbita uchun. r — balandlik PLYUS sayyora radiusi." },
      { n: "Davr va ikkinchi kosmik tezlik", v: ["aylanish davri", "r masofadan chiqib ketish tezligi"] },
    ],
    cap: "Orbitani koʻtaring: yoʻldosh sekinlashadi, davr esa radiusdan tezroq ortadi.",
    r: ["Orbita — uzluksiz erkin tushish.", "Aylana tezligi v = √(GM/r), yoʻldosh massasiga bogʻliq emas.", "Balandroq orbita → sekinroq va davri uzunroq (T² ∝ r³).", "Chiqib ketish tezligi = √2 × aylana tezligi."],
    obj: ["Orbitani erkin tushish sifatida tushuntirish", "Aylana orbitadagi tezlik va davrni hisoblash", "Elliptik orbitalar va chiqib ketishni tavsiflash"],
    rw: "GPS yoʻldoshlari aynan 20 200 km balandlikka joylashtirilgan — shunda har biri sutkasiga ikki marta aylanadi.",
    q: {
      'a-orb-q1': {
        p: "Yoʻldosh balandroq aylana orbitaga oʻtkazildi. Uning tezligi va davri qanday oʻzgaradi?",
        o: ["Tezligi kamayadi, davri uzayadi", "Tezligi ortadi, davri qisqaradi", "Tezligi ortadi, davri uzayadi", "Ikkalasi ham oʻzgarmaydi"],
        e: "v = √(GM/r) r ortishi bilan kamayadi, yoʻl ham uzayadi, shuning uchun davr T = 2π√(r³/GM) keskin ortadi.",
        h: "Har bir formulada r qayerda turganiga qarang.",
      },
      'a-orb-q2': {
        p: "XKS Yer markazidan r = 6.77 × 10⁶ m masofada aylanadi. GM = 3.99 × 10¹⁴ m³/s² deb olsak, uning orbital tezligi qancha?",
        e: "v ≈ 7.7 km/s — taxminan 27 600 km/h; u Yerni har 92 minutda bir marta aylanib chiqadi.",
        h: "GM ni r ga boʻlib, kvadrat ildiz oling.",
        s: ["v = √(GM / r)", "GM / r = 3.99 × 10¹⁴ / 6.77 × 10⁶ = 5.89 × 10⁷ m²/s²", "v = √(5.89 × 10⁷) ≈ 7680 m/s"],
      },
      'a-orb-q3': {
        p: "Bir xil aylana orbitada qolish uchun ogʻirroq yoʻldosh yengilrogʻidan tezroq harakatlanishi kerak.",
        e: "Yoʻldosh massasi GMm/r² = mv²/r tenglamasidan qisqarib ketadi. Orbital tezlik faqat markaziy massa va radiusga bogʻliq.",
        h: "v = √(GM/r) da qaysi massa qoladi?",
      },
      'a-orb-q4': {
        p: "Yer sirti yaqinida aylana orbita tezligi 7.9 km/s ga teng.",
        e: "v_esc = √2 × v_aylana = 1.414 × 7.9 ≈ 11.2 km/s.",
        h: "Chiqib ketish tezligi oʻsha radiusdagi aylana tezligidan √2 marta katta.",
        sen: "Oʻsha masofadan chiqib ketish tezligi ≈ ___ km/s",
      },
      'a-orb-q5': {
        p: "Aylana orbita tezligini keltirib chiqarish bosqichlarini tartibga soling.",
        e: "Fizika — birinchi satrda; undan keyingisi algebra. Yoʻldosh massasi m ning qisqarishi — asosiy natija.",
        h: "Fizik gʻoyadan boshlang, soʻng tenglamani yozing.",
        items: ["Tortishish kuchi markazga intilma kuchni taʼminlaydi", "G·M·m / r² = m·v² / r", "m va bitta r ni qisqartiring:  G·M / r = v²", "Kvadrat ildiz oling:  v = √(GM / r)"],
      },
    },
  },
  'a-nuclear': {
    c: [
      ["Yadro", "Atom massasining deyarli hammasi atomdan taxminan 100 000 marta kichik yadroda toʻplangan. U **protonlar** (elementni belgilaydi) va **neytronlardan** iborat. Elementning **izotoplarida** protonlar soni bir xil, neytronlar soni esa har xil: uglerod-12 va uglerod-14."],
      ["Radioaktiv yemirilish", "Beqaror yadrolar **alfa** zarralar (geliy yadrolari), **beta** zarralar (tez elektronlar) yoki **gamma** nurlar (yuqori energiyali elektromagnit toʻlqinlar) chiqarib yemiriladi. Yemirilish **tasodifiy**: bitta yadro qachon yemirilishini hech kim ayta olmaydi, uni isitish yoki siqish esa hech narsani oʻzgartirmaydi."],
      ["Yarim yemirilish davri va yadro energiyasi", "Alohida yemirilishlar tasodifiy boʻlsa-da, katta namuna bashorat qilinadigan: bir **yarim yemirilish davridan** soʻng yadrolarning yarmi yemirilgan boʻladi. **Boʻlinishda** (ogʻir yadrolarning parchalanishi) va **sintezda** (yengil yadrolarning qoʻshilishi) ozgina massa yoʻqolib, juda koʻp energiyaga aylanadi: E = mc²."],
    ],
    f: [
      { n: "Radioaktiv yemirilish", v: ["qolgan yemirilmagan yadrolar (yoki aktivlik)", "boshlangʻich son (yoki aktivlik)", "oʻtgan vaqt", "yarim yemirilish davri"], note: "Statistik qonun: yadrolar soni katta boʻlganda aniq." },
      { n: "Nuklonlar soni", v: ["nuklonlar soni (massa soni)", "protonlar soni (tartib raqami)", "neytronlar soni"] },
    ],
    cap: "Har safar bir yarim yemirilish davriga oldinga oʻting. Har bir yadro tasodifiy yemiriladi, lekin umumiy son egri chiziqqa boʻysunadi.",
    r: ["Yadro = protonlar + neytronlar; izotoplar neytronlar soni bilan farqlanadi.", "Alfa, beta, gamma: yemirilish tasodifiy va sharoitga bogʻliq emas.", "n ta yarim yemirilish davridan soʻng (½)ⁿ qism qoladi.", "Boʻlinish va sintez massani energiyaga aylantiradi."],
    obj: ["Yadro tuzilishini tavsiflash", "Alfa, beta va gamma nurlanishni solishtirish", "Yarim yemirilish davri bilan hisoblashlar bajarish"],
    rw: "Radiouglerod usuli yogʻoch buyumning yoshini undagi uglerod-14 ning qancha qismi yemirilganidan aniqlaydi.",
    q: {
      'a-nuc-q1': {
        p: "Har bir atamani uning tavsifi bilan moslang.",
        e: "Alfa eng kuchli ionlovchi va eng kam oʻtuvchan; gamma esa aksincha.",
        h: "Eng ogʻir zarrani toʻxtatish eng oson.",
        pairs: [["Alfa", "Geliy yadrosi; qogʻoz toʻxtatadi"], ["Beta", "Tez elektron; bir necha mm alyuminiy toʻxtatadi"], ["Gamma", "Elektromagnit toʻlqin; qalin qoʻrgʻoshin susaytiradi"], ["Yarim yemirilish davri", "Yadrolarning yarmi yemirilish vaqti"]],
      },
      'a-nuc-q2': {
        p: "Manbaning aktivligi 800 Bq, yarim yemirilish davri 6 soat. 18 soatdan keyin uning aktivligi qancha boʻladi?",
        e: "Uch yarim yemirilish davridan soʻng dastlabkining (½)³ = 1/8 qismi qoladi: 800 / 8 = 100 Bq.",
        h: "18 soatga nechta yarim yemirilish davri sigʻadi?",
        m: "267 Bq javobi 3 ga boʻlishdan chiqadi. Har bir yarim yemirilish davri qolgan miqdorni ikki marta kamaytiradi — oʻzgarmas miqdorni ayirmaydi.",
        s: ["Yarim yemirilish davrlari soni = 18 h / 6 h = 3", "Uch marta ikkiga boʻling: 800 → 400 → 200 → 100", "Aktivlik = 100 Bq"],
      },
      'a-nuc-q3': {
        p: "Uglerodda 6 ta proton bor. Uglerod-14 yadrosida nechta neytron bor?",
        o: ["8", "6", "14", "20"],
        e: "14 soni — nuklonlar soni A. N = A − Z = 14 − 6 = 8 ta neytron.",
        h: "A = Z + N.",
      },
      'a-nuc-q4': {
        p: "Radioaktiv manbani isitish uning yemirilishini tezlashtiradi.",
        e: "Yemirilish yadro ichida yuz beradi va temperatura, bosim yoki kimyoviy holatga bogʻliq emas. Radioaktiv usulda yoshni aniqlash aynan shu ishonchlilik tufayli mumkin.",
        h: "Issiqlik atomlarning harakatiga taʼsir qiladi, yadro ichidagi jarayonlarga emas.",
      },
      'a-nuc-q5': {
        p: "Namuna toʻrt yarim yemirilish davri davomida qoldirildi.",
        e: "(½)⁴ = 1/16 = 0.0625 = 6.25%.",
        h: "100% ni toʻrt marta ikkiga boʻling.",
        sen: "Dastlabki yadrolardan qolgan ulush = ___ %",
      },
    },
  },
};
