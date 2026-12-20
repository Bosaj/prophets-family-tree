import { useEffect } from 'react'
import { GitBranch, MapPin, Route as RouteIcon, User } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { coreById } from '../data/peopleCore'
import { ORIGIN_LINES, ORIGIN_RULES, PROPHET_ORIGINS, type ProphetOrigin } from '../data/prophetOrigins'
import { OriginDetails } from './OriginDetails'
import { PeoplesTabs } from './peoplesShared'
import { A, FactText, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  kicker: t('Lineage, land and people', 'Lignée, terre et peuple', 'النسب والأرض والقوم', 'Linaje, tierra y pueblo'),
  title: t('Where the prophets came from', 'D’où venaient les prophètes', 'أصول الأنبياء', 'De dónde venían los profetas'),
  lead: t(
    'The origin of each of the twenty-five prophets named in the Qur’an: his people, his lineage and his land. What revelation says and what historians report are marked apart.',
    'L’origine de chacun des vingt-cinq prophètes nommés dans le Coran : son peuple, sa lignée et sa terre. Ce que dit la révélation et ce que rapportent les historiens sont distingués.',
    'أصل كل نبي من الأنبياء الخمسة والعشرين المذكورين في القرآن: قومه ونسبه وأرضه، مع التمييز بين ما جاء به الوحي وما نقله المؤرخون.',
    'El origen de cada uno de los veinticinco profetas nombrados en el Corán: su pueblo, su linaje y su tierra. Se distingue lo que dice la revelación de lo que refieren los historiadores.',
  ),
  tree: t('See them on the tree', 'Les voir sur l’arbre', 'شاهدهم على الشجرة', 'Verlos en el árbol'),
  map: t('See them on the map', 'Les voir sur la carte', 'شاهدهم على الخريطة', 'Verlos en el mapa'),
  rules: t('What to know first', 'Ce qu’il faut savoir d’abord', 'ما ينبغي معرفته أولًا', 'Lo que hay que saber primero'),
  glance: t('The lines at a glance', 'Les lignées en un coup d’œil', 'السلاسل في نظرة', 'Los linajes de un vistazo'),
  life: t('His life', 'Sa vie', 'سيرته', 'Su vida'),
  onTree: t('On the tree', 'Sur l’arbre', 'على الشجرة', 'En el árbol'),
  onMap: t('On the map', 'Sur la carte', 'على الخريطة', 'En el mapa'),
  foot: t(
    'Most lineages come from genealogists, and Ibn Kathir often adds “it is also said”. The order of the cards follows the lines, not a rank: honour is by piety (49:13).',
    'La plupart des lignées viennent des généalogistes, et Ibn Kathir ajoute souvent « on dit aussi ». L’ordre des fiches suit les lignées, pas un rang : l’honneur est dans la piété (49:13).',
    'أكثر هذه الأنساب منقول عن النسابين، وكثيرًا ما يزيد ابن كثير: «وقيل غير ذلك». وترتيب البطاقات على السلاسل لا على الفضل، فالكرامة بالتقوى (49:13).',
    'La mayoría de los linajes viene de los genealogistas, e Ibn Kazir añade a menudo «también se dice». El orden de las fichas sigue los linajes, no un rango: el honor está en la piedad (49:13).',
  ),
}

function OriginCard({ o }: { o: ProphetOrigin }) {
  const { pick, lang } = useI18n()
  const p = coreById.get(o.id)!
  const chip = 'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors'
  return (
    <article id={o.id} aria-labelledby={`${o.id}-name`} className="glass min-w-0 scroll-mt-32 rounded-3xl p-5 sm:p-8 lg:scroll-mt-24">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`${o.id}-name`} className="text-2xl font-semibold text-ink text-balance">
          {q(pick(p.name))}
        </h3>
        {lang !== 'ar' && (
          <span lang="ar" dir="rtl" className="ar-name text-2xl font-bold text-gold">
            {p.name.ar}
          </span>
        )}
        <span className="text-sm text-ink-2">{q(pick(o.people))}</span>
      </header>
      <div className="mt-4 mb-6 flex flex-wrap items-center gap-2">
        <A href={`/p/${o.id}`} className={`${chip} border-gold/30 text-gold-2 hover:bg-gold/10`}>
          <User aria-hidden="true" className="size-3" /> {q(pick(UI.life))}
        </A>
        <A href={`/tree?focus=${o.id}`} className={`${chip} border-emerald-400/40 text-emerald-200 hover:bg-emerald-400/10`}>
          <GitBranch aria-hidden="true" className="size-3" /> {q(pick(UI.onTree))}
        </A>
        <A href={`/map?focus=${o.id}`} className={`${chip} border-sky-400/40 text-sky-200 hover:bg-sky-400/10`}>
          <MapPin aria-hidden="true" className="size-3" /> {q(pick(UI.onMap))}
        </A>
      </div>
      <OriginDetails o={o} />
    </article>
  )
}

export function ProphetOriginsView() {
  const { pick } = useI18n()

  // A link from a prophet's page opens this one at his card.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PeoplesTabs current="prophetOrigins" />
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <RouteIcon aria-hidden="true" className="size-3.5" /> {q(pick(UI.kicker))}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{q(pick(UI.title))}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <A href="/tree" className="btn btn-gold">
            <GitBranch className="size-4" aria-hidden="true" /> {q(pick(UI.tree))}
          </A>
          <A href="/map" className="btn btn-ghost">
            <MapPin className="size-4" aria-hidden="true" /> {q(pick(UI.map))}
          </A>
        </div>
      </header>

      <section id="rules" aria-labelledby="rules-title" className="mb-14 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="rules-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.rules))}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {ORIGIN_RULES.map((r) => (
            <li key={r.id} className="glass min-w-0 rounded-3xl p-5">
              <h3 className="mb-2 font-semibold text-ink">{q(pick(r.title))}</h3>
              <FactText fact={r.fact} className="text-[0.95rem]" />
            </li>
          ))}
        </ul>
      </section>

      <nav aria-labelledby="lines-title" className="glass mb-16 rounded-3xl p-5 sm:p-8">
        <h2 id="lines-title" className="text-2xl font-semibold text-ink">
          {q(pick(UI.glance))}
        </h2>
        <div className="mt-5 space-y-5">
          {ORIGIN_LINES.map((l) => (
            <div key={l.id}>
              <p className="text-xs font-semibold tracking-wide text-gold">{q(pick(l.title))}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {PROPHET_ORIGINS.filter((o) => o.line === l.id).map((o) => (
                  <li key={o.id}>
                    <a href={`#${o.id}`} className="inline-flex items-center rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold">
                      {q(pick(coreById.get(o.id)!.name))}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {ORIGIN_LINES.map((l) => (
        <section key={l.id} id={`line-${l.id}`} aria-labelledby={`line-${l.id}-title`} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 id={`line-${l.id}-title`} className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
            {q(pick(l.title))}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">{q(pick(l.lead))}</p>
          <div className="mt-6 space-y-6">
            {PROPHET_ORIGINS.filter((o) => o.line === l.id).map((o) => (
              <OriginCard key={o.id} o={o} />
            ))}
          </div>
        </section>
      ))}

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-3">{q(pick(UI.foot))}</p>
    </div>
  )
}
