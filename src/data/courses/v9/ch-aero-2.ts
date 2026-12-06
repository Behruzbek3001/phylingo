import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Aerospace unit 1 (rocket propulsion). */
export const CH_AERO_2 = challengeSet('aerospace-u1', [
  {
    l: 'x-thrust',
    t: 'num',
    a: 100000,
    u: 'N',
    en: {
      p: 'A rocket engine expels 40 kg of exhaust gas every second at 2500 m/s relative to the rocket. What thrust does it produce?',
      s: ['Thrust = mass flow rate × exhaust speed', 'F = 40 × 2500 = 100 000 N'],
      e: 'Thrust is the rate at which momentum is given to the exhaust. By Newton’s third law the gas pushes the rocket forward just as hard.',
      h: 'F = (Δm / Δt) × v.',
    },
    uz: {
      p: 'Raketa dvigateli har sekundda 40 kg chiqindi gazni raketaga nisbatan 2500 m/s tezlik bilan chiqaradi. U qanday tortish kuchi hosil qiladi?',
      s: ['Tortish kuchi = massa sarfi × chiqish tezligi', 'F = 40 × 2500 = 100 000 N'],
      e: 'Tortish kuchi — chiqindi gazga impuls berilish tezligi. Nyutonning uchinchi qonuniga koʻra gaz raketani xuddi shunday kuch bilan oldinga itaradi.',
      h: 'F = (Δm / Δt) × v.',
    },
  },
  {
    l: 'x-launch',
    t: 'num',
    a: 6,
    u: 'm/s²',
    en: {
      p: 'A 50 000 kg rocket stands on the launch pad and its engines produce 800 kN of thrust. Taking g = 10 m/s², what is its acceleration at lift-off?',
      s: ['Resultant force = thrust − weight = 800 000 − 50 000 × 10 = 300 000 N', 'a = 300 000 / 50 000 = 6 m/s²'],
      e: 'The thrust must be greater than the weight for the rocket to leave the pad at all. As fuel burns, the mass falls and the acceleration grows.',
      h: 'Subtract the weight first.',
    },
    uz: {
      p: '50 000 kg raketa uchirish maydonchasida turibdi va dvigatellari 800 kN tortish kuchi hosil qiladi. g = 10 m/s² deb olsak, koʻtarilish paytidagi tezlanishi qancha?',
      s: ['Teng taʼsir etuvchi kuch = tortish kuchi − ogʻirlik = 800 000 − 50 000 × 10 = 300 000 N', 'a = 300 000 / 50 000 = 6 m/s²'],
      e: 'Raketa maydonchadan umuman koʻtarilishi uchun tortish kuchi ogʻirlikdan katta boʻlishi kerak. Yoqilgʻi yongani sari massa kamayadi va tezlanish ortadi.',
      h: 'Avval ogʻirlikni ayiring.',
    },
  },
  {
    l: 'x-deltav',
    t: 'num',
    a: 4160,
    u: 'm/s',
    en: {
      p: 'A rocket stage has an exhaust speed of 3000 m/s. Its mass is 4 times larger when full than when empty. What change in velocity can it give, by the rocket equation?',
      s: ['Δv = v_e ln(m₀ / m_f) = 3000 × ln 4', 'Δv = 3000 × 1.386 = 4160 m/s'],
      e: 'The rocket equation shows why reaching orbit (about 9400 m/s including losses) is so hard: the mass ratio must grow exponentially for each extra bit of Δv.',
      h: 'Δv = v_e ln(m₀ / m_f).',
    },
    uz: {
      p: 'Raketa bosqichining chiqish tezligi 3000 m/s. Uning toʻla holatdagi massasi boʻsh holatdagidan 4 marta katta. Raketa tenglamasiga koʻra u qanday tezlik oʻzgarishini bera oladi?',
      s: ['Δv = v_e ln(m₀ / m_f) = 3000 × ln 4', 'Δv = 3000 × 1.386 = 4160 m/s'],
      e: 'Raketa tenglamasi orbitaga chiqish (yoʻqotishlar bilan taxminan 9400 m/s) nima uchun bunchalik qiyinligini koʻrsatadi: har bir qoʻshimcha Δv uchun massalar nisbati eksponensial oʻsishi kerak.',
      h: 'Δv = v_e ln(m₀ / m_f).',
    },
  },
  {
    l: 'x-propellants',
    t: 'num',
    a: 2940,
    u: 'm/s',
    en: {
      p: 'An engine has a specific impulse of 300 s. Taking g₀ = 9.81 m/s², what is its effective exhaust speed?',
      s: ['v_e = I_sp × g₀', 'v_e = 300 × 9.81 = 2940 m/s'],
      e: 'Specific impulse is how long one kilogram-weight of propellant can produce one kilogram-weight of thrust. A higher I_sp means a faster exhaust and more Δv from the same fuel.',
      h: 'v_e = I_sp × g₀.',
    },
    uz: {
      p: 'Dvigatelning solishtirma impulsi 300 s. g₀ = 9.81 m/s² deb olsak, uning samarali chiqish tezligi qancha?',
      s: ['v_e = I_sp × g₀', 'v_e = 300 × 9.81 = 2940 m/s'],
      e: 'Solishtirma impuls — bir kilogramm ogʻirlikdagi yoqilgʻi qancha vaqt davomida bir kilogramm ogʻirlikdagi tortish kuchi hosil qila olishi. Kattaroq I_sp tezroq chiqindi va bir xil yoqilgʻidan koʻproq Δv degani.',
      h: 'v_e = I_sp × g₀.',
    },
  },
  {
    l: 'x-impulse',
    t: 'num',
    a: 9,
    u: 'N s',
    practical: true,
    en: {
      p: 'A thrust stand records a model rocket motor producing an average thrust of 6.0 N for 1.5 s. What is its total impulse?',
      s: ['Total impulse = average thrust × burn time', 'I = 6.0 × 1.5 = 9 N s'],
      e: 'The total impulse is the area under the thrust–time curve. Model motors are classed by it: 5–10 N s is a class C motor.',
      h: 'Area under the thrust–time graph.',
    },
    uz: {
      p: 'Tortish stendi model raketa dvigatelining 1.5 s davomida oʻrtacha 6.0 N tortish kuchi hosil qilishini qayd etadi. Uning toʻliq impulsi qancha?',
      s: ['Toʻliq impuls = oʻrtacha tortish kuchi × yonish vaqti', 'I = 6.0 × 1.5 = 9 N s'],
      e: 'Toʻliq impuls tortish kuchi–vaqt egri chizigʻi ostidagi yuzaga teng. Model dvigatellar shu boʻyicha sinflanadi: 5–10 N s — C sinfidagi dvigatel.',
      h: 'Tortish kuchi–vaqt grafigi ostidagi yuza.',
    },
  },
  {
    l: 'x-model-rockets',
    t: 'num',
    a: 86.6,
    u: 'm',
    practical: true,
    en: {
      p: 'To find how high a model rocket went, you stand 50 m from the launch pad and measure the angle to the rocket at its highest point with a clinometer: 60°. How high did it go?',
      s: ['tan θ = height / distance', 'Height = 50 × tan 60° = 50 × 1.732 = 86.6 m'],
      e: 'This simple triangulation needs only a tape measure and a protractor with a plumb line. Two observers on opposite sides give a more reliable result.',
      h: 'Height = distance × tan θ.',
    },
    uz: {
      p: 'Model raketa qanchalik baland koʻtarilganini topish uchun siz uchirish maydonchasidan 50 m uzoqlikda turib, klinometr bilan raketaning eng yuqori nuqtasigacha burchakni oʻlchaysiz: 60°. U qanchalik baland koʻtarildi?',
      s: ['tan θ = balandlik / masofa', 'Balandlik = 50 × tan 60° = 50 × 1.732 = 86.6 m'],
      e: 'Bu oddiy triangulyatsiya uchun faqat ruletka va shoqulli transportir kerak. Qarama-qarshi tomonlardagi ikki kuzatuvchi ishonchliroq natija beradi.',
      h: 'Balandlik = masofa × tan θ.',
    },
  },
  {
    l: 'x-stages',
    t: 'mcq',
    a: 2,
    en: {
      p: 'Why do large rockets use several stages?',
      o: ['To make the rocket look more impressive', 'Because one engine cannot burn fuel for more than a minute', 'Empty tanks and engines are dropped, so the rest of the rocket has less mass to accelerate', 'To make the rocket heavier at the top'],
      e: 'Carrying empty tanks all the way to orbit wastes Δv. Dropping them lets each later stage start with a much better mass ratio.',
      h: 'Think about the mass ratio.',
    },
    uz: {
      p: 'Nima uchun katta raketalar bir necha bosqichdan iborat?',
      o: ['Raketa taʼsirliroq koʻrinishi uchun', 'Chunki bitta dvigatel bir minutdan ortiq yoqilgʻi yoqa olmaydi', 'Boʻsh baklar va dvigatellar tashlab yuboriladi, shuning uchun raketaning qolgan qismida tezlatish kerak boʻlgan massa kamroq', 'Raketaning yuqori qismini ogʻirroq qilish uchun'],
      e: 'Boʻsh baklarni orbitagacha olib borish Δv ni isrof qiladi. Ularni tashlab yuborish har bir keyingi bosqichga ancha yaxshi massalar nisbati bilan boshlashga imkon beradi.',
      h: 'Massalar nisbati haqida oʻylang.',
    },
  },
  {
    l: 'x-rocket-momentum',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: a rocket engine works in the vacuum of space because it pushes on its own exhaust gas, not on the air around it.',
      e: 'True. The rocket throws gas backwards and the gas pushes the rocket forwards (conservation of momentum). With no air in the way, it actually works slightly better.',
      h: 'Momentum of the exhaust.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: raketa dvigateli koinot vakuumida ishlaydi, chunki u atrofidagi havoga emas, oʻz chiqindi gaziga tayanib itaradi.',
      e: 'Rost. Raketa gazni orqaga otadi, gaz esa raketani oldinga itaradi (impulsning saqlanishi). Yoʻlda havo boʻlmagani uchun u hatto biroz yaxshiroq ishlaydi.',
      h: 'Chiqindi gaz impulsi.',
    },
  },
]);
