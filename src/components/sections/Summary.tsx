import { brief, education, experience, featuredProjectTitles, hiring, projects } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'

const since = experience[2].period.split(' - ')[0]
const liveCount = projects.filter((project) => project.liveUrl !== '#').length

const facts = [
  { label: 'Building', value: `${new Date().getFullYear() - Number(since)}+ yrs`, note: `Since ${since}` },
  { label: 'Projects built', value: String(projects.length), note: `${featuredProjectTitles.length} featured, ${liveCount} live` },
  { label: 'Higher Diploma', value: education[1].title.split(' - ')[1], note: 'Computing & Software Eng.' },
  { label: 'Work mode', value: hiring.workMode, note: hiring.workModeNote },
]

export default function Summary() {
  return (
    <BriefSection id="summary" title="Summary" heading="Who I am">
      <p className="text-lg font-medium leading-snug text-stone-700 sm:text-xl dark:text-neutral-200">{brief.pitch}</p>
      <p className="mt-4 max-w-2xl leading-[1.85] text-stone-600 dark:text-neutral-400">{brief.summary}</p>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map(({ label, value, note }) => (
          <div key={label} className="flex flex-col rounded-2xl border border-white/80 bg-white/70 p-4 shadow-[0_6px_20px_-14px_rgba(16,40,29,0.35)] dark:border-white/5 dark:bg-neutral-900/60">
            <dt className="text-[11px] font-medium text-stone-500 dark:text-neutral-400">{label}</dt>
            <dd className="text-xl font-semibold tracking-[-0.02em] text-stone-900 dark:text-white">{value}</dd>
            <dd className="text-xs text-stone-500 dark:text-neutral-500">{note}</dd>
          </div>
        ))}
      </dl>
    </BriefSection>
  )
}
