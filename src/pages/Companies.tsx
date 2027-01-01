import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import {
  allClassYears,
  allDaysAttending,
  allJobLocations,
  allMajors,
  allPositionTypes,
  allWorkAuthorizations,
  boothLabel,
  companies,
  industries,
  industryLabel,
} from '../data/companies'

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
  allLabel: string
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="fair-label mb-1.5 block">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="fair-select"
      >
        <option value="All">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function Companies() {
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('All')
  const [major, setMajor] = useState('All')
  const [classYear, setClassYear] = useState('All')
  const [positionType, setPositionType] = useState('All')
  const [daysAttending, setDaysAttending] = useState('All')
  const [workAuthorization, setWorkAuthorization] = useState('All')
  const [jobLocation, setJobLocation] = useState('All')

  const filtersActive =
    query.trim() !== '' ||
    industry !== 'All' ||
    major !== 'All' ||
    classYear !== 'All' ||
    positionType !== 'All' ||
    daysAttending !== 'All' ||
    workAuthorization !== 'All' ||
    jobLocation !== 'All'

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return companies.filter((company) => {
      const matchesQuery =
        !q ||
        company.name.toLowerCase().includes(q) ||
        company.industries.some((item) => item.toLowerCase().includes(q)) ||
        company.majors.some((item) => item.toLowerCase().includes(q)) ||
        company.topMajors.some((item) => item.toLowerCase().includes(q))
      const matchesIndustry = industry === 'All' || company.industries.includes(industry)
      const matchesMajor = major === 'All' || company.majors.includes(major)
      const matchesClassYear = classYear === 'All' || company.classYears.includes(classYear)
      const matchesPosition = positionType === 'All' || company.positionTypes.includes(positionType)
      const matchesDays = daysAttending === 'All' || company.daysAttending === daysAttending
      const matchesAuth =
        workAuthorization === 'All' || company.workAuthorization === workAuthorization
      const matchesLocation = jobLocation === 'All' || company.jobLocations.includes(jobLocation)
      return (
        matchesQuery &&
        matchesIndustry &&
        matchesMajor &&
        matchesClassYear &&
        matchesPosition &&
        matchesDays &&
        matchesAuth &&
        matchesLocation
      )
    })
  }, [
    query,
    industry,
    major,
    classYear,
    positionType,
    daysAttending,
    workAuthorization,
    jobLocation,
  ])

  const clearFilters = () => {
    setQuery('')
    setIndustry('All')
    setMajor('All')
    setClassYear('All')
    setPositionType('All')
    setDaysAttending('All')
    setWorkAuthorization('All')
    setJobLocation('All')
  }

  return (
    <div>
      <PageHeader
        title="Companies"
        description={`${companies.length} confirmed employers.`}
        facts={[
          { label: 'Confirmed companies', value: String(companies.length) },
          { label: 'Booth assignments', value: 'TBA' },
        ]}
      />

      <div className="mx-auto max-w-content px-4 py-10 md:px-6">
        <div className="border-y border-black/10 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <label className="block md:col-span-2 xl:col-span-4" htmlFor="company-search">
              <span className="fair-label mb-1.5 block">Search</span>
              <input
                id="company-search"
                placeholder="Search by name, industry, or major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="fair-input"
              />
            </label>
            <FilterSelect
              id="filter-major"
              label="Major"
              value={major}
              onChange={setMajor}
              options={allMajors}
              allLabel="All majors"
            />
            <FilterSelect
              id="filter-class-year"
              label="Class year"
              value={classYear}
              onChange={setClassYear}
              options={allClassYears}
              allLabel="All class years"
            />
            <FilterSelect
              id="filter-role-type"
              label="Role type"
              value={positionType}
              onChange={setPositionType}
              options={allPositionTypes}
              allLabel="All role types"
            />
            <FilterSelect
              id="filter-industry"
              label="Industry"
              value={industry}
              onChange={setIndustry}
              options={industries}
              allLabel="All industries"
            />
            <FilterSelect
              id="filter-days"
              label="Days attending"
              value={daysAttending}
              onChange={setDaysAttending}
              options={allDaysAttending}
              allLabel="All days"
            />
            <FilterSelect
              id="filter-work-auth"
              label="Work authorization"
              value={workAuthorization}
              onChange={setWorkAuthorization}
              options={allWorkAuthorizations}
              allLabel="All work authorizations"
            />
            <FilterSelect
              id="filter-location"
              label="Job location"
              value={jobLocation}
              onChange={setJobLocation}
              options={allJobLocations}
              allLabel="All locations"
            />
          </div>
          {filtersActive && (
            <button type="button" onClick={clearFilters} className="mt-4 text-sm font-medium text-maroon">
              Clear filters
            </button>
          )}
        </div>

        <p className="mt-6 text-sm text-[#5c5c5c]">
          Showing {filtered.length} of {companies.length} companies
        </p>

        {filtered.length === 0 ? (
          <p className="mt-8 text-[#5c5c5c]">No companies match your filters.</p>
        ) : (
          <div className="mt-2 divide-y divide-black/10 border-b border-black/10">
            {filtered.map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="grid grid-cols-1 gap-2 py-5 hover:bg-[#fafafa] md:grid-cols-[1.4fr_1fr_0.7fr] md:items-baseline md:gap-6"
              >
                <div>
                  <h2 className="fair-serif text-xl text-maroon">{company.name}</h2>
                  <p className="mt-1 text-sm text-[#5c5c5c]">{industryLabel(company)}</p>
                </div>
                <p className="text-sm text-[#5c5c5c]">
                  {company.positionTypes.join(', ')} · {company.daysAttending}
                </p>
                <p className="text-sm text-[#5c5c5c] md:text-right">Booth {boothLabel(company.booth)}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
