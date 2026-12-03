import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { PageMeta } from '@/src/components/feedback/PageMeta';

const JOURNAL_CATEGORIES = [
  'All',
  'Investigations',
  'Climate Explainers',
  'Field Dispatches',
  'Wildlife',
  'Sustainability Guides',
] as const;

export default function JournalPage() {
  const { articles, savedArticles, toggleSavedArticle } = useTerra();
  const [category, setCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== 'All' && a.category !== category) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.subtitle.toLowerCase().includes(q) &&
        !a.authorName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [articles, category, search]);

  const leadArticle = filtered[0];
  const remainingArticles = filtered.slice(1);

  return (
    <>
      <PageMeta
        title="TERRA Journal – Environmental Storytelling & Research"
        description="Long-form environmental investigations, climate explainers, wildlife reporting, and field dispatches."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="max-w-3xl border-b border-[var(--terra-border-hairline)] pb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-earth-sand)]">
            TERRA Editorial
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
            Environmental Journal &amp; Dispatches
          </h1>
          <p className="mt-3 text-base text-[var(--terra-ink-secondary)]">
            Investigative reporting, watershed field notes, and climate science explainers grounded in primary scientific citations.
          </p>
        </header>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter journal by category">
            {JOURNAL_CATEGORIES.map((cat) => (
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

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--terra-ink-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stories or authors..."
              aria-label="Search journal articles"
              className="min-h-[40px] w-full rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] pl-9 pr-3 text-sm text-[var(--terra-ink-primary)]"
            />
          </div>
        </div>

        {leadArticle ? (
          <div className="mt-10 space-y-12">
            {/* Lead Story */}
            <article className="grid grid-cols-1 items-stretch gap-8 border-b border-[var(--terra-border-hairline)] pb-12 lg:grid-cols-12">
              <Link
                to={`/journal/${leadArticle.slug}`}
                className="lg:col-span-7 block overflow-hidden rounded-[var(--terra-radius-sm)] aspect-[16/10]"
              >
                <ResponsivePicture imageId={leadArticle.heroImageId} className="h-full w-full" />
              </Link>
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                  <span>{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readingTimeMinutes} min read</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[var(--terra-ink-primary)]">
                  <Link
                    to={`/journal/${leadArticle.slug}`}
                    className="hover:text-[var(--terra-forest-deep)]"
                  >
                    {leadArticle.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {leadArticle.subtitle}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-[var(--terra-ink-muted)]">
                  <span>
                    By <strong className="text-[var(--terra-ink-primary)]">{leadArticle.authorName}</strong> · {leadArticle.authorRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSavedArticle(leadArticle.slug)}
                    className="inline-flex items-center gap-1 font-medium text-[var(--terra-forest-deep)]"
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    {savedArticles.includes(leadArticle.slug) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </article>

            {/* Archive Grid */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {remainingArticles.map((art) => (
                <article
                  key={art.id}
                  className="flex flex-col border-b border-[var(--terra-border-hairline)] pb-6"
                >
                  <Link
                    to={`/journal/${art.slug}`}
                    className="block overflow-hidden rounded-[var(--terra-radius-sm)] aspect-[4/3]"
                  >
                    <ResponsivePicture imageId={art.heroImageId} className="h-full w-full" />
                  </Link>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                    <span>{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readingTimeMinutes} min read</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                    <Link
                      to={`/journal/${art.slug}`}
                      className="hover:text-[var(--terra-forest-deep)]"
                    >
                      {art.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    {art.excerpt}
                  </p>
                  <p className="mt-3 text-xs text-[var(--terra-ink-muted)]">
                    By {art.authorName}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-12 text-sm text-[var(--terra-ink-secondary)]">
            No articles match your filter criteria.
          </p>
        )}
      </div>
    </>
  );
}
