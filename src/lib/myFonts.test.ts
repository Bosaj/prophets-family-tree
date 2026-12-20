import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { asChoice, MAX_BYTES, addMyFont, readFontInfo, type MyFont } from './myFonts'

// Two small parts of Bouazzi Maghribi (Open Font License)
const load = (name: string) => new Uint8Array(readFileSync(`src/test/${name}`)).buffer
const arabic = load('arabic-letters.ttf')
const tag = (n: number) => {
  const v = new DataView(new ArrayBuffer(64))
  v.setUint32(0, n)
  return v.buffer
}

describe('the reader’s own font files', () => {
  it('reads the name, the author and the letters of a file', () => {
    const info = readFontInfo(arabic)
    expect(info).toMatchObject({ family: 'Bouazzi Maghribi', arabic: true, latin: false, vowels: true })
    expect(JSON.stringify(info)).toContain('Gallah')
  })

  it('sees that a file does not have the whole Arabic alphabet', () => {
    expect(readFontInfo(load('one-letter.ttf'))).toMatchObject({ arabic: false, vowels: false })
  })

  it('refuses what is not one font, and says why', () => {
    expect(readFontInfo(new TextEncoder().encode('<html>not a font at all</html>').buffer as ArrayBuffer)).toBe('not-a-font')
    expect(readFontInfo(new ArrayBuffer(3))).toBe('not-a-font')
    expect(readFontInfo(tag(0x74746366))).toBe('collection')
    expect(readFontInfo(arabic.slice(0, 400))).toBe('not-a-font') // a file cut short
  })

  it('accepts compressed files, without knowing their letters', () => {
    expect(readFontInfo(tag(0x774f4632))).toEqual({})
  })

  it('refuses a file that is too large before reading it', async () => {
    const big = { size: MAX_BYTES + 1, name: 'big.ttf' } as File
    expect(await addMyFont(big)).toBe('too-big')
  })

  it('uses a file for hadith and supplications only when it has the vowel signs', () => {
    const font = { id: 'my-1', name: 'Mine', info: {} } as MyFont
    expect(asChoice(font).read).toBe(false)
    expect(asChoice({ ...font, info: { vowels: true } }).read).toBe(true)
  })
})
