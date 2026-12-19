import { useEffect, type ReactNode } from 'react'
import { ExternalLink, Flame, Globe2, Info, Landmark, MapPin, MoonStar, Pickaxe, Sparkles, Users } from 'lucide-react'
import { useI18n } from '../i18n'
import type { Fact, L4 } from '../data/types'
import { coreById } from '../data/peopleCore'
import { NATION_ERAS, NATION_PRINCIPLES, NATIONS, ORIGIN_QUOTES, SONS_OF_NUH, type Nation, type NationFate } from '../data/nations'
import { DuaCard, QuranDua } from './DuasView'
import { PeoplesTabs } from './peoplesShared'
import { A, FactText, LevelChip, q, RefChip } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  mapAll: t('See the peoples on the map', 'Voir les peuples sur la carte', 'شاهد الأقوام على الخريطة', 'Ver los pueblos en el mapa'),
  mapOne: t('On the map', 'Sur la carte', 'على الخريطة', 'En el mapa'),
  glance: t('At a glance', 'En un coup d’œil', 'نظرة عامة', 'De un vistazo'),
  place: t('Where they lived', 'Où ils vivaient', 'أين عاشوا', 'Dónde vivían'),
  worship: t('What they worshipped', 'Ce qu’ils adoraient', 'ماذا عبدوا', 'Qué adoraban'),
  deeds: t('What they did', 'Ce qu’ils firent', 'ماذا فعلوا', 'Qué hicieron'),
  end: t('How it ended', 'Comment cela finit', 'كيف انتهى أمرهم', 'Cómo acabó'),
  islam: t('Their link with Islam', 'Leur lien avec l’islam', 'صلتهم بالإسلام', 'Su vínculo con el islam'),
  note: t('Good to know', 'À savoir', 'فائدة', 'Para saber'),
  history: t('What historians and archaeologists say', 'Ce que disent historiens et archéologues', 'ما يقوله المؤرخون وعلماء الآثار', 'Lo que dicen historiadores y arqueólogos'),
  equal: t('No people is better by birth', 'Aucun peuple n’est meilleur par la naissance', 'لا فضل لقوم بنسبهم', 'Ningún pueblo es mejor por nacimiento'),
  equalLead: t(
    'The Qur’an speaks of peoples and tribes, and gives one measure of honour: piety.',
    'Le Coran parle de peuples et de tribus, et ne donne qu’une mesure de l’honneur : la piété.',
    'يتحدث القرآن عن الشعوب والقبائل، ويجعل ميزان الكرامة واحدًا: التقوى.',
    'El Corán habla de pueblos y tribus, y da una sola medida del honor: la piedad.',
  ),
  foot: t(
    'Areas on the map are approximate. What historians say is shown apart, with its source: it does not prove or disprove revelation.',
    'Les zones de la carte sont approximatives. Ce que disent les historiens est montré à part, avec sa source : cela ne prouve ni n’infirme la révélation.',
    'المناطق على الخريطة تقريبية. وما يقوله المؤرخون معروض على حدة مع مصدره، وليس دليلًا على الوحي ولا ردًّا له.',
    'Las zonas del mapa son aproximadas. Lo que dicen los historiadores se muestra aparte, con su fuente: ni prueba ni refuta la revelación.',
  ),
}

/** Colour and legend for how each story ends. */
export const NATION_FATE: Record<NationFate, { label: L4; dot: string; chip: string }> = {
  destroyed: {
    label: t('Destroyed', 'Détruits', 'أُهلكوا', 'Destruidos'),
    dot: 'bg-rose-400',
    chip: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
  },
  believed: {
    label: t('They believed', 'Ils crurent', 'آمنوا', 'Creyeron'),
    dot: 'bg-emerald-400',
    chip: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  },
  mixed: {
    label: t('Some believed, some did not', 'Certains crurent, d’autres non', 'آمن بعضهم دون بعض', 'Unos creyeron, otros no'),
    dot: 'bg-amber-400',
    chip: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  },
  untold: {
    label: t('Their end is not told, or still to come', 'Leur fin n’est pas racontée, ou reste à venir', 'لم تُذكر نهايتهم أو لم تقع بعد', 'Su final no se cuenta, o está por venir'),
    dot: 'bg-sky-400',
    chip: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
  },
}

function Row({ icon, label, fact }: { icon: ReactNode; label: L4; fact?: Fact }) {
  const { pick } = useI18n()
  if (!fact) return null
  return (
    <div className="min-w-0">
      <h4 className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-gold">
        {icon} {q(pick(label))}
      </h4>
      <FactText fact={fact} className="text-[0.95rem]" />
    </div>
  )
}

