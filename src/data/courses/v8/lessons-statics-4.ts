import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 4 (unit “Moments and Torque”): gears, the wheel and axle, cranes and counterweights. */

// ─────────────────────────────── Gears ───────────────────────────────

const gearQs = bank('s-gears', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Two gears mesh. The small driving gear turns clockwise. Which way does the large driven gear turn?', o: ['Anticlockwise', 'Clockwise', 'It does not turn', 'It turns back and forth'], e: 'Meshing teeth push each other in opposite directions, so neighbouring gears always turn opposite ways.', h: 'Picture the teeth where they touch.' },
    uz: { p: 'Ikki tishli gʻildirak ilashgan. Kichik yetaklovchi gʻildirak soat yoʻnalishida aylanadi. Katta yetaklanuvchi gʻildirak qaysi tomonga aylanadi?', o: ['Soat yoʻnalishiga teskari', 'Soat yoʻnalishida', 'U aylanmaydi', 'U oldinga-orqaga aylanadi'], e: 'Ilashgan tishlar bir-birini qarama-qarshi yoʻnalishlarda itaradi, shuning uchun qoʻshni gʻildiraklar doim qarama-qarshi tomonga aylanadi.', h: 'Tishlar tegib turgan joyni tasavvur qiling.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Where two gears mesh, the forces the teeth exert on each other are equal and opposite.', e: 'True. It is a Newton’s third law pair. The different turning effects come from the different radii at which that same force acts.', h: 'Newton’s third law.' },
    uz: { p: 'Ikki tishli gʻildirak ilashgan joyda tishlar bir-biriga taʼsir etadigan kuchlar teng va qarama-qarshi.', e: 'Toʻgʻri. Bu Nyuton uchinchi qonuni juftligi. Turli aylantiruvchi taʼsirlar oʻsha bir xil kuch taʼsir etadigan turli radiuslardan kelib chiqadi.', h: 'Nyutonning uchinchi qonuni.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A small gear drives a large gear. Compared with the small gear, the large gear turns…', o: ['more slowly but with a larger moment', 'faster and with a larger moment', 'more slowly and with a smaller moment', 'at the same speed with the same moment'], e: 'The same tooth force acts at a bigger radius on the large gear, giving a bigger moment; but it has more teeth to get round, so it turns more slowly.', h: 'Same force, bigger radius.' },
    uz: { p: 'Kichik tishli gʻildirak katta gʻildirakni aylantiradi. Kichik gʻildirakka nisbatan katta gʻildirak…', o: ['sekinroq, lekin kattaroq moment bilan aylanadi', 'tezroq va kattaroq moment bilan aylanadi', 'sekinroq va kichikroq moment bilan aylanadi', 'bir xil tezlik va bir xil moment bilan aylanadi'], e: 'Bir xil tish kuchi katta gʻildirakda kattaroq radiusda taʼsir etadi va kattaroq moment beradi; lekin uning aylanib chiqishi kerak boʻlgan tishlari koʻproq, shuning uchun u sekinroq aylanadi.', h: 'Bir xil kuch, kattaroq radius.' },
  },
  {
    t: 'num', a: 3, u: '', d: 1,
    en: { p: 'A driving gear has 12 teeth and the driven gear has 36 teeth. What is the gear ratio (driven teeth ÷ driving teeth)?', s: ['ratio = N_driven / N_driver', 'ratio = 36 / 12', 'ratio = 3'], e: 'A ratio of 3 means the driven gear turns once for every 3 turns of the driver, with 3 times the moment.', h: 'Divide the teeth of the driven gear by those of the driver.' },
    uz: { p: 'Yetaklovchi gʻildirakda 12 ta tish, yetaklanuvchi gʻildirakda 36 ta tish bor. Uzatish nisbati (yetaklanuvchi tishlar ÷ yetaklovchi tishlar) qancha?', s: ['nisbat = N_yetaklanuvchi / N_yetaklovchi', 'nisbat = 36 / 12', 'nisbat = 3'], e: '3 nisbat yetaklanuvchi gʻildirak yetaklovchining har 3 aylanishida bir marta, 3 baravar moment bilan aylanishini bildiradi.', h: 'Yetaklanuvchi gʻildirak tishlarini yetaklovchinikiga boʻling.' },
  },
  {
    t: 'num', a: 15, u: 'N·m', d: 2,
    en: { p: 'With that 3 : 1 gear pair (12 teeth driving 36), the driving gear applies a moment of 5.0 N·m. What moment does the driven gear give (ideal gears)?', s: ['moment out = moment in × ratio', '= 5.0 × 3', '= 15 N·m'], e: 'The tooth force is the same on both gears, but it acts at 3 times the radius on the big gear, so the moment is 3 times larger.', h: 'Multiply by the gear ratio.' },
    uz: { p: 'Oʻsha 3 : 1 juftlikda (12 tishli 36 tishlini aylantiradi) yetaklovchi gʻildirak 5.0 N·m moment beradi. Yetaklanuvchi gʻildirak qanday moment beradi (ideal gʻildiraklar)?', s: ['chiqish momenti = kirish momenti × nisbat', '= 5.0 × 3', '= 15 N·m'], e: 'Tish kuchi ikkala gʻildirakda bir xil, lekin katta gʻildirakda 3 baravar radiusda taʼsir etadi, shuning uchun moment 3 baravar katta.', h: 'Uzatish nisbatiga koʻpaytiring.' },
  },
  {
    t: 'num', a: 40, u: 'rpm', d: 2,
    en: { p: 'The 12-tooth gear turns at 120 revolutions per minute (rpm) and drives a 36-tooth gear. How fast does the 36-tooth gear turn?', s: ['speed out = speed in ÷ ratio', '= 120 / 3', '= 40 rpm'], e: 'Each turn of the small gear passes 12 teeth, a third of the big gear’s 36, so the big gear turns 3 times more slowly.', h: 'Teeth passing per minute must match on both gears.' },
    uz: { p: '12 tishli gʻildirak daqiqasiga 120 aylanish (ayl/min) tezlikda aylanib, 36 tishli gʻildirakni aylantiradi. 36 tishli gʻildirak qanchalik tez aylanadi?', s: ['chiqish tezligi = kirish tezligi ÷ nisbat', '= 120 / 3', '= 40 ayl/min'], e: 'Kichik gʻildirakning har bir aylanishida 12 ta tish oʻtadi, bu katta gʻildirakdagi 36 tishning uchdan biri, shuning uchun katta gʻildirak 3 baravar sekinroq aylanadi.', h: 'Bir daqiqada oʻtadigan tishlar soni ikkala gʻildirakda teng boʻlishi kerak.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do gears trade speed for moment, rather than giving more of both?', o: ['Energy is conserved: with no losses, the power in equals the power out', 'Large gears are heavier', 'Teeth wear out', 'Small gears are weaker'], e: 'Power = moment × rotation rate. If the moment triples, the rotation rate must fall to a third to keep the power the same.', h: 'Think about energy per second.' },
    uz: { p: 'Nima uchun tishli gʻildiraklar ikkalasini ham koʻproq bermaydi, balki tezlikni momentga almashtiradi?', o: ['Energiya saqlanadi: yoʻqotishlar boʻlmasa, kiruvchi quvvat chiquvchi quvvatga teng', 'Katta gʻildiraklar ogʻirroq', 'Tishlar yeyiladi', 'Kichik gʻildiraklar kuchsizroq'], e: 'Quvvat = moment × aylanish tezligi. Agar moment uch baravar ortsa, quvvatni bir xil saqlash uchun aylanish tezligi uchdan birga kamayishi kerak.', h: 'Soniyadagi energiyani oʻylang.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 10-tooth gear drives each of these gears. Match each with its gear ratio.', pairs: [['20 teeth', '2'], ['30 teeth', '3'], ['50 teeth', '5'], ['10 teeth', '1']], e: 'Ratio = driven teeth ÷ 10. A ratio of 1 changes only the direction of turning.', h: 'Divide by 10.' },
    uz: { p: '10 tishli gʻildirak quyidagi gʻildiraklarning har birini aylantiradi. Har birini uzatish nisbati bilan moslang.', pairs: [['20 ta tish', '2'], ['30 ta tish', '3'], ['50 ta tish', '5'], ['10 ta tish', '1']], e: 'Nisbat = yetaklanuvchi tishlar ÷ 10. 1 nisbat faqat aylanish yoʻnalishini oʻzgartiradi.', h: '10 ga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cyclist climbs a steep hill. Which gear choice makes pedalling easier?', o: ['A small front chainring and a large rear sprocket', 'A large front chainring and a small rear sprocket', 'The same size front and rear', 'It makes no difference'], e: 'A small front and large rear gear give the rear wheel a large moment for a modest pedal force — at the cost of a slower speed.', h: 'You want the biggest moment at the wheel.' },
    uz: { p: 'Velosipedchi tik tepalikka chiqmoqda. Qaysi uzatma pedal aylantirishni osonlashtiradi?', o: ['Kichik oldingi yulduzcha va katta orqa yulduzcha', 'Katta oldingi yulduzcha va kichik orqa yulduzcha', 'Oldi va orqasi bir xil oʻlchamda', 'Farqi yoʻq'], e: 'Kichik oldingi va katta orqa yulduzcha oʻrtacha pedal kuchida orqa gʻildirakka katta moment beradi — sekinroq tezlik evaziga.', h: 'Gʻildirakda eng katta moment kerak.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A gear pair with a ratio of 4 gives the driven gear 4 times the moment AND 4 times the speed.', e: 'False. That would create energy from nothing. The moment rises 4 times, but the speed falls to a quarter.', h: 'Power in = power out.' },
    uz: { p: 'Nisbati 4 boʻlgan tishli juftlik yetaklanuvchi gʻildirakka 4 baravar moment VA 4 baravar tezlik beradi.', e: 'Notoʻgʻri. Bu yoʻqdan energiya yaratgan boʻlardi. Moment 4 baravar ortadi, lekin tezlik toʻrtdan birga kamayadi.', h: 'Kiruvchi quvvat = chiquvchi quvvat.' },
  },
  {
    t: 'num', a: 40, u: 'N', d: 2,
    en: { p: 'A driving gear of radius 0.05 m applies a moment of 2.0 N·m. What force does each meshing tooth exert on the other gear?', s: ['F = M / r', 'F = 2.0 / 0.05', 'F = 40 N'], e: 'The tooth force is the moment divided by the radius at which it acts. The other gear feels the same 40 N.', h: 'Rearrange M = F × r.' },
    uz: { p: 'Radiusi 0.05 m boʻlgan yetaklovchi gʻildirak 2.0 N·m moment beradi. Ilashgan tish ikkinchi gʻildirakka qanday kuch bilan taʼsir etadi?', s: ['F = M / r', 'F = 2.0 / 0.05', 'F = 40 N'], e: 'Tish kuchi momentning u taʼsir etadigan radiusga nisbati. Ikkinchi gʻildirak ham oʻsha 40 N ni sezadi.', h: 'M = F × r ni qayta ifodalang.' },
  },
  {
    t: 'num', a: 6, u: 'N·m', d: 2,
    en: { p: 'That 40 N tooth force acts on a driven gear of radius 0.15 m. What moment does the driven gear receive?', s: ['M = F × r', 'M = 40 × 0.15', 'M = 6 N·m'], e: 'Three times the radius gives three times the moment: 6 N·m from an input of 2.0 N·m.', h: 'Same force, bigger radius.' },
    uz: { p: 'Oʻsha 40 N tish kuchi radiusi 0.15 m boʻlgan yetaklanuvchi gʻildirakka taʼsir etadi. Yetaklanuvchi gʻildirak qanday moment oladi?', s: ['M = F × r', 'M = 40 × 0.15', 'M = 6 N·m'], e: 'Uch baravar radius uch baravar moment beradi: 2.0 N·m kirishdan 6 N·m.', h: 'Bir xil kuch, kattaroq radius.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Three gears are in a line: A drives B, and B drives C. A turns clockwise. Which way does C turn?', o: ['Clockwise', 'Anticlockwise', 'It cannot turn', 'It depends on the sizes'], e: 'A clockwise turns B anticlockwise, which turns C clockwise. An idler gear in the middle reverses the direction twice.', h: 'Each mesh reverses the direction.' },
    uz: { p: 'Uchta tishli gʻildirak bir qatorda: A B ni, B esa C ni aylantiradi. A soat yoʻnalishida aylanadi. C qaysi tomonga aylanadi?', o: ['Soat yoʻnalishida', 'Soat yoʻnalishiga teskari', 'U aylana olmaydi', 'Oʻlchamlarga bogʻliq'], e: 'Soat yoʻnalishidagi A B ni teskari tomonga aylantiradi, B esa C ni soat yoʻnalishida aylantiradi. Oʻrtadagi oraliq gʻildirak yoʻnalishni ikki marta oʻzgartiradi.', h: 'Har bir ilashish yoʻnalishni oʻzgartiradi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In that A–B–C train, A has 10 teeth, B has 50 and C has 20. What is the overall ratio from A to C?', o: ['2: only the first and last gears matter', '10', '5', '100'], e: 'B’s teeth cancel: ratio = (50 / 10) × (20 / 50) = 20 / 10 = 2. A single idler changes direction, not the ratio.', h: 'Multiply the two ratios.' },
    uz: { p: 'Oʻsha A–B–C zanjirida A da 10 ta, B da 50 ta, C da 20 ta tish bor. A dan C gacha umumiy nisbat qancha?', o: ['2: faqat birinchi va oxirgi gʻildiraklar muhim', '10', '5', '100'], e: 'B ning tishlari qisqaradi: nisbat = (50 / 10) × (20 / 50) = 20 / 10 = 2. Bitta oraliq gʻildirak nisbatni emas, yoʻnalishni oʻzgartiradi.', h: 'Ikki nisbatni koʻpaytiring.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the output moment of a gear pair in order.', items: ['Count the teeth on the driving and driven gears', 'Work out the ratio: driven ÷ driving', 'Multiply the input moment by the ratio', 'Reduce for losses if the gears are not ideal'], e: 'The ratio gives the ideal output moment; real gears lose a few percent to friction.', h: 'Teeth, ratio, moment, losses.' },
    uz: { p: 'Tishli juftlikning chiqish momentini topish bosqichlarini tartiblang.', items: ['Yetaklovchi va yetaklanuvchi gʻildiraklardagi tishlarni sanash', 'Nisbatni hisoblash: yetaklanuvchi ÷ yetaklovchi', 'Kirish momentini nisbatga koʻpaytirish', 'Gʻildiraklar ideal boʻlmasa, yoʻqotishlar hisobiga kamaytirish'], e: 'Nisbat ideal chiqish momentini beradi; haqiqiy gʻildiraklar ishqalanishga bir necha foizni yoʻqotadi.', h: 'Tishlar, nisbat, moment, yoʻqotishlar.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student analyses a 15-tooth gear driving a 45-tooth gear, with an input moment of 4 N·m at 90 rpm. Which line is wrong?', lines: ['Ratio = 45 / 15 = 3', 'Output moment = 4 × 3 = 12 N·m', 'Output speed = 90 × 3 = 270 rpm', 'The output turns the opposite way to the input'], e: 'The bigger gear turns more slowly: 90 / 3 = 30 rpm. Moment goes up by the ratio, speed goes down by it.', h: 'Can both moment and speed increase?' },
    uz: { p: 'Oʻquvchi 15 tishli gʻildirakning 45 tishli gʻildirakni 4 N·m kirish momenti va 90 ayl/min tezlikda aylantirishini tahlil qiladi. Qaysi qator notoʻgʻri?', lines: ['Nisbat = 45 / 15 = 3', 'Chiqish momenti = 4 × 3 = 12 N·m', 'Chiqish tezligi = 90 × 3 = 270 ayl/min', 'Chiqish kirishga teskari tomonga aylanadi'], e: 'Kattaroq gʻildirak sekinroq aylanadi: 90 / 3 = 30 ayl/min. Moment nisbat marta ortadi, tezlik esa nisbat marta kamayadi.', h: 'Moment ham, tezlik ham orta oladimi?' },
  },
  {
    t: 'fill', a: 4, d: 1,
    en: { p: 'Complete the sentence.', sen: 'A 15-tooth gear driving a 60-tooth gear has a gear ratio of ___.', e: '60 / 15 = 4: four times the moment, a quarter of the speed.', h: 'Driven ÷ driving.' },
    uz: { p: 'Gapni toʻldiring.', sen: '60 tishli gʻildirakni aylantiruvchi 15 tishli gʻildirakning uzatish nisbati ___.', e: '60 / 15 = 4: toʻrt baravar moment, toʻrtdan bir tezlik.', h: 'Yetaklanuvchi ÷ yetaklovchi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A small electric motor spins very fast but with a small moment. How do toy cars and drills get a useful turning effect from it?', o: ['A gearbox with a large ratio slows the output and multiplies the moment', 'They spin the motor even faster', 'They use a bigger battery only', 'They add weight to the wheels'], e: 'Reduction gears turn high speed and low moment into lower speed and high moment — enough to drive wheels or a drill bit.', h: 'Trade speed for moment.' },
    uz: { p: 'Kichik elektr dvigatel juda tez, lekin kichik moment bilan aylanadi. Oʻyinchoq mashinalar va dreller undan qanday qilib foydali aylantiruvchi taʼsir oladi?', o: ['Katta nisbatli reduktor chiqishni sekinlashtiradi va momentni koʻpaytiradi', 'Ular dvigatelni yanada tezroq aylantiradi', 'Ular faqat kattaroq batareyadan foydalanadi', 'Ular gʻildiraklarga ogʻirlik qoʻshadi'], e: 'Kamaytiruvchi uzatmalar yuqori tezlik va kichik momentni pastroq tezlik va katta momentga aylantiradi — gʻildiraklarni yoki parmani aylantirishga yetarli.', h: 'Tezlikni momentga almashtiring.' },
  },
  {
    t: 'num', a: 90, u: '%', d: 3, tol: 0.02,
    en: { p: 'A gearbox with ratio 5 receives 8.0 N·m but delivers only 36 N·m. What is its efficiency?', s: ['Ideal output = 8.0 × 5 = 40 N·m', 'efficiency = 36 / 40', 'efficiency = 90%'], e: 'At the same speeds, output power ÷ input power equals actual moment ÷ ideal moment: 10% is lost to friction in the teeth and bearings.', h: 'Compare the actual output with the ideal output.' },
    uz: { p: 'Nisbati 5 boʻlgan reduktor 8.0 N·m oladi, lekin faqat 36 N·m beradi. Uning FIK i qancha?', s: ['Ideal chiqish = 8.0 × 5 = 40 N·m', 'FIK = 36 / 40', 'FIK = 90%'], e: 'Bir xil tezliklarda chiquvchi quvvat ÷ kiruvchi quvvat haqiqiy moment ÷ ideal momentga teng: 10% tishlar va podshipniklardagi ishqalanishga yoʻqoladi.', h: 'Haqiqiy chiqishni ideal chiqish bilan solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A bicycle chain does the same job as meshing teeth: the chain tension acts at the radius of each sprocket.', e: 'True. The chain carries the same tension to both sprockets, so the moment on each is tension × that sprocket’s radius — just like two meshing gears, except both turn the same way.', h: 'One chain, one tension.' },
    uz: { p: 'Velosiped zanjiri ilashgan tishlar bilan bir xil vazifani bajaradi: zanjir tarangligi har bir yulduzcha radiusida taʼsir etadi.', e: 'Toʻgʻri. Zanjir ikkala yulduzchaga bir xil taranglikni uzatadi, shuning uchun har biridagi moment taranglik × oʻsha yulduzcha radiusi — xuddi ilashgan ikki gʻildirak kabi, faqat ikkalasi bir tomonga aylanadi.', h: 'Bitta zanjir, bitta taranglik.' },
  },
  {
    t: 'num', a: 2.5, u: '', d: 2,
    en: { p: 'A bicycle has a 40-tooth front chainring and a 16-tooth rear sprocket. How many times does the rear wheel turn for each turn of the pedals?', s: ['turns of wheel per pedal turn = front teeth / rear teeth', '= 40 / 16', '= 2.5'], e: 'Each pedal turn pulls 40 links of chain, which turns the 16-tooth sprocket 2.5 times — a fast, high gear for flat roads.', h: 'Count the chain links pulled through.' },
    uz: { p: 'Velosipedda oldingi yulduzcha 40 tishli, orqa yulduzcha 16 tishli. Pedallarning har bir aylanishida orqa gʻildirak necha marta aylanadi?', s: ['pedal aylanishiga gʻildirak aylanishlari = oldingi tishlar / orqa tishlar', '= 40 / 16', '= 2.5'], e: 'Har bir pedal aylanishi 40 ta zanjir boʻgʻinini tortadi, bu 16 tishli yulduzchani 2.5 marta aylantiradi — tekis yoʻllar uchun tez, yuqori uzatma.', h: 'Tortilgan zanjir boʻgʻinlarini sanang.' },
  },
  {
    t: 'num', a: 3, u: '', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you mark one tooth on each of two meshing gears and count turns. The small gear turns 12 times while the large one turns exactly 4 times. What is the gear ratio?', s: ['ratio = turns of driver / turns of driven', '= 12 / 4', '= 3'], e: 'Counting turns is a quick check on counting teeth: the ratio of turns is the inverse of the ratio of teeth. Count more turns to reduce the error from a partial turn.', h: 'Divide the turns of the small gear by the turns of the large one.' },
    uz: { p: 'Amaliy: ilashgan ikki gʻildirakning har birida bitta tishni belgilaysiz va aylanishlarni sanaysiz. Kichik gʻildirak 12 marta aylanganda katta gʻildirak aniq 4 marta aylanadi. Uzatish nisbati qancha?', s: ['nisbat = yetaklovchi aylanishlari / yetaklanuvchi aylanishlari', '= 12 / 4', '= 3'], e: 'Aylanishlarni sanash tishlarni sanashni tez tekshirish usuli: aylanishlar nisbati tishlar nisbatining teskarisi. Toʻliq boʻlmagan aylanishdan kelib chiqadigan xatoni kamaytirish uchun koʻproq aylanish sanang.', h: 'Kichik gʻildirak aylanishlarini katta gʻildirak aylanishlariga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you hang a mass from a string wound round the axle of the large gear and measure the force needed on a string round the small gear to hold it still. The force ratio comes out as 2.7, but the tooth ratio is 3. Why?', o: ['Friction in the gears and axles means some of the effort is lost', 'The teeth count was wrong', 'Moments are not conserved by gears', 'The mass got lighter'], e: 'Friction means you need a little more effort than the ideal, so the measured force ratio (2.7) is below the tooth ratio (3). Efficiency ≈ 2.7 / 3 = 90%.', h: 'Real machines are never 100% efficient.' },
    uz: { p: 'Amaliy: katta gʻildirak oʻqiga oʻralgan ipga yuk osasiz va uni joyida ushlab turish uchun kichik gʻildirak atrofidagi ipga kerakli kuchni oʻlchaysiz. Kuchlar nisbati 2.7 chiqadi, lekin tishlar nisbati 3. Nima uchun?', o: ['Gʻildiraklar va oʻqlardagi ishqalanish tufayli qoʻyilgan kuchning bir qismi yoʻqoladi', 'Tishlar notoʻgʻri sanalgan', 'Tishli gʻildiraklar momentlarni saqlamaydi', 'Yuk yengillashib qoldi'], e: 'Ishqalanish tufayli ideal holatdan biroz koʻproq kuch kerak, shuning uchun oʻlchangan kuchlar nisbati (2.7) tishlar nisbatidan (3) past. FIK ≈ 2.7 / 3 = 90%.', h: 'Haqiqiy mexanizmlar hech qachon 100% samarali emas.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which everyday device uses gears to turn a fast, weak rotation into a slow, strong one?', o: ['A car’s low first gear', 'A light switch', 'A pair of scissors', 'A doorstop'], e: 'First gear in a car multiplies the engine’s moment so the car can start moving from rest, at the cost of a low road speed.', h: 'Which one has an engine and a gearbox?' },
    uz: { p: 'Qaysi kundalik qurilma tez, kuchsiz aylanishni sekin, kuchli aylanishga aylantirish uchun tishli gʻildiraklardan foydalanadi?', o: ['Mashinaning past birinchi uzatmasi', 'Chiroq oʻchirgichi', 'Qaychi', 'Eshik tirgagi'], e: 'Mashinadagi birinchi uzatma dvigatel momentini koʻpaytiradi, shunda mashina tinch holatdan joyidan qoʻzgʻala oladi — past yoʻl tezligi evaziga.', h: 'Qaysi birida dvigatel va uzatmalar qutisi bor?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Two meshing gears of the same size turn at different speeds.', e: 'False. Equal numbers of teeth mean a ratio of 1: same speed and same moment, but opposite directions.', h: 'Ratio = 1.' },
    uz: { p: 'Bir xil oʻlchamdagi ikki ilashgan tishli gʻildirak turli tezlikda aylanadi.', e: 'Notoʻgʻri. Tishlar soni teng boʻlsa, nisbat 1: bir xil tezlik va bir xil moment, lekin qarama-qarshi yoʻnalishlar.', h: 'Nisbat = 1.' },
  },
  {
    t: 'num', a: 360, u: 'rpm', d: 3,
    en: { p: 'A 60-tooth gear turning at 90 rpm drives a 15-tooth gear. How fast does the 15-tooth gear turn?', s: ['ratio = 15 / 60 = 0.25', 'speed out = 90 / 0.25', 'speed out = 360 rpm'], e: 'Here the big gear drives the small one, so the output is faster with a smaller moment — the way a bicycle’s top gear works.', h: 'Driving a smaller gear speeds things up.' },
    uz: { p: '90 ayl/min tezlikda aylanayotgan 60 tishli gʻildirak 15 tishli gʻildirakni aylantiradi. 15 tishli gʻildirak qanchalik tez aylanadi?', s: ['nisbat = 15 / 60 = 0.25', 'chiqish tezligi = 90 / 0.25', 'chiqish tezligi = 360 ayl/min'], e: 'Bu yerda katta gʻildirak kichigini aylantiradi, shuning uchun chiqish tezroq va momenti kichikroq — velosipedning yuqori uzatmasi shunday ishlaydi.', h: 'Kichikroq gʻildirakni aylantirish tezlikni oshiradi.' },
  },
]);

