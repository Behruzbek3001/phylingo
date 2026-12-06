import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Foundations batch 4: Change in Velocity (unit 4), Lines of Best Fit and Area Under a Graph (unit 5). */

// ─────────────────────── Vector Subtraction and Change in Velocity ───────────────────────

const changeQs = bank('f-vector-change', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How is the change in velocity, Δv, worked out?', o: ['final velocity − initial velocity', 'initial velocity − final velocity', 'final velocity + initial velocity', 'final velocity × initial velocity'], e: 'Any change is “after minus before”: Δv = v − u. Because velocity is a vector, the subtraction must take directions into account.', h: 'Change = after − before.' },
    uz: { p: 'Tezlik oʻzgarishi Δv qanday hisoblanadi?', o: ['oxirgi tezlik − boshlangʻich tezlik', 'boshlangʻich tezlik − oxirgi tezlik', 'oxirgi tezlik + boshlangʻich tezlik', 'oxirgi tezlik × boshlangʻich tezlik'], e: 'Har qanday oʻzgarish “keyin minus oldin”: Δv = v − u. Tezlik vektor boʻlgani uchun ayirishda yoʻnalishlar hisobga olinishi kerak.', h: 'Oʻzgarish = keyin − oldin.' },
  },
  {
    t: 'num', a: 15, u: 'm/s', d: 1,
    en: { p: 'A car speeds up along a straight road from 10 m/s to 25 m/s. What is its change in velocity?', s: ['Δv = v − u', 'Δv = 25 − 10', 'Δv = 15 m/s (forwards)'], e: 'Both velocities point the same way, so the subtraction is simple: 15 m/s forwards.', h: 'After minus before.' },
    uz: { p: 'Mashina toʻgʻri yoʻlda 10 m/s dan 25 m/s gacha tezlashadi. Uning tezlik oʻzgarishi qancha?', s: ['Δv = v − u', 'Δv = 25 − 10', 'Δv = 15 m/s (oldinga)'], e: 'Ikkala tezlik bir tomonga yoʻnalgan, shuning uchun ayirish oddiy: oldinga 15 m/s.', h: 'Keyin minus oldin.' },
  },
  {
    t: 'num', a: 9, u: 'm/s', d: 2,
    en: { p: 'A ball moving right at 5 m/s hits a wall and bounces straight back at 4 m/s. Taking right as positive, what is the size of its change in velocity?', s: ['u = +5 m/s, v = −4 m/s', 'Δv = v − u = −4 − 5', 'size of Δv = 9 m/s (to the left)'], e: 'The ball has to lose its 5 m/s to the right AND gain 4 m/s to the left: a change of 9 m/s, not 1 m/s.', h: 'The bounce reverses the direction, so the final velocity is negative.', m: 'Subtracting the speeds, 5 − 4 = 1 m/s, ignores the change of direction.' },
    uz: { p: 'Oʻngga 5 m/s tezlikda harakatlanayotgan shar devorga urilib, toʻgʻri orqaga 4 m/s tezlikda qaytadi. Oʻngni musbat deb olsak, uning tezlik oʻzgarishi kattaligi qancha?', s: ['u = +5 m/s, v = −4 m/s', 'Δv = v − u = −4 − 5', 'Δv kattaligi = 9 m/s (chapga)'], e: 'Shar oʻngga yoʻnalgan 5 m/s ni yoʻqotishi VA chapga 4 m/s olishi kerak: oʻzgarish 1 m/s emas, 9 m/s.', h: 'Urilish yoʻnalishni teskarisiga oʻzgartiradi, demak oxirgi tezlik manfiy.', m: 'Tezliklarni ayirish, 5 − 4 = 1 m/s, yoʻnalish oʻzgarishini eʼtiborga olmaydi.' },
  },
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A ball that hits a wall at 5 m/s and bounces straight back at 5 m/s has zero change in velocity.', e: 'False. Its speed is unchanged but its direction reversed: Δv = −5 − (+5) = −10 m/s, a change of 10 m/s.', h: 'Velocity includes direction.' },
    uz: { p: 'Devorga 5 m/s tezlikda urilib, toʻgʻri orqaga 5 m/s tezlikda qaytgan sharning tezlik oʻzgarishi nolga teng.', e: 'Notoʻgʻri. Uning tezligi kattaligi oʻzgarmagan, lekin yoʻnalishi teskarisiga oʻzgargan: Δv = −5 − (+5) = −10 m/s, 10 m/s oʻzgarish.', h: 'Tezlik yoʻnalishni ham oʻz ichiga oladi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How do you subtract a vector u from a vector v on a diagram?', o: ['Add v to an arrow the same length as u but pointing the opposite way', 'Subtract the lengths of the two arrows', 'Add the lengths of the two arrows', 'Swap the directions of both arrows'], e: 'v − u = v + (−u). Reverse u, then add it tip-to-tail as usual.', h: 'Subtracting is adding the negative.' },
    uz: { p: 'Chizmada v vektordan u vektorni qanday ayirasiz?', o: ['v ga u bilan bir xil uzunlikdagi, lekin teskari yoʻnalgan strelkani qoʻshasiz', 'Ikki strelka uzunliklarini ayirasiz', 'Ikki strelka uzunliklarini qoʻshasiz', 'Ikkala strelka yoʻnalishini almashtirasiz'], e: 'v − u = v + (−u). u ni teskari qiling, soʻng odatdagidek uchini dumiga qoʻyib qoʻshing.', h: 'Ayirish — manfiysini qoʻshish.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car moving east slows from 20 m/s to 10 m/s. What is its change in velocity?', o: ['10 m/s west', '10 m/s east', '30 m/s west', 'Zero'], e: 'With east positive: Δv = 10 − 20 = −10 m/s, which means 10 m/s west. Slowing down is a change in velocity opposite to the motion.', h: 'A negative change points the negative way.' },
    uz: { p: 'Sharqqa harakatlanayotgan mashina 20 m/s dan 10 m/s gacha sekinlashadi. Uning tezlik oʻzgarishi qanday?', o: ['Gʻarbga 10 m/s', 'Sharqqa 10 m/s', 'Gʻarbga 30 m/s', 'Nol'], e: 'Sharqni musbat desak: Δv = 10 − 20 = −10 m/s, bu gʻarbga 10 m/s degani. Sekinlashish — harakatga teskari yoʻnalgan tezlik oʻzgarishi.', h: 'Manfiy oʻzgarish manfiy tomonga yoʻnalgan.' },
  },
  {
    t: 'num', a: 14.1, u: 'm/s', d: 2, tol: 0.02,
    en: { p: 'A car turns a corner at a steady speed, from 10 m/s east to 10 m/s north. What is the size of its change in velocity?', s: ['Δv = v − u = (10 north) + (10 west)', 'The two parts are at right angles: |Δv| = √(10² + 10²)', '|Δv| = 14.1 m/s'], e: 'Even at constant speed, turning changes the velocity — here by 14.1 m/s. That change is why turning needs a force.', h: 'Reverse the east velocity (it becomes west), then add it to the north one with Pythagoras.' },
    uz: { p: 'Mashina burilishda oʻzgarmas tezlik bilan sharqqa 10 m/s dan shimolga 10 m/s ga buriladi. Uning tezlik oʻzgarishi kattaligi qancha?', s: ['Δv = v − u = (shimolga 10) + (gʻarbga 10)', 'Ikki qism toʻgʻri burchak ostida: |Δv| = √(10² + 10²)', '|Δv| = 14.1 m/s'], e: 'Tezlik kattaligi oʻzgarmasa ham, burilish tezlikni oʻzgartiradi — bu yerda 14.1 m/s ga. Aynan shu oʻzgarish tufayli burilish uchun kuch kerak.', h: 'Sharqqa tezlikni teskarisiga oʻzgartiring (u gʻarbga boʻladi), soʻng uni Pifagor bilan shimolga tezlikka qoʻshing.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'For that car turning from 10 m/s east to 10 m/s north, which way does Δv point?', o: ['North-west', 'North-east', 'South-east', 'Due north'], e: 'Δv = north + west, so it points north-west — towards the inside of the turn, just as the force from the road does.', h: 'Subtracting “east” is the same as adding “west”.' },
    uz: { p: 'Sharqqa 10 m/s dan shimolga 10 m/s ga burilgan oʻsha mashina uchun Δv qayerga yoʻnalgan?', o: ['Shimoli-gʻarbga', 'Shimoli-sharqqa', 'Janubi-sharqqa', 'Toʻgʻri shimolga'], e: 'Δv = shimol + gʻarb, demak u shimoli-gʻarbga — burilishning ichki tomoniga yoʻnalgan, xuddi yoʻlning kuchi kabi.', h: '“Sharq”ni ayirish “gʻarb”ni qoʻshish bilan bir xil.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'An object moving in a circle at a constant speed has a changing velocity.', e: 'True. Its direction changes all the time, so its velocity does too. It is accelerating towards the centre of the circle.', h: 'Does the direction of motion stay the same?' },
    uz: { p: 'Aylana boʻylab oʻzgarmas tezlik bilan harakatlanayotgan jismning tezligi oʻzgarib turadi.', e: 'Toʻgʻri. Uning yoʻnalishi doim oʻzgaradi, demak tezligi ham oʻzgaradi. U aylana markaziga qarab tezlanish oladi.', h: 'Harakat yoʻnalishi bir xil qoladimi?' },
  },
  {
    t: 'num', a: 300, u: 'm/s²', d: 2,
    en: { p: 'A ball’s velocity changes by 9 m/s during a 0.030 s bounce. What is the size of its average acceleration?', s: ['a = Δv / Δt', 'a = 9 / 0.030', 'a = 300 m/s²'], e: 'A big change in a very short time gives a huge acceleration — about 30 times g — which is why the ball squashes.', h: 'Acceleration = change in velocity ÷ time taken.' },
    uz: { p: 'Sharning tezligi 0.030 s davom etgan urilish paytida 9 m/s ga oʻzgaradi. Uning oʻrtacha tezlanishi kattaligi qancha?', s: ['a = Δv / Δt', 'a = 9 / 0.030', 'a = 300 m/s²'], e: 'Juda qisqa vaqtdagi katta oʻzgarish ulkan tezlanish beradi — taxminan 30 g — shuning uchun shar yassilanadi.', h: 'Tezlanish = tezlik oʻzgarishi ÷ ketgan vaqt.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding Δv along a straight line in order.', items: ['Choose a positive direction', 'Give each velocity a + or − sign', 'Subtract: Δv = final − initial', 'Read the sign of the answer as its direction'], e: 'Signs carry the directions in one dimension. Forgetting them is the most common mistake with bounces.', h: 'You need a positive direction before you can give signs.' },
    uz: { p: 'Toʻgʻri chiziq boʻylab Δv ni topish bosqichlarini tartiblang.', items: ['Musbat yoʻnalishni tanlash', 'Har bir tezlikka + yoki − ishorasini berish', 'Ayirish: Δv = oxirgi − boshlangʻich', 'Javob ishorasini uning yoʻnalishi deb oʻqish'], e: 'Bir oʻlchamda yoʻnalishlarni ishoralar tashiydi. Ularni unutish urilishlarda eng koʻp uchraydigan xato.', h: 'Ishoralarni berishdan oldin musbat yoʻnalish kerak.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Taking east as positive, match each change with its Δv.', pairs: [['3 m/s east → 7 m/s east', '4 m/s east'], ['7 m/s east → 3 m/s east', '4 m/s west'], ['3 m/s east → 3 m/s west', '6 m/s west'], ['3 m/s west → 3 m/s east', '6 m/s east']], e: 'Work out v − u with signs each time: +4, −4, −6 and +6 m/s.', h: 'West velocities are negative.' },
    uz: { p: 'Sharqni musbat deb olib, har bir oʻzgarishni uning Δv si bilan moslang.', pairs: [['sharqqa 3 m/s → sharqqa 7 m/s', 'sharqqa 4 m/s'], ['sharqqa 7 m/s → sharqqa 3 m/s', 'gʻarbga 4 m/s'], ['sharqqa 3 m/s → gʻarbga 3 m/s', 'gʻarbga 6 m/s'], ['gʻarbga 3 m/s → sharqqa 3 m/s', 'sharqqa 6 m/s']], e: 'Har safar v − u ni ishoralar bilan hisoblang: +4, −4, −6 va +6 m/s.', h: 'Gʻarbga tezliklar manfiy.' },
  },
  {
    t: 'spot', a: 3, d: 3,
    en: { p: 'A student works out the change in velocity of a tennis ball hit back by a racket. Which line is wrong?', lines: ['The ball arrives at 30 m/s and leaves along the same line at 40 m/s the other way', 'Take the arriving direction as positive: u = +30 m/s, v = −40 m/s', 'Δv = v − u = −40 − 30 = −70 m/s', 'So the size of the change is 10 m/s'], e: 'The working gives 70 m/s, and that is the size of the change. 10 m/s comes from wrongly subtracting the speeds.', h: 'Does the last line agree with the line before it?' },
    uz: { p: 'Oʻquvchi raketka qaytargan tennis toʻpining tezlik oʻzgarishini hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['Toʻp 30 m/s tezlikda keladi va oʻsha chiziq boʻylab teskari tomonga 40 m/s tezlikda ketadi', 'Kelish yoʻnalishini musbat deb olamiz: u = +30 m/s, v = −40 m/s', 'Δv = v − u = −40 − 30 = −70 m/s', 'Demak oʻzgarish kattaligi 10 m/s'], e: 'Hisob 70 m/s beradi va oʻzgarish kattaligi aynan shu. 10 m/s tezliklarni notoʻgʻri ayirishdan kelib chiqadi.', h: 'Oxirgi qator undan oldingi qatorga mos keladimi?' },
  },
  {
    t: 'fill', a: 8, u: 'm/s', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A car speeds up along a straight road from 12 m/s to 20 m/s. Its change in velocity is ___ m/s.', e: 'Δv = 20 − 12 = 8 m/s, in the direction of motion.', h: 'After minus before.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Mashina toʻgʻri yoʻlda 12 m/s dan 20 m/s gacha tezlashadi. Uning tezlik oʻzgarishi ___ m/s.', e: 'Δv = 20 − 12 = 8 m/s, harakat yoʻnalishida.', h: 'Keyin minus oldin.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which has the biggest change in velocity?', o: ['A ball that hits a wall at 6 m/s and bounces back at 6 m/s', 'A car speeding up from 20 m/s to 30 m/s', 'A runner speeding up from 0 to 8 m/s', 'A bus slowing from 15 m/s to 10 m/s'], e: 'The changes are 12, 10, 8 and 5 m/s. Reversing direction doubles the change.', h: 'A bounce counts both the stopping and the coming back.' },
    uz: { p: 'Qaysi birining tezlik oʻzgarishi eng katta?', o: ['Devorga 6 m/s da urilib, 6 m/s da qaytgan shar', '20 m/s dan 30 m/s gacha tezlashgan mashina', '0 dan 8 m/s gacha tezlashgan yuguruvchi', '15 m/s dan 10 m/s gacha sekinlashgan avtobus'], e: 'Oʻzgarishlar 12, 10, 8 va 5 m/s. Yoʻnalishning teskarisiga oʻzgarishi oʻzgarishni ikki baravar oshiradi.', h: 'Urilishda ham toʻxtash, ham qaytish hisobga olinadi.' },
  },
  {
    t: 'num', a: 10, u: 'm/s', d: 3,
    en: { p: 'A puck’s velocity changes from 6 m/s east to 8 m/s north. What is the size of its change in velocity?', s: ['Δv = (8 north) + (6 west)', 'The parts are at right angles: |Δv| = √(8² + 6²) = √100', '|Δv| = 10 m/s'], e: 'Reverse the initial velocity and add: a 6-8-10 right triangle gives a change of 10 m/s.', h: 'Subtracting 6 m/s east is adding 6 m/s west.' },
    uz: { p: 'Shaybaning tezligi sharqqa 6 m/s dan shimolga 8 m/s ga oʻzgaradi. Uning tezlik oʻzgarishi kattaligi qancha?', s: ['Δv = (shimolga 8) + (gʻarbga 6)', 'Qismlar toʻgʻri burchak ostida: |Δv| = √(8² + 6²) = √100', '|Δv| = 10 m/s'], e: 'Boshlangʻich tezlikni teskarisiga oʻzgartiring va qoʻshing: 6-8-10 toʻgʻri burchakli uchburchagi 10 m/s oʻzgarish beradi.', h: 'Sharqqa 6 m/s ni ayirish — gʻarbga 6 m/s ni qoʻshish.' },
  },
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'An object’s acceleration always points in the direction it is moving.', e: 'False. Acceleration points along Δv. A braking car moves forwards but accelerates backwards; a car on a roundabout accelerates towards the centre.', h: 'Think of a car braking.' },
    uz: { p: 'Jismning tezlanishi har doim u harakatlanayotgan tomonga yoʻnalgan.', e: 'Notoʻgʻri. Tezlanish Δv boʻylab yoʻnalgan. Tormozlayotgan mashina oldinga harakatlanadi, lekin orqaga tezlanadi; aylanma yoʻldagi mashina markazga qarab tezlanadi.', h: 'Tormozlayotgan mashinani oʻylang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A car brakes while moving forwards. Which way does its acceleration point?', o: ['Backwards, opposite to its motion', 'Forwards, in its direction of motion', 'Straight down', 'It has no acceleration'], e: 'Its velocity is getting smaller in the forward direction, so Δv — and the acceleration — point backwards.', h: 'Which way does Δv point when the forward speed drops?' },
    uz: { p: 'Mashina oldinga harakatlanayotib tormozlaydi. Uning tezlanishi qayerga yoʻnalgan?', o: ['Orqaga, harakatiga teskari', 'Oldinga, harakat yoʻnalishida', 'Toʻgʻri pastga', 'Uning tezlanishi yoʻq'], e: 'Uning oldinga tezligi kamaymoqda, shuning uchun Δv — va tezlanish — orqaga yoʻnalgan.', h: 'Oldinga tezlik kamayganda Δv qayerga yoʻnaladi?' },
  },
  {
    t: 'num', a: 10, u: 'm/s', d: 2,
    en: { p: 'A dropped ball hits the floor at 6 m/s downwards and rebounds at 4 m/s upwards. What is the size of its change in velocity?', s: ['Take up as positive: u = −6 m/s, v = +4 m/s', 'Δv = v − u = 4 − (−6)', 'Δv = 10 m/s (upwards)'], e: 'The floor has to stop 6 m/s of downward motion and then give 4 m/s upwards: 10 m/s in all.', h: 'The two velocities point in opposite directions.' },
    uz: { p: 'Tashlab yuborilgan shar polga pastga 6 m/s tezlikda urilib, yuqoriga 4 m/s tezlikda qaytadi. Uning tezlik oʻzgarishi kattaligi qancha?', s: ['Yuqorini musbat deb olamiz: u = −6 m/s, v = +4 m/s', 'Δv = v − u = 4 − (−6)', 'Δv = 10 m/s (yuqoriga)'], e: 'Pol pastga 6 m/s harakatni toʻxtatishi, soʻng yuqoriga 4 m/s berishi kerak: jami 10 m/s.', h: 'Ikki tezlik qarama-qarshi tomonlarga yoʻnalgan.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For that bouncing ball (6 m/s down, then 4 m/s up), which way does Δv point?', o: ['Upwards', 'Downwards', 'Horizontally', 'Nowhere: it is zero'], e: 'Δv = +4 − (−6) = +10 m/s with up positive. The floor pushes up, and Δv points the same way as that push.', h: 'Look at the sign of Δv when up is positive.' },
    uz: { p: 'Oʻsha sakragan shar uchun (pastga 6 m/s, soʻng yuqoriga 4 m/s) Δv qayerga yoʻnalgan?', o: ['Yuqoriga', 'Pastga', 'Gorizontal', 'Hech qayerga: u nol'], e: 'Yuqori musbat boʻlganda Δv = +4 − (−6) = +10 m/s. Pol yuqoriga itaradi va Δv shu itarish tomoniga yoʻnalgan.', h: 'Yuqori musbat boʻlganda Δv ishorasiga qarang.' },
  },
  {
    t: 'num', a: 0.8, u: 'm/s', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: in the collisions lab a trolley moving at +0.60 m/s hits a heavier trolley at rest and bounces back at 0.20 m/s. What is the size of its change in velocity?', s: ['u = +0.60 m/s, v = −0.20 m/s', 'Δv = v − u = −0.20 − 0.60', 'size of Δv = 0.80 m/s'], e: 'Because it bounced back, the change (0.80 m/s) is bigger than its starting speed. Multiplied by its mass, this gives the impulse it received.', h: 'The bounce makes the final velocity negative.' },
    uz: { p: 'Amaliy: toʻqnashuvlar laboratoriyasida +0.60 m/s tezlikda harakatlanayotgan aravacha tinch turgan ogʻirroq aravachaga urilib, orqaga 0.20 m/s tezlikda qaytadi. Uning tezlik oʻzgarishi kattaligi qancha?', s: ['u = +0.60 m/s, v = −0.20 m/s', 'Δv = v − u = −0.20 − 0.60', 'Δv kattaligi = 0.80 m/s'], e: 'U orqaga qaytgani uchun oʻzgarish (0.80 m/s) boshlangʻich tezligidan katta. Massasiga koʻpaytirilsa, bu u olgan kuch impulsini beradi.', h: 'Orqaga qaytish oxirgi tezlikni manfiy qiladi.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: light gates measure speed but not direction. A trolley reads 0.50 m/s before a collision and 0.30 m/s after it, and you saw it bounce back. A student writes Δv = 0.30 − 0.50 = −0.20 m/s. What is wrong?', o: ['The bounce reversed the direction, so v = −0.30 m/s and Δv = −0.80 m/s', 'Nothing: the working is correct', 'Light gates cannot be used for collisions', 'Δv should be 0.50 + 0.30 + 0.20 m/s'], e: 'The light gate gives the speed; you must add the direction you observed. With the reversal, Δv = −0.30 − 0.50 = −0.80 m/s.', h: 'Which way was the trolley moving after the collision?' },
    uz: { p: 'Amaliy: yorugʻlik darvozalari tezlikni oʻlchaydi, lekin yoʻnalishni emas. Aravacha toʻqnashuvdan oldin 0.50 m/s, keyin 0.30 m/s koʻrsatadi va siz uning orqaga qaytganini koʻrdingiz. Oʻquvchi Δv = 0.30 − 0.50 = −0.20 m/s deb yozadi. Nima notoʻgʻri?', o: ['Orqaga qaytish yoʻnalishni oʻzgartirdi, demak v = −0.30 m/s va Δv = −0.80 m/s', 'Hech narsa: hisob toʻgʻri', 'Yorugʻlik darvozalarini toʻqnashuvlar uchun ishlatib boʻlmaydi', 'Δv 0.50 + 0.30 + 0.20 m/s boʻlishi kerak'], e: 'Yorugʻlik darvozasi tezlik kattaligini beradi; siz kuzatgan yoʻnalishni qoʻshishingiz kerak. Teskari yoʻnalish bilan Δv = −0.30 − 0.50 = −0.80 m/s.', h: 'Toʻqnashuvdan keyin aravacha qaysi tomonga harakatlandi?' },
  },
  {
    t: 'num', a: 2.83, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'The car that turned from 10 m/s east to 10 m/s north took 5.0 s to go round the corner. What was the size of its average acceleration?', s: ['|Δv| = √(10² + 10²) = 14.14 m/s', 'a = |Δv| / Δt = 14.14 / 5.0', 'a ≈ 2.83 m/s²'], e: 'A car going round a bend accelerates even though its speed never changes — here by about 2.8 m/s², pointing into the bend.', h: 'Find |Δv| first, then divide by the time.' },
    uz: { p: 'Sharqqa 10 m/s dan shimolga 10 m/s ga burilgan mashina burilishni 5.0 s da bosib oʻtdi. Uning oʻrtacha tezlanishi kattaligi qancha boʻlgan?', s: ['|Δv| = √(10² + 10²) = 14.14 m/s', 'a = |Δv| / Δt = 14.14 / 5.0', 'a ≈ 2.83 m/s²'], e: 'Burilishdan oʻtayotgan mashina tezligi kattaligi oʻzgarmasa ham tezlanadi — bu yerda taxminan 2.8 m/s², burilish ichiga qarab.', h: 'Avval |Δv| ni toping, soʻng vaqtga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'In physics, what does the symbol Δ (delta) in front of a quantity mean?', o: ['The change in that quantity', 'The average of that quantity', 'The total of that quantity', 'The direction of that quantity'], e: 'Δv means “change in v”, Δt “change in t” (a time interval), Δx “change in position” (displacement).', h: 'Think of Δt, the time taken.' },
    uz: { p: 'Fizikada kattalik oldidagi Δ (delta) belgisi nimani bildiradi?', o: ['Oʻsha kattalikning oʻzgarishini', 'Oʻsha kattalikning oʻrtacha qiymatini', 'Oʻsha kattalikning jamini', 'Oʻsha kattalikning yoʻnalishini'], e: 'Δv “v ning oʻzgarishi”, Δt “t ning oʻzgarishi” (vaqt oraligʻi), Δx “vaziyat oʻzgarishi” (koʻchish) degani.', h: 'Ketgan vaqt Δt ni oʻylang.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Subtracting a vector gives the same result as adding that vector reversed.', e: 'True: v − u = v + (−u). This is how vector subtraction is drawn — flip u, then add tip-to-tail.', h: 'Is 7 − 3 the same as 7 + (−3)?' },
    uz: { p: 'Vektorni ayirish oʻsha vektorni teskarisiga oʻzgartirib qoʻshish bilan bir xil natija beradi.', e: 'Toʻgʻri: v − u = v + (−u). Vektor ayirish aynan shunday chiziladi — u ni teskari qiling, soʻng uchini dumiga qoʻyib qoʻshing.', h: '7 − 3 bilan 7 + (−3) bir xilmi?' },
  },
]);

