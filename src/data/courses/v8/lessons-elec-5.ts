import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 5 (unit “Circuits”): mains electricity in the home, AC and rms values, power transmission. */

// ─────────────────────────────── Mains Electricity at Home ───────────────────────────────

const domQs = bank('e-domestic', [
  // 1
  {
    t: 'match', d: 1,
    en: { p: 'Match each wire in a mains cable with its job.', pairs: [['Live wire', 'carries the alternating voltage from the supply'], ['Neutral wire', 'completes the circuit, close to 0 V'], ['Earth wire', 'safety path to the ground if a fault occurs'], ['Fuse', 'melts and breaks the circuit if the current is too large']], e: 'The live wire is the dangerous one: it alternates around 230 V relative to earth.', h: 'Supply, return, safety, protection.' },
    uz: { p: 'Tarmoq kabelidagi har bir simni uning vazifasi bilan moslang.', pairs: [['Faza simi', 'manbadan oʻzgaruvchan kuchlanishni olib keladi'], ['Neytral sim', 'zanjirni tutashtiradi, 0 V ga yaqin'], ['Yerga ulash simi', 'nosozlik yuz bersa, yerga xavfsiz yoʻl'], ['Saqlagich', 'tok juda katta boʻlsa, erib zanjirni uzadi']], e: 'Xavfli sim — faza simi: uning kuchlanishi yerga nisbatan taxminan 230 V atrofida oʻzgarib turadi.', h: 'Taʼminot, qaytish, xavfsizlik, himoya.' },
  },
  // 2
  {
    t: 'num', a: 10, u: 'A', d: 1,
    en: { p: 'A 2300 W kettle runs on a 230 V supply. What current does it draw?', s: ['I = P / V', '= 2300 / 230', '= 10 A'], e: 'High-power heating appliances draw the largest currents in a home.', h: 'I = P / V.' },
    uz: { p: '2300 W choynak 230 V tarmoqda ishlaydi. U qanday tok oladi?', s: ['I = P / V', '= 2300 / 230', '= 10 A'], e: 'Yuqori quvvatli isitish asboblari uydagi eng katta toklarni oladi.', h: 'I = P / V.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Fuses of 3 A, 5 A and 13 A are available. Which should protect the 10 A kettle?', o: ['13 A — the smallest rating just above the normal current', '3 A — the smallest available', '5 A', 'No fuse is needed'], e: 'A 3 A or 5 A fuse would blow every time the kettle was switched on; a 13 A fuse lets it work but blows if a fault makes the current much larger.', h: 'Just above the normal current.' },
    uz: { p: '3 A, 5 A va 13 A li saqlagichlar bor. 10 A choynakni qaysi biri himoya qilishi kerak?', o: ['13 A — odatdagi tokdan biroz yuqori boʻlgan eng kichik qiymat', '3 A — mavjudlarning eng kichigi', '5 A', 'Saqlagich kerak emas'], e: '3 A yoki 5 A saqlagich choynak har safar yoqilganda kuyib ketardi; 13 A saqlagich unga ishlashga imkon beradi, lekin nosozlik tokni ancha oshirsa, kuyadi.', h: 'Odatdagi tokdan biroz yuqori.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A loose live wire touches the metal case of a washing machine that is properly earthed. What happens?', o: ['A large current flows through the earth wire, the fuse melts and the live wire is disconnected', 'The case becomes live and stays dangerous', 'Nothing happens at all', 'The neutral wire melts'], e: 'The earth wire gives a low-resistance path, so the current surges, the fuse or breaker cuts the supply, and the case is never left at a dangerous voltage.', h: 'Earth wire + fuse work together.' },
    uz: { p: 'Boʻsh faza simi toʻgʻri yerga ulangan kir yuvish mashinasining metall korpusiga tegadi. Nima sodir boʻladi?', o: ['Yerga ulash simi orqali katta tok oqadi, saqlagich eriydi va faza simi uziladi', 'Korpus kuchlanish ostida qoladi va xavfli boʻlib qoladi', 'Umuman hech narsa sodir boʻlmaydi', 'Neytral sim eriydi'], e: 'Yerga ulash simi kichik qarshilikli yoʻl beradi, shuning uchun tok keskin ortadi, saqlagich yoki avtomat taʼminotni uzadi va korpus hech qachon xavfli kuchlanishda qolmaydi.', h: 'Yerga ulash simi + saqlagich birga ishlaydi.' },
  },
  // 5
  {
    t: 'num', a: 0.26, u: 'A', d: 2, tol: 0.02,
    en: { p: 'What current flows through a 60 W lamp on a 230 V supply?', s: ['I = P / V', '= 60 / 230', '≈ 0.26 A'], e: 'Low-power devices draw small currents, so they can use thin flexes and small fuses.', h: 'I = P / V.' },
    uz: { p: '230 V tarmoqdagi 60 W lampadan qanday tok oqadi?', s: ['I = P / V', '= 60 / 230', '≈ 0.26 A'], e: 'Kam quvvatli qurilmalar kichik tok oladi, shuning uchun ular ingichka shnur va kichik saqlagichlardan foydalanishi mumkin.', h: 'I = P / V.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An appliance with a plastic case and the “double insulated” symbol does not need an earth wire.', e: 'True. The live parts are inside two layers of insulation and the case cannot conduct, so it can never become live.', h: 'An insulating case cannot become live.' },
    uz: { p: 'Plastik korpusli va “ikki karra izolyatsiyalangan” belgisi bor asbobga yerga ulash simi kerak emas.', e: 'Toʻgʻri. Kuchlanish ostidagi qismlar ikki qatlam izolyatsiya ichida va korpus oʻtkazmaydi, shuning uchun u hech qachon kuchlanish ostida qola olmaydi.', h: 'Izolyatsiyalovchi korpus kuchlanish ostida qola olmaydi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the fuse or switch always placed in the live wire, not the neutral?', o: ['So that when it breaks the circuit, the appliance is disconnected from the high voltage', 'Because the neutral wire carries no current', 'Because fuses do not fit in neutral wires', 'It makes no difference'], e: 'A switch in the neutral would turn the appliance off but leave its insides connected to the live voltage — dangerous to anyone opening it.', h: 'Which wire is dangerous?' },
    uz: { p: 'Nima uchun saqlagich yoki kalit har doim neytralda emas, faza simida joylashtiriladi?', o: ['Shunda u zanjirni uzganda asbob yuqori kuchlanishdan uziladi', 'Chunki neytral sim tok oʻtkazmaydi', 'Chunki saqlagichlar neytral simlarga sigʻmaydi', 'Farqi yoʻq'], e: 'Neytraldagi kalit asbobni oʻchirardi, lekin uning ichini faza kuchlanishiga ulangan holda qoldirardi — uni ochgan har qanday odam uchun xavfli.', h: 'Qaysi sim xavfli?' },
  },
  // 8
  {
    t: 'num', a: 23, u: 'Ω', d: 2,
    en: { p: 'What is the resistance of the heating element of a 2300 W, 230 V kettle?', s: ['R = V² / P', '= 230² / 2300 = 52 900 / 2300', '= 23 Ω'], e: 'A low resistance lets a large current flow, giving a high power.', h: 'R = V² / P.' },
    uz: { p: '2300 W, 230 V choynak isitish elementining qarshiligi qancha?', s: ['R = V² / P', '= 230² / 2300 = 52 900 / 2300', '= 23 Ω'], e: 'Kichik qarshilik katta tok oqishiga imkon beradi va yuqori quvvat beradi.', h: 'R = V² / P.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does a residual current device (RCD) detect?', o: ['A difference between the current in the live and neutral wires, meaning some current is leaking — perhaps through a person', 'Overheating in the walls', 'A voltage that is too low', 'Too many appliances in use'], e: 'An RCD cuts the supply within about 30 milliseconds if as little as 30 mA goes missing, which can save a life.', h: 'Current out should equal current back.' },
    uz: { p: 'Himoya oʻchirish qurilmasi (RCD/UZO) nimani aniqlaydi?', o: ['Faza va neytral simlardagi toklar orasidagi farqni, yaʼni tokning bir qismi oqib ketayotganini — ehtimol odam orqali', 'Devorlarda qizib ketishni', 'Juda past kuchlanishni', 'Juda koʻp asbob ishlatilayotganini'], e: 'RCD atigi 30 mA yoʻqolsa, taxminan 30 millisekund ichida taʼminotni uzadi, bu hayotni saqlab qolishi mumkin.', h: 'Ketgan tok qaytgan tokka teng boʻlishi kerak.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains how a fuse protects a heater. Which line is wrong?', lines: ['The fuse is a thin wire in series with the live wire', 'If a fault makes the current too large, the fuse wire heats up and melts', 'A fuse with a much higher rating is safer, because it never blows', 'Once the fuse melts, the heater is cut off from the supply'], e: 'Too high a rating means the fuse would NOT blow during a fault, so the flex could overheat and start a fire. The rating should be just above the normal current.', h: 'What is a fuse for?' },
    uz: { p: 'Oʻquvchi saqlagich isitgichni qanday himoya qilishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Saqlagich — faza simiga ketma-ket ulangan ingichka sim', 'Agar nosozlik tokni juda oshirsa, saqlagich simi qizib eriydi', 'Qiymati ancha yuqori saqlagich xavfsizroq, chunki u hech qachon kuymaydi', 'Saqlagich erigach, isitgich taʼminotdan uziladi'], e: 'Juda yuqori qiymat saqlagich nosozlikda KUYMASLIGINI bildiradi, shuning uchun shnur qizib, yongʻin chiqarishi mumkin. Qiymat odatdagi tokdan biroz yuqori boʻlishi kerak.', h: 'Saqlagich nima uchun?' },
  },
  // 11
  {
    t: 'num', a: 3680, u: 'W', d: 2,
    en: { p: 'A 16 A circuit breaker protects a 230 V socket circuit. What is the largest total power that can be used without tripping it?', s: ['P = V I', '= 230 × 16', '= 3680 W'], e: 'A 2000 W heater and a 2300 W kettle together (4300 W) would trip it.', h: 'P = VI.' },
    uz: { p: '16 A avtomat 230 V rozetka zanjirini himoya qiladi. Uni oʻchirmasdan ishlatish mumkin boʻlgan eng katta umumiy quvvat qancha?', s: ['P = V I', '= 230 × 16', '= 3680 W'], e: '2000 W isitgich va 2300 W choynak birgalikda (4300 W) uni oʻchirib qoʻyardi.', h: 'P = VI.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the events in order when a live wire touches the earthed metal case of an appliance.', items: ['The live wire touches the case', 'A large current flows through the earth wire', 'The fuse or circuit breaker heats up or trips', 'The live supply is disconnected', 'The case is safe to touch'], e: 'This happens in a fraction of a second, before anyone is likely to touch the case.', h: 'Fault, surge, trip, disconnect, safe.' },
    uz: { p: 'Faza simi asbobning yerga ulangan metall korpusiga tekkanda sodir boʻladigan hodisalarni tartiblang.', items: ['Faza simi korpusga tegadi', 'Yerga ulash simi orqali katta tok oqadi', 'Saqlagich qiziydi yoki avtomat oʻchadi', 'Faza taʼminoti uziladi', 'Korpusga tegish xavfsiz'], e: 'Bu soniyaning bir qismida, hech kim korpusga tegishi ehtimoli boʻlmasidan oldin sodir boʻladi.', h: 'Nosozlik, keskin oʻsish, oʻchish, uzilish, xavfsiz.' },
  },
  // 13
  {
    t: 'fill', a: 50, u: 'Hz', d: 1,
    en: { p: 'Complete the sentence.', sen: 'In Uzbekistan and Europe, the mains supply is about 230 V AC at a frequency of ___ Hz.', e: 'The current changes direction 100 times each second: 50 complete cycles.', h: 'Cycles per second.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Oʻzbekiston va Yevropada tarmoq taʼminoti taxminan 230 V oʻzgaruvchan tok, chastotasi ___ Hz.', e: 'Tok har soniyada 100 marta yoʻnalishini oʻzgartiradi: 50 ta toʻliq davr.', h: 'Soniyadagi davrlar.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is touching the live wire dangerous even though the neutral wire is safe to touch?', o: ['Your body is near 0 V like the earth, so a large voltage exists between the live wire and you, driving current through you', 'The live wire is hotter', 'The neutral wire is not connected to anything', 'Only the live wire contains electrons'], e: 'Current flows through your body to earth whenever you touch something at a high potential relative to the ground.', h: 'Potential difference between you and the wire.' },
    uz: { p: 'Nima uchun neytral simga tegish xavfsiz boʻlsa ham, faza simiga tegish xavfli?', o: ['Tanangiz yer kabi 0 V ga yaqin, shuning uchun faza simi va siz orasida katta kuchlanish mavjud va u siz orqali tok haydaydi', 'Faza simi issiqroq', 'Neytral sim hech narsaga ulanmagan', 'Faqat faza simida elektronlar bor'], e: 'Yerga nisbatan yuqori potensialdagi narsaga tegsangiz, tok tanangiz orqali yerga oqadi.', h: 'Siz va sim orasidagi potensiallar farqi.' },
  },
  // 15
  {
    t: 'num', a: 18.7, u: 'A', d: 2, tol: 0.02,
    en: { p: 'A 2000 W heater (8.7 A) and a 2300 W kettle (10 A) run on the same circuit. What total current flows?', s: ['Appliances in parallel: currents add', 'I = 8.7 + 10', '= 18.7 A'], e: 'More than a 16 A breaker allows, so it would trip.', h: 'Add the currents.' },
    uz: { p: '2000 W isitgich (8.7 A) va 2300 W choynak (10 A) bir zanjirda ishlaydi. Umumiy tok qancha?', s: ['Parallel ulangan asboblar: toklar qoʻshiladi', 'I = 8.7 + 10', '= 18.7 A'], e: '16 A avtomat ruxsat beradiganidan koʻp, shuning uchun u oʻchib qoladi.', h: 'Toklarni qoʻshing.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Appliances in a home are connected in parallel with each other.', e: 'True. Each gets the full mains voltage and can be switched on and off independently.', h: 'Independent switching.' },
    uz: { p: 'Uydagi asboblar bir-biri bilan parallel ulangan.', e: 'Toʻgʻri. Har biri toʻliq tarmoq kuchlanishini oladi va mustaqil yoqib-oʻchirilishi mumkin.', h: 'Mustaqil yoqib-oʻchirish.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What advantage does a circuit breaker have over a fuse?', o: ['It can be reset after it trips instead of being replaced, and it acts faster', 'It never trips', 'It works without electricity', 'It increases the voltage'], e: 'A breaker is an automatic switch: once the fault is fixed you simply reset it.', h: 'Reset versus replace.' },
    uz: { p: 'Avtomat saqlagichdan qanday afzallikka ega?', o: ['U oʻchgandan keyin almashtirish oʻrniga qayta yoqilishi mumkin va tezroq ishlaydi', 'U hech qachon oʻchmaydi', 'U elektrsiz ishlaydi', 'U kuchlanishni oshiradi'], e: 'Avtomat — avtomatik kalit: nosozlik tuzatilgach, uni shunchaki qayta yoqasiz.', h: 'Qayta yoqish va almashtirish.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why are bathroom light switches often pull-cords or placed outside the room?', o: ['Water conducts, so wet hands could provide a path for current from the live parts of a wall switch', 'Bathrooms are too small for switches', 'Pull-cords use less electricity', 'Steam makes switches turn on'], e: 'A non-conducting cord keeps your wet hands well away from any mains wiring.', h: 'Water and electricity.' },
    uz: { p: 'Nima uchun hammom chiroq kalitlari koʻpincha tortma ip yoki xonadan tashqarida joylashtiriladi?', o: ['Suv oʻtkazadi, shuning uchun hoʻl qoʻllar devor kalitining kuchlanish ostidagi qismlaridan tokka yoʻl berishi mumkin', 'Hammomlar kalitlar uchun juda kichik', 'Tortma iplar kamroq elektr sarflaydi', 'Bugʻ kalitlarni yoqib yuboradi'], e: 'Oʻtkazmaydigan ip hoʻl qoʻllaringizni har qanday tarmoq simlaridan uzoqda saqlaydi.', h: 'Suv va elektr.' },
  },
  // 19
  {
    t: 'num', a: 0.115, u: 'kWh', d: 2, tol: 0.02,
    en: { p: 'The 2300 W kettle is used for 3.0 minutes. How much energy does it use, in kilowatt-hours?', s: ['E = P t = 2.3 kW × (3.0 / 60) h', '= 2.3 × 0.050', '≈ 0.115 kWh'], e: 'Kettles are powerful but used briefly, so they use less energy than you might expect.', h: 'Convert minutes to hours.' },
    uz: { p: '2300 W choynak 3.0 daqiqa ishlatiladi. U kilovatt-soatlarda qancha energiya sarflaydi?', s: ['E = P t = 2.3 kW × (3.0 / 60) soat', '= 2.3 × 0.050', '≈ 0.115 kWh'], e: 'Choynaklar kuchli, lekin qisqa ishlatiladi, shuning uchun ular kutganingizdan kamroq energiya sarflaydi.', h: 'Daqiqalarni soatlarga aylantiring.' },
  },
  // 20
  {
    t: 'num', a: 120, u: 'W', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a plug-in energy meter shows that a television used 0.36 kWh in 3.0 hours. What is its average power?', s: ['P = E / t = 0.36 kWh / 3.0 h', '= 0.12 kW', '= 120 W'], e: 'Plug-in meters let you investigate real appliances safely, without opening anything connected to the mains.', h: 'P = E / t.' },
    uz: { p: 'Amaliy: rozetkaga ulanadigan energiya hisoblagichi televizor 3.0 soatda 0.36 kWh sarflaganini koʻrsatadi. Uning oʻrtacha quvvati qancha?', s: ['P = E / t = 0.36 kWh / 3.0 soat', '= 0.12 kW', '= 120 W'], e: 'Rozetka hisoblagichlari tarmoqqa ulangan hech narsani ochmasdan haqiqiy asboblarni xavfsiz tekshirish imkonini beradi.', h: 'P = E / t.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: which rule must you follow when investigating mains appliances in school?', o: ['Never open or rewire mains equipment; take measurements only with approved plug-in meters', 'Remove the plug’s cover to see the wires while it is switched on', 'Touch the pins to check they are live', 'Replace fuses with wire if they blow'], e: 'Mains voltage can kill. Low-voltage supplies are used for all hands-on circuit work.', h: 'Mains can kill.' },
    uz: { p: 'Amaliy: maktabda tarmoq asboblarini tekshirishda qaysi qoidaga amal qilish kerak?', o: ['Tarmoq uskunasini hech qachon ochmaslik yoki qayta ulamaslik; oʻlchashlarni faqat tasdiqlangan rozetka hisoblagichlari bilan bajarish', 'Yoqilgan holda simlarni koʻrish uchun vilka qopqogʻini olib tashlash', 'Kuchlanish ostida ekanini tekshirish uchun shtirlarga tegish', 'Kuyib ketgan saqlagichlarni sim bilan almashtirish'], e: 'Tarmoq kuchlanishi oʻldirishi mumkin. Barcha amaliy zanjir ishlari uchun past kuchlanishli manbalar ishlatiladi.', h: 'Tarmoq oʻldirishi mumkin.' },
  },
  // 22
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The earth wire normally carries current while an appliance is working.', e: 'False. The earth wire only carries current when a fault connects the live wire to the case.', h: 'Only during a fault.' },
    uz: { p: 'Yerga ulash simi odatda asbob ishlayotganda tok oʻtkazadi.', e: 'Notoʻgʻri. Yerga ulash simi faqat nosozlik faza simini korpusga ulaganda tok oʻtkazadi.', h: 'Faqat nosozlikda.' },
  },
  // 23
  {
    t: 'num', a: 4.3, u: 'A', d: 2, tol: 0.02,
    en: { p: 'A 1000 W hair dryer runs on 230 V. What current does it draw?', s: ['I = P / V', '= 1000 / 230', '≈ 4.3 A'], e: 'A 5 A fuse would suit it, if available.', h: 'I = P / V.' },
    uz: { p: '1000 W soch quritgich 230 V da ishlaydi. U qanday tok oladi?', s: ['I = P / V', '= 1000 / 230', '≈ 4.3 A'], e: 'Agar mavjud boʻlsa, unga 5 A saqlagich mos keladi.', h: 'I = P / V.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are thicker cables used for high-power appliances such as electric cookers?', o: ['They have lower resistance, so they do not overheat when carrying large currents', 'They look better', 'They increase the voltage', 'They are cheaper'], e: 'Heating in a cable is I²R. A thick cable has a small R, keeping the heating small even for large I.', h: 'Heating = I²R.' },
    uz: { p: 'Nima uchun elektr plitalar kabi yuqori quvvatli asboblar uchun qalinroq kabellar ishlatiladi?', o: ['Ularning qarshiligi kichikroq, shuning uchun katta tok oʻtkazganda qizib ketmaydi', 'Ular chiroyliroq koʻrinadi', 'Ular kuchlanishni oshiradi', 'Ular arzonroq'], e: 'Kabeldagi qizish I²R. Qalin kabelning R i kichik, bu katta I da ham qizishni kichik saqlaydi.', h: 'Qizish = I²R.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A residual current device (RCD) can protect a person even when the fault current is far too small to blow a fuse.', e: 'True. A fuse responds to many amps; an RCD responds to about 30 mA of leakage, which can be enough to be fatal.', h: 'Milliamps versus amps.' },
    uz: { p: 'Himoya oʻchirish qurilmasi (RCD) nosozlik toki saqlagichni kuydirish uchun juda kichik boʻlsa ham odamni himoya qila oladi.', e: 'Toʻgʻri. Saqlagich koʻp amperga javob beradi; RCD esa oʻlimga olib kelishi mumkin boʻlgan taxminan 30 mA oqishga javob beradi.', h: 'Milliamperlar va amperlar.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is the most dangerous practice?', o: ['Plugging many high-power appliances into one socket with adaptors', 'Using a double-insulated hair dryer', 'Switching off before changing a bulb', 'Using a plug with the correct fuse'], e: 'Overloading one socket draws a large current through it and its wiring, which can overheat and cause a fire.', h: 'Too much current in one place.' },
    uz: { p: 'Quyidagilardan qaysi biri eng xavfli odat?', o: ['Adapterlar bilan bitta rozetkaga koʻp yuqori quvvatli asboblarni ulash', 'Ikki karra izolyatsiyalangan soch quritgichdan foydalanish', 'Lampani almashtirishdan oldin oʻchirish', 'Toʻgʻri saqlagichli vilkadan foydalanish'], e: 'Bitta rozetkani ortiqcha yuklash u va uning simlari orqali katta tok oqizadi, bu qizib ketib, yongʻinga sabab boʻlishi mumkin.', h: 'Bir joyda juda koʻp tok.' },
  },
]);

