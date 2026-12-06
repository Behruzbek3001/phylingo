import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Advanced batch 2 (unit “Gases and Thermodynamics”): Boyle’s law, kinetic theory, heat pumps and refrigerators. */

// ─────────────────────────────── Boyle’s Law ───────────────────────────────

const boyQs = bank('a-boyle', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does Boyle’s law say about a fixed mass of gas at constant temperature?', o: ['Its pressure is inversely proportional to its volume: pV is constant', 'Its pressure is proportional to its volume', 'Its pressure does not depend on volume', 'Its volume is proportional to temperature'], e: 'Squeeze the gas into half the volume and its pressure doubles.', h: 'pV = constant.' },
    uz: { p: 'Boyl qonuni oʻzgarmas haroratdagi gazning oʻzgarmas massasi haqida nima deydi?', o: ['Uning bosimi hajmiga teskari proporsional: pV oʻzgarmas', 'Uning bosimi hajmiga proporsional', 'Uning bosimi hajmga bogʻliq emas', 'Uning hajmi haroratga proporsional'], e: 'Gazni yarim hajmga siqing — uning bosimi ikki baravar ortadi.', h: 'pV = oʻzgarmas.' },
  },
  // 2
  {
    t: 'num', a: 200, u: 'kPa', d: 1,
    en: { p: 'Gas at 100 kPa occupies 2.0 L. It is slowly compressed to 1.0 L at constant temperature. What is its new pressure?', s: ['p₁V₁ = p₂V₂', 'p₂ = 100 × 2.0 / 1.0', '= 200 kPa'], e: 'Half the volume, twice the pressure.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: '100 kPa dagi gaz 2.0 L hajmni egallaydi. U oʻzgarmas haroratda 1.0 L gacha sekin siqiladi. Uning yangi bosimi qancha?', s: ['p₁V₁ = p₂V₂', 'p₂ = 100 × 2.0 / 1.0', '= 200 kPa'], e: 'Yarim hajm — ikki baravar bosim.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 3
  {
    t: 'num', a: 1.2, u: 'L', d: 2,
    en: { p: 'Gas at 120 kPa occupies 3.0 L. To what volume must it be compressed (constant temperature) to reach 300 kPa?', s: ['V₂ = p₁V₁ / p₂', '= 120 × 3.0 / 300', '= 1.2 L'], e: 'Units of pressure and volume just need to be consistent on both sides.', h: 'Rearrange p₁V₁ = p₂V₂.' },
    uz: { p: '120 kPa dagi gaz 3.0 L hajmni egallaydi. 300 kPa ga yetishi uchun uni (oʻzgarmas haroratda) qanday hajmgacha siqish kerak?', s: ['V₂ = p₁V₁ / p₂', '= 120 × 3.0 / 300', '= 1.2 L'], e: 'Bosim va hajm birliklari ikkala tomonda bir xil boʻlishi kifoya.', h: 'p₁V₁ = p₂V₂ ni ifodalang.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does squeezing a gas into a smaller volume increase its pressure?', o: ['The molecules hit each square metre of wall more often, so the total force per area increases', 'The molecules move faster', 'The molecules get bigger', 'Squeezing adds more molecules'], e: 'At the same temperature the molecules have the same speeds, but in a smaller space they reach the walls more frequently.', h: 'More frequent collisions.' },
    uz: { p: 'Nima uchun gazni kichikroq hajmga siqish uning bosimini oshiradi?', o: ['Molekulalar devorning har bir kvadrat metriga tez-tez uriladi, shuning uchun yuzaga toʻgʻri keladigan umumiy kuch ortadi', 'Molekulalar tezroq harakatlanadi', 'Molekulalar kattalashadi', 'Siqish koʻproq molekula qoʻshadi'], e: 'Bir xil haroratda molekulalar tezligi bir xil, lekin kichikroq fazoda ular devorlarga tez-tez yetib boradi.', h: 'Tez-tez toʻqnashuvlar.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'For a fixed mass of gas at constant temperature, halving the volume doubles the pressure.', e: 'True. pV stays constant, so if V halves, p must double.', h: 'pV constant.' },
    uz: { p: 'Oʻzgarmas haroratdagi gazning oʻzgarmas massasi uchun hajmni ikki baravar kamaytirish bosimni ikki baravar oshiradi.', e: 'Toʻgʻri. pV oʻzgarmas qoladi, shuning uchun V ikki baravar kamaysa, p ikki baravar ortishi kerak.', h: 'pV oʻzgarmas.' },
  },
  // 6
  {
    t: 'num', a: 3, u: 'cm³', d: 2,
    en: { p: 'A diver at 20 m depth (pressure 300 kPa) breathes out a 1.0 cm³ bubble. What is its volume at the surface (100 kPa), at the same temperature?', s: ['V₂ = p₁V₁ / p₂', '= 300 × 1.0 / 100', '= 3 cm³'], e: 'Bubbles grow as they rise. Divers must breathe out while ascending so the air in their lungs does not over-expand.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: '20 m chuqurlikdagi gʻavvos (bosim 300 kPa) 1.0 sm³ pufakcha chiqaradi. Bir xil haroratda sirtda (100 kPa) uning hajmi qancha?', s: ['V₂ = p₁V₁ / p₂', '= 300 × 1.0 / 100', '= 3 sm³'], e: 'Pufakchalar koʻtarilgan sari kattalashadi. Gʻavvoslar koʻtarilayotganda nafas chiqarishi kerak, shunda oʻpkasidagi havo haddan tashqari kengaymaydi.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 7
  {
    t: 'num', a: 400, u: 'kPa', d: 2,
    en: { p: 'A bicycle pump holds 300 cm³ of air at 100 kPa. The outlet is blocked and the handle is pushed in until the air occupies 75 cm³. What is the pressure (constant temperature)?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 300 / 75', '= 400 kPa'], e: 'In reality the air warms as it is compressed quickly, so the pressure would be a bit higher.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: 'Velosiped nasosida 100 kPa da 300 sm³ havo bor. Chiqish yopilgan va dasta havo 75 sm³ ni egallaguncha itariladi. Bosim qancha (oʻzgarmas harorat)?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 300 / 75', '= 400 kPa'], e: 'Aslida havo tez siqilganda isiydi, shuning uchun bosim biroz yuqoriroq boʻlardi.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each graph for a gas obeying Boyle’s law with its shape.', pairs: [['p against V', 'a curve that falls ever more slowly'], ['p against 1/V', 'a straight line through the origin'], ['pV against p', 'a horizontal line'], ['V against 1/p', 'a straight line through the origin, too']], e: 'Plotting p against 1/V turns the curve into a straight line, which is the clearest test of the law.', h: 'pV = constant.' },
    uz: { p: 'Boyl qonuniga boʻysunadigan gaz uchun har bir grafikni shakli bilan moslang.', pairs: [['p ning V ga bogʻliqligi', 'tobora sekinroq pasayadigan egri chiziq'], ['p ning 1/V ga bogʻliqligi', 'koordinata boshidan oʻtuvchi toʻgʻri chiziq'], ['pV ning p ga bogʻliqligi', 'gorizontal chiziq'], ['V ning 1/p ga bogʻliqligi', 'bu ham koordinata boshidan oʻtuvchi toʻgʻri chiziq']], e: 'p ni 1/V ga nisbatan chizish egri chiziqni toʻgʻri chiziqqa aylantiradi, bu qonunning eng aniq sinovi.', h: 'pV = oʻzgarmas.' },
  },
  // 9
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student compresses 4.0 L of gas at 100 kPa to 1.0 L at constant temperature. Which line is wrong?', lines: ['p₁V₁ = p₂V₂', 'p₂ = 100 × 4.0 / 1.0 = 400 kPa', 'The molecules now move four times faster', 'They hit the walls more often because they are closer together'], e: 'At constant temperature the molecules’ speeds are unchanged. The pressure rises only because they hit the walls more often.', h: 'Constant temperature means constant speed.' },
    uz: { p: 'Oʻquvchi 100 kPa dagi 4.0 L gazni oʻzgarmas haroratda 1.0 L gacha siqadi. Qaysi qator notoʻgʻri?', lines: ['p₁V₁ = p₂V₂', 'p₂ = 100 × 4.0 / 1.0 = 400 kPa', 'Molekulalar endi toʻrt baravar tez harakatlanadi', 'Ular bir-biriga yaqinroq boʻlgani uchun devorlarga tez-tez uriladi'], e: 'Oʻzgarmas haroratda molekulalar tezligi oʻzgarmaydi. Bosim faqat ular devorlarga tez-tez urilgani uchun ortadi.', h: 'Oʻzgarmas harorat — oʻzgarmas tezlik.' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a Boyle’s law experiment with a sealed syringe and pressure gauge in order.', items: ['Seal the syringe with air inside and connect a pressure gauge', 'Record the volume and pressure', 'Push the plunger in slowly to a new volume', 'Wait for the reading to settle, then record again', 'Plot p against 1/V'], e: 'Moving slowly and waiting lets the air return to room temperature, keeping T constant.', h: 'Seal, record, compress, wait, plot.' },
    uz: { p: 'Yopiq shprits va bosim oʻlchagich bilan Boyl qonuni tajribasi bosqichlarini tartiblang.', items: ['Shpritsni ichida havo bilan yopib, bosim oʻlchagichni ulash', 'Hajm va bosimni yozib olish', 'Porshenni yangi hajmgacha sekin itarish', 'Koʻrsatkich barqarorlashishini kutib, yana yozib olish', 'p ni 1/V ga nisbatan chizish'], e: 'Sekin harakatlanish va kutish havoni xona haroratiga qaytaradi va T ni oʻzgarmas saqlaydi.', h: 'Yopish, yozish, siqish, kutish, chizish.' },
  },
  // 11
  {
    t: 'fill', a: 50, u: 'kPa', d: 1,
    en: { p: 'Complete the sentence.', sen: 'If a gas at 100 kPa is allowed to expand to twice its volume at constant temperature, its pressure becomes ___ kPa.', e: 'Twice the volume, half the pressure: 100 / 2 = 50 kPa.', h: 'pV constant.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar 100 kPa dagi gazga oʻzgarmas haroratda ikki baravar hajmgacha kengayishga ruxsat berilsa, uning bosimi ___ kPa boʻladi.', e: 'Ikki baravar hajm — yarim bosim: 100 / 2 = 50 kPa.', h: 'pV oʻzgarmas.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do your ears “pop” as an aircraft climbs?', o: ['Outside air pressure falls, so the air trapped behind your eardrum expands and pushes outwards until it escapes', 'The engines are loud', 'Your eardrums shrink', 'The cabin gets warmer'], e: 'The trapped air obeys Boyle’s law: lower outside pressure lets it expand until a tube opens to equalise.', h: 'Trapped air expands.' },
    uz: { p: 'Nima uchun samolyot koʻtarilayotganda qulogʻingiz “bitib” qoladi?', o: ['Tashqi havo bosimi pasayadi, shuning uchun quloq pardasi ortida tutib qolingan havo kengayib, chiqib ketguncha tashqariga bosadi', 'Dvigatellar baland ovozli', 'Quloq pardalari qisqaradi', 'Salon isiydi'], e: 'Tutib qolingan havo Boyl qonuniga boʻysunadi: pastroq tashqi bosim uni naycha ochilib, bosim tenglashguncha kengaytiradi.', h: 'Tutib qolingan havo kengayadi.' },
  },
  // 13
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Boyle’s law applies even if the gas heats up as it is compressed.', e: 'False. Boyle’s law requires constant temperature. Rapid compression warms the gas, giving a higher pressure than pV = constant predicts.', h: 'Check the condition.' },
    uz: { p: 'Gaz siqilganda qizisa ham Boyl qonuni qoʻllaniladi.', e: 'Notoʻgʻri. Boyl qonuni oʻzgarmas haroratni talab qiladi. Tez siqish gazni isitib, pV = oʻzgarmas bashorat qilganidan yuqoriroq bosim beradi.', h: 'Shartni tekshiring.' },
  },
  // 14
  {
    t: 'num', a: 125, u: 'kPa', d: 2,
    en: { p: 'A syringe holds 20 cm³ of air at 100 kPa. The plunger is pushed in slowly until the volume is 16 cm³. What is the pressure?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 20 / 16', '= 125 kPa'], e: 'pV = 2000 kPa cm³ in both cases.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: 'Shpritsda 100 kPa da 20 sm³ havo bor. Porshen hajm 16 sm³ boʻlguncha sekin itariladi. Bosim qancha?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 20 / 16', '= 125 kPa'], e: 'Ikkala holatda ham pV = 2000 kPa sm³.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 15
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A weather balloon is only partly filled at launch. Why?', o: ['As it rises the outside pressure falls, so the gas inside expands enormously; a full balloon would burst too early', 'To save money only', 'Because helium shrinks with height', 'To make it heavier'], e: 'At 30 km the air pressure is about 1% of sea level, so the balloon can grow to many times its launch volume.', h: 'Lower pressure, bigger volume.' },
    uz: { p: 'Nima uchun meteorologik havo shari uchirilganda faqat qisman toʻldiriladi?', o: ['U koʻtarilgan sari tashqi bosim pasayadi, shuning uchun ichidagi gaz ulkan darajada kengayadi; toʻla shar juda erta yorilib ketardi', 'Faqat pul tejash uchun', 'Chunki geliy balandlik bilan qisqaradi', 'Uni ogʻirroq qilish uchun'], e: '30 km balandlikda havo bosimi dengiz sathidagining taxminan 1% i, shuning uchun shar uchirilgandagi hajmidan koʻp baravar kattalasha oladi.', h: 'Pastroq bosim — kattaroq hajm.' },
  },
  // 16
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'A gas is compressed at constant temperature until its pressure is four times greater. By what factor has its volume been reduced?', s: ['pV = constant, so V ∝ 1/p', 'Volume factor = 1/4', 'The volume is reduced by a factor of 4'], e: 'Four times the pressure means a quarter of the volume.', h: 'V ∝ 1/p.' },
    uz: { p: 'Gaz oʻzgarmas haroratda bosimi toʻrt baravar ortguncha siqiladi. Uning hajmi necha baravar kamaygan?', s: ['pV = oʻzgarmas, demak V ∝ 1/p', 'Hajm koʻpaytuvchisi = 1/4', 'Hajm 4 baravar kamaygan'], e: 'Toʻrt baravar bosim — chorak hajm.', h: 'V ∝ 1/p.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'How do your lungs use Boyle’s law to breathe in?', o: ['The diaphragm moves down, increasing the lung volume, so the pressure inside falls below atmospheric and air flows in', 'The lungs pump air in like a fan', 'The diaphragm increases pressure in the lungs', 'Air is pulled in by gravity'], e: 'Breathing out reverses it: the volume decreases, the pressure rises above atmospheric and air flows out.', h: 'Bigger volume, lower pressure.' },
    uz: { p: 'Oʻpkalaringiz nafas olish uchun Boyl qonunidan qanday foydalanadi?', o: ['Diafragma pastga tushib, oʻpka hajmini oshiradi, shuning uchun ichkaridagi bosim atmosfera bosimidan pastga tushadi va havo ichkariga oqadi', 'Oʻpkalar havoni ventilyator kabi haydaydi', 'Diafragma oʻpkadagi bosimni oshiradi', 'Havoni ogʻirlik kuchi tortadi'], e: 'Nafas chiqarish buning teskarisi: hajm kamayadi, bosim atmosfera bosimidan yuqoriga koʻtariladi va havo tashqariga oqadi.', h: 'Kattaroq hajm — pastroq bosim.' },
  },
  // 18
  {
    t: 'num', a: 2000, u: 'kPa cm³', d: 1,
    en: { p: 'A gas has a pressure of 80 kPa when its volume is 25 cm³. What is the value of pV?', s: ['pV = 80 × 25', '= 2000', '= 2000 kPa cm³'], e: 'If Boyle’s law holds, this product is the same at every other volume.', h: 'Multiply p by V.' },
    uz: { p: 'Gazning hajmi 25 sm³ boʻlganda bosimi 80 kPa. pV ning qiymati qancha?', s: ['pV = 80 × 25', '= 2000', '= 2000 kPa sm³'], e: 'Agar Boyl qonuni bajarilsa, bu koʻpaytma har qanday boshqa hajmda ham bir xil.', h: 'p ni V ga koʻpaytiring.' },
  },
  // 19
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Boyle’s law only applies to a fixed mass of gas.', e: 'True. If gas leaks in or out, the number of molecules changes and pV is no longer constant.', h: 'No leaks.' },
    uz: { p: 'Boyl qonuni faqat gazning oʻzgarmas massasiga qoʻllaniladi.', e: 'Toʻgʻri. Agar gaz ichkariga yoki tashqariga sizib chiqsa, molekulalar soni oʻzgaradi va pV endi oʻzgarmas boʻlmaydi.', h: 'Sizib chiqish boʻlmasin.' },
  },
  // 20
  {
    t: 'num', a: 125, u: 'kPa', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a sealed syringe reads 100 kPa at 20 cm³. You push the plunger slowly to 16 cm³ and wait. What should the gauge read if Boyle’s law holds?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 20 / 16', '= 125 kPa'], e: 'Taking several readings and plotting p against 1/V gives a straight line through the origin if the law holds.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: 'Amaliy: yopiq shprits 20 sm³ da 100 kPa koʻrsatadi. Porshenni sekin 16 sm³ gacha itarib, kutasiz. Boyl qonuni bajarilsa, oʻlchagich qancha koʻrsatishi kerak?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 20 / 16', '= 125 kPa'], e: 'Bir nechta oʻlchash olib, p ni 1/V ga nisbatan chizish qonun bajarilsa koordinata boshidan oʻtuvchi toʻgʻri chiziq beradi.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your values of pV slowly fall over a long experiment, even though you moved the plunger slowly. What is the most likely cause?', o: ['Air is leaking past the plunger seal, so the mass of gas is not fixed', 'The temperature is rising', 'The gauge reads too high', 'Boyle’s law is wrong'], e: 'A slow leak reduces the number of molecules. Lubricating the seal or using a gas-tight syringe fixes it.', h: 'Is the mass of gas really fixed?' },
    uz: { p: 'Amaliy: porshenni sekin harakatlantirgan boʻlsangiz ham, uzoq tajriba davomida pV qiymatlaringiz asta-sekin kamayadi. Eng ehtimoliy sabab nima?', o: ['Havo porshen zichlagichi yonidan sizib chiqmoqda, shuning uchun gaz massasi oʻzgarmas emas', 'Harorat ortmoqda', 'Oʻlchagich juda yuqori koʻrsatadi', 'Boyl qonuni notoʻgʻri'], e: 'Sekin sizib chiqish molekulalar sonini kamaytiradi. Zichlagichni moylash yoki gaz oʻtkazmaydigan shpritsdan foydalanish buni tuzatadi.', h: 'Gaz massasi haqiqatan oʻzgarmasmi?' },
  },
  // 22
  {
    t: 'num', a: 0.5, u: 'L', d: 2,
    en: { p: 'A 2.0 L balloon at 100 kPa is taken into a chamber at 400 kPa (constant temperature). What is its new volume?', s: ['V₂ = p₁V₁ / p₂', '= 100 × 2.0 / 400', '= 0.5 L'], e: 'Four times the pressure squashes it to a quarter of the volume.', h: 'p₁V₁ = p₂V₂.' },
    uz: { p: '100 kPa dagi 2.0 L shar 400 kPa li kameraga (oʻzgarmas harorat) olib kiriladi. Uning yangi hajmi qancha?', s: ['V₂ = p₁V₁ / p₂', '= 100 × 2.0 / 400', '= 0.5 L'], e: 'Toʻrt baravar bosim uni chorak hajmgacha siqadi.', h: 'p₁V₁ = p₂V₂.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A sealed bag of crisps puffs up when taken to a mountain top. Why?', o: ['The outside air pressure is lower, so the gas inside expands', 'The crisps produce gas at altitude', 'The bag is heated by the sun only', 'Gravity is weaker at the top'], e: 'The gas in the bag was sealed at lower altitude and higher pressure; with less pressure outside, it expands.', h: 'Lower pressure outside.' },
    uz: { p: 'Yopiq chips qopchasi togʻ choʻqqisiga olib chiqilganda shishib ketadi. Nima uchun?', o: ['Tashqi havo bosimi pastroq, shuning uchun ichidagi gaz kengayadi', 'Chipslar balandlikda gaz chiqaradi', 'Qopcha faqat quyoshdan isiydi', 'Choʻqqida ogʻirlik kuchi kuchsizroq'], e: 'Qopchadagi gaz pastroq balandlikda, yuqoriroq bosimda yopilgan; tashqarida bosim kamroq boʻlganda u kengayadi.', h: 'Tashqarida pastroq bosim.' },
  },
  // 24
  {
    t: 'num', a: 600, u: 'kPa', d: 3,
    en: { p: 'A scuba tank of volume 12 L contains air that would occupy 72 L at 100 kPa. At the same temperature, what is the pressure in the tank?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 72 / 12', '= 600 kPa'], e: 'Real scuba tanks are filled to around 200 times atmospheric pressure, holding thousands of litres of air.', h: 'Squeeze 72 L into 12 L.' },
    uz: { p: 'Hajmi 12 L boʻlgan akvalang ballonida 100 kPa da 72 L ni egallaydigan havo bor. Bir xil haroratda ballondagi bosim qancha?', s: ['p₂ = p₁V₁ / V₂', '= 100 × 72 / 12', '= 600 kPa'], e: 'Haqiqiy akvalang ballonlari atmosfera bosimidan taxminan 200 baravar yuqori toʻldiriladi va minglab litr havo saqlaydi.', h: '72 L ni 12 L ga siqing.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why should you push the syringe plunger slowly in a Boyle’s law experiment?', o: ['Fast compression warms the air; going slowly lets it stay at room temperature', 'To avoid breaking the syringe only', 'To make the pressure lower', 'To let air leak in'], e: 'Work done compressing the gas raises its temperature; time allows that energy to escape so T stays constant.', h: 'Keep T constant.' },
    uz: { p: 'Nima uchun Boyl qonuni tajribasida shprits porshenini sekin itarish kerak?', o: ['Tez siqish havoni isitadi; sekin harakatlanish uni xona haroratida saqlaydi', 'Faqat shprits singanini oldini olish uchun', 'Bosimni pastroq qilish uchun', 'Havoning ichkariga sizib kirishiga yoʻl qoʻyish uchun'], e: 'Gazni siqishda bajarilgan ish uning haroratini oshiradi; vaqt bu energiyaning chiqib ketishiga imkon beradi, shunda T oʻzgarmas qoladi.', h: 'T ni oʻzgarmas saqlang.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Doubling the pressure on a gas at constant temperature doubles its volume.', e: 'False. Doubling the pressure HALVES the volume: pressure and volume are inversely proportional.', h: 'Inverse proportion.' },
    uz: { p: 'Oʻzgarmas haroratda gaz bosimini ikki baravar oshirish uning hajmini ikki baravar oshiradi.', e: 'Notoʻgʻri. Bosimni ikki baravar oshirish hajmni IKKI BARAVAR KAMAYTIRADI: bosim va hajm teskari proporsional.', h: 'Teskari proporsionallik.' },
  },
]);

