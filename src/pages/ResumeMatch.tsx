import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import { companies } from '../data/companies'

const sampleMatches = companies.slice(0, 4).map((c, i) => ({
  company: c,
  score: 94 - i * 7,
  reasons: [
    c.industries[0] ?? 'Confirmed employer',
    c.positionTypes[0] ? `Hiring ${c.positionTypes[0]}` : 'See company details',
    c.majors[0] ? `Fits ${c.majors[0]}` : 'Major list pending',
  ],
}))

export default function ResumeMatch() {
  const [fileName, setFileName] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [done, setDone] = useState(false)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFileName(f.name)
    setDone(false)
    setAnalyzing(true)
    window.setTimeout(() => {
      setAnalyzing(false)
      setDone(true)
    }, 1400)
  }

  return (
    <div>
      <PageHeader title="Resume Match" description="Upload a resume to see company matches." />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-10 md:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="fair-serif text-2xl text-maroon">Your resume</h2>
          <label
            htmlFor="resume-upload"
            className="mt-4 flex cursor-pointer flex-col items-start border border-dashed border-black/20 px-4 py-8"
          >
            <span className="text-sm font-medium text-[#1c1c1c]">
              {fileName ? fileName : 'Choose a PDF or DOCX'}
            </span>
            <span className="mt-1 text-xs text-[#5c5c5c]">Up to 5 MB</span>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={handleFile}
            />
          </label>

          {analyzing && <p className="mt-4 text-sm text-maroon">Analyzing your resume…</p>}
          {done && (
            <p className="mt-4 text-sm text-[#1c1c1c]">Found {sampleMatches.length} matches</p>
          )}
        </div>

        <div>
          <h2 className="fair-serif text-2xl text-maroon">Recommended companies</h2>
          <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
            {sampleMatches.map(({ company, score, reasons }) => (
              <div
                key={company.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    to={`/companies/${company.id}`}
                    className="font-medium text-maroon hover:underline"
                  >
                    {company.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#5c5c5c]">{reasons.join(' · ')}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="fair-serif text-2xl text-maroon">{score}%</p>
                  <Link to={`/companies/${company.id}`} className="fair-btn fair-btn-secondary">
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
