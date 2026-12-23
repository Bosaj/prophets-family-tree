import { describe, expect, it } from 'vitest'
import { litPart, moonPath } from '../lib/moon'
import { FAST_HEALTH, FAST_NO, FAST_REWARD, FAST_WISDOM, FAST_YES, FASTING_BOOKS, FASTING_PAPERS, FASTING_QUOTES, FASTING_REFS, MOON_BODY, WHITE_DAYS } from './fastingWisdom'
import { BOOKS, parseRef } from './sources'

const POINTS = [...FAST_WISDOM, ...FAST_REWARD, ...WHITE_DAYS, ...MOON_BODY, ...FAST_HEALTH]

describe('the page about fasting', () => {
  it('gives each statement a source and its text in four languages', () => {
    for (const p of POINTS) {
      expect(p.r.length + (p.quotes?.length ?? 0) + (p.books?.length ?? 0) + (p.papers?.length ?? 0), p.id).toBeGreaterThan(0)
      for (const x of [p.title, p.text]) for (const lang of ['en', 'fr', 'ar', 'es'] as const) expect(x[lang].trim(), `${p.id} ${lang}`).not.toBe('')
    }
    for (const x of [...FAST_YES, ...FAST_NO]) expect(x.r.length, x.id).toBeGreaterThan(0)
    expect(new Set(POINTS.map((p) => p.id)).size).toBe(POINTS.length)
  })

  it('names its books, grades its hadiths and links its studies', () => {
    for (const b of FASTING_BOOKS) {
      expect(BOOKS[b.book], b.id).toBeDefined()
      expect(b.ar, b.id).not.toMatch(/[\uFD40-\uFD4F]/)
    }
    for (const x of FASTING_QUOTES) if (!/^(bukhari|muslim):/.test(x.r[0]!)) expect(x.grade, x.id).toBeDefined()
    for (const { where, r } of [...FASTING_REFS, ...FASTING_QUOTES]) for (const ref of r) expect(() => parseRef(ref), where).not.toThrow()
    for (const p of FASTING_PAPERS) expect(p.url, p.label).toMatch(/^https:\/\/(doi\.org\/10\.|science\.nasa\.gov\/)/)
  })

  it('offers no religious level for a finding about the body, except what the Qur’an says of the moon and of the sick', () => {
    expect([...MOON_BODY, ...FAST_HEALTH].filter((p) => p.l).map((p) => p.id)).toEqual(['sign', 'excused'])
    expect(MOON_BODY.find((p) => p.id === 'sleep')!.papers!.length).toBeGreaterThan(2)
  })
})

describe('the drawing of the moon', () => {
  it('is full or nearly full on the nights of the white days', () => {
    for (const d of [13, 14, 15]) expect(litPart(d), `${d}`).toBeGreaterThan(0.95)
    expect(litPart(1)).toBeLessThan(0.05)
    expect(litPart(7)).toBeGreaterThan(0.4)
  })

  it('grows from the right and wanes from the right', () => {
    // First number after the limb arc: sweep 1 = right limb lit (waxing), 0 = left limb lit (waning)
    expect(moonPath(4)).toMatch(/^M0 -10A10 10 0 0 1 0 10A[\d.]+ 10 0 0 0 0 -10Z$/)
    expect(moonPath(11)).toMatch(/^M0 -10A10 10 0 0 1 0 10A[\d.]+ 10 0 0 1 0 -10Z$/)
    expect(moonPath(19)).toMatch(/^M0 -10A10 10 0 0 0 0 10A[\d.]+ 10 0 0 0 0 -10Z$/)
    expect(moonPath(26)).toMatch(/^M0 -10A10 10 0 0 0 0 10A[\d.]+ 10 0 0 1 0 -10Z$/)
  })
})
