import { Cloud } from 'lucide-react'
import { brief, projects } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'
import { usesTech } from '../../lib/tech'

// Pre-calculate project counts for each tech to avoid O(N * M) filtering on every render
// This is a static lookup table since `projects` and `brief.stack` do not change at runtime.
const techCounts = new Map<string, number>()
brief.stack.forEach(group => {
  group.items.forEach(item => {
    if (!techCounts.has(item)) {
      techCounts.set(item, projects.filter(project => usesTech(project.tech, item)).length)
    }
  })
})

const allTech = [...new Set(brief.stack.flatMap((group) => group.items))]
type AppIcon = { bg: string; icon?: string; invert?: boolean }

const appIcons: Record<string, AppIcon> = {
  'C#': { bg: '#68217A', icon: 'csharp', invert: true },
  '.NET': { bg: '#512BD4', icon: 'dotnet' },
  'Next.js': { bg: '#000000', icon: 'nextdotjs' },
  'React Native': { bg: '#20232A', icon: 'react' },
  AWS: { bg: '#232F3E' },
  Electron: { bg: '#47848F', icon: 'electron' },
  TypeScript: { bg: '#3178C6', icon: 'typescript' },
  React: { bg: '#20232A', icon: 'react' },
  'Node.js': { bg: '#5FA04E', icon: 'nodedotjs' },
  Express: { bg: '#2B2B2B', icon: 'express' },
  'Tailwind CSS': { bg: '#0F172A', icon: 'tailwindcss' },
  'SQL Server': { bg: '#CC2927', icon: 'microsoftsqlserver', invert: true },
  MongoDB: { bg: '#001E2B', icon: 'mongodb' },
  MySQL: { bg: '#4479A1', icon: 'mysql' },
  Supabase: { bg: '#1C1C1C', icon: 'supabase' },
  Firebase: { bg: '#FF8F00', icon: 'firebase' },
  SQLite: { bg: '#003B57', icon: 'sqlite' },
}

function TechLogo({ name }: { name: string }) {
  const icon = appIcons[name]
  const imgClass = 'h-9 w-9 shrink-0'
  if (icon?.icon) return <img src={`/assets/stack/${icon.icon}.svg`} alt="" width={36} height={36} loading="lazy" className={`${imgClass} ${icon.invert ? 'brightness-0 invert' : ''}`} />
  return <Cloud size={34} aria-hidden="true" className="shrink-0" style={{ color: '#FF9900' }} />
}

type StackProps = {
  activeTech: string | null
  onSelectTech: (tech: string) => void
}

export default function Stack({ activeTech, onSelectTech }: StackProps) {
  return (
    <BriefSection id="stack" title="Stack" heading="What I use">
      <ul aria-label="Technologies" className="mx-auto flex max-w-[520px] flex-wrap justify-center gap-x-3 gap-y-5">
        {allTech.map((item) => {
          const count = techCounts.get(item) || 0
          const active = activeTech === item
          const tile = (
            <>
              <span style={{ backgroundColor: appIcons[item]?.bg ?? '#57534e' }} className={`relative flex h-16 w-16 items-center justify-center rounded-[22%] transition duration-200 ${active ? 'scale-105 outline outline-2 outline-offset-2 outline-stone-900 dark:outline-white' : 'group-hover:-translate-y-1'}`}>
                <TechLogo name={item} />
              </span>
              <span className={`w-full truncate text-center text-[11px] ${active ? 'font-semibold text-stone-900 dark:text-white' : 'text-stone-600 dark:text-neutral-400'}`}>{item}</span>
            </>
          )
          return (
            <li key={item} className="w-[76px]">
              {count ? (
                <button
                  onClick={() => onSelectTech(item)}
                  aria-pressed={active}
                  title={`Show ${count} project${count === 1 ? '' : 's'} using ${item}`}
                  className="group flex w-full flex-col items-center gap-1.5"
                >
                  {tile}
                </button>
              ) : (
                <div title={`${item} is not used in the listed projects`} className="flex flex-col items-center gap-1.5">{tile}</div>
              )}
            </li>
          )
        })}
      </ul>
    </BriefSection>
  )
}
