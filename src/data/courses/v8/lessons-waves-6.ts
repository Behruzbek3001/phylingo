import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 6 (unit “Superposition and Sound”): pipes, strings, the speed of sound. */

// ─────────────────────────────── Sound in Pipes ───────────────────────────────

const pipeQs = bank('w-pipes', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does a flute or an organ pipe make a note?', o: ['A standing sound wave is set up in the air column inside the pipe', 'The metal of the pipe vibrates like a bell', 'Air rushes out at the speed of sound', 'The player hums into it'], e: 'The air column resonates at frequencies that fit a whole pattern of nodes and antinodes inside the pipe.', h: 'Standing waves in air.' },
    uz: { p: 'Nay yoki organ quvuri notani qanday hosil qiladi?', o: ['Quvur ichidagi havo ustunida turgʻun tovush toʻlqini hosil boʻladi', 'Quvur metali qoʻngʻiroq kabi tebranadi', 'Havo tovush tezligida otilib chiqadi', 'Ijrochi unga gʻoʻngʻillaydi'], e: 'Havo ustuni quvur ichiga tugun va doʻngliklarning butun naqshi sigʻadigan chastotalarda rezonanslanadi.', h: 'Havodagi turgʻun toʻlqinlar.' },
  },
  // 2
  {
    t: 'match', d: 2,
    en: { p: 'Match each end of a pipe with what happens there in the standing wave.', pairs: [['Open end', 'displacement antinode (air moves most)'], ['Closed end', 'displacement node (air cannot move)'], ['Distance from node to next antinode', 'a quarter of a wavelength'], ['Distance between neighbouring nodes', 'half a wavelength']], e: 'Air at a closed end is stopped by the wall; at an open end it moves freely.', h: 'Can the air move at a wall?' },
    uz: { p: 'Quvurning har bir uchini turgʻun toʻlqinda u yerda sodir boʻladigan hodisa bilan moslang.', pairs: [['Ochiq uch', 'siljish doʻngligi (havo eng koʻp harakatlanadi)'], ['Yopiq uch', 'siljish tuguni (havo harakatlana olmaydi)'], ['Tugundan keyingi doʻnglikkacha masofa', 'toʻlqin uzunligining choragi'], ['Qoʻshni tugunlar orasidagi masofa', 'toʻlqin uzunligining yarmi']], e: 'Yopiq uchdagi havoni devor toʻxtatadi; ochiq uchda u erkin harakatlanadi.', h: 'Devor yonida havo harakatlana oladimi?' },
  },
  // 3
  {
    t: 'num', a: 340, u: 'Hz', d: 2,
    en: { p: 'A pipe closed at one end is 0.25 m long. Sound travels at 340 m/s. What is its fundamental frequency?', s: ['Fundamental: L = λ/4, so λ = 4L = 1.0 m', 'f₁ = v / (4L) = 340 / 1.0', '= 340 Hz'], e: 'The simplest pattern in a closed pipe has a node at the closed end and an antinode at the open end: a quarter wavelength.', h: 'Closed pipe: λ = 4L.' },
    uz: { p: 'Bir uchi yopiq quvur uzunligi 0.25 m. Tovush 340 m/s tezlikda tarqaladi. Uning asosiy chastotasi qancha?', s: ['Asosiy ton: L = λ/4, demak λ = 4L = 1.0 m', 'f₁ = v / (4L) = 340 / 1.0', '= 340 Hz'], e: 'Yopiq quvurdagi eng oddiy naqshda yopiq uchda tugun, ochiq uchda doʻnglik boʻladi: toʻlqin uzunligining choragi.', h: 'Yopiq quvur: λ = 4L.' },
  },
  // 4
  {
    t: 'num', a: 340, u: 'Hz', d: 2,
    en: { p: 'A pipe open at both ends is 0.50 m long (v = 340 m/s). What is its fundamental frequency?', s: ['Fundamental: L = λ/2, so λ = 2L = 1.0 m', 'f₁ = v / (2L) = 340 / 1.0', '= 340 Hz'], e: 'An open pipe has antinodes at both ends; the simplest pattern fits half a wavelength. It needs twice the length of a closed pipe for the same note.', h: 'Open pipe: λ = 2L.' },
    uz: { p: 'Ikki uchi ochiq quvur uzunligi 0.50 m (v = 340 m/s). Uning asosiy chastotasi qancha?', s: ['Asosiy ton: L = λ/2, demak λ = 2L = 1.0 m', 'f₁ = v / (2L) = 340 / 1.0', '= 340 Hz'], e: 'Ochiq quvurning ikkala uchida doʻnglik boʻladi; eng oddiy naqshga yarim toʻlqin uzunligi sigʻadi. Bir xil nota uchun unga yopiq quvurdan ikki baravar uzunlik kerak.', h: 'Ochiq quvur: λ = 2L.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A pipe closed at one end produces only odd harmonics (1st, 3rd, 5th…).', e: 'True. The closed end must be a node and the open end an antinode, so only odd numbers of quarter-wavelengths fit: f, 3f, 5f…', h: 'Odd numbers of quarter-wavelengths.' },
    uz: { p: 'Bir uchi yopiq quvur faqat toq garmonikalarni (1-, 3-, 5-…) hosil qiladi.', e: 'Toʻgʻri. Yopiq uch tugun, ochiq uch doʻnglik boʻlishi kerak, shuning uchun faqat toq sondagi chorak toʻlqin uzunliklari sigʻadi: f, 3f, 5f…', h: 'Toq sondagi chorak toʻlqin uzunliklari.' },
  },
  // 6
  {
    t: 'num', a: 1020, u: 'Hz', d: 2,
    en: { p: 'A closed pipe has a fundamental of 340 Hz. What is the frequency of the next harmonic it can produce?', s: ['Closed pipe: only odd harmonics', 'Next harmonic = 3 × f₁ = 3 × 340', '= 1020 Hz'], e: 'The 2nd harmonic (680 Hz) is missing: a closed pipe cannot have a node at one end and a node at the other.', h: 'Skip the even ones.' },
    uz: { p: 'Yopiq quvurning asosiy chastotasi 340 Hz. U hosil qila oladigan keyingi garmonika chastotasi qancha?', s: ['Yopiq quvur: faqat toq garmonikalar', 'Keyingi garmonika = 3 × f₁ = 3 × 340', '= 1020 Hz'], e: '2-garmonika (680 Hz) yoʻq: yopiq quvurda bir uchda tugun va ikkinchi uchda ham tugun boʻla olmaydi.', h: 'Juftlarini oʻtkazib yuboring.' },
  },
  // 7
  {
    t: 'num', a: 680, u: 'Hz', d: 2,
    en: { p: 'An open pipe has a fundamental of 340 Hz. What is its second harmonic?', s: ['Open pipe: all harmonics, fₙ = n f₁', 'f₂ = 2 × 340', '= 680 Hz'], e: 'Open pipes produce every harmonic, which gives them a brighter, fuller tone than closed pipes.', h: 'Open: every whole number.' },
    uz: { p: 'Ochiq quvurning asosiy chastotasi 340 Hz. Uning ikkinchi garmonikasi qancha?', s: ['Ochiq quvur: barcha garmonikalar, fₙ = n f₁', 'f₂ = 2 × 340', '= 680 Hz'], e: 'Ochiq quvurlar har bir garmonikani hosil qiladi, bu ularga yopiq quvurlarnikidan yorqinroq, toʻliqroq ohang beradi.', h: 'Ochiq: har bir butun son.' },
  },
  // 8
  {
    t: 'num', a: 0.332, u: 'm', d: 2, tol: 0.02,
    en: { p: 'How long must a closed pipe be to have a fundamental of 256 Hz? (v = 340 m/s)', s: ['f₁ = v / (4L), so L = v / (4 f₁)', '= 340 / (4 × 256) = 340 / 1024', '≈ 0.332 m'], e: 'About a third of a metre — the length of a long test tube.', h: 'Rearrange for L.' },
    uz: { p: 'Asosiy chastotasi 256 Hz boʻlishi uchun yopiq quvur qancha uzun boʻlishi kerak? (v = 340 m/s)', s: ['f₁ = v / (4L), demak L = v / (4 f₁)', '= 340 / (4 × 256) = 340 / 1024', '≈ 0.332 m'], e: 'Taxminan uchdan bir metr — uzun probirka uzunligi.', h: 'L uchun ifodalang.' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do longer organ pipes play lower notes?', o: ['A longer pipe fits a longer wavelength, and with the same speed of sound that means a lower frequency', 'Longer pipes hold more air, which slows the sound', 'Longer pipes are made of thicker metal', 'Air escapes from long pipes'], e: 'f = v / λ, and λ is set by the length of the pipe. Organ pipes range from a few centimetres to about 10 m.', h: 'λ ∝ L.' },
    uz: { p: 'Nima uchun uzunroq organ quvurlari pastroq notalarni chaladi?', o: ['Uzunroq quvurga uzunroq toʻlqin uzunligi sigʻadi, tovush tezligi bir xil boʻlsa, bu pastroq chastotani bildiradi', 'Uzunroq quvurlarda koʻproq havo bor, bu tovushni sekinlashtiradi', 'Uzunroq quvurlar qalinroq metalldan yasalgan', 'Uzun quvurlardan havo chiqib ketadi'], e: 'f = v / λ, λ esa quvur uzunligi bilan belgilanadi. Organ quvurlari bir necha santimetrdan taxminan 10 m gacha boʻladi.', h: 'λ ∝ L.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student finds the fundamental of a 0.50 m pipe closed at one end (v = 340 m/s). Which line is wrong?', lines: ['The closed end is a node and the open end an antinode', 'So the pipe holds half a wavelength: λ = 2L = 1.0 m', 'f = v / λ', 'f = 340 / 1.0 = 340 Hz'], e: 'From node to antinode is a QUARTER wavelength: λ = 4L = 2.0 m, so f = 340 / 2.0 = 170 Hz.', h: 'Node to antinode is how much of a wavelength?' },
    uz: { p: 'Oʻquvchi bir uchi yopiq 0.50 m quvurning asosiy chastotasini topadi (v = 340 m/s). Qaysi qator notoʻgʻri?', lines: ['Yopiq uch tugun, ochiq uch esa doʻnglik', 'Demak quvurga yarim toʻlqin uzunligi sigʻadi: λ = 2L = 1.0 m', 'f = v / λ', 'f = 340 / 1.0 = 340 Hz'], e: 'Tugundan doʻnglikkacha — toʻlqin uzunligining CHORAGI: λ = 4L = 2.0 m, demak f = 340 / 2.0 = 170 Hz.', h: 'Tugundan doʻnglikkacha toʻlqin uzunligining qancha qismi?' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A clarinet behaves roughly like a pipe closed at one end, while a flute is open at both ends. Why does a clarinet sound so different from a flute playing the same note?', o: ['The clarinet’s tone lacks the even harmonics, so the mix of frequencies — the timbre — is different', 'The clarinet is always louder', 'The flute plays at a different speed of sound', 'The clarinet produces no harmonics'], e: 'Timbre depends on which harmonics are present and how strong they are. Missing even harmonics give the clarinet its hollow, woody tone.', h: 'Which harmonics can each produce?' },
    uz: { p: 'Klarnet taxminan bir uchi yopiq quvur kabi ishlaydi, nay esa ikkala uchi ochiq. Nima uchun bir xil notani chalayotgan klarnet naydan juda farq qiladi?', o: ['Klarnet ohangida juft garmonikalar yoʻq, shuning uchun chastotalar aralashmasi — tembr — boshqacha', 'Klarnet doim balandroq', 'Nay boshqa tovush tezligida chaladi', 'Klarnet garmonikalar hosil qilmaydi'], e: 'Tembr qaysi garmonikalar mavjudligi va ular qanchalik kuchli ekaniga bogʻliq. Juft garmonikalarning yoʻqligi klarnetga boʻgʻiq, yogʻochsimon ohang beradi.', h: 'Har biri qaysi garmonikalarni hosil qila oladi?' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the frequencies a 0.25 m closed pipe can produce in order, lowest first (v = 340 m/s).', items: ['340 Hz', '1020 Hz', '1700 Hz', '2380 Hz'], e: 'Odd multiples of 340 Hz: 1, 3, 5 and 7 times the fundamental.', h: 'f, 3f, 5f, 7f.' },
    uz: { p: '0.25 m yopiq quvur hosil qila oladigan chastotalarni eng pastidan boshlab tartiblang (v = 340 m/s).', items: ['340 Hz', '1020 Hz', '1700 Hz', '2380 Hz'], e: '340 Hz ning toq karralilari: asosiy chastotaning 1, 3, 5 va 7 baravari.', h: 'f, 3f, 5f, 7f.' },
  },
  // 13
  {
    t: 'fill', a: 2, u: 'm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'The fundamental of an open pipe 1.0 m long has a wavelength of ___ m.', e: 'Open pipe fundamental: λ = 2L = 2 × 1.0 = 2 m.', h: 'λ = 2L.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Uzunligi 1.0 m boʻlgan ochiq quvur asosiy tonining toʻlqin uzunligi ___ m.', e: 'Ochiq quvur asosiy toni: λ = 2L = 2 × 1.0 = 2 m.', h: 'λ = 2L.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'On a hot day, the pipes of an organ play slightly sharp (higher). Why?', o: ['Sound travels faster in warmer air, and with the same wavelength f = v / λ rises', 'The pipes shrink in the heat', 'Hot air is denser', 'The organist plays faster'], e: 'The pipe lengths barely change, so λ is fixed; the speed of sound rises by about 0.6 m/s per °C, raising every note.', h: 'What changes with temperature?' },
    uz: { p: 'Issiq kunda organ quvurlari biroz baland (ingichka) chaladi. Nima uchun?', o: ['Iliqroq havoda tovush tezroq tarqaladi, toʻlqin uzunligi bir xil boʻlsa f = v / λ ortadi', 'Quvurlar issiqda qisqaradi', 'Issiq havo zichroq', 'Organchi tezroq chaladi'], e: 'Quvur uzunliklari deyarli oʻzgarmaydi, shuning uchun λ oʻzgarmas; tovush tezligi har °C ga taxminan 0.6 m/s ga ortib, har bir notani koʻtaradi.', h: 'Harorat bilan nima oʻzgaradi?' },
  },
  // 15
  {
    t: 'num', a: 170, u: 'Hz', d: 2,
    en: { p: 'A pipe closed at one end is 0.50 m long (v = 340 m/s). What is its fundamental frequency?', s: ['λ = 4L = 2.0 m', 'f₁ = v / λ = 340 / 2.0', '= 170 Hz'], e: 'Closing one end of a 0.50 m open pipe drops its fundamental by an octave, from 340 Hz to 170 Hz.', h: 'Closed pipe: λ = 4L.' },
    uz: { p: 'Bir uchi yopiq quvur uzunligi 0.50 m (v = 340 m/s). Uning asosiy chastotasi qancha?', s: ['λ = 4L = 2.0 m', 'f₁ = v / λ = 340 / 2.0', '= 170 Hz'], e: '0.50 m ochiq quvurning bir uchini yopish uning asosiy tonini bir oktavaga, 340 Hz dan 170 Hz gacha pasaytiradi.', h: 'Yopiq quvur: λ = 4L.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'In a standing wave in a pipe, the air at an antinode does not move.', e: 'False. At a displacement antinode the air moves the most; at a node it does not move at all.', h: 'Antinode = maximum movement.' },
    uz: { p: 'Quvurdagi turgʻun toʻlqinda doʻnglikdagi havo harakatlanmaydi.', e: 'Notoʻgʻri. Siljish doʻngligida havo eng koʻp harakatlanadi; tugunda esa umuman harakatlanmaydi.', h: 'Doʻnglik = eng katta harakat.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Blowing across the top of a bottle makes a note. What happens to the note as you add water?', o: ['It rises, because the air column gets shorter', 'It falls, because the bottle is heavier', 'It stays the same', 'It disappears completely'], e: 'The water shortens the closed air column, so it fits a shorter wavelength and the frequency rises.', h: 'Shorter air column.' },
    uz: { p: 'Shishaning ogʻzi ustidan puflash nota hosil qiladi. Suv qoʻshganingizda nota qanday oʻzgaradi?', o: ['U koʻtariladi, chunki havo ustuni qisqaradi', 'U pasayadi, chunki shisha ogʻirroq', 'U oʻzgarmaydi', 'U butunlay yoʻqoladi'], e: 'Suv yopiq havo ustunini qisqartiradi, shuning uchun unga qisqaroq toʻlqin uzunligi sigʻadi va chastota ortadi.', h: 'Qisqaroq havo ustuni.' },
  },
  // 18
  {
    t: 'num', a: 0.17, u: 'm', d: 3,
    en: { p: 'A closed bottle neck-and-air column resonates at 500 Hz (v = 340 m/s). Treating it as a simple closed pipe, how long is the air column?', s: ['L = v / (4 f)', '= 340 / (4 × 500) = 340 / 2000', '= 0.17 m'], e: 'A 17 cm air column — a typical half-full bottle.', h: 'L = v / (4f).' },
    uz: { p: 'Yopiq shisha boʻgʻzi va havo ustuni 500 Hz da rezonanslanadi (v = 340 m/s). Uni oddiy yopiq quvur deb hisoblab, havo ustuni qancha uzun?', s: ['L = v / (4 f)', '= 340 / (4 × 500) = 340 / 2000', '= 0.17 m'], e: '17 sm havo ustuni — odatiy yarim toʻla shisha.', h: 'L = v / (4f).' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Players change the note of a flute by opening and closing holes along its length. What does opening a hole do?', o: ['It makes the air column effectively shorter, raising the pitch', 'It lets the sound escape so it gets quieter', 'It makes the air column longer, lowering the pitch', 'It changes the speed of sound in the flute'], e: 'An open hole acts like an open end, so the vibrating column stops there and its fundamental rises.', h: 'An open hole acts like an open end.' },
    uz: { p: 'Ijrochilar nay notasini uning uzunligi boʻylab teshiklarni ochib-yopib oʻzgartiradi. Teshikni ochish nima qiladi?', o: ['U havo ustunini amalda qisqartirib, ohangni koʻtaradi', 'U tovushni chiqarib yuboradi, shuning uchun u pasayadi', 'U havo ustunini uzaytirib, ohangni pasaytiradi', 'U naydagi tovush tezligini oʻzgartiradi'], e: 'Ochiq teshik ochiq uch kabi ishlaydi, shuning uchun tebranayotgan ustun shu yerda tugaydi va uning asosiy toni koʻtariladi.', h: 'Ochiq teshik ochiq uch kabi ishlaydi.' },
  },
  // 20
  {
    t: 'num', a: 343, u: 'm/s', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: a 512 Hz tuning fork is held over a tube whose water level is lowered. Loud resonances occur at air-column lengths of 16.0 cm and 49.5 cm. What is the speed of sound?', s: ['Between successive resonances the column grows by λ/2: 49.5 − 16.0 = 33.5 cm', 'λ = 2 × 33.5 = 67 cm = 0.67 m', 'v = f λ = 512 × 0.67 ≈ 343 m/s'], e: 'Using the DIFFERENCE between two resonance lengths means the unknown end correction cancels out.', h: 'Successive resonances are half a wavelength apart.' },
    uz: { p: 'Amaliy: 512 Hz kamerton suv sathi pasaytirilayotgan naycha ustida ushlab turiladi. Kuchli rezonanslar havo ustuni uzunligi 16.0 sm va 49.5 sm boʻlganda sodir boʻladi. Tovush tezligi qancha?', s: ['Ketma-ket rezonanslar orasida ustun λ/2 ga oʻsadi: 49.5 − 16.0 = 33.5 sm', 'λ = 2 × 33.5 = 67 sm = 0.67 m', 'v = f λ = 512 × 0.67 ≈ 343 m/s'], e: 'Ikki rezonans uzunligi orasidagi FARQdan foydalanish nomaʼlum uch tuzatmasini qisqartirib yuboradi.', h: 'Ketma-ket rezonanslar orasi yarim toʻlqin uzunligi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: using only the first resonance (16.0 cm) and λ = 4L gives v = 328 m/s, which is too low. Why?', o: ['The antinode forms slightly beyond the open end (the end correction), so the true quarter-wavelength is a little longer than 16.0 cm', 'The tuning fork is out of tune', 'Sound slows down in the tube', 'The water absorbs the sound'], e: 'The end correction is about 0.3 × the tube diameter. Taking the difference between two resonances removes it.', h: 'Where exactly is the antinode?' },
    uz: { p: 'Amaliy: faqat birinchi rezonans (16.0 sm) va λ = 4L dan foydalanish v = 328 m/s beradi, bu juda kam. Nima uchun?', o: ['Doʻnglik ochiq uchdan biroz tashqarida hosil boʻladi (uch tuzatmasi), shuning uchun haqiqiy chorak toʻlqin uzunligi 16.0 sm dan biroz uzunroq', 'Kamerton notoʻgʻri sozlangan', 'Naychada tovush sekinlashadi', 'Suv tovushni yutadi'], e: 'Uch tuzatmasi taxminan naycha diametrining 0.3 baravari. Ikki rezonans orasidagi farqni olish uni yoʻqotadi.', h: 'Doʻnglik aynan qayerda?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An open pipe can produce both odd and even harmonics.', e: 'True. With antinodes at both ends, any whole number of half-wavelengths fits: f, 2f, 3f…', h: 'Antinodes at both ends.' },
    uz: { p: 'Ochiq quvur toq va juft garmonikalarni hosil qila oladi.', e: 'Toʻgʻri. Ikkala uchda doʻnglik boʻlganda istalgan butun sondagi yarim toʻlqin uzunliklari sigʻadi: f, 2f, 3f…', h: 'Ikkala uchda doʻngliklar.' },
  },
  // 23
  {
    t: 'num', a: 3.4, u: 'm', d: 2,
    en: { p: 'An organ’s lowest note, 25 Hz, comes from a pipe closed at one end (v = 340 m/s). How long is the pipe?', s: ['Closed pipe: L = v / (4f)', '= 340 / (4 × 25) = 340 / 100', '= 3.4 m'], e: 'An open pipe would need twice this, 6.8 m — closing one end halves the length needed for a deep note.', h: 'L = v / (4f).' },
    uz: { p: 'Organning eng past notasi 25 Hz bir uchi yopiq quvurdan chiqadi (v = 340 m/s). Quvur qancha uzun?', s: ['Yopiq quvur: L = v / (4f)', '= 340 / (4 × 25) = 340 / 100', '= 3.4 m'], e: 'Ochiq quvurga buning ikki baravari, 6.8 m kerak boʻlardi — bir uchni yopish past nota uchun kerakli uzunlikni ikki baravar qisqartiradi.', h: 'L = v / (4f).' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does your voice sound higher after breathing helium?', o: ['Sound travels faster in helium, so the resonant frequencies of the air spaces in your throat and mouth rise', 'Helium makes your vocal cords vibrate faster', 'Helium is lighter, so the sound floats up', 'Helium absorbs low notes'], e: 'Your throat acts like a pipe of fixed length. With a higher speed of sound, the same wavelengths give higher frequencies, changing the tone.', h: 'Fixed length, faster sound.' },
    uz: { p: 'Nima uchun geliy nafas olgandan keyin ovozingiz ingichkaroq eshitiladi?', o: ['Geliyda tovush tezroq tarqaladi, shuning uchun tomoq va ogʻizdagi havo boʻshliqlarining rezonans chastotalari ortadi', 'Geliy ovoz paychalarini tezroq tebratadi', 'Geliy yengilroq, shuning uchun tovush yuqoriga suzadi', 'Geliy past notalarni yutadi'], e: 'Tomogʻingiz uzunligi oʻzgarmas quvur kabi ishlaydi. Tovush tezligi kattaroq boʻlganda bir xil toʻlqin uzunliklari yuqoriroq chastotalar beradi va ohangni oʻzgartiradi.', h: 'Oʻzgarmas uzunlik, tezroq tovush.' },
  },
  // 25
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'An open pipe’s fundamental is 200 Hz. Which harmonic number is the note at 600 Hz?', s: ['n = fₙ / f₁', '= 600 / 200', '= 3'], e: 'The 3rd harmonic: the pipe holds three half-wavelengths.', h: 'Divide by the fundamental.' },
    uz: { p: 'Ochiq quvurning asosiy toni 200 Hz. 600 Hz dagi nota nechanchi garmonika?', s: ['n = fₙ / f₁', '= 600 / 200', '= 3'], e: '3-garmonika: quvurga uchta yarim toʻlqin uzunligi sigʻadi.', h: 'Asosiy tonga boʻling.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For the same fundamental note, a closed pipe needs to be only half as long as an open pipe.', e: 'True. A closed pipe holds λ/4 and an open pipe λ/2, so for the same λ the closed pipe is half the length.', h: 'λ/4 versus λ/2.' },
    uz: { p: 'Bir xil asosiy nota uchun yopiq quvur ochiq quvurdan atigi yarim uzunlikda boʻlishi kerak.', e: 'Toʻgʻri. Yopiq quvurga λ/4, ochiq quvurga esa λ/2 sigʻadi, shuning uchun bir xil λ uchun yopiq quvur yarim uzunlikda.', h: 'λ/4 va λ/2.' },
  },
]);

export const wPipes: Lesson = {
  id: 'w-pipes',
  title: 'Sound in Pipes',
  tagline: 'How air columns make music',
  level: 3,
  hook: 'Blow across an empty bottle and it hoots a deep note. Pour in some water and blow again — the note rises. Nothing about your breath changed. What did?',
  teaser: 'Next time: what sets the note of a guitar string.',
  concepts: [
    { heading: 'Standing waves in air', body: 'Wind instruments make sound by setting up a **standing wave** in an **air column**. At an **open end** the air moves freely: a displacement **antinode**. At a **closed end** the air cannot move: a **node**.' },
    { heading: 'Open pipes', body: 'With antinodes at both ends, the fundamental fits **half a wavelength**: **λ = 2L**, so **f₁ = v / (2L)**. Every harmonic is possible: f₁, 2f₁, 3f₁… (flutes, open organ pipes).' },
    { heading: 'Closed pipes', body: 'With a node at the closed end and an antinode at the open end, the fundamental fits **a quarter wavelength**: **λ = 4L**, so **f₁ = v / (4L)**. Only **odd harmonics** appear: f₁, 3f₁, 5f₁… — giving the clarinet its hollow timbre.' },
    { heading: 'Changing the note', body: 'A **shorter column** gives a higher note — opening holes on a flute or filling a bottle. **Warmer air** (faster sound) raises every note. A resonance tube with two resonances half a wavelength apart measures the speed of sound, cancelling the **end correction**.' },
  ],
  formulas: [
    {
      name: 'Fundamental of a closed pipe',
      expr: 'f₁ = v / (4L)',
      vars: [
        { sym: 'f₁', meaning: 'fundamental frequency', unit: 'Hz' },
        { sym: 'v', meaning: 'speed of sound in the air', unit: 'm/s' },
        { sym: 'L', meaning: 'length of the air column', unit: 'm' },
      ],
      note: 'Closed pipe: odd harmonics only. Open pipe: f₁ = v / (2L), all harmonics.',
    },
  ],
  visual: { kind: 'standing-wave', caption: 'A standing wave with fixed nodes and antinodes. In a pipe, an open end is an antinode and a closed end is a node; change the harmonic to see which patterns fit.' },
  worked: {
    title: 'A bottle and a test tube',
    steps: ['Closed column of 0.25 m, v = 340 m/s', 'f₁ = 340 / (4 × 0.25) = 340 Hz', 'Next possible note: 3 × 340 = 1020 Hz (no 680 Hz)', 'An open tube of the same length: f₁ = 340 / 0.50 = 680 Hz'],
  },
  objectives: ['Describe standing waves in open and closed pipes using nodes and antinodes', 'Calculate fundamental and harmonic frequencies of pipes', 'Explain how wind instruments change pitch and measure the speed of sound with a resonance tube'],
  realWorld: 'Organ builders cut each pipe to length using f = v / (4L) or v / (2L), then fine-tune it in the building where it will play, because the temperature there sets the speed of sound.',
  questions: pipeQs.questions,
  review: ['Open end: antinode; closed end: node.', 'Open pipe: f₁ = v / (2L), all harmonics.', 'Closed pipe: f₁ = v / (4L), odd harmonics only.', 'Shorter column or warmer air → higher pitch.'],
};

export const wPipesUz: LessonPack = {
  c: [
    ['Havodagi turgʻun toʻlqinlar', 'Puflama cholgʻular **havo ustunida** **turgʻun toʻlqin** hosil qilib tovush chiqaradi. **Ochiq uchda** havo erkin harakatlanadi: siljish **doʻngligi**. **Yopiq uchda** havo harakatlana olmaydi: **tugun**.'],
    ['Ochiq quvurlar', 'Ikkala uchda doʻnglik boʻlganda asosiy tonga **yarim toʻlqin uzunligi** sigʻadi: **λ = 2L**, demak **f₁ = v / (2L)**. Har bir garmonika mumkin: f₁, 2f₁, 3f₁… (naylar, ochiq organ quvurlari).'],
    ['Yopiq quvurlar', 'Yopiq uchda tugun va ochiq uchda doʻnglik boʻlganda asosiy tonga **chorak toʻlqin uzunligi** sigʻadi: **λ = 4L**, demak **f₁ = v / (4L)**. Faqat **toq garmonikalar** paydo boʻladi: f₁, 3f₁, 5f₁… — bu klarnetga boʻgʻiq tembr beradi.'],
    ['Notani oʻzgartirish', '**Qisqaroq ustun** yuqoriroq nota beradi — naydagi teshiklarni ochish yoki shishani toʻldirish. **Iliqroq havo** (tezroq tovush) har bir notani koʻtaradi. Bir-biridan yarim toʻlqin uzunligi oraliqdagi ikki rezonansli rezonans naychasi **uch tuzatmasini** qisqartirib, tovush tezligini oʻlchaydi.'],
  ],
  f: [{ n: 'Yopiq quvur asosiy toni', v: ['asosiy chastota', 'havodagi tovush tezligi', 'havo ustuni uzunligi'], note: 'Yopiq quvur: faqat toq garmonikalar. Ochiq quvur: f₁ = v / (2L), barcha garmonikalar.' }],
  cap: 'Qoʻzgʻalmas tugun va doʻngliklarga ega turgʻun toʻlqin. Quvurda ochiq uch — doʻnglik, yopiq uch — tugun; qaysi naqshlar sigʻishini koʻrish uchun garmonikani oʻzgartiring.',
  w: { t: 'Shisha va probirka', s: ['0.25 m yopiq ustun, v = 340 m/s', 'f₁ = 340 / (4 × 0.25) = 340 Hz', 'Keyingi mumkin boʻlgan nota: 3 × 340 = 1020 Hz (680 Hz yoʻq)', 'Xuddi shu uzunlikdagi ochiq naycha: f₁ = 340 / 0.50 = 680 Hz'] },
  obj: ['Ochiq va yopiq quvurlardagi turgʻun toʻlqinlarni tugun va doʻngliklar yordamida tavsiflash', 'Quvurlarning asosiy va garmonik chastotalarini hisoblash', 'Puflama cholgʻular ohangni qanday oʻzgartirishini tushuntirish va rezonans naychasi bilan tovush tezligini oʻlchash'],
  rw: 'Organ ustalari har bir quvurni f = v / (4L) yoki v / (2L) yordamida uzunlikka kesadi, soʻng uni chalinadigan binoning oʻzida aniq sozlaydi, chunki u yerdagi harorat tovush tezligini belgilaydi.',
  r: ['Ochiq uch: doʻnglik; yopiq uch: tugun.', 'Ochiq quvur: f₁ = v / (2L), barcha garmonikalar.', 'Yopiq quvur: f₁ = v / (4L), faqat toq garmonikalar.', 'Qisqaroq ustun yoki iliqroq havo → yuqoriroq ohang.'],
  hk: 'Boʻsh shisha ogʻzi ustidan puflang — u past nota bilan gʻoʻngʻillaydi. Biroz suv quying va yana puflang — nota koʻtariladi. Nafasingizda hech narsa oʻzgarmadi. Unda nima oʻzgardi?',
  tz: 'Keyingi safar: gitara tori notasini nima belgilaydi.',
  q: pipeQs.uz,
};

// ─────────────────────────────── Vibrating Strings ───────────────────────────────

const strQs = bank('w-strings', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which three things set the note of a vibrating string?', o: ['Its length, its tension and its mass per metre', 'Its colour, its length and its age', 'How hard it is plucked, its colour and its tension', 'Only its length'], e: 'Length sets the wavelength; tension and mass per metre set the wave speed. Together they fix the frequency.', h: 'Think of what a guitarist adjusts or chooses.' },
    uz: { p: 'Tebranayotgan tor notasini qaysi uch narsa belgilaydi?', o: ['Uning uzunligi, tarangligi va har metrdagi massasi', 'Uning rangi, uzunligi va yoshi', 'Qanchalik qattiq chertilgani, rangi va tarangligi', 'Faqat uzunligi'], e: 'Uzunlik toʻlqin uzunligini belgilaydi; taranglik va har metrdagi massa toʻlqin tezligini belgilaydi. Birgalikda ular chastotani aniqlaydi.', h: 'Gitarachi nimani sozlashi yoki tanlashini oʻylang.' },
  },
  // 2
  {
    t: 'num', a: 100, u: 'm/s', d: 2,
    en: { p: 'A string has tension 100 N and mass per unit length 0.010 kg/m. How fast do waves travel along it?', s: ['v = √(T / μ)', '= √(100 / 0.010) = √10 000', '= 100 m/s'], e: 'Tighter strings carry faster waves; heavier strings carry slower ones.', h: 'v = √(T / μ).' },
    uz: { p: 'Torning tarangligi 100 N, uzunlik birligiga massasi 0.010 kg/m. Unda toʻlqinlar qanchalik tez tarqaladi?', s: ['v = √(T / μ)', '= √(100 / 0.010) = √10 000', '= 100 m/s'], e: 'Taranroq torlarda toʻlqinlar tezroq, ogʻirroq torlarda sekinroq tarqaladi.', h: 'v = √(T / μ).' },
  },
  // 3
  {
    t: 'num', a: 100, u: 'Hz', d: 2,
    en: { p: 'The same string (v = 100 m/s) is 0.50 m long between its fixed ends. What is its fundamental frequency?', s: ['Fundamental: λ = 2L = 1.0 m', 'f₁ = v / λ = 100 / 1.0', '= 100 Hz'], e: 'Both ends are fixed nodes, so the simplest pattern is half a wavelength.', h: 'λ = 2L.' },
    uz: { p: 'Oʻsha tor (v = 100 m/s) qoʻzgʻalmas uchlari orasida 0.50 m uzun. Uning asosiy chastotasi qancha?', s: ['Asosiy ton: λ = 2L = 1.0 m', 'f₁ = v / λ = 100 / 1.0', '= 100 Hz'], e: 'Ikkala uch qoʻzgʻalmas tugun, shuning uchun eng oddiy naqsh — yarim toʻlqin uzunligi.', h: 'λ = 2L.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Making a string four times as tight doubles its frequency.', e: 'True. f ∝ √T, so ×4 tension gives ×2 frequency — one octave higher.', h: 'Square root.' },
    uz: { p: 'Torni toʻrt baravar taranglashtirish uning chastotasini ikki baravar oshiradi.', e: 'Toʻgʻri. f ∝ √T, shuning uchun ×4 taranglik ×2 chastota beradi — bir oktava yuqori.', h: 'Kvadrat ildiz.' },
  },
  // 5
  {
    t: 'num', a: 220, u: 'Hz', d: 2,
    en: { p: 'A string plays 110 Hz. Its tension is increased four times, with nothing else changed. What does it play now?', s: ['f ∝ √T', 'New f = 110 × √4 = 110 × 2', '= 220 Hz'], e: 'Four times the tension doubles the wave speed, and so doubles the frequency.', h: 'f ∝ √T.' },
    uz: { p: 'Tor 110 Hz chaladi. Uning tarangligi toʻrt baravar oshiriladi, boshqa hech narsa oʻzgarmaydi. Endi u qancha chaladi?', s: ['f ∝ √T', 'Yangi f = 110 × √4 = 110 × 2', '= 220 Hz'], e: 'Toʻrt baravar taranglik toʻlqin tezligini, demak chastotani ham ikki baravar oshiradi.', h: 'f ∝ √T.' },
  },
  // 6
  {
    t: 'num', a: 392, u: 'Hz', d: 1,
    en: { p: 'A guitar string plays 196 Hz. Pressing it at the 12th fret halves its vibrating length. What note does it play?', s: ['f ∝ 1 / L', 'New f = 196 × 2', '= 392 Hz'], e: 'Halving the length halves the wavelength and doubles the frequency: one octave up.', h: 'Half the length.' },
    uz: { p: 'Gitara tori 196 Hz chaladi. Uni 12-ladda bosish tebranayotgan uzunligini ikki baravar qisqartiradi. U qanday nota chaladi?', s: ['f ∝ 1 / L', 'Yangi f = 196 × 2', '= 392 Hz'], e: 'Uzunlikni ikki baravar qisqartirish toʻlqin uzunligini ikki baravar qisqartirib, chastotani ikki baravar oshiradi: bir oktava yuqori.', h: 'Yarim uzunlik.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are the bass strings of a guitar thicker than the treble strings?', o: ['A heavier string carries slower waves, giving a lower frequency without needing a very long or slack string', 'Thick strings are louder', 'Thick strings last longer', 'Thin strings cannot play low notes because they break'], e: 'f ∝ 1/√μ. Using heavier strings lets all six strings be the same length and similar tension.', h: 'Mass per metre affects speed.' },
    uz: { p: 'Nima uchun gitaraning bas torlari diskant torlaridan qalinroq?', o: ['Ogʻirroq torda toʻlqinlar sekinroq, bu juda uzun yoki boʻsh tor talab qilmasdan pastroq chastota beradi', 'Qalin torlar balandroq', 'Qalin torlar uzoqroq xizmat qiladi', 'Ingichka torlar past notalarni chala olmaydi, chunki uziladi'], e: 'f ∝ 1/√μ. Ogʻirroq torlardan foydalanish oltita torning hammasini bir xil uzunlikda va oʻxshash taranglikda boʻlishiga imkon beradi.', h: 'Har metrdagi massa tezlikka taʼsir qiladi.' },
  },
  // 8
  {
    t: 'match', d: 2,
    en: { p: 'Match each change to a string with its effect on the pitch.', pairs: [['Longer vibrating length', 'lower pitch: longer wavelength'], ['Tighter string', 'higher pitch: faster waves'], ['Heavier string', 'lower pitch: slower waves'], ['Pressing on a fret', 'higher pitch: shorter length']], e: 'Length controls λ; tension and mass per metre control v; f = v / λ.', h: 'f = v / λ.' },
    uz: { p: 'Tordagi har bir oʻzgarishni uning ohangga taʼsiri bilan moslang.', pairs: [['Uzunroq tebranuvchi uzunlik', 'pastroq ohang: uzunroq toʻlqin uzunligi'], ['Taranroq tor', 'yuqoriroq ohang: tezroq toʻlqinlar'], ['Ogʻirroq tor', 'pastroq ohang: sekinroq toʻlqinlar'], ['Ladni bosish', 'yuqoriroq ohang: qisqaroq uzunlik']], e: 'Uzunlik λ ni boshqaradi; taranglik va har metrdagi massa v ni boshqaradi; f = v / λ.', h: 'f = v / λ.' },
  },
  // 9
  {
    t: 'num', a: 300, u: 'Hz', d: 1,
    en: { p: 'A string’s fundamental is 100 Hz. What is the frequency of its third harmonic?', s: ['fₙ = n f₁', 'f₃ = 3 × 100', '= 300 Hz'], e: 'A string fixed at both ends can vibrate in every harmonic: 1, 2, 3… times the fundamental.', h: 'Multiply by 3.' },
    uz: { p: 'Torning asosiy toni 100 Hz. Uning uchinchi garmonikasi chastotasi qancha?', s: ['fₙ = n f₁', 'f₃ = 3 × 100', '= 300 Hz'], e: 'Ikkala uchi mahkamlangan tor har bir garmonikada tebrana oladi: asosiy tonning 1, 2, 3… baravari.', h: '3 ga koʻpaytiring.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student finds the fundamental of a 0.60 m string on which waves travel at 240 m/s. Which line is wrong?', lines: ['Both ends of the string are nodes', 'The fundamental wavelength equals the string length: λ = 0.60 m', 'f = v / λ', 'f = 240 / 0.60 = 400 Hz'], e: 'Between two neighbouring nodes there is HALF a wavelength, so λ = 2L = 1.20 m and f = 240 / 1.20 = 200 Hz.', h: 'Node to node is how much of a wavelength?' },
    uz: { p: 'Oʻquvchi toʻlqinlar 240 m/s tezlikda tarqaladigan 0.60 m tor asosiy tonini topadi. Qaysi qator notoʻgʻri?', lines: ['Torning ikkala uchi tugun', 'Asosiy ton toʻlqin uzunligi tor uzunligiga teng: λ = 0.60 m', 'f = v / λ', 'f = 240 / 0.60 = 400 Hz'], e: 'Ikki qoʻshni tugun orasida YARIM toʻlqin uzunligi bor, demak λ = 2L = 1.20 m va f = 240 / 1.20 = 200 Hz.', h: 'Tugundan tugungacha toʻlqin uzunligining qancha qismi?' },
  },
  // 11
  {
    t: 'num', a: 572, u: 'm/s', d: 2,
    en: { p: 'A guitar’s A string is 0.65 m long and plays 440 Hz. How fast do waves travel along it?', s: ['v = f λ = f × 2L', '= 440 × 1.30', '= 572 m/s'], e: 'Waves on a tight steel string travel faster than sound in air.', h: 'λ = 2L for the fundamental.' },
    uz: { p: 'Gitaraning A tori 0.65 m uzun va 440 Hz chaladi. Unda toʻlqinlar qanchalik tez tarqaladi?', s: ['v = f λ = f × 2L', '= 440 × 1.30', '= 572 m/s'], e: 'Taran poʻlat tordagi toʻlqinlar havodagi tovushdan tezroq tarqaladi.', h: 'Asosiy ton uchun λ = 2L.' },
  },
  // 12
  {
    t: 'num', a: 131, u: 'N', d: 3, tol: 0.02,
    en: { p: 'That string (v = 572 m/s) has a mass per unit length of 4.0 × 10⁻⁴ kg/m. What is its tension?', s: ['v = √(T / μ), so T = μ v²', '= 4.0 × 10⁻⁴ × 572² = 4.0 × 10⁻⁴ × 327 184', '≈ 131 N'], e: 'About the weight of a 13 kg mass — six strings together pull on a guitar neck with the weight of a child.', h: 'Square both sides.' },
    uz: { p: 'Bu torning (v = 572 m/s) uzunlik birligiga massasi 4.0 × 10⁻⁴ kg/m. Uning tarangligi qancha?', s: ['v = √(T / μ), demak T = μ v²', '= 4.0 × 10⁻⁴ × 572² = 4.0 × 10⁻⁴ × 327 184', '≈ 131 N'], e: 'Taxminan 13 kg massa ogʻirligi — oltita tor birgalikda gitara dastasini bola ogʻirligicha tortadi.', h: 'Ikkala tomonni kvadratga oshiring.' },
  },
  // 13
  {
    t: 'fill', a: 1.6, u: 'm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A string 0.80 m long vibrating in its fundamental has a wavelength of ___ m.', e: 'λ = 2L = 2 × 0.80 = 1.6 m.', h: 'λ = 2L.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Asosiy tonda tebranayotgan 0.80 m uzunlikdagi torning toʻlqin uzunligi ___ m.', e: 'λ = 2L = 2 × 0.80 = 1.6 m.', h: 'λ = 2L.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must both ends of a guitar string be nodes?', o: ['The ends are held fixed at the bridge and the nut, so they cannot move', 'The ends vibrate the most', 'Sound escapes at the ends', 'The ends are thicker'], e: 'A node is a point of zero displacement; a clamped end cannot move.', h: 'Can a clamped end move?' },
    uz: { p: 'Nima uchun gitara torining ikkala uchi tugun boʻlishi kerak?', o: ['Uchlar xarrak va yogʻochchada mahkam ushlab turiladi, shuning uchun harakatlana olmaydi', 'Uchlar eng koʻp tebranadi', 'Tovush uchlardan chiqib ketadi', 'Uchlar qalinroq'], e: 'Tugun — siljishi nol boʻlgan nuqta; mahkamlangan uch harakatlana olmaydi.', h: 'Mahkamlangan uch harakatlana oladimi?' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The sound wave in the air has the same frequency as the vibrating string that made it, but a different wavelength.', e: 'True. The frequency is passed on unchanged, but the speed in air (about 340 m/s) differs from the speed on the string, so λ differs.', h: 'Frequency is set by the source.' },
    uz: { p: 'Havodagi tovush toʻlqini uni hosil qilgan tebranayotgan tor bilan bir xil chastotaga, lekin boshqa toʻlqin uzunligiga ega.', e: 'Toʻgʻri. Chastota oʻzgarmasdan uzatiladi, lekin havodagi tezlik (taxminan 340 m/s) tordagi tezlikdan farq qiladi, shuning uchun λ ham farq qiladi.', h: 'Chastotani manba belgilaydi.' },
  },
  // 16
  {
    t: 'num', a: 1.55, u: 'm', d: 2, tol: 0.02,
    en: { p: 'A string vibrates at 220 Hz. What is the wavelength of the sound it makes in air (v = 340 m/s)?', s: ['λ_air = v_air / f', '= 340 / 220', '≈ 1.55 m'], e: 'The same 220 Hz has a quite different wavelength on the string itself.', h: 'Use the speed in air.' },
    uz: { p: 'Tor 220 Hz da tebranadi. U havoda hosil qiladigan tovushning toʻlqin uzunligi qancha (v = 340 m/s)?', s: ['λ_havo = v_havo / f', '= 340 / 220', '≈ 1.55 m'], e: 'Xuddi shu 220 Hz torning oʻzida ancha boshqacha toʻlqin uzunligiga ega.', h: 'Havodagi tezlikdan foydalaning.' },
  },
  // 17
  {
    t: 'num', a: 200, u: 'N', d: 2,
    en: { p: 'A string under 50 N of tension plays 200 Hz. What tension makes it play 400 Hz?', s: ['f ∝ √T, so doubling f needs 4 × T', 'T = 4 × 50', '= 200 N'], e: 'To raise the note one octave, the tension must be quadrupled — which is why strings are not tuned up by octaves.', h: 'T ∝ f².' },
    uz: { p: '50 N taranglikdagi tor 200 Hz chaladi. Qanday taranglik uni 400 Hz chaladigan qiladi?', s: ['f ∝ √T, demak f ni ikki baravar oshirish uchun 4 × T kerak', 'T = 4 × 50', '= 200 N'], e: 'Notani bir oktavaga koʻtarish uchun taranglikni toʻrt baravar oshirish kerak — shuning uchun torlar oktavalab sozlanmaydi.', h: 'T ∝ f².' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A violinist lightly touches a string at its midpoint while bowing. The note jumps up an octave. Why?', o: ['The touch forces a node at the middle, so only the 2nd harmonic (and its multiples) can sound', 'The touch shortens the string permanently', 'The touch makes the string heavier', 'The touch adds tension'], e: 'A light touch creates a node without stopping the whole string; patterns with an antinode there are killed off. This is a “harmonic” on a string instrument.', h: 'What must be at the touched point?' },
    uz: { p: 'Skripkachi kamon tortayotib torni oʻrtasidan yengil ushlaydi. Nota bir oktavaga sakraydi. Nima uchun?', o: ['Teginish oʻrtada tugun hosil qiladi, shuning uchun faqat 2-garmonika (va uning karralilari) yangray oladi', 'Teginish torni butunlay qisqartiradi', 'Teginish torni ogʻirlashtiradi', 'Teginish taranglik qoʻshadi'], e: 'Yengil teginish butun torni toʻxtatmasdan tugun hosil qiladi; u yerda doʻngligi bor naqshlar soʻnadi. Torli cholgʻuda bu “flajolet” deb ataladi.', h: 'Teginilgan nuqtada nima boʻlishi kerak?' },
  },
  // 19
  {
    t: 'num', a: 200, u: 'm/s', d: 2,
    en: { p: 'A string has tension 80 N and mass per unit length 0.0020 kg/m. What is the wave speed?', s: ['v = √(T / μ)', '= √(80 / 0.0020) = √40 000', '= 200 m/s'], e: 'A light, tight string carries fast waves.', h: 'v = √(T / μ).' },
    uz: { p: 'Torning tarangligi 80 N, uzunlik birligiga massasi 0.0020 kg/m. Toʻlqin tezligi qancha?', s: ['v = √(T / μ)', '= √(80 / 0.0020) = √40 000', '= 200 m/s'], e: 'Yengil, taran tor tez toʻlqinlarni tashiydi.', h: 'v = √(T / μ).' },
  },
  // 20
  {
    t: 'num', a: 48, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a vibration generator at 60 Hz drives a stretched cord. Between the generator and the pulley, 1.2 m apart, you see 3 loops. What is the wave speed on the cord?', s: ['Each loop is half a wavelength: 3 × λ/2 = 1.2 m, so λ = 0.80 m', 'v = f λ = 60 × 0.80', 'v = 48 m/s'], e: 'Counting loops of a standing wave is the standard way to find λ on a string: each loop is λ/2.', h: 'One loop = half a wavelength.' },
    uz: { p: 'Amaliy: 60 Hz tebranish generatori tortilgan ipni harakatga keltiradi. Bir-biridan 1.2 m uzoqlikdagi generator va blok orasida 3 ta halqa koʻrasiz. Ipdagi toʻlqin tezligi qancha?', s: ['Har bir halqa yarim toʻlqin uzunligi: 3 × λ/2 = 1.2 m, demak λ = 0.80 m', 'v = f λ = 60 × 0.80', 'v = 48 m/s'], e: 'Turgʻun toʻlqin halqalarini sanash tordagi λ ni topishning standart usuli: har bir halqa λ/2.', h: 'Bitta halqa = yarim toʻlqin uzunligi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you change the tension by hanging different masses on the cord and find v each time. Which graph tests v = √(T / μ) best?', o: ['v² against T: a straight line through the origin with gradient 1/μ', 'v against T: a straight line', 'T against μ', 'v against frequency'], e: 'Squaring gives v² = T/μ, a straight-line relationship. Its gradient lets you find μ, which you can check by weighing a measured length of cord.', h: 'Make the relationship linear.' },
    uz: { p: 'Amaliy: ipga turli massalarni osib tarangligini oʻzgartirasiz va har safar v ni topasiz. Qaysi grafik v = √(T / μ) ni eng yaxshi tekshiradi?', o: ['v² ning T ga bogʻliqligi: qiyaligi 1/μ boʻlgan, koordinata boshidan oʻtuvchi toʻgʻri chiziq', 'v ning T ga bogʻliqligi: toʻgʻri chiziq', 'T ning μ ga bogʻliqligi', 'v ning chastotaga bogʻliqligi'], e: 'Kvadratga oshirish v² = T/μ ni, yaʼni toʻgʻri chiziqli bogʻliqlikni beradi. Uning qiyaligi μ ni topish imkonini beradi, buni ipning oʻlchangan uzunligini tortib tekshirish mumkin.', h: 'Bogʻliqlikni chiziqli qiling.' },
  },
  // 22
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Doubling the length of a string doubles its frequency.', e: 'False. f ∝ 1/L, so doubling the length halves the frequency: one octave lower.', h: 'Longer string, lower note.' },
    uz: { p: 'Tor uzunligini ikki baravar oshirish uning chastotasini ikki baravar oshiradi.', e: 'Notoʻgʻri. f ∝ 1/L, shuning uchun uzunlikni ikki baravar oshirish chastotani ikki baravar kamaytiradi: bir oktava past.', h: 'Uzunroq tor — pastroq nota.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A guitarist turns a tuning peg to tighten a string. What happens to the note?', o: ['It rises, because the waves travel faster', 'It falls, because the string is stretched longer', 'It stays the same', 'The string stops vibrating'], e: 'More tension means faster waves on a string of the same length, so the frequency rises.', h: 'v = √(T / μ).' },
    uz: { p: 'Gitarachi torni taranglashtirish uchun sozlash qozigʻini buraydi. Notaga nima boʻladi?', o: ['U koʻtariladi, chunki toʻlqinlar tezroq tarqaladi', 'U pasayadi, chunki tor uzunroq choʻziladi', 'U oʻzgarmaydi', 'Tor tebranishdan toʻxtaydi'], e: 'Bir xil uzunlikdagi torda koʻproq taranglik tezroq toʻlqinlarni bildiradi, shuning uchun chastota ortadi.', h: 'v = √(T / μ).' },
  },
  // 24
  {
    t: 'num', a: 300, u: 'Hz', d: 2,
    en: { p: 'A cello string has a fundamental of 150 Hz. The player lightly touches its midpoint. What frequency sounds?', s: ['A node at the midpoint leaves the 2nd harmonic', 'f₂ = 2 × 150', '= 300 Hz'], e: 'The touch removes the fundamental and leaves the second harmonic, an octave higher.', h: 'Node in the middle.' },
    uz: { p: 'Violonchel torining asosiy toni 150 Hz. Ijrochi uning oʻrtasiga yengil tegadi. Qanday chastota yangraydi?', s: ['Oʻrtadagi tugun 2-garmonikani qoldiradi', 'f₂ = 2 × 150', '= 300 Hz'], e: 'Teginish asosiy tonni olib tashlaydi va bir oktava yuqori ikkinchi garmonikani qoldiradi.', h: 'Oʻrtada tugun.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a plucked string sound richer than a pure tuning-fork note of the same pitch?', o: ['It vibrates in many harmonics at once, which mix to give its timbre', 'It is always louder', 'It vibrates at a lower frequency', 'Tuning forks produce no sound waves'], e: 'A pluck excites the fundamental plus several harmonics; a tuning fork gives an almost pure single frequency.', h: 'Several harmonics together.' },
    uz: { p: 'Nima uchun chertilgan tor bir xil balandlikdagi sof kamerton notasidan boyroq eshitiladi?', o: ['U bir vaqtning oʻzida koʻp garmonikalarda tebranadi, ular aralashib uning tembrini beradi', 'U doim balandroq', 'U pastroq chastotada tebranadi', 'Kamertonlar tovush toʻlqinlarini hosil qilmaydi'], e: 'Chertish asosiy ton va bir nechta garmonikalarni qoʻzgʻatadi; kamerton deyarli sof yagona chastota beradi.', h: 'Bir nechta garmonika birga.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The speed of waves on a string depends on how hard it is plucked.', e: 'False. The speed depends only on the tension and the mass per metre; plucking harder makes a louder note at the same pitch.', h: 'v = √(T / μ).' },
    uz: { p: 'Tordagi toʻlqinlar tezligi u qanchalik qattiq chertilganiga bogʻliq.', e: 'Notoʻgʻri. Tezlik faqat taranglik va har metrdagi massaga bogʻliq; qattiqroq chertish bir xil balandlikdagi balandroq notani beradi.', h: 'v = √(T / μ).' },
  },
]);

