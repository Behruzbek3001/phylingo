import { challengeSet } from './challenge';

/** v9: new unit-challenge questions, Waves unit 4 (light and optics). */
export const CH_WAVES_4 = challengeSet('waves-u4', [
  {
    l: 'w-refraction',
    t: 'num',
    a: 25.4,
    u: '°',
    en: {
      p: 'A ray of light passes from air into glass of refractive index 1.50, hitting the surface at 40° to the normal. What is the angle of refraction?',
      s: ['n₁ sin θ₁ = n₂ sin θ₂: 1.00 × sin 40° = 1.50 × sin θ₂', 'sin θ₂ = 0.643 / 1.50 = 0.429, so θ₂ = 25.4°'],
      e: 'Light slows down entering glass and bends towards the normal, so the angle of refraction is smaller than the angle of incidence.',
      h: 'Snell’s law.',
    },
    uz: {
      p: 'Yorugʻlik nuri havodan sindirish koʻrsatkichi 1.50 boʻlgan shishaga oʻtib, sirtga normalga nisbatan 40° burchak ostida tushadi. Sinish burchagi qancha?',
      s: ['n₁ sin θ₁ = n₂ sin θ₂: 1.00 × sin 40° = 1.50 × sin θ₂', 'sin θ₂ = 0.643 / 1.50 = 0.429, demak θ₂ = 25.4°'],
      e: 'Yorugʻlik shishaga kirganda sekinlashadi va normal tomonga buriladi, shuning uchun sinish burchagi tushish burchagidan kichik.',
      h: 'Snellius qonuni.',
    },
  },
  {
    l: 'w-tir',
    t: 'num',
    a: 41.8,
    u: '°',
    en: {
      p: 'What is the critical angle for light going from glass of refractive index 1.50 into air?',
      s: ['sin c = 1 / n = 1 / 1.50 = 0.667', 'c = sin⁻¹(0.667) = 41.8°'],
      e: 'Beyond 41.8° no light leaves the glass: it is totally internally reflected. Prisms in binoculars use this, because 45° is greater than the critical angle.',
      h: 'sin c = 1 / n.',
    },
    uz: {
      p: 'Sindirish koʻrsatkichi 1.50 boʻlgan shishadan havoga oʻtayotgan yorugʻlik uchun chegaraviy burchak qancha?',
      s: ['sin c = 1 / n = 1 / 1.50 = 0.667', 'c = sin⁻¹(0.667) = 41.8°'],
      e: '41.8° dan katta burchakda yorugʻlik shishadan chiqmaydi: u toʻliq ichki qaytadi. Durbinlardagi prizmalar shundan foydalanadi, chunki 45° chegaraviy burchakdan katta.',
      h: 'sin c = 1 / n.',
    },
  },
  {
    l: 'w-lenses',
    t: 'num',
    a: 5,
    u: 'D',
    practical: true,
    en: {
      p: 'To find the focal length of a converging lens, you focus a sharp image of a distant window onto a sheet of paper. The paper is 0.20 m from the lens. What is the power of the lens?',
      s: ['Light from a distant object focuses at the focal point, so f = 0.20 m', 'Power = 1 / f = 1 / 0.20 = 5 D'],
      e: 'Rays from a very distant object arrive almost parallel, so they meet at the focal point. Lens power in dioptres is 1 / f with f in metres.',
      h: 'Distant object → image at f.',
    },
    uz: {
      p: 'Yigʻuvchi linzaning fokus masofasini topish uchun siz uzoqdagi derazaning aniq tasvirini qogʻoz varagʻiga tushirasiz. Qogʻoz linzadan 0.20 m uzoqlikda. Linzaning optik kuchi qancha?',
      s: ['Uzoqdagi jism yorugʻligi fokusda yigʻiladi, demak f = 0.20 m', 'Optik kuch = 1 / f = 1 / 0.20 = 5 D'],
      e: 'Juda uzoq jismdan kelgan nurlar deyarli parallel boʻladi, shuning uchun ular fokusda kesishadi. Dioptriyadagi optik kuch 1 / f, bunda f metrda.',
      h: 'Uzoq jism → tasvir f da.',
    },
  },
  {
    l: 'w-grating',
    t: 'num',
    a: 6.36e-7,
    u: 'm',
    practical: true,
    en: {
      p: 'A laser shines through a diffraction grating with slit spacing 3.33 × 10⁻⁶ m. The first-order bright spot is measured at 11.0° from the centre. What is the wavelength of the laser?',
      s: ['d sin θ = n λ with n = 1', 'λ = 3.33 × 10⁻⁶ × sin 11.0° = 3.33 × 10⁻⁶ × 0.191 = 6.36 × 10⁻⁷ m'],
      e: 'About 636 nm is red light, as in a red laser pointer. Measuring the angle to the second-order spot as well and averaging improves the result.',
      h: 'λ = d sin θ for the first order.',
    },
    uz: {
      p: 'Lazer nuri tirqishlar oraligʻi 3.33 × 10⁻⁶ m boʻlgan difraksion panjaradan oʻtadi. Birinchi tartibli yorugʻ dogʻ markazdan 11.0° burchakda oʻlchanadi. Lazerning toʻlqin uzunligi qancha?',
      s: ['d sin θ = n λ, bunda n = 1', 'λ = 3.33 × 10⁻⁶ × sin 11.0° = 3.33 × 10⁻⁶ × 0.191 = 6.36 × 10⁻⁷ m'],
      e: 'Taxminan 636 nm — bu qizil yorugʻlik, qizil lazer koʻrsatkichidagidek. Ikkinchi tartibli dogʻgacha burchakni ham oʻlchab, oʻrtachasini olish natijani yaxshilaydi.',
      h: 'Birinchi tartib uchun λ = d sin θ.',
    },
  },
  {
    l: 'w-plane-mirrors',
    t: 'mcq',
    a: 2,
    en: {
      p: 'You stand 2.0 m in front of a flat mirror. How far are you from your image?',
      o: ['1.0 m', '2.0 m', '4.0 m', '8.0 m'],
      e: 'The image in a plane mirror is as far behind the mirror as you are in front of it, so it is 2.0 + 2.0 = 4.0 m from you.',
      h: 'Image distance = object distance, behind the mirror.',
    },
    uz: {
      p: 'Siz yassi koʻzgu oldida 2.0 m uzoqlikda turibsiz. Tasviringizdan qancha uzoqdasiz?',
      o: ['1.0 m', '2.0 m', '4.0 m', '8.0 m'],
      e: 'Yassi koʻzgudagi tasvir koʻzgu orqasida siz uning oldida qancha uzoqlikda boʻlsangiz, shuncha uzoqlikda boʻladi, demak u sizdan 2.0 + 2.0 = 4.0 m uzoqlikda.',
      h: 'Tasvir masofasi = jism masofasi, koʻzgu orqasida.',
    },
  },
  {
    l: 'w-colour',
    t: 'mcq',
    a: 3,
    en: {
      p: 'A red T-shirt is lit only by green light on a stage. What colour does it look?',
      o: ['Red', 'Green', 'Yellow', 'Black'],
      e: 'A red dye reflects red and absorbs the other colours. Under pure green light there is no red to reflect, so the shirt reflects almost nothing and looks black.',
      h: 'What can it reflect?',
    },
    uz: {
      p: 'Sahnada qizil futbolka faqat yashil yorugʻlik bilan yoritilgan. U qanday rangda koʻrinadi?',
      o: ['Qizil', 'Yashil', 'Sariq', 'Qora'],
      e: 'Qizil boʻyoq qizil rangni qaytaradi va boshqa ranglarni yutadi. Sof yashil yorugʻlikda qaytaradigan qizil rang yoʻq, shuning uchun futbolka deyarli hech narsani qaytarmaydi va qora koʻrinadi.',
      h: 'U nimani qaytara oladi?',
    },
  },
  {
    l: 'w-polarisation',
    t: 'tf',
    a: true,
    en: {
      p: 'True or false: sound waves in air cannot be polarised.',
      e: 'True. Polarisation restricts the direction of vibration across the wave, which only transverse waves have. Sound in air is longitudinal, so there is nothing to polarise.',
      h: 'Only transverse waves can be polarised.',
    },
    uz: {
      p: 'Rost yoki yolgʻon: havodagi tovush toʻlqinlarini qutblab boʻlmaydi.',
      e: 'Rost. Qutblanish toʻlqinga koʻndalang tebranish yoʻnalishini cheklaydi, bunday tebranish faqat koʻndalang toʻlqinlarda bor. Havodagi tovush boʻylama, shuning uchun qutblaydigan narsa yoʻq.',
      h: 'Faqat koʻndalang toʻlqinlarni qutblash mumkin.',
    },
  },
]);
