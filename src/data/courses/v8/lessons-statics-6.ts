import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Statics batch 6 (unit “Levers, Couples and Stability”): finding a centre of mass, calculating one, types of equilibrium. */

// ─────────────────────────────── Finding the Centre of Mass ───────────────────────────────

const findQs = bank('s-com-find', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is the centre of mass of an object?', o: ['The point where its whole weight can be taken to act', 'The heaviest part of the object', 'Always the geometric middle of the object', 'The point where it touches the ground'], e: 'Gravity pulls on every particle, but the total effect is the same as one force acting at the centre of mass.', h: 'Where does the weight effectively act?' },
    uz: { p: 'Jismning massa markazi nima?', o: ['Uning butun ogʻirligi taʼsir etadi deb hisoblash mumkin boʻlgan nuqta', 'Jismning eng ogʻir qismi', 'Doim jismning geometrik oʻrtasi', 'U yerga tegadigan nuqta'], e: 'Gravitatsiya har bir zarrachani tortadi, lekin umumiy taʼsir massa markazida taʼsir etuvchi bitta kuch bilan bir xil.', h: 'Ogʻirlik amalda qayerda taʼsir etadi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An object hanging freely from a single point always comes to rest with its centre of mass directly below that point.', e: 'True. If the centre of mass were to one side, its weight would have a moment about the point and the object would swing until that moment became zero.', h: 'When does the weight have no moment about the pivot?' },
    uz: { p: 'Bitta nuqtadan erkin osilgan jism har doim massa markazi oʻsha nuqtaning toʻgʻri ostida boʻlgan holda tinchlanadi.', e: 'Toʻgʻri. Agar massa markazi yon tomonda boʻlsa, uning ogʻirligi nuqtaga nisbatan momentga ega boʻlardi va jism bu moment nolga teng boʻlguncha tebranardi.', h: 'Ogʻirlik qachon tayanch nuqtaga nisbatan momentga ega boʻlmaydi?' },
  },
  {
    t: 'order', d: 1,
    en: { p: 'Put the steps of the plumb-line method for a flat card in order.', items: ['Make a small hole near the edge of the card', 'Hang the card and a plumb line from a pin through the hole', 'Mark the line of the plumb line on the card', 'Repeat from a second hole well away from the first', 'The centre of mass is where the two lines cross'], e: 'Each line passes through the centre of mass, so two lines meet exactly there. A third line is a useful check.', h: 'Each hanging gives one line through the centre of mass.' },
    uz: { p: 'Yassi karton uchun shoqul usuli bosqichlarini tartiblang.', items: ['Kartonning chetiga yaqin kichik teshik ochish', 'Kartonni va shoqulni teshikdan oʻtgan toʻgʻnogʻichga osish', 'Kartonda shoqul chizigʻini belgilash', 'Birinchisidan uzoqroqdagi ikkinchi teshikdan takrorlash', 'Massa markazi ikki chiziq kesishgan joyda'], e: 'Har bir chiziq massa markazi orqali oʻtadi, shuning uchun ikki chiziq aynan oʻsha joyda kesishadi. Uchinchi chiziq foydali tekshiruv.', h: 'Har bir osish massa markazi orqali oʻtgan bitta chiziq beradi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a plumb line used when finding the centre of mass of a hanging card?', o: ['It shows the exact vertical line through the pivot, on which the centre of mass lies', 'It makes the card heavier', 'It stops the card swinging', 'It measures the card’s mass'], e: 'A plumb line hangs truly vertical. The centre of mass of the freely hanging card lies on this vertical line through the pin.', h: 'What does a weight on a string always show?' },
    uz: { p: 'Osilgan kartonning massa markazini topishda nima uchun shoquldan foydalaniladi?', o: ['U tayanch nuqta orqali oʻtgan aniq vertikal chiziqni koʻrsatadi, massa markazi shu chiziqda yotadi', 'U kartonni ogʻirlashtiradi', 'U kartonning tebranishini toʻxtatadi', 'U karton massasini oʻlchaydi'], e: 'Shoqul aniq vertikal osiladi. Erkin osilgan kartonning massa markazi toʻgʻnogʻich orqali oʻtgan shu vertikal chiziqda yotadi.', h: 'Ipdagi yuk doim nimani koʻrsatadi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Where is the centre of mass of a uniform ring (like a bangle)?', o: ['At the centre of the ring, where there is no material at all', 'On the ring, at its heaviest point', 'At the bottom of the ring', 'It does not have one'], e: 'The centre of mass need not be inside the material. For a symmetric ring it is at the empty centre.', h: 'Use symmetry.' },
    uz: { p: 'Bir jinsli halqaning (bilaguzuk kabi) massa markazi qayerda?', o: ['Halqa markazida, u yerda umuman material yoʻq', 'Halqada, uning eng ogʻir nuqtasida', 'Halqaning pastida', 'Uning massa markazi yoʻq'], e: 'Massa markazi material ichida boʻlishi shart emas. Simmetrik halqa uchun u boʻsh markazda.', h: 'Simmetriyadan foydalaning.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The centre of mass of any object must be somewhere inside the material of the object.', e: 'False. A ring, a boomerang, a horseshoe and a high-jumper arching over the bar all have their centre of mass outside the material.', h: 'Think of a ring or a boomerang.' },
    uz: { p: 'Har qanday jismning massa markazi jism materialining ichida boʻlishi kerak.', e: 'Notoʻgʻri. Halqa, bumerang, taqa va planka ustidan egilib sakrayotgan sportchi — hammasining massa markazi material tashqarisida.', h: 'Halqa yoki bumerangni oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Where is the centre of mass of a uniform rectangular sheet?', o: ['Where its diagonals cross', 'At one corner', 'Halfway along one edge', 'At the point it is hung from'], e: 'By symmetry it lies on both lines of symmetry, which meet where the diagonals cross.', h: 'Use the lines of symmetry.' },
    uz: { p: 'Bir jinsli toʻrtburchak varaqning massa markazi qayerda?', o: ['Diagonallari kesishgan joyda', 'Bir burchagida', 'Bir tomonining oʻrtasida', 'U osilgan nuqtada'], e: 'Simmetriyaga koʻra u ikkala simmetriya chizigʻida yotadi, ular diagonallar kesishgan joyda uchrashadi.', h: 'Simmetriya chiziqlaridan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A uniform object has a line of symmetry. What can you say about its centre of mass?', o: ['It lies somewhere on that line of symmetry', 'It lies at one end of the line', 'It lies off the line', 'It cannot be found'], e: 'Equal masses on either side of the line balance, so the centre of mass must be on the line. Two lines of symmetry pin it down completely.', h: 'Mirror images balance.' },
    uz: { p: 'Bir jinsli jismning simmetriya chizigʻi bor. Uning massa markazi haqida nima deyish mumkin?', o: ['U oʻsha simmetriya chizigʻining qayeridadir yotadi', 'U chiziqning bir uchida yotadi', 'U chiziqdan tashqarida yotadi', 'Uni topib boʻlmaydi'], e: 'Chiziqning ikki tomonidagi teng massalar muvozanatlashadi, shuning uchun massa markazi chiziqda boʻlishi kerak. Ikki simmetriya chizigʻi uni toʻliq aniqlaydi.', h: 'Koʻzgu tasvirlari muvozanatlashadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How can you find the centre of mass of a long stick quickly, without a plumb line?', o: ['Balance it on one finger: the centre of mass is directly above the balance point', 'Measure its length and halve it, whatever its shape', 'Weigh it', 'Hang it from one end'], e: 'At balance, the weight has no moment about your finger, so the centre of mass is directly above it. This works even for a stick that is thicker at one end.', h: 'When does the stick not tip?' },
    uz: { p: 'Shoqulsiz uzun tayoqning massa markazini qanday tez topish mumkin?', o: ['Uni bir barmoqda muvozanatlash: massa markazi muvozanat nuqtasining toʻgʻri ustida', 'Shaklidan qatʼi nazar uzunligini oʻlchab, ikkiga boʻlish', 'Uni tortish', 'Uni bir uchidan osish'], e: 'Muvozanatda ogʻirlik barmogʻingizga nisbatan momentga ega emas, shuning uchun massa markazi uning toʻgʻri ustida. Bu bir uchi yoʻgʻonroq tayoq uchun ham ishlaydi.', h: 'Tayoq qachon agʻdarilmaydi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'For a baseball bat, which is thicker at one end, the balance point is closer to the thick end than to the thin end.', e: 'True. More mass is near the thick end, so the centre of mass — and the balance point — shifts towards it.', h: 'Where is most of the mass?' },
    uz: { p: 'Bir uchi yoʻgʻonroq beysbol tayogʻining muvozanat nuqtasi ingichka uchidan koʻra yoʻgʻon uchiga yaqinroq.', e: 'Toʻgʻri. Massaning koʻp qismi yoʻgʻon uchga yaqin, shuning uchun massa markazi — va muvozanat nuqtasi — unga qarab siljiydi.', h: 'Massaning koʻp qismi qayerda?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'You find the centre of mass of a card using two holes, then add a third hole and hang it again. The third line misses the crossing point by 3 mm. What does this tell you?', o: ['There is some measurement error; the true centre lies near the small triangle the three lines form', 'The centre of mass moved', 'The card has no centre of mass', 'The method only works with two holes'], e: 'In a perfect experiment all three lines would meet at one point. The small triangle shows the size of the uncertainty — friction at the pin or a thick pencil line.', h: 'Three lines should meet at one point.' },
    uz: { p: 'Kartonning massa markazini ikki teshik yordamida topasiz, soʻng uchinchi teshik ochib, yana osasiz. Uchinchi chiziq kesishish nuqtasidan 3 mm chetga oʻtadi. Bu nimani bildiradi?', o: ['Biroz oʻlchash xatosi bor; haqiqiy markaz uch chiziq hosil qilgan kichik uchburchak yaqinida', 'Massa markazi siljigan', 'Kartonning massa markazi yoʻq', 'Usul faqat ikki teshik bilan ishlaydi'], e: 'Mukammal tajribada uchala chiziq bitta nuqtada kesishardi. Kichik uchburchak noaniqlik kattaligini koʻrsatadi — toʻgʻnogʻichdagi ishqalanish yoki yoʻgʻon qalam chizigʻi.', h: 'Uch chiziq bitta nuqtada kesishishi kerak.' },
  },
  {
    t: 'spot', a: 2, d: 2,
    en: { p: 'A student describes finding the centre of mass of an L-shaped card. Which line is wrong?', lines: ['I hung the card from a pin near one corner, with a plumb line from the same pin', 'I drew along the plumb line, then repeated from another corner', 'The lines crossed outside the card, so I must have made a mistake', 'The centre of mass of an L-shape can lie in the empty corner region'], e: 'An L-shape’s centre of mass can be outside the material, in the “missing” corner. Lines crossing there are a correct result, not a mistake.', h: 'Must a centre of mass be inside the material?' },
    uz: { p: 'Oʻquvchi L shaklidagi kartonning massa markazini topishni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Kartonni bir burchagi yaqinidagi toʻgʻnogʻichga, oʻsha toʻgʻnogʻichdan shoqul bilan birga osdim', 'Shoqul boʻylab chizdim, soʻng boshqa burchakdan takrorladim', 'Chiziqlar karton tashqarisida kesishdi, demak men xato qilgan boʻlsam kerak', 'L shaklining massa markazi boʻsh burchak sohasida yotishi mumkin'], e: 'L shaklining massa markazi material tashqarisida, “yetishmayotgan” burchakda boʻlishi mumkin. U yerda kesishgan chiziqlar xato emas, toʻgʻri natija.', h: 'Massa markazi material ichida boʻlishi shartmi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A high jumper using the “Fosbury flop” arches over the bar. Why can this help?', o: ['Their centre of mass can pass below the bar while their body goes over it', 'It makes them lighter', 'It increases gravity on the bar', 'It moves the bar higher'], e: 'Arching moves the centre of mass outside the body, below the curve of the back, so less height must be gained for the same bar.', h: 'Where is the centre of mass of an arched body?' },
    uz: { p: '“Fosberi flop” usulidagi balandlikka sakrovchi planka ustidan egilib oʻtadi. Bu nima uchun yordam berishi mumkin?', o: ['Tanasi planka ustidan oʻtar ekan, massa markazi planka ostidan oʻtishi mumkin', 'Bu uni yengillashtiradi', 'Bu plankadagi gravitatsiyani oshiradi', 'Bu plankani balandroq koʻtaradi'], e: 'Egilish massa markazini tanadan tashqariga, orqa egriligi ostiga suradi, shuning uchun bir xil planka uchun kamroq balandlikka koʻtarilish kerak.', h: 'Egilgan tananing massa markazi qayerda?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each uniform shape with the position of its centre of mass.', pairs: [['Rectangle', 'where the diagonals cross'], ['Circle or ring', 'at the centre'], ['Rod', 'at its midpoint'], ['Triangle', 'where the lines from each corner to the middle of the opposite side cross']], e: 'Symmetry fixes the first three; for a triangle, each median divides it into two equal areas, so the centre lies on all three medians.', h: 'Use symmetry or balance lines.' },
    uz: { p: 'Har bir bir jinsli shaklni massa markazining joylashuvi bilan moslang.', pairs: [['Toʻrtburchak', 'diagonallar kesishgan joyda'], ['Doira yoki halqa', 'markazda'], ['Sterjen', 'oʻrtasida'], ['Uchburchak', 'har bir uchidan qarama-qarshi tomon oʻrtasigacha chiziqlar kesishgan joyda']], e: 'Simmetriya birinchi uchtasini aniqlaydi; uchburchakda har bir mediana uni teng yuzali ikki qismga boʻladi, shuning uchun markaz uchala medianada yotadi.', h: 'Simmetriya yoki muvozanat chiziqlaridan foydalaning.' },
  },
  {
    t: 'fill', a: 50, u: 'cm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A uniform metre rule balances on a knife edge at the ___ cm mark.', e: 'A uniform rule has its centre of mass at its midpoint: 50 cm.', h: 'Midpoint of a uniform rod.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir jinsli metrli chizgʻich pichoq qirrasida ___ sm belgisida muvozanatlashadi.', e: 'Bir jinsli chizgʻichning massa markazi uning oʻrtasida: 50 sm.', h: 'Bir jinsli sterjen oʻrtasi.' },
  },
  {
    t: 'num', a: 45, u: 'cm', d: 3,
    en: { p: 'A metre rule with a 20 g lump of putty stuck at the 0 cm end balances at the 45 cm mark. Where would it balance with the putty removed?', s: ['Without the putty a uniform rule balances at its midpoint', 'midpoint = 100 / 2', '= 50 cm (the putty pulled the balance point 5 cm towards it, to 45 cm)'], e: 'The putty shifts the centre of mass towards itself; remove it and the rule balances at 50 cm again.', h: 'Where is the centre of mass of a uniform rule?' },
    uz: { p: '0 sm uchiga 20 g plastilin yopishtirilgan metrli chizgʻich 45 sm belgisida muvozanatlashadi. Plastilin olib tashlansa, u qayerda muvozanatlashadi?', s: ['Plastilinsiz bir jinsli chizgʻich oʻrtasida muvozanatlashadi', 'oʻrtasi = 100 / 2', '= 50 sm (plastilin muvozanat nuqtasini oʻziga qarab 5 sm, 45 sm ga tortgan edi)'], e: 'Plastilin massa markazini oʻziga qarab suradi; uni olib tashlang — chizgʻich yana 50 sm da muvozanatlashadi.', h: 'Bir jinsli chizgʻichning massa markazi qayerda?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do tightrope walkers often carry a long pole that bends downwards at both ends?', o: ['It lowers their overall centre of mass and makes them turn more slowly, so they are easier to balance', 'It makes them lighter', 'It pushes on the rope', 'It is only for show'], e: 'A drooping pole brings the combined centre of mass lower, and its large spread of mass makes any tipping slow, giving time to correct.', h: 'What happens to the centre of mass of walker plus pole?' },
    uz: { p: 'Nima uchun dorbozlar koʻpincha ikkala uchi pastga egilgan uzun xoda koʻtarib yuradi?', o: ['U ularning umumiy massa markazini pasaytiradi va sekinroq ogʻishiga sabab boʻladi, shuning uchun muvozanatni saqlash osonroq', 'U ularni yengillashtiradi', 'U dorni itaradi', 'U faqat koʻrsatish uchun'], e: 'Pastga egilgan xoda umumiy massa markazini pasaytiradi, uning keng tarqalgan massasi esa har qanday ogʻishni sekinlashtirib, tuzatishga vaqt beradi.', h: 'Dorboz va xodaning massa markaziga nima boʻladi?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'The centre of mass of a person is always at the same point in their body, whatever their posture.', e: 'False. Raising your arms moves your centre of mass up; bending over moves it forwards, even outside your body.', h: 'Try bending over.' },
    uz: { p: 'Odamning massa markazi holatidan qatʼi nazar, doim tanasining bir xil nuqtasida.', e: 'Notoʻgʻri. Qoʻllaringizni koʻtarish massa markazingizni yuqoriga suradi; engashish uni oldinga, hatto tanangiz tashqarisiga ham suradi.', h: 'Engashib koʻring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Stand with your heels against a wall and try to touch your toes without moving your feet. Most people fall forward. Why?', o: ['Bending moves the centre of mass forward past the toes, outside the base, and the wall stops the hips moving back to compensate', 'The wall pushes them forward', 'Their weight increases', 'Their feet become slippery'], e: 'Normally your hips shift back as you bend, keeping your centre of mass over your feet. The wall prevents this, so the centre of mass leaves the base and you topple.', h: 'Where is your centre of mass when you bend over?' },
    uz: { p: 'Tovonlaringizni devorga tirab, oyoqlaringizni qimirlatmasdan oyoq barmoqlaringizga tegishga urinib koʻring. Koʻpchilik oldinga yiqiladi. Nima uchun?', o: ['Engashish massa markazini oyoq barmoqlaridan oldinga, asosdan tashqariga suradi, devor esa buning oʻrnini qoplash uchun sonning orqaga siljishiga yoʻl qoʻymaydi', 'Devor ularni oldinga itaradi', 'Ularning ogʻirligi ortadi', 'Oyoqlari sirpanchiq boʻlib qoladi'], e: 'Odatda engashganingizda soningiz orqaga siljiydi va massa markazingizni oyoqlaringiz ustida saqlaydi. Devor bunga yoʻl qoʻymaydi, shuning uchun massa markazi asosdan chiqadi va siz yiqilasiz.', h: 'Engashganingizda massa markazingiz qayerda?' },
  },
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'How many medians (lines from a corner to the midpoint of the opposite side) does a triangle have, all of which pass through its centre of mass?', s: ['A triangle has 3 corners', 'One median from each corner', 'number of medians = 3'], e: 'All three medians meet at one point, the centroid — the centre of mass of a uniform triangular sheet.', h: 'One from each corner.' },
    uz: { p: 'Uchburchakda nechta mediana (uchidan qarama-qarshi tomon oʻrtasigacha chiziq) bor va ularning barchasi uning massa markazi orqali oʻtadi?', s: ['Uchburchakning 3 ta uchi bor', 'Har bir uchidan bitta mediana', 'medianalar soni = 3'], e: 'Uchala mediana bitta nuqtada — sentroidda kesishadi, bu bir jinsli uchburchak varaqning massa markazi.', h: 'Har bir uchidan bittadan.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A loaded lorry and an empty lorry are identical apart from a heavy load high up on the loaded one. Where is the loaded lorry’s centre of mass?', o: ['Higher than the empty lorry’s', 'Lower than the empty lorry’s', 'In the same place', 'At the load itself'], e: 'Adding mass high up raises the combined centre of mass towards the load — which makes the lorry easier to tip.', h: 'The centre of mass moves towards added mass.' },
    uz: { p: 'Yuklangan va boʻsh yuk mashinasi bir xil, faqat yuklanganining tepasida ogʻir yuk bor. Yuklangan mashinaning massa markazi qayerda?', o: ['Boʻsh mashinanikidan balandroqda', 'Boʻsh mashinanikidan pastroqda', 'Xuddi shu joyda', 'Yukning oʻzida'], e: 'Balandda massa qoʻshish umumiy massa markazini yuk tomon koʻtaradi — bu mashinani agʻdarilishga moyilroq qiladi.', h: 'Massa markazi qoʻshilgan massa tomon siljiydi.' },
  },
  {
    t: 'num', a: 12, u: 'cm', d: 2, practical: true, tol: 0.05,
    en: { p: 'Practical: you hang an irregular card from two holes and the plumb lines cross 12 cm below hole A, measured along the first line. You repeat from hole A three times and get 11.8, 12.1 and 12.1 cm. What is the best value?', s: ['mean = (11.8 + 12.1 + 12.1) / 3', '= 36.0 / 3', '= 12 cm'], e: 'Repeats reduce random error from pencil lines and pin friction. The spread of about ±0.2 cm shows how precisely the centre is located.', h: 'Average the three readings.' },
    uz: { p: 'Amaliy: notekis kartonni ikki teshikdan osasiz va shoqul chiziqlari birinchi chiziq boʻylab oʻlchanganda A teshikdan 12 sm pastda kesishadi. A teshikdan uch marta takrorlab, 11.8, 12.1 va 12.1 sm olasiz. Eng yaxshi qiymat qaysi?', s: ['oʻrtacha = (11.8 + 12.1 + 12.1) / 3', '= 36.0 / 3', '= 12 sm'], e: 'Takrorlash qalam chiziqlari va toʻgʻnogʻich ishqalanishidan kelib chiqadigan tasodifiy xatoni kamaytiradi. Taxminan ±0.2 sm tarqoqlik markaz qanchalik aniq topilganini koʻrsatadi.', h: 'Uch koʻrsatkichni oʻrtachalang.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your card keeps sticking on the pin and not hanging freely. How will this affect your result, and what should you do?', o: ['The plumb line may not pass through the true centre of mass; enlarge the hole or tap the card gently before marking', 'It has no effect, so carry on', 'It makes the card lighter', 'Use a heavier plumb line only'], e: 'Friction can hold the card slightly off its true resting position. A loose hole and a gentle tap let it settle with the centre of mass truly below the pin.', h: 'The method needs the card to hang freely.' },
    uz: { p: 'Amaliy: kartoningiz toʻgʻnogʻichga yopishib qolib, erkin osilmayapti. Bu natijangizga qanday taʼsir qiladi va nima qilish kerak?', o: ['Shoqul haqiqiy massa markazi orqali oʻtmasligi mumkin; belgilashdan oldin teshikni kattalashtiring yoki kartonga sekin uring', 'Taʼsiri yoʻq, davom eting', 'U kartonni yengillashtiradi', 'Faqat ogʻirroq shoquldan foydalaning'], e: 'Ishqalanish kartonni haqiqiy tinch holatidan biroz chetda ushlab qolishi mumkin. Boʻsh teshik va yengil urish uni massa markazi haqiqatan toʻgʻnogʻich ostida boʻladigan holatda joylashtiradi.', h: 'Usul kartonning erkin osilishini talab qiladi.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Racing cars are built low to the ground partly to keep their centre of mass low.', e: 'True. A low centre of mass makes a car much harder to roll over when cornering fast.', h: 'Low centre of mass, harder to tip.' },
    uz: { p: 'Poyga mashinalari qisman massa markazini past saqlash uchun yerga yaqin qilib quriladi.', e: 'Toʻgʻri. Past massa markazi mashinani tez burilishda agʻdarilishga ancha chidamli qiladi.', h: 'Past massa markazi — agʻdarish qiyinroq.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a plumb line consist of?', o: ['A small heavy weight hanging on a thin string', 'A spring and a pointer', 'A ruler with a spirit level', 'A magnet on a thread'], e: 'The weight pulls the string straight down, giving a true vertical line.', h: 'Builders use one to check walls are vertical.' },
    uz: { p: 'Shoqul nimadan iborat?', o: ['Ingichka ipda osilgan kichik ogʻir yuk', 'Prujina va koʻrsatkich', 'Pufakchali sathli chizgʻich', 'Ipdagi magnit'], e: 'Yuk ipni toʻgʻri pastga tortadi va aniq vertikal chiziq beradi.', h: 'Quruvchilar devorlar vertikalligini tekshirish uchun undan foydalanadi.' },
  },
]);

