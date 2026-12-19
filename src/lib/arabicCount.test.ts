import { describe, expect, it } from 'vitest'
import { arabicCount } from './arabicCount'

const day = { one: 'يوم', two: 'يومين', few: 'أيام', many: 'يومًا', other: 'يوم' }

describe('arabicCount', () => {
  it('gives each number its form of the noun', () => {
    expect(arabicCount(1, day)).toBe('يوم')
    expect(arabicCount(2, day)).toBe('يومين')
    expect(arabicCount(3, day)).toBe('3 أيام')
    expect(arabicCount(10, day)).toBe('10 أيام')
    expect(arabicCount(11, day)).toBe('11 يومًا')
    expect(arabicCount(99, day)).toBe('99 يومًا')
    expect(arabicCount(100, day)).toBe('100 يوم')
    expect(arabicCount(103, day)).toBe('103 أيام')
    expect(arabicCount(354, day)).toBe('354 يومًا')
  })
  it('uses the 11+ form for hundreds when no other is given', () => {
    expect(arabicCount(100, { one: 'مرة', two: 'مرتين', few: 'مرات', many: 'مرة' })).toBe('100 مرة')
  })
})