export const fVectorChange: Lesson = {
  id: 'f-vector-change',
  title: 'Change in Velocity',
  tagline: 'Subtract vectors to find how motion changes',
  level: 2,
  hook: 'A tennis ball arrives at 30 m/s and leaves the racket at 40 m/s. Did its velocity change by 10 m/s — or by 70 m/s?',
  teaser: 'Next time: reading the shape of a physics graph.',
  concepts: [
    { heading: 'Change is final minus initial', body: 'The **change in velocity** is **Δv = v − u**: final minus initial. Δ (delta) means “change in”. Because velocity is a vector, Δv is a vector too, with its own size and direction.' },
    { heading: 'Signs along a line', body: 'Along a straight line, choose a positive direction and give each velocity a sign. A ball hitting a wall at **+5 m/s** and bouncing back at **−4 m/s** has **Δv = −4 − 5 = −9 m/s**: a change of 9 m/s, not 1 m/s. Slowing down gives a Δv **opposite** to the motion.' },
    { heading: 'Subtracting is adding the reverse', body: 'To find v − u on a diagram, **reverse u** and add it to v tip-to-tail: v − u = v + (−u). For a car turning from 10 m/s east to 10 m/s north, Δv = 10 north + 10 west, which is **14.1 m/s north-west** by Pythagoras.' },
    { heading: 'Δv and acceleration', body: 'Average acceleration is **a = Δv / Δt**, so the acceleration points the same way as **Δv** — not necessarily the way the object moves. A braking car accelerates backwards; a car going round a bend at a steady speed accelerates **into the bend**.' },
  ],
  formulas: [
    {
      name: 'Change in velocity',
      expr: 'Δv = v − u',
      vars: [
        { sym: 'Δv', meaning: 'change in velocity (a vector)', unit: 'm/s' },
        { sym: 'v', meaning: 'final velocity', unit: 'm/s' },
        { sym: 'u', meaning: 'initial velocity', unit: 'm/s' },
      ],
      note: 'A vector subtraction. Along a line, use signs; in two dimensions, add −u to v tip-to-tail.',
    },
  ],
  visual: { kind: 'vector-add', caption: 'Reverse one vector and add it to the other: the resultant is their difference, Δv = v − u.' },
  worked: {
    title: 'A ball bouncing off a wall',
    steps: ['Take towards the wall as positive', 'Before: u = +8.0 m/s; after: v = −6.0 m/s', 'Δv = v − u = −6.0 − (+8.0) = −14.0 m/s', 'Size 14.0 m/s, pointing away from the wall', 'Contact lasts 0.020 s: a = 14.0 / 0.020 = 700 m/s², away from the wall'],
  },
  objectives: ['Find a change in velocity along a line using signs, including bounces', 'Subtract two perpendicular velocities to find Δv in two dimensions', 'Explain why the acceleration points along Δv, not always along the motion'],
  realWorld: 'Car safety engineers design crumple zones around Δv: the same change in velocity spread over a longer time means a smaller acceleration — and smaller forces on the people inside.',
  questions: changeQs.questions,
  review: ['Δv = v − u, final minus initial — a vector.', 'Along a line, use signs: a bounce adds the two speeds.', 'v − u = v + (−u): reverse u and add.', 'Acceleration a = Δv / Δt points along Δv.'],
};

