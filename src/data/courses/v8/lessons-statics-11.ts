import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 11 (unit “Materials and Elasticity”): the stress–strain graph, elastic and plastic deformation, elastic potential energy. */

// ─────────────────────────────── The Stress–Strain Graph ───────────────────────────────

const graphQs = bank('s-stress-strain-graph', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'On a stress–strain graph for a metal wire, what does the first straight-line section show?', o: ['Stress is proportional to strain (Hooke’s law)', 'The wire has broken', 'The wire is stretching permanently', 'There is no stress'], e: 'In the straight section, doubling the stress doubles the strain, and the gradient is the Young modulus.', h: 'Straight line through the origin.' },
    uz: { p: 'Metall sim uchun kuchlanish–deformatsiya grafigida birinchi toʻgʻri chiziqli qism nimani koʻrsatadi?', o: ['Kuchlanish nisbiy deformatsiyaga proporsional (Guk qonuni)', 'Sim uzilgan', 'Sim doimiy choʻzilmoqda', 'Kuchlanish yoʻq'], e: 'Toʻgʻri chiziqli qismda kuchlanishni ikki baravar oshirish nisbiy deformatsiyani ikki baravar oshiradi, qiyalik esa Yung moduli.', h: 'Koordinata boshidan oʻtuvchi toʻgʻri chiziq.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put these points on the stress–strain graph of a ductile metal in the order they are reached as the wire is stretched.', items: ['Limit of proportionality', 'Elastic limit', 'Yield point', 'Ultimate tensile stress', 'Breaking point'], e: 'First Hooke’s law stops holding, then the wire stops returning to its length, then it yields and stretches easily, then reaches its maximum stress, and finally snaps.', h: 'Straight line ends first; snapping comes last.' },
    uz: { p: 'Choʻziluvchan metallning kuchlanish–deformatsiya grafigidagi bu nuqtalarni sim choʻzilganda yetiladigan tartibda joylashtiring.', items: ['Proporsionallik chegarasi', 'Elastiklik chegarasi', 'Oquvchanlik nuqtasi', 'Mustahkamlik chegarasi', 'Uzilish nuqtasi'], e: 'Avval Guk qonuni bajarilmay qoladi, soʻng sim uzunligiga qaytmay qoladi, soʻng oqib, oson choʻziladi, soʻng eng katta kuchlanishga yetadi va oxirida uziladi.', h: 'Avval toʻgʻri chiziq tugaydi; uzilish oxirida keladi.' },
  },
  {
    t: 'num', a: 75, u: 'GPa', d: 2,
    en: { p: 'On the straight part of a stress–strain graph, a stress of 150 MPa gives a strain of 0.002. What is the Young modulus?', s: ['E = σ / ε', '= 150 × 10⁶ / 0.002 = 7.5 × 10¹⁰ Pa', '= 75 GPa'], e: 'The gradient of the straight section is the Young modulus — here typical of aluminium.', h: 'Gradient = stress ÷ strain.' },
    uz: { p: 'Kuchlanish–deformatsiya grafigining toʻgʻri qismida 150 MPa kuchlanish 0.002 nisbiy deformatsiya beradi. Yung moduli qancha?', s: ['E = σ / ε', '= 150 × 10⁶ / 0.002 = 7.5 × 10¹⁰ Pa', '= 75 GPa'], e: 'Toʻgʻri qismning qiyaligi — Yung moduli, bu yerda alyuminiyga xos.', h: 'Qiyalik = kuchlanish ÷ nisbiy deformatsiya.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the ultimate tensile stress (UTS) on a stress–strain graph?', o: ['The highest point of the curve: the greatest stress the material can take', 'The end of the straight line', 'The stress at which the wire snaps', 'The gradient of the line'], e: 'After the UTS a ductile wire “necks” — it thins at one point — so it can break at a lower stress than the UTS.', h: 'The peak.' },
    uz: { p: 'Kuchlanish–deformatsiya grafigida mustahkamlik chegarasi (UTS) nima?', o: ['Egri chiziqning eng yuqori nuqtasi: material bardosh bera oladigan eng katta kuchlanish', 'Toʻgʻri chiziqning oxiri', 'Sim uziladigan kuchlanish', 'Chiziq qiyaligi'], e: 'Mustahkamlik chegarasidan keyin choʻziluvchan simda “boʻyin” hosil boʻladi — u bir joyda ingichkalashadi — shuning uchun u mustahkamlik chegarasidan past kuchlanishda uzilishi mumkin.', h: 'Choʻqqi.' },
  },
  {
    t: 'num', a: 900, u: 'N', d: 2,
    en: { p: 'A metal’s stress–strain graph peaks at 450 MPa. What is the largest load a wire of this metal with area 2.0 mm² can hold?', s: ['F_max = UTS × A', '= 450 N/mm² × 2.0 mm²', '= 900 N'], e: 'Reading the UTS from the graph and multiplying by the area gives the breaking load of any wire of that metal.', h: 'F = σ × A, with MPa = N/mm².' },
    uz: { p: 'Metallning kuchlanish–deformatsiya grafigi 450 MPa da choʻqqiga chiqadi. Bu metalldan yasalgan, yuzasi 2.0 mm² boʻlgan sim eng koʻpi bilan qancha yuk ushlab tura oladi?', s: ['F_max = UTS × A', '= 450 N/mm² × 2.0 mm²', '= 900 N'], e: 'Grafikdan mustahkamlik chegarasini oʻqib, yuzaga koʻpaytirish oʻsha metalldan yasalgan har qanday simning uzilish yukini beradi.', h: 'F = σ × A, MPa = N/mm².' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each material with the shape of its stress–strain graph.', pairs: [['Glass', 'straight line, then a sudden snap'], ['Copper', 'straight line, then a long curved plastic region'], ['Rubber', 'large strains on a curve, no straight section'], ['Steel', 'steep straight line, a yield point, then plastic stretch']], e: 'Brittle materials (glass) break without plastic stretch; ductile metals stretch a lot before breaking; polymers like rubber reach huge strains.', h: 'Brittle, ductile or rubbery?' },
    uz: { p: 'Har bir materialni uning kuchlanish–deformatsiya grafigi shakli bilan moslang.', pairs: [['Shisha', 'toʻgʻri chiziq, soʻng birdan sinish'], ['Mis', 'toʻgʻri chiziq, soʻng uzun egri plastik soha'], ['Rezina', 'egri chiziqda katta deformatsiyalar, toʻgʻri qism yoʻq'], ['Poʻlat', 'tik toʻgʻri chiziq, oquvchanlik nuqtasi, soʻng plastik choʻzilish']], e: 'Moʻrt materiallar (shisha) plastik choʻzilishsiz sinadi; choʻziluvchan metallar uzilishidan oldin koʻp choʻziladi; rezina kabi polimerlar ulkan deformatsiyalarga yetadi.', h: 'Moʻrtmi, choʻziluvchanmi yoki rezinasimonmi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A brittle material like glass breaks with little or no plastic deformation.', e: 'True. Its stress–strain graph is a straight line that ends abruptly when it snaps.', h: 'Think of a dropped glass.' },
    uz: { p: 'Shisha kabi moʻrt material deyarli plastik deformatsiyasiz sinadi.', e: 'Toʻgʻri. Uning kuchlanish–deformatsiya grafigi sinish paytida birdan tugaydigan toʻgʻri chiziq.', h: 'Tushib ketgan stakanni oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the yield point?', o: ['The stress at which a ductile metal suddenly starts to stretch a lot with little extra load', 'The point where the wire snaps', 'The start of the graph', 'The highest stress'], e: 'At the yield point, layers of atoms start to slide past each other, so large plastic strains appear with little increase in stress.', h: 'The metal “gives way”.' },
    uz: { p: 'Oquvchanlik nuqtasi nima?', o: ['Choʻziluvchan metall kam qoʻshimcha yuk bilan birdan koʻp choʻzila boshlaydigan kuchlanish', 'Sim uziladigan nuqta', 'Grafik boshi', 'Eng katta kuchlanish'], e: 'Oquvchanlik nuqtasida atom qatlamlari bir-biriga nisbatan sirpana boshlaydi, shuning uchun kuchlanish deyarli ortmasdan katta plastik deformatsiyalar paydo boʻladi.', h: 'Metall “boʻshashadi”.' },
  },
  {
    t: 'num', a: 0.00125, u: '', d: 3, tol: 0.02,
    en: { p: 'Steel (E = 200 GPa) obeys Hooke’s law up to a stress of 250 MPa. What is the strain at its limit of proportionality?', s: ['ε = σ / E', '= 250 × 10⁶ / 200 × 10⁹', '= 0.00125'], e: 'Steel stays proportional only up to a strain of about 0.1% — tiny, but enough for buildings and bridges.', h: 'ε = σ / E.' },
    uz: { p: 'Poʻlat (E = 200 GPa) 250 MPa kuchlanishgacha Guk qonuniga boʻysunadi. Uning proporsionallik chegarasidagi nisbiy deformatsiya qancha?', s: ['ε = σ / E', '= 250 × 10⁶ / 200 × 10⁹', '= 0.00125'], e: 'Poʻlat faqat taxminan 0.1% nisbiy deformatsiyagacha proporsional qoladi — kichik, lekin binolar va koʻpriklar uchun yetarli.', h: 'ε = σ / E.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two materials are plotted on the same stress–strain axes. Material A has a steeper straight section than material B. What does this tell you?', o: ['A is stiffer (has a larger Young modulus)', 'A is stronger', 'A is more ductile', 'A is lighter'], e: 'The gradient is E, so steeper means stiffer. Strength (UTS) is a different property, read from the height of the peak.', h: 'What does the gradient measure?' },
    uz: { p: 'Ikki material bir xil kuchlanish–deformatsiya oʻqlarida chizilgan. A materialning toʻgʻri qismi B nikidan tikroq. Bu nimani bildiradi?', o: ['A qattiqroq (Yung moduli kattaroq)', 'A mustahkamroq', 'A choʻziluvchanroq', 'A yengilroq'], e: 'Qiyalik — E, shuning uchun tikroq — qattiqroq degani. Mustahkamlik (UTS) boshqa xossa, u choʻqqi balandligidan oʻqiladi.', h: 'Qiyalik nimani oʻlchaydi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A stiff material must also be a strong material.', e: 'False. Stiffness (Young modulus) and strength (UTS) are different. Glass is fairly stiff but weak in tension; rubber is very flexible yet can be tough.', h: 'Gradient versus peak height.' },
    uz: { p: 'Qattiq material mustahkam material ham boʻlishi kerak.', e: 'Notoʻgʻri. Qattiqlik (Yung moduli) va mustahkamlik (UTS) har xil. Shisha ancha qattiq, lekin choʻzilishda zaif; rezina juda egiluvchan, lekin chidamli boʻlishi mumkin.', h: 'Qiyalik va choʻqqi balandligini solishtiring.' },
  },
  {
    t: 'num', a: 100000, u: 'J/m³', d: 3,
    en: { p: 'A wire is stretched to a stress of 200 MPa at a strain of 0.001, within the straight-line region. How much elastic energy is stored per cubic metre (the area under the graph)?', s: ['Energy per volume = ½ σ ε', '= ½ × 200 × 10⁶ × 0.001', '= 1.0 × 10⁵ J/m³'], e: 'The triangular area under a stress–strain line is the energy stored per unit volume.', h: 'Area of a triangle under the line.' },
    uz: { p: 'Sim toʻgʻri chiziqli soha ichida 0.001 nisbiy deformatsiyada 200 MPa kuchlanishgacha choʻziladi. Har kub metrda qancha elastik energiya toʻplanadi (grafik ostidagi yuza)?', s: ['Hajmga toʻgʻri keladigan energiya = ½ σ ε', '= ½ × 200 × 10⁶ × 0.001', '= 1.0 × 10⁵ J/m³'], e: 'Kuchlanish–deformatsiya chizigʻi ostidagi uchburchak yuza birlik hajmda toʻplangan energiya.', h: 'Chiziq ostidagi uchburchak yuzasi.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes the stress–strain graph of a copper wire. Which line is wrong?', lines: ['The first part is straight, and its gradient is the Young modulus', 'Beyond the elastic limit, the wire stays permanently longer when unloaded', 'The wire breaks at the highest point of the curve, the UTS', 'Copper is ductile, so it shows a large plastic region'], e: 'A ductile wire reaches its UTS, then necks and breaks at a lower stress — the breaking point comes after the peak.', h: 'Which comes first for a ductile metal: the peak or the snap?' },
    uz: { p: 'Oʻquvchi mis simning kuchlanish–deformatsiya grafigini tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Birinchi qism toʻgʻri, uning qiyaligi — Yung moduli', 'Elastiklik chegarasidan keyin sim yuk olinganda doimiy uzunroq qoladi', 'Sim egri chiziqning eng yuqori nuqtasida — mustahkamlik chegarasida uziladi', 'Mis choʻziluvchan, shuning uchun katta plastik soha koʻrsatadi'], e: 'Choʻziluvchan sim mustahkamlik chegarasiga yetadi, soʻng boʻyin hosil qiladi va pastroq kuchlanishda uziladi — uzilish nuqtasi choʻqqidan keyin keladi.', h: 'Choʻziluvchan metall uchun nima birinchi: choʻqqimi yoki uzilishmi?' },
  },
  {
    t: 'fill', a: 300, u: 'MPa', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A material with E = 100 GPa reaches a strain of 0.003 in its straight-line region at a stress of ___ MPa.', e: 'σ = E ε = 100 × 10⁹ × 0.003 = 3.0 × 10⁸ Pa = 300 MPa.', h: 'σ = E ε.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'E = 100 GPa boʻlgan material toʻgʻri chiziqli sohasida 0.003 nisbiy deformatsiyaga ___ MPa kuchlanishda yetadi.', e: 'σ = E ε = 100 × 10⁹ × 0.003 = 3.0 × 10⁸ Pa = 300 MPa.', h: 'σ = E ε.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a stress–strain graph more useful to an engineer than a force–extension graph?', o: ['It describes the material, so it applies to any size of wire or bar made from it', 'It is easier to draw', 'It has no units', 'It only works for rubber'], e: 'Force–extension depends on the sample’s length and area; stress–strain removes them, giving material properties such as E and UTS.', h: 'What do stress and strain divide out?' },
    uz: { p: 'Nima uchun kuchlanish–deformatsiya grafigi muhandis uchun kuch–uzayish grafigidan foydaliroq?', o: ['U materialni tavsiflaydi, shuning uchun undan yasalgan istalgan oʻlchamdagi sim yoki sterjenga qoʻllanadi', 'Uni chizish osonroq', 'Uning birligi yoʻq', 'U faqat rezina uchun ishlaydi'], e: 'Kuch–uzayish namuna uzunligi va yuzasiga bogʻliq; kuchlanish–deformatsiya ularni olib tashlaydi va E va UTS kabi material xossalarini beradi.', h: 'Kuchlanish va nisbiy deformatsiya nimani boʻlib yuboradi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A rubber band’s loading and unloading curves on a stress–strain graph do not follow the same path. What does the area between them represent?', o: ['Energy turned into heat in each stretch–release cycle', 'Energy stored permanently in the band', 'The Young modulus', 'Nothing: the curves should overlap'], e: 'This loop (hysteresis) means some energy is lost as heat each time; that is why a rubber band warms up if you stretch it repeatedly.', h: 'Stretch a band many times and touch it to your lip.' },
    uz: { p: 'Rezina halqaning kuchlanish–deformatsiya grafigidagi yuklash va yuksizlash egri chiziqlari bir xil yoʻldan bormaydi. Ular orasidagi yuza nimani bildiradi?', o: ['Har bir choʻzish–qoʻyib yuborish siklida issiqlikka aylangan energiyani', 'Halqada doimiy toʻplangan energiyani', 'Yung modulini', 'Hech narsani: egri chiziqlar ustma-ust tushishi kerak'], e: 'Bu sirtmoq (gisterezis) har safar energiyaning bir qismi issiqlik sifatida yoʻqolishini bildiradi; shuning uchun rezina halqani qayta-qayta choʻzsangiz, u isiydi.', h: 'Halqani koʻp marta choʻzib, labingizga tekkizing.' },
  },
  {
    t: 'num', a: 2.4, u: 'mm', d: 3, tol: 0.02,
    en: { p: 'A 1.2 m steel wire (E = 200 GPa) is loaded to a stress of 400 MPa, still within its straight-line region. How far has it stretched?', s: ['ε = σ / E = 400 × 10⁶ / 200 × 10⁹ = 0.002', 'ΔL = ε L = 0.002 × 1.2 = 0.0024 m', 'ΔL = 2.4 mm'], e: 'High-strength steel can stay elastic even at 400 MPa, stretching only 0.2%.', h: 'Find the strain, then the extension.' },
    uz: { p: '1.2 m poʻlat sim (E = 200 GPa) hali toʻgʻri chiziqli soha ichida 400 MPa kuchlanishgacha yuklangan. U qanchaga choʻzilgan?', s: ['ε = σ / E = 400 × 10⁶ / 200 × 10⁹ = 0.002', 'ΔL = ε L = 0.002 × 1.2 = 0.0024 m', 'ΔL = 2.4 mm'], e: 'Yuqori mustahkamlikdagi poʻlat hatto 400 MPa da ham elastik qolishi mumkin, atigi 0.2% choʻziladi.', h: 'Nisbiy deformatsiyani, soʻng uzayishni toping.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A ductile material can be drawn out into thin wires.', e: 'True. Ductile materials, such as copper and gold, have a large plastic region, so they can be stretched permanently into wires without snapping.', h: 'What makes copper wire possible?' },
    uz: { p: 'Choʻziluvchan materialdan ingichka simlar choʻzib olish mumkin.', e: 'Toʻgʻri. Mis va oltin kabi choʻziluvchan materiallarning katta plastik sohasi bor, shuning uchun ularni uzmasdan doimiy choʻzib, sim qilish mumkin.', h: 'Mis simni nima mumkin qiladi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the breaking point on a stress–strain graph?', o: ['The point where the sample snaps and the graph ends', 'The start of the graph', 'The end of the straight line', 'The yield point'], e: 'The graph stops because the sample has separated into two pieces.', h: 'Where does the line stop?' },
    uz: { p: 'Kuchlanish–deformatsiya grafigidagi uzilish nuqtasi nima?', o: ['Namuna uzilib, grafik tugaydigan nuqta', 'Grafik boshi', 'Toʻgʻri chiziqning oxiri', 'Oquvchanlik nuqtasi'], e: 'Grafik toʻxtaydi, chunki namuna ikki boʻlakka ajralgan.', h: 'Chiziq qayerda toʻxtaydi?' },
  },
  {
    t: 'num', a: 120, u: 'GPa', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: from your wire experiment you plot stress against strain. Two points on the straight part are (0, 0) and (0.0015, 180 MPa). What is the Young modulus?', s: ['Gradient = Δσ / Δε', '= 180 × 10⁶ / 0.0015 = 1.2 × 10¹¹ Pa', '= 120 GPa'], e: 'This matches copper. Using two points far apart on a best-fit line gives a better gradient than using neighbouring readings.', h: 'Gradient of the straight section.' },
    uz: { p: 'Amaliy: sim tajribangizdan kuchlanishni nisbiy deformatsiyaga qarab chizasiz. Toʻgʻri qismdagi ikki nuqta (0, 0) va (0.0015, 180 MPa). Yung moduli qancha?', s: ['Qiyalik = Δσ / Δε', '= 180 × 10⁶ / 0.0015 = 1.2 × 10¹¹ Pa', '= 120 GPa'], e: 'Bu misga mos keladi. Eng mos chiziqdagi bir-biridan uzoq ikki nuqtadan foydalanish qoʻshni koʻrsatkichlardan koʻra yaxshiroq qiyalik beradi.', h: 'Toʻgʻri qismning qiyaligi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: near the end of your copper wire experiment, the extension keeps creeping up for a minute after each new load is added. What does this show, and what should you do?', o: ['The wire is deforming plastically; record readings after a fixed wait, and stop before it snaps', 'The scale is broken', 'The wire is getting shorter', 'Hooke’s law still holds perfectly'], e: 'In the plastic region the wire flows slowly under load. Reading at a consistent time and wearing eye protection (in case it snaps) keeps the experiment fair and safe.', h: 'Elastic stretch happens at once; plastic flow can be slow.' },
    uz: { p: 'Amaliy: mis sim tajribangizning oxiriga yaqin har bir yangi yuk qoʻshilgandan keyin uzayish bir daqiqa davomida sekin ortib boraveradi. Bu nimani koʻrsatadi va nima qilish kerak?', o: ['Sim plastik deformatsiyalanmoqda; koʻrsatkichlarni belgilangan kutishdan keyin yozing va u uzilishidan oldin toʻxtang', 'Shkala buzilgan', 'Sim qisqarmoqda', 'Guk qonuni hali ham mukammal bajarilmoqda'], e: 'Plastik sohada sim yuk ostida sekin oqadi. Bir xil vaqtda oʻqish va himoya koʻzoynagi taqish (u uzilsa) tajribani adolatli va xavfsiz qiladi.', h: 'Elastik choʻzilish darhol, plastik oqish esa sekin boʻlishi mumkin.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The limit of proportionality and the elastic limit are often very close together for metals.', e: 'True. They are different ideas — one about straightness, one about returning to shape — but for many metals they occur at almost the same stress.', h: 'Two definitions, nearly the same point.' },
    uz: { p: 'Metallar uchun proporsionallik chegarasi va elastiklik chegarasi koʻpincha bir-biriga juda yaqin.', e: 'Toʻgʻri. Ular har xil tushunchalar — biri toʻgʻrilik, biri shaklga qaytish haqida — lekin koʻp metallarda ular deyarli bir xil kuchlanishda roʻy beradi.', h: 'Ikki taʼrif, deyarli bir nuqta.' },
  },
  {
    t: 'num', a: 50, u: 'MPa', d: 2,
    en: { p: 'A sample with a cross-sectional area of 4.0 mm² snaps at a load of 200 N. What was its breaking stress?', s: ['σ = F / A', '= 200 / 4.0 N/mm²', '= 50 MPa'], e: 'A modest breaking stress — typical of a plastic such as nylon.', h: 'N ÷ mm² = MPa.' },
    uz: { p: 'Koʻndalang kesim yuzasi 4.0 mm² boʻlgan namuna 200 N yukda uziladi. Uning uzilish kuchlanishi qancha boʻlgan?', s: ['σ = F / A', '= 200 / 4.0 N/mm²', '= 50 MPa'], e: 'Oʻrtacha uzilish kuchlanishi — neylon kabi plastmassaga xos.', h: 'N ÷ mm² = MPa.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which material shows almost no plastic region before breaking?', o: ['Glass', 'Copper', 'Gold', 'Lead'], e: 'Glass is brittle: it snaps while still in its straight-line region.', h: 'Brittle.' },
    uz: { p: 'Qaysi material sinishidan oldin deyarli plastik sohani koʻrsatmaydi?', o: ['Shisha', 'Mis', 'Oltin', 'Qoʻrgʻoshin'], e: 'Shisha moʻrt: u hali toʻgʻri chiziqli sohasida turib sinadi.', h: 'Moʻrt.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does “necking” mean on the stress–strain graph of a ductile wire?', o: ['After the UTS, the wire thins at one spot, so the stress it can carry falls before it breaks', 'The wire gets thicker everywhere', 'The wire bends sideways', 'The wire becomes brittle at the start'], e: 'Once a neck forms, the load concentrates on the thin section, so the curve falls after the peak until the wire snaps there.', h: 'What happens to a wire just before it snaps?' },
    uz: { p: 'Choʻziluvchan simning kuchlanish–deformatsiya grafigida “boʻyin hosil boʻlishi” nimani bildiradi?', o: ['Mustahkamlik chegarasidan keyin sim bir joyda ingichkalashadi, shuning uchun u uzilishidan oldin koʻtara oladigan kuchlanish kamayadi', 'Sim hamma joyda yoʻgʻonlashadi', 'Sim yon tomonga egiladi', 'Sim boshida moʻrt boʻlib qoladi'], e: 'Boʻyin hosil boʻlgach, yuk ingichka qismga toʻplanadi, shuning uchun egri chiziq choʻqqidan keyin sim oʻsha yerda uzilguncha pasayadi.', h: 'Sim uzilishidan sal oldin unga nima boʻladi?' },
  },
]);

