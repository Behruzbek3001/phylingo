import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Foundations batch 2: Models in Physics, Laws and Theories (unit 1) and Density (unit 2). */

// ───────────────────────────── Models in Physics ─────────────────────────────

const modelsQs = bank('f-models', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a model in physics?', o: ['A simplified description of a real system that keeps the features that matter', 'An exact copy of reality with every detail included', 'A guess that has never been tested', 'A small plastic replica of a machine'], e: 'A model deliberately leaves things out so that the important behaviour is easy to describe and calculate — like a map that leaves out every tree.', h: 'Think of a map: what does it leave out, and why is it still useful?' },
    uz: { p: 'Fizikada model nima?', o: ['Real tizimning muhim xususiyatlarini saqlab qolgan soddalashtirilgan tavsifi', 'Har bir tafsiloti bilan haqiqatning aniq nusxasi', 'Hech qachon tekshirilmagan taxmin', 'Mashinaning kichik plastik nusxasi'], e: 'Model muhim xatti-harakatni tavsiflash va hisoblash oson boʻlishi uchun baʼzi narsalarni ataylab tashlab ketadi — har bir daraxtni koʻrsatmaydigan xarita kabi.', h: 'Xaritani oʻylang: u nimani tashlab ketadi va baribir nega foydali?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Treating a car as a “point particle” means…', o: ['ignoring its size and shape, keeping only its position and mass', 'assuming the car is very light', 'assuming the car is not moving', 'measuring the car with a ruler'], e: 'A point particle has a position and a mass but no size. It works when the size does not affect the question, such as how long a 300 km trip takes.', h: 'What does a single point have, and what does it not have?' },
    uz: { p: 'Mashinani “moddiy nuqta” deb qarash…', o: ['uning oʻlchami va shaklini eʼtiborga olmay, faqat vaziyati va massasini qoldirish demak', 'mashinani juda yengil deb hisoblash demak', 'mashinani harakatlanmayapti deb hisoblash demak', 'mashinani chizgʻich bilan oʻlchash demak'], e: 'Moddiy nuqtaning vaziyati va massasi bor, lekin oʻlchami yoʻq. Bu oʻlcham savolga taʼsir qilmaganda, masalan 300 km yoʻl qancha vaqt olishini hisoblashda ishlaydi.', h: 'Bitta nuqtada nima bor va nima yoʻq?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A model that leaves out details is always useless.', e: 'Leaving out details is the point of a model. The no-air-resistance model of a falling stone ignores the air and still predicts the fall time within a few per cent.', h: 'Does a map need to show every tree to help you find a street?' },
    uz: { p: 'Tafsilotlarni tashlab ketadigan model har doim foydasiz.', e: 'Tafsilotlarni tashlab ketish — modelning maqsadi. Tushayotgan tosh uchun havo qarshiligisiz model havoni eʼtiborga olmaydi, lekin baribir tushish vaqtini bir necha foiz aniqlikda bashorat qiladi.', h: 'Koʻchani topishga yordam berishi uchun xarita har bir daraxtni koʻrsatishi kerakmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which assumption is made in the simplest model of a dropped stone?', o: ['Air resistance is negligible', 'The stone has no mass', 'Gravity pulls the stone upwards', 'The stone falls at a constant speed'], e: 'The simplest model keeps only gravity, with g constant. Air resistance is small for a dense stone falling a few metres, so it is left out.', h: 'Which force is small for a heavy stone over a short drop?' },
    uz: { p: 'Tashlab yuborilgan toshning eng sodda modelida qaysi taxmin qilinadi?', o: ['Havo qarshiligi juda kichik, uni hisobga olmasa boʻladi', 'Toshning massasi yoʻq', 'Gravitatsiya toshni yuqoriga tortadi', 'Tosh oʻzgarmas tezlik bilan tushadi'], e: 'Eng sodda model faqat gravitatsiyani, oʻzgarmas g bilan, qoldiradi. Bir necha metr tushayotgan zich tosh uchun havo qarshiligi kichik, shuning uchun u tashlab ketiladi.', h: 'Ogʻir tosh qisqa masofaga tushganda qaysi kuch kichik?' },
  },
  {
    t: 'num', a: 2, u: 's', d: 2,
    en: { p: 'Use the no-air-resistance model, d = ½ g t², with g = 10 m/s². How long does a stone take to fall 20 m from rest?', s: ['t = √(2d / g)', 't = √(2 × 20 / 10) = √4', 't = 2 s'], e: 'Rearranging d = ½ g t² gives t = √(2d / g) = √4 = 2 s.', h: 'Rearrange for t: multiply by 2, divide by g, then take the square root.' },
    uz: { p: 'Havo qarshiligisiz modeldan, d = ½ g t², g = 10 m/s² bilan foydalaning. Tosh tinch holatdan 20 m ga qancha vaqtda tushadi?', s: ['t = √(2d / g)', 't = √(2 × 20 / 10) = √4', 't = 2 s'], e: 'd = ½ g t² ni almashtirib yozsak t = √(2d / g) = √4 = 2 s chiqadi.', h: 't ni topish uchun: 2 ga koʻpaytiring, g ga boʻling, soʻng kvadrat ildiz oling.' },
  },
  {
    t: 'num', a: 1.43, u: 's', d: 2, tol: 0.02,
    en: { p: 'The same model with g = 9.81 m/s²: how long does a stone take to fall 10.0 m from rest?', s: ['t = √(2d / g)', 't = √(2 × 10.0 / 9.81) = √2.039', 't = 1.43 s'], e: 'With the more precise g the model predicts 1.43 s. A real stone takes very slightly longer because the air does slow it a little.', h: 'Use t = √(2d / g).' },
    uz: { p: 'Oʻsha model g = 9.81 m/s² bilan: tosh tinch holatdan 10.0 m ga qancha vaqtda tushadi?', s: ['t = √(2d / g)', 't = √(2 × 10.0 / 9.81) = √2.039', 't = 1.43 s'], e: 'Aniqroq g bilan model 1.43 s ni bashorat qiladi. Haqiqiy tosh biroz uzoqroq tushadi, chunki havo uni ozgina sekinlashtiradi.', h: 't = √(2d / g) dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A hammer and a feather are dropped together in a room. The feather lands much later. What does this tell you about the no-air-resistance model?', o: ['It works well for the hammer but not for the feather', 'It is wrong for every object', 'Gravity is weaker on feathers', 'The feather has no weight'], e: 'Air resistance is tiny compared with the hammer’s weight but large compared with the feather’s. A model can be good for one object and poor for another.', h: 'Compare the air resistance with each object’s weight.' },
    uz: { p: 'Xonada bolgʻa va pat birga tashlab yuboriladi. Pat ancha keyin tushadi. Bu havo qarshiligisiz model haqida nimani bildiradi?', o: ['U bolgʻa uchun yaxshi ishlaydi, pat uchun esa yoʻq', 'U har qanday jism uchun notoʻgʻri', 'Patlarga gravitatsiya kuchsizroq taʼsir qiladi', 'Patning ogʻirligi yoʻq'], e: 'Havo qarshiligi bolgʻaning ogʻirligiga nisbatan juda kichik, patning ogʻirligiga nisbatan esa katta. Model bir jism uchun yaxshi, boshqasi uchun yomon boʻlishi mumkin.', h: 'Havo qarshiligini har bir jismning ogʻirligi bilan solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'On the Moon, where there is no air, a hammer and a feather dropped together land at the same time.', e: 'True — astronaut David Scott did exactly this on Apollo 15 in 1971. With no air, the no-air-resistance model is no longer an approximation.', h: 'What made the feather slow on Earth?' },
    uz: { p: 'Havo boʻlmagan Oyda birga tashlab yuborilgan bolgʻa va pat bir vaqtda tushadi.', e: 'Toʻgʻri — astronavt Devid Skott 1971-yilda Apollon-15 missiyasida aynan shuni qilgan. Havo boʻlmasa, havo qarshiligisiz model endi taqribiy emas.', h: 'Yerda patni nima sekinlashtirgan edi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each model with what it leaves out.', pairs: [['Point particle', 'size and shape'], ['Frictionless surface', 'the rubbing force between surfaces'], ['Ideal gas', 'the size of molecules and the forces between them'], ['Light ray', 'the wave nature of light']], e: 'Every model is defined by what it ignores. Knowing what was left out tells you when the model will stop working.', h: 'Ask what each model pretends is zero.' },
    uz: { p: 'Har bir modelni u tashlab ketadigan narsa bilan moslang.', pairs: [['Moddiy nuqta', 'oʻlcham va shakl'], ['Ishqalanishsiz sirt', 'sirtlar orasidagi ishqalanish kuchi'], ['Ideal gaz', 'molekulalar oʻlchami va ular orasidagi kuchlar'], ['Yorugʻlik nuri', 'yorugʻlikning toʻlqin tabiati']], e: 'Har bir model nimani eʼtiborga olmasligi bilan belgilanadi. Nima tashlab ketilganini bilish model qachon ishlamay qolishini koʻrsatadi.', h: 'Har bir model nimani nolga teng deb hisoblashini soʻrang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A model predicts a fall time of 2.00 s. You measure 2.03 s ± 0.05 s. What should you conclude?', o: ['The model agrees with the measurement within its uncertainty', 'The model is now proven true forever', 'The model is wrong, because 2.03 is not 2.00', 'The measurement must be thrown away'], e: 'The measurement could be anywhere from 1.98 s to 2.08 s, and 2.00 s lies inside that range. The model is good enough here — which is not the same as proven forever.', h: 'Is 2.00 s inside the range 2.03 ± 0.05 s?' },
    uz: { p: 'Model tushish vaqtini 2.00 s deb bashorat qiladi. Siz 2.03 s ± 0.05 s oʻlchaysiz. Qanday xulosa qilish kerak?', o: ['Model oʻlchash bilan uning noaniqligi doirasida mos keladi', 'Model endi abadiy isbotlandi', 'Model notoʻgʻri, chunki 2.03 — bu 2.00 emas', 'Oʻlchashni tashlab yuborish kerak'], e: 'Oʻlchangan qiymat 1.98 s dan 2.08 s gacha boʻlishi mumkin va 2.00 s shu oraliqda yotadi. Model bu yerda yetarlicha yaxshi — lekin bu abadiy isbotlangan degani emas.', h: '2.00 s 2.03 ± 0.05 s oraligʻida yotadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A model predicts 2.00 s, but careful repeated measurements give 2.40 s ± 0.05 s. What is the best conclusion?', o: ['The gap is far bigger than the uncertainty, so something the model leaves out matters here', 'The model agrees with the data', 'The stopwatch must be broken, so ignore the data', 'Gravity changed during the experiment'], e: 'A difference of 0.40 s is eight times the uncertainty. Something the model ignores — often air resistance — is important for this object.', h: 'Compare the size of the gap with the size of the uncertainty.' },
    uz: { p: 'Model 2.00 s ni bashorat qiladi, lekin ehtiyotkorlik bilan takrorlangan oʻlchashlar 2.40 s ± 0.05 s beradi. Eng toʻgʻri xulosa qaysi?', o: ['Farq noaniqlikdan ancha katta, demak model tashlab ketgan biror narsa bu yerda muhim', 'Model maʼlumotlarga mos keladi', 'Sekundomer buzilgan, maʼlumotlarni eʼtiborga olmang', 'Tajriba davomida gravitatsiya oʻzgardi'], e: '0.40 s farq noaniqlikdan sakkiz baravar katta. Model eʼtiborga olmaydigan biror narsa — koʻpincha havo qarshiligi — bu jism uchun muhim.', h: 'Farqning kattaligini noaniqlik kattaligi bilan solishtiring.' },
  },
  {
    t: 'num', a: 3000, u: 'm', d: 2,
    en: { p: 'The simplest model of a car on a motorway treats its speed as constant at 25 m/s. How far does the model say it travels in 2.0 minutes?', s: ['t = 2.0 min = 120 s', 'd = v t = 25 × 120', 'd = 3000 m'], e: 'A constant-speed model ignores every small speed change and gives d = v t = 3000 m (3 km).', h: 'Change the time to seconds first.' },
    uz: { p: 'Avtomagistraldagi mashinaning eng sodda modeli uning tezligini 25 m/s da oʻzgarmas deb hisoblaydi. Model boʻyicha u 2.0 daqiqada qancha masofani bosib oʻtadi?', s: ['t = 2.0 daq = 120 s', 'd = v t = 25 × 120', 'd = 3000 m'], e: 'Oʻzgarmas tezlik modeli har bir kichik tezlik oʻzgarishini eʼtiborga olmaydi va d = v t = 3000 m (3 km) beradi.', h: 'Avval vaqtni soniyaga oʻtkazing.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for building and testing a model in order.', items: ['Decide which features of the system matter', 'State the assumptions — what the model leaves out', 'Use the model to make a numerical prediction', 'Measure the real system', 'Compare the prediction with the measurement and its uncertainty'], e: 'A model is only trusted after its prediction has been compared with a real measurement.', h: 'You cannot compare before you have both a prediction and a measurement.' },
    uz: { p: 'Modelni qurish va tekshirish bosqichlarini tartiblang.', items: ['Tizimning qaysi xususiyatlari muhimligini hal qilish', 'Taxminlarni bayon qilish — model nimani tashlab ketishini', 'Modeldan sonli bashorat chiqarish', 'Real tizimni oʻlchash', 'Bashoratni oʻlchash va uning noaniqligi bilan solishtirish'], e: 'Modelga uning bashorati real oʻlchash bilan solishtirilgandan keyingina ishoniladi.', h: 'Ham bashorat, ham oʻlchash boʻlmaguncha solishtirib boʻlmaydi.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student tests the no-air-resistance model by dropping a steel ball 1.25 m. Which line is the wrong conclusion?', lines: ['Prediction: t = √(2d / g) = √(2 × 1.25 / 10) = 0.50 s', 'Measured times: 0.52 s, 0.49 s, 0.51 s; mean 0.51 s', 'The prediction and the mean differ by 0.01 s, about the size of the spread', 'So the model is proven true for every falling object'], e: 'The test shows the model is good enough for a steel ball over 1.25 m. It says nothing about a sheet of paper or a skydiver, where air resistance matters.', h: 'Did the student test every kind of object?' },
    uz: { p: 'Oʻquvchi havo qarshiligisiz modelni poʻlat sharni 1.25 m dan tashlab tekshiradi. Qaysi qator notoʻgʻri xulosa?', lines: ['Bashorat: t = √(2d / g) = √(2 × 1.25 / 10) = 0.50 s', 'Oʻlchangan vaqtlar: 0.52 s, 0.49 s, 0.51 s; oʻrtachasi 0.51 s', 'Bashorat va oʻrtacha qiymat 0.01 s ga farq qiladi, bu tarqoqlik kattaligicha', 'Demak model har qanday tushayotgan jism uchun isbotlandi'], e: 'Sinov model 1.25 m dan tushgan poʻlat shar uchun yetarlicha yaxshi ekanini koʻrsatadi. U havo qarshiligi muhim boʻlgan qogʻoz varagʻi yoki parashyutchi haqida hech narsa demaydi.', h: 'Oʻquvchi har xil jismlarni tekshirdimi?' },
  },
  {
    t: 'fill', a: 9.81, d: 1, tol: 0.01,
    en: { p: 'Complete the sentence.', sen: 'In the simplest model of a falling stone near the Earth’s surface, the acceleration is ___ m/s² (to 3 significant figures).', e: 'Near the surface g ≈ 9.81 m/s², and the simple model treats it as constant.', h: 'It is often rounded to 10 m/s².' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Yer sirti yaqinida tushayotgan toshning eng sodda modelida tezlanish ___ m/s² (3 ta qiymatli raqamgacha).', e: 'Sirt yaqinida g ≈ 9.81 m/s², sodda model uni oʻzgarmas deb hisoblaydi.', h: 'U koʻpincha 10 m/s² gacha yaxlitlanadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do physicists often choose the simplest model that works?', o: ['It is easier to calculate with and shows the main idea clearly; detail is added only when it is needed', 'Simple models are always more accurate', 'Complicated models are not allowed', 'Simple models never need testing'], e: 'Extra detail costs effort and can hide the main idea. Physicists add it only when measurements show the simple model is not good enough.', h: 'What does extra detail cost?' },
    uz: { p: 'Nima uchun fiziklar koʻpincha ishlaydigan eng sodda modelni tanlaydi?', o: ['U bilan hisoblash osonroq va asosiy gʻoyani aniq koʻrsatadi; tafsilot faqat kerak boʻlganda qoʻshiladi', 'Sodda modellar har doim aniqroq', 'Murakkab modellardan foydalanish mumkin emas', 'Sodda modellarni hech qachon tekshirish kerak emas'], e: 'Qoʻshimcha tafsilot mehnat talab qiladi va asosiy gʻoyani yashirishi mumkin. Fiziklar uni faqat oʻlchashlar sodda model yetarli emasligini koʻrsatganda qoʻshadi.', h: 'Qoʻshimcha tafsilot nimaga tushadi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A model can be good enough for one situation and not good enough for another.', e: 'True. Ignoring air resistance is fine for a stone dropped from a table and badly wrong for a skydiver falling 1000 m.', h: 'Think of the stone and the skydiver.' },
    uz: { p: 'Model bir vaziyat uchun yetarlicha yaxshi, boshqasi uchun esa yetarli boʻlmasligi mumkin.', e: 'Toʻgʻri. Havo qarshiligini eʼtiborga olmaslik stoldan tushgan tosh uchun yaxshi, 1000 m dan tushayotgan parashyutchi uchun esa juda notoʻgʻri.', h: 'Tosh va parashyutchini oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'For a skydiver falling 1000 m, the no-air-resistance model predicts a speed of about 140 m/s, but real skydivers reach about 55 m/s. Which change to the model would help most?', o: ['Add a drag force that grows with speed', 'Use g = 10 m/s² instead of 9.81 m/s²', 'Treat the skydiver as a point particle', 'Measure the height more precisely'], e: 'The big gap comes from air resistance. Adding drag that grows with speed predicts a terminal speed, as real skydivers show.', h: 'Which missing force could make a difference of 85 m/s?' },
    uz: { p: '1000 m dan tushayotgan parashyutchi uchun havo qarshiligisiz model taxminan 140 m/s tezlikni bashorat qiladi, lekin haqiqiy parashyutchilar taxminan 55 m/s ga yetadi. Modelga qaysi oʻzgartirish eng koʻp yordam beradi?', o: ['Tezlik bilan ortadigan qarshilik kuchini qoʻshish', '9.81 m/s² oʻrniga g = 10 m/s² ishlatish', 'Parashyutchini moddiy nuqta deb qarash', 'Balandlikni aniqroq oʻlchash'], e: 'Katta farq havo qarshiligidan kelib chiqadi. Tezlik bilan ortadigan qarshilikni qoʻshish haqiqiy parashyutchilardagi kabi chegaraviy tezlikni bashorat qiladi.', h: 'Qaysi tushib qolgan kuch 85 m/s farq qilishi mumkin?' },
  },
  {
    t: 'num', a: 140, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'Check that prediction: with no air resistance, v = √(2 g h). What speed does the model give after a fall of 1000 m, with g = 9.81 m/s²?', s: ['v = √(2 g h)', 'v = √(2 × 9.81 × 1000) = √19 620', 'v ≈ 140 m/s'], e: 'The model gives 140 m/s, about 500 km/h — far more than the real 55 m/s, which shows how much air resistance matters over a long fall.', h: 'Multiply 2 × 9.81 × 1000, then take the square root.' },
    uz: { p: 'Bu bashoratni tekshiring: havo qarshiligisiz v = √(2 g h). g = 9.81 m/s² boʻlganda 1000 m tushgandan keyin model qanday tezlik beradi?', s: ['v = √(2 g h)', 'v = √(2 × 9.81 × 1000) = √19 620', 'v ≈ 140 m/s'], e: 'Model 140 m/s, taxminan 500 km/h ni beradi — haqiqiy 55 m/s dan ancha koʻp. Bu uzoq tushishda havo qarshiligi qanchalik muhimligini koʻrsatadi.', h: '2 × 9.81 × 1000 ni koʻpaytiring, soʻng kvadrat ildiz oling.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each model with an example of where it is used.', pairs: [['Point particle', 'the Earth orbiting the Sun'], ['Rigid body', 'a ladder leaning on a wall'], ['Uniform gravitational field', 'a ball thrown across a playground'], ['Ideal spring', 'a spring that obeys F = kx']], e: 'Even the Earth can be a point when the question is its orbit, because its size is tiny compared with its distance from the Sun.', h: 'Which example only cares about position, which about turning, which about constant g?' },
    uz: { p: 'Har bir modelni u qoʻllaniladigan misol bilan moslang.', pairs: [['Moddiy nuqta', 'Yerning Quyosh atrofida aylanishi'], ['Qattiq jism', 'devorga suyangan narvon'], ['Bir jinsli gravitatsiya maydoni', 'maydoncha boʻylab otilgan toʻp'], ['Ideal prujina', 'F = kx ga boʻysunadigan prujina']], e: 'Savol orbita haqida boʻlsa, hatto Yer ham nuqta boʻla oladi, chunki uning oʻlchami Quyoshgacha masofaga nisbatan juda kichik.', h: 'Qaysi misolda faqat vaziyat, qaysisida aylanish, qaysisida oʻzgarmas g muhim?' },
  },
  {
    t: 'num', a: 0.61, u: 's', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you drop a tennis ball from 1.80 m and time ten drops with a phone; the mean is 0.62 s. What time does the no-air-resistance model predict (g = 9.81 m/s²)?', s: ['t = √(2d / g)', 't = √(2 × 1.80 / 9.81) = √0.367', 't = 0.61 s'], e: 'The model gives 0.61 s, and your mean is 0.62 s. Human reaction time makes hand timing uncertain by about ±0.05 s, so the model is good enough for a tennis ball over this height.', h: 'Use t = √(2d / g) with d = 1.80 m.' },
    uz: { p: 'Amaliy: siz tennis toʻpini 1.80 m balandlikdan tashlaysiz va telefon bilan oʻnta tushishni vaqtlaysiz; oʻrtacha qiymat 0.62 s. Havo qarshiligisiz model qanday vaqtni bashorat qiladi (g = 9.81 m/s²)?', s: ['t = √(2d / g)', 't = √(2 × 1.80 / 9.81) = √0.367', 't = 0.61 s'], e: 'Model 0.61 s beradi, sizning oʻrtachangiz esa 0.62 s. Insonning reaksiya vaqti qoʻlda vaqtlashni taxminan ±0.05 s ga noaniq qiladi, demak bu balandlikdagi tennis toʻpi uchun model yetarlicha yaxshi.', h: 'd = 1.80 m bilan t = √(2d / g) dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: a paper coffee filter dropped from 1.80 m takes 1.4 s, but the no-air-resistance model predicts 0.61 s. What is the best next step?', o: ['Keep the model for dense objects, but add air resistance for light, wide objects like the filter', 'Change g until the model gives 1.4 s', 'Repeat the drop until a time near 0.61 s appears', 'Conclude that gravity does not act on paper'], e: 'Changing g, or repeating until you get the answer you want, hides the real physics. The filter shows the limit of the model: for light, wide objects air resistance must be included.', h: 'Which answer keeps the measurement honest and improves the model?' },
    uz: { p: 'Amaliy: 1.80 m dan tashlangan qogʻoz qahva filtri 1.4 s da tushadi, lekin havo qarshiligisiz model 0.61 s ni bashorat qiladi. Eng toʻgʻri keyingi qadam qaysi?', o: ['Modelni zich jismlar uchun qoldirish, lekin filtr kabi yengil va keng jismlar uchun havo qarshiligini qoʻshish', 'Model 1.4 s berguncha g ni oʻzgartirish', '0.61 s ga yaqin vaqt chiqquncha tashlashni takrorlash', 'Gravitatsiya qogʻozga taʼsir qilmaydi, degan xulosa qilish'], e: 'g ni oʻzgartirish yoki xohlagan javob chiqquncha takrorlash haqiqiy fizikani yashiradi. Filtr modelning chegarasini koʻrsatadi: yengil, keng jismlar uchun havo qarshiligini hisobga olish kerak.', h: 'Qaysi javob oʻlchashni halol saqlaydi va modelni yaxshilaydi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these is NOT a model?', o: ['The measured mass of one particular apple: 0.152 kg', 'Treating the Earth as a perfect sphere', 'Drawing light as straight rays', 'Picturing a gas as tiny bouncing balls'], e: 'A measurement is a fact about one object. The other three are simplified pictures used to explain or predict.', h: 'Which one is a single recorded result rather than a simplified picture?' },
    uz: { p: 'Bulardan qaysi biri model EMAS?', o: ['Bitta aniq olmaning oʻlchangan massasi: 0.152 kg', 'Yerni mukammal shar deb qarash', 'Yorugʻlikni toʻgʻri nurlar bilan chizish', 'Gazni sakrab yuradigan mitti sharchalar deb tasavvur qilish'], e: 'Oʻlchash — bitta jism haqidagi fakt. Qolgan uchtasi tushuntirish yoki bashorat qilish uchun ishlatiladigan soddalashtirilgan tasavvurlar.', h: 'Qaysi biri soddalashtirilgan tasavvur emas, balki bitta qayd etilgan natija?' },
  },
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'If a model’s prediction agrees with one measurement, the model has been proven correct.', e: 'Agreement supports a model, but a later measurement in a new situation could still disagree. Models are trusted more as they pass more tests, never proven for all cases.', h: 'Could a different object or a longer drop still disagree?' },
    uz: { p: 'Agar modelning bashorati bitta oʻlchash bilan mos kelsa, model toʻgʻriligi isbotlangan boʻladi.', e: 'Moslik modelni qoʻllab-quvvatlaydi, lekin yangi vaziyatdagi keyingi oʻlchash baribir mos kelmasligi mumkin. Modellar koʻproq sinovdan oʻtgan sari ularga koʻproq ishoniladi, lekin barcha holatlar uchun hech qachon isbotlanmaydi.', h: 'Boshqa jism yoki uzoqroq tushish baribir mos kelmasligi mumkinmi?' },
  },
  {
    t: 'num', a: 1.27, u: 'cm', d: 3, tol: 0.02,
    en: { p: 'A scale model of the Solar System uses 1 cm to represent 10 000 km. The Earth’s diameter is 12 700 km. How wide is the model Earth?', s: ['scale: 1 cm ↔ 10 000 km', 'model size = 12 700 km ÷ 10 000 km per cm', '= 1.27 cm'], e: 'Divide the real size by the scale: the model Earth is about 1.27 cm across — the size of a large marble.', h: 'How many lots of 10 000 km are in 12 700 km?' },
    uz: { p: 'Quyosh tizimining masshtabli modelida 1 cm 10 000 km ni bildiradi. Yerning diametri 12 700 km. Model Yerning eni qancha?', s: ['masshtab: 1 cm ↔ 10 000 km', 'model oʻlchami = 12 700 km ÷ har cm uchun 10 000 km', '= 1.27 cm'], e: 'Haqiqiy oʻlchamni masshtabga boʻling: model Yerning eni taxminan 1.27 cm — katta shisha sharcha kattaligida.', h: '12 700 km da nechta 10 000 km bor?' },
  },
]);