export const sGears: Lesson = {
  id: 's-gears',
  title: 'Gears',
  tagline: 'Trade speed for turning force, one tooth at a time',
  level: 2,
  hook: 'Cyclists click into a “low gear” to climb a hill. Their legs push just as hard — so how does the back wheel get more turning force?',
  teaser: 'Next time: a wheel fixed to an axle, from door knobs to winches.',
  concepts: [
    { heading: 'Teeth push teeth', body: 'Where two gears mesh, the teeth push on each other with **equal and opposite forces**. Neighbouring gears turn in **opposite directions**.' },
    { heading: 'Same force, different radius', body: 'The tooth force F acts at each gear’s radius, so the moments are **F × r**. A gear with **3 times the radius** (and 3 times the teeth) gets **3 times the moment**. The **gear ratio** is **driven teeth ÷ driving teeth**.' },
    { heading: 'Speed goes the other way', body: 'Teeth pass the meshing point at the same rate on both gears, so the larger gear turns **more slowly**, by the same ratio. With no losses, **moment × rotation rate** (the power) is the same in and out: gears **trade speed for moment**.' },
    { heading: 'Gear trains and chains', body: 'In a train A → B → C, an **idler gear** B reverses direction twice but does **not change the overall ratio**. A **chain** links two sprockets with one tension, so its ratio is front teeth ÷ rear teeth for wheel turns per pedal turn.' },
  ],
  formulas: [
    {
      name: 'Gear ratio and moments',
      expr: 'M_out = M_in × (N_out / N_in)',
      vars: [
        { sym: 'M_out', meaning: 'moment on the driven gear', unit: 'N·m' },
        { sym: 'M_in', meaning: 'moment on the driving gear', unit: 'N·m' },
        { sym: 'N_out', meaning: 'number of teeth on the driven gear', unit: '' },
        { sym: 'N_in', meaning: 'number of teeth on the driving gear', unit: '' },
      ],
      note: 'For ideal gears. The rotation rate changes the opposite way: speed_out = speed_in × (N_in / N_out).',
    },
  ],
  visual: { kind: 'lever', caption: 'A gear tooth pushes with a force at a radius — a moment. The same force further from the axle gives a bigger moment, just as on a lever.' },
  worked: {
    title: 'A drill’s gearbox',
    steps: ['A 12-tooth motor gear drives a 36-tooth gear', 'Ratio = 36 / 12 = 3', 'Motor: 5.0 N·m at 120 rpm', 'Output: 5.0 × 3 = 15 N·m at 120 / 3 = 40 rpm (ideal)'],
  },
  objectives: ['Explain why meshing gears exert equal and opposite forces but different moments', 'Calculate gear ratios, output moments and output speeds', 'Explain why gears trade speed for moment and how idler gears and chains behave'],
  realWorld: 'Wind turbines use gearboxes the other way round: slow, powerful blade rotation is geared up to the fast rotation the generator needs.',
  questions: gearQs.questions,
  review: ['Meshing teeth exert equal and opposite forces; neighbours turn opposite ways.', 'Gear ratio = driven teeth ÷ driving teeth.', 'Moment out = moment in × ratio; speed out = speed in ÷ ratio.', 'An idler gear reverses direction but does not change the ratio.'],
};

