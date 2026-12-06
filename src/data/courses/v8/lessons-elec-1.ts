import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 1 (unit “Electric Charge”): uses of static, dangers of static, the electroscope. */

// ─────────────────────────────── Uses of Static Electricity ───────────────────────────────

const useQs = bank('e-static-uses', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How does an electrostatic paint sprayer save paint?', o: ['The paint droplets are charged and the object is earthed, so the droplets are attracted onto it — even round the back', 'The paint is heated so it dries faster', 'The paint is sprayed at higher speed', 'Charged paint is thinner'], e: 'Charged droplets repel each other into a fine even mist and are pulled onto the object, so little paint is wasted.', h: 'Opposite charges attract.' },
    uz: { p: 'Elektrostatik boʻyoq purkagich boʻyoqni qanday tejaydi?', o: ['Boʻyoq tomchilari zaryadlanadi, obyekt esa yerga ulanadi, shuning uchun tomchilar unga tortiladi — hatto orqa tomoniga ham', 'Boʻyoq tezroq qurishi uchun isitiladi', 'Boʻyoq kattaroq tezlikda purkaladi', 'Zaryadlangan boʻyoq suyuqroq'], e: 'Zaryadlangan tomchilar bir-birini itarib, mayda bir tekis tumanga aylanadi va obyektga tortiladi, shuning uchun kam boʻyoq isrof boʻladi.', h: 'Qarama-qarshi zaryadlar tortishadi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does the spray of charged paint droplets spread out into an even cloud?', o: ['All the droplets have the same sign of charge, so they repel each other', 'The air pushes them apart', 'They are attracted to each other', 'Gravity spreads them out'], e: 'Like charges repel, so the droplets keep apart and coat the surface evenly instead of clumping.', h: 'Like charges.' },
    uz: { p: 'Nima uchun zaryadlangan boʻyoq tomchilari bir tekis bulutga yoyiladi?', o: ['Barcha tomchilarning zaryad ishorasi bir xil, shuning uchun ular bir-birini itaradi', 'Havo ularni ajratadi', 'Ular bir-biriga tortiladi', 'Ogʻirlik kuchi ularni yoyadi'], e: 'Bir xil zaryadlar itarishadi, shuning uchun tomchilar bir-biridan uzoqlashadi va toʻplanib qolmasdan sirtni bir tekis qoplaydi.', h: 'Bir xil zaryadlar.' },
  },
  // 3
  {
    t: 'num', a: 1e-7, u: 'N', d: 2,
    en: { p: 'A paint droplet carries a charge of 2.0 × 10⁻¹² C in an electric field of 5.0 × 10⁴ N/C. What force acts on it?', s: ['F = q E', '= 2.0 × 10⁻¹² × 5.0 × 10⁴', '= 1.0 × 10⁻⁷ N'], e: 'A tiny force, but the droplet’s mass is tiny too, so it is pulled firmly towards the object.', h: 'F = q E.' },
    uz: { p: 'Boʻyoq tomchisi 5.0 × 10⁴ N/C elektr maydonda 2.0 × 10⁻¹² C zaryadga ega. Unga qanday kuch taʼsir qiladi?', s: ['F = q E', '= 2.0 × 10⁻¹² × 5.0 × 10⁴', '= 1.0 × 10⁻⁷ N'], e: 'Juda kichik kuch, lekin tomchining massasi ham juda kichik, shuning uchun u obyektga qattiq tortiladi.', h: 'F = q E.' },
  },
  // 4
  {
    t: 'num', a: 100, u: 'm/s²', d: 2,
    en: { p: 'That droplet (force 1.0 × 10⁻⁷ N) has a mass of 1.0 × 10⁻⁹ kg. What is its acceleration?', s: ['a = F / m', '= 1.0 × 10⁻⁷ / 1.0 × 10⁻⁹', '= 100 m/s²'], e: 'About ten times the acceleration due to gravity — the electric force easily outweighs the droplet’s weight.', h: 'a = F / m.' },
    uz: { p: 'Oʻsha tomchi (kuch 1.0 × 10⁻⁷ N) massasi 1.0 × 10⁻⁹ kg. Uning tezlanishi qancha?', s: ['a = F / m', '= 1.0 × 10⁻⁷ / 1.0 × 10⁻⁹', '= 100 m/s²'], e: 'Erkin tushish tezlanishidan taxminan oʻn baravar katta — elektr kuch tomchi ogʻirligidan osongina ustun keladi.', h: 'a = F / m.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does an electrostatic precipitator in a power-station chimney do?', o: ['It charges smoke particles and collects them on oppositely charged plates, cleaning the waste gases', 'It burns the smoke', 'It cools the smoke into water', 'It makes the smoke rise faster'], e: 'Wires give the ash particles a charge; earthed or oppositely charged plates attract them. The plates are knocked so the ash falls into a hopper.', h: 'Charge, attract, collect.' },
    uz: { p: 'Elektr stansiyasi moʻrisidagi elektrostatik choʻktirgich nima qiladi?', o: ['U tutun zarralarini zaryadlab, ularni qarama-qarshi zaryadlangan plastinkalarda yigʻadi va chiqindi gazlarni tozalaydi', 'U tutunni yoqib yuboradi', 'U tutunni sovutib suvga aylantiradi', 'U tutunni tezroq koʻtaradi'], e: 'Simlar kul zarralariga zaryad beradi; yerga ulangan yoki qarama-qarshi zaryadlangan plastinkalar ularni tortadi. Plastinkalar urib turiladi va kul bunkerga tushadi.', h: 'Zaryadlash, tortish, yigʻish.' },
  },
  // 6
  {
    t: 'num', a: 200000, u: 'V/m', d: 2,
    en: { p: 'In a precipitator, a voltage of 50 kV is applied between a wire and a plate 0.25 m away. Treating the field as uniform, what is its strength?', s: ['E = V / d', '= 50 000 / 0.25', '= 2.0 × 10⁵ V/m'], e: 'Strong fields are needed both to charge the particles and to pull them sideways out of the moving gas.', h: 'E = V / d.' },
    uz: { p: 'Choʻktirgichda sim va undan 0.25 m uzoqlikdagi plastinka orasiga 50 kV kuchlanish beriladi. Maydonni bir jinsli deb hisoblab, uning kuchlanganligi qancha?', s: ['E = V / d', '= 50 000 / 0.25', '= 2.0 × 10⁵ V/m'], e: 'Kuchli maydonlar zarralarni zaryadlash uchun ham, ularni harakatlanayotgan gazdan yonga tortish uchun ham kerak.', h: 'E = V / d.' },
  },
  // 7
  {
    t: 'num', a: 6.4e-10, u: 'N', d: 2,
    en: { p: 'An ash particle carries 3.2 × 10⁻¹⁵ C in a field of 2.0 × 10⁵ N/C. What force pulls it towards the plate?', s: ['F = q E', '= 3.2 × 10⁻¹⁵ × 2.0 × 10⁵', '= 6.4 × 10⁻¹⁰ N'], e: 'For a particle of dust this is enough to drift it sideways onto the plate within the chimney.', h: 'F = q E.' },
    uz: { p: 'Kul zarrasi 2.0 × 10⁵ N/C maydonda 3.2 × 10⁻¹⁵ C zaryadga ega. Uni plastinkaga qanday kuch tortadi?', s: ['F = q E', '= 3.2 × 10⁻¹⁵ × 2.0 × 10⁵', '= 6.4 × 10⁻¹⁰ N'], e: 'Chang zarrasi uchun bu uni moʻri ichida yonga, plastinkaga siljitish uchun yetarli.', h: 'F = q E.' },
  },
  // 8
  {
    t: 'num', a: 10000, u: '', d: 2,
    en: { p: 'A particle gains a charge of −1.6 × 10⁻¹⁵ C. How many extra electrons does it carry? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 1.6 × 10⁻¹⁵ / 1.6 × 10⁻¹⁹', '= 10 000'], e: 'Charge always comes in whole numbers of electron charges.', h: 'n = Q / e.' },
    uz: { p: 'Zarra −1.6 × 10⁻¹⁵ C zaryad oladi. U nechta ortiqcha elektron tashiydi? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 1.6 × 10⁻¹⁵ / 1.6 × 10⁻¹⁹', '= 10 000'], e: 'Zaryad har doim elektron zaryadining butun sonlari bilan keladi.', h: 'n = Q / e.' },
  },
  // 9
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps of a laser printer or photocopier in order.', items: ['A drum is given a uniform charge', 'Light (or a laser) shines on the drum where the page is white, removing charge there', 'Oppositely charged toner powder sticks only to the charged areas', 'The toner is transferred onto paper', 'Heat melts the toner onto the paper'], e: 'The pattern of charge on the drum is an electrostatic copy of the image; toner makes it visible.', h: 'Charge, expose, tone, transfer, fuse.' },
    uz: { p: 'Lazer printer yoki nusxa koʻchirish mashinasi bosqichlarini tartiblang.', items: ['Barabanga bir tekis zaryad beriladi', 'Yorugʻlik (yoki lazer) barabanning sahifa oq boʻlgan joylariga tushib, u yerdagi zaryadni olib tashlaydi', 'Qarama-qarshi zaryadlangan toner kukuni faqat zaryadlangan joylarga yopishadi', 'Toner qogʻozga koʻchiriladi', 'Issiqlik tonerni qogʻozga eritib yopishtiradi'], e: 'Barabandagi zaryad naqshi tasvirning elektrostatik nusxasi; toner uni koʻrinadigan qiladi.', h: 'Zaryadlash, yoritish, tonerlash, koʻchirish, eritish.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each device with how it uses static charge.', pairs: [['Paint sprayer', 'charged droplets attracted to an earthed object'], ['Precipitator', 'charged smoke particles collected on plates'], ['Photocopier', 'toner sticks to a charged image on a drum'], ['Crop sprayer', 'charged droplets wrap round leaves, coating their undersides']], e: 'All rely on the same idea: give particles a charge, then let electric forces steer them.', h: 'Charge the particles, then steer them.' },
    uz: { p: 'Har bir qurilmani u statik zaryaddan qanday foydalanishi bilan moslang.', pairs: [['Boʻyoq purkagich', 'zaryadlangan tomchilar yerga ulangan obyektga tortiladi'], ['Choʻktirgich', 'zaryadlangan tutun zarralari plastinkalarda yigʻiladi'], ['Nusxa koʻchirish mashinasi', 'toner barabandagi zaryadlangan tasvirga yopishadi'], ['Ekin purkagich', 'zaryadlangan tomchilar barglarni oʻrab, ularning ostini qoplaydi']], e: 'Ularning hammasi bir xil gʻoyaga tayanadi: zarralarga zaryad berish, soʻng elektr kuchlar ularni yoʻnaltirishiga imkon berish.', h: 'Zarralarni zaryadlash, soʻng yoʻnaltirish.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains an electrostatic paint sprayer. Which line is wrong?', lines: ['The nozzle gives the paint droplets a positive charge', 'The droplets repel each other and form a fine spray', 'The car body is given the same positive charge so the paint sticks', 'Paint even reaches the parts of the car facing away from the nozzle'], e: 'The car body is EARTHED (or given the opposite charge). A positively charged body would repel the positive droplets.', h: 'Do like charges attract?' },
    uz: { p: 'Oʻquvchi elektrostatik boʻyoq purkagichni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Uchlik boʻyoq tomchilariga musbat zaryad beradi', 'Tomchilar bir-birini itarib, mayda purkama hosil qiladi', 'Boʻyoq yopishishi uchun mashina kuzoviga ham xuddi shunday musbat zaryad beriladi', 'Boʻyoq hatto mashinaning uchlikdan teskari tomonga qaragan qismlariga ham yetadi'], e: 'Mashina kuzovi YERGA ULANADI (yoki qarama-qarshi zaryad beriladi). Musbat zaryadlangan kuzov musbat tomchilarni itarardi.', h: 'Bir xil zaryadlar tortishadimi?' },
  },
  // 12
  {
    t: 'fill', a: 40, u: 'kV/m', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A voltage of 20 kV between plates 0.50 m apart gives a field of ___ kV/m.', e: 'E = V / d = 20 / 0.50 = 40 kV/m.', h: 'E = V / d.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir-biridan 0.50 m uzoqlikdagi plastinkalar orasidagi 20 kV kuchlanish ___ kV/m maydon beradi.', e: 'E = V / d = 20 / 0.50 = 40 kV/m.', h: 'E = V / d.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does charged crop spray coat the undersides of leaves as well as the tops?', o: ['The plants are effectively earthed, so the charged droplets are attracted and curve round onto all surfaces', 'The wind blows the spray upwards', 'The droplets bounce off the ground', 'The leaves turn over'], e: 'Electric field lines curve round to the back of the leaf, and the droplets follow them, wasting less pesticide.', h: 'Droplets follow the field lines.' },
    uz: { p: 'Nima uchun zaryadlangan ekin purkamasi barglarning ustini ham, ostini ham qoplaydi?', o: ['Oʻsimliklar amalda yerga ulangan, shuning uchun zaryadlangan tomchilar tortiladi va egilib barcha sirtlarga tushadi', 'Shamol purkamani yuqoriga puflaydi', 'Tomchilar yerdan qaytadi', 'Barglar agʻdariladi'], e: 'Elektr maydon chiziqlari bargning orqa tomoniga egiladi, tomchilar esa ularga ergashib, kamroq pestitsid isrof boʻladi.', h: 'Tomchilar maydon chiziqlariga ergashadi.' },
  },
  // 14
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An inkjet printer can steer tiny ink drops by charging them and passing them between deflecting plates.', e: 'True. The more charge a drop has, the more it is deflected, so each drop can be aimed at a chosen spot.', h: 'Charged drops in a field.' },
    uz: { p: 'Siyohli printer kichik siyoh tomchilarini zaryadlab, ularni ogʻdiruvchi plastinkalar orasidan oʻtkazib yoʻnaltira oladi.', e: 'Toʻgʻri. Tomchida zaryad qanchalik koʻp boʻlsa, u shunchalik koʻp ogʻadi, shuning uchun har bir tomchini tanlangan nuqtaga yoʻnaltirish mumkin.', h: 'Maydondagi zaryadlangan tomchilar.' },
  },
  // 15
  {
    t: 'num', a: 4, u: '', d: 2,
    en: { p: 'Without charging, 40% of sprayed paint misses a car. With electrostatic spraying, only 10% misses. By what factor is the waste reduced?', s: ['Waste ratio = 40% / 10%', '= 4', 'The waste is reduced by a factor of 4'], e: 'Less wasted paint also means fewer fumes released into the factory.', h: 'Divide the two percentages.' },
    uz: { p: 'Zaryadlashsiz purkalgan boʻyoqning 40% i mashinaga tegmaydi. Elektrostatik purkashda faqat 10% i tegmaydi. Isrof necha baravar kamayadi?', s: ['Isrof nisbati = 40% / 10%', '= 4', 'Isrof 4 baravar kamayadi'], e: 'Kamroq isrof boʻlgan boʻyoq zavodga kamroq bugʻ chiqarilishini ham bildiradi.', h: 'Ikki foizni boʻling.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In a precipitator, why are the collecting plates hit periodically by hammers?', o: ['To knock the collected ash off so it falls into a hopper and the plates keep working', 'To recharge the plates', 'To make a warning noise', 'To cool the plates'], e: 'Once a thick layer builds up, the ash would insulate the plates. Knocking it off keeps them collecting.', h: 'What happens to the ash?' },
    uz: { p: 'Nima uchun choʻktirgichda yigʻuvchi plastinkalar vaqti-vaqti bilan bolgʻalar bilan uriladi?', o: ['Yigʻilgan kulni urib tushirish uchun, shunda u bunkerga tushadi va plastinkalar ishlashda davom etadi', 'Plastinkalarni qayta zaryadlash uchun', 'Ogohlantiruvchi shovqin chiqarish uchun', 'Plastinkalarni sovutish uchun'], e: 'Qalin qatlam toʻplangach, kul plastinkalarni izolyatsiyalab qoʻyardi. Uni urib tushirish ularni yigʻishda davom ettiradi.', h: 'Kulga nima boʻladi?' },
  },
  // 17
  {
    t: 'num', a: 3.2e-14, u: 'N', d: 2,
    en: { p: 'A single electron sits in the field of a laser printer drum, of strength 2.0 × 10⁵ N/C. What force acts on it? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = e E', '= 1.6 × 10⁻¹⁹ × 2.0 × 10⁵', '= 3.2 × 10⁻¹⁴ N'], e: 'Tiny in newtons, but enormous for an electron’s tiny mass.', h: 'F = q E with q = e.' },
    uz: { p: 'Bitta elektron lazer printer barabanining kuchlanganligi 2.0 × 10⁵ N/C boʻlgan maydonida turibdi. Unga qanday kuch taʼsir qiladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = e E', '= 1.6 × 10⁻¹⁹ × 2.0 × 10⁵', '= 3.2 × 10⁻¹⁴ N'], e: 'Nyutonlarda juda kichik, lekin elektronning juda kichik massasi uchun ulkan.', h: 'q = e bilan F = q E.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why must the drum in a photocopier be made of a photoconducting material?', o: ['It insulates in the dark, holding charge, but conducts where light falls, letting charge flow away', 'It must be magnetic', 'It must conduct at all times', 'It must reflect all light'], e: 'This property turns a light image into a charge image: white areas of the page lose their charge, dark areas keep it.', h: 'Light changes how well it conducts.' },
    uz: { p: 'Nima uchun nusxa koʻchirish mashinasidagi baraban fotooʻtkazuvchan materialdan yasalishi kerak?', o: ['U qorongʻida izolyator boʻlib zaryadni ushlab turadi, yorugʻlik tushgan joyda esa oʻtkazib, zaryadni chiqarib yuboradi', 'U magnitli boʻlishi kerak', 'U doim oʻtkazuvchan boʻlishi kerak', 'U barcha yorugʻlikni qaytarishi kerak'], e: 'Bu xossa yorugʻlik tasvirini zaryad tasviriga aylantiradi: sahifaning oq joylari zaryadini yoʻqotadi, qora joylari saqlab qoladi.', h: 'Yorugʻlik uning oʻtkazuvchanligini oʻzgartiradi.' },
  },
  // 19
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'In electrostatic spraying, the object being painted should be insulated from the ground.', e: 'False. It should be earthed (or oppositely charged). An insulated object would gradually charge up with the paint’s charge and start repelling the droplets.', h: 'What happens as charge builds up?' },
    uz: { p: 'Elektrostatik purkashda boʻyalayotgan obyekt yerdan izolyatsiya qilinishi kerak.', e: 'Notoʻgʻri. U yerga ulanishi (yoki qarama-qarshi zaryadlanishi) kerak. Izolyatsiyalangan obyekt asta-sekin boʻyoq zaryadi bilan zaryadlanib, tomchilarni itara boshlardi.', h: 'Zaryad toʻplanganda nima boʻladi?' },
  },
  // 20
  {
    t: 'num', a: 90, u: '%', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: to test an electrostatic sprayer, you weigh a metal panel before and after spraying. The sprayer delivered 20 g of paint, and the panel gained 18 g. What percentage of the paint reached the panel?', s: ['Efficiency = paint on panel / paint sprayed', '= 18 / 20 = 0.90', '= 90%'], e: 'Repeating the test with the charging switched off shows how much difference the charge makes.', h: 'Mass gained ÷ mass sprayed.' },
    uz: { p: 'Amaliy: elektrostatik purkagichni sinash uchun metall panelni purkashdan oldin va keyin tortasiz. Purkagich 20 g boʻyoq chiqardi, panel esa 18 g ogʻirlashdi. Boʻyoqning necha foizi panelga yetdi?', s: ['Samaradorlik = paneldagi boʻyoq / purkalgan boʻyoq', '= 18 / 20 = 0.90', '= 90%'], e: 'Zaryadlash oʻchirilgan holda sinovni takrorlash zaryad qanchalik farq qilishini koʻrsatadi.', h: 'Ortgan massa ÷ purkalgan massa.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to compare charged and uncharged spraying fairly, which factors must you keep the same?', o: ['The distance, spraying time, nozzle setting and panel position', 'Only the colour of the paint', 'Only the person spraying', 'Nothing — just compare the results'], e: 'Only the charging should change. Otherwise a difference could be caused by standing closer or spraying for longer.', h: 'Change one variable only.' },
    uz: { p: 'Amaliy: zaryadlangan va zaryadlanmagan purkashni adolatli solishtirish uchun qaysi omillarni bir xil saqlash kerak?', o: ['Masofa, purkash vaqti, uchlik sozlamasi va panel holati', 'Faqat boʻyoq rangi', 'Faqat purkayotgan odam', 'Hech narsa — shunchaki natijalarni solishtiring'], e: 'Faqat zaryadlash oʻzgarishi kerak. Aks holda farq yaqinroq turish yoki uzoqroq purkash tufayli boʻlishi mumkin.', h: 'Faqat bitta oʻzgaruvchini oʻzgartiring.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Electrostatic precipitators help reduce air pollution from factories and power stations.', e: 'True. They can remove over 99% of the ash and soot from waste gases.', h: 'Cleaner chimneys.' },
    uz: { p: 'Elektrostatik choʻktirgichlar zavod va elektr stansiyalaridan havo ifloslanishini kamaytirishga yordam beradi.', e: 'Toʻgʻri. Ular chiqindi gazlardagi kul va qurumning 99% dan koʻprogʻini olib tashlay oladi.', h: 'Tozaroq moʻrilar.' },
  },
  // 23
  {
    t: 'num', a: 5000, u: 'V', d: 2,
    en: { p: 'Deflecting plates in an inkjet printer are 2.0 mm apart and need a field of 2.5 × 10⁶ V/m. What voltage is needed across them?', s: ['V = E d', '= 2.5 × 10⁶ × 2.0 × 10⁻³', '= 5000 V'], e: 'Very close plates give a very strong field from a modest voltage.', h: 'V = E d.' },
    uz: { p: 'Siyohli printerdagi ogʻdiruvchi plastinkalar orasi 2.0 mm va ularga 2.5 × 10⁶ V/m maydon kerak. Ular orasiga qanday kuchlanish kerak?', s: ['V = E d', '= 2.5 × 10⁶ × 2.0 × 10⁻³', '= 5000 V'], e: 'Juda yaqin plastinkalar oʻrtacha kuchlanishdan juda kuchli maydon beradi.', h: 'V = E d.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Some air purifiers contain a charged grid. Why does this help remove dust and pollen?', o: ['The particles become charged and are attracted to oppositely charged collecting plates', 'The grid heats the air', 'The grid makes the air flow faster', 'The particles are dissolved'], e: 'This is a small precipitator: the same principle used in power-station chimneys.', h: 'Charge, then attract.' },
    uz: { p: 'Baʼzi havo tozalagichlarda zaryadlangan toʻr bor. Nima uchun bu chang va gulchangni olib tashlashga yordam beradi?', o: ['Zarralar zaryadlanadi va qarama-qarshi zaryadlangan yigʻuvchi plastinkalarga tortiladi', 'Toʻr havoni isitadi', 'Toʻr havo oqimini tezlashtiradi', 'Zarralar eriydi'], e: 'Bu kichik choʻktirgich: elektr stansiyasi moʻrilarida ishlatiladigan xuddi shu prinsip.', h: 'Zaryadlash, soʻng tortish.' },
  },
  // 25
  {
    t: 'num', a: 1.25e10, u: '', d: 3, tol: 0.02,
    en: { p: 'A toner particle carries a charge of 2.0 × 10⁻⁹ C. How many electron charges is this? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 2.0 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 1.25 × 10¹⁰'], e: 'Over ten billion electrons — yet still a very small charge.', h: 'n = Q / e.' },
    uz: { p: 'Toner zarrasi 2.0 × 10⁻⁹ C zaryadga ega. Bu nechta elektron zaryadi? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 2.0 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 1.25 × 10¹⁰'], e: 'Oʻn milliarddan ortiq elektron — lekin baribir juda kichik zaryad.', h: 'n = Q / e.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'All the uses of static electricity in this lesson rely on the force on a charge in an electric field.', e: 'True. F = qE steers paint, ash, toner and ink to where they are wanted.', h: 'F = qE.' },
    uz: { p: 'Bu darsdagi statik elektrning barcha qoʻllanilishlari elektr maydondagi zaryadga taʼsir qiluvchi kuchga asoslanadi.', e: 'Toʻgʻri. F = qE boʻyoq, kul, toner va siyohni kerakli joyga yoʻnaltiradi.', h: 'F = qE.' },
  },
]);

