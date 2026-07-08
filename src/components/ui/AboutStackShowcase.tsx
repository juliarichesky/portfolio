import { cn } from '@/utils'
import { StackGrid } from './StackGrid'

export function AboutStackShowcase({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-md border border-border bg-surface/50 p-4', className)}>
      <StackGrid />
    </div>
  )
}
