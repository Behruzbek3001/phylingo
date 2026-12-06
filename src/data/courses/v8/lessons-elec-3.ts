import type { Lesson } from '../../../types';
import type { LessonPack } from '../../../i18n/content/pack';
import { bank } from './bank';

/** v8 Electricity batch 3: diodes and LEDs, uniform electric fields, capacitor charging and discharging. */

// ─────────────────────────────── Diodes and LEDs ───────────────────────────────

const diodeQs = bank('e-diodes', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What does a diode do in a circuit?', o: ['It lets current flow easily in one direction only', 'It stores charge', 'It increases the voltage', 'It makes current flow in both directions equally'], e: 'In the forward direction its resistance becomes small; in reverse it is very large, so almost no current flows.', h: 'A one-way valve for current.' },
    uz: { p: 'Zanjirda diod nima qiladi?', o: ['U tokni faqat bir yoʻnalishda oson oʻtkazadi', 'U zaryad saqlaydi', 'U kuchlanishni oshiradi', 'U tokni ikkala yoʻnalishda teng oqizadi'], e: 'Toʻgʻri yoʻnalishda uning qarshiligi kichik boʻladi; teskari yoʻnalishda juda katta, shuning uchun deyarli tok oqmaydi.', h: 'Tok uchun bir tomonlama klapan.' },
  },
  // 2
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A silicon diode is forward biased. Roughly what voltage must be across it before a significant current flows?', o: ['About 0.7 V', 'About 7 V', 'About 0.07 V', 'Any voltage at all'], e: 'Below about 0.6–0.7 V almost no current flows; above it, the current rises steeply.', h: 'The switch-on voltage for silicon.' },
    uz: { p: 'Kremniy diodga toʻgʻri yoʻnalishda kuchlanish berilgan. Sezilarli tok oqishi uchun unda taxminan qanday kuchlanish boʻlishi kerak?', o: ['Taxminan 0.7 V', 'Taxminan 7 V', 'Taxminan 0.07 V', 'Istalgan kuchlanish'], e: 'Taxminan 0.6–0.7 V dan pastda deyarli tok oqmaydi; undan yuqorida tok keskin ortadi.', h: 'Kremniyning ochilish kuchlanishi.' },
  },
  // 3
  {
    t: 'num', a: 150, u: 'Ω', d: 2,
    en: { p: 'An LED needs 2.0 V across it and a current of 20 mA. It is powered from 5.0 V. What series resistor is needed?', s: ['V_R = 5.0 − 2.0 = 3.0 V', 'R = V_R / I = 3.0 / 0.020', '= 150 Ω'], e: 'Without the resistor the LED would draw far too much current and burn out.', h: 'The resistor takes the leftover voltage.' },
    uz: { p: 'LED ga 2.0 V kuchlanish va 20 mA tok kerak. U 5.0 V dan taʼminlanadi. Qanday ketma-ket rezistor kerak?', s: ['V_R = 5.0 − 2.0 = 3.0 V', 'R = V_R / I = 3.0 / 0.020', '= 150 Ω'], e: 'Rezistorsiz LED juda koʻp tok olib, kuyib ketardi.', h: 'Rezistor qolgan kuchlanishni oladi.' },
  },
  // 4
  {
    t: 'num', a: 0.06, u: 'W', d: 2,
    en: { p: 'In that circuit, how much power is wasted in the 150 Ω resistor (3.0 V, 20 mA)?', s: ['P = V I', '= 3.0 × 0.020', '= 0.06 W'], e: 'More power goes to the resistor than the 0.04 W used by the LED — a reason designers use supplies close to the LED voltage.', h: 'P = VI.' },
    uz: { p: 'Oʻsha zanjirda 150 Ω rezistorda (3.0 V, 20 mA) qancha quvvat isrof boʻladi?', s: ['P = V I', '= 3.0 × 0.020', '= 0.06 W'], e: 'Rezistorga LED ishlatadigan 0.04 W dan koʻproq quvvat ketadi — konstruktorlar LED kuchlanishiga yaqin manbalardan foydalanishining bir sababi.', h: 'P = VI.' },
  },
  // 5
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'An LED is a diode that gives out light when current flows through it in the forward direction.', e: 'True. LED stands for light-emitting diode. Reversed, it neither conducts nor lights.', h: 'Light-emitting diode.' },
    uz: { p: 'LED — undan toʻgʻri yoʻnalishda tok oqqanda yorugʻlik chiqaradigan diod.', e: 'Toʻgʻri. LED — yorugʻlik chiqaruvchi diod. Teskari ulanganda u na oʻtkazadi, na yonadi.', h: 'Yorugʻlik chiqaruvchi diod.' },
  },
  // 6
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'What does the current–voltage graph of a diode look like?', o: ['Almost zero current in reverse and up to about 0.7 V forward, then a steep rise', 'A straight line through the origin', 'Equal curves in both directions', 'A horizontal line'], e: 'The graph is very lopsided: the diode conducts only one way, and only above its switch-on voltage.', h: 'One-way, with a threshold.' },
    uz: { p: 'Diodning tok–kuchlanish grafigi qanday koʻrinadi?', o: ['Teskari yoʻnalishda va toʻgʻri yoʻnalishda taxminan 0.7 V gacha deyarli nol tok, soʻng keskin oʻsish', 'Koordinata boshidan oʻtuvchi toʻgʻri chiziq', 'Ikkala yoʻnalishda teng egri chiziqlar', 'Gorizontal chiziq'], e: 'Grafik juda nosimmetrik: diod faqat bir tomonga va faqat ochilish kuchlanishidan yuqorida oʻtkazadi.', h: 'Bir tomonlama, chegara bilan.' },
  },
  // 7
  {
    t: 'num', a: 8.3, u: 'mA', d: 2, tol: 0.02,
    en: { p: 'A silicon diode (0.7 V when conducting) is in series with a 1.0 kΩ resistor across 9.0 V. What current flows?', s: ['V_R = 9.0 − 0.7 = 8.3 V', 'I = 8.3 / 1000 = 0.0083 A', '= 8.3 mA'], e: 'Treating the conducting diode as a fixed 0.7 V drop makes circuit calculations simple.', h: 'Subtract the diode’s 0.7 V first.' },
    uz: { p: 'Kremniy diod (oʻtkazayotganda 0.7 V) 9.0 V ga 1.0 kΩ rezistor bilan ketma-ket ulangan. Qanday tok oqadi?', s: ['V_R = 9.0 − 0.7 = 8.3 V', 'I = 8.3 / 1000 = 0.0083 A', '= 8.3 mA'], e: 'Oʻtkazayotgan diodni oʻzgarmas 0.7 V pasayish deb qarash zanjir hisoblarini soddalashtiradi.', h: 'Avval diodning 0.7 V ini ayiring.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The same diode is turned round (reverse biased) in that 9.0 V circuit. What current flows?', o: ['Almost none', 'About 8.3 mA', 'About 9 mA', 'A very large current'], e: 'In reverse the diode’s resistance is enormous, so it blocks the current — unless the voltage is so big that it breaks down.', h: 'Reverse blocks.' },
    uz: { p: 'Oʻsha diod 9.0 V zanjirda teskari buriladi (teskari yoʻnalishda ulanadi). Qanday tok oqadi?', o: ['Deyarli oqmaydi', 'Taxminan 8.3 mA', 'Taxminan 9 mA', 'Juda katta tok'], e: 'Teskari yoʻnalishda diod qarshiligi ulkan, shuning uchun u tokni toʻsadi — agar kuchlanish teshilish darajasida katta boʻlmasa.', h: 'Teskari toʻsadi.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each use of diodes with what it does.', pairs: [['Rectifier', 'turns AC into one-way (DC) current'], ['LED indicator', 'shows that a device is switched on'], ['Protection diode', 'stops damage if a battery is put in the wrong way round'], ['Solar cell', 'a large diode that produces current when light falls on it']], e: 'Diodes are among the most widely used components in electronics.', h: 'Think of what each needs.' },
    uz: { p: 'Diodlarning har bir qoʻllanilishini u nima qilishi bilan moslang.', pairs: [['Toʻgʻrilagich', 'oʻzgaruvchan tokni bir tomonlama (doimiy) tokka aylantiradi'], ['LED indikator', 'qurilma yoqilganini koʻrsatadi'], ['Himoya diodi', 'batareya teskari qoʻyilsa, shikastlanishni toʻxtatadi'], ['Quyosh elementi', 'yorugʻlik tushganda tok hosil qiladigan katta diod']], e: 'Diodlar elektronikada eng keng qoʻllaniladigan komponentlardan biri.', h: 'Har biriga nima kerakligini oʻylang.' },
  },
  // 10
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student designs an LED circuit: LED 2.0 V at 20 mA, supply 9.0 V. Which line is wrong?', lines: ['The resistor must take 9.0 − 2.0 = 7.0 V', 'R = 7.0 / 0.020 = 350 Ω', 'Without a resistor the LED would draw just the same 20 mA', 'The resistor goes in series with the LED'], e: 'Without the resistor nothing limits the current: the LED’s resistance falls sharply above its switch-on voltage, so a huge current flows and destroys it.', h: 'What limits the current?' },
    uz: { p: 'Oʻquvchi LED zanjirini loyihalaydi: LED 20 mA da 2.0 V, manba 9.0 V. Qaysi qator notoʻgʻri?', lines: ['Rezistor 9.0 − 2.0 = 7.0 V ni olishi kerak', 'R = 7.0 / 0.020 = 350 Ω', 'Rezistorsiz ham LED xuddi oʻsha 20 mA ni olardi', 'Rezistor LED bilan ketma-ket ulanadi'], e: 'Rezistorsiz tokni hech narsa cheklamaydi: ochilish kuchlanishidan yuqorida LED qarshiligi keskin tushadi, shuning uchun ulkan tok oqib, uni buzadi.', h: 'Tokni nima cheklaydi?' },
  },
  // 11
  {
    t: 'order', d: 2,
    en: { p: 'Put these in order of increasing forward voltage (switch-on voltage).', items: ['Silicon diode', 'Red LED', 'Green LED', 'Blue LED'], e: 'About 0.7 V, 1.8 V, 2.2 V and 3.0 V: LEDs giving higher-frequency light need more energy per charge.', h: 'Bluer light needs more energy.' },
    uz: { p: 'Bularni toʻgʻri yoʻnalishdagi kuchlanish (ochilish kuchlanishi) ortib borishi tartibida joylashtiring.', items: ['Kremniy diod', 'Qizil LED', 'Yashil LED', 'Koʻk LED'], e: 'Taxminan 0.7 V, 1.8 V, 2.2 V va 3.0 V: yuqoriroq chastotali yorugʻlik beradigan LED larga zaryadga koʻproq energiya kerak.', h: 'Koʻkroq yorugʻlikka koʻproq energiya kerak.' },
  },
  // 12
  {
    t: 'fill', a: 0.04, u: 'W', d: 1,
    en: { p: 'Complete the sentence.', sen: 'An LED with 2.0 V across it and 20 mA through it uses a power of ___ W.', e: 'P = VI = 2.0 × 0.020 = 0.04 W.', h: 'P = VI.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Kuchlanishi 2.0 V va toki 20 mA boʻlgan LED ___ W quvvat sarflaydi.', e: 'P = VI = 2.0 × 0.020 = 0.04 W.', h: 'P = VI.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A single diode is connected in series with a lamp on an AC supply. What happens?', o: ['Current flows only in alternate half-cycles, so the lamp gets one-way pulses of current (half-wave rectification)', 'The lamp gets no current at all', 'The lamp gets double the current', 'The AC becomes perfectly steady DC'], e: 'The diode blocks every other half-cycle. A capacitor can smooth the pulses into a steadier DC.', h: 'Every other half-cycle is blocked.' },
    uz: { p: 'Bitta diod oʻzgaruvchan tok manbaida lampa bilan ketma-ket ulangan. Nima sodir boʻladi?', o: ['Tok faqat navbatma-navbat yarim davrlarda oqadi, shuning uchun lampa bir tomonlama tok impulslarini oladi (bir yarim davrli toʻgʻrilash)', 'Lampa umuman tok olmaydi', 'Lampa ikki baravar tok oladi', 'Oʻzgaruvchan tok mutlaqo barqaror doimiy tokka aylanadi'], e: 'Diod har ikkinchi yarim davrni toʻsadi. Kondensator impulslarni barqarorroq doimiy tokka silliqlashi mumkin.', h: 'Har ikkinchi yarim davr toʻsiladi.' },
  },
  // 14
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A diode is a non-ohmic component.', e: 'True. Its current is not proportional to the voltage: almost nothing flows until the switch-on voltage, then the current rises steeply.', h: 'Is the I–V graph a straight line?' },
    uz: { p: 'Diod — om qonuniga boʻysunmaydigan komponent.', e: 'Toʻgʻri. Uning toki kuchlanishga proporsional emas: ochilish kuchlanishigacha deyarli hech narsa oqmaydi, soʻng tok keskin ortadi.', h: 'I–V grafigi toʻgʻri chiziqmi?' },
  },
  // 15
  {
    t: 'num', a: 0.25, u: 'kWh', d: 2,
    en: { p: 'A 10 W LED bulb gives the same light as a 60 W filament bulb. How much energy does it save in 5.0 hours of use?', s: ['Power saved = 60 − 10 = 50 W = 0.050 kW', 'Energy saved = 0.050 × 5.0', '= 0.25 kWh'], e: 'LEDs turn far more of their energy into light and far less into heat.', h: 'E = Pt in kW and hours.' },
    uz: { p: '10 W LED lampa 60 W choʻgʻlanma lampa bilan bir xil yorugʻlik beradi. 5.0 soat ishlatilganda u qancha energiya tejaydi?', s: ['Tejalgan quvvat = 60 − 10 = 50 W = 0.050 kW', 'Tejalgan energiya = 0.050 × 5.0', '= 0.25 kWh'], e: 'LED lar energiyasining ancha koʻp qismini yorugʻlikka va ancha kam qismini issiqlikka aylantiradi.', h: 'kW va soatlarda E = Pt.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are LEDs replacing filament lamps almost everywhere?', o: ['They are far more efficient, last much longer and can be made in many colours', 'They are brighter only because they are hotter', 'They work only on AC', 'They need no electricity'], e: 'A filament wastes about 90% of its energy as heat; an LED wastes much less and can last tens of thousands of hours.', h: 'Efficiency and lifetime.' },
    uz: { p: 'Nima uchun LED lar deyarli hamma joyda choʻgʻlanma lampalarni almashtirmoqda?', o: ['Ular ancha samaraliroq, ancha uzoq xizmat qiladi va koʻp ranglarda yasalishi mumkin', 'Ular faqat issiqroq boʻlgani uchun yorqinroq', 'Ular faqat oʻzgaruvchan tokda ishlaydi', 'Ularga elektr kerak emas'], e: 'Tola energiyasining taxminan 90% ini issiqlik sifatida isrof qiladi; LED ancha kam isrof qiladi va oʻn minglab soat ishlashi mumkin.', h: 'Samaradorlik va xizmat muddati.' },
  },
  // 17
  {
    t: 'num', a: 1000, u: 'Ω', d: 3,
    en: { p: 'A blue LED needs 3.0 V and 6.0 mA, powered from a 9.0 V battery. What series resistor is needed?', s: ['V_R = 9.0 − 3.0 = 6.0 V', 'R = 6.0 / 0.0060', '= 1000 Ω'], e: 'A 1 kΩ resistor — a common value in electronics kits.', h: 'Leftover voltage ÷ current.' },
    uz: { p: 'Koʻk LED ga 3.0 V va 6.0 mA kerak, 9.0 V batareyadan taʼminlanadi. Qanday ketma-ket rezistor kerak?', s: ['V_R = 9.0 − 3.0 = 6.0 V', 'R = 6.0 / 0.0060', '= 1000 Ω'], e: '1 kΩ rezistor — elektronika toʻplamlarida keng tarqalgan qiymat.', h: 'Qolgan kuchlanish ÷ tok.' },
  },
  // 18
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A diode is placed in series with the battery holder of a radio. What is it for?', o: ['If the batteries are put in backwards, the diode blocks the current and protects the circuit', 'To make the radio louder', 'To store energy', 'To change DC into AC'], e: 'A reversed battery would try to drive current the wrong way; the diode simply refuses to conduct.', h: 'Protection against reversal.' },
    uz: { p: 'Radio batareya ushlagichiga ketma-ket diod oʻrnatilgan. U nima uchun?', o: ['Agar batareyalar teskari qoʻyilsa, diod tokni toʻsib, zanjirni himoya qiladi', 'Radioni balandroq qilish uchun', 'Energiya saqlash uchun', 'Doimiy tokni oʻzgaruvchan tokka aylantirish uchun'], e: 'Teskari batareya tokni notoʻgʻri yoʻnalishda haydashga harakat qilardi; diod shunchaki oʻtkazishdan bosh tortadi.', h: 'Teskari ulanishdan himoya.' },
  },
  // 19
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A diode has the same resistance whichever way round it is connected.', e: 'False. Its resistance is small in the forward direction (once switched on) and very large in reverse.', h: 'One-way valve.' },
    uz: { p: 'Diod qaysi tomonga ulanishidan qatʼi nazar bir xil qarshilikka ega.', e: 'Notoʻgʻri. Uning qarshiligi toʻgʻri yoʻnalishda (ochilgandan keyin) kichik va teskari yoʻnalishda juda katta.', h: 'Bir tomonlama klapan.' },
  },
  // 20
  {
    t: 'num', a: 10, u: 'mA', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: to find the current through an LED without an ammeter, you measure 2.2 V across its 220 Ω series resistor. What is the current?', s: ['I = V / R', '= 2.2 / 220 = 0.010 A', '= 10 mA'], e: 'The same current flows through the LED, because they are in series.', h: 'Use the resistor: I = V / R.' },
    uz: { p: 'Amaliy: LED dan oʻtayotgan tokni ampermetrsiz topish uchun uning 220 Ω ketma-ket rezistoridagi 2.2 V kuchlanishni oʻlchaysiz. Tok qancha?', s: ['I = V / R', '= 2.2 / 220 = 0.010 A', '= 10 mA'], e: 'LED dan ham xuddi shu tok oqadi, chunki ular ketma-ket ulangan.', h: 'Rezistordan foydalaning: I = V / R.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: when plotting a diode’s I–V curve, why must you include a protective series resistor and increase the voltage in small steps near 0.7 V?', o: ['The current rises very steeply after switch-on; without care a large current could destroy the diode, and you would miss the shape of the curve', 'The diode works only at exactly 0.7 V', 'The voltmeter cannot read below 1 V', 'To make the diode glow'], e: 'Small steps near the threshold capture the knee of the curve; the resistor limits the current if you overshoot.', h: 'Steep rise after switch-on.' },
    uz: { p: 'Amaliy: diodning I–V egri chizigʻini chizishda nima uchun himoya ketma-ket rezistori qoʻshish va 0.7 V atrofida kuchlanishni kichik qadamlar bilan oshirish kerak?', o: ['Ochilgandan keyin tok juda keskin ortadi; ehtiyotsizlikda katta tok diodni buzishi mumkin, siz esa egri chiziq shaklini oʻtkazib yuborasiz', 'Diod faqat aynan 0.7 V da ishlaydi', 'Voltmetr 1 V dan past oʻqiy olmaydi', 'Diodni yondirish uchun'], e: 'Chegara atrofidagi kichik qadamlar egri chiziqning burilishini qayd etadi; oshirib yuborsangiz, rezistor tokni cheklaydi.', h: 'Ochilgandan keyin keskin oʻsish.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'In the circuit symbol for a diode, the arrow points in the direction of conventional current flow.', e: 'True. Conventional current flows easily in the direction of the triangle’s point, towards the bar.', h: 'Follow the arrow.' },
    uz: { p: 'Diodning zanjir belgisida strelka shartli tok yoʻnalishini koʻrsatadi.', e: 'Toʻgʻri. Shartli tok uchburchak uchi yoʻnalishida, chiziqchaga qarab oson oqadi.', h: 'Strelkaga ergashing.' },
  },
  // 23
  {
    t: 'num', a: 3, u: '', d: 2,
    en: { p: 'How many red LEDs, each needing 1.8 V, could be lit in series from a 6.0 V supply, leaving at least 0.5 V for a current-limiting resistor?', s: ['Each LED takes 1.8 V; 3 LEDs take 5.4 V, leaving 0.6 V', '4 LEDs would need 7.2 V, more than the supply', 'Maximum number = 3'], e: 'Series LEDs share the supply voltage, so only a few fit before nothing is left for the resistor.', h: 'Add up the LED voltages.' },
    uz: { p: 'Har biriga 1.8 V kerak boʻlgan nechta qizil LED ni 6.0 V manbadan ketma-ket yoqish mumkin, bunda tokni cheklovchi rezistorga kamida 0.5 V qolishi kerak?', s: ['Har bir LED 1.8 V oladi; 3 ta LED 5.4 V oladi, 0.6 V qoladi', '4 ta LED ga 7.2 V kerak boʻlardi, bu manbadan koʻp', 'Eng koʻp soni = 3'], e: 'Ketma-ket LED lar manba kuchlanishini boʻlishadi, shuning uchun rezistorga hech narsa qolmaguncha faqat bir nechtasi sigʻadi.', h: 'LED kuchlanishlarini qoʻshing.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'A full-wave bridge rectifier uses four diodes. What does it achieve that a single diode cannot?', o: ['It uses both halves of each AC cycle, turning the negative halves round so that current always flows the same way through the load', 'It doubles the frequency of the supply voltage to 200 Hz', 'It removes the need for any diodes', 'It turns DC into AC'], e: 'No half-cycle is wasted, so the output is smoother and delivers more power than half-wave rectification.', h: 'Both halves used.' },
    uz: { p: 'Toʻliq davrli koʻprikli toʻgʻrilagich toʻrtta dioddan foydalanadi. U bitta diod qila olmaydigan nimaga erishadi?', o: ['U har bir AC davrining ikkala yarmidan foydalanadi, manfiy yarimlarni burib, tokni yuklama orqali doim bir tomonga oqizadi', 'U manba kuchlanishi chastotasini 200 Hz gacha ikki baravar oshiradi', 'U diodlarga boʻlgan ehtiyojni yoʻqotadi', 'U doimiy tokni oʻzgaruvchan tokka aylantiradi'], e: 'Hech bir yarim davr isrof boʻlmaydi, shuning uchun chiqish silliqroq va bir yarim davrli toʻgʻrilashdan koʻproq quvvat beradi.', h: 'Ikkala yarim ishlatiladi.' },
  },
  // 25
  {
    t: 'num', a: 5.3, u: 'V', d: 2, tol: 0.02,
    en: { p: 'A 6.0 V supply drives current through a silicon diode (0.7 V) and a lamp in series. What is the voltage across the lamp?', s: ['V_lamp = 6.0 − 0.7', '= 5.3 V', 'The diode takes 0.7 V, the lamp the remaining 5.3 V'], e: 'In series the voltages add up to the supply.', h: 'Supply minus the diode drop.' },
    uz: { p: '6.0 V manba kremniy diod (0.7 V) va lampa orqali ketma-ket tok haydaydi. Lampadagi kuchlanish qancha?', s: ['V_lampa = 6.0 − 0.7', '= 5.3 V', 'Diod 0.7 V ni, lampa esa qolgan 5.3 V ni oladi'], e: 'Ketma-ket ulanganda kuchlanishlar yigʻindisi manbaga teng.', h: 'Manba minus diod pasayishi.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'A solar cell is a large diode that produces current when light falls on it.', e: 'True. Light gives energy to electrons at the junction, and the diode’s built-in field pushes them round the circuit.', h: 'Light in, current out.' },
    uz: { p: 'Quyosh elementi — yorugʻlik tushganda tok hosil qiladigan katta diod.', e: 'Toʻgʻri. Yorugʻlik oʻtish joyidagi elektronlarga energiya beradi, diodning ichki maydoni esa ularni zanjir boʻylab haydaydi.', h: 'Yorugʻlik kiradi, tok chiqadi.' },
  },
]);

export const eDiodes: Lesson = {
  id: 'e-diodes',
  title: 'Diodes and LEDs',
  tagline: 'One-way streets for current',
  level: 2,
  hook: 'Put a battery into a torch backwards and the LED stays dark — but nothing is damaged. Turn it round and it shines. What lets current through one way but not the other?',
  teaser: 'Next time: the symbols and diagrams that describe any circuit.',
  concepts: [
    { heading: 'A one-way component', body: 'A **diode** lets current flow easily in the **forward** direction (the way its arrow points) and blocks it in **reverse**. A silicon diode needs about **0.7 V** across it before significant current flows; then the current rises steeply.' },
    { heading: 'Light-emitting diodes', body: 'An **LED** glows when forward current flows. LEDs need about 1.8 V (red) to 3 V (blue) and are far more **efficient** than filament lamps. An LED must always have a **series resistor** to limit the current.' },
    { heading: 'Choosing the resistor', body: 'The resistor takes the leftover voltage: **R = (V_s − V_f) / I**. For a 2.0 V, 20 mA LED on 5.0 V: R = 3.0 / 0.020 = 150 Ω. Without it the current would soar and destroy the LED.' },
    { heading: 'Uses', body: '**Rectifiers** turn AC into one-way current (half-wave with one diode, full-wave with four). Diodes **protect** circuits from reversed batteries. **Solar cells** are large diodes that produce current from light.' },
  ],
  formulas: [
    {
      name: 'Series resistor for an LED',
      expr: 'R = (V_s − V_f) / I',
      vars: [
        { sym: 'R', meaning: 'series resistor', unit: 'Ω' },
        { sym: 'V_s', meaning: 'supply voltage', unit: 'V' },
        { sym: 'V_f', meaning: 'forward voltage of the LED or diode', unit: 'V' },
        { sym: 'I', meaning: 'desired current', unit: 'A' },
      ],
      note: 'Silicon diode V_f ≈ 0.7 V; LEDs about 1.8–3.0 V depending on colour.',
    },
  ],
  visual: { kind: 'iv-curve', caption: 'Current–voltage graphs. A diode passes almost no current in reverse or below its switch-on voltage, then the current shoots up.' },
  worked: {
    title: 'Lighting an LED safely',
    steps: ['LED: 2.0 V at 20 mA; supply 5.0 V', 'Resistor voltage = 5.0 − 2.0 = 3.0 V', 'R = 3.0 / 0.020 = 150 Ω', 'Power: LED 0.04 W, resistor 0.06 W'],
  },
  objectives: ['Describe the I–V characteristic of a diode and an LED', 'Calculate the series resistor needed for an LED', 'Explain rectification, reverse-polarity protection and solar cells'],
  realWorld: 'Every phone charger contains a bridge of four diodes that turns the mains AC into the one-way current needed to charge a battery.',
  questions: diodeQs.questions,
  review: ['Diodes conduct one way; silicon switches on at about 0.7 V.', 'LEDs emit light and need a series resistor.', 'R = (V_s − V_f) / I.', 'Uses: rectifiers, protection, indicators, solar cells.'],
};

export const eDiodesUz: LessonPack = {
  c: [
    ['Bir tomonlama komponent', '**Diod** tokni **toʻgʻri** yoʻnalishda (strelkasi koʻrsatgan tomonga) oson oʻtkazadi va **teskari** yoʻnalishda toʻsadi. Kremniy diodga sezilarli tok oqishidan oldin taxminan **0.7 V** kerak; soʻng tok keskin ortadi.'],
    ['Yorugʻlik chiqaruvchi diodlar', '**LED** toʻgʻri tok oqqanda yonadi. LED larga taxminan 1.8 V (qizil) dan 3 V (koʻk) gacha kerak va ular choʻgʻlanma lampalardan ancha **samaraliroq**. LED ga tokni cheklash uchun har doim **ketma-ket rezistor** kerak.'],
    ['Rezistorni tanlash', 'Rezistor qolgan kuchlanishni oladi: **R = (V_s − V_f) / I**. 5.0 V dagi 2.0 V, 20 mA LED uchun: R = 3.0 / 0.020 = 150 Ω. Usiz tok keskin oshib, LED ni buzardi.'],
    ['Qoʻllanilishi', '**Toʻgʻrilagichlar** oʻzgaruvchan tokni bir tomonlama tokka aylantiradi (bitta diod bilan bir yarim davrli, toʻrttasi bilan toʻliq davrli). Diodlar zanjirlarni teskari batareyadan **himoya qiladi**. **Quyosh elementlari** — yorugʻlikdan tok hosil qiladigan katta diodlar.'],
  ],
  f: [{ n: 'LED uchun ketma-ket rezistor', v: ['ketma-ket rezistor', 'manba kuchlanishi', 'LED yoki diodning toʻgʻri yoʻnalishdagi kuchlanishi', 'kerakli tok'], note: 'Kremniy diod V_f ≈ 0.7 V; LED lar rangiga qarab taxminan 1.8–3.0 V.' }],
  cap: 'Tok–kuchlanish grafiklari. Diod teskari yoʻnalishda yoki ochilish kuchlanishidan pastda deyarli tok oʻtkazmaydi, soʻng tok keskin koʻtariladi.',
  w: { t: 'LED ni xavfsiz yoqish', s: ['LED: 20 mA da 2.0 V; manba 5.0 V', 'Rezistor kuchlanishi = 5.0 − 2.0 = 3.0 V', 'R = 3.0 / 0.020 = 150 Ω', 'Quvvat: LED 0.04 W, rezistor 0.06 W'] },
  obj: ['Diod va LED ning I–V xarakteristikasini tavsiflash', 'LED uchun kerakli ketma-ket rezistorni hisoblash', 'Toʻgʻrilash, teskari qutblanishdan himoya va quyosh elementlarini tushuntirish'],
  rw: 'Har bir telefon zaryadlagichida tarmoqdagi oʻzgaruvchan tokni batareyani zaryadlash uchun kerak boʻlgan bir tomonlama tokka aylantiradigan toʻrtta diodli koʻprik bor.',
  r: ['Diodlar bir tomonga oʻtkazadi; kremniy taxminan 0.7 V da ochiladi.', 'LED lar yorugʻlik chiqaradi va ketma-ket rezistorni talab qiladi.', 'R = (V_s − V_f) / I.', 'Qoʻllanilishi: toʻgʻrilagichlar, himoya, indikatorlar, quyosh elementlari.'],
  hk: 'Fonarga batareyani teskari qoʻying — LED yonmaydi, lekin hech narsa shikastlanmaydi. Uni burang — u yonadi. Tokni bir tomonga oʻtkazib, ikkinchisiga oʻtkazmaydigan nima?',
  tz: 'Keyingi safar: har qanday zanjirni tasvirlaydigan belgilar va sxemalar.',
  q: diodeQs.uz,
};

// ─────────────────────────────── Uniform Electric Fields ───────────────────────────────

const ufQs = bank('e-uniform-field', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'What is special about the electric field between two parallel charged plates (away from the edges)?', o: ['It has the same strength and direction everywhere: it is uniform', 'It is strongest near the middle', 'It is zero in the middle', 'It points in circles'], e: 'The field lines are straight, parallel and evenly spaced, running from the positive plate to the negative plate.', h: 'Evenly spaced parallel lines.' },
    uz: { p: 'Ikki parallel zaryadlangan plastinka orasidagi elektr maydonning (chetlardan uzoqda) oʻziga xosligi nimada?', o: ['U hamma joyda bir xil kuchlanganlik va yoʻnalishga ega: u bir jinsli', 'U oʻrtada eng kuchli', 'Oʻrtada u nolga teng', 'U aylana boʻylab yoʻnalgan'], e: 'Maydon chiziqlari toʻgʻri, parallel va bir tekis joylashgan, musbat plastinkadan manfiy plastinkaga yoʻnalgan.', h: 'Bir tekis joylashgan parallel chiziqlar.' },
  },
  // 2
  {
    t: 'num', a: 50000, u: 'V/m', d: 2,
    en: { p: 'Two plates 4.0 cm apart have a potential difference of 2000 V between them. What is the field strength?', s: ['E = V / d', '= 2000 / 0.040', '= 5.0 × 10⁴ V/m'], e: 'The field strength in V/m is the same as N/C: the force on each coulomb of charge.', h: 'Convert cm to m.' },
    uz: { p: 'Bir-biridan 4.0 sm uzoqlikdagi ikki plastinka orasidagi potensiallar farqi 2000 V. Maydon kuchlanganligi qancha?', s: ['E = V / d', '= 2000 / 0.040', '= 5.0 × 10⁴ V/m'], e: 'V/m dagi maydon kuchlanganligi N/C bilan bir xil: har bir kulon zaryadga taʼsir qiluvchi kuch.', h: 'sm ni m ga aylantiring.' },
  },
  // 3
  {
    t: 'num', a: 8e-15, u: 'N', d: 2,
    en: { p: 'An electron is between those plates (E = 5.0 × 10⁴ V/m). What force acts on it? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = e E', '= 1.6 × 10⁻¹⁹ × 5.0 × 10⁴', '= 8.0 × 10⁻¹⁵ N'], e: 'The force is the same wherever the electron is between the plates, because the field is uniform.', h: 'F = qE.' },
    uz: { p: 'Elektron oʻsha plastinkalar orasida (E = 5.0 × 10⁴ V/m). Unga qanday kuch taʼsir qiladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['F = e E', '= 1.6 × 10⁻¹⁹ × 5.0 × 10⁴', '= 8.0 × 10⁻¹⁵ N'], e: 'Maydon bir jinsli boʻlgani uchun elektron plastinkalar orasida qayerda boʻlmasin, kuch bir xil.', h: 'F = qE.' },
  },
  // 4
  {
    t: 'num', a: 8.79e15, u: 'm/s²', d: 3, tol: 0.02,
    en: { p: 'What is the acceleration of that electron? (m = 9.1 × 10⁻³¹ kg, F = 8.0 × 10⁻¹⁵ N)', s: ['a = F / m', '= 8.0 × 10⁻¹⁵ / 9.1 × 10⁻³¹', '≈ 8.79 × 10¹⁵ m/s²'], e: 'An astonishing acceleration — about a thousand million million times g — because the electron’s mass is so small.', h: 'a = F / m.' },
    uz: { p: 'Oʻsha elektronning tezlanishi qancha? (m = 9.1 × 10⁻³¹ kg, F = 8.0 × 10⁻¹⁵ N)', s: ['a = F / m', '= 8.0 × 10⁻¹⁵ / 9.1 × 10⁻³¹', '≈ 8.79 × 10¹⁵ m/s²'], e: 'Hayratlanarli tezlanish — g dan taxminan ming million million baravar katta — chunki elektron massasi juda kichik.', h: 'a = F / m.' },
  },
  // 5
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Which way does the force on an electron between the plates point?', o: ['Towards the positive plate, opposite to the field lines', 'Towards the negative plate, along the field lines', 'Parallel to the plates', 'There is no force on an electron'], e: 'Field lines show the force on a POSITIVE charge. An electron is negative, so it is pushed the opposite way — towards the positive plate.', h: 'Electrons are negative.' },
    uz: { p: 'Plastinkalar orasidagi elektronga taʼsir qiluvchi kuch qaysi tomonga yoʻnalgan?', o: ['Musbat plastinkaga qarab, maydon chiziqlariga teskari', 'Manfiy plastinkaga qarab, maydon chiziqlari boʻylab', 'Plastinkalarga parallel', 'Elektronga kuch taʼsir qilmaydi'], e: 'Maydon chiziqlari MUSBAT zaryadga taʼsir qiluvchi kuchni koʻrsatadi. Elektron manfiy, shuning uchun u teskari tomonga — musbat plastinkaga qarab itariladi.', h: 'Elektronlar manfiy.' },
  },
  // 6
  {
    t: 'num', a: 3.2e-16, u: 'J', d: 2,
    en: { p: 'An electron is accelerated from rest through a potential difference of 2000 V. How much kinetic energy does it gain? (e = 1.6 × 10⁻¹⁹ C)', s: ['E_k = e V', '= 1.6 × 10⁻¹⁹ × 2000', '= 3.2 × 10⁻¹⁶ J'], e: 'The work done by the field on the charge becomes kinetic energy, whatever the plate separation.', h: 'Work = charge × voltage.' },
    uz: { p: 'Elektron tinch holatdan 2000 V potensiallar farqi orqali tezlashtiriladi. U qancha kinetik energiya oladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['E_k = e V', '= 1.6 × 10⁻¹⁹ × 2000', '= 3.2 × 10⁻¹⁶ J'], e: 'Plastinkalar orasi qanday boʻlmasin, maydonning zaryad ustida bajargan ishi kinetik energiyaga aylanadi.', h: 'Ish = zaryad × kuchlanish.' },
  },
  // 7
  {
    t: 'num', a: 2.65e7, u: 'm/s', d: 3, tol: 0.02,
    en: { p: 'What speed does that electron reach? (E_k = 3.2 × 10⁻¹⁶ J, m = 9.1 × 10⁻³¹ kg)', s: ['v = √(2 E_k / m)', '= √(2 × 3.2 × 10⁻¹⁶ / 9.1 × 10⁻³¹) = √(7.03 × 10¹⁴)', '≈ 2.65 × 10⁷ m/s'], e: 'Almost a tenth of the speed of light from just 2000 V — this is how old TV tubes and X-ray tubes produced fast electron beams.', h: '½mv² = eV.' },
    uz: { p: 'Oʻsha elektron qanday tezlikka erishadi? (E_k = 3.2 × 10⁻¹⁶ J, m = 9.1 × 10⁻³¹ kg)', s: ['v = √(2 E_k / m)', '= √(2 × 3.2 × 10⁻¹⁶ / 9.1 × 10⁻³¹) = √(7.03 × 10¹⁴)', '≈ 2.65 × 10⁷ m/s'], e: 'Atigi 2000 V dan yorugʻlik tezligining deyarli oʻndan biri — eski televizor trubkalari va rentgen trubkalari tez elektron dastalarini shunday hosil qilgan.', h: '½mv² = eV.' },
  },
  // 8
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'Moving the plates closer together while keeping the same voltage makes the field stronger.', e: 'True. E = V / d, so halving d doubles E.', h: 'E = V / d.' },
    uz: { p: 'Kuchlanishni saqlagan holda plastinkalarni bir-biriga yaqinlashtirish maydonni kuchliroq qiladi.', e: 'Toʻgʻri. E = V / d, shuning uchun d ni ikki baravar kamaytirish E ni ikki baravar oshiradi.', h: 'E = V / d.' },
  },
  // 9
  {
    t: 'match', d: 2,
    en: { p: 'Match each quantity with its formula in a uniform field.', pairs: [['Field strength', 'E = V / d'], ['Force on a charge', 'F = q E'], ['Energy gained crossing the plates', 'W = q V'], ['Acceleration of a charge', 'a = q E / m']], e: 'These four relations let you follow any charged particle through a uniform field.', h: 'Field, force, energy, acceleration.' },
    uz: { p: 'Bir jinsli maydondagi har bir kattalikni formulasi bilan moslang.', pairs: [['Maydon kuchlanganligi', 'E = V / d'], ['Zaryadga taʼsir qiluvchi kuch', 'F = q E'], ['Plastinkalarni kesib oʻtishda olingan energiya', 'W = q V'], ['Zaryad tezlanishi', 'a = q E / m']], e: 'Bu toʻrt bogʻlanish istalgan zaryadlangan zarrani bir jinsli maydon orqali kuzatishga imkon beradi.', h: 'Maydon, kuch, energiya, tezlanish.' },
  },
  // 10
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'An electron beam enters the space between horizontal plates moving horizontally. What shape is its path between the plates?', o: ['A parabola, like a ball thrown sideways, because the force is constant and vertical', 'A straight line', 'A circle', 'A spiral'], e: 'Its horizontal speed is constant while it accelerates steadily towards the positive plate — the same maths as projectile motion.', h: 'Constant sideways force.' },
    uz: { p: 'Elektron dastasi gorizontal plastinkalar orasidagi fazoga gorizontal harakatlanib kiradi. Plastinkalar orasida uning yoʻli qanday shaklda?', o: ['Parabola, yonga otilgan toʻp kabi, chunki kuch oʻzgarmas va vertikal', 'Toʻgʻri chiziq', 'Aylana', 'Spiral'], e: 'Uning gorizontal tezligi oʻzgarmas, u esa musbat plastinkaga qarab bir tekis tezlanadi — otilgan jism harakati bilan bir xil matematika.', h: 'Oʻzgarmas yon kuch.' },
  },
  // 11
  {
    t: 'spot', a: 1, d: 3,
    en: { p: 'A student calculates the field between plates 5.0 mm apart connected to 100 V. Which line is wrong?', lines: ['E = V / d', 'd = 5.0 mm = 0.5 m', 'E = 100 / 0.5 = 200 V/m', 'A proton between the plates feels a force of 3.2 × 10⁻¹⁷ N'], e: '5.0 mm = 0.005 m, not 0.5 m. So E = 100 / 0.005 = 2.0 × 10⁴ V/m, a hundred times bigger.', h: 'How many metres is 5 mm?' },
    uz: { p: 'Oʻquvchi 100 V ga ulangan, bir-biridan 5.0 mm uzoqlikdagi plastinkalar orasidagi maydonni hisoblaydi. Qaysi qator notoʻgʻri?', lines: ['E = V / d', 'd = 5.0 mm = 0.5 m', 'E = 100 / 0.5 = 200 V/m', 'Plastinkalar orasidagi proton 3.2 × 10⁻¹⁷ N kuchni sezadi'], e: '5.0 mm = 0.005 m, 0.5 m emas. Demak E = 100 / 0.005 = 2.0 × 10⁴ V/m, yuz baravar katta.', h: '5 mm necha metr?' },
  },
  // 12
  {
    t: 'fill', a: 30000, u: 'V/m', d: 1,
    en: { p: 'Complete the sentence.', sen: 'Plates 5.0 cm apart with 1500 V between them produce a field of ___ V/m.', e: 'E = V / d = 1500 / 0.050 = 30 000 V/m.', h: 'E = V / d.' },
    uz: { p: 'Gapni toʻldiring.', sen: 'Bir-biridan 5.0 sm uzoqlikda, orasida 1500 V boʻlgan plastinkalar ___ V/m maydon hosil qiladi.', e: 'E = V / d = 1500 / 0.050 = 30 000 V/m.', h: 'E = V / d.' },
  },
  // 13
  {
    t: 'mcq', a: 0, d: 3,
    en: { p: 'In Millikan’s experiment, a charged oil drop is held still between horizontal plates. What does that tell you?', o: ['The upward electric force exactly balances the drop’s weight: qE = mg', 'The drop has no charge', 'There is no gravity between the plates', 'The field is zero'], e: 'From the balancing voltage and the drop’s mass, the charge q = mg / E can be found. Millikan found it was always a whole number of e.', h: 'Balanced forces.' },
    uz: { p: 'Milliken tajribasida zaryadlangan moy tomchisi gorizontal plastinkalar orasida qoʻzgʻalmas ushlab turiladi. Bu nimani aytadi?', o: ['Yuqoriga yoʻnalgan elektr kuch tomchi ogʻirligini aynan muvozanatlaydi: qE = mg', 'Tomchida zaryad yoʻq', 'Plastinkalar orasida ogʻirlik kuchi yoʻq', 'Maydon nolga teng'], e: 'Muvozanatlovchi kuchlanish va tomchi massasidan q = mg / E zaryadni topish mumkin. Milliken u doim e ning butun soni ekanini aniqladi.', h: 'Muvozanatlangan kuchlar.' },
  },
  // 14
  {
    t: 'num', a: 3.2e-19, u: 'C', d: 3, tol: 0.02,
    en: { p: 'An oil drop of mass 1.6 × 10⁻¹⁵ kg is held still in a field of 4.9 × 10⁴ V/m. What is its charge? (g = 9.8 N/kg)', s: ['qE = mg, so q = mg / E', '= 1.6 × 10⁻¹⁵ × 9.8 / 4.9 × 10⁴', '= 3.2 × 10⁻¹⁹ C'], e: 'Exactly 2e: the drop carries two extra electrons.', h: 'Balance the forces.' },
    uz: { p: 'Massasi 1.6 × 10⁻¹⁵ kg boʻlgan moy tomchisi 4.9 × 10⁴ V/m maydonda qoʻzgʻalmas ushlab turiladi. Uning zaryadi qancha? (g = 9.8 N/kg)', s: ['qE = mg, demak q = mg / E', '= 1.6 × 10⁻¹⁵ × 9.8 / 4.9 × 10⁴', '= 3.2 × 10⁻¹⁹ C'], e: 'Aynan 2e: tomchi ikkita ortiqcha elektron tashiydi.', h: 'Kuchlarni muvozanatlang.' },
  },
  // 15
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'A charged particle gains more kinetic energy crossing widely spaced plates than closely spaced plates at the same voltage.', e: 'False. The energy gained is qV, which depends only on the voltage. Wider plates mean a weaker field acting over a longer distance — the same work.', h: 'W = qV.' },
    uz: { p: 'Bir xil kuchlanishda zaryadlangan zarra keng joylashgan plastinkalarni kesib oʻtganda yaqin joylashganlaridan koʻproq kinetik energiya oladi.', e: 'Notoʻgʻri. Olingan energiya qV, u faqat kuchlanishga bogʻliq. Kengroq plastinkalar uzunroq masofada taʼsir qiluvchi kuchsizroq maydonni bildiradi — bir xil ish.', h: 'W = qV.' },
  },
  // 16
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why is the field between parallel plates not uniform near their edges?', o: ['The field lines bulge outwards at the edges, so the field there is weaker and curved', 'There is no field at the edges', 'The edges are uncharged', 'The field is stronger at the edges'], e: 'These “edge effects” are small if the plates are large compared with their separation; measurements are made in the middle.', h: 'Look at how the lines bend at the ends.' },
    uz: { p: 'Nima uchun parallel plastinkalar orasidagi maydon ularning chetlari yaqinida bir jinsli emas?', o: ['Maydon chiziqlari chetlarda tashqariga boʻrtadi, shuning uchun u yerda maydon kuchsizroq va egri', 'Chetlarda maydon yoʻq', 'Chetlar zaryadlanmagan', 'Chetlarda maydon kuchliroq'], e: 'Agar plastinkalar ular orasidagi masofaga nisbatan katta boʻlsa, bu “chet effektlari” kichik; oʻlchashlar oʻrtada bajariladi.', h: 'Chiziqlar uchlarda qanday egilishiga qarang.' },
  },
  // 17
  {
    t: 'num', a: 4.8e-16, u: 'N', d: 2,
    en: { p: 'A proton is between plates 2.0 mm apart with 6.0 V across them. What force acts on it? (e = 1.6 × 10⁻¹⁹ C)', s: ['E = V / d = 6.0 / 0.0020 = 3000 V/m', 'F = e E = 1.6 × 10⁻¹⁹ × 3000', '= 4.8 × 10⁻¹⁶ N'], e: 'Even a small battery gives a strong field when the plates are very close together.', h: 'Find E first.' },
    uz: { p: 'Proton orasida 6.0 V boʻlgan, bir-biridan 2.0 mm uzoqlikdagi plastinkalar orasida. Unga qanday kuch taʼsir qiladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['E = V / d = 6.0 / 0.0020 = 3000 V/m', 'F = e E = 1.6 × 10⁻¹⁹ × 3000', '= 4.8 × 10⁻¹⁶ N'], e: 'Plastinkalar bir-biriga juda yaqin boʻlganda hatto kichik batareya ham kuchli maydon beradi.', h: 'Avval E ni toping.' },
  },
  // 18
  {
    t: 'order', d: 2,
    en: { p: 'Put the steps for finding the speed of an electron accelerated across plates in order.', items: ['Note the potential difference V between the plates', 'Work done on the electron: W = eV', 'This becomes kinetic energy: ½mv² = eV', 'Rearrange: v = √(2eV / m)'], e: 'Energy methods avoid needing the plate separation or the time taken.', h: 'Voltage, work, kinetic energy, speed.' },
    uz: { p: 'Plastinkalar orasida tezlashtirilgan elektron tezligini topish bosqichlarini tartiblang.', items: ['Plastinkalar orasidagi potensiallar farqi V ni yozish', 'Elektron ustida bajarilgan ish: W = eV', 'Bu kinetik energiyaga aylanadi: ½mv² = eV', 'Ifodalash: v = √(2eV / m)'], e: 'Energiya usullari plastinkalar oraligʻi yoki sarflangan vaqtni bilish zaruratini yoʻqotadi.', h: 'Kuchlanish, ish, kinetik energiya, tezlik.' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A proton and an electron are released between the same pair of plates. How do the forces on them compare?', o: ['Equal in size and opposite in direction', 'The proton feels a much bigger force', 'The electron feels a much bigger force', 'Both feel no force'], e: 'They have the same size of charge, so F = eE is the same. The electron accelerates far more, though, because its mass is about 1800 times smaller.', h: 'Same size of charge.' },
    uz: { p: 'Proton va elektron bir xil plastinkalar juftligi orasiga qoʻyib yuboriladi. Ularga taʼsir qiluvchi kuchlar qanday solishtiriladi?', o: ['Kattaligi teng va yoʻnalishi qarama-qarshi', 'Proton ancha katta kuch sezadi', 'Elektron ancha katta kuch sezadi', 'Ikkalasi ham kuch sezmaydi'], e: 'Ularning zaryadi kattaligi bir xil, shuning uchun F = eE bir xil. Lekin elektron ancha koʻp tezlanadi, chunki uning massasi taxminan 1800 baravar kichik.', h: 'Zaryad kattaligi bir xil.' },
  },
  // 20
  {
    t: 'num', a: 30000, u: 'V/m', d: 2, practical: true, tol: 0.02,
    en: { p: 'Practical: you set up two metal plates 5.0 cm apart and connect them to a 1500 V supply. What field strength should exist between them, away from the edges?', s: ['E = V / d', '= 1500 / 0.050', '= 3.0 × 10⁴ V/m'], e: 'A field probe in the middle should read close to this; near the edges it reads less.', h: 'E = V / d.' },
    uz: { p: 'Amaliy: bir-biridan 5.0 sm uzoqlikda ikkita metall plastinka oʻrnatib, ularni 1500 V manbaga ulaysiz. Ular orasida, chetlardan uzoqda qanday maydon kuchlanganligi boʻlishi kerak?', s: ['E = V / d', '= 1500 / 0.050', '= 3.0 × 10⁴ V/m'], e: 'Oʻrtadagi maydon zondi bunga yaqin koʻrsatishi kerak; chetlar yaqinida u kamroq koʻrsatadi.', h: 'E = V / d.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: which safety step is essential when working with a 1500 V supply connected to plates?', o: ['Use a supply with a high internal resistance (current-limited) and never touch the plates while it is switched on', 'Wear gloves made of metal', 'Touch the plates to check they are charged', 'Use bare wires so you can see the connections'], e: 'Laboratory EHT supplies limit the current to a safe level, but you should still switch off before adjusting anything.', h: 'High voltage needs care.' },
    uz: { p: 'Amaliy: plastinkalarga ulangan 1500 V manba bilan ishlashda qaysi xavfsizlik chorasi zarur?', o: ['Ichki qarshiligi katta (toki cheklangan) manbadan foydalanish va u yoqilganda hech qachon plastinkalarga tegmaslik', 'Metall qoʻlqop kiyish', 'Plastinkalar zaryadlanganini tekshirish uchun ularga tegish', 'Ulanishlarni koʻrish uchun yalangʻoch simlardan foydalanish'], e: 'Laboratoriya yuqori kuchlanishli manbalari tokni xavfsiz darajagacha cheklaydi, lekin baribir biror narsani sozlashdan oldin oʻchirish kerak.', h: 'Yuqori kuchlanish ehtiyotkorlikni talab qiladi.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'Electric field lines between parallel plates point from the positive plate to the negative plate.', e: 'True. They show the direction of the force on a positive test charge.', h: 'Positive to negative.' },
    uz: { p: 'Parallel plastinkalar orasidagi elektr maydon chiziqlari musbat plastinkadan manfiy plastinkaga yoʻnalgan.', e: 'Toʻgʻri. Ular musbat sinov zaryadiga taʼsir qiluvchi kuch yoʻnalishini koʻrsatadi.', h: 'Musbatdan manfiyga.' },
  },
  // 23
  {
    t: 'num', a: 2, u: '', d: 2,
    en: { p: 'An oil drop with charge 3.2 × 10⁻¹⁹ C is balanced between plates. How many electron charges does it carry? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = q / e', '= 3.2 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹', '= 2'], e: 'Millikan never found a drop with a fraction of e — evidence that charge is quantised.', h: 'n = q / e.' },
    uz: { p: '3.2 × 10⁻¹⁹ C zaryadli moy tomchisi plastinkalar orasida muvozanatlangan. U nechta elektron zaryadini tashiydi? (e = 1.6 × 10⁻¹⁹ C)', s: ['n = q / e', '= 3.2 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹', '= 2'], e: 'Milliken hech qachon e ning bir qismiga ega tomchi topmagan — zaryad kvantlanganining dalili.', h: 'n = q / e.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The voltage across a pair of plates is doubled. What happens to the force on a charge between them?', o: ['It doubles', 'It halves', 'It stays the same', 'It quadruples'], e: 'E = V/d doubles, and F = qE doubles with it.', h: 'F ∝ E ∝ V.' },
    uz: { p: 'Plastinkalar juftligidagi kuchlanish ikki baravar oshiriladi. Ular orasidagi zaryadga taʼsir qiluvchi kuchga nima boʻladi?', o: ['U ikki baravar ortadi', 'U ikki baravar kamayadi', 'U oʻzgarmaydi', 'U toʻrt baravar ortadi'], e: 'E = V/d ikki baravar ortadi va F = qE ham u bilan birga ikki baravar ortadi.', h: 'F ∝ E ∝ V.' },
  },
  // 25
  {
    t: 'num', a: 1.6e-16, u: 'J', d: 2,
    en: { p: 'How much work is done on a proton moved from the positive to the negative plate across 1000 V? (e = 1.6 × 10⁻¹⁹ C)', s: ['W = q V', '= 1.6 × 10⁻¹⁹ × 1000', '= 1.6 × 10⁻¹⁶ J'], e: 'This equals the kinetic energy the proton gains if it starts from rest.', h: 'W = qV.' },
    uz: { p: 'Protonni 1000 V orqali musbat plastinkadan manfiy plastinkaga oʻtkazishda qancha ish bajariladi? (e = 1.6 × 10⁻¹⁹ C)', s: ['W = q V', '= 1.6 × 10⁻¹⁹ × 1000', '= 1.6 × 10⁻¹⁶ J'], e: 'Bu proton tinch holatdan boshlasa oladigan kinetik energiyaga teng.', h: 'W = qV.' },
  },
  // 26
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'The path of a charged particle fired sideways into a uniform electric field is mathematically the same as that of a ball thrown horizontally.', e: 'True. Both feel a constant force at right angles to their starting velocity, so both follow a parabola.', h: 'Constant force, sideways start.' },
    uz: { p: 'Bir jinsli elektr maydonga yonga otilgan zaryadlangan zarra yoʻli gorizontal otilgan toʻp yoʻli bilan matematik jihatdan bir xil.', e: 'Toʻgʻri. Ikkalasi ham boshlangʻich tezligiga perpendikulyar oʻzgarmas kuchni sezadi, shuning uchun ikkalasi parabola boʻylab harakatlanadi.', h: 'Oʻzgarmas kuch, yonga boshlanish.' },
  },
]);