export const fModels: Lesson = {
  id: 'f-models',
  title: 'Models in Physics',
  tagline: 'Leave out the details that do not matter',
  level: 1,
  hook: 'A map of a city leaves out every tree and every car — and that is exactly why it helps you find your way. Physics does the same.',
  teaser: 'Next time: what makes an idea a law, what makes it a theory, and how evidence decides.',
  concepts: [
    { heading: 'What a model is', body: 'A **model** is a simplified description of a real system that keeps only the features that matter for the question. A car on a long journey becomes a **point particle**: a position and a mass, with no size. Like a map, a model is useful **because** it leaves things out.' },
    { heading: 'Assumptions', body: 'Every model rests on **assumptions** — the things it treats as zero or constant. The simplest model of a falling stone assumes **no air resistance** and a **constant g = 9.81 m/s²**. Writing the assumptions down tells you when to trust the model and when to doubt it.' },
    { heading: 'Testing a model', body: 'A model earns trust by making a **numerical prediction** that is then compared with a measurement. If the two agree **within the uncertainty**, the model is good enough for that situation. If the gap is much bigger than the uncertainty, something the model left out matters.' },
    { heading: 'Limits and better models', body: 'A model works only within a **range**. Ignoring air resistance is fine for a stone dropped 2 m but badly wrong for a feather or a skydiver. Physicists use the **simplest model that is good enough**, and add detail, such as a drag force, only when the measurements demand it.' },
  ],
  formulas: [
    {
      name: 'Falling with no air resistance (a model)',
      expr: 'd = ½ · g · t²',
      vars: [
        { sym: 'd', meaning: 'distance fallen from rest', unit: 'm' },
        { sym: 'g', meaning: 'acceleration due to gravity, about 9.81 near the Earth’s surface', unit: 'm/s²' },
        { sym: 't', meaning: 'time since release', unit: 's' },
      ],
      note: 'A model: it assumes the object starts from rest, air resistance is negligible and g is constant. Good for dense objects over short drops.',
    },
  ],
  visual: { kind: 'scientific-method', caption: 'A model sits inside the cycle: it turns an idea into a prediction, and the measurement tells you whether the model is good enough.' },
  worked: {
    title: 'Testing the falling-stone model',
    steps: ['Model: no air resistance, g = 9.81 m/s²; drop height d = 5.0 m', 'Prediction: t = √(2d / g) = √(2 × 5.0 / 9.81) = √1.019', 't = 1.01 s', 'Measurement: mean of five hand-timed drops = 1.04 s ± 0.05 s', 'The gap, 0.03 s, is smaller than the uncertainty: the model is good enough for this stone'],
  },
  objectives: ['Explain what a physical model is and why it leaves details out', 'State the assumptions behind a simple model', 'Use a prediction and a measurement with its uncertainty to decide whether a model is good enough, and recognise its limits'],
  realWorld: 'Weather forecasts run computer models of the atmosphere. Forecasters check every model against the next day’s real weather and improve the parts that keep getting it wrong.',
  questions: modelsQs.questions,
  review: ['A model is a simplified description that keeps what matters.', 'Every model has assumptions: write them down.', 'Agreement within the uncertainty means the model is good enough here — not proven forever.', 'Use the simplest model that works; add detail when the data demand it.'],
};

