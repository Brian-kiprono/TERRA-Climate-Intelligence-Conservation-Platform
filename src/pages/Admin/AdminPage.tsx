import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, ShieldAlert, UploadCloud, CheckCircle2 } from 'lucide-react';
import { useTerra } from '@/src/app/providers/TerraProvider';
import { ALL_MEDIA_ASSETS } from '@/src/data/mediaAssets';
import { CLIMATE_DATASETS } from '@/src/data/climateDatasets';
import { SEED_IMPACT_REPORTS } from '@/src/data/impactData';
import { initiativeDraftSchema } from '@/src/schemas/terraSchemas';
import { validateUploadFile } from '@/src/services/storage/fileValidation';
import { slugify } from '@/src/utils/formatters';
import { PageMeta } from '@/src/components/feedback/PageMeta';
import type { ConservationInitiative } from '@/src/types/terra';

type AdminTab =
  | 'overview'
  | 'initiatives'
  | 'projects'
  | 'articles'
  | 'datasets'
  | 'reports'
  | 'media'
  | 'inbox'
  | 'users'
  | 'settings';

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'projects', label: 'Projects' },
  { id: 'articles', label: 'Articles' },
  { id: 'datasets', label: 'Climate Data' },
  { id: 'reports', label: 'Impact Reports' },
  { id: 'media', label: 'Media Library' },
  { id: 'inbox', label: 'Contact Inbox' },
  { id: 'users', label: 'Roles & Auth' },
  { id: 'settings', label: 'Settings' },
];