export const eStaticUses: Lesson = {
  id: 'e-static-uses',
  title: 'Uses of Static Electricity',
  tagline: 'Steering particles with electric forces',
  level: 2,
  hook: 'A car factory sprays paint at a car body — and the paint curls round to coat the far side, which the nozzle cannot even see. How does paint “know” where to go?',
  teaser: 'Next time: when static electricity becomes dangerous.',
  concepts: [
    { heading: 'Charge, then steer', body: 'Give a particle a charge **q** and an electric field **E** pushes it with a force **F = qE**. For light particles — droplets, dust, toner — this force is far bigger than their weight, so they go where the field sends them.' },
    { heading: 'Spraying paint and crops', body: 'Charged droplets **repel each other** into a fine, even mist and are **attracted to the earthed object**, curling round to coat its back. Less paint and pesticide is wasted.' },
    { heading: 'Cleaning smoke', body: 'An **electrostatic precipitator** charges ash particles in a chimney; oppositely charged plates collect them. Hammers knock the ash into a hopper. Over 99% of the ash can be removed.' },
    { heading: 'Printing and copying', body: 'In a **photocopier** or **laser printer**, light removes charge from a drum wherever the page is white, leaving a charge image; toner sticks to it and is melted onto paper. **Inkjet printers** steer charged drops between plates.' },
  ],
  formulas: [
    {
      name: 'Force on a charge in a field',
      expr: 'F = q E',
      vars: [
        { sym: 'F', meaning: 'electric force', unit: 'N' },
        { sym: 'q', meaning: 'charge on the particle', unit: 'C' },
        { sym: 'E', meaning: 'electric field strength', unit: 'N/C (= V/m)' },
      ],
      note: 'Between parallel plates E = V / d. Number of electrons n = Q / e.',
    },
  ],
  visual: { kind: 'charges', caption: 'Charges in an electric field. Opposite charges are pulled together and like charges pushed apart — the forces that steer paint, ash and toner.' },
  worked: {
    title: 'A charged paint droplet',
    steps: ['q = 2.0 × 10⁻¹² C, E = 5.0 × 10⁴ N/C', 'F = qE = 1.0 × 10⁻⁷ N', 'Mass 1.0 × 10⁻⁹ kg: a = F / m = 100 m/s²', 'About ten times g — the droplet is pulled firmly onto the car'],
  },
  objectives: ['Explain how electrostatic sprayers, precipitators and photocopiers work', 'Calculate the force on a charged particle using F = qE', 'Relate field strength to voltage and plate separation'],
  realWorld: 'Every large coal or wood-burning power station is fitted with electrostatic precipitators the size of a building, capturing tonnes of ash every hour.',
  questions: useQs.questions,
  review: ['F = qE steers charged particles.', 'Sprayers: charged droplets repel each other, attracted to the earthed object.', 'Precipitators: charged ash collected on plates.', 'Photocopiers: light makes a charge image that toner follows.'],
};

