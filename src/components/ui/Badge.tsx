import type { ReactNode } from 'react'

type Tone = 'maroon' | 'neutral' | 'green' | 'gold'

const tones: Record<Tone, string> = {
  maroon: 'bg-maroon/10 text-maroon',
  neutral: 'bg-black/5 text-gray-700',
  green: 'bg-emerald-100 text-emerald-800',
  gold: 'bg-amber-100 text-amber-800',
}

export default function Badge({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
