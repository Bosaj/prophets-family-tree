import { buildLayout, lineage, relativesOf, type LayoutFilterOptions } from './layout'
import { parsePath, hrefOf } from './router'
import { dropOldQuranEnc, loadPassage, QURANENC_CACHE, retry, throttle } from './quran'
import { fold, search } from '../components/Search'
import { people } from '../data/people'

describe('layout', () => {
  it('draws everyone, or only the prophets', () => {
    expect(buildLayout(true).nodes).toHaveLength(people.length)
    expect(buildLayout(false).nodes).toHaveLength(25)
  })

  it('lays out sideways, and mirrors for Arabic', () => {
    const ltr = buildLayout(true, true, false)
    const rtl = buildLayout(true, true, true)
    const adamL = ltr.nodes.find((n) => n.id === 'adam')!
    const adamR = rtl.nodes.find((n) => n.id === 'adam')!
    const isaL = ltr.nodes.find((n) => n.id === 'isa')!
    expect(adamL.x).toBeLessThan(isaL.x)
    expect(adamR.x).toBeGreaterThan(rtl.nodes.find((n) => n.id === 'isa')!.x)
    expect(ltr.width).toBeGreaterThan(ltr.height)

    const getR = (id: string) => rtl.nodes.find((n) => n.id === id)!
    const getL = (id: string) => ltr.nodes.find((n) => n.id === id)!

    // In both RTL and LTR, wives should have the exact same X as their prophet husband (vertical line)
    expect(getR('hawwa').x).toBe(getR('adam').x)
    expect(getL('hawwa').x).toBe(getL('adam').x)

    expect(getR('hajar').x).toBe(getR('ibrahim').x)
    expect(getR('sarah').x).toBe(getR('ibrahim').x)
    expect(getL('hajar').x).toBe(getL('ibrahim').x)
    expect(getL('sarah').x).toBe(getL('ibrahim').x)

    expect(getR('safura').x).toBe(getR('musa').x)
    expect(getL('safura').x).toBe(getL('musa').x)

    const wivesOfMuhammad = ['khadijah', 'mariyah', 'sawdah', 'aisha', 'hafsah', 'zaynab_khuzaymah', 'umm_salamah', 'zaynab_jahsh', 'juwayriyah', 'umm_habibah', 'safiyyah', 'maymunah']
    for (const wid of wivesOfMuhammad) {
      expect(getR(wid).x).toBe(getR('muhammad').x)
      expect(getL(wid).x).toBe(getL('muhammad').x)
    }

    const vert = buildLayout(true, false)
    expect(vert.nodes).toHaveLength(people.length)
    const getV = (id: string) => vert.nodes.find((n) => n.id === id)!
    // In vertical layout (phones), spouses are horizontal to their prophet husband (exact same Y)
    expect(getV('hawwa').y).toBe(getV('adam').y)
    expect(getV('hawwa').x).not.toBe(getV('adam').x)
    expect(getV('safura').y).toBe(getV('musa').y)
    expect(getV('safura').x).not.toBe(getV('musa').x)
    expect(getV('hajar').y).toBe(getV('ibrahim').y)
    expect(getV('sarah').y).toBe(getV('ibrahim').y)

    for (const wid of wivesOfMuhammad) {
      expect(getV(wid).y).toBe(getV('muhammad').y)
    }

    // Helper to find true visual overlaps in any layout
    const checkOverlaps = (layoutNodes: typeof rtl.nodes) => {
      const issues: string[] = []
      for (let i = 0; i < layoutNodes.length; i++) {
        for (let j = i + 1; j < layoutNodes.length; j++) {
          const a = layoutNodes[i]!
          const b = layoutNodes[j]!
          const dx = Math.abs(a.x - b.x)
          const dy = Math.abs(a.y - b.y)
          const hasProphet = a.person.kind === 'prophet' || b.person.kind === 'prophet'
          const minVerticalGap = hasProphet ? 85 : 70
          if (dx < 35 && dy < minVerticalGap) {
            issues.push(`Column overlap: ${a.id} & ${b.id} [dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)}]`)
          } else if (dx < 55 && dy < 55) {
            issues.push(`Direct overlap: ${a.id} & ${b.id} [dx=${dx.toFixed(0)}, dy=${dy.toFixed(0)}]`)
          }
        }
      }
      return issues
    }

    const filterPermutations: LayoutFilterOptions[] = []
    for (const includeFamily of [true, false]) {
      for (const showSpouses of [true, false]) {
        for (const showChildren of [true, false]) {
          for (const showExtendedFamily of [true, false]) {
            filterPermutations.push({ includeFamily, showSpouses, showChildren, showExtendedFamily })
          }
        }
      }
    }

    // Verify all 16 filter permutations have ZERO overlaps in RTL, LTR, and Vertical orientations
    for (const f of filterPermutations) {
      const layoutRtl = buildLayout(f, true, true)
      const layoutLtr = buildLayout(f, true, false)
      const layoutVert = buildLayout(f, false, false)

      expect(checkOverlaps(layoutRtl.nodes)).toEqual([])
      expect(checkOverlaps(layoutLtr.nodes)).toEqual([])
      expect(checkOverlaps(layoutVert.nodes)).toEqual([])
    }
  })

  it('traces lineage back to Adam', () => {
    expect(lineage('isa')).toEqual(['isa', 'maryam', 'imran', 'yaqub', 'ishaq', 'ibrahim', 'azar', 'nuh', 'idris', 'shith', 'adam'])
    expect(lineage('muhammad').slice(0, 3)).toEqual(['muhammad', 'ismail', 'ibrahim'])
  })

  it('finds relatives from both sides of a link', () => {
    const musa = relativesOf('musa').map((r) => `${r.rel}:${r.person.id}`)
    expect(musa).toContain('relSibling:harun')
    expect(musa).toContain('relAncestor:yaqub')
    const isa = relativesOf('isa').map((r) => `${r.rel}:${r.person.id}`)
    expect(isa).toEqual(expect.arrayContaining(['relParent:maryam', 'relCousin:yahya']))
  })
})

