import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, CalendarClock, ExternalLink, Hourglass, Link2 } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4, Lang } from '../data/types'
import { MONTH_NAMES } from '../data/hijriMonths'
import { COUNT_STEPS, ERAS, YEAR_EVENTS, type YearEvent } from '../data/hijriYears'
import { ceYears, hijri } from '../lib/hijri'
import { BookLine, Chips } from './PointBody'
import { A, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  kicker: t('Fourteen centuries', 'Quatorze siècles', 'أربعة عشر قرنًا', 'Catorce siglos'),
  title: t('The Hijri years', 'Les années hégiriennes', 'السنوات الهجرية', 'Los años de la Hégira'),
  lead: t(
    'How the years began to be counted, and what happened in many of them: every year of the Prophet ﷺ in Madinah, then the great dates of each period up to today.',
    'Comment on se mit à compter les années, et ce qui arriva dans beaucoup d’entre elles : chaque année du Prophète ﷺ à Médine, puis les grandes dates de chaque période jusqu’à aujourd’hui.',
    'كيف بدأ عدّ السنين، وما وقع في كثير منها: كل سنة من سنوات النبي ﷺ في المدينة، ثم أبرز تواريخ كل مرحلة إلى اليوم.',
    'Cómo se empezaron a contar los años, y qué ocurrió en muchos de ellos: cada año del Profeta ﷺ en Medina, y luego las grandes fechas de cada período hasta hoy.',
  ),
  back: t('The Hijri calendar', 'Le calendrier hégirien', 'التقويم الهجري', 'El calendario hégira'),
  eras: t('Go to a period', 'Aller à une période', 'انتقل إلى مرحلة', 'Ir a un período'),
  count: t('How the count began', 'Comment le compte commença', 'كيف بدأ عدّ السنين', 'Cómo empezó la cuenta'),
  length: t(
    'A Hijri year has 354 or 355 days, about eleven fewer than a solar year. So the two counts drift, and each year here touches two years of the common calendar.',
    'Une année hégirienne compte 354 ou 355 jours, environ onze de moins qu’une année solaire. Les deux comptes s’écartent donc, et chaque année touche ici deux années du calendrier courant.',
    'السنة الهجرية 354 أو 355 يومًا، أي أقل من السنة الشمسية بنحو أحد عشر يومًا، فيتباعد الحسابان، وتقابل كل سنة هنا سنتين ميلاديتين.',
    'Un año de la Hégira tiene 354 o 355 días, unos once menos que un año solar. Así las dos cuentas se separan, y cada año toca aquí dos años del calendario común.',
  ),
  month: t('What happened in one month', 'Ce qui arriva dans un mois', 'ما وقع في شهر واحد', 'Lo que ocurrió en un mes'),
  monthLead: t('Choose a month to see only its events, through all the years.', 'Choisissez un mois pour ne voir que ses événements, à travers toutes les années.', 'اختر شهرًا لترى أحداثه وحدها عبر السنين.', 'Elige un mes para ver solo sus acontecimientos, a lo largo de los años.'),
  all: t('All months', 'Tous les mois', 'كل الشهور', 'Todos los meses'),
  today: t('We are in the year', 'Nous sommes en l’an', 'نحن في سنة', 'Estamos en el año'),
  foot: t(
    'The dates come from historians, first of all Ibn Kathir, whose sentence is shown under each event; for Morocco, an-Nasiri. They often differ by a day, a month or a year. This is a choice of events, not all of history.',
    'Les dates viennent des historiens, d’abord Ibn Kathir, dont la phrase est donnée sous chaque événement ; pour le Maroc, an-Nasiri. Elles diffèrent souvent d’un jour, d’un mois ou d’un an. C’est un choix d’événements, non toute l’histoire.',
    'التواريخ من كتب المؤرخين، وأولهم ابن كثير، وعبارته مثبتة تحت كل حدث، والناصري في أخبار المغرب. وكثيرًا ما يختلفون في يوم أو شهر أو سنة. وهذه أحداث مختارة لا التاريخ كله.',
    'Las fechas vienen de los historiadores, ante todo Ibn Kazir, cuya frase se muestra bajo cada acontecimiento; para Marruecos, an-Nasiri. A menudo difieren en un día, un mes o un año. Es una selección, no toda la historia.',
  ),
}
const AH: Record<Lang, string> = { en: 'AH', fr: 'H', ar: 'هـ', es: 'H' }
const BH: Record<Lang, string> = { en: 'BH', fr: 'av. H', ar: 'ق.هـ', es: 'a. H' }
const ABOUT: Record<Lang, string> = { en: 'c.', fr: 'v.', ar: 'نحو', es: 'h.' }
const CE: Record<Lang, string> = { en: 'CE', fr: 'apr. J.-C.', ar: 'م', es: 'd. C.' }

/** "8 AH", or "c. 53 BH" before the Hijra. */
export const yearLabel = (e: Pick<YearEvent, 'y' | 'about'>, lang: Lang) => `${e.about ? `${ABOUT[lang]} ` : ''}${Math.abs(e.y)} ${e.y < 0 ? BH[lang] : AH[lang]}`

