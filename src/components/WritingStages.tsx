// A verse of the Mushaf shown in the four stages of its writing: bare letters, coloured dots for the vowels,
// dots on the letters, and the signs of today. The verse is loaded from the Mushaf; the first three lines are
// redrawn from it (src/lib/quranScript.ts) and said to be an illustration.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import type { L4, Ref } from '../data/types'
import { arabicDigits, loadPassage, type Passage } from '../lib/quran'
import { oldScript, type VowelDot } from '../lib/quranScript'
import { STAGES, STAGE_VERSES } from '../data/quranWriting'
import { q, RefChip } from './ui'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

const UI = {
  choose: t('Choose a verse', 'Choisir un verset', 'اختر آية', 'Elige una aleya'),
  loading: t('Loading the verse from the Mushaf…', 'Chargement du verset depuis le Mushaf…', 'جارٍ تحميل الآية من المصحف…', 'Cargando la aleya desde el Mushaf…'),
  offline: t('The verse could not be loaded. Check your connection and try again.', 'Le verset n’a pas pu être chargé. Vérifiez votre connexion et réessayez.', 'تعذّر تحميل الآية. تحقق من اتصالك ثم أعد المحاولة.', 'No se pudo cargar la aleya. Comprueba la conexión e inténtalo de nuevo.'),
  note: t(
    'Lines 1 to 3 are an illustration, not a copy of a manuscript: this page takes the verse of the Mushaf, removes or redraws its marks and shows it in a modern Kufic typeface. The hamza and the small letters are left out. Line 4 is the text of the Mushaf.',
    'Les lignes 1 à 3 sont une illustration, pas la copie d’un manuscrit : cette page prend le verset du Mushaf, retire ou redessine ses signes et le montre dans un caractère coufique moderne. La hamza et les petites lettres sont omises. La ligne 4 est le texte du Mushaf.',
    'الأسطر من 1 إلى 3 رسم توضيحي وليست صورة مخطوط: تأخذ الصفحة الآية من المصحف فتحذف علاماتها أو تعيد رسمها، وتعرضها بخط كوفي حديث، من غير الهمزة والحروف الصغيرة. أما السطر 4 فهو نص المصحف.',
    'Las líneas 1 a 3 son una ilustración, no la copia de un manuscrito: esta página toma la aleya del Mushaf, quita o redibuja sus signos y la muestra en una letra cúfica moderna. Se omiten la hamza y las letras pequeñas. La línea 4 es el texto del Mushaf.',
  ),
}

interface Spot {
  x: number
  y: number
}

const JOINER = '\u200d'
const NO_JOIN = /[اأإآٱدذرزوؤةهى]$/

/** The old letters, with the coloured dots drawn at the height of each letter as the browser shapes it. */
function OldLine({ text, vowels, label }: { text: string; vowels?: VowelDot[]; label: string }) {
  const line = useRef<HTMLParagraphElement>(null)
  const [spots, setSpots] = useState<Spot[]>([])
  const [size, setSize] = useState(0)

  useLayoutEffect(() => {
    const el = line.current
    const node = el?.firstChild
    if (!el || !node || !vowels) return
    let live = true
    const place = () => {
      const ctx = document.createElement('canvas').getContext('2d')
      if (!live || !ctx || typeof document.createRange !== 'function') return
      const style = getComputedStyle(el)
      const em = parseFloat(style.fontSize)
      ctx.font = `${em}px ${style.fontFamily}`
      const box = el.getBoundingClientRect()
      const gap = em * 0.17
      const out: Spot[] = []
      const range = document.createRange()
      for (const v of vowels) {
        range.setStart(node, v.at)
        range.setEnd(node, v.at + 1)
        const r = range.getClientRects?.()[0]
        if (!r) continue
        const before = text[v.at - 1]
        const after = text[v.at + 1]
        const c = text[v.at]!
        const shape = `${before && before !== ' ' && !NO_JOIN.test(before) ? JOINER : ''}${c}${after && after !== ' ' && !NO_JOIN.test(c) ? JOINER : ''}`
        const m = ctx.measureText(shape)
        const base = r.top + (r.height * m.fontBoundingBoxAscent) / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)
        const middle = r.left + r.width / 2
        // "In front" of a letter is its left side: Arabic runs from right to left.
        const x = v.place === 'front' ? r.left - gap * 0.2 : middle
        const y = v.place === 'above' ? base - m.actualBoundingBoxAscent - gap : v.place === 'below' ? base + Math.max(0, m.actualBoundingBoxDescent) + gap : base - em * 0.2
        const step = v.two ? gap * 0.62 : 0
        // Two dots sit side by side above or below, and one over the other in front of the letter.
        if (v.place === 'front') out.push({ x, y: y - step }, ...(v.two ? [{ x, y: y + step }] : []))
        else out.push({ x: x - step, y }, ...(v.two ? [{ x: x + step, y }] : []))
      }
      setSize(em * 0.15)
      setSpots(out.map((s) => ({ x: s.x - box.left, y: s.y - box.top })))
    }
    place()
    void document.fonts?.load(`40px 'ar-qahiri'`, text).then(place, () => undefined)
    const watch = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(place)
    watch?.observe(el)
    return () => {
      live = false
      watch?.disconnect()
    }
  }, [text, vowels])

  return (
    <div role="img" aria-label={label} className="relative">
      <p ref={line} lang="ar" dir="rtl" aria-hidden="true" data-old-script className="text-center text-[clamp(1.9rem,1.2rem+3.2vw,3.4rem)] leading-[2] text-ink" style={{ fontFamily: "'ar-qahiri', 'Reem Kufi Variable', serif" }}>
        {text}
      </p>
      {vowels && spots.map((s, i) => <span key={i} aria-hidden="true" data-vowel-dot className="absolute rounded-full bg-[#ff5a4e]" style={{ width: size, height: size, left: s.x - size / 2, top: s.y - size / 2 }} />)}
    </div>
  )
}

