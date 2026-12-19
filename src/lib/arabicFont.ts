import { useSyncExternalStore } from 'react'
import type { Lang } from '../data/types'

/**
 * The typeface of Arabic text, chosen by the reader. Latin text never changes.
 *
 * src/arabic-fonts.css holds the typefaces and what each choice sets; html[data-ar-font] selects one, and the
 * script in index.html sets it before the first paint. The Qur'an follows the choice only with a typeface that
 * has every sign of the Mushaf; with the others it keeps Amiri Quran.
 */
export type ArabicFont = 'reem' | 'naskh' | 'scheherazade' | 'amiri' | 'cairo' | 'tajawal'

export interface ArabicFontInfo {
  id: ArabicFont
  /** The name of its @font-face, also used to measure text on a canvas. */
  family: string
  name: Record<Lang, string>
  hint: Record<Lang, string>
}

export const ARABIC_FONTS: ArabicFontInfo[] = [
  { id: 'reem', family: 'Reem Kufi Variable', name: { en: 'Kufi', fr: 'Koufi', ar: 'كوفي', es: 'Kufi' }, hint: { en: 'The style of the site', fr: 'Le style du site', ar: 'خط الموقع الأصلي', es: 'El estilo del sitio' } },
  { id: 'naskh', family: 'Shajara Naskh', name: { en: 'Naskh', fr: 'Naskh', ar: 'نسخ', es: 'Nasj' }, hint: { en: 'Clear, like a book', fr: 'Clair, comme un livre', ar: 'واضح كخط الكتب', es: 'Claro, como un libro' } },
  { id: 'scheherazade', family: 'Shajara Scheherazade', name: { en: 'Scheherazade', fr: 'Shéhérazade', ar: 'شهرزاد', es: 'Sherezade' }, hint: { en: 'Open letters, clear vowel signs', fr: 'Lettres aérées, voyelles nettes', ar: 'حروف واسعة وتشكيل واضح', es: 'Letras abiertas, vocales claras' } },
  { id: 'amiri', family: 'Shajara Amiri', name: { en: 'Amiri', fr: 'Amiri', ar: 'أميري', es: 'Amiri' }, hint: { en: 'Classic print', fr: 'Imprimerie classique', ar: 'طباعة كلاسيكية', es: 'Imprenta clásica' } },
  { id: 'cairo', family: 'Shajara Cairo', name: { en: 'Cairo', fr: 'Le Caire', ar: 'القاهرة', es: 'El Cairo' }, hint: { en: 'Modern, made for screens', fr: 'Moderne, fait pour l’écran', ar: 'حديث مصمم للشاشات', es: 'Moderna, hecha para pantallas' } },
  { id: 'tajawal', family: 'Shajara Tajawal', name: { en: 'Tajawal', fr: 'Tajawal', ar: 'تجوّل', es: 'Tajawal' }, hint: { en: 'Modern and light', fr: 'Moderne et léger', ar: 'حديث وخفيف', es: 'Moderna y ligera' } },
]

const STORE = 'shajara:ar-font'
const infoOf = (id: unknown) => ARABIC_FONTS.find((f) => f.id === id)

function saved(): ArabicFont {
  try {
    return infoOf(JSON.parse(localStorage.getItem(STORE) ?? 'null'))?.id ?? 'reem'
  } catch {
    return 'reem' // storage blocked
  }
}

/** A new object on every change, and once more when the typeface has arrived, so the trees measure their names again. */
let state: { id: ArabicFont } = { id: saved() }
const listeners = new Set<() => void>()
const publish = (id: ArabicFont) => {
  state = { id }
  listeners.forEach((f) => f())
}

function whenLoaded(id: ArabicFont) {
  const fonts = typeof document === 'undefined' ? undefined : document.fonts
  if (!fonts?.load) return
  const { family } = infoOf(id)!
  Promise.all([400, 700].map((weight) => fonts.load(`${weight} 16px "${family}"`, 'شجرة')))
    .then(() => state.id === id && publish(id))
    .catch(() => {
      /* offline: the page stays in the typeface it has */
    })
}
if (state.id !== 'reem') whenLoaded(state.id)

export function setArabicFont(id: ArabicFont) {
  try {
    localStorage.setItem(STORE, JSON.stringify(id))
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  if (id === 'reem') delete document.documentElement.dataset.arFont
  else document.documentElement.dataset.arFont = id
  publish(id)
  whenLoaded(id)
}

/** The choice, as an object that also changes when its typeface has loaded: use it in the dependencies of a measure. */
export const useArabicFont = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f)
      return () => listeners.delete(f)
    },
    () => state,
    () => state,
  )

/** The typefaces of Arabic text as a canvas font list (a canvas does not read CSS variables). */
export const arabicStack = () => (state.id === 'reem' ? '"Reem Kufi Variable"' : `"${infoOf(state.id)!.family}", "Reem Kufi Variable"`)
