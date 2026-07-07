import { useSearch } from '@/hooks/useSearch'
import { cn } from '@/utils'

type SearchInputProps = {
  className?: string
  onNavigate?: () => void
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <circle cx="11" cy="11" r="6" />
      <path strokeLinecap="round" d="m16 16 4 4" />
    </svg>
  )
}

export function SearchInput({ className, onNavigate }: SearchInputProps) {
  const { query, setQuery, setFocused, inputRef } = useSearch()
  const hasQuery = query.trim().length > 0

  return (
    <label className={cn('block', className)}>
      <span className="sr-only">buscar no site</span>
      <div
        className={cn(
          'flex h-9 items-center gap-2 rounded-md border px-3 transition-all duration-200',
          'border-border bg-surface/50',
          'focus-within:border-link/35 focus-within:bg-surface',
        )}
      >
        <SearchIcon className="size-3.5 shrink-0 text-faint" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            if (event.target.value.trim()) onNavigate?.()
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="buscar..."
          className="min-w-0 flex-1 bg-transparent text-sm text-fg placeholder:text-faint focus:outline-none"
          onKeyDown={(event) => {
            if (event.key === 'Enter') onNavigate?.()
          }}
        />
        {hasQuery && (
          <button
            type="button"
            aria-label="Limpar busca"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-faint transition-colors hover:text-fg"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
    </label>
  )
}
