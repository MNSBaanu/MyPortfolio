import { lazy, Suspense, useState } from 'react'
import { ArrowUpRight, Check, ClipboardList, Copy, Linkedin, Mail, Phone } from 'lucide-react'
import { track } from '@vercel/analytics'
import { brief, experience, personalInfo } from '../../data/portfolio'
import BriefSection from '../layout/BriefSection'

const ContactForm = lazy(() => import('./ContactForm'))

const recruiterSummary = [
  `${personalInfo.fullName} (${personalInfo.name}) - ${experience[0].title}`,
  `${personalInfo.location} · On-site or remote`,
  `Now: ${experience[0].title} at ${experience[0].company.split(' - ')[0]} since ${experience[0].period.split(' - ')[0]}. ${brief.promotion}`,
  `Stack: ${brief.stack.flatMap((group) => group.items).join(', ')}`,
  `Portfolio: ${personalInfo.website}`,
  `CV: ${personalInfo.website}${personalInfo.cvFile}`,
  `Email: ${personalInfo.email} · LinkedIn: ${personalInfo.social.linkedin} · GitHub: ${personalInfo.social.github}`,
].join('\n')

export default function Contact() {
  const [copied, setCopied] = useState<'email' | 'summary' | null>(null)

  const copy = async (text: string, what: 'email' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    if (what === 'summary') track('Summary Copied')
    setCopied(what)
    window.setTimeout(() => setCopied(null), 2000)
  }

  return (
    <BriefSection id="contact" title="Contact" heading="Say hello">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-lg font-medium leading-snug text-stone-700 sm:text-xl dark:text-neutral-200">Let&apos;s build something useful.</p>
          <p className="mt-2 text-stone-600 dark:text-neutral-400">
            Have a software engineering opportunity or a project in mind? Tell me what you&apos;re working on and let&apos;s connect.
          </p>
          <ul className="mt-6 divide-y divide-stone-200/80 overflow-hidden rounded-2xl border border-stone-200/80 bg-white/70 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/60">
            <li className="flex items-center gap-3 px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 dark:bg-neutral-800 dark:text-neutral-200"><Mail size={17} /></span>
              <a href={`mailto:${personalInfo.email}`} className="min-w-0 flex-1">
                <span className="block text-[11px] text-stone-500 dark:text-neutral-400">Email</span>
                <span className="block truncate text-sm font-medium">{personalInfo.email}</span>
              </a>
              <button
                onClick={() => copy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                className="shrink-0 rounded-full p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                {copied === 'email' ? <Check size={16} className="text-stone-900 dark:text-white" /> : <Copy size={16} />}
              </button>
            </li>
            <li>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-stone-50 dark:hover:bg-neutral-800/60">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 dark:bg-neutral-800 dark:text-neutral-200"><Phone size={17} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] text-stone-500 dark:text-neutral-400">Phone</span>
                  <span className="block text-sm font-medium">{personalInfo.phone}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-stone-400" />
              </a>
            </li>
            <li>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-stone-50 dark:hover:bg-neutral-800/60">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-200/70 text-stone-700 dark:bg-neutral-800 dark:text-neutral-200"><Linkedin size={17} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] text-stone-500 dark:text-neutral-400">LinkedIn</span>
                  <span className="block truncate text-sm font-medium">linkedin.com/in/mns-baanu</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-stone-400" />
              </a>
            </li>
          </ul>
          <button
            onClick={() => copy(recruiterSummary, 'summary')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-200/60 px-4 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-200 dark:bg-neutral-800/70 dark:text-neutral-100 dark:hover:bg-neutral-800"
          >
            {copied === 'summary' ? <Check size={16} /> : <ClipboardList size={16} />}
            {copied === 'summary' ? 'Summary copied' : 'Copy profile summary'}
          </button>
        </div>
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </div>
    </BriefSection>
  )
}
