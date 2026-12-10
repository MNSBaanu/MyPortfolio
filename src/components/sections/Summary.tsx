import { brief, education, experience, projects } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'

const facts = [
  { label: 'Work mode', value: 'On-site or remote' },
  { label: 'Building since', value: experience[2].period.split(' - ')[0] },
  { label: 'Higher Diploma', value: education[1].title.split(' - ')[1] },
  { label: 'Projects', value: `${projects.length} · ${projects.filter((project) => project.liveUrl !== '#').length} live` },
]

export default function Summary() {
  return (
    <BriefSection id="summary" title="Summary" heading="Who I am">
      <p className="text-lg font-medium leading-snug text-stone-700 sm:text-xl dark:text-neutral-200">{brief.pitch}</p>
      <p className="mt-4 max-w-2xl leading-[1.85] text-stone-600 dark:text-neutral-400">{brief.summary}</p>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--portfolio-line)] bg-[var(--portfolio-line)] sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-stone-50 p-4 dark:bg-neutral-950">
            <dt className="text-[10px] uppercase tracking-[0.15em] text-stone-500 dark:text-neutral-500">{fact.label}</dt>
            <dd className="mt-1 text-sm font-semibold tracking-[-0.02em]">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </BriefSection>
  )
}
