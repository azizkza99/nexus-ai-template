import { useState } from 'react'
import { t } from '../translations'
import BrandMark from './BrandMark'

export default function Navbar({ onOpenDemo, lang, onToggleLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const currentText = t[lang].nav
  const links = [
    { href: '#features', label: currentText.features },
    { href: '#architecture', label: currentText.solutions },
    { href: '#pricing', label: currentText.pricing },
    { href: '#planner', label: currentText.contact },
  ]

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-fog/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-lg"
          onClick={closeMenu}
        >
          <BrandMark />
          <span className="text-lg font-semibold tracking-tight text-ink" dir="ltr">
            Nexus-AI
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-muted lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={currentText.languageLabel}
            className="rounded-lg px-3 py-2 text-sm font-medium text-cobalt transition-colors hover:bg-cobalt-wash"
            dir="ltr"
          >
            {currentText.langBtn}
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-deep"
          >
            {currentText.dashboard}
          </button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={currentText.languageLabel}
            className="rounded-lg px-3 py-2 text-sm font-medium text-cobalt"
            dir="ltr"
          >
            {currentText.langBtn}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? currentText.closeMenu : currentText.openMenu}
            className="rounded-lg p-2 text-ink"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              <path
                d={mobileMenuOpen ? 'M5 5l10 10M15 5 5 15' : 'M3 6h14M3 10h14M3 14h14'}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-paper px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm text-ink transition-colors hover:bg-fog"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onOpenDemo()
              }}
              className="mt-2 rounded-lg bg-ink px-4 py-3 text-sm font-medium text-white"
            >
              {currentText.dashboard}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