export const aBoyle: Lesson = {
  id: 'a-boyle',
  title: 'Boyle’s Law',
  tagline: 'Squeeze a gas and it pushes back',
  level: 2,
  hook: 'A diver 20 m down breathes out a small bubble. By the time it reaches the surface it is three times as big — though no air was added. Why do bubbles grow as they rise?',
  teaser: 'Next time: how fast air molecules really move.',
  concepts: [
    { heading: 'The law', body: 'For a **fixed mass** of gas at **constant temperature**, pressure and volume are **inversely proportional**: **pV = constant**, so **p₁V₁ = p₂V₂**. Halve the volume and the pressure doubles.' },
    { heading: 'Why it works', body: 'At constant temperature the molecules keep the same speeds. In a smaller volume they hit each square metre of wall **more often**, so the pressure rises.' },
    { heading: 'Testing the law', body: 'Compress air slowly in a sealed syringe with a pressure gauge. A graph of **p against 1/V** is a straight line through the origin. Moving slowly keeps T constant; a good seal keeps the mass fixed.' },
    { heading: 'In the world', body: 'Rising bubbles grow, ears pop in aircraft, weather balloons swell high up, crisp bags puff up on mountains, and lungs breathe by changing volume to change pressure. Divers must breathe out as they ascend.' },
  ],
  formulas: [
    {
      name: 'Boyle’s law',
      expr: 'p₁ V₁ = p₂ V₂',
      vars: [
        { sym: 'p₁, p₂', meaning: 'pressures before and after', unit: 'Pa (or kPa)' },
        { sym: 'V₁, V₂', meaning: 'volumes before and after', unit: 'm³ (or L, cm³)' },
      ],
      note: 'Only for a fixed mass of gas at constant temperature. Use the same units on both sides.',
    },
  ],
  visual: { kind: 'gas-particles', caption: 'Gas molecules bouncing inside a container. Make the container smaller and they strike the walls more often — the pressure rises.' },
  worked: {
    title: 'A rising bubble',
    steps: ['At 20 m: p₁ = 300 kPa, V₁ = 1.0 cm³', 'At the surface: p₂ = 100 kPa', 'V₂ = p₁V₁ / p₂ = 300 × 1.0 / 100 = 3.0 cm³', 'The bubble triples in volume as it rises'],
  },
  objectives: ['State Boyle’s law and its conditions', 'Use p₁V₁ = p₂V₂', 'Explain Boyle’s law using molecules and describe how to test it'],
  realWorld: 'Scuba divers are trained never to hold their breath while ascending: by Boyle’s law, the air in their lungs expands as the water pressure falls and could damage the lungs.',
  questions: boyQs.questions,
  review: ['pV = constant for a fixed mass at constant T.', 'p₁V₁ = p₂V₂.', 'Smaller volume → more frequent collisions → higher pressure.', 'p against 1/V is a straight line through the origin.'],
};