export const sStressStrainGraph: Lesson = {
  id: 's-stress-strain-graph',
  title: 'The Stress–Strain Graph',
  tagline: 'From the first stretch to the final snap',
  level: 3,
  hook: 'Pull a copper wire and it stretches, sags, thins at one spot and finally snaps. Pull a glass rod and it just breaks. One graph can tell the whole story of each.',
  teaser: 'Next time: stretches that spring back, and stretches that stay.',
  concepts: [
    { heading: 'The straight section', body: 'At first, stress is **proportional** to strain: Hooke’s law. The straight line’s **gradient is the Young modulus**, E. It ends at the **limit of proportionality**; shortly after comes the **elastic limit**, beyond which the material no longer returns to its original length.' },
    { heading: 'Yield and plastic flow', body: 'A ductile metal then reaches its **yield point**: layers of atoms slide, and it stretches a lot with little extra stress. This **plastic** region is what lets copper be drawn into wire.' },
    { heading: 'Peak and break', body: 'The highest point is the **ultimate tensile stress (UTS)**, the material’s strength. A ductile sample then **necks** and breaks at the **breaking point**. A **brittle** material, like glass, snaps while still on its straight line.' },
    { heading: 'Reading the graph', body: 'Gradient → **stiffness** (E). Peak height → **strength** (UTS). Length of the plastic region → **ductility**. Area under the straight section → **elastic energy per unit volume**, ½σε.' },
  ],
  formulas: [
    {
      name: 'Hooke’s law for materials',
      expr: 'σ = E ε',
      vars: [
        { sym: 'σ', meaning: 'stress', unit: 'Pa' },
        { sym: 'E', meaning: 'Young modulus (gradient of the straight section)', unit: 'Pa' },
        { sym: 'ε', meaning: 'strain', unit: '' },
      ],
      note: 'Valid up to the limit of proportionality only.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring step by step. Hooke’s law describes the pattern — until the limit of proportionality, where the law stops holding.' },
  worked: {
    title: 'Reading a steel graph',
    steps: ['The straight section passes through (0.001, 200 MPa): E = 200 × 10⁶ / 0.001 = 200 GPa', 'The line bends at 250 MPa: the limit of proportionality', 'The curve peaks at 450 MPa: the UTS', 'A 2.0 mm² wire of this steel breaks at about 450 × 2.0 = 900 N'],
  },
  objectives: ['Identify the limit of proportionality, elastic limit, yield point, UTS and breaking point', 'Find the Young modulus and the breaking load from a stress–strain graph', 'Compare brittle, ductile and polymeric materials from their graphs'],
  realWorld: 'Materials testing laboratories pull standard samples to destruction in tensile-testing machines; the stress–strain graph they print is the material’s certificate of quality.',
  questions: graphQs.questions,
  review: ['Straight section: σ = E ε, gradient = Young modulus.', 'Elastic limit: beyond it, deformation is permanent.', 'Peak = UTS (strength); plastic region = ductility.', 'Brittle materials snap on the straight line.'],
};

export const sStressStrainGraphUz: LessonPack = {
  c: [
    ['Toʻgʻri qism', 'Avval kuchlanish nisbiy deformatsiyaga **proporsional**: Guk qonuni. Toʻgʻri chiziqning **qiyaligi — Yung moduli**, E. U **proporsionallik chegarasida** tugaydi; undan sal keyin **elastiklik chegarasi** keladi, undan keyin material boshlangʻich uzunligiga endi qaytmaydi.'],
    ['Oquvchanlik va plastik oqish', 'Soʻng choʻziluvchan metall **oquvchanlik nuqtasiga** yetadi: atom qatlamlari sirpanadi va u kam qoʻshimcha kuchlanish bilan koʻp choʻziladi. Aynan shu **plastik** soha misdan sim choʻzish imkonini beradi.'],
    ['Choʻqqi va uzilish', 'Eng yuqori nuqta — **mustahkamlik chegarasi (UTS)**, materialning mustahkamligi. Soʻng choʻziluvchan namunada **boʻyin** hosil boʻladi va u **uzilish nuqtasida** uziladi. Shisha kabi **moʻrt** material hali toʻgʻri chizigʻida turib sinadi.'],
    ['Grafikni oʻqish', 'Qiyalik → **qattiqlik** (E). Choʻqqi balandligi → **mustahkamlik** (UTS). Plastik soha uzunligi → **choʻziluvchanlik**. Toʻgʻri qism ostidagi yuza → **birlik hajmdagi elastik energiya**, ½σε.'],
  ],
  f: [{ n: 'Materiallar uchun Guk qonuni', v: ['kuchlanish', 'Yung moduli (toʻgʻri qism qiyaligi)', 'nisbiy deformatsiya'], note: 'Faqat proporsionallik chegarasigacha oʻrinli.' }],
  cap: 'Prujinani bosqichma-bosqich yuklang. Guk qonuni bu qonuniyatni tavsiflaydi — proporsionallik chegarasigacha, u yerda qonun bajarilmay qoladi.',
  w: { t: 'Poʻlat grafigini oʻqish', s: ['Toʻgʻri qism (0.001, 200 MPa) orqali oʻtadi: E = 200 × 10⁶ / 0.001 = 200 GPa', 'Chiziq 250 MPa da egiladi: proporsionallik chegarasi', 'Egri chiziq 450 MPa da choʻqqiga chiqadi: mustahkamlik chegarasi', 'Bu poʻlatdan yasalgan 2.0 mm² sim taxminan 450 × 2.0 = 900 N da uziladi'] },
  obj: ['Proporsionallik chegarasi, elastiklik chegarasi, oquvchanlik nuqtasi, mustahkamlik chegarasi va uzilish nuqtasini aniqlash', 'Kuchlanish–deformatsiya grafigidan Yung moduli va uzilish yukini topish', 'Moʻrt, choʻziluvchan va polimer materiallarni grafiklari boʻyicha solishtirish'],
  rw: 'Material sinovi laboratoriyalari standart namunalarni choʻzish mashinalarida buzilguncha tortadi; ular chop etadigan kuchlanish–deformatsiya grafigi materialning sifat sertifikatidir.',
  r: ['Toʻgʻri qism: σ = E ε, qiyalik = Yung moduli.', 'Elastiklik chegarasi: undan keyin deformatsiya doimiy.', 'Choʻqqi = UTS (mustahkamlik); plastik soha = choʻziluvchanlik.', 'Moʻrt materiallar toʻgʻri chiziqda sinadi.'],
  hk: 'Mis simni torting — u choʻziladi, osiladi, bir joyda ingichkalashadi va oxirida uziladi. Shisha sterjenni torting — u shunchaki sinadi. Bitta grafik har birining butun hikoyasini aytib bera oladi.',
  tz: 'Keyingi safar: qaytib tiklanadigan va qolib ketadigan choʻzilishlar.',
  q: graphQs.uz,
};

// ─────────────────────────────── Elastic and Plastic Deformation ───────────────────────────────

const plasticQs = bank('s-elastic-plastic', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is elastic deformation?', o: ['A change of shape that disappears completely when the force is removed', 'A permanent change of shape', 'Breaking into pieces', 'A change in mass'], e: 'A stretched spring or a squashed rubber ball returns to its original shape: the deformation was elastic.', h: 'Does it spring back?' },
    uz: { p: 'Elastik deformatsiya nima?', o: ['Kuch olib tashlanganda butunlay yoʻqoladigan shakl oʻzgarishi', 'Doimiy shakl oʻzgarishi', 'Boʻlaklarga sinish', 'Massa oʻzgarishi'], e: 'Choʻzilgan prujina yoki siqilgan rezina koptok asl shakliga qaytadi: deformatsiya elastik edi.', h: 'U qaytib tiklanadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is plastic deformation?', o: ['A change of shape that remains after the force is removed', 'A change that always disappears', 'A change in temperature only', 'Deformation of plastic materials only'], e: 'A bent paper clip or a dented car door stays bent: the deformation is plastic. The word describes behaviour, not what the object is made of.', h: 'Does it stay changed?' },
    uz: { p: 'Plastik deformatsiya nima?', o: ['Kuch olib tashlangandan keyin qoladigan shakl oʻzgarishi', 'Doim yoʻqoladigan oʻzgarish', 'Faqat harorat oʻzgarishi', 'Faqat plastmassa materiallarning deformatsiyasi'], e: 'Egilgan qisqich yoki botgan mashina eshigi egilgan holda qoladi: deformatsiya plastik. Bu soʻz buyum nimadan yasalganini emas, oʻzini tutishini tavsiflaydi.', h: 'U oʻzgargan holda qoladimi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A metal spring stretched beyond its elastic limit will not return to its original length.', e: 'True. Beyond the elastic limit the deformation becomes partly plastic, so the spring is left permanently longer.', h: 'What does the elastic limit mark?' },
    uz: { p: 'Elastiklik chegarasidan ortiq choʻzilgan metall prujina boshlangʻich uzunligiga qaytmaydi.', e: 'Toʻgʻri. Elastiklik chegarasidan keyin deformatsiya qisman plastik boʻladi, shuning uchun prujina doimiy uzunroq qoladi.', h: 'Elastiklik chegarasi nimani belgilaydi?' },
  },
  {
    t: 'num', a: 1.5, u: 'mm', d: 2,
    en: { p: 'A wire stretched by 5.0 mm under a large load springs back to only 1.5 mm longer than its original length when unloaded. What is the permanent (plastic) extension?', s: ['Permanent extension = length after unloading − original length', '= 1.5 mm', 'plastic extension = 1.5 mm'], e: 'Of the 5.0 mm stretch, 3.5 mm was elastic and recovered; 1.5 mm remains permanently.', h: 'What is left after the load is removed?' },
    uz: { p: 'Katta yuk ostida 5.0 mm ga choʻzilgan sim yuk olinganda boshlangʻich uzunligidan atigi 1.5 mm uzunroq holatga qaytadi. Doimiy (plastik) uzayish qancha?', s: ['Doimiy uzayish = yuk olingandan keyingi uzunlik − boshlangʻich uzunlik', '= 1.5 mm', 'plastik uzayish = 1.5 mm'], e: '5.0 mm choʻzilishdan 3.5 mm elastik boʻlib tiklandi; 1.5 mm doimiy qoladi.', h: 'Yuk olingandan keyin nima qoladi?' },
  },
  {
    t: 'num', a: 3.5, u: 'mm', d: 2,
    en: { p: 'For that wire (5.0 mm under load, 1.5 mm left after unloading), how much of the stretch was recovered elastically?', s: ['Elastic recovery = total − permanent', '= 5.0 − 1.5', '= 3.5 mm'], e: 'Even after yielding, part of the stretch is still elastic and springs back on unloading.', h: 'Total stretch minus what remains.' },
    uz: { p: 'Oʻsha sim uchun (yuk ostida 5.0 mm, yuk olingandan keyin 1.5 mm qolgan) choʻzilishning qancha qismi elastik tiklandi?', s: ['Elastik tiklanish = umumiy − doimiy', '= 5.0 − 1.5', '= 3.5 mm'], e: 'Oquvchanlikdan keyin ham choʻzilishning bir qismi hali elastik boʻlib, yuk olinganda qaytib tiklanadi.', h: 'Umumiy choʻzilish minus qolgani.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'When a metal wire that has been stretched beyond its elastic limit is unloaded, its stress–strain graph comes down along which line?', o: ['A straight line parallel to the original straight section', 'The same curve it went up', 'A horizontal line', 'A vertical line'], e: 'Unloading is elastic, with the same Young modulus, so the line is parallel to the original. It meets the strain axis at the permanent strain.', h: 'Unloading is elastic.' },
    uz: { p: 'Elastiklik chegarasidan ortiq choʻzilgan metall simdan yuk olinganda uning kuchlanish–deformatsiya grafigi qaysi chiziq boʻylab pastga tushadi?', o: ['Boshlangʻich toʻgʻri qismga parallel toʻgʻri chiziq boʻylab', 'Yuqoriga chiqqan oʻsha egri chiziq boʻylab', 'Gorizontal chiziq boʻylab', 'Vertikal chiziq boʻylab'], e: 'Yuksizlanish elastik, Yung moduli bir xil, shuning uchun chiziq boshlangʻichiga parallel. U nisbiy deformatsiya oʻqini doimiy nisbiy deformatsiyada kesib oʻtadi.', h: 'Yuksizlanish elastik.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each event with the type of deformation.', pairs: [['A trampoline bed bouncing back', 'elastic'], ['A bent paper clip', 'plastic'], ['A car door dented in a crash', 'plastic (again)'], ['A guitar string vibrating', 'elastic (again)']], e: 'Elastic: back to the original shape. Plastic: a permanent change.', h: 'Does it return to its shape?' },
    uz: { p: 'Har bir hodisani deformatsiya turi bilan moslang.', pairs: [['Qaytib sakraydigan batut toʻri', 'elastik'], ['Egilgan qisqich', 'plastik'], ['Avariyada botgan mashina eshigi', 'plastik (yana)'], ['Tebranayotgan gitara simi', 'elastik (yana)']], e: 'Elastik: asl shaklga qaytadi. Plastik: doimiy oʻzgarish.', h: 'U shakliga qaytadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are car crumple zones designed to deform plastically in a crash?', o: ['Plastic deformation absorbs the car’s kinetic energy rather than returning it as a bounce', 'Plastic deformation makes the car lighter', 'It makes repairs cheaper', 'It increases the car’s speed'], e: 'Elastic materials store energy and give it back — the car would bounce. Plastic crumpling turns the energy into heat and permanent damage, protecting the people inside.', h: 'Where does the energy go?' },
    uz: { p: 'Nima uchun mashinalarning ezilish zonalari avariyada plastik deformatsiyalanadigan qilib loyihalanadi?', o: ['Plastik deformatsiya mashina kinetik energiyasini sakrash sifatida qaytarmasdan yutadi', 'Plastik deformatsiya mashinani yengillashtiradi', 'Bu taʼmirni arzonlashtiradi', 'Bu mashina tezligini oshiradi'], e: 'Elastik materiallar energiyani toʻplab, qaytaradi — mashina sakrab ketardi. Plastik ezilish energiyani issiqlik va doimiy shikastga aylantiradi va ichidagi odamlarni himoya qiladi.', h: 'Energiya qayerga ketadi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Only objects made of plastic can show plastic deformation.', e: 'False. “Plastic” here means permanent change of shape. Metals such as copper and steel deform plastically; many plastics are quite elastic.', h: 'What does the word mean in physics?' },
    uz: { p: 'Faqat plastmassadan yasalgan buyumlar plastik deformatsiyani koʻrsata oladi.', e: 'Notoʻgʻri. Bu yerda “plastik” doimiy shakl oʻzgarishini bildiradi. Mis va poʻlat kabi metallar plastik deformatsiyalanadi; koʻp plastmassalar esa ancha elastik.', h: 'Fizikada bu soʻz nimani bildiradi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for testing whether a spring’s elastic limit has been passed in order.', items: ['Measure the spring’s natural length', 'Add a load and record the new length', 'Remove the load', 'Measure the length again', 'If it is longer than at first, the elastic limit was passed'], e: 'Comparing the unloaded length before and after a load is the direct test for permanent deformation.', h: 'Measure, load, unload, measure again, compare.' },
    uz: { p: 'Prujina elastiklik chegarasidan oʻtganini sinash bosqichlarini tartiblang.', items: ['Prujinaning tabiiy uzunligini oʻlchash', 'Yuk qoʻshib, yangi uzunlikni yozish', 'Yukni olib tashlash', 'Uzunlikni yana oʻlchash', 'Agar u boshidagidan uzunroq boʻlsa, elastiklik chegarasidan oʻtilgan'], e: 'Yuksiz uzunlikni yukdan oldin va keyin solishtirish doimiy deformatsiyani bevosita tekshiradi.', h: 'Oʻlchash, yuklash, yukni olish, yana oʻlchash, solishtirish.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes stretching a copper wire. Which line is wrong?', lines: ['Up to the elastic limit, the wire returns to its original length when unloaded', 'Beyond it, part of the extension is permanent', 'Once the wire has yielded, none of the extension springs back on unloading', 'This permanent stretch is how copper wire is drawn thinner'], e: 'Even after yielding, the elastic part of the strain is recovered on unloading — the unloading line is parallel to the original line. Only the plastic part remains.', h: 'Is unloading after yield elastic?' },
    uz: { p: 'Oʻquvchi mis simni choʻzishni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Elastiklik chegarasigacha sim yuk olinganda boshlangʻich uzunligiga qaytadi', 'Undan keyin uzayishning bir qismi doimiy', 'Sim oqqandan keyin yuk olinganda uzayishning hech bir qismi qaytib tiklanmaydi', 'Aynan shu doimiy choʻzilish bilan mis sim ingichkaroq qilib choʻziladi'], e: 'Oquvchanlikdan keyin ham nisbiy deformatsiyaning elastik qismi yuk olinganda tiklanadi — yuksizlanish chizigʻi boshlangʻich chiziqqa parallel. Faqat plastik qism qoladi.', h: 'Oquvchanlikdan keyingi yuksizlanish elastikmi?' },
  },
  {
    t: 'num', a: 0.002, u: '', d: 3, tol: 0.02,
    en: { p: 'A wire 2.0 m long is permanently 4.0 mm longer after being overloaded. What is its permanent strain?', s: ['ε = ΔL / L', '= 4.0 × 10⁻³ / 2.0', '= 0.002'], e: 'On the stress–strain graph, the unloading line meets the strain axis at 0.002.', h: 'Permanent extension ÷ original length.' },
    uz: { p: '2.0 m uzunlikdagi sim haddan ortiq yuklangandan keyin doimiy 4.0 mm uzunroq boʻlib qoldi. Uning doimiy nisbiy deformatsiyasi qancha?', s: ['ε = ΔL / L', '= 4.0 × 10⁻³ / 2.0', '= 0.002'], e: 'Kuchlanish–deformatsiya grafigida yuksizlanish chizigʻi nisbiy deformatsiya oʻqini 0.002 da kesib oʻtadi.', h: 'Doimiy uzayish ÷ boshlangʻich uzunlik.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A blacksmith hammers hot iron into a horseshoe. Which kind of deformation is the blacksmith relying on?', o: ['Plastic deformation, made easier by heating', 'Elastic deformation', 'Brittle fracture', 'No deformation at all'], e: 'Heating lowers the yield stress, so the iron flows plastically and keeps its new shape.', h: 'Does the horseshoe spring back to a bar?' },
    uz: { p: 'Temirchi qizdirilgan temirni bolgʻalab taqa yasaydi. Temirchi qaysi turdagi deformatsiyaga tayanmoqda?', o: ['Qizdirish bilan osonlashtirilgan plastik deformatsiyaga', 'Elastik deformatsiyaga', 'Moʻrt sinishga', 'Umuman deformatsiyaga emas'], e: 'Qizdirish oquvchanlik kuchlanishini pasaytiradi, shuning uchun temir plastik oqadi va yangi shaklini saqlaydi.', h: 'Taqa qaytib tayoqqa aylanadimi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Bending a paper clip back and forth many times makes it harder to bend at the bend, then it snaps.', e: 'True. Repeated plastic deformation “work hardens” the metal, making it stiffer and more brittle at that spot until it breaks.', h: 'Try it with a paper clip.' },
    uz: { p: 'Qisqichni koʻp marta u yoqqa-bu yoqqa egish uni egilgan joyida egishni qiyinlashtiradi, soʻng u sinadi.', e: 'Toʻgʻri. Takroriy plastik deformatsiya metallni “naklyoplaydi”, u oʻsha joyda qattiqroq va moʻrtroq boʻlib, oxiri sinadi.', h: 'Qisqich bilan sinab koʻring.' },
  },
  {
    t: 'fill', a: 6, u: 'mm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A spring stretched by 20 mm returns to 6 mm longer than its natural length, so its permanent extension is ___ mm.', e: 'The 6 mm that remains after unloading is the plastic, permanent extension.', h: 'What remains after unloading?' },
    uz: { p: 'Gapni toʻldiring.', sen: '20 mm ga choʻzilgan prujina tabiiy uzunligidan 6 mm uzunroq holatga qaytadi, demak uning doimiy uzayishi ___ mm.', e: 'Yuk olingandan keyin qolgan 6 mm — plastik, doimiy uzayish.', h: 'Yuk olingandan keyin nima qoladi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Engineers design bridges so that, under the heaviest expected loads, the steel stays below its elastic limit. Why?', o: ['So the bridge returns to its exact shape after every load and does not slowly sag', 'So the steel stays cold', 'Because steel cannot deform plastically', 'So the bridge is lighter'], e: 'If loads pushed the steel into the plastic region, each one would leave a small permanent sag, which would build up over time.', h: 'What happens to a structure loaded beyond its elastic limit?' },
    uz: { p: 'Muhandislar koʻpriklarni eng ogʻir kutilayotgan yuklar ostida poʻlat elastiklik chegarasidan past qoladigan qilib loyihalaydi. Nima uchun?', o: ['Koʻprik har bir yukdan keyin aniq shakliga qaytishi va asta-sekin salqib qolmasligi uchun', 'Poʻlat sovuq qolishi uchun', 'Chunki poʻlat plastik deformatsiyalana olmaydi', 'Koʻprik yengilroq boʻlishi uchun'], e: 'Agar yuklar poʻlatni plastik sohaga olib kirsa, har biri kichik doimiy salqilik qoldirardi va u vaqt oʻtib toʻplanardi.', h: 'Elastiklik chegarasidan ortiq yuklangan inshootga nima boʻladi?' },
  },
  {
    t: 'num', a: 8, u: 'N', d: 2,
    en: { p: 'A spring obeys F = kx with k = 40 N/m up to an extension of 0.20 m, which is also its elastic limit. What is the largest load it can take and still return to its original length?', s: ['F = k x', '= 40 × 0.20', '= 8 N'], e: 'Any load above 8 N would leave the spring permanently stretched.', h: 'F = k x at the elastic limit.' },
    uz: { p: 'Prujina k = 40 N/m bilan 0.20 m uzayishgacha F = kx ga boʻysunadi, bu uning elastiklik chegarasi ham. U boshlangʻich uzunligiga qaytgan holda eng koʻpi bilan qancha yuk koʻtara oladi?', s: ['F = k x', '= 40 × 0.20', '= 8 N'], e: '8 N dan ortiq har qanday yuk prujinani doimiy choʻzilgan holda qoldirardi.', h: 'Elastiklik chegarasida F = k x.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Modelling clay squashed in your hand keeps its new shape. What kind of deformation is this?', o: ['Plastic', 'Elastic', 'Brittle', 'None'], e: 'Clay barely springs back at all: almost all its deformation is plastic.', h: 'Does it spring back?' },
    uz: { p: 'Qoʻlingizda ezilgan plastilin yangi shaklini saqlaydi. Bu qanday deformatsiya?', o: ['Plastik', 'Elastik', 'Moʻrt', 'Hech qanday'], e: 'Plastilin deyarli umuman tiklanmaydi: uning deformatsiyasi deyarli butunlay plastik.', h: 'U qaytib tiklanadimi?' },
  },
  {
    t: 'num', a: 2.5, u: 'cm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a spring’s natural length is 12.0 cm. You load it to 26.0 cm, then remove the load, and it now measures 14.5 cm. What is its permanent extension?', s: ['Permanent extension = new unloaded length − natural length', '= 14.5 − 12.0', '= 2.5 cm'], e: 'The spring was stretched past its elastic limit. Record the load at which a permanent extension first appears — that estimates the elastic limit.', h: 'Compare the two unloaded lengths.' },
    uz: { p: 'Amaliy: prujinaning tabiiy uzunligi 12.0 sm. Uni 26.0 sm gacha yuklab, soʻng yukni olasiz va u endi 14.5 sm. Uning doimiy uzayishi qancha?', s: ['Doimiy uzayish = yangi yuksiz uzunlik − tabiiy uzunlik', '= 14.5 − 12.0', '= 2.5 sm'], e: 'Prujina elastiklik chegarasidan oʻtib choʻzilgan. Doimiy uzayish birinchi paydo boʻlgan yukni yozing — bu elastiklik chegarasini baholaydi.', h: 'Ikki yuksiz uzunlikni solishtiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to find a spring’s elastic limit, you add 1 N loads and after each one remove it to check the unloaded length. Why not just keep adding loads and remove them all at the end?', o: ['You would know only that the limit was passed somewhere, not at which load', 'Removing loads damages the spring', 'The spring cannot be loaded twice', 'It makes the graph curved'], e: 'Checking after each step pins the elastic limit between two loads. Checking only at the end tells you it was exceeded but not where.', h: 'How would you know which load first caused a permanent stretch?' },
    uz: { p: 'Amaliy: prujinaning elastiklik chegarasini topish uchun 1 N dan yuk qoʻshasiz va har biridan keyin yuksiz uzunlikni tekshirish uchun uni olasiz. Nima uchun shunchaki yuk qoʻshib borib, oxirida hammasini olmaslik kerak?', o: ['Siz faqat chegaradan qayerdadir oʻtilganini bilardingiz, qaysi yukda ekanini emas', 'Yuklarni olish prujinaga zarar yetkazadi', 'Prujinani ikki marta yuklab boʻlmaydi', 'Bu grafikni egri qiladi'], e: 'Har bir qadamdan keyin tekshirish elastiklik chegarasini ikki yuk orasiga joylaydi. Faqat oxirida tekshirish undan oshilganini aytadi, lekin qayerda ekanini emas.', h: 'Doimiy choʻzilishni birinchi qaysi yuk keltirib chiqarganini qanday bilardingiz?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A rubber band is a good example of an elastic material.', e: 'True. Rubber stretches a lot and returns almost exactly to its original length.', h: 'Does it spring back?' },
    uz: { p: 'Rezina halqa elastik materialning yaxshi misoli.', e: 'Toʻgʻri. Rezina koʻp choʻziladi va deyarli aynan boshlangʻich uzunligiga qaytadi.', h: 'U qaytib tiklanadimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are metal objects such as cans and car body panels made by pressing sheets into moulds?', o: ['Metals deform plastically, so the pressed shape stays permanently', 'Metals are brittle', 'Pressing makes metal elastic', 'Moulds make the metal lighter'], e: 'Pressing pushes the metal beyond its elastic limit, so it keeps the shape of the mould when released.', h: 'What keeps the shape after the press opens?' },
    uz: { p: 'Nima uchun bankalar va mashina kuzov panellari kabi metall buyumlar listlarni qoliplarga bosib yasaladi?', o: ['Metallar plastik deformatsiyalanadi, shuning uchun bosilgan shakl doimiy qoladi', 'Metallar moʻrt', 'Bosish metallni elastik qiladi', 'Qoliplar metallni yengillashtiradi'], e: 'Bosish metallni elastiklik chegarasidan oʻtkazadi, shuning uchun qoʻyib yuborilganda u qolip shaklini saqlaydi.', h: 'Press ochilgandan keyin shaklni nima saqlaydi?' },
  },
  {
    t: 'num', a: 60, u: '%', d: 2,
    en: { p: 'A wire is stretched 10 mm under load and 4 mm of that remains after unloading. What percentage of the stretch was elastic?', s: ['Elastic part = 10 − 4 = 6 mm', 'Percentage = 6 / 10 × 100', '= 60%'], e: 'Most of the stretch was still elastic, even though the wire had yielded.', h: 'Recovered stretch ÷ total stretch.' },
    uz: { p: 'Sim yuk ostida 10 mm choʻziladi va yuk olingandan keyin uning 4 mm qoladi. Choʻzilishning necha foizi elastik edi?', s: ['Elastik qism = 10 − 4 = 6 mm', 'Foiz = 6 / 10 × 100', '= 60%'], e: 'Sim oqqan boʻlsa ham, choʻzilishning katta qismi hali elastik edi.', h: 'Tiklangan choʻzilish ÷ umumiy choʻzilish.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A guitarist tightens a string far too much and it is left permanently longer, so it will not stay in tune. What has happened?', o: ['The string was stretched past its elastic limit and deformed plastically', 'The string became stiffer', 'The string lost mass', 'The string was only elastically deformed'], e: 'Beyond the elastic limit, the string keeps a permanent stretch, so its tension at the same peg position is lower and the pitch drifts.', h: 'Did the string return to its original length?' },
    uz: { p: 'Gitarachi simni haddan tashqari taranglaydi va u doimiy uzunroq boʻlib qoladi, shuning uchun sozda turmaydi. Nima sodir boʻldi?', o: ['Sim elastiklik chegarasidan oʻtib choʻzildi va plastik deformatsiyalandi', 'Sim qattiqroq boʻldi', 'Sim massasini yoʻqotdi', 'Sim faqat elastik deformatsiyalandi'], e: 'Elastiklik chegarasidan keyin sim doimiy choʻzilishni saqlaydi, shuning uchun oʻsha qoziq holatida uning tarangligi pastroq va tovush balandligi siljiydi.', h: 'Sim boshlangʻich uzunligiga qaytdimi?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Once a metal has started to deform plastically, it no longer has any elastic behaviour at all.', e: 'False. Elastic and plastic strain coexist: on unloading, the elastic part springs back and only the plastic part remains.', h: 'Does an overloaded wire spring back at all when unloaded?' },
    uz: { p: 'Metall plastik deformatsiyalana boshlagach, unda umuman elastik xatti-harakat qolmaydi.', e: 'Notoʻgʻri. Elastik va plastik deformatsiya birga mavjud: yuk olinganda elastik qism qaytib tiklanadi va faqat plastik qism qoladi.', h: 'Haddan ortiq yuklangan sim yuk olinganda umuman tiklanadimi?' },
  },
]);

