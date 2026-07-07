import type { ReactNode } from 'react'
import { site } from '@/constants'
import { PinIcon } from './PinIcon'
import { PostBanner, type PostBannerConfig } from './PostBanner'
import { PostBreadcrumb, type BreadcrumbItem } from './PostBreadcrumb'
import { Tooltip } from './Tooltip'
import { formatPostDate } from '@/utils'
import { cn } from '@/utils'

type EntryMetaIcon = 'location' | 'school' | 'focus'

export type EntryMetaItem = {
  label: string
  value: string
  icon: EntryMetaIcon
}

type PostProps = {
  id?: string
  title: string
  date?: Date
  tags?: string[]
  pinned?: boolean
  banner?: PostBannerConfig
  breadcrumb?: BreadcrumbItem[]
  entryMeta?: boolean | { lines: EntryMetaItem[] }
  className?: string
  children: ReactNode
}

function PinnedBadge() {
  return (
    <Tooltip label="pinned" className="absolute -top-3 -right-3 z-10">
      <div
        tabIndex={0}
        role="img"
        aria-label="Fixado"
        className="flex size-8 cursor-default items-center justify-center rounded-full bg-pin shadow-md ring-2 ring-card outline-none"
      >
        <PinIcon className="text-bg" />
      </div>
    </Tooltip>
  )
}

function MetaLineIcon({ type }: { type: EntryMetaIcon }) {
  const className = 'size-4 shrink-0 text-link'

  if (type === 'location') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.25" />
      </svg>
    )
  }

  if (type === 'school') {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M3 10.5 12 6l9 4.5-9 4.5-9-4.5Z" />
        <path d="M6 12v4.5c0 .83 2.69 2.25 6 2.25s6-1.42 6-2.25V12" />
        <path d="M21 10.5V16" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M8 9l-3 3 3 3" />
      <path d="M16 9l3 3-3 3" />
      <path d="M13.5 7.5 10.5 16.5" />
    </svg>
  )
}

function PostEntryMeta({ lines }: { lines: EntryMetaItem[] }) {
  return (
    <div className="mb-5 rounded-md border border-border bg-surface/50 p-4">
      <ul className="space-y-2 text-sm leading-[1.8] text-muted">
        {lines.map((line) => (
          <li key={line.label} className="flex items-start gap-2.5">
            <span className="mt-0.5">
              <MetaLineIcon type={line.icon} />
            </span>
            <span>
              <span className="text-faint">{line.label}:</span>{' '}
              <span className="text-fg">{line.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Post({
  id,
  title,
  date = new Date(),
  tags,
  pinned,
  banner,
  breadcrumb,
  entryMeta,
  className,
  children,
}: PostProps) {
  const showEntryMeta = Boolean(entryMeta)
  const metaLines =
    typeof entryMeta === 'object' ? entryMeta.lines : undefined

  return (
    <article
      id={id}
      className={cn(
        'relative overflow-visible rounded-lg border border-border bg-card transition-colors duration-300 hover:border-border/80',
        className,
      )}
    >
      {pinned && <PinnedBadge />}

      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={site.icon}
            alt=""
            className="size-7 shrink-0 rounded-full border border-border object-cover"
          />
          <span className="truncate text-xs font-medium text-fg">{site.handle}</span>
        </div>

        <span className="shrink-0 text-[0.65rem] tracking-wider text-faint uppercase">
          {formatPostDate(date)}
        </span>
      </header>

      <div className="overflow-hidden rounded-b-lg px-5 py-5">
        {breadcrumb && breadcrumb.length > 0 && (
          <PostBreadcrumb items={breadcrumb} className="mb-3" />
        )}

        {banner && (
          <PostBanner src={banner.src} alt={banner.alt} />
        )}

        <h2
          className={cn(
            'text-[1.35rem] leading-snug font-bold tracking-tight text-fg lowercase md:text-2xl',
            showEntryMeta ? 'mb-3' : 'mb-1',
          )}
        >
          {title}
        </h2>

        {showEntryMeta && metaLines && <PostEntryMeta lines={metaLines} />}

        {children}
      </div>

      {tags && tags.length > 0 && !showEntryMeta && (
        <footer className="overflow-hidden rounded-b-lg border-t border-border/60 px-4 py-3">
          <ul className="flex flex-wrap gap-x-3 gap-y-1">
            {tags.map((tag) => (
              <li key={tag} className="text-xs text-faint">
                #{tag}
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  )
}