describe('router', () => {
  it('parses and builds paths', () => {
    expect(parsePath('/')).toEqual({ name: 'home' })
    expect(parsePath('/p/musa')).toEqual({ name: 'person', id: 'musa' })
    expect(parsePath('/p/zaynab_khuzaymah')).toEqual({ name: 'person', id: 'zaynab_khuzaymah' })
    expect(parsePath('/tree', '?focus=isa')).toEqual({ name: 'tree', focus: 'isa' })
    expect(parsePath('/timeline/')).toEqual({ name: 'timeline' })
    expect(parsePath('/stature/')).toEqual({ name: 'stature' })
    expect(parsePath('/stories/')).toEqual({ name: 'stories' })
    expect(parsePath('/peoples/')).toEqual({ name: 'peoples' })
    expect(parsePath('/peoples/today/')).toEqual({ name: 'peoplesToday' })
    expect(parsePath('/peoples/prophets')).toEqual({ name: 'prophetOrigins' })
    expect(parsePath('/peoples/world/')).toEqual({ name: 'world' })
    expect(parsePath('/hijri/years/')).toEqual({ name: 'hijriYears' })
    expect(parsePath('/fasting/')).toEqual({ name: 'fasting' })
    expect(parsePath('/apps/')).toEqual({ name: 'apps' })
    expect(hrefOf({ name: 'apps' })).toBe('/apps')
    expect(hrefOf({ name: 'fasting' })).toBe('/fasting')
    expect(parsePath('/hijri/years', '?month=9')).toEqual({ name: 'hijriYears', month: 9 })
    for (const bad of ['?month=13', '?month=0', '?month=x', '?month=1.5']) expect(parsePath('/hijri/years', bad), bad).toEqual({ name: 'hijriYears' })
    expect(parsePath('/fonts')).toEqual({ name: 'fonts' })
    expect(parsePath('/quran/')).toEqual({ name: 'quran' })
    expect(parsePath('/map')).toEqual({ name: 'map' })
    expect(parsePath('/map', '?focus=hud')).toEqual({ name: 'map', focus: 'hud' })
    expect(parsePath('/map', '?people=ad')).toEqual({ name: 'map', people: 'ad' })
    expect(parsePath('/map', '?spread=hui')).toEqual({ name: 'map', spread: 'hui' })
    expect(parsePath('/map', '?world=vikings')).toEqual({ name: 'map', world: 'vikings' })
    expect(hrefOf({ name: 'peoples' })).toBe('/peoples')
    expect(hrefOf({ name: 'peoplesToday' })).toBe('/peoples/today')
    expect(hrefOf({ name: 'prophetOrigins' })).toBe('/peoples/prophets')
    expect(hrefOf({ name: 'world' })).toBe('/peoples/world')
    expect(hrefOf({ name: 'map', world: 'vikings' })).toBe('/map?world=vikings')
    expect(hrefOf({ name: 'hijriYears' })).toBe('/hijri/years')
    expect(hrefOf({ name: 'hijriYears', month: 9 })).toBe('/hijri/years?month=9')
    expect(hrefOf({ name: 'fonts' })).toBe('/fonts')
    expect(hrefOf({ name: 'quran' })).toBe('/quran')
    expect(hrefOf({ name: 'map', spread: 'hui' })).toBe('/map?spread=hui')
    expect(hrefOf({ name: 'map', people: 'ad' })).toBe('/map?people=ad')
    expect(parsePath('/nope')).toEqual({ name: 'notfound' })
    expect(hrefOf({ name: 'tree', focus: 'nuh' })).toBe('/tree?focus=nuh')
    expect(hrefOf({ name: 'stature' })).toBe('/stature')
    expect(hrefOf({ name: 'stories' })).toBe('/stories')
  })
})

