import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Advanced unit 7 (fluids). */
export const CH_ADV_3 = challengeSet('advanced-u7', [
  {
    l: 'a-fluid-pressure',
    t: 'num',
    a: 1e5,
    u: 'Pa',
    en: {
      p: 'A diver swims 10 m below the surface of a lake. Taking the density of water as 1000 kg/m³ and g = 10 N/kg, what is the pressure due to the water at that depth?',
      s: ['p = ρ g h', 'p = 1000 × 10 × 10 = 100 000 Pa'],
      e: 'Every 10 m of water adds about one atmosphere of pressure, so the diver feels about twice the pressure at the surface in total.',
      h: 'p = ρ g h.',
    },
    uz: {
      p: 'Gʻavvos koʻl sirtidan 10 m chuqurlikda suzmoqda. Suv zichligini 1000 kg/m³ va g = 10 N/kg deb olsak, bu chuqurlikda suv hosil qilgan bosim qancha?',
      s: ['p = ρ g h', 'p = 1000 × 10 × 10 = 100 000 Pa'],
      e: 'Har 10 m suv taxminan bir atmosfera bosim qoʻshadi, shuning uchun gʻavvos jami sirtdagidan taxminan ikki baravar koʻp bosimni sezadi.',
      h: 'p = ρ g h.',
    },
  },
  {
    l: 'a-buoyancy',
    t: 'num',
    a: 1.2,
    u: 'N',
    practical: true,
    en: {
      p: 'A stone is lowered into a full displacement (Eureka) can, and 120 cm³ of water overflows into a measuring cylinder. Water has a density of 1.0 g/cm³ and g = 10 N/kg. What is the upthrust on the stone?',
      s: ['Mass of water displaced = 120 × 1.0 = 120 g = 0.12 kg', 'Upthrust = weight of water displaced = 0.12 × 10 = 1.2 N'],
      e: 'Archimedes’ principle: the upthrust equals the weight of the fluid pushed aside. A newton meter reading the stone in air and in water would differ by the same 1.2 N.',
      h: 'Upthrust = weight of displaced water.',
    },
    uz: {
      p: 'Tosh toʻla quyilgan siqib chiqarish (Arximed) idishiga tushiriladi va oʻlchov silindriga 120 cm³ suv toshib chiqadi. Suv zichligi 1.0 g/cm³, g = 10 N/kg. Toshga taʼsir qiluvchi itarib chiqaruvchi kuch qancha?',
      s: ['Siqib chiqarilgan suv massasi = 120 × 1.0 = 120 g = 0.12 kg', 'Itarib chiqaruvchi kuch = siqib chiqarilgan suv ogʻirligi = 0.12 × 10 = 1.2 N'],
      e: 'Arximed qonuni: itarib chiqaruvchi kuch siqib chiqarilgan suyuqlik ogʻirligiga teng. Toshni havoda va suvda oʻlchagan dinamometr koʻrsatkichlari ham xuddi shu 1.2 N ga farq qiladi.',
      h: 'Itarib chiqaruvchi kuch = siqib chiqarilgan suv ogʻirligi.',
    },
  },
  {
    l: 'a-hydraulics',
    t: 'num',
    a: 2500,
    u: 'N',
    en: {
      p: 'In a hydraulic jack the small piston has an area of 2.0 cm² and the large piston 100 cm². A force of 50 N is applied to the small piston. What force does the large piston exert?',
      s: ['Pressure is the same in both: F₂ / A₂ = F₁ / A₁', 'F₂ = 50 × 100 / 2.0 = 2500 N'],
      e: 'Pascal’s principle: pressure is passed on equally through the liquid. A 50 times larger area gives a 50 times larger force, though the large piston moves only a fiftieth as far.',
      h: 'Same pressure, bigger area.',
    },
    uz: {
      p: 'Gidravlik domkratda kichik porshen yuzasi 2.0 cm², katta porshenniki 100 cm². Kichik porshenga 50 N kuch qoʻyiladi. Katta porshen qanday kuch beradi?',
      s: ['Ikkalasida bosim bir xil: F₂ / A₂ = F₁ / A₁', 'F₂ = 50 × 100 / 2.0 = 2500 N'],
      e: 'Paskal qonuni: bosim suyuqlik orqali barcha tomonga bir xil uzatiladi. 50 baravar katta yuza 50 baravar katta kuch beradi, lekin katta porshen ellik baravar kam yoʻl bosadi.',
      h: 'Bir xil bosim, kattaroq yuza.',
    },
  },
  {
    l: 'x-fluids',
    t: 'num',
    a: 8,
    u: 'm/s',
    en: {
      p: 'Water flows at 2.0 m/s through a pipe of cross-sectional area 4.0 cm². The pipe narrows to 1.0 cm². How fast does the water flow in the narrow part?',
      s: ['Continuity: A₁ v₁ = A₂ v₂', 'v₂ = 4.0 × 2.0 / 1.0 = 8 m/s'],
      e: 'The same volume of water must pass each point every second, so where the pipe is narrower the water has to move faster. That is why putting your thumb over a hosepipe makes a fast jet.',
      h: 'A v = constant.',
    },
    uz: {
      p: 'Suv koʻndalang kesim yuzasi 4.0 cm² boʻlgan quvurda 2.0 m/s tezlikda oqmoqda. Quvur 1.0 cm² gacha torayadi. Tor qismda suv qanday tezlikda oqadi?',
      s: ['Uzluksizlik: A₁ v₁ = A₂ v₂', 'v₂ = 4.0 × 2.0 / 1.0 = 8 m/s'],
      e: 'Har sekundda har bir nuqtadan bir xil hajmdagi suv oʻtishi kerak, shuning uchun quvur tor joyda suv tezroq harakatlanishi kerak. Shuning uchun shlang uchini barmoq bilan yopsangiz, tez oqim chiqadi.',
      h: 'A v = oʻzgarmas.',
    },
  },
  {
    l: 'a-bernoulli',
    t: 'mcq',
    a: 0,
    en: {
      p: 'You hold a strip of paper below your lips and blow across the top of it. The paper rises. Why?',
      o: ['The fast-moving air above the paper has a lower pressure than the still air below it', 'Your breath pushes the paper up from below', 'The paper becomes lighter when you blow', 'Fast air has a higher pressure, which lifts the paper'],
      e: 'Bernoulli’s principle: where a fluid flows faster, its pressure is lower. The higher pressure of the still air underneath pushes the paper up, as on an aircraft wing.',
      h: 'Faster flow → lower pressure.',
    },
    uz: {
      p: 'Siz qogʻoz tasmasini lablaringiz ostida ushlab, uning ustidan puflaysiz. Qogʻoz koʻtariladi. Nima uchun?',
      o: ['Qogʻoz ustidagi tez harakatlanayotgan havo bosimi uning ostidagi qimirlamayotgan havodan past', 'Nafasingiz qogʻozni pastdan yuqoriga itaradi', 'Puflaganingizda qogʻoz yengillashadi', 'Tez havoning bosimi yuqori va u qogʻozni koʻtaradi'],
      e: 'Bernulli qonuni: suyuqlik yoki gaz qayerda tezroq oqsa, u yerda bosimi pastroq. Ostdagi qimirlamayotgan havoning yuqoriroq bosimi qogʻozni yuqoriga itaradi, xuddi samolyot qanotidagi kabi.',
      h: 'Tezroq oqim → pastroq bosim.',
    },
  },
  {
    l: 'a-viscosity',
    t: 'mcq',
    a: 2,
    practical: true,
    en: {
      p: 'You time a steel ball falling through a tall tube of glycerol to find its terminal velocity. Where should the first timing mark be?',
      o: ['Right at the surface of the glycerol', 'At the bottom of the tube', 'Some distance below the surface, so the ball has already reached terminal velocity', 'It does not matter where the marks are'],
      e: 'The ball accelerates at first. Starting the timing lower down, after it has reached terminal velocity, means the speed between the marks is constant and equal to the terminal velocity.',
      h: 'Wait until the speed is steady.',
    },
    uz: {
      p: 'Chegaraviy tezlikni topish uchun siz glitserin bilan toʻldirilgan baland naychada tushayotgan poʻlat sharni oʻlchaysiz. Birinchi vaqt belgisi qayerda boʻlishi kerak?',
      o: ['Aynan glitserin sirtida', 'Naycha tubida', 'Sirtdan biroz pastda, shar allaqachon chegaraviy tezlikka erishgan joyda', 'Belgilar qayerda boʻlishining farqi yoʻq'],
      e: 'Shar dastlab tezlanadi. Vaqtni pastroqdan, u chegaraviy tezlikka erishgandan keyin boshlash belgilar orasidagi tezlik oʻzgarmas va chegaraviy tezlikka teng boʻlishini taʼminlaydi.',
      h: 'Tezlik barqarorlashguncha kuting.',
    },
  },
  {
    l: 'a-atmosphere',
    t: 'num',
    a: 5e4,
    u: 'N',
    en: {
      p: 'Atmospheric pressure is about 1.0 × 10⁵ Pa. What force does the air exert on the top of a table of area 0.50 m²?',
      s: ['F = p A', 'F = 1.0 × 10⁵ × 0.50 = 5.0 × 10⁴ N'],
      e: 'That is about the weight of five tonnes. The table does not collapse because the air pushes up from underneath with almost the same force.',
      h: 'F = p A.',
    },
    uz: {
      p: 'Atmosfera bosimi taxminan 1.0 × 10⁵ Pa. Havo yuzasi 0.50 m² boʻlgan stol ustiga qanday kuch bilan bosadi?',
      s: ['F = p A', 'F = 1.0 × 10⁵ × 0.50 = 5.0 × 10⁴ N'],
      e: 'Bu taxminan besh tonna ogʻirlikka teng. Stol sinmaydi, chunki havo uni pastdan deyarli xuddi shunday kuch bilan itaradi.',
      h: 'F = p A.',
    },
  },
]);
