import { useParams, Link } from 'react-router-dom'
import { boothLabel, companies, industryLabel } from '../data/companies'

function FactBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-black/10 py-3">
      <p className="fair-label">{label}</p>
      <p className="mt-1 text-sm text-[#1c1c1c]">{value}</p>
    </div>
  )
}

function TagList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-black/10 py-6">
      <h2 className="fair-serif text-2xl text-maroon">{title}</h2>
      {items.length > 0 ? (
        <p className="mt-3 text-sm leading-relaxed text-[#3a3a3a]">{items.join(', ')}</p>
      ) : (
        <p className="mt-3 text-sm text-[#5c5c5c]">Not provided</p>
      )}
    </section>
  )
}

export default function CompanyDetail() {
  const { id } = useParams()
  const company = companies.find((c) => c.id === id)

  if (!company) {
    return (
      <div className="mx-auto max-w-content px-4 py-20 md:px-6">
        <h1 className="fair-serif text-3xl text-[#1c1c1c]">Company not found</h1>
        <p className="mt-2 text-[#5c5c5c]">That company isn’t in the list.</p>
        <Link to="/companies" className="fair-btn fair-btn-primary mt-6">
          Back to companies
        </Link>
      </div>
    )
  }

  return (
    <div>
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14">
          <Link to="/companies" className="text-sm text-maroon hover:underline">
            All companies
          </Link>
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="fair-serif text-4xl text-[#1c1c1c] md:text-5xl">{company.name}</h1>
              <p className="mt-2 text-[#5c5c5c]">{industryLabel(company)}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {company.website ? (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="fair-btn fair-btn-secondary"
                >
                  Website
                </a>
              ) : (
                <span className="fair-btn fair-btn-secondary opacity-60">Website not provided</span>
              )}
              <Link to="/lists" className="fair-btn fair-btn-primary">
                Add to list
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-10 md:px-6 lg:grid-cols-[1.5fr_0.7fr]">
        <div>
          <section>
            <h2 className="fair-serif text-2xl text-maroon">About</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-[#3a3a3a]">
              {company.description || 'No company description was provided.'}
            </p>
            <p className="fair-label mt-6">Position types</p>
            <p className="mt-1 text-sm text-[#1c1c1c]">{company.positionTypes.join(', ')}</p>
          </section>

          <section className="mt-8 border-t border-black/10 pt-6">
            <h2 className="fair-serif text-2xl text-maroon">Open roles</h2>
            {company.roles.length > 0 ? (
              <div className="mt-4 divide-y divide-black/10">
                {company.roles.map((role) => (
                  <div
                    key={role.url}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-medium text-[#1c1c1c]">{role.title}</p>
                      <p className="text-sm text-[#5c5c5c]">
                        {role.type} · {role.location}
                      </p>
                    </div>
                    <a
                      href={role.url}
                      target="_blank"
                      rel="noreferrer"
                      className="fair-btn fair-btn-secondary"
                    >
                      Apply
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#5c5c5c]">
                Job posting links have not been added yet.
              </p>
            )}
          </section>

          <TagList title="Majors recruited" items={company.majors} />
          <TagList title="Top majors" items={company.topMajors} />
        </div>

        <aside>
          <h2 className="fair-serif text-2xl text-maroon">At the fair</h2>
          <div className="mt-3">
            <FactBlock label="Booth" value={boothLabel(company.booth)} />
            <FactBlock label="Attending" value={company.daysAttending || 'Not provided'} />
            <FactBlock label="Class years" value={company.classYears.join(', ') || 'Not provided'} />
            <FactBlock
              label="Job locations"
              value={company.jobLocations.join(', ') || 'Not provided'}
            />
            <FactBlock
              label="Work authorization"
              value={company.workAuthorization || 'Not provided'}
            />
          </div>
          <Link to="/map" className="mt-4 inline-block text-sm font-medium text-maroon hover:underline">
            See on booth map
          </Link>
        </aside>
      </div>
    </div>
  )
}
