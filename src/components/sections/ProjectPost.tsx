import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, Globe, Heart, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import { track } from '@vercel/analytics'
import { personalInfo } from '../../data/portfolio'
import { caseStudyPath } from '../../data/caseStudies'
import { linkHandler } from '../../lib/router'
import type { CaseStudy } from './Work'

type ProjectPostProps = {
  project: CaseStudy
  liked: boolean
  onToggleLike: () => void
  onExpandedChange: (expanded: boolean) => void
}

export default function ProjectPost({ project, liked, onToggleLike, onExpandedChange }: ProjectPostProps) {
  const [expanded, setExpanded] = useState(false)
  const [burst, setBurst] = useState(false)
  const hasLive = project.liveUrl !== '#'
  const hasCode = project.githubUrl !== '#'
  const studyPath = caseStudyPath(project.title)
  const hasMore = project.highlights.length > 0 || Boolean(project.context?.contribution) || project.hook.length > 110

  const likeFromImage = () => {
    if (!liked) onToggleLike()
    setBurst(true)
    window.setTimeout(() => setBurst(false), 700)
  }

  const share = async () => {
    const url = hasLive ? project.liveUrl : hasCode ? project.githubUrl : personalInfo.website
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
          draggable={false}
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
          {hasCode && (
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
          )}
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
          {studyPath && (
            <a
              href={studyPath}
              onClick={linkHandler(studyPath)}
              className="ml-auto rounded-full border border-stone-200 px-3 py-1.5 text-xs font-medium transition-colors hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300"
            >
              Case study
            </a>
          )}
        </div>
        {hasLive && project.context?.liveNote && (
          <p className="mt-1 text-[11px] text-stone-500 dark:text-neutral-400">{project.context.liveNote}</p>
        )}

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
            <button type="button" onClick={() => { setExpanded(!expanded); onExpandedChange(!expanded) }} aria-expanded={expanded} className="-mb-3 -ml-2 mt-[-8px] px-2 py-3 text-sm text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-white">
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
