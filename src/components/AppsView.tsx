import { useEffect, useState } from 'react'
import { ArrowDownToLine, Check, ExternalLink, Info, Sparkles, SquareArrowOutUpRight, Send } from 'lucide-react'
import { APPS, type FreeApp, type Shot } from '../data/apps'
import { APPS_INDEX, appById } from '../data/appsIndex'
import type { L4 } from '../data/types'
import { useI18n } from '../i18n'
import { GithubMark } from './GithubMark'
import { ASSET, q } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  kicker: t('From the same author', 'Du même auteur', 'للمؤلف نفسه', 'Del mismo autor'),
  title: t('Two free apps', 'Deux applications gratuites', 'تطبيقان مجانيان', 'Dos aplicaciones gratuitas'),
  lead: t(
    'One shows the prayer times on your computer. The other shows the congregation the verse that the imam recites. Both are free, without ads and without an account.',
    'L’une affiche les horaires de prière sur ton ordinateur. L’autre montre aux fidèles le verset que récite l’imam. Les deux sont gratuites, sans publicité et sans compte.',
    'الأول يعرض مواقيت الصلاة على حاسوبك، والثاني يعرض للمصلين الآية التي يتلوها الإمام. وكلاهما مجاني، بلا إعلانات ولا حساب.',
    'Una muestra los horarios de oración en tu ordenador. La otra muestra a los fieles la aleya que recita el imam. Las dos son gratuitas, sin publicidad y sin cuenta.',
  ),
  jump: t('On this page', 'Sur cette page', 'في هذه الصفحة', 'En esta página'),
  does: t('What it does', 'Fonctions', 'ماذا يقدّم', 'Qué hace'),
  start: t('How to start', 'Pour commencer', 'كيف تبدأ', 'Cómo empezar'),
  know: t('Good to know', 'Bon à savoir', 'يحسن أن تعلم', 'Conviene saber'),
  source: t('Source code', 'Code source', 'الشيفرة المصدرية', 'Código fuente'),
  english: t('picture in English', 'image en anglais', 'الصورة بالإنجليزية', 'imagen en inglés'),
  full: t('Open the picture in full size', 'Ouvrir l’image en grand', 'فتح الصورة بحجمها الكامل', 'Abrir la imagen a tamaño completo'),
  send: t('On a phone? Send the link to your computer', 'Sur un téléphone ? Envoie le lien à ton ordinateur', 'تتصفح من هاتفك؟ أرسل الرابط إلى حاسوبك', '¿Estás en el teléfono? Envía el enlace a tu ordenador'),
  copied: t('Link copied', 'Lien copié', 'نُسخ الرابط', 'Enlace copiado'),
}