export const fModelsUz: LessonPack = {
  c: [
    ['Model nima', '**Model** — real tizimning savol uchun muhim boʻlgan xususiyatlarinigina saqlab qolgan soddalashtirilgan tavsifi. Uzoq yoʻldagi mashina **moddiy nuqtaga** aylanadi: oʻlchamsiz, faqat vaziyat va massa. Xarita kabi, model baʼzi narsalarni tashlab ketgani **uchun** foydali.'],
    ['Taxminlar', 'Har bir model **taxminlarga** — nolga teng yoki oʻzgarmas deb hisoblanadigan narsalarga tayanadi. Tushayotgan toshning eng sodda modeli **havo qarshiligi yoʻq** va **g = 9.81 m/s² oʻzgarmas** deb hisoblaydi. Taxminlarni yozib qoʻyish modelga qachon ishonish, qachon shubha qilish kerakligini koʻrsatadi.'],
    ['Modelni tekshirish', 'Model **sonli bashorat** chiqarib, uni oʻlchash bilan solishtirish orqali ishonch qozonadi. Agar ikkalasi **noaniqlik doirasida** mos kelsa, model bu vaziyat uchun yetarlicha yaxshi. Agar farq noaniqlikdan ancha katta boʻlsa, model tashlab ketgan biror narsa muhim.'],
    ['Chegaralar va yaxshiroq modellar', 'Model faqat maʼlum **oraliqda** ishlaydi. Havo qarshiligini eʼtiborga olmaslik 2 m dan tushgan tosh uchun yaxshi, lekin pat yoki parashyutchi uchun juda notoʻgʻri. Fiziklar **yetarlicha yaxshi boʻlgan eng sodda modeldan** foydalanadi va qarshilik kuchi kabi tafsilotni faqat oʻlchashlar talab qilganda qoʻshadi.'],
  ],
  f: [
    { n: 'Havo qarshiligisiz tushish (model)', v: ['tinch holatdan tushgan masofa', 'erkin tushish tezlanishi, Yer sirti yaqinida taxminan 9.81', 'qoʻyib yuborilgandan keyingi vaqt'], note: 'Bu model: jism tinch holatdan boshlaydi, havo qarshiligi juda kichik va g oʻzgarmas deb hisoblanadi. Qisqa masofaga tushayotgan zich jismlar uchun yaxshi.' },
  ],
  cap: 'Model sikl ichida turadi: u gʻoyani bashoratga aylantiradi, oʻlchash esa model yetarlicha yaxshimi yoki yoʻqligini koʻrsatadi.',
  w: { t: 'Tushayotgan tosh modelini tekshirish', s: ['Model: havo qarshiligi yoʻq, g = 9.81 m/s²; tashlash balandligi d = 5.0 m', 'Bashorat: t = √(2d / g) = √(2 × 5.0 / 9.81) = √1.019', 't = 1.01 s', 'Oʻlchash: qoʻlda vaqtlangan beshta tushishning oʻrtachasi = 1.04 s ± 0.05 s', 'Farq, 0.03 s, noaniqlikdan kichik: model bu tosh uchun yetarlicha yaxshi'] },
  obj: ['Fizik model nima ekanini va nega u tafsilotlarni tashlab ketishini tushuntirish', 'Sodda model ortidagi taxminlarni bayon qilish', 'Model yetarlicha yaxshimi, hal qilish uchun bashorat va noaniqlikli oʻlchashdan foydalanish hamda uning chegaralarini tanish'],
  rw: 'Ob-havo prognozlari atmosferaning kompyuter modellari yordamida tuziladi. Sinoptiklar har bir modelni ertasi kungi haqiqiy ob-havo bilan tekshiradi va doim xato qiladigan qismlarini yaxshilaydi.',
  r: ['Model — muhim narsani saqlab qolgan soddalashtirilgan tavsif.', 'Har bir modelning taxminlari bor: ularni yozib qoʻying.', 'Noaniqlik doirasidagi moslik model bu yerda yetarlicha yaxshi ekanini bildiradi — abadiy isbotlangan degani emas.', 'Ishlaydigan eng sodda modeldan foydalaning; maʼlumotlar talab qilganda tafsilot qoʻshing.'],
  hk: 'Shahar xaritasi har bir daraxt va har bir mashinani tashlab ketadi — aynan shuning uchun u yoʻl topishga yordam beradi. Fizika ham shunday qiladi.',
  tz: 'Keyingi safar: gʻoyani nima qonun, nima nazariya qiladi va dalillar qanday hal qiladi.',
  q: modelsQs.uz,
};

// ───────────────────────── Laws, Theories and Evidence ─────────────────────────