export const aBoyleUz: LessonPack = {
  c: [
    ['Qonun', '**Oʻzgarmas haroratdagi** gazning **oʻzgarmas massasi** uchun bosim va hajm **teskari proporsional**: **pV = oʻzgarmas**, demak **p₁V₁ = p₂V₂**. Hajmni ikki baravar kamaytiring — bosim ikki baravar ortadi.'],
    ['Nima uchun ishlaydi', 'Oʻzgarmas haroratda molekulalar bir xil tezlikni saqlaydi. Kichikroq hajmda ular devorning har bir kvadrat metriga **tez-tez** uriladi, shuning uchun bosim ortadi.'],
    ['Qonunni sinash', 'Bosim oʻlchagichli yopiq shpritsda havoni sekin siqing. **p ning 1/V ga** bogʻliqlik grafigi koordinata boshidan oʻtuvchi toʻgʻri chiziq. Sekin harakatlanish T ni oʻzgarmas saqlaydi; yaxshi zichlagich massani oʻzgarmas saqlaydi.'],
    ['Dunyoda', 'Koʻtarilayotgan pufakchalar kattalashadi, samolyotda quloq bitadi, meteorologik sharlar yuqorida shishadi, chips qopchalari togʻlarda shishib ketadi, oʻpkalar esa bosimni oʻzgartirish uchun hajmni oʻzgartirib nafas oladi. Gʻavvoslar koʻtarilayotganda nafas chiqarishi kerak.'],
  ],
  f: [{ n: 'Boyl qonuni', v: ['oldin va keyingi bosimlar', 'oldin va keyingi hajmlar'], note: 'Faqat oʻzgarmas haroratdagi gazning oʻzgarmas massasi uchun. Ikkala tomonda bir xil birliklardan foydalaning.' }],
  cap: 'Idish ichida sakrayotgan gaz molekulalari. Idishni kichraytiring — ular devorlarga tez-tez uriladi va bosim ortadi.',
  w: { t: 'Koʻtarilayotgan pufakcha', s: ['20 m da: p₁ = 300 kPa, V₁ = 1.0 sm³', 'Sirtda: p₂ = 100 kPa', 'V₂ = p₁V₁ / p₂ = 300 × 1.0 / 100 = 3.0 sm³', 'Pufakcha koʻtarilganda hajmi uch baravar ortadi'] },
  obj: ['Boyl qonuni va uning shartlarini aytish', 'p₁V₁ = p₂V₂ dan foydalanish', 'Boyl qonunini molekulalar orqali tushuntirish va uni qanday sinashni tavsiflash'],
  rw: 'Akvalangchilar koʻtarilayotganda hech qachon nafasni ushlab turmaslikka oʻrgatiladi: Boyl qonuniga koʻra suv bosimi pasaygan sari oʻpkadagi havo kengayadi va oʻpkaga zarar yetkazishi mumkin.',
  r: ['Oʻzgarmas T da oʻzgarmas massa uchun pV = oʻzgarmas.', 'p₁V₁ = p₂V₂.', 'Kichikroq hajm → tez-tez toʻqnashuvlar → yuqoriroq bosim.', 'p ning 1/V ga bogʻliqligi koordinata boshidan oʻtuvchi toʻgʻri chiziq.'],
  hk: '20 m chuqurlikdagi gʻavvos kichik pufakcha chiqaradi. U sirtga yetguncha uch baravar kattalashadi — hech qanday havo qoʻshilmagan boʻlsa ham. Nima uchun pufakchalar koʻtarilgan sari kattalashadi?',
  tz: 'Keyingi safar: havo molekulalari aslida qanchalik tez harakatlanadi.',
  q: boyQs.uz,
};

// ─────────────────────────────── Kinetic Theory and Molecular Speeds ───────────────────────────────

