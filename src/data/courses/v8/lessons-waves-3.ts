import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Waves batch 3 (unit “Wave Basics”): displacement–distance and displacement–time graphs, water waves, seismic waves. */

// ─────────────────────────────── Two Kinds of Wave Graph ───────────────────────────────

const wgQs = bank('w-wave-graphs', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a displacement–distance graph of a wave show?', o: ['A snapshot of the whole wave at one instant', 'How one point moves over time', 'How fast the wave travels', 'The energy of the wave'], e: 'Like a photograph of a rope wave: it shows the displacement of every point along the wave at a single moment.', h: 'A photograph.' },
    uz: { p: 'Toʻlqinning siljish–masofa grafigi nimani koʻrsatadi?', o: ['Butun toʻlqinning bir lahzadagi surati', 'Bitta nuqta vaqt davomida qanday harakatlanishi', 'Toʻlqin qanchalik tez tarqalishi', 'Toʻlqin energiyasi'], e: 'Arqon toʻlqinining fotosurati kabi: u bir lahzada toʻlqin boʻylab har bir nuqtaning siljishini koʻrsatadi.', h: 'Fotosurat.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a displacement–time graph of a wave show?', o: ['How the displacement of one point in the medium changes over time', 'The shape of the whole wave at one instant', 'The distance the wave has travelled', 'The wavelength directly'], e: 'Like filming one cork on a pond: it shows how that single point moves up and down as the wave passes.', h: 'Watching one point.' },
    uz: { p: 'Toʻlqinning siljish–vaqt grafigi nimani koʻrsatadi?', o: ['Muhitdagi bitta nuqta siljishining vaqt davomida qanday oʻzgarishini', 'Butun toʻlqinning bir lahzadagi shaklini', 'Toʻlqin bosib oʻtgan masofani', 'Toʻlqin uzunligini bevosita'], e: 'Hovuzdagi bitta pukakni videoga olish kabi: u toʻlqin oʻtayotganda shu bitta nuqta yuqori-pastga qanday harakatlanishini koʻrsatadi.', h: 'Bitta nuqtani kuzatish.' },
  },
  // 3
  {
    t: 'match', d: 1,
    en: { p: 'Match each quantity with the graph you read it from.', pairs: [['Wavelength', 'displacement–distance graph'], ['Period', 'displacement–time graph'], ['Amplitude', 'either graph'], ['Frequency', 'displacement–time graph (as 1/T)']], e: 'Distance graphs show λ along the x-axis; time graphs show T. The amplitude is the height on both.', h: 'Look at the label on the x-axis.' },
    uz: { p: 'Har bir kattalikni u oʻqiladigan grafik bilan moslang.', pairs: [['Toʻlqin uzunligi', 'siljish–masofa grafigi'], ['Davr', 'siljish–vaqt grafigi'], ['Amplituda', 'istalgan grafik'], ['Chastota', 'siljish–vaqt grafigi (1/T sifatida)']], e: 'Masofa grafiklari x oʻqi boʻylab λ ni koʻrsatadi; vaqt grafiklari T ni. Amplituda ikkalasida ham balandlik.', h: 'x oʻqidagi yozuvga qarang.' },
  },
  // 4
  {
    t: 'num', a: 0.6, u: 'm', d: 1,
    en: { p: 'On a displacement–distance graph, neighbouring crests are at 0.20 m and 0.80 m. What is the wavelength?', s: ['λ = distance between neighbouring crests', '= 0.80 − 0.20', '= 0.6 m'], e: 'Crest to crest, or any point to the next matching point, is one wavelength.', h: 'Distance from one crest to the next.' },
    uz: { p: 'Siljish–masofa grafigida qoʻshni doʻngliklar 0.20 m va 0.80 m da. Toʻlqin uzunligi qancha?', s: ['λ = qoʻshni doʻngliklar orasidagi masofa', '= 0.80 − 0.20', '= 0.6 m'], e: 'Doʻnglikdan doʻnglikkacha yoki istalgan nuqtadan keyingi mos nuqtagacha — bitta toʻlqin uzunligi.', h: 'Bir doʻnglikdan keyingisigacha masofa.' },
  },
  // 5
  {
    t: 'num', a: 3, u: 'm/s', d: 2,
    en: { p: 'A wave has λ = 0.60 m (from a distance graph) and T = 0.20 s (from a time graph). What is its speed?', s: ['v = λ / T', '= 0.60 / 0.20', '= 3 m/s'], e: 'Combining one length from the distance graph with one time from the time graph gives the speed.', h: 'The wave moves one wavelength each period.' },
    uz: { p: 'Toʻlqinning λ = 0.60 m (masofa grafigidan) va T = 0.20 s (vaqt grafigidan). Uning tezligi qancha?', s: ['v = λ / T', '= 0.60 / 0.20', '= 3 m/s'], e: 'Masofa grafigidagi bitta uzunlikni vaqt grafigidagi bitta vaqt bilan birlashtirish tezlikni beradi.', h: 'Toʻlqin har davrda bitta toʻlqin uzunligi masofani bosib oʻtadi.' },
  },
  // 6
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The distance between two crests on a displacement–time graph is the wavelength.', e: 'False. On a displacement–time graph the x-axis is time, so crest to crest is the PERIOD. The wavelength comes from a displacement–distance graph.', h: 'What is on the x-axis?' },
    uz: { p: 'Siljish–vaqt grafigidagi ikki doʻnglik orasidagi masofa — toʻlqin uzunligi.', e: 'Notoʻgʻri. Siljish–vaqt grafigida x oʻqi — vaqt, shuning uchun doʻnglikdan doʻnglikkacha — DAVR. Toʻlqin uzunligi siljish–masofa grafigidan olinadi.', h: 'x oʻqida nima bor?' },
  },
  // 7
  {
    t: 'num', a: 2.5, u: 'Hz', d: 1,
    en: { p: 'A displacement–time graph for a point on a wave shows a period of 0.40 s. What is the frequency?', s: ['f = 1 / T', '= 1 / 0.40', '= 2.5 Hz'], e: 'Every point on the wave oscillates at the wave’s frequency.', h: 'f = 1 / T.' },
    uz: { p: 'Toʻlqindagi nuqta uchun siljish–vaqt grafigi 0.40 s davrni koʻrsatadi. Chastota qancha?', s: ['f = 1 / T', '= 1 / 0.40', '= 2.5 Hz'], e: 'Toʻlqindagi har bir nuqta toʻlqin chastotasida tebranadi.', h: 'f = 1 / T.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Two displacement–distance graphs of the same wave are taken a short time apart. The second is shifted 5 cm to the right. What does this show?', o: ['The wave is travelling to the right', 'The wave is travelling to the left', 'The wave has stopped', 'The wavelength has doubled'], e: 'The whole pattern has moved right, so the wave is moving right. Dividing 5 cm by the time between snapshots gives its speed.', h: 'Which way did the pattern move?' },
    uz: { p: 'Bir xil toʻlqinning ikki siljish–masofa grafigi qisqa vaqt oraligʻida olingan. Ikkinchisi 5 sm oʻngga siljigan. Bu nimani koʻrsatadi?', o: ['Toʻlqin oʻngga tarqalmoqda', 'Toʻlqin chapga tarqalmoqda', 'Toʻlqin toʻxtagan', 'Toʻlqin uzunligi ikki baravar ortgan'], e: 'Butun naqsh oʻngga siljigan, demak toʻlqin oʻngga harakatlanmoqda. 5 sm ni suratlar orasidagi vaqtga boʻlish uning tezligini beradi.', h: 'Naqsh qaysi tomonga siljidi?' },
  },
  // 9
  {
    t: 'num', a: 2.5, u: 'm/s', d: 2,
    en: { p: 'Two snapshots of a wave taken 0.020 s apart show the pattern shifted by 5.0 cm. What is the wave speed?', s: ['v = distance / time', '= 0.050 / 0.020', '= 2.5 m/s'], e: 'This is a direct way to measure a wave’s speed from two photographs.', h: 'Convert 5.0 cm to metres.' },
    uz: { p: 'Toʻlqinning 0.020 s oraliqda olingan ikki surati naqshning 5.0 sm ga siljiganini koʻrsatadi. Toʻlqin tezligi qancha?', s: ['v = masofa / vaqt', '= 0.050 / 0.020', '= 2.5 m/s'], e: 'Bu ikki fotosuratdan toʻlqin tezligini oʻlchashning bevosita usuli.', h: '5.0 sm ni metrga aylantiring.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'On a displacement–distance graph of a transverse wave travelling right, a point is at a crest. What is that point doing at this instant?', o: ['It is momentarily at rest, about to move down', 'It is moving up at full speed', 'It is moving right with the wave', 'It is moving down at full speed'], e: 'At a crest the point is at its maximum displacement: a turning point, so its velocity is zero.', h: 'Turning point.' },
    uz: { p: 'Oʻngga tarqalayotgan koʻndalang toʻlqinning siljish–masofa grafigida bir nuqta doʻnglikda. Shu lahzada bu nuqta nima qilmoqda?', o: ['U bir lahzaga tinch, pastga harakatlanishga tayyor', 'U toʻliq tezlikda yuqoriga harakatlanmoqda', 'U toʻlqin bilan oʻngga harakatlanmoqda', 'U toʻliq tezlikda pastga harakatlanmoqda'], e: 'Doʻnglikda nuqta eng katta siljishda: burilish nuqtasi, shuning uchun uning tezligi nol.', h: 'Burilish nuqtasi.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student reads a displacement–distance graph: crests 0.40 m apart, peak height 3 cm. Which line is wrong?', lines: ['Wavelength = 0.40 m', 'Amplitude = 3 cm', 'Period = 0.40 s', 'To find the speed I also need the frequency or period'], e: 'A distance graph gives no time information at all, so the period cannot be read from it. 0.40 m is a length, not a time.', h: 'What is on the x-axis?' },
    uz: { p: 'Oʻquvchi siljish–masofa grafigini oʻqiydi: doʻngliklar orasi 0.40 m, choʻqqi balandligi 3 sm. Qaysi qator notoʻgʻri?', lines: ['Toʻlqin uzunligi = 0.40 m', 'Amplituda = 3 sm', 'Davr = 0.40 s', 'Tezlikni topish uchun menga chastota yoki davr ham kerak'], e: 'Masofa grafigi vaqt haqida umuman maʼlumot bermaydi, shuning uchun undan davrni oʻqib boʻlmaydi. 0.40 m — vaqt emas, uzunlik.', h: 'x oʻqida nima bor?' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding a wave’s speed from its two graphs in order.', items: ['Read the wavelength from the displacement–distance graph', 'Read the period from the displacement–time graph', 'Calculate the frequency f = 1/T', 'Calculate the speed v = fλ'], e: 'Each graph supplies one of the two ingredients: a length and a time.', h: 'Distance graph, time graph, then combine.' },
    uz: { p: 'Toʻlqin tezligini uning ikki grafigidan topish bosqichlarini tartiblang.', items: ['Siljish–masofa grafigidan toʻlqin uzunligini oʻqish', 'Siljish–vaqt grafigidan davrni oʻqish', 'f = 1/T chastotani hisoblash', 'v = fλ tezlikni hisoblash'], e: 'Har bir grafik ikki tarkibiy qismdan birini beradi: uzunlik va vaqt.', h: 'Masofa grafigi, vaqt grafigi, soʻng birlashtirish.' },
  },
  // 13
  {
    t: 'fill', a: 4, u: 'm/s', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A wave with wavelength 2.0 m and period 0.50 s travels at ___ m/s.', e: 'v = λ / T = 2.0 / 0.50 = 4 m/s.', h: 'v = λ / T.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Toʻlqin uzunligi 2.0 m va davri 0.50 s boʻlgan toʻlqin ___ m/s tezlikda tarqaladi.', e: 'v = λ / T = 2.0 / 0.50 = 4 m/s.', h: 'v = λ / T.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Two points on a wave are half a wavelength apart. How do their displacement–time graphs compare?', o: ['They are in antiphase: one is the other upside down', 'They are identical', 'One has twice the amplitude', 'One has twice the period'], e: 'Half a wavelength apart, when one point is at a crest the other is at a trough: a 180° phase difference.', h: 'Crest and trough.' },
    uz: { p: 'Toʻlqindagi ikki nuqta orasi yarim toʻlqin uzunligi. Ularning siljish–vaqt grafiklari qanday farq qiladi?', o: ['Ular qarama-qarshi fazada: biri ikkinchisining teskarisi', 'Ular bir xil', 'Birining amplitudasi ikki baravar katta', 'Birining davri ikki baravar katta'], e: 'Yarim toʻlqin uzunligi masofada bir nuqta doʻnglikda boʻlganda, ikkinchisi chuqurlikda: 180° faza farqi.', h: 'Doʻnglik va chuqurlik.' },
  },
  // 15
  {
    t: 'num', a: 90, u: '°', d: 2,
    en: { p: 'Two points on a wave are a quarter of a wavelength apart. What is the phase difference between their oscillations?', s: ['Phase difference = (Δx / λ) × 360°', '= ¼ × 360°', '= 90°'], e: 'Distance along the wave converts to phase just as time does: a whole wavelength is 360°.', h: 'One wavelength is 360°.' },
    uz: { p: 'Toʻlqindagi ikki nuqta orasi toʻlqin uzunligining choragi. Ularning tebranishlari orasidagi faza farqi qancha?', s: ['Faza farqi = (Δx / λ) × 360°', '= ¼ × 360°', '= 90°'], e: 'Toʻlqin boʻylab masofa ham vaqt kabi fazaga aylanadi: bitta toʻliq toʻlqin uzunligi — 360°.', h: 'Bitta toʻlqin uzunligi — 360°.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Every point on a wave has the same amplitude and period, but different points are at different stages of their oscillation.', e: 'True (for a wave that is not losing energy). The phase changes steadily along the wave, which is what makes the pattern travel.', h: 'Same motion, different timing.' },
    uz: { p: 'Toʻlqindagi har bir nuqtaning amplitudasi va davri bir xil, lekin turli nuqtalar tebranishining turli bosqichlarida.', e: 'Toʻgʻri (energiya yoʻqotmayotgan toʻlqin uchun). Faza toʻlqin boʻylab bir tekis oʻzgaradi — aynan shu naqshning tarqalishiga sabab boʻladi.', h: 'Bir xil harakat, turli vaqt.' },
  },
  // 17
  {
    t: 'num', a: 1.5, u: 'm', d: 2,
    en: { p: 'A wave travels at 6.0 m/s, and a displacement–time graph for one point shows a period of 0.25 s. What wavelength would you read from a displacement–distance graph?', s: ['λ = v T', '= 6.0 × 0.25', '= 1.5 m'], e: 'You can predict one graph from the other if you know the wave speed.', h: 'λ = v T.' },
    uz: { p: 'Toʻlqin 6.0 m/s tezlikda tarqaladi va bitta nuqta uchun siljish–vaqt grafigi 0.25 s davrni koʻrsatadi. Siljish–masofa grafigidan qanday toʻlqin uzunligini oʻqigan boʻlardingiz?', s: ['λ = v T', '= 6.0 × 0.25', '= 1.5 m'], e: 'Toʻlqin tezligini bilsangiz, bir grafikdan ikkinchisini bashorat qilishingiz mumkin.', h: 'λ = v T.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A seismograph records the ground shaking at one place as an earthquake wave passes. What kind of graph does it produce?', o: ['A displacement–time graph', 'A displacement–distance graph', 'A speed–time graph', 'A distance–time graph of the wave'], e: 'The seismograph stays in one place and records how the ground there moves over time.', h: 'One point, over time.' },
    uz: { p: 'Seysmograf zilzila toʻlqini oʻtayotganda bir joydagi yer silkinishini yozib oladi. U qanday grafik hosil qiladi?', o: ['Siljish–vaqt grafigi', 'Siljish–masofa grafigi', 'Tezlik–vaqt grafigi', 'Toʻlqinning masofa–vaqt grafigi'], e: 'Seysmograf bir joyda turadi va u yerdagi yer vaqt davomida qanday harakatlanishini yozadi.', h: 'Bitta nuqta, vaqt davomida.' },
  },
  // 19
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'A displacement–distance graph and a displacement–time graph of the same wave always have the same numbers on their x-axes.', e: 'False. One axis is in metres (distance) and the other in seconds (time); they measure different things.', h: 'Check the units.' },
    uz: { p: 'Bir xil toʻlqinning siljish–masofa va siljish–vaqt grafiklarining x oʻqlarida doim bir xil sonlar boʻladi.', e: 'Notoʻgʻri. Bir oʻq metrlarda (masofa), ikkinchisi soniyalarda (vaqt); ular har xil narsalarni oʻlchaydi.', h: 'Birliklarni tekshiring.' },
  },
  // 20
  {
    t: 'num', a: 0.5, u: 'm/s', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: you photograph a rope wave twice, 0.10 s apart, against a metre rule. A chosen crest has moved from the 30 cm mark to the 35 cm mark. What is the wave speed?', s: ['Distance moved = 35 − 30 = 5 cm = 0.05 m', 'v = 0.05 / 0.10', 'v = 0.5 m/s'], e: 'Following one crest between snapshots measures the wave speed directly. A video taken at a known frame rate does the same job.', h: 'Follow one crest.' },
    uz: { p: 'Amaliy: arqon toʻlqinini metrli chizgʻich fonida 0.10 s oraliqda ikki marta suratga olasiz. Tanlangan doʻnglik 30 sm belgisidan 35 sm belgisiga siljigan. Toʻlqin tezligi qancha?', s: ['Siljish masofasi = 35 − 30 = 5 sm = 0.05 m', 'v = 0.05 / 0.10', 'v = 0.5 m/s'], e: 'Suratlar orasida bitta doʻnglikni kuzatish toʻlqin tezligini bevosita oʻlchaydi. Kadr tezligi maʼlum boʻlgan video ham xuddi shu ishni bajaradi.', h: 'Bitta doʻnglikni kuzating.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: in your two rope photographs the crest has moved 5 cm, but the wavelength is only 4 cm. Why might your speed be wrong?', o: ['The crest you followed may have moved more than one wavelength, so you could be tracking the wrong crest', 'Rope waves cannot be photographed', 'The wavelength changes when photographed', 'Nothing can be wrong with this method'], e: 'If a crest moves more than a wavelength between frames, the next crest lands near where the first was — a trap called aliasing. Take the photos closer together.', h: 'Could a different crest be in that spot?' },
    uz: { p: 'Amaliy: ikki arqon fotosuratingizda doʻnglik 5 sm siljigan, lekin toʻlqin uzunligi atigi 4 sm. Nima uchun tezligingiz notoʻgʻri boʻlishi mumkin?', o: ['Siz kuzatgan doʻnglik bir toʻlqin uzunligidan koʻproq siljigan boʻlishi mumkin, shuning uchun notoʻgʻri doʻnglikni kuzatayotgan boʻlishingiz mumkin', 'Arqon toʻlqinlarini suratga olib boʻlmaydi', 'Suratga olinganda toʻlqin uzunligi oʻzgaradi', 'Bu usulda hech narsa notoʻgʻri boʻla olmaydi'], e: 'Agar doʻnglik kadrlar orasida toʻlqin uzunligidan koʻproq siljisa, keyingi doʻnglik birinchisi turgan joyga yaqin tushadi — aliasing deb ataladigan tuzoq. Suratlarni yaqinroq vaqtlarda oling.', h: 'Oʻsha joyda boshqa doʻnglik boʻlishi mumkinmi?' },
  },
  // 22
  {
    t: 'num', a: 0.04, u: 's', d: 2,
    en: { p: 'A sound wave has frequency 25 Hz. On a displacement–time graph for one air molecule, how far apart are neighbouring peaks?', s: ['T = 1 / f', '= 1 / 25', '= 0.04 s'], e: 'The peaks on a time graph are one period apart.', h: 'T = 1 / f.' },
    uz: { p: 'Tovush toʻlqinining chastotasi 25 Hz. Bitta havo molekulasi uchun siljish–vaqt grafigida qoʻshni choʻqqilar orasidagi masofa qancha?', s: ['T = 1 / f', '= 1 / 25', '= 0.04 s'], e: 'Vaqt grafigidagi choʻqqilar orasi bitta davr.', h: 'T = 1 / f.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'Which graph would you use to find how far apart the waves are on a beach?', o: ['A displacement–distance graph (a snapshot)', 'A displacement–time graph for one point', 'A speed–time graph', 'A temperature graph'], e: 'The distance between wave crests is a length — read it from a snapshot of the whole wave.', h: 'How far apart is a length.' },
    uz: { p: 'Sohildagi toʻlqinlar orasi qanchaligini topish uchun qaysi grafikdan foydalanardingiz?', o: ['Siljish–masofa grafigi (surat)', 'Bitta nuqta uchun siljish–vaqt grafigi', 'Tezlik–vaqt grafigi', 'Harorat grafigi'], e: 'Toʻlqin doʻngliklari orasidagi masofa — uzunlik; uni butun toʻlqin suratidan oʻqing.', h: 'Qanchalik uzoq — bu uzunlik.' },
  },
  // 24
  {
    t: 'num', a: 180, u: '°', d: 2,
    en: { p: 'Two points on a wave are 1.5 m apart, and the wavelength is 3.0 m. What is the phase difference between them?', s: ['Phase difference = (Δx / λ) × 360°', '= (1.5 / 3.0) × 360°', '= 180°'], e: 'Half a wavelength apart means antiphase: when one is at a crest, the other is at a trough.', h: 'What fraction of a wavelength is 1.5 m?' },
    uz: { p: 'Toʻlqindagi ikki nuqta orasi 1.5 m, toʻlqin uzunligi esa 3.0 m. Ular orasidagi faza farqi qancha?', s: ['Faza farqi = (Δx / λ) × 360°', '= (1.5 / 3.0) × 360°', '= 180°'], e: 'Yarim toʻlqin uzunligi masofa qarama-qarshi fazani bildiradi: biri doʻnglikda boʻlganda, ikkinchisi chuqurlikda.', h: '1.5 m toʻlqin uzunligining qancha qismi?' },
  },
  // 25
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Two points a whole wavelength apart on a wave move exactly in step with each other.', e: 'True. A full wavelength is a 360° phase difference, which is the same as being in phase.', h: '360° = in phase.' },
    uz: { p: 'Toʻlqinda bir-biridan toʻliq toʻlqin uzunligi masofadagi ikki nuqta aynan hamohang harakatlanadi.', e: 'Toʻgʻri. Toʻliq toʻlqin uzunligi 360° faza farqi, bu bir xil fazada boʻlish bilan bir xil.', h: '360° = bir xil fazada.' },
  },
  // 26
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A displacement–time graph of a point on a wave shows the peaks getting smaller and smaller. What is happening?', o: ['The wave is losing energy (being damped) as it passes', 'The wavelength is increasing', 'The wave is speeding up', 'The frequency is increasing'], e: 'A falling amplitude means less energy at that point — the wave is being absorbed or spreading out.', h: 'What does a smaller amplitude mean for energy?' },
    uz: { p: 'Toʻlqindagi nuqtaning siljish–vaqt grafigida choʻqqilar tobora kichrayib boradi. Nima sodir boʻlmoqda?', o: ['Toʻlqin oʻtayotib energiya yoʻqotmoqda (soʻnmoqda)', 'Toʻlqin uzunligi ortmoqda', 'Toʻlqin tezlashmoqda', 'Chastota ortmoqda'], e: 'Kamayib borayotgan amplituda oʻsha nuqtada kamroq energiyani bildiradi — toʻlqin yutilmoqda yoki tarqalmoqda.', h: 'Kichikroq amplituda energiya uchun nimani bildiradi?' },
  },
]);

