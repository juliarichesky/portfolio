import { cn } from '@/utils'

const LOGO_SRC =
  'https://api.iconify.design/mdi/code-tags.svg?color=%23c9a0b0'

type SiteLogoProps = {
  className?: string
}

export function SiteLogo({ className }: SiteLogoProps) {
  return (
    <img
      src={LOGO_SRC}
      alt=""
      width={40}
      height={40}
      decoding="async"
      className={cn('size-10 shrink-0 object-contain', className)}
    />
  )
}
