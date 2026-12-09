import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Globe, Heart, Pause, Play, Send, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { track } from '@vercel/analytics'
import { brief, personalInfo, projectContext, projects } from '../../data/portfolio'
import { usesTech } from '../../lib/tech'
import BriefSection from '../layout/BriefSection'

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

// ⚡ Bolt: Cache derived project computations at the module level.
// This prevents expensive O(N) filtering and object allocations on every render
// when unrelated state changes in the parent component.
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

type CaseStudy = ReturnType<typeof toCaseStudy>

type ProjectPostProps = {
  project: CaseStudy
  liked: boolean
  onToggleLike: () => void
  onExpandedChange: (expanded: boolean) => void
}

function ProjectPost({ project, liked, onToggleLike, onExpandedChange }: ProjectPostProps) {
  const [expanded, setExpanded] = useState(false)
  const [burst, setBurst] = useState(false)
  const hasLive = project.liveUrl !== '#'
  const hasMore = project.highlights.length > 0 || Boolean(project.context?.contribution) || project.hook.length > 110

  const likeFromImage = () => {
    if (!liked) onToggleLike()
    setBurst(true)
    window.setTimeout(() => setBurst(false), 700)
  }

  const share = async () => {
    const url = hasLive ? project.liveUrl : project.githubUrl
    track('Project Link', { project: project.title, link: 'share' })
    try {
      if (navigator.share) await navigator.share({ title: project.title, url })
      else {
        await navigator.clipboard.writeText(url)
        toast.success('Link copied')
      }
    } catch {
      // Share sheet dismissed
    }
  }

  const iconButton = 'rounded-full p-1.5 transition-transform hover:scale-110 active:scale-90 hover:text-stone-500 dark:hover:text-neutral-400'

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
    >
      <header className="flex items-center gap-3 px-4 py-3">
        <span className="shrink-0 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-[2px]">
          <img src={personalInfo.profileImage} alt="" width={32} height={32} className="h-8 w-8 rounded-full border-2 border-white object-cover dark:border-black" />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold">{personalInfo.name}</p>
          <h3 className="truncate text-xs text-stone-500 dark:text-neutral-400">{project.title}</h3>
        </div>
        {project.context?.status && (
          <span className="shrink-0 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">{project.context.status}</span>
        )}
      </header>

      <div className="relative select-none" onDoubleClick={likeFromImage}>
        <img
          src={project.images[0]}
          alt={`${project.title} cover`}
          decoding="async"
          width={960}
          height={540}
          className="aspect-video w-full object-cover"
        />
        <AnimatePresence>
          {burst && (
            <motion.span
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.3 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <Heart size={88} className="fill-white text-white drop-shadow-lg" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 pb-4 pt-2">
        <div className="-ml-1.5 flex items-center gap-1">
          <button type="button" onClick={onToggleLike} aria-pressed={liked} aria-label={liked ? 'Unlike' : 'Like'} className={iconButton}>
            <Heart size={24} className={liked ? 'fill-red-500 text-red-500' : ''} />
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} code on GitHub`}
            onClick={() => track('Project Link', { project: project.title, link: 'code' })}
            className={iconButton}
          >
            <Github size={24} />
          </a>
          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              onClick={() => track('Project Link', { project: project.title, link: 'live' })}
              className={iconButton}
            >
              <Globe size={24} />
            </a>
          )}
          <button type="button" onClick={share} aria-label={`Share ${project.title}`} className={iconButton}>
            <Send size={22} />
          </button>
        </div>

        <div className="mt-2 text-sm leading-relaxed">
          <p className={expanded ? '' : 'line-clamp-2'}>
            <span className="mr-1.5 font-semibold">{personalInfo.name}</span>
            <span className="text-stone-700 dark:text-neutral-300">{project.hook}</span>
          </p>
          {expanded && (
            <>
              {project.highlights.length > 0 && (
                <ul className="mt-2 space-y-1 text-[13px] text-stone-600 dark:text-neutral-400">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-emerald-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {project.context?.contribution && (
                <p className="mt-2 text-[13px] text-stone-600 dark:text-neutral-400"><span className="font-medium text-stone-800 dark:text-neutral-200">My contribution:</span> {project.context.contribution}</p>
              )}
            </>
          )}
          {hasMore && (
            <button type="button" onClick={() => { setExpanded(!expanded); onExpandedChange(!expanded) }} aria-expanded={expanded} className="mt-1 text-sm text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-white">
              {expanded ? 'less' : 'more'}
            </button>
          )}
        </div>

        <ul aria-label={`${project.title} technologies`} className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5 text-sm text-sky-700 dark:text-sky-400">
          {project.tech.map((tech) => <li key={tech}>#{tech.replace(/[^A-Za-z0-9+#.]/g, '')}</li>)}
        </ul>

        <p className="mt-3 text-[11px] uppercase tracking-wide text-stone-500 dark:text-neutral-500">
          {project.period}{project.projectType && ` · ${project.projectType}`}
        </p>
      </div>
    </motion.article>
  )
}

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
              className="shrink-0 rounded-full p-1 text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-white"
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
