import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { cn } from '@/utils'
import { SkillTags } from './PostContent'

type ProjectCardProps = {
  id: string
  title: string
  description: string
  tags: string[]
  image?: string
  liveUrl?: string
  github?: string
  className?: string
}

function ProjectImage({ src, alt }: { src?: string; alt: string }) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div
        aria-hidden
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-link/15 via-surface to-link-alt/15"
      >
        <span className="text-[0.6rem] tracking-wider text-faint uppercase">preview</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className="h-full w-full object-cover"
    />
  )
}

function ExternalLink({
  href,
  label,
  className,
  onClick,
}: {
  href: string
  label: string
  className: string
  onClick?: (event: MouseEvent) => void
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} onClick={onClick}>
      {label}
    </a>
  )
}

export function ProjectCard({
  id,
  title,
  description,
  tags,
  image,
  liveUrl,
  github,
  className,
}: ProjectCardProps) {
  const projectHref = `/projetos/${id}`
  const hasLive = Boolean(liveUrl)
  const hasGithub = Boolean(github)

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-lg border border-border bg-card',
        className,
      )}
    >
      <Link
        to={projectHref}
        className="absolute inset-0 z-0 rounded-lg"
        aria-label={`ver projeto ${title}`}
      />

      <div className="relative z-10 flex flex-col sm:flex-row">
        <div className="relative shrink-0 overflow-hidden border-b border-border sm:w-36 sm:border-r sm:border-b-0 md:w-40">
          <div className="aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[9.5rem]">
            <ProjectImage src={image} alt={title} />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-4">
          <h3 className="font-semibold text-fg">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>

          <SkillTags items={tags} className="mt-3" />

          <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-xs">
            <Link
              to={projectHref}
              className="relative z-10 text-fg transition-colors hover:text-link hover:underline"
            >
              ver projeto →
            </Link>
            {hasLive && liveUrl && (
              <ExternalLink
                href={liveUrl}
                label="ver ao vivo →"
                className="relative z-10 text-link-alt hover:underline"
                onClick={(event) => event.stopPropagation()}
              />
            )}
            {hasGithub && github && (
              <ExternalLink
                href={github}
                label="código no github →"
                className="relative z-10 text-link hover:underline"
                onClick={(event) => event.stopPropagation()}
              />
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
