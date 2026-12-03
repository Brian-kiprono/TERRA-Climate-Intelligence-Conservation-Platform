import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, MapPin, Search, ArrowRight } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { TerraMapCanvas } from '@/src/features/maps/TerraMapCanvas';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { PageMeta } from '@/src/components/feedback/PageMeta';
import type { MapSiteFeature } from '@/src/types/terra';

const OBSERVATORY_STATIONS: MapSiteFeature[] = [
  {
    id: 'station-mauna-loa',
    kind: 'station',
    title: 'Mauna Loa Atmospheric Baseline Observatory',
    category: 'Climate Station',
    region: 'Asia-Pacific',
    locationName: 'Hawaii Island, USA (3,397 m)',
    coordinates: [-155.5763, 19.5362],
    status: 'Active Reference',
    summary: 'Continuous atmospheric CO2 reference baseline location maintained by NOAA Global Monitoring Laboratory.',
    metricHighlight: '424.6 ppm (2024 annual mean)',
    imageId: 'alpineGlacier',
    detailHref: '/climate',
  },
  {
    id: 'station-ny-alesund',
    kind: 'station',
    title: 'Svalbard Arctic Polar Monitoring Site',
    category: 'Climate Station',
    region: 'Europe',
    locationName: 'Ny-Ålesund, Svalbard, Norway',
    coordinates: [11.9228, 78.9235],
    status: 'Active Reference',
    summary: 'High-Arctic cryosphere and atmospheric research station documenting rapid polar amplification.',
    metricHighlight: '78.9° N Latitude Observatory',
    imageId: 'alpineGlacier',
    detailHref: '/climate',
  },
];