export const wWaveGraphs: Lesson = {
  id: 'w-wave-graphs',
  title: 'Two Kinds of Wave Graph',
  tagline: 'A snapshot in space, or one point over time',
  level: 2,
  hook: 'Two graphs of the same ocean wave look almost identical — both are wiggly lines. Yet one tells you how far apart the waves are, and the other how often they arrive. How can you tell which is which?',
  teaser: 'Next time: what happens to water waves in shallow water.',
  concepts: [
    { heading: 'The snapshot: displacement–distance', body: 'A **displacement–distance** graph is a **photograph** of the whole wave at one instant. Read the **wavelength λ** (crest to crest along the x-axis, in metres) and the **amplitude A** (height from the centre line).' },
    { heading: 'One point over time: displacement–time', body: 'A **displacement–time** graph follows **one point** of the medium as the wave passes, like a seismograph. Read the **period T** (peak to peak along the x-axis, in seconds), the **frequency f = 1/T** and the amplitude.' },
    { heading: 'Putting them together', body: 'The wave moves one wavelength each period, so **v = λ / T = fλ**. You need one graph of each kind — or two snapshots a known time apart, from which **v = shift ÷ time**.' },
    { heading: 'Phase along a wave', body: 'Points a distance Δx apart oscillate with a phase difference of **(Δx / λ) × 360°**. Half a wavelength apart: antiphase (180°); a whole wavelength apart: in phase.' },
  ],
  formulas: [
    {
      name: 'Speed from the two graphs',
      expr: 'v = λ / T',
      vars: [
        { sym: 'v', meaning: 'wave speed', unit: 'm/s' },
        { sym: 'λ', meaning: 'wavelength, from the displacement–distance graph', unit: 'm' },
        { sym: 'T', meaning: 'period, from the displacement–time graph', unit: 's' },
      ],
      note: 'Equivalent to v = f λ. Phase difference between points Δx apart: (Δx / λ) × 360°.',
    },
  ],
  visual: { kind: 'wave', caption: 'Adjust amplitude and wavelength. The moving curve is a series of snapshots; watch the marked particle to see what a displacement–time graph would record.' },
  worked: {
    title: 'Reading both graphs',
    steps: ['Distance graph: crests at 0.20 m and 0.80 m, so λ = 0.60 m; peak height 2 cm, so A = 2 cm', 'Time graph: peaks every 0.20 s, so T = 0.20 s and f = 5.0 Hz', 'Speed: v = λ / T = 0.60 / 0.20 = 3.0 m/s', 'Points 0.30 m apart are half a wavelength apart: in antiphase'],
  },
  objectives: ['Distinguish displacement–distance and displacement–time graphs of a wave', 'Read wavelength, period, frequency and amplitude from the correct graph', 'Combine the graphs to find wave speed, and find phase differences along a wave'],
  realWorld: 'Oceanographers combine buoy records (displacement–time) with satellite images of the sea surface (snapshots) to work out the speed and direction of ocean swells.',
  questions: wgQs.questions,
  review: ['Displacement–distance: a snapshot; read λ and A.', 'Displacement–time: one point; read T, f and A.', 'v = λ / T = fλ.', 'Phase difference along a wave = (Δx / λ) × 360°.'],
};

