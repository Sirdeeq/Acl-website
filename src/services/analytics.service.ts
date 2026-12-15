import { getApiBaseUrl } from '@/config/api.config'

export const ACL_PROPERTY = 'acl'
const CONSENT_KEY = 'acl_cookie_consent_v1'
const VISITOR_KEY = 'acl_vid'
const SESSION_KEY = 'acl_sid'
const SESSION_AT = 'acl_sid_at'
const SESSION_MS = 30 * 60 * 1000

export type ConsentState = {
  choice: 'all' | 'custom' | 'necessary'
  analytics: boolean
  functional: boolean
  marketing: boolean
  visitorId: string
  updatedAt: string
}

function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function apiRoot() {
  const base = getApiBaseUrl()
  if (!base) return 'http://localhost:8080/api/v1'
  return base.replace(/\/+$/, '')
}

function withApi(path: string) {
  const root = apiRoot()
  if (root.endsWith('/api/v1') && path.startsWith('/api/v1/')) return `${root}${path.slice('/api/v1'.length)}`
  if (!root.includes('/api/v1') && !path.startsWith('/api/v1')) return `${root}/api/v1${path}`
  return `${root}${path}`
}

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    return JSON.parse(raw) as ConsentState
  } catch {
    return null
  }
}

export function visitorId() {
  const consent = readConsent()
  if (consent?.visitorId) return consent.visitorId
  let id = localStorage.getItem(VISITOR_KEY)
  if (!id) {
    id = uuid()
    localStorage.setItem(VISITOR_KEY, id)
  }
  return id
}

function sessionId() {
  const now = Date.now()
  const last = Number(sessionStorage.getItem(SESSION_AT) || 0)
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id || now - last > SESSION_MS) {
    id = uuid()
    sessionStorage.setItem(SESSION_KEY, id)
  }
  sessionStorage.setItem(SESSION_AT, String(now))
  return id
}

function utm() {
  const params = new URLSearchParams(window.location.search)
  return {
    utmSource: params.get('utm_source') || undefined,
    utmMedium: params.get('utm_medium') || undefined,
    utmCampaign: params.get('utm_campaign') || undefined,
  }
}

async function post(path: string, body: unknown) {
  try {
    const response = await fetch(withApi(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    })
    return response.json().catch(() => null)
  } catch {
    return null
  }
}

export async function saveConsent(next: Omit<ConsentState, 'visitorId' | 'updatedAt'>) {
  const state: ConsentState = {
    ...next,
    visitorId: visitorId(),
    updatedAt: new Date().toISOString(),
  }
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state))
  await post('/api/v1/analytics/consent', {
    property: ACL_PROPERTY,
    visitorId: state.visitorId,
    choice: state.choice,
    analytics: state.analytics,
    functional: state.functional,
    marketing: state.marketing,
  })
  window.dispatchEvent(new Event('acl:consent-changed'))
  return state
}

export function canTrackAnalytics() {
  return Boolean(readConsent()?.analytics)
}

export function track(events: Array<Record<string, unknown>>) {
  const consent = readConsent()
  if (!consent?.analytics) return
  void post('/api/v1/analytics/track', {
    property: ACL_PROPERTY,
    visitorId: visitorId(),
    sessionId: sessionId(),
    consent: {
      analytics: consent.analytics,
      functional: consent.functional,
      marketing: consent.marketing,
    },
    events: events.map((event) => ({
      ...utm(),
      referrer: document.referrer || undefined,
      ...event,
    })),
  })
}

export function trackPageView(path = window.location.pathname, title = document.title) {
  track([{ type: 'page_view', path, title }])
}

export function trackPing(path = window.location.pathname, durationMs = 15000) {
  track([{ type: 'page_ping', path, title: document.title, durationMs }])
}

export async function loadPrivacyConfig() {
  try {
    const response = await fetch(withApi(`/api/v1/analytics/privacy-config?property=${ACL_PROPERTY}`))
    const payload = await response.json()
    return payload?.data?.settings ?? null
  } catch {
    return null
  }
}
