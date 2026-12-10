import { ChevronsRight, Loader2, Mail, MessageSquare, Send, User } from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import toast from 'react-hot-toast'
import emailjs from '@emailjs/browser'
import { personalInfo } from '../../data/portfolio'

const labelClass = 'sr-only'
const iconClass = 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400'
const inputClass = 'w-full rounded-2xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-base text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-stone-400 focus:ring-4 focus:ring-stone-400/20 sm:text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-neutral-500 dark:focus:ring-neutral-500/20'

export default function ContactForm({ sendSlot, corner }: { sendSlot?: HTMLElement | null; corner?: ReactNode }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        botField: '' // Honeypot field to catch spam bots
    })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // Basic email validation regex
    const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (isSubmitting) return
        if (!formData.name.trim() || !formData.message.trim()) {
            toast.error('Please enter your name and a message.')
            return
        }

        // Input length limits
        if (
            formData.name.length > 100 ||
            formData.email.length > 100 ||
            formData.message.length > 2000
        ) {
            toast.error('Input exceeds maximum allowed length.');
            return;
        }

        if (!isValidEmail(formData.email.trim())) {
            toast.error('Please enter a valid email address.');
            return;
        }

        // Basic client-side rate limiting to prevent spamming
        // Fixed rate limit bypass via malformed/tampered localStorage data
        let lastSent: string | null = null
        try { lastSent = localStorage.getItem('lastEmailSent') } catch {}
        const lastSentTime = parseInt(lastSent || '0', 10);

        if (lastSent && (!isNaN(lastSentTime) && Date.now() - lastSentTime < 60000)) {
            toast.error('Please wait a minute before sending another message.');
            return;
        }

        // If honeypot field is filled, silently abort to deter bots
        if (formData.botField) {
            toast.success('Message sent successfully! I\'ll get back to you soon.')
            setFormData({ name: '', email: '', message: '', botField: '' })
            return
        }

        setIsSubmitting(true)

        try {
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

            if (!serviceId || !templateId || !publicKey) {
                console.error('Email service is not properly configured.')
                toast.error('Unable to send message at this time. Please try again later.')
                return
            }

            const templateParams = {
                from_name: formData.name.trim(),
                from_email: formData.email.trim(),
                subject: `Portfolio inquiry from ${formData.name.trim()}`,
                message: formData.message.trim(),
                to_name: personalInfo.fullName,
                reply_to: formData.email.trim(),
                sent_at: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Colombo' })
            }

            await emailjs.send(serviceId, templateId, templateParams, publicKey)

            try { localStorage.setItem('lastEmailSent', Date.now().toString()) } catch {}

            toast.success('Message sent successfully! I\'ll get back to you soon.')
            setFormData({ name: '', email: '', message: '', botField: '' })
        } catch (error) {
            // Log only generic/sanitized error messages to prevent exposing stack traces or API details
            console.error('Failed to send email:', (error as { message?: string; text?: string })?.message || (error as { text?: string })?.text || 'Unknown error occurred')
            toast.error('Failed to send message. Please try again later.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const formRef = useRef<HTMLFormElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const handleRef = useRef<HTMLButtonElement>(null)
    const dragX = useMotionValue(0)
    const labelOpacity = useTransform(dragX, [0, 120], [1, 0])
    const fillWidth = useTransform(dragX, (value) => value + 40)

    const maxDrag = () => (trackRef.current?.clientWidth ?? 0) - (handleRef.current?.offsetWidth ?? 0) - 8

    const onSlideEnd = () => {
        const max = maxDrag()
        if (max > 0 && dragX.get() >= max * 0.85) {
            animate(dragX, max, { type: 'spring', stiffness: 400, damping: 35 })
            formRef.current?.requestSubmit()
            window.setTimeout(() => animate(dragX, 0, { type: 'spring', stiffness: 300, damping: 30 }), 600)
        } else {
            animate(dragX, 0, { type: 'spring', stiffness: 400, damping: 30 })
        }
    }

    const [wide, setWide] = useState(() => window.matchMedia('(min-width: 640px)').matches)

    useEffect(() => {
        const query = window.matchMedia('(min-width: 640px)')
        const update = () => setWide(query.matches)
        query.addEventListener('change', update)
        return () => query.removeEventListener('change', update)
    }, [])

    const ready = Boolean(formData.name.trim() && formData.email.trim() && formData.message.trim())

    const slider = (
        <div ref={trackRef} className="relative h-12 w-full select-none overflow-hidden rounded-full border border-emerald-200/80 bg-emerald-50 p-1 dark:border-emerald-400/20 dark:bg-emerald-500/10">
            <motion.div aria-hidden="true" style={{ width: fillWidth }} className="absolute inset-y-1 left-1 rounded-full bg-emerald-200/70 dark:bg-emerald-500/20" />
            <motion.span aria-hidden="true" style={{ opacity: labelOpacity }} className="slide-shimmer pointer-events-none absolute inset-0 flex items-center justify-center gap-1 pl-10 text-sm font-semibold">
                {isSubmitting ? 'Sending...' : ready ? 'Slide to send' : 'Say something first'}
                <ChevronsRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </motion.span>
            <motion.button
                ref={handleRef}
                type="submit"
                form="contact-form"
                disabled={isSubmitting || !ready}
                aria-label={ready ? 'Send message (slide right, or press Enter)' : 'Fill in your name, email and message to send'}
                drag={isSubmitting || !ready ? false : 'x'}
                dragConstraints={trackRef}
                dragElastic={0}
                dragMomentum={false}
                style={{ x: dragX }}
                onDragEnd={onSlideEnd}
                onClick={(event) => { if (event.detail !== 0) event.preventDefault() }}
                className="no-press relative z-10 flex h-10 w-10 cursor-grab touch-none transition-opacity disabled:cursor-not-allowed disabled:opacity-60 items-center justify-center rounded-full bg-white text-emerald-700 shadow-md dark:bg-neutral-100 dark:text-emerald-700 active:cursor-grabbing"
            >
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            </motion.button>
        </div>
    )

    return (
        <form id="contact-form" ref={formRef} onSubmit={handleSubmit} className="space-y-3 rounded-3xl border border-stone-200/80 bg-white/70 p-4 shadow-[0_8px_30px_-18px_rgba(16,40,29,0.25)] sm:p-5 dark:border-neutral-800 dark:bg-neutral-900/60">
            <div aria-hidden="true" style={{ display: 'none' }}>
                <input
                    type="text"
                    name="botField"
                    value={formData.botField}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                />
            </div>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="text-base font-semibold">Send a message</h3>
                    <p className="text-xs text-stone-500 dark:text-neutral-400">Goes straight to my inbox.</p>
                </div>
                {corner}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className={labelClass}>Name</label>
                    <div className="relative">
                        <User aria-hidden="true" className={iconClass} />
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required maxLength={100} autoComplete="name" className={inputClass} placeholder="Your name" />
                    </div>
                </div>
                <div>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <div className="relative">
                        <Mail aria-hidden="true" className={iconClass} />
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required maxLength={100} autoComplete="email" className={inputClass} placeholder="you@company.com" />
                    </div>
                </div>
            </div>
            <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <div className="relative">
                    <MessageSquare aria-hidden="true" className={`${iconClass} top-3.5 translate-y-0`} />
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} required maxLength={2000} rows={6} className={`${inputClass} resize-none`} placeholder="Tell me about the role or project, your goals, and timing." />
                </div>
                <p className="mt-0.5 text-right text-[11px] text-stone-400 dark:text-neutral-500">{formData.message.length}/2000 characters</p>
            </div>
            {sendSlot && wide ? createPortal(slider, sendSlot) : slider}
        </form>
    )
}
