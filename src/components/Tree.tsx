import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowRight,
  Baby,
  Calendar,
  Clock,
  Compass,
  Heart,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Users,
  X,
  Layers,
  Flame,
  BookOpen,
  GitBranch,
  Info,
  Download,
  Printer,
} from 'lucide-react'
import { useI18n, tx } from '../i18n'
import '../data/es/preAdam.es'
import '../data/es/scriptures.es'
import type { Key } from '../i18n/strings'
import { buildLayout, lineage, type TreeNode, type LayoutFilterOptions, type TreeEdge } from '../lib/layout'
import { relationLabel } from '../lib/relations'
import { arabicStack, useArabicFont } from '../lib/arabicFont'
import { labelScale, nodeBoxes, placeLabels, textWidth, type LabelRequest } from '../lib/labelLayout'
import { EdgeLabel } from './EdgeLabel'
import { treeParent } from '../data/links'
import { coreById as byId } from '../data/peopleCore'
import { loadPersonDetails } from '../data/people/loader'
import type { Person } from '../data/types'
import { buildTreePosterSvg, downloadSvgPoster, printPosterAsPdf } from '../lib/posterExport'
import type { Kind, Lang } from '../data/types'
import { hrefOf, navigate } from '../lib/router'
import { A, FactText, LEVEL_STROKE, LevelChip, q, RefChip, Refs, SubName } from './ui'
import { formatDate, formatBirthDeath } from '../lib/dates'
import { PRE_ADAM_ENTITIES, type PreAdamEntity } from '../data/preAdam'
import { SCRIPTURES_BY_PROPHET } from '../data/scriptures'
import { ScripturesModal } from './ScripturesModal'

interface View {
  k: number
  x: number
  y: number
}

const nodeRadius = (n: TreeNode) => {
  const kind = n.person.kind
  return kind === 'prophet' ? (n.person.ululAzm ? 17 : 13) : kind === 'spouse' ? 11 : kind === 'child' ? 10 : 9
}

export type EdgeKind = 'parent' | 'descendant' | 'spouse' | 'sibling' | 'cousin' | 'guardian' | 'nephew' | 'possible'

export function getEdgeKind(e: TreeEdge): EdgeKind {
  if (e.isMarriage) return 'spouse'
  if (e.link.type === 'sibling') return 'sibling'
  if (e.link.type === 'cousin') return 'cousin'
  if (e.link.type === 'guardian') return 'guardian'
  if (e.link.type === 'descendant') return 'descendant'
  if (e.link.type === 'nephew') return 'nephew'
  if (e.link.type === 'maybe-parent') return 'possible'
  return 'parent'
}

const KIND_STRING_KEY: Record<EdgeKind, Key> = {
  parent: 'linkParent',
  descendant: 'linkDescendant',
  spouse: 'linkSpouse',
  sibling: 'linkSibling',
  cousin: 'linkCousin',
  guardian: 'linkGuardian',
  nephew: 'linkNephew',
  possible: 'linkPossible',
}

const EDGE_KIND_COLOR: Record<EdgeKind, string> = {
  parent: '#e9c67b',
  descendant: '#d4a342',
  spouse: '#e63946',
  sibling: '#38bdf8',
  cousin: '#c084fc',
  guardian: '#34d399',
  nephew: '#fb923c',
  possible: '#94a3b8',
}

/** Lowest zoom: low enough for "fit" to show the whole tree on a phone. */
const MIN_K = 0.085
const MAX_K = 2.6

const TREE_EPOCHS: Array<{
  id: string
  target: string
  label: Record<Lang, string>
  dates: Record<Lang, string>
}> = [
  { id: 'pre_adam', target: 'pre_adam', label: { en: 'Before Adam', fr: 'Avant Adam', ar: 'ما قبل آدم', es: 'Antes de Adán' }, dates: { en: 'Primordial', fr: 'Primordial', ar: 'بدء الخلق', es: 'Primordial' } },
  { id: 'primordial', target: 'adam', label: { en: 'Primordial', fr: 'Primordial', ar: 'عهد البدء', es: 'Primordial' }, dates: { en: '~4000+ BCE', fr: '~4000+ av. J.-C.', ar: '~4000+ ق.م', es: '~4000+ a. C.' } },
  { id: 'deluge', target: 'nuh', label: { en: 'The Deluge', fr: 'Le Déluge', ar: 'الطوفان', es: 'El Diluvio' }, dates: { en: '~3000 BCE', fr: '~3000 av. J.-C.', ar: '~3000 ق.م', es: '~3000 a. C.' } },
  { id: 'patriarchs', target: 'ibrahim', label: { en: 'Patriarchs', fr: 'Patriarches', ar: 'الخليل والآباء', es: 'Patriarcas' }, dates: { en: '~1900 BCE', fr: '~1900 av. J.-C.', ar: '~1900 ق.م', es: '~1900 a. C.' } },
  { id: 'mosaic', target: 'musa', label: { en: 'Mosaic Era', fr: 'Ère Mosaïque', ar: 'الكليم والخروج', es: 'Era mosaica' }, dates: { en: '~1300 BCE', fr: '~1300 av. J.-C.', ar: '~1300 ق.م', es: '~1300 a. C.' } },
  { id: 'kings', target: 'dawud', label: { en: 'Kingdoms', fr: 'Royaumes', ar: 'الملك والحكمة', es: 'Reinos' }, dates: { en: '~1000 BCE', fr: '~1000 av. J.-C.', ar: '~1000 ق.م', es: '~1000 a. C.' } },
  { id: 'messianic', target: 'isa', label: { en: 'Messianic', fr: 'Messianique', ar: 'المسيح والآيات', es: 'Mesiánica' }, dates: { en: '~1–33 CE', fr: '~1–33 ap. J.-C.', ar: '~1–33 م', es: '~1–33 d. C.' } },
  { id: 'final', target: 'muhammad', label: { en: 'Final Seal', fr: 'Sceau Final', ar: 'الرسالة الخاتمة', es: 'Sello final' }, dates: { en: '570–632 CE', fr: '570–632 ap. J.-C.', ar: '570–632 م', es: '570–632 d. C.' } },
]

