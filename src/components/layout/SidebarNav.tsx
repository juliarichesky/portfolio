import { useState } from 'react'
import { Link } from 'react-router-dom'
import { navigation } from '@/constants'
import { cn } from '@/utils'
import { navIconClass, navMenuLinkClassName } from './navIconButton'
import { navIcons } from './navIcons'

const MENU_OPEN_STORAGE_KEY = 'sidebar-menu-open'

function readMenuOpen() {
  try {
    return localStorage.getItem(MENU_OPEN_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function writeMenuOpen(open: boolean) {
  try {
    localStorage.setItem(MENU_OPEN_STORAGE_KEY, String(open))
  } catch {
    // ignore storage errors
  }
}

type SidebarNavProps = {
  onNavigate?: () => void
  className?: string
  variant?: 'collapsible' | 'flat'
}

export function SidebarNav({
  onNavigate,
  className,
  variant = 'collapsible',
}: SidebarNavProps) {
  const [open, setOpen] = useState(readMenuOpen)

  const toggleOpen = () => {
    setOpen((value) => {
      const next = !value
      writeMenuOpen(next)
      return next
    })
  }

  const handleNavigate = () => {
    onNavigate?.()
  }

  if (variant === 'flat') {
    return (
      <nav
        aria-label="Navegação principal"
        className={cn('px-2 py-2', className)}
      >
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={cn(navMenuLinkClassName(), '[&_svg]:size-4')}
                onClick={handleNavigate}
              >
                {navIcons[item.label]}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <div className={cn('border-t border-border', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="sidebar-nav-menu"
        onClick={toggleOpen}
        className={cn(
          'flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-sm text-muted transition-colors',
          'hover:bg-surface hover:text-link',
          open && 'bg-surface/60 text-fg',
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={navIconClass}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path strokeLinecap="round" d="M4 7h16" />
          <path strokeLinecap="round" d="M4 12h16" />
          <path strokeLinecap="round" d="M4 17h16" />
        </svg>
        <span className="flex-1 text-left">menu</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={cn(
            'size-4 shrink-0 transition-transform duration-300 ease-in-out',
            open && 'rotate-180',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path strokeLinecap="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-in-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            id="sidebar-nav-menu"
            aria-label="Navegação principal"
            inert={!open}
            className={cn(
              'border-t border-border px-2 py-2 transition-opacity duration-300 ease-in-out',
              open ? 'opacity-100' : 'opacity-0',
            )}
          >
            <ul className="space-y-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(navMenuLinkClassName(), '[&_svg]:size-4')}
                    onClick={handleNavigate}
                    tabIndex={open ? undefined : -1}
                  >
                    {navIcons[item.label]}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  )
}
