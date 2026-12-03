import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import type { VerificationStatus } from '@/src/types/terra';
import { formatVerificationLabel } from '@/src/utils/formatters';

interface VerificationLabelProps {
  status: VerificationStatus;
  className?: string;
}

export function VerificationLabel({ status, className = '' }: VerificationLabelProps) {
  const label = formatVerificationLabel(status);

  if (status === 'imported-historical' || status === 'live-api') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--terra-forest-deep)] ${className}`}
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (status === 'estimated') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--terra-alert-amber)] ${className}`}
      >
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-[var(--terra-ocean-blue)] ${className}`}
    >
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
