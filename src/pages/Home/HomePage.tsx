import { Link } from 'react-router-dom';
import { ArrowRight, Compass, BarChart3, BookOpen, ShieldCheck } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';

const BASELINE_INDICATORS = [
  {
    label: 'Global Temperature Anomaly',
    value: '+1.28',
    unit: '°C vs 1951–1980',
    source: 'NASA GISS Historical Snapshot (2024)',
    status: 'imported-historical' as const,
  },
  {
    label: 'Atmospheric CO2',
    value: '424.6',
    unit: 'ppm annual mean',
    source: 'NOAA Mauna Loa Snapshot (2024)',
    status: 'imported-historical' as const,
  },
  {
    label: 'Sea Level Change',
    value: '+105.0',
    unit: 'mm since 1993',
    source: 'Satellite Altimetry Snapshot (2024)',
    status: 'imported-historical' as const,
  },
  {
    label: 'Renewable Electricity Share',
    value: '30.2',
    unit: '% global power',
    source: 'Ember / OWID Snapshot (2023)',
    status: 'imported-historical' as const,
  },
];

export default function HomePage() {
  const { initiatives, projects, articles } = useTerra();
  const featuredInitiatives = initiatives.slice(0, 3);
  const leadStory = articles.find((a) => a.featured) ?? articles[0];
  const secondaryStories = articles.filter((a) => a.id !== leadStory?.id).slice(0, 2);
  const featuredProjects = projects.slice(0, 2);

  return (
    <>
      <PageMeta
        title="TERRA – Climate Intelligence, Sustainability & Conservation"
        description="Explore transparent climate datasets, interactive ecosystem maps, conservation initiatives, and sustainability projects on TERRA."
      />

      {/* Hero Section */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#13221B] text-white">
        <div className="absolute inset-0">
          <ResponsivePicture
            imageId="heroForest"
            priority
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F1B15]/88 via-[#0F1B15]/48 to-[#0F1B15]/25"
          />
        </div>

        <div className="terra-container relative z-10 flex min-h-[78vh] flex-col justify-end py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D8E7DE]">
              Open Climate Intelligence &amp; Field Conservation
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Protecting living ecosystems through transparent climate data and fieldwork.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E5ECE8] sm:text-lg">
              TERRA unites verified climate indicator baselines, interactive geographic mapping, conservation initiatives, and practical sustainability guides in a fast, open-source platform.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/climate"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-white px-6 py-3 text-sm font-semibold text-[var(--terra-forest-deep)] transition-colors hover:bg-[#E7F0EB]"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                Explore Climate Data
              </Link>
              <Link
                to="/initiatives"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-white/60 bg-black/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/45"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Initiatives
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Climate Baselines Strip */}
      <section className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] py-12">
        <div className="terra-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--terra-border-hairline)] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                Planetary Reference Indicators
              </h2>
              <p className="mt-1 text-sm text-[var(--terra-ink-secondary)]">
                Historical baseline snapshots with explicit source attribution and methodology records.
              </p>
            </div>
            <Link
              to="/climate"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline whitespace-nowrap shrink-0"
            >
              Inspect full time series
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BASELINE_INDICATORS.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <p className="text-xs font-medium text-[var(--terra-ink-muted)]">
                  {metric.label}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono-tabular text-3xl font-semibold text-[var(--terra-ink-primary)]">
                    {metric.value}
                  </span>
                  <span className="text-xs text-[var(--terra-ink-secondary)]">
                    {metric.unit}
                  </span>
                </div>
                <p className="text-xs text-[var(--terra-ink-secondary)]">{metric.source}</p>
                <VerificationLabel status={metric.status} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Conservation Initiatives */}
      <section className="py-16 sm:py-20">
        <div className="terra-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
                Conservation Directory
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-4xl">
                Featured Landscape &amp; Marine Initiatives
              </h2>
              <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
                Sample demonstration initiatives modeling watershed corridors, kelp refuges, and wetland buffers.
              </p>
            </div>
            <div className="flex items-center gap-5">
              <Link
                to="/map"
                className="text-sm font-semibold text-[var(--terra-ocean-blue)] hover:underline whitespace-nowrap shrink-0"
              >
                Open Interactive Map
              </Link>
              <Link
                to="/initiatives"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline whitespace-nowrap shrink-0"
              >
                All initiatives
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredInitiatives.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border-b border-[var(--terra-border-hairline)] pb-6"
              >
                <Link
                  to={`/initiatives/${item.slug}`}
                  className="block overflow-hidden rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] aspect-[4/3]"
                >
                  <ResponsivePicture
                    imageId={item.heroImageId}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.status}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                  <Link
                    to={`/initiatives/${item.slug}`}
                    className="hover:text-[var(--terra-forest-deep)]"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                  {item.summary}
                </p>
                <div className="mt-4 flex items-center justify-between pt-2">
                  <VerificationLabel status={item.verificationStatus} />
                  <span className="font-mono-tabular text-xs font-medium text-[var(--terra-ink-primary)]">
                    {item.progressPercent}% milestone
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Journal Spotlight */}
      {leadStory && (
        <section className="border-y border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] py-16 sm:py-20">
          <div className="terra-container">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-earth-sand)]">
                  TERRA Journal
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
                  Environmental Reporting &amp; Field Dispatches
                </h2>
              </div>
              <Link
                to="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Read the journal
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <article className="lg:col-span-7 flex flex-col">
                <Link
                  to={`/journal/${leadStory.slug}`}
                  className="block overflow-hidden rounded-[var(--terra-radius-sm)] aspect-[16/10]"
                >
                  <ResponsivePicture imageId={leadStory.heroImageId} className="h-full w-full" />
                </Link>
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                  <span>{leadStory.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadStory.authorName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadStory.readingTimeMinutes} min read</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--terra-ink-primary)] sm:text-3xl">
                  <Link
                    to={`/journal/${leadStory.slug}`}
                    className="hover:text-[var(--terra-forest-deep)]"
                  >
                    {leadStory.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
                  {leadStory.subtitle}
                </p>
              </article>

              <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-[var(--terra-border-hairline)] border-t border-[var(--terra-border-hairline)] lg:border-t-0">
                {secondaryStories.map((story) => (
                  <article key={story.id} className="py-6 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                      <span>{story.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                      <Link
                        to={`/journal/${story.slug}`}
                        className="hover:text-[var(--terra-forest-deep)]"
                      >
                        {story.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                      {story.excerpt}
                    </p>
                  </article>
                ))}

                <div className="pt-6">
                  <div className="rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Scientific Integrity Standard
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                      Every chart and field story on TERRA separates verified historical data from demonstration models and attaches primary citations.
                    </p>
                    <Link
                      to="/about"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--terra-forest-deep)] hover:underline"
                    >
                      Read our methodology &amp; principles
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sustainability Projects & Impact Reporting Split */}
      <section className="py-16 sm:py-20">
        <div className="terra-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ocean-blue)]">
                Applied Infrastructure
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
                Practical Sustainability Projects
              </h2>
              <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
                Explore agrivoltaics, upland peatland re-wetting, circular marine gear recovery, and watershed recharge systems.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {featuredProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5"
                  >
                    <div className="aspect-[4/3] overflow-hidden rounded-[var(--terra-radius-sm)]">
                      <ResponsivePicture imageId={proj.heroImageId} className="h-full w-full" />
                    </div>
                    <p className="mt-4 text-xs text-[var(--terra-ink-muted)]">
                      {proj.category} · {proj.locationName}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--terra-ink-primary)]">
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="hover:text-[var(--terra-forest-deep)]"
                      >
                        {proj.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--terra-ink-secondary)]">
                      {proj.objective}
                    </p>
                  </article>
                ))}
              </div>

              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--terra-forest-deep)] hover:underline"
              >
                Browse sustainability directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] p-8">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
                  Impact &amp; Accountability
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                  Transparent Reporting Framework
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                  Examine ecosystem breakdowns, methodology disclosures, and downloadable reporting dossiers—with demonstration portfolio numbers clearly separated from real-world verified records.
                </p>

                <dl className="mt-6 divide-y divide-[var(--terra-border-hairline)] border-y border-[var(--terra-border-hairline)]">
                  <div className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-[var(--terra-ink-secondary)]">Sample Forest Corridor (Demo)</dt>
                    <dd className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">2,155 ha</dd>
                  </div>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-[var(--terra-ink-secondary)]">Sample Wetland Area (Demo)</dt>
                    <dd className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">860 ha</dd>
                  </div>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <dt className="text-[var(--terra-ink-secondary)]">Sample Clean Power (Demo)</dt>
                    <dd className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">4.25 MWp</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/impact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--terra-forest-mid)]"
                >
                  Open Impact Reports
                </Link>
                <Link
                  to="/take-action"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--terra-ink-primary)] hover:bg-[var(--terra-bg-canvas)]"
                >
                  Participate Locally
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
