import { useSyncExternalStore } from 'react'
import type { Lang } from '../data/types'
import { registerMyFonts } from './myFonts'

/**
 * The typeface of Arabic text, chosen by the reader. Latin text never changes.
 *
 * Every typeface is an @font-face named `ar-<id>`: those of the site in src/arabic-fonts.css, the reader's own
 * files in src/lib/myFonts.ts. A choice sets three CSS variables on <html>, and the script in index.html sets the
 * same ones before the first paint (arabicFont.test.ts compares the two). The Qur'an follows the choice only with a
 * typeface that has every sign of the Mushaf; with the others it keeps Amiri Quran.
 */
export interface FontChoice {
  id: string
  name: string
  /** False for a typeface made for titles: hadith and supplications then stay in Amiri. */
  read: boolean
  /** Nasta'liq needs taller lines. */
  tall?: boolean
}

export const KUFI: FontChoice = { id: 'reem', name: 'Reem Kufi', read: true }
/** The typefaces that have every sign of the Uthmani text of the Qur'an, checked on all its verses. */
export const MUSHAF_FONTS = ['noto-naskh-arabic', 'scheherazade-new']

const KUFI_FAMILY = "'Reem Kufi Variable'"
const STORE = 'shajara:ar-font'
/** Names used by v2.19.0. */
const OLD: Record<string, string> = { naskh: 'noto-naskh-arabic', scheherazade: 'scheherazade-new' }

/** The short list of the menu in the header; the page /fonts has them all. */
export const MENU_FONTS: (FontChoice & { label: Record<Lang, string>; hint: Record<Lang, string> })[] = [
  { ...KUFI, label: { en: 'Kufi', fr: 'Koufi', ar: 'كوفي', es: 'Cúfico' }, hint: { en: 'The style of the site', fr: 'Le style du site', ar: 'خط الموقع الأصلي', es: 'El estilo del sitio' } },
  { id: 'noto-naskh-arabic', name: 'Noto Naskh Arabic', read: true, label: { en: 'Naskh', fr: 'Naskh', ar: 'نسخ', es: 'Nasj' }, hint: { en: 'Clear, like a book', fr: 'Clair, comme un livre', ar: 'واضح كخط الكتب', es: 'Claro, como un libro' } },
  { id: 'scheherazade-new', name: 'Scheherazade New', read: true, label: { en: 'Scheherazade', fr: 'Shéhérazade', ar: 'شهرزاد', es: 'Sherezade' }, hint: { en: 'Clear vowel signs', fr: 'Voyelles nettes', ar: 'تشكيل واضح', es: 'Vocales claras' } },
  { id: 'amiri', name: 'Amiri', read: true, label: { en: 'Amiri', fr: 'Amiri', ar: 'أميري', es: 'Amiri' }, hint: { en: 'Classic Egyptian print', fr: 'Imprimerie égyptienne', ar: 'المطبعة الأميرية بمصر', es: 'Imprenta egipcia' } },
  { id: 'bouazzi-maghribi', name: 'Bouazzi Maghribi', read: true, label: { en: 'Maghribi', fr: 'Maghribi', ar: 'مغربي', es: 'Magrebí' }, hint: { en: 'Moroccan', fr: 'Marocaine', ar: 'الخط المغربي الأصيل', es: 'Marroquí' } },
  { id: 'aref-ruqaa', name: 'Aref Ruqaa', read: true, label: { en: 'Ruq‘ah', fr: 'Ruq‘a', ar: 'رقعة', es: 'Ruq‘a' }, hint: { en: 'Ottoman, everyday hand', fr: 'Ottomane, de tous les jours', ar: 'خط عثماني يومي', es: 'Otomana, de cada día' } },
  { id: 'cairo', name: 'Cairo', read: true, label: { en: 'Cairo', fr: 'Le Caire', ar: 'القاهرة', es: 'El Cairo' }, hint: { en: 'Modern, for screens', fr: 'Moderne, pour l’écran', ar: 'حديث للشاشات', es: 'Moderna, para pantallas' } },
  { id: 'tajawal', name: 'Tajawal', read: true, label: { en: 'Tajawal', fr: 'Tajawal', ar: 'تجوّل', es: 'Tajawal' }, hint: { en: 'Modern and light', fr: 'Moderne et légère', ar: 'حديث وخفيف', es: 'Moderna y ligera' } },
]

export const isMine = (id: string) => id.startsWith('my-')
export const familyOf = (id: string) => (id === 'reem' ? 'Reem Kufi Variable' : `ar-${id}`)

function saved(): FontChoice {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) ?? 'null') as string | Partial<FontChoice> | null
    const c = typeof v === 'string' ? { id: OLD[v] ?? v, read: true } : v
    if (!c?.id || !/^[a-z0-9-]{2,40}$/.test(c.id) || c.id === 'reem') return KUFI
    return { id: c.id, name: c.name ?? c.id, read: c.read !== false, ...(c.tall && { tall: true }) }
  } catch {
    return KUFI // storage blocked
  }
}

/** Sets the typeface on the page. The script in index.html does the same before the first paint. */
export function applyFont({ id, read, tall }: FontChoice) {
  const { dataset, style } = document.documentElement
  const set = (name: string, value: string, on: boolean) => (on ? style.setProperty(name, value) : style.removeProperty(name))
  const other = id !== 'reem'
  set('--font-arabic', `'ar-${id}', ${KUFI_FAMILY}`, other)
  set('--font-arabic-read', `'ar-${id}', 'Amiri'`, other && read)
  set('--font-arabic-mushaf', `'ar-${id}', 'Amiri Quran'`, MUSHAF_FONTS.includes(id))
  if (other) dataset.arFont = id
  else delete dataset.arFont
  if (tall) dataset.arTall = ''
  else delete dataset.arTall
}

/** A new object on every change, and once more when the typeface has arrived, so the trees measure their names again. */
let state: FontChoice = saved()
const listeners = new Set<() => void>()
const publish = (c: FontChoice) => {
  state = { ...c }
  listeners.forEach((f) => f())
}

async function whenLoaded(c: FontChoice) {
  const fonts = typeof document === 'undefined' ? undefined : document.fonts
  if (!fonts?.load) return
  try {
    if (isMine(c.id)) await registerMyFonts()
    await Promise.all([400, 700].map((weight) => fonts.load(`${weight} 16px "${familyOf(c.id)}"`, 'شجرة')))
    if (state.id === c.id) publish(c)
  } catch {
    /* offline, or the file is gone: the page stays in the typeface it has */
  }
}
if (state.id !== 'reem') void whenLoaded(state)

export function setArabicFont(choice: FontChoice) {
  const { id, name, read, tall } = choice
  const c: FontChoice = { id, name, read, ...(tall && { tall }) }
  try {
    localStorage.setItem(STORE, JSON.stringify(c))
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  applyFont(c)
  publish(c)
  void whenLoaded(c)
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
export const arabicStack = () => (state.id === 'reem' ? '"Reem Kufi Variable"' : `"${familyOf(state.id)}", "Reem Kufi Variable"`)