export const eStaticUsesUz: LessonPack = {
  c: [
    ['Zaryadlash, soʻng yoʻnaltirish', 'Zarraga **q** zaryad bering — **E** elektr maydon uni **F = qE** kuch bilan itaradi. Yengil zarralar — tomchilar, chang, toner — uchun bu kuch ularning ogʻirligidan ancha katta, shuning uchun ular maydon yuborgan joyga boradi.'],
    ['Boʻyoq va ekin purkash', 'Zaryadlangan tomchilar **bir-birini itarib**, mayda, bir tekis tumanga aylanadi va **yerga ulangan obyektga tortilib**, uning orqa tomonini ham qoplaydi. Kamroq boʻyoq va pestitsid isrof boʻladi.'],
    ['Tutunni tozalash', '**Elektrostatik choʻktirgich** moʻridagi kul zarralarini zaryadlaydi; qarama-qarshi zaryadlangan plastinkalar ularni yigʻadi. Bolgʻalar kulni bunkerga urib tushiradi. Kulning 99% dan koʻprogʻini olib tashlash mumkin.'],
    ['Chop etish va nusxa koʻchirish', '**Nusxa koʻchirish mashinasi** yoki **lazer printerda** yorugʻlik sahifa oq boʻlgan joylarda barabandan zaryadni olib tashlab, zaryad tasvirini qoldiradi; toner unga yopishadi va qogʻozga eritiladi. **Siyohli printerlar** zaryadlangan tomchilarni plastinkalar orasida yoʻnaltiradi.'],
  ],
  f: [{ n: 'Maydondagi zaryadga taʼsir qiluvchi kuch', v: ['elektr kuch', 'zarradagi zaryad', 'elektr maydon kuchlanganligi'], note: 'Parallel plastinkalar orasida E = V / d. Elektronlar soni n = Q / e.' }],
  cap: 'Elektr maydondagi zaryadlar. Qarama-qarshi zaryadlar bir-biriga tortiladi, bir xillari itariladi — boʻyoq, kul va tonerni yoʻnaltiradigan kuchlar.',
  w: { t: 'Zaryadlangan boʻyoq tomchisi', s: ['q = 2.0 × 10⁻¹² C, E = 5.0 × 10⁴ N/C', 'F = qE = 1.0 × 10⁻⁷ N', 'Massa 1.0 × 10⁻⁹ kg: a = F / m = 100 m/s²', 'g dan taxminan oʻn baravar katta — tomchi mashinaga qattiq tortiladi'] },
  obj: ['Elektrostatik purkagichlar, choʻktirgichlar va nusxa koʻchirish mashinalari qanday ishlashini tushuntirish', 'F = qE yordamida zaryadlangan zarraga taʼsir qiluvchi kuchni hisoblash', 'Maydon kuchlanganligini kuchlanish va plastinkalar orasidagi masofa bilan bogʻlash'],
  rw: 'Har bir yirik koʻmir yoki yogʻoch yoqadigan elektr stansiyasi har soatda tonnalab kulni ushlab qoladigan bino kattaligidagi elektrostatik choʻktirgichlar bilan jihozlangan.',
  r: ['F = qE zaryadlangan zarralarni yoʻnaltiradi.', 'Purkagichlar: zaryadlangan tomchilar bir-birini itaradi, yerga ulangan obyektga tortiladi.', 'Choʻktirgichlar: zaryadlangan kul plastinkalarda yigʻiladi.', 'Nusxa koʻchirish: yorugʻlik zaryad tasvirini yaratadi, toner unga ergashadi.'],
  hk: 'Avtomobil zavodi mashina kuzoviga boʻyoq purkaydi — boʻyoq esa egilib, uchlik hatto koʻra olmaydigan narigi tomonni ham qoplaydi. Boʻyoq qayerga borishni qanday “biladi”?',
  tz: 'Keyingi safar: statik elektr qachon xavfli boʻladi.',
  q: useQs.uz,
};

// ─────────────────────────────── Dangers of Static Electricity ───────────────────────────────

