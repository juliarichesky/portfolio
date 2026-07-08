import { getStackIconUrl, getStackItemByTag } from '@/constants/stack'

type ProjectStackIconsProps = {
  tags: string[]
}

export function ProjectStackIcons({ tags }: ProjectStackIconsProps) {
  return (
    <ul className="project-card__stack" aria-label="stack do projeto">
      {tags.map((tag) => {
        const item = getStackItemByTag(tag)
        if (!item) return null

        return (
          <li key={tag} className="project-card__stack-item" data-stack={item.id}>
            <img
              src={getStackIconUrl(item)}
              alt={item.label}
              width={18}
              height={18}
              loading="lazy"
              decoding="async"
              className="project-card__stack-icon"
            />
          </li>
        )
      })}
    </ul>
  )
}
