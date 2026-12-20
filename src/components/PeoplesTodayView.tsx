import { useEffect, type ReactNode } from 'react'
import { ArrowDown, BookOpen, Footprints, Globe2, HeartHandshake, History, MapPin, MoonStar, Palette, Sparkles, Sprout, Users } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { nationById } from '../data/nations'
import {
  PEOPLES_TODAY,
  PROTECTION_QUOTE,
  SPREAD_PRINCIPLES,
  SPREAD_REGIONS,
  SPREAD_SOURCES,
  SPREAD_WAYS,
  WORLD_2020,
  type PeopleToday,
  type Told,
} from '../data/peoplesToday'
import { PEOPLE_DOORS, PEOPLE_GROUPS, PEOPLE_ROOTS, type PeopleGroup } from '../data/peoplesRoots'
import { DuaCard } from './DuasView'
import { PeoplesTabs, SPREAD_OUTCOME, ToldText } from './peoplesShared'
import { A, FactText, LevelChip, q, RefChip } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  mapAll: t('See places and dates on the map', 'Voir lieux et dates sur la carte', 'شاهد الأماكن والتواريخ على الخريطة', 'Ver lugares y fechas en el mapa'),
  mapOne: t('On the map', 'Sur la carte', 'على الخريطة', 'En el mapa'),
  glance: t('Find a people', 'Trouver un peuple', 'ابحث عن شعب', 'Encontrar un pueblo'),
  doors: t('Go straight to', 'Aller directement à', 'انتقل مباشرة إلى', 'Ir directamente a'),
  origin: t('Origin', 'Origine', 'الأصل', 'Origen'),
  culture: t('Language and culture', 'Langue et culture', 'اللغة والثقافة', 'Lengua y cultura'),
  groups: t('Two names that cover many peoples', 'Deux noms qui couvrent de nombreux peuples', 'اسمان يشملان شعوبًا كثيرة', 'Dos nombres que abarcan muchos pueblos'),
  today: t('Today', 'Aujourd’hui', 'اليوم', 'Hoy'),
  members: t('Peoples on this page', 'Peuples de cette page', 'شعوب في هذه الصفحة', 'Pueblos de esta página'),
  before: t('Before Islam', 'Avant l’islam', 'قبل الإسلام', 'Antes del islam'),
  arrival: t('How Islam came', 'Comment l’islam est venu', 'كيف وصل الإسلام', 'Cómo llegó el islam'),
  kept: t('Those who kept another faith', 'Ceux qui gardèrent une autre foi', 'من بقي على دين آخر', 'Quienes conservaron otra fe'),
  trace: t('What remains today', 'Ce qui demeure aujourd’hui', 'ما بقي إلى اليوم', 'Lo que queda hoy'),
  fact: t('In the Qur’an and the hadith', 'Dans le Coran et les hadiths', 'في القرآن والحديث', 'En el Corán y los hadices'),
  seeAlso: t('Their page among the peoples of the Qur’an', 'Leur page parmi les peuples du Coran', 'صفحتهم بين أقوام القرآن', 'Su página entre los pueblos del Corán'),
  principles: t('What the Qur’an asks first', 'Ce que le Coran demande d’abord', 'ما يطلبه القرآن أولًا', 'Lo que pide primero el Corán'),
  principlesLead: t(
    'These verses are the measure. History, below, shows when people lived up to them and when they did not.',
    'Ces versets sont la mesure. L’histoire, plus bas, montre quand les hommes s’y sont tenus et quand ils ne l’ont pas fait.',
    'هذه الآيات هي الميزان، والتاريخ أدناه يبيّن متى التزم الناس بها ومتى لم يلتزموا.',
    'Estos versículos son la medida. La historia, más abajo, muestra cuándo la gente estuvo a su altura y cuándo no.',
  ),
  ways: t('How Islam travelled', 'Comment l’islam a voyagé', 'كيف انتقل الإسلام', 'Cómo viajó el islam'),
  waysLead: t(
    'There was no single way. Most peoples knew several, and conversion was usually slow.',
    'Il n’y eut pas un seul chemin. La plupart des peuples en connurent plusieurs, et la conversion fut en général lente.',
    'لم تكن الطريق واحدة، وعرف أكثر الشعوب طرقًا عدة، وكان التحول بطيئًا في الغالب.',
    'No hubo un solo camino. La mayoría de los pueblos conoció varios, y la conversión fue por lo general lenta.',
  ),
  world: t('Muslims in the world, 2020', 'Les musulmans dans le monde, 2020', 'المسلمون في العالم، 2020م', 'Los musulmanes en el mundo, 2020'),
  foot: t(
    'This list is not complete, and no people is all of one kind: each card speaks of many generations. History is shown with its sources and can be corrected; it does not prove or disprove revelation. Each point on the map is one place and one date, not a border.',
    'Cette liste n’est pas complète, et aucun peuple n’est d’un seul bloc : chaque fiche parle de nombreuses générations. L’histoire est donnée avec ses sources et peut être corrigée ; elle ne prouve ni n’infirme la révélation. Chaque point de la carte est un lieu et une date, pas une frontière.',
    'هذه القائمة ليست كاملة، ولا شعب كله على حال واحدة: فكل بطاقة تتحدث عن أجيال كثيرة. والتاريخ معروض بمصادره وقابل للتصحيح، وليس دليلًا على الوحي ولا ردًّا له. وكل نقطة على الخريطة مكان وتاريخ، لا حدود.',
    'Esta lista no es completa, y ningún pueblo es de una sola pieza: cada ficha habla de muchas generaciones. La historia se muestra con sus fuentes y puede corregirse; ni prueba ni refuta la revelación. Cada punto del mapa es un lugar y una fecha, no una frontera.',
  ),
}