export const wStrings: Lesson = {
  id: 'w-strings',
  title: 'Vibrating Strings',
  tagline: 'Length, tension and mass set the note',
  level: 3,
  hook: 'All six strings on a guitar are the same length, yet they play notes more than two octaves apart. And a guitarist can change any of them with a twist of a peg. What is going on?',
  teaser: 'Next time: how fast sound travels — and how to measure it.',
  concepts: [
    { heading: 'Standing waves on a string', body: 'A plucked string carries waves that reflect from its **fixed ends**, which must be **nodes**. The simplest pattern, the **fundamental**, has **half a wavelength** along the string: **λ = 2L**. Higher **harmonics** fit 2, 3, 4… half-wavelengths.' },
    { heading: 'The wave speed', body: 'Waves travel along a string at **v = √(T / μ)**, where **T** is the tension and **μ** the mass per metre. Tighter → faster; heavier → slower.' },
    { heading: 'The note', body: 'Combining these: **f₁ = (1 / 2L) √(T / μ)**. Halve the length → octave up. Four times the tension → octave up. Heavier strings play lower, which is why bass strings are thick.' },
    { heading: 'Harmonics and timbre', body: 'A real string vibrates in **many harmonics at once**; their mix gives each instrument its **timbre**. Touching the midpoint lightly forces a node there and leaves the 2nd harmonic. The sound in air has the **same frequency** as the string but a different wavelength.' },
  ],
  formulas: [
    {
      name: 'Fundamental of a stretched string',
      expr: 'f₁ = (1 / 2L) √(T / μ)',
      vars: [
        { sym: 'f₁', meaning: 'fundamental frequency', unit: 'Hz' },
        { sym: 'L', meaning: 'vibrating length', unit: 'm' },
        { sym: 'T', meaning: 'tension', unit: 'N' },
        { sym: 'μ', meaning: 'mass per unit length', unit: 'kg/m' },
      ],
      note: 'Wave speed v = √(T / μ); fundamental λ = 2L; harmonics fₙ = n f₁.',
    },
  ],
  visual: { kind: 'standing-wave', caption: 'A string fixed at both ends. Each harmonic adds one more loop; every loop is half a wavelength.' },
  worked: {
    title: 'A guitar A string',
    steps: ['L = 0.65 m, f₁ = 440 Hz, so λ = 1.30 m', 'v = f λ = 440 × 1.30 = 572 m/s', 'μ = 4.0 × 10⁻⁴ kg/m: T = μ v² ≈ 131 N', 'Pressing at the 12th fret: L = 0.325 m, f = 880 Hz'],
  },
  objectives: ['Describe standing waves on a string with nodes at the fixed ends', 'Use v = √(T / μ) and f₁ = v / 2L', 'Predict how length, tension and mass per metre change the pitch, and measure wave speed from loops'],
  realWorld: 'Piano makers wrap the bass strings in copper wire to increase their mass per metre, so low notes can be played on strings short enough to fit inside the case.',
  questions: strQs.questions,
  review: ['Fixed ends are nodes; fundamental λ = 2L.', 'v = √(T / μ).', 'f₁ = (1 / 2L) √(T / μ); harmonics fₙ = n f₁.', 'Shorter, tighter or lighter → higher pitch.'],
};

