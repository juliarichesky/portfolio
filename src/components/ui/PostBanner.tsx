import { cn } from '@/utils'

export type PostBannerConfig = {
  src?: string
  alt?: string
}

type PostBannerProps = PostBannerConfig & {
  className?: string
}

export function PostBanner({ src, alt, className }: PostBannerProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? ''}
        className={cn(
          'mb-4 aspect-[21/9] w-full rounded-md border border-border object-cover',
          className,
        )}
      />
    )
  }

  return (
    <div
      aria-hidden
      className={cn(
        'mb-4 flex aspect-[21/9] w-full items-center justify-center rounded-md border border-dashed border-border/70 bg-gradient-to-br from-link/10 via-surface to-link-alt/10',
        className,
      )}
    >
      <span className="text-[0.65rem] tracking-wider text-faint uppercase">banner</span>
    </div>
  )
}