export const eUniformField: Lesson = {
  id: 'e-uniform-field',
  title: 'Uniform Electric Fields',
  tagline: 'The even field between parallel plates',
  level: 3,
  hook: 'In 1909 Robert Millikan held tiny oil drops perfectly still in mid-air between two metal plates, and from them weighed the charge of a single electron. How can an electric field hold up a falling drop?',
  teaser: 'Next time: how capacitors fill and empty with charge.',
  concepts: [
    { heading: 'A uniform field', body: 'Between two parallel plates with a potential difference V, the field is **uniform** — the same everywhere (away from the edges): **E = V / d**. Field lines are straight, parallel and evenly spaced, pointing from + to −.' },
    { heading: 'Force and acceleration', body: 'A charge q feels a **constant force F = qE**, so it accelerates steadily: **a = qE / m**. Electrons are pushed towards the positive plate. Because the force is constant, a particle fired sideways follows a **parabola**.' },
    { heading: 'Energy', body: 'Crossing a potential difference V, a charge gains energy **W = qV** whatever the plate separation. An electron accelerated through 2000 V gains 3.2 × 10⁻¹⁶ J and reaches about 2.6 × 10⁷ m/s.' },
    { heading: 'Millikan’s experiment', body: 'A charged oil drop held still has **qE = mg**. Measuring E and m gives q — always a whole number of **e = 1.6 × 10⁻¹⁹ C**. This showed that charge is **quantised**.' },
  ],
  formulas: [
    {
      name: 'Uniform field between plates',
      expr: 'E = V / d',
      vars: [
        { sym: 'E', meaning: 'electric field strength', unit: 'V/m (= N/C)' },
        { sym: 'V', meaning: 'potential difference between the plates', unit: 'V' },
        { sym: 'd', meaning: 'plate separation', unit: 'm' },
      ],
      note: 'Force F = qE; energy gained W = qV; balance condition qE = mg.',
    },
  ],
  visual: { kind: 'capacitor', caption: 'Two parallel plates with opposite charges. Between them the field lines are straight and evenly spaced: a uniform field.' },
  worked: {
    title: 'An electron between plates',
    steps: ['V = 2000 V, d = 0.040 m: E = 5.0 × 10⁴ V/m', 'F = eE = 8.0 × 10⁻¹⁵ N; a = F / m ≈ 8.8 × 10¹⁵ m/s²', 'Energy gained crossing the gap: eV = 3.2 × 10⁻¹⁶ J', 'Final speed v = √(2eV/m) ≈ 2.65 × 10⁷ m/s'],
  },
  objectives: ['Describe the uniform field between parallel plates and use E = V/d', 'Calculate forces, accelerations and energies of charges in a uniform field', 'Explain Millikan’s oil-drop experiment and the quantisation of charge'],
  realWorld: 'Inkjet printers, electron microscopes and the mass spectrometers used in drug testing all steer charged particles with uniform fields between parallel plates.',
  questions: ufQs.questions,
  review: ['E = V / d; uniform between parallel plates.', 'F = qE; a = qE / m; electrons move towards +.', 'Energy gained W = qV.', 'Millikan: qE = mg; charge comes in multiples of e.'],
};

