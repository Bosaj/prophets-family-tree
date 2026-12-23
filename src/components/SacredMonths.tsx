import { ShieldCheck } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { MONTHS, SACRED_MONTHS_QUOTE } from '../data/hijri'
import { SACRED_ORDER, SACRED_POINTS } from '../data/arabicMonths'
import { DuaCard } from './DuasView'
import { Body } from './PointBody'
import { A, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

export const SACRED_TITLE = t('The four sacred months', 'Les quatre mois sacrés', 'الأشهر الحُرُم الأربعة', 'Los cuatro meses sagrados')
const UI = {
  lead: t(
    'Al-ashhur al-hurum: three in a row around the Hajj, and Rajab alone. The Qur’an says that they are four (9:36), and the Prophet ﷺ named them.',
    'Al-ashhur al-hurum : trois à la suite autour du Hajj, et Rajab à part. Le Coran dit qu’ils sont quatre (9:36), et le Prophète ﷺ les a nommés.',
    'ثلاثة متوالية حول الحج، ورجب وحده. أخبر القرآن أنها أربعة (9:36)، وسمّاها النبي ﷺ.',
    'Al-ashhur al-hurum: tres seguidos en torno al Hayy, y Rayab solo. El Corán dice que son cuatro (9:36), y el Profeta ﷺ los nombró.',
  ),
  ring: t(
    'The twelve months as a ring. Sacred: 11, 12 and 1, side by side, and 7 alone.',
    'Les douze mois en anneau. Sacrés : 11, 12 et 1, côte à côte, et 7 à part.',
    'الشهور الاثنا عشر في حلقة. الحُرُم منها: 11 و12 و1 متجاورة، و7 وحده.',
    'Los doce meses en un anillo. Sagrados: 11, 12 y 1, uno al lado del otro, y 7 solo.',
  ),
  of12: t('4 of 12', '4 sur 12', '4 من 12', '4 de 12'),
  now: t('Now', 'En cours', 'الشهر الحالي', 'Ahora'),
}

const C = 120
const point = (r: number, turn: number) => {
  const a = (turn - 0.25) * 2 * Math.PI
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`
}
/** One twelfth of the ring, month 1 at the top, with a small gap on each side. */
function segment(i: number, inner = 72, outer = 112) {
  const from = (i - 0.5) / 12 + 0.004
  const to = (i + 0.5) / 12 - 0.004
  return `M${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}L${point(inner, to)}A${inner} ${inner} 0 0 0 ${point(inner, from)}Z`
}

/** The year as a ring: 11, 12 and 1 touch each other, which a list from 1 to 12 does not show. */
function YearRing({ current }: { current: number }) {
  const { pick } = useI18n()
  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <svg viewBox="0 0 240 240" role="img" aria-label={pick(UI.ring)} className="block w-full">
        {MONTHS.map((m, i) => {
          const [x, y] = point(92, i / 12).split(' ')
          return (
            <g key={m.n}>
              <path d={segment(i)} className={m.sacred ? 'fill-gold' : 'fill-white/10'} />
              {m.n === current && <path d={segment(i, 115, 119)} className="fill-emerald-300" />}
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className={`text-[15px] font-semibold ${m.sacred ? 'fill-night' : 'fill-ink-2'}`}>
                {m.n}
              </text>
            </g>
          )
        })}
      </svg>
      {/* Not SVG text: there the vowel signs float away from the letters. */}
      <p aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span lang="ar" className="font-hadith text-4xl leading-normal text-gold-2">
          حُرُم
        </span>
        <span className="text-sm text-ink-2">{pick(UI.of12)}</span>
      </p>
    </div>
  )
}

/** Which months are sacred, why they are called so, and what the scholars say about them. */
export function SacredMonths({ current }: { current: number }) {
  const { pick, lang } = useI18n()
  return (
    <section id="sacred" aria-labelledby="sacred-h" className="mb-14 scroll-mt-24">
      <h2 id="sacred-h" className="flex items-center gap-2 text-2xl font-semibold text-ink sm:text-3xl">
        <ShieldCheck aria-hidden="true" className="size-6 shrink-0 text-gold" /> {q(pick(SACRED_TITLE))}
      </h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>

      <div className="glass mt-6 grid items-center gap-6 rounded-3xl p-5 sm:p-6 md:grid-cols-[260px_1fr]">
        <YearRing current={current} />
        <ol className="grid min-w-0 gap-2.5">
          {SACRED_ORDER.map(({ n, part }) => {
            const m = MONTHS[n - 1]!
            return (
              <li key={n}>
                <A href={`/hijri#month-${n}`} className="flex min-w-0 items-start gap-3 rounded-2xl border border-gold/20 bg-gold/[0.04] p-3.5 transition-colors hover:border-gold/50">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-xs font-semibold text-night">{n}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span lang="ar" className="font-hadith text-xl text-gold-2">
                        {m.ar}
                      </span>
                      {lang !== 'ar' && <span className="font-semibold text-ink">{pick(m.name)}</span>}
                      {n === current && <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300">{pick(UI.now)}</span>}
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink-2">{q(pick(part))}</span>
                  </span>
                </A>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="mt-4">
        <DuaCard d={SACRED_MONTHS_QUOTE} compact />
      </div>

      <div className="mt-6 gap-4 md:columns-2">
        {SACRED_POINTS.map((p) => (
          <article key={p.id} id={p.id} className="glass mb-4 min-w-0 scroll-mt-24 break-inside-avoid rounded-3xl p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-ink text-balance">{q(pick(p.title))}</h3>
            <Body p={p} />
          </article>
        ))}
      </div>
    </section>
  )
}
