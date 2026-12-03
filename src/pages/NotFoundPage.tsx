import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '@/src/components/feedback/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found – TERRA"
        description="The requested page could not be found on TERRA."
      />
      <div className="terra-container py-24 text-center">
        <p className="font-mono-tabular text-xs font-semibold tracking-widest uppercase text-[var(--terra-ink-muted)]">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[var(--terra-ink-primary)]">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--terra-ink-secondary)]">
          The requested environmental record or route does not exist. Return to the homepage or explore Climate Intelligence.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to TERRA Home
        </Link>
      </div>
    </>
  );
}