export const eUniformFieldUz: LessonPack = {
  c: [
    ['Bir jinsli maydon', 'Potensiallar farqi V boʻlgan ikki parallel plastinka orasida maydon **bir jinsli** — hamma joyda (chetlardan uzoqda) bir xil: **E = V / d**. Maydon chiziqlari toʻgʻri, parallel va bir tekis joylashgan, + dan − ga yoʻnalgan.'],
    ['Kuch va tezlanish', 'q zaryad **oʻzgarmas F = qE kuchni** sezadi, shuning uchun u bir tekis tezlanadi: **a = qE / m**. Elektronlar musbat plastinkaga qarab itariladi. Kuch oʻzgarmas boʻlgani uchun yonga otilgan zarra **parabola** boʻylab harakatlanadi.'],
    ['Energiya', 'V potensiallar farqini kesib oʻtib, zaryad plastinkalar oraligʻidan qatʼi nazar **W = qV** energiya oladi. 2000 V orqali tezlashtirilgan elektron 3.2 × 10⁻¹⁶ J oladi va taxminan 2.6 × 10⁷ m/s ga erishadi.'],
    ['Milliken tajribasi', 'Qoʻzgʻalmas ushlab turilgan zaryadlangan moy tomchisi uchun **qE = mg**. E va m ni oʻlchash q ni beradi — doim **e = 1.6 × 10⁻¹⁹ C** ning butun soni. Bu zaryad **kvantlanganini** koʻrsatdi.'],
  ],
  f: [{ n: 'Plastinkalar orasidagi bir jinsli maydon', v: ['elektr maydon kuchlanganligi', 'plastinkalar orasidagi potensiallar farqi', 'plastinkalar oraligʻi'], note: 'Kuch F = qE; olingan energiya W = qV; muvozanat sharti qE = mg.' }],
  cap: 'Qarama-qarshi zaryadlangan ikki parallel plastinka. Ular orasida maydon chiziqlari toʻgʻri va bir tekis joylashgan: bir jinsli maydon.',
  w: { t: 'Plastinkalar orasidagi elektron', s: ['V = 2000 V, d = 0.040 m: E = 5.0 × 10⁴ V/m', 'F = eE = 8.0 × 10⁻¹⁵ N; a = F / m ≈ 8.8 × 10¹⁵ m/s²', 'Oraliqni kesib oʻtishda olingan energiya: eV = 3.2 × 10⁻¹⁶ J', 'Oxirgi tezlik v = √(2eV/m) ≈ 2.65 × 10⁷ m/s'] },
  obj: ['Parallel plastinkalar orasidagi bir jinsli maydonni tavsiflash va E = V/d dan foydalanish', 'Bir jinsli maydondagi zaryadlarning kuchlari, tezlanishlari va energiyalarini hisoblash', 'Millikenning moy tomchisi tajribasini va zaryadning kvantlanishini tushuntirish'],
  rw: 'Siyohli printerlar, elektron mikroskoplar va dori tekshiruvida ishlatiladigan mass-spektrometrlar zaryadlangan zarralarni parallel plastinkalar orasidagi bir jinsli maydonlar bilan yoʻnaltiradi.',
  r: ['E = V / d; parallel plastinkalar orasida bir jinsli.', 'F = qE; a = qE / m; elektronlar + ga qarab harakatlanadi.', 'Olingan energiya W = qV.', 'Milliken: qE = mg; zaryad e ning karralilari bilan keladi.'],
  hk: '1909 yilda Robert Milliken mayda moy tomchilarini ikki metall plastinka orasida havoda mutlaqo qoʻzgʻalmas ushlab turdi va ulardan bitta elektron zaryadini “tortdi”. Elektr maydon tushayotgan tomchini qanday ushlab tura oladi?',
  tz: 'Keyingi safar: kondensatorlar zaryad bilan qanday toʻladi va boʻshaydi.',
  q: ufQs.uz,
};

