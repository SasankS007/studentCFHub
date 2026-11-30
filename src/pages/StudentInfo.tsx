import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { infoSections } from '../data/studentInfo'

export default function StudentInfo() {
  const [activeId, setActiveId] = useState(infoSections[0].id)
  const active = infoSections.find((s) => s.id === activeId) ?? infoSections[0]

  return (
    <div>
      <PageHeader
        eyebrow="MVP Feature"
        title="Student Information"
        description="All the official career fair details in one place, no more scrolling through Instagram posts."
      />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-[260px_1fr]">
        {/* Section nav */}
        <nav className="lg:sticky lg:top-20 lg:self-start">
          <Card className="p-2">
            {infoSections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  activeId === s.id
                    ? 'bg-maroon text-cream'
                    : 'text-gray-700 hover:bg-cream-100'
                }`}
              >
                {s.title}
              </button>
            ))}
          </Card>
        </nav>

        {/* Active section */}
        <div className="space-y-6">
          <Card className="p-6 md:p-8">
            {active.tag && (
              <Badge tone="maroon" className="mb-3">
                {active.tag}
              </Badge>
            )}
            <h2 className="font-serif text-2xl font-semibold text-maroon-deep md:text-3xl">
              {active.title}
            </h2>
            <div className="mt-4 space-y-4">
              {active.body.map((p, i) => (
                <p key={i} className="leading-relaxed text-gray-600">
                  {p}
                </p>
              ))}
            </div>

            {active.id === 'dress-code' && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-sm font-semibold text-emerald-800">Recommended</p>
                  <ul className="mt-2 space-y-1 text-sm text-emerald-900/80">
                    <li>Dress pants &amp; dress shoes</li>
                    <li>Suit, jacket, or blazer</li>
                    <li>Collared shirt</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                  <p className="text-sm font-semibold text-red-700">Not allowed</p>
                  <ul className="mt-2 space-y-1 text-sm text-red-900/80">
                    <li>Denim</li>
                    <li>Sandals / open-toe</li>
                    <li>Bright or patterned sneakers</li>
                  </ul>
                </div>
              </div>
            )}

            {active.id === 'contact' && (
              <a
                href="mailto:careerfair@example.tamu.edu"
                className="mt-6 inline-flex items-center rounded-lg bg-maroon px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-maroon-dark"
              >
                Email the SEC team
              </a>
            )}
          </Card>

          {/* Quick event facts */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: 'Dates', value: 'Feb 3-4, 2027' },
              { label: 'Location', value: 'Legends Event Center' },
              { label: 'City', value: 'Bryan, TX' },
            ].map((f) => (
              <Card key={f.label} className="p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">{f.label}</p>
                <p className="mt-1 font-semibold text-maroon-deep">{f.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
