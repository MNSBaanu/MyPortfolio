import { useState, lazy, Suspense, useCallback, useMemo } from 'react'
import { MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'
import { track } from '@vercel/analytics'
import { Toaster } from 'react-hot-toast'
import { HelmetProvider } from 'react-helmet-async'
import { ThemeProvider } from './context/ThemeContext'
import { personalInfo } from './data/portfolio'
import SEO from './components/layout/SEO'
import IdentityPanel from './components/layout/IdentityPanel'
import BackgroundOrbs from './components/layout/BackgroundOrbs'
import ErrorBoundary from './components/layout/ErrorBoundary'
import Summary from './components/sections/Summary'


// ⚡ Bolt: Lazy load below-the-fold sections and heavy overlays to reduce initial bundle size and improve TTI
const ChatAssistant = lazy(() => import('./components/overlays/ChatAssistant'))
const Experience = lazy(() => import('./components/sections/Experience'))
const Work = lazy(() => import('./components/sections/Work'))
const Stack = lazy(() => import('./components/sections/Stack'))
const Education = lazy(() => import('./components/sections/Education'))
const Contact = lazy(() => import('./components/sections/Contact'))

function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [techFilter, setTechFilter] = useState<string | null>(null)

  // ⚡ Bolt: Memoize callbacks to prevent breaking child memoization
  const toggleChat = useCallback(() => {
    setChatOpen((prev) => {
      if (!prev) track('Chat Opened')
      return !prev
    })
  }, [])

  const closeChat = useCallback(() => setChatOpen(false), [])

  const selectTech = useCallback((tech: string) => {
    track('Stack Filter', { tech })
    setTechFilter(tech)
    requestAnimationFrame(() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const clearFilter = useCallback(() => setTechFilter(null), [])

  // ⚡ Bolt: Memoize heavy child components to prevent global re-renders
  // when unrelated top-level state changes (e.g. toggling chat shouldn't re-render work/stack sections)
  const memoizedIdentityPanel = useMemo(() => (
    <IdentityPanel chatOpen={chatOpen} onToggleChat={toggleChat} />
  ), [chatOpen, toggleChat])

  const memoizedChatAssistant = useMemo(() => (
    <ChatAssistant open={chatOpen} onClose={closeChat} />
  ), [chatOpen, closeChat])

  const memoizedWork = useMemo(() => (
    <Work techFilter={techFilter} onClearFilter={clearFilter} />
  ), [techFilter, clearFilter])

  const memoizedStack = useMemo(() => (
    <Stack activeTech={techFilter} onSelectTech={selectTech} />
  ), [techFilter, selectTech])

  const memoizedSummary = useMemo(() => <Summary />, [])
  const memoizedExperience = useMemo(() => <Experience />, [])
  const memoizedEducation = useMemo(() => <Education />, [])
  const memoizedContact = useMemo(() => <Contact />, [])

  return (
    <HelmetProvider>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <SEO />
          <Analytics />
          <Toaster position="top-right" />
          <div className="portfolio-shell relative isolate min-h-screen bg-stone-100 text-stone-900 dark:bg-neutral-950 dark:text-neutral-100">
            <BackgroundOrbs />
            <div aria-hidden="true" className="bg-pattern pointer-events-none fixed inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]" />
            <div className="mx-auto max-w-6xl px-4 py-4 pb-24 sm:px-6 sm:py-8 sm:pb-24 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-10">
              {memoizedIdentityPanel}
              <main className="mt-4 space-y-4 lg:mt-0">
                <ErrorBoundary>
                  <Suspense fallback={null}>
                    {memoizedChatAssistant}
                  </Suspense>
                </ErrorBoundary>
                {memoizedSummary}
                <Suspense fallback={<div className="h-32" />}>
                  <ErrorBoundary>{memoizedExperience}</ErrorBoundary>
                  <ErrorBoundary>{memoizedWork}</ErrorBoundary>
                  <ErrorBoundary>{memoizedStack}</ErrorBoundary>
                  <ErrorBoundary>{memoizedEducation}</ErrorBoundary>
                  <ErrorBoundary>{memoizedContact}</ErrorBoundary>
                </Suspense>
                <p className="py-4 text-center text-xs text-stone-500 dark:text-neutral-500">
                  © {new Date().getFullYear()} {personalInfo.name}
                </p>
              </main>
            </div>
          </div>
        </MotionConfig>
      </ThemeProvider>
    </HelmetProvider>
  )
}

export default App