// ─────────────────────────────── Charging and Discharging Capacitors ───────────────────────────────

const ccQs = bank('e-cap-charging', [
  // 1
  {
    t: 'mcq', a: 0, d: 1,
    en: { p: 'A charged capacitor discharges through a resistor. How does the current change with time?', o: ['It starts at its largest value and falls more and more slowly towards zero', 'It stays constant until the capacitor is empty', 'It rises steadily', 'It falls to zero instantly'], e: 'As charge leaves, the voltage falls, so the current (V/R) falls too — an exponential decay.', h: 'Less charge, less voltage, less current.' },
    uz: { p: 'Zaryadlangan kondensator rezistor orqali razryadlanadi. Tok vaqt bilan qanday oʻzgaradi?', o: ['U eng katta qiymatidan boshlanib, nolga qarab tobora sekinroq kamayadi', 'Kondensator boʻshaguncha u oʻzgarmas qoladi', 'U bir tekis ortadi', 'U bir zumda nolga tushadi'], e: 'Zaryad chiqib ketgan sari kuchlanish kamayadi, shuning uchun tok (V/R) ham kamayadi — eksponensial soʻnish.', h: 'Kamroq zaryad, kamroq kuchlanish, kamroq tok.' },
  },
  // 2
  {
    t: 'num', a: 1, u: 's', d: 2,
    en: { p: 'A 100 μF capacitor discharges through a 10 kΩ resistor. What is the time constant?', s: ['τ = R C', '= 10 000 × 100 × 10⁻⁶', '= 1 s'], e: 'The time constant sets the timescale: after one τ the charge has fallen to about 37%.', h: 'τ = RC.' },
    uz: { p: '100 μF kondensator 10 kΩ rezistor orqali razryadlanadi. Vaqt doimiysi qancha?', s: ['τ = R C', '= 10 000 × 100 × 10⁻⁶', '= 1 s'], e: 'Vaqt doimiysi vaqt miqyosini belgilaydi: bitta τ dan keyin zaryad taxminan 37% gacha tushadi.', h: 'τ = RC.' },
  },
  // 3
  {
    t: 'num', a: 184, u: 'μC', d: 2, tol: 0.02,
    en: { p: 'The capacitor starts with 500 μC. How much charge is left after one time constant? (Q = Q₀ e^(−t/RC))', s: ['Q = 500 × e^(−1)', '= 500 × 0.368', '≈ 184 μC'], e: 'After each time constant the charge is multiplied by 0.368 (1/e).', h: 'e⁻¹ ≈ 0.368.' },
    uz: { p: 'Kondensator 500 μC bilan boshlanadi. Bitta vaqt doimiysidan keyin qancha zaryad qoladi? (Q = Q₀ e^(−t/RC))', s: ['Q = 500 × e^(−1)', '= 500 × 0.368', '≈ 184 μC'], e: 'Har bir vaqt doimiysidan keyin zaryad 0.368 (1/e) ga koʻpaytiriladi.', h: 'e⁻¹ ≈ 0.368.' },
  },
  // 4
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'After one time constant, a discharging capacitor still holds about 37% of its starting charge.', e: 'True. e⁻¹ ≈ 0.37. After two time constants about 13.5% remains, after three about 5%.', h: 'e⁻¹ ≈ 0.37.' },
    uz: { p: 'Bitta vaqt doimiysidan keyin razryadlanayotgan kondensatorda hali ham boshlangʻich zaryadining taxminan 37% i boʻladi.', e: 'Toʻgʻri. e⁻¹ ≈ 0.37. Ikki vaqt doimiysidan keyin taxminan 13.5%, uchtasidan keyin taxminan 5% qoladi.', h: 'e⁻¹ ≈ 0.37.' },
  },
  // 5
  {
    t: 'num', a: 13.5, u: '%', d: 2, tol: 0.02,
    en: { p: 'What percentage of its charge does a discharging capacitor keep after two time constants?', s: ['Fraction = e^(−2)', '= 0.135', '= 13.5%'], e: 'Each time constant multiplies by 0.368: 0.368 × 0.368 ≈ 0.135.', h: 'Fraction = e⁻².' },
    uz: { p: 'Razryadlanayotgan kondensator ikki vaqt doimiysidan keyin zaryadining necha foizini saqlaydi?', s: ['Ulush = e^(−2)', '= 0.135', '= 13.5%'], e: 'Har bir vaqt doimiysi 0.368 ga koʻpaytiradi: 0.368 × 0.368 ≈ 0.135.', h: 'Ulush = e⁻².' },
  },
  // 6
  {
    t: 'num', a: 1.2, u: 'mA', d: 2,
    en: { p: 'A capacitor charged to 12 V starts to discharge through a 10 kΩ resistor. What is the initial current?', s: ['I₀ = V₀ / R', '= 12 / 10 000 = 0.0012 A', '= 1.2 mA'], e: 'At the very start, the capacitor behaves like a 12 V battery driving current through the resistor.', h: 'I = V / R.' },
    uz: { p: '12 V gacha zaryadlangan kondensator 10 kΩ rezistor orqali razryadlana boshlaydi. Boshlangʻich tok qancha?', s: ['I₀ = V₀ / R', '= 12 / 10 000 = 0.0012 A', '= 1.2 mA'], e: 'Eng boshida kondensator rezistor orqali tok haydayotgan 12 V batareya kabi ishlaydi.', h: 'I = V / R.' },
  },
  // 7
  {
    t: 'num', a: 7.58, u: 'V', d: 3, tol: 0.02,
    en: { p: 'An uncharged capacitor is charged from a 12 V supply through a resistor. What is its voltage after one time constant? (V = V₀(1 − e^(−t/RC)))', s: ['V = 12 × (1 − e^(−1))', '= 12 × 0.632', '≈ 7.58 V'], e: 'When charging, it reaches 63% of the final voltage after one time constant.', h: '1 − 0.368 = 0.632.' },
    uz: { p: 'Zaryadlanmagan kondensator 12 V manbadan rezistor orqali zaryadlanadi. Bitta vaqt doimiysidan keyin uning kuchlanishi qancha? (V = V₀(1 − e^(−t/RC)))', s: ['V = 12 × (1 − e^(−1))', '= 12 × 0.632', '≈ 7.58 V'], e: 'Zaryadlanishda u bitta vaqt doimiysidan keyin oxirgi kuchlanishning 63% iga yetadi.', h: '1 − 0.368 = 0.632.' },
  },
  // 8
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why does charging slow down as a capacitor fills up?', o: ['As its voltage rises, the voltage left across the resistor falls, so the charging current falls', 'The resistor heats up and stops conducting', 'The supply voltage falls', 'Electrons get tired'], e: 'The current is (V_supply − V_capacitor) / R. As the capacitor’s voltage approaches the supply’s, the difference — and the current — shrinks.', h: 'What drives the charging current?' },
    uz: { p: 'Nima uchun kondensator toʻlgan sari zaryadlanish sekinlashadi?', o: ['Uning kuchlanishi ortgan sari rezistorda qolgan kuchlanish kamayadi, shuning uchun zaryadlash toki kamayadi', 'Rezistor qizib, oʻtkazishdan toʻxtaydi', 'Manba kuchlanishi pasayadi', 'Elektronlar charchaydi'], e: 'Tok (V_manba − V_kondensator) / R. Kondensator kuchlanishi manbanikiga yaqinlashgan sari farq — va tok — kichrayadi.', h: 'Zaryadlash tokini nima haydaydi?' },
  },
  // 9
  {
    t: 'num', a: 0.69, u: 's', d: 2, tol: 0.02,
    en: { p: 'How long does it take for the charge on that capacitor (R = 10 kΩ, C = 100 μF) to fall to half? (t½ = 0.69 RC)', s: ['t½ = 0.69 × R C', '= 0.69 × 1.0 s', '= 0.69 s'], e: 'Like radioactive decay, every 0.69 s the charge halves again.', h: 'RC = 1.0 s.' },
    uz: { p: 'Oʻsha kondensatordagi zaryad (R = 10 kΩ, C = 100 μF) yarmigacha tushishi uchun qancha vaqt kerak? (t½ = 0.69 RC)', s: ['t½ = 0.69 × R C', '= 0.69 × 1.0 s', '= 0.69 s'], e: 'Radioaktiv yemirilish kabi, har 0.69 s da zaryad yana ikki baravar kamayadi.', h: 'RC = 1.0 s.' },
  },
  // 10
  {
    t: 'match', d: 2,
    en: { p: 'Match each graph with its shape.', pairs: [['Charge against time while discharging', 'exponential decay towards zero'], ['Voltage against time while charging', 'rises quickly then levels off at the supply voltage'], ['Current against time while charging', 'exponential decay from its largest value'], ['ln V against time while discharging', 'straight line with gradient −1/RC']], e: 'Taking logarithms turns the exponential decay into a straight line, which makes RC easy to measure.', h: 'Decay, rise, decay, straight line.' },
    uz: { p: 'Har bir grafikni uning shakli bilan moslang.', pairs: [['Razryadlanishda zaryadning vaqtga bogʻliqligi', 'nolga qarab eksponensial soʻnish'], ['Zaryadlanishda kuchlanishning vaqtga bogʻliqligi', 'tez oʻsadi, soʻng manba kuchlanishida tekislanadi'], ['Zaryadlanishda tokning vaqtga bogʻliqligi', 'eng katta qiymatidan eksponensial soʻnish'], ['Razryadlanishda ln V ning vaqtga bogʻliqligi', 'qiyaligi −1/RC boʻlgan toʻgʻri chiziq']], e: 'Logarifm olish eksponensial soʻnishni toʻgʻri chiziqqa aylantiradi, bu RC ni oʻlchashni osonlashtiradi.', h: 'Soʻnish, oʻsish, soʻnish, toʻgʻri chiziq.' },
  },
  // 11
  {
    t: 'spot', a: 2, d: 3,
    en: { p: 'A student describes a 100 μF capacitor discharging through 10 kΩ. Which line is wrong?', lines: ['The time constant is RC = 1.0 s', 'After 1.0 s the charge has fallen to about 37%', 'After 2.0 s the capacitor is completely empty', 'The current falls in the same way as the charge'], e: 'After 2τ about 13.5% remains. In theory an exponential decay never reaches zero; in practice it is negligible after about 5τ.', h: 'Does exponential decay reach zero?' },
    uz: { p: 'Oʻquvchi 10 kΩ orqali razryadlanayotgan 100 μF kondensatorni tasvirlaydi. Qaysi qator notoʻgʻri?', lines: ['Vaqt doimiysi RC = 1.0 s', '1.0 s dan keyin zaryad taxminan 37% gacha tushgan', '2.0 s dan keyin kondensator butunlay boʻsh', 'Tok zaryad bilan bir xil tarzda kamayadi'], e: '2τ dan keyin taxminan 13.5% qoladi. Nazariy jihatdan eksponensial soʻnish hech qachon nolga yetmaydi; amalda taxminan 5τ dan keyin u ahamiyatsiz.', h: 'Eksponensial soʻnish nolga yetadimi?' },
  },
  // 12
  {
    t: 'order', d: 2,
    en: { p: 'Put the stages of a capacitor discharging through a resistor in order.', items: ['The capacitor is fully charged and the switch is closed', 'A large current flows at first', 'Charge leaves, so the voltage across the capacitor falls', 'The current falls as the voltage falls', 'Both approach zero after several time constants'], e: 'Each stage feeds the next: less charge → less voltage → less current → slower loss of charge.', h: 'Charged, big current, voltage falls, current falls, near zero.' },
    uz: { p: 'Rezistor orqali razryadlanayotgan kondensator bosqichlarini tartiblang.', items: ['Kondensator toʻliq zaryadlangan va kalit yopiladi', 'Avval katta tok oqadi', 'Zaryad chiqib ketadi, shuning uchun kondensatordagi kuchlanish kamayadi', 'Kuchlanish kamaygan sari tok kamayadi', 'Bir necha vaqt doimiysidan keyin ikkalasi ham nolga yaqinlashadi'], e: 'Har bir bosqich keyingisini taʼminlaydi: kamroq zaryad → kamroq kuchlanish → kamroq tok → zaryadning sekinroq yoʻqolishi.', h: 'Zaryadlangan, katta tok, kuchlanish tushadi, tok tushadi, nolga yaqin.' },
  },
  // 13
  {
    t: 'fill', a: 10, u: 's', d: 1,
    en: { p: 'Complete the sentence.', sen: 'A 5.0 μF capacitor and a 2.0 MΩ resistor have a time constant of ___ s.', e: 'τ = RC = 2.0 × 10⁶ × 5.0 × 10⁻⁶ = 10 s.', h: 'τ = RC.' },
    uz: { p: 'Gapni toʻldiring.', sen: '5.0 μF kondensator va 2.0 MΩ rezistorning vaqt doimiysi ___ s.', e: 'τ = RC = 2.0 × 10⁶ × 5.0 × 10⁻⁶ = 10 s.', h: 'τ = RC.' },
  },
  // 14
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'The resistor in a discharge circuit is replaced with one of twice the resistance. What happens?', o: ['The capacitor discharges more slowly: the time constant doubles', 'It discharges twice as fast', 'Nothing changes', 'It cannot discharge at all'], e: 'A bigger resistance lets less current flow, so the charge drains away more slowly. τ = RC doubles.', h: 'τ = RC.' },
    uz: { p: 'Razryad zanjiridagi rezistor ikki baravar katta qarshilikli rezistor bilan almashtiriladi. Nima sodir boʻladi?', o: ['Kondensator sekinroq razryadlanadi: vaqt doimiysi ikki baravar ortadi', 'U ikki baravar tez razryadlanadi', 'Hech narsa oʻzgarmaydi', 'U umuman razryadlana olmaydi'], e: 'Kattaroq qarshilik kamroq tok oʻtkazadi, shuning uchun zaryad sekinroq oqib ketadi. τ = RC ikki baravar ortadi.', h: 'τ = RC.' },
  },
  // 15
  {
    t: 'num', a: 73.6, u: 'μC', d: 3, tol: 0.02,
    en: { p: 'A capacitor holding 200 μC discharges through a circuit with RC = 3.0 s. How much charge is left after 3.0 s?', s: ['Q = Q₀ e^(−t/RC) = 200 × e^(−3.0/3.0)', '= 200 × e^(−1) = 200 × 0.368', '≈ 73.6 μC'], e: 't equals RC, so this is exactly one time constant: 36.8% remains.', h: 't / RC = 1.' },
    uz: { p: '200 μC zaryadli kondensator RC = 3.0 s boʻlgan zanjir orqali razryadlanadi. 3.0 s dan keyin qancha zaryad qoladi?', s: ['Q = Q₀ e^(−t/RC) = 200 × e^(−3.0/3.0)', '= 200 × e^(−1) = 200 × 0.368', '≈ 73.6 μC'], e: 't RC ga teng, demak bu aynan bitta vaqt doimiysi: 36.8% qoladi.', h: 't / RC = 1.' },
  },
  // 16
  {
    t: 'tf', a: true, d: 2,
    en: { p: 'In practice a capacitor is regarded as fully discharged after about five time constants.', e: 'True. e⁻⁵ ≈ 0.0067, so less than 1% of the charge remains.', h: 'Fraction = e⁻⁵.' },
    uz: { p: 'Amalda kondensator taxminan beshta vaqt doimiysidan keyin toʻliq razryadlangan deb hisoblanadi.', e: 'Toʻgʻri. e⁻⁵ ≈ 0.0067, demak zaryadning 1% idan kami qoladi.', h: 'Ulush = e⁻⁵.' },
  },
  // 17
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'How does a camera flash use a capacitor?', o: ['The capacitor charges slowly from the battery, then discharges very quickly through the flash tube to give a brief, bright burst', 'The capacitor makes the battery last forever', 'The capacitor slows the flash down', 'The capacitor turns light into electricity'], e: 'Charging through a large resistance takes seconds; discharging through the low-resistance tube takes about a thousandth of a second, so the power is huge.', h: 'Slow in, fast out.' },
    uz: { p: 'Kamera chaqnagichi kondensatordan qanday foydalanadi?', o: ['Kondensator batareyadan sekin zaryadlanadi, soʻng chaqnash trubkasi orqali juda tez razryadlanib, qisqa, yorqin chaqnash beradi', 'Kondensator batareyani abadiy ishlatadi', 'Kondensator chaqnashni sekinlashtiradi', 'Kondensator yorugʻlikni elektrga aylantiradi'], e: 'Katta qarshilik orqali zaryadlash soniyalar oladi; kichik qarshilikli trubka orqali razryadlash taxminan mingdan bir soniya oladi, shuning uchun quvvat ulkan.', h: 'Sekin kiradi, tez chiqadi.' },
  },
  // 18
  {
    t: 'num', a: 0.44, u: 'J', d: 2,
    en: { p: 'A 2200 μF capacitor is charged to 20 V. How much energy does it store? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 2200 × 10⁻⁶ × 20²', '= 0.44 J'], e: 'All of this energy is released as the capacitor discharges, mostly as heat in the resistor.', h: 'E = ½CV².' },
    uz: { p: '2200 μF kondensator 20 V gacha zaryadlangan. U qancha energiya saqlaydi? (E = ½ C V²)', s: ['E = ½ C V²', '= 0.5 × 2200 × 10⁻⁶ × 20²', '= 0.44 J'], e: 'Kondensator razryadlanganda bu energiyaning hammasi, asosan rezistorda issiqlik sifatida ajraladi.', h: 'E = ½CV².' },
  },
  // 19
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'Why are capacitor–resistor circuits used as timers, for example in the delay of car windscreen wipers?', o: ['The time to charge or discharge to a set voltage depends only on RC, so choosing R sets the delay', 'Capacitors keep perfect time like a quartz clock', 'Resistors count seconds', 'The wipers need a high voltage'], e: 'Turning a variable resistor changes RC and so changes the delay between wipes.', h: 'τ = RC sets the timescale.' },
    uz: { p: 'Nima uchun kondensator–rezistor zanjirlari taymer sifatida, masalan, avtomobil oyna tozalagichlarining kechikishida ishlatiladi?', o: ['Belgilangan kuchlanishgacha zaryadlanish yoki razryadlanish vaqti faqat RC ga bogʻliq, shuning uchun R ni tanlash kechikishni belgilaydi', 'Kondensatorlar kvars soat kabi aniq vaqt koʻrsatadi', 'Rezistorlar soniyalarni sanaydi', 'Tozalagichlarga yuqori kuchlanish kerak'], e: 'Oʻzgaruvchan rezistorni burash RC ni va shu bilan tozalashlar orasidagi kechikishni oʻzgartiradi.', h: 'τ = RC vaqt miqyosini belgilaydi.' },
  },
  // 20
  {
    t: 'num', a: 100, u: 'kΩ', d: 3, practical: true, tol: 0.03,
    en: { p: 'Practical: a 470 μF capacitor charged to 6.0 V discharges through an unknown resistor. A data logger shows the voltage falls to 2.2 V (about 37%) after 47 s. What is the resistance?', s: ['Falling to 37% takes one time constant: RC = 47 s', 'R = 47 / 470 × 10⁻⁶ = 1.0 × 10⁵ Ω', 'R = 100 kΩ'], e: 'Timing the fall to 37% (or the half-life) is a quick way to measure an unknown R or C.', h: '37% means one time constant.' },
    uz: { p: 'Amaliy: 6.0 V gacha zaryadlangan 470 μF kondensator nomaʼlum rezistor orqali razryadlanadi. Maʼlumot yozgich kuchlanish 47 s dan keyin 2.2 V gacha (taxminan 37%) tushishini koʻrsatadi. Qarshilik qancha?', s: ['37% gacha tushish bitta vaqt doimiysini oladi: RC = 47 s', 'R = 47 / 470 × 10⁻⁶ = 1.0 × 10⁵ Ω', 'R = 100 kΩ'], e: '37% gacha (yoki yarim yemirilish davrigacha) tushishni vaqtlash nomaʼlum R yoki C ni oʻlchashning tezkor usuli.', h: '37% bitta vaqt doimiysini bildiradi.' },
  },
  // 21
  {
    t: 'mcq', a: 0, d: 3, practical: true,
    en: { p: 'Practical: to get the most reliable value of RC from many voltage readings, what should you plot?', o: ['ln V against t: a straight line with gradient −1/RC', 'V against t, and read off one point', 'V² against t', 't against R'], e: 'A straight line uses all the readings in a line of best fit, averaging out errors in any single point.', h: 'Make the graph straight.' },
    uz: { p: 'Amaliy: koʻp kuchlanish oʻlchashlaridan RC ning eng ishonchli qiymatini olish uchun nima chizish kerak?', o: ['ln V ning t ga bogʻliqligi: qiyaligi −1/RC boʻlgan toʻgʻri chiziq', 'V ning t ga bogʻliqligi va bitta nuqtani oʻqish', 'V² ning t ga bogʻliqligi', 't ning R ga bogʻliqligi'], e: 'Toʻgʻri chiziq eng yaxshi chiziqda barcha oʻlchashlardan foydalanadi va har qanday bitta nuqtadagi xatolarni oʻrtachalashtiradi.', h: 'Grafikni toʻgʻri qiling.' },
  },
  // 22
  {
    t: 'tf', a: true, d: 1,
    en: { p: 'When a capacitor starts charging, the current is at its largest.', e: 'True. At first the capacitor has no voltage, so the whole supply voltage is across the resistor.', h: 'Empty capacitor, full voltage on R.' },
    uz: { p: 'Kondensator zaryadlana boshlaganda tok eng katta boʻladi.', e: 'Toʻgʻri. Avvaliga kondensatorda kuchlanish yoʻq, shuning uchun butun manba kuchlanishi rezistorda.', h: 'Boʻsh kondensator, R da toʻliq kuchlanish.' },
  },
  // 23
  {
    t: 'num', a: 0.67, u: '%', d: 3, tol: 0.03,
    en: { p: 'What percentage of its charge remains on a discharging capacitor after five time constants?', s: ['Fraction = e^(−5)', '≈ 0.0067', '≈ 0.67%'], e: 'Less than one percent — effectively empty for most purposes.', h: 'Fraction = e⁻⁵.' },
    uz: { p: 'Beshta vaqt doimiysidan keyin razryadlanayotgan kondensatorda zaryadining necha foizi qoladi?', s: ['Ulush = e^(−5)', '≈ 0.0067', '≈ 0.67%'], e: 'Bir foizdan kam — koʻp maqsadlar uchun amalda boʻsh.', h: 'Ulush = e⁻⁵.' },
  },
  // 24
  {
    t: 'mcq', a: 0, d: 2,
    en: { p: 'A larger capacitor (same resistor, same starting voltage) is used. How does the discharge change?', o: ['It holds more charge and takes longer to discharge: τ = RC is larger', 'It discharges faster', 'It holds less charge', 'Nothing changes'], e: 'More charge must flow out through the same resistance, so the process takes longer.', h: 'τ = RC.' },
    uz: { p: 'Kattaroq kondensator (bir xil rezistor, bir xil boshlangʻich kuchlanish) ishlatiladi. Razryad qanday oʻzgaradi?', o: ['U koʻproq zaryad saqlaydi va razryadlanishi uzoqroq davom etadi: τ = RC kattaroq', 'U tezroq razryadlanadi', 'U kamroq zaryad saqlaydi', 'Hech narsa oʻzgarmaydi'], e: 'Bir xil qarshilik orqali koʻproq zaryad chiqib ketishi kerak, shuning uchun jarayon uzoqroq davom etadi.', h: 'τ = RC.' },
  },
  // 25
  {
    t: 'num', a: 32.6, u: 's', d: 2, tol: 0.02,
    en: { p: 'A circuit has RC = 47 s. How long does it take for the capacitor’s voltage to halve? (t½ = 0.693 RC)', s: ['t½ = 0.693 × R C', '= 0.693 × 47', '≈ 32.6 s'], e: 'The half-life is about 69% of the time constant.', h: 't½ = 0.693 RC.' },
    uz: { p: 'Zanjirda RC = 47 s. Kondensator kuchlanishi ikki baravar kamayishi uchun qancha vaqt kerak? (t½ = 0.693 RC)', s: ['t½ = 0.693 × R C', '= 0.693 × 47', '≈ 32.6 s'], e: 'Yarim yemirilish davri vaqt doimiysining taxminan 69% i.', h: 't½ = 0.693 RC.' },
  },
  // 26
  {
    t: 'tf', a: false, d: 2,
    en: { p: 'The time constant RC is the time taken for the charge on a discharging capacitor to fall to half its starting value.', e: 'False. In one time constant the charge falls to about 37% (1/e). Halving takes 0.69 RC.', h: '37% or 50%?' },
    uz: { p: 'RC vaqt doimiysi — razryadlanayotgan kondensatordagi zaryad boshlangʻich qiymatining yarmigacha tushishi uchun ketadigan vaqt.', e: 'Notoʻgʻri. Bitta vaqt doimiysida zaryad taxminan 37% (1/e) gacha tushadi. Yarmigacha tushish 0.69 RC oladi.', h: '37% mi yoki 50%?' },
  },
]);