const ktQs = bank('a-kinetic-theory', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'According to kinetic theory, what causes the pressure of a gas?', o: ['Molecules colliding with the walls and bouncing off, each giving the wall a tiny push', 'Molecules attracting the walls', 'The weight of the gas pressing down', 'Molecules sticking to the walls'], e: 'Each collision changes a molecule’s momentum; billions of collisions every second add up to a steady force on each square metre.', h: 'Collisions with the walls.' },
    uz: { p: 'Kinetik nazariyaga koʻra gaz bosimiga nima sabab boʻladi?', o: ['Molekulalarning devorlar bilan toʻqnashib, qaytishi, har biri devorga kichik turtki beradi', 'Molekulalarning devorlarni tortishi', 'Gaz ogʻirligining pastga bosishi', 'Molekulalarning devorlarga yopishishi'], e: 'Har bir toʻqnashuv molekula impulsini oʻzgartiradi; har soniyada milliardlab toʻqnashuvlar har bir kvadrat metrga barqaror kuch beradi.', h: 'Devorlar bilan toʻqnashuvlar.' },
  },
  // 2
  {
    t: 'num', a: 517, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'What is the root-mean-square speed of nitrogen molecules (M = 0.028 kg/mol) at 300 K? (c_rms = √(3RT/M), R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.028) = √267 000', '≈ 517 m/s'], e: 'The molecules in the air around you move faster than the speed of sound.', h: 'Substitute into √(3RT/M).' },
    uz: { p: 'Azot molekulalarining (M = 0.028 kg/mol) 300 K dagi oʻrtacha kvadratik tezligi qancha? (c_rms = √(3RT/M), R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.028) = √267 000', '≈ 517 m/s'], e: 'Atrofingizdagi havo molekulalari tovush tezligidan tezroq harakatlanadi.', h: '√(3RT/M) ga qoʻying.' },
  },
  // 3
  {
    t: 'num', a: 483, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'What is the rms speed of oxygen molecules (M = 0.032 kg/mol) at 300 K? (R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.032)', '≈ 483 m/s'], e: 'Heavier molecules move more slowly at the same temperature.', h: 'Same formula, larger M.' },
    uz: { p: 'Kislorod molekulalarining (M = 0.032 kg/mol) 300 K dagi rms tezligi qancha? (R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.032)', '≈ 483 m/s'], e: 'Bir xil haroratda ogʻirroq molekulalar sekinroq harakatlanadi.', h: 'Xuddi shu formula, kattaroq M.' },
  },
  // 4
  {
    t: 'num', a: 1367, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'What is the rms speed of helium atoms (M = 0.004 kg/mol) at 300 K? (R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.004)', '≈ 1367 m/s'], e: 'Light helium atoms are fast enough that some escape the Earth’s gravity from the upper atmosphere.', h: 'Small M, large speed.' },
    uz: { p: 'Geliy atomlarining (M = 0.004 kg/mol) 300 K dagi rms tezligi qancha? (R = 8.31 J/(mol K))', s: ['c_rms = √(3RT / M)', '= √(3 × 8.31 × 300 / 0.004)', '≈ 1367 m/s'], e: 'Yengil geliy atomlari shunchalik tezki, ularning bir qismi yuqori atmosferadan Yer tortishishini yengib chiqib ketadi.', h: 'Kichik M — katta tezlik.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'Match each assumption of the simple kinetic model of a gas with its meaning.', pairs: [['Random motion', 'molecules move in all directions with a range of speeds'], ['Elastic collisions', 'no kinetic energy is lost when molecules collide'], ['Negligible volume', 'the molecules themselves take up almost no space'], ['No forces between collisions', 'molecules attract or repel only while colliding']], e: 'These assumptions describe an “ideal gas”; real gases behave like this at low pressure and high temperature.', h: 'The ideal-gas assumptions.' },
    uz: { p: 'Gazning oddiy kinetik modelining har bir farazini maʼnosi bilan moslang.', pairs: [['Tartibsiz harakat', 'molekulalar turli tezliklar bilan barcha yoʻnalishlarda harakatlanadi'], ['Elastik toʻqnashuvlar', 'molekulalar toʻqnashganda kinetik energiya yoʻqolmaydi'], ['Ahamiyatsiz hajm', 'molekulalarning oʻzi deyarli joy egallamaydi'], ['Toʻqnashuvlar orasida kuchlar yoʻq', 'molekulalar faqat toʻqnashganda tortishadi yoki itarishadi']], e: 'Bu farazlar “ideal gaz”ni tasvirlaydi; real gazlar past bosim va yuqori haroratda shunday ishlaydi.', h: 'Ideal gaz farazlari.' },
  },
  // 6
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The average kinetic energy of gas molecules is proportional to the absolute (kelvin) temperature.', e: 'True. ½m c̄² = (3/2) k T: double the kelvin temperature, double the average kinetic energy.', h: 'Temperature measures molecular kinetic energy.' },
    uz: { p: 'Gaz molekulalarining oʻrtacha kinetik energiyasi absolyut (kelvin) haroratga proporsional.', e: 'Toʻgʻri. ½m c̄² = (3/2) k T: kelvin haroratni ikki baravar oshiring — oʻrtacha kinetik energiya ikki baravar ortadi.', h: 'Harorat molekulalar kinetik energiyasini oʻlchaydi.' },
  },
  // 7
  {
    t: 'num', a: 1.41, u: '', d: 3, tol: 0.02,
    en: { p: 'A gas is heated from 300 K to 600 K. By what factor does the rms speed of its molecules increase?', s: ['c_rms ∝ √T', 'Factor = √(600 / 300) = √2', '≈ 1.41'], e: 'Doubling the absolute temperature doubles the kinetic energy, but the speed only rises by √2.', h: 'Speed ∝ √T.' },
    uz: { p: 'Gaz 300 K dan 600 K gacha qizdiriladi. Uning molekulalarining rms tezligi necha baravar ortadi?', s: ['c_rms ∝ √T', 'Koʻpaytuvchi = √(600 / 300) = √2', '≈ 1.41'], e: 'Absolyut haroratni ikki baravar oshirish kinetik energiyani ikki baravar oshiradi, lekin tezlik faqat √2 ga ortadi.', h: 'Tezlik ∝ √T.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What did Brownian motion — the random jiggling of smoke particles seen under a microscope — show?', o: ['That air is made of tiny, fast-moving molecules hitting the smoke particles unevenly', 'That smoke particles are alive', 'That light pushes smoke', 'That air is perfectly still'], e: 'The visible particle is too big to see the molecules, but their uneven bombardment makes it dart about. This was key evidence for the existence of molecules.', h: 'Invisible molecules, visible effect.' },
    uz: { p: 'Broun harakati — mikroskop ostida koʻrinadigan tutun zarralarining tartibsiz titrashi — nimani koʻrsatdi?', o: ['Havo tutun zarralariga notekis urilayotgan kichik, tez harakatlanuvchi molekulalardan iboratligini', 'Tutun zarralari tirik ekanini', 'Yorugʻlik tutunni itarishini', 'Havo mutlaqo harakatsiz ekanini'], e: 'Koʻrinadigan zarra molekulalarni koʻrish uchun juda katta, lekin ularning notekis zarbalari uni u yoq-bu yoqqa sakratadi. Bu molekulalar mavjudligining asosiy dalili boʻlgan.', h: 'Koʻrinmas molekulalar, koʻrinadigan taʼsir.' },
  },
  // 9
  {
    t: 'num', a: 5.3e-23, u: 'kg m/s', d: 2,
    en: { p: 'A molecule of mass 5.3 × 10⁻²⁶ kg hits a wall at 500 m/s head-on and bounces straight back at the same speed. What is its change in momentum?', s: ['Δp = m v − (−m v) = 2 m v', '= 2 × 5.3 × 10⁻²⁶ × 500', '= 5.3 × 10⁻²³ kg m/s'], e: 'The wall receives an equal and opposite change of momentum — the source of pressure.', h: 'It reverses: Δp = 2mv.' },
    uz: { p: 'Massasi 5.3 × 10⁻²⁶ kg boʻlgan molekula devorga 500 m/s tezlikda toʻgʻri uriladi va xuddi shu tezlikda toʻgʻri orqaga qaytadi. Uning impulsi qanchaga oʻzgaradi?', s: ['Δp = m v − (−m v) = 2 m v', '= 2 × 5.3 × 10⁻²⁶ × 500', '= 5.3 × 10⁻²³ kg m/s'], e: 'Devor teng va qarama-qarshi impuls oʻzgarishini oladi — bosimning manbai.', h: 'U teskari qaytadi: Δp = 2mv.' },
  },
  // 10
  {
    t: 'num', a: 100000, u: 'Pa', d: 3,
    en: { p: 'Air has density 1.2 kg/m³ and its molecules have an rms speed of 500 m/s. What pressure does kinetic theory predict? (p = ⅓ ρ c_rms²)', s: ['p = ⅓ ρ c_rms²', '= ⅓ × 1.2 × 500²', '= 1.0 × 10⁵ Pa'], e: 'This is atmospheric pressure — kinetic theory explains it from molecular motion alone.', h: 'p = ⅓ρc².' },
    uz: { p: 'Havoning zichligi 1.2 kg/m³, molekulalarining rms tezligi 500 m/s. Kinetik nazariya qanday bosimni bashorat qiladi? (p = ⅓ ρ c_rms²)', s: ['p = ⅓ ρ c_rms²', '= ⅓ × 1.2 × 500²', '= 1.0 × 10⁵ Pa'], e: 'Bu atmosfera bosimi — kinetik nazariya uni faqat molekulalar harakatidan tushuntiradi.', h: 'p = ⅓ρc².' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains why heating a sealed gas raises its pressure. Which line is wrong?', lines: ['Heating increases the average kinetic energy of the molecules', 'They move faster, so they hit the walls more often', 'They also hit the walls more gently, because they are hotter', 'Both effects together increase the pressure'], e: 'Faster molecules hit the walls HARDER as well as more often — each collision transfers more momentum.', h: 'Faster means harder hits.' },
    uz: { p: 'Oʻquvchi yopiq gazni qizdirish nima uchun uning bosimini oshirishini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Qizdirish molekulalarning oʻrtacha kinetik energiyasini oshiradi', 'Ular tezroq harakatlanadi, shuning uchun devorlarga tez-tez uriladi', 'Ular issiqroq boʻlgani uchun devorlarga yumshoqroq ham uriladi', 'Ikkala taʼsir birgalikda bosimni oshiradi'], e: 'Tezroq molekulalar devorlarga tez-tez boʻlishi bilan birga KUCHLIROQ ham uriladi — har bir toʻqnashuv koʻproq impuls uzatadi.', h: 'Tezroq — kuchliroq zarbalar.' },
  },
  // 12
  {
    t: 'num', a: 6.21e-21, u: 'J', d: 2, tol: 0.02,
    en: { p: 'What is the average kinetic energy of a gas molecule at 300 K? (E = (3/2) k T, k = 1.38 × 10⁻²³ J/K)', s: ['E = (3/2) k T', '= 1.5 × 1.38 × 10⁻²³ × 300', '≈ 6.21 × 10⁻²¹ J'], e: 'This is the same for every kind of gas molecule at 300 K — only their speeds differ.', h: 'E = (3/2)kT.' },
    uz: { p: '300 K da gaz molekulasining oʻrtacha kinetik energiyasi qancha? (E = (3/2) k T, k = 1.38 × 10⁻²³ J/K)', s: ['E = (3/2) k T', '= 1.5 × 1.38 × 10⁻²³ × 300', '≈ 6.21 × 10⁻²¹ J'], e: 'Bu 300 K da har qanday gaz molekulasi uchun bir xil — faqat ularning tezliklari farq qiladi.', h: 'E = (3/2)kT.' },
  },
  // 13
  {
    t: 'fill', a: 4, u: '', d: 2,
    en: { p: 'Complete the sentence.', sen: 'To double the rms speed of the molecules in a gas, its absolute temperature must be multiplied by ___.', e: 'c_rms ∝ √T, so doubling c_rms needs T to be multiplied by 2² = 4.', h: 'c_rms ∝ √T.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Gaz molekulalarining rms tezligini ikki baravar oshirish uchun uning absolyut haroratini ___ ga koʻpaytirish kerak.', e: 'c_rms ∝ √T, demak c_rms ni ikki baravar oshirish uchun T ni 2² = 4 ga koʻpaytirish kerak.', h: 'c_rms ∝ √T.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Hydrogen and oxygen molecules are mixed at the same temperature. How do they compare?', o: ['They have the same average kinetic energy, but the lighter hydrogen molecules move much faster', 'They have the same speed', 'Oxygen has more kinetic energy', 'Hydrogen has more kinetic energy'], e: 'Temperature sets the average kinetic energy; with ½mc² the same, the lighter molecule must be faster.', h: 'Same KE, different mass.' },
    uz: { p: 'Vodorod va kislorod molekulalari bir xil haroratda aralashtirilgan. Ular qanday solishtiriladi?', o: ['Ularning oʻrtacha kinetik energiyasi bir xil, lekin yengilroq vodorod molekulalari ancha tez harakatlanadi', 'Ularning tezligi bir xil', 'Kislorodning kinetik energiyasi koʻproq', 'Vodorodning kinetik energiyasi koʻproq'], e: 'Harorat oʻrtacha kinetik energiyani belgilaydi; ½mc² bir xil boʻlganda yengilroq molekula tezroq boʻlishi kerak.', h: 'Bir xil KE, turli massa.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'All the molecules in a gas at a given temperature move at exactly the same speed.', e: 'False. There is a wide spread of speeds; the rms speed is a kind of average. Collisions constantly change each molecule’s speed.', h: 'A spread of speeds.' },
    uz: { p: 'Berilgan haroratdagi gazning barcha molekulalari aynan bir xil tezlikda harakatlanadi.', e: 'Notoʻgʻri. Tezliklarning keng tarqalishi bor; rms tezlik — oʻrtachaning bir turi. Toʻqnashuvlar har bir molekula tezligini doim oʻzgartiradi.', h: 'Tezliklar tarqalishi.' },
  },
  // 16
  {
    t: 'num', a: 500, u: 'm/s', d: 3,
    en: { p: 'A gas at pressure 1.0 × 10⁵ Pa has density 1.2 kg/m³. What is the rms speed of its molecules? (c_rms = √(3p/ρ))', s: ['c_rms = √(3p / ρ)', '= √(3 × 1.0 × 10⁵ / 1.2) = √250 000', '= 500 m/s'], e: 'Rearranging p = ⅓ρc² gives the molecular speed from easily measured quantities.', h: 'Rearrange p = ⅓ρc².' },
    uz: { p: 'Bosimi 1.0 × 10⁵ Pa boʻlgan gazning zichligi 1.2 kg/m³. Uning molekulalarining rms tezligi qancha? (c_rms = √(3p/ρ))', s: ['c_rms = √(3p / ρ)', '= √(3 × 1.0 × 10⁵ / 1.2) = √250 000', '= 500 m/s'], e: 'p = ⅓ρc² ni ifodalash molekulyar tezlikni oson oʻlchanadigan kattaliklardan beradi.', h: 'p = ⅓ρc² ni ifodalang.' },
  },
  // 17
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of the kinetic explanation of gas pressure in order.', items: ['A molecule moves towards a wall', 'It collides elastically and bounces back', 'Its momentum changes by 2mv', 'The wall receives an equal and opposite impulse', 'Billions of such impulses each second give a steady pressure'], e: 'Pressure is the total rate of momentum change per unit area of wall.', h: 'Approach, bounce, momentum change, impulse, pressure.' },
    uz: { p: 'Gaz bosimining kinetik tushuntirishi bosqichlarini tartiblang.', items: ['Molekula devorga qarab harakatlanadi', 'U elastik toʻqnashib, orqaga qaytadi', 'Uning impulsi 2mv ga oʻzgaradi', 'Devor teng va qarama-qarshi impuls oladi', 'Har soniyada milliardlab shunday impulslar barqaror bosim beradi'], e: 'Bosim — devor yuza birligiga toʻgʻri keladigan impuls oʻzgarishining umumiy tezligi.', h: 'Yaqinlashish, qaytish, impuls oʻzgarishi, impuls, bosim.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does the simple kinetic model fail for real gases at very high pressure?', o: ['The molecules are packed closely, so their own volume and the forces between them can no longer be ignored', 'The molecules stop moving', 'Collisions become impossible', 'The temperature becomes zero'], e: 'At high pressure, molecules spend a significant fraction of their time near each other, and they fill a noticeable fraction of the volume.', h: 'Which assumptions break down?' },
    uz: { p: 'Nima uchun oddiy kinetik model juda yuqori bosimdagi real gazlar uchun ishlamaydi?', o: ['Molekulalar zich joylashgan, shuning uchun ularning oʻz hajmi va ular orasidagi kuchlarni endi eʼtiborsiz qoldirib boʻlmaydi', 'Molekulalar harakatdan toʻxtaydi', 'Toʻqnashuvlar imkonsiz boʻladi', 'Harorat nolga teng boʻladi'], e: 'Yuqori bosimda molekulalar vaqtining sezilarli qismini bir-biri yaqinida oʻtkazadi va hajmning sezilarli qismini egallaydi.', h: 'Qaysi farazlar buziladi?' },
  },
  // 19
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'At absolute zero (0 K), the molecules of an ideal gas would have no kinetic energy.', e: 'True. E = (3/2)kT, so at T = 0 the kinetic energy is zero. Absolute zero cannot actually be reached.', h: 'E ∝ T.' },
    uz: { p: 'Absolyut nolda (0 K) ideal gaz molekulalarining kinetik energiyasi boʻlmas edi.', e: 'Toʻgʻri. E = (3/2)kT, demak T = 0 da kinetik energiya nolga teng. Absolyut nolga amalda erishib boʻlmaydi.', h: 'E ∝ T.' },
  },
  // 20
  {
    t: 'num', a: 4e-5, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: in a smoke cell under a microscope, a smoke particle zigzags so that its net distance from its starting point is 0.12 mm after 3.0 s. What is its average net drift speed?', s: ['v = d / t', '= 0.12 × 10⁻³ / 3.0', '= 4.0 × 10⁻⁵ m/s'], e: 'The smoke particle wanders very slowly compared with the 500 m/s air molecules hitting it — because it is millions of times heavier.', h: 'Convert mm to m.' },
    uz: { p: 'Amaliy: mikroskop ostidagi tutun katakchasida tutun zarrasi shunday zigzag qiladiki, 3.0 s dan keyin uning boshlangʻich nuqtasidan natijaviy masofasi 0.12 mm. Uning oʻrtacha natijaviy siljish tezligi qancha?', s: ['v = d / t', '= 0.12 × 10⁻³ / 3.0', '= 4.0 × 10⁻⁵ m/s'], e: 'Tutun zarrasi unga urilayotgan 500 m/s havo molekulalariga nisbatan juda sekin daydiydi — chunki u millionlab baravar ogʻirroq.', h: 'mm ni m ga aylantiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: the smoke particles in the cell move in sudden, random, zigzag paths. What does this tell you about the air molecules?', o: ['They are moving randomly and hitting the smoke particles unevenly from all sides', 'They are all moving in the same direction', 'They are larger than the smoke particles', 'They are not moving at all'], e: 'If the bombardment were perfectly even, the particles would stay still; random imbalances push them first one way, then another.', h: 'Uneven random hits.' },
    uz: { p: 'Amaliy: katakchadagi tutun zarralari toʻsatdan, tartibsiz, zigzag yoʻllar boʻylab harakatlanadi. Bu havo molekulalari haqida nimani aytadi?', o: ['Ular tartibsiz harakatlanmoqda va tutun zarralariga barcha tomondan notekis urilmoqda', 'Ularning hammasi bir yoʻnalishda harakatlanmoqda', 'Ular tutun zarralaridan kattaroq', 'Ular umuman harakatlanmayapti'], e: 'Agar zarbalar mutlaqo bir tekis boʻlganida, zarralar joyida qolardi; tasodifiy nomutanosibliklar ularni goh u tomonga, goh bu tomonga itaradi.', h: 'Notekis tasodifiy zarbalar.' },
  },
  // 22
  {
    t: 'num', a: 1, u: '', d: 2,
    en: { p: 'What is the ratio of the average kinetic energy of helium atoms to that of oxygen molecules, both at 300 K?', s: ['Average KE = (3/2) k T for any gas', 'Same T, so same KE', 'Ratio = 1'], e: 'Temperature alone sets the average kinetic energy, regardless of the molecule’s mass.', h: 'Same temperature.' },
    uz: { p: 'Ikkalasi ham 300 K da boʻlganda geliy atomlari oʻrtacha kinetik energiyasining kislorod molekulalarinikiga nisbati qancha?', s: ['Har qanday gaz uchun oʻrtacha KE = (3/2) k T', 'Bir xil T, demak bir xil KE', 'Nisbat = 1'], e: 'Molekula massasidan qatʼi nazar oʻrtacha kinetik energiyani faqat harorat belgilaydi.', h: 'Bir xil harorat.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the smell of perfume take seconds to cross a room, even though molecules move at hundreds of metres per second?', o: ['Each molecule collides billions of times a second with air molecules, so it follows a random zigzag path and spreads slowly', 'Perfume molecules are very slow', 'Air blocks smells completely', 'Smell travels at the speed of sound'], e: 'Diffusion is slow because of constant collisions, even though each step between collisions is very fast.', h: 'Random walk.' },
    uz: { p: 'Nima uchun molekulalar soniyasiga yuzlab metr tezlikda harakatlansa ham, atir hidi xonani kesib oʻtishi uchun soniyalar ketadi?', o: ['Har bir molekula havo molekulalari bilan soniyasiga milliardlab marta toʻqnashadi, shuning uchun u tartibsiz zigzag yoʻl boʻylab yuradi va sekin tarqaladi', 'Atir molekulalari juda sekin', 'Havo hidlarni butunlay toʻsadi', 'Hid tovush tezligida tarqaladi'], e: 'Diffuziya doimiy toʻqnashuvlar tufayli sekin, garchi toʻqnashuvlar orasidagi har bir qadam juda tez boʻlsa ham.', h: 'Tasodifiy sayr.' },
  },
  // 24
  {
    t: 'num', a: 0.25, u: '', d: 3,
    en: { p: 'Oxygen molecules are 16 times as massive as hydrogen molecules. At the same temperature, what is the ratio of the oxygen rms speed to the hydrogen rms speed?', s: ['c_rms ∝ 1 / √m', 'Ratio = √(1/16)', '= 0.25'], e: 'Hydrogen molecules move four times as fast as oxygen molecules at the same temperature.', h: 'Same KE: c ∝ 1/√m.' },
    uz: { p: 'Kislorod molekulalari vodorod molekulalaridan 16 baravar ogʻir. Bir xil haroratda kislorod rms tezligining vodorod rms tezligiga nisbati qancha?', s: ['c_rms ∝ 1 / √m', 'Nisbat = √(1/16)', '= 0.25'], e: 'Bir xil haroratda vodorod molekulalari kislorod molekulalaridan toʻrt baravar tez harakatlanadi.', h: 'Bir xil KE: c ∝ 1/√m.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the temperature of a gas actually measure, according to kinetic theory?', o: ['The average kinetic energy of its molecules', 'The total number of molecules', 'The size of the molecules', 'The force between molecules'], e: 'Hotter means faster-moving molecules on average.', h: 'Molecular motion.' },
    uz: { p: 'Kinetik nazariyaga koʻra gaz harorati aslida nimani oʻlchaydi?', o: ['Uning molekulalarining oʻrtacha kinetik energiyasini', 'Molekulalarning umumiy sonini', 'Molekulalar oʻlchamini', 'Molekulalar orasidagi kuchni'], e: 'Issiqroq — oʻrtacha tezroq harakatlanadigan molekulalar.', h: 'Molekulalar harakati.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Kinetic theory explains the gas laws using the motion of molecules.', e: 'True. Boyle’s law, the pressure law and Charles’s law all follow from molecules colliding with the walls at speeds set by temperature.', h: 'Molecules explain the laws.' },
    uz: { p: 'Kinetik nazariya gaz qonunlarini molekulalar harakati orqali tushuntiradi.', e: 'Toʻgʻri. Boyl qonuni, bosim qonuni va Sharl qonuni — hammasi molekulalarning devorlar bilan harorat belgilagan tezliklarda toʻqnashishidan kelib chiqadi.', h: 'Molekulalar qonunlarni tushuntiradi.' },
  },
]);

