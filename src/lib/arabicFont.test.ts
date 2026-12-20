import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ARABIC_TYPEFACES } from '../data/arabicFonts'
import { applyFont, KUFI, MENU_FONTS, MUSHAF_FONTS, type FontChoice } from './arabicFont'

const css = readFileSync('src/arabic-fonts.css', 'utf8')
const shell = readFileSync('index.html', 'utf8')
const root = document.documentElement
const NASKH: FontChoice = { id: 'noto-naskh-arabic', name: 'Noto Naskh Arabic', read: true }
const GULZAR: FontChoice = { id: 'gulzar', name: 'Gulzar', read: true, tall: true }
const OI: FontChoice = { id: 'oi', name: 'Oi', read: false }

/** What the page looks like after a choice: the variables and the data attributes of <html>. */
const look = () => ({ style: root.getAttribute('style') || '', font: root.dataset.arFont, tall: root.dataset.arTall })
const clean = () => {
  root.removeAttribute('style')
  delete root.dataset.arFont
  delete root.dataset.arTall
}

describe('the choice of the Arabic typeface', () => {
  beforeEach(() => {
    localStorage.clear()
    clean()
    vi.resetModules()
  })

  it('has every font of the menu in the library, under the same name', () => {
    for (const f of MENU_FONTS) expect(ARABIC_TYPEFACES.find((x) => x.id === f.id)).toMatchObject({ name: f.name, use: f.read ? 'read' : 'title' })
    for (const id of MUSHAF_FONTS) expect(ARABIC_TYPEFACES.some((x) => x.id === id)).toBe(true)
  })

  it('always ends in a typeface that has the missing signs', () => {
    applyFont(NASKH)
    expect(root.style.getPropertyValue('--font-arabic')).toBe("'ar-noto-naskh-arabic', 'Reem Kufi Variable'")
    expect(root.style.getPropertyValue('--font-arabic-read')).toBe("'ar-noto-naskh-arabic', 'Amiri'")
    expect(root.style.getPropertyValue('--font-arabic-mushaf')).toBe("'ar-noto-naskh-arabic', 'Amiri Quran'")
  })

  it('changes the Qur’an only with a typeface that has every sign of the Mushaf', () => {
    for (const f of ARABIC_TYPEFACES) {
      clean()
      applyFont({ id: f.id, name: f.name, read: true })
      expect(Boolean(root.style.getPropertyValue('--font-arabic-mushaf')), f.id).toBe(MUSHAF_FONTS.includes(f.id))
    }
  })

  it('leaves hadith and supplications in Amiri with a typeface made for titles', () => {
    applyFont(OI)
    expect(root.style.getPropertyValue('--font-arabic')).toContain('ar-oi')
    expect(root.style.getPropertyValue('--font-arabic-read')).toBe('')
  })

  it('goes back to the style sheet with Kufi', () => {
    applyFont(GULZAR)
    expect(look()).toMatchObject({ font: 'gulzar', tall: '' })
    applyFont(KUFI)
    expect(look()).toEqual({ style: '', font: undefined, tall: undefined })
    expect(css).toContain("--font-arabic: 'Reem Kufi Variable';")
  })

  it('is set by the first script of the page exactly as by the app', () => {
    const script = /<script>([\s\S]*?)<\/script>/.exec(shell)![1]!.replace(/if \(\/\^.*getElementById\('hero'\).*/, '')
    for (const choice of [NASKH, GULZAR, OI, KUFI, { id: 'my-1a2b3c4d', name: 'Mine', read: false }]) {
      localStorage.setItem('shajara:ar-font', JSON.stringify(choice))
      clean()
      new Function(script)()
      const first = look()
      clean()
      applyFont(choice)
      expect(first, choice.id).toEqual(look())
    }
  })

  it('is kept for the next visit', async () => {
    const first = await import('./arabicFont')
    expect(first.arabicStack()).toBe('"Reem Kufi Variable"')
    first.setArabicFont(NASKH)
    vi.resetModules()
    const next = await import('./arabicFont')
    expect(next.arabicStack()).toBe('"ar-noto-naskh-arabic", "Reem Kufi Variable"')
    next.setArabicFont(next.KUFI)
    expect(root.dataset.arFont).toBeUndefined()
  })

  it('understands the choice saved by v2.19.0', async () => {
    localStorage.setItem('shajara:ar-font', '"scheherazade"')
    const { arabicStack } = await import('./arabicFont')
    expect(arabicStack()).toBe('"ar-scheherazade-new", "Reem Kufi Variable"')
  })

  it('ignores a saved value that is not a font name', async () => {
    for (const bad of ['"<b>"', '{"id":"a\'b"}', '{}', '7', 'not json']) {
      vi.resetModules()
      localStorage.setItem('shajara:ar-font', bad)
      const { arabicStack } = await import('./arabicFont')
      expect(arabicStack(), bad).toBe('"Reem Kufi Variable"')
    }
  })
})
