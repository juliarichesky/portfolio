import type { ComponentType } from 'react'
import { site } from '@/constants'
import { DiscordIcon, EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/icons'
import { Tooltip } from '@/components/ui/Tooltip'
import { cn } from '@/utils'
import { navIconButtonClassName, navIconClass } from './navIconButton'

type SocialLinksProps = {
  className?: string
  direction?: 'column' | 'row'
}

type SocialLinkItem = {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const socialLinks: SocialLinkItem[] = [
  { label: 'github', href: site.github, icon: GitHubIcon },
  { label: 'linkedin', href: site.linkedin, icon: LinkedInIcon },
  { label: 'e-mail', href: site.email ? `mailto:${site.email}` : '', icon: EmailIcon },
  { label: 'discord', href: site.discordUrl, icon: DiscordIcon },
].filter((link) => link.href)

export function SocialLinks({ className, direction = 'column' }: SocialLinksProps) {
  return (
    <div
      className={cn(
        direction === 'column' ? 'flex flex-col gap-2' : 'flex items-center gap-2',
        className,
      )}
    >
      {socialLinks.map((link) => {
        const Icon = link.icon
        const isEmail = link.href.startsWith('mailto:')

        return (
          <Tooltip key={link.label} label={link.label}>
            <a
              href={link.href}
              target={isEmail ? undefined : '_blank'}
              rel={isEmail ? undefined : 'noreferrer'}
              aria-label={link.label}
              className={navIconButtonClassName('size-9')}
            >
              <Icon className={navIconClass} />
            </a>
          </Tooltip>
        )
      })}
    </div>
  )
}
