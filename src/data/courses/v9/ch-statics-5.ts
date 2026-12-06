import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Statics unit 6 (materials and elasticity). */
export const CH_STATICS_5 = challengeSet('statics-u6', [
  {
    l: 's-strain',
    t: 'num',
    a: 5e-4,
    u: '',
    en: {
      p: 'A steel wire 2.0 m long stretches by 1.0 mm under a load. What is the strain?',
      s: ['Strain = extension / original length = 1.0 × 10⁻³ / 2.0', 'Strain = 5.0 × 10⁻⁴'],
      e: 'Strain is a ratio of two lengths, so it has no unit. Always convert the extension and the length to the same unit first.',
      h: 'Extension ÷ original length, same units.',
    },
    uz: {
      p: 'Uzunligi 2.0 m boʻlgan poʻlat sim yuk taʼsirida 1.0 mm ga choʻziladi. Nisbiy deformatsiya qancha?',
      s: ['Nisbiy deformatsiya = choʻzilish / dastlabki uzunlik = 1.0 × 10⁻³ / 2.0', 'Nisbiy deformatsiya = 5.0 × 10⁻⁴'],
      e: 'Nisbiy deformatsiya ikki uzunlikning nisbati, shuning uchun birligi yoʻq. Avval choʻzilish va uzunlikni bir xil birlikka oʻtkazing.',
      h: 'Choʻzilish ÷ dastlabki uzunlik, bir xil birliklarda.',
    },
  },
  {
    l: 's-young',
    t: 'num',
    a: 2e11,
    u: 'Pa',
    practical: true,
    en: {
      p: 'In a Searle’s apparatus experiment, a wire of cross-sectional area 1.0 × 10⁻⁷ m² and length 2.0 m stretches 2.0 mm under a 20 N load. What is the Young modulus of the wire?',
      s: ['Stress = 20 / 1.0 × 10⁻⁷ = 2.0 × 10⁸ Pa; strain = 2.0 × 10⁻³ / 2.0 = 1.0 × 10⁻³', 'E = stress / strain = 2.0 × 10⁸ / 1.0 × 10⁻³ = 2.0 × 10¹¹ Pa'],
      e: 'A long, thin wire is used so that a measurable extension appears with a modest load. 2.0 × 10¹¹ Pa is typical of steel.',
      h: 'E = stress ÷ strain.',
    },
    uz: {
      p: 'Syorl asbobi bilan oʻtkazilgan tajribada koʻndalang kesim yuzasi 1.0 × 10⁻⁷ m² va uzunligi 2.0 m boʻlgan sim 20 N yuk taʼsirida 2.0 mm ga choʻziladi. Simning Yung moduli qancha?',
      s: ['Mexanik kuchlanish = 20 / 1.0 × 10⁻⁷ = 2.0 × 10⁸ Pa; nisbiy deformatsiya = 2.0 × 10⁻³ / 2.0 = 1.0 × 10⁻³', 'E = kuchlanish / nisbiy deformatsiya = 2.0 × 10⁸ / 1.0 × 10⁻³ = 2.0 × 10¹¹ Pa'],
      e: 'Oʻrtacha yukda oʻlchasa boʻladigan choʻzilish hosil boʻlishi uchun uzun ingichka sim ishlatiladi. 2.0 × 10¹¹ Pa poʻlat uchun odatiy qiymat.',
      h: 'E = kuchlanish ÷ nisbiy deformatsiya.',
    },
  },
  {
    l: 's-young',
    t: 'num',
    a: 1.96e-7,
    u: 'm²',
    practical: true,
    en: {
      p: 'Before a Young modulus experiment you measure the wire’s diameter with a micrometer as 0.50 mm. What is its cross-sectional area?',
      s: ['Radius = 0.25 mm = 0.25 × 10⁻³ m', 'A = π r² = π × (0.25 × 10⁻³)² = 1.96 × 10⁻⁷ m²'],
      e: 'The diameter is measured at several places along the wire and averaged, because the area depends on its square, so any error in it is doubled in the area.',
      h: 'Halve the diameter, then π r².',
    },
    uz: {
      p: 'Yung moduli tajribasidan oldin siz mikrometr bilan simning diametrini 0.50 mm deb oʻlchaysiz. Uning koʻndalang kesim yuzasi qancha?',
      s: ['Radiusi = 0.25 mm = 0.25 × 10⁻³ m', 'A = π r² = π × (0.25 × 10⁻³)² = 1.96 × 10⁻⁷ m²'],
      e: 'Diametr sim boʻylab bir necha joyda oʻlchanib, oʻrtachasi olinadi, chunki yuza uning kvadratiga bogʻliq va undagi har qanday xato yuzada ikki baravar ortadi.',
      h: 'Diametrni ikkiga boʻling, soʻng π r².',
    },
  },
  {
    l: 's-elastic-energy',
    t: 'num',
    a: 1,
    u: 'J',
    en: {
      p: 'A spring with spring constant 200 N/m is stretched by 0.10 m. How much elastic potential energy does it store?',
      s: ['E = ½ k x²', 'E = ½ × 200 × 0.10² = 1 J'],
      e: 'The stored energy is the area under the force–extension line, a triangle, which gives ½ k x². Doubling the stretch stores four times the energy.',
      h: 'E = ½ k x².',
    },
    uz: {
      p: 'Bikrligi 200 N/m boʻlgan prujina 0.10 m ga choʻzilgan. U qancha elastik potensial energiya toʻplaydi?',
      s: ['E = ½ k x²', 'E = ½ × 200 × 0.10² = 1 J'],
      e: 'Toʻplangan energiya kuch–choʻzilish chizigʻi ostidagi uchburchak yuzasiga teng, bu ½ k x² ni beradi. Choʻzilishni ikki baravar oshirish toʻrt baravar koʻp energiya toʻplaydi.',
      h: 'E = ½ k x².',
    },
  },
  {
    l: 's-springs-combo',
    t: 'num',
    a: 20,
    u: 'N/m',
    en: {
      p: 'Two identical springs, each with k = 40 N/m, are hung one below the other (in series). What is the spring constant of the pair?',
      s: ['In series: 1/k = 1/40 + 1/40 = 2/40', 'k = 40 / 2 = 20 N/m'],
      e: 'In series each spring carries the full load, so the total stretch doubles and the combination is half as stiff. Side by side (in parallel) it would be 80 N/m.',
      h: 'Series springs: add the reciprocals.',
    },
    uz: {
      p: 'Har birining bikrligi k = 40 N/m boʻlgan ikkita bir xil prujina birining ostiga ikkinchisi (ketma-ket) osilgan. Juftlikning bikrligi qancha?',
      s: ['Ketma-ket: 1/k = 1/40 + 1/40 = 2/40', 'k = 40 / 2 = 20 N/m'],
      e: 'Ketma-ket ulanganda har bir prujina toʻliq yukni koʻtaradi, shuning uchun umumiy choʻzilish ikki baravar ortadi va juftlik ikki baravar yumshoqroq. Yonma-yon (parallel) ulansa 80 N/m boʻlardi.',
      h: 'Ketma-ket prujinalar: teskari qiymatlarini qoʻshing.',
    },
  },
  {
    l: 's-stress-strain-graph',
    t: 'mcq',
    a: 1,
    en: {
      p: 'What does the gradient of the straight first part of a stress–strain graph tell you?',
      o: ['The breaking stress', 'The Young modulus of the material', 'The elastic limit', 'The energy stored per unit volume'],
      e: 'In the linear region stress ∝ strain, and the constant of proportionality, stress / strain, is the Young modulus. A steeper line means a stiffer material.',
      h: 'Stress ÷ strain.',
    },
    uz: {
      p: 'Kuchlanish–deformatsiya grafigining toʻgʻri chiziqli birinchi qismining qiyaligi nimani bildiradi?',
      o: ['Uzilish kuchlanishini', 'Materialning Yung modulini', 'Elastiklik chegarasini', 'Birlik hajmda toʻplangan energiyani'],
      e: 'Chiziqli sohada kuchlanish nisbiy deformatsiyaga proporsional, proporsionallik koeffitsiyenti — kuchlanish / nisbiy deformatsiya — Yung modulidir. Tikroq chiziq qattiqroq materialni bildiradi.',
      h: 'Kuchlanish ÷ nisbiy deformatsiya.',
    },
  },
  {
    l: 's-elastic-plastic',
    t: 'tf',
    a: true,
    practical: true,
    en: {
      p: 'True or false: if you load a copper wire beyond its elastic limit and then remove the load, it stays permanently longer than before.',
      e: 'True. Beyond the elastic limit the deformation is plastic: layers of atoms slip past one another and do not slide back, so the wire keeps a permanent extension.',
      h: 'Elastic returns, plastic stays.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: mis simga elastiklik chegarasidan ortiq yuk osib, soʻng yukni olib tashlasangiz, u avvalgidan butunlay uzunroq boʻlib qoladi.',
      e: 'Rost. Elastiklik chegarasidan keyin deformatsiya plastik boʻladi: atom qatlamlari bir-biriga nisbatan siljiydi va orqaga qaytmaydi, shuning uchun sim doimiy choʻzilishni saqlab qoladi.',
      h: 'Elastik qaytadi, plastik qoladi.',
    },
  },
  {
    l: 's-material-choice',
    t: 'mcq',
    a: 3,
    en: {
      p: 'Which set of properties is best for a climbing rope?',
      o: ['Brittle, stiff and dense', 'Low strength and plastic', 'Very stiff with no stretch at all', 'High tensile strength, some elastic stretch and low density'],
      e: 'A climbing rope must not break, must stretch elastically to absorb a fall gently (spreading the stopping force over time) and should be light to carry. Nylon fits all three.',
      h: 'It must catch a fall gently.',
    },
    uz: {
      p: 'Alpinistlar arqoni uchun qaysi xususiyatlar toʻplami eng yaxshi?',
      o: ['Moʻrt, qattiq va zich', 'Kam mustahkam va plastik', 'Juda qattiq, umuman choʻzilmaydigan', 'Choʻzilishga yuqori mustahkamlik, biroz elastik choʻzilish va kichik zichlik'],
      e: 'Alpinistlar arqoni uzilmasligi, yiqilishni yumshoq toʻxtatish uchun elastik choʻzilishi (toʻxtatuvchi kuchni vaqt boʻyicha taqsimlab) va olib yurish uchun yengil boʻlishi kerak. Neylon uchalasiga ham mos keladi.',
      h: 'U yiqilishni yumshoq toʻxtatishi kerak.',
    },
  },
]);