export const wWaveGraphsUz: LessonPack = {
  c: [
    ['Surat: siljish–masofa', '**Siljish–masofa** grafigi — butun toʻlqinning bir lahzadagi **fotosurati**. **Toʻlqin uzunligi λ** ni (x oʻqi boʻylab doʻnglikdan doʻnglikkacha, metrlarda) va **amplituda A** ni (markaziy chiziqdan balandlik) oʻqing.'],
    ['Bitta nuqta vaqt davomida: siljish–vaqt', '**Siljish–vaqt** grafigi toʻlqin oʻtayotganda muhitning **bitta nuqtasini** kuzatadi, xuddi seysmograf kabi. **Davr T** ni (x oʻqi boʻylab choʻqqidan choʻqqigacha, soniyalarda), **chastota f = 1/T** ni va amplitudani oʻqing.'],
    ['Ularni birlashtirish', 'Toʻlqin har davrda bitta toʻlqin uzunligi masofaga siljiydi, shuning uchun **v = λ / T = fλ**. Sizga har turdan bitta grafik kerak — yoki maʼlum vaqt oraligʻida olingan ikki surat, ulardan **v = siljish ÷ vaqt**.'],
    ['Toʻlqin boʻylab faza', 'Bir-biridan Δx masofadagi nuqtalar **(Δx / λ) × 360°** faza farqi bilan tebranadi. Yarim toʻlqin uzunligi masofada: qarama-qarshi fazada (180°); toʻliq toʻlqin uzunligi masofada: bir xil fazada.'],
  ],
  f: [{ n: 'Ikki grafikdan tezlik', v: ['toʻlqin tezligi', 'toʻlqin uzunligi, siljish–masofa grafigidan', 'davr, siljish–vaqt grafigidan'], note: 'v = f λ ga teng. Δx masofadagi nuqtalar orasidagi faza farqi: (Δx / λ) × 360°.' }],
  cap: 'Amplituda va toʻlqin uzunligini sozlang. Harakatlanuvchi egri chiziq — suratlar ketma-ketligi; siljish–vaqt grafigi nimani yozishini koʻrish uchun belgilangan zarrani kuzating.',
  w: { t: 'Ikkala grafikni oʻqish', s: ['Masofa grafigi: doʻngliklar 0.20 m va 0.80 m da, demak λ = 0.60 m; choʻqqi balandligi 2 sm, demak A = 2 sm', 'Vaqt grafigi: choʻqqilar har 0.20 s da, demak T = 0.20 s va f = 5.0 Hz', 'Tezlik: v = λ / T = 0.60 / 0.20 = 3.0 m/s', 'Bir-biridan 0.30 m dagi nuqtalar orasi yarim toʻlqin uzunligi: qarama-qarshi fazada'] },
  obj: ['Toʻlqinning siljish–masofa va siljish–vaqt grafiklarini farqlash', 'Toʻlqin uzunligi, davr, chastota va amplitudani toʻgʻri grafikdan oʻqish', 'Toʻlqin tezligini topish uchun grafiklarni birlashtirish va toʻlqin boʻylab faza farqlarini topish'],
  rw: 'Okeanograflar okean toʻlqinlarining tezligi va yoʻnalishini aniqlash uchun buy yozuvlarini (siljish–vaqt) dengiz sirtining sunʼiy yoʻldosh tasvirlari (suratlar) bilan birlashtiradi.',
  r: ['Siljish–masofa: surat; λ va A ni oʻqing.', 'Siljish–vaqt: bitta nuqta; T, f va A ni oʻqing.', 'v = λ / T = fλ.', 'Toʻlqin boʻylab faza farqi = (Δx / λ) × 360°.'],
  hk: 'Bir xil okean toʻlqinining ikki grafigi deyarli bir xil koʻrinadi — ikkalasi ham toʻlqinsimon chiziq. Lekin biri toʻlqinlar orasi qanchaligini, ikkinchisi esa ular qanchalik tez-tez kelishini aytadi. Qaysi biri qaysi ekanini qanday bilasiz?',
  tz: 'Keyingi safar: sayoz suvda suv toʻlqinlariga nima boʻladi.',
  q: wgQs.uz,
};

// ─────────────────────────────── Water Waves ───────────────────────────────

