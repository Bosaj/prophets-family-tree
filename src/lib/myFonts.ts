import { useSyncExternalStore } from 'react'
import type { FontTradition } from '../data/arabicFonts'
import type { FontChoice } from './arabicFont'

/**
 * The reader's own font files. They stay in the browser (IndexedDB): nothing is sent anywhere, and nobody else sees
 * them. Each one becomes the typeface `ar-<id>`, like those of the site, and can also write the name in the footer.
 */
export interface FontInfo {
  family?: string
  designer?: string
  maker?: string
  licence?: string
  copyright?: string
  /** Whether it holds the Arabic alphabet and the Latin one. Undefined when the file cannot be read (WOFF). */
  arabic?: boolean
  latin?: boolean
  /** Whether it holds the vowel signs, which hadith and supplications need. */
  vowels?: boolean
}

export interface MyFont {
  id: string
  name: string
  file: string
  tradition: FontTradition
  info: FontInfo
  data: ArrayBuffer
  added: number
}

export type FontError = 'too-big' | 'not-a-font' | 'collection' | 'no-storage'
export const MAX_BYTES = 15 * 1024 * 1024

const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
/** Hamza to ghayn, fa to ya: the whole alphabet, so no word mixes two typefaces. */
const ARABIC = [...span(0x621, 0x63a), ...span(0x641, 0x64a)]
const LATIN = [0x41, 0x4f, 0x61, 0x6f, 0x73]
const VOWELS = span(0x64b, 0x652)

/** Reads what a TTF or OTF file says about itself: its name table and its letters. */
export function readFontInfo(buffer: ArrayBuffer): FontInfo | FontError {
  const v = new DataView(buffer)
  if (v.byteLength < 12) return 'not-a-font'
  const magic = v.getUint32(0)
  if (magic === 0x774f4646 || magic === 0x774f4632) return {} // WOFF and WOFF2 are compressed
  if (magic === 0x74746366) return 'collection'
  if (magic !== 0x00010000 && magic !== 0x4f54544f && magic !== 0x74727565) return 'not-a-font'
  try {
    const tables = new Map<string, number>()
    for (let i = 0; i < v.getUint16(4); i++) {
      const at = 12 + i * 16
      tables.set(String.fromCharCode(v.getUint8(at), v.getUint8(at + 1), v.getUint8(at + 2), v.getUint8(at + 3)), v.getUint32(at + 8))
    }
    const info: FontInfo = {}
    const name = tables.get('name')
    if (name !== undefined) {
      const strings = name + v.getUint16(name + 4)
      const KEYS: Record<number, keyof FontInfo> = { 0: 'copyright', 1: 'family', 8: 'maker', 9: 'designer', 13: 'licence' }
      for (let i = 0; i < v.getUint16(name + 2); i++) {
        const at = name + 6 + i * 12
        const key = KEYS[v.getUint16(at + 6)]
        const platform = v.getUint16(at)
        if (!key || (platform !== 3 && platform !== 1)) continue
        const bytes = new Uint8Array(buffer, strings + v.getUint16(at + 10), v.getUint16(at + 8))
        const text = new TextDecoder(platform === 3 ? 'utf-16be' : 'latin1').decode(bytes).trim()
        // the English Windows name is the most complete one
        if (text && (!info[key] || (platform === 3 && v.getUint16(at + 4) === 0x409))) Object.assign(info, { [key]: text.slice(0, 300) })
      }
    }
    const cmap = tables.get('cmap')
    if (cmap !== undefined) {
      const has = (c: number) => {
        for (let i = 0; i < v.getUint16(cmap + 2); i++) if (hasChar(v, cmap + v.getUint32(cmap + 8 + i * 8), c)) return true
        return false
      }
      info.arabic = ARABIC.every(has)
      info.latin = LATIN.every(has)
      info.vowels = VOWELS.every(has)
    }
    return info
  } catch {
    return 'not-a-font' // a table points outside the file
  }
}

