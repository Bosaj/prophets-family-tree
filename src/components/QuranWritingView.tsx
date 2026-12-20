import { ArrowDown, BookOpenText, ExternalLink, HelpCircle, Landmark, Link2, PenLine, Scale, ScanSearch, Type, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import type { L4, Ref } from '../data/types'
import { BOOKS } from '../data/sources'
import { COMPARE, COMPARE_REFS } from '../data/hadithScience'
import { ALIKE, KEPT, MAGHREB, MANUSCRIPTS, QUESTIONS_QW, RECITATIONS, SIGNS, SIGNS_REFS, WHO, type BookQuote, type QwPoint } from '../data/quranWriting'
import { SHAPES } from '../lib/quranScript'
import { DuaCard } from './DuasView'
import { WritingStages } from './WritingStages'
import { A, LevelChip, q, RefChip } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  kicker: t('The Qur’an', 'Le Coran', 'القرآن الكريم', 'El Corán'),
  title: t('How the Qur’an was written and preserved', 'Comment le Coran a été écrit et préservé', 'كيف كُتب القرآن وكيف حُفظ', 'Cómo se escribió y se preservó el Corán'),
  lead: t(
    'The first copies had no fatha, damma or kasra, and few or no dots. See what they looked like, who added the marks you read today and why, and how the text was kept by memory, by writing and by chains of teachers, as the hadith were.',
    'Les premières copies n’avaient ni fatha, ni damma, ni kasra, et peu ou pas de points. Voyez à quoi elles ressemblaient, qui a ajouté les signes que vous lisez et pourquoi, et comment le texte a été gardé par la mémoire, par l’écrit et par des chaînes de maîtres, comme les hadiths.',
    'كانت المصاحف الأولى بلا فتحة ولا ضمة ولا كسرة، ونقطها قليل أو معدوم. انظر كيف كانت، ومن وضع العلامات التي تقرؤها اليوم ولماذا، وكيف حُفظ النص في الصدور والسطور وبأسانيد الشيوخ، كما حُفظ الحديث.',
    'Las primeras copias no tenían fatha, damma ni kasra, y pocos puntos o ninguno. Mira cómo eran, quién añadió los signos que lees hoy y por qué, y cómo se guardó el texto con la memoria, con la escritura y con cadenas de maestros, como los hadices.',
  ),
  jump: t('On this page', 'Sur cette page', 'في هذه الصفحة', 'En esta página'),
  stages: t('One verse, four stages', 'Un verset, quatre étapes', 'آية واحدة في أربع مراحل', 'Una aleya, cuatro etapas'),
  stagesLead: t('The same words, as the page of a Mushaf looked at each time.', 'Les mêmes mots, tels qu’une page de Mushaf les montrait à chaque époque.', 'الكلمات نفسها كما كانت تظهر في المصحف في كل زمن.', 'Las mismas palabras, tal como las mostraba una página del Mushaf en cada época.'),
  shapes: t('One shape, several letters', 'Une forme, plusieurs lettres', 'صورة واحدة لعدة حروف', 'Una forma, varias letras'),
  shapesLead: t('What a reader had to tell apart before the dots.', 'Ce que le lecteur devait distinguer avant les points.', 'ما كان على القارئ أن يميزه قبل النقط.', 'Lo que el lector debía distinguir antes de los puntos.'),
  signs: t('Where today’s signs come from', 'D’où viennent les signes d’aujourd’hui', 'من أين جاءت علامات اليوم', 'De dónde vienen los signos de hoy'),
  signsLead: t('Each one is a small letter, the choice of al-Khalil ibn Ahmad.', 'Chacun est une petite lettre, choix d’al-Khalil ibn Ahmad.', 'كل علامة حرف صغير، وهذا من وضع الخليل بن أحمد.', 'Cada uno es una letra pequeña, elección de al-Jalil ibn Ahmad.'),
  east: t('East', 'Orient', 'المشرق', 'Oriente'),
  west: t('Maghreb', 'Maghreb', 'المغرب', 'Magreb'),
  who: t('Who added the marks, and why', 'Qui a ajouté les signes, et pourquoi', 'من وضع العلامات ولماذا', 'Quién añadió los signos y por qué'),
  whoLead: t('The old books do not agree on every name. Where they differ, the page says so.', 'Les livres anciens ne s’accordent pas sur tous les noms. Là où ils diffèrent, la page le dit.', 'لا تتفق الكتب القديمة على كل الأسماء. وحيث اختلفت نبّهت الصفحة على ذلك.', 'Los libros antiguos no coinciden en todos los nombres. Donde difieren, la página lo dice.'),
  kept: t('How the text was preserved', 'Comment le texte a été préservé', 'كيف حُفظ النص', 'Cómo se preservó el texto'),
  keptLead: t('From the first voice to the printed page.', 'De la première voix à la page imprimée.', 'من أول صوت إلى الصفحة المطبوعة.', 'De la primera voz a la página impresa.'),
  chains: t('From teacher to pupil', 'De maître à élève', 'من شيخ إلى تلميذ', 'De maestro a alumno'),
  chainsLead: t('The two recitations most heard today, each with its chain back to the Prophet ﷺ.', 'Les deux récitations les plus entendues aujourd’hui, chacune avec sa chaîne jusqu’au Prophète ﷺ.', 'الروايتان الأكثر انتشارًا اليوم، ولكل منهما سند إلى النبي ﷺ.', 'Las dos recitaciones más oídas hoy, cada una con su cadena hasta el Profeta ﷺ.'),
  alike: t('Like the hadith, and unlike it', 'Comme le hadith, et autrement', 'ما يشبه الحديث وما يخالفه', 'Como el hadiz, y de otro modo'),
  alikeLead: t('The same habits protected both. The degree was not the same, and scholars have always said so.', 'Les mêmes habitudes ont protégé les deux. Le degré n’était pas le même, et les savants l’ont toujours dit.', 'حفظت العادات نفسها كليهما، لكن الدرجة ليست واحدة، وقد قال العلماء ذلك دائمًا.', 'Los mismos hábitos protegieron a ambos. El grado no fue el mismo, y los sabios siempre lo dijeron.'),
  differs: t('What differs', 'Ce qui diffère', 'ما يختلف', 'Lo que difiere'),
  quran: t('Qur’an', 'Coran', 'القرآن', 'Corán'),
  hadith: t('Hadith', 'Hadith', 'الحديث', 'Hadiz'),
  manuscripts: t('The oldest pages we can see', 'Les plus anciennes pages visibles', 'أقدم الأوراق الباقية', 'Las páginas más antiguas que se conservan'),
  manuscriptsLead: t('What libraries hold, what it shows, and what is still debated.', 'Ce que gardent les bibliothèques, ce que cela montre, et ce qui reste débattu.', 'ما في المكتبات، وما يدل عليه، وما زال محل نقاش.', 'Lo que guardan las bibliotecas, lo que muestra y lo que aún se debate.'),
  questions: t('Common questions', 'Questions fréquentes', 'أسئلة شائعة', 'Preguntas frecuentes'),
  close: t(
    'This page explains a history; it is not offered as a proof of faith. The names and dates come from the books cited on each card, and where they are uncertain the card says so.',
    'Cette page explique une histoire ; elle n’est pas donnée comme une preuve de foi. Les noms et les dates viennent des livres cités sur chaque carte, et quand ils sont incertains la carte le dit.',
    'تشرح هذه الصفحة تاريخًا، ولا تقدمه دليلًا على الإيمان. والأسماء والتواريخ من الكتب المذكورة في كل بطاقة، وما كان غير مؤكد نُبّه عليه.',
    'Esta página explica una historia; no se ofrece como prueba de fe. Los nombres y las fechas vienen de los libros citados en cada tarjeta, y cuando son inciertos la tarjeta lo dice.',
  ),
  hadithPage: t('How the hadith were preserved', 'Comment les hadiths ont été préservés', 'كيف حُفظ الحديث النبوي', 'Cómo se preservaron los hadices'),
  reader: t('Read the Qur’an', 'Lire le Coran', 'اقرأ القرآن', 'Leer el Corán'),
  fonts: t('The styles of Arabic writing', 'Les styles de l’écriture arabe', 'أنواع الخط العربي', 'Los estilos de la escritura árabe'),
  page: t('p.', 'p.', 'ص', 'p.'),
}

