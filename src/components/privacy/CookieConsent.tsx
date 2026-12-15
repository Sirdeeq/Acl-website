import { useEffect, useState } from 'react'
import { loadPrivacyConfig, readConsent, saveConsent, type ConsentState } from '@/services/analytics.service'

type Settings = {
  bannerTitle: string
  bannerBody: string
  privacyUrl: string
}

const DEFAULT: Settings = {
  bannerTitle: 'Cookies and privacy',
  bannerBody:
    'Adesewa Concept Ltd uses strictly necessary cookies to run this website. With your permission we also use analytics cookies to understand visits. You can change this choice at any time.',
  privacyUrl: '/privacy',
}

export function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [settingsPanel, setSettingsPanel] = useState(false)
  const [config, setConfig] = useState<Settings>(DEFAULT)
  const [analytics, setAnalytics] = useState(false)
  const [functional, setFunctional] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const existing = readConsent()
    if (!existing) setOpen(true)
    else {
      setAnalytics(existing.analytics)
      setFunctional(existing.functional)
      setMarketing(existing.marketing)
    }
    void loadPrivacyConfig().then((item) => {
      if (item) setConfig(item)
    })
    const reopen = () => {
      const current = readConsent()
      if (current) {
        setAnalytics(current.analytics)
        setFunctional(current.functional)
        setMarketing(current.marketing)
      }
      setOpen(true)
      setSettingsPanel(true)
    }
    window.addEventListener('acl:open-cookie-settings', reopen)
    return () => window.removeEventListener('acl:open-cookie-settings', reopen)
  }, [])

  async function choose(choice: ConsentState['choice']) {
    if (choice === 'all') await saveConsent({ choice, analytics: true, functional: true, marketing: true })
    else if (choice === 'necessary') await saveConsent({ choice, analytics: false, functional: false, marketing: false })
    else await saveConsent({ choice, analytics, functional, marketing })
    setOpen(false)
    setSettingsPanel(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#dce3df] dark:border-[#22332b] bg-white dark:bg-[#141d18] p-5 sm:p-6 shadow-xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#359540]">NDPA notice</p>
        <h2 className="mt-2 text-xl font-serif font-bold text-[#245240] dark:text-white">{config.bannerTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4a5751] dark:text-[#a8b8b0]">{config.bannerBody}</p>
        <p className="mt-2 text-xs text-[#4a5751] dark:text-[#9bb0a4]">
          Read the{' '}
          <a href={config.privacyUrl} className="font-semibold text-[#359540] hover:underline">
            privacy policy
          </a>
          . Strictly necessary cookies stay on so the site can function.
        </p>
        {settingsPanel ? (
          <div className="mt-4 space-y-3 rounded-2xl border border-[#dce3df] dark:border-[#22332b] p-3 text-sm">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked disabled className="mt-1" />
              <span>
                <strong>Strictly necessary</strong>
                <span className="block text-xs text-[#4a5751] dark:text-[#9bb0a4]">Always on. Security, sessions and essential functions.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="mt-1" />
              <span>
                <strong>Analytics</strong>
                <span className="block text-xs text-[#4a5751] dark:text-[#9bb0a4]">Visitor numbers, page views and traffic sources.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={functional} onChange={(e) => setFunctional(e.target.checked)} className="mt-1" />
              <span>
                <strong>Functional</strong>
                <span className="block text-xs text-[#4a5751] dark:text-[#9bb0a4]">Remembers preferences such as theme.</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1" />
              <span>
                <strong>Marketing</strong>
                <span className="block text-xs text-[#4a5751] dark:text-[#9bb0a4]">Campaign attribution only (UTM).</span>
              </span>
            </label>
          </div>
        ) : null}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={() => void choose('all')} className="rounded-full bg-[#359540] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#2d8036]">
            Accept all
          </button>
          <button type="button" onClick={() => void choose('necessary')} className="rounded-full border border-[#dce3df] dark:border-[#22332b] px-4 py-2.5 text-sm font-semibold">
            Decline optional cookies
          </button>
          {settingsPanel ? (
            <button type="button" onClick={() => void choose('custom')} className="rounded-full border border-[#359540] px-4 py-2.5 text-sm font-semibold text-[#359540]">
              Save choices
            </button>
          ) : (
            <button type="button" onClick={() => setSettingsPanel(true)} className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#359540] underline-offset-4 hover:underline">
              Cookie settings
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