export const aKineticTheory: Lesson = {
  id: 'a-kinetic-theory',
  title: 'Kinetic Theory and Molecular Speeds',
  tagline: 'Gas laws from bouncing molecules',
  level: 3,
  hook: 'The air in your room is calm, yet its molecules are racing about at around 500 m/s — faster than a jet airliner — and each hits another billions of times a second. How do we know, and what does it explain?',
  teaser: 'Next time: machines that move heat from cold to hot.',
  concepts: [
    { heading: 'The model', body: 'A gas is a huge number of tiny molecules in **random motion**, colliding **elastically** with each other and the walls, taking up **negligible volume** and exerting **no forces** except in collisions. Brownian motion of smoke particles is direct evidence.' },
    { heading: 'Pressure from collisions', body: 'Each molecule bouncing off a wall changes momentum by **2mv**; billions of impacts per second give a steady pressure. The result is **p = ⅓ ρ c_rms²** — air at 1.2 kg/m³ and 500 m/s gives 1.0 × 10⁵ Pa.' },
    { heading: 'Temperature and speed', body: 'The average kinetic energy is **(3/2) k T**, the same for every gas at a given temperature. So **c_rms = √(3RT / M)**: nitrogen at 300 K ≈ 517 m/s; lighter helium ≈ 1370 m/s. Speed rises with **√T**.' },
    { heading: 'Explaining the laws', body: 'Smaller volume → more frequent hits (Boyle). Higher temperature → faster, harder hits (pressure law). Real gases depart from the model at high pressures and low temperatures, when molecular size and forces matter.' },
  ],
  formulas: [
    {
      name: 'rms speed of gas molecules',
      expr: 'c_rms = √(3RT / M)',
      vars: [
        { sym: 'c_rms', meaning: 'root-mean-square speed', unit: 'm/s' },
        { sym: 'R', meaning: 'molar gas constant, 8.31 J/(mol K)', unit: 'J/(mol K)' },
        { sym: 'T', meaning: 'absolute temperature', unit: 'K' },
        { sym: 'M', meaning: 'molar mass', unit: 'kg/mol' },
      ],
      note: 'Average KE = (3/2)kT. Pressure p = ⅓ρc_rms².',
    },
  ],
  visual: { kind: 'gas-particles', caption: 'Gas molecules in random motion. Heat the gas and they move faster; their collisions with the walls create the pressure.' },
  worked: {
    title: 'Nitrogen at room temperature',
    steps: ['M = 0.028 kg/mol, T = 300 K', 'c_rms = √(3 × 8.31 × 300 / 0.028)', 'c_rms ≈ 517 m/s', 'Heated to 600 K: speed × √2 ≈ 731 m/s'],
  },
  objectives: ['State the assumptions of the kinetic model of an ideal gas', 'Explain gas pressure in terms of molecular collisions', 'Calculate rms speeds and relate temperature to molecular kinetic energy'],
  realWorld: 'Uranium for nuclear fuel was first enriched by letting uranium hexafluoride gas diffuse through porous barriers: the molecules with lighter uranium-235 move slightly faster and pass through a little more often.',
  questions: ktQs.questions,
  review: ['Gas pressure comes from molecular collisions with the walls.', 'p = ⅓ρc_rms².', 'Average KE = (3/2)kT; c_rms = √(3RT/M).', 'Lighter molecules are faster at the same temperature.'],
};

export const aKineticTheoryUz: LessonPack = {
  c: [
    ['Model', 'Gaz — **tartibsiz harakatdagi** ulkan sondagi kichik molekulalar, ular bir-biri va devorlar bilan **elastik** toʻqnashadi, **ahamiyatsiz hajm** egallaydi va toʻqnashuvlardan tashqari **kuch taʼsir qilmaydi**. Tutun zarralarining Broun harakati — bevosita dalil.'],
    ['Toʻqnashuvlardan bosim', 'Devordan qaytayotgan har bir molekula impulsini **2mv** ga oʻzgartiradi; soniyasiga milliardlab zarbalar barqaror bosim beradi. Natija **p = ⅓ ρ c_rms²** — 1.2 kg/m³ va 500 m/s dagi havo 1.0 × 10⁵ Pa beradi.'],
    ['Harorat va tezlik', 'Oʻrtacha kinetik energiya **(3/2) k T**, berilgan haroratda har qanday gaz uchun bir xil. Demak **c_rms = √(3RT / M)**: 300 K dagi azot ≈ 517 m/s; yengilroq geliy ≈ 1370 m/s. Tezlik **√T** bilan ortadi.'],
    ['Qonunlarni tushuntirish', 'Kichikroq hajm → tez-tez zarbalar (Boyl). Yuqoriroq harorat → tezroq, kuchliroq zarbalar (bosim qonuni). Real gazlar yuqori bosim va past haroratlarda, molekulalar oʻlchami va kuchlari ahamiyatli boʻlganda modeldan chetlashadi.'],
  ],
  f: [{ n: 'Gaz molekulalarining rms tezligi', v: ['oʻrtacha kvadratik tezlik', 'molyar gaz doimiysi, 8.31 J/(mol K)', 'absolyut harorat', 'molyar massa'], note: 'Oʻrtacha KE = (3/2)kT. Bosim p = ⅓ρc_rms².' }],
  cap: 'Tartibsiz harakatdagi gaz molekulalari. Gazni qizdiring — ular tezroq harakatlanadi; ularning devorlar bilan toʻqnashuvlari bosim hosil qiladi.',
  w: { t: 'Xona haroratidagi azot', s: ['M = 0.028 kg/mol, T = 300 K', 'c_rms = √(3 × 8.31 × 300 / 0.028)', 'c_rms ≈ 517 m/s', '600 K gacha qizdirilganda: tezlik × √2 ≈ 731 m/s'] },
  obj: ['Ideal gaz kinetik modelining farazlarini aytish', 'Gaz bosimini molekulyar toʻqnashuvlar orqali tushuntirish', 'rms tezliklarni hisoblash va haroratni molekulalar kinetik energiyasi bilan bogʻlash'],
  rw: 'Yadro yoqilgʻisi uchun uran dastlab uran geksaftorid gazini gʻovak toʻsiqlar orqali diffuziyalash yoʻli bilan boyitilgan: yengilroq uran-235 li molekulalar biroz tezroq harakatlanib, biroz koʻproq oʻtadi.',
  r: ['Gaz bosimi molekulalarning devorlar bilan toʻqnashuvidan kelib chiqadi.', 'p = ⅓ρc_rms².', 'Oʻrtacha KE = (3/2)kT; c_rms = √(3RT/M).', 'Bir xil haroratda yengilroq molekulalar tezroq.'],
  hk: 'Xonangizdagi havo tinch, lekin uning molekulalari taxminan 500 m/s — reaktiv laynerdan tez — chopmoqda va har biri soniyasiga milliardlab marta boshqasiga urilmoqda. Buni qanday bilamiz va bu nimani tushuntiradi?',
  tz: 'Keyingi safar: issiqlikni sovuqdan issiqqa olib oʻtadigan mashinalar.',
  q: ktQs.uz,
};

