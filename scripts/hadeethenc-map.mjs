// Links the hadith the site cites (al-Bukhari 1, Muslim 1907, ...) to their page on HadeethEnc.com,
// where IslamHouse translates and explains them (free to use with "Source: HadeethEnc.com", confirmed
// by IslamHouse on 2026-12-11).
//
// HadeethEnc numbers its hadith its own way, but each Arabic entry lists where the books record it, in
// its `reference` field, for example "صحيح البخاري (9/ 22) (6953)، (1/ 6) (1). صحيح مسلم (3/ 1515) (1907)."
// This script:
//  1. downloads every Arabic HadeethEnc entry once (kept in scratch/hadeethenc/, git-ignored);
//  2. reads the book and hadith number out of each reference (commentaries, abridgements and
//     al-Nasa'i's al-Sunan al-Kubra are skipped: they number differently);
//  3. keeps a pair only if the cited hadith's Arabic text (fawazahmed0/hadith-api) holds most of the
//     HadeethEnc wording, so a number that points at another hadith is never linked;
//  4. writes src/data/hadeethenc.ts, and scratch/hadeethenc/review.json with the pairs left out.
//
// Run: node scripts/hadeethenc-map.mjs            (uses the download if present)
//      node scripts/hadeethenc-map.mjs --refresh  (downloads HadeethEnc again)
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const HE = 'https://hadeethenc.com/api/v1'
const UA = 'ShajaraBot/1.0 (+https://shajara-prophets.vercel.app)'
const DIR = 'scratch/hadeethenc'
const ENTRIES = join(DIR, 'ar.json')
const OUT = 'src/data/hadeethenc.ts'
/** Share of the HadeethEnc wording (word pairs) that must appear in the cited hadith. */
export const MIN_SCORE = 0.5
const SITE_LANGS = ['en', 'fr', 'es', 'ar']

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function heJson(path) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(`${HE}/${path}`, { headers: { 'User-Agent': UA, Accept: 'application/json' } })
      if (r.status === 404) return null
      if (r.ok) return await r.json()
    } catch {
      /* retry */
    }
    await wait(800 * 2 ** i)
  }
  throw new Error(`HadeethEnc did not answer: ${path}`)
}

/** Every Arabic HadeethEnc entry with the fields this script needs, downloaded 4 a second. */
async function download() {
  mkdirSync(DIR, { recursive: true })
  const ids = new Set()
  for (const root of await heJson('categories/roots/?language=ar')) {
    const list = await heJson(`hadeeths/list/?language=ar&category_id=${root.id}&page=1&per_page=5000`)
    for (const h of list.data) ids.add(Number(h.id))
  }
  console.log(`HadeethEnc: ${ids.size} Arabic entries`)
  const entries = []
  const todo = [...ids].sort((a, b) => a - b)
  for (let i = 0; i < todo.length; i += 4) {
    const batch = await Promise.all(todo.slice(i, i + 4).map((id) => heJson(`hadeeths/one/?language=ar&id=${id}`)))
    for (const h of batch) {
      if (!h) continue
      entries.push({
        id: Number(h.id),
        hadeeth: h.hadeeth,
        intro: h.hadeeth_intro ?? '',
        attribution: h.attribution,
        reference: h.reference ?? '',
        langs: String(h.translations ?? '').match(/[a-z]+/g) ?? [],
      })
    }
    if (i % 200 === 0) console.log(`  ${i}/${todo.length}`)
    await wait(1000)
  }
  writeFileSync(ENTRIES, JSON.stringify(entries))
  return entries
}

const DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9' }
const BOOKS = [
  ['bukhari', /صحيح البخاري/g],
  ['muslim', /صحيح مسلم/g],
  ['tirmidhi', /(?:سنن|جامع) الترمذي/g],
  ['abudawud', /سنن أبي داود/g],
  ['nasai', /سنن النسائي/g],
  ['ibnmajah', /سنن ابن ماجه/g],
]
/** Words that, just before a book name, mean another work about it (with its own page numbers). */
const NOT_THE_BOOK = /(شرح|مختصر|تخريج|زوائد|حاشية|تحفة|فتح|عون|صحيح وضعيف|ضعيف|إرواء|على)\s*$/

/** Book and hadith numbers read out of a HadeethEnc reference. */
export function parseReference(reference) {
  const text = reference.replace(/[٠-٩]/g, (d) => DIGITS[d])
  const hits = []
  for (const [book, re] of BOOKS) for (const m of text.matchAll(re)) hits.push({ book, at: m.index, end: m.index + m[0].length })
  hits.sort((a, b) => a.at - b.at)
  const out = []
  hits.forEach((h, i) => {
    const before = text.slice(Math.max(0, h.at - 20), h.at)
    if (NOT_THE_BOOK.test(before)) return
    const lineEnd = text.indexOf('\n', h.end)
    const stop = Math.min(hits[i + 1]?.at ?? text.length, lineEnd === -1 ? text.length : lineEnd)
    const part = text.slice(h.end, stop)
    if (/الكبرى/.test(part.slice(0, 15))) return
    for (const m of part.matchAll(/\((\d+)\)/g)) out.push(`${h.book}:${Number(m[1])}`)
  })
  return [...new Set(out)]
}

/** Arabic letters only, one form of alif, ya, ta marbuta and hamza seats, words kept apart. */
export const words = (s) =>
  s
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^ء-ي\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

const pairs = (ws) => new Set(ws.slice(1).map((w, i) => `${ws[i]} ${w}`))

