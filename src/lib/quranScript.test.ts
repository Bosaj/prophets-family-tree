import { describe, expect, it } from 'vitest'
import { oldScript, SHAPES } from './quranScript'

// The verses are the text of the Mushaf as alquran.cloud sends it.
const ALAQ = 'ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ'
const IKHLAS = 'قُلْ هُوَ ٱللَّهُ أَحَدٌ'

describe('the old script', () => {
  it('leaves one shape for several letters, without any dot or vowel', () => {
    expect(oldScript(ALAQ).bare).toBe('اڡرا ٮاسم رٮک الدى حلٯ')
    expect(oldScript(IKHLAS).bare).toBe('ڡل هو الله احد')
    for (const v of [ALAQ, IKHLAS]) expect(oldScript(v).bare).not.toMatch(/[\u064b-\u0652\u0670بتثجخذزشضظغفقنيك]/)
  })

  it('keeps the dots of the letters in the third stage, at the same places', () => {
    const o = oldScript(ALAQ)
    expect(o.dotted).toBe('اقرا باسم ربك الذى خلق')
    expect(o.dotted).toHaveLength(o.bare.length)
  })

  it('places each vowel as Abu al-Aswad dictated: above, below, in front, and two dots for tanwin', () => {
    const o = oldScript(IKHLAS)
    const of = (at: number) => o.vowels.find((v) => v.at === at)
    expect(of(0)).toEqual({ at: 0, place: 'front', two: false }) // qul: damma
    expect(of(o.bare.length - 1)).toEqual({ at: o.bare.length - 1, place: 'front', two: true }) // ahadun: tanwin
    expect(oldScript(ALAQ).vowels.find((v) => v.at === 5)).toEqual({ at: 5, place: 'below', two: false }) // bi: kasra
    for (const v of o.vowels) expect(o.bare[v.at]).not.toBe(' ')
  })

  it('shows shapes that the letters they stand for really take', () => {
    for (const s of SHAPES) {
      const shape = s.shape.replace('ـ', '')
      for (const l of s.letters.split(' ')) expect(oldScript(`${l}ا`).bare[0], l).toBe(shape)
    }
  })
})
