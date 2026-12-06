import type { LessonPack, QPack } from '../pack';

/** Uzbek text of v4 mechanics lessons 21, 23–26. */
export const v4MechanicsA: Record<string, LessonPack> = {
  'm-position': {
    c: [
      ['Boshlangʻich nuqta va yoʻnalish', '**Koordinatani** aytish uchun **sanoq nuqtasi** (koordinata boshi, x = 0) va **musbat yoʻnalish** kerak. Maktab koordinata boshi va sharq musbat boʻlsa, maktabdan 300 m sharqdagi doʻkon **x = +300 m** da; 200 m gʻarbdagi bekat esa **x = −200 m** da.'],
      ['Sanoq sistemalari', '**Sanoq sistemasi** — oʻlchashda ishlatiladigan koordinata boshi, yoʻnalishlar va soat. Harakatlanayotgan poyezdda oʻtirgan yoʻlovchi poyezd sistemasida **tinch turadi**, yer sistemasida esa 30 m/s tezlikda harakatlanadi. Ikkalasi ham xato emas: qaysi sistemadan foydalanayotganingizni aytishingiz kerak.'],
      ['Koordinataning oʻzgarishi', 'Jism harakatlanganda uning yangi koordinatasi eski koordinatasi bilan oʻzgarish yigʻindisiga teng: **x = x₀ + Δx**. x = −200 m dan +500 m ga siljish sizni x = +300 m ga olib boradi. Ishoralar yoʻnalishni oʻz-oʻzidan hisobga oladi.'],
    ],
    f: [{ n: 'Oʻzgarishdan keyingi yangi koordinata', v: ['yangi koordinata', 'boshlangʻich koordinata', 'koordinata oʻzgarishi (ishorali)'], note: 'Koordinatalar va oʻzgarishlar bir xil koordinata boshidan, bir xil musbat yoʻnalish bilan oʻlchanadi.' }],
    cap: 'Yoʻl boʻylab yuring. Koordinatalar boshlangʻich nuqtadan oʻlchanadi, toʻgʻri strelka esa koordinata oʻzgarishini koʻrsatadi.',
    w: { t: 'Koʻcha boʻylab sayr', s: ['Koordinata boshi: maktab; sharq musbat', 'Bekatdan boshlaysiz: x₀ = −200 m', 'Sharqqa 500 m yurasiz: Δx = +500 m', 'x = −200 + 500 = +300 m: siz doʻkondasiz'] },
    obj: ['Koordinatani boshlangʻich nuqta va ishora bilan tasvirlash', 'Sanoq sistemasi nima ekanini tushuntirish', 'Boshlangʻich koordinata va oʻzgarishdan yangi koordinatani topish'],
    rw: 'GPS joylashuvingizni Yerga bogʻlangan sanoq sistemasida beradi; dispetcherlar ham samolyotlarni aeroportga nisbatan kuzatadi.',
    r: ['Koordinata uchun boshlangʻich nuqta va musbat yoʻnalish kerak.', 'Sanoq sistemasi — harakatni nimaga nisbatan oʻlchayotganingiz.', 'x = x₀ + Δx, ishoralar bilan.'],
    q: {
      'm-position-q0': { p: 'Avval bashorat qiling: harakatlanayotgan poyezdda oʻrindiqda qimirlamay oʻtiribsiz. Siz harakatlanyapsizmi?', o: ['Ha — bekat platformasiga nisbatan harakatlanaman', 'Yoʻq — oʻrindiqqa nisbatan tinch turaman', 'Ikkalasi ham: vaziyatimni nima bilan solishtirishimga bogʻliq'], e: 'Harakat har doim biror narsaga nisbatan. Siz oʻrindiqqa nisbatan tinch, platformaga nisbatan esa harakatdasiz — bu darsda bu tanlov sanoq sistemasi deyiladi.', h: 'Nimaga nisbatan?' },
      'm-position-q1': { p: 'Kutubxona koordinata boshi va shimol musbat boʻlsa, kafe kutubxonadan 150 m janubda. Uning koordinatasi qanday?', o: ['−150 m', '+150 m', '0 m', '−300 m'], of: ['', 'Keling, yoʻnalishni tekshiramiz. Shimol — musbat. Qaysi ishora kafe kutubxonadan janubda ekanini bildiradi?', 'Nol kafeni kutubxonaning oʻzida joylashtirardi. U kutubxonadan qancha uzoqlikda va qaysi tomonda?', 'Kafe kutubxonadan 300 m emas, 150 m uzoqlikda. Koordinata boshi — kutubxonadan oʻlchang.'], e: 'Janub manfiy yoʻnalish, demak kafe x = −150 m da.', h: 'Qaysi yoʻnalish musbat deb tanlangan?' },
      'm-position-q2': { p: 'Yuguruvchi x = −40 m dan boshlab yoʻlakda +120 m siljiydi. Uning yangi koordinatasi qanday?', e: 'Boshlangʻich koordinataga oʻzgarishni qoʻshish +80 m beradi: koordinata boshining musbat tomonida 80 m.', h: 'Ishorali oʻzgarishni boshlangʻich koordinataga qoʻshing.', s: ['x = x₀ + Δx', 'x = −40 m + 120 m', 'x = +80 m'] },
      'm-position-q3': { p: 'Harakatlanayotgan poyezdda uxlab yotgan yoʻlovchi poyezd sanoq sistemasida tinch turadi.', e: 'Poyezdga nisbatan yoʻlovchi harakatlanmaydi. Yerga nisbatan esa u poyezd bilan birga harakatlanadi. Harakat har doim biror sistemada tasvirlanadi.', h: 'Yoʻlovchi nimaga nisbatan harakatlanmoqda?' },
      'm-position-q4': { p: 'Ikki oʻquvchi bitta toʻpni tasvirlaydi. Biri u x = 3 m da desa, ikkinchisi x = −2 m da deydi. Qanday qilib ikkalasi ham haq boʻlishi mumkin?', o: ['Ular turli koordinata boshi yoki yoʻnalishlarni tanlagan', 'Ulardan biri notoʻgʻri oʻlchagan boʻlishi kerak', 'Koordinatalar tasodifiy', 'Toʻp ikki joyda turibdi'], e: 'Koordinata faqat tanlangan boshlangʻich nuqta va yoʻnalishga nisbatan maʼnoga ega. Turli tanlovlar bir joy uchun turli sonlarni beradi.', h: 'Har biri uchun x = 0 qayerda?' },
      'm-position-q5': { p: 'Lift qavat balandligi x₀ = 12 m dan (yuqori musbat) boshlab 9 m pastga tushadi.', sen: 'Yangi balandlik x = ___ m', e: 'Pastga harakat manfiy oʻzgarish: x = 12 + (−9) = 3 m.', h: 'Past — manfiy yoʻnalish.' },
    },
  },
  'm-speed': {
    c: [
      ['Tezlik — oʻzgarish surʼati', '**Tezlik kattaligi** — vaqt birligida bosib oʻtilgan yoʻl: **v = d / t**. 30 s da 150 m yurgan velosipedchining tezligi 5 m/s. Tezlik kattaligi **skalyar**: uning kattaligi bor, yoʻnalishi yoʻq va u hech qachon manfiy emas.'],
      ['Birliklar', 'SI birligi — **m/s**. Yoʻl tezliklari **km/h** da beriladi: 1 km/h = 1000 m / 3600 s, shuning uchun km/h dan m/s ga oʻtish uchun **3.6 ga boʻling**, m/s dan km/h ga oʻtish uchun **3.6 ga koʻpaytiring**. 90 km/h — bu 25 m/s.'],
      ['Oniy tezlik', 'Spidometr **oniy tezlikni** koʻrsatadi: juda qisqa vaqt ichida oʻlchangan bir lahzadagi tezlik. U butun safar boʻyicha oʻrtacha tezlikdan juda farq qilishi mumkin.'],
    ],
    f: [{ n: 'Tezlik kattaligi', v: ['tezlik kattaligi', 'bosib oʻtilgan yoʻl', 'sarflangan vaqt'], note: 't vaqt davomidagi tezlikni beradi. Tezlik oʻzgarsa, natija shu vaqt boʻyicha oʻrtacha qiymat boʻladi.' }],
    cap: 'Tezlikni oʻzgartirib, koordinata–vaqt chizigʻini kuzating. Tikroq chiziq kattaroq tezlikni bildiradi.',
    w: { t: 'Avtomagistral tezligi m/s da', s: ['Tezlik: 108 km/h', 'm/s ga oʻtish uchun 3.6 ga boʻling', '108 / 3.6 = 30', 'v = 30 m/s'] },
    obj: ['Yoʻl va vaqtdan tezlikni hisoblash', 'm/s va km/h orasida oʻtkazish', 'Oniy tezlikni vaqt oraligʻidagi tezlikdan farqlash'],
    rw: 'Baʼzi yoʻllardagi tezlik kameralari faqat oniy tezlikni emas, kilometrlab uzoqlikdagi ikki kamera orasidagi oʻrtacha tezlikni oʻlchaydi.',
    r: ['Tezlik kattaligi = yoʻl ÷ vaqt, skalyar.', 'km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h.', 'Oniy tezlik — bir lahzadagi tezlik.'],
    q: {
      'm-speed-q1': { p: 'Velosipedchi 30 s da 150 m yuradi. Tezlik qancha?', e: 'Yoʻlni vaqtga boʻlish: 150 / 30 = 5 m/s.', h: 'Yoʻlni vaqtga boʻling.', s: ['v = d / t', 'v = 150 m / 30 s', 'v = 5 m/s'] },
      'm-speed-q2': { p: 'Mashina 72 km/h tezlikda harakatlanmoqda.', sen: 'Tezlik = ___ m/s', e: '3.6 ga boʻling: 72 / 3.6 = 20 m/s.', h: 'km/h dan m/s ga oʻtish uchun 3.6 ga boʻling.', m: '259 m/s 3.6 ga boʻlish oʻrniga koʻpaytirishdan chiqadi.' },
      'm-speed-q3': { p: 'Jism orqaga harakatlanganda tezlik kattaligi manfiy boʻlishi mumkin.', e: 'Tezlik kattaligining yoʻnalishi yoʻq, shuning uchun u hech qachon manfiy boʻlmaydi. Yoʻnalish (va ishora) tezlik vektoriga tegishli.', h: 'Tezlik kattaligi skalyarmi yoki vektormi?' },
      'm-speed-q4': { p: '1.5 m/s tezlikda 1.2 km yurish qancha vaqt oladi?', o: ['800 s', '1.8 s', '0.8 s', '1800 s'], e: 't = d / v = 1200 m / 1.5 m/s = 800 s, 13 daqiqadan biroz koʻproq.', h: 'km ni m ga oʻtkazib, t = d / v dan foydalaning.', m: '0.8 s kilometrni metrga oʻtkazishni unutishdan chiqadi.' },
      'm-speed-q5': { p: 'Mashina spidometri 50 km/h ni koʻrsatmoqda. U nimani koʻrsatmoqda?', o: ['Oniy tezlikni', 'Butun safar boʻyicha oʻrtacha tezlikni', 'Tezlik vektorini', 'Bosib oʻtilgan yoʻlni'], e: 'Spidometr tezlikni juda qisqa lahzada oʻlchaydi: oniy tezlik. U yoʻnalishni koʻrsatmaydi.', h: 'Koʻrsatish lahzadan lahzaga oʻzgaradimi?' },
    },
  },
  'm-avg-speed': {
    c: [
      ['Butun safar', '**Oʻrtacha tezlik** = **umumiy yoʻl ÷ umumiy vaqt**. Safarning har bir qismi, toʻxtashlar ham hisobga olinadi: 30 daqiqalik tanaffus bilan 1.5 h davom etgan 60 km lik safarning oʻrtacha tezligi 40 km/h.'],
      ['Tezliklarning oʻrtachasi emas', '60 km ni 60 km/h da (1 h), soʻng 60 km ni 30 km/h da (2 h) yurish **3 h da 120 km = 40 km/h** beradi, 45 km/h emas. Sekinroq tezlikda koʻproq vaqt oʻtkazasiz, shuning uchun u koʻproq hisobga olinadi.'],
      ['U nimani yashiradi', 'Oʻrtacha tezlik tezlik qanday oʻzgarganini aytmaydi. Ikki yuguruvchi poyga boʻyicha bir xil oʻrtacha tezlikka ega boʻlishi mumkin, garchi biri oxirida tezlashgan, ikkinchisi esa bir maromda yugurgan boʻlsa ham.'],
    ],
    f: [{ n: 'Oʻrtacha tezlik', v: ['oʻrtacha tezlik', 'bosib oʻtilgan butun yoʻl', 'toʻxtashlar bilan birga sarflangan butun vaqt'], note: 'Avval yoʻllar va vaqtlarni qoʻshing, soʻng bir marta boʻling. Alohida qismlarning tezliklarini oʻrtachalamang.' }],
    cap: 'Yoʻl boʻylab yuring. Oʻrtacha tezlik uchun yoʻl uzunligi ishlatiladi.',
    w: { t: 'Turli tezlikdagi ikki yarim', s: ['Birinchi 60 km 60 km/h da: t₁ = 1 h', 'Keyingi 60 km 30 km/h da: t₂ = 2 h', 'Jami: 3 h da 120 km', 'v_avg = 120 / 3 = 40 km/h'] },
    obj: ['Bir necha qismli safar uchun oʻrtacha tezlikni hisoblash', 'Oʻrtacha tezlik nima uchun tezliklar oʻrtachasi emasligini tushuntirish', 'Toʻxtashlarni umumiy vaqtga kiritish'],
    rw: 'Poyezd jadvali har bir bekatni oʻz ichiga olgan yoʻl vaqtini beradi, shuning uchun oʻrtacha tezlik poyezdning odatiy yurish tezligidan past.',
    r: ['Oʻrtacha tezlik = umumiy yoʻl ÷ umumiy vaqt.', 'Toʻxtashlar vaqt qoʻshadi, yoʻl emas.', 'Hech qachon qismlarning tezliklarini shunchaki oʻrtachalamang.'],
    q: {
      'm-avg-speed-q1': { p: 'Avtobus 0.5 h da 30 km yuradi, 0.25 h toʻxtaydi, soʻng 0.25 h da 15 km yuradi. Uning oʻrtacha tezligi qancha?', e: 'Toʻxtash vaqt qoʻshadi, yoʻl emas, shuning uchun oʻrtachani pasaytiradi: 1 h da 45 km — 45 km/h.', h: 'Toʻxtashni umumiy vaqtga kiriting.', s: ['Umumiy yoʻl = 30 + 15 = 45 km', 'Umumiy vaqt = 0.5 + 0.25 + 0.25 = 1.0 h', 'v_avg = 45 / 1.0 = 45 km/h'] },
      'm-avg-speed-q2': { p: 'Mashina 60 km ni 60 km/h da, soʻng 60 km ni 30 km/h da yuradi. Uning oʻrtacha tezligi qancha?', o: ['40 km/h', '45 km/h', '50 km/h', '90 km/h'], e: 'Vaqtlar: 1 h va 2 h. 120 km / 3 h = 40 km/h. Sekinroq qism uzoqroq davom etadi, shuning uchun oʻrtachani pasaytiradi.', h: 'Avval har bir qism vaqtini toping.', m: '45 km/h — 60 va 30 ning oʻrtachasi, u har bir tezlik qancha davom etganini hisobga olmaydi.' },
      'm-avg-speed-q3': { p: 'Poyga boʻyicha oʻrtacha tezligi bir xil boʻlgan ikki yuguruvchi butun yoʻl davomida yonma-yon yugurgan boʻlishi kerak.', e: 'Bir xil oʻrtacha faqat bir xil umumiy yoʻl bir xil umumiy vaqtda bosilganini bildiradi. Yoʻl davomida ularning tezliklari juda farq qilishi mumkin.', h: 'Oʻrtacha qiymat nimani yashiradi?' },
      'm-avg-speed-q4': { p: 'Oʻquvchi maktabga 1.2 km ni 15 daqiqada piyoda boradi.', sen: 'Oʻrtacha tezlik = ___ km/h', e: '15 daqiqa = 0.25 h, va 1.2 km / 0.25 h = 4.8 km/h.', h: '15 daqiqani soatga oʻtkazing.' },
      'm-avg-speed-q5': { p: 'Velosipedchi 6 km ni 20 daqiqada, soʻng 6 km ni 10 daqiqada yuradi. Oʻrtacha tezlik qancha?', o: ['24 km/h', '27 km/h', '18 km/h', '36 km/h'], e: '30 daqiqada 12 km = 0.5 h da 12 km = 24 km/h.', h: 'Yoʻllarni va vaqtlarni qoʻshib, boʻling.' },
    },
  },
  'm-velocity-dir': {
    c: [
      ['Tezlik — vektor', '**Tezlik** — **koordinataning** oʻzgarish surʼati: koʻchish ÷ vaqt. Uning kattaligi **va** yoʻnalishi bor: shimolga 12 m/s yoki sharq musbat boʻlgan yoʻlakda −3 m/s.'],
      ['Oʻrtacha tezlik vektori', '**Oʻrtacha tezlik** = **Δx / Δt**, koʻchishning vaqtga nisbati. 100 s da 200 m borib, 200 m qaytgan yuguruvchining oʻrtacha tezlik kattaligi 4 m/s, lekin oʻrtacha tezlik vektori **0 m/s**, chunki koʻchish nolga teng.'],
      ['Ishora — yoʻnalish', 'Chiziq boʻylab manfiy tezlik manfiy yoʻnalishdagi harakatni bildiradi. v = −15 m/s li mashina "manfiy" tomonga 15 m/s da harakatlanmoqda; u +10 m/s li mashinadan sekinroq emas.'],
    ],
    f: [{ n: 'Oʻrtacha tezlik', v: ['oʻrtacha tezlik', 'koʻchish (ishorali)', 'vaqt oraligʻi'], note: 'Yoʻl emas, koʻchish ishlatiladi. Chiziq boʻylab v ning ishorasi yoʻnalishni beradi.' }],
    cap: 'Qaytib keladigan yoʻl boʻylab yuring. Koʻchish — demak oʻrtacha tezlik ham — nol boʻlishi mumkin.',
    w: { t: 'Suzuvchining ikki uzunligi', s: ['Hovuz uzunligi 50 m; borib-kelish 80 s da', 'Yoʻl = 100 m, demak oʻrtacha tezlik kattaligi = 100 / 80 = 1.25 m/s', 'Koʻchish = 0 m (boshlangʻich nuqtaga qaytdi)', 'Oʻrtacha tezlik = 0 / 80 = 0 m/s'] },
    obj: ['Tezlikni vaqt birligidagi koʻchish sifatida taʼriflash', 'Oʻrtacha tezlikni ishorasi bilan hisoblash', 'Oʻrtacha tezlik kattaligi va oʻrtacha tezlik vektori qanday farq qilishini tushuntirish'],
    rw: 'Havo harakati dispetcherlariga har bir samolyotning faqat tezlik kattaligi emas, tezlik vektori kerak: bir xil tezlikdagi ikki samolyot faqat yoʻnalishlari ularni uzoqlashtirsa xavfsiz.',
    r: ['Tezlik = koʻchish ÷ vaqt, vektor.', 'Oʻrtacha tezlik kattaligi nol boʻlmasa ham oʻrtacha tezlik vektori nol boʻlishi mumkin.', 'Tezlik ishorasi — uning yoʻnalishi, kattaligi emas.'],
    q: {
      'm-velocity-dir-q1': { p: 'Mashina 4.0 s da x = 100 m dan x = 40 m ga koʻchadi. Uning oʻrtacha tezligi qancha?', e: 'Mashina 4 s da manfiy yoʻnalishda 60 m koʻchdi: −15 m/s.', h: 'Koʻchish — oxirgi koordinatadan boshlangʻich koordinataning ayirmasi.', m: '+15 m/s yoʻnalishni yoʻqotadi: mashina kichikroq x tomonga harakatlangan.', s: ['Δx = 40 − 100 = −60 m', 'v = Δx / Δt = −60 / 4.0', 'v = −15 m/s'] },
      'm-velocity-dir-q2': { p: 'Yuguruvchi 100 s da 200 m borib, 200 m qaytadi. Oʻrtacha tezlik kattaligi va oʻrtacha tezlik vektori qancha?', o: ['4 m/s va 0 m/s', '4 m/s va 4 m/s', '2 m/s va 0 m/s', '0 m/s va 4 m/s'], e: 'Oʻrtacha tezlik kattaligi 400 m yoʻldan foydalanadi: 4 m/s. Oʻrtacha tezlik vektori nol koʻchishdan foydalanadi: 0 m/s.', h: 'Qaysi biri yoʻldan, qaysi biri koʻchishdan foydalanadi?' },
      'm-velocity-dir-q3': { p: '−20 m/s tezlik +10 m/s tezlikdan sekinroq.', e: 'Ishora — bu yoʻnalish. −20 m/s — manfiy yoʻnalishdagi 20 m/s tezlik, bu 10 m/s dan tezroq.', h: 'Ishoralarga qaramay, tezlik kattaliklarini solishtiring.' },
      'm-velocity-dir-q4': { p: 'Har bir tavsifni mos kattalikka moslang.', pairs: [['12 m/s', 'Tezlik kattaligi'], ['Sharqqa 12 m/s', 'Tezlik vektori'], ['Egri-bugri yoʻl boʻylab 300 m', 'Yoʻl'], ['Boshlangʻich nuqtadan 200 m shimolda', 'Koʻchish']], e: 'Tezlik kattaligi va yoʻlning faqat kattaligi bor; tezlik vektori va koʻchishning yoʻnalishi ham bor.', h: 'Qaysilarida yoʻnalish bor?' },
      'm-velocity-dir-q5': { p: 'Lift 8.0 s da 30 m balandlikdan 6 m balandlikka tushadi (yuqori musbat).', sen: 'Oʻrtacha tezlik = ___ m/s', e: 'Δx = 6 − 30 = −24 m, va −24 / 8.0 = −3 m/s: pastga 3 m/s.', h: 'Lift pastga tushdi, demak manfiy javob kuting.' },
    },
  },
  'm-relative': {
    c: [
      ['Kuzatuvchiga nisbatan tezlik', 'A ning B ga **nisbatan** tezligi — B koʻrgan A ning harakati: **v_AB = v_A − v_B**, bunda ikkala tezlik bir xil sistemada (odatda yerga nisbatan) va ishoralar bilan oʻlchanadi.'],
      ['Bir yoʻnalishda', '+30 m/s dagi mashina +25 m/s dagi yuk mashinasini quvib oʻtadi. Yuk mashinasiga nisbatan mashina 30 − 25 = **+5 m/s** da harakatlanadi: sekin oʻtib boradi. 20 m li yuk mashinasidan oʻtishga 20 / 5 = 4 s kerak.'],
      ['Qarama-qarshi yoʻnalishlarda', '+20 m/s va −20 m/s dagi mashinalar bir-biriga yaqinlashadi. Birinchisining ikkinchisiga nisbatan tezligi 20 − (−20) = **+40 m/s**: ular orasidagi masofa 40 m/s da qisqaradi — shuning uchun peshonama-peshona toʻqnashuvlar juda dahshatli.'],
    ],
    f: [{ n: 'Chiziq boʻylab nisbiy tezlik', v: ['A ning B ga nisbatan tezligi', 'A ning tezligi (yer sistemasida)', 'B ning tezligi (yer sistemasida)'], note: 'Yorugʻlik tezligidan ancha kichik tezliklar uchun, ikkala tezlik bir xil sistemada va bir xil musbat yoʻnalish bilan oʻlchanganda toʻgʻri.' }],
    cap: 'A ni 0° ga, B ni 180° ga qoʻying: B ning teskari tezligini qoʻshish uni ayirish bilan bir xil.',
    w: { t: 'Yuk mashinasini quvib oʻtish', s: ['Mashina: +30 m/s; yuk mashinasi: +25 m/s', 'Mashina yuk mashinasiga nisbatan: 30 − 25 = +5 m/s', 'Mashina 20 m (yuk mashinasi uzunligi) yutishi kerak', 't = 20 m / 5 m/s = 4 s'] },
    obj: ['Bir jismning boshqasiga nisbatan tezligini hisoblash', 'Bir va qarama-qarshi yoʻnalishda harakatlanayotgan jismlar bilan ishlash', 'Quvib oʻtish va uchrashish vaqtlarini nisbiy tezlik bilan topish'],
    rw: 'Havoda yonilgʻi quyish samolyot-tanker va qiruvchi bir xil tezlikda uchgani uchun mumkin: ular bir-biriga nisbatan deyarli tinch turadi.',
    r: ['v_AB = v_A − v_B, bir xil sistemada oʻlchanadi.', 'Bir yoʻnalishda tezliklar ayiriladi; qarama-qarshida yaqinlashish tezliklari qoʻshiladi.', 'Nisbiy tezlik quvib oʻtish va uchrashish vaqtlarini belgilaydi.'],
    q: {
      'm-relative-q1': { p: 'Poyezd +25 m/s da harakatlanmoqda. Yoʻlovchi poyezdga nisbatan +1.5 m/s da old tomonga yuradi. Yoʻlovchining yerga nisbatan tezligi qancha?', e: 'Oldinga yurish poyezd tezligiga qoʻshiladi: yerga nisbatan 26.5 m/s.', h: 'Yoʻlovchining poyezdga nisbatan tezligini poyezd tezligiga qoʻshing.', s: ['Yerga nisbatan tezlik = poyezdga nisbatan tezlik + poyezd tezligi', '= 1.5 + 25', '= +26.5 m/s'] },
      'm-relative-q2': { p: 'Ikki mashina bir-biriga qarab, har biri yoʻlga nisbatan 20 m/s da harakatlanmoqda. Ular orasidagi masofa qanchalik tez qisqaradi?', o: ['40 m/s', '20 m/s', '0 m/s', '10 m/s'], e: 'v_AB = 20 − (−20) = 40 m/s. Har soniyada masofa 40 m ga qisqaradi.', h: 'Ikkinchi mashinaga manfiy tezlik bering.' },
      'm-relative-q3': { p: '30 m/s dagi mashina 25 m/s dagi yuk mashinasini (bir yoʻnalishda) quvib oʻtadi. Oʻtish uchun u 20 m yutishi kerak.', sen: 'Oʻtish vaqti = ___ s', e: 'Nisbiy tezlik 5 m/s, va 20 m / 5 m/s = 4 s.', h: 'Mashinaning oʻz tezligini emas, nisbiy tezlikni ishlating.' },
      'm-relative-q4': { p: 'Bir xil tezlikda yonma-yon yugurayotgan ikki yuguruvchi bir-biriga nisbatan tinch turadi.', e: 'v_AB = v − v = 0. Ikkalasi ham yerga nisbatan harakatlansa-da, har biri ikkinchisini tinch turgan holda koʻradi.', h: 'Teng tezliklarni ayiring.' },
      'm-relative-q5': { p: 'Qayiq suvga nisbatan +6 m/s da harakatlanadi, daryo esa −2 m/s da oqadi. Qayiqning qirgʻoqqa nisbatan tezligi qancha?', o: ['+4 m/s', '+8 m/s', '−4 m/s', '+3 m/s'], e: 'Qirgʻoqqa nisbatan tezlik = suvga nisbatan tezlik + suv tezligi = 6 + (−2) = +4 m/s.', h: 'Suv tezligini qayiqning suvga nisbatan tezligiga qoʻshing.' },
    },
  },
};

export const v4MechanicsAQuestions: Record<string, QPack> = {
  'ch-m5-spot': { p: 'Velosipedchi 10 km ni 20 km/h da, soʻng 10 km ni 10 km/h da yuradi. Oʻquvchi oʻrtacha tezlikni topadi. Qaysi qator notoʻgʻri?', lines: ['1-qism vaqti: 10 / 20 = 0.5 h', '2-qism vaqti: 10 / 10 = 1.0 h', 'Oʻrtacha tezlik = (20 + 10) / 2 = 15 km/h', 'Demak oʻrtacha tezlik 15 km/h'], e: 'Oʻrtacha tezlik — umumiy yoʻlning umumiy vaqtga nisbati: 20 km / 1.5 h ≈ 13.3 km/h. Ikki tezlikni oʻrtachalash sekinroq qism ikki barobar uzoq davom etganini hisobga olmaydi.', h: 'Oʻquvchi vaqtlarni topdi — lekin ulardan foydalanmadi.' },
};
