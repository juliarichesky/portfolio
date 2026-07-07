import { banners, site } from '@/constants'
import {
  DiscordIcon,
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/components/icons'
import { Post, PostBody } from '@/components/ui'

type ChannelIcon = 'email' | 'github' | 'linkedin' | 'discord'

type Channel = {
  label: string
  href?: string
  display: string
  icon: ChannelIcon
}

const channels: Channel[] = [
  {
    label: 'e-mail',
    href: `mailto:${site.email}`,
    display: site.email,
    icon: 'email',
  },
  {
    label: 'github',
    href: site.github,
    display: 'github.com/juliarichesky',
    icon: 'github',
  },
  {
    label: 'linkedin',
    href: site.linkedin,
    display: 'linkedin.com/in/juliarichesky',
    icon: 'linkedin',
  },
  {
    label: 'discord',
    display: site.discord,
    icon: 'discord',
  },
]

const iconMap = {
  email: EmailIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  discord: DiscordIcon,
} as const

function ChannelIcon({ type }: { type: ChannelIcon }) {
  const Icon = iconMap[type]

  return <Icon className="size-4 shrink-0 text-link" />
}

function ChannelValue({ channel }: { channel: Channel }) {
  const className = 'text-fg transition-colors hover:text-link'

  if (!channel.href) {
    return <span className={className}>{channel.display}</span>
  }

  return (
    <a
      href={channel.href}
      target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
      rel={channel.href.startsWith('mailto:') ? undefined : 'noreferrer'}
      className={className}
    >
      {channel.display}
    </a>
  )
}

export function Contact() {
  return (
    <Post id="contato" title="contato" banner={banners.contato} tags={['contact', 'open']}>
      <PostBody>
        <p>
          aberta a conversas sobre projetos, colaborações, vagas ou só um oi
          mesmo. se você tem uma ideia e quer alguém pra construir a interface,
          me chama.
        </p>

        <div className="rounded-md border border-border bg-surface/50 p-4">
          <ul className="space-y-2 text-sm leading-[1.8] text-muted">
            {channels.map((channel) => (
              <li key={channel.label} className="flex items-start gap-2.5">
                <span className="mt-0.5">
                  <ChannelIcon type={channel.icon} />
                </span>
                <span>
                  <span className="text-faint">{channel.label}:</span>{' '}
                  <ChannelValue channel={channel} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PostBody>
    </Post>
  )
}