export const sGearsUz: LessonPack = {
  c: [
    ['Tishlar tishlarni itaradi', 'Ikki tishli gʻildirak ilashgan joyda tishlar bir-birini **teng va qarama-qarshi kuchlar** bilan itaradi. Qoʻshni gʻildiraklar **qarama-qarshi tomonlarga** aylanadi.'],
    ['Bir xil kuch, turli radius', 'Tish kuchi F har bir gʻildirak radiusida taʼsir etadi, shuning uchun momentlar **F × r**. **Radiusi 3 baravar** (va tishlari 3 baravar) katta gʻildirak **3 baravar moment** oladi. **Uzatish nisbati** — **yetaklanuvchi tishlar ÷ yetaklovchi tishlar**.'],
    ['Tezlik teskari oʻzgaradi', 'Tishlar ilashish nuqtasidan ikkala gʻildirakda bir xil tezlikda oʻtadi, shuning uchun katta gʻildirak xuddi shu nisbatda **sekinroq** aylanadi. Yoʻqotishlar boʻlmasa, **moment × aylanish tezligi** (quvvat) kirishda va chiqishda bir xil: tishli gʻildiraklar **tezlikni momentga almashtiradi**.'],
    ['Gʻildiraklar zanjirlari va zanjirlar', 'A → B → C zanjirida **oraliq gʻildirak** B yoʻnalishni ikki marta oʻzgartiradi, lekin **umumiy nisbatni oʻzgartirmaydi**. **Zanjir** ikki yulduzchani bitta taranglik bilan bogʻlaydi, shuning uchun pedalning har bir aylanishiga gʻildirak aylanishlari nisbati oldingi tishlar ÷ orqa tishlar.'],
  ],
  f: [{ n: 'Uzatish nisbati va momentlar', v: ['yetaklanuvchi gʻildirakdagi moment', 'yetaklovchi gʻildirakdagi moment', 'yetaklanuvchi gʻildirakdagi tishlar soni', 'yetaklovchi gʻildirakdagi tishlar soni'], note: 'Ideal gʻildiraklar uchun. Aylanish tezligi teskari oʻzgaradi: tezlik_chiqish = tezlik_kirish × (N_in / N_out).' }],
  cap: 'Tish radiusda kuch bilan itaradi — bu moment. Oʻqdan uzoqroqdagi bir xil kuch, xuddi richagdagidek, kattaroq moment beradi.',
  w: { t: 'Drel reduktori', s: ['12 tishli dvigatel gʻildiragi 36 tishli gʻildirakni aylantiradi', 'Nisbat = 36 / 12 = 3', 'Dvigatel: 120 ayl/min da 5.0 N·m', 'Chiqish: 120 / 3 = 40 ayl/min da 5.0 × 3 = 15 N·m (ideal)'] },
  obj: ['Nima uchun ilashgan gʻildiraklar teng va qarama-qarshi kuchlar, lekin turli momentlar bilan taʼsir etishini tushuntirish', 'Uzatish nisbatlari, chiqish momentlari va chiqish tezliklarini hisoblash', 'Nima uchun tishli gʻildiraklar tezlikni momentga almashtirishini va oraliq gʻildiraklar hamda zanjirlar qanday ishlashini tushuntirish'],
  rw: 'Shamol turbinalari reduktorlardan teskari foydalanadi: parraklarning sekin, kuchli aylanishi generatorga kerakli tez aylanishgacha oshiriladi.',
  r: ['Ilashgan tishlar teng va qarama-qarshi kuchlar bilan taʼsir etadi; qoʻshnilar qarama-qarshi aylanadi.', 'Uzatish nisbati = yetaklanuvchi tishlar ÷ yetaklovchi tishlar.', 'Chiqish momenti = kirish momenti × nisbat; chiqish tezligi = kirish tezligi ÷ nisbat.', 'Oraliq gʻildirak yoʻnalishni oʻzgartiradi, lekin nisbatni oʻzgartirmaydi.'],
  hk: 'Velosipedchilar tepalikka chiqish uchun “past uzatma”ga oʻtadi. Ularning oyoqlari xuddi oldingidek kuch bilan bosadi — unda orqa gʻildirak qanday qilib koʻproq aylantiruvchi kuch oladi?',
  tz: 'Keyingi safar: eshik tutqichidan chigʻirgacha — oʻqqa mahkamlangan gʻildirak.',
  q: gearQs.uz,
};

// ─────────────────────────────── The Wheel and Axle ───────────────────────────────

