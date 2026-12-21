import { describe, expect, it } from 'vitest'
import { searchPeoples } from '../components/Search'
import { NATIONS, nationById } from './nations'
import { peopleCore } from './peopleCore'
import { PEOPLE_INDEX } from './peoplesIndex'
import { PEOPLE_DOORS, PEOPLE_GROUPS, PEOPLE_ROOTS, ROOTS_REFS } from './peoplesRoots'
import { PEOPLES_TODAY, SPREAD_SOURCES } from './peoplesToday'
import { ORIGIN_BOOKS, ORIGIN_LINES, ORIGIN_REFS, ORIGIN_RULES, PROPHET_ORIGINS } from './prophetOrigins'
import { parseRef } from './sources'
import type { Fact, L4 } from './types'
import { WORLD_CORE } from './worldCore'

/** Every four-language text in a dataset, found by shape. */
function texts(v: unknown, out: L4[] = []): L4[] {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out))
  else if (v && typeof v === 'object') {
    if ('en' in v && 'fr' in v && 'es' in v) out.push(v as L4)
    else Object.values(v).forEach((x) => texts(x, out))
  }
  return out
}

describe('origins of the prophets', () => {
  it('covers the twenty-five prophets of the Qur’an, once each, in a known line', () => {
    const prophets = peopleCore.filter((p) => p.kind === 'prophet').map((p) => p.id)
    expect(PROPHET_ORIGINS.map((o) => o.id).sort()).toEqual([...prophets].sort())
    for (const l of ORIGIN_LINES) expect(PROPHET_ORIGINS.some((o) => o.line === l.id), l.id).toBe(true)
  })

  it('gives every statement a level and a source of that level', () => {
    const facts: [string, Fact][] = [
      ...PROPHET_ORIGINS.flatMap((o) => [o.lineage, o.from, ...(o.note ? [o.note] : [])].map((x): [string, Fact] => [o.id, x])),
      ...ORIGIN_RULES.map((x): [string, Fact] => [x.id, x.fact]),
      ...PEOPLE_GROUPS.map((x): [string, Fact] => [x.id, x.fact]),
    ]
    for (const [where, x] of facts) {
      const kinds = (x.r ?? []).map((r) => parseRef(r).kind)
      expect(kinds.length, where).toBeGreaterThan(0)
      if (x.l === 'quran') expect(kinds, where).toContain('quran')
      if (x.l === 'hadith') expect((x.r ?? []).some((r) => /^(bukhari|muslim):/.test(r)), where).toBe(true)
    }
    for (const { where, r } of [...ORIGIN_REFS, ...ROOTS_REFS]) expect(r.length, where).toBeGreaterThan(0)
  })

  it('names the page of Ibn Kathir whenever a lineage comes from genealogists', () => {
    for (const o of PROPHET_ORIGINS) if (['tradition', 'disputed'].includes(o.lineage.l)) expect(o.books.length, o.id).toBeGreaterThan(0)
    for (const b of ORIGIN_BOOKS) {
      expect(b.ar, b.where).toMatch(/[؀-ۿ]/)
      expect(b.ar, b.where).not.toMatch(/[﴾﴿]/)
    }
  })

  it('is written in the four languages, without the word “race”', () => {
    const all = texts([PROPHET_ORIGINS, ORIGIN_LINES, ORIGIN_RULES, PEOPLE_ROOTS, PEOPLE_GROUPS, PEOPLE_DOORS])
    expect(all.length).toBeGreaterThan(150)
    for (const x of all) {
      for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l]?.trim(), x.en).toBeTruthy()
      expect(x.en).not.toMatch(/\braces?\b/i)
      expect(x.fr).not.toMatch(/\braces?\b/i)
      expect(x.es).not.toMatch(/\brazas?\b/i)
      expect(`${x.en}${x.fr}${x.ar}${x.es}`).not.toMatch(/[﴿﴾]|@@/)
      expect(x.ar, x.en).not.toMatch(/[,;?]/)
    }
  })

  it('links only to cards that exist', () => {
    const today = new Set([...PEOPLES_TODAY.map((p) => p.id), ...PEOPLE_GROUPS.map((g) => g.id)])
    for (const o of PROPHET_ORIGINS) for (const id of o.today ?? []) expect(today.has(id), `${o.id}: ${id}`).toBe(true)
    for (const d of PEOPLE_DOORS) expect(today.has(d.id), d.id).toBe(true)
  })
})

describe('roots of the peoples', () => {
  it('tells the origin and the culture of every people, with its sources', () => {
    expect(Object.keys(PEOPLE_ROOTS).sort()).toEqual(PEOPLES_TODAY.map((p) => p.id).sort())
    for (const [id, r] of [...Object.entries(PEOPLE_ROOTS), ...PEOPLE_GROUPS.map((g) => [g.id, g] as const)]) {
      for (const x of [r.origin, r.culture]) {
        expect(x.s.length, id).toBeGreaterThan(0)
        for (const s of x.s) expect(SPREAD_SOURCES[s], `${id}: ${s}`).toBeTruthy()
      }
    }
  })

  it('groups peoples without making a people of them', () => {
    const ids = new Set(PEOPLES_TODAY.map((p) => p.id))
    for (const g of PEOPLE_GROUPS) {
      expect(ids.has(g.id), g.id).toBe(false)
      expect(nationById.has(g.id), g.id).toBe(false)
      expect(new Set(g.members).size, g.id).toBe(g.members.length)
      for (const m of g.members) expect(ids.has(m), `${g.id}: ${m}`).toBe(true)
      if (g.quoteOf) expect(PEOPLES_TODAY.find((p) => p.id === g.quoteOf)?.quote, g.id).toBeTruthy()
    }
    // The Arabs are the one people that cannot be among the ‘Ajam
    expect(PEOPLE_GROUPS.find((g) => g.id === 'ajam')!.members).not.toContain('arabs')
  })
})

describe('index of the peoples', () => {
  it('holds the same names as the datasets', () => {
    const want = [
      ...PEOPLES_TODAY.map((p) => ({ href: `/peoples/today#${p.id}`, name: p.name, prophets: undefined as string[] | undefined })),
      ...PEOPLE_GROUPS.map((p) => ({ href: `/peoples/today#${p.id}`, name: p.name, prophets: undefined })),
      ...NATIONS.map((n) => ({ href: `/peoples#${n.id}`, name: n.name, prophets: n.prophets.length ? n.prophets : undefined })),
      ...WORLD_CORE.map((c) => ({ href: `/peoples/world#${c.id}`, name: c.name, prophets: undefined })),
    ]
    expect(PEOPLE_INDEX.map(({ href, name, prophets }) => ({ href, name, prophets }))).toEqual(want)
  })

  it('finds the peoples readers ask for, in any language', () => {
    const first = (q: string) => searchPeoples(q).map((p) => p.href)
    for (const q of ['berbère', 'Amazigh', 'bereber', 'البربر', 'الأمازيغ']) expect(first(q), q).toContain('/peoples/today#amazigh')
    for (const q of ['Juifs', 'jews', 'يهود']) expect(first(q), q).toContain('/peoples/today#jews')
    for (const q of ['chrétien', 'Christians', 'نصارى', 'مسيحيون']) expect(first(q), q).toContain('/peoples/today#christians')
    for (const q of ['ajam', 'العجم']) expect(first(q), q).toContain('/peoples/today#ajam')
    for (const q of ['arabe', 'العرب']) expect(first(q), q).toContain('/peoples/today#arabs')
    expect(first('thamud')).toContain('/peoples#thamud')
    expect(first('')).toEqual([])
  })
})
