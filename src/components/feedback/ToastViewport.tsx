import { X, CheckCircle2, Info, AlertTriangle, AlertCircle } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';

export function ToastViewport() {
  const { toasts, dismissToast } = useTerra();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="no-print fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'success'
            ? CheckCircle2
            : toast.tone === 'warning'
              ? AlertTriangle
              : toast.tone === 'error'
                ? AlertCircle
                : Info;

        const accentColor =
          toast.tone === 'success'
            ? 'text-[var(--terra-forest-deep)]'
            : toast.tone === 'warning'
              ? 'text-[var(--terra-alert-amber)]'
              : toast.tone === 'error'
                ? 'text-red-700'
                : 'text-[var(--terra-ocean-blue)]';

        return (
          <div
            key={toast.id}
            role="status"
            className="flex items-start justify-between gap-3 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] p-3.5 shadow-md"
          >
            <div className="flex items-start gap-2.5">
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${accentColor}`} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[var(--terra-ink-primary)]">
                  {toast.title}
                </p>
                {toast.detail && (
                  <p className="mt-0.5 text-xs text-[var(--terra-ink-secondary)]">
                    {toast.detail}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-[var(--terra-ink-muted)] hover:bg-[var(--terra-bg-elevated)] hover:text-[var(--terra-ink-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
