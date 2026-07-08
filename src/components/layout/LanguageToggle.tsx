import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Tooltip } from '@/components/ui/Tooltip'
import { cn } from '@/utils'
import { navIconButtonClassName, navIconClass } from './navIconButton'

const languages = [
  { code: 'pt', label: 'português', hint: 'pt-br' },
  { code: 'en', label: 'english', hint: 'en-us' },
] as const

type LanguageCode = (typeof languages)[number]['code']

type LanguageToggleProps = {
  className?: string
  buttonClassName?: string
}

function GlobeIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={navIconClass}
      fill="currentColor"
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
  )
}

export function LanguageToggle({ className, buttonClassName }: LanguageToggleProps) {
  const panelId = useId()
  const containerRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<LanguageCode>('pt')

  const close = () => setOpen(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const selectLanguage = (code: LanguageCode) => {
    setSelected(code)
    close()
  }

  const button = (
    <button
      type="button"
      aria-label="alterar idioma"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={panelId}
      onClick={() => setOpen((value) => !value)}
      className={navIconButtonClassName(
        cn('size-9', open && 'border-link/40 bg-surface text-link', buttonClassName),
      )}
    >
      <GlobeIcon />
    </button>
  )

  return (
    <>
      <div ref={containerRef} className={cn('relative', className)}>
        {open ? button : <Tooltip label="alterar idioma">{button}</Tooltip>}
      </div>

      {createPortal(
        <div
          className={cn(
            'fixed inset-0 z-260',
            open ? 'pointer-events-auto' : 'pointer-events-none',
          )}
        >
          <button
            type="button"
            aria-label="fechar seleção de idioma"
            className={cn(
              'absolute inset-0 cursor-pointer bg-bg/70 transition-opacity duration-300',
              open ? 'opacity-100' : 'opacity-0',
            )}
            onClick={close}
          />

          <aside
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="selecionar idioma"
            className={cn(
              'absolute top-0 right-0 flex h-full w-[min(300px,88vw)] flex-col border-l border-border bg-bg shadow-xl transition-transform duration-300 ease-out',
              open ? 'translate-x-0' : 'translate-x-full',
            )}
          >
            <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-fg">idioma</h2>
                <p className="mt-0.5 text-xs text-faint">selecione o idioma do site</p>
              </div>
              <button
                type="button"
                aria-label="fechar"
                onClick={close}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                >
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-4" role="listbox" aria-label="idiomas disponíveis">
              <ul className="space-y-2">
                {languages.map((language) => {
                  const isSelected = selected === language.code

                  return (
                    <li key={language.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => selectLanguage(language.code)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md border px-4 py-3 text-left transition-colors',
                          isSelected
                            ? 'border-link/40 bg-surface text-fg'
                            : 'border-border text-muted hover:border-link/30 hover:bg-surface hover:text-fg',
                        )}
                      >
                        <span>
                          <span className="block text-sm">{language.label}</span>
                          <span className="mt-0.5 block text-xs text-faint">{language.hint}</span>
                        </span>
                        {isSelected ? (
                          <span className="text-link" aria-hidden>
                            ✓
                          </span>
                        ) : (
                          <span className="size-3.5" aria-hidden />
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>
        </div>,
        document.body,
      )}
    </>
  )
}