const dangQs = bank('e-static-dangers', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What causes a spark?', o: ['Charge builds up until the voltage is high enough to make the air conduct, and the charge jumps across', 'Air catches fire', 'Two magnets touch', 'Electrons are created from nothing'], e: 'A large enough potential difference ionises the air, turning it briefly into a conductor. The charge rushes across, heating and lighting the air.', h: 'The air breaks down.' },
    uz: { p: 'Uchqunga nima sabab boʻladi?', o: ['Zaryad kuchlanish havoni oʻtkazuvchan qiladigan darajada yuqori boʻlguncha toʻplanadi va zaryad sakrab oʻtadi', 'Havo yonib ketadi', 'Ikki magnit tegadi', 'Elektronlar yoʻqdan paydo boʻladi'], e: 'Yetarlicha katta potensiallar farqi havoni ionlashtirib, uni qisqa vaqt oʻtkazgichga aylantiradi. Zaryad oʻtib, havoni qizdiradi va yoritadi.', h: 'Havo teshiladi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a cable connected between an aircraft and the fuel tanker before refuelling?', o: ['It earths them both, so charge from fuel flowing through the hose cannot build up and cause a spark in the fuel vapour', 'It holds the tanker in place', 'It measures how much fuel flows', 'It pumps the fuel faster'], e: 'Fuel rubbing through a pipe transfers charge. A spark in fuel vapour could cause an explosion, so everything is connected to earth.', h: 'Sparks and fuel vapour.' },
    uz: { p: 'Nima uchun yoqilgʻi quyishdan oldin samolyot va yoqilgʻi tashuvchi mashina orasiga kabel ulanadi?', o: ['U ikkalasini yerga ulaydi, shuning uchun shlang orqali oqayotgan yoqilgʻidan kelgan zaryad toʻplanib, yoqilgʻi bugʻida uchqun chiqara olmaydi', 'U tashuvchini joyida ushlab turadi', 'U qancha yoqilgʻi oqishini oʻlchaydi', 'U yoqilgʻini tezroq haydaydi'], e: 'Quvur orqali ishqalanib oqayotgan yoqilgʻi zaryad uzatadi. Yoqilgʻi bugʻidagi uchqun portlashga olib kelishi mumkin, shuning uchun hamma narsa yerga ulanadi.', h: 'Uchqunlar va yoqilgʻi bugʻi.' },
  },
  // 3
  {
    t: 'num', a: 6, u: 'C', d: 2,
    en: { p: 'A lightning strike carries a current of 30 000 A for 2.0 × 10⁻⁴ s. How much charge flows?', s: ['Q = I t', '= 30 000 × 2.0 × 10⁻⁴', '= 6 C'], e: 'Only a few coulombs — but at an enormous voltage, so the energy is huge.', h: 'Q = I t.' },
    uz: { p: 'Chaqmoq 2.0 × 10⁻⁴ s davomida 30 000 A tok olib oʻtadi. Qancha zaryad oqadi?', s: ['Q = I t', '= 30 000 × 2.0 × 10⁻⁴', '= 6 C'], e: 'Atigi bir necha kulon — lekin ulkan kuchlanishda, shuning uchun energiya juda katta.', h: 'Q = I t.' },
  },
  // 4
  {
    t: 'num', a: 600000000, u: 'J', d: 2,
    en: { p: 'That 6 C of charge falls through a potential difference of 1.0 × 10⁸ V. How much energy is transferred?', s: ['E = Q V', '= 6 × 1.0 × 10⁸', '= 6.0 × 10⁸ J'], e: 'Six hundred million joules in a fraction of a second — enough to split trees and melt sand into glass.', h: 'E = QV.' },
    uz: { p: 'Oʻsha 6 C zaryad 1.0 × 10⁸ V potensiallar farqidan oʻtadi. Qancha energiya uzatiladi?', s: ['E = Q V', '= 6 × 1.0 × 10⁸', '= 6.0 × 10⁸ J'], e: 'Soniyaning bir qismida olti yuz million joul — daraxtlarni yorish va qumni shishaga eritish uchun yetarli.', h: 'E = QV.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Static charge builds up less on humid days than on dry days.', e: 'True. A thin film of moisture on surfaces and in the air lets charge leak away gradually.', h: 'Water helps charge leak.' },
    uz: { p: 'Nam kunlarda statik zaryad quruq kunlardagidan kamroq toʻplanadi.', e: 'Toʻgʻri. Sirtlardagi va havodagi yupqa namlik qatlami zaryadning asta-sekin oqib ketishiga imkon beradi.', h: 'Suv zaryadning oqishiga yordam beradi.' },
  },
  // 6
  {
    t: 'num', a: 0.01, u: 'J', d: 3,
    en: { p: 'After walking on a nylon carpet, your body (capacitance about 200 pF) is at 10 kV. How much energy is stored? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 200 × 10⁻¹² × (1.0 × 10⁴)²', '= 0.01 J'], e: 'Ten millijoules is harmless to you but is far more than the fraction of a millijoule that can ignite petrol vapour.', h: 'Convert pF and kV first.' },
    uz: { p: 'Neylon gilam ustida yurgandan keyin tanangiz (sigʻimi taxminan 200 pF) 10 kV da. Qancha energiya toʻplangan? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 200 × 10⁻¹² × (1.0 × 10⁴)²', '= 0.01 J'], e: 'Oʻn millijoul siz uchun zararsiz, lekin benzin bugʻini yondira oladigan millijoulning bir qismidan ancha koʻp.', h: 'Avval pF va kV ni aylantiring.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a lightning conductor protect a building?', o: ['It gives the charge a safe, low-resistance path to earth, so it does not pass through the building', 'It stops clouds becoming charged', 'It repels lightning to another building', 'It stores the lightning’s energy'], e: 'A thick metal strip runs from a point above the roof down to a plate buried in the ground.', h: 'A safe path to earth.' },
    uz: { p: 'Chaqmoq qaytargich binoni qanday himoya qiladi?', o: ['U zaryadga yerga xavfsiz, kichik qarshilikli yoʻl beradi, shuning uchun zaryad bino orqali oʻtmaydi', 'U bulutlarning zaryadlanishini toʻxtatadi', 'U chaqmoqni boshqa binoga itaradi', 'U chaqmoq energiyasini saqlaydi'], e: 'Qalin metall tasma tom ustidagi nuqtadan yerga koʻmilgan plastinkagacha tushadi.', h: 'Yerga xavfsiz yoʻl.' },
  },
  // 8
  {
    t: 'num', a: 2, u: 'A', d: 2,
    en: { p: 'A spark from your finger carries 2.0 μC in 1.0 μs. What is the average current?', s: ['I = Q / t', '= 2.0 × 10⁻⁶ / 1.0 × 10⁻⁶', '= 2 A'], e: 'A large current, but for such a short time that the charge and energy are tiny — you just feel a sharp prick.', h: 'I = Q / t.' },
    uz: { p: 'Barmogʻingizdan chiqqan uchqun 1.0 μs da 2.0 μC olib oʻtadi. Oʻrtacha tok qancha?', s: ['I = Q / t', '= 2.0 × 10⁻⁶ / 1.0 × 10⁻⁶', '= 2 A'], e: 'Katta tok, lekin shunchalik qisqa vaqtki, zaryad va energiya juda kichik — siz faqat keskin sanchiqni his qilasiz.', h: 'I = Q / t.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each risky situation with the precaution used.', pairs: [['Refuelling an aircraft', 'a bonding cable connecting plane and tanker to earth'], ['Repairing a computer', 'an antistatic wrist strap'], ['Tall building in a storm', 'a lightning conductor'], ['Operating theatre with flammable gases', 'conducting floors and controlled humidity']], e: 'Each precaution lets charge drain away safely before it can build up into a spark.', h: 'Give the charge somewhere to go.' },
    uz: { p: 'Har bir xavfli vaziyatni qoʻllaniladigan ehtiyot chorasi bilan moslang.', pairs: [['Samolyotga yoqilgʻi quyish', 'samolyot va tashuvchini yerga ulaydigan kabel'], ['Kompyuterni taʼmirlash', 'antistatik bilaguzuk'], ['Boʻrondagi baland bino', 'chaqmoq qaytargich'], ['Yonuvchi gazlar bor operatsiya xonasi', 'oʻtkazuvchan pollar va nazorat qilinadigan namlik']], e: 'Har bir chora zaryad uchqunga aylanguncha toʻplanishidan oldin uni xavfsiz oqizib yuboradi.', h: 'Zaryadga ketadigan joy bering.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes safe refuelling. Which line is wrong?', lines: ['Fuel flowing through the hose can become charged by friction', 'If charge builds up, a spark could ignite the fuel vapour', 'So the nozzle should be made of an insulator to stop the charge moving', 'The tanker and plane are connected to earth before fuelling starts'], e: 'An insulating nozzle would TRAP the charge, letting it build up. Nozzles are metal and earthed so charge drains away.', h: 'Should the charge be trapped or drained?' },
    uz: { p: 'Oʻquvchi xavfsiz yoqilgʻi quyishni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Shlang orqali oqayotgan yoqilgʻi ishqalanishdan zaryadlanishi mumkin', 'Agar zaryad toʻplansa, uchqun yoqilgʻi bugʻini yondirishi mumkin', 'Shuning uchun zaryad harakatlanmasligi uchun uchlik izolyatordan yasalishi kerak', 'Yoqilgʻi quyish boshlanishidan oldin tashuvchi va samolyot yerga ulanadi'], e: 'Izolyatsiyalovchi uchlik zaryadni TUTIB QOLARDI va uning toʻplanishiga yoʻl qoʻyardi. Uchliklar metall va yerga ulangan, shuning uchun zaryad oqib ketadi.', h: 'Zaryad tutib qolinishi kerakmi yoki oqizilishi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages leading to a static spark in order.', items: ['Two materials rub together', 'Electrons transfer from one to the other', 'Charge builds up on an insulated object', 'The potential difference to nearby earthed objects grows', 'The air breaks down and a spark jumps'], e: 'Breaking any link in this chain — for example by earthing — prevents the spark.', h: 'Rub, transfer, build up, voltage, spark.' },
    uz: { p: 'Statik uchqunga olib keladigan bosqichlarni tartiblang.', items: ['Ikki material bir-biriga ishqalanadi', 'Elektronlar biridan ikkinchisiga oʻtadi', 'Izolyatsiyalangan obyektda zaryad toʻplanadi', 'Yaqin atrofdagi yerga ulangan obyektlarga nisbatan potensiallar farqi ortadi', 'Havo teshiladi va uchqun sakraydi'], e: 'Bu zanjirning istalgan halqasini uzish — masalan, yerga ulash — uchqunning oldini oladi.', h: 'Ishqalash, uzatish, toʻplanish, kuchlanish, uchqun.' },
  },
  // 12
  {
    t: 'fill', a: 3000, u: 'A', d: 1,
    en: { p: 'Complete the sentence.', sen: 'If 3 C of charge flows in 0.001 s, the current is ___ A.', e: 'I = Q / t = 3 / 0.001 = 3000 A.', h: 'I = Q / t.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Agar 3 C zaryad 0.001 s da oqsa, tok ___ A.', e: 'I = Q / t = 3 / 0.001 = 3000 A.', h: 'I = Q / t.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are you more likely to get a shock from a car door in cold, dry winter weather?', o: ['Dry air is a good insulator, so charge from your clothes and the seat builds up instead of leaking away', 'Cars are more charged in winter', 'Cold metal conducts better', 'Your body makes more electrons in winter'], e: 'Cold air holds little moisture. Without a damp film to drain it, charge builds up until a spark jumps to the door.', h: 'What lets charge leak away?' },
    uz: { p: 'Nima uchun sovuq, quruq qish havosida mashina eshigidan tok urishi ehtimoli koʻproq?', o: ['Quruq havo yaxshi izolyator, shuning uchun kiyim va oʻrindiqdan kelgan zaryad oqib ketish oʻrniga toʻplanadi', 'Qishda mashinalar koʻproq zaryadlangan', 'Sovuq metall yaxshiroq oʻtkazadi', 'Qishda tanangiz koʻproq elektron ishlab chiqaradi'], e: 'Sovuq havoda namlik kam. Uni oqizadigan nam qatlam boʻlmasa, zaryad eshikka uchqun sakraguncha toʻplanadi.', h: 'Zaryadning oqib ketishiga nima imkon beradi?' },
  },
  // 14
  {
    t: 'num', a: 15000, u: 'V', d: 2,
    en: { p: 'Dry air breaks down at about 3.0 × 10⁶ V/m. Roughly what voltage is needed for a 5.0 mm spark?', s: ['V = E d', '= 3.0 × 10⁶ × 5.0 × 10⁻³', '= 15 000 V'], e: 'So a spark a few millimetres long means you were charged to thousands of volts.', h: 'V = E d.' },
    uz: { p: 'Quruq havo taxminan 3.0 × 10⁶ V/m da teshiladi. 5.0 mm uchqun uchun taxminan qanday kuchlanish kerak?', s: ['V = E d', '= 3.0 × 10⁶ × 5.0 × 10⁻³', '= 15 000 V'], e: 'Demak bir necha millimetrli uchqun siz minglab voltgacha zaryadlanganingizni bildiradi.', h: 'V = E d.' },
  },
  // 15
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A spark of several thousand volts from a doorknob is usually harmless because very little charge and energy are involved.', e: 'True. Danger depends on the energy and on the current through the body for a sustained time, not on voltage alone.', h: 'Voltage alone is not the danger.' },
    uz: { p: 'Eshik dastasidan chiqqan bir necha ming voltli uchqun odatda zararsiz, chunki unda juda kam zaryad va energiya bor.', e: 'Toʻgʻri. Xavf faqat kuchlanishga emas, energiyaga va tana orqali uzoq vaqt oqayotgan tokka bogʻliq.', h: 'Xavf faqat kuchlanishda emas.' },
  },
  // 16
  {
    t: 'num', a: 0.02, u: 'J', d: 3,
    en: { p: 'A person with capacitance 100 pF is charged to 20 kV. How much energy is stored? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 100 × 10⁻¹² × (2.0 × 10⁴)²', '= 0.02 J'], e: 'Doubling the voltage quadruples the energy, because E depends on V².', h: 'Square the voltage.' },
    uz: { p: 'Sigʻimi 100 pF boʻlgan odam 20 kV gacha zaryadlangan. Qancha energiya toʻplangan? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 100 × 10⁻¹² × (2.0 × 10⁴)²', '= 0.02 J'], e: 'Kuchlanishni ikki baravar oshirish energiyani toʻrt baravar oshiradi, chunki E V² ga bogʻliq.', h: 'Kuchlanishni kvadratga oshiring.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why can fine dust in a flour mill or grain silo be dangerous when static builds up?', o: ['A spark can ignite a cloud of fine dust, causing an explosion', 'Dust makes the static disappear', 'Flour is a good conductor', 'Static makes the flour go off'], e: 'Fine dust has a huge surface area and burns almost instantly. Mills earth their machinery and control dust to prevent this.', h: 'Spark plus fuel.' },
    uz: { p: 'Nima uchun un tegirmoni yoki don omboridagi mayda chang statik toʻplanganda xavfli boʻlishi mumkin?', o: ['Uchqun mayda chang bulutini yondirib, portlashga olib kelishi mumkin', 'Chang statikni yoʻqotadi', 'Un yaxshi oʻtkazgich', 'Statik unni buzadi'], e: 'Mayda changning sirt yuzasi ulkan va u deyarli bir zumda yonadi. Tegirmonlar buning oldini olish uchun mexanizmlarni yerga ulaydi va changni nazorat qiladi.', h: 'Uchqun va yoqilgʻi.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is it dangerous to shelter under a tall, isolated tree during a thunderstorm?', o: ['Lightning tends to strike tall objects, and the current can jump from the tree to you', 'Trees attract rain', 'The tree may fall from wind only', 'Trees are good insulators'], e: 'Tall objects give lightning the shortest path to the ground. Crouching low in an open area or staying in a car or building is safer.', h: 'Lightning takes the easiest path.' },
    uz: { p: 'Nima uchun momaqaldiroq paytida baland, yolgʻiz daraxt ostida panalash xavfli?', o: ['Chaqmoq baland obyektlarga urishga moyil va tok daraxtdan sizga sakrab oʻtishi mumkin', 'Daraxtlar yomgʻirni tortadi', 'Daraxt faqat shamoldan qulashi mumkin', 'Daraxtlar yaxshi izolyatorlar'], e: 'Baland obyektlar chaqmoqqa yerga eng qisqa yoʻlni beradi. Ochiq joyda past choʻkkalash yoki mashina yoki binoda qolish xavfsizroq.', h: 'Chaqmoq eng oson yoʻlni tanlaydi.' },
  },
  // 19
  {
    t: 'num', a: 0.0008, u: 's', d: 2,
    en: { p: 'A lightning flash transfers 20 C with an average current of 25 000 A. How long does it last?', s: ['t = Q / I', '= 20 / 25 000', '= 0.0008 s'], e: 'Less than a thousandth of a second — the flicker you see is several such strokes along the same path.', h: 't = Q / I.' },
    uz: { p: 'Chaqmoq 25 000 A oʻrtacha tok bilan 20 C zaryad oʻtkazadi. U qancha davom etadi?', s: ['t = Q / I', '= 20 / 25 000', '= 0.0008 s'], e: 'Soniyaning mingdan biridan kam — siz koʻradigan miltillash bir xil yoʻl boʻylab bir nechta shunday zarbalar.', h: 't = Q / I.' },
  },
  // 20
  {
    t: 'num', a: 2.5e11, u: '', d: 3, practical: true, tol: 0.02,
    en: { p: 'Practical: you rub a balloon and touch it to a coulombmeter, which reads −40 nC. How many extra electrons did the balloon carry? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 40 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 2.5 × 10¹¹'], e: 'Hundreds of billions of electrons, yet the balloon’s charge is still small enough to measure in nanocoulombs.', h: 'Convert nC to C, then divide by e.' },
    uz: { p: 'Amaliy: sharni ishqalab, uni kulonmetrga tekkizasiz, u −40 nC koʻrsatadi. Sharda nechta ortiqcha elektron bor edi? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 40 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 2.5 × 10¹¹'], e: 'Yuzlab milliard elektron, lekin shar zaryadi hali ham nanokulonlarda oʻlchanadigan darajada kichik.', h: 'nC ni C ga aylantiring, soʻng e ga boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you repeat the balloon test on a humid day and get much smaller readings. What is the best explanation?', o: ['Charge leaks away through the moist air and surface film before it can be measured', 'The coulombmeter is broken', 'Humid air creates extra electrons', 'Balloons cannot be charged on humid days'], e: 'Moisture gives charge a path to leak away. For reliable results, test in dry conditions and measure quickly.', h: 'What does moisture do to charge?' },
    uz: { p: 'Amaliy: shar sinovini nam kunda takrorlaysiz va ancha kichik koʻrsatkichlar olasiz. Eng yaxshi izoh qaysi?', o: ['Zaryad oʻlchanishidan oldin nam havo va sirt qatlami orqali oqib ketadi', 'Kulonmetr buzilgan', 'Nam havo qoʻshimcha elektronlar yaratadi', 'Nam kunlarda sharlarni zaryadlab boʻlmaydi'], e: 'Namlik zaryadga oqib ketish yoʻlini beradi. Ishonchli natijalar uchun quruq sharoitda sinang va tez oʻlchang.', h: 'Namlik zaryadga nima qiladi?' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Earthing a charged conductor lets electrons flow between it and the ground until it is neutral.', e: 'True. The Earth is so large that it can give or take electrons without its own charge changing noticeably.', h: 'The Earth as a huge reservoir.' },
    uz: { p: 'Zaryadlangan oʻtkazgichni yerga ulash elektronlarning u va yer orasida u neytral boʻlguncha oqishiga imkon beradi.', e: 'Toʻgʻri. Yer shunchalik kattaki, oʻz zaryadi sezilarli oʻzgarmasdan elektron bera yoki ola oladi.', h: 'Yer — ulkan zaxira.' },
  },
  // 23
  {
    t: 'num', a: 3.75e19, u: '', d: 3, tol: 0.02,
    en: { p: 'How many electrons make up the 6.0 C carried by a lightning strike? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 6.0 / 1.6 × 10⁻¹⁹', '= 3.75 × 10¹⁹'], e: 'Tens of billions of billions of electrons in a fraction of a second.', h: 'n = Q / e.' },
    uz: { p: 'Chaqmoq olib oʻtgan 6.0 C zaryad nechta elektrondan iborat? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 6.0 / 1.6 × 10⁻¹⁹', '= 3.75 × 10¹⁹'], e: 'Soniyaning bir qismida oʻnlab milliard milliard elektron.', h: 'n = Q / e.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are computer chips shipped in special antistatic bags?', o: ['A tiny static spark — too small to feel — can destroy the chip’s microscopic circuits', 'To keep them warm', 'To keep them magnetic', 'Because static makes chips run faster'], e: 'Modern transistors are only nanometres across. A spark of a few hundred volts can punch through their insulating layers.', h: 'Very small, very delicate.' },
    uz: { p: 'Nima uchun kompyuter mikrosxemalari maxsus antistatik qoplarda joʻnatiladi?', o: ['Kichkina statik uchqun — sezish uchun juda kichik — mikrosxemaning mikroskopik sxemalarini buzishi mumkin', 'Ularni iliq saqlash uchun', 'Ularni magnitli saqlash uchun', 'Chunki statik mikrosxemalarni tezroq ishlatadi'], e: 'Zamonaviy tranzistorlar atigi bir necha nanometr. Bir necha yuz voltli uchqun ularning izolyatsiya qatlamlarini teshishi mumkin.', h: 'Juda kichik, juda nozik.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Vehicles with rubber tyres can build up static charge because the tyres insulate them from the ground.', e: 'True. Fuel tankers carry earthing straps and connect to earth before unloading for this reason.', h: 'Rubber insulates.' },
    uz: { p: 'Rezina shinali transport vositalari statik zaryad toʻplashi mumkin, chunki shinalar ularni yerdan izolyatsiya qiladi.', e: 'Toʻgʻri. Shuning uchun yoqilgʻi tashuvchilar yerga ulash tasmalarini olib yuradi va tushirishdan oldin yerga ulanadi.', h: 'Rezina izolyatsiya qiladi.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which of these is the safest place to be in a thunderstorm?', o: ['Inside a car or a building', 'Under a tall tree', 'On top of a hill', 'Holding a metal umbrella in an open field'], e: 'A car’s metal body or a building’s wiring and conductor carry the charge round you and safely to the ground.', h: 'Let a conducting shell carry the charge.' },
    uz: { p: 'Momaqaldiroq paytida quyidagilardan qaysi biri eng xavfsiz joy?', o: ['Mashina yoki bino ichida', 'Baland daraxt ostida', 'Tepalik choʻqqisida', 'Ochiq dalada metall soyabon ushlab'], e: 'Mashinaning metall kuzovi yoki binoning simlari va qaytargichi zaryadni sizni aylanib, xavfsiz yerga olib boradi.', h: 'Oʻtkazuvchi qobiq zaryadni olib oʻtsin.' },
  },
]);

