import { useEffect, useMemo } from 'react'
import { Ban, CalendarCheck, Gift, HeartPulse, Lightbulb, Moon, MoonStar, Sparkles } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4, Lang } from '../data/types'
import { FAST_HEALTH, FAST_NO, FAST_REWARD, FAST_WISDOM, FAST_YES, MOON_BODY, WHITE_DAYS, type FastingRule } from '../data/fastingWisdom'
import type { QwPoint } from '../data/quranWriting'
import { hijriOfDay, upcomingFastDays } from '../lib/fastDays'
import { civilDay } from '../lib/hijri'
import { moonPath } from '../lib/moon'
import { usePlace } from '../lib/place'
import { Body, Chips } from './PointBody'
import { A, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const LOCALE: Record<Lang, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA', es: 'es-ES' }
const UI = {
  kicker: t('Its wisdom, and the white days', 'Sa sagesse, et les jours blancs', 'حكمته والأيام البيض', 'Su sabiduría, y los días blancos'),
  title: t('Fasting', 'Le jeûne', 'الصيام', 'El ayuno'),
  lead: t(
    'We fast because Allah commanded it, and the Qur’an says why. Then come the wisdoms that scholars drew from the texts, the white days in the middle of the month, and what is known, and not known, about the moon and the human body.',
    'Nous jeûnons parce qu’Allah l’a ordonné, et le Coran dit pourquoi. Viennent ensuite les sagesses que les savants ont tirées des textes, les jours blancs au milieu du mois, et ce que l’on sait, et ne sait pas, de la lune et du corps humain.',
    'نصوم لأن الله أمر بالصيام، والقرآن يذكر الغاية منه. ثم تأتي الحِكم التي استخرجها العلماء من النصوص، والأيام البيض في وسط الشهر، وما يُعرف وما لا يُعرف عن القمر وجسم الإنسان.',
    'Ayunamos porque Allah lo ordenó, y el Corán dice por qué. Luego vienen las sabidurías que los sabios extrajeron de los textos, los días blancos a mitad de mes, y lo que se sabe, y lo que no, de la luna y el cuerpo humano.',
  ),
  jump: t('On this page', 'Sur cette page', 'في هذه الصفحة', 'En esta página'),
  why: t('Why Allah prescribed it', 'Pourquoi Allah l’a prescrit', 'لماذا شرع الله الصيام', 'Por qué Allah lo prescribió'),
  reward: t('Its reward', 'Sa récompense', 'أجر الصيام', 'Su recompensa'),
  white: t('The white days', 'Les jours blancs', 'الأيام البيض', 'Los días blancos'),
  next: t('The next white days where you are', 'Les prochains jours blancs, là où tu es', 'الأيام البيض القادمة حيث أنت', 'Los próximos días blancos donde estás'),
  estimate: t('estimate', 'estimation', 'تقدير', 'estimación'),
  remind: t('Reminders and calendar file', 'Rappels et fichier de calendrier', 'التذكير وملف التقويم', 'Recordatorios y archivo de calendario'),
  strip: t('The moon on each night of the month. On the nights of the 13th, 14th and 15th it is full or nearly full.', 'La lune, chaque nuit du mois. Les nuits du 13, du 14 et du 15, elle est pleine ou presque.', 'القمر في كل ليلة من الشهر. وهو في ليالي 13 و14 و15 بدر أو يكاد.', 'La luna cada noche del mes. Las noches del 13, el 14 y el 15 está llena o casi llena.'),
  stripNote: t(
    'Drawn for a mean month, as seen from the northern half of the Earth. The real moon can differ by about a day. In the Hijri calendar the night comes before its day.',
    'Dessin d’un mois moyen, vu de la moitié nord de la Terre. La vraie lune peut différer d’environ un jour. Dans le calendrier hégirien, la nuit précède son jour.',
    'رسم لشهر متوسط كما يُرى من نصف الأرض الشمالي، وقد يختلف القمر الحقيقي بنحو يوم. والليلة في التقويم الهجري تسبق نهارها.',
    'Dibujo de un mes medio, visto desde la mitad norte de la Tierra. La luna real puede diferir en un día aproximadamente. En el calendario de la Hégira, la noche precede a su día.',
  ),
  today: t('Today', 'Aujourd’hui', 'اليوم', 'Hoy'),
  moon: t('The moon and the human body', 'La lune et le corps humain', 'القمر وجسم الإنسان', 'La luna y el cuerpo humano'),
  moonLead: t(
    'Studies are cited for what they found, including those that disagree.',
    'Les études sont citées pour ce qu’elles ont trouvé, y compris celles qui divergent.',
    'تُذكر الدراسات بما وجدته، ومنها ما يخالف بعضه بعضًا.',
    'Los estudios se citan por lo que hallaron, incluidos los que discrepan.',
  ),
  health: t('Fasting and health', 'Le jeûne et la santé', 'الصيام والصحة', 'El ayuno y la salud'),
  yes: t('Days to fast', 'Les jours où l’on jeûne', 'أيام يُستحب صيامها', 'Días en que se ayuna'),
  no: t('Days not to fast', 'Les jours où l’on ne jeûne pas', 'أيام لا تُصام', 'Días en que no se ayuna'),
}

/** The thirty nights of a month, with the white days ringed and today marked. */
function MoonMonth({ today }: { today: number }) {
  const { pick } = useI18n()
  return (
    <figure className="glass rounded-3xl p-4 sm:p-6">
      <ol className="grid grid-cols-6 gap-x-1 gap-y-3 sm:grid-cols-10 lg:grid-cols-15">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
          const white = d >= 13 && d <= 15
          return (
            <li key={d} aria-current={d === today ? 'date' : undefined} className={`flex flex-col items-center gap-1 rounded-xl py-1.5 ${white ? 'bg-gold/15 ring-1 ring-gold/50' : ''}`}>
              <svg viewBox="-11 -11 22 22" aria-hidden="true" className="size-8">
                <circle r="10" className="fill-white/8" />
                <path d={moonPath(d)} className={white ? 'fill-gold-2' : 'fill-ink-2'} />
              </svg>
              <span className={`text-xs ${white ? 'font-semibold text-gold-2' : 'text-ink-3'}`}>{d}</span>
              {d === today && (
                <span className="size-1.5 rounded-full bg-emerald-300">
                  <span className="sr-only">{pick(UI.today)}</span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-2">
        <span aria-hidden="true" className="me-3 inline-flex items-center gap-1.5 font-medium text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-300" /> {pick(UI.today)}
        </span>
        {q(pick(UI.strip))} <span className="text-ink-3">{q(pick(UI.stripNote))}</span>
      </figcaption>
    </figure>
  )
}

function Points({ points }: { points: QwPoint[] }) {
  const { pick } = useI18n()
  return (
    <div className="mt-6 gap-4 md:columns-2">
      {points.map((p) => (
        <article key={p.id} id={p.id} className="glass mb-4 min-w-0 scroll-mt-32 break-inside-avoid rounded-3xl p-5 sm:p-6 lg:scroll-mt-24">
          <h3 className="text-lg font-semibold text-balance text-ink">{q(pick(p.title))}</h3>
          <Body p={p} />
        </article>
      ))}
    </div>
  )
}

function Rules({ rules }: { rules: FastingRule[] }) {
  const { pick } = useI18n()
  return (
    <ul className="mt-5 grid gap-3">
      {rules.map((r) => (
        <li key={r.id} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <h3 className="font-semibold text-ink">{q(pick(r.title))}</h3>
          <p className="mt-1 text-sm text-ink-2">{q(pick(r.text))}</p>
          <Chips refs={r.r} level={r.l} />
        </li>
      ))}
    </ul>
  )
}

const SECTIONS = [
  { id: 'why', label: UI.why, icon: Lightbulb, points: FAST_WISDOM },
  { id: 'reward', label: UI.reward, icon: Gift, points: FAST_REWARD },
  { id: 'white-days', label: UI.white, icon: MoonStar, points: WHITE_DAYS },
  { id: 'moon', label: UI.moon, icon: Moon, points: MOON_BODY },
  { id: 'health', label: UI.health, icon: HeartPulse, points: FAST_HEALTH },
]

export function FastingView() {
  const { pick, lang } = useI18n()
  const { place, now } = usePlace()
  const day = civilDay(now, place.tz)
  const today = useMemo(() => hijriOfDay(day, place.tz).h.d, [day, place.tz])
  const next = useMemo(() => {
    const list = upcomingFastDays(now, place.tz, 90).filter((f) => f.kind === 'white')
    return list.filter((f) => f.h.m === list[0]?.h.m)
    // recomputed once a day
  }, [day, place.tz])

  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  const fmt = (d: string) => new Intl.DateTimeFormat(LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${d}T12:00:00Z`))

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="reveal mx-auto mb-12 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Sparkles aria-hidden="true" className="size-3.5" /> {q(pick(UI.kicker))}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{q(pick(UI.title))}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>
        <nav aria-label={pick(UI.jump)} className="mt-6 flex flex-wrap justify-center gap-2">
          {[...SECTIONS, { id: 'days', label: UI.yes }].map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-ink">
              {pick(label)}
            </a>
          ))}
        </nav>
      </header>

      {SECTIONS.map(({ id, label, icon: Icon, points }) => (
        <section key={id} id={id} aria-labelledby={`${id}-h`} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 id={`${id}-h`} className="flex items-center gap-2 text-2xl font-semibold text-ink sm:text-3xl">
            <Icon aria-hidden="true" className="size-6 shrink-0 text-gold" /> {q(pick(label))}
          </h2>
          {id === 'moon' && <p className="mt-2 max-w-2xl text-ink-2">{q(pick(UI.moonLead))}</p>}
          {id === 'white-days' && (
            <div className="mt-5 grid gap-4">
              {next.length > 0 && (
                <p className="rounded-2xl border border-gold/25 bg-gold/[0.05] p-4 text-ink-2">
                  <span className="block text-sm text-ink-3">
                    {q(pick(UI.next))} ({q(pick(place.name))}){next.some((f) => f.estimate) && `, ${pick(UI.estimate)}`}
                  </span>
                  <strong className="font-semibold text-gold-2">{next.map((f) => fmt(f.day)).join(' · ')}</strong>
                  <A href="/hijri#reminders" className="mt-2 block text-sm font-medium text-gold hover:text-gold-2">
                    {pick(UI.remind)}
                  </A>
                </p>
              )}
              <MoonMonth today={today} />
            </div>
          )}
          <Points points={points} />
        </section>
      ))}

      <div id="days" className="grid scroll-mt-32 items-start gap-10 md:grid-cols-2 lg:scroll-mt-24">
        <section aria-labelledby="yes-h">
          <h2 id="yes-h" className="flex items-center gap-2 text-2xl font-semibold text-ink">
            <CalendarCheck aria-hidden="true" className="size-6 shrink-0 text-gold" /> {q(pick(UI.yes))}
          </h2>
          <Rules rules={FAST_YES} />
        </section>
        <section aria-labelledby="no-h">
          <h2 id="no-h" className="flex items-center gap-2 text-2xl font-semibold text-ink">
            <Ban aria-hidden="true" className="size-6 shrink-0 text-gold" /> {q(pick(UI.no))}
          </h2>
          <Rules rules={FAST_NO} />
        </section>
      </div>
    </div>
  )
}
