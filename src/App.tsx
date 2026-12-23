import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { GithubMark } from './components/GithubMark'
import { tx, useI18n } from './i18n'
import { useRoute } from './lib/router'
import { Starfield } from './components/Starfield'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { REPO } from './lib/repo'
import { NotFound } from './components/NotFound'
import { SearchDialog } from './components/Search'
import { VerseSheet } from './components/VerseSheet'
import { A, VerseContext } from './components/ui'
import { PlaceProvider } from './lib/place'
import { UpdatePrompt } from './components/UpdatePrompt'
import { Logo } from './components/Logo'
import { AuthorName } from './components/AuthorName'
import './data/es/apply'

// Each page is its own chunk, so the home page only downloads what it shows.
const Tree = lazy(() => import('./components/Tree').then((m) => ({ default: m.Tree })))
const TopographyMap = lazy(() => import('./components/TopographyMap').then((m) => ({ default: m.TopographyMap })))
const Timeline = lazy(() => import('./components/Timeline').then((m) => ({ default: m.Timeline })))
const StatureView = lazy(() => import('./components/StatureView').then((m) => ({ default: m.StatureView })))
const SalihinView = lazy(() => import('./components/SalihinView').then((m) => ({ default: m.SalihinView })))
const DuasView = lazy(() => import('./components/DuasView').then((m) => ({ default: m.DuasView })))
const AwqatView = lazy(() => import('./components/AwqatView').then((m) => ({ default: m.AwqatView })))
const IslamView = lazy(() => import('./components/IslamView').then((m) => ({ default: m.IslamView })))
const PeoplesView = lazy(() => import('./components/PeoplesView').then((m) => ({ default: m.PeoplesView })))
const PeoplesTodayView = lazy(() => import('./components/PeoplesTodayView').then((m) => ({ default: m.PeoplesTodayView })))
const AppsView = lazy(() => import('./components/AppsView').then((m) => ({ default: m.AppsView })))
const FastingView = lazy(() => import('./components/FastingView').then((m) => ({ default: m.FastingView })))
const HijriYearsView = lazy(() => import('./components/HijriYearsView').then((m) => ({ default: m.HijriYearsView })))
const WorldView = lazy(() => import('./components/WorldView').then((m) => ({ default: m.WorldView })))
const ProphetOriginsView = lazy(() => import('./components/ProphetOriginsView').then((m) => ({ default: m.ProphetOriginsView })))
const FontsView = lazy(() => import('./components/FontsView').then((m) => ({ default: m.FontsView })))
const HourView = lazy(() => import('./components/HourView').then((m) => ({ default: m.HourView })))
const QuranWritingView = lazy(() => import('./components/QuranWritingView').then((m) => ({ default: m.QuranWritingView })))
const HadithView = lazy(() => import('./components/HadithView').then((m) => ({ default: m.HadithView })))
const HijriView = lazy(() => import('./components/HijriView').then((m) => ({ default: m.HijriView })))
const SalatView = lazy(() => import('./components/SalatView').then((m) => ({ default: m.SalatView })))
const NatureView = lazy(() => import('./components/NatureView').then((m) => ({ default: m.NatureView })))
const SahabaTree = lazy(() => import('./components/SahabaTree').then((m) => ({ default: m.SahabaTree })))
const ScienceView = lazy(() => import('./components/ScienceView').then((m) => ({ default: m.ScienceView })))
const Person = lazy(() => import('./components/Person').then((m) => ({ default: m.Person })))
const ScripturesView = lazy(() => import('./components/ScripturesView').then((m) => ({ default: m.ScripturesView })))
const Sources = lazy(() => import('./components/Sources').then((m) => ({ default: m.Sources })))

/** Fades out the static splash from index.html once the first page has painted. */
function PageReady() {
  useEffect(() => {
    const shell = document.getElementById('shell')
    if (!shell) return
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        shell.style.opacity = '0'
        setTimeout(() => shell.remove(), 400)
      }),
    )
  }, [])
  return null
}

function PageLoading() {
  return <div data-loading role="status" aria-live="polite" className="grid min-h-[100svh] place-items-center text-ink-3"><span className="size-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" /></div>
}