export const eStaticDangers: Lesson = {
  id: 'e-static-dangers',
  title: 'Dangers of Static Electricity',
  tagline: 'Sparks, lightning and how to stay safe',
  level: 2,
  hook: 'A single spark too small to feel can ignite petrol fumes, blow up a flour mill or ruin a computer chip. Why are such tiny sparks so dangerous — and how do engineers stop them?',
  teaser: 'Next time: the gold-leaf electroscope, the first charge detector.',
  concepts: [
    { heading: 'How sparks happen', body: 'Friction transfers electrons. If charge builds up on an insulated object, the voltage to nearby earthed objects rises until the **air breaks down** (about 3 million volts per metre) and a **spark** jumps.' },
    { heading: 'When sparks are dangerous', body: 'A spark can ignite **fuel vapour**, **flammable gases** or **fine dust**, causing fires and explosions. Tiny sparks can destroy **microchips**. **Lightning** carries a few coulombs at hundreds of millions of volts — around **10⁸ J** in a flash.' },
    { heading: 'Earthing', body: 'The cure is to let charge **drain away** before it builds up: connect objects to **earth** with conducting cables, use **metal nozzles**, antistatic straps and floors, keep air **humid**, and fit **lightning conductors** to tall buildings.' },
    { heading: 'Charge and current', body: 'Charge flowing in a discharge gives a current **I = Q / t**. Lightning: 6 C in 0.2 ms is 30 000 A. A doorknob spark of 2 μC in 1 μs is 2 A — large, but so brief that it does no harm.' },
  ],
  formulas: [
    {
      name: 'Charge and current',
      expr: 'Q = I t',
      vars: [
        { sym: 'Q', meaning: 'charge that flows', unit: 'C' },
        { sym: 'I', meaning: 'current', unit: 'A' },
        { sym: 't', meaning: 'time', unit: 's' },
      ],
      note: 'Energy transferred E = QV. Energy stored on a charged body E = ½CV².',
    },
  ],
  visual: { kind: 'charges', caption: 'Charges and the field between them. When enough charge builds up, the field becomes strong enough to tear electrons from air molecules — and a spark jumps.' },
  worked: {
    title: 'A lightning strike',
    steps: ['I = 30 000 A for t = 2.0 × 10⁻⁴ s', 'Q = I t = 6 C', 'Voltage 1.0 × 10⁸ V: E = QV = 6.0 × 10⁸ J', 'A lightning conductor gives this charge a safe path to earth'],
  },
  objectives: ['Explain how charge build-up leads to sparks', 'Describe the dangers of static and the use of earthing to prevent them', 'Use Q = It and E = QV for discharges and lightning'],
  realWorld: 'Petrol stations ban mobile phones mainly as a precaution, but the real recorded cause of forecourt fires is static: drivers who get back into the car while fuelling and then touch the nozzle.',
  questions: dangQs.questions,
  review: ['Charge builds up until the air breaks down: a spark.', 'Sparks ignite fuel vapour, gases and dust, and damage microchips.', 'Earthing lets charge drain away safely.', 'Q = It; E = QV; lightning carries about 10⁸ J.'],
};

