import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 10 (new unit “Materials and Elasticity”): stress, strain, the Young modulus. */

// ─────────────────────────────── Stress ───────────────────────────────

const stressQs = bank('s-stress', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is (mechanical) stress?', o: ['The force acting on each unit of cross-sectional area', 'The total force on an object', 'How much an object stretches', 'The mass per unit volume'], e: 'Stress σ = F / A. It tells you how hard the material itself is being pulled or squeezed, whatever the size of the object.', h: 'Force shared over an area.' },
    uz: { p: 'Mexanik kuchlanish nima?', o: ['Koʻndalang kesim yuzasining har bir birligiga taʼsir etuvchi kuch', 'Jismga taʼsir etuvchi umumiy kuch', 'Jism qanchalik choʻzilishi', 'Birlik hajmdagi massa'], e: 'Kuchlanish σ = F / A. U jismning oʻlchamidan qatʼi nazar, materialning oʻzi qanchalik kuchli tortilayotgani yoki siqilayotganini koʻrsatadi.', h: 'Yuza boʻylab taqsimlangan kuch.' },
  },
  {
    t: 'num', a: 100000, u: 'Pa', d: 1,
    en: { p: 'A 1000 N load hangs from a rod with a cross-sectional area of 0.010 m². What is the stress in the rod?', s: ['σ = F / A', 'σ = 1000 / 0.010', 'σ = 1.0 × 10⁵ Pa'], e: 'Stress has the same unit as pressure: the pascal, Pa = N/m².', h: 'Divide the force by the area.' },
    uz: { p: '1000 N yuk koʻndalang kesim yuzasi 0.010 m² boʻlgan sterjenga osilgan. Sterjendagi kuchlanish qancha?', s: ['σ = F / A', 'σ = 1000 / 0.010', 'σ = 1.0 × 10⁵ Pa'], e: 'Kuchlanish bosim bilan bir xil birlikka ega: paskal, Pa = N/m².', h: 'Kuchni yuzaga boʻling.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A thin wire and a thick rod of the same material carrying the same load have different stresses.', e: 'True. The same force spread over a smaller area gives a bigger stress, so the thin wire is more likely to break.', h: 'σ = F / A.' },
    uz: { p: 'Bir xil yuk koʻtarayotgan bir xil materialdan yasalgan ingichka sim va yoʻgʻon sterjenda kuchlanishlar har xil.', e: 'Toʻgʻri. Kichikroq yuzaga taqsimlangan bir xil kuch kattaroq kuchlanish beradi, shuning uchun ingichka sim uzilishga moyilroq.', h: 'σ = F / A.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which is the same as one pascal?', o: ['1 N/m²', '1 N·m', '1 kg/m³', '1 J/s'], e: 'One newton spread over one square metre: a very small stress. Engineers often use MPa (N/mm²) or GPa.', h: 'Force per area.' },
    uz: { p: 'Qaysi biri bir paskalga teng?', o: ['1 N/m²', '1 N·m', '1 kg/m³', '1 J/s'], e: 'Bir kvadrat metrga taqsimlangan bir nyuton: juda kichik kuchlanish. Muhandislar koʻpincha MPa (N/mm²) yoki GPa dan foydalanadi.', h: 'Kuch boʻlinsin yuzaga.' },
  },
  {
    t: 'num', a: 200000000, u: 'Pa', d: 2,
    en: { p: 'A steel wire with a cross-sectional area of 2.0 mm² (2.0 × 10⁻⁶ m²) holds a 400 N load. What is the stress?', s: ['σ = F / A', 'σ = 400 / (2.0 × 10⁻⁶)', 'σ = 2.0 × 10⁸ Pa'], e: '200 MPa: a large stress, about half of what would break ordinary steel.', h: 'Convert mm² to m² first: 1 mm² = 10⁻⁶ m².' },
    uz: { p: 'Koʻndalang kesim yuzasi 2.0 mm² (2.0 × 10⁻⁶ m²) boʻlgan poʻlat sim 400 N yukni ushlab turibdi. Kuchlanish qancha?', s: ['σ = F / A', 'σ = 400 / (2.0 × 10⁻⁶)', 'σ = 2.0 × 10⁸ Pa'], e: '200 MPa: katta kuchlanish, oddiy poʻlatni uzadiganining taxminan yarmi.', h: 'Avval mm² ni m² ga aylantiring: 1 mm² = 10⁻⁶ m².' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the difference between tensile and compressive stress?', o: ['Tensile stress pulls the material apart; compressive stress squeezes it together', 'Tensile stress is always bigger', 'Compressive stress has no unit', 'They are the same thing'], e: 'A rope holding a weight is under tensile stress; a pillar holding up a roof is under compressive stress. Both are F / A.', h: 'Stretching or squashing?' },
    uz: { p: 'Choʻzuvchi va siquvchi kuchlanish orasidagi farq nima?', o: ['Choʻzuvchi kuchlanish materialni ajratib tortadi; siquvchi kuchlanish uni siqib bosadi', 'Choʻzuvchi kuchlanish doim katta', 'Siquvchi kuchlanishning birligi yoʻq', 'Ular bir xil narsa'], e: 'Yuk ushlab turgan arqon choʻzuvchi kuchlanishda; tomni ushlab turgan ustun siquvchi kuchlanishda. Ikkalasi ham F / A.', h: 'Choʻzish yoki siqish?' },
  },
  {
    t: 'num', a: 127000000, u: 'Pa', d: 3, tol: 0.02,
    en: { p: 'A wire of diameter 1.0 mm carries a 100 N load. What is the stress? (Area = πd²/4.)', s: ['A = π × (1.0 × 10⁻³)² / 4 = 7.85 × 10⁻⁷ m²', 'σ = 100 / (7.85 × 10⁻⁷)', 'σ ≈ 1.27 × 10⁸ Pa'], e: 'About 127 MPa. Measuring the diameter accurately matters, because the area depends on its square.', h: 'Find the area from the diameter first.' },
    uz: { p: 'Diametri 1.0 mm boʻlgan sim 100 N yuk koʻtaradi. Kuchlanish qancha? (Yuza = πd²/4.)', s: ['A = π × (1.0 × 10⁻³)² / 4 = 7.85 × 10⁻⁷ m²', 'σ = 100 / (7.85 × 10⁻⁷)', 'σ ≈ 1.27 × 10⁸ Pa'], e: 'Taxminan 127 MPa. Diametrni aniq oʻlchash muhim, chunki yuza uning kvadratiga bogʻliq.', h: 'Avval diametrdan yuzani toping.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the diameter of a wire quarters the stress for the same load.', e: 'True. Area ∝ d², so doubling d makes the area 4 times bigger and the stress 4 times smaller.', h: 'A = πd²/4.' },
    uz: { p: 'Simning diametrini ikki baravar oshirish bir xil yukda kuchlanishni toʻrt baravar kamaytiradi.', e: 'Toʻgʻri. Yuza ∝ d², shuning uchun d ni ikki baravar oshirish yuzani 4 baravar oshiradi va kuchlanishni 4 baravar kamaytiradi.', h: 'A = πd²/4.' },
  },
  {
    t: 'num', a: 2000, u: 'N', d: 2,
    en: { p: 'A steel wire breaks at a stress of 400 MPa (400 N/mm²). Its cross-sectional area is 5.0 mm². What is the largest load it can hold?', s: ['F = σ × A', 'F = 400 × 5.0 (N/mm² × mm²)', 'F = 2000 N'], e: 'Working in N/mm² and mm² avoids powers of ten. Engineers then use only a fraction of this, for safety.', h: 'Rearrange σ = F / A.' },
    uz: { p: 'Poʻlat sim 400 MPa (400 N/mm²) kuchlanishda uziladi. Uning koʻndalang kesim yuzasi 5.0 mm². U koʻtara oladigan eng katta yuk qancha?', s: ['F = σ × A', 'F = 400 × 5.0 (N/mm² × mm²)', 'F = 2000 N'], e: 'N/mm² va mm² da ishlash oʻnning darajalaridan qochishga yordam beradi. Muhandislar xavfsizlik uchun buning faqat bir qismidan foydalanadi.', h: 'σ = F / A ni qayta ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the ultimate tensile stress (breaking stress) of a material?', o: ['The greatest stress it can withstand before breaking', 'The stress at which it starts to stretch', 'The weight of the material', 'The stress in a material at rest'], e: 'It is a property of the material, not of the object: a thick or thin steel bar breaks at the same stress, though at different loads.', h: 'The limit before breaking.' },
    uz: { p: 'Materialning mustahkamlik chegarasi (uzilish kuchlanishi) nima?', o: ['U uzilishidan oldin bardosh bera oladigan eng katta kuchlanish', 'U choʻzila boshlaydigan kuchlanish', 'Material ogʻirligi', 'Tinch turgan materialdagi kuchlanish'], e: 'Bu jismning emas, materialning xossasi: yoʻgʻon yoki ingichka poʻlat sterjen bir xil kuchlanishda, lekin turli yuklarda uziladi.', h: 'Uzilishdan oldingi chegara.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 600 N load hangs from rods of different cross-sectional area. Match each area with the stress.', pairs: [['1.0 mm²', '600 MPa'], ['2.0 mm²', '300 MPa'], ['3.0 mm²', '200 MPa'], ['6.0 mm²', '100 MPa']], e: 'σ = 600 / A in N/mm² (MPa): halving the area doubles the stress.', h: 'σ = F / A.' },
    uz: { p: '600 N yuk turli koʻndalang kesim yuzali sterjenlarga osilgan. Har bir yuzani kuchlanish bilan moslang.', pairs: [['1.0 mm²', '600 MPa'], ['2.0 mm²', '300 MPa'], ['3.0 mm²', '200 MPa'], ['6.0 mm²', '100 MPa']], e: 'σ = 600 / A, N/mm² (MPa) da: yuzani ikki baravar kamaytirish kuchlanishni ikki baravar oshiradi.', h: 'σ = F / A.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the stress in a cable of area 50 mm² holding 10 kN. Which line is wrong?', lines: ['F = 10 kN = 10 000 N', 'A = 50 mm² = 50 × 10⁻⁶ m²', 'σ = 10 000 / 50 = 200 Pa', 'The stress should be in the hundreds of MPa for a steel cable'], e: 'Using mm² gives N/mm² = MPa, so 200 is 200 MPa = 2.0 × 10⁸ Pa, not 200 Pa. Mixing units gives an answer a million times too small.', h: 'Which unit does N ÷ mm² give?' },
    uz: { p: 'Oʻquvchi 10 kN ushlab turgan, yuzasi 50 mm² boʻlgan trosdagi kuchlanishni topadi. Qaysi qator notoʻgʻri?', lines: ['F = 10 kN = 10 000 N', 'A = 50 mm² = 50 × 10⁻⁶ m²', 'σ = 10 000 / 50 = 200 Pa', 'Poʻlat tros uchun kuchlanish yuzlab MPa boʻlishi kerak'], e: 'mm² dan foydalanish N/mm² = MPa beradi, shuning uchun 200 bu 200 Pa emas, 200 MPa = 2.0 × 10⁸ Pa. Birliklarni aralashtirish million marta kichik javob beradi.', h: 'N ÷ mm² qanday birlik beradi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the stress in a round wire in order.', items: ['Measure the wire’s diameter with a micrometer at several places', 'Average the diameter readings', 'Calculate the area: A = πd²/4', 'Find the load F in newtons', 'Calculate σ = F / A'], e: 'The diameter is small, so it is measured precisely and averaged; then area and stress follow.', h: 'Measure, average, area, force, stress.' },
    uz: { p: 'Dumaloq simdagi kuchlanishni topish bosqichlarini tartiblang.', items: ['Simning diametrini mikrometr bilan bir necha joyda oʻlchash', 'Diametr koʻrsatkichlarini oʻrtachalash', 'Yuzani hisoblash: A = πd²/4', 'Yuk F ni nyutonlarda topish', 'σ = F / A ni hisoblash'], e: 'Diametr kichik, shuning uchun u aniq oʻlchanadi va oʻrtachalanadi; soʻng yuza va kuchlanish kelib chiqadi.', h: 'Oʻlchash, oʻrtachalash, yuza, kuch, kuchlanish.' },
  },
  {
    t: 'fill', a: 50, u: 'MPa', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A force of 500 N acting on an area of 10 mm² produces a stress of ___ MPa.', e: '500 N / 10 mm² = 50 N/mm² = 50 MPa.', h: '1 N/mm² = 1 MPa.' },
    uz: { p: 'Gapni toʻldiring.', sen: '10 mm² yuzaga taʼsir etuvchi 500 N kuch ___ MPa kuchlanish hosil qiladi.', e: '500 N / 10 mm² = 50 N/mm² = 50 MPa.', h: '1 N/mm² = 1 MPa.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do lifting cables for heavy loads have many strands, giving a large total area?', o: ['A larger area keeps the stress below the breaking stress for a big load', 'Strands make the cable lighter', 'Strands increase the load', 'Strands reduce the area'], e: 'For a given material, the load it can carry is σ_break × A, so a bigger area carries more.', h: 'F_max = σ_break × A.' },
    uz: { p: 'Nima uchun ogʻir yuklar uchun koʻtarish troslari koʻp tolali boʻlib, katta umumiy yuzaga ega?', o: ['Katta yuza katta yukda kuchlanishni uzilish kuchlanishidan past saqlaydi', 'Tolalar trosni yengillashtiradi', 'Tolalar yukni oshiradi', 'Tolalar yuzani kamaytiradi'], e: 'Berilgan material uchun u koʻtara oladigan yuk σ_uzilish × A, shuning uchun kattaroq yuza koʻproq koʻtaradi.', h: 'F_max = σ_uzilish × A.' },
  },
  {
    t: 'num', a: 0.5, u: 'mm²', d: 3,
    en: { p: 'A wire must carry 150 N with a stress of no more than 300 MPa (300 N/mm²). What is the smallest cross-sectional area it can have?', s: ['A = F / σ', 'A = 150 / 300', 'A = 0.5 mm²'], e: 'Any thinner and the stress would exceed the limit.', h: 'Rearrange σ = F / A.' },
    uz: { p: 'Sim kuchlanishi 300 MPa (300 N/mm²) dan oshmagan holda 150 N koʻtarishi kerak. Uning eng kichik koʻndalang kesim yuzasi qancha boʻlishi mumkin?', s: ['A = F / σ', 'A = 150 / 300', 'A = 0.5 mm²'], e: 'Bundan ingichkaroq boʻlsa, kuchlanish chegaradan oshib ketardi.', h: 'σ = F / A ni qayta ifodalang.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A longer wire of the same thickness has a bigger stress when it carries the same load.', e: 'False. Stress depends only on force and cross-sectional area, not length. (A longer wire stretches further, though.)', h: 'Does length appear in σ = F / A?' },
    uz: { p: 'Bir xil qalinlikdagi uzunroq sim bir xil yuk koʻtarganda kattaroq kuchlanishga ega.', e: 'Notoʻgʻri. Kuchlanish faqat kuch va koʻndalang kesim yuzasiga bogʻliq, uzunlikka emas. (Lekin uzunroq sim koʻproq choʻziladi.)', h: 'σ = F / A da uzunlik bormi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A climber’s rope holds them after a fall. Why is a rope with a larger diameter safer, apart from looking stronger?', o: ['The same force gives a smaller stress, further below the breaking stress', 'It is heavier, so it falls slower', 'It stretches less, so the force is smaller', 'It has no stress at all'], e: 'Rope strength scales with cross-sectional area; a thicker rope can carry a bigger fall force before the stress reaches its limit.', h: 'σ = F / A.' },
    uz: { p: 'Alpinist arqoni yiqilgandan keyin uni ushlab qoladi. Kuchliroq koʻrinishidan tashqari, nima uchun kattaroq diametrli arqon xavfsizroq?', o: ['Bir xil kuch kichikroq kuchlanish beradi, uzilish kuchlanishidan ancha past', 'U ogʻirroq, shuning uchun sekinroq tushadi', 'U kamroq choʻziladi, shuning uchun kuch kichikroq', 'Unda umuman kuchlanish yoʻq'], e: 'Arqon mustahkamligi koʻndalang kesim yuzasi bilan ortadi; yoʻgʻonroq arqon kuchlanish chegaraga yetishidan oldin kattaroq yiqilish kuchini koʻtara oladi.', h: 'σ = F / A.' },
  },
  {
    t: 'num', a: 25000, u: 'Pa', d: 2,
    en: { p: 'A 50 kg statue stands on a rectangular base 0.20 m × 0.10 m. What is the compressive stress under the base? (g = 10 N/kg)', s: ['F = 50 × 10 = 500 N; A = 0.20 × 0.10 = 0.020 m²', 'σ = 500 / 0.020', 'σ = 2.5 × 10⁴ Pa'], e: 'A modest compressive stress: stone or concrete could carry thousands of times more.', h: 'Weight over base area.' },
    uz: { p: '50 kg li haykal 0.20 m × 0.10 m toʻrtburchak asosda turibdi. Asos ostidagi siquvchi kuchlanish qancha? (g = 10 N/kg)', s: ['F = 50 × 10 = 500 N; A = 0.20 × 0.10 = 0.020 m²', 'σ = 500 / 0.020', 'σ = 2.5 × 10⁴ Pa'], e: 'Oʻrtacha siquvchi kuchlanish: tosh yoki beton undan minglab baravar koʻp koʻtara olardi.', h: 'Ogʻirlik / asos yuzasi.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which object is under compressive stress?', o: ['A column holding up a balcony', 'A rope holding a swing', 'A guitar string', 'A tow rope'], e: 'The column is squeezed by the load above; the others are being pulled (tensile stress).', h: 'Squeezed or stretched?' },
    uz: { p: 'Qaysi jism siquvchi kuchlanishda?', o: ['Balkonni ushlab turgan ustun', 'Argʻimchoqni ushlab turgan arqon', 'Gitara simi', 'Shatak arqoni'], e: 'Ustun yuqoridagi yuk bilan siqiladi; qolganlari tortiladi (choʻzuvchi kuchlanish).', h: 'Siqiladimi yoki choʻziladimi?' },
  },
  {
    t: 'num', a: 1.6, u: 'mm²', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: you measure the diameter of a copper wire with a micrometer at five places: 1.42, 1.44, 1.43, 1.42 and 1.44 mm. Using the mean, what is its cross-sectional area?', s: ['Mean d = 7.15 / 5 = 1.43 mm', 'A = π × 1.43² / 4', 'A ≈ 1.6 mm²'], e: 'Taking readings at several points and directions allows for a wire that is not perfectly round.', h: 'Average first, then A = πd²/4.' },
    uz: { p: 'Amaliy: mis simning diametrini mikrometr bilan besh joyda oʻlchaysiz: 1.42, 1.44, 1.43, 1.42 va 1.44 mm. Oʻrtacha qiymatdan foydalanib, uning koʻndalang kesim yuzasi qancha?', s: ['Oʻrtacha d = 7.15 / 5 = 1.43 mm', 'A = π × 1.43² / 4', 'A ≈ 1.6 mm²'], e: 'Bir necha nuqta va yoʻnalishda oʻlchash mutlaqo dumaloq boʻlmagan simni hisobga olishga imkon beradi.', h: 'Avval oʻrtachalang, soʻng A = πd²/4.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your micrometer reads 0.02 mm when its jaws are closed with nothing between them. What should you do with your wire readings?', o: ['Subtract 0.02 mm from each reading (a zero error)', 'Add 0.02 mm to each reading', 'Ignore it: it is too small to matter', 'Multiply each reading by 0.02'], e: 'A zero error shifts every reading by the same amount. For a 1.4 mm wire, 0.02 mm is about 1.4% of d — nearly 3% of the area — so it is worth correcting.', h: 'What should the micrometer read with nothing in it?' },
    uz: { p: 'Amaliy: mikrometringiz jagʻlari orasida hech narsa boʻlmagan holda yopilganda 0.02 mm koʻrsatadi. Sim koʻrsatkichlari bilan nima qilish kerak?', o: ['Har bir koʻrsatkichdan 0.02 mm ayirish (nol xatosi)', 'Har bir koʻrsatkichga 0.02 mm qoʻshish', 'Eʼtibor bermaslik: bu juda kichik', 'Har bir koʻrsatkichni 0.02 ga koʻpaytirish'], e: 'Nol xatosi har bir koʻrsatkichni bir xil miqdorga siljitadi. 1.4 mm li sim uchun 0.02 mm d ning taxminan 1.4% i — yuzaning deyarli 3% i — shuning uchun tuzatishga arziydi.', h: 'Ichida hech narsa boʻlmaganda mikrometr nimani koʻrsatishi kerak?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Stress has the same units as pressure.', e: 'True. Both are force per unit area, measured in pascals (N/m²).', h: 'Compare σ = F/A with p = F/A.' },
    uz: { p: 'Kuchlanish bosim bilan bir xil birlikka ega.', e: 'Toʻgʻri. Ikkalasi ham birlik yuzaga toʻgʻri keladigan kuch, paskallarda (N/m²) oʻlchanadi.', h: 'σ = F/A ni p = F/A bilan solishtiring.' },
  },
  {
    t: 'num', a: 30, u: 'MPa', d: 2,
    en: { p: 'A 15 kN load is carried by a concrete column with a cross-sectional area of 500 mm². What is the compressive stress?', s: ['σ = F / A = 15 000 / 500', 'σ = 30 N/mm²', 'σ = 30 MPa'], e: 'Concrete is strong in compression (typically 25–50 MPa), so this column is close to its limit.', h: 'N ÷ mm² = MPa.' },
    uz: { p: '15 kN yukni koʻndalang kesim yuzasi 500 mm² boʻlgan beton ustun koʻtaradi. Siquvchi kuchlanish qancha?', s: ['σ = F / A = 15 000 / 500', 'σ = 30 N/mm²', 'σ = 30 MPa'], e: 'Beton siqilishda mustahkam (odatda 25–50 MPa), shuning uchun bu ustun chegarasiga yaqin.', h: 'N ÷ mm² = MPa.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do high heels damage wooden floors that flat shoes do not, even for the same person?', o: ['The same weight on a tiny heel area gives a huge compressive stress', 'High heels make people heavier', 'Flat shoes have more friction', 'Wood is weak in tension'], e: 'σ = F / A: a heel of 1 cm² carries the whole weight on a hundredth of the area of a flat sole, so the stress can exceed what the wood can bear.', h: 'Same force, much smaller area.' },
    uz: { p: 'Nima uchun baland poshnali tufli, hatto bir xil odam uchun ham, yassi oyoq kiyim zarar yetkazmaydigan yogʻoch polga zarar yetkazadi?', o: ['Kichik poshna yuzasidagi bir xil ogʻirlik ulkan siquvchi kuchlanish beradi', 'Baland poshnalar odamni ogʻirlashtiradi', 'Yassi oyoq kiyimda ishqalanish koʻproq', 'Yogʻoch choʻzilishda zaif'], e: 'σ = F / A: 1 sm² poshna butun ogʻirlikni yassi tagning yuzdan bir qismida koʻtaradi, shuning uchun kuchlanish yogʻoch bardosh bera oladiganidan oshib ketishi mumkin.', h: 'Bir xil kuch, ancha kichik yuza.' },
  },
]);

