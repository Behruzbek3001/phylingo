import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 5 (unit “Superposition and Sound”): the Doppler effect, beats, decibels. */

// ─────────────────────────────── The Doppler Effect ───────────────────────────────

const dopQs = bank('w-doppler', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'An ambulance siren sounds higher-pitched as it approaches and lower as it moves away. What is this called?', o: ['The Doppler effect', 'Resonance', 'Diffraction', 'Total internal reflection'], e: 'The Doppler effect is the change in observed frequency when a source and observer move relative to each other.', h: 'Named after Christian Doppler.' },
    uz: { p: 'Tez yordam sirenasi yaqinlashganda ingichkaroq, uzoqlashganda yoʻgʻonroq eshitiladi. Bu nima deb ataladi?', o: ['Doppler effekti', 'Rezonans', 'Difraksiya', 'Toʻliq ichki qaytish'], e: 'Doppler effekti — manba va kuzatuvchi bir-biriga nisbatan harakatlanganda kuzatilayotgan chastotaning oʻzgarishi.', h: 'Kristian Doppler nomi bilan atalgan.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does an approaching source sound higher?', o: ['Each wave is emitted a little closer to you, so the waves are bunched up: shorter wavelength, higher frequency', 'The source gets louder', 'The speed of sound increases', 'The source vibrates faster when it moves'], e: 'The source chases its own waves, squashing them together in front. More waves reach you each second.', h: 'Bunched-up wavefronts.' },
    uz: { p: 'Nima uchun yaqinlashayotgan manba ingichkaroq eshitiladi?', o: ['Har bir toʻlqin sizga biroz yaqinroqda chiqariladi, shuning uchun toʻlqinlar zichlashadi: qisqaroq toʻlqin uzunligi, yuqoriroq chastota', 'Manba balandroq boʻladi', 'Tovush tezligi ortadi', 'Manba harakatlanganda tezroq tebranadi'], e: 'Manba oʻz toʻlqinlarini quvib boradi va ularni oldinda siqadi. Har soniyada sizga koʻproq toʻlqin yetib keladi.', h: 'Zichlashgan toʻlqin frontlari.' },
  },
  // 3
  {
    t: 'num', a: 531, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'A siren emits 500 Hz and approaches you at 20 m/s. The speed of sound is 340 m/s. What frequency do you hear?', s: ['f′ = f v / (v − v_s)', '= 500 × 340 / (340 − 20) = 170 000 / 320', '≈ 531 Hz'], e: 'The approaching siren sounds about 31 Hz higher than it really is.', h: 'Approaching: subtract in the denominator.' },
    uz: { p: 'Sirena 500 Hz chiqaradi va sizga 20 m/s tezlikda yaqinlashadi. Tovush tezligi 340 m/s. Siz qanday chastotani eshitasiz?', s: ['f′ = f v / (v − v_s)', '= 500 × 340 / (340 − 20) = 170 000 / 320', '≈ 531 Hz'], e: 'Yaqinlashayotgan sirena aslidagidan taxminan 31 Hz yuqoriroq eshitiladi.', h: 'Yaqinlashish: maxrajda ayiring.' },
  },
  // 4
  {
    t: 'num', a: 472, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'The same 500 Hz siren now moves away from you at 20 m/s (v = 340 m/s). What frequency do you hear?', s: ['f′ = f v / (v + v_s)', '= 500 × 340 / (340 + 20) = 170 000 / 360', '≈ 472 Hz'], e: 'Moving away stretches the waves, lowering the frequency. As it passes, you hear a drop of almost 60 Hz.', h: 'Receding: add in the denominator.' },
    uz: { p: 'Oʻsha 500 Hz sirena endi sizdan 20 m/s tezlikda uzoqlashmoqda (v = 340 m/s). Siz qanday chastotani eshitasiz?', s: ['f′ = f v / (v + v_s)', '= 500 × 340 / (340 + 20) = 170 000 / 360', '≈ 472 Hz'], e: 'Uzoqlashish toʻlqinlarni choʻzadi va chastotani pasaytiradi. U oʻtib ketayotganda deyarli 60 Hz ga pasayishni eshitasiz.', h: 'Uzoqlashish: maxrajda qoʻshing.' },
  },
  // 5
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'As a car approaches at a steady speed, the pitch of its horn rises continuously until it reaches you.', e: 'False. At a steady speed the pitch is constant but higher than normal while it approaches; it drops suddenly as the car passes, then stays constant but lower.', h: 'Does the formula depend on distance?' },
    uz: { p: 'Mashina oʻzgarmas tezlikda yaqinlashganda, uning signali ohangi sizga yetguncha uzluksiz koʻtariladi.', e: 'Notoʻgʻri. Oʻzgarmas tezlikda ohang yaqinlashayotganda doimiy, lekin odatdagidan yuqori; mashina oʻtib ketayotganda keskin pasayadi, soʻng doimiy, lekin pastroq boʻlib qoladi.', h: 'Formula masofaga bogʻliqmi?' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What happens to the actual frequency of the siren itself as the ambulance moves?', o: ['Nothing — only the frequency heard by an observer changes', 'It rises', 'It falls', 'It doubles'], e: 'The siren vibrates at the same rate throughout; the driver hears the true pitch. Only observers in front or behind hear a shifted frequency.', h: 'What does the driver hear?' },
    uz: { p: 'Tez yordam mashinasi harakatlanganda sirenaning oʻz haqiqiy chastotasiga nima boʻladi?', o: ['Hech narsa — faqat kuzatuvchi eshitgan chastota oʻzgaradi', 'U ortadi', 'U kamayadi', 'U ikki baravar ortadi'], e: 'Sirena butun vaqt davomida bir xil tezlikda tebranadi; haydovchi haqiqiy ohangni eshitadi. Faqat oldinda yoki orqadagi kuzatuvchilar siljigan chastotani eshitadi.', h: 'Haydovchi nimani eshitadi?' },
  },
  // 7
  {
    t: 'match', d: 2,
    en: { p: 'Match each situation with what is observed.', pairs: [['Source moving towards you', 'higher frequency, shorter wavelength'], ['Source moving away from you', 'lower frequency, longer wavelength'], ['Source moving across your line of sight, at its closest', 'almost no shift'], ['Galaxy moving away from Earth', 'light shifted towards red']], e: 'Only motion along the line between source and observer causes a shift.', h: 'Towards: bunched. Away: stretched.' },
    uz: { p: 'Har bir vaziyatni kuzatiladigan hodisa bilan moslang.', pairs: [['Sizga qarab harakatlanayotgan manba', 'yuqoriroq chastota, qisqaroq toʻlqin uzunligi'], ['Sizdan uzoqlashayotgan manba', 'pastroq chastota, uzunroq toʻlqin uzunligi'], ['Koʻrish chizigʻingiz boʻylab koʻndalang, eng yaqin nuqtada harakatlanayotgan manba', 'deyarli siljish yoʻq'], ['Yerdan uzoqlashayotgan galaktika', 'qizilga siljigan yorugʻlik']], e: 'Faqat manba va kuzatuvchi orasidagi chiziq boʻylab harakat siljishga sabab boʻladi.', h: 'Yaqinlashish: zichlashgan. Uzoqlashish: choʻzilgan.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Light from a distant galaxy is shifted towards longer wavelengths (red-shifted). What does this tell astronomers?', o: ['The galaxy is moving away from us', 'The galaxy is moving towards us', 'The galaxy is very hot', 'The galaxy is made of red stars'], e: 'Red-shift is the Doppler effect for light. Edwin Hubble found that almost all distant galaxies are red-shifted — evidence that the universe is expanding.', h: 'Stretched waves.' },
    uz: { p: 'Uzoq galaktikadan kelgan yorugʻlik uzunroq toʻlqin uzunliklariga siljigan (qizil siljish). Bu astronomlarga nimani aytadi?', o: ['Galaktika bizdan uzoqlashmoqda', 'Galaktika bizga yaqinlashmoqda', 'Galaktika juda issiq', 'Galaktika qizil yulduzlardan iborat'], e: 'Qizil siljish — yorugʻlik uchun Doppler effekti. Edvin Habbl deyarli barcha uzoq galaktikalar qizilga siljiganini aniqladi — bu Olam kengayayotganining dalili.', h: 'Choʻzilgan toʻlqinlar.' },
  },
  // 9
  {
    t: 'num', a: 3000000, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A hydrogen line normally at 656 nm is observed at 662.56 nm in a galaxy’s light. Using v = c Δλ / λ with c = 3.0 × 10⁸ m/s, how fast is the galaxy receding?', s: ['Δλ = 662.56 − 656 = 6.56 nm', 'v = c Δλ / λ = 3.0 × 10⁸ × 6.56 / 656', '= 3.0 × 10⁶ m/s'], e: 'A 1% shift in wavelength means the galaxy recedes at 1% of the speed of light: 3000 km every second.', h: 'Find the fractional shift first.' },
    uz: { p: 'Odatda 656 nm da boʻladigan vodorod chizigʻi galaktika yorugʻligida 662.56 nm da kuzatiladi. v = c Δλ / λ va c = 3.0 × 10⁸ m/s dan foydalanib, galaktika qanchalik tez uzoqlashmoqda?', s: ['Δλ = 662.56 − 656 = 6.56 nm', 'v = c Δλ / λ = 3.0 × 10⁸ × 6.56 / 656', '= 3.0 × 10⁶ m/s'], e: 'Toʻlqin uzunligidagi 1% siljish galaktika yorugʻlik tezligining 1% ida uzoqlashayotganini bildiradi: har soniyada 3000 km.', h: 'Avval nisbiy siljishni toping.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a police radar gun measure a car’s speed?', o: ['It sends microwaves at the car and measures the Doppler shift of the reflected waves', 'It times how long the car takes between two lines', 'It measures how loud the engine is', 'It photographs the number plate'], e: 'A moving car shifts the frequency of the reflected microwaves; the size of the shift gives its speed.', h: 'Reflected waves are shifted.' },
    uz: { p: 'Politsiya radari mashina tezligini qanday oʻlchaydi?', o: ['U mashinaga mikrotoʻlqinlar yuboradi va qaytgan toʻlqinlarning Doppler siljishini oʻlchaydi', 'U mashinaning ikki chiziq orasidagi vaqtini oʻlchaydi', 'U dvigatel ovozi balandligini oʻlchaydi', 'U davlat raqamini suratga oladi'], e: 'Harakatlanayotgan mashina qaytgan mikrotoʻlqinlar chastotasini siljitadi; siljish kattaligi uning tezligini beradi.', h: 'Qaytgan toʻlqinlar siljigan.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student calculates the pitch heard as a 400 Hz horn moves away at 40 m/s (v = 340 m/s). Which line is wrong?', lines: ['The source is moving away, so the pitch heard is lower', 'f′ = f v / (v + v_s)', 'f′ = 400 × 340 / (340 − 40) = 453 Hz', 'This is lower than 400 Hz, as expected'], e: 'For a receding source the denominator is v + v_s: f′ = 400 × 340 / 380 ≈ 358 Hz. The student subtracted, and 453 Hz is not even lower than 400 Hz.', h: 'Check the sign for “moving away”.' },
    uz: { p: 'Oʻquvchi 400 Hz signal 40 m/s tezlikda uzoqlashganda eshitiladigan ohangni hisoblaydi (v = 340 m/s). Qaysi qator notoʻgʻri?', lines: ['Manba uzoqlashmoqda, shuning uchun eshitiladigan ohang pastroq', 'f′ = f v / (v + v_s)', 'f′ = 400 × 340 / (340 − 40) = 453 Hz', 'Bu kutilganidek 400 Hz dan past'], e: 'Uzoqlashayotgan manba uchun maxraj v + v_s: f′ = 400 × 340 / 380 ≈ 358 Hz. Oʻquvchi ayirgan, 453 Hz esa 400 Hz dan past ham emas.', h: '“Uzoqlashish” uchun ishorani tekshiring.' },
  },
  // 12
  {
    t: 'num', a: 358, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'A 400 Hz horn moves away from you at 40 m/s (v = 340 m/s). What frequency do you hear?', s: ['f′ = f v / (v + v_s)', '= 400 × 340 / 380', '≈ 358 Hz'], e: 'The horn sounds 42 Hz lower than its true pitch.', h: 'Receding: add.' },
    uz: { p: '400 Hz signal sizdan 40 m/s tezlikda uzoqlashmoqda (v = 340 m/s). Siz qanday chastotani eshitasiz?', s: ['f′ = f v / (v + v_s)', '= 400 × 340 / 380', '≈ 358 Hz'], e: 'Signal haqiqiy ohangidan 42 Hz pastroq eshitiladi.', h: 'Uzoqlashish: qoʻshing.' },
  },
  // 13
  {
    t: 'fill', a: 1.5, u: '%', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A star’s light is red-shifted by Δλ/λ = 0.015, so it is moving away at ___ % of the speed of light.', e: 'v / c = Δλ / λ = 0.015 = 1.5%.', h: 'v / c = Δλ / λ.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Yulduz yorugʻligi Δλ/λ = 0.015 ga qizilga siljigan, demak u yorugʻlik tezligining ___ % ida uzoqlashmoqda.', e: 'v / c = Δλ / λ = 0.015 = 1.5%.', h: 'v / c = Δλ / λ.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Doppler ultrasound is used in hospitals. What does it measure?', o: ['The speed of blood flowing in arteries and veins', 'The temperature of the blood', 'The weight of the heart', 'The colour of the blood'], e: 'Ultrasound reflecting from moving blood cells is Doppler-shifted; the shift reveals the speed and direction of flow, showing blockages.', h: 'Echoes from moving cells.' },
    uz: { p: 'Kasalxonalarda Doppler ultratovushidan foydalaniladi. U nimani oʻlchaydi?', o: ['Arteriya va venalarda oqayotgan qon tezligini', 'Qon haroratini', 'Yurak ogʻirligini', 'Qon rangini'], e: 'Harakatlanayotgan qon hujayralaridan qaytgan ultratovush Doppler siljishiga ega; siljish oqim tezligi va yoʻnalishini ochib beradi, toʻsiqlarni koʻrsatadi.', h: 'Harakatlanayotgan hujayralardan aks-sado.' },
  },
  // 15
  {
    t: 'num', a: 0.68, u: 'm', d: 2,
    en: { p: 'A 500 Hz siren is stationary (v = 340 m/s). What is the wavelength of its sound?', s: ['λ = v / f', '= 340 / 500', '= 0.68 m'], e: 'This is the wavelength heard all around a stationary source. A moving source squashes it in front and stretches it behind.', h: 'λ = v / f.' },
    uz: { p: '500 Hz sirena qoʻzgʻalmas (v = 340 m/s). Uning tovushining toʻlqin uzunligi qancha?', s: ['λ = v / f', '= 340 / 500', '= 0.68 m'], e: 'Bu qoʻzgʻalmas manba atrofida hamma joyda eshitiladigan toʻlqin uzunligi. Harakatlanayotgan manba uni oldinda siqadi va orqada choʻzadi.', h: 'λ = v / f.' },
  },
  // 16
  {
    t: 'num', a: 0.64, u: 'm', d: 3, tol: 0.02,
    en: { p: 'The same 500 Hz siren now moves towards you at 20 m/s. In one period (0.002 s) it moves forward 0.04 m. What is the wavelength in front of it?', s: ['λ′ = λ − v_s T', '= 0.68 − 0.04', '= 0.64 m'], e: 'Each wave is emitted 4 cm closer to the last, so the waves ahead are 4 cm shorter. Then f′ = 340 / 0.64 ≈ 531 Hz, as before.', h: 'The source closes the gap each period.' },
    uz: { p: 'Oʻsha 500 Hz sirena endi sizga 20 m/s tezlikda yaqinlashmoqda. Bir davrda (0.002 s) u 0.04 m oldinga siljiydi. Uning oldidagi toʻlqin uzunligi qancha?', s: ['λ′ = λ − v_s T', '= 0.68 − 0.04', '= 0.64 m'], e: 'Har bir toʻlqin oldingisidan 4 sm yaqinroqda chiqariladi, shuning uchun oldindagi toʻlqinlar 4 sm qisqaroq. Shunda f′ = 340 / 0.64 ≈ 531 Hz, avvalgidek.', h: 'Manba har davrda oraliqni qisqartiradi.' },
  },
  // 17
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A stationary listener moving towards a stationary siren also hears a higher frequency.', e: 'True. The listener meets the wavefronts more often than if standing still, so the frequency heard rises.', h: 'Running into the waves.' },
    uz: { p: 'Qoʻzgʻalmas sirenaga qarab harakatlanayotgan tinglovchi ham yuqoriroq chastotani eshitadi.', e: 'Toʻgʻri. Tinglovchi toʻlqin frontlariga tinch turgandagidan koʻra tez-tez duch keladi, shuning uchun eshitiladigan chastota ortadi.', h: 'Toʻlqinlarga qarab yugurish.' },
  },
  // 18
  {
    t: 'order', d: 2,
    en: { p: 'A train passes you while sounding its horn. Put what you hear in order.', items: ['A steady pitch higher than the true pitch', 'A rapid drop in pitch as the train passes', 'A steady pitch lower than the true pitch'], e: 'Approaching: high and steady. Passing: falling. Receding: low and steady.', h: 'Approach, pass, recede.' },
    uz: { p: 'Poyezd signal chalib yoningizdan oʻtadi. Eshitganlaringizni tartiblang.', items: ['Haqiqiy ohangdan yuqori barqaror ohang', 'Poyezd oʻtayotganda ohangning tez pasayishi', 'Haqiqiy ohangdan past barqaror ohang'], e: 'Yaqinlashish: yuqori va barqaror. Oʻtish: pasayuvchi. Uzoqlashish: past va barqaror.', h: 'Yaqinlashish, oʻtish, uzoqlashish.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A star in a binary system shows spectral lines that shift towards red, then blue, then red again, repeating every 10 days. What explains this?', o: ['The star is orbiting a companion, moving alternately away from and towards us', 'The star is changing temperature', 'The star is getting closer each time', 'Earth’s atmosphere is changing'], e: 'The periodic Doppler shift reveals the orbit. The same method found the first planets around other stars, by the tiny wobble they cause in their star.', h: 'Away, towards, away…' },
    uz: { p: 'Qoʻshaloq tizimdagi yulduz spektral chiziqlari qizilga, soʻng koʻkka, soʻng yana qizilga siljiydi va bu har 10 kunda takrorlanadi. Buni nima tushuntiradi?', o: ['Yulduz hamrohi atrofida aylanib, navbatma-navbat bizdan uzoqlashadi va bizga yaqinlashadi', 'Yulduz harorati oʻzgarmoqda', 'Yulduz har safar yaqinlashmoqda', 'Yer atmosferasi oʻzgarmoqda'], e: 'Davriy Doppler siljishi orbitani ochib beradi. Xuddi shu usul bilan boshqa yulduzlar atrofidagi birinchi sayyoralar ular yulduzda keltirib chiqaradigan kichik tebranish orqali topilgan.', h: 'Uzoqlashish, yaqinlashish, uzoqlashish…' },
  },
  // 20
  {
    t: 'num', a: 16.2, u: 'm/s', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a friend cycles towards you blowing a 1000 Hz whistle, and a phone app records 1050 Hz. Using f′ = f v / (v − v_s) with v = 340 m/s, how fast are they cycling?', s: ['v − v_s = f v / f′ = 1000 × 340 / 1050 ≈ 323.8 m/s', 'v_s = 340 − 323.8', 'v_s ≈ 16.2 m/s'], e: 'About 58 km/h — a fast ride downhill. A shift of 50 Hz in 1000 Hz is a 5% shift, roughly matching a speed of 5% of the speed of sound.', h: 'Rearrange for v − v_s first.' },
    uz: { p: 'Amaliy: doʻstingiz 1000 Hz hushtak chalib, sizga qarab velosipedda kelmoqda va telefon ilovasi 1050 Hz ni qayd etadi. f′ = f v / (v − v_s) va v = 340 m/s dan foydalanib, u qanchalik tez haydamoqda?', s: ['v − v_s = f v / f′ = 1000 × 340 / 1050 ≈ 323.8 m/s', 'v_s = 340 − 323.8', 'v_s ≈ 16.2 m/s'], e: 'Taxminan 58 km/soat — qiyalikdan tez tushish. 1000 Hz dagi 50 Hz siljish 5% siljish boʻlib, tovush tezligining taxminan 5% iga teng tezlikka mos keladi.', h: 'Avval v − v_s uchun ifodalang.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you do not know the whistle’s true frequency. How can you still find the cyclist’s speed with your phone app?', o: ['Record the frequency both as they approach and as they move away; the ratio of the two depends only on v and v_s', 'Record only the approaching frequency', 'Measure how loud the whistle is', 'It is impossible without the true frequency'], e: 'f_approach / f_away = (v + v_s) / (v − v_s): the unknown true frequency cancels, so the speed follows from the two readings.', h: 'Which quantity cancels in a ratio?' },
    uz: { p: 'Amaliy: hushtakning haqiqiy chastotasini bilmaysiz. Telefon ilovasi bilan velosipedchi tezligini baribir qanday topish mumkin?', o: ['Chastotani u yaqinlashayotganda ham, uzoqlashayotganda ham yozib olish; ikkalasining nisbati faqat v va v_s ga bogʻliq', 'Faqat yaqinlashish chastotasini yozib olish', 'Hushtak qanchalik baland ekanini oʻlchash', 'Haqiqiy chastotasiz buning iloji yoʻq'], e: 'f_yaqinlashish / f_uzoqlashish = (v + v_s) / (v − v_s): nomaʼlum haqiqiy chastota qisqaradi, shuning uchun tezlik ikki koʻrsatkichdan kelib chiqadi.', h: 'Nisbatda qaysi kattalik qisqaradi?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Doppler effect happens for light and radio waves as well as for sound.', e: 'True. It happens for all waves; for light it shows up as red-shift and blue-shift.', h: 'All waves.' },
    uz: { p: 'Doppler effekti tovush bilan bir qatorda yorugʻlik va radio toʻlqinlar uchun ham sodir boʻladi.', e: 'Toʻgʻri. U barcha toʻlqinlar uchun sodir boʻladi; yorugʻlik uchun u qizil va koʻk siljish sifatida namoyon boʻladi.', h: 'Barcha toʻlqinlar.' },
  },
  // 23
  {
    t: 'num', a: 667, u: 'Hz', d: 2, tol: 0.02,
    en: { p: 'A car horn of 600 Hz approaches you at 34 m/s (v = 340 m/s). What frequency do you hear?', s: ['f′ = f v / (v − v_s)', '= 600 × 340 / 306', '≈ 667 Hz'], e: 'At a tenth of the speed of sound, the pitch rises by about a ninth.', h: 'Approaching: subtract.' },
    uz: { p: '600 Hz mashina signali sizga 34 m/s tezlikda yaqinlashmoqda (v = 340 m/s). Siz qanday chastotani eshitasiz?', s: ['f′ = f v / (v − v_s)', '= 600 × 340 / 306', '≈ 667 Hz'], e: 'Tovush tezligining oʻndan birida ohang taxminan toʻqqizdan birga koʻtariladi.', h: 'Yaqinlashish: ayiring.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Light from the Andromeda galaxy is blue-shifted. What does this mean?', o: ['Andromeda is moving towards us', 'Andromeda is moving away from us', 'Andromeda is made of blue stars', 'Andromeda is cooling down'], e: 'A blue-shift means shorter wavelengths, so the source is approaching. Andromeda and our galaxy are expected to collide in a few billion years.', h: 'Bunched waves.' },
    uz: { p: 'Andromeda galaktikasidan kelgan yorugʻlik koʻkka siljigan. Bu nimani anglatadi?', o: ['Andromeda bizga yaqinlashmoqda', 'Andromeda bizdan uzoqlashmoqda', 'Andromeda koʻk yulduzlardan iborat', 'Andromeda sovimoqda'], e: 'Koʻk siljish qisqaroq toʻlqin uzunliklarini bildiradi, demak manba yaqinlashmoqda. Andromeda va bizning galaktikamiz bir necha milliard yildan keyin toʻqnashishi kutilmoqda.', h: 'Zichlashgan toʻlqinlar.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'What happens when an aircraft flies at exactly the speed of sound?', o: ['Its sound waves pile up in front into a shock wave, which is heard as a sonic boom', 'It becomes silent', 'Its engines stop working', 'Its pitch drops to zero'], e: 'With v_s = v the denominator v − v_s is zero: the wavefronts cannot get ahead of the plane and merge into a single powerful shock wave.', h: 'What happens to v − v_s?' },
    uz: { p: 'Samolyot aynan tovush tezligida uchganda nima sodir boʻladi?', o: ['Uning tovush toʻlqinlari oldinda zarba toʻlqiniga toʻplanadi, u tovush portlashi sifatida eshitiladi', 'U jim boʻlib qoladi', 'Uning dvigatellari ishlashdan toʻxtaydi', 'Uning ohangi nolga tushadi'], e: 'v_s = v boʻlganda v − v_s maxraj nolga teng: toʻlqin frontlari samolyotdan oldinga oʻta olmaydi va yagona kuchli zarba toʻlqiniga qoʻshiladi.', h: 'v − v_s ga nima boʻladi?' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The Doppler shift heard from a siren depends on how loud the siren is.', e: 'False. It depends on the speeds of the source and the waves, not on the loudness.', h: 'Look at the formula.' },
    uz: { p: 'Sirenadan eshitiladigan Doppler siljishi sirena qanchalik baland ekaniga bogʻliq.', e: 'Notoʻgʻri. U balandlikka emas, manba va toʻlqinlar tezligiga bogʻliq.', h: 'Formulaga qarang.' },
  },
]);