export const wStringsUz: LessonPack = {
  c: [
    ['Tordagi turgʻun toʻlqinlar', 'Chertilgan torda toʻlqinlar uning **tugun** boʻlishi kerak boʻlgan **qoʻzgʻalmas uchlaridan** qaytadi. Eng oddiy naqsh — **asosiy ton** — tor boʻylab **yarim toʻlqin uzunligiga** ega: **λ = 2L**. Yuqoriroq **garmonikalarga** 2, 3, 4… yarim toʻlqin uzunliklari sigʻadi.'],
    ['Toʻlqin tezligi', 'Tor boʻylab toʻlqinlar **v = √(T / μ)** tezlikda tarqaladi, bunda **T** — taranglik, **μ** — har metrdagi massa. Taranroq → tezroq; ogʻirroq → sekinroq.'],
    ['Nota', 'Bularni birlashtirsak: **f₁ = (1 / 2L) √(T / μ)**. Uzunlikni ikki baravar qisqartirish → oktava yuqori. Toʻrt baravar taranglik → oktava yuqori. Ogʻirroq torlar pastroq chaladi, shuning uchun bas torlar qalin.'],
    ['Garmonikalar va tembr', 'Haqiqiy tor **bir vaqtda koʻp garmonikalarda** tebranadi; ularning aralashmasi har bir cholgʻuga oʻz **tembrini** beradi. Oʻrtaga yengil tegish u yerda tugun hosil qilib, 2-garmonikani qoldiradi. Havodagi tovush tor bilan **bir xil chastotaga**, lekin boshqa toʻlqin uzunligiga ega.'],
  ],
  f: [{ n: 'Tortilgan tor asosiy toni', v: ['asosiy chastota', 'tebranuvchi uzunlik', 'taranglik', 'uzunlik birligiga massa'], note: 'Toʻlqin tezligi v = √(T / μ); asosiy ton λ = 2L; garmonikalar fₙ = n f₁.' }],
  cap: 'Ikkala uchi mahkamlangan tor. Har bir garmonika yana bitta halqa qoʻshadi; har bir halqa — yarim toʻlqin uzunligi.',
  w: { t: 'Gitaraning A tori', s: ['L = 0.65 m, f₁ = 440 Hz, demak λ = 1.30 m', 'v = f λ = 440 × 1.30 = 572 m/s', 'μ = 4.0 × 10⁻⁴ kg/m: T = μ v² ≈ 131 N', '12-ladda bosish: L = 0.325 m, f = 880 Hz'] },
  obj: ['Qoʻzgʻalmas uchlarida tugunli tordagi turgʻun toʻlqinlarni tavsiflash', 'v = √(T / μ) va f₁ = v / 2L dan foydalanish', 'Uzunlik, taranglik va har metrdagi massa ohangni qanday oʻzgartirishini bashorat qilish va halqalardan toʻlqin tezligini oʻlchash'],
  rw: 'Pianino ustalari bas torlarni har metrdagi massasini oshirish uchun mis sim bilan oʻraydi, shunda past notalarni korpusga sigʻadigan darajada qisqa torlarda chalish mumkin.',
  r: ['Qoʻzgʻalmas uchlar — tugunlar; asosiy ton λ = 2L.', 'v = √(T / μ).', 'f₁ = (1 / 2L) √(T / μ); garmonikalar fₙ = n f₁.', 'Qisqaroq, taranroq yoki yengilroq → yuqoriroq ohang.'],
  hk: 'Gitaradagi oltita torning hammasi bir xil uzunlikda, lekin ular ikki oktavadan ortiq farqli notalarni chaladi. Gitarachi esa istalganini qoziqni burab oʻzgartira oladi. Nima boʻlyapti?',
  tz: 'Keyingi safar: tovush qanchalik tez tarqaladi — va uni qanday oʻlchash mumkin.',
  q: strQs.uz,
};