export const sStress: Lesson = {
  id: 's-stress',
  title: 'Stress',
  tagline: 'How hard the material itself is being pulled',
  level: 2,
  hook: 'A thick steel cable holding a lift and a thin guitar string are made of similar steel. Which one is under more strain, inside the metal itself?',
  teaser: 'Next time: measuring how much a material stretches.',
  concepts: [
    { heading: 'Force per area', body: '**Stress** is the force on each unit of cross-sectional area: **σ = F / A**. It measures how hard the **material itself** is being pulled or squeezed, so it lets us compare a thin wire with a thick cable fairly.' },
    { heading: 'Units', body: 'Stress is measured in **pascals** (1 Pa = 1 N/m²), like pressure. Real stresses are large, so engineers use **MPa** (1 MPa = 1 N/mm² = 10⁶ Pa) and GPa. Working in N and mm² gives MPa directly.' },
    { heading: 'Tensile and compressive', body: 'A rope, cable or wire being pulled is under **tensile** stress. A column, pillar or arch being squeezed is under **compressive** stress. Many materials (stone, concrete) are far stronger in compression than in tension.' },
    { heading: 'Breaking stress', body: 'Each material breaks at its **ultimate tensile stress**. The load an object can carry is **F_max = σ_break × A**, so thicker means stronger — for a round wire, doubling the diameter gives four times the area and four times the load.' },
  ],
  formulas: [
    {
      name: 'Stress',
      expr: 'σ = F / A',
      vars: [
        { sym: 'σ', meaning: 'stress (tensile or compressive)', unit: 'Pa' },
        { sym: 'F', meaning: 'force pulling or squeezing the material', unit: 'N' },
        { sym: 'A', meaning: 'cross-sectional area', unit: 'm²' },
      ],
      note: 'For a round wire, A = πd²/4. Using N and mm² gives σ in MPa.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Hang more load and the stretch grows. Stress tells you how that load is felt by each square millimetre of the material.' },
  worked: {
    title: 'Stress in a steel wire',
    steps: ['A wire 1.0 mm in diameter carries 100 N', 'A = π × (1.0 × 10⁻³)² / 4 = 7.85 × 10⁻⁷ m²', 'σ = 100 / 7.85 × 10⁻⁷ ≈ 1.27 × 10⁸ Pa = 127 MPa', 'Steel breaks at about 400 MPa, so the wire is safe — just'],
  },
  objectives: ['Define stress and calculate it from force and cross-sectional area', 'Convert between Pa, MPa and N/mm²', 'Distinguish tensile and compressive stress and use breaking stress to find a maximum load'],
  realWorld: 'Lift and crane cables are chosen so that the stress at the maximum load is only a fraction of the steel’s breaking stress — a safety factor of 5 or more.',
  questions: stressQs.questions,
  review: ['Stress σ = F / A, in pascals.', '1 MPa = 1 N/mm².', 'Tensile stress pulls; compressive stress squeezes.', 'Maximum load = breaking stress × area.'],
};

export const sStressUz: LessonPack = {
  c: [
    ['Yuzaga toʻgʻri keladigan kuch', '**Mexanik kuchlanish** — koʻndalang kesim yuzasining har bir birligiga taʼsir etuvchi kuch: **σ = F / A**. U **materialning oʻzi** qanchalik kuchli tortilayotgani yoki siqilayotganini oʻlchaydi, shuning uchun ingichka simni yoʻgʻon tros bilan adolatli solishtirishga imkon beradi.'],
    ['Birliklar', 'Kuchlanish bosim kabi **paskal**larda oʻlchanadi (1 Pa = 1 N/m²). Haqiqiy kuchlanishlar katta, shuning uchun muhandislar **MPa** (1 MPa = 1 N/mm² = 10⁶ Pa) va GPa dan foydalanadi. N va mm² da ishlash bevosita MPa beradi.'],
    ['Choʻzuvchi va siquvchi', 'Tortilayotgan arqon, tros yoki sim **choʻzuvchi** kuchlanishda. Siqilayotgan ustun, tayanch yoki ravoq **siquvchi** kuchlanishda. Koʻp materiallar (tosh, beton) siqilishda choʻzilishdagidan ancha mustahkam.'],
    ['Uzilish kuchlanishi', 'Har bir material oʻzining **mustahkamlik chegarasi**da uziladi. Jism koʻtara oladigan yuk **F_max = σ_uzilish × A**, shuning uchun yoʻgʻonroq — mustahkamroq: dumaloq sim uchun diametrni ikki baravar oshirish toʻrt baravar yuza va toʻrt baravar yuk beradi.'],
  ],
  f: [{ n: 'Mexanik kuchlanish', v: ['kuchlanish (choʻzuvchi yoki siquvchi)', 'materialni tortayotgan yoki siqayotgan kuch', 'koʻndalang kesim yuzasi'], note: 'Dumaloq sim uchun A = πd²/4. N va mm² dan foydalanish σ ni MPa da beradi.' }],
  cap: 'Koʻproq yuk osing — choʻzilish ortadi. Kuchlanish bu yukni materialning har bir kvadrat millimetri qanday sezishini koʻrsatadi.',
  w: { t: 'Poʻlat simdagi kuchlanish', s: ['Diametri 1.0 mm boʻlgan sim 100 N koʻtaradi', 'A = π × (1.0 × 10⁻³)² / 4 = 7.85 × 10⁻⁷ m²', 'σ = 100 / 7.85 × 10⁻⁷ ≈ 1.27 × 10⁸ Pa = 127 MPa', 'Poʻlat taxminan 400 MPa da uziladi, demak sim xavfsiz — zoʻrgʻa'] },
  obj: ['Kuchlanishni taʼriflash va uni kuch va koʻndalang kesim yuzasidan hisoblash', 'Pa, MPa va N/mm² orasida aylantirish', 'Choʻzuvchi va siquvchi kuchlanishni farqlash va eng katta yukni topish uchun uzilish kuchlanishidan foydalanish'],
  rw: 'Lift va kran troslari eng katta yukdagi kuchlanish poʻlat uzilish kuchlanishining faqat bir qismi boʻladigan qilib tanlanadi — 5 yoki undan katta xavfsizlik koeffitsienti.',
  r: ['Kuchlanish σ = F / A, paskallarda.', '1 MPa = 1 N/mm².', 'Choʻzuvchi kuchlanish tortadi; siquvchi kuchlanish siqadi.', 'Eng katta yuk = uzilish kuchlanishi × yuza.'],
  hk: 'Liftni ushlab turgan yoʻgʻon poʻlat tros va ingichka gitara simi oʻxshash poʻlatdan yasalgan. Qaysi birining metallining ichida kuchlanish kattaroq?',
  tz: 'Keyingi safar: material qanchalik choʻzilishini oʻlchash.',
  q: stressQs.uz,
};

// ─────────────────────────────── Strain ───────────────────────────────

const strainQs = bank('s-strain', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is (tensile) strain?', o: ['The extension divided by the original length', 'The extension in metres', 'The force per unit area', 'The final length'], e: 'Strain ε = ΔL / L compares the stretch with the starting length, so wires of different lengths can be compared fairly.', h: 'A fraction, not a length.' },
    uz: { p: 'Nisbiy deformatsiya (choʻzilishda) nima?', o: ['Uzayishning boshlangʻich uzunlikka nisbati', 'Metrlardagi uzayish', 'Birlik yuzaga toʻgʻri keladigan kuch', 'Oxirgi uzunlik'], e: 'Nisbiy deformatsiya ε = ΔL / L choʻzilishni boshlangʻich uzunlik bilan solishtiradi, shuning uchun turli uzunlikdagi simlarni adolatli solishtirish mumkin.', h: 'Uzunlik emas, nisbat.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Strain has no units.', e: 'True. It is a length divided by a length, so the units cancel. It is often given as a decimal or a percentage.', h: 'm ÷ m.' },
    uz: { p: 'Nisbiy deformatsiyaning birligi yoʻq.', e: 'Toʻgʻri. Bu uzunlik boʻlinsin uzunlik, shuning uchun birliklar qisqaradi. Koʻpincha u oʻnli kasr yoki foiz sifatida beriladi.', h: 'm ÷ m.' },
  },
  {
    t: 'num', a: 0.0005, u: '', d: 2,
    en: { p: 'A 2.0 m wire stretches by 1.0 mm. What is the strain?', s: ['ε = ΔL / L', 'ε = 0.0010 / 2.0', 'ε = 5.0 × 10⁻⁴'], e: 'A strain of 0.05%. Metals usually stretch only a tiny fraction before they stop springing back.', h: 'Convert 1.0 mm to metres.' },
    uz: { p: '2.0 m sim 1.0 mm ga choʻziladi. Nisbiy deformatsiya qancha?', s: ['ε = ΔL / L', 'ε = 0.0010 / 2.0', 'ε = 5.0 × 10⁻⁴'], e: 'Nisbiy deformatsiya 0.05%. Metallar odatda qaytib tiklanishni toʻxtatishidan oldin juda oz qismga choʻziladi.', h: '1.0 mm ni metrga aylantiring.' },
  },
  {
    t: 'num', a: 0.25, u: '', d: 1,
    en: { p: 'A 20 cm rubber band is stretched to 25 cm. What is the strain?', s: ['ΔL = 25 − 20 = 5 cm', 'ε = 5 / 20', 'ε = 0.25'], e: 'A strain of 25%: rubber stretches enormously compared with metals.', h: 'Extension over original length.' },
    uz: { p: '20 sm rezina halqa 25 sm gacha choʻziladi. Nisbiy deformatsiya qancha?', s: ['ΔL = 25 − 20 = 5 sm', 'ε = 5 / 20', 'ε = 0.25'], e: '25% nisbiy deformatsiya: rezina metallarga nisbatan ulkan choʻziladi.', h: 'Uzayish / boshlangʻich uzunlik.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two wires of the same material and thickness carry the same load. One is 1 m long, the other 3 m long. What can you say?', o: ['They have the same strain, but the 3 m wire stretches three times as far', 'The 3 m wire has three times the strain', 'They stretch by the same amount', 'The 1 m wire stretches further'], e: 'The same stress gives the same strain in the same material. Each metre stretches by the same amount, so three metres stretch three times as much.', h: 'Strain is extension per metre.' },
    uz: { p: 'Bir xil material va qalinlikdagi ikki sim bir xil yuk koʻtaradi. Biri 1 m, ikkinchisi 3 m uzunlikda. Nima deyish mumkin?', o: ['Ularning nisbiy deformatsiyasi bir xil, lekin 3 m sim uch baravar koʻp choʻziladi', '3 m simning nisbiy deformatsiyasi uch baravar katta', 'Ular bir xil miqdorga choʻziladi', '1 m sim koʻproq choʻziladi'], e: 'Bir xil materialda bir xil kuchlanish bir xil nisbiy deformatsiya beradi. Har bir metr bir xil miqdorga choʻziladi, shuning uchun uch metr uch baravar koʻp choʻziladi.', h: 'Nisbiy deformatsiya — metrga toʻgʻri keladigan uzayish.' },
  },
  {
    t: 'num', a: 3, u: 'mm', d: 2,
    en: { p: 'A 1.0 m wire stretches by 1.0 mm under a load. How far would a 3.0 m wire of the same material and thickness stretch under the same load?', s: ['Same stress, so same strain: ε = 0.001 / 1.0 = 0.001', 'ΔL = ε × L = 0.001 × 3.0 = 0.003 m', 'ΔL = 3 mm'], e: 'Longer wires stretch more for the same strain — which is why long wires are used to measure the small extensions of metals.', h: 'ΔL = ε × L.' },
    uz: { p: '1.0 m sim yuk ostida 1.0 mm ga choʻziladi. Bir xil material va qalinlikdagi 3.0 m sim oʻsha yuk ostida qancha choʻzilardi?', s: ['Bir xil kuchlanish, demak bir xil nisbiy deformatsiya: ε = 0.001 / 1.0 = 0.001', 'ΔL = ε × L = 0.001 × 3.0 = 0.003 m', 'ΔL = 3 mm'], e: 'Bir xil nisbiy deformatsiyada uzunroq simlar koʻproq choʻziladi — shuning uchun metallarning kichik uzayishlarini oʻlchashda uzun simlardan foydalaniladi.', h: 'ΔL = ε × L.' },
  },
  {
    t: 'fill', a: 2, u: '%', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A strain of 0.02 is the same as a strain of ___ %.', e: 'To turn a decimal strain into a percentage, multiply by 100: 0.02 × 100 = 2%.', h: 'Multiply by 100.' },
    uz: { p: 'Gapni toʻldiring.', sen: '0.02 nisbiy deformatsiya ___ % nisbiy deformatsiya bilan bir xil.', e: 'Oʻnli kasrdagi nisbiy deformatsiyani foizga aylantirish uchun 100 ga koʻpaytiring: 0.02 × 100 = 2%.', h: '100 ga koʻpaytiring.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each stretch with its strain.', pairs: [['1.0 m stretched by 1 mm', '0.001'], ['50 cm stretched by 5 cm', '0.1'], ['2.0 m stretched by 4 mm', '0.002'], ['10 cm stretched to 15 cm', '0.5']], e: 'Strain = extension ÷ original length, with both in the same units.', h: 'Use the same units top and bottom.' },
    uz: { p: 'Har bir choʻzilishni uning nisbiy deformatsiyasi bilan moslang.', pairs: [['1.0 m 1 mm ga choʻzilgan', '0.001'], ['50 sm 5 sm ga choʻzilgan', '0.1'], ['2.0 m 4 mm ga choʻzilgan', '0.002'], ['10 sm 15 sm gacha choʻzilgan', '0.5']], e: 'Nisbiy deformatsiya = uzayish ÷ boshlangʻich uzunlik, ikkalasi ham bir xil birliklarda.', h: 'Surat va maxrajda bir xil birliklardan foydalaning.' },
  },
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student finds the strain of a 1.5 m wire that stretches by 0.6 mm. Which line is wrong?', lines: ['Extension = 0.6 mm', 'Strain = 0.6 / 1.5 = 0.4', 'Converting: 0.6 mm = 6.0 × 10⁻⁴ m', 'Correct strain = 6.0 × 10⁻⁴ / 1.5 = 4.0 × 10⁻⁴'], e: 'Line 2 divides millimetres by metres. Both lengths must be in the same unit, giving 4.0 × 10⁻⁴, a thousand times smaller.', h: 'Are the units the same?' },
    uz: { p: 'Oʻquvchi 0.6 mm ga choʻzilgan 1.5 m simning nisbiy deformatsiyasini topadi. Qaysi qator notoʻgʻri?', lines: ['Uzayish = 0.6 mm', 'Nisbiy deformatsiya = 0.6 / 1.5 = 0.4', 'Aylantirish: 0.6 mm = 6.0 × 10⁻⁴ m', 'Toʻgʻri nisbiy deformatsiya = 6.0 × 10⁻⁴ / 1.5 = 4.0 × 10⁻⁴'], e: '2-qator millimetrlarni metrlarga boʻladi. Ikkala uzunlik bir xil birlikda boʻlishi kerak, bu ming baravar kichik 4.0 × 10⁻⁴ beradi.', h: 'Birliklar bir xilmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it useful to talk about strain rather than just extension?', o: ['Strain describes the material’s response whatever the length of the sample', 'Strain is easier to measure', 'Strain has units of metres', 'Extension never changes'], e: 'Two samples of the same material under the same stress have the same strain even if their extensions differ, so strain is a property you can look up and compare.', h: 'What does dividing by length remove?' },
    uz: { p: 'Nima uchun faqat uzayish emas, nisbiy deformatsiya haqida gapirish foydali?', o: ['Nisbiy deformatsiya namuna uzunligidan qatʼi nazar materialning javobini tavsiflaydi', 'Nisbiy deformatsiyani oʻlchash osonroq', 'Nisbiy deformatsiya metrlarda oʻlchanadi', 'Uzayish hech qachon oʻzgarmaydi'], e: 'Bir xil kuchlanishdagi bir xil materialdan yasalgan ikki namunaning uzayishlari farq qilsa ham, nisbiy deformatsiyasi bir xil, shuning uchun nisbiy deformatsiya — qarab topish va solishtirish mumkin boʻlgan xossa.', h: 'Uzunlikka boʻlish nimani yoʻqotadi?' },
  },
  {
    t: 'num', a: 1.2, u: 'mm', d: 2, tol: 0.02,
    en: { p: 'A 4.0 m steel cable has a strain of 3.0 × 10⁻⁴. By how much has it stretched?', s: ['ΔL = ε × L', '= 3.0 × 10⁻⁴ × 4.0 = 1.2 × 10⁻³ m', '= 1.2 mm'], e: 'Even a stiff steel cable stretches a millimetre or so under load.', h: 'ΔL = ε × L.' },
    uz: { p: '4.0 m poʻlat trosning nisbiy deformatsiyasi 3.0 × 10⁻⁴. U qanchaga choʻzilgan?', s: ['ΔL = ε × L', '= 3.0 × 10⁻⁴ × 4.0 = 1.2 × 10⁻³ m', '= 1.2 mm'], e: 'Hatto qattiq poʻlat tros ham yuk ostida bir millimetrga yaqin choʻziladi.', h: 'ΔL = ε × L.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Strain can only be positive.', e: 'False. Squashing a material shortens it: a compressive strain, usually written with a negative sign or simply called compressive.', h: 'What happens to a pillar under load?' },
    uz: { p: 'Nisbiy deformatsiya faqat musbat boʻlishi mumkin.', e: 'Notoʻgʻri. Materialni siqish uni qisqartiradi: siquvchi deformatsiya, odatda manfiy ishora bilan yoziladi yoki shunchaki siquvchi deb ataladi.', h: 'Yuk ostidagi ustunga nima boʻladi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the strain in a wire experiment in order.', items: ['Measure the original length L from the clamp to the marker', 'Read the marker position with no load', 'Add the load and read the marker again', 'Extension ΔL = new reading − original reading', 'Strain = ΔL / L'], e: 'The original length is measured once; each load gives a new extension and strain.', h: 'Length first, then readings, then the ratio.' },
    uz: { p: 'Sim tajribasida nisbiy deformatsiyani topish bosqichlarini tartiblang.', items: ['Qisqichdan belgigacha boshlangʻich uzunlik L ni oʻlchash', 'Yuksiz holda belgi holatini oʻqish', 'Yuk qoʻshib, belgini yana oʻqish', 'Uzayish ΔL = yangi koʻrsatkich − boshlangʻich koʻrsatkich', 'Nisbiy deformatsiya = ΔL / L'], e: 'Boshlangʻich uzunlik bir marta oʻlchanadi; har bir yuk yangi uzayish va nisbiy deformatsiya beradi.', h: 'Avval uzunlik, soʻng koʻrsatkichlar, soʻng nisbat.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which material can usually reach the largest strain before breaking?', o: ['Rubber', 'Glass', 'Steel', 'Concrete'], e: 'Rubber can stretch to several times its length (strains above 5); glass and concrete crack at strains well below 0.01.', h: 'Which one stretches a lot?' },
    uz: { p: 'Qaysi material odatda uzilishidan oldin eng katta nisbiy deformatsiyaga yeta oladi?', o: ['Rezina', 'Shisha', 'Poʻlat', 'Beton'], e: 'Rezina uzunligidan bir necha baravar choʻzilishi mumkin (nisbiy deformatsiya 5 dan yuqori); shisha va beton 0.01 dan ancha past nisbiy deformatsiyada yoriladi.', h: 'Qaysi biri koʻp choʻziladi?' },
  },
  {
    t: 'num', a: 40, u: 'm', d: 2,
    en: { p: 'A bungee cord with a natural length of 20 m reaches a strain of 2.0 at the bottom of a jump. What is its extension?', s: ['ΔL = ε × L', 'ΔL = 2.0 × 20', 'ΔL = 40 m'], e: 'The cord is then 60 m long — three times its natural length. Only very stretchy materials reach strains like this.', h: 'ΔL = ε × L.' },
    uz: { p: 'Tabiiy uzunligi 20 m boʻlgan banji arqoni sakrashning eng past nuqtasida 2.0 nisbiy deformatsiyaga yetadi. Uning uzayishi qancha?', s: ['ΔL = ε × L', 'ΔL = 2.0 × 20', 'ΔL = 40 m'], e: 'Arqon unda 60 m uzunlikda — tabiiy uzunligidan uch baravar. Faqat juda choʻziluvchan materiallar bunday nisbiy deformatsiyaga yetadi.', h: 'ΔL = ε × L.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a school wire-stretching experiment, why is the wire usually 2–3 m long rather than 20 cm?', o: ['A longer wire gives a bigger extension for the same strain, so it can be measured more precisely', 'Short wires cannot stretch', 'A longer wire has more stress', 'The length does not matter'], e: 'Metal strains are tiny. A 3 m wire at a strain of 0.001 stretches 3 mm, measurable with a vernier; a 20 cm wire would stretch only 0.2 mm.', h: 'ΔL = ε × L for a fixed ε.' },
    uz: { p: 'Maktabdagi simni choʻzish tajribasida nima uchun sim odatda 20 sm emas, 2–3 m uzunlikda boʻladi?', o: ['Uzunroq sim bir xil nisbiy deformatsiyada kattaroq uzayish beradi, shuning uchun uni aniqroq oʻlchash mumkin', 'Qisqa simlar choʻzila olmaydi', 'Uzunroq simda kuchlanish koʻproq', 'Uzunlik ahamiyatsiz'], e: 'Metallarning nisbiy deformatsiyalari juda kichik. 0.001 nisbiy deformatsiyadagi 3 m sim 3 mm choʻziladi, buni nonius bilan oʻlchash mumkin; 20 sm sim esa atigi 0.2 mm choʻzilardi.', h: 'Belgilangan ε uchun ΔL = ε × L.' },
  },
  {
    t: 'num', a: 0.004, u: '', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a copper wire is 2.50 m from clamp to marker. With a load, the marker moves from 12.4 mm to 22.4 mm on the scale. What is the strain?', s: ['ΔL = 22.4 − 12.4 = 10.0 mm = 0.0100 m', 'ε = 0.0100 / 2.50', 'ε = 0.004'], e: 'A strain of 0.4% — copper is starting to stretch quite a lot. Remove the load and check the marker returns to 12.4 mm; if not, the wire has been permanently stretched.', h: 'Extension in metres, then divide by the length.' },
    uz: { p: 'Amaliy: mis sim qisqichdan belgigacha 2.50 m. Yuk bilan belgi shkalada 12.4 mm dan 22.4 mm ga siljiydi. Nisbiy deformatsiya qancha?', s: ['ΔL = 22.4 − 12.4 = 10.0 mm = 0.0100 m', 'ε = 0.0100 / 2.50', 'ε = 0.004'], e: '0.4% nisbiy deformatsiya — mis ancha koʻp choʻzila boshlagan. Yukni olib tashlang va belgi 12.4 mm ga qaytishini tekshiring; qaytmasa, sim doimiy choʻzilgan.', h: 'Uzayish metrlarda, soʻng uzunlikka boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your 2.50 m length was measured with a metre rule (±2 mm) and your 10.0 mm extension with a scale read to ±0.5 mm. Which measurement contributes the bigger percentage uncertainty to the strain?', o: ['The extension: ±0.5 mm in 10.0 mm is ±5%', 'The length: ±2 mm in 2500 mm is ±0.08%', 'Both contribute equally', 'Neither has any uncertainty'], e: 'The small extension dominates the uncertainty. Using a vernier or a travelling microscope for the extension would improve the result most.', h: 'Compare each uncertainty as a percentage of its reading.' },
    uz: { p: 'Amaliy: 2.50 m uzunlik metrli chizgʻich (±2 mm) bilan, 10.0 mm uzayish esa ±0.5 mm aniqlikda oʻqiladigan shkala bilan oʻlchangan. Qaysi oʻlchash nisbiy deformatsiyaga kattaroq foiz noaniqlik qoʻshadi?', o: ['Uzayish: 10.0 mm da ±0.5 mm — ±5%', 'Uzunlik: 2500 mm da ±2 mm — ±0.08%', 'Ikkalasi teng hissa qoʻshadi', 'Hech birida noaniqlik yoʻq'], e: 'Kichik uzayish noaniqlikda ustunlik qiladi. Uzayish uchun nonius yoki harakatlanuvchi mikroskopdan foydalanish natijani eng koʻp yaxshilaydi.', h: 'Har bir noaniqlikni oʻz koʻrsatkichining foizi sifatida solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'If a material is under no stress, it has no strain.', e: 'True for an ordinary elastic material: with no force, it returns to its natural length, so the strain is zero.', h: 'No force, no stretch.' },
    uz: { p: 'Agar material kuchlanishda boʻlmasa, unda nisbiy deformatsiya yoʻq.', e: 'Oddiy elastik material uchun toʻgʻri: kuch boʻlmasa, u tabiiy uzunligiga qaytadi, shuning uchun nisbiy deformatsiya nol.', h: 'Kuch yoʻq — choʻzilish yoʻq.' },
  },
  {
    t: 'num', a: 1.002, u: 'm', d: 3, tol: 0.0005,
    en: { p: 'A 1.000 m steel bar is pulled until its strain is 0.002. What is its new length?', s: ['ΔL = 0.002 × 1.000 = 0.002 m', 'New length = 1.000 + 0.002', '= 1.002 m'], e: 'Only 2 mm longer, but for steel that is already close to its elastic limit.', h: 'Add the extension to the original length.' },
    uz: { p: '1.000 m poʻlat sterjen nisbiy deformatsiyasi 0.002 boʻlguncha tortiladi. Uning yangi uzunligi qancha?', s: ['ΔL = 0.002 × 1.000 = 0.002 m', 'Yangi uzunlik = 1.000 + 0.002', '= 1.002 m'], e: 'Atigi 2 mm uzunroq, lekin poʻlat uchun bu allaqachon elastiklik chegarasiga yaqin.', h: 'Uzayishni boshlangʻich uzunlikka qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A 10 cm spring and a 1 m wire both stretch by 1 cm. Which has the larger strain?', o: ['The 10 cm spring', 'The 1 m wire', 'They are equal', 'Neither has a strain'], e: 'Strain = 1 / 10 = 0.1 for the spring and 1 / 100 = 0.01 for the wire.', h: 'Divide each extension by its own length.' },
    uz: { p: '10 sm prujina va 1 m sim ikkalasi ham 1 sm ga choʻziladi. Qaysi birining nisbiy deformatsiyasi katta?', o: ['10 sm prujinaning', '1 m simning', 'Ular teng', 'Hech birida nisbiy deformatsiya yoʻq'], e: 'Nisbiy deformatsiya prujina uchun 1 / 10 = 0.1, sim uchun 1 / 100 = 0.01.', h: 'Har bir uzayishni oʻz uzunligiga boʻling.' },
  },
  {
    t: 'num', a: 0.008, u: '', d: 2,
    en: { p: 'A 25 cm nylon fishing line stretches by 2.0 mm when a fish pulls on it. What is the strain?', s: ['ε = 2.0 mm / 250 mm', 'ε = 2.0 / 250', 'ε = 0.008'], e: 'A strain of 0.8%: nylon is much stretchier than steel.', h: 'Use millimetres for both.' },
    uz: { p: '25 sm neylon qarmoq ipi baliq tortganda 2.0 mm ga choʻziladi. Nisbiy deformatsiya qancha?', s: ['ε = 2.0 mm / 250 mm', 'ε = 2.0 / 250', 'ε = 0.008'], e: '0.8% nisbiy deformatsiya: neylon poʻlatdan ancha choʻziluvchan.', h: 'Ikkalasi uchun millimetrlardan foydalaning.' },
  },
  {
    t: 'num', a: 0.05, u: '', d: 1,
    en: { p: 'A 40 cm spring is stretched to 42 cm. What is the strain?', s: ['ΔL = 42 − 40 = 2 cm', 'ε = 2 / 40', 'ε = 0.05'], e: 'A strain of 5%. Springs can reach large strains because the coil unwinds slightly rather than the metal itself stretching much.', h: 'Extension over original length.' },
    uz: { p: '40 sm prujina 42 sm gacha choʻziladi. Nisbiy deformatsiya qancha?', s: ['ΔL = 42 − 40 = 2 sm', 'ε = 2 / 40', 'ε = 0.05'], e: '5% nisbiy deformatsiya. Prujinalar katta nisbiy deformatsiyaga yeta oladi, chunki metallning oʻzi koʻp choʻzilmaydi, oʻram biroz yoziladi.', h: 'Uzayish / boshlangʻich uzunlik.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A wire’s length is measured from the clamp at the top to the marker, not to the bottom of the wire. Why?', o: ['Only the part between the clamp and the marker produces the extension the marker shows', 'The bottom of the wire does not stretch at all', 'It makes the wire longer', 'It makes the strain larger'], e: 'The marker moves by the stretch of the section above it, so that section’s length is the L in ε = ΔL / L.', h: 'Which part’s stretch does the marker record?' },
    uz: { p: 'Sim uzunligi simning pastigacha emas, tepadagi qisqichdan belgigacha oʻlchanadi. Nima uchun?', o: ['Belgi koʻrsatadigan uzayishni faqat qisqich va belgi orasidagi qism hosil qiladi', 'Simning pasti umuman choʻzilmaydi', 'Bu simni uzunroq qiladi', 'Bu nisbiy deformatsiyani kattaroq qiladi'], e: 'Belgi undan yuqoridagi qismning choʻzilishi qadar siljiydi, shuning uchun aynan shu qism uzunligi ε = ΔL / L dagi L.', h: 'Belgi qaysi qismning choʻzilishini qayd etadi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A strain of 0.001 means the material has stretched by one thousandth of its original length.', e: 'True. ε = ΔL / L = 0.001, so ΔL = L / 1000: 1 mm for every metre.', h: 'Read ε as a fraction of L.' },
    uz: { p: '0.001 nisbiy deformatsiya material oʻz boshlangʻich uzunligining mingdan biriga choʻzilganini bildiradi.', e: 'Toʻgʻri. ε = ΔL / L = 0.001, demak ΔL = L / 1000: har metrga 1 mm.', h: 'ε ni L ning ulushi sifatida oʻqing.' },
  },
]);

