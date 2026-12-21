import { useEffect, type ReactNode } from 'react'
import { BookOpen, Earth, Handshake, History, MapPin, MoonStar, Palette, Sprout } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { WORLD_CORE, WORLD_REGIONS, type WorldCore } from '../data/worldCore'
import { WORLD_PRINCIPLES, WORLD_SOURCES, WORLD_TEXTS, type WorldTold } from '../data/worldCivs'
import { PeoplesTabs, SourcedText } from './peoplesShared'
import { A, FactText, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  kicker: t('From Sumer to the Pacific', 'De Sumer au Pacifique', 'من سومر إلى المحيط الهادئ', 'De Sumer al Pacífico'),
  title: t('Civilisations of the world', 'Civilisations du monde', 'حضارات العالم', 'Civilizaciones del mundo'),
  lead: t(
    'Vikings, Indians, Japanese and seventeen other civilisations: their roots and ancestry, their history, their culture, and how they met Muslims. Every statement links to its source.',
    'Vikings, Indiens, Japonais et dix-sept autres civilisations : leurs racines et leur ascendance, leur histoire, leur culture, et leur rencontre avec les musulmans. Chaque affirmation renvoie à sa source.',
    'الفايكنغ والهنود واليابانيون وسبع عشرة حضارة أخرى: جذورهم وأصولهم، وتاريخهم، وثقافتهم، وكيف التقوا بالمسلمين. ومع كل قول رابط مصدره.',
    'Vikingos, indios, japoneses y otras diecisiete civilizaciones: sus raíces y su ascendencia, su historia, su cultura y su encuentro con los musulmanes. Cada afirmación enlaza con su fuente.',
  ),
  map: t('See them on the map', 'Les voir sur la carte', 'شاهدها على الخريطة', 'Verlas en el mapa'),
  mapOne: t('On the map', 'Sur la carte', 'على الخريطة', 'En el mapa'),
  glance: t('Find a civilisation', 'Trouver une civilisation', 'ابحث عن حضارة', 'Encontrar una civilización'),
  principles: t('How a Muslim looks at them', 'Comment un musulman les regarde', 'كيف ينظر إليها المسلم', 'Cómo las mira un musulmán'),
  origin: t('Roots and ancestry', 'Racines et ascendance', 'الجذور والأصول', 'Raíces y ascendencia'),
  history: t('History', 'Histoire', 'التاريخ', 'Historia'),
  culture: t('Language, beliefs and arts', 'Langue, croyances et arts', 'اللغة والمعتقدات والفنون', 'Lengua, creencias y artes'),
  met: t('Their meeting with Muslims', 'Leur rencontre avec les musulmans', 'لقاؤهم بالمسلمين', 'Su encuentro con los musulmanes'),
  fact: t('In the Qur’an and the hadith', 'Dans le Coran et les hadiths', 'في القرآن والحديث', 'En el Corán y los hadices'),
  foot: t(
    'Twenty civilisations are not all of them, and their order is by region, not by rank. Studies of ancient DNA are recent and may be corrected. History is shown with its sources; it does not prove or disprove revelation.',
    'Vingt civilisations ne sont pas toutes, et leur ordre suit les régions, non un rang. Les études d’ADN ancien sont récentes et peuvent être corrigées. L’histoire est donnée avec ses sources ; elle ne prouve ni n’infirme la révélation.',
    'هذه عشرون حضارة لا كل الحضارات، وترتيبها على المناطق لا على الفضل. ودراسات الحمض النووي القديم حديثة وقابلة للتصحيح. والتاريخ معروض بمصادره، وليس دليلًا على الوحي ولا على خلافه.',
    'Veinte civilizaciones no son todas, y su orden sigue las regiones, no un rango. Los estudios de ADN antiguo son recientes y pueden corregirse. La historia se muestra con sus fuentes; ni prueba ni refuta la revelación.',
  ),
}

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

const ToldRow = ({ icon, label, told }: { icon: ReactNode; label: L4; told: WorldTold }) => (
  <Row icon={icon} label={label}>
    <SourcedText text={told.t} sources={told.s.map((k) => WORLD_SOURCES[k])} className="text-[0.95rem]" />
  </Row>
)

