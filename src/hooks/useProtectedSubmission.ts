import { useState } from 'react'
import { useServerReadiness } from '@/hooks/useServerReadiness'

export function useProtectedSubmission() {
  const readiness = useServerReadiness()
  const [submitting, setSubmitting] = useState(false)

  async function runProtected<T>(submit: () => Promise<T>): Promise<T | null> {
    const ready = await readiness.ensureReady()
    if (!ready) return null
    setSubmitting(true)
    try {
      return await submit()
    } finally {
      setSubmitting(false)
    }
  }

  return { ...readiness, submitting, runProtected }
}

export function submissionButtonLabel(ready: boolean, status: string, submitting: boolean, readyLabel: string) {
  if (submitting) return 'Submitting…'
  if (ready) return readyLabel
  if (status === 'unavailable' || status === 'degraded' || status === 'offline') return 'Retry Connection'
  return 'Connecting to server...'
}