export const eCapCharging: Lesson = {
  id: 'e-cap-charging',
  title: 'Charging and Discharging Capacitors',
  tagline: 'Exponential change and the time constant',
  level: 3,
  hook: 'A camera flash whines for a few seconds while it charges, then fires in a thousandth of a second. A heart defibrillator does the same. What sets how fast a capacitor fills and empties?',
  teaser: 'Next time: combining capacitors in series and parallel.',
  concepts: [
    { heading: 'Discharging', body: 'A charged capacitor connected across a resistor drives a current that **falls as the charge falls**. Charge, voltage and current all decay **exponentially**: **Q = Q₀ e^(−t/RC)**.' },
    { heading: 'The time constant', body: '**τ = RC** sets the timescale. After one τ, 37% of the charge remains; after 2τ, 13.5%; after 5τ, under 1%. The **half-life** is **0.69 RC**. Bigger R or bigger C means a slower change.' },
    { heading: 'Charging', body: 'Charging through a resistor, the voltage rises quickly at first, then more slowly: **V = V₀(1 − e^(−t/RC))**. It reaches 63% of the supply voltage after one τ. The current starts at V₀/R and decays.' },
    { heading: 'Uses and measurement', body: 'RC circuits make **timers** (wiper delays, flashing lights) and power **flashes** and **defibrillators**. Plotting **ln V against t** gives a straight line of gradient **−1/RC**, a reliable way to measure the time constant.' },
  ],
  formulas: [
    {
      name: 'Capacitor discharge',
      expr: 'Q = Q₀ e^(−t / RC)',
      vars: [
        { sym: 'Q', meaning: 'charge remaining at time t', unit: 'C' },
        { sym: 'Q₀', meaning: 'initial charge', unit: 'C' },
        { sym: 't', meaning: 'time since discharge began', unit: 's' },
        { sym: 'RC', meaning: 'time constant τ', unit: 's' },
      ],
      note: 'Voltage and current decay the same way. Charging: V = V₀(1 − e^(−t/RC)). Half-life t½ = 0.69 RC.',
    },
  ],
  visual: { kind: 'capacitor', caption: 'A capacitor with its charge on two plates. As it discharges, the stored charge — and the voltage it produces — fall away exponentially.' },
  worked: {
    title: 'A discharge from 500 μC',
    steps: ['R = 10 kΩ, C = 100 μF: τ = RC = 1.0 s', 'After 1 s: Q = 500 × 0.368 ≈ 184 μC', 'After 2 s: Q ≈ 500 × 0.135 ≈ 68 μC', 'Half-life: 0.69 × 1.0 = 0.69 s'],
  },
  objectives: ['Describe the exponential charging and discharging of a capacitor', 'Calculate the time constant RC and use Q = Q₀ e^(−t/RC)', 'Determine RC experimentally and explain uses of RC circuits'],
  realWorld: 'A defibrillator charges a capacitor to about 2000 V over a few seconds, then discharges it through the patient’s chest in a few milliseconds to restart a normal heartbeat.',
  questions: ccQs.questions,
  review: ['Discharge: Q = Q₀ e^(−t/RC).', 'τ = RC: 37% remains after one τ; t½ = 0.69 RC.', 'Charging: 63% of the supply voltage after one τ.', 'ln V against t is a straight line with gradient −1/RC.'],
};

