import { searchIndex } from '@/data/searchIndex'
import { useSearch } from '@/hooks/useSearch'
import { Post, PostBody } from '@/components/ui'
import { searchItems } from '@/utils/search'
import { cn } from '@/utils'

function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    página: 'página',
    post: 'post',
    projeto: 'projeto',
    certificado: 'certificado',
    currículo: 'currículo',
    tag: 'tag',
    status: 'status',
    link: 'link',
    perfil: 'perfil',
  }

  return labels[category] ?? category
}

type SearchResultItemProps = {
  title: string
  excerpt: string
  href: string
  category: string
  onSelect: () => void
}

function SearchResultItem({
  title,
  excerpt,
  href,
  category,
  onSelect,
}: SearchResultItemProps) {
  return (
    <li>
      <a
        href={href}
        onMouseDown={(event) => event.preventDefault()}
        onClick={onSelect}
        className="group flex cursor-pointer items-start gap-4 px-5 py-3.5 transition-colors"
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-fg lowercase transition-colors group-hover:text-link">
            {title}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-faint">
            {excerpt}
          </p>
        </div>
        <span className="shrink-0 pt-0.5 text-[0.65rem] text-faint">
          {categoryLabel(category)}
        </span>
      </a>
    </li>
  )
}

export function SearchResults() {
  const { query, clearSearch, exitSearchToResult } = useSearch()
  const trimmed = query.trim()
  const results = searchItems(query, searchIndex)

  return (
    <section aria-label="Resultados da busca" className="space-y-6">
      <Post title="busca" tags={['search', 'feed']}>
        <PostBody>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm text-muted">
              {trimmed ? (
                <>
                  {results.length} resultado{results.length === 1 ? '' : 's'} para{' '}
                  <span className="text-fg/90">&ldquo;{trimmed}&rdquo;</span>
                </>
              ) : (
                'algumas páginas do site enquanto você digita'
              )}
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="shrink-0 cursor-pointer text-xs text-faint transition-colors hover:text-link"
            >
              limpar
            </button>
          </div>
        </PostBody>
      </Post>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {results.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-muted">
              nenhum resultado para &ldquo;{trimmed}&rdquo;
            </p>
            <p className="mt-1.5 text-xs text-faint">tenta outra palavra-chave ♡</p>
          </div>
        ) : (
          <ul className={cn('divide-y divide-border/60')}>
            {results.map((item) => (
              <SearchResultItem
                key={item.id}
                title={item.title}
                excerpt={item.excerpt}
                href={item.href}
                category={item.category}
                onSelect={exitSearchToResult}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
