import { useState } from 'react';
import { CLIMATE_DATASETS } from '@/src/data/climateDatasets';
import { ClimateChartPanel } from '@/src/features/climate/ClimateChartPanel';
import { LiveStationProbe } from '@/src/features/climate/LiveStationProbe';
import { PageMeta } from '@/src/components/feedback/PageMeta';

export default function ClimatePage() {
  const [selectedId, setSelectedId] = useState(CLIMATE_DATASETS[0].datasetId);
  const activeDataset =
    CLIMATE_DATASETS.find((d) => d.datasetId === selectedId) ?? CLIMATE_DATASETS[0];

  return (
    <>
      <PageMeta
        title="Climate Intelligence – TERRA"
        description="Explore global surface temperature anomalies, atmospheric CO2, sea level altimetry, renewable energy share, and ecological indicators."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="max-w-3xl border-b border-[var(--terra-border-hairline)] pb-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
            Climate Intelligence
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
            Verified Baselines &amp; Environmental Indicators
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
            Inspect multi-decade planetary observations alongside clearly labeled demonstration datasets. Every indicator includes measurement units, methodology notes, and primary archive attribution.
          </p>
        </header>

        {/* Indicator Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Climate datasets"
          className="mt-8 flex flex-wrap gap-2 border-b border-[var(--terra-border-hairline)] pb-6"
        >
          {CLIMATE_DATASETS.map((dataset) => {
            const active = dataset.datasetId === activeDataset.datasetId;
            return (
              <button
                key={dataset.datasetId}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedId(dataset.datasetId)}
                className={`min-h-[40px] rounded-[var(--terra-radius-sm)] border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-deep)] text-white'
                    : 'border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-secondary)] hover:border-[var(--terra-border-strong)] hover:text-[var(--terra-ink-primary)]'
                }`}
              >
                {dataset.title}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-10">
          <ClimateChartPanel key={activeDataset.datasetId} dataset={activeDataset} />
          <LiveStationProbe />
        </div>
      </div>
    </>
  );
}
