import { Cloud } from 'lucide-react'
import { brief, projects } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'
import { usesTech } from './Work'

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
const SIMPLE_ICONS = 'https://cdn.simpleicons.org'
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

type AppIcon = { bg: string; simpleIcon?: string; devicon?: string; fg?: string }

const appIcons: Record<string, AppIcon> = {
  'C#': { bg: '#68217A', devicon: 'csharp/csharp-plain' },
  '.NET': { bg: '#512BD4', simpleIcon: 'dotnet' },
  'Next.js': { bg: '#000000', simpleIcon: 'nextdotjs' },
  'React Native': { bg: '#20232A', simpleIcon: 'react', fg: '61DAFB' },
  AWS: { bg: '#232F3E' },
  Electron: { bg: '#47848F', simpleIcon: 'electron' },
  TypeScript: { bg: '#3178C6', simpleIcon: 'typescript' },
  React: { bg: '#20232A', simpleIcon: 'react', fg: '61DAFB' },
  'Node.js': { bg: '#5FA04E', simpleIcon: 'nodedotjs' },
  Express: { bg: '#2B2B2B', simpleIcon: 'express' },
  'Tailwind CSS': { bg: '#0F172A', simpleIcon: 'tailwindcss', fg: '38BDF8' },
  'SQL Server': { bg: '#CC2927', devicon: 'microsoftsqlserver/microsoftsqlserver-plain' },
  MongoDB: { bg: '#001E2B', simpleIcon: 'mongodb', fg: '00ED64' },
  MySQL: { bg: '#4479A1', simpleIcon: 'mysql' },
  Supabase: { bg: '#1C1C1C', simpleIcon: 'supabase', fg: '3ECF8E' },
  Firebase: { bg: '#FF8F00', simpleIcon: 'firebase' },
  SQLite: { bg: '#003B57', simpleIcon: 'sqlite' },
}

function TechLogo({ name }: { name: string }) {
  const icon = appIcons[name]
  const imgClass = 'h-9 w-9 shrink-0'
  if (icon?.simpleIcon) return <img src={`${SIMPLE_ICONS}/${icon.simpleIcon}/${icon.fg ?? 'white'}`} alt="" width={36} height={36} loading="lazy" className={imgClass} />
  if (icon?.devicon) return <img src={`${DEVICON}/${icon.devicon}.svg`} alt="" width={36} height={36} loading="lazy" className={`${imgClass} brightness-0 invert`} />
  return <Cloud size={34} aria-hidden="true" className="shrink-0" style={{ color: '#FF9900' }} />
}

type StackProps = {
  activeTech: string | null
  onSelectTech: (tech: string) => void
}

export default function Stack({ activeTech, onSelectTech }: StackProps) {
  return (
    <BriefSection id="stack" title="Stack" heading="What I use">
      <ul aria-label="Technologies" className="flex flex-wrap justify-center gap-x-3 gap-y-5">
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
                <div className="flex flex-col items-center gap-1.5">{tile}</div>
              )}
            </li>
          )
        })}
      </ul>
    </BriefSection>
  )
}
