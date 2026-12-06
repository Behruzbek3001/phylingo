import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 5 (nuclear physics). */
export const CH_ADV_5 = challengeSet('advanced-u5', [
  {
    l: 'a-half-life',
    t: 'num',
    a: 10,
    u: 'g',
    en: {
      p: 'A sample contains 80 g of a radioactive isotope with a half-life of 5.0 days. How much of the isotope is left after 15 days?',
      s: ['15 days = 3 half-lives', 'Left = 80 × ½ × ½ × ½ = 10 g'],
      e: 'Each half-life halves what is left, whatever the starting amount. After 3 half-lives one eighth remains.',
      h: 'Count the half-lives.',
    },
    uz: {
      p: 'Namunada yarim yemirilish davri 5.0 kun boʻlgan radioaktiv izotopdan 80 g bor. 15 kundan keyin izotopdan qancha qoladi?',
      s: ['15 kun = 3 ta yarim yemirilish davri', 'Qoladi = 80 × ½ × ½ × ½ = 10 g'],
      e: 'Har bir yarim yemirilish davri boshlangʻich miqdordan qatʼi nazar, qolgan qismni ikkiga boʻladi. 3 ta davrdan keyin sakkizdan biri qoladi.',
      h: 'Yarim yemirilish davrlarini sanang.',
    },
  },
  {
    l: 'a-half-life',
    t: 'num',
    a: 150,
    u: 'counts/min',
    practical: true,
    en: {
      p: 'A Geiger counter near a source reads 640 counts per minute. With the source removed it reads 40 counts per minute (background). What corrected count rate do you expect from the source after two half-lives?',
      s: ['Corrected rate now = 640 − 40 = 600 counts/min', 'After two half-lives: 600 × ¼ = 150 counts/min'],
      e: 'Background radiation from rocks, cosmic rays and the air must be subtracted before you use half-lives; it does not decay away with the source.',
      h: 'Subtract background first.',
    },
    uz: {
      p: 'Manba yonidagi Geyger hisoblagichi minutiga 640 ta qayd koʻrsatadi. Manba olib qoʻyilganda u minutiga 40 ta qayd (fon) koʻrsatadi. Ikki yarim yemirilish davridan keyin manbadan qanday tuzatilgan sanash tezligini kutasiz?',
      s: ['Hozirgi tuzatilgan tezlik = 640 − 40 = 600 qayd/min', 'Ikki davrdan keyin: 600 × ¼ = 150 qayd/min'],
      e: 'Jinslar, kosmik nurlar va havodan keladigan fon nurlanishini yarim yemirilish davrlaridan foydalanishdan oldin ayirish kerak; u manba bilan birga yemirilib ketmaydi.',
      h: 'Avval fonni ayiring.',
      u: 'qayd/min',
    },
  },
  {
    l: 'a-mass-energy',
    t: 'num',
    a: 2.7e-12,
    u: 'J',
    en: {
      p: 'In a nuclear reaction the products have 3.0 × 10⁻²⁹ kg less mass than the starting nuclei. How much energy is released? Take c = 3.0 × 10⁸ m/s.',
      s: ['E = Δm c² = 3.0 × 10⁻²⁹ × (3.0 × 10⁸)²', 'E = 2.7 × 10⁻¹² J'],
      e: 'A tiny loss of mass releases a lot of energy because c² is enormous. This is the source of energy in nuclear power stations and in the Sun.',
      h: 'E = Δm c².',
    },
    uz: {
      p: 'Yadro reaksiyasida mahsulotlarning massasi boshlangʻich yadrolarnikidan 3.0 × 10⁻²⁹ kg kam. Qancha energiya ajraladi? c = 3.0 × 10⁸ m/s deb oling.',
      s: ['E = Δm c² = 3.0 × 10⁻²⁹ × (3.0 × 10⁸)²', 'E = 2.7 × 10⁻¹² J'],
      e: 'Juda kichik massa yoʻqolishi koʻp energiya chiqaradi, chunki c² juda katta. Atom elektr stansiyalari va Quyosh energiyasining manbai shu.',
      h: 'E = Δm c².',
    },
  },
  {
    l: 'a-decay-equations',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Uranium-238 (92 protons) decays by emitting an alpha particle. What is the daughter nucleus?',
      o: ['Mass number 238, 90 protons', 'Mass number 236, 91 protons', 'Mass number 234, 90 protons', 'Mass number 234, 94 protons'],
      e: 'An alpha particle is a helium nucleus with 2 protons and 2 neutrons, so the mass number falls by 4 and the proton number by 2: thorium-234 with 90 protons.',
      h: 'Alpha: −4 mass number, −2 protons.',
    },
    uz: {
      p: 'Uran-238 (92 proton) alfa zarra chiqarib yemiriladi. Hosil boʻlgan yadro qanday?',
      o: ['Massa soni 238, 90 proton', 'Massa soni 236, 91 proton', 'Massa soni 234, 90 proton', 'Massa soni 234, 94 proton'],
      e: 'Alfa zarra — 2 proton va 2 neytrondan iborat geliy yadrosi, shuning uchun massa soni 4 ga, proton soni 2 ga kamayadi: 90 protonli toriy-234.',
      h: 'Alfa: massa soni −4, proton −2.',
    },
  },
  {
    l: 'a-radiation-types',
    t: 'mcq',
    a: 0,
    practical: true,
    en: {
      p: 'In an absorption test, the count rate from a source falls to background when a single sheet of paper is placed between it and the Geiger tube. What does the source emit?',
      o: ['Alpha particles only', 'Beta particles only', 'Gamma rays only', 'Beta and gamma together'],
      e: 'Alpha particles are heavily ionising and are stopped by paper or a few centimetres of air. Beta needs a few millimetres of aluminium and gamma needs thick lead.',
      h: 'Which radiation is stopped by paper?',
    },
    uz: {
      p: 'Yutilish sinovida manba va Geyger naychasi orasiga bitta qogʻoz varagʻi qoʻyilganda sanash tezligi fon darajasiga tushadi. Manba nima chiqaradi?',
      o: ['Faqat alfa zarralar', 'Faqat beta zarralar', 'Faqat gamma nurlar', 'Beta va gamma birga'],
      e: 'Alfa zarralar kuchli ionlashtiradi va qogʻoz yoki bir necha santimetr havo bilan toʻxtatiladi. Beta uchun bir necha millimetr alyuminiy, gamma uchun esa qalin qoʻrgʻoshin kerak.',
      h: 'Qaysi nurlanish qogʻoz bilan toʻxtatiladi?',
    },
  },
  {
    l: 'a-fission-fusion',
    t: 'mcq',
    a: 1,
    en: {
      p: 'How does the Sun produce its energy?',
      o: ['By burning hydrogen gas with oxygen', 'By fusion: hydrogen nuclei join to form helium', 'By fission: uranium nuclei split', 'By radioactive decay of carbon'],
      e: 'In the Sun’s core, at about 15 million kelvin, hydrogen nuclei fuse into helium. The products have slightly less mass, and that mass is released as energy.',
      h: 'Light nuclei joining.',
    },
    uz: {
      p: 'Quyosh energiyani qanday ishlab chiqaradi?',
      o: ['Vodorod gazini kislorod bilan yoqib', 'Termoyadro sintezi orqali: vodorod yadrolari birlashib geliy hosil qiladi', 'Boʻlinish orqali: uran yadrolari boʻlinadi', 'Uglerodning radioaktiv yemirilishi orqali'],
      e: 'Quyosh yadrosida, taxminan 15 million kelvin haroratda, vodorod yadrolari geliyga birlashadi. Mahsulotlarning massasi biroz kam va shu massa energiya sifatida ajraladi.',
      h: 'Yengil yadrolarning birlashishi.',
    },
  },
  {
    l: 'a-radiation-safety',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: handling a radioactive source with long tongs instead of fingers greatly reduces the dose to your hands.',
      e: 'True. The intensity of gamma radiation falls roughly with the square of the distance, so holding the source 30 cm away instead of 1 cm away cuts the dose hundreds of times.',
      h: 'Distance reduces the dose.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: radioaktiv manbani barmoqlar oʻrniga uzun qisqich bilan ushlash qoʻllaringizga tushadigan dozani juda kamaytiradi.',
      e: 'Rost. Gamma nurlanish intensivligi taxminan masofa kvadratiga teskari kamayadi, shuning uchun manbani 1 cm emas, 30 cm uzoqda ushlash dozani yuzlab marta kamaytiradi.',
      h: 'Masofa dozani kamaytiradi.',
    },
  },
  {
    l: 'a-dating',
    t: 'num',
    a: 11460,
    u: 'years',
    en: {
      p: 'A piece of ancient wood has only 25 % of the carbon-14 found in living wood. The half-life of carbon-14 is 5730 years. How old is the wood?',
      s: ['25 % left means two half-lives (100 → 50 → 25)', 'Age = 2 × 5730 = 11 460 years'],
      e: 'Living things keep topping up their carbon-14; after death it decays away. Measuring what is left dates objects up to about 50 000 years old.',
      h: 'How many halvings give 25 %?',
    },
    uz: {
      p: 'Qadimiy yogʻoch boʻlagida tirik yogʻochdagi uglerod-14 ning atigi 25 % i bor. Uglerod-14 ning yarim yemirilish davri 5730 yil. Yogʻoch necha yoshda?',
      s: ['25 % qolgani ikki yarim yemirilish davrini bildiradi (100 → 50 → 25)', 'Yoshi = 2 × 5730 = 11 460 yil'],
      e: 'Tirik organizmlar oʻz uglerod-14 ini doim toʻldirib turadi; nobud boʻlgandan keyin u yemirilib ketadi. Qolgan miqdorni oʻlchash taxminan 50 000 yilgacha boʻlgan buyumlarning yoshini aniqlaydi.',
      h: 'Necha marta ikkiga boʻlish 25 % beradi?',
      u: 'yil',
    },
  },
]);