export const sStrain: Lesson = {
  id: 's-strain',
  title: 'Strain',
  tagline: 'Stretch measured as a fraction of length',
  level: 2,
  hook: 'Hang the same weight on a 1 m wire and a 3 m wire of the same steel. The long one stretches three times as far — so is it being stretched “more”?',
  teaser: 'Next time: one number that tells you how stiff a material is.',
  concepts: [
    { heading: 'Extension per length', body: '**Strain** is the extension divided by the original length: **ε = ΔL / L**. It has **no units** (length ÷ length) and is often written as a decimal or a percentage.' },
    { heading: 'A fair comparison', body: 'Under the same stress, every metre of a material stretches by the same amount. So a 3 m wire stretches **three times as far** as a 1 m wire, but its **strain is the same**. Strain describes the material, not the sample.' },
    { heading: 'Tiny or huge', body: 'Metals reach strains of only about **0.001–0.002** before they stop springing back; rubber can reach strains of several hundred percent. Compression gives **compressive strain**, a shortening.' },
    { heading: 'Measuring strain', body: 'Because metal strains are tiny, school experiments use **long wires** (2–3 m) so the extension is a few millimetres, read with a vernier or a travelling microscope. The extension usually carries the largest percentage uncertainty.' },
  ],
  formulas: [
    {
      name: 'Strain',
      expr: 'ε = ΔL / L',
      vars: [
        { sym: 'ε', meaning: 'strain (no units)', unit: '' },
        { sym: 'ΔL', meaning: 'extension (change in length)', unit: 'm' },
        { sym: 'L', meaning: 'original length', unit: 'm' },
      ],
      note: 'Use the same unit for ΔL and L. Multiply by 100 for a percentage.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring step by step and read the extension. Dividing each extension by the natural length gives the strain.' },
  worked: {
    title: 'Strain in a copper wire',
    steps: ['Wire length from clamp to marker: 2.50 m', 'Marker moves from 12.4 mm to 22.4 mm: ΔL = 10.0 mm = 0.0100 m', 'ε = 0.0100 / 2.50 = 0.004', 'A strain of 0.4%'],
  },
  objectives: ['Define strain and calculate it from extension and original length', 'Explain why strain, not extension, describes a material', 'Explain why long wires are used to measure the strain of metals'],
  realWorld: 'Strain gauges — tiny zig-zag foil sensors glued to bridges, aircraft wings and bathroom scales — measure strains as small as one millionth.',
  questions: strainQs.questions,
  review: ['Strain ε = ΔL / L, with no units.', 'Same stress, same material → same strain, whatever the length.', 'Metals: strains around 0.001; rubber: strains of several hundred percent.', 'Long wires make tiny strains measurable.'],
};

export const sStrainUz: LessonPack = {
  c: [
    ['Uzunlikka toʻgʻri keladigan uzayish', '**Nisbiy deformatsiya** — uzayishning boshlangʻich uzunlikka nisbati: **ε = ΔL / L**. Uning **birligi yoʻq** (uzunlik ÷ uzunlik) va u koʻpincha oʻnli kasr yoki foiz sifatida yoziladi.'],
    ['Adolatli solishtirish', 'Bir xil kuchlanishda materialning har bir metri bir xil miqdorga choʻziladi. Shuning uchun 3 m sim 1 m simdan **uch baravar koʻp** choʻziladi, lekin uning **nisbiy deformatsiyasi bir xil**. Nisbiy deformatsiya namunani emas, materialni tavsiflaydi.'],
    ['Juda kichik yoki ulkan', 'Metallar qaytib tiklanishni toʻxtatishidan oldin atigi taxminan **0.001–0.002** nisbiy deformatsiyaga yetadi; rezina bir necha yuz foizga yeta oladi. Siqish qisqarishni — **siquvchi deformatsiyani** beradi.'],
    ['Nisbiy deformatsiyani oʻlchash', 'Metallarning nisbiy deformatsiyalari juda kichik boʻlgani uchun maktab tajribalarida **uzun simlar** (2–3 m) ishlatiladi, shunda uzayish bir necha millimetr boʻladi va nonius yoki harakatlanuvchi mikroskop bilan oʻqiladi. Uzayish odatda eng katta foiz noaniqlikka ega.'],
  ],
  f: [{ n: 'Nisbiy deformatsiya', v: ['nisbiy deformatsiya (birliksiz)', 'uzayish (uzunlik oʻzgarishi)', 'boshlangʻich uzunlik'], note: 'ΔL va L uchun bir xil birlikdan foydalaning. Foiz uchun 100 ga koʻpaytiring.' }],
  cap: 'Prujinani bosqichma-bosqich yuklang va uzayishni oʻqing. Har bir uzayishni tabiiy uzunlikka boʻlish nisbiy deformatsiyani beradi.',
  w: { t: 'Mis simdagi nisbiy deformatsiya', s: ['Qisqichdan belgigacha sim uzunligi: 2.50 m', 'Belgi 12.4 mm dan 22.4 mm ga siljiydi: ΔL = 10.0 mm = 0.0100 m', 'ε = 0.0100 / 2.50 = 0.004', '0.4% nisbiy deformatsiya'] },
  obj: ['Nisbiy deformatsiyani taʼriflash va uni uzayish va boshlangʻich uzunlikdan hisoblash', 'Nima uchun materialni uzayish emas, nisbiy deformatsiya tavsiflashini tushuntirish', 'Nima uchun metallarning nisbiy deformatsiyasini oʻlchashda uzun simlardan foydalanilishini tushuntirish'],
  rw: 'Tenzodatchiklar — koʻpriklar, samolyot qanotlari va hammom tarozilariga yopishtirilgan mitti ilonizi folga sensorlar — milliondan bir qismcha kichik nisbiy deformatsiyalarni oʻlchaydi.',
  r: ['Nisbiy deformatsiya ε = ΔL / L, birliksiz.', 'Bir xil kuchlanish, bir xil material → uzunlikdan qatʼi nazar bir xil nisbiy deformatsiya.', 'Metallar: taxminan 0.001; rezina: bir necha yuz foiz.', 'Uzun simlar kichik nisbiy deformatsiyalarni oʻlchash mumkin qiladi.'],
  hk: 'Bir xil poʻlatdan yasalgan 1 m va 3 m simga bir xil yuk osing. Uzuni uch baravar koʻp choʻziladi — demak u “koʻproq” choʻzilyaptimi?',
  tz: 'Keyingi safar: material qanchalik qattiq ekanini aytadigan bitta son.',
  q: strainQs.uz,
};

// ─────────────────────────────── The Young Modulus ───────────────────────────────

const youngQs = bank('s-young', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the Young modulus of a material tell you?', o: ['How stiff the material is: the stress needed per unit strain', 'How strong it is before breaking', 'How heavy it is', 'How long a sample is'], e: 'E = stress / strain. A large E means a large stress is needed for a small strain: a stiff material like steel.', h: 'Stress divided by strain.' },
    uz: { p: 'Materialning Yung moduli nimani bildiradi?', o: ['Material qanchalik qattiqligini: birlik nisbiy deformatsiyaga kerakli kuchlanishni', 'Uzilishidan oldin qanchalik mustahkamligini', 'Qanchalik ogʻirligini', 'Namuna qanchalik uzunligini'], e: 'E = kuchlanish / nisbiy deformatsiya. Katta E kichik nisbiy deformatsiya uchun katta kuchlanish kerakligini bildiradi: poʻlat kabi qattiq material.', h: 'Kuchlanish boʻlinsin nisbiy deformatsiyaga.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The Young modulus has the same units as stress.', e: 'True. Strain has no units, so stress ÷ strain is measured in pascals. Values are usually given in GPa.', h: 'Pa ÷ (no units).' },
    uz: { p: 'Yung moduli kuchlanish bilan bir xil birliklarga ega.', e: 'Toʻgʻri. Nisbiy deformatsiyaning birligi yoʻq, shuning uchun kuchlanish ÷ nisbiy deformatsiya paskallarda oʻlchanadi. Qiymatlar odatda GPa da beriladi.', h: 'Pa ÷ (birliksiz).' },
  },
  {
    t: 'num', a: 200, u: 'GPa', d: 2,
    en: { p: 'A steel wire under a stress of 2.0 × 10⁸ Pa has a strain of 1.0 × 10⁻³. What is the Young modulus of steel in GPa?', s: ['E = σ / ε', 'E = 2.0 × 10⁸ / 1.0 × 10⁻³ = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'Steel’s Young modulus is about 200 GPa — one of the stiffest common materials.', h: 'Divide stress by strain, then convert Pa to GPa (÷ 10⁹).' },
    uz: { p: '2.0 × 10⁸ Pa kuchlanishdagi poʻlat simning nisbiy deformatsiyasi 1.0 × 10⁻³. Poʻlatning Yung moduli GPa da qancha?', s: ['E = σ / ε', 'E = 2.0 × 10⁸ / 1.0 × 10⁻³ = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'Poʻlatning Yung moduli taxminan 200 GPa — eng qattiq keng tarqalgan materiallardan biri.', h: 'Kuchlanishni nisbiy deformatsiyaga boʻling, soʻng Pa ni GPa ga aylantiring (÷ 10⁹).' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each material with its approximate Young modulus.', pairs: [['Steel', '200 GPa'], ['Copper', '120 GPa'], ['Wood (along the grain)', '10 GPa'], ['Rubber', '0.01 GPa']], e: 'Steel is twenty thousand times stiffer than rubber: the same stress gives rubber twenty thousand times the strain.', h: 'Which is stiffest, which stretchiest?' },
    uz: { p: 'Har bir materialni uning taxminiy Yung moduli bilan moslang.', pairs: [['Poʻlat', '200 GPa'], ['Mis', '120 GPa'], ['Yogʻoch (tolalar boʻylab)', '10 GPa'], ['Rezina', '0.01 GPa']], e: 'Poʻlat rezinadan yigirma ming baravar qattiq: bir xil kuchlanish rezinaga yigirma ming baravar katta nisbiy deformatsiya beradi.', h: 'Qaysi biri eng qattiq, qaysi biri eng choʻziluvchan?' },
  },
  {
    t: 'num', a: 1, u: 'mm', d: 2,
    en: { p: 'A 2.0 m steel wire (E = 2.0 × 10¹¹ Pa) with a cross-sectional area of 1.0 × 10⁻⁶ m² carries 100 N. How far does it stretch?', s: ['ΔL = F L / (A E)', '= 100 × 2.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 200 / (2.0 × 10⁵) = 1.0 × 10⁻³ m', 'ΔL = 1 mm'], e: 'A 1 mm² steel wire stretches only 1 mm under a 10 kg load over 2 m.', h: 'Rearrange E = F L / (A ΔL).' },
    uz: { p: 'Koʻndalang kesim yuzasi 1.0 × 10⁻⁶ m² boʻlgan 2.0 m poʻlat sim (E = 2.0 × 10¹¹ Pa) 100 N koʻtaradi. U qanchaga choʻziladi?', s: ['ΔL = F L / (A E)', '= 100 × 2.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 200 / (2.0 × 10⁵) = 1.0 × 10⁻³ m', 'ΔL = 1 mm'], e: '1 mm² poʻlat sim 2 m uzunlikda 10 kg yuk ostida atigi 1 mm choʻziladi.', h: 'E = F L / (A ΔL) ni qayta ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which combination gives E directly from measurements on a wire?', o: ['E = F L / (A ΔL)', 'E = F A / (L ΔL)', 'E = F ΔL / (A L)', 'E = A L / (F ΔL)'], e: 'Stress F/A divided by strain ΔL/L gives F L / (A ΔL).', h: 'Write (F/A) ÷ (ΔL/L).' },
    uz: { p: 'Qaysi ifoda simdagi oʻlchashlardan E ni bevosita beradi?', o: ['E = F L / (A ΔL)', 'E = F A / (L ΔL)', 'E = F ΔL / (A L)', 'E = A L / (F ΔL)'], e: 'F/A kuchlanishni ΔL/L nisbiy deformatsiyaga boʻlish F L / (A ΔL) ni beradi.', h: '(F/A) ÷ (ΔL/L) ni yozing.' },
  },
  {
    t: 'num', a: 200, u: 'GPa', d: 3,
    en: { p: 'A wire 1.5 m long with area 5.0 × 10⁻⁷ m² stretches 0.75 mm under 50 N. What is E in GPa?', s: ['E = F L / (A ΔL) = 50 × 1.5 / (5.0 × 10⁻⁷ × 7.5 × 10⁻⁴)', '= 75 / (3.75 × 10⁻¹⁰) = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'The answer matches steel.', h: 'Convert 0.75 mm to metres first.' },
    uz: { p: 'Yuzasi 5.0 × 10⁻⁷ m² boʻlgan 1.5 m uzunlikdagi sim 50 N ostida 0.75 mm choʻziladi. E GPa da qancha?', s: ['E = F L / (A ΔL) = 50 × 1.5 / (5.0 × 10⁻⁷ × 7.5 × 10⁻⁴)', '= 75 / (3.75 × 10⁻¹⁰) = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'Javob poʻlatga mos keladi.', h: 'Avval 0.75 mm ni metrga aylantiring.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A thicker wire of the same metal has a larger Young modulus.', e: 'False. The Young modulus is a property of the material, not the sample. A thicker wire stretches less under the same load, but its stress is smaller in the same proportion, so σ/ε is unchanged.', h: 'Is E a property of the material or of the wire?' },
    uz: { p: 'Bir xil metalldan yasalgan yoʻgʻonroq simning Yung moduli kattaroq.', e: 'Notoʻgʻri. Yung moduli namunaning emas, materialning xossasi. Yoʻgʻonroq sim bir xil yuk ostida kamroq choʻziladi, lekin uning kuchlanishi ham xuddi shu nisbatda kichik, shuning uchun σ/ε oʻzgarmaydi.', h: 'E materialning xossasimi yoki simning?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On a graph of stress (y-axis) against strain (x-axis), where can you read the Young modulus?', o: ['The gradient of the straight-line part', 'The area under the graph', 'The highest point of the graph', 'Where the graph crosses the x-axis'], e: 'In the region where stress ∝ strain, the gradient is stress/strain = E.', h: 'E = stress ÷ strain.' },
    uz: { p: 'Kuchlanish (y oʻqi) – nisbiy deformatsiya (x oʻqi) grafigida Yung modulini qayerdan oʻqish mumkin?', o: ['Toʻgʻri chiziqli qismining qiyaligidan', 'Grafik ostidagi yuzadan', 'Grafikning eng yuqori nuqtasidan', 'Grafik x oʻqini kesib oʻtgan joydan'], e: 'Kuchlanish ∝ nisbiy deformatsiya boʻlgan sohada qiyalik kuchlanish/nisbiy deformatsiya = E.', h: 'E = kuchlanish ÷ nisbiy deformatsiya.' },
  },
  {
    t: 'num', a: 2, u: 'mm', d: 3,
    en: { p: 'A copper wire (E = 1.2 × 10¹¹ Pa), 3.0 m long, with area 1.5 × 10⁻⁶ m², carries a load of 120 N. How far does it stretch?', s: ['ΔL = F L / (A E) = 120 × 3.0 / (1.5 × 10⁻⁶ × 1.2 × 10¹¹)', '= 360 / (1.8 × 10⁵) = 2.0 × 10⁻³ m', 'ΔL = 2 mm'], e: 'Copper is less stiff than steel, so a similar wire stretches more.', h: 'ΔL = F L / (A E).' },
    uz: { p: 'Mis sim (E = 1.2 × 10¹¹ Pa), uzunligi 3.0 m, yuzasi 1.5 × 10⁻⁶ m², 120 N yuk koʻtaradi. U qanchaga choʻziladi?', s: ['ΔL = F L / (A E) = 120 × 3.0 / (1.5 × 10⁻⁶ × 1.2 × 10¹¹)', '= 360 / (1.8 × 10⁵) = 2.0 × 10⁻³ m', 'ΔL = 2 mm'], e: 'Mis poʻlatdan kamroq qattiq, shuning uchun oʻxshash sim koʻproq choʻziladi.', h: 'ΔL = F L / (A E).' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for measuring the Young modulus of a wire in order.', items: ['Measure the wire’s diameter at several places and find A = πd²/4', 'Measure the original length L to the marker', 'Add loads in steps, recording the extension each time', 'Plot load F against extension ΔL and find the gradient of the straight part', 'Calculate E = gradient × L / A'], e: 'The gradient of F against ΔL is EA/L, so multiplying by L/A gives E. Using a graph averages out random errors.', h: 'Dimensions first, then the loading, then the graph.' },
    uz: { p: 'Simning Yung modulini oʻlchash bosqichlarini tartiblang.', items: ['Simning diametrini bir necha joyda oʻlchab, A = πd²/4 ni topish', 'Belgigacha boshlangʻich uzunlik L ni oʻlchash', 'Yuklarni bosqichma-bosqich qoʻshib, har safar uzayishni yozish', 'F yukni ΔL uzayishga qarab chizish va toʻgʻri qismining qiyaligini topish', 'E = qiyalik × L / A ni hisoblash'], e: 'F ning ΔL ga bogʻliqlik qiyaligi EA/L, shuning uchun L/A ga koʻpaytirish E ni beradi. Grafikdan foydalanish tasodifiy xatolarni oʻrtachalaydi.', h: 'Avval oʻlchamlar, soʻng yuklash, soʻng grafik.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student calculates E for a wire: F = 40 N, L = 2.0 m, A = 4.0 × 10⁻⁷ m², ΔL = 1.0 mm. Which line is wrong?', lines: ['Stress = 40 / 4.0 × 10⁻⁷ = 1.0 × 10⁸ Pa', 'Strain = 1.0 × 10⁻³ / 2.0 = 5.0 × 10⁻⁴', 'E = strain / stress = 5.0 × 10⁻¹²', 'E should be roughly 10¹¹ Pa for a metal'], e: 'E = stress / strain = 1.0 × 10⁸ / 5.0 × 10⁻⁴ = 2.0 × 10¹¹ Pa. The division was the wrong way round.', h: 'Which goes on top?' },
    uz: { p: 'Oʻquvchi sim uchun E ni hisoblaydi: F = 40 N, L = 2.0 m, A = 4.0 × 10⁻⁷ m², ΔL = 1.0 mm. Qaysi qator notoʻgʻri?', lines: ['Kuchlanish = 40 / 4.0 × 10⁻⁷ = 1.0 × 10⁸ Pa', 'Nisbiy deformatsiya = 1.0 × 10⁻³ / 2.0 = 5.0 × 10⁻⁴', 'E = nisbiy deformatsiya / kuchlanish = 5.0 × 10⁻¹²', 'Metall uchun E taxminan 10¹¹ Pa boʻlishi kerak'], e: 'E = kuchlanish / nisbiy deformatsiya = 1.0 × 10⁸ / 5.0 × 10⁻⁴ = 2.0 × 10¹¹ Pa. Boʻlish teskari bajarilgan.', h: 'Suratda nima turadi?' },
  },
  {
    t: 'fill', a: 10, u: 'GPa', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A material that has a strain of 0.002 under a stress of 20 MPa has a Young modulus of ___ GPa.', e: 'E = 20 × 10⁶ / 0.002 = 1.0 × 10¹⁰ Pa = 10 GPa — about right for wood.', h: 'E = σ / ε.' },
    uz: { p: 'Gapni toʻldiring.', sen: '20 MPa kuchlanish ostida 0.002 nisbiy deformatsiyaga ega boʻlgan materialning Yung moduli ___ GPa.', e: 'E = 20 × 10⁶ / 0.002 = 1.0 × 10¹⁰ Pa = 10 GPa — yogʻoch uchun taxminan toʻgʻri.', h: 'E = σ / ε.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Steel (E = 200 GPa) and aluminium (E = 70 GPa) wires of the same size carry the same load. Which stretches more?', o: ['The aluminium wire, about three times as much', 'The steel wire', 'Both stretch equally', 'Neither stretches'], e: 'Same stress, so strain = σ / E: the smaller E gives the larger strain — about 200/70 ≈ 2.9 times as much.', h: 'Strain = stress ÷ E.' },
    uz: { p: 'Bir xil oʻlchamdagi poʻlat (E = 200 GPa) va alyuminiy (E = 70 GPa) simlar bir xil yuk koʻtaradi. Qaysi biri koʻproq choʻziladi?', o: ['Alyuminiy sim, taxminan uch baravar koʻp', 'Poʻlat sim', 'Ikkalasi teng choʻziladi', 'Hech biri choʻzilmaydi'], e: 'Bir xil kuchlanish, demak nisbiy deformatsiya = σ / E: kichikroq E kattaroq nisbiy deformatsiya beradi — taxminan 200/70 ≈ 2.9 baravar koʻp.', h: 'Nisbiy deformatsiya = kuchlanish ÷ E.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Young modulus is only meaningful while the material obeys Hooke’s law (stress proportional to strain).', e: 'True. E is the constant ratio of stress to strain; beyond the limit of proportionality the ratio is no longer constant.', h: 'Where is stress/strain constant?' },
    uz: { p: 'Yung moduli faqat material Guk qonuniga (kuchlanish nisbiy deformatsiyaga proporsional) boʻysunar ekan, maʼnoga ega.', e: 'Toʻgʻri. E — kuchlanishning nisbiy deformatsiyaga oʻzgarmas nisbati; proporsionallik chegarasidan keyin bu nisbat endi oʻzgarmas emas.', h: 'Kuchlanish/nisbiy deformatsiya qayerda oʻzgarmas?' },
  },
  {
    t: 'num', a: 5000, u: 'N', d: 3,
    en: { p: 'A steel rod (E = 2.0 × 10¹¹ Pa) of area 2.5 × 10⁻⁵ m² must not have a strain of more than 0.001. What is the largest load it can carry?', s: ['σ = E ε = 2.0 × 10¹¹ × 0.001 = 2.0 × 10⁸ Pa', 'F = σ A = 2.0 × 10⁸ × 2.5 × 10⁻⁵', 'F = 5000 N'], e: 'Engineers often design to a limit on strain (stretch) as well as on stress.', h: 'Find the stress from E and ε, then the force.' },
    uz: { p: 'Yuzasi 2.5 × 10⁻⁵ m² boʻlgan poʻlat sterjen (E = 2.0 × 10¹¹ Pa) 0.001 dan ortiq nisbiy deformatsiyaga ega boʻlmasligi kerak. U koʻtara oladigan eng katta yuk qancha?', s: ['σ = E ε = 2.0 × 10¹¹ × 0.001 = 2.0 × 10⁸ Pa', 'F = σ A = 2.0 × 10⁸ × 2.5 × 10⁻⁵', 'F = 5000 N'], e: 'Muhandislar koʻpincha kuchlanish bilan birga nisbiy deformatsiya (choʻzilish) chegarasiga ham moʻljallab loyihalaydi.', h: 'E va ε dan kuchlanishni, soʻng kuchni toping.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A wire and a spring both obey F = kx. How is the wire’s “spring constant” k related to its Young modulus?', o: ['k = E A / L', 'k = E L / A', 'k = E / (A L)', 'k = E'], e: 'From E = F L / (A ΔL), F = (E A / L) ΔL, so k = E A / L: thicker, shorter and stiffer-material wires have larger k.', h: 'Rearrange E = F L / (A ΔL) into F = k ΔL.' },
    uz: { p: 'Sim ham, prujina ham F = kx ga boʻysunadi. Simning “bikrlik koeffitsienti” k uning Yung moduli bilan qanday bogʻliq?', o: ['k = E A / L', 'k = E L / A', 'k = E / (A L)', 'k = E'], e: 'E = F L / (A ΔL) dan F = (E A / L) ΔL, demak k = E A / L: yoʻgʻonroq, qisqaroq va qattiqroq materialdan yasalgan simlarning k si kattaroq.', h: 'E = F L / (A ΔL) ni F = k ΔL koʻrinishiga keltiring.' },
  },
  {
    t: 'num', a: 200, u: 'GPa', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: your graph of load (y-axis) against extension (x-axis) for a wire 2.0 m long with area 4.0 × 10⁻⁷ m² has a gradient of 4.0 × 10⁴ N/m. What is E in GPa?', s: ['E = gradient × L / A', '= 4.0 × 10⁴ × 2.0 / 4.0 × 10⁻⁷ = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'The gradient averages all your readings, so it is more reliable than a single load and extension. The value matches steel.', h: 'The gradient of F against ΔL is EA/L.' },
    uz: { p: 'Amaliy: uzunligi 2.0 m va yuzasi 4.0 × 10⁻⁷ m² boʻlgan sim uchun yuk (y oʻqi) – uzayish (x oʻqi) grafigingizning qiyaligi 4.0 × 10⁴ N/m. E GPa da qancha?', s: ['E = qiyalik × L / A', '= 4.0 × 10⁴ × 2.0 / 4.0 × 10⁻⁷ = 2.0 × 10¹¹ Pa', 'E = 200 GPa'], e: 'Qiyalik barcha koʻrsatkichlaringizni oʻrtachalaydi, shuning uchun u bitta yuk va uzayishdan ishonchliroq. Qiymat poʻlatga mos keladi.', h: 'F ning ΔL ga bogʻliqlik qiyaligi EA/L.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in a Young modulus experiment, a second identical wire hangs beside the test wire, carrying a fixed load and the reference scale. Why?', o: ['It cancels the effects of temperature changes and sagging of the support', 'It doubles the extension', 'It makes the wire stiffer', 'It measures the diameter'], e: 'Any expansion from warming or sag of the beam affects both wires equally, so measuring the test wire relative to the reference removes those errors.', h: 'What could change both wires’ readings equally?' },
    uz: { p: 'Amaliy: Yung moduli tajribasida sinov simi yonida oʻzgarmas yuk va solishtirish shkalasini koʻtaruvchi ikkinchi bir xil sim osiladi. Nima uchun?', o: ['U harorat oʻzgarishlari va tayanch egilishi taʼsirini yoʻqotadi', 'U uzayishni ikki baravar oshiradi', 'U simni qattiqroq qiladi', 'U diametrni oʻlchaydi'], e: 'Isishdan kengayish yoki toʻsinning egilishi ikkala simga bir xil taʼsir qiladi, shuning uchun sinov simini solishtirish simiga nisbatan oʻlchash bu xatolarni yoʻqotadi.', h: 'Nima ikkala sim koʻrsatkichini bir xil oʻzgartirishi mumkin?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A material with a high Young modulus stretches easily.', e: 'False. A high E means a large stress is needed for a small strain: the material is stiff and stretches very little.', h: 'Think of steel versus rubber.' },
    uz: { p: 'Yung moduli yuqori boʻlgan material oson choʻziladi.', e: 'Notoʻgʻri. Yuqori E kichik nisbiy deformatsiya uchun katta kuchlanish kerakligini bildiradi: material qattiq va juda oz choʻziladi.', h: 'Poʻlat va rezinani solishtiring.' },
  },
  {
    t: 'num', a: 70, u: 'GPa', d: 2,
    en: { p: 'An aluminium rod under a stress of 70 MPa has a strain of 0.001. What is the Young modulus of aluminium?', s: ['E = σ / ε = 70 × 10⁶ / 0.001', '= 7.0 × 10¹⁰ Pa', '= 70 GPa'], e: 'Aluminium is about a third as stiff as steel, but also a third of the density — useful for aircraft.', h: 'E = σ / ε.' },
    uz: { p: '70 MPa kuchlanishdagi alyuminiy sterjenning nisbiy deformatsiyasi 0.001. Alyuminiyning Yung moduli qancha?', s: ['E = σ / ε = 70 × 10⁶ / 0.001', '= 7.0 × 10¹⁰ Pa', '= 70 GPa'], e: 'Alyuminiy poʻlatdan taxminan uch baravar kam qattiq, lekin zichligi ham uchdan bir — samolyotlar uchun foydali.', h: 'E = σ / ε.' },
  },
  {
    t: 'num', a: 0.0005, u: '', d: 2,
    en: { p: 'A copper wire (E = 1.2 × 10¹¹ Pa) is under a stress of 6.0 × 10⁷ Pa. What is its strain?', s: ['ε = σ / E', '= 6.0 × 10⁷ / 1.2 × 10¹¹', '= 5.0 × 10⁻⁴'], e: 'Rearranging E = σ / ε gives the strain for any stress within the elastic region.', h: 'ε = σ / E.' },
    uz: { p: 'Mis sim (E = 1.2 × 10¹¹ Pa) 6.0 × 10⁷ Pa kuchlanishda. Uning nisbiy deformatsiyasi qancha?', s: ['ε = σ / E', '= 6.0 × 10⁷ / 1.2 × 10¹¹', '= 5.0 × 10⁻⁴'], e: 'E = σ / ε ni qayta ifodalash elastik sohadagi istalgan kuchlanish uchun nisbiy deformatsiyani beradi.', h: 'ε = σ / E.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two steel wires are identical except that one is twice as long. Under the same load, how do their extensions compare?', o: ['The longer wire stretches twice as far', 'They stretch equally', 'The longer wire stretches half as far', 'The longer wire stretches four times as far'], e: 'ΔL = F L / (A E): with F, A and E the same, ΔL ∝ L.', h: 'Look at L in ΔL = F L / (A E).' },
    uz: { p: 'Ikki poʻlat sim bir xil, faqat biri ikki baravar uzun. Bir xil yuk ostida ularning uzayishlari qanday farq qiladi?', o: ['Uzunroq sim ikki baravar koʻp choʻziladi', 'Ular teng choʻziladi', 'Uzunroq sim ikki baravar kam choʻziladi', 'Uzunroq sim toʻrt baravar koʻp choʻziladi'], e: 'ΔL = F L / (A E): F, A va E bir xil boʻlganda ΔL ∝ L.', h: 'ΔL = F L / (A E) dagi L ga qarang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two copper wires are identical except that one has twice the diameter. Under the same load, how do their extensions compare?', o: ['The thicker wire stretches a quarter as much', 'The thicker wire stretches half as much', 'They stretch equally', 'The thicker wire stretches twice as much'], e: 'Doubling the diameter quadruples the area, and ΔL ∝ 1/A, so the extension falls to a quarter.', h: 'A ∝ d².' },
    uz: { p: 'Ikki mis sim bir xil, faqat birining diametri ikki baravar katta. Bir xil yuk ostida ularning uzayishlari qanday farq qiladi?', o: ['Yoʻgʻonroq sim toʻrt baravar kam choʻziladi', 'Yoʻgʻonroq sim ikki baravar kam choʻziladi', 'Ular teng choʻziladi', 'Yoʻgʻonroq sim ikki baravar koʻp choʻziladi'], e: 'Diametrni ikki baravar oshirish yuzani toʻrt baravar oshiradi, ΔL ∝ 1/A, shuning uchun uzayish toʻrtdan birga kamayadi.', h: 'A ∝ d².' },
  },
  {
    t: 'num', a: 0.5, u: 'mm', d: 2,
    en: { p: 'A 1.0 m steel wire (E = 2.0 × 10¹¹ Pa) with area 1.0 × 10⁻⁶ m² carries a 100 N load. How far does it stretch?', s: ['ΔL = F L / (A E)', '= 100 × 1.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 5.0 × 10⁻⁴ m', '= 0.5 mm'], e: 'Half the length of the 2.0 m wire, so half the extension (1 mm there).', h: 'ΔL = F L / (A E).' },
    uz: { p: 'Yuzasi 1.0 × 10⁻⁶ m² boʻlgan 1.0 m poʻlat sim (E = 2.0 × 10¹¹ Pa) 100 N yuk koʻtaradi. U qanchaga choʻziladi?', s: ['ΔL = F L / (A E)', '= 100 × 1.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 5.0 × 10⁻⁴ m', '= 0.5 mm'], e: '2.0 m simning yarmi uzunlikda, demak uzayish ham yarmi (u yerda 1 mm edi).', h: 'ΔL = F L / (A E).' },
  },
]);

export const sYoung: Lesson = {
  id: 's-young',
  title: 'The Young Modulus',
  tagline: 'One number for how stiff a material is',
  level: 3,
  hook: 'Hang the same load on equal wires of steel and rubber. The steel barely moves; the rubber stretches a long way. How can we put a single number on that difference?',
  teaser: 'Next time: reading a stress–strain graph from start to snap.',
  concepts: [
    { heading: 'Stiffness of a material', body: 'The **Young modulus** is the ratio of stress to strain: **E = σ / ε**. A large E means a large stress gives only a small strain — a **stiff** material. It is measured in pascals, usually **GPa**.' },
    { heading: 'From wire measurements', body: 'Combining σ = F/A and ε = ΔL/L gives **E = F L / (A ΔL)**. So for a given wire, the extension is **ΔL = F L / (A E)**: longer and thinner wires of less stiff materials stretch more.' },
    { heading: 'A property of the material', body: 'E belongs to the **material**, not the sample: steel is about 200 GPa, copper 120 GPa, aluminium 70 GPa, wood about 10 GPa and rubber about 0.01 GPa. A thick and a thin steel wire have the same E.' },
    { heading: 'Measuring E', body: 'Load a long wire in steps and plot load against extension. In the straight-line region the gradient is **EA/L**, so **E = gradient × L / A**. A reference wire beside the test wire cancels temperature and support effects.' },
  ],
  formulas: [
    {
      name: 'Young modulus',
      expr: 'E = F L / (A ΔL)',
      vars: [
        { sym: 'E', meaning: 'Young modulus', unit: 'Pa' },
        { sym: 'F', meaning: 'tension in the wire', unit: 'N' },
        { sym: 'L', meaning: 'original length', unit: 'm' },
        { sym: 'A', meaning: 'cross-sectional area', unit: 'm²' },
        { sym: 'ΔL', meaning: 'extension', unit: 'm' },
      ],
      note: 'Equivalent to E = σ / ε. Valid only in the region where stress is proportional to strain.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Hang more load on the spring. The extension follows F = kx until the limit of proportionality; for a wire, k = EA/L.' },
  worked: {
    title: 'How far does a steel wire stretch?',
    steps: ['Steel wire: L = 2.0 m, A = 1.0 × 10⁻⁶ m², E = 2.0 × 10¹¹ Pa; load 100 N', 'ΔL = F L / (A E)', 'ΔL = 100 × 2.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 1.0 × 10⁻³ m', 'Only 1 mm — steel is very stiff'],
  },
  objectives: ['Define the Young modulus as stress ÷ strain', 'Calculate E, extensions and loads with E = F L / (A ΔL)', 'Describe how E is measured using a long wire and a graph'],
  realWorld: 'Engineers choose materials by their Young modulus: carbon fibre (about 230 GPa) for stiff, light bicycle frames, and soft rubber for car tyres and shock absorbers.',
  questions: youngQs.questions,
  review: ['E = stress / strain, in pascals (GPa).', 'E = F L / (A ΔL); extension ΔL = F L / (A E).', 'E is a property of the material, not the sample.', 'Measure E from the gradient of load against extension: E = gradient × L / A.'],
};

export const sYoungUz: LessonPack = {
  c: [
    ['Materialning qattiqligi', '**Yung moduli** — kuchlanishning nisbiy deformatsiyaga nisbati: **E = σ / ε**. Katta E katta kuchlanish faqat kichik nisbiy deformatsiya berishini bildiradi — **qattiq** material. U paskallarda, odatda **GPa** da oʻlchanadi.'],
    ['Simdagi oʻlchashlardan', 'σ = F/A va ε = ΔL/L ni birlashtirish **E = F L / (A ΔL)** ni beradi. Demak berilgan sim uchun uzayish **ΔL = F L / (A E)**: kamroq qattiq materiallardan yasalgan uzunroq va ingichkaroq simlar koʻproq choʻziladi.'],
    ['Materialning xossasi', 'E namunaga emas, **materialga** tegishli: poʻlat taxminan 200 GPa, mis 120 GPa, alyuminiy 70 GPa, yogʻoch taxminan 10 GPa, rezina esa taxminan 0.01 GPa. Yoʻgʻon va ingichka poʻlat simlarning E si bir xil.'],
    ['E ni oʻlchash', 'Uzun simni bosqichma-bosqich yuklang va yukni uzayishga qarab chizing. Toʻgʻri chiziqli sohada qiyalik **EA/L**, shuning uchun **E = qiyalik × L / A**. Sinov simi yonidagi solishtirish simi harorat va tayanch taʼsirini yoʻqotadi.'],
  ],
  f: [{ n: 'Yung moduli', v: ['Yung moduli', 'simdagi taranglik', 'boshlangʻich uzunlik', 'koʻndalang kesim yuzasi', 'uzayish'], note: 'E = σ / ε ga teng. Faqat kuchlanish nisbiy deformatsiyaga proporsional boʻlgan sohada oʻrinli.' }],
  cap: 'Prujinaga koʻproq yuk osing. Uzayish proporsionallik chegarasigacha F = kx ga boʻysunadi; sim uchun k = EA/L.',
  w: { t: 'Poʻlat sim qanchaga choʻziladi?', s: ['Poʻlat sim: L = 2.0 m, A = 1.0 × 10⁻⁶ m², E = 2.0 × 10¹¹ Pa; yuk 100 N', 'ΔL = F L / (A E)', 'ΔL = 100 × 2.0 / (1.0 × 10⁻⁶ × 2.0 × 10¹¹) = 1.0 × 10⁻³ m', 'Atigi 1 mm — poʻlat juda qattiq'] },
  obj: ['Yung modulini kuchlanish ÷ nisbiy deformatsiya sifatida taʼriflash', 'E = F L / (A ΔL) bilan E, uzayishlar va yuklarni hisoblash', 'E uzun sim va grafik yordamida qanday oʻlchanishini tavsiflash'],
  rw: 'Muhandislar materiallarni Yung moduliga qarab tanlaydi: qattiq, yengil velosiped ramalari uchun uglerod tolasi (taxminan 230 GPa), mashina shinalari va amortizatorlar uchun esa yumshoq rezina.',
  r: ['E = kuchlanish / nisbiy deformatsiya, paskallarda (GPa).', 'E = F L / (A ΔL); uzayish ΔL = F L / (A E).', 'E namunaning emas, materialning xossasi.', 'E ni yuk–uzayish grafigi qiyaligidan oʻlchang: E = qiyalik × L / A.'],
  hk: 'Bir xil poʻlat va rezina simlarga bir xil yuk osing. Poʻlat deyarli qimirlamaydi; rezina esa ancha choʻziladi. Bu farqni qanday qilib bitta son bilan ifodalash mumkin?',
  tz: 'Keyingi safar: kuchlanish–deformatsiya grafigini boshidan uzilishgacha oʻqish.',
  q: youngQs.uz,
};

export const NEW_STATICS_10 = [
  { unitId: 'statics-u6', lesson: sStress, uz: sStressUz, title: 'Mexanik kuchlanish', tagline: 'Materialning oʻzi qanchalik kuchli tortilayotgani', prediction: { en: 'A thick lift cable and a thin guitar string are both made of steel. Inside the metal, which is pulled harder?', uz: 'Yoʻgʻon lift trosi ham, ingichka gitara simi ham poʻlatdan yasalgan. Metall ichida qaysi biri kuchliroq tortilmoqda?' } },
  { unitId: 'statics-u6', lesson: sStrain, uz: sStrainUz, title: 'Nisbiy deformatsiya', tagline: 'Uzunlikning ulushi sifatida oʻlchangan choʻzilish', prediction: { en: 'A 1 m and a 3 m steel wire carry the same weight. The long one stretches three times as far. Is it being stretched “more”?', uz: '1 m va 3 m poʻlat simlar bir xil yuk koʻtaradi. Uzuni uch baravar koʻp choʻziladi. U “koʻproq” choʻzilyaptimi?' } },
  { unitId: 'statics-u6', lesson: sYoung, uz: sYoungUz, title: 'Yung moduli', tagline: 'Material qanchalik qattiqligini koʻrsatuvchi bitta son', prediction: { en: 'Equal steel and rubber wires carry the same load. Roughly how many times further do you think the rubber stretches: 2, 100 or 10 000?', uz: 'Bir xil poʻlat va rezina simlar bir xil yuk koʻtaradi. Sizningcha, rezina taxminan necha baravar koʻp choʻziladi: 2, 100 yoki 10 000?' } },
];
