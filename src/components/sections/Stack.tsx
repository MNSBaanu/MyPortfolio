import { Cloud } from 'lucide-react'
import { brief, projects } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'
import { usesTech } from '../../lib/tech'

const allTech = [...new Set(brief.stack.flatMap((group) => group.items))]
const projectsByTech = new Map(allTech.map((item) => [item, projects.filter((project) => usesTech(project.tech, item)).map((project) => project.title)]))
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

export default function Stack() {
  return (
    <BriefSection id="stack" title="Stack" heading="What I use">
      <ul aria-label="Technologies" className="mx-auto flex max-w-[520px] flex-wrap justify-center gap-x-3 gap-y-5">
        {allTech.map((item) => {
          const related = projectsByTech.get(item) ?? []
          return (
            <li
              key={item}
              tabIndex={related.length ? 0 : undefined}
              aria-label={related.length ? `${item}: ${related.join(', ')}` : undefined}
              className="group relative flex w-[76px] flex-col items-center gap-1.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-stone-900 dark:focus-visible:ring-white"
            >
              <span style={{ backgroundColor: appIcons[item]?.bg ?? '#57534e' }} className={`relative flex h-16 w-16 items-center justify-center rounded-[22%] transition duration-200 ${related.length ? 'group-hover:-translate-y-1 group-focus:-translate-y-1' : ''}`}>
                <TechLogo name={item} />
              </span>
              <span className="w-full truncate text-center text-[11px] text-stone-600 dark:text-neutral-400">{item}</span>
              {related.length > 0 && (
                <div aria-hidden="true" className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 w-52 -translate-x-1/2 translate-y-1 rounded-xl border border-stone-200 bg-white p-3 text-left opacity-0 shadow-lg transition duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus:visible group-focus:translate-y-0 group-focus:opacity-100 dark:border-neutral-800 dark:bg-neutral-900">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-neutral-400">
                    {related.length} project{related.length === 1 ? '' : 's'}
                  </p>
                  <ul className="space-y-1 text-xs text-stone-800 dark:text-neutral-200">
                    {related.map((title) => <li key={title}>{title}</li>)}
                  </ul>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </BriefSection>
  )
}
