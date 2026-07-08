import { Link } from 'react-router-dom'
import { site } from '@/constants'
import { BioText } from '@/components/ui/BioText'
import { cn } from '@/utils'
import { SidebarNav } from './SidebarNav'
import { SiteLogo } from './SiteLogo'
import { LanguageToggle } from './LanguageToggle'
import { SocialLinks } from './SocialLinks'

type SidebarContentProps = {
  onNavigate?: () => void
  className?: string
}

export function SidebarContent({ onNavigate, className }: SidebarContentProps) {
  return (
    <div className={cn('space-y-5', className)}>
      <header className="flex items-start gap-3">
        <SiteLogo />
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

      <div className="space-y-3">
        <div className="overflow-hidden rounded-lg border border-border">
          <img
            src={site.avatar}
            alt={site.name}
            className="aspect-square w-full object-cover"
          />

          <div className="border-t border-border px-4 py-4">
            <BioText text={site.bio} />
          </div>

          <SidebarNav onNavigate={onNavigate} />
        </div>

        <div className="flex items-center justify-center gap-2">
          <LanguageToggle />
          <SocialLinks direction="row" />
        </div>
      </div>
    </div>
  )
}

export function SidebarMobileContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-lg border border-border">
        <SidebarNav onNavigate={onNavigate} variant="flat" />
      </div>

      <div className="flex items-center justify-center gap-2">
        <LanguageToggle />
        <SocialLinks direction="row" />
      </div>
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
