import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type SearchContextValue = {
  query: string
  setQuery: (value: string) => void
  focused: boolean
  setFocused: (value: boolean) => void
  isActive: boolean
  clearSearch: () => void
  exitSearchToResult: () => void
  focusSearch: () => void
  inputRef: React.RefObject<HTMLInputElement | null>
}

const SearchContext = createContext<SearchContextValue | null>(null)

function resetScrollOnSearchExit() {
  window.scrollTo({ top: 0, behavior: 'auto' })

  const { pathname, search, hash } = window.location
  if (hash) {
    window.history.replaceState(null, '', `${pathname}${search}`)
  }
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const wasActive = useRef(false)
  const skipScrollOnExit = useRef(false)

  const isActive = focused || query.trim().length > 0

  const dismissSearch = useCallback(() => {
    setQuery('')
    setFocused(false)
    inputRef.current?.blur()
  }, [])

  const clearSearch = useCallback(() => {
    skipScrollOnExit.current = false
    dismissSearch()
  }, [dismissSearch])

  const exitSearchToResult = useCallback(() => {
    skipScrollOnExit.current = true
    dismissSearch()
  }, [dismissSearch])

  const focusSearch = useCallback(() => {
    setFocused(true)
    requestAnimationFrame(() => inputRef.current?.focus())
  }, [])

  useEffect(() => {
    if (wasActive.current && !isActive) {
      if (!skipScrollOnExit.current) {
        resetScrollOnSearchExit()
      }
      skipScrollOnExit.current = false
    }

    wasActive.current = isActive
  }, [isActive])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isActive) {
        clearSearch()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [clearSearch, isActive])

  const value = useMemo(
    () => ({
      query,
      setQuery,
      focused,
      setFocused,
      isActive,
      clearSearch,
      exitSearchToResult,
      focusSearch,
      inputRef,
    }),
    [query, focused, isActive, clearSearch, exitSearchToResult, focusSearch],
  )

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider')
  }
  return context
}