export const wDoppler: Lesson = {
  id: 'w-doppler',
  title: 'The Doppler Effect',
  tagline: 'Why a passing siren changes its pitch',
  level: 2,
  hook: 'Stand by a road as a racing car screams past: “eeeeee-oooooow”. The engine never changed its note — so why did you hear it drop?',
  teaser: 'Next time: two notes that pulse when they are nearly in tune.',
  concepts: [
    { heading: 'Bunched and stretched waves', body: 'A moving source **chases its own waves**: in front they are **bunched up** (shorter λ, higher f), behind they are **stretched** (longer λ, lower f). The source itself vibrates at the same rate throughout.' },
    { heading: 'The formula for a moving source', body: 'For a source moving at **v_s** through a medium where waves travel at **v**: **f′ = f v / (v − v_s)** when approaching and **f′ = f v / (v + v_s)** when moving away. At a steady speed the pitch is steady — it only changes as the source passes.' },
    { heading: 'Light: red-shift and blue-shift', body: 'For light, **v / c ≈ Δλ / λ**. Galaxies moving away are **red-shifted**; Hubble found almost all distant galaxies are, which shows the **universe is expanding**. Andromeda is **blue-shifted** — it is coming towards us.' },
    { heading: 'Using the shift', body: '**Radar guns** measure car speeds from reflected microwaves. **Doppler ultrasound** measures blood flow. Astronomers find **exoplanets** from the tiny periodic shifts they cause in their star’s light.' },
  ],
  formulas: [
    {
      name: 'Doppler effect, approaching source',
      expr: 'f′ = f v / (v − v_s)',
      vars: [
        { sym: 'f′', meaning: 'frequency heard by the observer', unit: 'Hz' },
        { sym: 'f', meaning: 'frequency emitted by the source', unit: 'Hz' },
        { sym: 'v', meaning: 'speed of the waves', unit: 'm/s' },
        { sym: 'v_s', meaning: 'speed of the source', unit: 'm/s' },
      ],
      note: 'For a receding source use v + v_s. For light, v/c ≈ Δλ/λ.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Sound as compressions in air. Imagine the source sliding forward as it emits: the compressions ahead crowd together and those behind spread out.' },
  worked: {
    title: 'A passing siren',
    steps: ['f = 500 Hz, v = 340 m/s, v_s = 20 m/s', 'Approaching: f′ = 500 × 340 / 320 ≈ 531 Hz', 'Moving away: f′ = 500 × 340 / 360 ≈ 472 Hz', 'You hear a drop of about 59 Hz as it passes'],
  },
  objectives: ['Explain the Doppler effect using wavefronts', 'Calculate the frequency heard from a moving source', 'Use red-shift and blue-shift to find speeds of stars and galaxies'],
  realWorld: 'Weather radars use the Doppler shift of microwaves reflected from raindrops to map the wind inside storms and spot the rotation that leads to tornadoes.',
  questions: dopQs.questions,
  review: ['Approaching: bunched waves, higher frequency.', 'Receding: stretched waves, lower frequency.', 'f′ = f v / (v − v_s) approaching; v + v_s receding.', 'Light: v/c ≈ Δλ/λ; red-shift means moving away.'],
};

export const wDopplerUz: LessonPack = {
  c: [
    ['Zichlashgan va choʻzilgan toʻlqinlar', 'Harakatlanayotgan manba **oʻz toʻlqinlarini quvib boradi**: oldinda ular **zichlashadi** (qisqaroq λ, yuqoriroq f), orqada **choʻziladi** (uzunroq λ, pastroq f). Manbaning oʻzi butun vaqt davomida bir xil tezlikda tebranadi.'],
    ['Harakatlanayotgan manba formulasi', 'Toʻlqinlar **v** tezlikda tarqaladigan muhitda **v_s** tezlikda harakatlanayotgan manba uchun: yaqinlashayotganda **f′ = f v / (v − v_s)**, uzoqlashayotganda **f′ = f v / (v + v_s)**. Oʻzgarmas tezlikda ohang barqaror — u faqat manba oʻtib ketayotganda oʻzgaradi.'],
    ['Yorugʻlik: qizil va koʻk siljish', 'Yorugʻlik uchun **v / c ≈ Δλ / λ**. Uzoqlashayotgan galaktikalar **qizilga siljigan**; Habbl deyarli barcha uzoq galaktikalar shunday ekanini aniqladi, bu **Olam kengayayotganini** koʻrsatadi. Andromeda **koʻkka siljigan** — u bizga qarab kelmoqda.'],
    ['Siljishdan foydalanish', '**Radar qurilmalari** qaytgan mikrotoʻlqinlardan mashina tezligini aniqlaydi. **Doppler ultratovushi** qon oqimini oʻlchaydi. Astronomlar **ekzosayyoralarni** ular yulduz yorugʻligida keltirib chiqaradigan kichik davriy siljishlardan topadi.'],
  ],
  f: [{ n: 'Doppler effekti, yaqinlashayotgan manba', v: ['kuzatuvchi eshitgan chastota', 'manba chiqargan chastota', 'toʻlqinlar tezligi', 'manba tezligi'], note: 'Uzoqlashayotgan manba uchun v + v_s dan foydalaning. Yorugʻlik uchun v/c ≈ Δλ/λ.' }],
  cap: 'Havodagi siqilishlar sifatidagi tovush. Manba tovush chiqarayotib oldinga siljiyotganini tasavvur qiling: oldindagi siqilishlar zichlashadi, orqadagilari esa siyraklashadi.',
  w: { t: 'Oʻtib ketayotgan sirena', s: ['f = 500 Hz, v = 340 m/s, v_s = 20 m/s', 'Yaqinlashish: f′ = 500 × 340 / 320 ≈ 531 Hz', 'Uzoqlashish: f′ = 500 × 340 / 360 ≈ 472 Hz', 'U oʻtib ketayotganda taxminan 59 Hz pasayishni eshitasiz'] },
  obj: ['Doppler effektini toʻlqin frontlari yordamida tushuntirish', 'Harakatlanayotgan manbadan eshitiladigan chastotani hisoblash', 'Yulduzlar va galaktikalar tezligini topish uchun qizil va koʻk siljishdan foydalanish'],
  rw: 'Ob-havo radarlari boʻron ichidagi shamolni xaritaga tushirish va tornadoga olib keladigan aylanishni aniqlash uchun yomgʻir tomchilaridan qaytgan mikrotoʻlqinlarning Doppler siljishidan foydalanadi.',
  r: ['Yaqinlashish: zichlashgan toʻlqinlar, yuqoriroq chastota.', 'Uzoqlashish: choʻzilgan toʻlqinlar, pastroq chastota.', 'Yaqinlashishda f′ = f v / (v − v_s); uzoqlashishda v + v_s.', 'Yorugʻlik: v/c ≈ Δλ/λ; qizil siljish uzoqlashishni bildiradi.'],
  hk: 'Poyga mashinasi chiyillab yoningizdan oʻtayotganda yoʻl chetida turing: “iiiiii-uuuuuu”. Dvigatel ohangini hech oʻzgartirmagan — unda nima uchun uning pasayganini eshitdingiz?',
  tz: 'Keyingi safar: deyarli bir xil sozlangan ikki nota nima uchun urib-urib eshitiladi.',
  q: dopQs.uz,
};

// ─────────────────────────────── Beats ───────────────────────────────

const beatQs = bank('w-beats', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What are beats?', o: ['A regular rise and fall in loudness heard when two notes of slightly different frequency sound together', 'The rhythm of a drum', 'Echoes from a wall', 'A sound too high to hear'], e: 'The two waves drift in and out of step, so their sum swells and fades: “wah-wah-wah”.', h: 'Two nearly equal notes together.' },
    uz: { p: 'Tepkilar nima?', o: ['Chastotasi biroz farq qiladigan ikki nota birga yangraganda eshitiladigan balandlikning muntazam oʻsishi va pasayishi', 'Baraban ritmi', 'Devordan qaytgan aks-sado', 'Eshitib boʻlmaydigan darajada baland tovush'], e: 'Ikki toʻlqin goh bir fazaga tushadi, goh fazadan chiqadi, shuning uchun ularning yigʻindisi kuchayib-susayadi: “vau-vau-vau”.', h: 'Deyarli teng ikki nota birga.' },
  },
  // 2
  {
    t: 'num', a: 4, u: 'Hz', d: 1,
    en: { p: 'Tuning forks of 440 Hz and 444 Hz are sounded together. What is the beat frequency?', s: ['f_beat = |f₁ − f₂|', '= 444 − 440', '= 4 Hz'], e: 'You hear the loudness rise and fall 4 times every second.', h: 'Subtract the frequencies.' },
    uz: { p: '440 Hz va 444 Hz kamertonlar birga chalinadi. Tepki chastotasi qancha?', s: ['f_tepki = |f₁ − f₂|', '= 444 − 440', '= 4 Hz'], e: 'Balandlikning har soniyada 4 marta oʻsib-pasayishini eshitasiz.', h: 'Chastotalarni ayiring.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the loudness rise and fall when two slightly different notes are played?', o: ['The waves drift in and out of phase: in phase they add (loud), in antiphase they cancel (quiet)', 'One of the notes keeps switching off', 'The air pressure changes', 'The listener’s ear gets tired'], e: 'Beats are superposition in time: constructive and destructive interference alternate at the difference frequency.', h: 'Superposition.' },
    uz: { p: 'Nima uchun biroz farqli ikki nota chalinganda balandlik oʻsib-pasayadi?', o: ['Toʻlqinlar goh bir fazaga tushadi, goh fazadan chiqadi: bir fazada qoʻshiladi (baland), qarama-qarshi fazada yoʻqotadi (past)', 'Notalardan biri tinmay oʻchib turadi', 'Havo bosimi oʻzgaradi', 'Tinglovchining qulogʻi charchaydi'], e: 'Tepkilar — vaqt boʻyicha superpozitsiya: kuchayuvchi va soʻndiruvchi interferensiya farq chastotasida almashinadi.', h: 'Superpozitsiya.' },
  },
  // 4
  {
    t: 'num', a: 0.25, u: 's', d: 2,
    en: { p: 'Two notes produce 4 beats per second. How long is the time between one loud moment and the next?', s: ['T_beat = 1 / f_beat', '= 1 / 4', '= 0.25 s'], e: 'The beat period is the time between neighbouring loudness maxima.', h: 'Period = 1 / frequency.' },
    uz: { p: 'Ikki nota soniyasiga 4 tepki hosil qiladi. Bir baland lahzadan keyingisigacha qancha vaqt?', s: ['T_tepki = 1 / f_tepki', '= 1 / 4', '= 0.25 s'], e: 'Tepki davri — qoʻshni balandlik maksimumlari orasidagi vaqt.', h: 'Davr = 1 / chastota.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A guitarist tunes a string against a 440 Hz tuning fork. How does she know when it is exactly in tune?', o: ['The beats get slower and slower and finally disappear', 'The beats get faster', 'The sound gets louder', 'The string stops vibrating'], e: 'The beat frequency equals the difference in frequency, so zero beats means zero difference.', h: 'f_beat = |f₁ − f₂|.' },
    uz: { p: 'Gitarachi torni 440 Hz kamertonga moslab sozlaydi. U tor aynan sozlanganini qanday biladi?', o: ['Tepkilar tobora sekinlashib, nihoyat yoʻqoladi', 'Tepkilar tezlashadi', 'Tovush balandlashadi', 'Tor tebranishdan toʻxtaydi'], e: 'Tepki chastotasi chastotalar farqiga teng, shuning uchun nol tepki — nol farq.', h: 'f_tepki = |f₁ − f₂|.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A guitar string makes 3 beats per second with a 440 Hz fork. What could the string’s frequency be?', o: ['Either 437 Hz or 443 Hz', 'Only 443 Hz', 'Only 437 Hz', '1320 Hz'], e: 'The beat frequency only tells you the size of the difference, not which note is higher.', h: 'The difference could be either way.' },
    uz: { p: 'Gitara tori 440 Hz kamerton bilan soniyasiga 3 tepki hosil qiladi. Torning chastotasi qancha boʻlishi mumkin?', o: ['437 Hz yoki 443 Hz', 'Faqat 443 Hz', 'Faqat 437 Hz', '1320 Hz'], e: 'Tepki chastotasi qaysi nota yuqoriroq ekanini emas, faqat farq kattaligini aytadi.', h: 'Farq ikki tomonga ham boʻlishi mumkin.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'The same string (3 beats/s against 440 Hz) is tightened slightly, which raises its frequency. The beats speed up to 5 per second. What was its original frequency?', o: ['443 Hz', '437 Hz', '440 Hz', '445 Hz'], e: 'Raising 443 Hz moves it further from 440 Hz, so the beats speed up (now 445 Hz). Raising 437 Hz would have slowed the beats.', h: 'Which starting value moves away from 440 when raised?' },
    uz: { p: 'Oʻsha tor (440 Hz ga nisbatan soniyasiga 3 tepki) biroz tortiladi, bu uning chastotasini oshiradi. Tepkilar soniyasiga 5 tagacha tezlashadi. Uning dastlabki chastotasi qancha edi?', o: ['443 Hz', '437 Hz', '440 Hz', '445 Hz'], e: '443 Hz ni oshirish uni 440 Hz dan uzoqlashtiradi, shuning uchun tepkilar tezlashadi (endi 445 Hz). 437 Hz ni oshirish tepkilarni sekinlashtirgan boʻlardi.', h: 'Qaysi boshlangʻich qiymat oshirilganda 440 dan uzoqlashadi?' },
  },
  // 8
  {
    t: 'num', a: 2.5, u: 'Hz', d: 1,
    en: { p: 'You count 5 beats in 2.0 seconds. What is the beat frequency?', s: ['f_beat = number of beats / time', '= 5 / 2.0', '= 2.5 Hz'], e: 'Counting beats over a longer time gives a more precise beat frequency.', h: 'Beats ÷ time.' },
    uz: { p: '2.0 soniyada 5 ta tepki sanaysiz. Tepki chastotasi qancha?', s: ['f_tepki = tepkilar soni / vaqt', '= 5 / 2.0', '= 2.5 Hz'], e: 'Tepkilarni uzoqroq vaqt davomida sanash aniqroq tepki chastotasini beradi.', h: 'Tepkilar ÷ vaqt.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each pair of notes with the beat frequency.', pairs: [['300 Hz and 302 Hz', '2 Hz'], ['500 Hz and 510 Hz', '10 Hz'], ['1000 Hz and 1001 Hz', '1 Hz'], ['440 Hz and 440 Hz', 'no beats']], e: 'In every case the beat frequency is the difference between the two notes.', h: 'Subtract.' },
    uz: { p: 'Har bir nota juftligini tepki chastotasi bilan moslang.', pairs: [['300 Hz va 302 Hz', '2 Hz'], ['500 Hz va 510 Hz', '10 Hz'], ['1000 Hz va 1001 Hz', '1 Hz'], ['440 Hz va 440 Hz', 'tepki yoʻq']], e: 'Har bir holatda tepki chastotasi ikki nota orasidagi farq.', h: 'Ayiring.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 2,
    en: { p: 'A student works out the beats between 512 Hz and 508 Hz forks. Which line is wrong?', lines: ['The forks are slightly different, so beats are heard', 'Beat frequency = 512 + 508 = 1020 Hz', 'So the loudness rises and falls very rapidly', 'The heard tone is about 510 Hz'], e: 'The beat frequency is the DIFFERENCE: 512 − 508 = 4 Hz — a slow, easily counted “wah-wah”. (Line 3 follows from the mistake.)', h: 'Add or subtract?' },
    uz: { p: 'Oʻquvchi 512 Hz va 508 Hz kamertonlar orasidagi tepkilarni hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['Kamertonlar biroz farq qiladi, shuning uchun tepkilar eshitiladi', 'Tepki chastotasi = 512 + 508 = 1020 Hz', 'Demak balandlik juda tez oʻsib-pasayadi', 'Eshitiladigan ohang taxminan 510 Hz'], e: 'Tepki chastotasi — FARQ: 512 − 508 = 4 Hz — sekin, oson sanaladigan “vau-vau”. (3-qator xatodan kelib chiqadi.)', h: 'Qoʻshish yoki ayirish?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for tuning a string using beats in order.', items: ['Sound the reference fork and the string together', 'Listen for beats', 'Adjust the string tension slightly', 'Check whether the beats are slower or faster', 'Keep adjusting until the beats disappear'], e: 'If the beats speed up, you are moving the wrong way; turn the peg back the other way.', h: 'Sound, listen, adjust, check, repeat.' },
    uz: { p: 'Tepkilar yordamida torni sozlash bosqichlarini tartiblang.', items: ['Namuna kamertonni va torni birga chalish', 'Tepkilarni tinglash', 'Tor tarangligini biroz oʻzgartirish', 'Tepkilar sekinlashdimi yoki tezlashdimi, tekshirish', 'Tepkilar yoʻqolguncha sozlashni davom ettirish'], e: 'Agar tepkilar tezlashsa, notoʻgʻri tomonga ketyapsiz; qoziqni teskari tomonga buring.', h: 'Chalish, tinglash, sozlash, tekshirish, takrorlash.' },
  },
  // 12
  {
    t: 'fill', a: 6, u: 'Hz', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Notes of 330 Hz and 336 Hz played together give ___ beats per second.', e: 'The beat frequency is the difference: 336 − 330 = 6 Hz.', h: 'Subtract.' },
    uz: { p: 'Gapni toʻldiring.', sen: '330 Hz va 336 Hz notalar birga chalinsa, soniyasiga ___ tepki beradi.', e: 'Tepki chastotasi — farq: 336 − 330 = 6 Hz.', h: 'Ayiring.' },
  },
  // 13
  {
    t: 'num', a: 442, u: 'Hz', d: 2,
    en: { p: 'When 440 Hz and 444 Hz are played together, the pulsing sound has a pitch equal to the average of the two. What is that pitch?', s: ['f_heard = (f₁ + f₂) / 2', '= (440 + 444) / 2', '= 442 Hz'], e: 'You hear a single tone of about 442 Hz whose loudness swells and fades 4 times a second.', h: 'Average the two.' },
    uz: { p: '440 Hz va 444 Hz birga chalinganda, urib turuvchi tovush ohangi ikkalasining oʻrtachasiga teng. Bu ohang qancha?', s: ['f_eshitiladi = (f₁ + f₂) / 2', '= (440 + 444) / 2', '= 442 Hz'], e: 'Balandligi soniyasiga 4 marta kuchayib-susayadigan taxminan 442 Hz yagona ohangni eshitasiz.', h: 'Ikkalasining oʻrtachasini oling.' },
  },
  // 14
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Two notes 100 Hz apart produce clear, slow beats that are easy to count.', e: 'False. Beats faster than about 15–20 per second can no longer be counted; the ear hears a rough sound or two separate notes instead.', h: 'Could you count 100 per second?' },
    uz: { p: 'Bir-biridan 100 Hz farq qiladigan ikki nota sanash oson boʻlgan aniq, sekin tepkilar hosil qiladi.', e: 'Notoʻgʻri. Soniyasiga taxminan 15–20 dan tez tepkilarni sanab boʻlmaydi; quloq buning oʻrniga gʻadir-budur tovush yoki ikki alohida notani eshitadi.', h: 'Soniyasiga 100 tasini sanay olarmidingiz?' },
  },
  // 15
  {
    t: 'num', a: 258, u: 'Hz', d: 2,
    en: { p: 'A 256 Hz fork and a slightly higher fork produce one beat every 0.50 s. What is the frequency of the higher fork?', s: ['f_beat = 1 / 0.50 = 2 Hz', 'f₂ = 256 + 2', '= 258 Hz'], e: 'The beat period gives the beat frequency, which is the difference between the forks.', h: 'Find the beat frequency first.' },
    uz: { p: '256 Hz kamerton va biroz yuqoriroq kamerton har 0.50 s da bitta tepki hosil qiladi. Yuqoriroq kamerton chastotasi qancha?', s: ['f_tepki = 1 / 0.50 = 2 Hz', 'f₂ = 256 + 2', '= 258 Hz'], e: 'Tepki davri tepki chastotasini beradi, u esa kamertonlar orasidagi farq.', h: 'Avval tepki chastotasini toping.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'An unknown fork gives 4 beats per second with a 256 Hz fork. A blob of wax on the unknown fork lowers its frequency, and the beats speed up to 6 per second. What is the unknown frequency?', o: ['252 Hz', '260 Hz', '256 Hz', '250 Hz'], e: 'If it were 260 Hz, lowering it would bring it closer to 256 Hz and slow the beats. Lowering 252 Hz moves it further away (to 250 Hz), so the beats speed up.', h: 'Lowering which value increases the difference?' },
    uz: { p: 'Nomaʼlum kamerton 256 Hz kamerton bilan soniyasiga 4 tepki beradi. Nomaʼlum kamertonga yopishtirilgan mum uning chastotasini pasaytiradi va tepkilar soniyasiga 6 tagacha tezlashadi. Nomaʼlum chastota qancha?', o: ['252 Hz', '260 Hz', '256 Hz', '250 Hz'], e: 'Agar u 260 Hz boʻlganda, uni pasaytirish 256 Hz ga yaqinlashtirib, tepkilarni sekinlashtirgan boʻlardi. 252 Hz ni pasaytirish uni uzoqlashtiradi (250 Hz gacha), shuning uchun tepkilar tezlashadi.', h: 'Qaysi qiymatni pasaytirish farqni oshiradi?' },
  },
  // 17
  {
    t: 'num', a: 30, u: '', d: 2,
    en: { p: 'Two speakers play 1000 Hz and 1003 Hz. How many loud moments (beats) are heard in 10 s?', s: ['f_beat = 1003 − 1000 = 3 Hz', 'Beats in 10 s = 3 × 10', '= 30'], e: 'Three beats every second for ten seconds.', h: 'Beat frequency × time.' },
    uz: { p: 'Ikki karnay 1000 Hz va 1003 Hz chaladi. 10 s da nechta baland lahza (tepki) eshitiladi?', s: ['f_tepki = 1003 − 1000 = 3 Hz', '10 s dagi tepkilar = 3 × 10', '= 30'], e: 'Oʻn soniya davomida har soniyada uchta tepki.', h: 'Tepki chastotasi × vaqt.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Pilots of older twin-propeller aircraft listen for a throbbing hum in the cabin. Why?', o: ['Beats between the two engines show they are running at slightly different speeds; matching them stops the throbbing', 'The hum means the plane is about to stall', 'It shows the fuel is running low', 'It tells them their altitude'], e: 'Synchronising the engines removes the beats, making the flight much quieter for passengers.', h: 'Two nearly equal frequencies.' },
    uz: { p: 'Eski ikki vintli samolyotlar uchuvchilari salonda urib turuvchi gʻoʻngʻillashni tinglaydi. Nima uchun?', o: ['Ikki dvigatel orasidagi tepkilar ular biroz turli tezlikda ishlayotganini koʻrsatadi; ularni moslash urishni toʻxtatadi', 'Gʻoʻngʻillash samolyot tezlikni yoʻqotishini bildiradi', 'U yoqilgʻi tugayotganini koʻrsatadi', 'U ularga balandlikni aytadi'], e: 'Dvigatellarni sinxronlash tepkilarni yoʻqotadi va parvozni yoʻlovchilar uchun ancha jimroq qiladi.', h: 'Deyarli teng ikki chastota.' },
  },
  // 19
  {
    t: 'num', a: 0.5, u: 's', d: 2,
    en: { p: 'Two propellers produce hums of 100 Hz and 98 Hz. What is the time between throbs?', s: ['f_beat = 100 − 98 = 2 Hz', 'T = 1 / f_beat = 1 / 2', '= 0.5 s'], e: 'A throb every half second — slow enough to be very noticeable.', h: 'Beat frequency, then period.' },
    uz: { p: 'Ikki vint 100 Hz va 98 Hz gʻoʻngʻillash hosil qiladi. Urishlar orasidagi vaqt qancha?', s: ['f_tepki = 100 − 98 = 2 Hz', 'T = 1 / f_tepki = 1 / 2', '= 0.5 s'], e: 'Har yarim soniyada bir urish — juda sezilarli boʻlishi uchun yetarlicha sekin.', h: 'Tepki chastotasi, soʻng davr.' },
  },
  // 20
  {
    t: 'num', a: 437, u: 'Hz', d: 2, practical: true, tol: 0.01,
    en: { p: 'Practical: a phone app shows 12 beats in 4.0 s between a 440 Hz tuning fork and a guitar string. The string is known to be flat (too low). What is its frequency?', s: ['f_beat = 12 / 4.0 = 3 Hz', 'The string is flat: f = 440 − 3', 'f = 437 Hz'], e: 'Knowing whether the string is sharp or flat settles which of the two possible answers is right.', h: 'Beats ÷ time, then subtract.' },
    uz: { p: 'Amaliy: telefon ilovasi 440 Hz kamerton va gitara tori orasida 4.0 s da 12 tepkini koʻrsatadi. Tor past sozlangani (juda past) maʼlum. Uning chastotasi qancha?', s: ['f_tepki = 12 / 4.0 = 3 Hz', 'Tor past: f = 440 − 3', 'f = 437 Hz'], e: 'Tor baland yoki past sozlanganini bilish ikki mumkin boʻlgan javobdan qaysi biri toʻgʻri ekanini hal qiladi.', h: 'Tepkilar ÷ vaqt, soʻng ayiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: counting beats for 2 s gives 6 beats, but your count could be off by 1 beat. How can you make the beat frequency more precise?', o: ['Count beats over a longer time, such as 10 s, so an error of 1 beat matters less', 'Count for a shorter time', 'Play the notes louder', 'Use a higher-pitched fork'], e: '±1 in 6 is about ±17%; ±1 in 30 (over 10 s) is about ±3%. Longer counts reduce the percentage uncertainty.', h: 'Percentage uncertainty = error ÷ count.' },
    uz: { p: 'Amaliy: 2 s davomida tepkilarni sanash 6 tepki beradi, lekin sanogʻingiz 1 tepkiga xato boʻlishi mumkin. Tepki chastotasini qanday aniqroq qilish mumkin?', o: ['Tepkilarni uzoqroq vaqt, masalan 10 s davomida sanash, shunda 1 tepkilik xato kamroq ahamiyatga ega', 'Qisqaroq vaqt sanash', 'Notalarni balandroq chalish', 'Ingichkaroq ohangli kamertondan foydalanish'], e: '6 dagi ±1 taxminan ±17%; 30 dagi ±1 (10 s davomida) taxminan ±3%. Uzoqroq sanash foiz noaniqlikni kamaytiradi.', h: 'Foiz noaniqlik = xato ÷ sanoq.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Beats are an example of the superposition of two waves.', e: 'True. The two sound waves add together at your ear, and their sum swells and fades.', h: 'Waves add.' },
    uz: { p: 'Tepkilar — ikki toʻlqin superpozitsiyasining namunasi.', e: 'Toʻgʻri. Ikki tovush toʻlqini qulogʻingizda qoʻshiladi va ularning yigʻindisi kuchayib-susayadi.', h: 'Toʻlqinlar qoʻshiladi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A police radar mixes the reflected microwaves with the outgoing ones. Why?', o: ['The beat frequency between them equals the tiny Doppler shift, which is easy to measure', 'To make the signal louder', 'To cancel the reflected wave', 'To change the microwave colour'], e: 'The microwaves are billions of hertz, but the shift is only a few kilohertz. Beating the two together picks out just the difference.', h: 'Beats give the difference.' },
    uz: { p: 'Politsiya radari qaytgan mikrotoʻlqinlarni chiqayotganlari bilan aralashtiradi. Nima uchun?', o: ['Ular orasidagi tepki chastotasi kichik Doppler siljishiga teng, uni oʻlchash oson', 'Signalni kuchaytirish uchun', 'Qaytgan toʻlqinni yoʻqotish uchun', 'Mikrotoʻlqin rangini oʻzgartirish uchun'], e: 'Mikrotoʻlqinlar milliardlab gers, lekin siljish atigi bir necha kilogers. Ikkalasini tepkilash faqat farqni ajratib oladi.', h: 'Tepkilar farqni beradi.' },
  },
  // 24
  {
    t: 'num', a: 1, u: 'Hz', d: 2,
    en: { p: 'Two flutes play notes of 523 Hz and 524 Hz. How many beats per second are heard?', s: ['f_beat = |f₁ − f₂|', '= 524 − 523', '= 1 Hz'], e: 'One slow beat per second — a sign the flutes are very nearly in tune.', h: 'Subtract.' },
    uz: { p: 'Ikki nay 523 Hz va 524 Hz notalarni chaladi. Soniyasiga nechta tepki eshitiladi?', s: ['f_tepki = |f₁ − f₂|', '= 524 − 523', '= 1 Hz'], e: 'Soniyasiga bitta sekin tepki — naylar deyarli bir xil sozlanganining belgisi.', h: 'Ayiring.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Piano tuners often tune some strings to give a small number of beats on purpose. What does this show?', o: ['Beats are a precise tool: the tuner can set a frequency difference by counting the beats', 'The piano is broken', 'Beats can never be heard on a piano', 'The tuner wants the piano out of tune'], e: 'Counting a set number of beats per second lets a tuner place notes to a fraction of a hertz without any electronic equipment.', h: 'Beats measure differences.' },
    uz: { p: 'Pianino sozlovchilari koʻpincha baʼzi torlarni ataylab oz sonli tepki beradigan qilib sozlaydi. Bu nimani koʻrsatadi?', o: ['Tepkilar aniq vosita: sozlovchi tepkilarni sanab chastotalar farqini oʻrnatishi mumkin', 'Pianino buzilgan', 'Pianinoda tepkilarni hech qachon eshitib boʻlmaydi', 'Sozlovchi pianinoni noaniq sozlashni xohlaydi'], e: 'Soniyasiga belgilangan sondagi tepkilarni sanash sozlovchiga hech qanday elektron uskunasiz notalarni gersning bir qismigacha aniqlikda joylashtirish imkonini beradi.', h: 'Tepkilar farqlarni oʻlchaydi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Two notes of exactly the same frequency produce no beats.', e: 'True. With no difference in frequency, the beat frequency is zero — the waves stay in step.', h: '|f₁ − f₂| = 0.' },
    uz: { p: 'Aynan bir xil chastotali ikki nota tepki hosil qilmaydi.', e: 'Toʻgʻri. Chastotalarda farq boʻlmasa, tepki chastotasi nol — toʻlqinlar hamohang qoladi.', h: '|f₁ − f₂| = 0.' },
  },
]);

export const wBeats: Lesson = {
  id: 'w-beats',
  title: 'Beats',
  tagline: 'When two notes are almost in tune',
  level: 2,
  hook: 'Play two tuning forks that are almost — but not quite — the same, and the sound throbs: “wah… wah… wah”. Neither fork is throbbing. Where does the pulse come from?',
  teaser: 'Next time: measuring loudness in decibels.',
  concepts: [
    { heading: 'What you hear', body: 'Two notes of **slightly different frequency** played together produce a single tone whose **loudness rises and falls** regularly. These pulses are called **beats**. The tone you hear is at the **average** frequency.' },
    { heading: 'Why it happens', body: 'The two waves gradually drift **in and out of phase**. In phase, they add to a large amplitude (**loud**); in antiphase, they cancel (**quiet**). It is superposition, spread out in time.' },
    { heading: 'The beat frequency', body: '**f_beat = |f₁ − f₂|**. 440 Hz and 444 Hz give **4 beats per second**. The beat frequency tells you the **size** of the difference but not which note is higher — a small change to one note settles that.' },
    { heading: 'Using beats', body: 'Musicians **tune** by adjusting until the beats **disappear**. Pilots synchronise engines by ear. Radar guns beat reflected and outgoing microwaves to measure tiny **Doppler shifts**. Beats faster than about 15–20 per second sound rough rather than pulsing.' },
  ],
  formulas: [
    {
      name: 'Beat frequency',
      expr: 'f_beat = |f₁ − f₂|',
      vars: [
        { sym: 'f_beat', meaning: 'number of beats per second', unit: 'Hz' },
        { sym: 'f₁', meaning: 'frequency of the first note', unit: 'Hz' },
        { sym: 'f₂', meaning: 'frequency of the second note', unit: 'Hz' },
      ],
      note: 'The tone heard is at (f₁ + f₂) / 2; the time between beats is 1 / f_beat.',
    },
  ],
  visual: { kind: 'superposition', caption: 'Two waves adding. When they are in step the result is large; when they are opposite it cancels. With slightly different frequencies, they slide between the two — that is a beat.' },
  worked: {
    title: 'Tuning a guitar string',
    steps: ['Fork 440 Hz; 12 beats counted in 4.0 s', 'f_beat = 12 / 4.0 = 3 Hz, so the string is 437 Hz or 443 Hz', 'Tightening raises the pitch; the beats slow down, so the string was 437 Hz (flat)', 'Keep tightening until the beats vanish: the string is at 440 Hz'],
  },
  objectives: ['Explain beats as superposition of two nearly equal frequencies', 'Calculate beat frequency and beat period', 'Use beats to tune instruments and find unknown frequencies'],
  realWorld: 'Orchestras tune to a single oboe A; each player listens for beats against it and adjusts until they vanish, so the whole orchestra plays in tune together.',
  questions: beatQs.questions,
  review: ['Beats: regular rise and fall in loudness.', 'Caused by two waves drifting in and out of phase.', 'f_beat = |f₁ − f₂|; heard tone at the average.', 'In tune when the beats disappear.'],
};

export const wBeatsUz: LessonPack = {
  c: [
    ['Nimani eshitasiz', '**Chastotasi biroz farqli** ikki nota birga chalinganda **balandligi muntazam oʻsib-pasayadigan** yagona ohang hosil boʻladi. Bu urishlar **tepkilar** deb ataladi. Siz eshitadigan ohang **oʻrtacha** chastotada.'],
    ['Nima uchun sodir boʻladi', 'Ikki toʻlqin asta-sekin **goh bir fazaga tushadi, goh fazadan chiqadi**. Bir fazada ular katta amplitudaga qoʻshiladi (**baland**); qarama-qarshi fazada yoʻqotadi (**past**). Bu vaqt boʻylab yoyilgan superpozitsiya.'],
    ['Tepki chastotasi', '**f_tepki = |f₁ − f₂|**. 440 Hz va 444 Hz **soniyasiga 4 tepki** beradi. Tepki chastotasi farqning **kattaligini** aytadi, lekin qaysi nota yuqoriroq ekanini emas — bir notani biroz oʻzgartirish buni hal qiladi.'],
    ['Tepkilardan foydalanish', 'Musiqachilar tepkilar **yoʻqolguncha** sozlab, **sozlaydi**. Uchuvchilar dvigatellarni quloq bilan sinxronlaydi. Radar qurilmalari kichik **Doppler siljishlarini** oʻlchash uchun qaytgan va chiqayotgan mikrotoʻlqinlarni tepkilaydi. Soniyasiga taxminan 15–20 dan tez tepkilar urish emas, gʻadir-budur tovush boʻlib eshitiladi.'],
  ],
  f: [{ n: 'Tepki chastotasi', v: ['soniyadagi tepkilar soni', 'birinchi nota chastotasi', 'ikkinchi nota chastotasi'], note: 'Eshitiladigan ohang (f₁ + f₂) / 2 da; tepkilar orasidagi vaqt 1 / f_tepki.' }],
  cap: 'Ikki toʻlqinning qoʻshilishi. Ular hamohang boʻlganda natija katta; qarama-qarshi boʻlganda yoʻqoladi. Chastotalari biroz farq qilsa, ular ikkalasi orasida siljiydi — bu tepki.',
  w: { t: 'Gitara torini sozlash', s: ['Kamerton 440 Hz; 4.0 s da 12 tepki sanaldi', 'f_tepki = 12 / 4.0 = 3 Hz, demak tor 437 Hz yoki 443 Hz', 'Tortish ohangni koʻtaradi; tepkilar sekinlashadi, demak tor 437 Hz (past) edi', 'Tepkilar yoʻqolguncha tortishni davom eting: tor 440 Hz da'] },
  obj: ['Tepkilarni deyarli teng ikki chastota superpozitsiyasi sifatida tushuntirish', 'Tepki chastotasi va tepki davrini hisoblash', 'Asboblarni sozlash va nomaʼlum chastotalarni topish uchun tepkilardan foydalanish'],
  rw: 'Orkestrlar yagona goboy A notasiga sozlanadi; har bir ijrochi unga nisbatan tepkilarni tinglab, ular yoʻqolguncha sozlaydi, shunda butun orkestr birga toza chaladi.',
  r: ['Tepkilar: balandlikning muntazam oʻsishi va pasayishi.', 'Ikki toʻlqinning goh bir fazaga tushib, goh fazadan chiqishidan kelib chiqadi.', 'f_tepki = |f₁ − f₂|; eshitiladigan ohang oʻrtachada.', 'Tepkilar yoʻqolganda sozlangan.'],
  hk: 'Deyarli — lekin aynan emas — bir xil ikki kamertonni chaling, tovush urib turadi: “vau… vau… vau”. Kamertonlarning hech biri urmaydi. Urish qayerdan keladi?',
  tz: 'Keyingi safar: balandlikni detsibellarda oʻlchash.',
  q: beatQs.uz,
};

// ─────────────────────────────── Decibels ───────────────────────────────

const dbQs = bank('w-decibels', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does 0 dB mean on the decibel scale?', o: ['The quietest sound a typical human can hear (I₀ = 1.0 × 10⁻¹² W/m²)', 'Complete silence', 'A sound that is painful', 'A sound with no frequency'], e: '0 dB is the threshold of hearing, the reference intensity I₀. It is not silence: sounds quieter than this exist, but we cannot hear them.', h: 'The threshold of hearing.' },
    uz: { p: 'Detsibel shkalasida 0 dB nimani anglatadi?', o: ['Oddiy inson eshita oladigan eng past tovush (I₀ = 1.0 × 10⁻¹² W/m²)', 'Toʻliq sukunat', 'Ogʻriq keltiradigan tovush', 'Chastotasi yoʻq tovush'], e: '0 dB — eshitish ostonasi, I₀ tayanch intensivligi. Bu sukunat emas: bundan past tovushlar mavjud, lekin biz ularni eshita olmaymiz.', h: 'Eshitish ostonasi.' },
  },
  // 2
  {
    t: 'num', a: 60, u: 'dB', d: 2,
    en: { p: 'A conversation has an intensity of 1.0 × 10⁻⁶ W/m². What is its sound level? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['L = 10 log₁₀(I / I₀)', '= 10 log₁₀(1.0 × 10⁶) = 10 × 6', '= 60 dB'], e: 'The intensity is a million times the threshold; the log of a million is 6, times 10 gives 60 dB.', h: 'Divide by I₀, take log₁₀, multiply by 10.' },
    uz: { p: 'Suhbat intensivligi 1.0 × 10⁻⁶ W/m². Uning tovush darajasi qancha? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['L = 10 log₁₀(I / I₀)', '= 10 log₁₀(1.0 × 10⁶) = 10 × 6', '= 60 dB'], e: 'Intensivlik ostonadan million baravar katta; millionning logarifmi 6, 10 ga koʻpaytirsak 60 dB.', h: 'I₀ ga boʻling, log₁₀ oling, 10 ga koʻpaytiring.' },
  },
  // 3
  {
    t: 'num', a: 100, u: 'dB', d: 2,
    en: { p: 'A chainsaw produces an intensity of 1.0 × 10⁻² W/m² at the user’s ear. What is the sound level? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['L = 10 log₁₀(I / I₀)', '= 10 log₁₀(1.0 × 10¹⁰) = 10 × 10', '= 100 dB'], e: 'At 100 dB, hearing damage can occur within minutes — chainsaw users must wear ear defenders.', h: 'I / I₀ = 10¹⁰.' },
    uz: { p: 'Motorli arra foydalanuvchi qulogʻida 1.0 × 10⁻² W/m² intensivlik hosil qiladi. Tovush darajasi qancha? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['L = 10 log₁₀(I / I₀)', '= 10 log₁₀(1.0 × 10¹⁰) = 10 × 10', '= 100 dB'], e: '100 dB da eshitish bir necha daqiqa ichida shikastlanishi mumkin — motorli arra bilan ishlovchilar quloqchin taqishi shart.', h: 'I / I₀ = 10¹⁰.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Every increase of 10 dB means the sound intensity has been multiplied by 10.', e: 'True. 70 dB is 10 times the intensity of 60 dB, and 80 dB is 100 times.', h: 'A logarithmic scale.' },
    uz: { p: 'Har 10 dB ortishi tovush intensivligi 10 baravar ortganini bildiradi.', e: 'Toʻgʻri. 70 dB intensivligi 60 dB dan 10 baravar, 80 dB esa 100 baravar katta.', h: 'Logarifmik shkala.' },
  },
  // 5
  {
    t: 'num', a: 3, u: 'dB', d: 2, tol: 0.02,
    en: { p: 'The intensity of a sound is doubled. By how many decibels does the level rise?', s: ['ΔL = 10 log₁₀(2)', '= 10 × 0.301', '≈ 3 dB'], e: 'Doubling the intensity adds only about 3 dB — which is why two identical machines are not “twice as loud” on the meter.', h: 'ΔL = 10 log₁₀(I₂ / I₁).' },
    uz: { p: 'Tovush intensivligi ikki baravar oshiriladi. Daraja necha detsibelga ortadi?', s: ['ΔL = 10 log₁₀(2)', '= 10 × 0.301', '≈ 3 dB'], e: 'Intensivlikni ikki baravar oshirish atigi taxminan 3 dB qoʻshadi — shuning uchun ikki bir xil mashina oʻlchagichda “ikki baravar baland” emas.', h: 'ΔL = 10 log₁₀(I₂ / I₁).' },
  },
  // 6
  {
    t: 'num', a: 83, u: 'dB', d: 2, tol: 0.01,
    en: { p: 'One machine produces 80 dB at a worker’s position. A second identical machine is switched on next to it. What is the new level?', s: ['Intensity doubles', 'ΔL = 10 log₁₀(2) ≈ 3 dB', 'L = 80 + 3 = 83 dB'], e: 'Two equal sources add their intensities, not their decibels: 80 + 80 = 160 dB would be wildly wrong.', h: 'Double the intensity.' },
    uz: { p: 'Bitta mashina ishchi turgan joyda 80 dB hosil qiladi. Uning yonida ikkinchi bir xil mashina yoqiladi. Yangi daraja qancha?', s: ['Intensivlik ikki baravar ortadi', 'ΔL = 10 log₁₀(2) ≈ 3 dB', 'L = 80 + 3 = 83 dB'], e: 'Ikki teng manba detsibellarini emas, intensivliklarini qoʻshadi: 80 + 80 = 160 dB mutlaqo notoʻgʻri boʻlardi.', h: 'Intensivlikni ikki baravar oshiring.' },
  },
  // 7
  {
    t: 'match', d: 1,
    en: { p: 'Match each sound with its typical level.', pairs: [['Threshold of hearing', '0 dB'], ['A whisper', '30 dB'], ['Normal conversation', '60 dB'], ['Threshold of pain', '120 dB']], e: 'The human ear copes with a range of intensities of a million million (10¹²) — 0 to 120 dB.', h: 'Quietest to loudest.' },
    uz: { p: 'Har bir tovushni uning odatiy darajasi bilan moslang.', pairs: [['Eshitish ostonasi', '0 dB'], ['Pichirlash', '30 dB'], ['Oddiy suhbat', '60 dB'], ['Ogʻriq ostonasi', '120 dB']], e: 'Inson qulogʻi million million (10¹²) baravar intensivlik oraligʻiga — 0 dan 120 dB gacha — bardosh beradi.', h: 'Eng pastdan eng balandgacha.' },
  },
  // 8
  {
    t: 'num', a: 0.001, u: 'W/m²', d: 3,
    en: { p: 'A rock concert is measured at 90 dB. What is the sound intensity? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I = I₀ × 10^(L / 10)', '= 1.0 × 10⁻¹² × 10⁹', '= 1.0 × 10⁻³ W/m², i.e. 0.001 W/m²'], e: 'Working backwards: divide the level by 10 and raise 10 to that power.', h: 'Undo the logarithm.' },
    uz: { p: 'Rok-konsert 90 dB deb oʻlchandi. Tovush intensivligi qancha? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I = I₀ × 10^(L / 10)', '= 1.0 × 10⁻¹² × 10⁹', '= 1.0 × 10⁻³ W/m², yaʼni 0.001 W/m²'], e: 'Teskari hisoblash: darajani 10 ga boʻling va 10 ni shu darajaga koʻtaring.', h: 'Logarifmni bekor qiling.' },
  },
  // 9
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student works out the level of two 60 dB speakers playing together. Which line is wrong?', lines: ['Each speaker gives an intensity of 1.0 × 10⁻⁶ W/m²', 'Together the intensity is 2.0 × 10⁻⁶ W/m²', 'So the level is 60 + 60 = 120 dB', 'Using the formula, L = 10 log₁₀(2.0 × 10⁶) ≈ 63 dB'], e: 'Decibels do not add. The intensities add (line 2), giving about 63 dB — two speakers are only 3 dB louder than one.', h: 'Do decibels add?' },
    uz: { p: 'Oʻquvchi birga chalayotgan ikkita 60 dB karnay darajasini hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['Har bir karnay 1.0 × 10⁻⁶ W/m² intensivlik beradi', 'Birgalikda intensivlik 2.0 × 10⁻⁶ W/m²', 'Demak daraja 60 + 60 = 120 dB', 'Formuladan L = 10 log₁₀(2.0 × 10⁶) ≈ 63 dB'], e: 'Detsibellar qoʻshilmaydi. Intensivliklar qoʻshiladi (2-qator), bu taxminan 63 dB beradi — ikki karnay bittasidan atigi 3 dB baland.', h: 'Detsibellar qoʻshiladimi?' },
  },
  // 10
  {
    t: 'num', a: 6, u: 'dB', d: 3, tol: 0.02,
    en: { p: 'You move twice as far from a small loudspeaker. By how many decibels does the level fall?', s: ['Intensity falls by 2² = 4 (inverse-square law)', 'ΔL = 10 log₁₀(4) = 10 × 0.602', '≈ 6 dB'], e: 'Every doubling of distance from a point source lowers the level by about 6 dB.', h: 'Inverse-square law, then decibels.' },
    uz: { p: 'Kichik karnaydan ikki baravar uzoqlashasiz. Daraja necha detsibelga pasayadi?', s: ['Intensivlik 2² = 4 baravar kamayadi (teskari kvadrat qonuni)', 'ΔL = 10 log₁₀(4) = 10 × 0.602', '≈ 6 dB'], e: 'Nuqtaviy manbadan masofani har ikki baravar oshirish darajani taxminan 6 dB ga pasaytiradi.', h: 'Teskari kvadrat qonuni, soʻng detsibellar.' },
  },
  // 11
  {
    t: 'fill', a: 100, u: '', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A rise of 20 dB means the intensity has been multiplied by ___.', e: '20 dB = 2 lots of 10 dB, so 10 × 10 = 100.', h: 'Each 10 dB is ×10.' },
    uz: { p: 'Gapni toʻldiring.', sen: '20 dB ortish intensivlik ___ baravar ortganini bildiradi.', e: '20 dB = 2 marta 10 dB, demak 10 × 10 = 100.', h: 'Har 10 dB — ×10.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is sound level measured on a logarithmic (decibel) scale rather than in W/m²?', o: ['The ear responds to an enormous range of intensities, and to ratios rather than differences', 'W/m² cannot be measured', 'Logarithms make sounds quieter', 'Decibels measure frequency'], e: 'The loudest bearable sound is about 10¹² times the quietest. A log scale squeezes this into 0–120 dB and roughly matches how we perceive loudness.', h: 'How big is the range?' },
    uz: { p: 'Nima uchun tovush darajasi W/m² da emas, logarifmik (detsibel) shkalada oʻlchanadi?', o: ['Quloq ulkan intensivliklar oraligʻiga va farqlarga emas, nisbatlarga javob beradi', 'W/m² ni oʻlchab boʻlmaydi', 'Logarifmlar tovushlarni pasaytiradi', 'Detsibellar chastotani oʻlchaydi'], e: 'Chidab boʻladigan eng baland tovush eng pastidan taxminan 10¹² baravar katta. Logarifmik shkala buni 0–120 dB ga siqadi va balandlikni qanday his qilishimizga taxminan mos keladi.', h: 'Oraliq qanchalik katta?' },
  },
  // 13
  {
    t: 'num', a: 1, u: 'W/m²', d: 2,
    en: { p: 'What intensity corresponds to the threshold of pain, 120 dB? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I = I₀ × 10^(L / 10)', '= 1.0 × 10⁻¹² × 10¹²', '= 1 W/m²'], e: 'Just one watt per square metre is painful — a measure of how sensitive the ear is.', h: '120 / 10 = 12.' },
    uz: { p: 'Ogʻriq ostonasi 120 dB ga qanday intensivlik mos keladi? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I = I₀ × 10^(L / 10)', '= 1.0 × 10⁻¹² × 10¹²', '= 1 W/m²'], e: 'Kvadrat metrga atigi bir vatt ogʻriq keltiradi — bu quloq qanchalik sezgir ekanining oʻlchovi.', h: '120 / 10 = 12.' },
  },
  // 14
  {
    t: 'tf', a: false, d: 1,
    en: { p: '0 dB means there is no sound at all.', e: 'False. 0 dB is the threshold of hearing. Negative decibel levels are possible for sounds quieter than this.', h: 'It is a reference, not zero sound.' },
    uz: { p: '0 dB umuman tovush yoʻqligini bildiradi.', e: 'Notoʻgʻri. 0 dB — eshitish ostonasi. Bundan past tovushlar uchun manfiy detsibel darajalari ham boʻlishi mumkin.', h: 'Bu tayanch qiymat, nol tovush emas.' },
  },
  // 15
  {
    t: 'num', a: 100000, u: '', d: 2,
    en: { p: 'A concert at 110 dB is compared with a conversation at 60 dB. How many times greater is the concert’s intensity?', s: ['ΔL = 110 − 60 = 50 dB', 'Ratio = 10^(50 / 10) = 10⁵', '= 100 000'], e: 'A 50 dB difference is a factor of a hundred thousand in intensity.', h: 'Each 10 dB is a factor of 10.' },
    uz: { p: '110 dB dagi konsert 60 dB dagi suhbat bilan solishtiriladi. Konsert intensivligi necha baravar katta?', s: ['ΔL = 110 − 60 = 50 dB', 'Nisbat = 10^(50 / 10) = 10⁵', '= 100 000'], e: '50 dB farq intensivlikda yuz ming baravar farqni bildiradi.', h: 'Har 10 dB — 10 baravar.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Ear defenders reduce the sound level by 30 dB. By what factor do they reduce the intensity reaching the ear?', o: ['1000', '30', '300', '3'], e: '30 dB = 3 lots of 10 dB, so the intensity falls by 10 × 10 × 10 = 1000.', h: 'Each 10 dB is ×10.' },
    uz: { p: 'Quloqchinlar tovush darajasini 30 dB ga pasaytiradi. Ular qulogʻga yetib boradigan intensivlikni necha baravar kamaytiradi?', o: ['1000', '30', '300', '3'], e: '30 dB = 3 marta 10 dB, demak intensivlik 10 × 10 × 10 = 1000 baravar kamayadi.', h: 'Har 10 dB — ×10.' },
  },
  // 17
  {
    t: 'num', a: 75, u: 'dB', d: 3, tol: 0.01,
    en: { p: 'Traffic noise at a roadside has an intensity of 3.2 × 10⁻⁵ W/m². What is its level? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I / I₀ = 3.2 × 10⁷', 'L = 10 log₁₀(3.2 × 10⁷) = 10 × 7.51', '≈ 75 dB'], e: 'Busy traffic is around 70–80 dB — loud enough to make conversation difficult.', h: 'log₁₀(3.2 × 10⁷) = 7 + log₁₀ 3.2.' },
    uz: { p: 'Yoʻl chetidagi transport shovqini intensivligi 3.2 × 10⁻⁵ W/m². Uning darajasi qancha? (I₀ = 1.0 × 10⁻¹² W/m²)', s: ['I / I₀ = 3.2 × 10⁷', 'L = 10 log₁₀(3.2 × 10⁷) = 10 × 7.51', '≈ 75 dB'], e: 'Gavjum transport taxminan 70–80 dB — suhbatni qiyinlashtirish uchun yetarlicha baland.', h: 'log₁₀(3.2 × 10⁷) = 7 + log₁₀ 3.2.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are prolonged sounds above about 85 dB a health concern?', o: ['They can permanently damage the hair cells in the inner ear, causing hearing loss', 'They raise body temperature', 'They damage the eardrum instantly', 'They are only a concern at night'], e: 'Workplaces limit daily exposure above 85 dB. Every extra 3 dB doubles the intensity and halves the safe listening time.', h: 'The inner ear.' },
    uz: { p: 'Nima uchun taxminan 85 dB dan yuqori uzoq davom etadigan tovushlar sogʻliq uchun xavfli?', o: ['Ular ichki quloqdagi tukli hujayralarga doimiy zarar yetkazib, eshitish qobiliyatini pasaytirishi mumkin', 'Ular tana haroratini oshiradi', 'Ular quloq pardasini darhol shikastlaydi', 'Ular faqat tunda xavfli'], e: 'Ish joylari 85 dB dan yuqori kunlik taʼsirni cheklaydi. Har qoʻshimcha 3 dB intensivlikni ikki baravar oshiradi va xavfsiz tinglash vaqtini ikki baravar qisqartiradi.', h: 'Ichki quloq.' },
  },
  // 19
  {
    t: 'num', a: 80, u: 'dB', d: 3, tol: 0.01,
    en: { p: 'One person talking gives 60 dB at the centre of a hall. If 100 people talk equally loudly, what is the level?', s: ['Intensity is multiplied by 100', 'ΔL = 10 log₁₀(100) = 20 dB', 'L = 60 + 20 = 80 dB'], e: 'A hundred voices are only 20 dB louder than one — a crowded room at 80 dB.', h: '×100 in intensity is +20 dB.' },
    uz: { p: 'Bir kishining gapirishi zal markazida 60 dB beradi. Agar 100 kishi bir xil balandlikda gapirsa, daraja qancha?', s: ['Intensivlik 100 baravar ortadi', 'ΔL = 10 log₁₀(100) = 20 dB', 'L = 60 + 20 = 80 dB'], e: 'Yuzta ovoz bittasidan atigi 20 dB baland — 80 dB dagi gavjum xona.', h: 'Intensivlikda ×100 — +20 dB.' },
  },
  // 20
  {
    t: 'num', a: 64, u: 'dB', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a sound-level meter reads 76 dB at 1.0 m from a small speaker outdoors. What should it read at 4.0 m if the inverse-square law holds?', s: ['Intensity falls by 4² = 16', 'Drop = 10 log₁₀(16) ≈ 12 dB', 'L = 76 − 12 = 64 dB'], e: 'Every doubling of distance takes off about 6 dB, so two doublings take off about 12 dB. A reading well above 64 dB would suggest reflections or background noise.', h: 'Find the intensity factor, then convert to dB.' },
    uz: { p: 'Amaliy: tovush darajasi oʻlchagichi ochiq havoda kichik karnaydan 1.0 m masofada 76 dB koʻrsatadi. Teskari kvadrat qonuni bajarilsa, u 4.0 m da qancha koʻrsatishi kerak?', s: ['Intensivlik 4² = 16 baravar kamayadi', 'Pasayish = 10 log₁₀(16) ≈ 12 dB', 'L = 76 − 12 = 64 dB'], e: 'Masofani har ikki baravar oshirish taxminan 6 dB olib tashlaydi, demak ikki marta oshirish taxminan 12 dB olib tashlaydi. 64 dB dan ancha yuqori koʻrsatkich qaytishlar yoki fon shovqinidan dalolat beradi.', h: 'Intensivlik koʻpaytuvchisini toping, soʻng dB ga aylantiring.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: indoors, your sound-level readings drop much less with distance than the inverse-square law predicts. What is the most likely reason?', o: ['Sound reflected from the walls, floor and ceiling adds to the direct sound', 'The meter is broken', 'Sound travels faster indoors', 'The inverse-square law does not apply to sound'], e: 'In a room, reflections fill the space with sound, so far from the speaker the reflected sound dominates. Testing outdoors, away from walls, removes this.', h: 'Where else does the sound go?' },
    uz: { p: 'Amaliy: xona ichida tovush darajasi koʻrsatkichlaringiz teskari kvadrat qonuni bashorat qilganidan ancha kamroq pasayadi. Eng ehtimoliy sabab nima?', o: ['Devorlar, pol va shiftdan qaytgan tovush toʻgʻridan-toʻgʻri tovushga qoʻshiladi', 'Oʻlchagich buzilgan', 'Xona ichida tovush tezroq tarqaladi', 'Teskari kvadrat qonuni tovushga tatbiq etilmaydi'], e: 'Xonada qaytishlar fazoni tovush bilan toʻldiradi, shuning uchun karnaydan uzoqda qaytgan tovush ustun keladi. Devorlardan uzoqda, ochiq havoda sinash buni yoʻqotadi.', h: 'Tovush yana qayerga ketadi?' },
  },
  // 22
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A 50 dB sound has twice the intensity of a 25 dB sound.', e: 'False. The difference is 25 dB, which is a factor of 10^2.5 ≈ 316 in intensity.', h: 'Decibels are logarithmic.' },
    uz: { p: '50 dB tovushning intensivligi 25 dB tovushnikidan ikki baravar katta.', e: 'Notoʻgʻri. Farq 25 dB, bu intensivlikda 10^2.5 ≈ 316 baravar.', h: 'Detsibellar logarifmik.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Many sound meters measure in dB(A). What does the “A” weighting do?', o: ['It adjusts the reading to match the ear’s different sensitivity at different frequencies', 'It doubles the reading', 'It measures only very low notes', 'It ignores loud sounds'], e: 'The ear is most sensitive around 2–5 kHz and less so to very low or very high notes; dB(A) weights the reading accordingly.', h: 'The ear is not equally sensitive to all pitches.' },
    uz: { p: 'Koʻp tovush oʻlchagichlari dB(A) da oʻlchaydi. “A” tortish nima qiladi?', o: ['U koʻrsatkichni quloqning turli chastotalardagi turli sezgirligiga moslaydi', 'U koʻrsatkichni ikki baravar oshiradi', 'U faqat juda past notalarni oʻlchaydi', 'U baland tovushlarni eʼtiborsiz qoldiradi'], e: 'Quloq taxminan 2–5 kHz atrofida eng sezgir, juda past yoki juda yuqori notalarga kamroq sezgir; dB(A) koʻrsatkichni shunga mos tortadi.', h: 'Quloq barcha ohanglarga bir xil sezgir emas.' },
  },
  // 24
  {
    t: 'num', a: 10, u: '', d: 2,
    en: { p: 'A new washing machine is advertised as 10 dB quieter than an old one. By what factor is its sound intensity smaller?', s: ['ΔL = 10 dB', 'Ratio = 10^(10 / 10)', '= 10'], e: 'Only a tenth of the sound intensity, although to the ear it seems roughly half as loud.', h: '10 dB is a factor of 10.' },
    uz: { p: 'Yangi kir yuvish mashinasi eskisidan 10 dB jimroq deb reklama qilinadi. Uning tovush intensivligi necha baravar kichik?', s: ['ΔL = 10 dB', 'Nisbat = 10^(10 / 10)', '= 10'], e: 'Tovush intensivligining atigi oʻndan biri, garchi quloqqa u taxminan yarim baland tuyulsa-da.', h: '10 dB — 10 baravar.' },
  },
  // 25
  {
    t: 'order', d: 2,
    en: { p: 'Put these sounds in order from quietest to loudest.', items: ['Rustling leaves (20 dB)', 'Quiet office (50 dB)', 'Busy street (80 dB)', 'Jet engine at 30 m (140 dB)'], e: 'From 20 dB to 140 dB is 120 dB — an intensity range of a million million.', h: 'Compare the decibel numbers.' },
    uz: { p: 'Bu tovushlarni eng pastdan eng balandgacha tartiblang.', items: ['Barglar shitirlashi (20 dB)', 'Tinch ofis (50 dB)', 'Gavjum koʻcha (80 dB)', '30 m dagi reaktiv dvigatel (140 dB)'], e: '20 dB dan 140 dB gacha — 120 dB, bu million million baravar intensivlik oraligʻi.', h: 'Detsibel sonlarini solishtiring.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The decibel scale is logarithmic.', e: 'True. Equal steps in decibels are equal ratios of intensity.', h: 'Ratios, not differences.' },
    uz: { p: 'Detsibel shkalasi logarifmik.', e: 'Toʻgʻri. Detsibellardagi teng qadamlar intensivlikning teng nisbatlaridir.', h: 'Farqlar emas, nisbatlar.' },
  },
]);