const wheelQs = bank('s-wheel-axle', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a wheel and axle?', o: ['A large wheel fixed to a smaller axle so that both turn together', 'A wheel that spins freely on a fixed axle', 'Two wheels joined by a belt', 'A wheel with no axle'], e: 'Because they are fixed together, a force on the rim of the wheel turns the axle with it — a lever that can go round and round.', h: 'They turn as one piece.' },
    uz: { p: 'Gʻildirak va oʻq nima?', o: ['Ikkalasi birga aylanishi uchun kichikroq oʻqqa mahkamlangan katta gʻildirak', 'Qoʻzgʻalmas oʻqda erkin aylanadigan gʻildirak', 'Tasma bilan bogʻlangan ikki gʻildirak', 'Oʻqsiz gʻildirak'], e: 'Ular bir-biriga mahkamlangani uchun gʻildirak gardishidagi kuch oʻqni ham birga aylantiradi — aylana boʻylab ishlay oladigan richag.', h: 'Ular bitta boʻlak sifatida aylanadi.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In a wheel and axle at balance, the moment of the effort on the wheel equals the moment of the load on the axle.', e: 'True. They turn about the same centre, so balance means effort × wheel radius = load × axle radius.', h: 'Principle of moments about the centre.' },
    uz: { p: 'Muvozanatdagi gʻildirak va oʻqda gʻildirakdagi qoʻyilgan kuch momenti oʻqdagi yuk momentiga teng.', e: 'Toʻgʻri. Ular bir xil markaz atrofida aylanadi, shuning uchun muvozanat qoʻyilgan kuch × gʻildirak radiusi = yuk × oʻq radiusi degani.', h: 'Markazga nisbatan momentlar qoidasi.' },
  },
  {
    t: 'num', a: 50, u: 'N', d: 1,
    en: { p: 'A winch has a handle of radius 0.40 m and an axle of radius 0.10 m. What effort on the handle holds a 200 N bucket still?', s: ['E × 0.40 = 200 × 0.10', 'E = 20 / 0.40', 'E = 50 N'], e: 'The handle is 4 times further from the centre than the rope, so a quarter of the force balances the load.', h: 'Effort × R = load × r.' },
    uz: { p: 'Chigʻir dastasi radiusi 0.40 m, oʻqi radiusi 0.10 m. 200 N li chelakni joyida ushlab turish uchun dastaga qancha kuch kerak?', s: ['E × 0.40 = 200 × 0.10', 'E = 20 / 0.40', 'E = 50 N'], e: 'Dasta markazdan arqondan 4 baravar uzoqda, shuning uchun kuchning choragi yukni muvozanatlaydi.', h: 'Qoʻyilgan kuch × R = yuk × r.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the mechanical advantage of an ideal wheel and axle?', o: ['Wheel radius ÷ axle radius', 'Axle radius ÷ wheel radius', 'Wheel radius × axle radius', 'Always 1'], e: 'From E × R = L × r, the load ÷ effort = R ÷ r. A big wheel on a thin axle gives a large advantage.', h: 'Rearrange E × R = L × r for L / E.' },
    uz: { p: 'Ideal gʻildirak va oʻqning kuchdan yutugʻi qancha?', o: ['Gʻildirak radiusi ÷ oʻq radiusi', 'Oʻq radiusi ÷ gʻildirak radiusi', 'Gʻildirak radiusi × oʻq radiusi', 'Doim 1'], e: 'E × R = L × r dan yuk ÷ qoʻyilgan kuch = R ÷ r. Ingichka oʻqdagi katta gʻildirak katta yutuq beradi.', h: 'E × R = L × r dan L / E ni ifodalang.' },
  },
  {
    t: 'num', a: 6, u: '', d: 2,
    en: { p: 'A steering wheel has a radius of 0.18 m and its shaft has a radius of 0.03 m. What is its mechanical advantage?', s: ['MA = R / r', 'MA = 0.18 / 0.03', 'MA = 6'], e: 'The driver’s hands are 6 times further out than the shaft, so they turn it with a sixth of the force.', h: 'Wheel radius over axle radius.' },
    uz: { p: 'Rul gʻildiragining radiusi 0.18 m, uning valining radiusi 0.03 m. Uning kuchdan yutugʻi qancha?', s: ['Yutuq = R / r', 'Yutuq = 0.18 / 0.03', 'Yutuq = 6'], e: 'Haydovchining qoʻllari valdan 6 baravar tashqarida, shuning uchun ular uni kuchning oltidan biri bilan aylantiradi.', h: 'Gʻildirak radiusi / oʻq radiusi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it hard to turn a tap whose handle has broken off, leaving only the thin spindle?', o: ['Your fingers now act at a tiny radius, so you need a much bigger force for the same moment', 'The tap has become heavier', 'Water pressure has increased', 'The spindle is slippery'], e: 'The handle was the “wheel”. Without it, the radius is tiny and M = F × r needs a huge F.', h: 'What happened to the radius?' },
    uz: { p: 'Nima uchun dastasi sinib, faqat ingichka shpindel qolgan joʻmrakni burash qiyin?', o: ['Barmoqlaringiz endi juda kichik radiusda taʼsir etadi, shuning uchun bir xil moment uchun ancha katta kuch kerak', 'Joʻmrak ogʻirlashib qolgan', 'Suv bosimi oshgan', 'Shpindel sirpanchiq'], e: 'Dasta “gʻildirak” edi. Usiz radius juda kichik va M = F × r juda katta F talab qiladi.', h: 'Radiusga nima boʻldi?' },
  },
  {
    t: 'num', a: 1.6, u: 'm', d: 2, tol: 0.02,
    en: { p: 'To raise a bucket 0.40 m, the winch axle (radius 0.10 m) must wind on 0.40 m of rope. How far does your hand travel round the handle (radius 0.40 m)?', s: ['Hand distance / rope distance = R / r = 0.40 / 0.10 = 4', 'hand distance = 4 × 0.40', 'hand distance = 1.6 m'], e: 'You push with a quarter of the force but move 4 times as far: the work in still equals the work out.', h: 'Both turn through the same angle.' },
    uz: { p: 'Chelakni 0.40 m ga koʻtarish uchun chigʻir oʻqi (radiusi 0.10 m) 0.40 m arqon oʻrashi kerak. Qoʻlingiz dasta atrofida (radiusi 0.40 m) qancha masofa bosib oʻtadi?', s: ['Qoʻl masofasi / arqon masofasi = R / r = 0.40 / 0.10 = 4', 'qoʻl masofasi = 4 × 0.40', 'qoʻl masofasi = 1.6 m'], e: 'Kuchning choragi bilan itarasiz, lekin 4 baravar uzoq harakatlanasiz: sarflangan ish hali ham olingan ishga teng.', h: 'Ikkalasi bir xil burchakka buriladi.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each device with the part that acts as the “wheel”.', pairs: [['Screwdriver', 'the handle'], ['Door knob', 'the knob'], ['Car', 'the steering wheel'], ['Winch', 'the crank handle']], e: 'In each case the part you grip has the larger radius; the shaft or spindle it turns is the axle.', h: 'Which part do you grip?' },
    uz: { p: 'Har bir qurilmani “gʻildirak” vazifasini bajaruvchi qismi bilan moslang.', pairs: [['Otvertka', 'dastasi'], ['Eshik tutqichi', 'dumaloq tutqich'], ['Mashina', 'rul gʻildiragi'], ['Chigʻir', 'tirsakli dasta']], e: 'Har holda siz ushlaydigan qism kattaroq radiusga ega; u aylantiradigan val yoki shpindel — oʻq.', h: 'Qaysi qismini ushlaysiz?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do screwdrivers for very tight screws have fat handles?', o: ['A larger handle radius gives a bigger moment for the same grip force', 'Fat handles are lighter', 'They stop the screwdriver bending', 'They make the tip sharper'], e: 'The handle is the wheel: a larger radius means more moment on the thin shaft for the same twisting force from your hand.', h: 'Wheel and axle.' },
    uz: { p: 'Nima uchun juda qattiq vintlar uchun otvertkalarning dastasi yoʻgʻon boʻladi?', o: ['Kattaroq dasta radiusi bir xil qoʻl kuchida kattaroq moment beradi', 'Yoʻgʻon dastalar yengilroq', 'Ular otvertkaning egilishini toʻxtatadi', 'Ular uchini oʻtkirroq qiladi'], e: 'Dasta — gʻildirak: kattaroq radius qoʻlingizning bir xil burash kuchida ingichka valga koʻproq moment beradi.', h: 'Gʻildirak va oʻq.' },
  },
  {
    t: 'num', a: 7500, u: 'N', d: 3,
    en: { p: 'A ship’s capstan has bars reaching 1.5 m from its centre and a drum of radius 0.20 m. Four sailors each push with 250 N at the ends of the bars. What is the largest rope tension they can hold?', s: ['Total effort = 4 × 250 = 1000 N at 1.5 m: moment = 1500 N·m', 'T × 0.20 = 1500', 'T = 7500 N'], e: 'The long bars and the small drum together multiply the four sailors’ effort 7.5 times.', h: 'Total moment of the efforts ÷ drum radius.' },
    uz: { p: 'Kema kabestanining richaglari markazdan 1.5 m ga yetadi, barabani radiusi 0.20 m. Toʻrt dengizchi har biri richaglar uchidan 250 N bilan itaradi. Ular ushlab tura oladigan eng katta arqon tarangligi qancha?', s: ['Umumiy kuch = 4 × 250 = 1000 N, 1.5 m da: moment = 1500 N·m', 'T × 0.20 = 1500', 'T = 7500 N'], e: 'Uzun richaglar va kichik baraban birgalikda toʻrt dengizchining kuchini 7.5 baravar koʻpaytiradi.', h: 'Qoʻyilgan kuchlar umumiy momenti ÷ baraban radiusi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If you apply the effort to the axle and let the wheel carry the load, the wheel and axle multiplies your force.', e: 'False. Used the other way round it multiplies distance and speed, not force: you need MORE force, but the rim moves further and faster. That is how a car’s axle drives a large road wheel.', h: 'Swap R and r in E × R = L × r.' },
    uz: { p: 'Agar qoʻyilgan kuchni oʻqqa bersangiz va yukni gʻildirak koʻtarsa, gʻildirak va oʻq kuchingizni koʻpaytiradi.', e: 'Notoʻgʻri. Teskari ishlatilganda u kuchni emas, masofa va tezlikni koʻpaytiradi: sizga KOʻPROQ kuch kerak, lekin gardish uzoqroq va tezroq harakatlanadi. Mashina oʻqi katta yoʻl gʻildiragini shunday aylantiradi.', h: 'E × R = L × r da R va r ni almashtiring.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student calculates the effort for a winch with handle radius 0.30 m and drum radius 0.05 m lifting 120 N. Which line is wrong?', lines: ['Take moments about the centre of the drum', 'Effort × 0.30 = 120 × 0.05', 'Effort = 120 × 0.30 / 0.05 = 720 N', 'So the winch has a mechanical advantage of 6'], e: 'Rearranging correctly gives effort = 120 × 0.05 / 0.30 = 20 N. The student swapped the radii, getting a huge force instead of a small one.', h: 'Should the effort be smaller or larger than the load?' },
    uz: { p: 'Oʻquvchi dasta radiusi 0.30 m va baraban radiusi 0.05 m boʻlgan, 120 N koʻtarayotgan chigʻir uchun qoʻyilgan kuchni hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['Momentlarni baraban markaziga nisbatan olamiz', 'Qoʻyilgan kuch × 0.30 = 120 × 0.05', 'Qoʻyilgan kuch = 120 × 0.30 / 0.05 = 720 N', 'Demak chigʻirning kuchdan yutugʻi 6'], e: 'Toʻgʻri ifodalash qoʻyilgan kuch = 120 × 0.05 / 0.30 = 20 N beradi. Oʻquvchi radiuslarni almashtirib, kichik kuch oʻrniga ulkan kuch olgan.', h: 'Qoʻyilgan kuch yukdan kichik boʻlishi kerakmi yoki katta?' },
  },
  {
    t: 'num', a: 20, u: 'N', d: 2,
    en: { p: 'A winch has a handle radius of 0.30 m and a drum radius of 0.05 m. What effort holds a 120 N load?', s: ['E × 0.30 = 120 × 0.05', 'E = 6 / 0.30', 'E = 20 N'], e: 'A mechanical advantage of 0.30 / 0.05 = 6 turns a 20 N push into 120 N of lift.', h: 'E = L × r / R.' },
    uz: { p: 'Chigʻir dastasi radiusi 0.30 m, barabani radiusi 0.05 m. 120 N li yukni qancha kuch ushlab turadi?', s: ['E × 0.30 = 120 × 0.05', 'E = 6 / 0.30', 'E = 20 N'], e: '0.30 / 0.05 = 6 kuchdan yutuq 20 N itarishni 120 N koʻtarishga aylantiradi.', h: 'E = L × r / R.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the effort on a wheel and axle in order.', items: ['Measure the wheel (handle) radius R', 'Measure the axle (drum) radius r', 'Write effort × R = load × r', 'Solve: effort = load × r / R'], e: 'Moments about the shared centre give the effort directly.', h: 'Measurements first, then the moment equation.' },
    uz: { p: 'Gʻildirak va oʻqdagi qoʻyilgan kuchni topish bosqichlarini tartiblang.', items: ['Gʻildirak (dasta) radiusi R ni oʻlchash', 'Oʻq (baraban) radiusi r ni oʻlchash', 'Qoʻyilgan kuch × R = yuk × r deb yozish', 'Yechish: qoʻyilgan kuch = yuk × r / R'], e: 'Umumiy markazga nisbatan momentlar qoʻyilgan kuchni bevosita beradi.', h: 'Avval oʻlchashlar, soʻng moment tenglamasi.' },
  },
  {
    t: 'fill', a: 8, d: 1,
    en: { p: 'Complete the sentence.', sen: 'A wheel of radius 0.40 m fixed to an axle of radius 0.05 m has a mechanical advantage of ___.', e: '0.40 / 0.05 = 8: the effort needed is an eighth of the load.', h: 'R ÷ r.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Radiusi 0.05 m boʻlgan oʻqqa mahkamlangan radiusi 0.40 m li gʻildirakning kuchdan yutugʻi ___.', e: '0.40 / 0.05 = 8: kerakli kuch yukning sakkizdan biri.', h: 'R ÷ r.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these is NOT an example of a wheel and axle?', o: ['A see-saw', 'A door knob', 'A pencil sharpener handle', 'A bicycle pedal crank and its axle'], e: 'A see-saw is a simple lever that rocks; it cannot turn continuously. The others are wheels (or cranks) fixed to shafts.', h: 'Which one cannot go round and round?' },
    uz: { p: 'Quyidagilardan qaysi biri gʻildirak va oʻq misoli EMAS?', o: ['Argʻimchoq', 'Eshik tutqichi', 'Qalam ochgich dastasi', 'Velosiped pedali shatuni va uning oʻqi'], e: 'Argʻimchoq tebranadigan oddiy richag; u uzluksiz aylana olmaydi. Qolganlari valga mahkamlangan gʻildiraklar (yoki shatunlar).', h: 'Qaysi biri aylana boʻylab aylana olmaydi?' },
  },
  {
    t: 'num', a: 0.6, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A 900 N load must be held on a drum of radius 0.10 m by a 150 N effort. How long must the handle be (its radius)?', s: ['E × R = L × r', 'R = 900 × 0.10 / 150', 'R = 0.6 m'], e: 'A mechanical advantage of 6 is needed, so the handle must reach 6 times the drum radius.', h: 'Rearrange for R.' },
    uz: { p: '900 N li yukni radiusi 0.10 m boʻlgan barabanda 150 N kuch bilan ushlab turish kerak. Dasta qancha uzun (uning radiusi) boʻlishi kerak?', s: ['E × R = L × r', 'R = 900 × 0.10 / 150', 'R = 0.6 m'], e: '6 kuchdan yutuq kerak, shuning uchun dasta baraban radiusidan 6 baravar uzoqqa yetishi kerak.', h: 'R ni ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A car’s engine turns the axle, and the large road wheels turn with it. What does this arrangement give the car?', o: ['A greater speed at the rim than at the axle, at the cost of a smaller force', 'A greater force at the road than at the axle', 'No change in speed or force', 'A force advantage equal to R / r'], e: 'Driving the axle and letting the rim do the work multiplies speed: the tyre’s edge travels much further per turn than the axle surface.', h: 'Here the effort is on the axle, not the wheel.' },
    uz: { p: 'Mashina dvigateli oʻqni aylantiradi, katta yoʻl gʻildiraklari u bilan birga aylanadi. Bu tuzilish mashinaga nima beradi?', o: ['Gardishda oʻqdagidan kattaroq tezlik, kichikroq kuch evaziga', 'Yoʻlda oʻqdagidan kattaroq kuch', 'Tezlik ham, kuch ham oʻzgarmaydi', 'R / r ga teng kuchdan yutuq'], e: 'Oʻqni aylantirib, ishni gardishga bajartirish tezlikni koʻpaytiradi: shina cheti har aylanishda oʻq sirtidan ancha koʻp masofa bosib oʻtadi.', h: 'Bu yerda kuch gʻildirakka emas, oʻqqa qoʻyiladi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A wheel and axle is really a lever whose arms are the two radii, able to turn all the way round.', e: 'True. The centre is the pivot, the wheel radius is the effort arm and the axle radius is the load arm — but unlike a lever it can keep turning.', h: 'Compare with E × d₁ = L × d₂.' },
    uz: { p: 'Gʻildirak va oʻq aslida yelkalari ikki radius boʻlgan va toʻliq aylana oladigan richagdir.', e: 'Toʻgʻri. Markaz — tayanch nuqta, gʻildirak radiusi — kuch yelkasi, oʻq radiusi — yuk yelkasi; lekin richagdan farqli ravishda u aylanishni davom ettira oladi.', h: 'E × d₁ = L × d₂ bilan solishtiring.' },
  },
  {
    t: 'num', a: 2.5, u: 'N', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: in a lab wheel and axle, a 1.0 kg mass hangs on a string wound round the axle (radius 2.0 cm), and a newton-meter pulls on a string round the wheel (radius 8.0 cm) to hold it still. What should the newton-meter read? (g = 10 N/kg)', s: ['Load = 1.0 × 10 = 10 N', 'E = 10 × 2.0 / 8.0', 'E = 2.5 N'], e: 'The newton-meter should read a quarter of the load.', h: 'Radii can stay in cm because only their ratio matters.' },
    uz: { p: 'Amaliy: laboratoriya gʻildirak va oʻqida 1.0 kg li yuk oʻqqa (radiusi 2.0 sm) oʻralgan ipga osilgan, dinamometr esa uni joyida ushlab turish uchun gʻildirakka (radiusi 8.0 sm) oʻralgan ipni tortadi. Dinamometr nimani koʻrsatishi kerak? (g = 10 N/kg)', s: ['Yuk = 1.0 × 10 = 10 N', 'E = 10 × 2.0 / 8.0', 'E = 2.5 N'], e: 'Dinamometr yukning choragini koʻrsatishi kerak.', h: 'Radiuslarni sm da qoldirish mumkin, chunki faqat ularning nisbati muhim.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to measure the radius of the lab wheel accurately, which method is best?', o: ['Wrap a string once round the rim, measure its length (the circumference) and divide by 2π', 'Guess it by eye', 'Measure the diameter with a ruler held at an angle', 'Weigh the wheel'], e: 'A string round the rim measures the circumference precisely; r = C / 2π. Repeat a few times and average to reduce error.', h: 'C = 2πr.' },
    uz: { p: 'Amaliy: laboratoriya gʻildiragi radiusini aniq oʻlchash uchun qaysi usul eng yaxshi?', o: ['Gardishni ip bilan bir marta oʻrash, uning uzunligini (aylana uzunligini) oʻlchash va 2π ga boʻlish', 'Koʻz bilan taxmin qilish', 'Diametrni qiya ushlangan chizgʻich bilan oʻlchash', 'Gʻildirakni tortish'], e: 'Gardish atrofidagi ip aylana uzunligini aniq oʻlchaydi; r = C / 2π. Xatoni kamaytirish uchun bir necha marta takrorlang va oʻrtachalang.', h: 'C = 2πr.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A water well winch makes lifting a full bucket easier because…', o: ['the handle is much further from the centre than the rope on the drum', 'the bucket weighs less on a winch', 'the rope is shorter', 'water is lighter when it is moving'], e: 'The long crank handle gives the effort a big moment arm, so a small push balances the bucket’s weight acting at the drum’s small radius.', h: 'Compare the two radii.' },
    uz: { p: 'Quduq chigʻiri toʻla chelakni koʻtarishni osonlashtiradi, chunki…', o: ['dasta markazdan barabandagi arqondan ancha uzoqda', 'chigʻirda chelak kamroq tortadi', 'arqon qisqaroq', 'harakatlanayotgan suv yengilroq'], e: 'Uzun tirsakli dasta qoʻyilgan kuchga katta yelka beradi, shuning uchun kichik itarish barabanning kichik radiusida taʼsir etuvchi chelak ogʻirligini muvozanatlaydi.', h: 'Ikki radiusni solishtiring.' },
  },
  {
    t: 'num', a: 80, u: '%', d: 3, tol: 0.02,
    en: { p: 'A winch with mechanical advantage 5 (ideal) actually needs 50 N to lift a 200 N load at a steady speed. What is its efficiency?', s: ['Actual force ratio = 200 / 50 = 4', 'efficiency = actual ratio / ideal ratio = 4 / 5', 'efficiency = 80%'], e: 'Friction at the axle bearings means 20% of the work is wasted as heat.', h: 'Compare the actual force ratio with the ideal one.' },
    uz: { p: 'Kuchdan yutugʻi 5 (ideal) boʻlgan chigʻir 200 N yukni oʻzgarmas tezlikda koʻtarish uchun aslida 50 N talab qiladi. Uning FIK i qancha?', s: ['Haqiqiy kuchlar nisbati = 200 / 50 = 4', 'FIK = haqiqiy nisbat / ideal nisbat = 4 / 5', 'FIK = 80%'], e: 'Oʻq podshipniklaridagi ishqalanish tufayli ishning 20% i issiqlik sifatida isrof boʻladi.', h: 'Haqiqiy kuchlar nisbatini ideal nisbat bilan solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Older cars without power steering had larger steering wheels than modern cars. Why?', o: ['A larger radius let drivers turn the heavy front wheels with less force', 'Larger wheels looked better', 'They made the car go faster', 'The roads were straighter'], e: 'More radius means more moment for the same push on the rim. Power steering now does most of the work, so smaller wheels are fine.', h: 'Wheel and axle advantage.' },
    uz: { p: 'Gidrokuchaytirgichsiz eski mashinalarda rul gʻildiraklari zamonaviy mashinalarnikidan kattaroq edi. Nima uchun?', o: ['Kattaroq radius haydovchilarga ogʻir oldingi gʻildiraklarni kamroq kuch bilan burishga imkon berardi', 'Katta rul chiroyliroq koʻrinardi', 'Ular mashinani tezroq yurgizardi', 'Yoʻllar toʻgʻriroq edi'], e: 'Kattaroq radius gardishdagi bir xil itarishda koʻproq moment degani. Endi ishning katta qismini gidrokuchaytirgich bajaradi, shuning uchun kichikroq rul yetarli.', h: 'Gʻildirak va oʻq yutugʻi.' },
  },
  {
    t: 'num', a: 100, u: 'N', d: 2,
    en: { p: 'A door knob of radius 0.03 m is turned with a 20 N force at its rim. The spindle inside has a radius of 0.006 m. Ideally, what force does the spindle’s edge exert on the latch mechanism?', s: ['F × 0.006 = 20 × 0.03', 'F = 0.6 / 0.006', 'F = 100 N'], e: 'The knob is 5 times wider than the spindle, so a gentle 20 N twist becomes 100 N at the spindle — enough to pull back a stiff latch.', h: 'Moments about the centre of the knob.' },
    uz: { p: 'Radiusi 0.03 m boʻlgan eshik tutqichi gardishida 20 N kuch bilan buraladi. Ichidagi shpindel radiusi 0.006 m. Ideal holda shpindel cheti qulf mexanizmiga qanday kuch bilan taʼsir etadi?', s: ['F × 0.006 = 20 × 0.03', 'F = 0.6 / 0.006', 'F = 100 N'], e: 'Tutqich shpindeldan 5 baravar keng, shuning uchun yengil 20 N burash shpindelda 100 N ga aylanadi — qattiq tilchani tortib olishga yetarli.', h: 'Tutqich markaziga nisbatan momentlar.' },
  },
]);

