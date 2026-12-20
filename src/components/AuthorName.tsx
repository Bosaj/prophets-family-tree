import { useEffect } from 'react'
import { useI18n } from '../i18n'
import { familyOf, isMine } from '../lib/arabicFont'
import { registerMyFonts } from '../lib/myFonts'
import { AUTHOR, useNameFont } from '../lib/nameFont'

/** The author's name in the footer: in Bouazzi Maghribi on Arabic pages, or in the typeface chosen on /fonts. */
export function AuthorName() {
  const { lang } = useI18n()
  const font = useNameFont()
  const mine = font && isMine(font.id)
  useEffect(() => {
    if (mine) void registerMyFonts()
  }, [mine])

  const link = { href: AUTHOR.url, target: '_blank', rel: 'noopener noreferrer' }
  // A typeface chosen for the name, or letters that draw it, show it in every language.
  if (font || lang === 'ar')
    return (
      <a
        {...link}
        lang="ar"
        aria-label={lang === 'ar' ? AUTHOR.ar : AUTHOR.latin}
        className="font-maghribi ms-0.5 inline-block align-middle text-xl leading-normal text-gold [font-synthesis:none] transition-colors hover:underline"
        style={font ? { fontFamily: `"${familyOf(font.id)}", 'Bouazzi Maghribi', 'Amiri', serif` } : undefined}
      >
        {font?.text || AUTHOR.ar}
      </a>
    )
  return (
    <a {...link} className="font-semibold text-gold transition-colors hover:underline">
      {AUTHOR.latin}
    </a>
  )
}
