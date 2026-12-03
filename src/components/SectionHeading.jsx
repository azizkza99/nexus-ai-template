export default function SectionHeading({ id, label, title, desc }) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 text-sm font-medium text-cobalt">
        <span className="h-2 w-2 rounded-[3px] border-2 border-cobalt" aria-hidden="true" />
        {label}
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.5rem]">
        {title}
      </h2>
      {desc ? <p className="mt-4 text-base leading-8 text-muted">{desc}</p> : null}
    </div>
  )
}
