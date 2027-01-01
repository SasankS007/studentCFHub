import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { navItems } from '../components/nav'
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
  const destinations = navItems.filter((item) => item.to !== '/')
  const majorCount = new Set(companies.flatMap((company) => company.majors)).size

  const facts = [
    { label: 'Fair days', value: 'Wed–Thu, Feb 3–4, 9 AM – 5 PM' },
    { label: 'Location', value: 'Legends Event Center, Bryan' },
    { label: 'Confirmed companies', value: String(companies.length) },
    { label: 'Booth assignments', value: 'TBA' },
  ]

  const stats = [
    { label: 'Confirmed companies', value: String(companies.length) },
    { label: 'Booth assignments', value: 'TBA' },
    { label: 'Majors listed', value: String(majorCount) },
  ]

  return (
    <div>
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-sm text-[#5c5c5c]">Welcome back, {firstName}</p>
            <h1 className="fair-serif mt-3 max-w-xl text-4xl leading-[1.15] text-[#1c1c1c] md:text-5xl">
              SEC Career Fair
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5c5c5c]">
              February 3–4, 2027 · Legends Event Center, Bryan, TX
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#5c5c5c]">
              The premier recruiting event for the College of Engineering at Texas A&amp;M.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/companies" className="fair-btn fair-btn-primary">
                Explore companies
              </Link>
              <Link to="/resume" className="fair-btn fair-btn-secondary">
                Match my resume
              </Link>
            </div>
          </div>
          <dl className="divide-y divide-black/10 border-y border-black/10">
            {facts.map((fact) => (
              <div key={fact.label} className="py-3">
                <dt className="fair-label">{fact.label}</dt>
                <dd className="mt-1 text-sm text-[#1c1c1c]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto grid max-w-content grid-cols-1 divide-y divide-black/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-6">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-8 text-center">
              <p className="fair-serif text-3xl text-maroon">{stat.value}</p>
              <p className="mt-1 text-sm text-[#5c5c5c]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-14">
        <h2 className="fair-serif text-3xl text-maroon">Prepare for the fair</h2>
        <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
          {destinations.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="grid grid-cols-1 gap-2 py-5 hover:bg-[#fafafa] md:grid-cols-[0.8fr_1.4fr] md:items-baseline md:gap-8"
            >
              <h3 className="fair-serif text-xl text-maroon">{item.label}</h3>
              <p className="text-sm leading-relaxed text-[#5c5c5c]">{featureCopy[item.to]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-4 pb-16 md:px-6">
        <div className="border-t border-black/10 pt-8">
          <h2 className="fair-serif text-3xl text-maroon">Plan your route</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c5c5c]">
            Booth assignments will appear on the map once they are published.
          </p>
          <Link to="/map" className="fair-btn fair-btn-secondary mt-5">
            View booth map
          </Link>
        </div>
      </section>
    </div>
  )
}
