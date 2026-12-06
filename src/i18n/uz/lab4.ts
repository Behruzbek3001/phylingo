/** Uzbek interface text for the v4 laboratory experiments (labels, sim controls and analysis steps). */
export const lab4: Record<string, string> = {
  // Shared workspace text
  'Where is this used?': 'Bu qayerda qoʻllaniladi?',
  'Your prediction and your data': 'Bashoratingiz va maʼlumotlaringiz',
  'You predicted': 'Siz bashorat qilgansiz',
  'Look back at your table and graph, then choose the conclusion your measurements support. You will see how it compares with your prediction at the end.':
    'Jadvalingiz va grafigingizga qayta qarang, soʻng oʻlchovlaringiz qoʻllab-quvvatlaydigan xulosani tanlang. Oxirida u bashoratingiz bilan qanday solishtirilishini koʻrasiz.',
  'Statics and Rotation': 'Statika va aylanish',

  // Speed, distance and time
  'Speed, Distance and Time': 'Tezlik, masofa va vaqt',
  'distance between the gates': 'darvozalar orasidagi masofa',
  'Time a toy car between two light gates.': 'Oʻyinchoq mashinaning ikki yorugʻlik darvozasi orasidagi vaqtini oʻlchang.',
  'Find how the time between two light gates depends on how far apart they are when the car moves at a steady speed.':
    'Mashina oʻzgarmas tezlikda harakatlanganda ikki yorugʻlik darvozasi orasidagi vaqt ular orasidagi masofaga qanday bogʻliqligini aniqlang.',
  'Distance between gates': 'Darvozalar orasidagi masofa',
  'Motor setting': 'Dvigatel rejimi',
  'A toy car running between two light gates on a track': 'Yoʻlakdagi ikki yorugʻlik darvozasi orasida harakatlanayotgan oʻyinchoq mashina',
  'distance along the track (m)': 'yoʻlak boʻylab masofa (m)',
  'Run the car': 'Mashinani yurgizish',
  'Distance between the gates d': 'Darvozalar orasidagi masofa d',
  'Time between the gates t': 'Darvozalar orasidagi vaqt t',
  'The car reaches a steady speed before gate A. The timer starts when the car breaks beam A and stops at beam B.':
    'Mashina A darvozasigacha oʻzgarmas tezlikka erishadi. Sekundomer mashina A nurini kesganda ishga tushadi va B nurida toʻxtaydi.',
  'distance between the gates (m)': 'darvozalar orasidagi masofa (m)',
  'motor setting {n}': '{n}-dvigatel rejimi',

  // Constant acceleration
  'Constant Acceleration': 'Oʻzgarmas tezlanish',
  'Watch the velocity–time graph of an accelerating cart.': 'Tezlanayotgan aravachaning tezlik–vaqt grafigini kuzating.',
  'Investigate how the final velocity depends on the acceleration when the starting velocity and the time are kept the same.':
    'Boshlangʻich tezlik va vaqt oʻzgarmaganda oxirgi tezlik tezlanishga qanday bogʻliqligini tadqiq qiling.',
  'Initial velocity': 'Boshlangʻich tezlik',
  Distance: 'Masofa',
  'A cart accelerating along a straight track': 'Toʻgʻri yoʻlak boʻylab tezlanayotgan aravacha',
  Run: 'Yurgizish',
  'Initial velocity u': 'Boshlangʻich tezlik u',
  'Acceleration a': 'Tezlanish a',
  'Run time': 'Harakat vaqti',
  'Model: the acceleration stays exactly constant for the whole run, and there is no friction or air resistance.':
    'Model: butun harakat davomida tezlanish aynan oʻzgarmas, ishqalanish va havo qarshiligi yoʻq.',
  'this run (prediction)': 'bu harakat (bashorat)',
  'this run so far': 'bu harakat hozirgacha',

  // Hooke’s law
  'Hooke’s Law': 'Guk qonuni',
  'Load a spring and measure how far it stretches.': 'Prujinaga yuk osing va u qanchalik choʻzilishini oʻlchang.',
  'Find how the extension of a spring depends on the force stretching it, and where Hooke’s law stops working.':
    'Prujinaning choʻzilishi uni choʻzayotgan kuchga qanday bogʻliqligini va Guk qonuni qayerda bajarilmay qolishini aniqlang.',
  'Record loads above zero and below the elastic limit, where Hooke’s law applies.':
    'Noldan katta va elastiklik chegarasidan kichik yuklarni yozib oling — Guk qonuni shu oraliqda bajariladi.',
  Force: 'Kuch',
  'F / x': 'F / x',
  Extension: 'Choʻzilish',
  'A spring hanging from a clamp stand with slotted masses and a ruler': 'Shtativga osilgan, yuklar va chizgʻichli prujina',
  'Past the elastic limit: the spring is being permanently stretched and no longer obeys Hooke’s law.':
    'Elastiklik chegarasidan oʻtildi: prujina qoldiq deformatsiyaga uchramoqda va endi Guk qonuniga boʻysunmaydi.',
  'Hanging mass': 'Osilgan massa',
  'Read the extension where the red pointer meets the ruler: 0 is the unloaded length.':
    'Choʻzilishni qizil koʻrsatkich chizgʻichga tekkan joydan oʻqing: 0 — yuksiz uzunlik.',

  // Mechanical power
  'Mechanical Power': 'Mexanik quvvat',
  'time taken': 'ketgan vaqt',
  'Lift a crate with a winch and measure the power.': 'Chigʻir bilan yashikni koʻtaring va quvvatni oʻlchang.',
  'Investigate how the power needed depends on the time taken to do the same work.':
    'Bir xil ishni bajarish uchun kerakli quvvat ketgan vaqtga qanday bogʻliqligini tadqiq qiling.',
  Work: 'Ish',
  'An electric winch lifting a crate': 'Yashikni koʻtarayotgan elektr chigʻir',
  'Lift the crate': 'Yashikni koʻtarish',
  'Mass of the crate': 'Yashik massasi',
  'Height lifted': 'Koʻtarilish balandligi',
  'Time taken (winch speed setting)': 'Ketgan vaqt (chigʻir tezligi rejimi)',
  'Model: the crate rises at a steady speed, so all the work goes into potential energy; losses in the motor and pulley are ignored.':
    'Model: yashik oʻzgarmas tezlikda koʻtariladi, shuning uchun butun ish potensial energiyaga aylanadi; dvigatel va blokdagi yoʻqotishlar hisobga olinmaydi.',
  'time taken (s)': 'ketgan vaqt (s)',
  'power (W)': 'quvvat (W)',

  // Moments and levers
  'Moments and Levers': 'Momentlar va richaglar',
  'right weight': 'oʻng yuk',
  'Balance a beam by moving weights along it.': 'Yuklarni toʻsin boʻylab surib, uni muvozanatlang.',
  'Find how the balancing distance of a weight depends on its size, using the principle of moments.':
    'Momentlar qoidasidan foydalanib, yukning muvozanat masofasi uning kattaligiga qanday bogʻliqligini aniqlang.',
  'Left weight': 'Chap yuk',
  'Left distance': 'Chap masofa',
  'Right weight': 'Oʻng yuk',
  'Right distance': 'Oʻng masofa',
  'Clockwise moment': 'Soat mili boʻyicha moment',
  'A beam balanced on a pivot with weights hanging on each side': 'Ikki tomoniga yuklar osilgan, tayanchda muvozanatlashgan toʻsin',
  'Turns clockwise': 'Soat mili boʻyicha aylanadi',
  'Turns anticlockwise': 'Soat miliga qarshi aylanadi',
  'Left weight W₁': 'Chap yuk W₁',
  'Left distance d₁': 'Chap masofa d₁',
  'Right weight W₂': 'Oʻng yuk W₂',
  'Right distance d₂': 'Oʻng masofa d₂',
  'Anticlockwise moment W₁ d₁': 'Soat miliga qarshi moment W₁ d₁',
  'Clockwise moment W₂ d₂': 'Soat mili boʻyicha moment W₂ d₂',
  'Model: a light, rigid beam pivoted at its centre; distances are measured from the pivot.':
    'Model: markazidan tayanchga oʻrnatilgan yengil, qattiq toʻsin; masofalar tayanchdan oʻlchanadi.',
  'right weight (N)': 'oʻng yuk (N)',
  'balancing distance (m)': 'muvozanat masofasi (m)',

  // Centre of mass and stability
  'Centre of Mass and Stability': 'Massa markazi va barqarorlik',
  'base width': 'asos kengligi',
  'Tilt a block until it topples.': 'Blokni agʻdarilguncha qiyalating.',
  'Investigate how the width of an object’s base affects how far it can be tilted before it topples.':
    'Jism asosining kengligi uni agʻdarilishdan oldin qanchalik qiyalatish mumkinligiga qanday taʼsir qilishini tadqiq qiling.',
  'Base width': 'Asos kengligi',
  'Centre of mass height': 'Massa markazi balandligi',
  'Toppled at': 'Agʻdarilish burchagi',
  'Predicted angle': 'Bashorat qilingan burchak',
  'A block standing on a platform that can be tilted': 'Qiyalatiladigan platformada turgan blok',
  'Toppled at {a}°': '{a}° da agʻdarildi',
  Standing: 'Turibdi',
  'Width of the base b': 'Asos kengligi b',
  'Height of the centre of mass h': 'Massa markazi balandligi h',
  'Tilt of the platform': 'Platforma qiyaligi',
  'Predicted tipping angle tan θ = (b/2) / h': 'Bashorat qilingan agʻdarilish burchagi tan θ = (b/2) / h',
  'Weight line falls': 'Ogʻirlik chizigʻi',
  'inside the base': 'asos ichida',
  'outside the base': 'asosdan tashqarida',
  'Stand the block up again': 'Blokni qayta tik qoʻyish',
  'Model: a uniform block that does not slide; it topples when the vertical line through its centre of mass passes outside its base.':
    'Model: sirpanmaydigan bir jinsli blok; u massa markazidan oʻtuvchi vertikal chiziq asosidan tashqariga chiqqanda agʻdariladi.',
  'width of the base (cm)': 'asos kengligi (cm)',
  'tipping angle (°)': 'agʻdarilish burchagi (°)',

  // Analysis steps (T`` templates)
  'At a steady speed, time is directly proportional to distance: double the distance and the time doubles.':
    'Oʻzgarmas tezlikda vaqt masofaga toʻgʻri proporsional: masofani ikki marta oshirsangiz, vaqt ham ikki marta ortadi.',
  'Use trial 1: the gates were {0} m apart and the timer read {1} s. Calculate the average speed.':
    '1-urinishdan foydalaning: darvozalar orasi {0} m, sekundomer {1} s koʻrsatdi. Oʻrtacha tezlikni hisoblang.',
  'The ratio of distance to time is the speed — it is the same in every trial at one motor setting.':
    'Masofaning vaqtga nisbati — tezlik; bitta dvigatel rejimida u har bir urinishda bir xil.',
  'At the same speed, the longest distance takes the longest time.': 'Bir xil tezlikda eng uzun masofa eng koʻp vaqt oladi.',
  'Use trial 1: u = {0} m/s and a = {1} m/s² for {2} s. Calculate the final velocity.':
    '1-urinishdan foydalaning: u = {0} m/s va a = {1} m/s², {2} s davomida. Oxirgi tezlikni hisoblang.',
  'The prediction from v = u + a t matches the final velocity you measured.': 'v = u + a t boʻyicha bashorat siz oʻlchagan oxirgi tezlikka mos keladi.',
  'Still trial 1: how far did the cart travel? Use s = u t + ½ a t².': 'Yana 1-urinish: aravacha qancha masofa bosib oʻtdi? s = u t + ½ a t² dan foydalaning.',
  'This is the area under the velocity–time line for that run.': 'Bu oʻsha harakat uchun tezlik–vaqt chizigʻi ostidagi yuza.',
  'With the same starting velocity and time, the largest acceleration gives the largest final velocity.':
    'Boshlangʻich tezlik va vaqt bir xil boʻlganda eng katta tezlanish eng katta oxirgi tezlikni beradi.',
  'Below the elastic limit, extension is directly proportional to force: double the force and the extension doubles.':
    'Elastiklik chegarasidan past choʻzilish kuchga toʻgʻri proporsional: kuchni ikki marta oshirsangiz, choʻzilish ham ikki marta ortadi.',
  'Use trial 1: a force of {0} N stretched the spring by {1} cm. Calculate the spring constant in N/m.':
    '1-urinishdan foydalaning: {0} N kuch prujinani {1} cm ga choʻzdi. Prujina bikrligini N/m da hisoblang.',
  'Every reading below the elastic limit gives the same k: that is what proportional means.':
    'Elastiklik chegarasidan past har bir oʻlchov bir xil k beradi: proporsional degani shu.',
  'The largest load stretches the spring the most.': 'Eng katta yuk prujinani eng koʻp choʻzadi.',
  'For the same work, power is inversely proportional to time: take twice as long and you need half the power.':
    'Bir xil ish uchun quvvat vaqtga teskari proporsional: ikki marta uzoq vaqt sarflasangiz, ikki marta kam quvvat kerak boʻladi.',
  'Use trial 1: a {0} kg crate was lifted {1} m in {2} s. Calculate the power. (g = 9.81 m/s²)':
    '1-urinishdan foydalaning: {0} kg li yashik {2} s da {1} m ga koʻtarildi. Quvvatni hisoblang. (g = 9.81 m/s²)',
  'This matches the power in your table.': 'Bu jadvalingizdagi quvvatga mos keladi.',
  'The quickest lift needs the most power.': 'Eng tez koʻtarish eng koʻp quvvat talab qiladi.',
  'At balance W₂ d₂ is fixed, so the balancing distance is inversely proportional to the weight.':
    'Muvozanatda W₂ d₂ oʻzgarmaydi, shuning uchun muvozanat masofasi yukka teskari proporsional.',
  'Use trial 1: {0} N hangs {1} m left of the pivot. Where must the {2} N weight hang on the right?':
    '1-urinishdan foydalaning: {0} N yuk tayanchdan {1} m chapda osilgan. {2} N li yuk oʻng tomonda qayerga osilishi kerak?',
  'The principle of moments predicts exactly the distance at which you balanced the beam.':
    'Momentlar qoidasi siz toʻsinni muvozanatlagan masofani aynan bashorat qiladi.',
  'The smallest weight has to hang furthest from the pivot.': 'Eng kichik yuk tayanchdan eng uzoqda osilishi kerak.',
  'The widest base needs the largest tilt before it topples.': 'Eng keng asosli blok agʻdarilishi uchun eng katta qiyalik kerak.',
  'Use trial 1: base {0} cm wide, centre of mass {1} cm high. Calculate the tipping angle.':
    '1-urinishdan foydalaning: asos kengligi {0} cm, massa markazi {1} cm balandlikda. Agʻdarilish burchagini hisoblang.',
  'The block toppled at the first whole degree past this angle — the model and your measurement agree.':
    'Blok shu burchakdan keyingi birinchi butun gradusda agʻdarildi — model va oʻlchovingiz bir-biriga mos.',
  'Compare your measured and predicted angles. Why is each measured angle slightly larger?':
    'Oʻlchangan va bashorat qilingan burchaklarni solishtiring. Nima uchun har bir oʻlchangan burchak biroz kattaroq?',
  'The block only topples once the tilt has passed the predicted angle': 'Blok faqat qiyalik bashorat qilingan burchakdan oʻtgandan keyingina agʻdariladi',
  'The model is wrong by a large amount': 'Model ancha xato',
  'Friction makes the block slide first': 'Ishqalanish tufayli blok avval sirpanadi',
  'The predicted angle ignores the base width': 'Bashorat qilingan burchak asos kengligini hisobga olmaydi',
  'The platform tilts in 1° steps, so toppling is detected at the first whole degree beyond the exact angle.':
    'Platforma 1° qadam bilan qiyalanadi, shuning uchun agʻdarilish aniq burchakdan keyingi birinchi butun gradusda qayd etiladi.',
  'Look at how the tilt slider moves.': 'Qiyalik surgichi qanday harakatlanishiga qarang.',
};