// ─────────────────────────────── The Speed of Sound ───────────────────────────────

const sosQs = bank('w-speed-of-sound', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Roughly how fast does sound travel in air at room temperature?', o: ['About 340 m/s', 'About 3 m/s', 'About 3 × 10⁸ m/s', 'About 34 000 m/s'], e: 'About 340 m/s — roughly 1 km every 3 seconds, or 1200 km/h.', h: 'About a kilometre in three seconds.' },
    uz: { p: 'Xona haroratida havoda tovush taxminan qanchalik tez tarqaladi?', o: ['Taxminan 340 m/s', 'Taxminan 3 m/s', 'Taxminan 3 × 10⁸ m/s', 'Taxminan 34 000 m/s'], e: 'Taxminan 340 m/s — har 3 soniyada taxminan 1 km yoki soatiga 1200 km.', h: 'Uch soniyada taxminan bir kilometr.' },
  },
  // 2
  {
    t: 'num', a: 343, u: 'm/s', d: 2,
    en: { p: 'Using v ≈ 331 + 0.6θ, what is the speed of sound in air at 20 °C?', s: ['v ≈ 331 + 0.6 × 20', '= 331 + 12', '= 343 m/s'], e: 'This is the value most often quoted for “room temperature”.', h: 'Substitute θ = 20.' },
    uz: { p: 'v ≈ 331 + 0.6θ dan foydalanib, 20 °C da havoda tovush tezligi qancha?', s: ['v ≈ 331 + 0.6 × 20', '= 331 + 12', '= 343 m/s'], e: 'Bu “xona harorati” uchun eng koʻp keltiriladigan qiymat.', h: 'θ = 20 ni qoʻying.' },
  },
  // 3
  {
    t: 'num', a: 349, u: 'm/s', d: 1,
    en: { p: 'Using v ≈ 331 + 0.6θ, what is the speed of sound on a hot 30 °C day?', s: ['v ≈ 331 + 0.6 × 30', '= 331 + 18', '= 349 m/s'], e: 'Sound is a little faster in warm air.', h: 'Substitute θ = 30.' },
    uz: { p: 'v ≈ 331 + 0.6θ dan foydalanib, issiq 30 °C kunida tovush tezligi qancha?', s: ['v ≈ 331 + 0.6 × 30', '= 331 + 18', '= 349 m/s'], e: 'Iliq havoda tovush biroz tezroq.', h: 'θ = 30 ni qoʻying.' },
  },
  // 4
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'Sound can travel through the vacuum of space.', e: 'False. Sound is a vibration of particles, so it needs a medium. In space no one can hear an explosion.', h: 'What does sound need?' },
    uz: { p: 'Tovush koinot vakuumidan oʻta oladi.', e: 'Notoʻgʻri. Tovush — zarralar tebranishi, shuning uchun unga muhit kerak. Koinotda portlashni hech kim eshitmaydi.', h: 'Tovushga nima kerak?' },
  },
  // 5
  {
    t: 'num', a: 1029, u: 'm', d: 2, tol: 0.02,
    en: { p: 'You see lightning and hear the thunder 3.0 s later. The speed of sound is 343 m/s. How far away was the strike?', s: ['d = v t', '= 343 × 3.0', '≈ 1029 m'], e: 'The light arrives almost instantly, so the delay is the time the sound took — about a kilometre every 3 seconds.', h: 'd = v t.' },
    uz: { p: 'Chaqmoqni koʻrasiz va momaqaldiroqni 3.0 s dan keyin eshitasiz. Tovush tezligi 343 m/s. Chaqmoq qanchalik uzoqda urgan?', s: ['d = v t', '= 343 × 3.0', '≈ 1029 m'], e: 'Yorugʻlik deyarli bir zumda yetib keladi, shuning uchun kechikish tovush sarflagan vaqt — har 3 soniyada taxminan bir kilometr.', h: 'd = v t.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why do you see a lightning flash before you hear the thunder?', o: ['Light travels about a million times faster than sound', 'Thunder is made later than the flash', 'Your eyes react faster than your ears', 'Sound is slowed by rain'], e: 'Light (3 × 10⁸ m/s) crosses a few kilometres in microseconds; sound takes several seconds.', h: 'Compare the two speeds.' },
    uz: { p: 'Nima uchun chaqmoq chaqnashini momaqaldiroqni eshitishdan oldin koʻrasiz?', o: ['Yorugʻlik tovushdan taxminan million baravar tez tarqaladi', 'Momaqaldiroq chaqnashdan keyin hosil boʻladi', 'Koʻzlaringiz quloqlaringizdan tez javob beradi', 'Tovushni yomgʻir sekinlashtiradi'], e: 'Yorugʻlik (3 × 10⁸ m/s) bir necha kilometrni mikrosekundlarda bosib oʻtadi; tovushga bir necha soniya kerak.', h: 'Ikki tezlikni solishtiring.' },
  },
  // 7
  {
    t: 'match', d: 1,
    en: { p: 'Match each medium with the typical speed of sound in it.', pairs: [['Air', 'about 340 m/s'], ['Water', 'about 1480 m/s'], ['Steel', 'about 5900 m/s'], ['Vacuum', 'sound cannot travel']], e: 'Sound is generally fastest in solids, slower in liquids and slowest in gases.', h: 'Solids fastest.' },
    uz: { p: 'Har bir muhitni undagi odatiy tovush tezligi bilan moslang.', pairs: [['Havo', 'taxminan 340 m/s'], ['Suv', 'taxminan 1480 m/s'], ['Poʻlat', 'taxminan 5900 m/s'], ['Vakuum', 'tovush tarqala olmaydi']], e: 'Tovush odatda qattiq jismlarda eng tez, suyuqliklarda sekinroq, gazlarda eng sekin.', h: 'Qattiq jismlarda eng tez.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is sound faster in steel than in air?', o: ['Steel is much stiffer: its tightly bonded particles pass the vibration on very quickly', 'Steel is lighter than air', 'Steel is colder', 'Steel is a good conductor of electricity'], e: 'The speed depends on stiffness compared with density. Steel is denser than air, but enormously stiffer, so it wins.', h: 'Stiffness matters most.' },
    uz: { p: 'Nima uchun poʻlatda tovush havodagidan tezroq?', o: ['Poʻlat ancha qattiqroq: uning mahkam bogʻlangan zarralari tebranishni juda tez uzatadi', 'Poʻlat havodan yengilroq', 'Poʻlat sovuqroq', 'Poʻlat elektrni yaxshi oʻtkazadi'], e: 'Tezlik qattiqlikning zichlikka nisbatiga bogʻliq. Poʻlat havodan zichroq, lekin beqiyos qattiqroq, shuning uchun u yutadi.', h: 'Eng muhimi — qattiqlik.' },
  },
  // 9
  {
    t: 'num', a: 345, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'Two microphones are 1.0 m apart in line with a clap. A data logger records the sound reaching the second one 2.9 ms after the first. What is the speed of sound?', s: ['v = d / t', '= 1.0 / (2.9 × 10⁻³)', '≈ 345 m/s'], e: 'Electronic timing removes human reaction time, giving a precise result.', h: 'Convert ms to s.' },
    uz: { p: 'Ikki mikrofon qarsak bilan bir chiziqda bir-biridan 1.0 m uzoqlikda. Maʼlumot yozgich tovush ikkinchisiga birinchisidan 2.9 ms keyin yetganini qayd etadi. Tovush tezligi qancha?', s: ['v = d / t', '= 1.0 / (2.9 × 10⁻³)', '≈ 345 m/s'], e: 'Elektron vaqtlash inson reaksiya vaqtini yoʻqotib, aniq natija beradi.', h: 'ms ni s ga aylantiring.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student stands 50 m from a wall and hears the echo of a clap 0.30 s after clapping. Which line is wrong?', lines: ['The sound travels to the wall and back', 'Distance travelled = 50 m', 'Time = 0.30 s', 'v = 50 / 0.30 = 167 m/s, which seems too slow'], e: 'The sound goes there AND back: 100 m in 0.30 s, so v = 333 m/s. Forgetting the return trip halves the answer.', h: 'How far does an echo travel?' },
    uz: { p: 'Oʻquvchi devordan 50 m uzoqlikda turadi va qarsakning aks-sadosini qarsakdan 0.30 s keyin eshitadi. Qaysi qator notoʻgʻri?', lines: ['Tovush devorga borib, qaytib keladi', 'Bosib oʻtilgan masofa = 50 m', 'Vaqt = 0.30 s', 'v = 50 / 0.30 = 167 m/s, bu juda sekin koʻrinadi'], e: 'Tovush borib VA qaytadi: 0.30 s da 100 m, demak v = 333 m/s. Qaytish yoʻlini unutish javobni ikki baravar kamaytiradi.', h: 'Aks-sado qancha masofa bosib oʻtadi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of the two-microphone method in order.', items: ['Place two microphones a measured distance apart, in line with the sound source', 'Connect both to a fast timer or data logger', 'Make a sharp sound, such as a clap, beyond the first microphone', 'Read the time between the two signals', 'Divide the distance by the time'], e: 'The timer starts when the first microphone hears the sound and stops at the second.', h: 'Set up, connect, clap, read, divide.' },
    uz: { p: 'Ikki mikrofon usuli bosqichlarini tartiblang.', items: ['Ikki mikrofonni tovush manbai bilan bir chiziqda, oʻlchangan masofada joylashtirish', 'Ikkalasini tezkor taymer yoki maʼlumot yozgichga ulash', 'Birinchi mikrofon ortida qarsak kabi keskin tovush chiqarish', 'Ikki signal orasidagi vaqtni oʻqish', 'Masofani vaqtga boʻlish'], e: 'Taymer birinchi mikrofon tovushni eshitganda boshlanadi va ikkinchisida toʻxtaydi.', h: 'Oʻrnatish, ulash, qarsak, oʻqish, boʻlish.' },
  },
  // 12
  {
    t: 'fill', a: 680, u: 'm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'At 340 m/s, sound travels ___ m in 2.0 s.', e: 'd = v t = 340 × 2.0 = 680 m.', h: 'd = v t.' },
    uz: { p: 'Gapni toʻldiring.', sen: '340 m/s tezlikda tovush 2.0 s da ___ m yoʻl bosadi.', e: 'd = v t = 340 × 2.0 = 680 m.', h: 'd = v t.' },
  },
  // 13
  {
    t: 'num', a: 0.294, u: 's', d: 2, tol: 0.02,
    en: { p: 'A starting pistol is fired at one end of a 100 m track. How long does the sound take to reach a timekeeper at the finish? (v = 340 m/s)', s: ['t = d / v', '= 100 / 340', '≈ 0.294 s'], e: 'Almost 0.3 s — which is why timekeepers start their watches on the flash, not the bang, and why modern races use speakers behind each lane.', h: 't = d / v.' },
    uz: { p: 'Start toʻpponchasi 100 m yugurish yoʻlakchasining bir uchida otiladi. Tovush marradagi vaqt hisoblovchiga qancha vaqtda yetadi? (v = 340 m/s)', s: ['t = d / v', '= 100 / 340', '≈ 0.294 s'], e: 'Deyarli 0.3 s — shuning uchun vaqt hisoblovchilar soatni gumburlashdan emas, chaqnashdan boshlaydi, zamonaviy poygalarda esa har bir yoʻlak ortida karnay boʻladi.', h: 't = d / v.' },
  },
  // 14
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'High-pitched and low-pitched sounds travel through air at the same speed.', e: 'True. Otherwise music heard from the back of a hall would arrive scrambled. In air the speed depends on temperature, not on frequency or loudness.', h: 'Think of a concert heard from far away.' },
    uz: { p: 'Baland va past ohangli tovushlar havoda bir xil tezlikda tarqaladi.', e: 'Toʻgʻri. Aks holda zal oxiridan eshitilgan musiqa aralash-quralash yetib kelardi. Havoda tezlik chastota yoki balandlikka emas, haroratga bogʻliq.', h: 'Uzoqdan eshitilgan konsertni oʻylang.' },
  },
  // 15
  {
    t: 'num', a: 15, u: '°C', d: 2,
    en: { p: 'Using v ≈ 331 + 0.6θ, at what temperature is the speed of sound exactly 340 m/s?', s: ['340 = 331 + 0.6θ', '0.6θ = 9', 'θ = 15 °C'], e: 'The common textbook value of 340 m/s corresponds to a mild 15 °C day.', h: 'Rearrange for θ.' },
    uz: { p: 'v ≈ 331 + 0.6θ dan foydalanib, qanday haroratda tovush tezligi aynan 340 m/s?', s: ['340 = 331 + 0.6θ', '0.6θ = 9', 'θ = 15 °C'], e: 'Darsliklardagi keng tarqalgan 340 m/s qiymati moʻtadil 15 °C kunga mos keladi.', h: 'θ uchun ifodalang.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is sound faster in warm air than in cold air?', o: ['The air molecules move faster, so they pass the vibration on more quickly', 'Warm air is denser', 'Warm air contains more sound', 'Cold air absorbs the sound'], e: 'Sound is passed from molecule to molecule; faster-moving molecules carry the disturbance along more quickly.', h: 'What do warmer molecules do?' },
    uz: { p: 'Nima uchun iliq havoda tovush sovuq havodagidan tezroq?', o: ['Havo molekulalari tezroq harakatlanadi, shuning uchun tebranishni tezroq uzatadi', 'Iliq havo zichroq', 'Iliq havoda koʻproq tovush bor', 'Sovuq havo tovushni yutadi'], e: 'Tovush molekuladan molekulaga uzatiladi; tezroq harakatlanayotgan molekulalar gʻalayonni tezroq olib boradi.', h: 'Iliqroq molekulalar nima qiladi?' },
  },
  // 17
  {
    t: 'num', a: 2058, u: 'm', d: 2, tol: 0.02,
    en: { p: 'You count 6.0 s between a lightning flash and the thunder (v = 343 m/s). How far away is the storm?', s: ['d = v t', '= 343 × 6.0', '≈ 2058 m'], e: 'About 2 km. If the gap between flash and thunder shrinks with each strike, the storm is coming closer.', h: 'd = v t.' },
    uz: { p: 'Chaqmoq chaqnashi va momaqaldiroq orasida 6.0 s sanaysiz (v = 343 m/s). Boʻron qanchalik uzoqda?', s: ['d = v t', '= 343 × 6.0', '≈ 2058 m'], e: 'Taxminan 2 km. Agar chaqnash va momaqaldiroq orasidagi farq har bir chaqmoq bilan qisqarsa, boʻron yaqinlashmoqda.', h: 'd = v t.' },
  },
  // 18
  {
    t: 'num', a: 0.1, u: 's', d: 2,
    en: { p: 'Sound travels at 5900 m/s in steel. How long does a tap take to travel along a 590 m steel rail?', s: ['t = d / v', '= 590 / 5900', '= 0.1 s'], e: 'Through the air the same tap would take about 1.7 s — which is why you can hear a distant train through the rails before you hear it through the air.', h: 't = d / v.' },
    uz: { p: 'Poʻlatda tovush 5900 m/s tezlikda tarqaladi. Taqillatish 590 m poʻlat rels boʻylab qancha vaqtda oʻtadi?', s: ['t = d / v', '= 590 / 5900', '= 0.1 s'], e: 'Havo orqali xuddi shu taqillatish taxminan 1.7 s olardi — shuning uchun uzoqdagi poyezdni havo orqali eshitishdan oldin relslar orqali eshitish mumkin.', h: 't = d / v.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Sound travels faster in helium than in air at the same temperature. Why?', o: ['Helium atoms are much lighter, so they move faster and pass the vibration on more quickly', 'Helium is a solid', 'Helium is colder', 'Helium has no particles'], e: 'At the same temperature, lighter particles move faster. Sound in helium travels at nearly 1000 m/s.', h: 'Lighter particles at the same temperature.' },
    uz: { p: 'Bir xil haroratda geliyda tovush havodagidan tezroq tarqaladi. Nima uchun?', o: ['Geliy atomlari ancha yengil, shuning uchun ular tezroq harakatlanib, tebranishni tezroq uzatadi', 'Geliy qattiq jism', 'Geliy sovuqroq', 'Geliyda zarralar yoʻq'], e: 'Bir xil haroratda yengilroq zarralar tezroq harakatlanadi. Geliyda tovush deyarli 1000 m/s tezlikda tarqaladi.', h: 'Bir xil haroratda yengilroq zarralar.' },
  },
  // 20
  {
    t: 'num', a: 333, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: standing 50 m from a large wall, you clap so that each clap coincides with the echo of the one before. A friend times 20 intervals as 6.0 s. What is the speed of sound?', s: ['One interval = 6.0 / 20 = 0.30 s, the time for a there-and-back trip', 'Distance per interval = 2 × 50 = 100 m', 'v = 100 / 0.30 ≈ 333 m/s'], e: 'Timing 20 intervals instead of one spreads the reaction-time error over the whole run.', h: 'Each interval is one round trip.' },
    uz: { p: 'Amaliy: katta devordan 50 m uzoqlikda turib, har bir qarsak oldingisining aks-sadosiga toʻgʻri keladigan qilib chalasiz. Doʻstingiz 20 ta oraliqni 6.0 s deb oʻlchaydi. Tovush tezligi qancha?', s: ['Bitta oraliq = 6.0 / 20 = 0.30 s, borish-qaytish vaqti', 'Bir oraliqdagi masofa = 2 × 50 = 100 m', 'v = 100 / 0.30 ≈ 333 m/s'], e: '20 ta oraliqni bittasi oʻrniga vaqtlash reaksiya vaqti xatosini butun oʻlchashga taqsimlaydi.', h: 'Har bir oraliq — bitta borish-qaytish.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: why is the echo method more accurate with a wall 50 m away than with a wall 5 m away?', o: ['The echo time is longer, so a reaction-time error of about 0.1 s is a much smaller fraction of it', 'Nearby walls do not reflect sound', 'Sound is faster over long distances', 'The air is warmer far from the wall'], e: 'With a 5 m wall the echo returns in about 0.03 s — far quicker than anyone can react, so the timing would be meaningless.', h: 'Compare the reaction time with the echo time.' },
    uz: { p: 'Amaliy: nima uchun aks-sado usuli 5 m uzoqlikdagi devorga qaraganda 50 m uzoqlikdagi devor bilan aniqroq?', o: ['Aks-sado vaqti uzunroq, shuning uchun taxminan 0.1 s reaksiya vaqti xatosi uning ancha kichik qismi', 'Yaqin devorlar tovushni qaytarmaydi', 'Uzoq masofalarda tovush tezroq', 'Devordan uzoqda havo iliqroq'], e: '5 m devorda aks-sado taxminan 0.03 s da qaytadi — hech kim reaksiya qila olmaydigan darajada tez, shuning uchun vaqtlash maʼnosiz boʻlardi.', h: 'Reaksiya vaqtini aks-sado vaqti bilan solishtiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Sound travels faster in water than in air.', e: 'True. About 1480 m/s in water — more than four times its speed in air.', h: 'Liquids are stiffer than gases.' },
    uz: { p: 'Suvda tovush havodagidan tezroq tarqaladi.', e: 'Toʻgʻri. Suvda taxminan 1480 m/s — havodagi tezligidan toʻrt baravardan koʻproq.', h: 'Suyuqliklar gazlardan qattiqroq.' },
  },
  // 23
  {
    t: 'num', a: 3.5, u: 's', d: 2, tol: 0.02,
    en: { p: 'A hammer strikes one end of a 1200 m steel rail. How long does the sound take to reach the far end through the air? (v = 343 m/s)', s: ['t = d / v', '= 1200 / 343', '≈ 3.5 s'], e: 'Through the steel it takes only about 0.2 s, so a listener hears the tap twice: first through the rail, then through the air.', h: 't = d / v.' },
    uz: { p: 'Bolgʻa 1200 m poʻlat relsning bir uchiga uriladi. Tovush havo orqali uzoq uchiga qancha vaqtda yetadi? (v = 343 m/s)', s: ['t = d / v', '= 1200 / 343', '≈ 3.5 s'], e: 'Poʻlat orqali atigi taxminan 0.2 s ketadi, shuning uchun tinglovchi zarbani ikki marta eshitadi: avval rels orqali, soʻng havo orqali.', h: 't = d / v.' },
  },
  // 24
  {
    t: 'num', a: 680, u: 'm/s', d: 2,
    en: { p: 'A jet flies at Mach 2, twice the speed of sound. If the speed of sound at its altitude is 340 m/s, how fast is it flying?', s: ['v = Mach number × speed of sound', '= 2 × 340', '= 680 m/s'], e: 'Over 2400 km/h. The Mach number compares an aircraft’s speed with the local speed of sound.', h: 'Mach 2 = twice the speed of sound.' },
    uz: { p: 'Reaktiv samolyot Max 2 da, yaʼni tovush tezligidan ikki baravar tez uchadi. Agar uning balandligida tovush tezligi 340 m/s boʻlsa, u qanchalik tez uchmoqda?', s: ['v = Max soni × tovush tezligi', '= 2 × 340', '= 680 m/s'], e: 'Soatiga 2400 km dan ortiq. Max soni samolyot tezligini mahalliy tovush tezligi bilan solishtiradi.', h: 'Max 2 = tovush tezligidan ikki baravar.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'High in the atmosphere the air is about −50 °C. What happens to the speed of sound there?', o: ['It is lower — about 300 m/s — because the air is colder', 'It is higher, because the air is thinner', 'It is the same everywhere', 'Sound cannot travel there'], e: 'v ≈ 331 + 0.6 × (−50) = 301 m/s. So Mach 1 at cruising altitude is slower than Mach 1 at sea level.', h: 'Use v ≈ 331 + 0.6θ with a negative θ.' },
    uz: { p: 'Atmosferaning yuqori qismida havo taxminan −50 °C. U yerda tovush tezligiga nima boʻladi?', o: ['U kamroq — taxminan 300 m/s — chunki havo sovuqroq', 'U kattaroq, chunki havo siyrakroq', 'U hamma joyda bir xil', 'Tovush u yerda tarqala olmaydi'], e: 'v ≈ 331 + 0.6 × (−50) = 301 m/s. Demak parvoz balandligidagi Max 1 dengiz sathidagi Max 1 dan sekinroq.', h: 'Manfiy θ bilan v ≈ 331 + 0.6θ dan foydalaning.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A louder sound travels faster than a quiet one.', e: 'False. Loudness depends on amplitude, but the speed is set by the medium and its temperature.', h: 'What sets the speed?' },
    uz: { p: 'Balandroq tovush pastroq tovushdan tezroq tarqaladi.', e: 'Notoʻgʻri. Balandlik amplitudaga bogʻliq, tezlikni esa muhit va uning harorati belgilaydi.', h: 'Tezlikni nima belgilaydi?' },
  },
]);

