import { useEffect, useState } from 'react'
import { Tooltip } from '@/components/ui/Tooltip'
import { cn } from '@/utils'
import { ThemeToggle } from './ThemeToggle'

function controlButtonClassName() {
  return cn(
    'flex size-9 cursor-pointer items-center justify-center rounded-md border border-border bg-card/90 text-fg backdrop-blur-sm transition-colors',
    'hover:border-link/40 hover:bg-surface',
  )
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <Tooltip label="back to top" placement="left">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="voltar ao topo"
        className={cn(
          controlButtonClassName(),
          'border-link/35 hover:border-link',
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4 text-link"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5M7 10l5-5 5 5" />
        </svg>
      </button>
    </Tooltip>
  )
}

export function FloatingControls() {
  return (
    <>
      <div className="fixed top-4 right-4 z-50 hidden md:block">
        <ThemeToggle />
      </div>

      <div className="fixed right-4 bottom-6 z-50 md:bottom-8">
        <BackToTopButton />
      </div>
    </>
  )
}