export const sElasticPlastic: Lesson = {
  id: 's-elastic-plastic',
  title: 'Elastic and Plastic Deformation',
  tagline: 'Springs back, or stays bent?',
  level: 2,
  hook: 'Bend a paper clip a little and it springs back. Bend it a lot and it stays bent. Something changed inside the metal. What?',
  teaser: 'Next time: the energy you store when you stretch something.',
  concepts: [
    { heading: 'Two kinds of change', body: '**Elastic** deformation disappears completely when the force is removed: the object returns to its original shape. **Plastic** deformation remains: the object is left permanently changed. “Plastic” describes behaviour, not the material.' },
    { heading: 'The elastic limit', body: 'Up to the **elastic limit**, all deformation is elastic. Beyond it, part of the deformation is **permanent**. For a wire, the permanent extension is the extra length left after unloading.' },
    { heading: 'Unloading after yield', body: 'When a metal loaded beyond its elastic limit is unloaded, it springs back **partly**: the unloading line on a stress–strain graph is **parallel** to the original straight section, and meets the strain axis at the **permanent strain**.' },
    { heading: 'Using each kind', body: 'Springs, trampolines and bridges are designed to stay **elastic**. Wire drawing, metal pressing, blacksmithing and car **crumple zones** rely on **plastic** deformation — crumple zones absorb energy instead of bouncing.' },
  ],
  formulas: [
    {
      name: 'Hooke’s law (elastic region)',
      expr: 'F = k x',
      vars: [
        { sym: 'F', meaning: 'force stretching the spring', unit: 'N' },
        { sym: 'k', meaning: 'spring constant', unit: 'N/m' },
        { sym: 'x', meaning: 'extension', unit: 'm' },
      ],
      note: 'Holds only up to the limit of proportionality. Beyond the elastic limit, some extension remains after the load is removed.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Hang more load on the spring. The extension follows F = kx until the limit of proportionality; push further and some stretch will stay.' },
  worked: {
    title: 'An overloaded wire',
    steps: ['A wire stretches 5.0 mm under a large load', 'Unloaded, it is still 1.5 mm longer than at the start', 'Permanent (plastic) extension = 1.5 mm', 'Elastic recovery = 5.0 − 1.5 = 3.5 mm'],
  },
  objectives: ['Distinguish elastic and plastic deformation', 'Find permanent extension and elastic recovery from length measurements', 'Explain where elastic and plastic behaviour are each useful'],
  realWorld: 'Crash-test engineers tune car crumple zones to deform plastically at a steady force, so the passengers decelerate gently over the longest possible distance.',
  questions: plasticQs.questions,
  review: ['Elastic: returns to shape. Plastic: permanent change.', 'Beyond the elastic limit, part of the deformation stays.', 'Unloading after yield follows a line parallel to the elastic line.', 'Structures stay elastic; shaping and crumple zones use plastic deformation.'],
};

export const sElasticPlasticUz: LessonPack = {
  c: [
    ['Ikki xil oʻzgarish', '**Elastik** deformatsiya kuch olib tashlanganda butunlay yoʻqoladi: jism asl shakliga qaytadi. **Plastik** deformatsiya qoladi: jism doimiy oʻzgargan holda qoladi. “Plastik” materialni emas, oʻzini tutishni tavsiflaydi.'],
    ['Elastiklik chegarasi', '**Elastiklik chegarasi**gacha barcha deformatsiya elastik. Undan keyin deformatsiyaning bir qismi **doimiy**. Sim uchun doimiy uzayish yuk olingandan keyin qolgan qoʻshimcha uzunlik.'],
    ['Oquvchanlikdan keyin yuksizlanish', 'Elastiklik chegarasidan ortiq yuklangan metalldan yuk olinganda u **qisman** tiklanadi: kuchlanish–deformatsiya grafigidagi yuksizlanish chizigʻi boshlangʻich toʻgʻri qismga **parallel** va nisbiy deformatsiya oʻqini **doimiy nisbiy deformatsiyada** kesib oʻtadi.'],
    ['Har birini qoʻllash', 'Prujinalar, batutlar va koʻpriklar **elastik** qoladigan qilib loyihalanadi. Sim choʻzish, metall bosish, temirchilik va mashina **ezilish zonalari** **plastik** deformatsiyaga tayanadi — ezilish zonalari sakrash oʻrniga energiyani yutadi.'],
  ],
  f: [{ n: 'Guk qonuni (elastik soha)', v: ['prujinani choʻzayotgan kuch', 'prujina bikrligi', 'uzayish'], note: 'Faqat proporsionallik chegarasigacha bajariladi. Elastiklik chegarasidan keyin yuk olingandan keyin ham uzayishning bir qismi qoladi.' }],
  cap: 'Prujinaga koʻproq yuk osing. Uzayish proporsionallik chegarasigacha F = kx ga boʻysunadi; undan oʻtsangiz, choʻzilishning bir qismi qolib ketadi.',
  w: { t: 'Haddan ortiq yuklangan sim', s: ['Sim katta yuk ostida 5.0 mm ga choʻziladi', 'Yuk olinganda u hali ham boshidagidan 1.5 mm uzunroq', 'Doimiy (plastik) uzayish = 1.5 mm', 'Elastik tiklanish = 5.0 − 1.5 = 3.5 mm'] },
  obj: ['Elastik va plastik deformatsiyani farqlash', 'Uzunlik oʻlchashlaridan doimiy uzayish va elastik tiklanishni topish', 'Elastik va plastik xatti-harakat qayerda foydali ekanini tushuntirish'],
  rw: 'Avariya sinovlari muhandislari mashina ezilish zonalarini oʻzgarmas kuchda plastik deformatsiyalanadigan qilib sozlaydi, shunda yoʻlovchilar eng uzun masofada yumshoq sekinlashadi.',
  r: ['Elastik: shaklga qaytadi. Plastik: doimiy oʻzgarish.', 'Elastiklik chegarasidan keyin deformatsiyaning bir qismi qoladi.', 'Oquvchanlikdan keyingi yuksizlanish elastik chiziqqa parallel chiziq boʻylab boradi.', 'Inshootlar elastik qoladi; shakl berish va ezilish zonalari plastik deformatsiyadan foydalanadi.'],
  hk: 'Qisqichni biroz egang — u qaytib tiklanadi. Koʻp egang — u egilgan holda qoladi. Metallning ichida nimadir oʻzgardi. Nima?',
  tz: 'Keyingi safar: biror narsani choʻzganingizda toʻplaydigan energiyangiz.',
  q: plasticQs.uz,
};

// ─────────────────────────────── Elastic Potential Energy ───────────────────────────────

const energyQs = bank('s-elastic-energy', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Where does the energy go when you stretch a spring and hold it still?', o: ['It is stored as elastic potential energy in the spring', 'It is destroyed', 'It all turns into sound', 'It goes into the spring’s mass'], e: 'Work done stretching the spring is stored as elastic (strain) energy; let go and it can be turned back into kinetic energy.', h: 'What happens when you let go?' },
    uz: { p: 'Prujinani choʻzib, qimirlatmay ushlab turganingizda energiya qayerga ketadi?', o: ['U prujinada elastik potensial energiya sifatida toʻplanadi', 'U yoʻq boʻladi', 'U butunlay tovushga aylanadi', 'U prujina massasiga oʻtadi'], e: 'Prujinani choʻzishda bajarilgan ish elastik (deformatsiya) energiyasi sifatida toʻplanadi; qoʻyib yuborsangiz, u yana kinetik energiyaga aylanishi mumkin.', h: 'Qoʻyib yuborganingizda nima boʻladi?' },
  },
  {
    t: 'num', a: 1, u: 'J', d: 1,
    en: { p: 'A spring with k = 200 N/m is stretched by 0.10 m. How much elastic energy does it store?', s: ['E = ½ k x²', '= ½ × 200 × 0.10²', '= 1 J'], e: 'The x² means a little extra stretch stores a lot more energy.', h: 'E = ½ k x².' },
    uz: { p: 'k = 200 N/m boʻlgan prujina 0.10 m ga choʻzilgan. U qancha elastik energiya toʻplaydi?', s: ['E = ½ k x²', '= ½ × 200 × 0.10²', '= 1 J'], e: 'x² biroz qoʻshimcha choʻzilish ancha koʻp energiya toʻplashini bildiradi.', h: 'E = ½ k x².' },
  },
  {
    t: 'num', a: 1, u: 'J', d: 1,
    en: { p: 'A force rising steadily from 0 to 50 N stretches a spring by 4.0 cm. How much energy is stored?', s: ['E = ½ F x', '= ½ × 50 × 0.040', '= 1 J'], e: 'The ½ appears because the force grows from zero: the average force is half the final force.', h: 'Area of the triangle under the force–extension line.' },
    uz: { p: '0 dan 50 N gacha bir tekis ortgan kuch prujinani 4.0 sm ga choʻzadi. Qancha energiya toʻplanadi?', s: ['E = ½ F x', '= ½ × 50 × 0.040', '= 1 J'], e: '½ paydo boʻladi, chunki kuch noldan ortadi: oʻrtacha kuch oxirgi kuchning yarmi.', h: 'Kuch–uzayish chizigʻi ostidagi uchburchak yuzasi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On a force–extension graph, what represents the elastic energy stored?', o: ['The area under the line', 'The gradient of the line', 'The highest point', 'The length of the line'], e: 'Energy = work done = force × distance, added up — the area under the graph. For a straight line through the origin it is a triangle, ½Fx.', h: 'Work = force × distance.' },
    uz: { p: 'Kuch–uzayish grafigida toʻplangan elastik energiyani nima ifodalaydi?', o: ['Chiziq ostidagi yuza', 'Chiziq qiyaligi', 'Eng yuqori nuqta', 'Chiziq uzunligi'], e: 'Energiya = bajarilgan ish = kuch × masofa yigʻindisi — grafik ostidagi yuza. Koordinata boshidan oʻtuvchi toʻgʻri chiziq uchun bu uchburchak, ½Fx.', h: 'Ish = kuch × masofa.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Doubling the extension of a spring (within its elastic limit) stores four times as much energy.', e: 'True. E = ½kx², so doubling x multiplies E by 2² = 4.', h: 'Look at the x².' },
    uz: { p: 'Prujina uzayishini (elastiklik chegarasi ichida) ikki baravar oshirish toʻrt baravar koʻp energiya toʻplaydi.', e: 'Toʻgʻri. E = ½kx², shuning uchun x ni ikki baravar oshirish E ni 2² = 4 ga koʻpaytiradi.', h: 'x² ga qarang.' },
  },
  {
    t: 'num', a: 10, u: 'J', d: 2,
    en: { p: 'A catapult’s elastic has an effective spring constant of 500 N/m and is pulled back 0.20 m. How much energy does it store?', s: ['E = ½ k x²', '= ½ × 500 × 0.20²', '= 10 J'], e: 'All of this could become kinetic energy of the stone if there were no losses.', h: 'E = ½ k x².' },
    uz: { p: 'Rogatka rezinasining samarali bikrligi 500 N/m va u 0.20 m orqaga tortilgan. U qancha energiya toʻplaydi?', s: ['E = ½ k x²', '= ½ × 500 × 0.20²', '= 10 J'], e: 'Yoʻqotishlar boʻlmasa, bularning hammasi toshning kinetik energiyasiga aylanishi mumkin edi.', h: 'E = ½ k x².' },
  },
  {
    t: 'num', a: 20, u: 'm/s', d: 3,
    en: { p: 'That catapult’s 10 J is all transferred to a 0.050 kg stone. How fast does the stone leave?', s: ['½ m v² = 10', 'v² = 2 × 10 / 0.050 = 400', 'v = 20 m/s'], e: 'Elastic energy becomes kinetic energy. Real catapults lose some to heat and to the moving elastic.', h: 'Set the stored energy equal to ½ m v².' },
    uz: { p: 'Oʻsha rogatkaning 10 J energiyasi butunlay 0.050 kg toshga uzatiladi. Tosh qanday tezlikda uchib chiqadi?', s: ['½ m v² = 10', 'v² = 2 × 10 / 0.050 = 400', 'v = 20 m/s'], e: 'Elastik energiya kinetik energiyaga aylanadi. Haqiqiy rogatkalar uning bir qismini issiqlikka va harakatlanayotgan rezinaga yoʻqotadi.', h: 'Toʻplangan energiyani ½ m v² ga tenglang.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A spring has k = 100 N/m. Match each extension with the energy stored.', pairs: [['0.10 m', '0.5 J'], ['0.20 m', '2 J'], ['0.30 m', '4.5 J'], ['0.40 m', '8 J']], e: 'E = 50x²: each doubling of x quadruples the energy.', h: 'E = ½ × 100 × x².' },
    uz: { p: 'Prujinaning k = 100 N/m. Har bir uzayishni toʻplangan energiya bilan moslang.', pairs: [['0.10 m', '0.5 J'], ['0.20 m', '2 J'], ['0.30 m', '4.5 J'], ['0.40 m', '8 J']], e: 'E = 50x²: x ning har bir ikki baravar oshishi energiyani toʻrt baravar oshiradi.', h: 'E = ½ × 100 × x².' },
  },
  {
    t: 'num', a: 0.05, u: 'J', d: 2,
    en: { p: 'A steel wire stretches 1.0 mm when the load on it rises steadily from 0 to 100 N. How much elastic energy is stored?', s: ['E = ½ F ΔL', '= ½ × 100 × 1.0 × 10⁻³', '= 0.05 J'], e: 'Stiff steel stores little energy for its load, because its extension is so small.', h: 'E = ½ F x with x in metres.' },
    uz: { p: 'Poʻlat sim undagi yuk 0 dan 100 N gacha bir tekis ortganda 1.0 mm ga choʻziladi. Qancha elastik energiya toʻplanadi?', s: ['E = ½ F ΔL', '= ½ × 100 × 1.0 × 10⁻³', '= 0.05 J'], e: 'Qattiq poʻlat oʻz yukiga nisbatan oz energiya toʻplaydi, chunki uning uzayishi juda kichik.', h: 'E = ½ F x, x metrlarda.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the stored energy ½Fx rather than Fx?', o: ['The force grows from zero to F as the spring stretches, so the average force is F/2', 'Half the energy is lost as heat', 'Springs only store half their energy', 'The formula Fx is for compression only'], e: 'Work = average force × distance = (0 + F)/2 × x = ½Fx.', h: 'What is the force at the start of the stretch?' },
    uz: { p: 'Nima uchun toʻplangan energiya Fx emas, ½Fx?', o: ['Prujina choʻzilgan sari kuch noldan F gacha ortadi, shuning uchun oʻrtacha kuch F/2', 'Energiyaning yarmi issiqlikka yoʻqoladi', 'Prujinalar energiyasining faqat yarmini toʻplaydi', 'Fx formulasi faqat siqilish uchun'], e: 'Ish = oʻrtacha kuch × masofa = (0 + F)/2 × x = ½Fx.', h: 'Choʻzilish boshida kuch qancha?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'A toy car is launched by a compressed spring. Put the energy story in order.', items: ['Work is done compressing the spring', 'Energy is stored as elastic potential energy', 'The spring is released and pushes the car', 'Elastic energy becomes kinetic energy of the car', 'Friction gradually turns it into heat as the car slows'], e: 'Energy is never lost, only transferred: work → elastic → kinetic → thermal.', h: 'Follow the energy from your hand to the warm floor.' },
    uz: { p: 'Oʻyinchoq mashina siqilgan prujina bilan uchiriladi. Energiya hikoyasini tartiblang.', items: ['Prujinani siqishda ish bajariladi', 'Energiya elastik potensial energiya sifatida toʻplanadi', 'Prujina qoʻyib yuboriladi va mashinani itaradi', 'Elastik energiya mashinaning kinetik energiyasiga aylanadi', 'Mashina sekinlashar ekan, ishqalanish uni asta-sekin issiqlikka aylantiradi'], e: 'Energiya hech qachon yoʻqolmaydi, faqat uzatiladi: ish → elastik → kinetik → issiqlik.', h: 'Energiyani qoʻlingizdan iliq polgacha kuzating.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the energy stored in a spring (k = 400 N/m) stretched by 5.0 cm. Which line is wrong?', lines: ['x = 5.0 cm = 0.050 m', 'E = ½ k x²', 'E = ½ × 400 × 0.050 = 10 J', 'Check: the force at full stretch is 400 × 0.050 = 20 N'], e: 'The extension must be squared: E = ½ × 400 × 0.050² = 0.5 J. Line 4 confirms: ½ × 20 × 0.050 = 0.5 J.', h: 'Was x squared?' },
    uz: { p: 'Oʻquvchi 5.0 sm ga choʻzilgan prujinada (k = 400 N/m) toʻplangan energiyani topadi. Qaysi qator notoʻgʻri?', lines: ['x = 5.0 sm = 0.050 m', 'E = ½ k x²', 'E = ½ × 400 × 0.050 = 10 J', 'Tekshiruv: toʻliq choʻzilishdagi kuch 400 × 0.050 = 20 N'], e: 'Uzayishni kvadratga oshirish kerak: E = ½ × 400 × 0.050² = 0.5 J. 4-qator tasdiqlaydi: ½ × 20 × 0.050 = 0.5 J.', h: 'x kvadratga oshirildimi?' },
  },
  {
    t: 'num', a: 0.5, u: 'J', d: 2,
    en: { p: 'A spring with k = 400 N/m is stretched by 5.0 cm. How much energy does it store?', s: ['E = ½ k x²', '= ½ × 400 × 0.050²', '= 0.5 J'], e: 'Remember to convert centimetres to metres before squaring.', h: 'E = ½ k x².' },
    uz: { p: 'k = 400 N/m boʻlgan prujina 5.0 sm ga choʻzilgan. U qancha energiya toʻplaydi?', s: ['E = ½ k x²', '= ½ × 400 × 0.050²', '= 0.5 J'], e: 'Kvadratga oshirishdan oldin santimetrni metrga aylantirishni unutmang.', h: 'E = ½ k x².' },
  },
  {
    t: 'fill', a: 9, d: 2,
    en: { p: 'Complete the sentence.', sen: 'Tripling the extension of a spring (within its elastic limit) multiplies the stored energy by ___.', e: 'E ∝ x², so 3² = 9 times as much energy.', h: 'Square the factor.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Prujina uzayishini (elastiklik chegarasi ichida) uch baravar oshirish toʻplangan energiyani ___ ga koʻpaytiradi.', e: 'E ∝ x², demak 3² = 9 baravar koʻp energiya.', h: 'Koʻpaytuvchini kvadratga oshiring.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'When a spring is stretched beyond its elastic limit, all the work done on it is stored and can be got back.', e: 'False. Beyond the elastic limit, some work goes into permanent plastic deformation and is turned into heat; only the elastic part is recovered.', h: 'What happens in plastic deformation?' },
    uz: { p: 'Prujina elastiklik chegarasidan ortiq choʻzilganda unga bajarilgan butun ish toʻplanadi va qaytarib olinishi mumkin.', e: 'Notoʻgʻri. Elastiklik chegarasidan keyin ishning bir qismi doimiy plastik deformatsiyaga ketadi va issiqlikka aylanadi; faqat elastik qismi tiklanadi.', h: 'Plastik deformatsiyada nima boʻladi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An archer draws a bow. Which change would store the most extra energy?', o: ['Drawing the string twice as far back (if the bow stays elastic)', 'Using a bow with half the stiffness', 'Using a lighter arrow', 'Holding the bow higher'], e: 'Energy ∝ x², so doubling the draw quadruples the energy; halving k would halve it.', h: 'E = ½ k x².' },
    uz: { p: 'Kamonchi kamonni tortadi. Qaysi oʻzgarish eng koʻp qoʻshimcha energiya toʻplaydi?', o: ['Ipni ikki baravar orqaga tortish (kamon elastik qolsa)', 'Ikki baravar kam qattiq kamondan foydalanish', 'Yengilroq oʻqdan foydalanish', 'Kamonni balandroq ushlash'], e: 'Energiya ∝ x², shuning uchun tortishni ikki baravar oshirish energiyani toʻrt baravar oshiradi; k ni ikki baravar kamaytirish esa uni ikki baravar kamaytirardi.', h: 'E = ½ k x².' },
  },
  {
    t: 'num', a: 0.3, u: 'm', d: 3,
    en: { p: 'A trampoline acts like a spring with k = 5000 N/m. How far must it be stretched to store 225 J?', s: ['225 = ½ × 5000 × x²', 'x² = 225 / 2500 = 0.09', 'x = 0.3 m'], e: 'The trampoline sags 30 cm to store the energy of a good bounce.', h: 'Rearrange E = ½ k x² for x.' },
    uz: { p: 'Batut k = 5000 N/m boʻlgan prujina kabi ishlaydi. 225 J toʻplash uchun u qanchaga choʻzilishi kerak?', s: ['225 = ½ × 5000 × x²', 'x² = 225 / 2500 = 0.09', 'x = 0.3 m'], e: 'Yaxshi sakrash energiyasini toʻplash uchun batut 30 sm salqiydi.', h: 'E = ½ k x² dan x ni ifodalang.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A rubber band is stretched and released many times, and it gets warm. What does this show?', o: ['Not all the energy put in is returned: some is turned into heat in each cycle', 'Rubber creates energy', 'The band is gaining mass', 'Elastic energy cannot exist'], e: 'Rubber’s unloading curve lies below its loading curve; the area between them is energy turned into heat each cycle (hysteresis).', h: 'Where does the warmth come from?' },
    uz: { p: 'Rezina halqa koʻp marta choʻzilib, qoʻyib yuboriladi va u isiydi. Bu nimani koʻrsatadi?', o: ['Berilgan energiyaning hammasi qaytarilmaydi: har siklda uning bir qismi issiqlikka aylanadi', 'Rezina energiya yaratadi', 'Halqa massa olmoqda', 'Elastik energiya mavjud boʻla olmaydi'], e: 'Rezinaning yuksizlanish egri chizigʻi yuklash egri chizigʻidan pastda; ular orasidagi yuza har siklda issiqlikka aylangan energiya (gisterezis).', h: 'Iliqlik qayerdan keladi?' },
  },
  {
    t: 'num', a: 2, u: 'J', d: 2,
    en: { p: 'A spring stores 0.5 J when stretched by 5.0 cm. How much does it store when stretched by 10 cm (still elastic)?', s: ['E ∝ x²; the extension doubles', 'E = 0.5 × 2²', 'E = 2 J'], e: 'Twice the stretch, four times the energy.', h: 'Scale by the square of the extension ratio.' },
    uz: { p: 'Prujina 5.0 sm choʻzilganda 0.5 J toʻplaydi. U 10 sm choʻzilganda (hali elastik) qancha toʻplaydi?', s: ['E ∝ x²; uzayish ikki baravar ortadi', 'E = 0.5 × 2²', 'E = 2 J'], e: 'Ikki baravar choʻzilish — toʻrt baravar energiya.', h: 'Uzayishlar nisbatining kvadratiga koʻpaytiring.' },
  },
  {
    t: 'num', a: 0.5, u: 'J', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: from your force–extension graph, a spring’s gradient (spring constant) is 25 N/m. You stretch it by 0.20 m. How much energy does it store?', s: ['E = ½ k x²', '= ½ × 25 × 0.20²', '= 0.5 J'], e: 'You can check this by measuring the area under your graph up to 0.20 m: a triangle of base 0.20 m and height 5.0 N, also 0.5 J.', h: 'E = ½ k x², or the area under the graph.' },
    uz: { p: 'Amaliy: kuch–uzayish grafigingizdan prujina qiyaligi (bikrligi) 25 N/m. Uni 0.20 m ga choʻzasiz. U qancha energiya toʻplaydi?', s: ['E = ½ k x²', '= ½ × 25 × 0.20²', '= 0.5 J'], e: 'Buni grafigingiz ostidagi 0.20 m gacha boʻlgan yuzani oʻlchab tekshirish mumkin: asosi 0.20 m va balandligi 5.0 N uchburchak, u ham 0.5 J.', h: 'E = ½ k x² yoki grafik ostidagi yuza.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you launch a 0.10 kg trolley with a spring storing 0.5 J and measure its speed as 2.8 m/s. The predicted speed is √(2 × 0.5 / 0.10) = 3.2 m/s. What explains the difference?', o: ['Some energy was lost to friction and heat, and some stayed in the moving spring', 'The spring created extra energy', 'The trolley got heavier', 'The prediction must be wrong'], e: 'The measured kinetic energy is ½ × 0.10 × 2.8² ≈ 0.39 J, about 78% of the 0.5 J stored. The rest went into friction, sound and the spring’s own motion.', h: 'Compare the kinetic energy with the stored energy.' },
    uz: { p: 'Amaliy: 0.10 kg aravachani 0.5 J toʻplagan prujina bilan uchirasiz va uning tezligini 2.8 m/s deb oʻlchaysiz. Kutilgan tezlik √(2 × 0.5 / 0.10) = 3.2 m/s. Farqni nima tushuntiradi?', o: ['Energiyaning bir qismi ishqalanish va issiqlikka yoʻqoldi, bir qismi harakatlanayotgan prujinada qoldi', 'Prujina qoʻshimcha energiya yaratdi', 'Aravacha ogʻirlashdi', 'Bashorat notoʻgʻri boʻlsa kerak'], e: 'Oʻlchangan kinetik energiya ½ × 0.10 × 2.8² ≈ 0.39 J, toʻplangan 0.5 J ning taxminan 78% i. Qolgani ishqalanish, tovush va prujinaning oʻz harakatiga ketdi.', h: 'Kinetik energiyani toʻplangan energiya bilan solishtiring.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A compressed spring stores elastic energy just like a stretched one.', e: 'True. Squashing a spring also takes work, which is stored and released when it springs back.', h: 'Think of a jack-in-the-box.' },
    uz: { p: 'Siqilgan prujina xuddi choʻzilgani kabi elastik energiya toʻplaydi.', e: 'Toʻgʻri. Prujinani siqish ham ish talab qiladi, u toʻplanadi va prujina qaytib tiklanganda ajraladi.', h: 'Qutidan sakrab chiqadigan oʻyinchoqni oʻylang.' },
  },
  {
    t: 'num', a: 4.5, u: 'J', d: 2,
    en: { p: 'A pogo stick spring with k = 10 000 N/m is compressed by 3.0 cm. How much energy does it store?', s: ['E = ½ k x²', '= ½ × 10 000 × 0.030²', '= 4.5 J'], e: 'A very stiff spring stores useful energy even with a small compression.', h: 'Convert 3.0 cm to metres.' },
    uz: { p: 'k = 10 000 N/m boʻlgan pogo-tayoq prujinasi 3.0 sm ga siqilgan. U qancha energiya toʻplaydi?', s: ['E = ½ k x²', '= ½ × 10 000 × 0.030²', '= 4.5 J'], e: 'Juda qattiq prujina kichik siqilishda ham foydali energiya toʻplaydi.', h: '3.0 sm ni metrga aylantiring.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these stores elastic potential energy?', o: ['A drawn bow', 'A ball rolling on a flat floor', 'A hot cup of tea', 'A lit torch'], e: 'The bent bow limbs store elastic energy, which goes into the arrow when released.', h: 'Something stretched or bent.' },
    uz: { p: 'Quyidagilardan qaysi biri elastik potensial energiya toʻplaydi?', o: ['Tortilgan kamon', 'Tekis polda dumalayotgan shar', 'Issiq choy piyolasi', 'Yoqilgan chiroq'], e: 'Egilgan kamon yelkalari elastik energiya toʻplaydi, u qoʻyib yuborilganda oʻqqa oʻtadi.', h: 'Choʻzilgan yoki egilgan narsa.' },
  },
  {
    t: 'num', a: 0.25, u: 'J', d: 1,
    en: { p: 'A force rising steadily to 10 N stretches an elastic band by 5.0 cm. How much energy is stored?', s: ['E = ½ F x', '= ½ × 10 × 0.050', '= 0.25 J'], e: 'Half the final force times the extension: the area of the triangle under the force–extension line.', h: 'E = ½ F x with x in metres.' },
    uz: { p: '10 N gacha bir tekis ortgan kuch rezina halqani 5.0 sm ga choʻzadi. Qancha energiya toʻplanadi?', s: ['E = ½ F x', '= ½ × 10 × 0.050', '= 0.25 J'], e: 'Oxirgi kuchning yarmi koʻpaytirilgan uzayish: kuch–uzayish chizigʻi ostidagi uchburchak yuzasi.', h: 'E = ½ F x, x metrlarda.' },
  },
]);

export const sElasticEnergy: Lesson = {
  id: 's-elastic-energy',
  title: 'Elastic Potential Energy',
  tagline: 'Stretch it, and energy waits to be released',
  level: 2,
  hook: 'An archer pulls a bowstring back half a metre and holds it. Nothing moves — yet the arrow is about to fly at 60 m/s. Where is that energy hiding?',
  teaser: 'Next time: springs joined end to end and side by side.',
  concepts: [
    { heading: 'Energy stored by stretching', body: 'Work done to stretch or squash an elastic object is stored as **elastic potential energy**. Release it, and the energy can become kinetic energy — in an arrow, a catapult stone or a bouncing trampolinist.' },
    { heading: 'The area under the graph', body: 'The work done is the **area under the force–extension graph**. For a spring obeying Hooke’s law, the graph is a straight line through the origin, so the area is a triangle: **E = ½ F x**.' },
    { heading: 'Using the spring constant', body: 'Since F = kx, the energy is **E = ½ k x²**. The square matters: **doubling the extension stores four times the energy**; tripling it stores nine times.' },
    { heading: 'Limits and losses', body: 'The formula holds only within the **elastic limit**. Beyond it, some work goes into permanent plastic deformation and heat. Even rubber returns less energy than was put in — it warms up when stretched repeatedly.' },
  ],
  formulas: [
    {
      name: 'Elastic potential energy',
      expr: 'E = ½ k x²',
      vars: [
        { sym: 'E', meaning: 'elastic potential energy stored', unit: 'J' },
        { sym: 'k', meaning: 'spring constant', unit: 'N/m' },
        { sym: 'x', meaning: 'extension or compression', unit: 'm' },
      ],
      note: 'Equivalent to E = ½ F x. Valid up to the limit of proportionality.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Add load to the spring and watch the extension. The energy stored is the triangle under the force–extension line.' },
  worked: {
    title: 'A catapult',
    steps: ['The elastic acts like a spring with k = 500 N/m, pulled back 0.20 m', 'E = ½ × 500 × 0.20² = 10 J', 'All transferred to a 0.050 kg stone: ½ × 0.050 × v² = 10', 'v² = 400, so v = 20 m/s (less in practice, because of losses)'],
  },
  objectives: ['Explain that work done in stretching is stored as elastic potential energy', 'Calculate stored energy from E = ½ F x and E = ½ k x²', 'Use energy conservation to find launch speeds, and explain losses'],
  realWorld: 'Running shoes, pole-vault poles and the tendons in a kangaroo’s legs all store elastic energy on landing and return much of it on the next stride.',
  questions: energyQs.questions,
  review: ['Elastic energy = area under the force–extension graph.', 'E = ½ F x = ½ k x².', 'Double the extension, four times the energy.', 'Only within the elastic limit; losses turn some energy into heat.'],
};

export const sElasticEnergyUz: LessonPack = {
  c: [
    ['Choʻzish orqali toʻplangan energiya', 'Elastik jismni choʻzish yoki siqish uchun bajarilgan ish **elastik potensial energiya** sifatida toʻplanadi. Uni qoʻyib yuboring — energiya kinetik energiyaga aylanishi mumkin: oʻqda, rogatka toshida yoki sakrayotgan batutchida.'],
    ['Grafik ostidagi yuza', 'Bajarilgan ish — **kuch–uzayish grafigi ostidagi yuza**. Guk qonuniga boʻysunuvchi prujina uchun grafik koordinata boshidan oʻtuvchi toʻgʻri chiziq, shuning uchun yuza uchburchak: **E = ½ F x**.'],
    ['Bikrlikdan foydalanish', 'F = kx boʻlgani uchun energiya **E = ½ k x²**. Kvadrat muhim: **uzayishni ikki baravar oshirish toʻrt baravar energiya toʻplaydi**; uch baravar — toʻqqiz baravar.'],
    ['Chegaralar va yoʻqotishlar', 'Formula faqat **elastiklik chegarasi** ichida oʻrinli. Undan keyin ishning bir qismi doimiy plastik deformatsiya va issiqlikka ketadi. Hatto rezina ham berilgan energiyadan kamroq qaytaradi — qayta-qayta choʻzilganda u isiydi.'],
  ],
  f: [{ n: 'Elastik potensial energiya', v: ['toʻplangan elastik potensial energiya', 'prujina bikrligi', 'uzayish yoki siqilish'], note: 'E = ½ F x ga teng. Proporsionallik chegarasigacha oʻrinli.' }],
  cap: 'Prujinaga yuk qoʻshing va uzayishni kuzating. Toʻplangan energiya — kuch–uzayish chizigʻi ostidagi uchburchak.',
  w: { t: 'Rogatka', s: ['Rezina k = 500 N/m boʻlgan prujina kabi ishlaydi, 0.20 m orqaga tortilgan', 'E = ½ × 500 × 0.20² = 10 J', 'Hammasi 0.050 kg toshga uzatiladi: ½ × 0.050 × v² = 10', 'v² = 400, demak v = 20 m/s (amalda yoʻqotishlar tufayli kamroq)'] },
  obj: ['Choʻzishda bajarilgan ish elastik potensial energiya sifatida toʻplanishini tushuntirish', 'Toʻplangan energiyani E = ½ F x va E = ½ k x² dan hisoblash', 'Uchish tezliklarini topish uchun energiya saqlanishidan foydalanish va yoʻqotishlarni tushuntirish'],
  rw: 'Yugurish krossovkalari, langarcha sakrash xodalari va kenguru oyoqlaridagi paylar qoʻnishda elastik energiya toʻplaydi va uning katta qismini keyingi qadamda qaytaradi.',
  r: ['Elastik energiya = kuch–uzayish grafigi ostidagi yuza.', 'E = ½ F x = ½ k x².', 'Ikki baravar uzayish — toʻrt baravar energiya.', 'Faqat elastiklik chegarasi ichida; yoʻqotishlar energiyaning bir qismini issiqlikka aylantiradi.'],
  hk: 'Kamonchi kamon ipini yarim metr orqaga tortib ushlab turadi. Hech narsa qimirlamaydi — lekin oʻq 60 m/s tezlikda uchishga tayyor. Bu energiya qayerda yashiringan?',
  tz: 'Keyingi safar: ketma-ket va yonma-yon ulangan prujinalar.',
  q: energyQs.uz,
};

export const NEW_STATICS_11 = [
  { unitId: 'statics-u6', lesson: sStressStrainGraph, uz: sStressStrainGraphUz, title: 'Kuchlanish–deformatsiya grafigi', tagline: 'Birinchi choʻzilishdan oxirgi uzilishgacha', prediction: { en: 'You pull a copper wire and a glass rod until they break. Which one stretches more first — and why?', uz: 'Mis sim va shisha sterjenni uzilguncha tortasiz. Qaysi biri avval koʻproq choʻziladi — va nima uchun?' } },
  { unitId: 'statics-u6', lesson: sElasticPlastic, uz: sElasticPlasticUz, title: 'Elastik va plastik deformatsiya', tagline: 'Qaytib tiklanadimi yoki egilgan qoladimi?', prediction: { en: 'You bend a paper clip a little, then a lot. Why does it spring back the first time but not the second?', uz: 'Qisqichni avval biroz, soʻng koʻp egasiz. Nima uchun birinchi safar u qaytib tiklanadi, ikkinchisida esa yoʻq?' } },
  { unitId: 'statics-u6', lesson: sElasticEnergy, uz: sElasticEnergyUz, title: 'Elastik potensial energiya', tagline: 'Choʻzing — energiya ajralishni kutadi', prediction: { en: 'If you pull a catapult back twice as far, does it store twice as much energy — or more?', uz: 'Rogatkani ikki baravar uzoqroq tortsangiz, u ikki baravar koʻp energiya toʻplaydimi — yoki undan ham koʻp?' } },
];
