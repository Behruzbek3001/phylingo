import type { ExpPack } from '../pack';

export const experiments2: Record<string, ExpPack> = {
  ohm: {
    uses: 'Elektriklar zanjirlar xavfsiz boʻlishi uchun kabel qalinligi va saqlagichlarni Om qonuni yordamida tanlaydi.',
    intro: [
      "Oʻzgarmas temperaturadagi omik oʻtkazgich uchun tok kuchi kuchlanishga proporsional: V = IR. Uning tok–kuchlanish grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq.",
      "Choʻgʻlanma lampa omik emas. Tok ortgan sari tola qiziydi va qarshiligi ortadi, shuning uchun uning I–V grafigi egilib boradi.",
    ],
    fm: ["Om qonuni (omik oʻtkazgich uchun R oʻzgarmas)", "bir juft koʻrsatkichdan qarshilik", "elektr quvvati"],
    as: ["Ideal asboblar: ampermetrning qarshiligi yoʻq, voltmetr esa tok olmaydi.", "Rezistor oʻzgarmas temperaturada qoladi.", "Lampa uchun aniq bir lampa maʼlumotlari emas, sodda oʻquv modeli R = R₀(1 + 0.25·V) ishlatilgan."],
    ins: [
      "Doimiy rezistorni tanlang. Faqat manba kuchlanishini oʻzgartiring.",
      "Ampermetr koʻrsatkichi va harakatlanayotgan zaryadlar.",
      "Kamida uch xil kuchlanishni yozib oling. Har bir koʻrsatkich grafikka qoʻshiladi.",
      "Har bir koʻrsatkich uchun V / I nisbati.",
      "Rezistor omikmi-yoʻqmi. Soʻng taqqoslash uchun lampani sinab koʻring.",
    ],
    hyp: {
      p: "Doimiy rezistordagi kuchlanish ikki marta oshirildi. Sizningcha, tok kuchi qanday oʻzgaradi?",
      o: ["Ikki marta ortadi", "Ikki marta kamayadi", "Oʻzgarmaydi", "Toʻrt marta ortadi"],
      e: "I = V / R, R oʻzgarmas, demak tok kuchi kuchlanishga toʻgʻri proporsional.",
    },
    con: {
      p: "Doimiy rezistor uchun natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["V / I har bir koʻrsatkichda bir xil, demak rezistor Om qonuniga boʻysunadi", "Kuchlanish ortgan sari qarshilik bir tekis ortadi", "Tok kuchi kuchlanishga bogʻliq emas", "Tok kuchi kuchlanishga teskari proporsional"],
      e: "V / I nisbatining oʻzgarmasligi koordinata boshidan oʻtuvchi toʻgʻri chiziqli I–V grafigini bildiradi: bu omik oʻtkazgichning taʼrifi.",
    },
    q: {
      'lab-ohm-s1': { p: "Elementning I–V grafigi yuqori kuchlanishlarda yotiqlashib boradigan egri chiziq. Bu nimani koʻrsatadi?", o: ["Kuchlanish ortgan sari uning qarshiligi ortadi", "Uning qarshiligi oʻzgarmas", "Kuchlanish ortgan sari uning qarshiligi kamayadi", "Uning qarshiligi yoʻq"], e: "Yotiqroq egri chiziq har bir qoʻshimcha volt kamroq tok qoʻshishini, yaʼni V / I ortayotganini bildiradi — qizib borayotgan choʻgʻlanma lampadagi kabi.", h: "Egri chiziq boʻylab V / I bilan nima boʻladi?" },
      'lab-ohm-s2': { p: "12 V li manba 48 Ω li rezistorga ulangan. Tok kuchi…", o: ["0.25 A", "4 A", "576 A", "36 A"], e: "I = V / R = 12 / 48 = 0.25 A.", h: "V = IR dan I ni toping." },
    },
    tryThis: ["Rezistor uchun beshta, soʻng lampa uchun beshta koʻrsatkich yozib olib, grafiklarni solishtiring.", "20 Ω li rezistor 1 W quvvat ajratadigan kuchlanishni toping.", "Lampa uchun 2 V va 12 V dagi V / I ni solishtiring."],
  },
  refraction: {
    uses: 'Koʻzoynaklar, fotoapparat obyektivlari va internetni tashiydigan optik tolali kabellar — barchasi yorugʻlikning sinishiga bogʻliq.',
    intro: [
      "Yorugʻlik suv va shishada havodagidan sekinroq tarqaladi. Chegaradan burchak ostida oʻtganda tezlikning oʻzgarishi uning yoʻnalishini oʻzgartiradi: bu sinish. Yorugʻlikning bir qismi har doim qaytadi ham.",
      "Zichroq muhitdan siyrakroq muhitga oʻtishda nur normaldan uzoqlashib sinadi. Chegaraviy burchakdan oshganda singan nur mavjud boʻlmaydi va butun yorugʻlik qaytadi — toʻla ichki qaytish.",
    ],
    fm: ["Snell qonuni (burchaklar normaldan oʻlchanadi)", "sindirish koʻrsatkichi", "chegaraviy burchak — faqat n₁ > n₂ boʻlganda mavjud"],
    as: ["Ikki bir jinsli shaffof muhit orasidagi tekis chegara.", "Bir rangli yorugʻlik (dispersiya yoʻq).", "Qaytgan ulush qutblanmagan yorugʻlik uchun Frenel tenglamalari boʻyicha hisoblanadi."],
    ins: [
      "Havo (yuqorida) va suvdan (pastda) foydalaning. Tushish burchagini oʻzgartiring.",
      "Normalga tomon sinayotgan nur; xira qaytgan nur.",
      "Kamida uch xil tushish burchagini yozib oling.",
      "Har bir urinish uchun sin θ₁ / sin θ₂ nisbati.",
      "Snell qonuni bajariladimi. Soʻng muhitlarni almashtirib, toʻla ichki qaytishni qidiring.",
    ],
    hyp: {
      p: "Nur havodan suvga burchak ostida oʻtmoqda. Sizningcha, sinish burchagi tushish burchagiga nisbatan qanday boʻladi?",
      o: ["Kichikroq — nur normalga tomon sinadi", "Kattaroq — nur normaldan uzoqlashadi", "Aynan bir xil", "Har doim nol"],
      e: "Suv optik jihatdan havodan zichroq, shuning uchun yorugʻlik sekinlashadi va normalga tomon sinadi: θ₂ < θ₁.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Snell qonuni bashorat qilganidek, berilgan muhitlar jufti uchun sin θ₁ / sin θ₂ oʻzgarmas", "Berilgan muhitlar jufti uchun θ₁ / θ₂ oʻzgarmas", "Sinish burchagi har doim tushish burchagiga teng", "Yorugʻlik chegarada hech qachon yoʻnalishini oʻzgartirmaydi"],
      e: "Oʻzgarmas qoladigan narsa — SINUSLAR nisbati, va u n₂ / n₁ ga teng. Burchaklarning oʻzi nisbati esa burchakka qarab oʻzgaradi.",
    },
    q: {
      'lab-refraction-s1': { p: "Yorugʻlik havodan shishaga oʻtayotganda toʻla ichki qaytish yuz berishi mumkin.", e: "Buning uchun yorugʻlik zichroq muhitdan siyrakroq muhitga (n₁ > n₂), masalan shishadan havoga oʻtishi kerak.", h: "Nur qaysi tomonga sinishi kerak?" },
      'lab-refraction-s2': { p: "Shishadagi (n = 1.5) yorugʻlik havo bilan chegaraga 50° ostida tushdi. Chegaraviy burchak 41.8°. Nima boʻladi?", o: ["Butun yorugʻlik shishaga qaytadi", "U havoga 90° ostida sinib chiqadi", "U sinmasdan toʻgʻri oʻtib ketadi", "Yarmi sinadi, yarmi qaytadi"], e: "50° chegaraviy burchakdan katta, shuning uchun singan nur mavjud emas: toʻla ichki qaytish.", h: "50° ni chegaraviy burchak bilan solishtiring." },
    },
    tryThis: ["Suvni yuqoriga, havoni pastga qoʻying, soʻng burchakni 49° dan oshiring.", "Havodan olmosga oʻtishni sinang: nur qanchalik kuchli sinadi?", "Burchak 90° ga yaqinlashganda «qaytgan yorugʻlik» foizi ortishini kuzating."],
  },
  circular: {
    uses: 'Yoʻl muhandislari avtomagistral burilishlarini qiyalatadi, attraksion konstruktorlari esa aylana harakat yordamida yoʻlovchilar sezadigan kuchlarni cheklaydi.',
    intro: [
      "Aylana boʻylab oʻzgarmas tezlik moduli bilan harakatlanayotgan jism baribir tezlanadi, chunki tezligining yoʻnalishi uzluksiz oʻzgaradi. Tezlanish aylana markaziga yoʻnalgan: a = v²/r.",
      "Nyutonning ikkinchi qonuniga koʻra buning uchun markazga yoʻnalgan natijaviy kuch kerak, F = mv²/r — uni taranglik, ishqalanish, tortishish yoki normal kuch taʼminlaydi. Jismga tashqariga yoʻnalgan kuch taʼsir qilmaydi: ichkariga yoʻnalgan kuch olib tashlansa, u urinma boʻylab ketadi.",
    ],
    fm: ["markazga intilma tezlanish (markazga yoʻnalgan)", "zarur markazga intilma kuch", "bir aylanish davri", "burchak tezlik"],
    as: ["Aylana boʻylab tekis harakat: tezlik moduli oʻzgarmas, demak urinma tezlanish yoʻq.", "Markazga intilma kuch — zarur boʻlgan natijaviy kuch; simulyator uning kattaligini koʻrsatadi."],
    ins: [
      "Radius va massani oʻzgartirmang. Faqat tezlikni oʻzgartiring.",
      "Koʻk tezlik strelkasi (urinma) va qizil tezlanish strelkasi (markazga): ular doim toʻgʻri burchak ostida.",
      "Kamida uch xil tezlikni yozib oling.",
      "Kichik va katta tezliklarda zarur kuch.",
      "Markazga intilma kuch tezlikka qanday bogʻliqligi.",
    ],
    hyp: {
      p: "Aylana yoʻldagi jism tezligi radius va massa oʻzgarmagan holda ikki marta oshirildi. Sizningcha, zarur markazga intilma kuch qanday oʻzgaradi?",
      o: ["Toʻrt marta ortadi", "Ikki marta ortadi", "Oʻzgarmaydi", "Ikki marta kamayadi"],
      e: "F = mv²/r: kuch tezlikning KVADRATIGA bogʻliq. 2² = 4.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Markazga intilma kuch tezlik kvadratiga proporsional va doim markazga yoʻnalgan", "Markazga intilma kuch tezlikka proporsional", "Jismni aylana boʻylab harakatlantirish uchun kuch kerak emas", "Tashqariga yoʻnalgan kuch jismni markazdan itaradi"],
      e: "F = mv²/r, ichkariga yoʻnalgan. Burilayotgan mashinada sezadigan «tashqariga itarish» — sizga taʼsir etuvchi kuch emas, oʻz inersiyangiz.",
    },
    q: {
      'lab-circular-s1': { p: "Shar ipda aylantirilmoqda va ip uzildi. Yuqoridan qaraganda shar…", o: ["Urinma boʻylab toʻgʻri chiziqda harakatlanadi", "Markazdan toʻgʻri tashqariga uchadi", "Aylanishda davom etadi", "Spiral boʻylab ichkariga kiradi"], e: "Markazga intilma kuch boʻlmaganda Nyutonning birinchi qonuni ishlaydi: u harakatlanayotgan yoʻnalishi — urinma boʻylab davom etadi.", h: "Tezlik strelkasi qaysi tomonga yoʻnalgan edi?" },
      'lab-circular-s2': { p: "Avtomobil radiusi ikki marta kichik burilishdan oʻsha tezlikda oʻtmoqda. Zarur ishqalanish kuchi…", o: ["Ikki marta katta", "Ikki marta kichik", "Bir xil", "Toʻrt marta katta"], e: "F = mv²/r radius r ga teskari proporsional. Radiusni ikki marta kamaytirish kuchni ikki marta oshiradi — keskin burilishlar shuning uchun xavfli.", h: "Formulada r qayerda turibdi?" },
    },
    tryThis: ["Oʻzgarmas tezlikda radiusni ikki marta kamaytirib, kuchni solishtiring.", "Massani oʻzgartiring: qaysi koʻrsatkichlar oʻzgaradi, qaysilari yoʻq?", "Davri bir xil boʻlgan ikki xil v va r birikmasini toping."],
  },
  orbit: {
    uses: 'Missiya rejalashtiruvchilari ob-havo, navigatsiya va aloqa sunʼiy yoʻldoshlarini joylashtirishda xuddi shu orbital fizikadan foydalanadi.',
    intro: [
      "Yoʻldosh uzluksiz erkin tushish holatida. Agar u yon tomonga aynan kerakli tezlikda, v = √(GM/r), harakatlansa, tortishish uning yoʻlini aylanaga buradi. Bu tezlik yoʻldoshning oʻz massasiga bogʻliq emas.",
      "Tezroq uchirilsa, yoʻldosh ellips boʻylab uzoqlashib, ortga qaytadi. Aylana tezligining √2 baravarida uning orbital energiyasi nolga yetadi: u chiqib ketadi va hech qachon qaytmaydi. Sekinroq uchirilsa, u sayyoraga yaqinroq keladigan ellipsga tushadi — va unga urilishi mumkin.",
    ],
    fm: ["tortishish kuchi", "radiusi r boʻlgan aylana orbita uchun tezlik", "davr (a — katta yarim oʻq; aylana uchun a = r)", "kilogrammga toʻgʻri keladigan orbital energiya: manfiy = bogʻlangan, nol yoki musbat = chiqib ketish"],
    as: ["Faqat ikki jism: kichik yoʻldosh va ancha ogʻir, qoʻzgʻalmas markaziy jism.", "Nuqtaviy massalar tortishishi; atmosfera yoʻq va uchirilgandan keyin tortish kuchi yoʻq.", "Trayektoriya aylana deb faraz qilinmaydi, balki sonli usulda (velocity-Verlet) integrallanadi."],
    ins: [
      "Markaziy massa va boshlangʻich masofani oʻzgartirmang. Uchirish tezligini (aylana tezligining karralisi sifatida) oʻzgartiring.",
      "Trayektoriya shakli va tezlik uning boʻylab qanday oʻzgarishi.",
      "Uchiring, soʻng yozib oling. Kamida uch xil uchirish tezligidan foydalaning — 1.00, 1.20 va 1.45 ni sinab koʻring.",
      "Har bir uchirish tezligi uchun ekssentrisitet va davr.",
      "Qaysi uchirish tezliklari aylana, ellips yoki chiqib ketishni beradi.",
    ],
    hyp: {
      p: "Yoʻldosh yon tomonga aynan √(GM/r) tezlikda uchirildi. Sizningcha, trayektoriya qanday shaklda boʻladi?",
      o: ["Aylana", "Uzun, ingichka ellips", "Sayyoradan uzoqlashuvchi toʻgʻri chiziq", "Sayyoraga tushuvchi spiral"],
      e: "Bu tezlikda tortishish radiusi r boʻlgan aylana uchun zarur mv²/r markazga intilma kuchni aynan taʼminlaydi.",
    },
    con: {
      p: "Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?",
      o: ["Aynan aylana tezligi aylanani beradi; boshqa bogʻlangan tezliklar ellips beradi; aylana tezligining √2 baravari va undan kattasi chiqib ketadi", "Har qanday uchirish tezligi aylana orbita beradi", "Tezroq uchirish har doim kichikroq orbita beradi", "Orbita shaklini yoʻldosh massasi belgilaydi"],
      e: "Shakl faqat uchirish shartlari va GM ga bogʻliq. Aylana — ellipslar orasidagi bitta xususiy hol; chiqib ketish orbital energiya nolga yetganda boshlanadi.",
    },
    q: {
      'lab-orbit-s1': { p: "Bir xil balandlikdagi 100 kg li yoʻldosh va 400 tonnali kosmik stansiyaga bir xil orbital tezlik kerak.", e: "v = √(GM/r) da faqat markaziy massa va radius qatnashadi. Orbitadagi jism massasi qisqarib ketadi.", h: "Formulada qaysi massa qatnashadi?" },
      'lab-orbit-s2': { p: "Elliptik orbitada yoʻldosh qayerda eng tez harakatlanadi?", o: ["Sayyoraga eng yaqin nuqtasida", "Eng uzoq nuqtasida", "Tezligi hamma joyda bir xil", "Ikkalasining oʻrtasida"], e: "Sayyoraga tomon tushish potensial energiyani kinetik energiyaga aylantiradi, shuning uchun yoʻldosh eng yaqin nuqtada eng tez boʻladi (Keplerning ikkinchi qonuni).", h: "Ellips boʻylab tezlik strelkasini kuzating." },
    },
    tryThis: ["0.8 × v_aylana tezlikda uchiring: eng yaqin kelish nuqtasi qayerda?", "Hali ham chiqib ketadigan eng sekin uchirishni toping.", "Markaziy massani ikki marta oshiring: aylana tezligi qanday oʻzgaradi?"],
  },
};