describe('search', () => {
  it('ignores accents, diacritics and hamza forms', () => {
    expect(fold('Ibrâhîm')).toBe('ibrahim')
    expect(fold('إبْرَاهِيم')).toBe(fold('ابراهيم'))
  })
  it('finds by name, Biblical name, Arabic name and story words', () => {
    expect(search('ibrahim')[0]?.id).toBe('ibrahim')
    expect(search('Moses')[0]?.id).toBe('musa')
    expect(search('ابراهيم')[0]?.id).toBe('ibrahim')
    expect(search('camel').map((p) => p.id)).toContain('salih')
    expect(search('')).toHaveLength(25)
  })
})

describe('Qur’an loader', () => {
  it('requests the right range and editions, and strips the basmala from verse 1', async () => {
    const urls: string[] = []
    const fake = (async (url: string) => {
      urls.push(url)
      return new Response(
        JSON.stringify({
          data: [
            { name: 'سُورَةُ العَلَقِ', englishName: "Al-'Alaq", ayahs: [{ number: 6098, numberInSurah: 1, text: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ٱقْرَأْ بِٱسْمِ رَبِّكَ' }] },
            { name: '', englishName: '', ayahs: [{ number: 6098, numberInSurah: 1, text: 'Recite in the name of your Lord' }] },
          ],
        }),
      )
    }) as typeof fetch
    const p = await loadPassage('96:1', 'en', fake)
    expect(urls).toContain('https://api.alquran.cloud/v1/surah/96/editions/quran-uthmani,en.sahih?offset=0&limit=1')
    expect(p.ayahs[0]!.arabic).toBe('ٱقْرَأْ بِٱسْمِ رَبِّكَ')
    expect(p.ayahs[0]!.translation).toMatch(/Recite/)
  })

  it('strips the basmala that starts with a shadda too, as alquran.cloud writes it in surahs 95 and 97', async () => {
    const verse = 'إِنَّآ أَنزَلْنَٰهُ فِى لَيْلَةِ ٱلْقَدْرِ'
    // The API sends the shadda first; Unicode normalisation puts the kasra first. Both are the same text.
    for (const marks of ['\u0651\u0650', '\u0650\u0651']) {
      const fake = (async () =>
        new Response(
          JSON.stringify({
            data: [
              { name: 'سُورَةُ القَدۡرِ', englishName: 'Al-Qadr', ayahs: [{ number: 6126, numberInSurah: 1, text: `ب${marks}سْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ${verse}` }] },
              { name: '', englishName: '', ayahs: [{ number: 6126, numberInSurah: 1, text: 'Indeed, We sent it down' }] },
            ],
          }),
        )) as typeof fetch
      expect((await loadPassage('97:1', 'en', fake)).ayahs[0]!.arabic).toBe(verse)
    }
  })

  it('shows the QuranEnc translation unchanged, with its translator, version and footnotes', async () => {
    const fake = (async (url: string) => {
      if (url.startsWith('https://api.alquran.cloud'))
        return new Response(
          JSON.stringify({
            data: [
              { name: 'سُورَةُ الإِخۡلَاصِ', englishName: 'Al-Ikhlaas', ayahs: [{ number: 6222, numberInSurah: 1, text: 'قُلۡ هُوَ ٱللَّهُ أَحَدٌ' }] },
              { name: '', englishName: '', ayahs: [{ number: 6222, numberInSurah: 1, text: 'Fallback text' }] },
            ],
          }),
        )
      if (url === 'https://quranenc.com/api/v1/translations/list/es') return new Response(JSON.stringify({ translations: [{ key: 'spanish_garcia', version: '9.9.9' }] }))
      if (url === 'https://quranenc.com/api/v1/translation/aya/spanish_garcia/112/1?v=9.9.9')
        return new Response(JSON.stringify({ result: { translation: '1. Di: Él es Dios, Uno[1].', footnotes: '[1] Nota.' } }))
      return new Response('', { status: 404 })
    }) as typeof fetch
    const p = await loadPassage('112:1', 'es', fake)
    expect(p.ayahs[0]!.translation).toBe('1. Di: Él es Dios, Uno[1].')
    expect(p.ayahs[0]!.footnotes).toBe('[1] Nota.')
    expect(p.source).toEqual({ name: 'Isa Garcia', quranEnc: { key: 'spanish_garcia', version: '9.9.9', url: 'https://quranenc.com/es/browse/spanish_garcia/112' } })
  })

  it('asks for QuranEnc verses at the version it shows, so a cached verse never sits next to a newer number (#55)', async () => {
    const urls: string[] = []
    const fake = (async (url: string) => {
      urls.push(url)
      if (url.startsWith('https://api.alquran.cloud'))
        return new Response(
          JSON.stringify({
            data: [
              { name: 'x', englishName: 'x', ayahs: [{ number: 6224, numberInSurah: 3, text: 'لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ' }] },
              { name: '', englishName: '', ayahs: [{ number: 6224, numberInSurah: 3, text: 'Fallback' }] },
            ],
          }),
        )
      if (url === 'https://quranenc.com/api/v1/translations/list/fr') return new Response(JSON.stringify({ translations: [{ key: 'french_rashid', version: '1.0.4' }] }))
      if (url === 'https://quranenc.com/api/v1/translation/aya/french_rashid/112/3?v=1.0.4')
        return new Response(JSON.stringify({ result: { translation: 'Il n’a jamais engendré, n’a pas été engendré non plus,', footnotes: '' } }))
      return new Response('', { status: 404 })
    }) as typeof fetch
    const p = await loadPassage('112:3', 'fr', fake)
    expect(urls).toContain('https://quranenc.com/api/v1/translation/aya/french_rashid/112/3?v=1.0.4')
    expect(p.source.quranEnc?.version).toBe('1.0.4')
    expect(p.ayahs[0]!.translation).toMatch(/^Il n’a jamais engendré/)
  })

  it('removes cached QuranEnc verses of older versions, and only those (#55)', async () => {
    const keys = [
      'https://quranenc.com/api/v1/translation/aya/english_saheeh/112/1?v=1.1.1',
      'https://quranenc.com/api/v1/translation/aya/english_saheeh/112/1',
      'https://quranenc.com/api/v1/translation/aya/english_saheeh/112/2?v=1.1.2',
      'https://quranenc.com/api/v1/translation/aya/french_rashid/112/1?v=1.0.0',
    ]
    const left = new Set(keys)
    const opened: string[] = []
    const store = {
      open: async (name: string) => {
        opened.push(name)
        return {
          keys: async () => [...left].map((u) => new Request(u)),
          delete: async (r: Request) => left.delete(r.url),
        }
      },
    } as unknown as CacheStorage
    expect(await dropOldQuranEnc('english_saheeh', '1.1.2', store)).toBe(2)
    expect(opened).toEqual([QURANENC_CACHE])
    expect([...left]).toEqual([keys[2], keys[3]])
    expect(await dropOldQuranEnc('english_saheeh', '1.1.2', store)).toBe(0)
  })

  it('serves the QuranEnc version list network-first and verses from the versioned cache', async () => {
    const { readFileSync } = await import('node:fs')
    const config = readFileSync('vite.config.ts', 'utf8')
    const list = config.indexOf("'/api/v1/translations/list/'")
    const verses = config.indexOf(`cacheName: '${QURANENC_CACHE}'`)
    expect(list).toBeGreaterThan(-1)
    expect(verses).toBeGreaterThan(list)
    expect(config.slice(list, verses)).toContain("handler: 'NetworkFirst'")
  })

  it('lets the live site reach every API the Qur’an sheet uses (CSP connect-src)', async () => {
    const { readFileSync } = await import('node:fs')
    const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as { headers: { headers: { key: string; value: string }[] }[] }
    const csp = vercel.headers.flatMap((h) => h.headers).find((h) => h.key === 'Content-Security-Policy')!.value
    const connect = csp.split(';').find((d) => d.trim().startsWith('connect-src'))!
    for (const origin of ['https://api.alquran.cloud', 'https://quranenc.com']) expect(connect).toContain(origin)
  })

  it('falls back to the alquran.cloud translation when QuranEnc cannot be reached', async () => {
    const fake = (async (url: string) => {
      if (!url.startsWith('https://api.alquran.cloud')) return new Response('', { status: 503 })
      return new Response(
        JSON.stringify({
          data: [
            { name: 'x', englishName: 'x', ayahs: [{ number: 6223, numberInSurah: 2, text: 'ٱللَّهُ ٱلصَّمَدُ' }] },
            { name: '', englishName: '', ayahs: [{ number: 6223, numberInSurah: 2, text: 'Allah, el Eterno' }] },
          ],
        }),
      )
    }) as typeof fetch
    const p = await loadPassage('112:2', 'fr', fake)
    expect(p.ayahs[0]!.translation).toBe('Allah, el Eterno')
    expect(p.source).toEqual({ name: 'Muhammad Hamidullah' })
  })
})

describe('alquran.cloud rate limit (#51)', () => {
  afterEach(() => vi.useRealTimers())

  it('starts at most 8 requests in any second, in order, and drops none', async () => {
    vi.useFakeTimers()
    const turn = throttle(8)
    const started: number[] = []
    const jobs = Array.from({ length: 24 }, (_, i) => turn(async () => started.push(i)))
    await vi.advanceTimersByTimeAsync(0)
    expect(started).toHaveLength(8)
    await vi.advanceTimersByTimeAsync(999)
    expect(started).toHaveLength(8)
    await vi.advanceTimersByTimeAsync(1)
    expect(started).toHaveLength(16)
    await vi.advanceTimersByTimeAsync(1000)
    await Promise.all(jobs)
    expect(started).toEqual(Array.from({ length: 24 }, (_, i) => i))
  })

  it('tries a failed request again after a wait, then gives up', async () => {
    vi.useFakeTimers()
    let calls = 0
    const flaky = retry(async () => {
      calls++
      if (calls < 3) throw new TypeError('Failed to fetch')
      return 'ok'
    }, 2, 1100)
    await vi.advanceTimersByTimeAsync(2200)
    await expect(flaky).resolves.toBe('ok')
    expect(calls).toBe(3)

    let tries = 0
    const dead = retry(async () => {
      tries++
      throw new Error('offline')
    }, 2, 1100)
    const caught = dead.catch((e: Error) => e.message)
    await vi.advanceTimersByTimeAsync(2200)
    expect(await caught).toBe('offline')
    expect(tries).toBe(3)
  })

  it('loads a passage when alquran.cloud refuses the first try', async () => {
    let refused = false
    const fake = (async (url: string) => {
      if (!url.startsWith('https://api.alquran.cloud')) return new Response('', { status: 503 })
      if (!refused) {
        refused = true
        throw new TypeError('Failed to fetch')
      }
      return new Response(
        JSON.stringify({
          data: [
            { name: 'x', englishName: 'x', ayahs: [{ number: 6224, numberInSurah: 3, text: 'لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ' }] },
            { name: '', englishName: '', ayahs: [{ number: 6224, numberInSurah: 3, text: 'He neither begets nor is born' }] },
          ],
        }),
      )
    }) as typeof fetch
    const p = await loadPassage('112:3', 'en', fake)
    expect(refused).toBe(true)
    expect(p.ayahs[0]!.arabic).toBe('لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ')
  })
})

describe('classroom poster SVG/PDF exporter (#13)', () => {
  it('exports printable classroom SVG posters of the tree and map keeping labels in Arabic, English, or French', async () => {
    const { buildTreePosterSvg, buildMapPosterSvg } = await import('./posterExport')
    const { SACRED_SITES, ROUTES } = await import('../components/TopographyMap')
    const layout = buildLayout(true, true, false)

    for (const lang of ['en', 'fr', 'ar'] as const) {
      const treeSvg = buildTreePosterSvg(layout, lang)
      expect(treeSvg).toContain('<svg')
      expect(treeSvg).toContain('آدم')
      expect(treeSvg).toContain('إبراهيم')
      expect(treeSvg).toContain('محمد')
      if (lang === 'en') expect(treeSvg).toContain('The Family Tree &amp; Lineage of the 25 Prophets')
      if (lang === 'fr') expect(treeSvg).toContain('L’Arbre Généalogique des 25 Prophètes')
      if (lang === 'ar') expect(treeSvg).toContain('شجرة نسب الأنبياء والمرسلين')

      const mapSvg = buildMapPosterSvg(SACRED_SITES, ROUTES, lang)
      expect(mapSvg).toContain('<svg')
      expect(mapSvg).toContain('TRAD*')
      expect(mapSvg).toContain('ARCH')
      if (lang === 'en') expect(mapSvg).toContain('Sacred Geography &amp; Archaeological Atlas')
      if (lang === 'fr') expect(mapSvg).toContain('Géographie Sacrée et Atlas Archéologique')
      if (lang === 'ar') expect(mapSvg).toContain('أطلس الجغرافيا المقدسة')
    }

    const { loadAllPeople, loadPersonDetails } = await import('../data/people/loader')
    const { peopleCore } = await import('../data/peopleCore')
    const loaded = await loadAllPeople()
    expect(loaded).toHaveLength(peopleCore.length)
    const musa = await loadPersonDetails('musa')
    expect(musa?.verses.length).toBeGreaterThan(0)
  })
})