export const eStaticDangersUz: LessonPack = {
  c: [
    ['Uchqunlar qanday paydo boʻladi', 'Ishqalanish elektronlarni uzatadi. Agar izolyatsiyalangan obyektda zaryad toʻplansa, yaqindagi yerga ulangan obyektlarga nisbatan kuchlanish **havo teshilguncha** (metrga taxminan 3 million volt) ortadi va **uchqun** sakraydi.'],
    ['Uchqunlar qachon xavfli', 'Uchqun **yoqilgʻi bugʻini**, **yonuvchi gazlarni** yoki **mayda changni** yondirib, yongʻin va portlashlarga olib kelishi mumkin. Kichkina uchqunlar **mikrosxemalarni** buzishi mumkin. **Chaqmoq** yuzlab million voltda bir necha kulon olib oʻtadi — bir chaqnashda taxminan **10⁸ J**.'],
    ['Yerga ulash', 'Davosi — zaryadni toʻplanishidan oldin **oqizib yuborish**: obyektlarni oʻtkazuvchi kabellar bilan **yerga** ulash, **metall uchliklar**, antistatik bilaguzuk va pollardan foydalanish, havoni **nam** saqlash va baland binolarga **chaqmoq qaytargichlar** oʻrnatish.'],
    ['Zaryad va tok', 'Razryadda oqayotgan zaryad **I = Q / t** tok beradi. Chaqmoq: 0.2 ms da 6 C — 30 000 A. 1 μs da 2 μC li eshik dastasi uchquni — 2 A: katta, lekin shunchalik qisqaki, zarar yetkazmaydi.'],
  ],
  f: [{ n: 'Zaryad va tok', v: ['oqayotgan zaryad', 'tok', 'vaqt'], note: 'Uzatilgan energiya E = QV. Zaryadlangan jismda toʻplangan energiya E = ½CV².' }],
  cap: 'Zaryadlar va ular orasidagi maydon. Yetarlicha zaryad toʻplanganda maydon havo molekulalaridan elektronlarni yulib olish darajasida kuchli boʻladi — va uchqun sakraydi.',
  w: { t: 'Chaqmoq zarbasi', s: ['t = 2.0 × 10⁻⁴ s davomida I = 30 000 A', 'Q = I t = 6 C', 'Kuchlanish 1.0 × 10⁸ V: E = QV = 6.0 × 10⁸ J', 'Chaqmoq qaytargich bu zaryadga yerga xavfsiz yoʻl beradi'] },
  obj: ['Zaryad toʻplanishi uchqunlarga qanday olib kelishini tushuntirish', 'Statikning xavflarini va ularning oldini olish uchun yerga ulashdan foydalanishni tavsiflash', 'Razryadlar va chaqmoq uchun Q = It va E = QV dan foydalanish'],
  rw: 'Yoqilgʻi quyish shoxobchalari mobil telefonlarni asosan ehtiyot chorasi sifatida taqiqlaydi, lekin u yerdagi yongʻinlarning qayd etilgan haqiqiy sababi — statik: yoqilgʻi quyilayotganda mashinaga qaytib oʻtirib, soʻng uchlikka tegadigan haydovchilar.',
  r: ['Zaryad havo teshilguncha toʻplanadi: uchqun.', 'Uchqunlar yoqilgʻi bugʻi, gazlar va changni yondiradi, mikrosxemalarni shikastlaydi.', 'Yerga ulash zaryadni xavfsiz oqizib yuboradi.', 'Q = It; E = QV; chaqmoq taxminan 10⁸ J olib oʻtadi.'],
  hk: 'Sezib boʻlmaydigan darajada kichik bitta uchqun benzin bugʻini yondirishi, un tegirmonini portlatishi yoki kompyuter mikrosxemasini buzishi mumkin. Nima uchun bunday kichkina uchqunlar shunchalik xavfli — va muhandislar ularni qanday toʻxtatadi?',
  tz: 'Keyingi safar: birinchi zaryad detektori — oltin bargli elektroskop.',
  q: dangQs.uz,
};

// ─────────────────────────────── The Gold-Leaf Electroscope ───────────────────────────────

