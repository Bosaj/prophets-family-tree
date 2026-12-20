// Fetches the open Arabic typefaces of the /fonts page into public/fonts/ar.
//
// Every typeface is under the SIL Open Font License 1.1; any other licence stops the script. The Arabic part of
// the fonts of Google Fonts comes from Fontsource, with its version; the others come from the repository of
// their designer at a fixed commit. The files and their versions are written in public/fonts/ar/files.json, which
// src/data/arabicFonts.test.ts compares with the data of the page, the copyright lines in LICENSES.txt, and the
// @font-face rules in src/arabic-fonts.css.
//
// Usage: node scripts/fetch-fonts.mjs (needs the network; run it only to add a typeface or to take new versions)
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const OUT = 'public/fonts/ar/'
/** id on Fontsource: weights to take. One variable file is taken when the family has one. */
const FONTSOURCE = `alan-sans alexandria alkalami almarai alyamama amiri aref-ruqaa badeen-display baloo-bhaijaan-2 beiruti blaka
cairo cascadia-code changa el-messiri estedad firjar fustat google-sans gulzar handjet harmattan ibm-plex-sans-arabic jomhuria
katibeh kufam kuhmard lalezar lateef lemonada leraw mada marhey markazi-text mikhak mirza noto-kufi-arabic noto-naskh-arabic
noto-nastaliq-urdu noto-sans-arabic oi parastoo playpen-sans-arabic qahiri rakkas readex-pro rubik ruwudu scheherazade-new tajawal
vazirmatn vibes zain`.split(/\s+/)
const DIRECT = [
  { id: 'bouazzi-maghribi', repo: 'aleftypefoundry/bouazzi-maghribi', path: 'fonts/WOFF/BouazziMaghribi-Regular.woff2' },
  { id: 'maghribi-assile', repo: 'elhizazi1/Font-Maghribi-Assile', path: 'fonts/woff2/MaghribiAssile-Regular.woff2' },
]

