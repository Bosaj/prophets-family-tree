import type { Lang } from '../data/types'

/** The Arabic titles of the books named on the map, whose references are written in Latin letters in the data. */
const BOOKS: Record<string, string> = {
  'Sahih al-Bukhari': 'صحيح البخاري',
  'Sahih Muslim': 'صحيح مسلم',
  'Musnad Ahmad': 'مسند أحمد',
  'Sunan an-Nasa’i': 'سنن النسائي',
  'Al-Bidayah wan-Nihayah': 'البداية والنهاية',
  'Al-Hulal al-Mawshiyyah': 'الحلل الموشية',
  'Ansab al-Ashraf': 'أنساب الأشراف',
  'Chach Nama': 'ججنامه',
  'Classical geography': 'كتب البلدان',
  'Devlet-i Aliyye': 'تاريخ الدولة العلية',
  'Hikayat Raja-raja Pasai': 'حكاية ملوك باساي',
  'Husn al-Muhadarah': 'حسن المحاضرة',
  'Mu‘jam al-Buldan': 'معجم البلدان',
  'Nafh at-Tib': 'نفح الطيب',
  'Old Tang History': 'كتاب تانغ القديم',
  'Rawd al-Qirtas': 'روض القرطاس',
  'Rihlat Ibn Battuta': 'رحلة ابن بطوطة',
  'Riyad an-Nufus': 'رياض النفوس',
  'Scholarly consensus': 'اتفاق المؤرخين',
  Seyahatname: 'سياحتنامه',
  'Sirat Ibn Hisham': 'سيرة ابن هشام',
  'Siyar A‘lam an-Nubala': 'سير أعلام النبلاء',
  'Tadhkirat al-Huffaz': 'تذكرة الحفاظ',
  'Tarikh Baghdad': 'تاريخ بغداد',
  'Tarikh Dimashq': 'تاريخ دمشق',
  'Tarikh at-Tabari': 'تاريخ الطبري',
  'Tuhfat al-Mujahidin': 'تحفة المجاهدين',
  'Wafayat al-A‘yan': 'وفيات الأعيان',
  'Zad al-Ma‘ad': 'زاد المعاد',
  'Zubdetu’l-Tevarih': 'زبدة التواريخ',
}

/** The reference of a place on the map, in the reader's script: "Al-Isra 17:1" is "القرآن 17:1" in Arabic. */
export function mapRef(ref: string, lang: Lang): string {
  if (lang !== 'ar') return ref
  const verses = ref.match(/\d+:\d+(?:-\d+)?(?:, \d+(?![\d:]))?/g)
  if (verses) return `القرآن ${verses.join('، ')}`
  const [, book, number] = ref.match(/^(.*?)(?:\s+(\d+))?$/) ?? []
  const title = book && BOOKS[book]
  return title ? (number ? `${title} ${number}` : title) : ref
}

/** 41.0478° N, 28.9342° E. Always written left to right: wrap it in <bdi dir="ltr"> on an Arabic page. */
export const coordText = (lat: number, lng: number) =>
  `${Math.abs(lat).toFixed(4)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lng).toFixed(4)}° ${lng < 0 ? 'W' : 'E'}`
