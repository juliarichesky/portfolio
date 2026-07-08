import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '@/constants'
import { WhatsAppIcon } from '@/components/icons'
import { SidebarMobileContent } from './Sidebar'
import { SiteLogo } from './SiteLogo'
import { cn } from '@/utils'

export function MobileNav() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm md:hidden">
        <div className="flex h-14 items-center gap-3 px-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-sidebar"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="relative z-10 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <>
                <path strokeLinecap="round" d="M4 7h16" />
                <path strokeLinecap="round" d="M4 12h16" />
                <path strokeLinecap="round" d="M4 17h16" />
              </>
            </svg>
          </button>

          <Link
            to="/"
            className="block min-w-0 flex-1 truncate text-center text-sm font-semibold text-fg"
          >
            {site.handle}
          </Link>

          <a
            href={site.whatsappUrl || '#'}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            onClick={(event) => {
              if (!site.whatsappUrl) event.preventDefault()
            }}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            <WhatsAppIcon className="size-5" />
          </a>
        </div>
      </header>

      <div
        className={cn(
          'fixed inset-0 z-50 md:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <button
          type="button"
          aria-label="Fechar menu"
          className={cn(
            'absolute inset-0 cursor-pointer bg-bg/70 transition-opacity duration-300',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={close}
        />

        <aside
          id="mobile-sidebar"
          className={cn(
            'absolute top-0 left-0 h-full w-[min(300px,88vw)] overflow-y-auto border-r border-border bg-bg px-5 py-5 shadow-xl transition-transform duration-300 ease-out',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="mb-4 flex items-start gap-3">
            <SiteLogo />
            <div className="min-w-0 flex-1 pt-0.5">
              <Link
                to="/"
                onClick={close}
                className="block truncate text-sm font-semibold text-fg hover:text-link"
              >
                {site.name}
              </Link>
              <p className="mt-0.5 truncate text-xs text-faint">{site.title}</p>
            </div>
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={close}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <SidebarMobileContent onNavigate={close} />
        </aside>
      </div>
    </>
  )
}