const lawsQs = bank('f-laws', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a law of physics do?', o: ['Describes a pattern in nature that always holds within its range, often as an equation', 'Explains everything about why nature behaves as it does', 'Sets a rule that nature is forced to obey', 'Records a guess that has not been tested'], e: 'A law describes WHAT happens — for example, a spring’s extension is proportional to the load. It does not by itself explain WHY.', h: 'Hooke’s law F = kx: does it say why the spring stretches?' },
    uz: { p: 'Fizika qonuni nima qiladi?', o: ['Tabiatdagi oʻz oraligʻida doim bajariladigan qonuniyatni, koʻpincha tenglama koʻrinishida, tavsiflaydi', 'Tabiat nega shunday harakat qilishini toʻliq tushuntiradi', 'Tabiat boʻysunishga majbur boʻlgan qoidani belgilaydi', 'Tekshirilmagan taxminni qayd etadi'], e: 'Qonun NIMA sodir boʻlishini tavsiflaydi — masalan, prujinaning choʻzilishi yukka proporsional. Uning oʻzi NEGA ekanini tushuntirmaydi.', h: 'Guk qonuni F = kx: u prujina nega choʻzilishini aytadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In science, a theory is…', o: ['a well-tested explanation of why things happen, supported by a lot of evidence', 'a wild guess', 'something proven true for ever', 'a list of measurements'], e: 'A scientific theory, such as the kinetic theory of gases, explains a wide range of observations and has survived many tests.', h: 'It is the opposite of the everyday meaning “just a guess”.' },
    uz: { p: 'Ilmda nazariya bu…', o: ['koʻplab dalillar bilan qoʻllab-quvvatlangan, narsalar nega sodir boʻlishining yaxshi sinalgan tushuntirishi', 'asossiz taxmin', 'abadiy isbotlangan narsa', 'oʻlchashlar roʻyxati'], e: 'Gazlarning molekulyar-kinetik nazariyasi kabi ilmiy nazariya juda koʻp kuzatishlarni tushuntiradi va koʻplab sinovlardan oʻtgan.', h: 'Bu kundalik “shunchaki taxmin” maʼnosining aksi.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'When scientists call something “a theory”, they mean it is only a guess.', e: 'In science a theory is the best-tested explanation available. The everyday meaning of “theory” as a guess is not what scientists mean.', h: 'Is the theory of gravity a guess?' },
    uz: { p: 'Olimlar biror narsani “nazariya” deb ataganda, ular uni shunchaki taxmin demoqchi boʻladi.', e: 'Ilmda nazariya — mavjud eng yaxshi sinalgan tushuntirish. “Nazariya”ning kundalik taxmin maʼnosi olimlar nazarda tutgan narsa emas.', h: 'Gravitatsiya nazariyasi taxminmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which of these is a law rather than a theory?', o: ['The extension of a spring is proportional to the load, up to a limit', 'Gas pressure is caused by molecules hitting the walls of the container', 'Light is made of photons that each carry energy', 'All matter is made of atoms'], e: 'Hooke’s law describes a measured pattern. The other three are explanations of why things behave as they do.', h: 'Which one describes a pattern without saying why?' },
    uz: { p: 'Bulardan qaysi biri nazariya emas, balki qonun?', o: ['Prujinaning choʻzilishi maʼlum chegaragacha yukka proporsional', 'Gaz bosimi molekulalarning idish devorlariga urilishidan kelib chiqadi', 'Yorugʻlik har biri energiya tashiydigan fotonlardan iborat', 'Barcha modda atomlardan iborat'], e: 'Guk qonuni oʻlchangan qonuniyatni tavsiflaydi. Qolgan uchtasi narsalar nega shunday harakat qilishining tushuntirishlari.', h: 'Qaysi biri nega ekanini aytmay, qonuniyatni tavsiflaydi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the kinetic theory of gases explain the pressure of a gas?', o: ['Huge numbers of moving molecules collide with the walls of the container', 'The gas is heavy and presses down on the floor', 'Air outside pushes on the container', 'Molecules stick to the walls and pull on them'], e: 'Each collision gives the wall a tiny push; billions of collisions every second add up to a steady pressure. The theory also explains why heating a gas raises its pressure: the molecules move faster.', h: 'What are the molecules doing all the time?' },
    uz: { p: 'Gazlarning molekulyar-kinetik nazariyasi gaz bosimini qanday tushuntiradi?', o: ['Juda koʻp harakatlanuvchi molekulalar idish devorlariga uriladi', 'Gaz ogʻir va polga bosib turadi', 'Tashqaridagi havo idishni itaradi', 'Molekulalar devorlarga yopishib, ularni tortadi'], e: 'Har bir urilish devorni ozgina itaradi; har soniyada milliardlab urilishlar qoʻshilib barqaror bosim hosil qiladi. Nazariya gaz qizdirilganda bosimi nega ortishini ham tushuntiradi: molekulalar tezroq harakatlanadi.', h: 'Molekulalar doim nima qiladi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A law can stop working outside its range: Hooke’s law fails when a spring is stretched past its limit of proportionality.', e: 'True. Beyond that limit the extension grows faster than the load and the spring may not return to its original length.', h: 'What happens if you pull a spring very hard?' },
    uz: { p: 'Qonun oʻz oraligʻidan tashqarida ishlamay qolishi mumkin: prujina proporsionallik chegarasidan oʻtib choʻzilsa, Guk qonuni bajarilmaydi.', e: 'Toʻgʻri. Bu chegaradan keyin choʻzilish yukdan tezroq ortadi va prujina dastlabki uzunligiga qaytmasligi mumkin.', h: 'Prujinani juda qattiq tortsangiz nima boʻladi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What makes an idea scientific?', o: ['It makes predictions that measurements could show to be wrong', 'Famous scientists agree with it', 'It is printed in a textbook', 'Nobody is able to test it'], e: 'A scientific idea must be testable: it says what you should measure, so a measurement could prove it wrong. Ideas that can never fail a test are not scientific.', h: 'Could any experiment ever disagree with it?' },
    uz: { p: 'Gʻoyani nima ilmiy qiladi?', o: ['U oʻlchashlar notoʻgʻri ekanini koʻrsatishi mumkin boʻlgan bashoratlar beradi', 'Mashhur olimlar unga qoʻshiladi', 'U darslikda bosilgan', 'Uni hech kim tekshira olmaydi'], e: 'Ilmiy gʻoya tekshiriladigan boʻlishi kerak: u nimani oʻlchash kerakligini aytadi, shuning uchun oʻlchash uni notoʻgʻri deb koʻrsatishi mumkin. Hech qachon sinovdan yiqilmaydigan gʻoyalar ilmiy emas.', h: 'Biror tajriba unga qachondir zid kelishi mumkinmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which statement can NOT be tested by experiment?', o: ['Invisible spirits push every pendulum, but they leave no trace on any measurement', 'A longer pendulum has a longer period', 'A heavier bob gives the same period', 'A pendulum swings more slowly where g is smaller'], e: 'If something leaves no trace on any measurement, no experiment can ever support or reject it. The other three make definite predictions.', h: 'Which one could never show up in your data?' },
    uz: { p: 'Qaysi fikrni tajriba bilan tekshirib BOʻLMAYDI?', o: ['Koʻrinmas ruhlar har bir mayatnikni itaradi, lekin hech qaysi oʻlchashda iz qoldirmaydi', 'Uzunroq mayatnikning davri uzunroq', 'Ogʻirroq yuk bir xil davr beradi', 'g kichikroq joyda mayatnik sekinroq tebranadi'], e: 'Agar biror narsa hech qaysi oʻlchashda iz qoldirmasa, hech qanday tajriba uni tasdiqlay yoki rad eta olmaydi. Qolgan uchtasi aniq bashoratlar beradi.', h: 'Qaysi biri maʼlumotlaringizda hech qachon koʻrinmaydi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each statement with what it is.', pairs: [['F = kx for a spring', 'a law: it describes a pattern'], ['Gas molecules move faster when the gas is hotter', 'a theory: it explains why'], ['The spring stretched 4.1 cm under 2 N', 'an observation: one measurement'], ['If I double the load, the stretch will double', 'a prediction: said before measuring']], e: 'Observations are single results, laws describe patterns in many results, theories explain them, and predictions are made before measuring.', h: 'Which one is a single number from one measurement?' },
    uz: { p: 'Har bir fikrni u nima ekanligi bilan moslang.', pairs: [['Prujina uchun F = kx', 'qonun: qonuniyatni tavsiflaydi'], ['Gaz issiqroq boʻlganda molekulalari tezroq harakatlanadi', 'nazariya: nega ekanini tushuntiradi'], ['Prujina 2 N ostida 4.1 cm choʻzildi', 'kuzatish: bitta oʻlchash'], ['Yukni ikki baravar oshirsam, choʻzilish ikki baravar ortadi', 'bashorat: oʻlchashdan oldin aytilgan']], e: 'Kuzatishlar — alohida natijalar, qonunlar koʻp natijalardagi qonuniyatlarni tavsiflaydi, nazariyalar ularni tushuntiradi, bashoratlar esa oʻlchashdan oldin qilinadi.', h: 'Qaysi biri bitta oʻlchashdan olingan bitta son?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps by which a new idea becomes accepted in order.', items: ['A scientist proposes an explanation', 'The explanation makes a testable prediction', 'Experiments test the prediction', 'The results are published and checked by other scientists (peer review)', 'Other laboratories repeat the experiments and get the same results'], e: 'An idea is accepted only after independent groups have repeated the tests and found the same results.', h: 'Others can only repeat an experiment after it has been published.' },
    uz: { p: 'Yangi gʻoya qabul qilinishi bosqichlarini tartiblang.', items: ['Olim tushuntirishni taklif qiladi', 'Tushuntirish tekshiriladigan bashorat beradi', 'Tajribalar bashoratni tekshiradi', 'Natijalar chop etiladi va boshqa olimlar tomonidan tekshiriladi (ekspert taqrizi)', 'Boshqa laboratoriyalar tajribalarni takrorlaydi va bir xil natijalarni oladi'], e: 'Gʻoya faqat mustaqil guruhlar sinovlarni takrorlab, bir xil natijalarni topgandan keyin qabul qilinadi.', h: 'Boshqalar tajribani faqat u chop etilgandan keyin takrorlay oladi.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Newton’s law of gravity predicts Mercury’s orbit very slightly wrongly; Einstein’s general relativity gets it right. Why do engineers still use Newton’s law for most satellites?', o: ['Within its range — weak gravity and low speeds — it agrees with measurements far better than they need, and it is much simpler', 'Einstein was later shown to be wrong', 'Newton’s law is the exact truth', 'Satellites do not feel gravity'], e: 'A law that is replaced is not thrown away: it remains an excellent model inside its range. Newton’s gravity is still used to plan most orbits.', h: 'Remember: use the simplest model that is good enough.' },
    uz: { p: 'Nyutonning gravitatsiya qonuni Merkuriy orbitasini juda ozgina notoʻgʻri bashorat qiladi; Eynshteynning umumiy nisbiylik nazariyasi uni toʻgʻri topadi. Nega muhandislar koʻpchilik sunʼiy yoʻldoshlar uchun hanuz Nyuton qonunidan foydalanadi?', o: ['Oʻz oraligʻida — kuchsiz gravitatsiya va past tezliklarda — u oʻlchashlarga ularga kerak boʻlganidan ancha yaxshi mos keladi va ancha sodda', 'Keyinchalik Eynshteyn notoʻgʻri ekani koʻrsatildi', 'Nyuton qonuni — mutlaq haqiqat', 'Sunʼiy yoʻldoshlar gravitatsiyani sezmaydi'], e: 'Almashtirilgan qonun tashlab yuborilmaydi: u oʻz oraligʻida ajoyib model boʻlib qoladi. Koʻpchilik orbitalarni rejalashtirishda hanuz Nyuton gravitatsiyasidan foydalaniladi.', h: 'Esda tuting: yetarlicha yaxshi boʻlgan eng sodda modeldan foydalaning.' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'One careful, repeatable measurement that disagrees with a law can show that the law has a limit.', e: 'True. Many agreeing results cannot prove a law for all cases, but a single reliable disagreement shows where it stops working — as Mercury’s orbit did for Newton’s gravity.', h: 'Think of Mercury’s orbit.' },
    uz: { p: 'Qonunga zid keladigan bitta ehtiyotkor, takrorlanadigan oʻlchash qonunning chegarasi borligini koʻrsatishi mumkin.', e: 'Toʻgʻri. Koʻp mos keluvchi natijalar qonunni barcha holatlar uchun isbotlay olmaydi, lekin bitta ishonchli zidlik u qayerda ishlamay qolishini koʻrsatadi — Merkuriy orbitasi Nyuton gravitatsiyasi uchun shuni koʻrsatgan.', h: 'Merkuriy orbitasini oʻylang.' },
  },
  {
    t: 'num', a: 9, u: 'cm', d: 2,
    en: { p: 'Testing Hooke’s law: a 3.0 N load stretches a spring by 6.0 cm. If the law holds, what extension will a 4.5 N load give?', s: ['Extension ∝ load: x / F = 6.0 cm / 3.0 N = 2.0 cm/N', 'x = 2.0 cm/N × 4.5 N', 'x = 9.0 cm'], e: 'The law predicts 9.0 cm. Measuring it and finding 9.0 cm (within uncertainty) is a test the law passes.', h: 'Find the stretch per newton first.' },
    uz: { p: 'Guk qonunini tekshirish: 3.0 N yuk prujinani 6.0 cm choʻzadi. Agar qonun bajarilsa, 4.5 N yuk qancha choʻzilish beradi?', s: ['Choʻzilish ∝ yuk: x / F = 6.0 cm / 3.0 N = 2.0 cm/N', 'x = 2.0 cm/N × 4.5 N', 'x = 9.0 cm'], e: 'Qonun 9.0 cm ni bashorat qiladi. Uni oʻlchab, 9.0 cm (noaniqlik doirasida) topish — qonun oʻtadigan sinov.', h: 'Avval bir nyutonga toʻgʻri keladigan choʻzilishni toping.' },
  },
  {
    t: 'num', a: 3, u: 'cm', d: 3,
    en: { p: 'A spring gives 2 N → 4.0 cm, 4 N → 8.0 cm, 6 N → 12.0 cm and 8 N → 19.0 cm. By how many centimetres does the 8 N reading differ from what Hooke’s law predicts?', s: ['From the first three readings: x / F = 2.0 cm/N', 'Prediction for 8 N: 2.0 × 8 = 16.0 cm', 'Difference: 19.0 − 16.0 = 3.0 cm'], e: 'The last reading is 3.0 cm more than the law predicts: the spring has gone past its limit of proportionality, so the law no longer holds there.', h: 'Use the first three points to find the stretch per newton.' },
    uz: { p: 'Prujina quyidagilarni beradi: 2 N → 4.0 cm, 4 N → 8.0 cm, 6 N → 12.0 cm va 8 N → 19.0 cm. 8 N dagi oʻlchash Guk qonuni bashorat qilganidan necha santimetrga farq qiladi?', s: ['Birinchi uchta oʻlchashdan: x / F = 2.0 cm/N', '8 N uchun bashorat: 2.0 × 8 = 16.0 cm', 'Farq: 19.0 − 16.0 = 3.0 cm'], e: 'Oxirgi oʻlchash qonun bashorat qilganidan 3.0 cm koʻp: prujina proporsionallik chegarasidan oʻtib ketgan, demak u yerda qonun endi bajarilmaydi.', h: 'Bir nyutonga toʻgʻri keladigan choʻzilishni topish uchun birinchi uchta nuqtadan foydalaning.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student argues about a pendulum. Which line goes further than the evidence?', lines: ['Hypothesis: the period does not depend on the mass of the bob', 'Test: 50 g, 100 g and 200 g bobs on the same 1.0 m string', 'Periods: 2.01 s, 2.00 s, 2.01 s — equal within ±0.02 s', 'So every pendulum has a period of exactly 2.00 s'], e: 'The test shows the period does not depend on mass for a 1.0 m pendulum. It cannot show that every pendulum has the same period — a longer string gives a longer period.', h: 'Which quantity was kept the same in every trial?' },
    uz: { p: 'Oʻquvchi mayatnik haqida mulohaza yuritadi. Qaysi qator dalildan ortiqcha xulosa chiqaradi?', lines: ['Gipoteza: davr yukning massasiga bogʻliq emas', 'Sinov: bir xil 1.0 m ipda 50 g, 100 g va 200 g yuklar', 'Davrlar: 2.01 s, 2.00 s, 2.01 s — ±0.02 s doirasida teng', 'Demak har bir mayatnikning davri aynan 2.00 s'], e: 'Sinov 1.0 m mayatnik uchun davr massaga bogʻliq emasligini koʻrsatadi. U barcha mayatniklarning davri bir xil ekanini koʻrsata olmaydi — uzunroq ip uzunroq davr beradi.', h: 'Har bir sinovda qaysi kattalik bir xil saqlangan?' },
  },
  {
    t: 'fill', a: 5, u: 'N', d: 2,
    en: { p: 'Complete the sentence.', sen: 'By Hooke’s law, a spring with k = 50 N/m stretched by 0.10 m pulls back with a force of ___ N.', e: 'F = k x = 50 N/m × 0.10 m = 5 N.', h: 'Multiply k by x.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Guk qonuniga koʻra, 0.10 m ga choʻzilgan k = 50 N/m prujina ___ N kuch bilan orqaga tortadi.', e: 'F = k x = 50 N/m × 0.10 m = 5 N.', h: 'k ni x ga koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do scientists publish their methods in full detail?', o: ['So that others can repeat the experiment and check the result', 'To make their papers longer', 'Because results must be kept secret', 'To prove that they worked hard'], e: 'A result that nobody can repeat cannot be checked. Detailed methods let other laboratories test the same claim independently.', h: 'What do other scientists need in order to repeat the work?' },
    uz: { p: 'Nima uchun olimlar oʻz usullarini toʻliq tafsilotlari bilan chop etadi?', o: ['Boshqalar tajribani takrorlab, natijani tekshira olishi uchun', 'Maqolalarini uzunroq qilish uchun', 'Chunki natijalar sir saqlanishi kerak', 'Koʻp ishlaganlarini isbotlash uchun'], e: 'Hech kim takrorlay olmaydigan natijani tekshirib boʻlmaydi. Batafsil usullar boshqa laboratoriyalarga xuddi shu daʼvoni mustaqil tekshirish imkonini beradi.', h: 'Ishni takrorlash uchun boshqa olimlarga nima kerak?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If another laboratory repeats an experiment carefully and gets a clearly different result, the original result is called into question.', e: 'True. Science relies on results that can be reproduced. A careful failed repeat means someone must look for the cause — in either experiment.', h: 'What is the point of repeating an experiment?' },
    uz: { p: 'Agar boshqa laboratoriya tajribani ehtiyotkorlik bilan takrorlab, aniq boshqacha natija olsa, dastlabki natija shubha ostiga qoladi.', e: 'Toʻgʻri. Ilm takrorlanadigan natijalarga tayanadi. Ehtiyotkorlik bilan qilingan muvaffaqiyatsiz takror kimdir sababni izlashi kerakligini bildiradi — ikkala tajribaning istalganida.', h: 'Tajribani takrorlashdan maqsad nima?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A theory explains many results, but one new experiment disagrees with it. What do scientists do first?', o: ['Check the new experiment carefully and try to repeat it', 'Throw the theory away immediately', 'Ignore the new result for ever', 'Adjust the measurement until it agrees'], e: 'Most surprising results turn out to be mistakes, but some are real. Repeating the experiment tells which; only a confirmed disagreement changes the theory.', h: 'Before changing a well-tested theory, what would you want to be sure of?' },
    uz: { p: 'Nazariya koʻp natijalarni tushuntiradi, lekin bitta yangi tajriba unga zid keladi. Olimlar birinchi navbatda nima qiladi?', o: ['Yangi tajribani diqqat bilan tekshiradi va uni takrorlashga harakat qiladi', 'Nazariyani darhol tashlab yuboradi', 'Yangi natijani abadiy eʼtiborsiz qoldiradi', 'Oʻlchashni mos kelguncha toʻgʻrilaydi'], e: 'Koʻp kutilmagan natijalar xato boʻlib chiqadi, lekin baʼzilari haqiqiy. Tajribani takrorlash qaysi ekanini koʻrsatadi; faqat tasdiqlangan zidlik nazariyani oʻzgartiradi.', h: 'Yaxshi sinalgan nazariyani oʻzgartirishdan oldin nimaga ishonch hosil qilishni xohlaysiz?' },
  },
  {
    t: 'match', d: 3,
    en: { p: 'Match each discovery with the change in physics it led to.', pairs: [['Mercury’s orbit', 'Newton’s gravity → general relativity'], ['Particles moving close to the speed of light', 'Newton’s mechanics → special relativity'], ['Light knocking electrons out of metal', 'light only as a wave → light also as photons'], ['Alpha particles bouncing back from gold foil', 'plum-pudding atom → atom with a tiny nucleus']], e: 'Each time, careful measurements that disagreed with an accepted idea led to a better theory — while the old idea stayed useful inside its range.', h: 'Which one is about an orbit, which about speed, which about light, which about atoms?' },
    uz: { p: 'Har bir kashfiyotni u fizikada olib kelgan oʻzgarish bilan moslang.', pairs: [['Merkuriy orbitasi', 'Nyuton gravitatsiyasi → umumiy nisbiylik nazariyasi'], ['Yorugʻlik tezligiga yaqin tezlikda harakatlanuvchi zarralar', 'Nyuton mexanikasi → maxsus nisbiylik nazariyasi'], ['Metalldan elektronlarni urib chiqaradigan yorugʻlik', 'yorugʻlik faqat toʻlqin → yorugʻlik fotonlar ham'], ['Oltin plyonkadan orqaga qaytgan alfa-zarralar', 'pudingsimon atom → mitti yadroli atom']], e: 'Har safar qabul qilingan gʻoyaga zid kelgan ehtiyotkor oʻlchashlar yaxshiroq nazariyaga olib kelgan — eski gʻoya esa oʻz oraligʻida foydali boʻlib qolgan.', h: 'Qaysi biri orbita, qaysi biri tezlik, qaysi biri yorugʻlik, qaysi biri atomlar haqida?' },
  },
  {
    t: 'num', a: 9, u: 'cm', d: 2, practical: true,
    en: { p: 'Practical: you test Hooke’s law and record 1.0 N → 2.5 cm, 2.0 N → 5.0 cm and 3.0 N → 7.5 cm. If the law still holds, what extension should you measure at 3.6 N?', s: ['x / F = 2.5 cm / 1.0 N = 2.5 cm/N for every reading', 'x = 2.5 cm/N × 3.6 N', 'x = 9.0 cm'], e: 'The law predicts 9.0 cm. Making a prediction before you hang the next load is what turns a measurement into a real test of the law.', h: 'The stretch per newton is the same for every reading.' },
    uz: { p: 'Amaliy: Guk qonunini tekshirib, 1.0 N → 2.5 cm, 2.0 N → 5.0 cm va 3.0 N → 7.5 cm ni qayd etasiz. Agar qonun hali ham bajarilsa, 3.6 N da qancha choʻzilishni oʻlchashingiz kerak?', s: ['Har bir oʻlchash uchun x / F = 2.5 cm / 1.0 N = 2.5 cm/N', 'x = 2.5 cm/N × 3.6 N', 'x = 9.0 cm'], e: 'Qonun 9.0 cm ni bashorat qiladi. Keyingi yukni osishdan oldin bashorat qilish oʻlchashni qonunning haqiqiy sinoviga aylantiradi.', h: 'Bir nyutonga toʻgʻri keladigan choʻzilish har bir oʻlchash uchun bir xil.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your Hooke’s law test the last two readings are much larger than the straight line predicts, and the spring stays longer after you remove the loads. What is the best conclusion?', o: ['The spring was stretched past its limit; Hooke’s law holds only for the first, straight part', 'Hooke’s law is false for all springs', 'The ruler changed length during the test', 'Gravity became stronger during the experiment'], e: 'A spring that does not return to its length has been permanently deformed. The law still describes the straight part — you have found the edge of its range.', h: 'What does it mean when the spring does not go back to its original length?' },
    uz: { p: 'Amaliy: Guk qonuni sinovingizda oxirgi ikki oʻlchash toʻgʻri chiziq bashorat qilganidan ancha katta va yuklarni olib tashlaganingizdan keyin prujina uzunroqligicha qoladi. Eng toʻgʻri xulosa qaysi?', o: ['Prujina chegarasidan oʻtib choʻzilgan; Guk qonuni faqat birinchi, toʻgʻri qism uchun bajariladi', 'Guk qonuni barcha prujinalar uchun notoʻgʻri', 'Sinov davomida chizgʻichning uzunligi oʻzgardi', 'Tajriba davomida gravitatsiya kuchliroq boʻldi'], e: 'Uzunligiga qaytmaydigan prujina doimiy deformatsiyaga uchragan. Qonun hali ham toʻgʻri qismni tavsiflaydi — siz uning oraligʻi chegarasini topdingiz.', h: 'Prujina dastlabki uzunligiga qaytmasa, bu nimani bildiradi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which is the strongest evidence for a scientific idea?', o: ['Many experiments by different groups, all agreeing within their uncertainties', 'One experiment by a famous scientist', 'A strong personal opinion', 'The idea being very old'], e: 'Independent agreement is what makes evidence strong. Fame, opinion and age are not evidence.', h: 'Which option has nothing to do with who said it?' },
    uz: { p: 'Ilmiy gʻoya uchun eng kuchli dalil qaysi?', o: ['Turli guruhlarning koʻplab tajribalari, hammasi oʻz noaniqliklari doirasida mos keladi', 'Mashhur olimning bitta tajribasi', 'Kuchli shaxsiy fikr', 'Gʻoyaning juda eski ekani'], e: 'Mustaqil moslik dalilni kuchli qiladi. Shuhrat, fikr va yosh dalil emas.', h: 'Qaysi variant kim aytganiga bogʻliq emas?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A law of physics is decided by a vote among scientists.', e: 'Laws are accepted because measurements keep agreeing with them, not because people vote. Nature has the final say.', h: 'Who has the final say in science?' },
    uz: { p: 'Fizika qonuni olimlar orasidagi ovoz berish orqali hal qilinadi.', e: 'Qonunlar odamlar ovoz bergani uchun emas, balki oʻlchashlar ularga doim mos kelgani uchun qabul qilinadi. Soʻnggi soʻz tabiatniki.', h: 'Ilmda soʻnggi soʻz kimniki?' },
  },
  {
    t: 'num', a: 3, u: 'm/s²', d: 2,
    en: { p: 'Use Newton’s second law, F = m a, to predict: a 2.0 kg trolley is pulled by a resultant force of 6.0 N. What acceleration should you measure?', s: ['a = F / m', 'a = 6.0 / 2.0', 'a = 3.0 m/s²'], e: 'A law lets you predict before you measure: 3.0 m/s². If a careful measurement gives about 3.0 m/s², the law has passed one more test.', h: 'Rearrange F = m a for a.' },
    uz: { p: 'Nyutonning ikkinchi qonuni F = m a dan foydalanib bashorat qiling: 2.0 kg aravachani 6.0 N teng taʼsir etuvchi kuch tortadi. Qanday tezlanishni oʻlchashingiz kerak?', s: ['a = F / m', 'a = 6.0 / 2.0', 'a = 3.0 m/s²'], e: 'Qonun oʻlchashdan oldin bashorat qilish imkonini beradi: 3.0 m/s². Agar ehtiyotkor oʻlchash taxminan 3.0 m/s² bersa, qonun yana bitta sinovdan oʻtgan boʻladi.', h: 'F = m a dan a ni toping.' },
  },
]);

