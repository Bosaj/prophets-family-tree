import { describe, expect, it } from 'vitest'
import { searchPeoples } from '../components/Search'
import { nationById } from './nations'
import { PEOPLE_GROUPS } from './peoplesRoots'
import { PEOPLES_TODAY } from './peoplesToday'
import { parseRef } from './sources'
import type { Fact, L4 } from './types'
import { WORLD_BOOKS, WORLD_PRINCIPLES, WORLD_REFS, WORLD_SOURCES, WORLD_TEXTS, type WorldSource } from './worldCivs'
import { WORLD_CORE, WORLD_REGIONS } from './worldCore'

/** Every four-language text in a dataset, found by shape. */
function texts(v: unknown, out: L4[] = []): L4[] {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out))
  else if (v && typeof v === 'object') {
    if ('en' in v && 'fr' in v && 'es' in v) out.push(v as L4)
    else Object.values(v).forEach((x) => texts(x, out))
  }
  return out
}

const PARTS = ['origin', 'history', 'culture', 'met'] as const
const told = Object.entries(WORLD_TEXTS).flatMap(([id, x]) => PARTS.map((k) => ({ where: `${id}/${k}`, ...x[k] })))

describe('civilisations of the world', () => {
  it('holds twenty civilisations, each with its text, in regions that are all used', () => {
    expect(WORLD_CORE).toHaveLength(20)
    expect(new Set(WORLD_CORE.map((c) => c.id)).size).toBe(20)
    expect(Object.keys(WORLD_TEXTS).sort()).toEqual(WORLD_CORE.map((c) => c.id).sort())
    for (const r of WORLD_REGIONS) expect(WORLD_CORE.some((c) => c.region === r.id), r.id).toBe(true)
    for (const id of ['vikings', 'india', 'japan']) expect(WORLD_TEXTS[id], id).toBeTruthy()
  })

  it('gives every statement of history its sources, and uses every source', () => {
    for (const x of told) expect(x.s.length, x.where).toBeGreaterThan(0)
    const used = new Set<WorldSource>(told.flatMap((x) => x.s))
    expect((Object.keys(WORLD_SOURCES) as WorldSource[]).filter((s) => !used.has(s))).toEqual([])
    for (const [id, s] of Object.entries(WORLD_SOURCES)) {
      expect(s.url, id).toMatch(/^https:\/\//)
      expect(s.label.ar, id).toMatch(/[؀-ۿ]/)
      expect(s.label.ar, id).not.toMatch(/[A-Za-z]{3,}/)
    }
  })

  it('keeps the Qur’an and the hadith apart from history, with a level and a source of that level', () => {
    const facts: [string, Fact][] = [
      ...Object.entries(WORLD_TEXTS).flatMap(([id, x]): [string, Fact][] => (x.fact ? [[id, x.fact]] : [])),
      ...WORLD_PRINCIPLES.map((p): [string, Fact] => [p.id, p.fact]),
    ]
    for (const [where, x] of facts) {
      const kinds = (x.r ?? []).map((r) => parseRef(r).kind)
      expect(kinds.length, where).toBeGreaterThan(0)
      if (x.l === 'quran') expect(new Set(kinds), where).toEqual(new Set(['quran']))
      if (x.l === 'hadith') expect((x.r ?? []).some((r) => /^(bukhari|muslim):/.test(r)), where).toBe(true)
    }
    expect(WORLD_REFS).toHaveLength(facts.length)
  })

  it('says that “Seek knowledge, even in China” is not authentic, with the words of Ibn al-Jawzi', () => {
    const met = WORLD_TEXTS.china!.met
    expect(met.s).toContain('ibnJawzi')
    expect(met.t.en).toContain('not authentic')
    expect(met.t.fr).toContain('pas authentique')
    expect(met.t.es).toContain('no es auténtico')
    for (const b of WORLD_BOOKS) expect(met.t.ar, b.ar).toContain(b.ar)
  })

  it('is written in the four languages, without the word “race”', () => {
    const all = texts([WORLD_CORE, WORLD_REGIONS, WORLD_TEXTS, WORLD_PRINCIPLES, WORLD_SOURCES])
    expect(all.length).toBeGreaterThan(200)
    for (const x of all) {
      for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l]?.trim(), x.en).toBeTruthy()
      expect(x.en).not.toMatch(/\braces?\b/i)
      expect(x.fr).not.toMatch(/\braces?\b/i)
      expect(x.es).not.toMatch(/\brazas?\b/i)
      expect(`${x.en}${x.fr}${x.ar}${x.es}`).not.toMatch(/[﴿﴾]|@@/)
      expect(x.ar, x.en).not.toMatch(/[,;?]/)
    }
  })

  it('writes the same numbers in every language', () => {
    // Digits only, so 119,872 / 119 872 / 119872 and 14.2 / 14,2 are the same number.
    const years = (s: string) => (s.replace(/(\d)[  .,](?=\d)/g, '$1').match(/\d{3,}/g) ?? []).sort()
    for (const x of told) {
      const en = years(x.t.en)
      for (const l of ['fr', 'es'] as const) expect(years(x.t[l]!), `${x.where} ${l}`).toEqual(en)
    }
  })

  it('puts each one at one dated place of the map, and links only to cards that exist', () => {
    const today = new Set([...PEOPLES_TODAY.map((p) => p.id), ...PEOPLE_GROUPS.map((g) => g.id)])
    const seen = new Set<string>()
    for (const c of WORLD_CORE) {
      const { lat, lng, date, label } = c.point
      expect(Math.abs(lat), c.id).toBeLessThan(60)
      expect(Math.abs(lng), c.id).toBeLessThan(176)
      expect(date.en && label.en, c.id).toBeTruthy()
      seen.add(`${lat},${lng}`)
      for (const m of c.more ?? []) {
        const [page, id] = m.href.split('#') as [string, string]
        expect(page === '/peoples' ? nationById.has(id) : page === '/peoples/today' && today.has(id), m.href).toBe(true)
      }
    }
    expect(seen.size).toBe(WORLD_CORE.length)
  })

  it('is found from the search box, in any language', () => {
    const hrefs = (q: string) => searchPeoples(q).map((p) => p.href)
    for (const q of ['Vikings', 'viking', 'الفايكنغ', 'norse']) expect(hrefs(q), q).toContain('/peoples/world#vikings')
    for (const q of ['Indiens', 'India', 'الهند', 'indios']) expect(hrefs(q), q).toContain('/peoples/world#india')
    for (const q of ['Japonais', 'japanese', 'اليابان', 'Japón']) expect(hrefs(q), q).toContain('/peoples/world#japan')
  })
})
