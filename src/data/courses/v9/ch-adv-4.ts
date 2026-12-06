import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 3 (atoms and quanta). */
export const CH_ADV_4 = challengeSet('advanced-u3', [
  {
    l: 'a-photoelectric',
    t: 'num',
    a: 3.98e-19,
    u: 'J',
    en: {
      p: 'What is the energy of one photon of green light of wavelength 500 nm? Take h = 6.63 × 10⁻³⁴ J s and c = 3.0 × 10⁸ m/s.',
      s: ['E = h c / λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 5.0 × 10⁻⁷', 'E = 3.98 × 10⁻¹⁹ J'],
      e: 'Each photon carries a tiny packet of energy, about 2.5 eV for green light. Shorter wavelengths, such as ultraviolet, carry more energy per photon.',
      h: 'E = h c / λ, with λ in metres.',
    },
    uz: {
      p: 'Toʻlqin uzunligi 500 nm boʻlgan yashil yorugʻlikning bitta fotoni energiyasi qancha? h = 6.63 × 10⁻³⁴ J s va c = 3.0 × 10⁸ m/s deb oling.',
      s: ['E = h c / λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 5.0 × 10⁻⁷', 'E = 3.98 × 10⁻¹⁹ J'],
      e: 'Har bir foton juda kichik energiya ulushini tashiydi, yashil yorugʻlik uchun taxminan 2.5 eV. Ultrabinafsha kabi qisqaroq toʻlqin uzunliklari har bir fotonda koʻproq energiya tashiydi.',
      h: 'E = h c / λ, λ metrda.',
    },
  },
  {
    l: 'a-photoelectric',
    t: 'num',
    a: 1,
    u: 'eV',
    en: {
      p: 'Light with photons of energy 3.0 eV falls on a metal whose work function is 2.0 eV. What is the maximum kinetic energy of the emitted electrons?',
      s: ['KE_max = photon energy − work function', 'KE_max = 3.0 − 2.0 = 1 eV'],
      e: 'Einstein’s photoelectric equation: one photon gives all its energy to one electron, and the work function is the least energy needed to free it.',
      h: 'KE = hf − φ.',
    },
    uz: {
      p: 'Fotonlari 3.0 eV energiyaga ega boʻlgan yorugʻlik chiqish ishi 2.0 eV boʻlgan metallga tushadi. Chiqarilgan elektronlarning eng katta kinetik energiyasi qancha?',
      s: ['KE_max = foton energiyasi − chiqish ishi', 'KE_max = 3.0 − 2.0 = 1 eV'],
      e: 'Eynshteynning fotoeffekt tenglamasi: bitta foton butun energiyasini bitta elektronga beradi, chiqish ishi esa uni ozod qilish uchun kerak boʻlgan eng kichik energiya.',
      h: 'KE = hf − φ.',
    },
  },
  {
    l: 'a-energy-levels',
    t: 'num',
    a: 10.2,
    u: 'eV',
    en: {
      p: 'An electron in a hydrogen atom drops from the −3.4 eV level to the −13.6 eV level. What is the energy of the photon emitted?',
      s: ['Photon energy = difference between the levels', 'E = −3.4 − (−13.6) = 10.2 eV'],
      e: 'The photon carries away exactly the energy the electron loses. 10.2 eV is in the ultraviolet: it is the first line of the Lyman series.',
      h: 'Subtract the two levels.',
    },
    uz: {
      p: 'Vodorod atomidagi elektron −3.4 eV sathdan −13.6 eV sathga tushadi. Chiqarilgan foton energiyasi qancha?',
      s: ['Foton energiyasi = sathlar orasidagi farq', 'E = −3.4 − (−13.6) = 10.2 eV'],
      e: 'Foton elektron yoʻqotgan energiyani aynan olib ketadi. 10.2 eV ultrabinafsha sohada: bu Layman seriyasining birinchi chizigʻi.',
      h: 'Ikki sathni ayiring.',
    },
  },
  {
    l: 'a-duality',
    t: 'num',
    a: 7.29e-10,
    u: 'm',
    en: {
      p: 'What is the de Broglie wavelength of an electron (mass 9.1 × 10⁻³¹ kg) moving at 1.0 × 10⁶ m/s? Take h = 6.63 × 10⁻³⁴ J s.',
      s: ['λ = h / (m v) = 6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × 1.0 × 10⁶)', 'λ = 7.29 × 10⁻¹⁰ m'],
      e: 'This is similar to the spacing of atoms in a crystal, which is why electrons diffract through crystals and electron microscopes can see such fine detail.',
      h: 'λ = h / (m v).',
    },
    uz: {
      p: '1.0 × 10⁶ m/s tezlikda harakatlanayotgan elektronning (massasi 9.1 × 10⁻³¹ kg) de Broyl toʻlqin uzunligi qancha? h = 6.63 × 10⁻³⁴ J s deb oling.',
      s: ['λ = h / (m v) = 6.63 × 10⁻³⁴ / (9.1 × 10⁻³¹ × 1.0 × 10⁶)', 'λ = 7.29 × 10⁻¹⁰ m'],
      e: 'Bu kristalldagi atomlar orasidagi masofaga yaqin, shuning uchun elektronlar kristallarda difraksiyalanadi va elektron mikroskoplar juda mayda tafsilotlarni koʻra oladi.',
      h: 'λ = h / (m v).',
    },
  },
  {
    l: 'a-energy-levels',
    t: 'mcq',
    a: 1,
    practical: true,
    en: {
      p: 'You look at a sodium street lamp through a diffraction grating and see only a few sharp bright lines of colour instead of a rainbow. What does this show?',
      o: ['The grating is broken', 'Electrons in sodium atoms can only have certain energies, so only certain photon energies are emitted', 'Sodium gives out every colour equally', 'The lamp is too hot'],
      e: 'Each line comes from a jump between two fixed energy levels. A line spectrum is direct evidence that atomic energy levels are discrete.',
      h: 'Fixed levels → fixed colours.',
    },
    uz: {
      p: 'Siz natriyli koʻcha chirogʻiga difraksion panjara orqali qaraysiz va kamalak oʻrniga faqat bir nechta aniq yorugʻ rangli chiziqni koʻrasiz. Bu nimani koʻrsatadi?',
      o: ['Panjara buzilgan', 'Natriy atomlaridagi elektronlar faqat maʼlum energiyalarga ega boʻla oladi, shuning uchun faqat maʼlum foton energiyalari chiqariladi', 'Natriy hamma ranglarni bir xil chiqaradi', 'Chiroq juda issiq'],
      e: 'Har bir chiziq ikki aniq energetik sath orasidagi oʻtishdan hosil boʻladi. Chiziqli spektr atom energetik sathlari diskret ekanining bevosita dalilidir.',
      h: 'Aniq sathlar → aniq ranglar.',
    },
  },
  {
    l: 'a-lasers',
    t: 'mcq',
    a: 3,
    en: {
      p: 'Which pair of properties makes laser light different from the light of an ordinary bulb?',
      o: ['It is white and spreads out widely', 'It travels faster and is hotter', 'It has many wavelengths and random phases', 'It is monochromatic (one wavelength) and coherent (waves in step)'],
      e: 'Stimulated emission produces photons that copy one another, giving a single wavelength with all the waves in phase. That makes a narrow beam that can be focused to a tiny spot.',
      h: 'One colour, in step.',
    },
    uz: {
      p: 'Qaysi xususiyatlar jufti lazer yorugʻligini oddiy lampochka yorugʻligidan farq qildiradi?',
      o: ['U oq va keng tarqaladi', 'U tezroq tarqaladi va issiqroq', 'Unda koʻp toʻlqin uzunligi va tartibsiz fazalar bor', 'U monoxromatik (bitta toʻlqin uzunligi) va kogerent (toʻlqinlar bir maromda)'],
      e: 'Majburiy nurlanish bir-birini takrorlaydigan fotonlar hosil qiladi va barcha toʻlqinlari bir fazada boʻlgan yagona toʻlqin uzunligini beradi. Bu juda kichik nuqtaga fokuslasa boʻladigan ingichka nur hosil qiladi.',
      h: 'Bitta rang, bir maromda.',
    },
  },
  {
    l: 'a-xrays',
    t: 'tf',
    a: true,
    practical: true,
    en: {
      p: 'True or false: a radiographer stands behind a lead-lined screen while taking an X-ray, because X-rays are ionising and repeated small doses add up.',
      e: 'True. One X-ray is a small dose for the patient, but staff take many each day. Lead absorbs X-rays strongly, so the screen keeps the radiographer’s total dose low.',
      h: 'Ionising radiation and repeated doses.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: rentgenolog rentgen surati olayotganda qoʻrgʻoshin qoplangan toʻsiq orqasida turadi, chunki rentgen nurlari ionlashtiruvchi va takroriy kichik dozalar yigʻilib boradi.',
      e: 'Rost. Bitta rentgen surati bemor uchun kichik doza, lekin xodimlar har kuni koʻp surat oladi. Qoʻrgʻoshin rentgen nurlarini kuchli yutadi, shuning uchun toʻsiq rentgenologning umumiy dozasini past saqlaydi.',
      h: 'Ionlashtiruvchi nurlanish va takroriy dozalar.',
    },
  },
  {
    l: 'a-atom',
    t: 'mcq',
    a: 0,
    en: {
      p: 'In Rutherford’s experiment most alpha particles passed straight through thin gold foil, but a very few bounced back. What did this show?',
      o: ['An atom is mostly empty space with a tiny, dense, positive nucleus', 'Atoms are solid balls of positive charge', 'Gold is not made of atoms', 'Alpha particles have no charge'],
      e: 'Most particles missed everything, so the atom is mostly empty. The rare large deflections needed a small, massive, positive centre: the nucleus.',
      h: 'Most pass through, a few bounce.',
    },
    uz: {
      p: 'Rezerford tajribasida alfa zarralarining aksariyati yupqa oltin folgadan toʻgʻri oʻtib ketdi, juda oz qismi esa orqaga qaytdi. Bu nimani koʻrsatdi?',
      o: ['Atom asosan boʻshliqdan iborat, uning markazida juda kichik, zich, musbat yadro bor', 'Atomlar musbat zaryadning qattiq sharlari', 'Oltin atomlardan tashkil topmagan', 'Alfa zarralarida zaryad yoʻq'],
      e: 'Zarralarning aksariyati hech narsaga tegmadi, demak atom asosan boʻsh. Kamdan-kam katta ogʻishlar uchun kichik, massiv, musbat markaz — yadro kerak edi.',
      h: 'Koʻpi oʻtadi, ozi qaytadi.',
    },
  },
]);
