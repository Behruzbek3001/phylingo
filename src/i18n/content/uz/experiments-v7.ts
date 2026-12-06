import type { ExpPack } from '../pack';

const CON = 'Natijalaringiz qaysi tasdiqni qoʻllab-quvvatlaydi?';

/** Uzbek text of the v7 experiments: two balloons, ramp timing, half-life, rocket Δv, charge sensor, force–distance power. */
export const experimentsV7: Record<string, ExpPack> = {
  balloons: {
    intro: [
      'Sharni sochga ishqalaganda elektronlar sochdan sharga oʻtadi, shuning uchun shar manfiy zaryadlanadi. Bir xil usulda zaryadlangan ikki shar bir xil ishorali zaryadga ega boʻladi, shuning uchun ular bir-birini itaradi.',
      'Bu yerda ikki bir xil shar bitta ilgakka 80 cm uzunlikdagi iplarda osilgan. Har bir ishqalash sharga taxminan 20 nC zaryad oʻtkazadi. Ular qancha koʻp zaryadlansa, shuncha uzoqda — elektr itarish kuchi ogʻirlik kuchini muvozanatlaydigan joyda toʻxtaydi.',
    ],
    fm: ['d masofadagi ikki teng zaryad orasidagi itarish kuchi', 'ipni vertikaldan θ burchakda ushlab turadigan itarish kuchi', 'berilgan zaryad uchun oʻzgarmaydi'],
    as: ['Har bir ishqalash har bir sharga bir xil, taxminan 20 nC zaryad oʻtkazadi va sharlar havoga zaryad yoʻqotmaydi.', 'Har bir sharning massasi 4.0 g va u kichik zaryadlangan shar kabi harakat qiladi.'],
    ins: [
      'Ikkala sharni bir xil marta ishqalang. Faqat ishqalashlar sonini oʻzgartiring.',
      'Sharlar bir-biridan qanchalik uzoqda toʻxtashi va har bir ipning burchagi.',
      'Kamida uch xil ishqalashlar soni uchun masofa va burchakni yozib oling.',
      'Zaryad ikki marta ortganda masofa va itarish kuchi qanday oʻzgaradi.',
      'Bir xil ishorali zaryadlar tortishadimi yoki itarishadimi va itarish kuchi zaryadga qanday bogʻliq.',
    ],
    hyp: { p: 'Bir xil usulda zaryadlangan ikki shar bir-biriga yaqinlashtirildi. Ular nima qiladi?', o: ['Bir-birini itaradi', 'Tortishib, bir-biriga tegadi', 'Hech narsa: zaryadlar faqat sochga taʼsir qiladi', 'Bir-birining atrofida aylanadi'], e: 'Ikkala shar elektron oladi, shuning uchun ular bir xil ishorali zaryadga ega, bir xil ishorali zaryadlar esa itarishadi.' },
    con: { p: CON, o: ['Bir xil ishorali zaryadlar itarishadi va koʻproq zaryad kattaroq itarish beradi, shuning uchun sharlar uzoqroqda toʻxtaydi', 'Bir xil ishorali zaryadlar tortishadi, shuning uchun koʻproq zaryad sharlarni yaqinlashtiradi', 'Masofa zaryadga bogʻliq emas', 'Sharlar faqat iplar choʻzilgani uchun uzoqlashadi'], e: 'Masofa va itarish kuchi ustunlaringiz ishqalashlar soni bilan oʻsadi, F × d² esa zaryad kvadrati kabi oʻsadi.' },
    q: {
      'lab-balloons-s1': { p: 'Sochga ishqalangan shar devorga yopishadi. Nega?', o: ['Uning zaryadi devordagi qarama-qarshi zaryadlarni yaqinroqqa tortadi, shuning uchun u tortiladi', 'Devor doim musbat zaryadlangan', 'Ishqalash sharni yopishqoq qiladi', 'Ogʻirlik kuchi uni yon tomonga tortadi'], e: 'Zaryadlangan shar devordagi zaryadlarni siljitadi: yaqin tomon qarama-qarshi zaryadlanadi va tortishish ustun keladi.', h: 'Shar zaryadi devordagi zaryadlarga nima qilishini oʻylang.' },
      'lab-balloons-s2': { p: 'Agar bir shar sochga, ikkinchisi esa unga qarama-qarshi zaryad beradigan ipak roʻmolga ishqalansa, ular tortishadi.', e: 'Har xil ishorali zaryadlar tortishadi.', h: 'Ikki zaryadning ishoralarini solishtiring.' },
    },
    tryThis: ['Bir marta, soʻng sakkiz marta ishqalang: sharlar necha marta uzoqroqda toʻxtaydi?', 'F × d² ustuniga qarang: u zaryad bilan bir xil oʻsadimi yoki tezroqmi?'],
    uses: 'Zaryadlar orasidagi xuddi shu itarish va tortishish qayta ishlanadigan plastmassalarni saralaydi, lazer printerlarda tonerni qogʻozda ushlab turadi va changni ekranlarga yopishtiradi.',
  },
  'ramp-timing': {
    intro: [
      'Hech bir oʻlchash mutlaqo aniq emas. Sekundomerni qoʻlda yoqib-oʻchirganingizda reaksiya vaqtingiz kichik tasodifiy xato qoʻshadi, shuning uchun bir xil yugurishning uchta oʻlchovi kamdan-kam bir xil chiqadi.',
      'Fiziklar oʻlchashni takrorlaydi, eng yaxshi qiymat sifatida oʻrtachani beradi va noaniqlikning oddiy bahosi sifatida oraliqning yarmini (eng kattasidan eng kichigini ayirib, ikkiga boʻlib) oladi. Bu yerda sharcha burchagini oʻzgartirish mumkin boʻlgan 1.20 m li qiyalikdan dumalaydi.',
    ],
    fm: ['uchta oʻlchovdan eng yaxshi qiymat', 'oʻlchovlar oraligʻining yarmi'],
    as: ['Sharcha sirpanmasdan dumalaydi va qiyalik har safar bir xil uzunlikda.', 'Oʻlchovlardagi tarqoqlik sekundomerni qoʻlda yoqish va toʻxtatishdan kelib chiqadi.'],
    ins: [
      'Faqat qiyalik burchagini oʻzgartiring.',
      'Bir xil yugurish uchun sekundomerning uchta koʻrsatkichi.',
      'Har bir burchakda uchta yugurishni oʻlchang, soʻng yozib oling. Kamida uch xil burchakdan foydalaning.',
      'Qiyalik tiklashgan sari oʻrtacha vaqt qanday oʻzgaradi va tarqoqlik qanchalik katta.',
      'Nega oʻlchashni takrorlaysiz va vaqt burchakka qanday bogʻliq.',
    ],
    hyp: { p: 'Bir xil yugurishni qoʻlda uch marta oʻlchaysiz. Nimani koʻrasiz?', o: ['Biroz farq qiladigan uchta vaqt, shuning uchun oʻrtachasini olasiz', 'Uch marta aynan bir xil vaqt', 'Tobora uzayib boradigan vaqtlar', 'Bir necha sekundga farq qiladigan vaqtlar'], e: 'Reaksiya vaqti har safar biroz oʻzgaradi, shuning uchun qoʻl bilan oʻlchangan vaqtlar sekundning yuzdan bir necha ulushiga tarqaladi.' },
    con: { p: CON, o: ['Takroriy oʻlchovlar biroz tarqaladi, shuning uchun oʻrtacha eng yaxshi qiymat; tikroq qiyalik qisqaroq vaqt beradi', 'Bitta oʻlchov yetarli, chunki sekundomer aniq', 'Vaqt burchakka bogʻliq emas', 'Tikroq qiyalik uzunroq vaqt beradi'], e: 'Har bir burchakda uchta vaqtingiz sekundning yuzdan bir necha ulushiga farq qiladi va burchak ortgan sari oʻrtacha vaqt kamayadi.' },
    q: {
      'lab-ramp-timing-s1': { p: 'Uchta oʻlchov 2.31 s, 2.27 s va 2.35 s. Natijani qanday yozish kerak?', o: ['2.31 ± 0.04 s', '2.27 s', '2.3100 ± 0.0001 s', '6.93 s'], e: 'Oʻrtacha = 2.31 s; oraliqning yarmi = (2.35 − 2.27) / 2 = 0.04 s.', h: 'Oʻrtachasini, soʻng oraliqning yarmini oling.' },
      'lab-ramp-timing-s2': { p: 'Uchta oʻrniga oʻnta yugurishni oʻlchash odatda ishonchliroq oʻrtacha beradi.', e: 'Koʻp koʻrsatkichlar oʻrtachalanganda tasodifiy xatolar qisman bir-birini yoʻqotadi.', h: 'Koʻp koʻrsatkichlarni oʻrtachalaganda tasodifiy xatolar bilan nima boʻlishini oʻylang.' },
    },
    tryThis: ['Xuddi shu burchakda yana oʻlchang: oʻsha uchta sonni olasizmi?', 'Qaysi burchakda tarqoqlik oʻrtacha vaqtga nisbatan eng katta?'],
    uses: 'Sport vaqtini oʻlchash, tibbiy tahlillar va har qanday ilmiy oʻlchash eng yaxshi qiymatni uning noaniqligi bilan beradi, shunda boshqalar unga qanchalik ishonish mumkinligini biladi.',
  },
  'half-life': {
    intro: [
      'Beqaror yadro tasodifiy paytda parchalanadi: aynan qaysi yadro qachon parchalanishini hech kim ayta olmaydi. Lekin katta namunada har bir teng vaqt oraligʻida bir xil ulush parchalanadi.',
      'Yarim yemirilish davri — qolgan yadrolarning yarmi parchalanishi uchun ketadigan vaqt. Bitta davrdan keyin yarmi, ikkitasidan keyin chorak, uchtasidan keyin sakkizdan biri qoladi. Izotopni tanlang, vaqtni oʻtkazing va qolgan yadrolarni sanang.',
    ],
    fm: ['t vaqtdan keyin qolgan yadrolar soni', 'hali qolgan ulush'],
    as: ['Namuna bitta izotopning aynan 1000 ta yadrosidan boshlanadi.', 'Har bir yadro boshqalardan mustaqil ravishda tasodifiy parchalanadi.'],
    ins: [
      'Bir xil izotopni saqlang. Faqat oʻtgan vaqtni oʻzgartiring.',
      'Qancha yadro hali parchalanmagan.',
      'Kamida uch xil vaqtda qolgan yadrolar sonini yozib oling.',
      'Teng vaqt oraliqlarida qolgan yadrolar soni qanday oʻzgaradi.',
      'Izotopingizning yarim yemirilish davri qancha.',
    ],
    hyp: { p: 'Namunaning yarim yemirilish davri 20 s. 40 s dan keyin taxminan qanchasi qoladi?', o: ['Choragi', 'Yarmi', 'Hech narsa', 'Toʻrtdan uchi'], e: '40 s — ikki yarim yemirilish davri: yarmining yarmi — chorak.' },
    con: { p: CON, o: ['Har bir yarim yemirilish davrida qolgan yadrolarning taxminan yarmi parchalanadi, shuning uchun teng vaqtlarda qolganlar soni teng ulushlarga kamayadi', 'Har sekundda bir xil sondagi yadro parchalanadi', 'Ikki yarim yemirilish davridan keyin barcha yadrolar parchalanadi', 'Qolgan yadrolar soni vaqt bilan oʻzgarmaydi'], e: 'Sanoqlaringiz bir, ikki va uch davrdan keyin taxminan 500, 250 va 125 gacha tushadi: teng sonlar emas, teng ulushlar.' },
    q: {
      'lab-half-life-s1': { p: 'Manbaning yarim yemirilish davri 6 soat. Bir kundan keyin qancha ulush qoladi?', o: ['1/16', '1/4', '1/8', '1/24'], e: '24 soat — toʻrt yarim yemirilish davri: (1/2)⁴ = 1/16.', h: '24 soatga nechta 6 soatlik davr sigʻadi?' },
      'lab-half-life-s2': { p: 'Muayyan bitta yadro qachon parchalanishini aniq bashorat qilish mumkin.', e: 'Har bir yadro uchun parchalanish tasodifiy; faqat katta namunaning xatti-harakatini bashorat qilish mumkin.', h: 'Yarim yemirilish davri bitta yadro haqidami yoki koʻpchilik haqidami?' },
    },
    tryThis: ['B izotopga oʻting: 500 gacha tushishi uchun qancha koʻproq vaqt kerak?', 'Sanoqni 0, 1, 2 va 3 yarim yemirilish davrida yozing: 1000, 500, 250 va 125 ga qanchalik yaqinsiz?'],
    uses: 'Yarim yemirilish davrlari qadimiy buyumlarni uglerod-14 bilan sanalaydi, tibbiy indikatorlar tanada qancha qolishini va yadro chiqindilari qancha vaqt saqlanishi kerakligini belgilaydi.',
  },
  rocket: {
    intro: [
      'Raketa issiq chiqindi gazni orqaga itaradi, gaz esa raketani oldinga itaradi. Butun yoqilgʻini yoqib erisha oladigan umumiy tezlik oʻzgarishi Δv deyiladi. U chiqindi gaz tezligiga va raketaning boshlangʻich massasining qancha qismi yoqilgʻi ekaniga bogʻliq.',
      'Siolkovskiyning raketa tenglamasi Δv = vₑ ln(m₀ / m_f) ni beradi, bunda m₀ — yoqilgʻi bilan massa, m_f — yoqilgʻi tugagandagi massa. Logarifm sababli yoqilgʻini ikki marta oshirish Δv ni ikki marta oshirmaydi. Bu yerda boʻsh raketaning massasi 1000 kg.',
    ],
    fm: ['raketa tenglamasi', 'boshlangʻich massa = boʻsh massa + yoqilgʻi'],
    as: ['Raketa har qanday sayyoradan uzoqda, shuning uchun ogʻirlik kuchi va havo qarshiligi uni sekinlashtirmaydi.', 'Dvigatel yonayotganda chiqindi gaz tezligi oʻzgarmaydi.'],
    ins: [
      'Bir xil dvigatelni saqlang. Faqat yoqilgʻi massasini oʻzgartiring.',
      'Raketa butun yoqilgʻini yoqqandan keyin erishadigan Δv.',
      'Kamida uch xil yoqilgʻi massasi uchun Δv ni yozib oling.',
      'Yoqilgʻi massasi ikki marta ortganda Δv bilan nima boʻladi.',
      'Δv yoqilgʻiga qanday bogʻliq va nega raketalar bosqichlardan foydalanadi.',
    ],
    hyp: { p: 'Raketa yoqilgʻisi ikki marta oshirildi. Uning Δv si…', o: ['ortadi, lekin ikki martadan kam', 'aynan ikki marta ortadi', 'oʻzgarmaydi', 'ikki martadan koʻp ortadi'], e: 'Δv massalar nisbatining logarifmi bilan oʻsadi va qoʻshimcha yoqilgʻi oʻzidan yuqoridagi yoqilgʻini ham koʻtarishi kerak.' },
    con: { p: CON, o: ['Koʻproq yoqilgʻi koʻproq Δv beradi, lekin yoqilgʻini ikki marta oshirish Δv ni ikki martadan kam oshiradi', 'Δv yoqilgʻi massasiga proporsional', 'Δv yoqilgʻiga bogʻliq emas', 'Tezroq chiqindi gaz kichikroq Δv beradi'], e: 'Δv ustuningiz yoqilgʻi bilan oʻsadi, lekin koeffitsiyent har doim yoqilgʻi koeffitsiyentidan kichik: bu raketa tenglamasidagi logarifm.' },
    q: {
      'lab-rocket-s1': { p: 'Nega raketalar parvoz paytida boʻsh yoqilgʻi baklarini tashlab yuboradi?', o: ['Dvigatellar endi keraksiz massani tezlatmasligi uchun, bu keyingi bosqichning massalar nisbatini oshiradi', 'Raketa kichikroq koʻrinishi uchun', 'Chunki boʻsh baklar xavfli', 'Qoʻnish uchun sekinlashish maqsadida'], e: 'Quruq massani tashlash qolgan yoqilgʻiga ancha katta Δv berish imkonini beradi.', h: 'Raketa tenglamasidagi m_f ga qarang.' },
      'lab-rocket-s2': { p: 'Chiqindi gazi tezroq boʻlgan dvigatel bir xil yoqilgʻidan koʻproq Δv beradi.', e: 'Δv vₑ ga proporsional.', h: 'Logarifm oldidagi koʻpaytuvchiga qarang.' },
    },
    tryThis: ['Vodorod dvigateliga oʻting: bir xil yoqilgʻidan qancha koʻproq Δv olasiz?', 'Massalar nisbati e ≈ 2.72 boʻladigan yoqilgʻi massasini toping: unda Δv qancha?'],
    uses: 'Missiya rejalashtiruvchilar sayohatning har bir bosqichi, masalan orbitaga chiqish yoki Oyga borish uchun zarur Δv ni qoʻshib chiqadi va uni taʼminlaydigan dvigatellar hamda bosqichlarni tanlaydi.',
  },
  'charge-sensor': {
    intro: [
      'Faradey chelagi — zaryad datchigiga (kulonmetrga) ulangan, izolyatsiyalovchi tagliklidagi metall idish. Zaryadlangan shar chelakka tushirilganda, zaryad sakrab oʻtishi shart boʻlmasdan datchik shar zaryadini koʻrsatadi.',
      'Sharni tanlangan marta ishqalang, chelakka tushiring va zaryadni oʻqing. Agar har bir ishqalash bir xil miqdor oʻtkazsa, zaryad ishqalashlar soniga proporsional boʻladi, bitta ishqalashdagi zaryad esa grafigingizning ogʻmasi boʻladi.',
    ],
    fm: ['har bir ishqalash q₁ oʻtkazsa, n ishqalashdan keyingi umumiy zaryad', 'bitta ishqalashdagi zaryad'],
    as: ['Chelak yerga ulangan va koʻrsatkichlar orasida nolga qaytariladi.', 'Shar ishqalash va oʻlchash orasida zaryad yoʻqotmaydi.'],
    ins: [
      'Faqat ishqalashlar sonini oʻzgartiring.',
      'Zaryad datchigi koʻrsatkichi.',
      'Kamida uch xil ishqalashlar soni uchun zaryadni yozib oling.',
      'Ishqalashlar soni ikki marta ortganda zaryad bilan nima boʻladi.',
      'Bitta ishqalash qancha zaryad oʻtkazadi.',
    ],
    hyp: { p: 'Sharni ikki marta koʻp ishqalash beradi…', o: ['taxminan ikki marta koʻp zaryad', 'bir xil zaryad', 'toʻrt marta koʻp zaryad', 'ikki marta kam zaryad'], e: 'Agar har bir ishqalash bir xil zaryad oʻtkazsa, umumiy zaryad ishqalashlar soniga proporsional.' },
    con: { p: CON, o: ['Zaryad ishqalashlar soniga proporsional, shuning uchun har bir ishqalash taxminan bir xil zaryad oʻtkazadi', 'Zaryad ishqalashlar soniga bogʻliq emas', 'Har bir ishqalash oldingisidan koʻproq zaryad oʻtkazadi', 'Ishqalash shardan zaryadni olib tashlaydi'], e: 'Bitta ishqalashdagi zaryad ustuningiz deyarli oʻzgarmas, taxminan 20 nC.' },
    q: {
      'lab-charge-sensor-s1': { p: 'Nega shar plastinkaga tegizilmasdan chelakka tushiriladi?', o: ['Chelak zaryadning sakrab oʻtishisiz koʻrsatkichni yigʻadi, shuning uchun havoga hech narsa yoʻqolmaydi', 'Chelak zaryad qoʻshadi', 'Plastinka juda ogʻir boʻlardi', 'Bu sharni yengillashtiradi'], e: 'Yopiq metall idish ichida induksiyalangan zaryad shar zaryadiga teng.', h: 'Zaryad qayerdan qochib ketishi mumkinligini oʻylang.' },
      'lab-charge-sensor-s2': { p: 'Agar zaryadning ishqalashlar soniga bogʻliqlik grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq boʻlsa, har bir ishqalash bir xil zaryad oʻtkazadi.', e: 'Proporsional degani bitta ishqalashdagi zaryad oʻzgarmas, yaʼni ogʻma.', h: 'Koordinata boshidan oʻtuvchi toʻgʻri chiziq nimani bildiradi?' },
    },
    tryThis: ['Zaryadning ishqalashlar soniga bogʻliqlik grafigini chizing: chiziq noldan oʻtadimi?'],
    uses: 'Zaryad datchiklari zavodlarda qadoqlash, yoqilgʻi shlanglari va elektronikada qancha statik zaryad toʻplanishini tekshiradi.',
  },
  'coulomb-exponent': {
    intro: [
      'Kulon qonunini bilmaysiz deb faraz qiling. Agar F ∝ 1/rⁿ boʻlsa, ikki kuch nisbati F₁ / F₂ = (r₂ / r₁)ⁿ. Logarifm olsak, n = ln(F₁ / F₂) / ln(r₂ / r₁).',
      'Kuch datchigi ikki teng 40 nC li shar orasidagi itarish kuchini millinyutonning mingdan bir ulushigacha, taxminan 1 % tarqoqlik bilan oʻlchaydi. n ning eng ishonchli qiymatini olish uchun bir-biridan uzoq masofalarda oʻlchang.',
    ],
    fm: ['ikki oʻlchovdan daraja', 'log–log grafikda −n ogʻmali toʻgʻri chiziq'],
    as: ['Ikkala shar 40 nC zaryadini saqlaydi.', 'Sharlar ular orasidagi masofaga nisbatan kichik.'],
    ins: [
      'Faqat markazlar orasidagi masofani oʻzgartiring.',
      'Kuch datchigi koʻrsatkichi.',
      'Kuchni kamida uchta, imkon qadar keng tarqalgan masofada yozib oling.',
      'Kuchlar nisbatini masofalar nisbati bilan.',
      'n ning qiymati va u butun songa qanchalik yaqin.',
    ],
    hyp: { p: 'Elektr kuchi uchun n ning qaysi qiymatini kutasiz?', o: ['2', '1', '3', '0'], e: 'Kulon qonuni masofa kvadratiga teskari proporsional qonun.' },
    con: { p: CON, o: ['n 2 ga yaqin, shuning uchun kuch masofa kvadrati bilan kamayadi', 'n 1 ga yaqin', 'n 3 ga yaqin', 'Kuch masofaga bogʻliq emas'], e: 'Oʻlchash tarqoqligi n ni 2 dan biroz farqli qiladi, lekin u 1 yoki 3 ga qaraganda 2 ga ancha yaqin.' },
    q: {
      'lab-coulomb-exponent-s1': { p: 'Bir-biridan uzoq masofalarda oʻlchash ikki yaqin masofada oʻlchashga qaraganda n ning ishonchliroq qiymatini beradi.', e: 'Kuchlar nisbati katta boʻlganda 1 % tarqoqlik kamroq ahamiyatga ega.', h: '1 % xatoni kichik nisbat va katta nisbat bilan solishtiring.' },
      'lab-coulomb-exponent-s2': { p: 'Masofa kvadratiga teskari proporsional kuch uchun ln F ning ln r ga bogʻliqlik grafigining ogʻmasi qancha?', o: ['−2', '2', '−1', '1/2'], e: 'ln F = −2 ln r + oʻzgarmas, yaʼni −2 ogʻmali toʻgʻri chiziq.', h: 'F = A / r² ning logarifmini oling.' },
    },
    tryThis: ['Faqat ikki eng yaqin masofadan foydalaning: endi n 2 dan qanchalik uzoq?'],
    uses: 'Xuddi shu log–log usuli y ∝ xⁿ koʻrinishidagi istalgan qonundagi darajani — sayyora orbitalaridan hayvonlar metabolizmigacha — topadi.',
  },
};
