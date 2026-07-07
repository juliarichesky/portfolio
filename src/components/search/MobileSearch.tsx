import { useEffect, useState } from 'react'
import { useSearch } from '@/hooks/useSearch'
import { cn } from '@/utils'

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

export function MobileSearch({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const { query, setQuery, setFocused, isActive, clearSearch, focusSearch, inputRef } =
    useSearch()
  const [open, setOpen] = useState(false)

  const setExpanded = (value: boolean) => {
    setOpen(value)
    onOpenChange?.(value)
  }

  const close = () => {
    clearSearch()
    setExpanded(false)
  }

  const expand = () => {
    setExpanded(true)
    focusSearch()
  }

  useEffect(() => {
    if (!isActive) setExpanded(false)
  }, [isActive])

  return (
    <div
      className={cn(
        'absolute top-1/2 right-0 -translate-y-1/2 transition-[left,width] duration-300 ease-out',
        open ? 'left-0' : 'w-9',
      )}
    >
      <div
        className={cn(
          'flex h-9 items-center overflow-hidden rounded-md border transition-all duration-300 ease-out',
          open
            ? 'border-border bg-surface px-2.5'
            : 'border-transparent bg-transparent',
        )}
      >
        {open ? (
          <>
            <SearchIcon className="size-4 shrink-0 text-faint" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="buscar..."
              className="min-w-0 flex-1 bg-transparent px-2 text-sm text-fg placeholder:text-faint focus:outline-none"
            />
            <button
              type="button"
              aria-label="Fechar busca"
              onClick={close}
              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:text-fg"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </>
        ) : (
          <button
            type="button"
            aria-label="Buscar"
            onClick={expand}
            className="flex size-9 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
          >
            <SearchIcon className="size-5" />
          </button>
        )}
      </div>
    </div>
  )
}
