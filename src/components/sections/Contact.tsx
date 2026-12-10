import { lazy, Suspense, useState } from 'react'
import { Check, Copy } from 'lucide-react'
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
  const [copied, setCopied] = useState<'summary' | null>(null)
  const [sendSlot, setSendSlot] = useState<HTMLDivElement | null>(null)

  const copy = async (text: string, what: 'summary') => {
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
    <BriefSection
      id="contact"
      title="Contact"
      heading="Say hello"
      action={<div ref={setSendSlot} className="hidden sm:block sm:w-64" />}
    >
      <div className="space-y-5">
        <div className="max-w-xl">
          <p className="text-lg font-medium leading-snug text-stone-700 sm:text-xl dark:text-neutral-200">Let&apos;s build something useful.</p>
          <p className="mt-2 text-stone-600 dark:text-neutral-400">
            Have a software engineering opportunity or a project in mind? Tell me what you&apos;re working on and let&apos;s connect.
          </p>
        </div>
        <Suspense fallback={null}>
          <ContactForm
            sendSlot={sendSlot}
            corner={
              <button
                type="button"
                onClick={() => copy(recruiterSummary, 'summary')}
                aria-label={copied ? 'Profile summary copied' : 'Copy profile summary'}
                title={copied ? 'Copied' : 'Copy profile summary'}
                className="shrink-0 rounded-full p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                {copied ? <Check size={18} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={18} />}
              </button>
            }
          />
        </Suspense>
      </div>
    </BriefSection>
  )
}
