import type { Lang } from '../data/types'
import { parseRef } from '../data/sources'

/** Translation shown under the Uthmani text, per site language (Arabic gets al-Tafsir al-Muyassar).
 *  For en/fr/es these are the fallback used when QuranEnc.com cannot be reached. */
export const TRANSLATION: Record<Lang, string> = { en: 'en.sahih', fr: 'fr.hamidullah', ar: 'ar.muyassar', es: 'es.cortes' }
const FALLBACK_NAME: Record<Lang, string> = { en: 'Saheeh International', fr: 'Muhammad Hamidullah', ar: 'التفسير الميسّر', es: 'Julio Cortés' }

/**
 * Reviewed translations from QuranEnc.com. Their terms: keep the text unchanged (footnote marks included),
 * name QuranEnc.com and show the version, which is read live so a new release shows at once.
 */
export const QURANENC: Partial<Record<Lang, { key: string; name: string }>> = {
  en: { key: 'english_saheeh', name: 'Saheeh International' },
  fr: { key: 'french_rashid', name: 'Rachid Maach' },
  es: { key: 'spanish_garcia', name: 'Isa Garcia' },
}

export interface TranslationSource {
  name: string
  /** Set when the translation comes from QuranEnc.com. */
  quranEnc?: { key: string; version: string; url: string }
}

export interface Ayah {
  surah: number
  ayah: number
  /** Global ayah number (1-6236), used for the recitation file. */
  number: number
  arabic: string
  translation: string
  /** QuranEnc footnotes for this verse, as published. */
  footnotes?: string
}

export interface Passage {
  surahName: string
  surahNameEn: string
  ayahs: Ayah[]
  source: TranslationSource
}

const MAX_AYAHS = 12
const cache = new Map<string, Promise<Passage>>()
const versions = new Map<string, Promise<string>>()

const QE = 'https://quranenc.com/api/v1'

function json<T>(fetcher: typeof fetch, url: string): Promise<T> {
  return fetcher(url).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    return r.json() as Promise<T>
  })
}

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

/**
 * Starts at most `max` jobs in any `windowMs`, in the order they were asked for.
 * Later jobs wait for their turn; nothing is dropped.
 */
export function throttle(max: number, windowMs = 1000) {
  const starts: number[] = []
  let turn: Promise<void> = Promise.resolve()
  return <T>(job: () => Promise<T>): Promise<T> => {
    const slot = turn.then(async () => {
      for (;;) {
        const now = Date.now()
        while (starts.length && now - starts[0]! >= windowMs) starts.shift()
        if (starts.length < max) {
          starts.push(now)
          return
        }
        await wait(starts[0]! + windowMs - now)
      }
    })
    turn = slot
    return slot.then(job)
  }
}

/** Runs `job`; if it fails, waits `delayMs` and tries again, `retries` times at most. */
export async function retry<T>(job: () => Promise<T>, retries: number, delayMs: number): Promise<T> {
  for (let left = retries; ; left--) {
    try {
      return await job()
    } catch (e) {
      if (left <= 0) throw e
      await wait(delayMs)
    }
  }
}

/**
 * api.alquran.cloud allows 12 requests a second for each visitor. Above that it answers
 * 429 with no CORS header, so the browser sees only a network error (issue #51).
 * /duas asks for 24 passages at once, so requests start 8 a second at most, and a
 * failed one is tried again after the server's Retry-After (1 s).
 */
const alquranTurn = throttle(8)
const ALQURAN_RETRIES = 2
const ALQURAN_RETRY_MS = 1100

/** The current version of a QuranEnc translation, read from its list. */
function quranEncVersion(lang: Lang, key: string, fetcher: typeof fetch): Promise<string> {
  const hit = versions.get(key)
  if (hit) return hit
  const job = json<{ translations: { key: string; version: string }[] }>(fetcher, `${QE}/translations/list/${lang}`).then((d) => {
    const v = d.translations.find((x) => x.key === key)?.version
    if (!v) throw new Error('unknown translation')
    return v
  })
  job.catch(() => versions.delete(key))
  versions.set(key, job)
  return job
}

/** Cache the service worker keeps QuranEnc verses in (see runtimeCaching in vite.config.ts). */
export const QURANENC_CACHE = 'quranenc-api'

/**
 * URL of one QuranEnc verse. The version is in the query (the API ignores it), so the offline
 * cache keeps one copy per version: a new release is a new URL, fetched fresh, and the text
 * shown always belongs to the version number shown next to it (issue #55).
 */
export const quranEncAyahUrl = (key: string, s: number, a: number, version: string) =>
  `${QE}/translation/aya/${key}/${s}/${a}?v=${encodeURIComponent(version)}`

