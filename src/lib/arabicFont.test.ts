import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ARABIC_FONTS } from './arabicFont'

const css = readFileSync('src/arabic-fonts.css', 'utf8')
const shell = readFileSync('index.html', 'utf8')
const others = ARABIC_FONTS.filter((f) => f.id !== 'reem')

describe('the choice of the Arabic typeface', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.arFont
    vi.resetModules()
  })

  it('has a typeface, a rule and an entry in the first script for every choice', () => {
    for (const f of others) {
      expect(css).toContain(`font-family: '${f.family}'`)
      expect(css).toContain(`html[data-ar-font='${f.id}']`)
      expect(shell).toMatch(new RegExp(`\\^\\([a-z|]*\\b${f.id}\\b[a-z|]*\\)\\$`))
    }
  })

  it('always ends in a typeface that has the missing signs', () => {
    for (const [, stack] of css.matchAll(/--font-arabic: ([^;]+);/g)) expect(stack).toMatch(/'Reem Kufi Variable'$/)
    for (const [, stack] of css.matchAll(/--font-arabic-mushaf: ([^;]+);/g)) expect(stack).toMatch(/'Amiri Quran'$/)
  })

  it('changes the Qur’an only with a typeface that has every sign of the Mushaf', () => {
    const changed = [...css.matchAll(/html\[data-ar-font='(\w+)'\] \{([^}]*)\}/g)].filter(([, , rule]) => rule!.includes('mushaf')).map(([, id]) => id)
    expect(changed).toEqual(['naskh', 'scheherazade'])
  })

  it('never touches the author’s name', () => {
    expect(css).not.toContain('maghribi')
  })

  it('is kept for the next visit, and Kufi removes it', async () => {
    const first = await import('./arabicFont')
    expect(first.arabicStack()).toBe('"Reem Kufi Variable"')
    first.setArabicFont('naskh')
    expect(document.documentElement.dataset.arFont).toBe('naskh')
    expect(first.arabicStack()).toBe('"Shajara Naskh", "Reem Kufi Variable"')
    vi.resetModules()
    const next = await import('./arabicFont')
    expect(next.arabicStack()).toBe('"Shajara Naskh", "Reem Kufi Variable"')
    next.setArabicFont('reem')
    expect(document.documentElement.dataset.arFont).toBeUndefined()
  })

  it('ignores a saved value it does not know', async () => {
    localStorage.setItem('shajara:ar-font', '"comic"')
    const { arabicStack } = await import('./arabicFont')
    expect(arabicStack()).toBe('"Reem Kufi Variable"')
  })
})
