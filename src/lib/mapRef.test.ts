import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { coordText, mapRef } from './mapRef'

describe('references on the map', () => {
  it('are in Arabic script for Arabic readers', () => {
    expect(mapRef('Al-Isra 17:1', 'ar')).toBe('القرآن 17:1')
    expect(mapRef('Ibrahim 14:37, Al-Baqarah 2:127', 'ar')).toBe('القرآن 14:37، 2:127')
    expect(mapRef('Yusuf 12:10, 15', 'ar')).toBe('القرآن 12:10, 15')
    expect(mapRef('Musnad Ahmad 18957', 'ar')).toBe('مسند أحمد 18957')
    expect(mapRef('Nafh at-Tib', 'ar')).toBe('نفح الطيب')
    expect(mapRef('Al-Isra 17:1', 'fr')).toBe('Al-Isra 17:1')
  })

  it('leave no Latin letters in any reference of the map', () => {
    const map = readFileSync('src/components/TopographyMap.tsx', 'utf8')
    const refs = [...map.matchAll(/quranRef: '((?:[^'\\]|\\.)+)'/g)].map((m) => m[1]!.replace(/\\'/g, "'"))
    expect(refs.length).toBeGreaterThan(90)
    expect(refs.map((r) => mapRef(r, 'ar')).filter((r) => /[A-Za-z]/.test(r))).toEqual([])
  })

  it('write the hemisphere, not a minus sign', () => {
    expect(coordText(41.0478, 28.9342)).toBe('41.0478° N, 28.9342° E')
    expect(coordText(-8.96, -5.6)).toBe('8.9600° S, 5.6000° W')
  })
})