export const fLaws: Lesson = {
  id: 'f-laws',
  title: 'Laws, Theories and Evidence',
  tagline: 'What a law describes, what a theory explains',
  level: 1,
  hook: 'People sometimes say gravity is “just a theory”. Yet engineers trust it to put satellites into orbit to within metres. How can both be true?',
  teaser: 'Next time: the units that let scientists everywhere share their results.',
  concepts: [
    { heading: 'Laws describe', body: 'A **law** states a pattern that nature follows every time, within a certain range, often as an equation. **Hooke’s law** says a spring’s extension is proportional to the load. A law tells you **what** happens — not **why**.' },
    { heading: 'Theories explain', body: 'A **theory** explains **why**, and it is the best-tested explanation we have. The **kinetic theory of gases** explains pressure as molecules hitting the walls. In everyday speech “theory” means a guess; in science it means an idea that has survived many tests.' },
    { heading: 'Evidence', body: 'A scientific idea must be **testable**: it makes predictions that a measurement could show to be wrong. Results count as evidence when they are **repeatable** and **reproduced** by other groups, after the methods have been published and checked (**peer review**).' },
    { heading: 'When evidence disagrees', body: 'Many agreeing results cannot prove a law for every case, but one careful, **repeated** disagreement shows its **limit**. Mercury’s orbit did this to Newton’s gravity, leading to Einstein’s general relativity. Newton’s law is still used — inside its range it is excellent.' },
  ],
  formulas: [
    {
      name: 'Hooke’s law (an example of a law)',
      expr: 'F = k · x',
      vars: [
        { sym: 'F', meaning: 'the load (force) on the spring', unit: 'N' },
        { sym: 'k', meaning: 'the spring constant', unit: 'N/m' },
        { sym: 'x', meaning: 'the extension', unit: 'm' },
      ],
      note: 'A law with a range: it holds only up to the spring’s limit of proportionality.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring step by step. Hooke’s law describes the pattern — until the limit of proportionality, where the law stops holding.' },
  worked: {
    title: 'Testing a law and finding its range',
    steps: ['Hooke’s law claims: extension ∝ load', 'Readings: 2 N → 4.0 cm, 4 N → 8.0 cm, 6 N → 12.0 cm, 8 N → 19.0 cm', 'x / F = 2.0, 2.0, 2.0 and 2.4 cm/N', 'The first three agree: the law holds up to 6 N', 'At 8 N the spring has passed its limit of proportionality: the law has a range'],
  },
  objectives: ['Tell a law (a described pattern) from a theory (a tested explanation) and from an observation or prediction', 'Explain what makes an idea scientific and what counts as strong evidence', 'Explain how a disagreement shows the limit of a law, and why the old law is still used inside its range'],
  realWorld: 'New medicines and new materials are only trusted after independent laboratories repeat the tests — the same rule physicists use for a new law.',
  questions: lawsQs.questions,
  review: ['A law describes a pattern; a theory explains why.', 'In science, a theory is a well-tested explanation, not a guess.', 'Scientific ideas are testable, and evidence must be repeatable and reproduced.', 'A reliable disagreement shows a law’s limit; inside its range the law stays useful.'],
};

export const fLawsUz: LessonPack = {
  c: [
    ['Qonunlar tavsiflaydi', '**Qonun** tabiat maʼlum oraliqda har safar amal qiladigan qonuniyatni, koʻpincha tenglama koʻrinishida, bayon qiladi. **Guk qonuni** prujinaning choʻzilishi yukka proporsional deydi. Qonun **nima** sodir boʻlishini aytadi — **nega** ekanini emas.'],
    ['Nazariyalar tushuntiradi', '**Nazariya** **nega** ekanini tushuntiradi va u bizdagi eng yaxshi sinalgan tushuntirish. **Gazlarning molekulyar-kinetik nazariyasi** bosimni molekulalarning devorlarga urilishi bilan tushuntiradi. Kundalik nutqda “nazariya” taxmin degani; ilmda esa koʻp sinovlardan oʻtgan gʻoya degani.'],
    ['Dalillar', 'Ilmiy gʻoya **tekshiriladigan** boʻlishi kerak: u oʻlchash notoʻgʻri deb koʻrsatishi mumkin boʻlgan bashoratlar beradi. Natijalar **takrorlanadigan** boʻlsa va usullar chop etilib, tekshirilgandan (**ekspert taqrizi**) soʻng boshqa guruhlar tomonidan **qayta olinsa**, dalil hisoblanadi.'],
    ['Dalillar zid kelganda', 'Koʻp mos keluvchi natijalar qonunni har bir holat uchun isbotlay olmaydi, lekin bitta ehtiyotkor, **takrorlangan** zidlik uning **chegarasini** koʻrsatadi. Merkuriy orbitasi Nyuton gravitatsiyasi bilan shunday qildi va Eynshteynning umumiy nisbiylik nazariyasiga olib keldi. Nyuton qonuni hanuz ishlatiladi — oʻz oraligʻida u aʼlo darajada.'],
  ],
  f: [
    { n: 'Guk qonuni (qonunga misol)', v: ['prujinaga taʼsir etuvchi yuk (kuch)', 'prujina bikrligi', 'choʻzilish'], note: 'Oraligʻi bor qonun: u faqat prujinaning proporsionallik chegarasigacha bajariladi.' },
  ],
  cap: 'Prujinaga bosqichma-bosqich yuk osing. Guk qonuni qonuniyatni tavsiflaydi — proporsionallik chegarasigacha, u yerda qonun bajarilmay qoladi.',
  w: { t: 'Qonunni tekshirish va uning oraligʻini topish', s: ['Guk qonuni daʼvosi: choʻzilish ∝ yuk', 'Oʻlchashlar: 2 N → 4.0 cm, 4 N → 8.0 cm, 6 N → 12.0 cm, 8 N → 19.0 cm', 'x / F = 2.0, 2.0, 2.0 va 2.4 cm/N', 'Birinchi uchtasi mos keladi: qonun 6 N gacha bajariladi', '8 N da prujina proporsionallik chegarasidan oʻtgan: qonunning oraligʻi bor'] },
  obj: ['Qonunni (tavsiflangan qonuniyat) nazariyadan (sinalgan tushuntirish), kuzatish va bashoratdan farqlash', 'Gʻoyani nima ilmiy qilishini va kuchli dalil nima ekanini tushuntirish', 'Zidlik qonun chegarasini qanday koʻrsatishini va nega eski qonun oʻz oraligʻida hanuz ishlatilishini tushuntirish'],
  rw: 'Yangi dorilar va yangi materiallarga faqat mustaqil laboratoriyalar sinovlarni takrorlagandan keyin ishoniladi — fiziklar yangi qonun uchun ham aynan shu qoidadan foydalanadi.',
  r: ['Qonun qonuniyatni tavsiflaydi; nazariya nega ekanini tushuntiradi.', 'Ilmda nazariya — taxmin emas, yaxshi sinalgan tushuntirish.', 'Ilmiy gʻoyalar tekshiriladigan boʻladi, dalillar esa takrorlanadigan va qayta olinadigan boʻlishi kerak.', 'Ishonchli zidlik qonun chegarasini koʻrsatadi; oʻz oraligʻida qonun foydali boʻlib qoladi.'],
  hk: 'Baʼzan odamlar gravitatsiya “shunchaki nazariya” deydi. Lekin muhandislar unga sunʼiy yoʻldoshlarni metrlar aniqligida orbitaga chiqarish uchun ishonadi. Ikkalasi qanday qilib toʻgʻri boʻlishi mumkin?',
  tz: 'Keyingi safar: butun dunyodagi olimlarga natijalarini almashish imkonini beradigan birliklar.',
  q: lawsQs.uz,
};

// ───────────────────────────────── Density ─────────────────────────────────

const densityQs = bank('f-density', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is density?', o: ['Mass per unit volume', 'Mass multiplied by volume', 'Volume per unit mass', 'Weight per unit area'], e: 'Density ρ = m / V: how much mass is packed into each cubic metre (or cubic centimetre).', h: 'Its unit is kg/m³.' },
    uz: { p: 'Zichlik nima?', o: ['Birlik hajmga toʻgʻri keladigan massa', 'Massaning hajmga koʻpaytmasi', 'Birlik massaga toʻgʻri keladigan hajm', 'Birlik yuzaga toʻgʻri keladigan ogʻirlik'], e: 'Zichlik ρ = m / V: har bir kub metrga (yoki kub santimetrga) qancha massa joylashgani.', h: 'Uning birligi kg/m³.' },
  },
  {
    t: 'num', a: 3000, u: 'kg/m³', d: 1,
    en: { p: 'A block has a mass of 6.0 kg and a volume of 0.0020 m³. What is its density?', s: ['ρ = m / V', 'ρ = 6.0 / 0.0020', 'ρ = 3000 kg/m³'], e: 'Divide the mass by the volume: 3000 kg/m³, three times the density of water.', h: 'Divide mass by volume.' },
    uz: { p: 'Blokning massasi 6.0 kg, hajmi 0.0020 m³. Uning zichligi qancha?', s: ['ρ = m / V', 'ρ = 6.0 / 0.0020', 'ρ = 3000 kg/m³'], e: 'Massani hajmga boʻling: 3000 kg/m³, suv zichligidan uch baravar koʻp.', h: 'Massani hajmga boʻling.' },
  },
  {
    t: 'num', a: 800, u: 'kg/m³', d: 2,
    en: { p: 'Cooking oil has a density of 0.80 g/cm³. What is this in kg/m³?', s: ['1 g/cm³ = 1000 kg/m³', '0.80 × 1000', '= 800 kg/m³'], e: '1 g in 1 cm³ is 1000 kg in 1 m³ (a cubic metre holds a million cm³, and a million grams is 1000 kg). So 0.80 g/cm³ = 800 kg/m³.', h: 'Multiply g/cm³ by 1000.', m: 'Dividing by 1000 gives 0.0008 kg/m³ — lighter than air, which cannot be right for oil.' },
    uz: { p: 'Oʻsimlik yogʻining zichligi 0.80 g/cm³. Bu necha kg/m³?', s: ['1 g/cm³ = 1000 kg/m³', '0.80 × 1000', '= 800 kg/m³'], e: '1 cm³ dagi 1 g — bu 1 m³ dagi 1000 kg (kub metrga million cm³ sigʻadi, million gramm esa 1000 kg). Demak 0.80 g/cm³ = 800 kg/m³.', h: 'g/cm³ ni 1000 ga koʻpaytiring.', m: '1000 ga boʻlish 0.0008 kg/m³ beradi — havodan yengil, yogʻ uchun bunday boʻlishi mumkin emas.' },
  },
  {
    t: 'num', a: 2.7, u: 'g/cm³', d: 2,
    en: { p: 'An aluminium block measures 2.0 cm × 3.0 cm × 5.0 cm and has a mass of 81 g. What is its density?', s: ['V = 2.0 × 3.0 × 5.0 = 30 cm³', 'ρ = m / V = 81 / 30', 'ρ = 2.7 g/cm³'], e: 'For a regular block, volume = length × width × height. Then ρ = 81 g / 30 cm³ = 2.7 g/cm³, the known value for aluminium.', h: 'Find the volume first.' },
    uz: { p: 'Alyuminiy blokning oʻlchamlari 2.0 cm × 3.0 cm × 5.0 cm, massasi 81 g. Uning zichligi qancha?', s: ['V = 2.0 × 3.0 × 5.0 = 30 cm³', 'ρ = m / V = 81 / 30', 'ρ = 2.7 g/cm³'], e: 'Toʻgʻri shakldagi blok uchun hajm = uzunlik × eni × balandligi. Soʻng ρ = 81 g / 30 cm³ = 2.7 g/cm³ — alyuminiy uchun maʼlum qiymat.', h: 'Avval hajmni toping.' },
  },
  {
    t: 'num', a: 2.4, u: 'g/cm³', d: 2,
    en: { p: 'A 30 g stone is lowered into a measuring cylinder. The water level rises from 50.0 mL to 62.5 mL. What is the density of the stone?', s: ['V = 62.5 − 50.0 = 12.5 mL = 12.5 cm³', 'ρ = m / V = 30 / 12.5', 'ρ = 2.4 g/cm³'], e: 'The stone pushes aside its own volume of water: 12.5 cm³. So ρ = 30 g / 12.5 cm³ = 2.4 g/cm³.', h: '1 mL = 1 cm³. The rise in level is the stone’s volume.' },
    uz: { p: '30 g lik tosh oʻlchov silindriga tushiriladi. Suv sathi 50.0 mL dan 62.5 mL ga koʻtariladi. Toshning zichligi qancha?', s: ['V = 62.5 − 50.0 = 12.5 mL = 12.5 cm³', 'ρ = m / V = 30 / 12.5', 'ρ = 2.4 g/cm³'], e: 'Tosh oʻz hajmicha suvni siqib chiqaradi: 12.5 cm³. Demak ρ = 30 g / 12.5 cm³ = 2.4 g/cm³.', h: '1 mL = 1 cm³. Sathning koʻtarilishi — toshning hajmi.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A large piece of iron has a greater density than a small piece of iron.', e: 'Density is a property of the material. A large piece has more mass AND more volume in the same ratio, so the density is the same.', h: 'If you double the volume, what happens to the mass?' },
    uz: { p: 'Katta temir boʻlagining zichligi kichik temir boʻlaginikidan katta.', e: 'Zichlik — materialning xossasi. Katta boʻlakning massasi HAM, hajmi HAM bir xil nisbatda koʻproq, shuning uchun zichlik bir xil.', h: 'Hajmni ikki baravar oshirsangiz, massa bilan nima boʻladi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Water has a density of 1000 kg/m³. Which of these floats in water?', o: ['Ice, 920 kg/m³', 'Aluminium, 2700 kg/m³', 'Iron, 7900 kg/m³', 'Glass, 2500 kg/m³'], e: 'A solid object floats when it is less dense than the liquid. Only ice, at 920 kg/m³, is less dense than water.', h: 'Which one is less dense than 1000 kg/m³?' },
    uz: { p: 'Suvning zichligi 1000 kg/m³. Bulardan qaysi biri suvda suzadi?', o: ['Muz, 920 kg/m³', 'Alyuminiy, 2700 kg/m³', 'Temir, 7900 kg/m³', 'Shisha, 2500 kg/m³'], e: 'Qattiq jism suyuqlikdan kamroq zich boʻlsa, suzadi. Faqat 920 kg/m³ li muz suvdan kamroq zich.', h: 'Qaysi biri 1000 kg/m³ dan kamroq zich?' },
  },
  {
    t: 'num', a: 500, u: 'kg', d: 2,
    en: { p: 'What is the mass of 0.50 m³ of water (density 1000 kg/m³)?', s: ['m = ρ V', 'm = 1000 × 0.50', 'm = 500 kg'], e: 'Rearranging ρ = m / V gives m = ρ V = 500 kg — half a tonne of water in half a cubic metre.', h: 'Multiply density by volume.' },
    uz: { p: '0.50 m³ suvning (zichligi 1000 kg/m³) massasi qancha?', s: ['m = ρ V', 'm = 1000 × 0.50', 'm = 500 kg'], e: 'ρ = m / V ni almashtirsak m = ρ V = 500 kg chiqadi — yarim kub metrda yarim tonna suv.', h: 'Zichlikni hajmga koʻpaytiring.' },
  },
  {
    t: 'num', a: 51.8, u: 'cm³', d: 3, tol: 0.02,
    en: { p: 'Gold has a density of 19 300 kg/m³. What volume, in cm³, does 1.00 kg of gold take up?', s: ['V = m / ρ = 1.00 / 19 300 = 5.18 × 10⁻⁵ m³', '1 m³ = 1 000 000 cm³', 'V = 5.18 × 10⁻⁵ × 1 000 000 = 51.8 cm³'], e: 'A kilogram of gold fits in about 52 cm³ — a little bigger than a matchbox.', h: 'Find V in m³, then multiply by a million.' },
    uz: { p: 'Oltinning zichligi 19 300 kg/m³. 1.00 kg oltin necha cm³ hajmni egallaydi?', s: ['V = m / ρ = 1.00 / 19 300 = 5.18 × 10⁻⁵ m³', '1 m³ = 1 000 000 cm³', 'V = 5.18 × 10⁻⁵ × 1 000 000 = 51.8 cm³'], e: 'Bir kilogramm oltin taxminan 52 cm³ ga sigʻadi — gugurt qutisidan biroz kattaroq.', h: 'Avval V ni m³ da toping, soʻng millionga koʻpaytiring.' },
  },
  {
    t: 'fill', a: 1, u: 'cm³', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A volume of 1 mL is the same as ___ cm³.', e: 'One millilitre is exactly one cubic centimetre, which is why measuring cylinders marked in mL measure volumes in cm³.', h: 'A litre is 1000 cm³.' },
    uz: { p: 'Gapni toʻldiring.', sen: '1 mL hajm ___ cm³ bilan bir xil.', e: 'Bir millilitr aynan bir kub santimetr, shuning uchun mL da belgilangan oʻlchov silindrlari hajmni cm³ da oʻlchaydi.', h: 'Bir litr — 1000 cm³.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each material with its approximate density.', pairs: [['Air', '1.2 kg/m³'], ['Water', '1000 kg/m³'], ['Aluminium', '2700 kg/m³'], ['Lead', '11 300 kg/m³']], e: 'Gases are about a thousand times less dense than liquids and solids, because their molecules are far apart.', h: 'Start with water at 1000 kg/m³; air is far less dense, lead far more.' },
    uz: { p: 'Har bir materialni uning taxminiy zichligi bilan moslang.', pairs: [['Havo', '1.2 kg/m³'], ['Suv', '1000 kg/m³'], ['Alyuminiy', '2700 kg/m³'], ['Qoʻrgʻoshin', '11 300 kg/m³']], e: 'Gazlar suyuqlik va qattiq jismlardan taxminan ming baravar kamroq zich, chunki ularning molekulalari bir-biridan uzoqda.', h: '1000 kg/m³ li suvdan boshlang; havo ancha kam zich, qoʻrgʻoshin ancha koʻp.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the density of an irregular stone in order.', items: ['Measure the mass of the dry stone on a balance', 'Part-fill a measuring cylinder with water and read the level', 'Lower the stone in gently on a thread until it is completely under water', 'Read the new water level', 'Subtract the levels to get the volume, then divide the mass by the volume'], e: 'Weighing first keeps the stone dry, so the balance does not also weigh water.', h: 'Why weigh the stone before it gets wet?' },
    uz: { p: 'Notoʻgʻri shakldagi tosh zichligini topish bosqichlarini tartiblang.', items: ['Quruq toshning massasini tarozida oʻlchash', 'Oʻlchov silindriga biroz suv quyib, sathni oʻqish', 'Toshni ipda ehtiyotkorlik bilan, toʻliq suv ostiga kirguncha tushirish', 'Suvning yangi sathini oʻqish', 'Hajmni olish uchun sathlarni ayirish, soʻng massani hajmga boʻlish'], e: 'Avval tortish toshni quruq saqlaydi, shuning uchun tarozi suvni ham tortmaydi.', h: 'Nima uchun toshni hoʻl boʻlishidan oldin tortish kerak?' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the density of a block. Which line is wrong?', lines: ['Mass of the block: 540 g = 0.540 kg', 'Volume: 10 cm × 5.0 cm × 4.0 cm = 200 cm³', '200 cm³ = 0.02 m³', 'ρ = 0.540 / 0.02 = 27 kg/m³'], e: '1 m³ = 1 000 000 cm³, so 200 cm³ = 0.0002 m³. Then ρ = 0.540 / 0.0002 = 2700 kg/m³ — aluminium, not something lighter than water.', h: 'How many cm³ are in 1 m³?' },
    uz: { p: 'Oʻquvchi blok zichligini topadi. Qaysi qator notoʻgʻri?', lines: ['Blokning massasi: 540 g = 0.540 kg', 'Hajm: 10 cm × 5.0 cm × 4.0 cm = 200 cm³', '200 cm³ = 0.02 m³', 'ρ = 0.540 / 0.02 = 27 kg/m³'], e: '1 m³ = 1 000 000 cm³, demak 200 cm³ = 0.0002 m³. Unda ρ = 0.540 / 0.0002 = 2700 kg/m³ — bu alyuminiy, suvdan yengil narsa emas.', h: '1 m³ da necha cm³ bor?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a steel ship float when a steel nail sinks?', o: ['The hull encloses a lot of air, so the ship’s average density (steel plus air) is less than water’s', 'Ships are made of a special light steel', 'Water only pushes up on large objects', 'The engines hold the ship up'], e: 'What matters is the average density of everything inside the hull’s outline. Steel plus a lot of air averages less than 1000 kg/m³; a solid nail is 7900 kg/m³.', h: 'What fills most of the inside of a ship?' },
    uz: { p: 'Nima uchun poʻlat nayza choʻkadi-yu, poʻlat kema suzadi?', o: ['Korpus ichida koʻp havo bor, shuning uchun kemaning oʻrtacha zichligi (poʻlat va havo) suvnikidan kam', 'Kemalar maxsus yengil poʻlatdan yasaladi', 'Suv faqat katta jismlarni yuqoriga itaradi', 'Dvigatellar kemani ushlab turadi'], e: 'Korpus chegarasi ichidagi hamma narsaning oʻrtacha zichligi muhim. Poʻlat va koʻp havoning oʻrtachasi 1000 kg/m³ dan kam; yaxlit mix esa 7900 kg/m³.', h: 'Kemaning ichini asosan nima toʻldiradi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Oil floats on water because oil is less dense than water.', e: 'True. Liquids that do not mix settle in layers with the least dense on top: oil at about 900 kg/m³ sits on water at 1000 kg/m³.', h: 'Which liquid is less dense?' },
    uz: { p: 'Yogʻ suvda suzadi, chunki yogʻ suvdan kamroq zich.', e: 'Toʻgʻri. Aralashmaydigan suyuqliklar qatlam-qatlam joylashadi, eng kam zichi yuqorida: taxminan 900 kg/m³ li yogʻ 1000 kg/m³ li suv ustida turadi.', h: 'Qaysi suyuqlik kamroq zich?' },
  },
  {
    t: 'num', a: 14000, u: 'kg/m³', d: 3, tol: 0.02,
    en: { p: 'A “gold” crown has a mass of 0.700 kg and displaces 50.0 cm³ of water. What is its density in kg/m³?', s: ['V = 50.0 cm³ = 50.0 × 10⁻⁶ m³ = 5.00 × 10⁻⁵ m³', 'ρ = m / V = 0.700 / 5.00 × 10⁻⁵', 'ρ = 14 000 kg/m³'], e: 'The crown’s density is 14 000 kg/m³ — well below gold’s 19 300 kg/m³. This is the test Archimedes is said to have used.', h: 'Change cm³ to m³ by multiplying by 10⁻⁶.' },
    uz: { p: '“Oltin” tojning massasi 0.700 kg va u 50.0 cm³ suvni siqib chiqaradi. Uning zichligi necha kg/m³?', s: ['V = 50.0 cm³ = 50.0 × 10⁻⁶ m³ = 5.00 × 10⁻⁵ m³', 'ρ = m / V = 0.700 / 5.00 × 10⁻⁵', 'ρ = 14 000 kg/m³'], e: 'Tojning zichligi 14 000 kg/m³ — oltinning 19 300 kg/m³ idan ancha kam. Rivoyatlarga koʻra Arximed aynan shu sinovdan foydalangan.', h: 'cm³ ni m³ ga oʻtkazish uchun 10⁻⁶ ga koʻpaytiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'That crown has a density of 14 000 kg/m³, while gold is 19 300 kg/m³. What can you conclude?', o: ['It cannot be solid pure gold: it is mixed with a less dense metal, or it is hollow', 'It is solid pure gold', 'It is denser than gold', 'Density cannot tell you anything about it'], e: 'Solid pure gold would have to be 19 300 kg/m³. A lower density means silver or copper has been mixed in, or there is a hidden space inside.', h: 'What would the density be if it were solid gold?' },
    uz: { p: 'Oʻsha tojning zichligi 14 000 kg/m³, oltinniki esa 19 300 kg/m³. Qanday xulosa qilish mumkin?', o: ['U yaxlit sof oltin boʻla olmaydi: unga kamroq zich metall aralashtirilgan yoki u ichi kovak', 'U yaxlit sof oltin', 'U oltindan zichroq', 'Zichlik u haqida hech narsa ayta olmaydi'], e: 'Yaxlit sof oltinning zichligi 19 300 kg/m³ boʻlishi kerak edi. Kamroq zichlik kumush yoki mis aralashtirilganini yoki ichida yashirin boʻshliq borligini bildiradi.', h: 'Agar u yaxlit oltin boʻlganida, zichlik qancha boʻlardi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which instrument measures the volume of a liquid?', o: ['Measuring cylinder', 'Balance', 'Vernier caliper', 'Stopwatch'], e: 'A measuring cylinder is marked in mL (cm³). A balance measures mass, a caliper small lengths and a stopwatch time.', h: 'It is a tall glass or plastic tube with a scale.' },
    uz: { p: 'Qaysi asbob suyuqlik hajmini oʻlchaydi?', o: ['Oʻlchov silindri', 'Tarozi', 'Shtangensirkul', 'Sekundomer'], e: 'Oʻlchov silindri mL (cm³) da belgilangan. Tarozi massani, shtangensirkul kichik uzunliklarni, sekundomer esa vaqtni oʻlchaydi.', h: 'Bu shkalali baland shisha yoki plastik naycha.' },
  },
  {
    t: 'num', a: 63.2, u: 'g', d: 2, tol: 0.02,
    en: { p: 'An iron cube has sides of 2.0 cm. Iron has a density of 7.9 g/cm³. What is the cube’s mass?', s: ['V = 2.0 × 2.0 × 2.0 = 8.0 cm³', 'm = ρ V = 7.9 × 8.0', 'm = 63.2 g'], e: 'Doubling the side of a cube multiplies its volume — and so its mass — by eight.', h: 'Find the volume of the cube, then use m = ρ V.' },
    uz: { p: 'Temir kubning qirralari 2.0 cm. Temirning zichligi 7.9 g/cm³. Kubning massasi qancha?', s: ['V = 2.0 × 2.0 × 2.0 = 8.0 cm³', 'm = ρ V = 7.9 × 8.0', 'm = 63.2 g'], e: 'Kub qirrasini ikki baravar oshirish uning hajmini — demak massasini ham — sakkiz baravar oshiradi.', h: 'Kub hajmini toping, soʻng m = ρ V dan foydalaning.' },
  },
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'If you cut a floating wooden block in half, each half will sink.', e: 'Each half is still wood, with the same density as before, so each half still floats. Floating depends on density, not size.', h: 'Does cutting the block change what it is made of?' },
    uz: { p: 'Suzib yurgan yogʻoch blokni ikkiga kessangiz, har bir yarmi choʻkadi.', e: 'Har bir yarmi hanuz yogʻoch, zichligi avvalgidek, shuning uchun har bir yarmi ham suzadi. Suzish oʻlchamga emas, zichlikka bogʻliq.', h: 'Blokni kesish uning nimadan yasalganini oʻzgartiradimi?' },
  },
  {
    t: 'num', a: 1.15, u: 'g/cm³', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: an empty measuring cylinder has a mass of 120.0 g on the balance. You pour in 50.0 mL of salt water and the balance now reads 177.5 g. What is the density of the salt water?', s: ['m = 177.5 − 120.0 = 57.5 g', 'V = 50.0 mL = 50.0 cm³', 'ρ = m / V = 57.5 / 50.0 = 1.15 g/cm³'], e: 'Subtracting the empty cylinder gives the mass of the liquid alone. Salt water is denser than pure water (1.00 g/cm³), which is why it is easier to float in the sea.', h: 'Take away the mass of the empty cylinder first.' },
    uz: { p: 'Amaliy: tarozida boʻsh oʻlchov silindrining massasi 120.0 g. Unga 50.0 mL shoʻr suv quyasiz va tarozi endi 177.5 g koʻrsatadi. Shoʻr suvning zichligi qancha?', s: ['m = 177.5 − 120.0 = 57.5 g', 'V = 50.0 mL = 50.0 cm³', 'ρ = m / V = 57.5 / 50.0 = 1.15 g/cm³'], e: 'Boʻsh silindr massasini ayirish faqat suyuqlik massasini beradi. Shoʻr suv toza suvdan (1.00 g/cm³) zichroq, shuning uchun dengizda suzish osonroq.', h: 'Avval boʻsh silindr massasini ayiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: when you lower a stone into the measuring cylinder, an air bubble stays trapped underneath it. How does this affect the density you calculate?', o: ['It comes out too small, because the bubble adds to the volume reading', 'It comes out too large, because the bubble adds mass', 'It has no effect at all', 'The mass reading becomes zero'], e: 'The bubble raises the water level as if it were part of the stone, so the volume is too large and ρ = m / V is too small. Tap the cylinder to free bubbles before reading.', h: 'Which reading does the bubble change: the mass or the volume?' },
    uz: { p: 'Amaliy: toshni oʻlchov silindriga tushirganingizda, uning ostida havo pufakchasi qolib ketadi. Bu siz hisoblagan zichlikka qanday taʼsir qiladi?', o: ['U juda kichik chiqadi, chunki pufakcha hajm oʻlchoviga qoʻshiladi', 'U juda katta chiqadi, chunki pufakcha massa qoʻshadi', 'Hech qanday taʼsir qilmaydi', 'Massa oʻlchovi nolga aylanadi'], e: 'Pufakcha suv sathini xuddi toshning bir qismidek koʻtaradi, shuning uchun hajm juda katta, ρ = m / V esa juda kichik chiqadi. Oʻqishdan oldin pufakchalarni chiqarish uchun silindrni sekin taqillating.', h: 'Pufakcha qaysi oʻlchovni oʻzgartiradi: massanimi yoki hajmnimi?' },
  },
  {
    t: 'num', a: 288, u: 'kg', d: 3, tol: 0.02,
    en: { p: 'Air has a density of about 1.2 kg/m³. What is the mass of the air in a classroom 10 m long, 8.0 m wide and 3.0 m high?', s: ['V = 10 × 8.0 × 3.0 = 240 m³', 'm = ρ V = 1.2 × 240', 'm = 288 kg'], e: 'Nearly 300 kg — the air in a classroom weighs about as much as four adults. Low density does not mean no mass.', h: 'Find the room’s volume, then multiply by the density of air.' },
    uz: { p: 'Havoning zichligi taxminan 1.2 kg/m³. Uzunligi 10 m, eni 8.0 m va balandligi 3.0 m boʻlgan sinfxonadagi havoning massasi qancha?', s: ['V = 10 × 8.0 × 3.0 = 240 m³', 'm = ρ V = 1.2 × 240', 'm = 288 kg'], e: 'Deyarli 300 kg — sinfxonadagi havo taxminan toʻrtta katta odamcha keladi. Zichlik kichikligi massa yoʻq degani emas.', h: 'Xona hajmini toping, soʻng havo zichligiga koʻpaytiring.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The density of a substance can change with temperature: most liquids expand when heated, so their density falls.', e: 'True. The same mass takes up more volume when hot, so ρ = m / V is smaller. Warm water rises above cold water for this reason.', h: 'What happens to the volume of a liquid when it is heated?' },
    uz: { p: 'Modda zichligi temperatura bilan oʻzgarishi mumkin: koʻpchilik suyuqliklar qizdirilganda kengayadi, shuning uchun ularning zichligi kamayadi.', e: 'Toʻgʻri. Bir xil massa issiq holatda koʻproq hajm egallaydi, shuning uchun ρ = m / V kichikroq. Shu sababli iliq suv sovuq suv ustiga koʻtariladi.', h: 'Suyuqlik qizdirilganda uning hajmi bilan nima boʻladi?' },
  },
  {
    t: 'fill', a: 4800, u: 'kg', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A 2.0 m³ block of concrete with a density of 2400 kg/m³ has a mass of ___ kg.', e: 'm = ρ V = 2400 × 2.0 = 4800 kg, nearly five tonnes.', h: 'Multiply density by volume.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Zichligi 2400 kg/m³ boʻlgan 2.0 m³ beton blokning massasi ___ kg.', e: 'm = ρ V = 2400 × 2.0 = 4800 kg, deyarli besh tonna.', h: 'Zichlikni hajmga koʻpaytiring.' },
  },
]);

