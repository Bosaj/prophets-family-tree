import { HADEETHENC } from './hadeethenc'
import { parseRef } from './sources'
import { hadeethEncLink } from '../lib/hadeethenc'
// @ts-expect-error plain JavaScript build script, no types
import { matn, parseReference, score, MIN_SCORE } from '../../scripts/hadeethenc-map.mjs'

describe('HadeethEnc.com links', () => {
  it('links the first hadith of al-Bukhari and Muslim 1907 to HadeethEnc, in the reader’s language', () => {
    expect(HADEETHENC['muslim:1907']).toBe(4560)
    expect(HADEETHENC['bukhari:1']).toBeGreaterThan(0)
    expect(hadeethEncLink('muslim:1907', 'fr')).toEqual({ href: 'https://hadeethenc.com/fr/browse/hadith/4560', lang: 'fr' })
    expect(hadeethEncLink('muslim:1907', 'ar')).toEqual({ href: 'https://hadeethenc.com/ar/browse/hadith/4560', lang: 'ar' })
  })

  it('falls back to English, and hides entries HadeethEnc has only in Arabic from other readers', () => {
    const links = { 'tirmidhi:1': 10 }
    expect(hadeethEncLink('tirmidhi:1', 'fr', links, { 10: ['fr'] })).toEqual({ href: 'https://hadeethenc.com/en/browse/hadith/10', lang: 'en' })
    expect(hadeethEncLink('tirmidhi:1', 'es', links, { 10: ['en', 'fr', 'es'] })).toBeNull()
    expect(hadeethEncLink('tirmidhi:1', 'ar', links, { 10: ['en', 'fr', 'es'] })).toEqual({ href: 'https://hadeethenc.com/ar/browse/hadith/10', lang: 'ar' })
    expect(hadeethEncLink('tirmidhi:2', 'en', links, {})).toBeNull()
  })

  it('only holds valid hadith references', () => {
    for (const [ref, id] of Object.entries(HADEETHENC)) {
      expect(parseRef(ref).kind).toBe('hadith')
      expect(Number.isInteger(id) && id > 0).toBe(true)
    }
  })

  it('reads the book and number out of a HadeethEnc reference, skipping commentaries and al-Sunan al-Kubra', () => {
    const ref = [
      'صحيح البخاري (9/ 22) (6953)، (1/ 6) (1).',
      'صحيح مسلم (3/ 1515) (1907).',
      'شرح النووي على مسلم (13/ 54).',
      'فتح الباري شرح صحيح البخاري (1/ 9) (12).',
      'سنن النسائي الكبرى (3/ 5) (4567).',
      'سنن الترمذي (٥/ ٣) (٢٦١٦)، وسنن ابن ماجه (2/ 1314) (3973).',
    ].join('\n')
    expect(parseReference(ref)).toEqual(['bukhari:6953', 'bukhari:1', 'muslim:1907', 'tirmidhi:2616', 'ibnmajah:3973'])
  })

  it('keeps a pair only when the cited hadith holds the HadeethEnc wording', () => {
    const entry = { hadeeth: 'عن عمر رضي الله عنه قال: قال رسول الله ﷺ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»', intro: 'عن عمر رضي الله عنه قال:' }
    const bukhari1 = 'حَدَّثَنَا الْحُمَيْدِيُّ ... سَمِعْتُ رَسُولَ اللَّهِ صلى الله عليه وسلم يَقُولُ " إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ '
    const other = 'حَدَّثَنَا قُتَيْبَةُ قَالَ مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ'
    expect(score(matn(entry), bukhari1)).toBeGreaterThanOrEqual(MIN_SCORE)
    expect(score(matn(entry), other)).toBeLessThan(MIN_SCORE)
  })
})
