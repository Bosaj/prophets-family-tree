import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { BookOpen, ExternalLink, Languages, ScrollText } from 'lucide-react'
import { navigate, withBase } from '../lib/router'
import { tx, useI18n } from '../i18n'
import { LEVEL_TEXT } from '../i18n/strings'
import { parseRef, refLabel, refUrl } from '../data/sources'
import { hadeethEncLink } from '../lib/hadeethenc'

/** Public asset prefix: '/' on Vercel, '/prophets-family-tree/' on GitHub Pages. */
export const ASSET = import.meta.env.BASE_URL
import type { Fact, Level, Person, PersonSummary, Ref } from '../data/types'

/** In-app link: plain <a> for crawlers and middle-click, client-side navigation otherwise. */
export function A({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const fullHref = withBase(href)
  return (
    <a
      href={fullHref}
      onClick={(e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(fullHref)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

const LEVEL_COLOR: Record<Level, string> = {
  quran: 'text-lvl-quran',
  hadith: 'text-lvl-hadith',
  tradition: 'text-lvl-tradition',
  disputed: 'text-lvl-disputed',
}
export const LEVEL_STROKE: Record<Level, string> = {
  quran: 'var(--color-lvl-quran)',
  hadith: 'var(--color-lvl-hadith)',
  tradition: 'var(--color-lvl-tradition)',
  disputed: 'var(--color-lvl-disputed)',
}

export function LevelChip({ level, className = '' }: { level: Level; className?: string }) {
  const { lang } = useI18n()
  const info = LEVEL_TEXT[lang][level]
  return (
    <span className={`chip ${LEVEL_COLOR[level]} ${className}`} title={info.desc}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />
      {info.name}
    </span>
  )
}

/** Opens Qur'an passages in the verse sheet. Provided by <App>. */
export const VerseContext = createContext<(ref: Ref) => void>(() => {})
export const useOpenVerse = () => useContext(VerseContext)

const HADITH_KEY: Record<string, string> = {
  bukhari: 'bukhari',
  'sahih al-bukhari': 'bukhari',
  muslim: 'muslim',
  'sahih muslim': 'muslim',
  tirmidhi: 'tirmidhi',
  'abu dawud': 'abudawud',
  'nasa’i': 'nasai',
  "nasa'i": 'nasai',
  'ibn majah': 'ibnmajah',
}
const OTHER_BOOK: Record<string, { en: string; fr: string; ar: string; es: string }> = {
  ahmad: { en: 'Musnad Ahmad', fr: 'Musnad Ahmad', ar: 'مسند أحمد', es: 'Musnad Ahmad' },
  'musnad ahmad': { en: 'Musnad Ahmad', fr: 'Musnad Ahmad', ar: 'مسند أحمد', es: 'Musnad Ahmad' },
}

/** A hadith reference written as a free book name (nature and science data) as a site reference: the reader's language, linked to sunnah.com when possible. */
export function hadithRef(book: string, number: string): Ref | null {
  const key = HADITH_KEY[book.trim().toLowerCase()]
  const n = /^\d+$/.test(number.trim()) ? number.trim() : null
  return key && n ? `${key}:${n}` : null
}

export function HadithLabel({ book, number }: { book: string; number: string }) {
  const { lang } = useI18n()
  // "2849, 2852": one chip per hadith
  if (number.includes(',')) {
    return (
      <>
        {number.split(',').map((n) => (
          <HadithLabel key={n} book={book} number={n.trim()} />
        ))}
      </>
    )
  }
  const r = hadithRef(book, number)
  if (r) return <RefChip r={r} />
  const other = OTHER_BOOK[book.trim().toLowerCase()]
  return (
    <span className="ref">
      <ScrollText aria-hidden="true" className="size-3" />
      <bdi>
        {other ? other[lang] : book} {number}
      </bdi>
    </span>
  )
}

/** The same, as plain text (for headings). */
export function useHadithText() {
  const { lang } = useI18n()
  return (book: string, number: string): string => {
    if (number.includes(',')) return number.split(',').map((n) => text(book, n.trim())).join(' · ')
    return text(book, number)
  }
  function text(book: string, number: string) {
    const r = hadithRef(book, number)
    if (r) return refLabel(r, lang)
    const other = OTHER_BOOK[book.trim().toLowerCase()]
    return `${other ? other[lang] : book} ${number}`
  }
}

const QUOTE = /(«[^«»]*»|﴿[^﴿﴾]*﴾)/
const ARABIC = /[\u0600-\u06FF]/

/**
 * Renders a text with its Arabic Qur'an quotes (﴿…﴾) and hadith quotes («…», three words or more) in the
 * Qur'an and hadith fonts, as on the rest of the site. Other quotes stay in the page font.
 */
export function q(s: string): ReactNode {
  if (!s || (!s.includes('«') && !s.includes('﴿'))) return s
  const parts = s.split(QUOTE)
  if (parts.length === 1) return s
  return parts.map((p, i) => {
    if (i % 2 === 0) return p
    const quran = p.startsWith('﴿')
    if (!quran && (!ARABIC.test(p) || p.trim().split(/\s+/).length < 3)) return p
    return (
      <span key={i} lang="ar" className={quran ? 'quote-quran' : 'quote-hadith'}>
        {p}
      </span>
    )
  })
}

export function RefChip({ r }: { r: Ref }) {
  const { lang } = useI18n()
  const open = useOpenVerse()
  const p = parseRef(r)
  const label = refLabel(r, lang)
  if (p.kind === 'quran') {
    return (
      <button type="button" className="ref" onClick={() => open(r)}>
        <BookOpen aria-hidden="true" className="size-3" />
        <bdi>{label}</bdi>
      </button>
    )
  }
  const url = refUrl(r)
  if (url) {
    const chip = (
      <a className="ref" href={url} target="_blank" rel="noopener noreferrer">
        <ScrollText aria-hidden="true" className="size-3" />
        <bdi>{label}</bdi>
        <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
      </a>
    )
    const explained = hadeethEncLink(r, lang)
    if (!explained) return chip
    const inEnglish = explained.lang !== lang
    const what =
      tx(
        lang,
        `${label}: translation and explanation on HadeethEnc.com`,
        `${label} : traduction et explication sur HadeethEnc.com`,
        `${label}: ترجمته وشرحه في موسوعة الأحاديث النبوية المترجمة، HadeethEnc.com`,
        `${label}: traducción y explicación en HadeethEnc.com`,
      ) + (inEnglish ? tx(lang, '', ' (en anglais)', '', ' (en inglés)') : '')
    // Source chip and its HadeethEnc.com link stay together, as IslamHouse asks for the source with each hadith.
    return (
      <span className="ref-pair">
        {chip}
        <a className="ref ref-he" href={explained.href} hrefLang={explained.lang} target="_blank" rel="noopener noreferrer" title={what} aria-label={what}>
          <Languages aria-hidden="true" className="size-3" />
          <bdi>HadeethEnc.com</bdi>
          {inEnglish && <span className="opacity-70">· EN</span>}
        </a>
      </span>
    )
  }
  return (
    <span className="ref cursor-default">
      <ScrollText aria-hidden="true" className="size-3" />
      <bdi>{label}</bdi>
    </span>
  )
}

export function Refs({ refs }: { refs?: Ref[] }) {
  if (!refs?.length) return null
  return (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {refs.map((r) => (
        <RefChip key={r} r={r} />
      ))}
    </span>
  )
}

/**
 * Text that may quote the Qur'an between ﴿ and ﴾: the quoted words are set in the Mushaf typeface
 * (Amiri Quran), the rest in the page's own font.
 */
export function WithQuran({ text }: { text: string }) {
  if (!text.includes('﴿')) return <>{text}</>
  return (
    <>
      {text.split(/(﴿[^﴾]*﴾)/).map((part, i) =>
        part.startsWith('﴿') ? (
          <span key={i} lang="ar" className="font-quran text-[1.08em]">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/** A sourced statement: text, level chip, references. */
export function FactText({ fact, className = '' }: { fact: Fact; className?: string }) {
  const { pick } = useI18n()
  return (
    <div className={className}>
      <p className="leading-relaxed text-ink">{q(pick(fact.t))}</p>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <LevelChip level={fact.l} />
        {fact.r?.map((r) => (
          <RefChip key={r} r={r} />
        ))}
      </div>
    </div>
  )
}

export function Section({ id, kicker, title, lead, children, className = '' }: { id?: string; kicker: string; title: string; lead?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 md:py-28 ${className}`}>
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="kicker">{kicker}</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">{title}</h2>
        {lead && <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2 sm:text-lg">{lead}</p>}
      </div>
      {children}
    </section>
  )
}

/** Scene image with a cinematic fallback gradient when a person has no picture. */
export function Scene({ image, className = '', alt = '', eager = false, sizes = '100vw' }: { image?: string; className?: string; alt?: string; eager?: boolean; sizes?: string }) {
  if (!image) {
    return (
      <div aria-hidden="true" className={`bg-[radial-gradient(120%_90%_at_50%_0%,#2a2b6a_0%,#0b0e26_55%,#04050d_100%)] ${className}`}>
        <div className="h-full w-full bg-[radial-gradient(1px_1px_at_20%_30%,#fff8_50%,transparent_51%),radial-gradient(1px_1px_at_70%_20%,#fff6_50%,transparent_51%),radial-gradient(1.5px_1.5px_at_40%_70%,#ffe9b380_50%,transparent_51%),radial-gradient(1px_1px_at_85%_60%,#fff5_50%,transparent_51%)]" />
      </div>
    )
  }
  return (
    <picture>
      <source type="image/avif" srcSet={`${ASSET}img/${image}-960.avif 960w, ${ASSET}img/${image}-2048.avif 2048w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${ASSET}img/${image}-960.webp 960w, ${ASSET}img/${image}-2048.webp 2048w`} sizes={sizes} />
      <img
        src={`${ASSET}img/${image}-2048.webp`}
        alt={alt}
        width={2048}
        height={1152}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className={`object-cover ${className}`}
      />
    </picture>
  )
}

/**
 * The line under a big Arabic name: the local name plus its Biblical form. In Arabic only an Arabic note is
 * shown (such as “يُقال إنه أخنوخ”), never an English name.
 */
export function SubName({ p, className = '' }: { p: Person | PersonSummary; className?: string }) {
  const { lang, pick } = useI18n()
  if (lang === 'ar') return p.alt && /[؀-ۿ]/.test(p.alt.ar) ? <span className={className}>{p.alt.ar}</span> : null
  return (
    <span className={className}>
      {q(pick(p.name))}
      {p.alt && <span className="text-ink-3"> · {q(pick(p.alt))}</span>}
    </span>
  )
}
