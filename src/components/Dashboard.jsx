import { useState } from 'react'
import { t } from '../translations'
import BrandMark from './BrandMark'

export default function Dashboard({ onBack, lang, onToggleLang }) {
  const currentText = t[lang].dashboard
  const nav = t[lang].nav
  const [lastAction, setLastAction] = useState(null)

  return (
    <div className="min-h-screen bg-fog text-ink">
      <header className="border-b border-line bg-paper px-4 sm:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-semibold" dir="ltr">Nexus-AI</span>
            <span className="hidden rounded-full bg-cobalt-wash px-2.5 py-0.5 text-xs font-medium text-cobalt-deep sm:inline">
              {currentText.eyebrow}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={nav.languageLabel}
              className="rounded-lg px-3 py-2 text-sm font-medium text-cobalt transition-colors hover:bg-cobalt-wash"
              dir="ltr"
            >
              {nav.langBtn}
            </button>
            <button
              type="button"
              onClick={onBack}
              className="rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              {currentText.back}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-8 sm:py-12">
        <div>
          <p className="text-sm text-cobalt sm:hidden">{currentText.eyebrow}</p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{currentText.title}</h1>
          <p className="mt-2 text-sm leading-6 text-muted">{currentText.subtitle}</p>
        </div>

        <section
          className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          aria-label={lang === 'ar' ? 'مقاييس نموذجية' : 'Sample metrics'}
        >
          {currentText.metrics.map((metric) => (
            <article key={metric.label} className="bg-paper p-6">
              <p className="text-xs text-muted">{metric.label}</p>
              <p className="mt-2 text-3xl font-light tabular-nums" dir="ltr">
                <bdi>{metric.value}</bdi>
              </p>
            </article>
          ))}
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="canvas-grid rounded-2xl border border-line p-6 sm:p-8 lg:col-span-2" aria-labelledby="activity-title">
            <h2 id="activity-title" className="text-lg font-semibold">{currentText.activity}</h2>
            <ol className="mt-6">
              {currentText.activities.map((item, index) => {
                const isLast = index === currentText.activities.length - 1
                return (
                  <li key={item.title} className="flex gap-4">
                    <div className="flex w-3.5 shrink-0 flex-col items-center" aria-hidden="true">
                      <span className={`rail h-5 ${index === 0 ? 'invisible' : ''}`} data-filled="true" />
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-cobalt bg-cobalt" />
                      {!isLast ? <span className="rail flex-1" data-filled="true" /> : null}
                    </div>
                    <article className="mb-4 flex flex-1 items-center justify-between gap-5 rounded-xl border border-line bg-white p-4">
                      <div>
                        <h3 className="text-sm font-medium">{item.title}</h3>
                        <p className="mt-1 text-xs text-muted">{item.time}</p>
                      </div>
                      <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{item.status}</span>
                    </article>
                  </li>
                )
              })}
            </ol>
          </section>

          <section className="rounded-2xl border border-line bg-paper p-6 sm:p-8" aria-labelledby="quick-title">
            <h2 id="quick-title" className="text-lg font-semibold">{currentText.quick}</h2>
            <div className="mt-6 space-y-3">
              {currentText.actions.map((action, index) => (
                <button
                  key={action}
                  type="button"
                  aria-pressed={lastAction === index}
                  onClick={() => setLastAction(index)}
                  className={`w-full rounded-lg px-4 py-3 text-start text-sm font-medium transition-colors ${
                    lastAction === index
                      ? 'bg-ink text-white'
                      : 'border border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
            <p className="mt-5 min-h-14 text-sm leading-6 text-cobalt-deep" role="status">
              {lastAction !== null ? currentText.actionResult : ''}
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
