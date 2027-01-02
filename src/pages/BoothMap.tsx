import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { booths, floorPlan, placeholderNotice, type Booth } from '../data/boothMap'
import { PinIcon, ArrowRightIcon } from '../components/icons'

export default function BoothMap() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const activeBooth = booths.find((booth) => booth.id === activeId) ?? null
  const assignedCount = booths.filter((booth) => booth.companyName).length

  return (
    <div>
      <PageHeader
        eyebrow="MVP Feature"
        title="Booth Map"
        description="A base floor layout with placeholder booth slots. The real floor plan and booth assignments can be dropped in later without rewriting this page."
      />

      <div className="mx-auto max-w-content px-4 py-8 md:px-6">
        <div
          role="status"
          className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
        >
          <p className="font-semibold">Placeholder map</p>
          <p className="mt-1 text-amber-900/80">{placeholderNotice}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-maroon-deep">Exhibit hall</h2>
              <Badge tone="gold">
                {floorPlan.isPlaceholder ? 'Placeholder floor plan' : 'Floor plan'}
              </Badge>
            </div>

            <p className="mb-3 text-xs text-gray-500">
              {floorPlan.imageSrc
                ? 'Booth slots are drawn on top of the floor plan image.'
                : 'Placeholder floor plan drawing. Replace it later with the real floor plan image.'}
            </p>
            <FloorCanvas
              activeId={activeId}
              onSelect={(id) => setActiveId((current) => (current === id ? null : id))}
            />

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm border border-maroon/40 bg-maroon/15" />
                Assigned placeholder
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm border border-dashed border-gray-400 bg-white" />
                Unassigned booth
              </span>
              <span>
                {assignedCount} of {booths.length} placeholder booths have a sample assignment.
              </span>
            </div>
          </Card>

          <Card className="p-6">
            {activeBooth ? (
              <BoothDetail booth={activeBooth} />
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon">
                  <PinIcon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-maroon-deep">Pick a booth</h2>
                <p className="mt-1 max-w-xs text-sm text-gray-500">
                  Select a placeholder booth on the map to see its sample assignment.
                </p>
              </div>
            )}

            <div className="mt-6 border-t border-black/5 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Placeholder booths
              </p>
              <ul className="mt-3 max-h-64 space-y-1 overflow-y-auto">
                {booths.map((booth) => (
                  <li key={booth.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(booth.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                        activeId === booth.id
                          ? 'bg-maroon/10 text-maroon-deep'
                          : 'hover:bg-cream-100'
                      }`}
                    >
                      <span className="font-medium">{booth.label}</span>
                      <span className="truncate pl-3 text-gray-500">
                        {booth.companyName ?? 'Unassigned'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/companies"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:gap-2.5"
            >
              Browse all companies <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Card>
        </div>
      </div>
    </div>
  )
}

function BoothDetail({ booth }: { booth: Booth }) {
  return (
    <>
      <h2 className="text-lg font-semibold text-maroon-deep">Booth {booth.label}</h2>
      <p className="mt-1 text-sm text-gray-500">Placeholder slot {booth.id}</p>
      <div className="mt-4 rounded-xl border border-black/5 bg-cream-100 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Assignment</p>
        {booth.companyName ? (
          booth.companyId ? (
            <Link
              to={`/companies/${booth.companyId}`}
              className="mt-1 inline-flex items-center gap-2 font-medium text-maroon-deep hover:text-maroon"
            >
              <PinIcon className="h-4 w-4 text-maroon" />
              {booth.companyName}
            </Link>
          ) : (
            <p className="mt-1 flex items-center gap-2 font-medium text-maroon-deep">
              <PinIcon className="h-4 w-4 text-maroon" />
              {booth.companyName}
            </p>
          )
        ) : (
          <p className="mt-1 text-sm text-gray-500">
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
      className="relative overflow-hidden rounded-xl border border-black/10 bg-[#f3efe6]"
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
            className={`absolute flex items-center justify-center rounded-md border px-1 text-center shadow-sm transition ${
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
      {/* Center aisle */}
      <rect x="44" y="5" width="12" height="46" fill="#ece3d4" />
      <text
        x="50"
        y="28.4"
        textAnchor="middle"
        fill="#8a7b68"
        fontSize="2.4"
        fontFamily="Inter, system-ui, sans-serif"
        letterSpacing="0.3"
      >
        AISLE
      </text>
      {/* Cross aisle */}
      <rect x="5" y="24.2" width="90" height="5.6" fill="#ece3d4" />
      {/* Entrance */}
      <rect x="40" y="53.4" width="20" height="6" rx="0.8" fill="#500000" opacity="0.12" />
      <text
        x="50"
        y="57.2"
        textAnchor="middle"
        fill="#500000"
        fontSize="2.3"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="600"
      >
        Entrance (placeholder)
      </text>
    </svg>
  )
}
