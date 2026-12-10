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
import { caseStudies } from './data/caseStudies'
import { usePath } from './lib/router'


const ChatAssistant = lazy(() => import('./components/overlays/ChatAssistant'))
const RoleFit = lazy(() => import('./components/overlays/RoleFit'))
const Experience = lazy(() => import('./components/sections/Experience'))
const Work = lazy(() => import('./components/sections/Work'))
const Stack = lazy(() => import('./components/sections/Stack'))
const Education = lazy(() => import('./components/sections/Education'))
const Contact = lazy(() => import('./components/sections/Contact'))
const ProjectPage = lazy(() => import('./components/sections/ProjectPage'))

function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [fitOpen, setFitOpen] = useState(false)
  const [fitLoaded, setFitLoaded] = useState(false)
  const path = usePath()
  const slug = path.match(/^\/projects\/([^/]+)\/?$/)?.[1]
  const studyTitle = slug ? Object.keys(caseStudies).find((title) => caseStudies[title].slug === slug) : undefined

  const toggleChat = useCallback(() => {
    setChatOpen((prev) => {
      if (!prev) track('Chat Opened')
      return !prev
    })
    setFitOpen(false)
  }, [])

  const closeChat = useCallback(() => setChatOpen(false), [])

  const openFit = useCallback(() => { setFitLoaded(true); setFitOpen(true); setChatOpen(false) }, [])
  const closeFit = useCallback(() => setFitOpen(false), [])

  const memoizedIdentityPanel = useMemo(() => (
    <IdentityPanel chatOpen={chatOpen} onToggleChat={toggleChat} onOpenFit={openFit} />
  ), [chatOpen, toggleChat, openFit])

  const memoizedChatAssistant = useMemo(() => (
    <ChatAssistant open={chatOpen} onClose={closeChat} />
  ), [chatOpen, closeChat])

  const memoizedWork = useMemo(() => <Work />, [])

  const memoizedStack = useMemo(() => <Stack />, [])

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
                {fitLoaded && (
                  <ErrorBoundary>
                    <Suspense fallback={null}>
                      <RoleFit isOpen={fitOpen} onClose={closeFit} />
                    </Suspense>
                  </ErrorBoundary>
                )}
                {chatOpen || fitOpen ? null : studyTitle ? (
                  <Suspense fallback={<div className="h-32" />}>
                    <ErrorBoundary><ProjectPage title={studyTitle} /></ErrorBoundary>
                  </Suspense>
                ) : (
                  <>
                    {memoizedSummary}
                    <Suspense fallback={<div className="h-32" />}>
                      <ErrorBoundary>{memoizedExperience}</ErrorBoundary>
                      <ErrorBoundary>{memoizedWork}</ErrorBoundary>
                      <ErrorBoundary>{memoizedStack}</ErrorBoundary>
                      <ErrorBoundary>{memoizedEducation}</ErrorBoundary>
                      <ErrorBoundary>{memoizedContact}</ErrorBoundary>
                    </Suspense>
                  </>
                )}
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