export const eDomestic: Lesson = {
  id: 'e-domestic',
  title: 'Mains Electricity at Home',
  tagline: 'Wires, fuses and keeping safe',
  level: 2,
  hook: 'The socket in your wall delivers enough energy to boil a kettle in minutes — and enough to kill. Yet you plug things in every day without a second thought. What keeps you safe?',
  teaser: 'Next time: what “230 volts” really means when the voltage keeps changing.',
  concepts: [
    { heading: 'Three wires', body: 'Mains cables have a **live** wire (alternating about 230 V, 50 Hz), a **neutral** wire (near 0 V) that completes the circuit, and an **earth** wire for safety. Appliances are connected in **parallel**, each receiving the full voltage.' },
    { heading: 'Fuses and breakers', body: 'A **fuse** in the live wire melts if the current is too large; a **circuit breaker** trips and can be reset. Choose a rating **just above** the normal current: a 2300 W kettle draws **I = P / V** = 10 A, so it needs a 13 A fuse.' },
    { heading: 'Earthing and insulation', body: 'If a live wire touches an **earthed** metal case, a large current flows to earth and the fuse blows, so the case never stays live. **Double-insulated** appliances have non-conducting cases and need no earth.' },
    { heading: 'RCDs and good habits', body: 'A **residual current device** compares live and neutral currents and cuts the power if about 30 mA leaks — perhaps through a person. Don’t overload sockets, keep water away from mains, and never open mains equipment.' },
  ],
  formulas: [
    {
      name: 'Current drawn by an appliance',
      expr: 'I = P / V',
      vars: [
        { sym: 'I', meaning: 'current', unit: 'A' },
        { sym: 'P', meaning: 'power rating of the appliance', unit: 'W' },
        { sym: 'V', meaning: 'mains voltage (about 230 V)', unit: 'V' },
      ],
      note: 'Choose a fuse just above I. Resistance of a heating element: R = V² / P.',
    },
  ],
  visual: { kind: 'circuit', caption: 'A circuit with a supply and loads. In a home, every appliance is a separate parallel branch with its own switch.' },
  worked: {
    title: 'Choosing a fuse',
    steps: ['Kettle: 2300 W on 230 V', 'I = P / V = 2300 / 230 = 10 A', 'Fuses available: 3 A, 5 A, 13 A — choose 13 A', 'Element resistance: R = V² / P = 23 Ω'],
  },
  objectives: ['Describe the roles of the live, neutral and earth wires', 'Explain how fuses, circuit breakers, earthing, double insulation and RCDs protect people', 'Calculate currents with I = P/V and choose suitable fuses'],
  realWorld: 'Building regulations in many countries now require RCD protection on almost all household sockets, which has greatly reduced deaths from electric shock.',
  questions: domQs.questions,
  review: ['Live (≈230 V AC), neutral (≈0 V), earth (safety).', 'Fuse or breaker in the live wire, rated just above the normal current.', 'Earthed metal cases and double insulation prevent shocks.', 'RCDs cut the power if about 30 mA leaks.'],
};

