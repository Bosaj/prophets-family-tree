import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react'
import { Check, ExternalLink, PenTool, RotateCcw, Trash2, Type, Upload } from 'lucide-react'
import { useI18n } from '../i18n'
import type { L4 } from '../data/types'
import { ARABIC_TYPEFACES, FONT_STYLES, TRADITIONS, type ArabicTypeface, type FontStyleInfo, type FontTradition } from '../data/arabicFonts'
import { familyOf, KUFI, setArabicFont, useArabicFont, type FontChoice } from '../lib/arabicFont'
import { addMyFont, asChoice, registerMyFonts, removeMyFont, updateMyFont, useMyFonts, type FontError, type MyFont } from '../lib/myFonts'
import { AUTHOR, setNameFont, useNameFont, type NameFont } from '../lib/nameFont'
import { REPO } from '../lib/repo'
import { AuthorName } from './AuthorName'
import { A, ASSET } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const fill = (s: string, n: number) => s.replace('{n}', String(n))

const UI = {
  quranPage: t('How the Qur’an was written, before the dots and the vowels', 'Comment le Coran était écrit, avant les points et les voyelles', 'كيف كُتب القرآن قبل النقط والشكل', 'Cómo se escribía el Corán, antes de los puntos y las vocales'),
  kicker: t('Calligraphy and type', 'Calligraphie et typographie', 'الخط والطباعة', 'Caligrafía y tipografía'),
  title: t('Arabic fonts', 'Polices arabes', 'الخطوط العربية', 'Letras árabes'),
  lead: t(
    'Choose the font of all the Arabic on this site, learn where each style comes from, and add your own fonts. The text and its source never change, only the shape of the letters.',
    'Choisissez la police de tout l’arabe du site, apprenez d’où vient chaque style, et ajoutez vos propres polices. Le texte et sa source ne changent jamais, seulement la forme des lettres.',
    'اختر خط العربية في الموقع كله، وتعرّف إلى أصل كل أسلوب، وأضف خطوطك الخاصة. لا يتغير النص ولا مصدره، وإنما يتغير شكل الحروف وحده.',
    'Elija la letra de todo el árabe del sitio, aprenda de dónde viene cada estilo y añada sus propias letras. El texto y su fuente nunca cambian, solo la forma de las letras.',
  ),
  now: t('Your choice', 'Votre choix', 'اختيارك', 'Su elección'),
  arabic: t('Arabic text', 'Texte arabe', 'النص العربي', 'Texto árabe'),
  footer: t('The name at the foot of the page', 'Le nom en bas de page', 'الاسم في أسفل الصفحة', 'El nombre al pie de la página'),
  reset: t('Back to the site’s font', 'Revenir à la police du site', 'العودة إلى خط الموقع', 'Volver a la letra del sitio'),
  try: t('Try your own words', 'Essayez vos propres mots', 'جرّب كلماتك', 'Pruebe sus propias palabras'),
  tryHint: t('Type in Arabic: your name, for example. Every sample below shows it.', 'Écrivez en arabe : votre nom, par exemple. Chaque exemple ci-dessous le montre.', 'اكتب بالعربية، اسمك مثلًا، فيظهر في كل النماذج أدناه.', 'Escriba en árabe: su nombre, por ejemplo. Cada muestra de abajo lo enseña.'),
  mine: t('Your own fonts', 'Vos propres polices', 'خطوطك الخاصة', 'Sus propias letras'),
  mineLead: t(
    'Add a font file from your device, even one that draws your name. It stays in this browser: it is not sent anywhere, and nobody else sees it.',
    'Ajoutez un fichier de police de votre appareil, même une police qui dessine votre nom. Il reste dans ce navigateur : il n’est envoyé nulle part, et personne d’autre ne le voit.',
    'أضف ملف خط من جهازك، ولو كان خطًّا يرسم اسمك. يبقى الملف في هذا المتصفح، فلا يُرسل إلى أي مكان ولا يراه غيرك.',
    'Añada un archivo de letra de su dispositivo, incluso una que dibuje su nombre. Se queda en este navegador: no se envía a ningún sitio y nadie más lo ve.',
  ),
  add: t('Add a font file', 'Ajouter un fichier de police', 'إضافة ملف خط', 'Añadir un archivo de letra'),
  addHint: t('TTF, OTF, WOFF or WOFF2, up to 15 MB', 'TTF, OTF, WOFF ou WOFF2, jusqu’à 15 Mo', 'حتى 15 ميغابايت', 'TTF, OTF, WOFF o WOFF2, hasta 15 MB'),
  share: t('Propose an open font for everyone', 'Proposer une police libre pour tous', 'اقترح خطًّا حرًّا للجميع', 'Proponer una letra libre para todos'),
  useSite: t('Use for Arabic', 'Utiliser pour l’arabe', 'استعمله للعربية', 'Usar para el árabe'),
  usedSite: t('Used for Arabic', 'Utilisée pour l’arabe', 'مستعمل للعربية', 'En uso para el árabe'),
  useName: t('Use for the name', 'Utiliser pour le nom', 'استعمله للاسم', 'Usar para el nombre'),
  usedName: t('Used for the name', 'Utilisée pour le nom', 'مستعمل للاسم', 'En uso para el nombre'),
  by: t('Design', 'Dessin', 'تصميم', 'Diseño'),
  maker: t('Made by', 'Éditée par', 'إصدار', 'Editada por'),
  licence: t('Licence', 'Licence', 'الترخيص', 'Licencia'),
  tradition: t('Where it comes from', 'D’où elle vient', 'أصل الخط', 'De dónde viene'),
  page: t('Official page and .ttf file', 'Page officielle et fichier .ttf', 'الصفحة الرسمية وملف الخط', 'Página oficial y archivo .ttf'),
  titles: t('For titles', 'Pour les titres', 'للعناوين', 'Para títulos'),
  mushaf: t('The Qur’an too', 'Le Coran aussi', 'والقرآن أيضًا', 'También el Corán'),
  all: t('All', 'Toutes', 'الكل', 'Todas'),
  filter: t('Filter by tradition', 'Filtrer par tradition', 'التصفية بحسب الأصل', 'Filtrar por tradición'),
  read: t('Read more about this style', 'En savoir plus sur ce style', 'المزيد عن هذا الخط', 'Más sobre este estilo'),
  none: t(
    'No open font of this style was found. If you have one, add it above in “Your own fonts”.',
    'Aucune police libre de ce style n’a été trouvée. Si vous en avez une, ajoutez-la plus haut dans « Vos propres polices ».',
    'لم نعثر على خط حر من هذا الأسلوب. إن كان لديك واحد فأضفه أعلاه في «خطوطك الخاصة».',
    'No se encontró ninguna letra libre de este estilo. Si tiene una, añádala arriba en «Sus propias letras».',
  ),
  remove: t('Remove from this browser', 'Retirer de ce navigateur', 'إزالة من هذا المتصفح', 'Quitar de este navegador'),
  type: t('Letters to type for the name', 'Lettres à taper pour le nom', 'الحروف التي ترسم الاسم', 'Letras que dibujan el nombre'),
  typeHint: t(
    'Some fonts draw a whole name from one letter. Leave it empty to write the name normally.',
    'Certaines polices dessinent un nom entier avec une seule lettre. Laissez vide pour écrire le nom normalement.',
    'بعض الخطوط ترسم الاسم كاملًا بحرف واحد. اتركه فارغًا لكتابة الاسم كالمعتاد.',
    'Algunas letras dibujan un nombre entero con una sola tecla. Déjelo vacío para escribir el nombre normalmente.',
  ),
  noArabic: t(
    'This file does not have the whole Arabic alphabet: it can only draw the name, with the letters you type below.',
    'Ce fichier n’a pas tout l’alphabet arabe : il peut seulement dessiner le nom, avec les lettres tapées ci-dessous.',
    'لا تكتمل في هذا الملف حروف العربية، فهو لا يصلح إلا لرسم الاسم بالحروف التي تكتبها أدناه.',
    'Este archivo no tiene todo el alfabeto árabe: solo puede dibujar el nombre, con las letras que escriba abajo.',
  ),
  noVowels: t(
    'Without all the vowel signs: hadith and supplications stay in Amiri.',
    'Sans toutes les voyelles : hadiths et invocations restent en Amiri.',
    'تنقصه علامات التشكيل، فتبقى الأحاديث والأدعية بالخط الأميري.',
    'Sin todos los signos de vocal: los hadices y las súplicas siguen en Amiri.',
  ),
  why: t('Why these fonts', 'Pourquoi ces polices', 'لماذا هذه الخطوط', 'Por qué estas letras'),
  whyText: t(
    'Most Arabic fonts in the world are sold, or come with no licence at all, so a site may not give them out. These {n} have the SIL Open Font License, which lets everyone use and share them.',
    'La plupart des polices arabes du monde sont vendues, ou n’ont aucune licence : un site n’a pas le droit de les distribuer. Ces {n} ont la licence SIL Open Font, qui permet à chacun de les utiliser et de les partager.',
    'أكثر الخطوط العربية في العالم تُباع أو لا ترخيص لها أصلًا، فلا يحق لموقع أن يوزعها. أما هذه الخطوط، وعددها {n}، فلها رخصة الخطوط المفتوحة التي تتيح لكل أحد استعمالها ومشاركتها.',
    'La mayoría de las letras árabes del mundo se venden, o no tienen licencia alguna, así que un sitio no puede repartirlas. Estas {n} tienen la licencia SIL Open Font, que permite a todos usarlas y compartirlas.',
  ),
  licences: t('Licences and authors', 'Licences et auteurs', 'التراخيص والمؤلفون', 'Licencias y autores'),
}
const ERRORS: Record<FontError, L4> = {
  'too-big': t('This file is larger than 15 MB.', 'Ce fichier dépasse 15 Mo.', 'حجم هذا الملف يتجاوز 15 ميغابايت.', 'Este archivo supera los 15 MB.'),
  'not-a-font': t('This file is not a font the browser can read.', 'Ce fichier n’est pas une police lisible par le navigateur.', 'هذا الملف ليس خطًّا يستطيع المتصفح قراءته.', 'Este archivo no es una letra que el navegador pueda leer.'),
  collection: t('This file holds several fonts. Add them one by one.', 'Ce fichier contient plusieurs polices. Ajoutez-les une par une.', 'في هذا الملف عدة خطوط، فأضفها واحدًا واحدًا.', 'Este archivo contiene varias letras. Añádalas una por una.'),
  'no-storage': t('This browser refuses to keep the file: the font works until you close the page.', 'Ce navigateur refuse de garder le fichier : la police marche jusqu’à la fermeture de la page.', 'يرفض هذا المتصفح حفظ الملف، فيعمل الخط إلى أن تغلق الصفحة.', 'Este navegador no guarda el archivo: la letra funciona hasta que cierre la página.'),
}

