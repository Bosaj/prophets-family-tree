import { BookOpenText, ExternalLink, GitBranch, Info, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import type { Fact, L4 } from '../data/types'
import { BOOKS } from '../data/sources'
import { PEOPLE_INDEX } from '../data/peoplesIndex'
import { BIDAYA_BOOK, originOf, type BidayaPage, type ProphetOrigin } from '../data/prophetOrigins'
import { A, FactText, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  lineage: t('Lineage', 'Lignée', 'النسب', 'Linaje'),
  from: t('Where he came from', 'D’où il venait', 'من أين كان', 'De dónde venía'),
  note: t('Good to know', 'À savoir', 'فائدة', 'Para saber'),
  peoples: t('His peoples', 'Ses peuples', 'أقوامه', 'Sus pueblos'),
  title: t('His origin', 'Son origine', 'أصله ونسبه', 'Su origen'),
  all: t('The origins of all the prophets', 'L’origine de tous les prophètes', 'أصول الأنبياء جميعًا', 'El origen de todos los profetas'),
  page: t('p.', 'p.', 'ص', 'p.'),
}

function Row({ icon, label, fact }: { icon: ReactNode; label: L4; fact: Fact }) {
  const { pick } = useI18n()
  return (
    <div className="min-w-0">
      <h4 className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-gold">
        {icon} {q(pick(label))}
      </h4>
      <FactText fact={fact} className="text-[0.95rem]" />
    </div>
  )
}

/** The sentence of Ibn Kathir behind a card, with a link to its page. */
function Bidaya({ b }: { b: BidayaPage }) {
  const { pick, lang } = useI18n()
  return (
    <figure className="min-w-0 rounded-2xl border border-gold/20 bg-gold/[0.04] p-4 break-words">
      <blockquote lang="ar" dir="rtl" className="font-hadith text-lg leading-[2] text-pretty text-gold-2">
        {b.ar}
      </blockquote>
      <figcaption className="mt-2">
        <a className="ref" href={`https://shamela.ws/book/${BIDAYA_BOOK}/${b.at}`} target="_blank" rel="noopener noreferrer">
          <BookOpenText aria-hidden="true" className="size-3" />
          <bdi>
            {BOOKS.bidaya![lang] ?? BOOKS.bidaya!.en}
            {lang === 'ar' ? '، ' : ', '}
            {pick(UI.page)}&nbsp;<bdi dir="ltr">{b.p}</bdi>
          </bdi>
          <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
        </a>
      </figcaption>
    </figure>
  )
}

/** Lineage, land and peoples of one prophet. */
export function OriginDetails({ o }: { o: ProphetOrigin }) {
  const { pick } = useI18n()
  const icon = 'size-4 shrink-0'
  // Peoples of the Qur'an he belongs to or was sent to, then the peoples of today who come from them.
  const links = PEOPLE_INDEX.filter((p) => p.prophets?.includes(o.id) || o.today?.some((id) => p.href === `/peoples/today#${id}`))
  return (
    <>
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
        <Row icon={<GitBranch aria-hidden="true" className={icon} />} label={UI.lineage} fact={o.lineage} />
        <Row icon={<MapPin aria-hidden="true" className={icon} />} label={UI.from} fact={o.from} />
        {o.note && <Row icon={<Info aria-hidden="true" className={icon} />} label={UI.note} fact={o.note} />}
      </div>
      {o.books.length > 0 && (
        <div className="mt-5 grid gap-3">
          {o.books.map((b) => (
            <Bidaya key={b.at} b={b} />
          ))}
        </div>
      )}
      {links.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-3">{q(pick(UI.peoples))}</span>
          {links.map((p) => (
            <A key={p.href} href={p.href} className="rounded-full border border-gold/30 px-3 py-1 text-xs font-medium text-gold-2 transition-colors hover:bg-gold/10">
              {q(pick(p.name))}
            </A>
          ))}
        </div>
      )}
    </>
  )
}

/** The same card on the page of a prophet. Loaded after the page. */
export function PersonOrigin({ id }: { id: string }) {
  const { pick } = useI18n()
  const o = originOf.get(id)
  if (!o) return null
  return (
    <section aria-labelledby="origin-title" className="glass mt-8 rounded-3xl p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 id="origin-title" className="text-2xl font-semibold">
            {q(pick(UI.title))}
          </h2>
          <p className="mt-1 text-sm text-ink-2">{q(pick(o.people))}</p>
        </div>
        <A href={`/peoples/prophets#${id}`} className="text-sm text-gold underline-offset-4 hover:underline">
          {q(pick(UI.all))}
        </A>
      </div>
      <OriginDetails o={o} />
    </section>
  )
}
