import { useState } from 'react'
import { t } from '../translations'
import SectionHeading from './SectionHeading'

export default function FAQ({ lang }) {
  const currentText = t[lang].faq
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section aria-labelledby="faq-title" className="border-t border-line bg-paper px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading id="faq-title" label={currentText.tag} title={currentText.title} desc={currentText.desc} />

        <div className="divide-y divide-line border-y border-line">
          {currentText.list.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-start text-base font-medium text-ink transition-colors hover:text-cobalt"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? 'rotate-45 border-cobalt bg-cobalt text-white' : 'border-line text-ink'
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 12 12" className="h-3 w-3">
                        <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className="collapse-grid"
                  data-open={isOpen}
                  inert={isOpen ? undefined : ''}
                >
                  <div>
                    <p className="max-w-2xl pb-7 pe-12 text-sm leading-7 text-muted sm:text-base sm:leading-8">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