export const eDomesticUz: LessonPack = {
  c: [
    ['Uchta sim', 'Tarmoq kabellarida **faza** simi (taxminan 230 V, 50 Hz da oʻzgaradi), zanjirni tutashtiruvchi **neytral** sim (0 V ga yaqin) va xavfsizlik uchun **yerga ulash** simi bor. Asboblar **parallel** ulangan va har biri toʻliq kuchlanishni oladi.'],
    ['Saqlagichlar va avtomatlar', 'Faza simidagi **saqlagich** tok juda katta boʻlsa eriydi; **avtomat** oʻchadi va qayta yoqilishi mumkin. Qiymatni odatdagi tokdan **biroz yuqori** tanlang: 2300 W choynak **I = P / V** = 10 A oladi, shuning uchun unga 13 A saqlagich kerak.'],
    ['Yerga ulash va izolyatsiya', 'Agar faza simi **yerga ulangan** metall korpusga tegsa, yerga katta tok oqadi va saqlagich kuyadi, shuning uchun korpus hech qachon kuchlanish ostida qolmaydi. **Ikki karra izolyatsiyalangan** asboblarning korpusi oʻtkazmaydi va ularga yerga ulash kerak emas.'],
    ['RCD lar va yaxshi odatlar', '**Himoya oʻchirish qurilmasi** faza va neytral toklarini solishtiradi va taxminan 30 mA oqib ketsa — ehtimol odam orqali — quvvatni uzadi. Rozetkalarni ortiqcha yuklamang, suvni tarmoqdan uzoq tuting va tarmoq uskunasini hech qachon ochmang.'],
  ],
  f: [{ n: 'Asbob oladigan tok', v: ['tok', 'asbobning nominal quvvati', 'tarmoq kuchlanishi (taxminan 230 V)'], note: 'I dan biroz yuqori saqlagich tanlang. Isitish elementining qarshiligi: R = V² / P.' }],
  cap: 'Manba va yuklamalarga ega zanjir. Uyda har bir asbob oʻz kalitiga ega alohida parallel tarmoq.',
  w: { t: 'Saqlagich tanlash', s: ['Choynak: 230 V da 2300 W', 'I = P / V = 2300 / 230 = 10 A', 'Mavjud saqlagichlar: 3 A, 5 A, 13 A — 13 A ni tanlang', 'Element qarshiligi: R = V² / P = 23 Ω'] },
  obj: ['Faza, neytral va yerga ulash simlarining vazifalarini tavsiflash', 'Saqlagichlar, avtomatlar, yerga ulash, ikki karra izolyatsiya va RCD lar odamlarni qanday himoya qilishini tushuntirish', 'I = P/V bilan toklarni hisoblash va mos saqlagichlarni tanlash'],
  rw: 'Koʻp mamlakatlarda qurilish qoidalari endi deyarli barcha uy rozetkalarida RCD himoyasini talab qiladi, bu elektr tokidan oʻlimlarni sezilarli kamaytirdi.',
  r: ['Faza (≈230 V AC), neytral (≈0 V), yerga ulash (xavfsizlik).', 'Faza simidagi saqlagich yoki avtomat, odatdagi tokdan biroz yuqori qiymatli.', 'Yerga ulangan metall korpuslar va ikki karra izolyatsiya tok urishining oldini oladi.', 'RCD lar taxminan 30 mA oqsa quvvatni uzadi.'],
  hk: 'Devoringizdagi rozetka choynakni bir necha daqiqada qaynatishga yetarli — va oʻldirishga yetarli — energiya beradi. Lekin siz har kuni oʻylab ham oʻtirmay asboblarni ulaysiz. Sizni nima himoya qiladi?',
  tz: 'Keyingi safar: kuchlanish doim oʻzgarib turganda “230 volt” aslida nimani anglatadi.',
  q: domQs.uz,
};

// ─────────────────────────────── Alternating Current and rms Values ───────────────────────────────