const waterQs = bank('w-water-waves', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is a ripple tank used for?', o: ['Showing how water waves reflect, refract, diffract and interfere', 'Storing water for experiments', 'Measuring the temperature of water', 'Making ice'], e: 'A shallow tank of water lit from above projects the wave pattern onto a screen, so wave behaviour can be seen and measured.', h: 'A tank for watching waves.' },
    uz: { p: 'Toʻlqin vannasi nima uchun ishlatiladi?', o: ['Suv toʻlqinlari qanday qaytishi, sinishi, difraksiyalanishi va interferensiyalanishini koʻrsatish uchun', 'Tajribalar uchun suv saqlash uchun', 'Suv haroratini oʻlchash uchun', 'Muz tayyorlash uchun'], e: 'Yuqoridan yoritilgan sayoz suv vannasi toʻlqin naqshini ekranga tushiradi, shunda toʻlqin xatti-harakatini koʻrish va oʻlchash mumkin.', h: 'Toʻlqinlarni kuzatish uchun vanna.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Water waves travel more slowly in shallow water than in deep water.', e: 'True. For waves much longer than the depth, the speed depends on the depth: the shallower the water, the slower the wave.', h: 'Think of waves approaching a beach.' },
    uz: { p: 'Suv toʻlqinlari sayoz suvda chuqur suvdagidan sekinroq tarqaladi.', e: 'Toʻgʻri. Chuqurlikdan ancha uzun toʻlqinlar uchun tezlik chuqurlikka bogʻliq: suv qanchalik sayoz boʻlsa, toʻlqin shunchalik sekin.', h: 'Sohilga yaqinlashayotgan toʻlqinlarni oʻylang.' },
  },
  // 3
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A water wave passes from deep water into shallow water. What stays the same?', o: ['The frequency', 'The speed', 'The wavelength', 'The direction (always)'], e: 'The frequency is set by the source, so it cannot change at the boundary. With a lower speed, the wavelength must shorten: λ = v / f.', h: 'What does the source decide?' },
    uz: { p: 'Suv toʻlqini chuqur suvdan sayoz suvga oʻtadi. Nima oʻzgarmaydi?', o: ['Chastota', 'Tezlik', 'Toʻlqin uzunligi', 'Yoʻnalish (doim)'], e: 'Chastotani manba belgilaydi, shuning uchun u chegarada oʻzgara olmaydi. Tezlik kamroq boʻlganda toʻlqin uzunligi qisqarishi kerak: λ = v / f.', h: 'Manba nimani belgilaydi?' },
  },
  // 4
  {
    t: 'num', a: 3, u: 'cm', d: 2,
    en: { p: 'In a ripple tank, waves of frequency 10 Hz travel at 0.30 m/s in the deep region. What is their wavelength in centimetres?', s: ['λ = v / f', '= 0.30 / 10 = 0.030 m', '= 3 cm'], e: 'Typical ripple-tank wavelengths are a few centimetres — easy to measure on the screen.', h: 'λ = v / f, then convert to cm.' },
    uz: { p: 'Toʻlqin vannasida chastotasi 10 Hz boʻlgan toʻlqinlar chuqur sohada 0.30 m/s tezlikda tarqaladi. Ularning toʻlqin uzunligi santimetrlarda qancha?', s: ['λ = v / f', '= 0.30 / 10 = 0.030 m', '= 3 sm'], e: 'Toʻlqin vannasidagi odatiy toʻlqin uzunliklari bir necha santimetr — ekranda oson oʻlchanadi.', h: 'λ = v / f, soʻng sm ga aylantiring.' },
  },
  // 5
  {
    t: 'num', a: 2, u: 'cm', d: 2,
    en: { p: 'The same 10 Hz waves enter a shallow region where they slow to 0.20 m/s. What is their new wavelength in centimetres?', s: ['λ = v / f', '= 0.20 / 10 = 0.020 m', '= 2 cm'], e: 'Slower waves at the same frequency are packed closer together: the wavelength falls in proportion to the speed.', h: 'Same frequency, lower speed.' },
    uz: { p: 'Oʻsha 10 Hz toʻlqinlar sayoz sohaga kirib, 0.20 m/s gacha sekinlashadi. Ularning yangi toʻlqin uzunligi santimetrlarda qancha?', s: ['λ = v / f', '= 0.20 / 10 = 0.020 m', '= 2 sm'], e: 'Bir xil chastotada sekinroq toʻlqinlar bir-biriga yaqinroq joylashadi: toʻlqin uzunligi tezlikka proporsional kamayadi.', h: 'Bir xil chastota, kamroq tezlik.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Water waves cross a straight boundary between deep and shallow water at an angle. What happens to their direction?', o: ['They bend towards the normal as they slow down (refraction)', 'They carry on in a straight line', 'They bend away from the normal', 'They stop'], e: 'The part of each wavefront that reaches shallow water first slows first, swinging the wavefront round — refraction, just as for light.', h: 'One end of each wavefront slows first.' },
    uz: { p: 'Suv toʻlqinlari chuqur va sayoz suv orasidagi toʻgʻri chegarani burchak ostida kesib oʻtadi. Ularning yoʻnalishiga nima boʻladi?', o: ['Sekinlashganda ular normalga qarab egiladi (sinish)', 'Ular toʻgʻri chiziq boʻylab davom etadi', 'Ular normaldan uzoqlashib egiladi', 'Ular toʻxtaydi'], e: 'Har bir toʻlqin frontining sayoz suvga birinchi yetgan qismi birinchi sekinlashadi va frontni buradi — sinish, xuddi yorugʻlik kabi.', h: 'Har bir toʻlqin frontining bir uchi birinchi sekinlashadi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do waves at a beach usually arrive almost parallel to the shoreline, whatever direction they came from?', o: ['As the water gets shallower, the waves slow and refract round to face the shore', 'The wind always blows straight at the beach', 'The waves reflect off the sand', 'Beaches are always straight'], e: 'The part of a wave nearest the shore is in shallower water and slows down, swinging the wave round until it is nearly parallel to the beach.', h: 'Refraction in gradually shallower water.' },
    uz: { p: 'Nima uchun sohildagi toʻlqinlar qayerdan kelganidan qatʼi nazar, odatda qirgʻoq chizigʻiga deyarli parallel holda keladi?', o: ['Suv sayozlashgan sari toʻlqinlar sekinlashib, sinib, qirgʻoqqa yuzlanadi', 'Shamol doim toʻgʻri sohilga esadi', 'Toʻlqinlar qumdan qaytadi', 'Sohillar doim toʻgʻri'], e: 'Toʻlqinning qirgʻoqqa eng yaqin qismi sayozroq suvda boʻlib sekinlashadi va toʻlqinni sohilga deyarli parallel boʻlguncha buradi.', h: 'Asta-sekin sayozlashayotgan suvda sinish.' },
  },
  // 8
  {
    t: 'num', a: 198, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'A tsunami’s speed in the open ocean is roughly v = √(g d). How fast does it travel where the ocean is 4000 m deep? (g = 9.8 N/kg)', s: ['v = √(g d)', '= √(9.8 × 4000) = √39 200', '≈ 198 m/s'], e: 'About 700 km/h — as fast as a jet plane. Near the coast it slows down and its height grows dramatically.', h: 'Multiply g by the depth, then take the square root.' },
    uz: { p: 'Ochiq okeanda tsunami tezligi taxminan v = √(g d). Okean chuqurligi 4000 m boʻlgan joyda u qanchalik tez tarqaladi? (g = 9.8 N/kg)', s: ['v = √(g d)', '= √(9.8 × 4000) = √39 200', '≈ 198 m/s'], e: 'Taxminan 700 km/soat — reaktiv samolyotdek tez. Qirgʻoq yaqinida u sekinlashadi va balandligi keskin ortadi.', h: 'g ni chuqurlikka koʻpaytirib, kvadrat ildiz oling.' },
  },
  // 9
  {
    t: 'num', a: 9.9, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'The same tsunami reaches water 10 m deep near the coast. Using v = √(g d), how fast is it moving now? (g = 9.8 N/kg)', s: ['v = √(g d)', '= √(9.8 × 10) = √98', '≈ 9.9 m/s'], e: 'It has slowed by a factor of 20. The water piles up behind the slowing front, so the wave grows enormously in height.', h: 'Same formula, smaller depth.' },
    uz: { p: 'Oʻsha tsunami qirgʻoq yaqinida chuqurligi 10 m boʻlgan suvga yetadi. v = √(g d) dan foydalanib, u endi qanchalik tez harakatlanadi? (g = 9.8 N/kg)', s: ['v = √(g d)', '= √(9.8 × 10) = √98', '≈ 9.9 m/s'], e: 'U 20 baravar sekinlashgan. Suv sekinlashayotgan front ortida toʻplanadi, shuning uchun toʻlqin balandligi ulkan darajada ortadi.', h: 'Bir xil formula, kichikroq chuqurlik.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each ripple-tank set-up with the wave behaviour it shows.', pairs: [['A straight barrier in the water', 'reflection'], ['A glass plate making a shallow region', 'refraction'], ['A narrow gap in a barrier', 'diffraction'], ['Two dippers vibrating together', 'interference']], e: 'The ripple tank can demonstrate every key wave property with simple obstacles.', h: 'What does each obstacle do to the waves?' },
    uz: { p: 'Toʻlqin vannasidagi har bir tuzilishni u koʻrsatadigan toʻlqin xatti-harakati bilan moslang.', pairs: [['Suvdagi toʻgʻri toʻsiq', 'qaytish'], ['Sayoz soha hosil qiluvchi shisha plastinka', 'sinish'], ['Toʻsiqdagi tor tirqish', 'difraksiya'], ['Birga tebranayotgan ikki tebratgich', 'interferensiya']], e: 'Toʻlqin vannasi oddiy toʻsiqlar bilan har bir asosiy toʻlqin xossasini namoyish eta oladi.', h: 'Har bir toʻsiq toʻlqinlarga nima qiladi?' },
  },
  // 11
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is a stroboscope often used with a ripple tank?', o: ['Flashing at the wave frequency makes the moving waves appear frozen, so they can be measured', 'It heats the water', 'It makes the waves bigger', 'It changes the wave speed'], e: 'If the light flashes once per wave period, each flash catches the waves in the same place, so the pattern seems to stand still.', h: 'Flashing in time with the waves.' },
    uz: { p: 'Nima uchun toʻlqin vannasi bilan koʻpincha stroboskop ishlatiladi?', o: ['Toʻlqin chastotasida chaqnash harakatlanayotgan toʻlqinlarni muzlagandek koʻrsatadi, shunda ularni oʻlchash mumkin', 'U suvni isitadi', 'U toʻlqinlarni kattalashtiradi', 'U toʻlqin tezligini oʻzgartiradi'], e: 'Agar yorugʻlik har bir toʻlqin davrida bir marta chaqnasa, har bir chaqnash toʻlqinlarni bir xil joyda ushlaydi, shuning uchun naqsh toʻxtab turgandek tuyuladi.', h: 'Toʻlqinlar bilan hamohang chaqnash.' },
  },
  // 12
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes 8.0 Hz ripples crossing from deep water (λ = 4.0 cm) into shallow water. Which line is wrong?', lines: ['In deep water, v = 8.0 × 0.040 = 0.32 m/s', 'In shallow water the waves slow down', 'In shallow water the frequency falls, so the wavelength stays 4.0 cm', 'If they slow to 0.24 m/s, the new wavelength is 3.0 cm'], e: 'The frequency cannot change — it is set by the dipper. The wavelength shortens instead: λ = 0.24 / 8.0 = 3.0 cm.', h: 'What is fixed by the source?' },
    uz: { p: 'Oʻquvchi chuqur suvdan (λ = 4.0 sm) sayoz suvga oʻtayotgan 8.0 Hz toʻlqinchalarni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Chuqur suvda v = 8.0 × 0.040 = 0.32 m/s', 'Sayoz suvda toʻlqinlar sekinlashadi', 'Sayoz suvda chastota kamayadi, shuning uchun toʻlqin uzunligi 4.0 sm boʻlib qoladi', 'Agar ular 0.24 m/s gacha sekinlashsa, yangi toʻlqin uzunligi 3.0 sm'], e: 'Chastota oʻzgara olmaydi — uni tebratgich belgilaydi. Buning oʻrniga toʻlqin uzunligi qisqaradi: λ = 0.24 / 8.0 = 3.0 sm.', h: 'Manba nimani belgilaydi?' },
  },
  // 13
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for measuring the speed of ripples with a ripple tank in order.', items: ['Set the dipper vibrating at a known frequency', 'Adjust the stroboscope until the waves appear frozen', 'Measure the length covered by 10 wavelengths on the screen', 'Divide by 10 (and correct for the screen magnification)', 'Calculate v = fλ'], e: 'Measuring across many wavelengths and dividing reduces the measurement error; the projection magnifies the waves, so a scale factor is needed.', h: 'Frequency, freeze, measure, divide, calculate.' },
    uz: { p: 'Toʻlqin vannasi bilan toʻlqinchalar tezligini oʻlchash bosqichlarini tartiblang.', items: ['Tebratgichni maʼlum chastotada tebrantirish', 'Toʻlqinlar muzlagandek koʻringuncha stroboskopni sozlash', 'Ekranda 10 ta toʻlqin uzunligi egallagan uzunlikni oʻlchash', '10 ga boʻlish (va ekran kattalashtirishini tuzatish)', 'v = fλ ni hisoblash'], e: 'Koʻp toʻlqin uzunliklari boʻylab oʻlchab, boʻlish oʻlchash xatosini kamaytiradi; proyeksiya toʻlqinlarni kattalashtiradi, shuning uchun masshtab koʻpaytuvchisi kerak.', h: 'Chastota, muzlatish, oʻlchash, boʻlish, hisoblash.' },
  },
  // 14
  {
    t: 'fill', a: 0.4, u: 'm/s', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Ripples with a frequency of 20 Hz and a wavelength of 2.0 cm travel at ___ m/s.', e: 'v = fλ = 20 × 0.020 = 0.4 m/s.', h: 'Convert cm to m first.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Chastotasi 20 Hz va toʻlqin uzunligi 2.0 sm boʻlgan toʻlqinchalar ___ m/s tezlikda tarqaladi.', e: 'v = fλ = 20 × 0.020 = 0.4 m/s.', h: 'Avval sm ni m ga aylantiring.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'When ripples reflect off a straight barrier, their wavelength changes.', e: 'False. Reflection does not change the medium, so the speed, frequency and wavelength all stay the same; only the direction changes.', h: 'Does the depth change at a reflecting barrier?' },
    uz: { p: 'Toʻlqinchalar toʻgʻri toʻsiqdan qaytganda ularning toʻlqin uzunligi oʻzgaradi.', e: 'Notoʻgʻri. Qaytish muhitni oʻzgartirmaydi, shuning uchun tezlik, chastota va toʻlqin uzunligi bir xil qoladi; faqat yoʻnalish oʻzgaradi.', h: 'Qaytaruvchi toʻsiqda chuqurlik oʻzgaradimi?' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Ripples pass through a gap in a barrier that is about the same width as their wavelength. What do you see?', o: ['The waves spread out widely beyond the gap (diffraction)', 'The waves stop completely', 'The waves carry on as a narrow beam', 'The waves speed up'], e: 'Diffraction is strongest when the gap is similar to the wavelength; a wide gap lets the waves through with little spreading.', h: 'Gap ≈ wavelength.' },
    uz: { p: 'Toʻlqinchalar toʻsiqdagi eni ularning toʻlqin uzunligiga teng tirqishdan oʻtadi. Nimani koʻrasiz?', o: ['Toʻlqinlar tirqishdan keyin keng tarqaladi (difraksiya)', 'Toʻlqinlar butunlay toʻxtaydi', 'Toʻlqinlar tor dasta sifatida davom etadi', 'Toʻlqinlar tezlashadi'], e: 'Difraksiya tirqish toʻlqin uzunligiga yaqin boʻlganda eng kuchli; keng tirqish toʻlqinlarni kam tarqalish bilan oʻtkazadi.', h: 'Tirqish ≈ toʻlqin uzunligi.' },
  },
  // 17
  {
    t: 'num', a: 2, u: '', d: 3,
    en: { p: 'Using v = √(g d), by what factor does the speed of a shallow-water wave change when the depth is quartered?', s: ['v ∝ √d', 'Factor = √(1/4) = 1/2', 'The speed halves (falls by a factor of 2)'], e: 'Speed depends on the square root of depth, so a quarter of the depth gives half the speed.', h: 'v ∝ √d.' },
    uz: { p: 'v = √(g d) dan foydalanib, chuqurlik toʻrt baravar kamaytirilganda sayoz suv toʻlqini tezligi qanday koʻpaytuvchiga oʻzgaradi?', s: ['v ∝ √d', 'Koʻpaytuvchi = √(1/4) = 1/2', 'Tezlik ikki baravar kamayadi (2 marta)'], e: 'Tezlik chuqurlikning kvadrat ildiziga bogʻliq, shuning uchun chorak chuqurlik yarim tezlik beradi.', h: 'v ∝ √d.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why does a tsunami that is barely noticeable in the open ocean become a towering wall of water at the coast?', o: ['It slows down in shallow water, so its energy is squeezed into a shorter, taller wave', 'It gains energy from the wind near the coast', 'The coast pushes the water up', 'Its frequency increases near the coast'], e: 'The wave keeps its energy but slows dramatically; the wavelength shortens and the water piles up, so the height grows.', h: 'Same energy, slower and shorter wave.' },
    uz: { p: 'Nima uchun ochiq okeanda deyarli sezilmaydigan tsunami qirgʻoqda ulkan suv devoriga aylanadi?', o: ['U sayoz suvda sekinlashadi, shuning uchun uning energiyasi qisqaroq, balandroq toʻlqinga siqiladi', 'U qirgʻoq yaqinida shamoldan energiya oladi', 'Qirgʻoq suvni yuqoriga itaradi', 'Qirgʻoq yaqinida uning chastotasi ortadi'], e: 'Toʻlqin energiyasini saqlaydi, lekin keskin sekinlashadi; toʻlqin uzunligi qisqaradi va suv toʻplanadi, shuning uchun balandlik ortadi.', h: 'Bir xil energiya, sekinroq va qisqaroq toʻlqin.' },
  },
  // 19
  {
    t: 'num', a: 0.25, u: 'm/s', d: 2,
    en: { p: 'Ripples travel 0.50 m across a ripple tank in 2.0 s. What is their speed?', s: ['v = d / t', '= 0.50 / 2.0', '= 0.25 m/s'], e: 'Timing a single wavefront across a known distance is the most direct speed measurement.', h: 'Distance ÷ time.' },
    uz: { p: 'Toʻlqinchalar toʻlqin vannasi boʻylab 0.50 m ni 2.0 s da bosib oʻtadi. Ularning tezligi qancha?', s: ['v = d / t', '= 0.50 / 2.0', '= 0.25 m/s'], e: 'Bitta toʻlqin frontini maʼlum masofa boʻylab vaqtlash tezlikni oʻlchashning eng bevosita usuli.', h: 'Masofa ÷ vaqt.' },
  },
  // 20
  {
    t: 'num', a: 2.5, u: 'cm', d: 2, practical: true, tol: 0.03,
    en: { p: 'Practical: on the ripple tank screen, 10 wavelengths measure 50 cm. The projection magnifies the waves 2.0 times. What is the real wavelength in the water?', s: ['Wavelength on screen = 50 / 10 = 5.0 cm', 'Real wavelength = 5.0 / 2.0', '= 2.5 cm'], e: 'Always correct for the magnification of the projected image. Measuring 10 wavelengths rather than one reduces the error.', h: 'Divide by 10, then by the magnification.' },
    uz: { p: 'Amaliy: toʻlqin vannasi ekranida 10 ta toʻlqin uzunligi 50 sm keladi. Proyeksiya toʻlqinlarni 2.0 baravar kattalashtiradi. Suvdagi haqiqiy toʻlqin uzunligi qancha?', s: ['Ekrandagi toʻlqin uzunligi = 50 / 10 = 5.0 sm', 'Haqiqiy toʻlqin uzunligi = 5.0 / 2.0', '= 2.5 sm'], e: 'Proyeksiyalangan tasvir kattalashtirishini doim tuzating. Bitta emas, 10 ta toʻlqin uzunligini oʻlchash xatoni kamaytiradi.', h: '10 ga, soʻng kattalashtirishga boʻling.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: how can you find the magnification of the ripple tank projection?', o: ['Place a ruler of known length in the tank and measure its shadow on the screen', 'Count the ripples', 'Measure the water depth', 'Time the stroboscope flashes'], e: 'Comparing the shadow of a known length with the real length gives the scale factor to apply to every measurement on the screen.', h: 'Use something of known size.' },
    uz: { p: 'Amaliy: toʻlqin vannasi proyeksiyasining kattalashtirishini qanday topish mumkin?', o: ['Vannaga uzunligi maʼlum chizgʻich qoʻyib, uning ekrandagi soyasini oʻlchash', 'Toʻlqinchalarni sanash', 'Suv chuqurligini oʻlchash', 'Stroboskop chaqnashlarini vaqtlash'], e: 'Maʼlum uzunlik soyasini haqiqiy uzunlik bilan solishtirish ekrandagi har bir oʻlchashga qoʻllanadigan masshtab koʻpaytuvchisini beradi.', h: 'Oʻlchami maʼlum narsadan foydalaning.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Water waves on a pond carry energy outwards from where a stone was dropped.', e: 'True. The stone’s energy spreads outwards in the ripples, which is why they get smaller as they spread.', h: 'Where does the stone’s energy go?' },
    uz: { p: 'Hovuzdagi suv toʻlqinlari tosh tushgan joydan energiyani tashqariga olib ketadi.', e: 'Toʻgʻri. Tosh energiyasi toʻlqinchalarda tashqariga tarqaladi, shuning uchun ular tarqalgan sari kichrayadi.', h: 'Tosh energiyasi qayerga ketadi?' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'In a ripple tank, a plane wave meets a curved (concave) barrier. What happens to the reflected waves?', o: ['They become curved and converge towards a focus', 'They disappear', 'They become straight again', 'They speed up'], e: 'A concave reflector focuses waves, just as a concave mirror focuses light or a satellite dish focuses microwaves.', h: 'Think of a curved mirror.' },
    uz: { p: 'Toʻlqin vannasida yassi toʻlqin egri (botiq) toʻsiqqa duch keladi. Qaytgan toʻlqinlarga nima boʻladi?', o: ['Ular egri boʻlib, fokusga qarab yigʻiladi', 'Ular yoʻqoladi', 'Ular yana toʻgʻri boʻladi', 'Ular tezlashadi'], e: 'Botiq qaytargich toʻlqinlarni fokuslaydi, xuddi botiq koʻzgu yorugʻlikni yoki parabolik antenna mikrotoʻlqinlarni fokuslagani kabi.', h: 'Egri koʻzguni oʻylang.' },
  },
  // 24
  {
    t: 'num', a: 12.5, u: 'Hz', d: 2,
    en: { p: 'Ripples with a wavelength of 2.0 cm travel at 0.25 m/s. What is the frequency of the dipper?', s: ['f = v / λ', '= 0.25 / 0.020', '= 12.5 Hz'], e: 'The dipper must be vibrating 12.5 times a second.', h: 'f = v / λ.' },
    uz: { p: 'Toʻlqin uzunligi 2.0 sm boʻlgan toʻlqinchalar 0.25 m/s tezlikda tarqaladi. Tebratgich chastotasi qancha?', s: ['f = v / λ', '= 0.25 / 0.020', '= 12.5 Hz'], e: 'Tebratgich soniyasiga 12.5 marta tebranayotgan boʻlishi kerak.', h: 'f = v / λ.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a bright line on the ripple tank screen correspond to?', o: ['A wave crest, which focuses the light like a lens', 'A trough', 'A place with no water', 'The edge of the tank'], e: 'Crests act like converging lenses and make bright lines; troughs spread the light into darker bands.', h: 'Curved water acts like a lens.' },
    uz: { p: 'Toʻlqin vannasi ekranidagi yorqin chiziq nimaga mos keladi?', o: ['Yorugʻlikni linza kabi fokuslaydigan toʻlqin doʻngligiga', 'Chuqurlikka', 'Suv yoʻq joyga', 'Vanna chetiga'], e: 'Doʻngliklar yigʻuvchi linzalar kabi ishlaydi va yorqin chiziqlar hosil qiladi; chuqurliklar yorugʻlikni xiraroq yoʻllarga tarqatadi.', h: 'Egri suv linza kabi ishlaydi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The refraction of water waves at a change of depth is the same kind of process as the refraction of light at a change of material.', e: 'True. In both cases a change of speed at a boundary, with the frequency fixed, changes the wavelength and bends the waves.', h: 'Speed change at a boundary.' },
    uz: { p: 'Chuqurlik oʻzgarishida suv toʻlqinlarining sinishi material oʻzgarishida yorugʻlik sinishi bilan bir xil turdagi jarayon.', e: 'Toʻgʻri. Ikkala holatda ham chastota oʻzgarmagan holda chegarada tezlikning oʻzgarishi toʻlqin uzunligini oʻzgartiradi va toʻlqinlarni egadi.', h: 'Chegarada tezlik oʻzgarishi.' },
  },
]);