export default function MapPage() {
  const { initiatives, projects } = useTerra();

  const [showInitiatives, setShowInitiatives] = useState(true);
  const [showProjects, setShowProjects] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [regionFilter, setRegionFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const allFeatures = useMemo<MapSiteFeature[]>(() => {
    const initItems: MapSiteFeature[] = initiatives.map((item) => ({
      id: item.id,
      kind: 'initiative',
      title: item.title,
      category: item.category,
      region: item.region,
      locationName: item.locationName,
      coordinates: item.coordinates,
      status: item.status,
      summary: item.summary,
      metricHighlight: `${item.progressPercent}% milestone (Demo)`,
      imageId: item.heroImageId,
      detailHref: `/initiatives/${item.slug}`,
    }));

    const projItems: MapSiteFeature[] = projects.map((item) => ({
      id: item.id,
      kind: 'project',
      title: item.title,
      category: item.category,
      region: item.region,
      locationName: item.locationName,
      coordinates: item.coordinates,
      status: item.status,
      summary: item.summary,
      metricHighlight: item.measurableOutcomes[0]
        ? `${item.measurableOutcomes[0].value} ${item.measurableOutcomes[0].unit}`
        : item.status,
      imageId: item.heroImageId,
      detailHref: `/projects/${item.slug}`,
    }));

    return [...initItems, ...projItems, ...OBSERVATORY_STATIONS];
  }, [initiatives, projects]);

  const filteredFeatures = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allFeatures.filter((f) => {
      if (f.kind === 'initiative' && !showInitiatives) return false;
      if (f.kind === 'project' && !showProjects) return false;
      if (f.kind === 'station' && !showStations) return false;
      if (regionFilter !== 'All' && f.region !== regionFilter) return false;
      if (
        q &&
        !f.title.toLowerCase().includes(q) &&
        !f.locationName.toLowerCase().includes(q) &&
        !f.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allFeatures, showInitiatives, showProjects, showStations, regionFilter, searchTerm]);

  const [selectedFeature, setSelectedFeature] = useState<MapSiteFeature | null>(
    allFeatures[0] ?? null
  );

  const activeSelection =
    filteredFeatures.find((f) => f.id === selectedFeature?.id) ?? filteredFeatures[0] ?? null;

  return (
    <>
      <PageMeta
        title="Interactive Climate & Conservation Map – TERRA"
        description="Explore conservation initiatives, sustainability deployments, and climate reference observatories geographically."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="max-w-3xl border-b border-[var(--terra-border-hairline)] pb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
            Geospatial Explorer
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
            Interactive Ecosystem &amp; Project Atlas
          </h1>
          <p className="mt-3 text-base text-[var(--terra-ink-secondary)]">
            Inspect site coordinates across conservation zones, practical sustainability installations, and reference atmospheric observatories. Includes a full accessible directory table below the map.
          </p>
        </header>

        {/* Layer & Filter Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--terra-ink-muted)]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Layers
            </span>

            <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-medium text-[var(--terra-ink-primary)]">
              <input
                type="checkbox"
                checked={showInitiatives}
                onChange={(e) => setShowInitiatives(e.target.checked)}
                className="accent-[var(--terra-forest-deep)]"
              />
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1B4332]" aria-hidden="true" />
              Conservation Initiatives
            </label>

            <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-medium text-[var(--terra-ink-primary)]">
              <input
                type="checkbox"
                checked={showProjects}
                onChange={(e) => setShowProjects(e.target.checked)}
                className="accent-[var(--terra-ocean-blue)]"
              />
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1D4E68]" aria-hidden="true" />
              Sustainability Projects
            </label>

            <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-medium text-[var(--terra-ink-primary)]">
              <input
                type="checkbox"
                checked={showStations}
                onChange={(e) => setShowStations(e.target.checked)}
                className="accent-[#B45309]"
              />
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#B45309]" aria-hidden="true" />
              Reference Stations
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--terra-ink-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search region or site..."
                aria-label="Search map sites"
                className="min-h-[38px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] pl-9 pr-3 text-xs text-[var(--terra-ink-primary)]"
              />
            </div>

            <select
              aria-label="Filter map by region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="min-h-[38px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 text-xs font-medium text-[var(--terra-ink-primary)]"
            >
              <option value="All">All Regions</option>
              <option value="Americas">Americas</option>
              <option value="Europe">Europe</option>
              <option value="Asia-Pacific">Asia-Pacific</option>
              <option value="Africa">Africa</option>
            </select>
          </div>
        </div>

        {/* Map + Selected Site Detail Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TerraMapCanvas
              features={filteredFeatures}
              selectedId={activeSelection?.id ?? null}
              onSelectFeature={(f) => setSelectedFeature(f)}
            />
          </div>

          <aside className="lg:col-span-4 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
            {activeSelection ? (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--terra-radius-sm)]">
                    <ResponsivePicture imageId={activeSelection.imageId} className="h-full w-full" />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--terra-ink-muted)]">
                    <span>{activeSelection.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSelection.status}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                    {activeSelection.title}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--terra-ink-secondary)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{activeSelection.locationName}</span>
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-[var(--terra-ink-muted)]">
                    Coords: {activeSelection.coordinates[1].toFixed(3)}° N/S,{' '}
                    {activeSelection.coordinates[0].toFixed(3)}° E/W
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    {activeSelection.summary}
                  </p>
                  <div className="mt-4 rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] p-3 text-xs">
                    <span className="text-[var(--terra-ink-muted)]">Key Metric: </span>
                    <span className="font-mono-tabular font-semibold text-[var(--terra-ink-primary)]">
                      {activeSelection.metricHighlight}
                    </span>
                  </div>
                </div>

                <Link
                  to={activeSelection.detailHref}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--terra-forest-mid)]"
                >
                  Open full record
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <p className="text-sm text-[var(--terra-ink-secondary)]">
                No sites match your current layer or region filters. Reset a filter to inspect sites.
              </p>
            )}
          </aside>
        </div>

        {/* Accessible Site Table */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
            Geographic Site Directory ({filteredFeatures.length})
          </h2>
          <p className="mt-1 text-sm text-[var(--terra-ink-secondary)]">
            Accessible tabular listing of every mapped site for screen readers and keyboard navigation.
          </p>

          <div className="mt-5 overflow-x-auto rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] text-xs uppercase text-[var(--terra-ink-muted)]">
                  <th className="px-4 py-3">Site Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Coordinates</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                {filteredFeatures.map((site) => (
                  <tr
                    key={site.id}
                    className="hover:bg-[var(--terra-bg-canvas)]"
                  >
                    <td className="px-4 py-3 font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedFeature(site)}
                        className="text-left text-[var(--terra-forest-deep)] hover:underline"
                      >
                        {site.title}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{site.category}</td>
                    <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{site.locationName}</td>
                    <td className="px-4 py-3 font-mono-tabular text-xs text-[var(--terra-ink-muted)]">
                      {site.coordinates[1].toFixed(2)}, {site.coordinates[0].toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--terra-ink-primary)]">{site.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