function NationCard({ n }: { n: Nation }) {
  const { pick, lang } = useI18n()
  const icon = 'size-4 shrink-0'
  return (
    <article id={n.id} aria-labelledby={`${n.id}-name`} className="glass min-w-0 scroll-mt-32 rounded-3xl p-5 sm:p-8 lg:scroll-mt-24">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`${n.id}-name`} className="text-2xl font-semibold text-ink text-balance">
          {q(pick(n.name))}
        </h3>
        {lang !== 'ar' && (
          <span lang="ar" dir="rtl" className="ar-name text-2xl font-bold text-gold">
            {n.name.ar}
          </span>
        )}
        <span className={`rounded-full border px-2.5 py-0.5 text-xs ${NATION_FATE[n.fate].chip}`}>{q(pick(n.fateLabel))}</span>
      </header>

      {(n.prophets.length > 0 || n.map) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {n.prophets.map((id) => {
            const p = coreById.get(id)
            return (
              p && (
                <A key={id} href={`/p/${id}`} className="rounded-full border border-gold/30 px-3 py-1 text-xs font-medium text-gold-2 transition-colors hover:bg-gold/10">
                  {q(pick(p.name))}
                </A>
              )
            )
          })}
          {n.map && (
            <A
              href={`/map?people=${n.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 px-3 py-1 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-400/10"
            >
              <MapPin aria-hidden="true" className="size-3" /> {q(pick(UI.mapOne))}
            </A>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <Row icon={<MapPin aria-hidden="true" className={icon} />} label={UI.place} fact={n.place} />
        <Row icon={<Sparkles aria-hidden="true" className={icon} />} label={UI.worship} fact={n.worship} />
        <Row icon={<Landmark aria-hidden="true" className={icon} />} label={UI.deeds} fact={n.deeds} />
        <Row icon={<Flame aria-hidden="true" className={icon} />} label={UI.end} fact={n.end} />
        <Row icon={<MoonStar aria-hidden="true" className={icon} />} label={UI.islam} fact={n.islam} />
      </div>

      {n.quote && (
        <div className="mt-6">
          <DuaCard d={n.quote} compact />
        </div>
      )}

      {n.note && (
        <aside className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
          <Row icon={<Info aria-hidden="true" className={icon} />} label={UI.note} fact={n.note} />
        </aside>
      )}

      {n.history && (
        <aside className="mt-6 rounded-2xl border border-sky-400/25 bg-sky-400/[0.05] p-4">
          <h4 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-sky-200">
            <Pickaxe aria-hidden="true" className={icon} /> {q(pick(UI.history))}
          </h4>
          <ul className="mt-3 space-y-4">
            {n.history.map((h) => (
              <li key={h.url}>
                <p className="text-sm leading-relaxed text-ink-2">{q(pick(h.text))}</p>
                <a href={h.url} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-sky-300 underline-offset-4 hover:underline">
                  <bdi>{pick(h.source)}</bdi> <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  )
}

export function PeoplesView() {
  const { pick, t: s } = useI18n()

  // A link from a profile or from the map opens the page at one people.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PeoplesTabs current="peoples" />
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Globe2 aria-hidden="true" className="size-3.5" /> {s('peoplesKicker')}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{s('peoplesTitle')}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{s('peoplesLead')}</p>
        <A href="/map?people=all" className="btn btn-gold mt-7">
          <MapPin className="size-4" aria-hidden="true" /> {q(pick(UI.mapAll))}
        </A>
      </header>

      <section id="equal" aria-labelledby="equal-title" className="mb-14 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="equal-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.equal))}
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">{q(pick(UI.equalLead))}</p>
        <div className="mt-6">
          <QuranDua r="49:13" />
        </div>
        <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
          {ORIGIN_QUOTES.map((d) => (
            <DuaCard key={d.id} d={d} compact />
          ))}
        </div>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {NATION_PRINCIPLES.map((p) => (
            <li key={p.id} className="glass min-w-0 rounded-3xl p-5">
              <h3 className="font-semibold text-ink">{q(pick(p.title))}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{q(pick(p.text))}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <LevelChip level="quran" />
                {p.r.map((r) => (
                  <RefChip key={r} r={r} />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-labelledby="glance-title" className="glass mb-16 rounded-3xl p-5 sm:p-8">
        <h2 id="glance-title" className="flex items-center gap-2 text-2xl font-semibold text-ink">
          <Users aria-hidden="true" className="size-5 text-gold" /> {q(pick(UI.glance))}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-3">
          {Object.entries(NATION_FATE).map(([k, f]) => (
            <li key={k} className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${f.dot}`} /> {q(pick(f.label))}
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-5">
          {NATION_ERAS.map((e) => (
            <div key={e.id}>
              <p className="text-xs font-semibold tracking-wide text-gold">{q(pick(e.title))}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {NATIONS.filter((n) => n.era === e.id).map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold">
                      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${NATION_FATE[n.fate].dot}`} />
                      {q(pick(n.name))}
                      <span className="sr-only">: {q(pick(n.fateLabel))}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {NATION_ERAS.map((e) => (
        <section key={e.id} id={`era-${e.id}`} aria-labelledby={`era-${e.id}-title`} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 id={`era-${e.id}-title`} className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
            {q(pick(e.title))}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-2 text-pretty">{q(pick(e.lead))}</p>
          <div className="mt-6 space-y-6">
            {NATIONS.filter((n) => n.era === e.id).map((n) => (
              <NationCard key={n.id} n={n} />
            ))}
          </div>
        </section>
      ))}

      <section id="sons" aria-labelledby="sons-title" className="glass scroll-mt-32 lg:scroll-mt-24 rounded-3xl p-5 sm:p-8">
        <h2 id="sons-title" className="text-2xl font-semibold text-ink">
          {q(pick(SONS_OF_NUH.title))}
        </h2>
        <div className="mt-5 space-y-5">
          {SONS_OF_NUH.facts.map((fact, i) => (
            <FactText key={i} fact={fact} />
          ))}
        </div>
      </section>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-3">{q(pick(UI.foot))}</p>
    </div>
  )
}
