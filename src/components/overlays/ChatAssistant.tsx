import { FormEvent, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Send, X } from 'lucide-react'
import { track } from '@vercel/analytics'
import { personalInfo } from '../../data/portfolio'
import { answerQuestion, matchOffline } from '../../lib/portfolioAssistant'
import { showPanel, useDialog } from '../../hooks/useDialog'

type Message = {
  id: number
  role: 'assistant' | 'user'
  text: string
  time: string
}

const now = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

const suggestions = ['What did they contribute to ShareLanka?', 'Which projects were solo?', 'Which projects use React?']

const welcome = (): Message => ({ id: 1, role: 'assistant', time: now(), text: `Hi! I’m ${personalInfo.name}'s portfolio assistant. Ask about projects, contributions, skills or experience. You can also compare a job description with the portfolio.` })

const safeHref = (value: string) => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}

function AnswerText({ text }: { text: string }) {
  return <>{text.split(/(https?:\/\/[^\s<>"']+)/g).map((part, index) => {
    if (!/^https?:\/\//.test(part)) return part
    const url = part.replace(/[.,;!?)]+$/, '')
    const href = safeHref(url)
    if (!href) return part
    return <span key={index}><a href={href} target="_blank" rel="noopener noreferrer" className="break-all text-emerald-700 underline decoration-emerald-500/50 underline-offset-2 dark:text-emerald-400">{url}</a>{part.slice(url.length)}</span>
  })}</>
}

type ChatAssistantProps = {
  open: boolean
  onClose: () => void
}

const ChatAssistant = ({ open, onClose }: ChatAssistantProps) => {
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [jdMode, setJdMode] = useState(false)
  const [jd, setJd] = useState('')
  const [messages, setMessages] = useState<Message[]>(() => [welcome()])
  const pendingRef = useRef(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  useDialog(dialogRef, onClose, open, false)

  useEffect(() => {
    if (open) showPanel(dialogRef.current)
  }, [open])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages, isThinking, open])

  const request = async (userText: string, body: object, fallback: () => string) => {
    if (pendingRef.current) return
    pendingRef.current = true
    setMessages((current) => [...current, { id: Date.now(), role: 'user', time: now(), text: userText }])
    setIsThinking(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000),
      })

      if (response.status === 429) {
        setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', time: now(), text: `You've asked a lot of questions in a short time. Please try again in a few minutes, or email ${personalInfo.email}.` }])
        return
      }
      if (!response.ok) throw new Error('Assistant API unavailable')
      const data = await response.json() as { reply?: string }
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Assistant returned no reply')
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', time: now(), text: data.reply! }])
    } catch {
      // Local fallback keeps the widget usable during local development or
      // before GEMINI_API_KEY has been added to the Vercel project.
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', time: now(), text: fallback() }])
    } finally {
      pendingRef.current = false
      setIsThinking(false)
    }
  }

  const ask = (question: string) => {
    const trimmed = question.trim()
    if (!trimmed || pendingRef.current) return
    setInput('')
    track('Chat Question')
    const conversation = [...messages, { role: 'user', text: trimmed }]
    void request(trimmed, { messages: conversation.map(({ role, text }) => ({ role, content: text })) }, () => answerQuestion(trimmed, messages))
  }

  const askMatch = () => {
    const text = jd.trim()
    if (!text || pendingRef.current) return
    setJd('')
    setJdMode(false)
    track('Job Match')
    const preview = text.length > 160 ? `${text.slice(0, 160)}…` : text
    void request(`Match this job description:\n"${preview}"`, { jobDescription: text }, () => matchOffline(text))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    void ask(input)
    inputRef.current?.focus()
  }

  const clock = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: false })
  const today = new Date().toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })

  const bubble = (role: Message['role'], grouped: boolean) =>
    role === 'user'
      ? `${grouped ? '' : 'rounded-tr-none'} bg-emerald-100 text-emerald-950 dark:bg-emerald-900/70 dark:text-emerald-50`
      : `${grouped ? '' : 'rounded-tl-none'} bg-white text-stone-800 dark:bg-neutral-800 dark:text-neutral-100`

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.section
          ref={dialogRef}
          id="assistant"
          aria-label="AI assistant"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative mx-auto flex w-full scroll-mt-6 flex-col overflow-hidden lg:h-[var(--sidebar-h)] rounded-[28px] border border-stone-200 bg-stone-100 text-stone-900 sm:rounded-[32px] sm:border-[6px] sm:border-neutral-900 sm:shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 sm:dark:border-neutral-700"
        >
          <div aria-hidden="true" className="relative hidden h-8 items-center bg-white px-6 text-xs font-semibold sm:flex dark:bg-neutral-900">
            <span>{clock}</span>
            <span className="ml-2 font-normal text-stone-500 dark:text-neutral-400">{today}</span>
            <span className="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-neutral-800 ring-2 ring-neutral-300 dark:ring-neutral-600" />
          </div>
          <header className="flex items-center gap-3 border-b border-stone-200 bg-white px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900">
            <img src="/assets/brand/favicon.ico" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full bg-stone-100 object-contain p-1 dark:bg-neutral-800" />
            <div className="min-w-0 flex-1 leading-tight">
              <h2 className="truncate text-[15px] font-medium">AI Assistant</h2>
              <p className="text-xs text-emerald-600 dark:text-emerald-400">{isThinking ? 'typing…' : 'online'}</p>
            </div>
            <button type="button" disabled={isThinking} onClick={() => { setMessages([welcome()]); setInput(''); setJd(''); setJdMode(false); inputRef.current?.focus() }} aria-label="Start a new conversation" title="Start a new conversation" className="rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
              <RotateCcw size={18} />
            </button>
            <button onClick={onClose} aria-label="Close AI assistant" className="rounded-full p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
              <X size={20} />
            </button>
          </header>

          <div ref={listRef} role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions" aria-busy={isThinking} className="h-[min(460px,48vh)] space-y-1.5 sm:h-[min(460px,60vh)] lg:h-auto lg:min-h-0 lg:flex-1 overflow-y-auto bg-[radial-gradient(rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[length:14px_14px] px-3 py-3 sm:px-6 dark:bg-[radial-gradient(rgba(52,211,153,0.06)_1px,transparent_1px)]">
            <p className="mx-auto mb-2 w-fit rounded-lg bg-white px-3 py-1 text-[11px] uppercase tracking-wide text-stone-500 shadow-sm dark:bg-neutral-900 dark:text-neutral-400">Today</p>
            {messages.map((message, i) => {
              const grouped = messages[i - 1]?.role === message.role
              return (
                <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} ${grouped ? '' : 'pt-1.5'}`}>
                  <div className={`relative max-w-[85%] rounded-lg px-2.5 pb-1.5 pt-1.5 text-[14.2px] leading-[19px] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] sm:max-w-[70%] ${bubble(message.role, grouped)}`}>
                    {!grouped && (
                      <span aria-hidden="true" className={`absolute top-0 h-3 w-2 ${message.role === 'user' ? '-right-2 bg-emerald-100 [clip-path:polygon(0_0,100%_0,0_100%)] dark:bg-emerald-900/70' : '-left-2 bg-white [clip-path:polygon(0_0,100%_0,100%_100%)] dark:bg-neutral-800'}`} />
                    )}
                    <span className="whitespace-pre-line break-words">{message.role === 'assistant' ? <AnswerText text={message.text} /> : message.text}</span>
                    <span className="float-right ml-3 mt-1.5 translate-y-1 text-[11px] leading-none text-stone-500 dark:text-neutral-400">{message.time}</span>
                  </div>
                </div>
              )
            })}
            {isThinking && (
              <div className="flex justify-start pt-1.5">
                <div className="relative rounded-lg rounded-tl-none bg-white px-3 py-3 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] dark:bg-neutral-800">
                  <span aria-hidden="true" className="absolute -left-2 top-0 h-3 w-2 bg-white [clip-path:polygon(0_0,100%_0,100%_100%)] dark:bg-neutral-800" />
                  <span className="sr-only">Typing</span>
                  <span aria-hidden="true" className="flex gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span key={delay} style={{ animationDelay: `${delay}ms` }} className="h-2 w-2 animate-bounce rounded-full bg-emerald-500/70" />
                    ))}
                  </span>
                </div>
              </div>
            )}
          </div>

          {messages.length === 1 && !jdMode && (
            <div className="flex gap-2 overflow-x-auto bg-stone-100 px-3 pb-2 [scrollbar-width:none] sm:px-6 dark:bg-neutral-950">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => { void ask(suggestion); inputRef.current?.focus() }}
                  className="shrink-0 rounded-full border border-emerald-500/40 bg-white px-3 py-1.5 text-[13px] text-emerald-700 hover:bg-emerald-50 dark:bg-neutral-900 dark:text-emerald-400 dark:hover:bg-emerald-500/10"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {jdMode ? (
            <form onSubmit={(event) => { event.preventDefault(); askMatch() }} className="border-t border-stone-200 bg-white px-3 py-3 sm:px-6 dark:border-neutral-800 dark:bg-neutral-900">
              <label htmlFor="job-description" className="sr-only">Job description</label>
              <textarea
                id="job-description"
                value={jd}
                onChange={(event) => setJd(event.target.value)}
                autoFocus
                maxLength={6000}
                rows={5}
                placeholder="Paste the job description or its requirements"
                className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-base outline-none placeholder:text-stone-400 focus:border-stone-900 sm:text-sm dark:border-neutral-700 dark:bg-neutral-950 dark:placeholder:text-neutral-500 dark:focus:border-neutral-300"
              />
              <div className="mt-2 flex items-center justify-end gap-2">
                <button type="button" onClick={() => setJdMode(false)} className="rounded-full px-4 py-2 text-sm text-stone-600 hover:bg-stone-100 dark:text-neutral-400 dark:hover:bg-neutral-800">
                  Cancel
                </button>
                <button type="submit" disabled={!jd.trim() || isThinking} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-40">
                  Check match
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="border-t border-stone-200 bg-white px-3 py-2.5 sm:px-6 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2">
                <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} data-autofocus maxLength={500} placeholder="Type a message" aria-label="Ask the portfolio assistant" className="min-w-0 flex-1 rounded-full border border-stone-200 bg-stone-50 px-4 py-2.5 text-base outline-none placeholder:text-stone-400 focus:border-stone-900 sm:text-[15px] dark:border-neutral-700 dark:bg-neutral-950 dark:placeholder:text-neutral-500 dark:focus:border-neutral-300" />
                <button type="submit" aria-label="Send question" disabled={!input.trim() || isThinking} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700 disabled:opacity-40">
                  <Send size={18} />
                </button>
              </div>
              <button type="button" onClick={() => setJdMode(true)} className="mt-1.5 px-1 text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400">
                Match a job description
              </button>
            </form>
          )}
          <div aria-hidden="true" className="hidden bg-white pb-2 sm:block dark:bg-neutral-900">
            <span className="mx-auto block h-1 w-40 rounded-full bg-stone-900 dark:bg-white" />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}

export default ChatAssistant
