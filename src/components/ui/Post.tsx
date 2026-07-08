import type { ReactNode } from 'react'
import { site } from '@/constants'
import { PinIcon } from './PinIcon'
import { PostBanner, type PostBannerConfig } from './PostBanner'
import { PostBreadcrumb, type BreadcrumbItem } from './PostBreadcrumb'
import { Tooltip } from './Tooltip'
import { formatPostDateCompact } from '@/utils'
import { cn } from '@/utils'

type EntryMetaIcon = 'location' | 'school' | 'focus' | 'award'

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
  welcome?: string
  footer?: ReactNode
  className?: string
  children: ReactNode
}

function PinnedBadge() {
  return (
    <Tooltip label="fixado" className="absolute -top-3 -right-3 z-10">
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
  const className = 'size-4 shrink-0 self-center text-link'

  if (type === 'location') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    )
  }

  if (type === 'school') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
      </svg>
    )
  }

  if (type === 'award') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H8v2h8v-2h-3v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
      </svg>
    )
  }

  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    </svg>
  )
}

function PostEntryMeta({ lines }: { lines: EntryMetaItem[] }) {
  return (
    <div className="mb-5 rounded-md border border-border bg-surface/50 p-4">
      <ul className="space-y-2 text-sm leading-[1.8] text-muted">
        {lines.map((line) => (
          <li key={line.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <MetaLineIcon type={line.icon} />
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

function PostHeader({
  title,
  date,
  tags,
}: {
  title: string
  date: Date
  tags?: string[]
}) {
  return (
    <header className="post-header">
      <h2 className="post-header__title">{title}</h2>

      <div className="post-header__meta">
        <span className="post-header__item">
          <span className="post-header__label">postado em:</span>{' '}
          <time className="post-header__value post-header__date" dateTime={date.toISOString()}>
            {formatPostDateCompact(date)}
          </time>
        </span>

        <span className="post-header__sep" aria-hidden>
          ✿
        </span>

        <span className="post-header__item">
          <span className="post-header__label">autora:</span>{' '}
          <span className="post-header__value">{site.name}</span>
        </span>

        {tags && tags.length > 0 && (
          <>
            <span className="post-header__sep" aria-hidden>
              ✿
            </span>
            <span className="post-header__item">
              <span className="post-header__label">tags:</span>{' '}
              <span className="post-header__value">{tags.join(', ')}</span>
            </span>
          </>
        )}
      </div>
    </header>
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
  welcome,
  footer,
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

      <div className="overflow-hidden rounded-lg">
        <div className="px-5 py-5">
          {breadcrumb && breadcrumb.length > 0 && (
            <PostBreadcrumb items={breadcrumb} className="mb-3" />
          )}

          <PostHeader title={title} date={date} tags={tags} />

          {banner && (
            <PostBanner src={banner.src} alt={banner.alt} />
          )}

          {welcome && (
            <p className="mb-4 text-sm leading-[1.8] text-muted">{welcome}</p>
          )}

          {showEntryMeta && metaLines && <PostEntryMeta lines={metaLines} />}

          {children}
        </div>

        {footer}
      </div>
    </article>
  )
}