export const wWaterWaves: Lesson = {
  id: 'w-water-waves',
  title: 'Water Waves and the Ripple Tank',
  tagline: 'Shallow water slows waves down',
  level: 2,
  hook: 'Out at sea, a tsunami is less than a metre high and races along at the speed of a jet. At the coast it towers over buildings. What changes as it reaches shallow water?',
  teaser: 'Next time: the waves that shake the ground.',
  concepts: [
    { heading: 'The ripple tank', body: 'A **ripple tank** is a shallow tray of water lit from above, so the waves cast bright and dark lines on a screen. A **stroboscope** flashing at the wave frequency “freezes” them for measurement. Barriers, gaps and plates show reflection, diffraction, refraction and interference.' },
    { heading: 'Depth sets the speed', body: 'Water waves travel **more slowly in shallow water**. For long waves the speed is roughly **v = √(g d)**: a tsunami crosses a 4000 m deep ocean at about 200 m/s, but crawls at about 10 m/s in 10 m of water.' },
    { heading: 'Frequency fixed, wavelength changes', body: 'The **frequency is fixed by the source**, so when the waves slow down their **wavelength shortens**: λ = v / f. In the ripple tank, 10 Hz waves at 0.30 m/s (λ = 3 cm) become 2 cm long at 0.20 m/s.' },
    { heading: 'Refraction', body: 'Waves crossing a depth boundary at an angle **bend** as one end slows first — the same refraction that bends light. It is why ocean waves swing round to arrive parallel to a beach, and why tsunamis pile up near the coast.' },
  ],
  formulas: [
    {
      name: 'Speed of a shallow-water wave',
      expr: 'v = √(g d)',
      vars: [
        { sym: 'v', meaning: 'wave speed', unit: 'm/s' },
        { sym: 'g', meaning: 'gravitational field strength', unit: 'N/kg' },
        { sym: 'd', meaning: 'water depth', unit: 'm' },
      ],
      note: 'For waves much longer than the depth (such as tsunamis and ripple-tank waves). The wave equation v = fλ still holds.',
    },
  ],
  visual: { kind: 'wave', params: { media: 1 }, caption: 'Pick a medium. The frequency stays fixed; speed and wavelength change together — just as ripples do when the water gets shallower.' },
  worked: {
    title: 'A tsunami reaching the coast',
    steps: ['Open ocean, d = 4000 m: v = √(9.8 × 4000) ≈ 198 m/s', 'Near the coast, d = 10 m: v = √(9.8 × 10) ≈ 9.9 m/s', 'The frequency is unchanged, so the wavelength shrinks 20 times', 'The water piles up: the wave becomes much taller'],
  },
  objectives: ['Describe how a ripple tank and stroboscope are used to study waves', 'Explain why water waves slow down and shorten in shallow water', 'Use v = fλ and v = √(gd) and explain refraction of water waves'],
  realWorld: 'Tsunami warning systems use ocean-floor pressure sensors and the formula v = √(gd) to predict when a wave will reach each coastline.',
  questions: waterQs.questions,
  review: ['Ripple tanks show reflection, refraction, diffraction and interference.', 'Water waves slow down in shallow water: v ≈ √(gd) for long waves.', 'Frequency stays fixed; wavelength shortens as waves slow.', 'A speed change at an angle makes the waves refract.'],
};

