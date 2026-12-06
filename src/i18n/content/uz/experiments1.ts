import type { ExpPack } from '../pack';

export const experiments1: Record<string, ExpPack> = {
  projectile: {
    uses: 'Sport murabbiylari va muhandislar otilgan jism harakatidan basketbol otishidan tortib oʻt oʻchirish shlangidan otilgan suv yoyigacha hamma narsani rejalashtirishda foydalanadi.',
    intro: [
      "Havo qarshiligini hisobga olmasak, otilgan jismning gorizontal va vertikal harakatlari bir-biriga bogʻliq emas. Gorizontal yoʻnalishda kuch taʼsir qilmaydi, shuning uchun vₓ = v₀ cos θ oʻzgarmas qoladi.",
      "Vertikal yoʻnalishda ogʻirlik kuchi pastga yoʻnalgan oʻzgarmas g tezlanish beradi. Ikkalasi birgalikda parabola shaklidagi trayektoriyani hosil qiladi. Havoda boʻlish vaqtini toʻliq vertikal harakat belgilaydi.",
    ],
    fm: ["gorizontal vaziyat (oʻzgarmas tezlik)", "vertikal vaziyat (oʻzgarmas tezlanish)", "tezlikning tashkil etuvchilari", "uchish uzoqligi — FAQAT otish va tushish balandliklari teng boʻlganda"],
    as: ["Havo qarshiligi yoʻq.", "g bir xil (tekis yer, uncha katta boʻlmagan balandliklar).", "Balanddan otishda simulyator bir xil balandlik formulasidan foydalanmaydi, balki tushish vaqtini y(t) = 0 tenglamasidan topadi."],
    ins: [
      "Tezlik, balandlik (0 m) va tortishishni oʻzgartirmang. Faqat otish burchagini oʻzgartiring.",
      "Trayektoriya shakli, ikki tezlik strelkasi va tushish nuqtasi.",
      "Oting, koptok tushishini kuting, soʻng urinishni yozib oling. Kamida uch xil burchakdan foydalaning.",
      "Kichik, oʻrta va katta burchaklardagi uzoqliklar — hamda 30° va 60° kabi juftliklar uchun.",
      "Yer sathidan otishda qaysi burchak eng katta uzoqlikni beradi va nega.",
    ],
    hyp: {
      p: "Koptok yer sathidan oʻzgarmas tezlikda otiladi. Sizningcha, qaysi otish burchagi eng katta uzoqlikni beradi?",
      o: ["45°", "30°", "60°", "85°"],
      e: "45° da gorizontal tezlik va havoda boʻlish vaqtining koʻpaytmasi eng katta. Kichikroq burchaklarda koptok tez, lekin juda erta tushadi; kattaroqlarida uzoq uchadi, lekin oldinga deyarli siljimaydi.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Yer sathidan otishda uzoqlik 45° atrofida eng katta, 45° dan bir xil farq qiladigan yuqori va quyi burchaklar esa yaqin uzoqlik beradi", "Otish qancha tik boʻlsa, koptok har doim shuncha uzoqqa boradi", "Uzoqlik otish burchagiga bogʻliq emas", "Eng yotiq otish har doim eng uzoqqa boradi"],
      e: "Uzoqlik = vₓ × uchish vaqti. Kichik burchaklarda vₓ katta, lekin vaqt kam; katta burchaklarda aksincha. Eng yaxshi murosa — 45° (otish va tushish balandliklari teng boʻlganda).",
    },
    q: {
      'lab-projectile-s1': { p: "Xuddi shu otish g Yernikining taxminan oltidan biriga teng boʻlgan Oyda takrorlandi. Uchish uzoqligi…", o: ["Taxminan olti marta uzunroq", "Bir xil", "Taxminan olti marta qisqaroq", "Taxminan 36 marta uzunroq"], e: "Otish va tushish balandliklari teng boʻlganda R = v₀² sin 2θ / g, demak R g ga teskari proporsional.", h: "Uzoqlik formulasida g qayerda turibdi?" },
      'lab-projectile-s2': { p: "45° burchak ostida otilgan jismning trayektoriyaning eng yuqori nuqtasidagi tezligi nolga teng.", e: "Eng yuqori nuqtada faqat vertikal tashkil etuvchi nolga teng. Gorizontal tashkil etuvchi v₀ cos θ butun yoʻl davomida oʻzgarmaydi.", h: "Trayektoriya choʻqqisidagi vₓ strelkasiga qarang." },
    },
    tryThis: ["Bir xil tezlikda 30° va 60° ostida otib, uzoqliklarni solishtiring.", "«Oy bilan solishtirish»ni yoqing.", "Otish balandligini 20 m ga koʻtaring: 45° hamon eng yaxshi burchakmi?"],
  },
  'free-fall': {
    uses: 'Parashyutchilar, parashyut konstruktorlari va tashlab yuboriladigan yuklarni sinovchi muhandislar erkin tushish va chegaraviy tezlikka tayanadi.',
    intro: [
      "Vakuumda har bir jism massasidan qatʼi nazar bir xil g tezlanish bilan tushadi: tortishish kuchi massaga proporsional, inersiya ham shunday, shuning uchun massa qisqarib ketadi.",
      "Havo qarshiligi tezlik bilan ortadi (F_d = ½ρC_dAv²). Oxir-oqibat u ogʻirlikni muvozanatlaydi va jism tezlanishdan toʻxtaydi — u chegaraviy tezlikka yetadi.",
    ],
    fm: ["t vaqtdan keyingi tezlik (havosiz)", "tushish masofasi (havosiz)", "havosiz holatda urilish tezligi", "kvadratik havo qarshiligi", "chegaraviy tezlik"],
    as: ["Vakuumli ustun: ogʻirlik kuchidan boshqa kuch yoʻq.", "Havoli ustun: dengiz sathidagi havo zichligi 1.225 kg/m³ boʻlgan kvadratik qarshilik, sonli usulda (RK4) integrallanadi.", "Havo qarshiligi faqat Yer uchun modellashtirilgan."],
    ins: [
      "Tashlash balandligini oʻzgartiring. Jism, tortishish va boshlangʻich tezlikni (0) oʻzgartirmang.",
      "Ikkala jism va tezlik–vaqt grafigi: vakuumda toʻgʻri chiziq, havoda esa tekislanib boradi.",
      "Tashlang, ikkalasi ham tushishini kuting, soʻng yozib oling. Kamida uch xil balandlikdan foydalaning.",
      "Balandlik ortgan sari vakuumdagi tushish vaqti qanday oʻsishi.",
      "Tushish vaqti va balandlik orasidagi bogʻlanish.",
    ],
    hyp: {
      p: "Vakuumda jism toʻrt marta balandroqdan tashlandi. Tushish vaqti qanday oʻzgaradi?",
      o: ["Ikki marta ortadi", "Toʻrt marta uzayadi", "Oʻzgarmaydi", "16 marta uzayadi"],
      e: "h = ½gt², demak t = √(2h/g). Vaqt balandlikning kvadrat ildiziga proporsional: √4 = 2.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Vakuumda tushish vaqti jismga emas, balandlik va g ga bogʻliq hamda balandlikning kvadrat ildiziga proporsional oʻsadi", "Ogʻirroq jismlar vakuumda ham har doim tezroq tushadi", "Tushish vaqti balandlikka toʻgʻri proporsional", "Havo qarshiligi jismlarni tezroq tushiradi"],
      e: "t = √(2h/g) da massa yoʻq. Massa faqat havo qarshiligi taʼsir qilganda ahamiyat kasb etadi, chunki qarshilik massaga proporsional emas.",
    },
    q: {
      'lab-free-fall-s1': { p: "Vakuumda birga tashlangan 4 kg li poʻlat shar va 5 g li qogʻoz sharcha bir vaqtda tushadi.", e: "Ogʻirlik massaga proporsional, inersiya ham shunday. Har bir jism uchun a = W/m = mg/m = g.", h: "Ogʻirlik kuchini massaga boʻlganda nima qoladi?" },
      'lab-free-fall-s2': { p: "Parashyutchi chegaraviy tezlikka yetdi. Shu lahzada nima toʻgʻri?", o: ["Qarshilik ogʻirlikka teng, shuning uchun tezlanish nol", "Tortishish taʼsir qilishdan toʻxtagan", "Qarshilik ogʻirlikdan katta", "Tezlik bir tekis ortishda davom etadi"], e: "Natijaviy kuch nol boʻlsa, tezlanish ham nol: tezlik oʻzgarmas qoladi (Nyutonning birinchi qonuni).", h: "Oʻzgarmas tezlikda natijaviy kuch qancha?" },
    },
    tryThis: ["Qogʻoz sharchani 50 m dan tashlab, chegaraviy tezlikka yetishini kuzating.", "Oy va Yupiterdagi urilish tezliklarini solishtiring.", "Jismlarga pastga yoʻnalgan boshlangʻich tezlik bering."],
  },
  newton: {
    uses: 'Avtomobil ishlab chiqaruvchilar dvigatel va tormozlarni mashina massasiga moslashda F = ma dan, lift muhandislari esa tezlanishni qulay saqlashda undan foydalanadi.',
    intro: [
      "Natijaviy kuch massani tezlantiradi: a = F_net / m. Natijaviy kuch — barcha kuchlarning vektor yigʻindisi: ishqalanishsiz yoʻlda bu shunchaki qoʻyilgan turtki; ishqalanish bilan esa turtki minus ishqalanish.",
      "Kuchni olib tashlasangiz, aravacha toʻxtamaydi: natijaviy kuch nol boʻlganda uning tezligi oʻzgarmas qoladi (Nyutonning birinchi qonuni).",
    ],
    fm: ["Nyutonning ikkinchi qonuni (F_net — natijaviy kuch)", "oʻzgarmas tezlanishda t vaqtdan keyingi tezlik", "bosib oʻtilgan masofa"],
    as: ["Toʻgʻri, gorizontal yoʻl boʻylab harakat.", "Ishqalanish yoqilganda: quruq ishqalanish, tinchlikdagi ishqalanish sirpanish ishqalanishidan 25% katta.", "Havo qarshiligi yoʻq."],
    ins: [
      "Kuchni oʻzgartirmang (masalan, 20 N), ishqalanishni oʻchiring. Faqat massani oʻzgartiring.",
      "Tezlik–vaqt grafigining qiyaligi: tikroq — tezlanish kattaroq.",
      "Aravachani kamida 1 s harakatlantiring, soʻng yozib oling. Kamida uch xil massadan foydalaning.",
      "Kichik va katta massalardagi tezlanish.",
      "Oʻzgarmas kuchda tezlanish massaga qanday bogʻliqligi.",
    ],
    hyp: {
      p: "Qoʻyilgan kuch oʻzgarmaydi, aravacha massasi esa ikki marta oshiriladi. Sizningcha, tezlanish qanday oʻzgaradi?",
      o: ["Ikki marta kamayadi", "Ikki marta ortadi", "Oʻzgarmaydi", "Toʻrtdan biriga tushadi"],
      e: "a = F / m. F oʻzgarmas boʻlganda tezlanish massaga teskari proporsional.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Natijaviy kuch oʻzgarmas boʻlganda tezlanish massaga teskari proporsional", "Tezlanish massaga bogʻliq emas", "Oʻzgarmas kuchda tezlanish massaga toʻgʻri proporsional", "Ogʻirroq aravachaga tezlanish uchun kuch kerak emas"],
      e: "Maʼlumotlaringiz a = F_net / m ga mos keladi: m × a koʻpaytma har bir urinishda bir xil va natijaviy kuchga teng.",
    },
    q: {
      'lab-newton-s1': { p: "Aravacha ishqalanishsiz yoʻlda 4 m/s tezlikda harakatlanayotganda turtki olib tashlandi. Keyin nima boʻladi?", o: ["U 4 m/s tezlikda harakatini davom ettiradi", "U darhol toʻxtaydi", "U asta-sekin sekinlashib toʻxtaydi", "U tezlashadi"], e: "Natijaviy kuch nol boʻlganda tezlanish ham nol, shuning uchun tezlik aynan avvalgidek qoladi.", h: "F = 0 boʻlganda a = F/m nimani beradi?" },
      'lab-newton-s2': { p: "10 kg li quti 50 N kuch bilan itarilmoqda, unga 20 N ishqalanish taʼsir qiladi. Uning tezlanishi…", o: ["3 m/s²", "5 m/s²", "7 m/s²", "2 m/s²"], e: "Natijaviy kuchdan foydalaning: 50 − 20 = 30 N, demak a = 30 / 10 = 3 m/s².", h: "F = ma dagi F — qoʻyilgan kuch emas, natijaviy kuch." },
    },
    tryThis: ["Harakat paytida kuchni olib tashlang va tezlik grafigi gorizontal boʻlishini kuzating.", "Ishqalanishni yoqing: tezlikni oʻzgarmas saqlash uchun zarur turtkini toping.", "Kuchni ham, massani ham ikki marta oshiring. Tezlanish qanday oʻzgaradi?"],
  },
  friction: {
    uses: 'Shina konstruktorlari, poyabzal ishlab chiqaruvchilar va yoʻl muhandislari transport yoʻlni yaxshi ushlashi va odamlar toyib ketmasligi uchun ishqalanishni sozlaydi.',
    intro: [
      "Tinchlikdagi ishqalanish oʻzgarmas kuch emas: u sizning turtkingizga aynan teng boʻladi — eng koʻpi μₛN gacha. Bu chegaradan pastda jism tinch turadi va natijaviy kuch nolga teng.",
      "μₛN dan kuchliroq itarsangiz, jism joyidan qoʻzgʻaladi. Endi sirpanish ishqalanishi μₖN taʼsir qiladi — u odatda tinchlikdagi eng katta ishqalanishdan kichik — shuning uchun jism birdan tezlanadi.",
    ],
    fm: ["tinchlikdagi ishqalanish: qancha kerak boʻlsa shuncha, shu chegaragacha", "sirpanish paytidagi ishqalanish", "gorizontal sirtdagi normal kuch", "natijaviy kuchdan kelib chiqadigan tezlanish"],
    as: ["Gorizontal sirt, gorizontal turtki.", "Kulon (quruq) ishqalanishi: tegish yuzasi va sirpanish tezligiga bogʻliq emas.", "Darsliklardagi odatiy koeffitsiyentlar; haqiqiy sirtlar farq qiladi."],
    ins: [
      "Bitta sirtda qoling. Jism massasini oʻzgartiring.",
      "Turtkini noldan asta oshiring va jism sirpana boshlaydigan lahzani kuzating.",
      "Har bir massa uchun urinishni yozib oling (jadval tinchlikdagi eng katta ishqalanish μₛN ni saqlaydi). Kamida uch xil massadan foydalaning.",
      "Yengil va ogʻir jismlar uchun tinchlikdagi eng katta ishqalanish.",
      "Ishqalanish chegarasi massaga qanday bogʻliqligi.",
    ],
    hyp: {
      p: "Oʻsha sirtda jism massasi ikki marta oshirildi. Sizningcha, uni sirpantirish uchun zarur turtki qanday oʻzgaradi?",
      o: ["Ikki marta ortadi", "Oʻzgarmaydi", "Ikki marta kamayadi", "Toʻrt marta ortadi"],
      e: "Chegara μₛN = μₛmg. m ni ikki marta oshirish normal kuchni, demak tinchlikdagi eng katta ishqalanishni ham ikki marta oshiradi.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Tinchlikdagi ishqalanish μₛN chegarasigacha turtkiga teng boʻladi va bu chegara massaga proporsional", "Ishqalanish turtki qanday boʻlishidan qatʼi nazar bir xil oʻzgarmas kuch", "Ishqalanish jism massasiga bogʻliq emas", "Tinchlikdagi ishqalanish turtki boʻlmaganda ham doim μₛN ga teng"],
      e: "Turtki boʻlmasa, ishqalanish ham yoʻq. Ishqalanish turtki bilan birga μₛN = μₛmg ga yetguncha oʻsadi, soʻng μₖN ga tushadi.",
    },
    q: {
      'lab-friction-s1': { p: "10 kg li jism μₛ = 0.5 boʻlgan sirtda tinch turibdi (g = 9.8 m/s²). Siz uni 20 N kuch bilan itaryapsiz. Ishqalanish kuchi qancha?", o: ["20 N", "49 N", "0 N", "29 N"], e: "Chegara 0.5 × 98 = 49 N. 20 N turtki undan kichik, shuning uchun tinchlikdagi ishqalanish aynan 20 N va jism tinch qoladi.", h: "Turtki eng katta qiymatdan kattami yoki kichikmi?" },
      'lab-friction-s2': { p: "Jism sirpanayotganda uni sirpanish ishqalanishiga teng kuch bilan itarish uni oʻzgarmas tezlikda ushlab turadi.", e: "Turtki = sirpanish ishqalanishi boʻlsa, natijaviy kuch nol, demak tezlik oʻzgarmaydi.", h: "Natijaviy kuch qancha?" },
    },
    tryThis: ["Yogʻochda jism sirpana boshlaydigan aniq turtkini toping.", "Muzga oʻting: jismni qanchalik kichik turtki qoʻzgʻatadi?", "«Maxsus» sirtda μₖ ni μₛ ga tenglashtiring."],
  },
  energy: {
    uses: 'Amerika tepaliklari loyihachilari har bir vagon sayrni oxirigacha bosib oʻtishga yetarli tezlikka ega boʻlishi uchun energiyaning saqlanishidan foydalanadi.',
    intro: [
      "Qiyalik tepasidagi jism mgh gravitatsion potensial energiyaga ega. U pastga sirpangan sari bu energiya ½mv² kinetik energiyaga aylanadi. Ishqalanish boʻlmasa, toʻliq mexanik energiya KE + PE hech qachon oʻzgarmaydi.",
      "Ishqalanish jismga nisbatan manfiy ish bajaradi va mexanik energiyani issiqlikka aylantiradi. Bunda mexanik energiya SAQLANMAYDI — lekin issiqlikni ham qoʻshgandagi toʻliq energiya baribir saqlanadi.",
    ],
    fm: ["kinetik energiya", "gravitatsion potensial energiya", "ishqalanishsiz qiyalik tubidagi tezlik", "d masofada ishqalanish tufayli sochilgan energiya"],
    as: ["Gorizontal yoʻlga ulangan toʻgʻri 30° li qiyalik; jism ulanish joyida sapchimaydi.", "Qiyalikda ham, gorizontal yoʻlda ham sirpanish ishqalanish koeffitsiyenti bir xil.", "Havo qarshiligi yoʻq."],
    ins: [
      "Ishqalanishni 0 ga, boshlangʻich tezlikni 0 ga qoʻying. Boshlangʻich balandlikni oʻzgartiring.",
      "Energiya ustunchalari: potensial kamayadi, kinetik ortadi, yigʻindi oʻzgarmaydi.",
      "Jismni qoʻyib yuboring, tubiga yetishini kuting, soʻng yozib oling. Kamida uch xil balandlikdan foydalaning.",
      "Turli balandliklar uchun tubdagi tezlik.",
      "Oxirgi tezlik balandlikka qanday bogʻliqligi — va massaning ahamiyati bormi.",
    ],
    hyp: {
      p: "Ishqalanishsiz qiyalikda boshlangʻich balandlik toʻrt marta oshirildi. Sizningcha, tubdagi tezlik qanday oʻzgaradi?",
      o: ["Ikki marta ortadi", "Toʻrt marta ortadi", "Oʻzgarmaydi", "16 marta ortadi"],
      e: "mgh = ½mv² dan v = √(2gh). Tezlik balandlikning kvadrat ildiziga proporsional: √4 = 2.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Ishqalanishsiz holda mexanik energiya saqlanadi va tubdagi tezlik massaga emas, balandlikka bogʻliq", "Ogʻirroq jism tubga har doim tezroq yetadi", "Tubdagi tezlik balandlikka toʻgʻri proporsional", "Jism sirpanganda energiya yoʻq boʻlib ketadi"],
      e: "mgh = ½mv²: massa qisqaradi va v = √(2gh) qoladi. Energiya hech qachon yoʻq boʻlmaydi — ishqalanish uni faqat issiqlikka aylantiradi.",
    },
    q: {
      'lab-energy-s1': { p: "Jismga ishqalanish taʼsir qilganda uning mexanik energiyasi (KE + PE) oʻzgarmas qoladi.", e: "Ishqalanish mexanik energiyani issiqlikka aylantiradi, shuning uchun KE + PE kamayadi. Faqat issiqlikni ham oʻz ichiga olgan TOʻLIQ energiya saqlanadi.", h: "μ nolga teng boʻlmaganda «issiqlik» ustunchasini kuzating." },
      'lab-energy-s2': { p: "2 kg li va 10 kg li sharlar ishqalanishsiz qiyalikda bir xil balandlikdan dumaladi. Tubda…", o: ["Ularning tezligi bir xil, lekin 10 kg li sharning kinetik energiyasi kattaroq", "10 kg li shar tezroq", "2 kg li shar tezroq", "Ularning kinetik energiyasi bir xil"], e: "v = √(2gh) ikkalasi uchun bir xil. KE = ½mv² esa ogʻirroq shar uchun besh marta katta.", h: "Qaysi kattalikda massa qatnashadi?" },
    },
    tryThis: ["Ishqalanish qoʻshing va mexanik energiya kamaygan sari issiqlik ustunchasi oʻsishini kuzating.", "Jismga boshlangʻich tezlik berib, yigʻindilarni tekshiring.", "Massani oʻzgartiring: tubdagi tezlik oʻzgaradimi?"],
  },
  collisions: {
    uses: 'Avtohalokat tergovchilari toʻqnashuvdan oldin transport vositalari qanchalik tez harakatlanganini impulsning saqlanishi orqali aniqlaydi.',
    intro: [
      "Impuls p = mv — vektor. Ikki aravacha tashqi kuchlarsiz toʻqnashganda ular orasidagi kuchlar teng va qarama-qarshi (Nyutonning uchinchi qonuni), shuning uchun toʻliq impuls oʻzgara olmaydi.",
      "Kinetik energiya bilan ahvol boshqacha. Elastik toʻqnashuvda u saqlanadi; noelastik toʻqnashuvda bir qismi issiqlik, tovush va deformatsiyaga aylanadi. Agar aravachalar yopishib qolsa, toʻqnashuv mutlaq noelastik boʻlib, yoʻqotish mumkin boʻlgan eng katta qiymatga yetadi.",
    ],
    fm: ["impuls", "impulsning saqlanishi (yopiq tizim)", "tiklanish koeffitsiyenti: 1 — elastik, 0 — mutlaq noelastik", "kinetik energiya"],
    as: ["Bir oʻlcham; oʻngga yoʻnalgan tezliklar musbat.", "Yopiq tizim: toʻqnashuv paytida ishqalanish va tashqi kuchlar yoʻq.", "Toʻqnashuv bir lahzalik deb qaraladi."],
    ins: [
      "Massalar va boshlangʻich tezliklarni oʻzgartirmang. Faqat toʻqnashuv turini (tiklanish koeffitsiyenti e ni) oʻzgartiring.",
      "Toʻqnashuvgacha va undan keyingi tezliklar hamda tezlik–vaqt grafigi.",
      "Toʻqnashuvni oʻtkazing, soʻng yozib oling. e ning kamida uch xil qiymatidan foydalaning.",
      "Har bir tur uchun toʻqnashuvgacha va undan keyingi toʻliq impuls va toʻliq kinetik energiya.",
      "Har bir toʻqnashuvda nima saqlanadi va nima saqlanmaydi.",
    ],
    hyp: {
      p: "Ikki aravacha ishqalanishsiz yoʻlda toʻqnashadi. Sizningcha, toʻliq impuls qaysi turdagi toʻqnashuvda saqlanadi?",
      o: ["Har qanday turda — elastik ham, noelastik ham", "Faqat elastik toʻqnashuvlarda", "Faqat aravachalar yopishib qolganda", "Hech birida"],
      e: "Impulsning saqlanishi Nyutonning uchinchi qonunidan kelib chiqadi va faqat tizim yopiq boʻlishini talab qiladi. U kinetik energiya yoʻqolgan-yoʻqolmaganidan qatʼi nazar oʻrinli.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Impuls har bir toʻqnashuvda saqlanadi; kinetik energiya esa faqat elastik toʻqnashuvlarda saqlanadi", "Impuls ham, kinetik energiya ham har doim saqlanadi", "Noelastik toʻqnashuvda hech biri saqlanmaydi", "Kinetik energiya har doim saqlanadi, impuls esa baʼzan"],
      e: "Yoʻqolgan kinetik energiya yoʻq boʻlib ketmagan: u issiqlik, tovush va deformatsiyaga aylangan. Impulsning esa boradigan boshqa joyi yoʻq, shuning uchun u saqlanadi.",
    },
    q: {
      'lab-collisions-s1': { p: "3 m/s tezlikda harakatlanayotgan 2 kg li aravacha tinch turgan 1 kg li aravachaga urilib, ular yopishib qoldi. Ularning umumiy tezligi…", o: ["2 m/s", "3 m/s", "1.5 m/s", "1 m/s"], e: "Oldingi impuls = 2 × 3 = 6 kg·m/s. Keyin: 3 kg × v = 6, demak v = 2 m/s.", h: "Toʻliq impuls umumiy massaga taqsimlanadi." },
      'lab-collisions-s2': { p: "Agar uzoq davom etgan toʻqnashuv paytida yoʻlning ishqalanishi taʼsir qilganida, aravachalarning toʻliq impulsi baribir aniq saqlanar edi.", e: "Yoʻlning ishqalanishi ikki aravachadan iborat tizim uchun tashqi kuch. Impuls faqat tashqi natijaviy kuch taʼsir qilmaganda saqlanadi.", h: "Tizim hamon yopiqmi?" },
    },
    tryThis: ["Ikki teng aravachani elastik toʻqnashtiring: ular tezliklarini almashishini kuzating.", "B aravachani ancha ogʻir va tinch holatda qiling.", "Aravachalarni teng va qarama-qarshi impuls bilan bir-biriga qarab yuboring."],
  },
  pendulum: {
    uses: 'Mayatnikli soatlar, zilzila datchiklari va baland binolar chayqalishini soʻndiruvchi qurilmalar — barchasi tebranish fizikasidan foydalanadi.',
    intro: [
      "Kichik tebranishlarda mayatnik davri faqat uning uzunligi va g ga bogʻliq — massasiga bogʻliq emas, qanchalik uzoqqa ogʻdirilganiga esa deyarli bogʻliq emas: T = 2π√(L/g).",
      "Katta burchaklarda kichik burchaklar formulasi davrni kamroq koʻrsatadi. Bu simulyator toʻliq θ″ = −(g/L) sin θ tenglamasini sonli usulda yechadi, shuning uchun farqni oʻzingiz oʻlchashingiz mumkin.",
    ],
    fm: ["kichik burchaklardagi davr (23° dan pastda taxminan 1% aniqlikda)", "chastota", "b soʻnish bilan toʻliq harakat tenglamasi (sonli usulda yechiladi)"],
    as: ["Yengil, qattiq sterjendagi nuqtaviy massa.", "Davr simulyatsiyada ketma-ket tebranishlar vaqtini oʻlchash orqali aniqlanadi.", "Soʻnish yoqilganda u burchak tezlikka proporsional."],
    ins: [
      "Ogʻdirish burchagini kichik (10–20°), soʻnishni 0 da va tortishishni oʻzgarmas saqlang. Uzunlikni oʻzgartiring.",
      "Mayatnik qanchalik tez tebranishi va burchak–vaqt grafigi.",
      "Davr oʻlchanguncha kuting, soʻng yozib oling. Kamida uch xil uzunlikdan foydalaning.",
      "Qisqa va uzun mayatniklarning davri.",
      "Davr va uzunlik orasidagi bogʻlanish.",
    ],
    hyp: {
      p: "Mayatnik uzunligi toʻrt marta oshirildi. Sizningcha, uning davri qanday oʻzgaradi?",
      o: ["Ikki marta ortadi", "Toʻrt marta uzayadi", "Oʻzgarmaydi", "Ikki marta kamayadi"],
      e: "T = 2π√(L/g): davr uzunlikning kvadrat ildiziga proporsional, √4 = 2.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Davr uzunlikning kvadrat ildiziga proporsional oʻsadi va massaga bogʻliq emas", "Davr uzunlikka toʻgʻri proporsional", "Davr uzunlikka bogʻliq emas", "Uzunroq mayatnik tezroq tebranadi"],
      e: "T = 2π√(L/g). Formulada massa yoʻq: ogʻirroq yukka kattaroq ogʻirlik kuchi taʼsir qiladi, lekin uning inersiyasi ham kattaroq.",
    },
    q: {
      'lab-pendulum-s1': { p: "Mayatnikli soat g kichikroq boʻlgan Oyga olib borildi. Soat…", o: ["Orqada qoladi, chunki har bir tebranish uzoqroq davom etadi", "Oldinga ketadi", "Vaqtni aniq koʻrsatadi", "Tebranishdan toʻxtaydi"], e: "T = 2π√(L/g): g kichik boʻlsa, davr uzunroq, demak soat sekinroq yuradi.", h: "g kichrayganda T bilan nima boʻladi?" },
      'lab-pendulum-s2': { p: "Kichik burchaklar formulasi 80° ogʻdirish burchagida ham aniq davrni beradi.", e: "U katta burchaklarda davrni kamroq koʻrsatadi. Toʻliq tenglamani yechadigan simulyatsiya farqni koʻrsatadi.", h: "Katta burchakda ikki davr koʻrsatkichini solishtiring." },
    },
    tryThis: ["10° va 80° dagi oʻlchangan davrni solishtiring.", "Soʻnishni yoqing va energiya grafigi pasayishini kuzating.", "Yerda 2 sekundlik davr beradigan uzunlikni toping."],
  },
  interference: {
    uses: 'Shovqinni yutuvchi quloqchinlar va fotoapparat linzalari qoplamalari keraksiz toʻlqinlarni soʻndirish uchun interferensiyadan foydalanadi.',
    intro: [
      "Ikki toʻlqin bir joydan oʻtganda ularning ogʻishlari shunchaki qoʻshiladi: bu superpozitsiya prinsipi.",
      "Toʻlqinlar bir xil fazada boʻlsa (fazalar farqi 0°), doʻnglik doʻnglikka toʻgʻri keladi va amplitudalar qoʻshiladi: kuchaytiruvchi interferensiya. Ular aynan qarama-qarshi fazada boʻlsa (180°), doʻnglik botiqlikka toʻgʻri keladi va ular bir-birini soʻndiradi: susaytiruvchi interferensiya.",
    ],
    fm: ["superpozitsiya: ogʻishlar qoʻshiladi", "φ fazalar farqi uchun natijaviy amplituda", "toʻlqin tezligi", "fazalar farqining masofa koʻrinishi"],
    as: ["Ikkala toʻlqin bir xil chastota va toʻlqin uzunligiga ega hamda bir yoʻnalishda tarqaladi.", "Muhit chiziqli, shuning uchun ogʻishlar aniq qoʻshiladi."],
    ins: [
      "Ikkala amplitudani oʻzgarmas va teng saqlang. Fazalar farqini 0° dan 180° gacha oʻzgartiring.",
      "Pastki chizmadagi natijaviy toʻlqin.",
      "Kamida uch xil fazalar farqini, jumladan 0° va 180° ni yozib oling.",
      "Har bir fazalar farqidagi natijaviy amplituda.",
      "Interferensiya qachon kuchaytiruvchi va qachon susaytiruvchi boʻlishi.",
    ],
    hyp: {
      p: "Amplitudasi teng ikki toʻlqin 180° fazalar farqi bilan uchrashadi. Sizningcha, natijaviy amplituda qanday boʻladi?",
      o: ["Nol — ular bir-birini toʻliq soʻndiradi", "Bitta toʻlqin amplitudasining ikki baravari", "Bitta toʻlqinniki bilan bir xil", "Bitta toʻlqin amplitudasining yarmi"],
      e: "180° da bir toʻlqinning har bir doʻngligi ikkinchisining botiqligiga toʻgʻri keladi. Teng va qarama-qarshi ogʻishlar yigʻindisi nolga teng.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Bir xil fazada amplitudalar qoʻshiladi; 180° da ayiriladi; oraliqda natija shu ikkisi orasida yotadi", "Ikki toʻlqin har doim kattaroq toʻlqin hosil qiladi", "Fazalar farqi natijaga taʼsir qilmaydi", "Toʻlqinlar uchrashganda har doim bir-birining energiyasini yoʻq qiladi"],
      e: "Superpozitsiya ogʻishlarni nuqtama-nuqta qoʻshadi. Susaytiruvchi interferensiyada energiya yoʻq boʻlmaydi — u interferensiya kuchaytiruvchi boʻlgan joylarga qayta taqsimlanadi.",
    },
    q: {
      'lab-interference-s1': { p: "Bir xil fazadagi ikki manba toʻlqinlarni yoʻl farqi 1.5 toʻlqin uzunligiga teng boʻlgan nuqtaga yubormoqda. U yerda nima boʻladi?", o: ["Susaytiruvchi interferensiya", "Kuchaytiruvchi interferensiya", "Interferensiya yoʻq", "Chastota ikki marta ortadi"], e: "Yarim toʻlqin uzunligiga teng qoʻshimcha yoʻl doʻnglikni botiqlik ustiga tushiradi. (n + ½)λ yoʻl farqlari minimum beradi.", h: "1.5 — toʻlqin uzunliklarining butun sonimi?" },
      'lab-interference-s2': { p: "Amplitudalari 3 cm va 1 cm boʻlgan toʻlqinlar aynan qarama-qarshi fazada uchrashdi. Natijaviy amplituda…", o: ["2 cm", "4 cm", "0 cm", "3 cm"], e: "Qarama-qarshi fazada amplitudalar ayiriladi: 3 − 1 = 2 cm. Toʻliq soʻnish faqat amplitudalar teng boʻlganda yuz beradi.", h: "Susaytiruvchi interferensiyada amplitudalar ayiriladi." },
    },
    tryThis: ["Teng boʻlmagan amplitudalardan foydalaning: baribir toʻliq soʻnishga erisha olasizmi?", "Chastota va toʻlqin uzunligini oʻzgartiring — natijaviy amplituda oʻzgaradimi?", "Aynan bitta toʻlqin amplitudasini beradigan fazalar farqini toping."],
  },
};