export const eCapChargingUz: LessonPack = {
  c: [
    ['Razryadlanish', 'Rezistorga ulangan zaryadlangan kondensator **zaryad kamaygan sari kamayadigan** tokni haydaydi. Zaryad, kuchlanish va tok hammasi **eksponensial** soʻnadi: **Q = Q₀ e^(−t/RC)**.'],
    ['Vaqt doimiysi', '**τ = RC** vaqt miqyosini belgilaydi. Bitta τ dan keyin zaryadning 37% i qoladi; 2τ dan keyin — 13.5%; 5τ dan keyin — 1% dan kam. **Yarim yemirilish davri** — **0.69 RC**. Kattaroq R yoki kattaroq C sekinroq oʻzgarishni bildiradi.'],
    ['Zaryadlanish', 'Rezistor orqali zaryadlanishda kuchlanish avval tez, soʻng sekinroq ortadi: **V = V₀(1 − e^(−t/RC))**. U bitta τ dan keyin manba kuchlanishining 63% iga yetadi. Tok V₀/R dan boshlanib soʻnadi.'],
    ['Qoʻllanilishi va oʻlchash', 'RC zanjirlari **taymerlar** (tozalagich kechikishlari, miltillovchi chiroqlar) yasaydi va **chaqnagichlar** hamda **defibrillyatorlarni** taʼminlaydi. **ln V ning t ga** bogʻliqlik grafigi qiyaligi **−1/RC** boʻlgan toʻgʻri chiziq beradi — vaqt doimiysini oʻlchashning ishonchli usuli.'],
  ],
  f: [{ n: 'Kondensator razryadi', v: ['t vaqtda qolgan zaryad', 'boshlangʻich zaryad', 'razryad boshlanganidan beri vaqt', 'vaqt doimiysi τ'], note: 'Kuchlanish va tok xuddi shunday soʻnadi. Zaryadlanish: V = V₀(1 − e^(−t/RC)). Yarim yemirilish davri t½ = 0.69 RC.' }],
  cap: 'Ikki plastinkasida zaryadi bor kondensator. U razryadlanganda saqlangan zaryad — va u hosil qiladigan kuchlanish — eksponensial kamayadi.',
  w: { t: '500 μC dan razryad', s: ['R = 10 kΩ, C = 100 μF: τ = RC = 1.0 s', '1 s dan keyin: Q = 500 × 0.368 ≈ 184 μC', '2 s dan keyin: Q ≈ 500 × 0.135 ≈ 68 μC', 'Yarim yemirilish davri: 0.69 × 1.0 = 0.69 s'] },
  obj: ['Kondensatorning eksponensial zaryadlanishi va razryadlanishini tavsiflash', 'RC vaqt doimiysini hisoblash va Q = Q₀ e^(−t/RC) dan foydalanish', 'RC ni tajribada aniqlash va RC zanjirlarining qoʻllanilishini tushuntirish'],
  rw: 'Defibrillyator kondensatorni bir necha soniyada taxminan 2000 V gacha zaryadlaydi, soʻng normal yurak urishini tiklash uchun uni bemorning koʻkragi orqali bir necha millisekundda razryadlaydi.',
  r: ['Razryad: Q = Q₀ e^(−t/RC).', 'τ = RC: bitta τ dan keyin 37% qoladi; t½ = 0.69 RC.', 'Zaryadlanish: bitta τ dan keyin manba kuchlanishining 63% i.', 'ln V ning t ga bogʻliqligi qiyaligi −1/RC boʻlgan toʻgʻri chiziq.'],
  hk: 'Kamera chaqnagichi zaryadlanayotganda bir necha soniya chiyillaydi, soʻng mingdan bir soniyada chaqnaydi. Yurak defibrillyatori ham xuddi shunday qiladi. Kondensator qanchalik tez toʻlishi va boʻshashini nima belgilaydi?',
  tz: 'Keyingi safar: kondensatorlarni ketma-ket va parallel ulash.',
  q: ccQs.uz,
};

