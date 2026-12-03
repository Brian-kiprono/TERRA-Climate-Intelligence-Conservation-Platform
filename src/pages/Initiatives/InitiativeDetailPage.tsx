import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, MapPin, X } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';

export default function InitiativeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { initiatives, savedInitiatives, toggleSavedInitiative } = useTerra();
  const [lightboxImageId, setLightboxImageId] = useState<string | null>(null);

  const initiative = initiatives.find((i) => i.slug === slug);

  if (!initiative) {
    return (
      <div className="terra-container py-20">
        <h1 className="font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
          Initiative not found
        </h1>
        <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
          The requested conservation initiative record could not be located.
        </p>
        <Link
          to="/initiatives"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Initiatives Directory
        </Link>
      </div>
    );
  }

  const isSaved = savedInitiatives.includes(initiative.slug);
  const related = initiatives.filter((i) => initiative.relatedSlugs.includes(i.slug));

  return (
    <>
      <PageMeta
        title={`${initiative.title} – TERRA Initiatives`}
        description={initiative.summary}
      />

      <article className="terra-container py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
          <Link to="/" className="hover:text-[var(--terra-ink-primary)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/initiatives" className="hover:text-[var(--terra-ink-primary)]">
            Initiatives
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--terra-ink-primary)]">{initiative.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--terra-ink-muted)]">
              <span>{initiative.category}</span>
              <span aria-hidden="true">·</span>
              <span>{initiative.region}</span>
              <span aria-hidden="true">·</span>
              <span>Status: {initiative.status}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              {initiative.title}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--terra-ink-secondary)]">
              <MapPin className="h-4 w-4 text-[var(--terra-forest-deep)]" aria-hidden="true" />
              <span>{initiative.locationName}</span>
              <span className="font-mono-tabular text-xs text-[var(--terra-ink-muted)]">
                ({initiative.coordinates[1].toFixed(3)}, {initiative.coordinates[0].toFixed(3)})
              </span>
            </p>

            <div className="mt-6 overflow-hidden rounded-[var(--terra-radius-md)] aspect-[16/10]">
              <ResponsivePicture imageId={initiative.heroImageId} showCaption className="h-full w-full" />
            </div>

            <div className="mt-10 space-y-8">
              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Overview &amp; Ecological Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {initiative.summary}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {initiative.challenge}
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Core Objectives
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-[var(--terra-ink-secondary)]">
                  {initiative.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Implementation Approach
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {initiative.approach}
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Field Photography Gallery
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {initiative.galleryImageIds.map((imgId) => (
                    <button
                      key={imgId}
                      type="button"
                      onClick={() => setLightboxImageId(imgId)}
                      className="overflow-hidden rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] aspect-[4/3] text-left focus-visible:ring-2"
                    >
                      <ResponsivePicture imageId={imgId} className="h-full w-full" />
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
              <div className="flex items-center justify-between gap-3">
                <VerificationLabel status={initiative.verificationStatus} />
                <button
                  type="button"
                  onClick={() => toggleSavedInitiative(initiative.slug)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] border px-3 py-1.5 text-xs font-semibold ${
                    isSaved
                      ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-soft)] text-[var(--terra-forest-deep)]'
                      : 'border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)]'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  {isSaved ? 'Saved' : 'Save Initiative'}
                </button>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--terra-ink-muted)]">Milestone Progress</span>
                  <span className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">
                    {initiative.progressPercent}%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--terra-bg-elevated)]">
                  <div
                    className="h-full bg-[var(--terra-forest-deep)]"
                    style={{ width: `${initiative.progressPercent}%` }}
                  />
                </div>
              </div>

              <h2 className="mt-6 text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                Tracked Indicators
              </h2>
              <dl className="mt-3 divide-y divide-[var(--terra-border-hairline)]">
                {initiative.metrics.map((m) => (
                  <div key={m.label} className="py-3">
                    <dt className="text-xs text-[var(--terra-ink-secondary)]">{m.label}</dt>
                    <dd className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-mono-tabular text-xl font-semibold text-[var(--terra-ink-primary)]">
                        {m.value}
                      </span>
                      <span className="text-xs text-[var(--terra-ink-muted)]">{m.unit}</span>
                    </dd>
                    <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">{m.note}</p>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] p-4 text-xs leading-relaxed text-[var(--terra-ink-secondary)]">
                <strong className="block text-[var(--terra-ink-primary)]">Attribution Note</strong>
                {initiative.stewardshipNote}
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
                <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                  Related Initiatives
                </h2>
                <ul className="mt-4 space-y-4">
                  {related.map((rel) => (
                    <li key={rel.id} className="border-b border-[var(--terra-border-hairline)] pb-3 last:border-b-0 last:pb-0">
                      <Link
                        to={`/initiatives/${rel.slug}`}
                        className="text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline"
                      >
                        {rel.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-[var(--terra-ink-muted)]">
                        {rel.category} · {rel.locationName}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>

      {lightboxImageId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project photograph"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxImageId(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-[var(--terra-radius-md)] bg-[var(--terra-bg-surface)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImageId(null)}
              aria-label="Close photograph modal"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <ResponsivePicture imageId={lightboxImageId} showCaption className="max-h-[75vh] w-full" />
          </div>
        </div>
      )}
    </>
  );
}
