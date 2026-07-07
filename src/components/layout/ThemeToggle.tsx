import { useTheme } from '@/hooks/useTheme'
import { Tooltip } from '@/components/ui/Tooltip'
import { cn } from '@/utils'

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 14.5A7.5 7.5 0 0 1 9.5 4 6 6 0 1 0 20 14.5Z"
      />
    </svg>
  )
}

type ThemeToggleProps = {
  className?: string
  showTooltip?: boolean
  tooltipPlacement?: 'left' | 'bottom'
}

export function ThemeToggle({
  className,
  showTooltip = true,
  tooltipPlacement = 'left',
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  const button = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'ativar light mode' : 'ativar dark mode'}
      className={cn(
        'flex size-9 cursor-pointer items-center justify-center rounded-md border border-border bg-card/90 text-fg backdrop-blur-sm transition-colors',
        'hover:border-link/40 hover:bg-surface',
        className,
      )}
    >
      {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
    </button>
  )

  if (!showTooltip) return button

  return (
    <Tooltip label={isDark ? 'light mode' : 'dark mode'} placement={tooltipPlacement}>
      {button}
    </Tooltip>
  )
}