export const wWaterWavesUz: LessonPack = {
  c: [
    ['Toʻlqin vannasi', '**Toʻlqin vannasi** — yuqoridan yoritilgan sayoz suv tagligi, shuning uchun toʻlqinlar ekranga yorugʻ va qorongʻi chiziqlar tushiradi. Toʻlqin chastotasida chaqnaydigan **stroboskop** ularni oʻlchash uchun “muzlatadi”. Toʻsiqlar, tirqishlar va plastinkalar qaytish, difraksiya, sinish va interferensiyani koʻrsatadi.'],
    ['Chuqurlik tezlikni belgilaydi', 'Suv toʻlqinlari **sayoz suvda sekinroq** tarqaladi. Uzun toʻlqinlar uchun tezlik taxminan **v = √(g d)**: tsunami 4000 m chuqurlikdagi okeanni taxminan 200 m/s da kesib oʻtadi, lekin 10 m suvda taxminan 10 m/s da sudraladi.'],
    ['Chastota oʻzgarmas, toʻlqin uzunligi oʻzgaradi', '**Chastotani manba belgilaydi**, shuning uchun toʻlqinlar sekinlashganda ularning **toʻlqin uzunligi qisqaradi**: λ = v / f. Toʻlqin vannasida 0.30 m/s dagi 10 Hz toʻlqinlar (λ = 3 sm) 0.20 m/s da 2 sm uzunlikka keladi.'],
    ['Sinish', 'Chuqurlik chegarasini burchak ostida kesib oʻtayotgan toʻlqinlar bir uchi birinchi sekinlashgani uchun **egiladi** — yorugʻlikni egadigan xuddi oʻsha sinish. Shuning uchun okean toʻlqinlari burilib, sohilga parallel keladi va tsunamilar qirgʻoq yaqinida toʻplanadi.'],
  ],
  f: [{ n: 'Sayoz suv toʻlqini tezligi', v: ['toʻlqin tezligi', 'gravitatsion maydon kuchlanganligi', 'suv chuqurligi'], note: 'Chuqurlikdan ancha uzun toʻlqinlar uchun (tsunamilar va toʻlqin vannasi toʻlqinlari kabi). v = fλ toʻlqin tenglamasi ham bajariladi.' }],
  cap: 'Muhitni tanlang. Chastota oʻzgarmaydi; tezlik va toʻlqin uzunligi birga oʻzgaradi — xuddi suv sayozlashganda toʻlqinchalar kabi.',
  w: { t: 'Qirgʻoqqa yetib kelayotgan tsunami', s: ['Ochiq okean, d = 4000 m: v = √(9.8 × 4000) ≈ 198 m/s', 'Qirgʻoq yaqinida, d = 10 m: v = √(9.8 × 10) ≈ 9.9 m/s', 'Chastota oʻzgarmaydi, shuning uchun toʻlqin uzunligi 20 baravar qisqaradi', 'Suv toʻplanadi: toʻlqin ancha balandlashadi'] },
  obj: ['Toʻlqinlarni oʻrganishda toʻlqin vannasi va stroboskopdan qanday foydalanilishini tavsiflash', 'Nima uchun suv toʻlqinlari sayoz suvda sekinlashib, qisqarishini tushuntirish', 'v = fλ va v = √(gd) dan foydalanish va suv toʻlqinlarining sinishini tushuntirish'],
  rw: 'Tsunami ogohlantirish tizimlari toʻlqin har bir qirgʻoqqa qachon yetishini bashorat qilish uchun okean tubidagi bosim sensorlari va v = √(gd) formulasidan foydalanadi.',
  r: ['Toʻlqin vannalari qaytish, sinish, difraksiya va interferensiyani koʻrsatadi.', 'Suv toʻlqinlari sayoz suvda sekinlashadi: uzun toʻlqinlar uchun v ≈ √(gd).', 'Chastota oʻzgarmaydi; toʻlqinlar sekinlashganda toʻlqin uzunligi qisqaradi.', 'Burchak ostidagi tezlik oʻzgarishi toʻlqinlarni sindiradi.'],
  hk: 'Dengizda tsunami bir metrdan pastroq va reaktiv samolyotdek tez yeladi. Qirgʻoqda u binolardan baland koʻtariladi. Sayoz suvga yetganda nima oʻzgaradi?',
  tz: 'Keyingi safar: yerni silkitadigan toʻlqinlar.',
  q: waterQs.uz,
};

// ─────────────────────────────── Seismic Waves ───────────────────────────────

