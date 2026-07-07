import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { navigation, site } from '@/constants'
import { CertificateIcon, DiscordIcon, ResumeIcon } from '@/components/icons'
import { SearchInput } from '@/components/search'
import { Tooltip } from '@/components/ui/Tooltip'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/utils'

const socialLinks = [
  { label: 'github', href: site.github },
  { label: 'linkedin', href: site.linkedin },
  { label: 'e-mail', href: site.email ? `mailto:${site.email}` : '' },
].filter((link) => link.href)

const navIcons: Record<string, ReactNode> = {
  início: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  ),
  sobre: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="12" cy="8" r="3.5" />
      <path strokeLinecap="round" d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    </svg>
  ),
  projetos: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </svg>
  ),
  contato: (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" d="M4 6h16v12H4V6Z" />
      <path strokeLinecap="round" d="m4 7 8 6 8-6" />
    </svg>
  ),
  certificados: <CertificateIcon />,
  currículo: <ResumeIcon />,
}

function BioText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return (
    <p className="text-sm leading-relaxed text-muted">
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </p>
  )
}

type SidebarContentProps = {
  onNavigate?: () => void
  className?: string
}

export function SidebarContent({ onNavigate, className }: SidebarContentProps) {
  const year = new Date().getFullYear()
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className={cn('space-y-5', className)}>
      <header className="flex items-start gap-3">
        <img
          src={site.icon}
          alt=""
          className="size-10 shrink-0 rounded-full border border-border object-cover"
        />
        <div className="min-w-0 pt-0.5">
          <Link
            to="/"
            className="block truncate text-sm font-semibold text-fg hover:text-link"
            onClick={onNavigate}
          >
            {site.name}
          </Link>
          <p className="mt-0.5 text-xs text-faint">
            {site.title} · {site.location}
          </p>
        </div>
      </header>

      <img
        src={site.avatar}
        alt={site.name}
        className="aspect-square w-full rounded-lg border border-border object-cover"
      />

      <BioText text={site.bio} />

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            className="text-link hover:underline"
            onClick={onNavigate}
          >
            {link.label}
          </a>
        ))}
        {site.discord && (
          <span className="inline-flex items-center gap-2">
            <DiscordIcon className="size-3.5 shrink-0 text-link/75" />
            <span className="text-link">{site.discord}</span>
          </span>
        )}
      </p>

      <div className="hidden md:block">
        <SearchInput onNavigate={onNavigate} />
      </div>

      <nav aria-label="Navegação principal">
        <ul className="grid w-full grid-cols-6">
          {navigation.map((item) => (
            <li key={item.href} className="flex justify-center">
              <Tooltip label={item.label}>
                <Link
                  to={item.href}
                  className={cn(
                    'flex size-9 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-link',
                  )}
                  onClick={onNavigate}
                >
                  <span className="sr-only">{item.label}</span>
                  {navIcons[item.label]}
                </Link>
              </Tooltip>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-between border-t border-border/50 pt-4 md:hidden">
        <span className="text-xs text-faint">{isDark ? 'light mode' : 'dark mode'}</span>
        <ThemeToggle showTooltip={false} />
      </div>

      <footer className="pt-4 md:border-t md:border-border/50">
        <p className="text-[0.65rem] text-faint">
          © {year} {site.handle}
        </p>
      </footer>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="hidden w-[280px] shrink-0 md:block">
      <div className="sticky top-8">
        <SidebarContent />
      </div>
    </aside>
  )
}