const acQs = bank('e-ac-rms', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is alternating current (AC)?', o: ['Current that repeatedly reverses direction', 'Current that flows steadily one way', 'Current from a battery', 'Current that flows only in short bursts'], e: 'Mains AC reverses 100 times a second (50 complete cycles), following a sine-wave pattern.', h: 'It alternates in direction.' },
    uz: { p: 'Oʻzgaruvchan tok (AC) nima?', o: ['Yoʻnalishini qayta-qayta oʻzgartiradigan tok', 'Bir tomonga barqaror oqadigan tok', 'Batareyadan keladigan tok', 'Faqat qisqa portlashlarda oqadigan tok'], e: 'Tarmoq oʻzgaruvchan toki sinusoida boʻyicha soniyasiga 100 marta yoʻnalishini oʻzgartiradi (50 ta toʻliq davr).', h: 'U yoʻnalishini almashtiradi.' },
  },
  // 2
  {
    t: 'num', a: 230, u: 'V', d: 2, tol: 0.01,
    en: { p: 'The mains voltage peaks at 325 V. What is its root-mean-square (rms) value?', s: ['V_rms = V₀ / √2', '= 325 / 1.414', '≈ 230 V'], e: 'The “230 V” on appliances is the rms value — the peak is much higher.', h: 'Divide the peak by √2.' },
    uz: { p: 'Tarmoq kuchlanishining choʻqqisi 325 V. Uning oʻrtacha kvadratik (rms) qiymati qancha?', s: ['V_rms = V₀ / √2', '= 325 / 1.414', '≈ 230 V'], e: 'Asboblardagi “230 V” — rms qiymat; choʻqqi ancha yuqori.', h: 'Choʻqqini √2 ga boʻling.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the rms value of an alternating voltage mean?', o: ['The steady DC voltage that would give the same heating effect in a resistor', 'The highest voltage reached', 'The average voltage over a cycle, which is zero', 'The voltage at the instant the switch is pressed'], e: '230 V rms AC heats a kettle element exactly as fast as 230 V DC would.', h: 'Equivalent heating.' },
    uz: { p: 'Oʻzgaruvchan kuchlanishning rms qiymati nimani anglatadi?', o: ['Rezistorda bir xil issiqlik taʼsirini beradigan barqaror doimiy kuchlanish', 'Erishilgan eng yuqori kuchlanish', 'Davr boʻyicha oʻrtacha kuchlanish, u nolga teng', 'Kalit bosilgan lahzadagi kuchlanish'], e: '230 V rms oʻzgaruvchan kuchlanish choynak elementini 230 V doimiy kuchlanish kabi aynan shunchalik tez isitadi.', h: 'Teng issiqlik taʼsiri.' },
  },
  // 4
  {
    t: 'num', a: 325, u: 'V', d: 2, tol: 0.01,
    en: { p: 'A supply is rated 230 V rms. What is its peak voltage?', s: ['V₀ = √2 × V_rms', '= 1.414 × 230', '≈ 325 V'], e: 'Insulation must withstand the peak, not just the rms value.', h: 'Multiply by √2.' },
    uz: { p: 'Manba 230 V rms ga moʻljallangan. Uning choʻqqi kuchlanishi qancha?', s: ['V₀ = √2 × V_rms', '= 1.414 × 230', '≈ 325 V'], e: 'Izolyatsiya faqat rms qiymatga emas, choʻqqiga ham bardosh berishi kerak.', h: '√2 ga koʻpaytiring.' },
  },
  // 5
  {
    t: 'num', a: 650, u: 'V', d: 1, tol: 0.01,
    en: { p: 'What is the peak-to-peak voltage of a supply that peaks at 325 V?', s: ['V_pp = 2 × V₀', '= 2 × 325', '= 650 V'], e: 'From +325 V to −325 V is a total swing of 650 V.', h: 'Twice the peak.' },
    uz: { p: 'Choʻqqisi 325 V boʻlgan manbaning choʻqqidan-choʻqqigacha kuchlanishi qancha?', s: ['V_pp = 2 × V₀', '= 2 × 325', '= 650 V'], e: '+325 V dan −325 V gacha — umumiy 650 V tebranish.', h: 'Choʻqqining ikki baravari.' },
  },
  // 6
  {
    t: 'num', a: 20, u: 'ms', d: 1,
    en: { p: 'Mains AC has a frequency of 50 Hz. What is the period, in milliseconds?', s: ['T = 1 / f', '= 1 / 50 = 0.020 s', '= 20 ms'], e: 'Each complete cycle — positive half then negative half — lasts 20 ms.', h: 'T = 1 / f.' },
    uz: { p: 'Tarmoq oʻzgaruvchan tokining chastotasi 50 Hz. Davri millisekundlarda qancha?', s: ['T = 1 / f', '= 1 / 50 = 0.020 s', '= 20 ms'], e: 'Har bir toʻliq davr — musbat yarim, soʻng manfiy yarim — 20 ms davom etadi.', h: 'T = 1 / f.' },
  },
  // 7
  {
    t: 'num', a: 1.41, u: 'A', d: 2, tol: 0.02,
    en: { p: 'An alternating current has a peak value of 2.0 A. What is its rms value?', s: ['I_rms = I₀ / √2', '= 2.0 / 1.414', '≈ 1.41 A'], e: 'The same √2 factor applies to current as to voltage for sine-wave AC.', h: 'Divide by √2.' },
    uz: { p: 'Oʻzgaruvchan tokning choʻqqi qiymati 2.0 A. Uning rms qiymati qancha?', s: ['I_rms = I₀ / √2', '= 2.0 / 1.414', '≈ 1.41 A'], e: 'Sinusoidal oʻzgaruvchan tok uchun xuddi shu √2 koʻpaytuvchi kuchlanish kabi tokka ham tegishli.', h: '√2 ga boʻling.' },
  },
  // 8
  {
    t: 'num', a: 1058, u: 'W', d: 2, tol: 0.01,
    en: { p: 'A 50 Ω heater is connected to 230 V rms. What is its average power?', s: ['P = V_rms² / R', '= 230² / 50 = 52 900 / 50', '= 1058 W'], e: 'Using rms values, the usual DC power formulas give the average AC power.', h: 'Use the rms voltage.' },
    uz: { p: '50 Ω isitgich 230 V rms ga ulangan. Uning oʻrtacha quvvati qancha?', s: ['P = V_rms² / R', '= 230² / 50 = 52 900 / 50', '= 1058 W'], e: 'rms qiymatlardan foydalanganda odatiy doimiy tok quvvat formulalari oʻrtacha oʻzgaruvchan tok quvvatini beradi.', h: 'rms kuchlanishdan foydalaning.' },
  },
  // 9
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The average (mean) value of a sine-wave AC voltage over a whole cycle is zero.', e: 'True. It is positive for half the cycle and equally negative for the other half — which is why the rms value is used instead.', h: 'Positive half cancels negative half.' },
    uz: { p: 'Sinusoidal oʻzgaruvchan kuchlanishning butun davr boʻyicha oʻrtacha qiymati nolga teng.', e: 'Toʻgʻri. U davrning yarmida musbat va qolgan yarmida xuddi shunchalik manfiy — shuning uchun uning oʻrniga rms qiymat ishlatiladi.', h: 'Musbat yarim manfiy yarimni yoʻqotadi.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the rms value, not the average, used to describe AC?', o: ['Heating depends on V², which is always positive, so its average is not zero; the rms gives the equivalent DC heating', 'The rms is always zero', 'The average is too large', 'AC cannot heat anything'], e: 'Squaring removes the sign, averaging gives the mean power, and the square root brings us back to a voltage: root-mean-square.', h: 'Square, mean, root.' },
    uz: { p: 'Nima uchun oʻzgaruvchan tokni tasvirlash uchun oʻrtacha emas, rms qiymat ishlatiladi?', o: ['Isitish V² ga bogʻliq, u doim musbat, shuning uchun uning oʻrtachasi nol emas; rms teng doimiy tok isitishini beradi', 'rms doim nolga teng', 'Oʻrtacha juda katta', 'Oʻzgaruvchan tok hech narsani isita olmaydi'], e: 'Kvadratga oshirish ishorani yoʻqotadi, oʻrtachalash oʻrtacha quvvatni beradi, kvadrat ildiz esa bizni kuchlanishga qaytaradi: oʻrtacha kvadratik.', h: 'Kvadrat, oʻrtacha, ildiz.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a 12 V rms AC supply. Which line is wrong?', lines: ['The voltage keeps reversing direction', 'The rms value is 12 V', 'So the voltage never goes above 12 V', 'It heats a resistor as much as 12 V DC would'], e: 'The PEAK is √2 × 12 ≈ 17 V. The voltage swings well above the rms value for part of each cycle.', h: 'Peak versus rms.' },
    uz: { p: 'Oʻquvchi 12 V rms oʻzgaruvchan tok manbaini tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Kuchlanish doim yoʻnalishini oʻzgartiradi', 'rms qiymat 12 V', 'Demak kuchlanish hech qachon 12 V dan oshmaydi', 'U rezistorni 12 V doimiy kuchlanish kabi isitadi'], e: 'CHOʻQQI √2 × 12 ≈ 17 V. Har bir davrning bir qismida kuchlanish rms qiymatdan ancha yuqoriga koʻtariladi.', h: 'Choʻqqi va rms.' },
  },
  // 12
  {
    t: 'match', d: 2,
    en: { p: 'Match each oscilloscope measurement with what it gives you.', pairs: [['Height from the centre line to the top of the wave', 'the peak voltage'], ['Height from the bottom to the top of the wave', 'the peak-to-peak voltage'], ['Horizontal length of one complete wave', 'the period'], ['One divided by the period', 'the frequency']], e: 'The vertical scale is in volts per division; the horizontal time base is in seconds per division.', h: 'Vertical gives voltage; horizontal gives time.' },
    uz: { p: 'Har bir ossillograf oʻlchashini u beradigan narsa bilan moslang.', pairs: [['Markaziy chiziqdan toʻlqin choʻqqisigacha balandlik', 'choʻqqi kuchlanish'], ['Toʻlqin pastidan choʻqqisigacha balandlik', 'choʻqqidan-choʻqqigacha kuchlanish'], ['Bitta toʻliq toʻlqinning gorizontal uzunligi', 'davr'], ['Birni davrga boʻlish', 'chastota']], e: 'Vertikal shkala boʻlinmaga volt hisobida; gorizontal vaqt yoyilmasi boʻlinmaga soniya hisobida.', h: 'Vertikal kuchlanishni, gorizontal vaqtni beradi.' },
  },
  // 13
  {
    t: 'num', a: 100, u: 'Hz', d: 2,
    en: { p: 'On an oscilloscope set to 2 ms per division, one complete wave spans 5 divisions. What is the frequency?', s: ['T = 5 × 2 ms = 10 ms = 0.010 s', 'f = 1 / T = 1 / 0.010', '= 100 Hz'], e: 'Reading across several waves and dividing improves accuracy.', h: 'Period first, then f = 1/T.' },
    uz: { p: 'Boʻlinmaga 2 ms ga sozlangan ossillografda bitta toʻliq toʻlqin 5 ta boʻlinmani egallaydi. Chastota qancha?', s: ['T = 5 × 2 ms = 10 ms = 0.010 s', 'f = 1 / T = 1 / 0.010', '= 100 Hz'], e: 'Bir nechta toʻlqin boʻylab oʻqib, boʻlish aniqlikni oshiradi.', h: 'Avval davr, soʻng f = 1/T.' },
  },
  // 14
  {
    t: 'fill', a: 1.414, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'For a sine wave, the peak value is the rms value multiplied by √2, which is about ___.', e: '√2 ≈ 1.414 — the square root of two.', h: 'The square root of 2.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Sinusoida uchun choʻqqi qiymat rms qiymatning √2 ga koʻpaytmasi, bu taxminan ___.', e: '√2 ≈ 1.414 — ikkining kvadrat ildizi.', h: '2 ning kvadrat ildizi.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On an oscilloscope, how does a DC trace from a battery differ from an AC trace?', o: ['DC is a flat horizontal line above or below the centre; AC is a wave crossing the centre line', 'DC is a wave and AC is flat', 'They look identical', 'DC shows no trace'], e: 'A steady voltage stays at one level; an alternating one goes up and down through zero.', h: 'Steady versus alternating.' },
    uz: { p: 'Ossillografda batareyadan kelgan doimiy tok izi oʻzgaruvchan tok izidan qanday farq qiladi?', o: ['Doimiy tok markazdan yuqorida yoki pastda yassi gorizontal chiziq; oʻzgaruvchan tok markaziy chiziqni kesib oʻtadigan toʻlqin', 'Doimiy tok toʻlqin, oʻzgaruvchan tok esa yassi', 'Ular bir xil koʻrinadi', 'Doimiy tok iz koʻrsatmaydi'], e: 'Barqaror kuchlanish bir darajada qoladi; oʻzgaruvchani noldan oʻtib yuqori-pastga boradi.', h: 'Barqaror va oʻzgaruvchan.' },
  },
  // 16
  {
    t: 'num', a: 1, u: 'A', d: 2,
    en: { p: 'A lamp is rated 12 V, 12 W and runs on 12 V rms AC. What rms current flows?', s: ['I_rms = P / V_rms', '= 12 / 12', '= 1 A'], e: 'With rms values the lamp behaves exactly as it would on 12 V DC.', h: 'I = P / V with rms values.' },
    uz: { p: 'Lampa 12 V, 12 W ga moʻljallangan va 12 V rms oʻzgaruvchan tokda ishlaydi. Qanday rms tok oqadi?', s: ['I_rms = P / V_rms', '= 12 / 12', '= 1 A'], e: 'rms qiymatlarda lampa 12 V doimiy tokdagidek aynan bir xil ishlaydi.', h: 'rms qiymatlar bilan I = P / V.' },
  },
  // 17
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A 230 V rms supply delivers the same peak voltage as a 230 V battery.', e: 'False. The AC peaks at about 325 V; the battery stays at 230 V. They only give the same AVERAGE heating.', h: 'Peak = √2 × rms.' },
    uz: { p: '230 V rms manba 230 V batareya bilan bir xil choʻqqi kuchlanish beradi.', e: 'Notoʻgʻri. Oʻzgaruvchan tok taxminan 325 V gacha choʻqqiga chiqadi; batareya 230 V da qoladi. Ular faqat bir xil OʻRTACHA isitishni beradi.', h: 'Choʻqqi = √2 × rms.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why is electricity distributed as AC rather than DC?', o: ['AC voltages can be easily stepped up and down with transformers, which makes efficient long-distance transmission possible', 'AC is safer to touch', 'AC never loses energy', 'DC cannot light lamps'], e: 'Transformers only work with changing currents. High-voltage transmission greatly reduces energy losses in the cables.', h: 'Transformers need AC.' },
    uz: { p: 'Nima uchun elektr doimiy emas, oʻzgaruvchan tok sifatida taqsimlanadi?', o: ['Oʻzgaruvchan kuchlanishni transformatorlar bilan osongina oshirish va pasaytirish mumkin, bu uzoq masofaga samarali uzatishni imkonli qiladi', 'Oʻzgaruvchan tokka tegish xavfsizroq', 'Oʻzgaruvchan tok hech qachon energiya yoʻqotmaydi', 'Doimiy tok lampalarni yoqa olmaydi'], e: 'Transformatorlar faqat oʻzgaruvchan toklar bilan ishlaydi. Yuqori kuchlanishli uzatish kabellardagi energiya yoʻqotishlarini keskin kamaytiradi.', h: 'Transformatorlarga oʻzgaruvchan tok kerak.' },
  },
  // 19
  {
    t: 'num', a: 2113, u: 'W', d: 3, tol: 0.01,
    en: { p: 'The 50 Ω heater on 230 V rms reaches a peak voltage of 325 V. What is its peak instantaneous power?', s: ['P_peak = V₀² / R = 325² / 50', '= 105 625 / 50', '≈ 2113 W'], e: 'The power swings between zero and about 2113 W a hundred times a second; its average, 1058 W, is half the peak.', h: 'Use the peak voltage.' },
    uz: { p: '230 V rms dagi 50 Ω isitgich 325 V choʻqqi kuchlanishga yetadi. Uning choʻqqi oniy quvvati qancha?', s: ['P_choʻqqi = V₀² / R = 325² / 50', '= 105 625 / 50', '≈ 2113 W'], e: 'Quvvat soniyasiga yuz marta nol va taxminan 2113 W orasida tebranadi; uning oʻrtachasi 1058 W — choʻqqining yarmi.', h: 'Choʻqqi kuchlanishdan foydalaning.' },
  },
  // 20
  {
    t: 'num', a: 14.1, u: 'V', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: an oscilloscope set to 5 V per division shows an AC wave whose peaks are 4 divisions above the centre line. What is the rms voltage?', s: ['V₀ = 4 × 5 = 20 V', 'V_rms = 20 / 1.414', '≈ 14.1 V'], e: 'A multimeter on its AC range should read about 14 V, confirming the √2 relationship.', h: 'Peak from the screen, then divide by √2.' },
    uz: { p: 'Amaliy: boʻlinmaga 5 V ga sozlangan ossillograf choʻqqilari markaziy chiziqdan 4 boʻlinma yuqorida boʻlgan oʻzgaruvchan tok toʻlqinini koʻrsatadi. rms kuchlanish qancha?', s: ['V₀ = 4 × 5 = 20 V', 'V_rms = 20 / 1.414', '≈ 14.1 V'], e: 'Oʻzgaruvchan tok diapazonidagi multimetr taxminan 14 V koʻrsatishi kerak, bu √2 bogʻliqligini tasdiqlaydi.', h: 'Ekrandan choʻqqi, soʻng √2 ga boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is it more accurate to measure the peak-to-peak height on the oscilloscope and halve it, rather than measuring the peak from the centre line?', o: ['The trace may not be exactly centred, and a larger measured height has a smaller percentage error', 'The centre line is invisible', 'Halving changes the frequency', 'The peak is always zero'], e: 'Measuring from top to bottom avoids needing to know exactly where zero is, and doubles the distance you measure.', h: 'Bigger measurement, no zero needed.' },
    uz: { p: 'Amaliy: nima uchun choʻqqini markaziy chiziqdan oʻlchash oʻrniga ossillografda choʻqqidan-choʻqqigacha balandlikni oʻlchab, ikkiga boʻlish aniqroq?', o: ['Iz aynan markazda boʻlmasligi mumkin, kattaroq oʻlchangan balandlikning foiz xatosi esa kichikroq', 'Markaziy chiziq koʻrinmaydi', 'Ikkiga boʻlish chastotani oʻzgartiradi', 'Choʻqqi doim nolga teng'], e: 'Yuqoridan pastgacha oʻlchash nol aynan qayerdaligini bilish zaruratini yoʻqotadi va oʻlchanadigan masofani ikki baravar oshiradi.', h: 'Kattaroq oʻlchash, nol kerak emas.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Mains AC in Uzbekistan completes 50 cycles every second.', e: 'True. Its frequency is 50 Hz, so each cycle takes 20 ms.', h: 'f = 50 Hz.' },
    uz: { p: 'Oʻzbekistondagi tarmoq oʻzgaruvchan toki har soniyada 50 ta davrni yakunlaydi.', e: 'Toʻgʻri. Uning chastotasi 50 Hz, shuning uchun har bir davr 20 ms oladi.', h: 'f = 50 Hz.' },
  },
  // 23
  {
    t: 'num', a: 8.49, u: 'V', d: 2, tol: 0.02,
    en: { p: 'A transformer gives 6.0 V rms. What is its peak output voltage?', s: ['V₀ = √2 × V_rms', '= 1.414 × 6.0', '≈ 8.49 V'], e: 'Components fed from this supply must cope with about 8.5 V at the peaks.', h: 'Multiply by √2.' },
    uz: { p: 'Transformator 6.0 V rms beradi. Uning choʻqqi chiqish kuchlanishi qancha?', s: ['V₀ = √2 × V_rms', '= 1.414 × 6.0', '≈ 8.49 V'], e: 'Bu manbadan taʼminlanadigan komponentlar choʻqqilarda taxminan 8.5 V ga bardosh berishi kerak.', h: '√2 ga koʻpaytiring.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A filament lamp on 50 Hz AC does not visibly flicker. Why not?', o: ['The filament stays hot between the 100 current peaks per second, and the eye cannot follow such fast changes', 'The current never changes', 'The lamp converts AC to DC', 'Lamps only work on DC'], e: 'A filament cools very little in a hundredth of a second. Some LED lamps without smoothing can flicker noticeably on camera, though.', h: 'Too fast to see.' },
    uz: { p: '50 Hz oʻzgaruvchan tokdagi choʻgʻlanma lampa koʻrinarli miltillamaydi. Nima uchun?', o: ['Tola soniyadagi 100 ta tok choʻqqisi orasida issiq qoladi va koʻz bunday tez oʻzgarishlarni kuzata olmaydi', 'Tok hech qachon oʻzgarmaydi', 'Lampa oʻzgaruvchan tokni doimiyga aylantiradi', 'Lampalar faqat doimiy tokda ishlaydi'], e: 'Tola soniyaning yuzdan birida juda kam soviydi. Lekin silliqlashsiz baʼzi LED lampalar kamerada sezilarli miltillashi mumkin.', h: 'Koʻrish uchun juda tez.' },
  },
  // 25
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the rms voltage from an oscilloscope trace in order.', items: ['Note the volts-per-division setting', 'Measure the peak-to-peak height in divisions', 'Convert to volts and halve it to get the peak V₀', 'Divide V₀ by √2'], e: 'This gives the rms value, which a multimeter on its AC range would display directly.', h: 'Scale, measure, peak, divide.' },
    uz: { p: 'Ossillograf izidan rms kuchlanishni topish bosqichlarini tartiblang.', items: ['Boʻlinmaga volt sozlamasini yozib olish', 'Choʻqqidan-choʻqqigacha balandlikni boʻlinmalarda oʻlchash', 'Voltga aylantirib, choʻqqi V₀ ni olish uchun ikkiga boʻlish', 'V₀ ni √2 ga boʻlish'], e: 'Bu oʻzgaruvchan tok diapazonidagi multimetr bevosita koʻrsatadigan rms qiymatni beradi.', h: 'Shkala, oʻlchash, choʻqqi, boʻlish.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Ordinary voltmeters and ammeters set to AC display rms values.', e: 'True. That is why a socket reads about 230 V on a meter, even though the voltage peaks at about 325 V.', h: 'Meters show the useful value.' },
    uz: { p: 'Oʻzgaruvchan tokka sozlangan oddiy voltmetr va ampermetrlar rms qiymatlarni koʻrsatadi.', e: 'Toʻgʻri. Shuning uchun kuchlanish taxminan 325 V gacha choʻqqiga chiqsa ham, rozetka oʻlchagichda taxminan 230 V koʻrsatadi.', h: 'Oʻlchagichlar foydali qiymatni koʻrsatadi.' },
  },
]);