export const fDensity: Lesson = {
  id: 'f-density',
  title: 'Density',
  tagline: 'How much mass is packed into each cubic metre',
  level: 2,
  hook: 'A huge steel ship floats, yet a small steel nail sinks straight to the bottom. What decides which one floats?',
  teaser: 'Next time: how many digits of an answer actually mean something.',
  concepts: [
    { heading: 'Mass per volume', body: '**Density** is mass per unit volume: **ρ = m / V**, measured in **kg/m³** (or g/cm³; **1 g/cm³ = 1000 kg/m³**). Water is **1000 kg/m³**, aluminium 2700 kg/m³, air only about 1.2 kg/m³. Density belongs to the **material**: a big piece of iron and a small one have the same density.' },
    { heading: 'Measuring a regular solid', body: 'Weigh the object on a **balance** to get m. For a block, measure its length, width and height and multiply them to get **V**. Then divide. Keep units together: grams with cm³ gives g/cm³, kilograms with m³ gives kg/m³.' },
    { heading: 'Irregular objects: displacement', body: 'An object under water pushes aside its **own volume** of water. Read a **measuring cylinder** before and after lowering the object in; the rise is its volume (**1 mL = 1 cm³**). For large objects, a **displacement (eureka) can** catches the overflow.' },
    { heading: 'Floating and sinking', body: 'An object **floats** in a liquid if its average density is **less** than the liquid’s and sinks if it is more. Ice (920 kg/m³) floats on water. A steel ship floats because its hull holds so much air that its **average density** is below 1000 kg/m³.' },
  ],
  formulas: [
    {
      name: 'Density',
      expr: 'ρ = m / V',
      vars: [
        { sym: 'ρ', meaning: 'density', unit: 'kg/m³' },
        { sym: 'm', meaning: 'mass', unit: 'kg' },
        { sym: 'V', meaning: 'volume', unit: 'm³' },
      ],
      note: 'The same for any piece of a uniform material at a fixed temperature. 1 g/cm³ = 1000 kg/m³ and 1 mL = 1 cm³.',
    },
  ],
  visual: { kind: 'buoyancy', caption: 'Change the block’s density and the liquid. A block less dense than the liquid floats; a denser one sinks.' },
  worked: {
    title: 'Density of a stone by displacement',
    steps: ['Mass on the balance: m = 54 g', 'Measuring cylinder: 40.0 mL before, 60.0 mL with the stone under water', 'V = 60.0 − 40.0 = 20.0 cm³', 'ρ = m / V = 54 / 20.0 = 2.7 g/cm³', 'In SI units: 2.7 × 1000 = 2700 kg/m³ — about the density of granite'],
  },
  objectives: ['Define density and use ρ = m / V in both directions', 'Measure the density of regular solids, irregular solids and liquids, and convert between g/cm³ and kg/m³', 'Use density to predict floating and sinking'],
  realWorld: 'Engineers check the density of fuel, milk and medicine to spot impurities, and geologists use density to tell one rock from another.',
  questions: densityQs.questions,
  review: ['ρ = m / V, in kg/m³; water is 1000 kg/m³.', '1 g/cm³ = 1000 kg/m³ and 1 mL = 1 cm³.', 'Displacement measures the volume of an irregular object.', 'Less dense than the liquid floats; denser sinks — using the average density.'],
};

