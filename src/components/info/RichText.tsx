import { Fragment } from 'react'
import type { ReactNode } from 'react'

/** Matches **bold** and [label](href). */
const TOKEN = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g

interface RichTextProps {
  text: string
  className?: string
}

/** Renders the small inline markup allowed in Student Info copy. */
export default function RichText({ text, className = '' }: RichTextProps) {
  const nodes: ReactNode[] = []
  let cursor = 0
  let match: RegExpExecArray | null

  TOKEN.lastIndex = 0
  while ((match = TOKEN.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index))

    if (match[1]) {
      nodes.push(<strong className="font-semibold text-maroon-deep">{match[1]}</strong>)
    } else {
      const href = match[3]
      const external = href.startsWith('http')
      nodes.push(
        <a
          href={href}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="font-medium text-maroon underline decoration-maroon/30 underline-offset-2 transition hover:decoration-maroon"
        >
          {match[2]}
        </a>,
      )
    }

    cursor = match.index + match[0].length
  }

  if (cursor < text.length) nodes.push(text.slice(cursor))

  return (
    <span className={className}>
      {nodes.map((node, i) => (
        <Fragment key={i}>{node}</Fragment>
      ))}
    </span>
  )
}
