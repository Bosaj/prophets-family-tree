import { describe, expect, it } from 'vitest'
import { coreById } from './peopleCore'
import { BOOKS, parseRef } from './sources'
import { NATION_ERAS, NATION_PRINCIPLES, NATION_QUOTES, NATION_REFS, NATIONS, nationsOf, ORIGIN_QUOTES, SONS_OF_NUH } from './nations'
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

describe('peoples and nations', () => {
  it('has unique ids, known eras and known prophets', () => {
    expect(new Set(NATIONS.map((n) => n.id)).size).toBe(NATIONS.length)
    const eras = new Set(NATION_ERAS.map((e) => e.id))
    for (const n of NATIONS) {
      expect(eras.has(n.era), n.id).toBe(true)
      for (const p of n.prophets) expect(coreById.has(p), `${n.id}: ${p}`).toBe(true)
    }
    for (const e of NATION_ERAS) expect(NATIONS.some((n) => n.era === e.id), e.id).toBe(true)
  })

  it('is written in the four languages', () => {
    const all = texts([NATIONS, NATION_ERAS, NATION_PRINCIPLES, ORIGIN_QUOTES, SONS_OF_NUH])
    expect(all.length).toBeGreaterThan(150)
    for (const x of all) for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l]?.trim(), x.en).toBeTruthy()
  })

  it('gives every statement a reference that matches its level', () => {
    for (const { where, r } of NATION_REFS) {
      expect(r.length, where).toBeGreaterThan(0)
      for (const ref of r) if (ref.startsWith('book:')) expect(BOOKS[ref.slice(5)], `${where}: ${ref}`).toBeDefined()
    }
    for (const n of NATIONS)
      for (const k of ['place', 'worship', 'deeds', 'end', 'islam', 'note'] as const) {
        const x = n[k]
        if (!x) continue
        const kinds = (x.r ?? []).map((r) => parseRef(r).kind)
        if (x.l === 'quran') expect(kinds, `${n.id}.${k}`).toContain('quran')
        if (x.l === 'hadith') expect((x.r ?? []).some((r) => /^(bukhari|muslim|tirmidhi|abudawud):/.test(r)), `${n.id}.${k}`).toBe(true)
      }
  })

  it('links history to a source and never places a people whose place is unknown', () => {
    for (const n of NATIONS) {
      for (const h of n.history ?? []) expect(h.url, n.id).toMatch(/^https:\/\//)
      if (n.era === 'unplaced') expect(n.map, n.id).toBeUndefined()
      if (n.place.l === 'disputed') expect(n.map, n.id).toBeUndefined()
    }
  })

  it('keeps Mushaf brackets out of its texts and grades the Sunan quotes', () => {
    for (const x of texts(NATIONS)) expect(`${x.en}${x.fr}${x.ar}${x.es}`).not.toMatch(/[﴿﴾]/)
    for (const d of NATION_QUOTES) if (d.r.some((r) => /^(tirmidhi|abudawud):/.test(r))) expect(d.grade, d.id).toBeDefined()
  })

  it('finds the people of a prophet', () => {
    expect(nationsOf('salih').map((n) => n.id)).toEqual(['thamud'])
    expect(nationsOf('shuayb').map((n) => n.id)).toEqual(['madyan', 'aykah'])
    expect(nationsOf('adam')).toEqual([])
  })
})
