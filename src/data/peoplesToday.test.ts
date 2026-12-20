import { describe, expect, it } from 'vitest'
import { nationById } from './nations'
import { parseRef } from './sources'
import { PEOPLES_TODAY, SPREAD_PRINCIPLES, SPREAD_QUOTES, SPREAD_REFS, SPREAD_REGIONS, SPREAD_SOURCES, SPREAD_WAYS, WORLD_2020, type Told } from './peoplesToday'
import { PEOPLE_GROUPS, PEOPLE_ROOTS } from './peoplesRoots'
import type { L4 } from './types'

/** Every four-language text in the dataset, found by shape. */
function texts(v: unknown, out: L4[] = []): L4[] {
  if (Array.isArray(v)) v.forEach((x) => texts(x, out))
  else if (v && typeof v === 'object') {
    if ('en' in v && 'fr' in v && 'es' in v) out.push(v as L4)
    else Object.values(v).forEach((x) => texts(x, out))
  }
  return out
}
const all = texts([PEOPLES_TODAY, SPREAD_REGIONS, SPREAD_PRINCIPLES, SPREAD_WAYS, SPREAD_SOURCES, WORLD_2020])
const told: [string, Told][] = [
  ...PEOPLES_TODAY.flatMap((p) => (['before', 'arrival', 'kept', 'trace'] as const).flatMap((k): [string, Told][] => (p[k] ? [[`${p.id}.${k}`, p[k]]] : []))),
  ...SPREAD_WAYS.map((w): [string, Told] => [`way.${w.id}`, w.told]),
  ...Object.entries(PEOPLE_ROOTS).flatMap(([id, r]): [string, Told][] => [[`${id}.origin`, r.origin], [`${id}.culture`, r.culture]]),
  ...PEOPLE_GROUPS.flatMap((g): [string, Told][] => [[`${g.id}.origin`, g.origin], [`${g.id}.culture`, g.culture], [`${g.id}.today`, g.today]]),
]

describe('peoples of today', () => {
  it('has unique ids that do not clash with the peoples of the Qur’an, and fills every region', () => {
    expect(new Set(PEOPLES_TODAY.map((p) => p.id)).size).toBe(PEOPLES_TODAY.length)
    for (const p of PEOPLES_TODAY) {
      expect(nationById.has(p.id), p.id).toBe(false)
      if (p.seeAlso) expect(nationById.has(p.seeAlso), `${p.id}: ${p.seeAlso}`).toBe(true)
      expect(p.ways.length, p.id).toBeGreaterThan(0)
    }
    for (const r of SPREAD_REGIONS) expect(PEOPLES_TODAY.some((p) => p.region === r.id), r.id).toBe(true)
  })

  it('is written in the four languages', () => {
    expect(all.length).toBeGreaterThan(250)
    for (const x of all) for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l]?.trim(), x.en).toBeTruthy()
  })

  it('gives every statement of history a source, and uses every source', () => {
    for (const [where, x] of told) {
      expect(x.s.length, where).toBeGreaterThan(0)
      expect(new Set(x.s).size, where).toBe(x.s.length)
    }
    const used = new Set<string>(['pew', ...told.flatMap(([, x]) => x.s)])
    for (const [k, s] of Object.entries(SPREAD_SOURCES)) {
      expect(s.url, k).toMatch(/^https:\/\//)
      // Arabic readers get the title in Arabic, not the English one
      expect(s.label.ar, k).not.toMatch(/[A-Za-z]{3,}/)
      expect(used.has(k), `unused source ${k}`).toBe(true)
    }
  })

  it('backs every number with a statement that has a source', () => {
    // Numbers stand only in sourced statements, in the dates of the map and in the Pew figures
    for (const p of PEOPLES_TODAY) expect(`${p.name.en}${p.point.label.en}`, p.id).not.toMatch(/\d/)
  })

  it('gives what it says of the Qur’an and the hadith a reference of that level', () => {
    for (const p of PEOPLES_TODAY) {
      if (!p.fact) continue
      const kinds = (p.fact.r ?? []).map((r) => parseRef(r).kind)
      if (p.fact.l === 'quran') expect(kinds, p.id).toContain('quran')
      else expect((p.fact.r ?? []).some((r) => /^(bukhari|muslim):/.test(r)), p.id).toBe(true)
    }
    for (const x of SPREAD_PRINCIPLES) for (const r of x.r) expect(parseRef(r).kind, x.id).toBe('quran')
    for (const { where, r } of SPREAD_REFS) expect(r.length, where).toBeGreaterThan(0)
    for (const x of SPREAD_QUOTES) expect(x.ar, x.where).toMatch(/[؀-ۿ]/)
  })

  it('puts one point on the map for each people, inside the world', () => {
    for (const { id, point } of PEOPLES_TODAY) {
      expect(Math.abs(point.lat), id).toBeLessThan(70)
      expect(Math.abs(point.lng), id).toBeLessThan(180)
    }
    expect(new Set(PEOPLES_TODAY.map((p) => `${p.point.lat},${p.point.lng}`)).size).toBe(PEOPLES_TODAY.length)
  })

  it('never speaks of races, and keeps Mushaf brackets and placeholders out of its texts', () => {
    for (const x of all) {
      expect(x.en).not.toMatch(/\braces?\b/i)
      expect(x.fr).not.toMatch(/\braces?\b/i)
      expect(x.es).not.toMatch(/\brazas?\b/i)
      expect(`${x.en}${x.fr}${x.ar}${x.es}`).not.toMatch(/[﴿﴾]|@@/)
    }
  })
})
