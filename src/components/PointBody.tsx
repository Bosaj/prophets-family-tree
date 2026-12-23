import { BookOpenText, ExternalLink, FlaskConical, Link2 } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4, Ref } from '../data/types'
import { BOOKS } from '../data/sources'
import type { BookQuote, QwPoint } from '../data/quranWriting'
import { DuaCard } from './DuasView'
import { A, LevelChip, q, RefChip } from './ui'

const PAGE: L4 = { en: 'p.', fr: 'p.', ar: 'ص', es: 'p.' }

export function Chips({ refs, level }: { refs: Ref[]; level?: QwPoint['l'] }) {
  if (!level && refs.length === 0) return null
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {level && <LevelChip level={level} />}
      {refs.map((r) => (
        <RefChip key={r} r={r} />
      ))}
    </div>
  )
}

/** A sentence from a classical book, with a link to its page. */
export function BookCard({ b }: { b: BookQuote }) {
  const { pick, lang } = useI18n()
  const title = BOOKS[b.book]![lang] ?? BOOKS[b.book]!.en
  return (
    <figure className="min-w-0 rounded-2xl border border-gold/20 bg-gold/[0.04] p-4 break-words">
      <blockquote lang="ar" dir="rtl" className="font-hadith text-lg leading-[2.1] text-pretty text-gold-2 sm:text-xl">
        {b.ar}
      </blockquote>
      <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">{q(pick(b.meaning))}</p>
      <figcaption className="mt-3">
        <a className="ref" href={`https://shamela.ws/book/${b.at[0]}/${b.at[1]}`} target="_blank" rel="noopener noreferrer">
          <BookOpenText aria-hidden="true" className="size-3" />
          <bdi>
            {title}
            {lang === 'ar' ? '، ' : ', '}
            {pick(PAGE)}&nbsp;{b.p}
          </bdi>
          <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
        </a>
      </figcaption>
    </figure>
  )
}

/** Only the sentence and its page, when the text above already says what it means. */
export function BookLine({ b }: { b: Pick<BookQuote, 'ar' | 'book' | 'at' | 'p'> }) {
  const { pick, lang } = useI18n()
  return (
    <figure className="min-w-0 border-s-2 border-gold/30 ps-3 break-words">
      <blockquote lang="ar" dir="rtl" className="font-hadith text-lg leading-[1.9] text-pretty text-gold-2">
        {b.ar}
      </blockquote>
      <figcaption className="mt-1">
        <a className="ref" href={`https://shamela.ws/book/${b.at[0]}/${b.at[1]}`} target="_blank" rel="noopener noreferrer">
          <BookOpenText aria-hidden="true" className="size-3" />
          <bdi>
            {BOOKS[b.book]![lang] ?? BOOKS[b.book]!.en}
            {lang === 'ar' ? '، ' : ', '}
            {pick(PAGE)}&nbsp;<bdi dir="ltr">{b.p}</bdi>
          </bdi>
          <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
        </a>
      </figcaption>
    </figure>
  )
}

/** A point of a page: its text, its level and references, then what it quotes. */
export function Body({ p }: { p: QwPoint }) {
  const { pick } = useI18n()
  return (
    <>
      <p className="mt-2 max-w-3xl leading-relaxed text-pretty text-ink-2">{q(pick(p.text))}</p>
      <Chips refs={p.r} level={p.l} />
      {(p.quotes || p.books) && (
        <div className="mt-4 grid gap-3">
          {p.quotes?.map((d) => <DuaCard key={d.id} d={d} compact />)}
          {p.books?.map((b) => <BookCard key={b.id} b={b} />)}
        </div>
      )}
      {p.papers && (
        <p className="mt-3 flex flex-wrap gap-1.5">
          {p.papers.map((x) => (
            <a key={x.url} className="ref" href={x.url} target="_blank" rel="noopener noreferrer">
              <FlaskConical aria-hidden="true" className="size-3" /> <bdi>{x.label}</bdi> <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
            </a>
          ))}
        </p>
      )}
      {p.more && (
        <p className="mt-3">
          <A href={p.more.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-2">
            <Link2 aria-hidden="true" className="size-3.5" /> {pick(p.more.label)}
          </A>
        </p>
      )}
    </>
  )
}