export const fDensityUz: LessonPack = {
  c: [
    ['Birlik hajmdagi massa', '**Zichlik** — birlik hajmga toʻgʻri keladigan massa: **ρ = m / V**, **kg/m³** da (yoki g/cm³ da; **1 g/cm³ = 1000 kg/m³**) oʻlchanadi. Suv **1000 kg/m³**, alyuminiy 2700 kg/m³, havo esa atigi taxminan 1.2 kg/m³. Zichlik **materialga** tegishli: katta temir boʻlagi va kichigining zichligi bir xil.'],
    ['Toʻgʻri shakldagi jismni oʻlchash', 'm ni olish uchun jismni **tarozida** torting. Blok uchun uning uzunligi, eni va balandligini oʻlchab, **V** ni olish uchun ularni koʻpaytiring. Soʻng boʻling. Birliklarni mos saqlang: gramm va cm³ g/cm³ beradi, kilogramm va m³ esa kg/m³ beradi.'],
    ['Notoʻgʻri shakldagi jismlar: siqib chiqarish', 'Suv ostidagi jism **oʻz hajmicha** suvni siqib chiqaradi. Jismni tushirishdan oldin va keyin **oʻlchov silindrini** oʻqing; koʻtarilish — uning hajmi (**1 mL = 1 cm³**). Katta jismlar uchun **quyilish idishi (evrika idishi)** toshib chiqqan suvni yigʻadi.'],
    ['Suzish va choʻkish', 'Jismning oʻrtacha zichligi suyuqliknikidan **kam** boʻlsa, u suyuqlikda **suzadi**, koʻp boʻlsa choʻkadi. Muz (920 kg/m³) suvda suzadi. Poʻlat kema suzadi, chunki uning korpusida shunchalik koʻp havo borki, **oʻrtacha zichligi** 1000 kg/m³ dan past.'],
  ],
  f: [
    { n: 'Zichlik', v: ['zichlik', 'massa', 'hajm'], note: 'Oʻzgarmas temperaturada bir jinsli materialning har qanday boʻlagi uchun bir xil. 1 g/cm³ = 1000 kg/m³ va 1 mL = 1 cm³.' },
  ],
  cap: 'Blok zichligini va suyuqlikni oʻzgartiring. Suyuqlikdan kamroq zich blok suzadi; zichrogʻi choʻkadi.',
  w: { t: 'Toshning zichligini siqib chiqarish usulida topish', s: ['Tarozidagi massa: m = 54 g', 'Oʻlchov silindri: oldin 40.0 mL, tosh suv ostida boʻlganda 60.0 mL', 'V = 60.0 − 40.0 = 20.0 cm³', 'ρ = m / V = 54 / 20.0 = 2.7 g/cm³', 'SI birliklarida: 2.7 × 1000 = 2700 kg/m³ — taxminan granit zichligi'] },
  obj: ['Zichlikni taʼriflash va ρ = m / V dan ikkala yoʻnalishda foydalanish', 'Toʻgʻri va notoʻgʻri shakldagi qattiq jismlar hamda suyuqliklar zichligini oʻlchash, g/cm³ va kg/m³ orasida oʻtkazish', 'Suzish va choʻkishni bashorat qilish uchun zichlikdan foydalanish'],
  rw: 'Muhandislar aralashmalarni aniqlash uchun yoqilgʻi, sut va dori zichligini tekshiradi, geologlar esa bir jinsni boshqasidan farqlash uchun zichlikdan foydalanadi.',
  r: ['ρ = m / V, kg/m³ da; suv 1000 kg/m³.', '1 g/cm³ = 1000 kg/m³ va 1 mL = 1 cm³.', 'Siqib chiqarish notoʻgʻri shakldagi jism hajmini oʻlchaydi.', 'Suyuqlikdan kam zich boʻlsa suzadi, zichroq boʻlsa choʻkadi — oʻrtacha zichlik boʻyicha.'],
  hk: 'Ulkan poʻlat kema suzadi, lekin kichkina poʻlat mix toʻgʻri tubga choʻkadi. Qaysi biri suzishini nima hal qiladi?',
  tz: 'Keyingi safar: javobdagi nechta raqam haqiqatan maʼnoga ega.',
  q: densityQs.uz,
};

