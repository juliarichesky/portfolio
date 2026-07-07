import { Link } from 'react-router-dom'
import { cn } from '@/utils'

export type BreadcrumbItem = {
  label: string
  href?: string
}

type PostBreadcrumbProps = {
  items: BreadcrumbItem[]
  className?: string
}

export function PostBreadcrumb({ items, className }: PostBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-xs text-faint', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link to={item.href} className="transition-colors hover:text-link">
                {item.label}
              </Link>
            ) : (
              <span className="text-muted">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