const JUMP: { id: string; label: L4 }[] = [
  { id: 'stages', label: UI.stages },
  { id: 'who', label: UI.who },
  { id: 'kept', label: UI.kept },
  { id: 'chains', label: UI.chains },
  { id: 'alike', label: UI.alike },
  { id: 'manuscripts', label: UI.manuscripts },
  { id: 'questions', label: UI.questions },
]

function Section({ id, icon, title, lead, children }: { id: string; icon: ReactNode; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-20 scroll-mt-24">
      <h2 id={`${id}-h`} className="flex items-center gap-2 text-2xl font-semibold text-ink text-balance sm:text-3xl">
        <span className="text-gold">{icon}</span> {title}
      </h2>
      {lead && <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-ink-2">{lead}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Chips({ refs, level }: { refs: Ref[]; level?: QwPoint['l'] }) {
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
function BookCard({ b }: { b: BookQuote }) {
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
            {pick(UI.page)}&nbsp;{b.p}
          </bdi>
          <ExternalLink aria-hidden="true" className="size-2.5 opacity-60" />
        </a>
      </figcaption>
    </figure>
  )
}

function Body({ p }: { p: QwPoint }) {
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

function Card({ p }: { p: QwPoint }) {
  const { pick } = useI18n()
  return (
    <div className="glass min-w-0 rounded-3xl p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-ink text-balance">{q(pick(p.title))}</h3>
      <Body p={p} />
    </div>
  )
}

function Timeline({ points }: { points: (QwPoint & { when: L4 })[] }) {
  const { pick } = useI18n()
  return (
    <ol className="relative space-y-12 border-s border-gold/20 ps-6 sm:ps-10">
      {points.map((p) => (
        <li key={p.id} className="relative">
          <span aria-hidden="true" className="absolute -start-[1.95rem] top-1.5 size-3 rounded-full bg-gold shadow-[0_0_12px_rgba(233,198,123,0.7)] sm:-start-[2.95rem]" />
          <p className="text-xs font-medium uppercase tracking-wider text-gold/80">{pick(p.when)}</p>
          <h3 className="mt-1 text-xl font-semibold text-ink text-balance">{q(pick(p.title))}</h3>
          <Body p={p} />
        </li>
      ))}
    </ol>
  )
}

export function QuranWritingView() {
  const { pick } = useI18n()
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <header className="reveal mx-auto mb-10 max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <BookOpenText aria-hidden="true" className="size-3.5" /> {pick(UI.kicker)}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{pick(UI.title)}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2 sm:text-lg">{pick(UI.lead)}</p>
      </header>

      <nav aria-label={pick(UI.jump)} className="flex flex-wrap justify-center gap-2">
        {JUMP.map((j) => (
          <a key={j.id} href={`#${j.id}`} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-ink">
            {pick(j.label)}
          </a>
        ))}
      </nav>

      <Section id="stages" icon={<PenLine aria-hidden="true" className="size-6" />} title={pick(UI.stages)} lead={pick(UI.stagesLead)}>
        <WritingStages />

        <h3 className="mt-12 text-xl font-semibold text-ink">{pick(UI.shapes)}</h3>
        <p className="mt-2 text-ink-2">{pick(UI.shapesLead)}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SHAPES.map((s) => (
            <li key={s.shape} lang="ar" dir="rtl" className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2">
              <span className="text-4xl leading-[1.7] text-ink" style={{ fontFamily: "'ar-qahiri', 'Reem Kufi Variable', serif" }}>
                {s.shape}
              </span>
              <span className="font-hadith text-xl leading-[1.9] text-gold-2">{s.letters}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-xl font-semibold text-ink">{pick(UI.signs)}</h3>
        <p className="mt-2 text-ink-2">{pick(UI.signsLead)}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNS.map((s) => (
            <li key={s.sign} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              {/* The sign sits well above or below its line: move it back to the middle of its box. */}
              <span lang="ar" aria-hidden="true" className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-gold/10 font-hadith text-4xl leading-none text-gold-2">
                <span className={s.below ? '-translate-y-[0.4em]' : 'translate-y-[0.3em]'}>{s.sign}</span>
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">{pick(s.name)}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-pretty text-ink-2">{pick(s.from)}</span>
              </span>
            </li>
          ))}
        </ul>
        <Chips refs={SIGNS_REFS} />

        <div className="glass mt-12 min-w-0 rounded-3xl p-5 sm:p-6">
          <h3 className="text-xl font-semibold text-ink text-balance">{pick(MAGHREB.title)}</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:max-w-md">
            {[
              { name: UI.east, font: "'ar-amiri', 'Amiri', serif", text: 'ف ق' },
              { name: UI.west, font: "'ar-amiri', 'Amiri', serif", text: 'ڢ ڧ' },
            ].map((s) => (
              <div key={s.text} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-3">{pick(s.name)}</p>
                <p lang="ar" dir="rtl" className="mt-1 text-4xl leading-[1.9] text-gold-2" style={{ fontFamily: s.font }}>
                  {s.text}
                </p>
              </div>
            ))}
          </div>
          <Body p={MAGHREB} />
        </div>
      </Section>

      <Section id="who" icon={<Type aria-hidden="true" className="size-6" />} title={pick(UI.who)} lead={pick(UI.whoLead)}>
        <Timeline points={WHO} />
      </Section>

      <Section id="kept" icon={<Landmark aria-hidden="true" className="size-6" />} title={pick(UI.kept)} lead={pick(UI.keptLead)}>
        <Timeline points={KEPT} />
      </Section>

      <Section id="chains" icon={<Users aria-hidden="true" className="size-6" />} title={pick(UI.chains)} lead={pick(UI.chainsLead)}>
        <div className="grid gap-5 md:grid-cols-2">
          {RECITATIONS.map((c) => (
            <div key={c.id} className="glass min-w-0 rounded-3xl p-5 sm:p-6">
              <h3 className="text-xl font-semibold text-ink">{pick(c.title)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty text-ink-2">{pick(c.lead)}</p>
              <ol className="mt-4 space-y-1">
                {c.links.map((l, i) => (
                  <li key={i} className="flex flex-col items-center text-center">
                    <div className={`w-full rounded-2xl border px-4 py-2.5 ${i === 0 ? 'border-gold/50 bg-gold/10' : 'border-white/10 bg-white/[0.03]'}`}>
                      <p className={`font-semibold text-balance ${i === 0 ? 'text-gold-2' : 'text-ink'}`}>{pick(l.name)}</p>
                      <p className="mt-0.5 text-xs text-pretty text-ink-3">{pick(l.note)}</p>
                    </div>
                    {i < c.links.length - 1 && <ArrowDown aria-hidden="true" className="my-1 size-4 text-gold/60" />}
                  </li>
                ))}
              </ol>
              <Chips refs={c.r} level="tradition" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="alike" icon={<Scale aria-hidden="true" className="size-6" />} title={pick(UI.alike)} lead={pick(UI.alikeLead)}>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {ALIKE.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </div>
        <h3 className="mt-10 text-xl font-semibold text-ink">{pick(UI.differs)}</h3>
        <div className="mt-4 space-y-3">
          {COMPARE.map((c, i) => (
            <div key={i} className="grid gap-3 rounded-3xl border border-white/10 p-4 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] sm:p-5">
              <p className="font-semibold text-gold">{pick(c.topic)}</p>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-3">{pick(UI.quran)}</p>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-2">{pick(c.quran)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-3">{pick(UI.hadith)}</p>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-2">{pick(c.hadith)}</p>
              </div>
            </div>
          ))}
        </div>
        <Chips refs={COMPARE_REFS} />
      </Section>

      <Section id="manuscripts" icon={<ScanSearch aria-hidden="true" className="size-6" />} title={pick(UI.manuscripts)} lead={pick(UI.manuscriptsLead)}>
        <div className="grid gap-4">
          {MANUSCRIPTS.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </div>
      </Section>

      <Section id="questions" icon={<HelpCircle aria-hidden="true" className="size-6" />} title={pick(UI.questions)}>
        <div className="grid gap-4">
          {QUESTIONS_QW.map((p) => (
            <Card key={p.id} p={p} />
          ))}
        </div>
      </Section>

      <aside className="mt-16 rounded-3xl border border-gold/25 bg-gold/[0.04] p-6 sm:p-8">
        <p className="leading-relaxed text-pretty text-ink-2">{pick(UI.close)}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          <li>
            <A href="/hadith" className="ref">{pick(UI.hadithPage)}</A>
          </li>
          <li>
            <A href="/scriptures?book=quran" className="ref">{pick(UI.reader)}</A>
          </li>
          <li>
            <A href="/fonts" className="ref">{pick(UI.fonts)}</A>
          </li>
        </ul>
      </aside>
    </div>
  )
}
