import type { LessonPack } from '../pack';

export const statics2: Record<string, LessonPack> = {
  's-pressure': {
    c: [
      ["Bosim — yuza birligiga toʻgʻri keladigan kuch", "**Bosim** kuch qanchalik jamlanganini koʻrsatadi: p = F / A. Oʻsha kuch kichikroq yuzaga taʼsir qilsa, bosim kattaroq boʻladi — shuning uchun knopkaning bosh barmoq uchun keng boshchasi va devor uchun oʻtkir uchi bor. Birligi — **paskal** (1 Pa = 1 N/m²)."],
      ["Zichlik", "**Zichlik** — hajm birligidagi massa, ρ = m / V. Suvniki 1000 kg/m³; poʻlatniki taxminan 7800 kg/m³; havoniki atigi 1.2 kg/m³. Jismning oʻrtacha zichligi suyuqliknikidan kichik boʻlsa, u suzadi."],
      ["Suyuqlikdagi bosim", "Suyuqlik ichidagi hamma narsaga **barcha yoʻnalishlarda** bosim beradi. Suyuqlik hosil qiladigan bosim faqat **chuqurlik**, zichlik va g ga bogʻliq: p = ρ g h. U idishning shakli yoki kengligiga bogʻliq emas. Sirtda atmosfera allaqachon taxminan 101 kPa bosim qoʻshadi."],
    ],
    f: [
      { n: "Bosim", v: ["bosim", "sirtga tik taʼsir etuvchi kuch", "kuch taʼsir qilayotgan yuza"] },
      { n: "Suyuqlik ustunining bosimi", v: ["suyuqlik zichligi", "gravitatsiya maydoni kuchlanganligi", "sirtdan pastga chuqurlik"], note: "Bu faqat suyuqlikning oʻzi qoʻshadigan bosim (ortiqcha bosim). Toʻliq bosim uchun atmosfera bosimini qoʻshing." },
    ],
    cap: "Datchikni pastga tushiring va suyuqlikni almashtiring. Bosim chuqurlik va zichlikka proporsional ortadi.",
    r: ["Bosim p = F / A, paskallarda.", "Zichlik ρ = m / V.", "Suyuqlik bosimi p = ρgh idish shakliga emas, chuqurlikka bogʻliq.", "U barcha yoʻnalishlarda taʼsir qiladi."],
    obj: ["Kuch va yuza orqali bosimni hisoblash", "Suyuqlikda maʼlum chuqurlikdagi bosimni hisoblash", "Suyuqlik bosimi nega idish shakliga bogʻliq emasligini tushuntirish"],
    rw: "Toʻgʻonlar tubida ancha qalin quriladi, chunki u yerda suv bosimi eng katta.",
    q: {
      's-pres-q1': {
        p: "Siz knopkani taxtaga bosyapsiz. Boshchasiga va uchiga taʼsir etuvchi kuch bir xil. Bosim qayerda kattaroq?",
        o: ["Uchida — yuza ancha kichik", "Boshchasida — yuza kattaroq", "Ikkala uchida teng", "Uchida bosim yoʻq"],
        e: "p = F / A. Juda kichik yuzaga taqsimlangan oʻsha kuch ulkan bosim beradi — yogʻochni teshishga yetarli — keng boshcha esa barmogʻingizdagi bosimni kichik saqlaydi.",
        h: "F bir xil, A esa juda farq qiladi.",
        m: "Kuch va bosim bir narsa emas: kuch ikkala uchda teng, bosim esa teng emas.",
      },
      's-pres-q2': {
        p: "Ogʻirligi 600 N boʻlgan sayyoh umumiy yuzasi 0.30 m² boʻlgan qor changʻisida turibdi. U qorga qanday bosim beradi?",
        e: "p = 600 / 0.30 = 2000 Pa. Oddiy etikda (taxminan 0.05 m²) bosim olti marta katta boʻlar va u qorga botib ketar edi.",
        h: "Kuchni yuzaga boʻling.",
        m: "180 javobi F × A koʻpaytmasidan chiqadi. Bosim — yuza BIRLIGIGA toʻgʻri keladigan kuch.",
        s: ["p = F / A", "p = 600 N / 0.30 m²", "p = 2000 Pa"],
      },
      's-pres-q3': {
        p: "Gʻavvos koʻl sirtidan 5.0 m chuqurlikda (ρ = 1000 kg/m³, g = 9.8 N/kg).",
        e: "p = ρgh = 1000 × 9.8 × 5.0 = 49 000 Pa — yuqoridagi havo bosimiga qoʻshimcha taxminan yarim atmosfera.",
        h: "Zichlik, g va chuqurlikni koʻpaytiring.",
        sen: "Suv hosil qilgan bosim = ___ Pa",
      },
      's-pres-q4': {
        p: "Bir xil chuqurlikda keng koʻldagi suv bosimi tor quduqdagidan katta.",
        e: "Suyuqlik bosimi faqat chuqurlik, zichlik va g ga bogʻliq: p = ρgh. Atrofingizdagi suv miqdorining ahamiyati yoʻq.",
        h: "p = ρgh da qaysi kattaliklar qatnashadi?",
      },
      's-pres-q5': {
        p: "Massasi maʼlum quti stol ustida turibdi. U berayotgan bosimni topish bosqichlarini tartibga soling.",
        e: "Boʻlishdan oldin sizga kuch ham, yuza ham kerak. Oʻlchamlarni avval metrga oʻtkazish eng koʻp uchraydigan xatoning oldini oladi.",
        h: "F ham, A ham maʼlum boʻlmaguncha boʻla olmaysiz.",
        items: ["Ogʻirlik kuchini toping: W = m·g", "Tegish yuzasini toping: A = uzunlik × kenglik (m² da)", "Boʻling: p = W / A", "Javobni paskallarda yozing"],
      },
    },
  },
  's-hooke': {
    c: [
      ["Elastik va plastik", "Kuch olib tashlanganda material asl shakliga qaytsa, u **elastik** deformatsiyalangan boʻladi — prujina yoki rezina tasma kabi. Haddan ortiq choʻzilsa, u **plastik** deformatsiyalanadi — butunlay egilgan yoki choʻzilgan holda qoladi."],
      ["Guk qonuni", "Haddan ortiq choʻzilmagan prujina uchun **uzayish kuchga proporsional**: F = k x. Yukni ikki marta oshirsangiz, uzayish ham ikki marta ortadi. **k** doimiysi — prujinaning bikrligi: qattiq prujinaning k si katta. Qonun **proporsionallik chegarasigacha** oʻrinli."],
      ["Toʻplangan energiya", "Prujinani choʻzish unda **elastik potensial energiya** toʻplaydi: E = ½ k x². Bu kuch–uzayish grafigi ostidagi yuza. Batutlar, kamonlar va avtomobil osmalari energiyani aynan shu tarzda toʻplab, qaytaradi."],
    ],
    f: [
      { n: "Guk qonuni", v: ["prujinaga qoʻyilgan kuch", "prujina bikrligi", "tabiiy uzunlikdan uzayish"], note: "Faqat proporsionallik chegarasigacha oʻrinli." },
      { n: "Elastik potensial energiya", v: ["prujinada toʻplangan energiya"] },
    ],
    cap: "Prujinaga koʻproq yuk osing. Uzayish proporsionallik chegarasigacha F = kx ga boʻysunadi.",
    r: ["Elastik deformatsiya qaytar; plastik deformatsiya qaytmas.", "Guk qonuni F = kx proporsionallik chegarasigacha oʻrinli.", "Toʻplangan elastik energiya: E = ½kx²."],
    obj: ["Guk qonunini qoʻllash", "Grafikda proporsionallik chegarasini aniqlash", "Elastik potensial energiyani hisoblash"],
    rw: "Hammom tarozisi — prujina: ogʻirligingiz uning qanchalik siqilganidan aniqlanadi.",
    q: {
      's-hooke-q1': {
        p: "Prujinaga 2 N yuk osilganda u 4 cm choʻziladi. 6 N yuk bilan u qancha choʻziladi (chegarasidan oshmagan holda)?",
        o: ["12 cm", "8 cm", "6 cm", "24 cm"],
        e: "Uzayish kuchga proporsional. Kuch uch marta ortsa, uzayish ham uch marta ortadi: 3 × 4 cm = 12 cm.",
        h: "Yangi kuch necha marta katta?",
      },
      's-hooke-q2': {
        p: "10 N kuch prujinani 0.05 m ga choʻzadi. Uning bikrligi qancha?",
        e: "k = F / x = 10 / 0.05 = 200 N/m.",
        h: "F = kx dan k ni toping.",
        m: "0.5 javobi F × x koʻpaytmasidan chiqadi. Bikrlik — uzayishning har metriga toʻgʻri keladigan kuch.",
        s: ["F = k·x, demak k = F / x", "k = 10 N / 0.05 m", "k = 200 N/m"],
      },
      's-hooke-q3': {
        p: "k = 200 N/m boʻlgan prujina 0.10 m ga choʻzilgan.",
        e: "E = ½kx² = ½ × 200 × 0.10² = ½ × 200 × 0.01 = 1 J.",
        h: "Avval uzayishni kvadratga koʻtaring, soʻng ½k ga koʻpaytiring.",
        m: "10 J — x kvadratga koʻtarilmagan; 2 J — ½ unutilgan.",
        sen: "Toʻplangan energiya = ___ J",
      },
      's-hooke-q4': {
        p: "Bu — prujinaning kuch–uzayish grafigi. U qaysi uzayishgacha Guk qonuniga boʻysunadi?",
        o: ["Taxminan 4 cm gacha", "Taxminan 7 cm gacha", "Taxminan 2 cm gacha", "Hech qachon boʻysunmaydi"],
        e: "Guk qonuni koordinata boshidan oʻtuvchi toʻgʻri chiziqni bildiradi. Chiziq 4 cm (8 N) gacha toʻgʻri, soʻng egiladi — bu nuqta proporsionallik chegarasidir.",
        h: "Toʻgʻri chiziq qayerdan egila boshlaydi?",
        gx: "uzayish (cm)",
        gy: "kuch (N)",
      },
      's-hooke-q5': {
        p: "Prujina (k = 50 N/m) 20 cm ga choʻzilgan. Oʻquvchi kuchni hisobladi. Qaysi satrda xato bor?",
        e: "Uzayish metrlarda boʻlishi kerak: 20 cm = 0.20 m, demak F = 50 × 0.20 = 10 N. 20 ni qoʻyish 100 marta katta javob beradi.",
        h: "k ning birliklarini x uchun ishlatilgan birliklar bilan solishtiring.",
        lines: ["F = k · x", "x = 20 cm", "F = 50 × 20", "F = 1000 N"],
      },
    },
  },
};
