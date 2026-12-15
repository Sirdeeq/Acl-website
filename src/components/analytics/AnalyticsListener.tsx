import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { canTrackAnalytics, trackPageView, trackPing } from '@/services/analytics.service'

export function AnalyticsListener() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    if (!canTrackAnalytics()) return undefined
    trackPageView(`${pathname}${search}`, document.title)
    const ping = window.setInterval(() => {
      if (document.visibilityState === 'visible') trackPing(pathname, 15000)
    }, 15000)
    return () => window.clearInterval(ping)
  }, [pathname, search])

  useEffect(() => {
    const onConsent = () => {
      if (canTrackAnalytics()) trackPageView(window.location.pathname, document.title)
    }
    window.addEventListener('acl:consent-changed', onConsent)
    return () => window.removeEventListener('acl:consent-changed', onConsent)
  }, [])

  return null
}