export function WritingStages() {
  const { pick, lang } = useI18n()
  const [ref, setRef] = useState<Ref>(STAGE_VERSES[0]!.r)
  const [loaded, setLoaded] = useState<{ ref: Ref; passage: Passage } | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    setFailed(false)
    loadPassage(ref, lang).then(
      (passage) => live && setLoaded({ ref, passage }),
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [ref, lang])

  const ayah = failed ? undefined : loaded?.passage.ayahs[0]
  // The verse before stays in place, dimmed, until the one just chosen arrives.
  const waiting = !!loaded && loaded.ref !== ref
  const arabic = ayah?.arabic
  const old = useMemo(() => (arabic ? oldScript(arabic) : undefined), [arabic])

  return (
    <div>
      <div role="group" aria-label={pick(UI.choose)} className="flex flex-wrap gap-2">
        {STAGE_VERSES.map((v) => (
          <button
            key={v.r}
            type="button"
            aria-pressed={ref === v.r}
            onClick={() => setRef(v.r)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${ref === v.r ? 'border-gold/60 bg-gold/15 text-gold-2' : 'border-white/10 text-ink-2 hover:border-gold/40 hover:text-ink'}`}
          >
            {pick(v.name)}
          </button>
        ))}
      </div>

      <ol aria-busy={waiting} className={`mt-5 grid gap-4 transition-opacity ${waiting && !failed ? 'opacity-40' : ''}`}>
        {STAGES.map((s, i) => (
          <li key={s.id} className={`grid min-w-0 gap-4 rounded-3xl border p-5 sm:p-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center ${i === 3 ? 'border-gold/40 bg-gold/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}>
            <div className="min-w-0">
              <p className="flex items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold/15 text-sm text-gold tabular-nums">{i + 1}</span>
                <span className="text-xs font-medium uppercase tracking-wider text-gold/80">{pick(s.when)}</span>
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink text-balance">{pick(s.title)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty text-ink-2">{q(pick(s.text))}</p>
            </div>
            <div className="min-w-0">
              {ayah && old ? (
                i < 3 ? (
                  <OldLine text={i === 2 ? old.dotted : old.bare} vowels={i === 0 ? undefined : old.vowels} label={pick(s.alt)} />
                ) : (
                  <p lang="ar" dir="rtl" className="quran-text text-center! text-gold-2">
                    {ayah.arabic} <span className="text-gold-3">﴿{arabicDigits(ayah.ayah)}﴾</span>
                  </p>
                )
              ) : (
                <p className="text-center text-sm text-ink-3">{pick(failed ? UI.offline : UI.loading)}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <RefChip r={ref} />
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-pretty text-ink-3">{pick(UI.note)}</p>
    </div>
  )
}