export const eAcRms: Lesson = {
  id: 'e-ac-rms',
  title: 'Alternating Current and rms Values',
  tagline: 'What “230 volts” really means',
  level: 3,
  hook: 'The mains voltage in your home swings from +325 V to −325 V and back fifty times every second. So why does every label say 230 V?',
  teaser: 'Next time: why power lines run at hundreds of thousands of volts.',
  concepts: [
    { heading: 'Alternating current', body: '**AC** repeatedly reverses direction, following a sine wave. Mains has a frequency of **50 Hz** (period 20 ms). Its average over a whole cycle is **zero**, so we need another way to describe its size.' },
    { heading: 'Peak and rms', body: 'The **peak** V₀ is the highest value; the **peak-to-peak** is 2V₀. The **rms** value is the steady DC voltage that gives the **same heating**: for a sine wave **V_rms = V₀ / √2**. Mains: 325 V peak, **230 V rms**.' },
    { heading: 'Power with AC', body: 'Using rms values, the DC formulas give the **average power**: **P = V_rms I_rms = V_rms² / R**. A 50 Ω heater on 230 V rms averages 1058 W, although the instantaneous power swings between 0 and twice that.' },
    { heading: 'Measuring AC', body: 'On an **oscilloscope**, the vertical scale (volts per division) gives V₀; the horizontal time base gives the period and **f = 1/T**. AC meters display **rms** values directly.' },
  ],
  formulas: [
    {
      name: 'rms value of a sine wave',
      expr: 'V_rms = V₀ / √2',
      vars: [
        { sym: 'V_rms', meaning: 'root-mean-square voltage', unit: 'V' },
        { sym: 'V₀', meaning: 'peak voltage', unit: 'V' },
      ],
      note: 'Likewise I_rms = I₀ / √2. Average power P = V_rms I_rms.',
    },
  ],
  visual: { kind: 'generator', caption: 'A coil turning in a magnetic field produces a voltage that rises, falls and reverses — the sine wave of alternating current.' },
  worked: {
    title: 'Mains voltage',
    steps: ['Peak V₀ = 325 V', 'V_rms = 325 / √2 ≈ 230 V', 'Peak-to-peak = 650 V; period = 1/50 = 20 ms', 'A 50 Ω heater: P = 230² / 50 ≈ 1058 W on average'],
  },
  objectives: ['Distinguish peak, peak-to-peak and rms values of an alternating voltage', 'Use V_rms = V₀/√2 and calculate average power', 'Read peak voltage and frequency from an oscilloscope trace'],
  realWorld: 'Electricians’ meters display rms values, but cable insulation and components are always rated for the higher peak voltage, so they never break down at the top of each cycle.',
  questions: acQs.questions,
  review: ['AC reverses direction; mains is 50 Hz.', 'V_rms = V₀ / √2: mains is 325 V peak, 230 V rms.', 'rms gives the same heating as DC; P = V_rms² / R.', 'Oscilloscope: V₀ from the height, f from the period.'],
};