export default function App() {
  const route = useRoute()
  const { t, lang } = useI18n()
  const [verse, setVerse] = useState<string | null>(null)
  const [searching, setSearching] = useState(false)
  const openVerse = useCallback((r: string) => setVerse(r), [])

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearching(true)
      } else if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        setSearching(true)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  // Close any sheet when the page changes (route objects are rebuilt each render, so compare by value).
  const routeKey = JSON.stringify(route)
  useEffect(() => {
    setVerse(null)
    setSearching(false)
  }, [routeKey])

  const page = (() => {
    switch (route.name) {
      case 'home':
        return <Home />
      case 'tree':
        return (
          <div className="fixed inset-x-0 top-[6.5rem] bottom-0 lg:top-16">
            <Tree key={route.focus ?? 'all'} focus={route.focus} />
          </div>
        )
      case 'map':
        return (
          <div className="fixed inset-x-0 top-[6.5rem] bottom-0 lg:top-16">
            <TopographyMap key={route.focus ?? route.people ?? (route.spread ? `spread-${route.spread}` : route.world ? `world-${route.world}` : 'all')} focus={route.focus} people={route.people} spread={route.spread} world={route.world} />
          </div>
        )
      case 'timeline':
        return <Timeline />
      case 'stature':
        return <StatureView />
      case 'stories':
        return <SalihinView />
      case 'nature':
        return <NatureView />
      case 'duas':
        return <DuasView />
      case 'times':
        return <AwqatView />
      case 'islam':
        return <IslamView />
      case 'peoples':
        return <PeoplesView />
      case 'peoplesToday':
        return <PeoplesTodayView />
      case 'prophetOrigins':
        return <ProphetOriginsView />
      case 'world':
        return <WorldView />
      case 'fonts':
        return <FontsView />
      case 'hour':
        return <HourView />
      case 'quran':
        return <QuranWritingView />
      case 'hadith':
        return <HadithView />
      case 'apps':
        return <AppsView />
      case 'fasting':
        return <FastingView />
      case 'hijriYears':
        return <HijriYearsView key={route.month ?? 'all'} month={route.month} />
      case 'hijri':
        return <HijriView />
      case 'salat':
        return <SalatView />
      case 'sahaba':
        return <SahabaTree key={route.focus ?? 'all'} focus={route.focus} />
      case 'science':
        return <ScienceView />
      case 'scriptures':
        return <ScripturesView initialBookId={route.book} />
      case 'sources':
        return <Sources />
      case 'person':
        return <Person key={route.id} id={route.id} />
      default:
        return <NotFound />
    }
  })()

  return (
    <PlaceProvider>
    <VerseContext.Provider value={openVerse}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-night">
        {t('skip')}
      </a>
      <Starfield density={route.name === 'tree' || route.name === 'map' ? 0.7 : 1} />
      <Header route={route} onSearch={() => setSearching(true)} />
      {/* The footer waits with the page, so nothing below the page jumps when a lazy chunk arrives. */}
      <Suspense fallback={<PageLoading />}>
      <main id="main" className={route.name !== 'home' && route.name !== 'tree' && route.name !== 'map' ? 'pt-28 lg:pt-20' : undefined}>
        {page}
        <PageReady />
      </main>
      {route.name !== 'tree' && route.name !== 'map' && (
        <footer className="border-t border-white/5">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center text-sm text-ink-3 sm:flex-row sm:justify-between sm:text-start">
            <div className="flex items-center gap-3">
              <Logo className="size-7" />
              <span>
                {tx(lang, 'An open-source work by', 'Un projet open-source par', 'مشروع مفتوح المصدر من', 'Un proyecto de código abierto de')} <AuthorName />.
              </span>
            </div>
            <p className="max-w-md text-xs">{t('disclaimer')}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <A href="/apps" className="hover:text-gold">
                {t('navApps')}
              </A>
              <a href={REPO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                <GithubMark className="size-4" /> GitHub
              </a>
            </div>
          </div>
        </footer>
      )}
      </Suspense>
      <VerseSheet refId={verse} onClose={() => setVerse(null)} />
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
      <UpdatePrompt />
    </VerseContext.Provider>
    </PlaceProvider>
  )
}