export const fVectorChangeUz: LessonPack = {
  c: [
    ['Oʻzgarish — oxirgi minus boshlangʻich', '**Tezlik oʻzgarishi** **Δv = v − u**: oxirgi minus boshlangʻich. Δ (delta) “oʻzgarish” degani. Tezlik vektor boʻlgani uchun Δv ham oʻz kattaligi va yoʻnalishiga ega vektor.'],
    ['Chiziq boʻylab ishoralar', 'Toʻgʻri chiziq boʻylab musbat yoʻnalishni tanlang va har bir tezlikka ishora bering. Devorga **+5 m/s** da urilib, **−4 m/s** da qaytgan sharning **Δv = −4 − 5 = −9 m/s**: oʻzgarish 1 m/s emas, 9 m/s. Sekinlashish harakatga **teskari** Δv beradi.'],
    ['Ayirish — teskarisini qoʻshish', 'Chizmada v − u ni topish uchun **u ni teskari qiling** va uni v ga uchini dumiga qoʻyib qoʻshing: v − u = v + (−u). Sharqqa 10 m/s dan shimolga 10 m/s ga burilgan mashina uchun Δv = shimolga 10 + gʻarbga 10, bu Pifagor boʻyicha **shimoli-gʻarbga 14.1 m/s**.'],
    ['Δv va tezlanish', 'Oʻrtacha tezlanish **a = Δv / Δt**, demak tezlanish **Δv** bilan bir tomonga yoʻnalgan — jism harakatlanayotgan tomonga emas. Tormozlayotgan mashina orqaga tezlanadi; burilishdan oʻzgarmas tezlik bilan oʻtayotgan mashina **burilish ichiga** tezlanadi.'],
  ],
  f: [
    { n: 'Tezlik oʻzgarishi', v: ['tezlik oʻzgarishi (vektor)', 'oxirgi tezlik', 'boshlangʻich tezlik'], note: 'Vektor ayirish. Chiziq boʻylab ishoralardan foydalaning; ikki oʻlchamda −u ni v ga uchini dumiga qoʻyib qoʻshing.' },
  ],
  cap: 'Bir vektorni teskari qilib, ikkinchisiga qoʻshing: teng taʼsir etuvchi ularning ayirmasi, Δv = v − u.',
  w: { t: 'Devordan qaytgan shar', s: ['Devorga tomonni musbat deb olamiz', 'Oldin: u = +8.0 m/s; keyin: v = −6.0 m/s', 'Δv = v − u = −6.0 − (+8.0) = −14.0 m/s', 'Kattaligi 14.0 m/s, devordan uzoqlashish tomonga', 'Tegish 0.020 s davom etadi: a = 14.0 / 0.020 = 700 m/s², devordan uzoqlashish tomonga'] },
  obj: ['Chiziq boʻylab tezlik oʻzgarishini, jumladan urilishlarda, ishoralar yordamida topish', 'Ikki oʻlchamda Δv ni topish uchun ikki perpendikulyar tezlikni ayirish', 'Nima uchun tezlanish har doim harakat boʻylab emas, Δv boʻylab yoʻnalishini tushuntirish'],
  rw: 'Avtomobil xavfsizligi muhandislari ezilish zonalarini Δv atrofida loyihalaydi: uzoqroq vaqtga taqsimlangan bir xil tezlik oʻzgarishi kichikroq tezlanish — va ichidagi odamlarga kichikroq kuchlar degani.',
  r: ['Δv = v − u, oxirgi minus boshlangʻich — vektor.', 'Chiziq boʻylab ishoralardan foydalaning: urilishda ikki tezlik qoʻshiladi.', 'v − u = v + (−u): u ni teskari qilib qoʻshing.', 'Tezlanish a = Δv / Δt Δv boʻylab yoʻnalgan.'],
  hk: 'Tennis toʻpi 30 m/s tezlikda keladi va raketkadan 40 m/s tezlikda ketadi. Uning tezligi 10 m/s ga oʻzgardimi — yoki 70 m/s ga?',
  tz: 'Keyingi safar: fizika grafigining shaklini oʻqish.',
  q: changeQs.uz,
};

// ─────────────────────────────── Lines of Best Fit ───────────────────────────────

