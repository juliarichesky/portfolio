import type { ReactNode } from 'react'
import { cn } from '@/utils'

type SkillTagsProps = {
  items: readonly string[]
  className?: string
  prominent?: boolean
}

export function SkillTags({ items, className, prominent }: SkillTagsProps) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((skill) => (
        <li
          key={skill}
          className={cn(
            'rounded-full border border-border bg-surface',
            prominent
              ? 'px-3 py-1 text-sm text-fg/90'
              : 'px-2.5 py-1 text-xs text-faint',
          )}
        >
          #{skill}
        </li>
      ))}
    </ul>
  )
}

type PostBodyProps = {
  children: ReactNode
  className?: string
}

export function Blockquote({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <blockquote
      className={cn(
        'border-l-2 border-link/35 bg-surface/40 px-4 py-3 text-sm leading-relaxed text-muted',
        className,
      )}
    >
      {children}
    </blockquote>
  )
}

export function PostBody({ children, className }: PostBodyProps) {
  return (
    <div className={cn('space-y-4 text-sm leading-[1.8] text-muted', className)}>
      {children}
    </div>
  )
}
