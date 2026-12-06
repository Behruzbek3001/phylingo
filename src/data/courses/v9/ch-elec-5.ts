import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Electricity unit 5 (magnetism and induction). */
export const CH_ELEC_5 = challengeSet('electricity-u5', [
  {
    l: 'e-wire-force',
    t: 'num',
    a: 0.3,
    u: 'N',
    en: {
      p: 'A wire 0.50 m long carries 3.0 A at right angles to a magnetic field of 0.20 T. What force acts on the wire?',
      s: ['F = B I L', 'F = 0.20 × 3.0 × 0.50 = 0.3 N'],
      e: 'The force is greatest when the wire is at right angles to the field and zero when it is parallel. Fleming’s left-hand rule gives its direction.',
      h: 'F = B I L.',
    },
    uz: {
      p: 'Uzunligi 0.50 m boʻlgan simdan 0.20 T magnit maydonga perpendikulyar ravishda 3.0 A tok oqmoqda. Simga qanday kuch taʼsir qiladi?',
      s: ['F = B I L', 'F = 0.20 × 3.0 × 0.50 = 0.3 N'],
      e: 'Sim maydonga perpendikulyar boʻlganda kuch eng katta, parallel boʻlganda esa nolga teng. Uning yoʻnalishini Flemingning chap qoʻl qoidasi beradi.',
      h: 'F = B I L.',
    },
  },
  {
    l: 'e-induction',
    t: 'num',
    a: 11.5,
    u: 'V',
    en: {
      p: 'A transformer has 1000 turns on its primary coil and 50 turns on its secondary. The primary is connected to 230 V a.c. What is the secondary voltage?',
      s: ['V_s / V_p = N_s / N_p', 'V_s = 230 × 50 / 1000 = 11.5 V'],
      e: 'A step-down transformer has fewer turns on the secondary, so the voltage falls in the same ratio. It only works with alternating current.',
      h: 'Voltage ratio = turns ratio.',
    },
    uz: {
      p: 'Transformatorning birlamchi chulgʻamida 1000 ta, ikkilamchisida 50 ta oʻram bor. Birlamchi chulgʻam 230 V oʻzgaruvchan tokka ulangan. Ikkilamchi kuchlanish qancha?',
      s: ['V_s / V_p = N_s / N_p', 'V_s = 230 × 50 / 1000 = 11.5 V'],
      e: 'Pasaytiruvchi transformatorning ikkilamchi chulgʻamida oʻramlar kamroq, shuning uchun kuchlanish xuddi shu nisbatda kamayadi. U faqat oʻzgaruvchan tok bilan ishlaydi.',
      h: 'Kuchlanishlar nisbati = oʻramlar nisbati.',
    },
  },
  {
    l: 'e-flux',
    t: 'num',
    a: 20,
    u: 'V',
    en: {
      p: 'A coil of 200 turns and area 0.050 m² sits at right angles to a 0.40 T field. The field is switched off and falls to zero in 0.20 s. What average emf is induced?',
      s: ['Flux linkage = N B A = 200 × 0.40 × 0.050 = 4.0 Wb', 'emf = change in flux linkage / time = 4.0 / 0.20 = 20 V'],
      e: 'Faraday’s law: the induced emf equals the rate of change of flux linkage. Switching the field off faster would give a larger emf.',
      h: 'emf = Δ(N Φ) / Δt.',
    },
    uz: {
      p: '200 oʻramli, yuzasi 0.050 m² boʻlgan gʻaltak 0.40 T maydonga perpendikulyar joylashgan. Maydon oʻchiriladi va 0.20 s da nolga tushadi. Qanday oʻrtacha EYK induksiyalanadi?',
      s: ['Oqim ilashishi = N B A = 200 × 0.40 × 0.050 = 4.0 Wb', 'EYK = oqim ilashishi oʻzgarishi / vaqt = 4.0 / 0.20 = 20 V'],
      e: 'Faradey qonuni: induksiya EYK si oqim ilashishining oʻzgarish tezligiga teng. Maydonni tezroq oʻchirish kattaroq EYK beradi.',
      h: 'EYK = Δ(N Φ) / Δt.',
    },
  },
  {
    l: 'e-particle-field',
    t: 'num',
    a: 3.2e-15,
    u: 'N',
    en: {
      p: 'An electron (charge 1.6 × 10⁻¹⁹ C) moves at 2.0 × 10⁶ m/s at right angles to a magnetic field of 0.010 T. What force acts on it?',
      s: ['F = B q v', 'F = 0.010 × 1.6 × 10⁻¹⁹ × 2.0 × 10⁶ = 3.2 × 10⁻¹⁵ N'],
      e: 'The force is always at right angles to the velocity, so it changes the electron’s direction but not its speed: the electron moves in a circle.',
      h: 'F = B q v.',
    },
    uz: {
      p: 'Elektron (zaryadi 1.6 × 10⁻¹⁹ C) 0.010 T magnit maydonga perpendikulyar ravishda 2.0 × 10⁶ m/s tezlikda harakatlanmoqda. Unga qanday kuch taʼsir qiladi?',
      s: ['F = B q v', 'F = 0.010 × 1.6 × 10⁻¹⁹ × 2.0 × 10⁶ = 3.2 × 10⁻¹⁵ N'],
      e: 'Kuch doim tezlikka perpendikulyar, shuning uchun u elektronning tezligini emas, yoʻnalishini oʻzgartiradi: elektron aylana boʻylab harakatlanadi.',
      h: 'F = B q v.',
    },
  },
  {
    l: 'e-solenoids',
    t: 'mcq',
    a: 3,
    practical: true,
    en: {
      p: 'You test an electromagnet by counting how many paper clips it can pick up. Which change would let it pick up the most?',
      o: ['Remove the iron core', 'Use fewer turns of wire', 'Reverse the current', 'Add more turns, increase the current and keep a soft iron core'],
      e: 'The field of a solenoid grows with the number of turns and the current, and a soft iron core concentrates it many times. Reversing the current only swaps the poles.',
      h: 'Turns, current and core.',
    },
    uz: {
      p: 'Siz elektromagnitni u nechta qogʻoz qisqichni koʻtara olishini sanab sinaysiz. Qaysi oʻzgarish unga eng koʻp qisqichni koʻtarishga imkon beradi?',
      o: ['Temir oʻzakni olib tashlash', 'Sim oʻramlarini kamaytirish', 'Tok yoʻnalishini teskari qilish', 'Oʻramlarni koʻpaytirish, tokni oshirish va yumshoq temir oʻzakni qoldirish'],
      e: 'Solenoid maydoni oʻramlar soni va tok bilan ortadi, yumshoq temir oʻzak esa uni koʻp marta kuchaytiradi. Tokni teskari qilish faqat qutblarni almashtiradi.',
      h: 'Oʻramlar, tok va oʻzak.',
    },
  },
  {
    l: 'e-generators',
    t: 'mcq',
    a: 1,
    practical: true,
    en: {
      p: 'A magnet is dropped through a coil connected to a data logger, which records a voltage pulse. What happens if the magnet is dropped from higher up?',
      o: ['The pulse is smaller', 'The pulse is taller and shorter, because the magnet moves faster through the coil', 'There is no pulse at all', 'The pulse is exactly the same'],
      e: 'A faster magnet changes the flux linkage more quickly, so the induced emf is larger and the pulse lasts a shorter time.',
      h: 'Faster change → bigger emf.',
    },
    uz: {
      p: 'Magnit maʼlumot yozuvchi qurilmaga ulangan gʻaltak ichidan tashlab yuboriladi va qurilma kuchlanish impulsini qayd etadi. Magnit balandroqdan tashlansa nima boʻladi?',
      o: ['Impuls kichikroq boʻladi', 'Impuls balandroq va qisqaroq boʻladi, chunki magnit gʻaltakdan tezroq oʻtadi', 'Umuman impuls boʻlmaydi', 'Impuls aynan bir xil boʻladi'],
      e: 'Tezroq magnit oqim ilashishini tezroq oʻzgartiradi, shuning uchun induksiya EYK si kattaroq va impuls qisqaroq davom etadi.',
      h: 'Tezroq oʻzgarish → kattaroq EYK.',
    },
  },
  {
    l: 'e-lenz',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a strong magnet dropped down a vertical copper pipe falls much more slowly than it would through a plastic pipe.',
      e: 'True. The falling magnet induces eddy currents in the copper, and by Lenz’s law their magnetic field opposes the motion that causes them. Plastic does not conduct, so there are no eddy currents.',
      h: 'Lenz’s law opposes the change.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: vertikal mis quvurga tashlangan kuchli magnit plastik quvurdagiga qaraganda ancha sekin tushadi.',
      e: 'Rost. Tushayotgan magnit misda uyurmali toklar hosil qiladi, Lens qoidasiga koʻra ularning magnit maydoni ularni keltirib chiqaruvchi harakatga qarshilik qiladi. Plastik tok oʻtkazmaydi, shuning uchun unda uyurmali toklar yoʻq.',
      h: 'Lens qoidasi oʻzgarishga qarshilik qiladi.',
    },
  },
  {
    l: 'e-motors',
    t: 'mcq',
    a: 0,
    en: {
      p: 'What is the job of the split-ring commutator in a simple d.c. motor?',
      o: ['To reverse the current in the coil every half turn so it keeps spinning the same way', 'To increase the voltage of the supply', 'To make the magnetic field stronger', 'To stop the coil from overheating'],
      e: 'Without the commutator the forces would push the coil back after half a turn. Reversing the current at the right moment keeps the turning effect in the same direction.',
      h: 'What would happen after half a turn?',
    },
    uz: {
      p: 'Oddiy oʻzgarmas tok motoridagi ikkiga boʻlingan halqali kollektorning vazifasi nima?',
      o: ['Gʻaltak bir tomonga aylanishda davom etishi uchun undagi tokni har yarim aylanishda teskari qilish', 'Manba kuchlanishini oshirish', 'Magnit maydonni kuchaytirish', 'Gʻaltakning qizib ketishiga yoʻl qoʻymaslik'],
      e: 'Kollektor boʻlmasa, yarim aylanishdan keyin kuchlar gʻaltakni orqaga itarardi. Tokni kerakli paytda teskari qilish aylantiruvchi taʼsirni bir yoʻnalishda saqlaydi.',
      h: 'Yarim aylanishdan keyin nima boʻlardi?',
    },
  },
]);