const bestFitQs = bank('f-best-fit', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'How should a line of best fit be drawn?', o: ['As close as possible to as many points as possible, with points scattered evenly on both sides', 'Joining every point dot-to-dot', 'Always through the first and last points', 'Always through the origin'], e: 'Real data scatter because of random errors. One smooth line through the middle of the scatter averages them out.', h: 'It shows the trend, not every wobble.' },
    uz: { p: 'Eng mos chiziq qanday chizilishi kerak?', o: ['Iloji boricha koʻp nuqtaga iloji boricha yaqin, nuqtalar ikkala tomonda teng tarqalgan holda', 'Har bir nuqtani ketma-ket tutashtirib', 'Doim birinchi va oxirgi nuqtalar orqali', 'Doim koordinata boshi orqali'], e: 'Haqiqiy maʼlumotlar tasodifiy xatolar tufayli tarqaladi. Tarqoqlik oʻrtasidan oʻtuvchi bitta silliq chiziq ularni oʻrtachalaydi.', h: 'U har bir tebranishni emas, umumiy yoʻnalishni koʻrsatadi.' },
  },
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'A line of best fit can be a smooth curve.', e: 'True. If the points follow a curve — like distance against time for something speeding up — draw a smooth curve through the middle of them.', h: 'Not every relationship is a straight line.' },
    uz: { p: 'Eng mos chiziq silliq egri chiziq boʻlishi mumkin.', e: 'Toʻgʻri. Agar nuqtalar egri chiziq boʻylab ketsa — tezlashayotgan jism uchun masofa–vaqt kabi — ularning oʻrtasidan silliq egri chiziq chizing.', h: 'Har bir bogʻliqlik toʻgʻri chiziq emas.' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is an anomalous result?', o: ['A point that clearly does not fit the pattern of the others', 'The largest value in the table', 'The first reading taken', 'Any point that is not exactly on the line'], e: 'Small scatter is normal. An anomaly is far from the trend — often a misread scale or a slip — and needs checking.', h: 'It stands out from the trend.' },
    uz: { p: 'Anomal natija nima?', o: ['Boshqalarning qonuniyatiga aniq mos kelmaydigan nuqta', 'Jadvaldagi eng katta qiymat', 'Olingan birinchi oʻlchash', 'Chiziqda aniq yotmagan har qanday nuqta'], e: 'Kichik tarqoqlik odatiy. Anomaliya umumiy yoʻnalishdan uzoqda — koʻpincha notoʻgʻri oʻqilgan shkala yoki xato — va tekshirishni talab qiladi.', h: 'U umumiy yoʻnalishdan ajralib turadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What should you do with an anomalous result?', o: ['Check it and repeat that measurement if you can; leave it out of the line and say why', 'Delete it and never mention it', 'Draw the line through it', 'Change the number so that it fits'], e: 'Honest science records anomalies. Repeating the measurement often shows a mistake; if it does not, the anomaly may be telling you something real.', h: 'Which option keeps the record honest?' },
    uz: { p: 'Anomal natija bilan nima qilish kerak?', o: ['Uni tekshirish va iloji boʻlsa oʻsha oʻlchashni takrorlash; uni chiziqqa kiritmaslik va sababini aytish', 'Uni oʻchirib, hech qachon eslamaslik', 'Chiziqni u orqali chizish', 'Mos kelishi uchun sonni oʻzgartirish'], e: 'Halol ilm anomaliyalarni qayd etadi. Oʻlchashni takrorlash koʻpincha xatoni koʻrsatadi; agar koʻrsatmasa, anomaliya biror haqiqiy narsani aytayotgan boʻlishi mumkin.', h: 'Qaysi variant yozuvni halol saqlaydi?' },
  },
  {
    t: 'num', a: 2, u: '', d: 2,
    en: { p: 'A best-fit line passes through the points (1.0, 3.0) and (5.0, 11.0). What is its gradient?', s: ['gradient = Δy / Δx', '= (11.0 − 3.0) / (5.0 − 1.0) = 8.0 / 4.0', '= 2.0'], e: 'Rise ÷ run between two points on the line: 2.0.', h: 'Change in y over change in x.' },
    uz: { p: 'Eng mos chiziq (1.0, 3.0) va (5.0, 11.0) nuqtalardan oʻtadi. Uning qiyaligi qancha?', s: ['qiyalik = Δy / Δx', '= (11.0 − 3.0) / (5.0 − 1.0) = 8.0 / 4.0', '= 2.0'], e: 'Chiziqdagi ikki nuqta orasidagi koʻtarilish ÷ siljish: 2.0.', h: 'y oʻzgarishi x oʻzgarishiga boʻlinadi.' },
  },
  {
    t: 'num', a: 2.5, u: 'm/s', d: 2,
    en: { p: 'A best-fit line on a distance–time graph goes through (0 s, 0 m) and (8.0 s, 20 m). What speed does it give?', s: ['gradient = Δd / Δt', '= (20 − 0) / (8.0 − 0)', '= 2.5 m/s'], e: 'The gradient of a distance–time line is the speed, with units m ÷ s.', h: 'Gradient = rise ÷ run, with units.' },
    uz: { p: 'Masofa–vaqt grafigidagi eng mos chiziq (0 s, 0 m) va (8.0 s, 20 m) nuqtalardan oʻtadi. U qanday tezlikni beradi?', s: ['qiyalik = Δd / Δt', '= (20 − 0) / (8.0 − 0)', '= 2.5 m/s'], e: 'Masofa–vaqt chizigʻining qiyaligi — tezlik, birligi m ÷ s.', h: 'Qiyalik = koʻtarilish ÷ siljish, birliklari bilan.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'To find the gradient of a best-fit line, which points should you use?', o: ['Two points far apart that lie on the line itself', 'Two data points that are close together', 'The first and last data points, even if they are off the line', 'Any single point'], e: 'Points on the line carry the averaging the line has done. Far apart means a big triangle, so reading errors are a small fraction of Δx and Δy.', h: 'A bigger triangle means smaller percentage reading errors.' },
    uz: { p: 'Eng mos chiziq qiyaligini topish uchun qaysi nuqtalardan foydalanish kerak?', o: ['Chiziqning oʻzida yotgan, bir-biridan uzoq ikki nuqta', 'Bir-biriga yaqin ikki maʼlumot nuqtasi', 'Chiziqdan tashqarida boʻlsa ham birinchi va oxirgi maʼlumot nuqtalari', 'Istalgan bitta nuqta'], e: 'Chiziqdagi nuqtalar chiziq bajargan oʻrtachalashni oʻzida saqlaydi. Uzoq degani katta uchburchak, shuning uchun oʻqish xatolari Δx va Δy ning kichik ulushi boʻladi.', h: 'Katta uchburchak — kichikroq foiz oʻqish xatolari.' },
  },
  {
    t: 'num', a: 1, u: '', d: 3,
    en: { p: 'A straight best-fit line, y = m x + c, passes through (2, 7) and (6, 19). What is its y-intercept, c?', s: ['m = (19 − 7) / (6 − 2) = 12 / 4 = 3', 'c = y − m x = 7 − 3 × 2', 'c = 1'], e: 'Find the gradient first, then use one point to find where the line crosses the y-axis: y = 3x + 1.', h: 'Find m, then put one point into y = m x + c.' },
    uz: { p: 'Toʻgʻri eng mos chiziq, y = m x + c, (2, 7) va (6, 19) nuqtalardan oʻtadi. Uning y oʻqini kesish nuqtasi c qancha?', s: ['m = (19 − 7) / (6 − 2) = 12 / 4 = 3', 'c = y − m x = 7 − 3 × 2', 'c = 1'], e: 'Avval qiyalikni toping, soʻng chiziq y oʻqini qayerda kesishini topish uchun bitta nuqtadan foydalaning: y = 3x + 1.', h: 'm ni toping, soʻng bitta nuqtani y = m x + c ga qoʻying.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'If the best-fit line of extension against load misses the origin by a constant amount, a zero error may be the cause.', e: 'True. A zero error shifts every reading by the same amount: the line moves up or down but its gradient is unchanged.', h: 'What does a misplaced ruler zero do to every reading?' },
    uz: { p: 'Agar choʻzilish–yuk grafigidagi eng mos chiziq koordinata boshidan oʻzgarmas miqdorga chetlansa, bunga nol xatoligi sabab boʻlishi mumkin.', e: 'Toʻgʻri. Nol xatoligi har bir oʻlchashni bir xil miqdorga siljitadi: chiziq yuqoriga yoki pastga suriladi, lekin qiyaligi oʻzgarmaydi.', h: 'Notoʻgʻri joylashgan chizgʻich noli har bir oʻlchashga nima qiladi?' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'On an extension–load graph, match each feature with what it tells you.', pairs: [['The gradient', 'the extension per newton'], ['The intercept', 'the extension with no load (often a zero error)'], ['A point far from the line', 'an anomalous result'], ['Small scatter about the line', 'random error']], e: 'Each part of a graph carries information: the slope is the physics, the intercept can reveal a systematic error, the scatter shows random error.', h: 'Where is the load zero?' },
    uz: { p: 'Choʻzilish–yuk grafigida har bir xususiyatni u bildiradigan narsa bilan moslang.', pairs: [['Qiyalik', 'bir nyutonga toʻgʻri keladigan choʻzilish'], ['Kesishma', 'yuksiz choʻzilish (koʻpincha nol xatoligi)'], ['Chiziqdan uzoqdagi nuqta', 'anomal natija'], ['Chiziq atrofidagi kichik tarqoqlik', 'tasodifiy xato']], e: 'Grafikning har bir qismi maʼlumot tashiydi: qiyalik — fizika, kesishma sistematik xatoni ochib berishi mumkin, tarqoqlik tasodifiy xatoni koʻrsatadi.', h: 'Yuk qayerda nolga teng?' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for drawing and using a line of best fit in order.', items: ['Plot each point with a small, neat cross', 'Look for any anomalous points', 'Draw one smooth line with the points scattered evenly about it', 'Draw a large triangle on the line', 'Read Δy and Δx from the triangle and divide'], e: 'Spot anomalies before drawing the line, so they do not drag it away from the trend.', h: 'Why look for anomalies before drawing the line?' },
    uz: { p: 'Eng mos chiziqni chizish va undan foydalanish bosqichlarini tartiblang.', items: ['Har bir nuqtani kichik, aniq xoch bilan belgilash', 'Anomal nuqtalarni izlash', 'Nuqtalar uning atrofida teng tarqalgan bitta silliq chiziq chizish', 'Chiziqqa katta uchburchak chizish', 'Uchburchakdan Δy va Δx ni oʻqib, boʻlish'], e: 'Chiziqni chizishdan oldin anomaliyalarni aniqlang, shunda ular chiziqni umumiy yoʻnalishdan tortib ketmaydi.', h: 'Nima uchun chiziqni chizishdan oldin anomaliyalarni izlash kerak?' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds a gradient. Which line is the mistake?', lines: ['Points plotted: (1, 2.1), (2, 3.9), (3, 6.2), (4, 7.8), (5, 10.1)', 'A best-fit line is drawn with points scattered on both sides', 'Gradient from the two data points (1, 2.1) and (2, 3.9): 1.8 / 1 = 1.8', 'So the gradient is 1.8'], e: 'Using two close data points throws away the averaging the line has done. A large triangle on the line gives about 2.0.', h: 'Which points should a gradient be read from?' },
    uz: { p: 'Oʻquvchi qiyalikni topadi. Qaysi qatorda xato bor?', lines: ['Belgilangan nuqtalar: (1, 2.1), (2, 3.9), (3, 6.2), (4, 7.8), (5, 10.1)', 'Nuqtalar ikkala tomonda tarqalgan eng mos chiziq chizildi', 'Ikki maʼlumot nuqtasi (1, 2.1) va (2, 3.9) dan qiyalik: 1.8 / 1 = 1.8', 'Demak qiyalik 1.8'], e: 'Ikkita yaqin maʼlumot nuqtasidan foydalanish chiziq bajargan oʻrtachalashni yoʻqqa chiqaradi. Chiziqdagi katta uchburchak taxminan 2.0 beradi.', h: 'Qiyalikni qaysi nuqtalardan oʻqish kerak?' },
  },
  {
    t: 'num', a: 0.2, u: '', d: 3, tol: 0.02,
    en: { p: 'The best-fit line has a gradient of 2.0. The steepest line that still fits the error bars has a gradient of 2.2 and the shallowest 1.8. What is the uncertainty in the gradient?', s: ['uncertainty ≈ (steepest − shallowest) / 2', '= (2.2 − 1.8) / 2', '= 0.2, so the gradient is 2.0 ± 0.2'], e: 'The worst acceptable lines show how far the gradient could reasonably be from the best value.', h: 'Half the range between the steepest and shallowest lines.' },
    uz: { p: 'Eng mos chiziqning qiyaligi 2.0. Xatolik chiziqchalariga hali ham mos keladigan eng tik chiziq qiyaligi 2.2, eng yotigʻiniki esa 1.8. Qiyalik noaniqligi qancha?', s: ['noaniqlik ≈ (eng tik − eng yotiq) / 2', '= (2.2 − 1.8) / 2', '= 0.2, demak qiyalik 2.0 ± 0.2'], e: 'Eng chekka maqbul chiziqlar qiyalik eng yaxshi qiymatdan qanchalik uzoq boʻlishi mumkinligini koʻrsatadi.', h: 'Eng tik va eng yotiq chiziqlar orasidagi oraliqning yarmi.' },
  },
  {
    t: 'fill', a: 3, u: '', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A straight line rises 12 units while going 4 units across. Its gradient is ___.', e: 'Gradient = rise ÷ run = 12 ÷ 4 = 3.', h: 'Rise divided by run.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Toʻgʻri chiziq gorizontal boʻyicha 4 birlik oʻtganda 12 birlik koʻtariladi. Uning qiyaligi ___.', e: 'Qiyalik = koʻtarilish ÷ siljish = 12 ÷ 4 = 3.', h: 'Koʻtarilishni siljishga boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'For a pendulum, why do physicists plot T² against L rather than T against L?', o: ['T² ∝ L gives a straight line through the origin, which is easy to check and to take a gradient from', 'T against L cannot be plotted', 'Squaring removes the random errors', 'It makes the graph look tidier'], e: 'T = 2π√(L/g) curves on a T–L graph. Squaring gives T² = (4π²/g) L: a straight line through the origin with gradient 4π²/g.', h: 'Square both sides of T = 2π√(L/g).' },
    uz: { p: 'Mayatnik uchun fiziklar nima uchun T ni L ga nisbatan emas, T² ni L ga nisbatan chizadi?', o: ['T² ∝ L koordinata boshidan oʻtuvchi toʻgʻri chiziq beradi, uni tekshirish va qiyaligini olish oson', 'T ni L ga nisbatan chizib boʻlmaydi', 'Kvadratga oshirish tasodifiy xatolarni yoʻqotadi', 'Bu grafikni chiroyliroq qiladi'], e: 'T = 2π√(L/g) T–L grafigida egri chiziq beradi. Kvadratga oshirish T² = (4π²/g) L ni beradi: qiyaligi 4π²/g boʻlgan, koordinata boshidan oʻtuvchi toʻgʻri chiziq.', h: 'T = 2π√(L/g) ning ikkala tomonini kvadratga oshiring.' },
  },
  {
    t: 'num', a: 9.87, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'A graph of T² against L for a pendulum has a best-fit gradient of 4.0 s²/m. Since gradient = 4π²/g, what value of g does it give?', s: ['g = 4π² / gradient', 'g = 39.48 / 4.0', 'g ≈ 9.87 m/s²'], e: 'The gradient of the best-fit line uses every point at once, so this g is more reliable than one worked out from a single swing.', h: 'Rearrange gradient = 4π²/g for g.' },
    uz: { p: 'Mayatnik uchun T² ning L ga nisbatan grafigidagi eng mos chiziq qiyaligi 4.0 s²/m. Qiyalik = 4π²/g boʻlgani uchun u g ning qanday qiymatini beradi?', s: ['g = 4π² / qiyalik', 'g = 39.48 / 4.0', 'g ≈ 9.87 m/s²'], e: 'Eng mos chiziq qiyaligi barcha nuqtalardan birdaniga foydalanadi, shuning uchun bu g bitta tebranishdan hisoblangan qiymatdan ishonchliroq.', h: 'qiyalik = 4π²/g dan g ni toping.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Points scattered evenly above and below a straight best-fit line are a sign of random error.', e: 'True. Random errors push readings up and down unpredictably. A systematic error would shift them all the same way.', h: 'Which kind of error goes in both directions?' },
    uz: { p: 'Toʻgʻri eng mos chiziqning yuqorisi va pastida teng tarqalgan nuqtalar tasodifiy xato belgisi.', e: 'Toʻgʻri. Tasodifiy xatolar oʻlchashlarni oldindan aytib boʻlmaydigan tarzda yuqoriga va pastga itaradi. Sistematik xato esa ularning hammasini bir tomonga siljitardi.', h: 'Qaysi turdagi xato ikkala tomonga ketadi?' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'All the points bend away from a straight line in a smooth, regular pattern. What should you do?', o: ['Accept that the relationship is not linear and draw a smooth curve', 'Call every point anomalous', 'Force a straight line through them anyway', 'Decide that the experiment has failed'], e: 'A smooth, systematic bend is real physics, not error. Draw the curve — and perhaps plot a different pair of quantities to straighten it.', h: 'Is the pattern random or regular?' },
    uz: { p: 'Barcha nuqtalar toʻgʻri chiziqdan silliq, muntazam tarzda egilib ketadi. Nima qilish kerak?', o: ['Bogʻliqlik chiziqli emasligini qabul qilib, silliq egri chiziq chizish', 'Har bir nuqtani anomal deb atash', 'Baribir ular orqali toʻgʻri chiziq chizish', 'Tajriba muvaffaqiyatsiz boʻldi deb hal qilish'], e: 'Silliq, muntazam egilish — xato emas, haqiqiy fizika. Egri chiziq chizing — va ehtimol uni toʻgʻrilash uchun boshqa juft kattaliklarni chizing.', h: 'Qonuniyat tasodifiymi yoki muntazammi?' },
  },
  {
    t: 'num', a: 2, u: 'm/s²', d: 2,
    en: { p: 'A best-fit line on a velocity–time graph passes through (0 s, 2.0 m/s) and (4.0 s, 10.0 m/s). What acceleration does it give?', s: ['a = gradient = Δv / Δt', '= (10.0 − 2.0) / (4.0 − 0)', '= 2.0 m/s²'], e: 'The gradient of a velocity–time line is the acceleration.', h: 'Change in velocity over change in time.' },
    uz: { p: 'Tezlik–vaqt grafigidagi eng mos chiziq (0 s, 2.0 m/s) va (4.0 s, 10.0 m/s) nuqtalardan oʻtadi. U qanday tezlanishni beradi?', s: ['a = qiyalik = Δv / Δt', '= (10.0 − 2.0) / (4.0 − 0)', '= 2.0 m/s²'], e: 'Tezlik–vaqt chizigʻining qiyaligi — tezlanish.', h: 'Tezlik oʻzgarishi vaqt oʻzgarishiga boʻlinadi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'That velocity–time line crosses the velocity axis at 2.0 m/s. What does this intercept mean?', o: ['The velocity at time zero', 'The acceleration', 'The distance travelled', 'The final velocity'], e: 'The intercept is the value of y when x = 0: here the starting velocity, u = 2.0 m/s.', h: 'What is the time at the intercept?' },
    uz: { p: 'Oʻsha tezlik–vaqt chizigʻi tezlik oʻqini 2.0 m/s da kesib oʻtadi. Bu kesishma nimani bildiradi?', o: ['Nol vaqtdagi tezlikni', 'Tezlanishni', 'Bosib oʻtilgan masofani', 'Oxirgi tezlikni'], e: 'Kesishma — x = 0 boʻlgandagi y qiymati: bu yerda boshlangʻich tezlik, u = 2.0 m/s.', h: 'Kesishmada vaqt qancha?' },
  },
  {
    t: 'num', a: 2.5, u: 'cm/N', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: your best-fit line for a spring’s extension against load passes through (0.0 N, 0.0 cm) and (5.0 N, 12.5 cm). What is its gradient?', s: ['gradient = Δx / ΔF', '= (12.5 − 0.0) / (5.0 − 0.0)', '= 2.5 cm/N'], e: 'The spring stretches 2.5 cm per newton. Its spring constant is the reciprocal: 0.4 N/cm = 40 N/m.', h: 'Read both points from the line, then divide.' },
    uz: { p: 'Amaliy: prujina choʻzilishining yukka nisbatan eng mos chizigʻi (0.0 N, 0.0 cm) va (5.0 N, 12.5 cm) nuqtalardan oʻtadi. Uning qiyaligi qancha?', s: ['qiyalik = Δx / ΔF', '= (12.5 − 0.0) / (5.0 − 0.0)', '= 2.5 cm/N'], e: 'Prujina har nyutonga 2.5 cm choʻziladi. Uning bikrligi teskari qiymat: 0.4 N/cm = 40 N/m.', h: 'Ikkala nuqtani chiziqdan oʻqing, soʻng boʻling.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your Hooke’s law graph, the point (3.0 N, 9.5 cm) lies well above the line through all the others, which passes through 7.5 cm at 3.0 N. What is the best action?', o: ['Repeat the 3.0 N reading; if the new value fits, use it and note the anomaly', 'Draw the line through 9.5 cm', 'Remove all the points and start again', 'Average 9.5 cm with 7.5 cm and plot 8.5 cm'], e: 'Repeating tells you whether 9.5 cm was a slip (misread ruler, swinging load) or real. Averaging with a made-up value or bending the line would hide the problem.', h: 'Which option checks the reading instead of guessing?' },
    uz: { p: 'Amaliy: Guk qonuni grafigingizda (3.0 N, 9.5 cm) nuqta boshqa barcha nuqtalar orqali oʻtuvchi chiziqdan ancha yuqorida yotadi, chiziq esa 3.0 N da 7.5 cm dan oʻtadi. Eng toʻgʻri harakat qaysi?', o: ['3.0 N oʻlchashni takrorlash; yangi qiymat mos kelsa, undan foydalanish va anomaliyani qayd etish', 'Chiziqni 9.5 cm orqali chizish', 'Barcha nuqtalarni olib tashlab, qaytadan boshlash', '9.5 cm ni 7.5 cm bilan oʻrtachalab, 8.5 cm ni belgilash'], e: 'Takrorlash 9.5 cm xato (notoʻgʻri oʻqilgan chizgʻich, tebranayotgan yuk) yoki haqiqiy ekanini koʻrsatadi. Oʻylab topilgan qiymat bilan oʻrtachalash yoki chiziqni egish muammoni yashiradi.', h: 'Qaysi variant taxmin qilish oʻrniga oʻlchashni tekshiradi?' },
  },
  {
    t: 'num', a: 1, u: '', d: 3,
    en: { p: 'A straight best-fit line goes down from (10, 50) to (40, 20). By how much does y fall for each 1 unit increase in x?', s: ['fall in y = 50 − 20 = 30', 'increase in x = 40 − 10 = 30', 'y falls by 30 / 30 = 1 per unit of x'], e: 'The gradient is −1: y falls by 1 for every 1 that x rises. A line sloping down has a negative gradient.', h: 'Divide the fall in y by the rise in x.' },
    uz: { p: 'Toʻgʻri eng mos chiziq (10, 50) dan (40, 20) gacha pastga tushadi. x har 1 birlik ortganda y qanchaga kamayadi?', s: ['y ning kamayishi = 50 − 20 = 30', 'x ning ortishi = 40 − 10 = 30', 'y x ning har birligiga 30 / 30 = 1 ga kamayadi'], e: 'Qiyalik −1: x har 1 ga ortganda y 1 ga kamayadi. Pastga ogʻgan chiziqning qiyaligi manfiy.', h: 'y ning kamayishini x ning ortishiga boʻling.' },
  },
  {
    t: 'tf', a: false, d: 3,
    en: { p: 'If a theory says y ∝ x, the best-fit line must be forced through the origin.', e: 'False. Draw the line that best fits the data. Whether it then passes through the origin is the TEST of the theory — forcing it would hide a zero error or a real offset.', h: 'Would forcing the line let the data test the theory?' },
    uz: { p: 'Agar nazariya y ∝ x desa, eng mos chiziq majburan koordinata boshi orqali oʻtkazilishi kerak.', e: 'Notoʻgʻri. Maʼlumotlarga eng mos chiziqni chizing. Shundan keyin u koordinata boshidan oʻtadimi — bu nazariyaning SINOVI; majburlash nol xatoligini yoki haqiqiy siljishni yashiradi.', h: 'Chiziqni majburlash maʼlumotlarga nazariyani tekshirish imkonini beradimi?' },
  },
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which quantity is normally plotted on the x-axis?', o: ['The independent variable — the one you change', 'The dependent variable — the one you measure', 'A control variable — one you keep constant', 'Time, in every experiment'], e: 'By convention, what you change goes along the bottom and what you measure goes up the side.', h: 'What do you choose the values of?' },
    uz: { p: 'Odatda x oʻqiga qaysi kattalik qoʻyiladi?', o: ['Mustaqil oʻzgaruvchi — siz oʻzgartiradigani', 'Bogʻliq oʻzgaruvchi — siz oʻlchaydigani', 'Nazorat oʻzgaruvchisi — siz oʻzgarmas saqlaydigani', 'Har bir tajribada vaqt'], e: 'Odatga koʻra, siz oʻzgartiradigan narsa pastki oʻq boʻylab, oʻlchaydiganingiz esa yon oʻq boʻylab qoʻyiladi.', h: 'Qaysi kattalik qiymatlarini siz tanlaysiz?' },
  },
]);

