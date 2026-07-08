import { site } from '@/constants'
import { heroEntryMeta } from '@/constants/hero'
import { BioText } from '@/components/ui/BioText'
import { HeroMusicPlayer } from './HeroMusicPlayer'

function MetaLineIcon({ type }: { type: (typeof heroEntryMeta)[number]['icon'] }) {
  const className = 'size-4 shrink-0 self-center text-link'

  if (type === 'location') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
      </svg>
    )
  }

  if (type === 'school') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
      </svg>
    )
  }

  if (type === 'award') {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H8v2h8v-2h-3v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
      </svg>
    )
  }

  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    </svg>
  )
}

export function HeroMobile() {
  const firstName = site.name.split(' ')[0].toLowerCase()

  return (
    <section id="inicio" className="md:hidden">
      <div className="-mx-5 border-b border-border">
        <HeroMusicPlayer variant="nav" />
      </div>

      <div className="space-y-5 pt-5">
      <div className="flex flex-col items-center gap-5 text-center">
        <img
          src={site.avatar}
          alt={site.name}
          className="size-[min(72vw,15rem)] rounded-full border border-border object-cover"
        />
        <h1 className="text-2xl font-semibold tracking-tight text-fg">
          olá, me chamo {firstName}
        </h1>
      </div>

      <BioText
        text={site.bio}
        className="text-center text-sm leading-relaxed text-muted"
      />

      <p className="text-center text-sm leading-[1.8] text-muted">{site.welcome}</p>

      <div className="rounded-md border border-border bg-surface/50 p-4">
        <ul className="space-y-2 text-sm leading-[1.8] text-muted">
          {heroEntryMeta.map((line) => (
            <li key={line.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <MetaLineIcon type={line.icon} />
              <span>
                <span className="text-faint">{line.label}:</span>{' '}
                <span className="text-fg">{line.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-center text-sm leading-[1.8] text-muted">{site.description}</p>
      </div>
    </section>
  )
}
