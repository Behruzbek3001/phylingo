import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Waves unit 2 (superposition and sound). */
export const CH_WAVES_3 = challengeSet('waves-u2', [
  {
    l: 'w-strings',
    t: 'num',
    a: 200,
    u: 'Hz',
    en: {
      p: 'A guitar string 0.60 m long vibrates in its fundamental mode. Waves travel along it at 240 m/s. What is the frequency of the note?',
      s: ['Fundamental: the string is half a wavelength, so λ = 2 × 0.60 = 1.2 m', 'f = v / λ = 240 / 1.2 = 200 Hz'],
      e: 'The ends of the string are nodes, so the simplest standing wave fits half a wavelength. Pressing a fret shortens the string and raises the note.',
      h: 'Fundamental: λ = 2L.',
    },
    uz: {
      p: 'Uzunligi 0.60 m boʻlgan gitara tori asosiy rejimda tebranadi. Toʻlqinlar u boʻylab 240 m/s tezlikda tarqaladi. Notaning chastotasi qancha?',
      s: ['Asosiy rejim: tor yarim toʻlqin uzunligiga teng, demak λ = 2 × 0.60 = 1.2 m', 'f = v / λ = 240 / 1.2 = 200 Hz'],
      e: 'Torning uchlari tugunlar, shuning uchun eng oddiy turgʻun toʻlqinga yarim toʻlqin uzunligi sigʻadi. Pardani bosish torni qisqartiradi va notani koʻtaradi.',
      h: 'Asosiy rejim: λ = 2L.',
    },
  },
  {
    l: 'w-speed-of-sound',
    t: 'num',
    a: 340,
    u: 'm/s',
    practical: true,
    en: {
      p: 'Students stand 85 m from a tall wall and clap. A stopwatch shows the echo returns 0.50 s after the clap. What is the speed of sound?',
      s: ['The sound travels to the wall and back: 2 × 85 = 170 m', 'v = 170 / 0.50 = 340 m/s'],
      e: 'Echo timing is a classic outdoor method. Clapping in rhythm with the echo and timing 20 claps reduces the reaction-time error a lot.',
      h: 'There and back.',
    },
    uz: {
      p: 'Oʻquvchilar baland devordan 85 m uzoqlikda turib qarsak chalishadi. Sekundomer aks-sado qarsakdan 0.50 s keyin qaytganini koʻrsatadi. Tovush tezligi qancha?',
      s: ['Tovush devorgacha borib qaytadi: 2 × 85 = 170 m', 'v = 170 / 0.50 = 340 m/s'],
      e: 'Aks-sadoni oʻlchash ochiq joydagi klassik usul. Aks-sado ritmida qarsak chalib, 20 ta qarsakni oʻlchash reaksiya vaqti xatosini ancha kamaytiradi.',
      h: 'Borib-qaytish.',
    },
  },
  {
    l: 'w-beats',
    t: 'num',
    a: 444,
    u: 'Hz',
    practical: true,
    en: {
      p: 'While tuning a guitar, you play its string together with a 440 Hz tuning fork and hear the loudness rise and fall 4 times a second. The string is sharp. What is its frequency?',
      s: ['Beat frequency = |f₁ − f₂| = 4 Hz', 'The string is sharp (higher), so f = 440 + 4 = 444 Hz'],
      e: 'Two close frequencies drift in and out of step, giving beats at their difference frequency. Tightening or loosening the string until the beats stop tunes it.',
      h: 'Beats = difference of frequencies.',
    },
    uz: {
      p: 'Gitarani sozlayotganda siz torni 440 Hz kamerton bilan birga chalasiz va ovoz balandligi sekundiga 4 marta kuchayib-pasayishini eshitasiz. Tor baland sozlangan. Uning chastotasi qancha?',
      s: ['Tepish chastotasi = |f₁ − f₂| = 4 Hz', 'Tor baland (chastotasi yuqori), demak f = 440 + 4 = 444 Hz'],
      e: 'Ikki yaqin chastota navbat bilan mos tushib va tushmay, ular farqiga teng chastotali tepishlar hosil qiladi. Tepishlar yoʻqolguncha torni tortish yoki boʻshatish uni sozlaydi.',
      h: 'Tepishlar = chastotalar farqi.',
    },
  },
  {
    l: 'w-doppler',
    t: 'mcq',
    a: 1,
    en: {
      p: 'An ambulance with its siren on drives towards you, passes, and drives away. What do you hear?',
      o: ['The same pitch all the time', 'A higher pitch as it approaches, then a lower pitch as it moves away', 'A lower pitch as it approaches, then a higher pitch as it moves away', 'The siren gets louder but the pitch never changes'],
      e: 'As the source approaches, the wavefronts are squashed together, so the wavelength is shorter and the frequency you hear is higher. Moving away stretches them out.',
      h: 'Approaching → squashed waves.',
    },
    uz: {
      p: 'Sirenasi yoqilgan tez yordam mashinasi siz tomonga keladi, yoningizdan oʻtadi va uzoqlashadi. Siz nimani eshitasiz?',
      o: ['Doim bir xil balandlikdagi tovush', 'Yaqinlashayotganda balandroq, uzoqlashayotganda pastroq tovush', 'Yaqinlashayotganda pastroq, uzoqlashayotganda balandroq tovush', 'Sirena kuchliroq eshitiladi, lekin tovush balandligi hech oʻzgarmaydi'],
      e: 'Manba yaqinlashganda toʻlqin frontlari siqiladi, shuning uchun toʻlqin uzunligi qisqaroq va eshitiladigan chastota yuqoriroq. Uzoqlashganda ular choʻziladi.',
      h: 'Yaqinlashish → siqilgan toʻlqinlar.',
    },
  },
  {
    l: 'w-decibels',
    t: 'mcq',
    a: 2,
    en: {
      p: 'A sound level rises from 60 dB to 80 dB. By what factor has the intensity increased?',
      o: ['2 times', '20 times', '100 times', '1000 times'],
      e: 'Each 10 dB is a tenfold increase in intensity, so 20 dB is 10 × 10 = 100 times. The decibel scale squeezes a huge range of intensities into manageable numbers.',
      h: 'Every 10 dB = × 10.',
    },
    uz: {
      p: 'Tovush darajasi 60 dB dan 80 dB gacha koʻtariladi. Intensivlik necha marta ortgan?',
      o: ['2 marta', '20 marta', '100 marta', '1000 marta'],
      e: 'Har 10 dB intensivlikning oʻn baravar ortishi, demak 20 dB — 10 × 10 = 100 marta. Detsibel shkalasi juda katta intensivlik oraligʻini qulay sonlarga sigʻdiradi.',
      h: 'Har 10 dB = × 10.',
    },
  },
  {
    l: 'w-ultrasound',
    t: 'num',
    a: 300,
    u: 'm',
    practical: true,
    en: {
      p: 'A ship’s sonar sends an ultrasound pulse down to the sea bed. The echo returns after 0.40 s. Sound travels at 1500 m/s in sea water. How deep is the sea?',
      s: ['Distance there and back = 1500 × 0.40 = 600 m', 'Depth = 600 / 2 = 300 m'],
      e: 'The pulse goes down and comes back, so the depth is half the total distance. Ultrasound is used because its short wavelength gives sharp echoes.',
      h: 'Halve the round trip.',
    },
    uz: {
      p: 'Kemaning sonari dengiz tubiga ultratovush impulsi yuboradi. Aks-sado 0.40 s dan keyin qaytadi. Dengiz suvida tovush 1500 m/s tezlikda tarqaladi. Dengiz qancha chuqur?',
      s: ['Borib-qaytish masofasi = 1500 × 0.40 = 600 m', 'Chuqurlik = 600 / 2 = 300 m'],
      e: 'Impuls pastga tushib, qaytib keladi, shuning uchun chuqurlik umumiy masofaning yarmiga teng. Ultratovush ishlatiladi, chunki uning qisqa toʻlqin uzunligi aniq aks-sado beradi.',
      h: 'Borib-qaytish masofasini ikkiga boʻling.',
    },
  },
  {
    l: 'w-interference',
    t: 'mcq',
    a: 0,
    en: {
      p: 'Two loudspeakers play the same note in phase. At a point where the path difference to the two speakers is half a wavelength, what do you hear?',
      o: ['A quiet spot, because the waves cancel', 'A loud spot, because the waves add', 'The note at double the frequency', 'The note at half the frequency'],
      e: 'A path difference of λ/2 puts a crest from one speaker on a trough from the other: destructive interference. Whole-wavelength differences give loud spots.',
      h: 'Crest meets trough.',
    },
    uz: {
      p: 'Ikki karnay bir xil notani bir xil fazada chalmoqda. Ikki karnaygacha yoʻllar farqi yarim toʻlqin uzunligiga teng boʻlgan nuqtada nimani eshitasiz?',
      o: ['Jimjit joy, chunki toʻlqinlar bir-birini soʻndiradi', 'Baland joy, chunki toʻlqinlar qoʻshiladi', 'Ikki baravar chastotali nota', 'Yarim chastotali nota'],
      e: 'λ/2 yoʻl farqi bitta karnay toʻlqinining doʻngligini ikkinchisining chuqurligiga toʻgʻri keltiradi: soʻndiruvchi interferensiya. Butun toʻlqin uzunligiga teng farqlar baland joylarni beradi.',
      h: 'Doʻnglik chuqurlikka uchraydi.',
    },
  },
]);