export const sWheelAxle: Lesson = {
  id: 's-wheel-axle',
  title: 'The Wheel and Axle',
  tagline: 'A lever that can turn all the way round',
  level: 2,
  hook: 'A tap with its handle snapped off is almost impossible to turn with your fingers. Put the handle back and it turns easily. Why does a handle make such a difference?',
  teaser: 'Next time: how cranes lift huge loads without toppling over.',
  concepts: [
    { heading: 'A rotating lever', body: 'A **wheel and axle** is a large wheel (or handle, or crank) **fixed** to a smaller axle, so both turn together about the same centre. It works like a lever with arms equal to the two radii — but it can turn **continuously**.' },
    { heading: 'Balancing moments', body: 'About the centre: **effort × R = load × r**, where R is the wheel radius and r the axle radius. The **mechanical advantage** is **R / r**: a big wheel on a thin axle gives a big force advantage.' },
    { heading: 'Force for distance', body: 'Both turn through the same angle, so the rim moves **R / r times further** than the axle surface. As with every machine, the smaller effort moves further, and **work in = work out** for an ideal device.' },
    { heading: 'Used the other way', body: 'Drive the **axle** and the rim moves faster and further, with a **smaller force** — the way car axles drive road wheels. Real wheels and axles lose some work to **friction** in the bearings.' },
  ],
  formulas: [
    {
      name: 'Wheel and axle balance',
      expr: 'E × R = L × r',
      vars: [
        { sym: 'E', meaning: 'effort on the wheel’s rim', unit: 'N' },
        { sym: 'R', meaning: 'radius of the wheel (or handle)', unit: 'm' },
        { sym: 'L', meaning: 'load on the axle', unit: 'N' },
        { sym: 'r', meaning: 'radius of the axle (or drum)', unit: 'm' },
      ],
      note: 'Moments about the shared centre. Mechanical advantage = R / r for an ideal wheel and axle.',
    },
  ],
  visual: { kind: 'lever', caption: 'Slide the weights: a small weight far from the pivot balances a large one close to it. A wheel and axle is the same balance, with the radii as the distances.' },
  worked: {
    title: 'Lifting a bucket from a well',
    steps: ['Handle radius R = 0.40 m; drum radius r = 0.10 m; bucket 200 N', 'Moments: E × 0.40 = 200 × 0.10', 'E = 50 N — a mechanical advantage of 4', 'To raise the bucket 0.40 m, the hand travels 4 × 0.40 = 1.6 m round the handle'],
  },
  objectives: ['Describe a wheel and axle as a rotating lever', 'Use E × R = L × r to find efforts, loads and radii', 'Calculate the mechanical advantage and efficiency of a wheel and axle'],
  realWorld: 'Door knobs, screwdrivers, steering wheels, taps, winches and bicycle cranks are all wheels and axles: a wide grip turning a narrow shaft.',
  questions: wheelQs.questions,
  review: ['A wheel and axle turn together about one centre.', 'Balance: effort × R = load × r.', 'Mechanical advantage = R / r.', 'The effort moves R / r times as far as the load.'],
};