const WAY_TITLE = new Map(SPREAD_WAYS.map((w) => [w.id, w.title]))

function Row({ icon, label, children }: { icon: ReactNode; label: L4; children: ReactNode }) {
  const { pick } = useI18n()
  return (
    <div className="min-w-0">
      <h4 className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-gold">
        {icon} {q(pick(label))}
      </h4>
      {children}
    </div>
  )
}

function ToldRow({ icon, label, told }: { icon: ReactNode; label: L4; told?: Told }) {
  return told ? (
    <Row icon={icon} label={label}>
      <ToldText told={told} className="text-[0.95rem]" />
    </Row>
  ) : null
}

function PeopleCard({ p }: { p: PeopleToday }) {
  const { pick, lang } = useI18n()
  const icon = 'size-4 shrink-0'
  const nation = p.seeAlso ? nationById.get(p.seeAlso) : undefined
  return (
    <article id={p.id} aria-labelledby={`${p.id}-name`} className="glass min-w-0 scroll-mt-32 rounded-3xl p-5 sm:p-8 lg:scroll-mt-24">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`${p.id}-name`} className="text-2xl font-semibold text-ink text-balance">
          {q(pick(p.name))}
        </h3>
        {lang !== 'ar' && (
          <span lang="ar" dir="rtl" className="ar-name text-2xl font-bold text-gold">
            {p.name.ar}
          </span>
        )}
        <span className={`rounded-full border px-2.5 py-0.5 text-xs ${SPREAD_OUTCOME[p.outcome].chip}`}>{q(pick(SPREAD_OUTCOME[p.outcome].label))}</span>
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {p.ways.map((w) => (
          <span key={w} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-ink-2">
            {q(pick(WAY_TITLE.get(w)!))}
          </span>
        ))}
        <A
          href={`/map?spread=${p.id}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 px-3 py-1 text-xs font-medium text-teal-200 transition-colors hover:bg-teal-400/10"
        >
          <MapPin aria-hidden="true" className="size-3" /> {q(pick(UI.mapOne))}
        </A>
      </div>

      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <ToldRow icon={<Sprout aria-hidden="true" className={icon} />} label={UI.origin} told={PEOPLE_ROOTS[p.id]?.origin} />
        <ToldRow icon={<Palette aria-hidden="true" className={icon} />} label={UI.culture} told={PEOPLE_ROOTS[p.id]?.culture} />
        <ToldRow icon={<History aria-hidden="true" className={icon} />} label={UI.before} told={p.before} />
        <ToldRow icon={<Footprints aria-hidden="true" className={icon} />} label={UI.arrival} told={p.arrival} />
        <ToldRow icon={<HeartHandshake aria-hidden="true" className={icon} />} label={UI.kept} told={p.kept} />
        <ToldRow icon={<Sparkles aria-hidden="true" className={icon} />} label={UI.trace} told={p.trace} />
      </div>

      {(p.fact || p.quote) && (
        <div className="mt-6 space-y-4 rounded-2xl border border-gold/20 bg-gold/[0.03] p-4">
          {p.fact && (
            <Row icon={<BookOpen aria-hidden="true" className={icon} />} label={UI.fact}>
              <FactText fact={p.fact} className="text-[0.95rem]" />
            </Row>
          )}
          {p.quote && <DuaCard d={p.quote} compact />}
        </div>
      )}

      {nation && (
        <A href={`/peoples#${nation.id}`} className="mt-5 inline-flex items-center gap-2 text-sm text-gold underline-offset-4 hover:underline">
          <MoonStar aria-hidden="true" className={icon} /> {q(pick(UI.seeAlso))}
        </A>
      )}
    </article>
  )
}

