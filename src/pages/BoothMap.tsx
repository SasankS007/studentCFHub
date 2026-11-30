import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { boothZones } from '../data/boothMap'
import { companies } from '../data/companies'
import { PinIcon, ArrowRightIcon } from '../components/icons'

export default function BoothMap() {
  const [active, setActive] = useState<string | null>(null)

  const activeZone = boothZones.find((z) => z.id === active)
  const zoneCompanies = companies.filter((c) => c.booth.startsWith(active ?? '\u0000'))

  return (
    <div>
      <PageHeader
        eyebrow="MVP Feature"
        title="Booth Map"
        description="A floor overview of the fair. Tap a zone to see which companies are clustered there. The detailed, to-scale map will be migrated here."
      />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-3">
        {/* Map schematic */}
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-maroon-deep">Exhibit hall</h2>
            <Badge tone="gold">Schematic preview</Badge>
          </div>
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
              gridTemplateRows: 'repeat(4, minmax(72px, auto))',
            }}
          >
            {boothZones.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setActive(zone.id === active ? null : zone.id)}
                style={{
                  gridColumn: `${zone.col} / span ${zone.colSpan}`,
                  gridRow: `${zone.row} / span ${zone.rowSpan}`,
                }}
                className={`flex flex-col items-start justify-between rounded-xl border p-3 text-left transition ${
                  zone.tone
                } ${
                  active === zone.id
                    ? 'ring-2 ring-maroon ring-offset-2'
                    : 'hover:brightness-95'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wide opacity-70">
                  {zone.id}
                </span>
                <span className="text-sm font-semibold leading-tight">{zone.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Zones represent industry clusters. The final version will show individual numbered
            booths and aisles.
          </p>
        </Card>

        {/* Zone detail */}
        <Card className="p-6">
          {activeZone ? (
            <>
              <h2 className="text-lg font-semibold text-maroon-deep">{activeZone.label}</h2>
              <p className="mt-1 text-sm text-gray-500">Zone {activeZone.id}</p>
              <div className="mt-4 space-y-2">
                {zoneCompanies.length > 0 ? (
                  zoneCompanies.map((c) => (
                    <Link
                      key={c.id}
                      to={`/companies/${c.id}`}
                      className="flex items-center justify-between rounded-lg border border-black/5 px-3 py-2.5 text-sm transition hover:bg-cream-100"
                    >
                      <span className="flex items-center gap-2 font-medium text-maroon-deep">
                        <PinIcon className="h-4 w-4 text-maroon" /> {c.name}
                      </span>
                      <span className="text-gray-500">{c.booth}</span>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">
                    More companies in this zone will appear once the full list is loaded.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon">
                <PinIcon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-maroon-deep">Pick a zone</h2>
              <p className="mt-1 max-w-xs text-sm text-gray-500">
                Select any area on the map to see the companies located there.
              </p>
            </div>
          )}
          <Link
            to="/companies"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:gap-2.5"
          >
            Browse all companies <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Card>
      </div>
    </div>
  )
}