export const sWheelAxleUz: LessonPack = {
  c: [
    ['Aylanuvchi richag', '**Gʻildirak va oʻq** — kichikroq oʻqqa **mahkamlangan** katta gʻildirak (yoki dasta, yoki tirsak), shuning uchun ikkalasi bir xil markaz atrofida birga aylanadi. U yelkalari ikki radiusga teng richag kabi ishlaydi — lekin **uzluksiz** aylana oladi.'],
    ['Momentlarni muvozanatlash', 'Markazga nisbatan: **qoʻyilgan kuch × R = yuk × r**, bu yerda R — gʻildirak radiusi, r — oʻq radiusi. **Kuchdan yutuq** **R / r**: ingichka oʻqdagi katta gʻildirak katta kuch yutugʻini beradi.'],
    ['Kuch evaziga masofa', 'Ikkalasi bir xil burchakka buriladi, shuning uchun gardish oʻq sirtidan **R / r baravar uzoqroq** harakatlanadi. Har bir mexanizmdagi kabi kichikroq kuch uzoqroq harakatlanadi va ideal qurilmada **sarflangan ish = olingan ish**.'],
    ['Teskari foydalanish', '**Oʻqni** aylantiring — gardish tezroq va uzoqroq, **kichikroq kuch** bilan harakatlanadi; mashina oʻqlari yoʻl gʻildiraklarini shunday aylantiradi. Haqiqiy gʻildirak va oʻqlar ishning bir qismini podshipniklardagi **ishqalanishga** yoʻqotadi.'],
  ],
  f: [{ n: 'Gʻildirak va oʻq muvozanati', v: ['gʻildirak gardishidagi qoʻyilgan kuch', 'gʻildirak (yoki dasta) radiusi', 'oʻqdagi yuk', 'oʻq (yoki baraban) radiusi'], note: 'Umumiy markazga nisbatan momentlar. Ideal gʻildirak va oʻq uchun kuchdan yutuq = R / r.' }],
  cap: 'Yuklarni suring: tayanch nuqtadan uzoqdagi kichik yuk yaqindagi katta yukni muvozanatlaydi. Gʻildirak va oʻq ham xuddi shunday muvozanat, faqat masofalar oʻrnida radiuslar.',
  w: { t: 'Quduqdan chelak koʻtarish', s: ['Dasta radiusi R = 0.40 m; baraban radiusi r = 0.10 m; chelak 200 N', 'Momentlar: E × 0.40 = 200 × 0.10', 'E = 50 N — kuchdan 4 baravar yutuq', 'Chelakni 0.40 m ga koʻtarish uchun qoʻl dasta atrofida 4 × 0.40 = 1.6 m yoʻl bosadi'] },
  obj: ['Gʻildirak va oʻqni aylanuvchi richag sifatida tavsiflash', 'Qoʻyilgan kuchlar, yuklar va radiuslarni topish uchun E × R = L × r dan foydalanish', 'Gʻildirak va oʻqning kuchdan yutugʻi va FIK ini hisoblash'],
  rw: 'Eshik tutqichlari, otvertkalar, rul gʻildiraklari, joʻmraklar, chigʻirlar va velosiped shatunlari — barchasi gʻildirak va oʻq: ingichka valni aylantiruvchi keng tutqich.',
  r: ['Gʻildirak va oʻq bitta markaz atrofida birga aylanadi.', 'Muvozanat: qoʻyilgan kuch × R = yuk × r.', 'Kuchdan yutuq = R / r.', 'Qoʻyilgan kuch yukdan R / r baravar uzoq harakatlanadi.'],
  hk: 'Dastasi sinib qolgan joʻmrakni barmoqlar bilan burash deyarli imkonsiz. Dastani qaytarib qoʻying — u oson buriladi. Nima uchun dasta shunchalik katta farq qiladi?',
  tz: 'Keyingi safar: kranlar ulkan yuklarni agʻdarilib ketmasdan qanday koʻtaradi.',
  q: wheelQs.uz,
};

// ─────────────────────────────── Cranes and Counterweights ───────────────────────────────

