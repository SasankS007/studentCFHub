import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: ReactNode
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-maroon-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-semibold text-maroon-deep md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base text-gray-600">{description}</p>
      )}
    </div>
  )
}
