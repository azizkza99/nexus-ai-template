import { useState } from 'react'
import { t } from '../translations'
import SectionHeading from './SectionHeading'

const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%230E1A2B' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E\")"

function getLabel(options, value) {
  return options.find((option) => option.value === value)?.label ?? value
}

export default function Contact({ lang }) {
  const currentText = t[lang].planner
  const [form, setForm] = useState({
    team: 'small',
    priority: 'workflow',
    output: 'prototype',
  })
  const [hasSummary, setHasSummary] = useState(false)

  const summary = hasSummary
    ? currentText.resultDesc
        .replace('{team}', getLabel(currentText.teams, form.team))
        .replace(
          '{priority}',
          getLabel(currentText.priorities, form.priority),
        )
        .replace('{output}', getLabel(currentText.outputs, form.output))
    : ''

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setHasSummary(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasSummary(true)
  }

  const fields = [
    { key: 'team', label: currentText.team, options: currentText.teams },
    { key: 'priority', label: currentText.priority, options: currentText.priorities },
    { key: 'output', label: currentText.output, options: currentText.outputs },
  ]

  return (
    <section
      id="planner"
      aria-labelledby="planner-title"
      className="scroll-mt-20 border-t border-line px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <SectionHeading id="planner-title" label={currentText.tag} title={currentText.title} desc={currentText.desc} />

        <form onSubmit={handleSubmit} className="canvas-grid rounded-2xl border border-line p-5 shadow-node sm:p-8">
          <ol>
            {fields.map((field) => (
              <li key={field.key} className="flex gap-4">
                <div className="flex w-3.5 shrink-0 flex-col items-center" aria-hidden="true">
                  <span className="mt-9 h-3.5 w-3.5 rounded-full border-2 border-cobalt bg-white" />
                  <span className="rail mt-1 flex-1" data-filled={hasSummary} />
                </div>
                <label className="block flex-1 pb-4">
                  <span className="mb-2 block text-xs text-muted">{field.label}</span>
                  <select
                    value={form[field.key]}
                    onChange={(event) => updateField(field.key, event.target.value)}
                    className="w-full cursor-pointer appearance-none rounded-xl border border-line bg-white bg-[length:12px] bg-[position:right_1rem_center] bg-no-repeat py-3 pe-10 ps-4 text-sm font-medium text-ink transition-colors hover:border-ink focus:border-cobalt rtl:bg-[position:left_1rem_center]"
                    style={{ backgroundImage: CHEVRON }}
                  >
                    {field.options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </li>
            ))}
            <li className="flex gap-4">
              <div className="flex w-3.5 shrink-0 flex-col items-center" aria-hidden="true">
                <span
                  className={`mt-4 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300 ${
                    hasSummary ? 'border-signal bg-signal' : 'border-line bg-white'
                  }`}
                />
              </div>
              <div className="flex-1">
                <button
                  type="submit"
                  className="w-full rounded-xl bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-deep active:translate-y-px"
                >
                  {currentText.submit}
                </button>

                <div className="mt-4 min-h-32" aria-live="polite">
                  {summary ? (
                    <div className="output-node rounded-xl border border-signal bg-white p-5 ring-4 ring-signal/10">
                      <h3 className="text-sm font-semibold text-ink">{currentText.resultTitle}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted">{summary}</p>
                      <button
                        type="button"
                        onClick={() => setHasSummary(false)}
                        className="mt-3 rounded text-sm font-medium text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt"
                      >
                        {currentText.reset}
                      </button>
                    </div>
                  ) : (
                    <p className="pt-2 text-xs text-muted">
                      {lang === 'ar'
                        ? 'لن تُطلب أو تُرسل أي معلومات شخصية.'
                        : 'No personal information will be requested or sent.'}
                    </p>
                  )}
                </div>
              </div>
            </li>
          </ol>
        </form>
      </div>
    </section>
  )
}
