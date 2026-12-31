import { useParams, Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import CompanyAvatar from '../components/CompanyAvatar'
import { boothLabel, companies, industryLabel } from '../data/companies'
import {
  PinIcon,
  CalendarIcon,
  ExternalIcon,
  ArrowRightIcon,
  PlusIcon,
} from '../components/icons'

function FieldList({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-maroon-deep">{title}</h2>
      {items.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {items.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      ) : (
        <p className="mt-2 text-sm text-gray-500">Not provided</p>
      )}
    </Card>
  )
}

export default function CompanyDetail() {
  const { id } = useParams()
  const company = companies.find((c) => c.id === id)

  if (!company) {
    return (
      <div className="mx-auto max-w-content px-4 py-20 text-center md:px-6">
        <h1 className="font-serif text-2xl text-maroon-deep">Company not found</h1>
        <p className="mt-2 text-gray-600">That company isn&rsquo;t in the list.</p>
        <Button to="/companies" className="mt-6">
          Back to companies
        </Button>
      </div>
    )
  }

  return (
    <div>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-12">
          <Link
            to="/companies"
            className="mb-5 inline-flex items-center gap-1.5 text-sm text-cream/70 transition hover:text-cream"
          >
            <ArrowRightIcon className="h-4 w-4 rotate-180" /> All companies
          </Link>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <CompanyAvatar name={company.name} color={company.logoColor} size="lg" />
              <div>
                <h1 className="font-serif text-3xl font-semibold md:text-4xl">{company.name}</h1>
                <p className="mt-1 text-cream/75">{industryLabel(company)}</p>
              </div>
            </div>
            <div className="flex flex-shrink-0 gap-3">
              {company.website ? (
                <Button href={company.website} variant="secondary">
                  <ExternalIcon className="h-4 w-4" /> Website
                </Button>
              ) : (
                <Button variant="secondary" disabled>
                  Website not provided
                </Button>
              )}
              <Button to="/lists" className="bg-cream/15 text-cream hover:bg-cream/25">
                <PlusIcon className="h-4 w-4" /> Add to list
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-maroon-deep">About</h2>
            <p className="mt-2 whitespace-pre-line text-gray-600">
              {company.description || 'No company description was provided.'}
            </p>
            <h3 className="mt-5 text-sm font-semibold text-maroon-deep">Position types</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {company.positionTypes.map((type) => (
                <Badge key={type} tone="maroon">
                  {type}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-maroon-deep">Open roles</h2>
            {company.roles.length > 0 ? (
              <div className="mt-4 divide-y divide-black/5">
                {company.roles.map((role) => (
                  <div
                    key={role.url}
                    className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-maroon-deep">{role.title}</p>
                      <p className="text-sm text-gray-500">
                        {role.type} &middot; {role.location}
                      </p>
                    </div>
                    <Button href={role.url} variant="secondary" size="sm" className="flex-shrink-0">
                      Apply <ExternalIcon className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">
                Job posting links have not been added yet. Use the company website for current
                openings.
              </p>
            )}
          </Card>

          <FieldList title="Majors recruited" items={company.majors} />
          <FieldList title="Top majors" items={company.topMajors} />
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-maroon-deep">At the fair</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <PinIcon className="h-5 w-5 text-maroon" />
                <div>
                  <dt className="text-gray-500">Booth</dt>
                  <dd className="font-medium text-maroon-deep">{boothLabel(company.booth)}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CalendarIcon className="h-5 w-5 text-maroon" />
                <div>
                  <dt className="text-gray-500">Attending</dt>
                  <dd className="font-medium text-maroon-deep">
                    {company.daysAttending || 'Not provided'}
                  </dd>
                </div>
              </div>
            </dl>
            <Button to="/map" variant="ghost" size="sm" className="mt-4">
              See on booth map <ArrowRightIcon className="h-4 w-4" />
            </Button>
          </Card>

          <FieldList title="Class years" items={company.classYears} />
          <FieldList title="Job locations" items={company.jobLocations} />
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-maroon-deep">Work authorization</h2>
            <p className="mt-2 text-sm text-gray-600">
              {company.workAuthorization || 'Not provided'}
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
