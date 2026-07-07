import type { ComponentProps } from 'react'
import { cn } from '@/utils'

type ButtonProps = ComponentProps<'a'>

export function Button({ className, ...props }: ButtonProps) {
  return (
    <a
      className={cn(
        'text-link underline decoration-link/30 underline-offset-[3px] hover:decoration-link',
        className,
      )}
      {...props}
    />
  )
}
