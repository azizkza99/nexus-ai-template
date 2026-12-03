import { t } from '../translations'

export default function StatsBar({ lang }) {
  const stats = t[lang].stats

  return (
    <section
      className="border-y border-line bg-paper px-4 sm:px-6 lg:px-8"
      aria-label={lang === 'ar' ? 'حدود النموذج' : 'Concept boundaries'}
    >
      <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:rtl:divide-x-reverse">
        {stats.map((stat) => (
          <div key={stat.label} className="py-5 sm:px-5 sm:py-7 lg:first:ps-0">
            <dt className="text-xs text-muted">{stat.label}</dt>
            <dd className="mt-1.5 text-base font-medium text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