/** Batch 2 of new Foundations lessons, in path order, with the unit each joins. */
export const NEW_FOUNDATIONS_2 = [
  { unitId: 'foundations-u1', lesson: fModels, uz: fModelsUz, title: 'Fizikadagi modellar', tagline: 'Muhim boʻlmagan tafsilotlarni tashlab keting', prediction: { en: 'A stone and a sheet of paper are dropped together. Would a model that ignores the air predict the same fall time for both — and would it be right?', uz: 'Tosh va qogʻoz varagʻi birga tashlab yuboriladi. Havoni eʼtiborga olmaydigan model ikkalasi uchun bir xil tushish vaqtini bashorat qiladimi — va u haqmi?' } },
  { unitId: 'foundations-u1', lesson: fLaws, uz: fLawsUz, title: 'Qonunlar, nazariyalar va dalillar', tagline: 'Qonun nimani tavsiflaydi, nazariya nimani tushuntiradi', prediction: { en: 'A spring stretches 2 cm for every newton. Do you think that rule keeps working however hard you pull?', uz: 'Prujina har bir nyutonga 2 cm choʻziladi. Sizningcha, bu qoida qanchalik qattiq tortmang, ishlayveradimi?' } },
  { unitId: 'foundations-u2', lesson: fDensity, uz: fDensityUz, title: 'Zichlik', tagline: 'Har bir kub metrga qancha massa joylashgan', prediction: { en: 'A big log floats and a small pebble sinks. Is it the size that decides, or something else?', uz: 'Katta xari suzadi, kichkina tosh esa choʻkadi. Buni oʻlcham hal qiladimi yoki boshqa narsami?' } },
];