export const sComFind: Lesson = {
  id: 's-com-find',
  title: 'Finding the Centre of Mass',
  tagline: 'Hang it twice and the lines cross at the answer',
  level: 1,
  hook: 'Cut a strange, wiggly shape out of card. Somewhere in it — or even outside it — is one point where all its weight seems to act. How can you find it with just a pin and a piece of string?',
  teaser: 'Next time: calculating where the centre of mass of several objects lies.',
  concepts: [
    { heading: 'One point for the whole weight', body: 'The **centre of mass** is the point where the whole weight of an object can be taken to act. For moments and balance, the object behaves as if all its mass were concentrated there.' },
    { heading: 'Hanging freely', body: 'An object hanging freely from one point comes to rest with its **centre of mass directly below** that point — otherwise its weight would have a moment and it would keep swinging.' },
    { heading: 'The plumb-line method', body: 'Hang a flat shape from a pin, hang a **plumb line** from the same pin and draw along it. Repeat from a second point. The centre of mass is where the **lines cross**; a third line checks the result. Balancing a rod on a finger finds its centre of mass in the same way.' },
    { heading: 'Symmetry and surprises', body: 'For uniform shapes, the centre of mass lies on every **line of symmetry**. It need not be inside the material: a **ring**, a boomerang or an **L-shape** can have it in empty space.' },
  ],
  formulas: [
    {
      name: 'Hanging object at rest',
      expr: 'M = W × d = 0',
      vars: [
        { sym: 'M', meaning: 'moment of the weight about the support', unit: 'N·m' },
        { sym: 'W', meaning: 'weight of the object', unit: 'N' },
        { sym: 'd', meaning: 'horizontal distance from the support to the centre of mass', unit: 'm' },
      ],
      note: 'At rest the moment is zero, so d = 0: the centre of mass is directly below the point of suspension.',
    },
  ],
  visual: { kind: 'center-of-mass', params: { mode: 'com' }, caption: 'Move the masses and watch the centre of mass shift towards the heavier one — it can even lie between the objects.' },
  worked: {
    title: 'Finding the centre of mass of a card',
    steps: ['Make two holes far apart near the edge of the card', 'Hang the card from hole A with a plumb line; mark the vertical line', 'Hang it from hole B; mark the second line', 'The centre of mass is where the lines cross; a third hole should give a line through the same point'],
  },
  objectives: ['Define the centre of mass', 'Find the centre of mass of a flat shape with the plumb-line method', 'Use symmetry and balancing to locate centres of mass, including ones outside the material'],
  realWorld: 'Aircraft loaders must keep the plane’s centre of mass within a narrow range; they calculate it from where every passenger, bag and litre of fuel is placed.',
  questions: findQs.questions,
  review: ['The centre of mass is where the whole weight effectively acts.', 'A freely hanging object rests with its centre of mass below the support.', 'Two plumb lines cross at the centre of mass.', 'It lies on lines of symmetry and can be outside the material.'],
};

