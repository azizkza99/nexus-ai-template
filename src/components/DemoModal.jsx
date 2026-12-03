import { useEffect, useRef } from 'react'
import { t } from '../translations'

export default function DemoModal({
  isOpen,
  onClose,
  onOpenDashboard,
  lang,
}) {
  const dialogRef = useRef(null)
  const primaryButtonRef = useRef(null)
  const previouslyFocusedRef = useRef(null)
  const currentText = t[lang].demo

  useEffect(() => {
    if (!isOpen) return undefined

    previouslyFocusedRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    primaryButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocusedRef.current?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="dialog-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-title"
        aria-describedby="demo-description"
        className="dialog-panel relative w-full max-w-lg space-y-6 rounded-2xl border border-line bg-paper p-6 shadow-2xl sm:p-8"
      >
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-cobalt">
            <span className="h-2 w-2 rounded-[3px] border-2 border-cobalt" aria-hidden="true" />
            {currentText.eyebrow}
          </p>
          <h2 id="demo-title" className="mt-3 text-2xl font-semibold text-ink">
            {currentText.title}
          </h2>
          <p id="demo-description" className="mt-3 text-sm leading-7 text-muted">
            {currentText.subtitle}
          </p>
        </div>

        <ul className="space-y-3 border-y border-line py-5">
          {currentText.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm text-ink">
              <svg viewBox="0 0 12 12" className="mt-1.5 h-3 w-3 shrink-0 text-cobalt" aria-hidden="true">
                <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col-reverse gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-line bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            {currentText.close}
          </button>
          <button
            ref={primaryButtonRef}
            type="button"
            onClick={onOpenDashboard}
            className="flex-1 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-cobalt-deep"
          >
            {currentText.open}
          </button>
        </div>
      </section>
    </div>
  )
}
