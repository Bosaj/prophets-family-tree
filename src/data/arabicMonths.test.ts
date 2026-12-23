import { describe, expect, it } from 'vitest'
import { searchMonths } from '../components/Search'
import { MONTH_BOOKS, MONTH_QUOTES, MONTH_REFS, MONTH_WHY, SACRED_ORDER, SACRED_POINTS } from './arabicMonths'
import { MONTHS } from './hijri'
import { MONTH_SEARCH } from './hijriMonths'
import { BOOKS, parseRef } from './sources'

describe('the names of the months and the sacred months', () => {
  it('gives a reason and its page for each of the twelve months', () => {
    expect(Object.keys(MONTH_WHY).map(Number)).toEqual(MONTHS.map((m) => m.n))
    for (const b of MONTH_BOOKS) {
      expect(BOOKS[b.book], b.where).toBeDefined()
      for (const text of [b.ar, b.meaning.en, b.meaning.fr, b.meaning.ar, b.meaning.es]) expect(text.trim(), b.where).not.toBe('')
    }
  })

  it('names the same four sacred months as the calendar: three in a row and one alone', () => {
    expect(SACRED_ORDER.map((s) => s.n)).toEqual([11, 12, 1, 7])
    expect(MONTHS.filter((m) => m.sacred).map((m) => m.n)).toEqual([1, 7, 11, 12])
  })

  it('gives every point a level and a source, and says that fighting in them is debated', () => {
    for (const p of SACRED_POINTS) expect(p.l && [...p.r, ...(p.books ?? []), ...(p.quotes ?? [])].length, p.id).toBeTruthy()
    for (const { where, r } of [...MONTH_REFS, ...MONTH_QUOTES]) for (const ref of r) expect(() => parseRef(ref), where).not.toThrow()
    expect(SACRED_POINTS.find((p) => p.id === 'fighting')!.l).toBe('disputed')
  })

  it('is found in the search box, in four languages and as people type it', () => {
    const first = (q: string) => searchMonths(q)[0]?.href
    for (const q of ['7orom', 'hurum', 'sacred month', 'mois sacré', 'الأشهر الحرم', 'meses sagrados']) expect(first(q), q).toBe('/hijri#sacred')
    for (const q of ['mois arabes', 'الشهور العربية']) expect(first(q), q).toBe('/hijri#months')
    expect(first('رجب')).toBe('/hijri#month-7')
    expect(first('chaabane')).toBe('/hijri#month-8')
    for (const q of ['hassanat', 'ajr', 'الحسنات', 'récompense']) expect(first(q), q).toBe('/hijri#deeds')
    for (const q of ['ayam albid', 'white days', 'jours blancs', 'الأيام البيض', 'días blancos']) expect(first(q), q).toBe('/fasting#white-days')
    for (const q of ['jeûne', 'siyam', 'الصيام']) expect(first(q), q).toBe('/fasting')
    for (const q of ['hijri year', 'سنة هجرية', 'année']) expect(first(q), q).toBe('/hijri/years')
    expect(searchMonths('')).toEqual([])
    expect(new Set(MONTH_SEARCH.map((m) => m.href)).size).toBe(19)
  })
})