// ─────────────────────────────── Heat Pumps and Refrigerators ───────────────────────────────

const hpQs = bank('a-heat-pumps', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a heat pump do?', o: ['It uses work to move heat from a colder place to a warmer place', 'It creates heat from nothing', 'It turns heat into electricity', 'It makes heat flow faster from hot to cold'], e: 'Heat flows naturally from hot to cold; a heat pump does work to move it the “wrong” way — out of cold outdoor air and into a warm house, or out of a cold fridge into the kitchen.', h: 'Moving heat uphill.' },
    uz: { p: 'Issiqlik nasosi nima qiladi?', o: ['U issiqlikni sovuqroq joydan issiqroq joyga olib oʻtish uchun ishdan foydalanadi', 'U yoʻqdan issiqlik yaratadi', 'U issiqlikni elektrga aylantiradi', 'U issiqlikni issiqdan sovuqqa tezroq oqizadi'], e: 'Issiqlik tabiiy ravishda issiqdan sovuqqa oqadi; issiqlik nasosi uni “teskari” yoʻnalishda olib oʻtish uchun ish bajaradi — sovuq tashqi havodan iliq uyga yoki sovuq muzlatgichdan oshxonaga.', h: 'Issiqlikni yuqoriga koʻtarish.' },
  },
  // 2
  {
    t: 'num', a: 4, u: '', d: 1,
    en: { p: 'A heat pump delivers 4.0 kW of heat to a house while using 1.0 kW of electrical power. What is its coefficient of performance (COP) for heating?', s: ['COP = Q_h / W', '= 4.0 / 1.0', '= 4'], e: 'Four units of heat for every unit of electricity — the other three are pumped in from outside.', h: 'Heat delivered ÷ work in.' },
    uz: { p: 'Issiqlik nasosi 1.0 kW elektr quvvati sarflab uyga 4.0 kW issiqlik beradi. Uning isitish uchun samaradorlik koeffitsiyenti (COP) qancha?', s: ['COP = Q_h / W', '= 4.0 / 1.0', '= 4'], e: 'Har bir birlik elektr uchun toʻrt birlik issiqlik — qolgan uchtasi tashqaridan haydab kiritiladi.', h: 'Berilgan issiqlik ÷ sarflangan ish.' },
  },
  // 3
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'A fridge removes heat from its interior at 300 W while using 100 W of electrical power. What is its COP as a refrigerator?', s: ['COP_fridge = Q_c / W', '= 300 / 100', '= 3'], e: 'For a fridge, the useful output is the heat removed from the cold space.', h: 'Heat removed ÷ work in.' },
    uz: { p: 'Muzlatgich 100 W elektr quvvati sarflab ichidan 300 W tezlikda issiqlik olib tashlaydi. Uning muzlatgich sifatidagi COP i qancha?', s: ['COP_muzl = Q_c / W', '= 300 / 100', '= 3'], e: 'Muzlatgich uchun foydali natija — sovuq joydan olib tashlangan issiqlik.', h: 'Olib tashlangan issiqlik ÷ sarflangan ish.' },
  },
  // 4
  {
    t: 'num', a: 400, u: 'W', d: 2,
    en: { p: 'That fridge removes 300 W from inside and uses 100 W of electricity. At what rate does it release heat into the kitchen?', s: ['Q_h = Q_c + W', '= 300 + 100', '= 400 W'], e: 'Energy is conserved: the heat released is the heat removed plus the work done. That is why the back of a fridge is warm.', h: 'Energy conservation.' },
    uz: { p: 'Oʻsha muzlatgich ichidan 300 W olib tashlaydi va 100 W elektr sarflaydi. U oshxonaga qanday tezlikda issiqlik chiqaradi?', s: ['Q_h = Q_c + W', '= 300 + 100', '= 400 W'], e: 'Energiya saqlanadi: chiqarilgan issiqlik olib tashlangan issiqlik va bajarilgan ish yigʻindisi. Shuning uchun muzlatgichning orqasi iliq.', h: 'Energiyaning saqlanishi.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A heat pump can deliver more heat energy than the electrical energy it uses.', e: 'True. It does not create heat from electricity; it uses the electricity to move existing heat from outside, so the output can be several times the input.', h: 'Moving, not making.' },
    uz: { p: 'Issiqlik nasosi oʻzi sarflagan elektr energiyasidan koʻproq issiqlik energiyasi bera oladi.', e: 'Toʻgʻri. U elektrdan issiqlik yaratmaydi; u tashqaridagi mavjud issiqlikni olib oʻtish uchun elektrdan foydalanadi, shuning uchun chiqish kirishdan bir necha baravar koʻp boʻlishi mumkin.', h: 'Yaratish emas, olib oʻtish.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does leaving the fridge door open NOT cool the kitchen on a hot day?', o: ['The fridge releases all the heat it removes, plus the work done, back into the same room — so the kitchen actually warms', 'Fridges only work with the door shut', 'Cold air cannot leave the fridge', 'The fridge switches off'], e: 'Heat is just pumped round in a circle inside the room, and the motor’s energy is added on top.', h: 'Where does the heat go?' },
    uz: { p: 'Nima uchun issiq kunda muzlatgich eshigini ochiq qoldirish oshxonani SOVUTMAYDI?', o: ['Muzlatgich olib tashlagan barcha issiqlikni va bajarilgan ishni oʻsha xonaning oʻziga qaytaradi — shuning uchun oshxona aslida isiydi', 'Muzlatgichlar faqat eshik yopiq holda ishlaydi', 'Sovuq havo muzlatgichdan chiqa olmaydi', 'Muzlatgich oʻchadi'], e: 'Issiqlik xona ichida shunchaki aylanma haydaladi, motor energiyasi esa ustiga qoʻshiladi.', h: 'Issiqlik qayerga ketadi?' },
  },
  // 7
  {
    t: 'num', a: 14.7, u: '', d: 3, tol: 0.02,
    en: { p: 'What is the maximum possible COP of a heat pump heating a house at 293 K from outdoor air at 273 K? (COP_max = T_h / (T_h − T_c))', s: ['COP_max = T_h / (T_h − T_c)', '= 293 / (293 − 273) = 293 / 20', '≈ 14.7'], e: 'Real heat pumps reach about 3–5, but the smaller the temperature difference, the better they can do.', h: 'Use kelvin temperatures.' },
    uz: { p: '273 K dagi tashqi havodan 293 K dagi uyni isitayotgan issiqlik nasosining mumkin boʻlgan eng katta COP i qancha? (COP_max = T_h / (T_h − T_c))', s: ['COP_max = T_h / (T_h − T_c)', '= 293 / (293 − 273) = 293 / 20', '≈ 14.7'], e: 'Haqiqiy issiqlik nasoslari taxminan 3–5 ga yetadi, lekin harorat farqi qanchalik kichik boʻlsa, ular shunchalik yaxshi ishlay oladi.', h: 'Kelvin haroratlardan foydalaning.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Inside a fridge, how does the refrigerant absorb heat?', o: ['It evaporates at low pressure, taking in latent heat from the inside of the fridge', 'It freezes, releasing heat', 'It is heated by an electric element', 'It reflects heat away'], e: 'Evaporation needs latent heat; the refrigerant takes it from the food compartment. Outside, it is compressed and condenses, giving the heat out.', h: 'Evaporation absorbs heat.' },
    uz: { p: 'Muzlatgich ichida sovituvchi modda issiqlikni qanday yutadi?', o: ['U past bosimda bugʻlanib, muzlatgich ichidan yashirin issiqlikni oladi', 'U muzlab, issiqlik chiqaradi', 'U elektr element bilan isitiladi', 'U issiqlikni qaytarib yuboradi'], e: 'Bugʻlanish yashirin issiqlikni talab qiladi; sovituvchi modda uni oziq-ovqat boʻlimidan oladi. Tashqarida u siqiladi va kondensatsiyalanib, issiqlikni chiqaradi.', h: 'Bugʻlanish issiqlik yutadi.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each part of a refrigerator with its job.', pairs: [['Evaporator (inside)', 'refrigerant evaporates, absorbing heat from the food'], ['Compressor', 'squeezes the vapour, raising its pressure and temperature'], ['Condenser (back coils)', 'hot vapour condenses, releasing heat to the room'], ['Expansion valve', 'lowers the pressure so the liquid can evaporate again']], e: 'The refrigerant goes round this loop again and again, carrying heat out of the fridge.', h: 'Absorb, compress, release, expand.' },
    uz: { p: 'Muzlatgichning har bir qismini vazifasi bilan moslang.', pairs: [['Bugʻlatgich (ichkarida)', 'sovituvchi modda bugʻlanib, oziq-ovqatdan issiqlik yutadi'], ['Kompressor', 'bugʻni siqib, uning bosimi va haroratini oshiradi'], ['Kondensator (orqadagi quvurlar)', 'issiq bugʻ kondensatsiyalanib, xonaga issiqlik chiqaradi'], ['Kengaytirish klapani', 'suyuqlik yana bugʻlana olishi uchun bosimni pasaytiradi']], e: 'Sovituvchi modda bu halqa boʻylab qayta-qayta aylanib, issiqlikni muzlatgichdan olib chiqadi.', h: 'Yutish, siqish, chiqarish, kengaytirish.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student explains a heat pump heating a house in winter. Which line is wrong?', lines: ['It extracts heat from the cold air outside', 'It works by turning electrical energy directly into heat, like an electric heater', 'It uses electrical work to move this heat into the house', 'The heat delivered can be several times the electrical energy used'], e: 'A heat pump MOVES heat rather than making it from electricity. An electric heater turns each joule of electricity into one joule of heat; a heat pump delivers several.', h: 'Making heat or moving heat?' },
    uz: { p: 'Oʻquvchi qishda uyni isitayotgan issiqlik nasosini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['U tashqaridagi sovuq havodan issiqlik oladi', 'U elektr isitgich kabi elektr energiyasini bevosita issiqlikka aylantirib ishlaydi', 'U bu issiqlikni uyga olib oʻtish uchun elektr ishidan foydalanadi', 'Berilgan issiqlik sarflangan elektr energiyasidan bir necha baravar koʻp boʻlishi mumkin'], e: 'Issiqlik nasosi issiqlikni elektrdan yaratmaydi, balki OLIB OʻTADI. Elektr isitgich har bir joul elektrni bir joul issiqlikka aylantiradi; issiqlik nasosi esa bir nechtasini beradi.', h: 'Issiqlik yaratishmi yoki olib oʻtishmi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of the refrigerant cycle in a fridge in order, starting inside the fridge.', items: ['Cold liquid refrigerant evaporates in the pipes inside, absorbing heat', 'The vapour flows to the compressor', 'The compressor squeezes it, making it hot', 'In the back coils it condenses, releasing heat to the room', 'It passes through the expansion valve, cooling as its pressure drops, and returns inside'], e: 'Each loop carries a packet of heat from inside the fridge to the room.', h: 'Evaporate, flow, compress, condense, expand.' },
    uz: { p: 'Muzlatgichdagi sovituvchi modda siklining bosqichlarini muzlatgich ichidan boshlab tartiblang.', items: ['Sovuq suyuq sovituvchi modda ichkaridagi quvurlarda bugʻlanib, issiqlik yutadi', 'Bugʻ kompressorga oqadi', 'Kompressor uni siqib, issiq qiladi', 'Orqadagi quvurlarda u kondensatsiyalanib, xonaga issiqlik chiqaradi', 'U kengaytirish klapanidan oʻtib, bosimi pasayishi bilan soviydi va ichkariga qaytadi'], e: 'Har bir aylanish muzlatgich ichidan xonaga bir ulush issiqlik olib oʻtadi.', h: 'Bugʻlanish, oqish, siqish, kondensatsiya, kengayish.' },
  },
  // 12
  {
    t: 'fill', a: 6, u: 'kW', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A heat pump with a COP of 3 that uses 2.0 kW of electricity delivers ___ kW of heat.', e: 'Heat delivered = COP × work = 3 × 2.0 = 6 kW.', h: 'COP × work.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'COP i 3 boʻlgan va 2.0 kW elektr sarflaydigan issiqlik nasosi ___ kW issiqlik beradi.', e: 'Berilgan issiqlik = COP × ish = 3 × 2.0 = 6 kW.', h: 'COP × ish.' },
  },
  // 13
  {
    t: 'num', a: 8, u: 'kWh', d: 2,
    en: { p: 'A house needs 24 kWh of heat on a winter day. How much electricity does a heat pump with COP 3 use to supply it?', s: ['W = Q_h / COP', '= 24 / 3', '= 8 kWh'], e: 'An electric heater would need the full 24 kWh of electricity for the same heat.', h: 'Heat ÷ COP.' },
    uz: { p: 'Uyga qishki kunda 24 kWh issiqlik kerak. COP i 3 boʻlgan issiqlik nasosi uni taʼminlash uchun qancha elektr sarflaydi?', s: ['W = Q_h / COP', '= 24 / 3', '= 8 kWh'], e: 'Elektr isitgichga xuddi shu issiqlik uchun toʻliq 24 kWh elektr kerak boʻlardi.', h: 'Issiqlik ÷ COP.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a heat pump’s COP fall on very cold days?', o: ['The temperature difference between outside and inside is larger, so more work is needed to move each joule of heat', 'The electricity becomes weaker', 'Cold air contains no heat at all', 'The refrigerant stops flowing'], e: 'COP_max = T_h / (T_h − T_c) falls as the gap (T_h − T_c) grows. Pumping heat further “uphill” costs more.', h: 'Bigger temperature gap.' },
    uz: { p: 'Nima uchun juda sovuq kunlarda issiqlik nasosining COP i pasayadi?', o: ['Tashqari va ichkari orasidagi harorat farqi kattaroq, shuning uchun har bir joul issiqlikni olib oʻtish uchun koʻproq ish kerak', 'Elektr kuchsizlanadi', 'Sovuq havoda umuman issiqlik yoʻq', 'Sovituvchi modda oqishdan toʻxtaydi'], e: 'COP_max = T_h / (T_h − T_c) oraliq (T_h − T_c) oʻsgani sari kamayadi. Issiqlikni yanada “yuqoriga” haydash qimmatroq.', h: 'Kattaroq harorat farqi.' },
  },
  // 15
  {
    t: 'num', a: 200, u: 'W', d: 2,
    en: { p: 'A small fridge removes 150 W from inside and its compressor uses 50 W. How much heat does it give out at the back?', s: ['Q_h = Q_c + W', '= 150 + 50', '= 200 W'], e: 'The heat released always exceeds the heat removed by the amount of work done.', h: 'Add them.' },
    uz: { p: 'Kichik muzlatgich ichidan 150 W olib tashlaydi va uning kompressori 50 W sarflaydi. U orqa tomonda qancha issiqlik chiqaradi?', s: ['Q_h = Q_c + W', '= 150 + 50', '= 200 W'], e: 'Chiqarilgan issiqlik doim olib tashlangan issiqlikdan bajarilgan ish miqdoricha koʻp.', h: 'Ularni qoʻshing.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Heat flows naturally from hot to cold, so making it flow from cold to hot always needs work to be done.', e: 'True. This is one way of stating the second law of thermodynamics; fridges and heat pumps obey it by using electrical work.', h: 'The second law.' },
    uz: { p: 'Issiqlik tabiiy ravishda issiqdan sovuqqa oqadi, shuning uchun uni sovuqdan issiqqa oqizish doim ish bajarishni talab qiladi.', e: 'Toʻgʻri. Bu termodinamikaning ikkinchi qonunini ifodalashning bir usuli; muzlatgichlar va issiqlik nasoslari elektr ishidan foydalanib unga boʻysunadi.', h: 'Ikkinchi qonun.' },
  },
  // 17
  {
    t: 'num', a: 13.9, u: '', d: 3, tol: 0.02,
    en: { p: 'What is the maximum possible COP of a fridge keeping its inside at 278 K in a kitchen at 298 K? (COP_max = T_c / (T_h − T_c))', s: ['COP_max = T_c / (T_h − T_c)', '= 278 / (298 − 278) = 278 / 20', '≈ 13.9'], e: 'Real fridges achieve only a fraction of this ideal value because of friction, imperfect insulation and finite heat-transfer rates.', h: 'Use kelvin temperatures.' },
    uz: { p: '298 K dagi oshxonada ichini 278 K da saqlaydigan muzlatgichning mumkin boʻlgan eng katta COP i qancha? (COP_max = T_c / (T_h − T_c))', s: ['COP_max = T_c / (T_h − T_c)', '= 278 / (298 − 278) = 278 / 20', '≈ 13.9'], e: 'Haqiqiy muzlatgichlar ishqalanish, nomukammal izolyatsiya va cheklangan issiqlik uzatish tezliklari tufayli bu ideal qiymatning faqat bir qismiga erishadi.', h: 'Kelvin haroratlardan foydalaning.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are heat pumps encouraged as a way to cut carbon emissions from heating?', o: ['They deliver several units of heat per unit of electricity, so they need far less energy than burning gas or using electric heaters', 'They burn no fuel and use no electricity', 'They produce oxygen', 'They store heat for years'], e: 'With a COP of 3–4 and electricity from low-carbon sources, heating emissions fall dramatically.', h: 'More heat per unit of energy.' },
    uz: { p: 'Nima uchun issiqlik nasoslari isitishdan uglerod chiqindilarini kamaytirish usuli sifatida ragʻbatlantiriladi?', o: ['Ular har bir birlik elektr uchun bir necha birlik issiqlik beradi, shuning uchun gaz yoqish yoki elektr isitgichlardan foydalanishdan ancha kam energiya talab qiladi', 'Ular yoqilgʻi yoqmaydi va elektr sarflamaydi', 'Ular kislorod ishlab chiqaradi', 'Ular issiqlikni yillab saqlaydi'], e: '3–4 COP va kam uglerodli manbalardan olingan elektr bilan isitish chiqindilari keskin kamayadi.', h: 'Energiya birligiga koʻproq issiqlik.' },
  },
  // 19
  {
    t: 'num', a: 7.5, u: 'kWh', d: 2,
    en: { p: 'A house needs 10 kWh of heat. How much electricity is saved by using a heat pump with COP 4 instead of an electric heater (COP 1)?', s: ['Heater: 10 kWh; heat pump: 10 / 4 = 2.5 kWh', 'Saving = 10 − 2.5', '= 7.5 kWh'], e: 'Three-quarters of the electricity is saved.', h: 'Compare the electricity used.' },
    uz: { p: 'Uyga 10 kWh issiqlik kerak. Elektr isitgich (COP 1) oʻrniga COP i 4 boʻlgan issiqlik nasosidan foydalanish qancha elektr tejaydi?', s: ['Isitgich: 10 kWh; issiqlik nasosi: 10 / 4 = 2.5 kWh', 'Tejash = 10 − 2.5', '= 7.5 kWh'], e: 'Elektrning toʻrtdan uchi tejaladi.', h: 'Sarflangan elektrni solishtiring.' },
  },
  // 20
  {
    t: 'num', a: 4, u: '', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: over one day, an energy meter shows a heat pump used 2.5 kWh of electricity, and a heat meter on its outlet shows it delivered 10 kWh of heat. What was its average COP?', s: ['COP = heat delivered / electricity used', '= 10 / 2.5', '= 4'], e: 'Measuring over a whole day averages out changes in outdoor temperature and defrost cycles.', h: 'Heat ÷ electricity.' },
    uz: { p: 'Amaliy: bir kun davomida energiya hisoblagichi issiqlik nasosi 2.5 kWh elektr sarflaganini, uning chiqishidagi issiqlik hisoblagichi esa 10 kWh issiqlik berganini koʻrsatadi. Uning oʻrtacha COP i qancha edi?', s: ['COP = berilgan issiqlik / sarflangan elektr', '= 10 / 2.5', '= 4'], e: 'Butun kun davomida oʻlchash tashqi harorat oʻzgarishlari va muzdan tozalash sikllarini oʻrtachalashtiradi.', h: 'Issiqlik ÷ elektr.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you record a heat pump’s COP each day for a month. On which days would you expect the lowest values?', o: ['The coldest days, when the temperature difference it must work across is largest', 'The warmest days', 'Days with no wind', 'The COP is the same every day'], e: 'Plotting daily COP against outdoor temperature should show the COP rising as it gets milder.', h: 'Largest temperature gap.' },
    uz: { p: 'Amaliy: bir oy davomida issiqlik nasosining COP ini har kuni yozib borasiz. Qaysi kunlarda eng past qiymatlarni kutasiz?', o: ['Eng sovuq kunlarda, u ishlashi kerak boʻlgan harorat farqi eng katta boʻlganda', 'Eng issiq kunlarda', 'Shamolsiz kunlarda', 'COP har kuni bir xil'], e: 'Kunlik COP ni tashqi haroratga nisbatan chizish havo yumshagan sari COP ortishini koʻrsatishi kerak.', h: 'Eng katta harorat farqi.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An air conditioner is a heat pump that moves heat from inside a building to the outside.', e: 'True. Many units can reverse to heat in winter and cool in summer.', h: 'Same machine, opposite direction.' },
    uz: { p: 'Konditsioner — issiqlikni bino ichidan tashqariga olib chiqadigan issiqlik nasosi.', e: 'Toʻgʻri. Koʻp qurilmalar teskari ishlab, qishda isitishi va yozda sovutishi mumkin.', h: 'Bir xil mashina, teskari yoʻnalish.' },
  },
  // 23
  {
    t: 'num', a: 4, u: 'kW', d: 2,
    en: { p: 'An air conditioner removes 3.0 kW of heat from a room with a COP of 3. At what rate does it release heat outdoors?', s: ['W = Q_c / COP = 3.0 / 3 = 1.0 kW', 'Q_h = Q_c + W = 3.0 + 1.0', '= 4 kW'], e: 'On a hot street, the air conditioners’ outdoor units add their heat to the city.', h: 'Find W first, then add.' },
    uz: { p: 'Konditsioner COP i 3 bilan xonadan 3.0 kW issiqlik olib tashlaydi. U tashqariga qanday tezlikda issiqlik chiqaradi?', s: ['W = Q_c / COP = 3.0 / 3 = 1.0 kW', 'Q_h = Q_c + W = 3.0 + 1.0', '= 4 kW'], e: 'Issiq koʻchada konditsionerlarning tashqi bloklari oʻz issiqligini shaharga qoʻshadi.', h: 'Avval W ni toping, soʻng qoʻshing.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must a refrigerant have a very low boiling point?', o: ['So it can evaporate — and absorb latent heat — at the cold temperature inside the fridge', 'So it can be seen easily', 'So it conducts electricity', 'So it is heavy'], e: 'Water would not evaporate at 5 °C at ordinary pressures; refrigerants are chosen to boil well below that.', h: 'It must evaporate when cold.' },
    uz: { p: 'Nima uchun sovituvchi moddaning qaynash nuqtasi juda past boʻlishi kerak?', o: ['U muzlatgich ichidagi sovuq haroratda bugʻlanishi — va yashirin issiqlik yutishi uchun', 'Uni oson koʻrish uchun', 'U elektr oʻtkazishi uchun', 'U ogʻir boʻlishi uchun'], e: 'Suv odatdagi bosimlarda 5 °C da bugʻlanmasdi; sovituvchi moddalar bundan ancha past haroratda qaynaydigan qilib tanlanadi.', h: 'U sovuqda bugʻlanishi kerak.' },
  },
  // 25
  {
    t: 'num', a: 1.2, u: 'MJ', d: 2,
    en: { p: 'A fridge with COP 3 removes 3.6 MJ of heat from its contents in a day. How much electrical energy does it use?', s: ['W = Q_c / COP', '= 3.6 / 3', '= 1.2 MJ'], e: '1.2 MJ is about 0.33 kWh — a typical daily figure for an efficient fridge.', h: 'Heat removed ÷ COP.' },
    uz: { p: 'COP i 3 boʻlgan muzlatgich bir kunda ichidagi narsalardan 3.6 MJ issiqlik olib tashlaydi. U qancha elektr energiyasi sarflaydi?', s: ['W = Q_c / COP', '= 3.6 / 3', '= 1.2 MJ'], e: '1.2 MJ taxminan 0.33 kWh — samarali muzlatgich uchun odatiy kunlik koʻrsatkich.', h: 'Olib tashlangan issiqlik ÷ COP.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Running a fridge makes the kitchen colder overall.', e: 'False. The fridge releases more heat into the kitchen than it removes from its interior, so the kitchen as a whole gets slightly warmer.', h: 'Q_h = Q_c + W.' },
    uz: { p: 'Muzlatgichni ishlatish oshxonani umuman sovuqroq qiladi.', e: 'Notoʻgʻri. Muzlatgich oshxonaga ichidan olib tashlaganidan koʻproq issiqlik chiqaradi, shuning uchun oshxona umuman biroz isiydi.', h: 'Q_h = Q_c + W.' },
  },
]);