export const fBestFit: Lesson = {
  id: 'f-best-fit',
  title: 'Lines of Best Fit',
  tagline: 'One line through scattered points tells the true story',
  level: 2,
  hook: 'Five careful measurements never land exactly on one straight line. So which line do you draw — and does it matter?',
  teaser: 'Next time: what the area under a graph tells you.',
  concepts: [
    { heading: 'Why a best-fit line', body: 'Random errors make points **scatter**. A **line of best fit** passes as close as possible to as many points as possible, with them **scattered evenly on both sides**. Never join the dots. If the points follow a smooth curve, the best fit is a **curve**.' },
    { heading: 'Anomalous results', body: 'A point far from the trend is **anomalous** — often a misread scale or a slip. **Check it and repeat** the reading if you can. Leave it out of the line, but record it and say why; never quietly delete it.' },
    { heading: 'Gradient from the line', body: 'Draw a **large triangle** on the line — at least half its length — and read Δy and Δx from points **on the line**, not from data points. Gradient = **Δy / Δx**, with units. The gradient uses every point at once, so it is more reliable than any single reading.' },
    { heading: 'Intercept and uncertainty', body: 'The **intercept** is the value of y when x = 0. An unexpected intercept can reveal a **zero error**. The steepest and shallowest lines that still fit the points give the **uncertainty in the gradient**: about half their difference.' },
  ],
  formulas: [
    {
      name: 'Gradient of a straight line',
      expr: 'm = Δy / Δx',
      vars: [
        { sym: 'm', meaning: 'gradient', unit: 'unit of y ÷ unit of x' },
        { sym: 'Δy', meaning: 'change in y between two points on the line', unit: 'unit of y' },
        { sym: 'Δx', meaning: 'change in x between the same two points', unit: 'unit of x' },
      ],
      note: 'Read both points from the best-fit line, far apart, not from the data points.',
    },
    {
      name: 'Equation of a straight line',
      expr: 'y = m · x + c',
      vars: [
        { sym: 'y', meaning: 'the quantity on the vertical axis', unit: 'any' },
        { sym: 'm', meaning: 'the gradient', unit: 'unit of y ÷ unit of x' },
        { sym: 'x', meaning: 'the quantity on the horizontal axis', unit: 'any' },
        { sym: 'c', meaning: 'the y-intercept: y when x = 0', unit: 'unit of y' },
      ],
      note: 'c = 0 means y is proportional to x. Find m first, then c = y − m x for any point on the line.',
    },
  ],
  visual: { kind: 'spring', params: { mode: 'load' }, caption: 'Load the spring and read the extension. Plotted against load, careful readings scatter around one straight line.' },
  worked: {
    title: 'g from a best-fit line',
    steps: ['Pendulum: T² plotted against L for five lengths', 'Best-fit line drawn through the origin with points on both sides', 'Large triangle on the line: ΔT² = 3.60 s² for ΔL = 0.90 m', 'gradient = 3.60 / 0.90 = 4.0 s²/m', 'g = 4π² / gradient = 39.5 / 4.0 ≈ 9.9 m/s²'],
  },
  objectives: ['Draw a line (or curve) of best fit and identify anomalous results', 'Find a gradient and an intercept from a best-fit line, with units', 'Use the gradient to find a physical quantity, and estimate its uncertainty from the steepest and shallowest lines'],
  realWorld: 'Climate scientists, doctors tracking growth charts and engineers testing materials all draw best-fit lines: the trend through noisy data is what decisions are based on.',
  questions: bestFitQs.questions,
  review: ['Best fit: as close as possible to most points, scatter even on both sides — never dot-to-dot.', 'Check and repeat anomalies; record them honestly.', 'Gradient from a large triangle on the line, with units.', 'The intercept can show a zero error; steepest and shallowest lines give the gradient’s uncertainty.'],
};

