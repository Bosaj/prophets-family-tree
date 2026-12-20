// Redraws a verse of the Mushaf as it looked in the first stages of the Arabic script, for the /quran page.
// It only removes or replaces signs of the text it is given: no verse is typed here. The result is an
// illustration, never shown as Mushaf text: hamza, long vowels written small and pause signs are left out.

export type DotPlace = 'above' | 'below' | 'front'

export interface VowelDot {
  /** Index, in the string returned, of the letter that carries the dot. */
  at: number
  place: DotPlace
  /** Two dots stand for tanwin, the final -n. */
  two: boolean
}

export interface OldScript {
  /** The letters without dots: one shape for several letters. */
  bare: string
  /** The same letters with their dots, without vowel signs. */
  dotted: string
  /** The vowels, as the coloured dots of Abu al-Aswad. Indexes are the same in `bare` and `dotted`. */
  vowels: VowelDot[]
}

/** Letters that never join the one after them. */
const NO_JOIN = new Set([...'اأإآٱدذرزوؤةء'])
const SEAT: Record<string, string> = { أ: 'ا', إ: 'ا', آ: 'ا', ٱ: 'ا', ؤ: 'و', ئ: 'ى' }
const SHAPE: Record<string, string> = { ب: 'ٮ', ت: 'ٮ', ث: 'ٮ', ج: 'ح', خ: 'ح', ذ: 'د', ز: 'ر', ش: 'س', ض: 'ص', ظ: 'ط', غ: 'ع', ف: 'ڡ', ة: 'ه', ك: 'ک' }
const VOWEL: Record<string, Omit<VowelDot, 'at'>> = {
  '\u064e': { place: 'above', two: false },
  '\u0650': { place: 'below', two: false },
  '\u064f': { place: 'front', two: false },
  '\u064b': { place: 'above', two: true },
  '\u064d': { place: 'below', two: true },
  '\u064c': { place: 'front', two: true },
}
const LETTER = /[\u0621-\u063a\u0641-\u064a\u0671]/

const bareShape = (c: string, joined: boolean): string => {
  if (c === 'ن') return joined ? 'ٮ' : 'ں'
  if (c === 'ي' || c === 'ى') return joined ? 'ٮ' : 'ى'
  if (c === 'ق') return joined ? 'ڡ' : 'ٯ'
  return SHAPE[c] ?? c
}

export function oldScript(verse: string): OldScript {
  const out: OldScript = { bare: '', dotted: '', vowels: [] }
  for (const word of verse.trim().split(/\s+/)) {
    const letters: { c: string; v?: Omit<VowelDot, 'at'> }[] = []
    let onHamza = false
    for (const c of word) {
      if (c === 'ء') onHamza = true // written alone, it had no letter of its own
      else if (LETTER.test(c)) {
        letters.push({ c: SEAT[c] ?? c })
        onHamza = false
      } else if (VOWEL[c] && letters.length && !onHamza) letters.at(-1)!.v = VOWEL[c]
    }
    if (!letters.length) continue
    if (out.bare) {
      out.bare += ' '
      out.dotted += ' '
    }
    letters.forEach(({ c, v }, i) => {
      const joined = i < letters.length - 1 && !NO_JOIN.has(c)
      if (v) out.vowels.push({ at: out.bare.length, ...v })
      out.bare += bareShape(c, joined)
      // A seat of hamza inside a word is a tooth with no dots.
      out.dotted += c === 'ى' && joined ? 'ٮ' : c
    })
  }
  return out
}

/** One shape of the first Mushafs and the letters it can stand for. */
export const SHAPES: { shape: string; letters: string }[] = [
  { shape: 'ٮـ', letters: 'ب ت ث ن ي' },
  { shape: 'ح', letters: 'ج ح خ' },
  { shape: 'د', letters: 'د ذ' },
  { shape: 'ر', letters: 'ر ز' },
  { shape: 'س', letters: 'س ش' },
  { shape: 'ص', letters: 'ص ض' },
  { shape: 'ط', letters: 'ط ظ' },
  { shape: 'ع', letters: 'ع غ' },
  { shape: 'ڡـ', letters: 'ف ق' },
]
