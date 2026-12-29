import { Link } from 'react-router-dom'
import RichText from './RichText'
import { factIcons } from './factIcons'
import Badge from '../ui/Badge'
import type { InfoBlock, InfoImage, InfoLink } from '../../data/studentInfo'
import { ArrowRightIcon, ExternalIcon, PlusIcon, ZoomIcon } from '../icons'

const listTones = {
  do: {
    panel: 'border-emerald-200 bg-emerald-50/70',
    title: 'text-emerald-800',
    marker: 'bg-emerald-500',
    body: 'text-emerald-950/75',
  },
  dont: {
    panel: 'border-red-200 bg-red-50/70',
    title: 'text-red-700',
    marker: 'bg-red-500',
    body: 'text-red-950/75',
  },
  plain: {
    panel: 'border-black/5 bg-cream-100/60',
    title: 'text-maroon-deep',
    marker: 'bg-maroon/40',
    body: 'text-gray-600',
  },
}

interface InfoBlocksProps {
  blocks: InfoBlock[]
  onZoom: (image: InfoImage) => void
  onSelectSection: (id: string) => void
}

export default function InfoBlocks({ blocks, onZoom, onSelectSection }: InfoBlocksProps) {
  return (
    <div className="space-y-6">
      {groupLists(blocks).map((run, i) =>
        run.length > 1 ? (
          <div key={i} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {run.map((block, j) => (
              <Block key={j} block={block} onZoom={onZoom} onSelectSection={onSelectSection} />
            ))}
          </div>
        ) : (
          <Block key={i} block={run[0]} onZoom={onZoom} onSelectSection={onSelectSection} />
        ),
      )}
    </div>
  )
}

/** Puts consecutive list blocks side by side instead of stacking them. */
function groupLists(blocks: InfoBlock[]): InfoBlock[][] {
  const runs: InfoBlock[][] = []

  for (const block of blocks) {
    const previous = runs[runs.length - 1]
    if (block.kind === 'list' && previous?.[0].kind === 'list' && previous.length < 2) {
      previous.push(block)
    } else {
      runs.push([block])
    }
  }

  return runs
}