export const NEW_ELEC_3 = [
  { unitId: 'electricity-u2', lesson: eDiodes, uz: eDiodesUz, title: 'Diodlar va LED lar', tagline: 'Tok uchun bir tomonlama yoʻllar', prediction: { en: 'You put the battery into an LED torch the wrong way round. What do you think will happen?', uz: 'LED fonarga batareyani teskari qoʻyasiz. Sizningcha, nima sodir boʻladi?' } },
  { unitId: 'electricity-u3', lesson: eUniformField, uz: eUniformFieldUz, title: 'Bir jinsli elektr maydonlar', tagline: 'Parallel plastinkalar orasidagi bir tekis maydon', prediction: { en: 'A tiny charged oil drop is between two horizontal metal plates. Do you think an electric field could hold it perfectly still against gravity?', uz: 'Kichkina zaryadlangan moy tomchisi ikki gorizontal metall plastinka orasida. Sizningcha, elektr maydon uni ogʻirlik kuchiga qarshi mutlaqo qoʻzgʻalmas ushlab tura oladimi?' } },
  { unitId: 'electricity-u3', lesson: eCapCharging, uz: eCapChargingUz, title: 'Kondensatorlarning zaryadlanishi va razryadlanishi', tagline: 'Eksponensial oʻzgarish va vaqt doimiysi', prediction: { en: 'A capacitor discharges through a resistor. Do you think the current stays steady until it is empty, or does it change as it empties?', uz: 'Kondensator rezistor orqali razryadlanadi. Sizningcha, tok u boʻshaguncha barqaror qoladimi yoki boʻshagan sari oʻzgaradimi?' } },
];
