import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { booths, floorPlan, placeholderNotice, type Booth } from '../data/boothMap'

export default function BoothMap() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeBooth = booths.find((booth) => booth.id === activeId) ?? null
  const assignedCount = booths.filter((booth) => booth.companyName).length

  return (
    <div>
      <PageHeader
        title="Booth Map"
        description="A base floor layout with placeholder booth slots. The real floor plan and booth assignments can be dropped in later."
        facts={[
          { label: 'Booths', value: String(booths.length) },
          { label: 'Sample assignments', value: `${assignedCount} of ${booths.length}` },
        ]}
      />

      <div className="mx-auto max-w-content px-4 py-10 md:px-6">
        <p role="status" className="border-y border-black/10 py-4 text-sm text-[#5c5c5c]">
          {placeholderNotice}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.7fr]">
          <div>
            <h2 className="fair-serif text-2xl text-maroon">Exhibit hall</h2>
            <p className="mt-2 text-sm text-[#5c5c5c]">
              {floorPlan.imageSrc
                ? 'Booth slots are drawn on top of the floor plan image.'
                : 'Placeholder floor plan drawing. Replace it later with the real floor plan image.'}
            </p>
            <div className="mt-4">
              <FloorCanvas
                activeId={activeId}
                onSelect={(id) => setActiveId((current) => (current === id ? null : id))}
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#5c5c5c]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 border border-maroon/40 bg-maroon/15" />
                Assigned placeholder
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 border border-dashed border-gray-400 bg-white" />
                Unassigned booth
              </span>
            </div>
          </div>

          <div>
            {activeBooth ? (
              <BoothDetail booth={activeBooth} />
            ) : (
              <div>
                <h2 className="fair-serif text-2xl text-maroon">Pick a booth</h2>
                <p className="mt-2 text-sm text-[#5c5c5c]">
                  Select a placeholder booth on the map to see its sample assignment.
                </p>
              </div>
            )}

            <div className="mt-6 border-t border-black/10 pt-4">
              <p className="fair-label">Placeholder booths</p>
              <ul className="mt-3 max-h-64 divide-y divide-black/10 overflow-y-auto border-y border-black/10">
                {booths.map((booth) => (
                  <li key={booth.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(booth.id)}
                      className={`flex w-full items-center justify-between py-2 text-left text-sm ${
                        activeId === booth.id ? 'font-medium text-maroon' : 'text-[#4a4a4a]'
                      }`}
                    >
                      <span>{booth.label}</span>
                      <span className="truncate pl-3 text-[#8a8a8a]">
                        {booth.companyName ?? 'Unassigned'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/companies" className="mt-6 inline-block text-sm font-medium text-maroon hover:underline">
              Browse all companies
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function BoothDetail({ booth }: { booth: Booth }) {
  return (
    <>
      <h2 className="fair-serif text-2xl text-maroon">Booth {booth.label}</h2>
      <p className="mt-1 text-sm text-[#5c5c5c]">Placeholder slot {booth.id}</p>
      <div className="mt-4 border-t border-black/10 pt-3">
        <p className="fair-label">Assignment</p>
        {booth.companyName ? (
          booth.companyId ? (
            <Link
              to={`/companies/${booth.companyId}`}
              className="mt-1 inline-block font-medium text-maroon hover:underline"
            >
              {booth.companyName}
            </Link>
          ) : (
            <p className="mt-1 font-medium text-[#1c1c1c]">{booth.companyName}</p>
          )
        ) : (
          <p className="mt-1 text-sm text-[#5c5c5c]">
            This placeholder booth has no sample assignment yet.
          </p>
        )}
      </div>
    </>
  )
}

function FloorCanvas({
  activeId,
  onSelect,
}: {
  activeId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <div
      className="relative overflow-hidden border border-black/10 bg-[#f3efe6]"
      style={{ aspectRatio: String(floorPlan.aspectRatio) }}
    >
      {floorPlan.imageSrc ? (
        <img
          src={floorPlan.imageSrc}
          alt={floorPlan.imageAlt}
          className="absolute inset-0 h-full w-full object-contain"
        />
      ) : (
        <PlaceholderFloor />
      )}

      {booths.map((booth) => {
        const assigned = Boolean(booth.companyName)
        const selected = activeId === booth.id
        return (
          <button
            key={booth.id}
            type="button"
            onClick={() => onSelect(booth.id)}
            aria-pressed={selected}
            aria-label={`Booth ${booth.label}${
              booth.companyName ? `, ${booth.companyName}` : ', unassigned'
            }`}
            style={{
              left: `${booth.x}%`,
              top: `${booth.y}%`,
              width: `${booth.width}%`,
              height: `${booth.height}%`,
            }}
            className={`absolute flex items-center justify-center border px-1 text-center transition ${
              assigned
                ? 'border-maroon/30 bg-white/90 text-maroon-deep'
                : 'border-dashed border-gray-400 bg-white/70 text-gray-600'
            } ${selected ? 'z-10 ring-2 ring-maroon ring-offset-1' : 'hover:brightness-95'}`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wide sm:text-xs md:text-sm">
              {booth.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/** Built-in drawing used until a real floor plan image is provided. */
function PlaceholderFloor() {
  return (
    <svg
      viewBox="0 0 100 62.5"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Placeholder floor plan drawing"
    >
      <rect x="0" y="0" width="100" height="62.5" fill="#f3efe6" />
      <rect
        x="3"
        y="3"
        width="94"
        height="50"
        rx="1.5"
        fill="#faf8f5"
        stroke="#c4b8a6"
        strokeWidth="0.6"
        strokeDasharray="1.6 1.2"
      />
      <rect x="44" y="5" width="12" height="46" fill="#ece3d4" />
      <text
        x="50"
        y="28.4"
        textAnchor="middle"
        fill="#8a7b68"
        fontSize="2.4"
        fontFamily="Source Sans 3, Inter, system-ui, sans-serif"
        letterSpacing="0.3"
      >
        AISLE
      </text>
      <rect x="5" y="24.2" width="90" height="5.6" fill="#ece3d4" />
      <rect x="40" y="53.4" width="20" height="6" rx="0.8" fill="#500000" opacity="0.12" />
      <text
        x="50"
        y="57.2"
        textAnchor="middle"
        fill="#500000"
        fontSize="2.3"
        fontFamily="Source Sans 3, Inter, system-ui, sans-serif"
        fontWeight="600"
      >
        Entrance (placeholder)
      </text>
    </svg>
  )
}
