import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: ReactNode
  actions?: ReactNode
  facts?: { label: string; value: string }[]
}

/** Light page hero used on inner tabs. Eyebrow is accepted for compatibility and not shown. */
export default function PageHeader({ title, description, actions, facts }: PageHeaderProps) {
  return (
    <section className="border-b border-black/10 bg-white">
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
        <div>
          <h1 className="fair-serif max-w-3xl text-4xl font-normal leading-[1.15] text-[#1c1c1c] md:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5c5c5c]">{description}</p>
          )}
          {actions && <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>
        {facts && facts.length > 0 && (
          <dl className="divide-y divide-black/10 border-y border-black/10">
            {facts.map((fact) => (
              <div key={fact.label} className="py-3">
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#8a8a8a]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm text-[#1c1c1c]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}