export function Tree({ focus, mini = false }: { focus?: string; mini?: boolean }) {
  const { t, pick, lang } = useI18n()
  const [includeFamily, setIncludeFamily] = useState(true)
  const [showSpouses, setShowSpouses] = useState(true)
  const [showChildren, setShowChildren] = useState(true)
  const [showExtended, setShowExtended] = useState(true)
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.innerWidth > window.innerHeight * 1.05)

  const filterOpts = useMemo<LayoutFilterOptions>(() => ({
    includeFamily,
    showSpouses,
    showChildren,
    showExtendedFamily: showExtended,
  }), [includeFamily, showSpouses, showChildren, showExtended])

  const layout = useMemo(() => buildLayout(filterOpts, wide, lang === 'ar'), [filterOpts, wide, lang])
  const [selected, setSelected] = useState<string | null>(focus ?? null)
  const box = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>({ k: 0.5, x: 0, y: 0 })
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ d: number; k: number } | null>(null)
  const moved = useRef(false)
  const downNode = useRef<string | null>(null)
  const downEdge = useRef<string | null>(null)
  const downScripture = useRef<string | null>(null)
  const [glide, setGlide] = useState(false)

  const [activeLegendKind, setActiveLegendKind] = useState<EdgeKind | null>(null)
  const [hoveredEdge, setHoveredEdge] = useState<{ edge: TreeEdge; kind: EdgeKind; x: number; y: number } | null>(null)
  const [selectedEdge, setSelectedEdge] = useState<{ edge: TreeEdge; kind: EdgeKind } | null>(null)
  const [hoveredLegendKind, setHoveredLegendKind] = useState<EdgeKind | null>(null)
  const [showLegend, setShowLegend] = useState(false)
  const [showPreAdamModal, setShowPreAdamModal] = useState(false)
  const [selectedPreAdamEntity, setSelectedPreAdamEntity] = useState<string | null>(null)
  const [showScripturesModal, setShowScripturesModal] = useState(false)
  const [selectedBookId, setSelectedBookId] = useState<string>('quran')

  const activeKind: EdgeKind | null =
    activeLegendKind ??
    hoveredLegendKind ??
    (selectedEdge ? selectedEdge.kind : (hoveredEdge ? hoveredEdge.kind : null))

  const highlightedCount = useMemo(() => {
    if (!activeKind) return 0
    return layout.edges.filter((e) => getEdgeKind(e) === activeKind).length
  }, [layout.edges, activeKind])

  const activeEdgeInfo = useMemo(() => {
    const item = selectedEdge ?? hoveredEdge
    if (!item) return null
    const from = byId.get(item.edge.link.from)
    const to = byId.get(item.edge.link.to)
    if (!from || !to) return null
    return {
      edge: item.edge,
      kind: item.kind,
      from,
      to,
      refs: item.edge.link.r,
      level: item.edge.link.l,
    }
  }, [selectedEdge, hoveredEdge])

  const path = useMemo(() => new Set(selected ? lineage(selected) : []), [selected])
  const nodeById = useMemo(() => new Map(layout.nodes.map((n) => [n.id, n])), [layout])

  const fit = useCallback(
    (centerOn?: TreeNode) => {
      const el = box.current
      if (!el) return
      const cw = el.clientWidth
      const ch = el.clientHeight
      if (centerOn) {
        const k = Math.min(1.1, Math.max(0.7, view.k))
        setView({ k, x: cw / 2 - centerOn.x * k, y: ch / 2.4 - centerOn.y * k })
        return
      }
      const k = Math.max(MIN_K, Math.min(1, Math.min(cw / layout.width, ch / layout.height) * 0.96))
      setView({ k, x: (cw - layout.width * k) / 2, y: (ch - layout.height * k) / 2 })
    },
    [layout, view.k],
  )

  useEffect(() => {
    const n = focus ? nodeById.get(focus) : undefined
    fit(n)
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setWide(el.clientWidth > el.clientHeight * 1.05)
      fit(focus ? nodeById.get(focus) : undefined)
    })
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout])

  const zoomAt = (factor: number, cx: number, cy: number) =>
    setView((v) => {
      const k = Math.max(MIN_K, Math.min(MAX_K, v.k * factor))
      const f = k / v.k
      return { k, x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f }
    })

  const onWheel = (e: React.WheelEvent) => {
    if (mini) return
    setGlide(false)
    const r = box.current!.getBoundingClientRect()
    zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top)
  }

  useEffect(() => {
    const el = box.current
    if (!el || mini) return
    const stop = (e: WheelEvent) => e.preventDefault()
    el.addEventListener('wheel', stop, { passive: false })
    return () => el.removeEventListener('wheel', stop)
  }, [mini])

  const onPointerDown = (e: React.PointerEvent) => {
    const scriptureTarget = (e.target as Element).closest('[data-scripture-book]')?.getAttribute('data-scripture-book')
    if (scriptureTarget) {
      downScripture.current = scriptureTarget
      downNode.current = null
      downEdge.current = null
      moved.current = false
      return
    }
    downScripture.current = null
    downNode.current = (e.target as Element).closest('[data-node]')?.getAttribute('data-node') ?? null
    downEdge.current = (e.target as Element).closest('[data-edge-idx]')?.getAttribute('data-edge-idx') ?? null
    moved.current = false
    if (mini) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setGlide(false)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    moved.current = false
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { d: Math.hypot(a!.x - b!.x, a!.y - b!.y), k: view.k }
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      pointers.current.delete(e.pointerId)
      return
    }
    const next = { x: e.clientX, y: e.clientY }
    pointers.current.set(e.pointerId, next)
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()]
      const d = Math.hypot(a!.x - b!.x, a!.y - b!.y)
      const r = box.current!.getBoundingClientRect()
      const cx = (a!.x + b!.x) / 2 - r.left
      const cy = (a!.y + b!.y) / 2 - r.top
      const target = Math.max(MIN_K, Math.min(MAX_K, (pinch.current.k * d) / pinch.current.d))
      setView((v) => {
        const f = target / v.k
        return { k: target, x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f }
      })
      moved.current = true
      return
    }
    const dx = next.x - prev.x
    const dy = next.y - prev.y
    if (Math.abs(dx) + Math.abs(dy) > 2) moved.current = true
    setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const wasPan = pointers.current.size > 1
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    if (e.type === 'pointerup' && !wasPan && !moved.current) {
      if (downScripture.current) {
        const bookId = downScripture.current
        downScripture.current = null
        downNode.current = null
        setSelectedBookId(bookId)
        setShowScripturesModal(true)
        return
      }
      if (downNode.current) {
        select(downNode.current)
        setSelectedEdge(null)
      } else if (downEdge.current !== null) {
        const idx = Number(downEdge.current)
        const edge = layout.edges[idx]
        if (edge) {
          const kind = getEdgeKind(edge)
          setSelectedEdge((cur) => (cur?.edge === edge ? null : { edge, kind }))
          setSelected(null)
        }
      } else {
        setSelectedEdge(null)
      }
    }
    downScripture.current = null
    downNode.current = null
    downEdge.current = null
  }

  function select(id: string) {
    if (moved.current) return
    if (mini) {
      navigate(hrefOf({ name: 'tree', focus: id }))
      return
    }
    setSelected((s) => (s === id ? null : id))
    setSelectedEdge(null)
    reveal(id)
  }

  const jumpToPerson = (id: string) => {
    setSelected(id)
    reveal(id)
    setSelectedEdge(null)
  }

  const jumpToEpoch = (targetId: string) => {
    if (targetId === 'pre_adam') {
      setShowPreAdamModal(true)
      reveal('adam')
      return
    }
    setGlide(true)
    setSelected(targetId)
    reveal(targetId)
  }

  function reveal(id: string) {
    const el = box.current
    const n = nodeById.get(id)
    if (!el || !n) return
    const cw = el.clientWidth
    const ch = el.clientHeight
    const desktop = cw >= 640
    setGlide(true)
    setView((v) => {
      const sx = v.x + n.x * v.k
      const sy = v.y + n.y * v.k
      if (desktop) {
        const panel = 480
        const freeStart = lang === 'ar' ? panel : 0
        const freeEnd = lang === 'ar' ? cw : cw - panel
        if (sx > freeStart + 60 && sx < freeEnd - 60 && sy > 80 && sy < ch - 60) return v
        return { ...v, x: v.x + ((freeStart + freeEnd) / 2 - sx), y: v.y + (ch / 2 - sy) }
      }
      const freeBottom = ch * 0.45
      if (sy > 70 && sy < freeBottom - 30 && sx > 30 && sx < cw - 30) return v
      return { ...v, x: v.x + (cw / 2 - sx), y: v.y + (freeBottom / 2 - sy) }
    })
  }

  const zoomBtn = (f: number) => {
    const el = box.current!
    setGlide(true)
    zoomAt(f, el.clientWidth / 2, el.clientHeight / 2)
  }

  const [selDetail, setSelDetail] = useState<Person | null>(null)
  useEffect(() => {
    if (!selected) {
      setSelDetail(null)
      return
    }
    let cancelled = false
    loadPersonDetails(selected).then((full) => {
      if (!cancelled && full) setSelDetail(full)
    })
    return () => {
      cancelled = true
    }
  }, [selected])

  const sel = selected ? (selDetail?.id === selected ? selDetail : byId.get(selected)) : undefined
  const selLink = selected ? treeParent.get(selected) : undefined

  const orbForKind = (kind: Kind) => {
    switch (kind) {
      case 'prophet': return 'url(#orb-gold)'
      case 'spouse': return 'url(#orb-spouse)'
      case 'child': return 'url(#orb-child)'
      case 'family':
      default: return 'url(#orb-family)'
    }
  }

  const haloForKind = (kind: Kind) => {
    switch (kind) {
      case 'prophet': return 'url(#halo-gold)'
      case 'spouse': return 'url(#halo-spouse)'
      case 'child': return 'url(#halo-child)'
      case 'family':
      default: return 'url(#halo-family)'
    }
  }

  const dateLabelOf = (n: TreeNode): string | null => {
    let raw: string | null = null
    if (n.person.era) raw = pick(n.person.era.t)
    else if (n.person.dates) {
      const d = n.person.dates
      if (d.hijriBorn && d.hijriDied) raw = `${formatDate(d.hijriBorn, lang)} – ${formatDate(d.hijriDied, lang)}`
      else if (d.gregorianBorn && d.gregorianDied) raw = `${formatDate(d.gregorianBorn, lang)} – ${formatDate(d.gregorianDied, lang)}`
      else if (d.born?.t) raw = pick(d.born.t)
    }
    if (!raw) return null
    return raw.length > 28 ? (raw.includes('،') ? raw.split('،')[0]! : raw.slice(0, 26) + '…') : raw
  }
  const pillWidth = (date: string) => Math.max(88, Math.min(220, date.length * 7.5 + 24))

  const arabicFont = useArabicFont()
  // Space taken by every node (orb, scripture badge, names, date pill), so relation names never cover them.
  const nodeObstacles = useMemo(
    () =>
      layout.nodes.flatMap((n) => {
        const r = nodeRadius(n)
        const size = n.person.kind === 'prophet' ? 22 : 16
        const rows = [{ y: r + 24, size, w: textWidth(n.person.name.ar, `600 ${size}px ${arabicStack()}, serif`) }]
        if (lang !== 'ar') {
          const latin = pick(n.person.name)
          rows.push({ y: r + 44, size: 12, w: textWidth(latin, '400 12px "Sora Variable", sans-serif') + latin.length * 0.4 })
        }
        const date = dateLabelOf(n)
        if (date) rows.push({ y: r + (lang !== 'ar' ? 62 : 46) + 9, size: 18, w: pillWidth(date) })
        const bx = lang === 'ar' ? -r - 14 : r + 14
        const badge = SCRIPTURES_BY_PROPHET.has(n.id) ? [{ x0: bx - 14, y0: -r - 22, x1: bx + 14, y1: -r + 6 }] : []
        return nodeBoxes(n.x, n.y, r, rows, badge)
      }),
    // dateLabelOf only reads pick and lang; arabicStack reads the typeface
    [layout, lang, pick, arabicFont],
  )

  // Relation names are collected while the lines are drawn, then placed off the nodes and drawn above them.
  const labelK = labelScale(view.k)
  const edgeLabels: (LabelRequest & { accent: string; active: boolean })[] = []

  return (
    <div className={`relative overflow-hidden ${mini ? 'h-[440px] rounded-3xl border border-white/10 bg-night/40 sm:h-[520px]' : 'h-full'}`}>
      <div
        ref={box}
        className={`absolute inset-0 touch-none select-none ${mini ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'}`}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <svg width="100%" height="100%" role="group" aria-label={t('navTree')}>
          <defs>
            <radialGradient id="orb-gold" cx="45%" cy="35%" r="65%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#ffe699" />
              <stop offset="0.75" stopColor="#d4a342" />
              <stop offset="1" stopColor="#8a6327" />
            </radialGradient>
            <radialGradient id="orb-spouse" cx="35%" cy="30%" r="70%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.25" stopColor="#ff758f" />
              <stop offset="0.65" stopColor="#e63946" />
              <stop offset="0.9" stopColor="#a4161a" />
              <stop offset="1" stopColor="#590d22" />
            </radialGradient>
            <radialGradient id="orb-child" cx="45%" cy="35%" r="65%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#bae6fd" />
              <stop offset="0.75" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#0369a1" />
            </radialGradient>
            <radialGradient id="orb-family" cx="45%" cy="35%" r="65%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#e0e7ff" />
              <stop offset="0.75" stopColor="#818cf8" />
              <stop offset="1" stopColor="#4338ca" />
            </radialGradient>
            <radialGradient id="halo-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="rgb(233 198 123 / 0.65)" />
              <stop offset="1" stopColor="rgb(233 198 123 / 0)" />
            </radialGradient>
            <radialGradient id="halo-spouse" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="rgba(230, 57, 70, 0.75)" />
              <stop offset="0.55" stopColor="rgba(217, 4, 41, 0.35)" />
              <stop offset="1" stopColor="rgba(155, 17, 30, 0)" />
            </radialGradient>
            <radialGradient id="halo-child" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="rgb(56 189 248 / 0.6)" />
              <stop offset="1" stopColor="rgb(56 189 248 / 0)" />
            </radialGradient>
            <radialGradient id="halo-family" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="rgb(129 140 248 / 0.55)" />
              <stop offset="1" stopColor="rgb(129 140 248 / 0)" />
            </radialGradient>
            <radialGradient id="halo-angels" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orb-angels" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#e0f2fe" />
              <stop offset="75%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </radialGradient>
            <radialGradient id="halo-iblis" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#f97316" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orb-iblis" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#fca5a5" />
              <stop offset="70%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#450a0a" />
            </radialGradient>
          </defs>
          <g
            style={{
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
              transformOrigin: '0 0',
              transition: glide ? 'transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1)' : 'none',
            }}
          >
            {layout.edges.map((e, i) => {
              const kind = getEdgeKind(e)
              const onPath = path.has(e.link.from) && path.has(e.link.to) && !e.arc
              const isMarriage = e.isMarriage
              const isSibling = kind === 'sibling'
              const isCousin = kind === 'cousin'
              const isGuardian = kind === 'guardian'
              const isNephew = kind === 'nephew'
              const isPossible = kind === 'possible'

              const isKindHighlighted = activeKind === kind
              const isDirectlyActive = selectedEdge?.edge === e || hoveredEdge?.edge === e
              const isHighlighted = isKindHighlighted || isDirectlyActive

              const isDimmedByKind = activeKind !== null && !isKindHighlighted
              const isDimmedByNode = selected !== null && !onPath
              const dim = isDimmedByKind || (activeKind === null && isDimmedByNode)

              const strokeColor = isMarriage
                ? '#e63946'
                : isSibling
                  ? '#38bdf8'
                  : isCousin
                    ? '#c084fc'
                    : isGuardian
                      ? '#34d399'
                      : isNephew
                        ? '#fb923c'
                        : isPossible
                          ? '#94a3b8'
                          : LEVEL_STROKE[e.link.l]

              const strokeDash = isMarriage
                ? '3 3'
                : isSibling
                  ? '4 3'
                  : isCousin
                    ? '2 4'
                    : isGuardian
                      ? '7 3 2 3'
                      : isNephew
                        ? '9 4'
                        : isPossible
                          ? '2 6'
                          : e.link.type === 'descendant'
                        ? '6 7'
                        : undefined

              const strokeWidth = isHighlighted
                ? (isMarriage ? 4.2 : 3.8)
                : isMarriage
                  ? 2.2
                  : onPath
                    ? 2.8
                    : e.arc
                      ? 1.8
                      : 1.7

              const strokeOpacity = isHighlighted
                ? 1
                : isDimmedByKind
                  ? 0.1
                  : dim
                    ? 0.16
                    : isMarriage
                      ? 0.95
                      : e.arc
                        ? 0.85
                        : 0.75

              const glowClass = isHighlighted
                ? kind === 'spouse'
                  ? 'edge-glow-marriage'
                  : kind === 'sibling'
                    ? 'edge-glow-sibling'
                    : kind === 'cousin'
                      ? 'edge-glow-cousin'
                      : kind === 'guardian'
                        ? 'edge-glow-guardian'
                        : kind === 'descendant'
                          ? 'edge-glow-descendant'
                          : 'edge-glow-parent'
                : ''

              return (
                <g
                  key={i}
                  data-edge-idx={i}
                  opacity={strokeOpacity}
                  className="transition-all duration-300 pointer-events-auto"
                >
                  {/* Outer bloom stroke when glowing */}
                  {isHighlighted && (
                    <path
                      d={e.d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={strokeWidth + 5}
                      strokeOpacity={0.4}
                      strokeLinecap="round"
                      className={glowClass}
                    />
                  )}

                  {/* Main visible line */}
                  <path
                    d={e.d}
                    fill="none"
                    stroke={isHighlighted ? '#ffffff' : strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={strokeDash}
                    strokeLinecap="round"
                    className={glowClass}
                  />

                  {/* Marriage union circular badge */}
                  {isMarriage && e.union && (
                    <g transform={`translate(${e.union.x},${e.union.y})`}>
                      <circle
                        r={isHighlighted ? 6 : 4}
                        fill="#e63946"
                        stroke="#ffffff"
                        strokeWidth={isHighlighted ? 1.8 : 1}
                        className={isHighlighted ? 'animate-pulse' : ''}
                      />
                      <circle
                        r={isHighlighted ? 12 : 7}
                        fill="none"
                        stroke="rgba(230, 57, 70, 0.6)"
                        strokeWidth={isHighlighted ? 1.5 : 0.8}
                      />
                    </g>
                  )}

                  {/* Flowing particle animation on path */}
                  {onPath && !isMarriage && !isHighlighted && (
                    <path
                      d={e.d}
                      fill="none"
                      stroke="#fff6dc"
                      strokeWidth={2.6}
                      className="edge-flow"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Relationship name ("son", "wife", "nephew"), drawn in the label layer above the nodes */}
                  {(() => {
                    const touchesSelected = selected !== null && (e.link.from === selected || e.link.to === selected)
                    if ((view.k >= 0.55 || isHighlighted || touchesSelected) && !dim) {
                      edgeLabels.push({
                        key: String(i),
                        text: pick(relationLabel(e.link)),
                        d: e.d,
                        force: isHighlighted || touchesSelected,
                        accent: strokeColor,
                        active: isHighlighted || touchesSelected,
                      })
                    }
                    return null
                  })()}

                  {/* Wide transparent hit target for effortless hover/click */}
                  <path
                    d={e.d}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={22}
                    strokeLinecap="round"
                    className="cursor-pointer"
                    onPointerEnter={(evt) => {
                      setHoveredEdge({ edge: e, kind, x: evt.clientX, y: evt.clientY })
                    }}
                    onPointerLeave={() => {
                      setHoveredEdge((cur) => (cur?.edge === e ? null : cur))
                    }}
                  />
                </g>
              )
            })}

            {/* Pre-Adamic Celestial & Primordial Realm (Angels of Light, Iblis of Fire, & Pre-Adamic Races) */}
            {nodeById.has('adam') && (() => {
              const adam = nodeById.get('adam')!
              const px = adam.x
              const py = adam.y
              const isH = wide
              const isRtl = lang === 'ar'
              // In horizontal RTL mode, Adam is at the right edge, and descendants branch to the LEFT (lower X).
              // Therefore "Before Adam" (primordial realm) must be placed strictly to the RIGHT of Adam (higher X, sign = 1).
              // In horizontal LTR mode, Adam is at the left edge and descendants branch to the RIGHT, so Before Adam is to the LEFT (sign = -1).
              const sign = isRtl ? 1 : -1

              // Coordinates for Angels (Light) and Iblis (Fire)
              const angelsX = isH ? px + (sign * 145) : px - 160
              const angelsY = isH ? py - 85 : py - 110

              const iblisX = isH ? px + (sign * 145) : px + 160
              const iblisY = isH ? py + 85 : py - 110

              const centerBannerX = isH ? px + (sign * 200) : px
              const centerBannerY = isH ? py - 13 : py - 155

              return (
                <g className="select-none">
                  {/* Cosmic Separation Barrier Line (Strict theological separation from Adam's lineage) */}
                  <line
                    x1={isH ? px + (sign * 60) : px - 260}
                    y1={isH ? py - 180 : py - 50}
                    x2={isH ? px + (sign * 60) : px + 260}
                    y2={isH ? py + 180 : py - 50}
                    stroke="rgba(233,198,123,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={isH ? px + (sign * 60) : px}
                    y={isH ? py + 195 : py - 36}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="8"
                    fontWeight="600"
                    letterSpacing="0.05em"
                  >
                    {tx(lang, '⸻ Primordial Threshold · Adam & Humankind ⸻', '⸻ Le seuil : Adam et l’humanité ⸻', '⸻ من هنا يبدأ نسل آدم ⸻', '⸻ El umbral: Adán y la humanidad ⸻')}
                  </text>

                  {/* Quranic & Prophetic Principle: Creation of Angels from Light, Jinn from Fire, Adam from Clay */}
                  <text
                    x={isH ? px + (sign * 145) : px}
                    y={isH ? py - 165 : py - 192}
                    textAnchor="middle"
                    fill="#e2b866"
                    fontSize="11"
                    fontWeight="600"
                    className="font-sans tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                  >
                    <tspan x={isH ? px + (sign * 145) : px} dy="0">
                      {tx(lang, '«Angels from light · Jinn from fire · Adam from what you were told» (Sahih Muslim 2996)', '« Les anges de lumière · les djinns de feu · Adam de ce qui vous a été décrit » (Sahih Muslim 2996)', '«خُلِقَتِ الْمَلَائِكَةُ مِنْ نُورٍ، وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ، وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ» (صحيح مسلم 2996)', '«Los ángeles de luz · los genios de fuego · Adán de lo que se os ha descrito» (Sahih Muslim 2996)')}
                    </tspan>
                    <tspan x={isH ? px + (sign * 145) : px} dy="14" fill="#a78bfa" fontSize="8.5" fontWeight="500">
                      {tx(lang, 'Before Adam · creatures made before humankind', 'Avant Adam · des créatures antérieures à l’humanité', 'ما قبل آدم · خلق سبق البشر', 'Antes de Adán · criaturas anteriores a la humanidad')}
                    </tspan>
                  </text>

                  {/* Primordial Cosmic Arc */}
                  <path
                    d={
                      isH
                        ? `M ${angelsX},${angelsY} Q ${px + (sign * 230)},${py} ${iblisX},${iblisY}`
                        : `M ${angelsX},${angelsY} Q ${px},${centerBannerY + 35} ${iblisX},${iblisY}`
                    }
                    fill="none"
                    stroke="rgba(245,158,11,0.3)"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />

                  {/* 1. THE ANGELS (الملائكة الكرام - خُلقوا من نور) */}
                  <g
                    className="cursor-pointer group/angels"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPreAdamEntity('angels')
                      setShowPreAdamModal(true)
                    }}
                  >
                    <circle cx={angelsX} cy={angelsY} r={32} fill="url(#halo-angels)" className="animate-pulse" />
                    <circle cx={angelsX} cy={angelsY} r={22} fill="none" stroke="rgba(56,189,248,0.5)" strokeWidth="1" strokeDasharray="3 2" />
                    <circle cx={angelsX} cy={angelsY} r={17} fill="url(#orb-angels)" stroke="#ffffff" strokeWidth="2" filter="drop-shadow(0 0 10px rgba(56,189,248,0.8))" />
                    <text x={angelsX} y={angelsY + 4} textAnchor="middle" fontSize="13" className="pointer-events-none">
                      🪽
                    </text>
                    <rect
                      x={angelsX - 65}
                      y={angelsY + 22}
                      width={130}
                      height={20}
                      rx={10}
                      fill="rgba(8,18,36,0.95)"
                      stroke="rgba(56,189,248,0.6)"
                      strokeWidth="1"
                    />
                    <text
                      x={angelsX}
                      y={angelsY + 35}
                      textAnchor="middle"
                      fill="#e0f2fe"
                      fontSize="9.5"
                      fontWeight="bold"
                      className="font-sans"
                    >
                      {tx(lang, 'Angels (From Light)', 'Les anges (de lumière)', 'الملائكة (خُلقوا من نور)', 'Los ángeles (de luz)')}
                    </text>
                    <text
                      x={angelsX}
                      y={angelsY + 52}
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="8"
                      fontWeight="600"
                    >
                      {tx(lang, 'Bowed in Obedience', 'Prosternés par obéissance', 'سجدوا طاعةً لأمر الله', 'Se postraron por obediencia')}
                    </text>
                  </g>

                  {/* 2. SHAYTAN / IBLIS (إبليس / الشيطان - خُلق من نار) */}
                  <g
                    className="cursor-pointer group/iblis"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPreAdamEntity('iblis')
                      setShowPreAdamModal(true)
                    }}
                  >
                    <circle cx={iblisX} cy={iblisY} r={32} fill="url(#halo-iblis)" className="animate-pulse" />
                    <circle cx={iblisX} cy={iblisY} r={22} fill="none" stroke="rgba(239,68,68,0.5)" strokeWidth="1" strokeDasharray="3 2" />
                    <circle cx={iblisX} cy={iblisY} r={17} fill="url(#orb-iblis)" stroke="#fca5a5" strokeWidth="2" filter="drop-shadow(0 0 10px rgba(239,68,68,0.8))" />
                    <text x={iblisX} y={iblisY + 4} textAnchor="middle" fontSize="13" className="pointer-events-none">
                      🔥
                    </text>
                    <rect
                      x={iblisX - 65}
                      y={iblisY + 22}
                      width={130}
                      height={20}
                      rx={10}
                      fill="rgba(30,10,12,0.95)"
                      stroke="rgba(239,68,68,0.6)"
                      strokeWidth="1"
                    />
                    <text
                      x={iblisX}
                      y={iblisY + 35}
                      textAnchor="middle"
                      fill="#fee2e2"
                      fontSize="9.5"
                      fontWeight="bold"
                      className="font-sans"
                    >
                      {tx(lang, 'Iblis / Satan (From Fire)', 'Iblis / Satan (de feu)', 'إبليس (خُلق من نار)', 'Iblís / Satanás (de fuego)')}
                    </text>
                    <text
                      x={iblisX}
                      y={iblisY + 52}
                      textAnchor="middle"
                      fill="#f87171"
                      fontSize="8"
                      fontWeight="600"
                    >
                      {tx(lang, 'Refused out of Pride', 'Refusa par orgueil', 'استكبر وأبى السجود', 'Se negó por orgullo')}
                    </text>
                  </g>

                  {/* 3. CENTER BANNER: Pre-Adamic Earthly Inhabitants (الجن والحن والبن والنسناس) */}
                  <g
                    className="cursor-pointer group/preadam"
                    data-testid="preadam-banner"
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPreAdamEntity('jinn')
                      setShowPreAdamModal(true)
                    }}
                  >
                    <rect
                      x={centerBannerX - 110}
                      y={centerBannerY}
                      width={220}
                      height={26}
                      rx={13}
                      fill="rgba(15,10,25,0.95)"
                      stroke="rgba(245,158,11,0.65)"
                      strokeWidth="1.2"
                      className="transition-colors group-hover/preadam:stroke-gold group-hover/preadam:fill-night-2"
                      filter="drop-shadow(0 4px 12px rgba(0,0,0,0.8))"
                    />
                    <text
                      x={centerBannerX}
                      y={centerBannerY + 17}
                      textAnchor="middle"
                      fill="#fef08a"
                      fontSize="10"
                      fontWeight="bold"
                      className="font-sans"
                    >
                      {tx(lang, '⚡ Before Adam (jinn, and reports of Hinn & Nasnas)', '⚡ Avant Adam (djinns, et récits sur les Hinn et Nasnas)', '⚡ ما قبل آدم (الجن، وأخبار الحن والنسناس)', '⚡ Antes de Adán (genios, y relatos sobre los Hinn y Nasnas)')}
                    </text>
                  </g>
                </g>
              )
            })()}

            {layout.nodes.map((n) => {
              const prophet = n.person.kind === 'prophet'
              const spouse = n.person.kind === 'spouse'
              const child = n.person.kind === 'child'
              const active = selected === n.id
              const onPath = path.has(n.id)
              const dim = selected && !onPath
              const r = nodeRadius(n)
              const dateLabel = dateLabelOf(n)
              const pillW = dateLabel ? pillWidth(dateLabel) : 0
              const scriptureBook = SCRIPTURES_BY_PROPHET.get(n.id)
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x},${n.y})`}
                  opacity={dim ? 0.35 : 1}
                  className={`cursor-pointer transition-all duration-500 focus:outline-none ${active ? 'celestial-node-glow' : ''}`}
                  role="button"
                  tabIndex={mini ? -1 : 0}
                  aria-pressed={active}
                  data-node={n.id}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault()
                      moved.current = false
                      select(n.id)
                    }
                  }}
                >
                  <circle
                    r={r * 3.4}
                    fill={haloForKind(n.person.kind)}
                    opacity={active ? 1 : onPath ? 0.8 : prophet ? 0.5 : 0.25}
                  />
                  {active && (
                    <circle
                      r={r + 7}
                      fill="none"
                      stroke={prophet ? '#fbe6b0' : spouse ? '#ff4d6d' : child ? '#7ec8e3' : '#c9d0f5'}
                      strokeWidth={1.5}
                      strokeDasharray="2 3"
                      className="orbit"
                    />
                  )}
                  <circle
                    r={r}
                    fill={orbForKind(n.person.kind)}
                    stroke="#ffffff"
                    strokeWidth={1.2}
                    strokeOpacity={0.75}
                  />
                  {n.person.ululAzm && (
                    <circle
                      r={r + 4}
                      fill="none"
                      stroke="#e9c67b"
                      strokeOpacity={0.85}
                      strokeWidth={1}
                      strokeDasharray="2 3"
                      className="orbit"
                    />
                  )}
                  {/* Holy Scripture Book Indicator Badge */}
                  {scriptureBook && (
                    <g
                      data-scripture-book={scriptureBook.id}
                      transform={`translate(${lang === 'ar' ? -r - 14 : r + 14}, ${-r - 8})`}
                      className="cursor-pointer group/scripture transition-transform duration-200 hover:scale-125"
                      style={{ pointerEvents: 'all' }}
                      onPointerDown={(ev) => {
                        ev.stopPropagation()
                        downScripture.current = scriptureBook.id
                        downNode.current = null
                      }}
                      onPointerUp={(ev) => {
                        ev.stopPropagation()
                        downScripture.current = null
                        downNode.current = null
                        setSelectedBookId(scriptureBook.id)
                        setShowScripturesModal(true)
                      }}
                      onClick={(ev) => {
                        ev.stopPropagation()
                        setSelectedBookId(scriptureBook.id)
                        setShowScripturesModal(true)
                      }}
                    >
                      <title>{`${scriptureBook.title.ar} · ${pick(scriptureBook.title)} (${scriptureBook.id === 'quran' ? (tx(lang, '1 Preserved Text', '1 texte préservé', 'نص موحد محفوظ', '1 texto preservado')) : `${scriptureBook.versionsCount} ${tx(lang, 'traditions', 'traditions', 'روايات ومخطوطات', 'tradiciones')}`})`}</title>
                      {/* Generous touch target */}
                      <circle r="22" fill="transparent" />
                      <circle
                        r="14"
                        fill="rgba(245, 158, 11, 0.28)"
                        className="animate-pulse"
                      />
                      <circle
                        r="11"
                        fill="#1b122c"
                        stroke="#f59e0b"
                        strokeWidth="1.4"
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10"
                        y="0.5"
                        style={{ pointerEvents: 'none' }}
                      >
                        📖
                      </text>
                      <g transform="translate(6, 6)" style={{ pointerEvents: 'none' }}>
                        <circle
                          r="6"
                          fill="#d97706"
                          stroke="#ffffff"
                          strokeWidth="0.9"
                        />
                        <text
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="6.5"
                          fontWeight="700"
                          fill="#ffffff"
                          fontFamily="var(--font-sans)"
                        >
                          {scriptureBook.id === 'quran' ? '١' : scriptureBook.versionsCount}
                        </text>
                      </g>
                    </g>
                  )}
                  <text
                    y={r + 24}
                    textAnchor="middle"
                    fontFamily="var(--font-naskh)"
                    fontSize={prophet ? 22 : 16}
                    fill={prophet ? '#fbe6b0' : spouse ? '#ff758f' : child ? '#d7f0fa' : '#c9d0f5'}
                    fontWeight={600}
                    className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                  >
                    {n.person.name.ar}
                  </text>
                  {lang !== 'ar' && (
                    <text
                      y={r + 44}
                      textAnchor="middle"
                      fontFamily="var(--font-sans)"
                      fontSize={12}
                      fill="#c3bdd2"
                      letterSpacing={0.4}
                      className="drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                    >
                      {q(pick(n.person.name))}
                    </text>
                  )}
                  {dateLabel && (
                    <g transform={`translate(0, ${r + (lang !== 'ar' ? 62 : 46)})`}>
                      <rect
                        x={-pillW / 2}
                        y="-9"
                        width={pillW}
                        height="18"
                        rx="9"
                        fill="rgba(16, 12, 30, 0.9)"
                        stroke={prophet ? 'rgba(233, 198, 123, 0.45)' : spouse ? 'rgba(230, 57, 70, 0.45)' : 'rgba(255, 255, 255, 0.2)'}
                        strokeWidth="0.8"
                      />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9.5"
                        fill={prophet ? '#f6e3b4' : spouse ? '#ff85a1' : '#cbd5e1'}
                        fontFamily="var(--font-sans)"
                        fontWeight={500}
                        letterSpacing="0.2"
                      >
                        {dateLabel}
                      </text>
                    </g>
                  )}
                </g>
              )
            })}

            {/* Relation names, placed where they cover no node and no other name */}
            {(() => {
              const placed = placeLabels(edgeLabels, nodeObstacles, labelK, lang)
              return edgeLabels.map((l) => {
                const p = placed.get(l.key)
                if (!p) return null
                return <EdgeLabel key={`label-${l.key}`} x={p.x} y={p.y} scale={labelK} text={l.text} lang={lang} accent={l.accent} active={l.active} />
              })
            })()}
          </g>
        </svg>
      </div>

      {!mini && (
        <>
          {/* Top Filter Toolbar */}
          <div className="absolute inset-x-4 top-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
            <div className="glass flex flex-wrap items-center gap-1.5 rounded-full p-1.5 text-xs shadow-lg">
              <button
                type="button"
                onClick={() => setIncludeFamily((v) => !v)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition-colors ${
                  includeFamily ? 'bg-gold/25 text-gold-2' : 'text-ink-3 hover:text-ink'
                }`}
                title={t('showFamily')}
              >
                <Users className="size-3.5" aria-hidden="true" />
                <span>{includeFamily ? t('showFamily') : t('filterProphets')}</span>
              </button>

              {includeFamily && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowSpouses((v) => !v)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all ${
                      showSpouses ? 'bg-rose-600/30 text-rose-200 border border-rose-500/40 shadow-[0_0_12px_rgba(230,57,70,0.3)]' : 'text-ink-3 hover:text-ink'
                    }`}
                    title={t('showWives')}
                  >
                    <Heart className="size-3.5 fill-current" aria-hidden="true" />
                    <span>{t('showWives')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowChildren((v) => !v)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                      showChildren ? 'bg-sky-500/20 text-sky-300' : 'text-ink-3 hover:text-ink'
                    }`}
                    title={t('showChildren')}
                  >
                    <Baby className="size-3.5" aria-hidden="true" />
                    <span>{t('showChildren')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowExtended((v) => !v)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                      showExtended ? 'bg-indigo-500/20 text-indigo-300' : 'text-ink-3 hover:text-ink'
                    }`}
                    title={t('showExtendedFamily')}
                  >
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    <span>{t('showExtendedFamily')}</span>
                  </button>
                </>
              )}
            </div>

            {/* Zoom / Fit Controls & Map View Toggle */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedBookId('quran')
                  setShowScripturesModal(true)
                }}
                className="glass flex h-9 sm:h-auto items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-2 text-xs font-semibold text-gold border border-gold/40 hover:border-gold hover:bg-gold/20 shadow-md transition-all"
                title={tx(lang, 'Holy Scriptures & Manuscript History', 'Les Livres révélés et l’histoire de leurs manuscrits', 'الكتب السماوية وتاريخ المخطوطات', 'Las Escrituras reveladas y la historia de sus manuscritos')}
              >
                <BookOpen className="size-3.5 text-gold" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {tx(lang, 'Holy Books', 'Livres Célestes', 'الكتب السماوية', 'Libros revelados')}
                </span>
              </button>

              <A
                href="/map"
                className="glass flex h-9 sm:h-auto items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-2 text-xs font-medium text-gold hover:border-gold/50 hover:bg-gold/15 shadow-md transition-colors"
                title={t('mapView')}
              >
                <Compass className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t('mapView')}</span>
              </A>

              {[
                { f: 1.25, icon: Plus, label: t('zoomIn') },
                { f: 0.8, icon: Minus, label: t('zoomOut') },
              ].map(({ f, icon: Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => zoomBtn(f)}
                  className="glass grid size-9 sm:size-10 place-items-center rounded-full text-ink hover:border-gold/50 shadow-md"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setGlide(true)
                  fit()
                }}
                className="glass grid size-9 sm:size-10 place-items-center rounded-full text-ink hover:border-gold/50 shadow-md"
                aria-label={t('fit')}
                title={t('fit')}
              >
                <Maximize2 className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setGlide(true)
                  fit()
                  setSelected(null)
                }}
                className="glass grid size-9 sm:size-10 place-items-center rounded-full text-ink hover:border-gold/50 shadow-md"
                aria-label={t('resetView')}
                title={t('resetView')}
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const svg = buildTreePosterSvg(layout, lang)
                  downloadSvgPoster(svg, `shajara-prophets-tree-${lang}.svg`)
                }}
                className="glass grid size-9 sm:size-10 place-items-center rounded-full text-ink hover:border-gold/50 shadow-md"
                aria-label={t('posterSvg')}
                title={t('posterSvg')}
              >
                <Download className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const svg = buildTreePosterSvg(layout, lang)
                  printPosterAsPdf(svg, `${t('brand')} — ${t('posterPdf')}`, lang)
                }}
                className="glass grid size-9 sm:size-10 place-items-center rounded-full text-ink hover:border-gold/50 shadow-md"
                aria-label={t('posterPdf')}
                title={t('posterPdf')}
              >
                <Printer className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Top Banner when an edge kind is highlighted across the tree */}
          {activeLegendKind && (
            <div className="glass pointer-events-auto absolute top-4 inset-x-0 mx-auto w-fit max-w-[90%] rounded-full px-4 py-2 text-center text-xs text-ink flex items-center gap-3 shadow-2xl border border-gold/40 z-30 backdrop-blur-md animate-fade-in">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <Sparkles className="size-3.5 text-gold animate-spin-slow" />
                <span>
                  {t('edgeHighlightActive')}: <strong className="text-gold font-semibold">{t(KIND_STRING_KEY[activeLegendKind])}</strong> ({highlightedCount} {t('legendLines')})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegendKind(null)}
                className="ms-1.5 rounded-full bg-white/10 hover:bg-white/20 px-2 py-0.5 text-[0.65rem] font-medium text-ink transition-colors flex items-center gap-1 cursor-pointer"
                title={t('clearHighlight')}
              >
                <X className="size-3" />
                <span>{t('clearHighlight')}</span>
              </button>
            </div>
          )}

          {/* Interactive Edge Floating Relationship Card */}
          {activeEdgeInfo && (
            <div className="glass-strong pointer-events-auto absolute top-4 end-4 z-30 w-80 max-w-[calc(100vw-2rem)] rounded-2xl p-4 shadow-2xl border border-white/15 backdrop-blur-xl animate-fade-in">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                    style={{ backgroundColor: EDGE_KIND_COLOR[activeEdgeInfo.kind], color: EDGE_KIND_COLOR[activeEdgeInfo.kind] }}
                  />
                  <span className="text-[0.7rem] font-bold uppercase tracking-wider text-ink">
                    {t(KIND_STRING_KEY[activeEdgeInfo.kind])}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEdge(null)
                    setHoveredEdge(null)
                  }}
                  className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink transition-colors cursor-pointer"
                  aria-label={t('close')}
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Connected persons */}
              <div className="mt-3 flex items-center justify-between gap-2 text-xs bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                <button
                  type="button"
                  onClick={() => jumpToPerson(activeEdgeInfo.from.id)}
                  className="text-start hover:text-gold transition-colors font-medium text-ink min-w-0 flex-1 cursor-pointer"
                >
                  <span className="block truncate">{q(pick(activeEdgeInfo.from.name))}</span>
                  <span className="ar-name block text-xs text-gold truncate">{activeEdgeInfo.from.name.ar}</span>
                </button>
                <span className="text-ink-3 text-xs shrink-0 px-1">➔</span>
                <button
                  type="button"
                  onClick={() => jumpToPerson(activeEdgeInfo.to.id)}
                  className="text-end hover:text-gold transition-colors font-medium text-ink min-w-0 flex-1 cursor-pointer"
                >
                  <span className="block truncate">{q(pick(activeEdgeInfo.to.name))}</span>
                  <span className="ar-name block text-xs text-gold truncate">{activeEdgeInfo.to.name.ar}</span>
                </button>
              </div>

              {/* Scripture & Hadith Reference Chips */}
              {activeEdgeInfo.refs && activeEdgeInfo.refs.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {activeEdgeInfo.refs.map((r) => (
                    <RefChip key={r} r={r} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Interactive Legend Toggle Pill (hidden while a person's panel is open, which would cover it) */}
          {!sel && (
          <button
            type="button"
            onClick={() => setShowLegend((s) => !s)}
            className={`glass pointer-events-auto absolute start-3 sm:start-5 bottom-16 sm:bottom-20 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium shadow-xl border transition-all cursor-pointer ${
              showLegend
                ? 'border-gold/60 bg-gold/20 text-gold shadow-[0_0_15px_rgba(233,198,123,0.35)]'
                : 'border-white/10 text-ink hover:border-gold/40 hover:bg-white/10'
            }`}
            aria-expanded={showLegend}
            title={t('legend')}
          >
            <Layers className="size-3.5 text-gold" />
            <span>{t('legend')}</span>
            {activeLegendKind && (
              <span className="size-2 rounded-full bg-gold animate-ping" />
            )}
          </button>
          )}

          {/* Specific Categorized Interactive Legend Card */}
          {showLegend && !sel && (
            <div
              className="glass-strong pointer-events-auto absolute start-3 sm:start-5 bottom-28 sm:bottom-32 z-20 w-80 max-w-[calc(100vw-2rem)] max-h-[65vh] overflow-y-auto rounded-2xl p-3.5 text-xs text-ink-2 shadow-2xl backdrop-blur-xl border border-gold/30 no-scrollbar animate-fadeIn"
            >
              <div className="mb-2 font-bold text-ink text-[0.8rem] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Layers className="size-3.5 text-gold" />
                  {t('legend')}
                </span>
                <div className="flex items-center gap-2">
                  {activeLegendKind && (
                    <button
                      type="button"
                      onClick={() => setActiveLegendKind(null)}
                      className="text-[0.65rem] text-gold-2 hover:text-gold underline cursor-pointer"
                    >
                      {t('clearHighlight')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowLegend(false)}
                    className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink cursor-pointer"
                    aria-label={t('close')}
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              </div>

            {/* Lineage & Marriage */}
            <div className="space-y-1 pb-2 border-b border-white/5">
              <span className="text-[0.65rem] font-semibold text-gold tracking-wider uppercase block mb-1">
                {t('legendLineage')}
              </span>

              {/* Parent & Child */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'parent' ? null : 'parent'))}
                onPointerEnter={() => setHoveredLegendKind('parent')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'parent'
                    ? 'bg-gold/20 ring-1.5 ring-gold text-ink shadow-[0_0_12px_rgba(233,198,123,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="var(--color-lvl-quran)" strokeWidth="2.5" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-ink">{t('linkParent')}</span>
                </div>
                {activeKind === 'parent' && <Sparkles className="size-3 text-gold shrink-0 animate-pulse" />}
              </button>

              {/* Descendant */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'descendant' ? null : 'descendant'))}
                onPointerEnter={() => setHoveredLegendKind('descendant')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'descendant'
                    ? 'bg-gold/20 ring-1.5 ring-gold text-ink shadow-[0_0_12px_rgba(233,198,123,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="var(--color-lvl-tradition)" strokeWidth="2" strokeDasharray="6 5" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-ink-2">{t('linkDescendant')}</span>
                </div>
                {activeKind === 'descendant' && <Sparkles className="size-3 text-gold shrink-0 animate-pulse" />}
              </button>

              {/* Spouse / Marriage */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'spouse' ? null : 'spouse'))}
                onPointerEnter={() => setHoveredLegendKind('spouse')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'spouse'
                    ? 'bg-rose-500/20 ring-1.5 ring-rose-500 text-rose-200 shadow-[0_0_12px_rgba(230,57,70,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="#e63946" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="15" cy="3" r="2.5" fill="#e63946" stroke="#ffffff" strokeWidth="0.8" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-rose-300">{t('linkSpouse')}</span>
                </div>
                {activeKind === 'spouse' && <Sparkles className="size-3 text-rose-400 shrink-0 animate-pulse" />}
              </button>
            </div>

            {/* Specific Lateral Arcs */}
            <div className="space-y-1 pt-2 pb-2 border-b border-white/5">
              <span className="text-[0.65rem] font-semibold text-sky-400 tracking-wider uppercase block mb-1">
                {t('legendBonds')}
              </span>

              {/* Sibling */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'sibling' ? null : 'sibling'))}
                onPointerEnter={() => setHoveredLegendKind('sibling')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'sibling'
                    ? 'bg-sky-500/20 ring-1.5 ring-sky-400 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-sky-300">{t('linkSibling')}</span>
                </div>
                {activeKind === 'sibling' && <Sparkles className="size-3 text-sky-400 shrink-0 animate-pulse" />}
              </button>

              {/* Cousin */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'cousin' ? null : 'cousin'))}
                onPointerEnter={() => setHoveredLegendKind('cousin')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'cousin'
                    ? 'bg-purple-500/20 ring-1.5 ring-purple-400 text-purple-200 shadow-[0_0_12px_rgba(192,132,252,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="#c084fc" strokeWidth="2" strokeDasharray="2 4" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-purple-300">{t('linkCousin')}</span>
                </div>
                {activeKind === 'cousin' && <Sparkles className="size-3 text-purple-400 shrink-0 animate-pulse" />}
              </button>

              {/* Guardian */}
              <button
                type="button"
                onClick={() => setActiveLegendKind((k) => (k === 'guardian' ? null : 'guardian'))}
                onPointerEnter={() => setHoveredLegendKind('guardian')}
                onPointerLeave={() => setHoveredLegendKind(null)}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                  activeKind === 'guardian'
                    ? 'bg-emerald-500/20 ring-1.5 ring-emerald-400 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.35)]'
                    : 'hover:bg-white/5 text-ink-2'
                }`}
                title={t('legendHighlightTip')}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                    <line x1="0" y1="3" x2="30" y2="3" stroke="#34d399" strokeWidth="2" strokeDasharray="7 3 2 3" />
                  </svg>
                  <span className="text-[0.7rem] font-medium truncate text-lvl-hadith">{t('linkGuardian')}</span>
                </div>
                {activeKind === 'guardian' && <Sparkles className="size-3 text-lvl-hadith shrink-0 animate-pulse" />}
              </button>

              {/* Nephew (Ibrahim and Lut) and possible relations (Ayyub and Dhul-Kifl) */}
              {(['nephew', 'possible'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActiveLegendKind((cur) => (cur === k ? null : k))}
                  onPointerEnter={() => setHoveredLegendKind(k)}
                  onPointerLeave={() => setHoveredLegendKind(null)}
                  className={`w-full flex items-center justify-between gap-2 px-2 py-1 rounded-xl transition-all text-start cursor-pointer ${
                    activeKind === k ? 'bg-white/10 ring-1 ring-white/40 text-ink' : 'hover:bg-white/5 text-ink-2'
                  }`}
                  title={t('legendHighlightTip')}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <svg width="30" height="6" aria-hidden="true" className="shrink-0">
                      <line x1="0" y1="3" x2="30" y2="3" stroke={EDGE_KIND_COLOR[k]} strokeWidth="2" strokeDasharray={k === 'nephew' ? '9 4' : '2 6'} />
                    </svg>
                    <span className="text-[0.7rem] font-medium truncate" style={{ color: EDGE_KIND_COLOR[k] }}>{t(KIND_STRING_KEY[k])}</span>
                  </div>
                  {activeKind === k && <Sparkles className="size-3 shrink-0 animate-pulse" style={{ color: EDGE_KIND_COLOR[k] }} />}
                </button>
              ))}
            </div>

            {/* Tip */}
            <p className="mt-2 text-[0.62rem] text-ink-3 italic leading-tight">
              {t('legendHighlightTip')}
            </p>

            {/* Level Chips */}
            <div className="mt-2 flex flex-wrap gap-1">
              <LevelChip level="quran" />
              <LevelChip level="hadith" />
              <LevelChip level="tradition" />
              <LevelChip level="disputed" />
            </div>
          </div>
        )}

        {!sel && !showLegend && (
          <p className="glass pointer-events-none absolute inset-x-0 bottom-28 sm:bottom-32 mx-auto w-fit max-w-[90%] rounded-full px-4 py-1.5 text-center text-xs text-ink-2 z-10 animate-fadeIn">
            {t('traceHint')}
          </p>
        )}

          {/* Side Drawer Inspector */}
          {sel && (
            <aside
              aria-live="polite"
              className="glass-strong absolute inset-x-2 bottom-2 z-30 max-h-[60%] overflow-y-auto rounded-3xl p-5 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-6 sm:max-h-none sm:w-[26rem]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[0.65rem] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-gold">
                      {sel.kind === 'prophet' ? t('navTree') : sel.kind === 'spouse' ? t('showWives') : sel.kind === 'child' ? t('showChildren') : t('showExtendedFamily')}
                    </span>
                    {sel.ululAzm && <span className="text-[0.65rem] text-gold">{t('ululBadge')}</span>}
                  </div>
                  <p className="ar-name gold-text text-4xl font-bold">{sel.name.ar}</p>
                  <p className="mt-1 text-lg text-ink">
                    <SubName p={sel} />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 hover:bg-white/10"
                  aria-label={t('close')}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              {sel.title && <FactText fact={sel.title} className="mt-4 text-sm" />}

              {/* Revealed Holy Scripture Card */}
              {(() => {
                const scriptureBook = SCRIPTURES_BY_PROPHET.get(sel.id)
                if (!scriptureBook) return null
                return (
                  <div className="mt-4 rounded-2xl border border-gold/35 bg-gradient-to-br from-gold/10 via-night-3/40 to-night/60 p-3.5 shadow-xl text-xs">
                    <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-gold/20">
                      <div className="flex items-center gap-1.5 font-semibold text-gold uppercase tracking-wider text-[11px]">
                        <BookOpen className="size-3.5 text-gold" />
                        <span>{tx(lang, 'Revealed Scripture', 'Livre Céleste Révélé', 'الكتاب السماوي المنزل', 'Escritura revelada')}</span>
                      </div>
                      <span className="rounded-full px-2 py-0.5 text-[10px] font-mono bg-gold/20 text-gold-2 border border-gold/30">
                        {scriptureBook.id === 'quran'
                          ? tx(lang, '1 Preserved Text', '1 texte préservé', 'نص موحد محفوظ', '1 texto preservado')
                          : `${scriptureBook.versionsCount} ${tx(lang, 'traditions', 'traditions', 'روايات ومخطوطات', 'tradiciones')}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative size-14 shrink-0 rounded-xl overflow-hidden border border-gold/40 shadow-md bg-night/40">
                        <img
                          src={`${import.meta.env.BASE_URL}scriptures/${scriptureBook.id}.png`}
                          alt={scriptureBook.transliteration}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gold-2 text-base truncate">{scriptureBook.title.ar}</h4>
                        <p className="text-xs text-gold/80 font-sans truncate">{q(pick(scriptureBook.title))}</p>
                        <div className="mt-1 flex items-center gap-2 text-[10px] text-ink-2 font-mono">
                          <span>{q(pick(scriptureBook.originalLanguage))}</span>
                          <span>•</span>
                          <span>{q(pick(scriptureBook.revealedEra))}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBookId(scriptureBook.id)
                        setShowScripturesModal(true)
                      }}
                      className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold/30 to-gold-3/30 hover:from-gold/40 hover:to-gold-3/40 border border-gold/50 py-2 px-3 text-xs font-semibold text-gold-2 hover:text-ink transition-all shadow-sm cursor-pointer"
                    >
                      <BookOpen className="size-3.5 text-gold" />
                      <span>{tx(lang, 'Explore Textual History & Manuscripts', 'Explorer les Manuscrits & Versions', 'تصفح دراسة المخطوطات والنسخ', 'Explorar la historia del texto y sus manuscritos')}</span>
                      <ArrowRight className="size-3 rtl:rotate-180" />
                    </button>
                  </div>
                )
              })()}

              {/* Parents (Father & Mother) */}
              {sel.parents && (
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <p className="font-semibold text-ink-3 mb-1.5 uppercase tracking-wider">{t('family')}</p>
                  {sel.parents.father && (
                    <div className="mb-1">
                      <span className="text-gold font-medium">{t('father')}: </span>
                      <FactText fact={sel.parents.father} />
                    </div>
                  )}
                  {sel.parents.mother && (
                    <div className="mb-1">
                      <span className="text-gold font-medium">{t('mother')}: </span>
                      <FactText fact={sel.parents.mother} />
                    </div>
                  )}
                  {sel.parents.fosterMother && (
                    <div>
                      <span className="text-gold font-medium">{t('fosterMother')}: </span>
                      <FactText fact={sel.parents.fosterMother} />
                    </div>
                  )}
                </div>
              )}

              {/* Spouses */}
              {sel.spouses && sel.spouses.length > 0 && (
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <p className="font-semibold text-rose-300 mb-1.5 uppercase tracking-wider">{t('showWives')}</p>
                  <div className="space-y-1">
                    {sel.spouses.map((sp, idx) => (
                      <FactText key={idx} fact={sp} />
                    ))}
                  </div>
                </div>
              )}

              {/* Children */}
              {sel.allChildren && sel.allChildren.length > 0 && (
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <p className="font-semibold text-sky-300 mb-1.5 uppercase tracking-wider">{t('showChildren')}</p>
                  <div className="space-y-1">
                    {sel.allChildren.map((ch, idx) => (
                      <FactText key={idx} fact={ch} />
                    ))}
                  </div>
                </div>
              )}

              {/* Dates & Lifespan */}
              {sel.dates && (
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-semibold text-gold mb-1.5 uppercase tracking-wider">
                    <Calendar className="size-3.5" aria-hidden="true" />
                    <span>{t('dates')}</span>
                  </div>
                  {sel.dates.hijriBorn && (
                    <p className="text-ink-2">
                      <span className="text-gold">{t('born')}: </span>
                      <span className="font-mono font-medium">{formatBirthDeath(sel.dates.hijriBorn, sel.dates.gregorianBorn, lang)}</span>
                    </p>
                  )}
                  {sel.dates.hijriDied && (
                    <p className="text-ink-2">
                      <span className="text-gold">{t('died')}: </span>
                      <span className="font-mono font-medium">{formatBirthDeath(sel.dates.hijriDied, sel.dates.gregorianDied, lang)}</span>
                    </p>
                  )}
                  {sel.dates.born && !sel.dates.hijriBorn && <FactText fact={sel.dates.born} />}
                </div>
              )}

              {/* Life Events Milestone Quick Preview */}
              {sel.events && sel.events.length > 0 && (
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gold mb-1.5 uppercase tracking-wider">
                    <span>{t('lifeEvents')}</span>
                    <span className="text-[0.65rem] opacity-75">{t('eventsCount', { n: sel.events.length })}</span>
                  </div>
                  <ul className="space-y-1 text-ink-2">
                    {sel.events.slice(0, 3).map((ev) => (
                      <li key={ev.id} className="flex items-start gap-1.5">
                        <span className="text-gold font-bold">·</span>
                        <span>{q(pick(ev.title))}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {sel.sentTo && (
                <div className="mt-3 text-xs">
                  <p className="mb-1 font-semibold text-ink-3 uppercase">{t('sentTo')}</p>
                  <FactText fact={sel.sentTo} />
                </div>
              )}

              {selLink && (
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                  <p className="text-ink-3">
                    {q(pick(byId.get(selLink.from)!.name))} → {q(pick(sel.name))}
                  </p>
                  {selLink.note && <p className="mt-1 text-ink-2">{q(pick(selLink.note))}</p>}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <LevelChip level={selLink.l} />
                    <Refs refs={selLink.r} />
                  </div>
                </div>
              )}

              {sel.kind === 'prophet' && (
                <A href={`/peoples/prophets#${sel.id}`} className="mt-3 inline-flex items-center gap-1.5 text-xs text-gold underline-offset-4 hover:underline">
                  <GitBranch className="size-3.5" aria-hidden="true" /> {tx(lang, 'Where he came from: people, lineage, land', 'D’où il venait : peuple, lignée, terre', 'أصله: قومه ونسبه وأرضه', 'De dónde venía: pueblo, linaje, tierra')}
                </A>
              )}
              <A href={hrefOf({ name: 'person', id: sel.id })} className="btn btn-gold mt-5 w-full justify-center">
                {t('openProfile')} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </A>
            </aside>
          )}

          {/* Bottom Floating Time-Space Epoch Ruler */}
          <div className={`absolute inset-x-2 sm:inset-x-6 bottom-3 sm:bottom-5 z-10 justify-center pointer-events-none ${sel ? 'hidden' : 'flex'}`}>
            <div className="glass pointer-events-auto flex max-w-[calc(100vw-1.5rem)] sm:max-w-fit items-center gap-1.5 overflow-x-auto rounded-full p-1.5 shadow-2xl border border-gold/30 bg-night-surface/95 backdrop-blur-md scrollbar-none">
              <div className="flex shrink-0 items-center gap-1.5 ps-2.5 pe-1 text-xs font-semibold text-gold">
                <Clock className="size-3.5" />
                <span className="hidden sm:inline">{tx(lang, 'Epochs:', 'Époques :', 'العصور الزمانية:', 'Épocas:')}</span>
              </div>
              {TREE_EPOCHS.map((ep) => {
                const active = selected && lineage(selected).includes(ep.target)
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => jumpToEpoch(ep.target)}
                    className={`group flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs whitespace-nowrap transition-all ${
                      active
                        ? 'bg-gold text-night font-bold shadow-[0_0_12px_rgba(233,198,123,0.5)]'
                        : 'text-ink-2 hover:bg-white/10 hover:text-ink'
                    }`}
                    title={`${ep.label[lang]} (${ep.dates[lang]})`}
                  >
                    <span className="font-medium">{ep.label[lang]}</span>
                    <span className={`text-[0.65rem] opacity-75 ${active ? 'text-night font-bold' : 'text-gold-2 font-mono'}`}>
                      {ep.dates[lang]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}
      {mini && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
      )}
      {showPreAdamModal && (
        <TreePreAdamModal
          onClose={() => {
            setShowPreAdamModal(false)
            setSelectedPreAdamEntity(null)
          }}
          initialEntityId={selectedPreAdamEntity}
        />
      )}
      {showScripturesModal && (
        <ScripturesModal
          initialBookId={selectedBookId}
          onClose={() => setShowScripturesModal(false)}
          onSelectPerson={(pid) => {
            select(pid)
          }}
        />
      )}
    </div>
  )
}

function TreePreAdamModal({ onClose, initialEntityId }: { onClose: () => void; initialEntityId?: string | null }) {
  const { pick, lang } = useI18n()
  const [selectedEntity, setSelectedEntity] = useState<PreAdamEntity | null>(() =>
    initialEntityId ? PRE_ADAM_ENTITIES.find((e) => e.id === initialEntityId) ?? null : null
  )
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-night/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col max-h-[90vh] w-full max-w-4xl rounded-3xl border border-gold/40 bg-night-2 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Sticky Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 sm:px-8 py-5 shrink-0 bg-night-surface/95 backdrop-blur-xl z-10">
          <div className="flex items-start gap-3.5 pe-4">
            <div className="size-11 sm:size-12 rounded-2xl bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0 shadow-inner">
              <Flame className="size-5 sm:size-6 text-gold animate-pulse" />
            </div>
            <div>
              <span className="text-[0.68rem] font-bold uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-0.5 rounded-full border border-gold/25">
                {tx(lang, 'Primordial Prologue', 'Prologue', 'فصل تمهيدي في شجرة الأنبياء', 'Prólogo')}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-ink mt-1">
                {tx(lang, 'Before Adam: angels, Iblis, jinn, and the reports of Hinn, Binn & Nasnas', 'Avant Adam : anges, Iblis, djinns, et récits sur les Hinn, Binn et Nasnas', 'ما قبل آدم: الملائكة، وإبليس، والجن، وأخبار الحن والبن والنسناس', 'Antes de Adán: ángeles, Iblís, genios, y relatos sobre los Hinn, Binn y Nasnas')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/5 p-2 text-ink-2 hover:bg-white/15 hover:text-ink cursor-pointer shrink-0 transition-colors"
            aria-label={tx(lang, 'Close', 'Fermer', 'إغلاق', 'Cerrar')}
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable Body with Custom Gold Scrollbar */}
        <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6 flex-1">
          <p className="text-xs sm:text-sm text-ink-2 leading-relaxed bg-white/[0.02] p-4 rounded-2xl border border-white/5">
            {tx(lang, 'Prophet Adam (peace be upon him) is the Father of Humankind, created directly from clay. Angels were created from light, and the jinn and Iblis from fire (Muslim 2996, Qur’an 15:27). The reports of Hinn, Binn and Nasnas come from old chronicles and the Isra’iliyyat, and are not established.', 'Le prophète Adam (paix sur lui) est le père de l’humanité, créé directement d’argile. Les anges furent créés de lumière, les djinns et Iblis de feu (Muslim 2996, Coran 15:27). Les récits sur les Hinn, Binn et Nasnas viennent de chroniques anciennes et des Isra’iliyyat, et ne sont pas établis.', 'آدم عليه السلام أبو البشر، خُلق مستقلًا من طين. وثبت في القرآن والسنة الصحيحة خلق الملائكة من نور وسجودهم لآدم، وخلق الجان وإبليس من نار (مسلم 2996، القرآن 15:27). أما أخبار الحن والبن والنسناس فمن كتب التاريخ القديمة والإسرائيليات، ولا تثبت.', 'El profeta Adán (la paz sea con él) es el padre de la humanidad, creado directamente de arcilla. Los ángeles fueron creados de luz, los genios e Iblís de fuego (Muslim 2996, Corán 15:27). Los relatos sobre los Hinn, Binn y Nasnas vienen de crónicas antiguas y de las Isra’iliyyat, y no están establecidos.')}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
          {PRE_ADAM_ENTITIES.map((entity) => {
            const isSelected = selectedEntity?.id === entity.id
            return (
              <div
                key={entity.id}
                onClick={() => setSelectedEntity(isSelected ? null : entity)}
                className={`rounded-2xl border p-5 transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'border-gold bg-gold/[0.08] shadow-[0_0_20px_rgba(233,198,123,0.25)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-gold/40 hover:bg-white/[0.06]'
                }`}
              >
                <div>
                  {/* Clean Non-Squashing Header */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.68rem] font-mono font-medium text-gold-2 bg-gold/10 px-2 py-0.5 rounded border border-gold/25 inline-flex items-center gap-1">
                        <Sparkles className="size-2.5 text-gold" />
                        <span>{q(pick(entity.era))}</span>
                      </span>
                      <span className="text-[0.65rem] font-mono text-ink-3">
                        {entity.id === 'angels'
                          ? (tx(lang, 'Created from Light', 'Créés de lumière', 'خلق من نور', 'Creados de luz'))
                          : entity.id === 'iblis'
                          ? (tx(lang, 'Azazil / Satan (Fire)', 'Azazil / Satan (feu)', 'عزازيل / إبليس (نار)', 'Azazil / Satanás (fuego)'))
                          : entity.id === 'jinn'
                          ? (tx(lang, 'Smokeless Fire', 'Feu sans fumée', 'مارج من نار', 'Fuego sin humo'))
                          : (tx(lang, 'Ancient Race', 'Peuple ancien', 'أمم سابقة', 'Pueblo antiguo'))}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-ink text-lg group-hover:text-gold transition-colors leading-snug">
                        {q(pick(entity.name))}
                      </h3>
                      <p className="text-xs text-gold-2/80 font-medium mt-1 leading-relaxed">{q(pick(entity.subTitle))}</p>
                    </div>
                  </div>

                  <div className="my-3 rounded-xl bg-night-3/70 p-3 border border-white/5">
                    <p className="text-xs text-ink-2 leading-relaxed">
                      {q(pick(entity.summary))}
                      {entity.caution && <span className="mt-2 block rounded-lg border border-lvl-disputed/40 bg-lvl-disputed/10 p-2 text-lvl-disputed">{q(pick(entity.caution))}</span>}
                    </p>
                  </div>

                  <div className="text-[0.72rem] text-ink-3 space-y-1">
                    <p><strong className="text-gold/90">{tx(lang, 'Nature:', 'Nature :', 'طبيعة الخلق:', 'Naturaleza:')}</strong> {q(pick(entity.nature))}</p>
                    {entity.scientificCorrelation && (
                      <p><strong className="text-sky-300">{tx(lang, 'Modern comparison (speculative):', 'Rapprochement moderne (spéculatif) :', 'ربط معاصر (تخمين لا يثبت):', 'Vínculo moderno (especulativo):')}</strong> {q(pick(entity.scientificCorrelation))}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <LevelChip level={entity.level} />
                    <Refs refs={entity.quranRefs} />
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs font-medium text-gold hover:text-gold-2 transition-colors cursor-pointer"
                  >
                    <BookOpen className="size-3.5" />
                    <span>{isSelected ? (tx(lang, 'Collapse', 'Replier', 'إغلاق الأدلة', 'Plegar')) : (tx(lang, 'Scholarly Sources', 'Sources savantes', 'أقوال العلماء والمصادر', 'Fuentes académicas'))}</span>
                  </button>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-gold/20 space-y-3 animate-fadeIn">
                    <div className="rounded-xl bg-night/40 p-3.5 border border-gold/20">
                      <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Info className="size-3.5" />
                        <span>{tx(lang, 'Theological & Historical Detail:', 'Détail théologique et historique :', 'التفصيل العقدي والتاريخي:', 'Detalle teológico e histórico:')}</span>
                      </h4>
                      <p className="text-xs text-ink leading-relaxed">
                        {q(pick(entity.detailedDescription))}
                      </p>
                    </div>

                    {entity.scholarlySources.map((s, idx) => (
                      <div key={idx} className="rounded-xl bg-white/[0.02] p-3 border border-white/10">
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-gold mb-1">
                          <span>{q(pick(s.author))}</span>
                          <span className="text-[0.68rem] text-ink-3 italic">{q(pick(s.work))}</span>
                        </div>
                        <blockquote className="text-xs text-ink-2 italic border-s-2 border-gold/40 ps-2.5 my-1">
                          {q(pick(s.citation))}
                        </blockquote>
                      </div>
                    ))}

                    <div className="rounded-xl bg-gold/10 p-3 border border-gold/20 text-xs text-ink-2 leading-relaxed">
                      <strong className="text-gold block mb-1">{tx(lang, 'Creed & Theological Note:', 'Note de croyance :', 'الخلاصة الإيمانية:', 'Nota de creencia:')}</strong>
                      {q(pick(entity.theologicalContext))}
                    </div>

                    {/* Famous Archangels in Quran & Sunnah & How They Look */}
                    {entity.famousAngels && entity.famousAngels.length > 0 && (
                      <div className="space-y-3 pt-3 border-t border-gold/20">
                        <div className="rounded-xl bg-gradient-to-r from-sky-500/20 via-gold/15 to-transparent p-3.5 border border-sky-400/30">
                          <h4 className="text-xs font-bold text-sky-200 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                            <Sparkles className="size-3.5 text-gold" />
                            <span>
                              {tx(lang, 'Great Archangels in the Qur’an & Sunnah & How They Look', 'Les grands anges dans le Coran et la Sunna, et leur description', 'أشهر الملائكة في القرآن والسنة وما ورد في هيئاتهم', 'Los grandes ángeles en el Corán y la Sunna, y su descripción')}
                            </span>
                          </h4>
                          <p className="text-[0.72rem] text-ink-2">
                            {tx(lang, 'Their celestial duties and authentic descriptions in Prophetic traditions.', 'Leurs fonctions et leurs descriptions authentiques dans la tradition prophétique.', 'بيان وظائفهم الكونية وأوصاف خلقهم العظيم وهيئاتهم الثابتة في النصوص النبوية الشريفة', 'Sus funciones y sus descripciones auténticas en la tradición profética.')}
                          </p>
                        </div>

                        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pe-1">
                          {entity.famousAngels.map((angel) => (
                            <div
                              key={angel.id}
                              className="rounded-xl bg-night/60 p-3.5 border border-white/10 hover:border-gold/40 transition-colors"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-gold">
                                    {q(pick(angel.name))}
                                  </span>
                                  <span className="text-[0.65rem] text-gold-3">
                                    {angel.arabicHonorific}
                                  </span>
                                </div>
                                <span className="font-mono text-[0.65rem] text-sky-300 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-400/25">
                                  {angel.quranRefs.join(', ')}
                                </span>
                              </div>

                              <p className="text-xs text-ink-2 mb-2 font-medium">
                                <strong className="text-ink">
                                  {tx(lang, 'Celestial Duty: ', 'Fonction : ', 'الوظيفة والتكليف: ', 'Función: ')}
                                </strong>
                                {q(pick(angel.role))}
                              </p>

                              <div className="rounded-lg bg-white/[0.04] p-2.5 border border-white/5 text-[0.73rem] text-ink leading-relaxed">
                                <strong className="text-gold block mb-1">
                                  {tx(lang, 'Appearance in Qur’an & Sunnah (How They Look):', 'Description dans le Coran et la Sunna :', 'الهيئة كما وردت في القرآن والسنة:', 'Descripción en el Corán y la Sunna:')}
                                </strong>
                                {q(pick(angel.appearance))}
                              </div>

                              <div className="mt-2 text-[0.65rem] text-ink-3">
                                <strong>{tx(lang, 'Sources: ', 'Sources : ', 'المصادر والحديث: ', 'Fuentes: ')}</strong>
                                {angel.hadithRefs.join(' · ')}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