const seisQs = bank('w-seismic', [
  // 1
  {
    t: 'match', d: 1,
    en: { p: 'Match each seismic wave with its description.', pairs: [['P-wave', 'longitudinal, fastest, travels through solids and liquids'], ['S-wave', 'transverse, slower, travels only through solids'], ['Surface wave', 'travels along the ground surface, slowest, most damaging'], ['Seismometer', 'instrument that records the ground’s motion']], e: 'P for “primary” (arrives first), S for “secondary” (arrives second).', h: 'P arrives first, S second.' },
    uz: { p: 'Har bir seysmik toʻlqinni uning tavsifi bilan moslang.', pairs: [['P-toʻlqin', 'boʻylama, eng tez, qattiq jismlar va suyuqliklardan oʻtadi'], ['S-toʻlqin', 'koʻndalang, sekinroq, faqat qattiq jismlardan oʻtadi'], ['Sirt toʻlqini', 'yer sirti boʻylab tarqaladi, eng sekin, eng vayronkor'], ['Seysmometr', 'yer harakatini yozib oluvchi asbob']], e: 'P — “birlamchi” (birinchi keladi), S — “ikkilamchi” (ikkinchi keladi).', h: 'P birinchi, S ikkinchi keladi.' },
  },
  // 2
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'P-waves arrive at a seismometer before S-waves from the same earthquake.', e: 'True. P-waves travel faster (around 6 km/s in the crust) than S-waves (around 3.5 km/s), so they always arrive first.', h: 'P for primary.' },
    uz: { p: 'Bir xil zilziladan P-toʻlqinlar seysmometrga S-toʻlqinlardan oldin yetib keladi.', e: 'Toʻgʻri. P-toʻlqinlar (poʻstloqda taxminan 6 km/s) S-toʻlqinlardan (taxminan 3.5 km/s) tezroq tarqaladi, shuning uchun ular doim birinchi keladi.', h: 'P — birlamchi.' },
  },
  // 3
  {
    t: 'num', a: 50, u: 's', d: 2,
    en: { p: 'P-waves travel at 6.0 km/s. How long do they take to reach a seismometer 300 km from an earthquake?', s: ['t = d / v', '= 300 / 6.0', '= 50 s'], e: 'Using km and km/s together gives the time in seconds directly.', h: 't = d / v.' },
    uz: { p: 'P-toʻlqinlar 6.0 km/s tezlikda tarqaladi. Ular zilziladan 300 km uzoqlikdagi seysmometrga qancha vaqtda yetadi?', s: ['t = d / v', '= 300 / 6.0', '= 50 s'], e: 'km va km/s ni birga ishlatish vaqtni bevosita soniyalarda beradi.', h: 't = d / v.' },
  },
  // 4
  {
    t: 'num', a: 85.7, u: 's', d: 2, tol: 0.02,
    en: { p: 'S-waves travel at 3.5 km/s. How long do they take to reach the same seismometer, 300 km away?', s: ['t = d / v', '= 300 / 3.5', '≈ 85.7 s'], e: 'The S-waves arrive about 36 s after the P-waves — a gap that grows with distance.', h: 't = d / v.' },
    uz: { p: 'S-toʻlqinlar 3.5 km/s tezlikda tarqaladi. Ular oʻsha 300 km uzoqlikdagi seysmometrga qancha vaqtda yetadi?', s: ['t = d / v', '= 300 / 3.5', '≈ 85.7 s'], e: 'S-toʻlqinlar P-toʻlqinlardan taxminan 36 s keyin keladi — bu farq masofa bilan ortadi.', h: 't = d / v.' },
  },
  // 5
  {
    t: 'num', a: 252, u: 'km', d: 3, tol: 0.02,
    en: { p: 'At a seismometer, the S-waves arrive 30 s after the P-waves. With v_P = 6.0 km/s and v_S = 3.5 km/s, how far away was the earthquake?', s: ['Δt = d / v_S − d / v_P = d × (1/3.5 − 1/6.0) = d × 0.119', 'd = 30 / 0.119', 'd ≈ 252 km'], e: 'The S–P gap tells the distance, but not the direction. Three stations are needed to pin down the location.', h: 'Write the time gap in terms of d.' },
    uz: { p: 'Seysmometrda S-toʻlqinlar P-toʻlqinlardan 30 s keyin keladi. v_P = 6.0 km/s va v_S = 3.5 km/s boʻlsa, zilzila qanchalik uzoqda boʻlgan?', s: ['Δt = d / v_S − d / v_P = d × (1/3.5 − 1/6.0) = d × 0.119', 'd = 30 / 0.119', 'd ≈ 252 km'], e: 'S–P farqi masofani aytadi, lekin yoʻnalishni emas. Joyni aniqlash uchun uchta stansiya kerak.', h: 'Vaqt farqini d orqali yozing.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do seismologists need readings from at least three stations to locate an earthquake?', o: ['Each station gives only a distance; three circles of those radii cross at one point', 'One station is enough', 'Two stations give the depth', 'Three stations make the waves faster'], e: 'Each S–P gap gives a circle of possible locations around a station. Two circles cross at two points; a third picks the right one.', h: 'Each station draws a circle.' },
    uz: { p: 'Nima uchun seysmologlarga zilzila joyini aniqlash uchun kamida uchta stansiya koʻrsatkichi kerak?', o: ['Har bir stansiya faqat masofani beradi; shu radiuslardagi uchta aylana bitta nuqtada kesishadi', 'Bitta stansiya yetarli', 'Ikki stansiya chuqurlikni beradi', 'Uchta stansiya toʻlqinlarni tezlashtiradi'], e: 'Har bir S–P farqi stansiya atrofida mumkin boʻlgan joylar aylanasini beradi. Ikki aylana ikki nuqtada kesishadi; uchinchisi toʻgʻrisini tanlaydi.', h: 'Har bir stansiya aylana chizadi.' },
  },
  // 7
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'S-waves are not detected on the opposite side of the Earth from an earthquake. What does this tell us?', o: ['Part of the Earth’s core is liquid, because S-waves cannot travel through liquids', 'The core is empty', 'S-waves are absorbed by the ocean', 'The Earth is flat'], e: 'Transverse waves need a rigid medium. The large S-wave shadow zone revealed the liquid outer core.', h: 'What cannot carry transverse waves?' },
    uz: { p: 'S-toʻlqinlar Yerning zilzilaga qarama-qarshi tomonida qayd etilmaydi. Bu bizga nimani aytadi?', o: ['Yer yadrosining bir qismi suyuq, chunki S-toʻlqinlar suyuqliklardan oʻta olmaydi', 'Yadro boʻsh', 'S-toʻlqinlar okeanda yutiladi', 'Yer yassi'], e: 'Koʻndalang toʻlqinlarga qattiq muhit kerak. Katta S-toʻlqin soya zonasi suyuq tashqi yadroni ochib berdi.', h: 'Nima koʻndalang toʻlqinlarni tashiy olmaydi?' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'P-waves can travel through both solids and liquids.', e: 'True. As longitudinal (compression) waves, they can pass through any material that can be squeezed — including the liquid outer core.', h: 'Can a liquid be compressed?' },
    uz: { p: 'P-toʻlqinlar qattiq jismlardan ham, suyuqliklardan ham oʻta oladi.', e: 'Toʻgʻri. Boʻylama (siqilish) toʻlqinlar sifatida ular siqila oladigan har qanday materialdan — jumladan suyuq tashqi yadrodan ham oʻta oladi.', h: 'Suyuqlikni siqish mumkinmi?' },
  },
  // 9
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'P-waves passing through the core are bent and leave a ring-shaped region where few arrive. What causes the bending?', o: ['Refraction, as their speed changes at the boundaries between layers', 'Reflection off the surface', 'The waves stopping in the core', 'The Earth’s rotation'], e: 'Wave speed changes with the material, so P-waves refract at the core boundary, creating a P-wave shadow zone.', h: 'Speed change at a boundary.' },
    uz: { p: 'Yadrodan oʻtayotgan P-toʻlqinlar egiladi va kam yetib keladigan halqasimon soha qoldiradi. Egilishga nima sabab boʻladi?', o: ['Qatlamlar orasidagi chegaralarda tezligi oʻzgargani uchun sinish', 'Sirtdan qaytish', 'Toʻlqinlarning yadroda toʻxtashi', 'Yerning aylanishi'], e: 'Toʻlqin tezligi material bilan oʻzgaradi, shuning uchun P-toʻlqinlar yadro chegarasida sinadi va P-toʻlqin soya zonasini hosil qiladi.', h: 'Chegarada tezlik oʻzgarishi.' },
  },
  // 10
  {
    t: 'order', d: 2,
    en: { p: 'Put the arrivals at a distant seismometer in order.', items: ['P-waves arrive', 'S-waves arrive', 'Surface waves arrive with the largest shaking'], e: 'Fastest first: P, then S, then the slow but powerful surface waves.', h: 'Fastest first.' },
    uz: { p: 'Uzoqdagi seysmometrga yetib kelish tartibini joylashtiring.', items: ['P-toʻlqinlar keladi', 'S-toʻlqinlar keladi', 'Eng kuchli silkinish bilan sirt toʻlqinlari keladi'], e: 'Eng tezi birinchi: P, soʻng S, soʻng sekin, lekin kuchli sirt toʻlqinlari.', h: 'Eng tezi birinchi.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student explains how we know the outer core is liquid. Which line is wrong?', lines: ['Seismometers around the world record waves from big earthquakes', 'There is a large region opposite each earthquake where no S-waves arrive', 'This is because S-waves are longitudinal and liquids absorb them', 'Transverse waves cannot travel through liquids, so the outer core must be liquid'], e: 'S-waves are TRANSVERSE. Liquids cannot carry transverse waves because they do not resist sideways shearing.', h: 'Are S-waves transverse or longitudinal?' },
    uz: { p: 'Oʻquvchi tashqi yadro suyuq ekanini qanday bilishimizni tushuntiradi. Qaysi qator notoʻgʻri?', lines: ['Butun dunyodagi seysmometrlar kuchli zilzilalardan kelgan toʻlqinlarni yozib oladi', 'Har bir zilzilaga qarama-qarshi tomonda S-toʻlqinlar kelmaydigan katta soha bor', 'Buning sababi — S-toʻlqinlar boʻylama va suyuqliklar ularni yutadi', 'Koʻndalang toʻlqinlar suyuqliklardan oʻta olmaydi, demak tashqi yadro suyuq boʻlishi kerak'], e: 'S-toʻlqinlar KOʻNDALANG. Suyuqliklar koʻndalang toʻlqinlarni tashiy olmaydi, chunki ular yon tomonga siljishga qarshilik koʻrsatmaydi.', h: 'S-toʻlqinlar koʻndalangmi yoki boʻylama?' },
  },
  // 12
  {
    t: 'fill', a: 100, u: 'km', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A P-wave travelling at 5.0 km/s covers ___ km in 20 s.', e: 'd = v t = 5.0 × 20 = 100 km.', h: 'd = v t.' },
    uz: { p: 'Gapni toʻldiring.', sen: '5.0 km/s tezlikda tarqalayotgan P-toʻlqin 20 s da ___ km yoʻl bosadi.', e: 'd = v t = 5.0 × 20 = 100 km.', h: 'd = v t.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why do surface waves usually cause the most damage in an earthquake?', o: ['They have the largest amplitudes and shake the ground for longest', 'They are the fastest', 'They travel through the core', 'They are longitudinal'], e: 'Surface waves are slow but carry large ground motions along the surface where buildings stand.', h: 'Where do buildings stand?' },
    uz: { p: 'Nima uchun zilzilada odatda sirt toʻlqinlari eng koʻp vayronagarchilik keltiradi?', o: ['Ularning amplitudasi eng katta va ular yerni eng uzoq silkitadi', 'Ular eng tez', 'Ular yadrodan oʻtadi', 'Ular boʻylama'], e: 'Sirt toʻlqinlari sekin, lekin binolar turgan sirt boʻylab katta yer harakatlarini olib boradi.', h: 'Binolar qayerda turadi?' },
  },
  // 14
  {
    t: 'num', a: 0.119, u: 's/km', d: 3, tol: 0.02,
    en: { p: 'For v_P = 6.0 km/s and v_S = 3.5 km/s, how much later do S-waves arrive than P-waves for every kilometre of distance?', s: ['Extra time per km = 1/v_S − 1/v_P', '= 1/3.5 − 1/6.0 = 0.286 − 0.167', '≈ 0.119 s/km'], e: 'So every 8.4 km or so adds about one second to the S–P gap — a handy rule of thumb.', h: 'Time per km for each wave, then subtract.' },
    uz: { p: 'v_P = 6.0 km/s va v_S = 3.5 km/s boʻlsa, har bir kilometr masofa uchun S-toʻlqinlar P-toʻlqinlardan qancha keyin keladi?', s: ['Har km ga qoʻshimcha vaqt = 1/v_S − 1/v_P', '= 1/3.5 − 1/6.0 = 0.286 − 0.167', '≈ 0.119 s/km'], e: 'Demak har taxminan 8.4 km S–P farqiga taxminan bir soniya qoʻshadi — qulay amaliy qoida.', h: 'Har bir toʻlqin uchun km ga vaqt, soʻng ayiring.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'Seismic waves travel at the same speed through every layer of the Earth.', e: 'False. Their speed depends on the material’s stiffness and density, which change with depth; that is why they refract and curve as they travel.', h: 'Why do they bend?' },
    uz: { p: 'Seysmik toʻlqinlar Yerning har bir qatlamidan bir xil tezlikda oʻtadi.', e: 'Notoʻgʻri. Ularning tezligi materialning qattiqligi va zichligiga bogʻliq, ular chuqurlik bilan oʻzgaradi; shuning uchun ular tarqalayotib sinadi va egiladi.', h: 'Nima uchun ular egiladi?' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What kind of graph does a seismometer draw?', o: ['Ground displacement against time at the station', 'Distance against time for the earthquake', 'A map of the earthquake', 'A wave snapshot along the ground'], e: 'The seismometer stays put and records how its patch of ground moves as the waves pass.', h: 'One place, over time.' },
    uz: { p: 'Seysmometr qanday grafik chizadi?', o: ['Stansiyadagi yer siljishining vaqtga bogʻliqligini', 'Zilzila uchun masofaning vaqtga bogʻliqligini', 'Zilzila xaritasini', 'Yer boʻylab toʻlqin suratini'], e: 'Seysmometr joyida turadi va toʻlqinlar oʻtayotganda oʻz yer boʻlagi qanday harakatlanishini yozadi.', h: 'Bitta joy, vaqt davomida.' },
  },
  // 17
  {
    t: 'num', a: 30, u: 's', d: 2,
    en: { p: 'A seismometer records the P-wave at 10:00:12 and the S-wave at 10:00:42. What is the S–P time gap?', s: ['Δt = 10:00:42 − 10:00:12', '= 42 − 12', '= 30 s'], e: 'This gap is the key measurement for finding the distance to the earthquake.', h: 'Subtract the arrival times.' },
    uz: { p: 'Seysmometr P-toʻlqinni 10:00:12 da, S-toʻlqinni esa 10:00:42 da yozadi. S–P vaqt farqi qancha?', s: ['Δt = 10:00:42 − 10:00:12', '= 42 − 12', '= 30 s'], e: 'Bu farq zilzilagacha masofani topishdagi asosiy oʻlchash.', h: 'Kelish vaqtlarini ayiring.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'Why do early-warning systems in earthquake zones detect the P-wave and send an alert?', o: ['The P-wave arrives first and does little damage, giving seconds of warning before the damaging S- and surface waves', 'P-waves are the most damaging', 'P-waves only travel through air', 'S-waves arrive first'], e: 'Even 10–20 seconds of warning lets trains slow down, surgeons pause and people take cover.', h: 'Which arrives first, and which does the damage?' },
    uz: { p: 'Nima uchun zilzila hududlaridagi erta ogohlantirish tizimlari P-toʻlqinni aniqlab, ogohlantirish yuboradi?', o: ['P-toʻlqin birinchi keladi va kam zarar yetkazadi, bu vayronkor S- va sirt toʻlqinlaridan oldin bir necha soniyalik ogohlantirish beradi', 'P-toʻlqinlar eng vayronkor', 'P-toʻlqinlar faqat havoda tarqaladi', 'S-toʻlqinlar birinchi keladi'], e: 'Hatto 10–20 soniyalik ogohlantirish poyezdlarga sekinlashish, jarrohlarga toʻxtash va odamlarga panaga kirish imkonini beradi.', h: 'Qaysi biri birinchi keladi va qaysi biri zarar yetkazadi?' },
  },
  // 19
  {
    t: 'num', a: 504, u: 'km', d: 3, tol: 0.02,
    en: { p: 'A second station records an S–P gap of 60 s. With 0.119 s of gap per km, how far is it from the earthquake?', s: ['d = Δt / 0.119', '= 60 / 0.119', '≈ 504 km'], e: 'Twice the gap means twice the distance: the S–P gap grows steadily with distance.', h: 'Divide the gap by the gap per km.' },
    uz: { p: 'Ikkinchi stansiya 60 s S–P farqini qayd etadi. Har km ga 0.119 s farq boʻlsa, u zilziladan qanchalik uzoqda?', s: ['d = Δt / 0.119', '= 60 / 0.119', '≈ 504 km'], e: 'Ikki baravar farq — ikki baravar masofa: S–P farqi masofa bilan bir tekis ortadi.', h: 'Farqni har km ga farqqa boʻling.' },
  },
  // 20
  {
    t: 'num', a: 1.2, u: 'km/s', d: 2, practical: true, tol: 0.04,
    en: { p: 'Practical: in a school field, you hit a metal plate on the ground with a hammer and two geophones 60 m apart record the ground vibration. The second records it 0.050 s after the first. What is the speed of the ground wave in km/s?', s: ['v = d / t = 60 / 0.050 = 1200 m/s', 'Convert: 1200 m/s = 1.2 km/s', 'v = 1.2 km/s'], e: 'Loose soil carries waves much more slowly than solid rock. Geologists use this “seismic refraction” method to find what lies below the surface.', h: 'Distance between sensors ÷ time difference.' },
    uz: { p: 'Amaliy: maktab maydonida yerdagi metall plastinkaga bolgʻa bilan urasiz va bir-biridan 60 m uzoqlikdagi ikki geofon yer tebranishini yozib oladi. Ikkinchisi uni birinchisidan 0.050 s keyin yozadi. Yer toʻlqinining tezligi km/s da qancha?', s: ['v = d / t = 60 / 0.050 = 1200 m/s', 'Aylantiramiz: 1200 m/s = 1.2 km/s', 'v = 1.2 km/s'], e: 'Boʻsh tuproq toʻlqinlarni qattiq togʻ jinsidan ancha sekinroq oʻtkazadi. Geologlar sirt ostida nima borligini aniqlash uchun bu “seysmik sinish” usulidan foydalanadi.', h: 'Sensorlar orasidagi masofa ÷ vaqt farqi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: your geophone timing is only reliable to ±0.005 s. With a 0.050 s delay, what is the percentage uncertainty in your speed, and how could you reduce it?', o: ['About ±10%; place the geophones further apart so the delay is longer', 'About ±0.5%; nothing needs changing', 'About ±50%; the method cannot work', '0%; electronic timers are perfect'], e: '0.005 / 0.050 = 10%. Doubling the separation doubles the delay and halves the percentage uncertainty.', h: 'Uncertainty ÷ reading.' },
    uz: { p: 'Amaliy: geofon vaqtlashingiz faqat ±0.005 s aniqlikda ishonchli. 0.050 s kechikishda tezligingizdagi foiz noaniqlik qancha va uni qanday kamaytirish mumkin?', o: ['Taxminan ±10%; kechikish uzunroq boʻlishi uchun geofonlarni bir-biridan uzoqroq qoʻyish', 'Taxminan ±0.5%; hech narsani oʻzgartirish kerak emas', 'Taxminan ±50%; usul ishlay olmaydi', '0%; elektron taymerlar mukammal'], e: '0.005 / 0.050 = 10%. Oraliqni ikki baravar oshirish kechikishni ikki baravar oshiradi va foiz noaniqlikni ikki baravar kamaytiradi.', h: 'Noaniqlik ÷ koʻrsatkich.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Seismic waves carry energy from an earthquake through the Earth.', e: 'True. That energy is what shakes buildings hundreds of kilometres away.', h: 'Waves carry energy.' },
    uz: { p: 'Seysmik toʻlqinlar zilziladan energiyani Yer orqali olib ketadi.', e: 'Toʻgʻri. Aynan shu energiya yuzlab kilometr uzoqdagi binolarni silkitadi.', h: 'Toʻlqinlar energiya tashiydi.' },
  },
  // 23
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What is the epicentre of an earthquake?', o: ['The point on the surface directly above where the earthquake starts', 'The deepest point of the Earth', 'The location of the seismometer', 'The centre of the Earth’s core'], e: 'The earthquake starts at the focus underground; the epicentre is the point on the surface above it, which is what seismologists locate on a map.', h: 'On the surface, above the start.' },
    uz: { p: 'Zilzilaning episentri nima?', o: ['Zilzila boshlangan joyning toʻgʻri ustidagi sirtdagi nuqta', 'Yerning eng chuqur nuqtasi', 'Seysmometr joylashgan joy', 'Yer yadrosining markazi'], e: 'Zilzila yer ostidagi gipomarkazda boshlanadi; episentr — uning ustidagi sirtdagi nuqta, seysmologlar xaritada aynan shuni aniqlaydi.', h: 'Sirtda, boshlangan joy ustida.' },
  },
  // 24
  {
    t: 'num', a: 24, u: 's', d: 2,
    en: { p: 'A seismometer is 120 km from an earthquake. P-waves travel at 5.0 km/s. How long after the earthquake does the P-wave arrive?', s: ['t = d / v', '= 120 / 5.0', '= 24 s'], e: 'The P-wave gives the first sign of the earthquake 24 s after it begins.', h: 't = d / v.' },
    uz: { p: 'Seysmometr zilziladan 120 km uzoqlikda. P-toʻlqinlar 5.0 km/s tezlikda tarqaladi. Zilziladan qancha vaqt oʻtgach P-toʻlqin yetib keladi?', s: ['t = d / v', '= 120 / 5.0', '= 24 s'], e: 'P-toʻlqin zilzila boshlanganidan 24 s keyin uning birinchi belgisini beradi.', h: 't = d / v.' },
  },
  // 25
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How did studying seismic waves reveal that the Earth’s inner core is solid?', o: ['P-waves speed up when they enter the inner core, showing a change to a stiffer, solid material', 'S-waves are faster in the inner core', 'The inner core reflects all waves', 'Seismic waves stop at the inner core'], e: 'A sudden increase in P-wave speed at a certain depth showed a boundary with a solid inner core inside the liquid outer core.', h: 'A change in speed means a change in material.' },
    uz: { p: 'Seysmik toʻlqinlarni oʻrganish Yerning ichki yadrosi qattiq ekanini qanday ochib berdi?', o: ['P-toʻlqinlar ichki yadroga kirganda tezlashadi, bu qattiqroq, qattiq materialga oʻtishni koʻrsatadi', 'Ichki yadroda S-toʻlqinlar tezroq', 'Ichki yadro barcha toʻlqinlarni qaytaradi', 'Seysmik toʻlqinlar ichki yadroda toʻxtaydi'], e: 'Maʼlum chuqurlikda P-toʻlqin tezligining birdan ortishi suyuq tashqi yadro ichidagi qattiq ichki yadro bilan chegarani koʻrsatdi.', h: 'Tezlik oʻzgarishi — material oʻzgarishi.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 1,
    en: { p: 'S-waves can travel through the Earth’s oceans.', e: 'False. Oceans are liquid, so they cannot carry transverse S-waves.', h: 'Water is a liquid.' },
    uz: { p: 'S-toʻlqinlar Yer okeanlari orqali tarqala oladi.', e: 'Notoʻgʻri. Okeanlar suyuq, shuning uchun ular koʻndalang S-toʻlqinlarni tashiy olmaydi.', h: 'Suv — suyuqlik.' },
  },
]);