const SAMPLE = 'شجرة الأنبياء وقصصهم'
const choiceOf = (f: ArabicTypeface): FontChoice => (f.id === 'reem' ? KUFI : { id: f.id, name: f.name, read: f.use === 'read', ...(f.style === 'nastaliq' && { tall: true }) })
/** The footer is already in Bouazzi Maghribi: choosing it there goes back to the site's own setting. */
const nameChoice = (id: string, text?: string): NameFont | null => (id === 'bouazzi-maghribi' ? null : { id, ...(text && { text }) })

/** Arabic words in one typeface. Its file is asked for only when the sample comes near the screen. */
function Sample({ id, text, tall }: { id: string; text: string; tall?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [near, setNear] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (near || !ref.current) return
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: '200px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [near])
  return (
    <p
      ref={ref}
      lang="ar"
      dir="rtl"
      data-font-sample={id}
      className="overflow-hidden py-2 text-2xl break-words text-ink [font-synthesis:none] sm:text-3xl"
      style={{ lineHeight: tall ? 2.3 : 1.9, fontFamily: near ? `"${familyOf(id)}", "Reem Kufi Variable", serif` : undefined }}
    >
      {text}
    </p>
  )
}

function Choose({ on, icon, label, labelOn, onClick, disabled }: { on: boolean; icon: ReactNode; label: L4; labelOn: L4; onClick: () => void; disabled?: boolean }) {
  const { pick } = useI18n()
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${on ? 'border-gold bg-gold/20 text-gold-2' : 'border-white/15 bg-white/5 text-ink-2 hover:border-gold/50 hover:text-ink'}`}
    >
      {on ? <Check aria-hidden="true" className="size-3.5" /> : icon} {pick(on ? labelOn : label)}
    </button>
  )
}

function Buttons({ choice, text, noArabic }: { choice: FontChoice; text?: string; noArabic?: boolean }) {
  const chosen = useArabicFont()
  const name = useNameFont()
  const wanted = nameChoice(choice.id, text)
  return (
    <div className="flex flex-wrap gap-2">
      <Choose on={chosen.id === choice.id} icon={<Type aria-hidden="true" className="size-3.5" />} label={UI.useSite} labelOn={UI.usedSite} disabled={noArabic} onClick={() => setArabicFont(choice)} />
      <Choose on={(name?.id ?? 'bouazzi-maghribi') === choice.id && name?.text === wanted?.text} icon={<PenTool aria-hidden="true" className="size-3.5" />} label={UI.useName} labelOn={UI.usedName} disabled={noArabic && !text} onClick={() => setNameFont(wanted)} />
    </div>
  )
}

const Badge = ({ children }: { children: ReactNode }) => <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-ink-2">{children}</span>

function FontCard({ f, sample }: { f: ArabicTypeface; sample: string }) {
  const { pick, lang } = useI18n()
  return (
    <article id={f.id} aria-labelledby={`${f.id}-name`} className="glass flex min-w-0 scroll-mt-32 flex-col gap-3 rounded-3xl p-5 lg:scroll-mt-24">
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 id={`${f.id}-name`} className="text-base font-semibold text-ink">
          {lang === 'ar' ? f.ar : f.name}
        </h3>
        <bdi lang={lang === 'ar' ? 'en' : 'ar'} className="text-sm text-ink-3">
          {lang === 'ar' ? f.name : f.ar}
        </bdi>
      </header>
      <Sample id={f.id} text={sample} tall={f.style === 'nastaliq'} />
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs text-gold-2">{pick(TRADITIONS[f.tradition])}</span>
        {f.use === 'title' && <Badge>{pick(UI.titles)}</Badge>}
        {(f.id === 'noto-naskh-arabic' || f.id === 'scheherazade-new') && <Badge>{pick(UI.mushaf)}</Badge>}
      </div>
      <p className="text-sm leading-relaxed text-ink-2">{pick(f.note)}</p>
      <p className="text-xs text-ink-3">
        {pick(UI.by)}: <bdi lang="en">{f.by}</bdi>
      </p>
      <div className="mt-auto flex flex-col items-start gap-3 pt-1">
        <Buttons choice={choiceOf(f)} />
        <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-sky-300 underline-offset-4 hover:underline">
          {pick(UI.page)} <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        </a>
      </div>
    </article>
  )
}

function MyFontCard({ f, sample }: { f: MyFont; sample: string }) {
  const { pick, lang } = useI18n()
  const chosen = useArabicFont()
  const name = useNameFont()
  const [text, setText] = useState(name?.id === f.id ? (name.text ?? '') : '')
  const noArabic = f.info.arabic === false
  const remove = () => {
    if (chosen.id === f.id) setArabicFont(KUFI)
    if (name?.id === f.id) setNameFont(null)
    void removeMyFont(f.id)
  }
  const fact = (label: L4, value?: string) =>
    value && (
      <p className="text-xs leading-relaxed break-words text-ink-3">
        {pick(label)}: <bdi lang="en">{value}</bdi>
      </p>
    )
  return (
    <article aria-labelledby={`${f.id}-name`} className="glass flex min-w-0 flex-col gap-3 rounded-3xl p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 id={`${f.id}-name`} className="min-w-0 text-base font-semibold break-words text-ink">
          <bdi>{f.name}</bdi>
        </h3>
        <bdi className="min-w-0 text-xs break-all text-ink-3">{f.file}</bdi>
      </header>
      <Sample id={f.id} text={text || (noArabic ? f.name : sample)} />
      <label className="flex flex-wrap items-center gap-2 text-xs text-ink-3">
        {pick(UI.tradition)}
        <select
          value={f.tradition}
          onChange={(e) => void updateMyFont(f.id, { tradition: e.target.value as FontTradition })}
          className="rounded-full border border-white/15 bg-night-surface px-3 py-1 text-xs text-ink"
        >
          {Object.entries(TRADITIONS).map(([k, v]) => (
            <option key={k} value={k}>
              {v[lang]}
            </option>
          ))}
        </select>
      </label>
      {fact(UI.by, f.info.designer)}
      {fact(UI.maker, f.info.maker)}
      {fact(UI.licence, f.info.licence ?? f.info.copyright)}
      {(noArabic || f.info.vowels === false) && <p className="text-xs leading-relaxed text-amber-200">{pick(noArabic ? UI.noArabic : UI.noVowels)}</p>}
      <label className="text-xs text-ink-3">
        {pick(UI.type)}
        <input
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 60))}
          placeholder={noArabic ? 'A' : AUTHOR.ar}
          dir="auto"
          className="mt-1.5 block w-full rounded-2xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-ink placeholder:text-ink-3/60"
        />
        <span className="mt-1.5 block leading-relaxed">{pick(UI.typeHint)}</span>
      </label>
      <div className="mt-auto flex flex-col items-start gap-3 pt-1">
        <Buttons choice={asChoice(f)} text={text.trim() || undefined} noArabic={noArabic} />
        <button type="button" onClick={remove} className="inline-flex items-center gap-1.5 text-xs text-rose-300 underline-offset-4 hover:underline">
          <Trash2 aria-hidden="true" className="size-3.5" /> {pick(UI.remove)}
        </button>
      </div>
    </article>
  )
}

function StyleSection({ s, fonts, sample }: { s: FontStyleInfo; fonts: ArabicTypeface[]; sample: string }) {
  const { pick } = useI18n()
  return (
    <section aria-labelledby={`style-${s.id}`} className="mt-14">
      <h2 id={`style-${s.id}`} className="scroll-mt-32 text-2xl font-semibold text-ink lg:scroll-mt-24">
        {pick(s.title)}
      </h2>
      <p className="mt-1.5 text-sm font-medium text-gold">{pick(s.origin)}</p>
      <p className="mt-3 max-w-3xl leading-relaxed text-pretty text-ink-2">{pick(s.text)}</p>
      {s.url && (
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs text-sky-300 underline-offset-4 hover:underline">
          {pick(UI.read)} <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        </a>
      )}
      {s.id === 'kufi' && (
        <p className="mt-2">
          <A href="/quran" className="text-sm text-gold underline-offset-4 hover:underline">
            {pick(UI.quranPage)}
          </A>
        </p>
      )}
      {fonts.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fonts.map((f) => (
            <FontCard key={f.id} f={f} sample={sample} />
          ))}
        </div>
      ) : (
        <p className="glass mt-5 rounded-2xl px-5 py-4 text-sm leading-relaxed text-ink-2">{pick(UI.none)}</p>
      )}
    </section>
  )
}

export function FontsView() {
  const { pick, lang } = useI18n()
  const chosen = useArabicFont()
  const name = useNameFont()
  const mine = useMyFonts()
  const [words, setWords] = useState('')
  const [tradition, setTradition] = useState<FontTradition | null>(null)
  const [error, setError] = useState<{ file: string; why: FontError } | null>(null)
  const sample = words.trim() || SAMPLE

  useEffect(() => void registerMyFonts(), [])

  const onFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = [...(e.target.files ?? [])]
    e.target.value = '' // the same file can be added again
    setError(null)
    for (const file of files) {
      const r = await addMyFont(file)
      if (typeof r === 'string') setError({ file: file.name, why: r })
    }
  }

  const known = ARABIC_TYPEFACES.find((f) => f.id === chosen.id)
  const reset = 'mt-3 inline-flex items-center gap-1.5 text-xs text-gold underline-offset-4 hover:underline'
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:px-6">
      <header className="mx-auto max-w-3xl text-center">
        <p className="kicker">{pick(UI.kicker)}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          <span className="gold-text">{pick(UI.title)}</span>
        </h1>
        <p className="mt-5 leading-relaxed text-pretty text-ink-2 sm:text-lg">{pick(UI.lead)}</p>
      </header>

      <section aria-labelledby="now" className="glass mt-10 rounded-3xl p-5 sm:p-8">
        <h2 id="now" className="text-xl font-semibold text-ink">
          {pick(UI.now)}
        </h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <div className="min-w-0">
            <h3 className="text-xs font-semibold text-gold">{pick(UI.arabic)}</h3>
            <p className="mt-2 text-lg text-ink">
              <bdi>{known && lang === 'ar' ? known.ar : chosen.name}</bdi>
            </p>
            {chosen.id !== 'reem' && (
              <button type="button" onClick={() => setArabicFont(KUFI)} className={reset}>
                <RotateCcw aria-hidden="true" className="size-3.5" /> {pick(UI.reset)}
              </button>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-semibold text-gold">{pick(UI.footer)}</h3>
            <p className="mt-2 text-lg">
              <AuthorName />
            </p>
            {name && (
              <button type="button" onClick={() => setNameFont(null)} className={reset}>
                <RotateCcw aria-hidden="true" className="size-3.5" /> {pick(UI.reset)}
              </button>
            )}
          </div>
        </div>
        <label className="mt-6 block text-xs font-semibold text-gold">
          {pick(UI.try)}
          <input
            value={words}
            onChange={(e) => setWords(e.target.value.slice(0, 80))}
            placeholder={SAMPLE}
            dir="rtl"
            lang="ar"
            className="mt-2 block w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-lg font-normal text-ink placeholder:text-ink-3/60"
          />
          <span className="mt-2 block font-normal text-ink-3">{pick(UI.tryHint)}</span>
        </label>
      </section>

      <section aria-labelledby="mine" className="mt-14">
        <h2 id="mine" className="scroll-mt-32 text-2xl font-semibold text-ink lg:scroll-mt-24">
          {pick(UI.mine)}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-pretty text-ink-2">{pick(UI.mineLead)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <label className="btn btn-gold cursor-pointer focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-gold">
            <Upload aria-hidden="true" className="size-4" /> {pick(UI.add)}
            <input type="file" multiple accept=".ttf,.otf,.woff,.woff2" onChange={(e) => void onFiles(e)} className="sr-only" />
          </label>
          <span className="text-sm text-ink-3">{pick(UI.addHint)}</span>
        </div>
        {error && (
          <p role="alert" className="mt-4 text-sm text-rose-300">
            <bdi>{error.file}</bdi>: {pick(ERRORS[error.why])}
          </p>
        )}
        {mine.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mine.map((f) => (
              <MyFontCard key={f.id} f={f} sample={sample} />
            ))}
          </div>
        )}
        <a href={`${REPO}/issues/new?title=Font:%20`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm text-sky-300 underline-offset-4 hover:underline">
          {pick(UI.share)} <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
        </a>
      </section>

      <div role="group" aria-label={pick(UI.filter)} className="mt-14 flex flex-wrap gap-2">
        {([null, ...Object.keys(TRADITIONS)] as (FontTradition | null)[]).map((k) => {
          const n = k ? ARABIC_TYPEFACES.filter((f) => f.tradition === k).length : ARABIC_TYPEFACES.length
          return (
            <button
              key={k ?? 'all'}
              type="button"
              aria-pressed={k === tradition}
              onClick={() => setTradition(k)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${k === tradition ? 'border-gold bg-gold/20 text-gold-2' : 'border-white/15 text-ink-2 hover:border-gold/50 hover:text-ink'}`}
            >
              {pick(k ? TRADITIONS[k] : UI.all)} <span className="text-xs text-ink-3">{n}</span>
            </button>
          )
        })}
      </div>

      {FONT_STYLES.map((s) => {
        const fonts = ARABIC_TYPEFACES.filter((f) => f.style === s.id && (!tradition || f.tradition === tradition))
        return tradition && !fonts.length ? null : <StyleSection key={s.id} s={s} fonts={fonts} sample={sample} />
      })}

      <section aria-labelledby="why" className="glass mt-14 rounded-3xl p-5 sm:p-8">
        <h2 id="why" className="text-xl font-semibold text-ink">
          {pick(UI.why)}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-pretty text-ink-2">{fill(pick(UI.whyText), ARABIC_TYPEFACES.length)}</p>
        <a href={`${ASSET}fonts/ar/LICENSES.txt`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-sky-300 underline-offset-4 hover:underline">
          {pick(UI.licences)} <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
        </a>
      </section>
    </div>
  )
}
