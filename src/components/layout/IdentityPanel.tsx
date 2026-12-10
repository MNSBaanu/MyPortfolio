import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { FileText, MapPin, MessageCircle, Moon, Sun } from 'lucide-react'
import { GithubIcon, GmailIcon, LinkedinIcon } from './BrandIcons'
import { experience, hiring, personalInfo } from '../../data/portfolio'
import { useTheme } from '../../context/ThemeContext'
import { linkHandler } from '../../lib/router'

const tones = {
  'Open to roles': { text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  'Open to the right role': { text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
  'Not looking': { text: 'text-stone-600 dark:text-neutral-400', dot: 'bg-stone-400' },
}
const statusTone = tones[hiring.status]

const CVViewer = lazy(() => import('../overlays/CVViewer'))
const RoleFit = lazy(() => import('../overlays/RoleFit'))

const briefSections = [
  { id: 'summary', title: 'Summary' },
  { id: 'experience', title: 'Experience' },
  { id: 'work', title: 'Selected work' },
  { id: 'stack', title: 'Stack' },
  { id: 'education', title: 'Education' },
  { id: 'contact', title: 'Contact' },
]

const kandyTime = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Colombo' })

const updated = new Date(__BUILD_DATE__).toLocaleString('en-US', { month: 'short', year: 'numeric' })

const compactLink =
  'col-span-2 flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-2 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-300 dark:hover:text-white'
const linkClass =
  'flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-300 dark:hover:text-white'

type IdentityPanelProps = {
  chatOpen: boolean
  onToggleChat: () => void
}

function LocalTime() {
  const [time, setTime] = useState(kandyTime)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(kandyTime()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  return <>{time}</>
}

export default function IdentityPanel({ chatOpen, onToggleChat }: IdentityPanelProps) {
  const { theme, toggleTheme } = useTheme()
  const [showCV, setShowCV] = useState(false)
  const [cvLoaded, setCvLoaded] = useState(false)
  const openCV = () => { setCvLoaded(true); setShowCV(true) }
  const [showFit, setShowFit] = useState(false)
  const [fitLoaded, setFitLoaded] = useState(false)
  const openFit = () => { setFitLoaded(true); setShowFit(true) }
  const [showBar, setShowBar] = useState(false)
  const actionsRef = useRef<HTMLDivElement>(null)
  const role = experience[0]

  useEffect(() => {
    const actions = actionsRef.current
    if (!actions) return
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    observer.observe(actions)
    return () => observer.disconnect()
  }, [])

  return (
    <aside className="lg:sticky lg:top-10 lg:self-start lg:rounded-[28px]">
      <div className="identity-card rounded-[28px] border border-stone-200 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center justify-between">
          <div className="uppercase">
            <p className="text-[11px] tracking-[0.2em] text-stone-500 dark:text-neutral-400">Portfolio</p>
            <p className="mt-0.5 text-[10px] tracking-[0.15em] text-stone-400 dark:text-neutral-500">Updated {updated}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            aria-label="Dark mode"
            className="no-press relative flex h-8 w-14 shrink-0 items-center rounded-full bg-stone-200 p-1 shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)] transition-colors duration-300 dark:bg-neutral-700"
          >
            <Moon size={12} aria-hidden="true" className="absolute right-2 text-stone-400 dark:hidden" />
            <Sun size={12} aria-hidden="true" className="absolute left-2 hidden text-neutral-400 dark:block" />
            <span className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`}>
              {theme === 'dark'
                ? <Moon size={13} aria-hidden="true" className="fill-emerald-400 text-emerald-600" />
                : <Sun size={13} aria-hidden="true" className="fill-emerald-400 text-emerald-600" />}
            </span>
          </button>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <img
            src={personalInfo.profileImage}
            alt={personalInfo.name}
            width={72}
            height={72}
            {...{ fetchpriority: 'high' }}
            className="h-[72px] w-[72px] shrink-0 rounded-2xl bg-stone-100 object-cover dark:bg-neutral-800"
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight">{personalInfo.name}</h1>
            <p className="text-sm text-stone-600 dark:text-neutral-400">{role.title}</p>
          </div>
        </div>

        <div className="mt-5 space-y-2 text-sm">
          <div>
            <p className={`flex items-center gap-2 font-medium ${statusTone.text}`}>
              <span className="relative flex h-2 w-2">
                {hiring.status === 'Open to roles' && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${statusTone.dot}`} />}
                <span className={`relative inline-flex h-2 w-2 rounded-full ${statusTone.dot}`} />
              </span>
              {hiring.status}
            </p>
            {hiring.status !== 'Not looking' && (
              <p className="ml-4 text-stone-600 dark:text-neutral-400">{hiring.roles} · {hiring.notice}</p>
            )}
          </div>
          <p className="flex items-center gap-2 text-stone-600 dark:text-neutral-400">
            <MapPin size={14} className="shrink-0" />
            {personalInfo.location} · <LocalTime /> local time
          </p>
        </div>

        <div ref={actionsRef} className="mt-5 grid grid-cols-6 gap-2">
          <button
            onClick={openCV}
            className="col-span-6 flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-black"
          >
            <FileText size={16} />
            View CV
          </button>
          <a href={`mailto:${personalInfo.email}`} className={compactLink}>
            <GmailIcon />
            Email
          </a>
          <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className={compactLink}>
            <LinkedinIcon />
            LinkedIn
          </a>
          <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className={compactLink}>
            <GithubIcon />
            GitHub
          </a>
          <button
            onClick={onToggleChat}
            aria-expanded={chatOpen}
            className="col-span-3 flex items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-500/60 px-3 py-2.5 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
          >
            <MessageCircle size={16} />
            Ask my AI
          </button>
          <button onClick={openFit} className={`col-span-3 ${linkClass}`}>
            Check role fit
          </button>
        </div>

        <nav aria-label="Page sections" className="mt-4 hidden border-t border-dashed border-stone-200 pt-3 lg:block dark:border-neutral-800 [@media(max-height:680px)]:!hidden">
          <ol>
            {briefSections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`/#${section.id}`}
                  onClick={(event) => {
                    if (window.location.pathname !== '/') linkHandler('/', () => document.getElementById(section.id)?.scrollIntoView())(event)
                  }}
                  className="flex items-baseline gap-3 rounded-lg px-2 py-1 text-sm text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
                >
                  <span className="text-xs text-stone-400 dark:text-neutral-500">{String(i + 1).padStart(2, '0')}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div
        aria-hidden={!showBar}
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/90 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden dark:border-neutral-800 dark:bg-neutral-900/90 ${showBar ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="mx-auto flex max-w-md gap-2">
          <button
            onClick={openCV}
            tabIndex={showBar ? 0 : -1}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-black"
          >
            <FileText size={16} />
            View CV
          </button>
          <a href={`mailto:${personalInfo.email}`} tabIndex={showBar ? 0 : -1} className={`flex-1 ${linkClass} bg-white dark:bg-neutral-900`}>
            <GmailIcon />
            Email me
          </a>
          <button
            onClick={onToggleChat}
            tabIndex={showBar ? 0 : -1}
            aria-label={chatOpen ? 'Close AI assistant' : 'Ask my AI assistant'}
            aria-expanded={chatOpen}
            className="flex shrink-0 items-center justify-center rounded-xl border border-dashed border-emerald-500/60 bg-white px-3.5 text-emerald-700 dark:bg-neutral-900 dark:text-emerald-400"
          >
            <MessageCircle size={18} />
          </button>
        </div>
      </div>

      {cvLoaded && (
        <Suspense fallback={null}>
          <CVViewer isOpen={showCV} onClose={() => setShowCV(false)} />
        </Suspense>
      )}
      {fitLoaded && (
        <Suspense fallback={null}>
          <RoleFit isOpen={showFit} onClose={() => setShowFit(false)} />
        </Suspense>
      )}
    </aside>
  )
}