/** The Prophet's words in a HadeethEnc entry: the «…» parts, or the text after its intro. */
export function matn(entry) {
  const quoted = [...entry.hadeeth.matchAll(/«([^»]+)»/g)].map((m) => m[1]).join(' ')
  if (words(quoted).length >= 4) return quoted
  return entry.hadeeth.startsWith(entry.intro) ? entry.hadeeth.slice(entry.intro.length) : entry.hadeeth
}

/** Share of the HadeethEnc word pairs that appear in the cited hadith (0 to 1). */
export function score(heText, cited) {
  const want = pairs(words(heText))
  if (want.size === 0) return 0
  const have = pairs(words(cited))
  let n = 0
  for (const p of want) if (have.has(p)) n++
  return n / want.size
}

const BASES = ['https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1', 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1']
async function apiJson(path) {
  for (const base of BASES) {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(`${base}/${path}`)
        if (r.status === 404) break
        if (r.ok) return await r.json()
      } catch {
        /* retry */
      }
      await wait(400 * 2 ** i)
    }
  }
  return null
}

let muslim = null
/** Arabic text of a cited hadith (Muslim by ‘Abd al-Baqi number, as sunnah.com and HadeethEnc cite it). */
async function citedText(ref) {
  const [book, num] = ref.split(':')
  const n = Number(num)
  if (book === 'muslim') {
    muslim ??= (await apiJson('editions/ara-muslim.min.json'))?.hadiths ?? []
    const hs = muslim.filter((h) => Math.floor(Number(h.arabicnumber)) === n)
    return hs.length ? hs.map((h) => h.text).join(' ') : null
  }
  const j = await apiJson(`editions/ara-${book}/${n}.json`)
  return j?.hadiths?.map((h) => h.text).join(' ') ?? null
}

/** Every hadith reference written anywhere in src/ ("bukhari:1", "muslim:1907", ...). */
function citedRefs() {
  const refs = new Set()
  const walk = (dir) => {
    for (const f of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, f.name)
      if (f.isDirectory()) walk(p)
      else if (/\.tsx?$/.test(f.name) && !/\.test\.tsx?$/.test(f.name) && p.replace(/\\/g, '/') !== OUT)
        for (const m of readFileSync(p, 'utf8').matchAll(/["'`]((?:bukhari|muslim|tirmidhi|abudawud|nasai|ibnmajah):\d+)["'`]/g)) refs.add(m[1])
    }
  }
  walk('src')
  return refs
}

async function main() {
  const entries = !process.argv.includes('--refresh') && existsSync(ENTRIES) ? JSON.parse(readFileSync(ENTRIES, 'utf8')) : await download()
  const cited = citedRefs()
  console.log(`Site cites ${cited.size} hadith references`)

  /** ref -> HadeethEnc entries whose reference names it */
  const byRef = new Map()
  for (const e of entries)
    for (const ref of parseReference(e.reference)) {
      if (!cited.has(ref)) continue
      if (!byRef.has(ref)) byRef.set(ref, [])
      byRef.get(ref).push(e)
    }

  const links = {}
  const review = []
  for (const [ref, es] of [...byRef].sort()) {
    const text = await citedText(ref)
    if (!text) {
      review.push({ ref, ids: es.map((e) => e.id), why: 'cited text not found in hadith-api' })
      continue
    }
    const scored = es.map((e) => ({ e, s: score(matn(e), text) })).sort((a, b) => b.s - a.s || a.e.id - b.e.id)
    const best = scored[0]
    if (best.s >= MIN_SCORE) links[ref] = { id: best.e.id, s: best.s, missing: SITE_LANGS.filter((l) => !best.e.langs.includes(l)) }
    else review.push({ ref, ids: scored.map(({ e, s }) => `${e.id} (${s.toFixed(2)})`), why: 'wording differs' })
  }

  const refs = Object.keys(links).sort((a, b) => {
    const [ba, na] = a.split(':')
    const [bb, nb] = b.split(':')
    return ba.localeCompare(bb) || Number(na) - Number(nb)
  })
  const missing = {}
  for (const r of refs) if (links[r].missing.length) missing[links[r].id] = links[r].missing
  const body = [
    '// Generated by scripts/hadeethenc-map.mjs: do not edit by hand.',
    '// Hadith cited on this site -> its entry on HadeethEnc.com (IslamHouse), where it is translated and',
    '// explained. A pair is kept only when HadeethEnc lists the number in its reference and the Arabic',
    `// wording matches (score >= ${MIN_SCORE}).`,
    '',
    'export const HADEETHENC: Record<string, number> = {',
    ...refs.map((r) => `  '${r}': ${links[r].id},`),
    '}',
    '',
    '/** HadeethEnc entries with no translation yet in one of the site languages. */',
    'export const HADEETHENC_MISSING: Record<number, readonly string[]> = {',
    ...Object.entries(missing).map(([id, ls]) => `  ${id}: [${ls.map((l) => `'${l}'`).join(', ')}],`),
    '}',
    '',
  ].join('\n')
  writeFileSync(OUT, body)
  mkdirSync(DIR, { recursive: true })
  writeFileSync(join(DIR, 'review.json'), JSON.stringify({ links, review }, null, 2))
  const scores = refs.map((r) => links[r].s)
  console.log(`Linked ${refs.length} of ${cited.size} cited hadith (to ${new Set(refs.map((r) => links[r].id)).size} HadeethEnc entries); lowest score ${Math.min(...scores).toFixed(2)}`)
  console.log(`Left out ${review.length} (see ${join(DIR, 'review.json')})`)
}

if (/hadeethenc-map\.mjs$/.test(process.argv[1] ?? '')) await main()
