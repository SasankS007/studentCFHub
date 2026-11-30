interface LogoProps {
  className?: string
  /** Stroke/text color. Defaults to cream for use on maroon backgrounds. */
  tone?: 'cream' | 'maroon'
  withWordmark?: boolean
}

/**
 * A recreated interlocking "SEC" circle mark (inline SVG, not traced from any image).
 * Three overlapping rings evoke the SEC monogram used on career-fair materials.
 */
export default function Logo({ className = '', tone = 'cream', withWordmark = false }: LogoProps) {
  const color = tone === 'cream' ? '#faf8f5' : '#500000'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 96 48"
        role="img"
        aria-label="SEC"
        className="h-8 w-auto"
      >
        <g fill="none" stroke={color} strokeWidth="3.5">
          <circle cx="26" cy="24" r="18" />
          <circle cx="48" cy="24" r="18" />
          <circle cx="70" cy="24" r="18" />
        </g>
      </svg>
      {withWordmark && (
        <span
          className="font-serif text-xl font-semibold tracking-tight"
          style={{ color }}
        >
          Student Career Fair Hub
        </span>
      )}
    </span>
  )
}
