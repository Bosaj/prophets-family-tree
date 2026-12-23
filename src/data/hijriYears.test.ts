import { describe, expect, it } from 'vitest'
import { ceYears } from '../lib/hijri'
import { COUNT_STEPS, ERAS, YEAR_BOOKS, YEAR_EVENTS, YEAR_REFS } from './hijriYears'
import { MONTHS } from './hijri'
import { DEED_QUOTES, DEED_REFS, EVERY_MONTH, MONTH_DEEDS, NO_SPECIAL_MONTHS } from './monthDeeds'
import { BOOKS, parseRef } from './sources'

describe('the Hijri years', () => {
  it('is in order, period after period, with every year of Madinah', () => {
    const eras = ERAS.map((e) => e.id)
    for (const [i, e] of YEAR_EVENTS.entries()) {
      const before = YEAR_EVENTS[i - 1]
      if (!before) continue
      expect(e.y, e.id).toBeGreaterThanOrEqual(before.y)
      expect(eras.indexOf(e.era), e.id).toBeGreaterThanOrEqual(eras.indexOf(before.era))
    }
    const madinah = new Set(YEAR_EVENTS.filter((e) => e.era === 'madinah').map((e) => e.y))
    expect([...madinah]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    expect(new Set(YEAR_EVENTS.map((e) => e.id)).size).toBe(YEAR_EVENTS.length)
  })

  it('gives each event a source and its text in four languages', () => {
    for (const e of [...YEAR_EVENTS, ...COUNT_STEPS]) {
      expect(e.r.length + (e.b ? 1 : 0) + ('url' in e && e.url ? 1 : 0), e.id).toBeGreaterThan(0)
      for (const x of [e.title, e.text]) for (const lang of ['en', 'fr', 'ar', 'es'] as const) expect(x[lang].trim(), `${e.id} ${lang}`).not.toBe('')
    }
    expect(YEAR_BOOKS.length).toBeGreaterThan(80)
    // The hadith typeface has no glyph for these joined signs (U+FD40 to U+FD4F): they show as an empty box
    for (const b of YEAR_BOOKS) expect(b.ar, b.where).not.toMatch(/[\uFD40-\uFD4F]/)
    for (const e of [...YEAR_EVENTS, ...COUNT_STEPS]) if (e.b) expect(BOOKS[e.b.book], e.id).toBeDefined()
    for (const { where, r } of YEAR_REFS) for (const ref of r) expect(() => parseRef(ref), where).not.toThrow()
  })

  it('gives the years of the common era that a Hijri year touches', () => {
    const known: [number, string][] = [
      [-53, '571–572'],
      [1, '622–623'],
      [2, '623–624'],
      [11, '632–633'],
      [656, '1258'], // the whole year fell inside 1258
      [857, '1453'],
      [986, '1578–1579'],
      [990, '1582–1583'], // the Gregorian reform fell inside this year
      [1342, '1923–1924'],
      [1375, '1955–1956'],
      [1448, '2026–2027'],
    ]
    for (const [y, ce] of known) expect(ceYears(y), `${y}`).toBe(ce)
  })
})

describe('the reward of good deeds, month by month', () => {
  it('names a special reward only with a hadith, and says where there is none', () => {
    for (const [m, deeds] of Object.entries(MONTH_DEEDS)) for (const d of deeds) expect(d.quotes?.length, m).toBeGreaterThan(0)
    for (const n of NO_SPECIAL_MONTHS) expect(MONTH_DEEDS[n], `${n}`).toBeUndefined()
    // Every month has a deed of its own, is sacred, or carries the note
    for (const m of MONTHS) expect(!!MONTH_DEEDS[m.n] || !!m.sacred || NO_SPECIAL_MONTHS.includes(m.n), `${m.n}`).toBe(true)
  })

  it('grades each hadith that is not in al-Bukhari or Muslim', () => {
    for (const x of DEED_QUOTES) if (!/^(bukhari|muslim):/.test(x.r[0]!)) expect(x.grade, x.id).toBeDefined()
    for (const { where, r } of [...DEED_REFS, ...DEED_QUOTES]) for (const ref of r) expect(() => parseRef(ref), where).not.toThrow()
    expect(EVERY_MONTH.every((p) => p.quotes?.length)).toBe(true)
  })
})
