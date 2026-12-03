import { t } from '../translations'
import BrandMark from './BrandMark'

export default function Footer({ lang }) {
  const currentText = t[lang].footer

  return (
    <footer className="border-t border-line bg-ink px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8 rounded-lg ring-1 ring-white/15" />
            <span className="text-lg font-semibold" dir="ltr">Nexus-AI</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-white/70">{currentText.desc}</p>
        </div>
        <div className="space-y-3 text-sm md:text-end">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-white/85 md:justify-end">
            {currentText.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/55" dir="ltr">{currentText.rights}</p>
        </div>
      </div>
    </footer>
  )
}
