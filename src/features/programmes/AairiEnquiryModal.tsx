import React, { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { ServerReadinessBanner } from '@/components/ui/ServerReadinessBanner'
import { CheckCircle2, Send, Loader2 } from 'lucide-react'
import { submissionButtonLabel, useProtectedSubmission } from '@/hooks/useProtectedSubmission'

interface AairiEnquiryModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AairiEnquiryModal: React.FC<AairiEnquiryModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  const { runProtected, submitting: loading, ready, status, retry } = useProtectedSubmission()
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: '',
    agribusinessName: '',
    valueChainFocus: '',
    email: '',
    phoneNumber: '',
    stateOrLocation: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!ready) {
      void retry()
      return
    }

    try {
      const result = await runProtected(async () => {
        const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1'
        const response = await fetch(`${apiBase}/acl/aairi-eoi`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
        const payload = await response.json()
        if (!response.ok || !payload.success) {
          throw new Error(payload?.error?.message || 'Unable to register Expression of Interest.')
        }
        return payload
      })
      if (result) {
        setSubmitted(true)
        setFormData({
          fullName: '',
          agribusinessName: '',
          valueChainFocus: '',
          email: '',
          phoneNumber: '',
          stateOrLocation: '',
        })
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An error occurred while submitting. Please try again.'
      )
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        onClose()
        setSubmitted(false)
        setError(null)
      }}
      title="AAIRI Expression of Interest (EOI)"
      subtitle="Register your interest for the Adesewa Agribusiness Investment Readiness Initiative."
      maxWidth="md"
    >
      {submitted ? (
        <div className="text-center py-6">
          <div className="w-14 h-14 bg-[#359540]/15 dark:bg-[#359540]/25 text-[#359540] dark:text-[#4ade80] rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="text-xl font-serif font-bold text-[#245240] dark:text-white mb-2">
            Expression of Interest Logged
          </h4>
          <p className="text-sm text-[#4a5751] dark:text-[#bbdecc] mb-6 max-w-sm mx-auto">
            Thank you for registering your interest in AAIRI. Our programme management office will communicate updates regarding profiling schedules and confirmed bootcamp arrangements.
          </p>
          <Button onClick={onClose} variant="primary" size="sm">
            Close Window
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3.5 rounded-xl bg-[#e8f3ed] dark:bg-[#16271e] border border-[#bbdecc]/60 dark:border-[#274434] text-xs text-[#245240] dark:text-[#bbdecc] leading-relaxed">
            * Note: Programme dates, locations, and bootcamp logistics for the proposed 400-participant cohort remain subject to confirmation. Submitting this form expresses interest only.
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
              Contact Full Name
            </label>
            <input
              required
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
              placeholder="e.g. Samuel Adekunle"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
                Agribusiness / Farm Name
              </label>
              <input
                required
                type="text"
                value={formData.agribusinessName}
                onChange={(e) => setFormData((prev) => ({ ...prev, agribusinessName: e.target.value }))}
                placeholder="e.g. Apex Agri Solutions"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
                Value Chain Focus
              </label>
              <input
                required
                type="text"
                value={formData.valueChainFocus}
                onChange={(e) => setFormData((prev) => ({ ...prev, valueChainFocus: e.target.value }))}
                placeholder="e.g. Rice, Poultry, Cassava, Horticulture"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
                Email Address
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="samuel@apexagri.ng"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
                Phone / WhatsApp Number
              </label>
              <input
                required
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                placeholder="+234 803 000 0000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#245240] dark:text-[#7bb173] mb-1">
              State / Operating Location
            </label>
            <input
              required
              type="text"
              value={formData.stateOrLocation}
              onChange={(e) => setFormData((prev) => ({ ...prev, stateOrLocation: e.target.value }))}
              placeholder="e.g. Ekiti, Ondo, Oyo, Kaduna, etc."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3df] dark:border-[#24362c] bg-[#f8faf8] dark:bg-[#101713] text-[#141716] dark:text-white placeholder-[#93a29b] dark:placeholder-[#5c7066] text-sm focus:border-[#359540] dark:focus:border-[#4ade80] focus:outline-none"
            />
          </div>

          <div className="pt-2 space-y-3">
            <ServerReadinessBanner readyMessage="Submission service is ready. You can now register your interest." />
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
              className="w-full"
              rightIcon={
                loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )
              }
            >
              {submissionButtonLabel(ready, status, loading, 'Register Expression of Interest')}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
