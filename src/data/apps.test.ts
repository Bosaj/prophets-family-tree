import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { searchApps } from '../components/Search'
import { APPS } from './apps'
import { APPS_INDEX } from './appsIndex'
import type { L4 } from './types'

const LANGS = ['en', 'fr', 'ar', 'es'] as const

/** Width and height written in a WebP file. */
function sizeOf(file: string): [number, number] {
  const b = readFileSync(file)
  if (b.toString('latin1', 12, 16) === 'VP8L') {
    const bits = b.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
}

describe('the page about the other free apps', () => {
  it('writes everything in four languages', () => {
    for (const a of [...APPS]) {
      const texts: L4[] = [a.intro, ...a.chips, ...a.points.flatMap((p) => [p.title, p.text]), ...a.steps, ...a.know, a.get.label, a.get.note, ...a.more.map((m) => m.label), ...LANGS.flatMap((l) => [a.main[l].caption, ...a.gallery[l].map((s) => s.caption)])]
      for (const x of texts) for (const l of LANGS) expect(x[l]?.trim(), `${a.id} ${x.en} ${l}`).toBeTruthy()
    }
    expect(APPS.map((a) => a.id)).toEqual(APPS_INDEX.map((a) => a.id))
    for (const a of APPS_INDEX) expect(a.href).toBe(`/apps#${a.id}`)
  })

  it('shows pictures that exist, in the size they declare', () => {
    for (const a of APPS) {
      expect(existsSync(`public/img/apps/${a.id}.svg`)).toBe(true)
      for (const s of LANGS.flatMap((l) => [a.main[l], ...a.gallery[l]])) expect(sizeOf(`public/img/apps/${s.file}.webp`), s.file).toEqual([s.w, s.h])
    }
  })

  it('leads only to the author’s own pages, and to the latest version of the file', () => {
    for (const a of APPS) for (const url of [a.get.url, a.source, ...a.more.map((m) => m.url)]) expect(url).toMatch(/^https:\/\/(github\.com\/Bosaj\/|bosaj\.github\.io\/|tarawih-display\.vercel\.app\/)/)
    expect(APPS[0]!.get.url).toContain('/releases/latest/download/')
  })

  it('is found from the search box', () => {
    for (const q of ['3ibada', 'ibada', 'عبادة', 'windows', 'habous']) expect(searchApps(q).map((a) => a.id), q).toContain('ibada')
    for (const q of ['tarawih', 'التراويح', 'écran', 'warsh']) expect(searchApps(q).map((a) => a.id), q).toContain('tarawih')
    expect(searchApps('ad')).toEqual([])
  })
})
