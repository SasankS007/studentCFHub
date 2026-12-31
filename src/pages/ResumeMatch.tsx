import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import CompanyAvatar from '../components/CompanyAvatar'
import { companies } from '../data/companies'
import { UploadIcon, SparkIcon, ArrowRightIcon, CheckIcon } from '../components/icons'

// Static sample matches, labeled as a preview of the reach feature.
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
    // Simulated analysis for the prototype.
    window.setTimeout(() => {
      setAnalyzing(false)
      setDone(true)
    }, 1400)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Reach Feature"
        title="Resume Match"
        description="Upload your resume to get matched with companies that fit your major, skills, and goals."
        actions={<Badge tone="gold">Preview</Badge>}
      />

      <div className="mx-auto grid max-w-content grid-cols-1 gap-6 px-4 py-8 md:px-6 lg:grid-cols-3">
        {/* Upload */}
        <Card className="p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-maroon-deep">Your resume</h2>
          <label
            htmlFor="resume-upload"
            className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-maroon/20 bg-cream-100/60 px-4 py-10 text-center transition hover:border-maroon/40 hover:bg-cream-100"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon">
              <UploadIcon className="h-6 w-6" />
            </span>
            <span className="mt-3 text-sm font-medium text-maroon-deep">
              {fileName ? fileName : 'Drop your PDF here or browse'}
            </span>
            <span className="mt-1 text-xs text-gray-500">PDF or DOCX, up to 5 MB</span>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={handleFile}
            />
          </label>

          {analyzing && (
            <p className="mt-4 flex items-center gap-2 text-sm text-maroon">
              <SparkIcon className="h-4 w-4 animate-pulse" /> Analyzing your resume&hellip;
            </p>
          )}
          {done && (
            <p className="mt-4 flex items-center gap-2 text-sm text-emerald-700">
              <CheckIcon className="h-4 w-4" /> Found {sampleMatches.length} strong matches
            </p>
          )}

          <p className="mt-4 text-xs text-gray-500">
            In the full version, matching runs on your skills and experience. This preview shows
            sample results.
          </p>
        </Card>

        {/* Results */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-maroon-deep">Recommended companies</h2>
            {!done && <Badge>Sample results</Badge>}
          </div>
          <div className="space-y-4">
            {sampleMatches.map(({ company, score, reasons }) => (
              <Card key={company.id} hover className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <CompanyAvatar name={company.name} color={company.logoColor} />
                    <div>
                      <Link
                        to={`/companies/${company.id}`}
                        className="font-semibold text-maroon-deep hover:underline"
                      >
                        {company.name}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {reasons.map((r) => (
                          <Badge key={r}>{r}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-serif text-2xl font-semibold text-maroon">{score}%</p>
                      <p className="text-xs text-gray-500">match</p>
                    </div>
                    <Button to={`/companies/${company.id}`} variant="secondary" size="sm">
                      View <ArrowRightIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