export const eAcRmsUz: LessonPack = {
  c: [
    ['Oʻzgaruvchan tok', '**Oʻzgaruvchan tok** sinusoida boʻyicha qayta-qayta yoʻnalishini oʻzgartiradi. Tarmoq chastotasi **50 Hz** (davri 20 ms). Uning butun davr boʻyicha oʻrtachasi **nol**, shuning uchun uning kattaligini tasvirlashning boshqa usuli kerak.'],
    ['Choʻqqi va rms', '**Choʻqqi** V₀ — eng yuqori qiymat; **choʻqqidan-choʻqqigacha** — 2V₀. **rms** qiymat — **bir xil isitishni** beradigan barqaror doimiy kuchlanish: sinusoida uchun **V_rms = V₀ / √2**. Tarmoq: 325 V choʻqqi, **230 V rms**.'],
    ['Oʻzgaruvchan tokda quvvat', 'rms qiymatlardan foydalanganda doimiy tok formulalari **oʻrtacha quvvatni** beradi: **P = V_rms I_rms = V_rms² / R**. 230 V rms dagi 50 Ω isitgich oʻrtacha 1058 W beradi, garchi oniy quvvat 0 va uning ikki baravari orasida tebransa ham.'],
    ['Oʻzgaruvchan tokni oʻlchash', '**Ossillografda** vertikal shkala (boʻlinmaga volt) V₀ ni beradi; gorizontal vaqt yoyilmasi davrni va **f = 1/T** ni beradi. Oʻzgaruvchan tok oʻlchagichlari **rms** qiymatlarni bevosita koʻrsatadi.'],
  ],
  f: [{ n: 'Sinusoidaning rms qiymati', v: ['oʻrtacha kvadratik kuchlanish', 'choʻqqi kuchlanish'], note: 'Xuddi shunday I_rms = I₀ / √2. Oʻrtacha quvvat P = V_rms I_rms.' }],
  cap: 'Magnit maydonda aylanayotgan gʻaltak koʻtariladigan, tushadigan va yoʻnalishini oʻzgartiradigan kuchlanish hosil qiladi — oʻzgaruvchan tokning sinusoidasi.',
  w: { t: 'Tarmoq kuchlanishi', s: ['Choʻqqi V₀ = 325 V', 'V_rms = 325 / √2 ≈ 230 V', 'Choʻqqidan-choʻqqigacha = 650 V; davr = 1/50 = 20 ms', '50 Ω isitgich: oʻrtacha P = 230² / 50 ≈ 1058 W'] },
  obj: ['Oʻzgaruvchan kuchlanishning choʻqqi, choʻqqidan-choʻqqigacha va rms qiymatlarini farqlash', 'V_rms = V₀/√2 dan foydalanish va oʻrtacha quvvatni hisoblash', 'Ossillograf izidan choʻqqi kuchlanish va chastotani oʻqish'],
  rw: 'Elektriklarning oʻlchagichlari rms qiymatlarni koʻrsatadi, lekin kabel izolyatsiyasi va komponentlar doim yuqoriroq choʻqqi kuchlanishga moʻljallanadi, shunda ular har bir davr choʻqqisida teshilmaydi.',
  r: ['Oʻzgaruvchan tok yoʻnalishini oʻzgartiradi; tarmoq 50 Hz.', 'V_rms = V₀ / √2: tarmoq 325 V choʻqqi, 230 V rms.', 'rms doimiy tok bilan bir xil isitishni beradi; P = V_rms² / R.', 'Ossillograf: balandlikdan V₀, davrdan f.'],
  hk: 'Uyingizdagi tarmoq kuchlanishi har soniyada ellik marta +325 V dan −325 V gacha va orqaga tebranadi. Unda nima uchun har bir yorliqda 230 V deb yozilgan?',
  tz: 'Keyingi safar: nima uchun elektr uzatish liniyalari yuz minglab voltda ishlaydi.',
  q: acQs.uz,
};

// ─────────────────────────────── Power Transmission ───────────────────────────────

