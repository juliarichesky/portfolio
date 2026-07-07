import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/utils'

type AccordionItemProps = {
  label: string
  children: ReactNode
  defaultOpen?: boolean
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(
        'size-4 shrink-0 text-faint transition-transform duration-200',
        open && 'rotate-180',
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path strokeLinecap="round" d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function AccordionItem({
  label,
  children,
  defaultOpen = false,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold tracking-wider text-fg uppercase transition-colors hover:bg-surface/60"
      >
        <span>{label}</span>
        <Chevron open={open} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          'overflow-hidden border-t border-border/60 bg-surface/30 px-4',
          open ? 'py-3' : 'py-0',
        )}
      >
        {open && children}
      </div>
    </div>
  )
}

export function AccordionLink({
  to,
  href,
  label,
}: {
  to?: string
  href?: string
  label: string
}) {
  const className =
    'flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold tracking-wider text-fg uppercase transition-colors hover:bg-surface/60'

  const content = (
    <>
      <span>{label}</span>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-4 shrink-0 text-faint"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path strokeLinecap="round" d="m9 6 6 6-6 6" />
      </svg>
    </>
  )

  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface/50">
      {href ? (
        <a href={href} className={className}>
          {content}
        </a>
      ) : (
        <Link to={to!} className={className}>
          {content}
        </Link>
      )}
    </div>
  )
}

type AccordionProps = {
  children: ReactNode
  className?: string
}

export function Accordion({ children, className }: AccordionProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-md border border-border bg-surface/50',
        className,
      )}
    >
      {children}
    </div>
  )
}
