import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, MapPin } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects, savedProjects, toggleSavedProject } = useTerra();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="terra-container py-20">
        <h1 className="font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
          Sustainability project not found
        </h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--terra-ocean-blue)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Sustainability Directory
        </Link>
      </div>
    );
  }

  const isSaved = savedProjects.includes(project.slug);

  return (
    <>
      <PageMeta
        title={`${project.title} – TERRA Sustainability Projects`}
        description={project.summary}
      />

      <article className="terra-container py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
          <Link to="/" className="hover:text-[var(--terra-ink-primary)]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/projects" className="hover:text-[var(--terra-ink-primary)]">Projects</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--terra-ink-primary)]">{project.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs text-[var(--terra-ink-muted)]">
              {project.category} · {project.region} · {project.status}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--terra-ink-secondary)]">
              <MapPin className="h-4 w-4 text-[var(--terra-ocean-blue)]" aria-hidden="true" />
              <span>{project.locationName}</span>
            </p>

            <div className="mt-6 overflow-hidden rounded-[var(--terra-radius-md)] aspect-[16/10]">
              <ResponsivePicture imageId={project.heroImageId} showCaption className="h-full w-full" />
            </div>

            <div className="mt-10 space-y-6">
              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Environmental Objective
                </h2>
                <p className="mt-2 text-base font-medium text-[var(--terra-ink-primary)]">
                  {project.objective}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {project.summary}
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Technical Design &amp; Architecture
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {project.technicalDetails}
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Site Documentation Gallery
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.galleryImageIds.map((imgId) => (
                    <div key={imgId} className="overflow-hidden rounded-[var(--terra-radius-sm)] aspect-[4/3]">
                      <ResponsivePicture imageId={imgId} showCaption className="h-full w-full" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
              <div className="flex items-center justify-between gap-2">
                <VerificationLabel status={project.verificationStatus} />
                <button
                  type="button"
                  onClick={() => toggleSavedProject(project.slug)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--terra-ink-primary)]"
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>

              <h2 className="mt-6 text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                Recorded Outcomes
              </h2>
              <dl className="mt-3 divide-y divide-[var(--terra-border-hairline)]">
                {project.measurableOutcomes.map((m) => (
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

              <p className="mt-4 text-xs text-[var(--terra-ink-muted)]">
                Updated: <span className="font-mono-tabular">{project.updatedAt}</span>
              </p>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