const get = async (url) => {
  for (let i = 0; ; i++) {
    const r = await fetch(url).catch((e) => ({ ok: false, status: String(e) }))
    if (r.ok) return r
    if (i === 2 || r.status === 404) throw new Error(`${r.status} ${url}`)
  }
}
const save = async (name, url) => {
  const bytes = Buffer.from(await (await get(url)).arrayBuffer())
  writeFileSync(OUT + name, bytes)
  return { file: name, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex').slice(0, 16) }
}

mkdirSync(OUT, { recursive: true })
const before = existsSync(`${OUT}files.json`) ? JSON.parse(readFileSync(`${OUT}files.json`, 'utf8')) : {}
/** In per cent: brings the letters of each typeface to about the size of Reem Kufi. Set by hand, kept here. */
const size = (id) => before[id]?.size ?? 100
const result = {}
const texts = {}
const jobs = [
  ...FONTSOURCE.map((id) => async () => {
    const info = await (await get(`https://api.fontsource.org/v1/fonts/${id}`)).json()
    const scope = info.variable ? '@fontsource-variable' : '@fontsource'
    const { version } = await (await get(`https://cdn.jsdelivr.net/npm/${scope}/${id}/package.json`)).json()
    const at = (tail) => `https://cdn.jsdelivr.net/npm/${scope}/${id}@${version}/files/${id}-arabic-${tail}.woff2`
    const files = []
    if (info.variable) files.push({ weight: `${info.weights[0]} ${info.weights.at(-1)}`, ...(await save(`${id}.woff2`, at('wght-normal'))) })
    else {
      const bold = [700, 800, 600].find((w) => info.weights.includes(w))
      for (const w of new Set([info.weights.includes(400) ? 400 : info.weights[0], bold].filter(Boolean))) files.push({ weight: String(w), ...(await save(`${id}-${w}.woff2`, at(`${w}-normal`))) })
    }
    if (info.license !== 'OFL-1.1') throw new Error(`${id}: ${info.license} is not the Open Font License`)
    texts[id] = await (await get(`https://cdn.jsdelivr.net/npm/${scope}/${id}@${version}/LICENSE`)).text()
    result[id] = { from: `${scope}/${id}@${version}`, size: size(id), files }
  }),
  ...DIRECT.map(({ id, repo, path }) => async () => {
    const commit = before[id]?.from.split('@')[1] ?? (await (await get(`https://api.github.com/repos/${repo}/commits/HEAD`)).json()).sha
    const name = `${id}-400.${path.split('.').pop()}`
    texts[id] = await (await get(`https://raw.githubusercontent.com/${repo}/${commit}/OFL.txt`)).text()
    result[id] = { from: `${repo}@${commit}`, size: size(id), files: [{ weight: '400', ...(await save(name, `https://raw.githubusercontent.com/${repo}/${commit}/${path}`)) }] }
  }),
]
await Promise.all(Array.from({ length: 6 }, async () => {
  while (jobs.length) await jobs.shift()()
}))
const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(`${OUT}files.json`, JSON.stringify(sorted, null, 1) + '\n')
// the licence asks for the copyright notice and its own text next to every copy
const notice = (t) => t.split('\n').filter((l) => /copyright/i.test(l) && /\d{4}|project authors/i.test(l)).map((l) => l.trim()).join('\n  ') || 'see the source'
for (const id of Object.keys(sorted)) {
  // a few packages of Fontsource leave the notice out: take it from Google Fonts
  if (notice(texts[id]) === 'see the source') texts[id] = await (await get(`https://raw.githubusercontent.com/google/fonts/main/ofl/${id.replaceAll('-', '')}/OFL.txt`)).text()
  if (notice(texts[id]) === 'see the source') throw new Error(`${id}: no copyright notice found`)
}
const ofl = texts.cairo.slice(texts.cairo.indexOf('This Font Software is licensed'))
writeFileSync(`${OUT}LICENSES.txt`, `Arabic typefaces of this folder\n\n${Object.keys(sorted).map((id) => `${id} (${sorted[id].from})\n  ${notice(texts[id])}`).join('\n')}\n\n${ofl}`)
const RANGE = 'U+0600-06FF, U+0750-077F, U+0870-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFC'
const face = (id, v, f) =>
  `@font-face { font-family: 'ar-${id}'; src: url('/fonts/ar/${f.file}') format('woff2'); font-weight: ${f.weight}; font-display: swap; size-adjust: ${v.size}%; unicode-range: ${RANGE}; }`
writeFileSync(
  'src/arabic-fonts.css',
  `/* Written by scripts/fetch-fonts.mjs. The typefaces a reader can choose for Arabic (src/lib/arabicFont.ts), all under
   the SIL Open Font License. A browser downloads one only when it is chosen or when its sample is on the screen. */
${Object.entries(sorted).flatMap(([id, v]) => v.files.map((f) => face(id, v, f))).join('\n')}

:root {
  /* Arabic in the interface, and the names */
  --font-arabic: 'Reem Kufi Variable';
  /* Hadith and supplications */
  --font-arabic-read: 'Amiri';
  /* The Qur'an */
  --font-arabic-mushaf: 'Amiri Quran';
}
/* Nasta'liq words slope down to the line: their lines are taller */
html[lang='ar'][data-ar-tall],
html[data-ar-tall] [lang='ar'] {
  --leading-tight: 1.9;
  --leading-snug: 2;
  --leading-normal: 2.1;
  --leading-relaxed: 2.3;
  --leading-loose: 2.5;
  --text-xs--line-height: 2;
  --text-sm--line-height: 2;
  --text-base--line-height: 2.1;
  --text-lg--line-height: 2;
  --text-xl--line-height: 2;
  --text-2xl--line-height: 1.9;
  --text-3xl--line-height: 1.8;
  --text-4xl--line-height: 1.8;
  --text-5xl--line-height: 1.8;
}
`,
)
const all = Object.values(sorted).flatMap((f) => f.files)
console.log(`${Object.keys(sorted).length} typefaces, ${all.length} files, ${Math.round(all.reduce((n, f) => n + f.bytes, 0) / 1024)} KB`)
