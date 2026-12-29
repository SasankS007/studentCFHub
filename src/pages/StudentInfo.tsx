import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import InfoBlocks from '../components/info/InfoBlocks'
import { factIcons } from '../components/info/factIcons'
import { fairFacts, infoGroups, infoSections } from '../data/studentInfo'
import type { InfoImage } from '../data/studentInfo'
import { ArrowRightIcon, CloseIcon } from '../components/icons'

export default function StudentInfo() {
  const [activeId, setActiveId] = useState(infoSections[0].id)
  const [zoomed, setZoomed] = useState<InfoImage | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const firstRender = useRef(true)

  const activeIndex = Math.max(
    infoSections.findIndex((s) => s.id === activeId),
    0,
  )
  const active = infoSections[activeIndex]
  const previous = infoSections[activeIndex - 1]
  const next = infoSections[activeIndex + 1]

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activeId])

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  return (
    <div>
      <PageHeader
        eyebrow="Spring 2027 SEC Career Fair"
        title="Student Info"
        description="Everything you need for the fair: dates, dress code, the shuttle, the Career Closet, and who to ask when you are stuck."
      />

      {/* Quick facts */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto grid max-w-content grid-cols-1 divide-y divide-black/5 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:px-6 lg:grid-cols-4">
          {fairFacts.map((fact) => {
            const Icon = factIcons[fact.icon]
            return (
              <div key={fact.label} className="flex items-start gap-3 px-1 py-5 sm:px-4">
                <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-maroon/60" />
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-gray-500">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-maroon-deep">{fact.value}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-[250px_1fr]">
        {/* Section picker */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <label className="lg:hidden">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
              Jump to section
            </span>
            <select
              value={activeId}
              onChange={(e) => setActiveId(e.target.value)}
              className="w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm focus:border-maroon/40 focus:outline-none"
            >
              {infoGroups.map((group) => (
                <optgroup key={group} label={group}>
                  {infoSections
                    .filter((s) => s.group === group)
                    .map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>

          <nav className="hidden lg:block">
            <Card className="p-2">
              {infoGroups.map((group) => (
                <div key={group} className="mb-1 last:mb-0">
                  <p className="px-3 pb-1 pt-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gray-400">
                    {group}
                  </p>
                  {infoSections
                    .filter((s) => s.group === group)
                    .map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveId(s.id)}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                          activeId === s.id
                            ? 'bg-maroon text-cream'
                            : 'text-gray-700 hover:bg-cream-100'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                </div>
              ))}
            </Card>
          </nav>
        </div>

        {/* Active section */}
        <div ref={contentRef} className="scroll-mt-20 space-y-6">
          <Card className="p-6 md:p-8">
            <Badge tone="maroon" className="mb-3">
              {active.group}
            </Badge>
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep md:text-3xl">
              {active.title}
            </h2>
            {active.summary && <p className="mt-2 text-gray-500">{active.summary}</p>}

            <div className="mt-6">
              <InfoBlocks
                blocks={active.blocks}
                onZoom={setZoomed}
                onSelectSection={setActiveId}
              />
            </div>
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row">
            {previous && (
              <button
                onClick={() => setActiveId(previous.id)}
                className="flex flex-1 items-center gap-3 rounded-xl border border-black/5 bg-white p-4 text-left shadow-card transition hover:border-maroon/20"
              >
                <ArrowRightIcon className="h-4 w-4 flex-shrink-0 rotate-180 text-maroon/50" />
                <span>
                  <span className="block text-xs uppercase tracking-wide text-gray-500">
                    Previous
                  </span>
                  <span className="text-sm font-medium text-maroon-deep">{previous.title}</span>
                </span>
              </button>
            )}
            {next && (
              <button
                onClick={() => setActiveId(next.id)}
                className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-black/5 bg-white p-4 text-left shadow-card transition hover:border-maroon/20"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wide text-gray-500">Next</span>
                  <span className="text-sm font-medium text-maroon-deep">{next.title}</span>
                </span>
                <ArrowRightIcon className="h-4 w-4 flex-shrink-0 text-maroon/50" />
              </button>
            )}
          </div>
        </div>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.caption ?? zoomed.alt}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-full w-full max-w-lg overflow-auto"
          >
            <button
              onClick={() => setZoomed(null)}
              aria-label="Close"
              className="absolute right-2 top-2 rounded-full bg-maroon-deep/70 p-1.5 text-cream transition hover:bg-maroon-deep"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <img src={zoomed.src} alt={zoomed.alt} className="w-full rounded-xl" />
            {zoomed.caption && (
              <p className="mt-3 text-center text-sm text-cream/80">{zoomed.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
