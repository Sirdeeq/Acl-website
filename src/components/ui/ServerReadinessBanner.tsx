import { useServerReadiness } from '@/hooks/useServerReadiness'
import { Button } from '@/components/ui/Button'

export function ServerReadinessBanner({
  readyMessage = 'Submission service is ready. You can now submit your application.',
}: {
  readyMessage?: string
}) {
  const { status, ready, retry } = useServerReadiness()

  if (ready) {
    return (
      <p className="rounded-xl border border-[#359540]/30 bg-[#359540]/10 px-4 py-3 text-sm text-[#245240] dark:text-[#bbdecc]" role="status">
        {readyMessage}
      </p>
    )
  }

  const title =
    status === 'offline'
      ? 'No internet connection'
      : status === 'unavailable' || status === 'degraded'
        ? 'Submission service temporarily unavailable'
        : 'Preparing submission service'
  const message =
    status === 'offline'
      ? 'Please check your internet connection and try again. Your entered information will remain intact while this page is open.'
      : status === 'unavailable' || status === 'degraded'
        ? 'We are unable to connect to our submission service at the moment. Your entered information has been preserved. Please wait a moment and try again.'
        : 'Our secure submission service is starting up. You can continue completing your application while we establish a connection.'

  return (
    <div className="rounded-xl border border-[#dce3df] dark:border-[#274434] bg-white dark:bg-[#14261c] px-4 py-3" role="status" aria-live="polite">
      <p className="text-sm font-semibold text-[#245240] dark:text-white">{title}</p>
      <p className="mt-1 text-sm text-[#4a5751] dark:text-[#bbdecc]">{message}</p>
      {(status === 'unavailable' || status === 'degraded' || status === 'offline') && (
        <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => void retry()}>
          Retry Connection
        </Button>
      )}
    </div>
  )
}
