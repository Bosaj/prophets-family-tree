// The twelve Hijri month names, without the rest of the calendar page, for the header clock, the home card and the search box.
// A test checks they match MONTHS in hijri.ts.
import type { L4 } from './types'

export const MONTH_NAMES: L4[] = [
  { en: "Muharram", fr: "Mouharram", ar: "محرم", es: "Muharram" },
  { en: "Safar", fr: "Safar", ar: "صفر", es: "Safar" },
  { en: "Rabi‘ al-Awwal", fr: "Rabi‘ al-Awwal", ar: "ربيع الأول", es: "Rabi‘ al-Awwal" },
  { en: "Rabi‘ al-Akhir", fr: "Rabi‘ al-Akhir", ar: "ربيع الآخر", es: "Rabi‘ al-Ajir" },
  { en: "Jumada al-Ula", fr: "Joumada al-Oula", ar: "جمادى الأولى", es: "Yumada al-Ula" },
  { en: "Jumada al-Akhirah", fr: "Joumada al-Akhira", ar: "جمادى الآخرة", es: "Yumada al-Ajira" },
  { en: "Rajab", fr: "Rajab", ar: "رجب", es: "Rayab" },
  { en: "Sha‘ban", fr: "Cha‘ban", ar: "شعبان", es: "Sha‘ban" },
  { en: "Ramadan", fr: "Ramadan", ar: "رمضان", es: "Ramadán" },
  { en: "Shawwal", fr: "Chawwal", ar: "شوال", es: "Shawwal" },
  { en: "Dhu al-Qa‘dah", fr: "Dhou al-Qa‘da", ar: "ذو القعدة", es: "Dhu al-Qa‘da" },
  { en: "Dhu al-Hijjah", fr: "Dhou al-Hijja", ar: "ذو الحجة", es: "Dhu al-Hiyya" },
]

/** What the search box offers for the months: `hints` are other names and spellings readers may type. */
export const MONTH_SEARCH: { href: string; name: L4; hints: string }[] = [
  { href: '/hijri#sacred', name: { en: 'The four sacred months', fr: 'Les quatre mois sacrés', ar: 'الأشهر الحُرُم', es: 'Los cuatro meses sagrados' }, hints: 'ashhur al-hurum horom 7orom hourm haram شهر حرام أشهر حرم الشهر الحرام sacred month mois sacré mes sagrado' },
  { href: '/hijri#months', name: { en: 'The names of the Arabic months', fr: 'Les noms des mois arabes', ar: 'أسماء الشهور العربية', es: 'Los nombres de los meses árabes' }, hints: 'hijri months mois hégiriens lunaires meses lunares شهور هجرية قمرية شهر عربي' },
  { href: '/hijri/years', name: { en: 'The Hijri years, period by period', fr: 'Les années hégiriennes, période par période', ar: 'السنوات الهجرية مرحلة مرحلة', es: 'Los años de la Hégira, período por período' }, hints: 'hijri year timeline history année histoire chronologie سنة هجرية تاريخ إسلامي أحداث año historia hégire hijra' },
  { href: '/fasting', name: { en: 'Fasting, and why it was prescribed', fr: 'Le jeûne, et pourquoi il fut prescrit', ar: 'الصيام والحكمة منه', es: 'El ayuno, y por qué se prescribió' }, hints: 'siyam sawm soum fast jeune ayunar صوم رمضان' },
  { href: '/fasting#white-days', name: { en: 'The white days (13, 14, 15)', fr: 'Les jours blancs (13, 14, 15)', ar: 'الأيام البيض (13 و14 و15)', es: 'Los días blancos (13, 14, 15)' }, hints: 'ayam albid ayyam al-bid beed bidh أيام البيض' },
  { href: '/fasting#moon', name: { en: 'The moon and the human body', fr: 'La lune et le corps humain', ar: 'القمر وجسم الإنسان', es: 'La luna y el cuerpo humano' }, hints: 'full moon pleine lune luna llena البدر effect effet تأثير' },
  { href: '/hijri#deeds', name: { en: 'Good deeds and their reward, each month', fr: 'Les bonnes actions et leur récompense, chaque mois', ar: 'الحسنات والأجر في كل شهر', es: 'Las buenas obras y su recompensa, cada mes' }, hints: 'hassanat hasanat hasana ajr adjr ajar reward sunnah récompense أجر حسنات سنة ثواب recompensa' },
  ...['mouharam moharram', '', 'rabii 1 premier first', 'rabii 2 rabi thani ربيع الثاني', 'joumada 1', 'joumada 2 thania جمادى الثانية', 'redjeb', 'chaabane shaaban', 'ramadhan', 'shawal chawal', 'dhul qidah dou kaada', 'dhul hijja dou hijja'].map((hints, i) => ({ href: `/hijri#month-${i + 1}`, name: MONTH_NAMES[i]!, hints })),
]
