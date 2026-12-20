import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ARABIC_TYPEFACES, FONT_STYLES, TRADITIONS } from './arabicFonts'
import type { L4 } from './types'

const DIR = 'public/fonts/ar/'
const files = JSON.parse(readFileSync(`${DIR}files.json`, 'utf8')) as Record<string, { from: string; size: number; files: { file: string; weight: string; sha256: string }[] }>
const css = readFileSync('src/arabic-fonts.css', 'utf8')
const licences = readFileSync(`${DIR}LICENSES.txt`, 'utf8').replaceAll('\r\n', '\n')
// Reem Kufi comes with the site itself
const library = ARABIC_TYPEFACES.filter((f) => f.id !== 'reem')

describe('the library of Arabic typefaces', () => {
  it('describes every file, and has a file for everything it describes', () => {
    expect(library.map((f) => f.id).sort()).toEqual(Object.keys(files).sort())
    const wanted = Object.values(files).flatMap((f) => f.files.map((x) => x.file))
    expect(readdirSync(DIR).filter((f) => f.endsWith('.woff2')).sort()).toEqual(wanted.sort())
  })

  it('serves the files that were downloaded, unchanged', () => {
    for (const f of Object.values(files).flatMap((x) => x.files)) {
      expect(createHash('sha256').update(readFileSync(DIR + f.file)).digest('hex').slice(0, 16), f.file).toBe(f.sha256)
    }
  })

  it('has one rule per file, with the size of its family', () => {
    for (const [id, f] of Object.entries(files)) for (const x of f.files) expect(css).toContain(`font-family: 'ar-${id}'; src: url('/fonts/ar/${x.file}') format('woff2'); font-weight: ${x.weight}; font-display: swap; size-adjust: ${f.size}%;`)
    expect(css.match(/@font-face/g)).toHaveLength(Object.values(files).flatMap((f) => f.files).length)
  })

  it('gives the copyright line of every typeface, and the text of the licence', () => {
    for (const id of Object.keys(files)) expect(licences, id).toMatch(new RegExp(`^${id} \\(.*\\)\\n  .*copyright.*\\d{4}`, 'im'))
    expect(licences).toContain('SIL OPEN FONT LICENSE Version 1.1')
  })

  it('has a style, a tradition, an author and a text in four languages for each', () => {
    const full = (x: L4, id: string) => {
      for (const l of ['en', 'fr', 'ar', 'es'] as const) expect(x[l].length, `${id} ${l}`).toBeGreaterThan(2)
      expect(x.ar, id).not.toMatch(/[A-Za-z]/)
    }
    const styles = new Set(FONT_STYLES.map((s) => s.id))
    for (const f of ARABIC_TYPEFACES) {
      expect(styles.has(f.style), f.id).toBe(true)
      expect(f.by.length, f.id).toBeGreaterThan(2)
      expect(f.url, f.id).toMatch(/^https:\/\//)
      full(f.note, f.id)
    }
    for (const s of FONT_STYLES) for (const x of [s.title, s.origin, s.text]) full(x, s.id)
    for (const [id, x] of Object.entries(TRADITIONS)) {
      full(x, id)
      expect(ARABIC_TYPEFACES.some((f) => f.tradition === id), id).toBe(true)
    }
  })
})