export const sComFindUz: LessonPack = {
  c: [
    ['Butun ogʻirlik uchun bitta nuqta', '**Massa markazi** — jismning butun ogʻirligi taʼsir etadi deb hisoblash mumkin boʻlgan nuqta. Momentlar va muvozanat uchun jism goʻyo butun massasi oʻsha yerga toʻplangandek oʻzini tutadi.'],
    ['Erkin osilish', 'Bitta nuqtadan erkin osilgan jism **massa markazi oʻsha nuqtaning toʻgʻri ostida** boʻlgan holda tinchlanadi — aks holda uning ogʻirligi momentga ega boʻlardi va u tebranishda davom etardi.'],
    ['Shoqul usuli', 'Yassi shaklni toʻgʻnogʻichga osing, oʻsha toʻgʻnogʻichdan **shoqul** osing va u boʻylab chizing. Ikkinchi nuqtadan takrorlang. Massa markazi **chiziqlar kesishgan** joyda; uchinchi chiziq natijani tekshiradi. Sterjenni barmoqda muvozanatlash ham uning massa markazini xuddi shunday topadi.'],
    ['Simmetriya va kutilmagan holatlar', 'Bir jinsli shakllarda massa markazi har bir **simmetriya chizigʻi**da yotadi. U material ichida boʻlishi shart emas: **halqa**, bumerang yoki **L shakl**ning massa markazi boʻsh fazoda boʻlishi mumkin.'],
  ],
  f: [{ n: 'Tinch osilgan jism', v: ['ogʻirlikning tayanchga nisbatan momenti', 'jism ogʻirligi', 'tayanchdan massa markazigacha gorizontal masofa'], note: 'Tinch holatda moment nol, demak d = 0: massa markazi osilish nuqtasining toʻgʻri ostida.' }],
  cap: 'Massalarni suring va massa markazi ogʻirrogʻi tomon siljishini kuzating — u hatto jismlar orasida ham boʻlishi mumkin.',
  w: { t: 'Kartonning massa markazini topish', s: ['Kartonning chetiga yaqin bir-biridan uzoq ikki teshik oching', 'Kartonni A teshikdan shoqul bilan osing; vertikal chiziqni belgilang', 'Uni B teshikdan osing; ikkinchi chiziqni belgilang', 'Massa markazi chiziqlar kesishgan joyda; uchinchi teshik oʻsha nuqtadan oʻtgan chiziq berishi kerak'] },
  obj: ['Massa markazini taʼriflash', 'Yassi shaklning massa markazini shoqul usuli bilan topish', 'Massa markazlarini, jumladan material tashqarisidagilarini simmetriya va muvozanatlash yordamida aniqlash'],
  rw: 'Samolyot yuklovchilari samolyot massa markazini tor chegarada saqlashi kerak; ular uni har bir yoʻlovchi, sumka va litr yoqilgʻi qayerga joylashganidan hisoblaydi.',
  r: ['Massa markazi — butun ogʻirlik amalda taʼsir etadigan joy.', 'Erkin osilgan jism massa markazi tayanch ostida boʻlganda tinchlanadi.', 'Ikki shoqul chizigʻi massa markazida kesishadi.', 'U simmetriya chiziqlarida yotadi va material tashqarisida boʻlishi mumkin.'],
  hk: 'Kartondan gʻalati, egri-bugri shakl qirqing. Uning ichida — yoki hatto tashqarisida — butun ogʻirligi taʼsir etadigandek tuyuladigan bitta nuqta bor. Uni faqat toʻgʻnogʻich va ip bilan qanday topish mumkin?',
  tz: 'Keyingi safar: bir nechta jismning massa markazi qayerda ekanini hisoblash.',
  q: findQs.uz,
};

// ─────────────────────────────── Calculating a Centre of Mass ───────────────────────────────

