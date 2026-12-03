import { Link } from 'react-router-dom';
import { useTerra } from '@/src/app/providers/TerraProvider';

export function Footer() {
  const { config } = useTerra();

  return (
    <footer className="border-t border-[var(--terra-border-hairline)] bg-[var(--terra-bg-elevated)]">
      <div className="terra-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-2xl font-semibold text-[var(--terra-forest-deep)]"
            >
              TERRA
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--terra-ink-secondary)]">
              Open climate intelligence, field storytelling, and conservation project tracking built with transparent data provenance.
            </p>
            <p className="text-xs text-[var(--terra-ink-muted)]">
              Runtime Mode:{' '}
              <span className="font-medium text-[var(--terra-ink-primary)]">
                {config.operatingMode === 'firebase-connected'
                  ? 'Firebase Connected'
                  : 'Local Demonstration Mode'}
              </span>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
              Intelligence &amp; Fieldwork
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/climate" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Climate Datasets
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Interactive Climate Map
                </Link>
              </li>
              <li>
                <Link to="/initiatives" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Conservation Initiatives
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Sustainability Projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
              Editorial &amp; Participation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/journal" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  TERRA Journal
                </Link>
              </li>
              <li>
                <Link to="/impact" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Impact Reporting
                </Link>
              </li>
              <li>
                <Link to="/take-action" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Take Action Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  About &amp; Data Integrity
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--terra-ink-muted)]">
              Platform &amp; Governance
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/contact" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Contact Editorial Desk
                </Link>
              </li>
              <li>
                <Link to="/auth" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  Account &amp; Saved Items
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-[var(--terra-ink-secondary)] hover:text-[var(--terra-ink-primary)]">
                  CMS &amp; Admin Console
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--terra-border-hairline)] pt-6 text-xs text-[var(--terra-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} TERRA Climate &amp; Conservation Platform. MIT Licensed Open Architecture.
          </p>
          <p>
            Scientific reference baselines are attributed to NASA GISS, NOAA GML, and Ember/OWID; sample projects are labeled as demonstration models.
          </p>
        </div>
      </div>
    </footer>
  );
}
