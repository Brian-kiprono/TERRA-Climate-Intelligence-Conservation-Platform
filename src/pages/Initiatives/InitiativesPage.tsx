import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, ArrowRight } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';

const CATEGORIES = [
  'All',
  'Forest Conservation',
  'Ocean Conservation',
  'Wildlife Protection',
  'Wetland Restoration',
  'Biodiversity',
  'Watershed Protection',
] as const;

export default function InitiativesPage() {
  const { initiatives, savedInitiatives, toggleSavedInitiative } = useTerra();
  const [category, setCategory] = useState<string>('All');
  const [region, setRegion] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'updated' | 'progress' | 'title'>('updated');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = initiatives.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (region !== 'All' && item.region !== region) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.locationName.toLowerCase().includes(q) &&
        !item.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'progress') return b.progressPercent - a.progressPercent;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [initiatives, category, region, sortBy, search]);

  return (
    <>
      <PageMeta
        title="Conservation Initiatives – TERRA"
        description="Explore sample forest, marine, wetland, and wildlife conservation initiatives with structured metrics and field progress."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="max-w-3xl border-b border-[var(--terra-border-hairline)] pb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
            Conservation Directory
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
            Conservation Initiatives
          </h1>
          <p className="mt-3 text-base text-[var(--terra-ink-secondary)]">
            Explore ecological restoration models across watersheds, kelp forests, alpine basins, and coastal wetlands. All bundled initiatives are clearly marked as sample demonstration records until connected to verified partner registries.
          </p>
        </header>

        {/* Filter & Search Bar */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by conservation category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-[var(--terra-radius-sm)] border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-deep)] text-white'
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
                placeholder="Search by title, biome, or location..."
                aria-label="Search conservation initiatives"
                className="min-h-[42px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] pl-9 pr-3 text-sm text-[var(--terra-ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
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
                aria-label="Sort initiatives"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'updated' | 'progress' | 'title')}
                className="min-h-[42px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 text-xs font-medium text-[var(--terra-ink-primary)]"
              >
                <option value="updated">Sort: Recently Updated</option>
                <option value="progress">Sort: Highest Progress</option>
                <option value="title">Sort: Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-10 text-center">
            <p className="text-base font-medium text-[var(--terra-ink-primary)]">
              No initiatives match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setRegion('All');
                setSearch('');
              }}
              className="mt-4 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isSaved = savedInitiatives.includes(item.slug);
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] overflow-hidden"
                >
                  <Link to={`/initiatives/${item.slug}`} className="block aspect-[4/3]">
                    <ResponsivePicture imageId={item.heroImageId} className="h-full w-full" />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--terra-ink-muted)]">
                      <span>
                        {item.category} · {item.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSavedInitiative(item.slug)}
                        aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                        className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium ${
                          isSaved
                            ? 'bg-[var(--terra-forest-soft)] text-[var(--terra-forest-deep)]'
                            : 'text-[var(--terra-ink-muted)] hover:bg-[var(--terra-bg-elevated)]'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                      <Link
                        to={`/initiatives/${item.slug}`}
                        className="hover:text-[var(--terra-forest-deep)]"
                      >
                        {item.title}
                      </Link>
                    </h2>
                    <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">{item.locationName}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                      {item.summary}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-[var(--terra-border-hairline)] pt-4">
                      <div className="flex items-center justify-between text-xs">
                        <VerificationLabel status={item.verificationStatus} />
                        <span className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">
                          {item.progressPercent}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--terra-bg-elevated)]">
                        <div
                          className="h-full bg-[var(--terra-forest-deep)]"
                          style={{ width: `${item.progressPercent}%` }}
                        />
                      </div>
                      <Link
                        to={`/initiatives/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--terra-forest-deep)] hover:underline"
                      >
                        Inspect initiative details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
