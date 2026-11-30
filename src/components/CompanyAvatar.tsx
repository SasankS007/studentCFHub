interface CompanyAvatarProps {
  name: string
  color: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'h-10 w-10 text-sm',
  md: 'h-12 w-12 text-base',
  lg: 'h-16 w-16 text-xl',
}

/** Monogram avatar derived from a company name + brand color. */
export default function CompanyAvatar({ name, color, size = 'md' }: CompanyAvatarProps) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center rounded-xl font-semibold text-white ${sizes[size]}`}
      style={{ backgroundColor: color }}
      aria-hidden
    >
      {initials}
    </span>
  )
}
