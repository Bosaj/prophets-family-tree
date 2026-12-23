import { useSyncExternalStore } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'tree'; focus?: string }
  | { name: 'map'; focus?: string; people?: string; spread?: string; world?: string }
  | { name: 'peoples' }
  | { name: 'peoplesToday' }
  | { name: 'prophetOrigins' }
  | { name: 'world' }
  | { name: 'fonts' }
  | { name: 'timeline' }
  | { name: 'stature' }
  | { name: 'stories' }
  | { name: 'nature' }
  | { name: 'duas' }
  | { name: 'times' }
  | { name: 'islam' }
  | { name: 'hour' }
  | { name: 'hadith' }
  | { name: 'quran' }
  | { name: 'hijri' }
  | { name: 'hijriYears'; month?: number }
  | { name: 'fasting' }
  | { name: 'apps' }
  | { name: 'salat' }
  | { name: 'sahaba'; focus?: string }
  | { name: 'science'; focus?: string }
  | { name: 'sources' }
  | { name: 'scriptures'; book?: string }
  | { name: 'person'; id: string }
  | { name: 'notfound' }

export function withBase(path: string): string {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : '/').replace(/\/+$/, '')
  if (!base) return path
  if (path === '/') return `${base}/`
  if (path.startsWith(base)) return path
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export function stripBase(path: string): string {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL ? import.meta.env.BASE_URL : '/').replace(/\/+$/, '')
  if (!base) return path
  if (path === base || path === `${base}/`) return '/'
  if (path.startsWith(`${base}/`)) return path.slice(base.length)
  if (path.startsWith(base)) return path.slice(base.length) || '/'
  return path
}

export function parsePath(path: string, search = ''): Route {
  const p = stripBase(path.replace(/\/+$/, '') || '/')
  if (p === '/') return { name: 'home' }
  if (p === '/tree') {
    const focus = new URLSearchParams(search).get('focus') ?? undefined
    return focus ? { name: 'tree', focus } : { name: 'tree' }
  }
  if (p === '/map') {
    const params = new URLSearchParams(search)
    const focus = params.get('focus')
    const people = params.get('people')
    const spread = params.get('spread')
    const world = params.get('world')
    return { name: 'map', ...(focus && { focus }), ...(people && { people }), ...(spread && { spread }), ...(world && { world }) }
  }
  if (p === '/peoples') return { name: 'peoples' }
  if (p === '/peoples/today') return { name: 'peoplesToday' }
  if (p === '/peoples/prophets') return { name: 'prophetOrigins' }
  if (p === '/peoples/world') return { name: 'world' }
  if (p === '/fonts') return { name: 'fonts' }
  if (p === '/timeline') return { name: 'timeline' }
  if (p === '/stature') return { name: 'stature' }
  if (p === '/stories') return { name: 'stories' }
  if (p === '/nature') return { name: 'nature' }
  if (p === '/duas') return { name: 'duas' }
  if (p === '/times') return { name: 'times' }
  if (p === '/islam') return { name: 'islam' }
  if (p === '/hour') return { name: 'hour' }
  if (p === '/hadith') return { name: 'hadith' }
  if (p === '/quran') return { name: 'quran' }
  if (p === '/hijri') return { name: 'hijri' }
  if (p === '/fasting') return { name: 'fasting' }
  if (p === '/apps') return { name: 'apps' }
  if (p === '/hijri/years') {
    const month = Number(new URLSearchParams(search).get('month'))
    return Number.isInteger(month) && month >= 1 && month <= 12 ? { name: 'hijriYears', month } : { name: 'hijriYears' }
  }
  if (p === '/salat') return { name: 'salat' }
  if (p === '/sahaba') {
    const focus = new URLSearchParams(search).get('focus') ?? undefined
    return focus ? { name: 'sahaba', focus } : { name: 'sahaba' }
  }
  if (p === '/science') {
    const focus = new URLSearchParams(search).get('focus') ?? undefined
    return focus ? { name: 'science', focus } : { name: 'science' }
  }
  if (p === '/sources') return { name: 'sources' }
  if (p === '/scriptures') {
    const book = new URLSearchParams(search).get('book') ?? undefined
    return book ? { name: 'scriptures', book } : { name: 'scriptures' }
  }
  const m = /^\/p\/([a-z0-9_]+)$/.exec(p)
  if (m) return { name: 'person', id: m[1]! }
  return { name: 'notfound' }
}

export const hrefOf = (r: Route): string => {
  let sub = '/'
  switch (r.name) {
    case 'home':
      sub = '/'
      break
    case 'tree':
      sub = r.focus ? `/tree?focus=${r.focus}` : '/tree'
      break
    case 'map':
      sub = r.focus ? `/map?focus=${r.focus}` : r.people ? `/map?people=${r.people}` : r.spread ? `/map?spread=${r.spread}` : r.world ? `/map?world=${r.world}` : '/map'
      break
    case 'peoples':
      sub = '/peoples'
      break
    case 'peoplesToday':
      sub = '/peoples/today'
      break
    case 'prophetOrigins':
      sub = '/peoples/prophets'
      break
    case 'world':
      sub = '/peoples/world'
      break
    case 'fonts':
      sub = '/fonts'
      break
    case 'timeline':
      sub = '/timeline'
      break
    case 'stature':
      sub = '/stature'
      break
    case 'stories':
      sub = '/stories'
      break
    case 'nature':
      sub = '/nature'
      break
    case 'duas':
      sub = '/duas'
      break
    case 'times':
      sub = '/times'
      break
    case 'islam':
      sub = '/islam'
      break
    case 'hour':
      sub = '/hour'
      break
    case 'quran':
      sub = '/quran'
      break
    case 'hadith':
      sub = '/hadith'
      break
    case 'apps':
      sub = '/apps'
      break
    case 'fasting':
      sub = '/fasting'
      break
    case 'hijriYears':
      sub = r.month ? `/hijri/years?month=${r.month}` : '/hijri/years'
      break
    case 'hijri':
      sub = '/hijri'
      break
    case 'salat':
      sub = '/salat'
      break
    case 'sahaba':
      sub = r.focus ? `/sahaba?focus=${r.focus}` : '/sahaba'
      break
    case 'science':
      sub = r.focus ? `/science?focus=${r.focus}` : '/science'
      break
    case 'sources':
      sub = '/sources'
      break
    case 'scriptures':
      sub = r.book ? `/scriptures?book=${r.book}` : '/scriptures'
      break
    case 'person':
      sub = `/p/${r.id}`
      break
    default:
      sub = '/'
  }
  return withBase(sub)
}

const listeners = new Set<() => void>()
let current = typeof location !== 'undefined' ? location.pathname + location.search : '/'

function emit() {
  current = location.pathname + location.search
  listeners.forEach((l) => l())
}
if (typeof window !== 'undefined') window.addEventListener('popstate', emit)

export function navigate(href: string, opts: { replace?: boolean } = {}) {
  const full = withBase(href)
  if (full === location.pathname + location.search) return
  if (opts.replace) history.replaceState(null, '', full)
  else history.pushState(null, '', full)
  emit()
  if (!opts.replace) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  // A link to a card of the page already open: that page does not mount again, so go to the card here.
  const id = href.split('#')[1]
  if (id) document.getElementById(id)?.scrollIntoView?.()
}

export function useRoute(): Route {
  const url = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
    () => '/',
  )
  const q = url.indexOf('?')
  return parsePath(q < 0 ? url : url.slice(0, q), q < 0 ? '' : url.slice(q))
}