const calcQs = bank('s-com-calc', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Two equal masses are fixed to the ends of a light rod. Where is their centre of mass?', o: ['At the midpoint of the rod', 'At one end', 'A quarter of the way along', 'It cannot be found'], e: 'Equal masses at equal distances balance at the middle.', h: 'Where would the rod balance?' },
    uz: { p: 'Yengil sterjen uchlariga ikki teng massa mahkamlangan. Ularning massa markazi qayerda?', o: ['Sterjen oʻrtasida', 'Bir uchida', 'Uzunlikning choragida', 'Uni topib boʻlmaydi'], e: 'Teng masofalardagi teng massalar oʻrtada muvozanatlashadi.', h: 'Sterjen qayerda muvozanatlashardi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'The centre of mass of two objects is always closer to the heavier one.', e: 'True. At balance, m₁d₁ = m₂d₂, so the larger mass needs the smaller distance.', h: 'Think of a seesaw with a parent and a child.' },
    uz: { p: 'Ikki jismning massa markazi doim ogʻirrogʻiga yaqinroq.', e: 'Toʻgʻri. Muvozanatda m₁d₁ = m₂d₂, shuning uchun kattaroq massaga kichikroq masofa kerak.', h: 'Ota-ona va bolali argʻimchoqni oʻylang.' },
  },
  {
    t: 'num', a: 0.25, u: 'm', d: 2,
    en: { p: 'A 3.0 kg mass sits at x = 0 and a 1.0 kg mass at x = 1.0 m on a light rod. Where is their centre of mass?', s: ['x_cm = (m₁x₁ + m₂x₂) / (m₁ + m₂)', '= (3.0 × 0 + 1.0 × 1.0) / 4.0', '= 0.25 m'], e: 'The centre of mass is 0.25 m from the heavy mass and 0.75 m from the light one: 3 times closer to the mass that is 3 times heavier.', h: 'Use the weighted average of positions.' },
    uz: { p: 'Yengil sterjenda 3.0 kg massa x = 0 da, 1.0 kg massa x = 1.0 m da joylashgan. Ularning massa markazi qayerda?', s: ['x_mm = (m₁x₁ + m₂x₂) / (m₁ + m₂)', '= (3.0 × 0 + 1.0 × 1.0) / 4.0', '= 0.25 m'], e: 'Massa markazi ogʻir massadan 0.25 m, yengilidan 0.75 m uzoqlikda: 3 baravar ogʻir massaga 3 baravar yaqin.', h: 'Holatlarning vaznli oʻrtachasidan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the formula x_cm = Σ(mx) / Σm describe?', o: ['A mass-weighted average of the positions', 'The total mass', 'The distance between the objects', 'The speed of the centre of mass'], e: 'Each position counts in proportion to its mass, so heavy objects pull the average towards them.', h: 'Weighted average.' },
    uz: { p: 'x_mm = Σ(mx) / Σm formulasi nimani tavsiflaydi?', o: ['Holatlarning massa boʻyicha vaznli oʻrtachasini', 'Umumiy massani', 'Jismlar orasidagi masofani', 'Massa markazining tezligini'], e: 'Har bir holat oʻz massasiga proporsional hisobga olinadi, shuning uchun ogʻir jismlar oʻrtachani oʻzlariga tortadi.', h: 'Vaznli oʻrtacha.' },
  },
  {
    t: 'num', a: 40, u: 'cm', d: 2,
    en: { p: 'On a light rule, 200 g sits at the 10 cm mark and 300 g at the 60 cm mark. Where is the centre of mass?', s: ['x = (200 × 10 + 300 × 60) / (200 + 300)', '= (2000 + 18 000) / 500 = 20 000 / 500', '= 40 cm'], e: 'The answer lies between the masses, closer to the heavier 300 g.', h: 'Grams and centimetres can be used directly.' },
    uz: { p: 'Yengil chizgʻichda 200 g 10 sm belgisida, 300 g 60 sm belgisida turibdi. Massa markazi qayerda?', s: ['x = (200 × 10 + 300 × 60) / (200 + 300)', '= (2000 + 18 000) / 500 = 20 000 / 500', '= 40 sm'], e: 'Javob massalar orasida, ogʻirroq 300 g ga yaqinroq.', h: 'Gramm va santimetrlardan bevosita foydalanish mumkin.' },
  },
  {
    t: 'num', a: 50, u: 'cm', d: 2,
    en: { p: 'A uniform 1.0 m rule of mass 100 g has a 100 g mass at its 80 cm mark and another 100 g at its 20 cm mark. Where is the centre of mass of the whole system?', s: ['Rule: 100 g at 50 cm', 'x = (100 × 50 + 100 × 80 + 100 × 20) / 300 = 15 000 / 300', 'x = 50 cm'], e: 'The two added masses are symmetric about the middle, so the centre of mass stays at 50 cm.', h: 'Treat the rule as a 100 g mass at its midpoint.' },
    uz: { p: '100 g massali bir jinsli 1.0 m li chizgʻichning 80 sm belgisida 100 g, 20 sm belgisida yana 100 g massa bor. Butun tizimning massa markazi qayerda?', s: ['Chizgʻich: 50 sm da 100 g', 'x = (100 × 50 + 100 × 80 + 100 × 20) / 300 = 15 000 / 300', 'x = 50 sm'], e: 'Qoʻshilgan ikki massa oʻrtaga nisbatan simmetrik, shuning uchun massa markazi 50 sm da qoladi.', h: 'Chizgʻichni oʻrtasidagi 100 g massa deb hisoblang.' },
  },
  {
    t: 'num', a: 65, u: 'cm', d: 3,
    en: { p: 'A uniform 100 g metre rule has a 300 g mass hung at its 70 cm mark. Where is the centre of mass of rule plus mass?', s: ['Rule: 100 g at 50 cm; mass: 300 g at 70 cm', 'x = (100 × 50 + 300 × 70) / 400 = 26 000 / 400', 'x = 65 cm'], e: 'The system would balance on a knife edge at the 65 cm mark.', h: 'Include the rule’s own mass at its midpoint.' },
    uz: { p: '100 g li bir jinsli metrli chizgʻichning 70 sm belgisiga 300 g massa osilgan. Chizgʻich va massaning massa markazi qayerda?', s: ['Chizgʻich: 50 sm da 100 g; massa: 70 sm da 300 g', 'x = (100 × 50 + 300 × 70) / 400 = 26 000 / 400', 'x = 65 sm'], e: 'Tizim pichoq qirrasida 65 sm belgisida muvozanatlashardi.', h: 'Chizgʻichning oʻz massasini oʻrtasida hisobga oling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a balance experiment check a centre-of-mass calculation?', o: ['The system balances on a knife edge placed exactly under the calculated centre of mass', 'The system becomes lighter', 'The masses swap places', 'It cannot check it'], e: 'If the calculation is right, the total weight has no moment about that point, so it balances there.', h: 'Where does the weight act?' },
    uz: { p: 'Muvozanat tajribasi massa markazi hisobini qanday tekshiradi?', o: ['Tizim hisoblangan massa markazining aynan ostiga qoʻyilgan pichoq qirrasida muvozanatlashadi', 'Tizim yengillashadi', 'Massalar joy almashadi', 'U buni tekshira olmaydi'], e: 'Agar hisob toʻgʻri boʻlsa, umumiy ogʻirlik oʻsha nuqtaga nisbatan momentga ega emas, shuning uchun u oʻsha yerda muvozanatlashadi.', h: 'Ogʻirlik qayerda taʼsir etadi?' },
  },
  {
    t: 'num', a: 4.6, u: 'm', d: 3, tol: 0.02,
    en: { p: 'The Earth (6.0 × 10²⁴ kg) and Moon (7.3 × 10²² kg) are 3.8 × 10⁸ m apart. How far from the Earth’s centre is their centre of mass, in millions of metres?', s: ['x = m_Moon × d / (m_Earth + m_Moon)', '= 7.3 × 10²² × 3.8 × 10⁸ / 6.07 × 10²⁴ ≈ 4.57 × 10⁶ m', '≈ 4.6 million m'], e: 'The Earth and Moon both orbit this point, about 4600 km from the Earth’s centre — still inside the Earth, whose radius is 6.4 million m.', h: 'Put the Earth at x = 0.' },
    uz: { p: 'Yer (6.0 × 10²⁴ kg) va Oy (7.3 × 10²² kg) orasidagi masofa 3.8 × 10⁸ m. Ularning massa markazi Yer markazidan qancha uzoqlikda (million metrlarda)?', s: ['x = m_Oy × d / (m_Yer + m_Oy)', '= 7.3 × 10²² × 3.8 × 10⁸ / 6.07 × 10²⁴ ≈ 4.57 × 10⁶ m', '≈ 4.6 mln m'], e: 'Yer ham, Oy ham shu nuqta atrofida aylanadi, u Yer markazidan taxminan 4600 km uzoqlikda — hali radiusi 6.4 million m boʻlgan Yer ichida.', h: 'Yerni x = 0 ga qoʻying.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for calculating a centre of mass along a line in order.', items: ['Choose an origin and a direction for x', 'List each mass and the x position of its own centre of mass', 'Multiply each mass by its position and add them', 'Divide by the total mass'], e: 'Any origin works; choosing it at one of the masses often makes the arithmetic easier.', h: 'Origin, list, multiply-and-add, divide.' },
    uz: { p: 'Chiziq boʻylab massa markazini hisoblash bosqichlarini tartiblang.', items: ['Koordinata boshi va x yoʻnalishini tanlash', 'Har bir massani va uning oʻz massa markazining x holatini yozish', 'Har bir massani holatiga koʻpaytirib, qoʻshish', 'Umumiy massaga boʻlish'], e: 'Istalgan koordinata boshi ishlaydi; uni massalardan birida tanlash koʻpincha hisobni osonlashtiradi.', h: 'Bosh, roʻyxat, koʻpaytirib-qoʻshish, boʻlish.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the centre of mass of 2 kg at x = 1 m and 6 kg at x = 5 m. Which line is wrong?', lines: ['Σ(mx) = 2 × 1 + 6 × 5 = 32 kg·m', 'Σm = 2 + 6 = 8 kg', 'x_cm = 32 / 2 = 16 m', 'The answer must lie between 1 m and 5 m'], e: 'Divide by the TOTAL mass: 32 / 8 = 4 m. The check in line 4 shows 16 m is impossible.', h: 'What should you divide by?' },
    uz: { p: 'Oʻquvchi x = 1 m dagi 2 kg va x = 5 m dagi 6 kg ning massa markazini topadi. Qaysi qator notoʻgʻri?', lines: ['Σ(mx) = 2 × 1 + 6 × 5 = 32 kg·m', 'Σm = 2 + 6 = 8 kg', 'x_mm = 32 / 2 = 16 m', 'Javob 1 m va 5 m orasida boʻlishi kerak'], e: 'UMUMIY massaga boʻling: 32 / 8 = 4 m. 4-qatordagi tekshiruv 16 m boʻlishi mumkin emasligini koʻrsatadi.', h: 'Nimaga boʻlish kerak?' },
  },
  {
    t: 'num', a: 4, u: 'm', d: 2,
    en: { p: 'Find the centre of mass of 2 kg at x = 1 m and 6 kg at x = 5 m.', s: ['x = (2 × 1 + 6 × 5) / (2 + 6)', '= 32 / 8', '= 4 m'], e: 'The 6 kg mass is three times heavier, so the centre of mass is three times closer to it: 1 m from it and 3 m from the 2 kg.', h: 'Weighted average.' },
    uz: { p: 'x = 1 m dagi 2 kg va x = 5 m dagi 6 kg ning massa markazini toping.', s: ['x = (2 × 1 + 6 × 5) / (2 + 6)', '= 32 / 8', '= 4 m'], e: '6 kg massa uch baravar ogʻir, shuning uchun massa markazi unga uch baravar yaqin: undan 1 m, 2 kg dan esa 3 m uzoqlikda.', h: 'Vaznli oʻrtacha.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'A 1 kg mass sits at x = 0. A second mass sits at x = 1.2 m. Match its mass with the centre of mass of the pair.', pairs: [['1 kg', '0.6 m'], ['2 kg', '0.8 m'], ['3 kg', '0.9 m'], ['5 kg', '1.0 m']], e: 'x = 1.2m / (1 + m): as the second mass grows, the centre of mass creeps towards it.', h: 'x = (m × 1.2) / (1 + m).' },
    uz: { p: '1 kg massa x = 0 da turibdi. Ikkinchi massa x = 1.2 m da. Uning massasini juftlikning massa markazi bilan moslang.', pairs: [['1 kg', '0.6 m'], ['2 kg', '0.8 m'], ['3 kg', '0.9 m'], ['5 kg', '1.0 m']], e: 'x = 1.2m / (1 + m): ikkinchi massa ortgan sari massa markazi unga qarab siljiydi.', h: 'x = (m × 1.2) / (1 + m).' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'To find the centre of mass of an L-shaped sheet, you can average the positions of its corners.', e: 'False. Split the L into two rectangles, find each rectangle’s centre of mass and mass (proportional to its area), then take the mass-weighted average.', h: 'Corners have no mass.' },
    uz: { p: 'L shaklidagi varaqning massa markazini topish uchun uning burchaklari holatlarini oʻrtachalash mumkin.', e: 'Notoʻgʻri. L ni ikki toʻrtburchakka boʻling, har bir toʻrtburchakning massa markazi va massasini (yuzasiga proporsional) toping, soʻng massa boʻyicha vaznli oʻrtachasini oling.', h: 'Burchaklarning massasi yoʻq.' },
  },
  {
    t: 'num', a: 2.5, u: 'cm', d: 3,
    en: { p: 'An L-shape is made of two uniform rectangles: A (area 40 cm², centre at x = 1 cm) and B (area 20 cm², centre at x = 5.5 cm). Where is the x position of its centre of mass?', s: ['Masses are proportional to areas', 'x = (40 × 1 + 20 × 5.5) / 60 = 150 / 60', 'x = 2.5 cm'], e: 'For a uniform sheet, areas can stand in for masses.', h: 'Use areas as masses.' },
    uz: { p: 'L shakli ikki bir jinsli toʻrtburchakdan iborat: A (yuzasi 40 sm², markazi x = 1 sm da) va B (yuzasi 20 sm², markazi x = 5.5 sm da). Uning massa markazining x holati qayerda?', s: ['Massalar yuzalarga proporsional', 'x = (40 × 1 + 20 × 5.5) / 60 = 150 / 60', 'x = 2.5 sm'], e: 'Bir jinsli varaq uchun yuzalarni massalar oʻrnida ishlatish mumkin.', h: 'Yuzalarni massa sifatida ishlating.' },
  },
  {
    t: 'fill', a: 2, u: 'm', d: 2,
    en: { p: 'Complete the sentence.', sen: 'A 4 kg mass at x = 0 and a 4 kg mass at x = 4 m have their centre of mass at x = ___ m.', e: 'Equal masses: the centre of mass is midway, at 2 m.', h: 'Equal masses, midpoint.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'x = 0 dagi 4 kg va x = 4 m dagi 4 kg massalarning massa markazi x = ___ m da.', e: 'Teng massalar: massa markazi oʻrtada, 2 m da.', h: 'Teng massalar — oʻrta nuqta.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A truck is loaded with heavy crates at the very back. How does this change its centre of mass compared with when it is empty?', o: ['It moves backwards (and upwards if the crates are stacked high)', 'It moves forwards', 'It stays the same', 'It moves outside the truck'], e: 'The centre of mass moves towards added mass. Too much at the back can lift the front wheels and make steering unsafe.', h: 'Towards the added mass.' },
    uz: { p: 'Yuk mashinasining eng orqasiga ogʻir yashiklar yuklangan. Boʻsh holatiga nisbatan bu uning massa markazini qanday oʻzgartiradi?', o: ['U orqaga (yashiklar baland taxlangan boʻlsa, yuqoriga ham) siljiydi', 'U oldinga siljiydi', 'U oʻzgarmaydi', 'U mashina tashqarisiga chiqadi'], e: 'Massa markazi qoʻshilgan massa tomon siljiydi. Orqada haddan tashqari koʻp yuk oldingi gʻildiraklarni koʻtarib, boshqaruvni xavfli qilishi mumkin.', h: 'Qoʻshilgan massa tomon.' },
  },
  {
    t: 'num', a: 0.75, u: 'm', d: 3, tol: 0.02,
    en: { p: 'A 60 kg adult sits at one end of a 3.0 m canoe of mass 30 kg (centre at its middle) and a 10 kg bag is at the other end. Taking the adult’s end as x = 0, where is the centre of mass?', s: ['x = (60 × 0 + 30 × 1.5 + 10 × 3.0) / 100', '= (0 + 45 + 30) / 100 = 75 / 100', '= 0.75 m'], e: 'The adult’s large mass keeps the centre of mass near their end: only 0.75 m along the 3.0 m canoe.', h: 'Weighted average with three masses.' },
    uz: { p: '60 kg li katta yoshli odam 3.0 m li, massasi 30 kg boʻlgan (markazi oʻrtasida) kanoening bir uchida oʻtiribdi, 10 kg li sumka esa ikkinchi uchida. Odam turgan uchni x = 0 deb olsak, massa markazi qayerda?', s: ['x = (60 × 0 + 30 × 1.5 + 10 × 3.0) / 100', '= (0 + 45 + 30) / 100 = 75 / 100', '= 0.75 m'], e: 'Odamning katta massasi massa markazini uning uchiga yaqin tutadi: 3.0 m li kanoe boʻylab atigi 0.75 m da.', h: 'Uch massali vaznli oʻrtacha.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the centre of mass useful when describing the motion of a thrown spanner that tumbles through the air?', o: ['The centre of mass follows a simple parabola while the rest of the spanner spins around it', 'The spanner stops spinning', 'The centre of mass stays still', 'Gravity only acts on the centre of mass'], e: 'However the object rotates, its centre of mass moves just like a single particle under gravity.', h: 'Which point follows a smooth path?' },
    uz: { p: 'Havoda aylanib uchayotgan uloqtirilgan gayka kalitining harakatini tavsiflashda massa markazi nima uchun foydali?', o: ['Kalitning qolgan qismi uning atrofida aylanar ekan, massa markazi oddiy parabola boʻylab harakatlanadi', 'Kalit aylanishdan toʻxtaydi', 'Massa markazi joyida turadi', 'Gravitatsiya faqat massa markaziga taʼsir etadi'], e: 'Jism qanday aylanmasin, uning massa markazi gravitatsiya taʼsiridagi yagona zarracha kabi harakatlanadi.', h: 'Qaysi nuqta silliq yoʻl boʻylab harakatlanadi?' },
  },
  {
    t: 'num', a: 26, u: 'cm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: a uniform 100 g metre rule has a 150 g mass taped at its 10 cm mark. You predict the balance point, then test it on a knife edge. Where should it balance?', s: ['x = (100 × 50 + 150 × 10) / 250', '= (5000 + 1500) / 250 = 6500 / 250', '= 26 cm'], e: 'The 150 g mass pulls the balance point from 50 cm down to 26 cm. A close match on the knife edge confirms the calculation.', h: 'The rule’s own mass acts at 50 cm.' },
    uz: { p: 'Amaliy: 100 g li bir jinsli metrli chizgʻichning 10 sm belgisiga 150 g massa yopishtirilgan. Muvozanat nuqtasini oldindan hisoblaysiz, soʻng pichoq qirrasida sinab koʻrasiz. U qayerda muvozanatlashishi kerak?', s: ['x = (100 × 50 + 150 × 10) / 250', '= (5000 + 1500) / 250 = 6500 / 250', '= 26 sm'], e: '150 g massa muvozanat nuqtasini 50 sm dan 26 sm gacha tortadi. Pichoq qirrasidagi yaqin moslik hisobni tasdiqlaydi.', h: 'Chizgʻichning oʻz massasi 50 sm da taʼsir etadi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your predicted balance point is 26.0 cm but the rule actually balances at 26.8 cm. What could explain the difference?', o: ['The tape adds mass, or the rule is not perfectly uniform, shifting the real centre of mass', 'The formula for centre of mass is wrong', 'The knife edge has no effect', 'The mass got heavier'], e: 'Small extra masses (tape, a label) and non-uniform rules both shift the real centre of mass slightly. Weigh the tape and check the empty rule balances at 50 cm.', h: 'What did the calculation leave out?' },
    uz: { p: 'Amaliy: siz kutgan muvozanat nuqtasi 26.0 sm, lekin chizgʻich aslida 26.8 sm da muvozanatlashadi. Farqni nima tushuntirishi mumkin?', o: ['Skotch massa qoʻshadi yoki chizgʻich mutlaqo bir jinsli emas, bu haqiqiy massa markazini suradi', 'Massa markazi formulasi notoʻgʻri', 'Pichoq qirrasining taʼsiri yoʻq', 'Massa ogʻirlashib qoldi'], e: 'Kichik qoʻshimcha massalar (skotch, yorliq) va bir jinsli boʻlmagan chizgʻichlar haqiqiy massa markazini biroz suradi. Skotchni torting va boʻsh chizgʻich 50 sm da muvozanatlashishini tekshiring.', h: 'Hisob nimani eʼtiborga olmadi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If you move one part of a system, the centre of mass of the whole system moves too.', e: 'True. The centre of mass depends on where every part is. Moving a mass changes its contribution to Σ(mx).', h: 'Σ(mx) changes.' },
    uz: { p: 'Agar tizimning bir qismini siljitsangiz, butun tizimning massa markazi ham siljiydi.', e: 'Toʻgʻri. Massa markazi har bir qism qayerdaligiga bogʻliq. Massani siljitish uning Σ(mx) dagi hissasini oʻzgartiradi.', h: 'Σ(mx) oʻzgaradi.' },
  },
  {
    t: 'num', a: 0.6, u: 'm', d: 2,
    en: { p: 'A 2.0 kg mass sits at x = 0 and a 3.0 kg mass at x = 1.0 m. Where is their centre of mass?', s: ['x = (2.0 × 0 + 3.0 × 1.0) / 5.0', '= 3.0 / 5.0', '= 0.6 m'], e: 'Closer to the 3.0 kg mass, as expected.', h: 'Weighted average.' },
    uz: { p: '2.0 kg massa x = 0 da, 3.0 kg massa x = 1.0 m da. Ularning massa markazi qayerda?', s: ['x = (2.0 × 0 + 3.0 × 1.0) / 5.0', '= 3.0 / 5.0', '= 0.6 m'], e: 'Kutilganidek, 3.0 kg massaga yaqinroq.', h: 'Vaznli oʻrtacha.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In x_cm = Σ(mx) / Σm, what does Σm stand for?', o: ['The total mass of all the parts', 'The largest mass', 'The sum of the distances', 'The mass of the lightest part'], e: 'Σ means “add up”, so Σm is the total mass.', h: 'Σ means sum.' },
    uz: { p: 'x_mm = Σ(mx) / Σm da Σm nimani bildiradi?', o: ['Barcha qismlarning umumiy massasini', 'Eng katta massani', 'Masofalar yigʻindisini', 'Eng yengil qism massasini'], e: 'Σ “qoʻshib chiqish” degani, shuning uchun Σm — umumiy massa.', h: 'Σ — yigʻindi.' },
  },
  {
    t: 'num', a: 1, u: 'm', d: 3,
    en: { p: 'Three 1.0 kg masses sit at x = 0, x = 1.0 m and x = 2.0 m. Where is their centre of mass?', s: ['x = (0 + 1.0 + 2.0) × 1.0 / 3.0', '= 3.0 / 3.0', '= 1 m'], e: 'Equal masses evenly spaced balance at the middle one.', h: 'Equal masses: plain average.' },
    uz: { p: 'Uchta 1.0 kg massa x = 0, x = 1.0 m va x = 2.0 m da turibdi. Ularning massa markazi qayerda?', s: ['x = (0 + 1.0 + 2.0) × 1.0 / 3.0', '= 3.0 / 3.0', '= 1 m'], e: 'Teng oraliqda joylashgan teng massalar oʻrtadagisida muvozanatlashadi.', h: 'Teng massalar — oddiy oʻrtacha.' },
  },
]);

