import { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Download, Printer, ChevronDown } from 'lucide-react';
import { SEED_IMPACT_REPORTS } from '@/src/data/impactData';
import { VerificationLabel } from '@/src/components/ui/VerificationLabel';
import { PageMeta } from '@/src/components/feedback/PageMeta';
import { downloadTextFile } from '@/src/utils/formatters';

export default function ImpactPage() {
  const [selectedReportId, setSelectedReportId] = useState(SEED_IMPACT_REPORTS[0].id);
  const [methodologyExpanded, setMethodologyExpanded] = useState(true);

  const report =
    SEED_IMPACT_REPORTS.find((r) => r.id === selectedReportId) ?? SEED_IMPACT_REPORTS[0];

  const handleDownloadDossier = () => {
    const lines = [
      `TERRA IMPACT REPORTING DOSSIER`,
      `Title: ${report.title}`,
      `Reporting Period: ${report.reportingPeriod}`,
      `Geographic Coverage: ${report.geographicCoverage}`,
      `Verification Status: ${report.verificationStatus.toUpperCase()}`,
      `Updated: ${report.updatedAt}`,
      ``,
      `SUMMARY`,
      report.summary,
      ``,
      `KEY INDICATORS`,
      ...report.highlights.map(
        (h) => `- ${h.label}: ${h.value} ${h.unit} [${h.status}] (${h.note})`
      ),
      ``,
      `ECOSYSTEM BREAKDOWN`,
      ...report.ecosystemBreakdown.map(
        (e) => `- ${e.ecosystem}: ${e.hectares} ha (${e.sharePercent}%)`
      ),
      ``,
      `METHODOLOGY`,
      report.methodology,
    ].join('\n');

    downloadTextFile(`${report.id}-dossier.txt`, lines, 'text/plain;charset=utf-8');
  };

  return (
    <>
      <PageMeta
        title="Impact Reporting & Transparency – TERRA"
        description="Inspect demonstration portfolio ecological metrics, geographic breakdowns, measurement methodology, and downloadable audit dossiers."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="flex flex-col justify-between gap-6 border-b border-[var(--terra-border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
              Impact &amp; Accountability
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              Transparent Impact Reporting
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
              Demonstration figures below illustrate TERRA’s structured reporting architecture. Verified third-party audit records attach here when connected to a production Firestore and Storage repository.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadDossier}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--terra-ink-primary)] hover:bg-[var(--terra-bg-elevated)] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Dossier (.txt)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--terra-forest-mid)] whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save PDF
            </button>
          </div>
        </header>

        {/* Report Selector */}
        <div className="no-print mt-8 flex flex-wrap items-center gap-2">
          {SEED_IMPACT_REPORTS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedReportId(r.id)}
              className={`min-h-[40px] rounded-[var(--terra-radius-sm)] border px-4 py-2 text-xs font-semibold transition-colors ${
                r.id === report.id
                  ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-deep)] text-white'
                  : 'border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-secondary)]'
              }`}
            >
              {r.reportingPeriod}
            </button>
          ))}
        </div>

        <section className="mt-8 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--terra-border-hairline)] pb-6">
            <div>
              <VerificationLabel status={report.verificationStatus} />
              <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                {report.title}
              </h2>
              <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">
                Coverage: {report.geographicCoverage} · Period: {report.reportingPeriod} · Updated {report.updatedAt}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
            {report.summary}
          </p>

          {/* Metrics Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {report.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-canvas)] p-5"
              >
                <p className="text-xs font-medium text-[var(--terra-ink-muted)]">{h.label}</p>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-3xl font-semibold text-[var(--terra-forest-deep)]">
                    {h.value}
                  </span>
                  <span className="text-xs text-[var(--terra-ink-secondary)]">{h.unit}</span>
                </div>
                <p className="mt-2 text-xs text-[var(--terra-ink-secondary)]">{h.note}</p>
              </div>
            ))}
          </div>

          {/* Ecosystem Breakdown Chart */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                Ecosystem Footprint Distribution (Hectares — Demo)
              </h3>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={report.ecosystemBreakdown}
                    layout="vertical"
                    margin={{ top: 8, right: 24, left: 20, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2DED4" />
                    <XAxis type="number" tick={{ fontSize: 12, fill: '#48524D' }} />
                    <YAxis
                      type="category"
                      dataKey="ecosystem"
                      width={175}
                      tick={{ fontSize: 11, fill: '#1B201E' }}
                    />
                    <Tooltip />
                    <Bar dataKey="hectares" name="Hectares (Demo)" fill="#1B4332" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                Share by Biome
              </h3>
              <table className="mt-4 w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--terra-border-strong)] text-xs uppercase text-[var(--terra-ink-muted)]">
                    <th className="py-2">Ecosystem</th>
                    <th className="py-2 text-right">Hectares</th>
                    <th className="py-2 text-right">Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                  {report.ecosystemBreakdown.map((row) => (
                    <tr key={row.ecosystem}>
                      <td className="py-2.5 text-[var(--terra-ink-primary)]">{row.ecosystem}</td>
                      <td className="py-2.5 text-right font-mono-tabular text-[var(--terra-ink-primary)]">
                        {row.hectares.toLocaleString()}
                      </td>
                      <td className="py-2.5 text-right font-mono-tabular text-[var(--terra-ink-muted)]">
                        {row.sharePercent}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Methodology Accordion */}
          <div className="mt-10 border-t border-[var(--terra-border-hairline)] pt-6">
            <button
              type="button"
              onClick={() => setMethodologyExpanded((prev) => !prev)}
              aria-expanded={methodologyExpanded}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="font-display text-lg font-semibold text-[var(--terra-ink-primary)]">
                Measurement Methodology &amp; Verification Boundaries
              </span>
              <ChevronDown
                className={`h-5 w-5 text-[var(--terra-ink-muted)] transition-transform ${
                  methodologyExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {methodologyExpanded && (
              <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                {report.methodology}
              </p>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
