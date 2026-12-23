import { useEffect, useMemo, useRef, useState } from 'react'
import { AppWindow, CornerDownLeft, Moon, Search as SearchIcon, Users } from 'lucide-react'
import { useI18n } from '../i18n'
import { peopleCore } from '../data/peopleCore'
import { APPS_INDEX } from '../data/appsIndex'
import { MONTH_SEARCH } from '../data/hijriMonths'
import { PEOPLE_INDEX, type PeopleEntry } from '../data/peoplesIndex'
import { SIGN_SEARCH_HINTS } from '../data/signSearchHints'
import type { L4, PersonSummary } from '../data/types'
import { hrefOf, navigate } from '../lib/router'

/** Remove Arabic diacritics and Latin accents so "ibrahim", "Ibrâhîm" and "إبْرَاهِيم" all match. */
export function fold(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ًͯ-ٰٟۖ-ۭ‘’'`ʿʾ-]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
}

function haystack(p: PersonSummary): string {
  const parts = [p.name.en, p.name.fr, p.name.ar, p.alt?.en, p.alt?.fr, p.sentTo?.t.en, p.sentTo?.t.fr, p.sentTo?.t.ar, p.title?.t.en, p.title?.t.fr, p.title?.t.ar, SIGN_SEARCH_HINTS[p.id]]
  for (const s of p.signs ?? []) parts.push(s.t.en, s.t.fr, s.t.ar)
  return fold(parts.filter(Boolean).join(' | '))
}

const INDEX = peopleCore.map((p) => ({ p, h: haystack(p), n: fold(`${p.name.en} ${p.name.fr} ${p.name.ar} ${p.alt?.en ?? ''} ${p.alt?.fr ?? ''}`) }))

export function search(q: string): PersonSummary[] {
  const f = fold(q.trim())
  if (!f) return [...peopleCore].filter((p) => p.kind === 'prophet').sort((a, b) => a.order - b.order)
  return INDEX.filter((x) => x.h.includes(f))
    .sort((a, b) => Number(b.n.includes(f)) - Number(a.n.includes(f)) || a.p.order - b.p.order)
    .map((x) => x.p)
}

const PEOPLES = PEOPLE_INDEX.map((p) => ({ p, h: fold(`${p.name.en} | ${p.name.fr} | ${p.name.ar} | ${p.name.es} | ${p.hints ?? ''}`) }))

/** Peoples and groups: Arabs, Amazigh, Jews, Christians, ‘Ajam, ‘Ad, Thamud… */
export function searchPeoples(q: string): PeopleEntry[] {
  // «البربر» and «بربر» are the same name: the article does not count
  const f = fold(q.trim()).replace(/^ال(?=.{2})/, '')
  return f.length < 2 ? [] : PEOPLES.filter((x) => x.h.includes(f)).map((x) => x.p)
}

const MONTHS = MONTH_SEARCH.map((m) => ({ m, h: fold(`${m.name.en} | ${m.name.fr} | ${m.name.ar} | ${m.name.es} | ${m.hints}`) }))

/** The Hijri months, their names and the four sacred ones. */
export function searchMonths(q: string) {
  const f = fold(q.trim()).replace(/^ال(?=.{2})/, '')
  return f.length < 2 ? [] : MONTHS.filter((x) => x.h.includes(f)).map((x) => x.m)
}

const APPS = APPS_INDEX.map((a) => ({ a, h: fold(`${a.name.en} | ${a.name.fr} | ${a.name.ar} | ${a.name.es} | ${a.hints}`) }))

/** The other free works of the author. */
export function searchApps(q: string) {
  const f = fold(q.trim()).replace(/^ال(?=.{2})/, '')
  return f.length < 3 ? [] : APPS.filter((x) => x.h.includes(f)).map((x) => x.a)
}

const WORLD: L4 = { en: 'Civilisations of the world', fr: 'Civilisations du monde', ar: 'حضارات العالم', es: 'Civilizaciones del mundo' }

const FASTING: L4 = { en: 'Fasting', fr: 'Le jeûne', ar: 'الصيام', es: 'El ayuno' }

const CALENDAR: L4 = { en: 'The Hijri calendar', fr: 'Le calendrier hégirien', ar: 'التقويم الهجري', es: 'El calendario hégira' }

/** One line of the list. */
type Hit = { key: string; href: string; ar: string; title: L4 | PersonSummary['name']; sub?: string; icon?: typeof Users }

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, pick } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo((): Hit[] => {
    const persons = search(q).slice(0, 12).map((p): Hit => ({ key: p.id, href: hrefOf({ name: 'person', id: p.id }), ar: p.name.ar, title: p.name, sub: p.sentTo && pick(p.sentTo.t) }))
    const peoples = searchPeoples(q).slice(0, 6).map((p): Hit => ({ key: p.href, href: p.href, ar: p.name.ar, title: p.name, sub: p.href.startsWith('/peoples/world') ? pick(WORLD) : t(p.href.startsWith('/peoples/today') ? 'peoplesTodayTitle' : 'peoplesTitle'), icon: Users }))
    const months = searchMonths(q).slice(0, 6).map((m): Hit => ({ key: m.href, href: m.href, ar: m.name.ar, title: m.name, sub: pick(m.href.startsWith('/fasting') ? FASTING : CALENDAR), icon: Moon }))
    const apps = searchApps(q).map((a): Hit => ({ key: a.href, href: a.href, ar: a.name.ar, title: a.name, sub: t('navApps'), icon: AppWindow }))
    // A name typed in full comes first, whether it is a prophet or a people.
    const exact = (h: Hit) => [h.title.en, h.title.fr, h.ar, h.title.es ?? ''].some((n) => fold(n).split(/[^\p{L}\p{N}]+/u).includes(fold(q.trim())))
    return [...persons, ...peoples, ...months, ...apps].sort((a, b) => Number(exact(b)) - Number(exact(a)))
  }, [q, pick, t])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      setQ('')
      setActive(0)
      requestAnimationFrame(() => input.current?.focus())
    }
    if (!open && d.open) d.close()
  }, [open])

  const go = (p?: Hit) => {
    if (!p) return
    onClose()
    navigate(p.href)
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-label={t('search')}
      className="mx-auto mt-[12vh] w-[min(92vw,640px)] max-w-none overflow-hidden rounded-3xl border-0 bg-transparent p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="glass-strong rounded-3xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-5">
          <SearchIcon className="size-5 text-gold" aria-hidden="true" />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              } else if (e.key === 'Enter') go(results[active])
            }}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchPlaceholder')}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-ink-3"
          />
        </div>
        <ul id="search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="p-6 text-center text-ink-3">{t('noResults')}</li>}
          {results.map((p, i) => (
            <li
              key={p.key}
              id={`sr-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(p)}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3 ${i === active ? 'bg-white/10' : ''}`}
            >
              {p.icon ? (
                <span className="flex w-24 shrink-0 justify-start text-gold">
                  <p.icon className="size-5" aria-hidden="true" />
                </span>
              ) : (
                <span className="ar-name gold-text w-24 shrink-0 text-2xl font-bold">{p.ar}</span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-ink">{pick(p.title)}</span>
                {p.sub && <span className="block truncate text-xs text-ink-3">{p.sub}</span>}
              </span>
              {i === active && <CornerDownLeft className="size-4 text-ink-3 rtl:-scale-x-100" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