export const sComCalc: Lesson = {
  id: 's-com-calc',
  title: 'Calculating a Centre of Mass',
  tagline: 'A weighted average of where the mass is',
  level: 2,
  hook: 'The Earth and the Moon do not orbit the Earth’s centre — they both orbit a point between them. Where is it, and how could you work it out?',
  teaser: 'Next time: why a cone on its tip falls but a cone on its base stays put.',
  concepts: [
    { heading: 'A weighted average', body: 'For masses along a line, the centre of mass is **x_cm = Σ(mx) / Σm**: multiply each mass by its position, add them up and divide by the total mass. Heavy parts pull the answer towards themselves.' },
    { heading: 'Why it works', body: 'At the centre of mass the total weight has **no moment**: the moments of the parts on either side balance. For two masses, **m₁d₁ = m₂d₂**, so the centre of mass is **closer to the heavier** one.' },
    { heading: 'Extended objects', body: 'Treat each part as a point mass at **its own centre of mass**: a uniform rule as its mass at its midpoint, a rectangle at its centre. For uniform sheets, **areas** can stand in for masses — that is how L-shapes are handled.' },
    { heading: 'Checking by balance', body: 'A system balances on a knife edge **directly under** its calculated centre of mass. The answer must always lie **between** the extreme masses — a quick sense check.' },
  ],
  formulas: [
    {
      name: 'Centre of mass along a line',
      expr: 'x_cm = Σ(m x) / Σm',
      vars: [
        { sym: 'x_cm', meaning: 'position of the centre of mass', unit: 'm' },
        { sym: 'm', meaning: 'mass of each part', unit: 'kg' },
        { sym: 'x', meaning: 'position of each part’s own centre of mass', unit: 'm' },
      ],
      note: 'Any origin can be used. For two dimensions, apply the same formula separately to y.',
    },
  ],
  visual: { kind: 'center-of-mass', params: { mode: 'com' }, caption: 'Move the masses and watch the centre of mass shift towards the heavier one: it is the mass-weighted average of their positions.' },
  worked: {
    title: 'A rule with a mass taped on',
    steps: ['A uniform 100 g metre rule has a 300 g mass at its 70 cm mark', 'Rule: 100 g at 50 cm; mass: 300 g at 70 cm', 'x = (100 × 50 + 300 × 70) / 400 = 26 000 / 400', 'x = 65 cm: it balances on a knife edge there'],
  },
  objectives: ['Calculate the centre of mass of point masses along a line', 'Include extended objects by placing their mass at their own centre of mass', 'Check a calculated centre of mass by balancing'],
  realWorld: 'Astronomers find planets around other stars by spotting the star wobbling around the star–planet centre of mass.',
  questions: calcQs.questions,
  review: ['x_cm = Σ(mx) / Σm, a mass-weighted average.', 'The centre of mass is closer to the heavier mass.', 'Treat each part as a point mass at its own centre of mass.', 'The system balances directly under its centre of mass.'],
};