const swept = new Set<string>()

/**
 * Deletes cached verses of `key` that belong to another version, as QuranEnc asks
 * (refresh the cache when a new version is released). Runs once per translation and visit.
 */
export async function dropOldQuranEnc(key: string, version: string, store: CacheStorage | undefined = globalThis.caches) {
  if (!store || swept.has(`${key}@${version}`)) return 0
  swept.add(`${key}@${version}`)
  const cache = await store.open(QURANENC_CACHE)
  const prefix = `/api/v1/translation/aya/${key}/`
  let dropped = 0
  for (const req of await cache.keys()) {
    const url = new URL(req.url)
    if (url.pathname.startsWith(prefix) && url.searchParams.get('v') !== version && (await cache.delete(req))) dropped++
  }
  return dropped
}

/** QuranEnc translations of verses a..b of surah s at `version`; rejects if any verse is missing. */
function quranEncAyahs(key: string, s: number, ayahs: number[], version: string, fetcher: typeof fetch) {
  return Promise.all(
    ayahs.map((a) =>
      json<{ result: { translation: string; footnotes: string } }>(fetcher, quranEncAyahUrl(key, s, a, version)).then(({ result }) => {
        if (!result?.translation) throw new Error('empty translation')
        return { translation: result.translation, footnotes: result.footnotes?.trim() || undefined }
      }),
    ),
  )
}

export const audioUrl = (number: number) => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${number}.mp3`

interface ApiAyah {
  number: number
  numberInSurah: number
  text: string
}
interface ApiEdition {
  ayahs: ApiAyah[]
  name: string
  englishName: string
}

/** Fetch a passage (at most MAX_AYAHS verses) with the Uthmani text and a translation. */
export function loadPassage(ref: string, lang: Lang, fetcher: typeof fetch = fetch): Promise<Passage> {
  const p = parseRef(ref)
  if (p.kind !== 'quran') return Promise.reject(new Error('not a Qur’an reference'))
  const key = `${ref}|${lang}`
  const hit = cache.get(key)
  if (hit) return hit
  const limit = Math.min(p.to - p.a + 1, MAX_AYAHS)
  const url = `https://api.alquran.cloud/v1/surah/${p.s}/editions/quran-uthmani,${TRANSLATION[lang]}?offset=${p.a - 1}&limit=${limit}`
  const base = retry(() => alquranTurn(() => json<{ data: ApiEdition[] }>(fetcher, url)), ALQURAN_RETRIES, ALQURAN_RETRY_MS)
  const qe = QURANENC[lang]
  const reviewed = qe
    ? quranEncVersion(lang, qe.key, fetcher)
        .then((version) => {
          void dropOldQuranEnc(qe.key, version).catch(() => undefined)
          return Promise.all([version, quranEncAyahs(qe.key, p.s, Array.from({ length: limit }, (_, i) => p.a + i), version, fetcher)] as const)
        })
        .catch(() => null)
    : Promise.resolve(null)
  const job = Promise.all([base, reviewed]).then(([{ data }, enc]): Passage => {
    const [uth, tr] = data
    if (!uth || !tr) throw new Error('missing edition')
    return {
      surahName: uth.name,
      surahNameEn: uth.englishName,
      ayahs: uth.ayahs.map((a, i) => ({
        surah: p.s,
        ayah: a.numberInSurah,
        number: a.number,
        arabic: stripBasmala(a.text, p.s, a.numberInSurah),
        translation: enc ? enc[1][i]!.translation : (tr.ayahs[i]?.text ?? ''),
        footnotes: enc ? enc[1][i]!.footnotes : undefined,
      })),
      source:
        enc && qe
          ? { name: qe.name, quranEnc: { key: qe.key, version: enc[0], url: `https://quranenc.com/${lang}/browse/${qe.key}/${p.s}` } }
          : { name: FALLBACK_NAME[lang] },
    }
  })
  job.catch(() => cache.delete(key))
  cache.set(key, job)
  return job
}

/** The API prefixes verse 1 of each surah (except 1 and 9) with the basmala; show it separately.
 *  In surahs 95 and 97 its first letter carries a shadda, because it follows a final "n" in the recitation. */
function stripBasmala(text: string, s: number, a: number): string {
  if (a !== 1 || s === 1 || s === 9 || !/^ب[\u0650\u0651]{1,2}سْمِ /.test(text)) return text
  const parts = text.split(' ')
  return parts.length > 4 ? parts.slice(4).join(' ') : text
}

/** Arabic-Indic digits for verse markers. */
export const arabicDigits = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]!)
