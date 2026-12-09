import { Component, type ReactNode } from 'react'

type ErrorBoundaryProps = { children: ReactNode }
type ErrorBoundaryState = { failed: boolean }

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    console.error('Section failed to render:', error.message)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="brief-section rounded-[28px] border p-6 text-center">
        <p className="font-semibold">This part of the page couldn&apos;t load.</p>
        <p className="mt-1 text-sm text-stone-500 dark:text-neutral-400">A newer version may have been released.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-black">
          Reload page
        </button>
      </div>
    )
  }
}