export default function AdminPage() {
  const {
    config,
    user,
    initiatives,
    projects,
    articles,
    contactInbox,
    addInitiative,
    removeInitiative,
    removeProject,
    removeArticle,
    showToast,
  } = useTerra();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'initiative' | 'project' | 'article';
    id: string;
    title: string;
  } | null>(null);

  // Create Initiative Form State
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCategory, setDraftCategory] =
    useState<ConservationInitiative['category']>('Forest Conservation');
  const [draftRegion, setDraftRegion] = useState<ConservationInitiative['region']>('Americas');
  const [draftLocation, setDraftLocation] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftChallenge, setDraftChallenge] = useState('');
  const [draftApproach, setDraftApproach] = useState('');
  const [draftProgress, setDraftProgress] = useState(25);
  const [formError, setFormError] = useState<string | null>(null);

  // Media Validation Tester
  const [uploadNotice, setUploadNotice] = useState<{ ok: boolean; text: string } | null>(null);

  // In connected Firebase mode, require server-verified admin/editor claims
  const isBlockedByProductionAuth =
    config.firebaseConfigured && (!user || (user.role !== 'admin' && user.role !== 'editor'));

  if (isBlockedByProductionAuth) {
    return (
      <div className="terra-container py-20">
        <div className="mx-auto max-w-xl rounded-[var(--terra-radius-md)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] p-8">
          <div className="flex items-center gap-2 text-[var(--terra-alert-amber)]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Protected Administrative Route
            </span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
            Editor or Administrator Claim Required
          </h1>
          <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
            Firebase is active in this environment. Sign in with an account holding a server-verified <code className="font-mono-tabular">admin</code> or <code className="font-mono-tabular">editor</code> custom claim to access content management.
          </p>
          <Link
            to="/auth"
            className="mt-6 inline-flex min-h-[42px] items-center rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-5 py-2 text-xs font-semibold text-white"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

  const handleCreateInitiative = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const parsed = initiativeDraftSchema.safeParse({
      title: draftTitle,
      category: draftCategory,
      region: draftRegion,
      locationName: draftLocation,
      status: 'Planning',
      progressPercent: Number(draftProgress),
      summary: draftSummary,
      challenge: draftChallenge,
      approach: draftApproach,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Validation error');
      return;
    }

    const newItem: ConservationInitiative = {
      id: `demo-init-${Date.now()}`,
      slug: `${slugify(parsed.data.title)}-${Date.now().toString().slice(-4)}`,
      title: parsed.data.title,
      category: parsed.data.category,
      region: parsed.data.region,
      locationName: parsed.data.locationName,
      coordinates: [-120.5, 44.2],
      status: parsed.data.status,
      progressPercent: parsed.data.progressPercent,
      summary: parsed.data.summary,
      challenge: parsed.data.challenge,
      objectives: ['Established via local CMS demonstration console.'],
      approach: parsed.data.approach,
      stewardshipNote: 'Created in Local Demonstration Console (session-only).',
      verificationStatus: 'demonstration',
      heroImageId: 'reforestation',
      galleryImageIds: ['reforestation', 'heroForest'],
      metrics: [
        {
          label: 'Initial Milestone (Demo)',
          value: `${parsed.data.progressPercent}%`,
          unit: 'complete',
          status: 'demonstration',
          note: 'Session demonstration record.',
        },
      ],
      updatedAt: new Date().toISOString().slice(0, 10),
      relatedSlugs: [],
    };

    addInitiative(newItem);
    setShowCreateForm(false);
    setDraftTitle('');
    setDraftLocation('');
    setDraftSummary('');
    setDraftChallenge('');
    setDraftApproach('');
    showToast({
      tone: 'success',
      title: 'Demonstration initiative added',
      detail: 'Visible immediately in Initiatives directory for this browser session.',
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === 'initiative') removeInitiative(deleteTarget.id);
    if (deleteTarget.kind === 'project') removeProject(deleteTarget.id);
    if (deleteTarget.kind === 'article') removeArticle(deleteTarget.id);
    showToast({ tone: 'info', title: `Removed "${deleteTarget.title}" from session` });
    setDeleteTarget(null);
  };

  const handleFileCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = validateUploadFile(file);
    if (!result.valid) {
      setUploadNotice({ ok: false, text: result.error ?? 'Validation failed.' });
    } else {
      setUploadNotice({
        ok: true,
        text: `Validated "${result.sanitizedName}" (${Math.round(file.size / 1024)} KB). Ready for Firebase Storage when connected.`,
      });
    }
  };

  const q = searchQuery.trim().toLowerCase();

  return (
    <>
      <PageMeta
        title="CMS & Admin Console – TERRA"
        description="Content management and platform readiness dashboard for TERRA."
      />

      <div className="terra-container py-10 sm:py-14">
        <header className="border-b border-[var(--terra-border-hairline)] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
                Platform Administration
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold text-[var(--terra-ink-primary)]">
                CMS &amp; Data Governance Console
              </h1>
            </div>
            <div className="rounded-[var(--terra-radius-sm)] border border-amber-300 bg-[var(--terra-alert-soft)] px-4 py-2 text-xs text-[var(--terra-ink-primary)]">
              {config.firebaseConfigured
                ? 'Connected Mode: Firestore & Auth active'
                : 'Local Demonstration Mode: Edits apply to browser session only (not synced remotely)'}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Admin sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={activeTab === t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`min-h-[38px] rounded-[var(--terra-radius-sm)] border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  activeTab === t.id
                    ? 'border-[var(--terra-forest-deep)] bg-[var(--terra-forest-deep)] text-white'
                    : 'border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] text-[var(--terra-ink-secondary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </header>

        <div className="mt-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5">
                  <p className="text-xs text-[var(--terra-ink-muted)]">Conservation Initiatives</p>
                  <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[var(--terra-ink-primary)]">
                    {initiatives.length}
                  </p>
                </div>
                <div className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5">
                  <p className="text-xs text-[var(--terra-ink-muted)]">Sustainability Projects</p>
                  <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[var(--terra-ink-primary)]">
                    {projects.length}
                  </p>
                </div>
                <div className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5">
                  <p className="text-xs text-[var(--terra-ink-muted)]">Journal Articles</p>
                  <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[var(--terra-ink-primary)]">
                    {articles.length}
                  </p>
                </div>
                <div className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5">
                  <p className="text-xs text-[var(--terra-ink-muted)]">Climate Datasets</p>
                  <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[var(--terra-ink-primary)]">
                    {CLIMATE_DATASETS.length}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'initiatives' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter initiatives..."
                  aria-label="Filter initiatives in admin table"
                  className="min-h-[40px] w-full sm:w-72 rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-3 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowCreateForm((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  New Initiative Draft
                </button>
              </div>

              {showCreateForm && (
                <form
                  onSubmit={handleCreateInitiative}
                  className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] p-6 space-y-4"
                >
                  <h2 className="font-display text-xl font-semibold">Create Sample Initiative</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Title (min 5 chars)"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      className="min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Location (e.g. Cascades, WA)"
                      value={draftLocation}
                      onChange={(e) => setDraftLocation(e.target.value)}
                      className="min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    />
                    <select
                      value={draftCategory}
                      onChange={(e) =>
                        setDraftCategory(e.target.value as ConservationInitiative['category'])
                      }
                      className="min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    >
                      <option value="Forest Conservation">Forest Conservation</option>
                      <option value="Ocean Conservation">Ocean Conservation</option>
                      <option value="Wildlife Protection">Wildlife Protection</option>
                      <option value="Wetland Restoration">Wetland Restoration</option>
                      <option value="Biodiversity">Biodiversity</option>
                      <option value="Watershed Protection">Watershed Protection</option>
                    </select>
                    <select
                      value={draftRegion}
                      onChange={(e) =>
                        setDraftRegion(e.target.value as ConservationInitiative['region'])
                      }
                      className="min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    >
                      <option value="Americas">Americas</option>
                      <option value="Europe">Europe</option>
                      <option value="Asia-Pacific">Asia-Pacific</option>
                      <option value="Africa">Africa</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Summary (min 20 chars)"
                      value={draftSummary}
                      onChange={(e) => setDraftSummary(e.target.value)}
                      className="sm:col-span-2 min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    />
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={draftProgress}
                      onChange={(e) => setDraftProgress(Number(e.target.value))}
                      aria-label="Progress percentage"
                      className="min-h-[40px] rounded border border-[var(--terra-border-strong)] px-3 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Ecological challenge (min 20 chars)"
                    value={draftChallenge}
                    onChange={(e) => setDraftChallenge(e.target.value)}
                    className="w-full rounded border border-[var(--terra-border-strong)] p-3 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Implementation approach (min 20 chars)"
                    value={draftApproach}
                    onChange={(e) => setDraftApproach(e.target.value)}
                    className="w-full rounded border border-[var(--terra-border-strong)] p-3 text-sm"
                  />
                  {formError && <p className="text-xs text-red-700">{formError}</p>}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="rounded bg-[var(--terra-forest-deep)] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Save Initiative
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="rounded border border-[var(--terra-border-strong)] px-4 py-2 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] text-xs uppercase text-[var(--terra-ink-muted)]">
                      <th className="px-4 py-3">Title</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Region</th>
                      <th className="px-4 py-3">Progress</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                    {initiatives
                      .filter((i) => !q || i.title.toLowerCase().includes(q))
                      .map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3 font-medium">{item.title}</td>
                          <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{item.category}</td>
                          <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{item.region}</td>
                          <td className="px-4 py-3 font-mono-tabular">{item.progressPercent}%</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteTarget({ kind: 'initiative', id: item.id, title: item.title })
                              }
                              aria-label={`Delete ${item.title}`}
                              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="overflow-x-auto rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] text-xs uppercase text-[var(--terra-ink-muted)]">
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-medium">{p.title}</td>
                      <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{p.category}</td>
                      <td className="px-4 py-3">{p.status}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ kind: 'project', id: p.id, title: p.title })}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'articles' && (
            <div className="overflow-x-auto rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] text-xs uppercase text-[var(--terra-ink-muted)]">
                    <th className="px-4 py-3">Article</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Author</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                  {articles.map((a) => (
                    <tr key={a.id}>
                      <td className="px-4 py-3 font-medium">{a.title}</td>
                      <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{a.category}</td>
                      <td className="px-4 py-3 text-[var(--terra-ink-secondary)]">{a.authorName}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteTarget({ kind: 'article', id: a.id, title: a.title })}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'datasets' && (
            <div className="overflow-x-auto rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)] text-xs uppercase text-[var(--terra-ink-muted)]">
                    <th className="px-4 py-3">Dataset ID</th>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Verification</th>
                    <th className="px-4 py-3">Date Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--terra-border-hairline)]">
                  {CLIMATE_DATASETS.map((d) => (
                    <tr key={d.datasetId}>
                      <td className="px-4 py-3 font-mono-tabular text-xs">{d.datasetId}</td>
                      <td className="px-4 py-3 font-medium">{d.title}</td>
                      <td className="px-4 py-3 text-xs">{d.verificationStatus}</td>
                      <td className="px-4 py-3 font-mono-tabular text-xs">{d.dateRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-4">
              {SEED_IMPACT_REPORTS.map((r) => (
                <div
                  key={r.id}
                  className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-5"
                >
                  <h2 className="font-display text-lg font-semibold">{r.title}</h2>
                  <p className="mt-1 text-xs text-[var(--terra-ink-muted)]">
                    {r.reportingPeriod} · {r.geographicCoverage} · Status: {r.verificationStatus}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--terra-forest-deep)]">
                  <UploadCloud className="h-4 w-4" aria-hidden="true" />
                  Storage Upload Security Validator
                </div>
                <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
                  Tests MIME allowlist (JPEG, PNG, WebP, AVIF, PDF), filename sanitization, and size bounds (5 MB images / 15 MB PDFs) prior to Firebase Storage upload.
                </p>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif,application/pdf"
                  onChange={handleFileCheck}
                  className="mt-4 block text-xs"
                />
                {uploadNotice && (
                  <p
                    className={`mt-3 flex items-center gap-1.5 text-xs ${
                      uploadNotice.ok ? 'text-[var(--terra-forest-deep)]' : 'text-red-700'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {uploadNotice.text}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_MEDIA_ASSETS.map((asset) => (
                  <div
                    key={asset.id}
                    className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--terra-ink-primary)]">{asset.title}</p>
                    <p className="mt-1 font-mono-tabular text-xs text-[var(--terra-ink-muted)]">
                      {asset.width}×{asset.height} ({asset.aspectRatio})
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'inbox' && (
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
              <h2 className="font-display text-xl font-semibold">Contact Submissions (Session Preview)</h2>
              {contactInbox.length === 0 ? (
                <p className="mt-3 text-sm text-[var(--terra-ink-secondary)]">
                  No submissions recorded in this session yet. Test the Contact page form to verify validation and preview logging.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-[var(--terra-border-hairline)]">
                  {contactInbox.map((msg) => (
                    <li key={msg.id} className="py-4 text-sm">
                      <p className="font-semibold">
                        {msg.subject} <span className="text-xs font-normal text-[var(--terra-ink-muted)]">({msg.category})</span>
                      </p>
                      <p className="text-xs text-[var(--terra-ink-muted)]">
                        From {msg.name} ({msg.email}) · Mode: {msg.deliveryMode}
                      </p>
                      <p className="mt-2 text-[var(--terra-ink-secondary)]">{msg.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6 space-y-3 text-sm">
              <h2 className="font-display text-xl font-semibold">RBAC &amp; Server-Verified Claims</h2>
              <p className="text-[var(--terra-ink-secondary)]">
                TERRA defines four roles enforced in <code className="font-mono-tabular text-xs">firebase/firestore.rules</code> and <code className="font-mono-tabular text-xs">firebase/storage.rules</code>:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[var(--terra-ink-secondary)]">
                <li><strong>Public Visitor</strong>: Read-only access to published initiatives, projects, datasets, and articles.</li>
                <li><strong>Registered Member</strong>: Authenticated profile ownership for saved bookmarks and action checklists.</li>
                <li><strong>Content Editor</strong>: Server-assigned custom claim (<code className="font-mono-tabular text-xs">request.auth.token.editor == true</code>) to publish initiatives, projects, and articles.</li>
                <li><strong>Administrator</strong>: Server-assigned custom claim (<code className="font-mono-tabular text-xs">request.auth.token.admin == true</code>) for full governance and contact review.</li>
              </ul>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6">
              <h2 className="font-display text-xl font-semibold">Environment Readiness Diagnostics</h2>
              <dl className="mt-4 divide-y divide-[var(--terra-border-hairline)] text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--terra-ink-secondary)]">Operating Mode</dt>
                  <dd className="font-mono-tabular font-semibold">{config.operatingMode}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--terra-ink-secondary)]">Firebase SDK Configured</dt>
                  <dd className="font-mono-tabular">{config.firebaseConfigured ? 'Yes' : 'No (Local Mode Active)'}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--terra-ink-secondary)]">Live Open-Meteo Climate Adapter</dt>
                  <dd className="font-mono-tabular">{config.enableLiveClimateAdapters ? 'Enabled' : 'Disabled'}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--terra-ink-secondary)]">Fallback Contact Address</dt>
                  <dd className="font-mono-tabular">{config.contactEmail}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm record removal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-[var(--terra-radius-md)] bg-[var(--terra-bg-surface)] p-6 shadow-lg">
            <h2 className="font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
              Confirm Removal
            </h2>
            <p className="mt-2 text-sm text-[var(--terra-ink-secondary)]">
              Remove <strong>{deleteTarget.title}</strong> from the current session?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-[var(--terra-radius-sm)] bg-red-700 px-4 py-2 text-xs font-semibold text-white"
              >
                Confirm Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
