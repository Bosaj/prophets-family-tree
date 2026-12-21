import { ExternalLink } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { SPREAD_SOURCES, type SpreadOutcome, type Told } from '../data/peoplesToday'
import { A, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

/** Colour and legend for where each people stands today. */
export const SPREAD_OUTCOME: Record<SpreadOutcome, { label: L4; dot: string; chip: string; hex: string }> = {
  most: {
    label: t('Most are Muslims today', 'Musulmans pour la plupart aujourd’hui', 'أكثرهم مسلمون اليوم', 'La mayoría son musulmanes hoy'),
    dot: 'bg-emerald-400',
    chip: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    hex: '#34d399',
  },
  part: {
    label: t('Some are Muslims, others not', 'Certains sont musulmans, d’autres non', 'بعضهم مسلمون وبعضهم لا', 'Unos son musulmanes, otros no'),
    dot: 'bg-amber-400',
    chip: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    hex: '#fbbf24',
  },
  kept: {
    label: t('Most have another faith', 'La plupart ont une autre foi', 'أكثرهم على دين آخر', 'La mayoría tiene otra fe'),
    dot: 'bg-sky-400',
    chip: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    hex: '#38bdf8',
  },
  ended: {
    label: t('Community expelled or forced to convert', 'Communauté expulsée ou forcée à se convertir', 'جماعة طُردت أو أُكرهت على التنصر', 'Comunidad expulsada o forzada a convertirse'),
    dot: 'bg-rose-400',
    chip: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
    hex: '#fb7185',
  },
}

/** A statement of history with the links to the pages that say it. */
export function SourcedText({ text, sources, className = '' }: { text: L4; sources: { label: L4; url: string }[]; className?: string }) {
  const { pick } = useI18n()
  return (
    <div className={className}>
      <p className="leading-relaxed text-ink">{q(pick(text))}</p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {sources.map((s) => (
          <li key={s.url} className="min-w-0">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-1.5 text-xs text-sky-300 underline-offset-4 hover:underline">
              <bdi className="min-w-0">{pick(s.label)}</bdi> <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const ToldText = ({ told, className }: { told: Told; className?: string }) => (
  <SourcedText text={told.t} sources={told.s.map((k) => SPREAD_SOURCES[k])} className={className} />
)

type PeoplesTab = 'peoples' | 'peoplesToday' | 'world' | 'prophetOrigins'
const TABS: { href: string; id: PeoplesTab; label: L4 }[] = [
  { href: '/peoples', id: 'peoples', label: t('In the Qur’an', 'Dans le Coran', 'في القرآن', 'En el Corán') },
  { href: '/peoples/today', id: 'peoplesToday', label: t('Peoples of today', 'Peuples d’aujourd’hui', 'شعوب اليوم', 'Pueblos de hoy') },
  { href: '/peoples/world', id: 'world', label: t('Civilisations', 'Civilisations', 'الحضارات', 'Civilizaciones') },
  { href: '/peoples/prophets', id: 'prophetOrigins', label: t('Origins of the prophets', 'Origine des prophètes', 'أصول الأنبياء', 'Origen de los profetas') },
]
const TABS_LABEL = t('Peoples and nations', 'Peuples et nations', 'الأمم والشعوب', 'Pueblos y naciones')

/** Links between the four pages about peoples. */
export function PeoplesTabs({ current }: { current: PeoplesTab }) {
  const { pick } = useI18n()
  return (
    <nav aria-label={pick(TABS_LABEL)} className="mb-8 flex justify-center">
      <div className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-white/10 bg-white/[0.03] p-1">
        {TABS.map((x) => (
          <A
            key={x.id}
            href={x.href}
            aria-current={x.id === current ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${x.id === current ? 'bg-gold/20 text-gold-2' : 'text-ink-2 hover:text-gold'}`}
          >
            {pick(x.label)}
          </A>
        ))}
      </div>
    </nav>
  )
}
