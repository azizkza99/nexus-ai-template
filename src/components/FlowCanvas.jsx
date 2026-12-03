import { useCallback, useEffect, useRef, useState } from 'react'

const STEP_MS = 1100
// Cards sit at different distances from the rail so the panel reads as a
// node-editor canvas rather than a list.
const OFFSETS = ['0rem', '2.75rem', '1.25rem', '3.75rem']

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
}

function KindIcon({ index }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }
  const shapes = [
    <path key="t" d="M9 2 4 9h4l-1 5 5-7H8l1-5Z" {...common} />,
    <path key="c" d="M8 2.5 13.5 8 8 13.5 2.5 8Z" {...common} />,
    <g key="a" {...common}>
      <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
      <path d="M6 8h4M8.5 6.5 10 8 8.5 9.5" />
    </g>,
    <path key="n" d="M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3L4 11Zm2.5 3h3" {...common} />,
  ]
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
      {shapes[index % shapes.length]}
    </svg>
  )
}

export default function FlowCanvas({ copy }) {
  const total = copy.nodes.length
  const [step, setStep] = useState(() => (prefersReducedMotion() ? total : -1))
  const timerRef = useRef(null)

  const run = useCallback(() => {
    window.clearInterval(timerRef.current)
    if (prefersReducedMotion()) {
      setStep(total)
      return
    }
    setStep(0)
    timerRef.current = window.setInterval(() => {
      setStep((current) => {
        if (current >= total - 1) {
          window.clearInterval(timerRef.current)
          return total
        }
        return current + 1
      })
    }, STEP_MS)
  }, [total])

  useEffect(() => {
    // One orchestrated moment on load: the run plays through once.
    const start = window.setTimeout(run, 500)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(timerRef.current)
    }
  }, [run])

  const isDone = step >= total
  const isRunning = step >= 0 && !isDone
  const visibleStep = Math.min(Math.max(step + 1, 1), total)

  return (
    <figure className="canvas-grid relative overflow-hidden rounded-2xl border border-line shadow-node">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur sm:px-5">
        <span className="truncate text-sm font-medium text-ink">{copy.title}</span>
        <span className="flex shrink-0 items-center gap-3">
          <span
            role="status"
            className={`flex items-center gap-1.5 text-xs font-medium ${isDone ? 'text-cobalt' : 'text-muted'}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${isDone ? 'bg-cobalt' : isRunning ? 'bg-signal' : 'bg-line'}`}
              aria-hidden="true"
            />
            {isDone ? copy.done : copy.running}
          </span>
          <button
            type="button"
            onClick={run}
            disabled={isRunning}
            className="rounded-md border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copy.run}
          </button>
        </span>
      </figcaption>

      <ol className="px-4 py-7 sm:px-7 sm:py-9">
        {copy.nodes.map((node, index) => {
          const state = step > index ? 'done' : step === index ? 'active' : 'idle'
          const isLast = index === total - 1

          return (
            <li key={node.title} className="flex gap-0">
              <div className="flex w-5 shrink-0 flex-col items-center">
                <span
                  className={`rail h-[1.35rem] ${index === 0 ? 'invisible' : ''}`}
                  data-filled={step >= index}
                  aria-hidden="true"
                />
                <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                  {state === 'active' ? (
                    <span className="port-ping absolute inset-0 rounded-full bg-signal" aria-hidden="true" />
                  ) : null}
                  <span
                    className={`relative h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300 ${
                      state === 'done'
                        ? 'border-cobalt bg-cobalt'
                        : state === 'active'
                          ? 'border-signal bg-signal'
                          : 'border-line bg-white'
                    }`}
                    aria-hidden="true"
                  />
                </span>
                {!isLast ? (
                  <span className="rail flex-1" data-filled={step > index} aria-hidden="true" />
                ) : null}
              </div>

              <div className="flex min-w-0 flex-1 items-start pb-5">
                <span
                  className={`mt-[1.75rem] h-0.5 shrink-0 transition-colors duration-300 ${
                    state === 'idle' ? 'bg-line' : 'bg-cobalt'
                  }`}
                  style={{ width: `calc(0.75rem + ${OFFSETS[index % OFFSETS.length]})` }}
                  aria-hidden="true"
                />
                <div
                  className={`min-w-0 flex-1 rounded-xl border bg-white px-4 py-3 transition-all duration-300 sm:max-w-[19rem] ${
                    state === 'active'
                      ? 'border-signal shadow-node ring-4 ring-signal/15'
                      : state === 'done'
                        ? 'border-cobalt/35'
                        : 'border-line'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className={state === 'idle' ? 'text-muted' : 'text-cobalt'}>
                      <KindIcon index={index} />
                    </span>
                    {node.kind}
                    {state === 'done' ? (
                      <svg viewBox="0 0 12 12" className="ms-auto h-3.5 w-3.5 text-cobalt" aria-hidden="true">
                        <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[0.95rem] font-medium text-ink">{node.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted">{node.meta}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper/90 px-4 py-3 text-xs text-muted sm:px-5">
        <span>{copy.note}</span>
        <span aria-hidden="true" className="tabular-nums">
          {copy.step.replace('{n}', visibleStep).replace('{total}', total)}
        </span>
      </div>
    </figure>
  )
}
