import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import { track } from '@vercel/analytics'
import { personalInfo } from '../../data/portfolio'
import { caseStudyPath } from '../../data/caseStudies'
import { showPanel, useDialog } from '../../hooks/useDialog'
import { linkHandler } from '../../lib/router'
import { analyzeRole, fromKeywords, parseAiReport, reportText, type FitItem, type FitReport } from '../../lib/roleFit'

const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]!)

function downloadPdf(text: string) {
  const win = window.open('', '_blank')
  if (!win) {
    toast.error('Allow pop-ups to save the PDF')
    return
  }
  win.document.write(`<!DOCTYPE html><html><head><title>${escapeHtml(personalInfo.name)} - role fit</title><style>body{font:14px/1.6 system-ui,sans-serif;margin:32px;color:#111}pre{white-space:pre-wrap;font:inherit}</style></head><body><pre>${escapeHtml(text)}</pre></body></html>`)
  win.document.close()
  win.focus()
  win.print()
}

type RoleFitProps = { isOpen: boolean; onClose: () => void }

export default function RoleFit({ isOpen, onClose }: RoleFitProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [fit, setFit] = useState<FitReport | null | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  useDialog(dialogRef, onClose, isOpen, false)

  useEffect(() => {
    if (isOpen) showPanel(dialogRef.current)
  }, [isOpen])

  const check = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)
    let report: FitReport | null = null
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, format: 'fit' }),
        signal: AbortSignal.timeout(20000),
      })
      if (response.ok) report = parseAiReport((await response.json()).reply)
    } catch {
      report = null
    }
    if (!report) {
      const keywords = analyzeRole(jobDescription)
      report = keywords && fromKeywords(keywords)
    }
    setLoading(false)
    setFit(report)
    track('Role Fit Checked', { score: report?.score ?? 0, source: report?.source ?? 'none' })
  }

  const copy = async () => {
    if (!fit) return
    try {
      await navigator.clipboard.writeText(reportText(fit, personalInfo.name))
      toast.success('Copied')
    } catch {
      toast.error('Could not copy')
    }
  }

  const projectLink = (title: string) => {
    const path = caseStudyPath(title)
    if (!path) return <span key={title}>{title}</span>
    return (
      <a key={title} href={path} onClick={(event) => { onClose(); linkHandler(path)(event) }} className="underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900 dark:decoration-neutral-600 dark:hover:decoration-white">
        {title}
      </a>
    )
  }

  const joined = (titles: string[]) => titles.flatMap((title, i) => (i ? [', ', projectLink(title)] : [projectLink(title)]))
  const items = (title: string, list: FitItem[]) => list.length > 0 && (
    <section>
      <h3 className={heading}>{title}</h3>
      <ul className="mt-2 space-y-1.5">
        {list.map(({ requirement, evidence }) => (
          <li key={requirement}>
            <span className="font-medium">{requirement}</span>
            <span className="text-stone-600 dark:text-neutral-400">: {evidence}</span>
          </li>
        ))}
      </ul>
    </section>
  )
  const button = 'rounded-full px-4 py-2 text-sm font-medium transition-colors'
  const heading = 'text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-neutral-400'

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
          <motion.section
            ref={dialogRef}
            aria-labelledby="role-fit-title"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full scroll-mt-6 overflow-y-auto rounded-[28px] lg:h-[var(--sidebar-h)] border border-stone-200 bg-white p-5 text-stone-900 sm:p-8 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="role-fit-title" className="text-xl font-semibold">Check fit for a role</h2>
                <p className="mt-1 text-sm text-stone-600 dark:text-neutral-400">Paste a job description to see how {personalInfo.name}’s skills and projects match it.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="-m-2 rounded-full p-2 text-stone-500 hover:text-stone-900 dark:text-neutral-400 dark:hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={check} className="mt-5">
              <label htmlFor="role-fit-jd" className="sr-only">Job description</label>
              <textarea
                id="role-fit-jd"
                data-autofocus
                value={jobDescription}
                onChange={(event) => { setJobDescription(event.target.value); setFit(undefined) }}
                disabled={loading}
                rows={6}
                maxLength={8000}
                placeholder="Paste the job description here"
                className="w-full resize-y rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm outline-none focus:border-stone-900 dark:border-neutral-800 dark:bg-neutral-950 dark:focus:border-neutral-300"
              />
              <button type="submit" disabled={!jobDescription.trim() || loading} className={`${button} mt-3 bg-stone-900 text-white hover:bg-stone-700 disabled:opacity-40 dark:bg-white dark:text-black dark:hover:bg-neutral-200`}>
                {loading ? 'Checking…' : 'Check fit'}
              </button>
            </form>

            {fit === null && (
              <p className="mt-6 text-sm text-stone-600 dark:text-neutral-400">
                The AI check isn’t available right now, and the quick keyword check found no technologies to compare. Please try again in a moment, or email {personalInfo.email} to discuss the role.
              </p>
            )}

            {fit && (
              <div aria-live="polite" className="mt-6 space-y-5 border-t border-stone-200 pt-6 text-sm dark:border-neutral-800">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-semibold tracking-tight">{fit.score}%</span>
                    <span className="text-stone-600 dark:text-neutral-400">{fit.source === 'ai' ? 'fit for this role' : 'match on named technologies'}</span>
                  </div>
                  {fit.summary && <p className="mt-2 text-stone-700 dark:text-neutral-300">{fit.summary}</p>}
                </div>

                {items('Strong matches', fit.strong)}
                {items('Partly covered', fit.transferable)}

                {fit.gaps.length > 0 && (
                  <section>
                    <h3 className={heading}>Not shown in the portfolio</h3>
                    <ul className="mt-2 space-y-1 text-stone-700 dark:text-neutral-300">
                      {fit.gaps.map((gap) => <li key={gap}>{gap}</li>)}
                    </ul>
                  </section>
                )}

                {fit.projects.length > 0 && (
                  <section>
                    <h3 className={heading}>Most relevant projects</h3>
                    <p className="mt-2">{joined(fit.projects)}</p>
                  </section>
                )}

                {fit.roles.length > 0 && (
                  <section>
                    <h3 className={heading}>Relevant experience</h3>
                    <ul className="mt-2 space-y-1">
                      {fit.roles.map((role) => <li key={role}>{role}</li>)}
                    </ul>
                  </section>
                )}

                <p className="text-xs text-stone-500 dark:text-neutral-400">
                  {fit.source === 'ai'
                    ? 'AI assessment based on the portfolio. Confirm details directly with ' + personalInfo.name + '.'
                    : 'AI check unavailable, so this is a keyword check of technologies only, not experience level or responsibilities.'}
                </p>

                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={copy} className={`${button} border border-stone-200 hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300`}>
                    Copy as text
                  </button>
                  <button type="button" onClick={() => downloadPdf(reportText(fit, personalInfo.name))} className={`${button} border border-stone-200 hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300`}>
                    Save as PDF
                  </button>
                </div>
              </div>
            )}
          </motion.section>
      )}
    </AnimatePresence>
  )
}
