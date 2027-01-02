import roster from './companies.json'

export interface Role {
  title: string
  type: string
  location: string
  url: string
}

export interface Company {
  id: string
  name: string
  logoColor: string
  daysAttending: string
  industries: string[]
  majors: string[]
  topMajors: string[]
  positionTypes: string[]
  workAuthorization: string
  classYears: string[]
  jobLocations: string[]
  website: string
  description: string
  booth: string | null
  roles: Role[]
}

export const companiesLastUpdated = roster.lastUpdated
export const companies: Company[] = roster.companies as Company[]

const CLASS_YEAR_ORDER = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Masters', 'Doctorate']
const POSITION_TYPE_ORDER = ['Internship', 'Co-op', 'Full-time']
const DAYS_ORDER = ['Day 1', 'Day 2', 'Both days']

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b))
}

function orderedUnique(values: string[], order: string[]): string[] {
  const present = new Set(values.filter(Boolean))
  const ranked = order.filter((value) => present.has(value))
  const extras = uniqueSorted([...present].filter((value) => !order.includes(value)))
  return [...ranked, ...extras]
}

export const industries = uniqueSorted(companies.flatMap((company) => company.industries))
export const allMajors = uniqueSorted(companies.flatMap((company) => company.majors))
export const allClassYears = orderedUnique(
  companies.flatMap((company) => company.classYears),
  CLASS_YEAR_ORDER,
)
export const allPositionTypes = orderedUnique(
  companies.flatMap((company) => company.positionTypes),
  POSITION_TYPE_ORDER,
)
export const allDaysAttending = orderedUnique(
  companies.map((company) => company.daysAttending),
  DAYS_ORDER,
)
export const allWorkAuthorizations = uniqueSorted(
  companies.map((company) => company.workAuthorization),
)
export const allJobLocations = uniqueSorted(companies.flatMap((company) => company.jobLocations))

export function boothLabel(booth: string | null | undefined): string {
  return booth?.trim() ? booth : 'TBA'
}

export function industryLabel(company: Company): string {
  return company.industries.join(', ')
}
