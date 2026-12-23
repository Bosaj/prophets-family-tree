import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from './i18n'
import { MONTH_SEARCH } from './data/hijriMonths'
import { eventsOfMonth, YEAR_EVENTS } from './data/hijriYears'
import App from './App'
import { navigate } from './lib/router'
import { NATIONS } from './data/nations'
import { PEOPLES_TODAY } from './data/peoplesToday'
import { PROPHET_ORIGINS } from './data/prophetOrigins'
import { WORLD_TEXTS } from './data/worldCivs'
import { WORLD_CORE } from './data/worldCore'

const renderAt = async (path: string, lang: 'en' | 'fr' | 'ar' | 'es' = 'en') => {
  navigate(path, { replace: true })
  const view = render(
    <I18nProvider lang={lang}>
      <App />
    </I18nProvider>,
  )
  // Pages are lazy-loaded chunks: wait until every loading placeholder is gone.
  await waitFor(() => expect(document.querySelector('[data-loading]')).toBeNull(), { timeout: 10000 })
  return view
}

describe('App', () => {
  it('renders the home page with every chapter', async () => {
    await renderAt('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('شجرة الأنبياء')
    expect(screen.getAllByText('Muhammad ﷺ').length).toBeGreaterThan(0)
    expect(screen.getByText('From Adam to Muhammad ﷺ')).toBeInTheDocument()
  })

  it('renders a profile with sourced facts and the family', async () => {
    await renderAt('/p/musa')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('موسى')
    expect(screen.getByText('Signs and miracles')).toBeInTheDocument()
    expect(screen.getAllByText('Harun').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('button', { name: /Qur’an\s*⁦20:17–21⁩/ }).length).toBeGreaterThan(0)
  })

  it('switches the document to right-to-left in Arabic', async () => {
    await renderAt('/timeline', 'ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ترتيب الأنبياء')
  })

  it('keeps the verse sheet open after a reference is clicked', async () => {
    await renderAt('/p/salih')
    const [chip] = screen.getAllByRole('button', { name: /Qur’an\s*⁦7:73/ })
    await userEvent.click(chip!)
    const sheet = document.querySelector('dialog[aria-labelledby="verse-title"]') as HTMLDialogElement
    expect(sheet.open).toBe(true)
    // the network is disabled in tests, so the sheet shows its error state instead of hanging
    // (after the two alquran.cloud retries, about 2.2 s: issue #51)
    expect(await screen.findByText('The verses could not be loaded. Check your connection.', {}, { timeout: 5000 })).toBeInTheDocument()
  }, 15000)

  it('shows a not-found page for unknown people', async () => {
    await renderAt('/p/unknown')
    expect(screen.getByText('This page does not exist.')).toBeInTheDocument()
  })

  it('renders the physical stature visualizer page', async () => {
    await renderAt('/stature')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Stature of the Prophets/i)
    expect(screen.getAllByText(/Adam/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/60 cubits/i).length).toBeGreaterThan(0)
  })

  it('renders the stories of the Quran and As-Salihin page', async () => {
    await renderAt('/stories')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/The Righteous & Great Stories/i)
    expect(screen.getAllByText(/Maryam/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Ashab al-Kahf/i).length).toBeGreaterThan(0)
  })

  it('renders a spouse profile with full details', async () => {
    await renderAt('/p/sawdah')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('سودة بنت زمعة')
    expect(screen.getAllByText('Sawdah bint Zam‘ah').length).toBeGreaterThan(0)
  })

  it('renders the topography real map view', async () => {
    await renderAt('/map')
    expect(screen.getByText('Satellite')).toBeInTheDocument()
    expect(screen.getByText('Terrain')).toBeInTheDocument()
  })

  it('renders the peoples page, every people with its fate, place and sources', async () => {
    await renderAt('/peoples')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Peoples and nations')
    for (const n of NATIONS) expect(document.getElementById(n.id)).toHaveTextContent(n.place.t.en)
    expect(screen.getByText('And Sam, Ham and Yafith?')).toBeInTheDocument()
    // Ya’juj and Ma’juj have no place, so no link to the map
    expect(within(document.getElementById('yajuj')!).queryByText('On the map')).toBeNull()
    expect(within(document.getElementById('ad')!).getByText('On the map').closest('a')).toHaveAttribute('href', '/map?people=ad')
  })

  it('opens the map on one people, and a profile links to his people', async () => {
    const view = await renderAt('/map?people=thamud')
    expect(screen.getByRole('button', { name: /^Peoples ?\d/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Read their story').closest('a')).toHaveAttribute('href', '/peoples#thamud')
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByText('Read their story')).toBeNull()
    view.unmount()
    await renderAt('/p/salih')
    await waitFor(() => expect(document.querySelector('a[href="/peoples#thamud"]')).toHaveTextContent('Thamud'))
  })

  it('renders the peoples of today, each with its history and sources', async () => {
    await renderAt('/peoples/today')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Peoples of today and Islam')
    for (const p of PEOPLES_TODAY) {
      const card = document.getElementById(p.id)!
      expect(card).toHaveTextContent(p.before.t.en)
      expect(card).toHaveTextContent(p.arrival.t.en)
      expect(within(card).getByText('On the map').closest('a')).toHaveAttribute('href', `/map?spread=${p.id}`)
    }
    expect(screen.getByRole('link', { name: 'Peoples of today' })).toHaveAttribute('aria-current', 'page')
    expect(within(document.getElementById('rum_today')!).getByText(/Their page among/).closest('a')).toHaveAttribute('href', '/peoples#rum')
  })

  it('opens the page of peoples on the five groups readers ask for', async () => {
    await renderAt('/peoples/today')
    const doors = within(screen.getByRole('navigation', { name: 'Go straight to' })).getAllByRole('link')
    expect(doors.map((a) => a.getAttribute('href'))).toEqual(['#arabs', '#amazigh', '#jews', '#christians', '#ajam'])
    for (const a of doors) expect(document.querySelector(a.getAttribute('href')!)).not.toBeNull()
    expect(document.getElementById('christians')).toHaveTextContent('A faith shared by many peoples, not one people.')
    expect(document.getElementById('amazigh')).toHaveTextContent('Language and culture')
  })

  it('tells where each prophet came from, with his place on the tree and the map', async () => {
    await renderAt('/peoples/prophets')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Where the prophets came from')
    for (const o of PROPHET_ORIGINS) {
      const card = document.getElementById(o.id)!
      expect(card).toHaveTextContent(o.lineage.t.en)
      expect(card).toHaveTextContent(o.from.t.en)
      expect(within(card).getByText('On the tree').closest('a')).toHaveAttribute('href', `/tree?focus=${o.id}`)
      expect(within(card).getByText('On the map').closest('a')).toHaveAttribute('href', `/map?focus=${o.id}`)
    }
    expect(within(document.getElementById('salih')!).getByText('Thamud', { selector: 'a' })).toHaveAttribute('href', '/peoples#thamud')
    expect(screen.getByRole('link', { name: 'Origins of the prophets' })).toHaveAttribute('aria-current', 'page')
  })

  it('shows the origin of a prophet on his own page', async () => {
    await renderAt('/p/ismail')
    expect(await screen.findByRole('heading', { name: 'His origin' })).toBeInTheDocument()
    expect(screen.getByText('The origins of all the prophets').closest('a')).toHaveAttribute('href', '/peoples/prophets#ismail')
  })

  it('renders the civilisations of the world, each with its history and its place on the map', async () => {
    await renderAt('/peoples/world')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Civilisations of the world')
    for (const c of WORLD_CORE) {
      const card = document.getElementById(c.id)!
      const x = WORLD_TEXTS[c.id]!
      for (const k of ['origin', 'history', 'culture', 'met'] as const) expect(card).toHaveTextContent(x[k].t.en)
      if (x.fact) expect(card).toHaveTextContent(x.fact.t.en)
      expect(within(card).getByText('On the map').closest('a')).toHaveAttribute('href', `/map?world=${c.id}`)
    }
    expect(screen.getByRole('link', { name: 'Civilisations' })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the map on one civilisation, and goes back to its card', async () => {
    await renderAt('/map?world=vikings')
    expect(screen.getByRole('button', { name: /^Civilisations ?20/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: 'Vikings and Norse' })).toBeInTheDocument()
    expect(screen.getByText('Read more about them').closest('a')).toHaveAttribute('href', '/peoples/world#vikings')
  })

  it('opens the map on one people of today', async () => {
    await renderAt('/map?spread=hui')
    expect(screen.getByRole('button', { name: /Peoples of today/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('heading', { name: 'The Hui of China' })).toBeInTheDocument()
    expect(screen.getByText('Read more about them').closest('a')).toHaveAttribute('href', '/peoples/today#hui')
    // Opening and closing a card must not erase the classes Leaflet put on its element
    expect(document.querySelector('.leaflet-container')).not.toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByText('Read more about them')).toBeNull()
    expect(document.querySelector('.leaflet-container')).not.toBeNull()
  })

  it('leaving the map while Leaflet is still loading does not touch the removed map', async () => {
    const view = await renderAt('/map')
    view.unmount()
    // The tile and marker effects load Leaflet asynchronously; they must ignore a map that is gone.
    await new Promise((resolve) => setTimeout(resolve, 300))
    expect(document.querySelector('.leaflet-container')).toBeNull()
  })

  it('renders the supplications of each day by occasion, with their grades', async () => {
    await renderAt('/duas')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('What to say, moment by moment')
    expect(screen.getByText('If you forgot to say it')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Travel' })).toBeInTheDocument()
    expect(screen.getAllByText(/some graded its chain weak/).length).toBeGreaterThan(0)
    // 2.14.0: how to ask, when du‘a is answered, du‘as from the Qur’an and new themes
    expect(screen.getByRole('heading', { level: 2, name: /How to make du‘a/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /When du‘a is answered/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Du‘as from the Qur’an' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Comprehensive du‘as' })).toBeInTheDocument()
    expect(screen.getByText('Four things in one')).toBeInTheDocument()
  })

  it('explains how the Qur’an was written without dots or vowels, who added them, and how it was kept', async () => {
    const view = await renderAt('/quran')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('How the Qur’an was written and preserved')
    expect(screen.getByRole('heading', { level: 3, name: 'Abu al-Aswad al-Du’ali: the vowels' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Al-Khalil ibn Ahmad: the signs of today' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Like the hadith, and unlike it' })).toBeInTheDocument()
    expect(screen.getByText('Hafs ibn Sulayman')).toBeInTheDocument()
    expect(document.querySelectorAll('a[href^="https://shamela.ws/book/"]').length).toBeGreaterThan(10)
    expect(document.querySelector('a[href="https://sunnah.com/bukhari:4987"]')).not.toBeNull()
    view.unmount()
    await renderAt('/quran', 'ar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('كيف كُتب القرآن وكيف حُفظ')
  })

  it('explains how the hadith were preserved, with the chain of the first hadith of al-Bukhari', async () => {
    await renderAt('/hadith')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('How the hadith were preserved')
    expect(screen.getAllByText('Yahya ibn Sa‘id al-Ansari').length).toBeGreaterThan(1)
    expect(screen.getByRole('heading', { level: 2, name: /Why forging a hadith was hard/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /the sheet of Hammam/ })).toBeInTheDocument()
    // 2.15.0: one hadith followed from the Prophet ﷺ to today
    expect(screen.getByRole('heading', { level: 2, name: /From the Prophet ﷺ to your screen/ })).toBeInTheDocument()
    expect(screen.getByText('Hafs ibn Ghiyath')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /How many\? An honest count/ })).toBeInTheDocument()
    expect(document.querySelector('a[href="https://hadeethenc.com/en/browse/hadith/4560"]')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 3, name: 'The chain is still alive' })).toBeInTheDocument()
  })

  it('joins a HadeethEnc.com link to each cited hadith it explains, honest about the language (#57)', async () => {
    const view = await renderAt('/hadith')
    const he = document.querySelector<HTMLAnchorElement>('a.ref-he[href="https://hadeethenc.com/en/browse/hadith/4560"]')!
    expect(he).not.toBeNull()
    expect(he.getAttribute('aria-label')).toMatch(/^Sahih Muslim \u20661907\u2069: translation and explanation on HadeethEnc\.com$/)
    expect(he.previousElementSibling).toHaveAttribute('href', 'https://sunnah.com/muslim:1907')
    view.unmount()
    await renderAt('/hadith', 'fr')
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a.ref-he')) expect(['fr', 'en']).toContain(a.hreflang)
  })

  it('names HadeethEnc.com on the hadith link in every language, as IslamHouse asks (#55)', async () => {
    for (const lang of ['en', 'fr', 'es', 'ar'] as const) {
      const view = await renderAt('/hadith', lang)
      expect(document.querySelector(`a[href="https://hadeethenc.com/${lang}/browse/hadith/4560"]`)).toHaveTextContent('HadeethEnc.com')
      view.unmount()
    }
  })

  it('shows the Prophet’s supplications through his life on the page about Islam', async () => {
    await renderAt('/islam')
    expect(screen.getByText('اللَّهُمَّ الرَّفِيقَ الأَعْلَى')).toBeInTheDocument()
    expect(screen.getAllByText(/Weak chain/).length).toBeGreaterThan(0)
    expect(screen.getByText('Who was Muhammad ﷺ?')).toBeInTheDocument()
  })

  it('renders today’s prayer times and the day guide', async () => {
    await renderAt('/times')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The times of prayer and of the day')
    expect(screen.getByText('Next prayer')).toBeInTheDocument()
    expect(screen.getByText('The last third of the night')).toBeInTheDocument()
  })

  it('shows the prophets’ stories in Spanish', async () => {
    await renderAt('/p/musa', 'es')
    expect(screen.getAllByText(/Moisés/).length).toBeGreaterThan(0)
    expect(screen.getByText(/Allah abrió el mar para los creyentes/)).toBeInTheDocument()
  })

  it('tells the beginning of creation, the signs of the Hour and the end', async () => {
    await renderAt('/hour')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The beginning and the end')
    expect(screen.getByRole('heading', { name: 'The ten great signs' })).toBeInTheDocument()
    expect(document.querySelector('a[href="https://sunnah.com/bukhari:3192"]')).not.toBeNull()
  })

  it('shows the Hijri calendar with its months, Eids and the Cave', async () => {
    await renderAt('/hijri')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Hijri calendar')
    expect(screen.getByRole('heading', { name: 'The twelve months' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'The two Eids' })).toBeInTheDocument()
    const sacred = screen.getByRole('region', { name: 'The four sacred months' })
    expect(within(sacred).getByRole('heading', { name: 'Why they are called “sacred”' })).toBeInTheDocument()
    expect([...sacred.querySelectorAll('ol a')].map((a) => a.getAttribute('href'))).toEqual(['/hijri#month-11', '/hijri#month-12', '/hijri#month-1', '/hijri#month-7'])
    for (const { href } of MONTH_SEARCH.filter((m) => m.href.startsWith('/hijri#'))) expect(document.getElementById(href.split('#')[1]!), href).not.toBeNull()
    expect(document.querySelector('#month-7 a[href="https://shamela.ws/book/8473/1946"]')).not.toBeNull()
    expect(screen.getByRole('heading', { name: 'Three hundred years, and nine more' })).toBeInTheDocument()
  })

  it('lists the reward of good deeds and the events of each month', async () => {
    await renderAt('/hijri')
    const ramadan = within(document.getElementById('month-9')!)
    expect(ramadan.getByText('Past sins forgiven')).toBeInTheDocument()
    expect(ramadan.getByRole('link', { name: /Badr/, hidden: true })).toHaveAttribute('href', '/hijri/years#badr')
    // A month without a hadith of its own says so
    for (const n of [2, 3, 4, 5, 6]) expect(document.getElementById(`month-${n}`), `${n}`).toHaveTextContent('We know of no authentic hadith')
    for (const n of [1, 7, 8, 9, 10, 11, 12]) expect(document.getElementById(`month-${n}`), `${n}`).not.toHaveTextContent('We know of no authentic hadith')
  })

  it('explains fasting, the white days and what is known about the moon', async () => {
    await renderAt('/fasting')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Fasting')
    for (const { href } of MONTH_SEARCH.filter((m) => m.href.startsWith('/fasting#'))) expect(document.getElementById(href.split('#')[1]!), href).not.toBeNull()
    const white = within(screen.getByRole('region', { name: 'The white days' }))
    expect(white.getByText(/The next white days where you are/)).toBeInTheDocument()
    expect(white.getByRole('heading', { name: 'Why the middle of the month' })).toBeInTheDocument()
    // Studies link to the study itself
    expect(document.querySelector('#sleep a[href="https://doi.org/10.1126/sciadv.abe0465"]')).not.toBeNull()
  })

  it('presents the two other free apps, and points to them where they help', async () => {
    await renderAt('/apps')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Two free apps')
    const ibada = within(screen.getByRole('region', { name: /3ibada/ }))
    expect(ibada.getByRole('link', { name: 'Download for Windows' })).toHaveAttribute('href', 'https://github.com/Bosaj/3ibada/releases/latest/download/3ibada.exe')
    const tarawih = within(screen.getByRole('region', { name: /Tarawih Display/ }))
    expect(tarawih.getByRole('link', { name: 'Open the app' })).toHaveAttribute('href', 'https://tarawih-display.vercel.app/')
    expect(tarawih.getByText(/not yet in a real mosque/)).toBeInTheDocument()
    expect(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Free apps' })).toHaveAttribute('href', '/apps')
  })

  it('tells the Hijri years by period, and through one month', async () => {
    await renderAt('/hijri/years')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Hijri years')
    expect(document.querySelectorAll('ol article')).toHaveLength(YEAR_EVENTS.length)
    expect(document.getElementById('constantinople')).toHaveTextContent('Constantinople is taken')
    await userEvent.click(screen.getByRole('button', { name: 'Ramadan' }))
    expect([...document.querySelectorAll('ol article')].map((a) => a.id)).toEqual(eventsOfMonth(9).map((e) => e.id))
    await userEvent.click(screen.getByRole('button', { name: 'All months' }))
    expect(document.querySelectorAll('ol article')).toHaveLength(YEAR_EVENTS.length)
  })

  it('shows the Arabic fonts with their origin, and writes the footer name in the one chosen', async () => {
    await renderAt('/fonts')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Arabic fonts')
    const card = screen.getByRole('article', { name: 'Aref Ruqaa' })
    expect(card).toHaveTextContent('Ottoman')
    await userEvent.click(within(card).getByRole('button', { name: 'Use for the name' }))
    expect(within(document.querySelector('footer')!).getByRole('link', { name: 'Oussama EL HADJI' })).toHaveStyle({ fontFamily: '"ar-aref-ruqaa", "Bouazzi Maghribi", "Amiri", serif' })
    await userEvent.click(screen.getByRole('button', { name: 'Back to the site’s font' }))
    expect(localStorage.getItem('shajara:name-font')).toBeNull()
  })

  it('teaches the prayer step by step, with its sources', async () => {
    await renderAt('/salat')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The prayer')
    expect(screen.getByRole('heading', { name: 'The ablution (wudu), step by step' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'How to pray, step by step' })).toBeInTheDocument()
    expect(screen.getByText('The five prayers at a glance')).toBeInTheDocument()
    expect(document.querySelector('a[href="https://sunnah.com/bukhari:757"]')).not.toBeNull()
  })

  it('shows the prayer page in Arabic', async () => {
    await renderAt('/salat', 'ar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('الصلاة')
    expect(screen.getByRole('heading', { name: 'الوضوء خطوة خطوة' })).toBeInTheDocument()
  })

  it('shows the Hour page in Arabic', async () => {
    await renderAt('/hour', 'ar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('البداية والنهاية')
    expect(screen.getByRole('heading', { level: 2, name: 'أشراط الساعة الكبرى' })).toBeInTheDocument()
  })

  it('renders the introduction to Islam in Spanish', async () => {
    await renderAt('/islam', 'es')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('¿Qué es el islam?')
    expect(screen.getByText('Los cinco pilares')).toBeInTheDocument()
  })

  it('renders the creatures, flora and prophetic medicine page', async () => {
    await renderAt('/nature')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Animals, Flora & Prophetic Medicine/i)
    expect(screen.getAllByText(/Hoopoe/i).length).toBeGreaterThan(0)
    // Check that Upupa epops is explicitly explained so users understand the biological name
    expect(screen.getAllByText(/Upupa epops/i).length).toBeGreaterThan(0)
    const plantsBtn = screen.getByRole('button', { name: /Plants & Foods/i })
    await userEvent.click(plantsBtn)
    expect(screen.getAllByText(/Date Palm/i).length).toBeGreaterThan(0)
  })

  it('renders the sahaba, caliphs and continuous prophetic lineage page', async () => {
    await renderAt('/sahaba')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Tree of Sahaba, Caliphs/i)
    expect(screen.getAllByText(/Abu Bakr/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Umar ibn al-Khattab/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/King Mohammed VI/i).length).toBeGreaterThan(0)
  })

  it('renders the scientific miracles and research papers page', async () => {
    await renderAt('/science')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/The Qur’an, the Sunnah and Modern Science/i)
    expect(screen.getAllByText(/The Expanding Universe/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/publications, links checked/i).length).toBeGreaterThan(0)
    // linking verses to discoveries is presented as interpretation, not proof
    expect(screen.getByRole('note')).toHaveTextContent(/interpretation/i)
  })
})
