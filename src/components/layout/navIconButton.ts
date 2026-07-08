import { cn } from '@/utils'

export const navIconClass = 'size-4 shrink-0'

export function navIconButtonClassName(className?: string) {
  return cn(
    'flex cursor-pointer items-center justify-center rounded-md border border-border text-muted transition-colors',
    'hover:border-link/40 hover:bg-surface hover:text-link',
    className,
  )
}

export function navMenuLinkClassName(className?: string) {
  return cn(
    'flex w-full cursor-pointer items-center gap-3 rounded-md border border-transparent px-3 py-2.5 text-sm text-muted transition-colors',
    'hover:border-link/40 hover:bg-surface hover:text-link',
    className,
  )
}