const craneQs = bank('s-cranes', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why does a tower crane have a heavy concrete counterweight on its short arm?', o: ['To balance the moment of the load on the long arm about the tower', 'To make the crane taller', 'To lift the load faster', 'To stop the cable stretching'], e: 'The load on the long arm tries to tip the crane one way; the counterweight on the short arm gives an opposite moment about the tower.', h: 'Think about moments about the top of the tower.' },
    uz: { p: 'Nima uchun minorali kranning qisqa strelasida ogʻir beton qarshi yuk bor?', o: ['Uzun strelada yukning minoraga nisbatan momentini muvozanatlash uchun', 'Kranni balandroq qilish uchun', 'Yukni tezroq koʻtarish uchun', 'Trosning choʻzilishini toʻxtatish uchun'], e: 'Uzun streladagi yuk kranni bir tomonga agʻdarishga harakat qiladi; qisqa streladagi qarshi yuk minoraga nisbatan teskari moment beradi.', h: 'Minora tepasiga nisbatan momentlarni oʻylang.' },
  },
  {
    t: 'num', a: 40000, u: 'N', d: 1,
    en: { p: 'A crane lifts a 10 000 N load 20 m from its tower. The counterweight sits 5.0 m on the other side. What counterweight balances the load?', s: ['C × 5.0 = 10 000 × 20', 'C = 200 000 / 5.0', 'C = 40 000 N'], e: 'The counterweight is 4 times closer to the tower, so it must be 4 times heavier.', h: 'Moments about the tower.' },
    uz: { p: 'Kran 10 000 N yukni minoradan 20 m uzoqlikda koʻtaradi. Qarshi yuk narigi tomonda 5.0 m da joylashgan. Qanday qarshi yuk yukni muvozanatlaydi?', s: ['C × 5.0 = 10 000 × 20', 'C = 200 000 / 5.0', 'C = 40 000 N'], e: 'Qarshi yuk minoraga 4 baravar yaqin, shuning uchun u 4 baravar ogʻir boʻlishi kerak.', h: 'Minoraga nisbatan momentlar.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A crane can lift heavier loads close to its tower than at the far end of its jib.', e: 'True. A load further out has a bigger moment, so the safe load falls as the distance increases. Crane cabs show a load chart for this reason.', h: 'Moment = load × distance.' },
    uz: { p: 'Kran strelasining uzoq uchiga qaraganda minoraga yaqinda ogʻirroq yuklarni koʻtara oladi.', e: 'Toʻgʻri. Uzoqroqdagi yukning momenti kattaroq, shuning uchun masofa ortgan sari xavfsiz yuk kamayadi. Shu sababli kran kabinalarida yuk jadvali boʻladi.', h: 'Moment = yuk × masofa.' },
  },
  {
    t: 'num', a: 8000, u: 'N', d: 2,
    en: { p: 'A crane’s maximum safe moment about its tower is 160 000 N·m. What is the heaviest load it can carry 20 m out?', s: ['load × 20 = 160 000', 'load = 160 000 / 20', 'load = 8000 N'], e: 'The same crane could carry 16 000 N at 10 m: halving the distance doubles the safe load.', h: 'Divide the safe moment by the distance.' },
    uz: { p: 'Kranning minoraga nisbatan eng katta xavfsiz momenti 160 000 N·m. U 20 m uzoqlikda eng koʻpi bilan qancha yuk koʻtara oladi?', s: ['yuk × 20 = 160 000', 'yuk = 160 000 / 20', 'yuk = 8000 N'], e: 'Oʻsha kran 10 m da 16 000 N koʻtara olardi: masofani ikki baravar kamaytirish xavfsiz yukni ikki baravar oshiradi.', h: 'Xavfsiz momentni masofaga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'When the crane is NOT carrying a load, what could the counterweight do?', o: ['Tip the crane backwards, towards the counterweight', 'Nothing at all', 'Make the jib longer', 'Pull the load hook upwards'], e: 'Unloaded, only the counterweight gives a large moment, so the crane leans the other way. Its base must be wide enough to resist this too.', h: 'What balances the counterweight when there is no load?' },
    uz: { p: 'Kran yuk KOʻTARMAYOTGANDA qarshi yuk nima qilishi mumkin?', o: ['Kranni orqaga, qarshi yuk tomonga agʻdarishi', 'Umuman hech narsa', 'Strelani uzaytirishi', 'Yuk ilgagini yuqoriga tortishi'], e: 'Yuksiz holda faqat qarshi yuk katta moment beradi, shuning uchun kran teskari tomonga ogʻadi. Uning asosi bunga ham qarshilik koʻrsatadigan darajada keng boʻlishi kerak.', h: 'Yuk boʻlmaganda qarshi yukni nima muvozanatlaydi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Many cranes have a trolley that moves the counterweight in and out. Why?', o: ['To match its moment to each load, keeping the crane balanced', 'To make the counterweight heavier', 'To lift the load higher', 'To change the length of the tower'], e: 'Moving the counterweight changes its distance and therefore its moment, so it can balance light loads and heavy loads alike.', h: 'Moment = weight × distance: which can be changed easily?' },
    uz: { p: 'Koʻp kranlarda qarshi yukni ichkariga va tashqariga suradigan aravacha bor. Nima uchun?', o: ['Uning momentini har bir yukka moslab, kranni muvozanatda saqlash uchun', 'Qarshi yukni ogʻirroq qilish uchun', 'Yukni balandroq koʻtarish uchun', 'Minora uzunligini oʻzgartirish uchun'], e: 'Qarshi yukni surish uning masofasini va demak momentini oʻzgartiradi, shuning uchun u yengil yuklarni ham, ogʻir yuklarni ham muvozanatlay oladi.', h: 'Moment = ogʻirlik × masofa: qaysi birini oson oʻzgartirish mumkin?' },
  },
  {
    t: 'num', a: 7.5, u: 'm', d: 2,
    en: { p: 'A 30 000 N counterweight must balance a 15 000 N load hung 15 m from the tower. How far from the tower should the counterweight sit?', s: ['30 000 × d = 15 000 × 15', 'd = 225 000 / 30 000', 'd = 7.5 m'], e: 'Twice the weight needs half the distance.', h: 'Moments about the tower.' },
    uz: { p: '30 000 N qarshi yuk minoradan 15 m uzoqlikda osilgan 15 000 N yukni muvozanatlashi kerak. Qarshi yuk minoradan qancha uzoqlikda turishi kerak?', s: ['30 000 × d = 15 000 × 15', 'd = 225 000 / 30 000', 'd = 7.5 m'], e: 'Ikki baravar ogʻirlikka ikki baravar kam masofa kerak.', h: 'Minoraga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A mobile crane puts out wide legs called outriggers before lifting. What do they do?', o: ['Widen the base, so the load’s weight line must move further before the crane tips', 'Make the crane lighter', 'Increase the length of the jib', 'Reduce the weight of the load'], e: 'Tipping happens when the overall centre of mass moves outside the base. Outriggers push the edge of the base further out, allowing bigger moments safely.', h: 'Where is the tipping edge?' },
    uz: { p: 'Koʻchma kran yuk koʻtarishdan oldin autrigerlar deb ataladigan keng oyoqlarini chiqaradi. Ular nima qiladi?', o: ['Asosni kengaytiradi, shunda kran agʻdarilishidan oldin yuk ogʻirlik chizigʻi uzoqroqqa siljishi kerak boʻladi', 'Kranni yengillashtiradi', 'Strela uzunligini oshiradi', 'Yuk ogʻirligini kamaytiradi'], e: 'Agʻdarilish umumiy massa markazi asosdan tashqariga chiqqanda roʻy beradi. Autrigerlar asos chetini uzoqroqqa suradi va kattaroq momentlarga xavfsiz yoʻl qoʻyadi.', h: 'Agʻdarilish cheti qayerda?' },
  },
  {
    t: 'num', a: 2.5, u: 'm', d: 3,
    en: { p: 'A small crane truck weighs 60 000 N, with its centre of mass 2.0 m behind the front tipping edge (the outrigger feet). How far in front of that edge can a 48 000 N load hang before the truck starts to tip?', s: ['On the point of tipping, moments about the front edge balance', '48 000 × d = 60 000 × 2.0', 'd = 2.5 m'], e: 'Beyond 2.5 m, the load’s moment about the edge would exceed the truck’s restoring moment and it would tip forward.', h: 'Take moments about the tipping edge.' },
    uz: { p: 'Kichik kran-yuk mashinasi 60 000 N, uning massa markazi oldingi agʻdarilish chetidan (autriger tayanchlaridan) 2.0 m orqada. Mashina agʻdarila boshlashidan oldin 48 000 N yuk oʻsha chetdan oldinga qancha uzoqlikda osilishi mumkin?', s: ['Agʻdarilish arafasida oldingi chetga nisbatan momentlar muvozanatlashadi', '48 000 × d = 60 000 × 2.0', 'd = 2.5 m'], e: '2.5 m dan uzoqda yukning chetga nisbatan momenti mashinaning tiklovchi momentidan oshib ketadi va u oldinga agʻdariladi.', h: 'Momentlarni agʻdarilish chetiga nisbatan oling.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A crane’s safe moment is 120 000 N·m. Match each distance with the largest safe load.', pairs: [['10 m', '12 000 N'], ['20 m', '6000 N'], ['30 m', '4000 N'], ['40 m', '3000 N']], e: 'Safe load = 120 000 / distance: the load chart is an inverse relationship.', h: 'Divide 120 000 by each distance.' },
    uz: { p: 'Kranning xavfsiz momenti 120 000 N·m. Har bir masofani eng katta xavfsiz yuk bilan moslang.', pairs: [['10 m', '12 000 N'], ['20 m', '6000 N'], ['30 m', '4000 N'], ['40 m', '3000 N']], e: 'Xavfsiz yuk = 120 000 / masofa: yuk jadvali teskari proporsional bogʻlanish.', h: '120 000 ni har bir masofaga boʻling.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'If a crane is perfectly balanced by its counterweight, there is no force on its tower.', e: 'False. Balanced moments stop it toppling, but the tower must still hold up the load, the counterweight and the jib: a huge downward force.', h: 'Balanced moments ≠ no force.' },
    uz: { p: 'Agar kran qarshi yuki bilan mukammal muvozanatlashgan boʻlsa, uning minorasiga hech qanday kuch taʼsir etmaydi.', e: 'Notoʻgʻri. Muvozanatlashgan momentlar uni agʻdarilishdan saqlaydi, lekin minora baribir yukni, qarshi yukni va strelani ushlab turishi kerak: ulkan pastga kuch.', h: 'Muvozanatlashgan momentlar ≠ kuch yoʻq.' },
  },
  {
    t: 'num', a: 50000, u: 'N', d: 2,
    en: { p: 'A balanced crane carries a 10 000 N load and a 40 000 N counterweight. Ignoring the jib’s weight, what force does the tower support?', s: ['Up = down', 'F = 10 000 + 40 000', 'F = 50 000 N'], e: 'The counterweight balances the moments but adds to the force on the tower: here it is 4 times the load itself.', h: 'Add the downward forces.' },
    uz: { p: 'Muvozanatdagi kran 10 000 N yuk va 40 000 N qarshi yuk koʻtaradi. Strela ogʻirligini hisobga olmasak, minora qanday kuchni ushlab turadi?', s: ['Yuqoriga = pastga', 'F = 10 000 + 40 000', 'F = 50 000 N'], e: 'Qarshi yuk momentlarni muvozanatlaydi, lekin minoraga tushadigan kuchga qoʻshiladi: bu yerda u yukning oʻzidan 4 baravar koʻp.', h: 'Pastga kuchlarni qoʻshing.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'A crane operator prepares to lift a load. Put the safety checks in order.', items: ['Find the load’s weight', 'Find how far from the tower it must be lifted', 'Check the load chart: is load × distance within the safe moment?', 'Set the counterweight position', 'Lift slowly and watch the moment indicator'], e: 'Weight and distance give the moment; the chart and counterweight keep it within safe limits.', h: 'You need the moment before you can check it.' },
    uz: { p: 'Kran operatori yuk koʻtarishga tayyorlanmoqda. Xavfsizlik tekshiruvlarini tartiblang.', items: ['Yuk ogʻirligini aniqlash', 'U minoradan qancha uzoqlikda koʻtarilishi kerakligini aniqlash', 'Yuk jadvalini tekshirish: yuk × masofa xavfsiz moment chegarasidami?', 'Qarshi yuk holatini oʻrnatish', 'Sekin koʻtarish va moment koʻrsatkichini kuzatish'], e: 'Ogʻirlik va masofa momentni beradi; jadval va qarshi yuk uni xavfsiz chegarada saqlaydi.', h: 'Momentni tekshirishdan oldin uni bilish kerak.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student checks a lift: crane safe moment 200 000 N·m; load 12 000 N at 18 m. Which line is wrong?', lines: ['Moment of the load = 12 000 × 18', '= 216 000 N·m', 'This is less than 200 000 N·m, so the lift is safe', 'Moving the load in to 15 m would give 180 000 N·m'], e: '216 000 N·m is MORE than the 200 000 N·m limit, so the lift is unsafe at 18 m. At 15 m it would be safe.', h: 'Compare 216 000 with 200 000.' },
    uz: { p: 'Oʻquvchi koʻtarishni tekshiradi: kranning xavfsiz momenti 200 000 N·m; 18 m da 12 000 N yuk. Qaysi qator notoʻgʻri?', lines: ['Yuk momenti = 12 000 × 18', '= 216 000 N·m', 'Bu 200 000 N·m dan kam, demak koʻtarish xavfsiz', 'Yukni 15 m ga yaqinlashtirish 180 000 N·m beradi'], e: '216 000 N·m 200 000 N·m chegarasidan KOʻP, demak 18 m da koʻtarish xavfli. 15 m da u xavfsiz boʻlardi.', h: '216 000 ni 200 000 bilan solishtiring.' },
  },
  {
    t: 'fill', a: 16, u: 'm', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A crane with a safe moment of 80 000 N·m can carry a 5000 N load at most ___ m from its tower.', e: '80 000 / 5000 = 16 m. Any further out and the moment would exceed the limit.', h: 'Distance = safe moment ÷ load.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Xavfsiz momenti 80 000 N·m boʻlgan kran 5000 N yukni minorasidan koʻpi bilan ___ m uzoqlikda koʻtara oladi.', e: '80 000 / 5000 = 16 m. Bundan uzoqroqda moment chegaradan oshib ketardi.', h: 'Masofa = xavfsiz moment ÷ yuk.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A crane’s jib itself weighs 50 000 N, with its centre of mass 8 m out on the load side. How does this affect the counterweight needed?', o: ['The counterweight must also balance the jib’s moment of 400 000 N·m', 'It makes no difference: the jib is part of the crane', 'It reduces the counterweight needed', 'It only matters when there is no load'], e: 'Every weight with a moment about the tower must be included. A heavy jib on the load side needs extra counterweight even before any load is lifted.', h: 'Does the jib’s weight have a moment arm about the tower?' },
    uz: { p: 'Kran strelasining oʻzi 50 000 N, massa markazi yuk tomonida 8 m uzoqlikda. Bu kerakli qarshi yukka qanday taʼsir qiladi?', o: ['Qarshi yuk strelaning 400 000 N·m momentini ham muvozanatlashi kerak', 'Farqi yoʻq: strela kranning bir qismi', 'U kerakli qarshi yukni kamaytiradi', 'U faqat yuk boʻlmaganda ahamiyatli'], e: 'Minoraga nisbatan momentga ega har bir ogʻirlik hisobga olinishi kerak. Yuk tomonidagi ogʻir strela hech qanday yuk koʻtarilmasdan oldin ham qoʻshimcha qarshi yuk talab qiladi.', h: 'Strela ogʻirligining minoraga nisbatan yelkasi bormi?' },
  },
  {
    t: 'num', a: 120000, u: 'N', d: 3,
    en: { p: 'A crane carries a 20 000 N load 25 m out and has a 50 000 N jib whose centre of mass is 8 m out on the same side. The counterweight sits 7.5 m on the other side. What counterweight balances everything?', s: ['Load-side moments: 20 000 × 25 + 50 000 × 8 = 500 000 + 400 000 = 900 000 N·m', 'C × 7.5 = 900 000', 'C = 120 000 N'], e: 'The jib alone needs over 53 000 N of counterweight; the load needs the rest.', h: 'Add both moments on the load side.' },
    uz: { p: 'Kran 25 m uzoqlikda 20 000 N yuk koʻtaradi va massa markazi oʻsha tomonda 8 m da boʻlgan 50 000 N li strelaga ega. Qarshi yuk narigi tomonda 7.5 m da. Qanday qarshi yuk hammasini muvozanatlaydi?', s: ['Yuk tomonidagi momentlar: 20 000 × 25 + 50 000 × 8 = 500 000 + 400 000 = 900 000 N·m', 'C × 7.5 = 900 000', 'C = 120 000 N'], e: 'Strelaning oʻzi 53 000 N dan ortiq qarshi yuk talab qiladi; qolganini yuk talab qiladi.', h: 'Yuk tomonidagi ikkala momentni qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which everyday object works like a crane with a counterweight?', o: ['A traditional water-lifting shaduf with a weight on its short end', 'A spade', 'A bicycle bell', 'A ladder'], e: 'A shaduf is a pivoted pole with a heavy counterweight on the short end, so lifting a full bucket on the long end takes little effort.', h: 'Look for a pivot with a heavy weight on one side.' },
    uz: { p: 'Qaysi kundalik buyum qarshi yukli kran kabi ishlaydi?', o: ['Qisqa uchida yuki boʻlgan anʼanaviy suv chiqaruvchi shaduf (charx-oʻtkazgich)', 'Belkurak', 'Velosiped qoʻngʻirogʻi', 'Narvon'], e: 'Shaduf — qisqa uchida ogʻir qarshi yuki boʻlgan, tayanchga oʻrnatilgan xoda, shuning uchun uzun uchidagi toʻla chelakni koʻtarish uchun oz kuch kerak.', h: 'Bir tomonida ogʻir yuki boʻlgan tayanch nuqtani qidiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Lifting a load straight up at a constant speed does not change its moment about the crane tower.', e: 'True. The moment depends on the horizontal distance from the tower, not the height. Moving the trolley in or out changes it; hoisting does not.', h: 'For a vertical force, the moment arm is horizontal.' },
    uz: { p: 'Yukni oʻzgarmas tezlikda toʻgʻri yuqoriga koʻtarish uning kran minorasiga nisbatan momentini oʻzgartirmaydi.', e: 'Toʻgʻri. Moment balandlikka emas, minoradan gorizontal masofaga bogʻliq. Aravachani ichkariga yoki tashqariga surish uni oʻzgartiradi; koʻtarish esa oʻzgartirmaydi.', h: 'Vertikal kuch uchun kuch yelkasi gorizontal.' },
  },
  {
    t: 'num', a: 0.25, u: 'm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you model a crane with a metre rule pivoted at its 50 cm mark. A 100 g “load” hangs at the 90 cm mark. Where should a 160 g “counterweight” hang to balance it, measured from the pivot?', s: ['Load moment: 100 × 40 = 4000 g·cm', 'Counterweight: 160 × d = 4000', 'd = 25 cm = 0.25 m'], e: 'Hang the 160 g at the 25 cm mark (25 cm from the pivot on the other side). Masses can stay in grams because only the ratio matters.', h: 'The load is 40 cm from the pivot.' },
    uz: { p: 'Amaliy: kranni 50 sm belgisida tayanchga oʻrnatilgan metrli chizgʻich bilan modellashtirasiz. 100 g li “yuk” 90 sm belgisida osilgan. Uni muvozanatlash uchun 160 g li “qarshi yuk” tayanch nuqtadan qancha uzoqlikda osilishi kerak?', s: ['Yuk momenti: 100 × 40 = 4000 g·sm', 'Qarshi yuk: 160 × d = 4000', 'd = 25 sm = 0.25 m'], e: '160 g ni 25 sm belgisiga (narigi tomonda tayanch nuqtadan 25 sm) osing. Massalarni grammda qoldirish mumkin, chunki faqat nisbat muhim.', h: 'Yuk tayanch nuqtadan 40 sm uzoqlikda.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your crane model, you move the load from the 90 cm mark to the 70 cm mark. What must you do to the counterweight to keep the rule level?', o: ['Move it to half its distance from the pivot', 'Move it twice as far from the pivot', 'Leave it where it is', 'Add a second load'], e: 'The load is now 20 cm from the pivot instead of 40 cm, so its moment halves; the counterweight must also halve its distance, to 12.5 cm.', h: 'What happened to the load’s moment?' },
    uz: { p: 'Amaliy: kran modelingizda yukni 90 sm belgisidan 70 sm belgisiga surasiz. Chizgʻichni gorizontal saqlash uchun qarshi yuk bilan nima qilish kerak?', o: ['Uni tayanch nuqtadan masofasining yarmiga surish', 'Uni tayanch nuqtadan ikki baravar uzoqqa surish', 'Uni joyida qoldirish', 'Ikkinchi yuk qoʻshish'], e: 'Yuk endi tayanch nuqtadan 40 sm emas, 20 sm uzoqlikda, shuning uchun uning momenti ikki baravar kamayadi; qarshi yuk ham masofasini ikki baravar kamaytirib, 12.5 sm ga surilishi kerak.', h: 'Yuk momentiga nima boʻldi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are cranes not operated in very strong winds?', o: ['Wind pushes on the jib and load, adding an unplanned moment that could tip the crane', 'Wind makes the load heavier', 'Wind cools the motors too much', 'Wind changes the length of the tower'], e: 'A strong side or rear wind adds a large extra moment about the base. Crane limits include a maximum wind speed for this reason.', h: 'What new force acts on a large surface?' },
    uz: { p: 'Nima uchun kranlar juda kuchli shamolda ishlatilmaydi?', o: ['Shamol strela va yukni itarib, kranni agʻdarishi mumkin boʻlgan rejalashtirilmagan moment qoʻshadi', 'Shamol yukni ogʻirlashtiradi', 'Shamol dvigatellarni haddan tashqari sovutadi', 'Shamol minora uzunligini oʻzgartiradi'], e: 'Kuchli yon yoki orqa shamol asosga nisbatan katta qoʻshimcha moment qoʻshadi. Shu sababli kran chegaralariga eng katta shamol tezligi kiradi.', h: 'Katta sirtga qanday yangi kuch taʼsir etadi?' },
  },
  {
    t: 'num', a: 36000, u: 'N', d: 2,
    en: { p: 'A tower crane’s counterweight is 72 000 N, fixed 6.0 m from the tower. What load at 12 m balances it?', s: ['L × 12 = 72 000 × 6.0', 'L = 432 000 / 12', 'L = 36 000 N'], e: 'The load is twice as far out, so it balances half the counterweight’s weight.', h: 'Moments about the tower.' },
    uz: { p: 'Minorali kranning qarshi yuki 72 000 N, minoradan 6.0 m da mahkamlangan. 12 m dagi qanday yuk uni muvozanatlaydi?', s: ['L × 12 = 72 000 × 6.0', 'L = 432 000 / 12', 'L = 36 000 N'], e: 'Yuk ikki baravar uzoqda, shuning uchun u qarshi yuk ogʻirligining yarmini muvozanatlaydi.', h: 'Minoraga nisbatan momentlar.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Tower cranes are often designed so the counterweight balances about HALF the maximum load moment, not all of it. Why?', o: ['So the crane leans neither way too much whether loaded or empty', 'To save concrete', 'Because the tower cannot hold a full counterweight', 'Because loads are always light'], e: 'With a full-load counterweight, the empty crane would have a huge backward moment. Balancing about half spreads the risk between the loaded and unloaded cases.', h: 'Think of both the loaded and the empty crane.' },
    uz: { p: 'Minorali kranlar koʻpincha qarshi yuk eng katta yuk momentining hammasini emas, taxminan YARMINI muvozanatlaydigan qilib loyihalanadi. Nima uchun?', o: ['Kran yuklangan ham, boʻsh ham boʻlganda hech qaysi tomonga haddan tashqari ogʻmasligi uchun', 'Betonni tejash uchun', 'Minora toʻliq qarshi yukni koʻtara olmagani uchun', 'Yuklar doim yengil boʻlgani uchun'], e: 'Toʻliq yukka moʻljallangan qarshi yukda boʻsh kranda ulkan orqaga moment boʻlardi. Taxminan yarmini muvozanatlash xavfni yuklangan va boʻsh holatlar oʻrtasida taqsimlaydi.', h: 'Yuklangan va boʻsh kranni ham oʻylang.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A heavier counterweight always makes a crane safer.', e: 'False. Too much counterweight tips the crane backwards when it is lightly loaded or empty. The counterweight must suit the range of loads the crane carries.', h: 'What happens when there is no load?' },
    uz: { p: 'Ogʻirroq qarshi yuk kranni doim xavfsizroq qiladi.', e: 'Notoʻgʻri. Haddan tashqari qarshi yuk kran yengil yuklangan yoki boʻsh boʻlganda uni orqaga agʻdaradi. Qarshi yuk kran koʻtaradigan yuklar oraligʻiga mos boʻlishi kerak.', h: 'Yuk boʻlmaganda nima boʻladi?' },
  },
]);

