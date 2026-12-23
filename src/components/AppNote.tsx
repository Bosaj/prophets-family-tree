import { ArrowRight } from 'lucide-react'
import { appById, type AppEntry } from '../data/appsIndex'
import { useI18n } from '../i18n'
import { A, ASSET, q } from './ui'

/** One line on a page where another free work of the author helps the reader. */
export function AppNote({ id, className = '' }: { id: AppEntry['id']; className?: string }) {
  const { pick } = useI18n()
  const app = appById(id)
  return (
    <aside className={className}>
      <A href={app.href} className="glass group flex items-center gap-4 rounded-3xl p-4 transition-colors hover:border-gold/40 sm:p-5">
        <img src={`${ASSET}img/apps/${id}.svg`} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-xl" />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink">{q(pick(app.name))}</span>
          <span className="mt-0.5 block text-sm leading-relaxed text-pretty text-ink-2">{q(pick(app.tagline))}</span>
        </span>
        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
      </A>
    </aside>
  )
}
