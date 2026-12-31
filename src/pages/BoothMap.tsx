import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { boothLabel, companies } from '../data/companies'
import { PinIcon, ArrowRightIcon } from '../components/icons'

export default function BoothMap() {
  const assigned = companies.filter((company) => company.booth?.trim())

  return (
    <div>
      <PageHeader
        eyebrow="Booth assignments pending"
        title="Booth Map"
        description="Booth numbers have not been published yet. Confirmed companies are listed here and will be placed on the map once assignments are available."
      />

      <div className="mx-auto max-w-content px-4 py-8 md:px-6">
        <Card className="mb-6 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold text-maroon-deep">Assignments</h2>
            <Badge tone="gold">TBA</Badge>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            {assigned.length === 0
              ? `All ${companies.length} confirmed companies currently have booth TBA.`
              : `${assigned.length} companies have booth assignments.`}
          </p>
        </Card>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <Link
              key={company.id}
              to={`/companies/${company.id}`}
              className="flex items-center justify-between rounded-lg border border-black/5 bg-white px-3 py-2.5 text-sm shadow-sm transition hover:bg-cream-100"
            >
              <span className="flex min-w-0 items-center gap-2 font-medium text-maroon-deep">
                <PinIcon className="h-4 w-4 flex-shrink-0 text-maroon" />
                <span className="truncate">{company.name}</span>
              </span>
              <span className="ml-3 flex-shrink-0 text-gray-500">{boothLabel(company.booth)}</span>
            </Link>
          ))}
        </div>

        <Link
          to="/companies"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:gap-2.5"
        >
          Browse all companies <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