export const fBestFitUz: LessonPack = {
  c: [
    ['Nima uchun eng mos chiziq', 'Tasodifiy xatolar nuqtalarni **tarqatib yuboradi**. **Eng mos chiziq** iloji boricha koʻp nuqtaga iloji boricha yaqin oʻtadi, nuqtalar esa **ikkala tomonda teng tarqaladi**. Nuqtalarni hech qachon ketma-ket tutashtirmang. Agar nuqtalar silliq egri chiziq boʻylab ketsa, eng mos chiziq — **egri chiziq**.'],
    ['Anomal natijalar', 'Umumiy yoʻnalishdan uzoqdagi nuqta — **anomal** natija, koʻpincha notoʻgʻri oʻqilgan shkala yoki xato. Iloji boʻlsa, **uni tekshiring va oʻlchashni takrorlang**. Uni chiziqqa kiritmang, lekin qayd eting va sababini ayting; hech qachon jimgina oʻchirmang.'],
    ['Chiziqdan qiyalik', 'Chiziqqa **katta uchburchak** chizing — uzunligining kamida yarmicha — va Δy hamda Δx ni maʼlumot nuqtalaridan emas, **chiziqdagi** nuqtalardan oʻqing. Qiyalik = **Δy / Δx**, birliklari bilan. Qiyalik barcha nuqtalardan birdaniga foydalanadi, shuning uchun u har qanday alohida oʻlchashdan ishonchliroq.'],
    ['Kesishma va noaniqlik', '**Kesishma** — x = 0 boʻlgandagi y qiymati. Kutilmagan kesishma **nol xatoligini** ochib berishi mumkin. Nuqtalarga hali ham mos keladigan eng tik va eng yotiq chiziqlar **qiyalik noaniqligini** beradi: taxminan ular farqining yarmi.'],
  ],
  f: [
    { n: 'Toʻgʻri chiziq qiyaligi', v: ['qiyalik', 'chiziqdagi ikki nuqta orasidagi y oʻzgarishi', 'oʻsha ikki nuqta orasidagi x oʻzgarishi'], note: 'Ikkala nuqtani maʼlumot nuqtalaridan emas, eng mos chiziqdan, bir-biridan uzoqroqda oʻqing.' },
    { n: 'Toʻgʻri chiziq tenglamasi', v: ['vertikal oʻqdagi kattalik', 'qiyalik', 'gorizontal oʻqdagi kattalik', 'y oʻqini kesish nuqtasi: x = 0 boʻlgandagi y'], note: 'c = 0 boʻlsa, y x ga proporsional. Avval m ni toping, soʻng chiziqdagi istalgan nuqta uchun c = y − m x.' },
  ],
  cap: 'Prujinaga yuk osib, choʻzilishni oʻqing. Yukka nisbatan chizilganda ehtiyotkor oʻlchashlar bitta toʻgʻri chiziq atrofida tarqaladi.',
  w: { t: 'Eng mos chiziqdan g ni topish', s: ['Mayatnik: beshta uzunlik uchun T² L ga nisbatan chizilgan', 'Eng mos chiziq koordinata boshi orqali, nuqtalar ikkala tomonda boʻlib chizilgan', 'Chiziqdagi katta uchburchak: ΔL = 0.90 m uchun ΔT² = 3.60 s²', 'qiyalik = 3.60 / 0.90 = 4.0 s²/m', 'g = 4π² / qiyalik = 39.5 / 4.0 ≈ 9.9 m/s²'] },
  obj: ['Eng mos chiziqni (yoki egri chiziqni) chizish va anomal natijalarni aniqlash', 'Eng mos chiziqdan qiyalik va kesishmani birliklari bilan topish', 'Fizik kattalikni topish uchun qiyalikdan foydalanish va uning noaniqligini eng tik hamda eng yotiq chiziqlardan baholash'],
  rw: 'Iqlimshunoslar, oʻsish jadvallarini kuzatuvchi shifokorlar va materiallarni sinovchi muhandislar eng mos chiziqlar chizadi: qarorlar shovqinli maʼlumotlar orqali oʻtuvchi umumiy yoʻnalishga asoslanadi.',
  r: ['Eng mos chiziq: koʻp nuqtalarga iloji boricha yaqin, tarqoqlik ikkala tomonda teng — hech qachon ketma-ket tutashtirmang.', 'Anomaliyalarni tekshiring va takrorlang; ularni halol qayd eting.', 'Qiyalik chiziqdagi katta uchburchakdan, birliklari bilan.', 'Kesishma nol xatoligini koʻrsatishi mumkin; eng tik va eng yotiq chiziqlar qiyalik noaniqligini beradi.'],
  hk: 'Beshta ehtiyotkor oʻlchash hech qachon aynan bitta toʻgʻri chiziqqa tushmaydi. Unda qaysi chiziqni chizasiz — va bu muhimmi?',
  tz: 'Keyingi safar: grafik ostidagi yuza nimani bildiradi.',
  q: bestFitQs.uz,
};

// ───────────────────────────── Area Under a Graph ─────────────────────────────

