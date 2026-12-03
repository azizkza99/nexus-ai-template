import { t } from '../translations'
import SectionHeading from './SectionHeading'

// Each capability gets its own glyph instead of a number: the list is not a sequence.
const glyphs = [
  'M4 5h12M4 10h8M4 15h12', // Arabic-first text
  'M4 15V9m4 6V5m4 10v-4m4 4V7', // dashboard
  'M3 4h6v5H3zM11 11h6v5h-6zM6 9v4.5h5', // components
  'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm-3 7 2 2 4-4', // accessible
  'M4 6h12v9H4zM4 9h12M8 12h4', // pricing
  'M10 3 4 5.5v4.5c0 3.5 2.6 6.2 6 7 3.4-.8 6-3.5 6-7V5.5L10 3Z', // trust
]

export default function Features({ lang }) {
  const currentText = t[lang].features

  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="features-title" label={currentText.tag} title={currentText.title} desc={currentText.desc} />
        </div>

        <ul id="architecture" className="scroll-mt-28 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {currentText.items.map((item, index) => (
            <li key={item.title} className="group bg-paper p-7 transition-colors hover:bg-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white text-ink transition-colors group-hover:border-cobalt group-hover:text-cobalt">
                <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                  <path d={glyphs[index % glyphs.length]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-6 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
