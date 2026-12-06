import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 4 (gases and thermodynamics). */
export const CH_ADV_2 = challengeSet('advanced-u4', [
  {
    l: 'a-boyle',
    t: 'num',
    a: 150,
    u: 'kPa',
    practical: true,
    en: {
      p: 'A sealed syringe holds 60 cm³ of air at 100 kPa. You push the plunger slowly until the volume is 40 cm³, keeping the temperature constant. What does the pressure gauge read?',
      s: ['Boyle’s law: p₁ V₁ = p₂ V₂', 'p₂ = 100 × 60 / 40 = 150 kPa'],
      e: 'At constant temperature the pressure is inversely proportional to the volume. Pushing slowly lets the air stay at room temperature.',
      h: 'p V = constant.',
    },
    uz: {
      p: 'Germetik shpritsda 100 kPa bosimdagi 60 cm³ havo bor. Siz porshenni asta-sekin itarib, haroratni oʻzgartirmagan holda hajmni 40 cm³ ga keltirasiz. Manometr nimani koʻrsatadi?',
      s: ['Boyl qonuni: p₁ V₁ = p₂ V₂', 'p₂ = 100 × 60 / 40 = 150 kPa'],
      e: 'Oʻzgarmas haroratda bosim hajmga teskari proporsional. Asta-sekin itarish havoning xona haroratida qolishiga imkon beradi.',
      h: 'p V = oʻzgarmas.',
    },
  },
  {
    l: 'a-gas',
    t: 'num',
    a: 127,
    u: 'kPa',
    practical: true,
    en: {
      p: 'A sealed flask of air at 100 kPa and 20 °C is placed in boiling water at 100 °C. What pressure should its gauge show? (Use kelvin: add 273.)',
      s: ['At constant volume p / T is constant: T₁ = 293 K, T₂ = 373 K', 'p₂ = 100 × 373 / 293 = 127 kPa'],
      e: 'Gas laws only work with absolute temperatures. Using 20 and 100 in degrees Celsius would wrongly give five times the pressure.',
      h: 'p / T constant, with T in kelvin.',
    },
    uz: {
      p: '100 kPa bosim va 20 °C haroratdagi havo bilan toʻldirilgan germetik kolba 100 °C dagi qaynoq suvga qoʻyiladi. Uning manometri qanday bosimni koʻrsatishi kerak? (Kelvindan foydalaning: 273 ni qoʻshing.)',
      s: ['Oʻzgarmas hajmda p / T oʻzgarmas: T₁ = 293 K, T₂ = 373 K', 'p₂ = 100 × 373 / 293 = 127 kPa'],
      e: 'Gaz qonunlari faqat absolyut harorat bilan ishlaydi. Selsiy boʻyicha 20 va 100 dan foydalanish notoʻgʻri ravishda besh baravar bosim berardi.',
      h: 'p / T oʻzgarmas, T kelvinda.',
    },
  },
  {
    l: 'a-gas',
    t: 'num',
    a: 99700,
    u: 'Pa',
    en: {
      p: 'What is the pressure of 2.0 mol of an ideal gas at 300 K in a 0.050 m³ container? Take R = 8.31 J/(mol K).',
      s: ['p = n R T / V = 2.0 × 8.31 × 300 / 0.050', 'p = 99 700 Pa'],
      e: 'This is close to atmospheric pressure. The ideal gas equation pV = nRT links all four quantities for any gas at ordinary conditions.',
      h: 'p = n R T / V.',
    },
    uz: {
      p: '0.050 m³ idishdagi 300 K haroratli 2.0 mol ideal gazning bosimi qancha? R = 8.31 J/(mol K) deb oling.',
      s: ['p = n R T / V = 2.0 × 8.31 × 300 / 0.050', 'p = 99 700 Pa'],
      e: 'Bu atmosfera bosimiga yaqin. pV = nRT ideal gaz tenglamasi oddiy sharoitdagi har qanday gaz uchun toʻrtala kattalikni bogʻlaydi.',
      h: 'p = n R T / V.',
    },
  },
  {
    l: 'a-gas-work',
    t: 'num',
    a: 200,
    u: 'J',
    en: {
      p: 'A gas expands at a constant pressure of 1.0 × 10⁵ Pa, and its volume increases by 2.0 × 10⁻³ m³. How much work does the gas do?',
      s: ['W = p ΔV', 'W = 1.0 × 10⁵ × 2.0 × 10⁻³ = 200 J'],
      e: 'An expanding gas pushes its surroundings back and does work on them; on a p–V graph this work is the area under the line.',
      h: 'W = p ΔV.',
    },
    uz: {
      p: 'Gaz 1.0 × 10⁵ Pa oʻzgarmas bosimda kengayadi va uning hajmi 2.0 × 10⁻³ m³ ga ortadi. Gaz qancha ish bajaradi?',
      s: ['W = p ΔV', 'W = 1.0 × 10⁵ × 2.0 × 10⁻³ = 200 J'],
      e: 'Kengayayotgan gaz atrofini orqaga itarib, uning ustida ish bajaradi; p–V grafigida bu ish chiziq ostidagi yuzaga teng.',
      h: 'W = p ΔV.',
    },
  },
  {
    l: 'a-engines',
    t: 'num',
    a: 50,
    u: '%',
    en: {
      p: 'A heat engine takes in heat at 600 K and rejects it at 300 K. What is the maximum possible (Carnot) efficiency?',
      s: ['Efficiency = 1 − T_cold / T_hot = 1 − 300 / 600', 'Efficiency = 0.50 = 50 %'],
      e: 'No engine working between these temperatures can do better. Real engines lose more to friction and heat leaks, so they are well below this limit.',
      h: '1 − T_cold / T_hot, in kelvin.',
    },
    uz: {
      p: 'Issiqlik dvigateli issiqlikni 600 K da oladi va 300 K da chiqarib tashlaydi. Mumkin boʻlgan eng katta (Karno) FIK qancha?',
      s: ['FIK = 1 − T_sovuq / T_issiq = 1 − 300 / 600', 'FIK = 0.50 = 50 %'],
      e: 'Shu haroratlar orasida ishlaydigan hech bir dvigatel bundan yaxshiroq ishlay olmaydi. Haqiqiy dvigatellar ishqalanish va issiqlik sizishiga koʻproq yoʻqotadi, shuning uchun bu chegaradan ancha past.',
      h: '1 − T_sovuq / T_issiq, kelvinda.',
    },
  },
  {
    l: 'a-kinetic-theory',
    t: 'mcq',
    a: 1,
    en: {
      p: 'The absolute (kelvin) temperature of a gas is doubled. What happens to the average kinetic energy of its molecules?',
      o: ['It stays the same', 'It doubles', 'It becomes four times as large', 'It halves'],
      e: 'The average kinetic energy of the molecules is proportional to the kelvin temperature (½ m c² = 3/2 k T), so doubling T doubles it. Their rms speed rises only by √2.',
      h: 'KE ∝ T in kelvin.',
    },
    uz: {
      p: 'Gazning absolyut (kelvin) harorati ikki baravar oshiriladi. Uning molekulalarining oʻrtacha kinetik energiyasi qanday oʻzgaradi?',
      o: ['Oʻzgarmaydi', 'Ikki baravar ortadi', 'Toʻrt baravar ortadi', 'Ikki baravar kamayadi'],
      e: 'Molekulalarning oʻrtacha kinetik energiyasi kelvin haroratiga proporsional (½ m c² = 3/2 k T), shuning uchun T ni ikki baravar oshirish uni ikki baravar oshiradi. Ularning oʻrtacha kvadratik tezligi faqat √2 marta ortadi.',
      h: 'Kelvinda KE ∝ T.',
    },
  },
  {
    l: 'a-heat-pumps',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a heat pump can deliver more heat energy into a house than the electrical energy it uses.',
      e: 'True. It does not make the heat; it moves heat from the cold outside air or ground into the house. A typical heat pump delivers 3 J of heat for every 1 J of electricity.',
      h: 'It moves heat rather than making it.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: issiqlik nasosi uyga oʻzi sarflagan elektr energiyasidan koʻproq issiqlik energiyasi yetkazib bera oladi.',
      e: 'Rost. U issiqlikni hosil qilmaydi; issiqlikni sovuq tashqi havo yoki yerdan uyga koʻchiradi. Odatiy issiqlik nasosi har 1 J elektr energiyasiga 3 J issiqlik beradi.',
      h: 'U issiqlikni hosil qilmaydi, koʻchiradi.',
    },
  },
]);