export const sComCalcUz: LessonPack = {
  c: [
    ['Vaznli oʻrtacha', 'Chiziq boʻylab joylashgan massalar uchun massa markazi **x_mm = Σ(mx) / Σm**: har bir massani uning holatiga koʻpaytiring, qoʻshing va umumiy massaga boʻling. Ogʻir qismlar javobni oʻzlariga tortadi.'],
    ['Nima uchun ishlaydi', 'Massa markazida umumiy ogʻirlik **momentga ega emas**: ikki tomondagi qismlar momentlari muvozanatlashadi. Ikki massa uchun **m₁d₁ = m₂d₂**, shuning uchun massa markazi **ogʻirrogʻiga yaqinroq**.'],
    ['Oʻlchamli jismlar', 'Har bir qismni **oʻz massa markazi**dagi nuqtaviy massa deb hisoblang: bir jinsli chizgʻichni — oʻrtasidagi massasi, toʻrtburchakni — markazidagi massasi sifatida. Bir jinsli varaqlar uchun massalar oʻrnida **yuzalar**dan foydalanish mumkin — L shakllar shunday hisoblanadi.'],
    ['Muvozanat bilan tekshirish', 'Tizim hisoblangan massa markazining **toʻgʻri ostidagi** pichoq qirrasida muvozanatlashadi. Javob doim chekka massalar **orasida** boʻlishi kerak — tez mantiqiy tekshiruv.'],
  ],
  f: [{ n: 'Chiziq boʻylab massa markazi', v: ['massa markazining holati', 'har bir qism massasi', 'har bir qismning oʻz massa markazi holati'], note: 'Istalgan koordinata boshidan foydalanish mumkin. Ikki oʻlchamda xuddi shu formulani y uchun alohida qoʻllang.' }],
  cap: 'Massalarni suring va massa markazi ogʻirrogʻi tomon siljishini kuzating: u ularning holatlarining massa boʻyicha vaznli oʻrtachasi.',
  w: { t: 'Massa yopishtirilgan chizgʻich', s: ['100 g li bir jinsli metrli chizgʻichning 70 sm belgisida 300 g massa bor', 'Chizgʻich: 50 sm da 100 g; massa: 70 sm da 300 g', 'x = (100 × 50 + 300 × 70) / 400 = 26 000 / 400', 'x = 65 sm: u oʻsha yerda pichoq qirrasida muvozanatlashadi'] },
  obj: ['Chiziq boʻylab nuqtaviy massalarning massa markazini hisoblash', 'Oʻlchamli jismlarni massasini oʻz massa markaziga joylashtirib hisobga olish', 'Hisoblangan massa markazini muvozanatlash orqali tekshirish'],
  rw: 'Astronomlar boshqa yulduzlar atrofidagi sayyoralarni yulduzning yulduz–sayyora massa markazi atrofida chayqalishini sezib topadi.',
  r: ['x_mm = Σ(mx) / Σm, massa boʻyicha vaznli oʻrtacha.', 'Massa markazi ogʻirroq massaga yaqinroq.', 'Har bir qismni oʻz massa markazidagi nuqtaviy massa deb hisoblang.', 'Tizim massa markazining toʻgʻri ostida muvozanatlashadi.'],
  hk: 'Yer va Oy Yer markazi atrofida aylanmaydi — ikkalasi ham ular orasidagi bir nuqta atrofida aylanadi. U qayerda va uni qanday hisoblash mumkin?',
  tz: 'Keyingi safar: nima uchun uchida turgan konus yiqiladi, asosida turgani esa joyida qoladi.',
  q: calcQs.uz,
};

// ─────────────────────────────── Stable, Unstable and Neutral Equilibrium ───────────────────────────────

