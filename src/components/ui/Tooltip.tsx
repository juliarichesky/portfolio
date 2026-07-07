import {
  useCallback,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/utils'

type TooltipPlacement = 'cursor' | 'left' | 'bottom'

type TooltipProps = {
  label: string
  children: ReactNode
  className?: string
  placement?: TooltipPlacement
}

const OFFSET = 10

function estimateTooltipWidth(label: string) {
  return Math.min(Math.max(label.length * 7.5 + 28, 72), 200)
}

export function Tooltip({
  label,
  children,
  className,
  placement = 'cursor',
}: TooltipProps) {
  const triggerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [anchor, setAnchor] = useState<TooltipPlacement>('cursor')

  const clampCursorPosition = useCallback((x: number, y: number) => {
    const margin = 12
    const width = estimateTooltipWidth(label)
    const height = 36

    return {
      x: Math.min(Math.max(x, margin), window.innerWidth - width - margin),
      y: Math.min(Math.max(y, margin), window.innerHeight - height - margin),
    }
  }, [label])

  const showAtCursor = (event: MouseEvent) => {
    setAnchor('cursor')
    setCoords(clampCursorPosition(event.clientX + OFFSET, event.clientY + OFFSET))
    setVisible(true)
  }

  const showAnchored = useCallback((side: 'left' | 'bottom') => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (!rect) return

    const margin = 12
    const width = estimateTooltipWidth(label)
    const height = 36

    if (side === 'left') {
      const x = rect.left - OFFSET
      const y = rect.top + rect.height / 2

      setAnchor('left')
      setCoords({
        x: Math.max(margin + width, x),
        y: Math.min(Math.max(y, margin + height / 2), window.innerHeight - margin - height / 2),
      })
      setVisible(true)
      return
    }

    const x = rect.left + rect.width / 2
    const y = rect.bottom + OFFSET

    setAnchor('bottom')
    setCoords({
      x: Math.min(Math.max(x, margin + width / 2), window.innerWidth - margin - width / 2),
      y: Math.min(y, window.innerHeight - height - margin),
    })
    setVisible(true)
  }, [label])

  const handleMouseMove = (event: MouseEvent) => {
    if (!visible || placement !== 'cursor') return
    setCoords(clampCursorPosition(event.clientX + OFFSET, event.clientY + OFFSET))
  }

  const handleMouseEnter = (event: MouseEvent) => {
    if (placement === 'cursor') {
      showAtCursor(event)
      return
    }

    showAnchored(placement)
  }

  const handleMouseLeave = () => setVisible(false)

  const handleFocus = () => {
    if (placement === 'cursor') {
      showAnchored('bottom')
      return
    }

    showAnchored(placement)
  }

  const handleBlur = (event: FocusEvent) => {
    if (triggerRef.current?.contains(event.relatedTarget as Node)) return
    setVisible(false)
  }

  const transform =
    anchor === 'left'
      ? 'translate(-100%, -50%)'
      : anchor === 'bottom'
        ? 'translateX(-50%)'
        : undefined

  return (
    <>
      <div
        ref={triggerRef}
        className={cn('inline-flex', className)}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onFocusCapture={handleFocus}
        onBlurCapture={handleBlur}
      >
        {children}
      </div>

      {visible &&
        createPortal(
          <span
            role="tooltip"
            style={{
              left: coords.x,
              top: coords.y,
              transform,
            }}
            className="pointer-events-none fixed z-[250] rounded-md border border-border bg-tooltip px-3.5 py-2 text-sm leading-none font-normal text-fg lowercase whitespace-nowrap shadow-lg"
          >
            {label}
          </span>,
          document.body,
        )}
    </>
  )
}