export const sCranes: Lesson = {
  id: 's-cranes',
  title: 'Cranes and Counterweights',
  tagline: 'Lift a load far out — and stay standing',
  level: 2,
  hook: 'A tower crane swings a 10-tonne beam 40 m out from its mast, yet it does not topple. What is keeping it upright?',
  teaser: 'Next time: weighing with moments, from market scales to steelyards.',
  concepts: [
    { heading: 'The load’s moment', body: 'A load hung on a crane’s jib has a moment about the tower equal to **load × horizontal distance**. The further out, the bigger the moment trying to tip the crane forwards.' },
    { heading: 'The counterweight', body: 'A heavy **counterweight** on the short arm gives an opposite moment. For balance: **C × d_C = L × d_L**. Many cranes move the counterweight or set it to balance about **half** the maximum load, so the crane is safe both loaded and empty.' },
    { heading: 'Safe loads', body: 'Every crane has a **maximum safe moment**. Dividing it by the distance gives the **largest load** at that reach — the operator’s **load chart**. Twice as far out means half the load.' },
    { heading: 'Forces and tipping', body: 'Balanced moments do not remove the forces: the tower still carries **load + counterweight + jib**. Mobile cranes use **outriggers** to widen the base, so the centre of mass must move further before the crane tips over an edge.' },
  ],
  formulas: [
    {
      name: 'Counterweight balance',
      expr: 'C × d_C = L × d_L',
      vars: [
        { sym: 'C', meaning: 'counterweight', unit: 'N' },
        { sym: 'd_C', meaning: 'horizontal distance of the counterweight from the tower', unit: 'm' },
        { sym: 'L', meaning: 'load', unit: 'N' },
        { sym: 'd_L', meaning: 'horizontal distance of the load from the tower', unit: 'm' },
      ],
      note: 'Add the jib’s own moment on whichever side its centre of mass lies.',
    },
  ],
  visual: { kind: 'lever', caption: 'Slide the weights along the beam: a heavy weight close to the pivot balances a lighter one far out — just like a crane’s counterweight and load.' },
  worked: {
    title: 'Balancing a tower crane',
    steps: ['Load 20 000 N at 25 m; jib 50 000 N with its centre of mass 8 m out on the load side', 'Moments on the load side: 500 000 + 400 000 = 900 000 N·m', 'Counterweight at 7.5 m: C = 900 000 / 7.5 = 120 000 N', 'Force on the tower: 20 000 + 50 000 + 120 000 = 190 000 N'],
  },
  objectives: ['Calculate the counterweight or distance needed to balance a crane', 'Use a safe moment to find the largest load at a given reach', 'Explain why balanced cranes still put large forces on their towers and need wide bases'],
  realWorld: 'Modern tower cranes have computers that measure the load and its distance continuously, sounding an alarm and stopping the hoist if the moment approaches the safe limit.',
  questions: craneQs.questions,
  review: ['Load moment = load × horizontal distance from the tower.', 'Balance: counterweight × its distance = load × its distance.', 'Safe load = safe moment ÷ distance.', 'The tower carries the total weight; outriggers widen the base against tipping.'],
};

export const sCranesUz: LessonPack = {
  c: [
    ['Yuk momenti', 'Kran strelasiga osilgan yukning minoraga nisbatan momenti **yuk × gorizontal masofa**ga teng. Qanchalik uzoqda boʻlsa, kranni oldinga agʻdarishga urinayotgan moment shunchalik katta.'],
    ['Qarshi yuk', 'Qisqa strelada ogʻir **qarshi yuk** teskari moment beradi. Muvozanat uchun: **C × d_C = L × d_L**. Koʻp kranlar qarshi yukni suradi yoki uni eng katta yuk momentining taxminan **yarmini** muvozanatlaydigan qilib oʻrnatadi, shunda kran yuklangan va boʻsh holatda ham xavfsiz.'],
    ['Xavfsiz yuklar', 'Har bir kranning **eng katta xavfsiz momenti** bor. Uni masofaga boʻlish oʻsha uzoqlikdagi **eng katta yuk**ni beradi — operatorning **yuk jadvali**. Ikki baravar uzoqda — yarim yuk.'],
    ['Kuchlar va agʻdarilish', 'Muvozanatlashgan momentlar kuchlarni yoʻqotmaydi: minora baribir **yuk + qarshi yuk + strela**ni koʻtaradi. Koʻchma kranlar asosni kengaytirish uchun **autrigerlar**dan foydalanadi, shunda kran chet atrofida agʻdarilishidan oldin massa markazi uzoqroqqa siljishi kerak.'],
  ],
  f: [{ n: 'Qarshi yuk muvozanati', v: ['qarshi yuk', 'qarshi yukning minoradan gorizontal masofasi', 'yuk', 'yukning minoradan gorizontal masofasi'], note: 'Strelaning oʻz momentini uning massa markazi qaysi tomonda boʻlsa, oʻsha tomonga qoʻshing.' }],
  cap: 'Yuklarni toʻsin boʻylab suring: tayanch nuqtaga yaqin ogʻir yuk uzoqdagi yengilroq yukni muvozanatlaydi — xuddi kranning qarshi yuki va yuki kabi.',
  w: { t: 'Minorali kranni muvozanatlash', s: ['25 m da 20 000 N yuk; massa markazi yuk tomonida 8 m da boʻlgan 50 000 N li strela', 'Yuk tomonidagi momentlar: 500 000 + 400 000 = 900 000 N·m', '7.5 m dagi qarshi yuk: C = 900 000 / 7.5 = 120 000 N', 'Minoraga kuch: 20 000 + 50 000 + 120 000 = 190 000 N'] },
  obj: ['Kranni muvozanatlash uchun kerakli qarshi yuk yoki masofani hisoblash', 'Berilgan uzoqlikdagi eng katta yukni topish uchun xavfsiz momentdan foydalanish', 'Nima uchun muvozanatdagi kranlar baribir minoralariga katta kuch tushirishi va keng asos talab qilishini tushuntirish'],
  rw: 'Zamonaviy minorali kranlarda yuk va uning masofasini doimiy oʻlchaydigan kompyuterlar bor: moment xavfsiz chegaraga yaqinlashsa, ular signal berib, koʻtarishni toʻxtatadi.',
  r: ['Yuk momenti = yuk × minoradan gorizontal masofa.', 'Muvozanat: qarshi yuk × uning masofasi = yuk × uning masofasi.', 'Xavfsiz yuk = xavfsiz moment ÷ masofa.', 'Minora umumiy ogʻirlikni koʻtaradi; autrigerlar agʻdarilishga qarshi asosni kengaytiradi.'],
  hk: 'Minorali kran 10 tonnalik toʻsinni machtasidan 40 m uzoqqa buradi, lekin agʻdarilmaydi. Uni nima tik ushlab turibdi?',
  tz: 'Keyingi safar: momentlar bilan tortish — bozor tarozilaridan bezmengacha.',
  q: craneQs.uz,
};

export const NEW_STATICS_4 = [
  { unitId: 'statics-u4', lesson: sGears, uz: sGearsUz, title: 'Tishli gʻildiraklar', tagline: 'Tezlikni aylantiruvchi kuchga tishma-tish almashtiring', prediction: { en: 'A small gear drives a big gear. Does the big gear turn faster or slower — and with more or less turning force?', uz: 'Kichik tishli gʻildirak katta gʻildirakni aylantiradi. Katta gʻildirak tezroq aylanadimi yoki sekinroqmi — va koʻproq yoki kamroq aylantiruvchi kuch bilanmi?' } },
  { unitId: 'statics-u4', lesson: sWheelAxle, uz: sWheelAxleUz, title: 'Gʻildirak va oʻq', tagline: 'Toʻliq aylana oladigan richag', prediction: { en: 'Why is a tap almost impossible to turn once its handle snaps off?', uz: 'Nima uchun dastasi sinib qolgan joʻmrakni burash deyarli imkonsiz?' } },
  { unitId: 'statics-u4', lesson: sCranes, uz: sCranesUz, title: 'Kranlar va qarshi yuklar', tagline: 'Yukni uzoqqa koʻtaring — va tik turing', prediction: { en: 'A crane can lift 16 tonnes close to its tower. How much can it lift twice as far out?', uz: 'Kran minorasiga yaqinda 16 tonna koʻtara oladi. Ikki baravar uzoqda qancha koʻtara oladi?' } },
];
