import { Link } from 'react-router-dom';
import { ShieldCheck, Compass, Database, BookOpen } from 'lucide-react';
import { ResponsivePicture } from '@/src/components/ui/ResponsivePicture';
import { PageMeta } from '@/src/components/feedback/PageMeta';

const CORE_PRINCIPLES = [
  {
    icon: Database,
    title: '01. Explicit Data Provenance',
    body: 'Every dataset in TERRA carries its source organization, units, time period, license, methodology, and verification status. Demonstration records are never disguised as verified measurements.',
  },
  {
    icon: ShieldCheck,
    title: '02. Scientific Humility & Accuracy',
    body: 'Environmental storytelling must distinguish peer-reviewed consensus and instrumental baselines from estimates, projections, or field hypotheses.',
  },
  {
    icon: Compass,
    title: '03. Ecological Context First',
    body: 'Effective restoration protects intact watersheds, native grasslands, and wetlands before proposing monoculture tree-planting counts.',
  },
  {
    icon: BookOpen,
    title: '04. Open-First Architecture',
    body: 'TERRA runs locally out of the box with zero paid API keys, while providing clean adapters for Firebase Auth, Firestore, Storage, and open climate endpoints.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About TERRA – Mission, Principles & Scientific Integrity"
        description="Learn about TERRA’s mission, environmental principles, data provenance framework, and organizational transparency notice."
      />

      <div className="terra-container py-12 sm:py-16">
        <header className="grid grid-cols-1 items-center gap-10 border-b border-[var(--terra-border-hairline)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-forest-deep)]">
              About the Platform
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--terra-ink-primary)] sm:text-5xl">
              Built for environmental clarity, open data, and honest stewardship.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--terra-ink-secondary)]">
              TERRA is an open-architecture climate intelligence and conservation platform designed to make planetary climate trends, geographic restoration models, and sustainability guides understandable and verifiable.
            </p>
          </div>
          <div className="lg:col-span-5 overflow-hidden rounded-[var(--terra-radius-md)] aspect-[4/3]">
            <ResponsivePicture imageId="alpineGlacier" showCaption className="h-full w-full" />
          </div>
        </header>

        <section className="py-12 border-b border-[var(--terra-border-hairline)]">
          <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)] sm:text-3xl">
            Core Principles
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {CORE_PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-[var(--terra-radius-md)] border border-[var(--terra-border-hairline)] bg-[var(--terra-bg-surface)] p-6"
                >
                  <Icon className="h-5 w-5 text-[var(--terra-forest-deep)]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--terra-ink-primary)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Organizational Transparency Notice */}
        <section className="mt-12 rounded-[var(--terra-radius-md)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-elevated)] p-8">
          <h2 className="font-display text-2xl font-semibold text-[var(--terra-ink-primary)]">
            Platform Identity &amp; Transparency Notice
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
            TERRA is an independent software platform and editorial architecture. It does not claim to be a registered charity, non-profit foundation, or government agency, and no real-world partnership, endorsement, or charitable audit is implied by the sample demonstration initiatives bundled for local operation.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
            Organizations deploying TERRA with a connected Firebase backend can replace sample demonstration records through the CMS Console with their own verified legal registrations, field audits, and downloadable PDF impact disclosures.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/climate"
              className="rounded-[var(--terra-radius-sm)] bg-[var(--terra-forest-deep)] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Inspect Climate Data
            </Link>
            <Link
              to="/contact"
              className="rounded-[var(--terra-radius-sm)] border border-[var(--terra-border-strong)] bg-[var(--terra-bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--terra-ink-primary)]"
            >
              Contact Desk
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