/** Looks for one character in a subtable of the character map (formats 4 and 12, which fonts use in practice). */
function hasChar(v: DataView, at: number, c: number): boolean {
  const format = v.getUint16(at)
  if (format === 4) {
    const segments = v.getUint16(at + 6) / 2
    for (let i = 0; i < segments; i++) {
      if (v.getUint16(at + 14 + i * 2) < c) continue
      const starts = at + 16 + segments * 2
      const start = v.getUint16(starts + i * 2)
      if (start > c) return false
      const delta = v.getUint16(starts + (segments + i) * 2)
      const rangeAt = starts + (segments * 2 + i) * 2
      const range = v.getUint16(rangeAt)
      const glyph = range === 0 ? c + delta : v.getUint16(rangeAt + range + (c - start) * 2)
      return (glyph & 0xffff) !== 0
    }
  }
  if (format === 12) for (let i = 0; i < v.getUint32(at + 12); i++) if (v.getUint32(at + 16 + i * 12) <= c && c <= v.getUint32(at + 20 + i * 12)) return true
  return false
}

// ---------- storage ----------
const open = () =>
  new Promise<IDBDatabase>((done, fail) => {
    const r = indexedDB.open('shajara-fonts', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('fonts', { keyPath: 'id' })
    r.onsuccess = () => done(r.result)
    r.onerror = () => fail(r.error)
  })
const run = async <T>(mode: IDBTransactionMode, work: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> => {
  const db = await open()
  try {
    return await new Promise<T>((done, fail) => {
      const tx = db.transaction('fonts', mode)
      const r = work(tx.objectStore('fonts'))
      tx.oncomplete = () => done(r.result)
      tx.onerror = tx.onabort = () => fail(tx.error)
    })
  } finally {
    db.close()
  }
}

let fonts: MyFont[] = []
const listeners = new Set<() => void>()
const publish = (next: MyFont[]) => {
  fonts = next.sort((a, b) => a.added - b.added)
  listeners.forEach((f) => f())
}
const faces = new Map<string, FontFace>()
const addFace = async (f: MyFont) => {
  if (faces.has(f.id)) return
  const face = new FontFace(`ar-${f.id}`, f.data.slice(0), { display: 'swap' })
  faces.set(f.id, face)
  document.fonts.add(await face.load())
}

let loading: Promise<void> | undefined
/** Reads the saved files once and gives them to the page. */
export const registerMyFonts = () =>
  (loading ??= (async () => {
    const all = await run<MyFont[]>('readonly', (s) => s.getAll()).catch(() => [] as MyFont[])
    await Promise.all(all.map((f) => addFace(f).catch(() => {})))
    publish(all)
  })())

export async function addMyFont(file: File): Promise<MyFont | FontError> {
  if (file.size > MAX_BYTES) return 'too-big'
  const data = await file.arrayBuffer()
  const info = readFontInfo(data)
  if (typeof info === 'string') return info
  await registerMyFonts()
  const font: MyFont = {
    id: `my-${Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, '0')).join('')}`,
    name: info.family || file.name.replace(/\.\w+$/, ''),
    file: file.name,
    tradition: 'arab',
    info,
    data,
    added: Date.now(),
  }
  try {
    await addFace(font) // the browser checks the whole file here
  } catch {
    faces.delete(font.id)
    return 'not-a-font'
  }
  publish([...fonts, font])
  try {
    await run('readwrite', (s) => s.put(font))
  } catch {
    return 'no-storage' // it works until the page closes
  }
  return font
}

export async function updateMyFont(id: string, change: Partial<Pick<MyFont, 'name' | 'tradition'>>) {
  const font = fonts.find((f) => f.id === id)
  if (!font) return
  const next = { ...font, ...change }
  publish(fonts.map((f) => (f.id === id ? next : f)))
  await run('readwrite', (s) => s.put(next)).catch(() => {})
}

export async function removeMyFont(id: string) {
  const face = faces.get(id)
  if (face) document.fonts.delete(face)
  faces.delete(id)
  publish(fonts.filter((f) => f.id !== id))
  await run('readwrite', (s) => s.delete(id)).catch(() => {})
}

/** The choice of the menu for one of these files. Without vowel signs it leaves hadith and supplications in Amiri. */
export const asChoice = (f: MyFont): FontChoice => ({ id: f.id, name: f.name, read: f.info.vowels === true })

const subscribe = (f: () => void) => {
  listeners.add(f)
  return () => listeners.delete(f)
}
export const useMyFonts = () => useSyncExternalStore(subscribe, () => fonts, () => fonts)
