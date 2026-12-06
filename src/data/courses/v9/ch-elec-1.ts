import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Electricity unit 1 (electric charge). */
export const CH_ELEC_1 = challengeSet('electricity-u1', [
  {
    l: 'e-coulomb',
    t: 'num',
    a: 0.6,
    u: 'N',
    en: {
      p: 'Two small charged spheres carry +2.0 µC and +3.0 µC and are 0.30 m apart. Taking k = 9.0 × 10⁹ N m² C⁻², what is the force between them?',
      s: ['F = k q₁ q₂ / r² = 9.0 × 10⁹ × 2.0 × 10⁻⁶ × 3.0 × 10⁻⁶ / 0.30²', 'F = 0.054 / 0.090 = 0.6 N (repulsive)'],
      e: 'Both charges are positive, so they repel. Coulomb’s law is an inverse-square law, just like gravity, but far stronger.',
      h: 'F = k q₁ q₂ / r².',
    },
    uz: {
      p: 'Ikkita kichik zaryadlangan sharda +2.0 µC va +3.0 µC zaryad bor, ular orasidagi masofa 0.30 m. k = 9.0 × 10⁹ N m² C⁻² deb olsak, ular orasidagi kuch qancha?',
      s: ['F = k q₁ q₂ / r² = 9.0 × 10⁹ × 2.0 × 10⁻⁶ × 3.0 × 10⁻⁶ / 0.30²', 'F = 0.054 / 0.090 = 0.6 N (itarish)'],
      e: 'Ikkala zaryad ham musbat, shuning uchun ular itarishadi. Kulon qonuni xuddi tortishish kabi teskari kvadrat qonuni, lekin ancha kuchliroq.',
      h: 'F = k q₁ q₂ / r².',
    },
  },
  {
    l: 'e-charge',
    t: 'num',
    a: 2e10,
    u: '',
    en: {
      p: 'A balloon rubbed on hair gains a charge of −3.2 nC. How many extra electrons is that? (The charge of one electron is −1.6 × 10⁻¹⁹ C.)',
      s: ['n = Q / e = 3.2 × 10⁻⁹ / 1.6 × 10⁻¹⁹', 'n = 2.0 × 10¹⁰'],
      e: 'Even a tiny static charge means billions of electrons, because each one carries so little charge. Charge always comes in whole numbers of e.',
      h: 'Divide by the charge of one electron.',
    },
    uz: {
      p: 'Sochga ishqalangan shar −3.2 nC zaryad oladi. Bu qancha ortiqcha elektron? (Bitta elektron zaryadi −1.6 × 10⁻¹⁹ C.)',
      s: ['n = Q / e = 3.2 × 10⁻⁹ / 1.6 × 10⁻¹⁹', 'n = 2.0 × 10¹⁰'],
      e: 'Hatto juda kichik statik zaryad ham milliardlab elektronni bildiradi, chunki har biri juda kichik zaryad tashiydi. Zaryad doim e ning butun soniga teng boʻladi.',
      h: 'Bitta elektron zaryadiga boʻling.',
    },
  },
  {
    l: 'e-electroscope',
    t: 'mcq',
    a: 0,
    practical: true,
    en: {
      p: 'A gold-leaf electroscope is already charged negatively, so its leaf stands out. You bring a negatively charged rod near the cap without touching it. What happens to the leaf?',
      o: ['It rises further', 'It falls', 'It does not move', 'It falls and then rises with the opposite charge'],
      e: 'The rod repels more electrons down from the cap to the stem and leaf, so they carry more negative charge and repel each other more strongly.',
      h: 'Like charges repel.',
    },
    uz: {
      p: 'Oltin bargli elektroskop allaqachon manfiy zaryadlangan, shuning uchun uning bargi ochilib turibdi. Siz uning qalpogʻiga tegizmasdan manfiy zaryadlangan tayoqchani yaqinlashtirasiz. Barg bilan nima boʻladi?',
      o: ['Yanada koʻtariladi', 'Tushadi', 'Qimirlamaydi', 'Tushadi, soʻng qarama-qarshi zaryad bilan koʻtariladi'],
      e: 'Tayoqcha qalpoqdagi koʻproq elektronni sterjen va barg tomon itaradi, shuning uchun ular koʻproq manfiy zaryad oladi va bir-birini kuchliroq itaradi.',
      h: 'Bir xil zaryadlar itarishadi.',
    },
  },
  {
    l: 'e-charge-transfer',
    t: 'mcq',
    a: 2,
    practical: true,
    en: {
      p: 'A polythene rod becomes negatively charged when rubbed with a woollen cloth. What has happened?',
      o: ['Protons moved from the rod to the cloth', 'Positive charge was created in the cloth', 'Electrons moved from the cloth to the rod', 'The rod lost electrons'],
      e: 'Only electrons move when materials are rubbed. Polythene holds electrons more strongly than wool, so it gains them and becomes negative, while the cloth is left positive.',
      h: 'Only electrons move.',
    },
    uz: {
      p: 'Polietilen tayoqcha jun mato bilan ishqalanganda manfiy zaryadlanadi. Nima sodir boʻldi?',
      o: ['Protonlar tayoqchadan matoga oʻtdi', 'Matoda musbat zaryad paydo qilindi', 'Elektronlar matodan tayoqchaga oʻtdi', 'Tayoqcha elektron yoʻqotdi'],
      e: 'Materiallar ishqalanganda faqat elektronlar koʻchadi. Polietilen elektronlarni jundan kuchliroq ushlaydi, shuning uchun ularni olib manfiy boʻladi, mato esa musbat qoladi.',
      h: 'Faqat elektronlar koʻchadi.',
    },
  },
  {
    l: 'e-conductors',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: metals conduct electricity well because some of their electrons are free to move through the whole metal.',
      e: 'True. In a metal the outer electrons are not tied to one atom, so a small push from a voltage makes them drift. Insulators have no such free charges.',
      h: 'Think of free electrons.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: metallar elektrni yaxshi oʻtkazadi, chunki ularning baʼzi elektronlari butun metall boʻylab erkin harakatlana oladi.',
      e: 'Rost. Metallda tashqi elektronlar bitta atomga bogʻlanmagan, shuning uchun kuchlanishning kichik turtkisi ularni siljitadi. Izolyatorlarda bunday erkin zaryadlar yoʻq.',
      h: 'Erkin elektronlar haqida oʻylang.',
    },
  },
  {
    l: 'e-static-dangers',
    t: 'mcq',
    a: 1,
    en: {
      p: 'Why is an aircraft connected to the ground with a wire before it is refuelled?',
      o: ['To make the fuel flow faster', 'So that any static charge flows safely to earth instead of causing a spark near the fuel vapour', 'To charge the fuel tank', 'To stop the aircraft rolling'],
      e: 'Fuel rushing through a pipe and air rubbing on the plane can build up static charge. Earthing lets it drain away, so a spark cannot ignite the fuel vapour.',
      h: 'Sparks and fuel do not mix.',
    },
    uz: {
      p: 'Nima uchun samolyotga yoqilgʻi quyishdan oldin u sim bilan yerga ulanadi?',
      o: ['Yoqilgʻi tezroq oqishi uchun', 'Har qanday statik zaryad yoqilgʻi bugʻi yonida uchqun hosil qilmasdan, xavfsiz yerga oqib ketishi uchun', 'Yoqilgʻi bakini zaryadlash uchun', 'Samolyot dumalab ketmasligi uchun'],
      e: 'Quvur boʻylab oqayotgan yoqilgʻi va samolyotga ishqalanayotgan havo statik zaryad toʻplashi mumkin. Yerga ulash uni oqizib yuboradi, shuning uchun uchqun yoqilgʻi bugʻini yondira olmaydi.',
      h: 'Uchqun va yoqilgʻi bir-biriga toʻgʻri kelmaydi.',
    },
  },
  {
    l: 'e-coulomb',
    t: 'mcq',
    a: 3,
    en: {
      p: 'The distance between two point charges is halved. What happens to the force between them?',
      o: ['It halves', 'It doubles', 'It stays the same', 'It becomes four times as large'],
      e: 'F ∝ 1 / r², so halving r multiplies the force by 2² = 4.',
      h: 'Inverse-square law.',
    },
    uz: {
      p: 'Ikki nuqtaviy zaryad orasidagi masofa ikki baravar kamaytiriladi. Ular orasidagi kuch qanday oʻzgaradi?',
      o: ['Ikki baravar kamayadi', 'Ikki baravar ortadi', 'Oʻzgarmaydi', 'Toʻrt baravar ortadi'],
      e: 'F ∝ 1 / r², shuning uchun r ni ikki baravar kamaytirish kuchni 2² = 4 ga koʻpaytiradi.',
      h: 'Teskari kvadrat qonuni.',
    },
  },
]);
