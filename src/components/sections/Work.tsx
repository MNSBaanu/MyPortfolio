import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { brief, personalInfo, projectContext, projects } from '../../data/portfolio'
import { usesTech } from '../../lib/tech'
import BriefSection from '../layout/BriefSection'
import ProjectPost from './ProjectPost'

const summaries = new Map(brief.projectSummaries.map((summary) => [summary.title, summary]))

const toCaseStudy = (project: (typeof projects)[number]) => {
  const summary = summaries.get(project.title)
  const context = projectContext[project.title]
  const projectType = context?.collaboration ?? (project.badge === 'Personal' ? 'Personal project' : project.academic ? 'Academic project' : undefined)
  if (summary) return { ...project, ...summary, context, projectType }
  const [hook, ...rest] = project.description.split(/(?<=\.)\s+(?=[A-Z])/)
  return { ...project, hook, highlights: rest.slice(0, 3).map((point) => point.replace(/\.$/, '')), context, projectType }
}

// Editorially summarized projects lead, followed by the rest in data order.
const featuredTitles = new Set(brief.projectSummaries.map((summary) => summary.title))
const allProjects = [
  ...brief.projectSummaries.flatMap((summary) => {
    const project = projects.find((item) => item.title === summary.title)
    return project ? [toCaseStudy(project)] : []
  }),
  ...projects.filter((project) => !featuredTitles.has(project.title)).map(toCaseStudy),
]

const projectsByTechCache = new Map<string, ReturnType<typeof toCaseStudy>[]>()

const getProjectsByTech = (tech: string) => {
  if (!projectsByTechCache.has(tech)) {
    projectsByTechCache.set(
      tech,
      projects.filter((project) => usesTech(project.tech, tech)).map(toCaseStudy)
    )
  }
  return projectsByTechCache.get(tech)!
}

export type CaseStudy = ReturnType<typeof toCaseStudy>

type WorkProps = {
  techFilter: string | null
  onClearFilter: () => void
}

export default function Work({ techFilter, onClearFilter }: WorkProps) {
  const shown = techFilter ? getProjectsByTech(techFilter) : allProjects
  const [selected, setSelected] = useState<string | null>(null)
  const active = shown.find((project) => project.title === selected) ?? shown[0]
  const index = active ? shown.indexOf(active) : 0
  const hasActive = Boolean(active)
  const [hovered, setHovered] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [inView, setInView] = useState(false)
  const [focused, setFocused] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const autoPlay = !reduceMotion && shown.length > 1
  const paused = userPaused || hovered || focused || expanded || !inView
  const sectionRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLUListElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const goTo = (target: number) => {
    setSelected(shown[(target + shown.length) % shown.length].title)
    setExpanded(false)
  }

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(element)
    return () => observer.disconnect()
  },[hasActive])

  useEffect(() => {
    const strip = stripRef.current
    const item = strip?.children[index] as HTMLElement | undefined
    if (!strip || !item) return
    strip.scrollTo({ left: item.offsetLeft - strip.clientWidth / 2 + item.clientWidth / 2, behavior: 'smooth' })
  }, [index])

  const onTouchStart = (event: React.TouchEvent) => {
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
  }

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.x
    const dy = event.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) goTo(index + (dx < 0 ? 1 : -1))
  }
  const [liked, setLiked] = useState<Set<string>>(() => new Set())
  const toggleLike = (title: string) =>
    setLiked((current) => {
      const next = new Set(current)
      if (next.has(title)) next.delete(title)
      else next.add(title)
      return next
    })

  return (
    <BriefSection id="work" title="Selected work" heading="Recent builds">
      {techFilter && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm dark:bg-emerald-500/10">
          <span className="text-emerald-800 dark:text-emerald-300">
            {shown.length} project{shown.length === 1 ? '' : 's'} using <strong>{techFilter}</strong>
          </span>
          <button onClick={onClearFilter} className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:underline dark:text-emerald-300">
            <X size={14} />
            Clear filter
          </button>
        </div>
      )}

      <ul ref={stripRef} aria-label="Projects" className="relative -mx-1 mb-6 flex gap-4 overflow-x-auto px-1 pb-2 pt-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {shown.map((project, i) => {
          const isActive = project.title === active?.title
          return (
            <li key={project.title} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-pressed={isActive}
                className="flex w-[72px] flex-col items-center gap-1.5 focus-visible:outline-none"
              >
                <span className={`rounded-full p-[2.5px] transition-transform ${isActive ? 'scale-105 bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600' : 'bg-stone-300 dark:bg-neutral-700'}`}>
                  <span className="block rounded-full bg-white p-[2px] dark:bg-black">
                    <img
                      src={project.images[0]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={60}
                      height={60}
                      className="h-[60px] w-[60px] rounded-full object-cover"
                    />
                  </span>
                </span>
                <span className={`w-full truncate text-center text-[11px] ${isActive ? 'font-semibold text-stone-900 dark:text-white' : 'text-stone-500 dark:text-neutral-400'}`}>{project.title}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {active && (
        <div
          ref={sectionRef}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="mb-3 flex items-center gap-2">
          {autoPlay && (
            <button
              type="button"
              onClick={() => setUserPaused(!userPaused)}
              aria-label={userPaused ? 'Play project slideshow' : 'Pause project slideshow'}
              aria-pressed={userPaused}
              className="-my-3 -ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <div aria-hidden="true" className="flex flex-1 gap-1">
            {shown.map((project, i) => (
              <span key={project.title} className="h-[3px] flex-1 overflow-hidden rounded-full bg-stone-300/70 dark:bg-neutral-700">
                <span
                  key={`${project.title}-${i === index}`}
                  onAnimationEnd={i === index ? () => goTo(index + 1) : undefined}
                  style={i === index && autoPlay ? { animationPlayState: paused ? 'paused' : 'running' } : undefined}
                  className={`block h-full origin-left rounded-full bg-stone-900 dark:bg-white ${i < index || (i === index && !autoPlay) ? 'scale-x-100' : i === index ? 'story-progress' : 'scale-x-0'}`}
                />
              </span>
            ))}
          </div>
          </div>
          <ProjectPost
            key={active.title}
            project={active}
            liked={liked.has(active.title)}
            onToggleLike={() => toggleLike(active.title)}
            onExpandedChange={setExpanded}
          />
        </div>
      )}

      {!techFilter && (
        <a
          href={personalInfo.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-between rounded-xl border border-stone-200 px-4 py-3 text-sm font-medium transition-colors hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300"
        >
          See all code on GitHub
          <ArrowUpRight size={16} />
        </a>
      )}
    </BriefSection>
  )
}
