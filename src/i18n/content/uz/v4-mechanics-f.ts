import type { LessonPack, QPack } from '../pack';

/** Uzbek text of v4 mechanics lessons 66, 68–71, 73, 75. */
export const v4MechanicsF: Record<string, LessonPack> = {
  'm-impulse': {
    c: [
      ['Vaqt davomida taʼsir etuvchi kuch', 'Kuch **impulsi** — kuchning u taʼsir qilgan vaqtga koʻpaytmasi: **J = F Δt**, **N·s** da oʻlchanadi. Nyutonning ikkinchi qonunini **F Δt = Δp** koʻrinishida yozish mumkin: kuch impulsi jism impulsining oʻzgarishiga teng.'],
      ['Bir xil oʻzgarish, turli kuch', 'Impulsni maʼlum miqdorga oʻzgartirish uchun qisqa vaqt katta kuch yoki uzoq vaqt kichik kuch ishlatish mumkin. Xavfsizlik yostiqlari, deformatsiyalanuvchi zonalar va qoʻnishda tizzalarni bukish **Δt ni oshiradi**, bu esa **F ni kamaytiradi**.'],
      ['Tepish va zarbalar', 'Tinch holatdan 20 m/s gacha tepilgan 0.40 kg li toʻp 8.0 kg·m/s impuls oladi. Oyoq unga 0.010 s tegib tursa, oʻrtacha kuch 8.0 / 0.010 = **800 N**.'],
    ],
    f: [{ n: 'Kuch impulsi va impuls', v: ['kuch impulsi', 'oʻrtacha natijaviy kuch', 'kuch taʼsir qilgan vaqt', 'impuls oʻzgarishi'], note: 'F — Δt davomidagi oʻrtacha natijaviy kuch; 1 N·s = 1 kg·m/s.' }],
    cap: 'Toʻqnashuv paytida har bir aravacha kuch impulsi oladi; uning impulsi aynan shu miqdorga oʻzgaradi.',
    w: { t: 'Futbol toʻpini tepish', s: ['m = 0.40 kg, u = 0, v = 20 m/s, tegish vaqti 0.010 s', 'Δp = 0.40 × 20 − 0 = 8.0 kg·m/s', 'F = Δp / Δt = 8.0 / 0.010', 'Oʻrtacha F = 800 N'] },
    obj: ['Kuch impulsini hisoblash va J = Δp dan foydalanish', 'Impuls oʻzgarishidan oʻrtacha kuchni topish', 'Xavfsizlik vositalari kuchlarni qanday kamaytirishini tushuntirish'],
    rw: 'Gimnastikachi qalin matga qoʻnadi, chunki u toʻxtash vaqtini choʻzadi va oyoqlariga taʼsir etuvchi kuch bir necha marta kichik boʻladi.',
    r: ['Kuch impulsi J = F Δt, N·s da.', 'F Δt = Δp.', 'Uzoqroq taʼsir vaqti → bir xil Δp uchun kichikroq kuch.'],
    q: {
      'm-impulse-q1': { p: '0.40 kg li toʻp tinch holatdan 20 m/s gacha tepildi. Oyoq unga 0.010 s tegib turdi. Oʻrtacha kuch qancha?', e: 'Toʻpga 8.0 kg·m/s impuls berish uchun juda qisqa vaqt katta kuch taʼsir qiladi.', h: 'Avval Δp ni toping, soʻng tegish vaqtiga boʻling.', s: ['Δp = m v − m u = 0.40 × 20 = 8.0 kg·m/s', 'F = Δp / Δt', 'F = 8.0 / 0.010 = 800 N'] },
      'm-impulse-q2': { p: 'Xavfsizlik yostigʻi avariyada jarohatlarni nima uchun kamaytiradi?', o: ['U toʻxtash vaqtini oshiradi, shuning uchun bir xil impuls oʻzgarishida kuch kichikroq boʻladi', 'U yoʻlovchining impuls oʻzgarishini kamaytiradi', 'U yoʻlovchining massasini oshiradi', 'U mashinani tezroq toʻxtatadi'], e: 'Yoʻlovchi har holda bir xil impulsni yoʻqotishi kerak. Uzoqroq Δt kichikroq F ni bildiradi.', h: 'F Δt = Δp, Δp esa belgilangan.', m: 'Impuls oʻzgarishi yostiq bilan ham, usiz ham bir xil; faqat vaqt oʻzgaradi.' },
      'm-impulse-q3': { p: 'Aravachaga 0.60 s davomida oʻzgarmas 50 N kuch taʼsir qiladi.', sen: 'Kuch impulsi = ___ N·s', e: 'J = F Δt = 50 × 0.60 = 30 N·s.', h: 'Kuchni vaqtga koʻpaytiring.' },
      'm-impulse-q4': { p: 'N·s va kg·m/s — bir xil birlik.', e: '1 N = 1 kg·m/s², demak 1 N·s = 1 kg·m/s.', h: 'Nyutonni asosiy birliklarda yozing.' },
      'm-impulse-q5': { p: '0.15 kg li toʻp devorga 10 m/s da urilib, toʻgʻri orqaga 10 m/s da qaytadi. Uning impuls oʻzgarishi kattaligi qancha?', o: ['3.0 kg·m/s', '0 kg·m/s', '1.5 kg·m/s', '15 kg·m/s'], e: 'Δp = 0.15 × (−10) − 0.15 × 10 = −3.0 kg·m/s. Yoʻnalishning teskariga oʻzgarishi oʻzgarishni ikki baravar oshiradi.', h: 'Qaytish tezligiga manfiy ishora bering.', m: '0 impuls vektor ekanini unutadi: yoʻnalish teskariga oʻzgardi.' },
    },
  },
  'm-conserve-momentum': {
    c: [
      ['Qonun', '**Yopiq sistemada** — natijaviy tashqi kuch boʻlmaganda — **umumiy impuls oʻzgarmaydi**. Jismlar bir-biriga nima qilmasin, birining yoʻqotgan impulsini boshqasi oladi.'],
      ['Nima uchun ishlaydi', 'Nyutonning uchinchi qonuniga koʻra ikki jismning bir-biriga taʼsir kuchlari teng va qarama-qarshi va bir xil vaqt davom etadi. Shuning uchun ularning kuch impulslari teng va qarama-qarshi, impuls oʻzgarishlari esa bir-birini yoʻqotadi.'],
      ['Portlashlar', 'Prujina bilan bir-biridan itarilgan tinch turgan ikki aravachaning boshlangʻich umumiy impulsi nol, shuning uchun keyin ularning impulslari teng va qarama-qarshi. 3 kg li aravacha 2 m/s da ketsa, 2 kg li aravacha teskari tomonga **3 m/s** da harakatlanadi.'],
    ],
    f: [{ n: 'Impulsning saqlanishi', v: ['massalar', 'oldingi tezliklar (ishorali)', 'keyingi tezliklar (ishorali)'], note: 'Faqat natijaviy tashqi kuch boʻlmagan yopiq sistema uchun. Tezliklar yoʻnalish uchun ishoraga ega.' }],
    cap: 'Oldingi umumiy impuls keyingi umumiy impulsga teng — istalgan massa va tezliklar uchun sonlarni tekshiring.',
    w: { t: 'Bir-biridan itarilgan aravachalar', s: ['Oldin: ikkalasi tinch, umumiy impuls 0', 'Keyin: 3.0 kg × (+2.0 m/s) + 2.0 kg × v = 0', '6.0 + 2.0 v = 0', 'v = −3.0 m/s: 2.0 kg li aravacha teskari tomonga 3.0 m/s da harakatlanadi'] },
    obj: ['Impulsning saqlanish qonunini va u qachon qoʻllanishini aytish', 'Uni Nyutonning uchinchi qonuni bilan tushuntirish', 'Portlash masalalarini yechish'],
    rw: 'Miltiq otilganda orqaga tepadi: oʻqning oldinga impulsi miltiqning orqaga impulsi bilan muvozanatlanadi.',
    r: ['Natijaviy tashqi kuch yoʻq: umumiy impuls oʻzgarmas.', 'Bu Nyutonning uchinchi qonunidan kelib chiqadi.', 'Tinch holatdan portlash: impulslar teng va qarama-qarshi.'],
    q: {
      'm-conserve-momentum-q1': { p: 'Tinch turgan 3.0 kg va 2.0 kg li aravachalar bir-biridan itarildi. 3.0 kg li aravacha +2.0 m/s da harakatlanadi. 2.0 kg li aravachaning tezligi qanday?', e: 'Impulslar bir-birini yoʻqotishi kerak: har ikki tomonga 6.0 kg·m/s.', h: 'Keyingi umumiy impuls baribir nol boʻlishi kerak.', s: ['Oldingi umumiy impuls = 0', '3.0 × 2.0 + 2.0 × v = 0', 'v = −3.0 m/s'] },
      'm-conserve-momentum-q2': { p: 'Impuls qachon saqlanadi?', o: ['Sistemaga natijaviy tashqi kuch taʼsir qilmaganda', 'Faqat elastik toʻqnashuvlarda', 'Faqat jismlar yopishib qolganda', 'Faqat kinetik energiya saqlanganda'], e: 'Impuls yopiq sistemaning har bir toʻqnashuvi yoki portlashida saqlanadi; kinetik energiya — alohida masala.', h: 'Umumiy impulsni nima oʻzgartirishi mumkin?' },
      'm-conserve-momentum-q3': { p: '4.0 kg li miltiq 0.010 kg li oʻqni 400 m/s da otadi.', sen: 'Miltiqning orqaga tepish tezligi = ___ m/s', e: '0.010 × 400 = 4.0 kg·m/s, demak miltiq orqaga 4.0 / 4.0 = 1.0 m/s da harakatlanadi.', h: 'Ikki impuls kattaligi teng.' },
      'm-conserve-momentum-q4': { p: 'Toʻp Yerga qarab tushayotganda faqat toʻpning impulsi saqlanadi.', e: 'Tortishish toʻpga tashqi kuch, shuning uchun uning impulsi oʻsadi. Impuls toʻp va Yer birgalikda saqlanadi.', h: 'Yolgʻiz toʻp yopiq sistemami?' },
      'm-conserve-momentum-q5': { p: 'Kosmosda suzib yurgan astronavt ayol asbobni oʻzidan uloqtiradi. Unga nima boʻladi?', o: ['U teskari tomonga harakatlanadi', 'U joyida qoladi', 'U asbob bilan birga harakatlanadi', 'U aylanadi, lekin siljimaydi'], e: 'Umumiy impuls nol boʻlib qoladi, shuning uchun uning impulsi asbobnikiga teng va qarama-qarshi.', h: 'Boshida: umumiy impuls nol.' },
    },
  },
  'm-collisions-1d': {
    c: [
      ['Masalani tuzish', 'Musbat yoʻnalishni tanlang. Har bir massani uning **oldingi** va **keyingi** tezligi bilan ishoralar orqali yozing. Soʻng bitta nomaʼlumni topish uchun **oldingi umumiy impuls = keyingi umumiy impuls** dan foydalaning.'],
      ['Yopishib qolish', 'Jismlar yopishib qolsa, ular bitta oxirgi tezlikka ega: **v = (m₁u₁ + m₂u₂) / (m₁ + m₂)**. 10 m/s dagi 1500 kg li mashina turgan 1000 kg li mashinaga urilib, bamperlari ilashib qolsa, 15 000 / 2500 = **6.0 m/s** da harakatlanadi.'],
      ['Peshonama-peshona toʻqnashuvlar', 'Bir-biriga qarab harakatlanayotgan jismlar uchun tezliklardan biri manfiy. Impulslar teng va qarama-qarshi boʻlsa, umumiy impuls nol va yopishib qolgan jismlar **joyida toʻxtaydi**.'],
    ],
    f: [{ n: 'Yopishib qoladigan jismlar', v: ['umumiy oxirgi tezlik', 'massalar', 'oldingi tezliklar (ishorali)'], note: 'Yopiq sistemadagi mutlaq noelastik toʻqnashuv; impuls saqlanadi, kinetik energiya esa saqlanmaydi.' }],
    cap: 'Ikki aravacha toʻqnashib, yopishib qoladi. Massa va tezliklarni oʻzgartiring: oldingi umumiy impuls keyingisiga teng.',
    w: { t: 'Mashina turgan mashinaga urildi', s: ['m₁ = 1500 kg, u₁ = 10 m/s; m₂ = 1000 kg, u₂ = 0', 'Oldingi umumiy = 1500 × 10 = 15 000 kg·m/s', 'Keyin: (1500 + 1000) v = 15 000', 'Dastlabki yoʻnalishda v = 6.0 m/s'] },
    obj: ['Toʻqnashuvni ishorali tezliklar bilan tuzish', 'Jismlar yopishib qolganda oxirgi tezlikni topish', 'Peshonama-peshona toʻqnashuvlarni tahlil qilish'],
    rw: 'Avariya tergovchilari toʻqnashuvdan keyingi tezlikni topish uchun tormoz izlarini oʻlchaydi, soʻng impuls yordamida undan oldingi tezliklarni topadi.',
    r: ['Ishorali tezliklar; oldingi umumiy impuls = keyingisi.', 'Yopishib qolish: v = (m₁u₁ + m₂u₂) / (m₁ + m₂).', 'Teng va qarama-qarshi impulslar yopishsa: ular toʻxtaydi.'],
    q: {
      'm-collisions-1d-q1': { p: '10 m/s dagi 1500 kg li mashina turgan 1000 kg li mashinaga urilib, ular ilashib qoladi. Ular qanday tezlikda harakatlanadi?', e: 'Oʻsha impuls endi 2500 kg ga taqsimlanadi: 6.0 m/s.', h: 'Oldingi umumiy impuls = keyingisi.', s: ['Oldin: 1500 × 10 + 1000 × 0 = 15 000 kg·m/s', 'Keyin: 2500 × v = 15 000', 'v = 6.0 m/s'] },
      'm-collisions-1d-q2': { p: 'Ikki 2.0 kg li aravacha bir-biriga qarab har biri 3.0 m/s da harakatlanib, yopishib qoladi. Nima sodir boʻladi?', o: ['Ular toʻxtaydi', 'Ular 3.0 m/s da harakatlanadi', 'Ular 6.0 m/s da harakatlanadi', 'Ular 3.0 m/s da qaytib ketadi'], e: 'Umumiy impuls = 2.0 × 3.0 + 2.0 × (−3.0) = 0, demak yopishgan juftning tezligi nol.', h: 'Tezliklardan biri manfiy.' },
      'm-collisions-1d-q3': { p: '4.0 m/s dagi 0.50 kg li shar tinch turgan 1.5 kg li sharga uriladi. Keyin 0.50 kg li shar tinch turadi.', sen: '1.5 kg li sharning tezligi = ___ m/s', e: 'Oldin: 0.50 × 4.0 = 2.0 kg·m/s. Keyin: 1.5 v = 2.0, demak v ≈ 1.33 m/s.', h: 'Butun impuls 1.5 kg li sharga oʻtadi.' },
      'm-collisions-1d-q4': { p: 'Toʻqnashuvda jismlar ezilsa ham umumiy impuls saqlanadi.', e: 'Ezilish kinetik energiyani behuda sarflaydi, lekin tashqi kuch boʻlmasa impuls baribir saqlanadi.', h: 'Umumiy impulsni nima oʻzgartiradi?' },
      'm-collisions-1d-q5': { p: '+4.0 m/s dagi 3.0 kg li aravacha −2.0 m/s dagi 1.0 kg li aravachaga urilib, yopishib qoladi. Ularning tezligi qanday?', o: ['+2.5 m/s', '+3.5 m/s', '+1.0 m/s', '−2.5 m/s'], e: 'Umumiy = 12 − 2 = 10 kg·m/s, 4.0 kg ga taqsimlanadi: +2.5 m/s.', h: 'Ishoralardan foydalaning.' },
    },
  },
  'm-elastic': {
    c: [
      ['Elastik', '**Elastik** toʻqnashuvda **impuls ham, kinetik energiya ham** saqlanadi. Atomlar yoki juda qattiq poʻlat sharlar orasidagi toʻqnashuvlar elastikka yaqin. Teng massalar peshonama-peshona elastik toʻqnashganda **tezliklarini almashtiradi**.'],
      ['Noelastik', '**Noelastik** toʻqnashuvda impuls saqlanadi, lekin **kinetik energiyaning** bir qismi issiqlik, tovush va deformatsiyaga aylanadi. Jismlar yopishib qolsa, toʻqnashuv **mutlaq noelastik** boʻlib, mumkin boʻlgan eng koʻp kinetik energiyani yoʻqotadi.'],
      ['Tekshirish', 'Oldin va keyingi umumiy ½mv² ni solishtiring. 10 m/s dagi 1500 kg turgan 1000 kg li mashinaga urilib, yopishib qolgan avariya 75 000 J bilan boshlanib, ½ × 2500 × 6² = 45 000 J bilan tugaydi: **30 000 J** yoʻqoladi.'],
    ],
    f: [{ n: 'Elastik toʻqnashuv uchun kinetik energiya testi', v: ['massalar', 'oldingi tezliklar', 'keyingi tezliklar'], note: 'Faqat elastik toʻqnashuvlar uchun toʻgʻri. Impuls yopiq sistemaning barcha toʻqnashuvlarida saqlanadi.' }],
    cap: 'Bu aravachalar yopishib qoladi: impuls saqlanadi, lekin oldin va keyingi kinetik energiyani solishtiring.',
    w: { t: 'Avariya qancha energiyani behuda sarflaydi?', s: ['10 m/s dagi 1500 kg turgan 1000 kg li mashinaga uriladi; ular 6.0 m/s da yopishib harakatlanadi', 'Oldingi E_k = ½ × 1500 × 10² = 75 000 J', 'Keyingi E_k = ½ × 2500 × 6.0² = 45 000 J', '30 000 J issiqlik, tovush va egilgan metallga aylandi'] },
    obj: ['Elastik va noelastik toʻqnashuvlarni farqlash', 'Toʻqnashuvda yoʻqotilgan kinetik energiyani hisoblash', 'Teng massalarning elastik toʻqnashuvi natijasini bashorat qilish'],
    rw: 'Nyuton beshigi deyarli elastik toʻqnashuvlarni koʻrsatadi: bitta shar kiradi, bitta shar deyarli bir xil tezlikda chiqadi.',
    r: ['Elastik: impuls va kinetik energiya saqlanadi.', 'Noelastik: impuls saqlanadi, kinetik energiya yoʻqoladi.', 'Yopishib qolish = mutlaq noelastik.'],
    q: {
      'm-elastic-q1': { p: '10 m/s dagi 1500 kg li mashina turgan 1000 kg li mashinaga urilib, ular 6.0 m/s da yopishib harakatlanadi. Qancha kinetik energiya yoʻqoladi?', e: 'Kinetik energiyaning 40% i issiqlik, tovush va deformatsiyaga aylandi.', h: 'Oldin va keyingi ½mv² ni solishtiring.', s: ['Oldin: ½ × 1500 × 100 = 75 000 J', 'Keyin: ½ × 2500 × 36 = 45 000 J', 'Yoʻqolgan: 30 000 J'] },
      'm-elastic-q2': { p: 'Tashqi kuch boʻlmaganda ikki jismning har bir toʻqnashuvida qaysi kattalik saqlanadi?', o: ['Umumiy impuls', 'Umumiy kinetik energiya', 'Har bir jismning tezligi', 'Har bir jismning impulsi'], e: 'Yopiq sistemada impuls doim saqlanadi. Kinetik energiya faqat elastik toʻqnashuvlarda saqlanadi.', h: 'Qaysi qonunning bu yerda istisnosi yoʻq?' },
      'm-elastic-q3': { p: 'Harakatlanayotgan bilyard shari tinch turgan xuddi shunday sharga peshonama-peshona elastik uriladi. Birinchi shar toʻxtaydi, ikkinchisi esa birinchisining tezligi bilan harakatlanib ketadi.', e: 'Teng massalar elastik peshonama-peshona toʻqnashuvda tezliklarini almashtiradi: bu impulsni ham, kinetik energiyani ham saqlaydi.', h: 'Ikkala saqlanish qonunini tekshiring.' },
      'm-elastic-q4': { p: 'Ikki loy boʻlagi toʻqnashib, yopishib qoladi. Bu qanday toʻqnashuv?', o: ['Mutlaq noelastik', 'Elastik', 'Qisman elastik', 'Umuman toʻqnashuv emas'], e: 'Yopishib qolish mumkin boʻlgan eng koʻp kinetik energiyani yoʻqotadi: mutlaq noelastik.', h: 'Ular qaytib sakraydimi?' },
      'm-elastic-q5': { p: '3.0 m/s dagi 2.0 kg li shar tinch turgan 1.0 kg li sharga uriladi. Keyin: 2.0 kg li shar 1.0 m/s da, 1.0 kg li shar 4.0 m/s da.', sen: 'Keyingi umumiy kinetik energiya = ___ J', e: '½ × 2.0 × 1² + ½ × 1.0 × 4² = 1 + 8 = 9 J — oldingisi bilan bir xil (½ × 2.0 × 9 = 9 J), demak u elastik edi.', h: 'Ikkala shar uchun ½mv² ni qoʻshing.' },
    },
  },
  'm-momentum-2d': {
    c: [
      ['Tashkil etuvchilar', 'Impuls — vektor, shuning uchun ikki oʻlchamda u **har bir yoʻnalishda alohida** saqlanadi: oldingi umumiy p_x = keyingi umumiy p_x va oldingi umumiy p_y = keyingi umumiy p_y.'],
      ['Chorrahadagi avariya', 'Sharqqa 20 m/s da ketayotgan 1000 kg li mashina va shimolga 10 m/s da ketayotgan 1500 kg li mashina toʻqnashib, yopishib qoladi. Umumiy impuls: p_x = 20 000 kg·m/s va p_y = 15 000 kg·m/s.'],
      ['Natijani qayta qurish', 'Tashkil etuvchilarni birlashtiring: p = √(20 000² + 15 000²) = 25 000 kg·m/s, demak qoldiqlar 25 000 / 2500 = **10 m/s** da, tan⁻¹(15 000 / 20 000) ≈ **sharqdan shimolga 37°** yoʻnalishda harakatlanadi.'],
    ],
    f: [{ n: 'Tashkil etuvchilarda saqlanish', v: ['impulsning x tashkil etuvchisi', 'impulsning y tashkil etuvchisi'], note: 'Yopiq sistema uchun. Impulslarni qoʻshishdan oldin har bir tezlikni tashkil etuvchilarga ajrating.' }],
    cap: 'A ni bitta mashinaning, B ni ikkinchisining impulsi qiling, 90° da. Natijaviy — qoldiqlarning umumiy impulsi.',
    w: { t: 'Chorrahadagi mashinalar', s: ['Sharq: 1000 × 20 = 20 000 kg·m/s; shimol: 1500 × 10 = 15 000 kg·m/s', 'p = √(20 000² + 15 000²) = 25 000 kg·m/s', 'v = 25 000 / 2500 = 10 m/s', 'Yoʻnalish: tan⁻¹(15 000 / 20 000) ≈ sharqdan shimolga 37°'] },
    obj: ['Impulsning saqlanishini tashkil etuvchilarda qoʻllash', 'Ikki oʻlchamli toʻqnashuvdan keyingi tezlik va yoʻnalishni topish', 'Har bir tashkil etuvchi nima uchun alohida saqlanishini tushuntirish'],
    rw: 'Fiziklar detektorlardagi zarralar toʻqnashuvini impuls har bir yoʻnalishda mosligini tekshirib qayta tiklaydi — yetishmayotgan impuls koʻrinmas zarralarni oshkor qiladi.',
    r: ['p_x va p_y ni alohida saqlang.', 'Pifagor va tan⁻¹ bilan qayta birlashtiring.', 'Ikki oʻlchamda hech qachon tezlik kattaliklarini qoʻshmang.'],
    q: {
      'm-momentum-2d-q1': { p: '1000 kg li mashina (sharqqa, 20 m/s) va 1500 kg li mashina (shimolga, 10 m/s) toʻqnashib, yopishib qoladi. Toʻqnashuvdan keyingi tezligi qancha?', e: '2500 kg ga taqsimlangan umumiy impuls 10 m/s beradi.', h: 'Impulslarni perpendikulyar vektorlar sifatida qoʻshing.', s: ['p_x = 20 000, p_y = 15 000 kg·m/s', 'p = √(20 000² + 15 000²) = 25 000 kg·m/s', 'v = 25 000 / 2500 = 10 m/s'] },
      'm-momentum-2d-q2': { p: 'Oʻsha qoldiqlar qaysi yoʻnalishda harakatlanadi?', o: ['Sharqdan shimolga taxminan 37°', 'Aynan sharqqa', 'Sharqdan shimolga taxminan 53°', 'Aynan shimolga'], e: 'tan θ = 15 000 / 20 000 = 0.75, demak θ ≈ sharqdan shimolga 37°.', h: 'tan θ = p_y / p_x.' },
      'm-momentum-2d-q3': { p: 'Ikki oʻlchamli toʻqnashuvda umumiy impulsni topish uchun jismlarning tezlik kattaliklarini qoʻshish mumkin.', e: 'Impuls — vektor: tashkil etuvchilar alohida qoʻshilib, soʻng birlashtirilishi kerak.', h: 'Tezlik kattaliklarimi yoki vektor tashkil etuvchilari?' },
      'm-momentum-2d-q4': { p: 'x boʻylab p = 6.0 kg·m/s impulsli shayba tinch turgan shaybaga uriladi. Keyin shaybalardan birining p_x = 4.0 kg·m/s.', sen: 'Ikkinchi shaybaning p_x = ___ kg·m/s', e: 'Umumiy p_x 6.0 boʻlib qoladi, demak ikkinchisida 6.0 − 4.0 = 2.0 kg·m/s.', h: 'x tashkil etuvchini saqlang.' },
      'm-momentum-2d-q5': { p: 'Tinch turgan shayba ikki boʻlakka portlaydi. Biri shimolga 3 kg·m/s impuls bilan harakatlanadi. Ikkinchi boʻlakning impulsi qanday?', o: ['Janubga 3 kg·m/s', 'Shimolga 3 kg·m/s', '0 kg·m/s', 'Janubga 6 kg·m/s'], e: 'Umumiy impuls ikkala yoʻnalishda nol boʻlib qolishi kerak, demak ikkinchisi janubga 3 kg·m/s.', h: 'Boshida: nol umumiy impuls.' },
    },
  },
  'm-centripetal-force': {
    c: [
      ['Ichkariga natijaviy', 'Oʻzgarmas tezlikda aylana boʻylab harakatlanish markazga qarab tezlanishni bildiradi, demak **markazga yoʻnalgan natijaviy kuch** boʻlishi kerak: **F = m v² / r**. Bu — **markazga intilma kuch**.'],
      ['Yangi turdagi kuch emas', 'Markazga intilma kuch — yangi kuch emas, **vazifa**. Uni biror haqiqiy kuch bajaradi: ipdagi shar uchun **taranglik**, burilishdagi mashina uchun **ishqalanish**, sunʼiy yoʻldosh uchun **tortishish**, halqadagi sayohatchi uchun **normal kuch**.'],
      ['U yetmasa', 'Ichkariga kuch juda kichik boʻlsa, jism aylanaga ergasha olmaydi va urinma boʻylab ketadi. Muzli burilishdagi mashinaga 15 m/s da F = 1200 × 15² / 50 = 5400 N ishqalanish kerak; tutilish kamroq boʻlsa, u **tashqariga** sirpanadi.'],
    ],
    f: [{ n: 'Markazga intilma kuch', v: ['ichkariga yoʻnalgan natijaviy (markazga intilma) kuch', 'massa', 'tezlik', 'aylana radiusi'], note: 'Tekis aylanma harakat uchun. F — markazga yoʻnalgan haqiqiy kuchlarning natijaviysi.' }],
    cap: 'Tezlik urinma boʻylab, kuch esa ichkariga yoʻnalgan. Jismni qoʻyib yuboring va uning toʻgʻri chiziq boʻylab ketishini koʻring.',
    w: { t: 'Burilishdagi mashina', s: ['m = 1200 kg, v = 15 m/s, r = 50 m', 'F = m v² / r = 1200 × 225 / 50', 'Markazga qarab F = 5400 N', 'Uni shinalar va yoʻl orasidagi ishqalanish taʼminlashi kerak'] },
    obj: ['Markazga intilma kuchni hisoblash', 'Uni qaysi haqiqiy kuch taʼminlashini aniqlash', 'Ichkariga kuch juda kichik boʻlganda nima sodir boʻlishini tushuntirish'],
    rw: 'Qiyalatilgan poyga treklari yoʻlni egadi, shunda normal kuchning bir qismi ichkariga yoʻnaladi va mashinalar faqat ishqalanishga tayanmasdan tezroq buriladi.',
    r: ['Markazga qarab F = m v² / r.', 'Uni haqiqiy kuch (taranglik, ishqalanish, tortishish…) taʼminlaydi.', 'Ichkariga kuch yetmasa: jism urinma boʻylab ketadi.'],
    q: {
      'm-centripetal-force-q1': { p: '1200 kg li mashina radiusi 50 m boʻlgan burilishdan 15 m/s da oʻtadi. Qancha markazga intilma kuch kerak?', e: 'Shinalardagi ishqalanish burilish markaziga qarab 5400 N berishi kerak.', h: 'Tezlikni kvadratga koʻtaring.', s: ['F = m v² / r', 'F = 1200 × 15² / 50', 'F = 5400 N'] },
      'm-centripetal-force-q2': { p: 'Har bir vaziyatni markazga intilma kuchni taʼminlovchi kuchga moslang.', pairs: [['Ipda aylantirilgan shar', 'Taranglik'], ['Tekis burilishdagi mashina', 'Ishqalanish'], ['Yer atrofida aylanayotgan Oy', 'Tortishish'], ['Aylanayotgan barabandagi kiyimlar', 'Baraban devorining normal kuchi']], e: 'Har bir holatda tanish kuch ichkariga tortish vazifasini bajaradi.', h: 'Markazga qarab aslida nima itaradi yoki tortadi?' },
      'm-centripetal-force-q3': { p: 'Mashina burilishdan oʻtganda yoʻlovchilarni haqiqiy tashqariga yoʻnalgan kuch otib yuboradi.', e: 'Ularga tashqariga kuch taʼsir qilmaydi. Mashina ularning ostida ichkariga burilganda inersiyasi ularni toʻgʻri harakatlanishda ushlab turadi.', h: 'Birinchi qonun.' },
      'm-centripetal-force-q4': { p: 'Mashina oʻsha burilishda tezligini ikki baravar oshiradi. Kerakli markazga intilma kuch qanday oʻzgaradi?', o: ['U 4 baravar ortadi', 'U ikki baravar ortadi', 'U ikki baravar kamayadi', 'U oʻzgarmaydi'], e: 'F ∝ v², demak v ni ikki baravar oshirish toʻrt baravar kuch talab qiladi.', h: 'v ning darajasiga qarang.' },
      'm-centripetal-force-q5': { p: '0.50 m li ipdagi 0.20 kg li shar gorizontal aylana boʻylab 3.0 m/s da harakatlanadi.', sen: 'Ipdagi taranglik = ___ N', e: 'F = 0.20 × 9.0 / 0.50 = 3.6 N.', h: 'Bu yerda taranglik — markazga intilma kuch.' },
    },
  },
  'm-field-strength': {
    c: [
      ['Har kilogrammga kuch', 'Joydagi **gravitatsiya maydon kuchlanganligi** g — u yerdagi har bir kilogrammga taʼsir etuvchi gravitatsiya kuchi: **g = F / m**, **N/kg** da. Yer sirtida g = 9.8 N/kg, bu m/s² dagi erkin tushish tezlanishiga ham teng.'],
      ['Masofaga bogʻliq', 'Nyutonning butun olam tortishish qonunidan **g = G M / r²**, bunda M — sayyora massasi, r — uning **markazidan** masofa. Markazdan ikki baravar uzoqda (sirtdan bir Yer radiusi yuqorida) g 9.8 / 4 = **2.45 N/kg** gacha kamayadi.'],
      ['Boshqa olamlar', 'Kichikroq yoki kamroq massali jismlarning maydoni zaifroq: Oy sirtida g taxminan 1.6 N/kg, Marsda taxminan 3.7 N/kg, Yupiter bulutlari tepasida esa taxminan 25 N/kg ga yetadi.'],
    ],
    f: [{ n: 'Sayyoraning maydon kuchlanganligi', v: ['gravitatsiya maydon kuchlanganligi', 'gravitatsiya doimiysi, 6.67 × 10⁻¹¹', 'sayyora massasi', 'sayyora markazidan masofa'], note: 'Sharsimon sayyora tashqarisida, r uning markazidan oʻlchanganda.' }],
    cap: 'Sunʼiy yoʻldoshni uzoqroqqa suring: gravitatsion tortishish 1/r² bilan kamayadi.',
    w: { t: 'Bir Yer radiusi balandlikdagi g', s: ['Sirtda r = R va g = 9.8 N/kg', 'Bir Yer radiusi yuqorida: r = 2R', 'g ∝ 1/r², demak g 2² = 4 marta kamayadi', 'g = 9.8 / 4 = 2.45 N/kg'] },
    obj: ['Gravitatsiya maydon kuchlanganligini taʼriflash', 'g = GM/r² va teskari kvadrat qonunidan foydalanish', 'Turli olamlarda maydon kuchlanganliklarini solishtirish'],
    rw: '400 km balandlikdagi Xalqaro kosmik stansiya astronavtlari hali ham taxminan 8.7 N/kg maydonda — ular gravitatsiya yoʻqligidan emas, tushayotganlari uchun suzadi.',
    r: ['g = F / m, N/kg da; Yer sirtida 9.8 N/kg.', 'g = GM / r², r markazdan.', 'Masofa ikki baravar → maydon toʻrtdan biri.'],
    q: {
      'm-field-strength-q1': { p: 'Yer sirtida g = 9.8 N/kg. Yer markazidan 2R masofada g qancha (R — Yer radiusi)?', e: 'Teskari kvadrat qonuni: masofa ikki baravar — maydon toʻrtdan biri.', h: 'Masofani markazdan oʻlchang.', s: ['g ∝ 1/r²', 'r ni ikki baravar oshirish g ni 4 ga boʻladi', 'g = 9.8 / 4 = 2.45 N/kg'] },
      'm-field-strength-q2': { p: 'Marsda prujinali tarozida osilgan 10 kg li massa uchun tarozi 37 N ni koʻrsatadi. Marsda g qancha?', o: ['3.7 N/kg', '37 N/kg', '0.27 N/kg', '9.8 N/kg'], e: 'g = F / m = 37 / 10 = 3.7 N/kg.', h: 'Har kilogrammga kuch.' },
      'm-field-strength-q3': { p: 'Xalqaro kosmik stansiyada gravitatsiya yoʻq.', e: '400 km balandlikda g hali ham taxminan 8.7 N/kg. Astronavtlar oʻzini vaznsiz his qiladi, chunki ular stansiya bilan birga erkin tushmoqda.', h: '400 km Yer radiusi (6400 km) bilan solishtirganda qancha?' },
      'm-field-strength-q4': { p: 'Oy uchun g = G M / r² dan foydalaning: M = 7.3 × 10²² kg, r = 1.74 × 10⁶ m, G = 6.67 × 10⁻¹¹ N·m²/kg².', sen: 'Oyda g ≈ ___ N/kg', e: 'g = 6.67 × 10⁻¹¹ × 7.3 × 10²² / (1.74 × 10⁶)² ≈ 1.6 N/kg.', h: 'Boʻlishdan oldin radiusni kvadratga koʻtaring.' },
      'm-field-strength-q5': { p: 'Agar sayyoraning radiusi Yernikiga teng, lekin massasi ikki baravar boʻlsa, uning sirtidagi g qancha boʻlardi?', o: ['19.6 N/kg', '9.8 N/kg', '4.9 N/kg', '39.2 N/kg'], e: 'r oʻzgarmas boʻlganda g ∝ M, demak M ni ikki baravar oshirish g ni ikki baravar oshiradi.', h: 'g = GM/r² da qaysi kattalik oʻzgardi?' },
    },
  },
};

export const v4MechanicsFQuestions: Record<string, QPack> = {
  'ch-m8-spot': { p: '3.0 m/s dagi 2.0 kg li aravacha unga qarab 3.0 m/s da harakatlanayotgan 1.0 kg li aravachaga uriladi. Ular yopishib qoladi. Oʻquvchi ularning tezligini topadi. Qaysi qator notoʻgʻri?', lines: ['2.0 kg li aravacha yoʻnalishini musbat deb olamiz', 'Umumiy impuls = 2.0 × 3.0 + 1.0 × 3.0 = 9.0 kg·m/s', 'Umumiy massa = 3.0 kg', 'v = 9.0 / 3.0 = 3.0 m/s'], e: '1.0 kg li aravacha teskari tomonga harakatlanadi, shuning uchun uning tezligi −3.0 m/s: umumiy = 6.0 − 3.0 = 3.0 kg·m/s va v = 1.0 m/s.', h: 'Qaysi tezlik manfiy boʻlishi kerak?' },
};
