import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import CompanyAvatar from '../components/CompanyAvatar'
import { SearchIcon, PinIcon, ArrowRightIcon } from '../components/icons'
import { companies, industries } from '../data/companies'

type HiringFilter = 'All' | 'Internship' | 'Full-Time' | 'Co-Op'

export default function Companies() {
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('All')
  const [hiring, setHiring] = useState<HiringFilter>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return companies.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.majors.some((m) => m.toLowerCase().includes(q))
      const matchesIndustry = industry === 'All' || c.industry === industry
      const matchesHiring = hiring === 'All' || c.hiring.includes(hiring)
      return matchesQuery && matchesIndustry && matchesHiring
    })
  }, [query, industry, hiring])

  const hiringOptions: HiringFilter[] = ['All', 'Internship', 'Full-Time', 'Co-Op']

  return (
    <div>
      <PageHeader
        eyebrow="MVP Feature"
        title="Companies"
        description="Every employer at the fair, organized with booths, hiring types, and direct links to open roles."
      />

      <div className="mx-auto max-w-content px-4 py-8 md:px-6">
        {/* Filters */}
        <Card className="mb-6 p-4 md:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_auto] md:items-end">
            <Input
              id="company-search"
              label="Search"
              placeholder="Search by name, industry, or major"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              icon={<SearchIcon className="h-4 w-4" />}
            />
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Industry</span>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-lg border border-black/10 bg-white px-3.5 py-2.5 text-sm shadow-sm focus:border-maroon/50 focus:outline-none focus:ring-2 focus:ring-maroon/20 md:w-56"
              >
                <option value="All">All industries</option>
                {industries.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Hiring</span>
              <div className="flex flex-wrap gap-1.5">
                {hiringOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setHiring(opt)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      hiring === opt
                        ? 'bg-maroon text-cream'
                        : 'bg-black/5 text-gray-600 hover:bg-black/10'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <p className="mb-4 text-sm text-gray-500">
          Showing {filtered.length} of {companies.length} companies
        </p>

        {filtered.length === 0 ? (
          <Card className="p-10 text-center text-gray-500">
            No companies match your filters. Try clearing the search.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <Link key={c.id} to={`/companies/${c.id}`} className="group">
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start gap-3">
                    <CompanyAvatar name={c.name} color={c.logoColor} />
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-maroon-deep">{c.name}</h3>
                      <p className="truncate text-sm text-gray-500">{c.industry}</p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 flex-1 text-sm text-gray-600">{c.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {c.hiring.map((h) => (
                      <Badge key={h} tone="maroon">
                        {h}
                      </Badge>
                    ))}
                    {c.sponsorsVisa && <Badge tone="green">Visa sponsor</Badge>}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-sm">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <PinIcon className="h-4 w-4" /> Booth {c.booth}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-maroon transition-transform group-hover:gap-2">
                      Details <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
