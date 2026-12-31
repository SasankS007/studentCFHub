import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import Badge from '../components/ui/Badge'
import { useAuth } from '../auth/AuthContext'
import { navItems } from '../components/nav'
import {
  CalendarIcon,
  PinIcon,
  ArrowRightIcon,
  BuildingIcon,
  MapIcon,
  SparkIcon,
} from '../components/icons'
import { companies } from '../data/companies'

const featureCopy: Record<string, string> = {
  '/info':
    'Dates, dress code, the shuttle, the Career Closet, and every event leading up to fair day.',
  '/companies': 'Browse confirmed employers, recruiting details, and fair attendance.',
  '/map': 'Booth assignments will appear here once they are published.',
  '/resume': 'Upload your resume and get matched to companies that fit your background.',
  '/lists': 'Build and track your priority employers and application status.',
}

export default function Home() {
  const { student } = useAuth()
  const firstName = student?.name.split(' ')[0] ?? 'Aggie'

  const tiles = navItems.filter((n) => n.to !== '/')

  const stats = [
    { label: 'Confirmed companies', value: String(companies.length) },
    { label: 'Booth assignments', value: 'TBA' },
    { label: 'Majors listed', value: String(new Set(companies.flatMap((c) => c.majors)).size) },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-maroon text-cream">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 25%, #fff 1.5px, transparent 1.5px), radial-gradient(circle at 70% 70%, #fff 1.5px, transparent 1.5px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="relative mx-auto max-w-content px-4 py-14 md:px-6 md:py-20">
          <div className="animate-fade-up">
            <Badge tone="gold" className="bg-cream/15 text-cream">
              Welcome back, {firstName}
            </Badge>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] md:text-6xl">
              Your SEC Career Fair, all in one place.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-cream/80">
              Skip the scattered Instagram posts. Explore companies, plan your route, and walk
              in ready to land interviews.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button to="/companies" size="lg" variant="secondary">
                <BuildingIcon className="h-5 w-5" /> Explore companies
              </Button>
              <Button to="/resume" size="lg" className="bg-cream/15 text-cream hover:bg-cream/25">
                <SparkIcon className="h-5 w-5" /> Match my resume
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <span className="flex items-center gap-2 text-cream/85">
                <CalendarIcon className="h-5 w-5 text-cream/60" /> February 3&ndash;4, 2027
              </span>
              <span className="flex items-center gap-2 text-cream/85">
                <PinIcon className="h-5 w-5 text-cream/60" /> Legends Event Center, Bryan, TX
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto grid max-w-content grid-cols-1 divide-y divide-black/5 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-6">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-6 text-center sm:py-7">
              <p className="font-serif text-3xl font-semibold text-maroon">{s.value}</p>
              <p className="mt-1 text-sm text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature tiles */}
      <section className="mx-auto max-w-content px-4 py-14 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="Get started"
          title="Everything you need to prepare"
          description="Jump into any tool below. More features are on the way."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile) => (
            <Link key={tile.to} to={tile.to} className="group">
              <Card hover className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon">
                    <tile.icon className="h-6 w-6" />
                  </span>
                  {tile.preview && <Badge tone="gold">Preview</Badge>}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-maroon-deep">{tile.label}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-600">{featureCopy[tile.to]}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-maroon transition-transform group-hover:gap-2.5">
                  Open <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="mx-auto max-w-content px-4 pb-16 md:px-6">
        <Card className="flex flex-col items-start gap-6 overflow-hidden bg-maroon-deep p-8 text-cream md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream/10">
              <MapIcon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-2xl font-semibold text-cream">Plan your route</h3>
              <p className="mt-1 max-w-lg text-cream/75">
                See the booth map and line up the companies you want to hit first. Two days go
                fast &mdash; make them count.
              </p>
            </div>
          </div>
          <Button to="/map" size="lg" variant="secondary" className="flex-shrink-0">
            View booth map <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </Card>
      </section>
    </div>
  )
}