const typesQs = bank('s-equilibrium-types', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A ball rests at the bottom of a bowl. You nudge it slightly. What happens?', o: ['It rolls back to the bottom: stable equilibrium', 'It rolls away: unstable equilibrium', 'It stays where you put it: neutral equilibrium', 'It floats upwards'], e: 'Any small displacement raises the ball, and gravity brings it back down to the lowest point.', h: 'Does the nudge raise or lower the ball?' },
    uz: { p: 'Shar kosaning tubida turibdi. Uni biroz turtib yuborasiz. Nima boʻladi?', o: ['U tubga qaytib dumalaydi: turgʻun muvozanat', 'U dumalab ketadi: turgʻunmas muvozanat', 'U qoʻygan joyingizda qoladi: befarq muvozanat', 'U yuqoriga suzib chiqadi'], e: 'Har qanday kichik siljish sharni koʻtaradi va gravitatsiya uni eng past nuqtaga qaytaradi.', h: 'Turtki sharni koʻtaradimi yoki pasaytiradimi?' },
  },
  {
    t: 'match', d: 1,
    en: { p: 'Match each situation with its type of equilibrium.', pairs: [['Ball in a bowl', 'stable'], ['Ball on top of an upturned bowl', 'unstable'], ['Ball on a flat table', 'neutral'], ['Pencil balanced on its point', 'unstable (again)']], e: 'Stable: it returns. Unstable: it moves further away. Neutral: it stays in its new position.', h: 'What happens after a small nudge?' },
    uz: { p: 'Har bir vaziyatni muvozanat turi bilan moslang.', pairs: [['Kosadagi shar', 'turgʻun'], ['Agʻdarilgan kosa ustidagi shar', 'turgʻunmas'], ['Tekis stoldagi shar', 'befarq'], ['Uchida muvozanatlashgan qalam', 'turgʻunmas (yana)']], e: 'Turgʻun: qaytadi. Turgʻunmas: yanada uzoqlashadi. Befarq: yangi holatida qoladi.', h: 'Kichik turtkidan keyin nima boʻladi?' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In stable equilibrium, a small displacement raises the centre of mass.', e: 'True. Raising the centre of mass increases gravitational potential energy, so gravity pulls the object back to its lowest position.', h: 'Objects tend to move to lower energy.' },
    uz: { p: 'Turgʻun muvozanatda kichik siljish massa markazini koʻtaradi.', e: 'Toʻgʻri. Massa markazini koʻtarish gravitatsion potensial energiyani oshiradi, shuning uchun gravitatsiya jismni eng past holatiga qaytaradi.', h: 'Jismlar kamroq energiyaga intiladi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cone stands on its tip. Why is this unstable equilibrium?', o: ['Any tilt lowers the centre of mass, and the weight’s moment tips it further', 'The cone is too light', 'The base is too wide', 'The tip pushes it up'], e: 'Tilting moves the weight line outside the tiny point of support, giving a moment that increases the tilt.', h: 'Does tilting raise or lower the centre of mass?' },
    uz: { p: 'Konus uchida turibdi. Nima uchun bu turgʻunmas muvozanat?', o: ['Har qanday ogʻish massa markazini pasaytiradi va ogʻirlik momenti uni yanada ogʻdiradi', 'Konus juda yengil', 'Asosi juda keng', 'Uchi uni yuqoriga itaradi'], e: 'Ogʻish ogʻirlik chizigʻini kichik tayanch nuqtasidan tashqariga chiqaradi va ogʻishni oshiruvchi moment beradi.', h: 'Ogʻish massa markazini koʻtaradimi yoki pasaytiradimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cone lies on its side on a table. You roll it a little. Which type of equilibrium is this?', o: ['Neutral: its centre of mass stays at the same height', 'Stable', 'Unstable', 'It is not in equilibrium'], e: 'Rolling on its curved side keeps the centre of mass at a constant height, so it simply stays in its new position.', h: 'Does the height of the centre of mass change?' },
    uz: { p: 'Konus stolda yonboshlab yotibdi. Uni biroz dumalatasiz. Bu qaysi turdagi muvozanat?', o: ['Befarq: uning massa markazi bir xil balandlikda qoladi', 'Turgʻun', 'Turgʻunmas', 'U muvozanatda emas'], e: 'Egri yon tomoni bilan dumalash massa markazini oʻzgarmas balandlikda saqlaydi, shuning uchun u shunchaki yangi holatida qoladi.', h: 'Massa markazining balandligi oʻzgaradimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A cone stands on its flat base. You tilt it slightly and let go. What happens?', o: ['It falls back onto its base: stable equilibrium', 'It falls over', 'It stays tilted', 'It spins'], e: 'Tilting raises the centre of mass while the weight line is still over the base; its moment rotates the cone back.', h: 'Where is the weight line after a small tilt?' },
    uz: { p: 'Konus tekis asosida turibdi. Uni biroz ogʻdirib, qoʻyib yuborasiz. Nima boʻladi?', o: ['U asosiga qaytib tushadi: turgʻun muvozanat', 'U agʻdarilib tushadi', 'U ogʻgan holda qoladi', 'U aylanadi'], e: 'Ogʻish ogʻirlik chizigʻi hali asos ustida boʻlganda massa markazini koʻtaradi; uning momenti konusni orqaga aylantiradi.', h: 'Kichik ogʻishdan keyin ogʻirlik chizigʻi qayerda?' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'An object in unstable equilibrium is not really in equilibrium at all.', e: 'False. At the balance point the resultant force and moment are zero, so it IS in equilibrium. It is just that the slightest disturbance grows instead of dying away.', h: 'What are the forces at the exact balance point?' },
    uz: { p: 'Turgʻunmas muvozanatdagi jism aslida umuman muvozanatda emas.', e: 'Notoʻgʻri. Muvozanat nuqtasida teng taʼsir etuvchi kuch va moment nol, demak u muvozanatda. Faqat eng kichik buzilish soʻnib ketish oʻrniga kuchayadi.', h: 'Aynan muvozanat nuqtasida kuchlar qanday?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does the gravitational potential energy of an object change with position in each type of equilibrium?', o: ['Stable: at a minimum. Unstable: at a maximum. Neutral: constant', 'Stable: at a maximum. Unstable: at a minimum', 'It is always zero', 'It is the same in all three'], e: 'A ball in a valley (minimum) is stable, on a hilltop (maximum) unstable, on a flat plain (constant) neutral.', h: 'Valley, hilltop, plain.' },
    uz: { p: 'Har bir muvozanat turida jismning gravitatsion potensial energiyasi holat bilan qanday oʻzgaradi?', o: ['Turgʻun: minimumda. Turgʻunmas: maksimumda. Befarq: oʻzgarmas', 'Turgʻun: maksimumda. Turgʻunmas: minimumda', 'U doim nol', 'Uchalasida bir xil'], e: 'Vodiydagi shar (minimum) turgʻun, tepalik choʻqqisidagisi (maksimum) turgʻunmas, tekis tekislikdagisi (oʻzgarmas) befarq.', h: 'Vodiy, choʻqqi, tekislik.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A toy “wobbly man” has a heavy, rounded base. However far you push it, it springs back upright. Why?', o: ['Its very low centre of mass rises whenever it tilts, so it is in stable equilibrium at every angle it can reach', 'It has a spring inside', 'It is lighter at the bottom', 'It is in neutral equilibrium'], e: 'With a heavy rounded base, tilting rolls the toy so the centre of mass rises; gravity always brings it back to upright.', h: 'What happens to its centre of mass when it tilts?' },
    uz: { p: '“Vanka-vstanka” oʻyinchogʻining asosi ogʻir va yumaloq. Uni qanchalik uzoq itarmang, u qayta tik turadi. Nima uchun?', o: ['Uning juda past massa markazi har ogʻganda koʻtariladi, shuning uchun u erisha oladigan har bir burchakda turgʻun muvozanatda', 'Uning ichida prujina bor', 'U pastda yengilroq', 'U befarq muvozanatda'], e: 'Ogʻir yumaloq asos bilan ogʻish oʻyinchoqni shunday dumalatadiki, massa markazi koʻtariladi; gravitatsiya uni doim tik holatga qaytaradi.', h: 'U ogʻganda massa markaziga nima boʻladi?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for deciding the type of equilibrium in order.', items: ['Find the object’s centre of mass', 'Imagine a small displacement', 'Decide whether the centre of mass rises, falls or stays level', 'Rises: stable; falls: unstable; level: neutral'], e: 'The change in height of the centre of mass, after a small nudge, decides everything.', h: 'Centre of mass first, then the nudge.' },
    uz: { p: 'Muvozanat turini aniqlash bosqichlarini tartiblang.', items: ['Jismning massa markazini topish', 'Kichik siljishni tasavvur qilish', 'Massa markazi koʻtariladimi, tushadimi yoki bir sathda qoladimi — aniqlash', 'Koʻtariladi: turgʻun; tushadi: turgʻunmas; bir sathda: befarq'], e: 'Kichik turtkidan keyin massa markazi balandligining oʻzgarishi hammasini hal qiladi.', h: 'Avval massa markazi, soʻng turtki.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains why a pencil cannot be balanced on its sharpened point. Which line is wrong?', lines: ['The pencil’s weight acts at its centre of mass, high above the point', 'If perfectly vertical, the weight line passes through the point and there is no moment', 'Tilting it slightly raises the centre of mass, so it falls back', 'Any tilt moves the weight line beside the point, giving a moment that increases the tilt'], e: 'Tilting a pencil on its point LOWERS its centre of mass — that is why the equilibrium is unstable and it falls further.', h: 'Does tilting raise or lower the centre of mass here?' },
    uz: { p: 'Oʻquvchi nima uchun qalamni oʻtkir uchida muvozanatlab boʻlmasligini tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Qalam ogʻirligi uning uchidan ancha yuqoridagi massa markazida taʼsir etadi', 'Mutlaqo vertikal boʻlsa, ogʻirlik chizigʻi uchidan oʻtadi va moment yoʻq', 'Uni biroz ogʻdirish massa markazini koʻtaradi, shuning uchun u orqaga qaytadi', 'Har qanday ogʻish ogʻirlik chizigʻini uchning yoniga suradi va ogʻishni oshiruvchi moment beradi'], e: 'Uchidagi qalamni ogʻdirish uning massa markazini PASAYTIRADI — shuning uchun muvozanat turgʻunmas va u yanada ogʻadi.', h: 'Bu yerda ogʻish massa markazini koʻtaradimi yoki pasaytiradimi?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A metre rule hangs from a pin through a hole near its top end. Which type of equilibrium is it in?', o: ['Stable: the centre of mass is below the pivot', 'Unstable', 'Neutral', 'It is not in equilibrium'], e: 'With the centre of mass below the pivot, any swing raises it, and the weight’s moment brings the rule back.', h: 'Is the centre of mass above or below the pivot?' },
    uz: { p: 'Metrli chizgʻich yuqori uchiga yaqin teshikdan oʻtgan toʻgʻnogʻichga osilgan. U qaysi turdagi muvozanatda?', o: ['Turgʻun: massa markazi tayanch nuqtadan pastda', 'Turgʻunmas', 'Befarq', 'U muvozanatda emas'], e: 'Massa markazi tayanch nuqtadan pastda boʻlganda har qanday tebranish uni koʻtaradi va ogʻirlik momenti chizgʻichni qaytaradi.', h: 'Massa markazi tayanch nuqtadan yuqoridami yoki pastdami?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The same metre rule is pivoted exactly at its centre of mass (its 50 cm mark). Which type of equilibrium is it in?', o: ['Neutral: it stays at whatever angle you leave it', 'Stable', 'Unstable', 'Not equilibrium'], e: 'Rotating about its own centre of mass does not change that point’s height, so the weight never has a moment.', h: 'Does the centre of mass move when it turns?' },
    uz: { p: 'Oʻsha metrli chizgʻich aynan massa markazida (50 sm belgisida) tayanchga oʻrnatilgan. U qaysi turdagi muvozanatda?', o: ['Befarq: u siz qoldirgan har qanday burchakda qoladi', 'Turgʻun', 'Turgʻunmas', 'Muvozanat emas'], e: 'Oʻz massa markazi atrofida aylanish oʻsha nuqta balandligini oʻzgartirmaydi, shuning uchun ogʻirlik hech qachon momentga ega boʻlmaydi.', h: 'U aylanganda massa markazi siljiydimi?' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A rule balanced on a pivot BELOW its centre of mass is in unstable equilibrium.', e: 'True. With the centre of mass above the pivot, any tilt lowers it and the weight’s moment tips the rule further.', h: 'Like a pencil on its point.' },
    uz: { p: 'Massa markazidan PASTDAGI tayanchda muvozanatlashgan chizgʻich turgʻunmas muvozanatda.', e: 'Toʻgʻri. Massa markazi tayanch nuqtadan yuqorida boʻlganda har qanday ogʻish uni pasaytiradi va ogʻirlik momenti chizgʻichni yanada ogʻdiradi.', h: 'Uchidagi qalam kabi.' },
  },
  {
    t: 'fill', a: 0, u: 'J', d: 2,
    en: { p: 'Complete the sentence.', sen: 'Rolling a ball across a perfectly level table changes its gravitational potential energy by ___ J.', e: 'The height does not change, so neither does the GPE: neutral equilibrium.', h: 'Does the height change?' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Sharni mutlaqo gorizontal stol boʻylab dumalatish uning gravitatsion potensial energiyasini ___ J ga oʻzgartiradi.', e: 'Balandlik oʻzgarmaydi, demak GPE ham oʻzgarmaydi: befarq muvozanat.', h: 'Balandlik oʻzgaradimi?' },
  },
  {
    t: 'num', a: 0.49, u: 'J', d: 3, tol: 0.03,
    en: { p: 'Tilting a 2.0 kg box onto one edge raises its centre of mass by 2.5 cm. How much energy does this take? (g = 9.8 N/kg)', s: ['ΔE = mgΔh', '= 2.0 × 9.8 × 0.025', '= 0.49 J'], e: 'This energy is what the box gives back as it falls back onto its base — the sign of stable equilibrium.', h: 'Convert 2.5 cm to metres.' },
    uz: { p: '2.0 kg li qutini bir qirrasiga ogʻdirish uning massa markazini 2.5 sm ga koʻtaradi. Buning uchun qancha energiya kerak? (g = 9.8 N/kg)', s: ['ΔE = mgΔh', '= 2.0 × 9.8 × 0.025', '= 0.49 J'], e: 'Quti asosiga qaytib tushganda aynan shu energiyani qaytaradi — turgʻun muvozanat belgisi.', h: '2.5 sm ni metrga aylantiring.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A ship floats upright. Engineers say it is stable if, when it rolls, the buoyancy force creates a moment that rolls it back. What would make a ship unstable?', o: ['Too much heavy cargo stacked high, raising the centre of mass', 'A wide, flat hull', 'Heavy ballast low in the hull', 'Empty fuel tanks at the top'], e: 'A high centre of mass can make the weight’s moment win when the ship rolls, so it capsizes. Ballast low down keeps it stable.', h: 'Low centre of mass is stable.' },
    uz: { p: 'Kema tik suzib yuribdi. Muhandislar aytishicha, kema chayqalganda Arximed kuchi uni qaytaruvchi moment hosil qilsa, u turgʻun. Kemani nima turgʻunmas qiladi?', o: ['Baland taxlangan haddan tashqari koʻp ogʻir yuk, massa markazini koʻtarib', 'Keng, tekis korpus', 'Korpus pastidagi ogʻir ballast', 'Tepadagi boʻsh yoqilgʻi baklari'], e: 'Baland massa markazi kema chayqalganda ogʻirlik momentini ustun qilishi mumkin, shunda u agʻdariladi. Pastdagi ballast uni turgʻun saqlaydi.', h: 'Past massa markazi — turgʻun.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which object is in neutral equilibrium?', o: ['A football lying on a flat pitch', 'A chair on four legs', 'A pencil on its point', 'A pendulum hanging at rest'], e: 'A ball on a flat surface stays wherever it is rolled. The chair and the pendulum are stable; the pencil is unstable.', h: 'Which stays where you move it?' },
    uz: { p: 'Qaysi jism befarq muvozanatda?', o: ['Tekis maydonda yotgan futbol toʻpi', 'Toʻrt oyoqli stul', 'Uchidagi qalam', 'Tinch osilib turgan mayatnik'], e: 'Tekis sirtdagi toʻp qayerga dumalatilsa, oʻsha yerda qoladi. Stul va mayatnik turgʻun; qalam turgʻunmas.', h: 'Qaysi biri siz siljitgan joyda qoladi?' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A pendulum hanging at rest is in unstable equilibrium.', e: 'False. Its centre of mass is below the pivot; pull it aside and it swings back. That is stable equilibrium.', h: 'Where is its centre of mass?' },
    uz: { p: 'Tinch osilib turgan mayatnik turgʻunmas muvozanatda.', e: 'Notoʻgʻri. Uning massa markazi tayanch nuqtadan pastda; uni chetga torting — u qaytib tebranadi. Bu turgʻun muvozanat.', h: 'Uning massa markazi qayerda?' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does a tightrope walker find it easier with a long, drooping pole?', o: ['The pole lowers the combined centre of mass towards (or below) the rope, making balance more stable', 'The pole makes the rope stronger', 'The pole is lighter than air', 'The pole pushes the walker upwards'], e: 'The lower the combined centre of mass relative to the support, the more stable the balance. A drooping pole carries mass well below the walker’s hands.', h: 'Where does the pole put extra mass?' },
    uz: { p: 'Nima uchun dorbozga uzun, pastga egilgan xoda bilan osonroq?', o: ['Xoda umumiy massa markazini dorga (yoki undan pastga) tushiradi, muvozanatni turgʻunroq qiladi', 'Xoda dorni mustahkamroq qiladi', 'Xoda havodan yengil', 'Xoda dorbozni yuqoriga itaradi'], e: 'Umumiy massa markazi tayanchga nisbatan qanchalik past boʻlsa, muvozanat shunchalik turgʻun. Pastga egilgan xoda massani dorbozning qoʻllaridan ancha pastda tutadi.', h: 'Xoda qoʻshimcha massani qayerga joylashtiradi?' },
  },
  {
    t: 'num', a: 3, u: '', d: 1,
    en: { p: 'How many types of equilibrium are there, according to what happens after a small displacement?', s: ['Returns: stable', 'Moves further away: unstable; stays put: neutral', 'number of types = 3'], e: 'Stable, unstable and neutral — decided by whether the centre of mass rises, falls or stays level.', h: 'Count them.' },
    uz: { p: 'Kichik siljishdan keyin nima boʻlishiga qarab muvozanatning nechta turi bor?', s: ['Qaytadi: turgʻun', 'Yanada uzoqlashadi: turgʻunmas; joyida qoladi: befarq', 'turlar soni = 3'], e: 'Turgʻun, turgʻunmas va befarq — massa markazi koʻtarilishi, tushishi yoki bir sathda qolishiga qarab aniqlanadi.', h: 'Ularni sanang.' },
  },
  {
    t: 'mcq', a: 0, d: 2, practical: true,
    en: { p: 'Practical: you hang a card from a pin through a hole near its edge, then through a hole exactly at its centre of mass. What do you observe?', o: ['From the edge hole it always swings back to one position; from the centre hole it stays at any angle', 'It swings back in both cases', 'It stays at any angle in both cases', 'It falls off the pin from the centre hole'], e: 'Edge hole: centre of mass below the pivot — stable. Centre hole: pivot at the centre of mass — neutral. A neat check that you found the centre of mass correctly.', h: 'Compare the pivot with the centre of mass each time.' },
    uz: { p: 'Amaliy: kartonni chetiga yaqin teshikdan, soʻng aynan massa markazidagi teshikdan toʻgʻnogʻichga osasiz. Nimani kuzatasiz?', o: ['Chetdagi teshikdan u doim bitta holatga qaytib tebranadi; markazdagi teshikdan u har qanday burchakda qoladi', 'Ikkala holatda ham qaytib tebranadi', 'Ikkala holatda ham har qanday burchakda qoladi', 'Markazdagi teshikdan u toʻgʻnogʻichdan tushib ketadi'], e: 'Chetdagi teshik: massa markazi tayanch nuqtadan pastda — turgʻun. Markazdagi teshik: tayanch nuqta massa markazida — befarq. Massa markazini toʻgʻri topganingizni tekshirishning qulay usuli.', h: 'Har safar tayanch nuqtani massa markazi bilan solishtiring.' },
  },
  {
    t: 'num', a: 1.18, u: 'cm', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a uniform box 20 cm tall and 10 cm wide stands on a bench. You tilt it on one bottom edge until it is just about to topple, with its centre of mass directly above that edge. How far has its centre of mass risen?', s: ['Before: centre of mass 10 cm above the bench', 'At the tipping point it is directly above the edge: √(5² + 10²) ≈ 11.18 cm high', 'rise ≈ 11.18 − 10 = 1.18 cm'], e: 'Only 1.18 cm of rise tips this tall, narrow box. A wider or shorter box would need a bigger rise, so it is more stable.', h: 'At the tipping point the centre of mass is a distance √(5² + 10²) from the edge.' },
    uz: { p: 'Amaliy: balandligi 20 sm va eni 10 sm boʻlgan bir jinsli quti skameykada turibdi. Uni bir pastki qirrasiga, agʻdarilish arafasigacha, massa markazi oʻsha qirraning toʻgʻri ustida boʻlguncha ogʻdirasiz. Uning massa markazi qanchaga koʻtarilgan?', s: ['Oldin: massa markazi skameykadan 10 sm balandda', 'Agʻdarilish arafasida u qirraning toʻgʻri ustida: √(5² + 10²) ≈ 11.18 sm balandda', 'koʻtarilish ≈ 11.18 − 10 = 1.18 sm'], e: 'Bu baland, tor qutini agʻdarish uchun atigi 1.18 sm koʻtarilish yetarli. Kengroq yoki pastroq quti kattaroq koʻtarilishni talab qilardi, shuning uchun u turgʻunroq.', h: 'Agʻdarilish arafasida massa markazi qirradan √(5² + 10²) masofada.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The same object can be in stable, unstable or neutral equilibrium depending on how it is supported.', e: 'True. A cone is stable on its base, unstable on its tip and neutral on its side; a rule is stable, neutral or unstable depending on where the pivot is.', h: 'Think of the cone.' },
    uz: { p: 'Bir xil jism qanday tayanilganiga qarab turgʻun, turgʻunmas yoki befarq muvozanatda boʻlishi mumkin.', e: 'Toʻgʻri. Konus asosida turgʻun, uchida turgʻunmas, yonboshida befarq; chizgʻich tayanch nuqta qayerdaligiga qarab turgʻun, befarq yoki turgʻunmas.', h: 'Konusni oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are tall, narrow bookcases often fixed to the wall?', o: ['Their high centre of mass needs only a small tilt to move outside the narrow base, so they topple easily', 'Walls make them lighter', 'It stops the shelves bending', 'Bookcases are in neutral equilibrium'], e: 'A tall, narrow object only has to be raised a little before it tips: its stable equilibrium is easily upset, especially if someone climbs it.', h: 'High centre of mass, narrow base.' },
    uz: { p: 'Nima uchun baland, tor kitob javonlari koʻpincha devorga mahkamlanadi?', o: ['Ularning baland massa markazi tor asosdan chiqishi uchun kichik ogʻish kifoya, shuning uchun ular oson agʻdariladi', 'Devorlar ularni yengillashtiradi', 'Bu tokchalarning egilishini toʻxtatadi', 'Kitob javonlari befarq muvozanatda'], e: 'Baland, tor jismni agʻdarish uchun uni ozgina koʻtarish yetarli: uning turgʻun muvozanati, ayniqsa kimdir unga chiqsa, oson buziladi.', h: 'Baland massa markazi, tor asos.' },
  },
]);

export const sEquilibriumTypes: Lesson = {
  id: 's-equilibrium-types',
  title: 'Stable, Unstable and Neutral Equilibrium',
  tagline: 'Nudge it — does it come back, fall away or stay put?',
  level: 2,
  hook: 'A cone can rest on its base, on its tip, or on its side. In all three positions the forces balance — so why does only one of them survive a gentle nudge?',
  teaser: 'Next time: will it slide first, or tip over first?',
  concepts: [
    { heading: 'Three responses to a nudge', body: 'An object in equilibrium can respond to a small push in three ways. **Stable**: it returns (a ball in a bowl). **Unstable**: it moves further away (a pencil on its point). **Neutral**: it stays in its new position (a ball on a flat table).' },
    { heading: 'Watch the centre of mass', body: 'Imagine a small displacement. If the centre of mass **rises**, the equilibrium is **stable**; if it **falls**, it is **unstable**; if it stays at the **same height**, it is **neutral**. Equivalently, the potential energy is at a minimum, a maximum or constant.' },
    { heading: 'Pivots', body: 'A body hanging with its centre of mass **below** the pivot is stable; pivoted exactly **at** its centre of mass it is neutral; balanced with its centre of mass **above** the pivot it is unstable.' },
    { heading: 'Lower is more stable', body: 'A **lower centre of mass** makes stable equilibrium harder to upset: the object must be raised further before it can tip. That is why ships carry ballast low down and wobbly toys have heavy rounded bases.' },
  ],
  formulas: [
    {
      name: 'Energy to raise the centre of mass',
      expr: 'ΔE = m g Δh',
      vars: [
        { sym: 'ΔE', meaning: 'change in gravitational potential energy', unit: 'J' },
        { sym: 'm', meaning: 'mass', unit: 'kg' },
        { sym: 'g', meaning: 'gravitational field strength', unit: 'N/kg' },
        { sym: 'Δh', meaning: 'rise of the centre of mass', unit: 'm' },
      ],
      note: 'Stable: Δh > 0 for any small displacement. Unstable: Δh < 0. Neutral: Δh = 0.',
    },
  ],
  visual: { kind: 'center-of-mass', params: { mode: 'tilt' }, caption: 'Tilt the block. While its weight line stays over the base, its centre of mass rises and it falls back: stable equilibrium.' },
  worked: {
    title: 'A cone in three positions',
    steps: ['On its base: tilting raises the centre of mass — stable', 'On its tip: tilting lowers the centre of mass — unstable', 'On its side: rolling keeps the centre of mass at the same height — neutral', 'In all three, the resultant force and moment are zero at rest'],
  },
  objectives: ['Distinguish stable, unstable and neutral equilibrium', 'Decide the type of equilibrium from how the centre of mass moves after a small displacement', 'Explain why a low centre of mass increases stability'],
  realWorld: 'Naval architects calculate a ship’s stability for every way it might be loaded, so that it always rolls back upright in heavy seas.',
  questions: typesQs.questions,
  review: ['Stable: returns after a nudge; unstable: moves away; neutral: stays.', 'Centre of mass rises: stable; falls: unstable; level: neutral.', 'Centre of mass below a pivot is stable.', 'A lower centre of mass makes an object harder to tip.'],
};

export const sEquilibriumTypesUz: LessonPack = {
  c: [
    ['Turtkiga uch xil javob', 'Muvozanatdagi jism kichik turtkiga uch xil javob berishi mumkin. **Turgʻun**: qaytadi (kosadagi shar). **Turgʻunmas**: yanada uzoqlashadi (uchidagi qalam). **Befarq**: yangi holatida qoladi (tekis stoldagi shar).'],
    ['Massa markazini kuzating', 'Kichik siljishni tasavvur qiling. Agar massa markazi **koʻtarilsa**, muvozanat **turgʻun**; agar **tushsa**, **turgʻunmas**; agar **bir xil balandlikda** qolsa, **befarq**. Boshqacha aytganda, potensial energiya minimumda, maksimumda yoki oʻzgarmas.'],
    ['Tayanch nuqtalar', 'Massa markazi tayanch nuqtadan **pastda** boʻlgan holda osilgan jism turgʻun; **aynan** massa markazida tayanchga oʻrnatilgani befarq; massa markazi tayanch nuqtadan **yuqorida** boʻlgan holda muvozanatlashgani turgʻunmas.'],
    ['Pastroq — turgʻunroq', '**Pastroq massa markazi** turgʻun muvozanatni buzishni qiyinlashtiradi: jism agʻdarilishidan oldin uni balandroq koʻtarish kerak. Shuning uchun kemalar ballastni pastda tashiydi, vanka-vstanka oʻyinchoqlarining asosi esa ogʻir va yumaloq.'],
  ],
  f: [{ n: 'Massa markazini koʻtarish uchun energiya', v: ['gravitatsion potensial energiya oʻzgarishi', 'massa', 'gravitatsion maydon kuchlanganligi', 'massa markazining koʻtarilishi'], note: 'Turgʻun: har qanday kichik siljishda Δh > 0. Turgʻunmas: Δh < 0. Befarq: Δh = 0.' }],
  cap: 'Brusokni ogʻdiring. Uning ogʻirlik chizigʻi asos ustida qolar ekan, massa markazi koʻtariladi va u qaytib tushadi: turgʻun muvozanat.',
  w: { t: 'Uch holatdagi konus', s: ['Asosida: ogʻish massa markazini koʻtaradi — turgʻun', 'Uchida: ogʻish massa markazini pasaytiradi — turgʻunmas', 'Yonboshida: dumalash massa markazini bir xil balandlikda saqlaydi — befarq', 'Uchalasida ham tinch holatda teng taʼsir etuvchi kuch va moment nol'] },
  obj: ['Turgʻun, turgʻunmas va befarq muvozanatni farqlash', 'Kichik siljishdan keyin massa markazi qanday harakatlanishiga qarab muvozanat turini aniqlash', 'Nima uchun past massa markazi turgʻunlikni oshirishini tushuntirish'],
  rw: 'Kema muhandislari kemaning har qanday yuklanish holati uchun turgʻunligini hisoblaydi, shunda u kuchli toʻlqinlarda doim qaytib tik holatga keladi.',
  r: ['Turgʻun: turtkidan keyin qaytadi; turgʻunmas: uzoqlashadi; befarq: qoladi.', 'Massa markazi koʻtariladi: turgʻun; tushadi: turgʻunmas; bir sathda: befarq.', 'Tayanch nuqtadan pastdagi massa markazi turgʻun.', 'Pastroq massa markazi jismni agʻdarishni qiyinlashtiradi.'],
  hk: 'Konus asosida, uchida yoki yonboshida tura oladi. Uchala holatda ham kuchlar muvozanatlashadi — unda nima uchun faqat bittasi yengil turtkiga bardosh beradi?',
  tz: 'Keyingi safar: u avval sirpanadimi yoki avval agʻdariladimi?',
  q: typesQs.uz,
};

export const NEW_STATICS_6 = [
  { unitId: 'statics-u2', lesson: sComFind, uz: sComFindUz, title: 'Massa markazini topish', tagline: 'Ikki marta osing — chiziqlar javobda kesishadi', prediction: { en: 'Can an object’s centre of mass be in a place where there is no material at all?', uz: 'Jismning massa markazi umuman material yoʻq joyda boʻlishi mumkinmi?' } },
  { unitId: 'statics-u2', lesson: sComCalc, uz: sComCalcUz, title: 'Massa markazini hisoblash', tagline: 'Massa qayerdaligining vaznli oʻrtachasi', prediction: { en: 'A 3 kg mass and a 1 kg mass sit 1 m apart. Is their centre of mass halfway between them?', uz: '3 kg va 1 kg massalar bir-biridan 1 m uzoqlikda turibdi. Ularning massa markazi aynan oʻrtadami?' } },
  { unitId: 'statics-u2', lesson: sEquilibriumTypes, uz: sEquilibriumTypesUz, title: 'Turgʻun, turgʻunmas va befarq muvozanat', tagline: 'Turtib koʻring — qaytadimi, ketadimi yoki qoladimi?', prediction: { en: 'A cone balanced on its tip and a cone on its base are both in equilibrium. What is the difference?', uz: 'Uchida muvozanatlashgan konus ham, asosida turgan konus ham muvozanatda. Farqi nimada?' } },
];
