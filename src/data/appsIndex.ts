import type { L4 } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

/** The little that the home page, the search box and the notes on other pages need; the rest is in `apps.ts`. */
export interface AppEntry {
  id: 'ibada' | 'tarawih'
  href: string
  name: L4
  tagline: L4
  /** Other names and spellings readers may type. */
  hints: string
}

/** Other free works by the author of Shajara. */
export const APPS_INDEX: readonly AppEntry[] = [
  {
    id: 'ibada',
    href: '/apps#ibada',
    name: t('3ibada', '3ibada', 'عبادة', '3ibada'),
    tagline: t(
      'The next prayer, always in sight on your computer.',
      'La prochaine prière, toujours sous les yeux sur ton ordinateur.',
      'الصلاة القادمة أمام عينيك دائمًا على حاسوبك.',
      'La próxima oración, siempre a la vista en tu ordenador.',
    ),
    hints: 'ibada عباده windows pc taskbar barre des taches horaires priere prayer times adhan habous telecharger download descargar تحميل برنامج تطبيق app apps application',
  },
  {
    id: 'tarawih',
    href: '/apps#tarawih',
    name: t('Tarawih Display', 'Écran des Tarawih', 'شاشة التراويح', 'Pantalla de Tarawih'),
    tagline: t(
      'The verse the imam recites, on the mosque’s screen.',
      'Le verset que récite l’imam, sur l’écran de la mosquée.',
      'الآية التي يتلوها الإمام، على شاشة المسجد.',
      'La aleya que recita el imam, en la pantalla de la mezquita.',
    ),
    hints: 'taraweeh trawih tarawih تراويح mosque mosquee mezquita ecran screen projector warsh hafs ورش حفص imam تطبيق app apps application',
  },
]

export const appById = (id: AppEntry['id']) => APPS_INDEX.find((a) => a.id === id)!