const areaQs = bank('f-area', [
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does the area under a velocity–time graph represent?', o: ['The displacement (distance travelled)', 'The acceleration', 'The speed', 'The time taken'], e: 'Area = velocity × time = displacement. The gradient of the same graph is the acceleration.', h: 'Multiply the units of the two axes: (m/s) × s.' },
    uz: { p: 'Tezlik–vaqt grafigi ostidagi yuza nimani ifodalaydi?', o: ['Koʻchishni (bosib oʻtilgan masofani)', 'Tezlanishni', 'Tezlik kattaligini', 'Ketgan vaqtni'], e: 'Yuza = tezlik × vaqt = koʻchish. Oʻsha grafikning qiyaligi esa tezlanish.', h: 'Ikki oʻq birliklarini koʻpaytiring: (m/s) × s.' },
  },
  {
    t: 'num', a: 100, u: 'm', d: 1,
    en: { p: 'A car travels at a constant 20 m/s for 5.0 s. Use the area under its velocity–time graph to find how far it goes.', s: ['The graph is a rectangle: height 20 m/s, width 5.0 s', 'area = 20 × 5.0', '= 100 m'], e: 'For constant velocity the area is a rectangle, and distance = v × t = 100 m.', h: 'Area of a rectangle = height × width.' },
    uz: { p: 'Mashina 5.0 s davomida oʻzgarmas 20 m/s tezlikda harakatlanadi. Qancha yoʻl bosishini topish uchun uning tezlik–vaqt grafigi ostidagi yuzadan foydalaning.', s: ['Grafik — toʻgʻri toʻrtburchak: balandligi 20 m/s, eni 5.0 s', 'yuza = 20 × 5.0', '= 100 m'], e: 'Oʻzgarmas tezlikda yuza toʻgʻri toʻrtburchak va masofa = v × t = 100 m.', h: 'Toʻgʻri toʻrtburchak yuzasi = balandlik × eni.' },
  },
  {
    t: 'num', a: 20, u: 'm', d: 2,
    en: { p: 'A cyclist accelerates uniformly from rest to 10 m/s in 4.0 s. How far does the cyclist travel?', s: ['The area is a triangle: base 4.0 s, height 10 m/s', 'area = ½ × 4.0 × 10', '= 20 m'], e: 'Uniform acceleration from rest gives a triangle under the line: half of base × height.', h: 'Area of a triangle = ½ × base × height.' },
    uz: { p: 'Velosipedchi tinch holatdan 4.0 s da 10 m/s gacha tekis tezlashadi. Velosipedchi qancha yoʻl bosadi?', s: ['Yuza — uchburchak: asosi 4.0 s, balandligi 10 m/s', 'yuza = ½ × 4.0 × 10', '= 20 m'], e: 'Tinch holatdan tekis tezlanish chiziq ostida uchburchak beradi: asos × balandlikning yarmi.', h: 'Uchburchak yuzasi = ½ × asos × balandlik.' },
  },
  {
    t: 'num', a: 40, u: 'm', d: 2,
    en: { p: 'A car speeds up uniformly from 4.0 m/s to 12.0 m/s in 5.0 s. How far does it travel in that time?', s: ['The area is a trapezium: ½ (u + v) × t', '= ½ × (4.0 + 12.0) × 5.0', '= 40 m'], e: 'The trapezium is a rectangle (4 × 5 = 20 m) plus a triangle (½ × 5 × 8 = 20 m). Its area equals the average velocity, 8 m/s, times the time.', h: 'Split it into a rectangle and a triangle, or use ½(u + v)t.' },
    uz: { p: 'Mashina 5.0 s da 4.0 m/s dan 12.0 m/s gacha tekis tezlashadi. U shu vaqtda qancha yoʻl bosadi?', s: ['Yuza — trapetsiya: ½ (u + v) × t', '= ½ × (4.0 + 12.0) × 5.0', '= 40 m'], e: 'Trapetsiya — toʻgʻri toʻrtburchak (4 × 5 = 20 m) va uchburchak (½ × 5 × 8 = 20 m). Uning yuzasi oʻrtacha tezlik, 8 m/s, ning vaqtga koʻpaytmasiga teng.', h: 'Uni toʻgʻri toʻrtburchak va uchburchakka ajrating yoki ½(u + v)t dan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A graph has force (N) on the y-axis and extension (m) on the x-axis. What are the units of the area under it?', o: ['N·m, which is the joule: an energy', 'N/m, a spring constant', 'm/N', 'N/s'], e: 'Area = y × x, so its unit is N × m = J. The area under a force–extension graph is the work done in stretching.', h: 'Multiply the units of the axes.' },
    uz: { p: 'Grafikda y oʻqida kuch (N), x oʻqida choʻzilish (m). Uning ostidagi yuza birligi qanday?', o: ['N·m, yaʼni joul: energiya', 'N/m, prujina bikrligi', 'm/N', 'N/s'], e: 'Yuza = y × x, demak uning birligi N × m = J. Kuch–choʻzilish grafigi ostidagi yuza — choʻzishda bajarilgan ish.', h: 'Oʻqlar birliklarini koʻpaytiring.' },
  },
  {
    t: 'num', a: 1, u: 'J', d: 2,
    en: { p: 'A spring is stretched 0.20 m, with the force rising steadily from 0 to 10 N. How much energy is stored in it?', s: ['The force–extension graph is a straight line from (0, 0) to (0.20 m, 10 N)', 'energy = area of the triangle = ½ × 0.20 × 10', '= 1.0 J'], e: 'The force grows as you stretch, so the work is the triangle’s area, ½ F x — half of 10 N × 0.20 m.', h: 'The area is a triangle, not a rectangle.' },
    uz: { p: 'Prujina kuch 0 dan 10 N gacha bir tekis ortgan holda 0.20 m ga choʻziladi. Unda qancha energiya toʻplanadi?', s: ['Kuch–choʻzilish grafigi (0, 0) dan (0.20 m, 10 N) gacha toʻgʻri chiziq', 'energiya = uchburchak yuzasi = ½ × 0.20 × 10', '= 1.0 J'], e: 'Choʻzganingiz sari kuch ortadi, shuning uchun ish uchburchak yuzasi, ½ F x — 10 N × 0.20 m ning yarmi.', h: 'Yuza toʻgʻri toʻrtburchak emas, uchburchak.' },
  },
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'On a velocity–time graph, the gradient gives the acceleration and the area gives the displacement.', e: 'True. Gradient divides the axes (Δv/Δt = a); area multiplies them (v × t = s).', h: 'Gradient divides; area multiplies.' },
    uz: { p: 'Tezlik–vaqt grafigida qiyalik tezlanishni, yuza esa koʻchishni beradi.', e: 'Toʻgʻri. Qiyalik oʻqlarni boʻladi (Δv/Δt = a); yuza ularni koʻpaytiradi (v × t = s).', h: 'Qiyalik boʻladi; yuza koʻpaytiradi.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the area under a power–time graph represent?', o: ['The energy transferred', 'The force', 'The current', 'The speed'], e: 'Power is energy per second, so power × time = energy (W × s = J).', h: 'Power = energy ÷ time.' },
    uz: { p: 'Quvvat–vaqt grafigi ostidagi yuza nimani ifodalaydi?', o: ['Uzatilgan energiyani', 'Kuchni', 'Tok kuchini', 'Tezlikni'], e: 'Quvvat — soniyadagi energiya, demak quvvat × vaqt = energiya (W × s = J).', h: 'Quvvat = energiya ÷ vaqt.' },
  },
  {
    t: 'num', a: 45, u: 'm', d: 3,
    en: { p: 'A lift speeds up from 0 to 6.0 m/s in 3.0 s, moves at 6.0 m/s for 5.0 s, then slows to rest in 2.0 s. How far does it travel?', s: ['speeding up: ½ × 3.0 × 6.0 = 9 m; steady: 6.0 × 5.0 = 30 m', 'slowing: ½ × 2.0 × 6.0 = 6 m', 'total = 9 + 30 + 6 = 45 m'], e: 'Split the shape into a triangle, a rectangle and a triangle, then add their areas.', h: 'Find the area of each part separately.' },
    uz: { p: 'Lift 3.0 s da 0 dan 6.0 m/s gacha tezlashadi, 5.0 s davomida 6.0 m/s tezlikda harakatlanadi, soʻng 2.0 s da toʻxtaguncha sekinlashadi. U qancha yoʻl bosadi?', s: ['tezlashish: ½ × 3.0 × 6.0 = 9 m; tekis: 6.0 × 5.0 = 30 m', 'sekinlashish: ½ × 2.0 × 6.0 = 6 m', 'jami = 9 + 30 + 6 = 45 m'], e: 'Shaklni uchburchak, toʻgʻri toʻrtburchak va uchburchakka ajrating, soʻng ularning yuzalarini qoʻshing.', h: 'Har bir qismning yuzasini alohida toping.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the area under a current–time graph represent?', o: ['The charge that has flowed (in coulombs)', 'The voltage', 'The power', 'The resistance'], e: 'Current is charge per second, so current × time = charge: A × s = C.', h: 'Q = I t.' },
    uz: { p: 'Tok kuchi–vaqt grafigi ostidagi yuza nimani ifodalaydi?', o: ['Oqib oʻtgan zaryadni (kulonlarda)', 'Kuchlanishni', 'Quvvatni', 'Qarshilikni'], e: 'Tok kuchi — soniyadagi zaryad, demak tok kuchi × vaqt = zaryad: A × s = C.', h: 'Q = I t.' },
  },
  {
    t: 'match', d: 2,
    en: { p: 'Match each graph with what the area under it gives.', pairs: [['Velocity–time', 'displacement'], ['Force–extension', 'work done (energy stored)'], ['Current–time', 'charge'], ['Power–time', 'energy transferred']], e: 'In every case the area is (y-quantity) × (x-quantity), and the product is a meaningful physical quantity.', h: 'Multiply the two axis quantities.' },
    uz: { p: 'Har bir grafikni uning ostidagi yuza beradigan narsa bilan moslang.', pairs: [['Tezlik–vaqt', 'koʻchish'], ['Kuch–choʻzilish', 'bajarilgan ish (toʻplangan energiya)'], ['Tok kuchi–vaqt', 'zaryad'], ['Quvvat–vaqt', 'uzatilgan energiya']], e: 'Har bir holatda yuza (y kattalik) × (x kattalik) va bu koʻpaytma maʼnoli fizik kattalik.', h: 'Ikki oʻq kattaliklarini koʻpaytiring.' },
  },
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the area under a curve by counting squares in order.', items: ['Work out what one grid square represents (its height × its width, with units)', 'Count the whole squares under the curve', 'Count part-squares that are more than half under the curve as whole, and ignore the rest', 'Add up all the squares counted', 'Multiply the count by the value of one square'], e: 'Counting squares works for any shape. The half-square rule balances the part-squares that are counted against those ignored.', h: 'You need the value of one square before the count means anything.' },
    uz: { p: 'Kataklarni sanash orqali egri chiziq ostidagi yuzani topish bosqichlarini tartiblang.', items: ['Bitta katak nimani ifodalashini aniqlash (balandligi × eni, birliklari bilan)', 'Egri chiziq ostidagi butun kataklarni sanash', 'Egri chiziq ostida yarmidan koʻpi turgan qisman kataklarni butun deb sanash, qolganlarini tashlab ketish', 'Sanalgan barcha kataklarni qoʻshish', 'Sonni bitta katak qiymatiga koʻpaytirish'], e: 'Kataklarni sanash har qanday shakl uchun ishlaydi. Yarim katak qoidasi sanalgan va tashlab ketilgan qisman kataklarni muvozanatlaydi.', h: 'Son maʼnoga ega boʻlishi uchun avval bitta katak qiymati kerak.' },
  },
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student finds the distance travelled by a cyclist. Which line is wrong?', lines: ['The cyclist speeds up uniformly from 0 to 8 m/s in 10 s', 'The velocity–time graph is a straight line from (0, 0) to (10 s, 8 m/s)', 'distance = area = 10 × 8', '= 80 m'], e: 'The area under a line from the origin is a triangle, not a rectangle: ½ × 10 × 8 = 40 m. The cyclist’s average speed is 4 m/s, not 8 m/s.', h: 'What shape is under a sloping line starting at zero?' },
    uz: { p: 'Oʻquvchi velosipedchi bosib oʻtgan masofani topadi. Qaysi qator notoʻgʻri?', lines: ['Velosipedchi 10 s da 0 dan 8 m/s gacha tekis tezlashadi', 'Tezlik–vaqt grafigi (0, 0) dan (10 s, 8 m/s) gacha toʻgʻri chiziq', 'masofa = yuza = 10 × 8', '= 80 m'], e: 'Koordinata boshidan chiqqan chiziq ostidagi yuza toʻgʻri toʻrtburchak emas, uchburchak: ½ × 10 × 8 = 40 m. Velosipedchining oʻrtacha tezligi 8 m/s emas, 4 m/s.', h: 'Noldan boshlanuvchi qiya chiziq ostida qanday shakl bor?' },
  },
  {
    t: 'fill', a: 1800, u: 'm', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A train moves at a constant 30 m/s for 60 s. The area under its velocity–time graph is ___ m.', e: 'A rectangle: 30 m/s × 60 s = 1800 m, which is the distance travelled.', h: 'Height × width.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Poyezd 60 s davomida oʻzgarmas 30 m/s tezlikda harakatlanadi. Uning tezlik–vaqt grafigi ostidagi yuza ___ m.', e: 'Toʻgʻri toʻrtburchak: 30 m/s × 60 s = 1800 m, bu bosib oʻtilgan masofa.', h: 'Balandlik × eni.' },
  },
  {
    t: 'num', a: 74, u: 'm', d: 3,
    en: { p: 'On a velocity–time graph, one grid square is 1 m/s high and 2 s wide. You count 37 squares under the curve. How far did the object travel?', s: ['one square = 1 m/s × 2 s = 2 m', 'distance = 37 × 2 m', '= 74 m'], e: 'Each square stands for 2 m of travel, so 37 squares is 74 m.', h: 'First find what one square is worth.' },
    uz: { p: 'Tezlik–vaqt grafigida bitta katakning balandligi 1 m/s, eni 2 s. Egri chiziq ostida 37 ta katak sanaysiz. Jism qancha yoʻl bosgan?', s: ['bitta katak = 1 m/s × 2 s = 2 m', 'masofa = 37 × 2 m', '= 74 m'], e: 'Har bir katak 2 m yoʻlni ifodalaydi, demak 37 ta katak 74 m.', h: 'Avval bitta katak qancha turishini toping.' },
  },
  {
    t: 'tf', a: true, d: 3,
    en: { p: 'Area below the time axis on a velocity–time graph stands for displacement in the negative direction.', e: 'True. Negative velocity × time gives negative displacement — movement back the other way — which can cancel area above the axis.', h: 'What sign is the velocity there?' },
    uz: { p: 'Tezlik–vaqt grafigida vaqt oʻqidan pastdagi yuza manfiy yoʻnalishdagi koʻchishni ifodalaydi.', e: 'Toʻgʻri. Manfiy tezlik × vaqt manfiy koʻchish beradi — teskari tomonga harakat — va u oʻqdan yuqoridagi yuzani yoʻqqa chiqarishi mumkin.', h: 'U yerda tezlik qanday ishorali?' },
  },
  {
    t: 'num', a: 20, u: 'm', d: 3,
    en: { p: 'A ball is thrown straight up at 20 m/s. Its velocity–time graph is a straight line falling to 0 at 2.0 s. How high does it rise?', s: ['The area from 0 to 2.0 s is a triangle: base 2.0 s, height 20 m/s', 'height = ½ × 2.0 × 20', '= 20 m'], e: 'The ball stops rising when v = 0; the triangle above the axis up to that moment is the height gained.', h: 'Use only the part of the graph above the axis.' },
    uz: { p: 'Shar toʻgʻri yuqoriga 20 m/s tezlikda otiladi. Uning tezlik–vaqt grafigi 2.0 s da 0 gacha tushuvchi toʻgʻri chiziq. U qanchalik balandga koʻtariladi?', s: ['0 dan 2.0 s gacha yuza — uchburchak: asosi 2.0 s, balandligi 20 m/s', 'balandlik = ½ × 2.0 × 20', '= 20 m'], e: 'v = 0 boʻlganda shar koʻtarilishdan toʻxtaydi; shu paytgacha oʻqdan yuqoridagi uchburchak — olingan balandlik.', h: 'Grafikning faqat oʻqdan yuqoridagi qismidan foydalaning.' },
  },
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'That ball’s graph continues in a straight line to −20 m/s at 4.0 s, when it is caught at the height it was thrown from. What is its total displacement?', o: ['0 m: the area below the axis cancels the area above it', '40 m', '20 m', '80 m'], e: 'Up 20 m (area above) and down 20 m (area below): back where it started, so the displacement is zero even though it travelled 40 m.', h: 'Areas below the axis count as negative.' },
    uz: { p: 'Oʻsha sharning grafigi toʻgʻri chiziq boʻylab 4.0 s da −20 m/s gacha davom etadi, shu paytda u otilgan balandlikda ushlab olinadi. Uning umumiy koʻchishi qancha?', o: ['0 m: oʻqdan pastdagi yuza yuqoridagi yuzani yoʻqqa chiqaradi', '40 m', '20 m', '80 m'], e: 'Yuqoriga 20 m (yuqoridagi yuza) va pastga 20 m (pastdagi yuza): boshlagan joyiga qaytdi, demak 40 m yoʻl bosgan boʻlsa ham koʻchish nol.', h: 'Oʻqdan pastdagi yuzalar manfiy hisoblanadi.' },
  },
  {
    t: 'num', a: 3000, u: 'J', d: 2,
    en: { p: 'A heater runs at a steady 50 W for 60 s. Use the area under its power–time graph to find the energy it transfers.', s: ['The graph is a rectangle: height 50 W, width 60 s', 'energy = 50 × 60', '= 3000 J'], e: 'Area = power × time = 3000 J, or 3 kJ.', h: 'Height × width, and W × s = J.' },
    uz: { p: 'Isitgich 60 s davomida barqaror 50 W quvvat bilan ishlaydi. U uzatgan energiyani topish uchun uning quvvat–vaqt grafigi ostidagi yuzadan foydalaning.', s: ['Grafik — toʻgʻri toʻrtburchak: balandligi 50 W, eni 60 s', 'energiya = 50 × 60', '= 3000 J'], e: 'Yuza = quvvat × vaqt = 3000 J yoki 3 kJ.', h: 'Balandlik × eni va W × s = J.' },
  },
  {
    t: 'num', a: 1, u: 'J', d: 3,
    en: { p: 'An archer draws a bowstring back 0.050 m, with the force rising steadily from 0 to 40 N. How much work does the archer do?', s: ['The force–extension graph is a triangle up to (0.050 m, 40 N)', 'work = ½ × 0.050 × 40', '= 1.0 J'], e: 'Half of 40 N × 0.050 m, because the force starts at zero and grows steadily.', h: 'A steadily growing force gives a triangle.' },
    uz: { p: 'Kamonchi kamon ipini 0.050 m orqaga tortadi, kuch esa 0 dan 40 N gacha bir tekis ortadi. Kamonchi qancha ish bajaradi?', s: ['Kuch–choʻzilish grafigi (0.050 m, 40 N) gacha uchburchak', 'ish = ½ × 0.050 × 40', '= 1.0 J'], e: '40 N × 0.050 m ning yarmi, chunki kuch noldan boshlanib bir tekis ortadi.', h: 'Bir tekis ortayotgan kuch uchburchak beradi.' },
  },
  {
    t: 'num', a: 1, u: 'm', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: a motion sensor plots a trolley’s velocity rising in a straight line from 0.20 m/s to 0.80 m/s over 2.0 s. How far did the trolley travel?', s: ['area of the trapezium = ½ (u + v) × t', '= ½ × (0.20 + 0.80) × 2.0', '= 1.0 m'], e: 'The area under the logged line gives the distance without anyone measuring it directly.', h: 'Average velocity × time.' },
    uz: { p: 'Amaliy: harakat sensori aravacha tezligining 2.0 s davomida 0.20 m/s dan 0.80 m/s gacha toʻgʻri chiziq boʻylab ortishini chizadi. Aravacha qancha yoʻl bosgan?', s: ['trapetsiya yuzasi = ½ (u + v) × t', '= ½ × (0.20 + 0.80) × 2.0', '= 1.0 m'], e: 'Yozib olingan chiziq ostidagi yuza masofani hech kim uni bevosita oʻlchamasdan beradi.', h: 'Oʻrtacha tezlik × vaqt.' },
  },
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: you check that 1.0 m answer with a metre rule and find the trolley actually moved 0.95 m. What is the best conclusion?', o: ['They agree to about 5%: the area method works, and the small gap comes from reading the graph and the rule', 'The area method is wrong', 'The trolley must have gone backwards', 'Areas only work for constant speed'], e: 'A 5% difference is the kind of gap expected from reading a sensor graph and a ruler. Two independent methods agreeing is strong evidence both are right.', h: 'Work out the percentage difference.' },
    uz: { p: 'Amaliy: oʻsha 1.0 m javobni metrli chizgʻich bilan tekshirasiz va aravacha aslida 0.95 m siljiganini topasiz. Eng toʻgʻri xulosa qaysi?', o: ['Ular taxminan 5% aniqlikda mos keladi: yuza usuli ishlaydi, kichik farq grafik va chizgʻichni oʻqishdan kelib chiqadi', 'Yuza usuli notoʻgʻri', 'Aravacha orqaga ketgan boʻlishi kerak', 'Yuzalar faqat oʻzgarmas tezlikda ishlaydi'], e: '5% farq sensor grafigi va chizgʻichni oʻqishdan kutiladigan farq. Ikki mustaqil usulning mos kelishi ikkalasi ham toʻgʻri ekaniga kuchli dalil.', h: 'Foiz farqini hisoblang.' },
  },
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Under a straight sloping velocity–time line from u to v over a time t, the area is…', o: ['½ (u + v) × t — the average velocity times the time', 'v × t', '(v − u) × t', '(v − u) / t'], e: 'The trapezium’s area is its average height times its width. (v − u) / t is the gradient, the acceleration.', h: 'Average height × width.' },
    uz: { p: 't vaqt davomida u dan v gacha qiya toʻgʻri tezlik–vaqt chizigʻi ostidagi yuza…', o: ['½ (u + v) × t — oʻrtacha tezlikning vaqtga koʻpaytmasi', 'v × t', '(v − u) × t', '(v − u) / t'], e: 'Trapetsiya yuzasi — uning oʻrtacha balandligining eniga koʻpaytmasi. (v − u) / t — qiyalik, yaʼni tezlanish.', h: 'Oʻrtacha balandlik × eni.' },
  },
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'To find the distance travelled from a velocity–time graph, you read the velocity at the end.', e: 'False. The value at the end is the final velocity. Distance is the AREA under the line up to that time.', h: 'Which part of the graph is the distance?' },
    uz: { p: 'Tezlik–vaqt grafigidan bosib oʻtilgan masofani topish uchun oxiridagi tezlikni oʻqiysiz.', e: 'Notoʻgʻri. Oxiridagi qiymat — oxirgi tezlik. Masofa — oʻsha vaqtgacha chiziq ostidagi YUZA.', h: 'Grafikning qaysi qismi masofa?' },
  },
  {
    t: 'num', a: 60, u: 'C', d: 2,
    en: { p: 'A steady current of 0.50 A flows for 120 s. Use the area under the current–time graph to find the charge that flows.', s: ['The graph is a rectangle: height 0.50 A, width 120 s', 'charge = 0.50 × 120', '= 60 C'], e: 'Area = current × time = charge: 60 coulombs.', h: 'A × s = C.' },
    uz: { p: '120 s davomida 0.50 A barqaror tok oqadi. Oqib oʻtgan zaryadni topish uchun tok kuchi–vaqt grafigi ostidagi yuzadan foydalaning.', s: ['Grafik — toʻgʻri toʻrtburchak: balandligi 0.50 A, eni 120 s', 'zaryad = 0.50 × 120', '= 60 C'], e: 'Yuza = tok kuchi × vaqt = zaryad: 60 kulon.', h: 'A × s = C.' },
  },
]);