const byId = new Map(PEOPLES_TODAY.map((p) => [p.id, p]))

/** A faith or a word that covers several peoples. */
function GroupCard({ g }: { g: PeopleGroup }) {
  const { pick, lang } = useI18n()
  const icon = 'size-4 shrink-0'
  const quote = g.quoteOf ? byId.get(g.quoteOf)?.quote : undefined
  return (
    <article id={g.id} aria-labelledby={`${g.id}-name`} className="glass min-w-0 scroll-mt-32 rounded-3xl p-5 sm:p-8 lg:scroll-mt-24">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`${g.id}-name`} className="text-2xl font-semibold text-ink text-balance">
          {q(pick(g.name))}
        </h3>
        {lang !== 'ar' && (
          <span lang="ar" dir="rtl" className="ar-name text-2xl font-bold text-gold">
            {g.name.ar}
          </span>
        )}
      </header>
      <p className="mt-2 text-ink-2">{q(pick(g.what))}</p>
      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <ToldRow icon={<Sprout aria-hidden="true" className={icon} />} label={UI.origin} told={g.origin} />
        <ToldRow icon={<Palette aria-hidden="true" className={icon} />} label={UI.culture} told={g.culture} />
        <ToldRow icon={<Sparkles aria-hidden="true" className={icon} />} label={UI.today} told={g.today} />
        <Row icon={<Users aria-hidden="true" className={icon} />} label={UI.members}>
          <ul className="flex flex-wrap gap-2">
            {g.members.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex rounded-full border border-white/10 px-3 py-1 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold">
                  {q(pick(byId.get(id)!.name))}
                </a>
              </li>
            ))}
          </ul>
        </Row>
      </div>
      <div className="mt-6 space-y-4 rounded-2xl border border-gold/20 bg-gold/[0.03] p-4">
        <Row icon={<BookOpen aria-hidden="true" className={icon} />} label={UI.fact}>
          <FactText fact={g.fact} className="text-[0.95rem]" />
        </Row>
        {quote && <DuaCard d={quote} compact />}
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
        {g.more.map((m) => (
          <A key={m.href} href={m.href} className="inline-flex items-center gap-2 text-sm text-gold underline-offset-4 hover:underline">
            <MoonStar aria-hidden="true" className={icon} /> {q(pick(m.label))}
          </A>
        ))}
      </div>
    </article>
  )
}

