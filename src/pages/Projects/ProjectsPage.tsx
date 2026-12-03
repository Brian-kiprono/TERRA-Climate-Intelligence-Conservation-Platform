import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, ArrowRight } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';

const PROJECT_CATEGORIES = [
  'All',
  'Solar Energy',
  'Reforestation',
  'Circular Economy',
  'Water Conservation',
  'Regenerative Farming',
  'Green Buildings',
] as const;

export default function ProjectsPage() {
  const { projects, savedProjects, toggleSavedProject } = useTerra();
  const [category, setCategory] = useState<string>('All');
  const [status, setStatus] = useState<string>('All');
  const [region, setRegion] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (status !== 'All' && p.status !== status) return false;
      if (region !== 'All' && p.region !== region) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.objective.toLowerCase().includes(q) &&
        !p.locationName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [projects, category, status, region, search]);

  return (
    <>
      <PageMeta
        title="Sustainability Projects Directory – TERRA"
        description="Explore applied sustainability infrastructure projects across solar microgrids, circular recovery, water conservation, and regenerative agriculture."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="max-w-3xl border-b border-[var(--terra-border-hairline)] pb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ocean-blue)]">
            Applied Sustainability
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
            Sustainability Projects Directory
          </h1>
          <p className="mt-3 text-base text-[var(--terra-ink-secondary)]">
            Explore practical environmental engineering and community sustainability deployments by category, region, and operational status.
          </p>
        </header>

        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter sustainability projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-[var(--terra-radius-sm)] border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'border-[var(--terra-ocean-blue)] bg-[var(--terra-ocean-blue)] text-white'
                    : 'border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--terra-ink-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project, objective, or city..."
                aria-label="Search sustainability projects"
                className="min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] pl-9 pr-3 text-sm text-[var(--terra-ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                aria-label="Filter by region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="min-h-[42px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 text-xs font-medium text-[var(--terra-ink-primary)]"
              >
                <option value="All">All Regions</option>
                <option value="Americas">Americas</option>
                <option value="Europe">Europe</option>
                <option value="Asia-Pacific">Asia-Pacific</option>
                <option value="Africa">Africa</option>
              </select>

              <select
                aria-label="Filter by status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="min-h-[42px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 text-xs font-medium text-[var(--terra-ink-primary)]"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Monitoring">Monitoring</option>
                <option value="Planning">Planning</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proj) => {
            const isSaved = savedProjects.includes(proj.slug);
            return (
              <article
                key={proj.id}
                className="flex flex-col rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] overflow-hidden"
              >
                <Link to={`/projects/${proj.slug}`} className="block aspect-[4/3]">
                  <ResponsivePicture imageId={proj.heroImageId} className="h-full w-full" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--terra-ink-muted)]">
                    <span>
                      {proj.category} · {proj.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavedProject(proj.slug)}
                      aria-label={isSaved ? `Remove ${proj.title} from saved` : `Save ${proj.title}`}
                      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium ${
                        isSaved
                          ? 'bg-[var(--terra-ocean-soft)] text-[var(--terra-ocean-blue)]'
                          : 'text-[var(--terra-ink-muted)] hover:bg-[var(--terra-bg-elevated)]'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="hover:text-[var(--terra-ocean-blue)]"
                    >
                      {proj.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">{proj.locationName}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    {proj.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--terra-border-hairline)] pt-4">
                    <VerificationLabel status={proj.verificationStatus} />
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--terra-ocean-blue)] hover:underline"
                    >
                      View brief
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
