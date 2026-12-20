import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { tx, useI18n } from '../i18n'
import { familyOf, MENU_FONTS, setArabicFont, useArabicFont, type FontChoice } from '../lib/arabicFont'
import { asChoice, registerMyFonts, useMyFonts } from '../lib/myFonts'
import { A } from './ui'

/**
 * Lets the reader choose the typeface of Arabic text: a short list, the reader's own files, and a link to the page
 * with all of them. It stays open after a choice, so the page can be compared.
 */
export function ArabicFontMenu() {
  const { lang } = useI18n()
  const chosen = useArabicFont()
  const mine = useMyFonts()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    void registerMyFonts()
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const title = tx(lang, 'Arabic font', 'Police de l’arabe', 'الخط العربي', 'Letra árabe')

  const own = tx(lang, 'Your own font', 'Votre police', 'خطك الخاص', 'Su propia letra')
  const fonts: { choice: FontChoice; label: string; hint: string }[] = [
    ...MENU_FONTS.map((f) => ({ choice: f, label: f.label[lang], hint: f.hint[lang] })),
    ...mine.filter((f) => f.info.arabic !== false).map((f) => ({ choice: asChoice(f), label: f.name, hint: own })),
  ]
  // a typeface chosen on the page /fonts
  if (!fonts.some((f) => f.choice.id === chosen.id)) fonts.push({ choice: chosen, label: chosen.name, hint: tx(lang, 'Your choice', 'Votre choix', 'اختيارك', 'Su elección') })

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={title}
        title={title}
        className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gold transition-all hover:border-gold/50 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/40"
      >
        <span lang="ar" aria-hidden="true" className="font-naskh text-lg leading-none">
          ع
        </span>
      </button>
      {open && (
        <div
          role="group"
          aria-label={title}
          className="fixed inset-x-3 top-[4.25rem] z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-gold/30 bg-night-surface/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-80"
        >
          <p className="px-3 pt-2 pb-1.5 text-xs font-semibold text-gold">{title}</p>
          {fonts.map(({ choice, label, hint }) => {
            const on = choice.id === chosen.id
            return (
              <button
                key={choice.id}
                type="button"
                aria-pressed={on}
                onClick={() => setArabicFont(choice)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-start transition-colors ${on ? 'bg-gold/15' : 'hover:bg-white/10'}`}
              >
                <span className="min-w-0 flex-1">
                  <span className={`block text-sm ${on ? 'font-semibold text-gold' : 'text-ink'}`}>{label}</span>
                  <span className="block text-xs text-ink-3">{hint}</span>
                </span>
                <span lang="ar" dir="rtl" aria-hidden="true" className="shrink-0 text-lg leading-loose text-ink" style={{ fontFamily: `"${familyOf(choice.id)}", "Reem Kufi Variable", serif` }}>
                  شجرة الأنبياء
                </span>
                <Check className={`size-4 shrink-0 text-gold ${on ? '' : 'invisible'}`} aria-hidden="true" />
              </button>
            )
          })}
          <div onClick={() => setOpen(false)} className="my-1 border-y border-white/10 py-1">
            <A href="/fonts" className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-gold hover:bg-white/10">
              {tx(lang, 'All the fonts, and your own', 'Toutes les polices, et les vôtres', 'جميع الخطوط، وخطوطك أنت', 'Todas las letras, y las suyas')}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 rtl:rotate-180" />
            </A>
          </div>
          <p className="px-3 pt-1.5 pb-2 text-xs leading-relaxed text-ink-3">
            {tx(
              lang,
              'Only Arabic text changes. The Qur’an follows with Naskh and Scheherazade, which have every sign of the Mushaf; with the others it keeps its own typeface.',
              'Seul le texte arabe change. Le Coran suit avec Naskh et Shéhérazade, qui ont tous les signes du Mushaf ; avec les autres, il garde sa propre police.',
              'يتغير النص العربي وحده. وتتبعه آيات القرآن مع خطي النسخ وشهرزاد لأن فيهما جميع علامات المصحف، وتبقى بخطها مع الخطوط الأخرى.',
              'Solo cambia el texto árabe. El Corán lo sigue con Nasj y Sherezade, que tienen todos los signos del Mushaf; con las demás conserva su propia letra.',
            )}
          </p>
        </div>
      )}
    </div>
  )
}
