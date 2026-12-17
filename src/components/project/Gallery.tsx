import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Screenshot } from '../../types/project'
import ProjectBlock from './ProjectBlock'

export default function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  const [active, setActive] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const count = screenshots.length

  const step = useCallback(
    (delta: number) => {
      setActive((i) => (i === null ? i : (i + delta + count) % count))
    },
    [count],
  )

  const close = useCallback(() => {
    setActive(null)
    openerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [active, close, step])

  if (count === 0) return null

  return (
    <ProjectBlock title="screenshots">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {screenshots.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              className="group block w-full overflow-hidden rounded-lg border border-border bg-surface text-left"
              onClick={(e) => {
                openerRef.current = e.currentTarget
                setActive(i)
              }}
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className="aspect-video w-full object-cover transition-opacity group-hover:opacity-90"
              />
              <span className="block px-3 py-2 font-mono text-xs text-muted">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-bg/95 p-4"
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close viewer"
            onClick={close}
            className="absolute right-4 top-4 rounded-md border border-border p-2 text-text hover:bg-surface-2"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <img
            src={screenshots[active].src}
            alt={screenshots[active].alt}
            className="max-h-[75vh] max-w-full rounded-lg border border-border object-contain"
          />
          <p className="font-mono text-sm text-muted">
            {screenshots[active].caption} ({active + 1}/{count})
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={() => step(-1)}
              className="rounded-md border border-border p-2 hover:bg-surface-2"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={() => step(1)}
              className="rounded-md border border-border p-2 hover:bg-surface-2"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </ProjectBlock>
  )
}
