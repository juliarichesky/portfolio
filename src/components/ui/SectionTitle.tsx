import type { ReactNode } from 'react'
import { cn } from '@/utils'

type SectionTitleProps = {
  children: string
  icon?: ReactNode
  className?: string
}

export function SectionTitle({ children, icon, className }: SectionTitleProps) {
  return (
    <h3
      className={cn(
        'mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-fg uppercase',
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </h3>
  )
}
