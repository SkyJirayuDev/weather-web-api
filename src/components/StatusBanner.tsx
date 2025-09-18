type StatusBannerProps = {
  tone?: 'info' | 'error'
  message: string
  actionLabel?: string
  onAction?: () => void
  busy?: boolean
}

export const StatusBanner = ({
  tone = 'info',
  message,
  actionLabel,
  onAction,
  busy = false,
}: StatusBannerProps) => (
  <div className={`status-banner ${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
    <span>{message}</span>
    {actionLabel && onAction ? (
      <button type="button" className="ghost" onClick={onAction} disabled={busy}>
        {busy ? 'Loading…' : actionLabel}
      </button>
    ) : null}
  </div>
)

export default StatusBanner