const scopeQs = bank('e-electroscope', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a gold-leaf electroscope detect?', o: ['Whether an object is electrically charged', 'Magnetic fields', 'Temperature', 'The mass of an object'], e: 'When the electroscope carries charge, its thin gold leaf is pushed away from the metal rod beside it.', h: 'Its name tells you.' },
    uz: { p: 'Oltin bargli elektroskop nimani aniqlaydi?', o: ['Obyekt elektr zaryadlanganmi yoki yoʻqligini', 'Magnit maydonlarni', 'Haroratni', 'Obyekt massasini'], e: 'Elektroskop zaryadga ega boʻlganda uning yupqa oltin bargi yonidagi metall sterjendan itariladi.', h: 'Nomi buni aytadi.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Why does the gold leaf rise when the electroscope is charged?', o: ['The leaf and the rod receive the same sign of charge and repel each other', 'The leaf is attracted to the case', 'The charge makes the leaf lighter than air', 'The leaf is magnetised'], e: 'Charge spreads over the cap, rod and leaf. Like charges repel, so the leaf swings away from the rod.', h: 'Like charges.' },
    uz: { p: 'Nima uchun elektroskop zaryadlanganda oltin barg koʻtariladi?', o: ['Barg va sterjen bir xil ishorali zaryad oladi va bir-birini itaradi', 'Barg korpusga tortiladi', 'Zaryad bargni havodan yengil qiladi', 'Barg magnitlanadi'], e: 'Zaryad qalpoq, sterjen va barg boʻylab tarqaladi. Bir xil zaryadlar itarishadi, shuning uchun barg sterjendan uzoqlashadi.', h: 'Bir xil zaryadlar.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'An electroscope is positively charged. A positively charged rod is brought near its cap. What happens to the leaf?', o: ['It rises further', 'It falls', 'It stays exactly the same', 'It falls off'], e: 'The positive rod repels positive charge down to the leaf (by drawing electrons up to the cap), so the leaf’s charge — and its deflection — increases.', h: 'Same sign: more divergence.' },
    uz: { p: 'Elektroskop musbat zaryadlangan. Uning qalpogʻiga musbat zaryadlangan tayoqcha yaqinlashtiriladi. Bargga nima boʻladi?', o: ['U yanada koʻtariladi', 'U tushadi', 'U aynan oʻzgarmaydi', 'U uzilib tushadi'], e: 'Musbat tayoqcha elektronlarni qalpoqqa tortib, musbat zaryadni bargga itaradi, shuning uchun barg zaryadi — va ogʻishi — ortadi.', h: 'Bir xil ishora: koʻproq ogʻish.' },
  },
  // 4
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The same positively charged electroscope has a negatively charged rod brought near. What happens to the leaf?', o: ['It falls', 'It rises further', 'It stays the same', 'It spins'], e: 'The negative rod pushes electrons down into the leaf, partly cancelling its positive charge, so the leaf drops.', h: 'Opposite sign: less divergence.' },
    uz: { p: 'Oʻsha musbat zaryadlangan elektroskopga manfiy zaryadlangan tayoqcha yaqinlashtiriladi. Bargga nima boʻladi?', o: ['U tushadi', 'U yanada koʻtariladi', 'U oʻzgarmaydi', 'U aylanadi'], e: 'Manfiy tayoqcha elektronlarni bargga itarib, uning musbat zaryadini qisman yoʻqotadi, shuning uchun barg tushadi.', h: 'Qarama-qarshi ishora: kamroq ogʻish.' },
  },
  // 5
  {
    t: 'match', d: 2,
    en: { p: 'A charged electroscope is tested. Match each observation with what it shows.', pairs: [['The leaf rises further as a rod approaches', 'the rod has the same sign of charge'], ['The leaf falls as a charged rod approaches', 'the rod has the opposite sign of charge'], ['The leaf collapses when you touch the cap', 'the charge has flowed through you to earth'], ['The leaf stays up for a long time', 'the air is dry and the insulation is good']], e: 'Only an INCREASE in divergence proves the sign: a fall can also be caused by an uncharged conductor.', h: 'More, less, gone, steady.' },
    uz: { p: 'Zaryadlangan elektroskop sinaladi. Har bir kuzatuvni u koʻrsatadigan narsa bilan moslang.', pairs: [['Tayoqcha yaqinlashganda barg yanada koʻtariladi', 'tayoqcha bir xil ishorali zaryadga ega'], ['Zaryadlangan tayoqcha yaqinlashganda barg tushadi', 'tayoqcha qarama-qarshi ishorali zaryadga ega'], ['Qalpoqqa tekkaningizda barg tushib qoladi', 'zaryad siz orqali yerga oqib ketdi'], ['Barg uzoq vaqt koʻtarilgan holda turadi', 'havo quruq va izolyatsiya yaxshi']], e: 'Faqat ogʻishning ORTISHI ishorani isbotlaydi: tushishga zaryadlanmagan oʻtkazgich ham sabab boʻlishi mumkin.', h: 'Koʻproq, kamroq, yoʻq, barqaror.' },
  },
  // 6
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for charging an electroscope by induction with a negative rod in order.', items: ['Bring the negative rod near the cap (do not touch)', 'Touch the cap with your finger, so electrons flow away to earth', 'Remove your finger while the rod is still near', 'Take the rod away: the electroscope is left positively charged'], e: 'The order matters: if the rod is removed before the finger, the electrons flow back and nothing is left.', h: 'Rod near, earth, unearth, rod away.' },
    uz: { p: 'Manfiy tayoqcha bilan elektroskopni induksiya orqali zaryadlash bosqichlarini tartiblang.', items: ['Manfiy tayoqchani qalpoqqa yaqinlashtirish (tegmasdan)', 'Qalpoqqa barmoq bilan tegish, shunda elektronlar yerga oqib ketadi', 'Tayoqcha hali yaqin turganda barmoqni olish', 'Tayoqchani olib ketish: elektroskop musbat zaryadlangan holda qoladi'], e: 'Tartib muhim: agar tayoqcha barmoqdan oldin olinsa, elektronlar qaytib oqadi va hech narsa qolmaydi.', h: 'Tayoqcha yaqin, yerga ulash, uzish, tayoqcha ketadi.' },
  },
  // 7
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Charging by induction gives the electroscope the opposite sign of charge to the rod.', e: 'True. A negative rod drives electrons away to earth, leaving the electroscope positive.', h: 'Electrons are pushed away.' },
    uz: { p: 'Induksiya orqali zaryadlash elektroskopga tayoqchaga qarama-qarshi ishorali zaryad beradi.', e: 'Toʻgʻri. Manfiy tayoqcha elektronlarni yerga haydaydi va elektroskopni musbat qoldiradi.', h: 'Elektronlar itariladi.' },
  },
  // 8
  {
    t: 'num', a: 20000000000, u: '', d: 2,
    en: { p: 'An electroscope is given a charge of +3.2 nC. How many electrons were removed from it? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 3.2 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 2.0 × 10¹⁰'], e: 'A positive charge means a shortage of electrons; protons never move in a solid.', h: 'n = Q / e.' },
    uz: { p: 'Elektroskopga +3.2 nC zaryad berildi. Undan nechta elektron olib tashlangan? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 3.2 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 2.0 × 10¹⁰'], e: 'Musbat zaryad elektronlar yetishmasligini bildiradi; qattiq jismda protonlar hech qachon harakatlanmaydi.', h: 'n = Q / e.' },
  },
  // 9
  {
    t: 'num', a: -8e-10, u: 'C', d: 2,
    en: { p: 'An electroscope gains 5.0 × 10⁹ extra electrons. What is its charge? (e = 1.6 × 10⁻¹⁹ C)', s: ['Q = −n e', '= −5.0 × 10⁹ × 1.6 × 10⁻¹⁹', '= −8.0 × 10⁻¹⁰ C'], e: 'Extra electrons give a negative charge: −0.8 nC.', h: 'Electrons are negative.' },
    uz: { p: 'Elektroskop 5.0 × 10⁹ ta ortiqcha elektron oladi. Uning zaryadi qancha? (e = 1.6 × 10⁻¹⁹ C)', s: ['Q = −n e', '= −5.0 × 10⁹ × 1.6 × 10⁻¹⁹', '= −8.0 × 10⁻¹⁰ C'], e: 'Ortiqcha elektronlar manfiy zaryad beradi: −0.8 nC.', h: 'Elektronlar manfiy.' },
  },
  // 10
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student explains charging an electroscope by induction with a positive rod. Which line is wrong?', lines: ['The positive rod is held near the cap', 'Touching the cap lets positive charges flow out of the electroscope to earth', 'The finger is removed, then the rod', 'The electroscope is left negatively charged'], e: 'In metals only electrons move. Touching the cap lets ELECTRONS flow UP from earth, attracted by the positive rod, leaving the electroscope negative.', h: 'Which particles can move in a metal?' },
    uz: { p: 'Oʻquvchi musbat tayoqcha bilan elektroskopni induksiya orqali zaryadlashni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Musbat tayoqcha qalpoq yaqinida ushlab turiladi', 'Qalpoqqa tegish musbat zaryadlarning elektroskopdan yerga oqib ketishiga imkon beradi', 'Avval barmoq, soʻng tayoqcha olinadi', 'Elektroskop manfiy zaryadlangan holda qoladi'], e: 'Metallarda faqat elektronlar harakatlanadi. Qalpoqqa tegish musbat tayoqcha tortgan ELEKTRONLARNING yerdan YUQORIGA oqishiga imkon beradi va elektroskopni manfiy qoldiradi.', h: 'Metallda qaysi zarralar harakatlana oladi?' },
  },
  // 11
  {
    t: 'fill', a: 20, u: '', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A charge of 3.2 × 10⁻¹⁸ C is made up of ___ electron charges.', e: 'n = 3.2 × 10⁻¹⁸ / 1.6 × 10⁻¹⁹ = 20.', h: 'n = Q / e.' },
    uz: { p: 'Gapni toʻldiring.', sen: '3.2 × 10⁻¹⁸ C zaryad ___ ta elektron zaryadidan iborat.', e: 'n = 3.2 × 10⁻¹⁸ / 1.6 × 10⁻¹⁹ = 20.', h: 'n = Q / e.' },
  },
  // 12
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'You touch the cap of a charged electroscope with a metal spoon held in your hand. The leaf falls at once. What does this show?', o: ['The spoon is a conductor: charge flowed through it and you to earth', 'The spoon is an insulator', 'The spoon was positively charged', 'The electroscope is broken'], e: 'An insulator would not let the charge escape, and the leaf would stay up. This makes the electroscope a simple conductor tester.', h: 'Could the charge escape?' },
    uz: { p: 'Zaryadlangan elektroskop qalpogʻiga qoʻlingizdagi metall qoshiq bilan tegasiz. Barg darhol tushadi. Bu nimani koʻrsatadi?', o: ['Qoshiq oʻtkazgich: zaryad u va siz orqali yerga oqdi', 'Qoshiq izolyator', 'Qoshiq musbat zaryadlangan edi', 'Elektroskop buzilgan'], e: 'Izolyator zaryadni chiqarib yubormas edi va barg koʻtarilgan holda qolardi. Bu elektroskopni oddiy oʻtkazgich sinagichiga aylantiradi.', h: 'Zaryad chiqib keta oldimi?' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A charged electroscope slowly loses its charge on a damp day. Why?', o: ['Charge leaks away through moisture on the insulator and in the air', 'The gold leaf evaporates', 'The charge turns into heat', 'The case absorbs the charge'], e: 'Water films conduct slightly. A dry day — and a clean, dry insulating stopper — let an electroscope hold its charge for a long time.', h: 'Water conducts a little.' },
    uz: { p: 'Zaryadlangan elektroskop nam kunda asta-sekin zaryadini yoʻqotadi. Nima uchun?', o: ['Zaryad izolyatordagi va havodagi namlik orqali oqib ketadi', 'Oltin barg bugʻlanadi', 'Zaryad issiqlikka aylanadi', 'Korpus zaryadni yutadi'], e: 'Suv qatlamlari biroz oʻtkazadi. Quruq kun — va toza, quruq izolyatsiyalovchi tiqin — elektroskopga zaryadini uzoq ushlab turishga imkon beradi.', h: 'Suv biroz oʻtkazadi.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A radioactive source placed near a charged electroscope makes the leaf fall. Why?', o: ['The radiation ionises the air, making it conduct, so the charge leaks away', 'The radiation adds electrons', 'The radiation heats the leaf', 'The radiation is magnetic'], e: 'Ions of both signs are created; ions of the opposite sign are drawn to the electroscope and neutralise it. Early scientists used this to measure radiation.', h: 'Ionised air conducts.' },
    uz: { p: 'Zaryadlangan elektroskop yoniga qoʻyilgan radioaktiv manba bargni tushiradi. Nima uchun?', o: ['Nurlanish havoni ionlashtirib, uni oʻtkazuvchan qiladi, shuning uchun zaryad oqib ketadi', 'Nurlanish elektron qoʻshadi', 'Nurlanish bargni isitadi', 'Nurlanish magnitli'], e: 'Ikkala ishorali ionlar hosil boʻladi; qarama-qarshi ishorali ionlar elektroskopga tortilib, uni neytrallaydi. Ilk olimlar nurlanishni oʻlchash uchun shundan foydalangan.', h: 'Ionlashgan havo oʻtkazadi.' },
  },
  // 15
  {
    t: 'num', a: 10000000000, u: '', d: 2,
    en: { p: 'How many electrons must be removed from a neutral electroscope to give it a charge of +1.6 nC? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 1.6 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 1.0 × 10¹⁰'], e: 'Ten billion electrons — a tiny fraction of the electrons in the metal.', h: 'n = Q / e.' },
    uz: { p: 'Neytral elektroskopga +1.6 nC zaryad berish uchun undan nechta elektron olib tashlanishi kerak? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = Q / e', '= 1.6 × 10⁻⁹ / 1.6 × 10⁻¹⁹', '= 1.0 × 10¹⁰'], e: 'Oʻn milliard elektron — metalldagi elektronlarning juda kichik qismi.', h: 'n = Q / e.' },
  },
  // 16
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A gold-leaf electroscope measures the exact charge in coulombs.', e: 'False. It shows whether charge is present and roughly how much. A coulombmeter is used to measure charge precisely.', h: 'Detector, not meter.' },
    uz: { p: 'Oltin bargli elektroskop zaryadni kulonlarda aniq oʻlchaydi.', e: 'Notoʻgʻri. U zaryad bor-yoʻqligini va taxminan qanchaligini koʻrsatadi. Zaryadni aniq oʻlchash uchun kulonmetr ishlatiladi.', h: 'Detektor, oʻlchagich emas.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the leaf made of gold, beaten extremely thin?', o: ['It is very light, so a small force moves it, and gold conducts well and does not corrode', 'Gold is magnetic', 'Gold attracts charge from the air', 'Gold is the cheapest metal'], e: 'Gold can be beaten to under a micrometre thick. Modern versions often use thin aluminium foil instead.', h: 'Light and conducting.' },
    uz: { p: 'Nima uchun barg juda yupqa qilib yoyilgan oltindan yasaladi?', o: ['U juda yengil, shuning uchun kichik kuch uni harakatlantiradi, oltin esa yaxshi oʻtkazadi va zanglamaydi', 'Oltin magnitli', 'Oltin havodan zaryad tortadi', 'Oltin eng arzon metall'], e: 'Oltinni bir mikrometrdan yupqaroq qilib yoyish mumkin. Zamonaviy variantlarda koʻpincha buning oʻrniga yupqa alyuminiy folga ishlatiladi.', h: 'Yengil va oʻtkazuvchan.' },
  },
  // 18
  {
    t: 'num', a: 2e-10, u: 'A', d: 3,
    en: { p: 'An electroscope holding 4.0 nC loses all its charge in 20 s through damp air. What is the average leakage current?', s: ['I = Q / t', '= 4.0 × 10⁻⁹ / 20', '= 2.0 × 10⁻¹⁰ A'], e: 'A fraction of a nanoamp — far too small for an ordinary ammeter, but enough to empty an electroscope.', h: 'I = Q / t.' },
    uz: { p: '4.0 nC zaryadli elektroskop nam havo orqali butun zaryadini 20 s da yoʻqotadi. Oʻrtacha oqish toki qancha?', s: ['I = Q / t', '= 4.0 × 10⁻⁹ / 20', '= 2.0 × 10⁻¹⁰ A'], e: 'Nanoamperning bir qismi — oddiy ampermetr uchun juda kichik, lekin elektroskopni boʻshatish uchun yetarli.', h: 'I = Q / t.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In 1912 Victor Hess carried electroscopes up in a balloon and found they discharged faster at high altitude. What did this lead to?', o: ['The discovery of cosmic rays — ionising radiation arriving from space', 'The discovery of the electron', 'Proof that air is a perfect insulator', 'The invention of the battery'], e: 'If the radiation came from the ground, it should have weakened with height. Instead it grew, so it had to come from above.', h: 'More ionisation higher up.' },
    uz: { p: '1912 yilda Viktor Gess elektroskoplarni havo sharida yuqoriga olib chiqdi va ular katta balandlikda tezroq zaryadsizlanishini aniqladi. Bu nimaga olib keldi?', o: ['Kosmik nurlar — koinotdan keladigan ionlashtiruvchi nurlanish kashf etilishiga', 'Elektron kashf etilishiga', 'Havo mukammal izolyator ekanining isbotiga', 'Batareya ixtiro qilinishiga'], e: 'Agar nurlanish yerdan kelganida, u balandlik bilan kuchsizlanishi kerak edi. Buning oʻrniga u ortdi, demak u yuqoridan kelishi kerak edi.', h: 'Yuqorida koʻproq ionlanish.' },
  },
  // 20
  {
    t: 'num', a: -6, u: 'nC', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: two identical metal spheres on insulating stands are used. One reads −12 nC on a coulombmeter; the other is neutral. They are touched together, then separated. What should each now read?', s: ['Total charge = −12 + 0 = −12 nC', 'Identical spheres share it equally: −12 / 2', '= −6 nC each'], e: 'Checking that the two readings add up to the original total is a test of conservation of charge.', h: 'Share the total equally.' },
    uz: { p: 'Amaliy: izolyatsiyalovchi tayanchlardagi ikkita bir xil metall shar ishlatiladi. Biri kulonmetrda −12 nC koʻrsatadi; ikkinchisi neytral. Ular bir-biriga tekkizilib, soʻng ajratiladi. Har biri endi qancha koʻrsatishi kerak?', s: ['Umumiy zaryad = −12 + 0 = −12 nC', 'Bir xil sharlar uni teng boʻlishadi: −12 / 2', '= har biri −6 nC'], e: 'Ikki koʻrsatkich yigʻindisi dastlabki umumiy zaryadga teng ekanini tekshirish — zaryadning saqlanish qonunini sinash.', h: 'Umumiy zaryadni teng boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: before each trial, you touch both spheres to an earthed wire. Why?', o: ['To remove any leftover charge, so each trial starts from a known zero', 'To charge them both positively', 'To warm them up', 'To make them magnetic'], e: 'Leftover charge from a previous trial would change the shared total and spoil the test of conservation of charge.', h: 'Start from zero.' },
    uz: { p: 'Amaliy: har bir sinovdan oldin ikkala sharni yerga ulangan simga tekkizasiz. Nima uchun?', o: ['Har qanday qolgan zaryadni olib tashlash uchun, shunda har bir sinov maʼlum noldan boshlanadi', 'Ikkalasini musbat zaryadlash uchun', 'Ularni isitish uchun', 'Ularni magnitlash uchun'], e: 'Oldingi sinovdan qolgan zaryad boʻlinadigan umumiy zaryadni oʻzgartirib, zaryadning saqlanishini sinashni buzardi.', h: 'Noldan boshlang.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The cap, rod and leaf of an electroscope are made of metal so that charge can spread over them.', e: 'True. They must conduct, while the stopper holding the rod must insulate it from the case.', h: 'Conductors inside, insulator round them.' },
    uz: { p: 'Elektroskopning qalpogʻi, sterjeni va bargi zaryad ular boʻylab tarqalishi uchun metalldan yasalgan.', e: 'Toʻgʻri. Ular oʻtkazuvchan boʻlishi kerak, sterjenni ushlab turuvchi tiqin esa uni korpusdan izolyatsiya qilishi kerak.', h: 'Ichida oʻtkazgichlar, atrofida izolyator.' },
  },
  // 23
  {
    t: 'num', a: 5, u: 'nC', d: 2,
    en: { p: 'A tiny current of 0.50 nA flows onto an electroscope for 10 s. How much charge does it gain?', s: ['Q = I t', '= 0.50 nA × 10 s', '= 5 nC'], e: 'Enough to give a clear deflection of the leaf.', h: 'Q = I t.' },
    uz: { p: 'Elektroskopga 10 s davomida 0.50 nA kichik tok oqadi. U qancha zaryad oladi?', s: ['Q = I t', '= 0.50 nA × 10 s', '= 5 nC'], e: 'Bargning aniq ogʻishini berish uchun yetarli.', h: 'Q = I t.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'To find the sign of charge on a rod, which electroscope test is reliable?', o: ['Charge the electroscope with a known sign; if the rod makes the leaf rise further, it has the same sign', 'Bring the rod near an uncharged electroscope and see if the leaf moves', 'See whether the leaf falls when the rod approaches', 'Weigh the rod'], e: 'Any charged rod makes an uncharged electroscope’s leaf rise, and a leaf can fall for an uncharged conductor too. Only increased divergence proves like charge.', h: 'Look for increased divergence.' },
    uz: { p: 'Tayoqcha zaryadining ishorasini topish uchun qaysi elektroskop sinovi ishonchli?', o: ['Elektroskopni maʼlum ishora bilan zaryadlash; agar tayoqcha bargni yanada koʻtarsa, u bir xil ishoraga ega', 'Tayoqchani zaryadlanmagan elektroskopga yaqinlashtirib, barg harakatlanishini kuzatish', 'Tayoqcha yaqinlashganda barg tushishini kuzatish', 'Tayoqchani tortish'], e: 'Har qanday zaryadlangan tayoqcha zaryadlanmagan elektroskop bargini koʻtaradi, barg esa zaryadlanmagan oʻtkazgich uchun ham tushishi mumkin. Faqat ogʻishning ortishi bir xil zaryadni isbotlaydi.', h: 'Ogʻishning ortishini qidiring.' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Bringing a charged rod near (but not touching) an uncharged electroscope makes its leaf rise.', e: 'True. The rod pushes or pulls electrons along the metal, separating charge so that the leaf and rod end become charged — this is induction.', h: 'Induced charge separation.' },
    uz: { p: 'Zaryadlangan tayoqchani zaryadlanmagan elektroskopga yaqinlashtirish (tegmasdan) uning bargini koʻtaradi.', e: 'Toʻgʻri. Tayoqcha metall boʻylab elektronlarni itaradi yoki tortadi va zaryadlarni ajratadi, shunda barg va sterjen uchi zaryadlanadi — bu induksiya.', h: 'Induksiyalangan zaryad ajralishi.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'When the charged rod in the last question is taken away without anything touching the cap, what happens to the leaf?', o: ['It falls back, because the separated charges spread out evenly again', 'It stays up permanently', 'It rises further', 'It becomes magnetised'], e: 'No charge was added or removed — it was only pushed around. Without the rod, it returns to an even, neutral spread.', h: 'Nothing was added or removed.' },
    uz: { p: 'Oldingi savoldagi zaryadlangan tayoqcha qalpoqqa hech narsa tegmasdan olib ketilsa, bargga nima boʻladi?', o: ['U qaytib tushadi, chunki ajralgan zaryadlar yana bir tekis tarqaladi', 'U doimiy koʻtarilgan holda qoladi', 'U yanada koʻtariladi', 'U magnitlanadi'], e: 'Hech qanday zaryad qoʻshilmadi yoki olinmadi — u faqat surildi. Tayoqchasiz u yana bir tekis, neytral taqsimotga qaytadi.', h: 'Hech narsa qoʻshilmadi yoki olinmadi.' },
  },
]);

export const eElectroscope: Lesson = {
  id: 'e-electroscope',
  title: 'The Gold-Leaf Electroscope',
  tagline: 'Seeing charge with a sliver of gold',
  level: 2,
  hook: 'A strip of gold leaf thinner than a cell, hanging inside a glass jar, lifts like a tiny wing when a charged comb comes near — without being touched. What pushes it?',
  teaser: 'Next time: the invisible fields around charges, and electric potential.',
  concepts: [
    { heading: 'How it works', body: 'A metal **cap**, **rod** and thin **gold leaf** are insulated from the case. Charge on the electroscope spreads over the rod and leaf; **like charges repel**, so the leaf lifts away from the rod. More charge, bigger deflection.' },
    { heading: 'Testing a charge', body: 'Charge the electroscope with a known sign. A rod of the **same sign** makes the leaf **rise further**; a rod of opposite sign (or an uncharged conductor) makes it **fall**. Only an **increase** proves the sign. Touching the cap with a conductor discharges it.' },
    { heading: 'Charging by induction', body: 'Bring a charged rod near, touch the cap to **earth**, remove the earth, then remove the rod. Electrons have flowed to or from earth, so the electroscope keeps a charge **opposite** to the rod’s — without the rod touching it.' },
    { heading: 'Counting charge', body: 'Charge comes in units of **e = 1.6 × 10⁻¹⁹ C**: **Q = ne**. A positive electroscope has lost electrons; a negative one has gained them. Leakage through damp air or ionised air (from radiation) makes the leaf slowly fall.' },
  ],
  formulas: [
    {
      name: 'Charge from number of electrons',
      expr: 'Q = n e',
      vars: [
        { sym: 'Q', meaning: 'charge', unit: 'C' },
        { sym: 'n', meaning: 'number of electrons gained or lost', unit: '' },
        { sym: 'e', meaning: 'elementary charge, 1.6 × 10⁻¹⁹ C', unit: 'C' },
      ],
      note: 'Charge is conserved: identical conductors that touch share their total equally.',
    },
  ],
  visual: { kind: 'charges', caption: 'Like charges repel and unlike charges attract. In an electroscope, the leaf and rod carry like charges and push apart.' },
  worked: {
    title: 'Charging by induction',
    steps: ['A negative rod is held near the cap: electrons are pushed down to the leaf', 'Touching the cap lets those electrons escape to earth', 'Remove the finger, then the rod', 'The electroscope is left positive; e.g. +3.2 nC means 2.0 × 10¹⁰ electrons were lost'],
  },
  objectives: ['Explain how a gold-leaf electroscope detects charge', 'Use an electroscope to test the sign of a charge and to tell conductors from insulators', 'Describe charging by induction and use Q = ne'],
  realWorld: 'Electroscopes carried on balloon flights in 1912 revealed cosmic rays — radiation from space that is still studied with huge detectors today.',
  questions: scopeQs.questions,
  review: ['Like charges on leaf and rod repel: the leaf rises.', 'Same-sign rod: leaf rises further; only this proves the sign.', 'Induction: rod near, earth, unearth, remove rod — opposite charge left.', 'Q = ne; charge is conserved and shared between identical conductors.'],
};

export const eElectroscopeUz: LessonPack = {
  c: [
    ['U qanday ishlaydi', 'Metall **qalpoq**, **sterjen** va yupqa **oltin barg** korpusdan izolyatsiya qilingan. Elektroskopdagi zaryad sterjen va barg boʻylab tarqaladi; **bir xil zaryadlar itarishadi**, shuning uchun barg sterjendan uzoqlashadi. Koʻproq zaryad — kattaroq ogʻish.'],
    ['Zaryadni sinash', 'Elektroskopni maʼlum ishora bilan zaryadlang. **Bir xil ishorali** tayoqcha bargni **yanada koʻtaradi**; qarama-qarshi ishorali tayoqcha (yoki zaryadlanmagan oʻtkazgich) uni **tushiradi**. Faqat **ortish** ishorani isbotlaydi. Qalpoqqa oʻtkazgich bilan tegish uni zaryadsizlantiradi.'],
    ['Induksiya orqali zaryadlash', 'Zaryadlangan tayoqchani yaqinlashtiring, qalpoqni **yerga** ulang, yerdan uzing, soʻng tayoqchani olib keting. Elektronlar yerga yoki yerdan oqqan, shuning uchun elektroskop tayoqcha unga tegmasdan tayoqchanikiga **qarama-qarshi** zaryadni saqlab qoladi.'],
    ['Zaryadni sanash', 'Zaryad **e = 1.6 × 10⁻¹⁹ C** birliklarida keladi: **Q = ne**. Musbat elektroskop elektron yoʻqotgan; manfiysi esa olgan. Nam havo yoki ionlashgan havo (nurlanishdan) orqali oqish bargni asta-sekin tushiradi.'],
  ],
  f: [{ n: 'Elektronlar sonidan zaryad', v: ['zaryad', 'olingan yoki yoʻqotilgan elektronlar soni', 'elementar zaryad, 1.6 × 10⁻¹⁹ C'], note: 'Zaryad saqlanadi: tegishgan bir xil oʻtkazgichlar umumiy zaryadni teng boʻlishadi.' }],
  cap: 'Bir xil zaryadlar itarishadi, turli zaryadlar tortishadi. Elektroskopda barg va sterjen bir xil zaryadga ega va bir-biridan uzoqlashadi.',
  w: { t: 'Induksiya orqali zaryadlash', s: ['Manfiy tayoqcha qalpoq yaqinida ushlab turiladi: elektronlar bargga itariladi', 'Qalpoqqa tegish bu elektronlarning yerga chiqib ketishiga imkon beradi', 'Avval barmoqni, soʻng tayoqchani oling', 'Elektroskop musbat qoladi; masalan, +3.2 nC 2.0 × 10¹⁰ elektron yoʻqotilganini bildiradi'] },
  obj: ['Oltin bargli elektroskop zaryadni qanday aniqlashini tushuntirish', 'Zaryad ishorasini sinash va oʻtkazgichlarni izolyatorlardan farqlash uchun elektroskopdan foydalanish', 'Induksiya orqali zaryadlashni tavsiflash va Q = ne dan foydalanish'],
  rw: '1912 yilda havo shari parvozlarida olib chiqilgan elektroskoplar kosmik nurlarni — bugungi kunda ham ulkan detektorlar bilan oʻrganiladigan koinotdan kelayotgan nurlanishni ochib berdi.',
  r: ['Barg va sterjendagi bir xil zaryadlar itarishadi: barg koʻtariladi.', 'Bir xil ishorali tayoqcha: barg yanada koʻtariladi; faqat bu ishorani isbotlaydi.', 'Induksiya: tayoqcha yaqin, yerga ulash, uzish, tayoqchani olish — qarama-qarshi zaryad qoladi.', 'Q = ne; zaryad saqlanadi va bir xil oʻtkazgichlar orasida boʻlinadi.'],
  hk: 'Hujayradan yupqa oltin barg tasmasi shisha idish ichida osilib turibdi — zaryadlangan taroq yaqinlashganda u kichkina qanot kabi koʻtariladi, hech narsa unga tegmasdan. Uni nima itaradi?',
  tz: 'Keyingi safar: zaryadlar atrofidagi koʻrinmas maydonlar va elektr potensiali.',
  q: scopeQs.uz,
};

export const NEW_ELEC_1 = [
  { unitId: 'electricity-u1', lesson: eStaticUses, uz: eStaticUsesUz, title: 'Statik elektrdan foydalanish', tagline: 'Zarralarni elektr kuchlar bilan yoʻnaltirish', prediction: { en: 'Paint is sprayed at a car and somehow coats the far side too. What do you think makes the paint curl round?', uz: 'Mashinaga boʻyoq purkaladi va u qandaydir tarzda narigi tomonni ham qoplaydi. Sizningcha, boʻyoqning egilib oʻtishiga nima sabab boʻladi?' } },
  { unitId: 'electricity-u1', lesson: eStaticDangers, uz: eStaticDangersUz, title: 'Statik elektr xavflari', tagline: 'Uchqunlar, chaqmoq va qanday xavfsiz qolish', prediction: { en: 'Before an aircraft is refuelled, a cable is clipped between the plane and the tanker. Why do you think this is done?', uz: 'Samolyotga yoqilgʻi quyishdan oldin samolyot va tashuvchi mashina orasiga kabel ulanadi. Sizningcha, bu nima uchun qilinadi?' } },
  { unitId: 'electricity-u1', lesson: eElectroscope, uz: eElectroscopeUz, title: 'Oltin bargli elektroskop', tagline: 'Zaryadni oltin parchasi bilan koʻrish', prediction: { en: 'A charged comb is brought near the top of a jar with a thin gold leaf inside, without touching it. Do you think the leaf will move?', uz: 'Zaryadlangan taroq ichida yupqa oltin barg bor idishning yuqori qismiga tegmasdan yaqinlashtiriladi. Sizningcha, barg harakatlanadimi?' } },
];
