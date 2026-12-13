import type { L3, Ref } from '../data/types'
import { HADEETHENC, HADEETHENC_MISSING } from '../data/hadeethenc'

// Kept out of src/data/sources.ts: the verify scripts load that file in Node, which cannot follow
// extensionless value imports.

/**
 * HadeethEnc.com page where this hadith is translated and explained (IslamHouse), in the reader's
 * language, else in English. Arabic readers always get the Arabic page. Null when HadeethEnc has no
 * entry for the hadith, or has it only in Arabic and the reader reads another language.
 */
export function hadeethEncLink(
  raw: Ref,
  lang: keyof L3,
  links: Record<string, number> = HADEETHENC,
  untranslated: Record<number, readonly string[]> = HADEETHENC_MISSING,
): { href: string; lang: keyof L3 } | null {
  const id = links[raw]
  if (id === undefined) return null
  const missing = untranslated[id] ?? []
  const l = lang === 'ar' ? 'ar' : ([lang, 'en'] as const).find((x) => !missing.includes(x))
  return l ? { href: `https://hadeethenc.com/${l}/browse/hadith/${id}`, lang: l } : null
}
