import type { MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ProjectStackIcons } from './ProjectStackIcons'
import { cn } from '@/utils'

type ProjectCardProps = {
  id: string
  title: string
  description: string
  tags: string[]
  image?: string
  logo?: string
  liveUrl?: string
  github?: string
  className?: string
}

function ProjectImage({
  src,
  alt,
  variant,
}: {
  src?: string
  alt: string
  variant: 'preview' | 'logo'
}) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div
        aria-hidden={variant === 'logo'}
        className={cn('project-card__placeholder', `project-card__placeholder--${variant}`)}
      >
        <span>logo</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setError(true)}
      className={cn('project-card__image', `project-card__image--${variant}`)}
    />
  )
}

function ExternalLink({
  href,
  label,
  onClick,
  className,
}: {
  href: string
  label: string
  onClick?: (event: MouseEvent) => void
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={onClick}
    >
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
  logo,
  liveUrl,
  github,
  className,
}: ProjectCardProps) {
  const projectHref = `/projetos/${id}`

  return (
    <article className={cn('project-card', className)}>
      <Link to={projectHref} className="project-card__thumb" aria-label={`ver projeto ${title}`}>
        <ProjectImage src={image} alt={title} variant="preview" />
        <ProjectImage src={logo ?? image} alt="" variant="logo" />
      </Link>

      <div className="project-card__content">
        <div className="project-card__heading">
          <h3 className="project-card__title">{title}</h3>
          <span className="project-card__heading-sep" aria-hidden>
            ·
          </span>
          <ProjectStackIcons tags={tags} />
        </div>

        <p className="project-card__description">{description}</p>

        <div className="project-card__links">
          <Link to={projectHref} className="project-card__link">
            ver projeto →
          </Link>
          {liveUrl && (
            <>
              <span className="project-card__link-sep" aria-hidden>
                ·
              </span>
              <ExternalLink href={liveUrl} label="ao vivo →" className="project-card__link" />
            </>
          )}
          {github && (
            <>
              <span className="project-card__link-sep" aria-hidden>
                ·
              </span>
              <ExternalLink href={github} label="ver repositório →" className="project-card__link" />
            </>
          )}
        </div>
      </div>
    </article>
  )
}
