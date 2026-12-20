import { useSyncExternalStore } from 'react'

/**
 * The typeface of the author's name in the footer. The site uses Bouazzi Maghribi; a reader can try another one on
 * their own device, from the page /fonts.
 */
export interface NameFont {
  id: string
  /** Some fonts draw a whole name from a few letters: this is what to type instead of the name. */
  text?: string
}

export const AUTHOR = { ar: 'أسامة الحاجي', latin: 'Oussama EL HADJI', url: 'https://www.linkedin.com/in/oussama-elhadji/' }

const STORE = 'shajara:name-font'

function saved(): NameFont | null {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) ?? 'null') as NameFont | null
    return v && /^[a-z0-9-]{2,40}$/.test(v.id) ? { id: v.id, ...(v.text && { text: String(v.text).slice(0, 60) }) } : null
  } catch {
    return null
  }
}

let state = saved()
const listeners = new Set<() => void>()

export function setNameFont(next: NameFont | null) {
  state = next
  try {
    if (next) localStorage.setItem(STORE, JSON.stringify(next))
    else localStorage.removeItem(STORE)
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  listeners.forEach((f) => f())
}

export const useNameFont = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f)
      return () => listeners.delete(f)
    },
    () => state,
    () => state,
  )
