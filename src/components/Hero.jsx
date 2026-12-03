import { t } from '../translations'
import FlowCanvas from './FlowCanvas'

export default function Hero({ lang, onOpenDemo }) {
  const currentText = t[lang].hero

  return (
    <section id="top" className="relative px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
            {currentText.badge}
          </p>

          <h1 className="mt-7 text-[2.35rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]">
            {currentText.title1} {currentText.title2}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {currentText.desc}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <button
              type="button"
              onClick={onOpenDemo}
              className="rounded-lg bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-deep active:translate-y-px"
            >
              {currentText.ctaPrimary}
            </button>
            <a
              href="#features"
              className="rounded-lg px-1 py-3 text-center text-sm font-medium text-cobalt underline decoration-cobalt/30 underline-offset-[6px] transition-colors hover:decoration-cobalt sm:text-start"
            >
              {currentText.ctaSecondary}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
            {currentText.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <svg viewBox="0 0 12 12" className="h-3 w-3 text-cobalt" aria-hidden="true">
                  <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <FlowCanvas copy={currentText.flow} />
      </div>
    </section>
  )
}
