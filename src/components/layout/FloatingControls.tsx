import { useEffect, useState } from 'react'
import { Tooltip } from '@/components/ui/Tooltip'
import { navIconButtonClassName, navIconClass } from './navIconButton'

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
    <Tooltip label="voltar ao topo">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="voltar ao topo"
        className={navIconButtonClassName('size-9')}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={navIconClass}
          fill="currentColor"
        >
          <path d="M8 11h3v10h2V11h3l-4-4-4 4zM4 20h16v2H4v-2z" />
        </svg>
      </button>
    </Tooltip>
  )
}

export function FloatingControls() {
  return (
    <div className="fixed right-4 bottom-6 z-50 hidden md:bottom-8 md:block">
      <BackToTopButton />
    </div>
  )
}
