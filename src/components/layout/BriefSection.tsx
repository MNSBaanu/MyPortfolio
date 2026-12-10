import type { ReactNode } from 'react'

type BriefSectionProps = {
  id: string
  title: string
  heading: string
  action?: ReactNode
  children: ReactNode
}

export default function BriefSection({ id, title, heading, action, children }: BriefSectionProps) {
  return (
    <section
      id={id}
      className="brief-section scroll-mt-6 rounded-[28px] border border-stone-200 bg-white p-5 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div>
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {title}
        </span>
        <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{heading}</h2>
        <span className="mt-3 block h-1 w-10 rounded-full bg-gradient-to-r from-emerald-600 to-green-400" />
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}