const txQs = bank('e-transmission', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why is electricity transmitted across the country at very high voltages?', o: ['For the same power, a higher voltage means a smaller current, so much less energy is wasted heating the cables', 'High voltage travels faster', 'Homes need very high voltages', 'High voltage makes cables lighter'], e: 'P = VI: raising V lowers I. The heating loss in the cables is I²R, so it falls dramatically.', h: 'P = VI and loss = I²R.' },
    uz: { p: 'Nima uchun elektr butun mamlakat boʻylab juda yuqori kuchlanishlarda uzatiladi?', o: ['Bir xil quvvat uchun yuqoriroq kuchlanish kichikroq tokni bildiradi, shuning uchun kabellarni qizdirishga ancha kam energiya isrof boʻladi', 'Yuqori kuchlanish tezroq tarqaladi', 'Uylarga juda yuqori kuchlanish kerak', 'Yuqori kuchlanish kabellarni yengilroq qiladi'], e: 'P = VI: V ni oshirish I ni kamaytiradi. Kabellardagi qizish yoʻqotishi I²R, shuning uchun u keskin kamayadi.', h: 'P = VI va yoʻqotish = I²R.' },
  },
  // 2
  {
    t: 'num', a: 100, u: 'A', d: 2,
    en: { p: 'A power station sends 1.0 MW along a line at 10 kV. What current flows in the line?', s: ['I = P / V', '= 1.0 × 10⁶ / 1.0 × 10⁴', '= 100 A'], e: 'A large current for a single line — which will waste a lot of energy.', h: 'I = P / V.' },
    uz: { p: 'Elektr stansiyasi liniya boʻylab 10 kV da 1.0 MW yuboradi. Liniyada qanday tok oqadi?', s: ['I = P / V', '= 1.0 × 10⁶ / 1.0 × 10⁴', '= 100 A'], e: 'Bitta liniya uchun katta tok — u koʻp energiya isrof qiladi.', h: 'I = P / V.' },
  },
  // 3
  {
    t: 'num', a: 50, u: 'kW', d: 2,
    en: { p: 'That 100 A flows through cables with a total resistance of 5.0 Ω. How much power is lost as heat?', s: ['P_loss = I² R', '= 100² × 5.0 = 50 000 W', '= 50 kW'], e: 'Five percent of the 1 MW sent is wasted before it reaches anyone.', h: 'P_loss = I²R.' },
    uz: { p: 'Oʻsha 100 A umumiy qarshiligi 5.0 Ω boʻlgan kabellar orqali oqadi. Qancha quvvat issiqlik sifatida yoʻqoladi?', s: ['P_yoʻq = I² R', '= 100² × 5.0 = 50 000 W', '= 50 kW'], e: 'Yuborilgan 1 MW ning besh foizi hech kimga yetmasdan isrof boʻladi.', h: 'P_yoʻq = I²R.' },
  },
  // 4
  {
    t: 'num', a: 2.5, u: 'A', d: 2,
    en: { p: 'The same 1.0 MW is now sent at 400 kV. What current flows?', s: ['I = P / V', '= 1.0 × 10⁶ / 4.0 × 10⁵', '= 2.5 A'], e: 'Forty times the voltage gives a fortieth of the current.', h: 'I = P / V.' },
    uz: { p: 'Oʻsha 1.0 MW endi 400 kV da yuboriladi. Qanday tok oqadi?', s: ['I = P / V', '= 1.0 × 10⁶ / 4.0 × 10⁵', '= 2.5 A'], e: 'Qirq baravar kuchlanish tokning qirqdan birini beradi.', h: 'I = P / V.' },
  },
  // 5
  {
    t: 'num', a: 31.25, u: 'W', d: 2, tol: 0.01,
    en: { p: 'With 2.5 A in the same 5.0 Ω cables, how much power is lost?', s: ['P_loss = I² R', '= 2.5² × 5.0', '= 31.25 W'], e: 'From 50 000 W down to about 31 W — less than the power of a single light bulb.', h: 'P_loss = I²R.' },
    uz: { p: 'Oʻsha 5.0 Ω kabellarda 2.5 A boʻlganda qancha quvvat yoʻqoladi?', s: ['P_yoʻq = I² R', '= 2.5² × 5.0', '= 31.25 W'], e: '50 000 W dan taxminan 31 W gacha — bitta lampa quvvatidan ham kam.', h: 'P_yoʻq = I²R.' },
  },
  // 6
  {
    t: 'num', a: 1600, u: '', d: 3,
    en: { p: 'Raising the transmission voltage by a factor of 40 reduces the current by 40. By what factor does the power loss fall?', s: ['P_loss ∝ I²', 'Factor = 40²', '= 1600'], e: 'Because the loss depends on the square of the current, raising the voltage is extraordinarily effective.', h: 'Square the factor.' },
    uz: { p: 'Uzatish kuchlanishini 40 baravar oshirish tokni 40 baravar kamaytiradi. Quvvat yoʻqotishi necha baravar kamayadi?', s: ['P_yoʻq ∝ I²', 'Koʻpaytuvchi = 40²', '= 1600'], e: 'Yoʻqotish tok kvadratiga bogʻliq boʻlgani uchun kuchlanishni oshirish gʻoyat samarali.', h: 'Koʻpaytuvchini kvadratga oshiring.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the transmission voltage (for the same power and cables) reduces the energy lost in the cables to a quarter.', e: 'True. The current halves, and the loss I²R falls by 2² = 4.', h: 'Loss ∝ I².' },
    uz: { p: 'Uzatish kuchlanishini ikki baravar oshirish (bir xil quvvat va kabellar uchun) kabellarda yoʻqotiladigan energiyani choraklikka kamaytiradi.', e: 'Toʻgʻri. Tok ikki baravar kamayadi va yoʻqotish I²R 2² = 4 baravar kamayadi.', h: 'Yoʻqotish ∝ I².' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of the electricity grid with its job.', pairs: [['Generator at the power station', 'produces AC at about 25 kV'], ['Step-up transformer', 'raises the voltage to hundreds of kilovolts'], ['Overhead transmission lines', 'carry the power long distances at high voltage'], ['Step-down transformers', 'lower the voltage to 230 V for homes']], e: 'The voltage is raised for the journey and lowered again for safe use.', h: 'Generate, step up, transmit, step down.' },
    uz: { p: 'Elektr tarmogʻining har bir qismini vazifasi bilan moslang.', pairs: [['Elektr stansiyasidagi generator', 'taxminan 25 kV da oʻzgaruvchan tok ishlab chiqaradi'], ['Oshiruvchi transformator', 'kuchlanishni yuzlab kilovoltgacha oshiradi'], ['Havo uzatish liniyalari', 'quvvatni uzoq masofalarga yuqori kuchlanishda olib boradi'], ['Pasaytiruvchi transformatorlar', 'uylar uchun kuchlanishni 230 V gacha pasaytiradi']], e: 'Kuchlanish yoʻl uchun oshiriladi va xavfsiz foydalanish uchun yana pasaytiriladi.', h: 'Ishlab chiqarish, oshirish, uzatish, pasaytirish.' },
  },
  // 9
  {
    t: 'num', a: 16, u: '', d: 2,
    en: { p: 'A step-up transformer raises 25 kV to 400 kV. What is its turns ratio N_s / N_p?', s: ['N_s / N_p = V_s / V_p', '= 400 / 25', '= 16'], e: 'The secondary coil has 16 times as many turns as the primary.', h: 'Turns ratio = voltage ratio.' },
    uz: { p: 'Oshiruvchi transformator 25 kV ni 400 kV gacha oshiradi. Uning oʻramlar nisbati N_s / N_p qancha?', s: ['N_s / N_p = V_s / V_p', '= 400 / 25', '= 16'], e: 'Ikkilamchi gʻaltakda birlamchidan 16 baravar koʻp oʻram bor.', h: 'Oʻramlar nisbati = kuchlanishlar nisbati.' },
  },
  // 10
  {
    t: 'num', a: 62.5, u: 'A', d: 3,
    en: { p: 'That ideal transformer takes 1000 A at 25 kV. What current leaves it at 400 kV?', s: ['V_p I_p = V_s I_s', 'I_s = 25 000 × 1000 / 400 000', '= 62.5 A'], e: 'An ideal transformer keeps the power the same, so raising the voltage lowers the current in proportion.', h: 'Power in = power out.' },
    uz: { p: 'Oʻsha ideal transformator 25 kV da 1000 A oladi. Undan 400 kV da qanday tok chiqadi?', s: ['V_p I_p = V_s I_s', 'I_s = 25 000 × 1000 / 400 000', '= 62.5 A'], e: 'Ideal transformator quvvatni oʻzgarmas saqlaydi, shuning uchun kuchlanishni oshirish tokni proporsional kamaytiradi.', h: 'Kirish quvvati = chiqish quvvati.' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student explains high-voltage transmission. Which line is wrong?', lines: ['Power stations raise the voltage with transformers', 'A higher voltage pushes a bigger current through the cables, so more power arrives', 'For the same power, the current is smaller', 'So less energy is wasted heating the cables'], e: 'For a fixed POWER, a higher voltage means a SMALLER current (P = VI). That is the whole point.', h: 'P = VI with P fixed.' },
    uz: { p: 'Oʻquvchi yuqori kuchlanishli uzatishni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Elektr stansiyalari kuchlanishni transformatorlar bilan oshiradi', 'Yuqoriroq kuchlanish kabellar orqali kattaroq tok haydaydi, shuning uchun koʻproq quvvat yetib keladi', 'Bir xil quvvat uchun tok kichikroq', 'Shuning uchun kabellarni qizdirishga kamroq energiya isrof boʻladi'], e: 'Oʻzgarmas QUVVAT uchun yuqoriroq kuchlanish KICHIKROQ tokni bildiradi (P = VI). Butun maʼno shunda.', h: 'P oʻzgarmas holda P = VI.' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of delivering electricity to a home in order.', items: ['Generator produces AC at about 25 kV', 'Step-up transformer raises it to about 400 kV', 'Transmission lines carry it across the country', 'Substations step it down in stages', 'It arrives at homes at 230 V'], e: 'Several step-down stages are used, with lower voltages for local distribution.', h: 'Generate, step up, transmit, step down, use.' },
    uz: { p: 'Uyga elektr yetkazib berish bosqichlarini tartiblang.', items: ['Generator taxminan 25 kV da oʻzgaruvchan tok ishlab chiqaradi', 'Oshiruvchi transformator uni taxminan 400 kV gacha oshiradi', 'Uzatish liniyalari uni mamlakat boʻylab olib boradi', 'Podstansiyalar uni bosqichma-bosqich pasaytiradi', 'U uylarga 230 V da yetib keladi'], e: 'Mahalliy taqsimlash uchun pastroq kuchlanishli bir necha pasaytirish bosqichlari ishlatiladi.', h: 'Ishlab chiqarish, oshirish, uzatish, pasaytirish, foydalanish.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: 'A', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Sending 500 kW at 250 kV requires a current of ___ A.', e: 'I = P / V = 500 000 / 250 000 = 2 A.', h: 'I = P / V.' },
    uz: { p: 'Gapni toʻldiring.', sen: '500 kW ni 250 kV da yuborish ___ A tok talab qiladi.', e: 'I = P / V = 500 000 / 250 000 = 2 A.', h: 'I = P / V.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must the voltage be stepped down before electricity reaches homes?', o: ['Hundreds of kilovolts would be extremely dangerous and would need impossibly thick insulation in homes', 'Homes need more current than voltage', 'Appliances only work on DC', 'To speed up the electricity'], e: '230 V is a compromise: high enough for useful power without huge currents, low enough to insulate safely.', h: 'Safety at the point of use.' },
    uz: { p: 'Nima uchun elektr uylarga yetib borishidan oldin kuchlanish pasaytirilishi kerak?', o: ['Yuzlab kilovolt juda xavfli boʻlardi va uylarda amalga oshirib boʻlmaydigan darajada qalin izolyatsiya talab qilardi', 'Uylarga kuchlanishdan koʻra koʻproq tok kerak', 'Asboblar faqat doimiy tokda ishlaydi', 'Elektrni tezlashtirish uchun'], e: '230 V — murosa: ulkan toklarsiz foydali quvvat uchun yetarlicha yuqori, xavfsiz izolyatsiya qilish uchun yetarlicha past.', h: 'Foydalanish joyida xavfsizlik.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the grid use alternating current?', o: ['Transformers need a changing current to induce a voltage, so only AC can be stepped up and down easily', 'AC loses no energy', 'DC cannot travel through wires', 'AC is easier to generate at 230 V'], e: 'A transformer works by electromagnetic induction, which needs a changing magnetic field — provided by AC.', h: 'Transformers and induction.' },
    uz: { p: 'Nima uchun tarmoq oʻzgaruvchan tokdan foydalanadi?', o: ['Transformatorlarga kuchlanish induksiyalash uchun oʻzgaruvchan tok kerak, shuning uchun faqat oʻzgaruvchan tokni osongina oshirish va pasaytirish mumkin', 'Oʻzgaruvchan tok energiya yoʻqotmaydi', 'Doimiy tok simlardan oʻta olmaydi', 'Oʻzgaruvchan tokni 230 V da ishlab chiqarish osonroq'], e: 'Transformator elektromagnit induksiya orqali ishlaydi, bu oʻzgaruvchan magnit maydonni talab qiladi — uni oʻzgaruvchan tok taʼminlaydi.', h: 'Transformatorlar va induksiya.' },
  },
  // 16
  {
    t: 'num', a: 10, u: 'Ω', d: 2,
    en: { p: 'A transmission cable has a resistance of 0.050 Ω per kilometre. What is the resistance of a 200 km line?', s: ['R = 0.050 × 200', '= 10', '= 10 Ω'], e: 'Even good conductors have significant resistance over hundreds of kilometres.', h: 'Resistance per km × length.' },
    uz: { p: 'Uzatish kabelining qarshiligi kilometrga 0.050 Ω. 200 km liniyaning qarshiligi qancha?', s: ['R = 0.050 × 200', '= 10', '= 10 Ω'], e: 'Hatto yaxshi oʻtkazgichlar ham yuzlab kilometrda sezilarli qarshilikka ega.', h: 'Km ga qarshilik × uzunlik.' },
  },
  // 17
  {
    t: 'num', a: 2500, u: 'kW', d: 2,
    en: { p: 'A current of 500 A flows through that 10 Ω line. How much power is lost, in kilowatts?', s: ['P_loss = I² R = 500² × 10', '= 2 500 000 W', '= 2500 kW'], e: 'Two and a half megawatts lost — enough for a small town — showing why the current must be kept low.', h: 'P_loss = I²R.' },
    uz: { p: 'Oʻsha 10 Ω liniya orqali 500 A tok oqadi. Kilovattlarda qancha quvvat yoʻqoladi?', s: ['P_yoʻq = I² R = 500² × 10', '= 2 500 000 W', '= 2500 kW'], e: 'Ikki yarim megavatt yoʻqoldi — kichik shaharcha uchun yetarli — bu tok nima uchun kichik saqlanishi kerakligini koʻrsatadi.', h: 'P_yoʻq = I²R.' },
  },
  // 18
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Transmission cables are thick partly to keep their resistance low.', e: 'True. A larger cross-section means lower resistance and so less I²R heating. They are usually aluminium, which is light and conducts well.', h: 'Thicker → lower R.' },
    uz: { p: 'Uzatish kabellari qisman qarshiligini kichik saqlash uchun qalin.', e: 'Toʻgʻri. Kattaroq koʻndalang kesim kichikroq qarshilik va demak kamroq I²R qizishni bildiradi. Ular odatda yengil va yaxshi oʻtkazadigan alyuminiydan yasaladi.', h: 'Qalinroq → kichikroq R.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why isn’t electricity transmitted at even higher voltages, such as 10 million volts?', o: ['The insulation, tower heights and sparking (corona discharge) into the air become impractical and costly', 'Electricity cannot exist at that voltage', 'Losses would increase', 'Transformers cannot raise voltage at all'], e: 'Engineers balance the falling I²R losses against the rising cost and difficulty of insulating ever-higher voltages.', h: 'There is a trade-off.' },
    uz: { p: 'Nima uchun elektr undan ham yuqoriroq kuchlanishlarda, masalan, 10 million voltda uzatilmaydi?', o: ['Izolyatsiya, minoralar balandligi va havoga uchqunlanish (toj razryadi) amaliy boʻlmay qoladi va qimmatlashadi', 'Bunday kuchlanishda elektr mavjud boʻla olmaydi', 'Yoʻqotishlar ortardi', 'Transformatorlar kuchlanishni umuman oshira olmaydi'], e: 'Muhandislar kamayib borayotgan I²R yoʻqotishlarini tobora yuqori kuchlanishlarni izolyatsiya qilishning oʻsib borayotgan narxi va qiyinligi bilan muvozanatlaydi.', h: 'Murosa bor.' },
  },
  // 20
  {
    t: 'num', a: 9, u: 'W', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: in a model power line, a 12 V supply drives 1.5 A through long thin wires with a total resistance of 4.0 Ω to a lamp. How much power is wasted in the wires?', s: ['P_loss = I² R', '= 1.5² × 4.0', '= 9 W'], e: 'The wires get noticeably warm and the lamp is dim — a small-scale version of the real problem.', h: 'P_loss = I²R.' },
    uz: { p: 'Amaliy: elektr liniyasi modelida 12 V manba umumiy qarshiligi 4.0 Ω boʻlgan uzun ingichka simlar orqali lampaga 1.5 A haydaydi. Simlarda qancha quvvat isrof boʻladi?', s: ['P_yoʻq = I² R', '= 1.5² × 4.0', '= 9 W'], e: 'Simlar sezilarli qiziydi va lampa xira — haqiqiy muammoning kichik miqyosdagi koʻrinishi.', h: 'P_yoʻq = I²R.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you add a step-up transformer before the model line and a step-down transformer after it. The lamp becomes much brighter. Why?', o: ['The current in the long wires is now much smaller, so far less power is wasted in them', 'Transformers create extra energy', 'The lamp’s resistance falls', 'The wires become superconducting'], e: 'The same power crosses the line at a higher voltage and smaller current; less is lost, so more reaches the lamp.', h: 'Smaller current in the line.' },
    uz: { p: 'Amaliy: model liniyadan oldin oshiruvchi va undan keyin pasaytiruvchi transformator qoʻshasiz. Lampa ancha yorqin boʻladi. Nima uchun?', o: ['Uzun simlardagi tok endi ancha kichik, shuning uchun ularda ancha kam quvvat isrof boʻladi', 'Transformatorlar qoʻshimcha energiya yaratadi', 'Lampa qarshiligi kamayadi', 'Simlar oʻta oʻtkazgichga aylanadi'], e: 'Bir xil quvvat liniyani yuqoriroq kuchlanish va kichikroq tok bilan kesib oʻtadi; kamroq yoʻqoladi, shuning uchun lampaga koʻproq yetadi.', h: 'Liniyada kichikroq tok.' },
  },
  // 22
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Electricity is transmitted at the same voltage at which it is generated and used.', e: 'False. It is generated at about 25 kV, transmitted at hundreds of kilovolts and used at 230 V.', h: 'Step up and step down.' },
    uz: { p: 'Elektr ishlab chiqarilgan va ishlatiladigan kuchlanishda uzatiladi.', e: 'Notoʻgʻri. U taxminan 25 kV da ishlab chiqariladi, yuzlab kilovoltda uzatiladi va 230 V da ishlatiladi.', h: 'Oshirish va pasaytirish.' },
  },
  // 23
  {
    t: 'num', a: 47.8, u: '', d: 2, tol: 0.02,
    en: { p: 'A local transformer steps 11 kV down to 230 V. What is its turns ratio N_p / N_s?', s: ['N_p / N_s = V_p / V_s', '= 11 000 / 230', '≈ 47.8'], e: 'The primary has about 48 times as many turns as the secondary.', h: 'Turns ratio = voltage ratio.' },
    uz: { p: 'Mahalliy transformator 11 kV ni 230 V gacha pasaytiradi. Uning oʻramlar nisbati N_p / N_s qancha?', s: ['N_p / N_s = V_p / V_s', '= 11 000 / 230', '≈ 47.8'], e: 'Birlamchida ikkilamchidan taxminan 48 baravar koʻp oʻram bor.', h: 'Oʻramlar nisbati = kuchlanishlar nisbati.' },
  },
  // 24
  {
    t: 'num', a: 95, u: '%', d: 1,
    en: { p: 'A line receives 1.0 MW and delivers 0.95 MW. What is its efficiency?', s: ['Efficiency = output / input', '= 0.95 / 1.0', '= 95%'], e: 'The missing 5% heats the cables.', h: 'Output ÷ input.' },
    uz: { p: 'Liniya 1.0 MW oladi va 0.95 MW yetkazib beradi. Uning FIK i qancha?', s: ['FIK = chiqish / kirish', '= 0.95 / 1.0', '= 95%'], e: 'Yetishmagan 5% kabellarni isitadi.', h: 'Chiqish ÷ kirish.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Some very long undersea and intercontinental links now use high-voltage DC (HVDC). Why is this possible today?', o: ['Modern power electronics can convert AC to high-voltage DC and back efficiently, and DC avoids some losses that AC suffers in very long cables', 'DC no longer heats cables', 'Transformers now work on DC', 'DC travels faster than AC'], e: 'For most of the grid AC is still used because transformers make voltage changes simple; HVDC suits very long point-to-point links.', h: 'Electronics replaced the transformer for these links.' },
    uz: { p: 'Baʼzi juda uzun suv osti va qitʼalararo aloqalar endi yuqori kuchlanishli doimiy tokdan (HVDC) foydalanadi. Nima uchun bu bugun mumkin?', o: ['Zamonaviy kuch elektronikasi oʻzgaruvchan tokni yuqori kuchlanishli doimiy tokka va orqaga samarali aylantira oladi, doimiy tok esa juda uzun kabellarda oʻzgaruvchan tok duch keladigan baʼzi yoʻqotishlardan qochadi', 'Doimiy tok endi kabellarni isitmaydi', 'Transformatorlar endi doimiy tokda ishlaydi', 'Doimiy tok oʻzgaruvchan tokdan tez tarqaladi'], e: 'Tarmoqning koʻp qismida hali ham oʻzgaruvchan tok ishlatiladi, chunki transformatorlar kuchlanishni oʻzgartirishni oson qiladi; HVDC juda uzun nuqtadan-nuqtaga aloqalarga mos.', h: 'Bu aloqalarda transformatorni elektronika almashtirdi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The power wasted as heat in a transmission cable is given by P = I²R.', e: 'True. It depends on the square of the current, which is why reducing the current is so effective.', h: 'Heating in a resistor.' },
    uz: { p: 'Uzatish kabelida issiqlik sifatida isrof boʻlgan quvvat P = I²R bilan beriladi.', e: 'Toʻgʻri. U tok kvadratiga bogʻliq, shuning uchun tokni kamaytirish shunchalik samarali.', h: 'Rezistordagi qizish.' },
  },
]);