export const wSpeedOfSound: Lesson = {
  id: 'w-speed-of-sound',
  title: 'The Speed of Sound',
  tagline: 'How fast sound travels, and how to measure it',
  level: 2,
  hook: 'Watch a firework from far away and the bang arrives seconds after the flash. Put your ear to a railway line and you hear a train long before it reaches you through the air. What decides how fast sound travels?',
  teaser: 'Next time: the family of electromagnetic waves, from radio waves to gamma rays.',
  concepts: [
    { heading: 'Sound needs a medium', body: 'Sound is passed from particle to particle, so it **cannot cross a vacuum**. In air at room temperature it travels at about **340 m/s** — roughly **1 km every 3 seconds**, about a millionth of the speed of light.' },
    { heading: 'Solids, liquids and gases', body: 'Sound is generally **fastest in solids** (steel ≈ 5900 m/s), slower in **liquids** (water ≈ 1480 m/s) and slowest in **gases**. What matters most is **stiffness**: tightly bonded particles pass the vibration on quickly.' },
    { heading: 'Temperature', body: 'In air, **v ≈ 331 + 0.6θ** m/s, with θ in °C. Warmer molecules move faster and pass the vibration on more quickly. The speed does **not** depend on pitch or loudness. In light gases such as helium, sound is much faster.' },
    { heading: 'Measuring it', body: '**Echo method**: clap in time with echoes from a distant wall and time many intervals — remember the sound goes **there and back**. **Two-microphone method**: a data logger times the sound between two microphones a known distance apart.' },
  ],
  formulas: [
    {
      name: 'Speed of sound in air',
      expr: 'v ≈ 331 + 0.6 θ',
      vars: [
        { sym: 'v', meaning: 'speed of sound in air', unit: 'm/s' },
        { sym: 'θ', meaning: 'air temperature', unit: '°C' },
      ],
      note: 'Distance from an echo: d = v t / 2. Mach number = aircraft speed ÷ local speed of sound.',
    },
  ],
  visual: { kind: 'sound-wave', caption: 'Compressions passing through air. Each particle only jiggles back and forth, but the pattern moves along at the speed of sound.' },
  worked: {
    title: 'How far is the storm?',
    steps: ['Air temperature 20 °C: v ≈ 331 + 0.6 × 20 = 343 m/s', 'Flash-to-thunder gap: 6.0 s', 'd = v t = 343 × 6.0 ≈ 2058 m', 'About 2 km away; if the gap shrinks, the storm is approaching'],
  },
  objectives: ['Compare the speed of sound in solids, liquids and gases', 'Use v ≈ 331 + 0.6θ and d = vt to solve sound-timing problems', 'Describe and evaluate the echo and two-microphone methods for measuring the speed of sound'],
  realWorld: 'Air-traffic controllers and pilots work in Mach numbers because the speed of sound — and so the onset of shock waves — falls with the cold air at cruising altitude.',
  questions: sosQs.questions,
  review: ['Sound needs a medium; about 340 m/s in air.', 'Fastest in solids, slowest in gases.', 'v ≈ 331 + 0.6θ; independent of pitch and loudness.', 'Echo: sound goes there and back; time many intervals.'],
};

