import { t } from '../translations'
import SectionHeading from './SectionHeading'

export default function Testimonials({ lang }) {
  const currentText = t[lang].testimonials

  return (
    <section aria-labelledby="lenses-title" className="border-t border-line px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="lenses-title" label={currentText.tag} title={currentText.title} desc={currentText.desc} />

        <dl className="mt-14 divide-y divide-line border-y border-line">
          {currentText.list.map((item) => (
            <div key={item.title} className="grid gap-3 py-8 md:grid-cols-[minmax(0,0.35fr)_minmax(0,0.65fr)] md:gap-10">
              <dt className="text-lg font-semibold text-ink">{item.title}</dt>
              <dd className="text-lg leading-9 text-muted sm:text-xl sm:leading-10">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