export const aHeatPumps: Lesson = {
  id: 'a-heat-pumps',
  title: 'Heat Pumps and Refrigerators',
  tagline: 'Moving heat from cold to hot',
  level: 3,
  hook: 'A heat pump can warm a house using heat taken from freezing outdoor air — and deliver four joules of heat for every joule of electricity it uses. Is this getting something for nothing?',
  teaser: 'Next time: density and pressure in liquids and gases.',
  concepts: [
    { heading: 'Moving heat uphill', body: 'Heat flows naturally from hot to cold. A **heat pump** uses **work** to move heat the other way: a **fridge** pumps heat out of its cold interior; a **heat pump** pumps it from outdoor air into a house; an **air conditioner** pumps it out of a room.' },
    { heading: 'Energy conservation', body: 'The heat released at the hot side equals the heat taken from the cold side plus the work done: **Q_h = Q_c + W**. That is why a fridge’s back coils are warm, and why an open fridge warms the kitchen.' },
    { heading: 'Coefficient of performance', body: 'For heating, **COP = Q_h / W**; for a fridge, **COP = Q_c / W**. Real heat pumps reach 3–5, delivering several joules of heat per joule of electricity. The ideal limit, **T_h / (T_h − T_c)**, falls as the temperature gap grows.' },
    { heading: 'How it works', body: 'A **refrigerant** with a low boiling point **evaporates** in the cold space, absorbing latent heat; the **compressor** raises its pressure and temperature; it **condenses** in the warm space, releasing heat; an **expansion valve** lowers its pressure to start again.' },
  ],
  formulas: [
    {
      name: 'Coefficient of performance for heating',
      expr: 'COP = Q_h / W',
      vars: [
        { sym: 'COP', meaning: 'coefficient of performance', unit: '' },
        { sym: 'Q_h', meaning: 'heat delivered to the warm space', unit: 'J (or W)' },
        { sym: 'W', meaning: 'work (electrical energy) used', unit: 'J (or W)' },
      ],
      note: 'Q_h = Q_c + W. Fridge: COP = Q_c / W. Ideal heating COP = T_h / (T_h − T_c), with T in kelvin.',
    },
  ],
  visual: { kind: 'heat-engine', caption: 'A heat engine takes heat from a hot reservoir and gives out work. A heat pump runs the arrows backwards: work in, heat moved from cold to hot.' },
  worked: {
    title: 'A fridge in a kitchen',
    steps: ['Heat removed from inside: Q_c = 300 W', 'Electrical power used: W = 100 W', 'COP = Q_c / W = 3', 'Heat released into the kitchen: Q_h = 300 + 100 = 400 W'],
  },
  objectives: ['Explain how heat pumps and refrigerators move heat from cold to hot', 'Use Q_h = Q_c + W and calculate coefficients of performance', 'Describe the refrigerant cycle and why COP depends on the temperature difference'],
  realWorld: 'Ground-source heat pumps draw heat from pipes buried a few metres underground, where the temperature stays around 10–15 °C all year, giving high COPs even in winter.',
  questions: hpQs.questions,
  review: ['Heat pumps use work to move heat from cold to hot.', 'Q_h = Q_c + W.', 'COP (heating) = Q_h / W; fridge COP = Q_c / W.', 'COP falls as the temperature difference grows.'],
};