export const fArea: Lesson = {
  id: 'f-area',
  title: 'Area Under a Graph',
  tagline: 'Multiply the axes and a new quantity appears',
  level: 2,
  hook: 'A speedometer only tells you how fast a car is going — yet from a graph of its speed you can work out exactly how far it went. Where is the distance hiding?',
  teaser: 'Next: Mechanics — describing motion with everything you have learned.',
  concepts: [
    { heading: 'Area means multiplying', body: 'The **area under a graph** is the y-quantity **multiplied** by the x-quantity, added up across the graph. Its unit is (unit of y) × (unit of x). The gradient divides the axes; the area multiplies them.' },
    { heading: 'Velocity–time: displacement', body: 'Under a velocity–time graph, the area is the **displacement**. Constant velocity gives a **rectangle** (v × t); uniform acceleration from rest gives a **triangle** (½ × t × v); from u to v it is a **trapezium**, ½(u + v)t — the average velocity times the time.' },
    { heading: 'Other useful areas', body: 'Force–extension: area = **work done** (energy stored), ½ F x for a spring. Power–time: area = **energy**. Current–time: area = **charge**. In every case, check that the units multiply to the quantity you expect.' },
    { heading: 'Curves and negative areas', body: 'For a curved line, **count grid squares**: find what one square is worth, count the squares (more than half counts as one) and multiply. On a velocity–time graph, area **below** the time axis is displacement in the **negative** direction and cancels area above.' },
  ],
  formulas: [
    {
      name: 'Displacement from a velocity–time graph',
      expr: 's = ½ · (u + v) · t',
      vars: [
        { sym: 's', meaning: 'displacement: the area under the line', unit: 'm' },
        { sym: 'u', meaning: 'initial velocity', unit: 'm/s' },
        { sym: 'v', meaning: 'final velocity', unit: 'm/s' },
        { sym: 't', meaning: 'time taken', unit: 's' },
      ],
      note: 'The area of the trapezium under a straight line, so it needs uniform acceleration. For curves, count squares.',
    },
    {
      name: 'Energy stored in a stretched spring',
      expr: 'E = ½ · F · x',
      vars: [
        { sym: 'E', meaning: 'energy stored: the area under the force–extension line', unit: 'J' },
        { sym: 'F', meaning: 'the final force', unit: 'N' },
        { sym: 'x', meaning: 'the extension', unit: 'm' },
      ],
      note: 'A triangle, because the force grows steadily from zero. Holds up to the limit of proportionality.',
    },
  ],
  visual: { kind: 'motion-graph', params: { a: 1, v0: 1 }, caption: 'Change u and a. The shaded area under the velocity line matches the distance travelled on the position graph.' },
  worked: {
    title: 'Distance for a whole journey',
    steps: ['A bus speeds up from 0 to 12 m/s in 10 s, then travels at 12 m/s for 20 s', 'Speeding up (triangle): ½ × 10 × 12 = 60 m', 'Steady (rectangle): 12 × 20 = 240 m', 'Total area = 60 + 240 = 300 m', 'Average speed = 300 m / 30 s = 10 m/s'],
  },
  objectives: ['Explain that the area under a graph is the product of the two axis quantities, with units', 'Find displacement from a velocity–time graph using rectangles, triangles and trapeziums, and by counting squares', 'Use areas under force–extension, power–time and current–time graphs to find work, energy and charge'],
  realWorld: 'A car’s trip computer works out the distance travelled by adding up speed × time many times a second — the area under the speed–time graph, calculated live.',
  questions: areaQs.questions,
  review: ['Area under a graph = y × x, with units multiplied.', 'Velocity–time area = displacement: rectangle, triangle or trapezium ½(u + v)t.', 'Force–extension area = work (½ F x); power–time = energy; current–time = charge.', 'Count squares for curves; area below the axis is negative displacement.'],
};

export const fAreaUz: LessonPack = {
  c: [
    ['Yuza — koʻpaytirish demak', '**Grafik ostidagi yuza** — y kattalikning x kattalikka **koʻpaytmasi**, butun grafik boʻylab yigʻilgan. Uning birligi (y birligi) × (x birligi). Qiyalik oʻqlarni boʻladi; yuza ularni koʻpaytiradi.'],
    ['Tezlik–vaqt: koʻchish', 'Tezlik–vaqt grafigi ostidagi yuza — **koʻchish**. Oʻzgarmas tezlik **toʻgʻri toʻrtburchak** (v × t) beradi; tinch holatdan tekis tezlanish **uchburchak** (½ × t × v) beradi; u dan v gacha esa **trapetsiya**, ½(u + v)t — oʻrtacha tezlikning vaqtga koʻpaytmasi.'],
    ['Boshqa foydali yuzalar', 'Kuch–choʻzilish: yuza = **bajarilgan ish** (toʻplangan energiya), prujina uchun ½ F x. Quvvat–vaqt: yuza = **energiya**. Tok kuchi–vaqt: yuza = **zaryad**. Har bir holatda birliklar koʻpaytirilganda kutilgan kattalik chiqishini tekshiring.'],
    ['Egri chiziqlar va manfiy yuzalar', 'Egri chiziq uchun **katakchalarni sanang**: bitta katak qancha turishini toping, kataklarni sanang (yarmidan koʻpi bitta hisoblanadi) va koʻpaytiring. Tezlik–vaqt grafigida vaqt oʻqidan **pastdagi** yuza **manfiy** yoʻnalishdagi koʻchish boʻlib, yuqoridagi yuzani yoʻqqa chiqaradi.'],
  ],
  f: [
    { n: 'Tezlik–vaqt grafigidan koʻchish', v: ['koʻchish: chiziq ostidagi yuza', 'boshlangʻich tezlik', 'oxirgi tezlik', 'ketgan vaqt'], note: 'Toʻgʻri chiziq ostidagi trapetsiya yuzasi, demak tekis tezlanish kerak. Egri chiziqlar uchun kataklarni sanang.' },
    { n: 'Choʻzilgan prujinada toʻplangan energiya', v: ['toʻplangan energiya: kuch–choʻzilish chizigʻi ostidagi yuza', 'oxirgi kuch', 'choʻzilish'], note: 'Uchburchak, chunki kuch noldan bir tekis ortadi. Proporsionallik chegarasigacha bajariladi.' },
  ],
  cap: 'u va a ni oʻzgartiring. Tezlik chizigʻi ostidagi boʻyalgan yuza vaziyat grafigidagi bosib oʻtilgan masofaga mos keladi.',
  w: { t: 'Butun yoʻl uchun masofa', s: ['Avtobus 10 s da 0 dan 12 m/s gacha tezlashadi, soʻng 20 s davomida 12 m/s tezlikda harakatlanadi', 'Tezlashish (uchburchak): ½ × 10 × 12 = 60 m', 'Tekis (toʻgʻri toʻrtburchak): 12 × 20 = 240 m', 'Jami yuza = 60 + 240 = 300 m', 'Oʻrtacha tezlik = 300 m / 30 s = 10 m/s'] },
  obj: ['Grafik ostidagi yuza ikki oʻq kattaliklarining birliklari bilan koʻpaytmasi ekanini tushuntirish', 'Tezlik–vaqt grafigidan koʻchishni toʻgʻri toʻrtburchaklar, uchburchaklar va trapetsiyalar hamda kataklarni sanash orqali topish', 'Ish, energiya va zaryadni topish uchun kuch–choʻzilish, quvvat–vaqt va tok kuchi–vaqt grafiklari ostidagi yuzalardan foydalanish'],
  rw: 'Mashinaning bort kompyuteri bosib oʻtilgan masofani soniyasiga koʻp marta tezlik × vaqtni qoʻshib hisoblaydi — tezlik–vaqt grafigi ostidagi yuza, jonli hisoblangan.',
  r: ['Grafik ostidagi yuza = y × x, birliklari koʻpaytirilgan.', 'Tezlik–vaqt yuzasi = koʻchish: toʻgʻri toʻrtburchak, uchburchak yoki trapetsiya ½(u + v)t.', 'Kuch–choʻzilish yuzasi = ish (½ F x); quvvat–vaqt = energiya; tok kuchi–vaqt = zaryad.', 'Egri chiziqlar uchun kataklarni sanang; oʻqdan pastdagi yuza — manfiy koʻchish.'],
  hk: 'Spidometr faqat mashina qanchalik tez ketayotganini koʻrsatadi — lekin uning tezlik grafigidan qancha yoʻl bosganini aniq topish mumkin. Masofa qayerda yashiringan?',
  tz: 'Keyingi: Mexanika — oʻrgangan hamma narsangiz bilan harakatni tavsiflash.',
  q: areaQs.uz,
};

/** Batch 4 of new Foundations lessons, in path order, with the unit each joins. */
export const NEW_FOUNDATIONS_4 = [
  { unitId: 'foundations-u4', lesson: fVectorChange, uz: fVectorChangeUz, title: 'Tezlik oʻzgarishi', tagline: 'Harakat qanday oʻzgarishini topish uchun vektorlarni ayiring', prediction: { en: 'A ball hits a wall at 5 m/s and bounces straight back at 5 m/s. Has its velocity changed — and if so, by how much?', uz: 'Shar devorga 5 m/s tezlikda urilib, toʻgʻri orqaga 5 m/s tezlikda qaytadi. Uning tezligi oʻzgardimi — oʻzgargan boʻlsa, qanchaga?' } },
  { unitId: 'foundations-u5', lesson: fBestFit, uz: fBestFitUz, title: 'Eng mos chiziqlar', tagline: 'Tarqoq nuqtalar orqali oʻtgan bitta chiziq haqiqatni aytadi', prediction: { en: 'Your five spring readings almost, but not quite, lie on a straight line. Should your line go through every point?', uz: 'Prujina boʻyicha beshta oʻlchashingiz deyarli, lekin toʻliq emas, toʻgʻri chiziqda yotadi. Chizigʻingiz har bir nuqtadan oʻtishi kerakmi?' } },
  { unitId: 'foundations-u5', lesson: fArea, uz: fAreaUz, title: 'Grafik ostidagi yuza', tagline: 'Oʻqlarni koʻpaytiring — yangi kattalik paydo boʻladi', prediction: { en: 'A car drives at 20 m/s for 5 s. On a graph of its speed against time, where do you think the 100 m it travelled appears?', uz: 'Mashina 5 s davomida 20 m/s tezlikda yuradi. Sizningcha, uning tezlik–vaqt grafigida bosib oʻtilgan 100 m qayerda koʻrinadi?' } },
];
