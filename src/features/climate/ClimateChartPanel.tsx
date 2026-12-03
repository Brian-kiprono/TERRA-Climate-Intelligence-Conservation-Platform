import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { Download, ExternalLink, Table, BarChart2 } from 'lucide-react';
import type { ClimateDatasetProvenance } from '@/src/types/terra';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { downloadTextFile, escapeCsvCell, isSafeHttpUrl } from '@/src/utils/formatters';

interface ClimateChartPanelProps {
  dataset: ClimateDatasetProvenance;
}

type TimeRangeFilter = 'all' | '1990' | '2010';
type ChartMode = 'line' | 'area' | 'bar';

export function ClimateChartPanel({ dataset }: ClimateChartPanelProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>(
    dataset.regionCoverage[0] ?? 'Global'
  );
  const [timeRange, setTimeRange] = useState<TimeRangeFilter>('all');
  const [chartMode, setChartMode] = useState<ChartMode>(dataset.chartDefaultType);
  const [showDataTable, setShowDataTable] = useState(false);

  const activeRegion = dataset.regionCoverage.includes(selectedRegion)
    ? selectedRegion
    : dataset.regionCoverage[0];

  const chartData = useMemo(() => {
    const raw = dataset.pointsByRegion[activeRegion] ?? [];
    if (timeRange === '1990') {
      return raw.filter((pt) => pt.year >= 1990);
    }
    if (timeRange === '2010') {
      return raw.filter((pt) => pt.year >= 2010);
    }
    return raw;
  }, [dataset.pointsByRegion, activeRegion, timeRange]);

  const latestPoint = chartData[chartData.length - 1];
  const earliestPoint = chartData[0];

  const handleDownloadCsv = () => {
    const headers = ['Dataset ID', 'Region', 'Year', dataset.seriesLabel];
    if (dataset.secondarySeriesLabel) {
      headers.push(dataset.secondarySeriesLabel);
    }
    const rows = chartData.map((pt) => {
      const base = [dataset.datasetId, activeRegion, pt.year, pt.value];
      if (dataset.secondarySeriesLabel) {
        base.push(pt.secondaryValue ?? '');
      }
      return base.map(escapeCsvCell).join(',');
    });
    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
    downloadTextFile(`${dataset.datasetId}-${activeRegion.toLowerCase()}.csv`, csv, 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--terra-border-hairline)] pb-6 lg:flex-row lg:items-start">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <VerificationLabel status={dataset.verificationStatus} />
              <span className="text-xs text-[var(--terra-ink-muted)]">
                ID: <code className="font-mono-tabular">{dataset.datasetId}</code>
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--terra-ink-primary)] sm:text-3xl">
              {dataset.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
              {dataset.summary}
            </p>
          </div>

          {latestPoint && earliestPoint && (
            <div className="rounded-[var(--terra-radius-sm)] bg-[var(--terra-bg-elevated)] px-5 py-4 shrink-0">
              <p className="text-xs font-medium text-[var(--terra-ink-muted)]">
                Latest Observation ({latestPoint.label})
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono-tabular text-3xl font-semibold text-[var(--terra-forest-deep)]">
                  {latestPoint.value}
                </span>
                <span className="text-xs text-[var(--terra-ink-secondary)]">{dataset.unit}</span>
              </div>
              <p className="mt-1 font-mono-tabular text-xs text-[var(--terra-ink-muted)]">
                Window start ({earliestPoint.label}): {earliestPoint.value}
              </p>
            </div>
          )}
        </div>

        {/* Controls Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Region selector */}
            <label className="flex items-center gap-2 text-xs font-medium text-[var(--terra-ink-secondary)]">
              <span>Region</span>
              <select
                value={activeRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="min-h-[38px] rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--terra-ink-primary)]"
              >
                {dataset.regionCoverage.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </label>

            {/* Time Range Segmented Control */}
            <div
              role="group"
              aria-label="Time range filter"
              className="inline-flex rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] p-0.5"
            >
              {(
                [
                  { id: 'all', label: 'Full Record' },
                  { id: '1990', label: '1990+' },
                  { id: '2010', label: '2010+' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTimeRange(item.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    timeRange === item.id
                      ? 'bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs'
                      : 'text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Chart Type Selector */}
            <div
              role="group"
              aria-label="Chart visualization style"
              className="inline-flex rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] p-0.5"
            >
              {(['line', 'area', 'bar'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setChartMode(mode)}
                  className={`rounded px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                    chartMode === mode
                      ? 'bg-[var(--terra-bg-surface)] text-[var(--terra-ink-primary)] shadow-xs'
                      : 'text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDataTable((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--terra-ink-primary)] hover:bg-[var(--terra-bg-elevated)] whitespace-nowrap shrink-0"
            >
              {showDataTable ? (
                <>
                  <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Chart View
                </>
              ) : (
                <>
                  <Table className="h-3.5 w-3.5" aria-hidden="true" />
                  Accessible Table
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--terra-ink-primary)] hover:bg-[var(--terra-bg-elevated)] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Visualization Stage */}
        {showDataTable ? (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--terra-border-strong)] text-xs uppercase text-[var(--terra-ink-muted)]">
                  <th className="py-2.5 pr-4">Year</th>
                  <th className="py-2.5 pr-4">{dataset.seriesLabel}</th>
                  {dataset.secondarySeriesLabel && (
                    <th className="py-2.5 pr-4">{dataset.secondarySeriesLabel}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                {chartData.map((row) => (
                  <tr key={row.label}>
                    <td className="py-2 pr-4 font-mono-tabular text-[var(--terra-ink-primary)]">
                      {row.label}
                    </td>
                    <td className="py-2 pr-4 font-mono-tabular font-medium text-[var(--terra-forest-deep)]">
                      {row.value}
                    </td>
                    {dataset.secondarySeriesLabel && (
                      <td className="py-2 pr-4 font-mono-tabular text-[var(--terra-ocean-blue)]">
                        {row.secondaryValue ?? '—'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 h-[340px] w-full" aria-label={`${dataset.title} chart`}>
            <ResponsiveContainer width="100%" height="100%">
              {chartMode === 'area' ? (
                <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DED4" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#48524D' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#48524D' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#D6D1C6',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    name={dataset.seriesLabel}
                    stroke="#1B4332"
                    fill="#2D6A4F"
                    fillOpacity={0.18}
                    strokeWidth={2.5}
                  />
                  {dataset.secondarySeriesLabel && (
                    <Area
                      type="monotone"
                      dataKey="secondaryValue"
                      name={dataset.secondarySeriesLabel}
                      stroke="#1D4E68"
                      fill="#1D4E68"
                      fillOpacity={0.12}
                      strokeWidth={2}
                    />
                  )}
                </AreaChart>
              ) : chartMode === 'bar' ? (
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DED4" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#48524D' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#48524D' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#D6D1C6',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="value"
                    name={dataset.seriesLabel}
                    fill="#1B4332"
                    radius={[3, 3, 0, 0]}
                  />
                  {dataset.secondarySeriesLabel && (
                    <Bar
                      dataKey="secondaryValue"
                      name={dataset.secondarySeriesLabel}
                      fill="#1D4E68"
                      radius={[3, 3, 0, 0]}
                    />
                  )}
                </BarChart>
              ) : (
                <LineChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2DED4" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#48524D' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#48524D' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#D6D1C6',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name={dataset.seriesLabel}
                    stroke="#1B4332"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#1B4332' }}
                    activeDot={{ r: 5 }}
                  />
                  {dataset.secondarySeriesLabel && (
                    <Line
                      type="monotone"
                      dataKey="secondaryValue"
                      name={dataset.secondarySeriesLabel}
                      stroke="#1D4E68"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={{ r: 2.5, fill: '#1D4E68' }}
                    />
                  )}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Provenance & Methodology Record */}
      <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] p-6">
        <h3 className="text-sm font-semibold tracking-wider uppercase text-[var(--terra-ink-primary)]">
          Dataset Provenance &amp; Methodology
        </h3>
        <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs text-[var(--terra-ink-muted)]">Source Organization</dt>
            <dd className="mt-1 font-medium text-[var(--terra-ink-primary)]">
              {dataset.sourceOrganization}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--terra-ink-muted)]">Indicator &amp; Units</dt>
            <dd className="mt-1 text-[var(--terra-ink-primary)]">
              {dataset.indicator} ({dataset.unit})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--terra-ink-muted)]">Time Period &amp; Retrieval Date</dt>
            <dd className="mt-1 font-mono-tabular text-[var(--terra-ink-primary)]">
              {dataset.dateRange} · Snapshot {dataset.retrievalDate}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[var(--terra-ink-muted)]">Data License</dt>
            <dd className="mt-1 text-[var(--terra-ink-primary)]">{dataset.license}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-[var(--terra-ink-muted)]">Methodology</dt>
            <dd className="mt-1 leading-relaxed text-[var(--terra-ink-secondary)]">
              {dataset.methodology}
            </dd>
          </div>
        </dl>

        {isSafeHttpUrl(dataset.sourceUrl) && (
          <div className="mt-4 border-t border-[var(--terra-border-hairline)] pt-4">
            <a
              href={dataset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--terra-forest-deep)] hover:underline"
            >
              Visit primary source archive
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
