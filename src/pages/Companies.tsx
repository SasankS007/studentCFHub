import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import CompanyAvatar from '../components/CompanyAvatar'
import { SearchIcon, PinIcon, ArrowRightIcon } from '../components/icons'
import {
  allClassYears,
  allDaysAttending,
  allJobLocations,
  allMajors,
  allPositionTypes,
  allWorkAuthorizations,
  boothLabel,
  companies,
  companiesLastUpdated,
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
      <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-black/10 bg-white px-3.5 py-2.5 text-sm shadow-sm focus:border-maroon/50 focus:outline-none focus:ring-2 focus:ring-maroon/20"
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
        eyebrow="Confirmed companies"
        title="Companies"
        description={`Browse the ${companies.length} confirmed employers from the ${companiesLastUpdated} roster. Booth assignments and job posting links will be added later.`}
      />

      <div className="mx-auto max-w-content px-4 py-8 md:px-6">
        <Card className="mb-6 p-4 md:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="md:col-span-2 xl:col-span-4">
              <Input
                id="company-search"
                label="Search"
                placeholder="Search by name, industry, or major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                icon={<SearchIcon className="h-4 w-4" />}
              />
            </div>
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
            <div className="mt-4">
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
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
            {filtered.map((company) => (
              <Link key={company.id} to={`/companies/${company.id}`} className="group">
                <Card hover className="flex h-full flex-col p-5">
                  <div className="flex items-start gap-3">
                    <CompanyAvatar name={company.name} color={company.logoColor} />
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-maroon-deep">{company.name}</h3>
                      <p className="truncate text-sm text-gray-500">{industryLabel(company)}</p>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 flex-1 text-sm text-gray-600">
                    {company.description || 'No company description was provided.'}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {company.positionTypes.map((type) => (
                      <Badge key={type} tone="maroon">
                        {type}
                      </Badge>
                    ))}
                    <Badge>{company.daysAttending}</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-sm">
                    <span className="flex items-center gap-1.5 text-gray-500">
                      <PinIcon className="h-4 w-4" /> Booth {boothLabel(company.booth)}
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
