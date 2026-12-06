import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Statics unit 1 (forces in balance). */
export const CH_STATICS_1 = challengeSet('statics-u1', [
  {
    l: 's-balanced-1d',
    t: 'num',
    a: 150,
    u: 'N',
    en: {
      p: 'In a tug of war, team A pulls left with 950 N and team B pulls right with 800 N. The rope stays still because a coach also holds it. How big is the coach’s force?',
      s: ['For balance the forces must add to zero', 'Coach’s force = 950 − 800 = 150 N, pulling to the right'],
      e: 'At rest the resultant force is zero, so the coach must supply the 150 N that team B is short of, pulling to the right.',
      h: 'Left forces = right forces.',
    },
    uz: {
      p: 'Arqon tortishda A jamoa chapga 950 N, B jamoa oʻngga 800 N kuch bilan tortadi. Arqonni murabbiy ham ushlab turgani uchun u qimirlamaydi. Murabbiyning kuchi qancha?',
      s: ['Muvozanat uchun kuchlar yigʻindisi nolga teng boʻlishi kerak', 'Murabbiyning kuchi = 950 − 800 = 150 N, oʻngga tortadi'],
      e: 'Tinch holatda teng taʼsir etuvchi kuch nolga teng, shuning uchun murabbiy B jamoaga yetishmayotgan 150 N ni oʻngga tortib beradi.',
      h: 'Chap kuchlar = oʻng kuchlar.',
    },
  },
  {
    l: 's-two-strings',
    t: 'num',
    a: 11.5,
    u: 'N',
    practical: true,
    en: {
      p: 'A 2.0 kg picture hangs from a nail by a string. Each half of the string makes 60° with the horizontal. Taking g = 10 N/kg, what is the tension in each half?',
      s: ['Vertical balance: 2 T sin 60° = m g = 20 N', 'T = 20 / (2 × 0.866) = 11.5 N'],
      e: 'Each half holds up part of the weight through its vertical component. The flatter the string, the bigger the tension needed, which is why a tight horizontal string can snap.',
      h: '2 T sin θ = weight.',
    },
    uz: {
      p: '2.0 kg surat mixga ip bilan osilgan. Ipning har bir yarmi gorizont bilan 60° burchak hosil qiladi. g = 10 N/kg deb olsak, har bir yarmidagi taranglik kuchi qancha?',
      s: ['Vertikal muvozanat: 2 T sin 60° = m g = 20 N', 'T = 20 / (2 × 0.866) = 11.5 N'],
      e: 'Har bir yarmi ogʻirlikning bir qismini vertikal tashkil etuvchisi orqali ushlab turadi. Ip qanchalik yotiq boʻlsa, shuncha katta taranglik kerak, shuning uchun gorizontal tortilgan ip uzilib ketishi mumkin.',
      h: '2 T sin θ = ogʻirlik.',
    },
  },
  {
    l: 's-resolving',
    t: 'num',
    a: 50,
    u: 'N',
    en: {
      p: 'A 10 kg box is held still on a smooth slope at 30° by a rope parallel to the slope. Taking g = 10 N/kg, what is the tension in the rope?',
      s: ['Along the slope: T = m g sin θ', 'T = 10 × 10 × sin 30° = 100 × 0.5 = 50 N'],
      e: 'Resolve along the slope: the rope must cancel the weight’s component down the slope. The normal force handles the component into the slope.',
      h: 'Resolve parallel to the slope.',
    },
    uz: {
      p: '10 kg quti 30° li silliq qiyalikda qiyalikka parallel arqon bilan qimirlamay ushlab turiladi. g = 10 N/kg deb olsak, arqondagi taranglik kuchi qancha?',
      s: ['Qiyalik boʻylab: T = m g sin θ', 'T = 10 × 10 × sin 30° = 100 × 0.5 = 50 N'],
      e: 'Kuchlarni qiyalik boʻylab ajrating: arqon ogʻirlikning qiyalik boʻylab pastga tashkil etuvchisini yoʻqqa chiqarishi kerak. Qiyalikka perpendikulyar tashkil etuvchini normal kuch muvozanatlaydi.',
      h: 'Qiyalikka parallel ajrating.',
    },
  },
  {
    l: 's-limiting-friction',
    t: 'num',
    a: 0.51,
    u: '',
    practical: true,
    en: {
      p: 'A block rests on a wooden board. You slowly tilt the board and the block just starts to slide when the board is at 27° to the horizontal. What is the coefficient of static friction?',
      s: ['At the point of slipping, μ = tan θ', 'μ = tan 27° = 0.51'],
      e: 'At the angle where sliding begins, friction is at its limit: μ m g cos θ = m g sin θ, so μ = tan θ. This tilting-board method needs only a protractor.',
      h: 'μ = tan θ at the slipping angle.',
    },
    uz: {
      p: 'Brusok yogʻoch taxta ustida turibdi. Siz taxtani asta-sekin qiyalatasiz va taxta gorizontga 27° burchak hosil qilganda brusok endigina sirpana boshlaydi. Tinchlikdagi ishqalanish koeffitsiyenti qancha?',
      s: ['Sirpanish boshlanish paytida μ = tan θ', 'μ = tan 27° = 0.51'],
      e: 'Sirpanish boshlanadigan burchakda ishqalanish oʻz chegarasida: μ m g cos θ = m g sin θ, demak μ = tan θ. Bu qiyalatish usuli uchun faqat transportir kerak.',
      h: 'Sirpanish burchagida μ = tan θ.',
    },
  },
  {
    l: 's-triangle',
    t: 'mcq',
    a: 1,
    en: {
      p: 'Three forces act on an object that stays at rest. If you draw the three force arrows tip to tail, what do you get?',
      o: ['A straight line', 'A closed triangle', 'An open shape with a gap', 'A circle'],
      e: 'Balanced forces add to zero, so drawn tip to tail they end where they began, forming a closed triangle. A gap would be the resultant force.',
      h: 'The resultant is zero.',
    },
    uz: {
      p: 'Tinch turgan jismga uchta kuch taʼsir qiladi. Uchta kuch strelkasini birining uchiga ikkinchisining boshini qoʻyib chizsangiz, nima hosil boʻladi?',
      o: ['Toʻgʻri chiziq', 'Yopiq uchburchak', 'Uzilishi bor ochiq shakl', 'Aylana'],
      e: 'Muvozanatlashgan kuchlar yigʻindisi nolga teng, shuning uchun ular boshlangan joyida tugaydi va yopiq uchburchak hosil qiladi. Uzilish teng taʼsir etuvchi kuchni bildirardi.',
      h: 'Teng taʼsir etuvchi kuch nolga teng.',
    },
  },
  {
    l: 's-pulley-systems',
    t: 'num',
    a: 80,
    u: '%',
    practical: true,
    en: {
      p: 'A pulley block has 4 rope sections supporting a 400 N load. In the lab you measure the effort needed to lift it as 125 N. What is the efficiency of the pulley system?',
      s: ['Ideal effort = 400 / 4 = 100 N', 'Efficiency = ideal effort / actual effort × 100 = 100 / 125 × 100 = 80 %'],
      e: 'With 4 supporting sections the ideal effort is a quarter of the load. Friction and the weight of the lower pulley make the real effort larger.',
      h: 'Ideal effort = load ÷ number of sections.',
    },
    uz: {
      p: 'Bloklar tizimida 400 N yukni 4 ta arqon boʻlagi ushlab turadi. Laboratoriyada uni koʻtarish uchun kerak boʻlgan kuchni 125 N deb oʻlchaysiz. Bloklar tizimining FIK qancha?',
      s: ['Ideal kuch = 400 / 4 = 100 N', 'FIK = ideal kuch / haqiqiy kuch × 100 = 100 / 125 × 100 = 80 %'],
      e: '4 ta ushlab turuvchi boʻlakda ideal kuch yukning choragiga teng. Ishqalanish va pastki blokning ogʻirligi haqiqiy kuchni kattaroq qiladi.',
      h: 'Ideal kuch = yuk ÷ boʻlaklar soni.',
    },
  },
  {
    l: 's-moving-eq',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: when a lift moves upwards at a constant speed, the tension in its cable equals the total weight of the lift and its passengers.',
      e: 'True. Constant velocity means zero acceleration, so the forces are balanced, exactly as if the lift were at rest. Equilibrium does not need the object to be still.',
      h: 'Constant velocity → balanced forces.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: lift oʻzgarmas tezlikda yuqoriga harakatlanganda uning trosidagi taranglik kuchi lift va yoʻlovchilarning umumiy ogʻirligiga teng.',
      e: 'Rost. Oʻzgarmas tezlik nol tezlanishni bildiradi, shuning uchun kuchlar muvozanatda, xuddi lift tinch turgandek. Muvozanat uchun jism qimirlamasligi shart emas.',
      h: 'Oʻzgarmas tezlik → muvozanatlashgan kuchlar.',
    },
  },
]);