export const wDecibels: Lesson = {
  id: 'w-decibels',
  title: 'Sound Level and Decibels',
  tagline: 'Measuring loudness on a scale of ratios',
  level: 3,
  hook: 'Your ear can hear a pin drop and survive a jet engine — a range of a million million in intensity. How can a single scale fit both on a number line from 0 to 140?',
  teaser: 'Next time: how air in a pipe makes music.',
  concepts: [
    { heading: 'A huge range', body: 'The quietest audible sound has intensity **I₀ = 1.0 × 10⁻¹² W/m²**; the threshold of pain is about **1 W/m²**. That is a factor of 10¹². Our ears respond to **ratios** of intensity, so we use a **logarithmic** scale.' },
    { heading: 'The decibel', body: 'Sound level **L = 10 log₁₀(I / I₀)**, in **decibels (dB)**. The threshold of hearing is **0 dB**, conversation about **60 dB**, the threshold of pain about **120 dB**.' },
    { heading: 'Working with decibels', body: 'Each **+10 dB** multiplies the intensity by **10**; **+3 dB** doubles it. Decibels **do not add**: two 80 dB machines give **83 dB**. Doubling your distance from a point source lowers the level by about **6 dB**.' },
    { heading: 'Protecting hearing', body: 'Long exposure above about **85 dB** can permanently damage the hair cells of the inner ear. Every extra 3 dB halves the safe time. Meters often read in **dB(A)**, weighted to match the ear’s sensitivity at different pitches.' },
  ],
  formulas: [
    {
      name: 'Sound level in decibels',
      expr: 'L = 10 log₁₀(I / I₀)',
      vars: [
        { sym: 'L', meaning: 'sound level', unit: 'dB' },
        { sym: 'I', meaning: 'sound intensity', unit: 'W/m²' },
        { sym: 'I₀', meaning: 'threshold of hearing, 1.0 × 10⁻¹² W/m²', unit: 'W/m²' },
      ],
      note: 'Inverse: I = I₀ × 10^(L/10). +10 dB → ×10 intensity; +3 dB → ×2.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Turn up the amplitude: the intensity grows as the square of the amplitude, but the decibel level rises only by equal steps for each tenfold increase.' },
  worked: {
    title: 'Two machines and a step back',
    steps: ['One machine: 80 dB, so I = 10⁻¹² × 10⁸ = 1.0 × 10⁻⁴ W/m²', 'Two machines: I = 2.0 × 10⁻⁴ W/m², L = 80 + 10 log₁₀ 2 ≈ 83 dB', 'Step back to twice the distance: intensity ÷ 4, level − 6 dB', 'New level ≈ 77 dB'],
  },
  objectives: ['Calculate sound levels from intensities using L = 10 log₁₀(I / I₀)', 'Convert decibel differences into intensity ratios', 'Combine sources and distances correctly, and relate sound levels to hearing safety'],
  realWorld: 'Airports map noise contours in decibels around their runways, and planning rules use these maps to decide where homes and schools may be built.',
  questions: dbQs.questions,
  review: ['L = 10 log₁₀(I / I₀), I₀ = 1.0 × 10⁻¹² W/m².', '+10 dB is ×10 intensity; +3 dB is ×2.', 'Add intensities, not decibels.', 'Above about 85 dB, long exposure damages hearing.'],
};

export const wDecibelsUz: LessonPack = {
  c: [
    ['Ulkan oraliq', 'Eshitiladigan eng past tovush intensivligi **I₀ = 1.0 × 10⁻¹² W/m²**; ogʻriq ostonasi taxminan **1 W/m²**. Bu 10¹² baravar farq. Quloqlarimiz intensivlik **nisbatlariga** javob beradi, shuning uchun **logarifmik** shkaladan foydalanamiz.'],
    ['Detsibel', 'Tovush darajasi **L = 10 log₁₀(I / I₀)**, **detsibellarda (dB)**. Eshitish ostonasi **0 dB**, suhbat taxminan **60 dB**, ogʻriq ostonasi taxminan **120 dB**.'],
    ['Detsibellar bilan ishlash', 'Har **+10 dB** intensivlikni **10** baravar oshiradi; **+3 dB** uni ikki baravar oshiradi. Detsibellar **qoʻshilmaydi**: ikkita 80 dB mashina **83 dB** beradi. Nuqtaviy manbadan masofani ikki baravar oshirish darajani taxminan **6 dB** ga pasaytiradi.'],
    ['Eshitishni himoya qilish', 'Taxminan **85 dB** dan yuqori uzoq taʼsir ichki quloqning tukli hujayralariga doimiy zarar yetkazishi mumkin. Har qoʻshimcha 3 dB xavfsiz vaqtni ikki baravar qisqartiradi. Oʻlchagichlar koʻpincha quloqning turli ohanglardagi sezgirligiga moslab tortilgan **dB(A)** da oʻlchaydi.'],
  ],
  f: [{ n: 'Detsibellardagi tovush darajasi', v: ['tovush darajasi', 'tovush intensivligi', 'eshitish ostonasi, 1.0 × 10⁻¹² W/m²'], note: 'Teskarisi: I = I₀ × 10^(L/10). +10 dB → intensivlik ×10; +3 dB → ×2.' }],
  cap: 'Amplitudani oshiring: intensivlik amplituda kvadrati kabi oʻsadi, lekin detsibel darajasi har oʻn baravar ortishda faqat teng qadamlar bilan koʻtariladi.',
  w: { t: 'Ikki mashina va bir qadam orqaga', s: ['Bitta mashina: 80 dB, demak I = 10⁻¹² × 10⁸ = 1.0 × 10⁻⁴ W/m²', 'Ikki mashina: I = 2.0 × 10⁻⁴ W/m², L = 80 + 10 log₁₀ 2 ≈ 83 dB', 'Ikki baravar masofaga chekinish: intensivlik ÷ 4, daraja − 6 dB', 'Yangi daraja ≈ 77 dB'] },
  obj: ['L = 10 log₁₀(I / I₀) yordamida intensivliklardan tovush darajalarini hisoblash', 'Detsibel farqlarini intensivlik nisbatlariga aylantirish', 'Manbalar va masofalarni toʻgʻri birlashtirish, tovush darajalarini eshitish xavfsizligi bilan bogʻlash'],
  rw: 'Aeroportlar uchish-qoʻnish yoʻlaklari atrofidagi shovqin konturlarini detsibellarda xaritaga tushiradi va shaharsozlik qoidalari uylar va maktablar qayerda qurilishi mumkinligini shu xaritalar asosida hal qiladi.',
  r: ['L = 10 log₁₀(I / I₀), I₀ = 1.0 × 10⁻¹² W/m².', '+10 dB — intensivlik ×10; +3 dB — ×2.', 'Detsibellarni emas, intensivliklarni qoʻshing.', 'Taxminan 85 dB dan yuqori uzoq taʼsir eshitishga zarar yetkazadi.'],
  hk: 'Qulogʻingiz igna tushishini eshita oladi va reaktiv dvigatelga bardosh beradi — intensivlikda million million baravar oraliq. Qanday qilib bitta shkala ikkalasini 0 dan 140 gacha sonlar chizigʻiga sigʻdira oladi?',
  tz: 'Keyingi safar: quvurdagi havo qanday qilib musiqa yaratadi.',
  q: dbQs.uz,
};

export const NEW_WAVES_5 = [
  { unitId: 'waves-u2', lesson: wDoppler, uz: wDopplerUz, title: 'Doppler effekti', tagline: 'Nima uchun oʻtib ketayotgan sirena ohangini oʻzgartiradi', prediction: { en: 'An ambulance drives past with its siren on. Do you think the siren itself changes its note, or only what you hear?', uz: 'Tez yordam mashinasi sirenasini chalib oʻtib ketadi. Sizningcha, sirenaning oʻzi notasini oʻzgartiradimi yoki faqat siz eshitgan narsami?' } },
  { unitId: 'waves-u2', lesson: wBeats, uz: wBeatsUz, title: 'Tepkilar', tagline: 'Ikki nota deyarli bir xil sozlanganda', prediction: { en: 'Two tuning forks are almost the same pitch. What do you think you will hear when they sound together?', uz: 'Ikki kamerton ohangi deyarli bir xil. Sizningcha, ular birga yangraganda nimani eshitasiz?' } },
  { unitId: 'waves-u2', lesson: wDecibels, uz: wDecibelsUz, title: 'Tovush darajasi va detsibellar', tagline: 'Balandlikni nisbatlar shkalasida oʻlchash', prediction: { en: 'One machine makes 80 dB. A second identical machine is switched on. Do you think the level becomes 160 dB, 83 dB or 80 dB?', uz: 'Bitta mashina 80 dB hosil qiladi. Ikkinchi bir xil mashina yoqiladi. Sizningcha, daraja 160 dB, 83 dB yoki 80 dB boʻladimi?' } },
];