function Block({
  block,
  onZoom,
  onSelectSection,
}: {
  block: InfoBlock
  onZoom: (image: InfoImage) => void
  onSelectSection: (id: string) => void
}) {
  switch (block.kind) {
    case 'text':
      return (
        <p className="leading-relaxed text-gray-600">
          <RichText text={block.text} />
        </p>
      )

    case 'callout':
      return (
        <div className="rounded-r-xl border-l-[3px] border-maroon bg-cream-100/70 px-4 py-3">
          <p className="text-sm leading-relaxed text-gray-700">
            <RichText text={block.text} />
          </p>
        </div>
      )

    case 'list': {
      const tone = listTones[block.tone ?? 'plain']
      return (
        <div className={`h-full rounded-xl border p-4 ${tone.panel}`}>
          {block.title && (
            <p className={`text-sm font-semibold ${tone.title}`}>{block.title}</p>
          )}
          <ul className={`${block.title ? 'mt-2.5' : ''} space-y-1.5`}>
            {block.items.map((item, i) => (
              <li key={i} className={`flex gap-2.5 text-sm leading-relaxed ${tone.body}`}>
                <span className={`mt-[0.45rem] h-1.5 w-1.5 flex-shrink-0 rounded-full ${tone.marker}`} />
                <RichText text={item} />
              </li>
            ))}
          </ul>
        </div>
      )
    }

    case 'schedule':
      return (
        <div className="overflow-hidden rounded-xl border border-black/5">
          <div className="hidden bg-cream-100/70 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:grid sm:grid-cols-[1.1fr_1.4fr_1fr_1.4fr] sm:gap-4">
            <span>Date</span>
            <span>Event</span>
            <span>Time</span>
            <span>Location</span>
          </div>
          <div className="divide-y divide-black/5">
            {block.rows.map((row) => (
              <div
                key={`${row.date}-${row.event}`}
                className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[1.1fr_1.4fr_1fr_1.4fr] sm:items-baseline sm:gap-4"
              >
                <span className="text-sm font-semibold text-maroon-deep sm:font-medium sm:text-gray-700">
                  {row.date}
                </span>
                <span className="text-sm font-medium text-maroon">{row.event}</span>
                <span className="text-sm text-gray-600">{row.time}</span>
                <span className="text-sm text-gray-600">{row.location}</span>
              </div>
            ))}
          </div>
        </div>
      )

    case 'agenda':
      return (
        <div className="space-y-6">
          {block.groups.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 gap-4 border-t border-black/5 pt-5 first:border-t-0 first:pt-0 lg:grid-cols-[190px_1fr] lg:gap-6"
            >
              <div className="lg:pt-1">
                <p className="font-semibold text-maroon-deep">{group.title}</p>
                {group.subtitle && (
                  <p className="mt-0.5 text-sm text-gray-500">{group.subtitle}</p>
                )}
              </div>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <div
                    key={`${group.title}-${item.title}-${item.when}`}
                    className="grid grid-cols-1 gap-1 sm:grid-cols-[150px_1fr] sm:gap-4"
                  >
                    <p className="text-xs text-gray-500 sm:pt-0.5">{item.when}</p>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                      {item.detail && (
                        <p className="mt-1 text-sm leading-relaxed text-gray-600">
                          <RichText text={item.detail} />
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )

    case 'facts':
      return (
        <div className="grid grid-cols-1 gap-x-6 divide-y divide-black/5 rounded-xl border border-black/5 bg-cream-100/40 px-4 sm:grid-cols-2 sm:divide-y-0">
          {block.items.map((fact) => {
            const Icon = fact.icon ? factIcons[fact.icon] : null
            return (
              <div key={fact.label} className="flex items-start gap-3 py-3">
                {Icon && <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-maroon/70" />}
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-gray-500">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-maroon-deep">{fact.value}</p>
                </div>
              </div>
            )
          })}
        </div>
      )

    case 'gallery': {
      const columns = {
        2: 'sm:grid-cols-2',
        3: 'sm:grid-cols-3',
        4: 'sm:grid-cols-2 lg:grid-cols-4',
      }[block.columns ?? 3]

      return (
        <div className={`grid grid-cols-1 gap-4 ${columns}`}>
          {block.images.map((image) => (
            <figure key={image.src}>
              <GalleryImage image={image} onZoom={onZoom} />
              {image.caption && (
                <figcaption className="mt-2 text-sm font-medium text-gray-700">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )
    }

    case 'cards':
      return (
        <div
          className={`grid grid-cols-1 gap-5 ${
            block.cards.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {block.cards.map((card) => (
            <div key={card.title} className="flex flex-col">
              {card.image && (
                <GalleryImage image={card.image} onZoom={onZoom} aspect="aspect-[4/3]" />
              )}
              <p className={`font-semibold text-maroon-deep ${card.image ? 'mt-3' : ''}`}>
                {card.title}
              </p>
              <ul className="mt-2 space-y-1.5">
                {card.items.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-gray-600">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-maroon/30" />
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )

    case 'steps':
      return (
        <ol className="space-y-5">
          {block.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-maroon/20 text-sm font-semibold text-maroon">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-gray-800">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  <RichText text={step.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )

    case 'faq':
      return (
        <div className="divide-y divide-black/5 rounded-xl border border-black/5">
          {block.items.map((item) => (
            <details key={item.q} className="group px-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-sm font-medium text-maroon-deep marker:hidden">
                {item.q}
                <PlusIcon className="h-4 w-4 flex-shrink-0 text-maroon/60 transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-4 pr-9 text-sm leading-relaxed text-gray-600">
                <RichText text={item.a} />
              </p>
            </details>
          ))}
        </div>
      )

    case 'links':
      return (
        <div>
          {block.title && (
            <p className="border-b border-black/5 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              {block.title}
            </p>
          )}
          <div className={`flex flex-col ${block.title ? 'mt-1' : ''}`}>
            {block.links.map((link) => (
              <InfoLinkRow key={link.label} link={link} onSelectSection={onSelectSection} />
            ))}
          </div>
        </div>
      )
  }
}

function GalleryImage({
  image,
  onZoom,
  aspect = '',
}: {
  image: InfoImage
  onZoom: (image: InfoImage) => void
  aspect?: string
}) {
  const frame = `w-full overflow-hidden rounded-xl border border-black/5 bg-cream-100 ${aspect}`
  const img = (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      className={
        aspect
          ? `h-full w-full ${image.fit === 'contain' ? 'object-contain' : 'object-cover'}`
          : 'w-full'
      }
    />
  )

  if (!image.zoom) return <div className={frame}>{img}</div>

  return (
    <button
      type="button"
      onClick={() => onZoom(image)}
      className={`group relative block ${frame} transition hover:border-maroon/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon/40`}
    >
      {img}
      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-maroon-deep/80 px-2.5 py-1 text-[0.7rem] font-medium text-cream opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIcon className="h-3.5 w-3.5" /> Enlarge
      </span>
    </button>
  )
}

function InfoLinkRow({
  link,
  onSelectSection,
}: {
  link: InfoLink
  onSelectSection: (id: string) => void
}) {
  const row =
    'flex items-center justify-between gap-4 border-b border-black/5 py-2.5 text-sm transition last:border-b-0'

  if (link.href) {
    const external = !link.href.startsWith('mailto:')
    return (
      <a
        href={link.href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={`${row} font-medium text-maroon hover:text-maroon-accent`}
      >
        {link.label}
        <ExternalIcon className="h-4 w-4 flex-shrink-0 text-maroon/50" />
      </a>
    )
  }

  if (link.to) {
    return (
      <Link to={link.to} className={`${row} font-medium text-maroon hover:text-maroon-accent`}>
        {link.label}
        <ArrowRightIcon className="h-4 w-4 flex-shrink-0 text-maroon/50" />
      </Link>
    )
  }

  const section = link.section
  if (section) {
    return (
      <button
        type="button"
        onClick={() => onSelectSection(section)}
        className={`${row} text-left font-medium text-maroon hover:text-maroon-accent`}
      >
        {link.label}
        <ArrowRightIcon className="h-4 w-4 flex-shrink-0 text-maroon/50" />
      </button>
    )
  }

  return (
    <span className={`${row} text-gray-500`}>
      {link.label}
      <Badge tone="gold" className="flex-shrink-0">
        Link coming soon
      </Badge>
    </span>
  )
}