export function PeoplesTodayView() {
  const { pick, t: s } = useI18n()

  // A link from the map opens the page at one people.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PeoplesTabs current="peoplesToday" />
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Globe2 aria-hidden="true" className="size-3.5" /> {s('peoplesTodayKicker')}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{s('peoplesTodayTitle')}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{s('peoplesTodayLead')}</p>
        <A href="/map?spread=all" className="btn btn-gold mt-7">
          <MapPin className="size-4" aria-hidden="true" /> {q(pick(UI.mapAll))}
        </A>
      </header>

      <nav aria-labelledby="doors-title" className="mb-14">
        <h2 id="doors-title" className="mb-4 text-center text-sm font-semibold tracking-wide text-gold">
          {q(pick(UI.doors))}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {PEOPLE_DOORS.map((d) => (
            <li key={d.id} className="min-w-0 last:col-span-2 sm:last:col-span-1">
              <a href={`#${d.id}`} className="glass group flex h-full min-w-0 flex-col rounded-3xl p-4 transition-colors hover:border-gold/40">
                <span className="flex items-start justify-between gap-2 font-semibold text-ink group-hover:text-gold">
                  <span className="min-w-0">{q(pick(d.name))}</span>
                  <ArrowDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold" />
                </span>
                <span className="mt-1 text-xs leading-relaxed text-ink-2">{q(pick(d.line))}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="principles" aria-labelledby="principles-title" className="mb-14 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="principles-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.principles))}
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">{q(pick(UI.principlesLead))}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {SPREAD_PRINCIPLES.map((p) => (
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
        <div className="mt-4">
          <DuaCard d={PROTECTION_QUOTE} compact />
        </div>
      </section>

      <section id="ways" aria-labelledby="ways-title" className="mb-14 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="ways-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.ways))}
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">{q(pick(UI.waysLead))}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {SPREAD_WAYS.map((w) => (
            <li key={w.id} className="glass min-w-0 rounded-3xl p-5">
              <h3 className="mb-2 font-semibold text-ink">{q(pick(w.title))}</h3>
              <ToldText told={w.told} className="text-sm" />
            </li>
          ))}
        </ul>
        <div className="glass mt-4 rounded-3xl p-5 sm:p-8">
          <h3 className="font-semibold text-ink">{q(pick(UI.world))}</h3>
          <dl className="mt-4 grid gap-5 sm:grid-cols-3">
            {WORLD_2020.map((w) => (
              <div key={w.value.en} className="flex min-w-0 flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-ink-2">{q(pick(w.label))}</dt>
                <dd className="text-2xl font-semibold text-gold-2">{q(pick(w.value))}</dd>
              </div>
            ))}
          </dl>
          <a href={SPREAD_SOURCES.pew.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs text-sky-300 underline-offset-4 hover:underline">
            <bdi>{pick(SPREAD_SOURCES.pew.label)}</bdi>
          </a>
        </div>
      </section>

      <nav aria-labelledby="glance-title" className="glass mb-16 rounded-3xl p-5 sm:p-8">
        <h2 id="glance-title" className="flex items-center gap-2 text-2xl font-semibold text-ink">
          <Users aria-hidden="true" className="size-5 text-gold" /> {q(pick(UI.glance))}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-3">
          {Object.entries(SPREAD_OUTCOME).map(([k, o]) => (
            <li key={k} className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${o.dot}`} /> {q(pick(o.label))}
            </li>
          ))}
        </ul>
        <div className="mt-6 space-y-5">
          {SPREAD_REGIONS.map((r) => (
            <div key={r.id}>
              <p className="text-xs font-semibold tracking-wide text-gold">{q(pick(r.title))}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {PEOPLES_TODAY.filter((p) => p.region === r.id).map((p) => (
                  <li key={p.id} className="max-w-full">
                    <a href={`#${p.id}`} className="inline-flex max-w-full items-center gap-2 rounded-3xl border border-white/10 px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold">
                      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${SPREAD_OUTCOME[p.outcome].dot}`} />
                      {q(pick(p.name))}
                      <span className="sr-only">: {q(pick(SPREAD_OUTCOME[p.outcome].label))}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <section id="groups" aria-labelledby="groups-title" className="mb-16 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="groups-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.groups))}
        </h2>
        <div className="mt-6 space-y-6">
          {PEOPLE_GROUPS.map((g) => (
            <GroupCard key={g.id} g={g} />
          ))}
        </div>
      </section>

      {SPREAD_REGIONS.map((r) => (
        <section key={r.id} id={`region-${r.id}`} aria-labelledby={`region-${r.id}-title`} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 id={`region-${r.id}-title`} className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
            {q(pick(r.title))}
          </h2>
          <div className="mt-6 space-y-6">
            {PEOPLES_TODAY.filter((p) => p.region === r.id).map((p) => (
              <PeopleCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      ))}

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-3">{q(pick(UI.foot))}</p>
    </div>
  )
}
