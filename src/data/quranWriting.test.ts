import { describe, expect, it } from 'vitest'
import { ALIKE, KEPT, MAGHREB, MANUSCRIPTS, QUESTIONS_QW, QURAN_WRITING_BOOKS, QURAN_WRITING_QUOTES, QURAN_WRITING_REFS, RECITATIONS, SIGNS, STAGE_VERSES, STAGES, WHO } from './quranWriting'
import { BOOK_URL, BOOKS, parseRef, refUrl } from './sources'
import type { L4 } from './types'

/** Every four-language text in the dataset, found by shape. */
function texts(v: unknown, out: L4[] = []): L4[] {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out))
  else if (v && typeof v === 'object') {
    if ('en' in v && 'ar' in v) out.push(v as L4)
    else Object.values(v).forEach((x) => texts(x, out))
  }
  return out
}

const POINTS = [MAGHREB, ...WHO, ...KEPT, ...ALIKE, ...MANUSCRIPTS, ...QUESTIONS_QW]

describe('how the Qur’an was written and preserved', () => {
  it('is written in the four languages', () => {
    const all = texts([STAGE_VERSES, STAGES, SIGNS, POINTS, RECITATIONS])
    expect(all.length).toBeGreaterThan(90)
    for (const x of all) for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l]?.trim(), x.en).toBeTruthy()
  })

  it('gives every statement a source that exists', () => {
    expect(QURAN_WRITING_REFS.length).toBeGreaterThanOrEqual(POINTS.length)
    for (const { where, r } of QURAN_WRITING_REFS) {
      expect(r.length, where).toBeGreaterThan(0)
      for (const ref of r) {
        expect(() => parseRef(ref), `${where}: ${ref}`).not.toThrow()
        if (ref.startsWith('book:')) expect(BOOKS[ref.slice(5)], `${where}: ${ref}`).toBeDefined()
      }
    }
  })

  it('names the page of every sentence copied from a book', () => {
    expect(QURAN_WRITING_BOOKS.length).toBeGreaterThan(10)
    for (const b of QURAN_WRITING_BOOKS) {
      expect(BOOKS[b.book], b.where).toBeDefined()
      expect(b.at.every((n) => Number.isInteger(n) && n > 0), b.where).toBe(true)
      expect(b.p, b.where).toMatch(/\d/)
    }
    for (const q of QURAN_WRITING_QUOTES) expect(q.ar.length, q.where).toBeGreaterThan(10)
  })

  it('never shows a sentence of a scholar or a narrator as the text of the Mushaf', () => {
    for (const x of [...QURAN_WRITING_BOOKS, ...QURAN_WRITING_QUOTES]) expect(x.ar, x.where).not.toMatch(/[﴾﴿]/)
  })

  it('says openly where the reports disagree on who dotted the letters', () => {
    const nasr = WHO.find((p) => p.id === 'nasr')!
    expect(nasr.l).toBe('disputed')
    expect(nasr.text.en).toMatch(/do not agree/)
  })

  it('starts each chain with the Prophet ﷺ', () => {
    for (const c of RECITATIONS) expect(c.links[0]!.name.en, c.id).toMatch(/Prophet|Muhammad/)
  })

  it('links a book to its page when the site knows one', () => {
    for (const k of Object.keys(BOOK_URL)) {
      expect(BOOKS[k], k).toBeDefined()
      expect(refUrl(`book:${k}`), k).toMatch(/^https:\/\//)
    }
  })
})
