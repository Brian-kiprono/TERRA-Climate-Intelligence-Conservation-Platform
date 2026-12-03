import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, ExternalLink } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { PageMeta } from '@/src/components/feedback/PageMeta';
import { isSafeHttpUrl } from '@/src/utils/formatters';

export default function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { articles, savedArticles, toggleSavedArticle } = useTerra();
  const [readProgress, setReadProgress] = useState(0);

  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setReadProgress(Math.round(pct));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) {
    return (
      <div className="terra-container py-20">
        <h1 className="font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
          Article not found
        </h1>
        <Link
          to="/journal"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to TERRA Journal
        </Link>
      </div>
    );
  }

  const isSaved = savedArticles.includes(article.slug);
  const related = articles.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <>
      <PageMeta title={`${article.title} – TERRA Journal`} description={article.subtitle} />

      {/* Thin Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="no-print fixed left-0 top-16 z-30 h-0.5 bg-[var(--terra-forest-deep)] transition-all duration-150"
        style={{ width: `${readProgress}%` }}
      />

      <article className="terra-container py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
          <Link to="/" className="hover:text-[var(--terra-ink-primary)]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/journal" className="hover:text-[var(--terra-ink-primary)]">Journal</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--terra-ink-primary)]">{article.category}</span>
        </nav>

        <header className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>Published {article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] text-[var(--terra-ink-primary)] sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--terra-ink-secondary)]">
            {article.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--terra-border-hairline)] py-4">
            <div className="text-sm">
              <span className="font-semibold text-[var(--terra-ink-primary)]">{article.authorName}</span>
              <span className="text-[var(--terra-ink-muted)]"> · {article.authorRole}</span>
            </div>
            <button
              type="button"
              onClick={() => toggleSavedArticle(article.slug)}
              className="inline-flex items-center gap-1.5 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--terra-ink-primary)]"
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              {isSaved ? 'Bookmarked' : 'Bookmark Story'}
            </button>
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-[var(--terra-radius-md)] aspect-[16/9]">
          <ResponsivePicture imageId={article.heroImageId} showCaption className="h-full w-full" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-6 text-base leading-[1.8] text-[var(--terra-ink-primary)]">
              {article.paragraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'terra-dropcap' : ''}>
                  {para}
                </p>
              ))}

              {/* Hairline Editorial Pull Quote */}
              <blockquote className="my-10 border-y border-[var(--terra-border-strong)] py-6 font-display text-2xl italic leading-snug text-[var(--terra-forest-deep)]">
                “{article.pullQuote}”
              </blockquote>

              <div className="my-8 overflow-hidden rounded-[var(--terra-radius-sm)] aspect-[4/3]">
                <ResponsivePicture imageId={article.supportingImageId} showCaption className="h-full w-full" />
              </div>
            </div>

            {article.citations.length > 0 && (
              <section className="mt-12 max-w-[68ch] border-t border-[var(--terra-border-hairline)] pt-8">
                <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                  Sources &amp; Scientific Citations
                </h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-[var(--terra-ink-secondary)]">
                  {article.citations.map((cit) => (
                    <li key={cit.id}>
                      <span className="font-medium text-[var(--terra-ink-primary)]">{cit.title}</span> —{' '}
                      {cit.publisher} ({cit.year}).{' '}
                      {isSafeHttpUrl(cit.url) && (
                        <a
                          href={cit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--terra-forest-deep)] hover:underline"
                        >
                          Source link
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] p-6">
              <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                Editorial Margin Note
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                {article.marginNote}
              </p>
            </div>

            {related.length > 0 && (
              <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
                <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                  Further Reading
                </h2>
                <ul className="mt-4 space-y-4">
                  {related.map((rel) => (
                    <li key={rel.id} className="border-b border-[var(--terra-border-hairline)] pb-3 last:border-b-0 last:pb-0">
                      <Link
                        to={`/journal/${rel.slug}`}
                        className="font-display text-base font-semibold text-[var(--terra-ink-primary)] hover:text-[var(--terra-forest-deep)]"
                      >
                        {rel.title}
                      </Link>
                      <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">
                        {rel.category} · {rel.readingTimeMinutes} min read
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>
    </>
  );
}