export const eTransmission: Lesson = {
  id: 'e-transmission',
  title: 'Power Transmission and the Grid',
  tagline: 'Why power lines run at 400 000 volts',
  level: 3,
  hook: 'The electricity that lights your room may have travelled hundreds of kilometres along cables humming at 400 000 volts. Why not just send it at 230 V all the way?',
  teaser: 'Next time: magnetic fields, and the forces they exert.',
  concepts: [
    { heading: 'Losses in cables', body: 'Cables have resistance, so a current heats them and wastes power: **P_loss = I²R**. Because it depends on **I²**, halving the current cuts the loss to a quarter.' },
    { heading: 'High voltage, low current', body: 'For a fixed power **P = VI**, a higher voltage means a **smaller current**. Sending 1.0 MW at 10 kV needs 100 A (50 kW lost in 5 Ω); at 400 kV it needs only 2.5 A (about 31 W lost).' },
    { heading: 'Transformers and the grid', body: 'Generators make about **25 kV**. **Step-up transformers** raise it to hundreds of kV for **transmission**; substations **step it down** in stages to **230 V** for homes. Transformers need **AC**, which is why the grid uses alternating current.' },
    { heading: 'Engineering trade-offs', body: 'Even higher voltages need taller towers, bigger insulators and suffer sparking into the air, so there is an optimum. Very long undersea links now use **HVDC**, with power electronics converting at each end.' },
  ],
  formulas: [
    {
      name: 'Power lost in a cable',
      expr: 'P_loss = I² R',
      vars: [
        { sym: 'P_loss', meaning: 'power wasted as heat in the cable', unit: 'W' },
        { sym: 'I', meaning: 'current in the cable', unit: 'A' },
        { sym: 'R', meaning: 'resistance of the cable', unit: 'Ω' },
      ],
      note: 'Current for a given power: I = P / V. Ideal transformer: V_p I_p = V_s I_s.',
    },
  ],
  visual: { kind: 'generator', caption: 'A generator producing alternating current. Its output is stepped up by transformers for the long journey across the grid.' },
  worked: {
    title: 'Sending 1 MW',
    steps: ['At 10 kV: I = 1.0 × 10⁶ / 1.0 × 10⁴ = 100 A; loss in 5.0 Ω = 100² × 5 = 50 kW', 'At 400 kV: I = 2.5 A; loss = 2.5² × 5 ≈ 31 W', 'The voltage rose 40 times, so the loss fell 40² = 1600 times', 'Transformers then step the voltage down to 230 V for homes'],
  },
  objectives: ['Explain why high voltages reduce transmission losses', 'Calculate currents and I²R losses in transmission lines', 'Describe the role of step-up and step-down transformers in the grid'],
  realWorld: 'Uzbekistan’s high-voltage network links power stations to cities hundreds of kilometres away at 220 kV and 500 kV, with substations stepping the voltage down for local use.',
  questions: txQs.questions,
  review: ['Cable loss P = I²R.', 'Same power at higher V → smaller I → far smaller loss.', 'Step up for transmission, step down for homes.', 'Transformers need AC.'],
};

export const eTransmissionUz: LessonPack = {
  c: [
    ['Kabellardagi yoʻqotishlar', 'Kabellar qarshilikka ega, shuning uchun tok ularni qizdiradi va quvvatni isrof qiladi: **P_yoʻq = I²R**. U **I²** ga bogʻliq boʻlgani uchun tokni ikki baravar kamaytirish yoʻqotishni chorakka tushiradi.'],
    ['Yuqori kuchlanish, kichik tok', 'Oʻzgarmas quvvat **P = VI** uchun yuqoriroq kuchlanish **kichikroq tokni** bildiradi. 1.0 MW ni 10 kV da yuborish 100 A talab qiladi (5 Ω da 50 kW yoʻqoladi); 400 kV da atigi 2.5 A (taxminan 31 W yoʻqoladi).'],
    ['Transformatorlar va tarmoq', 'Generatorlar taxminan **25 kV** ishlab chiqaradi. **Oshiruvchi transformatorlar** uni **uzatish** uchun yuzlab kV gacha oshiradi; podstansiyalar uni uylar uchun bosqichma-bosqich **230 V** gacha **pasaytiradi**. Transformatorlarga **oʻzgaruvchan tok** kerak, shuning uchun tarmoq oʻzgaruvchan tokdan foydalanadi.'],
    ['Muhandislik murosalari', 'Undan ham yuqori kuchlanishlar balandroq minoralar, kattaroq izolyatorlar talab qiladi va havoga uchqunlanishdan aziyat chekadi, shuning uchun maqbul qiymat bor. Juda uzun suv osti aloqalari endi har bir uchida kuch elektronikasi aylantiradigan **HVDC** dan foydalanadi.'],
  ],
  f: [{ n: 'Kabelda yoʻqotilgan quvvat', v: ['kabelda issiqlik sifatida isrof boʻlgan quvvat', 'kabeldagi tok', 'kabel qarshiligi'], note: 'Berilgan quvvat uchun tok: I = P / V. Ideal transformator: V_p I_p = V_s I_s.' }],
  cap: 'Oʻzgaruvchan tok ishlab chiqarayotgan generator. Uning chiqishi tarmoq boʻylab uzoq yoʻl uchun transformatorlar bilan oshiriladi.',
  w: { t: '1 MW yuborish', s: ['10 kV da: I = 1.0 × 10⁶ / 1.0 × 10⁴ = 100 A; 5.0 Ω da yoʻqotish = 100² × 5 = 50 kW', '400 kV da: I = 2.5 A; yoʻqotish = 2.5² × 5 ≈ 31 W', 'Kuchlanish 40 baravar oshdi, shuning uchun yoʻqotish 40² = 1600 baravar kamaydi', 'Soʻng transformatorlar kuchlanishni uylar uchun 230 V gacha pasaytiradi'] },
  obj: ['Nima uchun yuqori kuchlanishlar uzatish yoʻqotishlarini kamaytirishini tushuntirish', 'Uzatish liniyalaridagi toklar va I²R yoʻqotishlarini hisoblash', 'Tarmoqdagi oshiruvchi va pasaytiruvchi transformatorlar rolini tavsiflash'],
  rw: 'Oʻzbekistonning yuqori kuchlanishli tarmogʻi elektr stansiyalarini yuzlab kilometr uzoqlikdagi shaharlar bilan 220 kV va 500 kV da bogʻlaydi, podstansiyalar esa mahalliy foydalanish uchun kuchlanishni pasaytiradi.',
  r: ['Kabeldagi yoʻqotish P = I²R.', 'Yuqoriroq V da bir xil quvvat → kichikroq I → ancha kichik yoʻqotish.', 'Uzatish uchun oshirish, uylar uchun pasaytirish.', 'Transformatorlarga oʻzgaruvchan tok kerak.'],
  hk: 'Xonangizni yoritayotgan elektr 400 000 voltda gʻuvillayotgan kabellar boʻylab yuzlab kilometr yoʻl bosgan boʻlishi mumkin. Nima uchun uni butun yoʻl davomida 230 V da yubormaslik kerak?',
  tz: 'Keyingi safar: magnit maydonlar va ular taʼsir qiladigan kuchlar.',
  q: txQs.uz,
};

export const NEW_ELEC_5 = [
  { unitId: 'electricity-u4', lesson: eDomestic, uz: eDomesticUz, title: 'Uydagi tarmoq elektri', tagline: 'Simlar, saqlagichlar va xavfsizlik', prediction: { en: 'A loose wire inside a washing machine touches its metal case. What do you think stops the case from giving someone a deadly shock?', uz: 'Kir yuvish mashinasi ichidagi boʻsh sim uning metall korpusiga tegadi. Sizningcha, korpusning kimgadir oʻlimga olib keladigan tok urishiga nima toʻsqinlik qiladi?' } },
  { unitId: 'electricity-u4', lesson: eAcRms, uz: eAcRmsUz, title: 'Oʻzgaruvchan tok va rms qiymatlar', tagline: '“230 volt” aslida nimani anglatadi', prediction: { en: 'The mains voltage keeps swinging up and down. Do you think it ever goes higher than 230 V?', uz: 'Tarmoq kuchlanishi doim yuqori-pastga tebranadi. Sizningcha, u hech qachon 230 V dan oshadimi?' } },
  { unitId: 'electricity-u4', lesson: eTransmission, uz: eTransmissionUz, title: 'Quvvat uzatish va tarmoq', tagline: 'Nima uchun elektr liniyalari 400 000 voltda ishlaydi', prediction: { en: 'Power lines carry electricity at hundreds of thousands of volts. Why do you think the voltage is made so high for the journey?', uz: 'Elektr liniyalari elektrni yuz minglab voltda olib boradi. Sizningcha, nima uchun yoʻl uchun kuchlanish shunchalik yuqori qilinadi?' } },
];