function CivCard({ c }: { c: WorldCore }) {
  const { pick, lang } = useI18n()
  const x = WORLD_TEXTS[c.id]!
  const icon = 'size-4 shrink-0'
  return (
    <article id={c.id} aria-labelledby={`${c.id}-name`} className="glass min-w-0 scroll-mt-32 rounded-3xl p-5 sm:p-8 lg:scroll-mt-24">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 id={`${c.id}-name`} className="text-2xl font-semibold text-ink text-balance">
          {q(pick(c.name))}
        </h3>
        {lang !== 'ar' && (
          <span lang="ar" dir="rtl" className="ar-name text-2xl font-bold text-gold">
            {c.name.ar}
          </span>
        )}
      </header>
      <p className="mt-2 text-ink-2">{q(pick(c.line))}</p>
      <A
        href={`/map?world=${c.id}`}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/10"
      >
        <MapPin aria-hidden="true" className="size-3" /> {q(pick(UI.mapOne))}
      </A>

      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <ToldRow icon={<Sprout aria-hidden="true" className={icon} />} label={UI.origin} told={x.origin} />
        <ToldRow icon={<History aria-hidden="true" className={icon} />} label={UI.history} told={x.history} />
        <ToldRow icon={<Palette aria-hidden="true" className={icon} />} label={UI.culture} told={x.culture} />
        <ToldRow icon={<Handshake aria-hidden="true" className={icon} />} label={UI.met} told={x.met} />
      </div>

      {x.fact && (
        <div className="mt-6 rounded-2xl border border-gold/20 bg-gold/[0.03] p-4">
          <Row icon={<BookOpen aria-hidden="true" className={icon} />} label={UI.fact}>
            <FactText fact={x.fact} className="text-[0.95rem]" />
          </Row>
        </div>
      )}

      {c.more && (
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {c.more.map((m) => (
            <A key={m.href} href={m.href} className="inline-flex items-center gap-2 text-sm text-gold underline-offset-4 hover:underline">
              <MoonStar aria-hidden="true" className={icon} /> {q(pick(m.label))}
            </A>
          ))}
        </div>
      )}
    </article>
  )
}

export function WorldView() {
  const { pick } = useI18n()

  // A link from the map or the search box opens the page at one civilisation.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PeoplesTabs current="world" />
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Earth aria-hidden="true" className="size-3.5" /> {q(pick(UI.kicker))}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{q(pick(UI.title))}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>
        <A href="/map?world=all" className="btn btn-gold mt-7">
          <MapPin className="size-4" aria-hidden="true" /> {q(pick(UI.map))}
        </A>
      </header>

      <nav aria-labelledby="glance-title" className="glass mb-14 rounded-3xl p-5 sm:p-8">
        <h2 id="glance-title" className="text-2xl font-semibold text-ink">
          {q(pick(UI.glance))}
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {WORLD_REGIONS.map((r) => (
            <div key={r.id} className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-gold">{q(pick(r.title))}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {WORLD_CORE.filter((c) => c.region === r.id).map((c) => (
                  <li key={c.id} className="max-w-full">
                    <a href={`#${c.id}`} className="inline-flex max-w-full rounded-3xl border border-white/10 px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold">
                      {q(pick(c.name))}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <section id="principles" aria-labelledby="principles-title" className="mb-16 scroll-mt-32 lg:scroll-mt-24">
        <h2 id="principles-title" className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
          {q(pick(UI.principles))}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {WORLD_PRINCIPLES.map((p) => (
            <li key={p.id} className="glass min-w-0 rounded-3xl p-5">
              <h3 className="mb-2 font-semibold text-ink">{q(pick(p.title))}</h3>
              <FactText fact={p.fact} className="text-[0.95rem]" />
            </li>
          ))}
        </ul>
      </section>

      {WORLD_REGIONS.map((r) => (
        <section key={r.id} id={`region-${r.id}`} aria-labelledby={`region-${r.id}-title`} className="mb-16 scroll-mt-32 lg:scroll-mt-24">
          <h2 id={`region-${r.id}-title`} className="text-2xl font-semibold text-ink text-balance sm:text-3xl">
            {q(pick(r.title))}
          </h2>
          <div className="mt-6 space-y-6">
            {WORLD_CORE.filter((c) => c.region === r.id).map((c) => (
              <CivCard key={c.id} c={c} />
            ))}
          </div>
        </section>
      ))}

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-ink-3">{q(pick(UI.foot))}</p>
    </div>
  )
}