export const wSpeedOfSoundUz: LessonPack = {
  c: [
    ['Tovushga muhit kerak', 'Tovush zarradan zarraga uzatiladi, shuning uchun u **vakuumdan oʻta olmaydi**. Xona haroratidagi havoda u taxminan **340 m/s** tezlikda tarqaladi — taxminan **har 3 soniyada 1 km**, yorugʻlik tezligining taxminan milliondan biri.'],
    ['Qattiq jismlar, suyuqliklar va gazlar', 'Tovush odatda **qattiq jismlarda eng tez** (poʻlat ≈ 5900 m/s), **suyuqliklarda** sekinroq (suv ≈ 1480 m/s) va **gazlarda** eng sekin. Eng muhimi — **qattiqlik**: mahkam bogʻlangan zarralar tebranishni tez uzatadi.'],
    ['Harorat', 'Havoda **v ≈ 331 + 0.6θ** m/s, θ °C da. Iliqroq molekulalar tezroq harakatlanib, tebranishni tezroq uzatadi. Tezlik ohang yoki balandlikka **bogʻliq emas**. Geliy kabi yengil gazlarda tovush ancha tez.'],
    ['Uni oʻlchash', '**Aks-sado usuli**: uzoqdagi devordan qaytgan aks-sadolarga mos qarsak chaling va koʻp oraliqlarni vaqtlang — tovush **borib-qaytishini** unutmang. **Ikki mikrofon usuli**: maʼlumot yozgich tovushni bir-biridan maʼlum masofadagi ikki mikrofon orasida vaqtlaydi.'],
  ],
  f: [{ n: 'Havoda tovush tezligi', v: ['havoda tovush tezligi', 'havo harorati'], note: 'Aks-sadodan masofa: d = v t / 2. Max soni = samolyot tezligi ÷ mahalliy tovush tezligi.' }],
  cap: 'Havodan oʻtayotgan siqilishlar. Har bir zarra faqat oldinga-orqaga tebranadi, lekin naqsh tovush tezligida harakatlanadi.',
  w: { t: 'Boʻron qanchalik uzoqda?', s: ['Havo harorati 20 °C: v ≈ 331 + 0.6 × 20 = 343 m/s', 'Chaqnashdan momaqaldiroqqacha: 6.0 s', 'd = v t = 343 × 6.0 ≈ 2058 m', 'Taxminan 2 km uzoqda; agar oraliq qisqarsa, boʻron yaqinlashmoqda'] },
  obj: ['Qattiq jismlar, suyuqliklar va gazlardagi tovush tezligini solishtirish', 'Tovush vaqtlash masalalarini yechish uchun v ≈ 331 + 0.6θ va d = vt dan foydalanish', 'Tovush tezligini oʻlchashning aks-sado va ikki mikrofon usullarini tavsiflash va baholash'],
  rw: 'Havo harakati dispetcherlari va uchuvchilar Max sonlarida ishlaydi, chunki tovush tezligi — va demak zarba toʻlqinlarining boshlanishi — parvoz balandligidagi sovuq havoda kamayadi.',
  r: ['Tovushga muhit kerak; havoda taxminan 340 m/s.', 'Qattiq jismlarda eng tez, gazlarda eng sekin.', 'v ≈ 331 + 0.6θ; ohang va balandlikka bogʻliq emas.', 'Aks-sado: tovush borib-qaytadi; koʻp oraliqlarni vaqtlang.'],
  hk: 'Uzoqdan otashbozlikni tomosha qiling — gumburlash chaqnashdan soniyalar keyin keladi. Qulogʻingizni temir yoʻl relsiga qoʻying — poyezdni u havo orqali yetib kelishidan ancha oldin eshitasiz. Tovush qanchalik tez tarqalishini nima hal qiladi?',
  tz: 'Keyingi safar: radio toʻlqinlardan gamma nurlargacha elektromagnit toʻlqinlar oilasi.',
  q: sosQs.uz,
};

