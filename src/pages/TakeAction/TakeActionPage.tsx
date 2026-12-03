import { useState } from 'react';
import { CheckSquare, Square, Download, AlertCircle } from 'lucide-react';
import { ACTION_GUIDES } from '@/src/data/actionGuidesData';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { PageMeta } from '@/src/components/feedback/PageMeta';
import { downloadTextFile } from '@/src/utils/formatters';

const DOMAINS = [
  'All',
  'Biodiversity',
  'Waste Reduction',
  'Freshwater',
  'Native Trees',
  'Clean Energy',
  'Community Action',
] as const;

export default function TakeActionPage() {
  const { completedActions, toggleCompletedAction, showToast } = useTerra();
  const [domainFilter, setDomainFilter] = useState<string>('All');

  const visibleGuides =
    domainFilter === 'All'
      ? ACTION_GUIDES
      : ACTION_GUIDES.filter((g) => g.domain === domainFilter);

  const handleExportPlan = () => {
    const selected = ACTION_GUIDES.filter((g) => completedActions.includes(g.id));
    const list = selected.length > 0 ? selected : ACTION_GUIDES;
    const text = [
      'TERRA PERSONAL ENVIRONMENTAL ACTION PLAN',
      `Generated: ${new Date().toISOString().slice(0, 10)}`,
      '',
      ...list.map((g) =>
        [
          `[${completedActions.includes(g.id) ? 'x' : ' '}] ${g.title} (${g.domain})`,
          ...g.steps.map((s) => `   - ${s}`),
          `   Caution: ${g.cautionNote}`,
          '',
        ].join('\n')
      ),
    ].join('\n');

    downloadTextFile('terra-action-checklist.txt', text, 'text/plain;charset=utf-8');
    showToast({ tone: 'success', title: 'Action checklist downloaded' });
  };

  return (
    <>
      <PageMeta
        title="Take Action – Practical Participation Guides – TERRA"
        description="Evidence-grounded guides to reduce household waste, conserve water, support native biodiversity, and join community restoration."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="flex flex-col justify-between gap-6 border-b border-[var(--terra-border-hairline)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
              Practical Participation
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              Take Grounded, Measurable Action
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
              Realistic steps grounded in ecological and resource-management evidence—without exaggerated claims or greenwashing shortcuts. Check off practices to assemble your personal plan.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <span className="block text-xs text-[var(--terra-ink-muted)]">Plan Progress</span>
              <span className="font-mono-tabular text-lg font-semibold text-[var(--terra-forest-deep)]">
                {completedActions.length} / {ACTION_GUIDES.length} selected
              </span>
            </div>
            <button
              type="button"
              onClick={handleExportPlan}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--terra-forest-mid)] whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Export Plan
            </button>
          </div>
        </header>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter action guides by topic">
          {DOMAINS.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`min-h-[38px] rounded-[var(--terra-radius-sm)] border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                domainFilter === dom
                  ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-deep)] text-white'
                  : 'border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-secondary)]'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleGuides.map((guide) => {
            const checked = completedActions.includes(guide.id);
            return (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[var(--terra-ink-muted)]">
                        {guide.domain} · {guide.effortLevel}
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
                        {guide.title}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompletedAction(guide.id)}
                      aria-pressed={checked}
                      aria-label={checked ? `Remove ${guide.title} from action plan` : `Add ${guide.title} to action plan`}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] border px-3 py-1.5 text-xs font-semibold shrink-0 ${
                        checked
                          ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-soft)] text-[var(--terra-forest-deep)]'
                          : 'border-[var(--terra-border-strong)] bg-[var(--terra-bg-canvas)] text-[var(--terra-ink-primary)]'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Square className="h-4 w-4" aria-hidden="true" />
                      )}
                      {checked ? 'Added' : 'Add to Plan'}
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    {guide.summary}
                  </p>

                  <h3 className="mt-5 text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
                    Practical Steps
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--terra-ink-primary)]">
                    {guide.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2 border-t border-[var(--terra-border-hairline)] pt-4 text-xs">
                  <p className="text-[var(--terra-ink-secondary)]">
                    <strong className="text-[var(--terra-ink-primary)]">Evidence context:</strong>{' '}
                    {guide.evidenceNote}
                  </p>
                  <p className="flex items-start gap-1.5 text-[var(--terra-alert-amber)]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{guide.cautionNote}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
