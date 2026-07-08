import { Link } from 'react-router-dom'

type PostFooterLinkProps = {
  to?: string
  href?: string
  label: string
}

export function PostFooterLink({ to, href, label }: PostFooterLinkProps) {
  const content = (
    <>
      <span className="post-footer-link__label">{label}</span>
      <span className="post-footer-link__icon" aria-hidden>
        →
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className="post-footer-link">
        {content}
      </a>
    )
  }

  return (
    <Link to={to!} className="post-footer-link">
      {content}
    </Link>
  )
}
