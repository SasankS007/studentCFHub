import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: ReactNode
  actions?: ReactNode
}

/** Maroon page banner used at the top of inner tabs. */
export default function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <section className="bg-maroon text-cream">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-4 py-10 md:flex-row md:items-end md:justify-between md:px-6 md:py-12">
        <div className="animate-fade-up">
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cream/60">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-3xl font-semibold md:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-cream/80">{description}</p>}
        </div>
        {actions && <div className="flex flex-shrink-0 items-center gap-3">{actions}</div>}
      </div>
    </section>
  )
}
