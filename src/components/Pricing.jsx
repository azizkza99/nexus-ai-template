import { t } from '../translations'
import SectionHeading from './SectionHeading'

// Plan scope is drawn as a growing chain of nodes: one, two, then three linked steps.
function ScopeChain({ size, highlight }) {
  return (
    <svg viewBox="0 0 120 16" className="h-4 w-28 rtl:-scale-x-100" aria-hidden="true">
      <line x1="8" y1="8" x2="112" y2="8" stroke="#B9C3CF" strokeWidth="1.5" strokeDasharray="3 4" />
      {[8, 60, 112].map((cx, index) => (
        <circle
          key={cx}
          cx={cx}
          cy="8"
          r="5.5"
          fill={index < size ? (highlight ? '#1F4BFF' : '#0E1A2B') : '#F7F9FB'}
          stroke={index < size ? 'none' : '#B9C3CF'}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  )
}

export default function Pricing({ lang }) {
  const currentText = t[lang].pricing

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-20 border-t border-line bg-paper px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="pricing-title" label={currentText.tag} title={currentText.title} desc={currentText.desc} />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {currentText.plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-7 sm:p-8 ${
                plan.popular ? 'border-cobalt bg-white shadow-node' : 'border-line bg-fog/50'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <ScopeChain size={index + 1} highlight={plan.popular} />
                {plan.popular ? (
                  <span className="rounded-full bg-cobalt-wash px-3 py-1 text-xs font-medium text-cobalt-deep">
                    {currentText.badge}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-8 text-xl font-semibold text-ink" dir="ltr">
                <bdi>{plan.name}</bdi>
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted">{plan.desc}</p>
              <p className="mt-6 border-b border-line pb-6 text-3xl font-light text-ink">{plan.price}</p>

              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-ink">
                    <svg viewBox="0 0 12 12" className="mt-1 h-3 w-3 shrink-0 text-cobalt" aria-hidden="true">
                      <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#planner"
                className={`mt-9 block rounded-lg py-3 text-center text-sm font-medium transition-colors ${
                  plan.popular ? 'bg-ink text-white hover:bg-cobalt-deep' : 'border border-line bg-white text-ink hover:border-ink'
                }`}
              >
                {currentText.btn}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