export const wSeismic: Lesson = {
  id: 'w-seismic',
  title: 'Seismic Waves',
  tagline: 'How earthquakes let us see inside the Earth',
  level: 2,
  hook: 'Nobody has ever drilled more than about 12 km into the Earth — yet we know it has a liquid outer core 2900 km down. How can waves from earthquakes reveal what we can never visit?',
  teaser: 'Next time: why sounds and lights get fainter with distance.',
  concepts: [
    { heading: 'Three kinds of seismic wave', body: '**P-waves** (primary) are **longitudinal** and fastest (about 6 km/s in the crust). **S-waves** (secondary) are **transverse** and slower (about 3.5 km/s). **Surface waves** travel along the ground; they are slowest but shake buildings most.' },
    { heading: 'Locating an earthquake', body: 'P-waves always arrive first. The **S–P time gap** grows with distance: **Δt = d (1/v_S − 1/v_P)**. Each station gives a distance — a circle on the map — and **three stations** pin down the **epicentre**.' },
    { heading: 'Seeing inside the Earth', body: 'S-waves **cannot travel through liquids**, so a huge S-wave **shadow zone** opposite each earthquake reveals the **liquid outer core**. P-waves **refract** at the core boundary, leaving their own shadow zone, and speed up in the **solid inner core**.' },
    { heading: 'Using the knowledge', body: 'Earthquake **early-warning** systems detect the harmless P-wave and broadcast an alert seconds before the damaging waves arrive. On a small scale, geologists hammer the ground and time the waves to find what lies beneath.' },
  ],
  formulas: [
    {
      name: 'Distance from the S–P gap',
      expr: 'd = Δt / (1/v_S − 1/v_P)',
      vars: [
        { sym: 'd', meaning: 'distance from the earthquake', unit: 'km' },
        { sym: 'Δt', meaning: 'time between the P-wave and S-wave arrivals', unit: 's' },
        { sym: 'v_S', meaning: 'speed of S-waves', unit: 'km/s' },
        { sym: 'v_P', meaning: 'speed of P-waves', unit: 'km/s' },
      ],
      note: 'From d/v_S − d/v_P = Δt. With v_P = 6.0 and v_S = 3.5 km/s, each second of gap is about 8.4 km.',
    },
  ],
  visual: { kind: 'wave', caption: 'Adjust amplitude and wavelength. Watch the marked particle: in an S-wave the ground moves across the direction of travel, just like this.' },
  worked: {
    title: 'How far away was the earthquake?',
    steps: ['P-wave arrives at 10:00:12, S-wave at 10:00:42: Δt = 30 s', 'Gap per km = 1/3.5 − 1/6.0 ≈ 0.119 s/km', 'd = 30 / 0.119 ≈ 252 km', 'Two more stations give two more circles; where all three meet is the epicentre'],
  },
  objectives: ['Compare P-waves, S-waves and surface waves', 'Use the S–P time gap to find the distance to an earthquake', 'Explain how shadow zones reveal the liquid outer core and solid inner core'],
  realWorld: 'Japan’s earthquake early-warning network detects P-waves and automatically slows bullet trains and halts lifts seconds before the strong shaking arrives.',
  questions: seisQs.questions,
  review: ['P-waves: longitudinal, fastest; S-waves: transverse, slower; surface waves: slowest, most damaging.', 'S–P gap gives the distance; three stations give the epicentre.', 'S-waves cannot cross liquids: the outer core is liquid.', 'P-waves refract at boundaries and speed up in the solid inner core.'],
};

export const wSeismicUz: LessonPack = {
  c: [
    ['Seysmik toʻlqinlarning uch turi', '**P-toʻlqinlar** (birlamchi) **boʻylama** va eng tez (poʻstloqda taxminan 6 km/s). **S-toʻlqinlar** (ikkilamchi) **koʻndalang** va sekinroq (taxminan 3.5 km/s). **Sirt toʻlqinlari** yer boʻylab tarqaladi; ular eng sekin, lekin binolarni eng koʻp silkitadi.'],
    ['Zilzila joyini aniqlash', 'P-toʻlqinlar doim birinchi keladi. **S–P vaqt farqi** masofa bilan ortadi: **Δt = d (1/v_S − 1/v_P)**. Har bir stansiya masofani — xaritadagi aylanani beradi, **uchta stansiya** esa **episentrni** aniqlaydi.'],
    ['Yer ichini koʻrish', 'S-toʻlqinlar **suyuqliklardan oʻta olmaydi**, shuning uchun har bir zilzilaga qarama-qarshi tomondagi ulkan S-toʻlqin **soya zonasi** **suyuq tashqi yadroni** ochib beradi. P-toʻlqinlar yadro chegarasida **sinadi**, oʻz soya zonasini qoldiradi va **qattiq ichki yadroda** tezlashadi.'],
    ['Bilimdan foydalanish', 'Zilzila **erta ogohlantirish** tizimlari zararsiz P-toʻlqinni aniqlaydi va vayronkor toʻlqinlar kelishidan bir necha soniya oldin ogohlantirish tarqatadi. Kichik miqyosda geologlar yerga bolgʻa bilan urib, ostida nima borligini toʻlqinlarni vaqtlab aniqlaydi.'],
  ],
  f: [{ n: 'S–P farqidan masofa', v: ['zilziladan masofa', 'P-toʻlqin va S-toʻlqin kelishi orasidagi vaqt', 'S-toʻlqinlar tezligi', 'P-toʻlqinlar tezligi'], note: 'd/v_S − d/v_P = Δt dan. v_P = 6.0 va v_S = 3.5 km/s da farqning har bir soniyasi taxminan 8.4 km.' }],
  cap: 'Amplituda va toʻlqin uzunligini sozlang. Belgilangan zarrani kuzating: S-toʻlqinda yer xuddi shunday tarqalish yoʻnalishiga koʻndalang harakatlanadi.',
  w: { t: 'Zilzila qanchalik uzoqda edi?', s: ['P-toʻlqin 10:00:12 da, S-toʻlqin 10:00:42 da keladi: Δt = 30 s', 'Har km ga farq = 1/3.5 − 1/6.0 ≈ 0.119 s/km', 'd = 30 / 0.119 ≈ 252 km', 'Yana ikki stansiya yana ikki aylana beradi; uchalasi uchrashgan joy — episentr'] },
  obj: ['P-toʻlqinlar, S-toʻlqinlar va sirt toʻlqinlarini solishtirish', 'Zilzilagacha masofani topish uchun S–P vaqt farqidan foydalanish', 'Soya zonalari suyuq tashqi yadro va qattiq ichki yadroni qanday ochib berishini tushuntirish'],
  rw: 'Yaponiyaning zilzila erta ogohlantirish tarmogʻi P-toʻlqinlarni aniqlaydi va kuchli silkinish kelishidan bir necha soniya oldin tezyurar poyezdlarni avtomatik sekinlashtiradi va liftlarni toʻxtatadi.',
  r: ['P-toʻlqinlar: boʻylama, eng tez; S-toʻlqinlar: koʻndalang, sekinroq; sirt toʻlqinlari: eng sekin, eng vayronkor.', 'S–P farqi masofani beradi; uchta stansiya episentrni beradi.', 'S-toʻlqinlar suyuqliklardan oʻta olmaydi: tashqi yadro suyuq.', 'P-toʻlqinlar chegaralarda sinadi va qattiq ichki yadroda tezlashadi.'],
  hk: 'Hech kim Yerga taxminan 12 km dan chuqurroq burgʻulamagan — lekin biz uning 2900 km chuqurlikda suyuq tashqi yadrosi borligini bilamiz. Qanday qilib zilzila toʻlqinlari hech qachon bora olmaydigan joyimizni ochib bera oladi?',
  tz: 'Keyingi safar: nima uchun tovushlar va yorugʻliklar masofa bilan xiralashadi.',
  q: seisQs.uz,
};

export const NEW_WAVES_3 = [
  { unitId: 'waves-u1', lesson: wWaveGraphs, uz: wWaveGraphsUz, title: 'Toʻlqin grafiklarining ikki turi', tagline: 'Fazodagi surat yoki vaqt davomidagi bitta nuqta', prediction: { en: 'Two graphs of the same wave both look like wiggly lines. One tells you how far apart the crests are. What do you think the other tells you?', uz: 'Bir xil toʻlqinning ikki grafigi ikkalasi ham toʻlqinsimon chiziqqa oʻxshaydi. Biri doʻngliklar orasi qanchaligini aytadi. Sizningcha, ikkinchisi nimani aytadi?' } },
  { unitId: 'waves-u1', lesson: wWaterWaves, uz: wWaterWavesUz, title: 'Suv toʻlqinlari va toʻlqin vannasi', tagline: 'Sayoz suv toʻlqinlarni sekinlashtiradi', prediction: { en: 'Ripples move from deep water into shallow water. Do you think they speed up, slow down, or keep the same speed?', uz: 'Toʻlqinchalar chuqur suvdan sayoz suvga oʻtadi. Sizningcha, ular tezlashadimi, sekinlashadimi yoki bir xil tezlikda qoladimi?' } },
  { unitId: 'waves-u1', lesson: wSeismic, uz: wSeismicUz, title: 'Seysmik toʻlqinlar', tagline: 'Zilzilalar Yer ichini koʻrishga qanday yordam beradi', prediction: { en: 'Nobody has drilled to the Earth’s core. How do you think scientists found out that part of it is liquid?', uz: 'Hech kim Yer yadrosigacha burgʻulamagan. Sizningcha, olimlar uning bir qismi suyuq ekanini qanday bilib olishgan?' } },
];