function EventCard({ e }: { e: YearEvent }) {
  const { pick } = useI18n()
  return (
    <article id={e.id} className="min-w-0 scroll-mt-40 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <h4 className="text-lg font-semibold text-balance text-ink">{q(pick(e.title))}</h4>
      {e.m && (
        <p className="mt-1 text-sm font-medium text-gold">
          <A href={`/hijri#month-${e.m}`} className="hover:text-gold-2">
            {q(pick(MONTH_NAMES[e.m - 1]!))}
          </A>
        </p>
      )}
      <p className="mt-2 leading-relaxed text-pretty text-ink-2">{q(pick(e.text))}</p>
      <Chips refs={e.r} level={e.l} />
      {e.b && (
        <div className="mt-4">
          <BookLine b={e.b} />
        </div>
      )}
      {e.url && (
        <p className="mt-3">
          <a className="ref" href={e.url.url} target="_blank" rel="noopener noreferrer">
            {pick(e.url.label)} <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
          </a>
        </p>
      )}
      {e.more && (
        <p className="mt-3">
          <A href={e.more.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-2">
            <Link2 aria-hidden="true" className="size-3.5" /> {pick(e.more.label)}
          </A>
        </p>
      )}
    </article>
  )
}

export function HijriYearsView({ month }: { month?: number }) {
  const { pick, lang } = useI18n()
  const [only, setOnly] = useState<number | null>(month ?? null)
  const now = hijri(new Date())

  // A link from a month card, or from the search box, opens the page at one event or period.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  const eras = useMemo(
    () =>
      ERAS.map((era) => {
        const events = YEAR_EVENTS.filter((e) => e.era === era.id && (only === null || e.m === only))
        const years = [...new Set(events.map((e) => e.y))].map((y) => ({ y, events: events.filter((e) => e.y === y) }))
        return { era, years }
      }).filter((x) => x.years.length > 0),
    [only],
  )
  const chip = (on: boolean) => `rounded-full border px-3.5 py-1.5 text-sm transition-colors ${on ? 'border-gold/60 bg-gold/15 text-gold-2' : 'border-white/10 text-ink-2 hover:border-gold/40 hover:text-ink'}`

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Hourglass aria-hidden="true" className="size-3.5" /> {q(pick(UI.kicker))}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{q(pick(UI.title))}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>
        <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 text-ink">
          {pick(UI.today)} <strong className="text-2xl font-semibold text-gold-2">{yearLabel({ y: now.y }, lang)}</strong>
          <span className="text-sm text-ink-3">
            <bdi dir="ltr">{ceYears(now.y)}</bdi> {CE[lang]}
          </span>
        </p>
        <p className="mt-5">
          <A href="/hijri" className="inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-gold-2">
            <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" /> {pick(UI.back)}
          </A>
        </p>
      </header>

      <section aria-labelledby="count" className="mb-14">
        <h2 id="count" className="flex scroll-mt-32 lg:scroll-mt-24 items-center gap-2 text-2xl font-semibold text-ink sm:text-3xl">
          <CalendarClock aria-hidden="true" className="size-6 text-gold" /> {q(pick(UI.count))}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {COUNT_STEPS.map((s) => (
            <article key={s.id} className="glass min-w-0 rounded-3xl p-5">
              <h3 className="font-semibold text-balance text-ink">{q(pick(s.title))}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-2">{q(pick(s.text))}</p>
              <Chips refs={s.r} level={s.l} />
              {s.b && (
                <div className="mt-4">
                  <BookLine b={s.b} />
                </div>
              )}
            </article>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-3">{q(pick(UI.length))}</p>
      </section>

      <section aria-labelledby="by-month" className="mb-14">
        <h2 id="by-month" className="text-xl font-semibold text-ink">
          {q(pick(UI.month))}
        </h2>
        <p className="mt-1 text-sm text-ink-2">{q(pick(UI.monthLead))}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" aria-pressed={only === null} onClick={() => setOnly(null)} className={chip(only === null)}>
            {pick(UI.all)}
          </button>
          {MONTH_NAMES.map((name, i) => (
            <button key={i} type="button" aria-pressed={only === i + 1} onClick={() => setOnly(i + 1)} className={chip(only === i + 1)}>
              {q(pick(name))}
            </button>
          ))}
        </div>
      </section>

      <nav aria-label={pick(UI.eras)} className="mb-10 flex flex-wrap gap-2">
        {eras.map(({ era }) => (
          <a key={era.id} href={`#${era.id}`} className={chip(false)}>
            {q(pick(era.title))}
          </a>
        ))}
      </nav>

      {eras.map(({ era, years }) => (
        <section key={era.id} id={era.id} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 className="text-2xl font-semibold text-balance text-ink sm:text-3xl">{q(pick(era.title))}</h2>
          <p className="mt-1 text-sm font-medium text-gold">{q(pick(era.years))}</p>
          <p className="mt-2 max-w-2xl text-ink-2">{q(pick(era.lead))}</p>
          <ol className="mt-6 space-y-8 border-s border-gold/25 ps-5 sm:ps-8">
            {years.map(({ y, events }) => (
              <li key={y} className="relative min-w-0">
                <span aria-hidden="true" className="absolute -start-[1.6rem] top-2 size-2.5 rounded-full bg-gold ring-4 ring-night sm:-start-[2.35rem]" />
                <h3 className="mb-3 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-2xl font-semibold text-gold-2">{yearLabel(events[0]!, lang)}</span>
                  <span className="text-sm text-ink-3">
                    <bdi dir="ltr">{ceYears(y)}</bdi> {CE[lang]}
                  </span>
                </h3>
                <div className={events.length > 1 ? 'grid items-start gap-4 md:grid-cols-2' : ''}>
                  {events.map((e) => (
                    <EventCard key={e.id} e={e} />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <p className="max-w-3xl text-sm leading-relaxed text-ink-3">{q(pick(UI.foot))}</p>
    </div>
  )
}
