import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { boothLabel, companies } from '../data/companies'

export default function BoothMap() {
  const assigned = companies.filter((company) => company.booth?.trim())

  return (
    <div>
      <PageHeader
        title="Booth Map"
        description="Booth numbers have not been published yet."
        facts={[
          { label: 'Assignments', value: assigned.length === 0 ? 'TBA' : String(assigned.length) },
          { label: 'Confirmed companies', value: String(companies.length) },
        ]}
      />

      <div className="mx-auto max-w-content px-4 py-10 md:px-6">
        <div className="divide-y divide-black/10 border-y border-black/10">
          {companies.map((company) => (
            <Link
              key={company.id}
              to={`/companies/${company.id}`}
              className="flex items-center justify-between gap-4 py-3 text-sm hover:bg-[#fafafa]"
            >
              <span className="font-medium text-maroon">{company.name}</span>
              <span className="text-[#5c5c5c]">{boothLabel(company.booth)}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
