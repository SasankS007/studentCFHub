import { useEffect, useRef, useState } from 'react'
import InfoBlocks from '../components/info/InfoBlocks'
import { fairFacts, infoGroups, infoSections } from '../data/studentInfo'
import type { InfoImage } from '../data/studentInfo'
import { ArrowRightIcon, CloseIcon } from '../components/icons'

export default function StudentInfo() {
  const [activeId, setActiveId] = useState(infoSections[0].id)
  const [zoomed, setZoomed] = useState<InfoImage | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const previousId = useRef(activeId)

  const activeIndex = Math.max(
    infoSections.findIndex((s) => s.id === activeId),
    0,
  )
  const active = infoSections[activeIndex]
  const previous = infoSections[activeIndex - 1]
  const next = infoSections[activeIndex + 1]

  useEffect(() => {
    if (previousId.current === activeId) return
    previousId.current = activeId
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
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h1 className="fair-serif max-w-xl text-4xl leading-[1.15] text-[#1c1c1c] md:text-5xl">
              Everything You Need for the Fair
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5c5c5c]">
              Bring your A&amp;M ID, dress professionally, and plan which companies you want to meet.
            </p>
          </div>
          <dl className="divide-y divide-black/10 border-y border-black/10">
            {fairFacts.map((fact) => (
              <div key={fact.label} className="py-3">
                <dt className="fair-label">{fact.label}</dt>
                <dd className="mt-1 text-sm text-[#1c1c1c]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-10 md:px-6 lg:grid-cols-[220px_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <label className="lg:hidden">
            <span className="fair-label mb-1.5 block">Jump to section</span>
            <select
              value={activeId}
              onChange={(e) => setActiveId(e.target.value)}
              className="fair-select"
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
            <p className="fair-label mb-3">On this page</p>
            {infoGroups.map((group) => (
              <div key={group} className="mb-5">
                <p className="mb-1 text-sm text-[#8a8a8a]">{group}</p>
                {infoSections
                  .filter((s) => s.group === group)
                  .map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveId(s.id)}
                      className={`block w-full border-l-2 py-1 pl-3 text-left text-sm ${
                        activeId === s.id
                          ? 'border-maroon font-medium text-maroon'
                          : 'border-transparent text-[#4a4a4a] hover:text-maroon'
                      }`}
                    >
                      {s.title}
                    </button>
                  ))}
              </div>
            ))}
          </nav>
        </div>

        <div ref={contentRef} className="scroll-mt-24">
          <h2 className="fair-serif text-3xl text-maroon md:text-4xl">{active.title}</h2>
          {active.summary && <p className="mt-3 max-w-2xl text-[#5c5c5c]">{active.summary}</p>}

          <div className="mt-8">
            <InfoBlocks
              blocks={active.blocks}
              onZoom={setZoomed}
              onSelectSection={setActiveId}
            />
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:justify-between">
            {previous ? (
              <button
                onClick={() => setActiveId(previous.id)}
                className="flex items-center gap-2 text-left text-sm text-maroon"
              >
                <ArrowRightIcon className="h-4 w-4 rotate-180" />
                <span>
                  <span className="fair-label block">Previous</span>
                  {previous.title}
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button
                onClick={() => setActiveId(next.id)}
                className="flex items-center justify-end gap-2 text-right text-sm text-maroon"
              >
                <span>
                  <span className="fair-label block">Next</span>
                  {next.title}
                </span>
                <ArrowRightIcon className="h-4 w-4" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-full w-full max-w-lg overflow-auto"
          >
            <button
              onClick={() => setZoomed(null)}
              aria-label="Close"
              className="absolute right-2 top-2 bg-black/60 p-1.5 text-white"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <img src={zoomed.src} alt={zoomed.alt} className="w-full" />
            {zoomed.caption && (
              <p className="mt-3 text-center text-sm text-white/80">{zoomed.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