/** A real picture of the app. It opens in full size, because the text inside is small on a phone. */
function Picture({ shot, eager, className = '' }: { shot: Shot; eager?: boolean; className?: string }) {
  const { pick, lang } = useI18n()
  const src = `${ASSET}img/apps/${shot.file}.webp`
  const foreign = lang !== 'en' && shot.file.endsWith('-en')
  const own = pick(shot.caption)
  const caption = foreign ? `${own.replace(/\.$/, '')} (${pick(UI.english)})` : own
  return (
    <figure className={`min-w-0 ${className}`}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${caption}. ${pick(UI.full)}`} className="block overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)] transition-colors hover:border-gold/50 sm:rounded-2xl">
        <img src={src} alt="" width={shot.w} height={shot.h} loading={eager ? 'eager' : 'lazy'} decoding="async" className="h-auto w-full" />
      </a>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-pretty text-ink-3">{q(caption)}</figcaption>
    </figure>
  )
}

/** Sends the address of the app from a phone to the computer that will run it. */
function SendLink({ url, name }: { url: string; name: string }) {
  const { pick } = useI18n()
  const [copied, setCopied] = useState(false)
  const send = async () => {
    try {
      if (navigator.share) await navigator.share({ title: name, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }
    } catch {
      /* cancelled */
    }
  }
  return (
    <button type="button" onClick={send} className="mt-4 inline-flex min-h-11 items-center gap-2 text-start text-sm font-medium text-gold hover:text-gold-2 lg:hidden">
      {copied ? <Check aria-hidden="true" className="size-4 shrink-0" /> : <Send aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />}
      <span aria-live="polite">{pick(copied ? UI.copied : UI.send)}</span>
    </button>
  )
}

function App({ app, first }: { app: FreeApp; first: boolean }) {
  const { pick, lang } = useI18n()
  const entry = appById(app.id)
  const name = pick(entry.name)
  const download = app.get.url.endsWith('.exe')
  const gallery = app.gallery[lang]
  return (
    <section id={app.id} aria-labelledby={`${app.id}-name`} className="relative mt-12 scroll-mt-32 sm:mt-16 lg:scroll-mt-24">
      <div className="glass-strong relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_0%,rgb(233_198_123/0.14),transparent_70%)]" />
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <img src={`${ASSET}img/apps/${app.id}.svg`} alt="" width={64} height={64} className="size-14 shrink-0 rounded-2xl sm:size-16" />
              <h2 id={`${app.id}-name`} className="flex min-w-0 flex-wrap items-baseline gap-x-4 text-3xl font-bold text-ink sm:text-4xl">
                <span className={lang === 'ar' ? 'gold-text' : undefined}>{q(name)}</span>
                {lang !== 'ar' && (
                  <span lang="ar" className="ar-name gold-text text-2xl font-bold sm:text-3xl">
                    {entry.name.ar}
                  </span>
                )}
              </h2>
            </div>
            <p className="mt-5 text-lg leading-relaxed font-medium text-pretty text-gold-2">{q(pick(entry.tagline))}</p>
            <p className="mt-3 leading-relaxed text-pretty text-ink-2">{q(pick(app.intro))}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {app.chips.map((c) => (
                <li key={c.en} className="chip text-ink-2">
                  {q(pick(c))}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={app.get.url} className="btn btn-gold" {...(!download && { target: '_blank', rel: 'noopener noreferrer' })}>
                {download ? <ArrowDownToLine aria-hidden="true" className="size-4" /> : <SquareArrowOutUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />} {pick(app.get.label)}
              </a>
              {app.more.map((m) => (
                <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {pick(m.label)} <ExternalLink aria-hidden="true" className="size-3.5 opacity-60" />
                </a>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-3">{q(pick(app.get.note))}</p>
            {download && <SendLink url={app.more[0]!.url} name={name} />}
          </div>

          {app.id === 'ibada' ? (
            <div className="min-w-0">
              <Picture shot={app.main[lang]} eager={first} />
              {/* The strip as it looks on the Windows taskbar */}
              <div aria-hidden="true" className="mx-auto mt-5 flex w-fit max-w-full items-center rounded-full border border-white/15 bg-black px-4 py-1.5 shadow-[0_0_40px_-10px_rgb(233_198_123/0.5)]">
                <img src={`${ASSET}img/apps/ibada-pill.webp`} alt="" width={353} height={47} loading="lazy" className="h-auto w-full max-w-[353px]" />
              </div>
            </div>
          ) : (
            <Picture shot={app.main[lang]} eager={first} />
          )}
        </div>

        <h3 className="mt-12 text-xl font-semibold text-ink">{pick(UI.does)}</h3>
        <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${app.points.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}>
          {app.points.map((p) => (
            <li key={p.id} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h4 className="font-semibold text-balance text-ink">{q(pick(p.title))}</h4>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-2">{q(pick(p.text))}</p>
            </li>
          ))}
        </ul>

        <div className={`mt-10 grid items-start gap-6 ${gallery.length > 1 ? 'sm:grid-cols-[3fr_3fr_2fr]' : 'mx-auto max-w-4xl'}`}>
          {gallery.map((s) => (
            <Picture key={s.file} shot={s} />
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-gold/25 bg-gold/[0.04] p-5 sm:p-6">
            <h3 className="font-semibold text-ink">{pick(UI.start)}</h3>
            <ol className="mt-4 grid gap-4">
              {app.steps.map((s, i) => (
                <li key={s.en} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                  <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-semibold text-gold-2 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0">{q(pick(s))}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-semibold text-ink">
              <Info aria-hidden="true" className="size-4 shrink-0 text-gold" /> {pick(UI.know)}
            </h3>
            <ul className="mt-4 grid list-disc gap-3 ps-5 text-sm leading-relaxed text-ink-2 marker:text-gold/60">
              {app.know.map((k) => (
                <li key={k.en}>{q(pick(k))}</li>
              ))}
            </ul>
            <a href={app.source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-8 items-center gap-2 text-sm text-ink-3 hover:text-gold">
              <GithubMark className="size-4" /> {pick(UI.source)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AppsView() {
  const { pick } = useI18n()
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="reveal mx-auto max-w-2xl text-center">
        <p className="kicker inline-flex items-center justify-center gap-2">
          <Sparkles aria-hidden="true" className="size-3.5" /> {pick(UI.kicker)}
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="gold-text">{pick(UI.title)}</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-ink-2">{q(pick(UI.lead))}</p>
        <nav aria-label={pick(UI.jump)} className="mt-6 flex flex-wrap justify-center gap-2">
          {APPS_INDEX.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-ink-2 transition-colors hover:border-gold/40 hover:text-gold-2">
              <img src={`${ASSET}img/apps/${a.id}.svg`} alt="" width={20} height={20} className="size-5 rounded" /> {q(pick(a.name))}
            </a>
          ))}
        </nav>
      </header>
      {APPS.map((a, i) => (
        <App key={a.id} app={a} first={i === 0} />
      ))}
    </div>
  )
}