export const aHeatPumpsUz: LessonPack = {
  c: [
    ['Issiqlikni yuqoriga koʻtarish', 'Issiqlik tabiiy ravishda issiqdan sovuqqa oqadi. **Issiqlik nasosi** uni teskari yoʻnaltirish uchun **ishdan** foydalanadi: **muzlatgich** issiqlikni sovuq ichidan haydab chiqaradi; **issiqlik nasosi** uni tashqi havodan uyga haydaydi; **konditsioner** uni xonadan haydab chiqaradi.'],
    ['Energiyaning saqlanishi', 'Issiq tomonda chiqarilgan issiqlik sovuq tomondan olingan issiqlik va bajarilgan ish yigʻindisiga teng: **Q_h = Q_c + W**. Shuning uchun muzlatgichning orqa quvurlari iliq va ochiq muzlatgich oshxonani isitadi.'],
    ['Samaradorlik koeffitsiyenti', 'Isitish uchun **COP = Q_h / W**; muzlatgich uchun **COP = Q_c / W**. Haqiqiy issiqlik nasoslari 3–5 ga yetadi va har bir joul elektr uchun bir necha joul issiqlik beradi. Ideal chegara **T_h / (T_h − T_c)** harorat farqi oʻsgan sari kamayadi.'],
    ['U qanday ishlaydi', 'Qaynash nuqtasi past boʻlgan **sovituvchi modda** sovuq joyda **bugʻlanib**, yashirin issiqlik yutadi; **kompressor** uning bosimi va haroratini oshiradi; u iliq joyda **kondensatsiyalanib**, issiqlik chiqaradi; **kengaytirish klapani** qayta boshlash uchun uning bosimini pasaytiradi.'],
  ],
  f: [{ n: 'Isitish uchun samaradorlik koeffitsiyenti', v: ['samaradorlik koeffitsiyenti', 'iliq joyga berilgan issiqlik', 'sarflangan ish (elektr energiyasi)'], note: 'Q_h = Q_c + W. Muzlatgich: COP = Q_c / W. Ideal isitish COP i = T_h / (T_h − T_c), T kelvinlarda.' }],
  cap: 'Issiqlik dvigateli issiq manbadan issiqlik olib, ish beradi. Issiqlik nasosi strelkalarni teskari ishlatadi: ish kiradi, issiqlik sovuqdan issiqqa olib oʻtiladi.',
  w: { t: 'Oshxonadagi muzlatgich', s: ['Ichkaridan olib tashlangan issiqlik: Q_c = 300 W', 'Sarflangan elektr quvvati: W = 100 W', 'COP = Q_c / W = 3', 'Oshxonaga chiqarilgan issiqlik: Q_h = 300 + 100 = 400 W'] },
  obj: ['Issiqlik nasoslari va muzlatgichlar issiqlikni sovuqdan issiqqa qanday olib oʻtishini tushuntirish', 'Q_h = Q_c + W dan foydalanish va samaradorlik koeffitsiyentlarini hisoblash', 'Sovituvchi modda siklini va nima uchun COP harorat farqiga bogʻliqligini tavsiflash'],
  rw: 'Yer manbali issiqlik nasoslari harorat yil boʻyi taxminan 10–15 °C da turadigan, bir necha metr chuqurlikka koʻmilgan quvurlardan issiqlik oladi va qishda ham yuqori COP beradi.',
  r: ['Issiqlik nasoslari issiqlikni sovuqdan issiqqa olib oʻtish uchun ishdan foydalanadi.', 'Q_h = Q_c + W.', 'COP (isitish) = Q_h / W; muzlatgich COP i = Q_c / W.', 'Harorat farqi oʻsgan sari COP kamayadi.'],
  hk: 'Issiqlik nasosi uyni muzlayotgan tashqi havodan olingan issiqlik bilan isita oladi — va sarflagan har bir joul elektr uchun toʻrt joul issiqlik beradi. Bu tekin narsa olishmi?',
  tz: 'Keyingi safar: suyuqlik va gazlarda zichlik va bosim.',
  q: hpQs.uz,
};

export const NEW_ADV_2 = [
  { unitId: 'advanced-u4', lesson: aBoyle, uz: aBoyleUz, title: 'Boyl qonuni', tagline: 'Gazni siqing — u qarshilik koʻrsatadi', prediction: { en: 'A diver deep underwater breathes out a small bubble. What do you think happens to its size as it rises to the surface?', uz: 'Suv ostida chuqurda gʻavvos kichik pufakcha chiqaradi. Sizningcha, u sirtga koʻtarilgan sari uning oʻlchamiga nima boʻladi?' } },
  { unitId: 'advanced-u4', lesson: aKineticTheory, uz: aKineticTheoryUz, title: 'Kinetik nazariya va molekulalar tezligi', tagline: 'Sakrayotgan molekulalardan gaz qonunlari', prediction: { en: 'How fast do you think the molecules in the still air of your room are moving: slower than walking pace, about as fast as a car, or faster than a jet?', uz: 'Sizningcha, xonangizdagi tinch havo molekulalari qanchalik tez harakatlanmoqda: piyoda tezligidan sekinmi, mashina kabimi yoki reaktiv samolyotdan tezmi?' } },
  { unitId: 'advanced-u4', lesson: aHeatPumps, uz: aHeatPumpsUz, title: 'Issiqlik nasoslari va muzlatgichlar', tagline: 'Issiqlikni sovuqdan issiqqa olib oʻtish', prediction: { en: 'On a hot day you leave the fridge door open to cool the kitchen. Do you think the kitchen gets cooler, warmer or stays the same?', uz: 'Issiq kunda oshxonani sovutish uchun muzlatgich eshigini ochiq qoldirasiz. Sizningcha, oshxona sovuqroq, issiqroq boʻladimi yoki oʻzgarmaydimi?' } },
];