export const NEW_WAVES_6 = [
  { unitId: 'waves-u2', lesson: wPipes, uz: wPipesUz, title: 'Quvurlardagi tovush', tagline: 'Havo ustunlari qanday musiqa yaratadi', prediction: { en: 'You blow across a bottle, then pour in some water and blow again. Do you think the note goes up, goes down or stays the same?', uz: 'Shisha ogʻzi ustidan puflaysiz, soʻng biroz suv quyib, yana puflaysiz. Sizningcha, nota koʻtariladimi, pasayadimi yoki oʻzgarmaydimi?' } },
  { unitId: 'waves-u2', lesson: wStrings, uz: wStringsUz, title: 'Tebranayotgan torlar', tagline: 'Uzunlik, taranglik va massa notani belgilaydi', prediction: { en: 'A guitarist tightens a string. Do you think the note will rise, fall or stay the same?', uz: 'Gitarachi torni taranglashtiradi. Sizningcha, nota koʻtariladimi, pasayadimi yoki oʻzgarmaydimi?' } },
  { unitId: 'waves-u2', lesson: wSpeedOfSound, uz: wSpeedOfSoundUz, title: 'Tovush tezligi', tagline: 'Tovush qanchalik tez tarqaladi va uni qanday oʻlchash mumkin', prediction: { en: 'Do you think sound travels faster through air, through water or through a steel rail?', uz: 'Sizningcha, tovush havo, suv yoki poʻlat rels orqali tezroq tarqaladimi?' } },
];
